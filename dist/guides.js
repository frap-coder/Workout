'use strict';
// Structured coaching shared by the workout, picker and movement examples.
// Exact IDs avoid applying a movement's instructions to a different variant.
// Each entry: IDs, quick cue, start, three steps, two common mistakes, easier option.
const EXERCISE_GUIDES=[
 [['squat','dbsquat','goblet'],'Keep your heels down and let your knees follow your toes.','Stand with feet about shoulder-width apart. Hold any goblet weight close to your chest.',['Bend your knees and hips together.','Lower through a comfortable range with your whole foot on the floor.','Push through your feet to stand tall.'],['Do not let your knees collapse inward.','Do not force extra depth by lifting your heels.'],'Use a shallower bodyweight squat near a stable support.'],
 [['rdl','kbrdl'],'Push your hips back and keep the weight close to your legs.','Stand with slightly bent knees and the weight in front of your thighs.',['Push your hips backward with only a small knee bend.','Lower until you feel tension behind your thighs and can still keep your back steady.','Bring your hips forward to stand upright.'],['Do not turn the movement into a deep squat.','Stop before your back rounds; reaching the floor is not the goal.'],'Practice moving your hips backward without a weight first.'],
 [['bodyhinge'],'Move from your hips while keeping your back steady.','Stand with feet hip-width apart and knees slightly bent.',['Push your hips backward.','Tip your torso forward only as far as you can keep your back steady.','Bring your hips forward and stand tall.'],['Do not round your back to reach lower.','Avoid leaning backward at the top.'],'Use a smaller range and practice slowly.'],
 [['dbpress','kbpress'],'Lower gently to the floor, then press without bouncing.','Lie on your back with bent knees and feet flat. Hold the weight above your chest, wrists over elbows.',['Lower slowly with elbows comfortably angled away from your torso.','Let the upper arm touch the floor gently.','Press up; for the one-arm version, complete the target on each side.'],['Do not bounce your upper arms off the floor.','Avoid bending your wrists backward.'],'Choose a lighter weight.'],
 [['ohp','kbohp'],'Press overhead without leaning back.','Stand with feet hip-width apart. Hold the weights at shoulder level, with wrists above elbows. For the one-arm version, hold one weight.',['Press the weight upward until your arm is nearly straight, keeping your body upright.','Keep your body upright, gently tighten your abdominal muscles and keep breathing.','Lower slowly to shoulder level; complete both sides for a per-side target.'],['Do not arch your lower back to push the weight up.','Do not force a painful overhead range.'],'Use a lighter weight and a comfortable range.'],
 [['kneepush'],'Keep a straight line from your knees to your shoulders.','Place hands slightly wider than shoulders and knees on the floor, hips in line with your torso.',['Bend your elbows to lower your chest.','Keep your trunk steady as you approach the floor.','Push through your hands to return.'],['Do not leave your hips behind as your chest lowers.','Avoid flaring elbows straight out to the sides.'],'Try wall press-ups.'],
 [['pushup'],'Lower your whole body together and push back up.','Place hands slightly wider than shoulders and balance on your toes, body in a straight line.',['Bend your elbows and lower your chest with control.','Keep your hips in line with shoulders and ankles.','Push through your hands to return.'],['Do not let your lower back sag.','Do not lead with your head.'],'Use kneeling push-ups or wall press-ups.'],
 [['dbrow','kbrow'],'Draw your elbow toward your hip without twisting.','Hinge at the hips with a steady back. Hold the weight in one hand; use stable support with the other if needed.',['Pull the weight toward your hip, elbow close to your body.','Pause briefly without rotating your torso.','Lower slowly, then complete the target on the other side.'],['Do not jerk the weight upward with your whole body.','Avoid shrugging your shoulder toward your ear.'],'Reduce the weight and use stable support.'],
 [['curl'],'Keep your upper arms still and lower slowly.','Stand tall with a weight in each hand, palms forward and elbows near your sides.',['Bend your elbows to lift the weights.','Keep your torso still as the weights approach your shoulders.','Lower with control to the start.'],['Do not swing your back to lift the weights.','Avoid letting your elbows drift forward.'],'Use lighter weights.'],
 [['triceps','dbextension','kbtri'],'Keep your upper arms steady while your elbows bend.','Hold one light weight securely with both hands overhead. Keep ribs down and feet steady.',['Bend your elbows to lower the weight behind your head.','Stop at a comfortable depth with upper arms steady.','Straighten your elbows to lift the weight again.'],['Do not arch your back to lift the weight.','Avoid a weight you cannot hold securely overhead.'],'Start with a lighter weight.'],
 [['lateral'],'Lift light weights out to the sides without shrugging.','Stand tall with light weights by your sides and elbows softly bent.',['Raise your arms out to the sides.','Stop at or below shoulder height in a comfortable range.','Lower slowly without swinging.'],['Do not shrug to raise the weights.','Avoid using momentum from your legs or torso.'],'Practice without weights first.'],
 [['bridge'],'Lift your hips without arching your lower back.','Lie on your back with bent knees and feet flat, about hip-width apart.',['Gently brace and press through your feet.','Lift your hips until shoulders, hips and knees form a comfortable line.','Lower your hips slowly to the floor.'],['Do not lift higher by arching your back.','Do not let your knees fall inward.'],'Use a smaller lifting range.'],
 [['sideleg'],'Lift the top leg while keeping your hips stacked.','Lie on your side with your head supported and hips stacked. Bend the lower leg for balance if needed.',['Keep the top leg straight and lift it gently.','Stop before your pelvis rolls backward.','Lower slowly, then complete the target on the other side.'],['Do not roll your torso backward.','Do not swing your leg upward.'],'Lift through a smaller range.'],
 [['calf','dbcalf','kbcalf','singlecalf'],'Rise onto the balls of your feet and lower your heels slowly.','Stand on a flat floor near stable support. Use it for balance and hold any weight securely.',['Raise your heels by pressing through the balls of your feet.','Pause briefly with ankles steady.','Lower slowly; for the single-leg version, complete both sides.'],['Do not bounce at the bottom.','Avoid rolling onto the outside edges of your feet.'],'Use both legs, no added weight and stable support.'],
 [['deadbug'],'Reach opposite arm and leg away while keeping your lower back steady.','Lie on your back with arms pointing up and hips and knees bent to about right angles.',['Gently brace while breathing normally.','Reach one arm and the opposite leg away; stop before your back arches.','Return to the start and switch sides.'],['Do not let your lower back lift as you reach.','Avoid rushing the change of sides.'],'Move one leg at a time and shorten the reach.'],
 [['birddog'],'Reach long without lifting your arm or leg too high.','Start on hands and knees, hands under shoulders and knees under hips.',['Gently brace your trunk.','Reach one arm forward and the opposite leg backward, hips level.','Return slowly, then switch sides.'],['Do not twist your pelvis toward the ceiling.','Do not arch your back to lift your leg higher.'],'Move just one arm or one leg at a time.'],
 [['plank'],'Keep a steady body line and breathe throughout the hold.','Place forearms on the floor, elbows under shoulders. Extend your legs and balance on your toes.',['Gently brace and lift your hips into line.','Hold while breathing steadily.','Lower your knees when you can no longer keep the position.'],['Do not let your hips sag.','Do not hold your breath to extend the hold.'],'Rest your knees on the floor and use a shorter hold.'],
 [['prone'],'Lift your bent arms gently; keep your neck relaxed.','Lie face down with forehead comfortably supported and elbows bent into a W.',['Keep chest and hips resting on the floor.','Lift hands and elbows slightly, gently drawing shoulder blades together.','Lower slowly and relax before repeating.'],['Do not lift your chest by arching your back.','Avoid pulling shoulders toward your ears.'],'Use a very small lift without added weight.'],
 [['pronet'],'Lift your arms gently out to the sides without shrugging.','Lie face down with forehead supported and arms out to the sides in a T.',['Keep your trunk resting on the floor.','Lift your arms slightly, gently drawing shoulder blades together.','Lower slowly to the floor.'],['Do not arch your back to lift higher.','Avoid shrugging shoulders toward your ears.'],'Reduce the lifting range and use no added weight.'],
 [['reverseangel'],'Sweep your arms slowly through a comfortable range.','Lie face down with forehead supported and arms alongside your body.',['Keep your torso resting on the floor.','Gently lift and sweep your arms toward overhead only as far as comfortable.','Sweep your arms back toward your sides with control.'],['Do not force a painful shoulder range.','Avoid lifting your chest to compensate.'],'Use a smaller sweep and keep the movement slow.']
];
EXERCISE_GUIDES.push(
 [['new-farmer-carry','kb-farmer-carry'],'Walk tall with one weight in each hand.','Clear a short walking route. Stand between two weights and lift them with a controlled hip hinge.',['Stand upright with arms by your sides and shoulders relaxed.','Walk with small, controlled steps while keeping your body steady.','Stop, then lower the weights with control. Log seconds walked.'],['Do not rush or let the weights swing.','Do not carry weights that make you lose your grip or posture.'],'Use lighter weights or a shorter walking interval.'],
 [['new-db-suitcase-carry','kb-suitcase-carry'],'Carry one weight without leaning to either side.','Hold one weight beside your body and stand tall on a clear walking route.',['Walk slowly while keeping both shoulders level.','Keep breathing and resist leaning toward or away from the weight.','Stop and lower the weight; repeat on the other side.'],['Do not shrug the loaded shoulder.','Do not lean sideways to make the weight easier to carry.'],'Use a lighter weight and a shorter route.'],
 [['lib-dumbbell-suitcase-march','lib-kettlebell-suitcase-march'],'March on the spot with one weight by your side.','Stand tall with one weight beside your body and enough space to lift each knee.',['Lift one knee without leaning or twisting.','Lower the foot gently and alternate legs.','After the target steps, change the hand holding the weight and repeat.'],['Do not lean toward the weight.','Avoid lifting your knee so high that you lose balance.'],'Use less weight or lift each foot only slightly.'],
 [['lib-dumbbell-farmer-march','doublekb-farmermarch'],'March slowly with one weight in each hand.','Stand tall with a securely held weight by each side.',['Lift one foot while keeping your shoulders level.','Put it down gently, then lift the other foot.','Keep alternating at a steady pace and count each knee lift once.'],['Do not swing the weights.','Avoid leaning backward as your knee rises.'],'Use lighter weights and smaller knee lifts.'],
 [['doublekb-rackmarch'],'Keep both kettlebells steady at your shoulders as you march.','Bring two light kettlebells into a front-rack position you already know, elbows close to your body.',['Stand upright and breathe steadily.','Alternate small knee lifts without leaning backward.','Stop and lower the kettlebells under control.'],['Do not rest the weights on bent-back wrists.','Do not arch your lower back to hold the weights up.'],'Use a lighter suitcase march instead.'],
 [['lib-kettlebell-goblet-march','lib-sandbag-bear-hug-march'],'Hold the weight close as you march on the spot.','Hold a kettlebell at your chest or hug a sandbag securely in front of your torso.',['Stand tall and gently tighten your abdominal muscles.','Lift and lower one knee, then the other, without leaning backward.','Keep the weight close and count each knee lift once.'],['Do not lean back to balance the weight.','Do not hold your breath.'],'Choose a lighter weight or march without a weight.'],
 [['swing'],'Drive the kettlebell with your hips, not your arms.','Place one kettlebell in front of you. Hinge at the hips and take a secure two-handed grip.',['Guide the bell backward between your legs with a steady back.','Extend your hips to let the bell float forward to about chest height.','Let the bell return into a hip hinge; finish by parking it under control.'],['Do not lift the bell by pulling with your shoulders.','Do not lean backward at the top or turn the swing into a deep squat.'],'Practice a kettlebell deadlift before adding the swinging motion.'],
 [['snatch'],'Guide the dumbbell close to your body and finish stable overhead.','Use one light dumbbell and a one-arm snatch technique you already know. Stand with clear space overhead.',['From a controlled hip hinge, extend your hips and knees to accelerate the weight.','Guide the dumbbell close to your body and finish with a stable arm overhead.','Lower under control using your familiar return path, then complete both sides.'],['Do not throw the weight far away from your body.','Do not continue if you cannot control the overhead position.'],'Use a light dumbbell high pull and practice the overhead position separately.'],
 [['kb-snatch','doublekb-snatch'],'Keep the bell close and guide your hand smoothly through the handle.','Use light kettlebells and a snatch technique you already know. The double version uses one bell in each hand.',['From a controlled backswing, extend your hips to drive the bell upward.','Guide your hand through the handle so the bell settles gently into a stable overhead position.','Lower using your familiar controlled return path; complete both sides for a per-side target.'],['Do not let the bell flip over and strike your forearm.','Do not force the double version before you control the single-bell version.'],'Practice a controlled swing and clean with a lighter bell first.'],
 [['clean'],'Bring the kettlebell to your shoulder before pressing it overhead.','Use one light kettlebell and a clean technique you already know. Keep the area overhead clear.',['Use your hips to bring the bell close to your body into a stable rack at your shoulder.','Pause in the rack, then press overhead without leaning backward.','Lower to the rack and return under control; one complete clean and press is one rep.'],['Do not let the bell slam onto your wrist or forearm.','Do not arch your back to finish the press.'],'Practice the clean and the light overhead press separately.'],
 [['kb-clean-jerk','doublekb-clean-jerk'],'Settle into the rack before using your legs to drive overhead.','Use light kettlebells and a clean-and-jerk technique you already know. The double version uses one bell in each hand.',['Clean the bell into a stable rack position at your shoulder.','Make a small upright knee dip, drive with your legs and dip under to receive the bell overhead.','Stand tall, then lower to the rack and return under control; one complete clean and jerk is one rep.'],['Do not start the jerk from an unstable rack.','Do not continue if you cannot receive and lower the bell with control.'],'Practice the clean and a light push press separately.'],
 [['thruster','doublekb-thruster'],'Stand from the squat and continue into an overhead press.','Hold dumbbells or two kettlebells at shoulder level with wrists steady and feet about shoulder-width apart.',['Squat through a comfortable depth with your whole foot on the floor.','Stand up and use the leg drive to help press the weights overhead.','Lower to shoulder level before beginning the next squat.'],['Do not press while you are still at the bottom of the squat.','Do not lean backward to finish overhead.'],'Practice a light goblet squat and overhead press separately.']
);

// Editorial movement recipes: setup, three phases, mistakes and regression.
// Variant notes retain the exact catalog instructions (grip, tempo, rack and sidedness).
const COACHING_RECIPES={
 "floor-press": {
  "start": "Lie on your back with knees bent and feet flat. Position the weight above your chest with wrists above elbows.",
  "steps": [
   "Bend your elbows to lower the weight slowly.",
   "Let your upper arms touch the floor gently without bouncing.",
   "Press back up with wrists steady; put the weight down under control when finished."
  ],
  "mistakes": [
   "Do not let your wrists bend backward or your shoulders roll forward.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose a lighter weight or a wall push-up if you cannot position the weight safely."
 },
 "bench-press": {
  "start": "Use a stable exercise bench and plant your feet. For a barbell, set rack safety arms before unracking. Position the weight above your chest.",
  "steps": [
   "Bend your elbows to lower through a comfortable chest-press range.",
   "Keep wrists above elbows and shoulders supported on the bench.",
   "Press up without bouncing, then return the weight safely to its supports."
  ],
  "mistakes": [
   "Do not use a barbell without a safe way to stop or rack the load.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter dumbbells or a floor press instead."
 },
 "standing-chest-press": {
  "start": "Stand in a staggered stance facing away from a secure chest-height band anchor or cable pulley. Hold the handles near your chest.",
  "steps": [
   "Press your hands forward while keeping your trunk upright.",
   "Keep shoulders relaxed and avoid twisting or leaning forward.",
   "Bend the elbows slowly to return the handles beside your chest."
  ],
  "mistakes": [
   "Do not let the band or cable pull your arms far behind your torso.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter band tension or a smaller pressing range."
 },
 "pushup": {
  "start": "Place hands on the floor just wider than shoulders. Extend your legs and make a steady line from head to heels.",
  "steps": [
   "Bend your elbows to lower your chest through a comfortable range.",
   "Keep shoulders, hips and ankles moving together.",
   "Press through your hands to return without locking the elbows forcefully."
  ],
  "mistakes": [
   "Do not let your lower back sag or your head lead the movement.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use kneeling push-ups or a stable raised surface."
 },
 "pike": {
  "start": "Place hands and feet on the floor with hips raised in an inverted V. Keep the space in front of your head clear.",
  "steps": [
   "Bend the elbows to lower your head toward the floor slightly in front of your hands.",
   "Keep weight supported through the hands; do not rest on your head.",
   "Press through the hands to return to the raised-hip position."
  ],
  "mistakes": [
   "Do not drop your head onto the floor or force a painful shoulder range.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose a wall push-up or a light overhead press you can control."
 },
 "wall-pushup": {
  "start": "Face a sturdy wall and place your hands at about chest height. Step back until your body forms a straight supported line.",
  "steps": [
   "Bend the elbows and bring your chest toward the wall.",
   "Keep your hips in line rather than folding at the waist.",
   "Press through your hands to return, keeping feet planted."
  ],
  "mistakes": [
   "Do not push against a surface that can move or let your shoulders shrug.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Stand closer to the wall to reduce the load."
 },
 "incline-pushup": {
  "start": "Place your hands on a sturdy, secured raised surface and step your feet back into a straight body line.",
  "steps": [
   "Bend the elbows to lower your chest toward the surface.",
   "Keep the surface steady and your hips in line with shoulders and heels.",
   "Push through your hands to return with control."
  ],
  "mistakes": [
   "Do not use a chair or table that can slide or tip.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a higher secured surface or a wall push-up."
 },
 "knee-pushup": {
  "start": "Place hands on the floor and rest on your knees, with a straight line from knees through hips to shoulders.",
  "steps": [
   "Bend the elbows to lower your chest.",
   "Keep hips moving with your chest rather than sitting backward.",
   "Push through the hands to return."
  ],
  "mistakes": [
   "Do not leave your hips behind or flare the elbows straight sideways.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use wall push-ups or a shallower controlled range."
 },
 "eccentric-pushup": {
  "start": "Start in a high plank with hands just wider than shoulders and a straight body line.",
  "steps": [
   "Lower the whole body slowly toward the floor.",
   "Keep your trunk steady throughout the lowering phase.",
   "Set your knees down to return to the top, then reset your body line."
  ],
  "mistakes": [
   "Do not collapse onto the floor once the lowering becomes difficult.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Lower from your knees or against a higher stable surface."
 },
 "standing-overhead": {
  "start": "Stand with feet steady and hold the weight at shoulder level. Keep wrists supported above the elbows.",
  "steps": [
   "Press the weight upward through a comfortable overhead range.",
   "Keep your trunk upright without leaning backward or shrugging forcefully.",
   "Lower slowly to shoulder level and set the weight down under control."
  ],
  "mistakes": [
   "Do not arch your lower back to finish the press.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter weight and stop below any painful range."
 },
 "seated-overhead": {
  "start": "Sit upright on a stable seat with feet planted. Hold the weights at shoulder height with wrists above elbows.",
  "steps": [
   "Press the weights upward without pushing your head forward.",
   "Keep your torso steady and avoid leaning backward.",
   "Lower slowly to shoulder height before the next repetition."
  ],
  "mistakes": [
   "Do not use a seat that can roll or tip.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter weights or a comfortable partial pressing range."
 },
 "z-press": {
  "start": "Sit on the floor with legs extending comfortably in front and the weights at shoulder height. Sit tall without forcing your hamstrings.",
  "steps": [
   "Press the weights overhead while keeping your torso upright.",
   "Keep your ribs controlled and avoid leaning backward.",
   "Lower to shoulder height and put the weights down safely."
  ],
  "mistakes": [
   "Do not force an upright position if your back rounds or your hips are uncomfortable.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter seated press on a stable bench with feet planted."
 },
 "half-kneeling-press": {
  "start": "Kneel on one knee with the opposite foot planted in front. Hold one weight at shoulder level and keep your hips facing forward.",
  "steps": [
   "Press the weight overhead through a comfortable range.",
   "Keep your trunk upright without side-bending or rotating.",
   "Lower to shoulder level, then change sides for the target on the other arm."
  ],
  "mistakes": [
   "Do not arch your back or let the front knee fall inward.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use less weight or a standing single-arm press if kneeling is uncomfortable."
 },
 "band-overhead": {
  "start": "Stand securely on the middle of a long band and hold its ends at shoulder height. Check that the band cannot slip.",
  "steps": [
   "Press the hands overhead against gentle band tension.",
   "Keep wrists steady and avoid arching your back.",
   "Lower the hands slowly to shoulder height while maintaining control."
  ],
  "mistakes": [
   "Do not use a damaged band or let it slip from under your feet.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter or longer band and a shorter comfortable range."
 },
 "lateral-raise": {
  "start": "Stand tall with light resistance beside your body and elbows softly bent. For a cable, start with a low pulley beside you.",
  "steps": [
   "Raise your arms out to the sides through a comfortable range.",
   "Stop at or below shoulder height with shoulders relaxed.",
   "Lower slowly without swinging your trunk."
  ],
  "mistakes": [
   "Do not shrug or use momentum to lift the weight.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter resistance or practise the movement without weights."
 },
 "front-raise": {
  "start": "Stand tall with light resistance in front of your thighs and elbows softly bent.",
  "steps": [
   "Raise your arms forward through a comfortable range.",
   "Stop at or below shoulder height without leaning backward.",
   "Lower slowly to the starting position."
  ],
  "mistakes": [
   "Do not swing your back or force the shoulders above a comfortable height.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use less resistance or lift through a smaller range."
 },
 "pullapart": {
  "start": "Stand tall holding a light band in front of your chest with arms extended and elbows softly bent.",
  "steps": [
   "Move your hands apart to stretch the band across your chest.",
   "Keep shoulders down and ribs steady as the arms open.",
   "Bring the hands back slowly without releasing the band tension suddenly."
  ],
  "mistakes": [
   "Do not arch your back or lift your shoulders toward your ears.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter band or begin with your hands farther apart."
 },
 "triceps-overhead": {
  "start": "Stand with feet steady and hold the weight securely overhead, keeping upper arms beside your head.",
  "steps": [
   "Bend the elbows to lower the weight behind your head through a comfortable range.",
   "Keep the upper arms steady and your ribs controlled.",
   "Straighten the elbows to return, then set the weight down safely."
  ],
  "mistakes": [
   "Do not arch your back or use a weight you cannot position securely.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose a lighter load or a light pushdown instead."
 },
 "band-overhead-extension": {
  "start": "Use a rated low band anchor behind you and face away from it. Bring your hands overhead with elbows bent and take a steady stance.",
  "steps": [
   "Straighten your elbows against the band tension.",
   "Keep upper arms steady beside your head and avoid leaning backward.",
   "Bend the elbows slowly to return through a comfortable range."
  ],
  "mistakes": [
   "Do not use an insecure anchor or let the band pull you off balance.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter band tension or choose a high-anchor pushdown."
 },
 "cable-overhead-extension": {
  "start": "Face away from a high pulley in a steady split stance, holding the attachment behind your head with elbows bent.",
  "steps": [
   "Straighten the elbows to move your hands forward and overhead.",
   "Keep upper arms steady and ribs controlled.",
   "Bend the elbows slowly to return without letting the stack crash."
  ],
  "mistakes": [
   "Do not lean your whole body into the movement or force the shoulders.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Reduce the cable load or choose a pushdown."
 },
 "pushdown": {
  "start": "Face a secure high band anchor or high pulley. Hold the attachment with elbows bent near your sides.",
  "steps": [
   "Straighten the elbows to press the hands down.",
   "Keep upper arms still and wrists aligned with your forearms.",
   "Bend the elbows slowly to return without swinging your torso."
  ],
  "mistakes": [
   "Do not use bodyweight or shoulder movement to force the attachment down.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter resistance and a smaller controlled elbow range."
 },
 "bent-row": {
  "start": "Stand with feet steady and knees softly bent. Hinge at your hips and hold the resistance below your shoulders with a steady back.",
  "steps": [
   "Draw your elbows backward to bring the weight toward your lower ribs.",
   "Keep your torso still and avoid twisting or shrugging.",
   "Lower slowly until your arms extend comfortably."
  ],
  "mistakes": [
   "Do not jerk the weight up with your back.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use less resistance or a supported single-arm row."
 },
 "seated-row": {
  "start": "Sit with feet securely supported and knees softly bent. Hold the low cable handle or securely positioned band with arms reaching forward.",
  "steps": [
   "Draw the elbows back toward your lower ribs.",
   "Keep your torso upright and shoulders relaxed.",
   "Extend the arms slowly without rounding your back or releasing tension suddenly."
  ],
  "mistakes": [
   "Do not lean backward to pull or let a band slip from your feet.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter resistance and keep a shorter controlled reach."
 },
 "standing-row": {
  "start": "Face a secure chest-height anchor or pulley and take a stable stance.",
  "steps": [
   "Pull the attachment toward your torso by drawing the elbows backward.",
   "Keep your hips facing forward and avoid leaning backward.",
   "Extend the arms slowly to return without shrugging."
  ],
  "mistakes": [
   "Do not twist your trunk or rely on momentum.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter resistance and a smaller pulling range."
 },
 "inverted-row": {
  "start": "Use a fixed low bar rated for bodyweight rows. Hold it with heels on the floor and your body in a straight supported line.",
  "steps": [
   "Bend the elbows to pull your chest toward the bar.",
   "Keep hips in line and shoulders controlled.",
   "Lower slowly until the elbows extend comfortably."
  ],
  "mistakes": [
   "Do not use a loose bar on open hooks or jerk your body upward.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Bend your knees and bring your feet closer to reduce the bodyweight load."
 },
 "supported-row": {
  "start": "Set a secured adjustable bench to an incline that lets the weights hang freely. Lie chest-down with feet firmly planted.",
  "steps": [
   "Draw both elbows back to bring the weights toward your lower ribs.",
   "Keep your chest supported and shoulders away from your ears.",
   "Lower slowly until the arms extend comfortably."
  ],
  "mistakes": [
   "Do not lift your chest off the pad or swing the weights.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter weights or a smaller controlled rowing range."
 },
 "pulldown": {
  "start": "Use a secure overhead band anchor or a high cable pulley. Take a stable seated or kneeling position and hold the attachment overhead.",
  "steps": [
   "Draw your elbows down toward your sides.",
   "Keep your torso steady and avoid pulling the attachment behind your neck.",
   "Extend the arms slowly overhead through a comfortable range."
  ],
  "mistakes": [
   "Do not lean far backward or let the shoulders jerk upward.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter resistance or a shorter overhead range."
 },
 "high-pull": {
  "start": "Stand with feet steady and the light weight in front of you. Hinge at the hips with a secure grip.",
  "steps": [
   "Extend the hips to guide the weight upward close to your torso.",
   "Let the elbows bend only through a comfortable range while keeping the weight close.",
   "Control the weight back into the hip hinge before the next repetition."
  ],
  "mistakes": [
   "Do not pull the weight far from your body or force your elbows high.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Practise a light deadlift or a controlled hip hinge first."
 },
 "face-pull": {
  "start": "Face a secure face-height band anchor or cable rope. Hold the ends with your arms reaching forward and take a steady stance.",
  "steps": [
   "Pull the hands toward your forehead as the elbows open comfortably.",
   "Keep your neck relaxed and shoulders away from your ears.",
   "Extend the arms slowly to return without leaning backward."
  ],
  "mistakes": [
   "Do not force the shoulders or use your lower back to pull.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter resistance and a smaller comfortable range."
 },
 "curl": {
  "start": "Stand tall with the resistance in front of your thighs, palms forward and elbows near your sides.",
  "steps": [
   "Bend the elbows to bring the hands toward your shoulders.",
   "Keep upper arms and torso still throughout the curl.",
   "Lower slowly until the elbows are comfortably extended."
  ],
  "mistakes": [
   "Do not swing your back or move the elbows forward to lift more weight.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use less resistance and keep the movement slow."
 },
 "seated-curl": {
  "start": "Sit upright on a stable seat with feet planted and the weights by your sides.",
  "steps": [
   "Bend the elbows to curl the weights toward your shoulders.",
   "Keep upper arms still and shoulders relaxed.",
   "Lower slowly through a comfortable elbow range."
  ],
  "mistakes": [
   "Do not roll your shoulders forward or swing the weights.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose lighter weights or shorten the lowering range."
 },
 "band-curl": {
  "start": "Stand securely on the middle of a long band and hold the ends in front of your thighs. Check that it cannot slip.",
  "steps": [
   "Bend the elbows to lift the hands toward the shoulders.",
   "Keep upper arms near your sides and torso upright.",
   "Lower slowly against the band tension."
  ],
  "mistakes": [
   "Do not let the band slip or swing your trunk to finish the curl.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter band or reduce its starting tension."
 },
 "cable-curl": {
  "start": "Face a low pulley in a steady stance with the attachment in front of your thighs and elbows near your sides.",
  "steps": [
   "Bend the elbows to curl the attachment upward.",
   "Keep shoulders and upper arms still without leaning backward.",
   "Extend the elbows slowly to lower the cable under control."
  ],
  "mistakes": [
   "Do not let the stack crash or use your torso to lift it.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Reduce the cable load and use a comfortable elbow range."
 },
 "self-curl": {
  "start": "Stand or sit upright. Place the opposite hand against the working forearm to provide gentle resistance.",
  "steps": [
   "Bend the working elbow while the opposite hand resists smoothly.",
   "Keep shoulders relaxed and make the resistance manageable rather than maximal.",
   "Straighten the working elbow slowly, then repeat on the other arm."
  ],
  "mistakes": [
   "Do not push against painful joints or brace by holding your breath.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Reduce the hand resistance and shorten the comfortable range."
 },
 "hammer-curl": {
  "start": "Stand with palms facing inward and elbows close to your sides. Hold the resistance securely.",
  "steps": [
   "Bend the elbows to curl with a neutral, palms-inward grip.",
   "Keep wrists steady and avoid swinging your torso.",
   "Lower slowly with palms still facing inward."
  ],
  "mistakes": [
   "Do not bend the wrists or use momentum from your back.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter load or curl one arm at a time."
 },
 "reverse-curl": {
  "start": "Stand tall holding light resistance with palms facing down and elbows near your sides.",
  "steps": [
   "Bend the elbows to lift the hands toward the shoulders.",
   "Keep wrists straight and shoulders relaxed.",
   "Lower slowly without letting the wrists fold forward."
  ],
  "mistakes": [
   "Do not choose a load that makes your wrists bend or your torso swing.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use much lighter resistance and a smaller comfortable range."
 },
 "zottman-curl": {
  "start": "Stand tall with a light dumbbell in each hand, palms forward and elbows beside your body.",
  "steps": [
   "Curl the weights upward with palms facing up.",
   "Rotate the forearms gently at the top so the palms face down.",
   "Lower slowly with palms down, then rotate back at the bottom."
  ],
  "mistakes": [
   "Do not force the wrist rotation or swing the weights.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter ordinary curl or reverse curl before combining the grips."
 },
 "supported-curl": {
  "start": "Sit on a stable seat. Place the working elbow against the inside of your thigh, keeping the shoulder relaxed.",
  "steps": [
   "Bend the elbow to curl the weight upward.",
   "Keep the elbow supported rather than lifting your shoulder.",
   "Lower slowly to a comfortable elbow extension and switch sides."
  ],
  "mistakes": [
   "Do not use your trunk to swing the weight or force the elbow straight.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use less weight and a smaller controlled elbow range."
 },
 "incline-curl": {
  "start": "Sit against a modestly inclined, secured backrest with feet planted and light dumbbells hanging at your sides.",
  "steps": [
   "Curl the weights by bending the elbows without moving the upper arms.",
   "Keep shoulders resting comfortably against the support.",
   "Lower slowly through a comfortable range."
  ],
  "mistakes": [
   "Do not force your arms behind your torso or roll the shoulders forward.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose a lighter seated curl on an upright stable seat."
 },
 "kickback": {
  "start": "Hinge forward with knees softly bent. Hold light resistance and keep the upper arms alongside your torso with elbows bent.",
  "steps": [
   "Straighten the elbows to move the hands backward.",
   "Keep the upper arms and shoulders still.",
   "Bend the elbows slowly to return without swinging."
  ],
  "mistakes": [
   "Do not throw the weights backward or round your back.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Reduce the resistance or use a light pushdown instead."
 },
 "lying-extension": {
  "start": "Lie on the floor with knees bent and light resistance held above your chest. Keep the upper arms steady.",
  "steps": [
   "Bend your elbows and lower the weight slowly just behind your head.",
   "Keep wrists steady and move through a comfortable elbow range.",
   "Straighten the elbows to return above your chest under control."
  ],
  "mistakes": [
   "Do not drop the weight toward your face or let the shoulders swing.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter weight or choose a light pushdown."
 },
 "tate-press": {
  "start": "Lie on the floor with knees bent and light dumbbells above your chest, palms toward your feet.",
  "steps": [
   "Bend the elbows outward so the dumbbells move toward your upper chest.",
   "Keep the movement slow and stop before the weights touch your face or neck.",
   "Straighten the elbows to return the weights above your chest."
  ],
  "mistakes": [
   "Do not turn this into a shoulder press or let the weights fall inward.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose lighter dumbbells or a neutral-grip lying extension."
 },
 "wall-triceps": {
  "start": "Place your hands on a sturdy wall and step your feet back enough to lean forward with a steady body line.",
  "steps": [
   "Bend the elbows toward the wall while keeping your upper arms controlled.",
   "Keep your hips in line and shoulders relaxed.",
   "Straighten the elbows to press away from the wall."
  ],
  "mistakes": [
   "Do not let your lower back sag or use a surface that can move.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Stand closer to the wall to reduce the load."
 },
 "wheel": {
  "start": "Kneel with the ab wheel on the floor under your shoulders and keep a clear space in front.",
  "steps": [
   "Roll the wheel forward only as far as you can keep your trunk steady.",
   "Keep breathing and stop before your lower back arches.",
   "Draw the wheel back toward your knees without jerking."
  ],
  "mistakes": [
   "Do not roll farther than you can return from with control.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a shorter rollout or a forearm plank from the knees."
 },
 "vup": {
  "start": "Lie on your back with arms reaching comfortably overhead and legs extended or softly bent.",
  "steps": [
   "Lift your torso and legs toward each other through a manageable range.",
   "Keep the movement controlled without pulling on your neck.",
   "Lower your upper body and legs slowly back toward the floor."
  ],
  "mistakes": [
   "Do not throw your legs upward or force a straight-leg position.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Bend your knees or choose a controlled reverse crunch."
 },
 "twist": {
  "start": "Sit on the floor with feet planted, knees bent and the light weight held close to your chest.",
  "steps": [
   "Turn gently through your trunk toward one side.",
   "Keep your feet grounded and avoid pulling the weight far away from your torso.",
   "Return through the middle and turn toward the other side with control."
  ],
  "mistakes": [
   "Do not twist forcefully or round your lower back under load.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use no added weight and a smaller comfortable rotation."
 },
 "hollow-hold": {
  "start": "Lie on your back with arms reaching comfortably and knees bent or legs extended as you can control.",
  "steps": [
   "Gently brace and lift the shoulders and feet enough to find a steady hollow position.",
   "Hold while breathing and keeping your lower back gently against the floor.",
   "Lower your feet and shoulders when you cannot maintain that position."
  ],
  "mistakes": [
   "Do not arch your lower back to extend the hold.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Keep knees bent, arms beside you and the hold shorter."
 },
 "hollow-rock": {
  "start": "Lie on your back and find a manageable hollow position with knees bent or legs extended.",
  "steps": [
   "Rock gently as one unit through a small range.",
   "Keep the lower back rounded toward the floor and breathe steadily.",
   "Stop rocking and lower your body to rest before posture changes."
  ],
  "mistakes": [
   "Do not throw the head or legs to create momentum.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a shorter hollow hold with bent knees instead of rocking."
 },
 "front-plank": {
  "start": "Place forearms on the floor with elbows under shoulders. Extend your legs with toes supported.",
  "steps": [
   "Lift your hips into a steady line with shoulders and heels.",
   "Hold while breathing and gently keeping your abdominal muscles engaged.",
   "Lower the knees to finish before your back begins to sag."
  ],
  "mistakes": [
   "Do not let your hips drop or hold your breath to last longer.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Rest the knees on the floor and use a shorter hold."
 },
 "side-plank": {
  "start": "Lie on your side with the supporting elbow under your shoulder and legs stacked comfortably.",
  "steps": [
   "Lift the hips into a steady line from the shoulder through the feet.",
   "Hold while breathing, keeping hips facing forward rather than rolling backward.",
   "Lower the hips under control and repeat on the other side."
  ],
  "mistakes": [
   "Do not sink into the supporting shoulder or force a painful position.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Bend the bottom knee and use it for support."
 },
 "knee-side-plank": {
  "start": "Lie on your side with the elbow under the shoulder and the bottom knee bent for support.",
  "steps": [
   "Lift your hips to form a steady line through your torso.",
   "Hold while breathing and keeping the pelvis facing forward.",
   "Lower slowly and change sides."
  ],
  "mistakes": [
   "Do not push through shoulder pain or roll backward.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a shorter hold and keep both knees bent for support."
 },
 "side-plank-abduction": {
  "start": "Support yourself on one forearm and the bent bottom knee, with hips lifted and facing forward.",
  "steps": [
   "Lift the straight top leg gently without rolling your pelvis backward.",
   "Keep the supporting shoulder and hips steady.",
   "Lower the leg slowly, then lower your hips and change sides."
  ],
  "mistakes": [
   "Do not lean your trunk backward to lift the leg higher.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Perform side-lying leg raises with your hips on the floor."
 },
 "copenhagen": {
  "start": "Lie beside a low, secured bench with your top knee supported on it and your elbow below your shoulder.",
  "steps": [
   "Lift your hips into a short-lever side plank and bring the lower leg toward the supported leg.",
   "Hold with hips level and breathe steadily.",
   "Lower gently, rest and repeat on the other side."
  ],
  "mistakes": [
   "Do not begin with the longer ankle-supported version or use an unstable bench.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose a kneeling side plank or a shorter knee-supported hold."
 },
 "plank-taps": {
  "start": "Start in a high plank with hands below shoulders and feet far enough apart for balance.",
  "steps": [
   "Lift one hand to tap the opposite shoulder.",
   "Keep your hips level and avoid rotating your torso.",
   "Replace the hand gently and repeat with the other arm."
  ],
  "mistakes": [
   "Do not rush the taps or let your lower back sag.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Widen your feet, rest on your knees or hold a steady plank without taps."
 },
 "plank-stepouts": {
  "start": "Start in a high plank with hands under shoulders and a steady body line.",
  "steps": [
   "Step one foot sideways through a small comfortable range.",
   "Keep hips level and shoulders steady over your hands.",
   "Return the foot and repeat on the other side."
  ],
  "mistakes": [
   "Do not twist the hips or bounce between steps.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use smaller steps or a steady plank from the knees."
 },
 "bear-plank": {
  "start": "Start on hands and knees with hands under shoulders and knees under hips.",
  "steps": [
   "Lift your knees just above the floor.",
   "Hold while breathing with your back level and shoulders controlled.",
   "Lower the knees gently before your posture changes."
  ],
  "mistakes": [
   "Do not lift the hips high or hold your breath.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Keep the knees on the floor and practise gentle abdominal bracing."
 },
 "squat": {
  "start": "Stand with feet about shoulder-width apart and a comfortable toe angle.",
  "steps": [
   "Bend the hips and knees together to lower into a comfortable squat.",
   "Keep the whole foot grounded and let knees follow the toes.",
   "Push through your feet to stand tall without leaning backward."
  ],
  "mistakes": [
   "Do not force extra depth by lifting your heels or collapsing your knees inward.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose a shallower bodyweight squat near stable support."
 },
 "sitstand": {
  "start": "Sit near the front of a sturdy seat with feet flat and enough space to stand.",
  "steps": [
   "Lean forward slightly and press through your feet to stand.",
   "Finish upright without throwing your torso backward.",
   "Bend the hips and knees to sit down slowly."
  ],
  "mistakes": [
   "Do not drop into the seat or use a chair that can slide.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a higher secured seat and your hands for light assistance if needed."
 },
 "rdl": {
  "start": "Stand with knees slightly bent and the weight close to your thighs.",
  "steps": [
   "Push the hips backward while the torso tips forward.",
   "Keep the weight close and stop before your back rounds.",
   "Extend the hips to stand tall without leaning backward."
  ],
  "mistakes": [
   "Do not turn the movement into a deep squat or reach for the floor at the expense of control.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter two-leg hinge or practise without weight."
 },
 "single-rdl": {
  "start": "Stand on the working leg with a softly bent knee. Keep the free foot available for balance and hold any weight securely.",
  "steps": [
   "Push the working hip backward while your torso tips forward and the free leg reaches behind.",
   "Keep hips facing the floor and stop before you lose balance or back position.",
   "Bring the hips forward to stand, then complete the other side."
  ],
  "mistakes": [
   "Do not rotate your pelvis open or reach lower by rounding your back.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Keep the back toes on the floor in a kickstand or use an unweighted hinge near support."
 },
 "goodmorning": {
  "start": "Stand with feet steady and knees softly bent. Position the band or bar securely across the upper back as described, never on the neck.",
  "steps": [
   "Push your hips backward as your torso tips forward.",
   "Keep a steady back and stop within the range you can control.",
   "Extend the hips to return upright without leaning backward."
  ],
  "mistakes": [
   "Do not round your back or force the weight against your neck.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Practise a bodyweight hip hinge with a smaller range."
 },
 "bridge": {
  "start": "Lie on your back with knees bent and feet planted about hip-width apart. Position any padded weight securely across your hips.",
  "steps": [
   "Press through the feet to lift your hips.",
   "Stop when shoulders, hips and knees form a comfortable line without arching your back.",
   "Lower the hips slowly to the floor."
  ],
  "mistakes": [
   "Do not lift higher by overextending your lower back.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use both feet, no added weight and a shorter lifting range."
 },
 "single-bridge": {
  "start": "Lie on your back with one foot planted and the other leg lifted comfortably. Hold any added weight securely across the hips.",
  "steps": [
   "Press through the planted foot to raise your hips.",
   "Keep both sides of the pelvis level rather than twisting.",
   "Lower slowly and complete the target on the other leg."
  ],
  "mistakes": [
   "Do not arch your back or push from an unstable foot position.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a two-leg glute bridge without added weight."
 },
 "frog": {
  "start": "Lie on your back with the soles of your feet together and knees opened comfortably. Hold any added weight securely across the hips.",
  "steps": [
   "Gently press through the feet to lift your hips a small distance.",
   "Keep your ribs controlled and avoid forcing the knees outward.",
   "Lower the hips slowly to the floor."
  ],
  "mistakes": [
   "Do not force hip range or lift by arching your lower back.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use no weight and a smaller lift, or choose a standard glute bridge."
 },
 "hipthrust": {
  "start": "Secure a firm exercise bench so it cannot slide. Rest the upper back on it with feet planted and any padded weight held securely across your hips.",
  "steps": [
   "Press through the feet to raise your hips.",
   "Stop when the torso and thighs align without arching your back.",
   "Lower the hips with control and set down any weight safely."
  ],
  "mistakes": [
   "Do not use an unstable sofa or bench, or force the lower back into extension.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose a bodyweight floor bridge if no stable upper-back support is available."
 },
 "bridge-march": {
  "start": "Lie on your back with knees bent and feet flat, then lift into a comfortable glute bridge.",
  "steps": [
   "Lift one foot slightly without changing the height of your hips.",
   "Keep both sides of the pelvis level and continue breathing.",
   "Replace the foot gently, then alternate legs before lowering to rest."
  ],
  "mistakes": [
   "Do not drop or rotate the pelvis as a foot lifts.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a normal two-leg bridge without marching."
 },
 "calf": {
  "start": "Stand near stable support with feet flat. Hold any weight securely and keep a free hand for balance when needed.",
  "steps": [
   "Press through the balls of the feet to raise your heels.",
   "Pause with ankles steady and avoid rolling onto the outer foot edges.",
   "Lower your heels slowly to the floor."
  ],
  "mistakes": [
   "Do not bounce or sacrifice balance to lift more weight.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use both legs without added weight and hold stable support."
 },
 "seated-calf": {
  "start": "Sit on a stable seat with knees bent and feet flat. Hold the padded weight just above the knees or above the working knee for a one-leg version.",
  "steps": [
   "Press through the balls of the feet to lift the heels.",
   "Keep thighs and weights steady without pressing directly on the kneecaps.",
   "Lower the heels slowly and change sides for a per-side target."
  ],
  "mistakes": [
   "Do not bounce the weights or let them slide off your legs.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use less weight and a smaller controlled heel raise."
 },
 "bent-calf": {
  "start": "Stand near stable support and soften your knees, keeping feet flat and any light weight securely held.",
  "steps": [
   "Raise your heels while maintaining the gentle knee bend.",
   "Keep ankles steady and avoid straightening the knees to finish.",
   "Lower the heels slowly to the floor."
  ],
  "mistakes": [
   "Do not bounce or let your feet roll outward.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use both feet without added weight and keep a hand on support."
 },
 "deadbug": {
  "start": "Lie on your back with knees over hips and arms reaching up. Find a comfortable, steady lower-back position.",
  "steps": [
   "Reach one arm and the opposite leg away slowly.",
   "Stop before your lower back arches and keep breathing.",
   "Return to the start and change sides."
  ],
  "mistakes": [
   "Do not rush or use a reach longer than you can control.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Move one leg at a time with a shorter reach."
 },
 "heel-slide": {
  "start": "Lie on your back with knees bent and feet flat. Gently engage your abdominal muscles while breathing.",
  "steps": [
   "Slide one heel away from your body.",
   "Keep your pelvis steady and stop before the lower back arches.",
   "Slide the heel back and alternate legs."
  ],
  "mistakes": [
   "Do not press into a painful back position or rush the movement.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a shorter slide while keeping both arms on the floor."
 },
 "fly-floor": {
  "start": "Lie on your back with feet planted and light dumbbells above your chest, elbows softly bent.",
  "steps": [
   "Open the arms slowly out to the sides.",
   "Let the upper arms touch the floor gently without forcing a stretch.",
   "Bring the weights back above your chest with the same elbow bend."
  ],
  "mistakes": [
   "Do not bounce off the floor or turn the movement into a deep press.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter weights and a smaller opening range."
 },
 "fly-bench": {
  "start": "Lie on a firm exercise bench with feet planted and light dumbbells above your chest, elbows softly bent.",
  "steps": [
   "Open your arms slowly through a comfortable range.",
   "Stop at a comfortable chest stretch without changing the elbow bend.",
   "Bring the weights back above your chest under control."
  ],
  "mistakes": [
   "Do not force a deep stretch or bounce at the bottom.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter weights or a floor fly with a shorter range."
 },
 "fly-standing": {
  "start": "Face away from a secure chest-height band anchor or cable pulley in a steady split stance, arms open with elbows softly bent.",
  "steps": [
   "Bring your hands together in front of your chest.",
   "Keep the elbow bend steady and your torso upright.",
   "Open the arms slowly only as far as your shoulders remain comfortable."
  ],
  "mistakes": [
   "Do not arch your back or let the resistance pull your arms far behind you.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Reduce the resistance and opening range."
 },
 "rear-fly": {
  "start": "Stand with knees softly bent and hinge at the hips, holding light weights below the shoulders.",
  "steps": [
   "Open the arms gently out to the sides with elbows softly bent.",
   "Keep your neck relaxed and avoid shrugging.",
   "Lower the weights slowly without changing your torso position."
  ],
  "mistakes": [
   "Do not swing your back or pull the arms higher by shrugging.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter weights or a supported prone arm raise."
 },
 "cuff": {
  "start": "Stand side-on to a low-tension band anchor or cable with the working elbow bent and held near your side.",
  "steps": [
   "Turn the forearm outward while keeping the elbow close to your torso.",
   "Move only through a comfortable shoulder range without twisting your body.",
   "Return the forearm slowly and repeat on the other side."
  ],
  "mistakes": [
   "Do not pull the elbow away from your side or force the shoulder backward.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use very light resistance and a smaller comfortable range."
 },
 "pullover": {
  "start": "Lie on the floor or a firm bench as specified, with head supported and one light weight held securely above your chest.",
  "steps": [
   "Lower the weight overhead with elbows softly bent.",
   "Stop before the ribs lift or your back arches.",
   "Bring the weight back above the chest slowly."
  ],
  "mistakes": [
   "Do not force the shoulders into a deep stretch or lose your grip.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter weight and the shorter floor-supported range."
 },
 "straight-pulldown": {
  "start": "Face a secure overhead band anchor or high pulley with arms reaching forward and upward, elbows softly bent.",
  "steps": [
   "Draw your hands down toward your thighs without bending the elbows further.",
   "Keep your torso still and avoid arching the lower back.",
   "Raise the hands slowly to the starting range under control."
  ],
  "mistakes": [
   "Do not use a trunk swing or turn this into a bent-elbow row.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Reduce the resistance and shorten the overhead reach."
 },
 "crunch": {
  "start": "Lie on your back with knees bent and hands resting lightly by your head or chest, without pulling on the neck.",
  "steps": [
   "Curl your ribs toward your pelvis to lift the shoulder blades slightly.",
   "Keep the movement small and controlled while breathing out comfortably.",
   "Lower your shoulders slowly to the floor."
  ],
  "mistakes": [
   "Do not pull your head forward or swing your arms to sit all the way up.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a smaller curl with your arms reaching toward your thighs."
 },
 "reverse-crunch": {
  "start": "Lie on your back with knees bent above your hips and arms supported on the floor.",
  "steps": [
   "Curl the pelvis gently to lift the tailbone a small distance.",
   "Keep your legs controlled rather than kicking them upward.",
   "Lower the pelvis slowly and reset before the next curl."
  ],
  "mistakes": [
   "Do not swing your legs or force a large lower-back lift.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a smaller pelvic curl or a controlled supine toe tap."
 },
 "bicycle": {
  "start": "Lie on your back with hands lightly supporting your head and knees bent above the hips.",
  "steps": [
   "Turn one shoulder toward the opposite knee as the other leg extends.",
   "Keep the neck relaxed and the movement slow.",
   "Return through the middle and alternate sides."
  ],
  "mistakes": [
   "Do not pull your head forward or twist with uncontrolled momentum.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Keep the extended leg higher or use a small bent-knee crunch."
 },
 "cable-crunch": {
  "start": "Kneel facing a high pulley with a rope beside your temples and hips held mostly still.",
  "steps": [
   "Curl your ribs toward your pelvis to bend through your trunk.",
   "Keep the rope beside your head without pulling on your neck.",
   "Return slowly until your trunk is comfortably upright."
  ],
  "mistakes": [
   "Do not turn the movement into sitting back at the hips.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Reduce the cable load or use a small floor crunch."
 },
 "heel-taps": {
  "start": "Lie on your back with knees bent and feet flat. Lift the shoulder blades slightly with the neck relaxed.",
  "steps": [
   "Reach one hand toward the heel on the same side.",
   "Keep the movement controlled rather than pulling on your head.",
   "Return through the middle and reach toward the other heel."
  ],
  "mistakes": [
   "Do not strain the neck or rush the side changes.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Place the feet closer and use a smaller reach."
 },
 "toe-taps": {
  "start": "Lie on your back with knees bent over the hips and arms resting on the floor.",
  "steps": [
   "Lower one foot slowly toward the floor.",
   "Keep the pelvis steady and stop before your lower back arches.",
   "Return the foot to the start and alternate legs."
  ],
  "mistakes": [
   "Do not lower the leg farther than your trunk can control.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Tap closer to your hips or move one heel along the floor."
 },
 "knee-tucks": {
  "start": "Sit on the floor with hands beside your hips for support and knees bent.",
  "steps": [
   "Draw the knees toward your chest through a comfortable range.",
   "Keep your shoulders relaxed and avoid jerking your torso.",
   "Extend the legs away only as far as you can control, then repeat."
  ],
  "mistakes": [
   "Do not throw your legs or slump into a painful back position.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Keep your heels near the floor and use a smaller tuck."
 },
 "pallof": {
  "start": "Stand side-on to a secure chest-height band anchor or cable pulley and hold the attachment close to your chest.",
  "steps": [
   "Press the hands straight forward.",
   "Resist turning toward the resistance while breathing normally.",
   "Bring the hands slowly back to the chest and repeat facing the other way."
  ],
  "mistakes": [
   "Do not twist the torso or lean away from the anchor.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter resistance or keep the hands closer to your chest."
 },
 "woodchop": {
  "start": "Stand side-on to a secure high band anchor or pulley with feet planted comfortably and both hands on the attachment.",
  "steps": [
   "Draw the hands diagonally down toward the opposite hip.",
   "Allow the feet and hips to turn with your trunk through a comfortable range.",
   "Return slowly, then reverse your stance for the other side."
  ],
  "mistakes": [
   "Do not force a twist against fixed knees or swing a heavy load.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter resistance and a smaller coordinated turn."
 },
 "lunge": {
  "start": "Stand tall with feet steady and any weight held securely. Keep a clear space in the direction of your step.",
  "steps": [
   "Bend both knees while keeping the front foot planted.",
   "Keep the working knee aligned with its toes and the trunk controlled.",
   "Push through the working foot to return, or continue forward for walking lunges; complete both legs."
  ],
  "mistakes": [
   "Do not drop onto the back knee or rush a step you cannot balance.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose a short-range bodyweight split squat near stable support."
 },
 "lateral-lunge": {
  "start": "Stand tall with room to step sideways and any light weight held securely close to your body.",
  "steps": [
   "Step to one side and bend that knee while sitting your hips back.",
   "Keep the other leg comfortably straight and the working foot planted.",
   "Push through the bent leg to return, then complete the other side."
  ],
  "mistakes": [
   "Do not collapse the working knee inward or force a wide step.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a smaller unweighted side step and a shallower knee bend."
 },
 "split-squat": {
  "start": "Take a stable split stance with both feet supported. Position any weights securely beside you or at the chest.",
  "steps": [
   "Bend both knees to lower mostly straight down.",
   "Keep most pressure through the front foot and the front knee aligned with its toes.",
   "Press through the front foot to stand, then change legs after the target."
  ],
  "mistakes": [
   "Do not rush the descent or use a stance too narrow for balance.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a smaller bodyweight range near stable support."
 },
 "bulgarian": {
  "start": "Stand in front of a low, secured bench and place the top of the back foot on it. Keep most weight over the front foot.",
  "steps": [
   "Bend the front knee to lower through a comfortable range.",
   "Keep the front foot planted and your hips facing forward.",
   "Press through the front leg to stand, then change legs."
  ],
  "mistakes": [
   "Do not use a high or unstable rear-foot support or drop onto the back knee.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a floor-supported split squat without the raised back foot."
 },
 "pullthrough": {
  "start": "Face away from a secure low band anchor or cable pulley and hold the attachment between your legs with a steady stance.",
  "steps": [
   "Push the hips backward with knees softly bent.",
   "Keep the back steady and the resistance close between your legs.",
   "Extend the hips to stand tall without leaning backward."
  ],
  "mistakes": [
   "Do not turn the movement into a deep squat or arch at the top.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Practise a bodyweight hip hinge or use lighter resistance."
 },
 "deadlift": {
  "start": "Stand with the weight close to your feet at a height you can reach with a controlled back position. Use secure handles and a steady stance.",
  "steps": [
   "Hinge and bend the knees enough to grip the weight, then brace gently.",
   "Push through the floor to stand tall with the load close to your body.",
   "Hinge and bend the knees to set the weight down slowly."
  ],
  "mistakes": [
   "Do not jerk the weight off the floor or lean backward at the top.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use less weight or begin with an unweighted hip hinge from a higher starting position."
 },
 "standing-hamcurl": {
  "start": "Use a rated low band anchor and ankle strap. Stand with a hand on stable support and the working leg able to move freely.",
  "steps": [
   "Bend the working knee to bring the heel backward.",
   "Keep the thigh and pelvis steady rather than leaning forward.",
   "Lower the foot slowly and complete both legs."
  ],
  "mistakes": [
   "Do not swing the leg or allow the strap to slip.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter band tension and a smaller knee bend."
 },
 "seated-hamcurl": {
  "start": "Sit on a stable seat facing a secure low band anchor, with an ankle strap on the working leg and the knee partly extended.",
  "steps": [
   "Bend the working knee to draw the heel back under the seat.",
   "Keep the thigh supported and your torso upright.",
   "Extend the knee slowly to the comfortable starting position and switch sides."
  ],
  "mistakes": [
   "Do not let the band snap back or pull you forward off the seat.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use less tension and a shorter comfortable movement."
 },
 "slider-curl": {
  "start": "Lie on your back with heels on sliders or towels on a suitable smooth floor, knees bent and hips lifted into a low bridge.",
  "steps": [
   "Slide the heels away slowly only as far as you can keep your pelvis controlled.",
   "Keep the hips from dropping and continue breathing.",
   "Draw the heels back toward you, then lower the hips to rest when needed."
  ],
  "mistakes": [
   "Do not slide farther than you can return from under control.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use shorter slides or practise a normal two-leg bridge."
 },
 "ham-walkout": {
  "start": "Lie on your back with knees bent and lift into a low glute bridge.",
  "steps": [
   "Take small alternating heel steps away from your hips.",
   "Keep the pelvis steady without arching the lower back.",
   "Walk the heels back toward you; one walk out and back is one repetition."
  ],
  "mistakes": [
   "Do not continue stepping outward after your hips begin to drop.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Take fewer steps or use a steady glute bridge without walking."
 },
 "quadruped-extension": {
  "start": "Start on hands and knees with hands under shoulders and knees under hips. Position any loop band securely as specified.",
  "steps": [
   "Lift the bent leg behind you without arching your back.",
   "Keep your pelvis level and your back steady.",
   "Return the knee slowly under the hip and complete the other side."
  ],
  "mistakes": [
   "Do not lift higher by arching your lower back.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use no band and a smaller leg lift."
 },
 "prone-hip-extension": {
  "start": "Lie face down with your head supported comfortably and the working knee bent.",
  "steps": [
   "Lift the thigh gently from the hip through a small range.",
   "Keep the front of your pelvis resting on the floor.",
   "Lower the thigh slowly and repeat on the other side."
  ],
  "mistakes": [
   "Do not arch your lower back to lift the leg higher.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a very small lift or a bodyweight glute bridge."
 },
 "glute-kickback": {
  "start": "Face a secure low band anchor or pulley with the ankle strap on the working leg. Hold stable support and stand tall.",
  "steps": [
   "Move the working leg backward from the hip.",
   "Keep your pelvis facing forward and avoid arching your back.",
   "Bring the leg back slowly and complete the other side."
  ],
  "mistakes": [
   "Do not lean forward or swing the leg to move more weight.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter resistance and a shorter backward movement."
 },
 "abduction-standing": {
  "start": "Stand near stable support with the pelvis facing forward. Position any loop band or low cable ankle strap securely as described.",
  "steps": [
   "Move the working leg sideways through a comfortable range.",
   "Keep your trunk upright and the standing knee softly unlocked.",
   "Bring the leg back slowly and complete the other side."
  ],
  "mistakes": [
   "Do not lean your torso or turn the whole pelvis to lift higher.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use no resistance and a small leg movement while holding support."
 },
 "abduction-side": {
  "start": "Lie on your side with your head supported and hips stacked. Bend the lower leg for balance and place any loop band securely.",
  "steps": [
   "Lift the top leg gently out to the side.",
   "Keep your hips facing forward rather than rolling backward.",
   "Lower the leg slowly and complete the other side."
  ],
  "mistakes": [
   "Do not swing the leg or lift by tilting the pelvis.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use no band and a smaller leg raise."
 },
 "abduction-quadruped": {
  "start": "Start on hands and knees with hands under shoulders and knees under hips. Position any loop band securely above the knees.",
  "steps": [
   "Lift one bent knee gently out to the side.",
   "Keep both shoulders and the pelvis facing the floor.",
   "Return the knee slowly and complete the other side."
  ],
  "mistakes": [
   "Do not rotate the whole trunk or shift your weight suddenly.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use no band and lift the knee only slightly."
 },
 "abduction-seated": {
  "start": "Sit upright on a stable seat with feet planted and a light loop band above the knees.",
  "steps": [
   "Open the knees gently against the band tension.",
   "Keep your torso upright and feet steady.",
   "Bring the knees back slowly without letting them collapse inward."
  ],
  "mistakes": [
   "Do not rock your trunk or use an excessively tight band.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter band or open through a smaller range."
 },
 "clamshell": {
  "start": "Lie on your side with knees bent, feet together and hips stacked. Place any loop band securely above the knees.",
  "steps": [
   "Open the top knee while keeping the feet together.",
   "Stop before your pelvis rolls backward.",
   "Lower the knee slowly and complete the other side."
  ],
  "mistakes": [
   "Do not rotate your whole body to open the knee farther.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use no band and a smaller opening range."
 },
 "reverse-clamshell": {
  "start": "Lie on your side with the knees bent together and hips stacked.",
  "steps": [
   "Lift the top foot while keeping the knees together.",
   "Keep the pelvis still and use a comfortable hip range.",
   "Lower the foot slowly and complete the other side."
  ],
  "mistakes": [
   "Do not roll your hips backward or force the foot high.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a smaller lift and support your head comfortably."
 },
 "adduction-side": {
  "start": "Lie on your side with the top foot planted in front of the lower leg and your head supported.",
  "steps": [
   "Lift the straight lower leg gently toward the ceiling.",
   "Keep the pelvis steady and the upper foot planted for balance.",
   "Lower the leg slowly and complete the other side."
  ],
  "mistakes": [
   "Do not swing the leg or roll your body backward.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a smaller lower-leg lift."
 },
 "adduction-standing": {
  "start": "Stand side-on to a secure low band anchor or pulley, with an ankle strap on the working leg and stable support for balance.",
  "steps": [
   "Draw the working leg inward across the front of your body.",
   "Keep your hips facing forward and your trunk upright.",
   "Return the leg slowly and change sides."
  ],
  "mistakes": [
   "Do not twist the knee or swing the pelvis to move the resistance.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter resistance and a smaller inward movement."
 },
 "hip-flexion": {
  "start": "Use a secure low band anchor and ankle strap. Stand upright with a hand on stable support.",
  "steps": [
   "Lift the working knee forward through a comfortable range.",
   "Keep your trunk upright and pelvis steady.",
   "Lower the foot slowly and complete the other leg."
  ],
  "mistakes": [
   "Do not lean backward or let the band pull your foot down suddenly.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use lighter resistance or march without a band."
 },
 "march": {
  "start": "Stand tall with space to lift each knee.",
  "steps": [
   "Lift one knee through a manageable range.",
   "Keep your shoulders and hips level while breathing normally.",
   "Lower the foot gently and alternate legs; change the loaded side when the target requires it."
  ],
  "mistakes": [
   "Do not lean backward or let the weight swing.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "March without added weight and lift each foot only slightly."
 },
 "band-walk": {
  "start": "Place a light loop band securely above the knees and stand with feet apart enough to keep gentle tension.",
  "steps": [
   "Take small steps sideways.",
   "Keep the knees following the toes and your trunk steady.",
   "Bring the other foot along under control without letting the band pull the knees inward."
  ],
  "mistakes": [
   "Do not let the feet snap together or force long steps.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter band or practise short steps without one."
 },
 "squat-knee-drive": {
  "start": "Stand with feet steady and enough room to lift a knee.",
  "steps": [
   "Squat through a comfortable range, then stand.",
   "Lift one knee while keeping your torso upright.",
   "Lower the foot and repeat the squat, alternating the lifted knee."
  ],
  "mistakes": [
   "Do not rush the balance change or let the standing knee collapse inward.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a shallower squat and a lower knee lift."
 },
 "step-jacks": {
  "start": "Stand upright with feet together and arms beside you in a clear space.",
  "steps": [
   "Step one foot sideways while raising the arms through a comfortable range.",
   "Keep the standing knee softly bent and avoid jumping.",
   "Return the foot and arms to the start, then alternate sides."
  ],
  "mistakes": [
   "Do not force your arms overhead or rush the foot changes.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use smaller side steps and lift the arms only partway."
 },
 "jumping-jacks": {
  "start": "Stand with feet together and arms beside you in a clear space on a suitable level surface.",
  "steps": [
   "Jump the feet apart while raising the arms through a comfortable range.",
   "Land softly with knees following the toes.",
   "Jump back to the starting position and repeat at a controlled pace."
  ],
  "mistakes": [
   "Do not land with stiff knees or continue after landing control is lost.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose Step Jacks without jumping."
 },
 "crossbody-knee": {
  "start": "Stand tall with feet steady and arms in a comfortable ready position.",
  "steps": [
   "Lift one knee toward the opposite hand.",
   "Keep the trunk controlled without pulling on your neck.",
   "Lower the foot and alternate sides."
  ],
  "mistakes": [
   "Do not twist forcefully or lean backward to lift higher.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lower knee lift and a slower pace."
 },
 "boxing": {
  "start": "Stand with soft knees and enough space to move your arms safely.",
  "steps": [
   "Extend one arm in a light controlled punch.",
   "Stop before snapping the elbow straight and keep shoulders relaxed.",
   "Draw the hand back and alternate punches."
  ],
  "mistakes": [
   "Do not use forceful elbow locking or hold your breath.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use slower punches through a smaller comfortable range."
 },
 "squat-calf": {
  "start": "Stand with feet steady and a comfortable toe angle, near stable support if needed.",
  "steps": [
   "Squat through a comfortable depth and stand.",
   "Once upright, rise onto the balls of your feet without losing balance.",
   "Lower the heels before beginning the next squat."
  ],
  "mistakes": [
   "Do not combine the phases so quickly that your knees or ankles lose control.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a shallow squat and omit the heel raise until balance is steady."
 },
 "burpee": {
  "start": "Stand in a clear space with a level surface and enough room to step back.",
  "steps": [
   "Bend at the hips and knees, place your hands on the floor and step back into a high plank.",
   "Keep your trunk steady. Skip the jump and push-up.",
   "Step the feet forward and stand under control."
  ],
  "mistakes": [
   "Do not drop onto your hands or let your lower back sag.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Place the hands on a secured raised surface and step slowly."
 },
 "skater": {
  "start": "Stand upright in a clear space with knees softly bent.",
  "steps": [
   "Step sideways and lightly tap the other foot behind.",
   "Keep the stepping knee aligned with its toes and avoid jumping.",
   "Step to the other side and tap the opposite foot behind."
  ],
  "mistakes": [
   "Do not twist the supporting knee or rush a step you cannot balance.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use smaller side steps without the rear-foot tap."
 },
 "bear-crawl": {
  "start": "Start on hands and knees in a clear level space, then lift the knees just off the floor.",
  "steps": [
   "Move one hand and the opposite foot forward together in a small step.",
   "Keep your back level and hips steady.",
   "Move the other hand-foot pair, counting each paired movement as one step."
  ],
  "mistakes": [
   "Do not take long rushed steps or let your hips sway.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Hold a short bear plank or keep the knees on the floor."
 },
 "stepup": {
  "start": "Stand facing a low, stable exercise step and place one whole foot on it. Hold any weights securely.",
  "steps": [
   "Press through the leading foot to stand on the step.",
   "Keep the leading knee aligned with its toes without jumping from the lower foot.",
   "Step down slowly and complete the target leading with each leg."
  ],
  "mistakes": [
   "Do not use an unstable chair or a step too high for control.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose a lower step without weights or a supported sit-to-stand."
 },
 "lateral-stepup": {
  "start": "Stand beside a low, stable exercise step and place the nearer foot fully on it. Hold any light weights securely.",
  "steps": [
   "Press through the foot on the step to rise.",
   "Keep the working knee aligned and the pelvis steady.",
   "Lower slowly, then turn around to work the other side."
  ],
  "mistakes": [
   "Do not bounce from the floor or twist the working knee.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lower step without added weight."
 },
 "stepdown": {
  "start": "Stand on a low, stable exercise step with one foot planted and the other free to reach toward the floor.",
  "steps": [
   "Bend the standing knee slowly to lower the opposite heel toward the floor.",
   "Keep the standing knee aligned with its toes and the pelvis steady.",
   "Press through the standing foot to return without dropping onto the other leg."
  ],
  "mistakes": [
   "Do not use a high step that makes you fall onto the lower foot.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lower step without weights and hold stable support."
 },
 "wallsit": {
  "start": "Place your back against a sturdy wall with feet slightly forward and flat. Hold any light weight securely at the chest.",
  "steps": [
   "Slide down only to a knee bend you can hold comfortably.",
   "Hold while breathing with knees aligned over the feet.",
   "Stand under control; put down any weight safely when needed."
  ],
  "mistakes": [
   "Do not force a deep knee angle or hold your breath.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a shallower unweighted hold for a shorter interval."
 },
 "legextension": {
  "start": "Sit on a stable seat with the thigh supported and an ankle strap connected to the secure low anchor or pulley behind you.",
  "steps": [
   "Straighten the working knee through a comfortable range.",
   "Keep the thigh supported and torso still.",
   "Bend the knee slowly to return and complete both sides."
  ],
  "mistakes": [
   "Do not kick the leg or let the resistance snap the knee backward.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Reduce the resistance and use a shorter comfortable knee range."
 },
 "reverse-nordic": {
  "start": "Kneel tall with knees about hip-width apart and toes supported comfortably. Keep the torso in line with the thighs.",
  "steps": [
   "Lean backward a small distance from the knees while keeping hips extended.",
   "Stay within a range you can reverse without folding at the hips.",
   "Return to upright under control."
  ],
  "mistakes": [
   "Do not force a deep lean or continue through knee pain.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a much smaller lean or choose a supported bodyweight squat."
 },
 "dip": {
  "start": "Use stable parallel bars and support yourself with arms straight and shoulders controlled.",
  "steps": [
   "Bend the elbows to lower through a comfortable range.",
   "Keep the shoulder position controlled rather than dropping into the bottom.",
   "Press through the hands to return without forcefully locking the elbows."
  ],
  "mistakes": [
   "Do not lower farther than you can lift from under control.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose an incline close-grip push-up on a secured support."
 },
 "pullup": {
  "start": "Hang from a secure bar with active shoulders.",
  "steps": [
   "Draw the elbows down to pull your body upward.",
   "Bring the chin over the bar without craning the neck or swinging.",
   "Lower slowly to a comfortable controlled hang."
  ],
  "mistakes": [
   "Do not kip, jerk or relax suddenly into the bottom.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose a light band or cable pulldown that you can control."
 },
 "close-bench": {
  "start": "Lie on a firm bench inside a rack with safety arms set correctly. Grip the bar near shoulder width with wrists above the forearms.",
  "steps": [
   "Lower the bar toward the lower chest with elbows comfortably near your sides.",
   "Keep the feet planted and shoulders supported.",
   "Press up without bouncing and rack the bar safely."
  ],
  "mistakes": [
   "Do not grip with hands touching or use a load you cannot rack safely.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter bar or try close-grip push-ups."
 },
 "hanging-knee": {
  "start": "Hang from a secure bar with shoulders controlled and space to move your legs without hitting anything.",
  "steps": [
   "Bend the knees and curl them toward your chest with a small pelvic tilt.",
   "Keep the torso steady without swinging.",
   "Lower the legs slowly to a controlled hang."
  ],
  "mistakes": [
   "Do not kick upward or hang past the point where your grip opens.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose a floor reverse crunch if grip or shoulder control limits you."
 },
 "hanging-leg": {
  "start": "Hang from a secure bar with shoulders controlled and space to lift your legs safely.",
  "steps": [
   "Raise the legs in front through a manageable range with a gentle pelvic curl.",
   "Keep knees softly bent if needed and avoid swinging.",
   "Lower the legs slowly to the starting position."
  ],
  "mistakes": [
   "Do not jerk the legs or sacrifice grip to lift higher.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose hanging knee raises or a controlled floor reverse crunch."
 },
 "turkish": {
  "start": "Practise the sequence without weight first. Lie on your back with the working knee bent and a light kettlebell stable above that shoulder.",
  "steps": [
   "Roll to the opposite forearm, press to the hand, lift the hips and sweep the free leg behind into half-kneeling.",
   "Bring the torso upright and stand while keeping the bell stable overhead.",
   "Reverse the same controlled sequence to lie down, then complete the other side."
  ],
  "mistakes": [
   "Do not add load before the transitions and overhead position are familiar.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Practise the unloaded roll-to-elbow or half get-up before the full sequence."
 },
 "wrist-flexion": {
  "start": "Sit on a stable seat and support the working forearm on your thigh, palm up and hand just beyond the knee. Hold the light resistance securely.",
  "steps": [
   "Curl only the wrist upward through a comfortable range.",
   "Keep the forearm supported and fingers securely around the handle or band.",
   "Lower the hand slowly and complete the other side."
  ],
  "mistakes": [
   "Do not open your grip or lift your elbow to move more weight.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use very light resistance and a smaller wrist movement."
 },
 "wrist-extension": {
  "start": "Sit on a stable seat and support the working forearm on your thigh, palm down and hand just beyond the knee. Hold very light resistance.",
  "steps": [
   "Lift the back of the hand gently against the resistance.",
   "Keep the forearm on the thigh with the elbow still.",
   "Lower the hand slowly and complete the other side."
  ],
  "mistakes": [
   "Do not lift the whole forearm or force the wrist backward.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use less resistance and a smaller comfortable wrist movement."
 },
 "pronation": {
  "start": "Sit on a stable seat with the forearm supported on your thigh, elbow bent and thumb pointing upward. Hold a very light dumbbell securely at its centre.",
  "steps": [
   "Turn the palm gently toward the floor.",
   "Keep the elbow still and use a small comfortable rotation.",
   "Return slowly to thumb-up and complete the other side."
  ],
  "mistakes": [
   "Do not force the end of the rotation or swing the elbow.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Practise the same rotation without a weight."
 },
 "supination": {
  "start": "Sit on a stable seat with the forearm supported on your thigh, elbow bent and thumb pointing upward. Hold a very light dumbbell securely at its centre.",
  "steps": [
   "Turn the palm gently toward the ceiling.",
   "Keep the elbow still and avoid forcing the end of the range.",
   "Return slowly to thumb-up and complete the other side."
  ],
  "mistakes": [
   "Do not twist the upper arm or use a load that pulls the wrist out of line.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Practise the same rotation without a weight."
 },
 "grip-hold": {
  "start": "Stand tall with one manageable weight beside your body, wrist straight and a clear space to put it down.",
  "steps": [
   "Lift and hold the weight with the shoulder relaxed.",
   "Keep breathing and stay still without walking or leaning.",
   "Lower the weight safely before the grip opens, then change hands."
  ],
  "mistakes": [
   "Do not hold until the weight slips or your wrist bends out of line.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter weight and a shorter hold."
 },
 "wall-slide": {
  "start": "Stand with your back near a wall, feet planted and arms bent comfortably against or near the wall.",
  "steps": [
   "Slide the arms upward through a comfortable shoulder range.",
   "Keep ribs controlled and avoid leaning your lower back away from the wall.",
   "Slide the arms down slowly to the starting position."
  ],
  "mistakes": [
   "Do not force your wrists or shoulders flat against the wall.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a shorter arm slide without pushing into the wall."
 },
 "halo": {
  "start": "Stand with feet steady and hold a light kettlebell securely by the horns with both hands in front of your chest.",
  "steps": [
   "Guide the bell slowly around one side of your head.",
   "Keep the neck still and the ribs controlled as the bell passes behind the head.",
   "Return to the chest and repeat in the other direction."
  ],
  "mistakes": [
   "Do not circle a weight you cannot grip securely or force the shoulders.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter bell and practise a smaller comfortable circle."
 },
 "band-high-pull": {
  "start": "Stand securely on the middle of a long band with one end in each hand and feet about hip-width apart.",
  "steps": [
   "Use a small hip drive to guide the hands upward close to your torso.",
   "Let elbows bend only through a comfortable range while keeping wrists steady.",
   "Lower the hands slowly and reset the hip hinge."
  ],
  "mistakes": [
   "Do not force elbows high or let the band slip from under your feet.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Practise a light band deadlift before adding the high pull."
 },
 "climber": {
  "start": "Start in a high plank with hands under shoulders and a steady line through your body.",
  "steps": [
   "Bring one knee toward your chest through a comfortable range.",
   "Keep your shoulders over the hands and avoid bouncing the hips.",
   "Return the foot and alternate knees at a controlled pace."
  ],
  "mistakes": [
   "Do not rush or let your lower back sag.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Place your hands on a secured raised surface and step the knees slowly."
 },
 "prone-y": {
  "start": "Lie face down with forehead supported comfortably and arms reaching diagonally overhead in a Y.",
  "steps": [
   "Lift the arms gently a small distance from the floor.",
   "Keep the neck relaxed, chest down and shoulders away from your ears.",
   "Lower the arms slowly to the floor."
  ],
  "mistakes": [
   "Do not arch your back or shrug to lift higher.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a very small unweighted lift or a prone W raise."
 },
 "single-calf": {
  "start": "Stand on the working foot near stable support with the other foot lifted comfortably. Hold any weight securely with a free hand available for balance.",
  "steps": [
   "Raise the heel of the standing foot through a controlled range.",
   "Keep your ankle steady and avoid locking your knee.",
   "Lower the heel slowly and complete the other leg."
  ],
  "mistakes": [
   "Do not bounce or roll onto the outside edge of your foot.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use both feet without added weight while holding support."
 },
 "drag-curl": {
  "start": "Stand tall with the bar or dumbbells in front of your thighs, palms forward and a comfortable grip.",
  "steps": [
   "Bend the elbows while drawing them gently backward so the weight stays close to your torso.",
   "Keep your shoulders relaxed and avoid leaning backward.",
   "Lower the weight slowly along your torso as the elbows return toward your sides."
  ],
  "mistakes": [
   "Do not swing your back or force the shoulders behind a comfortable position.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose a lighter ordinary biceps curl with upper arms still."
 },
 "two-hand-kb-curl": {
  "start": "Stand tall holding one light kettlebell securely with both hands in front of your thighs. Keep elbows near your sides.",
  "steps": [
   "Bend the elbows to curl the bell toward your chest.",
   "Keep your torso still and avoid bending the wrists under the bell.",
   "Lower the bell slowly to the starting position."
  ],
  "mistakes": [
   "Do not swing the bell or use a grip that can slip.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter kettlebell or a light band curl."
 },
 "crossbody-hammer": {
  "start": "Stand tall with a dumbbell in each hand, palms inward and elbows near your sides.",
  "steps": [
   "Curl one weight toward the opposite shoulder.",
   "Keep your wrist neutral and avoid turning your whole torso.",
   "Lower slowly and alternate arms, completing the target on each arm."
  ],
  "mistakes": [
   "Do not swing the weight across the body or lift the shoulder toward your ear.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter ordinary hammer curl."
 },
 "cable-hammer": {
  "start": "Face a low pulley with a rope attachment, holding its ends with palms facing inward and elbows beside your body.",
  "steps": [
   "Bend the elbows to curl the rope ends toward your shoulders.",
   "Keep your torso upright and wrists neutral.",
   "Lower the attachment slowly without letting the stack crash."
  ],
  "mistakes": [
   "Do not lean backward or let the shoulders lift the load.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Reduce the cable load or choose a light dumbbell hammer curl."
 },
 "band-reverse-curl": {
  "start": "Stand securely on the middle of a long light band and hold the ends with palms facing down, elbows near your sides.",
  "steps": [
   "Bend the elbows to curl against the band tension.",
   "Keep wrists straight and torso upright.",
   "Lower the hands slowly without letting the band pull them down suddenly."
  ],
  "mistakes": [
   "Do not let the band slip or your wrists fold forward.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a lighter band or a smaller comfortable elbow range."
 },
 "crossbody-extension": {
  "start": "Lie on the floor with knees bent, holding one light dumbbell above your chest and the free arm supported.",
  "steps": [
   "Bend the working elbow to bring the weight toward the opposite shoulder.",
   "Keep the upper arm steady and the weight clear of your face.",
   "Straighten the elbow to return above the chest and complete the other arm."
  ],
  "mistakes": [
   "Do not drop the weight onto your shoulder or swing your upper arm.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose a lighter neutral-grip lying extension or a light pushdown."
 },
 "single-hipthrust": {
  "start": "Rest your upper back on a low, secured bench. Plant the working foot and lift the other foot comfortably.",
  "steps": [
   "Press through the planted foot to lift your hips.",
   "Keep the pelvis level and stop before your lower back arches.",
   "Lower slowly, then switch the planted foot for the other side."
  ],
  "mistakes": [
   "Do not twist the hips or use a support that can slide.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Choose a two-leg bodyweight hip thrust or a floor bridge."
 },
 "wall-calf": {
  "start": "Place your hands against a sturdy wall and lean slightly into them with a straight body line and feet planted.",
  "steps": [
   "Raise the heels by pressing through the balls of your feet.",
   "Keep your body line steady and ankles from rolling outward.",
   "Lower the heels slowly to the floor."
  ],
  "mistakes": [
   "Do not bounce or shift all your weight onto the outer edges of your feet.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Stand more upright and use a smaller supported heel raise."
 },
 "reverse-lunge": {
  "start": "Stand tall with feet steady and any weight held securely. Leave clear space behind you.",
  "steps": [
   "Step one foot backward and bend both knees through a comfortable range.",
   "Keep the front foot planted and its knee following the toes.",
   "Press through the front foot to return to standing and alternate or complete both legs as specified."
  ],
  "mistakes": [
   "Do not drop the back knee onto the floor or let the front knee collapse inward.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a shorter unweighted step or a supported split squat."
 },
 "forward-lunge": {
  "start": "Stand tall with feet steady and any weight held securely. Leave clear space in front of you.",
  "steps": [
   "Step one foot forward and bend both knees through a comfortable range.",
   "Keep the front knee aligned with its toes and the trunk steady.",
   "Push through the front foot to return to the start, then complete both legs."
  ],
  "mistakes": [
   "Do not take a step you cannot brake under control.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use a short-range unweighted reverse lunge or a supported split squat."
 },
 "walking-lunge": {
  "start": "Stand tall in a clear level walking space with any weights securely by your sides.",
  "steps": [
   "Step forward and bend both knees through a comfortable range.",
   "Keep the leading foot planted and its knee following the toes.",
   "Push through the leading leg and bring the rear leg forward into the next controlled step."
  ],
  "mistakes": [
   "Do not rush the transition or use a space with obstacles.",
   "Do not hold your breath or continue after you lose control of the movement."
  ],
  "easier": "Use stationary reverse lunges or a supported split squat."
 }
};
function coachingRecipeKey(m){
 const id=m.id||'',family=m.family||'',eq=m.equipment||[];
 if(family==='floor-press')return 'floor-press';
 if(family==='chest-press')return /band|cable/.test(id)?'standing-chest-press':'bench-press';
 if(family==='pushup'){if(id==='pike')return 'pike';if(/wall/.test(id))return 'wall-pushup';if(/incline/.test(id))return 'incline-pushup';if(/kneel|kneepush/.test(id))return 'knee-pushup';if(/eccentric/.test(id))return 'eccentric-pushup';return 'pushup';}
 if(family==='shoulder-press'){if(id==='seated')return 'seated-overhead';if(/z-press/.test(id))return 'z-press';if(/half-kneeling/.test(id))return 'half-kneeling-press';if(/band-overhead-press/.test(id))return 'band-overhead';return 'standing-overhead';}
 if(family==='triceps-overhead'){if(eq.includes('Resistance Bands'))return 'band-overhead-extension';if(eq.includes('Pulley'))return 'cable-overhead-extension';return 'triceps-overhead';}
 if(family==='row'){if(id==='new-inverted-row')return 'inverted-row';if(id==='new-chest-supported-row')return 'supported-row';if(id==='pulleyrow'||id==='bandrow')return 'seated-row';if(/single-arm-cable-row|band-high-row/.test(id))return 'standing-row';return 'bent-row';}
 if(family==='curl'){if(/drag-curl/.test(id))return 'drag-curl';if(id==='kbcurl')return 'two-hand-kb-curl';if(id==='selfcurl')return 'self-curl';if(/seated/.test(id))return 'seated-curl';if(eq.includes('Resistance Bands'))return 'band-curl';if(eq.includes('Pulley'))return 'cable-curl';return 'curl';}
 if(family==='hammer-curl')return /cross-body/.test(id)?'crossbody-hammer':/cable/.test(id)?'cable-hammer':'hammer-curl';
 if(family==='reverse-curl')return /zottman/.test(id)?'zottman-curl':/band/.test(id)?'band-reverse-curl':'reverse-curl';
 if(family==='supported-curl')return /incline/.test(id)?'incline-curl':'supported-curl';
 if(family==='lying-extension')return /tate/.test(id)?'tate-press':/cross-body/.test(id)?'crossbody-extension':'lying-extension';
 if(family==='hollow')return /rocks/.test(id)?'hollow-rock':'hollow-hold';
 if(family==='plank'){if(id==='new-copenhagen')return 'copenhagen';if(id==='sidelift')return 'side-plank-abduction';if(/kneeling-side/.test(id))return 'knee-side-plank';if(/side-plank/.test(id))return 'side-plank';if(/shoulder-taps/.test(id))return 'plank-taps';if(/step-outs/.test(id))return 'plank-stepouts';if(/bear-plank/.test(id))return 'bear-plank';return 'front-plank';}
 if(family==='squat')return id==='sitstand'?'sitstand':'squat';
 if(family==='rdl')return /single-leg|singlehinge/.test(id)?'single-rdl':'rdl';
 if(family==='lunge')return /lateral/.test(id)?'lateral-lunge':/walking/.test(id)?'walking-lunge':/forward/.test(id)?'forward-lunge':'reverse-lunge';
 if(family==='split')return id==='new-bulgarian'?'bulgarian':'split-squat';
 if(family==='hipthrust')return /single/.test(id)?'single-hipthrust':'hipthrust';
 if(family==='bridge')return /single/.test(id)?'single-bridge':'bridge';
 if(family==='calf'){if(/wall-lean/.test(id))return 'wall-calf';if(/seated/.test(id))return 'seated-calf';if(/single/.test(id))return 'single-calf';if(/bent-knee|kneecalf/.test(id))return 'bent-calf';return 'calf';}
 if(family==='march')return id==='marchbridge'?'bridge-march':'march';
 if(family==='abduction'){if(/sideleg|side-lying/.test(id))return 'abduction-side';if(/hydrant|quadruped/.test(id))return 'abduction-quadruped';if(/seated/.test(id))return 'abduction-seated';return 'abduction-standing';}
 if(family==='adduction')return /side-lying/.test(id)?'adduction-side':'adduction-standing';
 if(family==='deadbug')return /heel-slide/.test(id)?'heel-slide':'deadbug';
 if(family==='fly')return /floor/.test(id)?'fly-floor':/bench/.test(id)?'fly-bench':'fly-standing';
 if(family==='pullover')return /straight-arm/.test(id)?'straight-pulldown':'pullover';
 if(family==='crunch'){if(/reverse/.test(id))return 'reverse-crunch';if(/bicycle/.test(id))return 'bicycle';if(/cable/.test(id))return 'cable-crunch';return 'crunch';}
 if(family==='walkout')return 'ham-walkout';
 if(family==='hamcurl')return /slider/.test(id)?'slider-curl':/seated/.test(id)?'seated-hamcurl':'standing-hamcurl';
 if(family==='stepup')return /lateral/.test(id)?'lateral-stepup':'stepup';
 if(family==='legextension')return id==='reverse-nordic'?'reverse-nordic':'legextension';
 if(family==='forearm-rotation')return /pronation/.test(id)?'pronation':'supination';
 const singles={'pullapart':'pullapart','high':'high-pull','dbhigh':'high-pull','bandpull':'band-high-pull','wheel':'wheel','vup':'vup','twist':'twist','climber':'climber','march':'squat-knee-drive','wallslide':'wall-slide','halo':'halo','lib-wall-triceps-extensions':'wall-triceps','lib-prone-y-raises':'prone-y','lib-heel-taps':'heel-taps','lib-supine-toe-taps':'toe-taps','lib-seated-knee-tucks':'knee-tucks','lib-quadruped-hip-extension':'quadruped-extension','lib-band-donkey-kick':'quadruped-extension','lib-prone-bent-knee-hip-extension':'prone-hip-extension','lib-monster-walk':'band-walk','lib-diagonal-backward-band-walk':'band-walk','bandwalk':'band-walk','lib-reverse-clamshell':'reverse-clamshell','lib-standing-band-hip-flexion':'hip-flexion','lib-step-jacks':'step-jacks','lib-jumping-jacks':'jumping-jacks','lib-standing-cross-body-knee-drive':'crossbody-knee','lib-standing-shadow-boxing':'boxing','lib-squat-to-calf-raise':'squat-calf','lib-step-back-burpee':'burpee','lib-skater-steps':'skater','lib-bear-crawl-steps':'bear-crawl','new-dip':'dip','new-pullup':'pullup','new-chinup':'pullup','new-close-bb-bench':'close-bench','new-hanging-knee':'hanging-knee','new-hanging-leg':'hanging-leg','new-turkish':'turkish'};
 return singles[id]||family;
}
function editorialExerciseGuide(m){
 const key=coachingRecipeKey(m),recipe=COACHING_RECIPES[key];
 return recipe?{...recipe,cue:m.description,variant:m.description,source:'editorial-family',recipe:key}:null;
}
const guideById=new Map(EXERCISE_GUIDES.flatMap(([ids,cue,start,steps,mistakes,easier])=>ids.map(id=>[id,{cue,start,steps,mistakes,easier}])));
const movementDetails={
 "bandpush": {
  "start": "Set two non-rolling dumbbells on a non-slip floor. Pin the band ends under your grips, with the band across your upper back below the neck. If anything slips, use regular push-ups."
 },
 "closepush": {
  "start": "Start in a high plank with hands at shoulder width and elbows close to your sides."
 },
 "lib-staggered-push-ups": {
  "start": "In a high plank, place one hand slightly ahead of the other. Switch positions each set."
 },
 "lib-hand-release-push-ups": {
  "0": "Lower your chest to the floor, briefly lift both hands and place them back under your shoulders."
 },
 "tempo": {
  "0": "Lower your chest in three seconds."
 },
 "pausepush": {
  "0": "Lower your chest and pause just above the floor."
 },
 "lib-arnold-press": {
  "0": "Press overhead while gradually turning your palms forward.",
  "2": "Reverse the rotation as you lower the dumbbells to shoulder height.",
  "start": "Stand tall with dumbbells in front of your shoulders, palms facing you."
 },
 "lib-barbell-floor-press": {
  "start": "Lie on the floor inside a rack with safety arms set to catch the bar above your chest. Unrack with wrists over elbows."
 },
 "lib-dumbbell-scaption-raise": {
  "0": "Raise your arms slightly forward of your sides, thumbs up.",
  "start": "Stand tall with a light dumbbell in each hand and elbows slightly bent."
 },
 "doublekb-ohp": {
  "0": "Press both kettlebells overhead together.",
  "start": "Rest one kettlebell at each shoulder, wrists straight and elbows close to your body."
 },
 "doublekb-alternatingpress": {
  "0": "Press one kettlebell overhead. Keep the other at your shoulder.",
  "2": "Lower to your shoulder, then switch arms.",
  "start": "Rest one kettlebell at each shoulder, wrists straight and elbows close to your body."
 },
 "doublekb-frontsquat": {
  "start": "Rest one kettlebell at each shoulder, wrists straight and elbows close to your body."
 },
 "new-back-squat": {
  "start": "Set safety arms just below squat depth. Rest the bar on your upper back, clear of your neck. Unrack and brace."
 },
 "new-front-squat": {
  "start": "Set safety arms just below squat depth. Rest the bar on the front of your shoulders. Keep elbows high as you unrack and squat."
 },
 "lib-dumbbell-front-squat": {
  "start": "Hold a dumbbell at each shoulder and plant both feet firmly."
 },
 "lib-kettlebell-sumo-squat": {
  "start": "Take a wide stance, toes slightly out. Hold one weight securely with both hands between your thighs."
 },
 "lib-dumbbell-sumo-squat": {
  "start": "Take a wide stance, toes slightly out. Hold one weight securely with both hands between your thighs."
 },
 "sumosquat": {
  "start": "Stand with feet wide and toes slightly out."
 },
 "lib-paused-bodyweight-squat": {
  "0": "Bend hips and knees, then pause briefly at a comfortable depth."
 },
 "kickstand": {
  "start": "Hold the weight close to your thighs. Rest your back toes lightly on the floor with most of your weight on the front foot."
 },
 "lib-kettlebell-kickstand-romanian-deadlift": {
  "start": "Hold the weight close to your thighs. Rest your back toes lightly on the floor with most of your weight on the front foot."
 },
 "lib-kettlebell-reverse-lunge": {
  "start": "Hold the weight securely against your chest with both hands. Keep your feet stable."
 },
 "lib-sandbag-reverse-lunge": {
  "start": "Hold the weight securely against your chest with both hands. Keep your feet stable."
 },
 "sandbag": {
  "start": "Hold the weight securely against your chest with both hands. Keep your feet stable."
 },
 "lib-tempo-goblet-squat": {
  "start": "Hold the weight securely against your chest with both hands. Keep your feet stable."
 },
 "dbreverselunge": {
  "start": "Hold a weight in each hand by your sides. Make sure your path is clear."
 },
 "doublekb-reverselunge": {
  "start": "Hold a weight in each hand by your sides. Make sure your path is clear."
 },
 "lib-dumbbell-forward-lunges": {
  "start": "Hold a weight in each hand by your sides. Make sure your path is clear."
 },
 "lib-dumbbell-walking-lunges": {
  "start": "Hold a weight in each hand by your sides. Make sure your path is clear."
 },
 "doublekb-calf": {
  "start": "Hold a weight in each hand by your sides. Make sure your path is clear."
 },
 "lib-monster-walk": {
  "0": "Take short diagonal steps forward, alternating feet.",
  "2": "Maintain band tension between steps."
 },
 "lib-diagonal-backward-band-walk": {
  "0": "Check behind you. Take short diagonal steps backward, alternating feet.",
  "2": "Maintain band tension between steps."
 },
 "bandwalk": {
  "0": "Take small steps sideways."
 },
 "new-pullup": {
  "start": "Hang from a secure bar, palms facing away and hands just wider than shoulders. Keep shoulders active."
 },
 "new-chinup": {
  "start": "Hang from a secure bar with palms facing you. Keep shoulders active."
 },
 "lib-band-resisted-march": {
  "start": "Stand tall with a light loop band around the middle of both shoes."
 },
 "bandsquat": {
  "start": "Stand securely on the band with its ends at shoulder height."
 },
 "lib-band-romanian-deadlift": {
  "start": "Stand securely on the band and hold the ends in front of your thighs."
 },
 "lib-single-leg-bent-knee-calf-raise": {
  "1": "Keep the working knee slightly bent and the ankle steady."
 }
};
function exerciseGuideData(m){
 if(!m)return null;const known=MOVES[m.id]||Object.values(MOVES).find(x=>x.name===m.name);
 // Respect coaching edited by the user.
 const guide=known&&(!m.description||m.description===known.description)?guideById.get(known.libraryAlias||known.id)||guideById.get(known.id)||editorialExerciseGuide(known):null;
 if(!guide)return null;
 const detail=movementDetails[known.libraryAlias||known.id];
 return detail?{...guide,start:detail.start||guide.start,steps:guide.steps.map((step,i)=>detail[i]||step)}:guide;
}
function quickMovementCue(m){return exerciseGuideData(m)?.cue||m?.description||'';}
function movementGuide(m){
 if(!m)return '';m=reviewedMovement(m);const g=exerciseGuideData(m);
 const list=(items,tag)=>`<${tag}>${items.map(text=>`<li>${esc(text)}</li>`).join('')}</${tag}>`;
 return `<section class="movement-coaching" aria-label="Exercise instructions">${movementArt(m,true)}${g?`<h4>Starting position</h4><p>${esc(g.start)}</p><h4>Three steps</h4>${list(g.steps,'ol')}`:`<h4>How to move</h4><p>${esc(m.description)}</p>`}${usefulCount(m)}${g?`<details class="guide-more"><summary>Watch for these mistakes</summary>${list(g.mistakes,'ul')}</details><details class="guide-more"><summary>Easier option</summary><p>${esc(g.easier)}</p></details>`:''}</section>`;
}
function exerciseInstructionPanel(m){return m?`<details class="exercise-instructions"><summary>How to do this exercise</summary>${movementGuide(m)}</details>`:'';}
// Build full choice instructions on first opening so a large library stays fast.
document.addEventListener('toggle',event=>{
 const details=event.target;
 if(!details.matches?.('.option-details[data-guide-name]')||!details.open||details.dataset.guideReady)return;
 const m=MOVES[details.dataset.guideId]||Object.values(MOVES).find(move=>move.name===details.dataset.guideName),body=details.querySelector('.choice-guide-content');
 if(!m||!body)return;
 body.innerHTML=movementGuide(m);details.dataset.guideReady='true';translateDOM(body);
},true);

function examplesLink(m){return m?`<a class="examples-link" data-examples-name="${esc(m.name)}" href="https://www.google.com/search?tbm=vid&amp;q=${encodeURIComponent(m.name+' exercise technique')}" target="_blank" rel="noopener noreferrer" title="Search Google Videos for this exercise">${localizedText(message('Instruction video'))}</a>`:'';}
