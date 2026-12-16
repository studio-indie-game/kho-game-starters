/* lion.js: shared frame for the Nhà của Sư tử games.
   Uses the content layer of engine.js (lesson words, pictures, voice, sounds) and adds a flat skin,
   the lion host, rounds, progress and the end screen. Each game calls L.game({...}). */
(function(){
const E=window.E,$=E.$,$$=E.$$,mk=E.mk,U=E.U;
const IMG='../img/lion/';
const STAR='<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1l-5.9 3.2 1.3-6.5L2.5 9.3l6.6-.8z" stroke-linejoin="round"/></svg>';
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const BACK='<svg viewBox="0 0 24 24" fill="none" stroke="#2a2f7a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
const SOUND='<svg viewBox="0 0 24 24" fill="none" stroke="#2a2f7a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#2a2f7a"/><path class="w" d="M16.5 8.5a5 5 0 0 1 0 7"/><path class="x" d="M17 9l5 6M22 9l-5 6" style="display:none"/></svg>';
const EXPR=['idle','happy','wow','think','cheer','love','wave'];
EXPR.forEach(e=>{const i=new Image();i.src=IMG+e+'.webp'});
/* flat restyle of the word pictures: thinner ink lines, no gloss */
for(const k in E.ART){E.ART[k]=E.ART[k].replace(/stroke-width="([\d.]+)"/g,(m,v)=>`stroke-width="${(+v*.62).toFixed(2)}"`).replace(/<ellipse[^>]*fill="#fff" opacity="\.6"[^>]*\/>/g,'').replace(/stroke="#4b3a2e"/g,'stroke="#3a2f5a"')}
/* default sentence patterns when a lesson gives none */
if(!U.patterns.some(p=>/\{w\}/.test(p)))U.patterns=["It's {w}.","I've got {w}.","This is my {w}.","Is it {w}? Yes, it is."];
let mute=false,cur=null,ask='',busy=false;
const L={E,U,$,$$,mk,wait:E.wait,pick:E.pick,shuffle:E.shuffle,STAR};
L.sfx=n=>{if(!mute&&E.SFX[n])E.SFX[n]()};
L.speak=t=>{if(!mute)E.speak(t,[])};
L.art=(o,cls='')=>E.art(o.k,cls);
L.label=o=>o.word;
/* word pools: pictures first, lesson words with no drawing fall back to a word tile */
L.pool=(opt={})=>{let a=E.words(Object.assign({drawn:true},opt));if(a.length<(opt.need||6))a=E.words(opt);return a};
L.pickN=(a,n,not=[])=>E.shuffle(a.filter(x=>!not.includes(x))).slice(0,n);
L.cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const UNC=new Set(['bread','milk','cheese','water','juice','rice','meat','pasta','soup','tea','coffee','money','paper','homework','music','hair','food','fruit','chocolate','lemonade','sugar','salt']);L.unc=w=>UNC.has(String(w).toLowerCase());L.an=w=>L.unc(w)?w:(/^[aeiou]/i.test(w)?'an ':'a ')+w;
L.sentence=(o,i)=>E.sentence(o,i);
/* host lion */
let host,img,bub,flashEl,prog;
L.lion=(e,ms)=>{if(!img)return;img.src=IMG+(EXPR.includes(e)?e:'idle')+'.webp';clearTimeout(L._lt);if(ms)L._lt=setTimeout(()=>{img.src=IMG+'idle.webp'},ms)};
L.hop=()=>{host.classList.remove('jump','shake');void host.offsetWidth;host.classList.add('jump')};
L.say=(text,e,opt={})=>{ask=opt.keep===false?ask:text;bub.querySelector('.t').textContent=opt.show||text;bub.classList.remove('off');if(e)L.lion(e,opt.ms||1800);if(opt.voice!==false)L.speak(opt.voice||text);bub.classList.add('talk');clearTimeout(L._bt);L._bt=setTimeout(()=>bub.classList.remove('talk'),Math.min(5000,600+text.length*70))};
L.hush=()=>bub.classList.add('off');
L.repeat=()=>{if(ask){L.speak(ask);bub.classList.add('talk');setTimeout(()=>bub.classList.remove('talk'),1400)}};
L.flash=(t,bad)=>{flashEl.textContent=t;flashEl.style.textShadow=bad?'0 5px 0 #14898d':'';flashEl.classList.remove('go');void flashEl.offsetWidth;flashEl.classList.add('go')};
L.center=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
L.burst=(x,y,n=22,o)=>E.burst(x,y,n,o);
const PRAISE=['Great!','Super!','Yes!','Well done!','Brilliant!','You got it!'];
/* score: a round is "clean" when solved with no slip */
let rounds=0,done=0,clean=0,slip=false,G=null;
L.hit=(el,word)=>{L.sfx('good');if(el){const[x,y]=Array.isArray(el)?el:L.center(el);L.burst(x,y,20)}L.flash(E.pick(PRAISE));L.lion(E.pick(['happy','cheer','love']),1500);L.hop()};
L.miss=(el)=>{slip=true;L.sfx('bad');if(el&&el.classList){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');setTimeout(()=>el.classList.remove('shake'),500)}L.lion('think',1400);host.classList.remove('jump','shake');void host.offsetWidth;host.classList.add('shake')};
L.slip=()=>{slip=true};
function setProg(){prog.innerHTML='';for(let i=0;i<rounds;i++){const b=mk('b');if(i<done.length)b.className=done[i]?'ok':'so';else if(i===done.length)b.className='now';prog.appendChild(b)}}
L.tap=(el,fn)=>{el.addEventListener('pointerdown',e=>{if(busy||el.classList.contains('off'))return;e.preventDefault();fn(e)});return el};
L.lock=v=>{busy=v};
/* frame */
L.game=function(g){G=g;rounds=g.rounds||8;done=[];
 document.body.classList.add(g.scene||'sky');
 const sc=mk('div','scene','<i class="h1"></i><i class="h2"></i><i class="sun"></i><i class="c1"></i><i class="c2"></i>');document.body.appendChild(sc);
 const top=mk('div','top');top.innerHTML=`<button class="rb" id="back" aria-label="Quay lại">${BACK}</button><div class="title">${g.title}</div><div class="prog" aria-label="Tiến độ"></div><button class="rb" id="snd" aria-label="Bật tắt âm thanh">${SOUND}</button>`;document.body.appendChild(top);prog=$('.prog',top);
 $('#back').onclick=()=>{L.sfx('tap');E.goBack()};
 $('#snd').onclick=()=>{mute=!mute;try{(window.PetVoice?PetVoice.stop():speechSynthesis.cancel())}catch(e){}$('#snd .w').style.display=mute?'none':'';$('#snd .x').style.display=mute?'':'none'};
 L.stage=mk('div','stage');document.body.appendChild(L.stage);
 host=mk('div','host','<img alt="Sư tử" src="'+IMG+'idle.webp">');img=$('img',host);document.body.appendChild(host);
 bub=mk('div','bub off',`<button class="ear" aria-label="Nghe lại">${SPK}</button><span class="t"></span>`);document.body.appendChild(bub);
 bub.onclick=L.repeat;host.onclick=()=>{L.repeat();L.hop()};
 flashEl=mk('div','flash');document.body.appendChild(flashEl);
 if(g.setup)g.setup(L);
 start();};
function start(){const ov=mk('div','ov',`<div class="panel"><img class="lionbig" src="${IMG}wave.webp" alt=""><h1>${G.title}</h1><div class="chips">${(G.tags||[]).map(t=>`<span class="chip ${t[0]}">${t.slice(2)}</span>`).join('')}</div><p>${G.how}</p><div class="row"><button class="btn">Chơi nào</button></div></div>`);document.body.appendChild(ov);
 $('.btn',ov).onclick=async()=>{E.A&&E.A();L.sfx('pop');ov.remove();await run()}}
async function run(){done=[];setProg();for(let i=0;i<rounds;i++){slip=false;busy=false;await G.round(i,L);done.push(!slip);setProg();if(G.between)await G.between(i,L);await E.wait(G.gap!=null?G.gap:450)}finish()}
function finish(){const n=done.filter(Boolean).length,r=n/rounds;let stars=G.stars?G.stars(L):(r>=.8?3:r>=.5?2:1);stars=Math.max(1,Math.min(3,stars));
 try{if(window.parent!==window)window.parent.postMessage({type:'game-end',stars,max:3},'*')}catch(e){}
 L.hush();L.lion('cheer');const ov=mk('div','ov',`<div class="panel"><img class="lionbig" src="${IMG}cheer.webp" alt=""><h1>${stars===3?'Xuất sắc!':stars===2?'Giỏi lắm!':'Làm tốt lắm!'}</h1><div class="stars">${STAR+STAR+STAR}</div><p>${G.endText?G.endText(L):'Bạn làm đúng ngay lần đầu '+n+'/'+rounds+' lượt.'}</p><div class="row"><button class="btn teal" data-a="again">Chơi lại</button><button class="btn" data-a="home">Về nhà</button></div></div>`);document.body.appendChild(ov);
 L.sfx('fanfare');E.rain&&E.rain(40);L.speak(stars===3?'Amazing! Three stars!':'Well done! You did it!');
 $$('.stars svg',ov).forEach((s,i)=>{if(i<stars)s.classList.add('got');setTimeout(()=>{s.classList.add('on');if(i<stars)L.sfx('star')},400+i*320)});
 $('[data-a=again]',ov).onclick=()=>{L.sfx('tap');location.reload()};$('[data-a=home]',ov).onclick=()=>{L.sfx('tap');E.goBack()}}
/* small helpers games share */
L.el=(cls,html,parent)=>{const e=mk('div',cls,html);(parent||L.stage).appendChild(e);return e};
L.place=(el,x,y,w,h)=>{Object.assign(el.style,{position:'absolute',left:x+'%',top:y+'%',width:w,height:h||w})};
L.vmin=()=>Math.min(innerWidth,innerHeight)/100;
L.flyTo=(el,toEl,ms=380)=>new Promise(res=>{const a=el.getBoundingClientRect(),b=toEl.getBoundingClientRect();const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);const an=el.animate([{transform:'translate(0,0)'},{transform:`translate(${dx}px,${dy}px) scale(${b.width/a.width})`}],{duration:ms,easing:'cubic-bezier(.3,.8,.4,1)',fill:'forwards'});an.onfinish=()=>res()});
window.L=L;
})();
