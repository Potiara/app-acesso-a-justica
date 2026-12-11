/**
 * Observatórios de Direitos Humanos por Grupo (Material de Referência — Defensoras Populares)
 * Organizado conforme os 21 públicos-alvo do projeto (15 GTs da DPU e públicos prioritários das DPEs).
 * Regra editorial: onde não há link verificado na pesquisa de referência, consta apenas o nome da fonte
 * (url: null), sem inventar endereços. Em cada item informa-se o que prova, de quando é o dado e
 * alertas de subnotificação quando aplicáveis.
 */

export const OBSERVATORIOS_DH_TRANSVERSAIS = [
  {
    id: 'obs-dh-observadh',
    titulo: 'ObservaDH — Observatório Nacional dos Direitos Humanos (MDHC)',
    orgao: 'Ministério dos Direitos Humanos e da Cidadania (MDHC)',
    grupoLabel: 'Transversal (quase todos os grupos)',
    tipoProva: 'Dado oficial sistematizado (Portaria nº 571/2023)',
    periodoDados: 'Painéis contínuos (+250 indicadores de +30 bases)',
    descricao:
      'Reúne mais de 250 indicadores, de mais de 30 bases de dados, sobre crianças e adolescentes, pessoas idosas, pessoas com deficiência, população LGBTQIA+, pessoas em situação de rua, refugiadas e migrantes, adolescentes em medida socioeducativa e pessoas privadas de liberdade. Painéis em linguagem simples e acessíveis.',
    url: 'https://www.gov.br/mdh/pt-br/navegue-por-temas/indicadores-e-evidencias-em-direitos-humanos'
  },
  {
    id: 'obs-dh-painel-disque100',
    titulo: 'Painel da Ouvidoria Nacional de Direitos Humanos / Disque 100',
    orgao: 'Ouvidoria Nacional de Direitos Humanos (ONDH / MDHC)',
    grupoLabel: 'Transversal (por grupo)',
    tipoProva: 'Registro oficial de denúncias (Disque 100)',
    periodoDados: '2024 (até 9 de dezembro)',
    descricao:
      'Monitora violações registradas no Disque 100 por grupo: 1.611.095 contra crianças e adolescentes, 985.039 contra pessoas idosas, 590.319 contra mulheres, 537.171 contra pessoas com deficiência e 327.736 contra cidadão, família ou comunidade — total de 4.161.282 violações apuradas.',
    url: 'https://institutoideias.com.br/violacao-dos-direitos-humanos/'
  },
  {
    id: 'obs-dh-fbsp-anuario',
    titulo: 'Fórum Brasileiro de Segurança Pública — Anuário Brasileiro de Segurança Pública',
    orgao: 'Fórum Brasileiro de Segurança Pública (FBSP)',
    grupoLabel: 'Transversal (segurança e violências)',
    tipoProva: 'Dado consolidado anual (base usada por ObservaDH e OMV)',
    periodoDados: 'Série anual por estado',
    descricao:
      'Compila dados anuais de violência por estado em todo o Brasil, incluindo feminicídio, estupro e violência contra crianças, pessoas idosas e população LGBTQIA+.',
    url: null
  }
];

export const OBSERVATORIOS_DH_POR_GRUPO = [
  {
    id: 'obs-dh-desigualdades-fjp',
    titulo: 'Observatório das Desigualdades (Fundação João Pinheiro — MG) + CadÚnico & IBGE PNAD/Censo',
    orgao: 'Fundação João Pinheiro (MG) • IBGE • MDS (CadÚnico)',
    grupoLabel: 'Famílias e Pessoas de Baixa Renda',
    publicos: ['baixa_renda_familia'],
    tipoProva: 'Dado oficial e pesquisa pública',
    periodoDados: 'Série contínua (PNAD Contínua, Censo e CadÚnico)',
    descricao:
      'Monitora desigualdades por renda, raça, gênero e território. Complementado pelo CadÚnico (base de famílias em pobreza e extrema pobreza usada na triagem da Defensoria para BPC/LOAS, Bolsa Família, Auxílio Gás e Tarifa Social) e pela PNAD Contínua / Censo do IBGE.',
    url: 'https://observatoriodesigualdades.fjp.mg.gov.br/?p=4673'
  },
  {
    id: 'obs-dh-omv-senado',
    titulo: 'OMV — Observatório da Mulher contra a Violência (Senado Federal)',
    orgao: 'Senado Federal (com base no Sinesp/MJSP)',
    grupoLabel: 'Mulheres Cis, Trans e Travestis',
    publicos: ['mulheres'],
    tipoProva: 'Mapa oficial de violência de gênero',
    periodoDados: '2015 a 1º semestre de 2025',
    descricao:
      'Mapa Nacional da Violência de Gênero com dados de feminicídio e estupro por estado: em 2024 foram 1.456 feminicídios; no 1º semestre de 2025, 718. Desde 2015, 12.380 mulheres vítimas de feminicídio.',
    subnotificacao: 'Subnotificação estimada em 61% — os números oficiais representam apenas parte dos casos reais.',
    url: null
  },
  {
    id: 'obs-dh-raseam-mulheres',
    titulo: 'Observatório Brasil da Igualdade de Gênero — RASEAM (Ministério das Mulheres)',
    orgao: 'Ministério das Mulheres',
    grupoLabel: 'Mulheres Cis, Trans e Travestis',
    publicos: ['mulheres'],
    tipoProva: 'Relatório oficial anual (RASEAM)',
    periodoDados: '2024 e 2025',
    descricao:
      'Relatório Anual Socioeconômico da Mulher (RASEAM): registrou 1.494 feminicídios em 2024 e 1.548 em 2025, além de indicadores de trabalho, renda, saúde e proteção.',
    url: null
  },
  {
    id: 'obs-dh-mulher-df',
    titulo: 'Observatório da Mulher do DF + Dossiê Agência Patrícia Galvão',
    orgao: 'Governo do DF (MJSP / SSP-DF) • Agência Patrícia Galvão',
    grupoLabel: 'Mulheres Cis, Trans e Travestis',
    publicos: ['mulheres'],
    tipoProva: 'Dado oficial (DF) e dossiê jornalístico/pesquisa',
    periodoDados: 'Estudos periódicos por tema e estado',
    descricao:
      'Acompanha feminicídio no DF com dados do MJSP e da SSP-DF. O Dossiê da Agência Patrícia Galvão reúne banco de dados e fontes sobre violência contra a mulher por tema e por estado.',
    url: 'https://www.observatoriodamulher.df.gov.br/documents/d/observat%C3%B3rio-da-mulher/feminicidio_o_que_a_reducao_nos_ensina'
  },
  {
    id: 'obs-dh-univ-mulheres',
    titulo: 'Observatórios Universitários de Violência contra Mulheres (Lista por Região)',
    orgao: 'Secretaria da Mulher do RS • UCPel, UFSC, UFMG, UFJF, UEPB, UnB, UFPA',
    grupoLabel: 'Mulheres Cis, Trans e Travestis',
    publicos: ['mulheres'],
    tipoProva: 'Rede acadêmica de monitoramento',
    periodoDados: 'Monitoramento regional contínuo',
    descricao:
      'Reúne observatórios universitários em todas as regiões: NOSOTRAS (UCPel), Violência de Gênero (UFSC), Gênero (UFMG), Violência de Gênero (UFJF), Feminicídio da Paraíba (UEPB), Gênero e Violência (UnB) e Violência de Gênero da Amazônia (UFPA).',
    url: 'https://www.mulher.rs.gov.br/observatorios'
  },
  {
    id: 'obs-dh-inss-trabalhadores',
    titulo: 'INSS / DATAPREV (Dados Abertos) + CPT Conflitos no Campo + OBMigra',
    orgao: 'INSS / DATAPREV • CPT • OBMigra (MJSP/UnB)',
    grupoLabel: 'Segurados do INSS, Pescadores e Trabalhadores',
    publicos: ['trabalhador_inss'],
    tipoProva: 'Dado oficial (previdência/trabalho) e levantamento da sociedade civil',
    periodoDados: 'CPT desde 1985 • OBMigra 2023–2025 • INSS contínuo',
    descricao:
      'INSS/DATAPREV publica dados abertos de benefícios (aposentadoria, auxílio-doença, BPC/LOAS, Seguro-Defeso) por município. A CPT monitora trabalhadores rurais, posseiros, sem-terra e pescadores ameaçados em conflitos agrários desde 1985. OBMigra registra 414,96 mil vínculos formais de migrantes em 2025 (+54% ante 2023).',
    url: null
  },
  {
    id: 'obs-dh-idosos-pcd',
    titulo: 'ObservaDH (Idosos e PcD) + IBGE PNAD + Painel Disque 100 + Observatório do Livro e da Leitura',
    orgao: 'MDHC • IBGE • Observatório do Livro e da Leitura',
    grupoLabel: 'Pessoas Idosas e Pessoas com Deficiência',
    publicos: ['idosos_pcd'],
    tipoProva: 'Dado oficial e indicadores de inclusão',
    periodoDados: 'PNAD / Disque 100 (2024)',
    descricao:
      'Brasil tem 18,6 milhões de pessoas com deficiência (8,9% da população 2+ anos; 27,5% entre 70+ anos). ObservaDH aponta: 19,5% de analfabetismo entre PcD 15+ (contra 4,1% sem deficiência), 34% das escolas sem acessibilidade e rendimento 31,2% menor. Disque 100 registrou 985.039 violações contra idosos em 2024 (7 em cada 10 contra mulheres, com filhos como principais suspeitos). Observatório do Livro e da Leitura impacta 500 mil pessoas em 600 municípios.',
    url: 'https://www.gov.br/mdh/pt-br/navegue-por-temas/indicadores-e-evidencias-em-direitos-humanos'
  },
  {
    id: 'obs-dh-saude-fiocruz',
    titulo: 'Observatório da Fiocruz / IFF + DATASUS / SINAN',
    orgao: 'Fundação Oswaldo Cruz (Fiocruz / IFF) • Ministério da Saúde (DATASUS/SINAN)',
    grupoLabel: 'Pacientes do SUS e Assistência Terapêutica',
    publicos: ['paciente_saude'],
    tipoProva: 'Dado científico e epidemiológico oficial (SUS)',
    periodoDados: 'Notificações contínuas por município',
    descricao:
      'Fiocruz/IFF disponibiliza dados de saúde da mulher, da criança e do adolescente. O DATASUS/SINAN consolida notificações de violência por grupo e por município, servindo de base ao ObservaDH e ao RASEAM.',
    url: null
  },
  {
    id: 'obs-dh-catadores-mncr',
    titulo: 'MNCR (Movimento Nacional dos Catadores) + ObservaDH & CadÚnico',
    orgao: 'MNCR • MDHC • MDS',
    grupoLabel: 'Catadoras e Catadores de Materiais Recicláveis',
    publicos: ['catadores_reciclaveis'],
    tipoProva: 'Dados de movimento social e cadastros públicos',
    periodoDados: 'Acompanhamento contínuo',
    descricao:
      'O MNCR monitora dados de cooperativas, renda e condições de trabalho de catadoras e catadores. Complementado pelos recortes de trabalho informal do ObservaDH e pela prioridade no CadÚnico.',
    url: null
  },
  {
    id: 'obs-dh-smartlab-escravo-trafico',
    titulo: 'Observatório da Erradicação do Trabalho Escravo e do Tráfico de Pessoas (SmartLab / MPT-OIT) + Radar SIT',
    orgao: 'Ministério Público do Trabalho (MPT) • OIT • Secretaria de Inspeção do Trabalho (SIT)',
    grupoLabel: 'Trabalho Escravo Contemporâneo e Tráfico de Pessoas',
    publicos: ['escravidao_contemporanea', 'vitimas_trafico_pessoas'],
    tipoProva: 'Dado oficial de fiscalização e resgates',
    periodoDados: 'Série histórica e fiscalizações contínuas',
    descricao:
      'Monitora resgates de trabalhadores em condições análogas à escravidão e casos de tráfico de pessoas por estado, setor econômico e perfil das vítimas, integrando dados da Inspeção do Trabalho (Radar SIT), CPT e Disque 100.',
    url: null
  },
  {
    id: 'obs-dh-seguranca-alimentar-penssan',
    titulo: 'Observatório da Segurança Alimentar + Rede PENSSAN + CEMADEN / Defesa Civil',
    orgao: 'Rede PENSSAN • CadÚnico/IBGE • CEMADEN / Defesa Civil',
    grupoLabel: 'Insegurança Alimentar e Desastres',
    publicos: ['seguranca_alimentar_calamidades'],
    tipoProva: 'Inquérito nacional e monitoramento oficial de desastres',
    periodoDados: 'Inquéritos periódicos e alertas municipais',
    descricao:
      'O Observatório da Segurança Alimentar e o Inquérito Nacional da Rede PENSSAN acompanham fome e insegurança alimentar por região e grupo. O CEMADEN e a Defesa Civil monitoram riscos e desastres climáticos por município.',
    url: null
  },
  {
    id: 'obs-dh-cimi-indigenas',
    titulo: 'CIMI — Relatório Violência contra os Povos Indígenas no Brasil + APIB + SESAI/DSEI',
    orgao: 'Conselho Indigenista Missionário (CIMI) • APIB / COIAB / APOINME • SESAI',
    grupoLabel: 'Povos Indígenas',
    publicos: ['povos_indigenas'],
    tipoProva: 'Dossiê anual da sociedade civil e boletins epidemiológicos',
    periodoDados: 'Relatórios 2024 e 2025',
    descricao:
      'Em 2024: mais de 211 indígenas assassinados; violência contra a pessoa subiu de 411 para 424 casos; 208 suicídios (alta de 15,5%). Em 2025: 169 conflitos territoriais em 23 estados, atingindo 143 Terras Indígenas. Complementado por APIB e Boletins Epidemiológicos da SESAI/DSEI.',
    subnotificacao: 'A APIB e o CIMI alertam para forte subnotificação de violações em territórios isolados.',
    url: 'https://cimi.org.br/2026/08/relatorioviolencia2025/print/'
  },
  {
    id: 'obs-dh-trf6-povos-tradicionais',
    titulo: 'TRF6 — Observatório Povos Tradicionais (Justiça Federal em Minas Gerais)',
    orgao: 'Tribunal Regional Federal da 6ª Região (TRF6)',
    grupoLabel: 'Povos Indígenas e Comunidades Tradicionais',
    publicos: ['povos_indigenas', 'comunidades_tradicionais'],
    tipoProva: 'Monitoramento judicial por território (MG)',
    periodoDados: 'Acompanhamento contínuo de ações judiciais',
    descricao:
      'Monitora ações judiciais federais envolvendo povos indígenas, comunidades quilombolas e povos tradicionais em Minas Gerais.',
    url: 'https://portal.trf6.jus.br/observatorio/povos-tradicionais/'
  },
  {
    id: 'obs-dh-simope-quilombolas',
    titulo: 'SIMOPE (Políticas Étnico-Raciais) + CONAQ + Observatório Quilombola + ONSA (MG)',
    orgao: 'Governo Federal (SIMOPE) • CONAQ • Fundação Palmares / INCRA • ONSA (MG)',
    grupoLabel: 'Quilombolas, Ciganos, Caiçaras, Terreiros e População Negra',
    publicos: ['comunidades_tradicionais', 'politicas_etnorraciais'],
    tipoProva: 'Sistema governamental integrado e monitoramento comunitário',
    periodoDados: 'Bases integradas (CadÚnico, IBGE, INEP, FUNAI, Palmares, INCRA)',
    descricao:
      'O SIMOPE monitora quilombolas, indígenas, ciganos, povos de terreiro, pescadores artesanais, ribeirinhos e extrativistas. Complementado por CONAQ, Observatório Quilombola (titulação/certificação) e ONSA — Observatório Nossa Gente (MG).',
    url: 'https://www.ufsm.br/pro-reitorias/pre/observatorio-de-direitos-humanos/2022/03/07/acesso-ao-sistema-de-monitoramento-de-politicas-etnico-raciais-simope-e-liberado-pelo-governo-federal'
  },
  {
    id: 'obs-dh-migracoes-obmigra-oim',
    titulo: 'OBMigra (MJSP/UnB) + ACNUR + OIM — Matriz de Monitoramento de Deslocamento (DTM)',
    orgao: 'MJSP / UnB (OBMigra) • ACNUR (ONU) • OIM (ONU)',
    grupoLabel: 'Migrantes, Apátridas e Refugiados',
    publicos: ['migrantes_refugiados_apatridas'],
    tipoProva: 'Relatório oficial e monitoramento humanitário ONU',
    periodoDados: '12º Relatório Anual OBMigra (início de 2026) e DTM/OIM',
    descricao:
      'OBMigra registra pouco mais de 2 milhões de imigrantes de 200 nacionalidades no Brasil (~680 mil venezuelanos no início de 2026; alta de 54% no mercado formal entre 2023 e 2025). OIM/DTM acompanha perfil e vulnerabilidades em Roraima, com ênfase em crianças e adolescentes, junto ao ACNUR.',
    url: 'https://data.unhcr.org/ar/documents/download/66851'
  },
  {
    id: 'obs-dh-discriminacao-racial',
    titulo: 'Observatório da Discriminação Racial + ObservaDH (Recorte Racial) & IBGE PNAD',
    orgao: 'Observatório da Discriminação Racial • MDHC • IBGE',
    grupoLabel: 'População Negra e Vítimas de Racismo',
    publicos: ['politicas_etnorraciais'],
    tipoProva: 'Monitoramento temático e estatística oficial',
    periodoDados: 'Séries contínuas por estado e cor/raça',
    descricao:
      'Acompanha casos de racismo por estado e tipo de violação, combinado ao recorte racial do ObservaDH (trabalho, educação, violência e acesso à justiça) e da PNAD Contínua (renda, informalidade e analfabetismo por cor/raça).',
    url: null
  },
  {
    id: 'obs-dh-lgbti-janaina-dutra',
    titulo: 'Observatório Brasileiro LGBTI+ Janaína Dutra & ABGLT',
    orgao: 'ABGLT / Acontece / ANTRA',
    grupoLabel: 'População LGBTQIA+',
    publicos: ['lgbtqia'],
    tipoProva: 'Dossiê da sociedade civil (monitoramento contínuo)',
    periodoDados: 'Dossiê de Mortes e Violências (ex.: 2021)',
    descricao:
      'Monitoramento contínuo de violências contra a população LGBTQIA+. Em 2021, registrou 316 pessoas LGBTQIA+ mortas de forma violenta, sendo 285 assassinatos.',
    subnotificacao: 'O ObservaDH alerta para a ausência de dados censitários abrangentes sobre população LGBTQIA+ no Brasil.',
    url: 'https://www.abglt.org/_files/ugd/dcb2da_64aa144d3bda419fac83ce9aaad42093.pdf'
  },
  {
    id: 'obs-dh-antra-trans',
    titulo: 'ANTRA — Dossiê Assassinatos e Violências contra Travestis e Transexuais',
    orgao: 'Associação Nacional de Travestis e Transexuais (ANTRA)',
    grupoLabel: 'População LGBTQIA+ e Mulheres Trans/Travestis',
    publicos: ['lgbtqia', 'mulheres'],
    tipoProva: 'Dossiê anual da sociedade civil',
    periodoDados: 'Série 2017–2025 (Dossiê 2026)',
    descricao:
      'Registrou 80 pessoas trans assassinadas em 2025 (77 travestis e mulheres trans), com queda de 34% entre 2023 e 2025. Desde 2017, 1.261 vidas trans interrompidas no Brasil.',
    subnotificacao: 'Dossiê independente essencial diante da subnotificação de identidade de gênero nos boletins oficiais.',
    url: 'https://dossies.agenciapatriciagalvao.org.br/dados-e-fontes/pesquisa/dossie-assassinatos-e-violencias-contra-travestis-e-transexuais-brasileiras-em-2025-associacao-nacional-de-travestis-e-transexuais-2026/'
  },
  {
    id: 'obs-dh-moradia-cpt-incra',
    titulo: 'CPT — Conflitos no Campo Brasil + IBGE / INCRA',
    orgao: 'Comissão Pastoral da Terra (CPT) • IBGE • INCRA',
    grupoLabel: 'Moradia e Conflitos Fundiários',
    publicos: ['moradia_terra'],
    tipoProva: 'Levantamento anual (desde 1985) e dados fundiários oficiais',
    periodoDados: 'Anual desde 1985',
    descricao:
      'Acompanha conflitos por terra, água e trabalho, com registros de mortes, ameaças, prisões e despejos por estado, complementado por dados de moradia, posse da terra e assentamentos (IBGE/INCRA).',
    url: null
  },
  {
    id: 'obs-dh-prisao-sisdepen-mnpct',
    titulo: 'Infopen / SISDEPEN + Painel CNJ Sistema Carcerário + MNPCT (Combate à Tortura)',
    orgao: 'SENAPPEN/MJSP • Conselho Nacional de Justiça (CNJ) • MNPCT',
    grupoLabel: 'Pessoas em Situação de Prisão e Enfrentamento à Tortura',
    publicos: ['acusado_preso_familia'],
    tipoProva: 'Dado oficial prisional e relatórios de inspeção',
    periodoDados: 'Atualização periódica por estado',
    descricao:
      'Reúne dados do sistema prisional por estado e perfil (SISDEPEN), Painel de Monitoramento do Sistema Carcerário e de Medidas Socioeducativas (CNJ) e relatórios de inspeção do Mecanismo Nacional de Prevenção e Combate à Tortura (MNPCT).',
    url: null
  },
  {
    id: 'obs-dh-poprua-ufmg-cnj',
    titulo: 'OBPopRua (UFMG / Polos de Cidadania) + CNJ Política PopRua Jud (Res. nº 425/2021)',
    orgao: 'UFMG (OBPopRua) • Conselho Nacional de Justiça (Comitê PopRua Jud) • CadÚnico',
    grupoLabel: 'Pessoas em Situação de Rua',
    publicos: ['situacao_rua'],
    tipoProva: 'Observatório universitário e relatório judicial oficial (CNJ)',
    periodoDados: 'Dez/2013 a Set/2024 (Relatório PopRua Jud dez/2024)',
    descricao:
      'OBPopRua aponta salto de 22.922 pessoas em situação de rua (dez/2013) para 309.998 (set/2024) — alta de 211% entre 2012 e 2022 segundo o IPEA. O Comitê PopRua Jud (CNJ Res. 425/2021) publica perfil, Índice Pop Rua Jud e dados por tribunal.',
    url: 'https://www.tjac.jus.br/wp-content/uploads/2025/03/relatorio-pop-rua-versao-web-17-12-2024.pdf'
  },
  {
    id: 'obs-dh-crianca-abrinq-unicef',
    titulo: 'Fundação Abrinq (Observatório da Criança e do Adolescente) + UNICEF Brasil + SINASE + ObservaDH',
    orgao: 'Fundação Abrinq • UNICEF Brasil • SINASE • MDHC',
    grupoLabel: 'Crianças, Adolescentes e Estudantes',
    publicos: ['crianca_adolescente'],
    tipoProva: 'Indicadores municipais e dados oficiais de proteção infantil',
    periodoDados: '2022–2024 (Disque 100: 1.611.095 violações em 2024)',
    descricao:
      'Fundação Abrinq e UNICEF monitoram educação, saúde, violência e trabalho infantil por município; SINASE monitora medidas socioeducativas. ObservaDH revela que meninas de até 13 anos representam 86% das vítimas de violência sexual (quase 35 mil vítimas em 2022, mais de 70% cometidas por familiares).',
    url: null
  },
  {
    id: 'obs-dh-consumidor-militares',
    titulo: 'Procon / Sindec + Banco Central (Endividamento) + CNJ / TSE (Justiça Eleitoral)',
    orgao: 'SENACON (Sindec) • Banco Central do Brasil • CNJ / TSE',
    grupoLabel: 'Consumidores, Superendividados e Justiça Eleitoral/Militares',
    publicos: ['consumidor_endividado', 'militares_eleitoral_cpf'],
    tipoProva: 'Dado oficial de consumo, crédito e justiça',
    periodoDados: 'Séries contínuas por estado e faixa de renda',
    descricao:
      'Procon/Sindec acompanha reclamações de consumo por estado e setor; Banco Central publica dados de endividamento e inadimplência por faixa de renda; CNJ/TSE e ObservaDH acompanham acesso à justiça, justiça eleitoral e direitos de militares e servidores.',
    url: null
  }
];
