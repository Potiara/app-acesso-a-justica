#!/usr/bin/env node
/**
 * Copia exclusivamente os arquivos do aplicativo web para www/
 * (usado pelo Capacitor para empacotar o APK Android offline).
 * Ignora pastas de apresentação, documentação, git, android e node_modules.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const WWW = path.join(ROOT, 'www');

const FILES_TO_COPY = [
  'index.html',
  'manifest.json',
  'sw.js',
];

const DIRS_TO_COPY = [
  'assets',
  'css',
  'data',
  'js',
  'vendor',
];

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (entry.startsWith('.')) continue;
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

// Limpa www/ anterior
fs.rmSync(WWW, { recursive: true, force: true });
fs.mkdirSync(WWW, { recursive: true });

let copiedCount = 0;

for (const file of FILES_TO_COPY) {
  const src = path.join(ROOT, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(WWW, file));
    copiedCount++;
  }
}

for (const dir of DIRS_TO_COPY) {
  const src = path.join(ROOT, dir);
  if (fs.existsSync(src)) {
    copyRecursive(src, path.join(WWW, dir));
    copiedCount++;
  }
}

// Injeta pequeno script de ponte nativa Android no www/index.html (sem alterar o index.html original)
const wwwIndexPath = path.join(WWW, 'index.html');
if (fs.existsSync(wwwIndexPath)) {
  const bridgeScript = `
<script>
// Ponte opcional para ambiente Android (Capacitor WebView)
(function () {
  if (!window.AndroidNativeBridge) return;
  const origCreateObjUrl = URL.createObjectURL.bind(URL);
  const blobRegistry = new Map();
  URL.createObjectURL = function (blob) {
    const url = origCreateObjUrl(blob);
    if (blob && blob.type === 'application/pdf') {
      blobRegistry.set(url, blob);
    }
    return url;
  };
  document.addEventListener('click', function (ev) {
    const a = ev.target && ev.target.closest ? ev.target.closest('a[download]') : null;
    if (!a) return;
    const blob = blobRegistry.get(a.href);
    if (!blob) return;
    ev.preventDefault();
    const reader = new FileReader();
    reader.onloadend = function () {
      const base64 = String(reader.result || '').split(',')[1] || '';
      const filename = a.getAttribute('download') || 'documento-resumo.pdf';
      try {
        window.AndroidNativeBridge.saveAndSharePdf(base64, filename);
      } catch (e) {
        console.error('Erro ao compartilhar PDF no Android:', e);
      }
    };
    reader.readAsDataURL(blob);
  }, true);
})();
</script>
</body>`;
  const html = fs.readFileSync(wwwIndexPath, 'utf8');
  if (html.includes('</body>') && !html.includes('window.AndroidNativeBridge')) {
    fs.writeFileSync(wwwIndexPath, html.replace('</body>', bridgeScript), 'utf8');
  }
}

console.log(`✅ www/ sincronizado com sucesso (${copiedCount} entradas copiadas; apresentacao/ e arquivos sensíveis excluídos).`);
