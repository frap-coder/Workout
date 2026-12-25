'use strict';
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
(async()=>{
 const root=path.resolve('dist'),server=http.createServer((req,res)=>{const file=path.join(root,new URL(req.url,'http://local').pathname.replace(/^\//,'')||'index.html');fs.readFile(file,(error,data)=>{res.writeHead(error?404:200,{'Content-Type':file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html'});res.end(error?'Not found':data);});});
 await new Promise(resolve=>server.listen(4192,'127.0.0.1',resolve));
 const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_EXECUTABLE_PATH||undefined,headless:true,args:['--no-sandbox']});
 try{
 for(const [lang,heading,offline,bodyweight]of [['en','Backups & recovery','Offline copy ready','Bodyweight'],['nl','Back-ups en herstel','Offlineversie gereed','Lichaamsgewicht'],['es','Copias de seguridad y recuperación','Versión sin conexión lista','Peso corporal']]){
  const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage();await page.goto('http://127.0.0.1:4192');await page.locator('[data-action=choose-language]').first().waitFor();
  assert.equal(await page.locator('[data-action=choose-language]').count(),3);
  await page.evaluate(async lang=>{await chooseLanguage(lang);profile().onboardingComplete=true;profile().lastExportAt=Date.UTC(2026,10,2);tab='Settings';render();offlineStatus='Offline copy ready';paintRuntimeStatus();},lang);
  await page.waitForFunction(heading=>document.body.textContent.includes(heading),heading);
  for(let n=0;n<3;n++)await page.evaluate(()=>{paintRuntimeStatus();translateDOM();});
  await page.locator('#launch').waitFor({state:'detached'});const text=await page.locator('body').innerText();assert(text.includes(heading));assert(!text.includes('Rug-ups'));assert(text.includes(offline));if(lang!=='en')assert(!/Last export:|Offline copy ready/.test(text));
  assert.deepEqual(await page.locator('#app-language option').evaluateAll(nodes=>nodes.map(n=>n.value)),['en','nl','es']);
  for(const width of [320,390,1280]){await page.setViewportSize({width,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);}
  await page.evaluate(()=>{openSetup();setupDraft.step=2;render();});
  const tile=page.locator('[data-setup=equipment][data-value=Bodyweight]');await tile.waitFor();assert.equal((await tile.locator('strong').innerText()).trim(),bodyweight);
  assert(!/always available|altijd beschikbaar|siempre disponible/i.test(await tile.innerText()));
  await context.close();console.log('PASS translated settings and equipment',lang);
 }
 }finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
})().catch(error=>{console.error(error);process.exit(1);});
