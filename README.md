# Defensoras Populares — Guia e Mapa das Defensorias Públicas do Brasil

Aplicativo Web Progressivo (**PWA**) voltado à democratização do acesso à Justiça no Brasil. O sistema ajuda cidadãs e cidadãos de qualquer município brasileiro a:

1. **Identificar quem precisa de ajuda (Público-Alvo)** e descobrir em quais **tipos de processos e situações** a Defensoria Pública pode atuar gratuitamente.
2. **Saber qual Defensoria procurar**:
   - **DPE / DPDF (Defensoria Pública Estadual ou do Distrito Federal)**: Justiça Estadual (Família, Saúde Estadual/Municipal, Moradia, Consumidor, Defesa Criminal Estadual, Violência Doméstica, Criança e Adolescente, etc.).
   - **DPU (Defensoria Pública da União)**: Justiça Federal (INSS/Previdência, BPC/LOAS, Auxílios Federais, Caixa Econômica Federal, Minha Casa Minha Vida Federal, Saúde de Alta Complexidade/União, Imigração/Refúgio, etc.).
3. **Localizar no mapa a unidade mais próxima** usando GPS do dispositivo ou buscando entre os **5.570 municípios brasileiros** (integrado à API do IBGE e geocodificação OpenStreetMap/Nominatim), além de consultar canais de atendimento online, telefones e documentos necessários.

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

## Como Executar Localmente

O projeto utiliza HTML5, CSS3 moderno e JavaScript ES Modules (sem necessidade de compilação complexa) com **Leaflet + OpenStreetMap**, **API de Localidades do IBGE** e **Service Worker (PWA)** para funcionamento rápido e instalável no celular ou computador.

```bash
# Usando Python 3
python3 -m http.server 8080

# Ou usando Node.js
node server.js
```

Depois, acesse `http://localhost:8080` no navegador.
