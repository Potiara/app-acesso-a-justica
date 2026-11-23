# Defensoras Populares — Guia e Mapa das Defensorias Públicas do Brasil

Aplicativo Web Progressivo (**PWA**) voltado à democratização do acesso à Justiça no Brasil. O sistema ajuda cidadãs e cidadãos de qualquer município brasileiro a:

1. **Identificar quem precisa de ajuda (Público-Alvo)** e descobrir em quais **tipos de processos e situações** a Defensoria Pública pode atuar gratuitamente.
2. **Saber qual Defensoria procurar**:
   - **DPE / DPDF (Defensoria Pública Estadual ou do Distrito Federal)**: Justiça Estadual (Família, Saúde Estadual/Municipal, Moradia, Consumidor, Defesa Criminal Estadual, Violência Doméstica, Criança e Adolescente, etc.).
   - **DPU (Defensoria Pública da União)**: Justiça Federal (INSS/Previdência, BPC/LOAS, Auxílios Federais, Caixa Econômica Federal, Minha Casa Minha Vida Federal, Saúde de Alta Complexidade/União, Imigração/Refúgio, etc.).
3. **Localizar no mapa a unidade mais próxima (Com 170 Unidades Locais: 78 Localidades da DPU + Polos Regionais das DPEs)** usando GPS do dispositivo, CEP ou buscando entre os **5.570 municípios brasileiros** (incluindo interior e fronteiras como Tabatinga/AM, Pacaraima/RR, Altamira/PA, Santarém/PA, Marabá/PA, Corumbá/MS, Dourados/MS, Foz do Iguaçu/PR, Uruguaiana/RS, etc.).
4. **Orientação para Cidades sem Prédio da Defensoria & Modo 100% Offline:** Explica como funciona o **Atendimento 100% Remoto (WhatsApp/Balcão Virtual/SISDPU)**, a **Assistência Judiciária Dativa / Convênios OAB-Defensoria**, o **Núcleo Nacional de Interiorização em Saúde (NNIS/DPU)** e a **Defensoria Itinerante**. Além disso, detecta automaticamente quando o usuário está **sem internet** (comum em áreas rurais, ribeirinhas ou territórios indígenas), exibindo um aviso amigável e mantendo toda a busca de públicos, tipos de ações, checklist de documentos, telefones (`Disque 129`, `0800`, WhatsApp) e os 170 endereços das 27 UFs funcionando 100% offline.

---

## Modos de Navegação (Com Revelação Progressiva em 3 Etapas)

Em todos os modos (`Painel Web`, `Fluxo Guiado` e `Abas Separadas`), a navegação utiliza 3 botões de mesmo nível com barra de progresso e *Progressive Disclosure* (ocultando a etapa 2 até que a etapa 1 seja escolhida, e ocultando a etapa 3 até que a etapa 2 seja escolhida):
1. **1. Público - alvo**: Quem precisa de ajuda (incluindo os 15 Grupos de Trabalho da DPU e núcleos das DPEs).
2. **2. Tipos de Ações**: Situações jurídicas filtradas pelo público, indicando quando procurar a DPE/DF ou a DPU e quais documentos levar (incluindo orientações do CadÚnico).
3. **3. Aonde resolver isto?**: Busca por GPS, por CEP (com validação inline) ou por qualquer um dos 5.570 municípios (IBGE + OpenStreetMap), com botão `🌐 Site` e botão `📱 Redes Sociais` (Instagram, YouTube, Twitter/X e Facebook) para cada Defensoria.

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
