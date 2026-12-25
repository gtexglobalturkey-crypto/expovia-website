import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { existsSync, statSync } from 'node:fs';
import { resolve, extname } from 'node:path';

const origin = process.env.VIAFA_TEST_ORIGIN || 'https://viafa-local.test';
const browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}), args: ['--no-sandbox'] });
const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await context.newPage();
if (origin === 'https://viafa-local.test') {
  // Serve the production build in an isolated test origin without opening a port.
  const root = resolve('dist');
  const mime = {'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon'};
  await page.route(`${origin}/**`, route => {
    const pathname = new URL(route.request().url()).pathname;
    const candidate = resolve(root, `.${pathname}`);
    const path = candidate.startsWith(root + '/') && existsSync(candidate) && statSync(candidate).isFile() ? candidate : resolve(root, 'index.html');
    return route.fulfill({path, contentType: mime[extname(path)] || 'application/octet-stream'});
  });
}
let tagLoads = 0;
let formRequests = 0;
let formStatus = 200;
const failures = [];
page.on('pageerror', e => failures.push(String(e)));
await page.route('https://www.googletagmanager.com/**', route => { tagLoads++; return route.fulfill({contentType: 'application/javascript',body: '// test stub'}); });
await page.route('https://formspree.io/**', route => { formRequests++; return route.fulfill({status: formStatus,contentType:'application/json', body:'{}', headers:{'access-control-allow-origin':'*'}}); });
await page.route('https://www.youtube-nocookie.com/**', route => route.abort());
const commands = () => page.evaluate(() => (window.dataLayer || []).map(x => Array.from(x)));
const events = async (name) => (await commands()).filter(x => x[0] === 'event' && x[1] === name);
try {
  await page.goto(`${origin}/?utm_source=linkedin&utm_medium=social&utm_campaign=inapa_2027&email=private%40example.invalid`);
  await page.getByRole('button',{name:'Reject analytics',exact:true}).waitFor();
  assert.equal(tagLoads,0, 'no tag before consent');
  const box = await page.locator('.analytics-consent').boundingBox();
  assert(box.x >= 0 && box.x+box.width <= 390 && box.y>=0 && box.y+box.height <=844);
  await page.getByRole('button',{name:'Reject analytics',exact:true}).click();
  await page.reload();
  assert.equal(await page.locator('.analytics-consent').count(),0,'rejection persisted');
  assert.equal(tagLoads,0,'no tag after rejection');
  await page.getByRole('button',{name:'Cookie Preferences',exact:true}).click();
  await page.getByRole('button',{name:'Allow analytics',exact:true}).click();
  await page.waitForFunction(()=>!!document.querySelector('script[src*="googletagmanager.com/gtag/js"]'));
  assert.equal(tagLoads,1); assert.equal((await events('page_view')).length,1,'strict mode does not duplicate pageview');
  assert(!JSON.stringify(await commands()).includes('private%40example.invalid'),'no raw email URL query');
  assert((await events('page_view'))[0][2].page_location.includes('utm_source=linkedin'),'safe campaign attribution retained');
  const opts = (await commands()).find(x => x[0] === 'config')[2];
  assert.equal(opts.allow_google_signals,false); assert.equal(opts.allow_ad_personalization_signals,false);
  // Navigate within the SPA. The contact form submits only to the intercepted fixture.
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.locator('a[href="/contact"]:visible').first().click();
  await page.waitForURL('**/contact');
  await page.locator('input[name="corporate_email"]').fill('private@example.invalid');
  await page.locator('textarea[name="message"]').fill('TEST ONLY, intercepted');
  formStatus = 400;
  await page.getByRole('button',{name:'Send Message',exact:true}).click();
  await page.waitForFunction(()=>document.body.textContent.includes('could not be sent'));
  assert.equal((await events('generate_lead')).length,0,'no lead on failed form');
  formStatus = 200;
  await page.getByRole('button',{name:'Send Message',exact:true}).click();
  await page.waitForFunction(()=>document.body.textContent.includes('sent successfully'));
  assert.equal((await events('generate_lead')).length,1,'one lead only on success');
  assert.equal(formRequests,2); assert(!JSON.stringify(await commands()).includes('private@example.invalid'));
  await page.getByRole('button',{name:'Cookie Preferences',exact:true}).click();
  await page.getByRole('button',{name:'Reject analytics',exact:true}).click();
  assert(await page.evaluate(()=>window['ga-disable-G-8T1N5W7MBZ']===true));
  const count = (await events('page_view')).length;
  await page.getByRole('link',{name:'About',exact:true}).last().click();
  await page.waitForURL('**/about');
  assert.equal((await events('page_view')).length,count,'no events after revocation');
  await page.goto(`${origin}/analog-life/privacy`);
  assert.equal(await page.locator('.analytics-consent').count(),0,'app privacy route excluded');
  assert.equal(await page.locator('script[src*="googletagmanager.com/gtag/js"]').count(),0);
  await page.evaluate(()=>{localStorage.setItem('expovia-language','tr');localStorage.removeItem('viafa-analytics-consent-v1')});
  await page.goto(`${origin}/exhibition-detail/inapa-2027`);
  await page.getByRole('button',{name:'Analizi reddet',exact:true}).waitFor();
  assert.equal(await page.locator('script[src*="googletagmanager.com/gtag/js"]').count(),0);
  await page.getByRole('button',{name:'Analizi reddet',exact:true}).click();
  assert.deepEqual(failures,[]);
  console.log('PASS: opt-in, rejection, persistence, mobile layout, safe attribution, success-only lead, no PII, revocation, app exclusion, Turkish consent.');
} finally { await browser.close(); }
