/* Built in Winter exercise animations. Same player as the positions page.
   M = the moves. v: s side view, f front view, m drill seen from above. k = positions the body passes through; each one keeps
   whatever the last one had. d = seconds to get there. NAMES (bottom) links each exercise name to its move or moves.
   Side: p hips, a trunk lean, s shoulder (instead of a), f/F near and far foot, t/T toe angle, h/H hands (from the shoulder, or
   on the floor/wall when ah/aH is set), n/N fixed knee. Front: l/r feet, kl/kr knee bend, L/R hands, nl/nr fixed knees. b ball. */
(function(){
var ST={p:[100,75],a:0,f:[104,140],F:[97,140],t:0,T:0,h:[4,38],H:[-4,38]};
var FR={p:[100,75],a:0,l:[90,140],r:[110,140],kl:.35,kr:.35,L:[-5,38],R:[5,38],e:.6,z:0,q:0};
var RUN=[{p:[98,76],a:12,f:[116,106],F:[72,130],T:55,t:0,h:[-16,14],H:[20,6],d:.16},{p:[98,79],f:[108,139],F:[80,112],T:60,t:0,h:[-4,24],H:[6,22],d:.16},{p:[98,76],f:[72,130],t:55,F:[116,106],T:0,h:[20,6],H:[-16,14],d:.16},{p:[98,79],F:[108,139],f:[80,112],t:60,T:0,h:[6,22],H:[-4,24],d:.16}];
var hk=function(sc){return [{p:[98,75],a:3,f:[112,98],F:[96,136],T:45,t:20,h:[-14,16],H:[18,4],d:sc},{f:[104,140],F:[97,140],T:0,t:0,p:[98,77],h:[2,24],H:[2,24],d:sc},{p:[98,75],F:[110,98],f:[98,136],t:45,T:20,h:[18,4],H:[-14,16],d:sc},{f:[104,140],F:[97,140],T:0,t:0,p:[98,77],h:[2,24],H:[2,24],d:sc}]};
var LY={p:[100,136],a:-90,f:[140,140],F:[137,140],h:[34,8],H:[34,8]};
var QU={p:[78,108],s:[119,104],f:[45,140],F:[45,140],t:80,T:80,h:[121,143],H:[117,143]};
var PU={s:[134,104],p:[94,117],f:[31,137],F:[31,137],t:80,T:80,h:[136,143],H:[132,143]};
var PK={s:[134,122],p:[92,125],f:[30,138],F:[30,138],t:80,T:80,h:[153,143],H:[151,143]};
var HK={p:[88,108],a:0,f:[55,140],t:80,F:[121,140],T:0,h:[10,34],H:[14,32]};
var SP={p:[110,124],a:-72,l:[170,141],r:[170,133],kl:0,kr:0,L:[14,22],R:[-3,-36],e:.5};
var CB={k0:{p:[112,130],a:-72,L:[14,22],R:[-3,-36],e:.5}};
var M={
squat:{v:"s",mb:1,c:"Knees push out against the band. Sit back, chest up.",k:[{h:[14,30],H:[12,30],d:.9},{p:[84,106],a:36,f:[106,140],F:[100,140],h:[34,8],H:[34,8],d:1.2},{d:.4}]},
sumo:{v:"f",c:"Feet wide. Knees follow your toes.",k:[{p:[100,82],l:[68,140],r:[132,140],kl:.6,kr:.6,L:[13,18],R:[-13,18],d:1},{p:[100,108],kl:.85,kr:.85,d:1.2},{d:.3}]},
kickback:{v:"s",ab:1,c:"Stand tall. Squeeze your glute, don't arch your back.",k:[{h:[10,18],H:[14,16],d:.8},{f:[68,126],t:20,a:5,d:.8},{d:.25}]},
walk:{v:"f",mb:1,c:"Stay low. Keep the band tight and your toes forward.",k:[{p:[84,86],l:[70,140],r:[98,140],kl:.5,kr:.5,L:[11,18],R:[-11,18],d:.45},{p:[92,84],r:[122,140],d:.45},{p:[108,86],l:[94,140],d:.45},{p:[116,84],r:[138,140],l:[104,140],d:.45},{p:[106,86],l:[82,140],d:.45},{p:[92,86],r:[112,140],d:.45}]},
monster:{v:"s",mb:1,g:22,c:"Half squat. Wide steps, forward and then back.",k:[{p:[94,86],a:22,f:[120,140],F:[84,140],h:[22,14],H:[24,14],d:.45},{F:[104,130],f:[100,140],d:.4},{F:[120,140],f:[84,140],d:.4},{f:[104,130],F:[100,140],d:.4}]},
clam:{v:"f",mb:1,mat:1,c:"Heels together. Open the top knee without rolling back.",k:[{p:[96,130],a:-90,l:[150,138],r:[150,130],nl:[126,137],nr:[125,128],L:[-22,3],R:[24,12],e:.3,d:.8},{nr:[118,102],d:.8},{d:.3}]},
bridge:{v:"s",mat:1,c:"Push through your heels. Straight line from knees to shoulders.",k:[Object.assign({d:.9},LY),{p:[98,116],s:[59,136],h:[34,8],H:[34,8],d:.9},{d:.5}]},
bridgemarch:{v:"s",mat:1,c:"Hips stay up and level while one foot lifts.",k:[Object.assign({},LY,{p:[98,116],s:[59,136],d:.5}),{f:[134,106],d:.5},{f:[140,140],d:.5},{F:[134,106],d:.5}]},
bridge1:{v:"s",mat:1,c:"One foot down, one leg long. Hips stay level.",k:[Object.assign({},LY,{f:[160,112],t:-70,d:.9}),{p:[98,116],s:[59,136],f:[155,86],d:.9},{d:.5}]},
thrust:{v:"s",mb:1,box:[30,118,34,30],c:"Shoulders on the bench. Drive the hips up, chin tucked.",k:[{p:[89,137],s:[62,107],f:[140,140],F:[136,140],h:[22,24],H:[22,24],d:1},{p:[104,109],s:[62,107],h:[34,6],H:[34,6],d:.9},{d:.5}]},
deadbug:{v:"s",mat:1,c:"Low back pressed down. Opposite arm and leg reach long.",k:[{p:[100,136],a:-90,f:[133,104],F:[133,104],t:-60,T:-60,h:[0,-38],H:[0,-38],d:.9},{f:[163,130],H:[-35,-10],d:1.1},{f:[133,104],H:[0,-38],d:.9},{F:[163,130],h:[-35,-10],d:1.1}]},
birddog:{v:"s",mat:1,ah:1,aH:1,c:"Reach long, not high. Back stays flat.",k:[Object.assign({d:.9},QU),{f:[15,106],t:60,H:[158,100],d:1},{d:.9},{f:[45,140],t:80,H:[117,143],d:.9},{F:[15,106],T:60,h:[158,100],d:1},{d:.9}]},
plank:{v:"s",mat:1,ah:1,aH:1,c:"Straight line, head to heels. Squeeze your glutes and breathe.",k:[Object.assign({d:1.2},PK),{p:[92,123],d:1.2}]},
plankreach:{v:"s",mat:1,ah:1,aH:1,c:"Reach one arm. Hips stay square.",k:[Object.assign({d:.7},PK),{h:[172,114],d:.7},{h:[153,143],d:.7},{H:[172,114],d:.7}]},
bear:{v:"s",mat:1,ah:1,aH:1,c:"Knees just off the floor. Tap without rocking your hips.",k:[Object.assign({},QU,{p:[78,104],f:[52,138],F:[52,138],d:.4}),{h:[126,110],d:.35},{h:[121,143],d:.35},{H:[126,110],d:.35}]},
pushup:{v:"s",mat:1,ah:1,aH:1,c:"Body in one straight line. Chest goes down first.",k:[Object.assign({d:.8},PU),{s:[139,128],p:[98,131],d:1.1},{d:.15}]},
sideplank:{v:"f",mat:1,c:"Elbow under your shoulder. Hips up.",k:[Object.assign({d:1.2},SP),{p:[110,121],d:1.2}]},
sideplankleg:{v:"f",mat:1,c:"Hips stay up while the top leg lifts.",k:[Object.assign({d:.8},SP),{r:[166,102],d:.8},{d:.2}]},
copen:{v:"f",mat:1,box:[136,110,40,38],c:"Top knee on the bench. Hips up the whole time.",k:[{p:[112,129],a:-80,l:[158,140],r:[172,103],nr:[144,104],kl:0,L:[14,12],R:[-3,-36],e:.5,d:1},{p:[112,115],a:-80,l:[158,132],nl:[136,126],L:[14,22],d:1},{d:1.6}]},
copenlong:{v:"f",mat:1,box:[160,110,34,38],c:"Top foot on the bench, leg straight. Hips up.",k:[{p:[112,129],a:-80,l:[172,140],r:[176,103],kl:0,kr:0,L:[14,12],R:[-3,-36],e:.5,d:1},{p:[112,114],a:-80,l:[174,130],L:[14,22],d:1},{d:1.6}]},
pallof:{v:"f",band:["C",[4,54]],c:"Band pulls from the side. Press straight out and don't let it turn you.",k:[{p:[100,79],l:[84,140],r:[116,140],L:[12,17],R:[-12,17],e:1,z:0,d:.8},{L:[12,20],R:[-12,20],e:.25,z:1,d:.8},{d:.8}]},
pallofsplit:{v:"f",band:["C",[4,58]],c:"One foot in front. Press out and stay square.",k:[{p:[100,84],l:[92,132],r:[108,146],kl:.2,kr:.3,L:[12,17],R:[-12,17],e:1,z:0,d:.8},{L:[12,20],R:[-12,20],e:.25,z:1,d:.8},{d:.8}]},
pullapart:{v:"f",band:["L","R"],c:"Arms straight. Squeeze your shoulder blades together.",k:[{L:[3,8],R:[-3,8],e:.15,z:1,d:.8},{L:[-38,2],R:[38,2],z:0,d:.8},{d:.3}]},
press:{v:"f",wt:1,c:"Brace your core. Press straight up.",k:[{L:[-10,-2],R:[10,-2],e:1,d:.9},{L:[-3,-39],R:[3,-39],d:.8},{d:.2}]},
row:{v:"s",band:["h",[194,52]],c:"Pull your elbows back. Chest tall.",k:[{p:[88,80],a:4,f:[96,140],F:[86,140],h:[38,8],H:[38,8],d:.9},{h:[4,18],H:[4,18],d:.7},{d:.3}]},
row1:{v:"s",wt:2,box:[132,96,42,52],aH:1,c:"Flat back. Pull your elbow to your hip.",k:[{p:[86,84],a:66,f:[96,140],F:[74,140],h:[0,38],H:[144,92],d:1},{h:[-12,13],d:.7},{d:.5}]},
rotate:{v:"f",band:["C",[4,58]],c:"Turn your hips and chest together, fast.",k:[{p:[97,82],l:[78,140],r:[122,140],L:[-16,16],R:[-40,16],a:-4,e:.3,d:.8},{p:[103,81],a:4,L:[40,14],R:[16,14],d:.28},{d:.5}]},
chop:{v:"f",band:["C",[6,-18]],c:"High to low, across your body. Hips turn with it.",k:[{p:[98,79],l:[78,140],r:[122,140],L:[-12,-34],R:[-36,-22],a:-4,e:.3,d:.8},{p:[104,90],a:8,L:[36,34],R:[14,36],d:.35},{d:.4}]},
throwwall:{v:"f",wall:186,bs:9,c:"Load your hip, turn and throw. Catch and reset.",k:[{p:[94,86],a:-6,l:[78,140],r:[120,140],L:[-8,34],R:[-30,28],b:[72,80],e:.4,d:.7},{p:[104,82],a:6,L:[38,14],R:[28,10],b:[142,52],d:.25},{b:[176,50],d:.15},{b:[142,56],d:.25},{d:.1}]},
splitsq:{v:"s",c:"Straight down. Front knee over your toes, chest tall.",k:[{p:[92,84],f:[118,140],F:[60,134],T:55,h:[8,26],H:[12,26],d:1},{p:[90,107],d:1.4},{d:.2}]},
bulgarian:{v:"s",box:[26,116,36,32],c:"Back foot on the bench. Lower slowly, drive up.",k:[{p:[100,78],a:8,f:[116,140],F:[50,108],T:150,h:[8,26],H:[12,26],d:1},{p:[94,106],a:16,d:2},{d:.2}]},
revlunge:{v:"s",c:"Step back, drop the back knee, push up through the front foot.",k:[{f:[112,140],F:[106,140],p:[108,75],h:[8,26],H:[12,26],d:.9},{F:[82,132],p:[104,82],d:.4},{F:[52,134],T:55,p:[84,107],a:6,d:.7},{d:.2}]},
latlunge:{v:"f",c:"Sit into one hip. The other leg stays straight.",k:[{p:[100,84],l:[62,140],r:[138,140],kl:0,kr:.2,L:[12,18],R:[-12,18],d:.9},{p:[121,106],a:8,kr:.75,d:1},{d:.3},{p:[100,84],a:0,kr:.2,d:.9},{p:[79,106],a:-8,kl:.75,kr:0,d:1},{d:.3}]},
latrotate:{v:"f",c:"Sit into the hip, then open your chest to the sky.",k:[{p:[100,84],l:[62,140],r:[138,140],kl:0,kr:.2,L:[12,18],R:[-12,18],d:.8},{p:[121,106],a:14,kr:.75,d:.9},{L:[-4,38],R:[10,-37],a:20,d:.7},{d:.3},{L:[12,18],R:[-12,18],d:.5}]},
rdl:{v:"s",c:"Hinge at the hip. Flat back, hips square.",k:[{f:[102,140],F:[96,138],h:[2,38],H:[0,38],d:1.1},{p:[96,79],a:80,F:[34,84],T:80,h:[0,38],H:[0,38],d:1.6},{d:.3}]},
nordic:{v:"s",mat:1,box:[46,122,16,12],c:"Ankles held. Straight body, lower as slowly as you can.",k:[{p:[92,108],a:0,f:[59,140],F:[59,140],t:80,T:80,h:[12,20],H:[12,20],d:1},{p:[111,114],a:36,h:[14,18],H:[14,18],d:2},{p:[123,130],a:72,h:[12,26],H:[12,26],d:.7},{d:.3}]},
hamcurl:{v:"s",mat:1,band:["f",[2,140]],c:"Heels to your backside. Hips stay down.",k:[{p:[96,136],a:86,f:[32,138],F:[32,138],t:100,T:100,h:[22,2],H:[22,2],d:1.2},{f:[62,104],F:[62,104],t:190,T:190,d:.9},{d:.3}]},
stepup:{v:"s",box:[102,117,52,31],c:"Push through the top foot. Stand all the way up.",k:[{p:[92,84],a:14,f:[122,111],F:[84,140],h:[-8,34],H:[16,24],d:1.1},{p:[120,47],a:0,F:[128,94],h:[16,20],H:[-10,30],d:.9},{d:.3}]},
pistol:{v:"s",box:[52,116,36,32],c:"One foot. Reach your hips back and touch the box softly.",k:[{p:[102,75],f:[106,140],F:[128,122],T:-10,h:[26,16],H:[26,16],d:1.1},{p:[74,104],a:38,F:[136,112],T:-50,h:[38,4],H:[38,4],d:1.6},{d:.15}]},
wallsit:{v:"s",wall:-62,c:"Back flat on the wall, knees at 90 degrees. Hold.",k:[{p:[75,108],f:[108,140],F:[106,140],h:[14,30],H:[14,30],d:1.2},{h:[14,31],d:1.2}]},
snap:{v:"s",c:"Drop fast and freeze. Hips back, chest up, quiet feet.",k:[{p:[100,68],f:[104,133],F:[98,133],t:60,T:60,h:[6,-38],H:[2,-38],d:.7},{d:.2},{p:[86,102],a:40,f:[104,140],F:[98,140],t:0,T:0,h:[-22,24],H:[-20,26],d:.22},{d:1.5}]},
lathop:{v:"f",c:"Land on the outside foot and freeze 2 seconds. Knee over toes.",k:[{p:[72,88],l:[66,140],r:[86,122],kl:.4,kr:.3,L:[-16,28],R:[16,28],d:.25},{d:1.1},{p:[100,64],l:[84,124],r:[118,124],L:[-22,20],R:[22,20],d:.28},{p:[128,88],r:[134,140],l:[114,122],L:[-16,28],R:[16,28],d:.25},{d:1.1},{p:[100,64],l:[82,124],r:[116,124],L:[-22,20],R:[22,20],d:.28}]},
latbound:{v:"f",c:"Push off hard to the side. Stick the landing.",k:[{p:[60,92],l:[52,140],r:[76,122],a:4,kl:.5,kr:.3,L:[-16,28],R:[16,24],d:.28},{d:.6},{p:[100,56],l:[72,116],r:[130,114],a:0,L:[-26,14],R:[26,14],d:.32},{p:[140,92],a:-4,r:[148,140],l:[124,122],L:[-16,24],R:[16,28],kr:.5,d:.28},{d:.6},{p:[100,56],l:[70,114],r:[128,116],a:0,L:[-26,14],R:[26,14],d:.32}]},
slhop:{v:"s",c:"Hop forward, land on the same foot. Stick it like a statue.",k:[{p:[52,84],a:14,f:[60,140],F:[44,118],T:50,h:[-16,28],H:[-14,30],d:.01},{d:.5},{p:[94,62],a:8,f:[104,122],F:[84,104],h:[18,12],H:[20,12],d:.32},{p:[134,92],a:28,f:[146,140],F:[118,122],h:[14,28],H:[18,26],d:.26},{d:1.6}]},
splitjump:{v:"s",c:"Jump, switch legs in the air, land soft.",k:[{p:[94,104],f:[120,140],F:[62,134],T:55,t:0,h:[-14,26],H:[18,18],d:.3},{d:.35},{p:[94,58],f:[96,118],F:[92,118],T:30,t:30,h:[2,14],H:[2,14],d:.28},{p:[94,104],F:[120,140],f:[62,134],t:55,T:0,h:[18,18],H:[-14,26],d:.28},{d:.35},{p:[94,58],f:[92,118],F:[96,118],T:30,t:30,h:[2,14],H:[2,14],d:.28}]},
broad:{v:"s",c:"Swing your arms, jump far, land low and hold.",k:[{p:[42,100],a:38,f:[56,140],F:[52,140],h:[-26,22],H:[-24,24],d:.01},{d:.5},{p:[88,58],a:18,f:[84,118],F:[80,118],t:30,T:30,h:[28,-22],H:[28,-20],d:.32},{p:[132,102],a:38,f:[152,140],F:[148,140],t:0,T:0,h:[30,12],H:[30,14],d:.3},{d:1.4}]},
bound:{v:"s",g:90,c:"Long, powerful strides. Hang in the air.",k:[{p:[98,64],a:8,f:[124,98],F:[66,116],T:55,t:0,h:[-20,12],H:[24,2],d:.3},{p:[98,84],f:[110,139],F:[84,116],h:[-2,24],H:[4,24],d:.18},{p:[98,64],F:[124,98],f:[66,116],t:55,T:0,h:[24,2],H:[-20,12],d:.3},{p:[98,84],F:[110,139],f:[84,116],h:[4,24],H:[-2,24],d:.18}]},
pogo:{v:"s",c:"One foot. Quick, stiff ankle bounces, knee nearly straight.",k:[{p:[100,77],f:[103,140],F:[84,112],T:60,h:[8,24],H:[10,24],d:.16},{p:[100,64],f:[103,127],t:45,F:[84,99],d:.18}]},
pogo2:{v:"s",c:"Quick, stiff ankle bounces. Barely bend your knees.",k:[{p:[100,77],h:[8,24],H:[10,24],d:.16},{p:[100,64],f:[104,127],F:[98,127],t:45,T:45,d:.18}]},
calf1:{v:"s",c:"One leg, knee straight. Up tall, then 3 seconds down.",k:[{f:[102,140],F:[84,116],T:60,h:[22,14],H:[24,14],d:2},{p:[101,66],f:[103,132],t:62,F:[84,108],d:.8},{d:.4}]},
calf2:{v:"s",c:"Up tall, then slow on the way down.",k:[{d:1.8},{p:[101,66],f:[105,132],F:[99,132],t:62,T:62,d:.8},{d:.4}]},
soleus:{v:"s",c:"Knee stays bent the whole time. Slow down.",k:[{p:[90,86],a:12,f:[102,140],F:[76,118],T:60,h:[26,10],H:[28,10],d:1.8},{p:[92,78],f:[103,132],t:62,F:[77,110],d:.8},{d:.4}]},
toeheel:{v:"s",g:18,c:"Walk tall on your toes, then back on your heels.",k:[{p:[100,68],f:[112,132],t:62,F:[88,132],T:62,d:.4},{f:[88,132],F:[112,132],h:[-6,36],H:[10,36],d:.45},{f:[112,132],F:[88,132],h:[4,38],d:.45},{p:[98,76],f:[112,139],t:-28,F:[88,139],T:-28,d:.45},{f:[88,139],F:[112,139],d:.45},{f:[112,139],F:[88,139],d:.45}]},
rope:{v:"f",rope:1,c:"Small bounces. The wrists turn the rope.",k:[{p:[100,78],l:[94,140],r:[106,140],L:[-18,28],R:[18,28],q:0,d:.001},{p:[100,68],l:[94,131],r:[106,131],q:.5,d:.22},{p:[100,78],l:[94,140],r:[106,140],q:1,d:.22}]},
ropealt:{v:"f",rope:1,c:"Like a light jog. One foot, then the other.",k:[{p:[100,77],l:[94,140],r:[106,122],L:[-18,28],R:[18,28],q:0,d:.001},{p:[100,70],l:[94,132],r:[106,130],q:.5,d:.2},{p:[100,77],l:[94,122],r:[106,140],q:1,d:.2},{p:[100,70],l:[94,130],r:[106,132],q:1.5,d:.2},{p:[100,77],l:[94,140],r:[106,122],q:2,d:.2}]},
ropebox:{v:"f",rope:1,c:"Shift side to side. Tap the free foot light.",k:[{p:[93,77],l:[89,140],r:[114,137],L:[-18,28],R:[18,28],q:0,d:.001},{p:[100,72],l:[92,133],r:[110,132],q:.5,d:.22},{p:[107,77],l:[86,137],r:[111,140],q:1,d:.22},{p:[100,72],l:[90,132],r:[108,133],q:1.5,d:.22},{p:[93,77],l:[89,140],r:[114,137],q:2,d:.2}]},
slbal:{v:"s",c:"Stand tall on one foot. Knee soft, hips level.",k:[{p:[101,76],f:[102,140],F:[86,112],T:60,h:[24,22],H:[-22,26],d:1},{p:[102,76],a:2,F:[87,114],d:1}]},
slreach:{v:"s",c:"Reach your foot in front, to the side and behind. Knee over toes.",k:[{p:[100,78],f:[102,140],F:[108,128],h:[22,18],H:[22,18],d:.8},{p:[92,92],a:18,F:[148,136],T:-10,d:1},{p:[100,78],a:0,F:[104,126],T:0,d:.8},{p:[102,90],a:30,F:[52,134],T:50,h:[30,10],H:[30,10],d:1}]},
kneedrive:{v:"s",c:"Drive the knee up and hold your balance.",k:[{p:[98,82],a:14,F:[102,140],f:[70,134],t:55,h:[16,18],H:[-14,24],d:.7},{p:[102,75],a:0,f:[114,98],t:0,h:[-14,20],H:[18,8],d:.4},{d:1}]},
swing:{v:"s",c:"Hold a wall. Swing from the hip, trunk stays tall.",k:[{F:[99,140],f:[60,122],t:40,h:[14,28],H:[24,8],d:.55},{f:[150,106],t:-40,h:[-14,30],d:.55}]},
swingside:{v:"f",c:"Hold a wall. Swing across, then out.",k:[{p:[100,75],l:[93,140],r:[70,124],kr:0,L:[-20,10],R:[20,10],e:.6,d:.55},{r:[154,114],d:.55}]},
anklerock:{v:"s",mat:1,c:"Knee forward over your toes. Heel stays down.",k:[Object.assign({d:.8},HK),{p:[102,112],a:6,f:[60,140],F:[117,140],d:.8},{d:.3}]},
kneewall:{v:"s",mat:1,wall:152,c:"Touch the wall with your knee. Heel stays down.",k:[Object.assign({d:.8},HK,{F:[121,140]}),{p:[110,114],a:6,f:[66,140],F:[121,140],d:.8},{d:.5}]},
kneehug:{v:"s",c:"Pull the knee in tall and rise onto your toes.",k:[{h:[6,34],H:[8,34],d:.7},{p:[100,68],F:[98,132],T:60,f:[114,86],h:[24,28],H:[24,28],d:.7},{d:.5}]},
quadpull:{v:"s",c:"Heel to your backside. Knee points down.",k:[{h:[2,38],d:.7},{f:[84,82],t:200,h:[-12,37],H:[10,-36],d:.7},{d:.8}]},
wgs:{v:"s",aH:1,c:"Deep lunge, hand down. Open your chest and look up.",k:[{p:[100,118],a:76,f:[136,140],F:[38,137],T:75,h:[-4,34],H:[146,143],d:1},{h:[-4,-38],a:72,d:1},{d:.7}]},
gate:{v:"f",c:"Knee up, open it out, step down. Then reverse it.",k:[{l:[93,140],L:[-20,20],R:[20,20],d:.5},{r:[110,102],nr:[110,72],d:.5},{r:[142,108],nr:[138,80],d:.6},{r:[118,138],nr:[116,108],d:.5}]},
run:{v:"s",g:110,c:"Run tall. Relaxed shoulders, quick feet.",k:RUN},
jog:{v:"s",g:60,c:"Light pace. You should be able to talk.",k:RUN.map(function(q){return Object.assign({},q,{d:.24})})},
highknees:{v:"s",g:40,c:"Knees to hip height, quick feet.",k:hk(.13)},
askip:{v:"s",g:40,c:"Skip, knee up, foot down under your hip.",k:hk(.24)},
march:{v:"s",g:16,c:"Tall and controlled. Knee to hip height.",k:hk(.45)},
reachmarch:{v:"s",g:14,c:"Arms high, stand tall, slow knees.",k:hk(.55).map(function(q){return Object.assign({},q,{h:[4,-38],H:[0,-38],a:0})})},
buttkick:{v:"s",g:40,c:"Heels to your backside. Knees point down.",k:[{p:[98,76],a:5,f:[78,90],t:190,F:[99,140],T:0,h:[18,8],H:[-12,20],d:.15},{f:[98,132],t:20,F:[96,132],T:20,p:[98,72],d:.12},{p:[98,76],F:[76,90],T:190,f:[102,140],t:0,h:[-12,20],H:[18,8],d:.15},{f:[98,132],t:20,F:[96,132],T:20,p:[98,72],d:.12}]},
carioca:{v:"f",g:-40,c:"Cross in front, then behind. Hips turn, shoulders stay square.",k:[{l:[82,140],r:[120,140],L:[-34,8],R:[34,8],p:[100,78],e:.3,d:.25},{l:[118,136],r:[104,140],p:[103,76],d:.25},{l:[86,140],r:[122,140],p:[100,78],d:.25},{l:[114,144],r:[102,138],p:[102,76],d:.25}]},
shuffle:{v:"f",g:-60,c:"Stay low. Feet never cross.",k:[{p:[96,90],l:[70,140],r:[122,140],kl:.5,kr:.5,L:[-14,22],R:[14,22],d:.2},{p:[104,86],l:[92,138],r:[116,138],d:.2}]},
calfst:{v:"s",wall:170,ah:1,aH:1,c:"Back knee straight, heel down.",k:[{p:[104,90],a:26,f:[132,140],F:[64,140],h:[166,56],H:[166,58],d:1.4},{p:[107,89],d:1.4}]},
calfbent:{v:"s",wall:170,ah:1,aH:1,c:"Back knee bent, heel down. Feel it lower.",k:[{p:[108,96],a:24,f:[134,140],F:[92,140],h:[166,62],H:[166,64],d:1.4},{p:[111,99],d:1.4}]},
hipflex:{v:"s",mat:1,c:"Squeeze your back glute and shift forward. Stay tall.",k:[Object.assign({d:1.2},HK),{p:[98,112],a:-4,f:[55,140],F:[126,140],d:1.2},{d:1.2}]},
hamband:{v:"s",mat:1,band:["f","h"],c:"Leg straight. Pull until you feel a stretch, not pain.",k:[{p:[100,136],a:-90,F:[165,139],T:-80,f:[152,98],t:-130,h:[36,-10],H:[34,-6],d:1.4},{f:[116,73],t:-170,h:[30,-26],H:[28,-22],d:1.4},{d:1.2}]},
legout:{v:"f",top:1,band:["R","r"],c:"From above: let the leg fall out to the side, other hip down.",k:[{p:[100,75],l:[92,140],r:[108,140],kr:0,kl:0,L:[-26,28],R:[16,36],d:1.4},{r:[166,102],R:[30,24],d:1.4},{d:1.2}]},
quadst:{v:"s",c:"Stand tall, knees together, heel to your backside.",k:[{f:[84,82],t:200,h:[-12,37],H:[24,10],d:1.2},{f:[84,79],p:[101,75],d:1.2}]},
fig4:{v:"s",mat:1,c:"Ankle over the other knee. Pull the leg toward you.",k:[{p:[100,136],a:-90,F:[134,112],f:[108,104],n:[122,108],t:-30,h:[32,-14],H:[32,-12],d:1.3},{F:[122,100],f:[98,100],n:[113,103],h:[28,-16],H:[28,-14],d:1.3},{d:1}]},
butterfly:{v:"f",mat:1,c:"Soles together, sit tall. Let your knees drop.",k:[{p:[100,130],l:[94,140],r:[106,140],nl:[66,124],nr:[134,124],L:[8,36],R:[-8,36],e:.4,d:1.2},{nl:[64,133],nr:[136,133],d:1.2}]},
child:{v:"s",mat:1,ah:1,aH:1,c:"Hips back to your heels. Walk your hands to one side.",k:[{p:[66,108],s:[106,116],f:[36,139],F:[36,139],t:90,T:90,h:[130,143],H:[128,143],d:1.4},{p:[58,113],s:[98,127],h:[138,143],H:[136,143],d:1.4},{d:1.2}]},
hip9090:{v:"f",mat:1,c:"Sit tall. Roll both knees to one side, then the other.",k:[{p:[100,130],l:[66,140],r:[134,140],nl:[80,106],nr:[120,106],L:[-16,36],R:[16,36],d:.8},{nl:[92,134],nr:[150,128],d:.9},{d:.3},{nl:[80,106],nr:[120,106],d:.8},{nl:[50,128],nr:[108,134],d:.9},{d:.3}]},
inchworm:{v:"s",ah:1,aH:1,c:"Walk your hands out to a plank, then walk back.",k:[{p:[42,75],a:140,f:[36,139],F:[36,139],h:[76,143],H:[74,143],d:.7},{p:[66,84],a:115,h:[112,143],H:[100,143],t:30,T:30,d:.7},{p:[100,115],s:[140,104],h:[141,143],H:[138,143],t:75,T:75,d:.7},{d:.4},{p:[66,84],a:115,h:[100,143],H:[112,143],t:30,T:30,d:.7}]},
pigeon:{v:"s",mat:1,c:"Front shin across, back leg long. Fold forward and breathe.",k:[{p:[86,128],a:12,f:[96,141],n:[116,134],F:[24,140],T:100,h:[18,34],H:[22,32],d:1.4},{a:58,h:[26,24],H:[28,22],d:1.6},{d:1.2}]},
runner:{v:"s",mat:1,c:"Lunge forward, then shift back and straighten the front leg.",k:[{p:[96,112],a:44,f:[128,140],F:[48,140],T:80,h:[8,36],H:[6,36],d:1.2},{d:.4},{p:[72,104],a:58,f:[128,140],t:-45,h:[14,34],H:[12,34],d:1.2},{d:.6}]},
walldrill:{v:"s",wall:172,ah:1,aH:1,c:"Straight line from ankle to head. Switch legs hard.",k:[{p:[106,86],a:36,F:[66,136],T:45,f:[124,108],t:20,h:[168,50],H:[168,53],d:.18},{d:.6},{F:[124,108],T:20,f:[66,136],t:45,d:.18},{d:.6}]},
fallstart:{v:"s",c:"Lean until you have to go. First steps low and hard.",k:[{p:[62,75],f:[64,140],F:[58,140],d:.01},{d:.4},{p:[84,79],a:22,f:[64,140],F:[58,139],T:20,d:.6},{p:[104,84],a:38,f:[128,112],F:[64,136],T:50,h:[-20,12],H:[22,8],d:.2},{p:[132,80],a:34,f:[112,136],t:50,F:[152,108],T:0,h:[22,8],H:[-20,12],d:.22},{d:.5}]},
kneelstart:{v:"s",c:"Stay low and drive out of the front foot.",k:[{p:[58,108],a:20,f:[25,140],t:80,F:[90,140],h:[14,30],H:[16,30],d:.01},{d:.7},{p:[98,86],a:42,f:[122,112],t:0,F:[82,138],T:40,h:[-20,12],H:[22,8],d:.28},{p:[128,80],a:34,F:[150,108],T:0,f:[106,136],t:50,h:[22,8],H:[-20,12],d:.22},{d:.5}]},
pushstart:{v:"s",c:"From flat to full speed. Drive your knees.",k:[{p:[70,132],a:84,f:[10,138],F:[10,138],t:80,T:80,h:[2,16],H:[0,16],d:.01},{d:.7},{p:[70,106],a:58,f:[80,128],F:[24,136],h:[12,30],H:[10,30],d:.25},{p:[106,86],a:42,F:[128,112],T:0,f:[72,136],t:50,h:[22,8],H:[-20,12],d:.25},{p:[132,80],a:34,f:[152,108],t:0,F:[112,136],T:50,h:[-20,12],H:[22,8],d:.22},{d:.5}]},
stick:{v:"s",c:"Sprint, then lower your hips and stop in 2 or 3 steps.",k:[{p:[34,78],a:14,f:[52,108],F:[8,130],T:55,h:[-16,14],H:[20,6],d:.01},{p:[62,80],F:[80,110],f:[40,132],t:55,T:0,h:[20,6],H:[-16,14],d:.22},{p:[92,86],a:4,f:[118,138],t:-15,F:[78,128],h:[-10,20],H:[16,16],d:.25},{p:[116,102],a:24,F:[146,140],T:0,f:[118,140],t:0,h:[18,22],H:[22,20],d:.3},{d:1.4}]},
quickfeet:{v:"f",line:1,c:"Fast, light feet over the line. Eyes up.",k:[{p:[88,82],l:[80,140],r:[94,140],L:[-12,24],R:[12,24],d:.13},{p:[96,79],r:[112,140],l:[88,132],d:.13},{p:[112,82],l:[106,140],r:[120,140],d:.13},{p:[104,79],l:[88,140],r:[112,132],d:.13}]},
toetaps:{v:"f",ballf:1,c:"Light taps on top of the ball. Stay on your toes.",k:[{p:[100,74],l:[88,140],r:[104,121],b:[100,137],L:[-16,28],R:[16,28],d:.16},{p:[100,70],l:[90,132],r:[110,132],d:.13},{p:[100,74],l:[96,121],r:[112,140],d:.16},{p:[100,70],l:[90,132],r:[110,132],d:.13}]},
sole:{v:"f",ballf:1,c:"Roll the ball side to side with your sole.",k:[{p:[94,77],l:[84,140],r:[100,121],b:[98,137],L:[-16,28],R:[16,28],d:.45},{r:[126,121],b:[126,137],d:.45}]},
inside:{v:"f",ballf:1,c:"Inside to inside, quick touches. Then cut and go.",k:[{p:[97,78],l:[80,140],r:[116,134],b:[92,138],L:[-16,28],R:[16,28],d:.2},{p:[103,78],l:[84,134],r:[120,140],b:[108,138],d:.2}]},
juggle:{v:"s",c:"Lock your ankle. Small touches, ball below your hips.",k:[{F:[97,140],f:[124,126],t:-10,b:[131,114],p:[98,78],h:[-14,30],H:[18,24],d:.3},{f:[118,138],t:0,b:[131,78],d:.3}]},
wallpass:{v:"s",wall:190,c:"Firm pass off the wall. Both feet, on your toes.",k:[{p:[74,78],F:[70,140],f:[46,126],t:40,b:[92,138],h:[14,24],H:[-14,28],d:.3},{f:[96,134],t:0,h:[-14,28],H:[14,22],b:[98,138],d:.16},{f:[104,124],b:[180,138],d:.32},{f:[80,140],b:[92,138],d:.4}]},
m510:{v:"m",cones:[[100,60],[36,60],[164,60]],c:"5 yards one way, 10 back, 5 to finish. Plant the outside foot.",k:[{p:[100,74],d:.01},{d:.5},{p:[162,74],d:.55},{p:[38,74],d:1},{p:[100,74],d:.5},{d:.7}]},
m505:{v:"m",cones:[[24,60],[110,60],[172,60]],c:"Sprint in, turn at the last cone, sprint back out.",k:[{p:[24,74],d:.01},{d:.5},{p:[170,74],d:1.1},{p:[108,74],d:.6},{d:.7}]},
mcurve:{v:"m",cones:[[100,58]],c:"Lean in and stay on your toes around the cone.",k:[{p:[40,142],d:.01},{d:.5},{p:[46,90],d:.45},{p:[64,48],d:.35},{p:[100,32],d:.3},{p:[136,48],d:.3},{p:[154,90],d:.35},{p:[160,142],d:.45},{d:.6}]},
mshuffle:{v:"m",cones:[[30,130],[72,130]],c:"Shuffle to the cone, then turn and sprint.",k:[{p:[30,112],d:.01},{d:.4},{p:[72,112],d:.9},{p:[80,-8],d:.9},{d:.6}]},
mmirror:{v:"m",line:1,c:"Stay face to face. Match every move.",k:[{p:[100,88],o:[100,36],d:.6},{o:[150,36],d:.45},{p:[148,88],o:[120,36],d:.4},{p:[122,88],o:[52,36],d:.5},{p:[56,88],o:[80,36],d:.5},{p:[82,88],o:[100,36],d:.4}]},
mcall:{v:"m",cones:[[36,20],[164,20],[36,122],[164,122]],c:"Start in the middle. Go to the cone your coach calls, then back.",k:[{p:[100,72],d:.6},{d:.4},{p:[152,30],d:.5},{p:[100,72],d:.6},{d:.4},{p:[48,112],d:.5},{p:[100,72],d:.6},{d:.4},{p:[48,30],d:.5}]},
mchase:{v:"m",cones:[[52,-14],[148,-14],[52,138],[148,138]],c:"Attacker changes speed and direction. Defender stays close.",k:[{p:[100,96],o:[100,132],d:.01},{d:.4},{p:[126,68],o:[108,104],d:.45},{p:[80,38],o:[112,68],d:.5},{p:[118,8],o:[92,42],d:.45},{p:[104,-16],o:[108,14],d:.35},{d:.6}]},
mreact:{v:"m",cones:[[60,-12],[140,-12]],c:"React to your partner's first move and win the race.",k:[{p:[116,128],o:[84,128],d:.01},{d:.7},{o:[84,96],d:.35},{p:[116,40],o:[84,48],d:.6},{p:[116,-14],o:[84,-2],d:.5},{d:.6}]},
mball:{v:"m",c:"The ball goes, you go. Get there first.",k:[{p:[118,128],o:[82,128],b:[100,112],d:.01},{d:.6},{b:[100,50],d:.45},{p:[112,46],o:[84,56],b:[100,6],d:.75},{p:[104,12],o:[88,22],b:[100,-8],d:.5},{d:.6}]}
};
var UA=20,FA=20,TH=33,SH=33,TR=42,SK="#bdbdc0",BL="#085eab",WH="#f1f1f2",HR="#3a3a3e",AC="#5ea3e8";
var ang=function(q){if(q.s){q.a=Math.atan2(q.s[0]-q.p[0],q.p[1]-q.s[1])*180/Math.PI;delete q.s}};
/* Fill in every position, so each one is complete. */
Object.keys(M).forEach(function(id){var m=M[id],prev=Object.assign({},m.v==="s"?ST:m.v==="f"?FR:{});m.id=id;m.k=m.k.map(function(q){q=Object.assign({},q);if(q.d==null)q.d=.7;ang(q);prev=Object.assign({},prev,q);return prev});
  m.k.forEach(function(q){["b","n","N","nl","nr","o"].forEach(function(z){if(!q[z]){var x=m.k.filter(function(y){return y[z]})[0];if(x&&z!=="n"&&z!=="N"&&z!=="nl"&&z!=="nr")q[z]=x[z]}})});
  m.len=m.k.reduce(function(a,q){return a+q.d},0)});
var mix=function(a,b,t){return Array.isArray(a)?a.map(function(x,i){return mix(x,b[i],t)}):a+(b-a)*t};
function at(m,time){var k=m.k,x=(time%m.len+m.len)%m.len,i=1;for(;i<=k.length;i++){var d=k[i%k.length].d;if(x<d||i===k.length)break;x-=d}
  var A=k[i-1],B=k[i%k.length],d=B.d,t=d?Math.min(1,x/d):1,u=d<.17||m.v==="m"&&d>.3?t:t*t*(3-2*t),o={};
  Object.keys(A).forEach(function(z){if(z==="d")return;o[z]=B[z]==null?A[z]:mix(A[z],B[z],u)});Object.keys(B).forEach(function(z){if(z!=="d"&&o[z]==null)o[z]=B[z]});return o}
var n1=function(v){return Math.round(v*10)/10},P=function(q){return n1(q[0])+" "+n1(q[1])};
var ln=function(a,b,w,c){return '<path d="M'+P(a)+'L'+P(b)+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" fill="none"/>'};
var add=function(a,b){return [a[0]+b[0],a[1]+b[1]]};
/* Two-bone reach: where the knee or elbow must be. If the target is too far, the limb straightens toward it. */
function ik(A,C,l1,l2,sg,ks){var dx=C[0]-A[0],dy=C[1]-A[1],d=Math.hypot(dx,dy)||.01,mx=l1+l2-.2;if(d>mx){C=[A[0]+dx*mx/d,A[1]+dy*mx/d];dx=C[0]-A[0];dy=C[1]-A[1];d=mx}
  var x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x))*(ks==null?1:ks)*sg;return {m:[A[0]+dx/d*x+dy/d*h,A[1]+dy/d*x-dx/d*h],e:C}}
var toe=function(a,t,l){t*=Math.PI/180;return [a[0]+Math.cos(t)*l,a[1]+Math.sin(t)*l+2*Math.cos(t)]};
function leg(hip,kn,an,tp,far){var s=far?"#8f8f93":SK,b=far?"#06457e":BL,w=far?"#c4c4c8":WH;
  return ln(hip,kn,13.5,s)+ln(kn,an,9,s)+ln(mix(kn,an,.25),an,10.5,b)+ln(an,tp,7.5,w)+ln(hip,mix(hip,kn,.55),17.5,w)}
function arm(sh,el,ha,far,r){var s=far?"#8f8f93":SK,b=far?"#06457e":BL;return ln(sh,el,8.5,s)+ln(el,ha,7.5,s)+'<circle cx="'+n1(ha[0])+'" cy="'+n1(ha[1])+'" r="'+(4.8+(r||0)*2)+'" fill="'+s+'"/>'+ln(sh,mix(sh,el,.65),13,b)}
function head(c,a){return '<g transform="translate('+P(c)+') rotate('+n1(a)+')"><ellipse rx="9.8" ry="11.4" fill="'+SK+'"/><path d="M-10 -.6a10 11.7 0 0 1 20 0q-3.4 -5 -10 -5t-10 5z" fill="'+HR+'"/></g>'}
function ball(b,r){return '<g transform="translate('+P(b)+') rotate('+n1(b[0]*5+b[1]*3)+')"><circle r="'+r+'" fill="'+WH+'" stroke="#0b0b0c"/>'+[0,72,144,216,288].map(function(d){return '<path transform="rotate('+d+') scale('+r/18+')" d="M-5.5 -17L5.5 -17L3 -11L-3 -11Z" fill="'+HR+'"/>'}).join("")+'</g>'}
var loop=function(a,b){var dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,x=dx/d*8,y=dy/d*8;return ln([a[0]-x,a[1]-y],[b[0]+x,b[1]+y],4,AC)};
var weight=function(q){return '<path d="M'+n1(q[0]-9)+' '+n1(q[1])+'h18" stroke="'+WH+'" stroke-width="3"/><path d="M'+n1(q[0]-9)+' '+n1(q[1]-5)+'v10M'+n1(q[0]+9)+' '+n1(q[1]-5)+'v10" stroke="'+WH+'" stroke-width="5" stroke-linecap="round"/>'};
function scene(m,time){var z="",i;
  if(m.v==="m"){z='<rect x="0" y="-34" width="200" height="186" fill="#1f5a28"/>';if(m.line)z+='<path d="M8 62H192" stroke="#fff" stroke-opacity=".6" stroke-width="1.2"/>';
    var tr="M"+m.k.map(function(q){return P(q.p)}).join("L");return z+'<path d="'+tr+'" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="5 5"/>'+(m.cones||[]).map(function(c){return '<path d="M'+(c[0]-6)+' '+(c[1]+5)+'h12l-6 -12z" fill="#f1f1f2"/>'}).join("")}
  if(m.top)return '<rect x="58" y="-30" width="84" height="178" rx="8" fill="#2c2c30"/>';
  if(m.wall)z+=m.wall<0?'<rect x="0" y="-34" width="'+(-m.wall)+'" height="182" fill="#2c2c30"/>':'<rect x="'+m.wall+'" y="-34" width="'+(200-m.wall)+'" height="182" fill="#2c2c30"/>';
  z+='<path d="M0 148H200" stroke="#5a5a5f" stroke-width="2"/>';
  if(m.g){var o=((time*m.g)%40+40)%40;for(i=-1;i<7;i++)z+='<path d="M'+n1(i*40-o+20)+' 152h14" stroke="#5a5a5f" stroke-width="2" stroke-linecap="round"/>'}
  if(m.line)z+='<path d="M100 148v6" stroke="#fff" stroke-width="4"/>';
  if(m.mat)z+='<rect x="6" y="146" width="188" height="5" rx="2" fill="#3a3a3e"/>';
  if(m.box)z+='<rect x="'+m.box[0]+'" y="'+m.box[1]+'" width="'+m.box[2]+'" height="'+m.box[3]+'" rx="3" fill="#3a3a3e" stroke="#5a5a5f"/>';
  return z}
var dot=function(q,c,s,n){return '<circle cx="'+n1(q[0])+'" cy="'+n1(q[1])+'" r="10" fill="'+c+'" stroke="#fff" stroke-width="'+s+'"/>'+(n?'<text x="'+n1(q[0])+'" y="'+n1(q[1])+'" text-anchor="middle" dominant-baseline="central" style="font:800 8.5px var(--force-display,sans-serif);fill:#fff">'+n+'</text>':"")};
function body(m,time){var o=at(m,time),z=scene(m,time),A=o.a*Math.PI/180,J={};
  if(m.v==="m")return z+(o.o?dot(o.o,"#3a3a3e",1.2,""):"")+(o.b?ball(o.b,6):"")+dot(o.p,BL,2,"YOU");
  var up=[Math.sin(A),-Math.cos(A)],rt=[Math.cos(A),Math.sin(A)],sh=add(o.p,[up[0]*TR,up[1]*TR]),hd=add(o.p,[up[0]*(TR+18),up[1]*(TR+18)]);
  var anchor=function(q){return typeof q==="string"?J[q]:q},bnd=function(){return m.band?ln(anchor(m.band[0]),anchor(m.band[1]),2.6,AC)+(typeof m.band[1]!=="string"?'<circle cx="'+m.band[1][0]+'" cy="'+m.band[1][1]+'" r="4" fill="'+HR+'" stroke="'+AC+'" stroke-width="1.5"/>':""):""};
  if(m.v==="s"){
    var g=ik(o.p,o.f,TH,SH,1),G=ik(o.p,o.F,TH,SH,1);if(o.n)g={m:o.n,e:o.f};
    var h=ik(sh,m.ah?o.h:add(sh,o.h),UA,FA,-1),H=ik(sh,m.aH?o.H:add(sh,o.H),UA,FA,-1);J={h:h.e,f:g.e};
    z+=arm(sh,H.m,H.e,1)+leg(o.p,G.m,G.e,toe(G.e,o.T,9),1);
    if(m.mb)z+=loop(mix(o.p,G.m,.8),mix(o.p,g.m,.8));if(m.ab)z+=loop(G.e,g.e);
    z+=ln(sh,add(sh,[up[0]*9,up[1]*9]),9,SK)+leg(o.p,g.m,g.e,toe(g.e,o.t,9),0);
    z+=ln(add(o.p,[up[0]*2,up[1]*2]),sh,21,BL)+head(hd,o.a);
    if(o.b)z+=ball(o.b,8.5);
    return z+bnd()+(m.wt?weight(h.e):"")+arm(sh,h.m,h.e,0)}
  var sl=add(sh,[-rt[0]*12,-rt[1]*12]),sr=add(sh,[rt[0]*12,rt[1]*12]),pl=add(o.p,[-rt[0]*7,-rt[1]*7]),pr=add(o.p,[rt[0]*7,rt[1]*7]);
  var kl=o.nl?{m:o.nl,e:o.l}:ik(pl,o.l,TH,SH,-1,o.kl),kr=o.nr?{m:o.nr,e:o.r}:ik(pr,o.r,TH,SH,1,o.kr);
  var al=ik(sl,add(sl,o.L),UA,FA,-1,o.e),ar=ik(sr,add(sr,o.R),UA,FA,1,o.e);J={L:al.e,R:ar.e,r:kr.e,C:mix(al.e,ar.e,.5)};
  var lie=Math.abs(o.a)>45,ty=m.top?-7:4,tl=lie?[8,-2]:[-3,ty],tR=lie?[8,-2]:[3,ty];
  if(m.rope){var ph=Math.cos(o.q*2*Math.PI),cy=62+ph*122,rp='<path d="M'+P(al.e)+'C'+n1(al.e[0]-30)+' '+n1(cy)+' '+n1(ar.e[0]+30)+' '+n1(cy)+' '+P(ar.e)+'" fill="none" stroke="'+AC+'" stroke-width="2.4"/>';if(o.q%1<.5)z+=rp}
  z+=leg(pl,kl.m,kl.e,add(kl.e,tl),0)+leg(pr,kr.m,kr.e,add(kr.e,tR),0);
  if(m.mb)z+=loop(mix(pl,kl.m,.82),mix(pr,kr.m,.82));
  if(m.ballf&&o.b)z+=ball(o.b,9);
  z+=ln(sh,add(sh,[up[0]*9,up[1]*9]),9.5,SK)+'<path d="M'+P(sl)+'L'+P(sr)+'L'+P(pr)+'L'+P(pl)+'Z" fill="'+BL+'" stroke="'+BL+'" stroke-width="13" stroke-linejoin="round"/>'+head(hd,o.a);
  if(!m.ballf&&o.b)z+=ball(o.b,m.bs||9);
  var free=m.band&&m.band[0]==="L";z+=(free?"":bnd())+(m.wt?weight(al.e)+weight(ar.e):"")+arm(sl,al.m,al.e,0,o.z)+arm(sr,ar.m,ar.e,0,o.z)+(free?bnd():"");
  if(m.rope&&o.q%1>=.5)z+=rp;return z}
var VB='viewBox="0 -34 200 188"';
var thumbAt=function(m){var i=m.k.length>1?1:0,s=0;for(var j=1;j<=i;j++)s+=m.k[j].d;return Math.min(s,m.len-.01)};
/* Exercise name -> moves. First match wins. Names are lower case with "Circuit 1 ·", "A1 ·" and "3 ·" taken off. */
var N=[[/^bands?: switch on/,"bridge clam walk monster"],[/^move: loosen up/,"swing swingside anklerock kneehug quadpull"],[/^ready: get fast/,"highknees buttkick askip carioca run"],[/^bands?: reset/,"bridge pullapart"],[/^stretch: hold/,"calfst calfbent hipflex hamband"],
[/^mini band.*march/,"walk monster bridgemarch"],[/^mini band/,"walk monster bridge"],[/^bands: side walks/,"walk bridgemarch copen"],
[/^world.*leg swings/,"wgs swing"],[/^world/,"wgs"],[/^leg swings and ankle/,"swing anklerock"],[/^leg swings, side/,"swingside"],[/^leg swings, front/,"swing"],[/^leg swings/,"swing swingside"],
[/^a-march/,"march askip run"],[/^a-skips, pogo/,"askip pogo2 run"],[/^a-skips, then/,"askip run"],[/^a-skips/,"askip"],[/^jog, s/,"jog shuffle carioca"],
[/^stretch: .*quad/,"hipflex hamband calfst quadst"],[/^stretch: /,"hipflex hamband calfst"],[/^light jog and walk, then/,"jog hipflex hamband calfst quadst"],
[/^banded glute bridge|^glute bridge$/,"bridge"],[/^glute bridge march/,"bridgemarch"],[/^single-leg glute bridge/,"bridge1"],[/^clamshell/,"clam"],[/^lateral band walk/,"walk"],[/^monster/,"monster"],[/^banded squat/,"squat"],[/kickback/,"kickback"],
[/^split-stance pallof/,"pallofsplit"],[/^pallof/,"pallof"],[/pull-apart/,"pullapart"],[/dead bug/,"deadbug"],[/^bird dog/,"birddog"],[/^front plank/,"plank"],[/^plank, alt|^plank arm/,"plankreach"],[/^side plank (\+|with)/,"sideplankleg"],[/^side plank/,"sideplank"],
[/copenhagen.*long/,"copenlong"],[/^copenhagen/,"copen"],[/^bear/,"bear"],[/bulgarian|rear-foot/,"bulgarian"],[/^banded split/,"splitsq"],[/^split squat jump/,"splitjump"],[/^split squat/,"splitsq"],[/^single-leg rdl/,"rdl"],[/^nordic/,"nordic"],[/hamstring curl/,"hamcurl"],
[/^lateral lunge with/,"latrotate"],[/^lateral lunge/,"latlunge"],[/^wall sit/,"wallsit"],[/^step-up/,"stepup"],[/hip thrust/,"thrust"],[/^reverse lunge/,"revlunge"],[/^pistol/,"pistol"],[/^snap/,"snap"],[/^lateral hop/,"lathop"],[/^single-leg hop/,"slhop"],[/^lateral bound/,"latbound"],[/^broad/,"broad"],[/^single-leg bound/,"bound"],
[/^jump rope: alt/,"ropealt"],[/^jump rope: box/,"ropebox"],[/^jump rope$/,"rope ropealt ropebox"],[/^jump rope/,"rope"],[/pogo/,"pogo"],[/^single-leg calf/,"calf1"],[/^bent-knee calf/,"soleus"],[/^calf raises/,"calf2"],[/^toe walks/,"toeheel"],
[/push-up starts/,"kneelstart pushstart"],[/push-ups?$/,"pushup"],[/^one-arm row/,"row1"],[/^band row/,"row"],[/^single-leg balance with/,"kneedrive"],[/^single-leg balance, reach/,"slreach"],[/^single-leg balance/,"slbal"],[/band rotation/,"rotate"],[/^band chop/,"chop"],[/^rotational/,"throwwall"],
[/^ankle rocks/,"anklerock"],[/^ankle mob/,"kneewall"],[/knee hug/,"kneehug"],[/quad pull/,"quadpull"],[/^open the gate/,"gate"],[/^high knees/,"highknees"],[/^butt /,"buttkick"],[/^carioca/,"carioca"],[/^build-up|^strides|^flying|^15–15|^intervals/,"run"],
[/^calf stretch, straight/,"calfst"],[/^calf stretch/,"calfbent"],[/hip flexor stretch/,"hipflex"],[/^lying ham/,"hamband"],[/^band leg out/,"legout"],[/^quad stretch/,"quadst"],[/^figure-4/,"fig4"],[/^butterfly/,"butterfly"],[/^child/,"child"],[/^90/,"hip9090"],[/^inchworm/,"inchworm"],[/^sumo/,"sumo"],[/^shoulder press/,"press"],[/^high-reach/,"reachmarch"],[/^pigeon/,"pigeon"],[/^runner/,"runner"],
[/^light (cardio|cool|2 miles|jog)|^cool-down jog/,"jog"],[/^wall drill/,"walldrill"],[/^falling/,"fallstart"],[/^sprint, stop|^decel/,"stick"],[/^shuffle to/,"mshuffle"],[/5-10-5/,"m510"],[/^5-0-5/,"m505"],[/^curved/,"mcurve"],[/^mirror/,"mmirror"],[/^colou?r-cone/,"mcall"],[/^1v1/,"mchase"],[/^partner-reaction/,"mreact"],[/^ball-release/,"mball"],
[/^quick feet/,"quickfeet"],[/^toe taps/,"toetaps"],[/^sole/,"sole"],[/^inside/,"inside"],[/^juggling/,"juggle"],[/^1-touch|^2-touch|^finish: 10/,"wallpass"]];
var LBL={bridge:"Glute bridge",clam:"Clamshell",walk:"Side walk",monster:"Monster walk",bridgemarch:"Bridge march",swing:"Front swings",swingside:"Side swings",anklerock:"Ankle rocks",kneehug:"Knee hug",quadpull:"Quad pull",highknees:"High knees",buttkick:"Butt kicks",askip:"A-skip",march:"A-march",carioca:"Carioca",run:"Build-ups",pullapart:"Pull-apart",calfst:"Calf",calfbent:"Bent-knee calf",hipflex:"Hip flexor",hamband:"Hamstring",quadst:"Quad",copen:"Copenhagen",wgs:"Greatest stretch",pogo2:"Pogo hops",jog:"Jog",shuffle:"Shuffle",rope:"Two feet",ropealt:"Alternating",ropebox:"Boxer step",kneelstart:"Half-kneeling",pushstart:"Push-up"};
function find(name){var s=name.replace(/[’]/g,"'").replace(/^(Circuit \d+|[A-D]\d?|\d+) · /,"").trim().toLowerCase();for(var i=0;i<N.length;i++)if(N[i][0].test(s))return N[i][1].split(" ");return null}
window.BIW_MOVES={M:M,find:find,svg:function(id,t){return '<svg '+VB+'>'+body(M[id],t==null?thumbAt(M[id]):t)+'</svg>'}};
var css='.blk .item button.mv,.item button.mv{flex:none;width:56px;height:52px;padding:0;border:1px solid var(--strong,#3a3a3e);border-radius:4px;background:#18181a;overflow:hidden;cursor:pointer;align-self:center}button.mv svg{display:block;width:100%;height:100%}button.mv[aria-expanded=true]{border-color:#2f86d6;background:#085eab}button.mv:focus-visible,.mvp button:focus-visible{outline:2px solid #5ea3e8;outline-offset:2px}'+
'.mvp{background:#0b0b0c;color:#f1f1f2;padding:10px 12px 12px;border-top:3px solid #085eab}.mvp .mvs{display:block;width:100%;max-width:340px;margin:0 auto;padding:0;border:0;border-radius:4px;overflow:hidden;background:#18181a;cursor:pointer;position:relative}.mvp .mvs svg{display:block;width:100%;height:auto}'+
'.mvp .mvs.off::after{content:"\\25B6";position:absolute;right:10px;bottom:10px;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#085eab;color:#fff;font-size:15px}'+
'.mvp p{margin:10px auto 0;max-width:340px;font-size:16px;line-height:23px;color:#f1f1f2}.mvc{display:flex;flex-wrap:wrap;gap:6px;max-width:340px;margin:0 auto 10px}.mvc button{flex:1 0 auto;padding:0 10px;min-height:44px;border:1px solid #2c2c30;border-radius:4px;background:#000;color:#fff;font:700 14px var(--force-display,sans-serif);cursor:pointer}.mvc button[aria-pressed=true]{background:#085eab;border-color:#085eab}'+
'.item+.mvp a,.mvp a{display:inline-flex;align-items:center;min-height:44px;color:#5ea3e8;font-weight:600;text-decoration:none}.mvp .mvf{max-width:340px;margin:0 auto}@media print{.mv,.mvp{display:none!important}}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var calm=function(){try{return matchMedia("(prefers-reduced-motion:reduce)").matches}catch(e){return false}};
var live=null;
function close(){if(!live)return;live.on=false;live.panel.remove();live.btn.setAttribute("aria-expanded","false");live=null}
function open(btn,ids,name,link){close();
  var p=document.createElement("div");p.className="mvp";
  p.innerHTML=(ids.length>1?'<div class="mvc" role="group" aria-label="Exercises in this set">'+ids.map(function(x,i){return '<button type="button" data-i="'+i+'">'+(LBL[x]||i+1)+'</button>'}).join("")+'</div>':"")+'<button type="button" class="mvs" aria-label="Pause or play"></button><p></p><div class="mvf"></div>';
  if(link){var a=document.createElement("a");a.href=link;a.target="_blank";a.rel="noopener";a.textContent="Find a video of it →";p.querySelector(".mvf").appendChild(a)}
  btn.closest(".item").after(p);btn.setAttribute("aria-expanded","true");
  var me=live={on:true,panel:p,btn:btn},box=p.querySelector(".mvs"),id,t=0,prev=null,go=!calm(),raf=0;
  var paint=function(){box.innerHTML='<svg '+VB+' aria-hidden="true">'+body(M[id],t)+'</svg>'};
  var tick=function(now){raf=0;if(!me.on||!go)return;if(!p.isConnected){me.on=false;if(live===me)live=null;return}if(prev!==null)t+=Math.min(.05,(now-prev)/1000);prev=now;if(p.offsetParent)paint();raf=requestAnimationFrame(tick)};
  var play=function(v){go=v;prev=null;box.classList.toggle("off",!v);if(v&&!raf)raf=requestAnimationFrame(tick)};
  var pick=function(i){id=ids[i];t=go?0:thumbAt(M[id]);p.querySelector("p").textContent=M[id].c;p.querySelectorAll(".mvc button").forEach(function(b,j){b.setAttribute("aria-pressed",j===i)});paint()};
  p.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.i)pick(+b.dataset.i);else play(!go)});
  pick(0);play(go);
  try{p.scrollIntoView({block:"nearest",behavior:calm()?"auto":"smooth"})}catch(e){}}
function dress(root){root.querySelectorAll(".item").forEach(function(it){if(it.dataset.mv)return;it.dataset.mv=1;var n=it.querySelector(".n");if(!n)return;var ids=find(n.textContent);if(!ids)return;
  var a=it.querySelector("a[href*='youtube']"),b=document.createElement("button");b.type="button";b.className="mv";b.setAttribute("aria-expanded","false");b.setAttribute("aria-label","Show me: "+n.textContent);b.innerHTML='<svg '+VB+' aria-hidden="true">'+body(M[ids[0]],thumbAt(M[ids[0]]))+'</svg>';
  var link=a&&a.href;if(a)a.remove();it.appendChild(b);
  b.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();if(live&&live.btn===b)close();else open(b,ids,n.textContent,link)})})}
["list","liblist","spdlist","moblist"].forEach(function(id){var el=document.getElementById(id);if(!el)return;dress(el);new MutationObserver(function(){dress(el)}).observe(el,{childList:true,subtree:true})});
})();
