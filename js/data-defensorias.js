/**
 * Base de Unidades e Portais Institucionais das Defensorias Públicas do Brasil
 * - Cobertura completa das 27 Unidades Federativas (DPEs de todos os 26 estados + DPDF + DPU)
 * - Associa cada instituição aos seus portais oficiais:
 *   1. Site institucional principal (DPE/DPDF e DPU)
 *   2. Portal de Atendimento Online / Agendamento Digital
 *   3. Diretório oficial de Comarcas / Unidades do Interior (pois as unidades do interior não possuem domínio separado, mas sim páginas próprias de endereços/plantões dentro do portal estadual e federal)
 */

export const DPU_INSTITUCIONAL = {
  sigla: 'DPU',
  nome: 'Defensoria Pública da União',
  siteNacional: 'https://www.dpu.def.br',
  atendimentoOnline: 'https://sisdpu.dpu.def.br',
  diretorioUnidades: 'https://www.dpu.def.br/contatos-dpu',
  telefoneNacional: '0800 644 4048',
  redesSociais: {
    handle: '@dpuoficial',
    instagram: 'https://www.instagram.com/dpuoficial/',
    youtube: 'https://www.youtube.com/@dpuoficial',
    twitter: 'https://x.com/dpuoficial',
    facebook: 'https://www.facebook.com/dpuoficial/'
  }
};

export const REDES_SOCIAIS_DPE_POR_UF = {
  AC: {
    instagram: 'https://www.instagram.com/defensoriapublicaacre/',
    youtube: 'https://www.youtube.com/@defensoriapublicadoestadod7141',
    facebook: 'https://www.facebook.com/defensoriapublicaacre/'
  },
  AL: {
    instagram: 'https://www.instagram.com/defensoriaalagoas/',
    youtube: 'https://www.youtube.com/@DefensoriaPublicadeAlagoas',
    facebook: 'https://www.facebook.com/defensoriaalagoas/'
  },
  AM: {
    instagram: 'https://www.instagram.com/defensoriaam/',
    youtube: 'https://www.youtube.com/@defensoriaam',
    twitter: 'https://x.com/defensoriaam',
    facebook: 'https://www.facebook.com/defensoriaam/'
  },
  AP: {
    instagram: 'https://www.instagram.com/defensoriaap/',
    youtube: 'https://www.youtube.com/@defensoriaap',
    facebook: 'https://www.facebook.com/defensoriaap/'
  },
  BA: {
    instagram: 'https://www.instagram.com/defensoriabahia/',
    youtube: 'https://www.youtube.com/@defensoriabahia',
    twitter: 'https://x.com/defensoriabahia',
    facebook: 'https://www.facebook.com/defensoriabahia/'
  },
  CE: {
    instagram: 'https://www.instagram.com/defensoriaceara/',
    youtube: 'https://www.youtube.com/@defensoriaceara',
    twitter: 'https://x.com/defensoriaceara',
    facebook: 'https://www.facebook.com/defensoriaceara/'
  },
  DF: {
    instagram: 'https://www.instagram.com/defensoriadf/',
    youtube: 'https://www.youtube.com/@defensoriadf',
    twitter: 'https://x.com/defensoriadf',
    facebook: 'https://www.facebook.com/defensoriadf/'
  },
  ES: {
    instagram: 'https://www.instagram.com/defensoriaes/',
    youtube: 'https://www.youtube.com/@defensoriaes',
    facebook: 'https://www.facebook.com/defensoriaes/'
  },
  GO: {
    instagram: 'https://www.instagram.com/defensoriagoias/',
    youtube: 'https://www.youtube.com/@defensoriagoias',
    twitter: 'https://x.com/defensoriagoias',
    facebook: 'https://www.facebook.com/defensoriagoias/'
  },
  MA: {
    instagram: 'https://www.instagram.com/defensoriama/',
    youtube: 'https://www.youtube.com/@defensoriama',
    twitter: 'https://x.com/defensoriama',
    facebook: 'https://www.facebook.com/defensoriama/'
  },
  MG: {
    instagram: 'https://www.instagram.com/defensoriamg/',
    youtube: 'https://www.youtube.com/@defensoriamg',
    twitter: 'https://x.com/defensoriamg',
    facebook: 'https://www.facebook.com/defensoriamg/'
  },
  MS: {
    instagram: 'https://www.instagram.com/defensoriams/',
    youtube: 'https://www.youtube.com/@defensoriams',
    facebook: 'https://www.facebook.com/defensoriams/'
  },
  MT: {
    instagram: 'https://www.instagram.com/defensoriamt/',
    youtube: 'https://www.youtube.com/@defensoriamt',
    twitter: 'https://x.com/defensoriamt',
    facebook: 'https://www.facebook.com/defensoriamt/'
  },
  PA: {
    instagram: 'https://www.instagram.com/defensoriapara/',
    youtube: 'https://www.youtube.com/@defensoriapara',
    twitter: 'https://x.com/defensoriapara',
    facebook: 'https://www.facebook.com/defensoriapara/'
  },
  PB: {
    instagram: 'https://www.instagram.com/defensoriapb/',
    youtube: 'https://www.youtube.com/@defensoriapb',
    facebook: 'https://www.facebook.com/defensoriapb/'
  },
  PE: {
    instagram: 'https://www.instagram.com/defensoriape/',
    youtube: 'https://www.youtube.com/@defensoriape',
    facebook: 'https://www.facebook.com/defensoriape/'
  },
  PI: {
    instagram: 'https://www.instagram.com/defensoriapi/',
    youtube: 'https://www.youtube.com/@defensoriapi',
    twitter: 'https://x.com/defensoriapi',
    facebook: 'https://www.facebook.com/defensoriapi/'
  },
  PR: {
    instagram: 'https://www.instagram.com/defensoriapr/',
    youtube: 'https://www.youtube.com/@defensoriapr',
    twitter: 'https://x.com/defensoriapr',
    facebook: 'https://www.facebook.com/defensoriapr/'
  },
  RJ: {
    instagram: 'https://www.instagram.com/defensoriapublicarj/',
    youtube: 'https://www.youtube.com/@defensoriapublicarj',
    twitter: 'https://x.com/defensoriarj',
    facebook: 'https://www.facebook.com/defensoriapublicarj/'
  },
  RN: {
    instagram: 'https://www.instagram.com/defensoriarn/',
    youtube: 'https://www.youtube.com/@defensoriarn',
    twitter: 'https://x.com/defensoriarn',
    facebook: 'https://www.facebook.com/defensoriarn/'
  },
  RO: {
    instagram: 'https://www.instagram.com/defensoriaro/',
    youtube: 'https://www.youtube.com/@defensoriaro',
    facebook: 'https://www.facebook.com/defensoriaro/'
  },
  RR: {
    instagram: 'https://www.instagram.com/defensoriarr/',
    youtube: 'https://www.youtube.com/@defensoriarr',
    facebook: 'https://www.facebook.com/defensoriarr/'
  },
  RS: {
    instagram: 'https://www.instagram.com/defensoriars/',
    youtube: 'https://www.youtube.com/@defensoriars',
    twitter: 'https://x.com/defensoriars',
    facebook: 'https://www.facebook.com/defensoriars/'
  },
  SC: {
    instagram: 'https://www.instagram.com/defensoriasc/',
    youtube: 'https://www.youtube.com/@defensoriasc',
    twitter: 'https://x.com/defensoriasc',
    facebook: 'https://www.facebook.com/defensoriasc/'
  },
  SE: {
    instagram: 'https://www.instagram.com/defensoriase/',
    youtube: 'https://www.youtube.com/@defensoriase',
    facebook: 'https://www.facebook.com/defensoriase/'
  },
  SP: {
    instagram: 'https://www.instagram.com/defensoriasp/',
    youtube: 'https://www.youtube.com/@defensoriasp',
    twitter: 'https://x.com/defensoriasp',
    facebook: 'https://www.facebook.com/defensoriasp/'
  },
  TO: {
    instagram: 'https://www.instagram.com/defensoriato/',
    youtube: 'https://www.youtube.com/@defensoriato',
    twitter: 'https://x.com/defensoriato',
    facebook: 'https://www.facebook.com/defensoriato/'
  }
};

export const DEFENSORIAS_POR_UF = {
  AC: {
    uf: 'AC',
    estado: 'Acre',
    capital: 'Rio Branco',
    dpeSigla: 'DPE-AC',
    dpeNome: 'Defensoria Pública do Estado do Acre (DPE-AC)',
    dpeSite: 'https://defensoria.ac.def.br',
    dpeAtendimentoOnline: 'https://defensoria.ac.def.br/atendimento-virtual/',
    dpeUnidadesInterior: 'https://defensoria.ac.def.br/unidades/',
    dpeTelefone: '(68) 3215-4176 / WhatsApp Atendimento',
    dpuSite: 'https://www.dpu.def.br/endereco-acre',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  AL: {
    uf: 'AL',
    estado: 'Alagoas',
    capital: 'Maceió',
    dpeSigla: 'DPE-AL',
    dpeNome: 'Defensoria Pública do Estado de Alagoas (DPE-AL)',
    dpeSite: 'https://www.defensoria.al.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.al.def.br/atendimento/',
    dpeUnidadesInterior: 'https://www.defensoria.al.def.br/locais-de-atendimento/',
    dpeTelefone: '129 / (82) 3315-2782',
    dpuSite: 'https://www.dpu.def.br/endereco-alagoas',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  AM: {
    uf: 'AM',
    estado: 'Amazonas',
    capital: 'Manaus',
    dpeSigla: 'DPE-AM',
    dpeNome: 'Defensoria Pública do Estado do Amazonas (DPE-AM)',
    dpeSite: 'https://www.defensoria.am.def.br',
    dpeAtendimentoOnline: 'https://atendimento.defensoria.am.def.br',
    dpeUnidadesInterior: 'https://www.defensoria.am.def.br/unidades-de-atendimento/',
    dpeTelefone: '129 / (92) 3198-1200',
    dpuSite: 'https://www.dpu.def.br/endereco-amazonas',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  AP: {
    uf: 'AP',
    estado: 'Amapá',
    capital: 'Macapá',
    dpeSigla: 'DPE-AP',
    dpeNome: 'Defensoria Pública do Estado do Amapá (DPE-AP)',
    dpeSite: 'https://defensoria.ap.def.br',
    dpeAtendimentoOnline: 'https://defensoria.ap.def.br/atendimento',
    dpeUnidadesInterior: 'https://defensoria.ap.def.br/unidades',
    dpeTelefone: '129 / (96) 98144-7652',
    dpuSite: 'https://www.dpu.def.br/endereco-amapa',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  BA: {
    uf: 'BA',
    estado: 'Bahia',
    capital: 'Salvador',
    dpeSigla: 'DPE-BA',
    dpeNome: 'Defensoria Pública do Estado da Bahia (DPE-BA)',
    dpeSite: 'https://www.defensoria.ba.def.br',
    dpeAtendimentoOnline: 'https://agenda.defensoria.ba.def.br',
    dpeUnidadesInterior: 'https://www.defensoria.ba.def.br/onde-estamos/',
    dpeTelefone: '129 / 0800 071 3121',
    dpuSite: 'https://www.dpu.def.br/endereco-bahia',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  CE: {
    uf: 'CE',
    estado: 'Ceará',
    capital: 'Fortaleza',
    dpeSigla: 'DPCE',
    dpeNome: 'Defensoria Pública Geral do Estado do Ceará (DPCE)',
    dpeSite: 'https://www.defensoria.ce.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.ce.def.br/atendimento/',
    dpeUnidadesInterior: 'https://www.defensoria.ce.def.br/atendimento/interior/',
    dpeTelefone: '129 / (85) 3101-3434',
    dpuSite: 'https://www.dpu.def.br/endereco-ceara',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  DF: {
    uf: 'DF',
    estado: 'Distrito Federal',
    capital: 'Brasília',
    dpeSigla: 'DPDF',
    dpeNome: 'Defensoria Pública do Distrito Federal (DPDF)',
    dpeSite: 'https://www.defensoria.df.gov.br',
    dpeAtendimentoOnline: 'https://www.defensoria.df.gov.br/atendimento-ao-cidadao/',
    dpeUnidadesInterior: 'https://www.defensoria.df.gov.br/nucleos-de-assistencia-juridica/',
    dpeTelefone: '129 / (61) 2196-4300',
    dpuSite: 'https://www.dpu.def.br/endereco-distrito-federal',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  ES: {
    uf: 'ES',
    estado: 'Espírito Santo',
    capital: 'Vitória',
    dpeSigla: 'DPES',
    dpeNome: 'Defensoria Pública do Estado do Espírito Santo (DPES)',
    dpeSite: 'https://www.defensoria.es.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.es.def.br/atendimento-ao-cidadao/',
    dpeUnidadesInterior: 'https://www.defensoria.es.def.br/enderecos-e-telefones/',
    dpeTelefone: '129 / (27) 3198-3300',
    dpuSite: 'https://www.dpu.def.br/endereco-espirito-santo',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  GO: {
    uf: 'GO',
    estado: 'Goiás',
    capital: 'Goiânia',
    dpeSigla: 'DPE-GO',
    dpeNome: 'Defensoria Pública do Estado de Goiás (DPE-GO)',
    dpeSite: 'https://www.defensoria.go.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.go.def.br/atendimento/',
    dpeUnidadesInterior: 'https://www.defensoria.go.def.br/unidades-de-atendimento/',
    dpeTelefone: '129 / (62) 3201-7400',
    dpuSite: 'https://www.dpu.def.br/endereco-goias',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  MA: {
    uf: 'MA',
    estado: 'Maranhão',
    capital: 'São Luís',
    dpeSigla: 'DPE-MA',
    dpeNome: 'Defensoria Pública do Estado do Maranhão (DPE-MA)',
    dpeSite: 'https://defensoria.ma.def.br',
    dpeAtendimentoOnline: 'https://defensoria.ma.def.br/atendimento-online',
    dpeUnidadesInterior: 'https://defensoria.ma.def.br/nucleos-regionais',
    dpeTelefone: '129 / (98) 3221-6110',
    dpuSite: 'https://www.dpu.def.br/endereco-maranhao',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  MG: {
    uf: 'MG',
    estado: 'Minas Gerais',
    capital: 'Belo Horizonte',
    dpeSigla: 'DPMG',
    dpeNome: 'Defensoria Pública do Estado de Minas Gerais (DPMG)',
    dpeSite: 'https://defensoria.mg.def.br',
    dpeAtendimentoOnline: 'https://defensoria.mg.def.br/atendimento/',
    dpeUnidadesInterior: 'https://defensoria.mg.def.br/unidades/',
    dpeTelefone: '129 / (31) 3526-0500',
    dpuSite: 'https://www.dpu.def.br/endereco-minas-gerais',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  MS: {
    uf: 'MS',
    estado: 'Mato Grosso do Sul',
    capital: 'Campo Grande',
    dpeSigla: 'DPGE-MS',
    dpeNome: 'Defensoria Pública do Estado de Mato Grosso do Sul (DPGE-MS)',
    dpeSite: 'https://www.defensoria.ms.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.ms.def.br/atendimento/',
    dpeUnidadesInterior: 'https://www.defensoria.ms.def.br/enderecos-e-telefones/',
    dpeTelefone: '129 / (67) 3317-4425',
    dpuSite: 'https://www.dpu.def.br/endereco-mato-grosso-do-sul',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  MT: {
    uf: 'MT',
    estado: 'Mato Grosso',
    capital: 'Cuiabá',
    dpeSigla: 'DPEMT',
    dpeNome: 'Defensoria Pública do Estado de Mato Grosso (DPEMT)',
    dpeSite: 'https://www.defensoria.mt.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.mt.def.br/atendimento',
    dpeUnidadesInterior: 'https://www.defensoria.mt.def.br/nucleos',
    dpeTelefone: '129 / (65) 99963-4454',
    dpuSite: 'https://www.dpu.def.br/endereco-mato-grosso',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  PA: {
    uf: 'PA',
    estado: 'Pará',
    capital: 'Belém',
    dpeSigla: 'DPE-PA',
    dpeNome: 'Defensoria Pública do Estado do Pará (DPE-PA)',
    dpeSite: 'https://www.defensoria.pa.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.pa.def.br/atendimento',
    dpeUnidadesInterior: 'https://www.defensoria.pa.def.br/enderecos',
    dpeTelefone: '129 / (91) 3201-2700',
    dpuSite: 'https://www.dpu.def.br/endereco-para',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  PB: {
    uf: 'PB',
    estado: 'Paraíba',
    capital: 'João Pessoa',
    dpeSigla: 'DPE-PB',
    dpeNome: 'Defensoria Pública do Estado da Paraíba (DPE-PB)',
    dpeSite: 'https://defensoria.pb.def.br',
    dpeAtendimentoOnline: 'https://defensoria.pb.def.br/atendimento/',
    dpeUnidadesInterior: 'https://defensoria.pb.def.br/nucleos-de-atendimento/',
    dpeTelefone: '129 / (83) 3221-6320',
    dpuSite: 'https://www.dpu.def.br/endereco-paraiba',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  PE: {
    uf: 'PE',
    estado: 'Pernambuco',
    capital: 'Recife',
    dpeSigla: 'DPPE',
    dpeNome: 'Defensoria Pública do Estado de Pernambuco (DPPE)',
    dpeSite: 'https://www.defensoria.pe.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.pe.def.br/atendimento/',
    dpeUnidadesInterior: 'https://www.defensoria.pe.def.br/locais-de-atendimento/',
    dpeTelefone: '0800 081 0129 / (81) 98255-0852',
    dpuSite: 'https://www.dpu.def.br/endereco-pernambuco',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  PI: {
    uf: 'PI',
    estado: 'Piauí',
    capital: 'Teresina',
    dpeSigla: 'DPE-PI',
    dpeNome: 'Defensoria Pública do Estado do Piauí (DPE-PI)',
    dpeSite: 'https://www.defensoria.pi.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.pi.def.br/atendimento/',
    dpeUnidadesInterior: 'https://www.defensoria.pi.def.br/defensorias-regionais/',
    dpeTelefone: '(86) 3233-9805 / (86) 99476-5262',
    dpuSite: 'https://www.dpu.def.br/endereco-piaui',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  PR: {
    uf: 'PR',
    estado: 'Paraná',
    capital: 'Curitiba',
    dpeSigla: 'DPE-PR',
    dpeNome: 'Defensoria Pública do Estado do Paraná (DPE-PR)',
    dpeSite: 'https://www.defensoriapublica.pr.def.br',
    dpeAtendimentoOnline: 'https://luna.defensoriapublica.pr.def.br',
    dpeUnidadesInterior: 'https://www.defensoriapublica.pr.def.br/Pagina/Onde-estamos-Sedes',
    dpeTelefone: '(41) 3313-7336',
    dpuSite: 'https://www.dpu.def.br/endereco-parana',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  RJ: {
    uf: 'RJ',
    estado: 'Rio de Janeiro',
    capital: 'Rio de Janeiro',
    dpeSigla: 'DPRJ',
    dpeNome: 'Defensoria Pública do Estado do Rio de Janeiro (DPRJ)',
    dpeSite: 'https://defensoria.rj.def.br',
    dpeAtendimentoOnline: 'https://defensoria.rj.def.br/atendimento',
    dpeUnidadesInterior: 'https://defensoria.rj.def.br/locais-de-atendimento',
    dpeTelefone: '129 / App Defensoria RJ',
    dpuSite: 'https://www.dpu.def.br/endereco-rio-de-janeiro',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  RN: {
    uf: 'RN',
    estado: 'Rio Grande do Norte',
    capital: 'Natal',
    dpeSigla: 'DPE-RN',
    dpeNome: 'Defensoria Pública do Estado do Rio Grande do Norte (DPE-RN)',
    dpeSite: 'https://www.defensoria.rn.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.rn.def.br/atendimento',
    dpeUnidadesInterior: 'https://www.defensoria.rn.def.br/nucleos',
    dpeTelefone: '(84) 3232-9756 / 99931-7902',
    dpuSite: 'https://www.dpu.def.br/endereco-rio-grande-do-norte',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  RO: {
    uf: 'RO',
    estado: 'Rondônia',
    capital: 'Porto Velho',
    dpeSigla: 'DPE-RO',
    dpeNome: 'Defensoria Pública do Estado de Rondônia (DPE-RO)',
    dpeSite: 'https://www.defensoria.ro.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.ro.def.br/atendimento-virtual/',
    dpeUnidadesInterior: 'https://www.defensoria.ro.def.br/enderecos-e-telefones/',
    dpeTelefone: '129 / (69) 3217-4717',
    dpuSite: 'https://www.dpu.def.br/endereco-rondonia',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  RR: {
    uf: 'RR',
    estado: 'Roraima',
    capital: 'Boa Vista',
    dpeSigla: 'DPE-RR',
    dpeNome: 'Defensoria Pública do Estado de Roraima (DPE-RR)',
    dpeSite: 'https://www.defensoria.rr.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.rr.def.br/atendimento/',
    dpeUnidadesInterior: 'https://www.defensoria.rr.def.br/unidades/',
    dpeTelefone: '129 / (95) 2121-4750',
    dpuSite: 'https://www.dpu.def.br/endereco-roraima',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  RS: {
    uf: 'RS',
    estado: 'Rio Grande do Sul',
    capital: 'Porto Alegre',
    dpeSigla: 'DPE-RS',
    dpeNome: 'Defensoria Pública do Estado do Rio Grande do Sul (DPE-RS)',
    dpeSite: 'https://www.defensoria.rs.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.rs.def.br/locais-de-atendimento',
    dpeUnidadesInterior: 'https://www.defensoria.rs.def.br/locais-de-atendimento',
    dpeTelefone: '129 / 0800 644 5556',
    dpuSite: 'https://www.dpu.def.br/endereco-rio-grande-do-sul',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  SC: {
    uf: 'SC',
    estado: 'Santa Catarina',
    capital: 'Florianópolis',
    dpeSigla: 'DPE-SC',
    dpeNome: 'Defensoria Pública do Estado de Santa Catarina (DPE-SC)',
    dpeSite: 'https://www.defensoria.sc.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.sc.def.br/atendimento/',
    dpeUnidadesInterior: 'https://www.defensoria.sc.def.br/nucleos-regionais/',
    dpeTelefone: '(48) 3665-6370 / 3665-6589',
    dpuSite: 'https://www.dpu.def.br/endereco-santa-catarina',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  SE: {
    uf: 'SE',
    estado: 'Sergipe',
    capital: 'Aracaju',
    dpeSigla: 'DPE-SE',
    dpeNome: 'Defensoria Pública do Estado de Sergipe (DPE-SE)',
    dpeSite: 'https://www.defensoria.se.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.se.def.br/atendimento/',
    dpeUnidadesInterior: 'https://www.defensoria.se.def.br/locais-de-atendimento/',
    dpeTelefone: '129 / (79) 3205-3800',
    dpuSite: 'https://www.dpu.def.br/endereco-sergipe',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  SP: {
    uf: 'SP',
    estado: 'São Paulo',
    capital: 'São Paulo',
    dpeSigla: 'DPE-SP',
    dpeNome: 'Defensoria Pública do Estado de São Paulo (DPE-SP)',
    dpeSite: 'https://www.defensoria.sp.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.sp.def.br/atendimento/agende-seu-atendimento',
    dpeUnidadesInterior: 'https://www.defensoria.sp.def.br/atendimento/enderecos-e-horarios',
    dpeTelefone: '0800 773 4340 / Assistente Virtual Deia',
    dpuSite: 'https://www.dpu.def.br/endereco-sao-paulo',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  },
  TO: {
    uf: 'TO',
    estado: 'Tocantins',
    capital: 'Palmas',
    dpeSigla: 'DPE-TO',
    dpeNome: 'Defensoria Pública do Estado do Tocantins (DPE-TO)',
    dpeSite: 'https://www.defensoria.to.def.br',
    dpeAtendimentoOnline: 'https://www.defensoria.to.def.br/atendimento',
    dpeUnidadesInterior: 'https://www.defensoria.to.def.br/locais-de-atendimento',
    dpeTelefone: '129 / 0800 644 3119',
    dpuSite: 'https://www.dpu.def.br/endereco-tocantins',
    dpuAtendimentoOnline: 'https://sisdpu.dpu.def.br'
  }
};

/**
 * Helper que retorna todos os links institucionais associados a uma unidade (seja da Capital ou do Interior)
 */
export function obterLinksInstitucionaisUnidade(unidade) {
  const ufInfo = DEFENSORIAS_POR_UF[unidade.uf] || {};
  const isDPU = unidade.esfera === 'DPU';

  if (isDPU) {
    return {
      instituicaoNome: `${DPU_INSTITUCIONAL.nome} em ${ufInfo.estado || unidade.uf} (DPU/${unidade.uf})`,
      siteInstituicao: DPU_INSTITUCIONAL.siteNacional,
      siteUnidadeLocal: unidade.site || ufInfo.dpuSite || DPU_INSTITUCIONAL.diretorioUnidades,
      siteAtendimentoOnline: DPU_INSTITUCIONAL.atendimentoOnline,
      siteOutrasUnidadesEstado: ufInfo.dpuSite || DPU_INSTITUCIONAL.diretorioUnidades,
      siteOuvidoriaDenuncia: 'https://www.dpu.def.br/ouvidoria',
      isCapital: ufInfo.capital ? unidade.cidade.toLowerCase() === ufInfo.capital.toLowerCase() : true,
      redesSociais: DPU_INSTITUCIONAL.redesSociais
    };
  }

  return {
    instituicaoNome: ufInfo.dpeNome || `Defensoria Pública do Estado (${unidade.uf})`,
    siteInstituicao: ufInfo.dpeSite || unidade.site,
    siteUnidadeLocal: unidade.site || ufInfo.dpeSite,
    siteAtendimentoOnline: ufInfo.dpeAtendimentoOnline || ufInfo.dpeSite,
    siteOutrasUnidadesEstado: ufInfo.dpeUnidadesInterior || ufInfo.dpeSite,
    siteOuvidoriaDenuncia: OUVIDORIAS_E_DENUNCIAS_DPE_POR_UF[unidade.uf]?.urlOuvidoria || ufInfo.dpeSite,
    isCapital: ufInfo.capital ? unidade.cidade.toLowerCase() === ufInfo.capital.toLowerCase() : true,
    redesSociais: REDES_SOCIAIS_DPE_POR_UF[unidade.uf] || {}
  };
}

/**
 * ============================================================================
 * PASSO 4: OBSERVATÓRIOS, FORMULÁRIOS DIGITAIS DE DENÚNCIAS E OUVIDORIAS
 * (Acesso Digital de Qualquer Localidade — DPU e Defensorias Estaduais/DF)
 * ============================================================================
 */
export const OBSERVATORIOS_E_DENUNCIAS_DIGITAIS = [
  {
    id: 'oges-dpu-garimpo-socioambiental',
    titulo: 'OGES/DPU — Observatório sobre Garimpo e Efeitos Socioambientais (Denúncias)',
    orgao: 'DPU — Defensoria Pública da União',
    esfera: 'DPU',
    destaque: true,
    tipoCanal: 'Observatório e Formulário de Denúncias (Aceita relato anônimo)',
    url: 'https://oges.dpu.def.br/',
    publicos: [
      'povos_indigenas',
      'comunidades_tradicionais',
      'escravidao_contemporanea',
      'seguranca_alimentar_calamidades',
      'paciente_saude',
      'moradia_terra'
    ],
    processos: [
      'direitos_povos_indigenas_territorio',
      'direitos_comunidades_tradicionais_quilombolas',
      'resgate_trabalho_escravo_contemporaneo',
      'seguranca_alimentar_desastres_calamidades'
    ],
    descricao:
      'Plataforma oficial da DPU para recebimento de denúncias (inclusive anônimas) e monitoramento de impactos socioambientais provocados pelo garimpo ilegal, contaminação por mercúrio, invasão de terras indígenas/quilombolas e violações contra comunidades tradicionais e ribeirinhas.'
  },
  {
    id: 'portal-direitos-humanos-observatorios-dpu',
    titulo: 'Portal de Direitos Humanos e Observatórios Temáticos da DPU',
    orgao: 'DPU — Defensoria Nacional e Regional de Direitos Humanos (DNDH / DRDH)',
    esfera: 'DPU',
    destaque: true,
    tipoCanal: 'Portal de Observatórios e Grupos de Trabalho',
    url: 'https://direitoshumanos.dpu.def.br/',
    publicos: [
      'povos_indigenas',
      'comunidades_tradicionais',
      'politicas_etnorraciais',
      'lgbtqia',
      'mulheres',
      'situacao_rua',
      'catadores_reciclaveis',
      'migrantes_refugiados_apatridas',
      'vitimas_trafico_pessoas',
      'escravidao_contemporanea',
      'acusado_preso_familia',
      'idosos_pcd'
    ],
    processos: [
      'combate_racismo_intolerancia_patrimonio',
      'direitos_povos_indigenas_territorio',
      'direitos_comunidades_tradicionais_quilombolas',
      'direitos_catadores_materiais_reciclaveis',
      'protecao_vitimas_trafico_pessoas',
      'resgate_trabalho_escravo_contemporaneo',
      'imigracao_refugio_apatridia_internacional',
      'defesa_criminal_prisao_tortura',
      'retificacao_nome_genero_documentos_rua'
    ],
    descricao:
      'Centraliza os Observatórios em Direitos Humanos e os 15 Grupos de Trabalho (GTs) da DPU, recebendo comunicações de violações coletivas, conflitos fundiários, racismo, violência contra comunidades tradicionais e atuação internacional.'
  },
  {
    id: 'observatorio-cotas-raciais-enem-dpu',
    titulo: 'Observatório das Cotas Raciais e Observatório do ENEM (DPU)',
    orgao: 'DPU — GT Políticas Etnorraciais e Educação',
    esfera: 'DPU',
    destaque: false,
    tipoCanal: 'Observatório e Canal de Relatos Educacionais',
    url: 'https://direitoshumanos.dpu.def.br/observatorios-em-direitos-humanos/',
    publicos: [
      'crianca_adolescente',
      'politicas_etnorraciais',
      'povos_indigenas',
      'comunidades_tradicionais',
      'idosos_pcd',
      'lgbtqia',
      'baixa_renda_familia',
      'militares_eleitoral_cpf'
    ],
    processos: [
      'enem_fies_prouni_universidade_concursos_federais',
      'combate_racismo_intolerancia_patrimonio'
    ],
    descricao:
      'Monitora e recebe relatos sobre irregularidades, fraudes ou eliminações injustas em bancas de heteroidentificação e no Sistema de Cotas (universidades e concursos públicos federais), bem como barreiras de acessibilidade e problemas no ENEM, FIES e ProUni.'
  },
  {
    id: 'observatorio-violencia-mulheres-negras-dpu',
    titulo: 'Observatórios da Violência contra as Mulheres e contra Pessoas Negras (DPU)',
    orgao: 'DPU — GT Mulheres e GT Políticas Etnorraciais',
    esfera: 'DPU',
    destaque: false,
    tipoCanal: 'Observatório de Direitos Humanos e Gênero/Raça',
    url: 'https://direitoshumanos.dpu.def.br/grupos-de-trabalho/',
    publicos: ['mulheres', 'politicas_etnorraciais', 'lgbtqia', 'vitimas_trafico_pessoas'],
    processos: [
      'medida_protetiva_maria_da_penha',
      'combate_racismo_intolerancia_patrimonio',
      'protecao_vitimas_trafico_pessoas'
    ],
    descricao:
      'Canal da DPU voltado ao monitoramento e enfrentamento da violência política de gênero, discriminação contra mulheres (inclusive migrantes e privadas de liberdade), racismo institucional e intolerância religiosa.'
  },
  {
    id: 'observatorio-hanseniase-saude-nnis-dpu',
    titulo: 'Observatório Nacional de Direitos Humanos e Saúde / Interiorização em Saúde (NNIS/DPU)',
    orgao: 'DPU — GT Saúde e Observatório de Direitos Humanos',
    esfera: 'DPU',
    destaque: false,
    tipoCanal: 'Observatório e Atendimento Digital em Saúde Federal',
    url: 'https://sisdpu.dpu.def.br/',
    publicos: ['paciente_saude', 'idosos_pcd', 'baixa_renda_familia', 'crianca_adolescente'],
    processos: ['medicamentos_cirurgia_uti_sus', 'cancelamento_plano_saude_pcd_idoso'],
    descricao:
      'Acesso digital ao atendimento da DPU (SISDPU) e ao Núcleo Nacional de Interiorização em Saúde (NNIS) para pedidos urgentes de medicamentos de alto custo no SUS (Tema 1234/STF) e acompanhamento pelo Observatório Nacional de Direitos Humanos e Hanseníase.'
  },
  {
    id: 'sisdpu-atendimento-peticionamento-digital',
    titulo: 'SISDPU — Plataforma Digital de Solicitação de Atendimento da DPU (Qualquer Cidade)',
    orgao: 'DPU — Defensoria Pública da União',
    esfera: 'DPU',
    destaque: true,
    tipoCanal: 'Formulário Digital de Atendimento (Gov.br)',
    url: 'https://sisdpu.dpu.def.br/',
    publicos: [
      'trabalhador_inss',
      'idosos_pcd',
      'baixa_renda_familia',
      'paciente_saude',
      'crianca_adolescente',
      'migrantes_refugiados_apatridas',
      'militares_eleitoral_cpf',
      'moradia_terra'
    ],
    processos: [
      'bpc_loas_idoso_pcd',
      'auxilio_doenca_aposentadoria_seguro_defeso_inss',
      'bolsa_familia_auxilios_fgts_caixa',
      'medicamentos_cirurgia_uti_sus',
      'enem_fies_prouni_universidade_concursos_federais',
      'imigracao_refugio_apatridia_internacional',
      'cpf_receita_federal_militar_eleitoral'
    ],
    descricao:
      'Sistema eletrônico nacional da DPU onde qualquer cidadão com acesso à internet pode abrir pedido de assistência jurídica gratuita (BPC/LOAS, INSS, Caixa Econômica, Saúde, FIES, Migração) sem precisar ir presencialmente até a sede.'
  },
  {
    id: 'ouvidoria-geral-dpu-falabr',
    titulo: 'Ouvidoria-Geral da DPU e Formulário Eletrônico de Denúncias (Fala.BR)',
    orgao: 'DPU — Ouvidoria-Geral da Defensoria Pública da União',
    esfera: 'DPU',
    destaque: false,
    tipoCanal: 'Ouvidoria e Formulário Oficial de Denúncias',
    url: 'https://www.dpu.def.br/ouvidoria',
    publicos: [
      'baixa_renda_familia',
      'trabalhador_inss',
      'idosos_pcd',
      'acusado_preso_familia',
      'situacao_rua',
      'militares_eleitoral_cpf'
    ],
    processos: [
      'defesa_criminal_prisao_tortura',
      'bpc_loas_idoso_pcd',
      'auxilio_doenca_aposentadoria_seguro_defeso_inss',
      'cpf_receita_federal_militar_eleitoral'
    ],
    descricao:
      'Canal oficial da Ouvidoria da DPU para envio de denúncias de violações de direitos humanos, reclamações, solicitações de providências e acompanhamento da atuação defensorial em todo o país.'
  },
  {
    id: 'sistema-ipe-trabalho-escravo-denuncia',
    titulo: 'Sistema Ipê — Formulário Nacional de Denúncia de Trabalho Escravo (Parceria GTCEC/DPU)',
    orgao: 'Ministério do Trabalho e Emprego em articulação com o GT Combate à Escravidão (DPU)',
    esfera: 'DPU',
    destaque: true,
    tipoCanal: 'Formulário Digital Sigiloso / Anônimo',
    url: 'https://ipe.sit.trabalho.gov.br/',
    publicos: ['escravidao_contemporanea', 'vitimas_trafico_pessoas', 'trabalhador_inss', 'povos_indigenas', 'migrantes_refugiados_apatridas'],
    processos: ['resgate_trabalho_escravo_contemporaneo', 'protecao_vitimas_trafico_pessoas'],
    descricao:
      'Canal digital exclusivo e sigiloso para denunciar situações de trabalho análogo à escravidão, trabalho forçado, servidão por dívida ou condições degradantes em áreas urbanas, rurais ou garimpos, acionando as equipes de fiscalização e o GTCEC da DPU.'
  },
  {
    id: 'observatorio-comunidades-moradia-dpesp',
    titulo: 'Observatório das Comunidades e Núcleos de Habitação/Conflitos Fundiários (DPEs)',
    orgao: 'Defensorias Públicas Estaduais (Ex.: Observatório das Comunidades DPE-SP e Núcleos de Terras)',
    esfera: 'DPE',
    destaque: false,
    tipoCanal: 'Observatório Estadual de Moradia e Conflitos Urbanos',
    url: 'https://www.defensoria.sp.def.br/nucleos-especializados',
    publicos: ['moradia_terra', 'situacao_rua', 'catadores_reciclaveis', 'comunidades_tradicionais', 'seguranca_alimentar_calamidades'],
    processos: ['despejo_usucapiao_moradia_incra', 'direitos_catadores_materiais_reciclaveis', 'seguranca_alimentar_desastres_calamidades'],
    descricao:
      'Atuação estratégica das Defensorias Estaduais (como o Observatório das Comunidades e os Núcleos de Habitação e Urbanismo) para mediação extrajudicial e prevenção de despejos coletivos, regularização fundiária e atendimento a comunidades vulneráveis.'
  }
];

/**
 * Mapeamento dos Portais Digitais de Ouvidoria, Denúncias de Direitos Humanos e Atendimento Online
 * das 27 Defensorias Públicas Estaduais e do DF (DPEs e DPDF)
 */
export const OUVIDORIAS_E_DENUNCIAS_DPE_POR_UF = {
  AC: {
    nomeCanal: 'Ouvidoria-Geral e Atendimento Virtual DPE-AC',
    urlOuvidoria: 'https://defensoria.ac.def.br/ouvidoria/',
    urlAtendimentoDigital: 'https://defensoria.ac.def.br/atendimento-virtual/'
  },
  AL: {
    nomeCanal: 'Ouvidoria-Geral e Atendimento Digital DPE-AL',
    urlOuvidoria: 'https://www.defensoria.al.def.br/ouvidoria/',
    urlAtendimentoDigital: 'https://www.defensoria.al.def.br/atendimento/'
  },
  AM: {
    nomeCanal: 'Ouvidoria-Geral e Agendamento Digital DPE-AM',
    urlOuvidoria: 'https://www.defensoria.am.def.br/ouvidoria/',
    urlAtendimentoDigital: 'https://atendimento.defensoria.am.def.br'
  },
  AP: {
    nomeCanal: 'Ouvidoria e Atendimento Online DPE-AP',
    urlOuvidoria: 'https://defensoria.ap.def.br/ouvidoria',
    urlAtendimentoDigital: 'https://defensoria.ap.def.br/atendimento'
  },
  BA: {
    nomeCanal: 'Ouvidoria Cidadã e Agendamento Online DPE-BA',
    urlOuvidoria: 'https://www.defensoria.ba.def.br/ouvidoria/',
    urlAtendimentoDigital: 'https://agenda.defensoria.ba.def.br'
  },
  CE: {
    nomeCanal: 'Ouvidoria-Geral e Núcleos de Direitos Humanos DPCE',
    urlOuvidoria: 'https://www.defensoria.ce.def.br/ouvidoria/',
    urlAtendimentoDigital: 'https://www.defensoria.ce.def.br/atendimento/'
  },
  DF: {
    nomeCanal: 'Ouvidoria e Central de Atendimento ao Cidadão DPDF',
    urlOuvidoria: 'https://www.defensoria.df.gov.br/ouvidoria/',
    urlAtendimentoDigital: 'https://www.defensoria.df.gov.br/atendimento-ao-cidadao/'
  },
  ES: {
    nomeCanal: 'Ouvidoria-Geral e Atendimento Online DPES',
    urlOuvidoria: 'https://www.defensoria.es.def.br/ouvidoria/',
    urlAtendimentoDigital: 'https://www.defensoria.es.def.br/atendimento-ao-cidadao/'
  },
  GO: {
    nomeCanal: 'Ouvidoria-Geral e Formulário Digital DPE-GO',
    urlOuvidoria: 'https://www.defensoria.go.def.br/ouvidoria/',
    urlAtendimentoDigital: 'https://www.defensoria.go.def.br/atendimento/'
  },
  MA: {
    nomeCanal: 'Ouvidoria Externa e Atendimento Online DPE-MA',
    urlOuvidoria: 'https://defensoria.ma.def.br/ouvidoria',
    urlAtendimentoDigital: 'https://defensoria.ma.def.br/atendimento-online'
  },
  MG: {
    nomeCanal: 'Ouvidoria-Geral e Portal de Atendimento Digital DPMG',
    urlOuvidoria: 'https://defensoria.mg.def.br/ouvidoria/',
    urlAtendimentoDigital: 'https://defensoria.mg.def.br/atendimento/'
  },
  MS: {
    nomeCanal: 'Ouvidoria-Geral e Atendimento Online DPGE-MS',
    urlOuvidoria: 'https://www.defensoria.ms.def.br/ouvidoria/',
    urlAtendimentoDigital: 'https://www.defensoria.ms.def.br/atendimento/'
  },
  MT: {
    nomeCanal: 'Ouvidoria-Geral e Formulários Digitais DPEMT',
    urlOuvidoria: 'https://www.defensoria.mt.def.br/ouvidoria',
    urlAtendimentoDigital: 'https://www.defensoria.mt.def.br/atendimento'
  },
  PA: {
    nomeCanal: 'Ouvidoria-Geral e Balcão Virtual DPE-PA',
    urlOuvidoria: 'https://www.defensoria.pa.def.br/ouvidoria',
    urlAtendimentoDigital: 'https://www.defensoria.pa.def.br/atendimento'
  },
  PB: {
    nomeCanal: 'Ouvidoria-Geral e Atendimento Online DPE-PB',
    urlOuvidoria: 'https://defensoria.pb.def.br/ouvidoria/',
    urlAtendimentoDigital: 'https://defensoria.pb.def.br/atendimento/'
  },
  PE: {
    nomeCanal: 'Ouvidoria Cidadã e Atendimento Digital DPPE',
    urlOuvidoria: 'https://www.defensoria.pe.def.br/ouvidoria/',
    urlAtendimentoDigital: 'https://www.defensoria.pe.def.br/atendimento/'
  },
  PI: {
    nomeCanal: 'Ouvidoria-Geral e Atendimento Online DPE-PI',
    urlOuvidoria: 'https://www.defensoria.pi.def.br/ouvidoria/',
    urlAtendimentoDigital: 'https://www.defensoria.pi.def.br/atendimento/'
  },
  PR: {
    nomeCanal: 'Ouvidoria-Geral e Plataforma Digital Luna DPE-PR',
    urlOuvidoria: 'https://www.defensoriapublica.pr.def.br/Pagina/Ouvidoria-Geral',
    urlAtendimentoDigital: 'https://luna.defensoriapublica.pr.def.br'
  },
  RJ: {
    nomeCanal: 'Ouvidoria-Geral e App Defensoria Online DPRJ',
    urlOuvidoria: 'https://defensoria.rj.def.br/ouvidoria',
    urlAtendimentoDigital: 'https://defensoria.rj.def.br/atendimento'
  },
  RN: {
    nomeCanal: 'Ouvidoria-Geral e Atendimento Digital DPE-RN',
    urlOuvidoria: 'https://www.defensoria.rn.def.br/ouvidoria',
    urlAtendimentoDigital: 'https://www.defensoria.rn.def.br/atendimento'
  },
  RO: {
    nomeCanal: 'Ouvidoria-Geral e Atendimento Virtual DPE-RO',
    urlOuvidoria: 'https://www.defensoria.ro.def.br/ouvidoria/',
    urlAtendimentoDigital: 'https://www.defensoria.ro.def.br/atendimento-virtual/'
  },
  RR: {
    nomeCanal: 'Ouvidoria-Geral e Atendimento Digital DPE-RR',
    urlOuvidoria: 'https://www.defensoria.rr.def.br/ouvidoria/',
    urlAtendimentoDigital: 'https://www.defensoria.rr.def.br/atendimento/'
  },
  RS: {
    nomeCanal: 'Ouvidoria-Geral e Formulários Digitais DPE-RS',
    urlOuvidoria: 'https://www.defensoria.rs.def.br/ouvidoria',
    urlAtendimentoDigital: 'https://www.defensoria.rs.def.br/locais-de-atendimento'
  },
  SC: {
    nomeCanal: 'Ouvidoria-Geral e Atendimento Online DPE-SC',
    urlOuvidoria: 'https://www.defensoria.sc.def.br/ouvidoria/',
    urlAtendimentoDigital: 'https://www.defensoria.sc.def.br/atendimento/'
  },
  SE: {
    nomeCanal: 'Ouvidoria-Geral e Atendimento Digital DPE-SE',
    urlOuvidoria: 'https://www.defensoria.se.def.br/ouvidoria/',
    urlAtendimentoDigital: 'https://www.defensoria.se.def.br/atendimento/'
  },
  SP: {
    nomeCanal: 'Ouvidoria-Geral, Núcleos Especializados e Agendamento Digital DPE-SP',
    urlOuvidoria: 'https://www.defensoria.sp.def.br/ouvidoria',
    urlAtendimentoDigital: 'https://www.defensoria.sp.def.br/atendimento/agende-seu-atendimento'
  },
  TO: {
    nomeCanal: 'Ouvidoria-Geral e Atendimento Online DPE-TO',
    urlOuvidoria: 'https://www.defensoria.to.def.br/ouvidoria',
    urlAtendimentoDigital: 'https://www.defensoria.to.def.br/atendimento'
  }
};

export const UNIDADES_DEFENSORIA = [
  // ===================== NORTE =====================
  {
    id: 'dpe-ac-riobranco',
    nome: 'DPE-AC — Sede da Capital e Atendimento Cível/Família (Rio Branco)',
    instituicao: 'Defensoria Pública do Estado do Acre (DPE-AC)',
    esfera: 'DPE',
    uf: 'AC',
    cidade: 'Rio Branco',
    isCapital: true,
    endereco: 'Av. Antônio da Rocha Viana, 3057 - Bairro Santa Quitéria, Rio Branco - AC, 69918-700',
    telefone: '(68) 3215-4176',
    horario: 'Segunda a Sexta, 07h às 14h',
    site: 'https://defensoria.ac.def.br',
    lat: -9.9619,
    lng: -67.8243,
    servicos: ['Família', 'Saúde', 'Criminal', 'Direitos da Mulher', 'Cível e Consumidor']
  },
  {
    id: 'dpu-ac-riobranco',
    nome: 'DPU — Defensoria Pública da União na Capital (Rio Branco/AC)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'AC',
    cidade: 'Rio Branco',
    isCapital: true,
    endereco: 'Rua Alvorada, 718 - Bairro Bosque, Rio Branco - AC, 69900-631',
    telefone: '(68) 3212-3800',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-acre',
    lat: -9.9635,
    lng: -67.8132,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Saúde Federal', 'Caixa Econômica Federal', 'Imigração e Refúgio']
  },
  {
    id: 'dpe-am-manaus',
    nome: 'DPE-AM — Sede da Capital / Casa da Cidadania (Manaus)',
    instituicao: 'Defensoria Pública do Estado do Amazonas (DPE-AM)',
    esfera: 'DPE',
    uf: 'AM',
    cidade: 'Manaus',
    isCapital: true,
    endereco: 'Av. André Araújo, 679 - Aleixo, Manaus - AM, 69060-000',
    telefone: '129 / (92) 3198-1200',
    horario: 'Segunda a Sexta, 08h às 14h',
    site: 'https://www.defensoria.am.def.br',
    lat: -3.1036,
    lng: -59.9975,
    servicos: ['Família', 'Saúde', 'Criminal', 'Direitos da Mulher', 'Moradia', 'Consumidor']
  },
  {
    id: 'dpu-am-manaus',
    nome: 'DPU — Defensoria Pública da União na Capital (Manaus/AM)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'AM',
    cidade: 'Manaus',
    isCapital: true,
    endereco: 'Av. Ayrão, 671 - Praça 14 de Janeiro, Manaus - AM, 69020-200',
    telefone: '(92) 3133-1600',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-amazonas',
    lat: -3.1243,
    lng: -60.0148,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Auxílios Federais', 'Comunidades Indígenas', 'Imigração e Refúgio']
  },
  {
    id: 'dpe-ap-macapa',
    nome: 'DPE-AP — Sede Central da Capital (Macapá)',
    instituicao: 'Defensoria Pública do Estado do Amapá (DPE-AP)',
    esfera: 'DPE',
    uf: 'AP',
    cidade: 'Macapá',
    isCapital: true,
    endereco: 'Rua Eliezer Levy, 1157 - Centro, Macapá - AP, 68900-083',
    telefone: '129 / (96) 98144-7652',
    horario: 'Segunda a Sexta, 07h30 às 13h30',
    site: 'https://defensoria.ap.def.br',
    lat: 0.0369,
    lng: -51.0664,
    servicos: ['Família', 'Saúde', 'Criminal', 'Direitos da Mulher', 'Consumidor']
  },
  {
    id: 'dpu-ap-macapa',
    nome: 'DPU — Defensoria Pública da União na Capital (Macapá/AP)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'AP',
    cidade: 'Macapá',
    isCapital: true,
    endereco: 'Av. Ernestino Borges, 535 - Julião Ramos, Macapá - AP, 68908-198',
    telefone: '(96) 3213-3700',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-amapa',
    lat: 0.0445,
    lng: -51.0619,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Saúde Federal']
  },
  {
    id: 'dpe-pa-belem',
    nome: 'DPE-PA — Núcleo Central da Capital (Belém)',
    instituicao: 'Defensoria Pública do Estado do Pará (DPE-PA)',
    esfera: 'DPE',
    uf: 'PA',
    cidade: 'Belém',
    isCapital: true,
    endereco: 'Travessa Padre Prudêncio, 154 - Campina, Belém - PA, 66019-080',
    telefone: '129 / (91) 3201-2700',
    horario: 'Segunda a Sexta, 08h às 14h',
    site: 'https://www.defensoria.pa.def.br',
    lat: -1.4549,
    lng: -48.5008,
    servicos: ['Família', 'Saúde', 'Criminal', 'Moradia e Terras', 'Direitos da Mulher', 'Consumidor']
  },
  {
    id: 'dpu-pa-belem',
    nome: 'DPU — Defensoria Pública da União na Capital (Belém/PA)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'PA',
    cidade: 'Belém',
    isCapital: true,
    endereco: 'Travessa Tuinambás, 461 - Batista Campos, Belém - PA, 66033-815',
    telefone: '(91) 3366-6950',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-para',
    lat: -1.4609,
    lng: -48.4918,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Povos Tradicionais', 'Caixa Econômica Federal']
  },
  {
    id: 'dpe-ro-portovelho',
    nome: 'DPE-RO — Sede de Atendimento da Capital (Porto Velho)',
    instituicao: 'Defensoria Pública do Estado de Rondônia (DPE-RO)',
    esfera: 'DPE',
    uf: 'RO',
    cidade: 'Porto Velho',
    isCapital: true,
    endereco: 'Av. Governador Jorge Teixeira, 1722 - Embratel, Porto Velho - RO, 76820-841',
    telefone: '129 / (69) 3217-4717',
    horario: 'Segunda a Sexta, 07h30 às 13h30',
    site: 'https://www.defensoria.ro.def.br',
    lat: -8.7547,
    lng: -63.8902,
    servicos: ['Família', 'Saúde', 'Criminal', 'Direitos da Mulher', 'Consumidor']
  },
  {
    id: 'dpu-ro-portovelho',
    nome: 'DPU — Defensoria Pública da União na Capital (Porto Velho/RO)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'RO',
    cidade: 'Porto Velho',
    isCapital: true,
    endereco: 'Av. Calama, 2327 - São João Bosco, Porto Velho - RO, 76803-778',
    telefone: '(69) 3219-8300',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-rondonia',
    lat: -8.7568,
    lng: -63.8965,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Saúde Federal']
  },
  {
    id: 'dpe-rr-boavista',
    nome: 'DPE-RR — Sede Cível e Família da Capital (Boa Vista)',
    instituicao: 'Defensoria Pública do Estado de Roraima (DPE-RR)',
    esfera: 'DPE',
    uf: 'RR',
    cidade: 'Boa Vista',
    isCapital: true,
    endereco: 'Av. Sebastião Diniz, 1165 - Centro, Boa Vista - RR, 69301-088',
    telefone: '129 / (95) 2121-4750',
    horario: 'Segunda a Sexta, 08h às 14h',
    site: 'https://www.defensoria.rr.def.br',
    lat: 2.8235,
    lng: -60.6758,
    servicos: ['Família', 'Saúde', 'Criminal', 'Direitos da Mulher', 'Infância']
  },
  {
    id: 'dpu-rr-boavista',
    nome: 'DPU — Defensoria Pública da União na Capital (Boa Vista/RR)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'RR',
    cidade: 'Boa Vista',
    isCapital: true,
    endereco: 'Av. Capitão Ene Garcez, 1696 - São Francisco, Boa Vista - RR, 69305-135',
    telefone: '(95) 3198-4000',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-roraima',
    lat: 2.8331,
    lng: -60.6736,
    servicos: ['Imigração e Refúgio', 'INSS e Previdência', 'BPC/LOAS', 'Povos Indígenas']
  },
  {
    id: 'dpe-to-palmas',
    nome: 'DPE-TO — Sede de Atendimento da Capital (Palmas)',
    instituicao: 'Defensoria Pública do Estado do Tocantins (DPE-TO)',
    esfera: 'DPE',
    uf: 'TO',
    cidade: 'Palmas',
    isCapital: true,
    endereco: 'Quadra 502 Sul, Av. Joaquim Teotônio Segurado - Plano Diretor Sul, Palmas - TO, 77021-654',
    telefone: '129 / 0800 644 3119',
    horario: 'Segunda a Sexta, 08h às 14h / 14h às 17h',
    site: 'https://www.defensoria.to.def.br',
    lat: -10.2128,
    lng: -48.3308,
    servicos: ['Família', 'Saúde', 'Criminal', 'Moradia', 'Direitos da Mulher', 'Consumidor']
  },
  {
    id: 'dpu-to-palmas',
    nome: 'DPU — Defensoria Pública da União na Capital (Palmas/TO)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'TO',
    cidade: 'Palmas',
    isCapital: true,
    endereco: 'Quadra 104 Norte, Rua NE 07, Conjunto 02, Lote 43 - Plano Diretor Norte, Palmas - TO, 77006-026',
    telefone: '(63) 3212-6500',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-tocantins',
    lat: -10.1802,
    lng: -48.3278,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Saúde Federal']
  },

  // ===================== NORDESTE =====================
  {
    id: 'dpe-al-maceio',
    nome: 'DPE-AL — Sede Central da Capital (Maceió)',
    instituicao: 'Defensoria Pública do Estado de Alagoas (DPE-AL)',
    esfera: 'DPE',
    uf: 'AL',
    cidade: 'Maceió',
    isCapital: true,
    endereco: 'Av. Comendador Leão, 555 - Poço, Maceió - AL, 57025-000',
    telefone: '129 / (82) 3315-2782',
    horario: 'Segunda a Sexta, 08h às 13h30',
    site: 'https://www.defensoria.al.def.br',
    lat: -9.6565,
    lng: -35.7248,
    servicos: ['Família', 'Saúde', 'Criminal', 'Consumidor', 'Direitos da Mulher']
  },
  {
    id: 'dpu-al-maceio',
    nome: 'DPU — Defensoria Pública da União na Capital (Maceió/AL)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'AL',
    cidade: 'Maceió',
    isCapital: true,
    endereco: 'Av. Tomás Espíndola, 360 - Farol, Maceió - AL, 57051-000',
    telefone: '(82) 2122-7250',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-alagoas',
    lat: -9.6512,
    lng: -35.7364,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Saúde Federal']
  },
  {
    id: 'dpe-ba-salvador-jardimbaiano',
    nome: 'DPE-BA — Sede da Capital / Casa de Acesso à Justiça I (Salvador)',
    instituicao: 'Defensoria Pública do Estado da Bahia (DPE-BA)',
    esfera: 'DPE',
    uf: 'BA',
    cidade: 'Salvador',
    isCapital: true,
    endereco: 'Rua Arquimedes Gonçalves, 271 - Jardim Baiano, Nazaré, Salvador - BA, 40050-300',
    telefone: '129 / 0800 071 3121',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.defensoria.ba.def.br',
    lat: -12.9765,
    lng: -38.5042,
    servicos: ['Família', 'Saúde', 'Direitos da Mulher', 'Idoso e PcD', 'Consumidor', 'Moradia']
  },
  {
    id: 'dpu-ba-salvador',
    nome: 'DPU — Defensoria Pública da União na Capital (Salvador/BA)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'BA',
    cidade: 'Salvador',
    isCapital: true,
    endereco: 'Rua Frei Vicente, 12 - Nazaré, Salvador - BA, 40050-260',
    telefone: '(71) 3254-7100',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-bahia',
    lat: -12.9794,
    lng: -38.5078,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'FIES e Universidades']
  },
  {
    id: 'dpe-ba-feiradesantana',
    nome: 'DPE-BA — 1ª Regional do Interior (Feira de Santana)',
    instituicao: 'Defensoria Pública do Estado da Bahia (DPE-BA)',
    esfera: 'DPE',
    uf: 'BA',
    cidade: 'Feira de Santana',
    isCapital: false,
    endereco: 'Av. Maria Quitéria, 1235 - Ponto Central, Feira de Santana - BA, 44075-005',
    telefone: '129 / 0800 071 3121',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.defensoria.ba.def.br/onde-estamos/',
    lat: -12.2535,
    lng: -38.9554,
    servicos: ['Família', 'Saúde', 'Criminal', 'Consumidor']
  },
  {
    id: 'dpe-ce-fortaleza',
    nome: 'DPCE — Sede Central da Capital (Fortaleza)',
    instituicao: 'Defensoria Pública Geral do Estado do Ceará (DPCE)',
    esfera: 'DPE',
    uf: 'CE',
    cidade: 'Fortaleza',
    isCapital: true,
    endereco: 'Av. Pinto Bandeira, 1111 - Engenheiro Luciano Cavalcante, Fortaleza - CE, 60811-320',
    telefone: '129 / (85) 3101-3434',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.defensoria.ce.def.br',
    lat: -3.7768,
    lng: -38.4852,
    servicos: ['Família', 'Saúde', 'Criminal', 'Direitos da Mulher', 'Consumidor', 'Moradia']
  },
  {
    id: 'dpu-ce-fortaleza',
    nome: 'DPU — Defensoria Pública da União na Capital (Fortaleza/CE)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'CE',
    cidade: 'Fortaleza',
    isCapital: true,
    endereco: 'Rua Marcondes Pereira, 834 - Dionísio Torres, Fortaleza - CE, 60130-060',
    telefone: '(85) 3194-5000',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-ceara',
    lat: -3.7495,
    lng: -38.5048,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Saúde Federal']
  },
  {
    id: 'dpe-ma-saoluis',
    nome: 'DPE-MA — Sede Central da Capital (São Luís)',
    instituicao: 'Defensoria Pública do Estado do Maranhão (DPE-MA)',
    esfera: 'DPE',
    uf: 'MA',
    cidade: 'São Luís',
    isCapital: true,
    endereco: 'Rua da Estrela, 421 - Praia Grande (Centro Histórico), São Luís - MA, 65010-200',
    telefone: '129 / (98) 3221-6110',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://defensoria.ma.def.br',
    lat: -2.5297,
    lng: -44.3061,
    servicos: ['Família', 'Saúde', 'Criminal', 'Direitos da Mulher', 'Consumidor', 'Idoso']
  },
  {
    id: 'dpu-ma-saoluis',
    nome: 'DPU — Defensoria Pública da União na Capital (São Luís/MA)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'MA',
    cidade: 'São Luís',
    isCapital: true,
    endereco: 'Rua Grande, 83 - Centro, São Luís - MA, 65020-250',
    telefone: '(98) 3131-5600',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-maranhao',
    lat: -2.5305,
    lng: -44.2991,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Comunidades Quilombolas']
  },
  {
    id: 'dpe-pb-joaopessoa',
    nome: 'DPE-PB — Núcleo Central da Capital (João Pessoa)',
    instituicao: 'Defensoria Pública do Estado da Paraíba (DPE-PB)',
    esfera: 'DPE',
    uf: 'PB',
    cidade: 'João Pessoa',
    isCapital: true,
    endereco: 'Av. Monsenhor Walfredo Leal, 487 - Tambiá, João Pessoa - PB, 58020-540',
    telefone: '129 / (83) 3221-6320',
    horario: 'Segunda a Sexta, 08h às 14h',
    site: 'https://defensoria.pb.def.br',
    lat: -7.1165,
    lng: -34.8719,
    servicos: ['Família', 'Saúde', 'Criminal', 'Direitos da Mulher', 'Consumidor']
  },
  {
    id: 'dpu-pb-joaopessoa',
    nome: 'DPU — Defensoria Pública da União na Capital (João Pessoa/PB)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'PB',
    cidade: 'João Pessoa',
    isCapital: true,
    endereco: 'Rua das Trincheiras, 174 - Centro, João Pessoa - PB, 58011-000',
    telefone: '(83) 3533-4600',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-paraiba',
    lat: -7.1229,
    lng: -34.8851,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Saúde Federal']
  },
  {
    id: 'dpe-pe-recife',
    nome: 'DPPE — Sede Central da Capital (Recife)',
    instituicao: 'Defensoria Pública do Estado de Pernambuco (DPPE)',
    esfera: 'DPE',
    uf: 'PE',
    cidade: 'Recife',
    isCapital: true,
    endereco: 'Rua Marquês do Amorim, 127 - Boa Vista, Recife - PE, 50070-330',
    telefone: '0800 081 0129 / (81) 98255-0852',
    horario: 'Segunda a Sexta, 08h às 16h',
    site: 'https://www.defensoria.pe.def.br',
    lat: -8.0628,
    lng: -34.8924,
    servicos: ['Família', 'Saúde', 'Criminal', 'Direitos da Mulher', 'Consumidor', 'Moradia']
  },
  {
    id: 'dpu-pe-recife',
    nome: 'DPU — Defensoria Pública da União na Capital (Recife/PE)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'PE',
    cidade: 'Recife',
    isCapital: true,
    endereco: 'Av. Manoel Borba, 640 - Boa Vista, Recife - PE, 50070-000',
    telefone: '(81) 3194-2600',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-pernambuco',
    lat: -8.0615,
    lng: -34.8891,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Saúde Federal']
  },
  {
    id: 'dpe-pi-teresina',
    nome: 'DPE-PI — Central de Atendimento da Capital (Teresina)',
    instituicao: 'Defensoria Pública do Estado do Piauí (DPE-PI)',
    esfera: 'DPE',
    uf: 'PI',
    cidade: 'Teresina',
    isCapital: true,
    endereco: 'Rua Jaicós, 1435 - Ilhotas, Teresina - PI, 64014-060',
    telefone: '(86) 3233-9805 / (86) 99476-5262',
    horario: 'Segunda a Sexta, 08h às 14h',
    site: 'https://www.defensoria.pi.def.br',
    lat: -5.0846,
    lng: -42.8012,
    servicos: ['Família', 'Saúde', 'Criminal', 'Direitos da Mulher', 'Consumidor']
  },
  {
    id: 'dpu-pi-teresina',
    nome: 'DPU — Defensoria Pública da União na Capital (Teresina/PI)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'PI',
    cidade: 'Teresina',
    isCapital: true,
    endereco: 'Av. Nossa Senhora de Fátima, 2125 - Fátima, Teresina - PI, 64048-180',
    telefone: '(86) 3194-3500',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-piaui',
    lat: -5.0695,
    lng: -42.7892,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Saúde Federal']
  },
  {
    id: 'dpe-rn-natal',
    nome: 'DPE-RN — Sede de Primeiro Atendimento da Capital (Natal)',
    instituicao: 'Defensoria Pública do Estado do Rio Grande do Norte (DPE-RN)',
    esfera: 'DPE',
    uf: 'RN',
    cidade: 'Natal',
    isCapital: true,
    endereco: 'Rua Sérgio Severo, 2037 - Lagoa Nova, Natal - RN, 59063-380',
    telefone: '(84) 3232-9756 / 99931-7902',
    horario: 'Segunda a Sexta, 08h às 14h',
    site: 'https://www.defensoria.rn.def.br',
    lat: -5.8148,
    lng: -35.2116,
    servicos: ['Família', 'Saúde', 'Criminal', 'Direitos da Mulher', 'Consumidor']
  },
  {
    id: 'dpu-rn-natal',
    nome: 'DPU — Defensoria Pública da União na Capital (Natal/RN)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'RN',
    cidade: 'Natal',
    isCapital: true,
    endereco: 'Rua Raimundo Chaves, 2005 - Lagoa Nova, Natal - RN, 59064-390',
    telefone: '(84) 3344-5900',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-rio-grande-do-norte',
    lat: -5.8261,
    lng: -35.2098,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Saúde Federal']
  },
  {
    id: 'dpe-se-aracaju',
    nome: 'DPE-SE — Central de Atendimento da Capital (Aracaju)',
    instituicao: 'Defensoria Pública do Estado de Sergipe (DPE-SE)',
    esfera: 'DPE',
    uf: 'SE',
    cidade: 'Aracaju',
    isCapital: true,
    endereco: 'Travessa João Francisco da Silveira, 44 - Centro, Aracaju - SE, 49010-360',
    telefone: '129 / (79) 3205-3800',
    horario: 'Segunda a Sexta, 07h às 13h',
    site: 'https://www.defensoria.se.def.br',
    lat: -10.9125,
    lng: -37.0518,
    servicos: ['Família', 'Saúde', 'Criminal', 'Direitos da Mulher', 'Consumidor']
  },
  {
    id: 'dpu-se-aracaju',
    nome: 'DPU — Defensoria Pública da União na Capital (Aracaju/SE)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'SE',
    cidade: 'Aracaju',
    isCapital: true,
    endereco: 'Av. Beira Mar, 1064 - Treze de Julho, Aracaju - SE, 49020-010',
    telefone: '(79) 3218-8800',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-sergipe',
    lat: -10.9314,
    lng: -37.0481,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Saúde Federal']
  },

  // ===================== CENTRO-OESTE E DF =====================
  {
    id: 'dpdf-brasilia-centro',
    nome: 'DPDF — Núcleo Central de Brasília e Iniciais (Plano Piloto)',
    instituicao: 'Defensoria Pública do Distrito Federal (DPDF)',
    esfera: 'DPE',
    uf: 'DF',
    cidade: 'Brasília',
    isCapital: true,
    endereco: 'Setor Comercial Norte (SCN) Quadra 01, Conjunto G, Ed. Rossi Esplanada Business - Asa Norte, Brasília - DF, 70711-070',
    telefone: '129 / (61) 2196-4300',
    horario: 'Segunda a Sexta, 08h às 17h (Plantão 24h para urgências)',
    site: 'https://www.defensoria.df.gov.br',
    lat: -15.7868,
    lng: -47.8856,
    servicos: ['Família', 'Saúde (Câmara de Saúde)', 'Direitos da Mulher', 'Criminal', 'Infância', 'Consumidor', 'Moradia']
  },
  {
    id: 'dpdf-ceilandia',
    nome: 'DPDF — Núcleo de Assistência Jurídica de Ceilândia (Região Administrativa)',
    instituicao: 'Defensoria Pública do Distrito Federal (DPDF)',
    esfera: 'DPE',
    uf: 'DF',
    cidade: 'Brasília',
    isCapital: true,
    endereco: 'QNM 11, Área Especial 01, Fórum de Ceilândia - Ceilândia Centro, Brasília - DF, 72215-110',
    telefone: '129 / (61) 2196-4300',
    horario: 'Segunda a Sexta, 12h às 19h',
    site: 'https://www.defensoria.df.gov.br/nucleos-de-assistencia-juridica/',
    lat: -15.8205,
    lng: -48.1065,
    servicos: ['Família', 'Criminal', 'Violência Doméstica', 'Cível']
  },
  {
    id: 'dpu-df-brasilia',
    nome: 'DPU — Defensoria Pública da União na Capital Federal (Brasília/DF)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'DF',
    cidade: 'Brasília',
    isCapital: true,
    endereco: 'Setor Bancário Sul (SBS) Quadra 02, Bloco H, Lote 14 - Asa Sul, Brasília - DF, 70070-120',
    telefone: '(61) 3318-0200 / 0800 644 4048',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-distrito-federal',
    lat: -15.8002,
    lng: -47.8825,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Saúde Federal', 'Imigração e Refúgio']
  },
  {
    id: 'dpe-go-goiania',
    nome: 'DPE-GO — Sede da Capital / Unidade Marista (Goiânia)',
    instituicao: 'Defensoria Pública do Estado de Goiás (DPE-GO)',
    esfera: 'DPE',
    uf: 'GO',
    cidade: 'Goiânia',
    isCapital: true,
    endereco: 'Alameda Coronel Joaquim de Bastos, 282 - Setor Marista, Goiânia - GO, 74175-150',
    telefone: '129 / (62) 3201-7400',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.defensoria.go.def.br',
    lat: -16.6989,
    lng: -49.2611,
    servicos: ['Família', 'Saúde', 'Direitos da Mulher', 'Criminal', 'Consumidor', 'Moradia']
  },
  {
    id: 'dpu-go-goiania',
    nome: 'DPU — Defensoria Pública da União na Capital (Goiânia/GO)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'GO',
    cidade: 'Goiânia',
    isCapital: true,
    endereco: 'Av. Olinda, Quadra G, Lote 02, Park Lozandes, Goiânia - GO, 74884-120',
    telefone: '(62) 3235-9400',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-goias',
    lat: -16.7178,
    lng: -49.2392,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Saúde Federal']
  },
  {
    id: 'dpe-mt-cuiaba',
    nome: 'DPEMT — Núcleo Cível e de Família da Capital (Cuiabá)',
    instituicao: 'Defensoria Pública do Estado de Mato Grosso (DPEMT)',
    esfera: 'DPE',
    uf: 'MT',
    cidade: 'Cuiabá',
    isCapital: true,
    endereco: 'Av. Historiador Rubens de Mendonça (Av. do CPA), 2254 - Ed. American Business Center, Bosque da Saúde, Cuiabá - MT, 78050-000',
    telefone: '129 / (65) 99963-4454',
    horario: 'Segunda a Sexta, 12h às 18h',
    site: 'https://www.defensoria.mt.def.br',
    lat: -15.5812,
    lng: -56.0772,
    servicos: ['Família', 'Saúde', 'Direitos da Mulher', 'Consumidor', 'Moradia']
  },
  {
    id: 'dpu-mt-cuiaba',
    nome: 'DPU — Defensoria Pública da União na Capital (Cuiabá/MT)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'MT',
    cidade: 'Cuiabá',
    isCapital: true,
    endereco: 'Rua Estevão de Mendonça, 830 - Quilombo, Cuiabá - MT, 78043-405',
    telefone: '(65) 3614-1400',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-mato-grosso',
    lat: -15.5865,
    lng: -56.1038,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Comunidades Indígenas']
  },
  {
    id: 'dpe-ms-campogrande',
    nome: 'DPGE-MS — Unidade Centro da Capital (Campo Grande)',
    instituicao: 'Defensoria Pública do Estado de Mato Grosso do Sul (DPGE-MS)',
    esfera: 'DPE',
    uf: 'MS',
    cidade: 'Campo Grande',
    isCapital: true,
    endereco: 'Rua Barão do Rio Branco, 1463 - Centro, Campo Grande - MS, 79002-174',
    telefone: '129 / (67) 3317-4425',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.defensoria.ms.def.br',
    lat: -20.4618,
    lng: -54.6148,
    servicos: ['Família', 'Saúde', 'Direitos da Mulher', 'Criminal', 'Consumidor']
  },
  {
    id: 'dpu-ms-campogrande',
    nome: 'DPU — Defensoria Pública da União na Capital (Campo Grande/MS)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'MS',
    cidade: 'Campo Grande',
    isCapital: true,
    endereco: 'Rua Dom Aquino, 2350 - Centro, Campo Grande - MS, 79002-182',
    telefone: '(67) 3323-9800',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-mato-grosso-do-sul',
    lat: -20.4638,
    lng: -54.6052,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Povos Indígenas']
  },

  // ===================== SUDESTE =====================
  {
    id: 'dpe-es-vitoria',
    nome: 'DPES — Núcleo de Atendimento da Capital (Vitória)',
    instituicao: 'Defensoria Pública do Estado do Espírito Santo (DPES)',
    esfera: 'DPE',
    uf: 'ES',
    cidade: 'Vitória',
    isCapital: true,
    endereco: 'Av. Maruípe, 2544 - Itararé, Vitória - ES, 29047-495',
    telefone: '129 / (27) 3198-3300',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.defensoria.es.def.br',
    lat: -20.2962,
    lng: -40.3189,
    servicos: ['Família', 'Saúde', 'Direitos da Mulher', 'Criminal', 'Consumidor', 'Moradia']
  },
  {
    id: 'dpu-es-vitoria',
    nome: 'DPU — Defensoria Pública da União na Capital (Vitória/ES)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'ES',
    cidade: 'Vitória',
    isCapital: true,
    endereco: 'Av. César Hilal, 1293 - Santa Lúcia, Vitória - ES, 29056-083',
    telefone: '(27) 3334-6100',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-espirito-santo',
    lat: -20.3055,
    lng: -40.3005,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Saúde Federal']
  },
  {
    id: 'dpe-mg-belohorizonte',
    nome: 'DPMG — Sede I de Atendimento da Capital (Belo Horizonte)',
    instituicao: 'Defensoria Pública do Estado de Minas Gerais (DPMG)',
    esfera: 'DPE',
    uf: 'MG',
    cidade: 'Belo Horizonte',
    isCapital: true,
    endereco: 'Rua dos Guajajaras, 1707 - Barro Preto, Belo Horizonte - MG, 30180-099',
    telefone: '129 / (31) 3526-0500',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://defensoria.mg.def.br',
    lat: -19.9219,
    lng: -43.9519,
    servicos: ['Família', 'Saúde', 'Direitos da Mulher (NUDEM)', 'Criminal', 'Consumidor', 'Moradia']
  },
  {
    id: 'dpu-mg-belohorizonte',
    nome: 'DPU — Defensoria Pública da União na Capital (Belo Horizonte/MG)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'MG',
    cidade: 'Belo Horizonte',
    isCapital: true,
    endereco: 'Rua Pouso Alegre, 1007 - Floresta, Belo Horizonte - MG, 31110-010',
    telefone: '(31) 2123-9200 / (31) 99606-0691',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-minas-gerais',
    lat: -19.9114,
    lng: -43.9301,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Saúde Federal', 'Ensino Superior Federal']
  },
  {
    id: 'dpe-mg-uberlandia',
    nome: 'DPMG — Unidade Regional do Interior (Uberlândia)',
    instituicao: 'Defensoria Pública do Estado de Minas Gerais (DPMG)',
    esfera: 'DPE',
    uf: 'MG',
    cidade: 'Uberlândia',
    isCapital: false,
    endereco: 'Av. Fernando Vilela, 1315 - Osvaldo Rezende, Uberlândia - MG, 38400-456',
    telefone: '129 / (34) 3236-1870',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://defensoria.mg.def.br/unidades/',
    lat: -18.9182,
    lng: -48.2869,
    servicos: ['Família', 'Saúde', 'Criminal', 'Consumidor']
  },
  {
    id: 'dpe-rj-centro',
    nome: 'DPRJ — Sede Central da Capital e Câmara de Saúde (Rio de Janeiro)',
    instituicao: 'Defensoria Pública do Estado do Rio de Janeiro (DPRJ)',
    esfera: 'DPE',
    uf: 'RJ',
    cidade: 'Rio de Janeiro',
    isCapital: true,
    endereco: 'Av. Marechal Câmara, 314 - Centro, Rio de Janeiro - RJ, 20020-080',
    telefone: '129 / App Defensoria RJ',
    horario: 'Segunda a Sexta, 09h às 18h (Plantão Judiciário Noturno e Fim de Semana)',
    site: 'https://defensoria.rj.def.br',
    lat: -22.9092,
    lng: -43.1712,
    servicos: ['Família', 'Saúde (CRLS)', 'Direitos da Mulher (NUDEM)', 'Consumidor (NUDECON)', 'Terras e Habitação', 'Criminal']
  },
  {
    id: 'dpu-rj-centro',
    nome: 'DPU — Defensoria Pública da União na Capital (Rio de Janeiro/RJ)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'RJ',
    cidade: 'Rio de Janeiro',
    isCapital: true,
    endereco: 'Rua da Alfândega, 70 - Centro, Rio de Janeiro - RJ, 20070-004',
    telefone: '(21) 2460-5000',
    horario: 'Segunda a Sexta, 09h às 17h',
    site: 'https://www.dpu.def.br/endereco-rio-de-janeiro',
    lat: -22.9022,
    lng: -43.1795,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Hospitais Federais', 'Imigração e Refúgio']
  },
  {
    id: 'dpe-rj-niteroi',
    nome: 'DPRJ — Núcleo de Primeiro Atendimento de Niterói (Região Metropolitana)',
    instituicao: 'Defensoria Pública do Estado do Rio de Janeiro (DPRJ)',
    esfera: 'DPE',
    uf: 'RJ',
    cidade: 'Niterói',
    isCapital: false,
    endereco: 'Rua Desembargador Athayde Parreiras, 250 - Fátima, Niterói - RJ, 24070-090',
    telefone: '129',
    horario: 'Segunda a Sexta, 09h às 17h',
    site: 'https://defensoria.rj.def.br/locais-de-atendimento',
    lat: -22.8938,
    lng: -43.1128,
    servicos: ['Família', 'Saúde', 'Consumidor', 'Criminal']
  },
  {
    id: 'dpe-sp-centro',
    nome: 'DPE-SP — Sede Central da Capital e Núcleos Especializados (São Paulo)',
    instituicao: 'Defensoria Pública do Estado de São Paulo (DPE-SP)',
    esfera: 'DPE',
    uf: 'SP',
    cidade: 'São Paulo',
    isCapital: true,
    endereco: 'Rua Boa Vista, 150 / 200 - Centro Histórico, São Paulo - SP, 01014-000',
    telefone: '0800 773 4340',
    horario: 'Segunda a Sexta, 08h às 17h (Agendamento via site/Assistente Deia)',
    site: 'https://www.defensoria.sp.def.br',
    lat: -23.5469,
    lng: -46.6333,
    servicos: ['Família', 'Saúde', 'Direitos da Mulher (NUDEM)', 'Habitação e Urbanismo', 'Infância', 'Criminal e Execução Penal', 'Consumidor']
  },
  {
    id: 'dpe-sp-itaguera',
    nome: 'DPE-SP — Unidade Itaquera (Capital - Zona Leste / São Paulo)',
    instituicao: 'Defensoria Pública do Estado de São Paulo (DPE-SP)',
    esfera: 'DPE',
    uf: 'SP',
    cidade: 'São Paulo',
    isCapital: true,
    endereco: 'Rua Sabbado D\'Angelo, 2040 - Itaquera, São Paulo - SP, 08210-790',
    telefone: '0800 773 4340',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.defensoria.sp.def.br/atendimento/enderecos-e-horarios',
    lat: -23.5396,
    lng: -46.4494,
    servicos: ['Família', 'Saúde', 'Direitos da Mulher', 'Criminal', 'Cível']
  },
  {
    id: 'dpe-sp-santoamaro',
    nome: 'DPE-SP — Unidade Santo Amaro (Capital - Zona Sul / São Paulo)',
    instituicao: 'Defensoria Pública do Estado de São Paulo (DPE-SP)',
    esfera: 'DPE',
    uf: 'SP',
    cidade: 'São Paulo',
    isCapital: true,
    endereco: 'Rua Barão do Rio Branco, 289 - Santo Amaro, São Paulo - SP, 04753-000',
    telefone: '0800 773 4340',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.defensoria.sp.def.br/atendimento/enderecos-e-horarios',
    lat: -23.6531,
    lng: -46.7069,
    servicos: ['Família', 'Saúde', 'Direitos da Mulher', 'Criminal', 'Cível']
  },
  {
    id: 'dpu-sp-capital',
    nome: 'DPU — Defensoria Pública da União na Capital (São Paulo/SP)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'SP',
    cidade: 'São Paulo',
    isCapital: true,
    endereco: 'Rua Teixeira da Silva, 217 - Paraíso, São Paulo - SP, 04002-030',
    telefone: '(11) 3627-3400',
    horario: 'Segunda a Sexta, 08h às 16h',
    site: 'https://www.dpu.def.br/endereco-sao-paulo',
    lat: -23.5712,
    lng: -46.6448,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Imigração e Refúgio', 'Saúde Federal']
  },
  {
    id: 'dpe-sp-campinas',
    nome: 'DPE-SP — Unidade Regional do Interior (Campinas)',
    instituicao: 'Defensoria Pública do Estado de São Paulo (DPE-SP)',
    esfera: 'DPE',
    uf: 'SP',
    cidade: 'Campinas',
    isCapital: false,
    endereco: 'Rua Francisco Xavier de Arruda Camargo, 300 - Jardim Santana, Campinas - SP, 13088-658',
    telefone: '0800 773 4340',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.defensoria.sp.def.br/atendimento/enderecos-e-horarios',
    lat: -22.8632,
    lng: -47.0442,
    servicos: ['Família', 'Saúde', 'Direitos da Mulher', 'Criminal', 'Infância', 'Moradia']
  },
  {
    id: 'dpu-sp-campinas',
    nome: 'DPU — Defensoria Pública da União no Interior (Campinas/SP)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'SP',
    cidade: 'Campinas',
    isCapital: false,
    endereco: 'Rua Barão de Jaguara, 655 - Centro, Campinas - SP, 13015-001',
    telefone: '(19) 3731-6550',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-sao-paulo',
    lat: -22.9056,
    lng: -47.0586,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Saúde Federal']
  },

  // ===================== SUL =====================
  {
    id: 'dpe-pr-curitiba',
    nome: 'DPE-PR — Sede Central da Capital (Curitiba)',
    instituicao: 'Defensoria Pública do Estado do Paraná (DPE-PR)',
    esfera: 'DPE',
    uf: 'PR',
    cidade: 'Curitiba',
    isCapital: true,
    endereco: 'Rua José Bonifácio, 66 - Centro (Praça Tiradentes), Curitiba - PR, 80020-130',
    telefone: '(41) 3313-7336',
    horario: 'Segunda a Sexta, 09h às 15h (ou agendamento online Luna)',
    site: 'https://www.defensoriapublica.pr.def.br',
    lat: -25.4292,
    lng: -49.2722,
    servicos: ['Família', 'Saúde', 'Direitos da Mulher (NUDEM)', 'Infância', 'Criminal e Execução Penal']
  },
  {
    id: 'dpu-pr-curitiba',
    nome: 'DPU — Defensoria Pública da União na Capital (Curitiba/PR)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'PR',
    cidade: 'Curitiba',
    isCapital: true,
    endereco: 'Rua Voluntários da Pátria, 547 - Centro, Curitiba - PR, 80020-000',
    telefone: '(41) 3304-4320',
    horario: 'Segunda a Sexta, 08h30 às 17h',
    site: 'https://www.dpu.def.br/endereco-parana',
    lat: -25.4328,
    lng: -49.2755,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Imigração e Refúgio', 'Saúde Federal']
  },
  {
    id: 'dpe-pr-londrina',
    nome: 'DPE-PR — Sede Regional do Interior (Londrina)',
    instituicao: 'Defensoria Pública do Estado do Paraná (DPE-PR)',
    esfera: 'DPE',
    uf: 'PR',
    cidade: 'Londrina',
    isCapital: false,
    endereco: 'Av. Duque de Caxias, 689 - Centro Cívico, Londrina - PR, 86015-902',
    telefone: '(43) 3344-5082',
    horario: 'Segunda a Sexta, 12h às 17h',
    site: 'https://www.defensoriapublica.pr.def.br/Pagina/Onde-estamos-Sedes',
    lat: -23.3289,
    lng: -51.1558,
    servicos: ['Família', 'Infância', 'Criminal']
  },
  {
    id: 'dpe-sc-florianopolis',
    nome: 'DPE-SC — Sede e Núcleo Central da Capital (Florianópolis)',
    instituicao: 'Defensoria Pública do Estado de Santa Catarina (DPE-SC)',
    esfera: 'DPE',
    uf: 'SC',
    cidade: 'Florianópolis',
    isCapital: true,
    endereco: 'Av. Rio Branco, 919 - Centro, Florianópolis - SC, 88015-205',
    telefone: '(48) 3665-6370 / 3665-6589',
    horario: 'Segunda a Sexta, 12h às 19h',
    site: 'https://www.defensoria.sc.def.br',
    lat: -27.5905,
    lng: -48.5542,
    servicos: ['Família', 'Saúde', 'Direitos da Mulher', 'Criminal', 'Consumidor', 'Moradia']
  },
  {
    id: 'dpu-sc-florianopolis',
    nome: 'DPU — Defensoria Pública da União na Capital (Florianópolis/SC)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'SC',
    cidade: 'Florianópolis',
    isCapital: true,
    endereco: 'Rua Frei Evaristo, 142 - Centro, Florianópolis - SC, 88015-410',
    telefone: '(48) 3221-0400',
    horario: 'Segunda a Sexta, 08h às 17h',
    site: 'https://www.dpu.def.br/endereco-santa-catarina',
    lat: -27.5892,
    lng: -48.5468,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Caixa Econômica Federal', 'Saúde Federal']
  },
  {
    id: 'dpe-rs-portoalegre',
    nome: 'DPE-RS — Unidade Central da Capital (Porto Alegre)',
    instituicao: 'Defensoria Pública do Estado do Rio Grande do Sul (DPE-RS)',
    esfera: 'DPE',
    uf: 'RS',
    cidade: 'Porto Alegre',
    isCapital: true,
    endereco: 'Rua Sete de Setembro, 666 - Centro Histórico, Porto Alegre - RS, 90010-190',
    telefone: '129 / 0800 644 5556',
    horario: 'Segunda a Sexta, 09h às 18h',
    site: 'https://www.defensoria.rs.def.br',
    lat: -30.0308,
    lng: -51.2312,
    servicos: ['Família', 'Saúde', 'Direitos da Mulher (NUDEM)', 'Criminal', 'Consumidor', 'Moradia']
  },
  {
    id: 'dpu-rs-portoalegre',
    nome: 'DPU — Defensoria Pública da União na Capital (Porto Alegre/RS)',
    instituicao: 'Defensoria Pública da União (DPU)',
    esfera: 'DPU',
    uf: 'RS',
    cidade: 'Porto Alegre',
    isCapital: true,
    endereco: 'Rua Comendador Manoel Pereira, 24 - Centro Histórico, Porto Alegre - RS, 90030-010',
    telefone: '(51) 3216-6900 / 0800 605 5745',
    horario: 'Segunda a Sexta, 08h30 às 17h30',
    site: 'https://www.dpu.def.br/endereco-rio-grande-do-sul',
    lat: -30.0268,
    lng: -51.2248,
    servicos: ['INSS e Previdência', 'BPC/LOAS', 'Auxílios Federais', 'Caixa Econômica Federal', 'Saúde Federal']
  }
];
