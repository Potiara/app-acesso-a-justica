/**
 * Defensoras Populares — Controlador Principal da Aplicação
 * Gerencia:
 * - Progressive Disclosure estrito nas 5 etapas:
 *   1. "1. Público - alvo" (sempre visível inicialmente)
 *   2. "2. Tipos de Ações" (oculto/bloqueado até que o Passo 1 seja determinado)
 *   3. "3. Aonde resolver isto?" (oculto/bloqueado até que o Passo 2 seja determinado)
 *   4. "4. Denúncias e Observatórios" (área abaixo do mapa com OGES https://oges.dpu.def.br/,
 *      Observatórios da DPU, SISDPU, Ouvidorias e Formulários Digitais das DPEs e DPU)
 *   5. "5. Documentos e Resumo" (checklist interativo de documentos necessários, relato no papel
 *      e envio integrado com o endereço da Defensoria localizada no Passo 3 via WhatsApp/PDF)
 * - Blindagem de Segurança e Privacidade LGPD (Zero-Tracking, referrerpolicy="no-referrer",
 *   abertura isolada de links externos sem window.opener e botão "🧹 Limpar Meus Rastros")
 * - Busca por GPS, por CEP (ViaCEP + Nominatim com máscara e validação inline) e por Município (IBGE 5.570 cidades)
 * - Botão "Site", "Ouvidoria / Denúncia" e "Redes Sociais" para cada Defensoria
 */

import {
  PUBLICOS_ALVO,
  TIPOS_PROCESSOS,
  ESFERAS_INFO,
  CADUNICO_DOCUMENTACAO_INFO,
  ORIENTACOES_GERAIS_PREPARACAO,
  DIREITOS_VITIMA_E_LEIS,
  CRITERIOS_RENDA_DEFENSORIAS,
  BASE_LEGAL_POR_PROCESSO,
  PRIORIDADE_ACOES_POR_PUBLICO,
  GUIA_FALHA_ATENDIMENTO_DEFENSORIA,
  LITIGANCIA_MA_FE_INFO,
  JUIZADOS_ESPECIAIS_INFO,
  REDE_PROTECAO_SOCIAL_INFO,
  REDE_PROTECAO_POR_PUBLICO,
  MEDIACAO_CONCILIACAO_TJ_INFO,
  FUNAI_SEDES_CONTATOS_INFO,
  SUBDIVISOES_NATUREZA_ETAPA2,
  COMPETENCIA_FEDERATIVA_POR_ACAO_AMBIENTAL,
  ehPerfilNatureza,
  publicoCasaComLista
} from './data-direitos.js';
import {
  UNIDADES_DEFENSORIA,
  DEFENSORIAS_POR_UF,
  DPU_INSTITUCIONAL,
  ORIENTACAO_COMARCAS_SEM_SEDE,
  OBSERVATORIOS_E_DENUNCIAS_DIGITAIS,
  OUVIDORIAS_E_DENUNCIAS_DPE_POR_UF,
  obterLinksInstitucionaisUnidade
} from './data-defensorias.js';
import {
  calcularDistanciaKm,
  formatarDistancia,
  carregarMunicipiosIBGE,
  buscarCoordenadasEDefensoriasCidade,
  buscarLocalizacaoPorCEP,
  obterGeolocalizacaoUsuario,
  limparCachesGeolocalizacao,
  definirModoSigiloMaximo,
  GerenciadorMapa
} from './map-service.js';
import { SOCIAL_ICONS_SVG } from './social-icons.js';
import { ODS_VISUAL_BADGES } from './ods-icons.js';
import {
  TriagemFSM,
  INTRODUCAO_PROJETO,
  JUS_POSTULANDI_PJE_INFO,
  JUS_POSTULANDI_POR_PROCESSO,
  SISTEMAS_JUDICIAIS_INFO,
  SISTEMA_JUDICIAL_POR_UF,
  GUIA_CERTIFICADO_DIGITAL_SISTEMAS,
  STEP_NUMBER_TO_STATE
} from './fsm-triagem.js';
import {
  MP_INSTITUCIONAL,
  MINISTERIOS_PUBLICOS_POR_UF,
  UNIDADES_MP_BRASIL,
  CANAIS_DIGITAIS_MP
} from './data-mp.js';
import {
  MATRIZ_COMPETENCIA_AMBIENTAL,
  TUTELA_JURIDICA_SUJEITOS_NATUREZA,
  DEFENSORIAS_ATUACAO_AMBIENTAL,
  PRODUCAO_PROVAS_CIENTIFICAS_AMBIENTAIS,
  ORGAOS_POR_ACAO_AMBIENTAL,
  CANAIS_AMBIENTAIS_FEDERAIS,
  ORGAOS_AMBIENTAIS_POR_UF,
  DENUNCIA_AMBIENTAL_DIRETA_POR_UF,
  UNIDADES_AMBIENTAIS_BRASIL,
  OBSERVATORIOS_AMBIENTAIS_REFERENCIA,
  MONITORAMENTO_SATELITE_AMBIENTAL
} from './data-ambiental.js';
import {
  OBSERVATORIOS_DH_TRANSVERSAIS,
  OBSERVATORIOS_DH_POR_GRUPO
} from './data-observatorios-dh.js';
import {
  TAXONOMIA_PROBLEMAS_AMBIENTAIS,
  ORGAOS_AMBIENTAIS_FEDERAIS_COMPLETO,
  REDE_AMBIENTAL_ESTADUAL_ESPECIALIZADA,
  UNIDADES_ORGAOS_ESPECIALIZADOS_MAPA
} from './data-orgaos-ambientais-brasil.js';
import { baixarPdfSeguro } from './pdf-secure.js';

const STORAGE_KEY = 'acesso_a_justica_prefs_v4';
const fsm = new TriagemFSM();

// Estado Global da Aplicação (Mantido apenas em memória RAM durante a sessão; preferências visuais opcionais)
const state = {
  // Preferências visuais e de navegação
  appMode: 'wizard',
  activeMainView: 'fluxo', // 'fluxo' | 'direitos' | 'observatorios' | 'sobre' | 'documentos'
  abaObservatoriosAtiva: 'ambiental', // 'ambiental' | 'direitos_humanos'
  filtroGrupoObsDh: 'TODOS',
  eixoAmbientalSelecionadoId: 'flora_florestas_solo_rural',
  buscaOrgaoAmbiental: '',
  activeStep: 0, // 0 = INTRO | 1..5 = Passos da FSM
  mostrarObservatoriosPasso32: false,
  fontScale: 1,
  highContrast: false,
  reduceMotion: false,
  autoTts: false,
  modoSigiloMaximo: false,

  // Seleções das etapas (Progressive Disclosure)
  publicoSelecionadoId: null, // Determina conclusão do Passo 1
  subdivisaoNaturezaId: '',
  processoSelecionadoId: null, // Determina conclusão do Passo 2 (desbloqueando Passos 3, 4 e 5)

  // Filtros do Passo 2 e Passo 4
  esferaFiltro: 'TODAS', // 'TODAS' | 'DPE' | 'DPU'
  termoBuscaProcesso: '',
  filtroObservatorios: 'VINCULADOS', // 'VINCULADOS' | 'TODOS'

  // Filtros de Localização e Mapa (Passo 3)
  ufSelecionada: '',
  cidadeSelecionada: '',
  cepDigitado: '',
  posicaoReferencia: null, // { lat, lng, rotulo } — Onde o usuário está
  ocorrenciaAmbiental: null, // { uf, cidade, lat, lng, mesmoLocal } — Onde o evento ambiental ocorreu
  unidadesExtrasOSM: [],
  unidadeDestacadaId: null,

  // Checklist Interativo de Documentos (em memória RAM para privacidade LGPD)
  // Chave: `${processoId}::${index}` -> boolean (true = "Já tenho em mãos", false = "Falta providenciar")
  checklistMarcados: {},
  relatoRascunhoUsuario: ''
};

let gerenciadorMapa = null;

/**
 * Helper de Segurança LGPD: abre um link externo em nova aba garantindo
 * isolamento total de contexto (noopener, noreferrer) para que o site de destino
 * jamais veja a origem ou o estado da página atual.
 */
function escaparHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function abrirLinkExternoBlindado(url) {
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.referrerPolicy = 'no-referrer';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

/* ==========================================================================
   1. Inicialização, Preferências e Limpeza Rápida de Privacidade (LGPD)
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
    if (typeof saved.modoSigiloMaximo === 'boolean') {
      state.modoSigiloMaximo = saved.modoSigiloMaximo;
      definirModoSigiloMaximo(state.modoSigiloMaximo);
    }
  } catch (e) {
    console.warn('Não foi possível ler preferências salvas:', e);
  }
}

function salvarPreferencias() {
  try {
    // Salva estritamente preferências de acessibilidade/layout — NUNCA salva dados pessoais, CEP, GPS ou casos consultados!
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        appMode: state.appMode,
        fontScale: state.fontScale,
        highContrast: state.highContrast,
        reduceMotion: state.reduceMotion,
        autoTts: state.autoTts,
        modoSigiloMaximo: state.modoSigiloMaximo
      })
    );
  } catch (e) {
    console.warn('Não foi possível salvar preferências:', e);
  }
}

function limparTodosOsRastrosLGPD() {
  pararLeituraVozAlta();
  limparCachesGeolocalizacao();

  // Limpa qualquer armazenamento local e de sessão do navegador
  try {
    localStorage.clear();
    sessionStorage.clear();
  } catch {
    // ignora se bloqueado
  }

  // Reseta completamente o estado em memória e a Máquina de Estados Finitos
  state.publicoSelecionadoId = null;
  state.subdivisaoNaturezaId = '';
  state.processoSelecionadoId = null;
  state.activeMainView = 'fluxo';
  state.mostrarObservatoriosPasso32 = false;
  state.activeStep = 0;
  fsm.reiniciar(true);
  state.esferaFiltro = 'TODAS';
  state.termoBuscaProcesso = '';
  state.ufSelecionada = '';
  state.cidadeSelecionada = '';
  state.cepDigitado = '';
  state.posicaoReferencia = null;
  state.ocorrenciaAmbiental = null;
  state.eventoAmbientalUf = '';
  state.buscaOrgaoAmbiental = '';
  gerenciadorMapa?.limparLocalOcorrenciaAmbiental();
  state.unidadesExtrasOSM = [];
  state.unidadeDestacadaId = null;
  state.checklistMarcados = {};
  state.relatoRascunhoUsuario = '';

  // Remove qualquer hash ou parâmetro eventual da URL sem gravar nova entrada no histórico
  try {
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, document.title, window.location.pathname);
    }
  } catch {
    // ignora
  }

  // Limpa campos de formulário na tela
  const inputBusca = document.getElementById('input-busca-processo');
  const selectEsfera = document.getElementById('select-filtro-esfera');
  const inputCep = document.getElementById('input-cep');
  const selectUf = document.getElementById('select-uf');
  const inputCidade = document.getElementById('input-cidade');
  const gpsMsg = document.getElementById('gps-status-msg');
  const cepMsg = document.getElementById('cep-feedback-msg');
  const cidadeMsg = document.getElementById('cidade-feedback-msg');

  if (inputBusca) inputBusca.value = '';
  if (selectEsfera) selectEsfera.value = 'TODAS';
  if (inputCep) {
    inputCep.value = '';
    inputCep.classList.remove('input-valid', 'input-invalid');
  }
  if (selectUf) selectUf.value = '';
  if (inputCidade) {
    inputCidade.value = '';
    inputCidade.classList.remove('input-valid', 'input-invalid');
  }
  if (gpsMsg) gpsMsg.textContent = '';
  if (cepMsg) cepMsg.textContent = '';
  if (cidadeMsg) cidadeMsg.textContent = '';

  renderizarPublicos();
  renderizarProcessos();
  renderizarBannerCasoSelecionado();
  renderizarCardOrientacaoEstadual();
  renderizarUnidadesEMapa(false);
  renderizarObservatoriosEDenuncias();
  renderizarPasso5Documentos();
  aplicarModoEProgresso();

  window.scrollTo({ top: 0, behavior: 'smooth' });
  anunciarAria(
    'Todos os dados da consulta atual e preferências locais foram apagados com segurança.'
  );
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
   3. Seção Especial: Pessoas com Cadastro Único (CadÚnico)
   ========================================================================== */
function renderizarBoxCadUnico() {
  const box = document.getElementById('box-cadunico-info');
  if (!box) return;

  const textoTts = `${CADUNICO_DOCUMENTACAO_INFO.titulo}. ${CADUNICO_DOCUMENTACAO_INFO.resumo} Documentos básicos para levar: ${CADUNICO_DOCUMENTACAO_INFO.documentosParaLevar.join(' ')}`;

  box.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:8px;">
      <h3>${CADUNICO_DOCUMENTACAO_INFO.titulo}</h3>
      <button type="button" class="btn-listen-inline" id="btn-tts-cadunico" aria-label="Ouvir informações sobre Cadastro Único">
        🔊 Ouvir orientações do CadÚnico
      </button>
    </div>
    <p>${CADUNICO_DOCUMENTACAO_INFO.resumo}</p>
    <strong>📋 Documentação básica para quem tem CadÚnico levar ao atendimento:</strong>
    <ul>
      ${CADUNICO_DOCUMENTACAO_INFO.documentosParaLevar.map((item) => `<li>${item}</li>`).join('')}
    </ul>
    <strong>✨ Por que informar que você tem CadÚnico logo na chegada:</strong>
    <ul>
      ${CADUNICO_DOCUMENTACAO_INFO.beneficios.map((b) => `<li>${b}</li>`).join('')}
    </ul>
  `;

  document.getElementById('btn-tts-cadunico')?.addEventListener('click', () => {
    lerTextoEmVozAlta(textoTts);
  });
}

function renderizarBoxComarcasSemSede() {
  const boxDireitos = document.getElementById('box-comarca-sem-sede-direitos');
  const boxPasso3 = document.getElementById('box-comarca-sem-sede-passo3');

  const textoTts = `${ORIENTACAO_COMARCAS_SEM_SEDE.titulo}. ${ORIENTACAO_COMARCAS_SEM_SEDE.resumo} ${ORIENTACAO_COMARCAS_SEM_SEDE.modalidades
    .map((m) => `${m.titulo}: ${m.descricao}`)
    .join(' ')}`;

  const gerarHtmlInterno = (btnId) => `
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:8px;">
      <h3>${ORIENTACAO_COMARCAS_SEM_SEDE.titulo}</h3>
      <button type="button" class="btn-listen-inline" id="${btnId}" aria-label="Ouvir orientações para cidades sem prédio da Defensoria">
        🔊 Ouvir explicação
      </button>
    </div>
    <p style="margin:0 0 8px;">${ORIENTACAO_COMARCAS_SEM_SEDE.resumo}</p>
    <div class="sem-sede-grid">
      ${ORIENTACAO_COMARCAS_SEM_SEDE.modalidades
      .map(
        (m) => `
        <div class="sem-sede-item">
          <strong>${m.icone} ${m.titulo}</strong>
          <p>${m.descricao}</p>
        </div>
      `
      )
      .join('')}
    </div>
  `;

  if (boxDireitos) {
    boxDireitos.innerHTML = gerarHtmlInterno('btn-tts-sem-sede-direitos');
    document.getElementById('btn-tts-sem-sede-direitos')?.addEventListener('click', () => {
      lerTextoEmVozAlta(textoTts);
    });
  }

  if (boxPasso3) {
    boxPasso3.innerHTML = gerarHtmlInterno('btn-tts-sem-sede-passo3');
    document.getElementById('btn-tts-sem-sede-passo3')?.addEventListener('click', () => {
      lerTextoEmVozAlta(textoTts);
    });
  }
}

function configurarMonitoramentoOffline() {
  const bannerOffline = document.getElementById('offline-banner');
  const mapNoticeOffline = document.getElementById('map-offline-notice');

  function atualizarEstadoRede() {
    const isOffline = navigator.onLine === false;
    if (bannerOffline) bannerOffline.hidden = !isOffline;
    if (mapNoticeOffline) mapNoticeOffline.hidden = !isOffline;

    if (isOffline) {
      anunciarAria(
        'Modo Offline ativo. Todos os públicos, tipos de ações, documentos, telefones 129 e 170 endereços das Defensorias continuam funcionando sem internet.'
      );
    }
  }

  window.addEventListener('offline', atualizarEstadoRede);
  window.addEventListener('online', () => {
    atualizarEstadoRede();
    gerenciadorMapa?.atualizarTamanho();
  });

  atualizarEstadoRede();
}

/* ==========================================================================
   4. Máquina de Estados Finitos (FSM), Tela de Introdução e Renderização
      Condicional Estrita (Passo Único Centralizado — Design Cívico WCAG AA)
   ========================================================================== */
function renderizarIntroducao() {
  const container = document.getElementById('conteudo-intro');
  if (!container) return;

  const jaIniciou = Boolean(state.publicoSelecionadoId);
  const textoBtnInicio = jaIniciou
    ? '▶️ Continuar minha triagem →'
    : 'Iniciar Triagem Gratuita →';

  container.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; align-items:center; gap:16px; margin-bottom:10px;">
      <img
        src="assets/icon-192.png"
        alt="Emblema oficial do projeto Acesso à Justiça"
        width="88"
        height="88"
        style="border-radius:16px; object-fit:cover; border:2px solid var(--border-color); background:#fff; box-shadow:0 4px 12px rgba(15,118,110,0.14); flex-shrink:0;"
      />
      <div style="flex:1; min-width:220px;">
        <div class="intro-badge-row" style="margin-bottom:6px;">
          <span class="badge badge-dpe">${INTRODUCAO_PROJETO.selo}</span>
        </div>
        <h2 id="titulo-intro" class="intro-title" tabindex="-1" style="margin:0;">${INTRODUCAO_PROJETO.titulo}</h2>
      </div>
    </div>
    <p class="intro-lead">${INTRODUCAO_PROJETO.subtitulo}</p>

    <div class="intro-cta-row">
      <button type="button" id="btn-iniciar-triagem" class="btn-primary btn-start-triage">
        ${textoBtnInicio}
      </button>
      <button type="button" id="btn-tts-intro" class="btn-listen-inline" aria-label="Ouvir a introdução do projeto">
        🔊 Ouvir Introdução
      </button>
    </div>

    <div class="intro-origin-box">
      <h3>${INTRODUCAO_PROJETO.origemInstitucionalTitulo}</h3>
      <p>${INTRODUCAO_PROJETO.origemInstitucionalTexto}</p>
    </div>

    <div class="intro-mission-box">
      <h3>${INTRODUCAO_PROJETO.funcaoTitulo}</h3>
      <p>${INTRODUCAO_PROJETO.funcaoTexto}</p>
      <p style="margin-top:8px; font-size:0.88rem;">
        💡 <strong>Defensoria Pública em primeiro lugar:</strong> A Defensoria Pública gratuita (Disque 129) deve ser sempre a sua primeira escolha quando disponível. No <strong>Passo 3.2 (Canais Digitais)</strong>, explicamos também o <em>Jus Postulandi</em> como alternativa complementar em causas simples de Juizado Especial — com total transparência sobre os riscos de agir sem advogado.
      </p>
    </div>

    <h3 style="margin:0 0 8px; font-size:1.05rem;">${INTRODUCAO_PROJETO.intencoesTitulo}</h3>
    <div class="intro-intentions-grid">
      ${INTRODUCAO_PROJETO.intencoes
      .map(
        (item) => `
        <article class="intro-intention-card">
          <strong>${item.icone} ${item.titulo}</strong>
          <p>${item.texto}</p>
        </article>
      `
      )
      .join('')}
    </div>

    <div class="intro-steps-preview">
      <strong>🗺️ Como funciona (uma pergunta por vez, sem burocracia):</strong>
      <ul style="list-style:none; padding-left:0; margin:6px 0 0;">
        ${INTRODUCAO_PROJETO.comoFunciona.map((passo) => `<li>${passo}</li>`).join('')}
      </ul>
    </div>
  `;

  document.getElementById('btn-iniciar-triagem')?.addEventListener('click', () => {
    const destino = state.processoSelecionadoId
      ? 'LOCALIZACAO'
      : state.publicoSelecionadoId
        ? 'ACAO'
        : 'PUBLICO';
    fsm.transicionar(destino, state);
    aplicarModoEProgresso(true);
  });

  document.getElementById('btn-tts-intro')?.addEventListener('click', () => {
    const fala = `${INTRODUCAO_PROJETO.titulo}. ${INTRODUCAO_PROJETO.origemInstitucionalTexto} ${INTRODUCAO_PROJETO.subtitulo} ${INTRODUCAO_PROJETO.funcaoTitulo}: ${INTRODUCAO_PROJETO.funcaoTexto}`;
    lerTextoEmVozAlta(fala);
  });

  document.getElementById('btn-tts-jus-postulandi')?.addEventListener('click', () => {
    const falaJus = `${JUS_POSTULANDI_PJE_INFO.titulo}. ${JUS_POSTULANDI_PJE_INFO.resumo} ${JUS_POSTULANDI_PJE_INFO.pjeTitulo}: ${JUS_POSTULANDI_PJE_INFO.pjeRequisitos.join(' ')}`;
    lerTextoEmVozAlta(falaJus);
  });
}

function limparNosInativosDOM(estadoAtivo) {
  // Renderização Condicional Estrita: desmonta os conteúdos dinâmicos de nós inativos
  // para que nunca ocupem espaço ou poluam a árvore de acessibilidade.
  if (estadoAtivo !== 'INTRO') {
    const cIntro = document.getElementById('conteudo-intro');
    if (cIntro) cIntro.innerHTML = '';
  }
  if (estadoAtivo !== 'PUBLICO') {
    const cPub = document.getElementById('grid-publicos');
    if (cPub) cPub.innerHTML = '';
  }
  if (estadoAtivo !== 'ACAO') {
    const cProc = document.getElementById('lista-processos');
    if (cProc) cProc.innerHTML = '';
  }
  if (estadoAtivo !== 'OBSERVATORIOS') {
    const cObs = document.getElementById('lista-observatorios-denuncias');
    if (cObs) cObs.innerHTML = '';
    const cJus = document.getElementById('box-jus-postulandi-passo4');
    if (cJus) cJus.innerHTML = '';
  }
  if (estadoAtivo !== 'DOCUMENTOS_RESUMO') {
    const cDoc = document.getElementById('conteudo-passo5-documentos');
    if (cDoc) cDoc.innerHTML = '';
  }
  if (estadoAtivo !== 'RESULTADO_FINAL') {
    const cRes = document.getElementById('conteudo-passo6-resultado');
    if (cRes) cRes.innerHTML = '';
  }
}

function aplicarModoEProgresso(moverFoco = false) {
  // Revalida o estado atual na Máquina de Estados Finitos
  const estadoAtual = fsm.revalidarEstado(state);
  const noAtual = fsm.getNoAtual();
  state.activeStep = noAtual.stepNumber;

  const topbar = document.getElementById('fsm-topbar');
  const secaoIntro = document.getElementById('secao-intro');
  const colDireitos = document.getElementById('col-guia-direitos');
  const secaoPublico = document.getElementById('secao-publico');
  const secaoProcessos = document.getElementById('secao-processos');
  const colMapa = document.getElementById('col-mapa-unidades');
  const secaoMapaPasso3 = document.getElementById('secao-mapa-passo3');
  const secaoDenunciasPasso4 = document.getElementById('secao-denuncias-passo4');
  const secaoDocumentosPasso5 = document.getElementById('secao-documentos-passo5');
  const secaoResultadoPasso6 = document.getElementById('secao-resultado-passo6');

  // 1. Barra de progresso discreta e botão Voltar (renderizados apenas nos Passos 1 a 5)
  const mostrarTopbar = estadoAtual !== 'INTRO';
  if (topbar) topbar.hidden = !mostrarTopbar;

  if (mostrarTopbar) {
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-status-text');
    const progressPercent = document.getElementById('progress-percent-badge');
    const progressBar = document.getElementById('journey-progressbar');
    const breadcrumbsEl = document.getElementById('fsm-breadcrumbs');

    if (progressFill) progressFill.style.width = `${noAtual.progressPercent}%`;
    if (progressText) {
      progressText.textContent = `Passo ${noAtual.stepLabel || noAtual.stepNumber} de ${noAtual.totalSteps} — ${noAtual.labelCurto}`;
    }
    if (progressPercent) progressPercent.textContent = `${noAtual.progressPercent}%`;
    if (progressBar) progressBar.setAttribute('aria-valuenow', String(noAtual.stepNumber));

    // Renderização Condicional Estrita da trilha: exibe SOMENTE nós já desbloqueados (zero botões disabled!)
    if (breadcrumbsEl) {
      const nosDesbloqueados = fsm.obterNosDesbloqueados(state);
      breadcrumbsEl.innerHTML = nosDesbloqueados
        .map((no) => {
          const isAtual = no.id === estadoAtual;
          return `
            <button
              type="button"
              class="fsm-crumb-btn ${isAtual ? 'active' : ''}"
              data-fsm-state="${no.id}"
              ${isAtual ? 'aria-current="step"' : ''}
            >
              ${no.labelCurto}
            </button>
          `;
        })
        .join('');

      breadcrumbsEl.querySelectorAll('[data-fsm-state]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const destino = btn.getAttribute('data-fsm-state');
          if (destino && fsm.transicionar(destino, state)) {
            aplicarModoEProgresso(true);
          }
        });
      });
    }
  }

  // 2. Oculta todas as seções e limpa nós inativos do DOM (Renderização Condicional Estrita)
  if (secaoIntro) secaoIntro.hidden = estadoAtual !== 'INTRO';
  if (colDireitos) colDireitos.hidden = estadoAtual !== 'PUBLICO' && estadoAtual !== 'ACAO';
  if (secaoPublico) secaoPublico.hidden = estadoAtual !== 'PUBLICO';
  if (secaoProcessos) secaoProcessos.hidden = estadoAtual !== 'ACAO';
  if (colMapa) {
    colMapa.hidden =
      estadoAtual !== 'LOCALIZACAO' &&
      estadoAtual !== 'OBSERVATORIOS' &&
      estadoAtual !== 'DOCUMENTOS_RESUMO' &&
      estadoAtual !== 'RESULTADO_FINAL';
  }
  if (secaoMapaPasso3) secaoMapaPasso3.hidden = estadoAtual !== 'LOCALIZACAO';
  if (secaoDenunciasPasso4) secaoDenunciasPasso4.hidden = estadoAtual !== 'OBSERVATORIOS';
  if (secaoDocumentosPasso5) secaoDocumentosPasso5.hidden = estadoAtual !== 'DOCUMENTOS_RESUMO';
  if (secaoResultadoPasso6) secaoResultadoPasso6.hidden = estadoAtual !== 'RESULTADO_FINAL';

  limparNosInativosDOM(estadoAtual);

  // 3. Renderiza sob demanda APENAS o nó do estado atual da FSM
  if (estadoAtual === 'INTRO') {
    renderizarIntroducao();
  } else if (estadoAtual === 'PUBLICO') {
    renderizarPublicos();
  } else if (estadoAtual === 'ACAO') {
    renderizarProcessos();
  } else if (estadoAtual === 'LOCALIZACAO') {
    renderizarBannerCasoSelecionado();
    renderizarCardOrientacaoEstadual();
    renderizarUnidadesEMapa(false);
    setTimeout(() => gerenciadorMapa?.atualizarTamanho(), 60);
  } else if (estadoAtual === 'OBSERVATORIOS') {
    renderizarObservatoriosEDenuncias();
  } else if (estadoAtual === 'DOCUMENTOS_RESUMO') {
    renderizarPasso5Documentos();
  } else if (estadoAtual === 'RESULTADO_FINAL') {
    renderizarPasso6ResultadoFinal();
  }

  // 4. Gerenciamento de foco e leitura ARIA (WCAG 2.1 AA)
  if (moverFoco) {
    window.scrollTo({ top: 0, behavior: state.reduceMotion ? 'auto' : 'smooth' });
    setTimeout(() => {
      const heading = document.getElementById(noAtual.headingId);
      heading?.focus({ preventScroll: true });
    }, 60);
    anunciarAria(`${noAtual.labelCurto}: ${noAtual.pergunta}`);
  }
}

function ehObservatorio(item) {
  if (!item) return false;
  return (
    String(item.id || '').startsWith('observatorio-') ||
    item.id === 'oges-dpu-garimpo-socioambiental' ||
    /observat[oó]rio/i.test(String(item.tipoCanal || ''))
  );
}

function atualizarMenuPrincipalAtivo() {
  document.querySelectorAll('#main-persistent-nav [data-nav-view]').forEach((btn) => {
    const isAtivo = btn.getAttribute('data-nav-view') === state.activeMainView;
    btn.classList.toggle('active', isAtivo);
    if (isAtivo) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  });
}

function renderizarAccordionFalhaDefensoria() {
  const g = GUIA_FALHA_ATENDIMENTO_DEFENSORIA;
  return `
    <details class="clean-accordion" style="margin-top:16px;">
      <summary>
        <span><strong>${g.titulo}</strong></span>
        <span class="accordion-hint">Ver a quem recorrer</span>
      </summary>
      <div class="cadunico-box" style="margin-top:8px;">
        <p style="margin:0 0 10px; font-size:0.88rem; color:var(--text-secondary);">${g.subtitulo}</p>
        <div class="victim-rights-grid">
          ${g.passos
            .map(
              (p) => `
            <article class="victim-right-item">
              <strong>${p.icone} ${p.titulo}</strong>
              <span>${p.texto}</span>
              <span class="victim-right-law">📚 ${p.lei}</span>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    </details>
  `;
}

function renderizarAlertaRiscosJusPostulandi() {
  const ar = JUS_POSTULANDI_PJE_INFO.alertaRiscos;
  if (!ar) return '';
  return `
    <div style="margin:0 0 14px; padding:12px 14px; background:#fef2f2; border:1.5px solid #dc2626; border-left:5px solid #b91c1c; border-radius:10px; color:#7f1d1d;">
      <strong style="display:block; font-size:0.95rem; margin-bottom:4px;">${ar.titulo}</strong>
      <p style="margin:0 0 10px; font-size:0.86rem; line-height:1.45;">
        <strong>⚖️ Regra de Ouro:</strong> ${ar.prioridadeDefensoria}
      </p>
      <div class="victim-rights-grid">
        ${ar.riscos
          .map(
            (r) => `
          <article class="victim-right-item" style="background:#ffffff; color:#1e293b; border-color:#fecaca;">
            <strong>${r.icone} ${r.titulo}</strong>
            <span>${r.texto}</span>
          </article>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

function renderizarCartoesSistemasECertificado() {
  const cert = GUIA_CERTIFICADO_DIGITAL_SISTEMAS;
  const unidadeAtual = state.unidadeDestacadaId ? obterUnidadeParaResumo(state.unidadeDestacadaId) : null;
  const ufLocal =
    (state.ufSelecionada && SISTEMA_JUDICIAL_POR_UF[state.ufSelecionada] ? state.ufSelecionada : '') ||
    (unidadeAtual?.uf && SISTEMA_JUDICIAL_POR_UF[unidadeAtual.uf] ? unidadeAtual.uf : '');
  const sysLocal = ufLocal ? SISTEMA_JUDICIAL_POR_UF[ufLocal] : null;

  return `
    <div class="jus-situations-grid" style="margin-bottom:12px;">
      ${SISTEMAS_JUDICIAIS_INFO.map(
        (sys) => `
        <article class="jus-situation-card">
          <strong>${sys.icone} ${sys.nome}</strong>
          <span style="font-size:0.8rem; font-weight:700; color:var(--color-dpu-text);">${sys.esferaResumo}</span>
          <span><strong>Onde é usado:</strong> ${sys.estadosUso}</span>
          <span><strong>Como acessar:</strong> ${sys.comoAcessar}</span>
          <span><strong>🔐 Certificado Digital:</strong> ${sys.exigeCertificado}</span>
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:6px;">
            <a href="${sys.urlAcessoDownload}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-primary btn-sm">
              ${sys.labelAcessoDownload} →
            </a>
            <a href="${sys.urlAjuda}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
              ${sys.labelAjuda} →
            </a>
          </div>
        </article>
      `
      ).join('')}
    </div>

    <details class="clean-accordion" style="margin-bottom:14px;">
      <summary>
        <span><strong>${cert.titulo}</strong></span>
        <span class="accordion-hint">Ver exigência, passo a passo e relação com seu Estado</span>
      </summary>
      <div class="cadunico-box" style="margin-top:8px;">
        <p style="margin:0 0 10px; font-size:0.88rem;">${cert.resumo}</p>

        ${
          sysLocal
            ? `<div style="margin:0 0 12px; padding:10px 12px; background:var(--color-dpe-bg); border:1.5px solid var(--color-dpe); border-left:5px solid var(--color-dpe); border-radius:8px; font-size:0.86rem;">
                <strong>📍 Para a sua localização atual (${sysLocal.estado} — ${ufLocal}):</strong><br />
                • <strong>Justiça Estadual (${sysLocal.tjSigla}):</strong> ${sysLocal.tjSistemas}<br />
                • <strong>Justiça Federal (${sysLocal.trfSigla}):</strong> ${sysLocal.trfSistema}<br />
                • <strong>Orientação local:</strong> ${sysLocal.dicaAcesso}
              </div>`
            : ''
        }

        <div style="overflow-x:auto; margin-bottom:12px;">
          <table style="width:100%; border-collapse:collapse; font-size:0.83rem; background:var(--bg-surface); border:1px solid var(--border-color);">
            <thead>
              <tr style="background:var(--color-dpu); color:#fff; text-align:left;">
                <th style="padding:7px 9px;">Sistema</th>
                <th style="padding:7px 9px;">Exige Certificado Digital?</th>
                <th style="padding:7px 9px;">Como funciona na prática</th>
              </tr>
            </thead>
            <tbody>
              ${cert.porSistema
                .map(
                  (row) => `
                <tr style="border-top:1px solid var(--border-color);">
                  <td style="padding:7px 9px; font-weight:800;">${row.sistema}</td>
                  <td style="padding:7px 9px; font-weight:700;">${row.exige}</td>
                  <td style="padding:7px 9px;">${row.detalhe}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>

        <strong style="display:block; margin:10px 0 6px; font-size:0.92rem;">${cert.relacaoLocalUsuario.titulo}</strong>
        <div class="victim-rights-grid" style="margin-bottom:12px;">
          ${cert.relacaoLocalUsuario.pontos
            .map(
              (pt) => `
            <article class="victim-right-item">
              <strong>${pt.icone} ${pt.titulo}</strong>
              <span>${pt.texto}</span>
            </article>
          `
            )
            .join('')}
        </div>

        <div style="margin:0 0 12px; padding:10px 12px; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:8px;">
          <strong style="display:block; margin-bottom:6px; font-size:0.9rem;">📋 Passo a passo completo para emitir seu Certificado Digital (e-CPF ICP-Brasil):</strong>
          <ul style="margin:0; padding-left:18px; font-size:0.84rem; line-height:1.5;">
            ${cert.passoAPassoEmissao.map((passo) => `<li>${passo}</li>`).join('')}
          </ul>
        </div>

        <div class="victim-rights-grid">
          ${cert.comoConseguir
            .map(
              (c) => `
            <article class="victim-right-item">
              <strong>${c.icone} ${c.titulo}</strong>
              <span>${c.texto}</span>
              <a href="${c.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm" style="margin-top:6px; align-self:flex-start;">
                🔗 ${c.urlLabel} →
              </a>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    </details>
  `;
}

function renderizarViewDireitos() {
  const container = document.getElementById('conteudo-view-direitos');
  if (!container) return;

  const unidadeAtual = state.unidadeDestacadaId ? obterUnidadeParaResumo(state.unidadeDestacadaId) : null;
  const ufJudicial =
    (state.ufSelecionada && SISTEMA_JUDICIAL_POR_UF[state.ufSelecionada] ? state.ufSelecionada : '') ||
    (unidadeAtual?.uf && SISTEMA_JUDICIAL_POR_UF[unidadeAtual.uf] ? unidadeAtual.uf : '');
  const sysUf = ufJudicial ? SISTEMA_JUDICIAL_POR_UF[ufJudicial] : null;
  const opcoesUf = Object.entries(SISTEMA_JUDICIAL_POR_UF)
    .map(([sigla, item]) => `<option value="${sigla}" ${sigla === ufJudicial ? 'selected' : ''}>${sigla} — ${item.estado}</option>`)
    .join('');

  container.innerHTML = `
    <div class="section-header">
      <div>
        <span class="section-kicker">Guia Rápido de Direitos • Sempre Acessível</span>
        <h2 id="titulo-view-direitos" class="section-title" tabindex="-1">⚖️ Entender meus direitos</h2>
      </div>
      <button type="button" class="btn-primary btn-sm" data-goto-fluxo="true">
        🧭 Ir para o Fluxo Guiado →
      </button>
    </div>

    <!-- 1. Rede de Proteção Social (CRAS, CREAS e Casa da Mulher Brasileira) -->
    <details class="clean-accordion" style="margin-bottom:12px;">
      <summary>
        <span><strong>1. ${REDE_PROTECAO_SOCIAL_INFO.titulo}</strong></span>
        <span class="accordion-hint">Clique para expandir</span>
      </summary>
      <div class="cadunico-box" style="margin-top:8px;">
        <p style="margin:0 0 12px; font-size:0.9rem;">${REDE_PROTECAO_SOCIAL_INFO.subtitulo}</p>
        <div class="victim-rights-grid">
          ${REDE_PROTECAO_SOCIAL_INFO.equipamentos
            .map(
              (eq) => `
            <article class="victim-right-item">
              <strong>${eq.icone} ${eq.nome}</strong>
              <span>${eq.oQueFaz}</span>
              <span style="font-size:0.82rem; color:var(--text-secondary);"><strong>Quem atende:</strong> ${eq.quemAtende}</span>
              <span class="victim-right-law">📞 ${eq.comoAcessar}</span>
              <a href="${eq.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm" style="margin-top:6px; align-self:flex-start;">
                📍 ${eq.urlLabel} →
              </a>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    </details>

    <!-- 2. Juizados Especiais (Pequenas Causas): O que são e quando é válido procurar? -->
    <details class="clean-accordion" style="margin-bottom:12px;">
      <summary>
        <span><strong>2. ${JUIZADOS_ESPECIAIS_INFO.titulo}</strong></span>
        <span class="accordion-hint">Clique para expandir</span>
      </summary>
      <div class="cadunico-box" style="margin-top:8px;">
        <p style="margin:0 0 12px; font-size:0.9rem;">${JUIZADOS_ESPECIAIS_INFO.subtitulo}</p>
        <div class="victim-rights-grid" style="margin-bottom:12px;">
          ${JUIZADOS_ESPECIAIS_INFO.modalidades
            .map(
              (m) => `
            <article class="victim-right-item">
              <strong>${m.icone} ${m.nome}</strong>
              <span>${m.quandoValido}</span>
              <span class="victim-right-law">📚 ${m.lei}</span>
            </article>
          `
            )
            .join('')}
        </div>
        <div style="margin:0 0 10px; padding:10px 14px; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:8px;">
          <strong style="display:block; margin-bottom:6px; font-size:0.89rem;">🚫 Quando NÃO cabe Juizado Especial:</strong>
          <ul style="margin:0; padding-left:18px; font-size:0.85rem; line-height:1.5;">
            ${JUIZADOS_ESPECIAIS_INFO.quandoNaoCabe.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
        <p style="margin:0; font-size:0.84rem; color:#92400e; background:#fffbeb; padding:9px 12px; border-left:4px solid #d97706; border-radius:8px;">
          ⚠️ <strong>Atenção sobre recursos:</strong> ${JUIZADOS_ESPECIAIS_INFO.alertaRecursos}
        </p>
      </div>
    </details>

    <!-- 3. Situações em que a lei permite postular diretamente sem advogado -->
    <details class="clean-accordion" style="margin-bottom:12px;">
      <summary>
        <span><strong>3. ${JUS_POSTULANDI_PJE_INFO.situacoesTitulo}</strong></span>
        <span class="accordion-hint">Clique para expandir</span>
      </summary>
      <div class="cadunico-box" style="margin-top:8px;">
        <div class="jus-situations-grid">
          ${JUS_POSTULANDI_PJE_INFO.situacoes
            .map(
              (sit) => `
            <article class="jus-situation-card">
              <strong>${sit.icone} ${sit.titulo}</strong>
              <span>${sit.texto}</span>
              <span class="victim-right-law">📚 ${sit.lei}</span>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    </details>

    <!-- 4. Jus Postulandi e Sistemas Digitais (PJe, eproc, e-SAJ e PROJUDI): Quando agir SEM advogado -->
    <details id="details-direitos-jus-sistemas" class="clean-accordion" style="margin-bottom:12px;" ${state.direitosJusAberto ? 'open' : ''}>
      <summary>
        <span><strong>4. ${JUS_POSTULANDI_PJE_INFO.titulo}</strong></span>
        <span class="accordion-hint">Clique para expandir</span>
      </summary>
      <div class="cadunico-box" style="margin-top:8px;">
        <p style="margin:0 0 10px; font-size:0.9rem; color:var(--text-secondary);">${JUS_POSTULANDI_PJE_INFO.resumo}</p>

        <div style="margin:0 0 12px; padding:12px 14px; background:var(--color-dpu-bg); border:1.5px solid var(--color-dpu); border-left:5px solid var(--color-dpu); border-radius:10px; font-size:0.89rem;">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">
            <strong style="color:var(--color-dpu-text);">📍 Sistema Digital Judicial por Estado (PJe, eproc, e-SAJ e PROJUDI)</strong>
            <label style="font-size:0.82rem; display:inline-flex; align-items:center; gap:6px;">
              <span>Escolha seu Estado:</span>
              <select id="select-uf-view-direitos" style="padding:4px 8px; border-radius:6px; border:1px solid var(--border-strong); background:var(--bg-surface); color:var(--text-primary);">
                <option value="">Selecione um Estado...</option>
                ${opcoesUf}
              </select>
            </label>
          </div>
          ${
            sysUf
              ? `
                <ul style="margin:0 0 8px; padding-left:18px; line-height:1.45;">
                  <li><strong>Justiça Estadual / Juizados (${sysUf.tjSigla}):</strong> ${sysUf.tjSistemas}</li>
                  <li><strong>Justiça Federal / JEF (${sysUf.trfSigla}):</strong> ${sysUf.trfSistema}</li>
                  <li><strong>Justiça do Trabalho (TRT):</strong> PJe-JT (100% dos Estados e DF)</li>
                </ul>
                <p style="margin:0 0 8px; font-size:0.84rem; color:var(--text-secondary);">💡 ${sysUf.dicaAcesso}</p>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                  <a href="${sysUf.tjUrl}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-primary btn-sm">🏛️ Portal ${sysUf.tjSigla} →</a>
                  <a href="${sysUf.trfUrl}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">🇧🇷 Portal ${sysUf.trfSigla} →</a>
                  <a href="${JUS_POSTULANDI_PJE_INFO.jusBrUrl}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">⚖️ Jus.br (CNJ) →</a>
                </div>
              `
              : `<p style="margin:0; font-size:0.85rem; color:var(--text-secondary);">Selecione seu Estado acima para ver exatamente se o Tribunal local utiliza <strong>PJe, eproc, e-SAJ ou PROJUDI</strong>.</p>`
          }
        </div>

        ${renderizarAlertaRiscosJusPostulandi()}

        ${renderizarCartoesSistemasECertificado()}
      </div>
    </details>

    <!-- 5. Limite de Renda Familiar na Lei: DPU vs. Defensorias Estaduais (Diferenças por Estado) -->
    <details class="clean-accordion" style="margin-bottom:12px;">
      <summary>
        <span><strong>5. ${CRITERIOS_RENDA_DEFENSORIAS.titulo}</strong></span>
        <span class="accordion-hint">Clique para expandir</span>
      </summary>
      <div class="cadunico-box" style="margin-top:8px;">
        <p style="margin:0 0 10px; font-size:0.9rem;">${CRITERIOS_RENDA_DEFENSORIAS.resumoLei}</p>
        <div class="victim-rights-grid" style="margin-bottom:14px;">
          ${CRITERIOS_RENDA_DEFENSORIAS.itens
            .map(
              (item) => `
            <article class="victim-right-item">
              <strong>${item.icone} ${item.titulo}</strong>
              <span>${item.texto}</span>
              <span class="victim-right-law">⚖️ ${item.regra}</span>
            </article>
          `
            )
            .join('')}
        </div>

        <details class="clean-accordion" style="margin-bottom:10px;">
          <summary>
            <span>🏛️ <strong>Entenda a diferença:</strong> Quando procurar a Defensoria Estadual (DPE/DF) ou a da União (DPU)?</span>
            <span class="accordion-hint">Ler ou ouvir</span>
          </summary>
          <div class="esferas-banner" style="margin-top:8px;">
            <div class="esfera-card esfera-dpe">
              <div class="esfera-header">
                <span class="badge badge-dpe">DPE / DPDF</span>
                <h3>Defensoria Pública Estadual ou do DF</h3>
                <button type="button" class="btn-listen-inline" data-tts-text="Defensoria Pública Estadual ou do Distrito Federal. Atua na Justiça Estadual em causas de Família como pensão, divórcio e guarda, saúde municipal e estadual, vagas em creche, moradia, violência doméstica, consumidor e defesa criminal estadual." aria-label="Ouvir explicação sobre Defensoria Estadual">
                  🔊 Ouvir
                </button>
              </div>
              <p>
                <strong>Quando procurar:</strong> Pensão alimentícia, divórcio, guarda, violência doméstica (Maria da Penha), remédios/cirurgias do Município ou Estado, vaga em creche/escola, despejo/moradia, água/luz e defesa criminal estadual.
              </p>
            </div>

            <div class="esfera-card esfera-dpu">
              <div class="esfera-header">
                <span class="badge badge-dpu">DPU</span>
                <h3>Defensoria Pública da União (Federal)</h3>
                <button type="button" class="btn-listen-inline" data-tts-text="Defensoria Pública da União. Atua na Justiça Federal contra órgãos federais: INSS para aposentadoria, auxílio-doença e BPC LOAS de idoso ou pessoa com deficiência, Caixa Econômica Federal, Bolsa Família, FIES, ENEM, garimpo ilegal, trabalho escravo, tráfico de pessoas e imigração." aria-label="Ouvir explicação sobre Defensoria da União">
                  🔊 Ouvir
                </button>
              </div>
              <p>
                <strong>Quando procurar:</strong> Benefícios negados pelo <strong>INSS</strong> (aposentadoria, auxílio-doença, <strong>BPC/LOAS</strong>, Seguro-Defeso), <strong>Caixa Econômica Federal</strong>, Bolsa Família, FGTS, FIES/ENEM/Cotas, trabalho escravo, tráfico de pessoas, povos indígenas/quilombolas e migração.
              </p>
            </div>
          </div>
          <div class="victim-rights-grid" style="margin-top:10px;">
            ${Object.values(ESFERAS_INFO)
              .map(
                (esf) => `
              <article class="victim-right-item">
                <strong>${esf.sigla} — ${esf.nome}</strong>
                <span>${esf.resumo}</span>
                <span class="victim-right-law">💰 ${esf.criterioRenda}</span>
              </article>
            `
              )
              .join('')}
          </div>
        </details>

        <details class="clean-accordion sem-sede-accordion" style="margin-bottom:10px;">
          <summary>
            <span>🏢 <strong>E se minha cidade não tiver prédio da Defensoria?</strong> Atendimento remoto e Convênio OAB</span>
            <span class="accordion-hint">Ver opções</span>
          </summary>
          <div id="box-comarca-sem-sede-direitos" class="cadunico-box"></div>
        </details>

        <details class="clean-accordion cadunico-accordion">
          <summary>
            <span>🪪 <strong>Tem Cadastro Único (CadÚnico)?</strong> Veja como ele agiliza seu atendimento</span>
            <span class="accordion-hint">Ver documentos e vantagens</span>
          </summary>
          <div id="box-cadunico-info" class="cadunico-box"></div>
        </details>
      </div>
    </details>

    <!-- 6. Litigância de Má-Fé: Uso Responsável do Acesso à Justiça -->
    <details class="clean-accordion" style="margin-bottom:12px;">
      <summary>
        <span><strong>6. ${LITIGANCIA_MA_FE_INFO.titulo}</strong></span>
        <span class="accordion-hint">Clique para expandir</span>
      </summary>
      <div class="cadunico-box" style="margin-top:8px;">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:flex-end; gap:8px; margin-bottom:6px;">
          <button
            type="button"
            class="btn-listen-inline"
            data-tts-text="${escaparHtml(`${LITIGANCIA_MA_FE_INFO.titulo}. ${LITIGANCIA_MA_FE_INFO.subtitulo} ${LITIGANCIA_MA_FE_INFO.diferencaBoaFe}`)}"
            aria-label="Ouvir orientações sobre litigância de má-fé"
          >
            🔊 Ouvir aviso legal
          </button>
        </div>
        <p style="margin:0 0 6px; font-size:0.9rem;">${LITIGANCIA_MA_FE_INFO.subtitulo}</p>
        <p style="margin:0 0 12px; font-size:0.82rem; color:var(--text-secondary);">
          <strong>📚 Base Legal:</strong> ${LITIGANCIA_MA_FE_INFO.baseLegalResumo}
        </p>

        <div style="margin:0 0 12px; padding:10px 14px; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:8px;">
          <strong style="display:block; margin-bottom:6px; font-size:0.9rem;">📋 O que a lei considera Litigância de Má-Fé (CPC, art. 80):</strong>
          <ul style="margin:0; padding-left:18px; font-size:0.85rem; line-height:1.5;">
            ${LITIGANCIA_MA_FE_INFO.hipotesesArt80.map((h) => `<li>${h}</li>`).join('')}
          </ul>
        </div>

        <div class="victim-rights-grid" style="margin-bottom:12px;">
          ${LITIGANCIA_MA_FE_INFO.penalidades
            .map(
              (p) => `
            <article class="victim-right-item">
              <strong>${p.icone} ${p.titulo}</strong>
              <span>${p.texto}</span>
              <span class="victim-right-law">⚖️ ${p.lei}</span>
            </article>
          `
            )
            .join('')}
        </div>

        <div style="padding:10px 12px; background:var(--color-dpe-bg); border-left:4px solid var(--color-dpe); border-radius:8px; font-size:0.85rem;">
          💡 <strong>Boa-fé x Erro honesto:</strong> ${LITIGANCIA_MA_FE_INFO.diferencaBoaFe}
        </div>
      </div>
    </details>

    <!-- 7. Mediação e Conciliação Gratuita nos Tribunais de Justiça (CEJUSCs) -->
    <details class="clean-accordion" style="margin-bottom:12px;">
      <summary>
        <span><strong>7. ${MEDIACAO_CONCILIACAO_TJ_INFO.titulo}</strong></span>
        <span class="accordion-hint">Clique para expandir</span>
      </summary>
      <div class="cadunico-box" style="margin-top:8px;">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:flex-end; gap:8px; margin-bottom:6px;">
          <button
            type="button"
            class="btn-listen-inline"
            data-tts-text="${escaparHtml(`${MEDIACAO_CONCILIACAO_TJ_INFO.titulo}. ${MEDIACAO_CONCILIACAO_TJ_INFO.subtitulo} ${MEDIACAO_CONCILIACAO_TJ_INFO.comoFuncionaGratuidade}`)}"
            aria-label="Ouvir orientações sobre mediação gratuita nos Tribunais de Justiça"
          >
            🔊 Ouvir sobre mediação gratuita
          </button>
        </div>
        <p style="margin:0 0 6px; font-size:0.9rem;">${MEDIACAO_CONCILIACAO_TJ_INFO.subtitulo}</p>
        <p style="margin:0 0 10px; font-size:0.82rem; color:var(--text-secondary);">
          <strong>📚 Base Legal:</strong> ${MEDIACAO_CONCILIACAO_TJ_INFO.baseLegal}
        </p>
        <div style="margin:0 0 12px; padding:10px 12px; background:var(--color-dpe-bg); border-left:4px solid var(--color-dpe); border-radius:8px; font-size:0.86rem;">
          🆓 <strong>Quando é gratuita:</strong> ${MEDIACAO_CONCILIACAO_TJ_INFO.comoFuncionaGratuidade}
        </div>

        <strong style="display:block; margin-bottom:6px; font-size:0.9rem;">✅ Quando é válido e recomendado procurar a Mediação / CEJUSC:</strong>
        <div class="victim-rights-grid" style="margin-bottom:12px;">
          ${MEDIACAO_CONCILIACAO_TJ_INFO.quandoValido
            .map(
              (item) => `
            <article class="victim-right-item">
              <strong>${item.icone} ${item.titulo}</strong>
              <span>${item.texto}</span>
            </article>
          `
            )
            .join('')}
        </div>

        <div style="margin:0 0 12px; padding:10px 14px; background:#fef2f2; border:1px solid #fecaca; border-left:4px solid #dc2626; border-radius:8px; color:#7f1d1d;">
          <strong style="display:block; margin-bottom:6px; font-size:0.89rem;">🚫 Quando NÃO cabe mediação:</strong>
          <ul style="margin:0; padding-left:18px; font-size:0.84rem; line-height:1.5;">
            ${MEDIACAO_CONCILIACAO_TJ_INFO.quandoNaoCabe.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>

        <div style="margin:0 0 12px; padding:10px 14px; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:8px;">
          <strong style="display:block; margin-bottom:6px; font-size:0.89rem;">📋 Como solicitar a mediação gratuita no Tribunal de Justiça:</strong>
          <ul style="margin:0; padding-left:18px; font-size:0.85rem; line-height:1.5;">
            ${MEDIACAO_CONCILIACAO_TJ_INFO.comoSolicitar.map((passo) => `<li>${passo}</li>`).join('')}
          </ul>
        </div>

        <a href="${MEDIACAO_CONCILIACAO_TJ_INFO.urlOficial}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
          🌐 ${MEDIACAO_CONCILIACAO_TJ_INFO.urlLabel} →
        </a>
      </div>
    </details>
  `;

  renderizarBoxComarcasSemSede();
  renderizarBoxCadUnico();

  document.getElementById('details-direitos-jus-sistemas')?.addEventListener('toggle', (e) => {
    state.direitosJusAberto = Boolean(e.target.open);
  });

  container.querySelectorAll('[data-tts-text]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const texto = btn.getAttribute('data-tts-text');
      if (texto) lerTextoEmVozAlta(texto);
    });
  });

  document.getElementById('select-uf-view-direitos')?.addEventListener('change', (e) => {
    const novaUf = e.target.value;
    if (novaUf) {
      state.direitosJusAberto = true;
      state.ufSelecionada = novaUf;
      const selectUfMapa = document.getElementById('select-uf');
      if (selectUfMapa) selectUfMapa.value = novaUf;
      renderizarViewDireitos();
    }
  });

  container.querySelector('[data-goto-fluxo]')?.addEventListener('click', () => {
    navegarMenuPrincipal('fluxo');
  });
}

function renderizarBlocoMonitoramentoSatelite() {
  const m = MONITORAMENTO_SATELITE_AMBIENTAL;
  return `
    <section class="intro-mission-box" style="margin-top:20px; border-left-color:#15803d;" aria-labelledby="titulo-satelite-amb">
      <h3 id="titulo-satelite-amb" style="margin:0 0 6px;">${m.titulo}</h3>
      <p style="margin:0 0 8px; font-size:0.9rem; color:var(--text-secondary);">${m.resumoRitmos}</p>
      <div style="margin:0 0 12px; padding:10px 12px; background:#fffbeb; border:1.5px solid #f59e0b; border-left:5px solid #d97706; border-radius:8px; font-size:0.86rem; color:#78350f;">
        <strong>⚠️ Cuidado central:</strong> ${m.cuidadoCentral}
      </div>

      <div class="observatorios-grid">
        ${m.sistemas
          .map(
            (s) => `
          <article class="observatorio-card">
            <div class="observatorio-card-top">
              <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
                <span class="badge badge-dpu">🛰️ ${s.selo}</span>
                <span class="badge badge-neutral">${s.tipoProva}</span>
              </div>
            </div>
            <h4 class="observatorio-title">${s.nome}</h4>
            <p class="observatorio-orgao">⏱️ <strong>Ritmo:</strong> ${s.ritmo} &nbsp;|&nbsp; 🗺️ <strong>Território:</strong> ${s.territorio}</p>
            <p class="observatorio-desc">${s.descricao}</p>
            <div class="observatorio-actions">
              <a href="${s.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-primary btn-sm">
                🛰️ Abrir Plataforma →
              </a>
              ${
                s.urlSecundaria
                  ? `<a href="${s.urlSecundaria}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
                      📖 ${s.urlSecundariaLabel || 'Metodologia / Fonte'} →
                    </a>`
                  : ''
              }
            </div>
          </article>
        `
          )
          .join('')}
      </div>

      <div style="margin-top:14px; overflow-x:auto;">
        <strong style="display:block; margin-bottom:6px; font-size:0.9rem;">📊 Os tempos de cada sistema de satélite (Ritmo × Território):</strong>
        <table style="width:100%; border-collapse:collapse; font-size:0.84rem; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:8px;">
          <thead>
            <tr style="background:var(--color-dpe); color:#fff; text-align:left;">
              <th style="padding:8px 10px;">Sistema</th>
              <th style="padding:8px 10px;">Ritmo</th>
              <th style="padding:8px 10px;">Território</th>
            </tr>
          </thead>
          <tbody>
            ${m.tabelaTempos
              .map(
                (row) => `
              <tr style="border-top:1px solid var(--border-color);">
                <td style="padding:7px 10px; font-weight:700;">${row.sistema}</td>
                <td style="padding:7px 10px;">${row.ritmo}</td>
                <td style="padding:7px 10px;">${row.territorio}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderizarCartaoObsDh(obs, destaque = false) {
  return `
    <article class="observatorio-card ${destaque ? 'recommended' : ''}">
      <div class="observatorio-card-top">
        <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
          <span class="badge badge-dpu">👥 ${obs.grupoLabel}</span>
          <span class="badge badge-neutral">📊 ${obs.tipoProva}</span>
          ${destaque ? '<span class="badge badge-urgente">⭐ Relacionado ao seu perfil</span>' : ''}
        </div>
      </div>
      <h4 class="observatorio-title">${obs.titulo}</h4>
      <p class="observatorio-orgao">🏛️ ${obs.orgao}</p>
      <p style="margin:0 0 6px; font-size:0.82rem; color:var(--text-secondary);">📅 <strong>Período dos dados:</strong> ${obs.periodoDados}</p>
      <p class="observatorio-desc">${obs.descricao}</p>
      ${
        obs.subnotificacao
          ? `<div style="margin:6px 0 8px; padding:7px 10px; background:#fffbeb; border:1px solid #f59e0b; border-left:4px solid #d97706; border-radius:6px; font-size:0.82rem; color:#78350f;">⚠️ <strong>Subnotificação:</strong> ${obs.subnotificacao}</div>`
          : ''
      }
      <div class="observatorio-actions">
        ${
          obs.url
            ? `<a href="${obs.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-primary btn-sm">🌐 Acessar Fonte / Observatório →</a>`
            : `<span class="observatorio-url-tag">📌 Fonte de referência oficial (consulte pelo nome acima no portal do órgão)</span>`
        }
      </div>
    </article>
  `;
}

function renderizarViewObservatorios() {
  const container = document.getElementById('conteudo-view-observatorios');
  if (!container) return;

  const pubAtual = PUBLICOS_ALVO.find((p) => p.id === state.publicoSelecionadoId);
  const procAtual = TIPOS_PROCESSOS.find((p) => p.id === state.processoSelecionadoId);
  const abaAtiva = state.abaObservatoriosAtiva || 'ambiental';

  const obsAmbientais = OBSERVATORIOS_AMBIENTAIS_REFERENCIA.map((obs) => {
    const matchPublico = Boolean(pubAtual && publicoCasaComLista(obs.publicos, pubAtual.id));
    const matchProcesso = Boolean(procAtual && obs.processos.includes(procAtual.id));
    return { ...obs, matchPublico, matchProcesso, vinculado: matchPublico || matchProcesso };
  });
  obsAmbientais.sort((a, b) => Number(b.matchProcesso) - Number(a.matchProcesso) || Number(b.matchPublico) - Number(a.matchPublico));

  const obsDpuDpe = OBSERVATORIOS_E_DENUNCIAS_DIGITAIS.filter(
    (item) => ehObservatorio(item) && item.id !== 'oges-dpu-garimpo-socioambiental'
  ).map((obs) => {
    const matchPublico = Boolean(pubAtual && publicoCasaComLista(obs.publicos, pubAtual.id));
    const matchProcesso = Boolean(procAtual && obs.processos.includes(procAtual.id));
    return { ...obs, matchPublico, matchProcesso, vinculado: matchPublico || matchProcesso };
  });
  obsDpuDpe.sort((a, b) => Number(b.matchProcesso) - Number(a.matchProcesso) || Number(b.matchPublico) - Number(a.matchPublico));

  const filtroGrupo = state.filtroGrupoObsDh || 'TODOS';
  const obsDhFiltrados = OBSERVATORIOS_DH_POR_GRUPO.filter(
    (obs) => filtroGrupo === 'TODOS' || publicoCasaComLista(obs.publicos, filtroGrupo)
  ).sort((a, b) => {
    const am = Boolean(pubAtual && publicoCasaComLista(a.publicos, pubAtual.id));
    const bm = Boolean(pubAtual && publicoCasaComLista(b.publicos, pubAtual.id));
    return Number(bm) - Number(am);
  });

  const opcoesGruposDh = PUBLICOS_ALVO.filter((p) => !ehPerfilNatureza(p.id))
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR', { sensitivity: 'base' }))
    .map(
      (p) =>
        `<option value="${p.id}" ${filtroGrupo === p.id ? 'selected' : ''}>${p.icone} ${p.nome}</option>`
    )
    .join('');

  const conteudoAmbiental = `
    <h3 style="margin:0 0 10px;">🌿 Observatórios Ambientais e de Conflitos Socioambientais (${obsAmbientais.length})</h3>
    <div class="observatorios-grid" style="margin-bottom:18px;">
      ${obsAmbientais
        .map(
          (obs) => `
        <article class="observatorio-card ${obs.vinculado ? 'recommended' : ''}">
          <div class="observatorio-card-top">
            <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
              <span class="badge badge-dpe">🌿 ${obs.categoria}</span>
              <span class="badge badge-neutral">📊 ${obs.tipoProva}</span>
              ${obs.vinculado ? '<span class="badge badge-urgente">⭐ Relacionado ao seu tema</span>' : ''}
            </div>
          </div>
          <h4 class="observatorio-title">${obs.titulo}</h4>
          <p class="observatorio-orgao">🏛️ ${obs.orgao}</p>
          <p style="margin:0 0 6px; font-size:0.82rem; color:var(--text-secondary);">
            📅 <strong>Período:</strong> ${obs.periodoDados} &nbsp;|&nbsp; 🗺️ <strong>Território:</strong> ${obs.territorio}
          </p>
          <p class="observatorio-desc">${obs.oQueE}</p>
          <div class="observatorio-motivo-box"><strong>Dados e destaque:</strong> ${obs.dadosCitados}</div>
          ${obs.atencao ? `<p style="margin:6px 0 8px; font-size:0.82rem; color:#b45309;">⚠️ <strong>Atenção:</strong> ${obs.atencao}</p>` : ''}
          <div class="observatorio-actions">
            <a href="${obs.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-primary btn-sm">
              🌐 Acessar Observatório →
            </a>
            ${
              obs.urlSecundaria
                ? `<a href="${obs.urlSecundaria}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
                    🔗 ${obs.urlSecundariaLabel || 'Canal relacionado'} →
                  </a>`
                : ''
            }
          </div>
        </article>
      `
        )
        .join('')}
    </div>
    ${renderizarBlocoMonitoramentoSatelite()}
  `;

  const conteudoDireitosHumanos = `
    <div style="margin:0 0 14px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; padding:10px 14px; background:var(--bg-surface-alt); border:1px solid var(--border-color); border-radius:10px;">
      <label for="select-filtro-grupo-obs-dh" style="font-weight:700; font-size:0.88rem;">🎯 Filtrar Observatórios por Público-Alvo (15 GTs da DPU e DPEs):</label>
      <select id="select-filtro-grupo-obs-dh" style="padding:6px 10px; border-radius:8px; border:1px solid var(--border-strong); background:var(--bg-surface); color:var(--text-primary); max-width:100%;">
        <option value="TODOS" ${filtroGrupo === 'TODOS' ? 'selected' : ''}>🌐 Mostrar todos os grupos (${OBSERVATORIOS_DH_POR_GRUPO.length} fontes)</option>
        ${opcoesGruposDh}
      </select>
    </div>

    <h3 style="margin:0 0 10px;">👥 Observatórios por Grupo Social (${obsDhFiltrados.length})</h3>
    <div class="observatorios-grid" style="margin-bottom:18px;">
      ${obsDhFiltrados
        .map((obs) => renderizarCartaoObsDh(obs, Boolean(pubAtual && obs.publicos.includes(pubAtual.id))))
        .join('')}
    </div>

    <h3 style="margin:14px 0 10px;">⚖️ Observatórios Institucionais das Defensorias Públicas (DPU e DPEs)</h3>
    <div class="observatorios-grid" style="margin-bottom:18px;">
      ${obsDpuDpe
        .map(
          (obs) => `
        <article class="observatorio-card ${obs.vinculado ? 'recommended' : ''}">
          <div class="observatorio-card-top">
            <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
              <span class="badge ${obs.esfera === 'DPU' ? 'badge-dpu' : 'badge-ambas'}">${obs.esfera === 'DPU' ? 'DPU (Federal)' : 'DPU + DPEs'}</span>
              <span class="badge badge-neutral">🔭 ${obs.tipoCanal}</span>
              ${obs.vinculado ? '<span class="badge badge-dpe">⭐ Relacionado ao seu tema</span>' : ''}
            </div>
          </div>
          <h4 class="observatorio-title">${obs.titulo}</h4>
          <p class="observatorio-orgao">🏛️ ${obs.orgao}</p>
          <p class="observatorio-desc">${obs.descricao}</p>
          <div class="observatorio-actions">
            <span class="observatorio-url-tag">🔒 ${obs.url}</span>
            <a href="${obs.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-primary btn-sm">
              🌐 Acessar Observatório →
            </a>
          </div>
        </article>
      `
        )
        .join('')}
    </div>

    <h3 style="margin:14px 0 10px;">🌐 Observatórios Transversais (Valem para quase todos os grupos)</h3>
    <div class="observatorios-grid">
      ${OBSERVATORIOS_DH_TRANSVERSAIS.map((obs) => renderizarCartaoObsDh(obs, false)).join('')}
    </div>
  `;

  container.innerHTML = `
    <div class="section-header">
      <div>
        <span class="section-kicker">Observar Dados &amp; Ver por Satélite • Separado dos Canais de Denúncia</span>
        <h2 id="titulo-view-observatorios" class="section-title" tabindex="-1">🔭 Observatórios</h2>
      </div>
      <button type="button" class="btn-primary btn-sm" data-goto-fluxo="true">
        🧭 Voltar ao Fluxo Guiado →
      </button>
    </div>

    <div style="margin:0 0 14px; padding:11px 14px; background:var(--bg-surface-alt); border:1px solid var(--border-color); border-left:5px solid var(--color-dpe); border-radius:8px; font-size:0.88rem;">
      <strong>Escolha o grupo abaixo a um clique:</strong> denúncia, dado sistematizado e alerta de satélite <strong>não são a mesma coisa</strong>. Para <strong>Denunciar agora</strong>, use a etapa <strong>3.2 Canais Digitais</strong> no Fluxo Guiado.
      ${pubAtual ? `<br /><strong>Perfil ativo na sua triagem:</strong> ${pubAtual.icone} ${pubAtual.nome}${procAtual ? ` • ${procAtual.titulo}` : ''}.` : ''}
    </div>

    <!-- Seletor de 2 Grupos a 1 Clique -->
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:10px; margin-bottom:18px;" role="tablist" aria-label="Grupos de Observatórios">
      <button
        type="button"
        role="tab"
        aria-selected="${abaAtiva === 'ambiental' ? 'true' : 'false'}"
        data-obs-grupo="ambiental"
        class="${abaAtiva === 'ambiental' ? 'btn-primary' : 'btn-secondary'}"
        style="padding:12px 16px; font-size:0.95rem; font-weight:800;"
      >
        🌿 Observatórios e Monitoramento Ambiental
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${abaAtiva === 'direitos_humanos' ? 'true' : 'false'}"
        data-obs-grupo="direitos_humanos"
        class="${abaAtiva === 'direitos_humanos' ? 'btn-primary' : 'btn-secondary'}"
        style="padding:12px 16px; font-size:0.95rem; font-weight:800;"
      >
        👥 Observatórios de Direitos Humanos
      </button>
    </div>

    ${abaAtiva === 'ambiental' ? conteudoAmbiental : conteudoDireitosHumanos}
  `;

  container.querySelectorAll('[data-obs-grupo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.abaObservatoriosAtiva = btn.getAttribute('data-obs-grupo') || 'ambiental';
      renderizarViewObservatorios();
    });
  });

  document.getElementById('select-filtro-grupo-obs-dh')?.addEventListener('change', (e) => {
    state.filtroGrupoObsDh = e.target.value || 'TODOS';
    renderizarViewObservatorios();
  });

  container.querySelector('[data-goto-fluxo]')?.addEventListener('click', () => {
    navegarMenuPrincipal('fluxo');
  });
}

function renderizarViewSobre() {
  const container = document.getElementById('conteudo-view-sobre');
  if (!container) return;

  container.innerHTML = `
    <div class="section-header">
      <div style="display:flex; align-items:center; gap:12px;">
        <img
          src="assets/icon-192.png"
          alt="Emblema oficial do projeto Acesso à Justiça"
          width="64"
          height="64"
          style="border-radius:14px; object-fit:cover; border:2px solid var(--border-color); background:#fff; flex-shrink:0;"
        />
        <div>
          <span class="section-kicker">${INTRODUCAO_PROJETO.selo}</span>
          <h2 id="titulo-view-sobre" class="section-title" tabindex="-1">🌍 Informações sobre este projeto e ODS da ONU</h2>
        </div>
      </div>
      <button type="button" class="btn-primary btn-sm" data-goto-fluxo="true">
        🧭 Iniciar Fluxo Guiado →
      </button>
    </div>

    <div class="intro-origin-box">
      <h3>${INTRODUCAO_PROJETO.origemInstitucionalTitulo}</h3>
      <p>${INTRODUCAO_PROJETO.origemInstitucionalTexto}</p>
    </div>

    <div class="intro-mission-box">
      <h3>${INTRODUCAO_PROJETO.funcaoTitulo}</h3>
      <p>${INTRODUCAO_PROJETO.funcaoTexto}</p>
    </div>

    <h3 style="margin:12px 0 8px; font-size:1.05rem;">${INTRODUCAO_PROJETO.intencoesTitulo}</h3>
    <div class="intro-intentions-grid">
      ${INTRODUCAO_PROJETO.intencoes
        .map(
          (item) => `
        <article class="intro-intention-card">
          <strong>${item.icone} ${item.titulo}</strong>
          <p>${item.texto}</p>
        </article>
      `
        )
        .join('')}
    </div>

    <section class="intro-mission-box" style="border-left-color: #0284c7; margin-top:16px;" aria-labelledby="titulo-ods-onu-sobre">
      <h3 id="titulo-ods-onu-sobre">${INTRODUCAO_PROJETO.odsOnu.titulo}</h3>
      <p style="margin-bottom:10px;">${INTRODUCAO_PROJETO.odsOnu.resumo}</p>
      <div class="ods-visual-gallery" role="list" aria-label="Selos oficiais dos Objetivos de Desenvolvimento Sustentável (ODS) da ONU">
        ${ODS_VISUAL_BADGES.map(
          (ods) => `
          <figure class="ods-badge-card" role="listitem" title="${ods.codigo} — ${ods.titulo}">
            <div class="ods-svg-tile">${ods.svg}</div>
            <figcaption class="ods-badge-caption">${ods.codigo}<br/>${ods.titulo}</figcaption>
          </figure>
        `
        ).join('')}
      </div>
      <div class="intro-intentions-grid" style="margin:8px 0 12px;">
        ${INTRODUCAO_PROJETO.odsOnu.metas
          .map(
            (m) => `
          <article class="intro-intention-card" style="background:var(--bg-surface);">
            <span class="badge badge-dpu" style="margin-bottom:6px;">${m.codigo}</span>
            <strong>${m.titulo}</strong>
            <p>${m.texto}</p>
          </article>
        `
          )
          .join('')}
      </div>
      <a href="${INTRODUCAO_PROJETO.odsOnu.urlOficial}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
        🌍 Saiba mais sobre o ODS 16 na ONU Brasil →
      </a>
    </section>

    <section id="sobre-info-tecnologica" class="intro-mission-box" style="border-left-color: #475569; margin-top:16px;" aria-labelledby="titulo-sobre-tecnologia-lgpd">
      <h3 id="titulo-sobre-tecnologia-lgpd">${INTRODUCAO_PROJETO.tecnologiaELgpd.titulo}</h3>
      <p style="margin-bottom:12px;">${INTRODUCAO_PROJETO.tecnologiaELgpd.resumo}</p>
      <div class="intro-intentions-grid">
        ${INTRODUCAO_PROJETO.tecnologiaELgpd.itens
          .map(
            (item) => `
          <article class="intro-intention-card" style="background:var(--bg-surface);">
            <strong>${item.icone} ${item.titulo}</strong>
            <p>${item.html}</p>
          </article>
        `
          )
          .join('')}
      </div>

      <details class="clean-accordion lgpd-accordion" style="margin-top:12px;">
        <summary>
          <span>🔒 <strong>Segurança, Privacidade (LGPD) e Políticas do OpenStreetMap</strong></span>
          <span class="accordion-hint">Como protegemos você</span>
        </summary>
        <div class="cadunico-box">
          <h3>Proteção Total de Dados e Isolamento contra Rastreamento (LGPD — Lei nº 13.709/2018)</h3>
          <ul>
            <li><strong>Zero Coleta de Dados Pessoais:</strong> Este aplicativo funciona inteiramente no seu navegador. Não possuímos banco de dados de usuários, não pedimos nome ou CPF e não usamos cookies de rastreamento.</li>
            <li><strong>Invisibilidade para Outros Sites:</strong> Todos os links externos utilizam <code>referrerpolicy="no-referrer"</code> e <code>rel="noopener noreferrer"</code>.</li>
            <li><strong>Respeito aos Servidores Voluntários do OpenStreetMap:</strong> Cumprimento integral da <em>OSMF Tile Usage Policy</em> e <em>Nominatim Usage Policy</em> (fila serial &ge; 1.150 ms, zero autocomplete no Nominatim, mapa carregado apenas no Passo 3, créditos ODbL visíveis).</li>
            <li><strong>Botão "🧹 Limpar Meus Rastros":</strong> Apaga imediatamente toda a consulta da memória do navegador.</li>
          </ul>
        </div>
      </details>
    </section>
  `;

  container.querySelector('[data-goto-fluxo]')?.addEventListener('click', () => {
    navegarMenuPrincipal('fluxo');
  });
}

function navegarMenuPrincipal(view) {
  state.activeMainView = view;
  atualizarMenuPrincipalAtivo();

  const topbar = document.getElementById('fsm-topbar');
  const secaoIntro = document.getElementById('secao-intro');
  const colDireitos = document.getElementById('col-guia-direitos');
  const secaoPublico = document.getElementById('secao-publico');
  const secaoProcessos = document.getElementById('secao-processos');
  const colMapa = document.getElementById('col-mapa-unidades');
  const secaoMapaPasso3 = document.getElementById('secao-mapa-passo3');
  const secaoDenunciasPasso4 = document.getElementById('secao-denuncias-passo4');
  const secaoDocumentosPasso5 = document.getElementById('secao-documentos-passo5');
  const secaoResultadoPasso6 = document.getElementById('secao-resultado-passo6');
  const viewDireitos = document.getElementById('secao-view-direitos');
  const viewObs = document.getElementById('secao-view-observatorios');
  const viewSobre = document.getElementById('secao-view-sobre');

  if (view === 'fluxo') {
    if (viewDireitos) viewDireitos.hidden = true;
    if (viewObs) viewObs.hidden = true;
    if (viewSobre) viewSobre.hidden = true;
    aplicarModoEProgresso(true);
    return;
  }

  // Oculta as seções do fluxo guiado para exibir a página dedicada do menu
  if (topbar) topbar.hidden = true;
  if (secaoIntro) secaoIntro.hidden = true;
  if (colDireitos) colDireitos.hidden = true;
  if (secaoPublico) secaoPublico.hidden = true;
  if (secaoProcessos) secaoProcessos.hidden = true;
  if (colMapa) colMapa.hidden = view !== 'documentos';
  if (secaoMapaPasso3) secaoMapaPasso3.hidden = true;
  if (secaoDenunciasPasso4) secaoDenunciasPasso4.hidden = true;
  if (secaoDocumentosPasso5) secaoDocumentosPasso5.hidden = view !== 'documentos';
  if (secaoResultadoPasso6) secaoResultadoPasso6.hidden = true;
  if (viewDireitos) viewDireitos.hidden = view !== 'direitos';
  if (viewObs) viewObs.hidden = view !== 'observatorios';
  if (viewSobre) viewSobre.hidden = view !== 'sobre';

  if (view === 'direitos') {
    renderizarViewDireitos();
  } else if (view === 'observatorios') {
    renderizarViewObservatorios();
  } else if (view === 'sobre') {
    renderizarViewSobre();
  } else if (view === 'documentos') {
    renderizarPasso5Documentos();
  }

  window.scrollTo({ top: 0, behavior: state.reduceMotion ? 'auto' : 'smooth' });
}

function atualizarResumosDos4Botoes() {
  // Mantido como no-op compatível: a barra condicional da FSM é atualizada por aplicarModoEProgresso()
}

/* ==========================================================================
   5. Etapa 1: Renderização e Seleção de "1. Público - alvo"
   ========================================================================== */
function renderizarPublicos() {
  const container = document.getElementById('grid-publicos');
  const btnLimpar = document.getElementById('btn-limpar-publico');
  if (!container) return;

  if (btnLimpar) {
    btnLimpar.hidden = !state.publicoSelecionadoId;
  }

  const perfisNatureza = PUBLICOS_ALVO.filter((p) => ehPerfilNatureza(p.id));
  const perfisPessoas = PUBLICOS_ALVO.filter((p) => !ehPerfilNatureza(p.id)).sort((a, b) =>
    a.nome.localeCompare(b.nome, 'pt-BR', { sensitivity: 'base' })
  );

  const renderCard = (p, extraClass = '') => {
    const selecionado = p.id === state.publicoSelecionadoId;
    return `
      <button
        type="button"
        role="option"
        aria-selected="${selecionado}"
        class="publico-card ${extraClass} ${selecionado ? 'selected' : ''}"
        data-publico-id="${p.id}"
      >
        <div class="publico-card-top">
          <span class="publico-icon" aria-hidden="true">${p.icone}</span>
          <span class="publico-name">${p.nome}</span>
        </div>
        <p class="publico-desc">${p.descricaoCurta}</p>
      </button>
    `;
  };

  container.classList.remove('publicos-grid');
  container.classList.add('publicos-sectors-wrapper');

  container.innerHTML = `
    ${
      perfisNatureza.length > 0
        ? `<div class="etapa1-sector-box natureza-sector">
            <div class="sector-header-row">
              <div>
                <span class="badge badge-dpe">Módulo Ambiental • CF/88 art. 225 &amp; LC nº 140/2011</span>
                <h3 class="sector-title">🌳 Proteção da Natureza e Resposta a Problemas Ambientais</h3>
                <p style="margin:6px 0 0; font-size:0.9rem; font-weight:600; color:var(--color-dpe-text);">
                  🌿 A natureza é sujeito de direitos próprios, com personalidade jurídica. Tem valor intrínseco, coletivo, atemporal. Dê sua voz a ela.
                </p>
                <p style="margin:4px 0 0; font-size:0.84rem; color:var(--text-secondary);">
                  <em>“Estou vendo um problema ambiental (qualquer um). O que eu faço agora, com segurança, e quem tem o dever de responder?”</em>
                </p>
              </div>
            </div>

            <div class="natureza-subprofiles-grid">
              ${perfisNatureza.map((p) => renderCard(p, 'natureza-card-featured')).join('')}
            </div>

            <div class="sector-env-guides">
              <details class="clean-accordion">
                <summary>
                  <span>${MATRIZ_COMPETENCIA_AMBIENTAL.titulo}</span>
                  <span class="accordion-hint">Ver divisão de órgãos</span>
                </summary>
                <div class="cadunico-box">
                  <p style="margin:0 0 8px; font-size:0.84rem; color:var(--text-secondary);">
                    <strong>Base Legal:</strong> ${MATRIZ_COMPETENCIA_AMBIENTAL.baseLegal}
                  </p>
                  ${
                    MATRIZ_COMPETENCIA_AMBIENTAL.exemploPraticoEstado
                      ? `<div style="margin:0 0 10px; padding:10px 12px; background:#fffbeb; border:1px solid #f59e0b; border-left:4px solid #d97706; border-radius:8px; font-size:0.83rem; color:#78350f; line-height:1.45;">
                          <strong>${MATRIZ_COMPETENCIA_AMBIENTAL.exemploPraticoEstado.titulo}</strong><br />
                          ✅ ${MATRIZ_COMPETENCIA_AMBIENTAL.exemploPraticoEstado.aceitaEstado}<br />
                          🚫 ${MATRIZ_COMPETENCIA_AMBIENTAL.exemploPraticoEstado.naoAceitaEstado}
                        </div>`
                      : ''
                  }
                  <div class="victim-rights-grid">
                    ${MATRIZ_COMPETENCIA_AMBIENTAL.regras
                      .map(
                        (r) => `
                      <div class="victim-right-item">
                        <strong>${r.icone} ${r.tipoDenuncia}</strong>
                        <span><strong>Órgãos competentes:</strong> ${r.orgaos}</span>
                        <span class="victim-right-law">🛡️ Defensoria: ${r.quandoDefensoria}</span>
                      </div>
                    `
                      )
                      .join('')}
                  </div>
                </div>
              </details>

              <details class="clean-accordion">
                <summary>
                  <span>${DEFENSORIAS_ATUACAO_AMBIENTAL.titulo}</span>
                  <span class="accordion-hint">DPE e DPU Ambiental</span>
                </summary>
                <div class="cadunico-box">
                  <p style="margin:0 0 8px; font-size:0.86rem;">${DEFENSORIAS_ATUACAO_AMBIENTAL.resumo}</p>
                  <div class="victim-rights-grid">
                    ${DEFENSORIAS_ATUACAO_AMBIENTAL.nucleos
                      .map(
                        (n) => `
                      <div class="victim-right-item">
                        <strong>🏛️ ${n.esfera} — ${n.nome}</strong>
                        <span>${n.atuacao}</span>
                        <span class="victim-right-law">📞 ${n.acesso}</span>
                      </div>
                    `
                      )
                      .join('')}
                  </div>
                </div>
              </details>

              <details class="clean-accordion">
                <summary>
                  <span>${TUTELA_JURIDICA_SUJEITOS_NATUREZA.titulo}</span>
                  <span class="accordion-hint">Ver 8 sujeitos e leis</span>
                </summary>
                <div class="cadunico-box">
                  <p style="margin:0 0 8px; font-size:0.84rem; color:var(--text-secondary);">${TUTELA_JURIDICA_SUJEITOS_NATUREZA.resumo}</p>
                  <div class="victim-rights-grid">
                    ${TUTELA_JURIDICA_SUJEITOS_NATUREZA.itens
                      .map(
                        (it) => `
                      <article class="victim-right-item">
                        <strong>${it.icone} ${it.sujeito}</strong>
                        <span><strong>Principais vetores de degradação:</strong> ${it.vetores}</span>
                        <span class="victim-right-law">⚖️ <strong>Instrumentos jurídicos:</strong> ${it.instrumentos}</span>
                      </article>
                    `
                      )
                      .join('')}
                  </div>
                </div>
              </details>
            </div>
          </div>`
        : ''
    }

    <div class="etapa1-sector-box">
      <div class="sector-header-row">
        <div>
          <span class="badge badge-neutral">Atendimento a Cidadãs, Cidadãos e Grupos</span>
          <h3 class="sector-title">👥 Pessoas, Famílias e Grupos Sociais</h3>
        </div>
      </div>
      <div class="publicos-grid">
        ${perfisPessoas.map((p) => renderCard(p)).join('')}
      </div>

      <details class="clean-accordion" style="margin-top:14px;">
        <summary>
          <span>🤝 <strong>Precisa de acolhimento imediato?</strong> Conheça a Rede de Proteção (CRAS, CREAS e Casa da Mulher Brasileira)</span>
          <span class="accordion-hint">Ver portas gratuitas</span>
        </summary>
        <div class="cadunico-box" style="margin-top:8px;">
          <p style="margin:0 0 10px; font-size:0.86rem;">${REDE_PROTECAO_SOCIAL_INFO.subtitulo}</p>
          <div class="victim-rights-grid">
            ${REDE_PROTECAO_SOCIAL_INFO.equipamentos
              .map(
                (eq) => `
              <article class="victim-right-item">
                <strong>${eq.icone} ${eq.nome}</strong>
                <span>${eq.oQueFaz}</span>
                <span class="victim-right-law">📞 ${eq.comoAcessar}</span>
                <a href="${eq.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm" style="margin-top:6px; align-self:flex-start;">
                  📍 ${eq.urlLabel} →
                </a>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </details>
    </div>
  `;

  container.querySelectorAll('[data-publico-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-publico-id');
      selecionarPublico(id);
    });
  });
}

function selecionarPublico(id) {
  const mudouPublico = state.publicoSelecionadoId !== id;
  state.publicoSelecionadoId = id;
  if (mudouPublico) {
    state.subdivisaoNaturezaId = '';
  }

  if (mudouPublico && state.processoSelecionadoId) {
    const procAtual = TIPOS_PROCESSOS.find((p) => p.id === state.processoSelecionadoId);
    if (!procAtual || !procAtual.publicos.includes(id)) {
      state.processoSelecionadoId = null;
    }
  }

  fsm.transicionar('ACAO', state);
  aplicarModoEProgresso(true);
}

/* ==========================================================================
   6. Etapa 2: Renderização e Seleção de "2. Tipos de Ações" + Checklist Interativo
   ========================================================================== */
/**
 * Retorna a lista completa de documentos e preparativos para uma ação:
 * 1. Documentos específicos da ação
 * 2. Expressão de documentos/dados que comprovem a situação (para embasar em dados e evidências)
 * 3. Folha Resumo do CadÚnico (se tiver)
 * 4. Relato escrito num papel com tudo o que a pessoa gostaria de expressar na Defensoria
 */
function obterItensChecklistProcesso(proc) {
  if (!proc) return [];
  const base = [...(proc.documentosNecessarios || [])];

  // Evita duplicar se já contiver a frase exata
  const jaTemEvidencia = base.some((d) =>
    d.toLowerCase().includes('embasar em dados e evidências')
  );
  if (!jaTemEvidencia) {
    base.push(ORIENTACOES_GERAIS_PREPARACAO.itemEvidencias);
  }

  base.push(
    'Se tiver Cadastro Único (CadÚnico): Folha Resumo atualizada do CadÚnico / número do NIS para agilizar a comprovação de gratuidade.'
  );
  base.push(ORIENTACOES_GERAIS_PREPARACAO.itemRelatoChecklist);

  return base;
}

function obterProgressoChecklist(proc) {
  const itens = obterItensChecklistProcesso(proc);
  let prontos = 0;
  itens.forEach((_, idx) => {
    if (state.checklistMarcados[`${proc.id}::${idx}`]) {
      prontos++;
    }
  });
  return { total: itens.length, prontos, itens };
}

function normalizarTextoBusca(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

const SINONIMOS_BUSCA_PROCESSO = {
  remedio: ['remedio', 'medicamento', 'sus', 'farmacia'],
  remedios: ['remedio', 'medicamento', 'sus', 'farmacia'],
  fogo: ['fogo', 'queimada', 'incendio'],
  incendio: ['incendio', 'queimada', 'fogo'],
  luz: ['luz', 'energia', 'eletrica'],
  agua: ['agua', 'rio', 'saneamento', 'esgoto'],
  preso: ['preso', 'prisao', 'criminal', 'habeas', 'carcer'],
  casa: ['casa', 'moradia', 'despejo', 'aluguel', 'usucapiao'],
  trans: ['trans', 'travesti', 'genero', 'retificacao', 'nome'],
  lixo: ['lixo', 'lixao', 'residuo', 'catador', 'reciclavel'],
  fome: ['fome', 'alimentar', 'cesta', 'alimento'],
  comida: ['comida', 'alimentar', 'cesta', 'alimento'],
  bicho: ['bicho', 'animal', 'animais', 'fauna', 'maus-tratos'],
  cachorro: ['cachorro', 'caes', 'animal', 'animais', 'maus-tratos'],
  gato: ['gato', 'gatos', 'animal', 'animais', 'maus-tratos'],
  banco: ['banco', 'bancario', 'caixa', 'divida', 'golpe', 'serasa'],
  escola: ['escola', 'creche', 'educacao', 'enem', 'fies', 'prouni', 'universidade']
};

function processoCasaComTermo(proc, termoNorm) {
  if (!termoNorm) return true;
  const baseLegal = BASE_LEGAL_POR_PROCESSO[proc.id];
  const textoAlvo = normalizarTextoBusca(
    [
      proc.titulo,
      proc.termoJuridico,
      proc.area,
      proc.quandoProcurar,
      proc.comoFunciona,
      ...(proc.documentosNecessarios || []),
      baseLegal?.leis || '',
      baseLegal?.esclarecimento || ''
    ].join(' ')
  );

  const palavras = termoNorm.split(/\s+/).filter(Boolean);
  return palavras.every((palavra) => {
    if (textoAlvo.includes(palavra)) return true;
    const variantes = SINONIMOS_BUSCA_PROCESSO[palavra];
    return variantes ? variantes.some((v) => textoAlvo.includes(v)) : false;
  });
}

function obterProcessosFiltrados(ignorarPublico = false) {
  const termoNorm = normalizarTextoBusca(state.termoBuscaProcesso);
  const pubId = ignorarPublico ? null : state.publicoSelecionadoId;

  // No Passo 2, só aplicamos filtro de esfera quando for 'DPE' ou 'DPU' (nunca 'MP' ou 'AMBIENTAL', que são filtros do mapa do Passo 3.1)
  const esferaPasso2 = state.esferaFiltro === 'DPE' || state.esferaFiltro === 'DPU' ? state.esferaFiltro : 'TODAS';

  const filtrados = TIPOS_PROCESSOS.filter((proc) => {
    if (pubId && !publicoCasaComLista(proc.publicos, pubId)) {
      return false;
    }
    if (esferaPasso2 !== 'TODAS') {
      if (proc.esfera !== 'AMBAS' && proc.esfera !== esferaPasso2) {
        return false;
      }
    }
    if (termoNorm && !processoCasaComTermo(proc, termoNorm)) {
      return false;
    }
    return true;
  });

  if (pubId) {
    const listaPrioridade = PRIORIDADE_ACOES_POR_PUBLICO[pubId] || [];
    const obterPeso = (proc) => {
      const idxExplicito = listaPrioridade.indexOf(proc.id);
      if (idxExplicito !== -1) return idxExplicito;
      const idxNoPublico = proc.publicos.indexOf(pubId);
      return 100 + (idxNoPublico !== -1 ? idxNoPublico : 99);
    };
    filtrados.sort((a, b) => obterPeso(a) - obterPeso(b));
  }

  return filtrados;
}

function renderizarProcessos() {
  const container = document.getElementById('lista-processos');
  const statusEl = document.getElementById('status-filtro-processos');
  if (!container || !statusEl) return;

  let filtrados = obterProcessosFiltrados(false);
  let buscouEmTodosPerfis = false;
  if (filtrados.length === 0 && state.termoBuscaProcesso.trim()) {
    const emTodos = obterProcessosFiltrados(true);
    if (emTodos.length > 0) {
      filtrados = emTodos;
      buscouEmTodosPerfis = true;
    }
  }
  const pubObj = PUBLICOS_ALVO.find((p) => p.id === state.publicoSelecionadoId);

  if (pubObj) {
    const isNatureza = ehPerfilNatureza(pubObj.id);
    statusEl.innerHTML = `
      <div>
        <strong>${pubObj.icone} Destinatário selecionado: ${pubObj.nome}</strong>
        <p style="margin:4px 0 0;">${pubObj.explicacaoSimples}</p>
        ${
          isNatureza
            ? `<div style="margin:8px 0 6px; padding:9px 12px; background:#fff7ed; border:1.5px solid #ea580c; border-left:5px solid #dc2626; border-radius:8px; font-size:0.84rem; color:#7c2d12;">
                <strong>🛡️ Segurança imediata ao presenciar um problema ambiental:</strong> jamais confronte infratores, veículos ou máquinas. Registre fotos/vídeos à distância segura (preservando data/hora/GPS), ligue <strong>190/193</strong> em flagrante ou incêndio, ou use denúncia <strong>100% anônima</strong> (Fala.BR / IBAMA 0800 061 8080). No Passo 3.1, você poderá marcar separadamente o <strong>local onde o evento ocorreu</strong> mesmo se estiver em outra cidade.
              </div>`
            : (() => {
                const redePub = REDE_PROTECAO_POR_PUBLICO[pubObj.id];
                if (!redePub) return '';
                const eqs = redePub.equipamentos
                  .map((id) => REDE_PROTECAO_SOCIAL_INFO.equipamentos.find((e) => e.id === id))
                  .filter(Boolean);
                return `
                  <div style="margin:8px 0 6px; padding:10px 12px; background:var(--bg-surface); border:1px solid var(--border-color); border-left:4px solid #7c3aed; border-radius:8px; font-size:0.84rem;">
                    <strong>🤝 Rede de Proteção Social para este perfil (${eqs.map((e) => `${e.icone} ${e.sigla}`).join(' • ')}):</strong>
                    <p style="margin:4px 0 6px;">${redePub.orientacao}</p>
                    <div style="display:flex; flex-wrap:wrap; gap:6px;">
                      ${eqs
                        .map(
                          (e) =>
                            `<a href="${e.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">📍 ${e.urlLabel} →</a>`
                        )
                        .join('')}
                    </div>
                  </div>
                  ${
                    pubObj.id === 'povos_indigenas'
                      ? `
                        <details class="clean-accordion" open style="margin:8px 0 6px;">
                          <summary>
                            <span><strong>${FUNAI_SEDES_CONTATOS_INFO.titulo}</strong></span>
                            <span class="accordion-hint">Ver sedes e contatos</span>
                          </summary>
                          <div class="cadunico-box" style="margin-top:8px;">
                            <p style="margin:0 0 8px; font-size:0.85rem;">${FUNAI_SEDES_CONTATOS_INFO.resumo}</p>
                            <div style="margin:0 0 10px; padding:9px 11px; background:var(--color-dpe-bg); border-left:4px solid var(--color-dpe); border-radius:8px; font-size:0.84rem;">
                              <strong>🏛️ ${FUNAI_SEDES_CONTATOS_INFO.sedeNacional.nome}</strong><br />
                              📍 <strong>Endereço:</strong> ${FUNAI_SEDES_CONTATOS_INFO.sedeNacional.endereco}<br />
                              📞 <strong>Telefone:</strong> <a href="tel:6132476000">${FUNAI_SEDES_CONTATOS_INFO.sedeNacional.telefone}</a> &nbsp;|&nbsp;
                              ✉️ <strong>Ouvidoria:</strong> ${FUNAI_SEDES_CONTATOS_INFO.sedeNacional.email}
                              <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">
                                <a href="${FUNAI_SEDES_CONTATOS_INFO.sedeNacional.urlRegionais}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-primary btn-sm">
                                  🗺️ Lista Completa das 39 Coordenações Regionais (FUNAI) →
                                </a>
                                <a href="${FUNAI_SEDES_CONTATOS_INFO.sedeNacional.urlPortal}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
                                  🌐 Portal Oficial FUNAI →
                                </a>
                                <a href="${FUNAI_SEDES_CONTATOS_INFO.sedeNacional.urlFalaBr}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
                                  🔒 Denúncia / Ouvidoria Anônima (Fala.BR) →
                                </a>
                              </div>
                            </div>
                            <div class="victim-rights-grid" style="margin-bottom:8px;">
                              ${FUNAI_SEDES_CONTATOS_INFO.regionaisPorMacrorregiao
                                .map(
                                  (r) => `
                                <article class="victim-right-item">
                                  <strong>${r.regiao}</strong>
                                  <span>${r.unidades}</span>
                                </article>
                              `
                                )
                                .join('')}
                            </div>
                            <p style="margin:0; font-size:0.81rem; color:var(--text-secondary);">
                              🛡️ ${FUNAI_SEDES_CONTATOS_INFO.canaisApoioIndigena}
                            </p>
                          </div>
                        </details>
                      `
                      : ''
                  }
                `;
              })()
        }
        <p style="margin:6px 0 0; font-weight:700;">
          ${
            buscouEmTodosPerfis
              ? `🔎 Não encontramos "${escaparHtml(state.termoBuscaProcesso.trim())}" apenas no perfil ${pubObj.nome}, mas encontramos ${filtrados.length} ação(ões) correspondente(s) em outros perfis abaixo:`
              : `Encontramos ${filtrados.length} tipo(s) de ação para este perfil. Selecione o caso desejado para avançar para Localização (3.1), Canais Digitais (3.2), Documentos (4) e Resultado Final WhatsApp/PDF (5):`
          }
        </p>
        ${
          isNatureza
            ? (() => {
                const subOpcoes = SUBDIVISOES_NATUREZA_ETAPA2[pubObj.id] || [];
                const subAtiva = subOpcoes.find((s) => s.id === state.subdivisaoNaturezaId) || null;
                return `
                  <div style="margin:10px 0 8px; padding:12px 14px; background:var(--bg-surface); border:1.5px solid var(--color-dpe); border-radius:10px;">
                    <strong style="display:block; margin-bottom:6px; font-size:0.92rem; color:var(--color-dpe-text);">
                      ${
                        pubObj.id === 'natureza_sujeito_direitos'
                          ? '🌎 Escolha o elemento da Natureza (ordem alfabética):'
                          : '🚨 Escolha o grupo de Vetor de Degradação / Problema Ambiental:'
                      }
                    </strong>
                    <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                      <button
                        type="button"
                        class="btn-sm ${!subAtiva ? 'btn-primary' : 'btn-secondary'}"
                        data-subdiv-nat=""
                      >
                        🌿 Ver todos (${subOpcoes.length})
                      </button>
                      ${subOpcoes
                        .map(
                          (sub) => `
                        <button
                          type="button"
                          class="btn-sm ${subAtiva && subAtiva.id === sub.id ? 'btn-primary' : 'btn-secondary'}"
                          data-subdiv-nat="${sub.id}"
                        >
                          ${sub.icone} ${sub.titulo}
                        </button>
                      `
                        )
                        .join('')}
                    </div>
                    ${
                      subAtiva
                        ? `<div style="padding:9px 12px; background:var(--color-dpe-bg); border-left:4px solid var(--color-dpe); border-radius:8px; font-size:0.84rem; line-height:1.45;">
                            <strong>${subAtiva.icone} ${subAtiva.titulo}:</strong> ${subAtiva.resumo}<br />
                            <span style="display:inline-block; margin-top:4px;"><strong>⚖️ Responsabilidade (Município / Estado / Federal):</strong> ${subAtiva.competencia}</span>
                          </div>`
                        : `<p style="margin:0; font-size:0.82rem; color:var(--text-secondary);">Clique em uma das opções acima para destacar primeiro as ações mais diretamente ligadas a ela — todos os demais resultados da Natureza continuam visíveis logo abaixo.</p>`
                    }
                  </div>
                  ${
                    MATRIZ_COMPETENCIA_AMBIENTAL.exemploPraticoEstado
                      ? `<details class="clean-accordion" style="margin-top:8px;">
                          <summary>
                            <span>⚖️ <strong>Quem recebe a denúncia? Município, Estado ou Governo Federal</strong> (ex.: o que o SISEMA-MG aceita e o que NÃO aceita)</span>
                            <span class="accordion-hint">Ver divisão prática</span>
                          </summary>
                          <div class="cadunico-box" style="font-size:0.84rem; line-height:1.45;">
                            <p style="margin:0 0 6px;">✅ ${MATRIZ_COMPETENCIA_AMBIENTAL.exemploPraticoEstado.aceitaEstado}</p>
                            <p style="margin:0; padding:8px 10px; background:#fffbeb; border-left:4px solid #d97706; border-radius:6px; color:#78350f;">🚫 ${MATRIZ_COMPETENCIA_AMBIENTAL.exemploPraticoEstado.naoAceitaEstado}</p>
                          </div>
                        </details>`
                      : ''
                  }
                  ${(() => {
                    const itensTutela =
                      subAtiva && pubObj.id === 'natureza_sujeito_direitos'
                        ? TUTELA_JURIDICA_SUJEITOS_NATUREZA.itens.filter((it) =>
                            it.subdivisoesNatureza.includes(subAtiva.id)
                          )
                        : TUTELA_JURIDICA_SUJEITOS_NATUREZA.itens;
                    return `
                      <details class="clean-accordion" ${subAtiva && pubObj.id === 'natureza_sujeito_direitos' ? 'open' : ''} style="margin-top:8px;">
                        <summary>
                          <span>⚖️ <strong>Instrumentos Jurídicos e Processuais de Tutela</strong>${
                            subAtiva && pubObj.id === 'natureza_sujeito_direitos'
                              ? ` — ${subAtiva.icone} ${subAtiva.titulo} (${itensTutela.length})`
                              : ` (${itensTutela.length} Sujeitos de Direito da Natureza)`
                          }</span>
                          <span class="accordion-hint">Ver leis e precedentes</span>
                        </summary>
                        <div class="cadunico-box">
                          <p style="margin:0 0 8px; font-size:0.84rem; color:var(--text-secondary);">${TUTELA_JURIDICA_SUJEITOS_NATUREZA.resumo}</p>
                          <div class="victim-rights-grid">
                            ${itensTutela
                              .map(
                                (it) => `
                              <article class="victim-right-item">
                                <strong>${it.icone} ${it.sujeito}</strong>
                                <span><strong>Principais vetores:</strong> ${it.vetores}</span>
                                <span class="victim-right-law">⚖️ <strong>Tutela jurídica:</strong> ${it.instrumentos}</span>
                              </article>
                            `
                              )
                              .join('')}
                          </div>
                        </div>
                      </details>
                    `;
                  })()}
                  <details class="clean-accordion" style="margin-top:8px;">
                    <summary>
                      <span>${DEFENSORIAS_ATUACAO_AMBIENTAL.titulo}</span>
                      <span class="accordion-hint">Ver núcleos ambientais da DPE e DPU</span>
                    </summary>
                    <div class="cadunico-box">
                      <p style="margin:0 0 8px; font-size:0.86rem;">${DEFENSORIAS_ATUACAO_AMBIENTAL.resumo}</p>
                      <div class="victim-rights-grid">
                        ${DEFENSORIAS_ATUACAO_AMBIENTAL.nucleos
                          .map(
                            (n) => `
                          <div class="victim-right-item">
                            <strong>🏛️ ${n.esfera} — ${n.nome}</strong>
                            <span>${n.atuacao}</span>
                            <span class="victim-right-law">📞 ${n.acesso}</span>
                          </div>
                        `
                          )
                          .join('')}
                      </div>
                    </div>
                  </details>
                `;
              })()
            : ''
        }
      </div>
    `;

    statusEl.querySelectorAll('[data-subdiv-nat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-subdiv-nat') || '';
        state.subdivisaoNaturezaId = state.subdivisaoNaturezaId === val ? '' : val;
        renderizarProcessos();
      });
    });
  } else {
    statusEl.innerHTML = 'Selecione primeiro um público-alvo na Etapa 1.';
  }

  if (filtrados.length === 0) {
    container.innerHTML = `
      <div class="processo-card">
        <p><strong>Nenhum tipo de ação encontrado com esse filtro de palavra-chave ou esfera.</strong></p>
        <button type="button" id="btn-reset-filtros-proc" class="btn-secondary btn-sm">
          Limpar filtro de palavra-chave
        </button>
      </div>
    `;
    document.getElementById('btn-reset-filtros-proc')?.addEventListener('click', () => {
      state.esferaFiltro = 'TODAS';
      state.termoBuscaProcesso = '';
      document.getElementById('input-busca-processo').value = '';
      document.getElementById('select-filtro-esfera').value = 'TODAS';
      renderizarProcessos();
    });
    return;
  }

  const renderizarCardProcesso = (proc, idx, isGrupoDireto = true) => {
    const esferaInfo = ESFERAS_INFO[proc.esfera] || ESFERAS_INFO.DPE;
    const selecionado = proc.id === state.processoSelecionadoId;
    const isMaisPrioritario = isGrupoDireto && idx === 0 && Boolean(state.publicoSelecionadoId) && !state.termoBuscaProcesso.trim();
    const compFed = COMPETENCIA_FEDERATIVA_POR_ACAO_AMBIENTAL[proc.id];

    const publicosNomes = proc.publicos
      .map((pid) => {
        const p = PUBLICOS_ALVO.find((item) => item.id === pid);
        return p ? `${p.icone} ${p.nome}` : '';
      })
      .filter(Boolean);

    return `
      <article class="processo-card ${selecionado ? 'selected' : ''}" data-processo-card="${proc.id}">
        <div class="processo-header">
          <div class="processo-badges">
            ${isMaisPrioritario ? '<span class="badge badge-dpe">⭐ Mais Prioritário para este Perfil</span>' : ''}
            <span class="badge ${esferaInfo.badgeClass}" title="${esferaInfo.nome}">
              🏛️ Indicado: ${esferaInfo.sigla} (${proc.esfera === 'DPU' ? 'Justiça Federal' : proc.esfera === 'DPE' ? 'Justiça Estadual/DF' : 'Estadual ou Federal'})
            </span>
            ${
              compFed
                ? compFed.esferas.map((esf) => `<span class="badge badge-dpe" style="background:#0f766e; color:#fff;">${esf}</span>`).join('')
                : ''
            }
            <span class="badge badge-neutral">📂 Área: ${proc.area}</span>
            ${proc.urgente ? '<span class="badge badge-urgente">⚡ Aceita Pedido Liminar de Urgência</span>' : ''}
          </div>

          <button
            type="button"
            class="btn-listen-inline"
            data-tts-processo="${proc.id}"
            aria-label="Ouvir explicação da ação ${proc.titulo}"
          >
            🔊 Ouvir
          </button>
        </div>

        <h3 class="processo-title">${proc.titulo}</h3>
        <p class="processo-legal-term">Nome técnico da ação: ${proc.termoJuridico}</p>

        <div class="processo-body">
          <p><strong>Quando procurar orientação/denúncia:</strong> ${proc.quandoProcurar}</p>
          <p><strong>Como os órgãos atuam:</strong> ${proc.comoFunciona}</p>
          ${
            compFed
              ? `<div style="margin:6px 0; padding:8px 10px; background:var(--color-dpu-bg); border-left:4px solid var(--color-dpu); border-radius:6px; font-size:0.84rem;">
                  <strong>⚖️ Responsabilidade (Município / Estado / Federal):</strong> ${compFed.detalhe}
                </div>`
              : ''
          }
          ${
            ORGAOS_POR_ACAO_AMBIENTAL[proc.id]
              ? `<div class="env-organs-tag"><strong>🎯 Órgãos indicados:</strong> ${ORGAOS_POR_ACAO_AMBIENTAL[proc.id]}</div>`
              : ''
          }
          ${BASE_LEGAL_POR_PROCESSO[proc.id]
        ? `<div class="legal-basis-tag">
                  <div><strong>⚖️ Base Legal:</strong> ${BASE_LEGAL_POR_PROCESSO[proc.id].leis}</div>
                  ${BASE_LEGAL_POR_PROCESSO[proc.id].prazoLimite
          ? `<div style="margin-top:4px;"><strong>⏳ Prazo-Limite:</strong> ${BASE_LEGAL_POR_PROCESSO[proc.id].prazoLimite}</div>`
          : ''
        }
                </div>`
        : ''
      }
        </div>

        <div class="unidade-servicos" aria-label="Públicos beneficiados nesta ação">
          ${publicosNomes.map((nome) => `<span class="servico-tag">${nome}</span>`).join('')}
        </div>

        <div class="processo-actions">
          <span style="font-size:0.82rem; color:var(--text-muted);">
            Critério: ${esferaInfo.criterioRenda} • 📋 Lista de documentos disponível no Passo 4
          </span>
          <button
            type="button"
            class="btn-primary btn-sm"
            data-selecionar-processo="${proc.id}"
          >
            ${selecionado ? '✅ Ação selecionada • Ver Mapa (Passo 3.1) e Documentos (Passo 4) →' : '🗺️ Selecionar ação e avançar para 3.1 Localização →'}
          </button>
        </div>
      </article>
    `;
  };

  if (pubObj && ehPerfilNatureza(pubObj.id)) {
    const subOpcoes = SUBDIVISOES_NATUREZA_ETAPA2[pubObj.id] || [];
    const subAtiva = subOpcoes.find((s) => s.id === state.subdivisaoNaturezaId) || null;
    const idsDiretos = subAtiva
      ? subAtiva.processosDiretos
      : (PRIORIDADE_ACOES_POR_PUBLICO[pubObj.id] || []).slice(0, 4);

    const grupoDireto = filtrados
      .filter((p) => idsDiretos.includes(p.id))
      .sort((a, b) => idsDiretos.indexOf(a.id) - idsDiretos.indexOf(b.id));
    const grupoMenorCorrelacao = filtrados.filter((p) => !idsDiretos.includes(p.id));

    container.innerHTML = `
      <div style="grid-column:1 / -1; margin:4px 0 2px;">
        <h3 style="margin:0 0 4px; font-size:1.02rem; color:var(--color-dpe-text);">
          🎯 Mais diretamente ligados à sua escolha (${grupoDireto.length})
        </h3>
        <p style="margin:0; font-size:0.83rem; color:var(--text-secondary);">
          ${subAtiva ? `Resultados prioritários para <strong>${subAtiva.icone} ${subAtiva.titulo}</strong>:` : `Resultados mais diretamente ligados a <strong>${pubObj.nome}</strong>:`}
        </p>
      </div>
      ${grupoDireto.map((proc, idx) => renderizarCardProcesso(proc, idx, true)).join('')}
      ${
        grupoMenorCorrelacao.length > 0
          ? `
            <div style="grid-column:1 / -1; margin:16px 0 2px; padding-top:12px; border-top:2px dashed var(--border-color);">
              <h3 style="margin:0 0 4px; font-size:0.98rem; color:var(--text-secondary);">
                🌿 Outros resultados relacionados à Natureza — menor correlação direta (${grupoMenorCorrelacao.length})
              </h3>
              <p style="margin:0; font-size:0.82rem; color:var(--text-secondary);">
                Todas as demais ações ambientais disponíveis (incluindo temas complementares de ambos os perfis de Natureza):
              </p>
            </div>
            ${grupoMenorCorrelacao.map((proc, idx) => renderizarCardProcesso(proc, idx, false)).join('')}
          `
          : ''
      }
    `;
  } else {
    container.innerHTML = filtrados
      .map((proc, idx) => renderizarCardProcesso(proc, idx, true))
      .join('');
  }

  // Eventos de áudio (TTS)
  container.querySelectorAll('[data-tts-processo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-tts-processo');
      const proc = TIPOS_PROCESSOS.find((p) => p.id === id);
      if (!proc) return;
      const esferaInfo = ESFERAS_INFO[proc.esfera] || ESFERAS_INFO.DPE;
      const texto = `${proc.titulo}. Defensoria indicada: ${esferaInfo.nome}. Quando procurar: ${proc.quandoProcurar}. Como a Defensoria age: ${proc.comoFunciona}. Selecione esta ação para localizar o órgão no Passo 3.1, separar os documentos no Passo 4 e ver o resultado final para WhatsApp ou PDF no Passo 5.`;
      lerTextoEmVozAlta(texto);
    });
  });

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
  state.activeStep = 3;

  // Mostra automaticamente no mapa TODOS os órgãos jurídicos e ambientais indicados para a ação escolhida
  state.esferaFiltro = 'RECOMENDADOS';
  const selectEsfera = document.getElementById('select-filtro-esfera');
  if (selectEsfera) {
    selectEsfera.value = proc.esfera === 'DPE' || proc.esfera === 'DPU' ? proc.esfera : 'TODAS';
  }

  const esferaInfo = ESFERAS_INFO[proc.esfera] || ESFERAS_INFO.DPE;

  if (state.autoTts) {
    lerTextoEmVozAlta(
      `Ação selecionada: ${proc.titulo}. Agora informe sua localização para encontrarmos a ${esferaInfo.nome} mais próxima.`
    );
  }

  fsm.transicionar('LOCALIZACAO', state);
  aplicarModoEProgresso(true);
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
  const { total, prontos } = obterProgressoChecklist(proc);
  const unidadeSel = state.unidadeDestacadaId ? obterUnidadeParaResumo(state.unidadeDestacadaId) : null;
  const isCasoAmbiental =
    ehPerfilNatureza(state.publicoSelecionadoId) ||
    Boolean(ORGAOS_POR_ACAO_AMBIENTAL[proc.id]);
  renderizarPainelOcorrenciaAmbiental(isCasoAmbiental);
  banner.hidden = false;
  banner.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:12px;">
      <div style="flex:1; min-width:260px;">
        <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
          <span class="badge ${esferaInfo.badgeClass}">🏛️ Órgão Indicado: ${esferaInfo.sigla}</span>
          <span class="checklist-progress-pill">☑️ Passo 4: ${prontos} de ${total} documentos marcados</span>
        </div>
        <strong style="display:block; margin-top:6px; font-size:1.05rem;">Ação selecionada: ${proc.titulo}</strong>
        ${
          ORGAOS_POR_ACAO_AMBIENTAL[proc.id]
            ? `<p style="margin:4px 0 0; font-size:0.84rem; color:var(--color-dpe-text);">
                🎯 <strong>Órgãos indicados no mapa para esta ação:</strong> ${ORGAOS_POR_ACAO_AMBIENTAL[proc.id]}
              </p>`
            : ''
        }
        <p style="margin:4px 0 0; font-size:0.88rem;">
          Busque sua cidade, CEP ou GPS abaixo e clique em <strong>"✅ Selecionar esta Unidade para as Próximas Etapas"</strong> no cartão desejado para levá-la automaticamente aos <strong>Passos 3.2 (Canais Digitais)</strong> e <strong>4 (Documentos + WhatsApp/PDF)</strong>.
        </p>
        ${
          unidadeSel
            ? `<div class="selected-unit-banner-pill" role="status">
                ✅ <span>Unidade selecionada para Etapas 3.2, 4 e 5: <strong>${unidadeSel.nome}</strong> (${unidadeSel.cidade}/${unidadeSel.uf})</span>
              </div>`
            : ''
        }
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:8px;">
        <button type="button" id="btn-ir-passo4-banner" class="btn-secondary btn-sm">
          📡 Ir para 3.2 Canais Digitais →
        </button>
        <button type="button" id="btn-ir-obs-passo32-banner" class="btn-secondary btn-sm" title="Ver observatórios relacionados a este tema na etapa 3.2">
          🔭 Ver Observatórios (3.2)
        </button>
        <button type="button" id="btn-ir-passo5-banner" class="btn-primary btn-sm">
          📋 Ir para 4. Documentos + WhatsApp →
        </button>
        <button type="button" id="btn-mostrar-recomendados-acao" class="btn-secondary btn-sm" title="Exibir no mapa todos os órgãos jurídicos e ambientais indicados para esta ação">
          🎯 Órgãos Indicados para esta Ação
        </button>
        ${
          isCasoAmbiental
            ? `<button type="button" id="btn-mostrar-so-amb" class="btn-secondary btn-sm" title="Ver IBAMA, ICMBio e Órgãos Ambientais Estaduais (OEMAs) no mapa">
                🌳 Só Órgãos Ambientais
              </button>`
            : ''
        }
        <button type="button" id="btn-mostrar-so-mp" class="btn-secondary btn-sm" title="Ver Ministérios Públicos Estaduais, MPF e MPT">
          🏛️ Só Ministério Público
        </button>
        <button type="button" id="btn-alternar-todas-esferas" class="btn-secondary btn-sm">
          ${isCasoAmbiental ? 'Mostrar Todos (DPE + DPU + MP + Ambiental)' : 'Mostrar Todos (DPE + DPU + MP)'}
        </button>
      </div>
    </div>
  `;

  document.getElementById('btn-ir-passo4-banner')?.addEventListener('click', () => {
    irParaPasso(4);
  });

  document.getElementById('btn-ir-obs-passo32-banner')?.addEventListener('click', () => {
    state.mostrarObservatoriosPasso32 = true;
    irParaPasso(4);
    setTimeout(() => {
      document.getElementById('bloco-observatorios-separados')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  });

  document.getElementById('btn-ir-passo5-banner')?.addEventListener('click', () => {
    irParaPasso(5);
  });

  document.getElementById('btn-mostrar-recomendados-acao')?.addEventListener('click', () => {
    state.esferaFiltro = 'RECOMENDADOS';
    renderizarUnidadesEMapa(true);
    renderizarPasso5Documentos();
  });

  document.getElementById('btn-mostrar-so-amb')?.addEventListener('click', () => {
    state.esferaFiltro = 'AMBIENTAL';
    renderizarUnidadesEMapa(true);
    renderizarPasso5Documentos();
  });

  document.getElementById('btn-mostrar-so-mp')?.addEventListener('click', () => {
    state.esferaFiltro = 'MP';
    renderizarUnidadesEMapa(true);
    renderizarPasso5Documentos();
  });

  document.getElementById('btn-alternar-todas-esferas')?.addEventListener('click', () => {
    state.esferaFiltro = 'TODAS';
    const selectEsfera = document.getElementById('select-filtro-esfera');
    if (selectEsfera) selectEsfera.value = 'TODAS';
    renderizarUnidadesEMapa(false);
    renderizarPasso5Documentos();
  });
}

function renderizarPainelOcorrenciaAmbiental(exibir) {
  const box = document.getElementById('box-local-ocorrencia-ambiental');
  const cardResp = document.getElementById('card-responsavel-ocorrencia-amb');
  const btnLimpar = document.getElementById('btn-limpar-ocorrencia-amb');
  if (!box) return;

  box.hidden = !exibir;
  if (!exibir) return;

  const oc = state.ocorrenciaAmbiental;
  if (btnLimpar) btnLimpar.hidden = !oc;

  if (!cardResp) return;
  if (!oc || !oc.uf) {
    cardResp.hidden = true;
    cardResp.innerHTML = '';
    return;
  }

  const oema = ORGAOS_AMBIENTAIS_POR_UF[oc.uf];
  const denunciaDireta = DENUNCIA_AMBIENTAL_DIRETA_POR_UF[oc.uf];
  const mpUf = MINISTERIOS_PUBLICOS_POR_UF[oc.uf];
  const infoUf = DEFENSORIAS_POR_UF[oc.uf];
  const localTexto = `${oc.cidade ? oc.cidade + ' / ' : ''}${oc.uf}${oc.mesmoLocal ? ' (mesmo local onde você está)' : ' (local diferente de onde você está)'}`;

  cardResp.hidden = false;
  cardResp.innerHTML = `
    <h4 style="color:#9a3412; margin:0 0 6px;">⚖️ Quem tem o dever de fiscalizar e responder em ${localTexto}:</h4>
    <p style="margin:0 0 8px; font-size:0.86rem;">
      Com base no <strong>local onde o evento ambiental ocorreu</strong> (LC nº 140/2011 e foro do local do dano), acione os órgãos competentes deste Estado${oc.mesmoLocal ? '' : ' — mesmo que você esteja em outra cidade'}:
    </p>
    <div class="uf-remote-links">
      ${
        denunciaDireta
          ? `<a href="${denunciaDireta.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-primary btn-sm">🌳 Denúncia Ambiental Direta (${oc.uf} — ${denunciaDireta.sistema}) →</a>`
          : ''
      }
      ${
        oema
          ? `<a href="${oema.site}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">🌿 Órgão Ambiental Estadual: ${oema.sigla} (${oema.telefone})</a>`
          : ''
      }
      ${
        mpUf
          ? `<a href="${mpUf.meioAmbiente?.url || mpUf.ouvidoriaUrl}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">🏛️ ${mpUf.sigla} — Meio Ambiente (${mpUf.telefone})</a>`
          : ''
      }
      <a href="https://www.gov.br/pt-br/servicos/apresentar-denuncia-ambiental" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">🇧🇷 IBAMA Federal (0800 061 8080)</a>
      <a href="https://aplicativos.pgr.mpf.mp.br/ouvidoria" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">⚖️ MPF Ouvidoria (Federal)</a>
    </div>
    ${
      infoUf
        ? `<p style="margin:8px 0 0; font-size:0.8rem; color:var(--text-secondary);">💡 Os canais digitais do Passo 3.2 e o resultado final PDF/WhatsApp do Passo 5 já foram vinculados automaticamente à UF da ocorrência (<strong>${oc.uf}</strong>).</p>`
        : ''
    }
  `;
}

function configurarOcorrenciaAmbiental() {
  const selectUfOc = document.getElementById('select-uf-ocorrencia');
  const inputCidadeOc = document.getElementById('input-cidade-ocorrencia');
  const datalistOc = document.getElementById('datalist-municipios-ocorrencia');
  const feedbackOc = document.getElementById('ocorrencia-feedback-msg');
  const formOc = document.getElementById('form-ocorrencia-ambiental');
  const btnMesmoLocal = document.getElementById('btn-ocorrencia-mesmo-local');
  const btnLimparOc = document.getElementById('btn-limpar-ocorrencia-amb');

  if (selectUfOc && selectUfOc.options.length <= 1) {
    Object.values(DEFENSORIAS_POR_UF)
      .sort((a, b) => a.estado.localeCompare(b.estado, 'pt-BR'))
      .forEach((info) => {
        const opt = document.createElement('option');
        opt.value = info.uf;
        opt.textContent = `${info.uf} — ${info.estado}`;
        selectUfOc.appendChild(opt);
      });
  }

  selectUfOc?.addEventListener('change', async () => {
    const uf = selectUfOc.value;
    if (!uf || !datalistOc) return;
    try {
      const lista = await carregarMunicipiosIBGE(uf);
      datalistOc.innerHTML = lista.map((m) => `<option value="${m.nome}"></option>`).join('');
    } catch {
      // ignora em modo offline
    }
  });

  btnMesmoLocal?.addEventListener('click', () => {
    if (!state.ufSelecionada && !state.posicaoReferencia) {
      definirFeedbackCampo(
        inputCidadeOc,
        feedbackOc,
        'invalid',
        '⚠️ Informe primeiro sua localização (GPS, CEP ou Cidade) no quadro acima, ou selecione o Estado da ocorrência abaixo.'
      );
      return;
    }
    const uf = state.ufSelecionada || '';
    const cidade = state.cidadeSelecionada || '';
    const lat = state.posicaoReferencia?.lat ?? null;
    const lng = state.posicaoReferencia?.lng ?? null;

    state.ocorrenciaAmbiental = { uf, cidade, lat, lng, mesmoLocal: true };
    if (selectUfOc && uf) selectUfOc.value = uf;
    if (inputCidadeOc && cidade) inputCidadeOc.value = cidade;

    if (lat != null && lng != null) {
      gerenciadorMapa?.definirLocalOcorrenciaAmbiental(
        lat,
        lng,
        `${cidade ? cidade + '/' : ''}${uf || 'Local atual'} (mesmo local onde você está)`
      );
    }
    definirFeedbackCampo(
      inputCidadeOc,
      feedbackOc,
      'valid',
      `✓ Local do evento ambiental definido como o mesmo onde você está (${cidade ? cidade + '/' : ''}${uf}).`
    );
    renderizarPainelOcorrenciaAmbiental(true);
    renderizarObservatoriosEDenuncias();
    renderizarPasso5Documentos();
  });

  btnLimparOc?.addEventListener('click', () => {
    state.ocorrenciaAmbiental = null;
    if (selectUfOc) selectUfOc.value = '';
    if (inputCidadeOc) inputCidadeOc.value = '';
    definirFeedbackCampo(inputCidadeOc, feedbackOc, 'neutral', '');
    gerenciadorMapa?.limparLocalOcorrenciaAmbiental();
    renderizarPainelOcorrenciaAmbiental(true);
    renderizarObservatoriosEDenuncias();
    renderizarPasso5Documentos();
  });

  formOc?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const uf = (selectUfOc?.value || '').trim();
    const cidade = (inputCidadeOc?.value || '').trim();
    if (!uf) {
      definirFeedbackCampo(
        selectUfOc,
        feedbackOc,
        'invalid',
        '⚠️ Selecione o Estado (UF) onde o problema ambiental ocorreu.'
      );
      selectUfOc?.focus();
      return;
    }

    definirFeedbackCampo(
      inputCidadeOc,
      feedbackOc,
      'valid',
      `⏳ Marcando o local da ocorrência (${cidade ? cidade + '/' : ''}${uf}) no mapa e identificando os órgãos responsáveis...`
    );

    let lat = null;
    let lng = null;
    if (cidade.length >= 3) {
      try {
        const { coordCidade } = await buscarCoordenadasEDefensoriasCidade(cidade, uf);
        if (coordCidade) {
          lat = coordCidade.lat;
          lng = coordCidade.lng;
        }
      } catch {
        // fallback para capital da UF
      }
    }
    if (lat == null || lng == null) {
      const refUf = UNIDADES_AMBIENTAIS_BRASIL.find((u) => u.uf === uf) || UNIDADES_DEFENSORIA.find((u) => u.uf === uf);
      if (refUf) {
        lat = refUf.lat;
        lng = refUf.lng;
      }
    }

    const mesmoLocal = Boolean(
      state.ufSelecionada === uf &&
      (!cidade || cidade.toLowerCase() === (state.cidadeSelecionada || '').toLowerCase())
    );

    state.ocorrenciaAmbiental = { uf, cidade, lat, lng, mesmoLocal };
    if (lat != null && lng != null) {
      gerenciadorMapa?.definirLocalOcorrenciaAmbiental(
        lat,
        lng,
        `${cidade ? cidade + ' / ' : ''}${uf}`
      );
    }

    definirFeedbackCampo(
      inputCidadeOc,
      feedbackOc,
      'valid',
      `✓ Local da ocorrência marcado no mapa: ${cidade ? cidade + '/' : ''}${uf}. Órgãos responsáveis atualizados abaixo!`
    );
    renderizarPainelOcorrenciaAmbiental(true);
    renderizarObservatoriosEDenuncias();
    renderizarPasso5Documentos();
  });
}

/* ==========================================================================
   7. Etapa 3: "3. Aonde resolver isto?" — GPS, CEP (com validação inline) e Cidade
   ========================================================================== */
function definirFeedbackCampo(inputEl, feedbackEl, tipo, mensagem) {
  if (inputEl) {
    inputEl.classList.remove('input-valid', 'input-invalid');
    if (tipo === 'valid') inputEl.classList.add('input-valid');
    if (tipo === 'invalid') inputEl.classList.add('input-invalid');
  }
  if (feedbackEl) {
    feedbackEl.classList.remove('feedback-success', 'feedback-error');
    if (tipo === 'valid') feedbackEl.classList.add('feedback-success');
    if (tipo === 'invalid') feedbackEl.classList.add('feedback-error');
    feedbackEl.textContent = mensagem || '';
  }
}

function configurarValidacaoInlineCEP() {
  const inputCep = document.getElementById('input-cep');
  const feedbackCep = document.getElementById('cep-feedback-msg');
  const formCep = document.getElementById('form-busca-cep');

  if (!inputCep || !formCep) return;

  inputCep.addEventListener('input', (e) => {
    const digitos = e.target.value.replace(/\D/g, '').slice(0, 8);
    if (digitos.length > 5) {
      e.target.value = `${digitos.slice(0, 5)}-${digitos.slice(5)}`;
    } else {
      e.target.value = digitos;
    }

    if (digitos.length === 0) {
      definirFeedbackCampo(inputCep, feedbackCep, 'neutral', '');
    } else if (digitos.length < 8) {
      definirFeedbackCampo(
        inputCep,
        feedbackCep,
        'invalid',
        `Digite os 8 números do CEP (faltam ${8 - digitos.length} dígito(s)).`
      );
    } else {
      definirFeedbackCampo(
        inputCep,
        feedbackCep,
        'valid',
        '✓ Formato de CEP válido. Clique em "Localizar por CEP".'
      );
    }
  });

  formCep.addEventListener('submit', async (e) => {
    e.preventDefault();
    const digitos = inputCep.value.replace(/\D/g, '');
    if (digitos.length !== 8) {
      definirFeedbackCampo(
        inputCep,
        feedbackCep,
        'invalid',
        '⚠️ Por favor, informe um CEP completo com 8 números (ex.: 01014-000).'
      );
      inputCep.focus();
      return;
    }

    const btnCep = document.getElementById('btn-buscar-cep');
    if (btnCep) btnCep.disabled = true;
    definirFeedbackCampo(
      inputCep,
      feedbackCep,
      'valid',
      '⏳ Consultando CEP com privacidade e calculando a Defensoria mais próxima...'
    );

    try {
      const resultado = await buscarLocalizacaoPorCEP(digitos);
      state.cepDigitado = resultado.cepFormatado;
      state.ufSelecionada = resultado.uf;
      state.cidadeSelecionada = resultado.cidade;
      state.unidadeDestacadaId = null;

      const selectUf = document.getElementById('select-uf');
      const inputCidade = document.getElementById('input-cidade');
      if (selectUf) selectUf.value = resultado.uf;
      if (inputCidade) inputCidade.value = resultado.cidade;

      if (resultado.unidadesDescobertasOSM?.length > 0) {
        const idsExistentes = new Set(state.unidadesExtrasOSM.map((u) => u.id));
        resultado.unidadesDescobertasOSM.forEach((nova) => {
          if (!idsExistentes.has(nova.id)) state.unidadesExtrasOSM.push(nova);
        });
      }

      if (resultado.coord) {
        const rotulo = `CEP ${resultado.cepFormatado} (${resultado.logradouro ? resultado.logradouro + ', ' : ''}${resultado.cidade}/${resultado.uf})`;
        state.posicaoReferencia = {
          lat: resultado.coord.lat,
          lng: resultado.coord.lng,
          rotulo
        };
        gerenciadorMapa?.definirPosicaoUsuario(resultado.coord.lat, resultado.coord.lng, rotulo);
      }

      definirFeedbackCampo(
        inputCep,
        feedbackCep,
        'valid',
        `✅ CEP localizado: ${resultado.logradouro ? resultado.logradouro + ' - ' : ''}${resultado.cidade}/${resultado.uf}. Unidades ordenadas por proximidade!`
      );

      renderizarCardOrientacaoEstadual();
      renderizarUnidadesEMapa(true);
      renderizarObservatoriosEDenuncias();
      renderizarPasso5Documentos();
      atualizarResumosDos4Botoes();
    } catch (err) {
      definirFeedbackCampo(inputCep, feedbackCep, 'invalid', `⚠️ ${err.message}`);
    } finally {
      if (btnCep) btnCep.disabled = false;
    }
  });
}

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
  state.cepDigitado = '';
  state.posicaoReferencia = null;
  state.unidadeDestacadaId = null;
  const inputCidade = document.getElementById('input-cidade');
  const datalist = document.getElementById('datalist-municipios-ibge');
  const feedbackCidade = document.getElementById('cidade-feedback-msg');
  if (inputCidade) inputCidade.value = '';
  definirFeedbackCampo(
    inputCidade,
    feedbackCidade,
    'neutral',
    uf
      ? `Estado ${uf} selecionado. Agora digite ou escolha seu município ao lado para calcular a Regional mais próxima!`
      : ''
  );

  renderizarCardOrientacaoEstadual();
  renderizarUnidadesEMapa(true);
  renderizarObservatoriosEDenuncias();
  renderizarPasso5Documentos();
  atualizarResumosDos4Botoes();

  if (!uf) {
    if (datalist) datalist.innerHTML = '';
    return;
  }

  if (inputCidade) {
    inputCidade.placeholder = `Carregando municípios de ${uf} (IBGE)...`;
  }

  const municipios = await carregarMunicipiosIBGE(uf);
  if (datalist) {
    datalist.innerHTML = municipios.map((m) => `<option value="${m.nome}"></option>`).join('');
  }
  if (inputCidade) {
    inputCidade.placeholder = `Digite ou escolha um dos ${municipios.length} municípios de ${uf}...`;
  }
}

async function executarBuscaCidade(event) {
  if (event) event.preventDefault();

  const selectUf = document.getElementById('select-uf');
  const inputCidade = document.getElementById('input-cidade');
  const feedbackCidade = document.getElementById('cidade-feedback-msg');

  const uf = selectUf?.value || state.ufSelecionada;
  const cidade = inputCidade?.value.trim() || '';

  if (!uf && !cidade) {
    definirFeedbackCampo(
      inputCidade,
      feedbackCidade,
      'invalid',
      '⚠️ Selecione um Estado (UF) ou digite o nome de um município para localizar.'
    );
    selectUf?.focus();
    return;
  }

  if (cidade && cidade.length < 3) {
    definirFeedbackCampo(
      inputCidade,
      feedbackCidade,
      'invalid',
      '⚠️ Digite pelo menos 3 letras do nome do município.'
    );
    inputCidade?.focus();
    return;
  }

  state.ufSelecionada = uf;
  state.cidadeSelecionada = cidade;
  state.cepDigitado = '';
  state.unidadeDestacadaId = null;

  if (!cidade) {
    definirFeedbackCampo(
      selectUf,
      feedbackCidade,
      'valid',
      `✓ Exibindo unidades e canais oficiais do estado: ${uf}.`
    );
    renderizarCardOrientacaoEstadual();
    renderizarUnidadesEMapa(true);
    renderizarObservatoriosEDenuncias();
    atualizarResumosDos4Botoes();
    return;
  }

  definirFeedbackCampo(
    inputCidade,
    feedbackCidade,
    'valid',
    `⏳ Localizando "${cidade}${uf ? ' - ' + uf : ''}" e calculando a Defensoria mais próxima...`
  );

  const removerAcentos = (str) =>
    String(str || '')
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const cidadeNorm = removerAcentos(cidade);
  const temUnidadeFisicaLocal = UNIDADES_DEFENSORIA.some(
    (u) => (!uf || u.uf === uf) && removerAcentos(u.cidade) === cidadeNorm
  );
  const detailsSemSedePasso3 = document.getElementById('details-comarca-sem-sede-passo3');

  const { coordCidade, unidadesDescobertasOSM } = await buscarCoordenadasEDefensoriasCidade(
    cidade,
    uf
  );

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
      rotulo: `Município buscado: ${cidade}${uf ? ' / ' + uf : ''}`
    };
    gerenciadorMapa?.definirPosicaoUsuario(
      coordCidade.lat,
      coordCidade.lng,
      state.posicaoReferencia.rotulo
    );

    const ordenadas = obterUnidadesFiltradasEOrdenadas();
    const maisProxima = ordenadas[0];

    if (temUnidadeFisicaLocal || unidadesDescobertasOSM.length > 0) {
      definirFeedbackCampo(
        inputCidade,
        feedbackCidade,
        'valid',
        `✅ ${cidade}${uf ? '/' + uf : ''} possui atendimento próprio da Defensoria: ${maisProxima ? maisProxima.nome : ''}!`
      );
    } else if (maisProxima) {
      if (detailsSemSedePasso3) detailsSemSedePasso3.open = true;
      definirFeedbackCampo(
        inputCidade,
        feedbackCidade,
        'valid',
        `✅ ${cidade}${uf ? '/' + uf : ''} não tem prédio próprio, mas a Defensoria mais próxima fica na cidade de ${maisProxima.cidade}/${maisProxima.uf} (a ${formatarDistancia(maisProxima.distanciaKm)}): ${maisProxima.nome}!`
      );
    }
  } else {
    if (detailsSemSedePasso3) detailsSemSedePasso3.open = true;
    const isOffline = navigator.onLine === false;
    definirFeedbackCampo(
      inputCidade,
      feedbackCidade,
      'valid',
      isOffline
        ? `📡 Modo Offline: Exibindo os Polos Regionais do Interior e da Capital de ${uf || 'sua região'} disponíveis sem internet.`
        : `ℹ️ Não foi possível geocodificar "${cidade}". Verifique o nome do município ou consulte abaixo as Unidades Regionais do Interior de ${uf || 'seu estado'}.`
    );
  }

  renderizarCardOrientacaoEstadual();
  renderizarUnidadesEMapa(true);
  renderizarObservatoriosEDenuncias();
  renderizarPasso5Documentos();
  atualizarResumosDos4Botoes();
}

async function acionarGeolocalizacaoGPS() {
  const statusGps = document.getElementById('gps-status-msg');
  const btnGps = document.getElementById('btn-usar-gps');

  if (statusGps) statusGps.textContent = '⏳ Obtendo sua localização automática por GPS...';
  if (btnGps) btnGps.disabled = true;

  try {
    const pos = await obterGeolocalizacaoUsuario();
    state.posicaoReferencia = {
      lat: pos.lat,
      lng: pos.lng,
      rotulo: 'Sua localização atual (GPS)'
    };
    state.ufSelecionada = '';
    state.cepDigitado = '';
    state.unidadeDestacadaId = null;
    const selectUf = document.getElementById('select-uf');
    if (selectUf) selectUf.value = '';

    gerenciadorMapa?.definirPosicaoUsuario(pos.lat, pos.lng, 'Sua localização atual (GPS)');
    renderizarUnidadesEMapa(true);
    renderizarPasso5Documentos();

    if (statusGps) {
      statusGps.textContent = '✅ Localização GPS encontrada! Unidades ordenadas da mais próxima para a mais distante.';
    }
    anunciarAria('Localização GPS ativada. Unidades das Defensorias ordenadas por proximidade.');
  } catch (err) {
    if (statusGps) {
      statusGps.textContent = `⚠️ ${err.message} Você pode digitar seu CEP logo abaixo!`;
    }
    document.getElementById('input-cep')?.focus();
  } finally {
    if (btnGps) btnGps.disabled = false;
    atualizarResumosDos4Botoes();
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
  const ouvUf = OUVIDORIAS_E_DENUNCIAS_DPE_POR_UF[state.ufSelecionada];
  const ordenadas = obterUnidadesFiltradasEOrdenadas();
  const maisProxima = state.posicaoReferencia && ordenadas.length > 0 ? ordenadas[0] : null;
  const totalUnidadesUf = UNIDADES_DEFENSORIA.filter((u) => u.uf === state.ufSelecionada).length;

  const nomeCidadeTexto = state.cidadeSelecionada
    ? `para moradores de <strong>${state.cidadeSelecionada}/${infoUf.uf}</strong>`
    : `no estado de <strong>${infoUf.estado} (${infoUf.uf} — ${totalUnidadesUf} unidades mapeadas na Capital e Interior)</strong>`;

  const blocoPoloMaisProximo =
    maisProxima &&
      state.cidadeSelecionada &&
      maisProxima.cidade.toLowerCase() !== state.cidadeSelecionada.toLowerCase()
      ? `<p style="margin:0 0 8px; padding:8px 10px; background:var(--color-dpe-bg); border-left:4px solid var(--color-accent); border-radius:6px;">
          🎯 <strong>Correlação Regional para ${state.cidadeSelecionada}/${infoUf.uf}:</strong> Sua cidade não possui prédio próprio da Defensoria, portanto a <strong>Unidade Regional mais próxima</strong> fica na cidade vizinha de <strong>${maisProxima.cidade}/${maisProxima.uf}</strong> (a <strong>${formatarDistancia(maisProxima.distanciaKm)}</strong>) — <em>${maisProxima.nome}</em>.
        </p>`
      : '';

  card.hidden = false;
  card.innerHTML = `
    <h4>🌐 Cobertura Regional, Portais Oficiais e Unidades do Interior ${nomeCidadeTexto}</h4>
    ${blocoPoloMaisProximo}
    <p style="margin:0 0 6px;">
      Além das <strong>${totalUnidadesUf} unidades da Capital e Regionais do Interior de ${infoUf.estado}</strong> listadas no mapa abaixo, você pode consultar a lista completa de comarcas no <strong>Site Oficial da ${infoUf.dpeSigla}</strong> ou ser atendido por telefone (Disque <strong>${infoUf.dpeTelefone}</strong>):
    </p>
    <div class="uf-remote-links">
      <a href="${infoUf.dpeSite}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
        🌐 Site (${infoUf.dpeSigla})
      </a>
      <a href="${infoUf.dpeUnidadesInterior}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
        🏢 Unidades Capital e Interior (${infoUf.dpeSigla})
      </a>
      ${ouvUf
      ? `<a href="${ouvUf.urlOuvidoria}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
              📢 Ouvidoria / Denúncias (${infoUf.dpeSigla})
            </a>`
      : ''
    }
      <a href="${infoUf.dpuSite}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
        🇧🇷 Site DPU (${infoUf.uf})
      </a>
    </div>
  `;
}

function obterConfigOrgaosRecomendadosParaAcao() {
  const proc = TIPOS_PROCESSOS.find((p) => p.id === state.processoSelecionadoId);
  const isCasoAmbiental =
    ehPerfilNatureza(state.publicoSelecionadoId) ||
    Boolean(proc && ORGAOS_POR_ACAO_AMBIENTAL[proc.id]);

  if (!proc) {
    return {
      esferasPermitidas: isCasoAmbiental ? ['AMBIENTAL', 'MP', 'DPE', 'DPU'] : ['DPE', 'DPU', 'MP', 'AMBIENTAL'],
      termosIndicados: [],
      isCasoAmbiental
    };
  }

  const esferasPermitidas = new Set(['MP']);
  if (proc.esfera === 'DPE') {
    esferasPermitidas.add('DPE');
  } else if (proc.esfera === 'DPU') {
    esferasPermitidas.add('DPU');
  } else {
    esferasPermitidas.add('DPE');
    esferasPermitidas.add('DPU');
  }
  if (isCasoAmbiental) {
    esferasPermitidas.add('AMBIENTAL');
  }

  const textoIndicado = normalizarTextoBusca(
    `${ORGAOS_POR_ACAO_AMBIENTAL[proc.id] || ''} ${proc.titulo} ${proc.categoria || ''}`
  );
  const termosIndicados = [
    'ibama', 'icmbio', 'anm', 'ana', 'funai', 'oema', 'policia federal', 'defesa civil',
    'mpf', 'mpe', 'mpt', 'dpe', 'dpu', 'cnen', 'anp', 'marinha', 'mapa', 'anvisa', 'mpa', 'aneel', 'sfb', 'sinir', 'prf', 'ctnbio'
  ].filter((t) => textoIndicado.includes(t));

  return {
    esferasPermitidas: Array.from(esferasPermitidas),
    termosIndicados,
    isCasoAmbiental,
    proc
  };
}

function pontuarUnidadeParaAcao(u, config) {
  let score = 0;
  if (config.isCasoAmbiental && u.esfera === 'AMBIENTAL') score += 4;
  if (config.proc) {
    if (config.proc.esfera === u.esfera) score += 3;
    if (config.proc.esfera === 'AMBAS' && (u.esfera === 'DPE' || u.esfera === 'DPU')) score += 2;
  }
  if (u.esfera === 'MP') score += 2;

  const textoUnidade = normalizarTextoBusca(
    `${u.nome || ''} ${u.siglaCurta || ''} ${u.instituicao || ''} ${u.ramoMp || ''} ${u.categoriaOrgao || ''}`
  );
  if (config.termosIndicados.some((t) => textoUnidade.includes(t))) {
    score += 5;
  }
  return score;
}

function obterUnidadesFiltradasEOrdenadas() {
  const todas = [
    ...UNIDADES_DEFENSORIA,
    ...UNIDADES_MP_BRASIL,
    ...UNIDADES_AMBIENTAIS_BRASIL,
    ...UNIDADES_ORGAOS_ESPECIALIZADOS_MAPA,
    ...state.unidadesExtrasOSM
  ];

  const configRec = obterConfigOrgaosRecomendadosParaAcao();
  const ufEfetiva =
    state.ufSelecionada ||
    (configRec.isCasoAmbiental && state.ocorrenciaAmbiental?.uf ? state.ocorrenciaAmbiental.uf : '');

  let filtradas = todas.filter((u) => {
    if (state.esferaFiltro === 'RECOMENDADOS') {
      if (!configRec.esferasPermitidas.includes(u.esfera)) return false;
    } else if (state.esferaFiltro !== 'TODAS' && u.esfera !== state.esferaFiltro) {
      return false;
    }
    if (ufEfetiva && u.uf !== ufEfetiva) {
      return false;
    }
    return true;
  });

  const refCoord =
    (configRec.isCasoAmbiental && state.ocorrenciaAmbiental?.lat != null
      ? { lat: state.ocorrenciaAmbiental.lat, lng: state.ocorrenciaAmbiental.lng }
      : null) || state.posicaoReferencia;

  filtradas = filtradas.map((u) => {
    const scoreAcao = pontuarUnidadeParaAcao(u, configRec);
    return {
      ...u,
      scoreAcao,
      recomendadoParaAcao: Boolean(state.processoSelecionadoId && scoreAcao >= 4),
      distanciaKm: refCoord ? calcularDistanciaKm(refCoord.lat, refCoord.lng, u.lat, u.lng) : null
    };
  });

  if (refCoord) {
    filtradas.sort((a, b) => a.distanciaKm - b.distanciaKm || b.scoreAcao - a.scoreAcao);
  } else {
    filtradas.sort((a, b) => b.scoreAcao - a.scoreAcao || a.uf.localeCompare(b.uf));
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

  gerenciadorMapa?.renderizarUnidades(unidades, focarNoMapa, state.posicaoReferencia);

  if (unidades.length === 0) {
    listaEl.innerHTML = `
      <div class="unidade-card">
        <p><strong>Nenhuma unidade encontrada com este filtro.</strong></p>
        <p>Experimente clicar em "Mostrar DPE + DPU no mapa" acima ou consultar os Formulários Digitais e Observatórios no Passo 4 logo abaixo.</p>
      </div>
    `;
    return;
  }

  listaEl.innerHTML = unidades
    .map((u, idx) => {
      const isDPU = u.esfera === 'DPU';
      const isMP = u.esfera === 'MP';
      const isAmb = u.esfera === 'AMBIENTAL';
      const sigla = isAmb
        ? `🌳 Defesa Ambiental (${u.siglaCurta || 'AMB'})`
        : isMP
          ? `Ministério Público (${u.ramoMp || 'MP'})`
          : isDPU
            ? 'DPU (Justiça Federal)'
            : u.uf === 'DF'
              ? 'DPDF (Distrito Federal)'
              : `DPE-${u.uf} (Justiça Estadual)`;
      const isMaisProxima = state.posicaoReferencia && idx === 0;
      const rotaUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        `${u.lat},${u.lng}`
      )}`;
      const linksInst = isMP || isAmb
        ? {
            instituicaoNome: u.instituicao || u.nome,
            siteInstituicao: u.site,
            siteOuvidoriaDenuncia: u.denunciaUrl || u.ouvidoriaUrl || u.site,
            siteOutrasUnidadesEstado: isAmb ? 'https://falabr.cgu.gov.br/web/home' : MP_INSTITUCIONAL.cnmpUrl,
            redesSociais: {},
            isCapital: true
          }
        : obterLinksInstitucionaisUnidade(u);
      const urlSitePrincipal = u.site || linksInst.siteInstituicao;
      const rs = linksInst.redesSociais || {};
      const temRedes = Boolean(rs.instagram || rs.youtube || rs.twitter || rs.facebook);
      const badgeLocalidade = isAmb
        ? `<span class="badge badge-neutral">🌿 ${u.cidade}/${u.uf} (Denúncia Ambiental Gratuita)</span>`
        : isMP
          ? `<span class="badge badge-neutral">🏛️ ${u.cidade}/${u.uf} (Sem Limite de Renda)</span>`
          : linksInst.isCapital
            ? `<span class="badge badge-neutral">🏙️ Capital (${u.cidade}/${u.uf})</span>`
            : `<span class="badge badge-neutral">🏘️ Regional / Interior (${u.cidade}/${u.uf})</span>`;

      const isCidadeVizinhaMaisProxima =
        isMaisProxima &&
        state.cidadeSelecionada &&
        u.cidade.toLowerCase() !== state.cidadeSelecionada.toLowerCase();

      const badgeMaisProxima = isCidadeVizinhaMaisProxima
        ? `<span class="badge badge-urgente">⭐ Unidade Mais Próxima de ${state.cidadeSelecionada} (fica em ${u.cidade}/${u.uf})</span>`
        : isMaisProxima
          ? '<span class="badge badge-urgente">⭐ Mais Próxima de Você</span>'
          : '';

      const badgeEsferaClass = isAmb ? 'badge-dpe' : isMP ? 'badge-ambas' : isDPU ? 'badge-dpu' : 'badge-dpe';
      const isSelecionada = u.id === state.unidadeDestacadaId;
      const badgeSelecionada = isSelecionada
        ? '<span class="badge badge-dpe">✅ Selecionada para Etapas 3.2, 4 e 5</span>'
        : '';
      const badgeRecomendadoAcao = u.recomendadoParaAcao
        ? '<span class="badge badge-dpu">🎯 Indicado para esta ação</span>'
        : '';

      return `
        <article
          class="unidade-card ${isMaisProxima || isSelecionada ? 'highlighted' : ''}"
          id="card-unidade-${u.id}"
        >
          <div class="unidade-card-top">
            <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
              <span class="badge ${badgeEsferaClass}">${sigla}</span>
              ${badgeRecomendadoAcao}
              ${badgeLocalidade}
              ${badgeMaisProxima}
              ${badgeSelecionada}
            </div>
            ${u.distanciaKm != null
          ? `<span class="unidade-distancia-pill">📏 ${formatarDistancia(u.distanciaKm)}</span>`
          : ''
        }
          </div>

          <h4 class="unidade-nome">${u.nome}</h4>
          ${isCidadeVizinhaMaisProxima
          ? `<p class="unidade-meta" style="color:var(--color-dpe-text); font-weight:700;">🎯 Unidade mais próxima para atender moradores de ${state.cidadeSelecionada}/${u.uf} (distância em linha reta: ${formatarDistancia(u.distanciaKm)}).</p>`
          : ''
        }
          <p class="unidade-meta">🏛️ <strong>Instituição:</strong> ${linksInst.instituicaoNome}</p>
          <p class="unidade-meta">📍 <strong>Endereço:</strong> ${u.endereco}</p>
          <p class="unidade-meta">📞 <strong>Telefone / Disque:</strong> ${u.telefone} &nbsp;|&nbsp; 🕒 <strong>Horário:</strong> ${u.horario}</p>
          ${u.email ? `<p class="unidade-meta">✉️ <strong>E-mail / Canal:</strong> ${u.email}</p>` : ''}
          ${
            isMP && u.meioAmbiente
              ? `<p class="unidade-meta">🌳 <strong>Meio Ambiente:</strong> ${u.meioAmbiente.nome}</p>`
              : ''
          }
          ${
            isMP && u.idosoPcd
              ? `<p class="unidade-meta">♿👵 <strong>Pessoa Idosa e PcD:</strong> ${u.idosoPcd.nome}</p>`
              : ''
          }

          <div class="unidade-servicos">
            ${(u.servicos || []).map((s) => `<span class="servico-tag">${s}</span>`).join('')}
          </div>

          <div class="unidade-actions">
            <button
              type="button"
              class="btn-sm ${isSelecionada ? 'btn-select-unit-active' : 'btn-select-unit'}"
              data-selecionar-unidade="${u.id}"
              aria-pressed="${isSelecionada ? 'true' : 'false'}"
              title="Fixar esta unidade como escolhida para os Passos 4 (Canais Digitais) e 5 (Documentos + WhatsApp/PDF)"
            >
              ${isSelecionada ? '✓ Unidade Selecionada para Etapas 3.2, 4 e 5' : '✅ Selecionar esta Unidade para as Próximas Etapas'}
            </button>
            <button
              type="button"
              class="btn-primary btn-sm"
              data-focar-mapa="${u.id}"
            >
              🎯 Ver no Mapa
            </button>
            <button
              type="button"
              class="btn-secondary btn-sm btn-docs-border-match"
              data-resumo-unidade="${u.id}"
              title="Escolher esta unidade e avançar direto para o Passo 4 (Documentos + Enviar WhatsApp/PDF)"
            >
              📋 Ir direto para 4. Documentos/WhatsApp →
            </button>
            <a
              href="${rotaUrl}"
              target="_blank"
              rel="noopener noreferrer"
              referrerpolicy="no-referrer"
              class="btn-primary btn-sm"
            >
              🗺️ Traçar Rota (GPS)
            </a>
            <a
              href="${urlSitePrincipal}"
              target="_blank"
              rel="noopener noreferrer"
              referrerpolicy="no-referrer"
              class="btn-secondary btn-sm"
              title="Abrir site oficial da Defensoria"
            >
              🌐 Site
            </a>
            <a
              href="${linksInst.siteOuvidoriaDenuncia}"
              target="_blank"
              rel="noopener noreferrer"
              referrerpolicy="no-referrer"
              class="btn-secondary btn-sm"
              title="Ouvidoria e canal digital de denúncias desta Defensoria"
            >
              📢 Ouvidoria / Denúncia
            </a>
            <a
              href="${linksInst.siteOutrasUnidadesEstado}"
              target="_blank"
              rel="noopener noreferrer"
              referrerpolicy="no-referrer"
              class="btn-secondary btn-sm"
              title="${isAmb ? 'Portal Fala.BR / Denúncia Ambiental Federal' : isMP ? 'Diretório Nacional de Ouvidorias do CNMP' : 'Lista oficial de unidades da capital e do interior em ' + u.uf}"
            >
              ${isAmb ? '🌳 Fala.BR / Denúncia Ambiental' : isMP ? '🏛️ Todas Ouvidorias (CNMP)' : `🏢 Unidades Capital/Interior (${u.uf})`}
            </a>
            ${
              isMP && u.meioAmbiente?.url
                ? `<a href="${u.meioAmbiente.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">🌳 Meio Ambiente</a>`
                : ''
            }
            ${
              isMP && u.idosoPcd?.url
                ? `<a href="${u.idosoPcd.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">♿👵 Idoso / PcD</a>`
                : ''
            }
            ${temRedes
          ? `<button
                    type="button"
                    class="btn-secondary btn-sm btn-toggle-socials"
                    data-toggle-socials="${u.id}"
                    aria-expanded="false"
                    aria-controls="socials-drawer-${u.id}"
                  >
                    📱 Redes Sociais
                  </button>`
          : ''
        }
            <button
              type="button"
              class="btn-listen-inline"
              data-tts-unidade="${u.id}"
              aria-label="Ouvir endereço de ${u.nome}"
            >
              🔊 Ouvir Endereço
            </button>
          </div>

          ${temRedes
          ? `<div id="socials-drawer-${u.id}" class="unidade-socials-drawer" hidden>
                  <span class="socials-drawer-label">Canais oficiais (${isDPU ? 'DPU @dpuoficial' : 'DPE-' + u.uf}):</span>
                  <div class="socials-drawer-links">
                    ${rs.instagram
            ? `<a href="${rs.instagram}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="social-chip social-ig">${SOCIAL_ICONS_SVG.instagram}<span>Instagram</span></a>`
            : ''
          }
                    ${rs.youtube
            ? `<a href="${rs.youtube}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="social-chip social-yt">${SOCIAL_ICONS_SVG.youtube}<span>YouTube</span></a>`
            : ''
          }
                    ${rs.twitter
            ? `<a href="${rs.twitter}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="social-chip social-tw">${SOCIAL_ICONS_SVG.twitter}<span>X / Twitter</span></a>`
            : ''
          }
                    ${rs.facebook
            ? `<a href="${rs.facebook}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="social-chip social-fb">${SOCIAL_ICONS_SVG.facebook}<span>Facebook</span></a>`
            : ''
          }
                  </div>
                </div>`
          : ''
        }
        </article>
      `;
    })
    .join('');

  // Botões "Redes Sociais" de cada Defensoria
  listaEl.querySelectorAll('[data-toggle-socials]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-toggle-socials');
      const drawer = document.getElementById(`socials-drawer-${id}`);
      if (!drawer) return;
      const abrir = drawer.hidden;
      drawer.hidden = !abrir;
      btn.setAttribute('aria-expanded', String(abrir));
      btn.classList.toggle('active', abrir);
    });
  });

  // Botões "Selecionar esta Unidade para as Próximas Etapas" (Propaga para Etapas 4 e 5)
  listaEl.querySelectorAll('[data-selecionar-unidade]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-selecionar-unidade');
      const unidade = unidades.find((item) => item.id === id);
      if (!unidade) return;

      state.unidadeDestacadaId = unidade.id;
      if (unidade.uf && unidade.uf !== 'BR' && !state.ufSelecionada) {
        state.ufSelecionada = unidade.uf;
        const selectUf = document.getElementById('select-uf');
        if (selectUf) selectUf.value = unidade.uf;
      }

      gerenciadorMapa?.focarUnidade(unidade);
      renderizarBannerCasoSelecionado();
      renderizarCardOrientacaoEstadual();
      renderizarUnidadesEMapa(false);
      renderizarObservatoriosEDenuncias();
      renderizarPasso5Documentos();
      atualizarResumosDos4Botoes();
      anunciarAria(
        `Unidade selecionada para as próximas etapas: ${unidade.nome} em ${unidade.cidade}/${unidade.uf}.`
      );
    });
  });

  // Botões "Ver no Mapa"
  listaEl.querySelectorAll('[data-focar-mapa]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-focar-mapa');
      const unidade = unidades.find((item) => item.id === id);
      if (unidade) {
        state.unidadeDestacadaId = unidade.id;
        gerenciadorMapa?.focarUnidade(unidade);
        renderizarPasso5Documentos();
        atualizarResumosDos4Botoes();
        document.getElementById('mapa-defensorias')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  // Botões "Escolher este Endereço e ir para 5. Documentos/WhatsApp" em cada unidade
  listaEl.querySelectorAll('[data-resumo-unidade]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-resumo-unidade');
      const unidade = unidades.find((item) => item.id === id);
      state.unidadeDestacadaId = id;
      if (unidade?.uf && unidade.uf !== 'BR' && !state.ufSelecionada) {
        state.ufSelecionada = unidade.uf;
        const selectUf = document.getElementById('select-uf');
        if (selectUf) selectUf.value = unidade.uf;
      }
      renderizarBannerCasoSelecionado();
      renderizarObservatoriosEDenuncias();
      renderizarPasso5Documentos();
      irParaPasso(5);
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
   8. Etapa 4 (Nova Área Abaixo do Mapa Vinculada aos Passos 1 e 2):
      "4. Denúncias, Formulários Digitais e Observatórios"
   ========================================================================== */
function obterObservatoriosCorrelacionados() {
  const pubAtual = PUBLICOS_ALVO.find((p) => p.id === state.publicoSelecionadoId);
  const procAtual = TIPOS_PROCESSOS.find((p) => p.id === state.processoSelecionadoId);
  const todosCanais = [
    ...OBSERVATORIOS_E_DENUNCIAS_DIGITAIS,
    ...CANAIS_DIGITAIS_MP,
    ...CANAIS_AMBIENTAIS_FEDERAIS
  ];

  const lista = todosCanais.map((item) => {
    const matchProcesso = Boolean(
      procAtual && item.processos.includes(procAtual.id)
    );
    const matchPublico = Boolean(
      pubAtual && publicoCasaComLista(item.publicos, pubAtual.id)
    );
    const matchEsfera = Boolean(
      procAtual &&
      (procAtual.esfera === 'AMBAS' ||
        item.esfera === 'AMBAS' ||
        item.esfera === 'MP' ||
        item.esfera === 'AMBIENTAL' ||
        item.esfera === procAtual.esfera)
    );

    // Um canal é considerado diretamente vinculado quando atende à Ação do Passo 2
    // ou quando atende ao Público do Passo 1 dentro da esfera compatível com a Ação
    const vinculado = Boolean(matchProcesso || (matchPublico && matchEsfera));
    const score =
      (matchProcesso ? 20 : 0) +
      (matchPublico ? 10 : 0) +
      (matchEsfera ? 4 : 0) +
      (item.destaque ? 1 : 0);

    return {
      ...item,
      matchProcesso,
      matchPublico,
      matchEsfera,
      vinculado,
      score
    };
  });

  lista.sort((a, b) => b.score - a.score);
  return lista;
}

function renderizarLocalizadorOrgaosAmbientais() {
  const box = document.getElementById('box-base-orgaos-ambientais-passo4');
  if (!box) return;

  if (!ehPerfilNatureza(state.publicoSelecionadoId)) {
    box.hidden = true;
    box.innerHTML = '';
    return;
  }

  box.hidden = false;
  const termo = normalizarTextoBusca(state.buscaOrgaoAmbiental || '');
  const eixosFiltrados = termo
    ? TAXONOMIA_PROBLEMAS_AMBIENTAIS.filter((eixo) => {
        const blob = normalizarTextoBusca(
          `${eixo.titulo} ${eixo.resumo} ${eixo.palavrasChave.join(' ')} ${eixo.subproblemas
            .map((s) => `${s.titulo} ${s.descricao}`)
            .join(' ')}`
        );
        return termo.split(/\s+/).every((t) => blob.includes(t));
      })
    : TAXONOMIA_PROBLEMAS_AMBIENTAIS;

  let eixoAtivo =
    eixosFiltrados.find((e) => e.id === state.eixoAmbientalSelecionadoId) ||
    eixosFiltrados[0] ||
    TAXONOMIA_PROBLEMAS_AMBIENTAIS[0];

  const ufRef =
    (state.eventoAmbientalUf && ORGAOS_AMBIENTAIS_POR_UF[state.eventoAmbientalUf] ? state.eventoAmbientalUf : '') ||
    (state.ufSelecionada && ORGAOS_AMBIENTAIS_POR_UF[state.ufSelecionada] ? state.ufSelecionada : '') ||
    'MG';

  const oemaUf = ORGAOS_AMBIENTAIS_POR_UF[ufRef];
  const denunciaDiretaUf = DENUNCIA_AMBIENTAL_DIRETA_POR_UF[ufRef];
  const redeUf = REDE_AMBIENTAL_ESTADUAL_ESPECIALIZADA[ufRef];
  const orgaosFed = eixoAtivo.orgaosFederaisIds
    .map((id) => ORGAOS_AMBIENTAIS_FEDERAIS_COMPLETO.find((o) => o.id === id))
    .filter(Boolean);

  const opcoesEixos = (eixosFiltrados.length ? eixosFiltrados : TAXONOMIA_PROBLEMAS_AMBIENTAIS)
    .map(
      (e) =>
        `<option value="${e.id}" ${e.id === eixoAtivo.id ? 'selected' : ''}>${e.numero}. ${e.icone} ${e.titulo}</option>`
    )
    .join('');

  const opcoesUfs = Object.keys(ORGAOS_AMBIENTAIS_POR_UF)
    .sort()
    .map(
      (sigla) =>
        `<option value="${sigla}" ${sigla === ufRef ? 'selected' : ''}>${sigla} — ${ORGAOS_AMBIENTAIS_POR_UF[sigla].sigla}</option>`
    )
    .join('');

  const cardsEstaduais = [];
  if (oemaUf) {
    cardsEstaduais.push(`
      <article class="intro-intention-card" style="background:var(--bg-surface); border-left:4px solid #15803d;">
        <span class="badge badge-dpe" style="margin-bottom:4px;">🏛️ OEMA Principal (${ufRef})</span>
        <strong>${oemaUf.nome} (${oemaUf.sigla})</strong>
        <p style="margin:4px 0;">📞 ${oemaUf.telefone}<br/>✉️ ${oemaUf.email}</p>
        <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:6px;">
          <a href="${oemaUf.site}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">🌐 Portal ${oemaUf.sigla} →</a>
          ${
            denunciaDiretaUf
              ? `<a href="${denunciaDiretaUf.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-primary btn-sm">🚨 ${denunciaDiretaUf.sistema} →</a>`
              : ''
          }
        </div>
      </article>
    `);
  }
  if (redeUf) {
    const mapaRotulos = {
      hidrico: '💧 Recursos Hídricos / Outorga',
      florestal: '🌳 Florestas, UCs e Fauna',
      agropecuaria: '🚜 Defesa Agropecuária (Agrotóxicos / Abatedouros / Invasoras)',
      pm_ambiental: '🚔 Polícia Militar Ambiental (Flagrantes)'
    };
    eixoAtivo.categoriasEstaduais.forEach((cat) => {
      const item = redeUf[cat];
      if (!item) return;
      cardsEstaduais.push(`
        <article class="intro-intention-card" style="background:var(--bg-surface);">
          <span class="badge badge-neutral" style="margin-bottom:4px;">${mapaRotulos[cat] || cat} (${ufRef})</span>
          <strong>${item.sigla} — ${item.nome}</strong>
          ${item.telefone ? `<p style="margin:4px 0;">📞 <strong>${item.telefone}</strong></p>` : ''}
          ${
            item.url
              ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm" style="margin-top:6px;">🌐 Acessar órgão →</a>`
              : ''
          }
        </article>
      `);
    });
  }

  box.innerHTML = `
    <section class="intro-mission-box" style="border-left-color:#15803d; margin:0 0 18px;" aria-labelledby="titulo-base-orgaos-amb">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">
        <div>
          <span class="badge badge-dpe">🌿 Base Nacional • 11 Eixos • 22 Órgãos Federais • 27 Estados</span>
          <h3 id="titulo-base-orgaos-amb" style="margin:6px 0 2px;">🗺️ Qual instituição ambiental no Brasil recebe esta denúncia?</h3>
        </div>
        <a href="./data/orgaos-ambientais-brasil.json" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm">
          📄 Abrir Base JSON Completa →
        </a>
      </div>
      <p style="margin:0 0 10px; font-size:0.88rem;">
        Escolha o <strong>eixo do problema ambiental</strong> ou busque por palavra-chave (ex.: <em>mercúrio, poço, javali, radioativo, carvoaria, MTR, agrotóxico, OGM, ruído, coral</em>) e informe o <strong>Estado da ocorrência</strong>:
      </p>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:10px; margin-bottom:12px;">
        <label style="display:flex; flex-direction:column; gap:4px; font-size:0.83rem; font-weight:700;">
          🔎 Buscar problema ou contaminante:
          <input
            type="search"
            id="input-busca-orgao-ambiental"
            value="${escaparHtml(state.buscaOrgaoAmbiental || '')}"
            placeholder="Ex.: mercúrio, poço, javali, radioativo, MTR..."
            style="padding:8px 10px; border-radius:8px; border:1px solid var(--border-strong); background:var(--bg-surface); color:var(--text-primary);"
          />
        </label>
        <label style="display:flex; flex-direction:column; gap:4px; font-size:0.83rem; font-weight:700;">
          🌿 Eixo de Problema / Vetor (${eixosFiltrados.length}/11):
          <select id="select-eixo-orgao-ambiental" style="padding:8px 10px; border-radius:8px; border:1px solid var(--border-strong); background:var(--bg-surface); color:var(--text-primary);">
            ${opcoesEixos}
          </select>
        </label>
        <label style="display:flex; flex-direction:column; gap:4px; font-size:0.83rem; font-weight:700;">
          ⚠️ Estado (UF) onde o evento ocorreu:
          <select id="select-uf-orgao-ambiental" style="padding:8px 10px; border-radius:8px; border:1px solid var(--border-strong); background:var(--bg-surface); color:var(--text-primary);">
            ${opcoesUfs}
          </select>
        </label>
      </div>

      ${
        termo && eixosFiltrados.length === 0
          ? `<p style="margin:0 0 10px; padding:8px 10px; background:#fffbeb; border-radius:8px; font-size:0.84rem; color:#92400e;">Nenhum eixo correspondeu exatamente a "${escaparHtml(state.buscaOrgaoAmbiental)}". Exibindo o eixo padrão abaixo — tente termos mais curtos.</p>`
          : ''
      }

      <div style="margin:0 0 12px; padding:10px 12px; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:8px;">
        <strong style="display:block; margin-bottom:6px; font-size:0.94rem;">${eixoAtivo.numero}. ${eixoAtivo.icone} ${eixoAtivo.titulo}</strong>
        <ul style="margin:0; padding-left:18px; font-size:0.85rem; line-height:1.45;">
          ${eixoAtivo.subproblemas.map((s) => `<li><strong>${s.titulo}:</strong> ${s.descricao}</li>`).join('')}
        </ul>
      </div>

      <h4 style="margin:10px 0 6px; font-size:0.93rem;">🏛️ Órgãos Estaduais Competentes em ${ufRef}</h4>
      <div class="intro-intentions-grid" style="margin-bottom:12px;">
        ${cardsEstaduais.join('')}
      </div>

      <h4 style="margin:10px 0 6px; font-size:0.93rem;">🇧🇷 Órgãos Federais, Agências Reguladoras, Polícia e Justiça (${orgaosFed.length})</h4>
      <div class="intro-intentions-grid" style="margin-bottom:10px;">
        ${orgaosFed
          .map(
            (org) => `
          <article class="intro-intention-card" style="background:var(--bg-surface);">
            <span class="badge badge-dpu" style="margin-bottom:4px;">${org.categoria}</span>
            <strong>${org.sigla} — ${org.nome}</strong>
            <p style="margin:4px 0; font-size:0.83rem;">${org.escopo}</p>
            <p style="margin:0 0 6px; font-size:0.82rem; color:var(--text-secondary);">📞 ${org.telefone} • ✉️ ${org.email}</p>
            <a href="${org.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
              🌐 Acessar ${org.sigla} →
            </a>
          </article>
        `
          )
          .join('')}
      </div>

      <p style="margin:0; font-size:0.83rem; color:var(--text-secondary);">
        🏙️ <strong>Competência Municipal (LC nº 140/2011):</strong> ${eixoAtivo.competenciaMunicipal}
      </p>
    </section>
  `;

  document.getElementById('input-busca-orgao-ambiental')?.addEventListener('input', (e) => {
    state.buscaOrgaoAmbiental = e.target.value;
    renderizarLocalizadorOrgaosAmbientais();
    const el = document.getElementById('input-busca-orgao-ambiental');
    if (el) {
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    }
  });

  document.getElementById('select-eixo-orgao-ambiental')?.addEventListener('change', (e) => {
    state.eixoAmbientalSelecionadoId = e.target.value;
    renderizarLocalizadorOrgaosAmbientais();
  });

  document.getElementById('select-uf-orgao-ambiental')?.addEventListener('change', (e) => {
    state.eventoAmbientalUf = e.target.value;
    renderizarLocalizadorOrgaosAmbientais();
  });
}

function renderizarObservatoriosEDenuncias() {
  const container = document.getElementById('lista-observatorios-denuncias');
  const boxUf = document.getElementById('box-ouvidoria-uf-passo4');
  const bannerVinculo = document.getElementById('banner-vinculo-passo4');
  if (!container) return;

  const pubAtual = PUBLICOS_ALVO.find((p) => p.id === state.publicoSelecionadoId);
  const procAtual = TIPOS_PROCESSOS.find((p) => p.id === state.processoSelecionadoId);
  const esferaInfo = procAtual ? ESFERAS_INFO[procAtual.esfera] || ESFERAS_INFO.DPE : ESFERAS_INFO.AMBAS;

  const todosClassificados = obterObservatoriosCorrelacionados();
  const apenasVinculados = todosClassificados.filter((item) => item.vinculado);

  // 1. Renderiza o Painel de Vínculo com o Passo 1 (Público-Alvo) e Passo 2 (Tipo de Ação)
  if (bannerVinculo) {
    if (pubAtual && procAtual) {
      bannerVinculo.hidden = false;
      bannerVinculo.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:8px;">
          <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
            <span class="badge badge-dpe">Vínculo Passo 1: ${pubAtual.icone} ${pubAtual.nome}</span>
            <span class="badge ${esferaInfo.badgeClass}">Vínculo Passo 2: ${procAtual.area} (${esferaInfo.sigla})</span>
          </div>
          <div>
            <strong>Ação vinculada: ${procAtual.titulo}</strong>
            <p style="margin:4px 0 0; font-size:0.88rem;">
              Selecionamos abaixo os <strong>${apenasVinculados.length} canais digitais, formulários de denúncia e observatórios</strong> diretamente correlacionados ao seu público-alvo e tipo de ação para atendimento ou denúncia 100% digital.
            </p>
          </div>
        </div>
      `;
    } else if (pubAtual) {
      bannerVinculo.hidden = false;
      bannerVinculo.innerHTML = `
        <div>
          <span class="badge badge-dpe">Vínculo Passo 1: ${pubAtual.icone} ${pubAtual.nome}</span>
          <p style="margin:6px 0 0; font-size:0.88rem;">Selecione o Tipo de Ação no Passo 2 para refinar os formulários e observatórios digitais.</p>
        </div>
      `;
    } else {
      bannerVinculo.hidden = true;
      bannerVinculo.innerHTML = '';
    }
  }

  // 2. Card de Ouvidoria e Atendimento Digital Estadual (DPE/DPDF) e Federal (DPU)
  // Em casos ambientais com Local da Ocorrência informado, prioriza a UF onde o evento ocorreu!
  const ufEfetivaCanais =
    (state.ocorrenciaAmbiental?.uf && DEFENSORIAS_POR_UF[state.ocorrenciaAmbiental.uf]
      ? state.ocorrenciaAmbiental.uf
      : '') || state.ufSelecionada;
  if (boxUf) {
    if (ufEfetivaCanais && DEFENSORIAS_POR_UF[ufEfetivaCanais]) {
      const infoUf = DEFENSORIAS_POR_UF[ufEfetivaCanais];
      const ouvUf = OUVIDORIAS_E_DENUNCIAS_DPE_POR_UF[ufEfetivaCanais];
      const mpUf = MINISTERIOS_PUBLICOS_POR_UF[ufEfetivaCanais];
      const ambUf = ORGAOS_AMBIENTAIS_POR_UF[ufEfetivaCanais];
      const notaOcorrencia =
        state.ocorrenciaAmbiental?.uf === ufEfetivaCanais
          ? ` — ⚠️ UF da Ocorrência Ambiental (${state.ocorrenciaAmbiental.cidade ? state.ocorrenciaAmbiental.cidade + '/' : ''}${ufEfetivaCanais})`
          : '';
      boxUf.hidden = false;
      boxUf.innerHTML = `
        <h4>🏛️ Canais Digitais: Defensoria, Ministério Público e Órgão Ambiental em ${infoUf.estado} (${infoUf.uf})${notaOcorrencia}</h4>
        <p style="margin:0 0 8px;">
          Canais oficiais do seu Estado para atendimento, ouvidoria e <strong>denúncias ambientais</strong> (sem limite de renda no MP e Órgão Ambiental):
        </p>
        <div class="uf-remote-links">
          ${ouvUf
          ? `<a href="${ouvUf.urlAtendimentoDigital}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-primary btn-sm">
                  💻 Atendimento Digital ${infoUf.dpeSigla}
                </a>
                <a href="${ouvUf.urlOuvidoria}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
                  📢 ${ouvUf.nomeCanal}
                </a>`
          : ''
        }
          <a href="${DPU_INSTITUCIONAL.atendimentoOnline}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
            🇧🇷 Atendimento Federal (SISDPU)
          </a>
          ${mpUf
          ? `<a href="${mpUf.ouvidoriaUrl}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
                  ⚖️ Ouvidoria ${mpUf.sigla} (Disque 127)
                </a>
                <a href="${mpUf.meioAmbiente.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
                  🌳 ${mpUf.sigla} — Meio Ambiente
                </a>
                <a href="${mpUf.idosoPcd.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
                  ♿👵 ${mpUf.sigla} — Idoso / PcD
                </a>`
          : ''
        }
          ${ambUf
          ? `<a href="${DENUNCIA_AMBIENTAL_DIRETA_POR_UF[state.ufSelecionada] || ambUf.site}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
                  🚨 Denúncia Ambiental Direta (${ambUf.sigla})
                </a>`
          : ''
        }
        </div>
        ${mpUf
          ? `<p style="margin:8px 0 0; font-size:0.83rem; color:var(--text-secondary);">
                <strong>${mpUf.nome}:</strong> 📍 ${mpUf.endereco} • 📞 ${mpUf.telefone} • ✉️ ${mpUf.email}
              </p>`
          : ''
        }
        ${ambUf
          ? `<p style="margin:4px 0 0; font-size:0.83rem; color:var(--text-secondary);">
                <strong>🌿 ${ambUf.nome}:</strong> 📞 ${ambUf.telefone} • ✉️ ${ambUf.email}
              </p>`
          : ''
        }
      `;
    } else if (procAtual && (procAtual.esfera === 'DPE' || procAtual.esfera === 'AMBAS')) {
      boxUf.hidden = false;
      boxUf.innerHTML = `
        <h4>🏛️ Atendimento Digital e Ouvidoria da Defensoria Estadual (DPE / DPDF)</h4>
        <p style="margin:0 0 10px;">
          Como a ação <strong>"${procAtual.titulo}"</strong> é atendida pela <strong>Defensoria Pública Estadual (ou do DF)</strong>, selecione o seu <strong>Estado (UF)</strong> ou digite seu <strong>CEP</strong> no Passo 3 para liberar aqui o botão direto do <strong>Balcão Virtual / Agendamento Online e Ouvidoria</strong> da Defensoria do seu Estado!
        </p>
        <button type="button" id="btn-passo4-ir-passo3" class="btn-secondary btn-sm">
          📍 Selecionar meu Estado (UF) ou CEP no Passo 3
        </button>
      `;
      document.getElementById('btn-passo4-ir-passo3')?.addEventListener('click', () => {
        irParaPasso(3);
      });
    } else {
      boxUf.hidden = true;
      boxUf.innerHTML = '';
    }
  }

  // 2.4. Base Nacional de Órgãos Ambientais por Problema/Vetor e UF (Perfis Natureza)
  renderizarLocalizadorOrgaosAmbientais();

  // 2.5. Bloco de Jus Postulandi e Sistemas Digitais (PJe, eproc, e-SAJ e PROJUDI) conectado à UF do usuário
  const boxJus = document.getElementById('box-jus-postulandi-passo4');
  if (boxJus) {
    const jusDoCaso = procAtual ? JUS_POSTULANDI_POR_PROCESSO[procAtual.id] : null;
    const unidadeAtual = state.unidadeDestacadaId ? obterUnidadeParaResumo(state.unidadeDestacadaId) : null;
    const ufJudicial =
      (state.ufSelecionada && SISTEMA_JUDICIAL_POR_UF[state.ufSelecionada] ? state.ufSelecionada : '') ||
      (unidadeAtual?.uf && SISTEMA_JUDICIAL_POR_UF[unidadeAtual.uf] ? unidadeAtual.uf : '');
    const sysUf = ufJudicial ? SISTEMA_JUDICIAL_POR_UF[ufJudicial] : null;
    const opcoesUfSelect = Object.entries(SISTEMA_JUDICIAL_POR_UF)
      .map(
        ([sigla, item]) =>
          `<option value="${sigla}" ${sigla === ufJudicial ? 'selected' : ''}>${sigla} — ${item.estado}</option>`
      )
      .join('');

    const cardGeoSistema = sysUf
      ? `
        <div style="margin:0 0 12px; padding:12px 14px; background:var(--color-dpu-bg); border:1.5px solid var(--color-dpu); border-left:5px solid var(--color-dpu); border-radius:10px; font-size:0.89rem;">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">
            <strong style="color:var(--color-dpu-text); font-size:0.96rem;">📍 Sistema Digital Judicial na sua Localização (${sysUf.estado} — ${ufJudicial})</strong>
            <label style="font-size:0.8rem; display:inline-flex; align-items:center; gap:6px;">
              <span>Trocar UF:</span>
              <select id="select-uf-judicial-passo4" style="padding:3px 6px; border-radius:6px; border:1px solid var(--border-strong); background:var(--bg-surface); color:var(--text-primary); font-size:0.8rem;">
                <option value="">Selecione...</option>
                ${opcoesUfSelect}
              </select>
            </label>
          </div>
          <ul style="margin:0 0 8px; padding-left:18px; line-height:1.45;">
            <li><strong>Justiça Estadual / Juizados Especiais (${sysUf.tjSigla}):</strong> ${sysUf.tjSistemas}</li>
            <li><strong>Justiça Federal / JEF — INSS, Caixa e União (${sysUf.trfSigla}):</strong> ${sysUf.trfSistema}</li>
            <li><strong>Justiça do Trabalho (TRT):</strong> PJe-JT (100% dos Estados e DF)</li>
          </ul>
          <p style="margin:0 0 8px; font-size:0.84rem; color:var(--text-secondary);">💡 <strong>Como usar em ${ufJudicial}:</strong> ${sysUf.dicaAcesso}</p>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            <a href="${sysUf.tjUrl}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-primary btn-sm">
              🏛️ Portal ${sysUf.tjSigla} (${ufJudicial}) →
            </a>
            <a href="${sysUf.trfUrl}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-secondary btn-sm">
              🇧🇷 Portal ${sysUf.trfSigla} (Justiça Federal) →
            </a>
          </div>
        </div>
      `
      : `
        <div style="margin:0 0 12px; padding:11px 13px; background:var(--bg-surface-alt); border:1.5px dashed var(--color-dpu); border-radius:10px; font-size:0.87rem;">
          <strong style="display:block; margin-bottom:6px; color:var(--color-dpu-text);">📍 Descubra automaticamente qual sistema usar no seu Estado (PJe, eproc, e-SAJ ou PROJUDI):</strong>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
            <label for="select-uf-judicial-passo4" style="font-size:0.84rem;">Escolha seu Estado (UF):</label>
            <select id="select-uf-judicial-passo4" style="padding:5px 8px; border-radius:6px; border:1px solid var(--border-strong); background:var(--bg-surface); color:var(--text-primary); font-size:0.84rem;">
              <option value="">Selecione um Estado...</option>
              ${opcoesUfSelect}
            </select>
            <button type="button" class="btn-secondary btn-sm" data-step-go="3">📍 Ou usar GPS/CEP no Passo 3.1</button>
          </div>
        </div>
      `;

    boxJus.innerHTML = `
      <details id="details-jus-postulandi-p4" class="clean-accordion jus-postulandi-box" ${state.jusPostulandiPasso32Aberto ? 'open' : ''}>
        <summary>
          <span><strong>${JUS_POSTULANDI_PJE_INFO.titulo}</strong>${jusDoCaso ? ' <span class="badge badge-dpe" style="margin-left:6px;">✅ Aplicável a esta ação</span>' : ''}</span>
          <span class="accordion-hint">Clique para ver</span>
        </summary>
        <div style="padding-top:12px;">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:flex-end; gap:8px; margin-bottom:8px;">
            <button type="button" id="btn-tts-jus-postulandi-p4" class="btn-listen-inline" aria-label="Ouvir explicação sobre Jus Postulandi, PJe, eproc, e-SAJ e PROJUDI">
              🔊 Ouvir sobre Jus Postulandi e Sistemas
            </button>
          </div>

          ${cardGeoSistema}

          ${jusDoCaso
          ? `<div style="margin:0 0 12px; padding:10px 12px; background:var(--color-success-bg); border:1px solid var(--color-success); border-left:5px solid var(--color-success); border-radius:8px; font-size:0.9rem;">
                  <strong>✅ A ação selecionada no Passo 2 admite resolução pelo Jus Postulandi (sem advogado)!</strong>
                  <div style="margin-top:4px;"><strong>Via legal:</strong> ${jusDoCaso.via}</div>
                  <div style="margin-top:4px;">${jusDoCaso.orientacao}</div>
                  <div style="margin-top:4px; font-size:0.82rem; color:var(--text-secondary);">📄 Esta orientação (incluindo o sistema judicial do seu Estado) será incluída automaticamente no seu resultado final (PDF e WhatsApp) do Passo 5.</div>
                </div>`
          : `<p style="margin:0 0 10px; font-size:0.88rem; color:var(--text-secondary);">
                  ℹ️ Para a ação escolhida no Passo 2, recomenda-se a representação técnica gratuita da Defensoria Pública. Ainda assim, conheça abaixo quando você pode postular diretamente sem advogado (<strong>Jus Postulandi</strong>) no PJe, eproc, e-SAJ ou PROJUDI:
                </p>`
        }

          <p style="margin:0 0 10px; font-size:0.9rem; color:var(--text-secondary);">
            ${JUS_POSTULANDI_PJE_INFO.resumo}
          </p>

          ${renderizarAlertaRiscosJusPostulandi()}

          <details class="clean-accordion">
            <summary>
              <span>📂 <strong>Ver guia completo: PJe, eproc, e-SAJ e PROJUDI por Estado/TRF + processos permitidos</strong></span>
              <span class="accordion-hint">Expandir guia</span>
            </summary>
            <div style="padding-top:10px;">
              <strong style="display:block; font-size:0.92rem; margin-bottom:6px;">💻 Sistemas Judiciais no Brasil (Acesso/Download, Ajuda Documentada e Certificado Digital):</strong>
              ${renderizarCartoesSistemasECertificado()}

              <strong style="display:block; font-size:0.9rem; margin-bottom:6px;">${JUS_POSTULANDI_PJE_INFO.situacoesTitulo}</strong>
              <div class="jus-situations-grid">
                ${JUS_POSTULANDI_PJE_INFO.situacoes
          .map(
            (sit) => `
                  <article class="jus-situation-card">
                    <strong>${sit.icone} ${sit.titulo}</strong>
                    <span>${sit.texto}</span>
                    <span class="victim-right-law">📚 ${sit.lei}</span>
                  </article>
                `
          )
          .join('')}
              </div>

              <div class="pje-requirements-box">
                <strong>${JUS_POSTULANDI_PJE_INFO.pjeProcessosTitulo}</strong>
                <ul>
                  ${JUS_POSTULANDI_PJE_INFO.pjeProcessosLista.map((item) => `<li>${item}</li>`).join('')}
                </ul>

                <p style="margin:10px 0 8px; padding:8px 10px; background:var(--bg-surface-alt); border-radius:6px; border:1px solid var(--border-color);">
                  <strong>${JUS_POSTULANDI_PJE_INFO.pjeDiferencaEstadosTitulo}</strong><br />
                  ${JUS_POSTULANDI_PJE_INFO.pjeDiferencaEstadosTexto}
                </p>

                <strong>${JUS_POSTULANDI_PJE_INFO.pjeTitulo}</strong>
                <ul>
                  ${JUS_POSTULANDI_PJE_INFO.pjeRequisitos.map((req) => `<li>${req}</li>`).join('')}
                </ul>

                <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;">
                  <a
                    href="${JUS_POSTULANDI_PJE_INFO.pjeAjudaUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    referrerpolicy="no-referrer"
                    class="btn-primary btn-sm"
                  >
                    📖 Ajuda e Manuais do PJe (docs.pje.jus.br) →
                  </a>
                  <a
                    href="${JUS_POSTULANDI_PJE_INFO.jusBrUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    referrerpolicy="no-referrer"
                    class="btn-secondary btn-sm"
                  >
                    ⚖️ Portal Unificado Jus.br (Gov.br) →
                  </a>
                  <a
                    href="${JUS_POSTULANDI_PJE_INFO.pjeUrlOficial}"
                    target="_blank"
                    rel="noopener noreferrer"
                    referrerpolicy="no-referrer"
                    class="btn-secondary btn-sm"
                  >
                    💻 Página do PJe no CNJ →
                  </a>
                </div>
              </div>
            </div>
          </details>
        </div>
      </details>
    `;

    document.getElementById('details-jus-postulandi-p4')?.addEventListener('toggle', (e) => {
      state.jusPostulandiPasso32Aberto = Boolean(e.target.open);
    });

    document.getElementById('select-uf-judicial-passo4')?.addEventListener('change', (e) => {
      const novaUf = e.target.value;
      if (novaUf) {
        state.jusPostulandiPasso32Aberto = true;
        state.ufSelecionada = novaUf;
        const selectUfMapa = document.getElementById('select-uf');
        if (selectUfMapa) selectUfMapa.value = novaUf;
        renderizarCardOrientacaoEstadual();
        renderizarUnidadesEMapa(false);
        renderizarObservatoriosEDenuncias();
        renderizarPasso5Documentos();
      }
    });

    boxJus.querySelectorAll('[data-step-go]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const alvo = Number(btn.getAttribute('data-step-go'));
        if (alvo) irParaPasso(alvo);
      });
    });

    document.getElementById('btn-tts-jus-postulandi-p4')?.addEventListener('click', () => {
      const falaGeo = sysUf
        ? `No seu Estado, ${sysUf.estado}, a Justiça Estadual (${sysUf.tjSigla}) utiliza ${sysUf.tjSistemas}, a Justiça Federal (${sysUf.trfSigla}) utiliza ${sysUf.trfSistema}, e a Justiça do Trabalho usa o PJe-JT. ${sysUf.dicaAcesso}`
        : '';
      const falaJus = `${JUS_POSTULANDI_PJE_INFO.titulo}. ${falaGeo} ${jusDoCaso ? `Esta ação permite Jus Postulandi: ${jusDoCaso.via}. ${jusDoCaso.orientacao}` : ''} ${JUS_POSTULANDI_PJE_INFO.resumo}`;
      lerTextoEmVozAlta(falaJus);
    });
  }

  // 3. Separa explicitamente Canais de Recebimento de Denúncias vs. Observatórios
  const apenasCanaisDenunciaTodos = todosClassificados.filter((c) => !ehObservatorio(c));
  const apenasCanaisDenunciaVinculados = apenasVinculados.filter((c) => !ehObservatorio(c));
  const listaExibida =
    state.filtroObservatorios === 'TODOS' || apenasCanaisDenunciaVinculados.length === 0
      ? apenasCanaisDenunciaTodos
      : apenasCanaisDenunciaVinculados;

  const observatoriosDoTema = apenasVinculados.filter(ehObservatorio);
  const todosObservatorios = todosClassificados.filter(ehObservatorio);
  const btnToggleObs = document.getElementById('btn-toggle-observatorios-tema');
  const blocoObsSep = document.getElementById('bloco-observatorios-separados');
  if (btnToggleObs) {
    btnToggleObs.setAttribute('aria-pressed', String(Boolean(state.mostrarObservatoriosPasso32)));
    btnToggleObs.classList.toggle('btn-select-unit-active', Boolean(state.mostrarObservatoriosPasso32));
    btnToggleObs.textContent = state.mostrarObservatoriosPasso32
      ? `✓ Exibindo observatórios sobre este tema (${observatoriosDoTema.length})`
      : '🔭 Mostre observatórios sobre este tema, se disponíveis';
  }

  const renderizarCartaoCanal = (obs, isObs = false) => {
      const isDPU = obs.esfera === 'DPU';
      const siglaEsfera =
        obs.esfera === 'AMBIENTAL'
          ? '🌳 Órgão Ambiental Federal'
          : obs.esfera === 'MP'
            ? 'Ministério Público (MPF / MPT / CNMP)'
            : obs.esfera === 'DPU'
              ? 'DPU (Federal)'
              : obs.esfera === 'DPE'
                ? 'DPE / DPDF (Estadual)'
                : 'DPU + DPEs (Conjunto)';

      const tagsCorrelacao = [];
      if (obs.matchProcesso && procAtual) {
        tagsCorrelacao.push(
          `<span class="correlation-tag tag-match-step2">🎯 Vinculado à Ação (Passo 2): ${procAtual.area}</span>`
        );
      }
      if (obs.matchPublico && pubAtual) {
        tagsCorrelacao.push(
          `<span class="correlation-tag tag-match-step1">👥 Vinculado ao Público (Passo 1): ${pubAtual.icone} ${pubAtual.nome}</span>`
        );
      }
      if (!obs.matchProcesso && !obs.matchPublico) {
        const publicosAlvoNomes = obs.publicos
          .slice(0, 3)
          .map((pid) => PUBLICOS_ALVO.find((p) => p.id === pid)?.nome)
          .filter(Boolean)
          .join(' • ');
        if (publicosAlvoNomes) {
          tagsCorrelacao.push(
            `<span class="correlation-tag">👥 Públicos atendidos: ${publicosAlvoNomes}</span>`
          );
        }
      }

      return `
        <article class="observatorio-card ${obs.vinculado ? 'recommended' : ''}">
          <div class="observatorio-card-top">
            <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
              <span class="badge ${isDPU ? 'badge-dpu' : obs.esfera === 'DPE' || obs.esfera === 'AMBIENTAL' ? 'badge-dpe' : 'badge-ambas'}">${siglaEsfera}</span>
              <span class="badge badge-neutral">${isObs ? '🔭' : '📡'} ${obs.tipoCanal}</span>
              ${obs.matchProcesso
          ? `<span class="badge badge-urgente">⭐ ${isObs ? 'Observatório Específico' : 'Canal Específico para esta Ação'}</span>`
          : obs.vinculado
            ? '<span class="badge badge-dpe">✓ Recomendado para este Público</span>'
            : ''
        }
            </div>
            <button
              type="button"
              class="btn-listen-inline"
              data-tts-observatorio="${obs.id}"
              aria-label="Ouvir descrição de ${obs.titulo}"
            >
              🔊 Ouvir
            </button>
          </div>

          <h3 class="observatorio-title">${obs.titulo}</h3>
          <p class="observatorio-orgao">🏛️ ${obs.orgao}</p>

          ${tagsCorrelacao.length > 0
          ? `<div class="observatorio-correlation-tags" aria-label="Vínculo com seu público e tipo de ação">${tagsCorrelacao.join('')}</div>`
          : ''
        }

          ${obs.motivoCorrelacao
          ? `<div class="observatorio-motivo-box"><strong>Por que usar este ${isObs ? 'observatório' : 'canal'}:</strong> ${obs.motivoCorrelacao}</div>`
          : ''
        }

          <p class="observatorio-desc">${obs.descricao}</p>
          ${
            obs.telefone || obs.email
              ? `<p style="margin:0 0 10px; font-size:0.84rem; color:var(--text-primary);">
                  ${obs.telefone ? `📞 <strong>Telefone:</strong> ${obs.telefone}` : ''}
                  ${obs.telefone && obs.email ? ' &nbsp;|&nbsp; ' : ''}
                  ${obs.email ? `✉️ <strong>E-mail:</strong> ${obs.email}` : ''}
                </p>`
              : ''
          }

          <div class="observatorio-actions">
            <span class="observatorio-url-tag">🔒 ${obs.url}</span>
            <a
              href="${obs.url}"
              target="_blank"
              rel="noopener noreferrer"
              referrerpolicy="no-referrer"
              class="btn-primary btn-sm"
            >
              🌐 Acessar ${isObs ? 'Observatório' : 'Portal / Formulário de Denúncia'} →
            </a>
          </div>
        </article>
      `;
  };

  container.innerHTML = listaExibida.map((obs) => renderizarCartaoCanal(obs, false)).join('');

  if (blocoObsSep) {
    if (state.mostrarObservatoriosPasso32) {
      const isTemaAmb =
        ehPerfilNatureza(state.publicoSelecionadoId) ||
        Boolean(procAtual && ORGAOS_POR_ACAO_AMBIENTAL[procAtual.id]);
      const obsAmbVinculados = OBSERVATORIOS_AMBIENTAIS_REFERENCIA.filter(
        (o) =>
          (pubAtual && publicoCasaComLista(o.publicos, pubAtual.id)) ||
          (procAtual && o.processos.includes(procAtual.id))
      );
      const obsDhVinculados = pubAtual
        ? OBSERVATORIOS_DH_POR_GRUPO.filter((o) => publicoCasaComLista(o.publicos, pubAtual.id))
        : [];
      const totalObsExibidos = observatoriosDoTema.length + obsAmbVinculados.length + obsDhVinculados.length;

      blocoObsSep.hidden = false;
      blocoObsSep.innerHTML = `
        <div style="margin-bottom:12px;">
          <h3 style="margin:0 0 4px;">🔭 Observatórios sobre este tema (separados dos canais de denúncia)</h3>
          <p style="margin:0; font-size:0.88rem; color:var(--text-secondary);">
            ${
              totalObsExibidos > 0
                ? `Encontramos <strong>${totalObsExibidos} observatório(s)</strong> diretamente relacionado(s) ao tema selecionado:`
                : 'Não há observatório específico cadastrado para este tema exato, mas você pode consultar todos os observatórios nacionais abaixo ou pela aba <strong>Observatórios</strong> do menu.'
            }
          </p>
        </div>
        ${
          obsDhVinculados.length > 0
            ? `<div class="observatorios-grid" style="margin-bottom:14px;">
                ${obsDhVinculados.map((obs) => renderizarCartaoObsDh(obs, true)).join('')}
              </div>`
            : ''
        }
        ${
          obsAmbVinculados.length > 0
            ? `<div class="observatorios-grid" style="margin-bottom:14px;">
                ${obsAmbVinculados
                  .map(
                    (obs) => `
                  <article class="observatorio-card recommended">
                    <div class="observatorio-card-top">
                      <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
                        <span class="badge badge-dpe">🌿 ${obs.categoria}</span>
                        <span class="badge badge-neutral">📊 ${obs.tipoProva}</span>
                      </div>
                    </div>
                    <h4 class="observatorio-title">${obs.titulo}</h4>
                    <p class="observatorio-orgao">🏛️ ${obs.orgao}</p>
                    <p style="margin:0 0 6px; font-size:0.82rem; color:var(--text-secondary);">📅 ${obs.periodoDados} &nbsp;|&nbsp; 🗺️ ${obs.territorio}</p>
                    <p class="observatorio-desc">${obs.oQueE}</p>
                    <div class="observatorio-motivo-box"><strong>Dados citados:</strong> ${obs.dadosCitados}</div>
                    <div class="observatorio-actions">
                      <a href="${obs.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn-primary btn-sm">🌐 Acessar Observatório →</a>
                    </div>
                  </article>
                `
                  )
                  .join('')}
              </div>`
            : ''
        }
        <div class="observatorios-grid">
          ${(observatoriosDoTema.length > 0 ? observatoriosDoTema : todosObservatorios)
            .map((obs) => renderizarCartaoCanal(obs, true))
            .join('')}
        </div>
        ${isTemaAmb ? renderizarBlocoMonitoramentoSatelite() : ''}
      `;
    } else {
      blocoObsSep.hidden = true;
      blocoObsSep.innerHTML = '';
    }
  }

  const todosCanaisTts = [
    ...OBSERVATORIOS_E_DENUNCIAS_DIGITAIS,
    ...CANAIS_DIGITAIS_MP,
    ...CANAIS_AMBIENTAIS_FEDERAIS
  ];
  const bindTtsObs = (rootEl) => {
    rootEl?.querySelectorAll('[data-tts-observatorio]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-tts-observatorio');
        const obs = todosCanaisTts.find((o) => o.id === id);
        if (!obs) return;
        lerTextoEmVozAlta(
          `${obs.titulo}. Órgão responsável: ${obs.orgao}. ${obs.motivoCorrelacao || ''} ${obs.descricao}`
        );
      });
    });
  };
  bindTtsObs(container);
  bindTtsObs(blocoObsSep);
}

/* ==========================================================================
   8.5. Etapa 5 (Documentos Necessários, Relato no Papel e Resumo Integrado)
        + Modal de Impressão / PDF
        (Qual Defensoria ir + Endereço/Telefone localizado no Passo 3 +
         Checklist Marcado + Relato Escrito -> WhatsApp / PDF / Copiar)
   ========================================================================== */
function irParaPasso(stepAlvo) {
  state.activeMainView = 'fluxo';
  atualizarMenuPrincipalAtivo();
  ['secao-view-direitos', 'secao-view-observatorios', 'secao-view-sobre'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  });
  const estadoDestino = STEP_NUMBER_TO_STATE[stepAlvo];
  if (estadoDestino && fsm.transicionar(estadoDestino, state)) {
    aplicarModoEProgresso(true);
  }
}

function obterUnidadeParaResumo(unidadeIdOpcional = null) {
  const filtradas = obterUnidadesFiltradasEOrdenadas();
  if (unidadeIdOpcional) {
    const escolhida =
      filtradas.find((u) => u.id === unidadeIdOpcional) ||
      UNIDADES_DEFENSORIA.find((u) => u.id === unidadeIdOpcional) ||
      UNIDADES_MP_BRASIL.find((u) => u.id === unidadeIdOpcional) ||
      UNIDADES_AMBIENTAIS_BRASIL.find((u) => u.id === unidadeIdOpcional) ||
      UNIDADES_ORGAOS_ESPECIALIZADOS_MAPA.find((u) => u.id === unidadeIdOpcional);
    if (escolhida) return escolhida;
  }
  if (state.unidadeDestacadaId) {
    const destacada =
      filtradas.find((u) => u.id === state.unidadeDestacadaId) ||
      UNIDADES_DEFENSORIA.find((u) => u.id === state.unidadeDestacadaId) ||
      UNIDADES_MP_BRASIL.find((u) => u.id === state.unidadeDestacadaId) ||
      UNIDADES_AMBIENTAIS_BRASIL.find((u) => u.id === state.unidadeDestacadaId) ||
      UNIDADES_ORGAOS_ESPECIALIZADOS_MAPA.find((u) => u.id === state.unidadeDestacadaId) ||
      state.unidadesExtrasOSM.find((u) => u.id === state.unidadeDestacadaId);
    if (destacada) return destacada;
  }
  return filtradas[0] || null;
}

function gerarTextoPlanoResumo(proc, unidade) {
  const pub = PUBLICOS_ALVO.find((p) => p.id === state.publicoSelecionadoId);
  const esferaInfo = ESFERAS_INFO[proc.esfera] || ESFERAS_INFO.DPE;
  const { total, prontos, itens } = obterProgressoChecklist(proc);

  const itensJaTenho = [];
  const itensFaltaProvidenciar = [];
  itens.forEach((doc, idx) => {
    if (state.checklistMarcados[`${proc.id}::${idx}`]) {
      itensJaTenho.push(doc);
    } else {
      itensFaltaProvidenciar.push(doc);
    }
  });

  const distTexto =
    unidade && unidade.distanciaKm != null
      ? ` (Aprox. ${formatarDistancia(unidade.distanciaKm)} de distância)`
      : '';
  const baseLegal = BASE_LEGAL_POR_PROCESSO[proc.id];
  const jusCaso = JUS_POSTULANDI_POR_PROCESSO[proc.id];
  const ufResumo =
    (state.ufSelecionada && SISTEMA_JUDICIAL_POR_UF[state.ufSelecionada] ? state.ufSelecionada : '') ||
    (unidade?.uf && SISTEMA_JUDICIAL_POR_UF[unidade.uf] ? unidade.uf : '');
  const sysUfResumo = ufResumo ? SISTEMA_JUDICIAL_POR_UF[ufResumo] : null;

  const linhas = [
    '⚖️ *MEU RESUMO PARA ATENDIMENTO / DENÚNCIA — ACESSO À JUSTIÇA*',
    '',
    `*1. Caso:* ${proc.titulo}`,
    pub ? `*Público-Alvo / Causa:* ${pub.nome}` : null,
    state.ocorrenciaAmbiental?.uf
      ? `*⚠️ Local onde o Evento Ambiental Ocorreu (Competência):* ${state.ocorrenciaAmbiental.cidade ? state.ocorrenciaAmbiental.cidade + ' / ' : ''}${state.ocorrenciaAmbiental.uf}${ORGAOS_AMBIENTAIS_POR_UF[state.ocorrenciaAmbiental.uf] ? ` (OEMA: ${ORGAOS_AMBIENTAIS_POR_UF[state.ocorrenciaAmbiental.uf].sigla} — ${ORGAOS_AMBIENTAIS_POR_UF[state.ocorrenciaAmbiental.uf].telefone})` : ''}`
      : null,
    `*Qual Defensoria procurar:* ${esferaInfo.sigla} — ${esferaInfo.nome}`,
    baseLegal ? `*Base Legal:* ${baseLegal.leis}` : null,
    baseLegal?.prazoLimite ? `*⏳ Prazo-Limite:* ${baseLegal.prazoLimite}` : null,
    baseLegal ? `*Orientação Jurídica:* ${baseLegal.esclarecimento}` : null,
    jusCaso
      ? `\n*🧑‍⚖️ Opção Autônoma — Jus Postulandi (Sem Advogado):*\n- *Via:* ${jusCaso.via}\n- ${jusCaso.orientacao}${
          sysUfResumo
            ? `\n- *Sistema no seu Estado (${sysUfResumo.estado} - ${ufResumo}):* Estadual (${sysUfResumo.tjSigla}): ${sysUfResumo.tjSistemas} (${sysUfResumo.tjUrl}) | Federal (${sysUfResumo.trfSigla}): ${sysUfResumo.trfSistema} (${sysUfResumo.trfUrl}) | Trabalho: PJe-JT`
            : ''
        }\n- *Acesso:* Exige cadastro prévio/Gov.br ou Certificado Digital ICP-Brasil (ou use a Atermação gratuita do Tribunal).\n- *Ajuda PJe:* ${JUS_POSTULANDI_PJE_INFO.pjeAjudaUrl} | *Jus.br:* ${JUS_POSTULANDI_PJE_INFO.jusBrUrl}`
      : null,
    '',
    '*2. Local da Unidade (Passo 3.1):*',
    unidade ? `🏛️ ${unidade.nome}${distTexto}` : 'Disque 129 (Estadual) ou (61) 3318-7617 (DPU)',
    unidade ? `📍 Endereço: ${unidade.endereco}` : null,
    unidade ? `📞 Telefone: ${unidade.telefone} | 🕒 Horário: ${unidade.horario}` : null,
    unidade && unidade.site ? `🌐 Site: ${unidade.site}` : null,
    '',
    `*3. Checklist de Documentos (${prontos} de ${total} prontos):*`
  ].filter((l) => l !== null);

  if (itensFaltaProvidenciar.length > 0) {
    linhas.push('⏳ *Falta separar/providenciar:*');
    itensFaltaProvidenciar.forEach((d) => linhas.push(`- [ ] ${d}`));
  }
  if (itensJaTenho.length > 0) {
    linhas.push('✅ *Já tenho em mãos:*');
    itensJaTenho.forEach((d) => linhas.push(`- [x] ${d}`));
  }

  linhas.push('');
  linhas.push(
    '📝 *4. Lembrete Importante:* Leve escrito num papel tudo o que você gostaria de expressar na Defensoria (datas, fatos principais e dúvidas).'
  );
  if (state.relatoRascunhoUsuario.trim()) {
    linhas.push(`*Minhas anotações do caso:* ${state.relatoRascunhoUsuario.trim()}`);
  }

  return linhas.join('\n');
}

function renderizarPasso5Documentos() {
  const container = document.getElementById('conteudo-passo5-documentos');
  if (!container) return;

  const proc = TIPOS_PROCESSOS.find((p) => p.id === state.processoSelecionadoId);
  if (!proc) {
    container.innerHTML = `
      <div class="intro-mission-box" style="margin-bottom:16px;">
        <h3 style="margin:0 0 6px;">📋 Checklist Personalizado e Resumo para WhatsApp / PDF</h3>
        <p style="margin:0 0 10px; font-size:0.9rem;">
          Para montar automaticamente a lista exata de documentos do seu caso e gerar o PDF A4 / resumo para WhatsApp, escolha seu perfil e tipo de ação no <strong>Fluxo guiado</strong>:
        </p>
        <button type="button" id="btn-docs-ir-fluxo" class="btn-primary btn-sm">
          🧭 Iniciar Fluxo Guiado →
        </button>
      </div>

      <div class="intro-mission-box" style="margin-bottom:16px; border-left-color:var(--color-dpu);">
        <h3 style="margin:0 0 8px;">${DIREITOS_VITIMA_E_LEIS.titulo}</h3>
        <p style="margin:0 0 10px; font-size:0.88rem; color:var(--text-secondary);">${DIREITOS_VITIMA_E_LEIS.subtitulo}</p>
        <div class="victim-rights-grid">
          ${DIREITOS_VITIMA_E_LEIS.itens
            .map(
              (item) => `
            <article class="victim-right-item">
              <strong>${item.icone} ${item.titulo}</strong>
              <span>${item.texto}</span>
              <span class="victim-right-law">📚 ${item.leis}</span>
            </article>
          `
            )
            .join('')}
        </div>
      </div>

      ${renderizarAccordionFalhaDefensoria()}
    `;
    document.getElementById('btn-docs-ir-fluxo')?.addEventListener('click', () => {
      navegarMenuPrincipal('fluxo');
    });
    return;
  }

  const pub = PUBLICOS_ALVO.find((p) => p.id === state.publicoSelecionadoId);
  const esferaInfo = ESFERAS_INFO[proc.esfera] || ESFERAS_INFO.DPE;
  const unidade = obterUnidadeParaResumo();
  const linksInst = unidade ? obterLinksInstitucionaisUnidade(unidade) : null;
  const { total, prontos, itens } = obterProgressoChecklist(proc);
  const baseLegal = BASE_LEGAL_POR_PROCESSO[proc.id];

  const usuarioDefiniuLocal = Boolean(
    state.posicaoReferencia || state.ufSelecionada || state.cidadeSelecionada || state.cepDigitado || state.unidadeDestacadaId
  );

  const distTexto =
    unidade && unidade.distanciaKm != null
      ? ` <span class="unidade-distancia-pill">📏 ${formatarDistancia(unidade.distanciaKm)}</span>`
      : '';

  container.innerHTML = `
    <div class="resumo-section-box">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">
        <h3 style="margin:0; font-size:1.05rem;">1. Resumo das suas Seleções e Base Legal (Passos 1 e 2)</h3>
        <button type="button" class="btn-listen-inline" id="btn-tts-passo5">
          🔊 Ouvir Documentos e Endereço
        </button>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
        ${pub ? `<span class="badge badge-dpe">Passo 1: ${pub.icone} ${pub.nome}</span>` : ''}
        <span class="badge ${esferaInfo.badgeClass}">Passo 2: ${esferaInfo.sigla} • ${proc.area}</span>
      </div>
      <p style="margin:4px 0 0;"><strong>Ação escolhida:</strong> ${proc.titulo} <em>(${proc.termoJuridico})</em></p>
      ${baseLegal
      ? `<div class="legal-basis-tag" style="margin-top:8px;">
              <div><strong>⚖️ Leis Aplicáveis:</strong> ${baseLegal.leis}</div>
              ${baseLegal.prazoLimite
        ? `<div style="margin-top:4px;"><strong>⏳ Prazo-Limite Legal:</strong> ${baseLegal.prazoLimite}</div>`
        : ''
      }
              <div style="margin-top:4px;"><strong>💡 Esclarecimento Jurídico:</strong> ${baseLegal.esclarecimento}</div>
            </div>`
      : ''
    }
    </div>

    ${
      ehPerfilNatureza(state.publicoSelecionadoId) || ORGAOS_POR_ACAO_AMBIENTAL[proc.id]
        ? `<details class="victim-rights-box" style="border-left-color: #15803d;" open>
            <summary>${PRODUCAO_PROVAS_CIENTIFICAS_AMBIENTAIS.titulo}</summary>
            <p style="margin:8px 0 0; font-size:0.86rem; color:var(--text-secondary);">
              ${PRODUCAO_PROVAS_CIENTIFICAS_AMBIENTAIS.resumo}
            </p>
            <div class="victim-rights-grid">
              ${PRODUCAO_PROVAS_CIENTIFICAS_AMBIENTAIS.pilares
                .map(
                  (p) => `
                <div class="victim-right-item">
                  <strong>${p.icone} ${p.titulo}</strong>
                  <span>${p.texto}</span>
                  <span class="victim-right-law">🔬 ${p.base}</span>
                </div>
              `
                )
                .join('')}
            </div>
          </details>`
        : ''
    }

    <details class="victim-rights-box">
      <summary>${DIREITOS_VITIMA_E_LEIS.titulo} (Toque para ler)</summary>
      <p style="margin:8px 0 0; font-size:0.86rem; color:var(--text-secondary);">
        ${DIREITOS_VITIMA_E_LEIS.subtitulo}
      </p>
      <div class="victim-rights-grid">
        ${DIREITOS_VITIMA_E_LEIS.itens
      .map(
        (item) => `
          <div class="victim-right-item">
            <strong>${item.icone} ${item.titulo}</strong>
            <span>${item.texto}</span>
            <span class="victim-right-law">📚 ${item.leis}</span>
          </div>
        `
      )
      .join('')}
      </div>
    </details>

    <div class="resumo-section-box" style="border-left:5px solid var(--color-accent);">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">
        <h3 style="margin:0; font-size:1.05rem;">2. Local da Defensoria que sairá no seu WhatsApp / PDF (Passo 3)</h3>
        <button type="button" class="btn-secondary btn-sm" id="btn-passo5-ir-passo3">
          📍 ${usuarioDefiniuLocal ? 'Alterar cidade / unidade no Passo 3' : 'Definir minha cidade / CEP / GPS no Passo 3'}
        </button>
      </div>
      ${!usuarioDefiniuLocal
      ? `<p style="margin:0 0 8px; font-size:0.86rem; color:#b45309; font-weight:700;">
              💡 Dica: Você ainda não buscou sua cidade, CEP ou GPS no Passo 3. Se desejar que o endereço exato da sua cidade saia na mensagem do WhatsApp, clique em "Definir minha cidade / CEP / GPS no Passo 3" acima.
            </p>`
      : ''
    }
      ${unidade
      ? `
            <p style="margin:0 0 4px;"><strong>🏛️ Unidade selecionada:</strong> ${unidade.nome}${distTexto}</p>
            <p style="margin:0 0 4px;"><strong>Instituição:</strong> ${linksInst?.instituicaoNome || unidade.instituicao}</p>
            <p style="margin:0 0 4px;">📍 <strong>Endereço:</strong> ${unidade.endereco}</p>
            <p style="margin:0 0 4px;">📞 <strong>Telefone / Disque:</strong> ${unidade.telefone} &nbsp;|&nbsp; 🕒 <strong>Horário:</strong> ${unidade.horario}</p>
            <p style="margin:0;">🌐 <strong>Site Oficial:</strong> <a href="${unidade.site || linksInst?.siteInstituicao}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">${unidade.site || linksInst?.siteInstituicao}</a></p>
          `
      : `<p style="margin:0;">Ligue gratuitamente para <strong>129</strong> (Defensorias Estaduais) ou <strong>0800 644 4048 / WhatsApp (61) 3318-7617</strong> (DPU).</p>`
    }
    </div>

    <div class="paper-note-tip">
      ${ORIENTACOES_GERAIS_PREPARACAO.dicaRelatoEscrito}
    </div>

    <div class="resumo-section-box">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">
        <h3 style="margin:0; font-size:1.05rem;">3. Checklist Interativo de Documentos e Evidências</h3>
        <span class="checklist-progress-pill" id="pill-progresso-passo5">
          ☑️ ${prontos} de ${total} em mãos
        </span>
      </div>
      <p style="margin:0 0 8px; font-size:0.86rem; color:var(--text-secondary);">
        Marque abaixo o que você já separou em casa. Ao enviar para o seu WhatsApp ou gerar PDF, a lista sairá organizada entre o que já está pronto e o que ainda falta providenciar — junto com o endereço da Defensoria acima:
      </p>

      <ul class="interactive-checklist" aria-label="Checklist de documentos para ${proc.titulo}">
        ${itens
      .map((doc, idx) => {
        const chave = `${proc.id}::${idx}`;
        const marcado = Boolean(state.checklistMarcados[chave]);
        return `
              <li
                class="checklist-item ${marcado ? 'checked' : ''}"
                data-check-row="${chave}"
              >
                <label class="checklist-label-left">
                  <input
                    type="checkbox"
                    data-check-input="${chave}"
                    data-check-proc="${proc.id}"
                    ${marcado ? 'checked' : ''}
                  />
                  <span class="checklist-item-text">${doc}</span>
                </label>
                <span
                  class="checklist-status-tag ${marcado ? 'status-ready' : 'status-pending'}"
                  data-check-badge="${chave}"
                >
                  ${marcado ? '✅ Já tenho em mãos' : '⏳ Falta providenciar'}
                </span>
              </li>
            `;
      })
      .join('')}
      </ul>
    </div>

    <div class="resumo-section-box">
      <h3 style="margin:0 0 6px; font-size:1.02rem;">4. 📝 Rascunho Opcional do seu Relato (para levar no papel ou no WhatsApp)</h3>
      <p style="margin:0 0 6px; font-size:0.84rem; color:var(--text-secondary);">
        Se preferir, escreva abaixo os fatos principais, datas e o que você gostaria de dizer ao Defensor Público. Este texto sai junto no seu WhatsApp/PDF. Procure pensar também sobre quais seriam possíveis soluções, como tornar mais exatamente verdadeiro e facilitar a agilidade sem ignorar o que importar.
      </p>
      <textarea
        id="textarea-relato-passo5"
        class="resumo-relato-textarea"
        placeholder="Opcional: Digite aqui datas, nomes, o que aconteceu e as dúvidas que não quer esquecer..."
      >${escaparHtml(state.relatoRascunhoUsuario)}</textarea>
    </div>

    <div style="margin:0 0 12px; padding:12px 14px; background:var(--color-dpe-bg); border:1px solid var(--border-color); border-left:4px solid #15803d; border-radius:10px; font-size:0.88rem; line-height:1.45;">
      <strong>💬 Dica prática — Envie este resumo para você mesma(o) no WhatsApp!</strong><br />
      Ao clicar no botão abaixo, escolha a conversa com o <strong>seu próprio número ("Você")</strong> no WhatsApp. Assim, você guarda no seu bolso — mesmo sem internet na hora — o endereço completo do órgão, os telefones, o seu relato e a lista de documentos para conferir com calma e chegar mais segura(o) ao atendimento.
    </div>

    <div class="passo5-export-bar">
      <button type="button" id="btn-passo4-ir-passo5" class="btn-primary">
        📄 Avançar para 5. Ver Resultado Final (WhatsApp / PDF) →
      </button>
      <button type="button" id="btn-passo5-whatsapp" class="btn-secondary">
        💬 Enviar direto no meu WhatsApp
      </button>
      <button type="button" id="btn-passo5-pdf" class="btn-secondary">
        🔐 Baixar PDF Seguro / Imprimir
      </button>
      <button type="button" id="btn-passo5-copy" class="btn-secondary">
        📋 Copiar Texto
      </button>
    </div>

    ${renderizarAccordionFalhaDefensoria()}
  `;

  // Voltar ao Passo 3 para definir cidade/GPS/CEP
  document.getElementById('btn-passo5-ir-passo3')?.addEventListener('click', () => {
    irParaPasso(3);
  });

  // Leitura em voz alta (TTS) do Passo 5
  document.getElementById('btn-tts-passo5')?.addEventListener('click', () => {
    const localFala = unidade
      ? `Unidade da Defensoria localizada: ${unidade.nome}. Endereço: ${unidade.endereco}. Telefone: ${unidade.telefone}.`
      : 'Ligue para o Disque 129 ou defina sua cidade no Passo 3.';
    lerTextoEmVozAlta(
      `Documentos necessários para ${proc.titulo}. ${localFala} ${ORIENTACOES_GERAIS_PREPARACAO.dicaRelatoEscrito} Lista de documentos: ${itens.join('. ')}.`
    );
  });

  // Eventos do Checklist Interativo no Passo 5
  container.querySelectorAll('[data-check-input]').forEach((checkbox) => {
    checkbox.addEventListener('change', (e) => {
      const chave = e.target.getAttribute('data-check-input');
      const marcado = Boolean(e.target.checked);
      state.checklistMarcados[chave] = marcado;

      const row = container.querySelector(`[data-check-row="${chave}"]`);
      const badge = container.querySelector(`[data-check-badge="${chave}"]`);
      if (row) row.classList.toggle('checked', marcado);
      if (badge) {
        badge.className = `checklist-status-tag ${marcado ? 'status-ready' : 'status-pending'}`;
        badge.textContent = marcado ? '✅ Já tenho em mãos' : '⏳ Falta providenciar';
      }

      const prog = obterProgressoChecklist(proc);
      const pill = document.getElementById('pill-progresso-passo5');
      if (pill) pill.textContent = `☑️ ${prog.prontos} de ${prog.total} em mãos`;

      renderizarBannerCasoSelecionado();
      atualizarResumosDos4Botoes();
    });
  });

  // Rascunho do relato sincronizado
  document.getElementById('textarea-relato-passo5')?.addEventListener('input', (e) => {
    state.relatoRascunhoUsuario = e.target.value;
  });

  // Avançar para o Passo 5 (Resultado Final para WhatsApp / PDF)
  document.getElementById('btn-passo4-ir-passo5')?.addEventListener('click', () => {
    irParaPasso(6);
  });

  // Botão WhatsApp (Documentos + Endereço da Defensoria localizado no Passo 3)
  document.getElementById('btn-passo5-whatsapp')?.addEventListener('click', () => {
    const textoZap = gerarTextoPlanoResumo(proc, obterUnidadeParaResumo());
    abrirLinkExternoBlindado(`https://api.whatsapp.com/send?text=${encodeURIComponent(textoZap)}`);
  });

  // Botão Imprimir / PDF (abre o cartão limpo de impressão)
  document.getElementById('btn-passo5-pdf')?.addEventListener('click', () => {
    abrirModalResumoCarteira(proc.id);
  });

  // Botão Copiar Texto
  document.getElementById('btn-passo5-copy')?.addEventListener('click', async () => {
    const texto = gerarTextoPlanoResumo(proc, obterUnidadeParaResumo());
    const btnCopy = document.getElementById('btn-passo5-copy');
    try {
      await navigator.clipboard.writeText(texto);
      if (btnCopy) {
        const original = btnCopy.textContent;
        btnCopy.textContent = '✅ Copiado (Documentos + Endereço)!';
        setTimeout(() => {
          btnCopy.textContent = original;
        }, 3000);
      }
    } catch {
      alert('Não foi possível copiar automaticamente. Use o botão WhatsApp ou Imprimir/PDF.');
    }
  });
}

/**
 * PASSO 5: Tela dedicada exibindo exatamente o resultado final que será enviado via WhatsApp ou PDF Seguro
 */
function renderizarPasso6ResultadoFinal() {
  const container = document.getElementById('conteudo-passo6-resultado');
  if (!container) return;

  const proc = TIPOS_PROCESSOS.find((p) => p.id === state.processoSelecionadoId);
  if (!proc) {
    container.innerHTML = `
      <div class="resumo-section-box">
        <p style="margin:0 0 10px;">Selecione primeiro o Público-Alvo (Passo 1) e o Tipo de Ação (Passo 2) para montar o seu resultado final.</p>
        <button type="button" class="btn-primary btn-sm" data-step-go="1">🧭 Ir para o Passo 1 →</button>
      </div>
    `;
    container.querySelector('[data-step-go]')?.addEventListener('click', () => irParaPasso(1));
    return;
  }

  const pub = PUBLICOS_ALVO.find((p) => p.id === state.publicoSelecionadoId);
  const esferaInfo = ESFERAS_INFO[proc.esfera] || ESFERAS_INFO.DPE;
  const unidade = obterUnidadeParaResumo();
  const linksInst = unidade ? obterLinksInstitucionaisUnidade(unidade) : null;
  const { total, prontos, itens } = obterProgressoChecklist(proc);
  const baseLegal = BASE_LEGAL_POR_PROCESSO[proc.id];
  const jusCaso = JUS_POSTULANDI_POR_PROCESSO[proc.id];
  const textoWhatsapp = gerarTextoPlanoResumo(proc, unidade);
  const distTexto =
    unidade && unidade.distanciaKm != null ? ` (Aprox. ${formatarDistancia(unidade.distanciaKm)} de distância)` : '';

  const itensJaTenho = [];
  const itensFaltaProvidenciar = [];
  itens.forEach((doc, idx) => {
    if (state.checklistMarcados[`${proc.id}::${idx}`]) {
      itensJaTenho.push(doc);
    } else {
      itensFaltaProvidenciar.push(doc);
    }
  });

  container.innerHTML = `
    <div style="margin:0 0 14px; padding:12px 14px; background:var(--color-dpe-bg); border:1px solid var(--border-color); border-left:4px solid #15803d; border-radius:10px; font-size:0.88rem; line-height:1.45;">
      <strong>💬 Dica prática — Envie este resultado para você mesma(o) no WhatsApp ou salve o PDF Seguro!</strong><br />
      Confira abaixo <strong>exatamente o conteúdo completo</strong> que será enviado na mensagem do WhatsApp ou salvo no seu PDF Seguro. Ao clicar no WhatsApp, envie para a conversa com o <strong>seu próprio número ("Você")</strong> para ter tudo no bolso mesmo sem internet.
    </div>

    <!-- Prévia Estruturada (O que sairá no PDF Seguro) -->
    <div class="resumo-card-sheet" style="margin-bottom:16px;">
      <div class="resumo-sheet-header">
        <span class="badge ${esferaInfo.badgeClass}">Órgão / Defensoria Indicada: ${esferaInfo.sigla}</span>
        <h3>📄 Prévia do Resultado Final (PDF Seguro)</h3>
        <p style="margin:0; font-size:0.84rem; color:var(--text-secondary);">
          Acesso à Justiça • Atendimento 100% Gratuito (CF/88 art. 5º, LXXIV e art. 134 • Disque 129)
        </p>
      </div>

      <div class="resumo-section-box">
        <h4>1. Situação, Base Legal e Órgão Competente</h4>
        ${pub ? `<p style="margin:0 0 4px;"><strong>Público-Alvo:</strong> ${pub.icone} ${pub.nome}</p>` : ''}
        <p style="margin:0 0 4px;"><strong>Tipo de Ação:</strong> ${proc.titulo} <em>(${proc.termoJuridico})</em></p>
        <p style="margin:0 0 4px;"><strong>Órgão Competente:</strong> ${esferaInfo.nome}</p>
        ${
          baseLegal
            ? `<p style="margin:4px 0 0; font-size:0.84rem;"><strong>⚖️ Leis Aplicáveis:</strong> ${baseLegal.leis}${
                baseLegal.prazoLimite ? `<br /><strong>⏳ Prazo-Limite:</strong> ${baseLegal.prazoLimite}` : ''
              }<br /><strong>💡 Orientação:</strong> ${baseLegal.esclarecimento}</p>`
            : ''
        }
      </div>

      <div class="resumo-section-box">
        <h4>2. Unidade Localizada para Atendimento / Denúncia</h4>
        ${
          unidade
            ? `
              <p style="margin:0 0 4px;"><strong>Unidade:</strong> ${unidade.nome}${distTexto}</p>
              <p style="margin:0 0 4px;"><strong>Endereço:</strong> ${unidade.endereco} (${unidade.cidade} - ${unidade.uf})</p>
              <p style="margin:0 0 4px;"><strong>Telefone:</strong> ${unidade.telefone}</p>
              ${unidade.horario ? `<p style="margin:0 0 4px;"><strong>Horário:</strong> ${unidade.horario}</p>` : ''}
              ${linksInst?.siteInstituicao ? `<p style="margin:0;"><strong>Site Oficial:</strong> ${linksInst.siteInstituicao}</p>` : ''}
            `
            : `<p style="margin:0;">Ligue gratuitamente para o <strong>Disque 129</strong> (Defensoria Pública) ou <strong>0800 644 4048</strong> (DPU).</p>`
        }
        ${
          state.ocorrenciaAmbiental?.uf
            ? `<p style="margin:6px 0 0; font-size:0.86rem;"><strong>⚠️ Local do Evento Ambiental (LC nº 140/2011):</strong> ${state.ocorrenciaAmbiental.cidade || 'Município não informado'} - ${state.ocorrenciaAmbiental.uf}</p>`
            : ''
        }
      </div>

      ${
        jusCaso
          ? `
            <div class="resumo-section-box" style="border-left:4px solid var(--color-dpu);">
              <h4>3. 🧑‍⚖️ Opção Autônoma (Sem Advogado): Jus Postulandi</h4>
              <p style="margin:0 0 4px;"><strong>Via Aplicável:</strong> ${jusCaso.via}</p>
              <p style="margin:0 0 4px;">${jusCaso.orientacao}</p>
              ${jusCaso.exigeCertificado ? `<p style="margin:0; font-size:0.84rem;"><strong>🔐 Certificado/Cadastro:</strong> ${jusCaso.exigeCertificado}</p>` : ''}
            </div>
          `
          : ''
      }

      <div class="resumo-section-box">
        <h4>Checklist de Documentos (${prontos} de ${total} marcados como prontos)</h4>
        ${
          itensJaTenho.length > 0
            ? `<strong style="display:block; margin-bottom:4px; color:var(--color-dpe-text);">✅ Já tenho em mãos (${itensJaTenho.length}):</strong>
               <ul style="margin:0 0 8px; padding-left:20px; font-size:0.86rem;">${itensJaTenho.map((d) => `<li>${d}</li>`).join('')}</ul>`
            : ''
        }
        ${
          itensFaltaProvidenciar.length > 0
            ? `<strong style="display:block; margin-bottom:4px; color:#b45309;">⏳ Falta providenciar (${itensFaltaProvidenciar.length}):</strong>
               <ul style="margin:0; padding-left:20px; font-size:0.86rem;">${itensFaltaProvidenciar.map((d) => `<li>${d}</li>`).join('')}</ul>`
            : '<p style="margin:0; font-weight:700; color:var(--color-dpe-text);">🎉 Todos os documentos do checklist foram marcados como prontos!</p>'
        }
      </div>

      <div class="resumo-section-box">
        <h4>Rascunho do seu Relato</h4>
        <p style="margin:0; white-space:pre-wrap; font-size:0.88rem;">${
          state.relatoRascunhoUsuario.trim()
            ? escaparHtml(state.relatoRascunhoUsuario.trim())
            : '<em>(Nenhum relato digitado no Passo 4 — se quiser adicionar, clique em "Editar Documentos / Relato" acima.)</em>'
        }</p>
      </div>
    </div>

    <!-- Prévia exata da mensagem que será enviada no WhatsApp -->
    <details class="clean-accordion" open style="margin-bottom:16px;">
      <summary>
        <span>💬 <strong>Prévia exata do texto que será enviado no WhatsApp</strong></span>
        <span class="accordion-hint">Ocultar / expandir</span>
      </summary>
      <div style="margin-top:8px;">
        <pre style="margin:0; padding:12px; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:8px; font-family:inherit; font-size:0.84rem; line-height:1.45; white-space:pre-wrap; word-break:break-word; max-height:320px; overflow-y:auto;">${escaparHtml(textoWhatsapp)}</pre>
      </div>
    </details>

    <!-- Painel de Senha Opcional para o PDF Seguro (AES-128-CBC) -->
    <div style="margin:0 0 14px; padding:12px 14px; background:var(--bg-surface-alt); border:1px solid var(--border-color); border-radius:10px;">
      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:6px;">
        <label for="input-senha-pdf-passo6" style="font-size:0.85rem; font-weight:700;">
          🔐 Senha opcional para criptografar o PDF (AES-128-CBC):
        </label>
        <input
          type="password"
          id="input-senha-pdf-passo6"
          autocomplete="new-password"
          placeholder="Deixe vazio para PDF sem senha..."
          style="flex:1; min-width:190px; padding:6px 10px; border-radius:8px; border:1px solid var(--border-strong); background:var(--bg-surface); color:var(--text-primary); font-size:0.85rem;"
        />
        <button type="button" id="btn-toggle-senha-pdf-passo6" class="btn-secondary btn-sm" aria-label="Mostrar ou ocultar senha do PDF">
          👁️
        </button>
      </div>
      <p style="margin:0; font-size:0.79rem; color:var(--text-secondary); line-height:1.4;">
        🛡️ <strong>PDF Seguro:</strong> gerado 100% no seu aparelho, sem metadados rastreáveis (sem URL, autor, data ou SO), sem JavaScript embutido e com nome neutro (<code>documento-resumo.pdf</code>). Use senha se estiver em aparelho compartilhado; deixe sem senha se for anexar em sistemas judiciais.
      </p>
    </div>

    <div class="passo5-export-bar">
      <button type="button" id="btn-passo6-whatsapp" class="btn-primary">
        💬 Enviar Resultado no meu WhatsApp
      </button>
      <button type="button" id="btn-passo6-pdf-seguro" class="btn-primary" style="background:#0f766e;">
        🔐 Baixar PDF Seguro
      </button>
      <button type="button" id="btn-passo6-print" class="btn-secondary">
        🖨️ Imprimir em Papel
      </button>
      <button type="button" id="btn-passo6-copy" class="btn-secondary">
        📋 Copiar Texto Completo
      </button>
    </div>
  `;

  const inputSenha = document.getElementById('input-senha-pdf-passo6');
  document.getElementById('btn-toggle-senha-pdf-passo6')?.addEventListener('click', () => {
    if (inputSenha) inputSenha.type = inputSenha.type === 'password' ? 'text' : 'password';
  });

  document.getElementById('btn-passo6-whatsapp')?.addEventListener('click', () => {
    abrirLinkExternoBlindado(`https://api.whatsapp.com/send?text=${encodeURIComponent(textoWhatsapp)}`);
  });

  document.getElementById('btn-passo6-print')?.addEventListener('click', () => {
    abrirModalResumoCarteira(proc.id);
    setTimeout(() => window.print(), 120);
  });

  const btnPdf = document.getElementById('btn-passo6-pdf-seguro');
  btnPdf?.addEventListener('click', async () => {
    const senha = inputSenha ? inputSenha.value.trim() : '';
    const secoes = [
      {
        titulo: '1. Situacao, Base Legal e Orgao Competente',
        linhas: [
          pub ? `Publico-Alvo: ${pub.nome}` : '',
          `Tipo de Acao: ${proc.titulo} (${proc.termoJuridico})`,
          `Orgao Competente: ${esferaInfo.nome}`,
          baseLegal ? `Leis Aplicaveis: ${baseLegal.leis}` : '',
          baseLegal?.prazoLimite ? `Prazo-Limite: ${baseLegal.prazoLimite}` : '',
          baseLegal?.esclarecimento ? `Orientacao: ${baseLegal.esclarecimento}` : ''
        ].filter(Boolean)
      },
      {
        titulo: '2. Unidade Localizada para Atendimento / Denuncia',
        linhas: unidade
          ? [
              `Unidade: ${unidade.nome}${distTexto}`,
              `Endereco: ${unidade.endereco} (${unidade.cidade} - ${unidade.uf})`,
              `Telefone: ${unidade.telefone}`,
              unidade.horario ? `Horario: ${unidade.horario}` : '',
              linksInst?.siteInstituicao ? `Portal Oficial: ${linksInst.siteInstituicao}` : ''
            ].filter(Boolean)
          : ['Ligue gratuitamente para o Disque 129 (Defensoria Publica) ou 0800 644 4048 (DPU).']
      }
    ];

    if (state.ocorrenciaAmbiental?.uf) {
      secoes.push({
        titulo: '2.1 Local do Evento Ambiental (Competencia LC 140/2011)',
        linhas: [
          `Local da Ocorrencia: ${state.ocorrenciaAmbiental.cidade || 'Municipio nao informado'} - ${state.ocorrenciaAmbiental.uf}`
        ]
      });
    }

    if (jusCaso) {
      secoes.push({
        titulo: '3. Opcao Autonoma (Sem Advogado): Jus Postulandi',
        linhas: [
          `Via Aplicavel: ${jusCaso.via}`,
          jusCaso.orientacao,
          jusCaso.exigeCertificado ? `Certificado/Cadastro: ${jusCaso.exigeCertificado}` : ''
        ].filter(Boolean)
      });
    }

    secoes.push({
      titulo: `Checklist de Documentos (${prontos} de ${total} marcados como prontos)`,
      linhas: [
        ...itensJaTenho.map((d) => `[JA TENHO] ${d}`),
        ...itensFaltaProvidenciar.map((d) => `[FALTA PROVIDENCIAR] ${d}`)
      ]
    });

    secoes.push({
      titulo: 'Rascunho do Relato do Cidadao / Cidada',
      linhas: [
        state.relatoRascunhoUsuario.trim() ||
          '(Espaco reservado para anotar a mao datas, fatos principais, nomes e duvidas antes do atendimento.)'
      ]
    });

    const originalLabel = btnPdf.textContent;
    try {
      btnPdf.disabled = true;
      btnPdf.textContent = senha ? '🔐 Criptografando PDF (AES-128)...' : '📄 Gerando PDF Seguro...';
      await baixarPdfSeguro({
        titulo: 'Resumo para Atendimento — Acesso a Justica',
        subtitulo: 'Atendimento 100% Gratuito (CF/88 art. 5o, LXXIV e art. 134 • Disque 129) • Gerado localmente sem metadados',
        secoes,
        senhaUsuario: senha,
        nomeArquivo: 'documento-resumo.pdf'
      });
      if (inputSenha) {
        inputSenha.value = '';
        inputSenha.type = 'password';
      }
      btnPdf.textContent = senha ? '✅ PDF Criptografado Baixado!' : '✅ PDF Seguro Baixado!';
      setTimeout(() => {
        btnPdf.textContent = originalLabel;
        btnPdf.disabled = false;
      }, 2800);
    } catch (err) {
      console.error('Erro ao gerar PDF seguro:', err);
      btnPdf.textContent = originalLabel;
      btnPdf.disabled = false;
      alert('Não foi possível gerar o PDF seguro neste navegador. Use o botão "Imprimir em Papel".');
    }
  });

  document.getElementById('btn-passo6-copy')?.addEventListener('click', async () => {
    const btnCopy = document.getElementById('btn-passo6-copy');
    try {
      await navigator.clipboard.writeText(textoWhatsapp);
      if (btnCopy) {
        const original = btnCopy.textContent;
        btnCopy.textContent = '✅ Texto Completo Copiado!';
        setTimeout(() => {
          btnCopy.textContent = original;
        }, 3000);
      }
    } catch {
      alert('Não foi possível copiar automaticamente. Use o botão WhatsApp ou PDF Seguro.');
    }
  });
}

function abrirModalResumoCarteira(processoIdOpcional = null, unidadeIdOpcional = null) {
  const modal = document.getElementById('modal-resumo-carteira');
  const corpo = document.getElementById('area-impressao-resumo');
  if (!modal || !corpo) return;

  const procId = processoIdOpcional || state.processoSelecionadoId;
  const proc = TIPOS_PROCESSOS.find((p) => p.id === procId) || TIPOS_PROCESSOS[0];
  const pub = PUBLICOS_ALVO.find((p) => p.id === state.publicoSelecionadoId);
  const esferaInfo = ESFERAS_INFO[proc.esfera] || ESFERAS_INFO.DPE;
  const unidade = obterUnidadeParaResumo(unidadeIdOpcional);
  const { total, prontos, itens } = obterProgressoChecklist(proc);

  const itensJaTenho = [];
  const itensFaltaProvidenciar = [];
  itens.forEach((doc, idx) => {
    if (state.checklistMarcados[`${proc.id}::${idx}`]) {
      itensJaTenho.push(doc);
    } else {
      itensFaltaProvidenciar.push(doc);
    }
  });

  const linksInst = unidade ? obterLinksInstitucionaisUnidade(unidade) : null;
  const baseLegal = BASE_LEGAL_POR_PROCESSO[proc.id];
  const jusCaso = JUS_POSTULANDI_POR_PROCESSO[proc.id];
  const distTexto =
    unidade && unidade.distanciaKm != null
      ? ` (Aprox. ${formatarDistancia(unidade.distanciaKm)} de distância)`
      : '';
  const textoRelatoImpresso = state.relatoRascunhoUsuario.trim()
    ? escaparHtml(state.relatoRascunhoUsuario.trim())
    : '(Espaço reservado para anotar à mão datas, fatos principais, nomes e dúvidas antes do atendimento)';

  corpo.innerHTML = `
    <div class="resumo-card-sheet">
      <div class="resumo-sheet-header">
        <span class="badge ${esferaInfo.badgeClass}">Defensoria Indicada: ${esferaInfo.sigla}</span>
        <h3>Resumo para Atendimento na Defensoria Pública</h3>
        <p style="margin:0; font-size:0.85rem; color:var(--text-secondary);">
          Gerado em Acesso à Justiça (Projeto Defensoras Populares — SAJU/MJSP, Fiocruz e IFF) • Atendimento 100% Gratuito (CF/88 art. 5º, LXXIV e art. 134 • Disque 129)
        </p>
      </div>

      <div class="resumo-section-box">
        <h4>1. Qual é o Caso, Base Legal e Qual Defensoria Procurar</h4>
        ${pub ? `<p style="margin:0 0 4px;"><strong>Público-Alvo:</strong> ${pub.icone} ${pub.nome}</p>` : ''}
        <p style="margin:0 0 4px;"><strong>Tipo de Ação:</strong> ${proc.titulo} <em>(${proc.termoJuridico})</em></p>
        <p style="margin:0 0 4px;"><strong>Órgão Competente:</strong> ${esferaInfo.nome}</p>
        ${baseLegal
      ? `<p style="margin:4px 0 0; font-size:0.84rem;"><strong>⚖️ Leis Aplicáveis:</strong> ${baseLegal.leis}${baseLegal.prazoLimite
        ? `<br /><strong>⏳ Prazo-Limite:</strong> ${baseLegal.prazoLimite}`
        : ''
      }<br /><strong>💡 Orientação à Vítima/Cidadão:</strong> ${baseLegal.esclarecimento}</p>`
      : ''
    }
      </div>

      ${jusCaso
      ? `<div class="resumo-section-box" style="border-left:4px solid #0284c7;">
              <h4>🧑‍⚖️ Opção Autônoma (Sem Advogado): Jus Postulandi pelo PJe</h4>
              <p style="margin:0 0 4px; font-size:0.85rem;"><strong>Via legal aplicável a este caso:</strong> ${jusCaso.via}</p>
              <p style="margin:0 0 4px; font-size:0.85rem;">${jusCaso.orientacao}</p>
              <p style="margin:0; font-size:0.83rem;">
                ${(() => {
                  const ufPdf =
                    (state.ufSelecionada && SISTEMA_JUDICIAL_POR_UF[state.ufSelecionada] ? state.ufSelecionada : '') ||
                    (unidade?.uf && SISTEMA_JUDICIAL_POR_UF[unidade.uf] ? unidade.uf : '');
                  const sPdf = ufPdf ? SISTEMA_JUDICIAL_POR_UF[ufPdf] : null;
                  return sPdf
                    ? `<strong>📍 Sistema Digital no seu Estado (${sPdf.estado} — ${ufPdf}):</strong> Justiça Estadual (${sPdf.tjSigla}): <strong>${sPdf.tjSistemas}</strong> (${sPdf.tjUrl}) • Justiça Federal (${sPdf.trfSigla}): <strong>${sPdf.trfSistema}</strong> (${sPdf.trfUrl}) • Trabalho: <strong>PJe-JT</strong>.<br />`
                    : '';
                })()}
                <strong>Acesso Digital (PJe, eproc, e-SAJ e PROJUDI):</strong> Exige cadastro prévio validado no Tribunal (ou Gov.br Prata/Ouro quando habilitado) ou Certificado Digital (ICP-Brasil e-CPF). Sem certificado, utilize a <strong>Atermação Gratuita</strong> (presencial ou online) do Tribunal do seu Estado/TRF/TRT.<br />
                <strong>Ajuda Oficial PJe:</strong> ${JUS_POSTULANDI_PJE_INFO.pjeAjudaUrl} &nbsp;|&nbsp; <strong>Portal Unificado:</strong> ${JUS_POSTULANDI_PJE_INFO.jusBrUrl}
              </p>
            </div>`
      : ''
    }

      <div class="resumo-section-box">
        <h4>2. Endereço e Contato da Unidade de Referência</h4>
        ${unidade
      ? `
              <p style="margin:0 0 4px;"><strong>Unidade:</strong> ${unidade.nome}${distTexto}</p>
              <p style="margin:0 0 4px;"><strong>Instituição:</strong> ${linksInst?.instituicaoNome || unidade.instituicao}</p>
              <p style="margin:0 0 4px;">📍 <strong>Endereço:</strong> ${unidade.endereco}</p>
              <p style="margin:0 0 4px;">📞 <strong>Telefone / Disque:</strong> ${unidade.telefone} &nbsp;|&nbsp; 🕒 <strong>Horário:</strong> ${unidade.horario}</p>
              <p style="margin:0;">🌐 <strong>Site Oficial:</strong> ${unidade.site || linksInst?.siteInstituicao}</p>
            `
      : `
              <p style="margin:0;">Ligue gratuitamente para <strong>129</strong> (Defensorias Estaduais) ou <strong>0800 644 4048 / WhatsApp (61) 3318-7617</strong> (Defensoria da União - DPU) ou selecione sua cidade no Passo 3 para incluir o endereço exato.</p>
            `
    }
      </div>

      <div class="resumo-section-box">
        <h4>3. Checklist de Documentos e Evidências (${prontos} de ${total} já em mãos)</h4>
        ${itensFaltaProvidenciar.length > 0
      ? `
              <strong style="display:block; color:#b45309; margin:6px 0 4px;">⏳ Falta providenciar / separar (${itensFaltaProvidenciar.length}):</strong>
              <ul style="margin:0 0 10px; padding-left:20px;">
                ${itensFaltaProvidenciar.map((d) => `<li>[ ] ${d}</li>`).join('')}
              </ul>
            `
      : `<p style="margin:4px 0; color:var(--color-success); font-weight:700;">🎉 Parabéns! Você marcou que já tem todos os ${total} itens em mãos.</p>`
    }
        ${itensJaTenho.length > 0
      ? `
              <strong style="display:block; color:var(--color-success); margin:6px 0 4px;">✅ Já tenho em mãos (${itensJaTenho.length}):</strong>
              <ul style="margin:0; padding-left:20px;">
                ${itensJaTenho.map((d) => `<li>[x] ${d}</li>`).join('')}
              </ul>
            `
      : ''
    }
      </div>

      <div class="resumo-section-box">
        <h4>4. 📝 Seu Relato Escrito (O que você gostaria de expressar na Defensoria)</h4>
        <p style="margin:0 0 6px; font-size:0.84rem; color:var(--text-secondary);">
          Recomendamos escrever num papel antes de ir (ou digitar abaixo para sair na sua impressão/WhatsApp) os fatos principais, datas e tudo o que você deseja explicar ao Defensor Público. <em>(Este texto fica somente no seu aparelho e nunca é enviado a nenhum servidor).</em>
        </p>
        <textarea
          id="textarea-relato-resumo"
          class="resumo-relato-textarea"
          placeholder="Opcional: Digite aqui um lembrete com as datas, o que aconteceu e suas dúvidas para imprimir ou enviar para o seu WhatsApp..."
        >${escaparHtml(state.relatoRascunhoUsuario)}</textarea>
        <div id="print-relato-mirror" class="print-only-relato">${textoRelatoImpresso}</div>
      </div>
    </div>
  `;

  const textarea = document.getElementById('textarea-relato-resumo');
  const printMirror = document.getElementById('print-relato-mirror');
  textarea?.addEventListener('input', (e) => {
    state.relatoRascunhoUsuario = e.target.value;
    const txtPasso5 = document.getElementById('textarea-relato-passo5');
    if (txtPasso5) txtPasso5.value = state.relatoRascunhoUsuario;
    if (printMirror) {
      printMirror.textContent = state.relatoRascunhoUsuario.trim()
        ? state.relatoRascunhoUsuario.trim()
        : '(Espaço reservado para anotar à mão datas, fatos principais, nomes e dúvidas antes do atendimento)';
    }
  });

  const inputSenhaPdf = document.getElementById('input-senha-pdf');
  const btnToggleSenhaPdf = document.getElementById('btn-toggle-senha-pdf');
  if (inputSenhaPdf) {
    inputSenhaPdf.value = '';
    inputSenhaPdf.type = 'password';
  }
  if (btnToggleSenhaPdf && inputSenhaPdf) {
    btnToggleSenhaPdf.onclick = () => {
      inputSenhaPdf.type = inputSenhaPdf.type === 'password' ? 'text' : 'password';
    };
  }

  const btnPdfSeguro = document.getElementById('btn-resumo-pdf-seguro');
  if (btnPdfSeguro) {
    btnPdfSeguro.onclick = async () => {
      const senha = inputSenhaPdf ? inputSenhaPdf.value.trim() : '';
      const secoes = [
        {
          titulo: '1. Situacao, Base Legal e Orgao Competente',
          linhas: [
            pub ? `Publico-Alvo: ${pub.nome}` : '',
            `Tipo de Acao: ${proc.titulo} (${proc.termoJuridico})`,
            `Orgao Competente: ${esferaInfo.nome}`,
            baseLegal ? `Leis Aplicaveis: ${baseLegal.leis}` : '',
            baseLegal?.prazoLimite ? `Prazo-Limite: ${baseLegal.prazoLimite}` : '',
            baseLegal?.esclarecimento ? `Orientacao: ${baseLegal.esclarecimento}` : ''
          ].filter(Boolean)
        },
        {
          titulo: '2. Unidade Localizada para Atendimento / Denuncia',
          linhas: unidade
            ? [
                `Unidade: ${unidade.nome}${distTexto}`,
                `Endereco: ${unidade.endereco} (${unidade.cidade} - ${unidade.uf})`,
                `Telefone: ${unidade.telefone}`,
                unidade.horario ? `Horario: ${unidade.horario}` : '',
                linksInst?.siteInstituicao ? `Portal Oficial: ${linksInst.siteInstituicao}` : ''
              ].filter(Boolean)
            : ['Ligue gratuitamente para o Disque 129 (Defensoria Publica) ou 0800 644 4048 (DPU).']
        }
      ];

      if (state.ocorrenciaAmbiental?.uf) {
        secoes.push({
          titulo: '2.1 Local do Evento Ambiental (Competencia LC 140/2011)',
          linhas: [
            `Local da Ocorrencia: ${state.ocorrenciaAmbiental.cidade || 'Municipio nao informado'} - ${state.ocorrenciaAmbiental.uf}`
          ]
        });
      }

      if (jusCaso) {
        secoes.push({
          titulo: '3. Opcao Autonoma (Sem Advogado): Jus Postulandi',
          linhas: [
            `Via Aplicavel: ${jusCaso.via}`,
            jusCaso.orientacao,
            jusCaso.exigeCertificado ? `Certificado/Cadastro: ${jusCaso.exigeCertificado}` : ''
          ].filter(Boolean)
        });
      }

      secoes.push({
        titulo: `Checklist de Documentos (${prontos} de ${total} marcados como prontos)`,
        linhas: [
          ...itensJaTenho.map((d) => `[JA TENHO] ${d}`),
          ...itensFaltaProvidenciar.map((d) => `[FALTA PROVIDENCIAR] ${d}`)
        ]
      });

      secoes.push({
        titulo: 'Rascunho do Relato do Cidadao / Cidada',
        linhas: [
          state.relatoRascunhoUsuario.trim() ||
            '(Espaco reservado para anotar a mao datas, fatos principais, nomes e duvidas antes do atendimento.)'
        ]
      });

      const originalLabel = btnPdfSeguro.textContent;
      try {
        btnPdfSeguro.disabled = true;
        btnPdfSeguro.textContent = senha ? '🔐 Criptografando PDF (AES-128)...' : '📄 Gerando PDF Seguro...';
        await baixarPdfSeguro({
          titulo: 'Resumo para Atendimento — Acesso a Justica',
          subtitulo: 'Atendimento 100% Gratuito (CF/88 art. 5o, LXXIV e art. 134 • Disque 129) • Gerado localmente sem metadados',
          secoes,
          senhaUsuario: senha,
          nomeArquivo: 'documento-resumo.pdf'
        });
        // Limpa imediatamente a senha do campo da tela
        if (inputSenhaPdf) {
          inputSenhaPdf.value = '';
          inputSenhaPdf.type = 'password';
        }
        btnPdfSeguro.textContent = senha ? '✅ PDF Criptografado Baixado!' : '✅ PDF Seguro Baixado!';
        setTimeout(() => {
          btnPdfSeguro.textContent = originalLabel;
          btnPdfSeguro.disabled = false;
        }, 2800);
      } catch (err) {
        console.error('Erro ao gerar PDF seguro:', err);
        btnPdfSeguro.textContent = originalLabel;
        btnPdfSeguro.disabled = false;
        alert('Não foi possível gerar o PDF seguro neste navegador. Use o botão "Imprimir em Papel".');
      }
    };
  }

  document.getElementById('btn-resumo-print').onclick = () => {
    window.print();
  };

  document.getElementById('btn-resumo-whatsapp').onclick = () => {
    const textoZap = gerarTextoPlanoResumo(proc, unidade);
    abrirLinkExternoBlindado(`https://api.whatsapp.com/send?text=${encodeURIComponent(textoZap)}`);
  };

  document.getElementById('btn-resumo-copy').onclick = async () => {
    const texto = gerarTextoPlanoResumo(proc, unidade);
    const btnCopy = document.getElementById('btn-resumo-copy');
    try {
      await navigator.clipboard.writeText(texto);
      if (btnCopy) {
        const original = btnCopy.textContent;
        btnCopy.textContent = '✅ Resumo Copiado!';
        setTimeout(() => {
          btnCopy.textContent = original;
        }, 3000);
      }
    } catch {
      alert('Não foi possível copiar automaticamente. Use o botão Imprimir/PDF ou WhatsApp.');
    }
  };

  modal.hidden = false;
  document.getElementById('btn-close-resumo')?.focus();
}

/* ==========================================================================
   9. Compartilhamento Social Cidadão (Blindado com noopener/noreferrer)
   ========================================================================== */
function configurarCompartilhamentoSocial() {
  const feedbackEl = document.getElementById('share-feedback-msg');

  function obterDadosCompartilhamento() {
    // Usa sempre a URL raiz limpa (sem parâmetros de consulta) para nunca vazar o que o usuário estava olhando
    const url = window.location.href.startsWith('http')
      ? window.location.origin + window.location.pathname
      : '';
    const titulo = 'Acesso à Justiça — Guia, Mapa das Defensorias, Jus Postulandi (PJe) e Observatórios';
    const texto =
      'Conheça o Acesso à Justiça (Projeto Defensoras Populares / Antes que Aconteça — SAJU/MJSP, Fiocruz, SUS/MS e Governo do Brasil): guia gratuito passo a passo sobre Defensorias Públicas, Ministério Público, Órgãos Ambientais e Jus Postulandi no PJe.';
    const textoCompleto = url ? `${texto} ${url}` : texto;
    return { url, titulo, texto, textoCompleto };
  }

  function mostrarAvisoShare(msg) {
    if (!feedbackEl) return;
    feedbackEl.textContent = msg;
    feedbackEl.hidden = false;
    setTimeout(() => {
      feedbackEl.hidden = true;
    }, 6000);
  }

  async function copiarLinkParaAreaDeTransferencia(msgSucesso) {
    const { textoCompleto } = obterDadosCompartilhamento();
    try {
      await navigator.clipboard.writeText(textoCompleto);
      mostrarAvisoShare(msgSucesso);
    } catch {
      mostrarAvisoShare(`Copie e envie este link: ${textoCompleto}`);
    }
  }

  document.querySelectorAll('[data-share-net]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const rede = btn.getAttribute('data-share-net');
      const { url, texto, textoCompleto } = obterDadosCompartilhamento();

      if (rede === 'whatsapp') {
        abrirLinkExternoBlindado(
          `https://api.whatsapp.com/send?text=${encodeURIComponent(textoCompleto)}`
        );
      } else if (rede === 'facebook') {
        abrirLinkExternoBlindado(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(texto)}`
        );
      } else if (rede === 'telegram') {
        abrirLinkExternoBlindado(
          `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(texto)}`
        );
      } else if (rede === 'x') {
        abrirLinkExternoBlindado(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(texto)}&url=${encodeURIComponent(url)}`
        );
      } else if (rede === 'linkedin') {
        abrirLinkExternoBlindado(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
        );
      } else if (rede === 'email') {
        const assuntoEmail =
          'Acesso à Justiça — Guia Gratuito de Defensorias Públicas, Direitos, Meio Ambiente e Jus Postulandi';
        const corpoEmail = [
          'Olá!',
          '',
          'Estou compartilhando o guia gratuito "Acesso à Justiça" (resultado do Projeto Defensoras Populares e da rede Antes que Aconteça — SAJU/MJSP, Fiocruz/IFF, SUS, Ministério da Saúde e Governo do Brasil).',
          '',
          'Com ele, qualquer pessoa pode, em poucos passos e em linguagem simples:',
          '• Descobrir seus direitos e qual órgão procurar (Defensoria Estadual DPE/DF, Defensoria da União DPU, Ministério Público ou Órgãos Ambientais);',
          '• Localizar no mapa a unidade mais próxima da sua cidade (capitais, interior e fronteiras);',
          '• Consultar como acessar a Justiça sem advogado pelo Jus Postulandi (PJe, eproc, e-SAJ e PROJUDI por Estado);',
          '• Registrar denúncias digitais (inclusive ambientais e de direitos humanos) e consultar observatórios;',
          '• Separar o checklist de documentos e gerar um resumo pronto para WhatsApp ou PDF.',
          '',
          'O serviço da Defensoria Pública é 100% gratuito (Disque 129), o guia não coleta dados pessoais (LGPD) e funciona inclusive offline.',
          '',
          `Acesse aqui: ${url}`,
          '',
          'Sinta-se à vontade para repassar este e-mail para quem possa precisar!'
        ].join('\n');
        window.location.href = `mailto:?subject=${encodeURIComponent(assuntoEmail)}&body=${encodeURIComponent(corpoEmail)}`;
        mostrarAvisoShare(
          '✉️ Abrindo o programa de e-mail do seu dispositivo com a mensagem de divulgação pronta para envio.'
        );
      } else if (rede === 'instagram') {
        if (navigator.share) {
          try {
            await navigator.share({ title: 'Defensoras Populares', text: texto, url });
            return;
          } catch {
            // fallback abaixo
          }
        }
        await copiarLinkParaAreaDeTransferencia(
          '✅ Mensagem e link copiados! Agora é só colar no seu Direct, Story ou Bio do Instagram.'
        );
        abrirLinkExternoBlindado('https://www.instagram.com/');
      }
    });
  });

  document.getElementById('btn-share-native')?.addEventListener('click', async () => {
    const { titulo, texto, url } = obterDadosCompartilhamento();
    if (navigator.share) {
      try {
        await navigator.share({ title: titulo, text: texto, url });
        return;
      } catch {
        // usuário cancelou
      }
    }
    await copiarLinkParaAreaDeTransferencia(
      '✅ Link e mensagem copiados para a área de transferência! Cole em qualquer rede social ou grupo.'
    );
  });
}

/* ==========================================================================
   10. Eventos Gerais da Interface e Modal de Configurações
   ========================================================================== */
function configurarEventos() {
  // Alternadores rápidos de Modo de Navegação (Web / Fluxo Guiado / Abas)
  document.querySelectorAll('[data-set-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const novoModo = btn.getAttribute('data-set-mode');
      state.appMode = novoModo;
      salvarPreferencias();
      aplicarModoEProgresso();
    });
  });

  // Botão "← Voltar" da barra superior da FSM
  document.getElementById('btn-fsm-voltar')?.addEventListener('click', () => {
    fsm.voltar(state);
    aplicarModoEProgresso(true);
  });

  // Botão "ℹ️ Sobre o Projeto" no cabeçalho (leva ao estado INTRO)
  document.getElementById('btn-ver-intro')?.addEventListener('click', () => {
    fsm.transicionar('INTRO', state);
    aplicarModoEProgresso(true);
  });

  // Botões auxiliares de avançar/voltar etapa
  document.querySelectorAll('[data-step-go]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const stepAlvo = Number(btn.getAttribute('data-step-go'));
      irParaPasso(stepAlvo);
    });
  });

  // Botão reiniciar / trocar público
  document.getElementById('btn-limpar-publico')?.addEventListener('click', () => {
    state.publicoSelecionadoId = null;
    state.processoSelecionadoId = null;
    fsm.reiniciar(false);
    aplicarModoEProgresso(true);
    anunciarAria('Triagem reiniciada. Escolha quem precisa de ajuda jurídica gratuita.');
  });

  // Botão LGPD "🧹 Limpar Meus Rastros"
  document.getElementById('btn-clear-privacy')?.addEventListener('click', limparTodosOsRastrosLGPD);

  // Busca de processos e filtro de esfera
  const inputBuscaProc = document.getElementById('input-busca-processo');
  const aoFiltrarProcesso = (e) => {
    state.termoBuscaProcesso = e.target.value;
    renderizarProcessos();
  };
  inputBuscaProc?.addEventListener('input', aoFiltrarProcesso);
  inputBuscaProc?.addEventListener('search', aoFiltrarProcesso);

  document.getElementById('select-filtro-esfera')?.addEventListener('change', (e) => {
    state.esferaFiltro = e.target.value;
    renderizarProcessos();
    renderizarUnidadesEMapa(false);
    renderizarPasso5Documentos();
  });

  // Filtro de observatórios (Passo 4)
  document.getElementById('select-filtro-observatorios')?.addEventListener('change', (e) => {
    state.filtroObservatorios = e.target.value;
    renderizarObservatoriosEDenuncias();
  });

  // Busca por CEP com validação inline
  configurarValidacaoInlineCEP();
  // Painel separado: Local onde o evento ambiental ocorreu (Passo 3.1)
  configurarOcorrenciaAmbiental();

  // Busca de UF e Cidade (IBGE)
  document.getElementById('select-uf')?.addEventListener('change', (e) => {
    aoMudarUF(e.target.value);
  });

  // Dispara automaticamente a busca assim que o usuário escolhe uma cidade do <datalist> ou termina de digitar
  document.getElementById('input-cidade')?.addEventListener('change', (e) => {
    if (e.target.value.trim().length >= 3) {
      executarBuscaCidade();
    }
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

  // Faixa de Emergência e Lista Completa de Telefones expansíveis
  const btnToggleEmergency = document.getElementById('btn-toggle-emergency');
  const emergencyPanel = document.getElementById('emergency-panel');
  const btnCloseEmergency = document.getElementById('btn-close-emergency');
  const btnTogglePhones = document.getElementById('btn-toggle-phones');
  const phonesPanel = document.getElementById('phones-panel');
  const btnClosePhones = document.getElementById('btn-close-phones');

  const setPhonesOpen = (abrir) => {
    if (!phonesPanel || !btnTogglePhones) return;
    phonesPanel.hidden = !abrir;
    btnTogglePhones.setAttribute('aria-expanded', String(abrir));
    const hint = btnTogglePhones.querySelector('.phones-toggle-hint');
    if (hint) hint.textContent = abrir ? 'Ocultar lista ▴' : 'Lista completa ▾';
  };

  const setEmergencyOpen = (abrir) => {
    if (!emergencyPanel || !btnToggleEmergency) return;
    if (abrir) setPhonesOpen(false);
    emergencyPanel.hidden = !abrir;
    btnToggleEmergency.setAttribute('aria-expanded', String(abrir));
    const hint = btnToggleEmergency.querySelector('.emergency-toggle-hint');
    if (hint) hint.textContent = abrir ? 'Ocultar ▴' : 'Ver por situação ▾';
  };

  btnToggleEmergency?.addEventListener('click', () => {
    setEmergencyOpen(Boolean(emergencyPanel?.hidden));
  });
  btnCloseEmergency?.addEventListener('click', () => {
    setEmergencyOpen(false);
    btnToggleEmergency?.focus();
  });

  btnTogglePhones?.addEventListener('click', () => {
    const abrir = Boolean(phonesPanel?.hidden);
    if (abrir) setEmergencyOpen(false);
    setPhonesOpen(abrir);
  });
  btnClosePhones?.addEventListener('click', () => {
    setPhonesOpen(false);
    btnTogglePhones?.focus();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (emergencyPanel && !emergencyPanel.hidden) {
        setEmergencyOpen(false);
        btnToggleEmergency?.focus();
      }
      if (phonesPanel && !phonesPanel.hidden) {
        setPhonesOpen(false);
        btnTogglePhones?.focus();
      }
    }
  });

  // Controles de Acessibilidade (dentro de Configurações)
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

  // Compartilhamento social
  configurarCompartilhamentoSocial();

  // Modal de Resumo / Carteira (Documentos + Endereço)
  const modalResumo = document.getElementById('modal-resumo-carteira');
  const btnCloseResumo = document.getElementById('btn-close-resumo');
  btnCloseResumo?.addEventListener('click', () => {
    if (modalResumo) modalResumo.hidden = true;
  });
  modalResumo?.addEventListener('click', (e) => {
    if (e.target === modalResumo) modalResumo.hidden = true;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalResumo && !modalResumo.hidden) {
      modalResumo.hidden = true;
    }
  });

  // Modal de Configurações do Aplicativo
  const modal = document.getElementById('modal-configuracoes');
  const btnOpenModal = document.getElementById('btn-open-settings');
  const btnCloseModal = document.getElementById('btn-close-settings');
  const btnSaveModal = document.getElementById('btn-save-settings');

  function abrirModalConfiguracoes() {
    if (!modal) return;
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
    const checkSigilo = document.getElementById('check-modo-sigilo');
    if (checkTts) checkTts.checked = state.autoTts;
    if (checkSigilo) checkSigilo.checked = state.modoSigiloMaximo;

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

  function executarSaidaRapidaSeguranca() {
    limparTodosOsRastrosLGPD();
    // Substitui imediatamente a entrada atual do histórico por uma página neutra
    window.location.replace('https://www.google.com');
  }

  document.getElementById('btn-quick-exit')?.addEventListener('click', executarSaidaRapidaSeguranca);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && e.shiftKey) {
      e.preventDefault();
      executarSaidaRapidaSeguranca();
      return;
    }
    if (e.key === 'Escape' && modal && !modal.hidden) {
      fecharModalConfiguracoes();
    }
  });

  // Interceptor global de saída (Egress Guard): garante noopener + noreferrer + no-referrer em 100% dos links externos
  document.addEventListener(
    'click',
    (e) => {
      const link = e.target?.closest?.('a[href]');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      if (/^https?:\/\//i.test(href)) {
        try {
          const destino = new URL(href, window.location.href);
          if (destino.origin !== window.location.origin) {
            link.setAttribute('rel', 'noopener noreferrer');
            link.setAttribute('referrerpolicy', 'no-referrer');
          }
        } catch {
          // ignora URLs malformadas
        }
      }
    },
    true
  );

  // Menu Principal Persistente (5 entradas: Fluxo guiado, Entender meus direitos, Observatórios, Sobre o projeto, Meus documentos)
  document.querySelectorAll('#main-persistent-nav [data-nav-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-nav-view');
      if (view) navegarMenuPrincipal(view);
    });
  });

  // Atalho no rodapé para abrir a seção tecnológica, licenças e LGPD dentro de "Sobre o projeto"
  document.getElementById('btn-footer-info-tecnica')?.addEventListener('click', () => {
    navegarMenuPrincipal('sobre');
    setTimeout(() => {
      document.getElementById('sobre-info-tecnologica')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  });

  // Botão "Mostre observatórios sobre este tema, se disponíveis" na etapa 3.2
  document.getElementById('btn-toggle-observatorios-tema')?.addEventListener('click', () => {
    state.mostrarObservatoriosPasso32 = !state.mostrarObservatoriosPasso32;
    renderizarObservatoriosEDenuncias();
    if (state.mostrarObservatoriosPasso32) {
      document.getElementById('bloco-observatorios-separados')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  btnSaveModal?.addEventListener('click', () => {
    const selectScale = document.getElementById('select-font-scale');
    if (selectScale) {
      state.fontScale = Number(selectScale.value) || 1;
    }

    state.highContrast = Boolean(document.getElementById('check-high-contrast')?.checked);
    state.reduceMotion = Boolean(document.getElementById('check-reduce-motion')?.checked);
    state.autoTts = Boolean(document.getElementById('check-auto-tts')?.checked);
    state.modoSigiloMaximo = Boolean(document.getElementById('check-modo-sigilo')?.checked);
    definirModoSigiloMaximo(state.modoSigiloMaximo);

    salvarPreferencias();
    aplicarAcessibilidadeVisual();
    fecharModalConfiguracoes();
    anunciarAria(
      state.modoSigiloMaximo
        ? 'Preferências salvas. Modo Sigilo Máximo ativado: nenhuma consulta externa será enviada.'
        : 'Preferências de acessibilidade e segurança salvas.'
    );
  });
}

/* ==========================================================================
   11. Bootstrap Inicial
   ========================================================================== */
function inicializarApp() {
  carregarPreferencias();
  aplicarAcessibilidadeVisual();
  renderizarBoxCadUnico();
  renderizarBoxComarcasSemSede();
  renderizarBoxCadUnico();
  configurarMonitoramentoOffline();
  popularSelectUFs();

  gerenciadorMapa = new GerenciadorMapa('mapa-defensorias', (unidadeId) => {
    state.unidadeDestacadaId = unidadeId;
    renderizarPasso5Documentos();
    atualizarResumosDos4Botoes();
    const cardEl = document.getElementById(`card-unidade-${unidadeId}`);
    if (cardEl) {
      document.querySelectorAll('.unidade-card.highlighted').forEach((el) => {
        el.classList.remove('highlighted');
      });
      cardEl.classList.add('highlighted');
      cardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
  // NOTA (OSMF Tile Usage Policy): Não inicializamos o download de tiles do mapa no carregamento da página,
  // pois o Passo 3 (Mapa) inicia oculto (Progressive Disclosure). O mapa só é inicializado e os tiles só são
  // baixados dos servidores voluntários do OpenStreetMap quando o usuário chega ao Passo 3!

  // Renderização Condicional Estrita: inicia no estado INTRO da FSM sem pré-montar nós inativos
  configurarEventos();
  aplicarModoEProgresso(false);

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .register('./sw.js', { updateViaCache: 'none' })
      .then((reg) => {
        reg.update().catch(() => { });
      })
      .catch(() => { });
  }
}

document.addEventListener('DOMContentLoaded', inicializarApp);
