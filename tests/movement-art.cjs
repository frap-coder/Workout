'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),crypto=require('crypto'),{harness}=require('./release.cjs');
function dimensions(bytes){
 if(bytes.subarray(1,4).toString()==='PNG')return [bytes.readUInt32BE(16),bytes.readUInt32BE(20)];
 assert.equal(bytes.subarray(0,4).toString(),'RIFF');assert.equal(bytes.subarray(8,12).toString(),'WEBP');
 for(let off=12;off+8<bytes.length;){const type=bytes.subarray(off,off+4).toString(),length=bytes.readUInt32LE(off+4);if(type==='VP8X')return [bytes.readUIntLE(off+12,3)+1,bytes.readUIntLE(off+15,3)+1];if(type==='VP8L'){assert.equal(bytes[off+8],0x2f);const bits=bytes.readUInt32LE(off+9);return [(bits&0x3fff)+1,((bits>>>14)&0x3fff)+1];}off+=8+length+(length%2);}
 throw Error('Unsupported WebP header');
}
(async()=>{
 const h=harness();await h.run('bootReady');assert.equal(h.run('DONE20_ART.style'),1);
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync('dist/poses/option1/approved.png')).digest('hex'),'2c8b6b5ba189d38a77b464167d6144dc5660922cefd3833f0ab6ae7278cca09d','reuse the exact approved option 1, including its grey clothing');
 assert(!/demoAthlete|demoSegment|demoPose|<svg/.test(fs.readFileSync('dist/movement-art.js','utf8')),'the rejected geometric renderer must stay removed');
 let illustrated=0;for(const m of h.run('Object.values(MOVES).filter(m=>!m.retired&&!m.libraryAlias)')){h.context.id=m.id;const art=h.run('movementArt(MOVES[id],true)');assert(art,m.name+' needs an illustration');if(art){illustrated++;assert(/<img/.test(art));assert(!/<svg/.test(art));assert(!/poses\/[ab]\d\d\.png|poses\/classic\//.test(art));}assert(h.run('movementGuide(MOVES[id]).includes("Three steps")'),m.name+' retains its written guide');}
 h.run('profile().onboardingComplete=true;profile().equipment=EQUIPMENT.slice()');
 for(const type of ['Push','Pull','Lower','Full Body']){h.context.type=type;h.run('profile().schedule=[{type,custom:null}];profile().session=null;profile().workoutOverrides=null;day=0');assert(h.run('currentCircuit().length===5&&currentCircuit().every(row=>!!movementArt(row.main,true))'),type+' primary circuit needs five examples');}
 for(const [style,sheet]of [['a','approved.png'],['b','fullB.webp']]){h.data['done20.illustrations']=style;const art=h.run('movementArt(MOVES.pushup,true)');assert(art.includes(sheet));for(const id of ['squat','lunge','birddog','bridge','lib-sandbag-hip-thrust','dbpress','ohp','dbrow','curl','rdl','swing','lat','calf','deadbug','bandwalk','kneepush','pike','halo','pullapart','bandtri']){h.context.id=id;assert(h.run('movementArt(MOVES[id],true)').includes('classic-art-image'),id);}}
 for(const [lang,label]of [['en','Movement example'],['nl','Bewegingsvoorbeeld'],['es','Ejemplo de movimiento']]){h.context.lang=lang;await h.run('chooseLanguage(lang)');assert(h.run('movementArt(MOVES["lib-sandbag-hip-thrust"],true)').includes(label));}
 assert.equal(h.run('movementArt({name:"My own movement",equipment:["Sandbag"]},true)'),'', 'never invent a custom-movement illustration');
 const sw=fs.readFileSync('dist/sw.js','utf8');for(const sheet of Object.values(h.run('CLASSIC_SHEETS'))){assert(/^poses\/(option1|catalog)\//.test(sheet.src));const bytes=fs.readFileSync('dist/'+sheet.src);assert.deepEqual(dimensions(bytes),[sheet.width,sheet.height]);assert(sw.includes('./'+sheet.src));for(const [x,y,w,hh]of [...sheet.rows,...(sheet.frames||[]).flat()])assert(x>=0&&y>=0&&x+w<=sheet.width&&y+hh<=sheet.height);}
 for(const style of ['a','b']){
  h.data['done20.illustrations']=style;
  for(const [id,sheet,count] of [['dbrow','rowFixed',2],['lat','bandPulldownFixed',2],['lib-cable-lat-pulldown','cablePulldown',2],['new-db-suitcase-carry','suitcaseCarry',2],['lib-dumbbell-zottman-curl','zottmanCurl',3],['new-pullup','pullup',2]]){
   h.context.id=id;const art=h.run('classicArtwork(MOVES[id])');assert(art.sheet.src.endsWith(sheet+'.webp'),id);assert.equal(art.row,style==='b'?1:0,id);assert.equal(art.reference,h.run('MOVES[id].name'),id+' uses the exact exercise');assert.equal(art.sheet.columns,count);assert(art.sheet.alignedCells);
   const frames=art.sheet.frames[art.row];assert.equal(frames.length,count);assert(frames.every(frame=>frame[2]===frames[0][2]&&frame[3]===frames[0][3]&&frame[1]===frames[0][1]),'fixed equal cells preserve body motion and bar height');
  }
 }
 assert.equal(h.run('classicArtwork(MOVES["new-chinup"]).reference'),'Chin-ups','chin-ups must have their own example');
 assert.equal(h.run('classicArtwork(MOVES["lib-dumbbell-suitcase-march"]).reference'),'Dumbbell Suitcase March','march must have its own example');
 assert(!/poses\/[ab]\d\d\.png|poses\/classic\//.test(sw),'offline package must use only the selected clothing style');
 assert.equal(illustrated,338);
 for(const style of ['a','b']){
  h.data['done20.illustrations']=style;
  for(const m of h.run('Object.values(MOVES)')){
   h.context.id=m.id;
   const guide=h.run('movementGuide(MOVES[id])');
   assert(guide.includes('<img')&&guide.includes('loading="eager"'),m.id+' missing guide image '+style);
  }
 }
 for(const [id,item] of Object.entries(h.run('DONE20_CATALOG'))){
  h.context.id=id;
  assert.equal(item.reference,h.run('MOVES[id].name'),id+' must name the actual exercise');
  for(const style of ['a','b']){
   const art=h.run('classicArtwork(MOVES[id],"'+style+'")');
   assert(art.sheet.frames[art.row].length>0,id);
   if(art.sequence)for(const [key,row,phase] of art.sequence)assert(h.run('CLASSIC_SHEETS')[key].frames[row][phase],id);
  }
 }
 for(const style of ['a','b']){h.data['done20.illustrations']=style;for(const m of h.run('Object.values(MOVES).filter(m=>!m.retired&&!m.libraryAlias)')){h.context.id=m.id;assert(h.run('!!movementArt(MOVES[id],true)'),m.id+' '+style);}}
 assert.equal(h.run('classicArtwork(MOVES["new-turkish"]).sheet.frames[0].length'),6);assert.equal(h.run('classicArtwork(MOVES["new-turkish"]).sheet.wrapColumns'),2);
 console.log('PASS approved option 1, '+illustrated+' catalogue entries with a pose or technique diagram, all primary circuits, male/female sets, bitmap dimensions, offline coverage and complete written guidance.');
})().catch(error=>{console.error(error);process.exit(1);});
