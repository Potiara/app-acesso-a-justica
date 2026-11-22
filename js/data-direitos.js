/**
 * Base de Conhecimento Jurídico e Social — Defensoras Populares
 * Mapeia:
 * 1. Públicos-Alvo (quem precisa de atendimento)
 * 2. Tipos de Processos / Situações Jurídicas (em linguagem simples + termo técnico)
 * 3. Qual Defensoria é indicada (DPE/DPDF vs DPU ou Ambas) e por quê
 * 4. Documentos básicos necessários para o primeiro atendimento
 */

export const CADUNICO_DOCUMENTACAO_INFO = {
  titulo: 'Quem tem Cadastro Único (CadÚnico): Documentação Básica e Vantagens no Atendimento',
  resumo:
    'Estar inscrito no Cadastro Único para Programas Sociais do Governo Federal (CadÚnico) facilita e agiliza a comprovação de baixa renda (hipossuficiência econômica) tanto nas Defensorias Estaduais (DPE/DPDF) quanto na Defensoria da União (DPU).',
  beneficios: [
    'Dispensa ou simplifica a análise complexa de renda familiar na triagem da Defensoria.',
    'É documento essencial para pedidos de BPC/LOAS (Idoso 65+ ou Pessoa com Deficiência), desbloqueio de Bolsa Família, Auxílio Gás e Tarifa Social de Energia/Água.',
    'Garante isenção de taxas para emissão de 2ª via de documentos e certidões.'
  ],
  documentosParaLevar: [
    'Folha Resumo do CadÚnico atualizada (com carimbo/assinatura do CRAS ou comprovante emitido pelo aplicativo/site Meu CadÚnico com o código familiar e NIS).',
    'Número de Identificação Social (NIS) ou Cartão do Bolsa Família / Auxílio Brasil.',
    'Documento de identificação com foto (RG, CNH ou Carteira de Trabalho) e CPF do titular e dos membros da família que constam na folha do CadÚnico.',
    'Comprovante de residência recente (conta de água, luz ou declaração de residência assinada — pessoas em situação de rua são atendidas mesmo sem comprovante de endereço).',
    'Importante: O CadÚnico deve estar atualizado há menos de 2 anos (24 meses) no CRAS do seu município, especialmente para ações contra o INSS (BPC/LOAS).'
  ]
};

export const ESFERAS_INFO = {
  DPE: {
    sigla: 'DPE / DPDF',
    nome: 'Defensoria Pública Estadual (ou do Distrito Federal)',
    cor: '#0f766e', // Teal / Verde escuro acessível
    badgeClass: 'badge-dpe',
    resumo:
      'Atua na Justiça Estadual: questões de família, pensão, divórcio, saúde municipal/estadual, vagas em creche/escola, violência doméstica, defesa criminal estadual, posse/moradia e conflitos com empresas privadas.',
    criterioRenda:
      'Em geral, atende pessoas ou famílias com renda familiar de até 3 salários mínimos (podendo variar conforme o estado e gastos extraordinários com saúde/dependentes).'
  },
  DPU: {
    sigla: 'DPU',
    nome: 'Defensoria Pública da União (Justiça Federal)',
    cor: '#1d4ed8', // Azul forte acessível
    badgeClass: 'badge-dpu',
    resumo:
      'Atua na Justiça Federal e perante órgãos federais: INSS (aposentadoria, auxílio-doença, BPC/LOAS), Caixa Econômica Federal (Minha Casa Minha Vida, FGTS), Bolsa Família, FIES/ENEM/Universidades Federais, imigração/refúgio e crimes federais.',
    criterioRenda:
      'Atende famílias com renda familiar bruta mensal de até R$ 2.000,00 (ou valor superior caso comprovem gastos extraordinários com saúde, medicamentos ou condições especiais).'
  },
  AMBAS: {
    sigla: 'DPE ou DPU',
    nome: 'Atuação Conjunta ou Concorrente (Estadual e Federal)',
    cor: '#6d28d9', // Roxo acessível
    badgeClass: 'badge-ambas',
    resumo:
      'Alguns direitos fundamentais (como fornecimento de medicamentos graves/alto custo ou direitos indígenas e quilombolas) podem ser cobrados tanto do Município/Estado (via DPE) quanto da União (via DPU). A Defensoria mais próxima orientará o caminho mais rápido.',
    criterioRenda:
      'Gratuito para quem não pode pagar advogado sem prejudicar o sustento da própria família.'
  }
};

export const PUBLICOS_ALVO = [
  {
    id: 'baixa_renda_familia',
    nome: 'Famílias e Pessoas de Baixa Renda',
    icone: '👨‍👩‍👧‍👦',
    descricaoCurta: 'Pensão alimentícia, divórcio, guarda de filhos, inventário, aluguel e dívidas de consumo.',
    explicacaoSimples:
      'Qualquer pessoa que não tenha condições financeiras de contratar advogado particular sem prejudicar o sustento da família tem direito à assistência jurídica integral e gratuita.',
    destaque: true
  },
  {
    id: 'mulheres',
    nome: 'Mulheres e Vítimas de Violência Doméstica',
    icone: '💜',
    descricaoCurta: 'Medidas protetivas (Lei Maria da Penha), divórcio urgente, guarda, alimentos gravídicos e violência obstétrica.',
    explicacaoSimples:
      'As Defensorias possuem Núcleos Especializados de Promoção e Defesa dos Direitos das Mulheres (NUDEM), garantindo proteção urgente, medidas de afastamento do agressor e saída segura do lar sem perda de direitos.',
    destaque: true
  },
  {
    id: 'trabalhador_inss',
    nome: 'Segurados do INSS e Beneficiários de Auxílios',
    icone: '🪪',
    descricaoCurta: 'Aposentadoria negada, auxílio-doença, salário-maternidade, pensão por morte, Bolsa Família e FGTS.',
    explicacaoSimples:
      'Quando o INSS, a Caixa Econômica Federal ou o Governo Federal nega, suspende ou demora para analisar um benefício previdenciário ou assistencial, a Defensoria Pública da União (DPU) atua gratuitamente na Justiça Federal.',
    destaque: true
  },
  {
    id: 'idosos_pcd',
    nome: 'Pessoas Idosas e Pessoas com Deficiência (PcD)',
    icone: '♿',
    descricaoCurta: 'BPC/LOAS (1 salário mínimo), medicamentos, cirurgias, home care, curatela e acessibilidade.',
    explicacaoSimples:
      'Idosos (60+ ou 65+ para BPC) e pessoas com deficiência têm prioridade legal de tramitação e direito a benefícios assistenciais, tratamentos de saúde, próteses, órteses e proteção contra abusos financeiros.',
    destaque: true
  },
  {
    id: 'paciente_saude',
    nome: 'Pacientes do SUS (Saúde e Medicamentos)',
    icone: '🏥',
    descricaoCurta: 'Remédios negados pelo SUS ou alto custo, vaga em UTI, cirurgias urgentes, exames e tratamentos.',
    explicacaoSimples:
      'Se o posto de saúde, hospital público ou secretaria de saúde negar um medicamento, cirurgia, exame, leito de UTI ou insumo (como fraldas e alimentação especial) receitado por médico, a Defensoria pode entrar com pedido liminar urgente.',
    destaque: true
  },
  {
    id: 'crianca_adolescente',
    nome: 'Crianças, Adolescentes e Estudantes',
    icone: '🧒',
    descricaoCurta: 'Vaga em creche ou escola pública, transporte escolar, adoção, guarda, FIES, ProUni e cotas em universidades.',
    explicacaoSimples:
      'Garantia absoluta de prioridade (ECA): vaga em creche próxima de casa, professor de apoio para alunos com necessidades especiais, além de defesa estudantil no ENEM, FIES e universidades.',
    destaque: false
  },
  {
    id: 'moradia_terra',
    nome: 'Moradores, Inquilinos e Comunidades sem Teto',
    icone: '🏠',
    descricaoCurta: 'Defesa contra despejo, usucapião, regularização de imóvel, Minha Casa Minha Vida e aluguel social.',
    explicacaoSimples:
      'Atuação individual e coletiva para proteger o direito à moradia, regularizar a posse da casa própria (usucapião), renegociar contratos da Caixa ou defender comunidades em risco de remoção forçada.',
    destaque: false
  },
  {
    id: 'acusado_preso_familia',
    nome: 'Pessoas Acusadas, Presas ou Familiares',
    icone: '⚖️',
    descricaoCurta: 'Audiência de custódia, defesa criminal gratuita, progressão de regime, liberdade provisória e indulto.',
    explicacaoSimples:
      'Ninguém pode ser processado ou permanecer preso sem defesa técnica. A Defensoria acompanha desde a audiência de custódia até o cumprimento da pena (Execução Penal), garantindo direitos da pessoa presa e orientação à família.',
    destaque: false
  },
  {
    id: 'consumidor_endividado',
    nome: 'Consumidores e Pessoas Superendividadas',
    icone: '🧾',
    descricaoCurta: 'Corte indevido de água/luz, golpes bancários, nome negativado indevidamente e repactuação de dívidas.',
    explicacaoSimples:
      'Defesa contra abusos de bancos, planos de saúde, concessionárias de água/energia e lojas, além de mutirões da Lei do Superendividamento para preservar o mínimo existencial da família.',
    destaque: false
  },
  {
    id: 'lgbt_igualdade_racial',
    nome: 'População LGBTQIA+, Negra e Vítimas de Discriminação',
    icone: '🏳️‍🌈',
    descricaoCurta: 'Retificação de nome e gênero em cartório, combate ao racismo/LGBTfobia e união homoafetiva.',
    explicacaoSimples:
      'Núcleos de Direitos Humanos e Diversidade auxiliam gratuitamente na alteração de prenome e gênero no registro civil (sem necessidade de cirurgia), além de atuar em casos de racismo, intolerância religiosa e discriminação.',
    destaque: false
  },
  {
    id: 'migrantes_indigenas_tradicionais',
    nome: 'Imigrantes, Refugiados, Indígenas e Quilombolas',
    icone: '🌎',
    descricaoCurta: 'Pedido de refúgio, visto humanitário, naturalização, demarcação/direitos indígenas e quilombolas.',
    explicacaoSimples:
      'Qualquer pessoa no território brasileiro — mesmo estrangeiros sem documentação regular — tem direito ao atendimento da Defensoria para regularização migratória, refúgio, acesso ao SUS e proteção territorial.',
    destaque: false
  },
  {
    id: 'situacao_rua',
    nome: 'Pessoas em Situação de Rua',
    icone: '🤝',
    descricaoCurta: 'Segunda via gratuita de documentos (RG/Certidão), acesso a abrigos, CadÚnico, benefícios e defesa contra violência.',
    explicacaoSimples:
      'Atendimento humanizado — inclusive sem comprovante de residência fixo ou documentos em mãos — para emissão gratuita de certidões, desbloqueio de benefícios sociais e proteção contra violência institucional.',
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
    publicos: ['baixa_renda_familia', 'mulheres', 'lgbt_igualdade_racial'],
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

  // ================= MULHERES E VIOLÊNCIA DOMÉSTICA (DPE) =================
  {
    id: 'medida_protetiva_maria_da_penha',
    titulo: 'Medida Protetiva de Urgência e Defesa contra Violência Doméstica',
    termoJuridico: 'Medidas Protetivas de Urgência (Lei Maria da Penha - Lei 11.340/2006)',
    esfera: 'DPE',
    publicos: ['mulheres', 'lgbt_igualdade_racial'],
    area: 'Direitos das Mulheres',
    urgente: true,
    quandoProcurar:
      'Em qualquer situação de violência física, psicológica, moral, sexual ou patrimonial cometida por parceiro, ex-parceiro ou familiar (inclusive contra mulheres trans).',
    comoFunciona:
      'A Defensoria Estadual (e os Núcleos da Mulher - NUDEM) pode pedir imediatamente ao juiz o afastamento do agressor do lar, proibição de aproximação e contato, pensão provisória e encaminhamento para rede de proteção — mesmo sem Boletim de Ocorrência prévio em muitos estados.',
    documentosNecessarios: [
      'Qualquer documento de identificação que tiver em mãos (se o agressor reteve seus documentos, a Defensoria atende mesmo sem eles!)',
      'Boletim de Ocorrência (se já tiver registrado na Delegacia da Mulher)',
      'Prints de mensagens ameaçadoras, fotos, laudos médicos ou nome de testemunhas (se houver)',
      'Endereço onde o agressor pode ser intimado pelo Oficial de Justiça'
    ]
  },

  // ================= SAÚDE PÚBLICA E SUPLEMENTAR (DPE / DPU) =================
  {
    id: 'medicamentos_cirurgia_uti_sus',
    titulo: 'Medicamentos Negados pelo SUS, Cirurgias Urgentes, Exames e Vaga em UTI',
    termoJuridico: 'Ação de Obrigação de Fazer com Pedido de Tutela de Urgência em Saúde Pública',
    esfera: 'AMBAS',
    publicos: ['paciente_saude', 'idosos_pcd', 'crianca_adolescente', 'baixa_renda_familia'],
    area: 'Saúde',
    urgente: true,
    quandoProcurar:
      'Quando o SUS (posto municipal, hospital estadual ou Ministério da Saúde) nega ou demora a fornecer remédio contínuo ou de alto custo, tratamento oncológico, cirurgia, leito de UTI, home care, bomba de insulina, fraldas ou alimentação especial.',
    comoFunciona:
      'Tanto a DPE (Justiça Estadual, contra Município e Estado) quanto a DPU (Justiça Federal, especialmente em medicamentos de alto custo ou sem registro padrão/importados onde a União é obrigada a participar) atuam em regime de plantão para conseguir liminar judicial em poucas horas ou dias.',
    documentosNecessarios: [
      'Laudo médico detalhado e atualizado do SUS informando a doença (CID), a urgência do tratamento e por que os remédios comuns do SUS não funcionam no seu caso',
      'Receita médica atualizada e legível',
      'Negativa por escrito da Secretaria de Saúde / Farmácia de Alto Custo (ou protocolo do pedido sem resposta)',
      'Cartão Nacional do SUS (CNS), RG, CPF e comprovante de renda/endereço',
      'Se possível, 3 orçamentos do medicamento ou insumo em farmácias'
    ]
  },

  // ================= PREVIDENCIÁRIO E ASSISTENCIAL FEDERAL (DPU) =================
  {
    id: 'bpc_loas_idoso_pcd',
    titulo: 'BPC / LOAS Negado ou Cortado (1 Salário Mínimo para Idoso ou PcD)',
    termoJuridico: 'Ação Concessória / Restabelecimento de Benefício de Prestação Continuada (LOAS)',
    esfera: 'DPU',
    publicos: ['idosos_pcd', 'trabalhador_inss', 'baixa_renda_familia', 'crianca_adolescente', 'situacao_rua'],
    area: 'Previdência e Assistência Social (INSS)',
    urgente: true,
    quandoProcurar:
      'Quando o INSS nega ou suspende o BPC/LOAS (benefício de 1 salário mínimo mensal para idosos com 65+ anos ou pessoas com deficiência/autismo/doença incapacitante de qualquer idade que não precisam ter contribuído ao INSS).',
    comoFunciona:
      'A Defensoria Pública da União (DPU) é o órgão especializado para processar o INSS na Justiça Federal. Na Justiça, o critério de renda do INSS (1/4 do salário mínimo por pessoa) pode ser flexibilizado para 1/2 salário mínimo ou mais, descontando gastos com remédios, fraldas e tratamentos!',
    documentosNecessarios: [
      'Carta de Indeferimento (comunicado de decisão do INSS negando o pedido, obtido no app Meu INSS)',
      'Folha Resumo do CadÚnico atualizada no CRAS',
      'RG e CPF do requerente e de todas as pessoas que moram na mesma casa',
      'Laudos médicos, receitas e exames (no caso de pessoa com deficiência ou doença crônica)',
      'Comprovantes de gastos mensais com saúde, medicamentos, fraldas, alimentação especial e aluguel'
    ]
  },
  {
    id: 'auxilio_doenca_aposentadoria_inss',
    titulo: 'Auxílio-Doença, Aposentadoria, Pensão por Morte ou Salário-Maternidade Negados pelo INSS',
    termoJuridico: 'Ação Previdenciária contra o INSS na Justiça Federal',
    esfera: 'DPU',
    publicos: ['trabalhador_inss', 'idosos_pcd', 'mulheres', 'baixa_renda_familia'],
    area: 'Previdência e Assistência Social (INSS)',
    urgente: false,
    quandoProcurar:
      'Quando a perícia do INSS nega o auxílio por incapacidade temporária (antigo auxílio-doença) ou aposentadoria por invalidez mesmo você estando incapaz de trabalhar, ou quando o INSS nega aposentadoria por idade/tempo, salário-maternidade ou pensão por morte.',
    comoFunciona:
      'A DPU ingressa com ação na Justiça Federal solicitando nova perícia médica com um médico imparcial nomeado pelo juiz federal e cobra o pagamento dos atrasados desde a data do pedido no INSS. (Obs.: Em cidades do interior onde não há sede da Justiça Federal nem atendimento da DPU, ou em acidentes de trabalho típicos, a DPE também pode orientar).',
    documentosNecessarios: [
      'Comunicado de Decisão do INSS (indeferimento ou cessação do benefício no Meu INSS)',
      'CNIS (Extrato de Contribuições do Meu INSS) e Carteira de Trabalho',
      'Atestados, laudos médicos, exames e receitas que comprovem a incapacidade (para auxílio-doença/invalidez)',
      'Certidão de Óbito e provas de casamento/união estável (para pensão por morte) ou Certidão de Nascimento (para salário-maternidade)',
      'RG, CPF e comprovante de residência'
    ]
  },
  {
    id: 'bolsa_familia_auxilios_fgts_caixa',
    titulo: 'Bloqueio de Bolsa Família, Auxílios Federais, Seguro-Desemprego ou Problemas com a Caixa (CEF)',
    termoJuridico: 'Ação Ordinária Federal contra a União / Caixa Econômica Federal',
    esfera: 'DPU',
    publicos: ['trabalhador_inss', 'baixa_renda_familia', 'situacao_rua', 'moradia_terra'],
    area: 'Benefícios Sociais e Caixa Econômica',
    urgente: false,
    quandoProcurar:
      'Quando o Bolsa Família ou Auxílio Gás é bloqueado/cancelado indevidamente, quando há erro ou fraude no saque do FGTS / Seguro-Desemprego na Caixa Econômica Federal, ou problemas com contratos federais do Minha Casa Minha Vida.',
    comoFunciona:
      'Por envolver o Ministério do Desenvolvimento Social (União) ou a Caixa Econômica Federal (empresa pública federal), a competência é da Justiça Federal, onde atua a Defensoria Pública da União (DPU).',
    documentosNecessarios: [
      'RG, CPF e Folha Resumo do CadÚnico (emitida no CRAS)',
      'Extratos do benefício, prints do aplicativo Caixa Tem / Bolsa Família ou carta de bloqueio',
      'Boletim de Ocorrência e contestação administrativa na agência da Caixa (em caso de fraude/saque indevido no Caixa Tem ou FGTS)'
    ]
  },

  // ================= CRIANÇA, ADOLESCENTE E EDUCAÇÃO (DPE / DPU) =================
  {
    id: 'vaga_creche_escola_apoio_escolar',
    titulo: 'Vaga em Creche ou Escola Pública e Professor de Apoio para Aluno com Deficiência/Autismo',
    termoJuridico: 'Ação de Obrigação de Fazer (Direito à Educação - ECA)',
    esfera: 'DPE',
    publicos: ['crianca_adolescente', 'baixa_renda_familia', 'mulheres', 'idosos_pcd'],
    area: 'Educação e Infância',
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
    id: 'enem_fies_prouni_universidade_federal',
    titulo: 'Problemas com FIES, ProUni, SISU, ENEM ou Cotas em Universidades Federais',
    termoJuridico: 'Mandado de Segurança / Ação Ordinária Educacional Federal',
    esfera: 'DPU',
    publicos: ['crianca_adolescente', 'baixa_renda_familia', 'lgbt_igualdade_racial', 'idosos_pcd'],
    area: 'Ensino Superior Federal',
    urgente: true,
    quandoProcurar:
      'Quando o estudante tem a matrícula negada injustamente em Universidade ou Instituto Federal (IF), problemas na renovação/aditamento do FIES, bolsa do ProUni ou recursos de bancas de heteroidentificação/cotas PCD em instituições federais.',
    comoFunciona:
      'A Defensoria Pública da União (DPU) atua na Justiça Federal com pedidos urgentes para garantir a reserva da vaga do estudante enquanto o processo é julgado.',
    documentosNecessarios: [
      'Edital do processo seletivo (SISU, ProUni, FIES ou Vestibular Federal)',
      'Comprovante de aprovação e documento com o motivo da recusa da matrícula ou contrato',
      'RG, CPF, histórico escolar do Ensino Médio e comprovantes de renda familiar'
    ]
  },

  // ================= MORADIA E TERRA (DPE / DPU) =================
  {
    id: 'despejo_usucapiao_moradia',
    titulo: 'Defesa contra Despejo, Usucapião (Regularização da Casa) e Conflitos de Aluguel',
    termoJuridico: 'Defesa em Ação de Despejo / Ação de Usucapião Urbano ou Rural / Reintegração de Posse',
    esfera: 'DPE',
    publicos: ['moradia_terra', 'baixa_renda_familia', 'idosos_pcd'],
    area: 'Moradia e Habitação',
    urgente: true,
    quandoProcurar:
      'Quando você recebe uma intimação judicial de despejo ou reintegração de posse, ou quando mora há muitos anos em um imóvel sem escritura como se fosse dono e deseja regularizar o documento (Usucapião).',
    comoFunciona:
      'Se você recebeu citação de um Oficial de Justiça, procure a Defensoria Estadual (DPE/DPDF) IMEDIATAMENTE (o prazo para defesa costuma ser de 15 dias úteis). Os Núcleos de Habitação e Terras também atuam em conflitos coletivos de bairros e ocupações.',
    documentosNecessarios: [
      'Mandado de citação/intimação entregue pelo Oficial de Justiça (se estiver sofrendo ação de despejo/reintegração)',
      'Contrato de aluguel, recibos de pagamento ou comprovantes de posse (contas antigas de água, luz, IPTU pagos ao longo dos anos para Usucapião)',
      'RG, CPF e comprovante de renda familiar'
    ]
  },

  // ================= DEFESA CRIMINAL E EXECUÇÃO PENAL (DPE / DPU) =================
  {
    id: 'defesa_criminal_execucao_penal',
    titulo: 'Defesa Criminal Gratuita, Audiência de Custódia e Direitos da Pessoa Presa (Progressão de Regime)',
    termoJuridico: 'Defesa Penal / Habeas Corpus / Acompanhamento de Execução Penal',
    esfera: 'DPE',
    publicos: ['acusado_preso_familia', 'baixa_renda_familia', 'situacao_rua'],
    area: 'Criminal e Execução Penal',
    urgente: true,
    quandoProcurar:
      'Quando uma pessoa é presa em flagrante (audiência de custódia), recebe intimação para responder a processo criminal sem ter advogado, ou já cumpre pena e tem direito a progressão para regime semiaberto/aberto, saída temporária, remição por trabalho/estudo ou atendimento médico no presídio.',
    comoFunciona:
      'A Defensoria Estadual (DPE/DPDF) atua em quase todos os processos criminais e nos presídios estaduais. (Caso o processo seja por crime federal — como moeda falsa, contrabando, crimes contra o INSS ou Polícia Federal — quem atua é a DPU).',
    documentosNecessarios: [
      'Cópia da intimação judicial, número do processo ou nome completo e filiação da pessoa presa',
      'RG e CPF do acusado ou do familiar que busca atendimento',
      'Comprovante de residência fixa e comprovante de trabalho lícito (muito importantes para pedidos de liberdade provisória)',
      'Nome e endereço de testemunhas de defesa (se for processo criminal em andamento)'
    ]
  },

  // ================= CONSUMIDOR E SUPERENDIVIDAMENTO (DPE) =================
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
  },

  // ================= DIREITOS HUMANOS, DOCUMENTAÇÃO, LGBTQIA+, MIGRANTES =================
  {
    id: 'retificacao_nome_genero_documentos',
    titulo: '2ª Via Gratuita de Certidões (RG/Nascimento) e Retificação de Nome e Gênero (Pessoas Trans)',
    termoJuridico: 'Retificação de Registro Civil / Isenção de Emolumentos Cartorários',
    esfera: 'DPE',
    publicos: ['lgbt_igualdade_racial', 'situacao_rua', 'baixa_renda_familia'],
    area: 'Direitos Humanos e Registro Civil',
    urgente: false,
    quandoProcurar:
      'Para obter gratuitamente a 2ª via de Certidão de Nascimento ou Casamento em qualquer cartório do Brasil, para corrigir erros de grafia no registro, para registro tardio de nascimento ou para alterar prenome e gênero de pessoas trans e travestis.',
    comoFunciona:
      'A Defensoria Estadual emite ofício de gratuidade para os cartórios de registro civil e orienta ou reúne gratuitamente todas as certidões necessárias para a alteração de nome e gênero.',
    documentosNecessarios: [
      'Documento de identificação atual (ou dados de onde foi registrado, como cidade, ano de nascimento e nome dos pais)',
      'Comprovante de residência (se tiver — pessoas em situação de rua são atendidas sem comprovante)'
    ]
  },
  {
    id: 'imigracao_refugio_povos_tradicionais',
    titulo: 'Regularização Migratória, Refúgio, Visto Humanitário e Direitos Indígenas/Quilombolas',
    termoJuridico: 'Assistência Jurídica Internacional, Migratória e de Comunidades Tradicionais',
    esfera: 'DPU',
    publicos: ['migrantes_indigenas_tradicionais', 'situacao_rua'],
    area: 'Migração, Refúgio e Comunidades Tradicionais',
    urgente: true,
    quandoProcurar:
      'Quando imigrantes ou refugiados precisam regularizar documentos na Polícia Federal, recorrer de multas migratórias ou indeferimento de refúgio no CONARE, solicitar naturalização, reunir família ou defender crianças migrantes desacompanhadas; e em demandas territoriais e previdenciárias de povos indígenas e quilombolas.',
    comoFunciona:
      'Por envolver a Polícia Federal, o Ministério da Justiça, a FUNAI e o INCRA, a Defensoria Pública da União (DPU) atua diretamente para proteger imigrantes (impedindo deportações ilegais) e comunidades tradicionais.',
    documentosNecessarios: [
      'Passaporte, documento do país de origem, Protocolo de Refúgio ou CRNM (mesmo vencidos, ou atendimento sem documentos em caso de perda/extravio)',
      'Notificação ou auto de infração da Polícia Federal / CONARE (se houver)'
    ]
  }
];
