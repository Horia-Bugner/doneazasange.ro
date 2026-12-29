// Regenerate before publishing: node generate-seo.cjs
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');

const root = __dirname, origin = 'https://doneazasange.ro';
const read = f => fs.readFileSync(path.join(root,f),'utf8').replace(/^\uFEFF/,'');
const write = (f,s) => { if(!fs.existsSync(path.join(root,f)) || read(f)!==s) fs.writeFileSync(path.join(root,f),s); };
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const plain = s => s.replace(/<button\b[^>]*>[\s\S]*?<\/button>/gi,'').replace(/<br\s*\/?\s*>/gi,' ').replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim();
const escapeXml = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const json = v => JSON.stringify(v).replace(/</g,'\\u003c');
const context = {window:{}};vm.createContext(context);vm.runInContext(read('data.js'),context);
const centres = context.window.FDBS_DATA.centres.filter(c=>c.active);
const app = read('app.js');
const verification = app.slice(app.indexOf('function addCityScheduleVerification('),app.indexOf('\ncityCentrePage=addCityScheduleVerification;'));
assert(verification.startsWith('function addCityScheduleVerification('));
function displayedMetadata(c) {
 const box={D:{centres:[c]},citySlug:slug,centreHoursLabel:x=>x.hours?`${['CTS Vrancea','CRTS Galați','CTS Brașov'].includes(x.name)?'':`${x.days}, `}${x.hours}`:x.days};
 box.cityCentrePageWithRedundantHeading=()=>`<div><dt>Program</dt><dd>${box.centreHoursLabel(c)}</dd></div>`;
 vm.createContext(box);vm.runInContext(verification,box);
 const html=box.addCityScheduleVerification(slug(c.city));
 const phones=[...html.matchAll(/href="tel:([^\"]+)"/g)].map(x=>x[1]);
 const date=html.match(/<time datetime="([^\"]+)"/);
 return {phones,scheduleDate:date?.[1]||null,scheduleDateLabel:date?plain(html.match(/<div class="schedule-verification">([\s\S]*?)<\/div>/)?.[1]||''):null};
}
const entries = centres.map(c=>{
 const meta=displayedMetadata(c),url=`${origin}/centre/${slug(c.city)}/`;
 return {id:slug(c.name),name:c.name,city:c.city,county:c.county,url,address:c.address,latitude:c.lat,longitude:c.lng,days:c.days,hours:c.hours||null,phoneNumbers:meta.phones,email:c.email||null,notes:c.notes.map(plain),scheduleDate:meta.scheduleDate,scheduleDateLabel:meta.scheduleDateLabel};
});
assert.equal(new Set(entries.map(c=>c.id)).size,entries.length);
const days=['Monday','Tuesday','Wednesday','Thursday','Friday'].map(d=>'https://schema.org/'+d);
function huPlace(value){const places=JSON.parse(read('i18n/hu-places.json'));for(const [ro,hu] of Object.entries(places).sort((a,b)=>b[0].length-a[0].length))value=value.replaceAll(ro,hu);return value}
function centreNode(c){
 const node={'@type':['MedicalOrganization','Place'],'@id':c.url+'#'+c.id,name:c.name,url:c.url,address:{'@type':'PostalAddress',streetAddress:c.address,addressLocality:c.city,addressRegion:c.county,addressCountry:'RO'},geo:{'@type':'GeoCoordinates',latitude:c.latitude,longitude:c.longitude}};
 if(c.phoneNumbers.length)node.telephone=c.phoneNumbers;
 if(c.email)node.email=c.email;
 const notesEn=c.url.includes('/en/')?centres.find(x=>x.name===c.name).notesEn.map(plain):[];
 const description=[c.hours?(c.name==='CTS Brașov'?c.hours:`${c.days}, ${c.hours}`):'Programul urmează să fie completat.',...c.notes,...notesEn,'Toate centrele din țară sunt închise în zilele de sărbătoare națională.'];
 const hu=c.url.includes('/hu/'),en=c.url.includes('/en/'),dictionary=hu||en?JSON.parse(read('i18n/'+(hu?'hu':'en')+'.json')):{};node.description=description.map(s=>dictionary[s]||s.replace(hu||en?/Luni–Vineri/g:/$^/g,hu?'Hétfő–péntek':'Monday–Friday')).join(' ');
 const times=c.hours?.match(/^(\d{2}:\d{2})[–-](\d{2}:\d{2})$/);
 if(times && c.days==='Luni–Vineri')node.openingHoursSpecification={'@type':'OpeningHoursSpecification',dayOfWeek:days,opens:times[1],closes:times[2]};
 const special=holidaySpecs(c);if(special.length)node.specialOpeningHoursSpecification=special;
 if(c.url.includes('/hu/')){node.name=huPlace(node.name);node.address.addressLocality=huPlace(node.address.addressLocality);node.address.addressRegion=JSON.parse(read('i18n/hu-counties.json'))[c.county]||huPlace(c.county);node.description=huPlace(node.description)}return node;
}
function pageFiles(dir='') {
 return fs.readdirSync(path.join(root,dir),{withFileTypes:true}).flatMap(e=>{
  const rel=path.posix.join(dir,e.name);
  if(e.isDirectory())return e.name.startsWith('.')||['assets','wp-content','node_modules'].includes(e.name)?[]:pageFiles(rel);
  return e.name==='index.html'?[rel]:[];
 });
}
const season=context.window.FDBS_DATA.holidaySeason;
const holidayHours=c=>c.notes.map(n=>plain(n).match(/^Program de sărbători: (.+?)\.?$/)?.[1]).find(Boolean)||'';
// Romanian heads carry the holiday hours while they are current; HU/EN heads come from their generators.
function holidayHead(file,html){
 const setTitle=t=>{html=html.replace(/<title>[\s\S]*?<\/title>/,()=>`<title>${escapeXml(t)}</title>`)},setDescription=d=>{html=html.replace(/(<meta name="description" content=")[^"]*(")/,(_,a,b)=>a+escapeXml(d)+b)};
 const city=file.match(/^centre\/([^/]+)\/index\.html$/)?.[1];
 if(city){const own=centres.filter(c=>slug(c.city)===city);if(!own.length)return html;const seo=context.window.FDBS_CITY_SEO(own);setTitle(seo.title);setDescription(seo.description)}
 if(file==='centre/index.html'){const open=centres.filter(context.window.FDBS_DATA.holidayChange);setDescription('Harta centrelor de transfuzie și a punctelor de colectă din România.'+(open.length?` Program de sărbători pentru Crăciun ${season.year} și Anul Nou ${season.year+1}: ${[...new Set(open.map(c=>c.city))].join(', ')}.`:''))}
 return html;
}
function holidaySpecs(c){const text=holidayHours(centres.find(x=>x.name===c.name));if(!text)return [];
 const y=season.year,spec=(date,opens='00:00',closes='00:00')=>({'@type':'OpeningHoursSpecification',validFrom:date,validThrough:date,opens,closes}),specs=[[`${y}-12-25`],[`${y}-12-26`],...['01','02','06','07'].map(d=>[`${y+1}-01-${d}`])];
 // „Program normal”, „deschis” și restricțiile fără orar nu schimbă orele obișnuite.
 for(const part of text.split('; ')){const open=part.match(/^(24 și )?31 decembrie: (\d{2}:\d{2})–(\d{2}:\d{2})$/),closed=part.match(/^(\d{1,2}) ianuarie: închis$/);
  if(open)specs.push(...(open[1]?[[`${y}-12-24`,open[2],open[3]]]:[]),[`${y}-12-31`,open[2],open[3]]);
  else if(closed)specs.push([`${y+1}-01-${closed[1].padStart(2,'0')}`]);
  else assert(/: (program normal|deschis|doar .+)$/.test(part),`Holiday hours not understood for ${c.name}: ${part}`)}
 return [...new Map(specs.map(s=>[s[0],s])).values()].sort((a,b)=>a[0].localeCompare(b[0])).map(s=>spec(...s))}
const files=pageFiles().sort();const pages=files.map(file=>{const html=holidayHead(file,read(file)),canonical=html.match(/<link rel="canonical" href="([^\"]+)"/);assert(canonical,`No canonical: ${file}`);const url=canonical[1];assert(url.startsWith(origin+'/'));return {file,html,url,title:plain(html.match(/<title>([\s\S]*?)<\/title>/)[1]),description:plain(html.match(/<meta name="description" content="([^\"]*)"/)?.[1]||'')};});
assert.equal(new Set(pages.map(p=>p.url)).size,pages.length);
const urls=new Set(pages.map(p=>p.url));entries.forEach(c=>assert(urls.has(c.url),`Missing route ${c.url}`));
const org={'@type':'Organization','@id':origin+'/#organization',name:'Fundația Donatorilor Benevoli de Sânge',alternateName:'FDBS',url:origin+'/',logo:origin+'/assets/logo-fdbs-oficial.jpg'};
const website={'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'FDBS — Donează sânge',inLanguage:['ro','hu','en'],publisher:{'@id':org['@id']}};
const stateFile='.seo-state.json',previous=fs.existsSync(path.join(root,stateFile))?JSON.parse(read(stateFile)):{};
const state={};const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Bucharest',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
for(const p of pages){
 const page={'@type':/^\/(?:hu\/|en\/)?centre\/$/.test(new URL(p.url).pathname)?'CollectionPage':'WebPage','@id':p.url+'#webpage',url:p.url,name:p.title,description:p.description,inLanguage:p.url.includes('/hu/')?'hu':p.url.includes('/en/')?'en':'ro',isPartOf:{'@id':website['@id']},publisher:{'@id':org['@id']}};
 const graph=[org,website,page];
 const isHu=p.url.includes('/hu/'),isEn=p.url.includes('/en/'),prefix=isHu?'/hu':isEn?'/en':'';const cityEntries=entries.filter(c=>c.url===p.url.replace(origin+prefix+'/',origin+'/')).map(c=>prefix?{...c,url:c.url.replace(origin+'/',origin+prefix+'/')}:c);
 if(cityEntries.length){
  const breadcrumbs={'@type':'BreadcrumbList','@id':p.url+'#breadcrumb',itemListElement:[{'@type':'ListItem',position:1,name:isHu?'Hol adhatok vért?':isEn?'Where can I donate?':'Unde pot dona?',item:origin+prefix+'/centre/'},{'@type':'ListItem',position:2,name:isHu?huPlace(cityEntries[0].city):cityEntries[0].city,item:p.url}]};
  page.breadcrumb={'@id':breadcrumbs['@id']};page.mainEntity=cityEntries.map(c=>({'@id':c.url+'#'+c.id}));graph.push(breadcrumbs,...cityEntries.map(centreNode));
 }
 if(p.url===origin+prefix+'/centre/'){
  const list={'@type':'ItemList','@id':p.url+'#directory',numberOfItems:entries.length,itemListElement:entries.map((c,i)=>({'@type':'ListItem',position:i+1,name:isHu?huPlace(c.name):c.name,url:prefix?c.url.replace(origin+'/',origin+prefix+'/'):c.url}))};graph.push(list);page.mainEntity={'@id':list['@id']};
 }
 let html=p.html.replace(/\s*<script id="fdbs-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/g,'').replace(/\s*<link rel="alternate" type="application\/json"[^>]*>/g,'');
 const block='\n  <script id="fdbs-structured-data" type="application/ld+json">'+json({'@context':'https://schema.org','@graph':graph})+'</script>\n  <link rel="alternate" type="application/json" title="Directorul centrelor de donare" href="https://doneazasange.ro/centre.json" />';
 const roUrl=p.url.replace(origin+'/hu/',origin+'/').replace(origin+'/en/',origin+'/');
 const alternatives=['ro','hu','en','x-default'].map(lang=>{const url=['ro','x-default'].includes(lang)?roUrl:roUrl.replace(origin+'/',origin+'/'+lang+'/');return urls.has(url)?'\n<link rel="alternate" hreflang="'+lang+'" href="'+url+'" />':''}).join('');
 html=html.replace(/\s*<link[^>]*hreflang=[^>]*>/g,'');
 html=html.replace('</head>',block+alternatives+'\n</head>');
 const digest=crypto.createHash('sha256').update(html).update(app).update(read('data.js')).update(read('faq-data.js')).update(read('styles.css')).update(fs.existsSync(path.join(root,'i18n/hu.json'))?read('i18n/hu.json'):'').update(fs.existsSync(path.join(root,'i18n/en.json'))?read('i18n/en.json'):'').update(read('locale.js')).digest('hex');
 state[p.url]={digest,lastmod:previous[p.url]?.digest===digest?previous[p.url].lastmod:today};
 write(p.file,html);
}
const directory={schemaVersion:1,language:'ro',source:origin+'/centre/',count:entries.length,notice:'Datele reproduc informațiile publicate pe site. Programele se pot modifica; centrele sunt închise în zilele de sărbătoare națională. Datele de verificare sunt cele afișate pentru fiecare centru, nu data generării fișierului.',centres:entries};
write('centre.json',JSON.stringify(directory,null,2)+'\n');
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>`  <url><loc>${escapeXml(p.url)}</loc><lastmod>${state[p.url].lastmod}</lastmod></url>`).join('\n')+'\n</urlset>\n');
write(stateFile,JSON.stringify(state,null,2)+'\n');
console.log(`Generated structured data for ${pages.length} pages, ${entries.length} centres and sitemap.`);
