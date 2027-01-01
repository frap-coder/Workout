const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
(async()=>{const root=path.resolve('dist'),server=http.createServer((req,res)=>{const f=path.join(root,new URL(req.url,'http://localhost').pathname.slice(1)||'index.html');fs.readFile(f,(err,b)=>{res.writeHead(err?404:200,{'Content-Type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.svg')?'image/svg+xml':f.endsWith('.webp')?'image/webp':'text/html'});res.end(err?'404':b);});});await new Promise(r=>server.listen(4183,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_EXECUTABLE_PATH||undefined,headless:true,args:['--no-sandbox']});try{
for(const [lang,width,height]of [['nl',360,640],['nl',390,400],['nl',570,1280],...['en','es'].map(l=>[l,390,844])]){
 const ctx=await browser.newContext({viewport:{width,height},hasTouch:true,serviceWorkers:'block'}),p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto('http://127.0.0.1:4183');await p.evaluate(async lang=>{await bootReady;await chooseLanguage(lang);profile().onboardingComplete=true;profile().equipment=EQUIPMENT.slice();profile().experience='advanced';profile().schedule=[{type:'Push',custom:null}];day=0;tab='Workout';start();activeSession().circuit[4].main=clone(MOVES.plank);render();},lang);
 assert.equal(await p.locator('[data-action="complete-set"],[data-action="focus"]').count(),0);assert(await p.locator('.round-counter').evaluate(e=>e.getBoundingClientRect().height<45));await p.locator('#load-0').fill('6');assert.equal(await p.evaluate(()=>document.activeElement.id),'load-0');assert(await p.locator('.training-input-dock').isVisible(),'focused weight field must not hide logging');
 await p.locator('[data-action="add-reps"][data-i="0"][data-amount="5"]').tap();assert.equal(await p.evaluate(()=>activeSession().repLog[0].weightKg),6,'weight committed before the first rep tap');await p.locator('[data-action="add-reps"][data-i="0"][data-amount="5"]').tap();assert((await p.locator('.entry-total').textContent()).includes('10'));assert(await p.locator('.training-input-dock').isVisible());
 const visible=await p.evaluate(()=>{
  const rect=sel=>document.querySelector(sel).getBoundingClientRect();
  return {top:rect('.entry-fields').top,bottom:rect('.rep-controls').bottom,limit:Math.min(innerHeight,rect('nav').top)};
 });
 assert(visible.top>=-1&&visible.bottom<=visible.limit+1,JSON.stringify({lang,width,height,visible}));
 if(lang==='nl')await p.screenshot({path:`/tmp/automatic-sets-${width}x${height}.png`});
 await p.locator('[data-action="active-move"][data-i="1"]').tap();assert.equal(await p.evaluate(()=>roundProgress(activeSession()).counts[0]),1);
 assert.equal(await p.locator('[data-action="active-move"][data-i="0"] .logged-mark').count(),1);
 assert(!await p.locator('#toast').isVisible());
 const select=n=>p.locator(`[data-action="active-move"][data-i="${n}"]`).tap();
 const shown=()=>p.locator('.entry-total strong').textContent();
 assert.equal(await shown(),'0');
 await select(1);await select(0);await select(0);
 assert.equal(await shown(),'10','A saved set remains visible until all five slots are complete');
 assert.equal(await p.locator('.entry-total small').innerText(),{nl:'Deze ronde',en:'This round',es:'Esta ronda'}[lang]);
 assert.equal(await p.locator('.round-amount').innerText(),'10×');
 if(lang==='nl'&&width===360){
  await p.reload();await p.locator('.training-screen').waitFor();
  assert.equal(await shown(),'10');
  assert.equal(await p.locator('#load-0').inputValue(),'6');
 }
 await select(1);
 assert.equal(await p.evaluate(()=>activeSession().completedSets.length),1,'same/empty navigation never creates extra sets');
 for(let i=1;i<5;i++){await p.locator(`[data-action="add-reps"][data-i="${i}"][data-amount="5"]`).tap();await p.locator('[data-action="next-move"]').tap();}
 assert.equal(await p.locator('.logged-mark').count(),0);
 assert.equal(await p.locator('.round-amount').count(),0);
 assert.equal(await shown(),'0','Clear only after the fifth exercise has been saved');
 const roundLabel={nl:'Ronde',en:'Round',es:'Ronda'}[lang];
 assert.equal(await p.locator('.round-counter strong').innerText(),roundLabel+' 2 · 0/5');
 assert.equal(await p.evaluate(()=>roundProgress(activeSession()).completed),1);assert.equal(await p.evaluate(()=>countTotal(repEntries(activeSession()),'sec')),5);await p.reload();await p.locator('.training-screen').waitFor();assert.equal(await p.evaluate(()=>roundProgress(activeSession()).completed),1);
 await p.locator('[data-action="add-reps"][data-i="0"][data-amount="1"]').tap();await p.locator('[data-action="stop-workout"]').tap();await p.locator('#modal [data-action="close"]').tap();assert.equal(await p.evaluate(()=>activeSession().completedSets.length),5,'cancelling save must not finish the open set');await p.locator('[data-action="stop-workout"]').tap();await p.locator('[data-action="save-short-workout"]').tap();assert.equal(await p.evaluate(()=>profile().history.at(-1).setCounts[0]),2);assert.equal(await p.evaluate(()=>profile().history.at(-1).completedRounds),1);assert.equal(await p.evaluate(()=>profile().history.at(-1).totalReps),26);assert(await p.evaluate(()=>validateState(state)!==undefined));await p.reload();await p.waitForFunction(()=>profile().history.length===1);assert.equal(await p.evaluate(()=>profile().history[0].completedRounds),1);assert.deepEqual(errors,[]);await ctx.close();console.log('PASS automatic sets',lang,width,height);
}
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exit(1)});
