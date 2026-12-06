// Run with NODE_PATH pointing to a local playwright-core installation.
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { chromium } = require('playwright-core');

const base = 'http://127.0.0.1:4389/';
const server = spawn(process.execPath, ['node_modules/astro/bin/astro.mjs', 'preview', '--host', '127.0.0.1', '--port', '4389'], { cwd: require('node:path').resolve(__dirname, '..'), stdio: 'inherit' });

(async () => {
  for (let attempt = 0; ; attempt++) {
    if (await fetch(base).then((res) => res.ok).catch(() => false)) break;
    if (server.exitCode !== null) throw new Error(`A prévia encerrou com código ${server.exitCode}.`);
    if (attempt === 40) throw new Error('A prévia não iniciou.');
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  const browser = await chromium.launch({ channel: 'msedge' });
  try {
    for (const width of [1440, 390]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.goto(base);
      assert.equal(await page.locator('.reading-trail a').count(), 4);
      assert.equal(await page.locator('html').getAttribute('lang'), 'pt-BR');
      await page.getByRole('link', { name: 'Começar a ler' }).click();
      await page.getByRole('heading', { name: 'Mecânica Básica', exact: true }).waitFor();
      if (width < 500) {
        await page.locator('button[popovertarget="starlight__sidebar"]').click();
        await page.locator('#starlight__sidebar a[aria-current="page"]').waitFor();
        await page.keyboard.press('Escape');
      }
      await page.locator('site-search button[data-open-modal]').click();
      await page.locator('dialog input').fill('Vontade');
      await page.locator('dialog a[href*="/personagens/vontade/"]').first().click();
      await page.getByRole('heading', { name: 'Vontade', exact: true, level: 1 }).waitFor();
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.close();
      console.log(`Navegação e busca verificadas no Edge (${width}px).`);
    }
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; })
  .finally(() => server.kill());
