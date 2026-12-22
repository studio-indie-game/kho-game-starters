/* Lion voice: one voice for the house and every game.
   Picks the clearest natural English voice the device has, skips novelty voices,
   and gives it a light, young pitch so it sounds like the lion cub. */
(function(){
var S=window.speechSynthesis;
var BAD=/bad news|good news|bahh|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|albert|fred|junior|kathy|ralph|grandma|grandpa|rocko|eddy|flo\b|reed|sandy|shelley|hysterical|deranged|pipe|princess|eloquence|novelty/i;
/* child voices already sound young, so they keep their own pitch */
var CHILD=/\bana\b|\bivy\b|\bjustin\b|\bkevin\b|child|kid/i;
var RANK=[
 [/^en[-_]US/i,/(ava|zoe|nicky|samantha|allison|susan|joelle|noelle|ana|jenny|aria|emma).*(premium|enhanced|natural|neural)/i],
 [/^en[-_]US/i,/microsoft ana .*natural/i],
 [/^en[-_]US/i,/microsoft (aria|jenny|ava|emma|michelle).*natural/i],
 [/^en[-_]US/i,/\bnicky\b/i],
 [/^en[-_]US/i,/\bsamantha\b/i],
 [/^en[-_]US/i,/\b(ava|zoe|allison|susan|joelle|noelle)\b/i],
 [/^en[-_]US/i,/google us english/i],
 [/^en[-_]US/i,/female|woman|zira|aria|jenny|salli|joanna|kendra|kimberly|ivy/i],
 [/^en[-_]US/i,/./],
 [/^en[-_](GB|AU|CA|IE|NZ)/i,/(kate|serena|stephanie|martha|libby|sonia|karen|moira|catherine|female)/i],
 [/^en/i,/./]
];
var voice=null,list=[];
function pick(){
 list=(S&&S.getVoices())||[];
 var ok=list.filter(function(v){return !BAD.test(v.name)});
 voice=null;
 for(var i=0;i<RANK.length&&!voice;i++){
  var r=RANK[i],m=ok.filter(function(v){return r[0].test(v.lang)&&r[1].test(v.name)});
  if(m.length){m.sort(function(a,b){return (b.localService?1:0)-(a.localService?1:0)});voice=m[0];}
 }
 return voice;
}
if(S){pick();if(S.addEventListener)S.addEventListener('voiceschanged',pick);else S.onvoiceschanged=pick;}
/* a single word is read a little slower than a sentence so every sound is heard */
function settings(t,rate){
 var words=String(t).trim().split(/\s+/).length;
 var child=voice&&CHILD.test(voice.name);
 return {pitch:child?1.05:1.18,rate:rate||(words<=2?.78:words<=5?.86:.92)};
}
/* ---- recorded lion voice (voice/manifest.json made by tools/voice/make_voice.py) ---- */
function vkey(t){return String(t).toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();}
var BASE=/\/hub\/games\//.test(location.pathname)?'../../voice/':'voice/';
var MAN=null,AC=null,cur=null,bufs={},bufN=[],playId=0;
try{fetch(BASE+'manifest.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.files)MAN=j.files;}).catch(function(){});}catch(e){}
function ac(){if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();}if(AC.state==='suspended')AC.resume();return AC;}
['pointerdown','touchend','keydown'].forEach(function(ev){addEventListener(ev,function(){try{ac()}catch(e){}},{capture:true,passive:true});});
/* tells the engine when the lion is speaking, so effects step back */
function state(on){var f=window.PetVoice&&window.PetVoice.onstate;if(f)try{f(on)}catch(e){}}
function stopClip(){state(false);playId++;if(cur){try{cur.onended=null;cur.stop()}catch(e){}cur=null;}}
function getBuf(f){if(bufs[f])return bufs[f];var c=ac();
 var p=fetch(BASE+f+'.mp3').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(a){return new Promise(function(ok,no){c.decodeAudioData(a,ok,no)})});
 bufs[f]=p;bufN.push(f);if(bufN.length>60)delete bufs[bufN.shift()];p.catch(function(){delete bufs[f]});return p;}
function playClip(t,o){
 if(!MAN)return false;var f=MAN[vkey(t)];if(!f)return false;if(!AC&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return false;var c=ac();if(!c)return false;
 var id=++playId;
 getBuf(f).then(function(b){if(id!==playId)return;var s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.onended=function(){if(cur===s)cur=null;state(false);o.onend&&o.onend()};cur=s;state(true);s.start();})
  .catch(function(){if(id===playId)tts(t,o)});
 return true;}
function speak(t,o){
 o=o||{};
 if(!t)return null;
 try{S&&S.cancel()}catch(e){}
 stopClip();
 if(playClip(t,o))return true;
 return tts(t,o);
}
function tts(t,o){
 if(!S||!t)return null;
 try{
  S.cancel();
  if(!voice)pick();
  var u=new SpeechSynthesisUtterance(String(t));
  var st=settings(t,o.rate);
  u.lang=voice?voice.lang:'en-US';if(voice)u.voice=voice;
  u.pitch=st.pitch;u.rate=st.rate;u.volume=1;
  u.onstart=function(){state(true)};u.onend=u.onerror=function(){state(false);o.onend&&o.onend()};
  /* iOS sometimes stays paused after cancel() */
  if(S.paused)S.resume();
  S.speak(u);
  return u;
 }catch(e){return null}
}
window.PetVoice={speak:speak,pick:pick,key:vkey,has:function(t){return !!(MAN&&MAN[vkey(t)])},stop:function(){stopClip();try{S&&S.cancel()}catch(e){}},get name(){return voice?voice.name+' ('+voice.lang+')':''}};
})();
