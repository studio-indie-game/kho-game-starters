/* world.js — one living scene for a game (taken out of g03, Tàu chữ).
   A game draws its world on two canvases with the child's tap targets (DOM) between them:
     back canvas (sky, land, things far away) -> layer (.w-layer: cards, characters one can tap) -> Rino -> front canvas (what is near, sparks)
   One clock drives everything: the real frame time cut into equal steps, so motion never stutters and never depends on the frame rate.
   Movement is springs and closed curves; nothing jumps from one place to another. */
(function(){
const L=window.L,E=window.E,RM=E.RM,W={};window.W=W;
/* ---------- maths ---------- */
const clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,k)=>a+(b-a)*k,ss=u=>{u=clamp(u,0,1);return u*u*(3-2*u)},TAU=Math.PI*2;
const hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mixC=(a,b,k)=>{const p=hex(a),q=hex(b);return'#'+p.map((v,i)=>Math.round(mix(v,q[i],k)).toString(16).padStart(2,'0')).join('')};
/* a damped spring {x,v}: k stiffness, c damping (c = 2*sqrt(k) has no overshoot) */
const sp=(x=0)=>({x,v:0}),spring=(o,to,k,c,dt)=>{o.v+=(-k*(o.x-to)-c*o.v)*dt;o.x+=o.v*dt;return o.x};
const EASE={lin:u=>u,in:u=>u*u,out:u=>1-(1-u)*(1-u),io:ss,out3:u=>1-Math.pow(1-u,3),back:u=>{const c=1.9;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)}};
Object.assign(W,{clamp,mix,ss,hash,mixC,sp,spring,EASE,TAU,RM,time:0,SW:0,SH:0,dpr:1,land:true,B:600});
/* ---------- drawing helpers ---------- */
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)},ell=(g,x,y,a,b,r=0)=>{g.beginPath();g.ellipse(x,y,Math.max(0,a),Math.max(0,b==null?a:b),r,0,7)};
const lg=(g,y0,y1,...c)=>{const q=g.createLinearGradient(0,y0,0,y1);c.forEach((v,i)=>q.addColorStop(i/(c.length-1),v));return q};
const rg=(g,x,y,r0,r1,...c)=>{const q=g.createRadialGradient(x,y,r0,x,y,r1);c.forEach((v,i)=>q.addColorStop(i/(c.length-1),v));return q};
const poly=(g,...p)=>{g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath()};
const SPR=new Map();
/* a picture drawn once at screen sharpness and then only copied: key must hold everything its look depends on */
W.sprite=(key,w,h,fn)=>{let c=SPR.get(key);if(!c){c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*W.dpr));c.height=Math.max(1,Math.ceil(h*W.dpr));const x=c.getContext('2d');x.scale(W.dpr,W.dpr);fn(x,w,h);c._w=w;c._h=h;SPR.set(key,c);if(SPR.size>160)SPR.delete(SPR.keys().next().value)}return c};
W.put=(g,c,x,y,s=1,r=0,sy)=>{if(!r&&sy==null){g.drawImage(c,x-c._w*s/2,y-c._h*s/2,c._w*s,c._h*s);return}g.save();g.translate(x,y);g.rotate(r);g.scale(s,sy==null?s:sy);g.drawImage(c,-c._w/2,-c._h/2,c._w,c._h);g.restore()};
/* the same drawing as an element of the layer (a character one can tap) */
W.toEl=(w,h,fn,cls='')=>{const c=document.createElement('canvas'),d=Math.min(2,window.devicePixelRatio||1)*1.2;c.width=w*d;c.height=h*d;c.style.cssText=`width:${w}px;height:${h}px;display:block`;c.className=cls;const x=c.getContext('2d');x.scale(d,d);fn(x,w,h);return c};
Object.assign(W,{rr,ell,lg,rg,poly});
/* ---------- scenery every world can use ---------- */
W.sky=(g,top,low,to,o={})=>{const{SW,SH,B,time}=W;g.fillStyle=lg(g,0,to,top,low);g.fillRect(0,0,SW,to+2);
 if(o.stars){g.fillStyle='#fff';for(let i=0;i<60;i++){g.globalAlpha=o.stars*(.35+.55*(.5+.5*Math.sin(time*(1+hash(i))+i*2)));const r=B*(.0012+.0024*hash(i+3));ell(g,((hash(i)*SW-(o.x||0)*.03)%SW+SW)%SW,hash(i+90)*to*.9,r);g.fill()}g.globalAlpha=1}
 if(o.sun){const[sx,sy,r=.07,c='#fff0a8']=o.sun,q=B*r,s=W.sprite('sun'+r+c,q*8,q*8,x=>{x.fillStyle=rg(x,q*4,q*4,q*.6,q*4,c+'bb',c+'00');x.fillRect(0,0,q*8,q*8);x.fillStyle=c;ell(x,q*4,q*4,q);x.fill()});W.put(g,s,sx*SW,sy*SH)}
 if(o.moon){const[sx,sy,r=.06]=o.moon,q=B*r;W.put(g,W.sprite('moon'+r,q*7,q*7,x=>{const c=q*3.5;x.fillStyle=rg(x,c,c,q*.6,c,'rgba(255,243,200,.5)','rgba(255,243,200,0)');x.fillRect(0,0,c*2,c*2);x.fillStyle='#fff3cf';ell(x,c,c,q);x.fill();x.fillStyle='rgba(214,196,150,.45)';for(const[a,b,z]of[[-.3,-.15,.2],[.25,.3,.14],[.3,-.35,.1]]){ell(x,c+a*q,c+b*q,z*q);x.fill()}}),sx*SW,sy*SH)}};
W.cloud=(g,x,y,w,k=0,a=1)=>{const c=W.sprite('cl'+k,W.B*.4,W.B*.18,(q,u,h)=>{q.fillStyle=lg(q,0,h,'#ffffff','#dcedf9');q.beginPath();for(const[a,b,r,s]of[[[.3,.62,.2,.26],[.48,.45,.17,.38],[.68,.6,.2,.28]],[[.25,.62,.17,.24],[.42,.42,.16,.36],[.6,.48,.15,.32],[.76,.64,.15,.22]]][k%2]){q.moveTo(u*(a+r),h*b);q.ellipse(u*a,h*b,u*r,h*s,0,0,7)}q.fill()});g.globalAlpha=a;g.drawImage(c,x-w/2,y-w*.22,w,w*.45);g.globalAlpha=1};
/* clouds that drift across for ever; top/bot = band of the screen */
W.clouds=(g,n,top,bot,o={})=>{const{SW,SH,B,time}=W,span=SW+B*.6;for(let i=0;i<n;i++){const z=.55+.65*hash(i+40),x=(((hash(i)*span+time*B*(o.v||.012)*z-(o.x||0)*.12*z)%span)+span)%span-B*.3;W.cloud(g,x,SH*mix(top,bot,hash(i+7)),B*.32*z,i,(o.a||.92))}};
W.ridge=(g,to,base,amp,len,c0,c1,seed=0,X=0)=>{const SW=W.SW;g.fillStyle=lg(g,base-amp*1.3,base+amp,c0,c1);g.beginPath();g.moveTo(0,to);for(let x=0;x<=SW+18;x+=18){const u=(x+X)/len+seed;g.lineTo(x,base-amp*(.5+.32*Math.sin(u)+.2*Math.sin(u*2.3+1)+.1*Math.sin(u*4.1)))}g.lineTo(SW,to);g.fill()};
W.tree=(kind,h)=>{const w=h*.86;return W.sprite('tr'+kind+Math.round(h),w,h,x=>{x.fillStyle=lg(x,h*.5,h,'#a06a3c','#7d4d28');rr(x,w*.45,h*.5,w*.1,h*.5,w*.03);x.fill();
 const P=[[[.5,.42,.34,'#4da83f'],[.3,.5,.22,'#5ab84a'],[.7,.5,.22,'#459c3a'],[.46,.3,.25,'#74cf5c']],null,[[.5,.45,.33,'#ff9fb8'],[.3,.5,.2,'#ffb3c8'],[.7,.48,.22,'#f788a6'],[.47,.3,.23,'#ffc6d6']],[[.5,.44,.34,'#f0963a'],[.3,.5,.21,'#f7ad4c'],[.7,.5,.22,'#dd7f2e'],[.46,.3,.24,'#ffc569']]][kind];
 if(P){for(const[a,b,r,c]of P){x.fillStyle=c;ell(x,w*a,h*b,w*r);x.fill()}x.fillStyle='rgba(255,255,255,.2)';ell(x,w*.38,h*.22,w*.1,w*.07);x.fill()}
 else for(let k=0;k<3;k++){const y=h*(.72-k*.22),r=w*(.42-k*.09);x.fillStyle=['#2c8a5c','#36a06a','#4cb87d'][k];x.beginPath();x.moveTo(w*.5,y-h*.34);x.quadraticCurveTo(w*.5+r*.5,y-h*.06,w*.5+r,y);x.quadraticCurveTo(w*.5,y+h*.07,w*.5-r,y);x.quadraticCurveTo(w*.5-r*.5,y-h*.06,w*.5,y-h*.34);x.fill()}})};
/* a tree that sways from its foot */
W.plant=(g,c,x,y,s=1,k=0,amt=.012)=>{g.save();g.translate(x,y);g.rotate(Math.sin(W.time*1.1+k*2.1)*amt+Math.sin(W.time*.47+k)*amt*.6);g.drawImage(c,-c._w*s/2,-c._h*s,c._w*s,c._h*s);g.restore()};
W.bush=(h,a='#4c9c37',b='#5cb045',c='#7ccb60')=>W.sprite('bu'+Math.round(h)+a,h*2.4,h,(q,w)=>{for(const[u,v,r,k]of[[.25,.75,.2,a],[.75,.78,.2,a],[.5,.62,.26,b],[.4,.5,.13,c]]){q.fillStyle=k;ell(q,w*u,h*v,w*r,w*r*.8);q.fill()}});
W.flower=(g,x,y,r,c,i=0)=>{const R=W.B*.0155,s=W.sprite('fl'+c,R*3.6,R*5.2,q=>{q.translate(R*1.8,R*5.1);q.strokeStyle='#3f8f33';q.lineWidth=R*.3;q.beginPath();q.moveTo(0,0);q.lineTo(0,-R*2.9);q.stroke();q.translate(0,-R*3.2);q.fillStyle=c;for(let k=0;k<5;k++){const a=k*1.2566;ell(q,Math.cos(a)*R*.72,Math.sin(a)*R*.72,R*.58);q.fill()}q.fillStyle='#ffb31a';ell(q,0,0,R*.45);q.fill()});W.plant(g,s,x,y,r/R,i,.09)};
W.tuft=(g,x,y,h,i=0,c='#4f9f36')=>{const s=W.sprite('tf'+c,W.B*.05,W.B*.04,(q,w,k)=>{q.strokeStyle=c;q.lineCap='round';q.lineWidth=w*.09;for(const[a,b,t]of[[.3,.08,.35],[.45,.35,0],[.58,.7,.1],[.7,.95,.45]]){q.beginPath();q.moveTo(w*a,k);q.quadraticCurveTo(w*a,k*.5,w*b,k*t+2);q.stroke()}});W.plant(g,s,x,y,h/s._h,i,.07)};
W.house=(k,w,night)=>{const h=w*1.05;return W.sprite('ho'+k+Math.round(w)+(night?1:0),w,h,x=>{const c=[['#fff1d6','#ec5f4b'],['#ffe1e6','#5b8fe0'],['#e2f4e4','#f0983a'],['#fdeecb','#8a63d2']][k];x.fillStyle=lg(x,h*.4,h,c[0],mixC(c[0],'#c9a27a',.25));rr(x,w*.14,h*.42,w*.72,h*.58,w*.03);x.fill();x.fillStyle=lg(x,h*.1,h*.46,c[1],mixC(c[1],'#5a2030',.3));x.beginPath();x.moveTo(w*.5,h*.08);x.lineTo(w*.97,h*.46);x.quadraticCurveTo(w*.5,h*.5,w*.03,h*.46);x.fill();x.fillStyle='#8a5a3b';rr(x,w*.42,h*.68,w*.17,h*.32,[w*.08,w*.08,0,0]);x.fill();x.fillStyle=night?'#ffe27a':'#9adcf5';for(const a of[.21,.65]){rr(x,w*a,h*.57,w*.15,h*.15,w*.02);x.fill()}})};
/* the other racers and friends: head and shoulders, k 0 penguin, 1 parrot, 2 robot, 3 panda */
W.critter=(k,h)=>W.sprite('cr'+k+Math.round(h),h,h,g=>{const x=h/2,c=[['#33406e','#fff','#ffa22e'],['#33b36b','#ffe45c','#ff7a3d'],['#9fb0d4','#dce6fa','#ffcf3f'],['#fff','#fff','#2b2b3f']][k];g.fillStyle=c[0];
 if(k===3){g.fillStyle='#2b2b3f';for(const s of[-1,1]){ell(g,x+s*h*.27,h*.2,h*.12);g.fill()}ell(g,x,h*.95,h*.34,h*.3);g.fill();g.fillStyle='#fff'}
 else if(k===2){g.strokeStyle='#7686b4';g.lineWidth=h*.03;g.beginPath();g.moveTo(x,h*.2);g.lineTo(x,h*.06);g.stroke();g.fillStyle='#ff6b5a';ell(g,x,h*.06,h*.045);g.fill();g.fillStyle='#8695c0';rr(g,x-h*.25,h*.68,h*.5,h*.4,h*.08);g.fill();g.fillStyle=lg(g,h*.15,h*.75,'#c9d6f2','#93a4cd')}
 else{ell(g,x,h*.98,h*.34,h*.36);g.fill()}
 if(k===2){rr(g,x-h*.35,h*.17,h*.7,h*.54,h*.16);g.fill();g.fillStyle='#22305e';rr(g,x-h*.27,h*.27,h*.54,h*.3,h*.1);g.fill();for(const s of[-1,1]){g.fillStyle='#7ff0ff';ell(g,x+s*h*.12,h*.4,h*.05,h*.065);g.fill()}g.strokeStyle='#7ff0ff';g.lineWidth=h*.02;g.beginPath();g.arc(x,h*.45,h*.06,.4,2.74);g.stroke();return}
 ell(g,x,h*.46,h*.35,h*.34);g.fill();if(k===1){g.fillStyle='#ff6b5a';for(const[a,b]of[[-.07,.1],[0,.06],[.07,.1]]){ell(g,x+a*h,h*b,h*.045,h*.09);g.fill()}}
 if(k<2){g.fillStyle=k?'#d8ffd9':'#fff';for(const s of[-1,1]){ell(g,x+s*h*.13,h*.47,h*.17,h*.2);g.fill()}}else{g.fillStyle='#2b2b3f';for(const s of[-1,1]){ell(g,x+s*h*.15,h*.44,h*.1,h*.12,s*.4);g.fill()}}
 for(const s of[-1,1]){g.fillStyle=k===3?'#fff':'#23284f';ell(g,x+s*h*.14,h*.43,h*.045,h*.055);g.fill();g.fillStyle=k===3?'#23284f':'#fff';ell(g,x+s*h*.14+h*.012,h*.415,h*.018);g.fill()}
 g.fillStyle=c[2];if(k===3){ell(g,x,h*.56,h*.05,h*.035);g.fill()}else{poly(g,x-h*.09,h*.51,x+h*.09,h*.51,x,h*(k?.68:.62));g.fill()}g.fillStyle='rgba(255,140,150,.5)';for(const s of[-1,1]){ell(g,x+s*h*.24,h*.56,h*.05,h*.03);g.fill()}});
/* ---------- particles (drawn on the front canvas) ---------- */
const parts=[];W.parts=parts;
W.part=o=>{if(RM&&!o.keep)return;if(parts.length>220)parts.shift();parts.push(Object.assign({t:0,l:1,vx:0,vy:0,g:0,d:0,r:8,r1:null,c:'#fff',a:1,rt:0,vr:0,k:0},o))};
const hex6=c=>/^#[0-9a-f]{3}$/i.test(c)?'#'+[...c.slice(1)].map(x=>x+x).join(''):c;const soft=(c0,c=hex6(c0))=>W.sprite('sf'+c,64,64,x=>{x.fillStyle=rg(x,32,32,4,32,c,c+'00');x.fillRect(0,0,64,64)});
W.dust=(x,y,s,c='#e8d3ac',n=10)=>{for(let i=0;i<n;i++){const a=-Math.PI*(.08+.84*Math.random());W.part({x,y,vx:Math.cos(a)*s*(2+3*Math.random()),vy:Math.sin(a)*s*(1.2+2*Math.random()),d:2.6,l:.45+.35*Math.random(),r:s*.18,r1:s*.5,c,a:.8,k:2})}};
W.chips=(x,y,s,cs=['#ffd84d','#ff7f9e','#5cc84a','#4aa3f0','#c49bff'],n=14)=>{for(let i=0;i<n;i++){const a=TAU*Math.random();W.part({x,y,vx:Math.cos(a)*s*(2+5*Math.random()),vy:Math.sin(a)*s*(2+4*Math.random())-s*3,g:s*14,d:.8,l:.6+.5*Math.random(),r:s*(.07+.06*Math.random()),c:cs[i%cs.length],k:1,vr:12*(Math.random()-.5)})}};
W.splash=(x,y,s,c='#dff6ff',n=14)=>{for(let i=0;i<n;i++){const a=-Math.PI*(.15+.7*Math.random());W.part({x:x+s*(Math.random()-.5),y,vx:Math.cos(a)*s*(1.5+2.5*Math.random()),vy:Math.sin(a)*s*(3+4*Math.random()),g:s*15,l:.5+.35*Math.random(),r:s*(.05+.08*Math.random()),c})}};
W.stars=(x,y,s,n=6)=>{for(let i=0;i<n;i++){const a=TAU*(i/n)+Math.random()*.4;W.part({x,y,vx:Math.cos(a)*s*4,vy:Math.sin(a)*s*4-s*1.5,g:s*5,d:1.8,l:.75+.25*Math.random(),r:s*.24,r1:s*.05,c:i%2?'#fff3a0':'#ffd23f',k:3,vr:7*(Math.random()-.5)})}};
W.confetti=(n=60)=>{const{SW,SH,B}=W;for(let i=0;i<n;i++)W.part({x:SW*Math.random(),y:-B*.05-B*.3*Math.random(),vx:(Math.random()-.5)*B*.15,vy:B*(.12+.2*Math.random()),g:B*.1,d:.3,l:2.6+Math.random(),r:B*.011,c:['#ffd84d','#ff7f9e','#5cc84a','#4aa3f0','#c49bff','#ff8a3d'][i%6],k:1,vr:9*(Math.random()-.5)})};
const star5=(g,r)=>{g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath()};W.star5=star5;
function stepParts(dt){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.t+=dt;if(p.t>p.l){parts.splice(i,1);continue}const k=Math.exp(-p.d*dt);p.vx*=k;p.vy=p.vy*k+p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rt+=p.vr*dt}}
function drawParts(g){for(const p of parts){const u=p.t/p.l,r=p.r1==null?p.r:mix(p.r,p.r1,EASE.out(u));g.globalAlpha=p.a*(u<.65?1:1-(u-.65)/.35);if(p.k===2){const c=soft(p.c);g.drawImage(c,p.x-r,p.y-r,r*2,r*2);continue}g.fillStyle=p.c;if(!p.k){ell(g,p.x,p.y,r);g.fill();continue}g.save();g.translate(p.x,p.y);g.rotate(p.rt);if(p.k===1){g.scale(1,Math.abs(Math.cos(p.t*7+p.vr))*.8+.2);g.fillRect(-r,-r*.65,r*2,r*1.3)}else{star5(g,r);g.fill()}g.restore()}g.globalAlpha=1}
/* ---------- clock: tweens and waits run on the world's time, so a hidden tab or a slow frame never breaks a scene ---------- */
const tws=[];
W.tween=(d,fn,ease='io')=>new Promise(res=>{const e=typeof ease==='function'?ease:EASE[ease];tws.push({t:0,d:Math.max(.001,RM?Math.min(d,.12):d),fn,e,res});fn(e(0),0)});
W.after=s=>new Promise(res=>tws.push({t:0,d:s,fn:()=>{},e:EASE.lin,res}));
W.until=f=>new Promise(res=>tws.push({t:0,d:1e9,fn:()=>{},e:EASE.lin,res,f}));
function stepTw(dt){for(let i=0;i<tws.length;i++){const w=tws[i];w.t+=dt;const u=Math.min(1,w.t/w.d);w.fn(w.e(u),u);if(u>=1||w.f&&w.f()){tws.splice(i--,1);w.res()}}}
/* ---------- the layer: things that can be tapped ---------- */
let root,cb,cf,gb,gf,layer,G;
W.items=new Set();
W.item=(cls,html='',parent)=>{const e=document.createElement('div');e.className='wi '+cls;e.innerHTML=html;(parent||layer).appendChild(e);W.items.add(e);e._id=W._n=(W._n||0)+1;return e};
/* put the centre of e at x,y (screen px); o: r turn, s scale, sx, sy, a opacity */
W.place=(e,x,y,o={})=>{e._x=x;e._y=y;const s=o.s==null?1:o.s;e.style.transform=`translate(${x.toFixed(2)}px,${y.toFixed(2)}px) translate(-50%,-50%) rotate(${(o.r||0).toFixed(4)}rad) scale(${(s*(o.sx==null?1:o.sx)).toFixed(4)},${(s*(o.sy==null?1:o.sy)).toFixed(4)})`;if(o.a!=null)e.style.opacity=o.a};
W.drop=e=>{W.items.delete(e);e.remove()};
/* the face of a word: its picture, or an ear when it has none (a word tile would give the answer away) */
W.EAR='<svg class="art ear" viewBox="0 0 100 100"><rect x="8" y="12" width="84" height="76" rx="20" fill="#21bcc0"/><path d="M28 42h14l18-14v44L42 58H28z" fill="#fff"/><path d="M68 40q8 10 0 20M76 33q14 17 0 34" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>';
W.card=(o,cls='')=>`<div class="w-card ${cls} ${o.txt||!o.drawn&&o.word?'tx':''}">${o.txt||!o.drawn?`<b style="--n:${Math.max(...o.word.split(' ').map(x=>x.length),Math.ceil(o.word.length/2.2))}">${o.word}</b>`:L.art(o)}</div>`;
/* questions of a game: a word that was missed is asked once more two rounds later */
W.asker=Q=>{const ag=[];const f=(i,o={})=>{const t=ag.length&&i%2?ag.shift():null;return Q.round(i,t?Object.assign({t},o):o)};f.miss=t=>{if(!t.txt&&!ag.includes(t))ag.push(t)};f.tell=q=>{f.miss(q.t);L.say(q.t.word,'think',{show:'Đáp án đúng: '+q.t.word,voice:q.gap?q.gap.full:q.said||q.base.word})};return f};
/* the sentence bar: one gap for every word, filled as the child builds or completes the sentence */
W.sbar=()=>{const e=document.createElement('div');e.className='sbar';layer.appendChild(e);return{e,set(tok,done,hot){e.innerHTML=tok.map((t,i)=>{const on=done===true||(Array.isArray(done)?done.includes(i):i<done);return`<i class="${on?'on':''} ${i===hot?'hot':''}">${on?t:'<u style="width:'+Math.max(1.6,t.length*.55)+'em"></u>'}</i>`}).join('')},show(on){e.classList.toggle('off',!on)},cheer(){e.querySelectorAll('i').forEach((x,i)=>x.animate&&x.animate([{transform:'none'},{transform:'translateY(-35%) scale(1.12)'},{transform:'none'}],{duration:420,delay:i*70,easing:'ease-out'}))}}};
/* ---------- shake of the whole view ---------- */
const shk={x:sp(),y:sp()};W.kick=(a=1,dir)=>{if(RM)return;const m=W.B*.35*a;shk.x.v+=m*(dir!=null?Math.cos(dir):Math.random()-.5);shk.y.v+=m*(dir!=null?Math.sin(dir):.8)};
/* ---------- Rino: the real rig on its own canvas; a still picture until it has loaded ---------- */
const R=W.rino={x:0,y:0,h:200,r:0,sx:1,sy:1,on:true,flip:1,rig:null,life:null,hop:9,z:null,gait:null,air:0};
R.fire=n=>{if(R.life)R.life.react(n==='praise'?'good':n==='wave'?'wave':'bad');else if(R.rig)R.rig.fire(n)};
/* his eyes follow the child's finger (and the mouse), never the answer */
for(const k of['pointerdown','pointermove'])addEventListener(k,e=>{if(R.life)R.life.look(e.clientX,e.clientY,k==='pointerdown'?1.4:.8)},{passive:true,capture:true});
R.jump=()=>{R.hop=0};
function rinoLoad(){const im=new Image();im.src=L.pic('idle');im.className='w-rino';root.insertBefore(im,cf);R.el=im;R.ar=474/600;if(/[?&]norig/.test(location.search))return;
 (async()=>{try{const url=await L.rig();const c=document.createElement('canvas');const z=Math.min(1,Math.max(.25,R.h*W.dpr/1076));[c.width,c.height]=RINO_CANVAS.size(z);const p=await window.RINO.load(url,{canvas:c,resolution:1,autoDensity:false,autoplay:false,width:c.width,height:c.height});p.app.ticker.stop();if(p.app.renderer.name!=='webgl')throw new Error('no WebGL: the still picture stays');RINO_CANVAS.fit(p,z);p.step(.016);p.app.render();c.className='w-rino';R.el.replaceWith(c);R.el=c;R.ar=RINO_CANVAS.w;R.hr=RINO_CANVAS.h;R.rig=p;R._w=0;R.life=window.RINO_LIFE(p,{calm:RM});R.life.react('wave')}catch(e){console.warn('rino rig',e)}})()}
function rinoDraw(dt){const e=R.el;if(!e)return;const vis=R.on&&R.x>-R.h&&R.x<W.SW+R.h&&R.y>-R.h&&R.y<W.SH+R.h*1.6;if(R._vis!==vis){R._vis=vis;e.style.visibility=vis?'':'hidden'}if(!vis)return;
 if(R.rig&&(frames&1||!Q.slow)){const d=dt+(R._dt||0);R.life.frame(d,R);R.rig.step(d);R.rig.app.render();R._dt=0}else R._dt=(R._dt||0)+dt;
 const h=R.h,w=h*R.ar;if(R._w!==w){R._w=w;e.style.width=w+'px';e.style.height=h*(R.hr||1)+'px'}if(R.z!=null&&R._z!==R.z){R._z=R.z;e.style.zIndex=R.z}
 R.hop+=dt;const u=R.hop>.08&&R.hop<.55?Math.sin(Math.PI*(R.hop-.08)/.47):0,q=R.hop<.08?1-.05*Math.sin(Math.PI*R.hop/.08):R.hop<.55?1+.05*u:R.hop<.75?1-.05*Math.sin(Math.PI*(R.hop-.55)/.2):1;
 e.style.transform=`translate(${(R.x-w/2).toFixed(2)}px,${(R.y-h*(R.hr||1)-u*h*.13).toFixed(2)}px) rotate(${R.r.toFixed(4)}rad) scale(${(R.flip*R.sx*(2-q)).toFixed(4)},${(R.sy*q).toFixed(4)})`}
/* the frame's calls to the host lion act on this Rino */
const oLion=L.lion,oHop=L.hop;L.lion=(e,ms)=>{oLion(e,ms);if(e==='idle')return;if(R.life)R.life.react(e==='think'?'bad':e==='wave'?'wave':'good');else R.fire(e==='think'?'encourage':e==='wave'?'wave':'praise')};L.hop=()=>{oHop();R.jump()};
/* speech bubble stands at x,y (its lower left corner), or hangs to the left with side:'r' */
W.bubble=(x,y,side)=>{const s=document.body.style;s.setProperty('--bx',Math.round(x)+'px');s.setProperty('--by',Math.round(y)+'px');document.body.classList.toggle('w-br',side==='r');document.body.classList.toggle('w-bt',side==='t')};
/* bubble in the free middle of the top bar (under the bar on a phone held upright) */
W.bubbleTop=()=>W.bubble(W.land?W.SW*.44:W.SW/2,W.land?6:W.TOP+6,'t');
/* ---------- frame ---------- */
const Q={k:1,sum:0,n:0};let last=0,frames=0;
function dims(){W.SW=innerWidth;W.SH=innerHeight;W.land=W.SW>W.SH*1.05;W.dpr=Math.min(Math.min(W.SW,W.SH)>700?1.5:2,devicePixelRatio||1)*Q.k;W.B=W.land?W.SH:Math.min(W.SH*.74,W.SW*1.35);W.TOP=W.SH*.02+Math.max(54,Math.min(80,L.vmin()*10));for(const c of[cb,cf]){c.width=Math.round(W.SW*W.dpr);c.height=Math.round(W.SH*W.dpr)}SPR.clear();G.size&&G.size()}
/* a slow machine: Rino moves on every other frame. Two slow stretches in a row to say so (the first one, while things load, does not count); one way back */
let win=0,bad=0,good=0,back=0;function rate(a){if(!win++)return;bad=a>19?bad+1:0;good=a<17.5?good+1:0;if(!Q.slow&&bad>1){Q.slow=1;good=0}else if(Q.slow&&good>2&&!back){Q.slow=0;back=1}}
W.Q=Q;function quality(ms){if(ms>120)return;Q.sum+=ms;if(++Q.n<90)return;const a=Q.sum/Q.n;Q.sum=Q.n=0;rate(a);if(a>24&&Q.k>.55){Q.k=Math.max(.55,Q.k*.8);dims()}}
function frame(now){requestAnimationFrame(frame);if(document.hidden){last=now;return}const ms=now-last;last=now;if(ms<=0)return;const dt=Math.min(ms/1000,.05);quality(ms);frames++;
 const n=Math.max(1,Math.ceil(dt*120-1e-6)),d=dt/n;for(let i=0;i<n;i++){W.time+=d;stepTw(d);spring(shk.x,0,420,20,d);spring(shk.y,0,420,20,d);G.step&&G.step(d);stepParts(d)}
 G.lay&&G.lay(dt);root.style.transform=Math.abs(shk.x.x)+Math.abs(shk.y.x)>.05?`translate(${shk.x.x.toFixed(2)}px,${shk.y.x.toFixed(2)}px)`:'';
 if(window.__nodraw)return void rinoDraw(dt);
 gb.setTransform(W.dpr,0,0,W.dpr,0,0);gb.globalAlpha=1;G.back&&G.back(gb);
 /* the front canvas covers the whole screen: wiped only after a frame that drew on it, and out of the page while it stays empty */
 gf.setTransform(W.dpr,0,0,W.dpr,0,0);if(inked){gf.clearRect(0,0,W.SW,W.SH);inked=false}gf.globalAlpha=1;G.front&&G.front(gf);gf.globalAlpha=1;drawParts(gf);
 empty=inked?0:empty+1;const off=empty>20;if(off!==cfOff){cfOff=off;cf.style.display=off?'none':''}rinoDraw(dt)}
let inked=true,empty=0,cfOff=false;
const inkWatch=g=>{for(const k of['fill','stroke','fillRect','strokeRect','fillText','strokeText','drawImage','putImageData']){const f=g[k];g[k]=function(){inked=true;return f.apply(g,arguments)}}return g};
W.open=game=>{G=game;document.body.classList.add('w');root=document.createElement('div');root.className='w-root';cb=document.createElement('canvas');cf=document.createElement('canvas');cb.className='w-b';cf.className='w-f';layer=W.layer=document.createElement('div');layer.className='w-layer';root.append(cb,layer,cf);L.stage.appendChild(root);
 const sc=document.querySelector('.scene');if(sc)sc.remove();gb=cb.getContext('2d',{alpha:false});gf=inkWatch(cf.getContext('2d'));dims();rinoLoad();addEventListener('resize',()=>{if(innerWidth&&innerHeight)dims()});last=performance.now();requestAnimationFrame(frame);
 window.__front=()=>empty;window.__w=()=>({t:W.time,r:[R.x,R.y],i:[...W.items].filter(e=>e._x!=null&&e.isConnected&&e.style.opacity!=='0').map(e=>[e._id,e._x,e._y])})};
})();
