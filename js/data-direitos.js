/**
 * Base de Conhecimento Jurídico e Social — Defensoras Populares
 * Inclui as diretrizes oficiais da DPU (Portfólio dos 15 Grupos de Trabalho - GTs da DPU e Cartilha de Acesso à Justiça)
 * e das Defensorias Públicas Estaduais e do DF (DPE/DPDF).
 *
 * Mapeia:
 * 1. Públicos-Alvo (incluindo todos os Grupos de Trabalho e públicos prioritários da DPU e DPEs)
 * 2. Tipos de Ações / Situações Jurídicas (em linguagem simples + termo técnico + GT responsável)
 * 3. Qual Defensoria é indicada (DPE/DPDF vs DPU ou Ambas) e por quê
 * 4. Documentos básicos necessários para o primeiro atendimento + Orientações CadÚnico
 */

export const ORIENTACOES_GERAIS_PREPARACAO = {
  itemEvidencias:
    'Quaisquer documentos ou dados que comprovem a situação, para embasar em dados e evidências (como prints de conversas, fotos, recibos, protocolos, e-mails, laudos ou nomes e contatos de testemunhas).',
  dicaRelatoEscrito:
    '📝 Sugestão importante antes de ir: Escreva num papel, com calma e antes do atendimento, tudo o que você gostaria de expressar na Defensoria (as datas principais, o que aconteceu, nomes das pessoas ou órgãos envolvidos e suas dúvidas). Na hora da conversa é normal ficar nervoso(a) e esquecer detalhes importantes — levar seu relato anotado ajuda muito a defensora ou defensor público a entender e defender seu caso!',
  itemRelatoChecklist:
    'Relato escrito num papel com tudo o que você gostaria de expressar na Defensoria (datas, fatos principais e dúvidas) para não esquecer nada durante o atendimento.'
};

export const CADUNICO_DOCUMENTACAO_INFO = {
  titulo: 'Quem tem Cadastro Único (CadÚnico): Documentação Básica e Vantagens no Atendimento',
  resumo:
    'Estar inscrito no Cadastro Único para Programas Sociais do Governo Federal (CadÚnico) facilita e agiliza a comprovação de baixa renda (hipossuficiência econômica) tanto nas Defensorias Estaduais (DPE/DPDF) quanto na Defensoria da União (DPU).',
  beneficios: [
    'Dispensa ou simplifica a análise complexa de renda familiar na triagem da Defensoria.',
    'É documento essencial para pedidos de BPC/LOAS (Idoso 65+ ou Pessoa com Deficiência), desbloqueio de Bolsa Família, Auxílio Gás, Seguro-Defeso e Tarifa Social de Energia/Água.',
    'Garante isenção de taxas para emissão de 2ª via de documentos, CPF e certidões.'
  ],
  documentosParaLevar: [
    'Folha Resumo do CadÚnico atualizada (com carimbo/assinatura do CRAS ou comprovante emitido pelo aplicativo/site Meu CadÚnico com o código familiar e NIS).',
    'Número de Identificação Social (NIS) ou Cartão do Bolsa Família.',
    'Documento de identificação com foto (RG, CNH ou Carteira de Trabalho) e CPF do titular e dos membros da família que constam na folha do CadÚnico.',
    'Comprovante de residência recente (conta de água, luz ou declaração de residência assinada — pessoas em situação de rua são atendidas mesmo sem comprovante de endereço).',
    'Importante: O CadÚnico deve estar atualizado há menos de 2 anos (24 meses) no CRAS do seu município, especialmente para ações contra o INSS (BPC/LOAS).'
  ]
};

export const ESFERAS_INFO = {
  DPE: {
    sigla: 'DPE / DPDF',
    nome: 'Defensoria Pública Estadual (ou do Distrito Federal)',
    cor: '#0f766e',
    badgeClass: 'badge-dpe',
    resumo:
      'Atua na Justiça Estadual: questões de família (pensão, divórcio, guarda), saúde municipal/estadual, vagas em creche/escola, violência doméstica, defesa criminal estadual, posse/moradia e conflitos com empresas privadas.',
    criterioRenda:
      'Regra geral estadual: renda familiar de até 3 salários mínimos (variando por Estado — ex.: até 4 SM em SP com exceções e até 5 SM líquidos no RJ; sempre flexibilizável por gastos com saúde/dependentes).'
  },
  DPU: {
    sigla: 'DPU',
    nome: 'Defensoria Pública da União (Justiça Federal, Eleitoral, Trabalhista e Militar)',
    cor: '#1d4ed8',
    badgeClass: 'badge-dpu',
    resumo:
      'Atua em 78 localidades cobrindo 2.586 municípios (e com missões itinerantes em locais com desastres naturais ou questões humanitárias). Atende na Justiça Federal, Eleitoral, Militar, do Trabalho e Tribunais Superiores (STF/STJ), além de acordos extrajudiciais contra INSS, Caixa Econômica Federal, União, INCRA, FUNAI e Receita Federal.',
    criterioRenda:
      'Resolução CSDPU nº 240/2025: renda familiar mensal bruta de até 2 salários mínimos nacionais (ou ½ SM per capita), com presunção automática para Bolsa Família, BPC/LOAS e idoso com até 1 SM, além de análise do caso concreto.'
  },
  AMBAS: {
    sigla: 'DPE ou DPU',
    nome: 'Atuação Conjunta ou Concorrente (Estadual e Federal)',
    cor: '#6d28d9',
    badgeClass: 'badge-ambas',
    resumo:
      'Direitos fundamentais como medicamentos de alto custo no SUS (Núcleo Nacional de Interiorização em Saúde - NNIS/DPU e Câmaras de Saúde das DPEs), segurança alimentar em calamidades, combate ao racismo e proteção de povos tradicionais contam com atuação tanto da DPE quanto da DPU.',
    criterioRenda:
      'Gratuito para quem não pode pagar advogado sem prejudicar o sustento da própria família.'
  }
};

export const PERFIS_NATUREZA_IDS = [
  'natureza_sujeito_direitos',
  'natureza_vetores_degradacao',
  'natureza_meio_ambiente'
];

export function ehPerfilNatureza(publicoId) {
  return PERFIS_NATUREZA_IDS.includes(publicoId);
}

export function publicoCasaComLista(listaPublicos, publicoId) {
  if (!publicoId || !Array.isArray(listaPublicos)) return false;
  if (listaPublicos.includes(publicoId)) return true;
  if (ehPerfilNatureza(publicoId) && listaPublicos.includes('natureza_meio_ambiente')) {
    return true;
  }
  return false;
}

export const PUBLICOS_ALVO = [
  {
    id: 'natureza_sujeito_direitos',
    nome: 'Natureza',
    icone: '🌎',
    descricaoCurta: 'Água, Animais, Atmosfera/Clima & Luz, Ecossistemas Terrestres, Plantas & Fungos, Solo & Minérios — sujeitos de direitos próprios (CF/88 art. 225).',
    explicacaoSimples:
      'A natureza é sujeito de direitos próprios, com personalidade jurídica. Tem valor intrínseco, coletivo, atemporal. Dê sua voz a ela. Escolha abaixo qual elemento da Natureza precisa de proteção (Água, Animais, Atmosfera/Clima & Luz, Ecossistemas Terrestres, Plantas & Fungos ou Solo & Minérios) e veja claramente se a responsabilidade é do Município, do Estado ou do Governo Federal.',
    destaque: true
  },
  {
    id: 'natureza_vetores_degradacao',
    nome: 'Vetores de Degradação e Problemas Ambientais',
    icone: '🚨',
    descricaoCurta: 'Estou vendo um problema ambiental agora (desmatamento, fogo, garimpo, poluição, esgoto, agrotóxicos, obra irregular ou barragem): o que faço com segurança e quem responde?',
    explicacaoSimples:
      'Pensado para responder imediatamente à pergunta: "Estou vendo um problema ambiental (qualquer um). O que eu faço agora, com segurança, e quem tem o dever de responder?". Prioriza segurança pessoal (jamais confronte infratores), preservação de provas e identificação exata do órgão fiscalizador conforme o local onde o evento ocorreu (LC nº 140/2011).',
    destaque: true
  },
  {
    id: 'baixa_renda_familia',
    nome: 'Famílias e Pessoas de Baixa Renda',
    icone: '👨‍👩‍👧‍👦',
    descricaoCurta: 'Pensão alimentícia, divórcio, guarda de filhos, inventário, aluguel, CPF e dívidas de consumo.',
    explicacaoSimples:
      'Qualquer pessoa que não tenha condições financeiras de contratar advogada ou advogado particular tem direito à orientação jurídica, conciliação extrajudicial e defesa gratuita em todas as etapas do processo.',
    destaque: true
  },
  {
    id: 'mulheres',
    nome: 'Mulheres Cis, Trans e Travestis e Vítimas de Violência de Gênero (GT Mulheres)',
    icone: '💜',
    descricaoCurta: 'Medidas protetivas (Lei Maria da Penha), proteção contra violência transfóbica e política de gênero, retificação gratuita de nome e gênero, divórcio e guarda.',
    explicacaoSimples:
      'O GT Mulheres da DPU e os NUDEMs das Defensorias Estaduais atuam na defesa integral de mulheres cis, trans e travestis — abrangendo medidas protetivas contra violência doméstica e transfóbica, violência política de gênero, retificação gratuita de prenome e gênero em cartório e assistência a mulheres migrantes ou privadas de liberdade. Além deste perfil, demandas de família, pensão, saúde/SUS, creche, moradia, segurança alimentar, catadoras, indígenas, quilombolas e defesa ambiental também atravessam o cotidiano das mulheres nos territórios.',
    destaque: true
  },
  {
    id: 'trabalhador_inss',
    nome: 'Segurados do INSS, Pescadores (Seguro-Defeso) e Trabalhadores',
    icone: '🪪',
    descricaoCurta: 'Aposentadoria, auxílio-doença, salário-maternidade, pensão por morte, auxílio-reclusão, Seguro-Defeso, FGTS e Bolsa Família.',
    explicacaoSimples:
      'Quando o INSS, a Caixa Econômica Federal ou o Governo Federal nega ou suspende aposentadorias, benefícios por incapacidade, BPC/LOAS, Seguro-Defeso (pescadores artesanais), seguro-desemprego ou FGTS, a DPU atua gratuitamente.',
    destaque: true
  },
  {
    id: 'idosos_pcd',
    nome: 'Pessoas Idosas e Pessoas com Deficiência (GT Pessoa Idosa e PcD)',
    icone: '♿',
    descricaoCurta: 'BPC/LOAS (1 salário mínimo), combate ao etarismo, defesa contra cancelamento de plano de saúde, medicamentos, órteses e próteses.',
    explicacaoSimples:
      'O GT Atendimento à Pessoa Idosa e à Pessoa com Deficiência (GTPID/DPU) e os núcleos estaduais combatem toda forma de negligência, discriminação, etarismo e cancelamento unilateral de planos de saúde de pessoas com deficiência ou doenças graves.',
    destaque: true
  },
  {
    id: 'paciente_saude',
    nome: 'Pacientes do SUS e Assistência Terapêutica (GT Saúde / NNIS)',
    icone: '🏥',
    descricaoCurta: 'Medicamentos de alto custo fora da lista do SUS, cirurgias, leitos de UTI, órteses, próteses, exames e consultas.',
    explicacaoSimples:
      'O GT Saúde da DPU (incluindo o Núcleo Nacional de Interiorização em Saúde - NNIS para cidades sem sede física da DPU) e as DPEs exigem na Justiça o fornecimento gratuito de medicamentos, tratamentos, leitos de UTI, órteses e próteses pelo SUS.',
    destaque: true
  },
  {
    id: 'catadores_reciclaveis',
    nome: 'Catadoras e Catadores de Materiais Recicláveis (GT Catadores)',
    icone: '♻️',
    descricaoCurta: 'Inclusão na coleta seletiva e logística reversa, condições dignas de trabalho, fechamento de lixões e direitos previdenciários.',
    explicacaoSimples:
      'O GT Catadoras e Catadores da DPU atua na defesa de trabalhadoras e trabalhadores que atuam no manejo de resíduos sólidos e recicláveis, promovendo a inclusão socioeconômica na Política Nacional de Resíduos Sólidos (Lei 12.305/2010), proteção contra trabalho insalubre em lixões e acesso a benefícios.',
    destaque: true
  },
  {
    id: 'escravidao_contemporanea',
    nome: 'Trabalhadores Resgatados de Trabalho Escravo (GT Combate à Escravidão)',
    icone: '⛓️',
    descricaoCurta: 'Assistência jurídica ativa a trabalhadores submetidos a trabalho forçado, jornada exaustiva, servidão por dívida ou condições degradantes.',
    explicacaoSimples:
      'O GT de Combate à Escravidão Contemporânea (GTCEC/DPU) integra operações de fiscalização e garante assistência jurídica gratuita a trabalhadores resgatados de condições humilhantes, inseguras ou de endividamento forçado, assegurando seguro-desemprego especial, verbas rescisórias e indenizações.',
    destaque: true
  },
  {
    id: 'vitimas_trafico_pessoas',
    nome: 'Vítimas de Tráfico de Pessoas (GT Tráfico de Pessoas)',
    icone: '🛡️',
    descricaoCurta: 'Proteção e assistência nacional e internacional a vítimas de tráfico humano, exploração sexual, trabalho forçado ou extração de órgãos.',
    explicacaoSimples:
      'Com protocolo especializado (PAV/TP DPU), o GT de Assistência e Proteção às Vítimas de Tráfico de Pessoas atua em âmbito nacional e internacional para resgate, proteção, regularização documental, repatriação assistida e acolhimento de brasileiros no exterior ou estrangeiros no Brasil.',
    destaque: true
  },
  {
    id: 'seguranca_alimentar_calamidades',
    nome: 'Famílias em Insegurança Alimentar ou Atingidas por Desastres (GT Segurança Alimentar)',
    icone: '🍲',
    descricaoCurta: 'Direito à alimentação adequada, cestas básicas, cozinhas solidárias, reconstrução de lavouras e auxílio em enchentes/calamidades.',
    explicacaoSimples:
      'O GT Garantia à Segurança Alimentar e Nutricional (GTGSAN/DPU) e as equipes itinerantes da DPU atuam em comunidades vulneráveis e regiões atingidas por desastres naturais ou emergências humanitárias para garantir cestas básicas, alojamento, água potável e benefícios emergenciais.',
    destaque: true
  },
  {
    id: 'povos_indigenas',
    nome: 'Povos Indígenas (GT Povos Indígenas)',
    icone: '🏹',
    descricaoCurta: 'Demarcação e titulação de terras indígenas, proteção contra garimpo ilegal, saúde indígena, benefícios do INSS e defesa de indígenas presos.',
    explicacaoSimples:
      'O GT Povos Indígenas (GTPI/DPU) realiza missões nos territórios indígenas, cobra providências da FUNAI, IBAMA e Polícia Federal contra invasões e garimpo ilegal, garante acesso diferenciando a benefícios previdenciários/assistenciais e defende indígenas no sistema prisional.',
    destaque: true
  },
  {
    id: 'comunidades_tradicionais',
    nome: 'Quilombolas, Ciganos, Caiçaras e Povos de Terreiro (GT Comunidades Tradicionais)',
    icone: '🪘',
    descricaoCurta: 'Titulação de territórios quilombolas no INCRA, proteção de casas de religiões afro-brasileiras, povos ciganos, ribeirinhos e requerimentos no INSS.',
    explicacaoSimples:
      'O GT Comunidades Tradicionais (GTCT/DPU) defende quilombolas, ciganos, caiçaras, extrativistas e povos de matriz africana/terreiros, garantindo a permanência no território tradicional contra invasões e o acesso a campos específicos para quilombolas nos requerimentos do INSS e INCRA.',
    destaque: true
  },
  {
    id: 'migrantes_refugiados_apatridas',
    nome: 'Migrantes, Apátridas, Refugiados e Assistência Internacional (GT Migrações)',
    icone: '🌎',
    descricaoCurta: 'Autorização de residência, pedido de refúgio/asilo, reconhecimento de apatridia, naturalização e assistência jurídica internacional.',
    explicacaoSimples:
      'O GT Migrações, Apatridia e Refúgio (GTMAR/DPU) garante a qualquer pessoa migrante, refugiada ou apátrida no Brasil o direito à regularização migratória perante a Polícia Federal e CONARE, defesa contra deportação e assistência jurídica internacional (como subtração internacional de crianças e homologação de documentos).',
    destaque: true
  },
  {
    id: 'politicas_etnorraciais',
    nome: 'População Negra e Vítimas de Racismo (GT Políticas Etnorraciais)',
    icone: '✊🏿',
    descricaoCurta: 'Combate ao racismo institucional e religioso, cotas raciais em universidades e concursos federais, patrimônio cultural e equidade racial.',
    explicacaoSimples:
      'O GT Políticas Etnorraciais (GTPE/DPU) e os núcleos antirracistas das DPEs atuam na defesa individual e coletiva da população negra, no enfrentamento ao racismo e à intolerância étnico-religiosa, na defesa das ações afirmativas (cotas) e na proteção do patrimônio histórico e imaterial.',
    destaque: false
  },
  {
    id: 'lgbtqia',
    nome: 'População LGBTQIA+ (GT LGBTQIA+)',
    icone: '🏳️‍🌈',
    descricaoCurta: 'Retificação de nome e gênero em cartório, combate à LGBTfobia, reserva de vagas/cotas para pessoas trans, saúde e união homoafetiva.',
    explicacaoSimples:
      'O GT LGBTQIA+ da DPU e os núcleos de diversidade das DPEs atuam contra a discriminação por orientação sexual e identidade de gênero, garantindo retificação gratuita de registro civil, acesso à saúde, direitos previdenciários de casais homoafetivos e políticas afirmativas para pessoas trans.',
    destaque: false
  },
  {
    id: 'moradia_terra',
    nome: 'Moradores, Inquilinos e Trabalhadores Rurais Sem Terra (GT Moradia e Conflitos Fundiários)',
    icone: '🏠',
    descricaoCurta: 'Impedir despejos forçados, reintegração de posse, Minha Casa Minha Vida (Caixa), regularização fundiária e processos no INCRA.',
    explicacaoSimples:
      'O GT Moradia e Conflitos Fundiários (GTM/DPU) e os núcleos de habitação das DPEs atuam contra remoções forçadas, promovem rodadas de negociação de dívidas habitacionais junto à Caixa Econômica Federal (Minha Casa, Minha Vida) e defendem trabalhadoras e trabalhadores rurais em processos no INCRA.',
    destaque: false
  },
  {
    id: 'acusado_preso_familia',
    nome: 'Pessoas em Situação de Prisão e Enfrentamento à Tortura (GT Prisão / Defesa Criminal)',
    icone: '⚖️',
    descricaoCurta: 'Defesa criminal (Estadual, Federal, Eleitoral), mutirões carcerários, inspeções prisionais, combate à tortura e auxílio-reclusão.',
    explicacaoSimples:
      'O GT Pessoas em Situação de Prisão e Enfrentamento à Tortura (GTPSP/DPU) e as Defensorias Criminais Estaduais defendem pessoas acusadas que não podem pagar advogado, inspecionam presídios estaduais e o Sistema Penitenciário Federal (SPF), combatem a tortura e garantem a progressão de pena.',
    destaque: false
  },
  {
    id: 'situacao_rua',
    nome: 'Pessoas em Situação de Rua (GT Rua)',
    icone: '🤝',
    descricaoCurta: 'Certidões físicas e digitais sem prazo de validade, desbloqueio de benefícios (BPC/Bolsa Família), moradia e proteção contra violência.',
    explicacaoSimples:
      'O GT Rua (GTR/DPU) e as DPEs atuam judicial e extrajudicialmente para garantir documentação civil gratuita (inclusive validação de certidões digitais sem expiração), acesso ao CadÚnico, benefícios assistenciais, acolhimento digno e combate à violência institucional contra a população em situação de rua.',
    destaque: false
  },
  {
    id: 'militares_eleitoral_cpf',
    nome: 'Militares, Concursandos, Contribuintes (CPF/Receita) e Justiça Eleitoral',
    icone: '🏛️',
    descricaoCurta: 'Defesa na Justiça Militar e Eleitoral, regularização de CPF na Receita Federal, Concursos Públicos Federais e Tribunal Marítimo.',
    explicacaoSimples:
      'A DPU presta assistência jurídica gratuita a militares (Forças Armadas) em processos na Justiça Militar da União, cidadãos com processos na Justiça Eleitoral ou Tribunal Marítimo, candidatos em Concursos Públicos Federais e pessoas com problemas de regularização de CPF ou retenção na Receita Federal.',
    destaque: false
  },
  {
    id: 'crianca_adolescente',
    nome: 'Crianças, Adolescentes e Estudantes (Educação Básica ao Ensino Superior)',
    icone: '🧒',
    descricaoCurta: 'Vaga em creche/escola, professor de apoio (TEA/PcD), ENEM, FIES, ProUni, SISU, Universidades Federais e sistema de cotas.',
    explicacaoSimples:
      'Na educação infantil e básica (creches e escolas municipais/estaduais), a DPE garante vagas e apoio escolar. No ensino médio e superior federal (ENEM, FIES, ProUni, Universidades e Institutos Federais e Sistema de Cotas), a DPU atua na Justiça Federal e em acordos administrativos.',
    destaque: false
  },
  {
    id: 'consumidor_endividado',
    nome: 'Consumidores e Pessoas Superendividadas',
    icone: '🧾',
    descricaoCurta: 'Corte indevido de água/luz, golpes bancários/Caixa Tem, cancelamento abusivo de plano de saúde e renegociação de dívidas.',
    explicacaoSimples:
      'Defesa contra abusos de bancos (DPU quando envolve a Caixa Econômica Federal; DPE para demais bancos e concessionárias de água/energia), contra o cancelamento unilateral de planos de saúde de pessoas em tratamento e mutirões de repactuação de dívidas.',
    destaque: false
  }
];

export const TIPOS_PROCESSOS = [
  // ================= NATUREZA E MEIO AMBIENTE (IBAMA / ICMBio / MPF / MPE / OGES-DPU / OEMAs) =================
  {
    id: 'denuncia_desmatamento_garimpo_queimadas',
    titulo: 'Denúncia de Desmatamento Ilegal, Garimpo Clandestino, Queimadas e Invasão de Áreas Protegidas',
    termoJuridico: 'Notícia de Fato Ambiental / Ação Civil Pública Ambiental (Lei nº 9.605/1998 e CF/88 art. 225)',
    esfera: 'AMBAS',
    publicos: ['natureza_meio_ambiente', 'povos_indigenas', 'comunidades_tradicionais'],
    area: 'Natureza e Direito Ambiental',
    urgente: true,
    quandoProcurar:
      'Sempre que presenciar ou souber de desmatamento ilegal, extração irregular de madeira, garimpo clandestino, incêndios/queimadas criminosas ou invasão de Parques Nacionais, Reservas, Áreas de Preservação Permanente (APP) e Terras Indígenas/Quilombolas.',
    comoFunciona:
      'Qualquer cidadã ou cidadão pode denunciar gratuitamente — inclusive de forma anônima e sem limite de renda — ao IBAMA (Linha Verde 0800 061 8080 / Fala.BR), ICMBio, ANM, OGES/DPU, Ministério Público Federal (4ª CCR) e Ministério Público/Órgão Ambiental do seu Estado para embargo imediato e responsabilização.',
    documentosNecessarios: [
      'Vídeos contínuos (sem cortes) e fotografias originais do foco de fogo/fumaça, desmatamento ou maquinário/balsas — preservando os arquivos originais no aparelho com metadados EXIF (data, hora e GPS), sem depender apenas de cópias comprimidas de WhatsApp (Cadeia de Custódia — CPP art. 158-A)',
      'Georreferenciamento preciso: coordenadas GPS (latitude e longitude) do local ou do ponto de observação, município, estrada/rio de referência e direção do vento/propagação do fogo',
      'Evidência científica/satelital complementar (quando possível): print ou relatório de alertas oficiais do INPE (BDQueimadas / TerraBrasilis), MapBiomas Alerta ou consulta do CAR (SICAR) mostrando o antes e depois da área',
      'Anotação segura de data/horário de início, placas de veículos, prefixos de aeronaves/embarcações e nomes de testemunhas — SOMENTE a distância segura, sem jamais confrontar os infratores',
      'Importante: No Fala.BR / IBAMA é possível fazer denúncia 100% anônima (sem informar seu nome ou CPF), e pela Súmula 618 do STJ o ônus da prova pode ser invertido contra o poluidor'
    ]
  },
  {
    id: 'poluicao_agua_ar_agrotoxicos_residuos',
    titulo: 'Poluição de Rios, Praias, Ar, Contaminação por Agrotóxicos, Barragens e Lixo/Esgoto Irregular',
    termoJuridico: 'Tutela Ambiental de Recursos Hídricos, Saneamento e Combate à Poluição (Lei nº 6.938/1981 e Lei nº 9.433/1997)',
    esfera: 'AMBAS',
    publicos: ['natureza_meio_ambiente', 'seguranca_alimentar_calamidades', 'paciente_saude', 'comunidades_tradicionais', 'catadores_reciclaveis'],
    area: 'Natureza, Águas e Saúde Ambiental',
    urgente: true,
    quandoProcurar:
      'Em casos de despejo de esgoto ou rejeitos industriais/minerários em rios, lagos ou praias, pulverização irregular de agrotóxicos perto de casas/escolas/nascentes, poluição atmosférica intensa, risco em barragens ou lixões clandestinos.',
    comoFunciona:
      'Os Órgãos Ambientais Estaduais (OEMAs como CETESB, INEA, SEMAD, FEPAM, etc.), o IBAMA, a ANA, o Ministério Público (CAOMA/GAEMA e MPF 4ª CCR) e a Defensoria Pública podem interditar a fonte poluidora, exigir perícia e cobrar reparação integral à comunidade e à natureza.',
    documentosNecessarios: [
      'Vídeos contínuos e fotos originais com metadados (data, hora e GPS) da alteração de cor/espuma da água, mortandade de peixes, fumaça densa, nuvem de pulverização de agrotóxicos ou tubulação de despejo',
      'Dados de localização científica: coordenada GPS exata, nome da bacia/rio/nascente afetada, direção do vento e distância aproximada de residências, escolas ou captação de água',
      'Evidências técnico-científicas e de saúde (quando disponíveis): laudo laboratorial de qualidade da água/solo (universidades, Fiocruz, vigilância sanitária), laudos médicos/prontuários do SUS com CID de intoxicação ou problemas respiratórios/dermatológicos',
      'Registro fotográfico (sem contato físico com substâncias tóxicas!) de embalagens de agrotóxicos, prefixo de avião agrícola ou identificação da empresa/duto responsável'
    ]
  },
  {
    id: 'maus_tratos_animais_trafico_fauna',
    titulo: 'Maus-Tratos a Animais, Caça Ilegal, Pesca Predatória e Tráfico de Fauna Silvestre',
    termoJuridico: 'Crime contra a Fauna (Lei nº 9.605/1998, arts. 29 a 32 e Lei Sansão nº 14.064/2020)',
    esfera: 'AMBAS',
    publicos: ['natureza_meio_ambiente'],
    area: 'Natureza e Proteção Animal / Fauna',
    urgente: true,
    quandoProcurar:
      'Quando houver abandono, espancamento, envenenamento ou maus-tratos contra cães, gatos ou outros animais domésticos, ou em casos de caça ilegal, cativeiro irregular, pesca predatória e tráfico de aves e animais silvestres.',
    comoFunciona:
      'Em flagrante, acione imediatamente a Polícia Militar (190) ou Polícia Civil (197). Para fauna silvestre e tráfico de animais, denuncie também ao IBAMA (0800 061 8080 / Fala.BR), ICMBio, Polícia Federal e ao Ministério Público Estadual (CAOMA).',
    documentosNecessarios: [
      'Vídeos sem cortes e fotos originais com metadados (data, hora e GPS) comprovando lesões, confinamento inadequado, abandono, cativeiro ilegal ou apetrechos de caça/pesca predatória',
      'Prova técnico-científica (quando aplicável): laudo médico-veterinário (CRMV) ou parecer de biólogo atestando maus-tratos, intoxicação, espécie silvestre ameaçada e nexo causal',
      'Provas digitais preservadas (CPP art. 158-A): prints completos de anúncios de venda ilegal ou conversas mostrando URL, perfil, número de telefone, data e hora',
      'Endereço exato ou coordenada GPS do local e nome/contato de testemunhas (sempre preservando sua segurança pessoal)'
    ]
  },
  {
    id: 'licenciamento_obras_impacto_ambiental',
    titulo: 'Obras sem Licença Ambiental, Supressão de APP/Mangues/Praias e Falta de Consulta Prévia',
    termoJuridico: 'Ação Civil Pública / Nulidade de Licenciamento Irregular (LC nº 140/2011 e Res. CONAMA 237/1997)',
    esfera: 'AMBAS',
    publicos: ['natureza_meio_ambiente', 'comunidades_tradicionais', 'povos_indigenas', 'moradia_terra'],
    area: 'Natureza, Licenciamento e Direito Urbanístico',
    urgente: true,
    quandoProcurar:
      'Quando grandes obras, loteamentos, portos, rodovias, aterros ou empreendimentos começam sem licença ambiental (EIA/RIMA), destroem Áreas de Preservação Permanente (margens de rios, nascentes, manguezais, restingas ou Mata Atlântica) ou ignoram audiência pública e consulta prévia às comunidades.',
    comoFunciona:
      'A denúncia ao Órgão Ambiental Estadual (OEMA) ou IBAMA pode embargar a obra administrativamente; já o Ministério Público (MPE/MPF) e os Núcleos Ambientais das Defensorias Públicas (DPE/DPU) podem pedir liminar judicial para suspender a obra até a regularização e proteção da comunidade.',
    documentosNecessarios: [
      'Vídeos e fotos georreferenciados (com metadados originais) da supressão de vegetação, aterro de mangue/nascente ou movimentação de máquinas, além de foto nítida da placa da obra (CNPJ, responsável técnico e número de licença, se houver)',
      'Evidência cartográfica/satelital comparativa: print de imagem de satélite histórica (Google Earth, MapBiomas ou SICAR) demonstrando a cobertura vegetal original antes da intervenção',
      'Parecer técnico (universidades, biólogos, engenheiros ambientais) ou protocolo de pedido de acesso à informação (LAI — Lei 12.527/2011) comprovando ausência de EIA/RIMA, licença válida ou Consulta Prévia (Convenção 169 OIT)'
    ]
  },
  {
    id: 'desastres_barragens_racismo_ambiental',
    titulo: 'Risco ou Rompimento de Barragens, Racismo Ambiental e Reparação de Comunidades Atingidas',
    termoJuridico: 'Tutela de Populações Atingidas por Barragens e Desastres Climáticos (Lei nº 14.755/2023 - PNAB)',
    esfera: 'AMBAS',
    publicos: ['natureza_meio_ambiente', 'seguranca_alimentar_calamidades', 'moradia_terra', 'comunidades_tradicionais', 'politicas_etnorraciais'],
    area: 'Natureza, Barragens e Justiça Climática',
    urgente: true,
    quandoProcurar:
      'Quando comunidades periféricas, rurais, ribeirinhas ou tradicionais sofrem risco ou rompimento de barragem de mineração/água, enchentes agravadas por omissão pública, contaminação de solo/água ou exclusão de indenizações, assessoria técnica independente e auxílio emergencial (racismo ambiental).',
    comoFunciona:
      'Os Núcleos de Desastres Socioambientais das Defensorias Públicas (DPE e DPU), o MPF, o MPE, a ANM e a ANA atuam para exigir evacuação segura, auxílio emergencial, Assessoria Técnica Independente (ATI) custeada pelo poluidor e reparação integral conforme a Lei nº 14.755/2023.',
    documentosNecessarios: [
      'Vídeos contínuos e fotos originais com metadados (data, hora e GPS) de rachaduras, vazamentos, lama/rejeitos, marcas do nível de inundação e danos em casas, lavouras e cursos d’água',
      'Provas técnico-científicas oficiais: laudos da Defesa Civil, relatórios de Assessoria Técnica Independente (ATI — Lei 14.755/2023), análises de contaminação de solo/água e prontuários médicos/psicológicos dos moradores atingidos',
      'Documentos pessoais (RG/CPF — se perdidos no desastre, a Defensoria atende mesmo sem eles), comprovante de moradia/atividade econômica (pesca, agricultura, comércio) e protocolos da empresa responsável'
    ]
  },
  {
    id: 'poluicao_sonora_arborizacao_esgoto_urbano',
    titulo: 'Poluição Sonora Grave, Corte Irregular de Árvores Urbanas, Esgoto a Céu Aberto e Lixões',
    termoJuridico: 'Tutela do Meio Ambiente Urbano e Saneamento Básico (Lei nº 9.605/1998 e Lei nº 11.445/2007)',
    esfera: 'DPE',
    publicos: ['natureza_meio_ambiente', 'moradia_terra'],
    area: 'Natureza e Meio Ambiente Urbano',
    urgente: false,
    quandoProcurar:
      'Quando há despejo contínuo de esgoto a céu aberto no bairro, lixões ou bota-foras clandestinos, corte ilegal de árvores/praças protegidas ou poluição sonora industrial/comercial grave que afeta a saúde e o sossego de moradores, idosos e crianças.',
    comoFunciona:
      'Acione a fiscalização municipal de meio ambiente, o Órgão Ambiental Estadual (OEMA) e o Ministério Público Estadual (Disque 127). Quando o problema atinge moradores de baixa renda ou exige obrigação judicial contra a prefeitura/concessionária, a DPE (Núcleo de Tutela Coletiva/Ambiental) atua gratuitamente.',
    documentosNecessarios: [
      'Vídeos contínuos com áudio (em diferentes dias e horários, inclusive noturnos) e, se possível, registro indicativo de decibéis (dB) para embasar pedido de perícia oficial com decibelímetro calibrado (ABNT NBR 10.151)',
      'Fotos e vídeos georreferenciados (com metadados originais) do ponto de esgoto a céu aberto, lixão clandestino ou corte irregular de árvores urbanas (mostrando localização e ausência de autorização)',
      'Protocolos de reclamação na Prefeitura/concessionária de saneamento, laudos médicos (se houver impacto à saúde de idosos, crianças ou pessoas com TEA/hipersensibilidade) e abaixo-assinado ou contato de vizinhos'
    ]
  },

  // ================= FAMÍLIA E SUCESSÕES (DPE) =================
  {
    id: 'pensao_alimenticia',
    titulo: 'Pensão Alimentícia (Pedir, Cobrar, Revisar ou Exonerar)',
    termoJuridico: 'Ação de Alimentos / Execução de Alimentos / Revisão de Alimentos',
    esfera: 'DPE',
    publicos: ['baixa_renda_familia', 'mulheres', 'crianca_adolescente'],
    area: 'Família',
    urgente: true,
    quandoProcurar:
      'Quando um dos pais não contribui com o sustento dos filhos, quando a gestante precisa de apoio financeiro na gravidez (alimentos gravídicos), quando a pensão está atrasada ou quando o valor precisa ser reajustado.',
    comoFunciona:
      'A Defensoria Estadual (DPE/DPDF) tenta primeiro um acordo rápido ou ingressa direto com ação judicial pedindo que o juiz fixe a pensão provisória imediatamente (inclusive com desconto em folha de pagamento).',
    documentosNecessarios: [
      'RG e CPF de quem pede (mãe/pai/responsável)',
      'Certidão de Nascimento da criança ou adolescente (ou exames de gravidez, se alimentos gravídicos)',
      'Comprovante de endereço e comprovante de renda (ou carteira de trabalho/extrato CadÚnico)',
      'Nome completo, endereço (residencial ou de trabalho) e, se souber, CPF ou telefone da pessoa que deve pagar a pensão',
      'Lista aproximada dos gastos mensais da criança (alimentação, escola, saúde, moradia)'
    ]
  },
  {
    id: 'divorcio_uniao_estavel',
    titulo: 'Divórcio, Reconhecimento ou Dissolução de União Estável',
    termoJuridico: 'Ação de Divórcio Consensual/Litigioso / Reconhecimento e Dissolução de União Estável',
    esfera: 'DPE',
    publicos: ['baixa_renda_familia', 'mulheres', 'lgbtqia'],
    area: 'Família',
    urgente: false,
    quandoProcurar:
      'Para oficializar a separação (com ou sem acordo do ex-parceiro), dividir bens adquiridos juntos, definir guarda dos filhos e regularizar o estado civil.',
    comoFunciona:
      'Se o casal estiver de acordo, a Defensoria faz o acordo amigável de forma muito rápida. Se houver conflito ou violência doméstica, a Defensoria entra com o processo litigioso protegendo os direitos da parte vulnerável.',
    documentosNecessarios: [
      'RG, CPF e comprovante de residência',
      'Certidão de Casamento (para divórcio) ou provas de convivência (para união estável)',
      'Certidão de Nascimento dos filhos (se houver)',
      'Documentos de bens adquiridos durante o relacionamento (casa, carro, móveis, dívidas)'
    ]
  },
  {
    id: 'guarda_regulamentacao_visitas',
    titulo: 'Guarda de Filhos, Tutela e Regulamentação de Convivência',
    termoJuridico: 'Ação de Guarda (Compartilhada ou Unilateral) e Regulamentação de Visitas',
    esfera: 'DPE',
    publicos: ['baixa_renda_familia', 'mulheres', 'crianca_adolescente'],
    area: 'Família',
    urgente: false,
    quandoProcurar:
      'Para definir oficialmente com quem a criança mora, como serão as decisões sobre a vida dela e quais os dias/horários de convivência com o outro genitor (ou avós/tios que cuidam da criança).',
    comoFunciona:
      'A Defensoria Estadual (DPE/DPDF) busca formalizar a guarda que melhor proteja a criança ou adolescente, evitando conflitos verbais e garantindo segurança jurídica para matrícula escolar e tratamentos médicos.',
    documentosNecessarios: [
      'RG, CPF e comprovante de residência do responsável',
      'Certidão de Nascimento da criança/adolescente',
      'Comprovante de matrícula escolar ou cartão de vacinação (para comprovar que a criança já reside com você)',
      'Nome e endereço do outro genitor'
    ]
  },
  {
    id: 'investigacao_paternidade',
    titulo: 'Reconhecimento de Paternidade / Exame de DNA Gratuito',
    termoJuridico: 'Ação de Investigação de Paternidade cumulada com Alimentos',
    esfera: 'DPE',
    publicos: ['baixa_renda_familia', 'mulheres', 'crianca_adolescente'],
    area: 'Família',
    urgente: false,
    quandoProcurar:
      'Quando o filho não possui o nome do pai na certidão de nascimento, seja para realização gratuita de exame de DNA, reconhecimento voluntário ou reconhecimento socioafetivo.',
    comoFunciona:
      'Muitas Defensorias Estaduais realizam mutirões ("Meu Pai Tem Nome") com coleta de DNA gratuita e acordos extrajudiciais, ou ingressam com ação judicial já pedindo a pensão alimentícia junto com o reconhecimento.',
    documentosNecessarios: [
      'Certidão de Nascimento da criança (sem o nome do pai)',
      'RG, CPF e endereço da mãe ou responsável',
      'Nome completo e endereço (ou telefone/local de trabalho) do suposto pai'
    ]
  },
  {
    id: 'inventario_alvara_falecimento',
    titulo: 'Inventário Gratuito e Alvará para Liberar Valores de Pessoa Falecida',
    termoJuridico: 'Inventário / Arrolamento de Bens / Alvará Judicial',
    esfera: 'DPE',
    publicos: ['baixa_renda_familia', 'idosos_pcd'],
    area: 'Família e Sucessões',
    urgente: false,
    quandoProcurar:
      'Quando um familiar falece deixando uma casa, carro ou pequenos valores retidos em conta bancária, PIS/FGTS ou restituição que os herdeiros precisam regularizar ou sacar.',
    comoFunciona:
      'A Defensoria Estadual solicita ao juiz a isenção de custas e taxas para realizar o inventário ou pede um Alvará Judicial rápido quando há apenas quantias em dinheiro em contas.',
    documentosNecessarios: [
      'Certidão de Óbito da pessoa falecida',
      'RG, CPF e Certidão de Nascimento/Casamento da pessoa falecida e de todos os herdeiros',
      'Extratos bancários ou documentos do imóvel/veículo deixado',
      'Certidão de inexistência de dependentes habilitados à pensão por morte (emitida pelo INSS)'
    ]
  },

  // ================= MULHERES E VIOLÊNCIA DE GÊNERO (DPE / DPU) =================
  {
    id: 'medida_protetiva_maria_da_penha',
    titulo: 'Medida Protetiva de Urgência (Mulheres Cis, Trans e Travestis), Violência Doméstica, Transfóbica e Política de Gênero',
    termoJuridico: 'Medidas Protetivas (Lei Maria da Penha — aplicável a mulheres cis, trans e travestis conforme STJ) / GT Mulheres (DPU) e NUDEM (DPE)',
    esfera: 'AMBAS',
    publicos: ['mulheres', 'lgbtqia'],
    area: 'Direitos das Mulheres',
    urgente: true,
    quandoProcurar:
      'Em qualquer situação de violência física, psicológica, moral, sexual, patrimonial ou transfóbica contra mulheres cis, trans e travestis cometida por parceiro/familiar (DPE/NUDEM), ou em casos federais envolvendo violência política de gênero, mulheres migrantes em fronteira e mulheres custodiadas em presídios/tráfico internacional (GT Mulheres/DPU).',
    comoFunciona:
      'A Defensoria pede imediatamente ao juiz o afastamento do agressor do lar, proibição de aproximação e contato, pensão provisória e encaminhamento para a rede de proteção — mesmo sem Boletim de Ocorrência prévio.',
    documentosNecessarios: [
      'Qualquer documento de identificação que tiver em mãos (se o agressor reteve seus documentos, a Defensoria atende mesmo sem eles!)',
      'Boletim de Ocorrência (se já tiver registrado na Delegacia da Mulher)',
      'Prints de mensagens ameaçadoras, fotos, laudos médicos ou nome de testemunhas (se houver)',
      'Endereço onde o agressor pode ser intimado pelo Oficial de Justiça'
    ]
  },

  // ================= SAÚDE PÚBLICA E PLANOS DE SAÚDE (GT SAÚDE DPU / DPE) =================
  {
    id: 'medicamentos_cirurgia_uti_sus',
    titulo: 'Medicamentos de Alto Custo no SUS, Cirurgias, Órteses, Próteses e Leito de UTI (GT Saúde / NNIS)',
    termoJuridico: 'Ação de Obrigação de Fazer com Tutela de Urgência em Saúde (Tema 1234 STF / NNIS-DPU)',
    esfera: 'AMBAS',
    publicos: ['paciente_saude', 'idosos_pcd', 'crianca_adolescente', 'baixa_renda_familia'],
    area: 'Saúde Pública (SUS)',
    urgente: true,
    quandoProcurar:
      'Quando o SUS nega ou demora a fornecer medicamentos (inclusive de alto custo fora da lista do SUS - Tema 1234 do STF), tratamentos oncológicos/raros, cirurgias, órteses, próteses, leitos de UTI, consultas ou exames.',
    comoFunciona:
      'A DPE atua na Justiça Estadual contra Município/Estado, e a DPU atua na Justiça Federal (inclusive através do Núcleo Nacional de Interiorização em Saúde - NNIS, que atende demandas federais de saúde mesmo em cidades do interior onde não há prédio da DPU).',
    documentosNecessarios: [
      'Laudo médico detalhado e atualizado do SUS informando a doença (CID), a urgência e a imprescindibilidade do medicamento/órtese/prótese',
      'Receita médica atualizada e legível',
      'Negativa administrativa da Secretaria de Saúde / Farmácia de Alto Custo',
      'Cartão Nacional do SUS (CNS), RG, CPF e comprovante de renda/endereço (ou Folha do CadÚnico)',
      'Se possível, 3 orçamentos do medicamento ou insumo'
    ]
  },
  {
    id: 'cancelamento_plano_saude_pcd_idoso',
    titulo: 'Defesa contra Cancelamento Unilateral de Plano de Saúde (Pessoas com Deficiência, Autismo ou Doenças Graves)',
    termoJuridico: 'Ação de Manutenção de Contrato de Plano de Saúde / Atuação GTPID',
    esfera: 'AMBAS',
    publicos: ['idosos_pcd', 'paciente_saude', 'crianca_adolescente', 'consumidor_endividado'],
    area: 'Saúde e Direitos da Pessoa Idosa/PcD',
    urgente: true,
    quandoProcurar:
      'Quando a operadora de plano de saúde cancela unilateralmente o contrato de pessoa com deficiência, Transtorno do Espectro Autista (TEA), idoso ou paciente em tratamento de doença grave, ou nega terapias multidisciplinares (ABA, fonoaudiologia, terapia ocupacional).',
    comoFunciona:
      'As Defensorias Estaduais (em ações individuais contra a operadora) e o GT Pessoa Idosa e PcD da DPU (em ações coletivas e atuação junto à ANS) buscam liminar imediata para impedir a interrupção do tratamento médico ou terapêutico.',
    documentosNecessarios: [
      'Carta, e-mail ou notificação de cancelamento enviada pelo plano de saúde',
      'Laudo médico comprovando o tratamento contínuo, deficiência (TEA/PcD) ou internação',
      'Carteirinha do plano, contrato e comprovantes de pagamento das mensalidades',
      'RG, CPF e comprovante de renda familiar'
    ]
  },

  // ================= PREVIDENCIÁRIO E ASSISTENCIAL FEDERAL (DPU) =================
  {
    id: 'bpc_loas_idoso_pcd',
    titulo: 'BPC / LOAS Negado ou Suspenso (1 Salário Mínimo para Idoso 65+ ou Pessoa com Deficiência)',
    termoJuridico: 'Ação Concessória / Restabelecimento de Benefício de Prestação Continuada (LOAS)',
    esfera: 'DPU',
    publicos: ['idosos_pcd', 'trabalhador_inss', 'baixa_renda_familia', 'crianca_adolescente', 'situacao_rua', 'povos_indigenas', 'comunidades_tradicionais'],
    area: 'Previdência e Assistência Social (INSS)',
    urgente: true,
    quandoProcurar:
      'Quando o INSS nega ou corta o BPC/LOAS (1 salário mínimo mensal para idosos com 65+ anos ou pessoas com deficiência/autismo/impedimento de longo prazo de qualquer idade, mesmo sem nunca ter contribuído ao INSS).',
    comoFunciona:
      'A Defensoria Pública da União (DPU) processa o INSS na Justiça Federal gratuitamente. Na Justiça, o critério de renda do INSS pode ser flexibilizado, descontando gastos da família com medicamentos, alimentação especial, fraldas e tratamentos.',
    documentosNecessarios: [
      'Comunicado de Decisão do INSS (carta de indeferimento obtida no aplicativo Meu INSS ou agência)',
      'Folha Resumo do CadÚnico atualizada no CRAS há menos de 2 anos',
      'RG e CPF do requerente e de todas as pessoas que moram na mesma casa',
      'Laudos médicos, receitas e exames (no caso de pessoa com deficiência ou doença crônica)',
      'Comprovantes de gastos mensais com saúde, medicamentos, fraldas e aluguel'
    ]
  },
  {
    id: 'auxilio_doenca_aposentadoria_seguro_defeso_inss',
    titulo: 'Aposentadorias, Auxílio-Doença, Pensão por Morte, Salário-Maternidade, Auxílio-Reclusão e Seguro-Defeso (INSS)',
    termoJuridico: 'Ação Previdenciária Federal contra o INSS',
    esfera: 'DPU',
    publicos: ['trabalhador_inss', 'idosos_pcd', 'mulheres', 'baixa_renda_familia', 'comunidades_tradicionais', 'povos_indigenas', 'catadores_reciclaveis', 'acusado_preso_familia'],
    area: 'Direitos Previdenciários (INSS)',
    urgente: false,
    quandoProcurar:
      'Quando o INSS nega benefício por incapacidade temporária ou permanente (antigo auxílio-doença e aposentadoria por invalidez), aposentadoria urbana/rural, pensão por morte, auxílio-acidente, auxílio-reclusão, salário-família, salário-maternidade ou o Seguro-Defeso do pescador artesanal.',
    comoFunciona:
      'A DPU atua na Justiça Federal (ou administrativamente) solicitando perícia médica judicial imparcial, reconhecimento de tempo especial/rural/quilombola/indígena e pagamento de todos os valores atrasados sem cobrar nenhum percentual do cidadão.',
    documentosNecessarios: [
      'Comunicado de Decisão do INSS (indeferimento ou cessação do benefício no Meu INSS)',
      'CNIS (Extrato de Contribuições) e Carteira de Trabalho / documentos de atividade rural ou pesca artesanal (RGP)',
      'Laudos médicos, exames e receitas (para benefícios por incapacidade)',
      'Certidão de Óbito (para pensão por morte), Certidão de Nascimento (para salário-maternidade) ou Certidão de Recolhimento Prisional (para auxílio-reclusão)',
      'RG, CPF e comprovante de residência'
    ]
  },
  {
    id: 'bolsa_familia_auxilios_fgts_caixa',
    titulo: 'Bolsa Família, FGTS, Seguro-Desemprego e Renegociação Minha Casa Minha Vida (Caixa Econômica Federal)',
    termoJuridico: 'Ação Federal / Conciliação Extrajudicial junto à União e Caixa Econômica Federal',
    esfera: 'DPU',
    publicos: ['trabalhador_inss', 'baixa_renda_familia', 'situacao_rua', 'moradia_terra', 'seguranca_alimentar_calamidades'],
    area: 'Benefícios Sociais, FGTS e Caixa (CEF)',
    urgente: false,
    quandoProcurar:
      'Quando há bloqueio indevido do Bolsa Família, problemas para liberar o FGTS ou Seguro-Desemprego, fraudes no Caixa Tem, ou conflitos e dívidas de moradia no Programa Minha Casa, Minha Vida junto à Caixa Econômica Federal.',
    comoFunciona:
      'A DPU promove tanto ações na Justiça Federal quanto rodadas de conciliação extrajudicial com a Caixa Econômica Federal e a União para desbloquear benefícios e renegociar contratos habitacionais.',
    documentosNecessarios: [
      'RG, CPF e Folha Resumo do CadÚnico atualizada (emitida no CRAS)',
      'Extratos do benefício, FGTS ou contrato do imóvel Minha Casa, Minha Vida',
      'Boletim de Ocorrência e contestação na agência da Caixa (em caso de saque fraudulento no Caixa Tem/FGTS)'
    ]
  },

  // ================= NOVOS PERFIS DOS GTS DA DPU (TRABALHO ESCRAVO, TRÁFICO DE PESSOAS, CATADORES, SEGURANÇA ALIMENTAR, INDÍGENAS, QUILOMBOLAS) =================
  {
    id: 'resgate_trabalho_escravo_contemporaneo',
    titulo: 'Assistência a Trabalhadores Resgatados de Trabalho Análogo à Escravidão ou Condições Degradantes (GTCEC)',
    termoJuridico: 'Assistência Jurídica Ativa no Combate à Escravidão Contemporânea (Protocolo GTCEC/DPU)',
    esfera: 'DPU',
    publicos: ['escravidao_contemporanea', 'trabalhador_inss', 'migrantes_refugiados_apatridas', 'povos_indigenas'],
    area: 'Combate à Escravidão Contemporânea',
    urgente: true,
    quandoProcurar:
      'Quando trabalhadoras ou trabalhadores são submetidos a trabalho forçado, jornada exaustiva, condições degradantes/humilhantes ou restrição de locomoção por dívida (servidão por dívida), ou precisam receber direitos após operação de resgate.',
    comoFunciona:
      'O Grupo de Trabalho de Combate à Escravidão Contemporânea (GTCEC/DPU) atua diretamente nas operações de fiscalização junto a auditores fiscais do trabalho, garantindo a emissão das guias de Seguro-Desemprego do Trabalhador Resgatado, pagamento de verbas trabalhistas, indenização por danos morais e proteção às vítimas.',
    documentosNecessarios: [
      'Qualquer documento que possuir (mesmo que o empregador tenha retido a Carteira de Trabalho ou RG, a DPU providencia a documentação e atende imediatamente)',
      'Termo de Resgate emitido pela Auditoria-Fiscal do Trabalho (se já houve operação de resgate)',
      'Relato do local da fazenda, carvoaria, confecção, garimpo ou empresa onde ocorreu a violação'
    ]
  },
  {
    id: 'protecao_vitimas_trafico_pessoas',
    titulo: 'Assistência e Proteção a Vítimas de Tráfico de Pessoas Nacional e Internacional (GTTP)',
    termoJuridico: 'Protocolo de Assistência às Vítimas de Tráfico de Pessoas (PAV/TP DPU)',
    esfera: 'DPU',
    publicos: ['vitimas_trafico_pessoas', 'mulheres', 'migrantes_refugiados_apatridas', 'crianca_adolescente'],
    area: 'Direitos Humanos e Assistência Internacional',
    urgente: true,
    quandoProcurar:
      'Em casos de aliciamento ou transporte de pessoas (no Brasil ou para o exterior) mediante fraude, coação ou vulnerabilidade para fins de exploração sexual, trabalho forçado, servidão, adoção ilegal ou remoção de órgãos.',
    comoFunciona:
      'O GT de Assistência e Proteção à Vítima de Tráfico de Pessoas (GTTP/DPU) articula com o Ministério da Justiça, Polícia Federal, consulados e organismos internacionais o resgate, a repatriação segura de brasileiros no exterior, a concessão de residência humanitária a vítimas estrangeiras no Brasil e medidas de proteção sigilosa.',
    documentosNecessarios: [
      'Atendimento emergencial garantido independentemente de apresentação de documentos (muitas vítimas têm passaportes retidos pelos aliciadores)',
      'Qualquer informação sobre a localização da vítima, passagens, mensagens ou contatos dos familiares'
    ]
  },
  {
    id: 'direitos_catadores_materiais_reciclaveis',
    titulo: 'Defesa de Catadoras e Catadores de Materiais Recicláveis, Cooperativas e Inclusão na Coleta Seletiva (GTC)',
    termoJuridico: 'Tutela Coletiva e Individual de Catadoras e Catadores (Lei nº 12.305/2010 - PNRS)',
    esfera: 'AMBAS',
    publicos: ['catadores_reciclaveis', 'trabalhador_inss', 'baixa_renda_familia', 'natureza_meio_ambiente'],
    area: 'Inclusão Socioeconômica e Direitos Trabalhistas/Previdenciários',
    urgente: false,
    quandoProcurar:
      'Quando catadoras, catadores ou cooperativas/associações enfrentam exclusão dos contratos municipais de coleta seletiva, trabalho insalubre em lixões sem alternativa de renda, falta de estrutura de galpões/EPIs ou dificuldades de acesso a benefícios previdenciários e sociais.',
    comoFunciona:
      'O GT Catadoras e Catadores (GTC/DPU) e as Defensorias Estaduais atuam em conjunto com o Ministério Público do Trabalho (MPT), prefeituras e Governo Federal para exigir a contratação prioritária de cooperativas na coleta seletiva e logística reversa, indenização/transição digna no encerramento de lixões e inclusão no CadÚnico e INSS.',
    documentosNecessarios: [
      'RG, CPF e comprovante de inscrição no CadÚnico (se for demanda individual)',
      'Estatuto ou ata da cooperativa/associação de catadores (se for demanda coletiva da categoria)',
      'Relato ou documentos sobre a situação do lixão, galpão ou contrato de coleta seletiva no município'
    ]
  },
  {
    id: 'seguranca_alimentar_desastres_calamidades',
    titulo: 'Garantia à Segurança Alimentar, Cestas Básicas e Auxílio em Enchentes ou Desastres Naturais (GTGSAN)',
    termoJuridico: 'Tutela do Direito Fundamental à Alimentação Adequada e Assistência em Calamidade Pública',
    esfera: 'AMBAS',
    publicos: ['seguranca_alimentar_calamidades', 'situacao_rua', 'povos_indigenas', 'comunidades_tradicionais', 'baixa_renda_familia', 'natureza_meio_ambiente'],
    area: 'Segurança Alimentar e Emergências Climáticas',
    urgente: true,
    quandoProcurar:
      'Quando famílias ou comunidades sofrem grave insegurança alimentar, falta de acesso a cestas básicas, cozinhas comunitárias, água potável ou quando tiveram suas moradias e lavouras atingidas por enchentes, secas extremas ou desastres ambientais.',
    comoFunciona:
      'O GT Garantia à Segurança Alimentar e Nutricional (GTGSAN/DPU) e as equipes itinerantes da DPU e DPEs cobram dos Ministérios, Estados e Prefeituras a entrega emergencial de alimentos/cestas básicas, instalação de cozinhas temporárias, alojamento, fomento para reconstrução de lavouras e liberação de auxílios federais de calamidade.',
    documentosNecessarios: [
      'RG, CPF e Folha do CadÚnico (em caso de perda de documentos em enchentes/desastres, a Defensoria atende sem documentos e emite 2ª via gratuita!)',
      'Comprovante ou declaração da Defesa Civil / CRAS sobre a área atingida ou situação de vulnerabilidade alimentar'
    ]
  },
  {
    id: 'direitos_povos_indigenas_territorio',
    titulo: 'Defesa dos Povos Indígenas: Território, Combate ao Garimpo Ilegal, Saúde Indígena e Defesa Penal (GTPI)',
    termoJuridico: 'Tutela Coletiva e Individual dos Direitos Indígenas (Arts. 231 e 232 da Constituição Federal)',
    esfera: 'DPU',
    publicos: ['povos_indigenas', 'seguranca_alimentar_calamidades', 'acusado_preso_familia', 'natureza_meio_ambiente'],
    area: 'Direitos dos Povos Indígenas',
    urgente: true,
    quandoProcurar:
      'Em casos de invasão ou exploração de garimpo ilegal e desmatamento em terras indígenas, demora na certificação/demarcação e titulação de terras pela FUNAI, falta de atendimento no Subsistema de Saúde Indígena (SESAI), benefícios do INSS (salário-maternidade/aposentadoria rural indígena) ou defesa de indígenas em situação de prisão.',
    comoFunciona:
      'O GT Povos Indígenas (GTPI/DPU) realiza missões diretamente nas aldeias, aciona a Polícia Federal, IBAMA e FUNAI para operações de desintrusão de invasores/garimpeiros, garante intérprete e respeito aos direitos culturais de indígenas presos (Resolução CNJ 287/2019) e destrava benefícios no INSS.',
    documentosNecessarios: [
      'Registro Administrativo de Nascimento de Indígena (RANI), Certidão de Nascimento ou RG/CPF (se possuir)',
      'Relato da liderança, cacique ou associação indígena sobre a violação territorial, ambiental ou de saúde na comunidade'
    ]
  },
  {
    id: 'direitos_comunidades_tradicionais_quilombolas',
    titulo: 'Quilombolas, Ciganos, Caiçaras e Povos de Terreiro: Titulação no INCRA, Território e INSS (GTCT)',
    termoJuridico: 'Defesa dos Territórios Tradicionais (Decreto 6.040/2007 e Portaria DIRBEN/INSS nº 1.209/2024)',
    esfera: 'DPU',
    publicos: ['comunidades_tradicionais', 'politicas_etnorraciais', 'moradia_terra', 'trabalhador_inss'],
    area: 'Comunidades Tradicionais e Quilombolas',
    urgente: true,
    quandoProcurar:
      'Quando comunidades quilombolas, povos ciganos, caiçaras, ribeirinhos ou casas de religiões de matriz africana sofrem ameaça de remoção, invasão ou parcelamento irregular de suas terras tradicionais, demora na titulação pelo INCRA, ou dificuldades para comprovar atividade rural quilombola no INSS.',
    comoFunciona:
      'O GT Comunidades Tradicionais (GTCT/DPU) atua nos processos de regularização fundiária junto ao INCRA e na Justiça Federal para expulsar invasores de áreas quilombolas, além de garantir a aplicação da Portaria INSS nº 1.209/2024 (que criou campos específicos para quilombolas requererem benefícios previdenciários).',
    documentosNecessarios: [
      'Certidão de Autodefinição emitida pela Fundação Cultural Palmares (para comunidades quilombolas) ou declaração da associação comunitária',
      'Número do processo administrativo no INCRA ou notificação judicial/extrajudicial de conflito fundiário',
      'RG, CPF e Folha do CadÚnico para demandas previdenciárias individuais'
    ]
  },
  {
    id: 'imigracao_refugio_apatridia_internacional',
    titulo: 'Migrações, Apatridia, Refúgio e Assistência Jurídica Internacional (GTMAR)',
    termoJuridico: 'Regularização Migratória (Lei 13.445/2017), Refúgio (Lei 9.474/1997) e Cooperação Jurídica Internacional',
    esfera: 'DPU',
    publicos: ['migrantes_refugiados_apatridas', 'vitimas_trafico_pessoas', 'mulheres', 'situacao_rua'],
    area: 'Migrações, Apatridia, Refúgio e Internacional',
    urgente: true,
    quandoProcurar:
      'Quando migrantes, refugiados ou apátridas precisam de autorização de residência, pedido ou recurso de refúgio no CONARE, reconhecimento de apatridia, naturalização, defesa contra deportação/expulsão ou multas na Polícia Federal, além de casos de assistência jurídica internacional (Convenção da Haia e brasileiros no exterior).',
    comoFunciona:
      'O GT Migrações, Apatridia e Refúgio (GTMAR/DPU) e a Assessoria Internacional da DPU prestam atendimento gratuito a qualquer pessoa no território nacional independentemente da nacionalidade ou situação documental, garantindo acesso ao SUS, educação, CPF, trabalho e proteção contra deportação sumária.',
    documentosNecessarios: [
      'Passaporte, cédula de identidade do país de origem, Protocolo de Refúgio ou CRNM (mesmo vencidos; caso não tenha documentos, a DPU atende mesmo assim)',
      'Notificação, auto de infração ou decisão da Polícia Federal ou do CONARE (se houver)'
    ]
  },

  // ================= CRIANÇA, ADOLESCENTE E EDUCAÇÃO (DPE / DPU) =================
  {
    id: 'vaga_creche_escola_apoio_escolar',
    titulo: 'Vaga em Creche ou Escola Pública e Professor de Apoio para Aluno com Deficiência/Autismo',
    termoJuridico: 'Ação de Obrigação de Fazer (Direito à Educação Básica - ECA)',
    esfera: 'DPE',
    publicos: ['crianca_adolescente', 'baixa_renda_familia', 'mulheres', 'idosos_pcd'],
    area: 'Educação Básica e Infância',
    urgente: true,
    quandoProcurar:
      'Quando a prefeitura ou o estado nega vaga em creche/escola próxima da residência, não fornece transporte escolar gratuito ou recusa mediador/professor de apoio para criança com TEA (Autismo) ou deficiência.',
    comoFunciona:
      'A Defensoria Estadual (DPE/DPDF) envia ofício administrativo ou entra com ação com pedido liminar para obrigar o Município ou Estado a matricular a criança imediatamente.',
    documentosNecessarios: [
      'Certidão de Nascimento da criança e RG/CPF do responsável',
      'Comprovante de endereço',
      'Protocolo de inscrição na fila da creche/escola ou declaração de falta de vaga',
      'Laudo médico/pedagógico indicando a necessidade de profissional de apoio escolar (quando aplicável)'
    ]
  },
  {
    id: 'enem_fies_prouni_universidade_concursos_federais',
    titulo: 'FIES, ProUni, ENEM, Universidades Federais, Concursos Públicos Federais e Sistema de Cotas',
    termoJuridico: 'Mandado de Segurança / Ação Ordinária Educacional e de Concursos Federais',
    esfera: 'DPU',
    publicos: ['crianca_adolescente', 'baixa_renda_familia', 'politicas_etnorraciais', 'lgbtqia', 'idosos_pcd', 'militares_eleitoral_cpf', 'povos_indigenas', 'comunidades_tradicionais'],
    area: 'Educação Federal e Sistema de Cotas',
    urgente: true,
    quandoProcurar:
      'Em problemas com contratos/aditamentos do FIES, bolsas do ProUni, inscrição/isenção do ENEM, matrículas em Universidades e Institutos Federais, ou recursos contra eliminação indevida no Sistema de Cotas (raciais, indígenas, quilombolas, PcD, escola pública ou pessoas trans) em universidades e Concursos Públicos Federais.',
    comoFunciona:
      'A DPU atua por meio de acordos administrativos com as instituições federais de ensino e o MEC/FNDE ou ingressa com ações urgentes na Justiça Federal para assegurar a reserva de vaga do estudante ou candidato.',
    documentosNecessarios: [
      'Edital do processo seletivo (ENEM, SISU, ProUni, FIES, Vestibular ou Concurso Público Federal)',
      'Comprovante de inscrição/aprovação e decisão administrativa que negou a matrícula, bolsa ou cota',
      'RG, CPF, histórico escolar e comprovantes de renda familiar (ou Folha Resumo do CadÚnico)'
    ]
  },

  // ================= MORADIA E CONFLITOS FUNDIÁRIOS (GT MORADIA DPU / DPE) =================
  {
    id: 'despejo_usucapiao_moradia_incra',
    titulo: 'Impedir Despejos Forçados, Reintegração de Posse, Usucapião e Processos Rurais no INCRA (GT Moradia)',
    termoJuridico: 'Defesa em Reintegração de Posse / Regularização Fundiária / Atuação junto ao INCRA e CEF',
    esfera: 'AMBAS',
    publicos: ['moradia_terra', 'baixa_renda_familia', 'idosos_pcd', 'comunidades_tradicionais', 'situacao_rua'],
    area: 'Moradia e Conflitos Fundiários',
    urgente: true,
    quandoProcurar:
      'Quando famílias ou comunidades sofrem ameaça de despejo forçado ou reintegração de posse (urbana ou rural), quando precisam regularizar a posse da casa própria (usucapião), renegociar dívidas do Minha Casa, Minha Vida na Caixa ou defender trabalhadoras e trabalhadores rurais em processos administrativos no INCRA.',
    comoFunciona:
      'A DPE atua na Justiça Estadual em despejos de aluguel, usucapião e conflitos fundiários estaduais/municipais. O GT Moradia e Conflitos Fundiários (GTM/DPU) atua em conflitos envolvendo áreas da União, Caixa Econômica Federal e na defesa de assentados e trabalhadores rurais perante o INCRA.',
    documentosNecessarios: [
      'Mandado de citação/intimação judicial ou notificação de desocupação (procure a Defensoria IMEDIATAMENTE ao receber)',
      'Comprovantes de tempo de moradia/posse (contas de luz, água, cadastro no INCRA ou contrato da Caixa)',
      'RG, CPF e Folha Resumo do CadÚnico'
    ]
  },

  // ================= DEFESA CRIMINAL, PRISÃO, TORTURA, JUSTIÇA MILITAR E ELEITORAL =================
  {
    id: 'defesa_criminal_prisao_tortura',
    titulo: 'Defesa Criminal (Estadual, Federal, Eleitoral e Militar), Mutirões Carcerários e Enfrentamento à Tortura (GTPSP)',
    termoJuridico: 'Defesa Penal / Habeas Corpus / Execução Penal / Atuação GT Prisão e Enfrentamento à Tortura',
    esfera: 'AMBAS',
    publicos: ['acusado_preso_familia', 'militares_eleitoral_cpf', 'baixa_renda_familia', 'situacao_rua', 'povos_indigenas', 'mulheres'],
    area: 'Defesa Criminal e Sistema Prisional',
    urgente: true,
    quandoProcurar:
      'Quando uma pessoa não tem condições de pagar advogado e responde a processo criminal na Justiça Estadual (DPE) ou na Justiça Federal, Eleitoral ou Militar (DPU), ou quando uma pessoa presa sofre tortura, maus-tratos, falta de assistência médica ou tem direito a progressão de regime e liberdade.',
    comoFunciona:
      'As Defensorias Estaduais atuam nas varas criminais e presídios estaduais, enquanto a DPU (e seu GT Pessoas em Situação de Prisão e Enfrentamento à Tortura - GTPSP) atua nos processos criminais federais, eleitorais e militares e realiza inspeções e mutirões no sistema prisional e no Sistema Penitenciário Federal (SPF).',
    documentosNecessarios: [
      'Cópia da intimação/citação judicial, número do processo ou nome completo e filiação da pessoa presa',
      'RG, CPF e comprovante de residência/trabalho (importantes para pedidos de liberdade provisória)',
      'Relato detalhado em caso de denúncia de tortura, agressão ou falta de atendimento médico na unidade prisional'
    ]
  },

  // ================= POLÍTICAS ETNORRACIAIS, LGBTQIA+ E POPULAÇÃO DE RUA =================
  {
    id: 'combate_racismo_intolerancia_patrimonio',
    titulo: 'Enfrentamento ao Racismo, Intolerância Religiosa e Proteção do Patrimônio Cultural Afro-Brasileiro (GTPE)',
    termoJuridico: 'Tutela Antirracista Individual e Coletiva (Lei 7.716/1989 e Estatuto da Igualdade Racial)',
    esfera: 'AMBAS',
    publicos: ['politicas_etnorraciais', 'comunidades_tradicionais', 'lgbtqia', 'situacao_rua'],
    area: 'Políticas Etnorraciais e Direitos Humanos',
    urgente: true,
    quandoProcurar:
      'Quando houver episódio de racismo, injúria racial, racismo institucional (abordagem violenta ou discriminação em órgãos públicos/bancos/lojas), intolerância contra religiões de matriz africana ou ameaça ao patrimônio histórico e imaterial negro e quilombola.',
    comoFunciona:
      'O GT Políticas Etnorraciais (GTPE/DPU) e os Núcleos de Igualdade Racial das DPEs oferecem acompanhamento jurídico integral à vítima, acionam órgãos de controle, ingressam com ações indenizatórias e ações civis públicas e protegem políticas afirmativas.',
    documentosNecessarios: [
      'RG e CPF da vítima ou representante da comunidade/terreiro',
      'Boletim de Ocorrência (se já registrado), vídeos, áudios, prints ou nome e contato de testemunhas do ato discriminatório'
    ]
  },
  {
    id: 'retificacao_nome_genero_documentos_rua',
    titulo: '2ª Via Gratuita de Certidões (Físicas e Digitais), Regularização de CPF e Retificação de Nome/Gênero (GT Rua / GT LGBTQIA+)',
    termoJuridico: 'Acesso à Documentação Civil Básica / Provimento CNJ 149/2023 / Regularização na Receita Federal',
    esfera: 'AMBAS',
    publicos: ['situacao_rua', 'lgbtqia', 'mulheres', 'baixa_renda_familia', 'militares_eleitoral_cpf', 'povos_indigenas'],
    area: 'Documentação Civil, CPF e Cidadania',
    urgente: false,
    quandoProcurar:
      'Para obter gratuitamente 2ª via de Certidão de Nascimento/Casamento (física ou digital sem prazo de expiração), registro tardio de nascimento, retificação de prenome e gênero para pessoas trans/travestis em cartório, ou regularização de CPF suspenso/cancelado junto à Receita Federal.',
    comoFunciona:
      'As DPEs e o GT Rua / GT LGBTQIA+ da DPU emitem requisições de gratuidade cartorária, atuam para garantir a aceitação de certidões digitais sem limite de validade para a população de rua e resolvem pendências de CPF e questões tributárias básicas junto à Receita Federal.',
    documentosNecessarios: [
      'Qualquer documento antigo que possuir (ou apenas informar seu nome completo, nome dos pais, data e cidade onde nasceu — pessoas em situação de rua são atendidas sem documento e sem comprovante de residência!)'
    ]
  },

  // ================= CONSUMIDOR, RECEITA FEDERAL E JUSTIÇA MILITAR/ELEITORAL =================
  {
    id: 'cpf_receita_federal_militar_eleitoral',
    titulo: 'Regularização de CPF/Receita Federal, Defesa de Militares das Forças Armadas e Justiça Eleitoral',
    termoJuridico: 'Assistência Jurídica Federal (Receita Federal, Justiça Militar da União, Justiça Eleitoral e Tribunal Marítimo)',
    esfera: 'DPU',
    publicos: ['militares_eleitoral_cpf', 'baixa_renda_familia', 'trabalhador_inss', 'situacao_rua'],
    area: 'Receita Federal, Justiça Militar e Eleitoral',
    urgente: false,
    quandoProcurar:
      'Quando há bloqueio ou irregularidade de CPF na Receita Federal que impede o recebimento de benefícios ou abertura de conta, quando militares das Forças Armadas (especialmente praças/soldados/cabos de baixa renda) respondem a processo na Justiça Militar ou precisam de reforma/reintegração para tratamento de saúde, ou em processos na Justiça Eleitoral.',
    comoFunciona:
      'Por determinação constitucional e da Lei Complementar nº 80/1994, a DPU atua com exclusividade perante os Juízos e Auditorias Militares da União, Juntas e Juízos Eleitorais, Tribunal Marítimo e perante a Receita Federal do Brasil.',
    documentosNecessarios: [
      'RG, CPF e comprovante de renda/endereço',
      'Notificação da Receita Federal, intimação da Justiça Eleitoral ou cópia do procedimento administrativo/processo militar (IPM/Conselho de Disciplina)'
    ]
  },
  {
    id: 'consumidor_agua_luz_superendividamento',
    titulo: 'Corte Indevido de Água/Luz, Cobrança Abusiva, Golpes Bancários e Superendividamento',
    termoJuridico: 'Ação de Defesa do Consumidor / Repactuação de Dívidas (Lei do Superendividamento)',
    esfera: 'DPE',
    publicos: ['consumidor_endividado', 'baixa_renda_familia', 'idosos_pcd'],
    area: 'Consumidor',
    urgente: false,
    quandoProcurar:
      'Quando a concessionária corta água ou energia elétrica indevidamente, quando bancos fazem empréstimos consignados não autorizados (muito comum contra idosos), quando seu nome é negativado no SPC/Serasa por dívida que não fez, ou quando as dívidas consomem toda a renda da família.',
    comoFunciona:
      'A Defensoria Estadual (Núcleo do Consumidor - NUDECON) pede liminar para religar água/luz em 24h, suspender descontos fraudulentos em aposentadoria e realiza audiências coletivas de renegociação de dívidas.',
    documentosNecessarios: [
      'Faturas de água, luz, telefone ou extratos bancários mostrando a cobrança indevida',
      'Números de protocolo de reclamação na empresa, Procon ou Consumidor.gov.br',
      'Comprovante de negativação no SPC/Serasa (se o nome foi sujo indevidamente)',
      'RG, CPF, comprovante de residência e comprovante de renda'
    ]
  }
];

/**
 * Matriz de Prioridade Direta de Tipos de Ação por Perfil (Passo 1 -> Passo 2)
 * Garante que a primeira ação exibida seja SEMPRE a que mais prioritária e diretamente
 * atende o perfil escolhido na Etapa 1, seguida das ações complementares em ordem decrescente.
 */
export const PRIORIDADE_ACOES_POR_PUBLICO = {
  natureza_sujeito_direitos: [
    'maus_tratos_animais_trafico_fauna',
    'denuncia_desmatamento_garimpo_queimadas',
    'poluicao_agua_ar_agrotoxicos_residuos',
    'direitos_povos_indigenas_territorio',
    'licenciamento_obras_impacto_ambiental',
    'desastres_barragens_racismo_ambiental',
    'poluicao_sonora_arborizacao_esgoto_urbano',
    'direitos_catadores_materiais_reciclaveis',
    'seguranca_alimentar_desastres_calamidades'
  ],
  natureza_vetores_degradacao: [
    'denuncia_desmatamento_garimpo_queimadas',
    'poluicao_agua_ar_agrotoxicos_residuos',
    'desastres_barragens_racismo_ambiental',
    'licenciamento_obras_impacto_ambiental',
    'poluicao_sonora_arborizacao_esgoto_urbano',
    'maus_tratos_animais_trafico_fauna',
    'direitos_catadores_materiais_reciclaveis',
    'seguranca_alimentar_desastres_calamidades',
    'direitos_povos_indigenas_territorio'
  ],
  natureza_meio_ambiente: [
    'denuncia_desmatamento_garimpo_queimadas',
    'poluicao_agua_ar_agrotoxicos_residuos',
    'maus_tratos_animais_trafico_fauna',
    'licenciamento_obras_impacto_ambiental',
    'desastres_barragens_racismo_ambiental',
    'poluicao_sonora_arborizacao_esgoto_urbano',
    'direitos_povos_indigenas_territorio',
    'direitos_catadores_materiais_reciclaveis',
    'seguranca_alimentar_desastres_calamidades'
  ],
  baixa_renda_familia: [
    'pensao_alimenticia',
    'divorcio_uniao_estavel',
    'guarda_regulamentacao_visitas',
    'investigacao_paternidade',
    'bolsa_familia_auxilios_fgts_caixa',
    'bpc_loas_idoso_pcd',
    'medicamentos_cirurgia_uti_sus',
    'despejo_usucapiao_moradia_incra',
    'consumidor_agua_luz_superendividamento',
    'vaga_creche_escola_apoio_escolar',
    'inventario_alvara_falecimento',
    'auxilio_doenca_aposentadoria_seguro_defeso_inss',
    'seguranca_alimentar_desastres_calamidades',
    'retificacao_nome_genero_documentos_rua',
    'defesa_criminal_prisao_tortura',
    'enem_fies_prouni_universidade_concursos_federais',
    'cpf_receita_federal_militar_eleitoral'
  ],
  mulheres: [
    'medida_protetiva_maria_da_penha',
    'retificacao_nome_genero_documentos_rua',
    'pensao_alimenticia',
    'divorcio_uniao_estavel',
    'guarda_regulamentacao_visitas',
    'investigacao_paternidade',
    'vaga_creche_escola_apoio_escolar',
    'auxilio_doenca_aposentadoria_seguro_defeso_inss',
    'protecao_vitimas_trafico_pessoas',
    'imigracao_refugio_apatridia_internacional',
    'defesa_criminal_prisao_tortura'
  ],
  trabalhador_inss: [
    'auxilio_doenca_aposentadoria_seguro_defeso_inss',
    'bpc_loas_idoso_pcd',
    'bolsa_familia_auxilios_fgts_caixa',
    'resgate_trabalho_escravo_contemporaneo',
    'direitos_catadores_materiais_reciclaveis',
    'direitos_comunidades_tradicionais_quilombolas',
    'cpf_receita_federal_militar_eleitoral'
  ],
  idosos_pcd: [
    'bpc_loas_idoso_pcd',
    'cancelamento_plano_saude_pcd_idoso',
    'medicamentos_cirurgia_uti_sus',
    'auxilio_doenca_aposentadoria_seguro_defeso_inss',
    'consumidor_agua_luz_superendividamento',
    'vaga_creche_escola_apoio_escolar',
    'inventario_alvara_falecimento',
    'despejo_usucapiao_moradia_incra',
    'enem_fies_prouni_universidade_concursos_federais'
  ],
  paciente_saude: [
    'medicamentos_cirurgia_uti_sus',
    'cancelamento_plano_saude_pcd_idoso',
    'poluicao_agua_ar_agrotoxicos_residuos'
  ],
  catadores_reciclaveis: [
    'direitos_catadores_materiais_reciclaveis',
    'auxilio_doenca_aposentadoria_seguro_defeso_inss',
    'poluicao_agua_ar_agrotoxicos_residuos'
  ],
  escravidao_contemporanea: [
    'resgate_trabalho_escravo_contemporaneo'
  ],
  vitimas_trafico_pessoas: [
    'protecao_vitimas_trafico_pessoas',
    'imigracao_refugio_apatridia_internacional'
  ],
  seguranca_alimentar_calamidades: [
    'seguranca_alimentar_desastres_calamidades',
    'bolsa_familia_auxilios_fgts_caixa',
    'desastres_barragens_racismo_ambiental',
    'poluicao_agua_ar_agrotoxicos_residuos',
    'direitos_povos_indigenas_territorio'
  ],
  povos_indigenas: [
    'direitos_povos_indigenas_territorio',
    'denuncia_desmatamento_garimpo_queimadas',
    'licenciamento_obras_impacto_ambiental',
    'seguranca_alimentar_desastres_calamidades',
    'bpc_loas_idoso_pcd',
    'auxilio_doenca_aposentadoria_seguro_defeso_inss',
    'defesa_criminal_prisao_tortura',
    'resgate_trabalho_escravo_contemporaneo',
    'retificacao_nome_genero_documentos_rua',
    'enem_fies_prouni_universidade_concursos_federais'
  ],
  comunidades_tradicionais: [
    'direitos_comunidades_tradicionais_quilombolas',
    'desastres_barragens_racismo_ambiental',
    'licenciamento_obras_impacto_ambiental',
    'denuncia_desmatamento_garimpo_queimadas',
    'poluicao_agua_ar_agrotoxicos_residuos',
    'combate_racismo_intolerancia_patrimonio',
    'despejo_usucapiao_moradia_incra',
    'seguranca_alimentar_desastres_calamidades',
    'auxilio_doenca_aposentadoria_seguro_defeso_inss',
    'bpc_loas_idoso_pcd',
    'enem_fies_prouni_universidade_concursos_federais'
  ],
  migrantes_refugiados_apatridas: [
    'imigracao_refugio_apatridia_internacional',
    'protecao_vitimas_trafico_pessoas',
    'resgate_trabalho_escravo_contemporaneo'
  ],
  politicas_etnorraciais: [
    'combate_racismo_intolerancia_patrimonio',
    'enem_fies_prouni_universidade_concursos_federais',
    'direitos_comunidades_tradicionais_quilombolas',
    'desastres_barragens_racismo_ambiental'
  ],
  lgbtqia: [
    'retificacao_nome_genero_documentos_rua',
    'combate_racismo_intolerancia_patrimonio',
    'medida_protetiva_maria_da_penha',
    'divorcio_uniao_estavel',
    'enem_fies_prouni_universidade_concursos_federais'
  ],
  moradia_terra: [
    'despejo_usucapiao_moradia_incra',
    'bolsa_familia_auxilios_fgts_caixa',
    'desastres_barragens_racismo_ambiental',
    'licenciamento_obras_impacto_ambiental',
    'direitos_comunidades_tradicionais_quilombolas',
    'poluicao_sonora_arborizacao_esgoto_urbano'
  ],
  acusado_preso_familia: [
    'defesa_criminal_prisao_tortura',
    'auxilio_doenca_aposentadoria_seguro_defeso_inss',
    'direitos_povos_indigenas_territorio'
  ],
  situacao_rua: [
    'retificacao_nome_genero_documentos_rua',
    'seguranca_alimentar_desastres_calamidades',
    'bolsa_familia_auxilios_fgts_caixa',
    'bpc_loas_idoso_pcd',
    'despejo_usucapiao_moradia_incra',
    'defesa_criminal_prisao_tortura',
    'combate_racismo_intolerancia_patrimonio',
    'cpf_receita_federal_militar_eleitoral',
    'imigracao_refugio_apatridia_internacional'
  ],
  militares_eleitoral_cpf: [
    'cpf_receita_federal_militar_eleitoral',
    'defesa_criminal_prisao_tortura',
    'enem_fies_prouni_universidade_concursos_federais',
    'retificacao_nome_genero_documentos_rua'
  ],
  crianca_adolescente: [
    'vaga_creche_escola_apoio_escolar',
    'pensao_alimenticia',
    'guarda_regulamentacao_visitas',
    'investigacao_paternidade',
    'enem_fies_prouni_universidade_concursos_federais',
    'medicamentos_cirurgia_uti_sus',
    'cancelamento_plano_saude_pcd_idoso',
    'bpc_loas_idoso_pcd',
    'protecao_vitimas_trafico_pessoas'
  ],
  consumidor_endividado: [
    'consumidor_agua_luz_superendividamento',
    'cancelamento_plano_saude_pcd_idoso'
  ]
};

/**
 * Esclarecimentos Jurídicos Essenciais e Proteção às Vítimas
 * (Base Constitucional, Processual e de Direitos Humanos)
 */
export const DIREITOS_VITIMA_E_LEIS = {
  titulo: '⚖️ Direitos da Vítima e Esclarecimentos Legais Importantes',
  subtitulo:
    'Informações jurídicas fundamentais para evitar revitimização, não perder prazos e preservar provas válidas na Justiça:',
  itens: [
    {
      icone: '🛡️',
      titulo: 'Proteção contra Revitimização e Direito ao Sigilo',
      texto:
        'A vítima tem direito a ser ouvida com respeito e dignidade, sem julgamentos morais e sem precisar repetir relatos traumáticos desnecessariamente. É possível requerer segredo de justiça e sigilo de endereço nos autos.',
      leis: 'Lei nº 14.245/2021 (Lei Mariana Ferrer) • Lei nº 13.431/2017 (Escuta Protegida) • CPC art. 189'
    },
    {
      icone: '🏥',
      titulo: 'Atendimento de Saúde Imediato (Sem Exigir B.O.) e Provas',
      texto:
        'Vítimas de violência física ou sexual têm direito a atendimento médico, psicológico e profilaxia imediatos e obrigatórios no SUS sem precisar apresentar Boletim de Ocorrência antes. Não apague mensagens: salve prints mostrando número/perfil, data e hora.',
      leis: 'Lei nº 12.845/2013 (Lei do Minuto Seguinte) • CPP art. 158-A (Cadeia de Custódia)'
    },
    {
      icone: '⏳',
      titulo: 'Atenção aos Prazos Legais (Decadência e Imprescritibilidade)',
      texto:
        'Em crimes de ação penal privada ou condicionada à representação (como ameaça, injúria, calúnia e difamação), o prazo legal é de 6 meses a contar de quando a vítima soube quem é o autor. Já o racismo e a injúria racial nunca prescrevem (imprescritíveis).',
      leis: 'CPP art. 38 • CF/88 art. 5º, XLII • Lei nº 14.532/2023'
    },
    {
      icone: '🏛️',
      titulo: 'Gratuidade Garantida e Dispensa de Limite de Renda',
      texto:
        'A declaração de insuficiência de recursos da pessoa física presume-se verdadeira. Em casos de violência doméstica, defesa criminal, crianças/adolescentes ou curadoria especial, a assistência da Defensoria independe de faixa de renda. Recusas sem justificativa podem ser levadas à Ouvidoria Externa.',
      leis: 'CF/88 art. 5º, LXXIV e art. 134 • LC nº 80/1994 • CPC art. 99, §3º'
    }
  ]
};

/**
 * Critérios Econômicos de Renda na Lei (CF/88, LC 80/1994, Resolução CSDPU 240/2025 e DPEs Estaduais)
 */
export const CRITERIOS_RENDA_DEFENSORIAS = {
  titulo: '💰 Limite de Renda Familiar na Lei: DPU vs. Defensorias Estaduais (Diferenças por Estado)',
  resumoLei:
    'A Constituição Federal (art. 5º, LXXIV e art. 134) e a Lei Complementar nº 80/1994 NÃO fixam um valor único nacional em reais. Cada Defensoria tem autonomia para definir seu teto de presunção de hipossuficiência — e, pela jurisprudência do STJ, esse teto nunca é barreira absoluta quando há gastos extraordinários com saúde, dependentes ou endividamento.',
  itens: [
    {
      icone: '🇧🇷',
      titulo: 'DPU — Defensoria Pública da União (Justiça Federal)',
      texto:
        'Pela Resolução CSDPU nº 240/2025, o teto geral de renda familiar bruta é de até 2 salários mínimos nacionais (ou renda per capita de até ½ salário mínimo). Beneficiários do Bolsa Família, BPC/LOAS e idosos com benefício único de até 1 SM têm presunção automática.',
      regra: 'Vale igualmente em todo o Brasil para causas federais (INSS, Caixa, SUS Federal, PF, INCRA).'
    },
    {
      icone: '🏛️',
      titulo: 'DPEs / DPDF — Defensorias Estaduais (Diferenças entre Estados)',
      texto:
        'A média estadual é de até 3 salários mínimos de renda familiar (ex.: DPE-SP, DPE-MG, DPE-RS, DPE-PR, DPDF), mas há diferenças relevantes: em SP pode chegar a 4 SM (famílias numerosas ou doença grave); no RS há dedução de 25% a 50% do SM por dependente (Res. CSDP 07/2018); no RJ o teto chega a 5 salários mínimos de renda líquida familiar (Delib. CSDP 124/2017).',
      regra: 'Dentro do mesmo Estado, o teto da DPE vale igual para todos os municípios.'
    },
    {
      icone: '🏘️',
      titulo: 'Diferença entre Municípios (Interior sem sede da DPE)',
      texto:
        'A regra da DPE é estadual, não municipal. Porém, em comarcas pequenas sem prédio da DPE, quando o atendimento é feito por Convênio OAB / Advocacia Dativa, o convênio local pode aplicar critérios próprios de triagem socioeconômica.',
      regra: 'Verifique sempre no site da DPE do seu Estado ou pelo Disque 129.'
    },
    {
      icone: '⚖️',
      titulo: 'Casos que NÃO exigem limite de renda (Exceções Legais)',
      texto:
        'O limite de renda é dispensado (ou flexibilizado) em: medidas protetivas de violência doméstica (Lei Maria da Penha), defesa criminal de acusado sem advogado, proteção de crianças/adolescentes em risco, curadoria especial e situações de calamidade pública ou altos gastos comprovados com medicamentos/tratamentos.',
      regra: 'CPC art. 99, §3º • Lei nº 11.340/2006 (arts. 27-28) • LC nº 80/1994'
    }
  ]
};

/**
 * Fundamentação Legal, Prazo-Limite Aplicável e Alerta Prático para cada Tipo de Ação
 */
export const BASE_LEGAL_POR_PROCESSO = {
  denuncia_desmatamento_garimpo_queimadas: {
    leis: 'CF/88 art. 225 • Lei de Crimes Ambientais (Lei nº 9.605/1998) • Código Florestal (Lei nº 12.651/2012) • Lei do SNUC (Lei nº 9.985/2000) • Tema 999 do STF',
    prazoLimite:
      'A ação civil de reparação de dano ambiental é IMPRESCRITÍVEL (Tema 999 do STF — nunca caduca!). Para conter desmatamento, fogo ou garimpo em andamento, denuncie imediatamente ao IBAMA (0800 061 8080), Fala.BR, OGES/DPU e MPF/MPE.',
    esclarecimento:
      'A responsabilidade civil ambiental é objetiva e propter rem (independe de culpa). Denúncias ambientais podem ser feitas de forma anônima no Fala.BR/IBAMA e sem qualquer limite de renda no Ministério Público.'
  },
  poluicao_agua_ar_agrotoxicos_residuos: {
    leis: 'CF/88 art. 225 • Política Nacional do Meio Ambiente (Lei nº 6.938/1981) • Lei das Águas (Lei nº 9.433/1997) • Lei nº 12.305/2010 (PNRS) • Tema 999 do STF',
    prazoLimite:
      'A obrigação de reparar danos ambientais é IMPRESCRITÍVEL (Tema 999 do STF). Para pedidos individuais de indenização por intoxicação ou danos materiais pessoais, o prazo prescricional é de 3 a 5 anos.',
    esclarecimento:
      'Poluir rios, lençóis freáticos ou o ar em níveis que causem dano à saúde humana ou mortandade de animais é crime ambiental (Lei 9.605/1998, art. 54). Acione o Órgão Ambiental Estadual (OEMA), o IBAMA, a ANA e o Ministério Público.'
  },
  maus_tratos_animais_trafico_fauna: {
    leis: 'CF/88 art. 225, §1º, VII • Lei de Crimes Ambientais (Lei nº 9.605/1998, arts. 29 e 32) • Lei Sansão (Lei nº 14.064/2020)',
    prazoLimite:
      'URGENTE: em flagrante, ligue 190 (PM) ou 197 (Polícia Civil). A Lei Sansão (Lei nº 14.064/2020) elevou a pena de maus-tratos a cães e gatos para 2 a 5 anos de reclusão, com prescrição penal de 12 anos (CP art. 109).',
    esclarecimento:
      'Maus-tratos, abandono e tráfico de fauna silvestre são crimes de ação penal pública incondicionada: qualquer pessoa pode denunciar e a autoridade tem o dever legal de apurar.'
  },
  licenciamento_obras_impacto_ambiental: {
    leis: 'CF/88 art. 225, §1º, IV • LC nº 140/2011 • Resoluções CONAMA nº 01/1986 e 237/1997 • Lei da Mata Atlântica (Lei nº 11.428/2006) • Convenção nº 169 OIT',
    prazoLimite:
      'URGENTE: denuncie ANTES da conclusão do desmatamento ou obra para permitir embargo liminar. A reparação do dano ambiental é IMPRESCRITÍVEL (Tema 999 do STF).',
    esclarecimento:
      'Obras potencialmente causadoras de significativa degradação exigem Estudo Prévio de Impacto Ambiental (EIA/RIMA) e publicidade. Pela LC nº 140/2011, obras locais/estaduais são fiscalizadas pela OEMA Estadual e obras federais/em áreas da União pelo IBAMA.'
  },
  desastres_barragens_racismo_ambiental: {
    leis: 'Lei nº 14.755/2023 (Política Nacional de Direitos das Populações Atingidas por Barragens - PNAB) • Lei nº 12.334/2010 (alterada pela Lei nº 14.066/2020) • Tema 999 STF',
    prazoLimite:
      'A reparação ambiental coletiva é IMPRESCRITÍVEL (Tema 999 STF). Pedidos individuais de indenização civil têm prazo geral de 3 anos (CC art. 206, §3º, V) a contar da ciência inequívoca do dano — procure os Núcleos de Desastres da DPE/DPU o quanto antes.',
    esclarecimento:
      'A Lei nº 14.755/2023 assegura às populações atingidas por barragens o direito à Assessoria Técnica Independente (ATI) paga pelo empreendedor, auxílio emergencial, reassentamento coletivo e reparação integral.'
  },
  poluicao_sonora_arborizacao_esgoto_urbano: {
    leis: 'CF/88 art. 225 • Lei nº 9.605/1998 (art. 54) • Marco do Saneamento (Lei nº 11.445/2007) • PNRS (Lei nº 12.305/2010) • NBR 10.151 (Ruído)',
    prazoLimite:
      'Enquanto persistir a poluição, esgoto ou ruído contínuo, a violação se renova diariamente (dano continuado) e pode ser objeto de liminar imediata contra o poluidor ou Município.',
    esclarecimento:
      'Saneamento básico e equilíbrio ambiental urbano são direitos fundamentais. Guarde os protocolos de reclamação na Prefeitura/concessionária para embasar a atuação do MPE e do Núcleo de Tutela Coletiva da DPE.'
  },
  pensao_alimenticia: {
    leis: 'CF/88 art. 227 • Código Civil arts. 1.694 a 1.710 • Lei nº 5.478/1968 (Lei de Alimentos) • Lei nº 11.804/2008 (Alimentos Gravídicos) • CPC art. 528',
    prazoLimite:
      'Parcelas vencidas prescrevem em 2 anos (CC art. 206, §2º), mas NÃO corre prescrição contra filhos menores de 16 anos (CC art. 198, I). Para cobrança pelo rito da prisão civil, entram as últimas 3 parcelas vencidas antes do pedido (CPC art. 528, §7º).',
    esclarecimento:
      'Os alimentos provisórios podem ser fixados já no início do processo (liminar). O atraso injustificado autoriza penhora de contas/bens ou prisão civil (1 a 3 meses).'
  },
  divorcio_uniao_estavel: {
    leis: 'CF/88 art. 226, §3º e §6º (EC 66/2010) • Código Civil arts. 1.571 e 1.723 • CPC arts. 693 a 699',
    prazoLimite:
      'O pedido de divórcio ou dissolução de união estável NÃO tem prazo-limite (pode ser pedido a qualquer tempo). Se você recebeu citação de processo movido pelo ex-cônjuge, o prazo para contestação é de 15 dias úteis (CPC art. 335).',
    esclarecimento:
      'O divórcio é um direito potestativo: não depende da concordância do outro cônjuge e pode ser decretado liminarmente. Em casos de violência doméstica, a vítima tem direito de não participar de audiência frente a frente com o agressor.'
  },
  guarda_regulamentacao_visitas: {
    leis: 'CF/88 art. 227 • Código Civil arts. 1.583 e 1.584 (alterado pela Lei nº 14.713/2023) • ECA (Lei nº 8.069/1990)',
    prazoLimite:
      'Pode ser pedido ou revisado a qualquer tempo enquanto o filho for menor de 18 anos. Se houver intimação judicial de pedido de guarda feito pela outra parte, procure a Defensoria imediatamente (prazo de defesa: 15 dias úteis, CPC art. 335).',
    esclarecimento:
      'A Lei nº 14.713/2023 impede a guarda compartilhada quando houver elementos que evidenciem probabilidade de risco de violência doméstica ou familiar, priorizando o melhor interesse e a segurança da criança.'
  },
  investigacao_paternidade: {
    leis: 'CF/88 art. 227, §6º • Lei nº 8.560/1992 • Súmula 301 do STJ',
    prazoLimite:
      'O direito ao reconhecimento de filiação/paternidade é IMPRESCRITÍVEL (não tem prazo-limite, pode ser pedido em qualquer idade). Já eventual pedido de herança (petição de herança) prescreve em 10 anos após a abertura da sucessão/reconhecimento (CC art. 205).',
    esclarecimento:
      'Pela Súmula 301 do STJ, a recusa injustificada do suposto pai em fazer o exame de DNA gera presunção relativa de paternidade.'
  },
  inventario_alvara_falecimento: {
    leis: 'Código Civil arts. 1.784 e ss. • CPC arts. 610 a 673 • Lei nº 6.858/1980 (Alvará para valores de FGTS/PIS/contas)',
    prazoLimite:
      'Prazo legal de 2 meses (60 dias) a contar da data do falecimento para abrir o inventário (CPC art. 611) e evitar multa estadual sobre o imposto ITCMD. Mesmo após esse prazo, o inventário continua possível.',
    esclarecimento:
      'Para liberar pequenos valores (como FGTS, PIS/PASEP ou saldo bancário) quando não há bens imóveis a partilhar, a Lei nº 6.858/1980 permite o pedido rápido de Alvará Judicial, muito mais ágil que um inventário completo.'
  },
  medida_protetiva_maria_da_penha: {
    leis: 'Lei nº 11.340/2006 (Lei Maria da Penha, arts. 19 a 28) • Lei nº 14.550/2023 • Lei nº 14.192/2021 (Violência Política de Gênero) • Lei nº 14.245/2021',
    prazoLimite:
      'URGENTE: o juiz deve decidir o pedido de medida protetiva em até 48 horas (art. 18, I, Lei 11.340/2006). Atenção: crimes contra a honra ou ameaça têm prazo decadencial de 6 meses para representação/queixa (CPP art. 38); lesão corporal em violência doméstica é ação pública incondicionada (Súmula 542 STJ).',
    esclarecimento:
      'Pela Lei nº 14.550/2023, as medidas protetivas devem ser concedidas imediatamente com base no depoimento da vítima, independentemente de Boletim de Ocorrência, inquérito policial ou faixa de renda. O descumprimento pelo agressor é crime (art. 24-A).'
  },
  medicamentos_cirurgia_uti_sus: {
    leis: 'CF/88 arts. 6º e 196 • Lei nº 8.080/1990 (Lei do SUS) • Temas 6 e 1.234 do STF • Tema 106 do STJ',
    prazoLimite:
      'URGENTE (sem prescrição enquanto durar a necessidade clínica): peça liminar imediata. Em casos de risco de vida ou UTI, a Defensoria atua inclusive no plantão 24h de fins de semana e feriados. Receitas e laudos médicos devem ter menos de 90 a 180 dias.',
    esclarecimento:
      'Para aumentar a chance de liminar rápida, peça ao médico que especifique no laudo o CID, a imprescindibilidade do medicamento/tratamento e por que as alternativas padrão do SUS não servem ou já falharam no seu caso.'
  },
  cancelamento_plano_saude_pcd_idoso: {
    leis: 'Lei nº 9.656/1998 (Planos de Saúde) • CDC (Lei nº 8.078/1990) • Tema 1.082 do STJ • Estatuto da PcD (Lei nº 13.146/2015)',
    prazoLimite:
      'URGENTE: procure a Defensoria assim que receber o aviso prévio de cancelamento (geralmente 30 a 60 dias antes do corte) para pedir liminar antes da interrupção. Pedidos de reembolso ou indenização por dano moral/material prescrevem em 3 a 5 anos (CC art. 206 / CDC art. 27).',
    esclarecimento:
      'Pelo Tema 1.082 do STJ, mesmo em planos coletivos, a operadora não pode interromper o tratamento de usuário internado ou em tratamento médico contínuo essencial à sobrevivência ou incolumidade física (como autismo/TEA e doenças graves).'
  },
  bpc_loas_idoso_pcd: {
    leis: 'CF/88 art. 203, V • Lei nº 8.742/1993 (LOAS, art. 20) • Lei nº 13.146/2015 (Estatuto da PcD) • STF RE 567.985',
    prazoLimite:
      'Após negativa do INSS, você tem 30 dias para recurso administrativo (ou pode ir direto à DPU para ação judicial). Parcelas atrasadas só podem ser cobradas até 5 anos para trás (prescrição quinquenal, Súmula 85 STJ). O CadÚnico deve estar atualizado há menos de 24 meses.',
    esclarecimento:
      'Mesmo se o INSS negou alegando renda acima de 1/4 do salário mínimo por pessoa, a Justiça Federal (STF RE 567.985) permite flexibilizar esse critério e descontar gastos mensais comprovados com remédios, fraldas, alimentação especial e aluguel.'
  },
  auxilio_doenca_aposentadoria_seguro_defeso_inss: {
    leis: 'CF/88 art. 201 • Lei nº 8.213/1991 (Planos de Benefícios da Previdência) • Lei nº 10.779/2003 (Seguro-Defeso)',
    prazoLimite:
      'Atrasados prescrevem em 5 anos (Lei 8.213/1991, art. 103, parágrafo único). Para revisar benefício já concedido, há prazo decadencial de 10 anos (art. 103). Na pensão por morte, peça em até 90 dias do óbito (ou 180 dias para filhos menores de 16 anos) para receber desde a data do falecimento (art. 74).',
    esclarecimento:
      'Guarde sempre o protocolo e o Comunicado de Decisão do Meu INSS: a data do requerimento administrativo (DER) garante que você receba todos os valores atrasados desde o dia em que pediu ao INSS.'
  },
  bolsa_familia_auxilios_fgts_caixa: {
    leis: 'Lei nº 14.601/2023 (Programa Bolsa Família) • Lei nº 8.036/1990 (FGTS) • Lei nº 14.620/2023 (Minha Casa, Minha Vida)',
    prazoLimite:
      'Ações contra a União/Caixa sobre benefícios e fraudes bancárias têm prazo prescricional de 5 anos (Decreto 20.910/1932 e CDC art. 27). Em caso de bloqueio do Bolsa Família, atualize o CadÚnico no CRAS dentro do prazo indicado no aviso do aplicativo para não perder o benefício.',
    esclarecimento:
      'Em fraudes no Caixa Tem ou saques indevidos de FGTS, registre Boletim de Ocorrência e contestação na Caixa; pela Súmula 479 do STJ, instituições financeiras respondem objetivamente por fraudes internas.'
  },
  resgate_trabalho_escravo_contemporaneo: {
    leis: 'Código Penal art. 149 • Convenções 29 e 105 da OIT • Lei nº 10.608/2002 (Seguro-Desemprego do Trabalhador Resgatado)',
    prazoLimite:
      'Seguro-Desemprego do Trabalhador Resgatado deve ser requerido entre o 7º e o 90º dia após a data do resgate (Resolução CODEFAT). Verbas trabalhistas têm prazo de 2 anos após o fim do vínculo (CF/88 art. 7º, XXIX), cobrando os últimos 5 anos.',
    esclarecimento:
      'O trabalhador resgatado tem direito a 3 parcelas de Seguro-Desemprego especial (mesmo sem carteira assinada), regularização de documentos, verbas trabalhistas e proteção contra represálias.'
  },
  protecao_vitimas_trafico_pessoas: {
    leis: 'Lei nº 13.344/2016 (Prevenção e Repressão ao Tráfico de Pessoas) • Código Penal art. 149-A • Protocolo de Palermo (Decreto nº 5.017/2004)',
    prazoLimite:
      'URGENTE (atendimento imediato e sigiloso). O crime de tráfico de pessoas (CP art. 149-A) é de ação penal pública incondicionada, com prescrição penal longa (12 anos, CP art. 109). A proteção e assistência podem ser acionadas imediatamente a qualquer hora.',
    esclarecimento:
      'A vítima de tráfico de pessoas tem direito a acolhimento sigiloso, não criminalização por atos cometidos sob coação, assistência jurídica e de saúde gratuitas e residência humanitária no Brasil (se estrangeira).'
  },
  direitos_catadores_materiais_reciclaveis: {
    leis: 'Lei nº 12.305/2010 (Política Nacional de Resíduos Sólidos - PNRS) • Decreto nº 11.414/2023 (Programa Diogo de Sant’Ana)',
    prazoLimite:
      'Em caso de licitação municipal de coleta seletiva que exclua cooperativas ou ordem de fechamento de lixão sem plano de transição, procure a Defensoria ANTES da data do certame ou encerramento para impugnação e tutela coletiva.',
    esclarecimento:
      'A Lei nº 12.305/2010 assegura prioridade de contratação e inclusão socioprodutiva de cooperativas e associações de catadores nos sistemas municipais de coleta seletiva e logística reversa.'
  },
  seguranca_alimentar_desastres_calamidades: {
    leis: 'CF/88 art. 6º (Direito à Alimentação) • Lei nº 11.346/2006 (LOSAN) • Lei nº 12.608/2012 (Proteção e Defesa Civil)',
    prazoLimite:
      'URGENTE: auxílios federais/estaduais de calamidade (como Auxílio Reconstrução e saque calamidade do FGTS) possuem janelas específicas de cadastramento (geralmente até 90 dias após o reconhecimento federal da calamidade).',
    esclarecimento:
      'Em situações de enchente, seca severa ou calamidade pública reconhecida, as vítimas têm direito à emissão gratuita de 2ª via de documentos perdidos, abrigo digno, cestas básicas e auxílios emergenciais.'
  },
  direitos_povos_indigenas_territorio: {
    leis: 'CF/88 arts. 231 e 232 • Convenção nº 169 da OIT (Consulta Livre, Prévia e Informada) • Resolução CNJ nº 287/2019',
    prazoLimite:
      'Os direitos originários sobre as terras indígenas são IMPRESCRITÍVEIS e inalienáveis (CF/88 art. 231, §4º). Em casos de invasão ou garimpo ilegal, acione imediatamente a DPU e o OGES para medidas urgentes de desintrusão.',
    esclarecimento:
      'Povos indígenas têm direito à proteção de suas terras contra garimpo e invasões, à Consulta Livre, Prévia e Informada antes de obras/projetos que os afetem e a intérprete na língua materna em processos judiciais.'
  },
  direitos_comunidades_tradicionais_quilombolas: {
    leis: 'ADCT art. 68 (CF/88) • Decreto nº 4.887/2003 • Decreto nº 6.040/2007 • Convenção nº 169 da OIT • Portaria DIRBEN/INSS nº 1.209/2024',
    prazoLimite:
      'O direito à titulação territorial quilombola (ADCT art. 68) não prescreve. Caso a comunidade receba notificação de reintegração de posse ou contestação no INCRA, procure a DPU imediatamente (prazos judiciais costumam ser de 5 a 15 dias úteis).',
    esclarecimento:
      'A autodefinição da comunidade é critério central (Convenção 169 da OIT). Pela Portaria INSS nº 1.209/2024, quilombolas possuem campos específicos para comprovação de atividade rural nos requerimentos previdenciários.'
  },
  imigracao_refugio_apatridia_internacional: {
    leis: 'Lei nº 13.445/2017 (Lei de Migração) • Lei nº 9.474/1997 (Estatuto dos Refugiados) • Princípio do Non-Refoulement',
    prazoLimite:
      'ATENÇÃO A PRAZOS CURTOS: após notificação de deportação/irregularidade pela Polícia Federal, o prazo legal para regularização é de 60 dias (Lei 13.445/2017, art. 50). Em caso de indeferimento de refúgio pelo CONARE, o recurso ao Ministério da Justiça tem prazo de 15 dias (Lei 9.474/1997, art. 29).',
    esclarecimento:
      'A Lei de Migração garante acesso igualitário ao SUS, educação pública e Justiça gratuita independentemente de visto ou situação documental, e proíbe a devolução de refugiados a países onde corram risco de vida ou perseguição.'
  },
  vaga_creche_escola_apoio_escolar: {
    leis: 'CF/88 arts. 205 e 208, IV • ECA (Lei nº 8.069/1990, art. 54) • Lei nº 12.764/2012 (Lei Berenice Piana - TEA) • Tema 548 do STF',
    prazoLimite:
      'Não há prescrição enquanto a criança estiver na faixa etária escolar, mas recomenda-se procurar a Defensoria assim que obtiver o protocolo de fila de espera ou a negativa escrita da secretaria/escola para garantir a vaga no semestre letivo.',
    esclarecimento:
      'Pelo Tema 548 do STF, o dever do Estado de assegurar vaga em creche e pré-escola (0 a 5 anos) tem aplicabilidade direta e imediata, podendo ser exigido judicialmente em caráter de urgência.'
  },
  enem_fies_prouni_universidade_concursos_federais: {
    leis: 'Lei nº 12.711/2012 (Lei de Cotas, atualizada pela Lei nº 14.723/2023) • Lei nº 12.990/2014 • Lei nº 10.260/2001 (FIES)',
    prazoLimite:
      'PRAZOS MUITO CURTOS: recursos administrativos contra bancas de heteroidentificação ou negativas de matrícula costumam ter prazo de 2 a 5 dias no edital! Para Mandado de Segurança na Justiça Federal, o prazo decadencial é de 120 dias da ciência do ato (Lei nº 12.016/2009, art. 23).',
    esclarecimento:
      'Em eliminações em bancas de heteroidentificação ou negativas de matrícula/cota, procure a DPU imediatamente levando o edital e o print da decisão.'
  },
  despejo_usucapiao_moradia_incra: {
    leis: 'CF/88 art. 6º (Direito à Moradia) • ADPF 828/STF (Comissões de Soluções Fundiárias) • Lei nº 8.245/1991 • Lei nº 13.465/2017 (REURB)',
    prazoLimite:
      'URGENTE: ao receber citação ou mandado de despejo/reintegração de posse, o prazo de defesa é de 15 dias úteis (CPC art. 335) — e o despejo liminar pode ocorrer em 15 dias (Lei 8.245/91, art. 59). Para usucapião urbana constitucional, exige-se 5 anos de posse mansa e pacífica (CF/88 art. 183).',
    esclarecimento:
      'Pela ADPF 828 do STF, despejos coletivos exigem mediação prévia em Comissão de Soluções Fundiárias e medidas de proteção às famílias vulneráveis. Procure a Defensoria no mesmo dia em que receber qualquer carta ou oficial de justiça.'
  },
  defesa_criminal_prisao_tortura: {
    leis: 'CF/88 art. 5º, LXII a LXVI • Lei de Execução Penal (Lei nº 7.210/1984) • CPP art. 310 (Audiência de Custódia) • Lei nº 9.455/1997 (Crime de Tortura)',
    prazoLimite:
      'PRAZOS CRÍTICOS: Audiência de Custódia em até 24 horas da prisão em flagrante (CPP art. 310); Resposta à Acusação em 10 dias corridos após citação (CPP art. 396); Apelação criminal em 5 dias (CPP art. 593). A Defensoria tem prazo em dobro, mas deve ser procurada imediatamente!',
    esclarecimento:
      'Toda pessoa presa em flagrante tem direito à Audiência de Custódia em até 24 horas para o juiz verificar a legalidade da prisão e investigar sinais de tortura ou maus-tratos (Protocolo de Istambul), com assistência obrigatória de Defensor.'
  },
  combate_racismo_intolerancia_patrimonio: {
    leis: 'CF/88 art. 5º, XLII • Lei nº 7.716/1989 (atualizada pela Lei nº 14.532/2023) • Estatuto da Igualdade Racial (Lei nº 12.288/2010)',
    prazoLimite:
      'Na esfera criminal, racismo e injúria racial são IMPRESCRITÍVEIS (nunca caducam — CF/88 art. 5º, XLII e Lei 14.532/2023). Na esfera cível (ação de indenização por danos morais), o prazo prescricional é de 3 anos (CC art. 206, §3º, V) ou 5 anos contra órgãos públicos/fornecedores.',
    esclarecimento:
      'Com a Lei nº 14.532/2023, a injúria racial foi equiparada ao crime de racismo: é inafiançável, imprescritível e de ação penal pública incondicionada. A liberdade religiosa de terreiros é protegida penalmente.'
  },
  retificacao_nome_genero_documentos_rua: {
    leis: 'Provimento CNJ nº 149/2023 (Código Nacional de Normas) • STF ADI 4.275 • Lei nº 14.826/2024 • Decreto nº 7.053/2009 (População de Rua)',
    prazoLimite:
      'Não há prazo-limite (direito da personalidade permanente). Para pessoas trans/travestis maiores de 18 anos, o pedido é feito diretamente no cartório de registro civil com isenção de taxas para hipossuficientes.',
    esclarecimento:
      'Pela ADI 4.275 do STF, pessoas trans e travestis têm direito à retificação de prenome e gênero diretamente em cartório, por autodeclaração, sem exigir cirurgia, laudo médico ou processo judicial.'
  },
  cpf_receita_federal_militar_eleitoral: {
    leis: 'CF/88 art. 134 • Lei Complementar nº 80/1994, art. 14 • Código de Processo Penal Militar • Código Eleitoral',
    prazoLimite:
      'ATENÇÃO: intimações fiscais da Receita Federal costumam ter prazo de 30 dias para impugnação; recursos eleitorais têm prazos curtíssimos (em regra, 3 dias — Código Eleitoral art. 258); em processos militares, procure a DPU imediatamente ao ser citado.',
    esclarecimento:
      'A regularização do CPF é indispensável para cidadania e benefícios sociais. Em processos disciplinares ou criminais militares e eleitorais, o acusado tem direito constitucional à ampla defesa técnica gratuita pela DPU.'
  },
  consumidor_agua_luz_superendividamento: {
    leis: 'CDC (Lei nº 8.078/1990) • Lei nº 14.181/2021 (Lei do Superendividamento) • Decreto nº 11.567/2023 (Mínimo Existencial)',
    prazoLimite:
      'Reclamação de vício aparente: 30 dias (serviços/produtos não duráveis) ou 90 dias (duráveis — CDC art. 26). Indenização por danos/fraude bancária ou corte indevido: 5 anos (CDC art. 27). Repactuação por superendividamento pode ser pedida a qualquer tempo.',
    esclarecimento:
      'A Lei do Superendividamento protege o mínimo existencial da família, permitindo renegociar todas as dívidas de consumo em bloco com plano de pagamento de até 5 anos sem comprometer alimentação, moradia e saúde.'
  }
};

/**
 * Guia Prático: E o que fazer caso haja falha de atendimento na Defensoria Pública?
 */
export const GUIA_FALHA_ATENDIMENTO_DEFENSORIA = {
  titulo: '🛡️ E o que fazer caso haja falha de atendimento na Defensoria?',
  subtitulo:
    'Se houver recusa indevida, erro de triagem, demora abusiva, perda de prazo ou mau atendimento na Defensoria Pública (DPE/DPDF ou DPU), siga esta ordem prática:',
  passos: [
    {
      icone: '📢',
      titulo: '1. Ouvidoria-Geral da própria Defensoria (Ouvidoria Externa / Fala.BR)',
      texto:
        'Nas Defensorias Estaduais (LC nº 80/1994, art. 105-B), a Ouvidoria-Geral é Externa (chefiada por representante da sociedade civil, independente da carreira), criada para receber reclamações e cobrar providências imediatas. Na DPU (Federal), registre na Ouvidoria-Geral da DPU ou via Fala.BR (falabr.cgu.gov.br). Peça sempre o número de protocolo e exija a negativa por escrito e fundamentada.',
      lei: 'LC nº 80/1994, art. 105-B • Fala.BR (falabr.cgu.gov.br)'
    },
    {
      icone: '⚖️',
      titulo: '2. Corregedoria-Geral da Defensoria Pública',
      texto:
        'É o órgão disciplinar interno que apura condutas irregulares de defensores e servidores. Acione em casos de erro funcional grave, omissão, perda de prazo processual, negligência ou tratamento desrespeitoso.',
      lei: 'LC nº 80/1994, art. 105'
    },
    {
      icone: '📄',
      titulo: '3. Defensor Público-Geral / Conselho Superior (Recurso contra recusa)',
      texto:
        'Se o atendimento foi negado por suposto excesso de renda ou erro na análise de competência, você tem direito de apresentar recurso administrativo pedindo a revisão da recusa (com a negativa por escrito).',
      lei: 'CF/88 art. 5º, XXXIV e LXXIV • LC nº 80/1994'
    },
    {
      icone: '🏛️',
      titulo: '4. Ministério Público (MPE ou MPF — Disque 127)',
      texto:
        'Quando a falha é estrutural/coletiva (omissão continuada na comarca, recusa a grupos vulneráveis como mulheres em risco, crianças, idosos, PcDs ou urgências de saúde), o Ministério Público pode intervir como fiscal da ordem jurídica.',
      lei: 'CF/88 art. 127 • Disque 127'
    },
    {
      icone: '⏳',
      titulo: '5. Como não perder prazo urgente enquanto reclama',
      texto:
        'Informe diretamente ao juiz da comarca (no balcão do fórum ou petição simples) que não conseguiu atendimento na Defensoria e peça nomeação de advogado dativo gratuito (convênio OAB/Estado). Outras alternativas gratuitas imediatas: Núcleos de Prática Jurídica (NPJs) de faculdades de Direito ou Jus Postulandi / Atermação no Juizado Especial.',
      lei: 'CPC art. 72 e art. 98 • Convênios OAB / Advocacia Dativa'
    },
    {
      icone: '🛡️',
      titulo: '6. Se o erro causou prejuízo concreto (ex.: perda de prazo judicial)',
      texto:
        'Caso um erro comprovado da Defensoria (como perda de prazo que levou à derrota no processo) cause dano material ou moral, o ente público (Estado ou União) responde civilmente de forma objetiva, cabendo ação de indenização.',
      lei: 'CF/88 art. 37, §6º (Responsabilidade Civil Objetiva do Estado)'
    }
  ]
};

/**
 * Guia Educativo sobre Litigância de Má-Fé e Uso Responsável da Justiça
 * Base Legal: CPC (Lei nº 13.105/2015, arts. 5º, 77, 80, 81 e 98 § 4º),
 * Lei dos Juizados Especiais (Lei nº 9.099/1995, art. 55),
 * CLT (arts. 793-A a 793-D) e Código Penal (arts. 299, 339, 340 e 342).
 */
export const LITIGANCIA_MA_FE_INFO = {
  titulo: '⚠️ Litigância de Má-Fé: Uso Responsável do Acesso à Justiça',
  subtitulo:
    'O acesso gratuito à Justiça (Defensoria Pública, Juizados Especiais e Jus Postulandi) é um direito constitucional sério para proteger quem precisa — nunca para inventar fatos, perseguir pessoas ou fraudar documentos. Quem aciona a Justiça de má-fé responde civil e criminalmente.',
  baseLegalResumo:
    'CPC (Lei nº 13.105/2015, arts. 5º, 77, 80, 81 e 98 § 4º) • Lei nº 9.099/1995 (art. 55) • CLT (arts. 793-A a 793-D) • Código Penal (arts. 299, 339, 340 e 342)',
  hipotesesArt80: [
    'I — Deduzir pedido ou defesa contra texto expresso de lei ou fato incontroverso;',
    'II — Alterar a verdade dos fatos (mentir, fabricar provas ou omitir informações essenciais para enganar o juiz ou o Defensor);',
    'III — Usar do processo para conseguir objetivo ilegal ou prejudicar terceiros;',
    'IV — Opor resistência injustificada ao andamento do processo;',
    'V — Proceder de modo temerário (irresponsável/abusivo) em qualquer ato ou incidente do processo;',
    'VI — Provocar incidente manifestamente infundado;',
    'VII — Interpor recurso com intuito meramente protelatório (apenas para atrasar a decisão).'
  ],
  penalidades: [
    {
      icone: '💸',
      titulo: 'Multa de 1% a 10% + Indenização (Justiça Cível)',
      texto:
        'O juiz condenará o litigante de má-fé a pagar multa entre 1% e 10% do valor corrigido da causa, além de indenizar a parte contrária pelos prejuízos sofridos e arcar com honorários advocatícios e despesas. Se o valor da causa for irrisório ou inestimável, a multa pode chegar a até 10 salários-mínimos.',
      lei: 'CPC (Lei nº 13.105/2015), art. 81 e § 2º'
    },
    {
      icone: '🚫',
      titulo: 'A Justiça Gratuita NÃO Isenta da Multa!',
      texto:
        'Mesmo quem é atendido gratuitamente pela Defensoria Pública ou possui benefício da Justiça Gratuita continua obrigado a pagar as multas processuais impostas por litigância de má-fé. Além disso, nos Juizados Especiais, a má-fé faz perder a isenção de custas e honorários já em 1º grau.',
      lei: 'CPC, art. 98, § 4º • Lei nº 9.099/1995, art. 55'
    },
    {
      icone: '👷',
      titulo: 'Justiça do Trabalho (Partes e Testemunhas)',
      texto:
        'Na Justiça do Trabalho, aplicam-se as mesmas hipóteses de má-fé com multa de 1% a 10% do valor da causa e indenização. A multa também pode ser aplicada diretamente à testemunha que intencionalmente alterar a verdade dos fatos ou omitir fatos essenciais.',
      lei: 'CLT, arts. 793-A a 793-D (Lei nº 13.467/2017)'
    },
    {
      icone: '🚔',
      titulo: 'Crimes contra a Administração da Justiça e Falsidade',
      texto:
        'Fazer acusação falsa sabendo que a pessoa é inocente (Denunciação Caluniosa: reclusão de 2 a 8 anos e multa), comunicar crime que sabe não ter ocorrido (detenção de 1 a 6 meses ou multa), mentir como testemunha (reclusão de 2 a 4 anos) ou falsificar declaração de renda/pobreza (Falsidade Ideológica: reclusão de 1 a 5 anos) são crimes graves.',
      lei: 'Código Penal (DL nº 2.848/1940), arts. 299, 339, 340 e 342'
    }
  ],
  diferencaBoaFe:
    'Ter dúvida sobre um direito, perder uma ação judicial ou não conseguir reunir todas as provas NÃO é litigância de má-fé. A punição só existe quando há dolo (intenção deliberada de mentir, fraudar ou abusar da Justiça). Sempre conte a verdade completa ao Defensor Público ou ao Juiz.'
};

/**
 * Guia sobre Juizados Especiais (JEC, JEF e Fazenda Pública): O que são e quando é válido procurá-los
 */
export const JUIZADOS_ESPECIAIS_INFO = {
  titulo: '🏛️ Juizados Especiais (Pequenas Causas): O que são e quando é válido procurar?',
  subtitulo:
    'Os Juizados Especiais são órgãos da Justiça criados para resolver causas simples de forma mais rápida, informal e sem custas na 1ª instância. Ainda assim, lembre-se: sempre que disponível, a Defensoria Pública gratuita (Disque 129) deve ser a sua primeira escolha.',
  modalidades: [
    {
      icone: '⚖️',
      nome: 'Juizado Especial Cível Estadual (JEC)',
      lei: 'Lei nº 9.099/1995',
      quandoValido:
        'Causas cíveis simples de até 40 salários mínimos (até 20 SM sem advogado na 1ª instância; de 20 a 40 SM exige advogado ou Defensor Público). Exemplos: cobranças indevidas, negativação no SPC/Serasa, corte de água/luz, produto com defeito, atraso de voo, danos materiais/morais simples.'
    },
    {
      icone: '🇧🇷',
      nome: 'Juizado Especial Federal (JEF)',
      lei: 'Lei nº 10.259/2001',
      quandoValido:
        'Causas contra o INSS, União ou Caixa Econômica Federal até 60 salários mínimos. Exemplos: BPC/LOAS, aposentadoria, auxílio-doença, salário-maternidade, FGTS e benefícios federais negados (na 1ª instância permite atuar sem advogado, mas a DPU gratuita é fortemente recomendada).'
    },
    {
      icone: '🏙️',
      nome: 'Juizado Especial da Fazenda Pública (JEFP)',
      lei: 'Lei nº 12.153/2009',
      quandoValido:
        'Causas simples contra Municípios, Estados, autarquias e fundações públicas até 60 salários mínimos (ex.: restituição de taxas indevidas, pequenas cobranças e obrigações de fazer simples).'
    }
  ],
  quandoNaoCabe: [
    'Causas complexas que exigem perícia técnica elaborada (ex.: erro médico grave, perícia contábil ou ambiental complexa);',
    'Ações de Direito de Família (divórcio, guarda, pensão alimentícia, adoção, investigação de paternidade) e Sucessões (inventário/herança) — essas tramitam na Vara de Família (procure a Defensoria Pública Estadual);',
    'Causas acima do teto legal (acima de 40 SM no JEC ou acima de 60 SM no JEF/JEFP), salvo renúncia expressa ao valor excedente;',
    'Ações trabalhistas (tramitam na Justiça do Trabalho) e crimes graves (acima de 2 anos de pena máxima).'
  ],
  alertaRecursos:
    'Atenção: na 1ª instância do Juizado Especial não há cobrança de custas (salvo litigância de má-fé ou falta injustificada à audiência). Porém, se você perder e quiser recorrer à Turma Recursal (2º grau), a presença de advogado ou Defensor Público passa a ser OBRIGATÓRIA e pode haver cobrança de custas e honorários caso não tenha Justiça Gratuita.'
};

/**
 * Rede de Proteção Social e Acolhimento (Extrajudicial e Socioassistencial — SUAS / SPM)
 * Integrada aos perfis de Pessoas, Famílias e Grupos Sociais
 */
export const REDE_PROTECAO_SOCIAL_INFO = {
  titulo: '🤝 Rede de Proteção Social (CRAS, CREAS e Casa da Mulher Brasileira)',
  subtitulo:
    'Antes ou junto com a Defensoria Pública, você pode contar gratuitamente com a rede pública de assistência social e acolhimento (SUAS e Rede de Enfrentamento à Violência). Em situações de vulnerabilidade, fome ou violência, esses equipamentos oferecem proteção imediata sem precisar de processo judicial:',
  equipamentos: [
    {
      id: 'cras',
      icone: '🏠',
      sigla: 'CRAS',
      nome: 'CRAS — Centro de Referência de Assistência Social (Proteção Básica / SUAS)',
      oQueFaz:
        'Porta de entrada gratuita nos bairros para inscrição e atualização do Cadastro Único (CadÚnico), Bolsa Família, BPC/LOAS (idosos e PcDs), Tarifa Social de Energia/Água, Auxílio Gás, Benefícios Eventuais (cesta básica/auxílio-natalidade/calamidades) e acompanhamento familiar (PAIF).',
      quemAtende: 'Famílias em vulnerabilidade, baixa renda, idosos, PcDs, gestantes, catadores, indígenas, quilombolas e migrantes.',
      comoAcessar: 'Procure o CRAS do seu bairro ou ligue para a Prefeitura (156) / Disque Social (121).',
      url: 'https://aplicacoes.mds.gov.br/sagi/mops/',
      urlLabel: 'Localizar CRAS/CREAS no Mapa SUAS (MDS)'
    },
    {
      id: 'creas',
      icone: '🛡️',
      sigla: 'CREAS / Centro POP',
      nome: 'CREAS — Centro de Referência Especializado de Assistência Social (e Centro POP)',
      oQueFaz:
        'Acompanhamento psicossocial e orientação gratuita para pessoas e famílias que JÁ sofreram violação de direitos: violência doméstica, abuso ou exploração contra crianças e adolescentes, abandono/negligência contra idosos ou PcDs, trabalho infantil, trabalho escravo, tráfico de pessoas, racismo, LGBTfobia e população em situação de rua (via Centro POP).',
      quemAtende: 'Vítimas de violações de direitos, crianças/adolescentes em risco, pessoas em situação de rua e egressos/famílias.',
      comoAcessar: 'Procure o CREAS ou Centro POP da sua cidade, Disque 100 (Direitos Humanos) ou Disque 121.',
      url: 'https://aplicacoes.mds.gov.br/sagi/mops/',
      urlLabel: 'Localizar CREAS / Centro POP (MDS)'
    },
    {
      id: 'casa_mulher_brasileira',
      icone: '💜',
      sigla: 'Casa da Mulher Brasileira / CRAM',
      nome: 'Casa da Mulher Brasileira (CMB) e Centros de Referência da Mulher (CRAM / CEAM)',
      oQueFaz:
        'Acolhimento humanizado gratuito para mulheres cis, trans e travestis em situação de violência. Nas cidades onde a Casa da Mulher Brasileira está implantada (24h), reúne no mesmo local: acolhimento psicossocial, Delegacia Especializada (DEAM), Defensoria Pública, Ministério Público, Juizado de Violência Doméstica, alojamento de passagem, brinquedoteca e apoio à autonomia econômica. Nas demais cidades, procure o CRAM/CEAM municipal ou a DEAM.',
      quemAtende: 'Mulheres cis, trans e travestis em situação de violência doméstica, familiar, sexual, política ou transfóbica.',
      comoAcessar: 'Ligue 180 (24h, gratuito e sigiloso) para localizar a Casa da Mulher Brasileira, CRAM ou DEAM mais próxima.',
      url: 'https://www.gov.br/mulheres/pt-br/acesso-a-informacao/acoes-e-programas/casa-da-mulher-brasileira',
      urlLabel: 'Endereços da Casa da Mulher Brasileira (Gov.br)'
    }
  ]
};

/**
 * Vínculo direto entre cada perfil de "Pessoas, Famílias e Grupos Sociais" e o equipamento prioritário da Rede de Proteção
 */
export const REDE_PROTECAO_POR_PUBLICO = {
  mulheres: {
    equipamentos: ['casa_mulher_brasileira', 'creas', 'cras'],
    orientacao:
      'Em situação de violência (mulheres cis, trans e travestis), procure imediatamente a Casa da Mulher Brasileira (onde implantada), o CRAM/CEAM ou o CREAS (Ligue 180 — 24h gratuito). Para CadÚnico, Bolsa Família e benefícios de cuidado, procure o CRAS do seu bairro.'
  },
  baixa_renda_familia: {
    equipamentos: ['cras', 'creas'],
    orientacao:
      'O CRAS do seu bairro faz gratuitamente o Cadastro Único (CadÚnico), Bolsa Família, Tarifa Social e benefícios eventuais (inclusive para agilizar a comprovação de renda na Defensoria). Em caso de violação de direitos na família, procure o CREAS.'
  },
  idosos_pcd: {
    equipamentos: ['cras', 'creas'],
    orientacao:
      'O CRAS orienta e atualiza o CadÚnico obrigatório para o BPC/LOAS (1 salário mínimo). Em casos de abandono, violência financeira, maus-tratos ou negligência contra idoso ou PcD, acione o CREAS e o Disque 100.'
  },
  crianca_adolescente: {
    equipamentos: ['creas', 'cras'],
    orientacao:
      'Em casos de violência, abuso, negligência ou trabalho infantil, acione imediatamente o Conselho Tutelar, o CREAS e o Disque 100. Para vaga em creche, Bolsa Família e fortalecimento de vínculos, procure o CRAS.'
  },
  situacao_rua: {
    equipamentos: ['creas', 'cras'],
    orientacao:
      'O Centro POP e o CREAS oferecem acolhimento diurno, encaminhamento para documentação gratuita, abrigo e inclusão no CadÚnico (mesmo sem comprovante de residência) junto ao CRAS.'
  },
  seguranca_alimentar_calamidades: {
    equipamentos: ['cras', 'creas'],
    orientacao:
      'Em situação de fome, enchente ou calamidade, procure o CRAS do município para Benefícios Eventuais (cesta básica, auxílio-aluguel/calamidade) e atualização emergencial do CadÚnico, além da Defesa Civil (199).'
  },
  catadores_reciclaveis: {
    equipamentos: ['cras', 'creas'],
    orientacao:
      'O CRAS garante inclusão prioritária no CadÚnico e programas sociais para catadoras e catadores; em situações de violação trabalhista ou despejo de galpões, acione também o CREAS e a Defensoria.'
  },
  escravidao_contemporanea: {
    equipamentos: ['creas', 'cras'],
    orientacao:
      'Pessoas resgatadas ou em risco de trabalho análogo à escravidão têm direito a acolhimento psicossocial e encaminhamento protetivo no CREAS e inclusão prioritária em benefícios no CRAS (além do Disque 100 e MPT).'
  },
  vitimas_trafico_pessoas: {
    equipamentos: ['creas', 'casa_mulher_brasileira'],
    orientacao:
      'Vítimas de tráfico de pessoas contam com atendimento sigiloso no CREAS, nos Núcleos de Enfrentamento ao Tráfico de Pessoas (NETPs) e, para mulheres cis/trans/travestis, na Casa da Mulher Brasileira (Ligue 180 / Disque 100).'
  },
  povos_indigenas: {
    equipamentos: ['cras', 'creas'],
    orientacao:
      'O CRAS (incluindo equipes volantes em aldeias e territórios rurais) realiza o CadÚnico específico para Povos Indígenas e benefícios sociais; em caso de violações ou ameaças, acione o CREAS, FUNAI e DPU.'
  },
  comunidades_tradicionais: {
    equipamentos: ['cras', 'creas'],
    orientacao:
      'Quilombolas, ribeirinhos, pescadores artesanais e povos de terreiro têm direito ao CadÚnico diferenciado no CRAS (inclusive por equipe volante) e proteção contra violações territoriais/racismo no CREAS.'
  },
  migrantes_refugiados_apatridas: {
    equipamentos: ['cras', 'creas'],
    orientacao:
      'Migrantes e refugiados têm direito igualitário ao atendimento gratuito no CRAS (CadÚnico, Bolsa Família, BPC/LOAS) e no CREAS em casos de xenofobia, violência ou situação de rua.'
  },
  politicas_etnorraciais: {
    equipamentos: ['creas', 'cras'],
    orientacao:
      'Em casos de racismo, intolerância religiosa ou violação de direitos, o CREAS oferece apoio psicossocial e encaminhamento à rede de justiça (junto ao Disque 100, MPE e Defensoria).'
  },
  lgbtqia: {
    equipamentos: ['creas', 'casa_mulher_brasileira', 'cras'],
    orientacao:
      'Em casos de violência LGBTfóbica, expulsão de casa ou discriminação, procure o CREAS (e, para mulheres trans e travestis, também a Casa da Mulher Brasileira / CRAM — Ligue 180). O CRAS apoia na inclusão social e CadÚnico.'
  },
  moradia_terra: {
    equipamentos: ['cras', 'creas'],
    orientacao:
      'Em risco de despejo ou vulnerabilidade habitacional, o CRAS emite relatórios socioassistenciais e inscreve a família em aluguel social/programas habitacionais; em violações coletivas, acione também o CREAS.'
  },
  paciente_saude: {
    equipamentos: ['cras', 'creas'],
    orientacao:
      'O CRAS auxilia com CadÚnico e BPC/LOAS para pessoas com doenças graves ou deficiência, enquanto o CREAS atua quando há negligência ou violação de direitos de pacientes vulneráveis.'
  },
  trabalhador_inss: {
    equipamentos: ['cras'],
    orientacao:
      'Para pedidos de BPC/LOAS ou comprovação de vulnerabilidade perante o INSS e a DPU, mantenha seu Cadastro Único atualizado gratuitamente no CRAS do seu bairro (atualização a cada 2 anos).'
  },
  acusado_preso_familia: {
    equipamentos: ['cras', 'creas'],
    orientacao:
      'Familiares de pessoas presas ou egressas têm direito a apoio no CRAS (CadÚnico, Auxílio-Reclusão/Bolsa Família) e acompanhamento psicossocial no CREAS.'
  },
  consumidor_endividado: {
    equipamentos: ['cras'],
    orientacao:
      'Em situação de superendividamento que compromete a alimentação e o mínimo existencial da família, o CRAS pode emitir relatório de vulnerabilidade e incluir a família em programas sociais enquanto a Defensoria atua na repactuação de dívidas.'
  },
  militares_eleitoral_cpf: {
    equipamentos: ['cras'],
    orientacao:
      'O CRAS orienta sobre regularização gratuita de documentação civil básica (CPF, certidões) para famílias de baixa renda e inscrição no CadÚnico.'
  }
};

/**
 * Guia sobre Mediação e Conciliação Gratuita dentro dos Tribunais de Justiça (CEJUSCs)
 * Base Legal: Lei de Mediação (Lei nº 13.140/2015), CPC (arts. 3º § 3º, 165 a 175 e 334) e Resolução CNJ nº 125/2010.
 */
export const MEDIACAO_CONCILIACAO_TJ_INFO = {
  titulo: '🕊️ Mediação e Conciliação Gratuita nos Tribunais de Justiça (CEJUSCs): Como e quando usar',
  subtitulo:
    'Você não precisa necessariamente enfrentar um processo demorado para resolver um conflito: os Tribunais de Justiça (TJs) e a Justiça Federal mantêm os CEJUSCs (Centros Judiciários de Solução de Conflitos e Cidadania), que oferecem mediação e conciliação gratuitas — inclusive ANTES de existir qualquer ação judicial (via pré-processual).',
  baseLegal:
    'Lei de Mediação (Lei nº 13.140/2015, art. 4º § 2º) • CPC (Lei nº 13.105/2015, arts. 3º § 3º, 165 a 175 e 334) • Resolução CNJ nº 125/2010',
  comoFuncionaGratuidade:
    'A mediação nos CEJUSCs públicos dos Tribunais de Justiça é 100% gratuita para pessoas em situação de vulnerabilidade econômica (basta declarar insuficiência de recursos — Lei nº 13.140/2015, art. 4º § 2º e CPC, art. 98). Um(a) mediador(a) imparcial ajuda as partes a construírem um acordo equilibrado, que é homologado por um juiz e passa a ter a mesma força de uma sentença judicial.',
  quandoValido: [
    {
      icone: '👨‍👩‍👧',
      titulo: 'Conflitos de Família (vínculos contínuos)',
      texto:
        'Pensão alimentícia, guarda de filhos, regime de convivência/visitas, divórcio consensual, reconhecimento de união estável e partilha amigável — a mediação reduz o desgaste emocional e protege crianças e adolescentes.'
    },
    {
      icone: '🏘️',
      titulo: 'Vizinhança, Aluguel e Moradia',
      texto:
        'Acordos sobre barulho, limites de terreno, infiltrações/reparos em imóveis e renegociação de aluguéis atrasados antes que vire ação de despejo.'
    },
    {
      icone: '💳',
      titulo: 'Dívidas, Consumo e Superendividamento',
      texto:
        'Renegociação de dívidas com bancos, operadoras, água/luz, escolas e planos de pagamento em bloco (Lei do Superendividamento nº 14.181/2021).'
    },
    {
      icone: '🤝',
      titulo: 'Atendimento Pré-Processual (sem processo aberto)',
      texto:
        'Mesmo sem advogado e sem ação judicial, você pode pedir ao CEJUSC do fórum que envie uma carta-convite à outra parte para tentar um acordo rápido, sigiloso e com validade judicial.'
    }
  ],
  quandoNaoCabe: [
    'Violência doméstica e familiar contra a mulher (Lei Maria da Penha — Lei nº 11.340/2006): NÃO se faz mediação nem conciliação com o agressor para negociar ou "perdoar" violência;',
    'Crimes graves ou situações em que haja ameaça, medo, coação ou grave desequilíbrio de poder que impeça uma das partes de negociar em condições de igualdade;',
    'Direitos indisponíveis que a lei não permite negociar (ex.: abrir mão totalmente do direito a alimentos de criança/adolescente).'
  ],
  comoSolicitar: [
    '1. Procure o CEJUSC no fórum da sua cidade ou no portal do Tribunal de Justiça do seu Estado (muitos TJs permitem pedido online e sessão por videoconferência);',
    '2. Você também pode pedir apoio gratuito à Defensoria Pública (Disque 129), que possui núcleos próprios de mediação e pode acompanhar você na sessão do CEJUSC;',
    '3. Leve RG, CPF, comprovante de residência, documentos relacionados ao problema e o nome/endereço ou telefone da outra parte para envio do convite;',
    '4. Ninguém é obrigado a aceitar um acordo injusto: a mediação é voluntária e, se não houver acordo, seu direito de buscar a Defensoria Pública ou o juiz continua intacto.'
  ],
  urlOficial: 'https://www.cnj.jus.br/programas-e-acoes/conciliacao-e-mediacao/',
  urlLabel: 'Portal de Conciliação e Mediação do CNJ (CEJUSCs)'
};

/**
 * Sedes, Coordenações Regionais e Contatos Oficiais da FUNAI
 * Exibido na seção "Destinatário selecionado" para o perfil Povos Indígenas (Etapa 2)
 */
export const FUNAI_SEDES_CONTATOS_INFO = {
  titulo: '🪶 FUNAI — Sede Nacional, Coordenações Regionais (CRs) e Contatos Oficiais',
  resumo:
    'A Fundação Nacional dos Povos Indígenas (FUNAI) conta com a Sede Nacional em Brasília, 39 Coordenações Regionais (CRs) e mais de 240 Coordenações Técnicas Locais (CTLs) distribuídas nos territórios indígenas do Brasil.',
  sedeNacional: {
    nome: 'Sede Nacional da FUNAI (Brasília — DF)',
    endereco: 'Setor Bancário Sul (SBS), Quadra 2, Lote 14, Edifício Cleto Meireles — Brasília/DF (CEP 70070-120)',
    telefone: '(61) 3247-6000',
    email: 'ouvidoria@funai.gov.br',
    urlPortal: 'https://www.gov.br/funai/pt-br',
    urlRegionais: 'https://www.gov.br/funai/pt-br/acesso-a-informacao/institucional/quem-e-quem/coordenacoes-regionais',
    urlFalaBr: 'https://falabr.cgu.gov.br/web/home'
  },
  regionaisPorMacrorregiao: [
    {
      regiao: '🌳 Região Norte (Amazônia)',
      unidades:
        'CR Manaus (AM), CR Alto Solimões / Tabatinga (AM), CR Rio Negro / São Gabriel da Cachoeira (AM), CR Médio Purus / Lábrea (AM), CR Vale do Javari / Atalaia do Norte (AM), CR Roraima / Boa Vista (RR), CR Baixo Tocantins / Belém e Marabá (PA), CR Tapajós / Itaituba (PA), CR Kayapó Sul / Redenção (PA), CR Alto Purus / Rio Branco (AC), CR Juruá / Cruzeiro do Sul (AC), CR Guajará-Mirim e CR Cacoal (RO), CR Amapá e Norte do Pará / Macapá (AP), CR Araguaia / Palmas (TO).'
    },
    {
      regiao: '🌾 Região Centro-Oeste',
      unidades:
        'CR Cuiabá (MT), CR Xingu / Canarana (MT), CR Xavante / Barra do Garças e Ribeirão Cascalheira (MT), CR Noroeste do Mato Grosso / Juína (MT), CR Norte de Mato Grosso / Colíder (MT), CR Campo Grande (MS), CR Dourados (MS), CR Ponta Porã (MS).'
    },
    {
      regiao: '☀️ Região Nordeste',
      unidades:
        'CR Nordeste I / Maceió (AL, PE e SE), CR Nordeste II / Fortaleza (CE, PB, RN e PI), CR Baixo São Francisco / Paulo Afonso (BA), CR Sul da Bahia / Ilhéus (BA), CR Maranhão / Imperatriz e São Luís (MA).'
    },
    {
      regiao: '⛰️ Regiões Sudeste e Sul',
      unidades:
        'CR Minas Gerais e Espírito Santo / Governador Valadares (MG e ES), CR Litoral Sudeste / Itanhaém (SP e RJ), CR Interior Sul / Chapecó (SC, PR e RS), CR Litoral Sul / São José (SC e PR), CR Passo Fundo (RS).'
    }
  ],
  canaisApoioIndigena:
    'Apoio jurídico e emergencial complementar: DPU — GT Povos Indígenas (0800 644 4048 • WhatsApp (61) 3318-7617 • OGES Garimpo: oges.dpu.def.br) • MPF 6ª Câmara (apps.mpf.mp.br/ouvidoria) • Saúde Indígena SESAI/DSEI (Disque 136) • Invasão/garimpo em flagrante: Polícia Federal (194), IBAMA (0800 061 8080) e Disque 100.'
};

/**
 * Subdivisões Clicáveis da Etapa 2 para os 2 Perfis Ambientais:
 * - "Natureza" (6 opções em ordem alfabética: Água, Animais, Atmosfera/Clima & Luz, Ecossistemas Terrestres, Plantas & Fungos, Solo & Minérios)
 * - "Vetores de Degradação e Problemas Ambientais" (5 grandes grupos simplificados)
 */
export const SUBDIVISOES_NATUREZA_ETAPA2 = {
  natureza_sujeito_direitos: [
    {
      id: 'nat_agua',
      icone: '💧',
      titulo: 'Água',
      resumo: 'Rios, córregos, nascentes, lagoas, aquíferos, poços, mangues, oceanos, pesca e lançamento de esgoto/efluentes.',
      competencia: 'Município (esgoto local/drenagem) • Estado (rios estaduais, outorga/IGAM/OEMA) • Governo Federal (rios federais/ANA, mar/Marinha, IBAMA)',
      processosDiretos: [
        'poluicao_agua_ar_agrotoxicos_residuos',
        'poluicao_sonora_arborizacao_esgoto_urbano',
        'desastres_barragens_racismo_ambiental'
      ]
    },
    {
      id: 'nat_animais',
      icone: '🐾',
      titulo: 'Animais',
      resumo: 'Fauna silvestre (tráfico, cativeiro ilegal, caça predatória, pesca no defeso) e animais domésticos (maus-tratos, abandono).',
      competencia: 'Município (domésticos/CCZ) • Estado (OEMA/IEF/CETAS, PM Ambiental, Polícia Civil 197) • Governo Federal (IBAMA, ICMBio, Polícia Federal)',
      processosDiretos: [
        'maus_tratos_animais_trafico_fauna',
        'denuncia_desmatamento_garimpo_queimadas'
      ]
    },
    {
      id: 'nat_atmosfera_clima_luz',
      icone: '🌤️',
      titulo: 'Atmosfera, Clima & Luz',
      resumo: 'Poluição do ar (MP2.5/MP10, fumaça, chuva ácida), gases de efeito estufa (GEE), poluição luminosa, sonora e eventos climáticos extremos.',
      competencia: 'Município (poluição sonora/luminosa urbana) • Estado (emissões industriais/OEMA) • Governo Federal (IBAMA, Defesa Civil/CEMADEN, MPF)',
      processosDiretos: [
        'poluicao_agua_ar_agrotoxicos_residuos',
        'poluicao_sonora_arborizacao_esgoto_urbano',
        'desastres_barragens_racismo_ambiental',
        'seguranca_alimentar_desastres_calamidades'
      ]
    },
    {
      id: 'nat_ecossistemas_relacoes',
      icone: '🌳',
      titulo: 'Ecossistemas Terrestres & Relações Ecológicas',
      resumo: 'Biomas, APPs, Reserva Legal, Unidades de Conservação, corredores ecológicos, espécies exóticas invasoras e equilíbrio ecológico.',
      competencia: 'Município (áreas verdes urbanas) • Estado (UCs estaduais, APP/RL, OEMA/IEF) • Governo Federal (UCs federais/ICMBio, TIs/FUNAI, IBAMA)',
      processosDiretos: [
        'denuncia_desmatamento_garimpo_queimadas',
        'licenciamento_obras_impacto_ambiental',
        'direitos_povos_indigenas_territorio',
        'maus_tratos_animais_trafico_fauna'
      ]
    },
    {
      id: 'nat_plantas_fungos',
      icone: '🍄',
      titulo: 'Plantas & Fungos',
      resumo: 'Florestas nativas, supressão vegetal, corte de árvores, carvoarias/madeira ilegal, queimadas, biopirataria e fungos/patógenos.',
      competencia: 'Município (poda/corte de árvores urbanas — SEMMA) • Estado (zona rural/APP/RL/carvão — OEMA/IEF) • Governo Federal (IBAMA/DOF, ICMBio, MAPA)',
      processosDiretos: [
        'denuncia_desmatamento_garimpo_queimadas',
        'poluicao_sonora_arborizacao_esgoto_urbano',
        'licenciamento_obras_impacto_ambiental'
      ]
    },
    {
      id: 'nat_solo_minerios',
      icone: '🪨',
      titulo: 'Solo & Minérios',
      resumo: 'Mineração e garimpo ilegais, barragens de rejeitos, contaminação do solo, erosão/voçorocas, lixões e resíduos sólidos.',
      competencia: 'Município (lixo urbano/entulho/lava-jato local) • Estado (licenciamento mineral/aterros/OEMA/FEAM) • Governo Federal (ANM, IBAMA, PF, DPU/OGES)',
      processosDiretos: [
        'denuncia_desmatamento_garimpo_queimadas',
        'desastres_barragens_racismo_ambiental',
        'poluicao_agua_ar_agrotoxicos_residuos',
        'direitos_catadores_materiais_reciclaveis'
      ]
    }
  ],
  natureza_vetores_degradacao: [
    {
      id: 'vet_poluicao_quimica',
      icone: '☣️',
      titulo: 'Poluição Química e Toxicológica',
      resumo:
        'Agrotóxicos e biocidas (herbicidas, inseticidas/neonicotinoides, fungicidas, rodenticidas); metais pesados (mercúrio, chumbo, cádmio, arsênio, cromo, zinco); POPs/PCBs/PFAS; hidrocarbonetos/petróleo/COVs; fármacos e desreguladores endócrinos; fertilizantes sintéticos (nitratos/fosfatos e eutrofização).',
      competencia: 'Estado (OEMA + Defesa Agropecuária/IMA para agrotóxicos) • Governo Federal (IBAMA, ANP, Marinha, ANVISA, MAPA, ANM, ANA)',
      processosDiretos: [
        'poluicao_agua_ar_agrotoxicos_residuos',
        'desastres_barragens_racismo_ambiental',
        'denuncia_desmatamento_garimpo_queimadas'
      ]
    },
    {
      id: 'vet_poluicao_fisica_radiacao',
      icone: '☢️',
      titulo: 'Poluição Física, Resíduos Sólidos e Radiação',
      resumo:
        'Plásticos/microplásticos/redes fantasma; resíduos industriais e urbanos (lixões, chorume, entulho, lixo eletrônico/REEE, rejeitos de barragens); material particulado (MP2.5, MP10, SOx, NOx, chuva ácida); poluição térmica; poluição sonora/vibracional (inclusive subaquática); poluição luminosa; contaminação radioativa.',
      competencia: 'Município (poluição sonora/luminosa urbana, lixo/entulho, lava-jato local) • Estado (OEMA/aterros/MTR) • Governo Federal (CNEN para radiação, IBAMA, Marinha, ANEEL, SINIR)',
      processosDiretos: [
        'poluicao_agua_ar_agrotoxicos_residuos',
        'poluicao_sonora_arborizacao_esgoto_urbano',
        'direitos_catadores_materiais_reciclaveis',
        'desastres_barragens_racismo_ambiental'
      ]
    },
    {
      id: 'vet_alteracoes_territorio_solo',
      icone: '⛰️',
      titulo: 'Alterações Físicas do Território e Uso do Solo',
      resumo:
        'Fogo e queimadas antrópicas (incêndios florestais, pastagens, turfeiras); desmatamento, corte raso e grilagem; mineração e extrativismo predatório (lavra, dragagem, rebaixamento de lençol, ruptura de barragens); impermeabilização, erosão, voçorocas e desertificação; alterações hidrológicas artificiais (hidrelétricas, transposição, aquíferos/intrusão salina).',
      competencia: 'Município (parcelamento/erosão urbana) • Estado (APP/RL/estradas rurais/poços — OEMA/IEF/IGAM) • Governo Federal (IBAMA, ANM, ANA, ANEEL, SFB, FUNAI, Defesa Civil)',
      processosDiretos: [
        'denuncia_desmatamento_garimpo_queimadas',
        'licenciamento_obras_impacto_ambiental',
        'desastres_barragens_racismo_ambiental',
        'direitos_povos_indigenas_territorio'
      ]
    },
    {
      id: 'vet_perturbacoes_climaticas',
      icone: '🌡️',
      titulo: 'Perturbações Climáticas e Atmosféricas',
      resumo:
        'Emissões de Gases de Efeito Estufa — GEE (CO2, metano CH4, óxido nitroso N2O e gases fluorados); acidificação oceânica (corais e moluscos); eventos climáticos extremos induzidos (ondas de calor, secas prolongadas, tempestades severas e elevação do nível do mar).',
      competencia: 'Município (Defesa Civil local) • Estado (OEMA/emissões industriais, MPE) • Governo Federal (IBAMA, ICMBio, CEMADEN/Defesa Civil 199, MPF, DPU)',
      processosDiretos: [
        'desastres_barragens_racismo_ambiental',
        'seguranca_alimentar_desastres_calamidades',
        'poluicao_agua_ar_agrotoxicos_residuos'
      ]
    },
    {
      id: 'vet_pressoes_biologicas_geneticas',
      icone: '🧬',
      titulo: 'Pressões Biológicas e Genéticas',
      resumo:
        'Espécies exóticas invasoras (ex.: javali, mexilhão-dourado, capim-gordura); superexploração de espécies (caça ilegal, tráfico de animais silvestres, pesca de arrasto, extração de madeira nobre); poluição genética e patógenos (escapes de OGMs sem contenção, monoculturas clonais, zoonoses e fungos como quitridiomicose).',
      competencia: 'Município (CCZ/zoonoses locais) • Estado (OEMA/IEF + Defesa Agropecuária) • Governo Federal (IBAMA, ICMBio, MAPA, CTNBio para OGMs, MPA, ANVISA, PF)',
      processosDiretos: [
        'maus_tratos_animais_trafico_fauna',
        'denuncia_desmatamento_garimpo_queimadas',
        'poluicao_agua_ar_agrotoxicos_residuos'
      ]
    }
  ]
};

/**
 * Competência Federativa Explícita (Município vs. Estado vs. Governo Federal — LC nº 140/2011)
 * para cada ação ambiental exibida na Etapa 2
 */
export const COMPETENCIA_FEDERATIVA_POR_ACAO_AMBIENTAL = {
  denuncia_desmatamento_garimpo_queimadas: {
    esferas: ['🏛️ Estado', '🇧🇷 Governo Federal'],
    detalhe:
      'Estado (OEMA/IEF/SISEMA): zona rural, APP, Reserva Legal, carvoarias e UCs estaduais. Governo Federal (IBAMA/ICMBio/ANM/FUNAI/PF): Parques Nacionais, Terras Indígenas, garimpo ilegal, fronteiras e florestas da União.'
  },
  poluicao_agua_ar_agrotoxicos_residuos: {
    esferas: ['🏙️ Município', '🏛️ Estado', '🇧🇷 Governo Federal'],
    detalhe:
      'Município (SEMMA): esgoto local, lixo urbano e lava-jato fora de posto. Estado (OEMA/FEAM/IGAM): indústrias, aterros, efluentes e poços; atenção: aplicação irregular de agrotóxicos vai para a Defesa Agropecuária (ex.: IMA-MG) e MAPA (não ao SISEMA). Governo Federal (IBAMA/ANA/ANP/ANVISA/CNEN): rios federais, petróleo, radiação e poluição interestadual.'
  },
  maus_tratos_animais_trafico_fauna: {
    esferas: ['🏙️ Município', '🏛️ Estado', '🇧🇷 Governo Federal'],
    detalhe:
      'Município/Polícia (190/197): maus-tratos a animais domésticos. Estado (OEMA/IEF/PM Ambiental): cativeiro, caça e maus-tratos no território estadual. Governo Federal (IBAMA/ICMBio/PF/PRF): tráfico interestadual/internacional de fauna silvestre e pesca ilegal em águas federais.'
  },
  licenciamento_obras_impacto_ambiental: {
    esferas: ['🏙️ Município', '🏛️ Estado', '🇧🇷 Governo Federal'],
    detalhe:
      'Município (SEMMA): obras e empreendimentos de impacto local. Estado (OEMA/SISEMA): estradas rurais, indústrias, mineração/abatedouros licenciados pelo Estado. Governo Federal (IBAMA/ANM/ANEEL): grandes obras interestaduais, hidrelétricas federais, rodovias BR e áreas da União.'
  },
  desastres_barragens_racismo_ambiental: {
    esferas: ['🏙️ Município', '🏛️ Estado', '🇧🇷 Governo Federal'],
    detalhe:
      'Município: Defesa Civil local e áreas de risco urbanas. Estado (OEMA/FEAM/MPE/DPE): licenciamento e fiscalização de barragens e reparação estadual. Governo Federal (ANM/ANA/IBAMA/Defesa Civil Nacional/MPF/DPU): barragens de mineração, rios federais e calamidades de grande porte.'
  },
  poluicao_sonora_arborizacao_esgoto_urbano: {
    esferas: ['🏙️ Município (Prioritário)'],
    detalhe:
      'Responsabilidade primária do Município (Prefeitura / SEMMA / Guarda Municipal / PM 190): poda e corte de árvores urbanas, poluição sonora urbana, lava-jato fora de posto de combustível e esgoto/entulho local. Atenção: órgãos estaduais como o SISEMA-MG NÃO aceitam essas denúncias municipais.'
  },
  direitos_povos_indigenas_territorio: {
    esferas: ['🇧🇷 Governo Federal (Prioritário)'],
    detalhe:
      'Governo Federal (FUNAI, Polícia Federal, IBAMA, MPF 6ª CCR e DPU/OGES): proteção de Terras Indígenas contra invasões, garimpo e crimes ambientais.'
  },
  direitos_catadores_materiais_reciclaveis: {
    esferas: ['🏙️ Município', '🏛️ Estado', '🇧🇷 Governo Federal'],
    detalhe:
      'Município: coleta seletiva e gestão de resíduos urbanos. Estado (OEMA/MPE/DPE): encerramento de lixões e MTR. Governo Federal (SINIR/MMA, MPT e DPU): Política Nacional de Resíduos Sólidos e logística reversa.'
  },
  seguranca_alimentar_desastres_calamidades: {
    esferas: ['🏙️ Município', '🏛️ Estado', '🇧🇷 Governo Federal'],
    detalhe:
      'Município (CRAS/Defesa Civil 199): acolhimento imediato e benefícios eventuais. Estado (Defesa Civil Estadual/DPE/MPE) e Governo Federal (MIDR/CEMADEN/DPU): resposta a secas, enchentes e desastres climáticos.'
  }
};
