/**
 * Máquina de Estados Finitos (Finite State Machine — FSM) e Árvore JSON de Decisão
 * Defensoras Populares — Design Cívico, Baixa Carga Cognitiva e Acessibilidade WCAG 2.1 AA
 *
 * Princípios aplicados:
 * 1. Interface de Passo Único: apenas uma pergunta principal centralizada por estado.
 * 2. Revelação Progressiva (Progressive Disclosure): os próximos nós só são gerados
 *    e renderizados com base no estado atual das respostas anteriores.
 * 3. Renderização Condicional Estrita: nenhum botão bloqueado, campo desabilitado ou
 *    etapa futura ocupa espaço visual no DOM antes de sua guarda ser satisfeita.
 */

export const INTRODUCAO_PROJETO = {
  selo: 'Orientação Cívica Gratuita • Jus Postulandi & Defensorias • Privacidade LGPD',
  titulo: 'Bem-vinda e bem-vindo ao Acesso à Justiça',
  subtitulo:
    'Um guia passo a passo, em linguagem simples e acessível, para orientar você sobre seus direitos, a rede de proteção (CRAS, CREAS e Casa da Mulher Brasileira), o atendimento gratuito nas Defensorias Públicas — sempre a primeira escolha quando disponível — e, como alternativa complementar em causas simples de Juizado Especial, o Jus Postulandi.',
  origemInstitucionalTitulo: '🏛️ Natureza do Projeto e Parcerias do Curso Defensoras Populares',
  origemInstitucionalTexto:
    'Este site é um protótipo acadêmico/comunitário desenvolvido no âmbito formativo do curso Defensoras Populares, relacionado às parcerias do Projeto Defensoras Populares e da rede Antes que Aconteça (Combate à Violência contra a Mulher), realizado pela Secretaria Nacional de Acesso à Justiça (SAJU) do Ministério da Justiça e Segurança Pública (MJSP), em parceria com a Fundação Oswaldo Cruz (Fiocruz — Coordenação de Cooperação Social e Instituto Nacional Fernandes Figueira / IFF), SUS (35 Anos), Ministério da Saúde e Governo do Brasil. Trata-se de iniciativa educativa e comunitária, não constituindo portal oficial do Ministério da Justiça.',
  funcaoTitulo: '🎯 Qual é a função deste projeto e seu olhar interseccional?',
  funcaoTexto:
    'Pensado para acolher mulheres cis, trans e travestis — incluindo proteção contra violência doméstica, política de gênero e transfóbica e acesso gratuito à retificação de nome e gênero — o Acesso à Justiça adota uma visão interseccional e abrangente: os demais perfis do guia (família, pensão, saúde/SUS, creche, moradia, segurança alimentar, catadoras, povos indígenas, quilombolas e defesa ambiental) também atravessam diretamente a vida das mulheres nos territórios, que são as mais impactadas pela sobrecarga de cuidado, pela insegurança alimentar e pelos desastres socioambientais. Em 5 passos simples, o sistema indica o órgão certo (DPE, DPU, MP, órgãos ambientais ou Jus Postulandi), localiza a unidade mais próxima e entrega o checklist pronto para WhatsApp ou PDF.',
  intencoesTitulo: '🤝 Nossas intenções e compromissos cívicos',
  intencoes: [
    {
      icone: '⚖️',
      titulo: 'Democratizar o Acesso à Justiça e a Autonomia Cidadã',
      texto:
        'Efetivar o direito constitucional à assistência jurídica integral e gratuita (CF/88 art. 5º, LXXIV e art. 134) e esclarecer o Jus Postulandi, traduzindo o "juridiquês" em orientações claras para todas as pessoas.'
    },
    {
      icone: '🛡️',
      titulo: 'Proteger Vítimas e Evitar Revitimização',
      texto:
        'Informar leis de proteção, prazos críticos, contatos, locais e canais seguros de denúncia digital (como o OGES/DPU e Ouvidorias), a fim de facilitar e simplificar a indicação de informações.'
    },
    {
      icone: '🌿',
      titulo: 'Dar Voz à Natureza como Sujeito de Direitos',
      texto:
        'Reconhecer a Natureza como sujeito de direitos próprios, de valor intrínseco, coletivo e atemporal (CF/88 art. 225 — direito a um meio ambiente ecologicamente equilibrado), orientando com segurança quem presencia um problema ambiental sobre o que fazer, como produzir provas e qual órgão tem o dever de fiscalizar e responder.'
    },
    {
      icone: '✊',
      titulo: 'Incluir Pessoas Historicamente e Socialmente Excluídas',
      texto:
        'Acolher com dignidade e linguagem acessível grupos historicamente marginalizados — mulheres cis, trans e travestis, população negra, povos indígenas, comunidades quilombolas e tradicionais, pessoas em situação de rua, catadoras e catadores, migrantes, pessoas idosas, com deficiência e famílias em vulnerabilidade — enfrentando barreiras estruturais para que a Justiça alcance todos os territórios (CF/88 arts. 3º e 5º).'
    }
  ],
  tecnologiaELgpd: {
    titulo: '⚙️ Informações Tecnológicas, Licenças de Uso e Privacidade (LGPD)',
    resumo:
      'Transparência técnica sobre proteção de dados (LGPD), acessibilidade digital, funcionamento offline (PWA) e licenças das tecnologias abertas utilizadas neste projeto.',
    itens: [
      {
        icone: '🔒',
        titulo: 'Conformidade LGPD e Privacidade Absoluta (Lei nº 13.709/2018)',
        html:
          'Este projeto <strong>não coleta, não armazena e não compartilha</strong> dados pessoais, CEP, relatos ou escolhas em nenhum servidor. Todos os links externos utilizam política estrita <code>no-referrer</code> para impedir que outros sites identifiquem sua navegação dentro deste guia, e você pode limpar sua sessão em 1 toque.'
      },
      {
        icone: '📡',
        titulo: 'Inclusão Digital, Acessibilidade (WCAG 2.1 AA) e Modo Offline (PWA)',
        html:
          'Projetado conforme diretrizes <strong>WCAG 2.1 AA</strong>, com leitura em voz alta, alto contraste, ajuste de fonte, redução de animações e arquitetura <strong>Progressive Web App (PWA)</strong> com funcionamento 100% offline para territórios rurais, ribeirinhos, quilombolas e indígenas.'
      },
      {
        icone: '🗺️',
        titulo: 'Políticas de Uso e Licenças de Tecnologias Abertas',
        html:
          'Dados cartográficos &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Contribuidores do OpenStreetMap</a> (sob licença <a href="https://opendatacommons.org/licenses/odbl/" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">ODbL</a>), em estrita conformidade com as políticas dos servidores voluntários do OpenStreetMap (<a href="https://operations.osmfoundation.org/policies/tiles/" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">OSMF Tile Usage Policy</a> e <a href="https://operations.osmfoundation.org/policies/nominatim/" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Nominatim Usage Policy</a>: máx. 1 req/s, cache de sessão, carregamento sob demanda e zero autocomplete). Biblioteca de mapa <a href="https://leafletjs.com/" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Leaflet</a> (licença BSD-2-Clause). Malha municipal oficial via <a href="https://servicodados.ibge.gov.br/api/docs/localidades" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">API de Localidades do IBGE</a> (Dados Abertos Governamentais). Consulta de CEP via <a href="https://viacep.com.br/" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">ViaCEP</a> (com validação prévia de 8 dígitos e cache).'
      }
    ]
  },
  comoFunciona: [
    '1. Escolha quem precisa de ajuda (Público-alvo ou Natureza)',
    '2. Escolha o tipo de ação ou situação jurídica',
    '3.1 Localize a Defensoria, MP ou Órgão Ambiental mais próximo (GPS, CEP ou 5.570 cidades)',
    '3.2 Acesse canais digitais de denúncia, observatórios e Jus Postulandi',
    '4. Separe os documentos no checklist e escreva o rascunho do seu relato',
    '5. Revise o resultado final pronto na tela e envie pelo WhatsApp ou baixe em PDF Seguro'
  ],
  odsOnu: {
    titulo: '🌍 Alinhamento aos Objetivos de Desenvolvimento Sustentável da ONU (Agenda 2030 — Justiça & Meio Ambiente)',
    resumo:
      'Este projeto contribui diretamente para a Agenda 2030 das Nações Unidas (ONU), integrando o acesso igualitário à Justiça (ODS 16) à defesa dos direitos ambientais, climáticos e dos ecossistemas (ODS 6, 13, 14 e 15):',
    metas: [
      {
        codigo: 'ODS 16 • Metas 16.3, 16.6, 16.9 e 16.10',
        titulo: 'Paz, Justiça e Instituições Eficazes',
        texto:
          'Garantir igualdade de acesso à Justiça para todas as pessoas, instituições transparentes (Defensorias, MP e Ouvidorias), identidade legal gratuita (certidões/CPF) e acesso público à informação jurídica.'
      },
      {
        codigo: 'ODS 6 e ODS 14 • Águas e Vida na Água',
        titulo: 'Água Potável, Saneamento e Proteção de Rios, Mangues e Oceanos',
        texto:
          'Facilitar denúncias contra poluição hídrica, esgoto irregular, contaminação por agrotóxicos/rejeitos e pesca predatória junto à ANA, IBAMA, MP e Órgãos Ambientais Estaduais.'
      },
      {
        codigo: 'ODS 13 e ODS 15 • Clima e Vida Terrestre',
        titulo: 'Ação Climática, Florestas, Biomas e Combate a Crimes Ambientais',
        texto:
          'Apoiar o combate ao desmatamento, queimadas, garimpo ilegal e tráfico de fauna silvestre (IBAMA, ICMBio, OGES/DPU e MPF 4ª CCR), além de orientar comunidades atingidas por desastres climáticos e barragens.'
      },
      {
        codigo: 'ODS 5 e ODS 10 • Igualdade e Justiça Climática',
        titulo: 'Igualdade de Gênero e Redução das Desigualdades',
        texto:
          'Fortalecer a proteção de mulheres vítimas de violência (ODS 5) e combater o racismo ambiental e barreiras enfrentadas por povos indígenas, quilombolas, idosos, PcDs, migrantes e pessoas de baixa renda (ODS 10).'
      }
    ],
    urlOficial: 'https://brasil.un.org/pt-br/sdgs/16'
  }
};

/**
 * Guia de Acesso Autônomo à Justiça: Jus Postulandi e PJe (Processo Judicial Eletrônico)
 */
export const JUS_POSTULANDI_PJE_INFO = {
  titulo: '🧑‍⚖️ Jus Postulandi e Sistemas Digitais (PJe, eproc, e-SAJ e PROJUDI): Quando agir SEM advogado',
  resumo:
    'A Defensoria Pública gratuita (DPE/DF ou DPU — Disque 129) deve ser SEMPRE a sua primeira escolha sempre que disponível, pois garante defesa técnica especializada sem custo. O Jus Postulandi (direito previsto em lei de ingressar com pedido sem advogado em causas específicas e simples de Juizado Especial ou Justiça do Trabalho) deve ser tratado apenas como alternativa complementar quando não houver atendimento rápido ou em demandas simples de pequeno valor.',
  alertaRiscos: {
    titulo: '⚠️ Atenção Transparente: Riscos Reais de Agir Sem Advogado (Jus Postulandi)',
    prioridadeDefensoria:
      'Sempre que possível, procure primeiro a Defensoria Pública gratuita (Disque 129) ou um Núcleo de Prática Jurídica (NPJ). A assistência técnica gratuita protege você contra erros processuais irreversíveis.',
    riscos: [
      {
        icone: '📄',
        titulo: 'Risco de indeferimento ou extinção da petição',
        texto:
          'Pedidos mal formulados, dirigidos ao juízo errado ou sem provas mínimas podem ser indeferidos de imediato ou extintos sem resolver o seu problema.'
      },
      {
        icone: '⏳',
        titulo: 'Risco de perda de prazo ou de audiência',
        texto:
          'Quem atua sozinho precisa acompanhar intimações nos sistemas eletrônicos (PJe, eproc, e-SAJ, PROJUDI). Perder um prazo de resposta, de juntada de provas ou faltar a uma audiência pode levar ao arquivamento ou à condenação.'
      },
      {
        icone: '🔒',
        titulo: 'Risco de derrota definitiva (Coisa Julgada)',
        texto:
          'Se o juiz julgar o mérito do seu pedido como improcedente e a decisão transitar em julgado (derrota definitiva), forma-se a coisa julgada (CPC, art. 502): em regra, você NÃO poderá entrar novamente com a mesma ação, mesmo que depois consiga novas provas ou advogado.'
      },
      {
        icone: '⚖️',
        titulo: 'Desequilíbrio técnico frente à outra parte',
        texto:
          'Bancos, planos de saúde, grandes empresas e órgãos públicos sempre atuam com advogados especialistas. Agir sem defesa técnica contra eles aumenta o risco de acordos desfavoráveis ou perda de direitos.'
      }
    ]
  },
  situacoesTitulo: '📌 Situações em que a lei permite postular diretamente sem advogado:',
  situacoes: [
    {
      icone: '🏛️',
      titulo: 'Juizados Especiais Cíveis Estaduais (até 20 salários mínimos)',
      lei: 'Lei nº 9.099/1995, art. 9º',
      texto:
        'Causas de até 20 salários mínimos na 1ª instância (ex.: cobranças indevidas, corte de água/luz, negativação no SPC/Serasa, problemas de consumo e pequenas causas). Atenção: para recorrer da sentença ou em causas de 20 a 40 salários mínimos, a lei exige advogado ou Defensor Público.'
    },
    {
      icone: '🇧🇷',
      titulo: 'Juizados Especiais Federais — JEF (até 60 salários mínimos)',
      lei: 'Lei nº 10.259/2001, art. 10',
      texto:
        'Ações na 1ª instância contra o INSS, União ou Caixa Econômica Federal até 60 salários mínimos (ex.: BPC/LOAS, auxílio-doença, aposentadoria, salário-maternidade, FGTS). Para recurso à Turma Recursal, é obrigatório advogado ou DPU.'
    },
    {
      icone: '🏙️',
      titulo: 'Juizados Especiais da Fazenda Pública (até 60 salários mínimos)',
      lei: 'Lei nº 12.153/2009',
      texto:
        'Pedidos contra Municípios e Estados até 60 salários mínimos (conforme regras de atermação do Tribunal do seu Estado).'
    },
    {
      icone: '👷',
      titulo: 'Justiça do Trabalho (Varas do Trabalho e TRTs)',
      lei: 'CLT, art. 791 e Súmula 425 do TST',
      texto:
        'Trabalhadores podem ajuizar reclamação trabalhista e atuar nas Varas do Trabalho e nos Tribunais Regionais do Trabalho (TRT) sem advogado. Não se aplica a recursos para o TST nem a mandado de segurança/ação rescisória.'
    },
    {
      icone: '🕊️',
      titulo: 'Habeas Corpus (Contra Prisão Ilegal ou Abuso)',
      lei: 'CF/88 art. 5º, LXVIII e CPP art. 654',
      texto:
        'Qualquer pessoa pode impetrar Habeas Corpus em favor de si mesma ou de outra pessoa contra prisão ilegal ou ameaça à liberdade de locomoção, sem advogado e sem custas.'
    },
    {
      icone: '💜',
      titulo: 'Medidas Protetivas de Urgência e Pedido Inicial de Alimentos',
      lei: 'Lei nº 11.340/2006 (art. 19) e Lei nº 5.478/1968 (art. 2º)',
      texto:
        'Em situações urgentes, a vítima de violência doméstica pode pedir medidas protetivas diretamente na delegacia ou juízo, e a parte pode pedir alimentos pessoalmente — embora o apoio gratuito da Defensoria Pública seja sempre recomendado para a condução técnica do processo.'
    }
  ],
  pjeTitulo: '💻 Como acessar a Justiça pelo PJe (Processo Judicial Eletrônico)',
  pjeProcessosTitulo: '📂 Exemplos de processos que você pode abrir pelo PJe via Jus Postulandi:',
  pjeProcessosLista: [
    'Consumidor e Pequenas Causas (Juizado Especial Cível — até 20 SM): cobrança indevida, nome sujo indevidamente no SPC/Serasa, corte abusivo de água/luz/internet, produto com defeito ou não entregue, atraso/cancelamento de voo e danos morais/materiais simples.',
    'INSS, Caixa e União (Juizado Especial Federal — até 60 SM): BPC/LOAS negado, auxílio-doença/aposentadoria por incapacidade, aposentadoria urbana ou rural, salário-maternidade, pensão por morte, Seguro-Defeso, Bolsa Família e fraudes/saques de FGTS.',
    'Município e Estado (Juizado da Fazenda Pública — até 60 SM): restituição de taxas indevidas e pedidos simples contra órgãos municipais ou estaduais dentro do teto legal.',
    'Trabalhista (PJe-JT — 1ª instância e TRT): salários atrasados, verbas rescisórias, férias, 13º, horas extras, FGTS não depositado e reconhecimento de vínculo.',
    'Urgências: Habeas Corpus contra prisão ilegal (qualquer tribunal), Medidas Protetivas de Urgência (Lei Maria da Penha) e pedido inicial de pensão alimentícia.'
  ],
  pjeDiferencaEstadosTitulo: '🗺️ O PJe é diferente para cada Estado e para o DF?',
  pjeDiferencaEstadosTexto:
    'Sim! Não existe um único site do PJe para todo o Brasil: cada Tribunal de Justiça (TJ de cada Estado e do DF), cada Tribunal Regional Federal (TRF1 a TRF6) e cada Tribunal Regional do Trabalho (TRT) possui seu próprio endereço do PJe — e alguns estados utilizam sistemas próprios (como eproc no RS/SC/TO/MG/TRF4/TRF2, e-SAJ em SP/CE/MS/AL/AC/AM e PROJUDI no PR/GO). Para facilitar, o CNJ criou o Portal Unificado Jus.br (com login Gov.br) que reúne serviços dos tribunais.',
  pjeRequisitos: [
    'Cadastro Prévio Obrigatório ou Certificado Digital: Para protocolar e assinar petições diretamente no sistema PJe (Jus Postulandi), é obrigatório realizar cadastro prévio validado no Tribunal competente (ou via conta Gov.br Ouro/Prata, quando habilitada pelo tribunal) OU possuir Certificado Digital padrão ICP-Brasil (e-CPF A1 ou A3).',
    'Não tem Certificado Digital? Use a Atermação Gratuita: Nos Juizados Especiais (Estaduais, Federais e do Trabalho), você não precisa ter certificado digital para começar! Basta procurar o setor de Atermação Presencial no fórum ou a Atermação Online / Balcão Virtual no site do Tribunal: um servidor reduz seu relato a termo e protocola gratuitamente no PJe por você.',
    'Acompanhamento de Prazos: Ao atuar sem advogado (Jus Postulandi), acompanhe sempre as intimações pelo portal do PJe ou pelo Portal Jus.br para não perder audiências ou prazos de recurso (quando passará a precisar de Defensor Público ou advogado).'
  ],
  pjeUrlOficial: 'https://www.cnj.jus.br/programas-e-acoes/processo-judicial-eletronico-pje/',
  pjeAjudaUrl: 'https://docs.pje.jus.br/',
  jusBrUrl: 'https://www.jus.br/'
};

/**
 * Guia comparativo dos 4 principais sistemas digitais judiciais usados no Brasil para Jus Postulandi
 * (PJe, eproc, e-SAJ e PROJUDI) — informações de uso, acesso e estados onde operam.
 */
export const SISTEMAS_JUDICIAIS_INFO = [
  {
    id: 'pje',
    nome: 'PJe — Processo Judicial Eletrônico (CNJ)',
    icone: '⚖️',
    esferaResumo: '100% da Justiça do Trabalho (TRTs) • TRF1, TRF3 e TRF5 • Maioria dos TJs do Nordeste, Norte e Centro-Oeste',
    estadosUso:
      'Justiça Estadual/Juizados: AP, BA (convivência), CE (transição), DF (TJDFT), ES, MA, MG (convivência com eproc), MT, PA, PB, PE, PI, RJ (convivência com eproc), RN, RO e SE. Justiça Federal (JEF): TRF1 (AC, AM, AP, BA, DF, GO, MA, MT, PA, PI, RO, RR, TO), TRF3 (SP, MS) e TRF5 (AL, CE, PB, PE, RN, SE). Justiça do Trabalho: todos os 27 Estados + DF (PJe-JT).',
    comoAcessar:
      'Permite login por senha em certos cenários, mas o acesso sem certificado digital costuma ter restrições (como não visualizar autos em segredo de justiça ou exigir validação prévia). A exigência de certificado digital (e-CPF + PJeOffice Pro) para assinatura e peticionamento varia conforme a configuração de cada tribunal.',
    exigeCertificado: 'Varia por tribunal: login por senha tem restrições; assinatura/peticionamento costuma exigir e-CPF ICP-Brasil (ou validação/atermação conforme regra local).',
    urlAcessoDownload: 'https://www.pje.jus.br/wiki/index.php/PJeOffice',
    labelAcessoDownload: '⬇️ Download PJeOffice Pro / Acesso PJe',
    urlAjuda: 'https://docs.pje.jus.br/',
    labelAjuda: '📖 Ajuda Documentada PJe (CNJ)'
  },
  {
    id: 'eproc',
    nome: 'eproc — Sistema Eletrônico (Origem TRF4 / Em expansão nacional)',
    icone: '⚡',
    esferaResumo: 'TRF2 (RJ/ES), TRF4 (RS/SC/PR) e TRF6 (MG) • TJs do Sul, TO e grandes tribunais em implantação/transição',
    estadosUso:
      'Justiça Estadual/Juizados: RS (TJRS), SC (TJSC), TO (TJTO), MG (TJMG — 1º e 2º Grau em convivência com PJe), SP (TJSP — implantação gradual com e-SAJ), RJ (TJRJ — transição com PJe), PR (TJPR — transição com PROJUDI), AC (TJAC — transição com e-SAJ) e acordos de implantação em AL, BA, MS e SE. Justiça Federal (JEF): TRF2 (RJ, ES), TRF4 (RS, SC, PR) e TRF6 (MG).',
    comoAcessar:
      'Em várias implementações, permite acesso com login e senha (muitas vezes com autenticação em dois fatores) e cadastro como parte sem advogado quando o tribunal habilita essa modalidade — sempre com regras próprias de cadastro e acesso conforme o perfil do usuário (ex.: eproc do TJMG, TRF2, TRF4, TRF6 e TJSP).',
    exigeCertificado: 'Depende do tribunal e perfil: várias implementações aceitam login/senha (com 2FA) quando o tribunal habilita cadastro como parte/sem advogado.',
    urlAcessoDownload: 'https://eproc.trf4.jus.br/eproc2trf4/',
    labelAcessoDownload: '🌐 Acesso Web eproc (sem download)',
    urlAjuda: 'https://www.trf4.jus.br/trf4/controlador.php?acao=pagina_visualizar&id_pagina=2144',
    labelAjuda: '📖 Manuais e Ajuda Oficial eproc'
  },
  {
    id: 'esaj',
    nome: 'e-SAJ — Sistema de Automação da Justiça',
    icone: '🏛️',
    esferaResumo: 'Justiça Estadual e Juizados Especiais em SP, AM, CE, MS, AL e AC (alguns em transição para eproc/PJe)',
    estadosUso:
      'Justiça Estadual/Juizados: SP (TJSP — acervo e Juizados em convivência com eproc), AM (TJAM — varas cíveis), AC (TJAC — transição com eproc), AL (TJAL — transição), CE (TJCE — convivência com PJe) e MS (TJMS — transição com eproc).',
    comoAcessar:
      'O peticionamento eletrônico em muitos tribunais exige certificado digital (e-CPF/e-CNPJ) com extensão Web Signer, embora o acesso e as regras para a parte sem advogado dependam do tribunal e da via utilizada (como portais específicos de Juizado Especial / peticionamento JEC).',
    exigeCertificado: 'Em muitos tribunais exige e-CPF/e-CNPJ no peticionamento eletrônico; regras para parte sem advogado variam conforme o tribunal e o portal de Juizado Especial.',
    urlAcessoDownload: 'https://esaj.tjsp.jus.br/esaj/portal.do?servico=740000',
    labelAcessoDownload: '🌐 Portal e-SAJ / Web Signer (TJSP)',
    urlAjuda: 'https://www.tjsp.jus.br/PeticionamentoEletronico',
    labelAjuda: '📖 Ajuda Documentada e-SAJ'
  },
  {
    id: 'projudi',
    nome: 'PROJUDI — Processo Judicial Digital (Juizados Especiais)',
    icone: '📂',
    esferaResumo: 'Juizados Especiais Estaduais no PR, GO, RR, AM e BA (em substituição gradual por eproc/PJe)',
    estadosUso:
      'Justiça Estadual/Juizados: PR (TJPR — amplamente usado nos Juizados, em transição para eproc), GO (TJGO — sistema principal dos Juizados e 1º grau), RR (TJRR — 1º grau e Juizados), AM (TJAM — Juizados Especiais) e BA (TJBA — Juizados Especiais).',
    comoAcessar:
      'Muito usado em Juizados Especiais, o PROJUDI costuma exigir cadastro presencial prévio na secretaria do fórum/juizado OU certificado digital (e-CPF) para acesso e assinatura, conforme a regra de cada tribunal.',
    exigeCertificado: 'Costuma exigir cadastro presencial na secretaria do fórum/juizado OU certificado digital para acesso e assinatura, conforme regra do tribunal.',
    urlAcessoDownload: 'https://projudi.tjpr.jus.br/projudi/',
    labelAcessoDownload: '🌐 Acesso Web PROJUDI (ex.: TJPR)',
    urlAjuda: 'https://www.tjpr.jus.br/projudi',
    labelAjuda: '📖 Ajuda e Manuais PROJUDI'
  }
];

/**
 * Guia Colapsável: Como conseguir seu Certificado Digital e se cada sistema o exige
 */
export const GUIA_CERTIFICADO_DIGITAL_SISTEMAS = {
  titulo: '🔐 Certificado Digital: Cada sistema exige? Passo a passo para emitir e relação com o seu local',
  resumo:
    'Atenção: NÃO é possível abrir uma ação sem advogado e sem certificado digital em todos esses 4 sistemas indiscriminadamente. Isso depende tanto da regra legal do tipo de ação (como o Jus Postulandi nos Juizados Especiais dentro dos tetos legais e na Justiça do Trabalho) quanto da configuração específica de cada tribunal para cada sistema. Veja como funciona na prática:',
  porSistema: [
    { sistema: 'eproc', exige: 'Depende do tribunal (login/senha + 2FA em vários)', detalhe: 'Em várias implementações, permite acesso com login e senha (muitas vezes com autenticação em dois fatores) e cadastro como parte sem advogado quando o tribunal habilita essa modalidade (ex.: TJMG no 1º e 2º Grau com regras próprias por perfil).' },
    { sistema: 'PJe', exige: 'Varia por tribunal (senha tem restrições)', detalhe: 'Permite login por senha em certos cenários, mas o acesso sem certificado digital costuma ter restrições (como não visualizar autos em segredo de justiça ou exigir validação prévia), e a exigência de certificado para assinatura/peticionamento varia conforme o tribunal.' },
    { sistema: 'e-SAJ', exige: 'Exige em muitos tribunais (varia por via/JEC)', detalhe: 'O peticionamento eletrônico em muitos tribunais exige certificado digital (e-CPF/e-CNPJ), embora o acesso e as regras para a parte sem advogado dependam do tribunal e da via utilizada (como portais específicos de Juizado Especial).' },
    { sistema: 'PROJUDI', exige: 'Cadastro presencial na secretaria OU certificado', detalhe: 'Muito usado em Juizados Especiais, costuma exigir cadastro presencial na secretaria ou certificado digital para acesso e assinatura, conforme a regra do tribunal.' }
  ],
  relacaoLocalUsuario: {
    titulo: '📍 Qual é a relação entre o Certificado Digital e o local onde você mora?',
    pontos: [
      {
        icone: '🗺️',
        titulo: '1. Cada Tribunal (TJ/TRF) define suas próprias regras de acesso',
        texto:
          'Mesmo quando um sistema permite entrar sem certificado digital, abrir ação sem advogado só é cabível nos casos permitidos em lei (Juizados Especiais dentro do teto legal, Justiça do Trabalho nos limites do jus postulandi, etc.) e conforme a configuração do tribunal do seu Estado (ex.: cadastro presencial no PROJUDI, habilitação de perfil no eproc, restrições do PJe sem certificado ou portais específicos de JEC no e-SAJ).'
      },
      {
        icone: '🇧🇷',
        titulo: '2. Emissão regional, mas validade nacional',
        texto:
          'O certificado digital e-CPF ICP-Brasil tem validade em todo o Brasil (MP nº 2.200-2/2001). Não importa em qual cidade ou Estado você emitiu — ele funciona em qualquer Tribunal (TJ, TRF ou TRT) do país.'
      },
      {
        icone: '🏘️',
        titulo: '3. Cidades pequenas, zona rural ou sem posto presencial (AR)',
        texto:
          'Se o tribunal do seu Estado exigir certificado digital e você morar longe da capital: caso possua CNH ou biometria cadastrada na Justiça Eleitoral (TSE), a validação pode ser feita 100% online por videoconferência. Se não tiver biometria no TSE/CNH, será necessário comparecer a uma Autoridade de Registro (AR) presencial (em cartórios, associações comerciais ou escritórios contábeis) — ou buscar atendimento gratuito na Defensoria Pública (Disque 129) ou no balcão/atermação do fórum da sua comarca.'
      }
    ]
  },
  passoAPassoEmissao: [
    '1. Verifique a regra do Tribunal do seu Estado (TJ/TRF) e se a sua ação admite Jus Postulandi em lei: confirme se o tribunal exige certificado digital, cadastro presencial na secretaria ou se aceita login/senha ou portal próprio de Juizado Especial.',
    '2. Escolha o tipo de e-CPF: prefira o modelo A1 (arquivo digital instalado no computador ou celular, validade de 1 ano, mais barato e simples) ou A3 (token USB/cartão/nuvem, validade de 1 a 3 anos).',
    '3. Separe os documentos obrigatórios: CPF regular na Receita Federal, documento oficial com foto (RG, CNH ou CIN) e comprovante de residência atualizado (caso solicitado).',
    '4. Contrate uma Autoridade Certificadora (AC) credenciada na ICP-Brasil e agende a validação de identidade: por videoconferência (se tiver CNH ou biometria no TSE) ou presencialmente em uma Autoridade de Registro (AR) próxima à sua cidade.',
    '5. Instale o certificado e as Cadeias da ICP-Brasil: após a aprovação, baixe seu certificado e, se o navegador ou assinador pedir os certificados raiz, instale as cadeias oficiais no repositório do ITI (cadeias-da-icp-brasil) junto com o assinador do sistema do seu Estado (ex.: PJeOffice Pro no PJe ou Web Signer no e-SAJ).'
  ],
  comoConseguir: [
    {
      icone: '🆓',
      titulo: '1. Conta Gov.br (Nível Prata ou Ouro — Gratuito, onde habilitado)',
      texto:
        'A conta Gov.br Prata ou Ouro oferece assinatura eletrônica avançada gratuita (Lei nº 14.063/2020), aceita no Portal Jus.br (CNJ) e nos tribunais que habilitam essa integração (verifique se o tribunal do seu Estado aceita para o tipo de peticionamento desejado).',
      url: 'https://www.gov.br/governodigital/pt-br/identidade/conta-gov-br',
      urlLabel: 'Criar / Elevar conta Gov.br (Gratuito)'
    },
    {
      icone: '🏛️',
      titulo: '2. Atendimento Presencial / Atermação no Juizado ou Defensoria Pública',
      texto:
        'Quando a lei permite atuar sem advogado mas o sistema do tribunal exige certificado digital ou cadastro presencial na secretaria (como ocorre em vários portais e-SAJ, PJe e PROJUDI), procure a secretaria/atermação do Juizado Especial da sua comarca ou a Defensoria Pública gratuita (Disque 129).',
      url: 'https://www.jus.br/',
      urlLabel: 'Acessar Portal Unificado Jus.br (CNJ)'
    },
    {
      icone: '💳',
      titulo: '3. Certificado Digital ICP-Brasil (e-CPF A1 ou A3 — Pago) e Cadeias Oficiais',
      texto:
        'Para peticionar diretamente em portais que exigem ICP-Brasil: escolha uma Autoridade Certificadora credenciada, emita o e-CPF A1 (1 ano, arquivo digital) ou A3 (1 a 3 anos, token/nuvem), faça a validação por videoconferência (com CNH/TSE) ou presencial em uma AR, e consulte o repositório oficial do ITI para baixar as Cadeias da ICP-Brasil.',
      url: 'https://www.gov.br/iti/pt-br/assuntos/repositorio/cadeias-da-icp-brasil',
      urlLabel: 'Repositório Oficial — Cadeias da ICP-Brasil (ITI)'
    }
  ]
};

/**
 * Conexão Geográfica (UF do Usuário -> Sistemas Judiciais Estaduais, Federais e Trabalhistas)
 * Todos os 26 Estados + Distrito Federal com links oficiais (.jus.br) e orientação prática de Jus Postulandi.
 */
export const SISTEMA_JUDICIAL_POR_UF = {
  AC: {
    estado: 'Acre',
    tjSigla: 'TJAC',
    tjSistemas: 'e-SAJ e eproc (em transição)',
    tjUrl: 'https://www.tjac.jus.br/',
    trfSigla: 'TRF1',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf1.jus.br/',
    dicaAcesso: 'No TJAC, os Juizados Especiais usam e-SAJ/eproc com Atermação gratuita; na Justiça Federal (INSS/Caixa), o JEF opera no PJe do TRF1.'
  },
  AL: {
    estado: 'Alagoas',
    tjSigla: 'TJAL',
    tjSistemas: 'e-SAJ (com implantação do eproc)',
    tjUrl: 'https://www.tjal.jus.br/',
    trfSigla: 'TRF5',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf5.jus.br/',
    dicaAcesso: 'No TJAL, utilize a Atermação dos Juizados Especiais (e-SAJ/eproc); para causas federais (INSS/Caixa), utilize o PJe / Atermação do TRF5.'
  },
  AP: {
    estado: 'Amapá',
    tjSigla: 'TJAP',
    tjSistemas: 'PJe (Justiça Estadual e Juizados)',
    tjUrl: 'https://www.tjap.jus.br/',
    trfSigla: 'TRF1',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf1.jus.br/',
    dicaAcesso: 'Tanto a Justiça Estadual (TJAP) quanto a Federal (TRF1) operam no PJe, com Atermação gratuita nos Juizados Especiais.'
  },
  AM: {
    estado: 'Amazonas',
    tjSigla: 'TJAM',
    tjSistemas: 'PROJUDI (Juizados Especiais) e e-SAJ (Varas Cíveis)',
    tjUrl: 'https://www.tjam.jus.br/',
    trfSigla: 'TRF1',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf1.jus.br/',
    dicaAcesso: 'No Amazonas, os Juizados Especiais Estaduais usam PROJUDI (com Atermação no TJAM), as varas cíveis usam e-SAJ e a Justiça Federal usa PJe (TRF1).'
  },
  BA: {
    estado: 'Bahia',
    tjSigla: 'TJBA',
    tjSistemas: 'PJe e PROJUDI (Juizados) — adesão ao eproc',
    tjUrl: 'https://www.tjba.jus.br/',
    trfSigla: 'TRF1',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf1.jus.br/',
    dicaAcesso: 'Na Bahia, os Juizados Especiais Estaduais utilizam PROJUDI e PJe (com Balcão Virtual/Atermação do TJBA); na Justiça Federal (INSS/Caixa), usa-se PJe (TRF1).'
  },
  CE: {
    estado: 'Ceará',
    tjSigla: 'TJCE',
    tjSistemas: 'PJe e e-SAJ (convivência)',
    tjUrl: 'https://www.tjce.jus.br/',
    trfSigla: 'TRF5',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf5.jus.br/',
    dicaAcesso: 'No Ceará, o TJCE opera com PJe (novos processos/Juizados) e acervo no e-SAJ; na Justiça Federal, o JEF funciona no PJe do TRF5.'
  },
  DF: {
    estado: 'Distrito Federal',
    tjSigla: 'TJDFT',
    tjSistemas: 'PJe (Justiça do DF e Juizados Especiais)',
    tjUrl: 'https://www.tjdft.jus.br/',
    trfSigla: 'TRF1',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf1.jus.br/',
    dicaAcesso: 'No DF, tanto o TJDFT (que oferece Atermação Online gratuita) quanto a Justiça Federal (TRF1) utilizam o PJe.'
  },
  ES: {
    estado: 'Espírito Santo',
    tjSigla: 'TJES',
    tjSistemas: 'PJe (Justiça Estadual e Juizados)',
    tjUrl: 'https://www.tjes.jus.br/',
    trfSigla: 'TRF2',
    trfSistema: 'eproc (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf2.jus.br/',
    dicaAcesso: 'No Espírito Santo, os Juizados Estaduais usam PJe (TJES) e a Justiça Federal (INSS/Caixa/União) utiliza o eproc (TRF2 — sem exigir Java).'
  },
  GO: {
    estado: 'Goiás',
    tjSigla: 'TJGO',
    tjSistemas: 'PROJUDI (Juizados Especiais e 1º Grau)',
    tjUrl: 'https://www.tjgo.jus.br/',
    trfSigla: 'TRF1',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf1.jus.br/',
    dicaAcesso: 'Em Goiás, a Justiça Estadual e os Juizados Especiais utilizam o PROJUDI (com Atermação no TJGO), enquanto a Justiça Federal utiliza o PJe (TRF1).'
  },
  MA: {
    estado: 'Maranhão',
    tjSigla: 'TJMA',
    tjSistemas: 'PJe (Justiça Estadual e Juizados)',
    tjUrl: 'https://www.tjma.jus.br/',
    trfSigla: 'TRF1',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf1.jus.br/',
    dicaAcesso: 'No Maranhão, tanto o TJMA quanto o TRF1 (Justiça Federal) operam integralmente no PJe, com Atermação gratuita nos Juizados.'
  },
  MT: {
    estado: 'Mato Grosso',
    tjSigla: 'TJMT',
    tjSistemas: 'PJe (Justiça Estadual e Juizados)',
    tjUrl: 'https://www.tjmt.jus.br/',
    trfSigla: 'TRF1',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf1.jus.br/',
    dicaAcesso: 'Em Mato Grosso, tanto o TJMT (Juizados Especiais) quanto a Justiça Federal (TRF1) utilizam o PJe com Atermação gratuita.'
  },
  MS: {
    estado: 'Mato Grosso do Sul',
    tjSigla: 'TJMS',
    tjSistemas: 'e-SAJ (com implantação do eproc)',
    tjUrl: 'https://www.tjms.jus.br/',
    trfSigla: 'TRF3',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf3.jus.br/',
    dicaAcesso: 'Em MS, os Juizados Especiais Estaduais usam e-SAJ/eproc (TJMS) e a Justiça Federal (INSS/Caixa) usa o PJe do TRF3.'
  },
  MG: {
    estado: 'Minas Gerais',
    tjSigla: 'TJMG',
    tjSistemas: 'eproc e PJe (convivência nos Juizados e Varas)',
    tjUrl: 'https://www.tjmg.jus.br/',
    trfSigla: 'TRF6',
    trfSistema: 'eproc (Justiça Federal / JEF — principal)',
    trfUrl: 'https://portal.trf6.jus.br/',
    dicaAcesso: 'Em Minas Gerais, o TJMG opera com eproc e PJe (Atermação Online disponível no portal) e a Justiça Federal (TRF6) utiliza o eproc (direto no navegador, sem Java).'
  },
  PA: {
    estado: 'Pará',
    tjSigla: 'TJPA',
    tjSistemas: 'PJe (Justiça Estadual e Juizados)',
    tjUrl: 'https://www.tjpa.jus.br/',
    trfSigla: 'TRF1',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf1.jus.br/',
    dicaAcesso: 'No Pará, o TJPA (Juizados Especiais) e a Justiça Federal (TRF1) operam no PJe com opção de Atermação gratuita.'
  },
  PB: {
    estado: 'Paraíba',
    tjSigla: 'TJPB',
    tjSistemas: 'PJe (Justiça Estadual e Juizados)',
    tjUrl: 'https://www.tjpb.jus.br/',
    trfSigla: 'TRF5',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf5.jus.br/',
    dicaAcesso: 'Na Paraíba, tanto os Juizados Especiais Estaduais (TJPB) quanto os Federais (TRF5) operam no PJe.'
  },
  PR: {
    estado: 'Paraná',
    tjSigla: 'TJPR',
    tjSistemas: 'PROJUDI e eproc (em transição gradual)',
    tjUrl: 'https://www.tjpr.jus.br/',
    trfSigla: 'TRF4',
    trfSistema: 'eproc (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf4.jus.br/',
    dicaAcesso: 'No Paraná, os Juizados Especiais Estaduais usam PROJUDI (em transição para o eproc no TJPR) e a Justiça Federal (INSS/Caixa) utiliza o eproc (TRF4).'
  },
  PE: {
    estado: 'Pernambuco',
    tjSigla: 'TJPE',
    tjSistemas: 'PJe (Justiça Estadual e Juizados)',
    tjUrl: 'https://www.tjpe.jus.br/',
    trfSigla: 'TRF5',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf5.jus.br/',
    dicaAcesso: 'Em Pernambuco, tanto o TJPE quanto o TRF5 utilizam o PJe, com serviço de Atermação gratuita nos Juizados Especiais.'
  },
  PI: {
    estado: 'Piauí',
    tjSigla: 'TJPI',
    tjSistemas: 'PJe (Justiça Estadual e Juizados)',
    tjUrl: 'https://www.tjpi.jus.br/',
    trfSigla: 'TRF1',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf1.jus.br/',
    dicaAcesso: 'No Piauí, o TJPI e a Justiça Federal (TRF1) utilizam o PJe (com Atermação gratuita nos Juizados Especiais).'
  },
  RJ: {
    estado: 'Rio de Janeiro',
    tjSigla: 'TJRJ',
    tjSistemas: 'eproc e PJe (transição nos Juizados e Varas)',
    tjUrl: 'https://www.tjrj.jus.br/',
    trfSigla: 'TRF2',
    trfSistema: 'eproc (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf2.jus.br/',
    dicaAcesso: 'No Rio de Janeiro, o TJRJ opera em transição para o eproc (junto ao PJe, com Atermação Online gratuita) e a Justiça Federal (TRF2) usa integralmente o eproc.'
  },
  RN: {
    estado: 'Rio Grande do Norte',
    tjSigla: 'TJRN',
    tjSistemas: 'PJe (Justiça Estadual e Juizados)',
    tjUrl: 'https://www.tjrn.jus.br/',
    trfSigla: 'TRF5',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf5.jus.br/',
    dicaAcesso: 'No RN, tanto a Justiça Estadual (TJRN) quanto a Federal (TRF5) utilizam o PJe, com Atermação gratuita nos Juizados.'
  },
  RS: {
    estado: 'Rio Grande do Sul',
    tjSigla: 'TJRS',
    tjSistemas: 'eproc (Justiça Estadual e Juizados Especiais)',
    tjUrl: 'https://www.tjrs.jus.br/',
    trfSigla: 'TRF4',
    trfSistema: 'eproc (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf4.jus.br/',
    dicaAcesso: 'No Rio Grande do Sul, tanto o TJRS quanto a Justiça Federal (TRF4) utilizam o eproc — acesso direto pelo navegador com Atermação gratuita nos Juizados.'
  },
  RO: {
    estado: 'Rondônia',
    tjSigla: 'TJRO',
    tjSistemas: 'PJe (Justiça Estadual e Juizados)',
    tjUrl: 'https://www.tjro.jus.br/',
    trfSigla: 'TRF1',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf1.jus.br/',
    dicaAcesso: 'Em Rondônia, o TJRO e a Justiça Federal (TRF1) operam no PJe com Atermação gratuita nos Juizados Especiais.'
  },
  RR: {
    estado: 'Roraima',
    tjSigla: 'TJRR',
    tjSistemas: 'PROJUDI (1º Grau e Juizados) e PJe',
    tjUrl: 'https://www.tjrr.jus.br/',
    trfSigla: 'TRF1',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf1.jus.br/',
    dicaAcesso: 'Em Roraima, os Juizados Especiais Estaduais utilizam o PROJUDI (com Atermação no TJRR) e a Justiça Federal utiliza o PJe (TRF1).'
  },
  SC: {
    estado: 'Santa Catarina',
    tjSigla: 'TJSC',
    tjSistemas: 'eproc (Justiça Estadual e Juizados Especiais)',
    tjUrl: 'https://www.tjsc.jus.br/',
    trfSigla: 'TRF4',
    trfSistema: 'eproc (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf4.jus.br/',
    dicaAcesso: 'Em Santa Catarina, tanto o TJSC (pioneiro estadual) quanto a Justiça Federal (TRF4) operam 100% no eproc, com Atermação gratuita nos Juizados.'
  },
  SP: {
    estado: 'São Paulo',
    tjSigla: 'TJSP',
    tjSistemas: 'e-SAJ e eproc (implantação/convivência)',
    tjUrl: 'https://www.tjsp.jus.br/',
    trfSigla: 'TRF3',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf3.jus.br/',
    dicaAcesso: 'Em São Paulo, o TJSP utiliza e-SAJ e eproc (com Peticionamento Eletrônico / Juizado Especial Digital sem advogado até 20 SM) e a Justiça Federal (TRF3) utiliza o PJe com Atermação Online.'
  },
  SE: {
    estado: 'Sergipe',
    tjSigla: 'TJSE',
    tjSistemas: 'Sistema Estadual TJSE / PJe (adesão ao eproc)',
    tjUrl: 'https://www.tjse.jus.br/',
    trfSigla: 'TRF5',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf5.jus.br/',
    dicaAcesso: 'Em Sergipe, procure a Atermação dos Juizados Especiais no portal do TJSE; para causas federais (INSS/Caixa), utilize o PJe do TRF5.'
  },
  TO: {
    estado: 'Tocantins',
    tjSigla: 'TJTO',
    tjSistemas: 'eproc (Justiça Estadual e Juizados Especiais)',
    tjUrl: 'https://www.tjto.jus.br/',
    trfSigla: 'TRF1',
    trfSistema: 'PJe (Justiça Federal / JEF)',
    trfUrl: 'https://www.trf1.jus.br/',
    dicaAcesso: 'No Tocantins, o TJTO (incluindo Juizados Especiais) utiliza integralmente o eproc, enquanto a Justiça Federal (INSS/Caixa) utiliza o PJe do TRF1.'
  }
};

/**
 * Mapeamento das ações do Passo 2 que admitem resolução direta via Jus Postulandi (sem advogado) no PJe/Atermação.
 * Usado no Passo 4 (Canais Digitais) e incluído condicionalmente no PDF e WhatsApp do Passo 5!
 */
export const JUS_POSTULANDI_POR_PROCESSO = {
  pensao_alimenticia: {
    via: 'Pedido Inicial de Alimentos (Lei nº 5.478/1968, art. 2º)',
    orientacao:
      'A Lei de Alimentos permite dirigir-se pessoalmente ao juízo/atermação para o pedido inicial de pensão. Para contestação, audiências complexas ou execução com prisão civil, recomenda-se acompanhamento gratuito pela DPE.'
  },
  medida_protetiva_maria_da_penha: {
    via: 'Medidas Protetivas de Urgência (Lei nº 11.340/2006, art. 19)',
    orientacao:
      'A vítima pode solicitar medidas protetivas diretamente na Delegacia ou no Juízo/Plantão Judiciário sem advogado. Depois, a Defensoria Pública acompanha o processo gratuitamente.'
  },
  medicamentos_cirurgia_uti_sus: {
    via: 'Juizado Especial da Fazenda Pública ou JEF (até 60 salários mínimos — Leis 12.153/2009 e 10.259/2001)',
    orientacao:
      'Pedidos de medicamentos ou procedimentos de até 60 salários mínimos podem ser atermados sem advogado em 1ª instância (JEF ou Fazenda Pública, conforme o tribunal local). Para casos complexos/alto custo ou recurso, procure a DPE/DPU.'
  },
  cancelamento_plano_saude_pcd_idoso: {
    via: 'Juizado Especial Cível (até 20 salários mínimos — Lei nº 9.099/1995, art. 9º)',
    orientacao:
      'Se o valor da causa for de até 20 salários mínimos e não exigir perícia complexa, você pode ingressar no Juizado Especial Cível (PJe/Atermação) sem advogado em 1ª instância. Para causas acima de 20 SM ou recursos, procure a DPE.'
  },
  bpc_loas_idoso_pcd: {
    via: 'Juizado Especial Federal — JEF (até 60 salários mínimos — Lei nº 10.259/2001, art. 10)',
    orientacao:
      'Você pode abrir o pedido de BPC/LOAS diretamente no Juizado Especial Federal (via PJe com cadastro prévio/Gov.br ou Certificado Digital, ou via Atermação Online/Presencial da Justiça Federal) sem advogado em 1ª instância.'
  },
  auxilio_doenca_aposentadoria_seguro_defeso_inss: {
    via: 'Juizado Especial Federal — JEF (até 60 salários mínimos — Lei nº 10.259/2001, art. 10)',
    orientacao:
      'Ações contra o INSS de até 60 salários mínimos (auxílio-doença, aposentadoria, pensão por morte, salário-maternidade, Seguro-Defeso) podem ser abertas sem advogado na 1ª instância do JEF (PJe ou Atermação da Justiça Federal).'
  },
  bolsa_familia_auxilios_fgts_caixa: {
    via: 'Juizado Especial Federal — JEF (até 60 salários mínimos — Lei nº 10.259/2001, art. 10)',
    orientacao:
      'Pedidos contra a Caixa Econômica Federal ou União (Bolsa Família, FGTS, Caixa Tem) até 60 salários mínimos podem ser protocolados diretamente no JEF pelo PJe (cadastro prévio ou certificado digital) ou Atermação.'
  },
  resgate_trabalho_escravo_contemporaneo: {
    via: 'Justiça do Trabalho (CLT, art. 791) e JEF (Seguro-Desemprego — Lei nº 10.259/2001)',
    orientacao:
      'Na Justiça do Trabalho (PJe-JT), a CLT (art. 791) permite reclamar verbas trabalhistas sem advogado na 1ª instância e no TRT; pela gravidade do caso, recomenda-se acionar também a DPU (GTCEC) e o MPT.'
  },
  vaga_creche_escola_apoio_escolar: {
    via: 'Juizado Especial da Fazenda Pública (até 60 salários mínimos — Lei nº 12.153/2009)',
    orientacao:
      'Pedidos de vaga em creche/escola pública contra o Município ou Estado podem ser atermados no Juizado da Fazenda Pública (conforme regras do Tribunal local), além da atuação rápida da DPE.'
  },
  defesa_criminal_prisao_tortura: {
    via: 'Habeas Corpus (CF/88 art. 5º, LXVIII e CPP art. 654)',
    orientacao:
      'Qualquer pessoa pode impetrar Habeas Corpus contra prisão ilegal ou abuso diretamente no Tribunal (inclusive via PJe) sem advogado e sem custas. Para a defesa penal completa, a Defensoria atua gratuitamente.'
  },
  consumidor_agua_luz_superendividamento: {
    via: 'Juizado Especial Cível (até 20 salários mínimos — Lei nº 9.099/1995, art. 9º)',
    orientacao:
      'Cobranças indevidas, corte abusivo de água/luz, negativação indevida no SPC/Serasa e golpes bancários de até 20 salários mínimos podem ser abertos diretamente no Juizado Especial Cível pelo PJe (com cadastro prévio/Gov.br ou Certificado Digital) ou Atermação gratuita.'
  }
};

/**
 * Árvore JSON de Decisão da Triagem Jurídica (Finite State Machine)
 * Cada nó define: id, stepNumber (1..5 ou 0 para INTRO), progresso, pergunta principal,
 * subtítulo, estado de retorno (backTarget), próximo estado (nextTarget) e guarda de entrada.
 */
export const TRIAGEM_DECISION_TREE = {
  initialState: 'INTRO',
  states: {
    INTRO: {
      id: 'INTRO',
      stepNumber: 0,
      totalSteps: 5,
      progressPercent: 0,
      sectionId: 'secao-intro',
      headingId: 'titulo-intro',
      labelCurto: 'Introdução',
      pergunta: 'Bem-vinda e bem-vindo ao Acesso à Justiça',
      subtitulo: 'Conheça o projeto, o Jus Postulandi e inicie sua triagem jurídica gratuita em 5 passos.',
      backTarget: null,
      nextTarget: 'PUBLICO',
      requires: []
    },
    PUBLICO: {
      id: 'PUBLICO',
      stepNumber: 1,
      stepLabel: '1',
      totalSteps: 5,
      progressPercent: 18,
      sectionId: 'secao-publico',
      headingId: 'titulo-passo-1',
      labelCurto: '1. Destinatário / Natureza',
      pergunta: 'A quem se destina a orientação jurídica?',
      subtitulo:
        'Escolha o público ou o perfil Natureza (Meio Ambiente) para receber orientações jurídicas e canais de denúncia específicos.',
      backTarget: 'INTRO',
      nextTarget: 'ACAO',
      requires: []
    },
    ACAO: {
      id: 'ACAO',
      stepNumber: 2,
      stepLabel: '2',
      totalSteps: 5,
      progressPercent: 36,
      sectionId: 'secao-processos',
      headingId: 'titulo-passo-2',
      labelCurto: '2. Tipo de Ação',
      pergunta: 'Qual situação ou tipo de ação melhor descreve o caso?',
      subtitulo:
        'Exibimos apenas as ações vinculadas ao público escolhido, já indicando a Defensoria competente, a base legal e os prazos-limites.',
      backTarget: 'PUBLICO',
      nextTarget: 'LOCALIZACAO',
      requires: ['publicoSelecionadoId']
    },
    LOCALIZACAO: {
      id: 'LOCALIZACAO',
      stepNumber: 3,
      stepLabel: '3.1',
      totalSteps: 5,
      progressPercent: 54,
      sectionId: 'secao-mapa-passo3',
      headingId: 'titulo-passo-3',
      labelCurto: '3.1 Localização',
      pergunta: 'Onde você está ou em qual cidade precisa de atendimento?',
      subtitulo:
        'Use GPS, CEP ou escolha sua cidade para localizarmos a Defensoria mais próxima. Esse endereço irá automaticamente para o seu resumo do Passo 5 (WhatsApp/PDF).',
      backTarget: 'ACAO',
      nextTarget: 'OBSERVATORIOS',
      requires: ['publicoSelecionadoId', 'processoSelecionadoId']
    },
    OBSERVATORIOS: {
      id: 'OBSERVATORIOS',
      stepNumber: 4,
      stepLabel: '3.2',
      totalSteps: 5,
      progressPercent: 70,
      sectionId: 'secao-denuncias-passo4',
      headingId: 'titulo-passo-4',
      labelCurto: '3.2 Canais Digitais',
      pergunta: 'Deseja registrar sua denúncia online?',
      subtitulo:
        'Canais digitais oficiais de recebimento de denúncias das Defensorias, Ministério Público e órgãos ambientais (com opção separada para ver observatórios).',
      backTarget: 'LOCALIZACAO',
      nextTarget: 'DOCUMENTOS_RESUMO',
      requires: ['publicoSelecionadoId', 'processoSelecionadoId']
    },
    DOCUMENTOS_RESUMO: {
      id: 'DOCUMENTOS_RESUMO',
      stepNumber: 5,
      stepLabel: '4',
      totalSteps: 5,
      progressPercent: 85,
      sectionId: 'secao-documentos-passo5',
      headingId: 'titulo-passo-5',
      labelCurto: '4. Documentos e Relato',
      pergunta: 'Quais documentos separar e o que anotar no seu relato?',
      subtitulo:
        'Marque os documentos que já tem em mãos, escreva seu relato opcional e avance para conferir o resultado final no Passo 5.',
      backTarget: 'OBSERVATORIOS',
      nextTarget: 'RESULTADO_FINAL',
      requires: ['publicoSelecionadoId', 'processoSelecionadoId']
    },
    RESULTADO_FINAL: {
      id: 'RESULTADO_FINAL',
      stepNumber: 6,
      stepLabel: '5',
      totalSteps: 5,
      progressPercent: 100,
      sectionId: 'secao-resultado-passo6',
      headingId: 'titulo-passo-6',
      labelCurto: '5. Resultado Final (WhatsApp / PDF)',
      pergunta: 'Confira o resultado final que será enviado via WhatsApp ou PDF',
      subtitulo:
        'Revise todos os dados organizados — caso, endereço do órgão localizado, checklist e relato — antes de enviar pelo WhatsApp ou baixar em PDF Seguro.',
      backTarget: 'DOCUMENTOS_RESUMO',
      nextTarget: null,
      requires: ['publicoSelecionadoId', 'processoSelecionadoId']
    }
  }
};

export const STEP_NUMBER_TO_STATE = {
  0: 'INTRO',
  1: 'PUBLICO',
  2: 'ACAO',
  3: 'LOCALIZACAO',
  4: 'OBSERVATORIOS',
  5: 'DOCUMENTOS_RESUMO',
  6: 'RESULTADO_FINAL'
};

/**
 * Motor da Máquina de Estados Finitos (FSM) da Triagem Jurídica
 */
export class TriagemFSM {
  constructor(tree = TRIAGEM_DECISION_TREE) {
    this.tree = tree;
    this.currentState = tree.initialState;
    this.history = [];
  }

  getEstadoAtual() {
    return this.currentState;
  }

  getNoAtual() {
    return this.tree.states[this.currentState];
  }

  /**
   * Verifica se todas as guardas (respostas anteriores) exigidas pelo estado de destino estão satisfeitas.
   */
  podeEntrar(estadoDestino, contexto) {
    const no = this.tree.states[estadoDestino];
    if (!no) return false;
    return (no.requires || []).every((chave) => Boolean(contexto && contexto[chave]));
  }

  /**
   * Realiza uma transição validada na FSM, registrando histórico para o botão Voltar.
   */
  transicionar(estadoDestino, contexto, { registrarHistorico = true } = {}) {
    if (!this.podeEntrar(estadoDestino, contexto)) {
      return false;
    }
    if (registrarHistorico && this.currentState !== estadoDestino) {
      this.history.push(this.currentState);
    }
    this.currentState = estadoDestino;
    return true;
  }

  /**
   * Retorna para o estado anterior da árvore de decisão.
   */
  voltar(contexto) {
    const noAtual = this.getNoAtual();
    const destinoPadrao = noAtual?.backTarget;
    if (destinoPadrao && this.podeEntrar(destinoPadrao, contexto)) {
      this.currentState = destinoPadrao;
      return true;
    }
    while (this.history.length > 0) {
      const anterior = this.history.pop();
      if (this.podeEntrar(anterior, contexto)) {
        this.currentState = anterior;
        return true;
      }
    }
    this.currentState = this.tree.initialState;
    return true;
  }

  /**
   * Garante que o estado atual permanece válido caso o usuário altere uma resposta anterior.
   */
  revalidarEstado(contexto) {
    if (!this.podeEntrar(this.currentState, contexto)) {
      if (contexto?.publicoSelecionadoId) {
        this.currentState = 'ACAO';
      } else {
        this.currentState = 'PUBLICO';
      }
    }
    return this.currentState;
  }

  /**
   * Retorna SOMENTE os nós que podem ser visitados no estado atual (Renderização Condicional Estrita:
   * nenhum botão bloqueado ou desabilitado é retornado).
   */
  obterNosDesbloqueados(contexto) {
    const ordem = ['PUBLICO', 'ACAO', 'LOCALIZACAO', 'OBSERVATORIOS', 'DOCUMENTOS_RESUMO', 'RESULTADO_FINAL'];
    return ordem
      .filter((id) => this.podeEntrar(id, contexto))
      .map((id) => this.tree.states[id]);
  }

  reiniciar(irParaIntro = true) {
    this.history = [];
    this.currentState = irParaIntro ? 'INTRO' : 'PUBLICO';
  }
}
