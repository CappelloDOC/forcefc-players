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
const T9={gk:J('1','Goalkeeper','Start our attacks and protect our goal. Be the extra player when we build.','gk'),
 lb:J('3','Wide defender','Defend your side, then join the attack: you’re the player who changes our shape.','fb'),rb:J('2','Wide defender','Defend your side, then join the attack: you’re the player who changes our shape.','fb'),
 lcb:J('4','Center back','Start the build and protect the middle. Stay as one of the back 2 when we attack.','cb'),rcb:J('5','Center back','Start the build and protect the middle. Stay as one of the back 2 when we attack.','cb'),
 s6:J('6','Holding mid (6)','The connection and the shield in the middle.','six'),l8:J('8','Central mid (8)','Connect and arrive: between the lines and into the box.','eight'),r8:J('10','Central mid (8)','Connect and arrive: between the lines and into the box.','eight'),
 n9:J('9','Striker (9)','Pin their defenders, link the play and score.','nine')};
const G7={w:46,h:64,goal:3,team:T7,opp:['og','b1','b2','o1','o2','o3','of'],oppName:'Other team',tip:'D is defender, W is wide player, S is striker. Tap one to see the job. YOU is the center mid here.'},
 G9={w:56,h:78,goal:3.3,team:T9,opp:['og','b1','b2','b3','m1','m2','f1','f2','f3'],oppName:'Opponent (3-2-3)',tip:'Tap a blue player to see the job. We play 2-1-4-1 with the ball and 4-1-2-1 without it.'};
const G7w={...G7,team:{...T7,e:L7('M',M7)},tip:'D is defender, M is center mid, W is wide player, S is striker. Tap one to see the job. YOU is a wide player here.'};
const O9=[['b1','b2','b3'],['m1','m2'],['f1','f2','f3']],U9=[['lb','lcb','rcb','rb'],['l8','s6','r8']];
const A7={gk:[23,58],a:[13,46],b:[33,46],c:[8,33],you:[23,34],e:[38,33],s:[23,20],og:[23,5],b1:[15,15],b2:[31,15],o1:[9,27],o2:[23,26],o3:[37,27],of:[23,41]};
const A9={gk:[28,72],lcb:[19,60],rcb:[37,60],s6:[28,49],lb:[6,33],l8:[18,28],r8:[38,28],rb:[50,33],n9:[28,20],og:[28,6],b1:[13,20],b2:[28,16],b3:[43,20],m1:[21,34],m2:[35,34],f1:[12,46],f2:[28,44],f3:[44,46]};
const D9={gk:[28,71],lb:[9,52],lcb:[21,56],rcb:[35,56],rb:[47,52],s6:[28,46],l8:[18,38],r8:[38,38],n9:[28,27]};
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
  d(['The 8 sets it first time.','The 3 is already running. That’s the third player.'],'Who’s the third?','The third player is the one who arrives free.'),
  d(['Get to the endline and pull it back.','Get into the box. On each side, one stays wide and one comes inside.'],'Get to the endline.','Cut it back before you cross.')]],
 scenes:[
 {tab:'They guard space',opp:O9,steps:[['Switch it','They stay in their spots. We move the ball, and they have to shift.'],['Fix them','5 carries the ball at a player. They step to the ball.'],['In the pocket','So the 10 is free between their lines. Receive on the half-turn.'],['Run in behind','9 runs as the 10 looks up. We play behind them and finish.']],
 frames:[{s:0,ball:'lcb',p:A9},{s:0,ms:1200,ball:'rcb',p:{f2:[32,46],f3:[46,46],f1:[16,45],m1:[24,35],m2:[37,35],b1:[16,20],b3:[45,20],r8:[41,28]}},
  {s:1,ms:1300,ball:'rcb',p:{rcb:[37,54],f3:[45.5,50],r8:[43,29],m2:[35.5,36],rb:[52,30],n9:[31,19.5],s6:[27,50]}},{s:2,ms:900,ball:'r8'},{s:2,ms:900,ball:'r8',face:1,p:{r8:[42.5,27],m2:[37,32]}},
  {s:3,ms:1300,ball:'n9',p:{n9:[36,11.5],b3:[39,22],b2:[28.5,14],b1:[17,15],l8:[21,20],rb:[50,20],r8:[41,24],og:[29,5],lb:[8,24],m1:[25,27]}},{s:3,ms:600,ball:'n9',p:{n9:[35,10],og:[27.5,4.5]}},{s:3,ms:500,ball:[30.8,.8]}]},
 {tab:'They follow us',opp:O9,steps:[['Read it','We move, and they come with us. They are following us.'],['Into the 8','The 8 comes short and brings a marker along.'],['Third player','The 8 sets it first time. The 3 is running, and nobody is there!'],['Finish it','Get to the endline, pull it back and score.']],
 frames:[{s:0,ball:'s6',p:{...A9,s6:[28,48],l8:[18,30],r8:[38,30],m1:[19.5,26.5],m2:[36.5,26.5],f2:[33,44],f1:[13,43],n9:[28,18],b2:[28,14.5]}},
  {s:0,ms:1300,ball:'s6',p:{l8:[20,37],m1:[23.3,32],r8:[45,27],m2:[42,24.5],b3:[46,20]}},{s:1,ms:800,ball:'l8'},{s:2,ms:900,ball:'lb',p:{lb:[8,30],b1:[13,20],f1:[13,40]}},
  {s:3,ms:1400,ball:'lb',p:{lb:[8,12],b1:[12.5,15],l8:[20,22],m1:[21,26],n9:[27,14],b2:[25,12],r8:[40,17],m2:[39,20],b3:[41,14],og:[24,5],s6:[25,36],rb:[48,24]}},{s:3,ms:900,ball:'n9',p:{n9:[29,11],b2:[24,14],og:[26,4.5]}},{s:3,ms:500,ball:[30.6,.8]}]}]},
{id:'d-react',g:G9,key:'',deep:[[
  d(['It often happens out wide, when we take someone on.','See it early and go.'],'See the cue.','The moment the ball changes hands.'),
  d(['Nearest player: press.','Next two: take away the closest passes.','Everyone else: close the middle. Non-ball side, stay deeper.'],'Win it or buy time.','Win it back, or slow them down until we’re set.'),
  d(['Arrive under control. Don’t dive in.','Win it, then look forward.'],'Make it 2v1.','Two of us on the ball, so there’s no way out.')],[
  d(['Read the pass and step in front.','Take your first touch away from pressure.'],'See the cue.','Move as the pass is played.'),
  d(['Look forward first.','Is their midfield behind the ball yet?'],'Are they open or organized?','Open means there is space to go.'),
  d(['Not behind the ball yet? Go forward.','They’re all back? Keep it and switch.','Not sure? Keep it.'],'If they’re open, go. If they’re organized, keep it.','Pick the right one, fast.')]],
 scenes:[
 {tab:'We lose it',oop:1,steps:[['See it','We lose it out wide. That’s the cue. React!'],['React','Nearest player presses. The next two take the closest passes. Everyone else closes the middle.'],['Win it or buy time','The 10 helps and we win it. If we can’t, slow them down until everyone is back.']],
 frames:[{s:0,ball:'rb',p:{...A9,rb:[50,30],b3:[46,23],lcb:[20,56],rcb:[37,54],s6:[29,44]}},{s:0,ms:700,ball:'b3',cue:1,p:{b3:[47,26],rb:[50.5,28]}},
  {s:1,ms:1300,ball:'b3',p:{b3:[45.5,28.5],rb:[49.5,26.5],r8:[42.5,32.5],n9:[38.5,24],s6:[36,40],l8:[27,40],lb:[13,48],rcb:[41,51],lcb:[26,57],f3:[46,45],f2:[30,49],m2:[35,34],m1:[20,37],f1:[11,46]}},{s:2,ms:900,ball:'r8',cue:1,p:{r8:[45,30],b3:[48.5,31]}}]},
 {tab:'We win it',oop:1,steps:[['Win it','The 6 reads the pass and steps in front.'],['Look forward','The 10 is free. Is their midfield behind the ball yet?'],['Go','No! They’re open, so we go now. The 9 runs in behind.']],
 frames:[{s:0,ball:'m2',p:{...D9,og:[28,6],b1:[10,27],b2:[28,16],b3:[46,27],m1:[18,31],m2:[36,30],f1:[8,45],f2:[28,52],f3:[48,45]}},{s:0,ms:900,ball:'s6',cue:1,p:{s6:[29,48],m2:[38,33]}},
  {s:1,ms:900,ball:'r8',face:1,p:{r8:[33,37],m2:[39,34]}},{s:2,ms:1300,ball:'r8',p:{r8:[32,27],n9:[37,17.5],b2:[30,15],b3:[45,22],b1:[14,21],l8:[20,28],m1:[21,34],m2:[37,32],s6:[29,42]}},
  {s:2,ms:1000,ball:'n9',p:{n9:[38,12],b2:[32,13],og:[29,4.5]}},{s:2,ms:500,ball:[31,.8]}]}]},
{id:'d-unit',g:G9,key:'Our lines',deep:[[
  d(['Stay close together in the middle.','Block the pass through us.'],'Cover first, then press.','Be sure the space behind is safe before you go.'),
  d(['The pass goes wide. That’s a trigger.','Others: a poor touch, a slow pass, a back pass or a back to goal.'],'That’s our cue.','The moment we all go.'),
  d(['One presses. A second makes it 2v1.','Leave the keeper alone. We trap their wide players or midfielders.'],'One goes, we all go.','The first run is the signal for everyone.'),
  d(['Everyone squeezes up.','The non-ball side tucks in and stays deeper, for cover.'],'Step up together.','The whole team moves as one.')]],
 scenes:[
 {tab:'They have it',oop:1,ours:U9,steps:[['Close the middle','Stay close together. They can’t play through us.'],['Send them wide','The ball goes outside. That’s our cue!'],['One goes','The 10 presses. The 9 blocks the pass back, so it’s 2v1.'],['We all go','Everyone squeezes up. We win it and go forward.']],
 frames:[{s:0,ball:'b2',p:{gk:[28,70],lb:[10,50],lcb:[22,54],rcb:[34,54],rb:[46,50],l8:[20,38],s6:[28,43],r8:[36,38],n9:[28,28],og:[28,8],b1:[12,27],b2:[28,21],b3:[44,27],m1:[21,33],m2:[33,33],f1:[7,42],f2:[28,49],f3:[49,42]}},
  {s:1,ms:1100,ball:'b3',cue:1,p:{n9:[33,26],r8:[40,35],s6:[33,41],l8:[25,40],rb:[47,46],rcb:[37,52],lcb:[26,55],lb:[16,54]}},{s:2,ms:1100,ball:'b3',p:{r8:[43.5,31],n9:[39,24],s6:[36.5,37],m2:[36,33],rb:[48.5,45],l8:[28,39]}},
  {s:3,ms:900,ball:'r8',cue:1,p:{r8:[45,28],b3:[49,29.5],rcb:[38,49],lcb:[27,52],lb:[17,51]}},{s:3,ms:1100,ball:'n9',p:{n9:[37,19.5],b2:[29,17],l8:[27,30],og:[29,6]}}]}]}
]})();
