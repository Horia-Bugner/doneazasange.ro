// Generate fully rendered English counterparts; then run generate-seo.cjs.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const root=__dirname,version='20270102-faq-calculator';
const dict=JSON.parse(fs.readFileSync(path.join(root,'i18n/en.json'),'utf8'));
fs.writeFileSync(path.join(root,'i18n/en.js'),'window.FDBS_EN='+JSON.stringify(dict)+';\n');
function files(dir=''){return fs.readdirSync(path.join(root,dir),{withFileTypes:true}).flatMap(e=>{const rel=path.posix.join(dir,e.name);return e.isDirectory()?['hu','en','assets','wp-content','node_modules','i18n'].includes(e.name)||e.name.startsWith('.')?[]:files(rel):e.name==='index.html'?[rel]:[]})}
const pages=files(),escape=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
for(const file of pages){
 let ro=fs.readFileSync(path.join(root,file),'utf8').replace(/((?:app|locale)\.js|styles\.css)\?v=[^"']+/g,'$1?v='+version);fs.writeFileSync(path.join(root,file),ro);
 let en=ro.replace('<html lang="ro"','<html lang="en"').replace(/<base href="[^"]*"\s*\/>/,'');
 const base='../'.repeat(file.split('/').length);
 en=en.replace('<head>','<head>\n<base href="'+base+'" />\n<script src="i18n/en.js?v='+version+'"></script>');
 en=en.replace(/window\.FDBS_ROOT_PREFIX='[^']*';/,"window.FDBS_ROOT_PREFIX='"+base+"';");
 en=en.replace(/(<link rel="canonical" href="https:\/\/doneazasange.ro)([^" ]*)/,'$1/en$2');
 en=en.replace(/\s*<script id="fdbs-structured-data"[^>]*>[\s\S]*?<\/script>/g,'').replace(/\s*<link[^>]*hreflang=[^>]*>/g,'');
 const dest=path.join(root,'en',file);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,en);
}
const server=http.createServer((req,res)=>{let file=path.join(root,decodeURIComponent(req.url.split('?')[0]));if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){res.writeHead(404);return res.end()}res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json'})[path.extname(file)]||'application/octet-stream');res.end(fs.readFileSync(file))});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({channel:'msedge',headless:true});try{const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.route('https://**/*',r=>r.abort());
 for(const file of pages){
  const dest=path.join(root,'en',file);await page.goto(origin+'/en/'+file,{waitUntil:'domcontentloaded'});await page.waitForSelector('main h1,main h2',{state:'attached'});
  const data=await page.evaluate(()=>{fdbsTranslateDOM(document.body);document.querySelectorAll('main .hero').forEach(hero=>{hero.removeAttribute('style');hero.style.setProperty('--hero-image','none')});fdbsUpdateLanguage();return {title:document.title,description:document.querySelector('main .page-hero p,main .hero p')?.textContent.trim()||document.querySelector('main h1,main h2').textContent,parts:Object.fromEntries(['main','.site-header','.site-footer','#footer-cta','.cookie-banner','.skip-link'].map(sel=>[sel,document.querySelector(sel)?.outerHTML]))}});
  if(file==='index.html')data.description='Complete information about blood donation';let html=fs.readFileSync(dest,'utf8');html=html.replace(/<title>[\s\S]*?<\/title>/,'<title>'+escape(data.title)+'</title>').replace(/(<meta name="description" content=")[^"]*("\s*\/>)/,(_,a,b)=>a+escape(data.description)+b);
  html=html.replace(/(<meta property="og:title" content=")[^"]*("\s*\/>)/,(_,a,b)=>a+escape(data.title)+b).replace(/(<meta property="og:description" content=")[^"]*("\s*\/>)/,(_,a,b)=>a+escape(data.description)+b);
  const replacements=[['main',/<main\b[\s\S]*?<\/main>/],['.site-header',/<header\b[\s\S]*?<\/header>/],['.site-footer',/<footer\b[\s\S]*?<\/footer>/],['#footer-cta',/<section\b[^>]*id="footer-cta"[\s\S]*?<\/section>/],['.cookie-banner',/<div class="cookie-banner"[^\n]*<\/div>/],['.skip-link',/<a class="skip-link"[\s\S]*?<\/a>/]];
  for(const [key,re] of replacements)if(data.parts[key])html=html.replace(re,()=>data.parts[key]);
  fs.writeFileSync(dest,html);
 }
 if(errors.length)throw Error(errors.join('\n'));console.log('Generated '+pages.length+' English pages');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
