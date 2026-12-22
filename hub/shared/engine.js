{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mk=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const OL='#4b3a2e',SKIN='#f3cda6';
const st=(w=3)=>`stroke="${OL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const shine=(x,y,rx,ry,a=20)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".6" transform="rotate(${a} ${x} ${y})"/>`;
const STAR='<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1l-5.9 3.2 1.3-6.5L2.5 9.3l6.6-.8z" stroke="#4b3a2e" stroke-width="1.7" stroke-linejoin="round"/></svg>';
const SPEAKER='<svg viewBox="0 0 24 24" fill="none" stroke="#4b3a2e" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#4b3a2e"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const CHECK='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>';
const CROSS='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
$$('.ear').forEach(b=>b.innerHTML=SPEAKER);
const ART={
 apple:`<path d="M50 30C40 22 16 24 16 50c0 22 16 38 26 38 4 0 6-2 8-2s4 2 8 2c10 0 26-16 26-38 0-26-24-28-34-20z" fill="#ef4444" ${st()}/><path d="M50 31c0-8 2-14 8-19" fill="none" ${st()}/><path d="M55 22c6-10 18-11 23-6-4 8-15 10-23 6z" fill="#38b26b" ${st(2.5)}/>${shine(32,46,6,11)}`,
 banana:`<path d="M22 24c-6 30 14 58 52 60 8 0 10-7 4-9-26-4-42-22-46-50-1-6-9-7-10-1z" fill="#ffd93d" ${st()}/><path d="M30 36c3 20 15 35 36 43" fill="none" stroke="#e6b400" stroke-width="3" stroke-linecap="round"/><path d="M21 25l-3-10 9-1z" fill="#8a5a2b" ${st(2.5)}/>`,
 orange:`<circle cx="50" cy="56" r="32" fill="#ff9f1c" ${st()}/><path d="M50 25c-1-6 1-10 4-12" fill="none" ${st(2.5)}/><path d="M54 22c6-8 16-8 20-4-4 7-13 8-20 4z" fill="#38b26b" ${st(2.5)}/><g fill="#e07f00"><circle cx="38" cy="62" r="1.8"/><circle cx="58" cy="72" r="1.8"/><circle cx="68" cy="52" r="1.8"/><circle cx="46" cy="78" r="1.8"/><circle cx="72" cy="68" r="1.8"/></g>${shine(37,44,6,10)}`,
 egg:`<ellipse cx="50" cy="56" rx="26" ry="33" fill="#fff4dc" ${st()}/><ellipse cx="56" cy="70" rx="12" ry="10" fill="#f3e2bf" opacity=".7"/>${shine(40,44,5,10)}`,
 cake:`<path d="M16 80L84 80L84 54L16 36Z" fill="#ffe3b0" ${st()}/><path d="M17 60L83 68" stroke="#fff" stroke-width="4"/><path d="M14 33L86 51c1 6-3 9-6 6-2 6-8 6-9 0-3 6-9 5-9-1-3 5-9 4-9-2-3 4-9 2-9-3-3 3-8 1-8-4L14 41z" fill="#ff8fab" ${st(2.5)}/><circle cx="28" cy="27" r="7.5" fill="#e11d48" ${st(2.5)}/><path d="M28 20q2-8 10-10" fill="none" ${st(2)}/><circle cx="25.5" cy="24.5" r="2" fill="#fff" opacity=".7"/>`,
 bread:`<path d="M12 66c0-22 17-36 38-36s38 14 38 36v10c0 4-3 6-6 6H18c-3 0-6-2-6-6z" fill="#e0a15a" ${st()}/><path d="M32 46l8 10M48 42l8 10M64 46l8 10" stroke="#f6d19a" stroke-width="4" stroke-linecap="round"/>${shine(28,54,5,9,-30)}`,
 lemon:`<path d="M16 54c0-4 3-7 6-8 6-14 18-20 30-20s24 6 30 20c3 1 6 4 6 8s-3 7-6 8c-6 14-18 20-30 20s-24-6-30-20c-3-1-6-4-6-8z" fill="#ffe14d" ${st()}/><path d="M50 26c2-8 10-12 18-10-3 8-10 11-18 10z" fill="#38b26b" ${st(2.5)}/>${shine(36,44,5,10,40)}`,
 cat:`<path d="M70 86c16 2 22-14 12-22" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M70 86c16 2 22-14 12-22" fill="none" stroke="#ffa94d" stroke-width="6.5" stroke-linecap="round"/><path d="M30 90c-4-22 4-36 20-36s24 14 20 36z" fill="#ffa94d" ${st()}/><ellipse cx="50" cy="78" rx="10" ry="9" fill="#ffe0bd"/><path d="M42 80v10M58 80v10" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/><path d="M30 34l2-20 15 11zM70 34l-2-20-15 11z" fill="#ffa94d" ${st()}/><path d="M33 29l1-9 7 5zM67 29l-1-9-7 5z" fill="#ffb3c7"/><circle cx="50" cy="42" r="22" fill="#ffa94d" ${st()}/><path d="M44 22l2 6M50 21v6M56 22l-2 6" stroke="#e07f00" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="42" cy="42" rx="3.6" ry="4.6" fill="${OL}"/><ellipse cx="58" cy="42" rx="3.6" ry="4.6" fill="${OL}"/><circle cx="43.4" cy="40.4" r="1.4" fill="#fff"/><circle cx="59.4" cy="40.4" r="1.4" fill="#fff"/><path d="M47 49h6l-3 3z" fill="#ff7aa2"/><path d="M50 52q-3 4-6 2M50 52q3 4 6 2" fill="none" stroke="${OL}" stroke-width="2" stroke-linecap="round"/><path d="M27 47h10M27 53l10-2M73 47H63M73 53l-10-2" stroke="${OL}" stroke-width="1.6" stroke-linecap="round"/><circle cx="36" cy="50" r="3" fill="#ff8fab" opacity=".6"/><circle cx="64" cy="50" r="3" fill="#ff8fab" opacity=".6"/>`,
 ball:`<circle cx="50" cy="52" r="34" fill="#ffd93d"/><path d="M50 18a34 34 0 0 0 0 68c-18-12-18-56 0-68z" fill="#ef4444"/><path d="M50 18a34 34 0 0 1 0 68c18-12 18-56 0-68z" fill="#2f80ed"/><circle cx="50" cy="52" r="34" fill="none" ${st()}/><path d="M50 18c-18 12-18 56 0 68M50 18c18 12 18 56 0 68" fill="none" stroke="${OL}" stroke-width="2"/><circle cx="50" cy="52" r="5" fill="#fff" ${st(2)}/>${shine(34,36,4,8,40)}`,
 duck:`<path d="M14 62c0-12 12-17 24-14 0-14 10-24 24-24 13 0 22 10 22 22 0 7-3 11-7 14 9 4 7 30-27 30-22 0-36-12-36-28z" fill="#ffd93d" ${st()}/><path d="M82 40l14 3c1 4-2 8-14 7z" fill="#ff9f1c" ${st(2.5)}/><ellipse cx="68" cy="38" rx="3.6" ry="4.6" fill="${OL}"/><circle cx="69.4" cy="36.4" r="1.4" fill="#fff"/><path d="M28 62c8 10 24 10 32 0-6-2-14 8-32 0z" fill="#ffc400" ${st(2.5)}/><circle cx="64" cy="47" r="3.5" fill="#ff8fab" opacity=".6"/>${shine(38,58,4,8,-30)}`,
 teddy:`<circle cx="30" cy="22" r="10" fill="#c0803f" ${st()}/><circle cx="70" cy="22" r="10" fill="#c0803f" ${st()}/><circle cx="30" cy="22" r="5" fill="#f0d2a8"/><circle cx="70" cy="22" r="5" fill="#f0d2a8"/><ellipse cx="26" cy="70" rx="8" ry="11" fill="#c0803f" ${st()} transform="rotate(25 26 70)"/><ellipse cx="74" cy="70" rx="8" ry="11" fill="#c0803f" ${st()} transform="rotate(-25 74 70)"/><ellipse cx="50" cy="76" rx="22" ry="19" fill="#c0803f" ${st()}/><ellipse cx="50" cy="78" rx="12" ry="10" fill="#f0d2a8"/><ellipse cx="36" cy="92" rx="10" ry="6.5" fill="#c0803f" ${st()}/><ellipse cx="64" cy="92" rx="10" ry="6.5" fill="#c0803f" ${st()}/><circle cx="50" cy="40" r="22" fill="#c0803f" ${st()}/><ellipse cx="50" cy="48" rx="10" ry="8" fill="#f0d2a8"/><circle cx="42" cy="38" r="3.6" fill="${OL}"/><circle cx="58" cy="38" r="3.6" fill="${OL}"/><circle cx="43.2" cy="36.8" r="1.3" fill="#fff"/><circle cx="59.2" cy="36.8" r="1.3" fill="#fff"/><ellipse cx="50" cy="45" rx="4" ry="3" fill="${OL}"/><path d="M46 51q4 3 8 0" fill="none" stroke="${OL}" stroke-width="2" stroke-linecap="round"/><path d="M42 61l8 4 8-4v8l-8-4-8 4z" fill="#ef4444" ${st(2)}/>`,
 book:`<g transform="rotate(-6 50 52)"><rect x="25" y="16" width="54" height="72" rx="6" fill="#fff" ${st()}/><rect x="20" y="14" width="54" height="72" rx="6" fill="#2f80ed" ${st()}/><rect x="21" y="15" width="10" height="70" rx="4" fill="#1f5fb8"/><rect x="36" y="27" width="30" height="16" rx="4" fill="#fff" ${st(2)}/><path d="M41 33h20M41 38h14" stroke="${OL}" stroke-width="2" stroke-linecap="round"/><path d="M51 54l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffd93d" ${st(2)}/></g>`,
 kite:`<path d="M50 8L80 42L50 80L20 42Z" fill="#ff6b57" ${st()}/><path d="M50 8L80 42H50z" fill="#ffd93d"/><path d="M50 42H20L50 80z" fill="#2f80ed"/><path d="M50 8L80 42L50 80L20 42Z" fill="none" ${st()}/><path d="M50 8V80M20 42H80" stroke="${OL}" stroke-width="2"/><path d="M50 80q-8 8 0 12t-2 8" fill="none" stroke="${OL}" stroke-width="2"/>`
};
const art=(k,cls='')=>`<svg class="art ${cls}" viewBox="0 0 100 100" aria-hidden="true">${ART[k]}</svg>`;
/* v4: drawings for LOOK 1 Unit 1 and Unit 2 words */
Object.assign(ART,{
 bag:`<path d="M34 34c0-14 32-14 32 0" fill="none" ${st(5)}/><rect x="18" y="32" width="64" height="56" rx="14" fill="#ff6b57" ${st()}/><rect x="28" y="56" width="44" height="22" rx="7" fill="#ffb3a7" ${st(2.5)}/><path d="M18 50h64" stroke="${OL}" stroke-width="2.5"/><circle cx="50" cy="50" r="4" fill="#ffd93d" ${st(2)}/>${shine(28,42,4,7)}`,
 board:`<path d="M30 82l-8 12M70 82l8 12" ${st(4)}/><rect x="10" y="14" width="80" height="64" rx="6" fill="#c0803f" ${st()}/><rect x="17" y="21" width="66" height="50" rx="3" fill="#2f7d5b"/><path d="M26 34h22M26 44h34M26 54h16" stroke="#e9fff4" stroke-width="3" stroke-linecap="round" opacity=".85"/><rect x="62" y="64" width="14" height="5" rx="2" fill="#fff" ${st(1.5)}/>`,
 chair:`<rect x="26" y="10" width="48" height="40" rx="8" fill="#ffa94d" ${st()}/><path d="M32 22h36" stroke="#ffd3a1" stroke-width="5" stroke-linecap="round"/><rect x="20" y="50" width="60" height="12" rx="5" fill="#e07f00" ${st()}/><path d="M28 62v28M72 62v28" ${st(6)}/>`,
 crayon:`<g transform="rotate(-35 50 50)"><path d="M26 40h46v20H26z" fill="#8b5cf6" ${st()}/><path d="M72 40l18 10-18 10z" fill="#c4b5fd" ${st()}/><path d="M84 47l6 3-6 3z" fill="#5b21b6"/><rect x="12" y="40" width="14" height="20" rx="4" fill="#6d28d9" ${st()}/><path d="M36 42v16M62 42v16" stroke="#fff" stroke-width="2.5" opacity=".8"/></g>`,
 desk:`<path d="M24 54v36M76 54v36" ${st(6)}/><rect x="10" y="40" width="80" height="14" rx="5" fill="#d08a4a" ${st()}/><rect x="58" y="54" width="24" height="18" rx="3" fill="#b06f32" ${st(2.5)}/><circle cx="70" cy="63" r="2.5" fill="${OL}"/><rect x="24" y="30" width="22" height="10" rx="2" fill="#2f80ed" ${st(2)}/>`,
 eraser:`<g transform="rotate(-12 50 50)"><rect x="18" y="34" width="64" height="32" rx="8" fill="#ff9aa2" ${st()}/><path d="M50 34h24c4 0 8 4 8 8v16c0 4-4 8-8 8H50z" fill="#7cc6ff" ${st()}/><path d="M26 42h16" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></g>`,
 pen:`<g transform="rotate(-40 50 50)"><rect x="14" y="42" width="56" height="16" rx="7" fill="#2f80ed" ${st()}/><path d="M70 43l18 7-18 7z" fill="#f3e2bf" ${st()}/><path d="M84 48.5l4 1.5-4 1.5z" fill="${OL}"/><path d="M22 42v-8h20v8" fill="#1f5fb8" ${st(2.5)}/></g>`,
 pencil:`<g transform="rotate(-40 50 50)"><rect x="18" y="42" width="52" height="16" fill="#ffd93d" ${st()}/><path d="M70 42l18 8-18 8z" fill="#f3d3a0" ${st()}/><path d="M83 47.6l5 2.4-5 2.4z" fill="${OL}"/><rect x="8" y="42" width="12" height="16" rx="4" fill="#ff8fab" ${st()}/><path d="M18 42v16" stroke="#9aa5b1" stroke-width="5"/><path d="M28 50h38" stroke="#e6b400" stroke-width="3"/></g>`,
 pencil_case:`<rect x="12" y="34" width="76" height="40" rx="18" fill="#10b981" ${st()}/><path d="M22 40h56" stroke="${OL}" stroke-width="2.5" stroke-dasharray="4 4"/><path d="M72 36l8-10" ${st(3)}/><circle cx="81" cy="24" r="4" fill="#ffd93d" ${st(2)}/><path d="M24 30l6-14 4 2-5 14" fill="#ffd93d" ${st(2)}/>${shine(26,52,5,8,-60)}`,
 poster:`<path d="M50 6v10" ${st(3)}/><circle cx="50" cy="6" r="3" fill="#ef4444" ${st(1.5)}/><rect x="18" y="16" width="64" height="78" rx="4" fill="#fff" ${st()}/><circle cx="50" cy="44" r="16" fill="#ffd93d" ${st(2.5)}/><path d="M26 82l14-18 10 10 8-8 16 16z" fill="#38b26b" ${st(2)}/>`,
 ruler:`<g transform="rotate(-20 50 50)"><rect x="8" y="38" width="84" height="22" rx="4" fill="#ffd93d" ${st()}/><path d="M18 38v10M28 38v6M38 38v10M48 38v6M58 38v10M68 38v6M78 38v10" stroke="${OL}" stroke-width="2.5"/></g>`,
 bat:`<g transform="rotate(-38 50 50)"><path d="M14 46h18l50-4c6 0 8 4 8 8s-2 8-8 8l-50-4H14z" fill="#d08a4a" ${st()}/><rect x="6" y="44" width="12" height="12" rx="4" fill="#ef4444" ${st()}/></g><circle cx="78" cy="78" r="10" fill="#fff" ${st()}/><path d="M71 72q7 6 0 13M85 72q-7 6 0 13" fill="none" stroke="#ef4444" stroke-width="2"/>`,
 doll:`<path d="M30 92c0-20 8-34 20-34s20 14 20 34z" fill="#ff8fab" ${st()}/><path d="M24 34c0-18 52-18 52 0 0 14-4 28-8 30H32c-4-2-8-16-8-30z" fill="#a0522d" ${st()}/><circle cx="50" cy="38" r="17" fill="${SKIN}" ${st()}/><circle cx="44" cy="38" r="2.4" fill="${OL}"/><circle cx="56" cy="38" r="2.4" fill="${OL}"/><path d="M45 45q5 4 10 0" fill="none" ${st(2)}/><circle cx="40" cy="44" r="3" fill="#ff8fab" opacity=".7"/><circle cx="60" cy="44" r="3" fill="#ff8fab" opacity=".7"/><path d="M34 24q16-10 32 0" fill="#a0522d" ${st(2)}/>`,
 game:`<path d="M20 40c4-8 16-8 30-8s26 0 30 8l8 30c2 10-10 16-16 6l-6-8H34l-6 8c-6 10-18 4-16-6z" fill="#8b5cf6" ${st()}/><path d="M32 46v12M26 52h12" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="64" cy="48" r="4" fill="#ffd93d" ${st(2)}/><circle cx="72" cy="56" r="4" fill="#ff6b57" ${st(2)}/>`,
 marble:`<circle cx="36" cy="58" r="22" fill="#7cc6ff" ${st()}/><path d="M22 52q14 14 28-4" fill="none" stroke="#2f80ed" stroke-width="5" stroke-linecap="round"/>${shine(28,48,4,7)}<circle cx="70" cy="40" r="16" fill="#ff9aa2" ${st()}/><path d="M60 40q10-10 20 4" fill="none" stroke="#e0505a" stroke-width="4" stroke-linecap="round"/>${shine(64,34,3,5)}<circle cx="72" cy="76" r="11" fill="#8ee3a0" ${st()}/>`,
 plane:`<path d="M10 56c0-6 8-10 20-10h44l14-14c4-2 6 0 6 4l-4 20c0 4-4 6-8 6H22c-8 0-12-2-12-6z" fill="#fff" ${st()}/><path d="M40 52l12-24c2-3 8-3 8 0l-6 24z" fill="#2f80ed" ${st()}/><path d="M42 60l10 18c2 3 8 3 8 0l-4-18z" fill="#2f80ed" ${st()}/><circle cx="26" cy="52" r="3" fill="#7cc6ff"/><circle cx="36" cy="52" r="3" fill="#7cc6ff"/><path d="M10 56h10" stroke="#ef4444" stroke-width="3"/>`,
 train:`<rect x="14" y="30" width="44" height="44" rx="6" fill="#ef4444" ${st()}/><rect x="22" y="38" width="16" height="14" rx="3" fill="#bfe3ff" ${st(2)}/><path d="M58 46h22c4 0 8 4 8 8v20H58z" fill="#ffd93d" ${st()}/><rect x="66" y="30" width="10" height="16" fill="${OL}"/><circle cx="71" cy="22" r="6" fill="#e5e7eb" ${st(2)}/><circle cx="28" cy="80" r="9" fill="#4b3a2e"/><circle cx="72" cy="80" r="9" fill="#4b3a2e"/><circle cx="28" cy="80" r="3.5" fill="#fff"/><circle cx="72" cy="80" r="3.5" fill="#fff"/>`
});
/* v14: pictures for every word of the built-in units (people, places, school subjects) */
const kidA=(x,y,s,hair,shirt,opt={})=>{const o=st(2.6);let g=`<g transform="translate(${x} ${y}) scale(${s})">`;
 g+=`<path d="M-17 46c0-18 7-27 17-27s17 9 17 27z" fill="${shirt}" ${o}/>`;
 if(opt.dress)g+=`<path d="M-15 30l-8 18h46l-8-18z" fill="${shirt}" ${o}/>`;
 if(opt.tie)g+=`<path d="M0 21l-3 4 3 13 3-13z" fill="#ef4444" ${st(1.8)}/>`;
 if(opt.pig)g+=`<circle cx="-18" cy="-2" r="7" fill="${hair}" ${o}/><circle cx="18" cy="-2" r="7" fill="${hair}" ${o}/>`;
 if(opt.long)g+=`<path d="M-17 -4c-2 14-2 22-6 28h46c-4-6-4-14-6-28z" fill="${hair}" ${o}/>`;
 g+=`<circle cx="0" cy="0" r="16" fill="${SKIN}" ${o}/>`;
 g+=opt.bald?'':`<path d="M-16 -2c-2-14 8-20 16-20s18 6 16 20c-6-8-12-10-16-6-6-6-12-2-16 6z" fill="${hair}" ${st(2.2)}/>`;
 g+=`<circle cx="-5.5" cy="2" r="2.2" fill="${OL}"/><circle cx="5.5" cy="2" r="2.2" fill="${OL}"/><path d="M-4.5 8q4.5 4 9 0" fill="none" ${st(2)}/><circle cx="-10" cy="7" r="2.6" fill="#ff8fab" opacity=".7"/><circle cx="10" cy="7" r="2.6" fill="#ff8fab" opacity=".7"/>`;
 if(opt.glass)g+=`<circle cx="-5.5" cy="2" r="5" fill="none" ${st(1.8)}/><circle cx="5.5" cy="2" r="5" fill="none" ${st(1.8)}/><path d="M-0.5 2h1" ${st(1.8)}/>`;
 if(opt.mus)g+=`<path d="M-6 6.5q6-3 12 0q-6 3-12 0z" fill="${hair}" ${st(1.4)}/>`;
 if(opt.bow)g+=`<path d="M8 -16l8-5v10zM8 -16l-1 9 9-4z" fill="#ff6b9d" ${st(1.8)}/>`;
 return g+`</g>`};
Object.assign(ART,{
 boy:kidA(50,40,1.25,'#8a5a2b','#4aa3f0'),
 girl:`${kidA(50,40,1.25,'#c0622b','#ff8fab',{pig:1,dress:1,bow:1})}`,
 man:kidA(50,36,1.3,'#4b3a2e','#38b26b',{mus:1,tie:1}),
 woman:kidA(50,36,1.3,'#7a3d1a','#8b5cf6',{long:1}),
 student:`<path d="M30 58h-6v26h12z" fill="#ef4444" ${st(2.5)}/>${kidA(50,40,1.2,'#4b3a2e','#ffd93d')}<path d="M37 64l-3 22M63 64l3 22" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/><rect x="40" y="70" width="20" height="16" rx="2" fill="#4aa3f0" ${st(2.2)}/><path d="M50 70v16" ${st(1.6)}/>`,
 teacher:`<rect x="58" y="12" width="36" height="28" rx="3" fill="#2f6f5a" ${st(2.5)}/><path d="M64 22h10M64 30h20" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>${kidA(38,44,1.15,'#8a5a2b','#ff9f1c',{glass:1,long:1})}<path d="M56 70l22-30" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/>`,
 friend:`${kidA(30,46,.95,'#8a5a2b','#4aa3f0')}${kidA(70,46,.95,'#c0622b','#ff8fab',{pig:1})}<path d="M44 76q6 6 12 0" fill="none" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/><path d="M50 22c-3-5-11-3-8 4l8 7 8-7c3-7-5-9-8-4z" fill="#ef4444" ${st(2)}/>`,
 classmate:`${kidA(30,40,.9,'#4b3a2e','#ffd93d',{tie:1})}${kidA(70,40,.9,'#7a3d1a','#ffd93d',{long:1,tie:1})}<rect x="8" y="70" width="84" height="12" rx="3" fill="#d08a4a" ${st(2.5)}/><path d="M16 82v12M84 82v12" ${st(3)}/><rect x="22" y="63" width="16" height="7" rx="1.5" fill="#4aa3f0" ${st(1.8)}/><rect x="62" y="63" width="16" height="7" rx="1.5" fill="#ef4444" ${st(1.8)}/>`,
 museum:`<path d="M10 34L50 12l40 22z" fill="#f2d7a8" ${st()}/><rect x="12" y="34" width="76" height="8" fill="#e8c78a" ${st(2.5)}/><g fill="#fff4dc" ${st(2.5)}><rect x="18" y="42" width="9" height="34"/><rect x="34" y="42" width="9" height="34"/><rect x="57" y="42" width="9" height="34"/><rect x="73" y="42" width="9" height="34"/></g><rect x="10" y="76" width="80" height="8" fill="#e8c78a" ${st(2.5)}/><rect x="6" y="84" width="88" height="8" rx="2" fill="#d8b277" ${st(2.5)}/><circle cx="50" cy="26" r="4.5" fill="#ffd93d" ${st(2)}/><path d="M46 76v-18a4 4 0 0 1 8 0v18z" fill="#8a5a2b" ${st(2)}/>`,
 dinosaur:`<path d="M20 74c-8 0-14-4-14-8 6 2 12 0 16-4 6-16 18-22 32-22 8 0 12-6 12-14 0-8 6-14 14-14s12 6 12 12c0 6-4 10-10 10h-4c0 10-2 18-6 24l4 22h-10l-4-14c-6 4-14 6-22 6l2 8H32l-2-10c-4 2-6 4-10 4z" fill="#7ccf5a" ${st()}/><circle cx="84" cy="16" r="2.6" fill="${OL}"/><path d="M86 24q-4 2-8 0" fill="none" ${st(2)}/><path d="M44 42l4-8 4 6 4-8 4 7" fill="#ffd93d" ${st(2)}/><circle cx="46" cy="58" r="3" fill="#4fae3a"/><circle cx="58" cy="54" r="2.4" fill="#4fae3a"/><path d="M62 56l8 6" ${st(2.5)}/>`,
 trip:`<rect x="8" y="34" width="76" height="40" rx="8" fill="#ffc93a" ${st()}/><path d="M84 46h4c3 0 4 2 4 4v20c0 2-2 4-4 4h-4z" fill="#ffc93a" ${st(2.5)}/><g fill="#bfe3ff" ${st(2.2)}><rect x="16" y="42" width="14" height="12" rx="2"/><rect x="36" y="42" width="14" height="12" rx="2"/><rect x="56" y="42" width="14" height="12" rx="2"/></g><path d="M12 62h70" stroke="#e0952c" stroke-width="3"/><circle cx="26" cy="76" r="8" fill="#4b3a2e" ${st(2)}/><circle cx="68" cy="76" r="8" fill="#4b3a2e" ${st(2)}/><circle cx="26" cy="76" r="3" fill="#fff"/><circle cx="68" cy="76" r="3" fill="#fff"/><rect x="24" y="22" width="36" height="12" rx="3" fill="#ff8fab" ${st(2.2)}/><path d="M18 34l6-8h36l6 8" fill="none" ${st(2)}/>`,
 art:`<path d="M48 14C24 14 10 32 10 50c0 20 16 34 34 34 8 0 10-6 6-12-3-5 0-10 6-10h10c12 0 22-6 22-20C88 26 70 14 48 14z" fill="#f3d6a4" ${st()}/><circle cx="60" cy="72" r="0" /><circle cx="30" cy="40" r="7" fill="#ef4444" ${st(2)}/><circle cx="48" cy="28" r="7" fill="#ffd93d" ${st(2)}/><circle cx="68" cy="32" r="7" fill="#4aa3f0" ${st(2)}/><circle cx="28" cy="60" r="7" fill="#38b26b" ${st(2)}/><path d="M54 92l26-40c2-3 7-1 6 3L66 94z" fill="#d08a4a" ${st(2.2)}/><path d="M80 52l8-12c2-2 5 0 4 2l-6 13z" fill="#8b5cf6" ${st(2.2)}/>`,
 computers:`<rect x="12" y="14" width="76" height="52" rx="6" fill="#5b6b8a" ${st()}/><rect x="19" y="21" width="62" height="38" rx="3" fill="#7cc6ff"/><path d="M26 50l12-12 8 8 10-14 18 18z" fill="#38b26b"/><circle cx="34" cy="30" r="5" fill="#ffd93d"/><path d="M42 66l-4 10h24l-4-10z" fill="#9aa5bd" ${st(2.5)}/><rect x="18" y="80" width="64" height="10" rx="3" fill="#e5e7eb" ${st(2.5)}/><path d="M26 85h48" stroke="#9aa5bd" stroke-width="2.4" stroke-dasharray="4 3"/>`,
 english:`<path d="M10 22c14-6 28-4 40 4v62c-12-8-26-10-40-4z" fill="#fff" ${st()}/><path d="M90 22c-14-6-28-4-40 4v62c12-8 26-10 40-4z" fill="#fff" ${st()}/><path d="M10 22v62M90 22v62" ${st()}/><path d="M22 66l8-26 8 26M25.5 57h9" fill="none" stroke="#ef4444" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M63 40v26M63 58a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" fill="none" stroke="#4aa3f0" stroke-width="4.5" stroke-linecap="round"/><path d="M18 74q12-4 24 0M58 74q12-4 24 0" stroke="#c9b48a" stroke-width="2.4" fill="none"/>`,
 gym:`<circle cx="38" cy="54" r="26" fill="#ff8a3d" ${st()}/><path d="M12 54h52M38 28v52M20 36q18 18 0 36M56 36q-18 18 0 36" fill="none" ${st(2.4)}/>${shine(28,42,4,7)}<path d="M66 20h20l-4 14c-1 4-4 6-8 6h-2c-4 0-7-3-7-7z" fill="#e5e7eb" ${st(2.5)}/><circle cx="74" cy="32" r="4" fill="#9aa5bd"/><path d="M68 24q-10 0-10 20" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>`,
 math:`<rect x="10" y="14" width="80" height="72" rx="10" fill="#2f6f5a" ${st()}/><g stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M30 28v16M22 36h16"/><path d="M62 36h16"/><path d="M24 62l12 12M36 62l-12 12"/><path d="M62 64h16M62 72h16"/></g><circle cx="70" cy="28" r="0"/>`,
 music:`<path d="M34 72V26l44-10v46" fill="none" ${st(4.5)}/><path d="M34 26l44-10v12l-44 10z" fill="${OL}"/><ellipse cx="25" cy="72" rx="11" ry="8" fill="#8b5cf6" ${st()} transform="rotate(-20 25 72)"/><ellipse cx="69" cy="62" rx="11" ry="8" fill="#ff6b9d" ${st()} transform="rotate(-20 69 62)"/><path d="M12 40q4-6 8 0M84 82q4-6 8 0" fill="none" stroke="#ffc93a" stroke-width="3" stroke-linecap="round"/>`,
 reading:`${kidA(50,34,1.05,'#8a5a2b','#4aa3f0')}<path d="M14 62c12-6 24-4 36 4v24c-12-8-24-10-36-4z" fill="#fff" ${st()}/><path d="M86 62c-12-6-24-4-36 4v24c12-8 24-10 36-4z" fill="#fff" ${st()}/><path d="M22 72q10-3 20 2M58 74q10-5 20-2M22 79q10-3 20 2M58 81q10-5 20-2" stroke="#c9b48a" stroke-width="2.2" fill="none"/><circle cx="12" cy="66" r="5" fill="${SKIN}" ${st(2)}/><circle cx="88" cy="66" r="5" fill="${SKIN}" ${st(2)}/>`,
 science:`<path d="M38 12h24M42 12v26L18 80c-3 6 1 10 7 10h50c6 0 10-4 7-10L58 38V12" fill="#e8f6ff" ${st()}/><path d="M28 66h44l10 14c3 6-1 10-7 10H25c-6 0-10-4-7-10z" fill="#38d39f" ${st(2.5)}/><circle cx="40" cy="76" r="4" fill="#fff" opacity=".8"/><circle cx="56" cy="80" r="3" fill="#fff" opacity=".8"/><circle cx="62" cy="52" r="3.5" fill="#7cf0c7" ${st(1.6)}/><circle cx="54" cy="40" r="2.6" fill="#7cf0c7" ${st(1.4)}/><circle cx="72" cy="22" r="6" fill="#ffd93d" ${st(2)}/><circle cx="82" cy="34" r="4" fill="#ff8fab" ${st(2)}/>`
});

/* v21 CEFR art: Movers animals (A1) and Flyers adventure words (A2) */
Object.assign(ART,{
 dolphin:`<path d="M10 62c10-22 34-34 58-28l10-12c2-2 5-1 4 2l-3 14c8 5 13 12 13 18-10-2-16 0-22 4-14 8-34 10-48 4l-8 10c-2 2-5 1-4-2l3-10c-2 1-3 1-3 0z" fill="#5fb6e8" ${st()}/><path d="M24 66c12 6 30 6 44-2" fill="none" stroke="#e8f6ff" stroke-width="5" stroke-linecap="round"/><path d="M48 36l-6-12c-1-3 2-4 4-2l10 12" fill="#5fb6e8" ${st(2.5)}/><circle cx="74" cy="44" r="2.6" fill="${OL}"/><path d="M84 52q4 2 8 1" fill="none" ${st(2)}/>`,
 kangaroo:`<path d="M30 92c-6 0-8-4-4-6l14-4c-6-8-8-20-4-30 4-12 14-18 22-18l4-14c1-4 6-4 6 0l-1 12 6-10c2-3 6-1 5 2l-6 12c6 4 8 10 6 14l-8 4 2 14c8 6 10 14 8 22l10 2c4 1 3 4 0 4H50c-8 0-12-2-14-6z" fill="#d9925a" ${st()}/><path d="M48 66c4 6 12 8 16 2" fill="#f3c99a" ${st(2.4)}/><circle cx="68" cy="40" r="2.6" fill="${OL}"/><circle cx="78" cy="46" r="2.4" fill="${OL}"/><path d="M14 86c4-14 10-22 20-24" fill="none" stroke="#d9925a" stroke-width="9" stroke-linecap="round"/><path d="M14 86c4-14 10-22 20-24" fill="none" ${st(2)} opacity=".0"/>`,
 panda:`<circle cx="28" cy="24" r="11" fill="${OL}"/><circle cx="72" cy="24" r="11" fill="${OL}"/><ellipse cx="50" cy="74" rx="30" ry="20" fill="#fff" ${st()}/><circle cx="50" cy="44" r="28" fill="#fff" ${st()}/><ellipse cx="38" cy="44" rx="8" ry="10" fill="${OL}" transform="rotate(-20 38 44)"/><ellipse cx="62" cy="44" rx="8" ry="10" fill="${OL}" transform="rotate(20 62 44)"/><circle cx="39" cy="43" r="2.6" fill="#fff"/><circle cx="61" cy="43" r="2.6" fill="#fff"/><ellipse cx="50" cy="56" rx="5" ry="3.5" fill="${OL}"/><path d="M46 62q4 3 8 0" fill="none" ${st(2)}/><ellipse cx="26" cy="78" rx="9" ry="12" fill="${OL}"/><ellipse cx="74" cy="78" rx="9" ry="12" fill="${OL}"/><path d="M76 66l10-20" stroke="#5cc84a" stroke-width="5" stroke-linecap="round"/><path d="M84 52l8-4M82 56l8 2" stroke="#5cc84a" stroke-width="3.5" stroke-linecap="round"/>`,
 parrot:`<path d="M50 90l-8-22h16z" fill="#2f80ed" ${st(2.5)}/><path d="M34 70c-6-20 0-44 18-50 14-4 26 6 26 20 0 20-14 34-30 36z" fill="#ef4444" ${st()}/><path d="M40 66c4-10 14-16 24-14-2 10-12 18-24 14z" fill="#ffd93d" ${st(2.5)}/><path d="M38 70c2-8 8-12 14-12-2 8-6 12-14 12z" fill="#38b26b" ${st(2.5)}/><circle cx="58" cy="32" r="7" fill="#fff" ${st(2.2)}/><circle cx="59" cy="32" r="3" fill="${OL}"/><path d="M70 34c10 0 14 8 10 16-2-4-6-6-10-6z" fill="#ffd93d" ${st(2.5)}/><path d="M30 90h40" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>`,
 shark:`<path d="M8 58c14-14 36-22 60-18l6-22c1-3 5-3 6 0l2 24c8 4 12 10 12 14-8 6-20 8-30 8l-6 14c-1 3-5 2-5-1l1-12c-14 0-30-2-40-6l-8 10c-2 2-5 0-4-2l4-10c-2-1-2-2 0-3z" fill="#8aa6bd" ${st()}/><path d="M22 60c20 6 44 6 62 0" fill="none" stroke="#eef4f8" stroke-width="6" stroke-linecap="round"/><circle cx="76" cy="50" r="2.8" fill="${OL}"/><path d="M80 60l3 3 3-3 3 3" fill="none" ${st(1.8)}/><path d="M64 48v8M60 48v8" ${st(2)}/>`,
 whale:`<path d="M10 56c0-18 22-28 46-28 22 0 36 12 36 26 0 16-16 24-38 24-12 0-22-2-30-6l-10 8c-3 2-6 0-4-3l4-10c-3-3-4-7-4-11z" fill="#3f7fcf" ${st()}/><path d="M30 66c16 8 40 8 54-2" fill="none" stroke="#bfe3ff" stroke-width="6" stroke-linecap="round"/><circle cx="72" cy="48" r="3" fill="${OL}"/><path d="M62 28c-2-8 0-14 4-16M66 28c2-8 8-12 12-12M58 28c-6-6-12-6-16-4" fill="none" stroke="#7cc6ff" stroke-width="4" stroke-linecap="round"/>`,
 rocket:`<path d="M50 6c14 10 20 28 18 50H32C30 34 36 16 50 6z" fill="#fff" ${st()}/><circle cx="50" cy="32" r="8" fill="#7cc6ff" ${st(2.5)}/><path d="M32 46L18 66l14-2zM68 46l14 20-14-2z" fill="#ef4444" ${st(2.5)}/><path d="M36 56h28l-4 10H40z" fill="#ef4444" ${st(2.5)}/><path d="M42 68c2 10 6 18 8 22 2-4 6-12 8-22z" fill="#ffc93a" ${st(2.2)}/><path d="M46 68c1 6 3 10 4 12 1-2 3-6 4-12z" fill="#ff8a3d"/>`,
 planet:`<circle cx="50" cy="50" r="26" fill="#c6a8ff" ${st()}/><path d="M30 40q20 8 40-4M28 56q22 8 44-2" fill="none" stroke="#9b7bff" stroke-width="4" stroke-linecap="round"/><ellipse cx="50" cy="54" rx="44" ry="12" fill="none" stroke="#ffc93a" stroke-width="5" transform="rotate(-14 50 54)"/><path d="M8 62c10 6 30 8 50 2" fill="none" ${st(2)} opacity="0"/><circle cx="16" cy="18" r="3" fill="#ffd93d"/><circle cx="86" cy="24" r="2.4" fill="#ffd93d"/><circle cx="82" cy="84" r="2.6" fill="#ffd93d"/>`,
 castle:`<path d="M14 36h14v-8h6v8h8v-8h6v8h4v-8h6v8h8v-8h6v8h14v54H14z" fill="#d9d2c4" ${st()}/><path d="M14 36V22h10v6h6v-6h10v14M60 36V22h10v6h6v-6h10v14" fill="#d9d2c4" ${st()}/><path d="M40 90V68c0-8 20-8 20 0v22z" fill="#8a5a2b" ${st(2.5)}/><rect x="22" y="48" width="8" height="12" rx="4" fill="#4b5a7a"/><rect x="70" y="48" width="8" height="12" rx="4" fill="#4b5a7a"/><path d="M50 36V10" ${st(3)}/><path d="M50 10l16 6-16 6z" fill="#ef4444" ${st(2)}/>`,
 dragon:`<path d="M20 80c-6-12 0-26 14-30l6-16c2-8 10-12 18-10l8-8c2-2 5 0 4 2l-3 8c8 2 14 10 14 18-6 0-10 2-12 6l2 10c10 2 16 10 14 20z" fill="#38b26b" ${st()}/><path d="M42 52c-12-12-28-12-34-6 8 0 12 4 12 8 6-4 14-4 22-2z" fill="#7ccf5a" ${st(2.5)}/><path d="M38 66c6 6 18 8 28 4" fill="#c7f0a6" ${st(2.2)}/><circle cx="64" cy="28" r="3" fill="${OL}"/><path d="M78 36c6-2 10 0 12 4" fill="none" stroke="#ff8a3d" stroke-width="4" stroke-linecap="round"/><path d="M50 26l2-6 4 4 2-6 4 4" fill="#ffd93d" ${st(1.8)}/><path d="M20 80c-8 4-12 10-10 14 6-2 10-6 14-8" fill="#38b26b" ${st(2.5)}/>`,
 tent:`<path d="M50 14L10 84h80z" fill="#ff8a3d" ${st()}/><path d="M50 14L38 84h24z" fill="#ffc93a" ${st(2.5)}/><path d="M50 52l-8 32h16z" fill="#4b3a2e"/><path d="M50 14V6" ${st(3)}/><path d="M50 6l12 4-12 4z" fill="#38b26b" ${st(2)}/><path d="M4 88h92" stroke="#5fa83a" stroke-width="5" stroke-linecap="round"/>`,
 island:`<ellipse cx="50" cy="76" rx="44" ry="12" fill="#7cc6ff" ${st(2.5)}/><path d="M18 74c6-14 58-14 64 0z" fill="#f6d78a" ${st()}/><path d="M54 70c-2-20 0-34 6-42" fill="none" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/><path d="M60 28c-10-10-26-8-30 0 10-4 20-2 30 0zM60 28c4-12 20-14 26-6-10-2-18 0-26 6zM60 28c10-4 24 2 26 12-8-6-18-8-26-12zM60 28c-6 6-8 16-4 24 0-10 2-18 4-24z" fill="#38b26b" ${st(2.2)}/><circle cx="58" cy="32" r="3" fill="#8a5a2b"/><circle cx="64" cy="31" r="3" fill="#8a5a2b"/>`
});
/* v49 drawings the question bank has no clean picture for */
Object.assign(ART,{
 mask:`<path d="M10 46q-6 2-6 10t6 10M90 46q6 2 6 10t-6 10" fill="none" stroke="#2b5f9e" stroke-width="7" stroke-linecap="round"/><path d="M22 28h56q12 0 12 14v16q0 16-16 16h-8q-6 0-9-7-3-6-7-6t-7 6q-3 7-9 7h-8q-16 0-16-16V42q0-14 12-14z" fill="#2f80ed" ${st()}/><path d="M26 36h48q8 0 8 8v10q0 12-11 12-6 0-9-6-4-9-12-9t-12 9q-3 6-9 6-11 0-11-12V44q0-8 8-8z" fill="#c9f0ff" ${st(2.5)}/><path d="M28 44l8-4M27 53l16-9" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
 snorkel:`<path d="M66 12v52q0 18-17 18T32 66" fill="none" stroke="${OL}" stroke-width="19" stroke-linecap="round"/><path d="M66 12v52q0 18-17 18T32 66" fill="none" stroke="#ffcf3f" stroke-width="12.5" stroke-linecap="round"/><path d="M66 10v16" stroke="#ff6b4a" stroke-width="12.5" stroke-linecap="round"/><path d="M20 50q12-6 24 0l-3 16H23z" fill="#3b4252" ${st()}/><path d="M71 40v18" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`,
 model:`<path d="M4 84q8-14 24-12l22 3q8 2 4 7-3 3-14 2 26 4 40-10 8-7 13-2 4 4-3 11-13 14-34 15H24z" fill="${SKIN}" ${st()}/><path d="M30 42h42v32H30z" fill="#fff3d6" ${st()}/><path d="M24 44l27-24 27 24z" fill="#ef4444" ${st()}/><rect x="45" y="55" width="12" height="19" rx="2" fill="#8a5a2b" ${st(2.2)}/><rect x="34" y="50" width="8" height="8" fill="#7cc6ff" ${st(2)}/><rect x="61" y="50" width="8" height="8" fill="#7cc6ff" ${st(2)}/>`,
 pig_pen:`<ellipse cx="50" cy="84" rx="46" ry="12" fill="#8fd16a" ${st(2.5)}/><g fill="#ffb3c4" ${st(2.6)}><ellipse cx="50" cy="52" rx="25" ry="19"/><path d="M34 30l-3-12 13 6zM66 30l3-12-13 6z"/><circle cx="50" cy="40" r="17"/><ellipse cx="50" cy="45" rx="8" ry="6" fill="#ff8fab"/></g><g fill="${OL}"><circle cx="43" cy="35" r="2.4"/><circle cx="57" cy="35" r="2.4"/><circle cx="47" cy="45" r="1.6"/><circle cx="53" cy="45" r="1.6"/></g><g fill="#c98a4b" ${st(2.6)}><rect x="4" y="58" width="92" height="8" rx="2"/><rect x="4" y="74" width="92" height="8" rx="2"/>${[8,29,50,71,92].map(x=>`<path d="M${x-5} 52l5-6 5 6v38H${x-5}z"/>`).join('')}</g>`,
 take_photos:`${kidA(50,38,1.28,'#c0622b','#ff8fab',{long:1,dress:1,bow:1})}<g ${st(2.6)}><path d="M34 82q-6-10 4-14M66 82q6-10-4-14" fill="none" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/><path d="M34 58h8l3-6h11l3 6h8q4 0 4 4v17q0 4-4 4H34q-4 0-4-4V62q0-4 4-4z" fill="#4b5a7a"/><circle cx="50" cy="70" r="9" fill="#c9ecff"/><circle cx="50" cy="70" r="4" fill="#2b3a5a"/></g><path d="M78 40l6-6M82 50h9M76 32l1-9" stroke="#ffcf3f" stroke-width="4.5" stroke-linecap="round"/>`
});
/* one spelling, two meanings: the other words of the lesson say which one is meant (the pen of a farm) */
const SENSE=[['pen','pig_pen',/^(farmer|sheep|cow)$/]];
/* ===== v4 content layer: one schema for any LOOK unit, read by every game ===== */
const W2K={'teddy bear':'teddy','teddy':'teddy'};
const PALC=[['#ffd166','#e09a12'],['#7cc6ff','#2f80ed'],['#ff9aa2','#e0505a'],['#8ee3a0','#2fa45a'],['#c6a8ff','#7c4ddb'],['#ffb86b','#e07a12'],['#7fe0d6','#1c9a8e']];
const hsh=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const slug=w=>String(w).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')||'w';
/* a picture card for words that have no drawing yet: lit paper tile with the word */
/* Text card for a word with no drawing. A long phrase is wrapped onto up to 3 lines at word breaks (the split with the biggest letters that
   still fits the card), and a long single word shrinks a little instead of being squashed flat: either way the label stays readable. */
function cardLines(t){const ws=t.split(/\s+/).filter(Boolean);if(t.length<=8||ws.length<2)return [t];
 let best=[t],bs=0;const fsOf=ls=>{const m=Math.max(...ls.map(x=>x.length));return Math.max(13,Math.min(36,76/(m*.52),[36,25,19][ls.length-1]))};
 const cuts=(i,k)=>k===1?[[ws.slice(i).join(' ')]]:ws.slice(i+1,ws.length-k+2).flatMap((_,j)=>cuts(i+1+j,k-1).map(r=>[ws.slice(i,i+1+j).join(' '),...r]));
 for(let k=1;k<=Math.min(3,ws.length);k++)for(const ls of cuts(0,k)){const f=fsOf(ls);if(f>bs+.01){bs=f;best=ls}}return best}
function cardArt(w){const [a,b]=PALC[hsh(w)%PALC.length];const t=String(w);const ls=cardLines(t);const n=t.length;
 let fs,txt,fit='';
 if(ls.length>1){const m=Math.max(...ls.map(x=>x.length));fs=Math.max(13,Math.min(36,76/(m*.52),[36,25,19][ls.length-1]));const lh=fs*1.08;
  txt=ls.map((x,i)=>`<tspan x="50" y="${50-(ls.length-1)*lh/2+i*lh+fs*.34}">${esc(x)}</tspan>`).join('')}
 else{fs=n<=3?36:n<=4?33:n<=5?29:n<=6?26:n<=8?22:Math.max(13,Math.min(18,76/(n*.52)));fit=n*fs*.56>76?` textLength="76" lengthAdjust="spacingAndGlyphs"`:'';txt=esc(t)}
 return `<rect x="8" y="12" width="84" height="76" rx="18" fill="${a}" ${st(4)}/><path d="M14 30q0-12 14-12h44" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/><circle cx="78" cy="76" r="5" fill="${b}" opacity=".5"/><circle cx="22" cy="78" r="3.5" fill="${b}" opacity=".45"/><text x="50" y="${58+fs*.12}" text-anchor="middle" font-family="'Patrick Hand','Baloo 2',cursive" font-weight="400" font-size="${fs}" fill="${OL}"${fit}>${txt}</text>`}
const LBL={};
/* pictures of the course words: hub/img/words/<slug>.webp (picked from the question bank and checked by eye, one picture = one word).
   A word that is not here and has no drawing above is asked by ear only. */
const PICS=new Set('alligator ant bear brother cat climb draw elbow fan fork fruit goodbye gorilla hello hungry igloo jacket jet kangaroo king mouse net nut octopus olive paint panda peach play quilt rain sad shorts sister sit_down soap stand_up tea thank_you thirsty van vest web wolf yacht yo_yo chicken_food happy_child hot_child job work apple arc arm armchair art aunt baby bag balcony ball balloon banana baseball basketball bat bath bathroom beach beach_ball beans bed bedroom bee big bike bin bird birthday birthday_cake birthday_party black board boat body book bookcase boots borrow bounce box boy bread breathe bright bring_an_umbrella bucket bug build builder building_bricks burger bus cabinet cake camera candy car carrot cartoon catch chair cheese chicken children class clean clock cloudy cold come_home computer computers cool cousin cow crab crayon crocodile cube cup cute dad dance desk different dining_room dinosaur dirty do_homework doctor dog doll donkey door dot dress drink drive duck ear easy eat eat_breakfast eat_dinner eat_lunch egg elephant enjoy eraser eye face famous farmer fast favorite festival find fish flag flippers floor flower fly_a_kite food foot forget fox fries frog fun funny game gang garden get get_dressed get_to_school get_up giraffe girl glass gloves go_through go_to_bed goat grandma grandpa grapes great grow grown_up guitar hair hand happy hat head healthy helicopter help hippo hit hockey hold home homework horse hot house huge hurt ice_cream insect inside jam jeans jellyfish jug juice jump kick kind kitchen kite kiwi lamp leg lemon lemonade library lion lip listen_to_music little living_room look_up loud love lunch make_a_cake man mango map marble markers math me middle milk mirror mom money monkey month mop motorcycle mouth museum music naughty new nod nose ocean old outside owner paint_a_picture pants paper park pe pear pen pencil pencil_case pet phone plane play_a_game play_soccer playground plum potato present put put_on_a_scarf queen quiet rabbit rainbow raindrop raining read_a_book reading rhino rice ride_a_bike robot robots rose rug ruler run sand sandcastle sausage scarecrow scary schoolwork science score_goals sheep shell ship shirt shoes shower silly sing sing_a_song sink sit six skateboard skeleton skirt sky sleep slide slow small smart snack snake snowing soccer_player socks sofa spoon stairs stone stop store street student sun sun_hat sunny swim swimming_pool swing t_shirt table tablet take_a_bath talent taxi_driver teacher team teddy_bear tennis terrible that these they this those throw thursday tiger tiny tomato town_center train tray tree truck tube tv umbrella uncle violin wait wall water wear_a_coat window windy woman write_a_story yes yogurt young zebra zoo arms doctor_she ears fantastic feet hands legs ready'.split(' '));
const PICV='49',picUrl=k=>new URL('../img/words/'+k+'.webp?v='+PICV,location.href).href,PRE={};
const wordPic=w=>{const k=slug(w);return PICS.has(k)?k:null};
/* v46 Pre-Starters (children of 5-6 who hardly read): a word may be a small scene, so a heard sentence is answered by its picture alone:
   a colour, a number (1-20), "seven birds", "birds" (several), "blue hat", "don't like milk". */
let PRELIT=false;
const HEXC={red:'#f0442c',blue:'#3f7fe0',green:'#4fbf45',yellow:'#ffd331',pink:'#ff8fb3',orange:'#ff8a1f',purple:'#9b6bff',brown:'#9a5a2b',black:'#2f2a33',white:'#ffffff'};
const WEAR={hat:c=>`<path d="M22 62q2-38 28-38t28 38z" fill="${c}"/><path d="M6 66q6-10 44-10t44 10q-4 12-44 12T6 66z" fill="${c}"/><path d="M23 56q27 9 54 0" fill="none"/>`,
 shirt:c=>`<path d="M32 16L8 32l10 20 11-6v40h42V46l11 6 10-20-24-16q-6 9-18 9t-18-9z" fill="${c}"/>`,
 dress:c=>`<path d="M35 10q3 12 15 12t15-12l8 6-8 24 22 44q-37 12-74 0l22-44-8-24z" fill="${c}"/><path d="M35 40h30" fill="none"/>`,
 socks:c=>`<path d="M12 14h24v40l20 14q8 8 0 15t-16 3L18 72q-6-4-6-12z" fill="${c}"/><path d="M12 25h24" fill="none"/><path d="M50 8h24v40l18 14q8 8 0 15t-16 3L56 62q-6-4-6-10z" fill="${c}"/><path d="M50 19h24" fill="none"/>`,
 skirt:c=>`<path d="M28 18h44v11H28z" fill="${c}"/><path d="M28 29h44l18 52q-40 11-80 0z" fill="${c}"/><path d="M40 31l-7 52M50 31v54M60 31l7 52" fill="none"/>`};
function scene(w){const im=(k,x,y,z)=>`<image class="wpic" href="${picUrl(k)}" x="${x}" y="${y}" width="${z}" height="${z}"/>`,O='stroke="#4b3a2e" stroke-width="3" stroke-linejoin="round"',t=String(w).toLowerCase(),[a,b]=t.split(' ');
 const one=n=>n&&(wordPic(n)||wordPic(n.replace(/s$/,''))),digit=(n,x,y,z)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="'Baloo 2',ui-rounded,system-ui,sans-serif" font-weight="800" font-size="${z}" fill="#4b3a2e">${n}</text>`;
 if(HEXC[t])return `<path d="M50 9c13 0 17 9 26 12s16 14 12 26 5 20-7 29-21 5-31 7-23-2-29-12-17-16-12-28 2-20 12-25 16-9 29-9z" fill="${HEXC[t]}" ${O}/><ellipse cx="38" cy="32" rx="9" ry="6" fill="#fff" opacity=".4"/>`;
 const n=NUMW.indexOf(a);
 if(n>=0&&!b)return `<rect x="6" y="6" width="88" height="88" rx="20" fill="${['#ffd9a8','#c9ecff','#d8f5c8','#ffd0dd','#e6dcff'][n%5]}" ${O}/>`+digit(n,50,70,n>9?54:62);
 if(n>0&&one(b)){const c=n<2?1:n<5?2:n<10?3:4,r=Math.ceil(n/c),z=Math.min(96/c,72/r);let g='';for(let i=0;i<n;i++){const row=Math.floor(i/c),m=Math.min(c,n-row*c);g+=im(one(b),50-m*z/2+(i%c)*z,2+(72-r*z)/2+row*z,z)}return g+`<rect x="33" y="74" width="34" height="25" rx="9" fill="#ffe27a" ${O.replace('3','2')}/>`+digit(n,50,94,22)}
 if(HEXC[a]&&WEAR[b])return `<g ${O}>${WEAR[b](HEXC[a])}</g>`;
 const lk=t.match(/^(don't )?like (.+)$/);if(lk&&one(lk[2])){const no=!!lk[1];return im(one(lk[2]),1,1,70)+`<circle cx="74" cy="74" r="23" fill="${no?'#ff8a7a':'#7ddc6f'}" ${O}/><g fill="#4b3a2e"><circle cx="66" cy="69" r="3"/><circle cx="82" cy="69" r="3"/></g><path d="${no?'M64 86q10-11 20 0':'M63 78q11 12 22 0'}" fill="none" stroke="#4b3a2e" stroke-width="3.4" stroke-linecap="round"/>`}
 if(!b&&!wordPic(t)&&/s$/.test(t)&&one(t))return im(one(t),24,0,52)+im(one(t),0,46,52)+im(one(t),48,46,52);
 const al={chicken:'chicken_food',happy:'happy_child',hot:'hot_child'}[t];return al?im(al,2,2,96):null}
function regWord(o){if(PRELIT&&!o.art){const a=scene(o.word);if(a){o.art=a;o.cat='uncount'}}if(o.art){const k='x_'+slug(o.word);ART[k]=o.art;LBL[k]=o.word;o.k=k;o.drawn=true;return o}
 {const pk=!o.image&&wordPic(o.word);if(pk){const k='p_'+pk;if(!ART[k]){const u=picUrl(pk);PRE[pk]=new Image();PRE[pk].src=u;ART[k]=`<image class="wpic" href="${u}" x="2" y="2" width="96" height="96"/>`}LBL[k]=o.word;o.k=k;o.drawn=true;o.pic=picUrl(pk);return o}}
 let k=W2K[String(o.word).toLowerCase()]||(ART[slug(o.word)]&&!o.image?slug(o.word):null);
 if(!k){k=slug(o.word);if(ART[k]&&o.image)k='u_'+k}
 if(!ART[k])ART[k]=o.image?`<rect x="6" y="6" width="88" height="88" rx="18" fill="#fff" ${st(3)}/><image href="${esc(o.image)}" x="10" y="10" width="80" height="80" preserveAspectRatio="xMidYMid meet"/>`:cardArt(o.word);
 LBL[k]=o.word;o.k=k;o.drawn=!!(ART[k]&&!/<text /.test(ART[k]));return o}
const hasArt=w=>{if(wordPic(w))return true;const k=W2K[String(w).toLowerCase()]||slug(w);return !!ART[k]&&!/<text /.test(ART[k])};
const label=k=>LBL[k]||String(k).replace(/_/g,' ');
/* built-in units (from the LOOK unit framework sheet) */
const UNITS={
 starters:{id:'starters',book:'Starters',unit:'',title:'Bộ từ gốc của 10 game',titleVi:'Tổng hợp',words:'apple,banana,orange,egg,cake,bread,lemon,cat,ball,duck,teddy bear,book,kite',builtin:1},
 'look1-u1':{id:'look1-u1',book:'LOOK 1',unit:'1',title:'Things for School',titleVi:'Đồ dùng học tập',words:'bag,board,book,chair,crayon,desk,eraser,pen,pencil,pencil case,poster,ruler',patterns:["What's this? It's a {w}.","Is it a {w}? Yes, it is."],grammar:["What's this? – It's a / an …","Is it a…? – Yes, it is. / No, it isn't."],phonics:'Aa, Bb, Cc, Dd'},
 'look1-u2':{id:'look1-u2',book:'LOOK 1',unit:'2',title:'Toys',titleVi:'Đồ chơi',words:'ball,bat,doll,game,kite,marble,plane,teddy bear,train',patterns:["Is this your {w}? Yes, it is.","I've got a {w}."],grammar:["Is this your…? – Yes, it is. / No, it isn't."],phonics:'Ee, Ff, Gg, Hh'},
 'look1-u3':{id:'look1-u3',book:'LOOK 1',unit:'3',title:'People',titleVi:'Con người',words:'boy,girl,man,woman,student,teacher,friend,classmate,museum,dinosaur,trip',patterns:["Who's this? This is my {w}.","Is he a {w}? Yes, he is."],grammar:["Who's this? – This is… / He's… She's…"],phonics:'Ii, Jj, Kk, Ll'},
 'look2-u1':{id:'look2-u1',book:'LOOK 2',unit:'1',title:'Back to School',titleVi:'Trở lại trường',words:'art,computers,English,gym,math,music,reading,science',patterns:["I like {w}.","Do you like {w}? Yes, I do."],grammar:["Do you like…? – Yes, I do. / No, I don't."]}
};
const COLORS=['red','blue','green','yellow','pink','orange','purple','brown','black','white'];
const NUMW=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];

/* v21 CEFR units: A1 Movers and A2 Flyers topics, plus a level tag on every built-in unit */
UNITS['movers-animals']={id:'movers-animals',book:'Movers',unit:'',title:'Sea and wild animals',titleVi:'Động vật',cefr:'a1',words:'dolphin,kangaroo,panda,parrot,shark,whale,dinosaur,duck,cat',patterns:["I can see a {w}.","There is a {w} next to the box.","Can you find the {w}?"]};
UNITS['movers-people']={id:'movers-people',book:'Movers',unit:'',title:'People and places',titleVi:'Người và nơi chốn',cefr:'a1',words:'teacher,student,classmate,friend,museum,trip,man,woman,boy,girl',patterns:["Where is the {w}? It's over there.","Look at the {w}!","Can you see the {w}?"]};
UNITS['flyers-adventure']={id:'flyers-adventure',book:'Flyers',unit:'',title:'Adventure',titleVi:'Phiêu lưu',cefr:'a2',words:'rocket,planet,castle,dragon,tent,island,dinosaur,museum,plane,train',patterns:["Yesterday I saw a {w}.","I'm going to draw a {w} tomorrow."]};
UNITS['flyers-school']={id:'flyers-school',book:'Flyers',unit:'',title:'School life',titleVi:'Đời sống học đường',cefr:'a2',words:'science,computers,music,math,art,English,gym,reading,trip,museum',patterns:["I'm going to study {w} next year.","We had {w} last Monday.","Which do you like more, {w} or art?"]};
/* extra Starters topics: food, colours, numbers (drawn here so every game can use them) */
UNITS.food={id:'food',book:'Starters',unit:'',title:'Food',titleVi:'Đồ ăn',words:'apple,banana,bread,cake,egg,lemon,orange',patterns:["It's {w}.","I've got {w}.","Is it {w}? Yes, it is."]};
(function(){const HEX={red:'#f0442c',blue:'#3f7fe0',green:'#5cc84a',yellow:'#ffd331',pink:'#ff8fb3',orange:'#ff8a1f',purple:'#9b6bff',brown:'#9a5a2b',black:'#2f2a33',white:'#ffffff'};
 const paint=h=>`<rect x="8" y="8" width="84" height="84" rx="20" fill="#fffaf2" stroke="#4b3a2e" stroke-width="4"/><path d="M50 18c10 0 14 8 22 10s14 12 10 22 4 18-6 24-18 4-26 6-20-2-24-10-14-14-10-24 2-18 10-22 14-6 24-6z" fill="${h}" stroke="#4b3a2e" stroke-width="4" stroke-linejoin="round"/><circle cx="80" cy="80" r="5" fill="${h}" stroke="#4b3a2e" stroke-width="3"/><ellipse cx="40" cy="38" rx="8" ry="5" fill="#fff" opacity=".45"/>`;
 UNITS.colors={id:'colors',book:'Starters',unit:'',title:'Colours',titleVi:'Màu sắc',words:Object.keys(HEX).map(c=>({word:c,cat:'uncount',art:paint(HEX[c])})),patterns:["It's {w}.","My ball is {w}.","Is it {w}? Yes, it is."]};
 const PN=['#ffd9a8','#c9ecff','#d8f5c8','#ffd0dd','#e6dcff'];
 const num=n=>{let d='';for(let j=0;j<n;j++){const r=j<5?0:1,c=j%5;d+=`<circle cx="${30+c*10}" cy="${74+r*9}" r="3.6" fill="#ff7a1f"/>`}
  return `<rect x="8" y="8" width="84" height="84" rx="20" fill="${PN[n%5]}" stroke="#4b3a2e" stroke-width="4"/><text x="50" y="${n>4?58:64}" text-anchor="middle" font-family="'Baloo 2','Patrick Hand',sans-serif" font-weight="800" font-size="46" fill="#4b3a2e">${n}</text>${d}`};
 UNITS.numbers={id:'numbers',book:'Starters',unit:'',title:'Numbers',titleVi:'Số đếm',words:NUMW.slice(1,11).map((w,i)=>({word:w,cat:'uncount',art:num(i+1)})),patterns:["It's number {w}.","I can count to {w}.","Is it number {w}? Yes, it is."]};})();
/* normalise anything the menu hands us into one unit object */
function normUnit(raw){const u=Object.assign({},raw||{});if(u.level==='pre_starter')PRELIT=true;let ws=u.words||[];if(typeof ws==='string')ws=ws.split(/[,;\n]/);
 const seen={};u.words=ws.map(x=>typeof x==='string'?{word:x}:Object.assign({},x)).map(o=>{o.word=String(o.word||o.w||'').trim();if(o.image&&!/^(https?:\/\/|data:image\/)/i.test(o.image))o.image='';if(o.audio&&!/^(https?:\/\/|data:audio\/)/i.test(o.audio))o.audio='';return o}).filter(o=>o.word&&!seen[o.word.toLowerCase()]&&(seen[o.word.toLowerCase()]=1)).map((o,_,all)=>{const z=SENSE.find(x=>x[0]===o.word.toLowerCase()&&all.some(y=>x[2].test(y.word)));return z&&!o.art&&!o.image?regWord(Object.assign(o,{art:ART[z[1]],cat:'sense'})):regWord(o)});
 u.patterns=(u.patterns||[]).map(String);let ph=u.phonics||{};if(typeof ph==='string')ph={letters:(ph.match(/\b([A-Z])[a-z]\b/g)||[]).map(x=>x[1].toLowerCase())};if(Array.isArray(ph))ph={pairs:ph};u.phonics={letters:ph.letters||[],pairs:(ph.pairs||[]).filter(p=>Array.isArray(p)&&p.length===2)};
 u.custom=!u.builtin||u.id!=='starters';u.name=[u.book,u.unit&&('Unit '+u.unit),u.title].filter(Boolean).join(' · ');return u}
function readUnit(){let raw=null;
 try{if(window.name&&window.name.slice(0,6)==='{"lf":'){raw=JSON.parse(window.name).lf;if(raw&&typeof raw==='object')raw.lf=1}}catch(e){}
 try{if(!raw&&window.parent!==window&&window.parent.LF&&window.parent.LF.active)raw=window.parent.LF.active()}catch(e){}
 try{if(!raw){const id=new URLSearchParams(location.search).get('unit');if(id&&UNITS[id])raw=UNITS[id]}}catch(e){}
 try{if(!raw){const s=localStorage.getItem('lf_unit');if(s)raw=JSON.parse(s)}}catch(e){}
 return normUnit(raw||UNITS.starters)}
const U=readUnit();
/* v21 CEFR: the house passes ?cefr=pa1|a1|a2. A1 and A2 swap in longer sentence patterns that fit those levels, so sentence games grow with the child. */
const CEFR=(()=>{try{const c=new URLSearchParams(location.search).get('cefr');return ['pa1','a1','a2'].includes(c)?c:'pa1'}catch(e){return 'pa1'}})();
const LVP={a1:["I can see {w}.","There is {w} next to the box.","Where is the {w}? It's under the table.","She has got {w}.","Can you find the {w}?"],
 a2:["Yesterday I saw {w} at the park.","I'm going to draw {w} tomorrow.","Have you ever seen {w}?","Last week we found {w} in the garden.","This {w} is bigger than that one."]};
if(LVP[CEFR]&&!U.cefr&&!['look2-u1'].includes(U.id)&&U.words.every(o=>o.cat!=='uncount'))U.patterns=LVP[CEFR].slice();
U.cefr=CEFR;
/* helpers every game uses */
const isWord=o=>/^[a-z]+$/i.test(o.word);
function words(opt={}){let a=U.words.slice();if(opt.single)a=a.filter(isWord);if(opt.min)a=a.filter(o=>o.word.length>=opt.min);if(opt.max)a=a.filter(o=>o.word.length<=opt.max);if(opt.drawn)a=a.filter(o=>o.drawn);return a}
function fillSentence(o,i=0){const ps=U.patterns.filter(p=>/\{w\}/.test(p));if(!ps.length)return o.word.charAt(0).toUpperCase()+o.word.slice(1)+'!';let p=ps[i%ps.length];
 /* "Is he {w}?" -> "Is he a boy?": add a / an where English needs it, unless the pattern already has one or the word is plural or a school subject */
 if(/\b(is|it's|that's|this is|he|she|it|got|see|saw|seen|draw|found)\s\{w\}/i.test(p)&&!/\b(a|an|the|my|your|his|her)\s\{w\}/i.test(p)&&!/s$/i.test(o.word)&&!/^[A-Z]/.test(o.word)&&o.cat!=='uncount'&&!new Set(['bread','milk','cheese','water','juice','rice','meat','pasta','soup','tea','coffee','money','paper','homework','music','hair','food','fruit','chocolate','lemonade','sugar','salt']).has(o.word.toLowerCase()))p=p.replace('{w}',(/^[aeiou]/i.test(o.word)?'an ':'a ')+'{w}');
 return p.replace('{w}',o.word).replace(/\b([Aa]) (?=[aeiou])/g,'$1n ')}
/* the sentences of this lesson: {o: the word object, s: the sentence, p: its pattern}. Hand-written ones (sentences.js) for the patterns of
   the course; a pattern it does not know is filled the old way; a lesson with no pattern gets a plain sentence that fits the kind of word. */
/* sentences the page sends with the lesson ({w,s,show,ok,bad}, written by hand in Learning Flow): their gap is on the grammar the lesson
   teaches, so it is never chosen by the kit */
/* the picture of a sentence says what the sentence says: "These are my legs" shows two legs, "Three boxes" three, "she" a woman doctor */
const MANY={foot:'feet',man:'men',woman:'women',child:'children'},INPIC=new Set(['eye','shell','drive','build','help','grow','dance','sing','jump','kick','eat','drink','hold']);   /* already several in the picture, or a verb ("drives") */
function sentObj(o,s){if(PRELIT||!o.drawn&&!MANY[o.word])return o;const w=o.word.toLowerCase(),t=' '+s.toLowerCase().replace(/[^a-z' ]/g,' ').replace(/\s+/g,' ')+' ',has=x=>t.includes(' '+x+' ');
 const she=slug(w)+'_she';if(has('she')&&PICS.has(she))return own(o,she,picArt(she));
 const pl=(MANY[w]?[MANY[w]]:/s$/.test(w)&&!/ss$|us$/.test(w)?[]:[w+'s',w+'es']).find(has);if(!pl||INPIC.has(w))return o;
 if(PICS.has(slug(pl)))return own(o,slug(pl),picArt(slug(pl)));if(!o.drawn)return o;
 const n=has('three')?3:2,put=(x,y,z)=>`<svg x="${x}" y="${y}" width="${z}" height="${z}" viewBox="0 0 100 100">${ART[o.k]}</svg>`;
 return own(o,slug(w)+'_x'+n,n>2?put(24,0,52)+put(0,48,52)+put(48,48,52):put(0,2,58)+put(42,40,58))}
const picArt=k=>{if(!PRE[k]){PRE[k]=new Image();PRE[k].src=picUrl(k)}return `<image class="wpic" href="${picUrl(k)}" x="2" y="2" width="96" height="96"/>`};
const own=(o,k,a)=>{ART['s_'+k]=a;return Object.assign({},o,{k:'s_'+k,drawn:true})};
let SENTS=null;const GAPS=new Map(),gapFor=s=>(sents(),GAPS.get(s));
function sents(){if(SENTS)return SENTS;const LS=window.LessonSentences||{BANK:{},plain:()=>null},out=[],seen=new Set(),mine=new Map(U.words.map(o=>[o.word.toLowerCase(),o]));
 const obj=w=>{const k=w.toLowerCase();if(!mine.has(k))mine.set(k,regWord({word:w,extra:1}));return mine.get(k)};
 const add=(w,s,p)=>{if(seen.has(s))return;seen.add(s);out.push({o:sentObj(typeof w==='string'?obj(w):w,s),s,p})};
 const real=U.patterns.filter(p=>/\{w\}/.test(p)&&!U.noPattern),un=new Set(U.words.map(o=>o.word.toLowerCase()));
 real.forEach(p=>{let rows=LS.BANK[p]?LS.BANK[p].concat(LS.BANK[p+'#body']||[]):null;if(!rows){U.words.forEach((o,i)=>{if(U.lf&&!LS.plain(o.word,0))return;add(o,fillSentence(o,U.patterns.indexOf(p)),p)});return}
  if(LS.BANK[p+'#body']){const r=rows.filter(([w])=>un.has(w.toLowerCase()));if(r.length>=3)rows=r}
  rows.forEach(([w,s])=>add(w,s,p))});
 (U.sentences||[]).forEach(x=>{if(x&&x.w&&x.s){add(String(x.w),String(x.s),x.p||'lf');if(x.ok&&x.show&&Array.isArray(x.bad)&&x.bad.length>1)GAPS.set(String(x.s),{full:String(x.s),show:String(x.show),ok:String(x.ok),bad:x.bad.slice(0,2).map(String)})}});
 if(out.length<4&&!PRELIT)U.words.forEach((o,i)=>{const s=LS.plain(o.word,i);if(s)add(o,s,'plain')});
 return SENTS=out}
function sentence(o,i=0){const r=sents().filter(x=>x.o.word.toLowerCase()===o.word.toLowerCase());if(r.length)return r[i%r.length].s;const LS=window.LessonSentences;return LS&&LS.plain(o.word,i)||o.word.charAt(0).toUpperCase()+o.word.slice(1)+'!'}
function audioFor(t){try{const q=String(t).toLowerCase().replace(/[^a-z' ]/g,' ').replace(/\s+/g,' ').trim().replace(/^(the|a|an) /,'');const o=U.words.find(o=>o.audio&&o.word.toLowerCase()===q);return o?o.audio:null}catch(e){return null}}
let noteShown=false;
function contentNote(msg){if(noteShown)return;noteShown=true;try{const t=$('.top');if(!t)return;const n=mk('div','unitchip',`<b>${esc(U.custom?U.name:'Từ gốc')}</b>${msg?`<span>${esc(msg)}</span>`:''}`);t.appendChild(n)}catch(e){}}
/* a game says what it needs; we answer whether the unit can feed it, else it keeps its own built-in content */
/* a game that practises fixed core language (colours, numbers, body parts...) says so when a lesson is loaded */
function core(msg){if(U.custom)contentNote(msg);return null}
function needs(spec){const a=words(spec);const ok=U.custom&&a.length>=(spec.count||4);if(U.custom)contentNote(ok?'':(spec.fallback||'Bài này chưa đủ từ cho game, đang dùng từ gốc'));return ok?a:null}
const CRIT={
 rabbit:{b:'#f3eaff',f:'#ffffff',i:'#ffb3c7',ears:'long',nose:'#ff7aa2'},
 monkey:{b:'#a0673a',f:'#f2cfa3',i:'#f2cfa3',ears:'side',nose:'#5b3a1e',mask:1},
 bear:{b:'#c0803f',f:'#f0d2a8',i:'#f0d2a8',ears:'round',nose:OL,muzzle:1},
 keeper:{b:'#a86a32',f:'#f0d2a8',i:'#f0d2a8',ears:'round',nose:OL,muzzle:1,apron:1},
 mouse:{b:'#b9b9d0',f:'#ececf8',i:'#ffb3c7',ears:'big',nose:'#ff7aa2',whisk:1},
 giraffe:{b:'#ffc94d',f:'#ffe8ad',i:'#e0952c',ears:'giraffe',nose:'#8a5a2b',spots:1,muzzle:1},
 owl:{b:'#35a39b',f:'#dff6f1',i:'#247c76',ears:'tuft',beak:1},
 detective:{b:'#35a39b',f:'#dff6f1',i:'#247c76',ears:'tuft',beak:1,hat:1,glass:1}
};
function ears(c){const o=st(3),b=c.b,i=c.i;switch(c.ears){
 case 'long':return `<g class="earL"><ellipse cx="44" cy="26" rx="10" ry="24" fill="${b}" ${o} transform="rotate(-12 44 26)"/><ellipse cx="44" cy="28" rx="5" ry="16" fill="${i}" transform="rotate(-12 44 28)"/></g><g class="earR"><ellipse cx="76" cy="26" rx="10" ry="24" fill="${b}" ${o} transform="rotate(12 76 26)"/><ellipse cx="76" cy="28" rx="5" ry="16" fill="${i}" transform="rotate(12 76 28)"/></g>`;
 case 'round':return `<circle cx="30" cy="36" r="13" fill="${b}" ${o}/><circle cx="90" cy="36" r="13" fill="${b}" ${o}/><circle cx="30" cy="36" r="7" fill="${i}"/><circle cx="90" cy="36" r="7" fill="${i}"/>`;
 case 'big':return `<circle cx="26" cy="38" r="20" fill="${b}" ${o}/><circle cx="94" cy="38" r="20" fill="${b}" ${o}/><circle cx="26" cy="38" r="12" fill="${i}"/><circle cx="94" cy="38" r="12" fill="${i}"/>`;
 case 'side':return `<circle cx="22" cy="62" r="13" fill="${b}" ${o}/><circle cx="98" cy="62" r="13" fill="${b}" ${o}/><circle cx="22" cy="62" r="7" fill="${i}"/><circle cx="98" cy="62" r="7" fill="${i}"/>`;
 case 'giraffe':return `<path d="M48 32L44 10M72 32l4-22" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M48 32L44 10M72 32l4-22" stroke="${b}" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="10" r="5.5" fill="${i}" ${st(2.5)}/><circle cx="76" cy="10" r="5.5" fill="${i}" ${st(2.5)}/><ellipse cx="24" cy="50" rx="13" ry="6" fill="${b}" ${o} transform="rotate(-20 24 50)"/><ellipse cx="96" cy="50" rx="13" ry="6" fill="${b}" ${o} transform="rotate(20 96 50)"/>`;
 case 'tuft':return c.hat?'':`<path d="M30 42L24 16 47 31zM90 42l6-26-23 15z" fill="${b}" ${o}/>`;
 }return ''}
function critter(k,cls=''){const c=CRIT[k],o=st(3),b=c.b;let s=`<ellipse cx="60" cy="148" rx="30" ry="4" fill="#000" opacity=".14"/><g class="bob">`;
 s+=`<ellipse cx="46" cy="145" rx="11" ry="5" fill="${b}" ${o}/><ellipse cx="74" cy="145" rx="11" ry="5" fill="${b}" ${o}/>`;
 s+=`<path d="M32 145c-6-28 6-49 28-49s34 21 28 49z" fill="${b}" ${o}/>`;
 s+=c.apron?`<path d="M43 106h34v26c0 9-34 9-34 0z" fill="#fff" ${st(2.5)}/><path d="M50 118h20" stroke="#ff8fab" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="110" r="3" fill="#ff6b57"/>`:`<ellipse cx="60" cy="124" rx="16" ry="15" fill="${c.f}"/>`;
 if(c.spots)s+=`<g fill="${c.i}"><circle cx="42" cy="118" r="4"/><circle cx="79" cy="128" r="5"/><circle cx="72" cy="106" r="3"/></g>`;
 s+=`<g class="armL"><path d="M36 108q-14 6-14 22" fill="none" stroke="${OL}" stroke-width="15" stroke-linecap="round"/><path d="M36 108q-14 6-14 22" fill="none" stroke="${b}" stroke-width="9" stroke-linecap="round"/></g>`;
 s+=ears(c)+`<circle cx="60" cy="62" r="36" fill="${b}" ${o}/>`;
 if(c.spots)s+=`<g fill="${c.i}"><circle cx="34" cy="56" r="4"/><circle cx="87" cy="50" r="5"/><circle cx="82" cy="82" r="3.5"/></g>`;
 if(c.mask)s+=`<path d="M60 44c8-10 28-6 28 12 0 18-12 30-28 30S32 74 32 56c0-18 20-22 28-12z" fill="${c.f}" ${st(2.5)}/>`;
 if(c.muzzle)s+=`<ellipse cx="60" cy="79" rx="17" ry="12" fill="${c.f}"/>`;
 if(c.beak)s+=`<circle cx="47" cy="60" r="14" fill="${c.f}"/><circle cx="73" cy="60" r="14" fill="${c.f}"/>`;
 s+=`<g class="eyes"><ellipse cx="47" cy="59" rx="8" ry="9.5" fill="#fff" ${st(2.5)}/><ellipse cx="73" cy="59" rx="8" ry="9.5" fill="#fff" ${st(2.5)}/><circle cx="48" cy="61" r="5" fill="${OL}"/><circle cx="74" cy="61" r="5" fill="${OL}"/><circle cx="50" cy="58.5" r="1.9" fill="#fff"/><circle cx="76" cy="58.5" r="1.9" fill="#fff"/></g>`;
 s+=`<circle cx="35" cy="76" r="6" fill="#ff8fab" opacity=".55"/><circle cx="85" cy="76" r="6" fill="#ff8fab" opacity=".55"/>`;
 s+=`<g class="mouth"><path d="M52 82q8 10 16 0q-8 3-16 0z" fill="#7a2737" ${st(2)}/></g>`;
 s+=c.beak?`<path d="M54 70l6 9 6-9q-6-3-12 0z" fill="#ffb02e" ${st(2)}/>`:`<ellipse cx="60" cy="73" rx="5" ry="3.6" fill="${c.nose}"/>`;
 if(c.whisk)s+=`<path d="M44 74H30M44 78l-13 4M76 74h14M76 78l13 4" stroke="${OL}" stroke-width="1.8" stroke-linecap="round"/>`;
 if(c.hat)s+=`<path d="M32 36c0-16 12-24 28-24s28 8 28 24z" fill="#8a5a2b" ${o}/><path d="M34 30h52" stroke="#ffc93c" stroke-width="5"/><path d="M20 37h80" stroke="${OL}" stroke-width="9" stroke-linecap="round"/><path d="M20 37h80" stroke="#a87444" stroke-width="4" stroke-linecap="round"/>`;
 s+=`<g class="armR"><path d="M84 108q14 6 14 22" fill="none" stroke="${OL}" stroke-width="15" stroke-linecap="round"/><path d="M84 108q14 6 14 22" fill="none" stroke="${b}" stroke-width="9" stroke-linecap="round"/>${c.glass?`<path d="M103 136l7 9" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="131" r="9" fill="#bfe8ff" fill-opacity=".7" ${st(3)}/>`:''}</g>`;
 return `<svg class="critter ${cls}" viewBox="0 0 120 152" aria-hidden="true">${s}</g></svg>`}
$$('.start .who').forEach(w=>w.innerHTML=critter(w.dataset.k,'in'));
let ac=null,muted=false;
/* v31: every effect goes through one bus (soft limiter + a small room), and the bus steps back while the lion speaks */
let bus=null,room=null,talking=0;
function A(){if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{ac=new C()}catch(e){return null}wire(ac)}if(ac.state==='suspended'&&!document.hidden)ac.resume();return ac}
function wire(a){bus=a.createGain();const c=a.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=5;c.attack.value=.004;c.release.value=.16;bus.connect(c);c.connect(a.destination);
 const n=Math.floor(a.sampleRate*.5),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2);room=a.createConvolver();room.buffer=b;const w=a.createGain();w.gain.value=.22;room.connect(w);w.connect(bus)}
function duck(on){talking=on?1:0;if(ac&&bus){const t=ac.currentTime;bus.gain.cancelScheduledValues(t);bus.gain.setTargetAtTime(on?.38:1,t,on?.03:.18)}}
if(window.PetVoice)PetVoice.onstate=duck;
document.addEventListener('visibilitychange',()=>{if(ac){document.hidden?ac.suspend():ac.resume()}});
function note(f,at=0,dur=.15,type='sine',vol=.18,to=0){if(muted)return;const a=A();if(!a)return;const t=a.currentTime+at,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(bus);if(vol>.05)g.connect(room);o.start(t);o.stop(t+dur+.03)}
function noise(at=0,dur=.3,f1=800,f2=3000,vol=.12){if(muted)return;const a=A();if(!a)return;const t=a.currentTime+at,n=Math.floor(a.sampleRate*dur),buf=a.createBuffer(1,n,a.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=buf;const bp=a.createBiquadFilter();bp.type='bandpass';bp.Q.value=1.3;bp.frequency.setValueAtTime(f1,t);bp.frequency.exponentialRampToValueAtTime(f2,t+dur);const g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol*2.6,t+dur*.3);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(bp);bp.connect(g);g.connect(bus);if(vol>.05)g.connect(room);s.start(t);s.stop(t+dur)}
/* a wooden bar: the note plus a short bright knock, the same instrument for every reward */
function bar(f,at=0,vol=.17,dur=.42){note(f,at,dur,'sine',vol);note(f*4,at,.09,'sine',vol*.28);note(f*2,at,dur*.5,'triangle',vol*.16)}
const up=(f,n)=>f*Math.pow(2,n/12);
const SFX={
 tap:()=>bar(740,0,.09,.1),
 pick:()=>{bar(523,0,.12,.14);bar(784,.05,.1,.16)},
 drop:()=>{note(260,0,.15,'sine',.2,120);noise(0,.05,900,300,.05)},
 /* right answers climb with the streak, so a run of them can be heard */
 good:k=>{const n=[0,2,4,5,7][Math.min(4,k||0)];[523,659,784].forEach((f,i)=>bar(up(f,n),i*.075,.17));bar(up(1047,n),.225,.19,.6)},
 /* wrong: two soft low notes, never a buzzer */
 bad:()=>{note(247,0,.2,'sine',.16,220);note(185,.14,.32,'sine',.15,165)},
 boing:()=>{note(170,0,.32,'sine',.2,620);note(340,.03,.22,'sine',.06,900)},
 whoosh:()=>noise(0,.38,350,2400,.1),
 pop:()=>{note(880,0,.07,'sine',.17,380);noise(0,.03,2400,1200,.07)},
 star:()=>[1047,1319,1568,2093].forEach((f,i)=>bar(f,i*.055,.085,.4)),
 coin:()=>{bar(988,0,.1,.12);bar(1319,.08,.12,.4)},
 splash:()=>{noise(0,.45,2400,380,.17);for(let i=0;i<4;i++)note(500+Math.random()*500,.16+i*.07,.07,'sine',.05,900)},
 water:()=>{for(let i=0;i<8;i++)note(500+Math.random()*700,i*.08,.07,'sine',.05,1300)},
 bloom:()=>[392,523,659,784,1047].forEach((f,i)=>bar(f,i*.06,.1)),
 fanfare:()=>{[[523,0],[659,.13],[784,.26],[1047,.42],[784,.62],[1047,.74]].forEach(([f,t])=>{bar(f,t,.17,.5);note(f/2,t,.2,'triangle',.07)});[1319,1568,2093].forEach((f,i)=>bar(f,.9+i*.06,.08,.7))},
 step:()=>note(150,0,.07,'triangle',.12),
 bell:()=>{note(1568,0,.6,'sine',.1);note(2093,.05,.6,'sine',.07)},
 cheer:()=>{noise(0,.9,700,1500,.09);noise(.1,1,1100,1900,.06);for(let i=0;i<9;i++)noise(.1+Math.random()*.8,.03,1500,1100,.06)}
};
/* the quiet sound of each place, made by code; well under the voice, off with the speaker button */
const PLACE={g01:'birds',g02:'waves',g03:'birds',g04:'crowd',g05:'waves',g07:'birds',g08:'under',g09:'night',g10:'cave',g12:'wind',g13:'crowd',g14:'wind',g15:'waves',g16:'birds',g18:'night',g19:'space',g20:'wind',g21:'crowd'}[((window.GAME_PATH||location.pathname).match(/g\d\d/)||[''])[0]];
const AIR={waves:[420,.02,.12],under:[190,.022,.1],cave:[230,.018,.08],wind:[520,.02,.1],crowd:[620,.02,.3],space:[110,.024,.06],birds:[900,.008,.1],night:[700,.008,.1]};
let air=null,airT=0;
function chirp(){const r=Math.random;if(PLACE==='birds'){const f=2100+r()*900;for(let i=0;i<2+r()*3;i++)note(f*(1+r()*.12),i*.13,.08,'sine',.018,f*1.25)}
 else if(PLACE==='night'){for(let i=0;i<4;i++)note(3900,i*.07,.04,'sine',.009)}
 else if(PLACE==='under'){for(let i=0;i<3+r()*4;i++)note(260+r()*260,i*.09,.09,'sine',.028,700+r()*400)}
 else if(PLACE==='cave'){note(1250+r()*500,0,.12,'sine',.03,800);note(1000,.19,.1,'sine',.012,700)}
 else if(PLACE==='space'){note(620+r()*500,0,.6,'sine',.012,400)}
 else if(PLACE==='waves'){noise(0,1.4,300,900,.016)}}
function ambience(on){clearTimeout(airT);if(!on){if(air){const g=air.g,s=air.s,l=air.l;g.gain.setTargetAtTime(0,ac.currentTime,.15);setTimeout(()=>{try{s.stop();l.stop()}catch(e){}},900);air=null}return}
 if(!PLACE||air||!A())return;const[f,v,sp]=AIR[PLACE],n=ac.sampleRate*3,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);let y=0;for(let i=0;i<n;i++){y=.97*y+.03*(Math.random()*2-1);d[i]=y*5}for(let i=0;i<4000;i++){const k=i/4000;d[i]=d[i]*k+d[n-4000+i]*(1-k)}
 const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.loopEnd=(n-4000)/ac.sampleRate;const q=ac.createBiquadFilter();q.type='lowpass';q.frequency.value=f;const g=ac.createGain();g.gain.value=0;g.gain.setTargetAtTime(v,ac.currentTime,.8);const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=sp;lg.gain.value=v*.45;l.connect(lg);lg.connect(g.gain);s.connect(q);q.connect(g);g.connect(bus);s.start();l.start();air={g,s,l};
 const tick=()=>{airT=setTimeout(()=>{if(!document.hidden&&!talking)chirp();tick()},2200+Math.random()*4200)};tick()}
let speakId=0;
function setTalk(els,on){els.forEach(el=>{if(!el)return;const c=el.querySelector('.critter');if(c)c.classList.toggle('talk',on)});const sec=els[0]&&els[0].closest('.screen');const ear=sec&&$('.ear',sec);if(ear)ear.classList.toggle('on',on)}
function speak(t,els=[]){const id=++speakId;try{(window.PetVoice?PetVoice.stop():speechSynthesis.cancel())}catch(e){}$$('.critter.talk').forEach(c=>c.classList.remove('talk'));$$('.ear.on').forEach(e=>e.classList.remove('on'));setTalk(els,true);const stop=()=>{if(id===speakId)setTalk(els,false)};setTimeout(stop,Math.min(9000,700+t.length*72));const tts=()=>{try{if(window.PetVoice)PetVoice.speak(t,{onend:stop})}catch(e){}};
 /* v4: a lesson word that comes with its own recording plays that recording instead of the robot voice */
 const au=audioFor(t);if(au){try{const a=new Audio(au);a.onended=stop;const p=a.play();if(p&&p.catch)p.catch(tts)}catch(e){tts()}}else tts()}
const fx=$('#fx'),ctx=fx.getContext('2d');let parts=[],raf=0,W=0,H=0;
function fit(){const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;fx.width=W*d;fx.height=H*d;ctx.setTransform(d,0,0,d,0,0)}
addEventListener('resize',fit);fit();
const CONF=['#ff6b57','#ffc93c','#38b26b','#2f80ed','#8a5cf6','#ff8fab','#22c3c3'];
/* v7: confetti as small DOM pieces moved by the compositor (Web Animations), so the game never repaints a full-screen canvas */
let FXD=null;function fxd(){if(!FXD||!FXD.isConnected){FXD=document.createElement('div');FXD.id='fxd';document.body.appendChild(FXD)}return FXD}
function piece(p,dur){const el=document.createElement('i');const w=p.sh==='rect'?p.s:p.s*.9,h=p.sh==='rect'?p.s/2:p.s*.9;el.className=p.sh==='rect'?'':p.sh==='star'?'s':'c';el.style.cssText=`width:${w}px;height:${h}px;margin:${-h/2}px 0 0 ${-w/2}px;background:${p.c}`;
 const kf=[];const step=Math.max(4,Math.round(p.life/9));let {x,y,vx,vy,r}=p;for(let t=0;t<=p.life;t++){if(t%step===0||t===p.life)kf.push({transform:`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(r*57.3).toFixed(0)}deg)`,opacity:Math.max(0,Math.min(1,(p.life-t)/20)),offset:t/p.life});vy+=p.g;vx*=.985;x+=vx+(p.sway?Math.sin(t/12+p.sway)*.9:0);y+=vy;r+=p.vr}
 fxd().appendChild(el);let a;try{a=el.animate(kf,{duration:dur||p.life*16.7,easing:'linear',fill:'forwards'});a.onfinish=()=>el.remove()}catch(e){el.remove()}}
const MAXP=60;function live(){return FXD?FXD.childElementCount:0}
function burst(x,y,n=28,o={}){if(RM)return;n=Math.min(n,Math.max(0,MAXP-live()),18);const cols=o.colors||CONF;for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(o.speed||7)*(.35+Math.random()*.9);piece({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up!=null?o.up:3),g:o.g!=null?o.g:.3,s:(o.size||9)*(.6+Math.random()*.8),r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cols[i%cols.length],sh:o.shape==='heart'?'circle':(o.shape||['rect','circle','star'][i%3]),life:o.life||60})}}
function rain(n=130){if(RM)return;n=Math.min(n,48);const W=innerWidth,H=innerHeight;for(let i=0;i<n;i++)piece({x:Math.random()*W,y:-20-Math.random()*H*.5,vx:(Math.random()-.5)*2,vy:2+Math.random()*3,g:.04,s:7+Math.random()*7,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:CONF[i%CONF.length],sh:i%3?'rect':'circle',life:Math.round(Math.min(260,(H+40)/3.2)),t:0,sway:1+Math.random()*6})}
function run(){if(!raf)raf=requestAnimationFrame(tick)}
function starP(r){ctx.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;ctx.lineTo(Math.cos(a)*q,Math.sin(a)*q)}ctx.closePath();ctx.fill()}
function heartP(s){ctx.beginPath();ctx.moveTo(0,s*.35);ctx.bezierCurveTo(-s*1.1,-s*.35,-s*.45,-s*1.05,0,-s*.4);ctx.bezierCurveTo(s*.45,-s*1.05,s*1.1,-s*.35,0,s*.35);ctx.fill()}
let ptl=0;function tick(ts){const f=ts&&ptl?Math.min(2.5,(ts-ptl)/16.667):1;ptl=ts||0;ctx.clearRect(0,0,W,H);parts=parts.filter(p=>p.t<p.life&&p.y<H+40&&p.y>-H);for(const p of parts){p.t+=f;p.vy+=p.g*f;p.vx*=Math.pow(.985,f);p.x+=(p.vx+(p.sway?Math.sin(p.t/12+p.sway)*.9:0))*f;p.y+=p.vy*f;p.r+=p.vr*f;ctx.globalAlpha=Math.max(0,Math.min(1,(p.life-p.t)/20));ctx.fillStyle=p.c;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.sh==='heart'?0:p.r);if(p.sh==='rect')ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);else if(p.sh==='circle'){ctx.beginPath();ctx.arc(0,0,p.s/2.4,0,7);ctx.fill()}else if(p.sh==='heart')heartP(p.s/1.3);else starP(p.s/1.5);ctx.restore()}ctx.globalAlpha=1;raf=parts.length?requestAnimationFrame(tick):0;if(!parts.length){ptl=0;ctx.clearRect(0,0,W,H)}}
const center=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
function flash(s,text,ok=true){const f=$('#'+s+' .flash');f.textContent=text;f.classList.toggle('bad',!ok);f.classList.remove('show');void f.offsetWidth;f.classList.add('show')}
const G={game:{}};
function setWho(s,k){const av=$('#'+s+' .avatar');if(av.dataset.k===k)return;av.dataset.k=k;av.innerHTML=critter(k,'in wave');const c=av.firstElementChild;setTimeout(()=>c.classList.remove('in','wave'),1500)}
function say(s,text,k,extra=[]){if(k)setWho(s,k);G[s].line=text;G[s].extra=extra;$('#'+s+' .bubble .txt').textContent=text;const b=$('#'+s+' .bubble');b.classList.remove('new');void b.offsetWidth;b.classList.add('new');speak(text,[$('#'+s+' .avatar'),...extra])}
function say0(s,k){setWho(s,k);G[s].line='';$('#'+s+' .bubble .txt').textContent='…'}
function react(el,cls,ms=1150){const c=el&&el.querySelector('.critter');if(!c)return;c.classList.remove('happy','hmm','wave');c.getBoundingClientRect();c.classList.add(cls);setTimeout(()=>c.classList.remove(cls),ms)}
$$('.ear').forEach(b=>b.addEventListener('click',()=>{const s=b.closest('.screen').id;if(G[s]&&G[s].line)speak(G[s].line,[$('#'+s+' .avatar'),...(G[s].extra||[])])}));
function meter(s,n){$('.meter').innerHTML=Array.from({length:n},()=>`<span class="st">${STAR}</span>`).join('');G[s].got=0}
function award(s,x,y){const g=G[s],slot=$$('.meter .st')[g.got++];if(!slot)return;const[tx,ty]=center(slot);const done=()=>{slot.classList.add('on');SFX.star();burst(tx,ty,10,{speed:3,size:6,up:1,colors:['#ffc93c','#fff3b0'],life:35})};
 if(RM||!Element.prototype.animate){done();return}const f=mk('div','flystar',STAR);document.body.append(f);const mx=(x+tx)/2+(Math.random()*80-40),my=Math.min(y,ty)-120;
 f.animate([{transform:`translate(${x}px,${y}px) scale(.3)`},{transform:`translate(${mx}px,${my}px) scale(1.7) rotate(200deg)`,offset:.45},{transform:`translate(${tx}px,${ty}px) scale(.8) rotate(360deg)`}],{duration:850,easing:'cubic-bezier(.45,0,.4,1)'}).onfinish=()=>{f.remove();done()}}
function cheer(s,x,y,word){SFX.good();burst(x,y,30);flash(s,word||['Great!','Super!','Well done!','Yes!'][Math.floor(Math.random()*4)]);award(s,x,y)}
function oops(s,el){SFX.bad();flash(s,'Try again',false);react($('#'+s+' .avatar'),'hmm');if(el){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');setTimeout(()=>el.classList.remove('shake'),500)}}
function stagePt(stage,x,y,Wd,Ht){const r=stage.getBoundingClientRect();if(x<r.left||x>r.right||y<r.top||y>r.bottom)return null;return[(x-r.left)/r.width*Wd,(y-r.top)/r.height*Ht]}
function toScreen(stage,vx,vy,Wd,Ht){const r=stage.getBoundingClientRect();return[r.left+vx/Wd*r.width,r.top+vy/Ht*r.height]}
let drag=null;
function draggable(node,ghostHTML,onDrop,stage,tagStyle){node.addEventListener('pointerdown',e=>{if(drag||node.classList.contains('off')||node.classList.contains('wait')||node.classList.contains('used'))return;e.preventDefault();const[ox,oy]=center(node);const g=mk('div','ghost'+(tagStyle?' tag':''),`<div class="gin">${ghostHTML}</div>`);document.body.append(g);drag={g,onDrop,stage,ox,oy,node};move(e.clientX,e.clientY);stage.classList.add('dragging');node.classList.add('lift');SFX.pick()})}
function move(x,y){drag.x=x;drag.y=y;drag.g.style.transform=`translate3d(${x}px,${y}px,0)`}
addEventListener('pointermove',e=>{if(drag){e.preventDefault();move(e.clientX,e.clientY)}},{passive:false});
function endDrag(x,y,cancel){const d=drag;drag=null;d.stage.classList.remove('dragging');const res=cancel?null:d.onDrop(x,y);const back=()=>{d.node.classList.remove('lift')};
 if(res===true){d.g.remove();back();return}
 if(RM||!d.g.animate){d.g.remove();back();return}
 d.g.animate([{transform:`translate3d(${x}px,${y}px,0)`},{transform:`translate3d(${d.ox}px,${d.oy+10}px,0) scale(.6)`}],{duration:380,easing:'cubic-bezier(.3,1.3,.6,1)'}).onfinish=()=>{d.g.remove();back()}}
addEventListener('pointerup',e=>{if(drag)endDrag(e.clientX,e.clientY)});
addEventListener('pointercancel',()=>{if(drag)endDrag(drag.x,drag.y,true)});
document.addEventListener('touchmove',e=>{if(drag)e.preventDefault()},{passive:false});
let endFor='';
function ending(s,badgeArt,title,text,color){endFor=s;try{if(window.parent!==window)window.parent.postMessage({type:'game-end',stars:(G[s]&&G[s].got)||0,max:$$('.meter .st').length},'*')}catch(e){}const e=$('#end');$('.badge',e).innerHTML=`<svg viewBox="0 0 200 200"><g class="rays">${Array.from({length:12},(_,i)=>`<path d="M100 100L${100+120*Math.cos(i*Math.PI/6-.13)} ${100+120*Math.sin(i*Math.PI/6-.13)}L${100+120*Math.cos(i*Math.PI/6+.13)} ${100+120*Math.sin(i*Math.PI/6+.13)}z" fill="#ffc93c" opacity=".35"/>`).join('')}</g><g class="medal"><path d="M76 20l24 50 24-50" fill="none" stroke="${OL}" stroke-width="16" stroke-linejoin="round"/><path d="M76 20l24 50 24-50" fill="none" stroke="${color}" stroke-width="10" stroke-linejoin="round"/><circle cx="100" cy="112" r="58" fill="#ffc93c" ${st(5)}/><circle cx="100" cy="112" r="45" fill="#fff3c4" ${st(3)}/><svg x="62" y="74" width="76" height="76" viewBox="0 0 100 100">${ART[badgeArt]}</svg></g></svg>`;
 $('h3',e).textContent=title;$('p',e).textContent=text;$('.stars3',e).innerHTML=STAR+STAR+STAR;e.hidden=false;SFX.fanfare();rain();speak('Well done! You did it!',[]);
 $$('.stars3 svg',e).forEach((sv,i)=>setTimeout(()=>{sv.classList.add('on');SFX.star()},500+i*350))}
if($('#again'))$('#again').onclick=()=>{$('#end').hidden=true;restart()};
if($('#toMenu'))$('#toMenu').onclick=()=>{$('#end').hidden=true;goBack()};

const sunG=(cx,cy,r,ray,n)=>`<g transform="translate(${cx} ${cy})"><g class="spin">${Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n;return `<path d="M0 0L${ray*Math.cos(a-.13)} ${ray*Math.sin(a-.13)}L${ray*Math.cos(a+.13)} ${ray*Math.sin(a+.13)}z" fill="#ffe27a"/>`}).join('')}</g><circle r="${r}" fill="#ffd23f" ${st(3)}/><circle cx="${-r*.3}" cy="${-r*.15}" r="${r*.11}" fill="${OL}"/><circle cx="${r*.3}" cy="${-r*.15}" r="${r*.11}" fill="${OL}"/><path d="M${-r*.3} ${r*.25}q${r*.3} ${r*.25} ${r*.6} 0" fill="none" ${st(2.2)}/></g>`;
const cloud=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 20a12 12 0 0 1 16-12 16 16 0 0 1 30 4 10 10 0 0 1 4 20H4A10 10 0 0 1 0 20z" fill="#fff"/>`;
const fyOf=p=>p.prop==='bike'?p.y-12:p.y;
function kid(p,i=0){const x=p.x,y=fyOf(p),o=st(2.5);let s=`<g class="kid" data-n="${p.n}" style="animation-delay:${-i*.45}s">`;
 if(p.prop==='bike')s+=`<g fill="none" ${st(3)}><circle cx="${x-20}" cy="${p.y}" r="12" fill="#fff" fill-opacity=".35"/><circle cx="${x+20}" cy="${p.y}" r="12" fill="#fff" fill-opacity=".35"/></g><path d="M${x-20} ${p.y}L${x-5} ${p.y-16}H${x+12}L${x+20} ${p.y}M${x-5} ${p.y-16}L${x+1} ${p.y}L${x-20} ${p.y}" fill="none" stroke="#ff6b57" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M${x+12} ${p.y-16}l2-11h7" fill="none" ${st(3.5)}/><path d="M${x-10} ${p.y-17}h10" ${st(5)}/>`;
 const leg=lx=>`<path d="M${lx} ${y-24}V${y-3}" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M${lx} ${y-24}V${y-3}" stroke="${p.top==='dress'?SKIN:(p.pants||SKIN)}" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="${lx+1.5}" cy="${y-1}" rx="5.5" ry="3.2" fill="${OL}"/>`;
 s+=leg(x-5)+leg(x+5);
 if(p.hair==='long')s+=`<path d="M${x-15} ${y-66}c0-16 30-16 30 0v22c0 5-30 5-30 0z" fill="${p.hc}" ${o}/>`;
 s+=p.top==='dress'?`<path d="M${x-10} ${y-52}h20l9 31h-38z" fill="${p.col}" ${o}/><path d="M${x-17} ${y-26}h34" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 4" opacity=".8"/>`:`<path d="M${x-11} ${y-25}h22v6h-22z" fill="${p.pants}" ${st(2)}/><path d="M${x-12} ${y-52}h24l5 11-6 3v14h-22v-14l-6-3z" fill="${p.col}" ${o}/>`;
 const arm=(a,b)=>`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${OL}" stroke-width="7.5" stroke-linecap="round"/><path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${SKIN}" stroke-width="4" stroke-linecap="round"/>`;
 const L=[x-11,y-47],Rr=[x+11,y-47];
 if(p.prop==='book')s+=arm(L,[x-12,y-36])+arm(Rr,[x+12,y-36])+`<path d="M${x-15} ${y-46}l15 4 15-4v15l-15 4-15-4z" fill="#2f80ed" ${st(2.2)}/><path d="M${x-12} ${y-45}l12 3.5 12-3.5v12l-12 3.5-12-3.5z" fill="#fff"/><path d="M${x} ${y-41.5}v12" stroke="${OL}" stroke-width="1.5"/>`;
 else if(p.prop==='ice')s+=arm(L,[x-18,y-28])+arm(Rr,[x+17,y-42])+`<path d="M${x+12} ${y-46}h10l-5 14z" fill="#e8b06a" ${st(2)}/><circle cx="${x+17}" cy="${y-49}" r="6.5" fill="#ff9ec4" ${st(2)}/><circle cx="${x+15}" cy="${y-51}" r="1.6" fill="#fff"/>`;
 else if(p.prop==='kite'){const ky=y-224;s+=arm(L,[x-18,y-28])+arm(Rr,[x+18,y-74])+`<path d="M${x+18} ${y-74}Q${x+4} ${y-120} ${x+12} ${ky+46}" fill="none" stroke="#666" stroke-width="1.4"/><g class="flutter"><path d="M${x+12} ${ky}L${x+30} ${ky+23}L${x+12} ${ky+46}L${x-6} ${ky+23}Z" fill="#ff9f1c" ${st(2.5)}/><path d="M${x+12} ${ky}V${ky+46}M${x-6} ${ky+23}H${x+30}" stroke="${OL}" stroke-width="1.5"/><path d="M${x+12} ${ky+46}q-6 8 2 14t-2 10" fill="none" stroke="${OL}" stroke-width="1.6"/></g>`}
 else if(p.prop==='bike')s+=arm(L,[x+12,p.y-27])+arm(Rr,[x+17,p.y-27]);
 else s+=arm(L,[x-18,y-28])+arm(Rr,[x+18,y-28]);
 if(p.prop==='ball')s+=`<g class="bounce"><g transform="translate(${x+26} ${y-14}) scale(.16)">${ART.ball}</g></g>`;
 s+=`<circle cx="${x}" cy="${y-64}" r="13.5" fill="${SKIN}" ${o}/>`;
 s+=p.hair==='long'?`<path d="M${x-13.5} ${y-66}c1-13 26-13 27 0-9-4-18-4-27 0z" fill="${p.hc}" ${st(2)}/><circle cx="${x+12}" cy="${y-72}" r="3.5" fill="#ff6b8a" ${st(1.6)}/>`:`<path d="M${x-13.5} ${y-66}c0-12 27-12 27 0-6-4-10-5-13.5-2-4-3-8-2-13.5 2z" fill="${p.hc}" ${st(2)}/>`;
 s+=`<circle cx="${x-4.5}" cy="${y-63}" r="2.1" fill="${OL}"/><circle cx="${x+4.5}" cy="${y-63}" r="2.1" fill="${OL}"/><circle cx="${x-3.8}" cy="${y-63.8}" r=".7" fill="#fff"/><circle cx="${x+5.2}" cy="${y-63.8}" r=".7" fill="#fff"/><circle cx="${x-8}" cy="${y-58.5}" r="2.6" fill="#ff8fab" opacity=".6"/><circle cx="${x+8}" cy="${y-58.5}" r="2.6" fill="#ff8fab" opacity=".6"/><path d="M${x-3.5} ${y-57.5}q3.5 3.2 7 0" fill="none" ${st(1.8)}/>`;
 return s+'</g>'}
function bird(x,y,c,d){return `<g class="bird" style="animation-delay:${d}s"><path d="M${x+8} ${y}l9-4-3 7z" fill="${c}" ${st(2)}/><ellipse cx="${x}" cy="${y}" rx="10" ry="8" fill="${c}" ${st(2.5)}/><circle cx="${x-4}" cy="${y-2}" r="1.8" fill="${OL}"/><path d="M${x-10} ${y-1}l-5 2 5 2z" fill="#ffb02e" ${st(1.5)}/><path d="M${x-2} ${y+2}q5 4 9-1" fill="none" ${st(1.8)}/></g>`}

let HOOKS={};
function goBack(){try{(window.PetVoice?PetVoice.stop():speechSynthesis.cancel())}catch(e){}if(window.parent!==window){try{window.parent.postMessage({type:'close-game'},'*')}catch(e){}}else location.href='../index.html'}
/* The page that frames the game shows its own exit until this one can be pressed: the start screen covers it, so look after each press. */
function ready(){if(window.parent===window)return;const look=()=>setTimeout(()=>{const b=$('#back'),r=b.getBoundingClientRect(),e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(e&&b.contains(e)){removeEventListener('click',look,true);try{window.parent.postMessage({type:'game-ready'},'*')}catch(_){}}},400);addEventListener('click',look,true)}
function restart(){try{(window.PetVoice?PetVoice.stop():speechSynthesis.cancel())}catch(e){}if(drag)endDrag(0,0,true);$('#end').hidden=true;if(HOOKS.reset)HOOKS.reset();$('.start').hidden=true;HOOKS.start&&HOOKS.start()}
function init(h){HOOKS=h;
 $('#back').onclick=()=>{SFX.tap();goBack()};ready();
 $('#txt').onclick=e=>{const on=document.body.classList.toggle('notext');e.currentTarget.classList.toggle('off',on);e.currentTarget.setAttribute('aria-pressed',String(!on));SFX.tap()};
 $('#snd').onclick=e=>{muted=!muted;e.currentTarget.classList.toggle('off',muted);e.currentTarget.setAttribute('aria-pressed',String(!muted));if(!muted)SFX.tap()};
 $('.start .play').onclick=()=>{A();SFX.pop();$('.start').hidden=true;h.start&&h.start()};
 $('#skybg').innerHTML=[[10,14,70],[34,9,95],[62,22,80]].map(([t,s,d],i)=>`<svg viewBox="0 0 60 30" style="top:${t}%;width:${s*14}px;animation-duration:${d}s;animation-delay:${-i*25}s"><path d="M4 22a8 8 0 0 1 10-8 11 11 0 0 1 20 2 7 7 0 0 1 3 13H8a7 7 0 0 1-4-7z" fill="#fff"/></svg>`).join('');
 try{const m=$('.meter'),t=$('.top');if(m&&t){t.insertBefore(m,$('#txt'))}}catch(e){}
 fitStage();try{window.addEventListener('resize',fitStage);const ro=window.ResizeObserver&&new ResizeObserver(()=>fitStage());ro&&$('#ctl')&&ro.observe($('#ctl'));document.fonts&&document.fonts.ready.then(fitStage)}catch(e){}
 if(h.reset)h.reset();setTimeout(fitStage,60);watchPolish();}
/* v3 "Giấy Nắng" polish: turns flat fills on the stage into soft, lit gradients (big surfaces: top-lit; objects: toy sheen) */
const PSKIP=/^(defs|pattern|mask|clipPath|marker|linearGradient|radialGradient|filter|text|tspan|symbol)$/i;
let pN=0;const pCache={};
function hx(c){c=(c||'').trim().toLowerCase();if(!/^#([0-9a-f]{3}|[0-9a-f]{6})$/.test(c))return null;if(c.length===4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];return[1,3,5].map(i=>parseInt(c.substr(i,2),16))}
function mix(a,b,t){return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')}
function lum(a){return(a[0]*.299+a[1]*.587+a[2]*.114)/255}
/* v6 "Màu nước": every fill on the page becomes a watercolour wash (muted toward the paper, pigment pooling at the edges);
   static scenery marked data-wc is painted once through a real watercolour filter and kept as a picture, so play stays smooth on iPad */
const PAPER=[239,228,204],INKB=[75,58,46];
function wcCol(c){const rgb=hx(c);if(!rgb)return null;const L=lum(rgb);return mix(rgb,PAPER,L>.93?.5:L<.2?.1:.26)}
function pGrad(svg,c,kind){const key=kind+c;let id=pCache[key];if(id&&svg.ownerDocument.getElementById(id))return id;id='psh'+(++pN);pCache[key]=id;
 const rgb=hx(c);const ns='http://www.w3.org/2000/svg';let defs=svg.querySelector(':scope>defs');if(!defs){defs=document.createElementNS(ns,'defs');svg.insertBefore(defs,svg.firstChild)}
 let g;if(kind==='bg'){g=document.createElementNS(ns,'linearGradient');g.setAttribute('x1','0');g.setAttribute('y1','0');g.setAttribute('x2','.25');g.setAttribute('y2','1');
  g.innerHTML=[[0,mix(rgb,PAPER,.2)],[.45,c],[.8,mix(rgb,PAPER,.08)],[1,mix(rgb,INKB,.1)]].map(([o,s])=>`<stop data-sh="1" offset="${o}" stop-color="${s}"/>`).join('')}
 else{g=document.createElementNS(ns,'radialGradient');g.setAttribute('cx','.42');g.setAttribute('cy','.38');g.setAttribute('r','.68');
  g.innerHTML=[[0,mix(rgb,PAPER,.34)],[.5,mix(rgb,PAPER,.1)],[.82,c],[1,mix(rgb,INKB,.2)]].map(([o,s])=>`<stop data-sh="1" offset="${o}" stop-color="${s}"/>`).join('')}
 g.id=id;defs.appendChild(g);return id}
function polish(root){if(RM===2)return;try{root=root||document.body;if(!root)return;
 root.querySelectorAll('stop[stop-color]:not([data-sh])').forEach(el=>{el.setAttribute('data-sh','1');const m=wcCol(el.getAttribute('stop-color'));if(m)el.setAttribute('stop-color',m)});
 root.querySelectorAll('svg [fill]:not([data-sh])').forEach(el=>{el.setAttribute('data-sh','1');
  if(PSKIP.test(el.tagName))return;for(let p=el.parentElement;p&&p!==root;p=p.parentElement){if(/^(pattern|mask|clipPath|marker|symbol)$/i.test(p.tagName)||p.hasAttribute('data-noshade'))return}
  const f=el.getAttribute('data-f')||el.getAttribute('fill');const m=wcCol(f);if(!m)return;el.setAttribute('data-f',f);el.setAttribute('fill',m);
  const L=lum(hx(m));if(L>.95||L<.18)return;
  const op=parseFloat(el.getAttribute('opacity')||el.getAttribute('fill-opacity')||'1');if(op<.7)return;
  const svg=el.ownerSVGElement;if(!svg)return;let bb;try{bb=el.getBBox()}catch(e){el.removeAttribute('data-sh');return}if(!bb||!bb.width||!bb.height){el.removeAttribute('data-sh');return}
  const vb=svg.viewBox&&svg.viewBox.baseVal;const A=vb&&vb.width?vb.width*vb.height:(svg.clientWidth*svg.clientHeight||1);const r=bb.width*bb.height/A;
  if(r<.003)return;const kind=r>.12?'bg':'obj';if(kind==='obj'&&(bb.height<6||bb.width<6))return;
  el.setAttribute('fill',`url(#${pGrad(svg,m,kind)})`)});
 bakeAll()}catch(e){}}
let pT=0;function polishSoon(){if(pT)return;pT=setTimeout(()=>{pT=0;polish()},30)}
function watchPolish(){try{if(!window.MutationObserver)return;polish();new MutationObserver(ms=>{for(const m of ms)if(m.addedNodes.length){polishSoon();break}}).observe(document.body,{childList:true,subtree:true})}catch(e){}}
/* the watercolour filter for baked scenery: wobbly edges, a darker rim where pigment pools, soft blooms and paper grain */
/* the watercolour pass, done once per layer on its pixels: wobbly edges, a darker rim where pigment pools, soft blooms.
   Paper grain comes from the stage overlay. About 1 to 2 million pixels per layer, a single pass, so it is quick on iPad. */
function noiseField(w,h,cells){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=true;
 [[cells,1],[cells*2.3,.5],[cells*5,.25]].forEach(([n,a],k)=>{const t=document.createElement('canvas');t.width=Math.max(2,Math.round(n*w/h));t.height=Math.max(2,Math.round(n));const tx=t.getContext('2d',{willReadFrequently:true}),d=tx.createImageData(t.width,t.height);
  for(let i=0;i<d.data.length;i+=4){d.data[i]=Math.random()*255;d.data[i+1]=Math.random()*255;d.data[i+2]=Math.random()*255;d.data[i+3]=255}tx.putImageData(d,0,0);x.globalAlpha=k?a/(1+a):1;x.drawImage(t,0,0,w,h)});
 return x.getImageData(0,0,w,h).data}
function wcPaint(im,S){const W=im.width,H=im.height,src=im.data,out=new Uint8ClampedArray(src.length);const q=4,nw=Math.ceil(W/q),nh=Math.ceil(H/q);
 const N=noiseField(nw,nh,Math.max(3,H/S/28));const A=2.6*S,P=[247,239,222];
 for(let y=0;y<H;y++){const ny=(y/q|0)*nw;for(let x=0;x<W;x++){const ni=(ny+(x/q|0))*4;const dx=(N[ni]-128)/128*A,dy=(N[ni+1]-128)/128*A;
  let sx=x+dx|0,sy=y+dy|0;if(sx<0)sx=0;else if(sx>=W)sx=W-1;if(sy<0)sy=0;else if(sy>=H)sy=H-1;const si=(sy*W+sx)*4,o=(y*W+x)*4;
  let r=src[si],g=src[si+1],b=src[si+2];const a=src[si+3];const bl=(N[ni+2]-150)/105;if(bl>0){const t=bl*.34;r+=(P[0]-r)*t;g+=(P[1]-g)*t;b+=(P[2]-b)*t}
  out[o]=r;out[o+1]=g;out[o+2]=b;out[o+3]=a}}
 const L=new Float32Array(W*H);for(let i=0,j=0;i<L.length;i++,j+=4){const a=out[j+3]/255;L[i]=((out[j]*.3+out[j+1]*.59+out[j+2]*.11)*a+250*(1-a))}
 const st=Math.max(1,Math.round(S*.7));
 for(let y=st;y<H-st;y++)for(let x=st;x<W-st;x++){const i=y*W+x;const c=L[i];const m=(L[i-st]+L[i+st]+L[i-st*W]+L[i+st*W])*.25;const d=m-c;if(d>4){const k=Math.min(.42,d/150);const o=i*4;
  out[o]=out[o]*(1-k)+60*k;out[o+1]=out[o+1]*(1-k)+44*k;out[o+2]=out[o+2]*(1-k)+34*k}}
 im.data.set(out);return im}
const BSTAT=[];let bakeT=0;function bakeAll(){if(bakeT)return;bakeT=setTimeout(()=>{bakeT=0;try{$$('[data-wc]').forEach(g=>{const b=g.getAttribute('data-baked');if(!b||(b==='1'&&!g.querySelector(':scope>image[data-wcimg]')))bake(g)})}catch(e){}},20)}
function clipR(el,g){let r=el.getBoundingClientRect();r={left:r.left,right:r.right,top:r.top,bottom:r.bottom};
 try{for(let a=el;a&&a!==g.parentElement;a=a.parentElement){const cp=a.getAttribute&&a.getAttribute('clip-path');const m=cp&&cp.match(/#([^)"']+)/);if(!m)continue;
  const c=document.getElementById(m[1]),sh=c&&c.firstElementChild;if(!sh||!sh.getBBox||!a.getScreenCTM)continue;const b=sh.getBBox(),M=a.getScreenCTM(),sv=a.ownerSVGElement;
  const pt=(x,y)=>{const p=sv.createSVGPoint();p.x=x;p.y=y;return p.matrixTransform(M)};const p1=pt(b.x,b.y),p2=pt(b.x+b.width,b.y+b.height);
  r={left:Math.max(r.left,Math.min(p1.x,p2.x)),right:Math.min(r.right,Math.max(p1.x,p2.x)),top:Math.max(r.top,Math.min(p1.y,p2.y)),bottom:Math.min(r.bottom,Math.max(p1.y,p2.y))}}}catch(e){}return r}
const DEFT=/^(defs|clippath|lineargradient|radialgradient|pattern|mask|filter|symbol|marker|stop)$/,SHP=/^(path|rect|circle|ellipse|polygon|line|polyline|use|image)$/;
function bake(g){const svg=g.tagName.toLowerCase()==='svg'?g:g.ownerSVGElement;if(!svg||!window.XMLSerializer||!g.getBBox)return;let bb;try{bb=g.getBBox()}catch(e){return}if(!bb||!bb.width||!bb.height)return;
 const t0=performance.now();g.setAttribute('data-baked','p');const pad=g.tagName.toLowerCase()==='svg'?12:6,x=bb.x-pad,y=bb.y-pad,w=bb.width+2*pad,h=bb.height+2*pad;
 const vb=svg.viewBox&&svg.viewBox.baseVal;const px=(svg.getBoundingClientRect().width||600)/(vb&&vb.width?vb.width:600);const S=Math.min(Math.max(1.5,Math.min(3,px*Math.min(2,devicePixelRatio||1))),Math.sqrt(4.2e6/(w*h)));
 /* what stays live: text, anything animated, anything the game talks to (ids, data- hooks), and shapes painted over those */
 const all=[...g.querySelectorAll('*')],live=new Set(),inDef=new Set(),rects=[],anim=[];
 const dat=el=>[...el.attributes].some(a=>/^data-/.test(a.name)&&!/^data-(sh|f|wc|baked|nowc)$/.test(a.name)),hook=el=>el.id||el.hasAttribute('class')||dat(el);
 all.forEach(el=>{const t=el.tagName.toLowerCase(),p=el.parentElement;
  if(DEFT.test(t)||inDef.has(p)){inDef.add(el);return}
  if(live.has(p)){live.add(el);return}
  let L=t==='text'||t==='tspan'||t==='foreignobject'||hook(el);
  if(!L){try{const cs=getComputedStyle(el);L=cs.animationName&&cs.animationName!=='none'}catch(e){}}
  if(L&&t==='g'&&!el.id&&!dat(el)&&!el.hasAttribute('data-wc'))anim.push(el);
  if(!L&&rects.length&&SHP.test(t)){const r=el.getBoundingClientRect();L=rects.some(q=>r.left<q.right+3&&r.right>q.left-3&&r.top<q.bottom+3&&r.bottom>q.top-3)}
  if(L){live.add(el);rects.push(clipR(el,g))}});
 const root=g.tagName.toLowerCase()==='svg';const cl=g.cloneNode(true);cl.removeAttribute('data-wc');cl.removeAttribute('transform');const call=[...cl.querySelectorAll('*')];
 all.forEach((o,i)=>{const c=call[i];if(!c)return;if(live.has(o)){if(!live.has(o.parentElement))c.remove();return}
  if(inDef.has(o)||!SHP.test(o.tagName.toLowerCase())||o.closest('[data-nowc]'))return;let b;try{b=o.getBBox()}catch(e){return}const f=o.getAttribute('fill');const filled=f!=='none';
  });
 const XS=new XMLSerializer();const defs=[...svg.querySelectorAll('defs')].filter(d=>root||!g.contains(d)).map(d=>XS.serializeToString(d)).join('');
 if(root)[...cl.querySelectorAll(':scope>defs')].forEach(d=>d.remove());const body=root?[...cl.childNodes].map(n=>XS.serializeToString(n)).join(''):XS.serializeToString(cl);
 const str=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w*S)}" height="${Math.round(h*S)}">${defs}${body}</svg>`;
 const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(str);const t1=performance.now();
 const put=href=>{BSTAT.push({pt:g.__pt,ld:Math.round((g.__td||0)-t0),dr:Math.round((g.__tb||0)-(g.__td||0)),n:all.length,live:live.size,sync:Math.round(t1-t0),total:Math.round(performance.now()-t0),w:Math.round(w),h:Math.round(h)});if(!g.isConnected||g.getAttribute('data-baked')!=='p'||all.some(o=>!live.has(o)&&!inDef.has(o)&&!o.isConnected)){g.removeAttribute('data-baked');bakeAll();return}g.setAttribute('data-baked','1');const ns='http://www.w3.org/2000/svg',im=document.createElementNS(ns,'image');[['x',x],['y',y],['width',w],['height',h],['preserveAspectRatio','none']].forEach(([k,v])=>im.setAttribute(k,v));im.setAttribute('href',href);im.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',href);im.setAttribute('data-sh','1');im.setAttribute('data-wcimg','1');im.setAttribute('pointer-events','none');
  let ref=g.firstChild;while(ref&&ref.nodeType===1&&ref.tagName.toLowerCase()==='defs')ref=ref.nextSibling;while(ref&&ref.nodeType!==1)ref=ref.nextSibling;g.insertBefore(im,ref);all.forEach(o=>{if(!live.has(o)&&!inDef.has(o)&&SHP.test(o.tagName.toLowerCase()))o.setAttribute('visibility','hidden')});
  /* a moving piece of scenery (a swaying weed, a drifting cloud) is painted on its own, so it keeps moving as one picture */
  anim.forEach(a=>{if(a.isConnected&&!a.querySelector('[id],[class],text,tspan,foreignObject')&&![...a.querySelectorAll('*')].some(dat))a.setAttribute('data-wc','')});if(anim.length)bakeAll()};
 const img=new Image();img.decoding='async';
 img.onload=()=>{try{g.__td=performance.now();const c=document.createElement('canvas');c.width=Math.round(w*S);c.height=Math.round(h*S);const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(img,0,0,c.width,c.height);try{const ta=performance.now();const id=cx.getImageData(0,0,c.width,c.height);const tb=performance.now();wcPaint(id,S);const tc=performance.now();cx.putImageData(id,0,0);g.__pt=[Math.round(tb-ta),Math.round(tc-tb),Math.round(performance.now()-tc),c.width,c.height]}catch(e){g.__pt=String(e)};
  g.__tb=performance.now();/* only hide the vector scene once the painted picture is known to load here (a host may block blob: pictures) */
  const bad=()=>g.setAttribute('data-baked','x');const chk=(h,fail)=>{if(!h)return fail();const t=new Image();t.onload=()=>put(h);t.onerror=fail;t.src=h};const viaData=()=>{let d=null;try{d=c.toDataURL('image/png')}catch(e){}chk(d,bad)};
  if(c.toBlob)c.toBlob(b=>{chk(b?URL.createObjectURL(b):null,viaData)},'image/png');else viaData()}catch(e){put(url)}};
 img.onerror=()=>{g.setAttribute('data-baked','x')};img.src=url}
/* v3: size the stage so header, host, stage and tray all fit on one iPad screen */
let fitBusy=false;
function fitStage(){if(fitBusy)return;fitBusy=true;try{const st=$('#stage'),tr=$('#ctl');if(!st||!st.getBoundingClientRect)return;
 const ar=parseFloat(getComputedStyle(st).getPropertyValue('--ar'))||1.6;const vh=window.innerHeight||800;
 const top=st.getBoundingClientRect().top+(window.scrollY||0);const trH=tr?tr.offsetHeight+16:0;
 const par=st.parentElement;const maxW=par?par.clientWidth:9999;
 let h=vh-top-trH-14;let w=Math.min(maxW,h*ar);w=Math.max(Math.min(320,maxW),w);
 if(isFinite(w)&&w>0)st.style.width=Math.round(w)+'px'}catch(e){}finally{fitBusy=false}}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const NUM=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
window.E={CEFR,PRELIT,BSTAT,bakeAll,wcCol,hasArt,core,U,UNITS,normUnit,words,needs,sentence,sents,gapFor,fillSentence,picUrl,PRE,label,cardArt,regWord,contentNote,COLORS,NUMW,slug,$,$$,mk,RM,OL,SKIN,st,shine,STAR,SPEAKER,CHECK,CROSS,ART,art,CRIT,critter,A,note,noise,SFX,ambience,speak,burst,rain,center,flash,G,setWho,say,say0,react,meter,award,cheer,oops,stagePt,toScreen,draggable,ending,sunG,cloud,kid,bird,init,restart,goBack,ready,fitStage,polish,wait,pick,shuffle,NUM,get muted(){return muted}};

}
