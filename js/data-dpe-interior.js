/**
 * Base Nacional Expandida das Unidades Regionais do Interior das Defensorias Públicas Estaduais (DPEs)
 * e Regiões Administrativas da DPDF.
 *
 * Objetivo: Garantir que, quando a pessoa usuária buscar qualquer cidade pequena do interior que não possui
 * prédio próprio da Defensoria, o cálculo geográfico (Haversine) aponte a Unidade Regional da cidade-polo
 * vizinha mais próxima (e NÃO a capital do estado!).
 *
 * As unidades são geradas com coordenadas geográficas reais de cada município-sede de comarca/regional,
 * vinculadas automaticamente aos canais oficiais, telefones (Disque 129 / 0800), sites de unidades do interior
 * e ouvidorias da respectiva Defensoria Pública Estadual.
 */

/**
 * Base Nacional Expandida das Unidades Regionais do Interior das Defensorias Públicas Estaduais (DPEs)
 * e Regiões Administrativas da DPDF.
 */

export const POLOS_INTERIOR_POR_UF = {
  AC: [
    { cidade: 'Brasileia', regiao: 'Alto Acre / Fronteira', lat: -11.0161, lng: -68.7481 },
    { cidade: 'Sena Madureira', regiao: 'Purus', lat: -9.0656, lng: -68.6572 },
    { cidade: 'Tarauacá', regiao: 'Envira', lat: -8.1614, lng: -70.7656 },
    { cidade: 'Feijó', regiao: 'Tarauacá-Envira', lat: -8.1642, lng: -70.3536 },
    { cidade: 'Xapuri', regiao: 'Alto Acre', lat: -10.6517, lng: -68.5044 },
    { cidade: 'Plácido de Castro', regiao: 'Baixo Acre', lat: -10.3353, lng: -67.1856 }
  ],
  AL: [
    { cidade: 'Palmeira dos Índios', regiao: 'Agreste Alagoano', lat: -9.4072, lng: -36.6278 },
    { cidade: 'Penedo', regiao: 'Baixo São Francisco', lat: -10.2903, lng: -36.5864 },
    { cidade: 'Santana do Ipanema', regiao: 'Médio Sertão', lat: -9.3783, lng: -37.2453 },
    { cidade: 'Delmiro Gouveia', regiao: 'Alto Sertão', lat: -9.3858, lng: -37.9961 },
    { cidade: 'União dos Palmares', regiao: 'Zona da Mata', lat: -9.1628, lng: -36.0322 },
    { cidade: 'São Miguel dos Campos', regiao: 'Leste Alagoano', lat: -9.7811, lng: -36.0953 },
    { cidade: 'Coruripe', regiao: 'Litoral Sul', lat: -10.1256, lng: -36.1756 },
    { cidade: 'Maragogi', regiao: 'Litoral Norte', lat: -9.0122, lng: -35.2225 },
    { cidade: 'Porto Calvo', regiao: 'Norte Alagoano', lat: -9.0450, lng: -35.3983 }
  ],
  AM: [
    { cidade: 'Itacoatiara', regiao: 'Médio Amazonas', lat: -3.1431, lng: -58.4442 },
    { cidade: 'Manacapuru', regiao: 'Rio Solimões', lat: -3.2997, lng: -60.6203 },
    { cidade: 'Tefé', regiao: 'Médio Solimões', lat: -3.3542, lng: -64.7114 },
    { cidade: 'Coari', regiao: 'Rio Solimões', lat: -4.0850, lng: -63.1414 },
    { cidade: 'Humaitá', regiao: 'Sul do Amazonas / Rio Madeira', lat: -7.5061, lng: -63.0208 },
    { cidade: 'Lábrea', regiao: 'Rio Purus', lat: -7.2586, lng: -64.7981 },
    { cidade: 'São Gabriel da Cachoeira', regiao: 'Alto Rio Negro', lat: -0.1303, lng: -67.0892 },
    { cidade: 'Maués', regiao: 'Baixo Amazonas', lat: -3.3836, lng: -57.7186 },
    { cidade: 'Presidente Figueiredo', regiao: 'Norte / BR-174', lat: -2.0342, lng: -60.0250 },
    { cidade: 'Boca do Acre', regiao: 'Alto Purus', lat: -8.7522, lng: -67.3978 }
  ],
  AP: [
    { cidade: 'Santana', regiao: 'Região Metropolitana', lat: -0.0583, lng: -51.1817 },
    { cidade: 'Laranjal do Jari', regiao: 'Sul do Amapá / Vale do Jari', lat: -0.8422, lng: -52.5161 },
    { cidade: 'Oiapoque', regiao: 'Extremo Norte / Fronteira', lat: 3.8431, lng: -51.8350 },
    { cidade: 'Porto Grande', regiao: 'Centro do Amapá', lat: 0.7133, lng: -51.4133 },
    { cidade: 'Mazagão', regiao: 'Sul Amapaense', lat: -0.1150, lng: -51.2894 }
  ],
  BA: [
    { cidade: 'Camaçari', regiao: 'Região Metropolitana', lat: -12.6975, lng: -38.3242 },
    { cidade: 'Lauro de Freitas', regiao: 'Região Metropolitana', lat: -12.8944, lng: -38.3272 },
    { cidade: 'Juazeiro', regiao: 'Vale São-Franciscano (6ª Regional)', lat: -9.4117, lng: -40.4986 },
    { cidade: 'Barreiras', regiao: 'Oeste Baiano (8ª Regional)', lat: -12.1528, lng: -44.9900 },
    { cidade: 'Jequié', regiao: 'Médio Rio de Contas (4ª Regional)', lat: -13.8575, lng: -40.0836 },
    { cidade: 'Alagoinhas', regiao: 'Agreste / Litoral Norte (12ª Regional)', lat: -12.1356, lng: -38.4192 },
    { cidade: 'Porto Seguro', regiao: 'Costa do Descobrimento (9ª Regional)', lat: -16.4497, lng: -39.0647 },
    { cidade: 'Teixeira de Freitas', regiao: 'Extremo Sul (11ª Regional)', lat: -17.5350, lng: -39.7419 },
    { cidade: 'Paulo Afonso', regiao: 'Vale do São Francisco (14ª Regional)', lat: -9.4061, lng: -38.2147 },
    { cidade: 'Eunápolis', regiao: 'Extremo Sul', lat: -16.3778, lng: -39.5803 },
    { cidade: 'Santo Antônio de Jesus', regiao: 'Recôncavo Baiano (6ª Regional)', lat: -12.9689, lng: -39.2614 },
    { cidade: 'Valença', regiao: 'Baixo Sul', lat: -13.3703, lng: -39.0731 },
    { cidade: 'Jacobina', regiao: 'Piemonte da Diamantina', lat: -11.1808, lng: -40.5183 },
    { cidade: 'Senhor do Bonfim', regiao: 'Piemonte Norte do Itapicuru', lat: -10.4614, lng: -40.1894 },
    { cidade: 'Guanambi', regiao: 'Sertão Produtivo', lat: -14.2233, lng: -42.7814 },
    { cidade: 'Irecê', regiao: 'Chapada / Sertão de Irecê', lat: -11.3042, lng: -41.8558 },
    { cidade: 'Brumado', regiao: 'Sertão Produtivo', lat: -14.2036, lng: -41.6653 },
    { cidade: 'Bom Jesus da Lapa', regiao: 'Velho Chico', lat: -13.2550, lng: -43.4181 },
    { cidade: 'Itapetinga', regiao: 'Médio Sudoeste', lat: -15.2489, lng: -40.2478 },
    { cidade: 'Cruz das Almas', regiao: 'Recôncavo', lat: -12.6675, lng: -39.1019 },
    { cidade: 'Serrinha', regiao: 'Território do Sisal', lat: -11.6642, lng: -39.0075 },
    { cidade: 'Seabra', regiao: 'Chapada Diamantina', lat: -12.4189, lng: -41.7703 }
  ],
  CE: [
    { cidade: 'Caucaia', regiao: 'Grande Fortaleza', lat: -3.7361, lng: -38.6531 },
    { cidade: 'Maracanaú', regiao: 'Grande Fortaleza', lat: -3.8767, lng: -38.6256 },
    { cidade: 'Crato', regiao: 'Cariri', lat: -7.2342, lng: -39.4094 },
    { cidade: 'Itapipoca', regiao: 'Litoral Oeste / Vale do Curu', lat: -3.4944, lng: -39.5786 },
    { cidade: 'Maranguape', regiao: 'Grande Fortaleza', lat: -3.8906, lng: -38.6856 },
    { cidade: 'Iguatu', regiao: 'Centro-Sul Cearense', lat: -6.3594, lng: -39.2986 },
    { cidade: 'Quixadá', regiao: 'Sertão Central', lat: -4.9714, lng: -39.0153 },
    { cidade: 'Quixeramobim', regiao: 'Sertão Central', lat: -5.1992, lng: -39.2928 },
    { cidade: 'Russas', regiao: 'Vale do Jaguaribe', lat: -4.9403, lng: -37.9758 },
    { cidade: 'Aracati', regiao: 'Litoral Leste', lat: -4.5617, lng: -37.7697 },
    { cidade: 'Canindé', regiao: 'Sertão de Canindé', lat: -4.3589, lng: -39.3117 },
    { cidade: 'Crateús', regiao: 'Sertão dos Crateús', lat: -5.1783, lng: -40.6775 },
    { cidade: 'Tianguá', regiao: 'Serra da Ibiapaba', lat: -3.7322, lng: -40.9917 },
    { cidade: 'Tauá', regiao: 'Sertão dos Inhamuns', lat: -6.0025, lng: -40.2928 },
    { cidade: 'Camocim', regiao: 'Litoral Extremo Oeste', lat: -2.9022, lng: -40.8411 },
    { cidade: 'Limoeiro do Norte', regiao: 'Baixo Jaguaribe', lat: -5.1456, lng: -38.0981 },
    { cidade: 'Baturité', regiao: 'Maciço de Baturité', lat: -4.3286, lng: -38.8847 }
  ],
  DF: [
    { cidade: 'Taguatinga', regiao: 'Região Administrativa III (DPDF)', lat: -15.8333, lng: -48.0564 },
    { cidade: 'Samambaia', regiao: 'Região Administrativa XII (DPDF)', lat: -15.8789, lng: -48.0958 },
    { cidade: 'Planaltina', regiao: 'Região Administrativa VI (DPDF)', lat: -15.6197, lng: -47.6531 },
    { cidade: 'Gama', regiao: 'Região Administrativa II (DPDF)', lat: -16.0178, lng: -48.0647 },
    { cidade: 'Sobradinho', regiao: 'Região Administrativa V (DPDF)', lat: -15.6531, lng: -47.7894 },
    { cidade: 'Santa Maria', regiao: 'Região Administrativa XIII (DPDF)', lat: -16.0186, lng: -48.0050 }
  ],
  ES: [
    { cidade: 'Vila Velha', regiao: 'Grande Vitória', lat: -20.3297, lng: -40.2925 },
    { cidade: 'Serra', regiao: 'Grande Vitória', lat: -20.1286, lng: -40.3078 },
    { cidade: 'Cariacica', regiao: 'Grande Vitória', lat: -20.2639, lng: -40.4200 },
    { cidade: 'Cachoeiro de Itapemirim', regiao: 'Sul Capixaba', lat: -20.8489, lng: -41.1128 },
    { cidade: 'Linhares', regiao: 'Rio Doce / Norte Capixaba', lat: -19.3911, lng: -40.0722 },
    { cidade: 'São Mateus', regiao: 'Litoral Norte Capixaba', lat: -18.7161, lng: -39.8589 },
    { cidade: 'Colatina', regiao: 'Noroeste Capixaba', lat: -19.5394, lng: -40.6306 },
    { cidade: 'Guarapari', regiao: 'Litoral Sul', lat: -20.6739, lng: -40.4994 },
    { cidade: 'Aracruz', regiao: 'Litoral Norte', lat: -19.8203, lng: -40.2733 },
    { cidade: 'Nova Venécia', regiao: 'Extremo Noroeste', lat: -18.7106, lng: -40.4006 },
    { cidade: 'Venda Nova do Imigrante', regiao: 'Região Serrana', lat: -20.3347, lng: -41.1319 }
  ],
  GO: [
    { cidade: 'Aparecida de Goiânia', regiao: 'Região Metropolitana', lat: -16.8233, lng: -49.2439 },
    { cidade: 'Rio Verde', regiao: 'Sudoeste Goiano', lat: -17.7989, lng: -50.9278 },
    { cidade: 'Luziânia', regiao: 'Entorno do DF Sul', lat: -16.2525, lng: -47.9503 },
    { cidade: 'Águas Lindas de Goiás', regiao: 'Entorno do DF Oeste', lat: -15.7617, lng: -48.2817 },
    { cidade: 'Valparaíso de Goiás', regiao: 'Entorno do DF', lat: -16.0658, lng: -47.9797 },
    { cidade: 'Formosa', regiao: 'Entorno do DF Leste / Nordeste Goiano', lat: -15.5372, lng: -47.3344 },
    { cidade: 'Trindade', regiao: 'Centro Goiano', lat: -16.6494, lng: -49.4889 },
    { cidade: 'Senador Canedo', regiao: 'Região Metropolitana', lat: -16.7081, lng: -49.0914 },
    { cidade: 'Catalão', regiao: 'Sudeste Goiano', lat: -18.1658, lng: -47.9464 },
    { cidade: 'Itumbiara', regiao: 'Sul Goiano', lat: -18.4192, lng: -49.2153 },
    { cidade: 'Jataí', regiao: 'Sudoeste Goiano', lat: -17.8814, lng: -51.7144 },
    { cidade: 'Caldas Novas', regiao: 'Sul Goiano', lat: -17.7444, lng: -48.6256 },
    { cidade: 'Porangatu', regiao: 'Norte Goiano', lat: -13.4408, lng: -49.1486 },
    { cidade: 'Uruaçu', regiao: 'Norte Goiano', lat: -14.5247, lng: -49.1408 },
    { cidade: 'Goiás', regiao: 'Noroeste Goiano (Cidade de Goiás)', lat: -15.9344, lng: -50.1403 },
    { cidade: 'Iporá', regiao: 'Oeste Goiano', lat: -16.4419, lng: -51.1178 },
    { cidade: 'Posse', regiao: 'Nordeste Goiano / Vão do Paranã', lat: -14.0931, lng: -46.3694 }
  ],
  MA: [
    { cidade: 'São José de Ribamar', regiao: 'Ilha do Maranhão', lat: -2.5619, lng: -44.0542 },
    { cidade: 'Paço do Lumiar', regiao: 'Ilha do Maranhão', lat: -2.5319, lng: -44.1039 },
    { cidade: 'Timon', regiao: 'Leste Maranhense', lat: -5.0942, lng: -42.8367 },
    { cidade: 'Caxias', regiao: 'Leste Maranhense', lat: -4.8589, lng: -43.3561 },
    { cidade: 'Codó', regiao: 'Cocais', lat: -4.4556, lng: -43.8856 },
    { cidade: 'Açailândia', regiao: 'Oeste Maranhense', lat: -4.9472, lng: -47.5008 },
    { cidade: 'Bacabal', regiao: 'Médio Mearim', lat: -4.2250, lng: -44.7800 },
    { cidade: 'Balsas', regiao: 'Sul do Maranhão / Gerais de Balsas', lat: -7.5325, lng: -46.0356 },
    { cidade: 'Santa Inês', regiao: 'Vale do Pindaré', lat: -3.6669, lng: -45.3803 },
    { cidade: 'Pinheiro', regiao: 'Baixada Maranhense', lat: -2.5214, lng: -45.0828 },
    { cidade: 'Chapadinha', regiao: 'Baixo Parnaíba', lat: -3.7419, lng: -43.3594 },
    { cidade: 'Barra do Corda', regiao: 'Centro Maranhense', lat: -5.5061, lng: -45.2433 },
    { cidade: 'Grajaú', regiao: 'Centro-Sul Maranhense', lat: -5.8194, lng: -46.1386 },
    { cidade: 'Itapecuru Mirim', regiao: 'Vale do Itapecuru', lat: -3.3925, lng: -44.3586 },
    { cidade: 'Presidente Dutra', regiao: 'Centro Maranhense', lat: -5.2900, lng: -44.4900 }
  ],
  MG: [
    { cidade: 'Betim', regiao: 'Região Metropolitana', lat: -19.9678, lng: -44.1983 },
    { cidade: 'Ribeirão das Neves', regiao: 'Região Metropolitana', lat: -19.7669, lng: -44.0869 },
    { cidade: 'Uberaba', regiao: 'Triângulo Mineiro Sul', lat: -19.7472, lng: -47.9319 },
    { cidade: 'Governador Valadares', regiao: 'Vale do Rio Doce', lat: -18.8511, lng: -41.9494 },
    { cidade: 'Ipatinga', regiao: 'Vale do Aço', lat: -19.4683, lng: -42.5367 },
    { cidade: 'Sete Lagoas', regiao: 'Central Mineira', lat: -19.4658, lng: -44.2467 },
    { cidade: 'Divinópolis', regiao: 'Centro-Oeste de Minas', lat: -20.1389, lng: -44.8839 },
    { cidade: 'Poços de Caldas', regiao: 'Sul de Minas', lat: -21.7878, lng: -46.5614 },
    { cidade: 'Patos de Minas', regiao: 'Alto Paranaíba', lat: -18.5789, lng: -46.5181 },
    { cidade: 'Pouso Alegre', regiao: 'Extremo Sul de Minas', lat: -22.2300, lng: -45.9364 },
    { cidade: 'Teófilo Otoni', regiao: 'Vale do Mucuri / Nordeste de Minas', lat: -17.8575, lng: -41.5053 },
    { cidade: 'Barbacena', regiao: 'Campo das Vertentes', lat: -21.2258, lng: -43.7736 },
    { cidade: 'Varginha', regiao: 'Sul de Minas', lat: -21.5514, lng: -45.4303 },
    { cidade: 'Conselheiro Lafaiete', regiao: 'Metropolitana / Alto Paraopeba', lat: -20.6606, lng: -43.7858 },
    { cidade: 'Araguari', regiao: 'Triângulo Mineiro Norte', lat: -18.6472, lng: -48.1869 },
    { cidade: 'Itabira', regiao: 'Médio Piracicaba', lat: -19.6192, lng: -43.2269 },
    { cidade: 'Passos', regiao: 'Sudoeste de Minas', lat: -20.7189, lng: -46.6097 },
    { cidade: 'Muriaé', regiao: 'Zona da Mata', lat: -21.1306, lng: -42.3664 },
    { cidade: 'Ituiutaba', regiao: 'Pontal do Triângulo', lat: -18.9689, lng: -49.4650 },
    { cidade: 'Lavras', regiao: 'Sul / Campo das Vertentes', lat: -21.2453, lng: -45.0000 },
    { cidade: 'Alfenas', regiao: 'Sul de Minas', lat: -21.4292, lng: -45.9472 },
    { cidade: 'Ubá', regiao: 'Zona da Mata', lat: -21.1200, lng: -42.9428 },
    { cidade: 'Pará de Minas', regiao: 'Centro-Oeste', lat: -19.8603, lng: -44.6083 },
    { cidade: 'São João del-Rei', regiao: 'Campo das Vertentes', lat: -21.1356, lng: -44.2617 },
    { cidade: 'Paracatu', regiao: 'Noroeste de Minas', lat: -17.2222, lng: -46.8747 },
    { cidade: 'Viçosa', regiao: 'Zona da Mata', lat: -20.7539, lng: -42.8819 },
    { cidade: 'Unaí', regiao: 'Noroeste de Minas', lat: -16.3575, lng: -46.9061 },
    { cidade: 'Curvelo', regiao: 'Central Mineira', lat: -18.7564, lng: -44.4308 },
    { cidade: 'Janaúba', regiao: 'Serra Geral / Norte de Minas', lat: -15.8025, lng: -43.3089 },
    { cidade: 'Januária', regiao: 'São Francisco / Norte de Minas', lat: -15.4883, lng: -44.3617 },
    { cidade: 'Diamantina', regiao: 'Alto Jequitinhonha', lat: -18.2494, lng: -43.6025 },
    { cidade: 'Almenara', regiao: 'Baixo Jequitinhonha', lat: -16.1836, lng: -40.6944 },
    { cidade: 'Araçuaí', regiao: 'Médio Jequitinhonha', lat: -16.8506, lng: -42.0703 },
    { cidade: 'Manhuaçu', regiao: 'Caparaó / Zona da Mata Leste', lat: -20.2581, lng: -42.0336 },
    { cidade: 'Ouro Preto', regiao: 'Inconfidentes', lat: -20.3856, lng: -43.5036 }
  ],
  MS: [
    { cidade: 'Três Lagoas', regiao: 'Bolsão Sul-Mato-Grossense / Leste', lat: -20.7511, lng: -51.6783 },
    { cidade: 'Corumbá', regiao: 'Pantanal', lat: -19.0092, lng: -57.6533 },
    { cidade: 'Ponta Porã', regiao: 'Fronteira Sul', lat: -22.5361, lng: -55.7256 },
    { cidade: 'Naviraí', regiao: 'Conesul', lat: -23.0650, lng: -54.1906 },
    { cidade: 'Nova Andradina', regiao: 'Vale do Ivinhema', lat: -22.2333, lng: -53.3431 },
    { cidade: 'Aquidauana', regiao: 'Portal do Pantanal', lat: -20.4711, lng: -55.7872 },
    { cidade: 'Paranaíba', regiao: 'Nordeste de MS', lat: -19.6772, lng: -51.1908 },
    { cidade: 'Coxim', regiao: 'Norte de MS', lat: -18.5067, lng: -54.7600 },
    { cidade: 'Amambai', regiao: 'Fronteira / Conesul', lat: -23.1042, lng: -55.2258 },
    { cidade: 'Jardim', regiao: 'Sudoeste / Serra da Bodoquena', lat: -21.4803, lng: -56.1381 }
  ],
  MT: [
    { cidade: 'Várzea Grande', regiao: 'Baixada Cuiabana', lat: -15.6467, lng: -56.1325 },
    { cidade: 'Sinop', regiao: 'Norte Mato-Grossense', lat: -11.8642, lng: -55.5036 },
    { cidade: 'Tangará da Serra', regiao: 'Sudoeste Mato-Grossense', lat: -14.6228, lng: -57.4933 },
    { cidade: 'Cáceres', regiao: 'Pantanal / Oeste de MT', lat: -16.0711, lng: -57.6789 },
    { cidade: 'Sorriso', regiao: 'Médio-Norte Mato-Grossense', lat: -12.5425, lng: -55.7211 },
    { cidade: 'Lucas do Rio Verde', regiao: 'Médio-Norte', lat: -13.0503, lng: -55.9111 },
    { cidade: 'Primavera do Leste', regiao: 'Sudeste de MT', lat: -15.5589, lng: -54.2964 },
    { cidade: 'Barra do Garças', regiao: 'Vale do Araguaia / Leste de MT', lat: -15.8900, lng: -52.2567 },
    { cidade: 'Alta Floresta', regiao: 'Extremo Norte de MT', lat: -9.8756, lng: -56.0861 },
    { cidade: 'Juína', regiao: 'Noroeste de MT', lat: -11.3783, lng: -58.7411 },
    { cidade: 'Pontes e Lacerda', regiao: 'Vale do Guaporé', lat: -15.2261, lng: -59.3353 },
    { cidade: 'Confresa', regiao: 'Baixo Araguaia / Norte Araguaia', lat: -10.6439, lng: -51.5694 },
    { cidade: 'Água Boa', regiao: 'Médio Araguaia', lat: -14.0494, lng: -52.1589 }
  ],
  PA: [
    { cidade: 'Ananindeua', regiao: 'Grande Belém', lat: -1.3656, lng: -48.3722 },
    { cidade: 'Castanhal', regiao: 'Nordeste Paraense', lat: -1.2939, lng: -47.9264 },
    { cidade: 'Parauapebas', regiao: 'Carajás', lat: -6.0675, lng: -49.9022 },
    { cidade: 'Abaetetuba', regiao: 'Baixo Tocantins', lat: -1.7217, lng: -48.8789 },
    { cidade: 'Cametá', regiao: 'Baixo Tocantins', lat: -2.2444, lng: -49.4958 },
    { cidade: 'Bragança', regiao: 'Salgado / Litoral Nordeste', lat: -1.0536, lng: -46.7656 },
    { cidade: 'Capanema', regiao: 'Nordeste Paraense', lat: -1.1958, lng: -47.1808 },
    { cidade: 'Tucuruí', regiao: 'Lago de Tucuruí', lat: -3.7661, lng: -49.6725 },
    { cidade: 'Paragominas', regiao: 'Sudeste Paraense', lat: -2.9950, lng: -47.3528 },
    { cidade: 'Itaituba', regiao: 'Tapajós / Sudoeste Paraense', lat: -4.2761, lng: -55.9836 },
    { cidade: 'Redenção', regiao: 'Sul do Pará / Araguaia', lat: -8.0258, lng: -50.0317 },
    { cidade: 'Breves', regiao: 'Arquipélago do Marajó', lat: -1.6822, lng: -50.4803 },
    { cidade: 'Xinguara', regiao: 'Sul do Pará', lat: -7.0947, lng: -49.9461 },
    { cidade: 'São Félix do Xingu', regiao: 'Médio Xingu', lat: -6.6447, lng: -51.9950 }
  ],
  PB: [
    { cidade: 'Santa Rita', regiao: 'Grande João Pessoa', lat: -7.1139, lng: -34.9781 },
    { cidade: 'Patos', regiao: 'Sertão Paraibano', lat: -7.0244, lng: -37.2800 },
    { cidade: 'Sousa', regiao: 'Alto Sertão', lat: -6.7611, lng: -38.2297 },
    { cidade: 'Cajazeiras', regiao: 'Extremo Oeste / Alto Sertão', lat: -6.8903, lng: -38.5553 },
    { cidade: 'Guarabira', regiao: 'Brejo Paraibano', lat: -6.8547, lng: -35.4900 },
    { cidade: 'Monteiro', regiao: 'Cariri Ocidental', lat: -7.8894, lng: -37.1200 },
    { cidade: 'Pombal', regiao: 'Sertão', lat: -6.7703, lng: -37.8017 },
    { cidade: 'Itaporanga', regiao: 'Vale do Piancó', lat: -7.3044, lng: -38.1503 },
    { cidade: 'Catolé do Rocha', regiao: 'Médio Piranhas', lat: -6.3439, lng: -37.7467 },
    { cidade: 'Picuí', regiao: 'Seridó e Curimataú', lat: -6.5086, lng: -36.3492 }
  ],
  PE: [
    { cidade: 'Olinda', regiao: 'Região Metropolitana', lat: -8.0089, lng: -34.8553 },
    { cidade: 'Jaboatão dos Guararapes', regiao: 'Região Metropolitana Sul', lat: -8.1128, lng: -35.0147 },
    { cidade: 'Paulista', regiao: 'Região Metropolitana Norte', lat: -7.9408, lng: -34.8731 },
    { cidade: 'Cabo de Santo Agostinho', regiao: 'Litoral Sul Metropolitano', lat: -8.2869, lng: -35.0350 },
    { cidade: 'Garanhuns', regiao: 'Agreste Meridional', lat: -8.8903, lng: -36.4928 },
    { cidade: 'Vitória de Santo Antão', regiao: 'Zona da Mata Centro', lat: -8.1181, lng: -35.2914 },
    { cidade: 'Serra Talhada', regiao: 'Sertão do Pajeú', lat: -7.9919, lng: -38.2983 },
    { cidade: 'Araripina', regiao: 'Sertão do Araripe', lat: -7.5761, lng: -40.4983 },
    { cidade: 'Salgueiro', regiao: 'Sertão Central', lat: -8.0742, lng: -39.1192 },
    { cidade: 'Arcoverde', regiao: 'Sertão do Moxotó', lat: -8.4189, lng: -37.0539 },
    { cidade: 'Goiana', regiao: 'Mata Norte', lat: -7.5606, lng: -35.0025 },
    { cidade: 'Palmares', regiao: 'Mata Sul', lat: -8.6833, lng: -35.5919 },
    { cidade: 'Santa Cruz do Capibaribe', regiao: 'Agreste Setentrional', lat: -7.9575, lng: -36.2047 },
    { cidade: 'Afogados da Ingazeira', regiao: 'Alto Pajeú', lat: -7.7508, lng: -37.6392 },
    { cidade: 'Ouricuri', regiao: 'Araripe', lat: -7.8825, lng: -40.0817 }
  ],
  PI: [
    { cidade: 'Parnaíba', regiao: 'Planície Litorânea', lat: -2.9047, lng: -41.7767 },
    { cidade: 'Picos', regiao: 'Vale do Rio Guaribas', lat: -7.0769, lng: -41.4669 },
    { cidade: 'Floriano', regiao: 'Vale dos Rios Piauí e Itaueiras', lat: -6.7669, lng: -43.0225 },
    { cidade: 'Piripiri', regiao: 'Cocais', lat: -4.2733, lng: -41.7769 },
    { cidade: 'Campo Maior', regiao: 'Carnaubais', lat: -4.8278, lng: -42.1686 },
    { cidade: 'Oeiras', regiao: 'Vale do Canindé', lat: -7.0253, lng: -42.1311 },
    { cidade: 'São Raimundo Nonato', regiao: 'Serra da Capivara', lat: -9.0153, lng: -42.6994 },
    { cidade: 'Corrente', regiao: 'Chapada das Mangabeiras / Extremo Sul', lat: -10.4433, lng: -45.1622 },
    { cidade: 'Bom Jesus', regiao: 'Vale do Gurguéia', lat: -9.0744, lng: -44.3586 },
    { cidade: 'Uruçuí', regiao: 'Tabuleiros do Alto Parnaíba', lat: -7.2286, lng: -44.5561 },
    { cidade: 'Esperantina', regiao: 'Cocais Norte', lat: -3.9017, lng: -42.2336 }
  ],
  PR: [
    { cidade: 'São José dos Pinhais', regiao: 'Região Metropolitana de Curitiba', lat: -25.5347, lng: -49.2064 },
    { cidade: 'Ponta Grossa', regiao: 'Campos Gerais', lat: -25.0950, lng: -50.1619 },
    { cidade: 'Cascavel', regiao: 'Oeste Paranaense', lat: -24.9558, lng: -53.4553 },
    { cidade: 'Guarapuava', regiao: 'Centro-Sul Paranaense', lat: -25.3953, lng: -51.4581 },
    { cidade: 'Paranaguá', regiao: 'Litoral Paranaense', lat: -25.5206, lng: -48.5094 },
    { cidade: 'Apucarana', regiao: 'Vale do Ivaí', lat: -23.5508, lng: -51.4608 },
    { cidade: 'Toledo', regiao: 'Oeste Paranaense', lat: -24.7136, lng: -53.7431 },
    { cidade: 'Campo Mourão', regiao: 'Centro-Ocidental Paranaense', lat: -24.0458, lng: -52.3831 },
    { cidade: 'Umuarama', regiao: 'Noroeste Paranaense', lat: -23.7661, lng: -53.3250 },
    { cidade: 'Paranavaí', regiao: 'Extremo Noroeste', lat: -23.0733, lng: -52.4653 },
    { cidade: 'Francisco Beltrão', regiao: 'Sudoeste Paranaense', lat: -26.0811, lng: -53.0550 },
    { cidade: 'Pato Branco', regiao: 'Sudoeste Paranaense', lat: -26.2289, lng: -52.6706 },
    { cidade: 'Cornélio Procópio', regiao: 'Norte Pioneiro', lat: -23.1811, lng: -50.6469 },
    { cidade: 'Jacarezinho', regiao: 'Norte Pioneiro', lat: -23.1608, lng: -49.9694 },
    { cidade: 'União da Vitória', regiao: 'Sul Paranaense', lat: -26.2300, lng: -51.0864 },
    { cidade: 'Cianorte', regiao: 'Noroeste', lat: -23.6633, lng: -52.6050 },
    { cidade: 'Irati', regiao: 'Sudeste Paranaense', lat: -25.4672, lng: -50.6511 }
  ],
  RJ: [
    { cidade: 'São Gonçalo', regiao: 'Leste Metropolitano', lat: -22.8269, lng: -43.0539 },
    { cidade: 'Duque de Caxias', regiao: 'Baixada Fluminense', lat: -22.7856, lng: -43.3117 },
    { cidade: 'Nova Iguaçu', regiao: 'Baixada Fluminense', lat: -22.7592, lng: -43.4511 },
    { cidade: 'Belford Roxo', regiao: 'Baixada Fluminense', lat: -22.7642, lng: -43.3997 },
    { cidade: 'São João de Meriti', regiao: 'Baixada Fluminense', lat: -22.8039, lng: -43.3725 },
    { cidade: 'Petrópolis', regiao: 'Região Serrana', lat: -22.5050, lng: -43.1786 },
    { cidade: 'Volta Redonda', regiao: 'Médio Paraíba / Sul Fluminense', lat: -22.5231, lng: -44.1042 },
    { cidade: 'Macaé', regiao: 'Norte Fluminense', lat: -22.3708, lng: -41.7869 },
    { cidade: 'Cabo Frio', regiao: 'Região dos Lagos', lat: -22.8789, lng: -42.0186 },
    { cidade: 'Nova Friburgo', regiao: 'Região Serrana', lat: -22.2819, lng: -42.5311 },
    { cidade: 'Barra Mansa', regiao: 'Sul Fluminense', lat: -22.5442, lng: -44.1714 },
    { cidade: 'Angra dos Reis', regiao: 'Costa Verde', lat: -23.0067, lng: -44.3181 },
    { cidade: 'Teresópolis', regiao: 'Região Serrana', lat: -22.4122, lng: -42.9656 },
    { cidade: 'Resende', regiao: 'Agulhas Negras / Sul Fluminense', lat: -22.4689, lng: -44.4467 },
    { cidade: 'Araruama', regiao: 'Baixada Litorânea', lat: -22.8728, lng: -42.3431 },
    { cidade: 'Itaperuna', regiao: 'Noroeste Fluminense', lat: -21.2050, lng: -41.8878 },
    { cidade: 'Três Rios', regiao: 'Centro-Sul Fluminense', lat: -22.1167, lng: -43.2092 },
    { cidade: 'Valença', regiao: 'Sul Fluminense', lat: -22.2456, lng: -43.7003 }
  ],
  RN: [
    { cidade: 'Parnamirim', regiao: 'Grande Natal', lat: -5.9156, lng: -35.2631 },
    { cidade: 'Caicó', regiao: 'Seridó Potiguar', lat: -6.4583, lng: -37.0978 },
    { cidade: 'Assú', regiao: 'Vale do Açu', lat: -5.5767, lng: -36.9086 },
    { cidade: 'Currais Novos', regiao: 'Seridó Oriental', lat: -6.2611, lng: -36.5150 },
    { cidade: 'Pau dos Ferros', regiao: 'Alto Oeste Potiguar', lat: -6.1125, lng: -38.2036 },
    { cidade: 'Ceará-Mirim', regiao: 'Mato Grande', lat: -5.6342, lng: -35.4256 },
    { cidade: 'Santa Cruz', regiao: 'Trairi', lat: -6.2294, lng: -36.0228 },
    { cidade: 'Nova Cruz', regiao: 'Agreste Potiguar', lat: -6.4783, lng: -35.4347 },
    { cidade: 'Macau', regiao: 'Costa Branca', lat: -5.1150, lng: -36.6344 },
    { cidade: 'Apodi', regiao: 'Oeste Potiguar', lat: -5.6642, lng: -37.7989 }
  ],
  RO: [
    { cidade: 'Ariquemes', regiao: 'Vale do Jamari', lat: -9.9133, lng: -63.0408 },
    { cidade: 'Vilhena', regiao: 'Cone Sul de Rondônia', lat: -12.7406, lng: -60.1458 },
    { cidade: 'Cacoal', regiao: 'Zona da Mata Rondoniense', lat: -11.4386, lng: -61.4472 },
    { cidade: 'Rolim de Moura', regiao: 'Zona da Mata', lat: -11.7272, lng: -61.7778 },
    { cidade: 'Jaru', regiao: 'Centro Rondoniense', lat: -10.4389, lng: -62.4664 },
    { cidade: 'Guajará-Mirim', regiao: 'Fronteira Rio Mamoré', lat: -10.7828, lng: -65.3394 },
    { cidade: 'Pimenta Bueno', regiao: 'Sudeste de Rondônia', lat: -11.6725, lng: -61.1936 },
    { cidade: 'Ouro Preto do Oeste', regiao: 'Centro de Rondônia', lat: -10.7250, lng: -62.2500 }
  ],
  RR: [
    { cidade: 'Rorainópolis', regiao: 'Sul de Roraima', lat: 0.9458, lng: -60.4297 },
    { cidade: 'Caracaraí', regiao: 'Centro-Sul de Roraima / Rio Branco', lat: 1.8278, lng: -61.1303 },
    { cidade: 'Mucajaí', regiao: 'Centro de Roraima', lat: 2.4397, lng: -60.9097 },
    { cidade: 'Pacaraima', regiao: 'Norte / Fronteira', lat: 4.4792, lng: -61.1478 },
    { cidade: 'Alto Alegre', regiao: 'Centro-Oeste de Roraima', lat: 2.9886, lng: -61.3072 },
    { cidade: 'Bonfim', regiao: 'Leste / Fronteira Guiana', lat: 3.3600, lng: -59.8333 }
  ],
  RS: [
    { cidade: 'Canoas', regiao: 'Região Metropolitana', lat: -29.9178, lng: -51.1836 },
    { cidade: 'Gravataí', regiao: 'Região Metropolitana', lat: -29.9444, lng: -50.9919 },
    { cidade: 'Novo Hamburgo', regiao: 'Vale do Rio dos Sinos', lat: -29.6783, lng: -51.1306 },
    { cidade: 'São Leopoldo', regiao: 'Vale do Rio dos Sinos', lat: -29.7603, lng: -51.1472 },
    { cidade: 'Rio Grande', regiao: 'Litoral Sul Gaúcho', lat: -32.0350, lng: -52.0986 },
    { cidade: 'Passo Fundo', regiao: 'Planalto Médio / Norte Gaúcho', lat: -28.2628, lng: -52.4067 },
    { cidade: 'Uruguaiana', regiao: 'Fronteira Oeste', lat: -29.7547, lng: -57.0883 },
    { cidade: 'Santa Cruz do Sul', regiao: 'Vale do Rio Pardo', lat: -29.7175, lng: -52.4258 },
    { cidade: 'Bagé', regiao: 'Campanha Meridional', lat: -31.3314, lng: -54.1069 },
    { cidade: 'Bento Gonçalves', regiao: 'Serra Gaúcha', lat: -29.1714, lng: -51.5192 },
    { cidade: 'Erechim', regiao: 'Alto Uruguai', lat: -27.6342, lng: -52.2739 },
    { cidade: 'Santana do Livramento', regiao: 'Fronteira da Paz', lat: -30.8908, lng: -55.5328 },
    { cidade: 'Ijuí', regiao: 'Noroeste Colonial', lat: -28.3878, lng: -53.9147 },
    { cidade: 'Santo Ângelo', regiao: 'Missões', lat: -28.2992, lng: -54.2631 },
    { cidade: 'Alegrete', regiao: 'Fronteira Oeste', lat: -29.7831, lng: -55.7919 },
    { cidade: 'Lajeado', regiao: 'Vale do Taquari', lat: -29.4669, lng: -51.9614 },
    { cidade: 'Cachoeira do Sul', regiao: 'Vale do Jacuí', lat: -30.0392, lng: -52.8939 },
    { cidade: 'Cruz Alta', regiao: 'Alto Jacuí', lat: -28.6386, lng: -53.6064 },
    { cidade: 'Santa Rosa', regiao: 'Fronteira Noroeste', lat: -27.8708, lng: -54.4811 },
    { cidade: 'Camaquã', regiao: 'Centro-Sul Gaúcho', lat: -30.8511, lng: -51.8122 },
    { cidade: 'São Borja', regiao: 'Fronteira Oeste / Missões', lat: -28.6606, lng: -56.0044 },
    { cidade: 'Vacaria', regiao: 'Campos de Cima da Serra', lat: -28.5122, lng: -50.9339 },
    { cidade: 'Osório', regiao: 'Litoral Norte Gaúcho', lat: -29.8869, lng: -50.2697 }
  ],
  SC: [
    { cidade: 'São José', regiao: 'Grande Florianópolis', lat: -27.6136, lng: -48.6367 },
    { cidade: 'Palhoça', regiao: 'Grande Florianópolis', lat: -27.6453, lng: -48.6678 },
    { cidade: 'Blumenau', regiao: 'Vale do Itajaí', lat: -26.9194, lng: -49.0661 },
    { cidade: 'Criciúma', regiao: 'Sul Catarinense', lat: -28.6775, lng: -49.3697 },
    { cidade: 'Itajaí', regiao: 'Foz do Rio Itajaí', lat: -26.9078, lng: -48.6619 },
    { cidade: 'Lages', regiao: 'Serra Catarinense', lat: -27.8161, lng: -50.3261 },
    { cidade: 'Jaraguá do Sul', regiao: 'Vale do Itapocu', lat: -26.4853, lng: -49.0669 },
    { cidade: 'Balneário Camboriú', regiao: 'Litoral Centro-Norte', lat: -26.9906, lng: -48.6347 },
    { cidade: 'Tubarão', regiao: 'Sul Catarinense', lat: -28.4667, lng: -49.0069 },
    { cidade: 'Rio do Sul', regiao: 'Alto Vale do Itajaí', lat: -27.2142, lng: -49.6431 },
    { cidade: 'Araranguá', regiao: 'Extremo Sul Catarinense', lat: -28.9356, lng: -49.4922 },
    { cidade: 'Concórdia', regiao: 'Alto Uruguai Catarinense', lat: -27.2342, lng: -52.0278 },
    { cidade: 'Caçador', regiao: 'Meio-Oeste Catarinense', lat: -26.7753, lng: -51.0150 },
    { cidade: 'Joaçaba', regiao: 'Meio-Oeste Catarinense', lat: -27.1781, lng: -51.5047 },
    { cidade: 'São Miguel do Oeste', regiao: 'Extremo Oeste Catarinense', lat: -26.7253, lng: -53.5181 },
    { cidade: 'Mafra', regiao: 'Planalto Norte Catarinense', lat: -26.1114, lng: -49.8053 },
    { cidade: 'Xanxerê', regiao: 'Oeste Catarinense', lat: -26.8769, lng: -52.4042 },
    { cidade: 'Curitibanos', regiao: 'Planalto Serrano', lat: -27.2828, lng: -50.5844 }
  ],
  SE: [
    { cidade: 'Nossa Senhora do Socorro', regiao: 'Grande Aracaju', lat: -10.8550, lng: -37.1261 },
    { cidade: 'Lagarto', regiao: 'Centro-Sul Sergipano', lat: -10.9172, lng: -37.6500 },
    { cidade: 'Itabaiana', regiao: 'Agreste Central Sergipano', lat: -10.6850, lng: -37.4253 },
    { cidade: 'Estância', regiao: 'Sul Sergipano', lat: -11.2683, lng: -37.4383 },
    { cidade: 'Tobias Barreto', regiao: 'Centro-Sul / Divisa BA', lat: -11.1839, lng: -37.9983 },
    { cidade: 'Nossa Senhora da Glória', regiao: 'Alto Sertão Sergipano', lat: -10.2183, lng: -37.4203 },
    { cidade: 'Propriá', regiao: 'Baixo São Francisco', lat: -10.2111, lng: -36.8403 },
    { cidade: 'Simão Dias', regiao: 'Centro-Oeste Sergipano', lat: -10.7383, lng: -37.8111 }
  ],
  SP: [
    { cidade: 'Guarulhos', regiao: 'Grande São Paulo', lat: -23.4628, lng: -46.5333 },
    { cidade: 'São Bernardo do Campo', regiao: 'Grande ABC', lat: -23.6939, lng: -46.5650 },
    { cidade: 'Santo André', regiao: 'Grande ABC', lat: -23.6639, lng: -46.5383 },
    { cidade: 'Osasco', regiao: 'Grande São Paulo Oeste', lat: -23.5325, lng: -46.7917 },
    { cidade: 'Mogi das Cruzes', regiao: 'Alto Tietê', lat: -23.5228, lng: -46.1883 },
    { cidade: 'Sorocaba', regiao: 'Regional Sorocaba', lat: -23.5017, lng: -47.4581 },
    { cidade: 'São José do Rio Preto', regiao: 'Regional São José do Rio Preto', lat: -20.8197, lng: -49.3794 },
    { cidade: 'Jundiaí', regiao: 'Regional Jundiaí / Campinas', lat: -23.1864, lng: -46.8842 },
    { cidade: 'Piracicaba', regiao: 'Regional Piracicaba', lat: -22.7253, lng: -47.6492 },
    { cidade: 'Bauru', regiao: 'Regional Bauru', lat: -22.3147, lng: -49.0606 },
    { cidade: 'Franca', regiao: 'Regional Ribeirão Preto / Franca', lat: -20.5386, lng: -47.4008 },
    { cidade: 'Taubaté', regiao: 'Regional Vale do Paraíba', lat: -23.0264, lng: -45.5553 },
    { cidade: 'Limeira', regiao: 'Regional Campinas / Limeira', lat: -22.5647, lng: -47.4017 },
    { cidade: 'Marília', regiao: 'Regional Marília', lat: -22.2139, lng: -49.9458 },
    { cidade: 'Presidente Prudente', regiao: 'Regional Presidente Prudente', lat: -22.1256, lng: -51.3889 },
    { cidade: 'São Carlos', regiao: 'Regional São Carlos / Araraquara', lat: -22.0175, lng: -47.8908 },
    { cidade: 'Araraquara', regiao: 'Regional São Carlos / Araraquara', lat: -21.7944, lng: -48.1756 },
    { cidade: 'Araçatuba', regiao: 'Regional Araçatuba', lat: -21.2089, lng: -50.4328 },
    { cidade: 'Barretos', regiao: 'Norte Paulista', lat: -20.5572, lng: -48.5678 },
    { cidade: 'Itapetininga', regiao: 'Sudoeste Paulista', lat: -23.5917, lng: -48.0531 },
    { cidade: 'Bragança Paulista', regiao: 'Circuito das Águas / Bragantina', lat: -22.9519, lng: -46.5419 },
    { cidade: 'Botucatu', regiao: 'Centro-Sul Paulista', lat: -22.8858, lng: -48.4450 },
    { cidade: 'Assis', regiao: 'Vale do Paranapanema', lat: -22.6617, lng: -50.4122 },
    { cidade: 'Ourinhos', regiao: 'Médio Paranapanema', lat: -22.9789, lng: -49.8706 },
    { cidade: 'Registro', regiao: 'Regional Vale do Ribeira', lat: -24.4875, lng: -47.8439 },
    { cidade: 'Caraguatatuba', regiao: 'Litoral Norte Paulista', lat: -23.6203, lng: -45.4131 },
    { cidade: 'Avaré', regiao: 'Sudoeste Paulista', lat: -23.0986, lng: -48.9258 },
    { cidade: 'Fernandópolis', regiao: 'Extremo Noroeste Paulista', lat: -20.2839, lng: -50.2464 },
    { cidade: 'Andradina', regiao: 'Noroeste Paulista', lat: -20.8961, lng: -51.3794 },
    { cidade: 'São João da Boa Vista', regiao: 'Baixa Mogiana / Leste Paulista', lat: -21.9692, lng: -46.7983 }
  ],
  TO: [
    { cidade: 'Gurupi', regiao: 'Sul do Tocantins', lat: -11.7292, lng: -49.0686 },
    { cidade: 'Porto Nacional', regiao: 'Central do Tocantins', lat: -10.7081, lng: -48.4172 },
    { cidade: 'Paraíso do Tocantins', regiao: 'Vale do Araguaia', lat: -10.1750, lng: -48.8822 },
    { cidade: 'Colinas do Tocantins', regiao: 'Médio Norte Tocantinense', lat: -8.0592, lng: -48.4750 },
    { cidade: 'Guaraí', regiao: 'Centro-Norte Tocantinense', lat: -8.8342, lng: -48.5103 },
    { cidade: 'Tocantinópolis', regiao: 'Bico do Papagaio', lat: -6.3286, lng: -47.4167 },
    { cidade: 'Araguatins', regiao: 'Extremo Norte / Bico do Papagaio', lat: -5.6508, lng: -48.1244 },
    { cidade: 'Dianópolis', regiao: 'Sudeste do Tocantins', lat: -11.6281, lng: -46.8206 },
    { cidade: 'Miracema do Tocantins', regiao: 'Centro Tocantinense', lat: -9.5619, lng: -48.3967 }
  ]
};

/**
 * Constrói os objetos de unidade no padrão exato de `UNIDADES_DEFENSORIA`
 */
export function gerarUnidadesDpeInterior(defensoriasPorUf) {
  return Object.entries(POLOS_INTERIOR_POR_UF).flatMap(([uf, lista]) => {
    const infoUf = defensoriasPorUf[uf] || {};
    const siglaDpe = infoUf.dpeSigla || `DPE-${uf}`;
    const nomeInst = infoUf.dpeNome || `Defensoria Pública do Estado (${uf})`;
    const siteInterior = infoUf.dpeUnidadesInterior || infoUf.dpeSite || 'https://www.anadep.org.br';
    const telPadrao = infoUf.dpeTelefone || 'Disque 129';

    return lista.map((polo) => {
      const slug = polo.cidade
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '');

      return {
        id: `dpe-${uf.toLowerCase()}-int-${slug}`,
        nome: `${siglaDpe} — Unidade Regional de ${polo.cidade} (${polo.regiao})`,
        instituicao: nomeInst,
        esfera: 'DPE',
        uf,
        cidade: polo.cidade,
        regiaoAtendida: polo.regiao,
        isCapital: false,
        endereco: `Núcleo Regional da ${siglaDpe} na Comarca de ${polo.cidade} (${polo.regiao}), ${polo.cidade} - ${uf} (Consulte endereço atualizado da comarca no link Unidades Capital/Interior ou Disque 129)`,
        telefone: telPadrao,
        horario: 'Segunda a Sexta (Atendimento presencial e Balcão Virtual da Regional)',
        site: siteInterior,
        lat: polo.lat,
        lng: polo.lng,
        servicos: [
          'Família e Sucessões',
          'Saúde Pública (SUS)',
          'Direitos da Mulher',
          'Infância e Educação',
          'Moradia e Cível',
          'Defesa Criminal e Execução Penal',
          'Consumidor'
        ]
      };
    });
  });
}
