/* lion.js: shared frame for the Nhà của Sư tử games.
   Uses the content layer of engine.js (lesson words, pictures, voice, sounds) and adds a flat skin,
   the lion host, rounds, progress and the end screen. Each game calls L.game({...}). */
(function(){
/* v19 scenes: layered painted backgrounds drawn once as SVG (viewBox 1600x1000, kept to the bottom) */
const SC19=(function(){
const T=(x,y,s,c,d,k)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="-6" width="14" height="46" rx="6" fill="${k||'#9a6a43'}"/><circle cx="0" cy="-34" r="40" fill="${c}"/><circle cx="-30" cy="-8" r="30" fill="${c}"/><circle cx="30" cy="-6" r="32" fill="${c}"/><path d="M-58 6a30 30 0 0 0 30 18h58a32 32 0 0 0 28-26a40 40 0 0 1-22 10a38 38 0 0 1-40 0a36 36 0 0 1-54-2z" fill="${d}"/><circle cx="-14" cy="-50" r="11" fill="#fff" opacity=".22"/></g>`;
const B=(x,y,s,c,d,f)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-34" cy="0" r="30" fill="${c}"/><circle cx="0" cy="-16" r="38" fill="${c}"/><circle cx="36" cy="-2" r="30" fill="${c}"/><rect x="-64" y="0" width="130" height="26" rx="13" fill="${c}"/><path d="M-64 12q60 26 130 0v14h-130z" fill="${d}"/>${f?`<circle cx="-20" cy="-18" r="7" fill="${f}"/><circle cx="18" cy="-30" r="6" fill="#fff"/><circle cx="34" cy="-8" r="6" fill="${f}"/><circle cx="-38" cy="2" r="5" fill="#fff"/>`:''}<circle cx="-8" cy="-36" r="9" fill="#fff" opacity=".22"/></g>`;
const F=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M0 0v22" stroke="#4f9a2c" stroke-width="4" stroke-linecap="round"/><g fill="${c}"><circle cx="0" cy="-8" r="7"/><circle cx="8" cy="0" r="7"/><circle cx="0" cy="8" r="7"/><circle cx="-8" cy="0" r="7"/></g><circle r="5" fill="#ffd84d"/></g>`;
const G=(x,y,c)=>`<path d="M${x} ${y}q4-16 8-2q4-20 8 0q5-14 8 2z" fill="${c}"/>`;
const CLOUD='<svg viewBox="0 0 200 90"><path d="M30 80a28 28 0 0 1 4-55a38 38 0 0 1 70-12a30 30 0 0 1 50 14a27 27 0 0 1 16 53z" fill="#fff"/><path d="M30 80h140a27 27 0 0 0 14-12q-70 14-168 0a28 28 0 0 0 14 12z" fill="#e3f2fb"/></svg>';
const rnd=(i)=>{const x=Math.sin(i*99.13)*43758.5453;return x-Math.floor(x)};
function sky(){let t='',g='',f='';
 [[110,700,1.1],[330,660,.8],[1240,690,1],[1470,650,1.25]].forEach(([x,y,s])=>t+=T(x,y,s,'#5fb53a','#4a9a2c'));
 for(let i=0;i<34;i++)g+=G(40+rnd(i)*1520,845+rnd(i+7)*140,i%2?'#6cba3a':'#78c846');
 ['#fff','#ff8fb3','#fff','#ffd84d','#fff','#ff8fb3','#b99bff','#fff'].forEach((c,i)=>f+=F(80+i*205+rnd(i)*60,880+rnd(i+3)*70,c));
 return `<defs><linearGradient id="k1" x2="0" y2="1"><stop offset="0" stop-color="#55c4ee"/><stop offset=".62" stop-color="#a5e3f6"/><stop offset="1" stop-color="#dcf6fc"/></linearGradient><radialGradient id="k2"><stop offset="0" stop-color="#fff6b8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6b8" stop-opacity="0"/></radialGradient><linearGradient id="k3" x2="0" y2="1"><stop offset="0" stop-color="#8fd34a"/><stop offset="1" stop-color="#6cbc3b"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#k1)"/><circle cx="1340" cy="150" r="230" fill="url(#k2)"/><circle cx="1340" cy="150" r="78" fill="#ffd84d"/><circle cx="1340" cy="150" r="62" fill="#ffe37a"/>
<path d="M0 560q180-90 380-40t420 10q200-70 420-10t380 20v460H0z" fill="#c4e8a8"/><path d="M0 610q240-70 470-10t450 0q230-60 680-10v410H0z" fill="#aadd7a"/>
${t}<path d="M0 720q300-70 640-20t560 10q220-40 400-10v300H0z" fill="url(#k3)"/><path d="M0 720q300-70 640-20t560 10q220-40 400-10" fill="none" stroke="#b6e878" stroke-width="7" stroke-linecap="round"/>${g}${f}`}
function garden(){let b='',g='',f='',s='';
 for(let i=0;i<9;i++)s+=`<path d="M${-200+i*230} 0l260 0l-520 1000h-260z" fill="#fff" opacity=".045"/>`;
 [[60,120,1.3],[300,60,1],[1300,70,1.1],[1540,130,1.35],[40,960,1.4],[1560,970,1.3]].forEach(([x,y,k],i)=>b+=B(x,y,k,'#5fb53a','#4a9a2c',i%2?'#ff8fb3':'#fff'));
 for(let i=0;i<40;i++)g+=G(rnd(i)*1600,rnd(i+50)*1000,'#86cc45');
 for(let i=0;i<14;i++)f+=`<circle cx="${rnd(i+9)*1600}" cy="${rnd(i+31)*1000}" r="${5+rnd(i)*4}" fill="${['#fff','#ffd84d','#ff8fb3'][i%3]}" opacity=".85"/>`;
 return `<defs><radialGradient id="g1" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#a6e05a"/><stop offset="1" stop-color="#78c43c"/></radialGradient></defs><rect width="1600" height="1000" fill="url(#g1)"/>${s}${g}${f}${b}`}
function sea(){let w='';
 return `<defs><linearGradient id="s1" x2="0" y2="1"><stop offset="0" stop-color="#8fdcf5"/><stop offset="1" stop-color="#d9f5fb"/></linearGradient><linearGradient id="s2" x2="0" y2="1"><stop offset="0" stop-color="#5ccdef"/><stop offset=".5" stop-color="#3cb7e6"/><stop offset="1" stop-color="#249ed6"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#s1)"/><circle cx="190" cy="110" r="64" fill="#ffb347"/><circle cx="190" cy="110" r="50" fill="#ffc96b"/>
<path d="M980 300q120-80 260-70t240 70z" fill="#8fd34a"/><path d="M1060 300q90-40 190-36" stroke="#6cbc3b" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M1190 246q-4-60 10-110" stroke="#9a6a43" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M1200 136q-50-14-80 16M1200 136q40-30 84-6M1200 136q-10-40-50-50M1200 136q30-20 34-56" stroke="#4fae33" stroke-width="18" fill="none" stroke-linecap="round"/>
<path d="M0 290q400-30 800 0t800 0v20H0z" fill="#ffe7a6"/><rect y="300" width="1600" height="700" fill="url(#s2)"/><path d="M0 300h1600" stroke="#fff" stroke-width="5" opacity=".5"/>${w}`}
function night(){let s='',t='';
 for(let i=0;i<70;i++)s+=`<circle cx="${rnd(i)*1600}" cy="${rnd(i+80)*560}" r="${1.5+rnd(i+3)*2.6}" fill="${i%5?'#fff':'#ffe9a8'}" opacity="${.45+rnd(i+5)*.55}"/>`;
 [[120,820,1],[260,860,.8],[1330,830,.9],[1500,800,1.2]].forEach(([x,y,k])=>t+=T(x,y,k,'#2a2f86','#232774','#1f2368'));
 return `<defs><linearGradient id="n1" x2="0" y2="1"><stop offset="0" stop-color="#1c2163"/><stop offset=".6" stop-color="#2f2f88"/><stop offset="1" stop-color="#55409e"/></linearGradient><radialGradient id="n2"><stop offset="0" stop-color="#fff3c4" stop-opacity=".55"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient></defs>
<rect width="1600" height="1000" fill="url(#n1)"/>${s}<circle cx="1330" cy="160" r="190" fill="url(#n2)"/><circle cx="1330" cy="160" r="66" fill="#ffe9a8"/><circle cx="1306" cy="146" r="12" fill="#f3d88a"/><circle cx="1352" cy="184" r="8" fill="#f3d88a"/><circle cx="1350" cy="134" r="6" fill="#f3d88a"/>
<path d="M0 720q260-110 560-50t520 10q260-60 520 0v320H0z" fill="#3a3a9e"/><path d="M0 790q340-80 700-20t900 0v230H0z" fill="#2b2f88"/>${t}<path d="M0 880q400-40 800 0t800 0v120H0z" fill="#23276f"/>`}
function suny(){let d='';
 for(let i=0;i<22;i++)d+=`<circle cx="${rnd(i)*1600}" cy="${rnd(i+40)*1000}" r="${6+rnd(i+2)*10}" fill="#fff" opacity="${.12+rnd(i+6)*.16}"/>`;
 return `<defs><radialGradient id="y1" cx=".5" cy=".38" r=".8"><stop offset="0" stop-color="#ffd85a"/><stop offset="1" stop-color="#ffad1f"/></radialGradient></defs><rect width="1600" height="1000" fill="url(#y1)"/>${d}<path d="M0 860q400-70 800-20t800 0v160H0z" fill="#ffa514" opacity=".6"/>`}
function studio(){let fl='',cu=(x,dir)=>{let p='';for(let i=0;i<5;i++){const xx=x+dir*i*44;p+=`<path d="M${xx} 0q${dir*26} 420 ${dir*-6} 1000h${dir*44}q${dir*-20}-560 ${dir*10}-1000z" fill="${i%2?'#d23a4a':'#e8505d'}"/>`}return p};
 for(let i=0;i<9;i++)fl+=`<path d="M${800+(i-4)*60} 790L${800+(i-4)*260} 1000" stroke="#b97a40" stroke-width="4"/>`;
 return `<defs><radialGradient id="t1" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#9b7bff"/><stop offset=".7" stop-color="#6d4fe6"/><stop offset="1" stop-color="#4f33c4"/></radialGradient><linearGradient id="t2" x2="0" y2="1"><stop offset="0" stop-color="#fff3c0" stop-opacity=".5"/><stop offset="1" stop-color="#fff3c0" stop-opacity="0"/></linearGradient><linearGradient id="t3" x2="0" y2="1"><stop offset="0" stop-color="#e0a565"/><stop offset="1" stop-color="#c98a4b"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#t1)"/><path d="M380 0h120l260 820h-560z" fill="url(#t2)"/><path d="M1100 0h120l200 820h-560z" fill="url(#t2)"/>
<path d="M0 790h1600v210H0z" fill="url(#t3)"/>${fl}<path d="M0 790h1600" stroke="#f2c38a" stroke-width="8"/><path d="M0 800h1600" stroke="#9b6534" stroke-width="4" opacity=".5"/>
${cu(-40,1)}${cu(1640,-1)}<path d="M0 0h1600v70q-50 40-100 0q-50 40-100 0q-50 40-100 0q-50 40-100 0q-50 40-100 0q-50 40-100 0q-50 40-100 0q-50 40-100 0q-50 40-100 0q-50 40-100 0q-50 40-100 0q-50 40-100 0q-50 40-100 0q-50 40-100 0q-50 40-100 0q-50 40-100 0z" fill="#c22f40"/><path d="M0 22h1600" stroke="#ffc531" stroke-width="10"/>`}
const BF='<svg viewBox="0 0 40 40"><path d="M20 20C10 4 2 8 4 16s10 6 16 4C12 26 8 34 14 36s8-8 6-16c-2 8 0 18 6 16s2-10-6-16c6 2 14 4 16-4s-6-12-16 4z" fill="#ff8fb3"/><rect x="19" y="12" width="3" height="18" rx="1.5" fill="#2a2f7a"/></svg>';
const M={sky,garden,sea,night,'sun-y':suny,studio};
return function(name){const f=M[name]||sky;let h=`<svg class="bg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${f()}</svg>`;
 if(name==='sky'||name==='sea'||name==='garden'&&0)[[8,32,0],[24,58,-28],[14,46,-55]].forEach(([top,dur,del],i)=>h+=`<div class="cl" style="top:${top}%;animation-duration:${dur*2}s;animation-delay:${del*2}s;width:${[22,15,18][i]}vmin">${CLOUD}</div>`);
 if(name==='sea')[[46,0],[62,-2],[80,-4]].forEach(([t,d])=>h+=`<div class="wv" style="top:${t}%;animation-delay:${d}s"></div>`);
 if(name==='night')for(let i=0;i<9;i++)h+=`<i class="tw" style="left:${(rnd(i+200)*96).toFixed(1)}%;top:${(rnd(i+300)*45).toFixed(1)}%;animation-delay:${(-rnd(i)*3).toFixed(2)}s"></i>`;
 if(name==='sun-y')h+='<div class="ray"></div>';
 if(name==='garden')[[12,30,0],[70,22,-4]].forEach(([l,t,d])=>h+=`<div class="bf" style="left:${l}%;top:${t}%;animation-delay:${d}s">${BF}</div>`);
 return h}})();
const E=window.E,$=E.$,$$=E.$$,mk=E.mk,U=E.U;
const IMG='../img/lion/',GP=window.GAME_PATH||location.pathname,pic=e=>(window.GAME_IMG&&GAME_IMG[e])||IMG+e+'.webp';
const STAR='<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1l-5.9 3.2 1.3-6.5L2.5 9.3l6.6-.8z" stroke-linejoin="round"/></svg>';
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const BACK='<svg viewBox="0 0 24 24" fill="none" stroke="#2a2f7a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
const SOUND='<svg viewBox="0 0 24 24" fill="none" stroke="#2a2f7a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#2a2f7a"/><path class="w" d="M16.5 8.5a5 5 0 0 1 0 7"/><path class="x" d="M17 9l5 6M22 9l-5 6" style="display:none"/></svg>';
const EXPR=['idle','happy','wow','think','cheer','love','wave'];
/* flat restyle of the word pictures: thinner ink lines, no gloss */
for(const k in E.ART){E.ART[k]=E.ART[k].replace(/stroke-width="([\d.]+)"/g,(m,v)=>`stroke-width="${(+v*.62).toFixed(2)}"`).replace(/<ellipse[^>]*fill="#fff" opacity="\.6"[^>]*\/>/g,'').replace(/stroke="#4b3a2e"/g,'stroke="#3a2f5a"')}
/* default sentence patterns when a lesson gives none */
if(!U.patterns.some(p=>/\{w\}/.test(p))){U.noPattern=1;U.patterns=["It's {w}.","I've got {w}.","This is my {w}.","Is it {w}? Yes, it is."]}
let mute=false,cur=null,ask='',busy=false;
const L={E,U,$,$$,mk,wait:E.wait,pick:E.pick,shuffle:E.shuffle,STAR};
/* The rig of Rino, once and after the pictures of the lesson: resolves to the address of rino.json when its scripts are ready.
   The one-file build (play.html) carries the rig itself and gives window.GAME_RIG. */
L.pic=pic;let rigP=null;L.rig=()=>rigP||(rigP=window.GAME_RIG||(async()=>{if(document.readyState!=='complete')await new Promise(ok=>addEventListener('load',ok,{once:true}));
 const url=new URL('../shared/rino/rino.json?v=49',location.href).href;fetch(url).catch(()=>{});
 await Promise.all(['rino','life'].map(n=>new Promise((ok,no)=>{const q=document.createElement('script');q.async=false;q.src='../shared/rino/'+n+'.js?v=49';q.onload=ok;q.onerror=no;document.head.appendChild(q)})));return url})());
L.sfx=(n,a)=>{if(!mute&&E.SFX[n])E.SFX[n](a)};
L.speak=t=>{const ab=/^([A-Z])([a-z])$/.exec(t);if(ab&&ab[1].toLowerCase()===ab[2]&&E.PRELIT)t='letter '+ab[2];if(!mute)E.speak(t,[])};
L.art=(o,cls='')=>o.html?o.html.replace('class="art txt"','class="art txt '+cls+'"'):E.art(o.k,cls);
L.label=o=>o.word;
/* word pools: pictures first, lesson words with no drawing fall back to a word tile */
L.pool=(opt={})=>{let a=E.words(Object.assign({drawn:true},opt));if(a.length<(opt.need||6))a=E.words(opt);return a};
L.pickN=(a,n,not=[])=>E.shuffle(a.filter(x=>!not.includes(x))).slice(0,n);
L.cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const UNC=new Set(['bread','milk','cheese','water','juice','rice','meat','pasta','soup','tea','coffee','money','paper','homework','music','hair','food','fruit','chocolate','lemonade','sugar','salt','pants','shorts','shoes','socks','jeans','boots','gloves','lunch','sand']);E.U.words.forEach(o=>{if(o.cat==='uncount')UNC.add(String(o.word).toLowerCase())});L.unc=w=>UNC.has(String(w).toLowerCase());L.an=w=>L.unc(w)?w:(/^[aeiou]/i.test(w)?'an ':'a ')+w;
L.sentence=(o,i)=>E.sentence(o,i);L.sents=()=>E.sents();L.hasSent=o=>E.sents().some(x=>x.o.word.toLowerCase()===o.word.toLowerCase());
/* sentence games: a bag that gives every sentence of the lesson once before any comes back; pictures first when the game needs one */
L.sentBag=(ok=()=>true)=>{const all=E.sents().filter(ok);let bag=[],last=null;return{all,next(){if(!bag.length){bag=E.shuffle(all.slice());if(bag.length>1&&bag[bag.length-1]===last)bag.unshift(bag.pop())}return last=bag.pop()}}};
L.isText=o=>o.txt||/<text/.test(L.art(o));

/* two pictures a child who knows both words could still not tell apart (a woman and a teacher, a party and a birthday) are kept out of one
   question while the lesson has other words. Pairs that ARE the lesson (hot / cold, hello / goodbye, dress / skirt) are not listed. */
const NEAR=`birthday,birthday party,birthday cake|cake,birthday cake,make a cake,eat|festival,birthday party,dance|bug,insect|fun,slide,playground,play|playground,park,swing|park,garden|street,town center,store|home,house,come home,model,building bricks|outside,park,garden|homework,do homework,schoolwork,write a story,smart|team,play soccer,soccer player,kick,score goals|class,teacher,student|boy,student,child,friend,classmate,me,brother|girl,student,child,friend,classmate,sister|friend,classmate,gang,they,team|boy,girl,face,head,hair|man,dad,uncle,grown-up|woman,mom,aunt,grown-up,teacher|man,woman,cousin|baby,young,child|boat,ship,yacht|sun,sunny,hot,bright|raining,raindrop,rain|umbrella,bring an umbrella,raining|cold,put on a scarf,wear a coat,snowing|eat,lunch,eat lunch,eat breakfast,eat dinner,food|drink,juice,lemonade,thirsty|glass,water,milk|read a book,reading,book,library,story|English,book,reading|sing,sing a song,famous,music,talent|talent,violin,music|music,listen to music|bed,bedroom,sleep,go to bed|cute,sleep|bath,bathroom,take a bath,shower|sink,bathroom|living room,sofa,TV|TV,cartoon,scary|kitchen,dining room,table,eat dinner|table,desk|sofa,armchair,chair|happy,enjoy,great,fantastic,funny,face,love|hurt,sad,terrible|arm,hand|hand,clean,dirty|foot,leg|lip,mouth|body,skeleton|kind,help,friend|silly,funny,naughty|art,paint a picture,paint,draw|gym,PE,basketball,bounce,catch,throw|baseball,bat,hit|ball,beach ball,basketball|hockey,skateboard|shoes,boots|beach,sand,ocean,sandcastle|swim,swimming pool,ocean|bike,ride a bike|car,drive,taxi driver|bus,trip,get to school|flower,rose,grow|farmer,grow,garden|builder,build,building bricks|big,huge|small,tiny,little|young,little|elephant,huge,big|pet,dog,rabbit,owner|crocodile,alligator|hat,sun hat|shirt,T-shirt|computer,computers,tablet,work|robot,robots|chicken,bird|balloon,hold,they|get,put|lemon,lemonade|jet,plane|take photos,camera|this,that|these,those|come home,get to school,go through|clean,mop|climb,play,playground|math,science|smart,schoolwork|yes,nod`.split('|').map(g=>new Set(g.toLowerCase().split(',')));
L.near=(a,b)=>{const x=a.word.toLowerCase(),y=b.word.toLowerCase();return x!==y&&NEAR.some(g=>g.has(x)&&g.has(y))};
/* `list` without what is near `t` (or near anything in the array `t`); all of it when that would leave fewer than `need` */
L.far=(list,t,need=2)=>{const ts=[].concat(t),z=list.filter(x=>ts.includes(x)||!ts.some(k=>L.near(k,x)));return z.filter(x=>!ts.includes(x)).length>=need?z:list};

/* ---------- question bank: one game, many skills and topics ----------
   ?skill= listen | read | pic | spell | gram | mix  (mix rotates the skills a game allows)
   Items are word objects (picture) or text items {word,html,base} drawn as a word tile. */
const QP=new URLSearchParams(location.search);
const SKILL={abc:['v Chữ cái','Nghe từ rồi chọn chữ cái đầu của từ.'],listen:['v Nghe','Nghe sư tử đọc từ rồi chọn hình đúng.'],read:['v Đọc từ','Đọc từ trong bóng nói rồi chọn hình đúng.'],pic:['v Nhìn hình','Nhìn hình trong bóng nói rồi chọn chữ đúng.'],spell:['v Đánh vần','Nhìn hình, nghe từ rồi chọn chữ viết đúng chính tả.'],gram:['g Ngữ pháp','Đọc câu còn thiếu một từ rồi chọn từ đúng để điền vào.']};
L.SKILL=SKILL;
const TXT=new Map();
L.txt=(text,base,fresh)=>{if(!fresh&&TXT.has(text))return TXT.get(text);const o={word:text,base:base||null,txt:1,html:`<svg class="art txt" viewBox="0 0 100 100">${E.cardArt(text).replace(/font-family="[^"]*" font-weight="400"/,'font-family="ui-rounded,&quot;SF Pro Rounded&quot;,Nunito,system-ui,sans-serif" font-weight="800"')}</svg>`};if(!fresh)TXT.set(text,o);return o};
const VOW='aeiou';
function misOne(w){const a=[...w],n=a.length,r=Math.random;const k=1+Math.floor(r()*(n-1));const f=L.pick([
 ()=>{if(n<3)return null;const j=Math.min(n-2,k);[a[j],a[j+1]]=[a[j+1],a[j]];return a.join('')},
 ()=>{const j=k;return a.slice(0,j).join('')+a[j]+a.slice(j).join('')},
 ()=>{if(n<4)return null;return a.slice(0,k).concat(a.slice(k+1)).join('')},
 ()=>{const vs=a.map((c,i)=>VOW.includes(c)&&i>0?i:-1).filter(i=>i>0);if(!vs.length)return null;const j=L.pick(vs);const b=a.slice();b[j]=L.pick([...VOW].filter(v=>v!==a[j]));return b.join('')},
 ()=>{const m={c:'k',k:'c',s:'z',i:'y',y:'i',f:'ph',ph:'f'};for(let j=1;j<n;j++){if(m[a[j]]){const b=a.slice();b[j]=m[a[j]];return b.join('')}}return null}]);return f()}
L.misspell=(word,n=2)=>{const parts=word.split(' ');let li=0;parts.forEach((p,i)=>{if(p.length>parts[li].length)li=i});const out=new Set();let guard=0;
 while(out.size<n&&guard++<60){const p=parts.slice();const m=misOne(p[li].toLowerCase());if(!m)continue;p[li]=(p[li][0]===p[li][0].toUpperCase()&&p[li][0]!==p[li][0].toLowerCase())?m[0].toUpperCase()+m.slice(1):m;const s=p.join(' ');if(s!==word)out.add(s)}return[...out]};
const GM={"saw":["see","seed"],"found":["find","finded"],"going":["go","goes"],"bigger":["big","more big"],"has":["have","haves"],"There":["Their","They"],"Where":["Were","What"],"ever":["every","never"],"Have":["Has","Having"],"Can":["Cans","Is"],"a":["an","am"],"an":["a","and"],"It's":["Its","It"],"is":["are","am"],"Is":["Are","Am"],"are":["is","am"],"Are":["Is","Am"],"I've":["I","I'm"],"got":["get","gets"],"This":["These","Those"],"this":["these","those"],"my":["me","I"],"My":["Me","I"],"your":["you","you're"],"like":["likes","liking"],"Do":["Does","Are"],"do":["does","am"],"Who's":["Who","Whose"],"What's":["What","Whats"],"He's":["He","His"],"She's":["She","Her"],"isn't":["aren't","not"],"don't":["doesn't","not"],"I'm":["I","I is"],"can":["cans","to can"]};
L.gapOf=(o,i,W)=>L.gapS(L.sentence(o,i),o,W);L.gapS=(s,o,W)=>{const own=E.gapFor(s);if(own)return own;const toks=s.split(' ');const cand=[];toks.forEach((t,k)=>{const m=t.match(/^([A-Za-z']+)([?.!,]*)$/);if(m&&GM[m[1]]&&m[1].toLowerCase()!==o.word.toLowerCase())cand.push([k,m[1],m[2]])});
 if(cand.length){const[k,w,p]=L.pick(cand);const g=toks.slice();g[k]='___'+p;return{full:s,show:g.join(' '),ok:w,bad:GM[w].slice(0,2)}}
 const others=L.pickN((W||[]).filter(x=>x.word!==o.word),2).map(x=>x.word);const g=s.replace(new RegExp('\\b'+o.word.replace(/[^\w ]/g,'.')+'\\b','i'),'___');return{full:s,show:g===s?'___ ('+s+')':g,ok:o.word,bad:others}};
L.quiz=(opt={})=>{const base=L.pool(opt.pool);const allow=(opt.skills||['listen','read','pic','spell','gram']).filter(k=>SKILL[k]);
 const PRE=E.PRELIT,SOUND=Object.entries(PRE&&E.U.sounds||{}).flatMap(([l,ws])=>ws.map(w=>({l,b:base.find(o=>o.word===w)}))).filter(x=>x.b),LET=[...new Set(SOUND.map(x=>x.l))],SAID=PRE?new Map(L.sents().map(x=>[x.o.word.toLowerCase(),x.s])):new Map(),GRP=PRE?new Map(L.sents().map(x=>[x.o.word.toLowerCase(),x.p])):new Map(),grp=o=>GRP.get(o.word.toLowerCase())||'';let sbag=[];
 let want=QP.get('skill')||'mix';if(want!=='mix'&&!allow.includes(want))want='mix';
 let rot=want==='mix'?L.shuffle(opt.mixOnly?allow.filter(k=>opt.mixOnly.includes(k)):allow):[want];
 if(want==='mix'&&rot.length>2){const cf=E.CEFR||'pa1';const fc=E.U.focus;const drop=fc==='grammar'?['spell','read']:fc==='phonics'?['gram']:cf==='pa1'?['gram','spell']:cf==='a2'?['listen']:[];const r2=rot.filter(k=>!drop.includes(k));if(r2.length>=2)rot=r2}if(!rot.length)rot=[allow[0]];
 if(PRE)rot=SOUND.length?['listen','abc']:['listen'];   /* they hardly read: a heard word or sentence and its picture, a heard word and its letter */
 const persist=!!opt.persist;if(persist&&want==='mix')rot=rot.filter(k=>k==='listen'||k==='read');if(!rot.length)rot=['listen'];
 const Q={skill:want,base,rot};let prev=null,bag=[];
 /* v23 coverage: the target of each round comes from a shuffled bag, so every word of the lesson is asked once before any is asked twice (random picks with replacement left 3 of 9 words unasked in a play) */
 const nextT=()=>{if(!bag.length){bag=L.shuffle(base.slice());if(bag.length>1&&bag[bag.length-1]===prev)bag.unshift(bag.pop())}return bag.pop()};
 Q.kindAt=i=>rot[i%rot.length];
 Q.W=persist&&want==='pic'?base.map(b=>L.txt(b.word,b)):base;
 Q.round=(i,o2={})=>{let sk=Q.kindAt(i);const n=o2.n||3;let b=o2.t?(o2.t.base||o2.t):null,let1=null;if(sk==='abc'){if(b)sk='listen';else{if(!sbag.length)sbag=L.shuffle(SOUND.slice());let1=sbag.pop();b=let1.b}}if(!b)b=nextT();prev=b;
  /* v23d a word with no drawing is only ever asked by ear: showing its text and asking for the same text (read, pic, spell, gram) answers itself. read also needs drawn options. */
  const dr=base.filter(x=>x.drawn);if(sk==='abc');else if(sk==='gram'&&!L.hasSent(b)||sk!=='listen'&&!b.drawn||sk==='read'&&dr.length<Math.max(2,n))sk='listen';
  const said=sk==='listen'&&SAID.get(b.word.toLowerCase())||b.word,q={skill:sk,base:b,word:b.word,said};let pool,t;
  if(sk==='abc'){const same=l=>'ckq'.includes(l)&&'ckq'.includes(let1.l),ok=l=>l!==let1.l&&!same(l)&&b.word[0].toLowerCase()!==l,up=l=>l.toUpperCase()+l;let bad=LET.filter(ok);if(bad.length<n-1)bad=bad.concat(L.shuffle([...'abdefhlmnprstv'].filter(l=>ok(l)&&!bad.includes(l))).slice(0,n-1-bad.length));t=L.txt(up(let1.l),b,true);pool=[t,...bad.map(l=>L.txt(up(l),null,true))]}
  else if((sk==='listen'||sk==='read')&&(b.drawn||PRE||persist)){pool=sk==='read'||!PRE&&dr.length>=n?dr:base;t=b;if(PRE){const g=pool.filter(x=>grp(x)===grp(b));if(g.length>=n)pool=g}pool=L.far(pool,b,n-1)}
  else if(sk==='pic'||sk==='listen'){pool=L.far(base,b,n-1).map(x=>L.txt(x.word,x));t=L.txt(b.word,b)}   /* a heard word with no drawing: every answer is a written word, so the only written one does not give itself away */
  else if(sk==='spell'){t=L.txt(b.word,b,true);pool=[t,...L.misspell(b.word,Math.max(2,n-1)).map(m=>L.txt(m,null,true))]}
  else{const g=L.gapOf(b,i,base);q.gap=g;t=L.txt(g.ok,b,true);pool=[t,...g.bad.map(m=>L.txt(m,null,true))]}
  if(o2.t&&persist)t=o2.t;
  q.t=t;q.pool=pool;q.opts=L.shuffle([t,...L.pickN(pool,n-1,[t])]);q.txt=!!t.txt;
  const pic=L.art(q.gap&&(L.sents().find(x=>x.s===q.gap.full)||{}).o||b,'pp');
  q.call=(e,x={})=>{if(PRE)return L.say(said,e,{show:'',pic:sk==='abc'?pic:'',voice:said,ask:said});const ph=b.word;   /* the word alone: "Find the raining!" is not English */
   if(sk==='listen')L.say(ph,e,{show:'',voice:x.voice||ph});
   else if(sk==='read')L.say(ph,e,{show:b.word,voice:false,ask:b.word});
   else if(sk==='pic')L.say(ph,e,{show:'',pic,voice:false,ask:'-'});
   else if(sk==='spell')L.say(ph,e,{show:'',pic,voice:b.word,ask:b.word});
   else L.say(q.gap.show,e,{show:q.gap.show,pic,voice:false,ask:'-'})};
  q.speak=()=>L.speak(sk==='gram'?q.gap.full:said);
  q.remind=()=>{if(sk==='abc'||sk==='listen'||sk==='spell')L.speak(said)};
  q.isT=w=>w===t;return q};
 Q.chips=()=>{return['v '+(E.U.titleVi||(E.U.id==='starters'?'Tổng hợp':E.U.title)||'Tổng hợp')].concat(want==='mix'?['v Trộn kỹ năng']:[SKILL[want][0]])};
 Q.hint=()=>want==='mix'?'Mỗi lượt một kỹ năng: '+rot.map(k=>SKILL[k][0].slice(2).toLowerCase()).join(', ')+'.':SKILL[want][1];
 L.Q=Q;return Q};
/* host lion */
let host,img,bub,flashEl,prog;
L.lion=(e,ms)=>{if(!img||!host.getClientRects().length)return;img.src=pic(EXPR.includes(e)?e:'idle');clearTimeout(L._lt);if(ms)L._lt=setTimeout(()=>{img.src=pic('idle')},ms)};   /* games of world.js hide this lion */
L.hop=()=>{host.classList.remove('jump','shake');void host.offsetWidth;host.classList.add('jump')};
L.say=(text,e,opt={})=>{ask=opt.keep===false?ask:(opt.ask!=null?opt.ask:text);const tt=bub.querySelector('.t'),sh=opt.show!=null?opt.show:text;tt.textContent=sh;tt.style.display=sh?'':'none';const pp=bub.querySelector('.pp');pp.innerHTML=opt.pic||'';pp.style.display=opt.pic?'':'none';bub.classList.toggle('wide',!!opt.pic&&sh.length>14);const was=bub.classList.contains('off');bub.classList.remove('off');if(!was&&!RM19&&bub.animate)bub.animate([{scale:'.9'},{scale:'1.04',offset:.6},{scale:'1'}],{duration:300,easing:'ease-out'});if(e)L.lion(e,opt.ms||1800);if(opt.voice!==false)L.speak(opt.voice||text);bub.classList.add('talk');clearTimeout(L._bt);L._bt=setTimeout(()=>bub.classList.remove('talk'),Math.min(5000,600+text.length*70))};
L.hush=()=>bub.classList.add('off');
L.repeat=()=>{if(ask&&ask!=='-'){L.speak(ask);bub.classList.add('talk');setTimeout(()=>bub.classList.remove('talk'),1400)}};
const flq=[];let flT=0;
const flGo=()=>{const[t,bad]=flq.shift();flT=performance.now();flashEl.textContent=t;flashEl.classList.toggle('long',t.length>14);flashEl.style.textShadow=bad?'0 5px 0 #14898d':'';flashEl.classList.remove('go');void flashEl.offsetWidth;flashEl.classList.add('go');if(flq.length)setTimeout(flGo,760)};
L.flash=(t,bad,soft)=>{const busy=performance.now()-flT<740;if(soft&&(busy||flq.length))return;flq.push([t,bad]);if(flq.length===1){if(busy)setTimeout(flGo,760-(performance.now()-flT));else flGo()}};
L.center=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
L.burst=(x,y,n=22,o)=>E.burst(x,y,n,o);
const PRAISE=['Great!','Super!','Yes!','Well done!','Brilliant!','You got it!'];
/* score: a round is "clean" when solved with no slip */
let rounds=0,done=0,clean=0,slip=false,G=null;
/* v21 rules for every game: one heart lost per wrong answer, three hearts, points that are hard to earn (streaks, speed, harder levels, boss round), difficulty that climbs with skill */
let hearts=3,score=0,missRun=0,roundIx=0,roundT0=0,hud=null,overRes=null,isOver=false,best=0;
L.cefr=E.CEFR||'pa1';L.level=L.cefr==='pa1'?0:1;L.MAXLV=E.PRELIT?1:3;
L.boss=()=>roundIx===rounds-1;
L.score=()=>score;L.hearts=()=>hearts;L.addScore=(n,at)=>{if(isOver||!(n>0))return;score+=n;floatPts(at||[innerWidth/2,innerHeight*.3],'+'+n);drawHud(true);chase()};
const HEART='<svg viewBox="0 0 24 22"><path d="M12 21C5 15.5 1 12 1 7.2 1 3.8 3.6 1.3 6.8 1.3c2.1 0 3.9 1.1 5.2 2.9 1.3-1.8 3.1-2.9 5.2-2.9 3.2 0 5.8 2.5 5.8 5.9C23 12 19 15.5 12 21z"/></svg>';
function mult(){return MOD.id==='fire'?(streak>=6?4:streak>=4?3:streak>=2?2:1):(streak>=8?4:streak>=5?3:streak>=3?2:1)}
function drawHud(pop){if(!hud)return;hud.querySelector('.hs').innerHTML=[0,1,2].map(i=>'<i class="'+(i<hearts?'on':'')+'">'+HEART+'</i>').join('');hud.querySelector('.pt').textContent=score;const m=mult();const mx=hud.querySelector('.mx');mx.textContent=m>1?'×'+m:'';mx.classList.toggle('off',m<2);if(pop&&!RM19)hud.querySelector('.pt').animate([{scale:'1'},{scale:'1.35'},{scale:'1'}],{duration:360,easing:'cubic-bezier(.3,1.6,.5,1)'})}
function floatPts(el,txt,cls){let x=innerWidth/2,y=innerHeight*.4;if(Array.isArray(el)){[x,y]=el}else if(el&&el.getBoundingClientRect){const r=el.getBoundingClientRect();if(r.width){x=r.left+r.width/2;y=r.top}}const now=performance.now(),old=floatPts._l;if(old&&now-old.t<500&&cls!=='hp'&&old.e.isConnected){if(!cls&&old.e.classList.contains('bd')){/* the round's points lead, the extra goes under them */const sm=mk('small','',old.e.firstChild.textContent);old.e.firstChild.textContent=txt;old.e.classList.remove('bd');old.e.insertBefore(sm,old.e.children[1]||null);return}old.e.appendChild(mk('small',cls||'',txt));return}
 const f=mk('div','pts21 '+(cls||''),'<span>'+txt+'</span>');if(cls!=='hp')floatPts._l={e:f,t:now};x=Math.max(90,Math.min(innerWidth-90,x));y=Math.max(110,Math.min(innerHeight-40,y));if(document.body.classList.contains('w')&&cls!=='hp'&&y<innerHeight*.47&&y>innerHeight*.2)y=innerHeight*.47;Object.assign(f.style,{left:x+'px',top:y+'px'});document.body.appendChild(f);f.animate([{transform:'translate(-50%,-20%) scale(.5)',opacity:0},{transform:'translate(-50%,-70%) scale(1.12)',opacity:1,offset:.18},{transform:'translate(-50%,-80%) scale(1)',opacity:1,offset:.7},{transform:'translate(-50%,-130%) scale(1)',opacity:0}],{duration:1500,easing:'ease-out'}).onfinish=()=>f.remove()}
function gain(el){RUN.maxS=Math.max(RUN.maxS,streak);if(slip){floatPts(el,'+0','zero');chase();return}const base=10+5*L.level,sec=(performance.now()-roundT0)/1000,fast=sec<(BN.focus?7:4)?(MOD.id==='quick'?15:5):0;if(sec<3)RUN.fast++;let p=(base+fast)*mult(),tag='';
 if(BN.dbl>0){p*=2;BN.dbl--;tag=' ×2';drawBoon()}
 if(roundIx===RUN.lucky){p*=3;tag+=' may mắn'}
 if(L.boss()){p*=(BN.crown||MOD.id==='boss3')?3:2;tag+=' trùm'}
 score+=p;floatPts(el,'+'+p+tag);
 if(streak%(MOD.id==='climb'?2:3)===0&&L.level<L.MAXLV){L.level++}
 if(streak>0&&streak%(MOD.id==='heal'?3:5)===0&&hearts<3){hearts++;floatPts([innerWidth-60,70],'+'+'❤','hp');L.sfx('star')}
 missRun=0;drawHud(true);chase()}
function lose(el){RUN.lost++;hearts=Math.max(0,hearts-1);missRun++;if(missRun>=2&&L.level>0){L.level--;missRun=0}drawHud();
 if(hud&&!RM19){const hs=hud.querySelectorAll('.hs i')[hearts];if(hs)hs.animate([{scale:'1.6',opacity:1},{scale:'.2',opacity:.2}],{duration:500,easing:'ease-in'});hud.animate([{transform:'translateX(0)'},{transform:'translateX(-1.2vmin)'},{transform:'translateX(1.2vmin)'},{transform:'translateX(0)'}],{duration:360})}
 if(hearts<=0&&!isOver){isOver=true;document.body.classList.add('over21');L.flash('Hết tim rồi!');setTimeout(()=>overRes&&overRes(),1300)}}
/* v26 shared juice: an expanding ring + star spokes at the point of the hit, the target squashes and springs, the lion hops higher */
L.ring=(x,y,col,big)=>{if(RM19)return;const r=document.createElement('i');const d=L.vmin()*(big?16:10);r.style.cssText=`position:fixed;left:${x-d/2}px;top:${y-d/2}px;width:${d}px;height:${d}px;border-radius:50%;border:${Math.max(3,d*.06)}px solid ${col||'#ffd23f'};pointer-events:none;z-index:60;box-sizing:border-box`;document.body.appendChild(r);r.animate([{transform:'scale(.2)',opacity:1},{transform:'scale(1.15)',opacity:0}],{duration:520,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=()=>r.remove()};
L.spokes=(x,y,col)=>{if(RM19)return;for(let k=0;k<8;k++){const a=k/8*Math.PI*2,s=document.createElement('i');const w=L.vmin()*2.6;s.style.cssText=`position:fixed;left:${x}px;top:${y}px;width:${w}px;height:${w*.28}px;border-radius:9px;background:${col||'#fff6c2'};pointer-events:none;z-index:60;transform-origin:0 50%`;document.body.appendChild(s);const d=L.vmin()*(7+Math.random()*3);s.animate([{transform:`rotate(${a}rad) translateX(${d*.35}px) scaleX(.4)`,opacity:1},{transform:`rotate(${a}rad) translateX(${d}px) scaleX(1.2)`,opacity:0}],{duration:480,easing:'ease-out'}).onfinish=()=>s.remove()}};
L.springy=el=>{if(RM19||!el||!el.animate)return;const t=getComputedStyle(el).transform;const b=t&&t!=='none'?t+' ':'';el.animate([{transform:b+'scale(1)'},{transform:b+'scale(1.28,.78)',offset:.18},{transform:b+'scale(.86,1.22)',offset:.4},{transform:b+'scale(1.08,.95)',offset:.65},{transform:b+'scale(1)'}],{duration:520,easing:'ease-out'})};
L.hit=(el,word)=>{if(isOver)return;L.sfx('good',streak);if(/g13|g21/.test(GP))L.sfx('cheer');streak++;gain(el);if(el){const[x,y]=Array.isArray(el)?el:L.center(el);L.burst(x,y,14);L.ring(x,y,'#ffd23f',streak>=3);L.spokes(x,y);if(!Array.isArray(el))L.springy(el)}hitFx(el);setCombo();L.flash(E.pick(PRAISE),false,true);L.lion(E.pick(['happy','cheer','love']),1500);L.hop()};
L.miss=(el,o)=>{if(isOver)return;slip=true;if(el){const[mx,my]=Array.isArray(el)?el:L.center(el);L.ring(mx,my,'#ff6b5a')}if(BN.keep){BN.keep=0;floatPts([innerWidth/2,innerHeight*.3],'Giữ chuỗi!','bd');drawBoon()}else streak=0;setCombo();let soft=o&&o.soft;if(!soft&&BN.shield){BN.shield=0;soft=true;floatPts([innerWidth-80,80],'Khiên chặn!','bd');drawBoon()}if(!soft)lose(el);missFx(el&&el.classList?el:null);L.sfx('bad');if(el&&el.classList){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');setTimeout(()=>el.classList.remove('shake'),500)}L.lion('think',1400);host.classList.remove('jump','shake');void host.offsetWidth;host.classList.add('shake')};
L.slip=()=>{slip=true};
function setProg(){prog.innerHTML='';for(let i=0;i<rounds;i++){const b=mk('b');b.innerHTML=STAR;if(i<done.length)b.className=done[i]?'ok':'so';else if(i===done.length)b.className='now';if(i===RUN.lucky)b.classList.add('lk22');prog.appendChild(b)}}
L.tap=(el,fn)=>{el.addEventListener('pointerdown',e=>{if(busy||el.classList.contains('off'))return;e.preventDefault();fn(e)});return el};
L.lock=v=>{busy=v};
/* ---------- v22 replay layer (Game Studios: arcade-classic best-score chase, action-roguelite pick-a-boon, live-ops daily rotation) ----------
   Every game is open from day one, so the reason to come back lives inside each game:
   1. Huy hiệu: four score medals per game (Đồng, Bạc, Vàng, Kim cương), scaled to the game and the CEFR level.
   2. Thử thách: three side goals per game (two shared, one the game's own), ticked forever once done.
   3. Biến tấu hôm nay: a daily rule change per game, seeded by date, so today's best run plays differently from yesterday's.
   4. Bùa giữa ván: halfway through, pick one of three boons. Each run takes a different path.
   5. Live chase: the HUD shows the next medal target; passing the record or a medal pops on screen. */
const GID=(GP.split('/').pop()||'g00').replace('.html','');
const WIN22={g01:655,g02:300,g03:475,g04:185,g05:455,g06:1080,g07:770,g08:610,g09:630,g10:510,g11:500,g12:385,g13:710,g14:650,g15:520,g16:215,g17:625,g18:275,g19:450,g20:225,g21:440};
const RK22=L.cefr==='a2'?1.5:L.cefr==='a1'?1.25:1;
const MED22=[['Đồng',.3,'#c8834a'],['Bạc',.55,'#aebdcc'],['Vàng',.8,'#ffc531'],['Kim cương',1,'#6fdcff']];
function hsh(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
L.medalNeed=m=>Math.max(10,Math.round((WIN22[GID]||400)*RK22*MED22[m-1][1]/5)*5);
L.medalAt=sc=>{let m=0;for(let i=1;i<=4;i++)if(sc>=L.medalNeed(i))m=i;return m};
function medSvg(m,big){const c=m?MED22[m-1][2]:'#d8d4cc';return `<svg class="md22${big?' big':''}" viewBox="0 0 40 48" aria-hidden="true"><path d="M12 2h7l-4 16h-7zM28 2h-7l4 16h7z" fill="${m?'#ff6f61':'#c9c4bb'}"/><circle cx="20" cy="30" r="15" fill="${c}" stroke="rgba(42,47,122,.35)" stroke-width="2"/><circle cx="20" cy="30" r="10.5" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>${m===4?'<path d="M20 21l7 7-7 10-7-10z" fill="#fff" opacity=".9"/>':'<path d="M20 22.5l2.3 4.6 5 .7-3.6 3.5.9 5-4.6-2.4-4.6 2.4.9-5-3.6-3.5 5-.7z" fill="#fff" opacity=".9"/>'}</svg>`}
L.medSvg=medSvg;
/* saved record per game */
let RP=null;
function rpLoad(){if(RP)return RP;try{RP=JSON.parse(localStorage.getItem('rp22_'+GID)||'null')}catch(e){}RP=RP&&typeof RP==='object'?RP:{};RP.best=Math.max(+RP.best||0,best||0);RP.med=+RP.med||0;RP.bd=RP.bd||{};RP.n=+RP.n||0;return RP}
function rpSave(){try{localStorage.setItem('rp22_'+GID,JSON.stringify(RP))}catch(e){}}
/* side goals */
const BD22={
 nohit:['Không mất tim nào',()=>RUN.lost===0&&!isOver],
 s6:['Chuỗi 6 câu đúng liền',()=>RUN.maxS>=6],
 s9:['Chuỗi 9 câu đúng liền',()=>RUN.maxS>=9],
 boss:['Thắng lượt trùm khi còn đủ 3 tim',()=>RUN.bossOk],
 fast:['5 câu đúng dưới 3 giây',()=>RUN.fast>=5],
 gold:['Đạt huy hiệu Vàng',()=>L.medalAt(score)>=3],
 clean:['Đúng ngay lần đầu mọi lượt',()=>!isOver&&done.length===rounds&&done.every(Boolean)]};
const BDKEYS=Object.keys(BD22);
function myBadges(){const h=hsh(GID+'bd'),a=BDKEYS[h%BDKEYS.length];let b=BDKEYS[(h>>>5)%BDKEYS.length];if(b===a)b=BDKEYS[(BDKEYS.indexOf(a)+3)%BDKEYS.length];const own=G&&G.badge?[G.badge]:[];const extra=BDKEYS.filter(k=>k!==a&&k!==b)[(h>>>9)%(BDKEYS.length-2)];return [a,b].concat(own.length?[]:[extra]).map(k=>({id:k,t:BD22[k][0],test:BD22[k][1]})).concat(own.map(o=>({id:'own',t:o.t,test:()=>RUN.own,prog:()=>o.n>1?' ('+Math.min(o.n,(RUN.t&&RUN.t[o.k])||0)+'/'+o.n+')':''})))}
L.badge=()=>{if(!RUN.own){RUN.own=true;floatPts([innerWidth/2,innerHeight*.32],'Thử thách xong!','bd')}};
/* per-game hooks: a tally toward the game's own side goal, a labelled bonus, and a golden-round roll */
L.tally=(k,n=1)=>{RUN.t=RUN.t||{};RUN.t[k]=(RUN.t[k]||0)+n;const b=G&&G.badge;if(b&&b.k===k&&RUN.t[k]>=(b.n||1))L.badge()};
L.bonus=(n,lab,at)=>{if(isOver||!(n>0))return;n=Math.round(n*(1+.25*L.level));score+=n;floatPts(at||[innerWidth/2,innerHeight*.36],'+'+n+(lab?' '+lab:''),'bd');drawHud(true);chase()};
L.chance=p=>Math.random()<p;
L._tagTop=e=>{const W=innerWidth,H=innerHeight,cx=W/2;let hb=0;{const at=document.querySelector('[data-tagat]');if(at){const r=at.getBoundingClientRect();if(r.height>4&&r.bottom<H*.8){e.style.top=(r.bottom+10)+'px';return}}}for(const x of document.body.querySelectorAll('.hud21,.bub,.clk02,.wrap>.pic,.rail>.sign,[data-tagbelow]')){if(x===e||e.contains(x))continue;const cs=getComputedStyle(x);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<.2)continue;const r=x.getBoundingClientRect();if(r.width<8||r.height<8||r.top>H*.3||r.bottom>H*.34)continue;if(x.classList.contains('hud21')||(r.left<cx+140&&r.right>cx-140))hb=Math.max(hb,r.bottom)}if(hb>0)e.style.top=(hb+8)+'px'};L.tag=t=>{let e=document.querySelector('.tag22');if(!t){if(e)e.remove();return}if(!e){e=mk('div','tag22');document.body.appendChild(e);const me=e;clearTimeout(L._tgo);L._tgo=setTimeout(()=>{me.classList.add('bye');setTimeout(()=>me.remove(),400)},2800);L._tagTop(e);clearInterval(L._tgi);L._tgi=setInterval(()=>{if(!e.isConnected){clearInterval(L._tgi);return}L._tagTop(e)},250);if(!RM19)e.animate([{transform:'translateX(-50%) scale(.4)',opacity:0},{transform:'translateX(-50%) scale(1)',opacity:1}],{duration:380,easing:'cubic-bezier(.3,1.6,.5,1)'})}e.textContent=t;clearTimeout(L._tg);L._tg=setTimeout(()=>{const x=document.querySelector('.tag22');if(!x)return;if(RM19){x.remove();return}x.animate([{opacity:1},{transform:'translateX(-50%) translateY(-40%) scale(.85)',opacity:0}],{duration:450,easing:'ease-in'}).onfinish=()=>x.remove()},3200)};
L.goldFx=el=>{if(el&&el.classList)el.classList.add('gold22')};
/* daily rule change */
const MODS22=[
 {id:'fire',n:'Lửa chuỗi',d:'Hệ số điểm tăng từ 2 câu đúng liền thay vì 3.'},
 {id:'boss3',n:'Trùm vàng',d:'Lượt trùm nhân 3 điểm thay vì nhân 2.'},
 {id:'quick',n:'Tia chớp',d:'Trả lời dưới 4 giây được thêm 15 điểm thay vì 5.'},
 {id:'lucky',n:'Lượt may mắn',d:'Một lượt có vòng vàng trên thanh tiến độ được nhân 3 điểm.'},
 {id:'heal',n:'Hồi tim',d:'Cứ 3 câu đúng liền được hồi 1 tim thay vì 5.'},
 {id:'climb',n:'Leo nhanh',d:'Câu hỏi khó lên sau mỗi 2 câu đúng liền, điểm mỗi câu cao hơn.'}];
const DAY22=(()=>{const d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()})();
const MOD=(()=>{const q=new URLSearchParams(location.search).get('mod');return MODS22.find(m=>m.id===q)||MODS22[hsh(GID+DAY22)%MODS22.length]})();
L.mod=MOD.id;
/* boons */
const BOONS22=[
 {id:'shield',n:'Khiên',d:'Lần sai tới không mất tim.',c:'#4fa3ff'},
 {id:'dbl',n:'Nhân đôi',d:'3 câu đúng tới được nhân 2 điểm.',c:'#ff8a1f'},
 {id:'keep',n:'Giữ chuỗi',d:'Lần sai tới không làm mất chuỗi.',c:'#9b6cff'},
 {id:'heart',n:'Thêm tim',d:'Hồi ngay 1 tim.',c:'#ff5d73'},
 {id:'focus',n:'Tập trung',d:'Thưởng trả lời nhanh kéo dài tới 7 giây.',c:'#1fbf9f'},
 {id:'crown',n:'Vương miện',d:'Lượt trùm nhân 3 điểm.',c:'#ffc531'}];
const BOONICON={shield:'<path d="M20 4l13 5v9c0 9-6 15-13 18C13 33 7 27 7 18V9z" fill="currentColor"/>',dbl:'<text x="20" y="27" font-size="17" font-weight="900" text-anchor="middle" fill="currentColor">×2</text>',keep:'<path d="M8 22c0-7 5-12 12-12s12 5 12 12M20 10l-4-4M20 10l-4 4" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="27" r="6" fill="currentColor"/>',heart:'<path d="M20 33C10 26 5 21 5 14.5 5 10 8.5 6.5 13 6.5c3 0 5.5 1.6 7 4 1.5-2.4 4-4 7-4 4.5 0 8 3.5 8 8C35 21 30 26 20 33z" fill="currentColor"/>',focus:'<circle cx="20" cy="20" r="13" fill="none" stroke="currentColor" stroke-width="4"/><path d="M20 12v9l6 4" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',crown:'<path d="M6 30l3-17 7 8 4-11 4 11 7-8 3 17z" fill="currentColor"/>'};
const BN={shield:0,dbl:0,keep:0,focus:0,crown:0};
let RUN={lost:0,maxS:0,fast:0,bossOk:false,own:false,boon:null,lucky:-1,rec:false,medNow:0,picked:false};
function rpReset(){RUN={lost:0,maxS:0,fast:0,bossOk:false,own:false,boon:null,lucky:MOD.id==='lucky'&&rounds>3?1+hsh(GID+DAY22+'l')%(rounds-2):-1,rec:false,medNow:0,picked:false};for(const k in BN)BN[k]=0}
function boonPick(){return new Promise(res=>{const pool=BOONS22.filter(b=>b.id!=='heart'||hearts<3),pick=[];const R=E.rng?E.rng(DAY22+GID+score):Math.random;while(pick.length<3&&pool.length)pick.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
 L.sfx('whoosh');const ov=mk('div','boon22',`<div class="bp"><b class="bt">Chọn 1 bùa cho nửa sau</b><div class="bcs">${pick.map(b=>`<button class="bc" data-b="${b.id}" style="--bc:${b.c}"><svg viewBox="0 0 40 40" aria-hidden="true">${BOONICON[b.id]}</svg><b>${b.n}</b><span>${b.d}</span></button>`).join('')}</div></div>`);document.body.appendChild(ov);
 if(!RM19)ov.querySelectorAll('.bc').forEach((c,i)=>c.animate([{transform:'translateY(14vmin) rotate(-8deg)',opacity:0},{transform:'none',opacity:1}],{duration:420,delay:i*90,easing:'cubic-bezier(.3,1.4,.5,1)',fill:'backwards'}));
 ov.querySelectorAll('.bc').forEach(c=>c.addEventListener('pointerdown',e=>{e.preventDefault();if(RUN.picked)return;RUN.picked=true;const id=c.dataset.b;RUN.boon=id;L.sfx('star');
  if(id==='heart'){hearts=Math.min(3,hearts+1);drawHud(true)}else if(id==='dbl')BN.dbl=3;else BN[id]=1;
  c.classList.add('on');const r=c.getBoundingClientRect();L.burst(r.left+r.width/2,r.top+r.height/2,18);drawBoon();setTimeout(()=>{ov.remove();res()},RM19?150:520)}))})}
function drawBoon(){if(!hud)return;let b=hud.querySelector('.bn22');const act=Object.keys(BN).filter(k=>BN[k]>0);if(!act.length){if(b)b.remove();return}if(!b){b=mk('span','bn22');hud.insertBefore(b,hud.querySelector('.pt'))}b.innerHTML=act.map(k=>`<svg viewBox="0 0 40 40" style="color:${BOONS22.find(x=>x.id===k).c}">${BOONICON[k]}</svg>${k==='dbl'?'<small>'+BN.dbl+'</small>':''}`).join('')}
function drawNext(){if(!hud)return;const nx=hud.querySelector('.nx22');if(!nx)return;const m=L.medalAt(score);nx.innerHTML=medSvg(m)+(m<4?'<span>'+L.medalNeed(m+1)+'</span>':'<span>Max</span>')}
function chase(){if(isOver)return;const r=rpLoad();if(!RUN.rec&&r.best>0&&score>r.best){RUN.rec=true;floatPts([innerWidth/2,innerHeight*.26],'Vượt kỷ lục!','rec');L.sfx('star')}
 const m=L.medalAt(score);if(m>RUN.medNow){RUN.medNow=m;if(m>(r.med||0)){L.flash('Huy hiệu '+MED22[m-1][0]+'!');L.sfx('fanfare')}const nx=hud&&hud.querySelector('.nx22');if(nx&&!RM19)nx.animate([{scale:'1'},{scale:'1.6'},{scale:'1'}],{duration:520,easing:'cubic-bezier(.3,1.6,.5,1)'})}drawNext()}
function startCard(){const r=rpLoad(),bs=myBadges();return `<div class="rp22"><div class="rm">${medSvg(r.med)}<span>${r.med?'Huy hiệu '+MED22[r.med-1][0]:'Chưa có huy hiệu'}${r.best?'<small>Kỷ lục '+r.best+'</small>':''}</span></div><div class="rmod"><b>Biến tấu hôm nay: ${MOD.n}</b><span>${MOD.d}</span></div><ul class="rbd">${bs.map(b=>`<li class="${r.bd[b.id]?'ok':''}"><i></i>${b.t}</li>`).join('')}</ul><div class="rnx">${r.med<4?'Mốc tiếp theo: '+MED22[r.med][0]+' ở '+L.medalNeed(r.med+1)+' điểm':'Bạn đã có Kim cương. Thử săn kỷ lục mới nhé.'}</div></div>`}
function endCard(){const r=rpLoad(),bs=myBadges(),m=L.medalAt(score),old=r.med,newB=[];r.n++;
 if(score>r.best)r.best=score;if(m>r.med&&!isOver||m>r.med&&isOver&&m>0)r.med=m;
 bs.forEach(b=>{if(!r.bd[b.id]&&b.test()){r.bd[b.id]=1;newB.push(b.id)}});rpSave();
 const got=bs.filter(b=>r.bd[b.id]).length;RUN.newMed=r.med>old?r.med:0;RUN.newB=newB.length;
 return `<div class="rp22 end"><div class="rm">${medSvg(m,1)}<span>${m?'Ván này: '+MED22[m-1][0]:'Ván này chưa có huy hiệu'}${r.med>old?'<em>Huy hiệu mới!</em>':''}<small>${m<4?'Còn '+(L.medalNeed(m+1)-score)+' điểm nữa tới '+MED22[m][0]:'Đỉnh nhất rồi!'}</small></span></div><ul class="rbd">${bs.map(b=>`<li class="${r.bd[b.id]?'ok':''}${newB.includes(b.id)?' new':''}"><i></i>${b.t}${!r.bd[b.id]&&b.prog?b.prog():''}${newB.includes(b.id)?' <em>Mới!</em>':''}</li>`).join('')}</ul><div class="rnx">Thử thách ${got}/3 · Biến tấu: ${MOD.n}${RUN.boon?' · Bùa: '+BOONS22.find(x=>x.id===RUN.boon).n:''}</div></div>`}

/* frame */
L.game=function(g){G=g;rounds=g.rounds||8;/* v23 lesson play (unit handed in by the house, U.lf): one round per word of the lesson, never fewer than the game's own count, at most 12 */if(E.U&&E.U.lf)rounds=Math.max(rounds,Math.min(g.maxRounds||12,E.U.words.length));done=[];
 document.body.classList.add(g.scene||'sky');
 const sc=mk('div','scene',SC19(g.scene||'sky'));document.body.appendChild(sc);
  sc.querySelectorAll('.wv').forEach((el,i)=>L.calm(el,s=>{el.style.transform=`translateX(${(2+2*L.wave(s,11,i*1.9)).toFixed(3)}vmin)`}));
  sc.querySelectorAll('.bf').forEach((el,i)=>{const w=el.firstElementChild,p=i*2.3;L.calm(el,s=>{el.style.transform=`translate(${(8-8*Math.cos(s*TAU/20+p)).toFixed(2)}vmin,${(-3*L.wave(s,13,p)).toFixed(2)}vmin) rotate(${(5*L.wave(s,8,p)).toFixed(1)}deg)`;if(w)w.style.transform=`scaleX(${(.74+.26*Math.cos(s*TAU/.9+p)).toFixed(3)})`})});
 const top=mk('div','top');top.innerHTML=`<button class="rb" id="back" aria-label="Quay lại">${BACK}</button><div class="title">${g.title}</div><div class="prog" aria-label="Tiến độ"></div><button class="rb" id="snd" aria-label="Bật tắt âm thanh">${SOUND}</button>`;document.body.appendChild(top);prog=$('.prog',top);
 $('#back').onclick=()=>{L.sfx('tap');E.goBack()};
 E.ready();
 $('#snd').onclick=()=>{mute=!mute;E.ambience&&E.ambience(!mute);try{(window.PetVoice?PetVoice.stop():speechSynthesis.cancel())}catch(e){}$('#snd .w').style.display=mute?'none':'';$('#snd .x').style.display=mute?'':'none'};
 hud=mk('div','hud21','<span class="hs" aria-label="Tim"></span><span class="mx off"></span><span class="pt" aria-label="Điểm">0</span><span class="nx22" aria-label="Huy hiệu tiếp theo"></span>');document.body.appendChild(hud);try{best=+localStorage.getItem('best21_'+GP.split('/').pop())||0}catch(e){}drawHud();drawNext();
 L.stage=mk('div','stage');document.body.appendChild(L.stage);
 host=mk('div','host','<img alt="Sư tử" src="'+pic('idle')+'">');img=$('img',host);document.body.appendChild(host);L.calm(img,s=>{const b=.011*L.wave(s,4.4);img.style.transform=`scale(${(1+b).toFixed(4)},${(1-b).toFixed(4)})`});
 bub=mk('div','bub off',`<button class="ear" aria-label="Nghe lại">${SPK}</button><span class="pp" style="display:none"></span><span class="t"></span>`);document.body.appendChild(bub);
 bub.onclick=L.repeat;host.onclick=()=>{L.repeat();L.hop()};
 flashEl=mk('div','flash');document.body.appendChild(flashEl);comboEl=mk('div','combo off',STAR+'<span></span>');document.body.appendChild(comboEl);watchStage();
 if(g.setup)g.setup(L);
 start();};
function start(){L.rig().catch(()=>{}).then(()=>E.wait(600)).then(()=>PetVoice.warm(E.PRELIT?L.sents().map(x=>x.s).concat(E.words().map(o=>o.word)):E.words().map(o=>o.word)));const ov=mk('div','ov',`<div class="panel"><div class="rays"></div><img class="lionbig" width="474" height="600" src="${pic('wave')}" alt=""><h1>${G.title}</h1><div class="chips">${(L.Q?L.Q.chips():['v '+(E.U.titleVi||E.U.title||'Tổng hợp')].concat(G.tags||[])).map(t=>`<span class="chip ${t[0]}">${t.slice(2)}</span>`).join('')}<span class="chip v ai">Giọng đọc AI</span></div><p>${G.how}${L.Q?'<br><b class="skl">'+L.Q.hint()+'</b>':''}</p>${startCard()}<div class="row"><button class="btn">Chơi nào</button></div></div>`);document.body.appendChild(ov);
 $('.btn',ov).onclick=async()=>{E.A&&E.A();E.ambience&&E.ambience(true);L.sfx('pop');ov.remove();await run()}}
async function run(){done=[];setTimeout(()=>['cheer','think'].forEach(e=>{new Image().src=pic(e)}),8000);rpReset();setProg();const overP=new Promise(r=>{overRes=r});const boonAt=rounds>=5&&!/[?&]noboon/.test(location.search)?Math.floor(rounds/2)-1:-1;
 for(let i=0;i<rounds;i++){roundIx=i;slip=false;busy=false;inRound=true;
  if(i===RUN.lucky){L.flash('Lượt may mắn! Điểm ×3');L.sfx('star');await E.wait(350)}
  if(i===rounds-1&&rounds>2){L.flash('Lượt trùm! Điểm ×'+((BN.crown||MOD.id==='boss3')?3:2));document.body.classList.add('boss21');L.sfx('whoosh');await E.wait(450)}
  L.tag(null);lastIn=roundT0=performance.now();const r=await Promise.race([Promise.resolve(G.round(i,L)).then(()=>0),overP.then(()=>1)]);inRound=false;if(r){done.push(false);setProg();break}
  done.push(!slip);if(i===rounds-1&&!slip&&hearts===3)RUN.bossOk=true;setProg();if(isOver)break;if(G.between)await G.between(i,L);if(i===boonAt)await boonPick();await E.wait(G.gap!=null?G.gap:450)}
 document.body.classList.remove('boss21');L.tag(null);finish()}
function finish(){const n=done.filter(Boolean).length,r=n/rounds;let stars=G.stars?G.stars(L):(r>=.8?3:r>=.6?2:r>=.3?1:0);
 const cap=isOver?(n>=rounds/2?1:0):hearts>=2?3:2;stars=Math.max(0,Math.min(3,stars,cap));
 best=Math.max(best,rpLoad().best);const rec=score>best&&score>0;if(rec){try{localStorage.setItem('best21_'+GP.split('/').pop(),score)}catch(e){}}
 const rpc=endCard();
 try{if(window.parent!==window)window.parent.postMessage({type:'game-end',stars,max:3,score,over:isOver,hearts,medal:RP.med,newMed:RUN.newMed,newBd:RUN.newB},'*')}catch(e){}
 const sad=isOver||stars===0;L.hush();L.lion(sad?'think':'cheer');const ov=mk('div','ov',`<div class="panel">${sad?'':'<div class="rays"></div>'}<img class="lionbig" width="474" height="600" src="${pic(sad?'think':'cheer')}" alt=""><h1>${isOver?'Hết tim rồi!':stars===3?'Xuất sắc!':stars===2?'Giỏi lắm!':stars===1?'Làm tốt lắm!':'Cố lên nào!'}</h1><div class="sc21"><b>${score}</b> điểm${rec?'<em>Kỷ lục mới!</em>':best?'<small>Kỷ lục '+best+'</small>':''}</div><div class="stars">${STAR+STAR+STAR}</div>${rpc}<p>${isOver?'Bạn sai 3 lần nên ván này dừng sớm. Hãy nhìn và nghe kỹ rồi mới chọn, chơi lại là có tim mới.':(G.endText?G.endText(L):'Bạn làm đúng ngay lần đầu '+n+'/'+rounds+' lượt.')}${stars===0?'<br><b>Cần ít nhất 1 sao để nhận vàng.</b>':''}</p><div class="row"><button class="btn teal" data-a="again">Chơi lại</button><button class="btn" data-a="home">Về nhà</button></div></div>`);document.body.appendChild(ov);
 if(sad)L.sfx('bad');else{L.sfx('fanfare');E.rain&&E.rain(40)}L.speak(isOver?'Oh no! Try again!':stars===3?'Amazing! Three stars!':stars===0?'Keep trying!':'Well done! You did it!');
 $$('.stars svg',ov).forEach((s,i)=>{if(i<stars)s.classList.add('got');setTimeout(()=>{s.classList.add('on');if(i<stars){L.sfx('star');const r=s.getBoundingClientRect();E.burst&&E.burst(r.left+r.width/2,r.top+r.height/2,10,{shape:'star',colors:['#ffc531','#fff6b0','#ff9a3c'],size:10})}},500+i*360)});
 $('[data-a=again]',ov).onclick=()=>{L.sfx('tap');location.reload()};$('[data-a=home]',ov).onclick=()=>{L.sfx('tap');E.goBack()}}
/* small helpers games share */
L.el=(cls,html,parent)=>{const e=mk('div',cls,html);(parent||L.stage).appendChild(e);return e};
L.place=(el,x,y,w,h)=>{Object.assign(el.style,{position:'absolute',left:x+'%',top:y+'%',width:w,height:h||w})};
L.vmin=()=>Math.min(innerWidth,innerHeight)/100;
L.flyTo=(el,toEl,ms=380)=>new Promise(res=>{const a=el.getBoundingClientRect(),b=toEl.getBoundingClientRect();const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);const an=el.animate([{transform:'translate(0,0)'},{transform:`translate(${dx}px,${dy}px) scale(${b.width/a.width})`}],{duration:ms,easing:'cubic-bezier(.3,.8,.4,1)',fill:'forwards'});an.onfinish=()=>res()});
/* ---------- v19 polish: press squash, staggered pop-in, hit/miss juice, combo, idle nudge ---------- */
const RM19=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* v20c calm motion: idle sway and bob run on one clock, read from real time each frame, so they stay slow and even at any frame rate */
const CALM=[];const TAU=Math.PI*2;
L.calm=(el,fn)=>{if(el&&!RM19)CALM.push([el,fn])};
L.wave=(s,per,ph=0)=>Math.sin(s*TAU/per+ph);
if(!RM19)requestAnimationFrame(function calmLoop(t){if(!document.hidden){const s=t/1000;for(let i=CALM.length-1;i>=0;i--){const c=CALM[i],el=c[0];if(!el.isConnected){if(el._cs)CALM.splice(i,1);continue}el._cs=1;c[1](s,el)}}requestAnimationFrame(calmLoop)});
let streak=0,lastIn=performance.now(),inRound=false,comboEl=null,nudgeAt=0;
const TICK='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function fixed(cls,html,x,y,w,h){const e=mk('div',cls,html||'');Object.assign(e.style,{left:(x-w/2)+'px',top:(y-h/2)+'px',width:w+'px',height:h+'px'});document.body.appendChild(e);return e}
function itemAt(t){const st=L.stage;if(!st||!st.contains(t))return null;const A=innerWidth*innerHeight;for(let e=t;e&&e!==st;e=e.parentElement){if(e.classList&&(e.classList.contains('play')||e.classList.contains('wrap')))break;const r=e.getBoundingClientRect(),a=r.width*r.height;if(a>=900&&a<A*.14)return e}return null}
document.addEventListener('pointerdown',e=>{lastIn=performance.now();if(RM19)return;const el=itemAt(e.target);if(el&&el.animate)el.animate([{scale:'1'},{scale:'.9',offset:.35},{scale:'1.05',offset:.7},{scale:'1'}],{duration:300,easing:'ease-out',composite:'add'})},true);
const POPSEL='.pic,.card';let popQ=[],popT=0;
function popIn(){const list=popQ;popQ=[];popT=0;let k=0;for(const el of list){if(!el.isConnected||el.closest('.ov'))continue;const r=el.getBoundingClientRect();if(r.width<24||r.width*r.height>innerWidth*innerHeight*.2)continue;el.animate([{scale:'.35',opacity:0},{scale:'1.07',opacity:1,offset:.6},{scale:'.98',offset:.82},{scale:'1',opacity:1}],{duration:480,delay:Math.min(k++,10)*55,easing:'ease-out',fill:'backwards'})}}
function watchStage(){if(RM19||!window.MutationObserver)return;new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(n.nodeType!==1)continue;if(n.matches&&n.matches(POPSEL))popQ.push(n);else if(n.querySelectorAll)n.querySelectorAll(POPSEL).forEach(x=>{if(popQ.length<24)popQ.push(x)})}if(popQ.length&&!popT)popT=requestAnimationFrame(popIn)}).observe(L.stage,{childList:true,subtree:true})}
function flyStar(x,y){const to=prog&&(prog.querySelector('b.now')||prog.lastElementChild);if(!to)return;const b=to.getBoundingClientRect(),tx=b.left+b.width/2,ty=b.top+b.height/2;const s=Math.min(48,Math.max(26,L.vmin()*5));const f=fixed('fly19',STAR,x,y,s,s);const mx=(x+tx)/2+(tx>x?-1:1)*60,my=Math.min(y,ty)-Math.max(80,Math.abs(y-ty)*.35);
 f.animate([{transform:'translate(0,0) scale(.4) rotate(0deg)',opacity:0},{transform:`translate(${mx-x}px,${my-y}px) scale(1.25) rotate(140deg)`,opacity:1,offset:.45},{transform:`translate(${tx-x}px,${ty-y}px) scale(.7) rotate(300deg)`,opacity:1}],{duration:720,easing:'cubic-bezier(.45,.05,.4,1)'}).onfinish=()=>{f.remove();to.classList.add('lit');to.animate([{scale:'1'},{scale:'1.7'},{scale:'1'}],{duration:380,easing:'cubic-bezier(.3,1.6,.5,1)',composite:'add'});E.burst&&E.burst(tx,ty,8,{size:6,speed:4,up:1,colors:['#ffc531','#fff','#ff9a3c']})}}
function hitFx(el){let x=innerWidth/2,y=innerHeight*.45,w=0,h=0;if(Array.isArray(el)){[x,y]=el}else if(el&&el.getBoundingClientRect){const r=el.getBoundingClientRect();if(r.width){x=r.left+r.width/2;y=r.top+r.height/2;w=r.width;h=r.height}}
 if(RM19)return;const d=Math.max(60,Math.min(260,Math.max(w,h)*1.08));const ring=fixed('ring19','',x,y,d,d);ring.animate([{transform:'scale(.55)',opacity:1},{transform:'scale(1.35)',opacity:0}],{duration:560,easing:'cubic-bezier(.2,.8,.3,1)'}).onfinish=()=>ring.remove();
 if(w&&w*h<innerWidth*innerHeight*.14){const s=Math.min(52,Math.max(30,L.vmin()*6));const tk=fixed('tick19',TICK,x+w/2-s*.35,y-h/2+s*.35,s,s);tk.animate([{transform:'scale(0) rotate(-40deg)'},{transform:'scale(1.2) rotate(8deg)',offset:.6},{transform:'none'}],{duration:380,easing:'ease-out'});setTimeout(()=>tk.animate([{opacity:1},{opacity:0,transform:'scale(.6)'}],{duration:250,fill:'forwards'}).onfinish=()=>tk.remove(),850)}
 if(el&&el.animate&&!Array.isArray(el))el.animate([{scale:'1'},{scale:'1.16',offset:.35},{scale:'.96',offset:.7},{scale:'1'}],{duration:480,easing:'ease-out',composite:'add'});
 E.burst&&E.burst(x,y,12,{shape:'star',colors:['#ffc531','#fff6b0','#ff9a3c','#fff'],size:11,speed:8});flyStar(x,y)}
function setCombo(){if(!comboEl)return;if(streak>=3){comboEl.querySelector('span').textContent='×'+streak;comboEl.classList.remove('off');comboEl.animate([{scale:'1'},{scale:'1.3'},{scale:'1'}],{duration:320,easing:'cubic-bezier(.3,1.6,.5,1)',composite:'add'})}else comboEl.classList.add('off')}
function missFx(el){if(RM19||!el||!el.animate)return;el.animate([{outline:'.7vmin solid rgba(255,96,80,.95)',outlineOffset:'.2vmin',filter:'saturate(.6)'},{outline:'.7vmin solid rgba(255,96,80,0)',outlineOffset:'1.2vmin',filter:'none'}],{duration:650,easing:'ease-out'})}
setInterval(()=>{const now=performance.now();if(!inRound||busy||document.hidden||now-lastIn<10000||now-nudgeAt<12000||!L.stage)return;nudgeAt=now;let k=0;const A=innerWidth*innerHeight;
 L.stage.querySelectorAll(POPSEL).forEach(el=>{if(k>5)return;const r=el.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight||r.width*r.height>A*.14||getComputedStyle(el).visibility==='hidden')return;el.animate([{scale:'1',rotate:'0deg'},{scale:'1.05',rotate:'-2.5deg'},{scale:'1.03',rotate:'2deg'},{scale:'1',rotate:'0deg'}],{duration:1500,delay:k++*220,easing:'ease-in-out'})});if(host&&host.offsetParent&&(L._nd=(L._nd||0)+1)%2)L.hop()},1000);
window.L=L;
})();
