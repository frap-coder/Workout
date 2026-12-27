const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
(async()=>{
 const root=path.join(__dirname,'../dist'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
 const server=http.createServer((req,res)=>{const file=path.join(root,new URL(req.url,'http://localhost').pathname.slice(1)||'index.html');fs.readFile(file,(error,data)=>{res.writeHead(error?404:200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(error?'Not found':data);});});
 await new Promise(resolve=>server.listen(4192,'127.0.0.1',resolve));let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_EXECUTABLE_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
  const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];page.setDefaultTimeout(15000);page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:4192');await page.waitForFunction(()=>typeof bootReady!=='undefined');await page.evaluate(async()=>{await bootReady;await chooseLanguage('nl');profile().onboardingComplete=true;profile().equipment=EQUIPMENT.slice();profile().session=null;profile().workoutOverrides=null;day=0;tab='Workout';render();});
  await page.locator('#launch').waitFor({state:'detached'});
  for(const type of ['Push','Pull','Lower','Full Body']){
   await page.evaluate(type=>{profile().schedule=[{type,custom:null}];profile().rotationIndex=0;profile().workoutOverrides=null;profile().session=null;day=0;tab='Workout';render();},type);
   const aligned=await page.evaluate(()=>{const timer=document.querySelector(".home-start").getBoundingClientRect();return [...document.querySelectorAll(".numbered-exercise")].every(el=>{const box=el.getBoundingClientRect();return Math.abs(timer.left-box.left)<1&&Math.abs(timer.right-box.right)<1})});assert(aligned,"Exercise cards must align with the timer");
   assert.deepEqual(await page.locator('.compact-index').allTextContents(),['1','2','3','4','5']);assert.equal(await page.locator('.compact-exercise img,.compact-exercise svg').count(),0);
   assert.equal(await page.locator('.compact-exercise .difficulty-stars').count(),5);assert(!/Niveau \d\/5/.test(await page.locator('.workout-compact-list').textContent()));
   assert.equal(await page.locator('[data-action="exercise-info"]').count(),5);assert.equal(await page.locator('.explanation-affordance').filter({hasText:'Uitleg bekijken'}).count(),5);
   for(let i=0;i<5;i++){
    const name=await page.locator('.compact-copy strong').nth(i).textContent();await page.locator('[data-action="exercise-info"]').nth(i).click();await page.locator('#modal .exercise-explanation').waitFor();
    assert.equal(await page.locator('#exercise-info-title').textContent(),name);assert(await page.locator('#modal .movement-coaching').isVisible());const art=page.locator('#modal .movement-pair,#modal .movement-demo');if(await art.count()){assert(await art.isVisible());assert.equal(await page.locator('#modal .movement-coaching svg').count(),0);}
    assert.equal(await page.locator('#modal .movement-coaching ol>li').count(),3);await page.locator('#modal .picker-top [data-action="close"]').click();
   }
  }
  for(const width of [320,360,390,1280]){
   await page.setViewportSize({width,height:844});await page.evaluate(()=>window.scrollTo(0,0));const start=await page.locator('#start-btn').boundingBox(),nav=await page.locator('nav').boundingBox();assert(start.y>=0&&start.y+start.height<Math.min(844,width<600?nav.y:844));assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,JSON.stringify(await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,offenders:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1&&getComputedStyle(e).display!=='none').map(e=>({tag:e.tagName,cls:typeof e.className==='string'?e.className:'svg',right:e.getBoundingClientRect().right,text:e.textContent.slice(0,100)})).slice(0,20)}))));
  }
  await page.setViewportSize({width:390,height:844});await page.locator('[data-action="exercise-info"]').first().focus();await page.keyboard.press('Enter');assert(await page.locator('#modal .exercise-explanation').isVisible());await page.keyboard.press('Escape');
  await page.locator('.change-exercise-link').first().click();assert(await page.locator('#picker-title').isVisible());await page.locator('.picker-top [data-action="close"]').click();
  await page.evaluate(()=>{profile().schedule=[{type:'Push',custom:null}];profile().workoutOverrides=null;day=0;const rows=clone(circuit(0));rows[0]={main:clone(MOVES.pushup),alt:null};profile().schedule[0].custom=rows;render();});
  await page.locator('[data-action="exercise-info"]').first().click();
  await page.waitForFunction(()=>{const img=document.querySelector('#modal .classic-art-image');return img?.complete&&img.naturalWidth===1254});const original=page.locator('#modal .classic-art-image');assert((await original.getAttribute('src')).endsWith('approved.png'));assert(await original.evaluate(img=>img.complete&&img.naturalWidth===1254));assert.equal(await page.locator('#modal .movement-coaching svg').count(),0);
  await page.screenshot({path:'/tmp/done-in-20-original-pushups.png',fullPage:true});await page.locator('#modal .picker-top [data-action="close"]').click();
  // Reported illustration corrections: exact equipment and formerly missing movements.
  for(const [id,sheet,count] of [['dbrow','rowFixed',2],['lat','bandPulldownFixed',2],['lib-cable-lat-pulldown','cablePulldown',2],['new-db-suitcase-carry','suitcaseCarry',2],['lib-dumbbell-zottman-curl','zottmanCurl',3],['new-pullup','pullup',2]]){
   await page.evaluate(id=>{const rows=clone(circuit(0));rows[0]={main:clone(MOVES[id]),alt:null};profile().schedule[0].custom=rows;render();},id);
   await page.locator('[data-action="exercise-info"]').first().click();
   await page.waitForFunction(()=>[...document.querySelectorAll('#modal .classic-art-image')].every(img=>img.complete&&img.naturalWidth>0));
   assert.equal(await page.locator('#modal .classic-art-image').count(),count,id);
   assert((await page.locator('#modal .classic-art-image').first().getAttribute('src')).endsWith(sheet+'.webp'),id);
   assert.equal(await page.locator('#modal .movement-coaching ol>li').count(),3);
   await page.locator('#modal .picker-top [data-action="close"]').click();
  }
  // Every catalogue example resolves for both preferences; every local bitmap decodes.
  const coverage=await page.evaluate(()=>['a','b'].map(style=>Object.values(MOVES).filter(m=>!m.retired&&!m.libraryAlias&&!classicArtwork(m,style)).map(m=>m.id)));assert.deepEqual(coverage,[[],[]]);
  await page.evaluate(async()=>{for(const sheet of Object.values(CLASSIC_SHEETS)){const img=new Image();img.src=sheet.src;await img.decode();if(img.naturalWidth!==sheet.width||img.naturalHeight!==sheet.height)throw Error('Wrong bitmap dimensions '+sheet.src);}});
  for(const id of ['seated','bandrow','sideleg','lib-dumbbell-split-squat','lib-cable-pallof-press','reverse-nordic','new-turkish','forearm-pronation','lib-dumbbell-cross-body-triceps-extension','band-legextension','cable-legextension','lib-band-hip-thrust']){
   await page.evaluate(id=>{const rows=clone(circuit(0));rows[0]={main:clone(MOVES[id]),alt:null};profile().schedule[0].custom=rows;render();},id);
   await page.locator('[data-action="exercise-info"]').first().click();await page.waitForFunction(()=>[...document.querySelectorAll('#modal .classic-art-image')].every(img=>img.complete&&img.naturalWidth>0));assert(await page.locator('#modal .classic-movement').isVisible(),id);
   for(const width of [320,390]){await page.setViewportSize({width,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,id);}
   await page.locator('#modal .picker-top [data-action="close"]').click();
  }
  // Reproduce the reported Sandbag Hip Thrust: a movement example, not a bag symbol.
  await page.evaluate(()=>{profile().experience='advanced';profile().schedule=[{type:'Lower',custom:null}];profile().workoutOverrides=null;day=0;const rows=clone(circuit(0));rows[2]={main:clone(MOVES['lib-sandbag-hip-thrust']),alt:null};profile().schedule[0].custom=rows;render();});
  await page.locator('[data-action="exercise-info"]').nth(2).click();
  await page.waitForFunction(()=>{const img=document.querySelector('#modal .classic-art-image');return img?.complete&&img.naturalWidth>0});const hip=page.locator('#modal .movement-demo[data-movement="lib-sandbag-hip-thrust"]');assert(await hip.isVisible());assert.equal(await hip.locator('svg').count(),0);assert(await hip.locator('img').first().evaluate(img=>img.complete&&img.naturalWidth>0));assert((await hip.innerText()).includes('Bewegingsvoorbeeld'));
  for(const width of [320,390,1280]){await page.setViewportSize({width,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);const box=await hip.boundingBox();assert(box.width<=width);}
  await page.locator('#modal .picker-top [data-action="close"]').click();await page.setViewportSize({width:390,height:844});
  await page.screenshot({path:'/tmp/done-in-20-numbered-overview.png',fullPage:true});
  await page.locator('#start-btn').click();await page.locator('.training-screen').waitFor();await page.evaluate(()=>{activeSession().activeSlot=2;render();});await page.locator('[data-action="add-reps"][data-amount="5"]').click();await page.locator('.exercise-instructions>summary').click();assert(await page.locator('.exercise-instructions .movement-demo,.exercise-instructions .movement-pair').isVisible());assert.equal(await page.evaluate(()=>countTotal(repEntries(activeSession()))),5);
  await page.evaluate(async()=>{await navigator.serviceWorker.ready});await page.waitForFunction(()=>!!navigator.serviceWorker.controller);await context.setOffline(true);await page.reload();await page.locator('.training-screen').waitFor();await page.locator('.exercise-instructions>summary').click();assert.equal(await page.locator('.exercise-instructions .movement-coaching ol>li').count(),3);await page.waitForFunction(()=>{const img=document.querySelector('.exercise-instructions .classic-art-image');return img?.complete&&img.naturalWidth>0});assert(await page.locator('.exercise-instructions .movement-demo[data-movement="lib-sandbag-hip-thrust"] img').first().evaluate(img=>img.complete&&img.naturalWidth>0));assert.equal(await page.evaluate(()=>countTotal(repEntries(activeSession()))),5);
  await page.goto('http://127.0.0.1:4192/illustrations.html');await page.locator('#gallery .section').first().waitFor();await page.waitForFunction(()=>[...document.querySelectorAll('#gallery .section:first-child img')].every(img=>img.complete&&img.naturalWidth>0));assert.equal(await page.locator('#gallery .section').count(),338);assert.equal(await page.locator('#gallery .section:not(:has(img))').count(),0);await page.fill('#search','Sliding Hamstring Curl');assert.equal(await page.locator('#gallery .section').count(),1);await page.fill('#search','');
  await page.locator('[data-style="b"]').click();await page.waitForFunction(()=>[...document.querySelectorAll('#gallery .section:first-child img')].every(img=>img.complete&&img.naturalWidth>0));assert((await page.locator('#gallery img').first().getAttribute('src')).endsWith('rowFixed.webp'));
  for(const width of [320,390,1280]){await page.setViewportSize({width,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);}
  assert.deepEqual(errors,[]);console.log('PASS numbered instruction-first cards, five stars, all workout types, touch/keyboard actions, start above fold, responsive layout and offline instructions.');
 }finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
})().catch(error=>{console.error(error);process.exit(1)});
