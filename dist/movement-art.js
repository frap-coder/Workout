'use strict';
// Technical movement diagrams. Coordinates describe the coached position, not the equipment alone.
// A recipe is explicitly assigned to every catalogue movement; unknown custom movements get no invented pose.
const DEMO_STAND={h:[80,20],s:[80,43],p:[80,88],k1:[68,115],f1:[62,143],k2:[92,115],f2:[99,143],e1:[64,66],w1:[61,91],e2:[96,66],w2:[99,91]};
const demoPose=(base,changes={})=>({...base,...changes});
const demoShift=(p,x,y)=>Object.fromEntries(Object.entries(p).map(([k,v])=>[k,[v[0]+x,v[1]+y]]));
function movementDemoRecipe(m){
 const key=coachingRecipeKey(m),S=DEMO_STAND,P=(changes)=>demoPose(S,changes);
 const seated=P({h:[62,25],s:[62,48],p:[62,97],k1:[103,101],f1:[103,143],k2:[98,102],f2:[96,143],e1:[56,72],w1:[63,97],e2:[72,72],w2:[80,97]});
 const squat=P({h:[80,49],s:[80,71],p:[80,110],k1:[50,114],f1:[58,143],k2:[110,114],f2:[102,143],e1:[59,87],w1:[74,70],e2:[101,87],w2:[86,70]});
 const hinge=P({h:[126,57],s:[106,70],p:[62,92],k1:[80,115],f1:[84,143],k2:[68,115],f2:[66,143],e1:[107,94],w1:[110,121],e2:[98,94],w2:[98,119]});
 const supine=P({h:[15,127],s:[34,131],p:[77,130],k1:[113,101],f1:[133,143],k2:[107,104],f2:[124,143],e1:[47,112],w1:[57,94],e2:[36,111],w2:[41,92]});
 const bridge=demoPose(supine,{p:[77,104],k1:[115,101],k2:[109,105],e1:[52,137],w1:[72,138],e2:[47,137],w2:[64,138]});
 const lowBridge=demoPose(supine,{e1:[50,137],w1:[72,138],e2:[45,137],w2:[64,138]});
 const thrustLow=P({h:[18,82],s:[35,91],p:[75,125],k1:[115,102],f1:[129,143],k2:[108,106],f2:[120,143],e1:[55,109],w1:[75,119],e2:[48,107],w2:[70,119]});
 const thrustHigh=demoPose(thrustLow,{p:[85,91],k1:[127,99],k2:[118,102],e1:[60,99],w1:[85,85],e2:[55,101],w2:[79,86]});
 const plank=P({h:[133,65],s:[114,82],p:[70,103],k1:[37,123],f1:[13,142],k2:[33,122],f2:[8,140],e1:[119,111],w1:[124,141],e2:[112,109],w2:[115,139]});
 const pushLow=demoPose(plank,{h:[137,108],s:[116,115],p:[71,125],k1:[38,133],k2:[33,132],e1:[138,126],e2:[130,127]});
 const quad=P({h:[133,73],s:[113,92],p:[64,94],k1:[65,140],f1:[30,142],k2:[58,137],f2:[24,139],e1:[116,116],w1:[119,142],e2:[108,115],w2:[109,139]});
 const lunge=P({h:[88,44],s:[86,67],p:[78,106],k1:[113,108],f1:[123,143],k2:[49,135],f2:[24,143],e1:[72,89],w1:[68,111],e2:[98,88],w2:[101,112]});
 const raised=P({e1:[61,20],w1:[64,-3],e2:[99,20],w2:[96,-3]});
 const racked=P({e1:[58,67],w1:[65,43],e2:[102,67],w2:[95,43]});
 const curled=P({w1:[66,44],w2:[94,44]});
 const prone=P({e1:[51,70],w1:[53,96],e2:[109,70],w2:[107,96]});
 const side=P({h:[13,118],s:[33,124],p:[78,129],k1:[111,133],f1:[148,139],k2:[110,127],f2:[147,130],e1:[43,135],w1:[65,138],e2:[45,111],w2:[64,113]});
 const sidePlank=P({h:[131,62],s:[113,82],p:[70,107],k1:[41,125],f1:[13,143],k2:[39,121],f2:[9,139],e1:[119,116],w1:[146,140],e2:[92,84],w2:[76,96]});
 const deadbug=demoPose(supine,{k1:[83,92],f1:[121,92],k2:[77,96],f2:[114,96],e1:[36,102],w1:[37,74],e2:[45,102],w2:[46,74]});
 const stepStart=P({h:[75,44],s:[75,65],p:[75,104],k1:[108,104],f1:[113,126],k2:[68,123],f2:[61,143],e1:[63,88],w1:[61,113],e2:[88,86],w2:[92,111]});
 const stepTop=P({h:[112,22],s:[112,44],p:[111,82],k1:[112,105],f1:[112,126],k2:[78,105],f2:[78,135],e1:[100,66],w1:[97,89],e2:[124,65],w2:[127,88]});
 const overhead=(p)=>demoPose(p,{e1:[p.s[0]-15,p.s[1]-22],w1:[p.s[0]-13,p.s[1]-46],e2:[p.s[0]+15,p.s[1]-22],w2:[p.s[0]+13,p.s[1]-46]});
 const result=(poses,props='floor',load='hands',extra={})=>({key,poses,props,load,...extra});
 switch(key){
 case 'hipthrust':case 'single-hipthrust':{
  const a=demoPose(thrustLow),b=demoPose(thrustHigh);
  if(key==='single-hipthrust'){a.k2=[105,89];a.f2=[122,62];b.k2=[112,61];b.f2=[126,35];}
  return result([a,b],'thrust-bench','hip');}
 case 'bridge':case 'single-bridge':case 'frog':case 'bridge-march':case 'ham-walkout':case 'slider-curl':{
  let a=lowBridge,b=bridge;
  if(key==='single-bridge'){a=demoPose(a,{k2:[105,106],f2:[135,75]});b=demoPose(b,{k2:[105,80],f2:[131,50]});}
  if(key==='frog'){a=demoPose(a,{k1:[112,108],k2:[100,126],f1:[130,141],f2:[130,141]});b=demoPose(b,{k1:[118,100],k2:[108,116],f1:[130,141],f2:[130,141]});}
  if(key==='bridge-march'){a=bridge;b=demoPose(bridge,{k2:[91,78],f2:[120,87]});}
  if(key==='ham-walkout'||key==='slider-curl'){a=demoPose(bridge,{p:[73,110],k1:[108,124],k2:[103,126],f1:[145,142],f2:[139,143]});b=bridge;}
  return result([a,b],key==='slider-curl'?'sliders':'floor','hip');}
 case 'squat':case 'sitstand':case 'squat-calf':{
  const hold={e1:[61,57],w1:[75,49],e2:[99,57],w2:[85,49]};
  let a=P({f1:[58,143],f2:[102,143]}),b=squat;
  if(key==='sitstand')return result([seated,S],'chair','none');
  if(/goblet|sandbag|front|hug/i.test(m.name)){a=demoPose(a,hold);}
  const load=/back squat/i.test(m.name)?'back':/goblet|sandbag|front|hug/i.test(m.name)?'chest':'hands';
  if(key==='squat-calf')return result([b,demoShift(S,0,-6)],'floor',load);
  return result([a,b],'floor',load);}
 case 'rdl':case 'goodmorning':case 'single-rdl':case 'deadlift':case 'pullthrough':{
  let a=S,b=hinge;
  if(key==='goodmorning'){a=demoPose(S,{e1:[57,53],w1:[70,40],e2:[102,54],w2:[89,40]});b=demoPose(hinge,{e1:[77,75],w1:[98,68],e2:[90,92],w2:[106,74]});}
  if(key==='single-rdl')b=demoPose(hinge,{k2:[36,76],f2:[9,65]});
  if(key==='deadlift'){b=demoPose(hinge,{h:[115,60],s:[98,77],p:[59,110],k1:[97,116],k2:[80,120],e1:[105,104],w1:[110,134],e2:[96,105],w2:[97,134]});return result([b,a],'floor','hands');}
  return result([a,b],key==='pullthrough'?'low-anchor':'floor',key==='goodmorning'?'back':'hands');}
 case 'reverse-lunge':case 'forward-lunge':case 'walking-lunge':case 'split-squat':case 'bulgarian':{
  let a=key==='split-squat'||key==='bulgarian'?demoPose(S,{k1:[103,115],f1:[124,143],k2:[54,115],f2:[26,143]}):S,b=lunge;
  if(key==='bulgarian'){a=demoPose(a,{k2:[43,119],f2:[16,112]});b=demoPose(b,{k2:[47,137],f2:[16,112]});}
  return result([a,b],key==='bulgarian'?'rear-step':'floor',/sandbag/i.test(m.name)?'chest':'hands');}
 case 'lateral-lunge':return result([S,P({h:[110,49],s:[105,72],p:[103,109],k1:[118,118],f1:[136,143],k2:[63,127],f2:[19,143],e1:[89,88],w1:[100,63],e2:[120,85],w2:[115,64]})],'floor',/dumbbell/i.test(m.name)?'hands':'none');
 case 'floor-press':case 'bench-press':case 'close-bench':{
  let a=demoPose(supine,{e1:[61,132],w1:[62,105],e2:[47,133],w2:[48,107]}),b=demoPose(supine,{e1:[40,104],w1:[42,75],e2:[50,106],w2:[52,77]});
  if(key!=='floor-press'){a=demoShift(a,0,-28);b=demoShift(b,0,-28);a.f1=[133,143];a.f2=[124,143];b.f1=a.f1;b.f2=a.f2;}
  if(/incline/i.test(m.name)){const c={h:[24,67],s:[40,85],p:[77,103]};a=demoPose(a,{...c,e1:[59,103],w1:[76,77],e2:[45,109],w2:[61,82]});b=demoPose(b,{...c,e1:[61,63],w1:[80,39],e2:[51,65],w2:[68,43]});}
  return result([a,b],key==='floor-press'?'floor':/incline/i.test(m.name)?'incline-bench':'flat-bench');}
 case 'pushup':case 'eccentric-pushup':case 'knee-pushup':case 'pike':case 'wall-pushup':case 'incline-pushup':case 'wall-triceps':{
  let a=plank,b=pushLow,props='floor';
  if(key==='knee-pushup'){a=demoPose(a,{p:[74,104],k1:[45,140],k2:[40,137],f1:[21,117],f2:[17,114]});b=demoPose(b,{p:[75,128],k1:[45,140],k2:[40,137],f1:[21,117],f2:[17,114]});}
  if(key==='pike'){a=demoPose(plank,{p:[65,58],s:[109,96],h:[126,112],k1:[38,103],k2:[34,99]});b=demoPose(a,{s:[109,115],h:[126,132],e1:[104,134],e2:[101,131]});}
  if(key==='wall-pushup'||key==='wall-triceps'){a=P({h:[95,42],s:[83,64],p:[63,104],k1:[48,123],f1:[40,143],k2:[55,125],f2:[47,143],e1:[112,69],w1:[143,70],e2:[107,65],w2:[141,63]});b=demoPose(a,{h:[124,60],s:[110,79],p:[79,112],e1:[132,94],e2:[126,89]});props='wall';if(key==='wall-triceps'){a=demoPose(a,{w1:[143,47],w2:[141,42]});b=demoPose(b,{h:[127,53],s:[115,70],e1:[138,69],e2:[136,63]});}}
  if(key==='incline-pushup'){a=demoPose(plank,{h:[120,30],s:[104,49],p:[66,89],e1:[110,76],w1:[116,104],e2:[103,76],w2:[109,103]});b=demoPose(a,{h:[130,60],s:[115,81],p:[71,104],e1:[132,96],e2:[124,97]});props='front-bench';}
  return result([a,b],props,'none');}
 case 'standing-overhead':case 'seated-overhead':case 'half-kneeling-press':case 'z-press':case 'band-overhead':{
  let a=racked,b=raised,props='floor';
  if(key==='seated-overhead'){a=demoPose(seated,{e1:[44,71],w1:[48,45],e2:[82,71],w2:[78,45]});b=overhead(seated);props='chair';}
  if(key==='half-kneeling-press'){a=demoPose(racked,{p:[81,101],k1:[46,104],f1:[45,143],k2:[96,140],f2:[126,143]});b=demoPose(a,{e2:[97,20],w2:[95,-3]});}
  if(key==='z-press'){a=demoPose(racked,{h:[45,48],s:[45,71],p:[45,128],k1:[94,134],f1:[145,142],k2:[90,137],f2:[139,145],e1:[26,96],w1:[29,71],e2:[64,96],w2:[62,71]});b=overhead(a);}
  return result([a,b],props);}
 case 'standing-chest-press':return result([P({e1:[54,60],w1:[74,49],e2:[104,60],w2:[93,49]}),P({e1:[109,49],w1:[140,52],e2:[101,55],w2:[131,58]})],'press-anchor','none');
 case 'move-swing':return result([demoPose(hinge,{w1:[75,123],w2:[79,123],e1:[91,97],e2:[91,99]}),P({e1:[110,48],w1:[141,51],e2:[109,52],w2:[141,54]})]);
 case 'lateral-raise':case 'front-raise':case 'rear-fly':{
  let a=S,b=P({e1:[47,44],w1:[14,46],e2:[113,44],w2:[146,46]});
  if(key==='front-raise')b=P({e1:[109,49],w1:[140,52],e2:[101,55],w2:[131,58]});
  if(key==='rear-fly'){a=hinge;b=demoPose(hinge,{e1:[89,39],w1:[72,12],e2:[118,100],w2:[137,125]});}
  return result([a,b]);}
 case 'triceps-overhead':case 'band-overhead-extension':case 'cable-overhead-extension':return result([P({e1:[62,17],w1:[81,41],e2:[98,17],w2:[84,41]}),raised],key==='cable-overhead-extension'?'low-anchor':'floor');
 case 'pushdown':return result([P({e1:[63,67],w1:[80,51],e2:[97,67],w2:[87,51]}),S],'high-anchor');
 case 'kickback':return result([demoPose(hinge,{e1:[68,75],w1:[73,103],e2:[75,77],w2:[82,102]}),demoPose(hinge,{e1:[68,75],w1:[38,87],e2:[75,77],w2:[46,90]})]);
 case 'lying-extension':case 'tate-press':case 'crossbody-extension':{
  const a=demoPose(supine,{e1:[35,101],w1:[12,111],e2:[44,104],w2:[24,113]}),b=demoPose(supine,{e1:[35,101],w1:[35,74],e2:[44,104],w2:[44,77]});
  if(key==='tate-press'){a.e1=[64,119];a.w1=[49,110];a.e2=[61,125];a.w2=[47,116];}
  if(key==='crossbody-extension'){a.w1=[57,113];a.e2=[55,126];a.w2=[72,126];b.e2=a.e2;b.w2=a.w2;}
  return result([a,b]);}
 case 'bent-row':case 'supported-row':case 'standing-row':case 'seated-row':case 'inverted-row':{
  let a=hinge,b=demoPose(hinge,{e1:[74,81],w1:[97,90],e2:[67,84],w2:[89,94]}),props='floor';
  if(key==='standing-row'){a=P({e1:[111,48],w1:[142,50],e2:[103,52],w2:[133,54]});b=P({e1:[62,62],w1:[92,59],e2:[67,67],w2:[96,64]});props='mid-anchor';}
  if(key==='seated-row'){a=P({h:[41,53],s:[42,76],p:[42,127],k1:[88,129],f1:[137,143],k2:[83,132],f2:[130,145],e1:[75,78],w1:[108,81],e2:[71,85],w2:[102,87]});b=demoPose(a,{e1:[31,104],w1:[63,99],e2:[35,110],w2:[67,104]});props='row-anchor';}
  if(key==='supported-row')props='support-bench';
  if(key==='inverted-row'){a=P({h:[126,115],s:[106,120],p:[65,130],k1:[39,136],f1:[13,143],k2:[34,132],f2:[9,139],e1:[110,91],w1:[112,61],e2:[103,90],w2:[104,61]});b=demoPose(a,{h:[120,67],s:[103,85],p:[65,112],k1:[39,127],e1:[130,75],e2:[121,76]});props='row-bar';}
  return result([a,b],props,key==='inverted-row'?'none':'hands');}
 case 'pulldown':case 'pullup':{
  let a=P({e1:[54,21],w1:[45,-1],e2:[106,21],w2:[115,-1]}),b=P({e1:[49,69],w1:[51,42],e2:[111,69],w2:[109,42]});
  if(key==='pulldown')return result([demoPose(a,{p:[80,99],k1:[107,110],f1:[108,143],k2:[71,116],f2:[70,143]}),demoPose(b,{p:[80,99],k1:[107,110],f1:[108,143],k2:[71,116],f2:[70,143]})],'pulldown');
  a=demoPose(a,{h:[80,39],s:[80,60],p:[80,101],k1:[73,128],f1:[91,143],k2:[82,128],f2:[96,142],e1:[56,35],w1:[43,8],e2:[104,35],w2:[117,8]});b=demoPose(a,{h:[80,3],s:[80,23],p:[80,66],k1:[73,97],f1:[91,123],k2:[82,97],f2:[96,122],e1:[43,43],e2:[117,43]});return result([a,b],'pullup-bar','none');}
 case 'face-pull':return result([P({e1:[110,46],w1:[141,48],e2:[104,52],w2:[133,53]}),P({e1:[115,56],w1:[85,34],e2:[106,61],w2:[80,41]})],'mid-anchor');
 case 'high-pull':case 'band-high-pull':return result([S,P({e1:[45,42],w1:[69,56],e2:[115,42],w2:[91,56]})]);
 case 'curl':case 'hammer-curl':case 'band-curl':case 'reverse-curl':case 'band-reverse-curl':case 'cable-curl':case 'cable-hammer':case 'two-hand-kb-curl':case 'zottman-curl':case 'self-curl':case 'crossbody-hammer':case 'drag-curl':case 'seated-curl':case 'supported-curl':case 'incline-curl':{
  let a=S,b=curled,props='floor';
  if(key==='crossbody-hammer')b=P({w1:[99,49]});
  if(key==='two-hand-kb-curl'){a=P({w1:[75,94],w2:[85,94]});b=P({w1:[75,49],w2:[85,49]});}
  if(key==='drag-curl')b=P({e1:[52,74],w1:[73,68],e2:[108,74],w2:[87,68]});
  if(key==='self-curl'){a=P({w2:[63,80]});b=P({w1:[66,47],e2:[91,63],w2:[68,53]});}
  if(['seated-curl','supported-curl','incline-curl'].includes(key)){a=seated;b=demoPose(seated,{w1:[60,49],w2:[76,49]});props=key==='incline-curl'?'incline-chair':'chair';if(key==='supported-curl'){a=demoPose(seated,{h:[79,48],s:[74,70],e1:[93,97],w1:[110,121]});b=demoPose(a,{w1:[112,79]});}}
  return result([a,b],props,key==='self-curl'?'none':'hands');}
 case 'fly-standing':case 'fly-floor':case 'fly-bench':{
  let a=P({e1:[47,52],w1:[13,49],e2:[113,52],w2:[147,49]}),b=P({e1:[60,57],w1:[76,48],e2:[100,57],w2:[84,48]});
  return result([a,b],key==='fly-standing'?'fly-anchor':key==='fly-floor'?'top-mat':'top-bench');}
 case 'pullover':case 'straight-pulldown':{
  if(key==='straight-pulldown')return result([P({e1:[109,24],w1:[137,7],e2:[102,29],w2:[130,12]}),P({e1:[102,72],w1:[112,99],e2:[95,76],w2:[104,103]})],'high-anchor');
  const a=demoPose(supine,{e1:[17,104],w1:[-2,91],e2:[23,105],w2:[4,92]}),b=demoPose(supine,{e1:[35,103],w1:[38,75],e2:[41,105],w2:[44,77]});return result([a,b],m.equipment.includes('Stable Bench / Support')?'flat-bench':'floor');}
 case 'calf':case 'single-calf':case 'bent-calf':case 'seated-calf':case 'wall-calf':{
  let a=S,b=demoShift(S,0,-7),props='floor',load='hands';b.f1=[66,139];b.f2=[103,139];
  if(key==='single-calf'){a=P({k2:[98,107],f2:[115,122]});b=demoShift(a,0,-7);b.f1=[66,139];}
  if(key==='bent-calf'){a=P({p:[65,100],k1:[82,120],k2:[105,120]});b=demoShift(a,0,-7);b.f1=[66,139];b.f2=[103,139];}
  if(key==='seated-calf'){a=seated;b=demoPose(seated,{k1:[103,95],k2:[98,96],f1:[107,138],f2:[100,139]});props='chair';load='knees';}
  if(key==='wall-calf'){a=P({h:[111,28],s:[99,49],p:[76,92],k1:[56,115],f1:[34,143],k2:[65,117],f2:[44,143],e1:[119,55],w1:[142,59],e2:[115,60],w2:[141,64]});b=demoShift(a,4,-5);b.w1=a.w1;b.w2=a.w2;b.f1=[40,140];b.f2=[50,140];props='wall';}
  return result([a,b],props,load);}
 case 'stepup':case 'lateral-stepup':return result([stepStart,stepTop],'step');
 case 'stepdown':return result([stepTop,demoPose(stepStart,{p:[105,104],s:[105,65],h:[105,44],k1:[113,117],f1:[113,126],k2:[80,122],f2:[61,143]})],'step');
 case 'wallsit':return result([P({h:[39,48],s:[39,70],p:[39,109],k1:[84,109],f1:[85,143],k2:[77,112],f2:[77,143],e1:[58,86],w1:[77,105],e2:[49,90],w2:[69,108]})],'back-wall','knees');
 case 'legextension':case 'seated-hamcurl':return result(key==='legextension'?[seated,demoPose(seated,{f1:[144,102],f2:[139,106]})]:[demoPose(seated,{f1:[144,102],f2:[139,106]}),seated],'leg-chair','none');
 case 'standing-hamcurl':return result([S,P({k2:[93,112],f2:[123,94]})],'ankle-anchor','none');
 case 'reverse-nordic':{
  const a=P({h:[83,35],s:[83,58],p:[83,103],k1:[83,140],f1:[44,143],k2:[77,137],f2:[39,140],e1:[68,79],w1:[80,71],e2:[97,79],w2:[86,71]});return result([a,demoPose(a,{h:[35,59],s:[46,78],p:[66,113],e1:[42,102],w1:[55,87],e2:[65,92],w2:[60,83]})],'floor','none');}
 case 'abduction-standing':case 'adduction-standing':case 'glute-kickback':case 'hip-flexion':{
  let b=P({k2:[120,104],f2:[145,122]});
  if(key==='adduction-standing')b=P({k2:[63,112],f2:[43,141]});
  if(key==='glute-kickback')b=P({k2:[114,111],f2:[139,131]});
  if(key==='hip-flexion')b=P({k2:[109,89],f2:[110,123]});
  return result([S,b],'ankle-anchor','none');}
 case 'abduction-side':case 'adduction-side':case 'clamshell':case 'reverse-clamshell':{
  let a=side,b=demoPose(side,{k2:[108,99],f2:[136,72]});
  if(key==='adduction-side'){a=demoPose(side,{k2:[104,109],f2:[98,140]});b=demoPose(a,{k1:[111,116],f1:[148,112]});}
  if(key==='clamshell'||key==='reverse-clamshell'){a=demoPose(side,{k1:[111,126],f1:[140,144],k2:[110,123],f2:[138,141]});b=demoPose(a,key==='clamshell'?{k2:[108,98],f2:[138,141]}:{k2:[110,123],f2:[140,104]});}
  return result([a,b],'floor','none');}
 case 'abduction-seated':return result([seated,demoPose(seated,{k2:[126,102],f2:[146,139]})],'chair','none');
 case 'abduction-quadruped':case 'quadruped-extension':case 'move-birddog':case 'bear-crawl':case 'bear-plank':{
  let a=quad,b=demoPose(quad,{k2:[29,78],f2:[10,108]});
  if(key==='quadruped-extension')b=demoPose(quad,{k2:[33,70],f2:[29,39]});
  if(key==='move-birddog')b=demoPose(quad,{k2:[33,90],f2:[0,87],e1:[139,92],w1:[158,92]});
  if(key==='bear-plank')return result([demoPose(quad,{k1:[78,127],f1:[54,142],k2:[69,123],f2:[45,139]})],'floor','none');
  if(key==='bear-crawl'){a=demoPose(quad,{k1:[80,126],f1:[54,142],k2:[66,123],f2:[43,139]});b=demoPose(a,{k2:[102,120],f2:[80,139],e1:[128,113],w1:[145,140]});}
  return result([a,b],'floor','none');}
 case 'prone-hip-extension':{
  const a=P({h:[141,125],s:[122,130],p:[73,132],k1:[31,135],f1:[29,102],k2:[35,131],f2:[35,99],e1:[129,141],w1:[146,143],e2:[116,139],w2:[104,141]});return result([a,demoPose(a,{k2:[31,110],f2:[42,81]})],'floor','none');}
 case 'side-plank':case 'knee-side-plank':case 'side-plank-abduction':case 'copenhagen':{
  let a=sidePlank;
  if(key==='knee-side-plank')a=demoPose(a,{p:[79,104],k1:[50,140],f1:[18,123],k2:[46,137],f2:[14,119]});
  if(key==='side-plank-abduction')return result([a,demoPose(a,{k2:[41,78],f2:[13,54]})],'floor','none');
  if(key==='copenhagen')return result([demoPose(a,{h:[131,39],s:[113,60],p:[70,78],k1:[41,93],f1:[13,104],k2:[70,109],f2:[40,122],e1:[122,91],w1:[146,111]})],'side-bench','none');
  return result([a],'floor','none');}
 case 'front-plank':case 'plank-taps':case 'plank-stepouts':case 'climber':{
  const a=key==='front-plank'?demoPose(plank,{e1:[114,140],w1:[145,141],e2:[107,137],w2:[137,138]}):plank;
  if(key==='front-plank')return result([a],'floor','none');
  const b=key==='plank-taps'?demoPose(a,{e1:[116,110],w1:[108,87]}):key==='plank-stepouts'?demoPose(a,{k2:[35,105],f2:[0,110]}):demoPose(a,{k2:[100,131],f2:[67,141]});
  return result([a,b],'floor','none');}
 case 'deadbug':case 'toe-taps':case 'heel-slide':{
  let b=demoPose(deadbug,{e2:[20,116],w2:[1,109],k1:[109,126],f1:[143,133]});
  if(key==='toe-taps')b=demoPose(deadbug,{k1:[108,110],f1:[130,142]});
  if(key==='heel-slide')return result([supine,demoPose(supine,{k1:[108,137],f1:[146,141]})],'floor','none');
  return result([deadbug,b],'floor','none');}
 case 'crunch':case 'reverse-crunch':case 'bicycle':case 'heel-taps':case 'vup':case 'hollow-hold':case 'hollow-rock':case 'knee-tucks':case 'twist':{
  const lifted=demoPose(supine,{h:[39,103],s:[53,118],e1:[61,102],w1:[76,112],e2:[51,104],w2:[64,115]});
  let a=supine,b=lifted,load='none';
  if(key==='reverse-crunch'){a=deadbug;b=demoPose(deadbug,{p:[78,111],k1:[65,83],f1:[97,65],k2:[59,88],f2:[89,70]});}
  if(key==='heel-taps'){a=demoPose(lifted,{e1:[80,130],w1:[106,142],e2:[67,136],w2:[89,143]});b=demoPose(a,{s:[57,121],h:[44,109],e1:[84,130],w1:[119,139]});}
  if(key==='bicycle'){a=demoPose(lifted,{k1:[101,89],f1:[131,103],k2:[107,129],f2:[145,136],e1:[49,88],w1:[36,99]});b=demoPose(a,{k1:[110,125],f1:[148,132],k2:[78,84],f2:[110,92],e1:[77,97],w1:[45,102]});}
  if(key==='vup'){a=demoPose(supine,{k1:[112,137],f1:[147,140],k2:[107,133],f2:[142,136],e1:[11,112],w1:[-4,94],e2:[15,117],w2:[-1,102]});b=P({h:[45,70],s:[57,91],p:[78,133],k1:[110,98],f1:[139,65],k2:[105,99],f2:[132,67],e1:[83,84],w1:[112,79],e2:[78,90],w2:[104,84]});}
  if(key==='hollow-hold'||key==='hollow-rock'){a=demoPose(supine,{h:[19,103],s:[36,120],p:[78,135],k1:[112,128],f1:[148,115],k2:[107,127],f2:[142,112],e1:[8,102],w1:[-4,79],e2:[15,102],w2:[1,80]});return result(key==='hollow-hold'?[a]:[a,demoPose(a,{h:[30,92],s:[43,112],k1:[111,135],f1:[149,131],k2:[107,133],f2:[143,127]})],'floor','none');}
  if(key==='knee-tucks'||key==='twist'){a=P({h:[45,61],s:[57,82],p:[81,127],k1:[116,117],f1:[146,138],k2:[110,122],f2:[139,142],e1:[79,91],w1:[95,104],e2:[69,97],w2:[90,110]});b=demoPose(a,key==='knee-tucks'?{k1:[92,93],f1:[122,106],k2:[86,97],f2:[116,111],e1:[57,115],w1:[36,142],e2:[66,117],w2:[47,143]}:{e1:[44,106],w1:[59,127],e2:[36,110],w2:[52,129]});if(key==='twist')load='hands';}
  return result([a,b],'floor',load);}
 case 'wheel':{
  const a=P({h:[98,64],s:[83,83],p:[54,104],k1:[65,140],f1:[28,143],k2:[59,137],f2:[22,139],e1:[105,101],w1:[126,122],e2:[99,104],w2:[120,125]});const b=demoPose(a,{h:[120,102],s:[102,118],p:[61,125],e1:[126,125],w1:[149,134],e2:[120,128],w2:[143,137]});return result([a,b],'wheel','none');}
 case 'march':case 'squat-knee-drive':case 'crossbody-knee':case 'farmer':case 'suitcase':case 'band-walk':case 'skater':case 'step-jacks':case 'jumping-jacks':case 'boxing':case 'grip-hold':{
  let a=S,b=P({k2:[108,86],f2:[108,119]}),load='hands';
  if(key==='grip-hold')return result([S]);
  if(key==='squat-knee-drive')a=squat;
  if(key==='crossbody-knee')b=P({k2:[77,87],f2:[104,115],e1:[61,65],w1:[82,88],e2:[102,58],w2:[83,45]});
  if(key==='farmer'||key==='suitcase'){a=P({k1:[61,115],f1:[47,141],k2:[97,117],f2:[115,143]});b=P({k1:[63,117],f1:[48,143],k2:[99,115],f2:[115,141]});}
  if(key==='band-walk'){a=P({p:[80,98],k1:[65,120],k2:[96,120]});b=demoPose(a,{k2:[116,118],f2:[139,143]});load='none';}
  if(key==='step-jacks'||key==='jumping-jacks'){b=P({k1:[52,115],f1:[28,143],k2:[108,115],f2:[132,143],e1:[46,25],w1:[62,0],e2:[114,25],w2:[98,0]});load='none';}
  if(key==='boxing'){a=P({k1:[60,115],f1:[43,143],k2:[103,115],f2:[121,143],e1:[57,64],w1:[76,36],e2:[106,60],w2:[92,34]});b=demoPose(a,{e2:[114,42],w2:[144,43]});load='none';}
  if(key==='skater'){a=P({h:[71,38],s:[70,59],p:[69,104],k1:[87,120],f1:[99,143],k2:[38,127],f2:[35,143],e1:[49,85],w1:[25,83],e2:[99,71],w2:[111,46]});b=Object.fromEntries(Object.entries(a).map(([k,[x,y]])=>[k,[160-x,y]]));load='none';}
  if(/goblet|rack|hug/i.test(m.name))load='chest';
  return result([a,b],key==='band-walk'?'knee-band':'floor',load);}
 case 'pallof':case 'woodchop':case 'cuff':case 'wall-slide':case 'move-prone':case 'move-pronet':case 'move-reverseangel':case 'prone-y':case 'pullapart':case 'halo':{
  let a=S,b=S,props='floor',load='none';
  if(key==='pallof'){a=P({e1:[60,65],w1:[81,61],e2:[99,66],w2:[88,61]});b=P({e1:[111,62],w1:[142,61],e2:[105,69],w2:[137,67]});props='left-anchor';}
  if(key==='woodchop'){a=P({e1:[109,27],w1:[130,6],e2:[111,34],w2:[134,12]});b=P({e1:[47,70],w1:[31,101],e2:[55,78],w2:[36,106]});props='high-anchor';}
  if(key==='cuff'){a=P({e1:[62,68],w1:[75,44],e2:[98,68],w2:[85,44]});b=P({e1:[62,68],w1:[38,55],e2:[98,68],w2:[122,55]});props='rotation-band';}
  if(key==='wall-slide'){a=P({e1:[46,52],w1:[46,25],e2:[114,52],w2:[114,25]});b=P({e1:[45,24],w1:[64,0],e2:[115,24],w2:[96,0]});props='wall-panel';}
  if(key==='pullapart'){a=P({e1:[66,55],w1:[75,55],e2:[94,55],w2:[85,55]});b=P({e1:[45,47],w1:[14,48],e2:[115,47],w2:[146,48]});props='hand-band';}
  if(key==='halo'){a=P({e1:[53,52],w1:[76,29],e2:[106,52],w2:[85,29]});b=P({e1:[54,23],w1:[79,4],e2:[109,23],w2:[87,4]});load='hands';}
  if(['move-prone','move-pronet','move-reverseangel','prone-y'].includes(key)){a=prone;b=demoPose(prone,{e1:[43,43],w1:[12,43],e2:[117,43],w2:[148,43]});props='top-mat';if(key==='prone-y'||key==='move-reverseangel')b=demoPose(prone,{e1:[50,22],w1:[26,0],e2:[110,22],w2:[134,0]});if(key==='move-prone'){a=demoPose(prone,{e1:[46,63],w1:[46,40],e2:[114,63],w2:[114,40]});b=demoPose(a,{w1:[39,33],w2:[121,33]});}}
  return result([a,b],props,load);}
 case 'thruster':case 'clean-press':case 'clean-jerk':case 'snatch':{
  if(key==='thruster')return result([squat,raised],'floor','hands');
  if(key==='snatch')return result([hinge,raised]);
  if(key==='clean-jerk')return result([hinge,racked,demoPose(racked,{p:[75,98],k1:[65,122],k2:[98,122]}),raised]);
  return result([hinge,racked,raised]);}
 case 'burpee':return result([S,demoPose(squat,{e1:[110,112],w1:[122,141],e2:[103,114],w2:[113,140]}),plank],'floor','none');
 case 'dip':{
  const a=P({h:[80,14],s:[80,36],p:[80,81],k1:[85,110],f1:[108,128],k2:[79,111],f2:[101,130],e1:[51,61],w1:[46,85],e2:[109,61],w2:[114,85]});return result([a,demoPose(a,{h:[80,44],s:[80,66],p:[80,110],k1:[96,130],f1:[117,139],k2:[90,131],f2:[110,141],e1:[46,66],e2:[114,66]})],'dip-bars','none');}
 case 'hanging-knee':case 'hanging-leg':{
  const a=P({h:[80,35],s:[80,57],p:[80,100],e1:[57,31],w1:[45,8],e2:[103,31],w2:[115,8]});const b=demoPose(a,key==='hanging-leg'?{k1:[111,102],f1:[145,101],k2:[106,106],f2:[138,105]}:{k1:[108,93],f1:[113,124],k2:[102,97],f2:[107,128]});return result([a,b],'pullup-bar','none');}
 case 'cable-crunch':{
  const a=P({h:[80,49],s:[80,72],p:[80,111],k1:[80,140],f1:[42,143],k2:[74,138],f2:[36,140],e1:[57,72],w1:[72,52],e2:[103,72],w2:[88,52]});return result([a,demoPose(a,{h:[118,97],s:[102,105],e1:[92,125],w1:[112,102],e2:[108,131],w2:[122,107]})],'high-anchor','none');}
 case 'turkish':{
  const a=demoPose(supine,{w1:[37,67],e1:[36,99],e2:[45,139],w2:[65,142]});const b=P({h:[57,69],s:[60,91],p:[81,127],k1:[111,103],f1:[132,143],k2:[110,135],f2:[148,143],e1:[59,62],w1:[58,33],e2:[41,116],w2:[21,143]});const c=demoPose(b,{h:[57,49],s:[60,71],p:[89,95],k2:[67,125],f2:[40,140],e1:[59,42],w1:[58,13],e2:[42,106],w2:[22,140]});const d=P({h:[80,41],s:[80,64],p:[80,106],k1:[45,108],f1:[45,143],k2:[96,140],f2:[125,143],e1:[79,37],w1:[78,12],e2:[104,88],w2:[117,107]});const e=demoPose(S,{e1:[64,20],w1:[64,-3]});return result([a,b,c,d,e],'floor','one-hand');}
 case 'wrist-flexion':case 'wrist-extension':case 'pronation':case 'supination':return {key,detail:true,poses:[S,S],props:'forearm',load:'none'};
 case 'landmine':return result([racked,demoPose(S,{e2:[110,26],w2:[133,4]})],'landmine');
 case 'legpress':return result([demoPose(seated,{h:[35,57],s:[45,78],p:[65,117],k1:[97,89],f1:[123,65],k2:[91,93],f2:[117,70]}),demoPose(seated,{h:[35,57],s:[45,78],p:[65,117],k1:[107,84],f1:[145,51],k2:[101,88],f2:[139,56]})],'legpress','none');
 default:return null;
 }
}
function demoLine(points,color,width=4,extra=''){return `<polyline points="${points.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;}
function demoEquipment(m,p,recipe){
 const eq=m.equipment||[],id=m.id||'',name=m.name||'',type=eq.includes('Sandbag')?'bag':eq.includes('Barbell')?'bar':eq.includes('Dumbbells')?'db':eq.includes('Kettlebells')?'kb':null;
 const blue='#74aaff',mint='#55d7c3';let out='';
 const gear=(at,kind=type)=>{const [x,y]=at;if(kind==='bag')return `<g transform="translate(${x} ${y})"><rect x="-16" y="-5" width="32" height="16" rx="6" fill="${blue}" stroke="#152b46" stroke-width="2"/><path d="M-7-5v-4h14v4M-11-3v12M11-3v12" fill="none" stroke="#d5e7ff" stroke-width="2"/></g>`;if(kind==='kb')return `<g transform="translate(${x} ${y})"><path d="M-5 5V0a5 5 0 0 1 10 0v5" fill="none" stroke="${blue}" stroke-width="3"/><ellipse cy="11" rx="10" ry="10" fill="${blue}" stroke="#152b46" stroke-width="1.5"/></g>`;if(kind==='bar')return demoLine([[x-36,y],[x+36,y]],blue,4)+demoLine([[x-28,y-9],[x-28,y+9]],blue,6)+demoLine([[x+28,y-9],[x+28,y+9]],blue,6);if(kind==='db')return `<g transform="translate(${x} ${y})"><path d="M-11 0h22" stroke="${blue}" stroke-width="4"/><rect x="-13" y="-8" width="7" height="16" rx="2" fill="${blue}"/><rect x="6" y="-8" width="7" height="16" rx="2" fill="${blue}"/></g>`;return '';};
 const single=/single.arm|suitcase|concentration|single.leg/i.test(name)||recipe.load==='one-hand';
 let points=single?[p.w1]:[p.w1,p.w2];
 if(recipe.load==='hip')points=[[p.p[0],p.p[1]-5]];
 if(recipe.load==='knees')points=[[p.k1[0]-9,p.k1[1]-6]];
 if(recipe.load==='back')points=[[p.s[0],p.s[1]+2]];
 if(recipe.load==='chest'||recipe.load==='rack')points=type==='kb'&&/double|two|pair/i.test(name)?[p.w1,p.w2]:[[p.s[0]+3,p.s[1]+11]];
 if(type==='bag'&&recipe.load==='hands')points=[[(p.w1[0]+p.w2[0])/2,(p.w1[1]+p.w2[1])/2]];
 if(type==='bar'&&recipe.load==='hands')points=[[(p.w1[0]+p.w2[0])/2,(p.w1[1]+p.w2[1])/2]];
 if(type==='kb'&&!/double|two|pair/i.test(name)&&recipe.load==='hands')points=[p.w1];
 if(recipe.load!=='none'&&type)for(const point of points)out+=gear(point);
 const band=eq.includes('Resistance Bands'),cable=eq.includes('Pulley'),color=cable?'#9caec5':mint;
 if(band||cable){
  const prop=recipe.props;
  if(prop==='fly-anchor')out+=demoLine([[4,48],p.w1],color,2.5)+demoLine([[156,48],p.w2],color,2.5);
  else if(prop==='press-anchor')out+=demoLine([[4,48],p.w1],color,2.5)+demoLine([[4,53],p.w2],color,2.5);
  else if(/abduction|adduction|clamshell|band-walk|frog/.test(recipe.key))out+=demoLine([p.k1,p.k2],mint,4);
  else if(/ankle|leg-chair/.test(prop)||/hamcurl|glute-kickback|hip-flexion/.test(recipe.key))out+=demoLine([[145,138],p.f2],color,2.5);
  else if(prop==='hand-band'||prop==='rotation-band')out+=demoLine([p.w1,p.w2],mint,3);
  else{const anchor=prop==='high-anchor'||prop==='pulldown'?[140,5]:prop==='mid-anchor'||prop==='fly-anchor'?[149,48]:prop==='left-anchor'?[5,63]:prop==='row-anchor'?[148,137]:prop==='low-anchor'?[6,140]:[80,141];out+=demoLine([anchor,p.w1],color,2.5);if(!single)out+=demoLine([anchor,p.w2],color,2.5);out+=`<circle cx="${anchor[0]}" cy="${anchor[1]}" r="3" fill="${color}"/>`;}
 }
 return out;
}
function demoProps(kind,p){
 const color='#4d6683',top='#7897b6',line=(pts,w=4)=>demoLine(pts,color,w);let out=demoLine([[3,148],[157,148]],'#30465f',1.5);
 const bench=(x,y,w)=>`<rect x="${x}" y="${y}" width="${w}" height="7" rx="3" fill="${top}"/>`+line([[x+6,y+7],[x+6,147]],4)+line([[x+w-6,y+7],[x+w-6,147]],4);
 if(kind==='thrust-bench')out+=bench(3,101,50);
 if(kind==='chair'||kind==='incline-chair'||kind==='leg-chair')out+=bench(34,105,47)+line(kind==='incline-chair'?[[16,48],[41,105]]:[[35,48],[35,105]],7);
 if(kind==='flat-bench'||kind==='incline-bench')out+=bench(12,107,80)+(kind==='incline-bench'?line([[13,69],[62,107]],8):'');
 if(kind==='front-bench')out+=bench(104,109,48);
 if(kind==='support-bench')out+=line([[46,114],[101,73]],10)+line([[57,110],[48,147]],4)+line([[94,82],[109,147]],4);
 if(kind==='step')out+=`<rect x="97" y="129" width="56" height="18" rx="3" fill="${color}"/>`+demoLine([[97,127],[153,127]],top,4);
 if(kind==='rear-step')out+=bench(3,117,30);
 if(kind==='side-bench')out+=bench(2,109,30);
 if(kind==='wall')out+=line([[148,14],[148,148]],5);
 if(kind==='back-wall')out+=line([[25,18],[25,148]],5);
 if(kind==='wall-panel')out+=`<rect x="18" y="3" width="124" height="143" rx="5" fill="#253951" stroke="${color}" stroke-width="1"/>`;
 if(kind==='top-mat'||kind==='top-bench')out+=`<rect x="${kind==='top-mat'?26:61}" y="4" width="${kind==='top-mat'?108:38}" height="142" rx="9" fill="#243b53" stroke="${color}" stroke-width="1.5"/>`;
 if(kind==='pullup-bar')out+=line([[25,9],[135,9]],5)+line([[25,9],[25,148]],2)+line([[135,9],[135,148]],2);
 if(kind==='row-bar')out+=line([[87,61],[142,61]],5)+line([[139,61],[139,148]],3);
 if(kind==='dip-bars')out+=line([[31,86],[60,86]],5)+line([[100,86],[129,86]],5)+line([[45,86],[45,148]],3)+line([[115,86],[115,148]],3);
 if(kind==='pulldown')out+=line([[23,148],[23,3],[140,3],[140,148]],2)+bench(59,109,44);
 if(kind==='wheel')out+=`<circle cx="${p.w1[0]}" cy="${Math.min(139,p.w1[1]+7)}" r="10" fill="#101f32" stroke="#74aaff" stroke-width="3"/>`;
 if(kind==='sliders')out+=`<ellipse cx="${p.f1[0]}" cy="146" rx="12" ry="2" fill="#74aaff"/>`;
 if(kind==='legpress')out+=line([[12,64],[43,127],[78,127]],9)+line([[95,148],[155,46]],4)+line([[118,51],[153,74]],8);
 return out;
}
// Tapered filled limbs keep the diagrams legible at icon size without stick figures.
function demoSegment(a,b,r0,r1,bulge,color){
 const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=dy/l,ny=-dx/l;
 const at=(p,r)=>`${p[0]+nx*r},${p[1]+ny*r}`,mid=[a[0]+dx*.5,a[1]+dy*.5];
 return `<path d="M${at(a,r0)} Q${at(mid,bulge)} ${at(b,r1)} A${r1},${r1} 0 0 1 ${at(b,-r1)} Q${at(mid,-bulge)} ${at(a,-r0)} A${r0},${r0} 0 0 1 ${at(a,r0)}Z" fill="${color}" stroke="#152b40" stroke-width=".6"/>`;
}
function demoLimb(a,b,c,color,leg=false){return demoSegment(a,b,leg?7:4.5,leg?4:3.1,leg?8:5.2,color)+demoSegment(b,c,leg?4:3.1,leg?3.5:2.4,leg?6:4.2,color);}
function demoAthlete(p,style){
 const rear='#8b9fb3',skin='#edf5fc',shirt='#55d7c3';
 const front=Math.abs(p.s[0]-p.p[0])<8,shoulder1=front?[p.s[0]-9,p.s[1]]:p.s,shoulder2=front?[p.s[0]+9,p.s[1]]:p.s;
 let out=demoLimb(p.p,p.k2,p.f2,rear,true)+demoLimb(shoulder2,p.e2,p.w2,rear);
 const [sx,sy]=p.s,[hx,hy]=p.p,dx=hx-sx,dy=hy-sy,l=Math.hypot(dx,dy)||1,nx=dy/l,ny=-dx/l,w=style==='a'?10:12;
 out+=`<path d="M${sx+nx*w},${sy+ny*w} Q${sx+dx*.5+nx*11},${sy+dy*.5+ny*11} ${hx+nx*8},${hy+ny*8} L${hx-nx*8},${hy-ny*8} Q${sx+dx*.5-nx*11},${sy+dy*.5-ny*11} ${sx-nx*w},${sy-ny*w}Z" fill="${shirt}"/>`;
 out+=demoLimb(p.p,p.k1,p.f1,skin,true)+demoLimb(shoulder1,p.e1,p.w1,skin);
 out+=demoLine([[p.f2[0]-4,p.f2[1]],[p.f2[0]+7,p.f2[1]+1]],rear,5)+demoLine([[p.f1[0]-4,p.f1[1]],[p.f1[0]+8,p.f1[1]+1]],skin,5);
 out+=demoLine([p.s,p.h],skin,9)+`<circle cx="${p.h[0]}" cy="${p.h[1]}" r="9.5" fill="${skin}"/>`;
 const neckX=p.s[0]-p.h[0],neckY=p.s[1]-p.h[1],neckLength=Math.hypot(neckX,neckY)||1,faceX=neckY/neckLength,faceY=-neckX/neckLength;
 if(!front)out+=`<path d="M${p.h[0]+faceX*8},${p.h[1]+faceY*8} l${faceX*4+neckX/neckLength*2},${faceY*4+neckY/neckLength*2} l${-faceX*5+neckX/neckLength*3},${-faceY*5+neckY/neckLength*3}Z" fill="${skin}"/>`;
 if(style==='a')out+=`<circle cx="${p.h[0]-faceX*9-neckX/neckLength*4}" cy="${p.h[1]-faceY*9-neckY/neckLength*4}" r="4.7" fill="${skin}"/>`;
 out+=`<circle cx="${p.w1[0]}" cy="${p.w1[1]}" r="4" fill="${skin}"/><circle cx="${p.w2[0]}" cy="${p.w2[1]}" r="3.5" fill="${rear}"/>`;
 return out;
}
function demoForearm(recipe,stage,m){
 const rotation=['pronation','supination'].includes(recipe.key),up=recipe.key==='wrist-flexion',hand=stage?[123,up?59:54]:[128,81];
 let out=`<rect x="13" y="99" width="94" height="9" rx="4" fill="#4d6683"/>`+demoLine([[20,83],[99,83],rotation?[126,83]:hand],'#edf5fc',15);
 if(rotation){const angle=stage?(recipe.key==='pronation'?65:-65):0;out+=`<g transform="translate(128 83) rotate(${angle})"><ellipse rx="13" ry="8" fill="#edf5fc"/><path d="M-18 0h36" stroke="#74aaff" stroke-width="4"/><rect x="-19" y="-9" width="7" height="18" rx="2" fill="#74aaff"/><rect x="12" y="-9" width="7" height="18" rx="2" fill="#74aaff"/></g>`;}
 else if(m.equipment.includes('Resistance Bands'))out+=demoLine([[60,142],hand],'#55d7c3',3);
 else out+=demoLine([[hand[0]-12,hand[1]],[hand[0]+12,hand[1]]],'#74aaff',5)+demoLine([[hand[0]-12,hand[1]-8],[hand[0]-12,hand[1]+8]],'#74aaff',6)+demoLine([[hand[0]+12,hand[1]-8],[hand[0]+12,hand[1]+8]],'#74aaff',6);
 return out;
}
function movementDiagram(m,large=false){
 const known=MOVES[m?.id]||Object.values(MOVES).find(x=>x.name===m?.name);if(!known)return '';
 const recipe=movementDemoRecipe(known);if(!recipe)return '';
 const style=poseStyle(),caption=message('Movement example');
 const oneArm=/single.arm|suitcase/i.test(known.name)||(known.equipment.includes('Kettlebells')&&!/double|two.hand|goblet|halo|thruster|curl|swing|snatch|clean/i.test(known.name)&&recipe.load==='hands');
 const demoPoses=recipe.poses.map(original=>{
  const p=demoPose(original);if(oneArm&&!['turkish','side-plank','copenhagen'].includes(recipe.key)){
   p.e2=[p.s[0]+(p.p[0]-p.s[0])*.55+7,p.s[1]+(p.p[1]-p.s[1])*.55];p.w2=[p.p[0]+9,p.p[1]+8];
   if(recipe.key==='bent-row'){p.e2=[p.p[0]+12,p.p[1]-5];p.w2=[p.k1[0],p.k1[1]-4];}
  }return p;
 });
 const poses=large?demoPoses:[demoPoses.at(-1)];
 const minY=recipe.detail?30:Math.max(-20,Math.floor(Math.min(...demoPoses.flatMap(p=>Object.values(p).map(v=>v[1])))*.93+9-18));
 const top=/top-|wall-panel|pullup|pulldown/.test(recipe.props)?Math.min(0,minY):minY,height=154-top;
 const svgs=poses.map((p,i)=>`<svg viewBox="0 ${top} 160 ${height}" aria-hidden="true" focusable="false"><g transform="translate(5 9) scale(.93)">${recipe.detail?demoForearm(recipe,i,known):demoProps(recipe.props,p)+demoAthlete(p,style)+demoEquipment(known,p,recipe)}</g>${large&&poses.length>1?`<circle cx="146" cy="${top+12}" r="8" fill="#28476a"/><text x="146" y="${top+16}" text-anchor="middle" fill="#d5e7ff" font-size="11" font-family="Arial">${i+1}</text>`:''}</svg>`).join('');
 return `<figure class="movement-demo ${large?'large':''}" data-art-kind="movement" data-movement="${esc(known.id)}" data-recipe="${esc(recipe.key)}" role="img" aria-label="${esc(caption+' · '+translateText(m.name))}">${large?`<figcaption data-no-i18n>${esc(caption)}${poses.length>1?'<span aria-hidden="true">1 → '+poses.length+'</span>':''}</figcaption>`:''}<div class="movement-stages ${poses.length===1?'single':''}">${svgs}</div></figure>`;
}
