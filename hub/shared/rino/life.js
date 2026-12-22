/* life.js — what makes Rino look alive in a game: offsets on top of the playing animation (rino.js), summed and written once per frame.
     const life=RINO_LIFE(player); life.frame(dt,{x,y,h,flip,hop,gait,air}) before player.step(dt); life.react('good'|'bad'|'wave'); life.look(x,y,seconds)
   x,y,h: where he stands on the screen (feet) and how tall; hop: seconds since a jump began; gait: phase of his steps (null when he does not walk); air: 0..1 in a leap.
   Layers: the body lags behind its own travel (head, arms, mane, ears each later than the last); knees bend and feet lift; the mouth follows the voice;
   the eyes follow the child's finger (never the answer) and blink; small idle acts; happy and sorry acts, never the same twice in a row. */
(function(){
const clamp=(v,a,b)=>v<a?a:v>b?b:v,sin=Math.sin,PI=Math.PI,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const S=(k,c)=>{const o={x:0,v:0,go(to,dt){for(let h=dt;h>1e-5;h-=1/120){const s=Math.min(h,1/120);o.v+=(-k*(o.x-to)-c*o.v)*s;o.x+=o.v*s}return o.x}};return o};
const EYE={open:['...##...','..####..','..####..','..####..','..####..','..####..','...##...'],happy:['........','........','..####..','.#....#.','#......#','........','........'],wide:['..####..','.#....#.','.#....#.','.#....#.','.#....#.','.#....#.','..####..'],soft:['........','........','..####..','.######.','.######.','..####..','........'],squint:['........','.##.....','...##...','.....##.','...##...','.##.....','........']};
const lit={};function cells(shape,dx,dy){const k=shape+dx+','+dy;if(lit[k])return lit[k];const o=new Set();EYE[shape].forEach((row,r)=>{for(let c=0;c<8;c++){const R=r+1+dy,C=c+dx;if(R<0||R>8||C<0||C>7)continue;if(row[c]==='#')o.add('led a'+R+C);if(row[7-c]==='#')o.add('led b'+R+C)}});return lit[k]=o}
const UP=['Head','Body','arm_a 0','arm_b 0','arm_up 0','sleeve_b','sleeve_up','shoulder_b'],HIP=-121,IDLE=['look','look','tilt','tap','dance','stretch','ears','hop','wave'],GOOD=['praise','pump','dance','praise2','pump'],LEN={look:1.5,tilt:1.6,tap:1.5,dance:2,stretch:1.7,ears:.8,hop:.7,wave:2.5,pump:1.5,praise:1.6,praise2:1.6,sorry:1.5};
/* the same pose the player computes, about five times cheaper: skins in flat arrays, nothing done for what cannot be seen */
function quick(p){
 const g=p.rig,O=g.order.map(o=>({o,p:o.parent?g.obj[o.parent]:null})),mul=(m,n)=>[m[0]*n[0]+m[2]*n[1],m[1]*n[0]+m[3]*n[1],m[0]*n[2]+m[2]*n[3],m[1]*n[2]+m[3]*n[3],m[0]*n[4]+m[2]*n[5]+m[4],m[1]*n[4]+m[3]*n[5]+m[5]];
 const M=g.doc.meshes.map(m=>{const b=Object.keys(m.bind),n=m.vertices.length,at=[],id=[],w=[],x=[],y=[];m.vertices.forEach((v,k)=>{at.push(id.length);x.push(v[0]);y.push(v[1]);for(const[bn,q]of m.weights[k]){id.push(b.indexOf(bn));w.push(q)}});at.push(id.length);m.out=m.out||new Float32Array(n*2);
  return{m,b,n,at:Uint32Array.from(at),id:Uint8Array.from(id),w:Float32Array.from(w),x:Float32Array.from(x),y:Float32Array.from(y),img:g.obj[m.image],sk:new Float32Array(b.length*6)}});
 g.update=function(){
  const off=this.offsets||{},H=(this.holds||[]).filter(h=>h.value!==null),kept=H.map(h=>this.obj[h.id][h.prop]);for(const h of H)this.obj[h.id][h.prop]=h.value;
  for(const e of O){const o=e.o,d=off[o.id],r=o.rotation+(d&&d.rotation||0),a=o.scaleX+(d&&d.scaleX||0),b=o.scaleY+(d&&d.scaleY||0),c=r?Math.cos(r):1,q=r?Math.sin(r):0,l=[c*a,q*a,-q*b,c*b,o.x+(d&&d.x||0),o.y+(d&&d.y||0)];o.world=e.p?mul(e.p.world,l):l;o.renderOpacity=(e.p?e.p.renderOpacity:1)*o.opacity}
  H.forEach((h,k)=>this.obj[h.id][h.prop]=kept[k]);
  for(const s of M){if(s.img.renderOpacity<=.001)continue;const K=s.sk,out=s.m.out,{at,id,w,x,y}=s;s.b.forEach((b,i)=>K.set(mul(this.obj[b].world,s.m.bindInv[b]),i*6));
   for(let k=0;k<s.n;k++){let X=0,Y=0;for(let j=at[k];j<at[k+1];j++){const i=id[j]*6,q=w[j];X+=q*(K[i]*x[k]+K[i+2]*y[k]+K[i+4]);Y+=q*(K[i+1]*x[k]+K[i+3]*y[k]+K[i+5])}out[2*k]=X;out[2*k+1]=Y}}};
 const V=p.views.map(v=>{const o=v.id?g.obj[v.id]:null;return{v,o,led:o&&/^led [ab]\d\d$/.test(o.name)?o:null,up:o?g.obj[o.parent]:null,a:-1}}),Mx=p.root.localTransform.constructor,T=new Mx();
 p.draw=function(){for(const e of V){const v=e.v;if(v.clipGroup){const w=g.obj[v.clipGroup.source].world;v.clipGroup.mask.setFromMatrix(T.set(w[0],w[1],w[2],w[3],w[4],w[5]));continue}
  const a=e.led&&this.ledOn?(this.ledOn.has(e.o.name)?e.up.renderOpacity:0):e.o.renderOpacity;if(a!==e.a){e.a=a;v.view.alpha=a;v.view.visible=a>.001}if(a<=.001)continue;
  if(v.mesh){const b=v.view.geometry.getAttribute('aPosition').buffer;b.data.set(v.mesh.out);b.update();continue}const w=e.o.world;v.view.setFromMatrix(T.set(w[0],w[1],w[2],w[3],w[4],w[5]))}}}
/* the canvas has room around him for a lean, a leap or a raised paw: PAD of his height at the sides and on top */
const PADX=130,PADT=90;window.RINO_CANVAS={w:(851+2*PADX)/1076,h:(1076+PADT)/1076,size(z){return[Math.round((851+2*PADX)*z),Math.round((1076+PADT)*z)]},fit(p,z){p.root.scale.set(z);p.root.position.set(PADX*z,PADT*z);p.fit=()=>{}}};
window.RINO_LIFE=function(p,opt){
 quick(p);const calm=!!(opt&&opt.calm),by={};p.rig.doc.objects.forEach(o=>{if(!by[o.name])by[o.name]=o});
 p.muteLayer('Blink');p.hold('Rino','y',by.Rino.y);/* the game moves him; the file's own hop would add to it */
 const sx=S(150,13),sy=S(190,15),dip=S(260,15),turn=S(90,13),hr=S(80,9),mane=S(60,6),aA=S(75,7),aB=S(68,6.5),eA=S(55,5.5),eB=S(50,5),ear=S(170,11),sway=S(45,9),nod=S(130,13),fa=S(300,24),fb=S(300,24),walk=S(90,16);
 let t=0,X=null,Y=0,cx=0,cy=0,act=null,at=0,quiet=0,nextIdle=rnd(1.5,3),last='',eyes='open',eyesFor=0,gz=null,gzFor=0,blinkIn=rnd(1,3),bl=-1,mouth=0,shown=0,upA=0,wasHop=9,wasAir=0,beat=0,lastLevel=0,side=1,trig=0,mix={},used=new Set();
 const add=(n,o)=>{const m=mix[n]||(mix[n]={});for(const k in o)m[k]=(m[k]||0)+o[k];used.add(n)};
 const begin=n=>{act=n;at=0;last=n;side=Math.random()<.5?-1:1;if(n==='wave'){p.fire('wave');trig=2.5}if(n==='praise'||n==='praise2'){p.fire('praise');trig=1.6}};
 const feel=(s,sec)=>{eyes=s;eyesFor=sec};
 const life={
  react(k){quiet=0;nextIdle=rnd(2.5,4.5);if(k==='bad'){begin('sorry');feel('squint',.45)}else if(k==='wave')begin('wave');else{begin(pick(GOOD.filter(n=>n!==last)));feel('happy',1.5)}},
  look(x,y,sec){gz=[x,y];gzFor=sec||1.2},get act(){return act},start(n){if(LEN[n])begin(n)},
  frame(dt,s){
   t+=dt;mix={};const h=s.h||200,fl=s.flip||1;
   /* ---- his own travel ---- */
   if(X===null||Math.abs(s.x-X)>h*.9||Math.abs(s.y-Y)>h*.9){sx.x=sx.v=sy.x=sy.v=0}else{sx.x-=(s.x-X)/h;sy.x-=(s.y-Y)/h}
   X=s.x;Y=s.y;const lx=clamp(sx.go(0,dt),-.3,.3)*fl,ly=clamp(sy.go(0,dt),-.3,.3);
   /* ---- jumps: knees bend, legs hang in the air, knees take the landing ---- */
   const hop=s.hop==null?9:s.hop,inHop=hop>.08&&hop<.53?1:0,air=Math.max(s.air||0,inHop);
   if(hop<wasHop&&hop<.05)dip.v+=5;if((wasAir>.5&&air<.5)||(hop>=.55&&wasHop<.55))dip.v+=9;wasHop=hop;wasAir=air;
   const D=clamp(dip.go(air>.5?-.12:0,dt),-.35,1);
   /* ---- the voice: a mouth that opens with the sound, a nod and a hand on each beat ---- */
   const PV=window.PetVoice,lv=PV&&PV.level?PV.level():0;mouth+=(lv-mouth)*Math.min(1,dt*(lv>mouth?38:20));const talk=PV&&PV.talking&&PV.talking();
   shown=talk&&mouth>(shown?.05:.1)?1:0;p.set('mouth',shown*100);p.hold('Mouth open','scaleY',shown?clamp(.12+mouth*.62,.1,.72):null);
   beat-=dt;if(talk&&lv>.42&&lastLevel<=.42&&beat<=0){beat=.24;nod.v+=46;side=-side;(side>0?aA:aB).v+=3.4;ear.v+=1.2}lastLevel=lv;
   /* ---- the child's finger ---- */
   gzFor-=dt;let gx=0,gy=0;if(gz&&gzFor>0){gx=clamp((gz[0]-s.x)/(h*1.6),-1,1)*fl;gy=clamp((gz[1]-(s.y-h*.6))/(h*1.6),-1,1)}
   /* ---- acts ---- */
   if(act&&at>(LEN[act]||1))act=null;at+=dt;trig-=dt;quiet+=dt;const busy=talk||air||s.gait!=null||Math.abs(lx)>.03;
   if(!act&&!calm){if(busy)nextIdle=Math.max(nextIdle,.8);else if((nextIdle-=dt)<=0){begin(pick(IDLE.filter(n=>n!==last&&!(n==='wave'&&quiet<9))));nextIdle=rnd(1.8,3.6)}}
   const T=act?at/(LEN[act]||1):0,env=act?Math.min(1,at/.22,(LEN[act]-at)/.3):0;
   let tu=gx,hd=0,hy=0,bx=0,by_=0,br=0,pa=0,pb=0,qa=0,qb=0,la=0,lb=0,ra=0,rb=0,ed=0,up=0,wag=0;
   if(!calm){bx+=9*sin(t*.95)+4*sin(t*1.7);br+=.016*sin(t*.95+.6);pa+=.05*sin(t*1.3);pb+=.05*sin(t*1.1+2);hd+=.022*sin(t*1.05+1);by_+=3.5*sin(t*2.3)}
   if(talk){pa+=.13;pb+=.13;qa+=.1;qb+=.1;hd+=.05*sin(t*2.3);by_-=3}
   if(act==='look'){tu+=env*side;hd+=.08*side*env;bx+=12*side*env}
   else if(act==='tilt'){hd+=.2*side*env;ed=.25*env;tu+=.3*side*env}
   else if(act==='tap'){const k=Math.max(0,sin(at*PI*2/.42))*env;side>0?(rb=-.5*k,lb=26*k):(ra=.5*k,la=26*k);hd+=.07*side*env;by_+=7*k;bx-=12*side*env}
   else if(act==='dance'){const w=sin(at*PI*2/.62);bx+=34*w*env;br+=.085*w*env;hd-=.13*w*env;pa+=(.22+.26*w)*env;pb+=(.22-.26*w)*env;qa+=.2*env;qb+=.2*env;by_+=16*Math.abs(w)*env;la=Math.max(0,w)*42*env;lb=Math.max(0,-w)*42*env;ra=.35*Math.max(0,w)*env;rb=-.35*Math.max(0,-w)*env;feel('happy',.1)}
   else if(act==='stretch'){const k=sin(PI*T);by_-=17*k;pa+=.42*k;pb+=.42*k;qa+=.35*k;qb+=.35*k;hy-=12*k;hd+=.04*side*k;if(T>.25&&T<.75)feel('soft',.1)}
   else if(act==='ears'){if(at<dt*1.5)ear.v+=7;hd+=.03*side*env}
   else if(act==='hop'){if(at<dt*1.5)dip.v+=6;const k=Math.max(0,sin(PI*clamp((at-.14)/.34,0,1)));by_-=46*k;la=lb=50*k;ra=.12*k;rb=-.12*k;pa+=.35*k;pb+=.35*k}
   else if(act==='pump'){up=1;const w=sin(at*PI*2/.36);wag=.12+(.3*w)*env;by_+=20*w*env;hd+=(-.08+.05*w)*env;pa+=.35*env;qa+=.25*env;bx+=-14*env;br+=-.03*env}
   else if(act==='praise'||act==='praise2'){const w=sin(at*PI*2/.5);bx+=18*w*env;br+=.045*w*env;pa+=.2*env;pb+=.2*env;la=Math.max(0,w)*34*env;lb=Math.max(0,-w)*34*env}
   else if(act==='sorry'){const k=env,no=at<.85?sin(at*PI*2/.42):0;tu+=no*1.1;hy+=26*k;hd+=.1*side*k;by_+=18*k;pa-=.1*k;pb-=.1*k;ed=-.42*k;bx+=-no*9;if(at>.45&&eyes!=='soft'&&at<1.2)feel('soft',1)}
   /* ---- steps: one foot up at a time, the weight over the other, arms against the legs ---- */
   const g=walk.go(s.gait!=null?1:0,dt);if(g>.02){const w=sin(s.gait==null?cx:(cx=s.gait));la+=Math.max(0,w)*62*g;lb+=Math.max(0,-w)*62*g;ra+=.5*Math.max(0,w)*g;rb-=.5*Math.max(0,-w)*g;bx+=20*w*g;br+=.055*w*g;hd-=.085*w*g;by_+=10*(1-Math.abs(w))*g;pa+=(.16-.32*w)*g;pb+=(.16+.32*w)*g;qa+=.18*g;qb+=.18*g;tu+=clamp(-lx*9,-.8,.8)*g}
   if(air>.02){pa+=.42*air;pb+=.42*air;qa+=.3*air;qb+=.3*air;la+=34*air;lb+=20*air;ra+=.45*air;rb-=.45*air;ed+=.2*air}
   /* ---- put it together; every part trails the one that carries it ---- */
   const N=nod.go(0,dt),U=turn.go(clamp(tu-lx*2.2,-1.1,1.1),dt),sw=sway.go(lx,dt),dx=clamp(bx+lx*110,-60,60),dy=clamp(by_+D*52,-60,52)+clamp(ly,-.2,.2)*-60,rot=br+lx*.42;
   for(const n of UP){const o=by[n],yy=o.y-HIP;add(n,{x:dx-rot*yy,y:dy+rot*o.x+(n==='Head'?D*20:0),rotation:rot})}
   add('Body',{scaleY:clamp(-D*.08+ly*.25,-.1,.08),scaleX:clamp(D*.06-ly*.15,-.05,.08)});
   const HR=hr.go(hd+lx*.55-rot*.6,dt),M=clamp((mane.go(HR+rot,dt)-HR-rot)*1.5,-.1,.1),E=ear.go(0,dt);
   add('Head',{rotation:HR+N*.003,y:hy+N*1.6-U*U*2+gy*5});
   add('Front',{x:U*24,y:gy*9});add('Snout',{x:U*33,y:gy*11+mouth*2*shown});add('Face base',{x:U*9});add('Brows',{y:eyes==='wide'?-7:act==='sorry'?4*env:-N*1.2});
   for(const n of['mane base','mane left','mane up','mane right'])add(n,{x:-U*7});add('mane up',{rotation:M+ly*.3});add('mane left',{rotation:M*.85+ly*.35});add('mane right',{rotation:M*.85-ly*.35});
   add('Ear A',{x:-U*11,rotation:-E*.09-ed-M*.8});add('Ear B',{x:-U*11,rotation:E*.09+ed-M*.8});
   const fall=clamp(ly*1.6,-.2,.35),A=aA.go(clamp(pa-fall*-1,-.12,.55),dt),Bb=aB.go(clamp(pb-fall*-1,-.12,.55),dt),A2=eA.go(qa+A*.35,dt),B2=eB.go(qb+Bb*.35,dt),hang=sw*1.5;
   add('arm_a 0',{rotation:clamp(A+hang,-.14,.62)-rot});add('arm_a 1',{rotation:clamp(A2+hang*.6,-.4,.6)});add('arm_a 2',{rotation:clamp((A2-A)*.5+hang*.4,-.3,.3)});
   add('arm_b 0',{rotation:clamp(-Bb+hang,-.62,.14)-rot});add('arm_b 1',{rotation:clamp(-B2+hang*.6,-.6,.4)});add('arm_b 2',{rotation:clamp(-(B2-Bb)*.5+hang*.4,-.3,.3)});
   /* the raised arm of the file's wave, for a fist in the air */
   upA=clamp(upA+(up&&at<LEN.pump-.2?dt:-dt)/.09,0,1);if(upA>0){p.hold('arm_up','opacity',upA);p.hold('sleeve_up','opacity',upA);p.hold('arm_b','opacity',1-upA);add('arm_up 0',{rotation:wag-.12});add('arm_up 1',{rotation:wag*.7-.2})}else if(upA===0&&life._up){for(const n of['arm_up','sleeve_up','arm_b'])p.hold(n,'opacity',null)}life._up=upA>0;
   const most=clamp(60-dy,0,60),FA=clamp(fa.go(la,dt),-8,most),FB=clamp(fb.go(lb,dt),-8,most);/* more and the trouser leg would fold over itself */add('leg_a',{y:-FA,x:-FA*.12});add('leg_b',{y:-FB,x:FB*.12});add('foot_a',{rotation:-ra});add('foot_b',{rotation:-rb});
   /* ---- eyes ---- */
   eyesFor-=dt;if(eyesFor<=0)eyes=air>.5&&(s.air||0)>.5?'wide':'open';blinkIn-=dt;if(blinkIn<=0){bl=0;blinkIn=Math.random()<.16?.28:rnd(1.6,4.6)}let ey=1;if(bl>=0){bl+=dt;ey=bl<.07?1-.92*bl/.07:bl<.11?.08:bl<.2?.08+.92*(bl-.11)/.09:1;if(bl>.2)bl=-1}
   add('Eye A',{scaleY:ey-1});add('Eye B',{scaleY:ey-1});p.leds(trig>0?null:cells(eyes,eyes==='open'||eyes==='wide'?Math.round(clamp(U,-1,1)*1.6):0,eyes==='open'?Math.round(gy*1.2):0));
   for(const n of used)p.offset(n,mix[n]||{});
  }};
 return life};
})();
