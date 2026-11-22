/**
 * Defensoras Populares — Controlador Principal da Aplicação
 * Gerencia:
 * - Os 3 modos de navegação:
 *   1. 'web' (Painel Web: Mapa + Filtros em tela única - padrão em telas desktop)
 *   2. 'wizard' (Modo App 1: Fluxo Guiado passo a passo: Público -> Processo -> Mapa)
 *   3. 'tabs' (Modo App 3: Abas Separadas: Aba Direitos / Aba Mapa)
 * - Persistência das preferências de navegação e acessibilidade no localStorage
 * - Filtragem interativa de Público-Alvo -> Tipos de Processos -> Esfera (DPE/DF vs DPU)
 * - Busca de qualquer município do Brasil (API IBGE + Nominatim/OSM) e Geolocalização GPS
 * - Acessibilidade: Síntese de Voz (Web Speech API pt-BR), Alto Contraste, Escala de Fonte e Avisos ARIA
 */

import { PUBLICOS_ALVO, TIPOS_PROCESSOS, ESFERAS_INFO } from './data-direitos.js';
import { UNIDADES_DEFENSORIA, DEFENSORIAS_POR_UF, DPU_INSTITUCIONAL, obterLinksInstitucionaisUnidade } from './data-defensorias.js';
import {
  calcularDistanciaKm,
  formatarDistancia,
  carregarMunicipiosIBGE,
  buscarCoordenadasEDefensoriasCidade,
  obterGeolocalizacaoUsuario,
  GerenciadorMapa
} from './map-service.js';

const STORAGE_KEY = 'defensoras_populares_prefs_v1';

// Estado Global da Aplicação
const state = {
  // Preferências do usuário
  appMode: window.innerWidth < 860 ? 'wizard' : 'web', // 'web' | 'wizard' | 'tabs'
  wizardStep: 1, // 1 | 2 | 3
  activeTab: 'direitos', // 'direitos' | 'mapa'
  fontScale: 1,
  highContrast: false,
  reduceMotion: false,
  autoTts: false,

  // Filtros de Direitos e Processos
  publicoSelecionadoId: null,
  processoSelecionadoId: null,
  esferaFiltro: 'TODAS', // 'TODAS' | 'DPE' | 'DPU'
  termoBuscaProcesso: '',

  // Filtros de Localização e Mapa
  ufSelecionada: '',
  cidadeSelecionada: '',
  posicaoReferencia: null, // { lat, lng, rotulo }
  unidadesExtrasOSM: [],
  unidadeDestacadaId: null
};

let gerenciadorMapa = null;

/* ==========================================================================
   1. Inicialização e Preferências Salvas
   ========================================================================== */
function carregarPreferencias() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.appMode && ['web', 'wizard', 'tabs'].includes(saved.appMode)) {
      state.appMode = saved.appMode;
    }
    if (saved.fontScale) state.fontScale = Number(saved.fontScale) || 1;
    if (typeof saved.highContrast === 'boolean') state.highContrast = saved.highContrast;
    if (typeof saved.reduceMotion === 'boolean') state.reduceMotion = saved.reduceMotion;
    if (typeof saved.autoTts === 'boolean') state.autoTts = saved.autoTts;
  } catch (e) {
    console.warn('Não foi possível ler preferências salvas:', e);
  }
}

function salvarPreferencias() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        appMode: state.appMode,
        fontScale: state.fontScale,
        highContrast: state.highContrast,
        reduceMotion: state.reduceMotion,
        autoTts: state.autoTts
      })
    );
  } catch (e) {
    console.warn('Não foi possível salvar preferências:', e);
  }
}

function aplicarAcessibilidadeVisual() {
  document.documentElement.style.setProperty('--font-scale', String(state.fontScale));
  document.body.classList.toggle('high-contrast', state.highContrast);
  document.body.classList.toggle('reduce-motion', state.reduceMotion);

  const btnContrast = document.getElementById('btn-contrast-toggle');
  if (btnContrast) {
    btnContrast.setAttribute('aria-pressed', String(state.highContrast));
  }
}

function anunciarAria(mensagem) {
  const el = document.getElementById('aria-announcer');
  if (el) {
    el.textContent = '';
    setTimeout(() => {
      el.textContent = mensagem;
    }, 40);
  }
}

/* ==========================================================================
   2. Leitura em Voz Alta (Text-to-Speech Acessível em Português)
   ========================================================================== */
export function lerTextoEmVozAlta(texto) {
  if (!('speechSynthesis' in window)) {
    alert('Seu navegador não possui suporte a leitura em voz alta.');
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(texto);
  utterance.lang = 'pt-BR';
  utterance.rate = 1.0;

  const btnStop = document.getElementById('btn-tts-stop');
  if (btnStop) btnStop.hidden = false;

  utterance.onend = () => {
    if (btnStop) btnStop.hidden = true;
  };
  utterance.onerror = () => {
    if (btnStop) btnStop.hidden = true;
  };

  window.speechSynthesis.speak(utterance);
}

export function pararLeituraVozAlta() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  const btnStop = document.getElementById('btn-tts-stop');
  if (btnStop) btnStop.hidden = true;
}

/* ==========================================================================
   3. Gerenciamento dos 3 Modos de Navegação (Web / Fluxo Guiado / Abas)
   ========================================================================== */
function aplicarModoNavegacao() {
  const grid = document.getElementById('workspace-grid');
  const wizardStepper = document.getElementById('wizard-stepper');
  const tabsBar = document.getElementById('tabs-bar');

  const colDireitos = document.getElementById('col-guia-direitos');
  const colMapa = document.getElementById('col-mapa-unidades');
  const secaoPublico = document.getElementById('secao-publico');
  const secaoProcessos = document.getElementById('secao-processos');

  const wizardNavStep2 = document.getElementById('wizard-nav-step2');
  const wizardNavStep3 = document.getElementById('wizard-nav-step3');

  // Atualiza pílulas do topo
  document.querySelectorAll('[data-set-mode]').forEach((btn) => {
    const isAtivo = btn.getAttribute('data-set-mode') === state.appMode;
    btn.classList.toggle('active', isAtivo);
    btn.setAttribute('aria-pressed', String(isAtivo));
  });

  grid.classList.remove('mode-web', 'mode-wizard', 'mode-tabs');
  grid.classList.add(`mode-${state.appMode}`);

  if (state.appMode === 'web') {
    // Modo 2 (Web): Tudo visível lado a lado
    wizardStepper.hidden = true;
    tabsBar.hidden = true;
    colDireitos.hidden = false;
    colMapa.hidden = false;
    secaoPublico.hidden = false;
    secaoProcessos.hidden = false;
    wizardNavStep2.hidden = true;
    wizardNavStep3.hidden = true;
    gerenciadorMapa?.atualizarTamanho();
  } else if (state.appMode === 'wizard') {
    // Modo 1 (App - Fluxo Guiado em 3 Passos)
    wizardStepper.hidden = false;
    tabsBar.hidden = true;
    wizardNavStep2.hidden = false;
    wizardNavStep3.hidden = false;

    document.querySelectorAll('[data-wizard-step]').forEach((btn) => {
      const step = Number(btn.getAttribute('data-wizard-step'));
      const ativo = step === state.wizardStep;
      btn.classList.toggle('active', ativo);
      if (ativo) {
        btn.setAttribute('aria-current', 'step');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    if (state.wizardStep === 1) {
      colDireitos.hidden = false;
      secaoPublico.hidden = false;
      secaoProcessos.hidden = true;
      colMapa.hidden = true;
    } else if (state.wizardStep === 2) {
      colDireitos.hidden = false;
      secaoPublico.hidden = true;
      secaoProcessos.hidden = false;
      colMapa.hidden = true;
    } else {
      colDireitos.hidden = true;
      colMapa.hidden = false;
      gerenciadorMapa?.atualizarTamanho();
    }
  } else if (state.appMode === 'tabs') {
    // Modo 3 (App - Abas Separadas)
    wizardStepper.hidden = true;
    tabsBar.hidden = false;
    secaoPublico.hidden = false;
    secaoProcessos.hidden = false;
    wizardNavStep2.hidden = true;
    wizardNavStep3.hidden = true;

    const isDireitos = state.activeTab === 'direitos';
    colDireitos.hidden = !isDireitos;
    colMapa.hidden = isDireitos;

    document.querySelectorAll('[data-tab-target]').forEach((btn) => {
      const target = btn.getAttribute('data-tab-target');
      const ativo = target === state.activeTab;
      btn.classList.toggle('active', ativo);
      btn.setAttribute('aria-selected', String(ativo));
    });

    if (!isDireitos) {
      gerenciadorMapa?.atualizarTamanho();
    }
  }

  atualizarResumosWizard();
}

function atualizarResumosWizard() {
  const s1 = document.getElementById('step1-summary');
  const s2 = document.getElementById('step2-summary');
  const s3 = document.getElementById('step3-summary');

  const pub = PUBLICOS_ALVO.find((p) => p.id === state.publicoSelecionadoId);
  if (s1) {
    s1.textContent = pub ? `Selecionado: ${pub.nome}` : 'Escolha o público beneficiado';
  }

  const proc = TIPOS_PROCESSOS.find((p) => p.id === state.processoSelecionadoId);
  if (s2) {
    s2.textContent = proc
      ? `${proc.esfera === 'DPU' ? 'DPU (Federal)' : 'DPE/DF (Estadual)'} • ${proc.area}`
      : 'Veja qual Defensoria age';
  }

  if (s3) {
    if (state.cidadeSelecionada && state.ufSelecionada) {
      s3.textContent = `${state.cidadeSelecionada} - ${state.ufSelecionada}`;
    } else if (state.ufSelecionada) {
      s3.textContent = `Estado: ${state.ufSelecionada}`;
    } else if (state.posicaoReferencia) {
      s3.textContent = 'Ordenado por GPS';
    } else {
      s3.textContent = 'Mapa e unidade mais próxima';
    }
  }
}

/* ==========================================================================
   4. Renderização de Públicos-Alvo (Passo 1)
   ========================================================================== */
function renderizarPublicos() {
  const container = document.getElementById('grid-publicos');
  const btnLimpar = document.getElementById('btn-limpar-publico');
  if (!container) return;

  btnLimpar.hidden = !state.publicoSelecionadoId;

  container.innerHTML = PUBLICOS_ALVO.map((p) => {
    const selecionado = p.id === state.publicoSelecionadoId;
    return `
      <button
        type="button"
        role="option"
        aria-selected="${selecionado}"
        class="publico-card ${selecionado ? 'selected' : ''}"
        data-publico-id="${p.id}"
      >
        <div class="publico-card-top">
          <span class="publico-icon" aria-hidden="true">${p.icone}</span>
          <span class="publico-name">${p.nome}</span>
        </div>
        <p class="publico-desc">${p.descricaoCurta}</p>
      </button>
    `;
  }).join('');

  container.querySelectorAll('[data-publico-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-publico-id');
      selecionarPublico(id);
    });
  });
}

function selecionarPublico(id) {
  if (state.publicoSelecionadoId === id && state.appMode !== 'wizard') {
    state.publicoSelecionadoId = null;
  } else {
    state.publicoSelecionadoId = id;
  }

  const pub = PUBLICOS_ALVO.find((p) => p.id === state.publicoSelecionadoId);
  if (pub) {
    anunciarAria(`Público selecionado: ${pub.nome}. Filtrando tipos de processos correspondentes.`);
  } else {
    anunciarAria('Mostrando processos para todos os públicos.');
  }

  // Se estiver no modo Fluxo Guiado e selecionou um público, avança automaticamente para o Passo 2
  if (state.appMode === 'wizard' && state.publicoSelecionadoId) {
    state.wizardStep = 2;
  }

  renderizarPublicos();
  renderizarProcessos();
  aplicarModoNavegacao();
}

/* ==========================================================================
   5. Renderização de Tipos de Processos e Indicação de Defensoria (Passo 2)
   ========================================================================== */
function obterProcessosFiltrados() {
  const termo = state.termoBuscaProcesso.trim().toLowerCase();

  return TIPOS_PROCESSOS.filter((proc) => {
    // Filtro por público-alvo
    if (state.publicoSelecionadoId && !proc.publicos.includes(state.publicoSelecionadoId)) {
      return false;
    }

    // Filtro por esfera (DPE ou DPU)
    if (state.esferaFiltro !== 'TODAS') {
      if (proc.esfera !== 'AMBAS' && proc.esfera !== state.esferaFiltro) {
        return false;
      }
    }

    // Filtro por texto livre
    if (termo) {
      const textoAlvo = `${proc.titulo} ${proc.termoJuridico} ${proc.area} ${proc.quandoProcurar} ${proc.comoFunciona}`.toLowerCase();
      if (!textoAlvo.includes(termo)) {
        return false;
      }
    }

    return true;
  });
}

function renderizarProcessos() {
  const container = document.getElementById('lista-processos');
  const statusEl = document.getElementById('status-filtro-processos');
  if (!container || !statusEl) return;

  const filtrados = obterProcessosFiltrados();
  const pubObj = PUBLICOS_ALVO.find((p) => p.id === state.publicoSelecionadoId);

  if (pubObj) {
    statusEl.innerHTML = `
      <div>
        <strong>${pubObj.icone} Público selecionado: ${pubObj.nome}</strong>
        <p style="margin:4px 0 0;">${pubObj.explicacaoSimples}</p>
        <p style="margin:4px 0 0; font-weight:700;">Exibindo ${filtrados.length} tipo(s) de processo(s) indicados para este público.</p>
      </div>
    `;
  } else {
    statusEl.innerHTML = `Exibindo <strong>${filtrados.length}</strong> categorias de processos gratuitos atendidos pelas Defensorias Públicas. Selecione um público acima para filtrar.`;
  }

  if (filtrados.length === 0) {
    container.innerHTML = `
      <div class="processo-card">
        <p><strong>Nenhum tipo de processo encontrado com os filtros atuais.</strong></p>
        <button type="button" id="btn-reset-filtros-proc" class="btn-secondary btn-sm">
          Limpar filtros de busca
        </button>
      </div>
    `;
    document.getElementById('btn-reset-filtros-proc')?.addEventListener('click', () => {
      state.publicoSelecionadoId = null;
      state.esferaFiltro = 'TODAS';
      state.termoBuscaProcesso = '';
      document.getElementById('input-busca-processo').value = '';
      document.getElementById('select-filtro-esfera').value = 'TODAS';
      renderizarPublicos();
      renderizarProcessos();
      renderizarUnidadesEMapa();
    });
    return;
  }

  container.innerHTML = filtrados
    .map((proc) => {
      const esferaInfo = ESFERAS_INFO[proc.esfera] || ESFERAS_INFO.DPE;
      const selecionado = proc.id === state.processoSelecionadoId;

      const publicosNomes = proc.publicos
        .map((pid) => {
          const p = PUBLICOS_ALVO.find((item) => item.id === pid);
          return p ? `${p.icone} ${p.nome}` : '';
        })
        .filter(Boolean);

      const textoTts = `${proc.titulo}. Defensoria indicada: ${esferaInfo.nome}. Quando procurar: ${proc.quandoProcurar}. Como funciona: ${proc.comoFunciona}. Documentos necessários: ${proc.documentosNecessarios.join(', ')}.`;

      return `
        <article class="processo-card ${selecionado ? 'selected' : ''}" data-processo-card="${proc.id}">
          <div class="processo-header">
            <div class="processo-badges">
              <span class="badge ${esferaInfo.badgeClass}" title="${esferaInfo.nome}">
                🏛️ Indicado: ${esferaInfo.sigla} (${proc.esfera === 'DPU' ? 'Justiça Federal' : proc.esfera === 'DPE' ? 'Justiça Estadual/DF' : 'Estadual ou Federal'})
              </span>
              <span class="badge badge-neutral">📂 Área: ${proc.area}</span>
              ${proc.urgente ? '<span class="badge badge-urgente">⚡ Aceita Pedido Liminar de Urgência</span>' : ''}
            </div>

            <button
              type="button"
              class="btn-listen-inline"
              data-tts-processo="${proc.id}"
              aria-label="Ouvir explicação do processo ${proc.titulo}"
            >
              🔊 Ouvir
            </button>
          </div>

          <h3 class="processo-title">${proc.titulo}</h3>
          <p class="processo-legal-term">Nome técnico do processo: ${proc.termoJuridico}</p>

          <div class="processo-body">
            <p><strong>Quando a Defensoria é indicada:</strong> ${proc.quandoProcurar}</p>
            <p><strong>Como a Defensoria age:</strong> ${proc.comoFunciona}</p>
          </div>

          <div class="unidade-servicos" aria-label="Públicos atendidos neste tipo de processo">
            ${publicosNomes.map((nome) => `<span class="servico-tag">${nome}</span>`).join('')}
          </div>

          <details class="docs-details" ${selecionado ? 'open' : ''}>
            <summary>📋 Ver documentos básicos para levar no atendimento (${proc.documentosNecessarios.length} itens)</summary>
            <ul class="docs-list">
              ${proc.documentosNecessarios.map((doc) => `<li>${doc}</li>`).join('')}
            </ul>
          </details>

          <div class="processo-actions">
            <span style="font-size:0.82rem; color:var(--text-muted);">
              Critério: ${esferaInfo.criterioRenda}
            </span>
            <button
              type="button"
              class="btn-primary btn-sm"
              data-selecionar-processo="${proc.id}"
            >
              🗺️ Localizar ${esferaInfo.sigla} mais próxima para este caso →
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  // Eventos de áudio (TTS)
  container.querySelectorAll('[data-tts-processo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-tts-processo');
      const proc = TIPOS_PROCESSOS.find((p) => p.id === id);
      if (!proc) return;
      const esferaInfo = ESFERAS_INFO[proc.esfera] || ESFERAS_INFO.DPE;
      const texto = `${proc.titulo}. Defensoria indicada: ${esferaInfo.nome}. Quando procurar: ${proc.quandoProcurar}. Como a Defensoria age: ${proc.comoFunciona}. Documentos necessários: ${proc.documentosNecessarios.join('. ')}.`;
      lerTextoEmVozAlta(texto);
    });
  });

  // Eventos de selecionar processo para ver no mapa
  container.querySelectorAll('[data-selecionar-processo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-selecionar-processo');
      selecionarProcessoParaMapa(id);
    });
  });
}

function selecionarProcessoParaMapa(processoId) {
  const proc = TIPOS_PROCESSOS.find((p) => p.id === processoId);
  if (!proc) return;

  state.processoSelecionadoId = proc.id;

  // Filtra automaticamente o mapa para a esfera recomendada (DPE ou DPU)
  if (proc.esfera === 'DPE' || proc.esfera === 'DPU') {
    state.esferaFiltro = proc.esfera;
    const selectEsfera = document.getElementById('select-filtro-esfera');
    if (selectEsfera) selectEsfera.value = proc.esfera;
  } else {
    state.esferaFiltro = 'TODAS';
    const selectEsfera = document.getElementById('select-filtro-esfera');
    if (selectEsfera) selectEsfera.value = 'TODAS';
  }

  if (state.autoTts) {
    const esferaInfo = ESFERAS_INFO[proc.esfera] || ESFERAS_INFO.DPE;
    lerTextoEmVozAlta(
      `Caso selecionado: ${proc.titulo}. Você deve procurar a ${esferaInfo.nome}. Veja no mapa a unidade mais próxima.`
    );
  }

  // Navega para o mapa dependendo do modo
  if (state.appMode === 'wizard') {
    state.wizardStep = 3;
  } else if (state.appMode === 'tabs') {
    state.activeTab = 'mapa';
  }

  renderizarProcessos();
  renderizarBannerCasoSelecionado();
  renderizarUnidadesEMapa(true);
  aplicarModoNavegacao();

  // Em modo web, rola suavemente até a coluna do mapa em telas menores
  if (state.appMode === 'web' && window.innerWidth < 1024) {
    document.getElementById('col-mapa-unidades')?.scrollIntoView({ behavior: 'smooth' });
  }
}

function renderizarBannerCasoSelecionado() {
  const banner = document.getElementById('banner-caso-selecionado');
  if (!banner) return;

  const proc = TIPOS_PROCESSOS.find((p) => p.id === state.processoSelecionadoId);
  if (!proc) {
    banner.hidden = true;
    banner.innerHTML = '';
    return;
  }

  const esferaInfo = ESFERAS_INFO[proc.esfera] || ESFERAS_INFO.DPE;
  banner.hidden = false;
  banner.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;">
      <div>
        <span class="badge ${esferaInfo.badgeClass}">Defensoria Indicada: ${esferaInfo.sigla}</span>
        <strong style="display:block; margin-top:4px;">Caso selecionado: ${proc.titulo}</strong>
        <small>O mapa abaixo está destacando as unidades da <strong>${esferaInfo.nome}</strong> mais próximas de você.</small>
      </div>
      <button type="button" id="btn-limpar-caso-mapa" class="btn-secondary btn-sm">
        Ver todas as Defensorias (DPE + DPU)
      </button>
    </div>
  `;

  document.getElementById('btn-limpar-caso-mapa')?.addEventListener('click', () => {
    state.processoSelecionadoId = null;
    state.esferaFiltro = 'TODAS';
    const selectEsfera = document.getElementById('select-filtro-esfera');
    if (selectEsfera) selectEsfera.value = 'TODAS';
    renderizarBannerCasoSelecionado();
    renderizarProcessos();
    renderizarUnidadesEMapa();
    atualizarResumosWizard();
  });
}

/* ==========================================================================
   6. Mapa, Geolocalização GPS e Busca de Qualquer Cidade do Brasil (IBGE + OSM)
   ========================================================================== */
function popularSelectUFs() {
  const selectUf = document.getElementById('select-uf');
  if (!selectUf) return;

  const ufsOrdenadas = Object.values(DEFENSORIAS_POR_UF).sort((a, b) =>
    a.estado.localeCompare(b.estado, 'pt-BR')
  );

  selectUf.innerHTML =
    '<option value="">Todos os Estados (Brasil)</option>' +
    ufsOrdenadas
      .map((item) => `<option value="${item.uf}">${item.estado} (${item.uf})</option>`)
      .join('');
}

async function aoMudarUF(uf) {
  state.ufSelecionada = uf;
  state.cidadeSelecionada = '';
  const inputCidade = document.getElementById('input-cidade');
  const datalist = document.getElementById('datalist-municipios-ibge');
  if (inputCidade) inputCidade.value = '';

  renderizarCardOrientacaoEstadual();
  renderizarUnidadesEMapa(true);
  atualizarResumosWizard();

  if (!uf) {
    if (datalist) datalist.innerHTML = '';
    return;
  }

  if (inputCidade) {
    inputCidade.placeholder = `Carregando todos os municípios de ${uf} (IBGE)...`;
  }

  const municipios = await carregarMunicipiosIBGE(uf);
  if (datalist) {
    datalist.innerHTML = municipios
      .map((m) => `<option value="${m.nome}"></option>`)
      .join('');
  }
  if (inputCidade) {
    inputCidade.placeholder = `Digite ou escolha um dos ${municipios.length} municípios de ${uf}...`;
  }
}

async function executarBuscaCidade(event) {
  if (event) event.preventDefault();

  const selectUf = document.getElementById('select-uf');
  const inputCidade = document.getElementById('input-cidade');
  const statusGps = document.getElementById('gps-status-msg');

  const uf = selectUf?.value || state.ufSelecionada;
  const cidade = inputCidade?.value.trim() || '';

  if (!uf && !cidade) {
    renderizarUnidadesEMapa(true);
    return;
  }

  state.ufSelecionada = uf;
  state.cidadeSelecionada = cidade;

  if (!cidade) {
    renderizarCardOrientacaoEstadual();
    renderizarUnidadesEMapa(true);
    return;
  }

  if (statusGps) {
    statusGps.textContent = `⏳ Localizando "${cidade}${uf ? ' - ' + uf : ''}" e buscando unidades próximas...`;
  }

  const { coordCidade, unidadesDescobertasOSM } = await buscarCoordenadasEDefensoriasCidade(
    cidade,
    uf
  );

  // Mescla unidades descobertas no OpenStreetMap para cidades do interior
  if (unidadesDescobertasOSM.length > 0) {
    const idsExistentes = new Set(state.unidadesExtrasOSM.map((u) => u.id));
    unidadesDescobertasOSM.forEach((nova) => {
      if (!idsExistentes.has(nova.id)) {
        state.unidadesExtrasOSM.push(nova);
      }
    });
  }

  if (coordCidade) {
    state.posicaoReferencia = {
      lat: coordCidade.lat,
      lng: coordCidade.lng,
      rotulo: `Município: ${cidade}${uf ? ' / ' + uf : ''}`
    };
    gerenciadorMapa?.definirPosicaoUsuario(
      coordCidade.lat,
      coordCidade.lng,
      state.posicaoReferencia.rotulo
    );
    if (statusGps) {
      statusGps.textContent = `✅ Exibindo as Defensorias mais próximas de ${cidade}${uf ? '/' + uf : ''} ordenadas por distância.`;
    }
  } else {
    if (statusGps) {
      statusGps.textContent = `ℹ️ Mostrando unidades de referência do estado ${uf || ''}.`;
    }
  }

  renderizarCardOrientacaoEstadual();
  renderizarUnidadesEMapa(true);
  atualizarResumosWizard();
}

async function acionarGeolocalizacaoGPS() {
  const statusGps = document.getElementById('gps-status-msg');
  const btnGps = document.getElementById('btn-usar-gps');

  if (statusGps) statusGps.textContent = '⏳ Obtendo sua localização por GPS...';
  if (btnGps) btnGps.disabled = true;

  try {
    const pos = await obterGeolocalizacaoUsuario();
    state.posicaoReferencia = {
      lat: pos.lat,
      lng: pos.lng,
      rotulo: 'Sua localização atual (GPS)'
    };

    // Ao usar GPS, limpa filtro restrito de UF para ordenar por proximidade real (mesmo em divisa de estados)
    state.ufSelecionada = '';
    const selectUf = document.getElementById('select-uf');
    if (selectUf) selectUf.value = '';

    gerenciadorMapa?.definirPosicaoUsuario(
      pos.lat,
      pos.lng,
      'Sua localização atual (GPS)'
    );

    renderizarUnidadesEMapa(true);

    if (statusGps) {
      statusGps.textContent = '✅ Localização encontrada! Unidades ordenadas da mais próxima para a mais distante.';
    }
    anunciarAria('Localização GPS ativada. Unidades das Defensorias ordenadas por proximidade.');
  } catch (err) {
    if (statusGps) {
      statusGps.textContent = `⚠️ ${err.message}`;
    }
  } finally {
    if (btnGps) btnGps.disabled = false;
    atualizarResumosWizard();
  }
}

function renderizarCardOrientacaoEstadual() {
  const card = document.getElementById('card-orientacao-estadual');
  if (!card) return;

  if (!state.ufSelecionada || !DEFENSORIAS_POR_UF[state.ufSelecionada]) {
    card.hidden = true;
    card.innerHTML = '';
    return;
  }

  const infoUf = DEFENSORIAS_POR_UF[state.ufSelecionada];
  const nomeCidadeTexto = state.cidadeSelecionada
    ? `em <strong>${state.cidadeSelecionada}/${infoUf.uf}</strong>`
    : `no estado de <strong>${infoUf.estado} (${infoUf.uf})</strong>`;

  card.hidden = false;
  card.innerHTML = `
    <h4>🌐 Portais Oficiais e Unidades do Interior ${nomeCidadeTexto}</h4>
    <p style="margin:0 0 6px;">
      As unidades do interior não possuem um domínio de site separado: elas ficam listadas dentro do <strong>Portal Oficial da ${infoUf.dpeSigla}</strong> (Estadual) e da <strong>DPU</strong> (Federal). Mesmo que seu município não tenha sede própria, todas as comarcas de <strong>${infoUf.estado}</strong> são atendidas pelo Polo Regional mais próximo ou remotamente (Disque <strong>${infoUf.dpeTelefone}</strong>):
    </p>
    <div class="uf-remote-links">
      <a href="${infoUf.dpeSite}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm">
        🏛️ Site Oficial ${infoUf.dpeSigla} (${infoUf.dpeSite.replace('https://', '')})
      </a>
      <a href="${infoUf.dpeAtendimentoOnline}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm">
        💻 Agendamento Online ${infoUf.dpeSigla}
      </a>
      <a href="${infoUf.dpeUnidadesInterior}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm">
        🏢 Lista de Comarcas / Interior (${infoUf.dpeSigla})
      </a>
      <a href="${infoUf.dpuSite}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm">
        🇧🇷 Unidades da DPU em ${infoUf.uf} (Federal)
      </a>
      <a href="${DPU_INSTITUCIONAL.atendimentoOnline}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm">
        📲 Atendimento Online DPU (SISDPU)
      </a>
    </div>
  `;
}

function obterUnidadesFiltradasEOrdenadas() {
  const todas = [...UNIDADES_DEFENSORIA, ...state.unidadesExtrasOSM];

  let filtradas = todas.filter((u) => {
    if (state.esferaFiltro !== 'TODAS' && u.esfera !== state.esferaFiltro) {
      return false;
    }
    if (state.ufSelecionada && u.uf !== state.ufSelecionada) {
      return false;
    }
    return true;
  });

  // Se houver posição de referência (GPS ou cidade geocodificada), calcula distância em km
  if (state.posicaoReferencia) {
    filtradas = filtradas.map((u) => ({
      ...u,
      distanciaKm: calcularDistanciaKm(
        state.posicaoReferencia.lat,
        state.posicaoReferencia.lng,
        u.lat,
        u.lng
      )
    }));
    filtradas.sort((a, b) => a.distanciaKm - b.distanciaKm);
  } else {
    filtradas = filtradas.map((u) => ({ ...u, distanciaKm: null }));
  }

  return filtradas;
}

function renderizarUnidadesEMapa(focarNoMapa = false) {
  const listaEl = document.getElementById('lista-unidades');
  const contadorEl = document.getElementById('contador-unidades');
  const tituloEl = document.getElementById('titulo-lista-unidades');
  if (!listaEl) return;

  const unidades = obterUnidadesFiltradasEOrdenadas();

  if (contadorEl) {
    contadorEl.textContent = `${unidades.length} unidade(s)`;
  }

  if (tituloEl) {
    if (state.posicaoReferencia) {
      tituloEl.textContent = 'Unidades Mais Próximas (Ordenadas por Distância)';
    } else if (state.ufSelecionada) {
      tituloEl.textContent = `Unidades de Referência em ${state.ufSelecionada}`;
    } else {
      tituloEl.textContent = 'Unidades das Defensorias Públicas no Brasil';
    }
  }

  gerenciadorMapa?.renderizarUnidades(
    unidades,
    focarNoMapa,
    state.posicaoReferencia
  );

  if (unidades.length === 0) {
    listaEl.innerHTML = `
      <div class="unidade-card">
        <p><strong>Nenhuma unidade encontrada com este filtro.</strong></p>
        <p>Experimente selecionar "Todas as Esferas (DPE e DPU)" ou consultar os canais de atendimento online do estado acima.</p>
      </div>
    `;
    return;
  }

  listaEl.innerHTML = unidades
    .map((u, idx) => {
      const isDPU = u.esfera === 'DPU';
      const sigla = isDPU ? 'DPU (Justiça Federal)' : u.uf === 'DF' ? 'DPDF (Distrito Federal)' : `DPE-${u.uf} (Justiça Estadual)`;
      const isMaisProxima = state.posicaoReferencia && idx === 0;
      const rotaUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        `${u.lat},${u.lng}`
      )}`;
      const linksInst = obterLinksInstitucionaisUnidade(u);
      const badgeLocalidade = linksInst.isCapital
        ? `<span class="badge badge-neutral">🏙️ Capital (${u.cidade}/${u.uf})</span>`
        : `<span class="badge badge-neutral">🏘️ Regional / Interior (${u.cidade}/${u.uf})</span>`;

      return `
        <article
          class="unidade-card ${isMaisProxima || u.id === state.unidadeDestacadaId ? 'highlighted' : ''}"
          id="card-unidade-${u.id}"
        >
          <div class="unidade-card-top">
            <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
              <span class="badge ${isDPU ? 'badge-dpu' : 'badge-dpe'}">${sigla}</span>
              ${badgeLocalidade}
              ${isMaisProxima ? '<span class="badge badge-urgente">⭐ Mais Próxima de Você</span>' : ''}
            </div>
            ${
              u.distanciaKm != null
                ? `<span class="unidade-distancia-pill">📏 ${formatarDistancia(u.distanciaKm)}</span>`
                : ''
            }
          </div>

          <h4 class="unidade-nome">${u.nome}</h4>
          <p class="unidade-meta">🏛️ <strong>Instituição:</strong> ${linksInst.instituicaoNome} — <a href="${linksInst.siteInstituicao}" target="_blank" rel="noopener noreferrer"><strong>${linksInst.siteInstituicao.replace('https://', '')}</strong></a></p>
          <p class="unidade-meta">📍 <strong>Endereço:</strong> ${u.endereco}</p>
          <p class="unidade-meta">📞 <strong>Telefone / Disque:</strong> ${u.telefone} &nbsp;|&nbsp; 🕒 <strong>Horário:</strong> ${u.horario}</p>

          <div class="unidade-servicos">
            ${(u.servicos || []).map((s) => `<span class="servico-tag">${s}</span>`).join('')}
          </div>

          <div class="unidade-actions">
            <button
              type="button"
              class="btn-primary btn-sm"
              data-focar-mapa="${u.id}"
            >
              🎯 Ver no Mapa
            </button>
            <a
              href="${rotaUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-secondary btn-sm"
            >
              🗺️ Traçar Rota (GPS)
            </a>
            <a
              href="${linksInst.siteInstituicao}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-secondary btn-sm"
              title="Portal oficial da instituição"
            >
              🌐 Site da Instituição
            </a>
            <a
              href="${linksInst.siteAtendimentoOnline}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-secondary btn-sm"
              title="Portal de agendamento e atendimento online"
            >
              💻 Atendimento Online
            </a>
            <a
              href="${linksInst.siteOutrasUnidadesEstado}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-secondary btn-sm"
              title="Lista oficial de todas as unidades da capital e do interior em ${u.uf}"
            >
              🏢 Unidades Capital/Interior (${u.uf})
            </a>
            <button
              type="button"
              class="btn-listen-inline"
              data-tts-unidade="${u.id}"
              aria-label="Ouvir endereço de ${u.nome}"
            >
              🔊 Ouvir Endereço
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  // Botões "Ver no Mapa"
  listaEl.querySelectorAll('[data-focar-mapa]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-focar-mapa');
      const unidade = unidades.find((item) => item.id === id);
      if (unidade) {
        state.unidadeDestacadaId = unidade.id;
        gerenciadorMapa?.focarUnidade(unidade);
        document.getElementById('mapa-defensorias')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  // Botões "Ouvir Endereço"
  listaEl.querySelectorAll('[data-tts-unidade]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-tts-unidade');
      const u = unidades.find((item) => item.id === id);
      if (!u) return;
      const distStr = u.distanciaKm != null ? `Distância aproximada: ${formatarDistancia(u.distanciaKm)}.` : '';
      lerTextoEmVozAlta(
        `${u.nome}. ${distStr} Endereço: ${u.endereco}. Telefone: ${u.telefone}. Horário de atendimento: ${u.horario}.`
      );
    });
  });
}

/* ==========================================================================
   7. Eventos de Interface e Modal de Configurações
   ========================================================================== */
function configurarEventos() {
  // Alternadores rápidos de Modo de Navegação (Web / Fluxo Guiado / Abas)
  document.querySelectorAll('[data-set-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const novoModo = btn.getAttribute('data-set-mode');
      state.appMode = novoModo;
      salvarPreferencias();
      aplicarModoNavegacao();
      anunciarAria(
        `Modo de visualização alterado para ${
          novoModo === 'web'
            ? 'Painel Web com Mapa e Filtros'
            : novoModo === 'wizard'
            ? 'Fluxo Guiado Passo a Passo'
            : 'Abas Separadas'
        }.`
      );
    });
  });

  // Passos do Modo Fluxo Guiado (Stepper)
  document.querySelectorAll('[data-wizard-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.wizardStep = Number(btn.getAttribute('data-wizard-step'));
      aplicarModoNavegacao();
    });
  });

  document.querySelectorAll('[data-wizard-go]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.wizardStep = Number(btn.getAttribute('data-wizard-go'));
      aplicarModoNavegacao();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Abas do Modo Abas Separadas
  document.querySelectorAll('[data-tab-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.getAttribute('data-tab-target');
      aplicarModoNavegacao();
    });
  });

  // Botão limpar público
  document.getElementById('btn-limpar-publico')?.addEventListener('click', () => {
    state.publicoSelecionadoId = null;
    renderizarPublicos();
    renderizarProcessos();
    atualizarResumosWizard();
  });

  // Busca de processos e filtro de esfera
  document.getElementById('input-busca-processo')?.addEventListener('input', (e) => {
    state.termoBuscaProcesso = e.target.value;
    renderizarProcessos();
  });

  document.getElementById('select-filtro-esfera')?.addEventListener('change', (e) => {
    state.esferaFiltro = e.target.value;
    renderizarProcessos();
    renderizarUnidadesEMapa(false);
  });

  // Busca de UF e Cidade (IBGE)
  document.getElementById('select-uf')?.addEventListener('change', (e) => {
    aoMudarUF(e.target.value);
  });

  document.getElementById('form-busca-cidade')?.addEventListener('submit', executarBuscaCidade);

  // Botão GPS
  document.getElementById('btn-usar-gps')?.addEventListener('click', acionarGeolocalizacaoGPS);

  // Botões de leitura TTS do banner superior
  document.querySelectorAll('[data-tts-text]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lerTextoEmVozAlta(btn.getAttribute('data-tts-text'));
    });
  });

  document.getElementById('btn-tts-stop')?.addEventListener('click', pararLeituraVozAlta);

  // Controles rápidos de Acessibilidade na barra superior
  document.getElementById('btn-font-decrease')?.addEventListener('click', () => {
    state.fontScale = Math.max(0.9, Number((state.fontScale - 0.1).toFixed(2)));
    aplicarAcessibilidadeVisual();
    salvarPreferencias();
  });

  document.getElementById('btn-font-reset')?.addEventListener('click', () => {
    state.fontScale = 1;
    aplicarAcessibilidadeVisual();
    salvarPreferencias();
  });

  document.getElementById('btn-font-increase')?.addEventListener('click', () => {
    state.fontScale = Math.min(1.35, Number((state.fontScale + 0.1).toFixed(2)));
    aplicarAcessibilidadeVisual();
    salvarPreferencias();
  });

  document.getElementById('btn-contrast-toggle')?.addEventListener('click', () => {
    state.highContrast = !state.highContrast;
    aplicarAcessibilidadeVisual();
    salvarPreferencias();
    anunciarAria(
      state.highContrast ? 'Modo de alto contraste ativado.' : 'Modo de alto contraste desativado.'
    );
  });

  // Modal de Configurações do Aplicativo
  const modal = document.getElementById('modal-configuracoes');
  const btnOpenModal = document.getElementById('btn-open-settings');
  const btnCloseModal = document.getElementById('btn-close-settings');
  const btnSaveModal = document.getElementById('btn-save-settings');

  function abrirModalConfiguracoes() {
    if (!modal) return;
    // Sincroniza campos do modal com o state atual
    document.querySelectorAll('input[name="config-app-mode"]').forEach((radio) => {
      radio.checked = radio.value === state.appMode;
    });
    const selectScale = document.getElementById('select-font-scale');
    if (selectScale) selectScale.value = String(state.fontScale);

    const checkContrast = document.getElementById('check-high-contrast');
    if (checkContrast) checkContrast.checked = state.highContrast;

    const checkMotion = document.getElementById('check-reduce-motion');
    if (checkMotion) checkMotion.checked = state.reduceMotion;

    const checkTts = document.getElementById('check-auto-tts');
    if (checkTts) checkTts.checked = state.autoTts;

    modal.hidden = false;
    btnCloseModal?.focus();
  }

  function fecharModalConfiguracoes() {
    if (!modal) return;
    modal.hidden = true;
    btnOpenModal?.focus();
  }

  btnOpenModal?.addEventListener('click', abrirModalConfiguracoes);
  btnCloseModal?.addEventListener('click', fecharModalConfiguracoes);

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) fecharModalConfiguracoes();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      fecharModalConfiguracoes();
    }
  });

  btnSaveModal?.addEventListener('click', () => {
    const radioMode = document.querySelector('input[name="config-app-mode"]:checked');
    if (radioMode) {
      state.appMode = radioMode.value;
    }

    const selectScale = document.getElementById('select-font-scale');
    if (selectScale) {
      state.fontScale = Number(selectScale.value) || 1;
    }

    state.highContrast = Boolean(document.getElementById('check-high-contrast')?.checked);
    state.reduceMotion = Boolean(document.getElementById('check-reduce-motion')?.checked);
    state.autoTts = Boolean(document.getElementById('check-auto-tts')?.checked);

    salvarPreferencias();
    aplicarAcessibilidadeVisual();
    aplicarModoNavegacao();
    fecharModalConfiguracoes();
    anunciarAria('Configurações do aplicativo e preferências de acessibilidade salvas.');
  });
}

/* ==========================================================================
   8. Bootstrap Inicial
   ========================================================================== */
function inicializarApp() {
  carregarPreferencias();
  aplicarAcessibilidadeVisual();

  popularSelectUFs();

  gerenciadorMapa = new GerenciadorMapa('mapa-defensorias', (unidadeId) => {
    state.unidadeDestacadaId = unidadeId;
    const cardEl = document.getElementById(`card-unidade-${unidadeId}`);
    if (cardEl) {
      document.querySelectorAll('.unidade-card.highlighted').forEach((el) => {
        el.classList.remove('highlighted');
      });
      cardEl.classList.add('highlighted');
      cardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
  gerenciadorMapa.inicializar();

  renderizarPublicos();
  renderizarProcessos();
  renderizarUnidadesEMapa(false);
  configurarEventos();
  aplicarModoNavegacao();

  // Registra Service Worker para PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', inicializarApp);
