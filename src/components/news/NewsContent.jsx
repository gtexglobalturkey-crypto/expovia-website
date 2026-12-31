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
import { istanbulDay, partitionNews, filterNews, archivePage } from './newsArchive';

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
const ARCHIVE_COPY = {
  tr: {recent:'Son 7 gün',archive:'Haber arşivi',hint:'Yedi günlük güncel içeriklerin dışında kalan tüm yayınlarımızı burada bulabilirsiniz.',year:'Yıl',month:'Ay',fair:'Fuar',allYears:'Tüm yıllar',allMonths:'Tüm aylar',allFairs:'Tüm fuarlar',empty:'Bu seçimle eşleşen içerik bulunmuyor.',emptyArchive:'Henüz arşivlenmiş içerik yok. Yedi günden eski yayınlar burada otomatik olarak listelenecek.',previous:'Önceki',next:'Sonraki',page:'Sayfa',results:'içerik',reset:'Filtreleri temizle'},
  en: {recent:'Last 7 days',archive:'News archive',hint:'Browse all publications older than the current seven-day window.',year:'Year',month:'Month',fair:'Exhibition',allYears:'All years',allMonths:'All months',allFairs:'All exhibitions',empty:'No content matches these filters.',emptyArchive:'No archived content yet. Publications older than seven days will appear here automatically.',previous:'Previous',next:'Next',page:'Page',results:'articles',reset:'Clear filters'},
};

function useIstanbulDay() {
  const [today,setToday] = useState(istanbulDay);
  useEffect(() => {
    const refresh = () => setToday(istanbulDay());
    const timer = window.setInterval(refresh, 30_000);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, []);
  return today;
}

export function NewsIndex({lang}){
  usePageLanguage(lang);useNewsAlternates(null,lang);
  const t=COPY[lang], a=ARCHIVE_COPY[lang], today=useIstanbulDay();
  const [mode,setMode]=useState('recent'), [category,setCategory]=useState('all');
  const [year,setYear]=useState(''), [month,setMonth]=useState(''), [fair,setFair]=useState('');
  const [requestedPage,setRequestedPage]=useState(1);
  const {recent,archive}=partitionNews(newsArticles,today);
  const isArchive=mode==='archive';
  const filters={category,year:isArchive?year:'',month:isArchive?month:'',fair:isArchive?fair:''};
  const articles=filterNews(isArchive?archive:recent,filters);
  const {total,page,items}=archivePage(articles,requestedPage);
  const years=[...new Set(archive.map(item=>item.date.slice(0,4)))];
  const fairs=[...new Map(archive.map(item=>[item.fair.slug,item.fair.name]))];
  const chooseMode=next=>{setMode(next);setRequestedPage(1);};
  const clear=()=>{setCategory('all');setYear('');setMonth('');setFair('');setRequestedPage(1);};
  return <><SEO title={`${t.section} | VIAFA`} description={t.description} image={`/news-assets/${newsArticles[0].id}-${lang}.png`} canonical={NEWS_PATHS[lang]}/><Header/><main className="news-page">
    <section className="news-hero"><div className="container news-hero__inner"><div><p className="news-kicker">{t.eyebrow}</p><h1>{t.section}</h1><p className="news-hero__lead">{t.intro}</p><p>{t.description}</p></div><div className="news-hero__marks"><div><BarChart3/><span>{t.analysis}</span></div><div><Newspaper/><span>{t.news}</span></div></div></div></section>
    <section className="container news-archive">
      <div className="news-list-switch" role="group" aria-label={t.section}>
        <button type="button" aria-pressed={!isArchive} onClick={()=>chooseMode('recent')}>{a.recent} <span>{recent.length}</span></button>
        <button type="button" aria-pressed={isArchive} onClick={()=>chooseMode('archive')}>{a.archive} <span>{archive.length}</span></button>
      </div>
      {isArchive && <p className="news-archive-hint">{a.hint}</p>}
      <div className="news-archive__top"><h2>{isArchive?a.archive:a.recent}</h2><div className="news-filters" aria-label={t.section}>{['all','analysis','news'].map(key=><button key={key} type="button" aria-pressed={category===key} onClick={()=>{setCategory(key);setRequestedPage(1);}}>{t[key]}</button>)}</div></div>
      {isArchive && <div className="news-archive-controls">
        <label>{a.year}<select aria-label={a.year} value={year} onChange={e=>{setYear(e.target.value);setRequestedPage(1);}}><option value="">{a.allYears}</option>{years.map(item=><option key={item}>{item}</option>)}</select></label>
        <label>{a.month}<select aria-label={a.month} value={month} onChange={e=>{setMonth(e.target.value);setRequestedPage(1);}}><option value="">{a.allMonths}</option>{Array.from({length:12},(_,i)=><option key={i} value={String(i+1).padStart(2,'0')}>{new Intl.DateTimeFormat(lang==='tr'?'tr-TR':'en-GB',{month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2026,i,1)))}</option>)}</select></label>
        <label>{a.fair}<select aria-label={a.fair} value={fair} onChange={e=>{setFair(e.target.value);setRequestedPage(1);}}><option value="">{a.allFairs}</option>{fairs.map(([slug,name])=><option key={slug} value={slug}>{name}</option>)}</select></label>
        <button className="news-outline" type="button" onClick={clear}>{a.reset}</button>
      </div>}
      <p className="news-result-count" role="status">{articles.length} {a.results}</p>
      {articles.length ? <Grid articles={isArchive?items:articles} lang={lang}/> : <p className="news-empty">{isArchive&&!archive.length?a.emptyArchive:a.empty}</p>}
      {isArchive && total>1 && <div className="news-pagination">
        <button type="button" className="news-outline" disabled={page===1} onClick={()=>setRequestedPage(page-1)}>{a.previous}</button>
        <span aria-live="polite">{a.page} {page} / {total}</span>
        <button type="button" className="news-outline" disabled={page===total} onClick={()=>setRequestedPage(page+1)}>{a.next}</button>
      </div>}
    </section>
  </main><Footer/></>;
}
export function NewsArticle({lang}){
  const {slug}=useParams();const article=newsArticles.find(a=>a.slug[lang]===slug);const t=COPY[lang];usePageLanguage(lang);useNewsAlternates(article,lang);
  if(!article)return <NotFound/>;
  const a=article[lang];
  return <><SEO title={`${a.title} | VIAFA`} description={a.summary} image={`/news-assets/${article.id}-${lang}.png`} canonical={articlePath(article,lang)} type="article"/><Header/><main className="news-page"><div className="container news-detail"><Link className="news-back" to={NEWS_PATHS[lang]}>← {t.back}</Link><article className="news-detail__article"><header className="news-detail__header"><div className="news-card__meta"><span className="news-tag">{t[article.category]}</span><span>{article.country[lang]}</span><span>{t.topics[article.sector]}</span><time dateTime={article.date}>{formatDate(article.date,lang)}</time></div><h1>{a.title}</h1><p>{a.summary}</p></header><MetricArt article={article} lang={lang}/><section className="news-stats" aria-label={t.data}>{a.stats.map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</section><div className="news-detail__text">{a.sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}<section className="news-source"><h2>{t.source}</h2><ul>{a.sources.map(source=><li key={source}>{source}</li>)}</ul></section></div><aside className="news-fair"><div><p className="news-kicker">{t.fair}</p><h2>{article.fair.name}</h2><p>{article.fair.date[lang]}</p></div><div className="news-fair__actions"><Link className="news-outline" to={`/exhibition-detail/${article.fair.slug}`}>{t.details}<ArrowRight size={17}/></Link><Link className="news-primary" to={`/contact?fair=${encodeURIComponent(article.fair.name)}`}>{t.inquiry}<ArrowRight size={17}/></Link></div></aside></article><section className="news-related"><h2>{t.related}</h2><Grid articles={newsArticles.filter(x=>x.id!==article.id).slice(0,3)} lang={lang}/></section></div></main><Footer/></>;
}
