/**
 * Módulo de Geolocalização, Integração IBGE (5.570 municípios),
 * Geocodificação e Descoberta Dinâmica de Defensorias no OpenStreetMap (Nominatim)
 * + Mapa Interativo Leaflet.
 */

import { UNIDADES_DEFENSORIA, DEFENSORIAS_POR_UF, obterLinksInstitucionaisUnidade } from './data-defensorias.js';

/**
 * Fórmula de Haversine para distância em km entre duas coordenadas
 */
export function calcularDistanciaKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Raio da Terra em km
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
 */
const cacheMunicipiosUF = new Map();

export async function carregarMunicipiosIBGE(uf) {
  if (!uf) return [];
  const sigla = uf.toUpperCase();
  if (cacheMunicipiosUF.has(sigla)) {
    return cacheMunicipiosUF.get(sigla);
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
 * Geocodifica uma cidade brasileira usando OpenStreetMap Nominatim
 * e também pesquisa se há unidade da Defensoria Pública mapeada no OSM naquela cidade!
 */
export async function buscarCoordenadasEDefensoriasCidade(cidade, uf) {
  const estadoInfo = DEFENSORIAS_POR_UF[uf] || {};
  const queryCidade = `${cidade}, ${estadoInfo.estado || uf}, Brasil`;

  let coordCidade = null;
  const unidadesDescobertasOSM = [];

  try {
    // 1. Coordenadas do município
    const urlCidade = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=${encodeURIComponent(
      queryCidade
    )}`;
    const respCidade = await fetch(urlCidade, {
      headers: { 'Accept-Language': 'pt-BR' },
      referrerPolicy: 'no-referrer',
      credentials: 'omit'
    });
    if (respCidade.ok) {
      const jsonCidade = await respCidade.json();
      if (jsonCidade && jsonCidade.length > 0) {
        coordCidade = {
          lat: parseFloat(jsonCidade[0].lat),
          lng: parseFloat(jsonCidade[0].lon),
          displayName: jsonCidade[0].display_name
        };
      }
    }

    // 2. Busca unidades de Defensoria Pública mapeadas no OpenStreetMap nessa cidade
    const queryDefensoria = `Defensoria Pública, ${cidade}, ${uf}, Brasil`;
    const urlDef = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=5&countrycodes=br&q=${encodeURIComponent(
      queryDefensoria
    )}`;
    const respDef = await fetch(urlDef, {
      headers: { 'Accept-Language': 'pt-BR' },
      referrerPolicy: 'no-referrer',
      credentials: 'omit'
    });
    if (respDef.ok) {
      const jsonDef = await respDef.json();
      if (Array.isArray(jsonDef)) {
        jsonDef.forEach((item, index) => {
          const nomeItem = item.name || item.display_name.split(',')[0];
          const isDPU =
            /uni[aã]o|\bdpu\b|federal/i.test(nomeItem) ||
            /uni[aã]o|\bdpu\b/i.test(item.display_name);
          const esfera = isDPU ? 'DPU' : 'DPE';

          unidadesDescobertasOSM.push({
            id: `osm-${uf}-${cidade}-${index}-${item.place_id}`,
            nome: `${nomeItem} (${cidade}/${uf})`,
            esfera,
            uf,
            cidade,
            endereco: item.display_name,
            telefone: isDPU
              ? '0800 644 4048 / Atendimento DPU'
              : estadoInfo.dpeTelefone || 'Disque 129',
            horario: 'Consulte o canal oficial ou Disque 129 para horário local',
            site: isDPU
              ? estadoInfo.dpuSite || 'https://www.dpu.def.br'
              : estadoInfo.dpeSite || 'https://www.anadep.org.br',
            lat: parseFloat(item.lat),
            lng: parseFloat(item.lon),
            servicos: isDPU
              ? ['INSS e Previdência', 'BPC/LOAS', 'Auxílios Federais', 'Caixa Econômica Federal']
              : ['Família', 'Saúde', 'Criminal', 'Direitos da Mulher', 'Cível e Consumidor'],
            origemOSM: true
          });
        });
      }
    }
  } catch (err) {
    console.warn('Erro ao consultar Nominatim/OSM:', err);
  }

  return {
    coordCidade,
    unidadesDescobertasOSM
  };
}

/**
 * Consulta um CEP brasileiro na API gratuita ViaCEP e obtém coordenadas geográficas
 * via OpenStreetMap Nominatim (com fallback para a cidade/UF caso o logradouro não esteja geocodificado).
 */
export async function buscarLocalizacaoPorCEP(cepBruto) {
  const cepLimpo = String(cepBruto || '').replace(/\D/g, '');
  if (cepLimpo.length !== 8) {
    throw new Error('Digite um CEP válido com 8 números (ex.: 01014-000).');
  }

  const respViaCep = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`, {
    referrerPolicy: 'no-referrer',
    credentials: 'omit'
  });
  if (!respViaCep.ok) {
    throw new Error('Não foi possível consultar o serviço de CEP no momento.');
  }

  const dadosCep = await respViaCep.json();
  if (dadosCep.erro) {
    throw new Error('CEP não encontrado. Verifique os 8 números digitados.');
  }

  const uf = dadosCep.uf;
  const cidade = dadosCep.localidade;
  const bairro = dadosCep.bairro || '';
  const logradouro = dadosCep.logradouro || '';

  // Tenta geocodificar o endereço completo ou a cidade no Nominatim
  let coord = null;
  const queries = [
    logradouro ? `${logradouro}, ${cidade}, ${uf}, Brasil` : null,
    `${cidade}, ${uf}, Brasil`
  ].filter(Boolean);

  for (const q of queries) {
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=${encodeURIComponent(
        q
      )}`;
      const resp = await fetch(url, {
        headers: { 'Accept-Language': 'pt-BR' },
        referrerPolicy: 'no-referrer',
        credentials: 'omit'
      });
      if (resp.ok) {
        const json = await resp.json();
        if (json && json.length > 0) {
          coord = {
            lat: parseFloat(json[0].lat),
            lng: parseFloat(json[0].lon)
          };
          break;
        }
      }
    } catch (e) {
      console.warn('Falha ao geocodificar query de CEP:', e);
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
 * Obtém localização GPS do navegador do usuário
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
          msg = 'Permissão de localização negada. Você pode escolher seu Estado e Cidade manualmente ao lado.';
        } else if (err.code === 2) {
          msg = 'Sinal de GPS indisponível no momento. Escolha seu Estado e Cidade na busca.';
        } else if (err.code === 3) {
          msg = 'Tempo esgotado ao buscar GPS. Escolha seu Estado e Cidade na busca.';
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
 */
export class GerenciadorMapa {
  constructor(containerId, onSelectUnidade) {
    this.containerId = containerId;
    this.onSelectUnidade = onSelectUnidade;
    this.map = null;
    this.markersLayer = null;
    this.userMarker = null;
    this.markersById = new Map();
  }

  inicializar() {
    const el = document.getElementById(this.containerId);
    if (!el || typeof window.L === 'undefined') return;

    if (this.map) {
      this.map.invalidateSize();
      return;
    }

    // Centro inicial: Brasil
    this.map = window.L.map(this.containerId, {
      zoomControl: true,
      scrollWheelZoom: true
    }).setView([-14.235, -51.9253], 4);

    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }).addTo(this.map);

    this.markersLayer = window.L.layerGroup().addTo(this.map);
  }

  atualizarTamanho() {
    if (this.map) {
      setTimeout(() => {
        this.map.invalidateSize();
      }, 120);
    }
  }

  definirPosicaoUsuario(lat, lng, rotulo = 'Sua localização selecionada') {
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
      .bindPopup(`<strong>${rotulo}</strong>`);
  }

  renderizarUnidades(unidades, focarMaisProxima = false, posicaoReferencia = null) {
    if (!this.map || !this.markersLayer || typeof window.L === 'undefined') return;

    this.markersLayer.clearLayers();
    this.markersById.clear();

    unidades.forEach((u) => {
      if (typeof u.lat !== 'number' || typeof u.lng !== 'number') return;

      const isDPU = u.esfera === 'DPU';
      const corClasse = isDPU ? 'marker-pin-dpu' : 'marker-pin-dpe';
      const sigla = isDPU ? 'DPU' : u.uf === 'DF' ? 'DPDF' : 'DPE';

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

      const linksInst = obterLinksInstitucionaisUnidade(u);
      const urlSitePrincipal = u.site || linksInst.siteInstituicao;
      const rs = linksInst.redesSociais || {};
      const socialLinksHtml = [
        rs.instagram
          ? `<a href="${rs.instagram}" target="_blank" rel="noopener noreferrer" class="social-chip social-ig" title="Instagram">📸 Instagram</a>`
          : '',
        rs.youtube
          ? `<a href="${rs.youtube}" target="_blank" rel="noopener noreferrer" class="social-chip social-yt" title="YouTube">▶️ YouTube</a>`
          : '',
        rs.twitter
          ? `<a href="${rs.twitter}" target="_blank" rel="noopener noreferrer" class="social-chip social-tw" title="Twitter / X">✖️ Twitter/X</a>`
          : '',
        rs.facebook
          ? `<a href="${rs.facebook}" target="_blank" rel="noopener noreferrer" class="social-chip social-fb" title="Facebook">📘 Facebook</a>`
          : ''
      ]
        .filter(Boolean)
        .join('');

      const popupHtml = `
        <div class="map-popup-card">
          <span class="badge ${isDPU ? 'badge-dpu' : 'badge-dpe'}">${
        isDPU ? 'Justiça Federal (DPU)' : 'Justiça Estadual/DF (' + sigla + ')'
      }</span>
          <h4 class="popup-title">${u.nome}</h4>
          <p class="popup-inst" style="margin:2px 0 6px; font-size:0.78rem; color:#334155;">
            🏛️ <strong>Instituição:</strong> ${linksInst.instituicaoNome}
          </p>
          ${distTexto}
          <p class="popup-address">📍 ${u.endereco}</p>
          <p class="popup-phone">📞 <strong>${u.telefone}</strong></p>
          <p class="popup-hours">🕒 ${u.horario}</p>
          <div class="popup-actions">
            <a href="${rotaUrl}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-popup-route">
              🗺️ Rota GPS
            </a>
            <a href="${urlSitePrincipal}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-popup-site">
              🌐 Site
            </a>
            <a href="${linksInst.siteOuvidoriaDenuncia}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-popup-site">
              📢 Ouvidoria / Denúncia
            </a>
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
    if (!this.map || !unidade) return;
    this.map.setView([unidade.lat, unidade.lng], 15, { animate: true });
    const marker = this.markersById.get(unidade.id);
    if (marker) {
      marker.openPopup();
    }
  }
}
