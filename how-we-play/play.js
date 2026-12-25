/* How We Play: animated pitch for each of the three ideas.
   Pitch is 68 x 105 and we attack toward y = 0. The opponent plays 4-2-3-1.
   With the ball we are 1-3-2-2-3; without it 4-3-1-2 (positions/data.js, "shape").
   With the ball, our 6s stay behind their front four and in front of their double 6.
   A frame lists only the players who move. ball = who has it when the frame ends, or a spot.
   s = step, ms = time to get there, face = the player turns upfield, cue = ring on the ball. */
(function(){
/* ---------- research ---------- */
const TENGA={fig:'28.5% against 6.5%',t:'In 163 Norwegian pro matches, attacks reached the scoring area 28.5% of the time when the defense was out of balance, and 6.5% when it was set. So we move them first, then go.',n:'Once a defense was out of balance, fast attacks worked best. When it opens, go.',s:'Tenga and colleagues, 2010, Journal of Sports Sciences',u:'https://www.sponet.de/sponet/Record/4018273?lng=en'};
const SCAN={fig:'More looks, more turns',t:'Researchers put head sensors on 32 semi-pro players in 11v11 games. When players looked around more than usual just before the ball came, they were more likely to turn with it. More looks also went with more forward passes.',n:'These players were 16 to 30 years old. The study shows a link, not proof that looking causes the turn.',s:'McGuckian and colleagues, 2018, Frontiers in Psychology',u:'https://www.frontiersin.org/articles/10.3389/fpsyg.2018.02520'};
const DISR={fig:'The pass before the last pass',t:'Across 13,094 attacks in the Dutch top league, successful attacks had passes that moved the defense more. The difference was biggest on the pass before the last one.',n:'The differences were small, and these were pro teams.',s:'Forcher and colleagues, 2021, Entropy',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8700372'};
const LINE={fig:'Almost twice as high',t:'In the 2018/19 Belgian top league, the typical chance of a goal soon after a line-breaking pass was almost twice as high as after other passes.',n:'This is a data company’s analysis, not a peer-reviewed study, and it also counted passes over the top.',s:'Stats Perform',u:'https://www.statsperform.com/insights/how-impactful-are-line-breaking-passes/'};
const SPACE={fig:'Space generation',t:'That is the name two soccer data researchers gave to this move: opening space for teammates by pulling opponents out of position. You can help the attack without touching the ball.',n:'This study built a way to measure it. It does not say how many goals it is worth.',s:'Fernandez and Bornn, Wide Open Spaces, 2018',u:'https://grootai.github.io/A-Statistical-Technique-for-Measuring-Space-Creation-in-Professional-Soccer'};
const CROWD={fig:'36.2% against 30.2%',t:'Researchers used German pro matches to study pressing right after losing the ball. Teams with more players around the ball won it back within five seconds 36.2% of the time. Teams with fewer did it 30.2% of the time.',n:'It is an edge, not a promise. Most tries still did not win the ball in five seconds, so everyone else has to protect the middle.',s:'Bauer and Anzer, 2021, Data Mining and Knowledge Discovery',u:'https://link.springer.com/article/10.1007/s10618-021-00763-7'};
const QUICK={fig:'Top teams were quickest',t:'Across all 306 games of a German top league season, the teams at the top of the table won the ball back fastest after losing it.',n:'Good teams do many things well. This shows a link, not that reacting fast is the only reason they won.',s:'Defensive transition in soccer, 2014, Journal of Sports Sciences',u:'https://sponet.de/sponet/Record/4032298?lng=en'};
const TIGHT={fig:'Tight around the ball',t:'In 153 German top league games, the five defenders closest to the ball were closer together when the defending worked.',n:'The difference was small, and how compact the whole team was made almost no difference. Being close near the ball is what counted.',s:'Forcher and colleagues, 2024, International Journal of Sports Science and Coaching',u:'https://ucrisportal.univie.ac.at/en/publications/is-a-compact-organization-important-for-defensive-success-in-elit/'};
/* ---------- more detail for each step: see = what to look for, say = our cue and its meaning, why = research ---------- */
const BEHIND={see:['Wait for the defender to step. That leaves the space.','Start your run onside, as the passer looks up.','Play it into the space ahead of the runner, not to feet.','Everyone else arrives in the box for the second ball.'],
  say:[['“When they step, you pass.”','Release the ball the moment a defender commits.'],['“Fill the Golden Zone.”','Get into the best scoring area in front of goal.']],why:DISR};
const DEEP_LINES=[[
 {see:['Spread out wide so they have to run further to press.','The keeper is the extra player: use the GK to stay calm.','Look past the first presser. When their midfield steps up, the pocket is open.','Nothing open? Keep it and bring them again.'],
  say:[['“Bring them to you.”','Invite pressure: keep the ball until they come.'],['“Find the free player.”','If two press one of us, someone else is open.']],why:TENGA},
 {see:['See a gap between two midfielders? Pass firmly, on the ground.','See space in front of you instead? Dribble at a player until they step, then pass.','Moving off the ball opens the lane. L6 waits behind their forwards, then moves a marker away. L6 may never touch it, but L6 makes this pass possible.'],
  say:[['“Break the line.”','Play the ball past one of their lines.'],['“Carry at them, not away.”','Dribble at a defender so they have to choose.']],
  why:LINE},
 {see:['Check your shoulder as the ball is played to someone else, and again just before it reaches you.','Receive side-on, with your first touch forward.','Defender tight behind you? Protect it or set it back, then move again.','Free? Drive at their back line and make someone step.'],
  say:[['“Get in the pocket.”','Find the space between their midfield and their back line.'],['“Check your shoulder.”','Know what is behind you before the ball comes.'],['“Half-turn and go.”','Receive side-on so you can play forward.']],why:SCAN},
 BEHIND],
[
 {see:['Move the ball quickly. A slow pass gives the block time to slide.','Every pass asks a question: did a gap open?','Draw a player out before you switch it.','Stay patient. Side to side has a purpose: finding the way through.'],
  say:[['“Pass it, move, get it back.”','Share the ball, and give a new angle after every pass.'],['“Find the free player.”','The block can’t cover both sides at once.']],why:TENGA},
 {see:['One leaves the space, another fills it. Go at the same time.','If your marker follows, you opened a gap. If not, you are free.','The passer waits for the picture, then plays.'],
  say:[['“Make two worry about you.”','Bind: stand where two defenders both have to think about you.'],['“Who’s the third?”','The third player is the one who arrives free.']],
  why:SPACE},
 {see:['RW arrives in the gap as RCB is ready to pass, not before.','Check your shoulder, then receive side-on.','Turn and face their back line. Now they have to decide.'],
  say:[['“Get in the pocket.”','Find the space between their midfield and their back line.'],['“Touch it forward.”','Your first touch starts the attack.']],why:SCAN},
 BEHIND]];
const DEEP_REACT=[[
 {see:['The cue is the ball changing hands. Not the whistle, not a shout.','Know who is near you before the pass is played.','Lost it yourself? Your first step is toward the ball.'],
  say:[['“See the cue.”','Spot the moment that tells you to go.'],['“Lose it, win it.”','Counter-press: hunt the ball as soon as we lose it.']],why:QUICK},
 {see:['Nearest players: press the ball straight away and stop the forward pass.','Everyone else: close the middle.','Center backs: get tight to their striker.','Beaten? Sprint back inside and goal-side.'],
  say:[['“Lose it, win it.”','Act within five seconds.'],['“Who’s staying home?”','Rest defense: the players who protect us while others press.']],why:CROWD},
 {see:['Arrive under control. Don’t dive in.','Come from different sides so there is no way out.','Wait for the heavy touch, then tackle.'],
  say:[['“Win the second ball.”','The loose ball after the tackle is ours too.']]},
 {see:['Look forward first.','They were spreading out to attack, so the middle is open.','Closed? Keep it and build again.'],
  say:[['“If it’s open, go. If it’s closed, keep it.”','Attack at once only when they are not set.']],why:TENGA}],
[
 {see:['Block the middle first, so the pass they want is risky.','Check your shoulder: who is behind you?','Strikers, stay ready to run the moment we win it.'],
  say:[['“Check your shoulder.”','Know the picture before the ball moves.']],why:SCAN},
 {see:['Read the passer: head down or a slow pass is your chance.','Step in front of the receiver, not behind.','Take the first touch away from pressure.'],
  say:[['“See the cue. React before they do.”','Move as the pass is played, not after it.']]},
 {see:['First look is forward.','The 10 shows between their lines, side-on.','Everyone supports the player who won it, fast.'],
  say:[['“Half-turn and go.”','Receive side-on so you can play forward.']]},
 {see:['Their full backs went up, so run into the space they left.','Drive at a center back until they step, then pass.','The other striker gets to the far side of the goal.'],
  say:[['“When they step, you pass.”','Release the ball the moment a defender commits.'],['“Pull it back.”','Cutback: play it across to a teammate facing goal.']],why:TENGA}]];
const DEEP_UNIT=[[
 {see:['Protect the danger: the middle and the space behind us.','Strikers block the pass into their 6s.','Nobody presses alone.'],
  say:[['“Cover first, then press.”','Be sure the space behind is safe before you go.']]},
 {see:['Our cues: a back pass, a heavy touch, the ball to the keeper, or a player facing their own goal.','See it early, and be moving as the pass travels.'],
  say:[['“That’s our cue.”','Pressing trigger: the moment we all go.']]},
 {see:['Curve your run so the pass to one side is gone.','Sprint while the ball is moving, slow down as you arrive.'],
  say:[['“One goes, we all go.”','The first run is the signal for everyone.']]},
 {see:['Everyone steps up, and everyone has a player.','The back line squeezes up, so there is no gap behind the press.','They kick it long? Win the first ball and the second ball.'],
  say:[['“Step up together.”','Squeeze: the whole team moves up as one.'],['“Win the second ball.”','Be first to the loose ball.']],why:TIGHT}],
[
 {see:['Close the middle. Let them have the ball in front of us.','Stay near the players beside and behind you.','The 10 marks their deepest midfielder.'],
  say:[['“Cover first, then press.”','Danger first, ball second.']]},
 {see:['Slide while the ball travels, not after it lands.','LCM jumps to their full back, and LB picks up the winger.','The far side tucks in. Leave the player furthest from the ball.'],
  say:[['“One goes, we all go.”','If one of us jumps, the rest cover.']]},
 {see:['A player who gets it facing their own goal can’t see us coming.','Go as the pass is played.'],
  say:[['“That’s our cue.”','Pressing trigger: the moment we all go.']]},
 {see:['Nearest players close every way out.','Block the pass back.','Win it, then look forward first.'],
  say:[['“Lose it, win it.”','If the first try misses, go again.'],['“Step up together.”','Squeeze up behind the press.']],why:TIGHT}]];
/* ---------- scenes ---------- */
const OPP=[['d1','d2','d3','d4'],['m1','m2'],['w1','am','w2']];
const OURS=[['lw','lcb','cb','rcb'],['l6','r6','r10'],['n9','rw']];
const IDEAS=[
{id:'lines',deep:DEEP_LINES,key:'Their lines',scenes:[
 {tab:'They press',opp:OPP,pocket:1,steps:[
  ['Invite it','They press. We keep the ball at the back and let them come. Their midfield steps up and the pocket opens behind it.'],
  ['Break it','L6 waits behind their forwards, then moves away and takes a marker along. The lane is open: LCB plays through.'],
  ['In the pocket','L10 turns to face their back line. Now a defender has to step out.'],
  ['Go behind','The step leaves a gap. LW runs through it, and we finish.']],
 frames:[
  {s:0,ball:'cb',p:{gk:[34,98],lcb:[16,84],cb:[34,88],rcb:[52,84],l6:[24,60],r6:[44,60],l10:[21,43],r10:[46,43],lw:[7,37],n9:[35,36],rw:[61,37],
    st:[34,75],w1:[13,66],am:[34,66],w2:[55,66],m1:[27,53],m2:[41,53],d1:[10,34],d2:[26,34],d3:[42,34],d4:[58,34],og:[34,6]}},
  {s:0,ms:1500,ball:'lcb',p:{lcb:[15,86],st:[27,80],w1:[12,72],am:[33,71],w2:[52,69],m1:[26,59],m2:[40,58],l6:[25,65],r6:[43,64],gk:[31,98]}},
  {s:1,ms:1400,ball:'lcb',p:{st:[24,83],w1:[8,75],am:[36,71],m1:[31,60],m2:[42,58],l6:[33,65.5],r6:[46,64],cb:[33,92]}},
  {s:1,ms:1000,ball:'l10',p:{l10:[21,50],w1:[10,71]}},
  {s:2,ms:1500,ball:'l10',face:1,p:{l10:[22,44],d2:[27,38],d1:[9,34],lw:[8,36],n9:[37,36],r10:[46,44],l6:[28,60],r6:[43,59],m1:[29,54],m2:[41,53],w1:[13,65],am:[35,65],w2:[54,64],st:[27,74],lcb:[16,76],cb:[34,82],rcb:[52,76]}},
  {s:3,ms:1300,ball:'lw',p:{lw:[18,20],n9:[36,24],rw:[57,26],l10:[24,36],r10:[45,36],d1:[12,25],d2:[26,28],d3:[41,27],d4:[54,28],og:[30,6],m1:[29,45],m2:[41,44],w1:[14,56],am:[35,57],w2:[53,55],l6:[28,51],r6:[43,50],st:[30,66]}},
  {s:3,ms:900,ball:'lw',p:{lw:[21,13],n9:[36,17],d1:[14,18],d2:[27,20],d3:[43,19],og:[26,6]}},
  {s:3,ms:700,ball:'n9',p:{n9:[36,15],og:[30,5]}},
  {s:3,ms:500,ball:[37,.8]}]},
 {tab:'They sit in a block',opp:OPP,pocket:1,steps:[
  ['Circulate','They sit in a block. Our 6s stay behind their forwards while we move the ball side to side, and the block has to slide.'],
  ['Rotate','R10 goes wide and pulls their winger out. RW comes inside to fill the pocket.'],
  ['In the pocket','RCB plays through the gap. RW turns to face their back line.'],
  ['Go behind','9 runs between two defenders. We play behind them and finish.']],
 frames:[
  {s:0,ball:'lcb',p:{gk:[34,86],lcb:[16,65],cb:[34,69],rcb:[53,65],l6:[21,43.5],r6:[41,43.5],l10:[24,31.5],r10:[45,31.5],lw:[5,30],n9:[34,28],rw:[63,30],
    st:[28,58],w1:[9,49],am:[29,50],w2:[47,48],m1:[21,38],m2:[34,38],d1:[8,27],d2:[20,24],d3:[33,24],d4:[47,26],og:[33,6]}},
  {s:0,ms:1100,ball:'cb',p:{st:[34,59],w1:[12,49],am:[33,50],w2:[51,48],m1:[25,38],m2:[38,38],l6:[23,43.5],r6:[42,43.5],d1:[10,26],d2:[23,24],d3:[36,24],d4:[50,26],n9:[33,28]}},
  {s:0,ms:1100,ball:'rcb',p:{st:[41,59],w1:[17,48],am:[38,50],w2:[56,50],m1:[29,38],m2:[42,38],l6:[27,43.5],r6:[44,43.5],d1:[14,26],d2:[27,24],d3:[41,24],d4:[56,26],og:[35,6]}},
  {s:1,ms:1700,ball:'rcb',p:{rcb:[52,60],r10:[63,45],w2:[61,48.5],rw:[50,32],r6:[42,43.5],cb:[36,68],am:[39,50],m2:[41,38]}},
  {s:2,ms:900,ball:'rw',p:{rw:[50,34]}},
  {s:2,ms:1300,ball:'rw',face:1,p:{rw:[48,31],d3:[41,27],d4:[57,26],n9:[36,27],l10:[26,30.5],r6:[43,41],l6:[27,41],r10:[62,39],w1:[16,46],w2:[58,45],am:[37,47],m1:[31,35.5],m2:[42,35.5],lw:[8,29]}},
  {s:3,ms:1300,ball:'n9',p:{n9:[51,15],l10:[31,22],lw:[14,20],rw:[48,27],d1:[17,20],d2:[28,18],d3:[43,19],d4:[56,19],og:[39,6],m1:[34,29],m2:[42,30],l6:[28,36],r6:[43,36],am:[37,42],w1:[17,41],w2:[56,41]}},
  {s:3,ms:900,ball:'l10',p:{l10:[35,17],d2:[27,15],og:[40,5]}},
  {s:3,ms:500,ball:[31,.8]}]}]},

{id:'react',deep:DEEP_REACT,key:'',scenes:[
 {tab:'We lose it',steps:[
  ['See it','Our pass is cut out. The ball changes hands: that is the cue.'],
  ['React','The nearest players press the ball right away. Everyone else closes the middle.'],
  ['Win it','No time and no way out. L10 wins it back.'],
  ['Go','They were spreading out to attack, so the middle is open. We go now.']],
 frames:[
  {s:0,ball:'l10',p:{gk:[34,84],lcb:[18,60],cb:[34,63],rcb:[50,60],l6:[24,42],r6:[43,42],l10:[22,33],r10:[46,30],lw:[7,27],n9:[34,24],rw:[61,27],
    st:[34,57],w1:[14,47],am:[33,48],w2:[53,47],m1:[29,35],m2:[41,35],d1:[12,23],d2:[26,21],d3:[41,21],d4:[56,23],og:[34,6]}},
  {s:0,ms:900,ball:'m1',cue:1,p:{m1:[29,28],l10:[22,32]}},
  {s:1,ms:1000,ball:'m1',p:{m1:[31,30],l10:[26.5,32],l6:[30,36],n9:[34,25],r10:[39,31],r6:[38,38],lw:[15,29],rw:[52,31],lcb:[22,54],cb:[34,57],rcb:[47,54],gk:[34,76],st:[34,52],am:[36,45],w1:[11,40],w2:[57,40],m2:[45,34],d1:[8,28],d4:[60,28],d2:[24,22],d3:[43,22]}},
  {s:2,ms:800,ball:'l10',cue:1,p:{l10:[28,30.5],m1:[33.5,31],l6:[30,35]}},
  {s:3,ms:1200,ball:'n9',p:{n9:[33,13],l10:[29,25],lw:[19,18],rw:[49,19],d2:[25,17],d3:[41,17],d1:[13,23],d4:[56,24],og:[31,6],m1:[34,26],m2:[43,29],r10:[40,24],r6:[38,33],l6:[29,31]}},
  {s:3,ms:500,ball:[37.2,.8]}]},
 {tab:'We win it',oop:1,steps:[
  ['Be ready','They have the ball. We close the middle and keep looking around.'],
  ['See it','Their pass comes inside. Our 6 reads it and steps in front.'],
  ['React','First look is forward. The 10 turns while they are still open.'],
  ['Go','Their full back went up, so the space is behind. ST runs, and we finish.']],
 frames:[
  {s:0,ball:'d3',p:{gk:[34,92],lw:[9,71],lcb:[26,74],cb:[42,74],rcb:[58,71],l6:[20,60],r6:[33,63],r10:[48,60],l10:[34,51],n9:[28,40],rw:[42,40],
    st:[34,70],w1:[10,63],am:[34,58],w2:[57,63],m1:[24,47],m2:[45,47],d1:[8,42],d2:[23,30],d3:[45,30],d4:[60,42],og:[34,12]}},
  {s:0,ms:1100,ball:'m2',p:{m2:[47,46],l10:[38,50],r10:[50,57],rw:[44,40],n9:[31,40],d4:[61,45]}},
  {s:1,ms:900,ball:'r6',cue:1,p:{r6:[37,58],am:[33,60],l10:[36,49]}},
  {s:2,ms:900,ball:'l10',p:{l10:[36,46],rw:[48,39],n9:[28,37]}},
  {s:2,ms:1000,ball:'l10',face:1,p:{l10:[39.5,42],rw:[51,38],n9:[27,34],d3:[40,33],d2:[25,30],r10:[50,50],l6:[24,52],r6:[36,52],m1:[29,43],m2:[46,45],d4:[61,42],d1:[9,39]}},
  {s:3,ms:1300,ball:'rw',p:{rw:[53,18],n9:[31,20],l10:[40,30],d3:[43,24],d2:[27,22],d4:[59,29],d1:[12,29],og:[38,7],r10:[50,38],r6:[36,42],lw:[9,60],lcb:[26,62],cb:[42,62],rcb:[58,60],gk:[34,80]}},
  {s:3,ms:900,ball:'rw',p:{rw:[49,12],n9:[31,15],d3:[45,18],d2:[27,19],og:[41,6]}},
  {s:3,ms:800,ball:'n9',p:{n9:[31,14],og:[37,5]}},
  {s:3,ms:500,ball:[31,.8]}]}]},

{id:'unit',deep:DEEP_UNIT,key:'Our lines',scenes:[
 {tab:'We press high',oop:1,ours:OURS,steps:[
  ['Protect','Cover the middle and the space behind first. Then we wait for our cue.'],
  ['See the cue','The ball goes back to their keeper. That is our cue.'],
  ['One goes','ST sprints at the keeper and cuts off one side.'],
  ['We all go','Everyone steps up and has a player. The only way out is long, and we win it.']],
 frames:[
  {s:0,ball:'d2',p:{gk:[34,78],lw:[10,49],lcb:[27,54],cb:[41,54],rcb:[57,49],l6:[20,37],r6:[33,39],r10:[46,37],l10:[33,30],n9:[26,22],rw:[40,22],
    og:[34,6],d1:[9,25],d2:[22,15],d3:[46,15],d4:[59,25],m1:[27,28],m2:[41,28],w1:[8,43],am:[34,43],w2:[60,43],st:[34,50]}},
  {s:0,ms:1200,ball:'d3',p:{n9:[31,21],rw:[43,21],l10:[37,30],l6:[23,37],r6:[36,39],r10:[50,36],lw:[13,49],lcb:[29,54],cb:[43,54],rcb:[58,47]}},
  {s:1,ms:1000,ball:'og',cue:1,p:{og:[34,6],rw:[42,18],n9:[29,20]}},
  {s:2,ms:800,ball:'og',p:{rw:[38,11],n9:[26,18],l10:[35,29]}},
  {s:3,ms:1000,ball:'og',p:{rw:[37,9.5],n9:[25,17.5],l10:[29.5,25.5],r10:[43.5,25.5],l6:[13,28],r6:[31,35],rcb:[57,31],lw:[10,39],lcb:[27,44],cb:[39,46],gk:[34,66],st:[37,42],am:[29,39]}},
  {s:3,ms:1200,ball:'cb',p:{cb:[36.5,40.5],lcb:[27,45],rcb:[56,34],st:[38,45]}}]},
 {tab:'We sit in a block',oop:1,ours:OURS,steps:[
  ['Protect','We close the middle first. They can have the ball in front of us.'],
  ['Slide together','The ball goes wide. LCM jumps, LB takes the winger, and everyone slides across.'],
  ['See the cue','They play inside to a player facing their own goal. That is our cue.'],
  ['We all go','The nearest players close every way out. The 10 wins it and we go forward.']],
 frames:[
  {s:0,ball:'d3',p:{gk:[34,92],lw:[11,70],lcb:[27,73],cb:[42,73],rcb:[58,70],l6:[22,58],r6:[35,61],r10:[48,58],l10:[35,48],n9:[29,38],rw:[42,38],
    st:[35,69],w1:[9,62],am:[34,55],w2:[57,62],m1:[25,44],m2:[45,44],d1:[7,41],d2:[22,28],d3:[46,28],d4:[61,41],og:[34,10]}},
  {s:0,ms:1300,ball:'d2',p:{n9:[24,37],rw:[37,38],l10:[30,47],l6:[19,57],r6:[31,60],r10:[44,58],lw:[9,69],lcb:[24,73],cb:[39,73],rcb:[54,70]}},
  {s:1,ms:1400,ball:'d1',p:{d1:[6,42],l6:[10,48],lw:[8,65],r6:[22,56],r10:[34,56],l10:[24,45.5],n9:[18,35],rw:[31,37],lcb:[20,70],cb:[34,71],rcb:[47,69],m1:[18,41],am:[29,54],st:[29,67],gk:[31,91]}},
  {s:2,ms:800,ball:'m1',cue:1,p:{m1:[17,41],l10:[22,44]}},
  {s:3,ms:900,ball:'l10',p:{l10:[19,42.5],m1:[14,41],l6:[11,45],n9:[17,36],rw:[27,34],r6:[21,51],r10:[33,51],lw:[8,59],lcb:[20,64],cb:[34,65],rcb:[47,63]}},
  {s:3,ms:1100,ball:'rw',p:{rw:[32,29],l10:[22,37],n9:[17,28],d3:[45,27],d2:[23,27]}},
  {s:3,ms:1000,ball:'rw',p:{rw:[34,20],n9:[20,20],l10:[26,30],d2:[25,20],d3:[42,19],og:[34,7]}}]}]}
];
/* ---------- player jobs, in the words of positions/data.js ---------- */
const P9=['nine','Striker (9)','Pin the back line and finish. Run in behind or set the third player, attack the near post, and start our press.'],
 P10=['ten','Attacking mid (10)','Find the pocket and turn. Receive between the lines, face forward, and make the final pass or arrive to finish.'],
 P8=['eight','Central mid (8)','The engine of the box midfield. Connect the lines, arrive as the third player, and jump to press when the ball goes wide.'],
 P6=['six','Holding mid (6)','The connection and the shield. Set the tempo, turn and play forward, and protect the middle in every moment.'],
 PB=['cb','Center back','Build from the back and protect the middle. Fix the first line with the ball, break it with the pass, and win the first contact when we defend.'],
 PF=['fb','Full back','A wide center back when we have the ball and a fullback when we don’t. Drive to fix, feed the winger and the 10, and win your side when we defend.'],
 PW=['wing','Winger','Stretch the field and win your 1v1. Hold the width, attack the endline, and arrive at the back post. Out of possession your job depends on your side.'],
 PG=['gk','Goalkeeper','Our first attacker and last defender. Start the build as the +1, protect the space behind the back line, and organize everyone in front of you.'];
/* id: [label with the ball, job, label without it, job] */
const TEAM={gk:['GK',PG,'GK',PG],lcb:['LCB',PB,'LCB',PB],cb:['CB',PB,'RCB',PB],rcb:['RCB',PF,'RB',PF],l6:['L6',P6,'LCM',P6],r6:['R6',P6,'6',P6],
 l10:['L10',P10,'10',P10],r10:['R10',P10,'RCM',P8],lw:['LW',PW,'LB',PF],n9:['9',P9,'ST',P9],rw:['RW',PW,'ST',P9]};
/* ---------- engine ---------- */
const HOLD=2600,GAP=350,END=2600; // reading time at a new step, between moves, and after the last move
for(const idea of IDEAS)for(const sc of idea.scenes){
  let pos={},t=0,last=-1;sc.at=[];
  sc.frames.forEach((f,i)=>{pos={...pos,...f.p};f.all=pos;f.t0=t;f.t1=t+(f.ms||0);
    if(f.s!==last)sc.at[f.s]=f.t0;last=f.s;
    const n=sc.frames[i+1];t=f.t1+(!n?END:n.s!==f.s||!f.ms?HOLD:GAP)});
  sc.len=t;
}
const ease=k=>k<.5?2*k*k:1-2*(1-k)*(1-k),mix=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
const foot=f=>Array.isArray(f.ball)?f.ball:[f.all[f.ball][0]+2.3,f.all[f.ball][1]-2.3];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

const dlg=document.createElement('dialog');dlg.className='hwpd';dlg.setAttribute('aria-labelledby','hwpt');
dlg.innerHTML='<div class="dh"><h2 id="hwpt"></h2><button type="button">Close</button></div><div class="db"></div>';
document.body.append(dlg);
let onclose=null;
dlg.querySelector('button').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{if(e.target===dlg&&e.clientY<dlg.getBoundingClientRect().top)dlg.close()});
dlg.addEventListener('close',()=>{if(onclose)onclose()});
function sheet(title,html,done){onclose=done;dlg.querySelector('h2').textContent=title;dlg.querySelector('.db').innerHTML=html;dlg.showModal();dlg.scrollTop=0}

function mount(root,idea){
  root.innerHTML=`<div class="seg">${idea.scenes.map(s=>`<button type="button">${s.tab}</button>`).join('')}</div><div class="steps"></div><p class="cap"></p>
<div class="bar"><button type="button" class="pp">Play</button><button type="button" class="more"></button></div>
<svg viewBox="0 0 68 105" role="group" aria-label="Animated pitch. Force FC in blue attack toward the top."></svg>
<p class="tip">Tap a blue player to see the job.</p><div class="key"><span><i style="background:var(--blue)"></i>Force FC</span><span><i style="background:var(--ink)"></i>Opponent (4-2-3-1)</span>${idea.key?`<span><i class="l"></i>${idea.key}</span>`:''}</div>`;
  const $=q=>root.querySelector(q),svg=$('svg'),tabs=[...root.querySelectorAll('.seg button')];
  const line=idea.id==='unit'?'#fff':'#1E1F22';
  if(idea.key)$('.key .l').style.borderColor=idea.id==='unit'?'var(--steel)':line;
  const dot=(id,us)=>`<g data-p="${id}"${us?' role="button" tabindex="0"':''}>${us?'<circle r="4.2" fill="transparent"/>':''}<circle class="b" r="${us?2.9:2.3}" fill="${us?'#085EAB':'#1E1F22'}" stroke="#fff" stroke-width="${us?.45:.25}"/>${us?'<text font-size="2.5"></text>':''}</g>`;
  svg.innerHTML=`<rect width="68" height="105" fill="#2f7a3a"/><g fill="none" stroke="#fff" stroke-opacity=".6" stroke-width=".35"><rect x="1.5" y="1.5" width="65" height="102"/><path d="M1.5 52.5h65M13.8 1.5v16.5h40.4v-16.5M13.8 103.5v-16.5h40.4v16.5M24.8 1.5v5.5h18.4v-5.5M24.8 103.5v-5.5h18.4v5.5"/><circle cx="34" cy="52.5" r="9"/></g><path d="M30.3 1.3h7.4" stroke="#fff" stroke-width="1.2"/>
<polygon class="pk" fill="#fff"/><text class="pt" font-size="2.9">POCKET</text>
<g fill="none" stroke="${line}" stroke-width=".7" stroke-dasharray="1.6 1.1">${'<polyline class="ln"/>'.repeat(3)}</g>
<path class="fc" d="M0 0L-5 -10A11.2 11.2 0 0 1 5 -10Z" fill="#fff" fill-opacity=".45"/>
<line class="tr" stroke="#fff" stroke-width=".7" stroke-linecap="round"/>`
   +['og',...OPP.flat(),'st'].map(i=>dot(i)).join('')+Object.keys(TEAM).map(i=>dot(i,1)).join('')
   +'<circle class="cue" fill="none" stroke="#fff" stroke-width=".9"/><circle class="ball" r="1.35" fill="#fff" stroke="#1E1F22" stroke-width=".45"/>';
  const el={};svg.querySelectorAll('[data-p]').forEach(e=>el[e.dataset.p]=e);
  const pk=$('.pk'),pt=$('.pt'),fc=$('.fc'),tr=$('.tr'),ball=$('.ball'),cue=$('.cue'),lines=[...svg.querySelectorAll('.ln')];
  let cur=0,t=0,playing=false,prev=0,shown=-1,step=0,user=false;
  const label=id=>TEAM[id][idea.scenes[cur].oop?2:0],job=id=>TEAM[id][idea.scenes[cur].oop?3:1];
  function draw(){
    const sc=idea.scenes[cur],fs=sc.frames;let i=0;while(i<fs.length-1&&t>=fs[i+1].t0)i++;
    const f=fs[i],a=fs[i-1]||f,raw=f.ms?Math.min(1,(t-f.t0)/f.ms):1,k=ease(raw),P={};
    for(const id in f.all){P[id]=mix(a.all[id],f.all[id],k);el[id].setAttribute('transform',`translate(${P[id]})`)}
    const pass=a.ball!==f.ball,A=foot(a),B=mix(A,foot(f),pass?1-(1-raw)**1.6:k);
    ball.setAttribute('cx',B[0]);ball.setAttribute('cy',B[1]);
    tr.setAttribute('x1',A[0]);tr.setAttribute('y1',A[1]);tr.setAttribute('x2',B[0]);tr.setAttribute('y2',B[1]);
    tr.style.opacity=pass&&i?Math.max(0,Math.min(1,1-(t-f.t1)/500))*.9:0;
    const c=f.cue?t-f.t1:-1;cue.style.opacity=c>=0&&c<1800?1-(c%900)/900:0;
    cue.setAttribute('cx',B[0]);cue.setAttribute('cy',B[1]);cue.setAttribute('r',2+Math.max(0,c%900)/900*6);
    const sets=sc.opp||sc.ours||[];
    lines.forEach((l,j)=>l.setAttribute('points',(sets[j]||[]).map(m=>P[m]).join(' ')));
    const vis=!sc.pocket?0:f.s<3?1:a.s<3?1-raw:0;
    lines.forEach(l=>l.style.opacity=sc.pocket?.35+.65*vis:.85);
    pk.style.opacity=.26*vis;pt.style.opacity=vis;
    if(sc.pocket){pk.setAttribute('points',['m1','m2','d4','d3','d2','d1'].map(m=>P[m]).join(' '));
      pt.setAttribute('x',34);pt.setAttribute('y',(P.m1[1]+P.m2[1]+P.d2[1]+P.d3[1])/4)}
    fc.style.opacity=f.face?Math.min(1,raw*2):a.face?1-raw:0;
    if(f.face||a.face)fc.setAttribute('transform',`translate(${P[f.face?f.ball:a.ball]}) rotate(${f.face?180*(1-Math.min(1,raw*1.6)):0})`);
    if(f.s!==shown){shown=step=f.s;$('.cap').textContent=sc.steps[step][1];$('.more').textContent='Learn more: '+sc.steps[step][0];
      root.querySelectorAll('.steps button').forEach((b,j)=>j===step?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))}
  }
  function tick(now){if(!playing)return;t+=Math.min(100,now-prev);prev=now;if(t>=idea.scenes[cur].len)t=0;draw();requestAnimationFrame(tick)}
  function play(on){if(on===playing)return;playing=on;$('.pp').textContent=on?'Pause':'Play';if(on){prev=performance.now();requestAnimationFrame(tick)}}
  function go(ms){t=ms;user=false;draw();play(true)}
  function scene(n){cur=n;t=0;shown=-1;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===n));
    $('.steps').innerHTML=idea.scenes[n].steps.map(s=>`<button type="button">${s[0]}</button>`).join('');
    root.querySelectorAll('.steps button').forEach((b,j)=>b.addEventListener('click',()=>go(idea.scenes[cur].at[j])));
    for(const id in TEAM){el[id].querySelector('text').textContent=label(id);el[id].setAttribute('aria-label',job(id)[1]+', '+label(id))}
    draw()}
  function open(title,html){const was=playing;play(false);sheet(title,html,()=>{if(was)play(true)})}
  tabs.forEach((b,j)=>b.addEventListener('click',()=>{scene(j);go(0)}));
  $('.pp').addEventListener('click',()=>{user=playing;play(!playing)});
  $('.more').addEventListener('click',()=>{const d=idea.deep[cur][step],w=d.why;
    open(idea.scenes[cur].steps[step][0],`<h3>What to look for</h3><ul>${d.see.map(x=>`<li>${x}</li>`).join('')}</ul><h3>What we say</h3><dl>${d.say.map(x=>`<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('')}</dl>`
      +(w?`<h3>What the research says</h3><p class="fig">${w.fig}</p><p>${w.t}</p><p><b>Keep in mind:</b> ${w.n}</p><p class="src">Source: <a href="${w.u}" target="_blank" rel="noopener">${w.s}</a></p>`:''))});
  const tap=e=>{const g=e.target.closest('g[role=button]');if(!g||e.key&&e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();
    const j=job(g.dataset.p);open(j[1],`<p>${j[2]}</p><p><a href="../positions/#${j[0]}">See the full ${j[1].replace(/ \(.*/,'').toLowerCase()} profile</a></p>`)};
  svg.addEventListener('click',tap);svg.addEventListener('keydown',tap);
  scene(0);
  if(!reduce)new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(!v)play(false);else if(!user&&!dlg.open)play(true)},{threshold:.3}).observe(svg);
}
window.FFC_PLAY=IDEAS;
document.querySelectorAll('.hwp[data-idea]').forEach(r=>{const i=IDEAS.find(x=>x.id===r.dataset.idea);if(i)mount(r,i)});
})();
