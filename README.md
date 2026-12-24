# Acesso à Justiça — Aplicativo Android em Kotlin (Protótipo Privado em Desenvolvimento)

> **Aviso de estágio:** Este aplicativo é um **protótipo privado em desenvolvimento**, de caráter acadêmico e comunitário (desenvolvido no âmbito formativo do curso **Defensoras Populares**), disponibilizado exclusivamente para fins de demonstração técnica e avaliação em edital. **Não é publicado na Google Play Store** e não substitui o atendimento institucional da Defensoria Pública.

---

## Como baixar e instalar no celular Android (para avaliação)

1. Acesse a página oficial de download (**Releases**):
   - **[Baixar última versão (Releases)](https://github.com/Potiara/app-acesso-a-justica/releases/latest)**
   - **Download direto do APK:** [Acesso-a-Justica-Android.apk](https://github.com/Potiara/app-acesso-a-justica/releases/download/android-prototipo-atual/Acesso-a-Justica-Android.apk)
2. Abra o arquivo **`Acesso-a-Justica-Android.apk`** no celular Android e autorize *"Instalar apps desconhecidos"* para o navegador ou gerenciador de arquivos.
3. Abra o aplicativo **Acesso à Justiça** — todo o fluxo em 5 passos, as 809 unidades offline, os 7 guias de direitos e a geração nativa de PDF Seguro funcionam **sem cadastro e sem internet**.

---

## Stack Técnica (100% Kotlin Nativo)

- **Linguagem:** 100% **Kotlin** (`compileSdk 35`, `minSdk 24`, Gradle Kotlin DSL + Version Catalog `libs.versions.toml`).
- **Interface:** **Jetpack Compose + Material 3**, com paleta institucional *Defensoras Populares* (`#3B0764`, `#7E22CE`, `#FDE047`, `#0F766E`).
- **Arquitetura:** **MVVM** com `AndroidViewModel` + `StateFlow` (`TriagemViewModel`) e repositório offline (`AcessoJusticaRepository`) lendo bases JSON embarcadas em `app/src/main/assets/`.
- **PDF Seguro Nativo:** geração A4 client-side em Kotlin via `android.graphics.pdf.PdfDocument` (`PdfSeguroGenerator.kt`), sem metadados rastreáveis, salvo em cache privado e compartilhado via `FileProvider` sem exigir permissão de armazenamento amplo.

---

## Funcionalidades Implementadas

- **Fluxo guiado em 5 passos:** (1) Destinatário ou Natureza (22 perfis: 20 sociais em ordem A–Z + 2 ambientais), (2) 32 tipos de ação priorizados por perfil com base legal e rede CRAS/CREAS, (3) Localizador offline de **809 unidades** nas 27 UFs (543 Defensorias, 55 MPs e 211 Órgãos Ambientais), (4) Checklist interativo de documentos e rascunho de relato, (5) Resultado Final com prévia, autoenvio para WhatsApp e **PDF Seguro**.
- **Barra de Emergência e Telefones Públicos:** discagem direta (`ACTION_DIAL`) para 15 números gratuitos de emergência (180, 190, 192, 193, 197, 188, 100, 181 etc.) e serviços de utilidade pública (incluindo Disque 129 com UFs).
- **Educação em Direitos e Observatórios:** 7 guias colapsáveis em *Direitos* (priorizando sempre a Defensoria Pública gratuita e alertando sobre riscos do *Jus Postulandi* e Litigância de Má-Fé) e Observatórios divididos em Ambiental (+ 7 sistemas de satélite) e Direitos Humanos.
- **Privacidade (LGPD):** zero coleta de dados, `allowBackup="false"`, botão **Limpar Rastros** (zera todo o `StateFlow`) e **Saída Rápida** (`finishAndRemoveTask()`).
