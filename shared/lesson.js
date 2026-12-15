/* lesson.js — turns what a teacher pastes or uploads into lesson units the games can read.
   Accepts: rows copied from the LOOK "Tham chiếu khung Unit" sheet (tab separated), a simple word list (CSV/TSV),
   or JSON. Pure functions, no DOM: window.LessonParse (browser) or module.exports (node tests). */
(function(root){
'use strict';
const VI=/[ăâđêôơưàáạảãằắặẳẵầấậẩẫèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹ]/i;
const clean=s=>String(s==null?'':s).replace(/\u00a0/g,' ').replace(/\s+/g,' ').trim();
const norm=s=>clean(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const isUrl=s=>/^https?:\/\/\S+$/i.test(clean(s))||/^data:(image|audio)\//i.test(clean(s));

/* CSV / TSV with quoted cells (Google Sheets wraps cells that hold line breaks in quotes) */
function table(text){
  const t=String(text).replace(/\r\n?/g,'\n');
  const firstLines=t.split('\n').slice(0,6).join('\n');
  const sep=firstLines.includes('\t')?'\t':(firstLines.split(';').length>firstLines.split(',').length&&!firstLines.includes('\t')&&/;/.test(firstLines)&&!/,/.test(firstLines.split('\n')[0])?';':',');
  const rows=[];let row=[],cell='',q=false;
  for(let i=0;i<t.length;i++){const c=t[i];
    if(q){if(c==='"'){if(t[i+1]==='"'){cell+='"';i++}else q=false}else cell+=c;continue}
    if(c==='"'&&cell==='')q=true;
    else if(c===sep){row.push(cell);cell=''}
    else if(c==='\n'){row.push(cell);rows.push(row);row=[];cell=''}
    else cell+=c}
  row.push(cell);rows.push(row);
  return {sep,rows:rows.map(r=>r.map(x=>x.trim())).filter(r=>r.some(x=>x!==''))};
}

/* which column is which, from a header row */
const HEAD={
  book:['sach','book','level','cap do'],unit:['unit','bai'],title:['chu de','topic','title','ten bai'],
  words:['tu vung cua unit','tu vung','vocabulary','vocab','words'],g1:['ngu phap 1','grammar 1','ngu phap','grammar','mau cau','pattern','patterns'],
  g2:['ngu phap 2','grammar 2'],phonics:['phonics','ngu am'],values:['gia tri song','values','value'],
  word:['word','tu','tu moi','english','tieng anh'],vi:['vi','nghia','nghia tieng viet','meaning','vietnamese','tieng viet'],
  cat:['cat','category','loai','nhom','group'],image:['image','anh','hinh','hinh anh','picture','img'],audio:['audio','am thanh','sound','mp3'],
  sentence:['sentence','cau','cau mau','example','vi du'],color:['color','mau']
};
function headerMap(r){const m={};let hits=0;
  r.forEach((c,i)=>{const n=norm(c);for(const k in HEAD){if(m[k]==null&&HEAD[k].includes(n)){m[k]=i;hits++;break}}});
  return hits>=2||(hits>=1&&(m.word!=null||m.words!=null))?m:null}

/* English sentence patterns out of a grammar cell such as "What's this? – It's a / an + danh từ số ít." */
function patternsFrom(cell){
  const out=[];if(!cell)return out;
  clean(cell).split(/\n|;|\|/).forEach(part=>{
    let s=clean(part).replace(/\([^)]*\)/g,' ');
    if(!/[a-z]/i.test(s))return;
    s=s.replace(/\ba\s*\/\s*an\b/gi,'a').replace(/\+\s*(danh từ|noun|n\.)[^.?!–—-]*/gi,' {w}');
    s=s.replace(/(…|\.\.\.)/,' {w}').replace(/(…|\.\.\.)/g,'');
    s=s.split(/\s\+\s/)[0];
    const segs=s.split(/\s[–—-]\s/).map(x=>clean(x.split(/\s\/\s/)[0]));
    let p=segs.filter(x=>x&&!VI.test(x)).join(' ');
    p=clean(p.replace(/\s+([?.!,])/g,'$1').replace(/\{w\}\s*\?/,'{w}?'));
    if(p&&/[a-z]/i.test(p)){p=/[.?!]$/.test(p)?p:p+'.';if(!out.includes(p))out.push(p)}
  });
  return out;
}
const lettersFrom=cell=>{const m=clean(cell).match(/\b([A-Z])([a-z])\b/g)||[];return [...new Set(m.filter(x=>x[0].toLowerCase()===x[1]).map(x=>x[1]))]};
function pairsFrom(cell){const out=[];(clean(cell).match(/\b[a-z]+\s*[\/–—-]\s*[a-z]+\b/gi)||[]).forEach(x=>{const [a,b]=x.split(/\s*[\/–—-]\s*/);if(a&&b&&a.length<=6&&b.length<=6&&!/^[A-Z][a-z]$/.test(a))out.push([a.toLowerCase(),b.toLowerCase()])});return out}

/* one vocabulary cell -> word entries, keeping a Vietnamese gloss in brackets if present */
function wordsFrom(cell){
  return clean(cell).split(/[,;\n•·\/]/).map(x=>clean(x)).filter(Boolean).map(x=>{
    let vi='';x=x.replace(/\(([^)]*)\)/g,(m,g)=>{vi=clean(g);return ''});
    const parts=x.split(/\s[–—:=-]\s/);if(parts.length>1&&VI.test(parts[1])){vi=vi||clean(parts[1]);x=parts[0]}
    return {word:clean(x).replace(/[.]$/,''),vi};
  });
}

/* checks one entry: is it something a game can show and say? */
function checkWord(o){
  const w=o.word;
  if(!w)return 'trống';
  if(VI.test(w))return 'có chữ tiếng Việt';
  if(/\d/.test(w))return 'có chữ số (ví dụ "numbers 1–10" là mô tả, không phải từ)';
  if(w.split(' ').length>3)return 'dài hơn 3 chữ, giống một câu hơn là một từ';
  if(!/^[a-z][a-z' -]*$/i.test(w))return 'có ký tự lạ';
  return '';
}

function unitFromRow(r,m,i){
  const get=k=>m[k]!=null?r[m[k]]||'':'';
  const u={book:clean(get('book')),unit:clean(get('unit')).replace(/^unit\s*/i,''),title:'',titleVi:'',words:wordsFrom(get('words')),
    grammar:[get('g1'),get('g2')].map(clean).filter(Boolean),patterns:[],phonics:{letters:lettersFrom(get('phonics')),pairs:pairsFrom(get('phonics'))},values:clean(get('values'))};
  const t=clean(get('title'));const tp=t.split(/\s[–—-]\s/);u.title=clean(tp[0]);u.titleVi=clean(tp.slice(1).join(' - '));
  if(VI.test(u.title)&&!u.titleVi){u.titleVi=u.title}
  u.patterns=[...patternsFrom(get('g1')),...patternsFrom(get('g2'))];
  u.id='nhap-'+(norm(u.book+'-'+u.unit+'-'+u.title).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||('bai-'+i));
  return u;
}

/* main entry: text -> {units:[...], kind, notes:[]} */
function parse(text,fileName){
  const src=String(text||'').trim();const notes=[];
  if(!src)return {units:[],kind:'empty',notes:['Chưa có nội dung.']};
  if(/^[\[{]/.test(src)){let j;try{j=JSON.parse(src)}catch(e){return {units:[],kind:'json',notes:['JSON bị lỗi: '+e.message]}}
    let list=Array.isArray(j)?j:[j];
    if(list.length&&list.every(x=>typeof x==='string'||(x&&(x.word||x.w)&&!x.words)))list=[{title:fileName||'Bài nhập',words:list}];
    if(j&&Array.isArray(j.units))list=j.units;
    return {units:list.map((u,i)=>Object.assign({id:u.id||'nhap-json-'+i},u,{words:(typeof u.words==='string'?wordsFrom(u.words):(u.words||[]).map(x=>typeof x==='string'?{word:x}:x))})),kind:'json',notes};
  }
  const {rows,sep}=table(src);
  if(!rows.length)return {units:[],kind:'empty',notes:['Chưa có nội dung.']};
  let m=headerMap(rows[0]);const body=m?rows.slice(1):rows;
  /* a single line of words separated by commas */
  if(!m&&rows.length===1&&rows[0].length>=2&&rows[0].every(c=>c.split(' ').length<=3))return {units:[{id:'nhap-danh-sach',title:fileName||'Bài nhập',words:rows[0].map(w=>({word:clean(w)}))}],kind:'list',notes};
  /* unit-frame rows: one row per unit, the vocabulary cell holds many words */
  const looksFrame=m?m.words!=null:(body[0]&&body[0].length>=4&&body.some(r=>(r[3]||'').split(',').length>=3));
  if(looksFrame){if(!m)m={book:0,unit:1,title:2,words:3,g1:4,g2:5,phonics:6,values:7};
    const units=body.map((r,i)=>unitFromRow(r,m,i)).filter(u=>u.words.length);
    if(!m.title&&!m.book)notes.push('Không thấy dòng tiêu đề, tôi đọc theo thứ tự cột của bảng khung Unit: Sách, Unit, Chủ đề, Từ vựng, Ngữ pháp 1, Ngữ pháp 2, Phonics, Giá trị sống.');
    return {units,kind:'frame',notes}}
  /* word list: one row per word */
  if(!m)m={word:0,vi:1,cat:2,image:3,audio:4};
  const ws=body.map(r=>{const g=k=>m[k]!=null?clean(r[m[k]]):'';return {word:g('word'),vi:g('vi'),cat:g('cat'),image:g('image'),audio:g('audio'),sentence:g('sentence'),color:g('color')}}).filter(o=>o.word);
  const pats=[...new Set(ws.map(o=>o.sentence).filter(Boolean).map(s=>{const w=ws.find(o=>o.sentence===s).word;return s.replace(new RegExp('\\b'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i'),'{w}')}).filter(s=>s.includes('{w}')))];
  return {units:[{id:'nhap-'+(norm(fileName||'danh-sach').replace(/[^a-z0-9]+/g,'-')||'danh-sach'),title:(fileName||'Bài nhập').replace(/\.[a-z0-9]+$/i,''),words:ws,patterns:pats}],kind:'words',notes};
}

/* what each game needs, so the report can say which games use the lesson */
const GAMES=[
  {id:'g01',name:'Xưởng quái vật',core:'màu, số, bộ phận cơ thể'},
  {id:'g02',name:'Ná bóng bay',min:5},
  {id:'g03',name:'Đường lăn của Bobo',min:4},
  {id:'g04',name:'Trứng thần',min:3},
  {id:'g05',name:'Trống chữ',min:3},
  {id:'g06',name:'Bếp nhỏ',core:'món ăn, số lượng'},
  {id:'g07',name:'Đèn pin thám hiểm',min:5},
  {id:'g08',name:'Ếch nhảy lá sen',min:3},
  {id:'g09',name:'Tàu chữ',min:3,spell:1},
  {id:'g10',name:'Câu cá',core:'màu, to nhỏ, số đếm'},
  {id:'g11',name:'Chuột chũi nghe lời',min:4},
  {id:'g12',name:'Chạy trên mây',min:4},
  {id:'g13',name:'Tô màu theo lời',min:5},
  {id:'g14',name:'Thả bi may mắn',min:5},
  {id:'g15',name:'Sâu ăn chữ',min:4,spell:1},
  {id:'g16',name:'Vườn ghép đôi',min:4},
  {id:'g17',name:'Tháp câu',min:4},
  {id:'g18',name:'Đi chợ nhớ đồ',min:5},
  {id:'g19',name:'Simon nói',min:4},
  {id:'g20',name:'Quẹt đúng sai',min:4}
];

/* clean one unit and say what is wrong with it, in plain Vietnamese */
function validate(u,hasArt){
  const errors=[],warns=[],skipped=[];const seen={};const words=[];
  (u.words||[]).forEach(o=>{o=Object.assign({},o);o.word=clean(o.word);const why=checkWord(o);
    if(why){if(o.word)skipped.push(`"${o.word}" (${why})`);return}
    const key=o.word.toLowerCase();if(seen[key]){warns.push(`"${o.word}" bị lặp, tôi giữ một lần.`);return}seen[key]=1;
    if(o.image&&!isUrl(o.image)){warns.push(`Ảnh của "${o.word}" không phải đường link http(s), tôi dùng thẻ chữ thay ảnh.`);o.image=''}
    if(o.audio&&!isUrl(o.audio)){warns.push(`Âm thanh của "${o.word}" không phải đường link http(s), game sẽ đọc bằng giọng máy.`);o.audio=''}
    words.push(o)});
  if(skipped.length)warns.push('Bỏ qua '+skipped.length+' mục không giống từ vựng: '+skipped.slice(0,6).join(', ')+(skipped.length>6?'…':''));
  const out=Object.assign({},u,{words});
  if(!out.title)out.title=out.unit?('Unit '+out.unit):'Bài nhập';
  if(words.length<3)errors.push(`Mới có ${words.length} từ dùng được. Cần ít nhất 3 từ để game đọc theo bài.`);
  const noArt=words.filter(o=>!o.image&&!(hasArt&&hasArt(o.word)));
  if(noArt.length)warns.push(`${noArt.length} từ chưa có hình vẽ sẵn (${noArt.slice(0,5).map(o=>o.word).join(', ')}${noArt.length>5?'…':''}). Game sẽ hiện thẻ chữ màu. Thêm cột ảnh là link nếu muốn có hình.`);
  const spell=words.filter(o=>/^[a-z]{3,5}$/i.test(o.word)).length;
  const games=GAMES.map(g=>{if(g.core)return {id:g.id,name:g.name,mode:'core',why:'ôn '+g.core};
    const n=g.spell?spell:words.length;return n>=g.min?{id:g.id,name:g.name,mode:'unit'}:{id:g.id,name:g.name,mode:'fallback',why:g.spell?`cần 3 từ dài 3 đến 5 chữ cái, bài có ${n}`:`cần ${g.min} từ, bài có ${n}`}});
  if(!out.patterns||!out.patterns.length)warns.push('Chưa có câu mẫu chứa chỗ trống {w}, game dùng câu ngắn kiểu "Bag!".');
  return {unit:out,errors,warns,games,ok:!errors.length};
}

const api={parse,validate,table,patternsFrom,wordsFrom,lettersFrom,GAMES,checkWord};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LessonParse=api;
})(typeof window!=='undefined'?window:this);
