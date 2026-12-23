const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const { spawn, execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');

function checkJsSyntax() {
  const scriptFiles = fs.readdirSync(path.join(ROOT, 'scripts'))
    .filter((f) => f.endsWith('.js'))
    .map((f) => path.join('scripts', f));
  const jsFiles = ['server.js', ...scriptFiles];
  for (const rel of jsFiles) {
    execFileSync(process.execPath, ['-c', path.join(ROOT, rel)], { stdio: 'pipe' });
  }
  console.log('[PASS] JS syntax valid across', jsFiles.length, 'files');
}

function checkCssBrackets() {
  const cssFiles = fs.readdirSync(path.join(ROOT,'styles')).filter(f => f.endsWith('.css')).map(f => 'styles/'+f);
  for (const rel of cssFiles) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    let bal = 0;
    for (const ch of content) {
      if (ch === '{') bal++;
      if (ch === '}') bal--;
    }
    assert.strictEqual(bal, 0, `CSS bracket mismatch in ${rel}: ${bal}`);
  }
  console.log('[PASS] CSS bracket balance = 0 across', cssFiles.length, 'files');
}

function checkHtmlAndAssets() {
  const pages = [
    'index.html',
    'about.html',
    'industries.html',
    'portfolio.html',
    'scope.html',
    'service-detail.html',
    'data-analytics.html',
    'ai-automation.html',
    'software-web.html',
    'cloud-devops.html',
    'cybersecurity-defense.html',
    'contact.html',
    'privacy.html',
    'terms.html'
  ];
  for (const p of pages) {
    const html = fs.readFileSync(path.join(ROOT, p), 'utf8');
    assert.ok(html.includes('rel="canonical"'), `Missing canonical link in ${p}`);
    for (const tag of html.match(/<a\b[^>]*target=["']_blank["'][^>]*>/gi) || []) {
      assert.ok(/\brel=["'][^"']*\bnoopener\b[^"']*["']/i.test(tag), `target="_blank" missing rel="noopener" in ${p}: ${tag}`);
    }
    const refs = [
      ...[...html.matchAll(/<script[^>]+src=["']([^"'?]+)/g)].map(m => m[1]),
      ...[...html.matchAll(/<link[^>]+href=["']([^"'?]+)/g)].map(m => m[1]).filter(x => !x.startsWith('http')),
      ...[...html.matchAll(/href=["']([^"'#?]+)/g)].map(m => m[1]).filter(x => !x.startsWith('http') && x.endsWith('.html')),
      ...[...html.matchAll(/src=["']([^"'?]+)/g)].map(m => m[1]).filter(x => !x.startsWith('http'))
    ];
    for (const ref of refs) {
      assert.ok(fs.existsSync(path.join(ROOT, ref)), `Missing asset/link "${ref}" referenced in ${p}`);
    }
  }

  const dataJs = fs.readFileSync(path.join(ROOT, 'scripts/data.js'), 'utf8');
  const dataImages = [...dataJs.matchAll(/["'](assets\/images\/[^"']+)["']/g)].map(m => m[1]);
  for (const img of dataImages) {
    assert.ok(fs.existsSync(path.join(ROOT, img)), `Missing image "${img}" referenced in scripts/data.js`);
  }

  for (const cssFile of fs.readdirSync(path.join(ROOT,'styles')).filter(f => f.endsWith('.css')).map(f => 'styles/'+f)) {
    const css = fs.readFileSync(path.join(ROOT, cssFile), 'utf8');
    const urls = [...css.matchAll(/url\((["']?)([^"')]+)\1\)/g)].map(m => m[2]).filter(u => !u.startsWith('http') && !u.startsWith('data:'));
    for (const u of urls) {
      const resolved = path.resolve(ROOT, 'styles', u.split('?')[0].split('#')[0]);
      assert.ok(fs.existsSync(resolved), `Missing CSS asset "${u}" referenced in ${cssFile}`);
    }
  }

  assert.ok(fs.existsSync(path.join(ROOT, 'robots.txt')), 'Missing robots.txt');
  assert.ok(fs.existsSync(path.join(ROOT, 'sitemap.xml')), 'Missing sitemap.xml');
  console.log(`[PASS] All ${pages.length} HTML pages, canonicals, noopener links, CSS urls, SEO files, and data.js assets verified`);
}

function req(port, method, reqPath, body, extraHeaders = {}) {
  return new Promise((resolve, reject) => {
    const headers = {
      ...extraHeaders,
      ...(body ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } : {})
    };
    const r = http.request({ hostname: '127.0.0.1', port, path: reqPath, method, headers }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => {
        const raw = Buffer.concat(chunks);
        resolve({
          status: res.statusCode,
          headers: res.headers,
          raw,
          body: raw.toString('utf8')
        });
      });
    });
    r.on('error', reject);
    if (body) r.write(body);
    r.end();
  });
}

function startIsolatedServer(tempDataDir) {
  return new Promise((resolve, reject) => {
    const srv = spawn(process.execPath, [path.join(ROOT, 'server.js')], {
      cwd: ROOT,
      env: { ...process.env, PORT: '0', QUBITHRS_DATA_DIR: tempDataDir },
      stdio: ['ignore', 'pipe', 'pipe']
    });

    let stdout = '';
    const timer = setTimeout(() => {
      srv.kill();
      reject(new Error('Server failed to start within 5s'));
    }, 5000);

    srv.stdout.on('data', (chunk) => {
      stdout += chunk.toString('utf8');
      const m = /LISTENING_PORT=(\d+)/.exec(stdout);
      if (m) {
        clearTimeout(timer);
        resolve({ srv, port: Number(m[1]) });
      }
    });

    srv.on('error', (err) => {
      clearTimeout(timer);
      reject(err);
    });
  });
}

async function checkLiveServer() {
  const tempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'qubithrs-test-'));
  const prodDataFile = path.join(ROOT, 'data', 'inquiries.jsonl');
  const hadProdData = fs.existsSync(prodDataFile);
  const prodDataBefore = hadProdData ? fs.readFileSync(prodDataFile, 'utf8') : null;

  // Seed 1 expired (>24 months) and 1 recent inquiry in tempDataDir to verify retention pruning
  const oldDate = new Date(Date.now() - 800 * 24 * 60 * 60 * 1000).toISOString();
  const recentDate = new Date().toISOString();
  fs.writeFileSync(
    path.join(tempDataDir, 'inquiries.jsonl'),
    JSON.stringify({ id: 'inq_old', createdAt: oldDate, name: 'Old', email: 'old@example.com', message: 'Expired' }) + '\n' +
    JSON.stringify({ id: 'inq_fresh', createdAt: recentDate, name: 'Fresh', email: 'fresh@example.com', message: 'Active' }) + '\n',
    'utf8'
  );

  const { srv, port } = await startIsolatedServer(tempDataDir);

  const afterStartupInquiries = fs.readFileSync(path.join(tempDataDir, 'inquiries.jsonl'), 'utf8');
  assert.ok(!afterStartupInquiries.includes('inq_old'), 'Expired inquiry (>24 months) must be pruned on startup');
  assert.ok(afterStartupInquiries.includes('inq_fresh'), 'Recent inquiry must be preserved');

  try {
    for (const p of [
      '/index.html',
      '/about.html',
      '/industries.html',
      '/portfolio.html',
      '/scope.html',
      '/service-detail.html',
      '/data-analytics.html',
      '/ai-automation.html',
      '/software-web.html',
      '/cloud-devops.html',
      '/cybersecurity-defense.html',
      '/contact.html',
      '/privacy.html',
      '/terms.html',
      '/api/health'
    ]) {
      const res = await req(port, 'GET', p);
      assert.strictEqual(res.status, 200, `Expected 200 for ${p}, got ${res.status}`);
      assert.strictEqual(res.headers['x-content-type-options'], 'nosniff', `Missing X-Content-Type-Options on ${p}`);
      assert.strictEqual(res.headers['x-frame-options'], 'DENY', `Missing X-Frame-Options on ${p}`);
      assert.ok(res.headers['content-security-policy'], `Missing Content-Security-Policy on ${p}`);
    }

    // CORS preflight
    const preflight = await req(port, 'OPTIONS', '/api/contact', null, { Origin: 'https://qubithrs.com' });
    assert.strictEqual(preflight.status, 204, 'OPTIONS preflight should return 204');
    assert.strictEqual(preflight.headers['access-control-allow-origin'], 'https://qubithrs.com');

    // Oversized body (413)
    const big = await req(port, 'POST', '/api/contact', JSON.stringify({ name: 'Big', email: 'a@b.com', message: 'x'.repeat(17000) }));
    assert.strictEqual(big.status, 413, 'Payload > 16KB should return 413');

    // Invalid email (400)
    const bad = await req(port, 'POST', '/api/contact', JSON.stringify({ name: 'Test', email: 'not-an-email', message: 'Hi' }));
    assert.strictEqual(bad.status, 400, 'Invalid email should return 400');

    // Valid submission (201)
    const ok = await req(port, 'POST', '/api/contact', JSON.stringify({ name: 'Smoke Test', email: 'smoke@example.com', service: 'Software & Custom Web Development', message: 'Isolated test inquiry' }));
    assert.strictEqual(ok.status, 201, `Valid contact POST should return 201, got ${ok.status}`);

    const tempInquiries = fs.readFileSync(path.join(tempDataDir, 'inquiries.jsonl'), 'utf8');
    assert.ok(tempInquiries.includes('Isolated test inquiry'), 'Test inquiry should be stored in tempDataDir');

    if (hadProdData) {
      assert.strictEqual(fs.readFileSync(prodDataFile, 'utf8'), prodDataBefore, 'Existing repo inquiries must never be modified or deleted');
    }

    // Byte-range checks: prefix, open, and suffix
    const videoPath = '/assets/videos/hero-combined-enterprise.mp4';
    const videoSize = fs.statSync(path.join(ROOT, 'assets/videos/hero-combined-enterprise.mp4')).size;

    const r1 = await req(port, 'GET', videoPath, null, { Range: 'bytes=0-1023' });
    assert.strictEqual(r1.status, 206);
    assert.strictEqual(r1.raw.length, 1024);

    const r2 = await req(port, 'GET', videoPath, null, { Range: `bytes=${videoSize - 256}-` });
    assert.strictEqual(r2.status, 206);
    assert.strictEqual(r2.raw.length, 256);

    const r3 = await req(port, 'GET', videoPath, null, { Range: 'bytes=-500' });
    assert.strictEqual(r3.status, 206, 'Suffix range bytes=-500 should return 206');
    assert.strictEqual(r3.raw.length, 500, 'Suffix range bytes=-500 must return last 500 bytes');
    assert.strictEqual(r3.headers['content-range'], `bytes ${videoSize - 500}-${videoSize - 1}/${videoSize}`);

    // Private dirs, dotfile & sensitive file checks
    const priv = await req(port, 'GET', '/data/inquiries.jsonl');
    assert.strictEqual(priv.status, 403, 'Private data/ directory must return 403');
    const dot = await req(port, 'GET', '/.git/config');
    assert.strictEqual(dot.status, 403, 'Dotfiles must return 403');
    for (const blockedPath of ['/server.js', '/SERVER.JS', '/package.json', '/README.md']) {
      const blockedRes = await req(port, 'GET', blockedPath);
      assert.strictEqual(blockedRes.status, 403, `Sensitive/source file ${blockedPath} must return 403`);
    }

    // Rate limit (9th request within 60s -> 429)
    let hit429 = false;
    for (let i = 0; i < 8; i++) {
      const rr = await req(port, 'POST', '/api/contact', JSON.stringify({ name: 'Rate', email: 'r@example.com', message: 'Check' }));
      if (rr.status === 429) {
        hit429 = true;
        break;
      }
    }
    assert.ok(hit429, 'Rate limiter should return 429 after exceeding 8 req/min');

    // 404 check
    const notFound = await req(port, 'GET', '/nonexistent-test-page');
    assert.strictEqual(notFound.status, 404);

    console.log('[PASS] Isolated server, security headers, CORS preflight, 413/429/400/201, suffix/open 206 ranges, and 403/404 checks passed');
  } finally {
    srv.kill();
    fs.rmSync(tempDataDir, { recursive: true, force: true });
  }
}

(async () => {
  checkJsSyntax();
  checkCssBrackets();
  checkHtmlAndAssets();
  await checkLiveServer();
  console.log('\nALL SMOKE TESTS PASSED');
})().catch((err) => {
  console.error('[FAIL]', err);
  process.exit(1);
});
