// Add indexable HTML and share previews for editorial routes after the Vite build.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { newsArticles, NEWS_PATHS, articlePath } from '../src/data/news.js';
const site='https://expoviafair.com';
const template=readFileSync('dist/index.html','utf8');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const translations={tr:{title:'Bilgi ve Haberler',desc:'Türk üreticileri için güncel sektör haberleri, doğrulanmış dış ticaret verileri ve uluslararası fuar fırsatları.',analysis:'Pazar Analizleri',news:'Sektör Haberleri',sources:'Veri kaynakları ve kapsam',related:'İlgili fuar',contact:'Katılım bilgisi al'},en:{title:'News & Insights',desc:'Sector news, verified trade data and international exhibition opportunities for Turkish manufacturers.',analysis:'Market Analysis',news:'Industry News',sources:'Sources and data scope',related:'Related exhibition',contact:'Request participation information'}};
const updateMeta=(html,key,value)=>html.replace(new RegExp(`<meta\\s+(name|property)="${key}"\\s+content="[^"]*"\\s*\\/?>`, 'g'),`<meta ${key.startsWith('og:')?'property':'name'}="${key}" content="${esc(value)}" />`);
const background={automotive:'#372436',machinery:'#38302f',security:'#282438',rail:'#2b3242'};
const outputs=[];mkdirSync('dist/news-assets',{recursive:true});
const logo=readFileSync('src/assets/images/VIAFA-seffaf-temiz.webp').toString('base64');
for(const lang of ['tr','en']){
  const t=translations[lang];
  for(const article of newsArticles){
    const heading=article[lang].title;
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="${background[article.image]}"/><circle cx="1100" cy="515" r="330" fill="none" stroke="#ffffff" stroke-opacity=".1" stroke-width="4"/><circle cx="1100" cy="515" r="272" fill="none" stroke="#ffffff" stroke-opacity=".08" stroke-width="4"/><rect x="0" y="0" width="1200" height="98" fill="#faf8f7"/><image xlink:href="data:image/webp;base64,${logo}" x="42" y="19" width="220" height="60" preserveAspectRatio="xMidYMid meet"/><text x="1150" y="61" text-anchor="end" font-family="Arial,sans-serif" font-size="27" fill="#7a1f2b" font-weight="bold">${esc(t.title.toUpperCase())}</text><rect x="50" y="155" width="13" height="330" fill="#d38f9e"/><text x="92" y="201" font-family="Arial,sans-serif" font-size="31" fill="#f5c0cd" font-weight="bold">${esc(t[article.category])} · ${esc(article.country[lang])}</text><text x="92" y="356" font-family="Arial,sans-serif" font-size="112" font-weight="bold" fill="white">${esc(article.metric[lang])}</text><text x="96" y="431" font-family="Arial,sans-serif" font-size="32" fill="#efe4e8">${esc(article.metricLabel[lang])}</text><text x="96" y="550" font-family="Arial,sans-serif" font-size="27" fill="white">${esc(article.fair.name)} · expoviafair.com</text></svg>`;
    await sharp(Buffer.from(svg)).png().toFile(`dist/news-assets/${article.id}-${lang}.png`);
    outputs.push({lang,article,path:articlePath(article,lang),title:heading,desc:article[lang].summary});
  }
  outputs.push({lang,article:null,path:NEWS_PATHS[lang],title:t.title,desc:t.desc});
}
for(const {lang,article,path,title,desc} of outputs){
  const t=translations[lang],url=`${site}${path}`;
  const alternates=Object.keys(NEWS_PATHS).map(l=>`<link rel="alternate" hreflang="${l}" data-viafa-news="true" href="${site}${article?articlePath(article,l):NEWS_PATHS[l]}" />`).join('\n');
  const xDefault=`<link rel="alternate" hreflang="x-default" data-viafa-news="true" href="${site}${article?articlePath(article,'en'):NEWS_PATHS.en}" />`;
  let html=template.replace(/<html lang="[^"]+">/,`<html lang="${lang}">`).replace(/<title>[^<]*<\/title>/,`<title>${esc(title)} | VIAFA</title>`).replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/g,`<link rel="canonical" href="${url}" />`);
  for(const [k,v] of Object.entries({'description':desc,'og:title':`${title} | VIAFA`,'og:description':desc,'og:url':url,'og:type':article?'article':'website','twitter:title':`${title} | VIAFA`,'twitter:description':desc}))html=updateMeta(html,k,v);
  const image=article?`${site}/news-assets/${article.id}-${lang}.png`:`${site}/news-assets/${newsArticles[0].id}-${lang}.png`;
  let extra=`${alternates}\n${xDefault}\n<meta property="og:image" content="${image}" />\n<meta name="twitter:image" content="${image}" />\n<meta property="og:locale" content="${lang==='tr'?'tr_TR':'en_GB'}" />`;
  let body=`<main class="container news-page"><nav><a href="/">VIAFA</a> · <a href="${NEWS_PATHS[lang]}">${esc(t.title)}</a></nav><h1>${esc(title)}</h1><p>${esc(desc)}</p>`;
  if(article){const a=article[lang];const ld={'@context':'https://schema.org','@type':article.category==='news'?'NewsArticle':'Article',headline:title,description:desc,datePublished:article.date,dateModified:article.date,inLanguage:lang,image,mainEntityOfPage:url,author:{'@type':'Organization',name:'VIAFA',url:site},publisher:{'@type':'Organization',name:'VIAFA',url:site}};extra+=`\n<script type="application/ld+json" data-viafa-news="true">${JSON.stringify(ld).replaceAll('<','\\u003c')}</script>`;body+=`<time datetime="${article.date}">${article.date}</time><ul>${a.stats.map(([value,label])=>`<li><strong>${esc(value)}</strong> ${esc(label)}</li>`).join('')}</ul>${a.sections.map(([h,p])=>`<section><h2>${esc(h)}</h2><p>${esc(p)}</p></section>`).join('')}<h2>${esc(t.sources)}</h2><ul>${a.sources.map(s=>`<li>${esc(s)}</li>`).join('')}</ul><h2>${esc(t.related)}</h2><a href="/exhibition-detail/${article.fair.slug}">${esc(article.fair.name)}</a> · <a href="/contact?fair=${encodeURIComponent(article.fair.name)}">${esc(t.contact)}</a>`;}
  else body+=newsArticles.map(a=>`<article><h2><a href="${articlePath(a,lang)}">${esc(a[lang].title)}</a></h2><p>${esc(a[lang].summary)}</p></article>`).join('');
  html=html.replace('</head>',`${extra}\n</head>`).replace('<div id="root"></div>',`<div id="root">${body}</main></div>`);
  const folder=join('dist',path);mkdirSync(folder,{recursive:true});writeFileSync(join(folder,'index.html'),html);
}
const sitemap=readFileSync('public/sitemap.xml','utf8');const entries=outputs.map(o=>`  <url><loc>${site}${o.path}</loc>${o.article?`<lastmod>${o.article.date}</lastmod>`:''}<changefreq>weekly</changefreq></url>`).join('\n');
writeFileSync('dist/sitemap.xml',sitemap.replace('</urlset>',`${entries}\n</urlset>`));
console.log(`Prerendered ${outputs.length} localized editorial pages and sitemap entries.`);
