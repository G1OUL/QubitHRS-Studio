const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DEFAULT_PORT = Number(process.env.PORT || 3000);
const ROOT_DIR = path.resolve(__dirname);
const DATA_DIR = path.resolve(process.env.QUBITHRS_DATA_DIR || path.join(ROOT_DIR, 'data'));
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.jsonl');
const TRUST_PROXY = process.env.TRUST_PROXY === 'true';
const LEAD_WEBHOOK_URL = process.env.LEAD_WEBHOOK_URL || '';
const INQUIRY_RETENTION_DAYS = Number(process.env.INQUIRY_RETENTION_DAYS || 730);
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || 'https://qubithrs.com,https://saurabhpandey0924-sys.github.io')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const MAX_BODY_BYTES = 16 * 1024;
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX_REQUESTS = 8;

const rateBucket = new Map();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.gif': 'image/gif',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getCorsOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return null;
  if (ALLOWED_ORIGINS.includes(origin)) return origin;
  if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) return origin;
  return null;
}

function applyCorsHeaders(req, res) {
  const allowedOrigin = getCorsOrigin(req);
  if (allowedOrigin) {
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Vary', 'Origin');
  }
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-cache, no-store, must-revalidate'
  });
  res.end(JSON.stringify(payload));
}

function getClientIp(req) {
  if (TRUST_PROXY && req.headers['x-forwarded-for']) {
    return String(req.headers['x-forwarded-for']).split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  if (rateBucket.size > 500) {
    for (const [key, val] of rateBucket.entries()) {
      if (now > val.resetAt) rateBucket.delete(key);
    }
    if (rateBucket.size > 2000) {
      rateBucket.clear();
    }
  }
  const entry = rateBucket.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBucket.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX_REQUESTS;
}

function pruneExpiredInquiries() {
  if (!Number.isFinite(INQUIRY_RETENTION_DAYS) || INQUIRY_RETENTION_DAYS <= 0) return;
  if (!fs.existsSync(INQUIRIES_FILE)) return;
  try {
    const cutoffMs = Date.now() - INQUIRY_RETENTION_DAYS * 24 * 60 * 60 * 1000;
    const lines = fs.readFileSync(INQUIRIES_FILE, 'utf8').split('\n').filter(Boolean);
    const kept = lines.filter((line) => {
      try {
        const rec = JSON.parse(line);
        const ts = Date.parse(rec.createdAt);
        return Number.isNaN(ts) || ts >= cutoffMs;
      } catch {
        return true;
      }
    });
    if (kept.length !== lines.length) {
      fs.writeFileSync(INQUIRIES_FILE, kept.length ? kept.join('\n') + '\n' : '', 'utf8');
    }
  } catch (err) {
    console.error('Failed to prune expired inquiries:', err.message);
  }
}

function notifyWebhook(record) {
  if (!LEAD_WEBHOOK_URL || typeof fetch !== 'function') return;
  try {
    const parsed = new URL(LEAD_WEBHOOK_URL);
    const host = parsed.hostname.toLowerCase();
    const isBlockedHost =
      host === 'localhost' ||
      host === '::1' ||
      host === 'metadata.google.internal' ||
      /^127\./.test(host) ||
      /^10\./.test(host) ||
      /^169\.254\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host);
    if (parsed.protocol !== 'https:' || isBlockedHost) {
      console.error('Blocked unsafe LEAD_WEBHOOK_URL target');
      return;
    }
  } catch {
    console.error('Invalid LEAD_WEBHOOK_URL');
    return;
  }
  const fetchOptions = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record)
  };
  if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
    fetchOptions.signal = AbortSignal.timeout(5000);
  }
  fetch(LEAD_WEBHOOK_URL, fetchOptions).catch((err) => {
    console.error('Lead webhook notification failed:', err.message);
  });
}

function sanitizeField(val, maxLen) {
  return String(val || '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function handleContactPost(req, res) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    sendJson(res, 429, { ok: false, error: 'Too many requests. Please wait a minute and try again.' });
    return;
  }

  let body = '';
  let aborted = false;

  req.on('error', () => {
    aborted = true;
    body = '';
  });

  req.on('data', (chunk) => {
    if (aborted) return;
    body += chunk;
    if (Buffer.byteLength(body, 'utf8') > MAX_BODY_BYTES) {
      aborted = true;
      body = '';
      res.writeHead(413, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Connection': 'close'
      });
      res.end(JSON.stringify({ ok: false, error: 'Payload too large.' }));
      req.resume();
    }
  });

  req.on('end', () => {
    if (aborted) return;

    let data;
    try {
      data = JSON.parse(body || '{}');
    } catch {
      sendJson(res, 400, { ok: false, error: 'Invalid JSON request body.' });
      return;
    }

    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      sendJson(res, 400, { ok: false, error: 'Invalid JSON object body.' });
      return;
    }

    const name = sanitizeField(data.name, 121);
    const email = sanitizeField(data.email, 161);
    const phone = sanitizeField(data.phone, 40);
    const timeline = sanitizeField(data.timeline, 80);
    const service = sanitizeField(data.service, 100);
    const message = sanitizeField(data.message, 4001);

    if (!name || name.length > 120) {
      sendJson(res, 400, { ok: false, error: 'Please provide a valid name (1-120 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      sendJson(res, 400, { ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (!message || message.length > 4000) {
      sendJson(res, 400, { ok: false, error: 'Please provide project details (1-4000 characters).' });
      return;
    }

    const record = {
      id: 'inq_' + crypto.randomBytes(6).toString('hex'),
      createdAt: new Date().toISOString(),
      name,
      email,
      phone,
      timeline,
      service,
      message
    };

    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.appendFileSync(INQUIRIES_FILE, JSON.stringify(record) + '\n', 'utf8');
      notifyWebhook(record);
      sendJson(res, 201, { ok: true, id: record.id });
    } catch (err) {
      console.error('Failed to persist inquiry:', err);
      sendJson(res, 500, { ok: false, error: 'Unable to save inquiry. Please email qubithrs@gmail.com directly.' });
    }
  });
}

function isWithinRoot(targetPath) {
  const rel = path.relative(ROOT_DIR, targetPath);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
}

function getCacheControlForExt(ext) {
  if (ext === '.html' || ext === '.txt' || ext === '.xml') {
    return 'no-cache, no-store, must-revalidate';
  }
  if (ext === '.css' || ext === '.js') {
    return 'public, max-age=86400';
  }
  return 'public, max-age=604800';
}

function createServer(port, attempt = 0) {
  const server = http.createServer((req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https: blob:; media-src 'self' blob:; connect-src 'self' https://formsubmit.co https://api.web3forms.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self' https://formsubmit.co https://api.web3forms.com;"
    );

    let reqUrl;
    try {
      reqUrl = new URL(req.url, `http://localhost:${port}`);
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('400 Bad Request');
      return;
    }

    if (reqUrl.pathname.startsWith('/api/')) {
      applyCorsHeaders(req, res);
      if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
      }
    }

    if (reqUrl.pathname === '/api/health' && req.method === 'GET') {
      sendJson(res, 200, { ok: true });
      return;
    }

    if (reqUrl.pathname === '/api/contact' && req.method === 'POST') {
      handleContactPost(req, res);
      return;
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('405 Method Not Allowed');
      return;
    }

    let decodedPath;
    try {
      decodedPath = decodeURIComponent(reqUrl.pathname);
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('400 Bad Request');
      return;
    }

    if (decodedPath === '/' || decodedPath === '') {
      decodedPath = '/index.html';
    }

    const safeRel = path.normalize(decodedPath).replace(/^(\.\.[/\\])+/, '');
    const resolvedFile = path.resolve(ROOT_DIR, '.' + path.sep + safeRel);
    const blockedDirs = [
      DATA_DIR,
      path.join(ROOT_DIR, 'data'),
      path.join(ROOT_DIR, 'tests'),
      path.join(ROOT_DIR, 'node_modules')
    ];
    const relFromRoot = path.relative(ROOT_DIR, resolvedFile);
    const normalizedRel = relFromRoot.replace(/\\/g, '/').toLowerCase();
    const isBlockedDir =
      blockedDirs.some((dir) => {
        const rel = path.relative(dir, resolvedFile);
        return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
      }) || ['data', 'tests', 'node_modules'].includes(normalizedRel.split('/')[0]);
    const hasDotSegment = relFromRoot.split(path.sep).some((seg) => seg.startsWith('.'));

    const blockedRootFiles = new Set([
      'server.js',
      'package.json',
      'package-lock.json',
      'readme.md',
      'sdlc_documentation.md'
    ]);
    const isBlockedFile =
      blockedRootFiles.has(normalizedRel) ||
      normalizedRel.endsWith('.md') ||
      normalizedRel.endsWith('.cjs') ||
      normalizedRel.endsWith('.yml') ||
      normalizedRel.endsWith('.yaml') ||
      normalizedRel.endsWith('.jsonl');

    if (!isWithinRoot(resolvedFile) || isBlockedDir || hasDotSegment || isBlockedFile) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('403 Forbidden');
      return;
    }

    fs.stat(resolvedFile, (err, stats) => {
      if (err || !stats.isFile()) {
        const htmlFilePath = resolvedFile + '.html';
        if (isWithinRoot(htmlFilePath) && fs.existsSync(htmlFilePath) && fs.statSync(htmlFilePath).isFile()) {
          serveFile(htmlFilePath, fs.statSync(htmlFilePath), req, res);
          return;
        }

        if (stats && stats.isDirectory()) {
          const indexFilePath = path.join(resolvedFile, 'index.html');
          if (fs.existsSync(indexFilePath)) {
            serveFile(indexFilePath, fs.statSync(indexFilePath), req, res);
            return;
          }
        }

        res.writeHead(404, {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-cache, no-store, must-revalidate'
        });
        res.end(`<!DOCTYPE html>
<html lang="en">
  <head><meta charset="UTF-8"><title>404 Not Found</title></head>
  <body style="font-family: system-ui, sans-serif; text-align: center; padding: 64px 24px; background: #090A0E; color: #F4F4F6;">
    <h1>404 - Page Not Found</h1>
    <p style="color: #A0A5B5;">The requested URL <code>${escapeHtml(reqUrl.pathname)}</code> was not found.</p>
    <p style="margin-top: 20px;"><a href="/" style="color: #E6E4E1;">Return to Home</a></p>
  </body>
</html>`);
        return;
      }

      serveFile(resolvedFile, stats, req, res);
    });
  });

  function serveFile(targetPath, stats, req, res) {
    const ext = path.extname(targetPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const cacheControl = getCacheControlForExt(ext);
    const totalSize = stats.size;
    const rangeHeader = req.headers.range;

    if (rangeHeader && totalSize > 0) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader);
      if (!match || (!match[1] && !match[2])) {
        res.writeHead(416, { 'Content-Range': `bytes */${totalSize}` });
        res.end();
        return;
      }

      let start;
      let end;
      if (!match[1]) {
        // Suffix byte range: bytes=-500 -> last 500 bytes
        const suffixLen = parseInt(match[2], 10);
        if (!Number.isFinite(suffixLen) || suffixLen <= 0) {
          res.writeHead(416, { 'Content-Range': `bytes */${totalSize}` });
          res.end();
          return;
        }
        start = Math.max(0, totalSize - suffixLen);
        end = totalSize - 1;
      } else {
        start = parseInt(match[1], 10);
        end = match[2] ? Math.min(parseInt(match[2], 10), totalSize - 1) : totalSize - 1;
      }

      if (start >= totalSize || end < start) {
        res.writeHead(416, { 'Content-Range': `bytes */${totalSize}` });
        res.end();
        return;
      }

      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${totalSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': end - start + 1,
        'Content-Type': contentType,
        'Cache-Control': cacheControl
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      fs.createReadStream(targetPath, { start, end }).pipe(res);
      return;
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': totalSize,
      'Accept-Ranges': 'bytes',
      'Cache-Control': cacheControl
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    const stream = fs.createReadStream(targetPath);
    stream.pipe(res);
    stream.on('error', () => {
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('500 Internal Server Error');
      }
    });
  }

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE' && port !== 0 && attempt < 20 && port < 65535) {
      console.log(`Port ${port} is in use, trying port ${port + 1}...`);
      createServer(port + 1, attempt + 1);
    } else {
      console.error('Server error:', err);
      process.exitCode = 1;
    }
  });

  server.listen(port, process.env.QUBITHRS_HOST || undefined, () => {
    const actualPort = server.address().port;
    console.log(`LISTENING_PORT=${actualPort}`);
    console.log('\n==================================================');
    console.log('  QUBITHRS TECHNOLOGY SOLUTIONS Development Server');
    console.log('==================================================');
    console.log(`  Local URL:   http://localhost:${actualPort}`);
    console.log('  Serving:     ' + ROOT_DIR);
    console.log('==================================================\n');
  });
}

pruneExpiredInquiries();
const retentionTimer = setInterval(pruneExpiredInquiries, 24 * 60 * 60 * 1000);
if (typeof retentionTimer.unref === 'function') retentionTimer.unref();

createServer(DEFAULT_PORT);
