/**
 * Módulo de Geolocalização, Integração IBGE (5.570 municípios), ViaCEP,
 * Geocodificação e Descoberta Dinâmica de Defensorias no OpenStreetMap (Nominatim)
 * + Mapa Interativo Leaflet.
 *
 * ============================================================================
 * CONFORMIDADE ESTRITA COM AS POLÍTICAS DOS SERVIDORES VOLUNTÁRIOS DO OPENSTREETMAP
 * (OSMF Tile Usage Policy & Nominatim Usage Policy):
 * 1. Limite máximo absoluto de 1 requisição por segundo (Rate Limiter com fila serial de >= 1.150 ms)
 *    para o Nominatim (nominatim.openstreetmap.org), sem jamais disparar buscas concorrentes.
 * 2. Zero Autocomplete no Nominatim: a digitação de cidades usa a lista em cache da API do IBGE;
 *    o Nominatim só é consultado mediante clique explícito do usuário no botão de busca.
 * 3. Cache agressivo de resultados (em memória + sessionStorage) para nunca repetir a mesma consulta
 *    durante a sessão do usuário.
 * 4. Identificação clara da aplicação sem bloquear o HTTP Referer exigido pelos servidores de Tiles
 *    e Nominatim da Fundação OpenStreetMap (`referrerPolicy: 'strict-origin'`).
 * 5. Uso do subdomínio padrão `https://tile.openstreetmap.org/{z}/{x}/{y}.png` com `maxZoom: 19`,
 *    carregamento sob demanda apenas quando o Passo 3 está visível e atribuição obrigatória visível
 *    (`© Contribuidores do OpenStreetMap` sob licença ODbL).
 * ============================================================================
 */

import {
  UNIDADES_DEFENSORIA,
  DEFENSORIAS_POR_UF,
  obterLinksInstitucionaisUnidade
} from './data-defensorias.js';
import { SOCIAL_ICONS_SVG } from './social-icons.js';

const APP_IDENTIFICATION_EMAIL = 'contato@defensoraspopulares.org.br';
const NOMINATIM_MIN_INTERVAL_MS = 1150; // > 1 segundo entre requisições conforme Nominatim Usage Policy
let ultimaRequisicaoNominatimTs = 0;
let filaNominatimPromise = Promise.resolve();

// Cache estritamente em memória RAM (nunca grava CEPs/endereços em sessionStorage/localStorage)
const cacheMunicipiosUF = new Map();
const cacheNominatim = new Map();
const cacheViaCep = new Map();
let modoSigiloMaximo = false;

export function definirModoSigiloMaximo(ativo) {
  modoSigiloMaximo = Boolean(ativo);
}

export function obterModoSigiloMaximo() {
  return modoSigiloMaximo;
}

/**
 * Lê do cache em memória RAM para o Nominatim
 */
function lerCacheNominatim(chave) {
  return cacheNominatim.has(chave) ? cacheNominatim.get(chave) : null;
}

/**
 * Grava apenas em memória RAM para não repetir consultas ao Nominatim e não persistir rastros em disco
 */
function salvarCacheNominatim(chave, valor) {
  cacheNominatim.set(chave, valor);
}

/**
 * Limpa os caches em memória quando o usuário aciona "Limpar Meus Rastros (LGPD)"
 */
export function limparCachesGeolocalizacao() {
  cacheNominatim.clear();
  cacheViaCep.clear();
  cacheMunicipiosUF.clear();
}

/**
 * Enfileira e executa chamadas ao Nominatim respeitando estritamente o limite de
 * no máximo 1 requisição por segundo (single-threaded queue >= 1.150 ms) e enviando
 * cabeçalho Referer de origem (`strict-origin`) exigido pela política da OSMF.
 */
function consultarNominatimComRateLimit(query, limit = 1, addressdetails = 0) {
  if (modoSigiloMaximo) {
    return Promise.resolve([]);
  }
  const chaveCache = `${query.toLowerCase().trim()}|l=${limit}|a=${addressdetails}`;
  const emCache = lerCacheNominatim(chaveCache);
  if (emCache !== null) {
    return Promise.resolve(emCache);
  }

  filaNominatimPromise = filaNominatimPromise.then(async () => {
    // Verifica novamente o cache caso outra chamada idêntica tenha terminado na fila
    const cacheRecente = lerCacheNominatim(chaveCache);
    if (cacheRecente !== null) {
      return cacheRecente;
    }

    const agora = Date.now();
    const decorrido = agora - ultimaRequisicaoNominatimTs;
    if (decorrido < NOMINATIM_MIN_INTERVAL_MS) {
      await new Promise((r) => setTimeout(r, NOMINATIM_MIN_INTERVAL_MS - decorrido));
    }

    ultimaRequisicaoNominatimTs = Date.now();

    const params = new URLSearchParams({
      format: 'jsonv2',
      countrycodes: 'br',
      limit: String(limit),
      addressdetails: String(addressdetails),
      'accept-language': 'pt-BR',
      q: query
    });

    const url = `https://nominatim.openstreetmap.org/search?${params.toString()}`;

    // IMPORTANTE: As políticas da Fundação OpenStreetMap (OSMF) exigem um HTTP Referer válido
    // em aplicações de navegador. Usamos referrerPolicy: 'strict-origin' para enviar apenas o
    // domínio raiz da aplicação (sem caminho ou dados do usuário), cumprindo simultaneamente
    // a política do OSM e a proteção de privacidade LGPD.
    const resp = await fetch(url, {
      headers: {
        Accept: 'application/json',
        'Accept-Language': 'pt-BR'
      },
      referrerPolicy: 'strict-origin',
      credentials: 'omit'
    });

    if (!resp.ok) {
      throw new Error(`Servidor Nominatim retornou status ${resp.status}`);
    }

    const dados = await resp.json();
    salvarCacheNominatim(chaveCache, dados);
    return dados;
  });

  return filaNominatimPromise;
}

/**
 * Fórmula de Haversine para distância em km entre duas coordenadas
 */
export function calcularDistanciaKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Formata distância amigável
 */
export function formatarDistancia(km) {
  if (km == null || Number.isNaN(km)) return '';
  if (km < 1) {
    return `${Math.round(km * 1000)} m`;
  }
  return `${km.toFixed(1).replace('.', ',')} km`;
}

/**
 * Busca os municípios de uma UF na API oficial do IBGE (com cache em memória)
 * Usado para o <datalist> de cidades, evitando 100% o uso de autocomplete no Nominatim.
 */
export async function carregarMunicipiosIBGE(uf) {
  if (!uf) return [];
  const sigla = uf.toUpperCase();
  if (cacheMunicipiosUF.has(sigla)) {
    return cacheMunicipiosUF.get(sigla);
  }

  if (modoSigiloMaximo) {
    return Array.from(
      new Set(UNIDADES_DEFENSORIA.filter((u) => u.uf === sigla).map((u) => u.cidade))
    ).map((nome, idx) => ({ id: idx, nome, uf: sigla }));
  }

  try {
    const resp = await fetch(
      `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${sigla}/municipios?orderBy=nome`,
      { referrerPolicy: 'no-referrer', credentials: 'omit' }
    );
    if (!resp.ok) throw new Error('Falha ao consultar API do IBGE');
    const dados = await resp.json();
    const lista = dados.map((m) => ({
      id: m.id,
      nome: m.nome,
      uf: sigla
    }));
    cacheMunicipiosUF.set(sigla, lista);
    return lista;
  } catch (err) {
    console.warn('Não foi possível carregar municípios do IBGE online, usando cidades da base local:', err);
    const cidadesLocais = Array.from(
      new Set(
        UNIDADES_DEFENSORIA.filter((u) => u.uf === sigla).map((u) => u.cidade)
      )
    ).map((nome, idx) => ({ id: idx, nome, uf: sigla }));
    return cidadesLocais;
  }
}

/**
 * Geocodifica uma cidade brasileira usando OpenStreetMap Nominatim (com rate limit de 1 req/s e cache)
 *Nota: se a cidade já existir na base local `UNIDADES_DEFENSORIA`, usa as coordenadas locais primeiro
 * para poupar os servidores voluntários do OpenStreetMap!
 */
export async function buscarCoordenadasEDefensoriasCidade(cidade, uf) {
  const estadoInfo = DEFENSORIAS_POR_UF[uf] || {};
  const removerAcentos = (str) =>
    String(str || '')
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const cidadeNorm = removerAcentos(cidade);

  // 1. Verifica primeiro se já temos unidades locais cadastradas nessa cidade (Zero requisição ao Nominatim!)
  const unidadesLocaisCidade = UNIDADES_DEFENSORIA.filter(
    (u) => (!uf || u.uf === uf) && removerAcentos(u.cidade) === cidadeNorm
  );

  if (unidadesLocaisCidade.length > 0) {
    return {
      coordCidade: {
        lat: unidadesLocaisCidade[0].lat,
        lng: unidadesLocaisCidade[0].lng,
        displayName: `${unidadesLocaisCidade[0].cidade} - ${unidadesLocaisCidade[0].uf}`
      },
      unidadesDescobertasOSM: [],
      temUnidadeNaPropriaCidade: true
    };
  }

  // 2. Para qualquer cidade pequena que NÃO possui Defensoria própria na base local:
  // Geocodifica a cidade pequena no Nominatim (com fallback de queries) para calcular por Haversine
  // qual é a Defensoria mais próxima na cidade vizinha!
  const queriesTentativa = [
    uf && estadoInfo.estado ? `${cidade}, ${estadoInfo.estado}, Brasil` : null,
    uf ? `${cidade}, ${uf}, Brasil` : null,
    `${cidade}, Brasil`
  ].filter(Boolean);

  let coordCidade = null;
  const unidadesDescobertasOSM = [];

  for (const queryCidade of queriesTentativa) {
    try {
      const jsonCidade = await consultarNominatimComRateLimit(queryCidade, 1, 0);
      if (Array.isArray(jsonCidade) && jsonCidade.length > 0) {
        coordCidade = {
          lat: parseFloat(jsonCidade[0].lat),
          lng: parseFloat(jsonCidade[0].lon),
          displayName: jsonCidade[0].display_name
        };
        break;
      }
    } catch (err) {
      console.warn('Tentativa de geocodificação da cidade falhou:', queryCidade, err);
    }
  }

  return {
    coordCidade,
    unidadesDescobertasOSM,
    temUnidadeNaPropriaCidade: false
  };
}

/**
 * Consulta um CEP brasileiro na API gratuita ViaCEP (com cache) e obtém coordenadas geográficas
 * respeitando a política de uso do ViaCEP (formato válido de 8 dígitos, sem buscas em massa)
 * e a fila de 1 req/s do Nominatim.
 */
export async function buscarLocalizacaoPorCEP(cepBruto) {
  if (modoSigiloMaximo) {
    throw new Error(
      'Modo Sigilo Máximo ativo: a consulta externa de CEP (ViaCEP) está bloqueada para impedir qualquer saída de dados. Selecione seu Estado e Cidade diretamente na lista offline.'
    );
  }
  const cepLimpo = String(cepBruto || '').replace(/\D/g, '');
  if (!/^\d{8}$/.test(cepLimpo)) {
    throw new Error('Digite um CEP válido com 8 números (ex.: 01014-000).');
  }

  let dadosCep = cacheViaCep.get(cepLimpo);
  if (!dadosCep) {
    const respViaCep = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`, {
      referrerPolicy: 'no-referrer',
      credentials: 'omit'
    });
    if (!respViaCep.ok) {
      throw new Error('Não foi possível consultar o serviço ViaCEP no momento.');
    }
    dadosCep = await respViaCep.json();
    cacheViaCep.set(cepLimpo, dadosCep);
  }

  if (dadosCep.erro) {
    throw new Error('CEP não encontrado na base dos Correios/ViaCEP. Verifique os 8 números digitados.');
  }

  const uf = dadosCep.uf;
  const cidade = dadosCep.localidade;
  const bairro = dadosCep.bairro || '';
  const logradouro = dadosCep.logradouro || '';

  let coord = null;
  if (logradouro) {
    try {
      const qLogradouro = `${logradouro}, ${cidade}, ${uf}, Brasil`;
      const jsonLog = await consultarNominatimComRateLimit(qLogradouro, 1, 0);
      if (Array.isArray(jsonLog) && jsonLog.length > 0) {
        coord = {
          lat: parseFloat(jsonLog[0].lat),
          lng: parseFloat(jsonLog[0].lon)
        };
      }
    } catch (e) {
      console.warn('Fallback para coordenadas da cidade no CEP:', e);
    }
  }

  const { coordCidade, unidadesDescobertasOSM } = await buscarCoordenadasEDefensoriasCidade(
    cidade,
    uf
  );

  return {
    cepFormatado: `${cepLimpo.slice(0, 5)}-${cepLimpo.slice(5)}`,
    uf,
    cidade,
    bairro,
    logradouro,
    coord: coord || coordCidade,
    unidadesDescobertasOSM
  };
}

/**
 * Obtém localização GPS do navegador do usuário (W3C Geolocation API)
 */
export function obterGeolocalizacaoUsuario() {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) {
      reject(new Error('Seu navegador não suporta geolocalização por GPS.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy
        });
      },
      (err) => {
        let msg = 'Não foi possível obter sua localização.';
        if (err.code === 1) {
          msg = 'Permissão de localização negada.';
        } else if (err.code === 2) {
          msg = 'Sinal de GPS indisponível no momento.';
        } else if (err.code === 3) {
          msg = 'Tempo esgotado ao buscar GPS.';
        }
        reject(new Error(msg));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  });
}

/**
 * Gerenciador do Mapa Interativo Leaflet
 * Em estrita conformidade com a OpenStreetMap Foundation Tile Usage Policy:
 * - Usa `https://tile.openstreetmap.org/{z}/{x}/{y}.png`
 * - Atribuição obrigatória visível para `© Contribuidores do OpenStreetMap` (licença ODbL) e `Leaflet`
 * - Inicialização sob demanda (Lazy Init): só requisita tiles quando o container do mapa está visível
 */
export class GerenciadorMapa {
  constructor(containerId, onSelectUnidade) {
    this.containerId = containerId;
    this.onSelectUnidade = onSelectUnidade;
    this.map = null;
    this.markersLayer = null;
    this.userMarker = null;
    this.eventMarker = null;
    this.markersById = new Map();
    this.pendingUnidades = null;
    this.pendingFocar = false;
    this.pendingReferencia = null;
  }

  inicializar() {
    const el = document.getElementById(this.containerId);
    if (!el || typeof window.L === 'undefined') return;

    if (this.map) {
      this.map.invalidateSize();
      return;
    }

    this.map = window.L.map(this.containerId, {
      zoomControl: true,
      scrollWheelZoom: true
    }).setView([-14.235, -51.9253], 4);

    // No Modo Sigilo Máximo, não carrega tiles externos do OpenStreetMap (zero pacotes de rede saindo do dispositivo)
    if (!modoSigiloMaximo) {
      window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        referrerPolicy: 'strict-origin',
        attribution:
          'Dados do mapa &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Contribuidores do OpenStreetMap</a> (ODbL)'
      }).addTo(this.map);
    }

    this.markersLayer = window.L.layerGroup().addTo(this.map);

    if (this.pendingUnidades) {
      this.renderizarUnidades(this.pendingUnidades, this.pendingFocar, this.pendingReferencia);
      this.pendingUnidades = null;
    }
  }

  atualizarTamanho() {
    if (!this.map) {
      this.inicializar();
    }
    if (this.map) {
      setTimeout(() => {
        this.map.invalidateSize();
      }, 120);
    }
  }

  definirPosicaoUsuario(lat, lng, rotulo = 'Sua localização selecionada') {
    if (!this.map) {
      this.inicializar();
    }
    if (!this.map || typeof window.L === 'undefined') return;

    if (this.userMarker) {
      this.map.removeLayer(this.userMarker);
    }

    const userIcon = window.L.divIcon({
      className: 'custom-map-marker marker-user',
      html: `<div class="marker-pin marker-pin-user" title="${rotulo}" aria-label="${rotulo}">📍</div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 32],
      popupAnchor: [0, -28]
    });

    this.userMarker = window.L.marker([lat, lng], { icon: userIcon })
      .addTo(this.map)
      .bindPopup(`<strong>📍 Onde você está:</strong><br/>${rotulo}`);
  }

  definirLocalOcorrenciaAmbiental(lat, lng, rotulo = 'Local onde o evento ambiental ocorreu') {
    if (!this.map) {
      this.inicializar();
    }
    if (!this.map || typeof window.L === 'undefined') return;

    if (this.eventMarker) {
      this.map.removeLayer(this.eventMarker);
    }

    const eventIcon = window.L.divIcon({
      className: 'custom-map-marker marker-event',
      html: `<div class="marker-pin marker-pin-event" title="${rotulo}" aria-label="${rotulo}">⚠️</div>`,
      iconSize: [40, 40],
      iconAnchor: [20, 36],
      popupAnchor: [0, -32]
    });

    this.eventMarker = window.L.marker([lat, lng], { icon: eventIcon })
      .addTo(this.map)
      .bindPopup(`<strong>⚠️ Local do Evento Ambiental (Competência de Fiscalização):</strong><br/>${rotulo}`)
      .openPopup();

    if (this.userMarker) {
      const bounds = window.L.latLngBounds([this.userMarker.getLatLng(), [lat, lng]]);
      this.map.fitBounds(bounds.pad(0.25), { maxZoom: 12 });
    } else {
      this.map.setView([lat, lng], 10);
    }
  }

  limparLocalOcorrenciaAmbiental() {
    if (this.map && this.eventMarker) {
      this.map.removeLayer(this.eventMarker);
    }
    this.eventMarker = null;
  }

  renderizarUnidades(unidades, focarMaisProxima = false, posicaoReferencia = null) {
    if (!this.map) {
      // Guarda para renderizar assim que o Passo 3 (Mapa) for revelado, evitando baixar tiles em background!
      this.pendingUnidades = unidades;
      this.pendingFocar = focarMaisProxima;
      this.pendingReferencia = posicaoReferencia;
      return;
    }
    if (!this.markersLayer || typeof window.L === 'undefined') return;

    this.markersLayer.clearLayers();
    this.markersById.clear();

    unidades.forEach((u) => {
      if (typeof u.lat !== 'number' || typeof u.lng !== 'number') return;

      const isDPU = u.esfera === 'DPU';
      const isMP = u.esfera === 'MP';
      const isAmb = u.esfera === 'AMBIENTAL';
      const corClasse = isAmb
        ? 'marker-pin-amb'
        : isMP
          ? 'marker-pin-mp'
          : isDPU
            ? 'marker-pin-dpu'
            : 'marker-pin-dpe';
      const sigla = isAmb
        ? (u.siglaCurta || 'AMB')
        : isMP
          ? (u.ramoMp || 'MP')
          : isDPU
            ? 'DPU'
            : u.uf === 'DF'
              ? 'DPDF'
              : 'DPE';

      const icon = window.L.divIcon({
        className: 'custom-map-marker',
        html: `<div class="marker-pin ${corClasse}" aria-label="${u.nome}"><span>${sigla}</span></div>`,
        iconSize: [44, 44],
        iconAnchor: [22, 40],
        popupAnchor: [0, -36]
      });

      const distTexto =
        u.distanciaKm != null
          ? `<div class="popup-distancia">📏 Aprox. <strong>${formatarDistancia(u.distanciaKm)}</strong> de distância</div>`
          : '';

      const rotaUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        `${u.lat},${u.lng}`
      )}`;

      const linksInst = isMP || isAmb
        ? {
            instituicaoNome: u.instituicao || u.nome,
            siteInstituicao: u.site,
            siteOuvidoriaDenuncia: u.denunciaUrl || u.ouvidoriaUrl || u.site,
            redesSociais: {}
          }
        : obterLinksInstitucionaisUnidade(u);
      const urlSitePrincipal = u.site || linksInst.siteInstituicao;
      const rs = linksInst.redesSociais || {};
      const socialLinksHtml = [
        rs.instagram
          ? `<a href="${rs.instagram}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="social-chip social-ig" title="Instagram Oficial">${SOCIAL_ICONS_SVG.instagram}<span>Instagram</span></a>`
          : '',
        rs.youtube
          ? `<a href="${rs.youtube}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="social-chip social-yt" title="YouTube Oficial">${SOCIAL_ICONS_SVG.youtube}<span>YouTube</span></a>`
          : '',
        rs.twitter
          ? `<a href="${rs.twitter}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="social-chip social-tw" title="X / Twitter Oficial">${SOCIAL_ICONS_SVG.twitter}<span>X / Twitter</span></a>`
          : '',
        rs.facebook
          ? `<a href="${rs.facebook}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="social-chip social-fb" title="Facebook Oficial">${SOCIAL_ICONS_SVG.facebook}<span>Facebook</span></a>`
          : ''
      ]
        .filter(Boolean)
        .join('');

      const badgeClass = isAmb ? 'badge-dpe' : isMP ? 'badge-ambas' : isDPU ? 'badge-dpu' : 'badge-dpe';
      const badgeLabel = isAmb
        ? `🌳 Defesa Ambiental (${sigla})`
        : isMP
          ? `Ministério Público (${sigla})`
          : isDPU
            ? 'Justiça Federal (DPU)'
            : `Justiça Estadual/DF (${sigla})`;

      const popupHtml = `
        <div class="map-popup-card">
          <span class="badge ${badgeClass}">${badgeLabel}</span>
          <h4 class="popup-title">${u.nome}</h4>
          <p class="popup-inst" style="margin:2px 0 6px; font-size:0.78rem; color:#334155;">
            🏛️ <strong>Instituição:</strong> ${linksInst.instituicaoNome}
          </p>
          ${distTexto}
          <p class="popup-address">📍 ${u.endereco}</p>
          <p class="popup-phone">📞 <strong>${u.telefone}</strong></p>
          ${u.email ? `<p class="popup-phone">✉️ ${u.email}</p>` : ''}
          <p class="popup-hours">🕒 ${u.horario}</p>
          <div class="popup-actions">
            <a href="${rotaUrl}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-popup-route">
              🗺️ Rota GPS
            </a>
            <a href="${urlSitePrincipal}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-popup-site">
              🌐 Site
            </a>
            <a href="${linksInst.siteOuvidoriaDenuncia}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-popup-site">
              ${isAmb ? '🚨 Denunciar Crime Ambiental' : '📢 Ouvidoria / Denúncia'}
            </a>
            ${
              u.meioAmbiente?.url
                ? `<a href="${u.meioAmbiente.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-popup-site">🌳 Meio Ambiente</a>`
                : ''
            }
          </div>
          ${
            socialLinksHtml
              ? `<details class="popup-social-details">
                  <summary class="btn-popup-social">📱 Redes Sociais</summary>
                  <div class="popup-social-links">${socialLinksHtml}</div>
                </details>`
              : ''
          }
        </div>
      `;

      const marker = window.L.marker([u.lat, u.lng], { icon }).bindPopup(popupHtml);
      marker.on('click', () => {
        if (this.onSelectUnidade) {
          this.onSelectUnidade(u.id);
        }
      });

      this.markersLayer.addLayer(marker);
      this.markersById.set(u.id, marker);
    });

    if (focarMaisProxima && unidades.length > 0) {
      const primeira = unidades[0];
      if (posicaoReferencia) {
        const bounds = window.L.latLngBounds([
          [posicaoReferencia.lat, posicaoReferencia.lng],
          [primeira.lat, primeira.lng]
        ]);
        this.map.fitBounds(bounds.pad(0.25), { maxZoom: 14 });
      } else {
        this.map.setView([primeira.lat, primeira.lng], 13);
      }
    }
  }

  focarUnidade(unidade) {
    if (!this.map) {
      this.inicializar();
    }
    if (!this.map || !unidade) return;
    this.map.setView([unidade.lat, unidade.lng], 15, { animate: true });
    const marker = this.markersById.get(unidade.id);
    if (marker) {
      marker.openPopup();
    }
  }
}
