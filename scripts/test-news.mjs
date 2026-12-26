import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { existsSync, statSync,readFileSync,mkdirSync } from 'node:fs';
import { resolve, extname,join } from 'node:path';
import { newsArticles, NEWS_PATHS, articlePath } from '../src/data/news.js';
const origin='https://viafa-news-local.test',root=resolve('dist');
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
const context=await browser.newContext({viewport:{width:1440,height:900}});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));let tagLoads=0;
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon'};
await page.route(`${origin}/**`,route=>{const pathname=new URL(route.request().url()).pathname;const candidate=resolve(root,`.${pathname}`);const nested=join(candidate,'index.html');const path=candidate.startsWith(root+'/')&&existsSync(candidate)&&statSync(candidate).isFile()?candidate:existsSync(nested)?nested:join(root,'index.html');return route.fulfill({path,contentType:mime[extname(path)]||'application/octet-stream'});});
await page.route('https://www.googletagmanager.com/**',route=>{tagLoads++;return route.fulfill({contentType:'application/javascript',body:'// test stub'});});
await page.route('https://fonts.googleapis.com/**',route=>route.abort());
await page.route('https://www.youtube-nocookie.com/**',route=>route.abort());
await page.addInitScript(()=>{if(!localStorage.getItem('expovia-language'))localStorage.setItem('expovia-language','tr');if(!localStorage.getItem('viafa-analytics-consent-v1'))localStorage.setItem('viafa-analytics-consent-v1',JSON.stringify({value:'denied',expires:Date.now()+86400000}));});
const screenshots=process.env.NEWS_SCREENSHOTS; if(screenshots)mkdirSync(screenshots,{recursive:true});
try{
  await page.goto(`${origin}/`);await page.getByRole('heading',{name:'Bilgi ve Haberler',exact:true}).waitFor();
  assert.equal(await page.locator('.premium-hero__news-link').count(),3);
  assert.equal(await page.locator('.premium-hero__news-cta').count(),3);
  assert.equal(await page.locator('.news-home').count(),0,'no duplicate homepage grid');
  for(const width of [1920,1440,1200,1024,768,390,320]){await page.setViewportSize({width,height:900});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),`no home overflow ${width}`);const box=await page.locator('.premium-hero__news').boundingBox();assert(box.x>=0&&box.x+box.width<=width+1,`hero news panel fits ${width}`);}
  await page.setViewportSize({width:1440,height:900});if(screenshots)await page.screenshot({path:join(screenshots,'VIAFA_hero_haberler.png')});
  await page.locator('.premium-hero__news-link').first().click();await page.waitForURL(`**${articlePath(newsArticles[0],'tr')}`);
  await page.getByRole('heading',{name:newsArticles[0].tr.title,exact:true}).waitFor();assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),`https://expoviafair.com${articlePath(newsArticles[0],'tr')}`);
  assert.equal(await page.locator('link[rel="alternate"][hreflang="tr"]').count(),1);
  assert(await page.getByRole('link',{name:'Fuarı incele',exact:true}).isVisible());
  if(screenshots)await page.screenshot({path:join(screenshots,'VIAFA_haber_detay.png'),fullPage:true});
  await page.getByRole('button',{name:'EN',exact:true}).first().click();await page.waitForURL(`**${articlePath(newsArticles[0],'en')}`);await page.getByRole('heading',{name:newsArticles[0].en.title,exact:true}).waitFor();
  await page.getByRole('button',{name:'TR',exact:true}).first().click();await page.waitForURL(`**${articlePath(newsArticles[0],'tr')}`);
  await page.getByRole('link',{name:/Tüm haber ve analizler/}).click();await page.waitForURL(`**${NEWS_PATHS.tr}`);await page.waitForFunction(count=>document.querySelectorAll(".news-card").length===count,newsArticles.length);
  if(screenshots)await page.screenshot({path:join(screenshots,'VIAFA_bilgi_ve_haberler.png'),fullPage:true});
  await page.getByRole('button',{name:'Sektör Haberleri',exact:true}).click();await page.waitForFunction(count=>document.querySelectorAll(".news-card").length===count,newsArticles.filter(a=>a.category==='news').length);
  await page.getByRole('button',{name:'Pazar Analizleri',exact:true}).click();await page.waitForFunction(count=>document.querySelectorAll(".news-card").length===count,newsArticles.filter(a=>a.category==='analysis').length);
  await page.getByRole('button',{name:'Tümü',exact:true}).click();await page.waitForFunction(count=>document.querySelectorAll(".news-card").length===count,newsArticles.length);
  await page.setViewportSize({width:390,height:844});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));if(screenshots)await page.screenshot({path:join(screenshots,'VIAFA_haberler_mobil.png'),fullPage:true});
  await page.goto(`${origin}${articlePath(newsArticles[1],'tr')}`);assert(await page.getByRole('heading',{name:newsArticles[1].tr.title,exact:true}).isVisible());assert.equal(tagLoads,0,'no analytics after rejection');
  await page.getByRole('button',{name:'Çerez Tercihleri',exact:true}).click();await page.getByRole('button',{name:'Analize izin ver',exact:true}).click();await page.waitForFunction(()=>!!document.querySelector('script[src*="googletagmanager.com/gtag/js"]'));assert.equal(tagLoads,1,'new routes measured after consent');
  const events=await page.evaluate(()=>window.dataLayer.map(x=>Array.from(x)));assert(events.some(x=>x[0]==='event'&&x[1]==='page_view'&&x[2].page_location.includes('/bilgi-ve-haberler/')));
  const map=readFileSync('dist/sitemap.xml','utf8');for(const lang of ['tr','en']){for(const article of newsArticles){const path=articlePath(article,lang);const source=readFileSync(join(root,path,'index.html'),'utf8');assert(map.includes(`https://expoviafair.com${path}`));assert(source.includes('application/ld+json'));assert(source.includes('og:image'));assert(source.includes('data-viafa-news'));assert(source.includes( article[lang].title.replaceAll('&','&amp;') ));}}
  assert.deepEqual(errors,[]);console.log('PASS: 7 viewport widths, three hero CTAs, no duplicate grid, all articles, category filters, TR/EN route switching, canonical/hreflang, consent, prerendered article metadata and sitemap.');
}finally{await browser.close();}
