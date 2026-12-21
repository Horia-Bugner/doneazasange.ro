// Write the rendered Romanian content into each Romanian page, so the text is in the HTML before any script runs.
// Order before publishing: generate-ro.cjs, generate-en.cjs, generate-hu.cjs, generate-seo.cjs.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const root=__dirname;
function files(dir=''){return fs.readdirSync(path.join(root,dir),{withFileTypes:true}).flatMap(e=>{const rel=path.posix.join(dir,e.name);return e.isDirectory()?['hu','en','assets','wp-content','node_modules','i18n'].includes(e.name)||e.name.startsWith('.')?[]:files(rel):e.name==='index.html'?[rel]:[]})}
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json'};
const server=http.createServer((req,res)=>{let file=path.join(root,decodeURIComponent(req.url.split('?')[0]));if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){res.writeHead(404);return res.end()}res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');res.end(fs.readFileSync(file))});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({channel:'msedge',headless:true});try{const page=await browser.newPage(),errors=[],pages=files();page.on('pageerror',e=>errors.push(e.message));await page.route('https://**/*',r=>r.abort());
 await page.route('**/contact/send.php*',()=>{}); // leave the contact form in its loading state
 for(const file of pages){
  await page.goto(origin+'/'+file.replace(/index\.html$/,''),{waitUntil:'domcontentloaded'});await page.waitForSelector('main h1,main h2',{state:'attached'});
  const data=await page.evaluate(()=>{const main=document.querySelector('main');
   // The home hero photo changes daily; keep it blank until app.js picks today's photo.
   main.querySelectorAll('.hero').forEach(hero=>{hero.removeAttribute('style');hero.style.setProperty('--hero-image','none')});
   return {main:main.innerHTML,ctaHidden:document.querySelector('#footer-cta').hidden}});
  const target=path.join(root,file);let html=fs.readFileSync(target,'utf8');
  html=html.replace(/(<main[^>]*>)[\s\S]*?(<\/main>)/,(_,open,close)=>open+data.main+close).replace(/<section class="footer-cta" id="footer-cta"(?: hidden(?:="")?)?>/,`<section class="footer-cta" id="footer-cta"${data.ctaHidden?' hidden':''}>`);
  fs.writeFileSync(target,html);
 }
 if(errors.length)throw Error(errors.join('\n'));console.log('Generated '+pages.length+' Romanian pages');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
