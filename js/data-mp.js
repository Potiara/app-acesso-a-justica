/**
 * Base JSON Local do Ministério Público no Brasil (MPEs, MPDFT, MPF, MPT e CNMP)
 * Cobertura completa das 27 Unidades Federativas (100% com atuação Ambiental e de Pessoa Idosa / PcD),
 * pronta para funcionar 100% offline no navegador.
 *
 * Fontes oficiais: Portais das 27 Procuradorias-Gerais de Justiça (MPE/MPDFT),
 * Ministério Público Federal (MPF - 4ª CCR Meio Ambiente / 6ª CCR Indígenas / PFDC),
 * Ministério Público do Trabalho (MPT) e Conselho Nacional do Ministério Público (CNMP).
 */

export const MP_INSTITUCIONAL = {
  titulo: '🏛️ Ministério Público (MPE, MPDFT, MPF e MPT) — Defesa da Sociedade e do Meio Ambiente',
  diferencaDefensoria:
    'Enquanto a Defensoria Pública defende individualmente quem não pode pagar advogado, o Ministério Público atua como fiscal da lei e defensor dos interesses coletivos e de pessoas vulneráveis (Meio Ambiente, Pessoa Idosa, Pessoa com Deficiência, Criança e Adolescente, Mulher, Saúde, Consumidor, Povos Indígenas e Combate ao Trabalho Escravo) — gratuitamente e SEM exigir comprovação de baixa renda.',
  cnmpUrl: 'https://www.cnmp.mp.br/portal/ouvidoria/todas-as-ouvidorias',
  mpfSite: 'https://www.mpf.mp.br/',
  mpfDenuncias: 'https://www.mpf.mp.br/servicos/denuncias/informar-irregularidade-ou-fato-ilicito',
  mpfServicos: 'https://www.mpf.mp.br/servicos',
  mpfMeioAmbiente: 'https://www.mpf.mp.br/atuacao/meio-ambiente-e-patrimonio-historico',
  mptSite: 'https://mpt.mp.br/',
  mptTelefone: '(61) 3314-8500'
};

/**
 * Mapa completo dos 27 Ministérios Públicos Estaduais e do Distrito Federal (MPE / MPDFT)
 * Todos com: sede, endereço, telefone, e-mail, site oficial, ouvidoria,
 * Promotoria/CAO de Meio Ambiente e Promotoria/CAO de Pessoa Idosa e Pessoa com Deficiência.
 */
export const MINISTERIOS_PUBLICOS_POR_UF = {
  AC: {
    uf: 'AC',
    estado: 'Acre',
    cidade: 'Rio Branco',
    lat: -9.9747,
    lng: -67.8106,
    sigla: 'MPAC',
    nome: 'Ministério Público do Estado do Acre (MPAC)',
    endereco: 'Rua Marechal Deodoro, 472, Ipase, Rio Branco - AC',
    telefone: '(68) 3212-2000',
    email: 'ouvidoria@mpac.mp.br',
    site: 'https://www.mpac.mp.br/',
    ouvidoriaUrl: 'https://www.mpac.mp.br/atendimento-ao-cidadao/ouvidoria/',
    meioAmbiente: {
      nome: 'CAOP de Defesa do Meio Ambiente, Patrimônio Histórico e Habitação (MPAC)',
      url: 'https://www.mpac.mp.br/'
    },
    idosoPcd: {
      nome: 'Promotoria Especializada de Defesa da Pessoa Idosa e Pessoa com Deficiência (MPAC)',
      url: 'https://www.mpac.mp.br/atendimento-ao-cidadao/ouvidoria/'
    }
  },
  AL: {
    uf: 'AL',
    estado: 'Alagoas',
    cidade: 'Maceió',
    lat: -9.6659,
    lng: -35.7351,
    sigla: 'MPAL',
    nome: 'Ministério Público do Estado de Alagoas (MPAL)',
    endereco: 'Rua Dr. Pedro Jorge Melo e Silva, 79, Poço, Maceió - AL',
    telefone: '(82) 2122-3500',
    email: 'ouvidoria@mpal.mp.br',
    site: 'https://www.mpal.mp.br/',
    ouvidoriaUrl: 'https://www.mpal.mp.br/',
    meioAmbiente: {
      nome: 'Núcleo de Defesa do Meio Ambiente (NUDEMA / MPAL)',
      url: 'https://www.mpal.mp.br/'
    },
    idosoPcd: {
      nome: 'Promotoria de Direitos Humanos, Pessoa Idosa e Pessoa com Deficiência (MPAL)',
      url: 'https://www.mpal.mp.br/'
    }
  },
  AM: {
    uf: 'AM',
    estado: 'Amazonas',
    cidade: 'Manaus',
    lat: -3.0956,
    lng: -60.0258,
    sigla: 'MPAM',
    nome: 'Ministério Público do Estado do Amazonas (MPAM)',
    endereco: 'Av. Coronel Teixeira, 7995, Nova Esperança, Manaus - AM',
    telefone: '(92) 3655-5100',
    email: 'ouvidoria@mpam.mp.br',
    site: 'https://www.mpam.mp.br/',
    ouvidoriaUrl: 'https://www.mpam.mp.br/instituicao/estrutura-orgaos-ouvidoria',
    meioAmbiente: {
      nome: 'CAO de Meio Ambiente, Patrimônio Histórico e Ordem Urbanística (CAOMAPH / MPAM)',
      url: 'https://www.mpam.mp.br/areas-de-atuacao/centros-de-apoios-operacionais/cidadao-caomaph'
    },
    idosoPcd: {
      nome: 'Rede PcD e Promotoria da Pessoa Idosa e Pessoa com Deficiência (MPAM)',
      url: 'https://www.mpam.mp.br/rede-pcd'
    }
  },
  AP: {
    uf: 'AP',
    estado: 'Amapá',
    cidade: 'Macapá',
    lat: 0.0349,
    lng: -51.0694,
    sigla: 'MPAP',
    nome: 'Ministério Público do Estado do Amapá (MPAP)',
    endereco: 'Rua do Araxá, s/n, Araxá, Macapá - AP',
    telefone: '(96) 3198-1600',
    email: 'ouvidoria@mpap.mp.br',
    site: 'https://www.mpap.mp.br/',
    ouvidoriaUrl: 'https://www.mpap.mp.br/',
    meioAmbiente: {
      nome: 'CAO do Meio Ambiente (CAOMA / PRODEMAC — MPAP)',
      url: 'https://www.mpap.mp.br/'
    },
    idosoPcd: {
      nome: 'Promotoria de Defesa da Pessoa Idosa e Pessoa com Deficiência (MPAP)',
      url: 'https://www.mpap.mp.br/'
    }
  },
  BA: {
    uf: 'BA',
    estado: 'Bahia',
    cidade: 'Salvador',
    lat: -12.9482,
    lng: -38.4368,
    sigla: 'MPBA',
    nome: 'Ministério Público do Estado da Bahia (MPBA)',
    endereco: '5ª Avenida, nº 750, Centro Administrativo da Bahia (CAB), Salvador - BA',
    telefone: '0800 642 4577 / (71) 3103-6400',
    email: 'ouvidoria@mpba.mp.br',
    site: 'https://www.mpba.mp.br/',
    ouvidoriaUrl: 'https://atendimento.mpba.mp.br/ouvidoria/',
    meioAmbiente: {
      nome: 'Centro de Apoio Operacional do Meio Ambiente e Urbanismo (CEAMA / MPBA)',
      url: 'https://www.mpba.mp.br/'
    },
    idosoPcd: {
      nome: 'Grupo de Atuação Especial de Defesa da Pessoa Idosa e Pessoa com Deficiência (GEID / MPBA)',
      url: 'https://atendimento.mpba.mp.br/ouvidoria/'
    }
  },
  CE: {
    uf: 'CE',
    estado: 'Ceará',
    cidade: 'Fortaleza',
    lat: -3.7764,
    lng: -38.4816,
    sigla: 'MPCE',
    nome: 'Ministério Público do Estado do Ceará (MPCE)',
    endereco: 'Av. General Afonso Albuquerque Lima, 130, Cambeba, Fortaleza - CE',
    telefone: '(85) 3452-3700 / 127',
    email: 'ouvidoria@mpce.mp.br',
    site: 'https://mpce.mp.br/',
    ouvidoriaUrl: 'https://mpce.mp.br/institucional/ouvidoria-geral/',
    meioAmbiente: {
      nome: 'Centro de Apoio Operacional de Proteção à Ecologia e Meio Ambiente (CAOMACE / MPCE)',
      url: 'https://mpce.mp.br/institucional/centros-de-apoio-operacional/caomace/'
    },
    idosoPcd: {
      nome: 'CAO da Cidadania — Pessoa Idosa e Pessoa com Deficiência (CAOCIDADANIA / MPCE)',
      url: 'https://mpce.mp.br/institucional/centros-de-apoio-operacional/caocidadania/sobre-o-caocidadania/coordenacao/'
    }
  },
  DF: {
    uf: 'DF',
    estado: 'Distrito Federal',
    cidade: 'Brasília',
    lat: -15.7834,
    lng: -47.9056,
    sigla: 'MPDFT',
    nome: 'Ministério Público do Distrito Federal e Territórios (MPDFT)',
    endereco: 'Eixo Monumental, Praça do Buriti, Lote 2, Brasília - DF',
    telefone: '(61) 3343-9500 / 127',
    email: 'ouvidoria@mpdft.mp.br',
    site: 'https://www.mpdft.mp.br/portal/',
    ouvidoriaUrl: 'https://www.mpdft.mp.br/ouvidoriainternet/',
    meioAmbiente: {
      nome: 'Promotoria de Justiça de Defesa do Meio Ambiente e Patrimônio Cultural (PRODEMA / MPDFT)',
      url: 'https://www.mpdft.mp.br/portal/'
    },
    idosoPcd: {
      nome: 'Promotorias da Pessoa Idosa (PROJID) e da Pessoa com Deficiência (PRODEP / MPDFT)',
      url: 'https://www.mpdft.mp.br/ouvidoriainternet/'
    }
  },
  ES: {
    uf: 'ES',
    estado: 'Espírito Santo',
    cidade: 'Vitória',
    lat: -20.3136,
    lng: -40.2966,
    sigla: 'MPES',
    nome: 'Ministério Público do Estado do Espírito Santo (MPES)',
    endereco: 'Rua Procurador Antônio Benedicto Amancio Pereira, 121, Santa Helena, Vitória - ES',
    telefone: '(27) 3194-4500 / 127',
    email: 'ouvidoria@mpes.mp.br',
    site: 'https://www.mpes.mp.br/',
    ouvidoriaUrl: 'https://www.mpes.mp.br/',
    meioAmbiente: {
      nome: 'Centro de Apoio Operacional de Defesa do Meio Ambiente (CAOA / MPES)',
      url: 'https://www.mpes.mp.br/'
    },
    idosoPcd: {
      nome: 'CAO de Defesa dos Direitos Humanos, Pessoa Idosa e PcD (CAODH / MPES)',
      url: 'https://www.mpes.mp.br/'
    }
  },
  GO: {
    uf: 'GO',
    estado: 'Goiás',
    cidade: 'Goiânia',
    lat: -16.7019,
    lng: -49.2409,
    sigla: 'MPGO',
    nome: 'Ministério Público do Estado de Goiás (MPGO)',
    endereco: 'Rua 23, esq. com Av. Fued José Sebba, Qd. A-06, Jardim Goiás, Goiânia - GO',
    telefone: '(62) 3243-8000 / 127',
    email: 'ouvidoria@mpgo.mp.br',
    site: 'https://www.mpgo.mp.br/portal/',
    ouvidoriaUrl: 'https://www.mpgo.mp.br/portal/pagina/ouvidoria',
    meioAmbiente: {
      nome: 'Área de Atuação de Meio Ambiente e Urbanismo (CAO Meio Ambiente / MPGO)',
      url: 'https://www.mpgo.mp.br/portal/'
    },
    idosoPcd: {
      nome: 'Área de Direitos Humanos, Pessoa Idosa e Pessoa com Deficiência (MPGO)',
      url: 'https://www.mpgo.mp.br/portal/pagina/ouvidoria'
    }
  },
  MA: {
    uf: 'MA',
    estado: 'Maranhão',
    cidade: 'São Luís',
    lat: -2.4959,
    lng: -44.2815,
    sigla: 'MPMA',
    nome: 'Ministério Público do Estado do Maranhão (MPMA)',
    endereco: 'Av. Prof. Carlos Cunha, 3261, Calhau, São Luís - MA',
    telefone: '(98) 3219-1600 / 127',
    email: 'ouvidoria@mpma.mp.br',
    site: 'https://www.mpma.mp.br/',
    ouvidoriaUrl: 'https://www.mpma.mp.br/ouvidoria',
    meioAmbiente: {
      nome: 'CAO de Meio Ambiente, Urbanismo e Patrimônio Cultural (CAO-UMA / MPMA)',
      url: 'https://www.mpma.mp.br/areas-de-atuacao/meio-ambiente/'
    },
    idosoPcd: {
      nome: 'CAO de Direitos Humanos, Pessoa Idosa e Pessoa com Deficiência (CAO-DH / MPMA)',
      url: 'https://www.mpma.mp.br/areas-de-atuacao/direitos-humanos/'
    }
  },
  MG: {
    uf: 'MG',
    estado: 'Minas Gerais',
    cidade: 'Belo Horizonte',
    lat: -19.9327,
    lng: -43.9498,
    sigla: 'MPMG',
    nome: 'Ministério Público do Estado de Minas Gerais (MPMG)',
    endereco: 'Av. Álvares Cabral, 1690, Santo Agostinho, Belo Horizonte - MG',
    telefone: '(31) 3330-8100 / 127',
    email: 'ouvidoria@mpmg.mp.br',
    site: 'https://www.mpmg.mp.br/portal/',
    ouvidoriaUrl: 'https://www.mpmg.mp.br/portal/menu/conheca-o-mpmg/ouvidoria/',
    meioAmbiente: {
      nome: 'Centro de Apoio Operacional das Promotorias de Meio Ambiente (CAOMA / MPMG)',
      url: 'https://www.mpmg.mp.br/portal/menu/areas-de-atuacao/meio-ambiente.shtml'
    },
    idosoPcd: {
      nome: 'CAO de Defesa dos Direitos das Pessoas Idosas e com Deficiência (CAO-IPCD / MPMG)',
      url: 'https://www.mpmg.mp.br/portal/menu/areas-de-atuacao/cidadania.shtml'
    }
  },
  MS: {
    uf: 'MS',
    estado: 'Mato Grosso do Sul',
    cidade: 'Campo Grande',
    lat: -20.4539,
    lng: -54.5681,
    sigla: 'MPMS',
    nome: 'Ministério Público do Estado de Mato Grosso do Sul (MPMS)',
    endereco: 'Rua Presidente Manuel Ferraz de Campos Salles, 214, Jardim Veraneio, Campo Grande - MS',
    telefone: '(67) 3318-2000 / 127',
    email: 'ouvidoria@mpms.mp.br',
    site: 'https://www.mpms.mp.br/',
    ouvidoriaUrl: 'https://www.mpms.mp.br/',
    meioAmbiente: {
      nome: 'Núcleo Ambiental e CAOMA — Defesa do Pantanal e Meio Ambiente (MPMS)',
      url: 'https://www.mpms.mp.br/manualambiental'
    },
    idosoPcd: {
      nome: 'Núcleo de Cidadania, Pessoa Idosa e Pessoa com Deficiência (MPMS)',
      url: 'https://www.mpms.mp.br/'
    }
  },
  MT: {
    uf: 'MT',
    estado: 'Mato Grosso',
    cidade: 'Cuiabá',
    lat: -15.5683,
    lng: -56.0715,
    sigla: 'MPMT',
    nome: 'Ministério Público do Estado de Mato Grosso (MPMT)',
    endereco: 'Rua 4, s/n, Centro Político Administrativo (CPA), Cuiabá - MT',
    telefone: '(65) 3613-5100 / 127',
    email: 'ouvidoria@mpmt.mp.br',
    site: 'https://www.mpmt.mp.br/',
    ouvidoriaUrl: 'https://www.mpmt.mp.br/cidadania/',
    meioAmbiente: {
      nome: 'CAO do Meio Ambiente e Promotorias Ambientais (MPMT)',
      url: 'https://www.mpmt.mp.br/'
    },
    idosoPcd: {
      nome: 'Núcleo de Cidadania, Pessoa Idosa e Pessoa com Deficiência (MPMT)',
      url: 'https://www.mpmt.mp.br/cidadania/'
    }
  },
  PA: {
    uf: 'PA',
    estado: 'Pará',
    cidade: 'Belém',
    lat: -1.4596,
    lng: -48.5015,
    sigla: 'MPPA',
    nome: 'Ministério Público do Estado do Pará (MPPA)',
    endereco: 'Rua João Diogo, 100, Cidade Velha, Belém - PA',
    telefone: '(91) 4006-3400 / 127',
    email: 'ouvidoria@mppa.mp.br',
    site: 'https://www2.mppa.mp.br/',
    ouvidoriaUrl: 'https://www2.mppa.mp.br/',
    meioAmbiente: {
      nome: 'Centro de Apoio Operacional do Meio Ambiente (CAO Meio Ambiente / MPPA)',
      url: 'https://www2.mppa.mp.br/areas/institucional/cao/meio-ambiente/'
    },
    idosoPcd: {
      nome: 'CAO Cidadania — Defesa da Pessoa Idosa e Pessoa com Deficiência (MPPA)',
      url: 'https://www2.mppa.mp.br/areas/institucional/cao/cidadania/'
    }
  },
  PB: {
    uf: 'PB',
    estado: 'Paraíba',
    cidade: 'João Pessoa',
    lat: -7.1204,
    lng: -34.8788,
    sigla: 'MPPB',
    nome: 'Ministério Público do Estado da Paraíba (MPPB)',
    endereco: 'Rua Rodrigues de Aquino, s/n, Centro, João Pessoa - PB',
    telefone: '(83) 2107-6000 / 127',
    email: 'ouvidoria@mppb.mp.br',
    site: 'https://www.mppb.mp.br/index.php/pt/',
    ouvidoriaUrl: 'https://www.mppb.mp.br/index.php/pt/mppb/administracao-superior/ouvidoria',
    meioAmbiente: {
      nome: 'Centro de Apoio Operacional do Meio Ambiente (CAO Meio Ambiente / MPPB)',
      url: 'https://www.mppb.mp.br/index.php/pt/mppb/orgaos-auxiliares/centros-de-apoio-operacional/cao-meio-ambiente'
    },
    idosoPcd: {
      nome: 'CAO Cidadania e Direitos Fundamentais — Idoso e PcD (MPPB)',
      url: 'https://www.mppb.mp.br/index.php/pt/mppb/orgaos-auxiliares/centros-de-apoio-operacional/cao-cidadania-e-direitos-fundamentais'
    }
  },
  PE: {
    uf: 'PE',
    estado: 'Pernambuco',
    cidade: 'Recife',
    lat: -8.0631,
    lng: -34.8794,
    sigla: 'MPPE',
    nome: 'Ministério Público de Pernambuco (MPPE)',
    endereco: 'Rua do Imperador Dom Pedro II, 473, Santo Antônio, Recife - PE',
    telefone: '(81) 3182-7000 / 127',
    email: 'ouvidoria@mppe.mp.br',
    site: 'https://portal.mppe.mp.br/',
    ouvidoriaUrl: 'https://portal.mppe.mp.br/ouvidoria',
    meioAmbiente: {
      nome: 'CAOP de Defesa do Meio Ambiente (CAOP Meio Ambiente / MPPE)',
      url: 'https://portal.mppe.mp.br/'
    },
    idosoPcd: {
      nome: 'CAOP de Defesa da Cidadania — Pessoa Idosa e Pessoa com Deficiência (MPPE)',
      url: 'https://portal.mppe.mp.br/ouvidoria'
    }
  },
  PI: {
    uf: 'PI',
    estado: 'Piauí',
    cidade: 'Teresina',
    lat: -5.0835,
    lng: -42.7931,
    sigla: 'MPPI',
    nome: 'Ministério Público do Estado do Piauí (MPPI)',
    endereco: 'Rua Lindolfo Monteiro, 911, Fátima, Teresina - PI',
    telefone: '(86) 2222-8888 / 127',
    email: 'ouvidoria@mppi.mp.br',
    site: 'https://www.mppi.mp.br/internet/',
    ouvidoriaUrl: 'https://www.mppi.mp.br/internet/ouvidoria/',
    meioAmbiente: {
      nome: 'Centro de Apoio Operacional de Defesa do Meio Ambiente (CAOMA / MPPI)',
      url: 'https://www.mppi.mp.br/internet/caoma/'
    },
    idosoPcd: {
      nome: 'CAODC — Defesa da Cidadania, Pessoa Idosa e Pessoa com Deficiência (MPPI)',
      url: 'https://www.mppi.mp.br/internet/ouvidoria/'
    }
  },
  PR: {
    uf: 'PR',
    estado: 'Paraná',
    cidade: 'Curitiba',
    lat: -25.4177,
    lng: -49.2683,
    sigla: 'MPPR',
    nome: 'Ministério Público do Estado do Paraná (MPPR)',
    endereco: 'Rua Marechal Hermes, 751, Centro Cívico, Curitiba - PR',
    telefone: '(41) 3250-4000 / 127',
    email: 'ouvidoria@mppr.mp.br',
    site: 'https://mppr.mp.br/',
    ouvidoriaUrl: 'https://mppr.mp.br/',
    meioAmbiente: {
      nome: 'GAEMA / CAOP de Proteção ao Meio Ambiente, Habitação e Urbanismo (MPPR)',
      url: 'https://site.mppr.mp.br/meioambiente/Pagina/Gaema-Grupo-de-Atuacao-Especializada-em-Meio-Ambiente-Habitacao-e-Urbanismo'
    },
    idosoPcd: {
      nome: 'CAOP de Defesa dos Direitos do Idoso e da Pessoa com Deficiência (MPPR)',
      url: 'https://mppr.mp.br/Atuacao-Direitos-Humanos'
    }
  },
  RJ: {
    uf: 'RJ',
    estado: 'Rio de Janeiro',
    cidade: 'Rio de Janeiro',
    lat: -22.9094,
    lng: -43.1715,
    sigla: 'MPRJ',
    nome: 'Ministério Público do Estado do Rio de Janeiro (MPRJ)',
    endereco: 'Av. Marechal Câmara, 370, Centro, Rio de Janeiro - RJ',
    telefone: '(21) 2550-9050 / 127',
    email: 'ouvidoria@mprj.mp.br',
    site: 'https://www.mprj.mp.br/',
    ouvidoriaUrl: 'https://www.mprj.mp.br/comunicacao/ouvidoria/lei-de-acesso-a-informacao',
    meioAmbiente: {
      nome: 'CAO Meio Ambiente e Ordem Urbanística (GAEMA / MPRJ)',
      url: 'https://www.mprj.mp.br/transparencia/mp-em-acao/meio-ambiente'
    },
    idosoPcd: {
      nome: 'CAO de Proteção ao Idoso e à Pessoa com Deficiência (CAO Idoso/PcD — MPRJ)',
      url: 'https://www.mprj.mp.br/'
    }
  },
  RN: {
    uf: 'RN',
    estado: 'Rio Grande do Norte',
    cidade: 'Natal',
    lat: -5.8147,
    lng: -35.2063,
    sigla: 'MPRN',
    nome: 'Ministério Público do Rio Grande do Norte (MPRN)',
    endereco: 'Rua Promotor Manoel Alves Pessoa Neto, 97, Candelária, Natal - RN',
    telefone: '(84) 3232-7150 / 127',
    email: 'ouvidoria@mprn.mp.br',
    site: 'https://www.mprn.mp.br/',
    ouvidoriaUrl: 'https://www.mprn.mp.br/categoria_de_servico/acesso-rapido/?e-filter-5a0cbc6-categoria_de_servico=denunciar',
    meioAmbiente: {
      nome: 'CAOP Meio Ambiente e Promotorias de Defesa Ambiental (MPRN)',
      url: 'https://www.mprn.mp.br/paginas/areas-de-atuacao/meio-ambiente/'
    },
    idosoPcd: {
      nome: 'Promotorias de Defesa da Pessoa Idosa e Pessoa com Deficiência (MPRN)',
      url: 'https://www.mprn.mp.br/paginas/areas-de-atuacao/idoso/'
    }
  },
  RO: {
    uf: 'RO',
    estado: 'Rondônia',
    cidade: 'Porto Velho',
    lat: -8.7495,
    lng: -63.8963,
    sigla: 'MPRO',
    nome: 'Ministério Público do Estado de Rondônia (MPRO)',
    endereco: 'Rua Jamari, 1555, Olaria, Porto Velho - RO',
    telefone: '(69) 3216-3700 / 127',
    email: 'ouvidoria@mpro.mp.br',
    site: 'https://www.mpro.mp.br/',
    ouvidoriaUrl: 'https://www.mpro.mp.br/',
    meioAmbiente: {
      nome: 'CAOP-MA — Centro de Apoio Operacional do Meio Ambiente (MPRO)',
      url: 'https://www.mpro.mp.br/'
    },
    idosoPcd: {
      nome: 'CAOP Cidadania — Defesa da Pessoa Idosa e Pessoa com Deficiência (MPRO)',
      url: 'https://www.mpro.mp.br/'
    }
  },
  RR: {
    uf: 'RR',
    estado: 'Roraima',
    cidade: 'Boa Vista',
    lat: 2.8205,
    lng: -60.6728,
    sigla: 'MPRR',
    nome: 'Ministério Público do Estado de Roraima (MPRR)',
    endereco: 'Av. Santos Dumont, 710, São Pedro, Boa Vista - RR',
    telefone: '(95) 3621-2900 / 127',
    email: 'ouvidoria@mprr.mp.br',
    site: 'https://www.mprr.mp.br/',
    ouvidoriaUrl: 'https://www.mprr.mp.br/page/ouvidoria',
    meioAmbiente: {
      nome: 'Promotoria de Justiça de Defesa do Meio Ambiente e Patrimônio Histórico (MPRR)',
      url: 'https://www.mprr.mp.br/page/promotoria-de-justica-de-defesa-do-meio-ambiente-e-patrimonio-historico'
    },
    idosoPcd: {
      nome: 'Promotoria de Defesa da Pessoa com Deficiência, Idoso e Educação (MPRR)',
      url: 'https://www.mprr.mp.br/page/deficiente-idoso-e-educacao'
    }
  },
  RS: {
    uf: 'RS',
    estado: 'Rio Grande do Sul',
    cidade: 'Porto Alegre',
    lat: -30.0445,
    lng: -51.2335,
    sigla: 'MPRS',
    nome: 'Ministério Público do Estado do Rio Grande do Sul (MPRS)',
    endereco: 'Av. Aureliano de Figueiredo Pinto, 80, Praia de Belas, Porto Alegre - RS',
    telefone: '(51) 3295-1100 / 127',
    email: 'ouvidoria@mprs.mp.br',
    site: 'https://www.mprs.mp.br/',
    ouvidoriaUrl: 'https://www.mprs.mp.br/atendimento/paginas/orientacoes-sobre-denuncia/',
    meioAmbiente: {
      nome: 'CAOMA — Centro de Apoio Operacional de Defesa do Meio Ambiente (MPRS)',
      url: 'https://www.mprs.mp.br/ambiente'
    },
    idosoPcd: {
      nome: 'CAO Direitos Humanos — Defesa da Pessoa Idosa e Pessoa com Deficiência (MPRS)',
      url: 'https://www.mprs.mp.br/'
    }
  },
  SC: {
    uf: 'SC',
    estado: 'Santa Catarina',
    cidade: 'Florianópolis',
    lat: -27.5906,
    lng: -48.5546,
    sigla: 'MPSC',
    nome: 'Ministério Público de Santa Catarina (MPSC)',
    endereco: 'Rua Bocaiúva, 1792, Centro, Florianópolis - SC',
    telefone: '(48) 3330-2570 / 127',
    email: 'ouvidoria@mpsc.mp.br',
    site: 'https://www.mpsc.mp.br/',
    ouvidoriaUrl: 'https://www.mpsc.mp.br/ouvidoria',
    meioAmbiente: {
      nome: 'Centro de Apoio Operacional do Meio Ambiente (CME / MPSC)',
      url: 'https://www.mpsc.mp.br/meio-ambiente'
    },
    idosoPcd: {
      nome: 'Centro de Apoio Operacional dos Direitos Humanos, Idoso e PcD (CDH / MPSC)',
      url: 'https://www.mpsc.mp.br/direitos-humanos-e-cidadania'
    }
  },
  SE: {
    uf: 'SE',
    estado: 'Sergipe',
    cidade: 'Aracaju',
    lat: -10.9168,
    lng: -37.0771,
    sigla: 'MPSE',
    nome: 'Ministério Público de Sergipe (MPSE)',
    endereco: 'Av. Conselheiro Carlos Alberto Barros Sampaio, 505, Capucho, Aracaju - SE',
    telefone: '(79) 3209-2400 / 127',
    email: 'ouvidoria@mpse.mp.br',
    site: 'https://www.mpse.mp.br/',
    ouvidoriaUrl: 'https://denuncias.mpse.mp.br/index.xhtml',
    meioAmbiente: {
      nome: 'CAOp do Meio Ambiente, Urbanismo e Patrimônio Cultural (MPSE)',
      url: 'https://www.mpse.mp.br/areas-de-atuacao-do-mp-meio-ambiente/'
    },
    idosoPcd: {
      nome: 'CAOp de Direitos Humanos — Pessoa Idosa e Pessoa com Deficiência (MPSE)',
      url: 'https://www.mpse.mp.br/areas-de-atuacao-do-mp-direitos-humanos/'
    }
  },
  SP: {
    uf: 'SP',
    estado: 'São Paulo',
    cidade: 'São Paulo',
    lat: -23.5484,
    lng: -46.6348,
    sigla: 'MPSP',
    nome: 'Ministério Público do Estado de São Paulo (MPSP)',
    endereco: 'Rua Riachuelo, 115, Centro, São Paulo - SP',
    telefone: '(11) 3119-9000 / 127',
    email: 'ouvidoria@mpsp.mp.br',
    site: 'https://www.mpsp.mp.br/',
    ouvidoriaUrl: 'https://www.mpsp.mp.br/ouvidoria',
    meioAmbiente: {
      nome: 'GAEMA e CAO-UMA — Defesa do Meio Ambiente e Habitação (MPSP)',
      url: 'https://www.mpsp.mp.br/meio-ambiente'
    },
    idosoPcd: {
      nome: 'Promotorias de Justiça da Pessoa com Deficiência e da Pessoa Idosa (MPSP)',
      url: 'https://www.mpsp.mp.br/pessoa-com-deficiencia'
    }
  },
  TO: {
    uf: 'TO',
    estado: 'Tocantins',
    cidade: 'Palmas',
    lat: -10.1846,
    lng: -48.3338,
    sigla: 'MPTO',
    nome: 'Ministério Público do Tocantins (MPTO)',
    endereco: 'Quadra 202 Norte, Av. LO-4, Conj. 2, Lotes 5 e 6, Palmas - TO',
    telefone: '(63) 3216-7600 / 127',
    email: 'ouvidoria@mpto.mp.br',
    site: 'https://www.mpto.mp.br/portal/',
    ouvidoriaUrl: 'https://www.mpto.mp.br/ouvidoria/',
    meioAmbiente: {
      nome: 'CAOP do Meio Ambiente — Radar Ambiental (MPTO)',
      url: 'https://www.mpto.mp.br/portal/'
    },
    idosoPcd: {
      nome: 'CAOP Cidadania — Defesa da Pessoa Idosa e Pessoa com Deficiência (MPTO)',
      url: 'https://www.mpto.mp.br/ouvidoria/'
    }
  }
};

/**
 * Gera a lista completa de unidades georreferenciadas do Ministério Público no Brasil
 * (27 MPs Estaduais/DF + 27 Procuradorias da República do MPF + Procuradoria-Geral do Trabalho MPT)
 * no mesmo formato compatível com o mapa Leaflet e o filtro de proximidade.
 */
export function gerarUnidadesMinisterioPublico() {
  const lista = [];

  // 1. Os 27 Ministérios Públicos Estaduais e do DF (MPE / MPDFT)
  Object.values(MINISTERIOS_PUBLICOS_POR_UF).forEach((mp) => {
    lista.push({
      id: `mpe-${mp.uf.toLowerCase()}-sede`,
      esfera: 'MP',
      ramoMp: 'MPE',
      uf: mp.uf,
      cidade: mp.cidade,
      nome: `${mp.nome} — Sede & Promotorias Especializadas`,
      instituicao: mp.nome,
      endereco: mp.endereco,
      telefone: mp.telefone,
      email: mp.email,
      horario: 'Segunda a sexta-feira (atendimento presencial e Ouvidoria/Denúncia online 24h)',
      site: mp.site,
      ouvidoriaUrl: mp.ouvidoriaUrl,
      meioAmbiente: mp.meioAmbiente,
      idosoPcd: mp.idosoPcd,
      lat: mp.lat,
      lng: mp.lng,
      servicos: [
        '🌳 Meio Ambiente (CAOMA/GAEMA)',
        '♿👵 Pessoa Idosa e PcD',
        '🛡️ Ouvidoria / Denúncias (Disque 127)',
        'Direitos Humanos, Mulher, Infância e Saúde'
      ]
    });

    // 2. Procuradoria da República do MPF em cada uma das 27 UFs (Meio Ambiente Federal 4ª CCR, Indígenas 6ª CCR e PFDC)
    lista.push({
      id: `mpf-${mp.uf.toLowerCase()}-pr`,
      esfera: 'MP',
      ramoMp: 'MPF',
      uf: mp.uf,
      cidade: mp.cidade,
      nome: `Ministério Público Federal — Procuradoria da República em ${mp.estado} (PR-${mp.uf})`,
      instituicao: 'Ministério Público Federal (MPF)',
      endereco: `Sede da Procuradoria da República em ${mp.cidade}/${mp.uf} (Atendimento digital unificado via MPF Serviços)`,
      telefone: 'MPF Serviços Online (mpf.mp.br/servicos)',
      email: 'Atendimento via MPF Serviços (protocolo digital com acompanhamento)',
      horario: 'Denúncias e protocolo digital 24h via MPF Serviços',
      site: MP_INSTITUCIONAL.mpfSite,
      ouvidoriaUrl: MP_INSTITUCIONAL.mpfDenuncias,
      meioAmbiente: {
        nome: '4ª Câmara de Coordenação e Revisão — Meio Ambiente e Patrimônio Cultural (MPF)',
        url: MP_INSTITUCIONAL.mpfMeioAmbiente
      },
      idosoPcd: {
        nome: 'PFDC — Procuradoria Federal dos Direitos do Cidadão (Idoso, PcD e Direitos Humanos)',
        url: MP_INSTITUCIONAL.mpfServicos
      },
      lat: Number((mp.lat + 0.012).toFixed(4)),
      lng: Number((mp.lng + 0.012).toFixed(4)),
      servicos: [
        '🌳 Meio Ambiente Federal (4ª CCR — Garimpo, Desmatamento, Rios Federais)',
        '🏹 Povos Indígenas e Quilombolas (6ª CCR)',
        '♿👵 Direitos do Cidadão / Idoso / PcD (PFDC)'
      ]
    });
  });

  // 3. Ministério Público do Trabalho (MPT — Sede Nacional + 24 PRTs)
  lista.push({
    id: 'mpt-nacional-pgt',
    esfera: 'MP',
    ramoMp: 'MPT',
    uf: 'DF',
    cidade: 'Brasília',
    nome: 'Ministério Público do Trabalho (MPT — Procuradoria-Geral e 24 PRTs)',
    instituicao: 'Ministério Público do Trabalho (MPT)',
    endereco: 'SAUN Quadra 5, Lote C, Torre A, Asa Norte, Brasília - DF (e 24 Regionais em todo o Brasil)',
    telefone: MP_INSTITUCIONAL.mptTelefone,
    email: 'Denúncia sigilosa online via Portal MPT (mpt.mp.br)',
    horario: 'Denúncias online 24h em todo o Brasil',
    site: MP_INSTITUCIONAL.mptSite,
    ouvidoriaUrl: MP_INSTITUCIONAL.mptSite,
    meioAmbiente: {
      nome: 'Meio Ambiente do Trabalho, Agrotóxicos e Saúde do Trabalhador (MPT)',
      url: MP_INSTITUCIONAL.mptSite
    },
    idosoPcd: {
      nome: 'Coordigualdade — Inclusão de Pessoas com Deficiência e Combate à Discriminação (MPT)',
      url: MP_INSTITUCIONAL.mptSite
    },
    lat: -15.7862,
    lng: -47.8825,
    servicos: [
      '⛓️ Combate ao Trabalho Escravo e Trabalho Infantil',
      '🌿 Meio Ambiente do Trabalho e Agrotóxicos',
      '♿ Inclusão de Pessoas com Deficiência no Trabalho'
    ]
  });

  return lista;
}

export const UNIDADES_MP_BRASIL = gerarUnidadesMinisterioPublico();

/**
 * Canais Digitais Nacionais do Ministério Público para o Passo 4 (Canais Digitais e Denúncias)
 */
export const CANAIS_DIGITAIS_MP = [
  {
    id: 'mpf-meio-ambiente-4ccr',
    titulo: 'MPF — Ouvidoria e Meio Ambiente (4ª CCR) & Denúncias Federais',
    orgao: 'Ministério Público Federal (MPF — 27 UFs)',
    esfera: 'MP',
    tipoCanal: 'Ouvidoria / Denúncia Online (Interesses da União e Crimes Ambientais Federais)',
    url: 'https://aplicativos.pgr.mpf.mp.br/ouvidoria',
    urlSecundaria: 'https://www.mpf.mp.br/atuacao/meio-ambiente-e-patrimonio-historico',
    descricao:
      'Recebe denúncias online relativas a interesses da União (com opção de sigilo) sobre desmatamento, garimpo ilegal, poluição de rios federais, licenciamento, barragens, crimes em Terras Indígenas, Unidades de Conservação federais, comunidades quilombolas e violações graves de direitos humanos (4ª CCR, 6ª CCR e PFDC).',
    publicos: [
      'natureza_meio_ambiente',
      'povos_indigenas',
      'comunidades_tradicionais',
      'seguranca_alimentar_calamidades',
      'idosos_pcd',
      'paciente_saude',
      'politicas_etnorraciais',
      'catadores_reciclaveis'
    ],
    processos: [
      'denuncia_desmatamento_garimpo_queimadas',
      'poluicao_agua_ar_agrotoxicos_residuos',
      'maus_tratos_animais_trafico_fauna',
      'licenciamento_obras_impacto_ambiental',
      'desastres_barragens_racismo_ambiental',
      'poluicao_sonora_arborizacao_esgoto_urbano',
      'direitos_povos_indigenas_territorio',
      'direitos_comunidades_tradicionais_quilombolas',
      'seguranca_alimentar_desastres_calamidades',
      'direitos_catadores_materiais_reciclaveis',
      'medicamentos_cirurgia_uti_sus',
      'bpc_loas_idoso_pcd',
      'combate_racismo_intolerancia_patrimonio'
    ],
    motivoCorrelacao:
      'O MPF atua em crimes ambientais federais (4ª CCR), proteção de territórios indígenas/quilombolas (6ª CCR) e defesa de direitos coletivos de idosos, PcDs e saúde pública (PFDC) em todo o Brasil, sem exigir comprovação de renda.'
  },
  {
    id: 'mpt-denuncias-trabalho',
    titulo: 'MPT — Denúncia de Trabalho Escravo, Trabalho Infantil e Meio Ambiente do Trabalho',
    orgao: 'Ministério Público do Trabalho (MPT — 24 Regionais)',
    esfera: 'MP',
    tipoCanal: 'Denúncia Trabalhista e Ambiental do Trabalho (Sigilosa)',
    url: 'https://mpt.mp.br/',
    descricao:
      'Canal oficial do Ministério Público do Trabalho para denunciar trabalho análogo à escravidão, trabalho infantil, exposição ilegal a agrotóxicos/risco ambiental no trabalho, assédio moral/sexual e discriminação contra pessoas com deficiência ou idosas no trabalho.',
    publicos: [
      'escravidao_contemporanea',
      'trabalhador_inss',
      'catadores_reciclaveis',
      'idosos_pcd',
      'mulheres',
      'vitimas_trafico_pessoas',
      'migrantes_refugiados_apatridas'
    ],
    processos: [
      'resgate_trabalho_escravo_contemporaneo',
      'direitos_catadores_materiais_reciclaveis',
      'protecao_vitimas_trafico_pessoas'
    ],
    motivoCorrelacao:
      'Permite denúncia sigilosa 24h contra trabalho escravo, condições degradantes, riscos ambientais no trabalho e discriminação contra pessoas com deficiência.'
  },
  {
    id: 'cnmp-todas-ouvidorias',
    titulo: 'CNMP — Diretório Oficial de Todas as Ouvidorias do Ministério Público no Brasil',
    orgao: 'Conselho Nacional do Ministério Público (CNMP)',
    esfera: 'MP',
    tipoCanal: 'Diretório Nacional de Ouvidorias (27 MPEs + MPF + MPT + MPM)',
    url: 'https://www.cnmp.mp.br/portal/ouvidoria/todas-as-ouvidorias',
    descricao:
      'Reúne em um só portal os canais oficiais de Ouvidoria, telefones (Disque 127), e-mails e formulários de denúncia de todos os 26 Ministérios Públicos Estaduais, MPDFT, MPF, MPT e Ministério Público Militar.',
    publicos: [
      'baixa_renda_familia',
      'idosos_pcd',
      'mulheres',
      'crianca_adolescente',
      'paciente_saude',
      'consumidor_endividado',
      'moradia_terra',
      'seguranca_alimentar_calamidades',
      'povos_indigenas',
      'comunidades_tradicionais'
    ],
    processos: [
      'medida_protetiva_maria_da_penha',
      'medicamentos_cirurgia_uti_sus',
      'vaga_creche_escola_apoio_escolar',
      'despejo_usucapiao_moradia_incra',
      'consumidor_agua_luz_superendividamento',
      'combate_racismo_intolerancia_patrimonio'
    ],
    motivoCorrelacao:
      'Garante acesso direto às Ouvidorias (Disque 127) de qualquer Ministério Público Estadual ou Federal para denúncias ambientais, defesa de idosos, PcDs, saúde e direitos coletivos.'
  }
];
