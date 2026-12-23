import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT = path.resolve('..');
const OUT_DIR = path.resolve('public/screens');
fs.mkdirSync(OUT_DIR, { recursive: true });

const PORT = 4173;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const server = spawn('node', ['server.js'], {
  cwd: ROOT,
  env: { ...process.env, PORT: String(PORT) },
  stdio: 'ignore',
});

async function waitForServer(url, retries = 30) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(`${url}/api/health`);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise(r => setTimeout(r, 250));
  }
  throw new Error('Server did not start in time');
}

try {
  await waitForServer(BASE_URL);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });

  await page.goto(`${BASE_URL}/index.html`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(OUT_DIR, '01-home.png') });

  await page.locator('#division-01').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT_DIR, '02-divisions.png') });

  await page.goto(`${BASE_URL}/portfolio.html`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(OUT_DIR, '03-portfolio.png') });

  await page.locator('.st-dropdown summary').click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT_DIR, '04-drawer.png') });

  await page.goto(`${BASE_URL}/contact.html`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(OUT_DIR, '05-contact.png') });

  await browser.close();
  console.log('Captured 5 walkthrough screenshots in', OUT_DIR);
} finally {
  server.kill('SIGTERM');
}
