/* How We Play for the younger zones: U8-U10 (7v7) and U11-U12 (9v9). Same three ideas as U13+, in words for the age.
   Wording comes from "How we play: 7v7 and 9v9 coaches" and the Club Identity. play.js draws these.
   Frames work as in play.js. 7v7 pitch is 46 x 64, 9v9 pitch is 56 x 78, and we attack toward y = 0. */
window.FFC_ZONES=(function(){
/* 7v7 is a 2-3-1. Everyone plays every position across the season. */
const any=['all','This could be you','Everyone plays every position. Help the ball when we have it. Get between the ball and our goal when we don’t.'],
 K7=['gk','Goalkeeper','Stop shots and start our attacks. Use your feet to pass, and come off your line to help.'],
 D7=['cb','Defender','Protect our goal first. Then dribble or pass us forward.'],
 M7=['eight','Center mid','Help everywhere. Get the ball, turn and find a teammate.'],
 W7=['wing','Wide player','Stay wide, take players on, and run back to help.'],
 S7=['nine','Striker','Score goals, hold the ball, and be the first one to chase it.'];
const L7=(t,p)=>[t,p,t,p];
const T7={gk:L7('GK',K7),a:L7('D',D7),b:L7('D',D7),c:L7('W',W7),e:L7('W',W7),s:L7('S',S7),you:L7('YOU',any)};
const J=(n,name,job,id)=>[n,[id,name,job],n,[id,name,job]];
const WD=['Wide defender','Defend your side. When we have the ball, one of you can join the attack.','fb'],WG=['Winger','Stretch the field and win your 1v1. Without the ball: ball side presses, non-ball side plays like an 8.','wing'];
/* 9v9 is a 3-3-2 without the ball and a 3-2-3 with it. One wide defender can join. */
const T9={gk:J('1','Goalkeeper','Start our attacks and protect our goal. Be the extra player when we build.','gk'),
 lb:J('3',...WD),cb:J('4','Center back','Start the build and protect the middle. Hold the center of the back 3.','cb'),rb:J('2',...WD),
 s6:J('6','Holding mid (6)','The connection and the shield in the middle.','six'),r8:J('8','Central mid (8)','Connect and arrive: between the lines and into the box.','eight'),
 lw:J('11',...WG),n9:J('9','Striker (9)','Pin their defenders, link the play and score.','nine'),rw:J('7',...WG)};
const G7={w:46,h:64,goal:3,team:T7,opp:['og','b1','b2','o1','o2','o3','of'],oppName:'Other team',tip:'D is defender, W is wide player, S is striker. Tap one to see the job. YOU is the center mid here.'},
 G9={w:56,h:78,goal:3.3,team:T9,opp:['og','b1','b2','b3','m1','m2','f1','f2','f3'],oppName:'Opponent (3-2-3)',tip:'Tap a blue player to see the job. We play a 3-2-3 with the ball and a 3-3-2 without it.'};
const G7w={...G7,team:{...T7,e:L7('M',M7)},tip:'D is defender, M is center mid, W is wide player, S is striker. Tap one to see the job. YOU is a wide player here.'};
const O9=[['b1','b2','b3'],['m1','m2'],['f1','f2','f3']],U9=[['lb','cb','rb'],['lw','s6','r8'],['n9','rw']];
const A7={gk:[23,58],a:[13,46],b:[33,46],c:[8,33],you:[23,34],e:[38,33],s:[23,20],og:[23,5],b1:[15,15],b2:[31,15],o1:[9,27],o2:[23,26],o3:[37,27],of:[23,41]};
const A9={gk:[28,72],lb:[12,57],cb:[28,60],rb:[44,57],s6:[21,46],r8:[35,46],lw:[7,28],n9:[28,20],rw:[49,28],og:[28,6],b1:[13,20],b2:[28,16],b3:[43,20],m1:[21,34],m2:[35,34],f1:[14,49],f2:[28,51],f3:[42,49]};
const D9={gk:[28,71],lb:[13,55],cb:[28,57],rb:[43,55],lw:[13,41],s6:[28,43],r8:[43,41],n9:[23,28],rw:[33,28]};
const d=(see,say,mean)=>({see,say:[['“'+say+'”',mean]]});
return [
{id:'f-lines',g:G7,key:'',deep:[[
  d(['Look over your shoulder.','Where is a teammate? Where is space?'],'Look up.','Look before the ball comes to you.'),
  d(['Dribble right at a defender.','Go fast enough to make them worry.'],'Dribble at them.','Make a defender choose: you or your teammate.'),
  d(['Did they come to you? Your teammate is free.','Pass it to where your teammate can run.'],'When they come, pass.','The other player is open now.'),
  d(['Go toward the goal.','Everyone else: get close and be seen.'],'Help the ball.','Move so your teammate can find you.')],[
  d(['Dribble right at a defender.','Watch what they do.'],'Dribble at them.','Make a defender choose: you or your teammate.'),
  d(['They stayed with your teammate? The space is yours.','Take big touches into space.'],'If they don’t come, keep going.','Nobody is stopping you, so go.'),
  d(['Look at the goal, then shoot.','Follow your shot. It might come back.'],'Go score.','Be brave and have a go.')]],
 scenes:[
 {tab:'They come',steps:[['Look','Look around before the ball comes to you.'],['Dribble','Now dribble right at a defender.'],['Pass','They come to you! So your teammate is free. Pass!'],['Go','Go to goal, and score!']],
 frames:[{s:0,ball:'b',p:A7},{s:0,ms:1000,ball:'you',p:{you:[25,35],of:[28,43]}},
  {s:1,ms:1400,ball:'you',p:{you:[23.5,30.5],o2:[22,26.8],e:[34,25],o3:[39.5,29.5],s:[20,17]}},{s:2,ms:800,ball:'e'},
  {s:3,ms:1300,ball:'e',p:{e:[29,13],b2:[34,16.5],b1:[17,13],s:[19,14.5],you:[26,22],o2:[24,25],o3:[37,23],og:[22.5,4],c:[10,24],a:[14,38],b:[32,38]}},{s:3,ms:500,ball:[25.4,.8]}]},
 {tab:'They don’t come',steps:[['Dribble','Dribble right at a defender.'],['Keep going','They stay with your teammate. So you keep going!'],['Shoot','Look at the goal. Shoot!']],
 frames:[{s:0,ball:'you',p:{...A7,you:[24,36],e:[36,27],o3:[40,30]}},{s:0,ms:1300,ball:'you',p:{you:[23,30],o2:[27,25.5],e:[34,25]}},
  {s:1,ms:1400,ball:'you',p:{you:[20.5,20],o2:[30,24],s:[29,14.5],b2:[31.5,12.5],b1:[14.5,17],c:[9,25],o1:[10,29]}},{s:2,ms:1000,ball:'you',p:{you:[22,13],b1:[17,14.5],og:[21.3,4]}},{s:2,ms:500,ball:[25.5,.8]}]}]},
{id:'f-react',g:G7,key:'',deep:[[
  d(['It happens to everyone.','Don’t stop. Don’t be sad. Go!'],'Lose it, win it.','Try to win it back right away.'),
  d(['Are you the closest? Run to the ball.','Not the closest? Get between the ball and our goal.'],'Am I nearest?','Ask yourself, then go.'),
  d(['Wait for a big touch.','Be strong and stay on your feet.'],'Win the tackle.','Take the ball back.')],[
  d(['Get your body close.','Stay on your feet.'],'Win the tackle.','Take the ball back.'),
  d(['Look up. Is there space in front of you?','No space? Turn away, keep it and find a teammate.'],'Look up.','See the space first.'),
  d(['Dribble into the space.','Teammates: run with them and help.'],'If it’s open, go. If it’s closed, keep it.','Not sure? Keep it.')]],
 scenes:[
 {tab:'We lose it',oop:1,steps:[['Uh oh','They took the ball. Don’t stop. Go!'],['Who’s closest?','You are! Run to the ball. Everyone else gets between the ball and our goal.'],['Win it back','Be strong and stay on your feet. It’s ours again!']],
 frames:[{s:0,ball:'you',p:{...A7,you:[17,29],o2:[18,23.5],c:[8,28],s:[25,19]}},{s:0,ms:800,ball:'o2',cue:1,p:{o2:[16.5,25.5],you:[15.5,30]}},
  {s:1,ms:1200,ball:'o2',p:{o2:[17.5,27.5],you:[17,31.5],s:[22.5,24],c:[11,30],a:[14,42],b:[25,44],e:[28,35],gk:[23,56],o1:[8,35],of:[21,39],o3:[37,31]}},{s:2,ms:900,ball:'you',cue:1,p:{you:[18,29],o2:[14,26.5]}}]},
 {tab:'We win it',oop:1,steps:[['Win it','Be strong. Stay on your feet. Take the ball!'],['Look up','Is there space in front of you? No space? Keep it and find a teammate.'],['Go','There’s space! Go, go, go!']],
 frames:[{s:0,ball:'of',p:{...A7,of:[23,37],you:[21,42],a:[14,46],b:[32,46],o2:[27,29],s:[25,24],c:[9,37],e:[37,37],o1:[8,30],o3:[38,30]}},{s:0,ms:900,ball:'you',cue:1,p:{you:[22,38.5],of:[25.5,41]}},
  {s:1,ms:1000,ball:'you',face:1,p:{o2:[31,31],s:[28,20]}},{s:2,ms:1400,ball:'you',p:{you:[21,24],s:[29,15],b2:[31,13.5],b1:[13.5,17],c:[9,25],e:[37,26],o2:[29,29],of:[26,34]}},
  {s:2,ms:1000,ball:'you',p:{you:[21.5,13],b1:[16.5,14.5],og:[21.3,4]}},{s:2,ms:500,ball:[25.5,.8]}]}]},
{id:'f-unit',g:G7w,key:'',deep:[[
  d(['Get between the ball and our goal.','Stay close to your teammates in the middle.'],'Cover first, then press.','Protect our goal first. Then go get the ball.'),
  d(['Stand in the middle, so they have to go outside.','It’s harder to score from the side.'],'Send them wide.','Away from our goal is good.'),
  d(['Wait for a big touch. Then go!','A teammate comes to help you.'],'Win the tackle.','Be strong and stay on your feet.')]],
 scenes:[
 {tab:'They have it',oop:1,steps:[['Close the middle','Get between the ball and our goal.'],['Send them wide','The middle is closed. They have to go outside.'],['Win it','Big touch? Go! Be strong and stay on your feet. A teammate comes to help.']],
 frames:[{s:0,ball:'o2',p:{gk:[23,57],a:[17,45],b:[29,45],c:[14,34],e:[23,35],you:[32,34],s:[23,21],og:[23,7],b1:[13,17],b2:[33,17],o1:[7,29],o2:[23,27],o3:[39,29],of:[23,41]}},
  {s:1,ms:1100,ball:'o3',p:{o3:[39,31],you:[35,36],e:[28,37],c:[20,38],b:[31,46],a:[21,48],s:[28,27],of:[26,42]}},{s:1,ms:1000,ball:'o3',p:{o3:[40,34.5],you:[37,38.5],e:[31,38],b:[34,47],a:[23,49]}},
  {s:2,ms:900,ball:'you',cue:1,p:{you:[38,35],o3:[42,37.5],e:[34,37]}}]}]},
{id:'d-lines',g:G9,key:'Their lines',deep:[[
  d(['Move the ball and make them shift.','Look early: who is free?'],'Where is the advantage?','Find the free player or the free space.'),
  d(['Carry the ball at a defender.','Watch: do they step to you?'],'Fix them.','Make a defender commit to you.'),
  d(['Stand between their midfield and their back line.','Check your shoulder, then receive on the half-turn.'],'Get in the pocket.','The space between their lines.'),
  d(['Start your run as the pass is about to be played.','Stay onside.'],'When they step, you pass.','Release the ball the moment a defender commits.')],[
  d(['Move a few yards. Does your marker come with you?','Yes? They follow people, so combine.'],'Are they guarding space or following us?','Read it before the ball comes.'),
  d(['Come short and bring your marker along.','Pass firmly into feet.'],'Find the pocket or combine.','They follow us, so we combine.'),
  d(['The 9 sets it first time.','The 8 is already running. That’s the third player.'],'Who’s the third?','The third player is the one who arrives free.'),
  d(['A defender followed the 9, so there is space behind them.','Run into it, onside.'],'When they step, you pass.','Release the ball the moment a defender commits.')],[
  d(['We have the ball, and you are free? You can go.','Only one of you joins. The other two stay back.'],'Is it time to go, or time to stay?','Ask before you run.'),
  d(['You go wide. The 7 comes inside.','The other two slide across to cover.'],'Who’s staying home?','Rest defense: the players who protect us while we attack.'),
  d(['Their defender has two players to worry about.','Whoever they leave is free.'],'Make two worry about you.','Bind: make a defender think about two of us.'),
  d(['Get to the endline and look up.','Pull it back to a teammate facing the goal.'],'Get to the endline.','Cut it back before you cross.')]],
 scenes:[
 {tab:'They guard space',opp:O9,steps:[['Switch it','They stay in their spots. We move the ball, and they have to shift.'],['Fix them','The 2 carries the ball at a player. They step to the ball.'],['In the pocket','So the 8 is free between their lines. Receive on the half-turn.'],['Run in behind','9 runs as the 8 looks up. We play behind them and finish.']],
 frames:[{s:0,ball:'lb',p:A9},{s:0,ms:900,ball:'cb',p:{f2:[29,50],f1:[16,49],m1:[23,34],m2:[37,34]}},{s:0,ms:900,ball:'rb',p:{f2:[31,50],f3:[45,48],f1:[18,48],m1:[25,35],m2:[38.5,35],b1:[16,20],b3:[45,20]}},
  {s:1,ms:1300,ball:'rb',p:{rb:[42,50],f3:[48.5,45.5],r8:[40,28.5],m2:[35.5,36],rw:[51,27],n9:[30,19],b3:[46.5,20],cb:[29,59]}},{s:2,ms:900,ball:'r8'},{s:2,ms:900,ball:'r8',face:1,p:{r8:[39.5,26],m2:[34.5,32]}},
  {s:3,ms:1300,ball:'n9',p:{n9:[34,11.5],b2:[30.5,16.5],b3:[47,18.5],b1:[18,15],lw:[11,19],rw:[50,18],r8:[39,23],og:[29,5],m1:[25,28]}},{s:3,ms:600,ball:'n9',p:{n9:[33,10],og:[27,4.5]}},{s:3,ms:500,ball:[30.8,.8]}]},
 {tab:'They follow us',opp:O9,steps:[['Read it','We move, and they come with us. They are following us.'],['Into the 9','The 9 comes short and brings a defender along.'],['Third player','The 9 sets it first time. The 8 is running onto it, and nobody is there!'],['Finish it','That defender left a gap. The 11 runs into it, and we finish.']],
 frames:[{s:0,ball:'s6',p:{...A9,m1:[18.5,40],m2:[36,40.5],f2:[30,50]}},{s:0,ms:1300,ball:'s6',p:{r8:[38,43],m2:[40,38],n9:[27,24],b2:[27.5,19.5],rw:[51,25],b3:[48,20]}},
  {s:1,ms:1000,ball:'n9',p:{n9:[26,33],b2:[26.5,27.5],r8:[37,38],m2:[41,37]}},{s:2,ms:900,ball:'r8',p:{r8:[37,30.5],m2:[39.5,36],lw:[12,21.5],b1:[13,18]}},
  {s:3,ms:1200,ball:'r8',p:{r8:[37,23],b3:[42,18],b2:[30,22.5],lw:[18,18.5],n9:[27,29],og:[28,5],rw:[51,20]}},{s:3,ms:1000,ball:'lw',p:{lw:[24,12],b1:[18.5,16],og:[26.5,4.7]}},{s:3,ms:500,ball:[30.4,.8],p:{og:[25,4.5]}}]},
 {tab:'A defender joins',opp:O9,steps:[['Stay or go?','We have the ball and nobody is pressing it. The 2 can go!'],['One joins','The 2 goes wide and the 7 comes inside. The 3 and the 4 stay back.'],['Who’s free?','Their defender can’t cover both of them. The 2 is free.'],['Cut it back','Get to the endline, pull it back and score.']],
 frames:[{s:0,ball:'r8',p:A9},{s:1,ms:1700,ball:'r8',p:{rb:[52,29],rw:[42,25],b3:[43,20.5],lb:[20,58],cb:[35,59],f3:[44,48],m2:[33,38],r8:[36,45]}},{s:2,ms:1000,ball:'rb',p:{rb:[52,27.5]}},
  {s:3,ms:1500,ball:'rb',p:{rb:[50,11],b3:[46,14.5],rw:[41,17],n9:[33,13.5],b2:[28.5,11],lw:[16,16],b1:[19,13],r8:[36,28],m2:[33,26],og:[31,5],s6:[23,36],m1:[22,29]}},{s:3,ms:900,ball:'n9',p:{og:[32.5,5]}},{s:3,ms:500,ball:[26,.8]}]}]},
{id:'d-react',g:G9,key:'',deep:[[
  d(['It often happens out wide, when we take someone on.','See it early and go.'],'See the cue.','The moment the ball changes hands.'),
  d(['Nearest player: press.','Next two: take away the closest passes.','Everyone else: close the middle. Non-ball side, stay deeper.'],'Win it or buy time.','Win it back, or slow them down until we’re set.'),
  d(['Arrive under control. Don’t dive in.','Win it, then look forward.'],'Make it 2v1.','Two of us on the ball, so there’s no way out.')],[
  d(['Read the pass and step in front.','Take your first touch away from pressure.'],'See the cue.','Move as the pass is played.'),
  d(['Look forward first.','Is their midfield behind the ball yet?'],'Are they open or organized?','Open means there is space to go.'),
  d(['Not behind the ball yet? Go forward.','They’re all back? Keep it and switch.','Not sure? Keep it.'],'If they’re open, go. If they’re organized, keep it.','Pick the right one, fast.')]],
 scenes:[
 {tab:'We lose it',oop:1,steps:[['See it','The 7 loses it out wide. That’s the cue. React!'],['React','The 7 presses. The 8 and 9 take the closest passes. The 11 is on the non-ball side, so they tuck in like an 8.'],['Win it or buy time','The 8 helps and we win it. If we can’t, slow them down until everyone is back.']],
 frames:[{s:0,ball:'rw',p:{...A9,rw:[49,28],b3:[46,21.5]}},{s:0,ms:700,ball:'b3',cue:1,p:{b3:[47,25],rw:[50,28]}},
  {s:1,ms:1300,ball:'b3',p:{b3:[45.5,28.5],rw:[49.5,26.5],r8:[42,33.5],n9:[38.5,24],s6:[32,41],lw:[19,37],rb:[42.5,50],cb:[29,54],lb:[17,57],gk:[29,69],f3:[46,45],f2:[30,49.5],m2:[35,34],m1:[21,36],f1:[13,47]}},{s:2,ms:900,ball:'r8',cue:1,p:{r8:[44.5,30.5],b3:[48.5,31.5]}}]},
 {tab:'We win it',oop:1,steps:[['Win it','The 6 reads the pass and steps in front.'],['Look forward','The 9 is free. Is their midfield behind the ball yet?'],['Go','No! They’re open, so we go now. The 7 runs in behind.']],
 frames:[{s:0,ball:'m2',p:{...D9,og:[28,6],b1:[10,26],b2:[28,17],b3:[46,26],m1:[19,33],m2:[37,33],f1:[9,47],f2:[28,51.5],f3:[47,47]}},{s:0,ms:900,ball:'s6',cue:1,p:{s6:[29,47],m2:[38.5,35]}},
  {s:1,ms:1000,ball:'n9',face:1,p:{n9:[26,32],rw:[35,26],m1:[18,34]}},{s:2,ms:1300,ball:'n9',p:{n9:[27,24],rw:[35,19],b2:[27,18],b3:[43,22],b1:[14,21],lw:[16,31],r8:[41,31],m1:[21,34],m2:[37,33],s6:[29,41]}},
  {s:2,ms:1000,ball:'rw',p:{rw:[37,12],b2:[31,14],og:[29,4.5]}},{s:2,ms:500,ball:[31,.8]}]}]},
{id:'d-unit',g:G9,key:'Our lines',deep:[[
  d(['Stay close together in the middle.','Block the pass through us.'],'Cover first, then press.','Be sure the space behind is safe before you go.'),
  d(['The pass goes wide. That’s a trigger.','Others: a poor touch, a slow pass, a back pass or a back to goal.'],'That’s our cue.','The moment we all go.'),
  d(['Ball side: the winger presses, and the 8 makes it 2v1.','Non-ball side: the winger drops in and plays like an 8.','Leave the keeper alone. We trap their wide players or midfielders.'],'One goes, we all go.','The first run is the signal for everyone.'),
  d(['Everyone squeezes up.','The non-ball side tucks in and stays deeper, for cover.'],'Step up together.','The whole team moves as one.')]],
 scenes:[
 {tab:'They have it',oop:1,ours:U9,steps:[['Close the middle','Stay close together. They can’t play through us.'],['Send them wide','The ball goes outside. That’s our cue!'],['One goes','The 7 is on the ball side, so the 7 presses. The 8 comes to make it 2v1.'],['We all go','Everyone squeezes up. We win it and go forward.']],
 frames:[{s:0,ball:'b2',p:{...D9,og:[28,8],b1:[12,27],b2:[28,21],b3:[44,27],m1:[20,35],m2:[36,35],f1:[7,46],f2:[28,50],f3:[49,46]}},
  {s:1,ms:1100,ball:'b3',cue:1,p:{rw:[38,26],n9:[31,27],r8:[42,38],s6:[32,41],lw:[20,42],rb:[46,50],cb:[32,55],lb:[19,57]}},{s:2,ms:1100,ball:'b3',p:{rw:[42,25.5],r8:[44,33.5],n9:[35,23.5],s6:[37,39],m2:[36.5,34],rb:[47.5,48],lw:[24,41]}},
  {s:3,ms:900,ball:'rw',cue:1,p:{rw:[44,27.5],b3:[48,30.5],r8:[44.5,34],cb:[34,52],lb:[21,55],lw:[25,38]}},{s:3,ms:1100,ball:'n9',p:{n9:[36,17.5],b2:[29,15.5],rw:[43,23],og:[29.5,6]}}]}]}
]})();
