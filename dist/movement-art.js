'use strict';
// The approved contour style uses white skin, mint tops and contrasting grey sportswear.
// Named references remain explicit when an equipment variant uses a family example.
const CLASSIC_SHEETS=globalThis.DONE20_ART?.sheets||{};
function classicArtwork(m,style=poseStyle()){
 if(!m)return null;const known=MOVES[m.id]||Object.values(MOVES).find(x=>x.name===m.name);if(!known)return null;
 const key=coachingRecipeKey(known),male=style==='b',full=male?'fullB':'fullA',suffix=male?'B':'A';
 const entry=(sheet,row,reference,hold=false)=>CLASSIC_SHEETS[sheet]?{sheet:CLASSIC_SHEETS[sheet],row,reference,hold,key}:null;
 if(known.libraryAlias && MOVES[known.libraryAlias])return classicArtwork(MOVES[known.libraryAlias],style);
 const diagram=techniqueDiagrams[known.id];
 if(diagram)return {diagram,reference:known.name,key};
 const catalog=globalThis.DONE20_CATALOG?.[known.id];
 if(catalog){
  const art=entry(catalog.sheet,male?catalog.b:catalog.a,catalog.reference,catalog.hold);
  if(art&&catalog.reverse)art.reverse=true;
  if(art&&catalog.sequence)art.sequence=catalog.sequence[male?1:0];
  return art;
 }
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
 if(art?.diagram)return `<img class="technique-diagram" src="poses/technique/${art.diagram}.svg" alt="" loading="${large?'eager':'lazy'}">`;
 if(art?.sequence){
  const frames=art.sequence.map(([name,row,phase])=>{
   const sheet=CLASSIC_SHEETS[name];
   return {sheet,box:sheet.frames[row][phase]};
  });
  return poseSequence(large?frames:frames.slice(0,1));
 }
 if(art?.sheet?.frames){
  const all=art.reverse?[...art.sheet.frames[art.row]].reverse():art.sheet.frames[art.row];if(!all?.length)return '';
  const frames=!large||art.hold?[all[0]]:all,columns=Math.min(frames.length,art.sheet.wrapColumns||frames.length),width=Math.max(...frames.map(box=>box[2])),height=Math.max(...frames.map(box=>box[3])),ratio=width/height,gap=columns===2?28:8,maxWidth=large?(art.sheet.displayHeight||142)*ratio*columns+gap*(columns-1):Math.min(60,48*ratio);
  return `<span class="classic-frame-grid" style="grid-template-columns:repeat(${columns},minmax(0,1fr));gap:${gap}px;max-width:${Math.round(maxWidth)}px">${frames.map(([x,y,w,h],stage)=>`<span class="classic-frame-canvas" data-stage="${frames.length>3?stage+1:''}" style="aspect-ratio:${ratio}"><span class="classic-frame-crop" style="width:${w/width*100}%;height:${h/height*100}%;left:${(width-w)/2/width*100}%;top:${(height-h)/height*100}%"><img class="classic-art-image" src="${art.sheet.src}" alt="" aria-hidden="true" style="width:${art.sheet.width/w*100}%;left:${-x/w*100}%;top:${-y/h*100}%" loading="${large?'eager':'lazy'}"></span></span>`).join('')}${large&&columns===2&&!art.sheet.noArrow?'<span class="classic-direction" aria-hidden="true">→</span>':''}</span>`;
 }
 const box=art?.sheet?.rows[art.row];if(!box)return '';
 const [x,y,fullWidth,h]=box,columns=art.sheet.columns||2,w=!large&&art.sheet.singleWidths?.[art.row]?art.sheet.singleWidths[art.row]:art.hold||!large?fullWidth/columns:fullWidth,ratio=w/h;
 const imageStyle=`width:${art.sheet.width/w*100}%;left:${-x/w*100}%;top:${-y/h*100}%;`;
 return `<span class="classic-art-viewport" style="aspect-ratio:${ratio};max-width:${Math.round(large?142*ratio:Math.min(60,48*ratio))}px"><img class="classic-art-image" src="${art.sheet.src}" alt="" aria-hidden="true" style="${imageStyle}" loading="${large?'eager':'lazy'}">${large&&!art.hold&&!art.sheet.noArrow&&columns===2?'<span class="classic-direction" aria-hidden="true">→</span>':''}</span>`;
}
function movementStylePreview(style){const art=classicArtwork(MOVES.pushup,style);return art?`<span class="pose-choice-preview">${classicArtViewport(art,false)}</span>`:'';}
function movementIllustration(m,large=false){
 const art=classicArtwork(m),viewport=art&&classicArtViewport(art,large);if(!viewport)return '';
 const caption=message('Movement example'),reference=art.reference===m.name?m.name:message('Base movement');
 return `<figure class="movement-demo classic-movement ${large?'large':''}" data-art-kind="illustration" data-classic-movement="${esc(m.id||'')}" data-movement="${esc(m.id||'')}" data-reference="${esc(art.reference)}" data-size="${large?'large':'small'}" role="img" aria-label="${esc(caption+' · '+m.name+' · '+(poseLabel(m.id)||''))}">${large?`<figcaption data-no-i18n>${esc(caption)}${art.reference!==m.name?` · ${esc(reference)}`:''}</figcaption>`:''}${viewport}${large?poseCue(m.id):""}</figure>`;
}

// Compact technique cues for details that cannot be inferred from two stills.
const poseCues = {
 'lib-band-romanian-deadlift':['The band stretches as you stand up.','De band rekt uit als je opstaat.','La banda se estira al incorporarte.'],
 lunge:['Step back · alternate feet','Stap achteruit · wissel van been','Paso atrás · alterna las piernas'],
 halo:['↻ Around your head · then ↺','↻ Rond je hoofd · daarna ↺','↻ Alrededor de la cabeza · luego ↺'],
 tempo:['↓ 3 s','↓ 3 s','↓ 3 s'],
 pausepush:['Ⅱ Pause at the bottom','Ⅱ Pauzeer onderin','Ⅱ Pausa abajo'],
 'lib-dumbbell-zottman-curl':['At the top ↻ palms down','Bovenaan ↻ handpalmen omlaag','Arriba ↻ palmas hacia abajo'],
 'lib-hollow-body-rocks':['↔ Rock from shoulders to hips','↔ Schommel van schouders naar heupen','↔ Balancéate de los hombros a las caderas'],
 'lib-paused-bodyweight-squat':['Ⅱ Pause at the bottom','Ⅱ Pauzeer onderin','Ⅱ Pausa abajo'],
 'lib-tempo-goblet-squat':['↓ 3 s','↓ 3 s','↓ 3 s'],
 'lib-paused-glute-bridge':['↑ Ⅱ 2 s','↑ Ⅱ 2 s','↑ Ⅱ 2 s'],
 'lib-paused-standing-calf-raise':['↑ Ⅱ 2 s','↑ Ⅱ 2 s','↑ Ⅱ 2 s'],
 'lib-slow-eccentric-calf-raise':['↓ 3 s','↓ 3 s','↓ 3 s'],
 'lib-step-jacks':['One foot stays down · step sideways','Houd één voet aan de grond · stap opzij','Un pie en el suelo · paso lateral'],
 'new-chinup':['Palms facing you','Handpalmen naar je toe','Palmas hacia ti'],
 'new-turkish':['Forearm → hand → knee → stand','Onderarm → hand → knie → staan','Antebrazo → mano → rodilla → de pie']
};
function poseLabel(id){
 const labels=poseCues[id];
 if(!labels)return '';
 const language=currentLanguage();
 return labels[language==='nl'?1:language==='es'?2:0];
}
function poseCue(id){
 const label=poseLabel(id);
 return label?'<span class="pose-cue" data-no-i18n>'+esc(label)+'</span>':'';
}
Object.assign(poseCues,{
 "hydrant": [
  "Knee out to the side",
  "Knie opzij",
  "Rodilla hacia el lado"
 ],
 "lib-banded-quadruped-hip-abduction": [
  "Knee out to the side",
  "Knie opzij",
  "Rodilla hacia el lado"
 ],
 "deadbug": [
  "Left arm + right leg · switch",
  "Linkerarm + rechterbeen · wissel",
  "Brazo izquierdo + pierna derecha · cambia"
 ],
 "birddog": [
  "Left arm + right leg · switch",
  "Linkerarm + rechterbeen · wissel",
  "Brazo izquierdo + pierna derecha · cambia"
 ],
 "lib-arnold-press": [
  "Palms in → rotate out",
  "Handpalmen naar je toe → draai naar buiten",
  "Palmas hacia ti → gira hacia fuera"
 ],
 "lib-cable-external-rotation": [
  "Far hand · rotate away from pulley",
  "Verste hand · draai van de katrol af",
  "Mano más alejada · gira alejándote de la polea"
 ],
 "lib-cable-reverse-grip-pushdown": [
  "Palms up",
  "Handpalmen omhoog",
  "Palmas hacia arriba"
 ],
 "forearm-band-wrist-curl": [
  "Palms up",
  "Handpalmen omhoog",
  "Palmas hacia arriba"
 ],
 "reversecurl": [
  "Palms down",
  "Handpalmen omlaag",
  "Palmas hacia abajo"
 ],
 "lib-band-reverse-curl": [
  "Palms down",
  "Handpalmen omlaag",
  "Palmas hacia abajo"
 ],
 "lib-cable-reverse-curl": [
  "Palms down",
  "Handpalmen omlaag",
  "Palmas hacia abajo"
 ],
 "lib-barbell-reverse-curl": [
  "Palms down",
  "Handpalmen omlaag",
  "Palmas hacia abajo"
 ],
 "forearm-band-wrist-extension": [
  "Palms down",
  "Handpalmen omlaag",
  "Palmas hacia abajo"
 ],
 "lib-forward-lunges": [
  "Step forward → return",
  "Stap vooruit → terug",
  "Paso adelante → vuelve"
 ],
 "lib-dumbbell-forward-lunges": [
  "Step forward → return",
  "Stap vooruit → terug",
  "Paso adelante → vuelve"
 ],
 "lib-walking-lunges": [
  "Step forward → back foot passes through",
  "Stap vooruit → zet je achterste voet voorbij de voorste",
  "Avanza → adelanta el pie de atrás"
 ],
 "lib-dumbbell-walking-lunges": [
  "Step forward → back foot passes through",
  "Stap vooruit → zet je achterste voet voorbij de voorste",
  "Avanza → adelanta el pie de atrás"
 ],
 "dbreverselunge": [
  "Step back → return",
  "Stap achteruit → terug",
  "Paso atrás → vuelve"
 ],
 "lib-kettlebell-reverse-lunge": [
  "Step back → return",
  "Stap achteruit → terug",
  "Paso atrás → vuelve"
 ],
 "lib-sandbag-reverse-lunge": [
  "Step back → return",
  "Stap achteruit → terug",
  "Paso atrás → vuelve"
 ],
 "doublekb-reverselunge": [
  "Step back → return",
  "Stap achteruit → terug",
  "Paso atrás → vuelve"
 ],
 "lib-monster-walk": [
  "↖ ↗ Diagonally forward",
  "↖ ↗ Schuin vooruit",
  "↖ ↗ En diagonal hacia delante"
 ],
 "lib-diagonal-backward-band-walk": [
  "↙ ↘ Diagonally back",
  "↙ ↘ Schuin achteruit",
  "↙ ↘ En diagonal hacia atrás"
 ],
 "lib-kettlebell-suitcase-march": [
  "Left knee ↑ → right knee ↑",
  "Linkerknie ↑ → rechterknie ↑",
  "Rodilla izquierda ↑ → derecha ↑"
 ],
 "lib-dumbbell-suitcase-march": [
  "Left knee ↑ → right knee ↑",
  "Linkerknie ↑ → rechterknie ↑",
  "Rodilla izquierda ↑ → derecha ↑"
 ],
 "lib-high-knee-march": [
  "Left knee ↑ → right knee ↑",
  "Linkerknie ↑ → rechterknie ↑",
  "Rodilla izquierda ↑ → derecha ↑"
 ],
 "lib-dumbbell-farmer-march": [
  "Left knee ↑ → right knee ↑",
  "Linkerknie ↑ → rechterknie ↑",
  "Rodilla izquierda ↑ → derecha ↑"
 ],
 "lib-kettlebell-goblet-march": [
  "Left knee ↑ → right knee ↑",
  "Linkerknie ↑ → rechterknie ↑",
  "Rodilla izquierda ↑ → derecha ↑"
 ],
 "lib-sandbag-bear-hug-march": [
  "Left knee ↑ → right knee ↑",
  "Linkerknie ↑ → rechterknie ↑",
  "Rodilla izquierda ↑ → derecha ↑"
 ],
 "lib-band-resisted-march": [
  "Left knee ↑ → right knee ↑",
  "Linkerknie ↑ → rechterknie ↑",
  "Rodilla izquierda ↑ → derecha ↑"
 ],
 "doublekb-farmermarch": [
  "Left knee ↑ → right knee ↑",
  "Linkerknie ↑ → rechterknie ↑",
  "Rodilla izquierda ↑ → derecha ↑"
 ],
 "doublekb-rackmarch": [
  "Left knee ↑ → right knee ↑",
  "Linkerknie ↑ → rechterknie ↑",
  "Rodilla izquierda ↑ → derecha ↑"
 ],
 "lateral-stepup": [
  "Nearest foot first",
  "Dichtstbijzijnde voet eerst",
  "Primero el pie más cercano"
 ],
 "db-lateral-stepup": [
  "Nearest foot first",
  "Dichtstbijzijnde voet eerst",
  "Primero el pie más cercano"
 ],
 "lib-reverse-crunch": [
  "Curl pelvis off floor",
  "Rol je bekken van de vloer",
  "Eleva la pelvis del suelo"
 ],
 "lib-bent-knee-crunch": [
  "Lift shoulder blades slightly",
  "Til je schouderbladen iets op",
  "Levanta un poco los omóplatos"
 ],
 "lib-wall-triceps-extensions": [
  "Hands fixed · bend elbows",
  "Handen stil · buig ellebogen",
  "Manos fijas · flexiona los codos"
 ],
 "lib-band-pallof-press": [
  "Keep chest forward",
  "Houd je borst naar voren",
  "Pecho al frente"
 ],
 "lib-cable-pallof-press": [
  "Keep chest forward",
  "Houd je borst naar voren",
  "Pecho al frente"
 ],
 "dbseatedcalf": [
  "Heels ↑ · toes down",
  "Hielen ↑ · tenen aan de grond",
  "Talones ↑ · dedos en el suelo"
 ],
 "lib-seated-kettlebell-calf-raise": [
  "Heels ↑ · toes down",
  "Hielen ↑ · tenen aan de grond",
  "Talones ↑ · dedos en el suelo"
 ],
 "lib-single-leg-bent-knee-calf-raise": [
  "Heels ↑ · toes down",
  "Hielen ↑ · tenen aan de grond",
  "Talones ↑ · dedos en el suelo"
 ],
 "lib-squat-to-calf-raise": [
  "Heels ↑ · toes down",
  "Hielen ↑ · tenen aan de grond",
  "Talones ↑ · dedos en el suelo"
 ],
 "lib-alternating-dumbbell-curl": [
  "Alternate arms",
  "Wissel van arm",
  "Alterna los brazos"
 ],
 "lib-alternating-dumbbell-overhead-press": [
  "Alternate arms",
  "Wissel van arm",
  "Alterna los brazos"
 ],
 "doublekb-alternatingpress": [
  "Alternate arms",
  "Wissel van arm",
  "Alterna los brazos"
 ],
 "lib-alternating-dumbbell-floor-press": [
  "Alternate arms",
  "Wissel van arm",
  "Alterna los brazos"
 ],
 "lib-eccentric-push-ups": [
  "Lower slowly → reset on knees",
  "Zak langzaam → terug via je knieën",
  "Baja despacio → vuelve de rodillas"
 ],
 "lib-staggered-push-ups": [
  "One hand further forward",
  "Eén hand verder naar voren",
  "Una mano más adelantada"
 ],
 "lib-hand-release-push-ups": [
  "Lift both hands briefly",
  "Til beide handen kort op",
  "Levanta ambas manos un instante"
 ]
});

function poseSequence(frames){
 const cells=frames.map(({sheet,box:[x,y,w,h]},i)=>
  '<span class="classic-frame-canvas" data-stage="'+(i+1)+'"><span class="classic-frame-crop" style="inset:auto 0 0;aspect-ratio:'+w+'/'+h+';width:100%;max-width:'+Math.round(168*w/h)+'px"><img class="classic-art-image" alt="" src="'+sheet.src+'" style="width:'+sheet.width/w*100+'%;left:'+-x/w*100+'%;top:'+-y/h*100+'%"></span></span>');
 return '<span class="classic-frame-grid pose-sequence" style="grid-template-columns:repeat('+Math.min(frames.length,frames.length===4?2:3)+',minmax(0,1fr))">'+cells.join('')+'</span>';
}

const techniqueDiagrams={
 "lib-forward-lunges": "forward",
 "lib-dumbbell-forward-lunges": "forward",
 "lib-walking-lunges": "walk",
 "lib-dumbbell-walking-lunges": "walk",
 "lib-monster-walk": "out",
 "lib-diagonal-backward-band-walk": "back",
 "bandpush": "grip",
 "lib-arnold-press": "rotate",
 "new-db-bench-fly": "fly",
 "lib-barbell-floor-press": "bar",
 "lib-band-overhead-press": "band",
 "lib-dumbbell-scaption-raise": "raise",
 "doublekb-alternatingpress": "alt",
 "doublekb-ohp": "pair",
 "doublekb-rdl": "hinge",
 "lib-kettlebell-kickstand-romanian-deadlift": "hinge"
};
Object.assign(poseCues,{
 "lib-forward-lunges": [
  "Step forward → return to start",
  "Stap vooruit → terug naar de start",
  "Paso adelante → vuelve al inicio"
 ],
 "lib-dumbbell-forward-lunges": [
  "Step forward → return to start",
  "Stap vooruit → terug naar de start",
  "Paso adelante → vuelve al inicio"
 ],
 "lib-walking-lunges": [
  "Step forward → bring the back leg through",
  "Stap vooruit → stap door met je achterste been",
  "Paso adelante → avanza con la pierna de atrás"
 ],
 "lib-dumbbell-walking-lunges": [
  "Step forward → bring the back leg through",
  "Stap vooruit → stap door met je achterste been",
  "Paso adelante → avanza con la pierna de atrás"
 ],
 "lib-monster-walk": [
  "Short diagonal steps forward",
  "Kleine stappen schuin vooruit",
  "Pasos cortos en diagonal hacia delante"
 ],
 "lib-diagonal-backward-band-walk": [
  "Short diagonal steps backward",
  "Kleine stappen schuin achteruit",
  "Pasos cortos en diagonal hacia atrás"
 ],
 "bandpush": [
  "Band below neck · secure both grips",
  "Band onder je nek · houd beide grepen stevig vast",
  "Banda bajo el cuello · sujeta bien ambos mangos"
 ],
 "lib-arnold-press": [
  "Rotate palms from facing you to facing forward",
  "Draai je handpalmen van je af tijdens het drukken",
  "Gira las palmas hacia delante al subir"
 ],
 "new-db-bench-fly": [
  "On a bench · open in an arc, then close",
  "Op een bank · open in een boog en sluit weer",
  "En banco · abre en arco y vuelve a cerrar"
 ],
 "lib-barbell-floor-press": [
  "Arms touch the floor → press the bar up",
  "Bovenarmen op de vloer → druk de stang omhoog",
  "Brazos en el suelo → empuja la barra hacia arriba"
 ],
 "lib-band-overhead-press": [
  "Stand on band · press both ends up",
  "Sta op de band · druk beide uiteinden omhoog",
  "Pisa la banda · eleva ambos extremos"
 ],
 "lib-dumbbell-scaption-raise": [
  "Raise diagonally forward · thumbs up",
  "Hef schuin naar voren · duimen omhoog",
  "Eleva en diagonal hacia delante · pulgares arriba"
 ],
 "doublekb-alternatingpress": [
  "One bell up · the other stays racked",
  "Eén omhoog · de andere blijft bij je schouder",
  "Sube una pesa · la otra queda en el hombro"
 ],
 "doublekb-ohp": [
  "Press both bells together",
  "Druk beide kettlebells tegelijk omhoog",
  "Eleva las dos pesas a la vez"
 ],
 "doublekb-rdl": [
  "Hips back · bells close to legs",
  "Heupen naar achteren · houd de gewichten dicht bij je benen",
  "Cadera atrás · pesas cerca de las piernas"
 ],
 "lib-kettlebell-kickstand-romanian-deadlift": [
  "Back toes for balance · hinge over front hip",
  "Achterste tenen voor balans · buig vanuit je voorste heup",
  "Apoya la punta del pie trasero · flexiona la cadera delantera"
 ],
 "new-back-squat": [
  "Bar across upper back · keep neck clear",
  "Stang op de bovenrug · houd je nek vrij",
  "Barra en la espalda alta · evita el cuello"
 ],
 "new-front-squat": [
  "Bar across front of shoulders · elbows high",
  "Stang vóór op je schouders · ellebogen hoog",
  "Barra por delante de los hombros · codos altos"
 ],
 "doublekb-frontsquat": [
  "One weight at each shoulder",
  "Eén gewicht bij elke schouder",
  "Una pesa en cada hombro"
 ],
 "lib-dumbbell-front-squat": [
  "One weight at each shoulder",
  "Eén gewicht bij elke schouder",
  "Una pesa en cada hombro"
 ],
 "lib-kettlebell-sumo-squat": [
  "Wide stance · weight between legs",
  "Brede stand · gewicht tussen je benen",
  "Pies separados · pesa entre las piernas"
 ],
 "lib-dumbbell-sumo-squat": [
  "Wide stance · weight between legs",
  "Brede stand · gewicht tussen je benen",
  "Pies separados · pesa entre las piernas"
 ],
 "sumosquat": [
  "Wide stance · toes slightly out",
  "Brede stand · tenen iets naar buiten",
  "Pies separados · puntas hacia fuera"
 ],
 "dbreverselunge": [
  "One weight at each side",
  "Aan elke kant één gewicht",
  "Una pesa a cada lado"
 ],
 "doublekb-reverselunge": [
  "One weight at each side",
  "Aan elke kant één gewicht",
  "Una pesa a cada lado"
 ],
 "doublekb-calf": [
  "One weight at each side",
  "Aan elke kant één gewicht",
  "Una pesa a cada lado"
 ],
 "lib-kettlebell-reverse-lunge": [
  "Hold load against chest",
  "Houd het gewicht tegen je borst",
  "Carga contra el pecho"
 ],
 "lib-sandbag-reverse-lunge": [
  "Hold load against chest",
  "Houd het gewicht tegen je borst",
  "Carga contra el pecho"
 ],
 "lib-sandbag-standing-calf-raise": [
  "Hold load against chest",
  "Houd het gewicht tegen je borst",
  "Carga contra el pecho"
 ],
 "closepush": [
  "Hands at shoulder width · elbows close",
  "Handen op schouderbreedte · ellebogen langs je lichaam",
  "Manos a la anchura de los hombros · codos cerca del cuerpo"
 ],
 "stiff": [
  "Keep knees softly unlocked",
  "Houd je knieën licht gebogen",
  "Rodillas ligeramente flexionadas"
 ],
 "heelsbridge": [
  "Dig heels in · toes up",
  "Druk je hielen in de vloer · tenen omhoog",
  "Apoya los talones · puntas arriba"
 ],
 "kickstand": [
  "Back toes for balance",
  "Achterste tenen voor balans",
  "Apoya la punta del pie trasero"
 ],
 "dbcalf": [
  "Weight at your side",
  "Gewicht naast je lichaam",
  "Peso al lado del cuerpo"
 ],
 "kbcalf": [
  "Weight at your side",
  "Gewicht naast je lichaam",
  "Peso al lado del cuerpo"
 ],
 "lib-paused-bodyweight-squat": [
  "Pause at the bottom",
  "Pauzeer onderin",
  "Pausa abajo"
 ],
 "lib-paused-glute-bridge": [
  "Pause at the top for 2 seconds",
  "Pauzeer bovenaan 2 seconden",
  "Pausa arriba 2 segundos"
 ]
});
