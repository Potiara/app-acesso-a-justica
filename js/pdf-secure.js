/**
 * Gerador de PDF Seguro 100% Client-Side (Zero Dependências Externas • Offline • LGPD)
 * Especificações de Segurança da Informação aplicadas:
 * 1. Geração integral em memória RAM (zero envio a servidores externos).
 * 2. Zero metadados rastreáveis (sem /Author, /Creator, /CreationDate, URL ou dados do SO).
 * 3. Zero conteúdo ativo (sem /JavaScript, /OpenAction, /Launch, /AcroForm ou scripts).
 * 4. Prevenção contra PDF Injection (sanitização estrita e escape de literais WinAnsi).
 * 5. Criptografia opcional padrão ISO 32000-1: AES-128-CBC (V=4, R=4, CFM=AESV2) via Web Crypto API,
 *    com File ID e Owner Password aleatórios (CSPRNG via crypto.getRandomValues) e zeragem de buffers.
 * 6. Nome de arquivo neutro ("documento-resumo.pdf") para não expor o tema na pasta Downloads.
 */

/* ==========================================================================
   1. MD5 RFC 1321 (exigido pela ISO 32000-1 §7.6.3.3 para derivação de chave R=4)
   ========================================================================== */
function md5Bytes(input) {
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  const len = bytes.length;
  const bitLen = len * 8;
  const paddedLen = (((len + 8) >> 6) + 1) << 6;
  const buf = new Uint8Array(paddedLen);
  buf.set(bytes);
  buf[len] = 0x80;
  const view = new DataView(buf.buffer);
  view.setUint32(paddedLen - 8, bitLen >>> 0, true);
  view.setUint32(paddedLen - 4, Math.floor(bitLen / 0x100000000) >>> 0, true);

  let a0 = 0x67452301;
  let b0 = 0xefcdab89;
  let c0 = 0x98badcfe;
  let d0 = 0x10325476;

  const s = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21
  ];
  const K = new Uint32Array(64);
  for (let i = 0; i < 64; i++) {
    K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0;
  }

  const M = new Uint32Array(16);
  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let j = 0; j < 16; j++) {
      M[j] = view.getUint32(offset + j * 4, true);
    }
    let A = a0;
    let B = b0;
    let C = c0;
    let D = d0;
    for (let i = 0; i < 64; i++) {
      let F;
      let g;
      if (i < 16) {
        F = (B & C) | (~B & D);
        g = i;
      } else if (i < 32) {
        F = (D & B) | (~D & C);
        g = (5 * i + 1) & 15;
      } else if (i < 48) {
        F = B ^ C ^ D;
        g = (3 * i + 5) & 15;
      } else {
        F = C ^ (B | ~D);
        g = (7 * i) & 15;
      }
      const sum = (A + F + K[i] + M[g]) >>> 0;
      const rot = ((sum << s[i]) | (sum >>> (32 - s[i]))) >>> 0;
      A = D;
      D = C;
      C = B;
      B = (B + rot) >>> 0;
    }
    a0 = (a0 + A) >>> 0;
    b0 = (b0 + B) >>> 0;
    c0 = (c0 + C) >>> 0;
    d0 = (d0 + D) >>> 0;
  }

  const out = new Uint8Array(16);
  const ov = new DataView(out.buffer);
  ov.setUint32(0, a0, true);
  ov.setUint32(4, b0, true);
  ov.setUint32(8, c0, true);
  ov.setUint32(12, d0, true);
  return out;
}

/* ==========================================================================
   2. RC4 auxiliar (usado EXCLUSIVAMENTE na derivação de /O e /U conforme ISO 32000-1 R=4;
      o conteúdo real dos streams e strings do PDF é cifrado com AES-128-CBC!)
   ========================================================================== */
function rc4Transform(key, data) {
  const S = new Uint8Array(256);
  for (let i = 0; i < 256; i++) S[i] = i;
  let j = 0;
  for (let i = 0; i < 256; i++) {
    j = (j + S[i] + key[i % key.length]) & 255;
    const tmp = S[i];
    S[i] = S[j];
    S[j] = tmp;
  }
  const out = new Uint8Array(data.length);
  let i = 0;
  j = 0;
  for (let k = 0; k < data.length; k++) {
    i = (i + 1) & 255;
    j = (j + S[i]) & 255;
    const tmp = S[i];
    S[i] = S[j];
    S[j] = tmp;
    out[k] = data[k] ^ S[(S[i] + S[j]) & 255];
  }
  return out;
}

/* ==========================================================================
   3. Derivação de Chaves e Criptografia AES-128-CBC (ISO 32000-1 V=4, R=4, AESV2)
   ========================================================================== */
const PDF_PADDING = new Uint8Array([
  0x28, 0xbf, 0x4e, 0x5e, 0x4e, 0x75, 0x8a, 0x41,
  0x64, 0x00, 0x4e, 0x56, 0xff, 0xfa, 0x01, 0x08,
  0x2e, 0x2e, 0x00, 0xb6, 0xd0, 0x68, 0x3e, 0x80,
  0x2f, 0x0c, 0xa9, 0xfe, 0x64, 0x53, 0x69, 0x7a
]);

function padPassword32(pwdStr) {
  const raw = stringToWinAnsiBytes(pwdStr || '');
  const out = new Uint8Array(32);
  const copyLen = Math.min(raw.length, 32);
  out.set(raw.subarray(0, copyLen), 0);
  if (copyLen < 32) {
    out.set(PDF_PADDING.subarray(0, 32 - copyLen), copyLen);
  }
  return out;
}

function concatBytes(...arrays) {
  const total = arrays.reduce((acc, a) => acc + a.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const a of arrays) {
    out.set(a, offset);
    offset += a.length;
  }
  return out;
}

function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function computeOwnerValueR4(ownerPwd, userPwd) {
  let hash = md5Bytes(padPassword32(ownerPwd));
  for (let i = 0; i < 50; i++) {
    hash = md5Bytes(hash);
  }
  const key = hash.subarray(0, 16);
  let enc = rc4Transform(key, padPassword32(userPwd));
  for (let i = 1; i <= 19; i++) {
    const k = new Uint8Array(16);
    for (let j = 0; j < 16; j++) k[j] = key[j] ^ i;
    enc = rc4Transform(k, enc);
  }
  return enc;
}

function computeEncryptionKeyR4(userPwd, oValue, pValue, fileId) {
  const pBytes = new Uint8Array(4);
  new DataView(pBytes.buffer).setInt32(0, pValue, true);
  // EncryptMetadata = true (padrão ISO 32000-1 R=4)
  let hash = md5Bytes(concatBytes(padPassword32(userPwd), oValue, pBytes, fileId));
  for (let i = 0; i < 50; i++) {
    hash = md5Bytes(hash.subarray(0, 16));
  }
  return hash.subarray(0, 16);
}

function computeUserValueR4(encKey, fileId) {
  const hash = md5Bytes(concatBytes(PDF_PADDING, fileId));
  let enc = rc4Transform(encKey, hash);
  for (let i = 1; i <= 19; i++) {
    const k = new Uint8Array(16);
    for (let j = 0; j < 16; j++) k[j] = encKey[j] ^ i;
    enc = rc4Transform(k, enc);
  }
  const randomPad = new Uint8Array(16);
  crypto.getRandomValues(randomPad);
  return concatBytes(enc, randomPad);
}

async function encryptObjectAes128(encKey, objNum, genNum, plainBytes) {
  // Algoritmo 1 da ISO 32000-1 com sufixo 'sAlT' (0x73, 0x41, 0x6C, 0x54) para AES-128-CBC
  const ext = new Uint8Array([
    objNum & 0xff,
    (objNum >> 8) & 0xff,
    (objNum >> 16) & 0xff,
    genNum & 0xff,
    (genNum >> 8) & 0xff,
    0x73, 0x41, 0x6c, 0x54
  ]);
  const objKey = md5Bytes(concatBytes(encKey, ext));
  const iv = new Uint8Array(16);
  crypto.getRandomValues(iv);

  const subtleKey = await crypto.subtle.importKey(
    'raw',
    objKey,
    { name: 'AES-CBC' },
    false,
    ['encrypt']
  );
  // Web Crypto AES-CBC aplica PKCS#7 padding automaticamente (exigido pela ISO 32000-1 §7.6.2)
  const encryptedBuf = await crypto.subtle.encrypt(
    { name: 'AES-CBC', iv },
    subtleKey,
    plainBytes
  );
  objKey.fill(0);
  return concatBytes(iv, new Uint8Array(encryptedBuf));
}

/* ==========================================================================
   4. Sanitização Estrita (Anti-PDF Injection) e Codificação WinAnsi (Português)
   ========================================================================== */
const WINANSI_EXTRA = {
  0x2013: 0x96, // –
  0x2014: 0x97, // —
  0x2018: 0x91, // ‘
  0x2019: 0x92, // ’
  0x201c: 0x93, // “
  0x201d: 0x94, // ”
  0x2022: 0x95, // •
  0x2026: 0x85, // …
  0x20ac: 0x80  // €
};

function sanitizarTextoParaPdf(texto) {
  return String(texto || '')
    // Remove emojis e caracteres fora do plano BMP (não suportados em Helvetica WinAnsi)
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}]/gu, '')
    // Remove caracteres de controle perigosos (preserva \n)
    .replace(/[\x00-\x09\x0b-\x1f\x7f]/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .trim();
}

function stringToWinAnsiBytes(str) {
  const bytes = [];
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    if (code >= 0x20 && code <= 0xff) {
      bytes.push(code);
    } else if (WINANSI_EXTRA[code]) {
      bytes.push(WINANSI_EXTRA[code]);
    } else if (code === 0x0a) {
      bytes.push(0x0a);
    } else {
      // Substitui caracteres fora da tabela WinAnsi por espaço seguro
      bytes.push(0x20);
    }
  }
  return new Uint8Array(bytes);
}

function escapePdfLiteralBytes(winAnsiBytes) {
  const out = [];
  for (let i = 0; i < winAnsiBytes.length; i++) {
    const b = winAnsiBytes[i];
    if (b === 0x28 || b === 0x29 || b === 0x5c) {
      // Escapa '(', ')' e '\' para impedir PDF Injection
      out.push(0x5c, b);
    } else if (b < 0x20 || b > 0x7e) {
      // Usa notação octal \ddd para garantir ASCII puro no stream
      const oct = b.toString(8).padStart(3, '0');
      out.push(0x5c, oct.charCodeAt(0), oct.charCodeAt(1), oct.charCodeAt(2));
    } else {
      out.push(b);
    }
  }
  return String.fromCharCode(...out);
}

function quebrarLinhas(texto, maxChars = 84) {
  const limpo = sanitizarTextoParaPdf(texto);
  if (!limpo) return [];
  const paragrafos = limpo.split('\n');
  const resultado = [];

  for (const par of paragrafos) {
    const palavras = par.trim().split(/\s+/).filter(Boolean);
    if (!palavras.length) {
      resultado.push('');
      continue;
    }
    let linhaAtual = '';
    for (const palavra of palavras) {
      if (!linhaAtual) {
        if (palavra.length > maxChars) {
          for (let i = 0; i < palavra.length; i += maxChars) {
            resultado.push(palavra.slice(i, i + maxChars));
          }
        } else {
          linhaAtual = palavra;
        }
      } else if ((linhaAtual + ' ' + palavra).length <= maxChars) {
        linhaAtual += ' ' + palavra;
      } else {
        resultado.push(linhaAtual);
        if (palavra.length > maxChars) {
          for (let i = 0; i < palavra.length; i += maxChars) {
            resultado.push(palavra.slice(i, i + maxChars));
          }
          linhaAtual = '';
        } else {
          linhaAtual = palavra;
        }
      }
    }
    if (linhaAtual) resultado.push(linhaAtual);
  }
  return resultado;
}

/* ==========================================================================
   5. Montagem do PDF Multipágina A4 + Criptografia Opcional AES-128-CBC
   ========================================================================== */
function montarStreamsPaginas({ titulo, subtitulo, secoes }) {
  const PAGE_W = 595;
  const PAGE_H = 842;
  const MARGIN_X = 48;
  const TOP_Y = 792;
  const BOTTOM_Y = 56;

  const paginas = [];
  let cmds = [];
  let y = TOP_Y;

  function novaPagina() {
    if (cmds.length > 0) paginas.push(cmds);
    cmds = [];
    y = TOP_Y;
  }

  function garantirEspaco(alturaNecessaria) {
    if (y - alturaNecessaria < BOTTOM_Y) {
      novaPagina();
    }
  }

  function desenharLinhaTexto(texto, { font = 'F1', size = 10, x = MARGIN_X, color = '0.09 0.12 0.16', leading = 14 } = {}) {
    garantirEspaco(leading + 2);
    const escaped = escapePdfLiteralBytes(stringToWinAnsiBytes(texto));
    cmds.push(`BT /${font} ${size} Tf ${color} rg ${x} ${y.toFixed(1)} Td (${escaped}) Tj ET`);
    y -= leading;
  }

  function desenharDivisor() {
    garantirEspaco(12);
    cmds.push(`0.82 0.86 0.90 RG 0.8 w ${MARGIN_X} ${(y + 4).toFixed(1)} m ${PAGE_W - MARGIN_X} ${(y + 4).toFixed(1)} l S`);
    y -= 10;
  }

  // Cabeçalho limpo e institucional (sem URL, sem metadados de sistema)
  for (const ln of quebrarLinhas(titulo, 58)) {
    desenharLinhaTexto(ln, { font: 'F2', size: 15, color: '0.06 0.46 0.43', leading: 19 });
  }
  if (subtitulo) {
    for (const ln of quebrarLinhas(subtitulo, 92)) {
      desenharLinhaTexto(ln, { font: 'F1', size: 8.8, color: '0.32 0.38 0.45', leading: 12.5 });
    }
  }
  y -= 4;
  desenharDivisor();

  for (const secao of secoes) {
    garantirEspaco(34);
    for (const ln of quebrarLinhas(secao.titulo, 74)) {
      desenharLinhaTexto(ln, { font: 'F2', size: 11.2, color: '0.06 0.35 0.42', leading: 15.5 });
    }
    y -= 2;

    for (const linha of secao.linhas || []) {
      if (linha === '') {
        y -= 5;
        continue;
      }
      const isItem = linha.startsWith('- ') || linha.startsWith('[') || linha.startsWith('• ');
      const xPos = isItem ? MARGIN_X + 10 : MARGIN_X;
      const larguraMax = isItem ? 82 : 86;
      for (const ln of quebrarLinhas(linha, larguraMax)) {
        desenharLinhaTexto(ln, { font: 'F1', size: 9.6, x: xPos, leading: 13.5 });
      }
    }
    y -= 6;
    desenharDivisor();
  }

  if (cmds.length > 0) paginas.push(cmds);

  // Adiciona rodapé neutro com numeração de páginas
  const totalPags = paginas.length;
  return paginas.map((pageCmds, idx) => {
    const rodape = `Acesso a Justica (Atendimento 100% Gratuito - Disque 129) | Documento sem metadados rastreaveis | Pagina ${idx + 1} de ${totalPags}`;
    const escaped = escapePdfLiteralBytes(stringToWinAnsiBytes(rodape));
    pageCmds.push(`BT /F1 8 Tf 0.45 0.50 0.56 rg ${MARGIN_X} 28 Td (${escaped}) Tj ET`);
    return pageCmds.join('\n') + '\n';
  });
}

/**
 * Gera os bytes finais do PDF seguro (com ou sem criptografia AES-128-CBC).
 * @param {object} config
 * @param {string} config.titulo
 * @param {string} [config.subtitulo]
 * @param {Array<{titulo: string, linhas: string[]}>} config.secoes
 * @param {string} [config.senhaUsuario] - Se preenchida, cifra o PDF com AES-128-CBC (ISO 32000-1 V=4/R=4)
 * @returns {Promise<Uint8Array>}
 */
export async function construirPdfSeguroBytes({ titulo, subtitulo = '', secoes = [], senhaUsuario = '' }) {
  const streamsPaginas = montarStreamsPaginas({ titulo, subtitulo, secoes });
  const enc = new TextEncoder();
  const usarCriptografia = Boolean(senhaUsuario && senhaUsuario.trim().length > 0);

  // File ID aleatório de 128 bits (CSPRNG) — sem relação com horário, dispositivo ou usuário
  const fileId = new Uint8Array(16);
  crypto.getRandomValues(fileId);
  const fileIdHex = bytesToHex(fileId);

  // Estrutura de objetos:
  // 1: Catalog | 2: Pages | 3: Font Helvetica | 4: Font Helvetica-Bold
  // 5..4+2*N: pares (Page, ContentStream)
  // (se criptografado): último objeto = /Encrypt
  const numPaginas = streamsPaginas.length;
  const pageObjNums = [];
  const objects = new Map();

  for (let i = 0; i < numPaginas; i++) {
    const pageNum = 5 + i * 2;
    const contentNum = pageNum + 1;
    pageObjNums.push(pageNum);
    objects.set(
      pageNum,
      {
        type: 'dict',
        body: `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentNum} 0 R >>`
      }
    );
    objects.set(contentNum, {
      type: 'stream',
      data: enc.encode(streamsPaginas[i])
    });
  }

  objects.set(1, { type: 'dict', body: '<< /Type /Catalog /Pages 2 0 R >>' });
  objects.set(2, {
    type: 'dict',
    body: `<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(' ')}] /Count ${numPaginas} >>`
  });
  objects.set(3, {
    type: 'dict',
    body: '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'
  });
  objects.set(4, {
    type: 'dict',
    body: '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'
  });

  let encryptObjNum = null;
  let encKey = null;

  if (usarCriptografia) {
    encryptObjNum = 5 + numPaginas * 2;
    // Owner password forte gerada por CSPRNG (não reutiliza a senha do usuário)
    const ownerRand = new Uint8Array(24);
    crypto.getRandomValues(ownerRand);
    const ownerPwd = bytesToHex(ownerRand);

    // Permissões: permite impressão em alta qualidade e cópia para acessibilidade, bloqueia edição/modificação (-1852 = 0xFFFFF8C4)
    const pValue = -1852;
    const oValue = computeOwnerValueR4(ownerPwd, senhaUsuario);
    encKey = computeEncryptionKeyR4(senhaUsuario, oValue, pValue, fileId);
    const uValue = computeUserValueR4(encKey, fileId);

    // Cifra cada content stream com AES-128-CBC (IV aleatório único por objeto)
    for (let i = 0; i < numPaginas; i++) {
      const contentNum = 5 + i * 2 + 1;
      const obj = objects.get(contentNum);
      obj.data = await encryptObjectAes128(encKey, contentNum, 0, obj.data);
    }

    objects.set(encryptObjNum, {
      type: 'dict',
      body:
        `<< /Filter /Standard /V 4 /R 4 /Length 128 ` +
        `/CF << /StdCF << /AuthEvent /DocOpen /CFM /AESV2 /Length 16 >> >> ` +
        `/StmF /StdCF /StrF /StdCF /EncryptMetadata true ` +
        `/O <${bytesToHex(oValue)}> /U <${bytesToHex(uValue)}> /P ${pValue} >>`
    });

    // Zera chave simétrica e entropia temporária na memória RAM
    encKey.fill(0);
    ownerRand.fill(0);
  }

  // Serialização binária do PDF (1.6 para suporte nativo a AES-128-CBC)
  const parts = [];
  let byteOffset = 0;
  const pushBytes = (b) => {
    parts.push(b);
    byteOffset += b.length;
  };
  const pushAscii = (str) => pushBytes(enc.encode(str));

  // Header PDF 1.6 + comentário binário padrão
  pushBytes(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x36, 0x0a, 0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

  const maxObjNum = encryptObjNum || 4 + numPaginas * 2;
  const offsets = new Array(maxObjNum + 1).fill(0);

  for (let n = 1; n <= maxObjNum; n++) {
    const obj = objects.get(n);
    offsets[n] = byteOffset;
    if (obj.type === 'dict') {
      pushAscii(`${n} 0 obj\n${obj.body}\nendobj\n`);
    } else if (obj.type === 'stream') {
      pushAscii(`${n} 0 obj\n<< /Length ${obj.data.length} >>\nstream\n`);
      pushBytes(obj.data);
      pushAscii('\nendstream\nendobj\n');
    }
  }

  const xrefOffset = byteOffset;
  pushAscii(`xref\n0 ${maxObjNum + 1}\n0000000000 65535 f \n`);
  for (let n = 1; n <= maxObjNum; n++) {
    pushAscii(`${String(offsets[n]).padStart(10, '0')} 00000 n \n`);
  }

  // Trailer SEM /Info (zero metadados de autor, criador, data ou sistema operacional!)
  const encryptRef = encryptObjNum ? ` /Encrypt ${encryptObjNum} 0 R` : '';
  pushAscii(
    `trailer\n<< /Size ${maxObjNum + 1} /Root 1 0 R${encryptRef} /ID [<${fileIdHex}> <${fileIdHex}>] >>\n` +
      `startxref\n${xrefOffset}\n%%EOF\n`
  );

  return concatBytes(...parts);
}

/**
 * Gera e inicia o download local do PDF seguro com nome neutro.
 */
export async function baixarPdfSeguro({
  titulo,
  subtitulo = '',
  secoes = [],
  senhaUsuario = '',
  nomeArquivo = 'documento-resumo.pdf'
}) {
  const bytes = await construirPdfSeguroBytes({ titulo, subtitulo, secoes, senhaUsuario });
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const blobUrl = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = blobUrl;
  a.download = nomeArquivo;
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  // Revoga o URL temporário rapidamente para liberar memória
  setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
}
