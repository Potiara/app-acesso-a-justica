# Acesso à Justiça — Aplicativo Android (Protótipo Privado em Desenvolvimento)

> **Aviso de estágio:** Este aplicativo é um **protótipo privado em desenvolvimento**, de caráter acadêmico e comunitário (desenvolvido no âmbito formativo do curso **Defensoras Populares**), disponibilizado exclusivamente para fins de demonstração técnica e avaliação em edital. **Não é publicado na Google Play Store** e não substitui o atendimento institucional da Defensoria Pública.

---

## Como baixar e instalar no celular Android (para avaliação)

1. Acesse a página oficial de download (**Releases**):
   - **[Baixar última versão (Releases)](https://github.com/Potiara/app-acesso-a-justica/releases/latest)**
   - **Download direto do APK:** [Acesso-a-Justica-Android.apk](https://github.com/Potiara/app-acesso-a-justica/releases/download/android-prototipo-atual/Acesso-a-Justica-Android.apk)
2. Abra o arquivo **`Acesso-a-Justica-Android.apk`** no celular Android e autorize *"Instalar apps desconhecidos"* para o navegador ou gerenciador de arquivos (necessário por se tratar de um protótipo fora da Play Store).
3. Abra o aplicativo **Acesso à Justiça** — todo o fluxo guiado em 5 passos, o mapa com 809 unidades, os guias jurídicos e o gerador de PDF Seguro funcionam **sem cadastro e 100% offline**.

---

## O que o protótipo oferece atualmente

- **Fluxo guiado em 5 passos:** triagem por destinatário ou Natureza (22 perfis: 20 sociais em ordem A–Z + 2 ambientais), 32 tipos de ação priorizados, mapa nacional offline, canais digitais/Observatórios/*Jus Postulandi*, checklist de documentos e tela final com prévia para WhatsApp e **PDF Seguro**.
- **Prioridade institucional:** orienta sempre a procura prioritária pela **Defensoria Pública gratuita (DPE/DPU)**, apresentando o *Jus Postulandi* apenas como alternativa complementar em causas simples de Juizado Especial, com alertas claros sobre riscos processuais.
- **Mapa Nacional Offline:** **809 unidades** nas 27 UFs (543 Defensorias, 55 Ministérios Públicos e 211 Órgãos Ambientais), busca nos 5.570 municípios do IBGE e marcação separada de *Onde estou* vs. *Local do Evento Ambiental*.
- **Educação em Direitos e Observatórios:** 7 guias colapsáveis em *Entender meus direitos* (CRAS/CREAS/Casa da Mulher Brasileira, Juizados Especiais, hipóteses sem advogado, *Jus Postulandi*/certificado digital, Limite de Renda/CadÚnico, Litigância de Má-Fé e Mediação Gratuita nos CEJUSCs) e Observatórios divididos em Ambiental (+ 7 sistemas de satélite) e Direitos Humanos.

---

## Privacidade (LGPD) e Permissões Android

O protótipo segue o princípio de **privacidade mínima**:
- **Zero coleta de dados:** não exige login, CPF ou e-mail; não usa cookies, analytics nem rastreadores.
- **Zero backup automático (`allowBackup="false"`):** protege pessoas em situação de vulnerabilidade.
- **Permissões declaradas no `AndroidManifest.xml`:**
  - `INTERNET`: usada apenas para carregar o mapa OpenStreetMap (fora do Modo Sigilo Máximo) e abrir links externos quando solicitados pela pessoa usuária.
  - `ACCESS_COARSE_LOCATION` / `ACCESS_FINE_LOCATION` (**opcionais**): solicitadas **somente** se a pessoa tocar em *"Usar GPS"*. Se negadas, a busca por CEP ou por município continua funcionando normalmente.
- **PDF Seguro:** gerado 100% no próprio aparelho, sem metadados rastreáveis e com criptografia opcional **AES-128-CBC**, compartilhado via `FileProvider` sem exigir permissão de acesso amplo à memória do celular.

---

## Estrutura de pastas desta versão Android

- `index.html`, `css/`, `js/`, `data/`, `assets/`, `vendor/`: base web offline do protótipo.
- `capacitor.config.json` e `package.json`: configuração do empacotamento Android via Capacitor.
- `scripts/sync-web-to-android.mjs`: monta o pacote limpo `www/` (excluindo arquivos de apresentação e documentos internos).
- `scripts/configure-android-project.mjs`: aplica permissões mínimas, cores oficiais, ícones e a `MainActivity.java` adaptada.
- `.github/workflows/build-android-apk.yml`: compila automaticamente o `.apk` no GitHub Actions e publica na aba **Releases**.
