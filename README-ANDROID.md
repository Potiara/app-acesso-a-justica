# Acesso à Justiça — Aplicativo Android (Protótipo para Edital)

Versão paralela em aplicativo **Android** do protótipo acadêmico/comunitário **Acesso à Justiça**, desenvolvido no âmbito formativo do curso **Defensoras Populares**.

> Este aplicativo **não é publicado na Google Play Store**; este repositório existe para disponibilizar o código-fonte aberto e o arquivo **`.apk`** instalável para avaliação em edital.

---

## Como baixar e instalar no celular Android (para avaliadores)

1. Acesse a aba **Releases** deste repositório no GitHub.
2. Baixe o arquivo **`Acesso-a-Justica-Android.apk`**.
3. Toque no arquivo baixado no celular Android e autorize *"Instalar apps desconhecidos"* para o seu navegador/gerenciador de arquivos.
4. Abra o aplicativo **Acesso à Justiça** — todo o fluxo em 5 passos, as 809 unidades do mapa, os guias de direitos e o gerador de PDF Seguro funcionam **sem cadastro e sem internet**.

---

## Privacidade (LGPD) e Permissões Android

O aplicativo segue o princípio de **privacidade mínima**:
- **Zero coleta de dados:** não exige login, CPF ou e-mail; não usa cookies nem rastreadores.
- **Zero backup automático (`allowBackup="false"`):** protege pessoas em situação de vulnerabilidade.
- **Permissões declaradas no `AndroidManifest.xml`:**
  - `INTERNET`: usada apenas para carregar o mapa OpenStreetMap (fora do Modo Sigilo Máximo) e abrir links externos quando solicitados.
  - `ACCESS_COARSE_LOCATION` / `ACCESS_FINE_LOCATION` (**opcionais**): solicitadas **somente** se a pessoa tocar em *"Usar GPS"*. Se negadas, a busca por CEP ou entre os 5.570 municípios do IBGE continua operando normalmente.
- **PDF Seguro:** gerado 100% no próprio aparelho, sem metadados rastreáveis e com criptografia opcional **AES-128-CBC**, compartilhado via `FileProvider` sem exigir permissão de acesso amplo à memória do celular.

---

## Estrutura de pastas da versão Android

- `index.html`, `css/`, `js/`, `data/`, `assets/`, `vendor/`: código web original (100% offline).
- `capacitor.config.json` e `package.json`: configuração do empacotamento Android via Capacitor.
- `scripts/sync-web-to-android.mjs`: monta o pacote limpo `www/` (excluindo arquivos de apresentação e documentos internos).
- `scripts/configure-android-project.mjs`: aplica permissões mínimas, cores oficiais, ícones e a `MainActivity.java` adaptada.
- `.github/workflows/build-android-apk.yml`: compila o `.apk` automaticamente no GitHub Actions e publica na aba **Releases**.
