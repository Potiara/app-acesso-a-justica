# Acesso à Justiça — Guia Cívico, Mapa das Defensorias Públicas, Jus Postulandi e PJe

> **Realização e Parceria Institucional:** Este projeto é resultado do **Projeto Defensoras Populares**, da **Secretaria Nacional de Acesso à Justiça (SAJU/MJSP)**, em parceria com a **Coordenação de Cooperação Social da Fundação Oswaldo Cruz (Fiocruz)** e o **Instituto Nacional de Saúde da Mulher, da Criança e do Adolescente Fernandes Figueira (IFF/Fiocruz)**.

Aplicativo Web Progressivo (**PWA**) construído com **Design Cívico**, **Acessibilidade WCAG 2.1 AA**, **Máquina de Estados Finitos (FSM)** e **Renderização Condicional Estrita** (uma pergunta principal por vez, centralizada, com barra de progresso discreta e botão `Voltar`). O sistema ajuda cidadãs e cidadãos de qualquer município brasileiro a:

0. **Conhecer o *Jus Postulandi* e o Acesso Direto via PJe (Processo Judicial Eletrônico):** Explica em linguagem simples em quais situações previstas em lei o cidadão pode ingressar diretamente na Justiça **sem advogado** (Juizados Especiais Cíveis até 20 SM, Juizados Especiais Federais até 60 SM, Fazenda Pública até 60 SM, Justiça do Trabalho, *Habeas Corpus* e medidas urgentes), destacando a **necessidade de cadastro prévio validado ou Certificado Digital (ICP-Brasil)** para peticionar diretamente no PJe e a opção gratuita de **Atermação**.

1. **Identificar quem precisa de ajuda (20 Públicos-Alvo, incluindo os 15 Grupos de Trabalho da DPU)** e descobrir em quais **26 tipos de ações e situações jurídicas** a Defensoria Pública pode atuar gratuitamente, já com **Base Legal** e **Prazos-Limites Legais** aplicáveis.
2. **Saber qual Defensoria procurar e quais os limites de renda na lei**:
   - **DPE / DPDF (Defensoria Pública Estadual ou do Distrito Federal)**: Justiça Estadual (Família, Saúde Estadual/Municipal, Moradia, Consumidor, Defesa Criminal Estadual, Violência Doméstica, Criança e Adolescente, etc.). Regra geral estadual: até **3 salários mínimos** de renda familiar (variando por Estado — ex.: até 4 SM em SP com exceções e até 5 SM líquidos no RJ).
   - **DPU (Defensoria Pública da União)**: Justiça Federal (INSS/Previdência, BPC/LOAS, Auxílios Federais, Caixa Econômica Federal, Minha Casa Minha Vida Federal, Saúde de Alta Complexidade/União, Imigração/Refúgio, Povos Indígenas, Quilombolas, Trabalho Escravo, etc.). Pela **Resolução CSDPU nº 240/2025**, o teto geral é de até **2 salários mínimos** de renda familiar bruta (ou ½ SM *per capita*), com presunção automática para Bolsa Família, BPC/LOAS e idosos com até 1 SM.
   - **Exceções sem limite de renda:** violência doméstica (Lei Maria da Penha), defesa criminal, proteção de crianças/adolescentes em risco, curadoria especial e casos com gastos extraordinários comprovados (saúde/doenças graves).
3. **Localizar no mapa a unidade mais próxima (543 Unidades Mapeadas: 442 unidades das DPEs na Capital e Interior + 101 unidades da DPU incluindo interior e fronteiras)** usando GPS do dispositivo, CEP ou buscando entre os **5.570 municípios brasileiros** (correlacionando automaticamente cidades pequenas sem sede própria à unidade regional mais próxima).
4. **Acesso Digital a Denúncias e Observatórios (Passo 4):** 12 portais, formulários digitais e observatórios oficiais das Defensorias — incluindo o **OGES** (`https://oges.dpu.def.br/` para denúncias de garimpo ilegal e efeitos socioambientais), SISDPU e Ouvidorias das 27 UFs (todos os links auditados e sem erro 404).
5. **Checklist de Documentos, Direitos da Vítima e Envio Integrado ao WhatsApp/PDF (Passo 5):** Lista marcável de documentos e evidências, sugestão de relato escrito no papel, quadro de **Direitos da Vítima** (proteção contra revitimização, Lei do Minuto Seguinte, sigilo e prazos), **Critérios de Renda por Estado**, impressão/PDF limpa (A4 sem páginas em branco) e envio direto para o WhatsApp da própria pessoa com o **endereço da Defensoria localizada no Passo 3**.
6. **Orientação para Cidades sem Prédio da Defensoria & Modo 100% Offline:** Explica o **Atendimento 100% Remoto (WhatsApp/Balcão Virtual/SISDPU)**, a **Assistência Judiciária Dativa / Convênios OAB-Defensoria**, o **NNIS/DPU** e a **Defensoria Itinerante**. Detecta automaticamente quando o usuário está sem internet e mantém toda a consulta, checklist, telefones (`Disque 129`, `0800`) e os 543 endereços das 27 UFs funcionando 100% offline.

---

## Modos de Navegação (Com Revelação Progressiva em 5 Etapas)

Em todos os modos (`Painel Web`, `Fluxo Guiado` e `Abas Separadas`), a navegação utiliza 5 botões unificados com barra de progresso (`20%` → `100%`) e *Progressive Disclosure* (revelando a etapa 2 após a etapa 1, e as etapas 3, 4 e 5 após a etapa 2):
1. **1. Público - alvo**: Quem precisa de ajuda (20 perfis, incluindo os 15 GTs da DPU e núcleos das DPEs).
2. **2. Tipos de Ações**: 26 situações jurídicas filtradas pelo público, indicando DPE/DF ou DPU, base legal e prazos-limites.
3. **3. Aonde resolver isto?**: Busca por GPS, por CEP (com validação inline) ou por qualquer um dos 5.570 municípios (IBGE + OpenStreetMap), com 543 unidades, botão `🌐 Site`, `📢 Ouvidoria / Denúncia` e `📱 Redes Sociais` (ícones oficiais SVG) para cada Defensoria.
4. **4. Denúncias e Observatórios**: Formulários digitais de denúncia, Ouvidorias Estaduais/DPU e Observatórios (como o OGES) correlacionados aos Passos 1 e 2.
5. **5. Documentos e Resumo**: Checklist interativo de documentos e evidências, relato no papel, Direitos da Vítima, Limite de Renda na Lei e exportação em **WhatsApp / PDF / Copiar** com o endereço da Defensoria escolhida no Passo 3.

---

## Recursos de Acessibilidade

- **Leitura em Voz Alta (Text-to-Speech)** nativa em português para ouvir as orientações de cada processo, documentos necessários e endereços das defensorias (essencial para pessoas com baixa visão ou dificuldades de leitura).
- **Alto Contraste** configurável.
- **Controle de Tamanho da Fonte** (Normal, Grande, Extra Grande).
- **Redução de Animações** e navegação completa por teclado (`Tab`, `Enter`, `Esc`, `aria-live`, landmarks semânticos WCAG 2.1 AA).
- **Linguagem Simples (Direito Visual / Plain Language)**: tradução do "juridiquês" para situações reais do cotidiano.

---

## Conformidade com Políticas de Uso de Tecnologias, Servidores Voluntários do OpenStreetMap e LGPD

O projeto foi desenhado para respeitar integralmente os termos de uso, licenças e políticas técnicas de todas as tecnologias e servidores públicos/comunitários utilizados:

1. **Servidores Voluntários do OpenStreetMap ([OSMF Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/) e [Nominatim Usage Policy](https://operations.osmfoundation.org/policies/nominatim/) — Licença [ODbL](https://opendatacommons.org/licenses/odbl/)):**
   - **Carregamento Sob Demanda (*Lazy Initialization*):** Como o Passo 3 (*Mapa*) inicia oculto pelo *Progressive Disclosure*, o aplicativo **não baixa nenhum bloco de mapa (tile)** em segundo plano ao abrir a página. Os tiles (`https://tile.openstreetmap.org/{z}/{x}/{y}.png`) só são requisitados quando o usuário efetivamente desbloqueia e visualiza o mapa na Etapa 3.
   - **Rate Limiting Estrito no Nominatim (Máximo Absoluto de 1 Requisição por Segundo):** Todas as chamadas ao `nominatim.openstreetmap.org` passam por uma fila serial (`filaNominatimPromise` em `js/map-service.js`) com intervalo mínimo obrigatório de `1.150 ms` entre requisições, impedindo requisições paralelas ou em massa.
   - **Zero Autocomplete no Nominatim:** É proibido pelas regras do OSM usar o Nominatim para autocompletar enquanto o usuário digita. Por isso, a lista de sugestões de municípios usa exclusivamente os dados em cache da **API de Localidades do IBGE**, e o Nominatim só é acionado quando o usuário envia o formulário, e somente se o município ainda não estiver nas coordenadas da base local (`UNIDADES_DEFENSORIA`).
   - **Cache de Sessão e Respeito ao Cache HTTP:** Resultados de geocodificação são salvos em memória (`Map`) e no `sessionStorage` para jamais repetir uma consulta idêntica. Além disso, o Service Worker (`sw.js`) não intercepta nem faz *pre-caching*/scraping de tiles do OpenStreetMap, respeitando os cabeçalhos `Cache-Control` oficiais dos servidores da OSMF.
   - **Envio de HTTP Referer Válido (`strict-origin`) e Atribuição Visível:** A Fundação OpenStreetMap exige que aplicações web enviem um cabeçalho HTTP `Referer` válido identificando a origem ao requisitar tiles e o Nominatim. A aplicação define `Referrer-Policy: strict-origin` para essas requisições e exibe de forma clara os créditos `© Contribuidores do OpenStreetMap (ODbL)`.

2. **ViaCEP ([Política de Uso ViaCEP](https://viacep.com.br/)):**
   - Validação inline estrita do formato de 8 dígitos numéricos (`^\d{8}$`) antes de qualquer requisição de rede, cache em memória por CEP consultado e proibição de consultas automatizadas em lote.

3. **API de Localidades do IBGE (Dados Abertos Governamentais):**
   - Cache em memória por Unidade Federativa (`cacheMunicipiosUF`) para consultar a lista de municípios apenas uma única vez por UF selecionada, com fallback offline para as cidades da base local.

4. **Leaflet.js (Licença BSD-2-Clause), unpkg CDN (Subresource Integrity - SRI) e W3C Web Speech API / Geolocation API:**
   - Verificação criptográfica de integridade (`integrity="sha256-..."`) nos arquivos do Leaflet, atribuição preservada no mapa e uso de APIs nativas do navegador apenas mediante ação explícita do usuário.

5. **Segurança e Privacidade (LGPD — Lei nº 13.709/2018):**
   - Todos os links clicáveis externos (`<a>`) utilizam `referrerpolicy="no-referrer"` e `rel="noopener noreferrer"`, impedindo que sites externos saibam qual público-alvo, tipo de ação ou denúncia a pessoa consultou. Inclui botão **"🧹 Limpar Meus Rastros"** no topo da tela para apagar imediatamente toda a sessão.

---

## Como Executar Localmente

O projeto utiliza HTML5, CSS3 moderno e JavaScript ES Modules (sem necessidade de compilação complexa) com **Leaflet + OpenStreetMap**, **API de Localidades do IBGE** e **Service Worker (PWA)** para funcionamento rápido e instalável no celular ou computador.

```bash
# Usando Python 3
python3 -m http.server 8080

# Ou usando Node.js
node server.js
```

Depois, acesse `http://localhost:8080` no navegador.
