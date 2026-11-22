# Defensoras Populares — Guia e Mapa das Defensorias Públicas do Brasil

Aplicativo Web Progressivo (**PWA**) voltado à democratização do acesso à Justiça no Brasil. O sistema ajuda cidadãs e cidadãos de qualquer município brasileiro a:

1. **Identificar quem precisa de ajuda (Público-Alvo)** e descobrir em quais **tipos de processos e situações** a Defensoria Pública pode atuar gratuitamente.
2. **Saber qual Defensoria procurar**:
   - **DPE / DPDF (Defensoria Pública Estadual ou do Distrito Federal)**: Justiça Estadual (Família, Saúde Estadual/Municipal, Moradia, Consumidor, Defesa Criminal Estadual, Violência Doméstica, Criança e Adolescente, etc.).
   - **DPU (Defensoria Pública da União)**: Justiça Federal (INSS/Previdência, BPC/LOAS, Auxílios Federais, Caixa Econômica Federal, Minha Casa Minha Vida Federal, Saúde de Alta Complexidade/União, Imigração/Refúgio, etc.).
3. **Localizar no mapa a unidade mais próxima** usando GPS do dispositivo ou buscando entre os **5.570 municípios brasileiros** (integrado à API do IBGE e geocodificação OpenStreetMap/Nominatim), além de consultar canais de atendimento online, telefones e documentos necessários.

---

## Modos de Navegação (Web & App)

Conforme a proposta de usabilidade e acessibilidade:
- **Modo Web (Tela Única com Mapa + Filtros)**: Em telas de computador (ou quando selecionado nas configurações), exibe um painel completo com filtros de Público-Alvo, Tipo de Processo, Esfera (DPE/DF ou DPU), Busca por Cidade (IBGE) e Mapa Interativo lado a lado com a lista de unidades e guia jurídico.
- **Modo Aplicativo (Configurável pelo Usuário)**: Em dispositivos móveis ou no modo App, o usuário pode escolher nas **Configurações** entre:
  - **Fluxo Guiado (Passo a Passo / Wizard)**:
    1. *Quem precisa de atendimento?* (Seleção de Público)
    2. *Qual é a situação ou processo?* (Casos filtrados pelo público e indicação automática entre DPE/DF e DPU + checklist de documentos)
    3. *Onde ser atendido?* (Unidades mais próximas no mapa com rota e contato)
  - **Abas Separadas**:
    - *Aba 1: Guia de Direitos e Processos* (Exploração por público, casos, explicações em linguagem simples e documentos necessários)
    - *Aba 2: Mapa e Unidades* (Busca por qualquer cidade do Brasil, geolocalização GPS e mapa interativo das Defensorias)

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
