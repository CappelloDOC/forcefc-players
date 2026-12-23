// Built in Winter U13 & U14: program calendar and workouts. Edit here to change the program.
const DOW=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const TRACKS=[["dev","Developing 13–16"],["mat","Mature 17–19"]];
const DT={td:["Practice day","var(--slate)"],la:["Legs A","var(--blue)"],lb:["Legs B","var(--blue)"],cr:["Core & injury-proofing","var(--slate)"],rec:["Light day","var(--silver)"],rest:["Day off","transparent"],off:["Holiday – off","transparent"],test:["Test day","var(--ink)"]};
const DAYNOTE={td:"Before practice: do the Mobility Before routine (or your coach runs it with the team). After practice (or later today): core, push-ups and rows, calves and feet, then the Mobility After routine. No jumping today.",rest:"Rest up. A walk or light stretching is fine. Days off don't break your streak.",la:"Home workout: leg strength. About 45 minutes.",lb:"Home workout: jumps first, then one-leg strength. About 45 minutes.",cr:"Home workout: core, push-ups and rows, and exercises that help prevent injuries. About 45 minutes.",rec:"Light bands, stretching and balance. No strength work, no jumping.",off:"Take the day off. Optional: 1 round of bands.",test:"Do the band warm-up, then the tests while you're fresh, then stretch. Type your results in the Test day box."};
// Winter 2 (from Jan 4): each player sets their week in Player info (team training days, futsal, team conditioning).
// buildW2 (below) turns those picks into the week. Mobility before and stretching after every training, futsal and game.
// A page can set window.BIW_CAL / BIW_NWK before loading this file to run its own calendar.
const NWK=window.BIW_NWK||6;
const CAL=window.BIW_CAL||[
 {m:"2026-11-30",wk:0,blk:1,preview:1,lbl:"Get-set week",f:"Get set · set up and try a few exercises",
  pb:"Set up your player info, look through your week, watch the videos and try a few exercises at a light pace. Next week is an Explore week.",
  pn:"Get-set week: try 1 round of anything that looks new, at a light pace. Focus on form and watch the videos.",dn:"Get-set week: 1 round, light pace."},
 {m:"2026-12-07",wk:0,blk:1,preview:1,lbl:"Explore week",f:"Explore · try every workout, find what works for you",
  pb:"Try every workout at your own pace and find what you like. Write it in your journal. It doesn't count toward your stats yet.",
  pn:"Explore week: try every workout at your own pace. Add a round if it feels good. Write what you tried in your journal.",dn:"Explore week: your pace, try it all."},
 {m:"2026-12-14",wk:1,blk:1,f:"First real week · full sessions"},
 {m:"2026-12-21",wk:2,blk:1,f:"Christmas break · keep working, add cardio",off:[3,4],brk:1},
 {m:"2026-12-28",wk:3,blk:1,f:"Holiday break · keep working, add cardio",off:[4],brk:1},
 {m:"2027-01-04",wk:4,blk:2,ph:0,custom:1,f:"Winter 2 · new weekly rhythm, learn the sessions"},
 {m:"2027-01-11",wk:5,blk:2,ph:1,custom:1,f:"Winter 2 · hardest week"},
 {m:"2027-01-18",wk:6,blk:2,ph:2,custom:1,f:"Lighter week · fitness testing is the first week of Feb",deload:1}];
const BREAK=["la","cr","rec","lb","cr","rec","rest"];
const SHORT={td:"Practice",la:"Legs A",lb:"Legs B",cr:"Core",rec:"Light",rest:"Day off",off:"Holiday",test:"Test day"};
const TESTN={1:"First tests",3:"Middle tests",6:"Final tests"};
const BANDS=[["Banded glute bridge","Mini band above knees","banded glute bridge mini band"],["Clamshell","Each side","banded clamshell exercise"],["Lateral band walk","Each way","lateral band walk"],["Monster walk","Forward and back","monster walk resistance band"],["Banded squat","Knees out against the band","mini band squat"],["Standing hip kickback","Each leg","standing banded hip extension kickback"],["Pallof press","Each side, long band","pallof press resistance band"],["Band pull-apart","Long band","band pull apart"]];
const BANDDOSE={td:"Go through the list 1 time, 10 reps each",la:"Go through the list 2 times, 15 reps each",lb:"Go through the list 2 times, 15 reps each",cr:"Go through the list 2 times, 15 reps each",rec:"Go through the list 1 time, 10 reps each, light band"};
const CORE1=[["Dead bug","8 each side, slow exhale","dead bug exercise"],["Bird dog","8 each side, 2-sec hold","bird dog exercise"],["Front plank","30–45 sec","front plank proper form"],["Side plank","20–30 sec each side","side plank proper form"],["Pallof press hold","20 sec each side","pallof press hold isometric"],["Copenhagen plank, knee on the bench","15–20 sec each side","copenhagen plank knee on the bench"],["Glute bridge march","8 each side","glute bridge march"]];
const CORE2=[["Banded dead bug","10 each side","banded dead bug"],["Plank, alternating arm reach","8 each side","plank alternating arm reach"],["Side plank + top-leg raise","8 each side","side plank leg raise"],["Split-stance Pallof press","10 each side","split stance pallof press"],["Copenhagen plank",["15–20 sec each side, knee on the bench","15–25 sec each side, knee on the bench","15–20 sec each side, knee on the bench","15–25 sec each side, foot on the bench"],"copenhagen plank foot on the bench"],["Bear crawl shoulder taps","10 each side","bear plank shoulder taps"],["Single-leg glute bridge","10 each side","single leg glute bridge"]];
const FEET=[["Jump rope, two feet","3×30 sec|3×45 sec, add alternating feet|3×45 sec|3×60 sec, add side-to-side","jump rope basic bounce beginner"],["Single-leg pogo hops","2×8 each|2×12 each|2×12 each|3×12 each + clock hops","single leg pogo hops ankle"],["Single-leg calf raise, straight knee","2×12 each, 3-sec lower|2×15 each|3×12 each|3×10 each holding a backpack with books","single leg calf raise off step"],["Bent-knee calf raise (soleus)","2×12 each|2×15 each|3×12 each|3×10 each holding a backpack with books","bent knee calf raise soleus"],["Toe walks + heel walks","20 m each","toe walks heel walks exercise"]];
const CALF=[["Single-leg calf raise, straight knee","1×12–15 each, 3-sec lower","single leg calf raise off step"],["Bent-knee calf raise (soleus)","1×12–15 each","bent knee calf raise soleus"],["Toe walks + heel walks","20 m each","toe walks heel walks exercise"]];
const LEGA=[["Circuit 1 · Bulgarian split squat, back foot on a couch or bench","2×6–8 each, bodyweight|3×6–8 each, 3-sec lower|3×8 each, 3-sec lower|3×6–8 each, holding a dumbbell or backpack","bulgarian split squat proper form"],["Circuit 1 · Single-leg RDL","2×8 each|3×8 each|3×8 each, heavy band|3×6 each, band or dumbbell","single leg romanian deadlift"],["Circuit 2 · Banded squat","2×12|3×10|3×8|3×6, 2-sec pause","resistance band squat"],["Circuit 2 · Nordic hamstring","Band-assisted 2×4|Partner 2×4|Partner 2×4 (Wk 3: 3×4)|Partner 3×5","nordic hamstring curl partner beginner"],["Circuit 3 · Lateral lunge","2×8 each side|3×8 each side|3×8 each side|3×8 each side, loaded","lateral lunge mini band"],["Circuit 3 · Wall sit","2×30 sec|2×45 sec|2×45 sec|2×60 sec","wall sit proper form"]];
const LEGB=[["Circuit 1 · Step-up, knee height","2×8 each|3×8 each|3×8 each|3×6 each, loaded","step up exercise knee height"],["Circuit 1 · Banded hip thrust","2×12|3×12|3×10|3×8 single-leg","banded hip thrust"],["Circuit 2 · Reverse lunge","2×8 each|3×8 each|3×8 each|3×8 each, loaded","reverse lunge"],["Circuit 2 · Pistol squat to box","2×3 each|3×4 each|3×5 each|3×5 each, lower box","pistol squat to box progression"]];
const JUMPS=[[["Snap-down to stick","3×5","snap down drill landing"],["Lateral hop & stick","2×5 each side","lateral hop and stick"],["Single-leg hop & stick","2×4 each","single leg hop and stick"]],[["Snap-down to stick","2×5","snap down drill landing"],["Split squat jump","2×4 each","split squat jump"],["Lateral bounds","2×4 each side","lateral bounds"],["Broad jump & stick","3×4","broad jump stick landing"]],[["Snap-down to stick","2×5","snap down drill landing"],["Lateral hop & stick","2×5 each side","lateral hop and stick"],["Single-leg hop & stick","2×4 each","single leg hop and stick"],["Broad jump & stick","2×4","broad jump stick landing"]],[["Split squat jump","3×4 each","split squat jump"],["Lateral bounds","3×5 each side","lateral bounds"],["Broad jump & stick","3×4","broad jump stick landing"],["Single-leg bound","2×3 each","single leg bound"]]];
const JNOTE=["About 50 landings total","About 55 landings total","About 55 landings total","About 80 landings total"];
const ROB=[["Copenhagen plank",["Lying on your side, lift your bottom leg; or knee on the bench, 2×15 sec each","Knee on the bench, 2×20 sec each","Knee on the bench, 3×20 sec each","Foot on the bench, 3×20–25 sec each"],"copenhagen adduction exercise progression"],["Banded hamstring curl","2×12","banded hamstring curl prone"],["Single-leg balance","3×30 sec each, eyes closed last set","single leg balance eyes closed"]];
const UPPER=[["Push-ups","2×8–12 (hands on a chair if needed)|3×10–15|3×10–15|3×12–20, 3-sec lower","push up proper form"],["Band row","2×12|3×12|3×12|3×15, heavier band","resistance band row anchored"]];
const POWER=[["Fast band rotation","2×6 each side|2×6 each side|3×6 each side|3×6 each side","resistance band rotation explosive"],["Band chop, high to low","2×6 each side|2×6 each side|3×6 each side|3×6 each side","resistance band wood chop high to low"],["Rotational ball throw at a wall","2×5 each side|2×5 each side|3×5 each side|3×5 each side","rotational medicine ball throw wall"]];
const MOBPRE=[
 {t:"1 · Bands: switch on",d:"About 4 min · 1 time through, 10 reps each",items:[["Banded glute bridge","10","banded glute bridge mini band"],["Clamshell","10 each side","banded clamshell exercise"],["Lateral band walk","10 steps each way","lateral band walk"],["Monster walk","10 steps forward, 10 back","monster walk resistance band"],["Banded squat","10, push knees out","mini band squat"],["Standing hip kickback","10 each leg","standing banded hip extension kickback"]]},
 {t:"2 · Move: loosen up",d:"About 5 min · smooth and controlled, not stretching and holding",items:[["Leg swings, front to back","10 each leg, hold a wall","leg swings front to back warm up"],["Leg swings, side to side","10 each leg","leg swings side to side warm up"],["Ankle rocks","10 each side, knee over toes, heel down","knee to wall ankle mobility drill"],["Walking knee hug","10 steps, rise onto your toes","walking knee hug warm up"],["Walking quad pull","10 steps","walking quad stretch warm up"],["World's greatest stretch","4 each side","worlds greatest stretch soccer"],["Open the gate / close the gate","6 each leg, each way","open the gate close the gate warm up"],["Lateral lunge shift","6 each side, stay low","lateral lunge shift warm up"]]},
 {t:"3 · Ready: get fast",d:"About 3 min · 10–15 m each",items:[["High knees","1 time down","high knees drill"],["Butt kicks","1 time down","butt kicks drill"],["A-skips","1 time down","a skip drill"],["Carioca","1 time each way","carioca drill"],["Build-up runs","3 runs: half speed, three-quarter, almost full","build up sprints warm up"]]}];
const MOBPOST=[
 {t:"1 · Bands: reset",d:"About 2 min · light and slow",items:[["Banded glute bridge","10, slow","banded glute bridge mini band"],["Band pull-apart","15","band pull apart"]]},
 {t:"2 · Stretch: hold and breathe",d:"About 8 min · hold each one 30 seconds, slow breaths, no bouncing",items:[["Calf stretch, straight knee","30 sec each leg, at a wall","standing calf stretch wall"],["Calf stretch, bent knee","30 sec each leg","soleus stretch bent knee"],["Kneeling hip flexor stretch","30 sec each side, squeeze your glute","kneeling hip flexor stretch"],["Lying hamstring stretch with band","30 sec each leg, band around your foot","lying hamstring stretch with band"],["Band leg out to the side","30 sec each leg, same band, let the leg fall out","banded adductor stretch lying"],["Quad stretch","30 sec each leg, standing or lying on your side","quad stretch"],["Figure-4 glute stretch","30 sec each side, lying on your back","figure 4 stretch lying"],["Butterfly stretch","30 sec","butterfly stretch groin"],["Child's pose with side reach","30 sec each side","childs pose side reach"]]}];
const MOB=[["Stretching routine","12 stretches, same as summer","dynamic mobility routine soccer players"],["Balance routine","6 exercises, add a ball","single leg balance exercises soccer"]];
const CARDIO={
 la:{id:"k",title:"Cardio · light",dose:"15–20 min, after the workout or later in the day",items:[["Light cardio","Jog, bike or brisk walk. You should be able to talk the whole time.","easy jog conversation pace"]]},
 lb:{id:"k",title:"Cardio · optional",dose:"10 min",items:[["Light cool-down","Light jog or bike after the jumps. Skip it if your legs feel heavy.",""]]},
 cr:{id:"k",title:"Cardio · intervals",dose:"About 20 min",items:[["Warm up","5 min light jog, bike or jump rope",""],["Intervals","8 rounds: 30 sec fast, 60 sec light. Run, bike or jump rope.","30 second interval running workout"],["Cool down","5 min light, then stretch",""]]},
 rec:{id:"k",title:"Cardio · long and light",dose:"30–40 min",items:[["Keep moving","Walk, bike, swim, skate, sled or play outside. Light pace, keep it fun.",""]]}
};
const TESTS=[
 {id:"push",n:"Push-ups",u:"reps",h:"As many as you can with good form; stop when your hips sag",q:"push up test proper form"},
 {id:"sp",n:"Side plank",u:"sec",lr:1,h:"Hold as long as you can, each side",q:"side plank proper form"},
 {id:"cop",n:"Copenhagen hold",u:"sec",lr:1,h:"Knee on the bench, max 60 sec",q:"copenhagen plank knee on the bench"},
 {id:"ws",n:"Wall sit",u:"sec",h:"Thighs flat, hold as long as you can",q:"wall sit proper form"},
 {id:"cr",n:"Single-leg calf raises",u:"reps",lr:1,h:"All the way up and down, as many as you can",q:"single leg calf raise test"},
 {id:"kw",n:"Knee-to-wall",u:"cm",lr:1,h:"How far your knee bends past your toes: keep heel down, measure toe to wall",q:"knee to wall ankle dorsiflexion test"},
 {id:"bal",n:"Single-leg balance, eyes closed",u:"sec",lr:1,h:"Up to 60 sec",q:"single leg balance eyes closed test"},
 {id:"bj",n:"Standing broad jump",u:"in",h:"Best of 3 tries, freeze the landing",q:"standing broad jump test"},
 {id:"hop",n:"Single-leg hop for distance",u:"in",lr:1,h:"Best of 2 tries each leg, freeze the landing 2 sec",q:"single leg hop for distance test"},
 {id:"rope",n:"Jump rope, 30 sec",u:"jumps",h:"Count every jump",q:"jump rope 30 second test"}];
const EFF=["Light","Solid","Hard","Very hard","All out"];

// Library pieces both pages share.
const MOBLIB={g:"Mobility before and after",list:[...MOBPRE.map((x,k)=>({id:"mp"+k,title:"Before · "+x.t.replace(/^\d · /,""),dose:x.d,items:x.items})),...MOBPOST.map((x,k)=>({id:"mq"+k,title:"After · "+x.t.replace(/^\d · /,""),dose:x.d,items:x.items}))]};
const XLIB=[{id:"ff",title:"Feet & ankles",min:8,dose:"Good before any session",items:FEET},{id:"ip",title:"Injury-proofing",min:8,dose:"Groin, hamstrings, balance",items:ROB},{id:"bd",title:"Bands",min:6,dose:"Go through the list 1–2 times, 10–15 reps each",items:BANDS},{id:"cx",title:"Core",min:10,dose:"Go through the list 2 times",items:CORE2.map(([n,d,q])=>[n,Array.isArray(d)?d[0]:d,q])},{id:"pw",title:"Fast core",min:6,dose:"Move fast, rest fully",items:POWER}];
// Speed & Agility: 10 weeks from Jan 4 (runs past Built in Winter, to Mar 14). Focus: stability and agility for body control.
// One 75-min session a week with the team (coaches run it) and one shorter session on your own.
// Doses step through the phases with "a|b|c|d": weeks 1–3 Control, 4–6 Change direction, 7–9 React, 10 Show it (lighter).
// A different tag game every week: fun first, and every game rewards body control. byWeek blocks pick their item by week (1–10).
const SPD_TAG=[
 ["Wk 1 · Stork freeze tag","Tagged? Freeze on one leg, arms out. A teammate frees you by touching hands. Switch taggers every 60 sec.","freeze tag soccer warm up"],
 ["Wk 2 · Stork safe tag","You're safe while you balance on one leg, for up to 3 sec. Then you have to run again.","stork tag balance game kids"],
 ["Wk 3 · Line tag","Everyone, taggers too, can only move along the field lines. Stop and turn under control at every corner.","line tag game"],
 ["Wk 4 · Gate escape tag","Escape through cone gates. Coach calls a colour and only that colour gate is safe. Cut hard to get there.","cone gate tag game soccer"],
 ["Wk 5 · Everybody's it, shrinking grid","Everyone is a tagger. Tagged? Take 5 lateral hops & stick, then back in. The grid gets smaller every round.","everybody's it tag game"],
 ["Wk 6 · Tail tag","Pinnie tucked in your waistband. Steal tails, protect yours. Shuffle, turn and dodge, no grabbing shirts.","tail tag flag game soccer"],
 ["Wk 7 · Odd-even reaction tag","Partners stand back to back. Coach calls odd or even, one chases and one escapes to a line 10 yd away.","reaction tag partner chase sprint drill"],
 ["Wk 8 · Shadow then tag","Mirror your partner for 5 sec. On the whistle the leader is it and has 5 yd to tag.","mirror drill reaction partner"],
 ["Wk 9 · Dribble tag","Everyone dribbles a ball. Taggers tag with a hand while keeping their own ball close. Lose your ball? You're it.","dribble tag soccer game"],
 ["Wk 10 · Tag tournament","The team votes on its two favourite games from the 10 weeks, then plays a final.","tag game soccer"]];
const SPD_TEAM=[
 {id:"sa",title:"Activation",min:12,dose:"Wake up the hips, ankles and trunk",items:[
   ["Jog, skip, shuffle, backpedal, carioca","3 min, across and back","dynamic warm up soccer shuffle carioca"],
   ["Mini band: side walk, monster walk, glute bridge march","3 min, 10 each","lateral band walk"],
   ["World's greatest stretch + hip openers","3 min","worlds greatest stretch soccer"],
   ["A-march, A-skip, 3 build-up runs","3 min","a skip drill"]]},
 {id:"sl",title:"Single-leg stability",min:13,dose:"Every rep on one leg · freeze every landing for 2 seconds",items:[
   ["Single-leg balance, partner taps","2×20 sec each leg, partner gives light pushes|2×20 sec each leg, eyes on a partner's hand|2×20 sec each leg, catch and pass a ball|1×20 sec each leg","single leg balance perturbation partner","Knee soft, hips level, don't let them move you."],
   ["Single-leg RDL with reach","2×6 each|2×8 each, reach to a cone|3×6 each, reach to 3 cones|2×6 each","single leg romanian deadlift reach","Hinge at the hip, standing knee stays soft."],
   ["Single-leg hop & stick","2×4 each, forward|3×4 each, forward and 45°|3×4 each, 3 directions|2×4 each","single leg hop and stick","Stick it like a statue."],
   ["Lateral bound & stick","2×4 each side, short|3×4 each side|3×4 each side, coach calls the side|2×4 each side","lateral bounds stick landing","Land on the outside foot, knee over toes."],
   ["Copenhagen plank, short lever","2×15 sec each side|2×20 sec each side|2×20 sec each side, long lever if ready|2×15 sec each side","copenhagen plank knee on the bench","Hips up the whole time."]]},
 {id:"sc",title:"Acceleration",min:8,dose:"Full speed, walk back, full rest · \"Push the ground back\"",items:[
   ["Wall drill","2×5 each leg, slow and strong|2×5 each leg, fast switch|2×5 each leg, fast switch|1×5 each leg","wall drill acceleration","Straight line from ankle to head."],
   ["Falling or half-kneeling starts, 10 yd","4 reps|4 reps|3 partner races|3 reps","falling start sprint drill"]]},
 {id:"sd",title:"Change of direction",min:12,dose:"Rest 45–60 sec between reps · \"Get low before you turn\"",items:[
   ["Sprint, stop and stick","4 reps: 10 yd, stop in 3 steps|3 reps: stop in 2 steps|3 reps: stop, then go another way|3 reps","deceleration drill sprint stop","Lower your hips as you slow down."],
   ["Shuffle to sprint","3 each way, shuffle 3 yd then sprint 10|4 each way|4 each way, on the coach's call|3 each way","lateral shuffle to sprint drill"],
   ["5-10-5 shuttle","2 reps, walk-through then half speed|4 reps|4 reps, timed|3 reps, timed","5 10 5 pro agility shuttle","Plant the outside foot, push off low."]]},
 {id:"sr",title:"Reactive agility",min:8,dose:"Eyes up, react, keep your balance",items:[
   ["Mirror drill, with a partner","4×5 sec|5×6 sec|6×6 sec|4×5 sec","mirror drill reaction partner"],
   ["Colour-cone call","4 reps, coach calls the cone|6 reps|6 reps, with a ball|4 reps","reaction cone drill colour call soccer"]]},
 {id:"tg",title:"Tag game",min:12,dose:"A new game every week · play hard, stay on your feet",byWeek:SPD_TAG.map(t=>[t])},
 {id:"sk",title:"Cooldown",min:10,dose:"Light, then stretch and check in",items:[
   ["Light jog and walk","2 min",""],
   ["Stretch: hip flexor, hamstring, groin, calf, quad","30 sec each, each side","soccer cool down stretches"],
   ["Check-in with your coach","Anything sore? Say so now.",""]]}];
const SPD_SOLO=[
 {id:"za",title:"Warm up",min:7,dose:"A space about 10 yards long, 4 markers (cones, shoes, bottles)",items:[
   ["Mini band: side walk, monster walk, glute bridge","1 time through, 10 each","lateral band walk"],
   ["Leg swings and ankle rocks","10 each leg","leg swings front to back warm up"],
   ["A-skips, then 3 build-up runs","10 yd each","a skip drill"]]},
 {id:"zb",title:"Single-leg stability",min:12,dose:"Every rep on one leg · freeze every landing for 2 seconds",items:[
   ["Single-leg balance, reach 3 ways","2×4 each leg|2×4 each leg, eyes closed on the last set|2×4 each leg, toss a ball to yourself|1×4 each leg","single leg balance star excursion reach","Knee over toes, hips level."],
   ["Single-leg RDL","2×6 each|2×8 each|3×8 each, hold a backpack|2×6 each","single leg romanian deadlift","Hips stay square."],
   ["Single-leg squat to a chair","2×5 each|2×6 each|3×6 each, lower chair|2×5 each","single leg box squat","Knee tracks over your middle toe."],
   ["Single-leg hop & stick","2×3 each|2×4 each, forward and 45°|3×4 each, 3 directions|2×3 each","single leg hop and stick"],
   ["Lateral bound & stick","2×3 each side|2×4 each side|3×4 each side|2×3 each side","lateral bounds stick landing"]]},
 {id:"zc",title:"Footwork & change of direction",min:9,dose:"Quality over speed in weeks 1–3",items:[
   ["Quick feet on a line: in-out, side to side, one-foot hops","3×10 sec|3×15 sec|4×15 sec|3×10 sec","quick feet line drills soccer"],
   ["Sprint, stop and stick","4 reps|4 reps, stop in 2 steps|4 reps, stop then go another way|3 reps","deceleration drill sprint stop"],
   ["5-10-5 shuttle","2 reps, half speed|3 reps|4 reps, time it|3 reps, time it","5 10 5 pro agility shuttle","Plant the outside foot, push off low."]]},
 {id:"zd",title:"Acceleration",min:4,dose:"Full speed, walk back",items:[
   ["Falling starts, 10 yd","3 reps|4 reps|4 reps|3 reps","falling start sprint drill"]]},
 {id:"ze",title:"Cool down",min:3,dose:"Hold each stretch 30 sec",items:[
   ["Stretch: hip flexor, hamstring, groin, calf","30 sec each, each side","soccer cool down stretches"]]}];
window.BIW_SPEED={start:"2027-01-04",weeks:10,phases:["Control","Control","Control","Change direction","Change direction","Change direction","React","React","React","Show it · lighter week"],team:SPD_TEAM,solo:SPD_SOLO};
window.BIW_SPDWK=d=>Math.max(0,Math.min(9,Math.floor((d-new Date(window.BIW_SPEED.start+"T00:00:00"))/6048e5)));
window.BIW_SPDPH=d=>{const w=Math.floor((d-new Date(window.BIW_SPEED.start+"T00:00:00"))/6048e5);return w<3?0:w<6?1:w<9?2:3};
// Winter 2 day types (U13 & U14 page only; another page can set its own window.BIW_EXTRA).
// Doses step through the three Winter 2 weeks with "wk4|wk5|wk6" (wk6 is the lighter week).
if(!window.BIW_CAL&&!window.BIW_EXTRA){
// Mobility blocks list the routine's parts, so players tick them right in the session.
const mobItems=L=>L.map(x=>[x.t.replace(/^\d · /,""),x.d.split(" · ")[0]+": "+x.items.map(i=>i[0].replace(/^Banded |^Standing /,"").toLowerCase()).join(" · ")]);
const PRE={id:"pre",title:"Mobility before",min:12,dose:"Same as Daily mobility · Before",items:mobItems(MOBPRE)};
const POST=(w)=>({id:"post",title:"Stretch after "+w,min:10,dose:"Same as Daily mobility · After · hold each stretch 30 sec",items:mobItems(MOBPOST)});
const BALL={id:"ball",title:"Ball work",min:10,dose:"A ball and a little space",items:[
 ["Toe taps","3×30 sec|3×40 sec|2×30 sec","soccer toe taps ball mastery"],
 ["Sole rolls, side to side","3×30 sec each foot|3×40 sec each foot|2×30 sec each foot","sole roll ball mastery soccer"],
 ["Inside–inside, then cut and go","3×30 sec|3×40 sec|2×30 sec","inside inside touches ball mastery"],
 ["Juggling","Beat your record, 3 tries","soccer juggling progression beginner"]]};
window.BIW_EXTRA={
 w2str:{lbl:"Strength night",c:"var(--blue)",sh:"Strength",
  note:"Strength night: 60 minutes, five blocks, on a timer. Reps are targets, not quotas: stop a set before your form breaks down. Played a lot of minutes at the weekend? Do 1 round less. Aim for 5–6 out of 10 effort.",
  sess:[
   {id:"act",title:"Activation",min:10,dose:"1 minute each, in order · keep jumps light, march instead if sore",items:[
     ["1 · Jump rope: basic bounce","1 min","jump rope basic bounce beginner"],
     ["2 · Jump rope: alternating feet","1 min","jump rope alternate foot step"],
     ["3 · World's greatest stretch","1 min, switch sides halfway","worlds greatest stretch soccer"],
     ["4 · 90/90 hip transitions","1 min","90 90 hip transitions"],
     ["5 · Jump rope: boxer step","1 min","jump rope boxer step"],
     ["6 · Lateral lunge with rotation","1 min","lateral lunge with rotation"],
     ["7 · Glute bridge","1 min","glute bridge proper form"],
     ["8 · Jump rope: alternating feet","1 min","jump rope alternate foot step"],
     ["9 · Inchworm to plank","1 min","inchworm to plank"],
     ["10 · Single-leg balance with knee drive","1 min, switch legs halfway","single leg balance knee drive"]]},
   {id:"a",title:"Lower-body strength",min:20,dose:"6 stations · 40 sec work, 20 sec to switch · 2 rounds|6 stations · 40 sec work, 20 sec to switch · 3 rounds if you're ready|6 stations · 40 sec work, 20 sec to switch · 2 rounds, smoother and deeper",items:[
     ["Split squat","6–8 each side","split squat proper form","Control the knee on the way down."],
     ["Single-leg RDL, bodyweight","6 each side","single leg romanian deadlift","Hinge at the hip, hips stay square."],
     ["Lateral lunge","5 each side","lateral lunge proper form","Sit into the hip, control the way back."],
     ["Calf raises, two feet","15|15, then try one leg|15","double leg calf raise slow","Slow on the way down."],
     ["Glute bridge","Two feet|Try one leg|One leg if you can","glute bridge single leg progression","Don't arch your back."],
     ["Sumo squat","10, controlled","sumo squat bodyweight","Knees follow your toes."]]},
   {id:"u",title:"Upper body",min:5,dose:"45 sec work, 15 sec to switch · 1 round",items:[
     ["Push-up","6–10","push up proper form"],
     ["Band row","10","resistance band row anchored"],
     ["Wide push-up","6–8","wide push up"],
     ["Shoulder press","Light band or water bottles","resistance band shoulder press"],
     ["Close-grip push-up","5–8","close grip push up"]]},
   {id:"c",title:"Core",min:15,dose:"40 sec work, 20 sec to switch · 2 rounds|40 sec work, 20 sec to switch · 3 rounds|40 sec work, 20 sec to switch · 2 rounds",items:[
     ["Plank arm reach","Slow, alternate arms","plank alternating arm reach","Keep your hips square."],
     ["Copenhagen plank, short lever","10 sec each side, knee on the bench","copenhagen plank knee on the bench","Hips up the whole time."],
     ["Dead bug","Bent knees, slow","dead bug exercise","Low back stays down."],
     ["Bird dog","Slow, opposite arm and leg","bird dog exercise","Don't twist."],
     ["High-reach march","Controlled knee drive","high knee march arms overhead","Stand tall."]]},
   {id:"rec",title:"Recovery mobility",min:10,dose:"Light, no forcing, nothing that hurts",items:[
     ["Frog pose with rotation","2 min","frog pose hip mobility rotation"],
     ["Kneeling adductor rocks","1 min","kneeling adductor rock back"],
     ["Pigeon stretch","2 min, 1 each side","pigeon stretch"],
     ["Runner's lunge to hamstring shift","2 min","runners lunge hamstring stretch flow"],
     ["Kneeling hip flexor stretch","2 min, 1 each side","kneeling hip flexor stretch"],
     ["Ankle mobility, knee to wall","1 min","knee to wall ankle mobility drill"]]}]},
 w2trA:{lbl:"Training + legs before",c:"var(--slate)",sh:"Train",
  note:"Team training today. At home before you leave (or at the field), do the short leg block, then the Mobility Before routine. After training, stretch. Keep the leg block smooth and controlled: you want fresh legs for practice.",
  sess:[
   {id:"l",title:"Legs before training",min:12,dose:"controlled, not to failure",items:[
     ["Banded split squat","2×8 each|2×8 each, 3-sec lower|1×8 each","banded split squat"],
     ["Single-leg RDL, bodyweight","2×6 each, slow|2×8 each|1×8 each","single leg romanian deadlift"],
     ["Copenhagen plank, knee on the bench","2×15 sec each side|2×20 sec each side|1×20 sec each side","copenhagen plank knee on the bench"],
     ["Single-leg balance, reach 3 ways","1×5 each leg|2×5 each leg|1×5 each leg","single leg balance star excursion reach"]]},
   PRE,
   {id:"t",title:"Team training",min:90,dose:"Tick it when you're done",items:[["Team training","Attention · Intensity · Intent",""]]},
   POST("training")]},
 w2cond:{lbl:"Conditioning night",c:"var(--ink)",sh:"Condition",
  note:"Conditioning night at home: running intervals in a gym, a driveway or any space about 20 yards long, then core and stretching. About 45 minutes. Hard means about 8 out of 10.",
  sess:[
   PRE,
   {id:"k",title:"Conditioning",min:20,dose:"Hard means about 8 out of 10. Walk during the light part.",items:[
     ["15–15s","2 sets of 6 rounds: 15 sec hard run, 15 sec walk. 3 min rest between sets.|3 sets of 6 rounds. 3 min rest between sets.|2 sets of 6 rounds","15 15 interval running soccer conditioning"],
     ["Shuttle runs, 5-10-5","4 reps, 60 sec rest|6 reps, 60 sec rest|4 reps, 60 sec rest","5 10 5 pro agility shuttle"],
     ["Cool-down jog","3 min light",""]]},
   {id:"c",title:"Core to finish",min:6,dose:"Go through the list 2 times",items:[["Front plank","30–45 sec","front plank proper form"],["Side plank","20–30 sec each side","side plank proper form"],["Split-stance Pallof press","10 each side","split stance pallof press"]]},
   POST("conditioning")]},
 w2trB:{lbl:"Training + legs before",c:"var(--slate)",sh:"Train",
  note:"Team training today. Before you leave, do the short landing and hamstring block, then the Mobility Before routine. After training, stretch. Freeze every landing for 2 seconds.",
  sess:[
   {id:"l",title:"Legs before training",min:12,dose:"quality landings, quiet feet",items:[
     ["Snap-down to stick","2×5","snap down drill landing"],
     ["Lateral hop & stick","2×5 each side|2×6 each side|1×5 each side","lateral hop and stick"],
     ["Single-leg hop & stick","2×4 each|2×5 each|1×4 each","single leg hop and stick"],
     ["Nordic hamstring, with a partner","1×4|2×4|1×4","nordic hamstring curl partner beginner"]]},
   PRE,
   {id:"t",title:"Team training",min:90,dose:"Tick it when you're done",items:[["Team training","Attention · Intensity · Intent",""]]},
   POST("training")]},
 w2fut:{lbl:"Futsal",c:"var(--blue2)",sh:"Futsal",
  note:"Futsal today. Mobility Before routine before you play, then stretch after. Hard floors are tough on calves and feet: don't skip the calf stretches.",
  sess:[PRE,{id:"t",title:"Futsal",dose:"Tick it when you're done",items:[["Futsal","Quick feet, sole of the foot, play fast",""]]},POST("futsal")]},
 w2easy:{lbl:"Light day",c:"var(--silver)",sh:"Light",
  note:"Light day: bands, balance and ball work. No strength work, no jumping. Got a game? Tap the game day button below.",
  sess:[
   {id:"b",title:"Bands",min:6,dose:"Go through the list 1 time, 10 reps each, light band",items:BANDS},
   {id:"bal",title:"Balance",min:5,dose:"6 exercises, add a ball",items:[MOB[1]]},
   BALL]},
 spdT:{lbl:"Speed & agility · team",c:"var(--ink)",sh:"Speed",sp:1,
  note:"Speed & agility with your coaches, 75 minutes. Every rep is about body control: land soft, stop on balance, turn low. Tick each block when it's done.",
  sess:SPD_TEAM},
 spdS:{lbl:"Speed & agility · on your own",c:"var(--ink)",sh:"Speed",sp:1,
  note:"Speed & agility on your own, about 35 minutes. Same focus as the team session: control first, then speed. You need about 10 yards and 4 markers. Not the day before a game.",
  sess:SPD_SOLO}
};
// Build a player's Winter 2 week. tr = team training days, fut / tc = futsal / team speed & agility day (-1 = none).
// Players with a team speed session do the solo version on another day; players without one do the solo version once. 0 = Mon … 6 = Sun.
window.BIW_WEEK=(tr,fut,tc)=>{
  const o=Array(7).fill(null),free=d=>o[d]==null;
  const trs=[...new Set(tr)].sort();trs.forEach((d,k)=>o[d]=k%2?"w2trB":"w2trA");
  if(fut>=0&&free(fut))o[fut]="w2fut";
  if(tc>=0&&free(tc))o[tc]="spdT";
  const pick=(order,ok)=>order.find(d=>free(d)&&ok(d));
  const str=pick([0,2,4,5,1,3,6],()=>true);
  if(str!=null)o[str]="w2str";
  {const t=o.indexOf("spdT"),far=d=>(str==null||Math.abs(d-str)>=2)&&(t<0||Math.abs(d-t)>=2);
   const c=pick([2,4,5,1,3,0,6],far)??pick([2,4,5,1,3,0,6],d=>str==null||Math.abs(d-str)>=2)??pick([2,4,5,1,3,0,6],()=>true);if(c!=null)o[c]="spdS"}
  const rest=free(6)?6:pick([5,4,3,2,1,0],()=>true);if(rest!=null)o[rest]="rest";
  return o.map(t=>t||"w2easy");
};
const XL=id=>XLIB.find(x=>x.id===id);
// Library tab. Each block lives in ONE category (cat) and is listed once. Full sessions are lists of block keys,
// so changing a block changes every session that uses it. eq = what you need. Icons are drawn in biw-app.js.
const PT=[
  {id:"pt1",title:"Activation",min:10,dose:"Light pace, move well",items:[
   ["Jump rope","3×45 sec, 15 sec rest: two feet, then alternating feet, then side to side","jump rope basic bounce beginner"],
   ["Lateral band walk","2×10 steps each way","lateral band walk"],
   ["Monster walk","2×10 steps forward and back","monster walk resistance band"],
   ["Banded glute bridge","2×10","banded glute bridge mini band"],
   ["Clamshell","1×10 each side","banded clamshell exercise"],
   ["Leg swings","10 front to back and 10 side to side, each leg","leg swings dynamic warm up soccer"]]},
  {id:"pt2",title:"Ball work at a wall",min:15,dose:"Clean, sharp touches. Rest 30 sec between sets.",items:[
   ["1-touch passing off the wall","2×45 sec, both feet","one touch wall passing soccer"],
   ["2-touch: receive across your body, then pass","2×45 sec each way","two touch wall passing soccer"],
   ["Receive on your back foot and open up","2×45 sec, switch sides each rep","receive back foot open body soccer"],
   ["Juggling or free touches","2–3 min","soccer juggling progression beginner"],
   ["Finish: 10 perfect passes in a row","Each foot",""]]},
  {id:"pt3",title:"Light run",min:20,dose:"2 miles at talking pace",items:[
   ["Light 2 miles","You should be able to talk the whole way. Not timed.","easy jog conversation pace"],
   ["Strides (optional)","4×15 sec near the end: fast but relaxed, walk back","running strides drill"],
   ["Legs feel heavy?","Cut it to 1–1.5 miles. You lose nothing.",""]]},
  {id:"pt4",title:"Tonight",dose:"Set yourself up for tomorrow",items:[
   ["Light stretching","Mobility After routine or 10 min of light stretching",""],
   ["Eat and drink","A good dinner and water through the evening",""],
   ["Get ready","Pack your gear, fill your water bottle, early bedtime",""]]}];
{const X=window.BIW_EXTRA,S=x=>({...x}),M=MOBLIB.list,Z=SPD_SOLO,P=PT;
const B={
 // Warm-up & mobility
 mp0:{...M[0],min:4,cat:"wu",eq:"Mini band"}, mp1:{...M[1],min:5,cat:"wu",eq:"No equipment"}, mp2:{...M[2],min:3,cat:"wu",eq:"10–15 m of space"},
 mq0:{...M[3],min:2,cat:"wu",eq:"Mini band, long band"}, mq1:{...M[4],min:8,cat:"wu",eq:"Long band"},
 act:{...X.w2str.sess[0],title:"Jump rope activation",cat:"wu",eq:"Jump rope"},
 pt1:{...P[0],title:"Light activation",cat:"wu",eq:"Jump rope, mini band"},
 bd:{...XL("bd"),cat:"wu",eq:"Mini band, long band"},
 ff:{...XL("ff"),cat:"wu",eq:"Jump rope, a step"},
 bal:{...X.w2easy.sess[1],cat:"wu",eq:"A ball"},
 rec:{...X.w2str.sess[4],cat:"wu",eq:"No equipment"},
 lA:{...X.w2trA.sess[0],title:"Legs before training · A",cat:"wu",eq:"Mini band, a bench"},
 lB:{...X.w2trB.sess[0],title:"Legs before training · B (landings)",cat:"wu",eq:"A partner"},
 // Strength & core
 a:{...X.w2str.sess[1],cat:"sc",eq:"No equipment"},
 u:{...X.w2str.sess[2],cat:"sc",eq:"Long band"},
 c:{...X.w2str.sess[3],title:"Core circuit",cat:"sc",eq:"A bench or couch"},
 cx:{...XL("cx"),title:"Core list",cat:"sc",eq:"Mini band, long band, a bench"},
 cf:{...X.w2cond.sess[2],title:"Short core finisher",cat:"sc",eq:"Long band"},
 pw:{...XL("pw"),cat:"sc",eq:"Long band, a ball, a wall"},
 ip:{...XL("ip"),cat:"sc",eq:"A bench, long band"},
 // Speed & agility
 za:{...Z[0],title:"Speed warm-up",cat:"sp",eq:"Mini band"}, zb:{...Z[1],cat:"sp",eq:"No equipment"},
 zc:{...Z[2],cat:"sp",eq:"4 markers, 10 yards"}, zd:{...Z[3],cat:"sp",eq:"A wall, 10 yards"},
 ze:{...Z[4],title:"Quick cool-down",cat:"sp",eq:"No equipment"},
  tgl:{id:"tgl",title:"Tag games",dose:"One a week in the team session · play one with friends any time",items:SPD_TAG,cat:"sp",eq:"A few friends, a small space"},
 // Cardio & conditioning
 k:{...X.w2cond.sess[1],title:"Running conditioning",cat:"cd",eq:"About 20 yards of space"},
 run:{...P[2],cat:"cd",eq:"Running shoes"},
 kl:{...CARDIO.rec,title:"Long and light",cat:"cd",eq:"Anything that keeps you moving"},
 ke:{...CARDIO.la,title:"Light cardio",cat:"cd",eq:"Running shoes or a bike"},
 ki:{...CARDIO.cr,title:"Cardio intervals",cat:"cd",eq:"Jump rope, bike or space to run"},
 // Technical
 ball:{...BALL,title:"Ball mastery",cat:"tc",eq:"A ball"},
 wall:{...P[1],cat:"tc",eq:"A ball, a wall"}
};
Object.keys(B).forEach(k=>B[k].key=k);
window.BIW_LIB={
 cats:[["ses","Full sessions","ses"],["wu","Warm-up & mobility","wu"],["sc","Strength & core","sc"],["sp","Speed & agility","sp"],["cd","Cardio & conditioning","cd"],["tc","Technical","tc"]],
 blocks:B,
 sessions:[
  {title:"Strength night",min:60,note:"Five blocks, on a timer. Reps are targets: stop a set before your form breaks.",b:["act","a","u","c","rec"]},
  {title:"Conditioning night",min:50,note:"Hard means about 8 out of 10. Walk during the light parts.",b:["mp0","mp1","mp2","k","cf","mq0","mq1"]},
  {title:"Speed & agility on your own",min:35,note:"Control first, then speed. Not the day before a game.",b:["za","zb","zc","zd","ze"]},
  {title:"Light day",min:21,note:"Light work only. No strength work, no jumping.",b:["bd","bal","ball"]},
  {title:"Day before a game or tryout",min:45,note:"Stay sharp, finish fresh. Tonight: light stretching, a good dinner, water, pack your gear and get to bed early.",b:["pt1","wall","run"]}
 ]};
}
}