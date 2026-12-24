#!/usr/bin/env node
/**
 * Configura o projeto Android gerado pelo Capacitor:
 * 1. Permissões mínimas (LGPD): INTERNET + localização opcional (GPS não obrigatório) + allowBackup=false.
 * 2. Cores oficiais Defensoras Populares (#3B0764 / #7E22CE / #FDE047).
 * 3. Ícones oficiais a partir de assets/icon-512.png (todas as densidades mipmap).
 * 4. MainActivity.java com:
 *    - Botão físico Voltar navegando no histórico do app
 *    - Abertura nativa de tel:, mailto:, WhatsApp e links externos
 *    - Ponte nativa segura (AndroidNativeBridge.saveAndSharePdf) para o PDF Seguro sem permissão de armazenamento
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const ANDROID_APP = path.join(ROOT, 'android', 'app', 'src', 'main');
const PKG_PATH = path.join(ANDROID_APP, 'java', 'br', 'org', 'defensoraspopulares', 'acessoajustica');

if (!fs.existsSync(ANDROID_APP)) {
  console.error('❌ Pasta android/ não encontrada. Execute primeiro: npx cap add android');
  process.exit(1);
}

// 1. AndroidManifest.xml — permissões mínimas e privacidade reforçada (allowBackup="false")
const manifestPath = path.join(ANDROID_APP, 'AndroidManifest.xml');
const manifestXml = `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <!-- Permissões mínimas alinhadas à LGPD -->
    <uses-permission android:name="android.permission.INTERNET" />
    <!-- Localização estritamente opcional (somente se o usuário clicar em "Usar GPS") -->
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-feature android:name="android.hardware.location.gps" android:required="false" />

    <application
        android:allowBackup="false"
        android:fullBackupContent="false"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/AppTheme"
        android:usesCleartextTraffic="false">

        <activity
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode"
            android:name=".MainActivity"
            android:label="@string/title_activity_main"
            android:theme="@style/AppTheme.NoActionBarLaunch"
            android:launchMode="singleTask"
            android:exported="true">

            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>

        <provider
            android:name="androidx.core.content.FileProvider"
            android:authorities="\${applicationId}.fileprovider"
            android:exported="false"
            android:grantUriPermissions="true">
            <meta-data
                android:name="android.support.FILE_PROVIDER_PATHS"
                android:resource="@xml/file_paths" />
        </provider>
    </application>
</manifest>
`;
fs.writeFileSync(manifestPath, manifestXml, 'utf8');

// Garantir file_paths.xml com cache-path para compartilhamento temporário do PDF Seguro
const xmlDir = path.join(ANDROID_APP, 'res', 'xml');
fs.mkdirSync(xmlDir, { recursive: true });
fs.writeFileSync(
  path.join(xmlDir, 'file_paths.xml'),
  `<?xml version="1.0" encoding="utf-8"?>
<paths xmlns:android="http://schemas.android.com/apk/res/android">
    <cache-path name="pdf_cache" path="pdfs/" />
    <external-path name="my_images" path="." />
</paths>
`,
  'utf8'
);

// 2. Cores oficiais Defensoras Populares (sem duplicar ic_launcher_background já criado pelo template)
const valuesDir = path.join(ANDROID_APP, 'res', 'values');
fs.mkdirSync(valuesDir, { recursive: true });
fs.writeFileSync(
  path.join(valuesDir, 'colors.xml'),
  `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="colorPrimary">#3B0764</color>
    <color name="colorPrimaryDark">#260442</color>
    <color name="colorAccent">#7E22CE</color>
</resources>
`,
  'utf8'
);
fs.writeFileSync(
  path.join(valuesDir, 'ic_launcher_background.xml'),
  `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#3B0764</color>
</resources>
`,
  'utf8'
);

// 3. Ícones oficiais a partir de assets/icon-512.png
const iconSrc = path.join(ROOT, 'assets', 'icon-512.png');
if (fs.existsSync(iconSrc)) {
  try {
    const { default: sharp } = await import('sharp');
    const densities = [
      { folder: 'mipmap-mdpi', size: 48, fg: 108 },
      { folder: 'mipmap-hdpi', size: 72, fg: 162 },
      { folder: 'mipmap-xhdpi', size: 96, fg: 216 },
      { folder: 'mipmap-xxhdpi', size: 144, fg: 324 },
      { folder: 'mipmap-xxxhdpi', size: 192, fg: 432 },
    ];
    for (const d of densities) {
      const dir = path.join(ANDROID_APP, 'res', d.folder);
      fs.mkdirSync(dir, { recursive: true });
      await sharp(iconSrc).resize(d.size, d.size).png().toFile(path.join(dir, 'ic_launcher.png'));
      await sharp(iconSrc).resize(d.size, d.size).png().toFile(path.join(dir, 'ic_launcher_round.png'));
      const pad = Math.round(d.fg * 0.18);
      const inner = d.fg - pad * 2;
      await sharp(iconSrc)
        .resize(inner, inner)
        .extend({
          top: pad,
          bottom: pad,
          left: pad,
          right: pad,
          background: { r: 255, g: 255, b: 255, alpha: 0 },
        })
        .png()
        .toFile(path.join(dir, 'ic_launcher_foreground.png'));
    }
    console.log('✅ Ícones Android gerados a partir de assets/icon-512.png.');
  } catch (err) {
    console.warn('⚠️ Não foi possível redimensionar ícones com sharp:', err.message);
  }
}

// 4. MainActivity.java — Botão Voltar, Links Externos/tel:/WhatsApp e Ponte PDF Seguro
fs.mkdirSync(PKG_PATH, { recursive: true });
const mainActivityJava = `package br.org.defensoraspopulares.acessoajustica;

import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.util.Base64;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.widget.Toast;

import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import androidx.core.content.FileProvider;

import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebViewClient;

import java.io.File;
import java.io.FileOutputStream;

public class MainActivity extends BridgeActivity {
    private static final int REQ_LOCATION = 1001;
    private String pendingGeoOrigin;
    private GeolocationPermissions.Callback pendingGeoCallback;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        WebView webView = getBridge().getWebView();
        webView.addJavascriptInterface(new PdfBridge(), "AndroidNativeBridge");

        // Abre tel:, mailto:, WhatsApp e links externos nos apps nativos do Android
        webView.setWebViewClient(new BridgeWebViewClient(getBridge()) {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri == null) return false;
                String scheme = uri.getScheme() != null ? uri.getScheme().toLowerCase() : "";
                String host = uri.getHost() != null ? uri.getHost().toLowerCase() : "";

                if ("tel".equals(scheme) || "mailto".equals(scheme) || "whatsapp".equals(scheme) || "geo".equals(scheme)) {
                    openExternal(uri);
                    return true;
                }
                if (("http".equals(scheme) || "https".equals(scheme)) && !"localhost".equals(host)) {
                    openExternal(uri);
                    return true;
                }
                return super.shouldOverrideUrlLoading(view, request);
            }
        });

        // Solicita permissão de GPS somente quando o usuário acionar o botão no mapa
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                boolean hasFine = ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED;
                boolean hasCoarse = ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
                if (hasFine || hasCoarse) {
                    callback.invoke(origin, true, false);
                } else {
                    pendingGeoOrigin = origin;
                    pendingGeoCallback = callback;
                    ActivityCompat.requestPermissions(
                        MainActivity.this,
                        new String[]{Manifest.permission.ACCESS_COARSE_LOCATION, Manifest.permission.ACCESS_FINE_LOCATION},
                        REQ_LOCATION
                    );
                }
            }
        });
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_LOCATION && pendingGeoCallback != null) {
            boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            pendingGeoCallback.invoke(pendingGeoOrigin, granted, false);
            pendingGeoOrigin = null;
            pendingGeoCallback = null;
        }
    }

    @Override
    public void onBackPressed() {
        WebView webView = getBridge() != null ? getBridge().getWebView() : null;
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    private void openExternal(Uri uri) {
        try {
            Intent intent = new Intent(Intent.ACTION_VIEW, uri);
            startActivity(intent);
        } catch (Exception e) {
            Toast.makeText(this, "Nenhum aplicativo encontrado para abrir este link.", Toast.LENGTH_SHORT).show();
        }
    }

    private class PdfBridge {
        @JavascriptInterface
        public void saveAndSharePdf(String base64Data, String rawFilename) {
            try {
                String safeName = (rawFilename == null || rawFilename.trim().isEmpty())
                    ? "documento-resumo.pdf"
                    : rawFilename.replaceAll("[^a-zA-Z0-9._-]", "_");
                if (!safeName.endsWith(".pdf")) safeName += ".pdf";

                File pdfDir = new File(getCacheDir(), "pdfs");
                if (!pdfDir.exists()) pdfDir.mkdirs();
                File outFile = new File(pdfDir, safeName);

                byte[] bytes = Base64.decode(base64Data, Base64.DEFAULT);
                try (FileOutputStream fos = new FileOutputStream(outFile)) {
                    fos.write(bytes);
                }

                Uri contentUri = FileProvider.getUriForFile(
                    MainActivity.this,
                    getPackageName() + ".fileprovider",
                    outFile
                );

                Intent shareIntent = new Intent(Intent.ACTION_SEND);
                shareIntent.setType("application/pdf");
                shareIntent.putExtra(Intent.EXTRA_STREAM, contentUri);
                shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);

                runOnUiThread(() -> startActivity(Intent.createChooser(shareIntent, "Salvar ou compartilhar PDF Seguro")));
            } catch (Exception e) {
                runOnUiThread(() -> Toast.makeText(MainActivity.this, "Erro ao preparar PDF Seguro.", Toast.LENGTH_SHORT).show());
            }
        }
    }
}
`;
fs.writeFileSync(path.join(PKG_PATH, 'MainActivity.java'), mainActivityJava, 'utf8');

console.log('✅ Projeto Android configurado com permissões mínimas LGPD, cores oficiais e MainActivity adaptada.');
