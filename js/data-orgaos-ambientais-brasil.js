import { UNIDADES_DEFENSORIA } from './data-defensorias.js';

/**
 * Base Nacional Completa de Instituições que Recebem Denúncias Ambientais no Brasil
 * Cobertura integral dos 11 Eixos / Vetores de Degradação e Problemas Ambientais,
 * vinculando órgãos Federais (SISNAMA, Agências Reguladoras, Defesa, Polícia e Justiça),
 * Órgãos Estaduais (OEMAs, Recursos Hídricos, Florestas/Fauna, Defesa Agropecuária e PM Ambiental das 27 UFs)
 * e competência Municipal (LC nº 140/2011) — 100% offline.
 */

/**
 * 1. Taxonomia Completa dos 11 Eixos de Problemas e Vetores de Degradação Ambiental
 * Cada eixo aponta diretamente os IDs dos órgãos federais, tipos de órgãos estaduais/municipais
 * e órgãos de Justiça/Emergência com dever de receber e responder à denúncia.
 */
export const TAXONOMIA_PROBLEMAS_AMBIENTAIS = [
  {
    id: 'flora_florestas_solo_rural',
    numero: '1',
    icone: '🌳',
    titulo: 'Flora, Florestas e Uso do Solo Rural',
    resumo:
      'Supressão de vegetação nativa, APPs e Reserva Legal, carvoarias/madeira, obras clandestinas rurais, UCs estaduais e queimadas.',
    subproblemas: [
      {
        titulo: 'Supressão de vegetação nativa',
        descricao: 'Desmatamento irregular em zona rural (fora de áreas de competência federal ou estritamente municipal).'
      },
      {
        titulo: 'Intervenção em áreas protegidas (APP e Reserva Legal)',
        descricao: 'Danos, ocupação ou supressão em Áreas de Preservação Permanente (APPs) e áreas de Reserva Legal.'
      },
      {
        titulo: 'Carvoarias e produtos florestais',
        descricao: 'Fabricação, transporte, armazenamento e comercialização irregular de carvão vegetal e madeira nativa (sem DOF).'
      },
      {
        titulo: 'Obras em zona rural',
        descricao: 'Abertura clandestina de estradas, terraplanagem ou parcelamento irregular com impacto florestal.'
      },
      {
        titulo: 'Unidades de Conservação Estaduais',
        descricao: 'Infrações cometidas no interior ou na zona de amortecimento de parques, estações ecológicas e APAs estaduais.'
      },
      {
        titulo: 'Queimadas',
        descricao: 'Incêndios florestais e uso irregular de fogo em propriedades rurais.'
      }
    ],
    palavrasChave: [
      'desmatamento', 'flora', 'floresta', 'app', 'reserva legal', 'carvoaria', 'carvao', 'madeira',
      'dof', 'estrada rural', 'terraplanagem', 'uc estadual', 'parque', 'queimada', 'incendio', 'fogo'
    ],
    orgaosFederaisIds: ['ibama', 'falabr', 'icmbio', 'sfb', 'prf', 'bombeiros', 'pf', 'mpf_4ccr', 'dpu_oges'],
    categoriasEstaduais: ['oema', 'florestal', 'pm_ambiental', 'mpe'],
    competenciaMunicipal: 'Secretaria Municipal de Meio Ambiente (SEMMA) para arborização urbana e impacto estritamente local (LC 140/2011).'
  },
  {
    id: 'recursos_hidricos_pesca',
    numero: '2',
    icone: '💧',
    titulo: 'Recursos Hídricos e Pesca',
    resumo:
      'Intervenções em corpos d’água, poços e captações sem outorga, lançamento de esgoto/efluentes e pesca ilegal/defeso.',
    subproblemas: [
      {
        titulo: 'Intervenções em corpos d’água',
        descricao: 'Barramentos, desvios de curso, canalizações, dragagens e desassoreamento sem outorga ou autorização.'
      },
      {
        titulo: 'Captação e poços irregulares',
        descricao: 'Perfuração de poços tubulares profundos e captação superficial ou subterrânea de água sem outorga do órgão gestor (ex.: IGAM, DAEE, ANA).'
      },
      {
        titulo: 'Lançamento de efluentes',
        descricao: 'Despejo de esgoto sanitário in natura ou efluentes industriais e agropecuários em rios, córregos e lagoas.'
      },
      {
        titulo: 'Pesca ilegal',
        descricao: 'Pesca em período de defeso (piracema), em locais proibidos, com petrechos não permitidos ou captura de espécies ameaçadas/abaixo do tamanho mínimo.'
      }
    ],
    palavrasChave: [
      'agua', 'rio', 'corrego', 'lagoa', 'barramento', 'desvio', 'dragagem', 'poco', 'outorga', 'igam',
      'esgoto', 'efluente', 'pesca', 'defeso', 'piracema', 'petrecho', 'manancial'
    ],
    orgaosFederaisIds: ['ana', 'ibama', 'mpa', 'marinha', 'falabr', 'mpf_4ccr'],
    categoriasEstaduais: ['hidrico', 'oema', 'pm_ambiental', 'mpe'],
    competenciaMunicipal: 'SEMMA e Vigilância Sanitária Municipal para ligações clandestinas de esgoto doméstico e drenagem urbana.'
  },
  {
    id: 'industrias_mineracao_infraestrutura',
    numero: '3',
    icone: '🏭',
    titulo: 'Empreendimentos Industriais, Minerários e Infraestrutura',
    resumo:
      'Mineração e garimpo sem licença, barragens de rejeitos, indústrias poluidoras, postos de combustíveis e descumprimento de condicionantes.',
    subproblemas: [
      {
        titulo: 'Mineração e garimpo',
        descricao: 'Lavra a céu aberto ou subterrânea sem licença ambiental, extração irregular de areia/cascalho em leito de rio e irregularidades em barragens de rejeitos.'
      },
      {
        titulo: 'Indústrias poluidoras',
        descricao: 'Irregularidades operacionais, emissões atmosféricas ou vazamentos em indústrias químicas, metalúrgicas, siderúrgicas, alimentícias e laticínios licenciados pelo Estado.'
      },
      {
        titulo: 'Postos de combustíveis',
        descricao: 'Vazamento de tanques subterrâneos, contaminação de solo/lençol freático e operação sem licenciamento ambiental.'
      },
      {
        titulo: 'Descumprimento de condicionantes',
        descricao: 'Violação de obrigações técnicas estabelecidas nas licenças ambientais estaduais (LP, LI, LO ou LAS).'
      }
    ],
    palavrasChave: [
      'mineracao', 'garimpo', 'lavra', 'areia', 'cascalho', 'barragem', 'rejeito', 'industria',
      'siderurgica', 'metalurgica', 'laticinio', 'posto', 'combustivel', 'tanque', 'condicionante', 'licenca', 'lp', 'li', 'lo', 'las'
    ],
    orgaosFederaisIds: ['anm', 'ibama', 'anp', 'ana', 'dpu_oges', 'pf', 'mpf_4ccr', 'defesa_civil'],
    categoriasEstaduais: ['oema', 'pm_ambiental', 'mpe'],
    competenciaMunicipal: 'SEMMA e Prefeitura para alvarás, licenciamento municipal de baixo impacto e interdição urbanística.'
  },
  {
    id: 'atividades_agrossilvipastoris',
    numero: '4',
    icone: '🚜',
    titulo: 'Atividades Agrossilvipastoris',
    resumo:
      'Pecuária/agricultura e irrigação sem regularização, abatedouros/matadouros clandestinos e uso/descarte irregular de agrotóxicos.',
    subproblemas: [
      {
        titulo: 'Pecuária e agricultura',
        descricao: 'Implantação ou operação irregular de plantações extensivas, criação intensiva de animais (suinocultura, avicultura, bovinocultura confinada) e irrigação sem regularização ambiental.'
      },
      {
        titulo: 'Abatedouros e matadouros',
        descricao: 'Funcionamento sem licença ambiental ou descarte irregular de resíduos orgânicos e sangue.'
      },
      {
        titulo: 'Agrotóxicos',
        descricao: 'Descarte inadequado de embalagens vazias, aplicação irregular próxima a mananciais ou contaminação hídrica por defensivos agrícolas.'
      }
    ],
    palavrasChave: [
      'pecuaria', 'agricultura', 'suinocultura', 'avicultura', 'confinamento', 'irrigacao',
      'abatedouro', 'matadouro', 'sangue', 'agrotoxico', 'defensivo', 'embalagem', 'pulverizacao'
    ],
    orgaosFederaisIds: ['mapa', 'ibama', 'anvisa', 'ana', 'falabr', 'mpf_4ccr'],
    categoriasEstaduais: ['agropecuaria', 'oema', 'hidrico', 'mpe'],
    competenciaMunicipal: 'Vigilância Sanitária Municipal e SEMMA para abatedouros locais e pulverização em perímetro urbano/periurbano.'
  },
  {
    id: 'residuos_solidos_saneamento',
    numero: '5',
    icone: '♻️',
    titulo: 'Resíduos Sólidos e Saneamento',
    resumo:
      'Lixões a céu aberto, irregularidades em aterros/usinas e transporte/destinação clandestina de resíduos perigosos e hospitalares (MTR).',
    subproblemas: [
      {
        titulo: 'Disposição irregular de resíduos',
        descricao: 'Operação de lixões a céu aberto, irregularidades em aterros sanitários ou usinas de triagem e compostagem.'
      },
      {
        titulo: 'Resíduos perigosos e industriais (MTR)',
        descricao: 'Transporte, armazenamento ou destinação clandestina de resíduos químicos, hospitalares ou rejeitos industriais (descumprimento do sistema MTR Estadual / SINIR).'
      }
    ],
    palavrasChave: [
      'residuo', 'lixo', 'lixao', 'aterro', 'compostagem', 'triagem', 'perigoso', 'hospitalar',
      'quimico', 'mtr', 'sinir', 'saneamento', 'chorume'
    ],
    orgaosFederaisIds: ['sinir_mma', 'ibama', 'anvisa', 'prf', 'falabr', 'mpf_4ccr'],
    categoriasEstaduais: ['oema', 'pm_ambiental', 'mpe'],
    competenciaMunicipal: 'Prefeitura / SEMMA / Vigilância Sanitária para coleta urbana, bota-fora clandestino e gestão municipal de resíduos sólidos.'
  },
  {
    id: 'fauna_silvestre',
    numero: '6',
    icone: '🦜',
    titulo: 'Fauna Silvestre',
    resumo:
      'Tráfico e cativeiro ilegal de animais silvestres, comércio clandestino, maus-tratos e caça predatória.',
    subproblemas: [
      {
        titulo: 'Tráfico e cativeiro ilegal',
        descricao: 'Captura, manutenção em cativeiro sem autorização do órgão estadual (ex.: IEF) ou IBAMA, comércio ilegal e maus-tratos contra animais silvestres.'
      },
      {
        titulo: 'Caça predatória',
        descricao: 'Abate ou perseguição de fauna nativa em território estadual ou federal.'
      }
    ],
    palavrasChave: [
      'fauna', 'silvestre', 'trafico', 'cativeiro', 'passaro', 'caca', 'cacador', 'maus-tratos', 'animal', 'cetas', 'ief'
    ],
    orgaosFederaisIds: ['ibama', 'icmbio', 'pf', 'prf', 'falabr', 'mpf_4ccr'],
    categoriasEstaduais: ['florestal', 'oema', 'pm_ambiental', 'mpe'],
    competenciaMunicipal: 'Guarda Municipal Ambiental e Delegacias de Proteção Animal para resgate imediato e flagrantes urbanos.'
  },
  {
    id: 'poluicao_quimica_toxicologica',
    numero: '7',
    icone: '☣️',
    titulo: 'Poluição Química e Toxicológica',
    resumo:
      'Agrotóxicos/biocidas, metais pesados (mercúrio, chumbo, arsênio), POPs/PFAS, petróleo/hidrocarbonetos, fármacos/hormônios e fertilizantes.',
    subproblemas: [
      {
        titulo: 'Agrotóxicos e biocidas',
        descricao: 'Herbicidas, inseticidas (como neonicotinoides), fungicidas e rodenticidas que contaminam cadeias tróficas e lençóis freáticos.'
      },
      {
        titulo: 'Metais pesados e elementos tóxicos',
        descricao: 'Mercúrio (garimpo), chumbo, cádmio, arsênio, cromo e zinco oriundos de mineração e rejeitos industriais.'
      },
      {
        titulo: 'Poluentes Orgânicos Persistentes (POPs e PFAS)',
        descricao: 'Dioxinas, furanos, bifenilas policloradas (PCBs) e substâncias perfluoroalquiladas (PFAS).'
      },
      {
        titulo: 'Hidrocarbonetos e derivados',
        descricao: 'Derramamentos de petróleo bruto, vazamentos de óleo combustível, solventes orgânicos e compostos orgânicos voláteis (COVs).'
      },
      {
        titulo: 'Fármacos e desreguladores endócrinos',
        descricao: 'Antibióticos, hormônios sintéticos, cosméticos e produtos de higiene descartados em efluentes domésticos e hospitalares.'
      },
      {
        titulo: 'Fertilizantes sintéticos (eutrofização)',
        descricao: 'Excesso de nitratos e fosfatos causadores de eutrofização e zonas mortas hídricas e oceânicas.'
      }
    ],
    palavrasChave: [
      'quimica', 'toxicologica', 'biocida', 'herbicida', 'neonicotinoide', 'mercurio', 'chumbo', 'cadmio',
      'arsenio', 'cromo', 'zinco', 'pops', 'dioxina', 'pcb', 'pfas', 'petroleo', 'oleo', 'hidrocarboneto',
      'solvente', 'cov', 'farmaco', 'antibiotico', 'hormonio', 'endocrino', 'fertilizante', 'nitrato', 'fosfato', 'eutrofizacao'
    ],
    orgaosFederaisIds: ['ibama', 'anp', 'marinha', 'anvisa', 'mapa', 'anm', 'ana', 'dpu_oges', 'bombeiros', 'mpf_4ccr'],
    categoriasEstaduais: ['oema', 'agropecuaria', 'hidrico', 'mpe'],
    competenciaMunicipal: 'Vigilância Ambiental/Sanitária (VIGIAGUA/SUS) e SEMMA para monitoramento de água potável e contaminação local.'
  },
  {
    id: 'poluicao_fisica_residuos_radiacao',
    numero: '8',
    icone: '☢️',
    titulo: 'Poluição Física, Resíduos Sólidos e Radiação',
    resumo:
      'Plásticos/microplásticos e redes fantasma, resíduos urbanos/REEE, material particulado (MP2.5/MP10/SOx/NOx), poluição térmica, sonora, luminosa e radiação.',
    subproblemas: [
      {
        titulo: 'Plásticos e polímeros sintéticos',
        descricao: 'Macroplásticos, microplásticos, nanoplásticos e redes de pesca abandonadas (petrechos fantasma).'
      },
      {
        titulo: 'Resíduos industriais e urbanos (REEE / RCC)',
        descricao: 'Lixões a céu aberto, chorume, resíduos da construção civil, lixo eletrônico (REEE) e rejeitos de barragens.'
      },
      {
        titulo: 'Poluição atmosférica particulada',
        descricao: 'Material particulado fino (MP2.5 e MP10), fuligem (carbono negro), óxidos de enxofre (SOx) e óxidos de nitrogênio (NOx) geradores de chuva ácida.'
      },
      {
        titulo: 'Poluição térmica',
        descricao: 'Descarte de águas de resfriamento industrial ou de usinas termoelétricas/nucleares que elevam a temperatura de rios e mares.'
      },
      {
        titulo: 'Poluição sonora e vibracional',
        descricao: 'Ruído subaquático de sonares, prospecção sísmica e tráfego naval (desorientando cetáceos), além de ruído urbano e de explosões em lavras.'
      },
      {
        titulo: 'Poluição luminosa',
        descricao: 'Iluminação artificial excessiva que desregula ciclos circadianos de insetos, aves e tartarugas marinhas recém-eclodidas.'
      },
      {
        titulo: 'Contaminação radioativa',
        descricao: 'Rejeitos nucleares, vazamentos de usinas e exposição a isótopos ionizantes.'
      }
    ],
    palavrasChave: [
      'plastico', 'microplastico', 'rede fantasma', 'reee', 'eletronico', 'construcao civil', 'particulado',
      'mp2.5', 'mp10', 'fuligem', 'chuva acida', 'termica', 'termoeletrica', 'sonora', 'ruido', 'sonar',
      'sismica', 'cetaceo', 'explosao', 'luminosa', 'tartaruga', 'radioativa', 'nuclear', 'cnen', 'radiacao', 'isotopo'
    ],
    orgaosFederaisIds: ['cnen', 'ibama', 'icmbio', 'marinha', 'anp', 'aneel', 'sinir_mma', 'anm', 'mpf_4ccr'],
    categoriasEstaduais: ['oema', 'pm_ambiental', 'mpe'],
    competenciaMunicipal: 'SEMMA, Posturas Municipais e Guarda Municipal para poluição sonora urbana, iluminação costeira/urbana e entulho (RCC).'
  },
  {
    id: 'alteracoes_fisicas_territorio_solo',
    numero: '9',
    icone: '⛰️',
    titulo: 'Alterações Físicas do Território e Uso do Solo',
    resumo:
      'Fogo/turfeiras, desmatamento/grilagem, mineração/rebaixamento de lençol/ruptura de barragens, erosão/voçorocas/desertificação e alterações hidrológicas.',
    subproblemas: [
      {
        titulo: 'Fogo e queimadas antrópicas',
        descricao: 'Incêndios florestais criminosos, queima para limpeza de pastagens e destruição de turfeiras e matéria orgânica do solo.'
      },
      {
        titulo: 'Desmatamento e supressão vegetal',
        descricao: 'Corte raso, grilagem, fragmentação de habitats e perda de borda florestal.'
      },
      {
        titulo: 'Mineração e extrativismo predatório',
        descricao: 'Lavra a céu aberto, dragagem de leitos de rios, rebaixamento de lençol freático e ruptura de barragens de rejeitos.'
      },
      {
        titulo: 'Impermeabilização e erosão',
        descricao: 'Urbanização desordenada, compactação do solo por maquinário pesado, assoreamento de rios, voçorocas e desertificação.'
      },
      {
        titulo: 'Alterações hidrológicas artificiais',
        descricao: 'Barramentos hidrelétricos, transposição de bacias sem estudo sistêmico, drenagem de áreas úmidas e superexploração de aquíferos (intrusão salina).'
      }
    ],
    palavrasChave: [
      'turfeira', 'grilagem', 'corte raso', 'fragmentacao', 'lencol freatico', 'ruptura', 'erosao',
      'vocoroca', 'desertificacao', 'assoreamento', 'impermeabilizacao', 'hidreletrica', 'transposicao',
      'area umida', 'aquifero', 'intrusao salina'
    ],
    orgaosFederaisIds: ['ibama', 'anm', 'ana', 'aneel', 'sfb', 'funai', 'defesa_civil', 'dpu_oges', 'mpf_4ccr'],
    categoriasEstaduais: ['oema', 'hidrico', 'florestal', 'mpe'],
    competenciaMunicipal: 'Defesa Civil Municipal, Secretaria de Obras/Urbanismo e SEMMA para parcelamento irregular, erosão urbana e áreas de risco.'
  },
  {
    id: 'perturbacoes_climaticas_atmosfericas',
    numero: '10',
    icone: '🌡️',
    titulo: 'Perturbações Climáticas e Atmosféricas',
    resumo:
      'Emissões de Gases de Efeito Estufa (CO2, CH4, N2O, F-gases), acidificação oceânica e eventos climáticos extremos induzidos.',
    subproblemas: [
      {
        titulo: 'Emissões de Gases de Efeito Estufa (GEE)',
        descricao: 'Emissões irregulares ou não mitigadas de dióxido de carbono (CO2), metano (CH4), óxido nitroso (N2O) e gases fluorados.'
      },
      {
        titulo: 'Acidificação oceânica',
        descricao: 'Pressões locais agravantes da absorção excessiva de CO2 marinho e degradação de recifes de corais e moluscos.'
      },
      {
        titulo: 'Eventos climáticos extremos induzidos',
        descricao: 'Ondas de calor terrestres e marinhas, secas prolongadas, tempestades severas, enchentes e elevação do nível do mar com omissão do poder público.'
      }
    ],
    palavrasChave: [
      'clima', 'climatica', 'gee', 'co2', 'metano', 'ch4', 'n2o', 'fluorado', 'efeito estufa',
      'acidificacao', 'coral', 'onda de calor', 'seca', 'tempestade', 'enchente', 'nivel do mar'
    ],
    orgaosFederaisIds: ['ibama', 'icmbio', 'defesa_civil', 'ana', 'mpf_4ccr', 'dpu_oges'],
    categoriasEstaduais: ['oema', 'mpe'],
    competenciaMunicipal: 'Defesa Civil Municipal e Planos Municipais de Adaptação Climática (acionáveis via MPE e DPE em caso de omissão).'
  },
  {
    id: 'pressoes_biologicas_geneticas',
    numero: '11',
    icone: '🧬',
    titulo: 'Pressões Biológicas e Genéticas',
    resumo:
      'Espécies exóticas invasoras (javali, mexilhão-dourado, capim-gordura), superexploração de espécies e poluição genética/OGMs/patógenos.',
    subproblemas: [
      {
        titulo: 'Espécies exóticas invasoras',
        descricao: 'Introdução ou dispersão de fauna ou flora não nativa (ex.: javali, mexilhão-dourado, capim-gordura) que desloca espécies locais por competição ou predação.'
      },
      {
        titulo: 'Superexploração de espécies',
        descricao: 'Caça ilegal, tráfico de animais silvestres, pesca industrial de arrasto e extração seletiva ilegal de madeira nobre.'
      },
      {
        titulo: 'Poluição genética e patógenos',
        descricao: 'Escapes de organismos geneticamente modificados (OGMs) sem contenção, monoculturas clonais de baixa diversidade e disseminação de zoonoses ou fungos patogênicos (como a quitridiomicose em anfíbios).'
      }
    ],
    palavrasChave: [
      'exotica', 'invasora', 'javali', 'mexilhao', 'capim-gordura', 'arrasto', 'madeira nobre',
      'genetica', 'ogm', 'transgenico', 'ctnbio', 'monocultura', 'zoonose', 'patogeno', 'quitridiomicose', 'anfibio'
    ],
    orgaosFederaisIds: ['ibama', 'icmbio', 'mapa', 'ctnbio', 'mpa', 'anvisa', 'pf', 'mpf_4ccr'],
    categoriasEstaduais: ['agropecuaria', 'florestal', 'oema', 'pm_ambiental', 'mpe'],
    competenciaMunicipal: 'Centros de Controle de Zoonoses (CCZ/SUS) e SEMMA para manejo sanitário e contenção local.'
  }
];

/**
 * 2. Catálogo Completo de Órgãos Federais e Nacionais que Recebem Denúncias Ambientais no Brasil
 */
export const ORGAOS_AMBIENTAIS_FEDERAIS_COMPLETO = [
  {
    id: 'ibama',
    sigla: 'IBAMA',
    nome: 'Instituto Brasileiro do Meio Ambiente e dos Recursos Naturais Renováveis',
    categoria: 'Fiscalização Ambiental Federal (SISNAMA)',
    telefone: '0800 061 8080 (Linha Verde)',
    email: 'linhaverde.sede@ibama.gov.br',
    url: 'https://www.gov.br/pt-br/servicos/apresentar-denuncia-ambiental',
    escopo: 'Desmatamento, incêndios, fauna silvestre, pesca, garimpo, poluição, DOF, agrotóxicos, espécies invasoras e licenciamento federal.'
  },
  {
    id: 'falabr',
    sigla: 'Fala.BR / CGU',
    nome: 'Plataforma Fala.BR — Denúncia Ambiental Federal (Anônima ou Identificada)',
    categoria: 'Ouvidoria Federal Unificada (Anonimato Garantido)',
    telefone: 'Atendimento Digital 24h',
    email: 'Protocolo eletrônico direto com opção anônima',
    url: 'https://falabr.cgu.gov.br/web/home',
    escopo: 'Encaminha denúncias com fotos/GPS para IBAMA, ICMBio, MMA, ANA, ANM, FUNAI, MAPA, ANVISA, CNEN, ANP e ANEEL.'
  },
  {
    id: 'icmbio',
    sigla: 'ICMBio',
    nome: 'Instituto Chico Mendes de Conservação da Biodiversidade',
    categoria: 'Unidades de Conservação Federais e Biodiversidade',
    telefone: '(61) 2028-9000',
    email: 'ouvidoria@icmbio.gov.br',
    url: 'https://www.gov.br/icmbio/pt-br',
    escopo: 'Parques Nacionais, RESEX, FLONAs, REBIOs, APAs Federais, tartarugas marinhas/corais, fauna ameaçada e espécies invasoras em UCs.'
  },
  {
    id: 'ana',
    sigla: 'ANA',
    nome: 'Agência Nacional de Águas e Saneamento Básico',
    categoria: 'Recursos Hídricos Federais e Segurança de Barragens',
    telefone: '(61) 2109-5400',
    email: 'ouvidoria@ana.gov.br',
    url: 'https://www.gov.br/ana/pt-br',
    escopo: 'Rios de domínio da União, outorga federal, barramentos, transposição de bacias, eutrofização e segurança de barragens (SNISB).'
  },
  {
    id: 'anm',
    sigla: 'ANM',
    nome: 'Agência Nacional de Mineração',
    categoria: 'Mineração, Garimpo e Barragens de Rejeitos',
    telefone: '(61) 3312-6611',
    email: 'ouvidoria@anm.gov.br',
    url: 'https://www.gov.br/anm/pt-br',
    escopo: 'Lavra clandestina, garimpo ilegal, extração irregular de areia/cascalho, explosões em lavras e barragens de mineração (SIGBM).'
  },
  {
    id: 'anp',
    sigla: 'ANP',
    nome: 'Agência Nacional do Petróleo, Gás Natural e Biocombustíveis',
    categoria: 'Petróleo, Combustíveis e Hidrocarbonetos',
    telefone: '0800 970 0267',
    email: 'crc@anp.gov.br',
    url: 'https://www.gov.br/anp/pt-br/canais_atendimento/fale-conosco',
    escopo: 'Derramamento de petróleo/óleo, vazamento em postos de combustíveis, prospecção sísmica marinha e incidentes com derivados.'
  },
  {
    id: 'marinha',
    sigla: 'Marinha / DPC',
    nome: 'Marinha do Brasil — Diretoria de Portos e Costas / Capitanias dos Portos',
    categoria: 'Águas Jurisdicionais, Mar Territorial e Poluição Naval',
    telefone: '185 (Emergências Marítimas e Fluviais)',
    email: 'dpc.ouvidoria@marinha.mil.br',
    url: 'https://www.marinha.mil.br/dpc/',
    escopo: 'Derramamento de óleo no mar/rios navegáveis, lixo/redes fantasma de navios, ruído subaquático naval e pesca ilegal em águas marinhas.'
  },
  {
    id: 'cnen',
    sigla: 'CNEN',
    nome: 'Comissão Nacional de Energia Nuclear',
    categoria: 'Segurança Nuclear e Contaminação Radioativa',
    telefone: '(21) 2586-1100 / Emergência Radiológica 24h via Fala.BR',
    email: 'ouvidoria@cnen.gov.br',
    url: 'https://www.gov.br/cnen/pt-br',
    escopo: 'Rejeitos radioativos, vazamentos de usinas nucleares, fontes radioativas abandonadas/órfãs e exposição a isótopos ionizantes.'
  },
  {
    id: 'mapa',
    sigla: 'MAPA',
    nome: 'Ministério da Agricultura e Pecuária — Defesa Agropecuária (SDA / VIGIAGRO)',
    categoria: 'Agrotóxicos, Abatedouros, Pragas Invasoras e Biossegurança',
    telefone: '0800 704 1995',
    email: 'ouvidoria@agro.gov.br',
    url: 'https://www.gov.br/agricultura/pt-br/canais_atendimento/ouvidoria',
    escopo: 'Agrotóxicos ilegais/contrabandeados, fertilizantes, abatedouros clandestinos (SIF), espécies invasoras/pragas e zoonoses.'
  },
  {
    id: 'ctnbio',
    sigla: 'CTNBio / MCTI',
    nome: 'Comissão Técnica Nacional de Biossegurança',
    categoria: 'Biossegurança e Organismos Geneticamente Modificados (OGMs)',
    telefone: '(61) 2033-7500',
    email: 'ctnbio@mcti.gov.br',
    url: 'https://ctnbio.mcti.gov.br/',
    escopo: 'Poluição genética, escapes de OGMs sem contenção e irregularidades em pesquisa/liberação comercial de transgênicos.'
  },
  {
    id: 'anvisa',
    sigla: 'ANVISA',
    nome: 'Agência Nacional de Vigilância Sanitária',
    categoria: 'Toxicologia, Fármacos e Resíduos de Serviços de Saúde',
    telefone: '0800 642 9782',
    email: 'ouvidoria@anvisa.gov.br',
    url: 'https://www.gov.br/anvisa/pt-br/canais_atendimento/ouvidoria',
    escopo: 'Descarte irregular de fármacos/antibióticos/resíduos hospitalares, toxicologia de agrotóxicos/biocidas e contaminantes sanitários.'
  },
  {
    id: 'mpa',
    sigla: 'MPA',
    nome: 'Ministério da Pesca e Aquicultura',
    categoria: 'Ordenamento Pesqueiro e Defeso',
    telefone: '(61) 3276-4400',
    email: 'ouvidoria@mpa.gov.br',
    url: 'https://www.gov.br/mpa/pt-br',
    escopo: 'Pesca industrial de arrasto ilegal, violação de períodos de defeso (piracema), petrechos proibidos e aquicultura irregular.'
  },
  {
    id: 'aneel',
    sigla: 'ANEEL',
    nome: 'Agência Nacional de Energia Elétrica',
    categoria: 'Hidrelétricas, Termoelétricas e Energia',
    telefone: '167 (Central ANEEL)',
    email: 'ouvidoria@aneel.gov.br',
    url: 'https://www.gov.br/aneel/pt-br/canais_atendimento/ouvidoria',
    escopo: 'Barramentos hidrelétricos, poluição térmica/atmosférica de usinas termoelétricas e impactos de linhas de transmissão.'
  },
  {
    id: 'sfb',
    sigla: 'SFB / SICAR',
    nome: 'Serviço Florestal Brasileiro (CAR / Florestas Públicas)',
    categoria: 'Cadastro Ambiental Rural e Florestas Públicas Federais',
    telefone: '(61) 2028-7244',
    email: 'ouvidoria@florestal.gov.br',
    url: 'https://www.gov.br/florestal/pt-br',
    escopo: 'Sobreposição fraudulenta no CAR, grilagem de florestas públicas federais, Reserva Legal e concessões florestais.'
  },
  {
    id: 'sinir_mma',
    sigla: 'SINIR / MMA',
    nome: 'Ministério do Meio Ambiente e Mudança do Clima — SINIR / MTR Nacional',
    categoria: 'Resíduos Sólidos, Logística Reversa e MTR',
    telefone: '(61) 2028-1000',
    email: 'ouvidoria@mma.gov.br',
    url: 'https://sinir.gov.br/',
    escopo: 'Política Nacional de Resíduos Sólidos (PNRS), lixões, Manifesto de Transporte de Resíduos (MTR), REEE e logística reversa.'
  },
  {
    id: 'funai',
    sigla: 'FUNAI',
    nome: 'Fundação Nacional dos Povos Indígenas',
    categoria: 'Proteção Territorial e Ambiental em Terras Indígenas',
    telefone: '(61) 3247-6000',
    email: 'ouvidoria@funai.gov.br',
    url: 'https://www.gov.br/funai/pt-br',
    escopo: 'Invasões, garimpo, desmatamento, grilagem e contaminação por mercúrio em Terras Indígenas.'
  },
  {
    id: 'defesa_civil',
    sigla: 'Defesa Civil / CEMADEN',
    nome: 'Defesa Civil Nacional (MIDR) e CEMADEN',
    categoria: 'Emergências Climáticas, Desastres e Barragens',
    telefone: '199 (Defesa Civil)',
    email: 'sedec@mdr.gov.br',
    url: 'https://www.gov.br/mdr/pt-br/assuntos/protecao-e-defesa-civil',
    escopo: 'Risco de rompimento de barragens, enchentes, deslizamentos, secas severas e eventos climáticos extremos.'
  },
  {
    id: 'bombeiros',
    sigla: 'Bombeiros (193)',
    nome: 'Corpo de Bombeiros Militar (Emergência Ambiental)',
    categoria: 'Resposta Imediata a Fogo e Produtos Perigosos',
    telefone: '193',
    email: 'Acionamento telefônico 24h',
    url: 'https://www.gov.br/mj/pt-br',
    escopo: 'Incêndios florestais em curso, queimadas descontroladas e vazamentos agudos de produtos químicos/combustíveis.'
  },
  {
    id: 'pf',
    sigla: 'Polícia Federal',
    nome: 'Polícia Federal — Comunicação de Crimes Ambientais (Comunica PF)',
    categoria: 'Investigação Penal Federal (Lei nº 9.605/1998)',
    telefone: '194 (ou Delegacia PF local)',
    email: 'Atendimento sigiloso via Comunica PF',
    url: 'https://www.gov.br/pf/pt-br/canais_atendimento/comunicacao-de-crimes',
    escopo: 'Garimpo ilegal, biopirataria, tráfico interestadual/internacional de fauna, crimes em terras da União e fronteiras.'
  },
  {
    id: 'prf',
    sigla: 'PRF (191)',
    nome: 'Polícia Rodoviária Federal',
    categoria: 'Fiscalização em Rodovias Federais',
    telefone: '191',
    email: 'ouvidoria@prf.gov.br',
    url: 'https://www.gov.br/prf/pt-br',
    escopo: 'Transporte ilegal de madeira nativa (sem DOF), carvão vegetal, animais silvestres e cargas de resíduos perigosos em BRs.'
  },
  {
    id: 'mpf_4ccr',
    sigla: 'MPF (4ª CCR)',
    nome: 'Ministério Público Federal — 4ª Câmara (Meio Ambiente) / Sala do Cidadão',
    categoria: 'Justiça Federal e Ação Civil Pública Ambiental',
    telefone: '(61) 3105-5100',
    email: 'Portal SAC/MPF',
    url: 'https://apps.mpf.mp.br/ouvidoria/app/cidadao/',
    escopo: 'Crimes ambientais federais, omissão de órgãos fiscalizadores, danos climáticos, mineração, rios federais e povos tradicionais.'
  },
  {
    id: 'dpu_oges',
    sigla: 'DPU / OGES',
    nome: 'Defensoria Pública da União — Observatório do Garimpo e Socioambiental',
    categoria: 'Defesa Jurídica Gratuita de Atingidos e Comunidades',
    telefone: '(61) 3318-7617 (WhatsApp DPU)',
    email: 'Portal oficial oges.dpu.def.br',
    url: 'https://oges.dpu.def.br/',
    escopo: 'Denúncias de garimpo ilegal, mercúrio, desastres socioambientais e defesa gratuita de comunidades vulneráveis atingidas.'
  }
];

/**
 * 3. Rede Estadual Especializada por UF (27 Estados + DF)
 * Complementa a OEMA principal (ORGAOS_AMBIENTAIS_POR_UF) com os órgãos estaduais específicos
 * de Recursos Hídricos, Florestas/UCs/Fauna, Defesa Agropecuária (agrotóxicos/abatedouros/invasoras)
 * e Polícia Militar Ambiental.
 */
export const REDE_AMBIENTAL_ESTADUAL_ESPECIALIZADA = {
  AC: {
    hidrico: { sigla: 'SEMA-AC / IMAC', nome: 'Secretaria de Meio Ambiente e IMAC (Gestão Hídrica)', url: 'https://sema.ac.gov.br/' },
    florestal: { sigla: 'SEMA-AC', nome: 'SEMA-AC (UCs Estaduais e Florestas)', url: 'https://sema.ac.gov.br/' },
    agropecuaria: { sigla: 'IDAF-AC', nome: 'Instituto de Defesa Agropecuária e Florestal do Acre (IDAF)', url: 'https://idaf.ac.gov.br/' },
    pm_ambiental: { sigla: 'BPA-PMAC', nome: 'Batalhão de Policiamento Ambiental do Acre — 190 / 181', telefone: '190 / 181' }
  },
  AL: {
    hidrico: { sigla: 'SEMARH-AL', nome: 'Secretaria do Meio Ambiente e dos Recursos Hídricos de Alagoas', url: 'https://www.semarh.al.gov.br/' },
    florestal: { sigla: 'IMA-AL', nome: 'IMA-AL (Gerência de Fauna, Flora e UCs)', url: 'https://www2.ima.al.gov.br/' },
    agropecuaria: { sigla: 'ADEAL', nome: 'Agência de Defesa e Inspeção Agropecuária de Alagoas (ADEAL)', url: 'https://www.adeal.al.gov.br/' },
    pm_ambiental: { sigla: 'BPA-PMAL', nome: 'Batalhão de Polícia Ambiental de Alagoas — 190 / 181', telefone: '190 / 181' }
  },
  AP: {
    hidrico: { sigla: 'SEMA-AP', nome: 'SEMA-AP (Coordenadoria de Recursos Hídricos)', url: 'https://sema.portal.ap.gov.br/' },
    florestal: { sigla: 'IEF-AP / SEMA-AP', nome: 'Instituto Estadual de Florestas e SEMA-AP', url: 'https://sema.portal.ap.gov.br/' },
    agropecuaria: { sigla: 'DIAGRO-AP', nome: 'Agência de Defesa e Inspeção Agropecuária do Amapá (DIAGRO)', url: 'https://diagro.portal.ap.gov.br/' },
    pm_ambiental: { sigla: 'BA-PMAP', nome: 'Batalhão Ambiental da PMAP — 190 / 181', telefone: '190 / 181' }
  },
  AM: {
    hidrico: { sigla: 'SEMA-AM / IPAAM', nome: 'SEMA-AM e IPAAM (Outorga e Recursos Hídricos)', url: 'https://www.ipaam.am.gov.br/' },
    florestal: { sigla: 'SEMA-AM', nome: 'SEMA-AM (Gestão de Unidades de Conservação Estaduais)', url: 'https://meioambiente.am.gov.br/' },
    agropecuaria: { sigla: 'ADAF-AM', nome: 'Agência de Defesa Agropecuária e Florestal do Amazonas (ADAF)', url: 'https://www.adaf.am.gov.br/' },
    pm_ambiental: { sigla: 'BPAmb-PMAM', nome: 'Batalhão de Policiamento Ambiental do Amazonas — 190 / 181', telefone: '190 / 181' }
  },
  BA: {
    hidrico: { sigla: 'INEMA-BA', nome: 'INEMA-BA (Outorga de Recursos Hídricos e Barragens)', url: 'https://www.inema.ba.gov.br/' },
    florestal: { sigla: 'INEMA-BA', nome: 'INEMA-BA (Unidades de Conservação, Flora e CETAS)', url: 'https://www.inema.ba.gov.br/' },
    agropecuaria: { sigla: 'ADAB-BA', nome: 'Agência Estadual de Defesa Agropecuária da Bahia (ADAB)', url: 'https://www.adab.ba.gov.br/' },
    pm_ambiental: { sigla: 'COPPA-PMBA', nome: 'Companhia Independente de Polícia de Proteção Ambiental (COPPA) — 190 / 181', telefone: '190 / 181' }
  },
  CE: {
    hidrico: { sigla: 'COGERH / SRH-CE', nome: 'Companhia de Gestão dos Recursos Hídricos do Ceará (COGERH)', url: 'https://portal.cogerh.com.br/' },
    florestal: { sigla: 'SEMA-CE / SEMACE', nome: 'SEMA-CE (UCs Estaduais) e SEMACE (Flora/Fauna)', url: 'https://www.sema.ce.gov.br/' },
    agropecuaria: { sigla: 'ADAGRI-CE', nome: 'Agência de Defesa Agropecuária do Ceará (ADAGRI)', url: 'https://www.adagri.ce.gov.br/' },
    pm_ambiental: { sigla: 'BPMA-PMCE', nome: 'Batalhão de Polícia do Meio Ambiente do Ceará — 190 / 181', telefone: '190 / 181' }
  },
  DF: {
    hidrico: { sigla: 'ADASA-DF', nome: 'Agência Reguladora de Águas, Energia e Saneamento do DF (ADASA)', url: 'https://www.adasa.df.gov.br/' },
    florestal: { sigla: 'IBRAM-DF', nome: 'Brasília Ambiental (IBRAM — Parques, UCs e Fauna do DF)', url: 'https://www.ibram.df.gov.br/' },
    agropecuaria: { sigla: 'SEAGRI-DF', nome: 'Subsecretaria de Defesa Agropecuária do DF (SEAGRI-DF)', url: 'https://www.agricultura.df.gov.br/' },
    pm_ambiental: { sigla: 'BPMA-PMDF', nome: 'Batalhão de Polícia Militar Ambiental do DF — 190 / 197', telefone: '190 / 197' }
  },
  ES: {
    hidrico: { sigla: 'AGERH-ES', nome: 'Agência Estadual de Recursos Hídricos do Espírito Santo (AGERH)', url: 'https://agerh.es.gov.br/' },
    florestal: { sigla: 'IEMA-ES / IDAF-ES', nome: 'IEMA-ES (UCs) e IDAF-ES (Florestas e Fauna)', url: 'https://iema.es.gov.br/' },
    agropecuaria: { sigla: 'IDAF-ES', nome: 'Instituto de Defesa Agropecuária e Florestal do Espírito Santo (IDAF)', url: 'https://idaf.es.gov.br/' },
    pm_ambiental: { sigla: 'BPMA-PMES', nome: 'Batalhão de Polícia Militar Ambiental do ES — 190 / 181', telefone: '190 / 181' }
  },
  GO: {
    hidrico: { sigla: 'SEMAD-GO', nome: 'SEMAD-GO (Superintendência de Recursos Hídricos e Saneamento)', url: 'https://goias.gov.br/meioambiente/' },
    florestal: { sigla: 'SEMAD-GO', nome: 'SEMAD-GO (UCs Estaduais, Flora e CETAS-GO)', url: 'https://goias.gov.br/meioambiente/' },
    agropecuaria: { sigla: 'AGRODEFESA-GO', nome: 'Agência Goiana de Defesa Agropecuária (Agrodefesa)', url: 'https://goias.gov.br/agrodefesa/' },
    pm_ambiental: { sigla: 'BPMA-PMGO', nome: 'Batalhão Ambiental da Polícia Militar de Goiás — 190 / 181', telefone: '190 / 181' }
  },
  MA: {
    hidrico: { sigla: 'SEMA-MA', nome: 'SEMA-MA (Superintendência de Recursos Hídricos)', url: 'https://www.sema.ma.gov.br/' },
    florestal: { sigla: 'SEMA-MA', nome: 'SEMA-MA (Biodiversidade, UCs e Áreas Protegidas)', url: 'https://www.sema.ma.gov.br/' },
    agropecuaria: { sigla: 'AGED-MA', nome: 'Agência Estadual de Defesa Agropecuária do Maranhão (AGED)', url: 'https://aged.ma.gov.br/' },
    pm_ambiental: { sigla: 'BPA-PMMA', nome: 'Batalhão de Polícia Ambiental do Maranhão — 190 / 181', telefone: '190 / 181' }
  },
  MT: {
    hidrico: { sigla: 'SEMA-MT', nome: 'SEMA-MT (Superintendência de Recursos Hídricos)', url: 'https://www.sema.mt.gov.br/' },
    florestal: { sigla: 'SEMA-MT', nome: 'SEMA-MT (Gestão Florestal, UCs e Fauna)', url: 'https://www.sema.mt.gov.br/' },
    agropecuaria: { sigla: 'INDEA-MT', nome: 'Instituto de Defesa Agropecuária de Mato Grosso (INDEA-MT)', url: 'https://www.indea.mt.gov.br/' },
    pm_ambiental: { sigla: 'BPMPA-PMMT', nome: 'Batalhão de Polícia Militar de Proteção Ambiental de MT — 190 / 181', telefone: '190 / 181' }
  },
  MS: {
    hidrico: { sigla: 'IMASUL-MS', nome: 'IMASUL-MS (Gerência de Recursos Hídricos e Outorga)', url: 'https://www.imasul.ms.gov.br/' },
    florestal: { sigla: 'IMASUL-MS', nome: 'IMASUL-MS (UCs Estaduais, CRAS/Fauna e Florestas)', url: 'https://www.imasul.ms.gov.br/' },
    agropecuaria: { sigla: 'IAGRO-MS', nome: 'Agência Estadual de Defesa Sanitária Animal e Vegetal (IAGRO)', url: 'https://www.iagro.ms.gov.br/' },
    pm_ambiental: { sigla: 'PMA-MS', nome: 'Polícia Militar Ambiental de Mato Grosso do Sul — 190 / 181', telefone: '190 / 181' }
  },
  MG: {
    hidrico: { sigla: 'IGAM-MG', nome: 'Instituto Mineiro de Gestão das Águas (IGAM — Outorga e Poços)', url: 'https://www.igam.mg.gov.br/' },
    florestal: { sigla: 'IEF-MG / FEAM-MG', nome: 'Instituto Estadual de Florestas (IEF — Flora/UCs/Fauna) e FEAM (Indústrias/MTR-MG/Barragens)', url: 'https://www.ief.mg.gov.br/' },
    agropecuaria: { sigla: 'IMA-MG', nome: 'Instituto Mineiro de Agropecuária (IMA — Agrotóxicos e Abatedouros)', url: 'https://www.ima.mg.gov.br/' },
    pm_ambiental: { sigla: 'BPM MAmb-PMMG', nome: 'Polícia Militar de Meio Ambiente de Minas Gerais — 190 / 181', telefone: '190 / 181' }
  },
  PA: {
    hidrico: { sigla: 'SEMAS-PA', nome: 'SEMAS-PA (Diretoria de Recursos Hídricos)', url: 'https://www.semas.pa.gov.br/' },
    florestal: { sigla: 'IDEFLOR-Bio / SEMAS-PA', nome: 'Instituto de Desenvolvimento Florestal e da Biodiversidade do Pará (IDEFLOR-Bio)', url: 'https://ideflorbio.pa.gov.br/' },
    agropecuaria: { sigla: 'ADEPARÁ', nome: 'Agência de Defesa Agropecuária do Estado do Pará (ADEPARÁ)', url: 'https://www.adepara.pa.gov.br/' },
    pm_ambiental: { sigla: 'BPA-PMPA', nome: 'Batalhão de Polícia Ambiental do Pará — 190 / 181', telefone: '190 / 181' }
  },
  PB: {
    hidrico: { sigla: 'AESA-PB', nome: 'Agência Executiva de Gestão das Águas da Paraíba (AESA)', url: 'https://www.aesa.pb.gov.br/' },
    florestal: { sigla: 'SUDEMA-PB', nome: 'SUDEMA-PB (Florestas, UCs e Fauna)', url: 'https://sudema.pb.gov.br/' },
    agropecuaria: { sigla: 'SEDAP-PB', nome: 'Gerência Executiva de Defesa Agropecuária da Paraíba', url: 'https://paraiba.pb.gov.br/diretas/secretaria-de-desenvolvimento-da-agropecuaria-e-da-pesca' },
    pm_ambiental: { sigla: 'BPAmb-PMPB', nome: 'Batalhão de Polícia Ambiental da Paraíba — 190 / 181', telefone: '190 / 181' }
  },
  PR: {
    hidrico: { sigla: 'IAT-PR', nome: 'Instituto Água e Terra (IAT — Outorga e Recursos Hídricos)', url: 'https://www.iat.pr.gov.br/' },
    florestal: { sigla: 'IAT-PR', nome: 'Instituto Água e Terra (IAT — Florestas, UCs e Fauna)', url: 'https://www.iat.pr.gov.br/' },
    agropecuaria: { sigla: 'ADAPAR-PR', nome: 'Agência de Defesa Agropecuária do Paraná (ADAPAR)', url: 'https://www.adapar.pr.gov.br/' },
    pm_ambiental: { sigla: 'BPMA-PMPR', nome: 'Batalhão de Polícia Ambiental — Força Verde (PMPR) — 190 / 181', telefone: '190 / 181' }
  },
  PE: {
    hidrico: { sigla: 'APAC-PE', nome: 'Agência Pernambucana de Águas e Clima (APAC)', url: 'https://www.apac.pe.gov.br/' },
    florestal: { sigla: 'CPRH-PE', nome: 'Agência Estadual de Meio Ambiente (CPRH — UCs, Flora e CETRAS)', url: 'https://www2.cprh.pe.gov.br/' },
    agropecuaria: { sigla: 'ADAGRO-PE', nome: 'Agência de Defesa e Fiscalização Agropecuária de Pernambuco (ADAGRO)', url: 'https://www.adagro.pe.gov.br/' },
    pm_ambiental: { sigla: 'CIPOMA-PMPE', nome: 'Companhia Independente de Policiamento do Meio Ambiente (CIPOMA) — 190 / 181', telefone: '190 / 181' }
  },
  PI: {
    hidrico: { sigla: 'SEMARH-PI', nome: 'Secretaria de Meio Ambiente e Recursos Hídricos do Piauí (SEMARH)', url: 'https://www.semarh.pi.gov.br/' },
    florestal: { sigla: 'SEMARH-PI', nome: 'SEMARH-PI (UCs Estaduais, Flora e Fauna)', url: 'https://www.semarh.pi.gov.br/' },
    agropecuaria: { sigla: 'ADAPI-PI', nome: 'Agência de Defesa Agropecuária do Piauí (ADAPI)', url: 'https://www.adapi.pi.gov.br/' },
    pm_ambiental: { sigla: 'BPA-PMPI', nome: 'Batalhão de Polícia Ambiental do Piauí — 190 / 181', telefone: '190 / 181' }
  },
  RJ: {
    hidrico: { sigla: 'INEA-RJ', nome: 'INEA-RJ (Outorga de Recursos Hídricos e Segurança de Barragens)', url: 'https://www.inea.rj.gov.br/' },
    florestal: { sigla: 'INEA-RJ', nome: 'INEA-RJ (DIBAP — Parques Estaduais, Flora e Fauna)', url: 'https://www.inea.rj.gov.br/' },
    agropecuaria: { sigla: 'SEAPPA-RJ', nome: 'Superintendência de Defesa Agropecuária do Estado do Rio de Janeiro', url: 'https://www.rj.gov.br/agricultura/' },
    pm_ambiental: { sigla: 'CPAm-PMERJ', nome: 'Comando de Polícia Ambiental do RJ (Linha Verde 0300 253 1177 / 190)', telefone: '0300 253 1177 / 190' }
  },
  RN: {
    hidrico: { sigla: 'IGARN-RN', nome: 'Instituto de Gestão das Águas do Rio Grande do Norte (IGARN)', url: 'https://www.igarn.rn.gov.br/' },
    florestal: { sigla: 'IDEMA-RN', nome: 'IDEMA-RN (Unidades de Conservação, Flora e Fauna)', url: 'https://www.idema.rn.gov.br/' },
    agropecuaria: { sigla: 'IDIARN-RN', nome: 'Instituto de Defesa e Inspeção Agropecuária do RN (IDIARN)', url: 'https://www.idiarn.rn.gov.br/' },
    pm_ambiental: { sigla: 'BPAmb-PMRN', nome: 'Batalhão de Polícia Ambiental do RN — 190 / 181', telefone: '190 / 181' }
  },
  RS: {
    hidrico: { sigla: 'SEMA-RS (DRHS)', nome: 'SEMA-RS — Departamento de Recursos Hídricos e Saneamento', url: 'https://www.sema.rs.gov.br/' },
    florestal: { sigla: 'SEMA-RS / FEPAM', nome: 'SEMA-RS (UCs, Flora e Fauna) e FEPAM (Licenciamento/MTR)', url: 'https://www.sema.rs.gov.br/' },
    agropecuaria: { sigla: 'SEAPI-RS', nome: 'Secretaria da Agricultura, Pecuária e Irrigação (Defesa Agropecuária RS)', url: 'https://www.agricultura.rs.gov.br/' },
    pm_ambiental: { sigla: 'CABM-RS', nome: 'Comando Ambiental da Brigada Militar (PATRAM) — 190 / 181', telefone: '190 / 181' }
  },
  RO: {
    hidrico: { sigla: 'SEDAM-RO', nome: 'SEDAM-RO (Coordenadoria de Recursos Hídricos)', url: 'https://rondonia.ro.gov.br/sedam/' },
    florestal: { sigla: 'SEDAM-RO', nome: 'SEDAM-RO (UCs Estaduais e Desenvolvimento Florestal)', url: 'https://rondonia.ro.gov.br/sedam/' },
    agropecuaria: { sigla: 'IDARON-RO', nome: 'Agência de Defesa Sanitária Agrosilvopastoril de Rondônia (IDARON)', url: 'https://www.idaron.ro.gov.br/' },
    pm_ambiental: { sigla: 'BPA-PMRO', nome: 'Batalhão de Polícia Ambiental de Rondônia — 190 / 181', telefone: '190 / 181' }
  },
  RR: {
    hidrico: { sigla: 'FEMARH-RR', nome: 'FEMARH-RR (Diretoria de Recursos Hídricos)', url: 'https://femarh.rr.gov.br/' },
    florestal: { sigla: 'FEMARH-RR', nome: 'FEMARH-RR (Florestas, UCs e Monitoramento Ambiental)', url: 'https://femarh.rr.gov.br/' },
    agropecuaria: { sigla: 'ADERR-RR', nome: 'Agência de Defesa Agropecuária de Roraima (ADERR)', url: 'https://aderr.rr.gov.br/' },
    pm_ambiental: { sigla: 'CIPA-PMRR', nome: 'Companhia Independente de Policiamento Ambiental de RR — 190 / 181', telefone: '190 / 181' }
  },
  SC: {
    hidrico: { sigla: 'SEMAE-SC', nome: 'Secretaria do Meio Ambiente e Economia Verde (Recursos Hídricos SC)', url: 'https://www.semae.sc.gov.br/' },
    florestal: { sigla: 'IMA-SC', nome: 'Instituto do Meio Ambiente de SC (IMA — UCs, Flora, Fauna e MTR)', url: 'https://www.ima.sc.gov.br/' },
    agropecuaria: { sigla: 'CIDASC-SC', nome: 'Companhia Integrada de Desenvolvimento Agrícola de SC (CIDASC)', url: 'https://www.cidasc.sc.gov.br/' },
    pm_ambiental: { sigla: 'CPMA-PMSC', nome: 'Comando de Polícia Militar Ambiental de Santa Catarina — 190 / 181', telefone: '190 / 181' }
  },
  SP: {
    hidrico: { sigla: 'SP Águas (ex-DAEE)', nome: 'Agência de Águas do Estado de São Paulo (SP Águas — Outorga e Poços)', url: 'https://www.spaguas.sp.gov.br/' },
    florestal: { sigla: 'Fundação Florestal / SEMIL-SP', nome: 'Fundação Florestal (UCs Estaduais) e SEMIL-SP (Fauna/Flora) + CETESB', url: 'https://www.infraestruturameioambiente.sp.gov.br/fundacaoflorestal/' },
    agropecuaria: { sigla: 'CDA-SP', nome: 'Coordenadoria de Defesa Agropecuária de São Paulo (CDA)', url: 'https://www.defesa.agricultura.sp.gov.br/' },
    pm_ambiental: { sigla: 'CPAmb-PMESP', nome: 'Polícia Militar Ambiental de São Paulo — 190 / 181', telefone: '190 / 181' }
  },
  SE: {
    hidrico: { sigla: 'SEMAC-SE', nome: 'Secretaria do Meio Ambiente, Sustentabilidade e Ações Climáticas (Recursos Hídricos SE)', url: 'https://semac.se.gov.br/' },
    florestal: { sigla: 'ADEMA-SE', nome: 'Administração Estadual do Meio Ambiente (ADEMA — UCs, Flora e Fauna)', url: 'https://adema.se.gov.br/' },
    agropecuaria: { sigla: 'EMDAGRO-SE', nome: 'Empresa de Desenvolvimento Agropecuário de Sergipe (Defesa Agropecuária)', url: 'https://emdagro.se.gov.br/' },
    pm_ambiental: { sigla: 'PPAmb-PMSE', nome: 'Pelotão de Polícia Ambiental de Sergipe — 190 / 181', telefone: '190 / 181' }
  },
  TO: {
    hidrico: { sigla: 'NATURATINS / SEMARH-TO', nome: 'NATURATINS e SEMARH-TO (Outorga e Recursos Hídricos)', url: 'https://www.to.gov.br/naturatins' },
    florestal: { sigla: 'NATURATINS', nome: 'Instituto Natureza do Tocantins (NATURATINS — UCs, Flora e Fauna)', url: 'https://www.to.gov.br/naturatins' },
    agropecuaria: { sigla: 'ADAPEC-TO', nome: 'Agência de Defesa Agropecuária do Tocantins (ADAPEC)', url: 'https://www.to.gov.br/adapec' },
    pm_ambiental: { sigla: 'BPMA-PMTO', nome: 'Batalhão de Polícia Militar Ambiental do Tocantins — 190 / 181', telefone: '190 / 181' }
  }
};

/**
 * 4. Unidades Georreferenciadas para o Mapa da Etapa 3.1 Localização
 * Gera pontos no mapa para:
 * - Rede Estadual Ambiental Especializada nas 27 UFs (Recursos Hídricos, Florestas/Fauna, Defesa Agropecuária e PM Ambiental)
 * - Órgãos Federais Especializados (ANA, ANM, FUNAI, PF, ANP, Marinha, CNEN, MAPA, CTNBio, ANVISA, MPA, ANEEL, SFB, SINIR/MMA, Defesa Civil/CEMADEN e PRF)
 */
function gerarUnidadesOrgaosEspecializadosMapa() {
  const lista = [];

  // Mapa de coordenadas de referência por UF (capital estadual)
  const capitalPorUf = {};
  UNIDADES_DEFENSORIA.forEach((u) => {
    if (!capitalPorUf[u.uf] && typeof u.lat === 'number' && typeof u.lng === 'number') {
      capitalPorUf[u.uf] = { cidade: u.cidade, lat: u.lat, lng: u.lng };
    }
  });

  // 4.1. Rede Estadual Especializada nas 27 UFs (com pequeno deslocamento para não sobrepor pinos no mapa)
  const metaCategorias = {
    hidrico: {
      rotulo: 'Recursos Hídricos / Outorga',
      dLat: 0.019,
      dLng: -0.016,
      servicos: [
        '💧 Outorga de Captação, Poços e Barramentos',
        '🌊 Fiscalização de Efluentes e Corpos d’Água',
        '📋 Gestão Estadual de Recursos Hídricos'
      ]
    },
    florestal: {
      rotulo: 'Florestas, UCs e Fauna Silvestre',
      dLat: -0.018,
      dLng: 0.017,
      servicos: [
        '🌳 Proteção de Florestas, APPs, Reserva Legal e UCs Estaduais',
        '🦜 Resgate e Proteção de Fauna Silvestre (CETAS / IEF)',
        '🔥 Combate a Desmatamento e Queimadas'
      ]
    },
    agropecuaria: {
      rotulo: 'Defesa Agropecuária (Agrotóxicos / Abatedouros / Invasoras)',
      dLat: 0.021,
      dLng: 0.018,
      servicos: [
        '🚜 Fiscalização de Agrotóxicos e Embalagens Vazias',
        '🥩 Abatedouros Clandestinos e Inspeção Sanitária',
        '🧬 Controle de Espécies Exóticas Invasoras e Zoonoses'
      ]
    },
    pm_ambiental: {
      rotulo: 'Polícia Militar Ambiental (Flagrantes)',
      dLat: -0.021,
      dLng: -0.017,
      servicos: [
        '🚔 Atendimento a Flagrantes Ambientais (190 / 181)',
        '🦜 Combate à Caça Predatória, Tráfico de Fauna e Pesca na Piracema',
        '🪵 Fiscalização de Carvoarias, Madeira Ilegal e Queimadas'
      ]
    }
  };

  Object.entries(REDE_AMBIENTAL_ESTADUAL_ESPECIALIZADA).forEach(([uf, rede]) => {
    const ref = capitalPorUf[uf];
    if (!ref) return;

    Object.entries(metaCategorias).forEach(([catKey, meta]) => {
      const org = rede[catKey];
      if (!org) return;
      lista.push({
        id: `esp-${catKey}-${uf.toLowerCase()}`,
        esfera: 'AMBIENTAL',
        siglaCurta: org.sigla,
        categoriaOrgao: catKey,
        uf,
        cidade: ref.cidade,
        nome: `${org.nome} (${uf})`,
        instituicao: `${meta.rotulo} — ${uf}`,
        endereco: `Sede Estadual em ${ref.cidade} - ${uf} (atuação em todo o Estado de ${uf})`,
        telefone: org.telefone || 'Consultar portal oficial / Ouvidoria Estadual (155 ou 162)',
        email: 'Atendimento via Portal / Ouvidoria Oficial',
        horario: catKey === 'pm_ambiental' ? 'Emergência 24h (190 / 181)' : 'Atendimento institucional e protocolo online',
        site: org.url || 'https://falabr.cgu.gov.br/web/home',
        denunciaUrl: org.url || 'https://falabr.cgu.gov.br/web/home',
        lat: Number((ref.lat + meta.dLat).toFixed(5)),
        lng: Number((ref.lng + meta.dLng).toFixed(5)),
        servicos: meta.servicos
      });
    });
  });

  // 4.2. Órgãos Federais Especializados (Sedes Nacionais + Polos Regionais Estratégicos)
  const federaisMapa = [
    // ANM — Polos Mineradores + Sede Nacional
    { id: 'anm-df', orgaoId: 'anm', uf: 'DF', cidade: 'Brasília', lat: -15.7918, lng: -47.8825, nome: 'ANM — Sede Nacional (Mineração, Garimpo e Barragens)' },
    { id: 'anm-mg', orgaoId: 'anm', uf: 'MG', cidade: 'Belo Horizonte', lat: -19.9324, lng: -43.9382, nome: 'ANM — Gerência Regional de Minas Gerais (Barragens e Mineração)' },
    { id: 'anm-pa', orgaoId: 'anm', uf: 'PA', cidade: 'Belém', lat: -1.4486, lng: -48.4812, nome: 'ANM — Gerência Regional do Pará (Mineração e Garimpo)' },
    { id: 'anm-ba', orgaoId: 'anm', uf: 'BA', cidade: 'Salvador', lat: -12.9742, lng: -38.4981, nome: 'ANM — Gerência Regional da Bahia (Mineração e Barragens)' },
    { id: 'anm-go', orgaoId: 'anm', uf: 'GO', cidade: 'Goiânia', lat: -16.6805, lng: -49.2542, nome: 'ANM — Gerência Regional de Goiás' },
    { id: 'anm-mt', orgaoId: 'anm', uf: 'MT', cidade: 'Cuiabá', lat: -15.5964, lng: -56.0912, nome: 'ANM — Gerência Regional de Mato Grosso (Garimpo e Lavra)' },
    { id: 'anm-sp', orgaoId: 'anm', uf: 'SP', cidade: 'São Paulo', lat: -23.5612, lng: -46.6558, nome: 'ANM — Gerência Regional de São Paulo' },
    { id: 'anm-ro', orgaoId: 'anm', uf: 'RO', cidade: 'Porto Velho', lat: -8.7612, lng: -63.8998, nome: 'ANM — Gerência Regional de Rondônia (Garimpo no Madeira)' },
    { id: 'anm-rs', orgaoId: 'anm', uf: 'RS', cidade: 'Porto Alegre', lat: -30.0298, lng: -51.2245, nome: 'ANM — Gerência Regional do Rio Grande do Sul' },

    // ANA — Recursos Hídricos Federais
    { id: 'ana-df', orgaoId: 'ana', uf: 'DF', cidade: 'Brasília', lat: -15.8112, lng: -47.9412, nome: 'ANA — Agência Nacional de Águas e Saneamento Básico (Sede Nacional)' },

    // FUNAI — Sede + Coordenações Regionais
    { id: 'funai-df', orgaoId: 'funai', uf: 'DF', cidade: 'Brasília', lat: -15.7985, lng: -47.8915, nome: 'FUNAI — Sede Nacional (Proteção de Terras Indígenas)' },
    { id: 'funai-am', orgaoId: 'funai', uf: 'AM', cidade: 'Manaus', lat: -3.1128, lng: -60.0185, nome: 'FUNAI — Coordenação Regional Manaus (Amazônia)' },
    { id: 'funai-rr', orgaoId: 'funai', uf: 'RR', cidade: 'Boa Vista', lat: 2.8255, lng: -60.6712, nome: 'FUNAI — Coordenação Regional Roraima (TI Yanomami / Raposa)' },
    { id: 'funai-pa', orgaoId: 'funai', uf: 'PA', cidade: 'Belém', lat: -1.4592, lng: -48.4962, nome: 'FUNAI — Coordenação Regional Pará' },
    { id: 'funai-mt', orgaoId: 'funai', uf: 'MT', cidade: 'Cuiabá', lat: -15.6042, lng: -56.0825, nome: 'FUNAI — Coordenação Regional Cuiabá (Xingu / Mato Grosso)' },
    { id: 'funai-ms', orgaoId: 'funai', uf: 'MS', cidade: 'Campo Grande', lat: -20.4622, lng: -54.6185, nome: 'FUNAI — Coordenação Regional Mato Grosso do Sul' },

    // Polícia Federal — Crimes Ambientais (Sede + Superintendências Regionais)
    { id: 'pf-df', orgaoId: 'pf', uf: 'DF', cidade: 'Brasília', lat: -15.8054, lng: -47.9012, nome: 'Polícia Federal — Diretoria de Meio Ambiente e Amazônia (DMAA / Sede)' },
    { id: 'pf-am', orgaoId: 'pf', uf: 'AM', cidade: 'Manaus', lat: -3.0985, lng: -60.0085, nome: 'Polícia Federal — Superintendência Regional AM (DELEMAPH)' },
    { id: 'pf-pa', orgaoId: 'pf', uf: 'PA', cidade: 'Belém', lat: -1.4285, lng: -48.4685, nome: 'Polícia Federal — Superintendência Regional PA (DELEMAPH)' },
    { id: 'pf-mg', orgaoId: 'pf', uf: 'MG', cidade: 'Belo Horizonte', lat: -19.9415, lng: -43.9522, nome: 'Polícia Federal — Superintendência Regional MG (Crimes Ambientais)' },
    { id: 'pf-sp', orgaoId: 'pf', uf: 'SP', cidade: 'São Paulo', lat: -23.5192, lng: -46.6915, nome: 'Polícia Federal — Superintendência Regional SP (DELEMAPH)' },
    { id: 'pf-rj', orgaoId: 'pf', uf: 'RJ', cidade: 'Rio de Janeiro', lat: -22.8992, lng: -43.1842, nome: 'Polícia Federal — Superintendência Regional RJ (DELEMAPH)' },
    { id: 'pf-ba', orgaoId: 'pf', uf: 'BA', cidade: 'Salvador', lat: -12.9482, lng: -38.5015, nome: 'Polícia Federal — Superintendência Regional BA' },
    { id: 'pf-pr', orgaoId: 'pf', uf: 'PR', cidade: 'Curitiba', lat: -25.3982, lng: -49.2542, nome: 'Polícia Federal — Superintendência Regional PR' },
    { id: 'pf-rs', orgaoId: 'pf', uf: 'RS', cidade: 'Porto Alegre', lat: -30.0442, lng: -51.2125, nome: 'Polícia Federal — Superintendência Regional RS' },
    { id: 'pf-mt', orgaoId: 'pf', uf: 'MT', cidade: 'Cuiabá', lat: -15.5812, lng: -56.0715, nome: 'Polícia Federal — Superintendência Regional MT' },

    // ANP, CNEN, Marinha, MAPA, CTNBio, ANVISA, MPA, ANEEL, SFB, SINIR, Defesa Civil/CEMADEN, PRF
    { id: 'anp-rj', orgaoId: 'anp', uf: 'RJ', cidade: 'Rio de Janeiro', lat: -22.9052, lng: -43.1765, nome: 'ANP — Escritório Central (Petróleo, Postos e Vazamentos)' },
    { id: 'cnen-rj', orgaoId: 'cnen', uf: 'RJ', cidade: 'Rio de Janeiro', lat: -22.9522, lng: -43.1812, nome: 'CNEN — Sede Nacional (Segurança Nuclear e Radiação)' },
    { id: 'cnen-sp', orgaoId: 'cnen', uf: 'SP', cidade: 'São Paulo', lat: -23.5662, lng: -46.7378, nome: 'CNEN / IPEN — Emergência Radiológica São Paulo' },
    { id: 'cnen-mg', orgaoId: 'cnen', uf: 'MG', cidade: 'Belo Horizonte', lat: -19.8712, lng: -43.9685, nome: 'CNEN / CDTN — Segurança Nuclear e Radiológica MG' },
    { id: 'marinha-rj', orgaoId: 'marinha', uf: 'RJ', cidade: 'Rio de Janeiro', lat: -22.9012, lng: -43.1732, nome: 'Marinha do Brasil — Diretoria de Portos e Costas (DPC — Disque 185)' },
    { id: 'marinha-pa', orgaoId: 'marinha', uf: 'PA', cidade: 'Belém', lat: -1.4525, lng: -48.5045, nome: 'Marinha do Brasil — Capitania dos Portos da Amazônia Oriental (185)' },
    { id: 'marinha-am', orgaoId: 'marinha', uf: 'AM', cidade: 'Manaus', lat: -3.1365, lng: -60.0255, nome: 'Marinha do Brasil — Capitania Fluvial da Amazônia Ocidental (185)' },
    { id: 'marinha-ba', orgaoId: 'marinha', uf: 'BA', cidade: 'Salvador', lat: -12.9685, lng: -38.5145, nome: 'Marinha do Brasil — Capitania dos Portos da Bahia (185)' },
    { id: 'mapa-df', orgaoId: 'mapa', uf: 'DF', cidade: 'Brasília', lat: -15.7965, lng: -47.8745, nome: 'MAPA — Defesa Agropecuária / VIGIAGRO (Agrotóxicos, Abatedouros e Pragas)' },
    { id: 'ctnbio-df', orgaoId: 'ctnbio', uf: 'DF', cidade: 'Brasília', lat: -15.7995, lng: -47.8685, nome: 'CTNBio / MCTI — Comissão Técnica Nacional de Biossegurança (OGMs)' },
    { id: 'anvisa-df', orgaoId: 'anvisa', uf: 'DF', cidade: 'Brasília', lat: -15.8025, lng: -47.9515, nome: 'ANVISA — Sede Nacional (Toxicologia, Fármacos e Resíduos Hospitalares)' },
    { id: 'mpa-df', orgaoId: 'mpa', uf: 'DF', cidade: 'Brasília', lat: -15.7885, lng: -47.8785, nome: 'MPA — Ministério da Pesca e Aquicultura (Defeso e Pesca Ilegal)' },
    { id: 'aneel-df', orgaoId: 'aneel', uf: 'DF', cidade: 'Brasília', lat: -15.7525, lng: -47.8825, nome: 'ANEEL — Hidrelétricas, Termoelétricas e Energia (Central 167)' },
    { id: 'sfb-df', orgaoId: 'sfb', uf: 'DF', cidade: 'Brasília', lat: -15.7745, lng: -47.8765, nome: 'Serviço Florestal Brasileiro (SFB / SICAR — CAR e Florestas Públicas)' },
    { id: 'sinir-df', orgaoId: 'sinir_mma', uf: 'DF', cidade: 'Brasília', lat: -15.7945, lng: -47.8725, nome: 'MMA / SINIR — Resíduos Sólidos, MTR Nacional e Lixões' },
    { id: 'defesa-civil-df', orgaoId: 'defesa_civil', uf: 'DF', cidade: 'Brasília', lat: -15.7925, lng: -47.8755, nome: 'Defesa Civil Nacional (MIDR — Emergências, Barragens e Clima — 199)' },
    { id: 'cemaden-sp', orgaoId: 'defesa_civil', uf: 'SP', cidade: 'São José dos Campos', lat: -23.1592, lng: -45.7915, nome: 'CEMADEN — Centro Nacional de Monitoramento e Alertas de Desastres Naturais' },
    { id: 'prf-df', orgaoId: 'prf', uf: 'DF', cidade: 'Brasília', lat: -15.7685, lng: -47.8925, nome: 'Polícia Rodoviária Federal (PRF — Transporte Ilegal de Madeira/Fauna — 191)' }
  ];

  federaisMapa.forEach((item) => {
    const base = ORGAOS_AMBIENTAIS_FEDERAIS_COMPLETO.find((o) => o.id === item.orgaoId);
    if (!base) return;
    lista.push({
      id: `fed-${item.id}`,
      esfera: 'AMBIENTAL',
      siglaCurta: base.sigla,
      categoriaOrgao: item.orgaoId,
      uf: item.uf,
      cidade: item.cidade,
      nome: item.nome,
      instituicao: base.nome,
      endereco: `${item.cidade} - ${item.uf} (${base.categoria})`,
      telefone: base.telefone,
      email: base.email,
      horario: 'Atendimento institucional e protocolo online (Fala.BR / Portal Oficial)',
      site: base.url,
      denunciaUrl: base.url,
      lat: item.lat,
      lng: item.lng,
      servicos: [
        `🏛️ ${base.categoria}`,
        `🎯 ${base.escopo}`,
        '🔒 Denúncia Federal Anônima também via Fala.BR'
      ]
    });
  });

  return lista;
}

export const UNIDADES_ORGAOS_ESPECIALIZADOS_MAPA = gerarUnidadesOrgaosEspecializadosMapa();
