'use strict';
// The approved contour style uses white skin, mint tops and contrasting grey sportswear.
// Named references remain explicit when an equipment variant uses a family example.
const CLASSIC_SHEETS=globalThis.DONE20_ART?.sheets||{};
function classicArtwork(m,style=poseStyle()){
 if(!m)return null;const known=MOVES[m.id]||Object.values(MOVES).find(x=>x.name===m.name);if(!known)return null;
 const key=coachingRecipeKey(known),male=style==='b',full=male?'fullB':'fullA',suffix=male?'B':'A';
 const entry=(sheet,row,reference,hold=false)=>CLASSIC_SHEETS[sheet]?{sheet:CLASSIC_SHEETS[sheet],row,reference,hold,key}:null;
 const catalog=globalThis.DONE20_CATALOG?.[known.id];
 if(catalog)return entry(catalog.sheet,male?catalog.b:catalog.a,catalog.reference,catalog.hold);
 // Use the exact approved comparison artwork for these two poses.
 if(['pushup','eccentric-pushup'].includes(key))return entry(male?'fullB':'approved',male?1:0,'Push-ups');
 if(key==='squat')return entry(male?'approved':'fullA',male?1:0,'Bodyweight Squat');
 if(['reverse-lunge','forward-lunge','walking-lunge'].includes(key))return entry(full,2,'Alternating Reverse Lunges');
 if(key==='move-birddog')return entry(full,3,'Bird Dogs');
 if(key==='bridge')return entry(full,4,'Glute Bridge');
 if(key==='halo')return entry('legacy'+suffix,0,'Kettlebell Halo');
 if(key==='pullapart')return entry('legacy'+suffix,1,'Banded Pull-Aparts');
 if(key==='pushdown')return entry('legacy'+suffix,2,'Banded Triceps Pushdowns');
 if(key==='knee-pushup')return entry('push'+suffix,0,'Kneeling Push-ups');
 if(key==='pike')return entry('push'+suffix,1,'Pike Push-ups');
 if(key==='plank-taps')return entry('push'+suffix,2,'Plank Shoulder Taps');
 if(key==='wall-pushup')return entry('push'+suffix,3,'Wall Push-ups');
 if(key==='front-plank')return entry('push'+suffix,4,'Forearm Plank',true);
 if(key==='hipthrust')return entry('hip'+suffix,known.equipment.includes('Sandbag')?0:known.equipment.includes('Dumbbells')?1:known.equipment.includes('Barbell')?2:3,known.name);
 if(['fly-floor','fly-bench'].includes(key))return entry('upperExtra',male?4:0,'Dumbbell Floor Fly');
 if(key==='lateral-raise')return entry('upperExtra',male?5:1,'Dumbbell Lateral Raises');
 if(key==='face-pull')return entry('upperExtra',male?6:2,'Banded Face Pulls');
 if(['triceps-overhead','band-overhead-extension','cable-overhead-extension'].includes(key))return entry('upperExtra',male?7:3,'Dumbbell Overhead Triceps Extension');
 if(key==='floor-press')return entry('upper',male?4:0,'Dumbbell Floor Press');
 if(['standing-overhead','band-overhead'].includes(key))return entry('upper',male?5:1,'Dumbbell Overhead Press');
 if(key==='bent-row')return entry('rowFixed',male?1:0,'Single-Arm Dumbbell Row');
 if(['curl','band-curl','cable-curl'].includes(key))return entry('upper',male?7:3,'Dumbbell Bicep Curls');
 if(key==='rdl')return entry('lower',male?4:0,'Dumbbell Romanian Deadlift');
 if(key==='move-swing')return entry('lower',male?5:1,'Kettlebell Swings');
 if(key==='pulldown')return known.equipment.includes('Pulley')?entry('cablePulldown',male?1:0,'Cable Lat Pulldown'):entry('bandPulldownFixed',male?1:0,'Banded Lat Pulldowns');
 if(known.id==='new-db-suitcase-carry')return entry('suitcaseCarry',male?1:0,known.name);
 if(known.id==='lib-dumbbell-zottman-curl')return entry('zottmanCurl',male?1:0,known.name);
 if(known.id==='new-pullup')return entry('pullup',male?1:0,known.name);
 if(key==='calf')return entry('lower',male?7:3,'Standing Calf Raise');
 if(key==='deadbug')return entry('core',male?4:0,'Dead Bugs');
 if(key==='band-walk')return entry('core',male?5:1,'Lateral Band Walk');
 if(key==='wheel')return entry('core',male?6:2,'Ab Wheel Rollouts');
 if(key==='vup')return entry('core',male?7:3,'V-Ups');
 return null;
}
function classicArtViewport(art,large){
 if(art?.sheet?.frames){
  const all=art.sheet.frames[art.row];if(!all?.length)return '';
  const frames=!large||art.hold?[all[0]]:all,columns=Math.min(frames.length,art.sheet.wrapColumns||frames.length),width=Math.max(...frames.map(box=>box[2])),height=Math.max(...frames.map(box=>box[3])),ratio=width/height,gap=columns===2?28:8,maxWidth=large?(art.sheet.displayHeight||142)*ratio*columns+gap*(columns-1):Math.min(60,48*ratio);
  return `<span class="classic-frame-grid" style="grid-template-columns:repeat(${columns},minmax(0,1fr));gap:${gap}px;max-width:${Math.round(maxWidth)}px">${frames.map(([x,y,w,h],stage)=>`<span class="classic-frame-canvas" data-stage="${frames.length>3?stage+1:''}" style="aspect-ratio:${ratio}"><span class="classic-frame-crop" style="width:${w/width*100}%;height:${h/height*100}%;left:${(width-w)/2/width*100}%;top:${(height-h)/height*100}%"><img class="classic-art-image" src="${art.sheet.src}" alt="" aria-hidden="true" style="width:${art.sheet.width/w*100}%;left:${-x/w*100}%;top:${-y/h*100}%" loading="lazy"></span></span>`).join('')}${large&&columns===2&&!art.sheet.noArrow?'<span class="classic-direction" aria-hidden="true">→</span>':''}</span>`;
 }
 const box=art?.sheet?.rows[art.row];if(!box)return '';
 const [x,y,fullWidth,h]=box,columns=art.sheet.columns||2,w=!large&&art.sheet.singleWidths?.[art.row]?art.sheet.singleWidths[art.row]:art.hold||!large?fullWidth/columns:fullWidth,ratio=w/h;
 const imageStyle=`width:${art.sheet.width/w*100}%;left:${-x/w*100}%;top:${-y/h*100}%;`;
 return `<span class="classic-art-viewport" style="aspect-ratio:${ratio};max-width:${Math.round(large?142*ratio:Math.min(60,48*ratio))}px"><img class="classic-art-image" src="${art.sheet.src}" alt="" aria-hidden="true" style="${imageStyle}" loading="lazy">${large&&!art.hold&&!art.sheet.noArrow&&columns===2?'<span class="classic-direction" aria-hidden="true">→</span>':''}</span>`;
}
function movementStylePreview(style){const art=classicArtwork(MOVES.pushup,style);return art?`<span class="pose-choice-preview">${classicArtViewport(art,false)}</span>`:'';}
function movementIllustration(m,large=false){
 const art=classicArtwork(m),viewport=art&&classicArtViewport(art,large);if(!viewport)return '';
 const caption=message('Movement example'),reference=translateText(art.reference);
 return `<figure class="movement-demo classic-movement ${large?'large':''}" data-art-kind="illustration" data-classic-movement="${esc(m.id||'')}" data-movement="${esc(m.id||'')}" data-reference="${esc(art.reference)}" data-size="${large?'large':'small'}" role="img" aria-label="${esc(caption+' · '+reference)}">${large?`<figcaption data-no-i18n>${esc(caption)}${art.reference!==m.name?` · ${esc(reference)}`:''}</figcaption>`:''}${viewport}</figure>`;
}
