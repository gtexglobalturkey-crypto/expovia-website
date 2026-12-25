import { useEffect, useContext, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, BarChart3, Newspaper, CarFront, Construction, ShieldCheck, TrainFront } from 'lucide-react';
import { LanguageContext } from '../../context/LanguageContext';
import { useTranslation } from '../../hooks/useTranslation';
import { newsArticles, NEWS_PATHS, articlePath } from '../../data/news';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import SEO from '../seo/SEO';
import NotFound from '../../pages/NotFound';
import './NewsContent.css';

const COPY = {
  tr:{section:'Bilgi ve Haberler',eyebrow:'VIAFA · İhracat Perspektifi',intro:'Hedef pazarların nabzını tutun.',description:'Türk üreticileri için güncel sektör haberleri, doğrulanmış dış ticaret verileri ve uluslararası fuar fırsatları.',all:'Tümü',analysis:'Pazar Analizleri',news:'Sektör Haberleri',read:'Haberi oku',market:'Analizi oku',latest:'Son içerikler',viewAll:'Tüm Bilgi ve Haberler',back:'Tüm haber ve analizler',source:'Veri kaynakları ve kapsam',fair:'İlgili fuar',details:'Fuarı incele',inquiry:'Katılım bilgisi al',related:'Diğer içerikler',date:'Yayın tarihi',data:'Öne çıkan göstergeler',topics:{automotive:'Otomotiv',machinery:'İş ve İnşaat Makineleri',security:'Güvenlik',rail:'Demiryolu'}},
  en:{section:'News & Insights',eyebrow:'VIAFA · Export Perspective',intro:'Keep pace with your target markets.',description:'Sector news, verified trade data and international exhibition opportunities for Turkish manufacturers.',all:'All',analysis:'Market Analysis',news:'Industry News',read:'Read the news',market:'Read the analysis',latest:'Latest insights',viewAll:'All News & Insights',back:'All news and insights',source:'Sources and data scope',fair:'Related exhibition',details:'Explore the exhibition',inquiry:'Request participation information',related:'More insights',date:'Published',data:'Key indicators',topics:{automotive:'Automotive',machinery:'Construction Machinery',security:'Security',rail:'Railway'}},
};
const ICONS = {automotive:CarFront,machinery:Construction,security:ShieldCheck,rail:TrainFront};
const formatDate=(date,lang)=>new Intl.DateTimeFormat(lang==='tr'?'tr-TR':'en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z'));

function usePageLanguage(lang){
  const {language,changeLanguage}=useContext(LanguageContext);
  useEffect(()=>{if(language!==lang)changeLanguage(lang);},[lang,language,changeLanguage]);
}
function useNewsAlternates(article,lang){
  useEffect(()=>{
    document.head.querySelectorAll("[data-viafa-news]").forEach(tag=>tag.remove());
    const paths=article?{tr:articlePath(article,'tr'),en:articlePath(article,'en')}:NEWS_PATHS;
    const tags=[];
    for(const language of ['tr','en']){
      const tag=document.createElement('link');tag.rel='alternate';tag.hreflang=language;tag.href=`https://expoviafair.com${paths[language]}`;tag.dataset.viafaNews='true';document.head.appendChild(tag);tags.push(tag);
    }
    const x=document.createElement('link');x.rel='alternate';x.hreflang='x-default';x.dataset.viafaNews='true';x.href=`https://expoviafair.com${paths.en}`;document.head.appendChild(x);tags.push(x);
    const meta=document.head.querySelector('meta[property="og:locale"]');if(meta)meta.content=lang==='tr'?'tr_TR':'en_GB';
    if(article){const json=document.createElement('script');json.type='application/ld+json';json.dataset.viafaNews='true';json.textContent=JSON.stringify({'@context':'https://schema.org','@type':article.category==='news'?'NewsArticle':'Article',headline:article[lang].title,description:article[lang].summary,datePublished:article.date,dateModified:article.date,inLanguage:lang,image:`https://expoviafair.com/news-assets/${article.id}-${lang}.png`,mainEntityOfPage:`https://expoviafair.com${paths[lang]}`,author:{'@type':'Organization',name:'VIAFA',url:'https://expoviafair.com'},publisher:{'@type':'Organization',name:'VIAFA',url:'https://expoviafair.com'}});document.head.appendChild(json);tags.push(json);}
    return()=>tags.forEach(tag=>tag.remove());
  },[article,lang]);
}

function MetricArt({article,lang}){
  const Icon=ICONS[article.image]||BarChart3;
  return <div className={`news-art news-art--${article.image}`} aria-hidden="true">
    <div className="news-art__top"><span>VIAFA / INSIGHTS</span><Icon size={45} strokeWidth={1.25}/></div>
    <div className="news-art__number">{article.metric[lang]}</div>
    <div className="news-art__label">{article.metricLabel[lang]}</div>
  </div>;
}
function NewsCard({article,lang}){
  const t=COPY[lang];return <article className="news-card"><Link to={articlePath(article,lang)} className="news-card__link">
    <MetricArt article={article} lang={lang}/><div className="news-card__body">
      <div className="news-card__meta"><span className="news-tag">{t[article.category]}</span><span>{article.country[lang]}</span><time dateTime={article.date}>{formatDate(article.date,lang)}</time></div>
      <h3>{article[lang].title}</h3><p>{article[lang].summary}</p>
      <span className="news-card__more">{article.category==='news'?t.read:t.market}<ArrowUpRight size={17}/></span>
    </div></Link></article>;
}
function Grid({articles,lang}){return <div className="news-grid">{articles.map(article=><NewsCard key={article.id} article={article} lang={lang}/>)}</div>}
export function NewsPreview(){
  const {language}=useTranslation();const lang=language==='tr'?'tr':'en',t=COPY[lang];
  return <section className="news-home section-spacing"><div className="container"><div className="news-home__heading"><div><p className="news-kicker">{t.eyebrow}</p><h2>{t.section}</h2><p>{t.description}</p></div><Link className="news-outline" to={NEWS_PATHS[lang]}>{t.viewAll}<ArrowRight size={18}/></Link></div><Grid articles={newsArticles.slice(0,3)} lang={lang}/></div></section>;
}
export function NewsIndex({lang}){
  usePageLanguage(lang);useNewsAlternates(null,lang);const t=COPY[lang];const [filter,setFilter]=useState('all');
  const articles=filter==='all'?newsArticles:newsArticles.filter(a=>a.category===filter);
  return <><SEO title={`${t.section} | VIAFA`} description={t.description} image={`/news-assets/${newsArticles[0].id}-${lang}.png`} canonical={NEWS_PATHS[lang]}/><Header/><main className="news-page"><section className="news-hero"><div className="container news-hero__inner"><div><p className="news-kicker">{t.eyebrow}</p><h1>{t.section}</h1><p className="news-hero__lead">{t.intro}</p><p>{t.description}</p></div><div className="news-hero__marks"><div><BarChart3/><span>{t.analysis}</span></div><div><Newspaper/><span>{t.news}</span></div></div></div></section><section className="container news-archive"><div className="news-archive__top"><h2>{t.latest}</h2><div className="news-filters" aria-label={t.section}>{['all','analysis','news'].map(key=><button key={key} type="button" aria-pressed={filter===key} onClick={()=>setFilter(key)}>{t[key]}</button>)}</div></div><Grid articles={articles} lang={lang}/></section></main><Footer/></>;
}
export function NewsArticle({lang}){
  const {slug}=useParams();const article=newsArticles.find(a=>a.slug[lang]===slug);const t=COPY[lang];usePageLanguage(lang);useNewsAlternates(article,lang);
  if(!article)return <NotFound/>;
  const a=article[lang];
  return <><SEO title={`${a.title} | VIAFA`} description={a.summary} image={`/news-assets/${article.id}-${lang}.png`} canonical={articlePath(article,lang)} type="article"/><Header/><main className="news-page"><div className="container news-detail"><Link className="news-back" to={NEWS_PATHS[lang]}>← {t.back}</Link><article className="news-detail__article"><header className="news-detail__header"><div className="news-card__meta"><span className="news-tag">{t[article.category]}</span><span>{article.country[lang]}</span><span>{t.topics[article.sector]}</span><time dateTime={article.date}>{formatDate(article.date,lang)}</time></div><h1>{a.title}</h1><p>{a.summary}</p></header><MetricArt article={article} lang={lang}/><section className="news-stats" aria-label={t.data}>{a.stats.map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</section><div className="news-detail__text">{a.sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}<section className="news-source"><h2>{t.source}</h2><ul>{a.sources.map(source=><li key={source}>{source}</li>)}</ul></section></div><aside className="news-fair"><div><p className="news-kicker">{t.fair}</p><h2>{article.fair.name}</h2><p>{article.fair.date[lang]}</p></div><div className="news-fair__actions"><Link className="news-outline" to={`/exhibition-detail/${article.fair.slug}`}>{t.details}<ArrowRight size={17}/></Link><Link className="news-primary" to={`/contact?fair=${encodeURIComponent(article.fair.name)}`}>{t.inquiry}<ArrowRight size={17}/></Link></div></aside></article><section className="news-related"><h2>{t.related}</h2><Grid articles={newsArticles.filter(x=>x.id!==article.id).slice(0,3)} lang={lang}/></section></div></main><Footer/></>;
}
