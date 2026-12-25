import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { existsSync,statSync } from 'node:fs';
import { resolve,extname,join } from 'node:path';
const origin='https://viafa-contact-local.test',root=resolve('dist');
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});const context=await browser.newContext({viewport:{width:1440,height:900}});const page=await context.newPage();let tagLoads=0,formStatus=200;
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon'};
await context.route(`${origin}/**`,route=>{const p=resolve(root,`.${new URL(route.request().url()).pathname}`),nested=join(p,'index.html');const file=p.startsWith(root+'/')&&existsSync(p)&&statSync(p).isFile()?p:existsSync(nested)?nested:join(root,'index.html');return route.fulfill({path:file,contentType:mime[extname(file)]||'application/octet-stream'});});
await context.route('https://www.googletagmanager.com/**',r=>{tagLoads++;return r.fulfill({contentType:'application/javascript',body:'// fixture only'});});
await context.route('https://formspree.io/**',r=>r.fulfill({status:formStatus,contentType:'application/json',body:'{}',headers:{'access-control-allow-origin':'*'}}));
await context.route('https://wa.me/**',r=>r.abort());await page.route('https://fonts.googleapis.com/**',r=>r.abort());
await page.addInitScript(()=>{localStorage.setItem('expovia-language','tr');document.addEventListener('click',e=>{const a=e.target instanceof Element?e.target.closest('a[href]'):null;if(a&&/^(mailto:|tel:|https:\/\/wa\.me\/)/.test(a.getAttribute('href')))e.preventDefault();});});
const events=async name=>(await page.evaluate(()=> (window.dataLayer||[]).map(x=>Array.from(x)))).filter(x=>x[0]==='event'&&x[1]===name);
const article='/bilgi-ve-haberler/endonezya-yag-yakit-filtresi-pazari';
try{
  await page.goto(origin+article);await page.getByRole('button',{name:'Analizi reddet',exact:true}).click();await page.locator('a.whatsapp-float').click();assert.equal(tagLoads,0);assert.equal((await events('contact_intent')).length,0);
  await page.getByRole('button',{name:'Çerez Tercihleri',exact:true}).click();await page.getByRole('button',{name:'Analize izin ver',exact:true}).click();await page.waitForFunction(()=>!!window.gtag);
  await page.locator('a.whatsapp-float').click();let hit=(await events('contact_intent')).at(-1)[2];assert.equal(hit.contact_method,'whatsapp');assert.equal(hit.fair_id,'inapa-2027');assert.equal(hit.content_id,'indonesia-filters');
  await page.getByRole('link',{name:'Katılım bilgisi al',exact:true}).click();await page.waitForURL('**/contact?fair=*');await page.locator('input[name="corporate_email"]').waitFor();hit=(await events('contact_intent')).at(-1)[2];assert.equal(hit.contact_method,'form');assert.equal(hit.content_id,'indonesia-filters');
  await page.locator('a[href^="mailto:"]').first().click();hit=(await events('contact_intent')).at(-1)[2];assert.equal(hit.contact_method,'email');assert.equal(hit.fair_id,'inapa-2027');
  await page.locator('a[href^="tel:"]').first().click();hit=(await events('contact_intent')).at(-1)[2];assert.equal(hit.contact_method,'phone');
  await page.locator('input[name="corporate_email"]').fill('private@example.invalid');await page.locator('textarea[name="message"]').fill('Private message fixture');formStatus=400;await page.getByRole('button',{name:'Mesaj Gönder',exact:true}).click();await page.getByText('Mesaj gönderilemedi. Lütfen tekrar deneyin.').waitFor();assert.equal((await events('generate_lead')).length,0);
  formStatus=200;await page.getByRole('button',{name:'Mesaj Gönder',exact:true}).click();await page.getByText('Mesajınız başarıyla gönderildi. En kısa sürede sizinle iletişime geçeceğiz.').waitFor();const leads=await events('generate_lead');assert.equal(leads.length,1);assert.equal(leads[0][2].fair_id,'inapa-2027');assert.equal(leads[0][2].content_id,'indonesia-filters');
  const serialized=JSON.stringify([...(await events('contact_intent')),...leads]);for(const forbidden of ['private@example.invalid','Private message fixture','905427895593','info@expoviafair.com','wa.me'])assert(!serialized.includes(forbidden));
  await page.goto(origin+'/exhibition-detail/contech-vietnam-2027');await page.waitForFunction(()=>!!window.gtag);await page.locator('a.whatsapp-float').click();hit=(await events('contact_intent')).at(-1)[2];assert.equal(hit.fair_id,'contech-vietnam-2027');assert.equal(hit.content_id,undefined);
  await page.getByRole('button',{name:'Çerez Tercihleri',exact:true}).click();await page.getByRole('button',{name:'Analizi reddet',exact:true}).click();const before=(await events('contact_intent')).length;await page.locator('a.whatsapp-float').click();assert.equal((await events('contact_intent')).length,before);assert.equal(await page.evaluate(()=>sessionStorage.getItem('viafa-sales-context-v1')),null);
  console.log('PASS: consent, WhatsApp/email/phone/form intentions, fair and article attribution, failed form excluded, actual success-only fixture, no PII, revoke and cross-fair isolation.');
}finally{await browser.close();}
