/**
 * Base JSON Local de Instituições Federais e Estaduais para Denúncias Ambientais ("Natureza")
 * Cobertura completa: Matriz de Competência Ambiental (LC nº 140/2011 e CF/88 art. 225),
 * Atuação Ambiental das Defensorias Públicas (DPE e DPU — Lei nº 7.347/1985 e ADI 3.943/STF),
 * Órgãos Federais (IBAMA, Fala.BR, ICMBio, ANA, ANM, FUNAI, Polícia Federal)
 * e Órgãos Estaduais de Meio Ambiente (OEMAs) das 27 Unidades Federativas — 100% offline.
 */

/**
 * Matriz de Competência Jurídico-Ambiental:
 * "Qual órgão jurídico/ambiental deve receber qual tipo de denúncia ambiental?"
 * Fundamentada na CF/88 (arts. 23 e 225), Lei Complementar nº 140/2011, Lei nº 9.605/1998 e LACP (Lei nº 7.347/1985).
 */
export const MATRIZ_COMPETENCIA_AMBIENTAL = {
  titulo: '⚖️ Qual órgão jurídico ou ambiental deve receber cada tipo de denúncia?',
  baseLegal: 'CF/88 arts. 23 e 225 • Lei Complementar nº 140/2011 • Lei de Crimes Ambientais nº 9.605/1998 • LACP nº 7.347/1985',
  regras: [
    {
      icone: '🌲',
      tipoDenuncia: 'Desmatamento em áreas federais, Parques Nacionais, fronteiras, mar territorial ou Terras Indígenas',
      orgaos: 'IBAMA (0800 061 8080 / Fala.BR), ICMBio, FUNAI, Polícia Federal e MPF (4ª e 6ª CCR)',
      quandoDefensoria: 'Acione também a DPU (OGES e GT Povos Indígenas) quando houver comunidades tradicionais ou indígenas afetadas.'
    },
    {
      icone: '⛏️',
      tipoDenuncia: 'Garimpo ilegal, mineração clandestina e risco/rompimento de barragens de rejeitos',
      orgaos: 'ANM, OGES/DPU (oges.dpu.def.br), MPF (4ª CCR), Polícia Federal, IBAMA e ANA (segurança de barragens)',
      quandoDefensoria: 'DPU e Núcleos de Desastres das DPEs atuam na reparação, auxílio emergencial e reassentamento das famílias atingidas (Lei nº 14.755/2023).'
    },
    {
      icone: '🏭',
      tipoDenuncia: 'Poluição de rios locais, ar, esgoto, lixo clandestino, agrotóxicos ou obras sem licença no Estado/Município',
      orgaos: 'Órgão Ambiental Estadual (OEMA: CETESB, INEA, SEMAD, FEPAM, INEMA, etc.), Secretaria Municipal e Ministério Público Estadual (CAOMA/GAEMA — Disque 127)',
      quandoDefensoria: 'Acione os Núcleos Ambientais / Tutela Coletiva da DPE quando moradores de baixa renda sofrem intoxicação, enchentes ou racismo ambiental.'
    },
    {
      icone: '🐾',
      tipoDenuncia: 'Maus-tratos a animais domésticos vs. Caça ilegal e tráfico de fauna silvestre',
      orgaos: 'Domésticos: Polícia Militar (190), Polícia Civil (197) e MPE. Silvestres/Pesca predatória: IBAMA (0800 061 8080), ICMBio, Polícia Federal e MPF/MPE',
      quandoDefensoria: 'Em flagrante, priorize 190/197 e IBAMA; o Ministério Público (Disque 127) promove a responsabilização penal (Lei Sansão nº 14.064/2020).'
    }
  ]
};

/**
 * Guia de Acesso às Defensorias Públicas na Questão Ambiental (DPEs e DPU)
 * Legitimidade Constitucional confirmada pelo STF na ADI 3.943 (Ação Civil Pública Ambiental)
 */
export const DEFENSORIAS_ATUACAO_AMBIENTAL = {
  titulo: '🛡️ Como as Defensorias Públicas (DPE e DPU) atuam na defesa da Natureza e de atingidos',
  resumo:
    'Pela Lei nº 7.347/1985 (art. 5º, II) e decisão do STF (ADI 3.943), as Defensorias Públicas têm poder legal para propor Ação Civil Pública Ambiental gratuita sempre que um dano ambiental, desastre climático, obra irregular, agrotóxico ou garimpo atingir populações vulneráveis (justiça ambiental e combate ao racismo ambiental).',
  nucleos: [
    {
      esfera: 'DPU (Federal)',
      nome: 'OGES/DPU + Grupos de Trabalho Socioambientais (GTPI, GTCT, GTGSAN, GTM e GTC)',
      atuacao:
        'Recebe denúncias de garimpo ilegal no OGES (oges.dpu.def.br), defende povos indígenas, quilombolas, ribeirinhos, catadores de recicláveis e atingidos por desastres climáticos/barragens na Justiça Federal.',
      acesso: 'https://oges.dpu.def.br/ | SISDPU: https://sisdpu.dpu.def.br | WhatsApp DPU: (61) 3318-7617'
    },
    {
      esfera: 'DPEs / DPDF (Estaduais)',
      nome: 'Núcleos Especializados de Defesa Ambiental, Agrária, Moradia e Desastres Socioambientais',
      atuacao:
        'Atuam nos Estados (ex.: NUDEAM, Núcleos de Habitação/Urbanismo e Tutela Coletiva de MG, SP, RJ, PR, RS, PA, AM, BA e demais UFs) em ações contra poluição urbana/rural, rompimento de barragens, saneamento, áreas de risco e indenização de famílias atingidas.',
      acesso: 'Disque 129 (gratuito) ou selecione sua cidade/Estado no Passo 3 para ver a unidade e o site da DPE local.'
    }
  ]
};

/**
 * Protocolo de Produção de Provas Científicas e Preservação de Evidências Ambientais
 * (Cadeia de Custódia — CPP art. 158-A, Princípio da Precaução e Súmula 618 do STJ)
 */
export const PRODUCAO_PROVAS_CIENTIFICAS_AMBIENTAIS = {
  titulo: '🔬 Como Produzir Provas Ambientais com Base Técnico-Científica (Validade Judicial)',
  resumo:
    'Em denúncias ambientais (como incêndios/fogo, desmatamento, poluição de rios ou maus-tratos), provas bem preservadas aceleram embargos liminares e perícias oficiais:',
  pilares: [
    {
      icone: '🎥',
      titulo: 'Vídeos Contínuos e Metadados Originais (Cadeia de Custódia)',
      texto:
        'Ao filmar fogo, fumaça, poluição ou maquinário, faça um vídeo contínuo (sem cortes) narrando data, hora, município e ponto de referência. Guarde o arquivo ORIGINAL no aparelho ou nuvem (pois o envio comum por WhatsApp comprime o arquivo e apaga os metadados EXIF de data e GPS).',
      base: 'CPP arts. 158-A a 158-F • CPC art. 369'
    },
    {
      icone: '🛰️',
      titulo: 'Georreferenciamento (GPS) e Monitoramento por Satélite',
      texto:
        'Anote latitude e longitude do ponto (ou da visada segura). Para fogo e desmatamento, cruzar seu vídeo com dados públicos de satélite do INPE (BDQueimadas / TerraBrasilis) ou MapBiomas Alerta fornece lastro científico robusto para o MPF, MPE e IBAMA.',
      base: 'INPE / MapBiomas / SICAR (CAR)'
    },
    {
      icone: '🧪',
      titulo: 'Laudos Técnicos e Inversão do Ônus da Prova',
      texto:
        'Laudos médicos/SUS, veterinários (CRMV), análises laboratoriais de água/solo ou pareceres de universidades fortalecem a liminar. E lembre-se: pela Súmula 618 do STJ, em ações de degradação ambiental cabe ao poluidor provar que NÃO causou o dano.',
      base: 'Súmula 618 do STJ • Princípio da Precaução'
    },
    {
      icone: '🛡️',
      titulo: 'Segurança Física e Denúncia Anônima',
      texto:
        'Jamais invada áreas privadas nem confronte garimpeiros, madeireiros ou incendiários. Registre vídeos/fotos a distância segura e utilize o Fala.BR/IBAMA para denunciar de forma 100% anônima quando houver risco.',
      base: 'Proteção ao Denunciante • LGPD'
    }
  ]
};

/**
 * Órgãos jurídicos e ambientais recomendados especificamente para cada ação ambiental do Passo 2
 */
export const ORGAOS_POR_ACAO_AMBIENTAL = {
  denuncia_desmatamento_garimpo_queimadas:
    'IBAMA (0800 061 8080 / Fala.BR) • ICMBio • ANM • OGES/DPU • MPF (4ª CCR) • Polícia Federal • OEMA e MPE (Disque 127)',
  poluicao_agua_ar_agrotoxicos_residuos:
    'OEMA Estadual (CETESB/INEA/SEMAD/etc.) • IBAMA • ANA (Rios Federais) • MPE (CAOMA/GAEMA) • MPF (4ª CCR) • Núcleo Ambiental da DPE',
  maus_tratos_animais_trafico_fauna:
    'Flagrante: PM (190) / Polícia Civil (197) • Fauna Silvestre: IBAMA (0800 061 8080 / Fala.BR) • ICMBio • Polícia Federal • MPE',
  licenciamento_obras_impacto_ambiental:
    'OEMA Estadual • IBAMA (obras federais) • MPE (CAOMA/Urbanismo) • MPF (4ª CCR) • Núcleo Ambiental / Tutela Coletiva da DPE ou DPU',
  desastres_barragens_racismo_ambiental:
    'Núcleos de Desastres/Ambientais da DPE e DPU • ANM • ANA • Defesa Civil (199) • MPF (4ª CCR) • MPE (CAOMA)',
  poluicao_sonora_arborizacao_esgoto_urbano:
    'Prefeitura / Secretaria Municipal de Meio Ambiente • OEMA Estadual • MPE (CAOMA — Disque 127) • DPE (Tutela Coletiva / Moradia)',
  direitos_povos_indigenas_territorio:
    'OGES/DPU • GT Povos Indígenas (DPU) • FUNAI • MPF (6ª e 4ª CCR) • IBAMA • Polícia Federal',
  direitos_comunidades_tradicionais_quilombolas:
    'GT Comunidades Tradicionais (DPU) • OGES/DPU • MPF (6ª CCR) • ICMBio (RESEX) • DPE Estadual',
  seguranca_alimentar_desastres_calamidades:
    'GT Segurança Alimentar e Desastres (DPU) • DPE Estadual (Núcleo de Desastres) • Defesa Civil (199) • MPF / MPE',
  direitos_catadores_materiais_reciclaveis:
    'GT Catadores (DPU) • DPE Estadual • MPT (Meio Ambiente do Trabalho) • MPE (CAOMA — Política de Resíduos Sólidos)'
};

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
      'licenciamento_obras_impacto_ambiental',
      'desastres_barragens_racismo_ambiental',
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
      'licenciamento_obras_impacto_ambiental',
      'desastres_barragens_racismo_ambiental',
      'poluicao_sonora_arborizacao_esgoto_urbano',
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
      'desastres_barragens_racismo_ambiental',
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
      'desastres_barragens_racismo_ambiental',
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

/**
 * Sistemas Estaduais Diretos de Denúncia Ambiental (similares ao EcoSistemas de MG)
 */
export const DENUNCIA_AMBIENTAL_DIRETA_POR_UF = {
  AM: 'https://www.ipaam.am.gov.br/denuncias/',
  DF: 'https://www.participa.df.gov.br/',
  ES: 'https://iema.es.gov.br/ouvidoria',
  GO: 'https://goias.gov.br/meioambiente/ouvidoria-semad/',
  MG: 'https://ecosistemas.meioambiente.mg.gov.br/eco-ui',
  MS: 'https://www.imasul.ms.gov.br/fale-conosco/',
  PA: 'https://portal-servicos-sistemas.semas.pa.gov.br/denuncias-ambientais',
  PB: 'https://sudema.pb.gov.br/fiscalizacao-e-controle',
  PE: 'https://www2.cprh.pe.gov.br/canal/ouvidoria/',
  PR: 'https://www.iat.pr.gov.br/Pagina/Fale-Conosco',
  RJ: 'https://www.inea.rj.gov.br/ouvidoria-2/',
  RS: 'https://www.fepam.rs.gov.br/denuncias',
  SC: 'https://www.ima.sc.gov.br/informacoes-fiscalizacao/',
  SP: 'https://e.ambiente.sp.gov.br/atendimento/'
};

/**
 * Coordenadas das Capitais para georreferenciamento das 27 OEMAs e 27 Superintendências do IBAMA no Mapa
 */
const CAPITAIS_COORD_AMB = {
  AC: { cidade: 'Rio Branco', estado: 'Acre', lat: -9.9747, lng: -67.8106 },
  AL: { cidade: 'Maceió', estado: 'Alagoas', lat: -9.6659, lng: -35.7351 },
  AM: { cidade: 'Manaus', estado: 'Amazonas', lat: -3.119, lng: -60.0217 },
  AP: { cidade: 'Macapá', estado: 'Amapá', lat: 0.0349, lng: -51.0694 },
  BA: { cidade: 'Salvador', estado: 'Bahia', lat: -12.9714, lng: -38.5014 },
  CE: { cidade: 'Fortaleza', estado: 'Ceará', lat: -3.7319, lng: -38.5267 },
  DF: { cidade: 'Brasília', estado: 'Distrito Federal', lat: -15.7939, lng: -47.8828 },
  ES: { cidade: 'Vitória', estado: 'Espírito Santo', lat: -20.3155, lng: -40.3128 },
  GO: { cidade: 'Goiânia', estado: 'Goiás', lat: -16.6869, lng: -49.2648 },
  MA: { cidade: 'São Luís', estado: 'Maranhão', lat: -2.5307, lng: -44.3068 },
  MG: { cidade: 'Belo Horizonte', estado: 'Minas Gerais', lat: -19.9167, lng: -43.9345 },
  MS: { cidade: 'Campo Grande', estado: 'Mato Grosso do Sul', lat: -20.4697, lng: -54.6201 },
  MT: { cidade: 'Cuiabá', estado: 'Mato Grosso', lat: -15.6014, lng: -56.0979 },
  PA: { cidade: 'Belém', estado: 'Pará', lat: -1.4558, lng: -48.5044 },
  PB: { cidade: 'João Pessoa', estado: 'Paraíba', lat: -7.1195, lng: -34.845 },
  PE: { cidade: 'Recife', estado: 'Pernambuco', lat: -8.0476, lng: -34.877 },
  PI: { cidade: 'Teresina', estado: 'Piauí', lat: -5.0892, lng: -42.8019 },
  PR: { cidade: 'Curitiba', estado: 'Paraná', lat: -25.4284, lng: -49.2733 },
  RJ: { cidade: 'Rio de Janeiro', estado: 'Rio de Janeiro', lat: -22.9068, lng: -43.1729 },
  RN: { cidade: 'Natal', estado: 'Rio Grande do Norte', lat: -5.7945, lng: -35.211 },
  RO: { cidade: 'Porto Velho', estado: 'Rondônia', lat: -8.7612, lng: -63.9039 },
  RR: { cidade: 'Boa Vista', estado: 'Roraima', lat: 2.8235, lng: -60.6758 },
  RS: { cidade: 'Porto Alegre', estado: 'Rio Grande do Sul', lat: -30.0346, lng: -51.2177 },
  SC: { cidade: 'Florianópolis', estado: 'Santa Catarina', lat: -27.5954, lng: -48.548 },
  SE: { cidade: 'Aracaju', estado: 'Sergipe', lat: -10.9472, lng: -37.0731 },
  SP: { cidade: 'São Paulo', estado: 'São Paulo', lat: -23.5505, lng: -46.6333 },
  TO: { cidade: 'Palmas', estado: 'Tocantins', lat: -10.184, lng: -48.3336 }
};

/**
 * Gera a lista completa de 59 unidades ambientais georreferenciadas para o Mapa (Passo 3):
 * - 27 Órgãos Ambientais Estaduais (OEMAs) com link direto de denúncia (ex.: EcoSistemas MG)
 * - 27 Superintendências Estaduais do IBAMA (Linha Verde 0800 061 8080 + Fala.BR)
 * - 5 Gerências Regionais / Sede do ICMBio (cobrindo todos os biomas do Brasil)
 */
export function gerarUnidadesAmbientaisMapa() {
  const lista = [];

  Object.values(ORGAOS_AMBIENTAIS_POR_UF).forEach((oema) => {
    const cap = CAPITAIS_COORD_AMB[oema.uf];
    if (!cap) return;
    const denunciaUrl = DENUNCIA_AMBIENTAL_DIRETA_POR_UF[oema.uf] || oema.site;

    // 1. Órgão Ambiental Estadual (OEMA)
    lista.push({
      id: `oema-${oema.uf.toLowerCase()}`,
      esfera: 'AMBIENTAL',
      siglaCurta: 'OEMA',
      uf: oema.uf,
      cidade: cap.cidade,
      nome: `${oema.nome} — Canal de Denúncias Ambientais`,
      instituicao: oema.nome,
      endereco: `Sede Estadual em ${cap.cidade}/${oema.uf} (Denúncia Ambiental Online 24h)`,
      telefone: oema.telefone,
      email: oema.email,
      horario: 'Denúncias online 24h e atendimento telefônico/presencial estadual',
      site: oema.site,
      denunciaUrl,
      lat: Number((cap.lat - 0.015).toFixed(4)),
      lng: Number((cap.lng - 0.015).toFixed(4)),
      servicos: [
        '🌳 Denúncia Ambiental Estadual (Desmatamento, Poluição, Obras sem Licença)',
        '💧 Fiscalização de Rios, Esgoto e Agrotóxicos',
        `🚨 Portal Direto: ${oema.sigla}`
      ]
    });

    // 2. Superintendência do IBAMA no Estado
    lista.push({
      id: `ibama-${oema.uf.toLowerCase()}`,
      esfera: 'AMBIENTAL',
      siglaCurta: 'IBAMA',
      uf: oema.uf,
      cidade: cap.cidade,
      nome: `IBAMA — Superintendência em ${cap.estado} (${oema.uf}) • Linha Verde`,
      instituicao: 'Instituto Brasileiro do Meio Ambiente (IBAMA)',
      endereco: `Superintendência do IBAMA em ${cap.cidade}/${oema.uf} (Denúncia Anônima via Fala.BR e 0800)`,
      telefone: '0800 061 8080 (Linha Verde Gratuita)',
      email: 'linhaverde.sede@ibama.gov.br',
      horario: 'Denúncia anônima 24h via Fala.BR e Linha Verde gratuita',
      site: 'https://www.gov.br/ibama/pt-br',
      denunciaUrl: 'https://falabr.cgu.gov.br/web/home',
      lat: Number((cap.lat + 0.018).toFixed(4)),
      lng: Number((cap.lng - 0.018).toFixed(4)),
      servicos: [
        '🔥 Desmatamento, Queimadas e Garimpo Ilegal',
        '🦜 Tráfico de Fauna Silvestre e Pesca Predatória',
        '🔒 Aceita Denúncia 100% Anônima (Fala.BR)'
      ]
    });
  });

  // 3. ICMBio — Sede Nacional e Gerências Regionais (5 Regiões / Biomas do Brasil)
  const icmbioUnidades = [
    {
      id: 'icmbio-df-sede',
      uf: 'DF',
      cidade: 'Brasília',
      lat: -15.7795,
      lng: -47.9292,
      nome: 'ICMBio — Sede Nacional & Gerência Centro-Oeste (Cerrado / Pantanal)',
      endereco: 'EQSW 103/104, Bloco C, Complexo Administrativo, Sudoeste, Brasília - DF'
    },
    {
      id: 'icmbio-am-norte',
      uf: 'AM',
      cidade: 'Manaus',
      lat: -3.0892,
      lng: -60.0415,
      nome: 'ICMBio — Gerência Regional Norte (Amazônia — Parques e RESEX)',
      endereco: 'Av. André Araújo, Manaus - AM (Unidades de Conservação da Amazônia)'
    },
    {
      id: 'icmbio-pe-nordeste',
      uf: 'PE',
      cidade: 'Recife',
      lat: -8.0345,
      lng: -34.9012,
      nome: 'ICMBio — Gerência Regional Nordeste (Caatinga, Mata Atlântica e Zona Costeira)',
      endereco: 'Recife - PE (Unidades de Conservação Federais do Nordeste)'
    },
    {
      id: 'icmbio-rj-sudeste',
      uf: 'RJ',
      cidade: 'Rio de Janeiro',
      lat: -22.9658,
      lng: -43.2245,
      nome: 'ICMBio — Gerência Regional Sudeste (Mata Atlântica e Parques Nacionais)',
      endereco: 'Rio de Janeiro - RJ (Unidades de Conservação Federais do Sudeste)'
    },
    {
      id: 'icmbio-sc-sul',
      uf: 'SC',
      cidade: 'Florianópolis',
      lat: -27.5812,
      lng: -48.5198,
      nome: 'ICMBio — Gerência Regional Sul (Pampa, Araucárias e Reservas Marinhas)',
      endereco: 'Florianópolis - SC (Unidades de Conservação Federais do Sul)'
    }
  ];

  icmbioUnidades.forEach((icm) => {
    lista.push({
      id: icm.id,
      esfera: 'AMBIENTAL',
      siglaCurta: 'ICMBio',
      uf: icm.uf,
      cidade: icm.cidade,
      nome: icm.nome,
      instituicao: 'Instituto Chico Mendes de Conservação da Biodiversidade (ICMBio)',
      endereco: icm.endereco,
      telefone: '(61) 2028-9000 / Fala.BR',
      email: 'ouvidoria@icmbio.gov.br',
      horario: 'Denúncia anônima 24h via Fala.BR e Ouvidoria ICMBio',
      site: 'https://www.gov.br/icmbio/pt-br',
      denunciaUrl: 'https://falabr.cgu.gov.br/web/home',
      lat: icm.lat,
      lng: icm.lng,
      servicos: [
        '🏞️ Parques Nacionais, RESEX, FLONAs e APAs Federais',
        '🦜 Combate à Caça Ilegal e Invasão de Reservas',
        '🔒 Aceita Denúncia Anônima (Fala.BR)'
      ]
    });
  });

  return lista;
}

export const UNIDADES_AMBIENTAIS_BRASIL = gerarUnidadesAmbientaisMapa();

