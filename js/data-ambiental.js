/**
 * Base JSON Local de Instituições Federais e Estaduais para Denúncias Ambientais ("Natureza")
 * Cobertura completa: Órgãos Federais (IBAMA, Fala.BR, ICMBio, ANA, ANM, FUNAI, Polícia Federal)
 * e Órgãos Estaduais de Meio Ambiente (OEMAs) das 27 Unidades Federativas — 100% offline.
 */

export const CANAIS_AMBIENTAIS_FEDERAIS = [
  {
    id: 'ibama-linha-verde',
    titulo: 'IBAMA — Linha Verde (0800 061 8080) e Denúncias Ambientais Federais',
    orgao: 'Instituto Brasileiro do Meio Ambiente e dos Recursos Naturais Renováveis (IBAMA)',
    esfera: 'AMBIENTAL',
    tipoCanal: 'Denúncia Ambiental Federal (Telefone Gratuito, E-mail e Online)',
    telefone: '0800 061 8080 (gratuito)',
    email: 'linhaverde.sede@ibama.gov.br',
    url: 'https://www.gov.br/ibama/pt-br',
    descricao:
      'Recebe denúncias de desmatamento ilegal, queimadas, tráfico de animais silvestres, pesca predatória, poluição de rios/mares, garimpo e crimes contra a flora e a fauna em todo o Brasil. Permite registro pelo telefone gratuito 0800 061 8080, e-mail ou plataforma Fala.BR (inclusive de forma anônima).',
    publicos: ['natureza_meio_ambiente', 'povos_indigenas', 'comunidades_tradicionais', 'seguranca_alimentar_calamidades'],
    processos: [
      'denuncia_desmatamento_garimpo_queimadas',
      'poluicao_agua_ar_agrotoxicos_residuos',
      'maus_tratos_animais_trafico_fauna',
      'direitos_povos_indigenas_territorio',
      'direitos_comunidades_tradicionais_quilombolas'
    ],
    motivoCorrelacao:
      'Principal órgão federal de fiscalização ambiental do Brasil: atende desmatamento, queimadas, poluição, garimpo e crimes contra a fauna pelo 0800 061 8080.'
  },
  {
    id: 'falabr-denuncia-ambiental-anonima',
    titulo: 'Fala.BR — Plataforma Oficial de Denúncia Ambiental Anônima (IBAMA / ICMBio / MMA)',
    orgao: 'Controladoria-Geral da União (CGU) / Governo Federal',
    esfera: 'AMBIENTAL',
    tipoCanal: 'Formulário Digital com Opção de Anonimato',
    telefone: 'Atendimento Digital 24h',
    email: 'Protocolo eletrônico direto com sigilo/anonimato',
    url: 'https://falabr.cgu.gov.br/web/home',
    descricao:
      'Permite registrar denúncias ambientais diretamente para o IBAMA, ICMBio, Ministério do Meio Ambiente (MMA), FUNAI, ANA e ANM, com opção de denúncia anônima (sem precisar se identificar) e envio de fotos, documentos e coordenadas geográficas.',
    publicos: ['natureza_meio_ambiente', 'povos_indigenas', 'comunidades_tradicionais', 'seguranca_alimentar_calamidades', 'catadores_reciclaveis'],
    processos: [
      'denuncia_desmatamento_garimpo_queimadas',
      'poluicao_agua_ar_agrotoxicos_residuos',
      'maus_tratos_animais_trafico_fauna',
      'direitos_povos_indigenas_territorio',
      'seguranca_alimentar_desastres_calamidades'
    ],
    motivoCorrelacao:
      'Canal mais seguro para denunciar crimes ambientais federais de forma anônima pela internet, encaminhando direto ao órgão competente.'
  },
  {
    id: 'icmbio-unidades-conservacao',
    titulo: 'ICMBio — Denúncias em Parques Nacionais e Unidades de Conservação Federais',
    orgao: 'Instituto Chico Mendes de Conservação da Biodiversidade (ICMBio)',
    esfera: 'AMBIENTAL',
    tipoCanal: 'Proteção de Unidades de Conservação Federais',
    telefone: '(61) 2028-9000',
    email: 'ouvidoria@icmbio.gov.br',
    url: 'https://www.gov.br/icmbio/pt-br',
    descricao:
      'Responsável pela proteção e fiscalização de Parques Nacionais, Reservas Extrativistas (RESEX), Florestas Nacionais (FLONAs), Reservas Biológicas e APAs Federais contra invasões, caça ilegal, extração de madeira e incêndios florestais.',
    publicos: ['natureza_meio_ambiente', 'comunidades_tradicionais', 'povos_indigenas'],
    processos: [
      'denuncia_desmatamento_garimpo_queimadas',
      'maus_tratos_animais_trafico_fauna',
      'direitos_comunidades_tradicionais_quilombolas'
    ],
    motivoCorrelacao:
      'Órgão competente sempre que o crime ambiental ocorrer dentro ou no entorno de Parques Nacionais, Reservas Extrativistas ou Unidades de Conservação Federais.'
  },
  {
    id: 'ana-aguas-barragens',
    titulo: 'ANA — Denúncias sobre Poluição de Rios Federais, Barragens e Recursos Hídricos',
    orgao: 'Agência Nacional de Águas e Saneamento Básico (ANA)',
    esfera: 'AMBIENTAL',
    tipoCanal: 'Fiscalização de Águas e Segurança de Barragens',
    telefone: '(61) 2109-5400',
    email: 'ouvidoria@ana.gov.br',
    url: 'https://www.gov.br/ana/pt-br',
    descricao:
      'Recebe comunicações e denúncias sobre captação irregular de água, poluição de rios de domínio da União (que cortam mais de um estado ou fronteiras), risco em barragens e violações ao saneamento básico.',
    publicos: ['natureza_meio_ambiente', 'seguranca_alimentar_calamidades', 'comunidades_tradicionais'],
    processos: [
      'poluicao_agua_ar_agrotoxicos_residuos',
      'seguranca_alimentar_desastres_calamidades'
    ],
    motivoCorrelacao:
      'Essencial para denúncias envolvendo rios federais, contaminação de mananciais, desvio irregular de água e segurança de barragens.'
  },
  {
    id: 'anm-mineracao-garimpo',
    titulo: 'ANM — Denúncia de Garimpo Ilegal, Lavra Clandestina e Barragens de Mineração',
    orgao: 'Agência Nacional de Mineração (ANM)',
    esfera: 'AMBIENTAL',
    tipoCanal: 'Fiscalização de Mineração e Garimpo',
    telefone: '(61) 3312-6611',
    email: 'ouvidoria@anm.gov.br',
    url: 'https://www.gov.br/anm/pt-br',
    descricao:
      'Recebe denúncias sobre extração mineral clandestina, garimpo ilegal de ouro/areia/pedras e irregularidades ou riscos estruturais em barragens de rejeitos de mineração.',
    publicos: ['natureza_meio_ambiente', 'povos_indigenas', 'comunidades_tradicionais', 'seguranca_alimentar_calamidades'],
    processos: [
      'denuncia_desmatamento_garimpo_queimadas',
      'poluicao_agua_ar_agrotoxicos_residuos',
      'direitos_povos_indigenas_territorio'
    ],
    motivoCorrelacao:
      'Atua na fiscalização de atividades minerárias clandestinas, garimpo irregular e segurança de barragens de rejeitos em todo o país.'
  },
  {
    id: 'funai-terras-indigenas',
    titulo: 'FUNAI — Denúncia de Invasões e Crimes Ambientais em Terras Indígenas',
    orgao: 'Fundação Nacional dos Povos Indígenas (FUNAI)',
    esfera: 'AMBIENTAL',
    tipoCanal: 'Proteção Territorial e Ambiental Indígena',
    telefone: '(61) 3247-6000',
    email: 'ouvidoria@funai.gov.br',
    url: 'https://www.gov.br/funai/pt-br',
    descricao:
      'Recebe alertas de invasão de madeireiros, garimpeiros, grileiros e crimes ambientais em Terras Indígenas, articulando ações de proteção territorial junto à Polícia Federal, IBAMA, MPF e DPU.',
    publicos: ['natureza_meio_ambiente', 'povos_indigenas'],
    processos: [
      'denuncia_desmatamento_garimpo_queimadas',
      'direitos_povos_indigenas_territorio'
    ],
    motivoCorrelacao:
      'Canal federal indigenista para acionar proteção territorial imediata contra garimpo, desmatamento e invasões em terras indígenas.'
  },
  {
    id: 'policia-federal-crimes-ambientais',
    titulo: 'Polícia Federal — Comunicação de Crimes Ambientais Federais (Comunica PF)',
    orgao: 'Polícia Federal (PF)',
    esfera: 'AMBIENTAL',
    tipoCanal: 'Comunicação de Crime Federal (Sigilosa)',
    telefone: '194 (ou delegacia PF local)',
    email: 'Atendimento online via Comunica PF',
    url: 'https://www.gov.br/pf/pt-br/canais_atendimento/comunicacao-de-crimes',
    descricao:
      'Recebe comunicações de crimes ambientais de competência federal: garimpo ilegal, extração de madeira em áreas da União ou Terras Indígenas, tráfico internacional de animais silvestres e biopirataria.',
    publicos: ['natureza_meio_ambiente', 'povos_indigenas', 'comunidades_tradicionais'],
    processos: [
      'denuncia_desmatamento_garimpo_queimadas',
      'maus_tratos_animais_trafico_fauna',
      'direitos_povos_indigenas_territorio'
    ],
    motivoCorrelacao:
      'Permite comunicar diretamente à Polícia Federal crimes ambientais de alcance federal, tráfico de fauna e garimpo ilegal.'
  }
];

/**
 * Órgãos Ambientais Estaduais e do DF (OEMAs) das 27 Unidades Federativas
 * Todos com nome, sigla, site validado, telefone e e-mail para denúncias ambientais estaduais.
 */
export const ORGAOS_AMBIENTAIS_POR_UF = {
  AC: {
    uf: 'AC',
    sigla: 'IMAC-AC',
    nome: 'Instituto de Meio Ambiente do Acre (IMAC)',
    telefone: '(68) 3224-5497 / 0800 647 2247',
    email: 'imac.gabinete@ac.gov.br',
    site: 'https://imac.ac.gov.br/'
  },
  AL: {
    uf: 'AL',
    sigla: 'IMA-AL',
    nome: 'Instituto do Meio Ambiente de Alagoas (IMA-AL)',
    telefone: '(82) 3315-1738 / (82) 98833-9407 (WhatsApp Denúncias)',
    email: 'ouvidoria@ima.al.gov.br',
    site: 'https://www2.ima.al.gov.br/'
  },
  AM: {
    uf: 'AM',
    sigla: 'IPAAM-AM',
    nome: 'Instituto de Proteção Ambiental do Amazonas (IPAAM)',
    telefone: '(92) 2123-6700 / (92) 98557-9454 (Denúncias)',
    email: 'denuncia@ipaam.am.gov.br',
    site: 'https://www.ipaam.am.gov.br/'
  },
  AP: {
    uf: 'AP',
    sigla: 'SEMA-AP',
    nome: 'Secretaria de Estado do Meio Ambiente do Amapá (SEMA-AP)',
    telefone: '(96) 3131-2400',
    email: 'gabinete@sema.ap.gov.br',
    site: 'https://sema.portal.ap.gov.br/'
  },
  BA: {
    uf: 'BA',
    sigla: 'INEMA-BA',
    nome: 'Instituto do Meio Ambiente e Recursos Hídricos da Bahia (INEMA)',
    telefone: '0800 071 1400 (Disque Denúncia Ambiental)',
    email: 'ouvidoria@inema.ba.gov.br',
    site: 'https://www.ba.gov.br/inema/'
  },
  CE: {
    uf: 'CE',
    sigla: 'SEMACE-CE',
    nome: 'Superintendência Estadual do Meio Ambiente do Ceará (SEMACE)',
    telefone: '0800 275 2233 (Disque Natureza)',
    email: 'ouvidoria@semace.ce.gov.br',
    site: 'https://www.semace.ce.gov.br/'
  },
  DF: {
    uf: 'DF',
    sigla: 'IBRAM-DF',
    nome: 'Instituto Brasília Ambiental (IBRAM-DF)',
    telefone: '162 (Ouvidoria GDF) / (61) 3214-5600',
    email: 'ouvidoria@ibram.df.gov.br',
    site: 'https://www.ibram.df.gov.br/'
  },
  ES: {
    uf: 'ES',
    sigla: 'IEMA-ES',
    nome: 'Instituto Estadual de Meio Ambiente e Recursos Hídricos (IEMA-ES)',
    telefone: '(27) 3636-2500 / 0800 022 1117',
    email: 'ouvidoria@iema.es.gov.br',
    site: 'https://iema.es.gov.br/'
  },
  GO: {
    uf: 'GO',
    sigla: 'SEMAD-GO',
    nome: 'Secretaria de Meio Ambiente e Desenvolvimento Sustentável de Goiás (SEMAD)',
    telefone: '(62) 3201-5200 / 0800 646 2112',
    email: 'ouvidoria.meioambiente@goias.gov.br',
    site: 'https://goias.gov.br/meioambiente/'
  },
  MA: {
    uf: 'MA',
    sigla: 'SEMA-MA',
    nome: 'Secretaria de Estado de Meio Ambiente e Recursos Naturais do Maranhão (SEMA)',
    telefone: '(98) 3194-8900',
    email: 'ouvidoria@sema.ma.gov.br',
    site: 'https://www.sema.ma.gov.br/'
  },
  MG: {
    uf: 'MG',
    sigla: 'SEMAD-MG',
    nome: 'Secretaria de Estado de Meio Ambiente e Desenvolvimento Sustentável de Minas Gerais (SEMAD)',
    telefone: '155 (LigMinas) / (31) 3915-1936',
    email: 'ouvidoria.ambiental@ouvidoriageral.mg.gov.br',
    site: 'https://www.meioambiente.mg.gov.br/'
  },
  MS: {
    uf: 'MS',
    sigla: 'IMASUL-MS',
    nome: 'Instituto de Meio Ambiente de Mato Grosso do Sul (IMASUL)',
    telefone: '(67) 3318-5600',
    email: 'ouvidoria@imasul.ms.gov.br',
    site: 'https://www.imasul.ms.gov.br/'
  },
  MT: {
    uf: 'MT',
    sigla: 'SEMA-MT',
    nome: 'Secretaria de Estado de Meio Ambiente de Mato Grosso (SEMA-MT)',
    telefone: '0800 065 3838 (Ouvidoria Ambiental) / (65) 3613-7200',
    email: 'ouvidoria@sema.mt.gov.br',
    site: 'https://www.sema.mt.gov.br/'
  },
  PA: {
    uf: 'PA',
    sigla: 'SEMAS-PA',
    nome: 'Secretaria de Estado de Meio Ambiente e Sustentabilidade do Pará (SEMAS)',
    telefone: '(91) 3184-3300',
    email: 'ouvidoria@semas.pa.gov.br',
    site: 'https://www.semas.pa.gov.br/'
  },
  PB: {
    uf: 'PB',
    sigla: 'SUDEMA-PB',
    nome: 'Superintendência de Administração do Meio Ambiente da Paraíba (SUDEMA)',
    telefone: '(83) 3218-5606 / (83) 98814-7699',
    email: 'ouvidoria@sudema.pb.gov.br',
    site: 'https://sudema.pb.gov.br/'
  },
  PE: {
    uf: 'PE',
    sigla: 'CPRH-PE',
    nome: 'Agência Estadual de Meio Ambiente de Pernambuco (CPRH)',
    telefone: '(81) 3182-8800 / (81) 99488-4666 (WhatsApp)',
    email: 'ouvidoria@cprh.pe.gov.br',
    site: 'https://www2.cprh.pe.gov.br/'
  },
  PI: {
    uf: 'PI',
    sigla: 'SEMARH-PI',
    nome: 'Secretaria de Meio Ambiente e Recursos Hídricos do Piauí (SEMARH)',
    telefone: '(86) 3216-2038',
    email: 'ouvidoria@semarh.pi.gov.br',
    site: 'https://www.semarh.pi.gov.br/'
  },
  PR: {
    uf: 'PR',
    sigla: 'IAT-PR',
    nome: 'Instituto Água e Terra do Paraná (IAT-PR)',
    telefone: '(41) 3213-3700 / 0800 041 1113',
    email: 'ouvidoria@iat.pr.gov.br',
    site: 'https://www.iat.pr.gov.br/'
  },
  RJ: {
    uf: 'RJ',
    sigla: 'INEA-RJ',
    nome: 'Instituto Estadual do Ambiente do Rio de Janeiro (INEA)',
    telefone: '(21) 2334-5974 / (21) 2253-1177 (Linha Verde RJ)',
    email: 'ouvidoria@inea.rj.gov.br',
    site: 'https://www.inea.rj.gov.br/'
  },
  RN: {
    uf: 'RN',
    sigla: 'IDEMA-RN',
    nome: 'Instituto de Desenvolvimento Sustentável e Meio Ambiente do RN (IDEMA)',
    telefone: '(84) 3232-2110 / (84) 98147-6328 (Alô IDEMA)',
    email: 'ouvidoria@idema.rn.gov.br',
    site: 'https://www.idema.rn.gov.br/'
  },
  RO: {
    uf: 'RO',
    sigla: 'SEDAM-RO',
    nome: 'Secretaria de Estado do Desenvolvimento Ambiental de Rondônia (SEDAM)',
    telefone: '(69) 3212-9648 / 0800 647 7071',
    email: 'ouvidoria@sedam.ro.gov.br',
    site: 'https://rondonia.ro.gov.br/sedam/'
  },
  RR: {
    uf: 'RR',
    sigla: 'FEMARH-RR',
    nome: 'Fundação Estadual do Meio Ambiente e Recursos Hídricos de Roraima (FEMARH)',
    telefone: '(95) 2121-8100',
    email: 'ouvidoria@femarh.rr.gov.br',
    site: 'https://portal.rr.gov.br/'
  },
  RS: {
    uf: 'RS',
    sigla: 'FEPAM-RS',
    nome: 'Fundação Estadual de Proteção Ambiental do Rio Grande do Sul (FEPAM)',
    telefone: '(51) 3288-9400 / (51) 99982-7840 (Emergência Ambiental 24h)',
    email: 'ouvidoria@fepam.rs.gov.br',
    site: 'https://www.fepam.rs.gov.br/inicial'
  },
  SC: {
    uf: 'SC',
    sigla: 'IMA-SC',
    nome: 'Instituto do Meio Ambiente de Santa Catarina (IMA-SC)',
    telefone: '(48) 3665-4190 / 0800 644 8500',
    email: 'ouvidoria@ima.sc.gov.br',
    site: 'https://www.ima.sc.gov.br/'
  },
  SE: {
    uf: 'SE',
    sigla: 'ADEMA-SE',
    nome: 'Administração Estadual do Meio Ambiente de Sergipe (ADEMA)',
    telefone: '(79) 3198-7150',
    email: 'ouvidoria@adema.se.gov.br',
    site: 'https://www.adema.se.gov.br/'
  },
  SP: {
    uf: 'SP',
    sigla: 'CETESB-SP',
    nome: 'Companhia Ambiental do Estado de São Paulo (CETESB)',
    telefone: '0800 011 3560 (Emergência Ambiental) / (11) 3133-3000',
    email: 'ouvidoria@cetesbnet.sp.gov.br',
    site: 'https://www.cetesb.sp.gov.br/cetesb'
  },
  TO: {
    uf: 'TO',
    sigla: 'NATURATINS-TO',
    nome: 'Instituto Natureza do Tocantins (NATURATINS)',
    telefone: '0800 063 1155 (Linha Verde TO) / (63) 3218-2600',
    email: 'ouvidoria@naturatins.to.gov.br',
    site: 'https://www.to.gov.br/naturatins'
  }
};
