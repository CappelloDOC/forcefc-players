/* Top 5 abilities graphic. One player figure per position with five tappable spots.
   To change wording edit T below: [name, spot on the body, look for, work on, foundation ability id]. */
(function(){
var T={
gk:[
 ["Command the box","head","Talk before the ball comes: line up or drop, who's marking, who attacks it. Loud, early and clear.","Pick three calls and use them all session: “Step,” “Drop,” “Away.”","keep-the-block-tight"],
 ["Own the cross","hand","Decide early: catch or punch. Take it at the highest point. Got it? If they're open, release it fast. If they're set, slow it down.","Catch at full stretch off one foot. Add a teammate standing in your way.",""],
 ["Sweep behind the line","hip","When our line moves up, you move up. Get to the ball in behind before their runner.","From your line, sprint out to a rolling ball and clear or pass it with either foot.","speed"],
 ["Explode to the ball","knee","Feet set before the shot. One strong push, then hands to the ball.","Set, push, dive: 5 each side. Stand up fast and get set again.","strength-and-power"],
 ["Play out with both feet","ball","Invite the press, then find the free player. If they go man-to-man, drive it over the top.","Two-touch wall passes, left then right. Finish with driven balls to a target.","pass-with-both-feet"]],
cb:[
 ["Win the header","head","Attack the ball at its highest point. High and wide to clear, down to score.","Time your run and jump to a tossed ball. Head it only in sessions with your coach.","head-the-ball"],
 ["Cover, then press","chest","Stay goal-side and inside, tight to their striker. Step in when you have cover behind you.","In every 1v1, start side-on. Show them wide and wait for the heavy touch.","pressure-the-ball"],
 ["Win the race back","hip","See the ball in behind early. Turn, sprint and get goal-side.","Backpedal, turn and sprint 15 yards. Turn both ways.","speed"],
 ["Tackle on your feet","knee","Delay first, then tackle on the cue and stay up. Win it? Look forward first. Closed? Keep it.","1v1 to a small goal: win it standing up, then pass to a target.","tackle-strong"],
 ["Carry to fix","ball","Does their forward step to you? Pass past them. Do they hold? Carry at them.","Dribble at a cone or teammate with your head up. Release late, with both feet.","carry-to-fix"]],
fb:[
 ["Read their winger","head","Does their winger track you? The 10 is free inside. If not, carry forward.","Before every ball, look once at the winger and once at the 10.","scan"],
 ["Lock your side","chest","Side-on, goal-side and inside. Show them down the line and stop the cross.","1v1 on the sideline: they score by cutting inside, you win by keeping them wide.","pressure-the-ball"],
 ["Up and back","hip","Sprint to join the attack, then sprint back into the line. Same speed late in the game.","Sprint 30 yards, recover, sprint back. Hold your speed on every rep.","engine"],
 ["Overlap and deliver","knee","Go outside or underneath the winger. Look up, then cross or cut it back.","Run onto a pass and hit 5 cutbacks and 5 crosses to a target.","pass-with-both-feet"],
 ["Drive to fix","ball","Carry into space until a defender commits, then release the winger or the 10. Just won it? Open, go. Closed, keep it.","Drive at a teammate. When they step, pass outside. When they hold, keep going.","carry-to-fix"]],
six:[
 ["Scan twice","head","One look as the ball travels to a teammate, one more just before it reaches you.","Wall passes: check a shoulder before every ball and call out what you see.","scan"],
 ["Screen the middle","chest","Stand between the ball and their striker. When we lose it, press or block the middle within 5 seconds.","Play rondos in the middle: cut the split pass first, then go win it.","react-when-we-lose-it"],
 ["Receive on the half-turn","hip","Hips open and eyes upfield, so your first touch can go forward.","Open up, take it across your body on your back foot and play out. Both sides.","receive-on-the-half-turn"],
 ["Protect and bounce","knee","Marked tight? Body between them and the ball, set it back, then spin away.","Shield against a teammate for 5 seconds, bounce it and move to a new angle.","protect-the-ball"],
 ["Forward or switch","ball","Find the 10s first. Middle closed? Switch it fast. Same when we win it: if they're open, go. If they're set, keep it.","Alternate a firm pass through a gate with a longer switch. Use both feet.","pass-with-both-feet"]],
eight:[
 ["Know your marker","head","Are they following you? Drag them away to open space. If not, you're free: show for it.","Check your shoulder before you move and again before you receive.","scan"],
 ["Box to box","chest","Arrive for the cutback. Lose it? Press if you're nearest, or recover inside. Win it? Get up to support right away.","Sprint in, finish, sprint back to halfway. Keep the quality on the last rep.","engine"],
 ["Jump the press","hip","The ball goes to their full back: go right away and take away the inside pass.","Start on a teammate's pass. Sprint, slow down as you arrive, get side-on.","pressure-the-ball"],
 ["Third-player run","knee","The 9 is about to set it back. Move before the ball does and arrive facing forward.","In threes: pass in, layoff, run onto it and play forward first time.","combine"],
 ["Combine quickly","ball","Pass and move again. Wall pass, set, spin: get us through or behind.","One-touch wall passes, then give-and-go around a cone. Both feet.","combine"]],
ten:[
 ["Check your shoulder","head","Know before it comes: can you turn, or is their 6 tight to you?","Have a teammate show a number behind you. Call it before your first touch.","scan"],
 ["Shut down their 6","chest","When we lose it, block the pass into their 6. Press them on the trigger.","Press from the front: curve your run so the pass behind you is closed.","pressure-the-ball"],
 ["Turn in the pocket","hip","Get between their lines early, and right away when we win it. Receive half-turned, first touch forward.","Check away, show, turn. Do it over both shoulders, then drive 5 yards.","receive-on-the-half-turn"],
 ["Combine to get behind","knee","Facing their back line, use the winger and the 9: wall pass, set or slip.","Give-and-go at the top of the box. Move to a new angle after every pass.","combine"],
 ["Final pass or finish","ball","Slip the runner in on their stride, or arrive late in the Golden Zone.","5 slipped passes through a gate, then 5 first-time finishes from a cutback.","finish"]],
wing:[
 ["Read their full back","head","Tight to you? Spin in behind. Sitting off? Get it to feet and go at them.","Look at the full back before every ball and decide: feet or space.","scan"],
 ["Press, then sprint back","chest","Ball side: press right away when we lose it, and jump on their full back on the trigger. Non-ball side: tuck in like an 8. Beaten? Sprint back to your spot.","Play 1v1. Lose it? Win it back right away. Beaten? Sprint back to halfway.","react-when-we-lose-it"],
 ["Run in behind","hip","When the 10 turns, or the moment we win it, go inside the full back into the space. Stay onside.","Curved runs onto a through ball: hold the line, then burst.","speed"],
 ["Finish at the back post","knee","Cross from the other side? You're at the back post every time.","Arrive on the move and finish first time, with both feet.","finish"],
 ["Win your 1v1","ball","Go at them with speed, get past, attack the endline. Cutback first, then the cross.","Two moves you trust, one each way. Change speed as you go past.","win-your-1v1"]],
nine:[
 ["Read their back line","head","High line? Run in behind. Deep line? Drop, set the layoff, then spin.","Look over both shoulders before every ball and find both center backs.","scan"],
 ["Hold it up","chest","Strong base, arm out for space, ball on your far foot. Then lay it off. Just won it and they're set? This is how we keep it.","Back to a teammate: shield, set it to a target and spin.","protect-the-ball"],
 ["Curve your press","hip","Lose it? Press their first pass right away. After that, go on a back pass or heavy touch. Bend your run to cut off the switch.","Sprint in an arc at a cone, then slow down side-on. Both ways.","pressure-the-ball"],
 ["Run in behind","knee","The 10 receives, or we win it and they're open: go on the defender's blind side, in stride and onside.","Check short, then burst long onto a through ball. Finish it.","speed"],
 ["Finish first time","ball","Near post, rebounds, crosses. Get across your defender and hit it early.","10 one-touch finishes from different angles. Follow every shot.","finish"]],
found:[
 ["Scan","head","Check your shoulder before every ball.","Wall passes: look behind you before each one comes back.","scan"],
 ["React when we lose it","chest","Closest to the ball? Go. Everyone else gets goal-side.","Play 1v1. When you lose it, win it back right away.","react-when-we-lose-it"],
 ["Protect the ball","hip","Body between them and the ball, on your far foot.","Shield it from a teammate or parent for 5 seconds.","protect-the-ball"],
 ["Tackle strong","knee","Wait for the big touch, then win it and stay on your feet.","1v1 to small goals. Win it, then go score.","tackle-strong"],
 ["Carry to fix","ball","Dribble at a defender. If they come, pass. If not, keep going.","Dribble with your head up, using both feet.","carry-to-fix"]]
};
/* Which moments each ability belongs to, in the order 1 to 5.
   Moments: 0 with the ball, 1 we lose it, 2 without the ball, 3 we win it. u = when you use it, k = the moments whose KPI it builds. */
var M={
gk:{u:[[1,2],[2,3],[1,2],[2],[0]],k:[[1],[3],[1,2],[],[0]]},
cb:{u:[[2],[1,2],[1,2],[1,2,3],[0]],k:[[],[2],[1],[1,3],[0]]},
fb:{u:[[0],[2],[1],[0],[0,3]],k:[[0],[2],[1],[],[0,3]]},
six:{u:[[0],[1,2],[0],[0],[0,3]],k:[[0],[1,2],[0],[],[0,3]]},
eight:{u:[[0],[0,1,3],[2],[0],[0]],k:[[0],[1,3],[2],[0],[0]]},
ten:{u:[[0],[1,2],[0,3],[0],[0]],k:[[0],[1,2],[0,3],[0],[0]]},
wing:{u:[[0],[1,2],[0,3],[0],[0]],k:[[],[1,2],[3],[0],[]]},
nine:{u:[[0],[0,3],[1,2],[0,3],[0]],k:[[],[3],[1,2],[3],[0]]}
};
/* Players to watch: [name, country, ability number, what to watch]. Two legends, then two current players.
   Current picks checked Dec 2026 (Ballon d'Or, Yashin Trophy, FIFPRO World 11). Review once a year. */
var W={
gk:[["Edwin van der Sar","Netherlands",5,"Calm with both feet, like an extra defender in the build."],["Briana Scurry","USA",4,"Quick, powerful first push. Set before every shot."],["Unai Simón","Spain",5,"Invites the press, then plays through or over it."],["Hannah Hampton","England",5,"Long, driven passes that start attacks."]],
cb:[["Paolo Maldini","Italy",2,"Read it so early that he rarely had to dive in."],["Becky Sauerbrunn","USA",2,"Always goal-side, always organizing the line."],["Pau Cubarsí","Spain",5,"Waits for the forward to commit, then plays through the line."],["Mapi León","Spain",5,"Steps out with the ball and picks the long pass."]],
fb:[["Philipp Lahm","Germany",2,"Side-on, patient and hard to beat 1v1."],["Kelley O'Hara","USA",3,"Up and back all game, at full speed."],["Nuno Mendes","Portugal",5,"Drives into space and makes defenders choose."],["Lucy Bronze","England",4,"Times the overlap, then delivers."]],
six:[["Sergio Busquets","Spain",1,"Knew his next pass before the ball arrived."],["Julie Ertz","USA",2,"Protected the middle and won the ball back."],["Rodri","Spain",5,"Finds the forward pass, or switches it when it's closed."],["Patri Guijarro","Spain",3,"Opens up early so her first touch goes forward."]],
eight:[["Andrés Iniesta","Spain",5,"Pass, move, get it back, gone."],["Carli Lloyd","USA",2,"Arrived in the box again and again for big goals."],["Vitinha","Portugal",5,"Always moving to a new angle after the pass."],["Aitana Bonmatí","Spain",4,"Moves before the ball does and arrives facing forward."]],
ten:[["Zinedine Zidane","France",3,"His first touch took defenders out of the play."],["Homare Sawa","Japan",5,"Arrived late in the box and finished."],["Jude Bellingham","England",5,"Late runs into the Golden Zone."],["Alexia Putellas","Spain",4,"Combines in tight spaces to get behind the line."]],
wing:[["Arjen Robben","Netherlands",5,"Everyone knew the move. The change of speed still beat them."],["Kristine Lilly","USA",2,"Worked up and down her side for a full match."],["Lamine Yamal","Spain",1,"Reads the full back, then goes at them or finds the pass."],["Trinity Rodman","USA",3,"Bursts in behind and runs just as hard to win it back."]],
nine:[["Thierry Henry","France",4,"Started runs wide of the defender, then went in behind."],["Abby Wambach","USA",5,"Attacked every cross in front of goal."],["Harry Kane","England",1,"Drops when the line is deep, then arrives to finish."],["Alessia Russo","England",2,"Holds off center backs and brings others in."]]
};
/* Poses in a 170 x 300 box: h head, s shoulders, e elbows, w hands, p hips, k knees, f ankles, t toes, b ball */
var P={
gk:{h:[85,52],s:[[62,88],[108,88]],e:[[36,104],[134,104]],w:[[24,72],[146,72]],p:[[72,156],[98,156]],k:[[54,200],[116,200]],f:[[50,252],[120,252]],t:[[36,260],[134,260]],b:[85,256]},
cb:{h:[84,44],s:[[62,80],[108,80]],e:[[38,104],[132,102]],w:[[28,136],[146,130]],p:[[73,150],[98,150]],k:[[62,200],[116,190]],f:[[56,252],[118,240]],t:[[42,260],[134,248]],b:[146,254]},
fb:{h:[96,44],s:[[72,78],[112,84]],e:[[44,98],[132,112]],w:[[34,128],[152,92]],p:[[72,150],[96,152]],k:[[52,194],[122,186]],f:[[22,226],[116,236]],t:[[14,240],[132,246]],b:[150,254]},
six:{h:[80,44],s:[[60,82],[104,78]],e:[[34,100],[130,96]],w:[[20,126],[150,112]],p:[[72,150],[96,150]],k:[[58,198],[114,192]],f:[[62,252],[126,240]],t:[[48,260],[142,246]],b:[150,256]},
eight:{h:[92,44],s:[[68,80],[110,82]],e:[[42,98],[128,112]],w:[[46,130],[148,100]],p:[[72,150],[97,151]],k:[[66,200],[120,188]],f:[[34,236],[122,240]],t:[[24,250],[138,248]],b:[152,256]},
ten:{h:[82,46],s:[[62,84],[106,78]],e:[[34,92],[130,100]],w:[[14,112],[142,130]],p:[[72,150],[96,150]],k:[[50,192],[110,198]],f:[[44,240],[118,252]],t:[[28,246],[134,260]],b:[20,256]},
wing:{h:[102,48],s:[[76,80],[116,88]],e:[[48,94],[138,110]],w:[[28,120],[154,84]],p:[[70,152],[94,155]],k:[[56,200],[124,184]],f:[[18,222],[126,236]],t:[[8,234],[142,244]],b:[154,256]},
nine:{h:[80,46],s:[[60,82],[104,82]],e:[[30,86],[128,106]],w:[[8,104],[148,124]],p:[[72,150],[96,150]],k:[[62,202],[122,184]],f:[[54,252],[140,222]],t:[[40,260],[154,214]],b:[150,254]}
};
P.found=P.ten;
var NAME={gk:"Goalkeeper",cb:"Center back",fb:"Full back",six:"Holding mid",eight:"Central mid",ten:"Attacking mid",wing:"Winger",nine:"Striker"};
var NUM={gk:"1",cb:"4",fb:"2",six:"6",eight:"8",ten:"10",wing:"7",nine:"9",found:""};
/* Younger zones (young.js) get their own ids, like "f:cb" for a 7v7 defender. They reuse the poses. */
var YG=window.FFC_YOUNG||{},base=function(id){return id.split(":").pop()};
Object.keys(YG).forEach(function(z){Object.keys(YG[z].pos).forEach(function(k){var q=YG[z].pos[k],id=z+":"+k;T[id]=q.top;M[id]={u:q.u,k:[[],[],[],[],[]]};P[id]=P[k]||P.found;NUM[id]=NUM[k]||"";NAME[id]=q.name})});
function yp(id){var a=id.split(":");return a.length>1?YG[a[0]].pos[a[1]]:null}
var css='.t5{margin-top:16px;background:var(--force-raised);border-top:3px solid var(--force-primary);border-radius:4px;overflow:hidden}'+
'.t5 h2{margin:0;padding:14px 16px 0}.t5 .t5n{margin:2px 0 0;padding:0 16px;color:var(--force-mute);font-size:14px;line-height:20px}'+
'.t5g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4px;align-items:center;padding:8px 12px 12px 8px;max-width:560px;margin:0 auto}'+
'.t5 svg{display:block;width:100%;height:auto}.t5 svg g[data-t5]{cursor:pointer}'+
'.t5 .dot{fill:#fff;stroke:#0b0b0c;stroke-width:2.5}.t5 .on .dot{fill:var(--force-primary);stroke:#fff}.t5 .dn{font:800 14px var(--force-display);fill:#0b0b0c;text-anchor:middle;dominant-baseline:central}.t5 .on .dn{fill:#fff}'+
'.t5l{display:grid;gap:6px}.t5l button{display:grid;grid-template-columns:22px minmax(0,1fr);gap:8px;align-items:center;text-align:left;min-height:48px;padding:6px 10px;border-radius:4px;border:1px solid var(--force-line);background:#000;color:#fff;font:700 15px/18px var(--force-display);cursor:pointer}'+
'.t5l i{font:800 15px var(--force-display);color:var(--force-link);text-align:center}.t5l button[aria-pressed=true]{background:var(--force-primary);border-color:var(--force-primary)}.t5l button[aria-pressed=true] i{color:#fff}.t5l button:focus-visible{outline:2px solid var(--force-link);outline-offset:2px}'+
'.t5d{background:#000;padding:14px 16px 16px;border-top:1px solid var(--force-line)}.t5d h3{font-size:20px;line-height:24px;text-transform:uppercase}'+
'.t5c{display:grid;gap:12px;margin-top:10px}@media(min-width:600px){.t5c{grid-template-columns:1fr 1fr}}.t5c b{display:block;font:700 15px/20px var(--force-display);color:var(--force-link)}.t5c p{margin:2px 0 0}'+
'.t5d .t5more{display:inline-flex;align-items:center;min-height:44px;margin-bottom:-10px;color:var(--force-link);font-weight:600}';
css+='.t5v a.t5clip{display:flex;align-items:center;min-height:44px;margin-top:6px;padding:0 12px;border-radius:4px;border:1px solid var(--force-line);background:var(--force-raised);color:#fff;text-decoration:none;font-weight:600}.t5v p{color:var(--force-mute)}'+
'.t5w{padding:18px 16px 16px;border-top:1px solid var(--force-line)}.t5 .t5w h2{padding:0}.t5w h3{margin:12px 0 0;font-size:16px;line-height:20px;color:var(--force-mute)}'+
'.t5wr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px}.t5wr>div{display:flex;flex-direction:column;background:#000;border-radius:4px;padding:12px}'+
'.t5wr strong{font:800 17px/20px var(--force-display)}.t5wr small{color:var(--force-mute);font-size:14px;line-height:20px}.t5wr p{margin:6px 0 10px;font-size:15px;line-height:21px}'+
'.t5wr span{display:grid;grid-template-columns:22px minmax(0,1fr);gap:8px;align-items:center;margin-top:auto;font:600 14px/17px var(--force-body);color:var(--force-link)}.t5wr i{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--force-primary);color:#fff;font:800 13px var(--force-display)}'+
'.t5p{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px;padding:12px 12px 0}.t5p a{display:grid;place-items:center;min-height:44px;border-radius:4px;border:1px solid var(--force-line);background:#000;color:#fff;text-decoration:none;font:800 16px var(--force-display);transition:background .3s}.t5p a[aria-current]{background:var(--force-primary);border-color:var(--force-primary)}.t5p a:focus-visible{outline:2px solid var(--force-link);outline-offset:2px}'+
'.t5 .ring{fill:none;stroke:#fff;stroke-width:2;opacity:0}'+
'@media(prefers-reduced-motion:no-preference){.t5 .ring{transform-box:fill-box;transform-origin:center;animation:t5ring 1.6s ease-out .3s 2}.t5 .pop{transform-box:fill-box;transform-origin:center;animation:t5pop .35s cubic-bezier(.3,1.6,.6,1) calc(var(--i)*70ms) backwards}.t5.in .t5l button{animation:t5in .35s ease-out calc(var(--i)*70ms + .15s) backwards}.t5d>*{animation:t5up .3s ease-out backwards}.t5.in .t5d>*{animation-delay:.55s}}'+
'@keyframes t5ring{from{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(2)}}@keyframes t5pop{from{opacity:0;transform:scale(.2)}}@keyframes t5in{from{opacity:0;transform:translateX(18px)}}@keyframes t5up{from{opacity:0;transform:translateY(8px)}}';
css+='.t5 .off{opacity:.38}.t5l button.lit{border-color:var(--force-link);background:#0a2b49}.t5l button.lit i{color:#fff}'+
'.t5 .t5mn{padding-top:4px}.t5m{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;padding:6px 12px 14px;max-width:560px;margin:0 auto}.t5m button{min-height:52px;padding:4px;border-radius:4px;border:1px solid var(--force-primary);background:#000;color:#fff;font:700 15px/17px var(--force-display);cursor:pointer}.t5m button[aria-pressed=true]{background:var(--force-primary)}'+
'.t5 button:focus-visible,.t5 summary:focus-visible{outline:2px solid var(--force-link);outline-offset:2px}.t5h{display:block;margin-top:12px;font:700 15px/20px var(--force-display);color:var(--force-link)}.t5d ul{margin:4px 0 0;padding-left:20px}.t5d li{margin-top:6px}'+
'.t5t{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px}.t5t span{color:var(--force-mute);font-size:14px}.t5t button,.t5a button{min-height:44px;padding:0 12px;border-radius:4px;border:1px solid var(--force-line);background:var(--force-raised);color:#fff;font:600 14px/18px var(--force-body);cursor:pointer}.t5k{margin:8px 0 0;font-size:14px;line-height:20px;color:var(--force-mute)}.t5k b{color:#fff}'+
'.t5a{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.t5a button{display:flex;gap:8px;align-items:center}.t5a i{font:800 15px var(--force-display);color:var(--force-link)}'+
'.t5q{margin-top:14px;padding:2px 14px 12px;background:var(--force-raised);border-radius:4px}.t5q p{margin:4px 0 0}.t5q summary{min-height:44px;display:flex;align-items:center;cursor:pointer;color:var(--force-link);font-weight:600}.t5q summary::after{content:"+";margin-left:8px}.t5q details[open] summary::after{content:"–"}.t5q details p{font-size:15px;line-height:21px;margin-top:6px}.t5q .t5more{margin-bottom:-6px}';
css+='.t5p.wd a{font-size:14px}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var esc=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")};
var mid=function(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]};
var ln=function(a,b,w,c){return '<path d="M'+a+'L'+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" fill="none"/>'};
/* A pose is the joints plus g (0 field player, 1 keeper kit) and a ball turn, so any two positions can be blended. */
var KEYS=["h","s","e","w","p","k","f","t","b"];
function pose(id){var o={},q=P[id];KEYS.forEach(function(k){o[k]=q[k]});o.h=[q.h[0],q.h[1]+5];o.g=base(id)==="gk"?1:0;o.turn=0;return o}
var START={h:[85,51],s:[[62,82],[108,82]],e:[[48,110],[122,110]],w:[[46,140],[124,140]],p:[[73,151],[97,151]],k:[[70,202],[100,202]],f:[[68,252],[102,252]],t:[[58,260],[112,260]],b:[176,256],g:0,turn:0};
var mix=function(a,b,t){return Array.isArray(a)?a.map(function(x,i){return mix(x,b[i],t)}):a+(b-a)*t};
var hex=function(a,b,t){return "rgb("+[1,3,5].map(function(i){return Math.round(mix(parseInt(a.substr(i,2),16),parseInt(b.substr(i,2),16),t))}).join()+")"};
function blend(a,b,t){var u=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,o={},hop=Math.sin(Math.PI*u)*12;
  KEYS.forEach(function(k){o[k]=mix(a[k],b[k],u)});
  ["s","e","w","p","k","f","t"].forEach(function(k){o[k]=o[k].map(function(q){return [q[0],q[1]-hop]})});o.h=[o.h[0],o.h[1]-hop];
  o.g=mix(a.g,b.g,u);o.turn=(b.b[0]-a.b[0])*u*4;return o}
/* num: shirt number. flip: 1 flat, 0 edge-on while the number changes. sel: -1 hides the five spots. */
function draw(o,num,flip,id,sel,pop){
  var set=sel>=0&&mo>=0&&M[id]?lit(id,mo):null,isOn=function(i){return set?set.indexOf(i)>-1:i===sel};
  var sk="#bdbdc0",sh=hex("#085eab","#3a3a3e",o.g),so=hex("#f1f1f2","#2c2c30",o.g),z="";
  z+='<ellipse cx="85" cy="268" rx="78" ry="9" fill="#0b0b0c"/>';
  [0,1].forEach(function(i){
    z+=ln(o.p[i],o.k[i],24,sk)+ln(o.k[i],o.f[i],16,sk)+ln(mid(o.k[i],o.f[i],.25),o.f[i],18,sh)+ln(o.f[i],o.t[i],13,"#f1f1f2");
    z+=ln(o.p[i],mid(o.p[i],o.k[i],.55),32,so);
    z+=ln(o.s[i],o.e[i],15,sk)+ln(o.e[i],o.w[i],13,sk)+'<circle cx="'+o.w[i][0]+'" cy="'+o.w[i][1]+'" r="8" fill="'+sk+'"/>';
    if(o.g>0)z+='<g opacity="'+o.g+'">'+ln(mid(o.s[i],o.e[i],.2),o.e[i],20,sh)+ln(o.e[i],mid(o.e[i],o.w[i],.75),17,sh)+'<circle cx="'+o.w[i][0]+'" cy="'+o.w[i][1]+'" r="14" fill="#f1f1f2"/></g>';
    z+=ln(o.s[i],mid(o.s[i],o.e[i],.65),24,sh);
  });
  var nk=mid(o.s[0],o.s[1],.5);
  z+=ln(nk,mid(nk,o.h,.6),17,sk);
  z+='<path d="M'+o.s[0]+'L'+o.s[1]+'L'+o.p[1]+'L'+o.p[0]+'Z" fill="'+sh+'" stroke="'+sh+'" stroke-width="24" stroke-linejoin="round"/>';
  var c=mid(nk,mid(o.p[0],o.p[1],.5),.42);
  z+='<text transform="translate('+c+') scale('+flip+' 1)" text-anchor="middle" dominant-baseline="central" style="font:800 34px var(--force-display);fill:#fff">'+num+'</text>';
  z+='<ellipse cx="'+o.h[0]+'" cy="'+o.h[1]+'" rx="17" ry="20" fill="'+sk+'"/><path d="M'+(o.h[0]-17.5)+' '+(o.h[1]-1)+'a17.5 20.5 0 0 1 35 0q-6 -9 -17.5 -9t-17.5 9z" fill="#3a3a3e"/>';
  z+='<circle cx="'+o.b[0]+'" cy="'+o.b[1]+'" r="19" fill="#f1f1f2" stroke="#0b0b0c" stroke-width="2"/>'+[0,72,144,216,288].map(function(d){return '<path transform="translate('+o.b+') rotate('+(d+o.turn)+')" d="M-5.5 -18L5.5 -18L3 -12.5L-3 -12.5Z" fill="#3a3a3e"/>'}).join("");
  if(sel>=0){
    var S={head:[o.h[0]+22,o.h[1]-10],chest:mid(o.s[0],o.e[0],.12),hand:o.w[1],hip:mid(o.p[1],o.k[1],.12),knee:o.k[0],ball:o.b};
    T[id].forEach(function(a,i){var q=S[a[1]],at=' cx="'+q[0]+'" cy="'+q[1]+'"';z+='<g data-t5="'+i+'" class="'+(isOn(i)?"on":set?"off":"")+(pop?" pop":"")+'" style="--i:'+i+'"><circle'+at+' r="22" fill="transparent"/>'+(isOn(i)?'<circle class="ring"'+at+' r="12"/>':'')+'<circle class="dot"'+at+' r="12"/><text class="dn" x="'+q[0]+'" y="'+q[1]+'">'+(i+1)+'</text></g>'});
  }
  return '<svg viewBox="-8 14 188 268" aria-hidden="true">'+z+'</svg>';
}
function figure(id,sel,pop){return draw(pose(id),NUM[id],1,id,sel,pop)}
var last=null,run=0,DUR=750,mo=-1;
function lit(id,m){return M[id].u.map(function(u,i){return u.indexOf(m)>-1?i:-1}).filter(function(i){return i>-1})}
function pos(id){var y=yp(id);if(y)return {moments:y.m,kpis:["With the ball","We lose it","Without the ball","We win it"].map(function(x){return {moment:x}})};return ((window.FFC_POSITIONS||{}).positions||[]).filter(function(p){return p.id===id})[0]}
var still=function(){try{return matchMedia("(prefers-reduced-motion:reduce)").matches}catch(e){return false}};
/* Move from the last position's stance into this one, then pop the five spots in. */
function play(id,from,fromNum){
  var me=++run,to=pose(id),t0=null;
  var box=function(){return document.querySelector('.t5[data-id="'+id+'"] .t5f')};
  var end=function(){if(me!==run)return;run++;var f=box();if(f)f.innerHTML=figure(id,0,true)};
  requestAnimationFrame(function step(now){
    if(me!==run)return;var f=box();if(!f)return;if(t0===null)t0=now;
    var t=Math.min(1,(now-t0)/DUR);if(t>=1)return end();
    f.innerHTML=draw(blend(from,to,t),t<.5?fromNum:NUM[id],Math.abs(Math.cos(Math.PI*t)),id,-1);
    requestAnimationFrame(step)});
  setTimeout(end,DUR+400);
}
function names(id,i){if(yp(id))return [];return (W[id]||[]).filter(function(w){return w[2]===i+1}).map(function(w){return w[0]})}
function clips(id,i){var c=(window.FFC_CLIPS||[]).filter(function(x){return x.pos===id&&+x.ability===i+1&&/^https:\/\//.test(x.url)});
  return '<div class="t5v"><b>Watch our players</b>'+(c.length?c.map(function(x){return '<a class="t5clip" href="'+esc(x.url).replace(/"/g,"&quot;")+'" target="_blank" rel="noopener">▶ '+esc(x.title)+'</a>'}).join(""):'<p>Force FC clips coming soon.</p>')+'</div>'}
function tags(id,i){var p=pos(id);if(!M[id]||!p)return "";
  return '<div class="t5t"><span>Use it when</span>'+M[id].u[i].map(function(m){return '<button type="button" data-t5m="'+m+'">'+esc(p.kpis[m].moment)+'</button>'}).join("")+'</div>'+(M[id].k[i].length?'<p class="t5k">Builds your KPI: <b>'+M[id].k[i].map(function(m){return esc(p.kpis[m].name)}).join("</b> and <b>")+'</b></p>':'')}
function moment(id,m){var y=yp(id);var p=pos(id),k=p.kpis[m],f=(((window.FFC_ABILITIES||{}).pos||{})[id]||{}).film,q=f&&f[m]?f[m][2]:"";
  return '<h3>'+esc(k.moment)+'</h3><b class="t5h">Key behaviors</b><ul>'+p.moments[m].map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>'+
  '<b class="t5h">Your abilities for this moment</b><div class="t5a">'+lit(id,m).map(function(i){return '<button type="button" data-t5="'+i+'"><i>'+(i+1)+'</i>'+esc(T[id][i][0])+'</button>'}).join("")+'</div>'+
  (y?'<div class="t5q"><b class="t5h">Ask yourself</b><p>'+esc(y.ask[m])+'</p></div>':'<div class="t5q"><b class="t5h">Your KPI: '+esc(k.name)+'</b>'+(q?'<p>'+esc(q)+'</p>':'')+'<details><summary>What counts</summary><p><b>Count when:</b> '+esc(k.count)+'</p><p><b>Success:</b> '+esc(k.def_)+'</p>'+(k.not?'<p><b>Not success:</b> '+esc(k.not)+'</p>':'')+'</details><a class="t5more" href="#'+id+'/grow">Track it in My growth →</a></div>');}
function panel(id,i){return mo>=0&&M[id]?moment(id,mo):detail(id,i)}
/* Where the team trains it, from this-week/weeks.js, for this player's age group. */
function trained(id,ab){var W=window.FFC_WEEKS,g=id.split(":")[0],s="competitive";if(!W||!ab)return "";
  if(g==="f")s="foundational";else if(g==="d")s="developmental";else try{var v=localStorage.getItem("ffc-stage");if(v==="performance")s=v}catch(e){}
  var l=W.where(ab,s);return l.length?'<div><b>Where we train it</b><p>'+l.map(esc).join("<br>")+'</p><p><a href="../this-week/" style="color:var(--force-link);display:inline-flex;align-items:center;min-height:44px">This week in training →</a></p></div>':""}
function detail(id,i){var a=T[id][i],n=names(id,i);return '<h3>'+esc(a[0])+'</h3>'+tags(id,i)+'<div class="t5c"><div><b>Look for</b><p>'+esc(a[2])+'</p></div><div><b>Work on</b><p>'+esc(a[3])+'</p></div>'+(n.length?'<div><b>Who does it well</b><p>'+n.map(esc).join(", ")+'</p></div>':'')+(id==="found"||yp(id)?"":clips(id,i))+trained(id,a[4])+'</div>'+(a[4]&&id.indexOf("f:")!==0?'<a class="t5more" href="#ab-'+a[4]+'">See what good looks like →</a>':'')}
function watch(id){var y=yp(id),w=W[base(id)];if(!w)return "";
  var row=function(t,a){return '<h3>'+t+'</h3><div class="t5wr">'+a.map(function(x){return '<div><strong>'+esc(x[0])+'</strong><small>'+esc(x[1])+'</small><p>'+esc(x[3])+'</p>'+(y?'':'<span><i>'+x[2]+'</i>'+esc(T[id][x[2]-1][0])+'</span>')+'</div>'}).join("")+'</div>'};
  return '<div class="t5w"><h2>Players to watch</h2>'+row("Legends",w.slice(0,2))+row("Right now",w.slice(2))+'</div>'}
window.FFC_TOP5={items:function(id){return T[id]||[]},html:function(pid,stage){
  var z=stage==="foundational"?"f":stage==="developmental"?"d":"",Y=YG[z],k=Y?Y.alias[pid]||pid:pid,id=Y?z+":"+k:pid;if(!T[id])return "";
  var note=k==="all"?"The five we want from every U8–U10 player, at every position. Tap one, or pick a moment.":Y?(k!==pid?"At your age this is the "+Y.pos[k].name.toLowerCase()+". ":"")+Y.note:"Tap an ability, or pick a moment to see your key behaviors.";
  if(!M[id]||!pos(id))mo=-1;
  var set=mo>=0?lit(id,mo):null;
  var from=last?pose(last):START,fn=last?NUM[last]:NUM[id],go=last!==id&&!still();last=id;run++;
  if(go)play(id,from,fn);
  var list=Y?Y.order:["gk","cb","fb","six","eight","ten","wing","nine"];
  var row=k==="all"?"":'<nav class="t5p'+(z==="f"?" wd":"")+'" style="grid-template-columns:repeat('+list.length+',minmax(0,1fr))" aria-label="Switch position">'+list.map(function(q){return '<a href="#'+q+'" data-t5p aria-label="'+(Y?Y.pos[q].name:NAME[q])+'"'+(q===k?' aria-current="page"':'')+'>'+(Y?(z==="f"?Y.pos[q].label:Y.pos[q].label.split(" ")[0]):NUM[q])+'</a>'}).join("")+'</nav>';
  return '<section class="t5'+(go?" in":"")+'" data-id="'+id+'"><h2>'+(k==="all"?"Every player\'s top 5":"Your top 5")+'</h2><p class="t5n">'+note+'</p>'+row+'<div class="t5g"><div class="t5f">'+(go?draw(from,fn,1,id,-1):figure(id,0))+'</div><div class="t5l" role="group" aria-label="Top 5 abilities">'+T[id].map(function(a,i){return '<button type="button" data-t5="'+i+'" style="--i:'+i+'" class="'+(set?set.indexOf(i)>-1?"lit":"off":"")+'" aria-pressed="'+(!set&&i===0)+'"><i>'+(i+1)+'</i>'+esc(a[0])+'</button>'}).join("")+'</div></div>'+(M[id]&&pos(id)?'<p class="t5n t5mn">Pick a moment</p><div class="t5m" role="group" aria-label="Moments of the game">'+pos(id).kpis.map(function(k,m){return '<button type="button" data-t5m="'+m+'" aria-pressed="'+(m===mo)+'">'+esc(k.moment)+'</button>'}).join("")+'</div>':'')+'<div class="t5d" aria-live="polite">'+panel(id,0)+'</div>'+watch(id)+'</section>'}};
/* Switching from the row keeps the graphic in place instead of jumping to the top. */
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-t5p]"))window.FFC_KEEP=true;var b=e.target.closest&&e.target.closest("[data-t5],[data-t5m]");if(!b)return;var s=b.closest(".t5"),id=s.getAttribute("data-id"),m=b.getAttribute("data-t5m"),i=0;
  if(m!==null)mo=+m===mo&&b.closest(".t5m")?-1:+m;else{mo=-1;i=+b.getAttribute("data-t5")}
  var far=b.closest(".t5d"),set=mo>=0?lit(id,mo):null;run++;s.classList.remove("in");s.querySelector(".t5f").innerHTML=figure(id,i);s.querySelector(".t5d").innerHTML=panel(id,i);
  s.querySelectorAll(".t5l button").forEach(function(x,k){x.setAttribute("aria-pressed",!set&&k===i);x.className=set?set.indexOf(k)>-1?"lit":"off":""});
  s.querySelectorAll(".t5m button").forEach(function(x,k){x.setAttribute("aria-pressed",k===mo)});
  if(far){var h=s.querySelector(mo>=0?".t5m":".t5l");h.scrollIntoView({block:"center",behavior:still()?"auto":"smooth"});h.querySelectorAll("button")[mo>=0?mo:i].focus({preventScroll:true})}});
})();
