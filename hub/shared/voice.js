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
function speak(t,o){
 o=o||{};
 if(!S||!t)return null;
 try{
  S.cancel();
  if(!voice)pick();
  var u=new SpeechSynthesisUtterance(String(t));
  var st=settings(t,o.rate);
  u.lang=voice?voice.lang:'en-US';if(voice)u.voice=voice;
  u.pitch=st.pitch;u.rate=st.rate;u.volume=1;
  if(o.onend){u.onend=o.onend;u.onerror=o.onend;}
  /* iOS sometimes stays paused after cancel() */
  if(S.paused)S.resume();
  S.speak(u);
  return u;
 }catch(e){return null}
}
window.PetVoice={speak:speak,pick:pick,stop:function(){try{S&&S.cancel()}catch(e){}},get name(){return voice?voice.name+' ('+voice.lang+')':''}};
})();
