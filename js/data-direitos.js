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
      'Em geral, atende pessoas ou famílias com renda familiar de até 3 salários mínimos (podendo variar conforme o estado e gastos extraordinários com saúde/dependentes).'
  },
  DPU: {
    sigla: 'DPU',
    nome: 'Defensoria Pública da União (Justiça Federal, Eleitoral, Trabalhista e Militar)',
    cor: '#1d4ed8',
    badgeClass: 'badge-dpu',
    resumo:
      'Atua em 78 localidades cobrindo 2.586 municípios (e com missões itinerantes em locais com desastres naturais ou questões humanitárias). Atende na Justiça Federal, Eleitoral, Militar, do Trabalho e Tribunais Superiores (STF/STJ), além de acordos extrajudiciais contra INSS, Caixa Econômica Federal, União, INCRA, FUNAI e Receita Federal.',
    criterioRenda:
      'Assistência 100% gratuita para quem não tem condições de contratar advogado particular, com atuação individual e coletiva pelos 15 Grupos de Trabalho (GTs) de Direitos Humanos.'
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

export const PUBLICOS_ALVO = [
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
    nome: 'Mulheres e Vítimas de Violência de Gênero (GT Mulheres)',
    icone: '💜',
    descricaoCurta: 'Medidas protetivas (Lei Maria da Penha), violência política de gênero, mulheres presas/migrantes, divórcio e guarda.',
    explicacaoSimples:
      'O GT Mulheres da DPU e os NUDEMs das Defensorias Estaduais atuam na defesa dos direitos econômicos, sociais e culturais das mulheres, no enfrentamento à violência doméstica e política de gênero e na assistência a mulheres em fronteiras ou privadas de liberdade.',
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
    titulo: 'Medida Protetiva de Urgência, Violência Doméstica e Violência Política de Gênero',
    termoJuridico: 'Medidas Protetivas (Lei Maria da Penha) / Atuação GT Mulheres (DPU) e NUDEM (DPE)',
    esfera: 'AMBAS',
    publicos: ['mulheres', 'lgbtqia'],
    area: 'Direitos das Mulheres',
    urgente: true,
    quandoProcurar:
      'Em qualquer situação de violência física, psicológica, moral, sexual ou patrimonial cometida por parceiro/familiar (DPE/NUDEM), ou em casos federais envolvendo violência política de gênero, mulheres migrantes em fronteira e mulheres custodiadas em presídios/tráfico internacional (GT Mulheres/DPU).',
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
    publicos: ['catadores_reciclaveis', 'trabalhador_inss', 'baixa_renda_familia'],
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
    publicos: ['seguranca_alimentar_calamidades', 'situacao_rua', 'povos_indigenas', 'comunidades_tradicionais', 'baixa_renda_familia'],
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
    publicos: ['povos_indigenas', 'seguranca_alimentar_calamidades', 'acusado_preso_familia'],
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
    publicos: ['situacao_rua', 'lgbtqia', 'baixa_renda_familia', 'militares_eleitoral_cpf', 'povos_indigenas'],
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
