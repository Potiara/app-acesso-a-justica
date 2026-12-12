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
  titulo: '⚖️ Quem tem o dever de responder? Município, Estado ou Governo Federal (LC nº 140/2011)',
  baseLegal: 'CF/88 arts. 23 e 225 • Lei Complementar nº 140/2011 • Lei de Crimes Ambientais nº 9.605/1998 • LACP nº 7.347/1985',
  exemploPraticoEstado: {
    titulo: '📌 Exemplo Prático de Divisão de Competências (ex.: SISEMA-MG — SEMAD/IEF/IGAM/FEAM)',
    aceitaEstado:
      'O que o órgão estadual (como o SISEMA em MG) ACEITA: abertura de estradas em zona rural, fabricação/comércio de carvão vegetal, atividades agrárias (pecuária, plantações, criações), intervenção em APP e Reserva Legal, fauna doméstica e silvestre (cativeiro/maus-tratos), extração/beneficiamento mineral, indústrias siderúrgicas/metalúrgicas/químicas/alimentícias, aterro sanitário, abatedouro/matadouro, intervenção em recursos hídricos e lançamento de efluentes/esgoto.',
    naoAceitaEstado:
      'O que o SISEMA-MG NÃO ACEITA (e quem recebe no lugar): (1) Aplicação irregular de agrotóxicos → Órgão Estadual de Defesa Agropecuária (ex.: IMA-MG) e MAPA; (2) Poluição sonora urbana → Prefeitura/SEMMA e Polícia Militar (190); (3) Lava-jato que não esteja em posto de combustível → Prefeitura/SEMMA; (4) Poda ou corte de árvores urbanas → Prefeitura/SEMMA (ou Bombeiros 193 se houver risco iminente de queda).'
  },
  regras: [
    {
      icone: '🏙️',
      tipoDenuncia: 'MUNICÍPIO (Prefeitura / SEMMA / Guarda Municipal) — Impacto estritamente local',
      orgaos: 'Secretaria Municipal de Meio Ambiente (SEMMA), Posturas Municipais, Vigilância Sanitária e PM (190): poda/supressão de árvores urbanas, poluição sonora e luminosa urbana, lava-jato fora de posto de combustível, entulho/lixo doméstico e esgoto local.',
      quandoDefensoria: 'Se a Prefeitura se omitir diante de poluição ou área de risco urbano, acione o Ministério Público Estadual (Disque 127) e a DPE.'
    },
    {
      icone: '🏛️',
      tipoDenuncia: 'ESTADO (OEMA: SISEMA-MG, CETESB-SP, INEA-RJ, FEPAM-RS, INEMA-BA, etc.) + Defesa Agropecuária',
      orgaos: 'OEMA Estadual: zona rural, APP/Reserva Legal, estradas rurais, carvoarias, indústrias, mineração/abatedouros estaduais, aterros, efluentes, outorga de água/poços e UCs estaduais. Para aplicação de agrotóxicos: Defesa Agropecuária Estadual (IMA, CDA, ADAPAR, etc.).',
      quandoDefensoria: 'Acione os Núcleos Ambientais / Tutela Coletiva da DPE e o MPE (CAOMA/GAEMA — Disque 127) quando houver omissão ou atingidos vulneráveis.'
    },
    {
      icone: '🇧🇷',
      tipoDenuncia: 'GOVERNO FEDERAL (IBAMA, ICMBio, ANM, ANA, FUNAI, CNEN, Marinha, PF e MPF)',
      orgaos: 'IBAMA (0800 061 8080 / Fala.BR), ICMBio (Parques Nacionais/RESEX), FUNAI (Terras Indígenas), ANM (garimpo e barragens de mineração), ANA (rios federais), CNEN (radiação), Marinha (185 — mar/óleo), Polícia Federal (194) e MPF (4ª e 6ª CCR).',
      quandoDefensoria: 'Acione também a DPU (OGES — oges.dpu.def.br — e GTs Socioambientais) para reparação, auxílio emergencial e defesa de comunidades atingidas.'
    },
    {
      icone: '🐾',
      tipoDenuncia: 'Maus-tratos a animais domésticos vs. Caça ilegal e tráfico de fauna silvestre',
      orgaos: 'Domésticos: Polícia Militar (190), Polícia Civil (197), Prefeitura/CCZ e MPE. Silvestres/Pesca predatória: IBAMA (0800 061 8080), ICMBio, OEMA/IEF, PM Ambiental, Polícia Federal e MPF/MPE.',
      quandoDefensoria: 'Em flagrante, priorize 190/197 e IBAMA; o Ministério Público (Disque 127) promove a responsabilização penal (Lei Sansão nº 14.064/2020).'
    }
  ]
};

/**
 * Matriz Jurídico-Ecológica: Sujeitos de Direito da Natureza × Vetores de Degradação × Instrumentos Jurídicos de Tutela
 * Vinculada aos 6 elementos do perfil "Natureza" (nat_agua, nat_animais, nat_atmosfera_clima_luz,
 * nat_ecossistemas_relacoes, nat_plantas_fungos, nat_solo_minerios).
 */
export const TUTELA_JURIDICA_SUJEITOS_NATUREZA = {
  titulo: '⚖️ Sujeitos de Direito da Natureza: Vetores de Degradação e Instrumentos Jurídicos de Tutela',
  resumo:
    'Correlação técnica entre cada sujeito ecológico da Natureza, seus principais vetores de degradação e os instrumentos legais, constitucionais e processuais cabíveis no Brasil (leis federais e precedentes do STF e STJ):',
  itens: [
    {
      id: 'rios_bacias_nascentes',
      icone: '🏞️',
      sujeito: 'Rios, Bacias Hidrográficas e Nascentes',
      subdivisoesNatureza: ['nat_agua'],
      vetores:
        'Assoreamento, lançamento de efluentes domésticos/industriais, drenagem de várzeas, barramentos hidrelétricos, garimpo com mercúrio e rompimento de barragens de rejeitos.',
      instrumentos:
        'Ação Civil Pública (ACP); Ação Popular; enquadramento de corpos hídricos e outorga (Lei nº 9.433/1997); tutela de Áreas de Preservação Permanente (APPs) marginais; leis municipais de reconhecimento como sujeito de direito (ex.: precedentes nos rios Lajeado, Paquequer e Rio Doce / jurisprudência do STJ sobre personalidade jurídica ecocêntrica).'
    },
    {
      id: 'aquiferos_aguas_subterraneas',
      icone: '💧',
      sujeito: 'Aquíferos e Águas Subterrâneas',
      subdivisoesNatureza: ['nat_agua', 'nat_solo_minerios'],
      vetores:
        'Contaminação por agrotóxicos, nitratos, chorume de lixões e hidrocarbonetos; superexploração por poços tubulares irregulares; rebaixamento de lençol freático por mineração e intrusão salina.',
      instrumentos:
        'Ação Civil Pública com pedido de tutela inibitória e remediação de áreas contaminadas (Resolução CONAMA nº 420/2009); planos de recursos hídricos subterrâneos; zoneamento ecológico-econômico (ZEE); responsabilidade civil objetiva e propter rem pelo passivo ambiental.'
    },
    {
      id: 'oceanos_zonas_costeiras_manguezais',
      icone: '🌊',
      sujeito: 'Oceanos, Zonas Costeiras e Manguezais',
      subdivisoesNatureza: ['nat_agua', 'nat_ecossistemas_relacoes'],
      vetores:
        'Derramamentos de petróleo, poluição por microplásticos e petrechos fantasma, eutrofização (zonas mortas), acidificação oceânica, especulação imobiliária sobre restingas e aquicultura predatória.',
      instrumentos:
        'Convenção das Nações Unidas sobre o Direito do Mar (CNUDM); Lei do Gerenciamento Costeiro (Lei nº 7.661/1988); proteção integral de manguezais como APPs (Código Florestal); ACP ambiental; aplicação do princípio da precaução e reparação integral (in integrum).'
    },
    {
      id: 'solos_subsolos_carsticas',
      icone: '🪨',
      sujeito: 'Solos, Subsolos e Formações Cársticas',
      subdivisoesNatureza: ['nat_solo_minerios'],
      vetores:
        'Erosão laminar e voçorocas, compactação por maquinário, salinização, contaminação por metais pesados e POPs, impermeabilização urbana e supressão de cavidades naturais subterrâneas (cavernas).',
      instrumentos:
        'Política Nacional de Resíduos Sólidos (Lei nº 12.305/2010); Decreto nº 99.556/1990 (proteção do patrimônio espeleológico); exigência de EIA/RIMA e Planos de Recuperação de Áreas Degradadas (PRAD); responsabilidade penal e administrativa (Lei nº 9.605/1998).'
    },
    {
      id: 'florestas_biomas_flora',
      icone: '🌳',
      sujeito: 'Florestas, Biomas e Flora Nativa',
      subdivisoesNatureza: ['nat_plantas_fungos', 'nat_ecossistemas_relacoes'],
      vetores:
        'Desmatamento por corte raso, incêndios criminosos, grilagem, fragmentação de habitats, extração ilegal de madeira nobre e substituição por monoculturas clonais.',
      instrumentos:
        'Código Florestal (Lei nº 12.651/2012) — Reserva Legal e APP; Lei da Mata Atlântica (Lei nº 11.428/2006); Sistema Nacional de Unidades de Conservação (SNUC — Lei nº 9.985/2000); Ação Direta de Inconstitucionalidade (ADI) / ADPF em defesa de biomas (ex.: ADPF 760 / Fundo Clima); embargos administrativos e perdimento de bens.'
    },
    {
      id: 'fauna_silvestre_aquatica_polinizadores',
      icone: '🐾',
      sujeito: 'Fauna Silvestre, Aquática e Polinizadores',
      subdivisoesNatureza: ['nat_animais'],
      vetores:
        'Caça e tráfico ilegal, pesca de arrasto, atropelamento em rodovias, colapso de colônias por neonicotinoides, poluição sonora subaquática e introdução de espécies exóticas invasoras.',
      instrumentos:
        'Art. 225, § 1º, VII da CF/88 (vedação à crueldade — precedente STF na ADI 4.983); Lei de Crimes Ambientais (arts. 29 a 37); planos de ação nacional para conservação de espécies ameaçadas (PANs/ICMBio); Habeas Corpus ou ações ordinárias em favor de animais não humanos (reconhecimento de senciência e dignidade animal).'
    },
    {
      id: 'atmosfera_sistema_climatico',
      icone: '🌤️',
      sujeito: 'Atmosfera e Sistema Climático',
      subdivisoesNatureza: ['nat_atmosfera_clima_luz'],
      vetores:
        'Emissões massivas de Gases de Efeito Estufa (CO2, CH4, N2O), material particulado (MP2.5), chuva ácida (SOx/NOx) e destruição de sumidouros florestais de carbono.',
      instrumentos:
        'Acordo de Paris (status supralegal / direitos humanos reconhecido pelo STF na ADPF 708); Política Nacional sobre Mudança do Clima (Lei nº 12.187/2009); litigância climática via ACP e Ação Popular exigindo inventários de emissões e avaliação de impacto climático no licenciamento ambiental.'
    },
    {
      id: 'corredores_ecologicos_processos_evolutivos',
      icone: '🧬',
      sujeito: 'Corredores Ecológicos e Processos Evolutivos',
      subdivisoesNatureza: ['nat_ecossistemas_relacoes', 'nat_plantas_fungos', 'nat_atmosfera_clima_luz'],
      vetores:
        'Barreiras físicas lineares (rodovias, ferrovias, linhas de transmissão sem mitigação), isolamento genético de populações, poluição luminosa e escapes transgênicos.',
      instrumentos:
        'Lei do SNUC (instituição de mosaicos e corredores ecológicos); Lei de Biossegurança (Lei nº 11.105/2005); condicionantes de licenciamento ambiental (passagens de fauna e planos de manejo); tutela coletiva estrutural voltada à manutenção da resiliência e conectividade ecossistêmica.'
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
    titulo: 'IBAMA — Linha Verde (0800 061 8080) / Apresentar Denúncia Ambiental',
    orgao: 'Instituto Brasileiro do Meio Ambiente e dos Recursos Naturais Renováveis (IBAMA)',
    esfera: 'AMBIENTAL',
    tipoCanal: 'Denúncia Ambiental Oficial (Identificada ou Anônima)',
    telefone: '0800 061 8080 (segunda a sexta, 7h às 19h • Linha Verde 0800-61-8080)',
    email: 'linhaverde.sede@ibama.gov.br',
    url: 'https://www.gov.br/pt-br/servicos/apresentar-denuncia-ambiental',
    descricao:
      'Canal oficial para denunciar desmatamento, incêndio florestal, pesca ilegal, maus-tratos ou venda ilegal de animais, garimpo e outros ilícitos ambientais. Aceita denúncia identificada ou comunicação anônima. Prazo de resposta da Ouvidoria: até 30 dias, prorrogáveis por mais 30 dias.',
    publicos: ['natureza_meio_ambiente', 'povos_indigenas', 'comunidades_tradicionais', 'seguranca_alimentar_calamidades'],
    processos: [
      'denuncia_desmatamento_garimpo_queimadas',
      'poluicao_agua_ar_agrotoxicos_residuos',
      'maus_tratos_animais_trafico_fauna',
      'licenciamento_obras_impacto_ambiental',
      'desastres_barragens_racismo_ambiental',
      'poluicao_sonora_arborizacao_esgoto_urbano',
      'direitos_povos_indigenas_territorio',
      'direitos_comunidades_tradicionais_quilombolas'
    ],
    motivoCorrelacao:
      'A denúncia ao IBAMA trata do ilícito ambiental em si (desmatamento, incêndio, pesca ilegal, maus-tratos/tráfico de fauna e poluição), com resposta da Ouvidoria em até 30 dias (+30 prorrogáveis).'
  },
  {
    id: 'dpu-oges-denuncia-garimpo',
    titulo: 'DPU / OGES — Canal de Denúncia sobre Garimpo Ilegal e Efeitos Socioambientais',
    orgao: 'Defensoria Pública da União (DPU — OGES)',
    esfera: 'DPU',
    tipoCanal: 'Denúncia Específica de Garimpo Ilegal e Direitos Socioambientais',
    telefone: 'Atendimento Digital via portal OGES',
    email: 'Portal oficial oges.dpu.def.br',
    url: 'https://oges.dpu.def.br/',
    descricao:
      'Canal específico da Defensoria Pública da União para registrar denúncias ligadas a garimpo ilegal, contaminação por mercúrio, desmatamento e impactos sobre território, saúde e segurança alimentar (incluindo Terras Indígenas e comunidades tradicionais).',
    publicos: ['natureza_meio_ambiente', 'povos_indigenas', 'comunidades_tradicionais', 'seguranca_alimentar_calamidades'],
    processos: [
      'denuncia_desmatamento_garimpo_queimadas',
      'poluicao_agua_ar_agrotoxicos_residuos',
      'desastres_barragens_racismo_ambiental',
      'direitos_povos_indigenas_territorio',
      'direitos_comunidades_tradicionais_quilombolas'
    ],
    motivoCorrelacao:
      'Canal oficial citado pela DPU para denunciar garimpo ilegal e seus efeitos socioambientais diretamente à rede de proteção.'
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

/**
 * 1. OBSERVAR DADOS — Observatórios Ambientais e Socioambientais (Material de Referência)
 * Separados dos canais de denúncia direta e dos sistemas de alerta por satélite.
 */
export const OBSERVATORIOS_AMBIENTAIS_REFERENCIA = [
  {
    id: 'obs-amb-oges-dpu',
    titulo: 'OGES — Observatório Nacional da DPU sobre Garimpo e Efeitos Socioambientais',
    orgao: 'Defensoria Pública da União (DPU)',
    categoria: 'Garimpo ilegal',
    tipoProva: 'Dado sistematizado e articulação em rede',
    periodoDados: 'Desde 30/06/2022 (Portaria GABDPGF DPGU nº 636)',
    territorio: 'Brasil (com destaque para a Terra Indígena Yanomami)',
    esfera: 'DPU',
    oQueE:
      'Observatório da Defensoria Pública da União criado pela Portaria GABDPGF DPGU nº 636 (30/06/2022) para articular uma rede em defesa das populações atingidas pelo garimpo ilegal, com foco em território, saúde, segurança alimentar e segurança econômica.',
    dadosCitados:
      'Reúne denúncias e dados sobre garimpo ilegal, contaminação por mercúrio, desmatamento e efeitos em terras indígenas, com destaque para a Terra Indígena Yanomami.',
    url: 'https://direitoshumanos.dpu.def.br/observatorio-do-garimpo-e-seus-efeitos-socioambientais-oges',
    urlSecundaria: 'https://oges.dpu.def.br/',
    urlSecundariaLabel: 'Canal de denúncia OGES (oges.dpu.def.br)',
    publicos: ['natureza_meio_ambiente', 'povos_indigenas', 'comunidades_tradicionais', 'seguranca_alimentar_calamidades'],
    processos: ['denuncia_desmatamento_garimpo_queimadas', 'poluicao_agua_ar_agrotoxicos_residuos', 'direitos_povos_indigenas_territorio']
  },
  {
    id: 'obs-amb-rede-seguranca',
    titulo: 'Rede de Observatórios da Segurança — Boletim "Além da Floresta"',
    orgao: 'Rede de Observatórios da Segurança (dados via LAI)',
    categoria: 'Crimes ambientais — 9 estados',
    tipoProva: 'Dado sistematizado (Lei de Acesso à Informação)',
    periodoDados: 'Boletim 2023–2024',
    territorio: '9 estados monitorados (com recorte do Amazonas)',
    esfera: 'AMBIENTAL',
    oQueE:
      'Rede que monitora segurança pública e conflitos socioambientais em 9 estados brasileiros a partir de dados oficiais obtidos via Lei de Acesso à Informação (LAI).',
    dadosCitados:
      'Mais de 41 mil crimes ambientais entre 2023 e 2024 nos estados monitorados (69,54% contra fauna e flora). No Amazonas, 645 crimes ambientais em 2024 (queda de 31,31% ante 2023), mas com violência contra povos tradicionais em alta.',
    atencao:
      'O próprio boletim alerta para falta de padronização e subnotificação da violência contra povos indígenas, quilombolas, ribeirinhos e extrativistas.',
    url: 'https://obind.eco.br/amazonia-real-violencia-contra-povos-tradicionais-cresce-apesar-de-queda-nos-dados-oficiais',
    publicos: ['natureza_meio_ambiente', 'povos_indigenas', 'comunidades_tradicionais'],
    processos: ['denuncia_desmatamento_garimpo_queimadas', 'maus_tratos_animais_trafico_fauna', 'direitos_povos_indigenas_territorio']
  },
  {
    id: 'obs-amb-socioambiental-ispn',
    titulo: 'Observatório Socioambiental — ISPN, CPT, WWF-Brasil e parceiros',
    orgao: 'ISPN, CPT, WWF-Brasil, Fern, IMAFLORA, ICV, Aid Environment, Global Canopy, Trase e Obs. MATOPIBA',
    categoria: '1980 a 2023 — conflitos e desmatamento',
    tipoProva: 'Dado sistematizado (série histórica)',
    periodoDados: 'Série histórica 1980–2023 (lançado em 27/04/2026)',
    territorio: 'Brasil (por estado e município)',
    esfera: 'AMBIENTAL',
    oQueE:
      'Plataforma interativa da sociedade civil que cruza, por estado e município, avanço de commodities, conflitos no campo, violações de direitos humanos e degradação ambiental.',
    dadosCitados:
      'Entre 2002 e 2023, a Comissão Pastoral da Terra (CPT) documentou 89.583 conflitos sociais no campo — 30,9% por terra e 12,9% ligados à violência contra trabalhadores rurais.',
    url: 'https://ispn.org.br/noticia/observatorio-socioambiental-lanca-ferramenta-inedita',
    publicos: ['natureza_meio_ambiente', 'comunidades_tradicionais', 'moradia_terra', 'escravidao_contemporanea'],
    processos: ['denuncia_desmatamento_garimpo_queimadas', 'licenciamento_obras_impacto_ambiental', 'despejo_usucapiao_moradia_incra']
  },
  {
    id: 'obs-amb-clima',
    titulo: 'Observatório do Clima',
    orgao: 'Rede brasileira da sociedade civil (77 organizações membro)',
    categoria: 'Clima',
    tipoProva: 'Dado técnico-científico e dossiê de provas',
    periodoDados: 'Fundado em 2002 (dossiê Amazônia 2011–2021)',
    territorio: 'Brasil / Amazônia',
    esfera: 'AMBIENTAL',
    oQueE:
      'Rede brasileira da sociedade civil no campo do clima que monitora a política federal, produz conhecimento técnico-científico e mobiliza sobre a crise climática.',
    dadosCitados:
      'Com Greenpeace e Climate Counsel, levou ao Tribunal Penal Internacional comunicação sobre crimes contra a humanidade ligados à destruição da Amazônia (2011–2021), com plataforma pública de provas em brazil-crimes.org.',
    url: 'https://brazil-crimes.org/about.html',
    publicos: ['natureza_meio_ambiente', 'seguranca_alimentar_calamidades'],
    processos: ['denuncia_desmatamento_garimpo_queimadas', 'desastres_barragens_racismo_ambiental']
  },
  {
    id: 'obs-amb-oca-mpam',
    titulo: 'Observatório Ambiental / Observatório Climático e Ambiental (OCA) — MPAM',
    orgao: 'Ministério Público do Estado do Amazonas (MPAM)',
    categoria: 'Ministério Público — Amazonas',
    tipoProva: 'Monitoramento geoespacial institucional (MP)',
    periodoDados: 'Institucionalizado como OCA em dezembro de 2025',
    territorio: 'Amazonas (AM)',
    esfera: 'MP',
    oQueE:
      'Iniciativa do Ministério Público do Amazonas para monitoramento geoespacial de desmatamento, queimadas, áreas protegidas e alterações territoriais.',
    dadosCitados:
      'Integra georreferenciamento, imagens de satélite, alertas ambientais e bases oficiais, com apoio do programa Brasil MAIS e do MapBiomas Alerta.',
    url: 'https://mpam.mp.br/projetos-cao-maph-urb/observatorio-ambiental',
    publicos: ['natureza_meio_ambiente', 'povos_indigenas', 'comunidades_tradicionais'],
    processos: ['denuncia_desmatamento_garimpo_queimadas', 'licenciamento_obras_impacto_ambiental']
  },
  {
    id: 'obs-amb-cimi-cpt',
    titulo: 'CIMI e CPT — Violência no Campo e contra Povos Indígenas',
    orgao: 'Conselho Indigenista Missionário (CIMI) e Comissão Pastoral da Terra (CPT)',
    categoria: 'Violência no campo e contra povos indígenas',
    tipoProva: 'Dado sistematizado (levantamento anual)',
    periodoDados: 'Levantamentos anuais (CIMI 2022–2023; CPT série histórica)',
    territorio: 'Brasil',
    esfera: 'AMBIENTAL',
    oQueE:
      'Levantamentos anuais de referência nacional que documentam conflitos fundiários e violências contra povos indígenas, comunidades tradicionais e trabalhadores rurais.',
    dadosCitados:
      'CIMI registrou 2.401 casos de violência contra povos indígenas no Brasil entre 2022 e 2023. O Caderno de Conflitos da CPT fornece a base histórica usada pelo Observatório Socioambiental.',
    url: 'https://cimi.org.br/',
    urlSecundaria: 'https://www.cptnacional.org.br/',
    urlSecundariaLabel: 'Caderno de Conflitos (CPT)',
    publicos: ['natureza_meio_ambiente', 'povos_indigenas', 'comunidades_tradicionais', 'moradia_terra'],
    processos: ['direitos_povos_indigenas_territorio', 'direitos_comunidades_tradicionais_quilombolas', 'denuncia_desmatamento_garimpo_queimadas']
  },
  {
    id: 'obs-amb-isa-acervo',
    titulo: 'ISA — Instituto Socioambiental / Acervo Socioambiental',
    orgao: 'Instituto Socioambiental (ISA)',
    categoria: 'Acervo e mapas',
    tipoProva: 'Acervo documental, dados e mapas territoriais',
    periodoDados: 'Acervo contínuo histórico e atual',
    territorio: 'Brasil (Terras Indígenas, Quilombos e Unidades de Conservação)',
    esfera: 'AMBIENTAL',
    oQueE:
      'Acervo público de notícias, dados e mapas sobre povos indígenas, quilombolas, unidades de conservação e conflitos socioambientais em todo o território nacional.',
    dadosCitados:
      'Inclui registros documentais sobre o povo Yanomami, terras indígenas, áreas protegidas e pressões sobre biomas brasileiros.',
    url: 'https://acervo.socioambiental.org/',
    publicos: ['natureza_meio_ambiente', 'povos_indigenas', 'comunidades_tradicionais'],
    processos: ['direitos_povos_indigenas_territorio', 'direitos_comunidades_tradicionais_quilombolas', 'denuncia_desmatamento_garimpo_queimadas']
  }
];

/**
 * 3. VER POR SATÉLITE — Sistemas de Monitoramento Ambiental por Satélite
 */
export const MONITORAMENTO_SATELITE_AMBIENTAL = {
  titulo: '🛰️ Monitoramento Ambiental por Satélite (Ver por Satélite)',
  cuidadoCentral:
    'Um alerta de satélite não é, sozinho, prova de crime. Ele indica onde olhar e precisa de validação, cruzamento com bases oficiais e fiscalização em campo.',
  resumoRitmos:
    'Os sistemas diferem pelo tempo de detecção: o DETER alerta quase em tempo real para a fiscalização agir; os SADs publicam boletins mensais; e o PRODES e os mapeamentos anuais consolidam a taxa oficial e a série histórica.',
  sistemas: [
    {
      id: 'sat-inpe-terrabrasilis',
      nome: 'INPE — TerraBrasilis (DETER e PRODES)',
      selo: 'Oficial — INPE',
      tipoProva: 'Alerta quase em tempo real (DETER) e Taxa anual oficial (PRODES)',
      ritmo: 'DETER: quase em tempo real (envio diário ao IBAMA / público mensal) • PRODES: taxa anual oficial desde 1988',
      territorio: 'Biomas brasileiros (Amazônia; Cerrado no PRODES desde 2017)',
      descricao:
        'Portal oficial do INPE. O DETER (desde 2004, imagens CBERS-4 e Amazônia 1) envia alertas diários ao IBAMA. O PRODES (desde 1988, imagens Landsat 30 m, precisão citada de 95%) consolida a taxa anual oficial de desmatamento.',
      url: 'https://terrabrasilis.dpi.inpe.br/',
      urlSecundaria: 'https://ipam.org.br/cartilhas-ipam/desmatamento-em-foco',
      urlSecundariaLabel: 'Fonte metodológica (IPAM)'
    },
    {
      id: 'sat-mapbiomas',
      nome: 'MapBiomas e MapBiomas Alerta',
      selo: 'Rede colaborativa',
      tipoProva: 'Mapeamento anual + Laudos públicos validados',
      ritmo: 'Mapeamento anual desde 1985; alertas validados continuamente (rede desde 2015)',
      territorio: 'Brasil inteiro',
      descricao:
        'O MapBiomas mapeia uso e cobertura da terra desde 1985 (Google Earth Engine). O MapBiomas Alerta compila alertas de DETER/INPE, SADs e GLAD, valida com imagens Planet (3,7 m) e Sentinel-2 (10 m), cruza com CAR, SIGEF, embargos do IBAMA e UCs do ICMBio, e publica laudos públicos por área desmatada.',
      url: 'https://plataforma.alerta.mapbiomas.org/',
      urlSecundaria: 'https://alerta.mapbiomas.org/metodo-mapbiomas-alerta',
      urlSecundariaLabel: 'Ver metodologia'
    },
    {
      id: 'sat-imazon-sad',
      nome: 'Imazon — SAD (Sistema de Alerta de Desmatamento)',
      selo: 'Amazônia Legal — mensal',
      tipoProva: 'Alerta independente (boletim mensal)',
      ritmo: 'Boletins mensais',
      territorio: 'Amazônia Legal',
      descricao:
        'Sistema independente da ONG Imazon para a Amazônia Legal, usando imagens Landsat 8/9 e Sentinel-1/2. Exemplo citado: em dezembro de 2025, o SAD detectou 91 km² de desmatamento na Amazônia Legal.',
      url: 'https://imazongeo.org.br/sad'
    },
    {
      id: 'sat-sos-mata-atlantica',
      nome: 'SOS Mata Atlântica — Atlas e Alertas (SAD Mata Atlântica)',
      selo: 'Mata Atlântica',
      tipoProva: 'Taxa anual histórica (Atlas) + Alertas',
      ritmo: 'Taxa anual desde 1989 (parceria INPE) + alertas',
      territorio: 'Mata Atlântica',
      descricao:
        'Atlas dos Remanescentes Florestais da Mata Atlântica (parceria com o INPE desde 1989) combinado com alertas de desmatamento do SAD Mata Atlântica.',
      url: 'https://www.sosma.org.br/iniciativas/alertas',
      urlSecundaria: 'https://www.sosma.org.br/iniciativas/atlas-da-mata-atlantica',
      urlSecundariaLabel: 'Atlas da Mata Atlântica'
    },
    {
      id: 'sat-ipam-sad-cerrado',
      nome: 'IPAM — SAD Cerrado',
      selo: 'Cerrado',
      tipoProva: 'Alerta de desmatamento por satélite',
      ritmo: 'Alertas periódicos',
      territorio: 'Cerrado',
      descricao:
        'Sistema de alertas de desmatamento específico para o bioma Cerrado, mantido pelo Instituto de Pesquisa Ambiental da Amazônia (IPAM).',
      url: 'https://sadcerrado.ipam.org.br/'
    },
    {
      id: 'sat-global-forest-watch',
      nome: 'Global Forest Watch (GFW) — WRI / Universidade de Maryland',
      selo: 'Global — gratuito',
      tipoProva: 'Alertas semanais (GLAD)',
      ritmo: 'Alertas semanais',
      territorio: 'Global (com mapas por município e área protegida no Brasil)',
      descricao:
        'Plataforma global gratuita que utiliza imagens Landsat e alertas GLAD semanais para acompanhar perda de cobertura arbórea por desmatamento, incêndio e outras causas em quase tempo real.',
      url: 'https://www.globalforestwatch.org/'
    },
    {
      id: 'sat-sirad-x',
      nome: 'SIRAD-X — ISA e Rede Xingu+',
      selo: 'Bacia do Xingu',
      tipoProva: 'Alerta territorial por satélite',
      ritmo: 'Alertas contínuos',
      territorio: 'Bacia do Xingu (Amazônia e Cerrado)',
      descricao:
        'Sistema de monitoramento territorial da Bacia do Xingu, na transição Amazônia–Cerrado, com alertas de desmatamento produzidos pelo ISA e pela Rede Xingu+.',
      url: 'https://xingumais.org.br/siradx'
    }
  ],
  tabelaTempos: [
    { sistema: 'DETER / INPE', ritmo: 'Quase em tempo real; envio diário ao IBAMA', territorio: 'Biomas brasileiros' },
    { sistema: 'PRODES / INPE', ritmo: 'Taxa anual oficial, desde 1988', territorio: 'Amazônia; Cerrado desde 2017' },
    { sistema: 'MapBiomas', ritmo: 'Mapeamento anual desde 1985; alertas validados', territorio: 'Brasil' },
    { sistema: 'SAD Imazon', ritmo: 'Boletins mensais', territorio: 'Amazônia Legal' },
    { sistema: 'Atlas SOS Mata Atlântica', ritmo: 'Taxa anual, desde 1989', territorio: 'Mata Atlântica' },
    { sistema: 'GLAD / Global Forest Watch', ritmo: 'Alertas semanais', territorio: 'Global' }
  ]
};


