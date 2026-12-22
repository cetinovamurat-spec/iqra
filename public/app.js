/* Iqra', l'islam pas à pas : l'application.
   Une page par ancre (#sira-7, #module-foi…), dessinée ici à partir de content.json. Pas de dépendance, sauf adhan.min.js pour les horaires de prière.
   Ordre du fichier : briques, état et sauvegarde, dates, contenu, pages du parcours, niveaux et accueil, Coran, pratique, sciences, ciel, parcours et tuiles,
   recherche, récitation, mosquées, rubriques, synchronisation, espace érudit, profil, routeur, actions, démarrage. */
{
const $=s=>document.querySelector(s);
const V=$('#view');
/* le texte sûr pour la page ; les signes de pause du Coran ne se séparent pas de leur mot */
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/ (?=[\u06D6-\u06DC\u06E9])/g,'\u00a0');
/* le point entre deux éléments d'une ligne. Dans une page, c'est un espace ordinaire où le point est dessiné (.pm), et ce qui suit reste d'un bloc (.ps) :
   si la ligne se coupe, elle se coupe là, l'espace disparaît et le point avec lui. Ailleurs, le point reste collé à ses voisins. */
const PM=/ · /g,sep=h=>h.replace(/<textarea[\s\S]*?<\/textarea>|<[^>]*>|\u00a0·\u00a0((?:(?!\u00a0·\u00a0)[^<])*)/g,(m,x)=>{
  if(m[0]==='<')return m;const t=x.trimEnd();return'<span class="pm"> </span>'+(t?'<span class="ps">'+t+'</span>':'')+x.slice(t.length)});
const nb=s=>(String(s).split(' · ').length>3?String(s):String(s).replace(PM,'\u00a0·\u00a0')).replace(/« /g,'«\u00a0').replace(/ »/g,'\u00a0»').replace(/ :/g,'\u00a0:').replace(/[ \u202f]([;!?])/g,'\u00a0$1').replace(/([A-Za-zÀ-ÿ0-9)\]’'])([;!?])(?=[\s»”)]|$)/g,'$1\u00a0$2').replace(/([A-Za-zÀ-ÿ)’']):(?=\s)/g,'$1\u00a0:').replace(/(\d)-(\d)/g,'$1\u2011$2').replace(/(^|[\s(])(versets?|sourate|n°|nos?|jours?|leçon|épisode|étape|fiche|page|juz'|vers|an|en|à|de|et|sur) (?=\d)/gi,'$1$2\u00a0').replace(/(\d) (?=(?:jours?|versets?|sourates?|leçons?|épisodes?|étapes?|fiches?|questions?|mots|lettres|portraits|récits|hadiths|minutes?|heures?|ans|volumes|invocations?|actions?|juz'|fois|km)(?![A-Za-zÀ-ÿ]))/g,'$1\u00a0');
const ARR=/[؀-ۿ]+(?:[  ][؀-ۿ]+)*/g;
const fmt=s=>esc(nb(s).replace(/-(?=(?:mêmes?|ci|là|midi)(?![A-Za-zÀ-ÿ]))/g,'\u2011')).replace(/ (?=ﷺ)/g,'\u00a0').replace(/\b(Al|An|Ach|Ad|At|As|Ar|Az|Ath|al|an|ach|ad|at|as|ar|az|ath|adh|aq)-/g,'$1\u2011').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(ARR,m=>'<span class="ari'+(m.length<16?' uni':'')+'" lang="ar" dir="rtl">'+m+'</span>').replace(/ﷺ/g,'<span class="saw">ﷺ</span>');
const phs=s=>esc(nb(s)).replace(/-/g,'\u2011');
const pl=(n,w,ws)=>n+'\u00a0'+(n>1?(ws||w+'s'):w);
const STAR='M20 1.6L25.4 7L33 7L33 14.6L38.4 20L33 25.4L33 33L25.4 33L20 38.4L14.6 33L7 33L7 25.4L1.6 20L7 14.6L7 7L14.6 7Z';
const ic=p=>'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
const I={
 chev:ic('<path d="M9 5l7 7-7 7"/>'),
 check:ic('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
 lock:ic('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
 info:ic('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.4"/>'),
 q:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+STAR+'" fill="currentColor"/></svg>',
};
const MI={
 star:'<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><path d="'+STAR+'" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>',
 prayer:ic('<path d="M6 21V11a6 6 0 0 1 12 0v10M3.5 21h17M12 2.5V5M9.5 21v-5a2.5 2.5 0 0 1 5 0v5"/>'),
 scale:ic('<path d="M12 4v16M7.5 20h9M5 7.5h14M5 7.5L2.5 13a2.5 2.5 0 0 0 5 0zM19 7.5L16.5 13a2.5 2.5 0 0 0 5 0z"/>'),
 hands:ic('<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>'),
 lamp:ic('<path d="M9 3h6M12 3v2.5M8 10a4 4 0 0 1 8 0v6H8zM6.5 16h11l-1.5 4.5h-8z"/>'),
 maison:ic('<path d="M4 11l8-6.5 8 6.5v8.5H4zM10 19.5v-5h4v5"/>'),
 valise:ic('<rect x="3.5" y="8" width="17" height="12" rx="2.5"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M8.5 8v12M15.5 8v12"/>'),
 book:ic('<path d="M12 6.5C10 5 7 4.6 3.5 5v12c3.5-.4 6.5 0 8.5 1.5 2-1.5 5-1.9 8.5-1.5V5C17 4.6 14 5 12 6.5zM12 6.5v12"/>'),
 moon:ic('<path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10z"/>'),
 abc:'<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><text x="12" y="19" text-anchor="middle" font-size="19" font-family="Amiri,Geeza Pro,serif" fill="currentColor">ب</text></svg>',
};

/* ---------- état et sauvegarde ---------- */
const KEY='iqra.v1';
const fresh=()=>({v:1,ep:0,done:{},defi:{},memo:{},seen:{},quiz:{},juz:{},fav:{},jr:{},voc:{},mr:{},hd:{},vnew:{},gr:{},tf:{},si:{},cp:{},pp:{},nm:{},rm:{},rmc:{},ak:{},akd:{},nu:{},hj:{},sc:{},md:{},bm:null,bmt:0,set:{arz:1,ar:true,ph:true,fr:true,tr:true,free:false,lvl:0,loc:null,pm:'mwl',asr:'shafi',pmok:false,ciel:'auto',tz:1},st:0,intro:false});
const norm=o=>Object.assign(fresh(),o,{set:Object.assign(fresh().set,(o&&o.set)||{})});
let S=fresh();
try{const raw=localStorage.getItem(KEY);if(raw)S=norm(JSON.parse(raw))}catch(e){}
/* une date abîmée ne doit pas bloquer l'accueil : on l'écarte */
for(const k in S.done)if(!/^\d{4}-\d\d-\d\d$/.test(S.done[k]))delete S.done[k];
const saveLocal=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const R={ref:null,ready:false,ro:false,busy:false,again:false,t:0};
function commit(){saveLocal();clearTimeout(R.t);R.t=setTimeout(push,700)}
async function push(){
  if(!R.ref||!R.ready||R.ro)return;
  if(R.busy){R.again=true;return}
  R.busy=true;
  try{await R.ref.set(JSON.parse(JSON.stringify(S)))}catch(e){const c=e&&e.code;if(c==='invalid_argument'||c==='not_granted'||c==='revoked'||c==='capability_disabled')R.ro=true}
  R.busy=false;
  if(R.again){R.again=false;push()}
}
const isOn=(o,k)=>(o&&o[k]||0)>0;
function lww(a,b){const o=Object.assign({},a||{});for(const[k,v]of Object.entries(b||{}))if(!(k in o)||Math.abs(v)>Math.abs(o[k]))o[k]=v;return o}
function merge(a,b){
  if(!b||typeof b!=='object')return a;
  const ea=a.ep||0,eb=b.ep||0;
  if(eb>ea)return norm(JSON.parse(JSON.stringify(b)));
  if(ea>eb)return a;
  const m=JSON.parse(JSON.stringify(a));
  for(const[k,v]of Object.entries(b.done||{}))if(!m.done[k]||v<m.done[k])m.done[k]=v;
  m.defi=lww(a.defi,b.defi);m.memo=lww(a.memo,b.memo);
  m.seen=Object.assign({},b.seen||{},a.seen||{});
  for(const[k,v]of Object.entries(b.quiz||{}))m.quiz[k]=Math.max(+v||0,m.quiz[k]||0);
  if((b.st||0)>(a.st||0)){m.set=Object.assign({},m.set,b.set||{});m.st=b.st}
  m.intro=!!(a.intro||b.intro);
  m.juz=lww(a.juz,b.juz);m.fav=lww(a.fav,b.fav);m.hd=lww(a.hd,b.hd);m.gr=lww(a.gr,b.gr);m.tf=lww(a.tf,b.tf);m.si=lww(a.si,b.si);m.cp=lww(a.cp,b.cp);m.pp=lww(a.pp,b.pp);m.nm=lww(a.nm,b.nm);m.rm=lww(a.rm,b.rm);m.rmc=lww(a.rmc,b.rmc);m.ak=lww(a.ak,b.ak);m.akd=lww(a.akd,b.akd);m.nu=lww(a.nu,b.nu);m.hj=lww(a.hj,b.hj);m.sc=lww(a.sc,b.sc);m.md=lww(a.md,b.md);
  const byT=(x,y)=>{const o=Object.assign({},x||{});for(const[k,v]of Object.entries(y||{}))if(v&&(!o[k]||(v.t||0)>(o[k].t||0)))o[k]=v;return o};m.voc=byT(a.voc,b.voc);m.mr=byT(a.mr,b.mr);
  m.vnew=Object.assign({},a.vnew||{});for(const[k,v]of Object.entries(b.vnew||{}))m.vnew[k]=Math.max(m.vnew[k]||0,v);
  const tv=x=>x?Math.max(x.del||0,x.t||0):0;m.jr=Object.assign({},a.jr||{});for(const[k,v]of Object.entries(b.jr||{}))if(!m.jr[k]||tv(v)>tv(m.jr[k])||(v.del&&!m.jr[k].del))m.jr[k]=v;
  if((b.bmt||0)>(a.bmt||0)){m.bm=b.bm;m.bmt=b.bmt}
  return m;
}
async function sync(){
  const c=window.claude;if(!c||typeof c.use!=='function')return;
  let db=null,u=null;try{[db,u]=await Promise.all([c.use('db'),c.use('user')])}catch(e){return}
  if(!db||!u)return;
  let id=null;try{id=await u.id()}catch(e){}
  if(!id)return;
  let ref;try{ref=db.doc('data/users/'+id+'/progress')}catch(e){return}
  R.ref=ref;
  const tm=setTimeout(()=>{R.slow=true},10000);
  ref.onSnapshot(snap=>{
    if(snap.metadata&&snap.metadata.fromCache&&!snap.exists)return;
    if(!snap.metadata||!snap.metadata.fromCache){clearTimeout(tm);R.ready=true;R.slow=false}
    const m=merge(S,snap.exists?snap.data():null);
    if(JSON.stringify(m)!==JSON.stringify(S)){S=m;saveLocal();render()}
    else if(cur.v==='progres')render();
  },()=>{clearTimeout(tm);R.dead=true});
}

/* ---------- dates ---------- */
const p2=n=>String(n).padStart(2,'0');
const ymd=t=>t.getFullYear()+'-'+p2(t.getMonth()+1)+'-'+p2(t.getDate());
const today=()=>ymd(new Date());
const pd=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const addDays=(s,n)=>{const t=pd(s);t.setDate(t.getDate()+n);return ymd(t)};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const fr=(d,o)=>{try{return new Intl.DateTimeFormat('fr-FR',o).format(d)}catch(e){return d.toLocaleDateString()}};
let HF=null;
try{HF=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'});if(String(HF.resolvedOptions().calendar).indexOf('islamic')<0)HF=null}catch(e){HF=null}
function hijri(d){if(!HF)return null;try{const p={};for(const x of HF.formatToParts(d))p[x.type]=x.value;const r={d:+p.day,m:+p.month,y:parseInt(p.year,10)};return(r.d&&r.m>=1&&r.m<=12&&r.y>1400&&r.y<1700)?r:null}catch(e){return null}}
function hijriStr(d){const h=hijri(d);return h?h.d+' '+D.meta.months[h.m-1].fr.toLowerCase()+' '+h.y:''}
function ramadan(){
  const t=new Date();t.setHours(12,0,0,0);const h=hijri(t);if(!h)return null;
  if(h.m===9)return{now:true,day:h.d,y:h.y};
  const x=new Date(t);
  for(let i=1;i<400;i++){x.setDate(x.getDate()+1);const k=hijri(x);if(k&&k.m===9&&k.d===1)return{days:i,date:new Date(x),y:k.y}}
  return null;
}

/* ---------- progression ---------- */
const nDone=()=>Object.keys(S.done).length;
function curDay(){for(let d=1;d<=30;d++)if(!S.done[d])return d;return 31}
function canOpen(d){if(S.set.free||S.done[d])return true;const c=curDay();if(d!==c)return false;return d===1||(!!S.done[d-1]&&S.done[d-1]<today())}
function todayDay(){const c=curDay();if(c>30)return 31;return canOpen(c)?c:c-1}
function streak(){const ds=new Set(Object.values(S.done));let t=today();if(!ds.has(t))t=addDays(t,-1);let n=0;while(ds.has(t)){n++;t=addDays(t,-1)}return n}
function bestStreak(){const a=[...new Set(Object.values(S.done))].sort();let b=0,c=0,prev=null;for(const d of a){c=(prev&&addDays(prev,1)===d)?c+1:1;if(c>b)b=c;prev=d}return b}
const memoCount=()=>D.surahs.filter(s=>isOn(S.memo,s.id)).length;

/* ---------- contenu ---------- */
let D=null;const QUIZ={};
function index(arr){
  D={days:[],letters:[],lesson:{},phrases:[],say:{},modules:[],mod:{},surahs:[],sur:{},quiz:[],sm:[],adhkar:[],dk:{},hadiths:[],vocab:[],gram:[],tafs:{},sira:[],comp:[],cpi:{},proph:[],ppi:{},names:[],rmd:[],akh:[],aki:{},fq:[],fqi:{},nu:[],nui:{},hj:[],hji:{},scc:{coran:[],hadith:[]},sci:{}};
  for(const r of arr){
    if(r.k==='meta')D.meta=r;else if(r.k==='day')D.days[r.d-1]=r;else if(r.k==='letter')D.letters[r.i-1]=r;
    else if(r.k==='lesson')D.lesson[r.d]=r;else if(r.k==='phrase')D.phrases.push(r);else if(r.k==='say')D.say[r.id]=r;
    else if(r.k==='module'){D.modules.push(r);D.mod[r.id]=r}else if(r.k==='surah'){D.surahs.push(r);D.sur[r.id]=r}else if(r.k==='quiz')D.quiz.push(r);
    else if(r.k==='sm')D.sm[r.n-1]=r;else if(r.k==='adhkar'){D.adhkar.push(r);D.dk[r.id]=r}
    else if(r.k==='hadith')D.hadiths[r.n-1]=r;else if(r.k==='vocab')D.vocab=r.items;else if(r.k==='gram')D.gram[r.n-1]=r;else if(r.k==='tafsir')D.tafs[r.id]=r;else if(r.k==='sira')D.sira[r.n-1]=r;else if(r.k==='comp'){D.comp[r.n-1]=r;D.cpi[r.id]=r}else if(r.k==='proph'){D.proph[r.n-1]=r;D.ppi[r.id]=r}else if(r.k==='name')D.names[r.n-1]=r;else if(r.k==='rmd')D.rmd[r.n]=r;else if(r.k==='akh'){D.akh[r.n-1]=r;D.aki[r.id]=r}else if(r.k==='fq'){D.fq[r.n-1]=r;D.fqi[r.id]=r}else if(r.k==='nu'){D.nu[r.n-1]=r;D.nui[r.id]=r}else if(r.k==='hj'){D.hj[r.n-1]=r;D.hji[r.id]=r}else if(r.k==='sc'){(D.scc[r.c]=D.scc[r.c]||[])[r.n-1]=r;D.sci[r.c+'-'+r.id]=r}
  }
  buildQuiz();akQuiz();
}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuffle(a).slice(0,n);
function buildQuiz(){
  for(const q of D.quiz){
    QUIZ[q.id]={t:q.t,sub:q.sub,n:q.qs.length,tab:'apprendre',gen:()=>shuffle(q.qs).map(x=>{
      if(q.cats)return{q:x.q,o:D.meta.cats,a:x.a,e:x.e,cat:true};
      const o=shuffle(x.o.map((t,j)=>({t,j})));return{q:x.q,o:o.map(y=>y.t),a:o.findIndex(y=>y.j===x.a),e:x.e};
    })};
  }
  const L=()=>D.letters;
  QUIZ.lettres={t:'Reconnaître les lettres',sub:'10 lettres à identifier',n:10,tab:'lire',gen:()=>pick(L(),10).map(l=>{const o=shuffle([l,...pick(L().filter(x=>x!==l),3)]);return{glyph:l.ar,q:'Quelle est cette lettre ?',o:o.map(x=>x.name+'\u00a0·\u00a0« '+x.snd+' »'),a:o.indexOf(l),e:l.name+' : '+l.x}})};
  const C=[['ب','b'],['ت','t'],['ج','j'],['د','d'],['ر','r'],['ز','z'],['س','s'],['ش','ch'],['ف','f'],['ك','k'],['ل','l'],['م','m'],['ن','n']];
  const VW=[['َ','a','ا','â'],['ِ','i','ي','î'],['ُ','ou','و','oû']];
  QUIZ.syllabes={t:'Lire des syllabes',sub:'Lettres et voyelles, 10 syllabes',n:10,tab:'lire',gen:()=>Array.from({length:10},()=>{
    const c=C[Math.floor(Math.random()*C.length)],vi=Math.floor(Math.random()*3),v=VW[vi],lg=Math.random()<.3;
    const glyph=c[0]+v[0]+(lg?v[2]:'');const ok=c[1]+(lg?v[3]:v[1]);
    const other=C.filter(x=>x!==c)[Math.floor(Math.random()*(C.length-1))];
    const set=[ok,...VW.filter((_,j)=>j!==vi).map(w=>c[1]+(lg?w[3]:w[1])),other[1]+(lg?v[3]:v[1])];
    const o=shuffle(set);
    return{glyph,q:'Comment se lit cette syllabe ?',o,a:o.indexOf(ok),e:lg?'La voyelle est suivie de '+v[2]+' : elle s\'allonge.':'Le petit signe indique la voyelle « '+v[1]+' ».'};
  })};
  QUIZ.mots={t:'Lire des mots',sub:'10 mots de la foi à déchiffrer',n:10,tab:'lire',gen:()=>pick(L(),10).map(l=>{const o=shuffle([l,...pick(L().filter(x=>x!==l),3)]);return{glyph:l.word.ar,q:'Comment se lit ce mot ?',o:o.map(x=>x.word.ph),a:o.indexOf(l),e:'« '+l.word.ph+' » : '+l.word.fr+'.'}})};
}

/* ---------- briques d'affichage ---------- */
/* un extrait isolé : pas de virgule à la fin ; un guillemet que le découpage a laissé ouvert est refermé, un guillemet fermant sans début est retiré (ou reçoit son début) */
function cite(L,a='“',z='”'){
  const r=L.map(x=>tidy(x,a,z)),k=r.length-1,A=a.trim(),Z=z.trim();let d=0,o=0;
  r[k]=r[k].replace(/[\s,;:–]+$/,'');
  for(const c of r.join('\n'))if(c===A)d++;else if(c===Z){if(d)d--;else o++}
  if(o){const e=r[k].match(new RegExp('\\s*'+Z+'([.!?…]?)$'));if(e&&o===1)r[k]=r[k].slice(0,e.index)+e[1];else r[0]=a+r[0]}
  if(d&&!r[k].endsWith(Z))r[k]+=z;
  return r;
}
const quote=q=>{const L=cite(q.vs||[q.x]),lg=L.join(' ').length>150;
  return'<blockquote class="quote'+(lg?' long':'')+'"><p>'+(q.vs?L.map((v,i)=>{const k=v.indexOf(' ');return'<span class="qvw"><span class="qvn">'+(q.v0+i)+'</span>'+fmt(k<0?v:v.slice(0,k))+'</span>'+(k<0?'':' '+fmt(v.slice(k+1)))}).join(' '):fmt(L[0]))+'</p><cite>'+fmt(q.ref)+'</cite></blockquote>'};
function sayBox(s){if(typeof s==='string')s=D.say[s];if(!s)return'';return'<div class="say"><p class="ar" lang="ar" dir="rtl">'+esc(s.ar)+'</p>'+(S.set.ph?'<p class="ph">'+phs(s.ph)+'</p>':'')+'<p class="fr">'+fmt(s.fr)+'</p>'+(s.when?'<p class="when">'+fmt(s.when)+'</p>':'')+'</div>'}
const dots=a=>'<ul class="dots">'+a.map(t=>'<li>'+fmt(t)+'</li>').join('')+'</ul>';
const DB={p:a=>a.map(t=>'<p>'+fmt(t)+'</p>').join(''),list:dots,q:quote,say:sayBox};DB.p2=DB.p;
function forms(l){const a=l.ar,t='ـ';const f=l.nc?[a,a,t+a,t+a]:[a,a+t,t+a+t,t+a];return'<div class="forms">'+f.map((x,i)=>'<div><span class="ar" lang="ar">'+esc(x)+'</span><small>'+['Isolée','Début','Milieu','Fin'][i]+'</small></div>').join('')+'</div>'}
const word=w=>'<div class="word"><span class="ar" lang="ar">'+esc(w.ar)+'</span><span><i class="ph">'+phs(w.ph)+'</i><br>'+fmt(w.fr)+'</span></div>';
function twin(l){const t=D.meta.twins.find(x=>x.split(' ').includes(l.ar));return t?'<p class="note">'+I.info+'<span>'+fmt('Même forme, points différents : '+t.split(' ').join('  ')+'. Seuls les points permettent de les distinguer.')+'</span></p>':''}
function lessonHTML(ls){
  return'<p>'+fmt(ls.x)+'</p><div class="sigs">'+ls.items.map(it=>'<div><span class="ar" lang="ar">'+esc(it.ar)+'</span><b>'+phs(it.ph)+'</b><small>'+fmt(it.n+(it.x?'\u00a0·\u00a0'+it.x:''))+'</small></div>').join('')+'</div><p>'+fmt(ls.x2)+'</p>'
   +(ls.items2?'<div class="sigs">'+ls.items2.map(it=>'<div><span class="ar" lang="ar">'+esc(it.ar)+'</span><b>'+phs(it.ph)+'</b></div>').join('')+'</div>':'')
   +(ls.reading?'<div class="read">'+ls.reading.map(w=>'<div><span class="ar" lang="ar">'+esc(w.ar)+'</span><i>'+phs(w.ph)+'</i><small>'+fmt(w.fr)+'</small></div>').join('')+'</div>':'')
   +(ls.x3?'<p class="note">'+I.info+'<span>'+fmt(ls.x3)+'</span></p>':'');
}
/* une ligne numérotée. on : déjà fait (cercle plein, et la coche prend la place de la flèche) ; dit : le mot lu par un lecteur d'écran ;
   o.r : la fin de ligne ; o.href : un lien extérieur ; o.c : une classe ; o.brut : titre venu d'ailleurs, sans mise en forme */
const nrow=(h,n,t,sub,on,dit,o={})=>'<a class="row'+(o.c||'')+'" href="'+(o.href?o.href+'" target="_blank" rel="noopener':'#'+h)+'"><span class="num'+(on?' on':'')+(n>99?' n3':'')+'"><b>'+n+'</b></span><span><b>'+(o.brut?esc(t):fmt(t))+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span>'
  +(o.r||(on?'<span class="fait">'+I.check+'<span class="vh">'+dit+'</span></span>':'<span class="chev">'+I.chev+'</span>'))+'</a>';
const arc=(ar,sub)=>'<span class="arc"><span class="arn" lang="ar">'+esc(ar)+'</span><small>'+sub+'</small></span>';
const row=(h,ico,t,sub,right)=>'<a class="row" href="#'+h+'"><span class="ico">'+ico+'</span><span><b>'+fmt(t)+'</b>'+(sub?'<small>'+nb(sub)+'</small>':'')+'</span>'+(right||'<span class="chev">'+I.chev+'</span>')+'</a>';
const prog=d=>'<div class="prog" role="img" aria-label="'+pl(nDone(),'jour validé','jours validés')+' sur 30">'+Array.from({length:30},(_,i)=>'<i class="'+(S.done[i+1]?'on':i+1===d?'now':'')+'"></i>').join('')+'</div>';
const nv=s=>s.verses.length;
/* le pied d'une page : l'étape d'avant, l'étape d'après, avec leur titre. p, n = [ancre, étape, titre] ; sans suite : le sommaire */
const pnav=(p,n)=>{const c=(x,s)=>x?'<a class="'+s+'" href="#'+esc(x[0])+'"><small>'+fmt(x[1])+'</small>'+(x[2]?'<b>'+fmt(x[2])+'</b>':'')+'</a>':'<span></span>';return'<nav class="pn" aria-label="Page précédente et page suivante">'+c(p,'pp')+c(n,'pnx')+'</nav>'};
/* le bouton « c'est lu » d'une page : a = l'action, d = sa donnée */
const lu=(act,d,on,oui,non)=>'<button class="btn wide'+(on?' ok':'')+'" data-a="'+act+'" '+d+' aria-pressed="'+on+'">'+(on?I.check+oui:non)+'</button>';

/* ---------- vues ---------- */
function hero(d){
  const l=d<=28?D.letters[d-1]:null,ls=D.lesson[d];
  return skyHero({k:'Jour '+d+' sur 30\u00a0·\u00a0'+(l?'lettre du jour':'leçon de lecture'),t:esc(l?l.name:ls.t),s:fmt(l?'Se prononce « '+l.snd+' »':(d===29?'Fatha, kasra, damma et soukoûn':'Et ta première lecture')),link:l?'<a class="hlink" href="#lettre-'+d+'">Voir la lettre en détail</a>':'',w:l?l.ar:(d===29?'بَ':'بّ'),full:true,prog:prog(d)});
}
function knowCard(d,isToday){
  const x=D.days[d-1],done=S.done[d];let body='';
  for(const k of Object.keys(x))if(DB[k])body+=DB[k](x[k]);
  let acts='';
  if(done){
    acts='<p class="okline">'+I.check+'Compris '+(done===today()?'aujourd\'hui':'le '+esc(fr(pd(done),{day:'numeric',month:'long'})))+'</p>';
    if(isToday&&d<30&&!canOpen(d+1))acts+='<p class="mut">'+fmt('Le jour '+(d+1)+' s\'ouvrira demain. À demain, in châ\' Allâh !')+'</p>';
    else if(d<30&&canOpen(d+1))acts+='<div class="acts"><a class="btn" href="#jour-'+(d+1)+'">Jour '+(d+1)+'</a></div>';
  }else if(canOpen(d))acts='<div class="acts"><button class="btn" data-a="done" data-d="'+d+'">'+I.check+'J\'ai compris</button></div>';
  return'<article class="card"><p class="cat">'+esc(x.cat)+'</p><h2>'+fmt(x.t)+'</h2>'+body
   +'<div class="term"><span class="ar" lang="ar">'+esc(x.term.ar)+'</span><span><i>'+phs(x.term.ph)+'</i><br>'+fmt(x.term.fr)+'</span></div>'
   +'<p class="keep"><span>'+fmt('À retenir : '+x.keep)+'</span></p>'
   +(x.src?'<p class="src">'+fmt('Source : '+x.src)+'</p>':'')
   +acts+(x.go?'<div class="acts"><a class="btn2" href="#'+esc(x.go.h)+'">'+fmt(x.go.l)+'</a></div>':'')+'</article>';
}
function defiCard(d){const x=D.days[d-1],on=isOn(S.defi,d);return'<section class="card defi"><p class="cat">Défi du jour</p><p>'+fmt(x.defi)+'</p>'+(canOpen(d)?'<button class="chk" data-a="defi" data-d="'+d+'" aria-pressed="'+on+'">'+(on?I.check+'Défi relevé':'Je relève le défi')+'</button>':'')+'</section>'}
function letterCard(d){
  if(d>28)return'<section class="card"><p class="cat">Leçon de lecture</p><h2 class="h3">'+esc(D.lesson[d].t)+'</h2>'+lessonHTML(D.lesson[d])+'</section>';
  const l=D.letters[d-1];
  return'<section class="card"><p class="cat">La lettre du jour</p><div class="lc"><span class="ar" lang="ar">'+esc(l.ar)+'</span><div><h2 class="h3">'+esc(l.name)+'</h2><p class="mut">'+fmt(l.arname+'\u00a0·\u00a0se prononce\u00a0« '+l.snd+' »')+'</p></div></div><p>'+fmt(l.x)+'</p>'+forms(l)+word(l.word)+'<div class="acts"><a class="btn2" href="#lettre-'+l.i+'">Toute la lettre</a><a class="btn2" href="#quiz-lettres">S\'entraîner</a></div></section>';
}
function ramadanCard(){
  const r=ramadan();if(!r)return'';
  if(r.now){const L=S.set.loc,t=L?ptDay(0):null;return'<section class="card ram"><div class="rnum"><b>'+r.day+'</b><span>Ramadan</span></div><div><h2 class="h3">Ramadan moubârak !</h2><p>'+fmt('C\'est le jour '+r.day+' du mois de Ramadan '+r.y+', selon le calendrier Umm al-Qura. Que ton jeûne soit accepté !')+'</p><div class="acts"><a class="btn2" href="#ramadan-'+Math.min(r.day,30)+'">La leçon du jour</a></div>'+(t?'<p class="ramt"><span>Début du jeûne <b>'+hm(t.fajr,L.tz)+'</b></span><span>Rupture <b>'+hm(t.maghrib,L.tz)+'</b></span></p>':'')+'</div></section>'}
  return'<section class="card ram"><div class="rnum"><b>'+r.days+'</b><span>'+(r.days>1?'jours':'jour')+'</span></div><div><h2 class="h3">Avant Ramadan '+r.y+'</h2><p>'+fmt('Début estimé le '+fr(r.date,{weekday:'long',day:'numeric',month:'long',year:'numeric'})+', selon le calendrier Umm al-Qura. La date exacte sera annoncée par ta mosquée.')+'</p><div class="acts"><a class="btn2" href="#ramadan-0">Se préparer au Ramadan</a></div></div></section>';
}
function pathCard(){
  return'<section class="card"><h2 class="h3">Ton parcours de 30 jours</h2><p class="mut">'+fmt(S.set.free?'Mode libre : les 30 jours sont ouverts.':'Un nouveau jour s\'ouvre chaque jour, une fois le précédent validé.')+'</p><div class="g30">'
   +Array.from({length:30},(_,i)=>{const d=i+1,st=S.done[d]?'done':canOpen(d)?'open':'lock';return st==='lock'?'<span class="lock" aria-label="Jour '+d+', pas encore ouvert">'+d+'</span>':'<a class="'+st+'" href="#jour-'+d+'" aria-label="Jour '+d+(st==='done'?', validé':', à découvrir')+'">'+d+'</a>'}).join('')+'</div></section>';
}
function welcome(){return'<section class="card welcome"><h2>Bienvenue !</h2><p>'+fmt('Chaque jour, en trois minutes environ :')+'</p><ol class="wl">'+[['Une connaissance','sur l\'islam'],['Une lettre','de l\'alphabet arabe'],['Un petit défi','pour la mettre en pratique']].map(([b,x])=>'<li><b>'+b+'</b> '+fmt(x)+'</li>').join('')+'</ol><p>'+fmt('En trente jours, tu connaîtras les bases de l\'islam et tout l\'alphabet. Comme l\'a dit le Prophète ﷺ : « Les actes les plus aimés d\'Allah sont les plus réguliers, même s\'ils sont peu nombreux. »')+'</p><button class="btn" data-a="intro">C\'est parti</button></section>'}
function vPath(home){
  const d=todayDay();
  if(d>30){const hd=hijriStr(new Date());return skyHero({k:'Parcours terminé',t:'Bravo !',s:fmt('Trente jours, trente connaissances, tout l\'alphabet.'),prog:prog(0)})+'<div class="wrap stack">'+rmTop()+(home?dhTop()+nuCard():'')+'<section class="card"><h2>Et maintenant ?</h2>'+dots(['Apprends les sourates courtes par cœur, une à une.','Entraîne-toi à lire l\'arabe chaque jour avec les exercices.','Relis tes jours préférés : ils restent tous ouverts.','Rapproche-toi d\'une mosquée ou d\'un enseignant de confiance.'])+'<div class="acts"><a class="btn" href="#coran">Choisir une sourate</a><a class="btn2" href="#lire">S\'entraîner à lire</a></div></section>'+rmEnd()+pathCard()+'</div>'}
  return hero(d)+'<div class="wrap stack">'+(S.intro?'':welcome())+rmTop()+(home?dhTop()+nuCard():'')+knowCard(d,true)+defiCard(d)+letterCard(d)+(home?reviewCard()+prayerCard()+votdCard()+nomCard():'')+rmEnd()+pathCard()+'</div>';
}
function vDay(r){
  const d=r.d;
  if(!canOpen(d))return'<div class="wrap stack"><section class="card lock">'+I.lock+'<h1 class="h2">Jour '+d+'</h1><p>'+fmt('Ce jour s\'ouvrira plus tard. Un jour à la fois : c\'est la régularité qui compte !')+'</p><a class="btn" href="#aujourdhui">Revenir à aujourd\'hui</a></section></div>';
  const J=k=>['jour-'+k,'Jour '+k,D.days[k-1].t],nav=pnav(d>1?J(d-1):null,d<30&&canOpen(d+1)?J(d+1):null);
  return hero(d)+'<div class="wrap stack">'+knowCard(d,false)+defiCard(d)+letterCard(d)+nav+'</div>';
}
/* l'en-tête d'une page : le mot arabe se pose sur l'horizon ; el : la formule de respect, pour un nom de Dieu, un prophète ou un compagnon */
const head=(big,t,sub,extra,el)=>'<section class="band pagehead'+(el?' pers':'')+'"><div class="wrap">'+(big?'<p class="big ar" lang="ar"'+(el?' dir="rtl"':' aria-hidden="true"')+' style="'+posemot(big,1.16)+'">'+(el?'<span>'+big+'</span><small>'+el+'</small>':big)+'</p>':'')+'<h1>'+fmt(t)+'</h1>'+(sub?'<p>'+fmt(sub)+'</p>':'')+(extra||'')+'</div></section>';
function blk(b){
  switch(b.t){
  case'p':return'<p>'+fmt(b.x)+'</p>';
  case'arq':return'<p class="arq"><span class="ar" lang="ar" dir="rtl">'+esc(b.ar)+'</span>'+(b.ph?'<small>'+esc(b.ph)+'</small>':'')+'</p>';
  case'h':return'<h2 class="bh">'+fmt(b.x)+'</h2>';
  case'list':return dots(b.items);
  case'quote':return quote(b);
  case'note':return'<p class="note">'+I.info+'<span>'+fmt(b.x)+'</span></p>';
  case'go':return'<div class="acts"><a class="btn2" href="#'+esc(b.h)+'">'+fmt(b.l)+'</a></div>';
  case'cards':return'<div class="mcards">'+b.items.map(c=>'<div class="mcard"><div class="mct"><b>'+fmt(c.h)+'</b><span class="ar" lang="ar">'+esc(c.ar)+'</span></div><p>'+fmt(c.x)+'</p></div>').join('')+'</div>';
  case'steps':return'<ol class="steps">'+b.items.map(s=>'<li><b>'+fmt(s.h)+'</b><span>'+fmt(s.x)+'</span>'+(s.say?sayBox(s.say==='wudu'?D.say.wudu:s.say):'')+(s.go?'<br><a class="lnk" href="#'+esc(s.go.h)+'">'+fmt(s.go.l)+' ›</a>':'')+'</li>').join('')+'</ol>';
  case'table':return'<div class="tbl"><table><thead><tr>'+b.head.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+b.rows.map(r=>'<tr>'+r.map(c=>/^[\u0600-\u06ff\u2234 ]+$/.test(c)?'<td class="tar'+(/ /.test(c)?' tw':'')+'"><span class="ar" lang="ar">'+esc(c)+'</span></td>':'<td>'+fmt(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  case'scale':return'<div class="scale">'+b.items.map(c=>'<div class="sc c-'+esc(c.c)+'"><div><h2 class="h4">'+fmt(c.h)+'</h2><span class="ar" lang="ar">'+esc(c.ar)+'</span></div><p>'+fmt(c.x)+'</p><p class="ex">'+fmt('Exemples : '+c.ex)+'</p></div>').join('')+'</div>';
  case'rights':return'<div class="rights">'+b.items.map(c=>'<div><b>'+fmt(c.h)+'</b><p>'+fmt(c.x)+'</p>'+(c.ref?'<small>'+fmt(c.ref)+'</small>':'')+'</div>').join('')+'</div>';
  case'timeline':return'<div class="tl">'+b.items.map(c=>'<div><b>'+fmt(c.y)+'</b><span>'+fmt(c.x)+'</span></div>').join('')+'</div>';
  case'facts':return'<div class="facts">'+b.items.map(c=>'<div><b>'+esc(nb(c.n))+'</b>'+fmt(c.x)+'</div>').join('')+'</div>'+(b.note?'<p class="src">'+fmt(b.note)+'</p>':'');
  case'phrases':return D.phrases.map(p=>'<div class="say"><p class="ar" lang="ar" dir="rtl">'+esc(p.ar)+'</p><p class="ph" style="font-weight:650">'+phs(p.ph)+'</p><p class="fr">'+fmt('« '+p.fr+' »')+'</p><p class="when">'+fmt(p.when)+'</p></div>').join('');
  case'hijri':{const h=hijri(new Date()),r=ramadan();if(!h)return'';return'<div class="hij"><div><small>Aujourd\'hui, selon le calendrier Umm al-Qura</small><b>'+esc(hijriStr(new Date()))+'</b>'+(r?'<small>'+fmt(r.now?'Ramadan, jour '+r.day:'Ramadan dans '+pl(r.days,'jour')+' environ')+'</small>':'')+'</div></div>'}
  case'tj':return'<div class="tjs">'+b.items.map(t=>'<div class="tj"><p class="qa" lang="ar" dir="rtl">'+esc(t.ar).replace(/… /g,'…\u00a0')+' <mark class="tjm">'+esc(t.arh)+'</mark> '+esc(t.arp).replace(/ …/g,'\u00a0…')+'</p><p>'+fmt(t.x)+'</p><p class="src"><a href="#lecture-'+t.s+'-'+t.v+'">'+fmt(t.ref)+'</a></p></div>').join('')+'</div>';
  case'ark':return sayBox({ar:b.ar,ph:b.ph,fr:b.fr,when:b.when});
  case'faq':return'<div class="faq">'+b.items.map((c,i)=>'<details id="question-'+(i+1)+'"><summary>'+fmt(c.q)+'</summary><p>'+fmt(c.a)+'</p>'+(c.ref?'<small>'+fmt(c.ref)+'</small>':'')+shBtn('q-'+(i+1))+'</details>').join('')+'</div>';
  case'months':{const h=hijri(new Date());return'<div class="months">'+D.meta.months.map((m,i)=>'<div class="'+(h&&h.m===i+1?'cur':'')+'"><b><span>'+(i+1)+'. '+fmt(m.fr)+'</span><span class="ar" lang="ar">'+esc(m.ar)+'</span></b>'+(m.x||m.sacred?'<small>'+fmt([m.sacred?'Mois sacré':'',m.x].filter(Boolean).join('\u00a0·\u00a0'))+'</small>':'')+(h&&h.m===i+1?'<small style="color:var(--red)">Mois en cours</small>':'')+'</div>').join('')+'</div>'}
  }
  return'';
}
const faqs=()=>D.mod['idees-recues'].b.filter(b=>b.t==='faq').flatMap(b=>b.items);
function vModule(r){
  const m=D.mod[r.id],i=D.modules.indexOf(m),pv=D.modules[i-1],nx=D.modules[i+1],on=isOn(S.md,m.id);
  return head(esc(m.ar),m.t,m.sub)+'<div class="wrap mod">'+m.b.map(blk).join('')
   +'<div class="fin">'+lu('md','data-id="'+m.id+'"',on,'Module lu','J\'ai lu ce module')+'</div>'
   +pnav(pv?['module-'+pv.id,'Module précédent',pv.t]:['apprendre','Sommaire','Apprendre'],nx?['module-'+nx.id,'Module suivant',nx.t]:['apprendre','Sommaire','Apprendre'])+'</div>';
}
const GRP=['Pour commencer','Courtes et essentielles','Pour aller plus loin'];
function srow(s){const on=isOn(S.memo,s.id);return nrow('sourate-'+esc(s.id),s.id==='kursi'?2:s.n,s.name,fmt(s.mean)+(on?'\u00a0·\u00a0<em class="okc">par cœur</em>':''),on,'',{r:arc(s.arname,s.id==='kursi'?'verset 255':pl(nv(s),'verset'))})}
let SV={id:null,mem:false,rev:new Set()};
const tg=(k,l,on)=>'<button class="tg" data-a="tg" data-k="'+k+'" aria-pressed="'+on+'">'+l+'</button>';
function vline(key,v,num){return'<div class="v'+(SV.rev.has(key)?' rev':'')+'"><div class="vt">'+(num!=null?'<span class="num'+(String(num).length>2?' n3':'')+'"><b>'+num+'</b></span>':'')+'<p class="qa" lang="ar" dir="rtl">'+esc(v.ar)+'</p><button class="reveal" data-a="rev" data-k="'+key+'">'+(num!=null?'Afficher le verset '+num:'Afficher la suite')+'</button></div><p class="ph">'+phs(v.ph)+'</p><p class="fr">'+fmt(v.fr)+'</p></div>'}
function vSurah0(r){
  const s=D.sur[r.id];if(SV.id!==s.id)SV={id:s.id,mem:false,rev:new Set()};
  const on=isOn(S.memo,s.id),st=S.set,B=D.meta.basmala,i=D.surahs.indexOf(s),pv=D.surahs[i-1],nx=D.surahs[i+1];
  const cls=[st.ar?'':'hideA',st.ph?'':'hideP',st.fr?'':'hideF',SV.mem?'mem':''].join(' ');
  const vs=s.verses.map(v=>'<div data-av="'+s.n+':'+v.n+'">'+(v.lines?v.lines.map((l,j)=>vline(v.n+'-'+j,l,j===0?v.n:null)).join(''):vline(String(v.n),v,v.n))+'</div>').join('');
  return'<section class="band pagehead sh"><div class="wrap"><p class="big ar" lang="ar" style="'+posemot(s.arname,1.16)+'">'+esc(s.arname)+'</p><h1>'+fmt(s.name)+'</h1><p>'+fmt(s.mean)+'</p><p class="chips"><span>'+fmt(s.ref||'Sourate '+s.n)+'</span><span>'+(s.id==='kursi'?'1 verset':pl(nv(s),'verset')+(s.upto?' sur 19':''))+'</span><span>'+esc(s.place)+'</span></p></div></section>'
   +'<div class="wrap"><p class="intro">'+fmt(s.intro)+'</p>'
   +(INCL?'<p class="src lsnote">'+fmt('La récitation audio s\'écoute dans la version installée de l\'application.')+'</p>':'<button class="lsn" data-a="aps"><span class="lsi">'+I.play+'</span><span><b>Écouter la sourate</b><small>'+esc(recOf()[2])+'</small></span></button>')+'<div class="tools" role="toolbar" aria-label="Affichage des versets">'+tg('ar','Arabe',st.ar)+tg('ph','Phonétique',st.ph)+tg('fr','Sens',st.fr)+'<button class="tg" data-a="mem" aria-pressed="'+SV.mem+'">Mémoriser</button></div>'
   +(SV.mem?'<p class="note">'+I.info+'<span>'+fmt('Mode mémorisation : récite chaque verset de mémoire en t\'aidant du sens, puis touche « Afficher » pour vérifier.')+'</span></p>':'')
   +'<div class="vs '+cls+'">'+(s.basmala?'<div class="bsm" data-av="'+s.n+':0"><p class="qa" lang="ar" dir="rtl">'+esc(B.ar)+'</p><p class="ph">'+phs(B.ph)+'</p><p class="fr">'+fmt(B.fr)+'</p></div>':'')+vs+'</div>'
   +'<section class="card keepc"><h2 class="h3">Ce qu\'il faut retenir</h2>'+dots(s.keep)+'</section>'
   +'<button class="btn wide'+(on?' ok':'')+'" data-a="memo" data-id="'+esc(s.id)+'" aria-pressed="'+on+'">'+(on?I.check+'Je la connais par cœur':'Je la connais par cœur')+'</button>'
   +pnav(pv?['sourate-'+pv.id,'Sourate précédente',pv.name]:['coran','Sommaire','Le Coran'],nx?['sourate-'+nx.id,'Sourate suivante',nx.name]:['coran','Sommaire','Le Coran'])
   +'<p class="src" style="margin-top:18px">'+fmt('Texte arabe : Tanzil Project (tanzil.net). Phonétique et sens : reformulations pédagogiques de l\'application.')+'</p></div>';
}
function vRead(){
  const n=Object.keys(S.seen).length;
  return head('أ ب ت','Lire l\'arabe','28 lettres, quelques signes et un peu de régularité : bientôt, tu déchiffreras tes premiers versets.','<p class="pill">'+pl(n,'lettre découverte','lettres découvertes')+' sur 28</p>')
   +'<div class="wrap"><p class="intro">'+fmt('L\'arabe s\'écrit et se lit **de droite à gauche**. Ses 28 lettres sont des consonnes ; les voyelles courtes sont de petits signes placés au-dessus ou au-dessous. La plupart des lettres s\'attachent entre elles et changent un peu de forme selon leur place dans le mot.')+'</p>'
   +'<h2 class="sec">L\'alphabet</h2><div class="abc">'+D.letters.map(l=>'<a href="#lettre-'+l.i+'" class="'+(S.seen[l.i]?'seen':'')+'" aria-label="'+esc(l.name)+'"><span class="ar" lang="ar">'+esc(l.ar)+'</span><small>'+esc(l.name)+'</small></a>').join('')+'</div>'
   +'<h2 class="sec">Bon à savoir</h2>'+dots(['Six lettres ne s\'attachent jamais à la lettre qui les suit : ا د ذ ر ز و.','Beaucoup de lettres ont la même forme et ne diffèrent que par leurs points : '+D.meta.twins.join(', ')+'.','Certains sons n\'existent pas en français (ح, ع, ق, et les lettres « emphatiques » ص ض ط ظ) : il est normal de prendre son temps.'])
   +'<h2 class="sec">Les voyelles</h2>'+lessonHTML(D.lesson[29])
   +'<h2 class="sec">Chadda, tanwîn et première lecture</h2>'+lessonHTML(D.lesson[30])
   +'<h2 class="sec">S\'entraîner</h2><div class="list" style="padding-top:8px">'+['lettres','syllabes','mots'].map(id=>row('quiz-'+id,MI.abc,QUIZ[id].t,esc(QUIZ[id].sub)+(S.quiz[id]!=null?'\u00a0·\u00a0meilleur score '+S.quiz[id]+'/10':''))).join('')+'</div>'+gramCard()+'</div>';
}
function vLetter(r){
  const l=D.letters[r.i-1],pv=D.letters[r.i-2],nx=D.letters[r.i];
  return'<section class="band hero"><div class="wrap"><div class="hgrid"><div><p class="hk">Lettre '+l.i+' sur 28</p><h1>'+esc(l.name)+'</h1><p class="hs">'+fmt(l.arname+'\u00a0·\u00a0se prononce\u00a0« '+l.snd+' »')+'</p></div><div class="hglyph ar" lang="ar" aria-hidden="true">'+esc(l.ar)+'</div></div></div></section>'
   +'<div class="wrap stack"><section class="card"><h2 class="h3">Comment la prononcer</h2><p>'+fmt(l.x)+'</p><h2 class="h3">Ses quatre formes</h2><p class="mut">'+fmt('Selon sa place dans le mot (de droite à gauche) :')+'</p>'+forms(l)
   +(l.nc?'<p class="note">'+I.info+'<span>'+fmt('Cette lettre ne s\'attache jamais à la lettre qui la suit.')+'</span></p>':'')
   +'<h2 class="h3">Dans un mot</h2>'+word(l.word)+twin(l)+'</section>'
   +pnav(pv?['lettre-'+pv.i,'Lettre '+pv.i,pv.name+' '+pv.ar]:['lire','Sommaire','L\'alphabet'],nx?['lettre-'+nx.i,'Lettre '+nx.i,nx.name+' '+nx.ar]:['lire','Sommaire','L\'alphabet'])
   +'<a class="btn wide" href="#quiz-lettres">S\'entraîner à reconnaître les lettres</a></div>';
}
let Qz=null;
function startQuiz(id){Qz={id,i:0,score:0,picked:null,qs:QUIZ[id].gen()}}
function vQuiz(r){
  if(!Qz||Qz.id!==r.id)startQuiz(r.id);
  const def=QUIZ[r.id],n=Qz.qs.length;
  if(Qz.i>=n){const s=Qz.score,best=S.quiz[r.id]||0;const msg=s===n?'Parfait, mâ châ\' Allâh !':s>=n*.7?'Très bien, continue comme ça !':'Bon début : refais le quiz pour progresser.';
    return'<div class="wrap qz"><h1 class="qtop">'+esc(def.t)+'</h1><div class="score"><b>'+s+'/'+n+'</b><p class="qq">'+fmt(msg)+'</p><p class="mut">'+fmt('Ton meilleur score : '+Math.max(best,s)+'/'+n)+'</p></div><div class="acts"><button class="btn" data-a="again">Recommencer</button><a class="btn2" href="#'+def.tab+'">Terminer</a></div></div>'}
  const q=Qz.qs[Qz.i],pk=Qz.picked;
  return'<div class="wrap qz"><h1 class="vh">'+esc(def.t)+'</h1><p class="qtop"><span>Question '+(Qz.i+1)+' sur '+n+'</span><span>'+pl(Qz.score,'bonne réponse','bonnes réponses')+'</span></p><div class="qbar"><i style="width:'+(Qz.i/n*100)+'%"></i></div>'
   +(q.glyph?'<p class="qglyph" lang="ar" dir="rtl">'+esc(q.glyph)+'</p>':'')+'<p class="qq">'+fmt(q.cat?'Dans quelle catégorie classer : « '+q.q+' » ?':q.q)+'</p>'
   +'<div class="opts">'+q.o.map((o,j)=>'<button class="opt'+(pk!=null?(j===q.a?' good':j===pk?' bad':''):'')+'" data-a="pick" data-j="'+j+'"'+(pk!=null?' disabled':'')+'><span>'+fmt(o)+'</span></button>').join('')+'</div>'
   +(pk!=null?'<div class="qexp"><b>'+(pk===q.a?'Bonne réponse !':'Pas tout à fait.')+'</b> '+fmt(q.e||'')+'</div><button class="btn wide" data-a="next">'+(Qz.i+1<n?'Question suivante':'Voir mon score')+'</button>':'')+'</div>';
}
/* ---------- v2 : niveaux, Coran complet, pratique ---------- */
Object.assign(MI,{
 coin:ic('<circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.2A3 3 0 0 0 12 8c-1.7 0-3 1-3 2.2s1.3 1.8 3 2.1 3 .9 3 2.2-1.3 2.3-3 2.3a3 3 0 0 1-2.8-1.3M12 6.5V8M12 16.8v1.7"/>'),
 search:ic('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l5 5"/>'),
 plan:ic('<rect x="4" y="4.5" width="16" height="16" rx="2.5"/><path d="M4 9.5h16M8.5 2.5v4M15.5 2.5v4M8.5 14l2 2 4.5-4.5"/>'),
 beads:ic('<circle cx="12" cy="5" r="2"/><circle cx="17.5" cy="8.5" r="2"/><circle cx="17.5" cy="15" r="2"/><circle cx="12" cy="18.5" r="2"/><circle cx="6.5" cy="15" r="2"/><circle cx="6.5" cy="8.5" r="2"/>'),
 pen:ic('<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'),
 pin:ic('<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
 layers:ic('<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>'),
 compass:ic('<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'),
});
I.bm=ic('<path d="M7 3.5h10v17l-5-3.5-5 3.5z"/>');
I.bmF='<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M7 3.5h10v17l-5-3.5-5 3.5z" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
I.starS=ic('<path d="M12 3.2l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/>');
I.starSF='<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 3.2l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const TI={
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0M12 5v3M5.2 8.7l1.9 1.9M18.8 8.7l-1.9 1.9M7 21.5h10"/></svg>',
 learn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4.5h11a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11M9 8h6"/></svg>',
 coran:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.5C10 5 7 4.6 3.5 5v9.5c3.5-.4 6.5 0 8.5 1.5 2-1.5 5-1.9 8.5-1.5V5C17 4.6 14 5 12 6.5zM12 6.5V16M5.5 21L18 16.5M18.5 21L6 16.5"/></svg>',
 pray:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 21V11a6 6 0 0 1 12 0v10M3.5 21h17M12 2.5V5M9.5 21v-5a2.5 2.5 0 0 1 5 0v5"/></svg>',
 q:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1 1-1.1 1.8v.5M12 17v.3"/></svg>',
 prof:'<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" aria-hidden="true"><path d="M20 3L25 8.4L32.3 8.2L32 15.5L37.2 20.6L32 25.6L32.3 32.9L25 32.6L20 37.9L14.9 32.6L7.6 32.9L7.9 25.6L2.7 20.6L7.9 15.5L7.6 8.2L14.9 8.4Z"/><path d="M14.5 20.5l4 4 7-8"/></svg>',
};
const LV=()=>S.set.lvl||0;
const strip=s=>Array.from(String(s)).map(c=>{const b=c.normalize('NFD').replace(/[̀-ͯ]/g,'');return(b.length===1?b:c).toLowerCase()}).join('').replace(/[’‘]/g,"'");
const arN=s=>String(s).replace(/[ً-ٰٟۖ-ۭـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
let RN=null;try{RN=new Intl.DisplayNames(['fr'],{type:'region'})}catch(e){}
const country=cc=>{try{return RN?RN.of(cc):cc}catch(e){return cc}};
const cityName=L=>L.name+(L.label?' ('+L.label+')':'')+(L.cc!=='FR'?', '+country(L.cc):'');
const pcount=o=>Object.keys(o||{}).filter(k=>isOn(o,k)).length;

/* chargement à la demande : sourates, villes */
const Q2={},QP={};let QERR=false,QF={};
/* l'adresse d'une sourate ; ?e= est l'édition du texte (la clé « e » du fichier) : la changer fait relire les sourates déjà gardées sur l'appareil. t : la traduction, avec les renvois aux notes ; s : sans eux */
const EDC=n=>'quran/'+String(n).padStart(3,'0')+'.json'+(INCL?'':'?e=2');
function getS(n){if(Q2[n])return Promise.resolve(Q2[n]);if(!QP[n])QP[n]=fetch(EDC(n)).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(j=>{j.t=j.t.map(x=>tidy(x));j.s=j.t.map(x=>x.replace(/\s?\[\d+\]/g,''));Q2[n]=j;QERR=false;return j}).catch(e=>{delete QP[n];QERR=true;throw e});return QP[n]}
/* Après un échec (hors-ligne, sourate absente du cache), pas de nouvel essai immédiat : sinon rendu → requête → échec → rendu, sans fin.
   On réessaie au changement de vue, au retour du réseau ou de l'onglet, ou au premier rendu venu passé 15 s. */
function need(n){if(Q2[n])return Q2[n];if(!QP[n]&&!(QF[n]&&Date.now()-QF[n]<15000))getS(n).then(()=>render(),()=>{QF[n]=Date.now();render()});return null}
addEventListener('hashchange',()=>{QF={}});
addEventListener('online',()=>{if(Object.keys(QF).length){QF={};render()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)QF={}});
let CT=null,CTP=null;
function getCities(){if(CT)return Promise.resolve(CT);if(!CTP)CTP=fetch('cities.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(j=>(CT=j)).catch(e=>{CTP=null;throw e});return CTP}

/* horaires de prière (bibliothèque adhan, calcul sur l'appareil) */
const AD=()=>window.adhan;
const PN=k=>(D.meta.prayers.find(p=>p.id===k)||{t:k}).t;
function cityDate(tz,off){const d=new Date(Date.now()+(off||0)*864e5);try{const[y,m,dd]=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(d).split('-').map(Number);if(y&&m&&dd)return new Date(y,m-1,dd)}catch(e){}return new Date(d.getFullYear(),d.getMonth(),d.getDate())}
const meth=()=>D.meta.methods.find(x=>x.id===S.set.pm)||D.meta.methods[0];
function ptDay(off){
  const L=S.set.loc,A=AD();if(!L||!A)return null;
  try{const c=new A.Coordinates(L.lat,L.lng),m=meth(),p=A.CalculationMethod[m.m]();
    if(m.f!=null){p.fajrAngle=m.f;p.ishaAngle=m.i}
    p.madhab=S.set.asr==='hanafi'?A.Madhab.Hanafi:A.Madhab.Shafi;
    try{p.highLatitudeRule=A.HighLatitudeRule.recommended(c)}catch(e){}
    const t=new A.PrayerTimes(c,cityDate(L.tz,off),p);
    return{fajr:t.fajr,sunrise:t.sunrise,dhuhr:t.dhuhr,asr:t.asr,maghrib:t.maghrib,isha:t.isha};
  }catch(e){console.error(e);return null}
}
const hm=(d,tz)=>{if(!d||isNaN(d))return'—';try{return new Intl.DateTimeFormat('fr-FR',{hour:'2-digit',minute:'2-digit',timeZone:tz}).format(d)}catch(e){return p2(d.getHours())+':'+p2(d.getMinutes())}};
function nextPrayer(){
  const t0=ptDay(0);if(!t0)return null;const now=Date.now();
  for(const k of['fajr','dhuhr','asr','maghrib','isha'])if(t0[k]&&t0[k].getTime()>now)return{k,t:t0[k],day:t0};
  const t1=ptDay(1);return t1?{k:'fajr',t:t1.fajr,day:t0,tomorrow:true}:null;
}
function dur(ms){const m=Math.max(0,Math.ceil(ms/60000)),h=Math.floor(m/60),r=m%60;return h?h+' h '+p2(r):r+' min'}
const cdSpan=t=>'<span class="cd" data-t="'+t.getTime()+'">dans '+dur(t.getTime()-Date.now())+'</span>';
/* les horaires. mode « plein » : le titre, la course du soleil et la frise (Pratique) ; « frise » : la frise seule, quand l'accueil dit déjà la prochaine prière */
function prayerCard(mode){
  const L=S.set.loc;
  if(!L)return'<section class="card"><p class="cat">Horaires de prière</p><h2 class="h3">Choisis ta ville</h2><p>'+fmt(`Les horaires sont calculés sur ton appareil à partir de ta ville. Rien n'est envoyé.`)+'</p><div class="acts"><a class="btn" href="#ville">Choisir ma ville</a></div></section>';
  const t=ptDay(0),nx=nextPrayer();if(!t||!nx)return'';
  return'<section class="card pt"><p class="cat">Horaires\u00a0·\u00a0'+esc(cityName(L))+'</p>'
   +(mode==='frise'?'':'<h2 class="h3">'+esc(PN(nx.k))+(nx.tomorrow?' demain':'')+' à '+hm(nx.t,L.tz)+'</h2><p class="mut">'+cdSpan(nx.t)+'</p>')+(mode==='plein'?dayArc(t,nx):'')
   +'<ul class="ptl">'+D.meta.prayers.map(p=>'<li class="'+(p.id===nx.k&&!nx.tomorrow?'nx':'')+(p.id==='sunrise'?' sr':'')+'"><span'+(p.id==='sunrise'?' aria-label="Lever du soleil"':'')+'>'+PSH[p.id]+'</span><b>'+hm(t[p.id],L.tz)+'</b></li>').join('')+'</ul>'
   +'<p class="src liens"><span>'+fmt('Méthode : '+meth().t)+'</span><a href="#methode">Changer de méthode</a><a href="#ville">Changer de ville</a></p></section>';
}
function qibla(){const L=S.set.loc,A=AD();if(!L||!A)return null;try{return A.Qibla(new A.Coordinates(L.lat,L.lng))}catch(e){return null}}
const C8=['nord','nord-est','est','sud-est','sud','sud-ouest','ouest','nord-ouest'];
const dir8=d=>C8[Math.round(((d%360)+360)%360/45)%8];
function compassSVG(deg,cls){
  const tk=Array.from({length:24},(_,i)=>{const a=i*15,l=i%6===0?12:6;return'<line x1="100" y1="16" x2="100" y2="'+(16+l)+'" transform="rotate('+a+' 100 100)" stroke="currentColor" stroke-opacity=".45" stroke-width="'+(i%6===0?2.4:1.4)+'"/>'}).join('');
  const lb=[['N',0,'var(--red)'],['E',90,'currentColor'],['S',180,'currentColor'],['O',270,'currentColor']].map(([t,a,c])=>{const r=a*Math.PI/180,x=100+60*Math.sin(r),y=100-60*Math.cos(r)+6;return'<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" text-anchor="middle" font-size="17" font-weight="700" fill="'+c+'">'+t+'</text>'}).join('');
  return'<svg class="'+(cls||'cmp')+'" viewBox="0 0 200 200" role="img" aria-label="Direction de la qibla : '+Math.round(deg)+' degrés depuis le nord"><g id="qdial"><circle cx="100" cy="100" r="92" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/>'+tk+lb
   +'<g transform="rotate('+deg.toFixed(1)+' 100 100)"><line x1="100" y1="100" x2="100" y2="40" stroke="var(--cob)" stroke-width="5" stroke-linecap="round"/><rect x="89" y="18" width="22" height="22" rx="3" fill="var(--ink)"/><rect x="89" y="24" width="22" height="3.5" fill="var(--sun)"/></g><circle cx="100" cy="100" r="7" fill="var(--cob)"/></g></svg>';
}

/* verset du jour */
/* le choix du jour, le même pour tous : un élément par jour dans une liste de n (arrondi : un jour de changement d'heure n'a pas 24 heures) */
const jourN=n=>{const t=new Date(),i=Math.round((new Date(t.getFullYear(),t.getMonth(),t.getDate())-new Date(2026,0,1))/864e5);return((i%n)+n)%n};
const votdRef=()=>D.meta.votd[jourN(D.meta.votd.length)];
const QE='https://quranenc.com/fr/browse/french_hameedullah/';
/* la traduction est affichée mot pour mot ; sa ponctuation suit l'usage français : guillemets, tirets, espaces, et les signes que le fichier d'origine double ou colle par erreur */
const LIE=/(\p{L})- (?=(?:mêmes?|là|delà|dessus|bas|midi|être|vous|nous|[Mm]oi|toi|tu|je|[Ll]e|les|il|ce|né|tués|guidés|Connaisseur|Zak\p{L}+)(?!\p{L}))/gu;
function tidy(t,a='«\u00a0',z='\u00a0»'){
  let d=0;   // guillemets ouverts
  return String(t).replace(/\s*(["“”«»])\s*/g,(m,q,i,s)=>{
    const p=s[i-1]||'',n=s[i+m.length]||'',g=!p||m[0]!==q,r=!n||m[m.length-1]!==q;
    const o='“«'.includes(q)?1:'”»'.includes(q)?0:!p?1:!n||/^[,;:!?)\]]|^\.{1,2}(?!\.)|^\[\d/.test(s.slice(i+m.length))?0:p===':'||(g&&!r)?1:!g&&r?0:d?0:1;
    if(o){d++;return(p&&!/[([]/.test(p)?' ':'')+a}
    if(d)d--;return z+(n&&!/[,.;:!?)\]]/.test(n)?' ':'')})
   .replace(/\.{3,}/g,'…').replace(/\.\s*\.+/g,'.').replace(/[;.]([,.])/g,'$1').replace(/([!?…])\s*\./g,'$1').replace(/([.!?…])(\s*[»”])\s*\./g,'$1$2').replace(/:(\s*[»”])/g,'$1').replace(/\?\s+!/g,'?!').replace(/,\s*!/g,' !').replace(/([!?]),\s*(?=\p{Lu})/gu,'$1 ')
   .replace(/([([])\s+/g,'$1').replace(/([^\s«])\s+([)\],.…])/g,'$1$2').replace(/''/g,'\'').replace(/(\p{L})\((?=[\p{L}'’‘])/gu,'$1 (').replace(/([,;!?])(?=\p{L})/gu,'$1 ')
   .replace(LIE,'$1-').replace(/(\p{L})- (?=\p{L})/gu,'$1 – ').replace(/(^|\s)-(?=[\s.,;:]|$)/g,'$1–').replace(/\s–\s*(?=[.;:])/g,'').replace(/\]-(?=\.)/g,']')
   .replace(/([^\s!?])\s*([!?;])/g,'$1\u00a0$2').replace(/([^\s\d])\s*:/g,'$1\u00a0:')
   .replace(/[‘˒˓]/g,'’').replace(/(\p{L})'(?=\p{L})/gu,'$1’').replace(/«\s+/g,'«\u00a0').replace(/\s+»/g,'\u00a0»').replace(/ {2,}/g,' ');
}
const trf=(t,s)=>esc(t).replace(/\s?\[(\d+)\]/g,'<sup><a class="fn" href="'+QE+s+'" title="Note du traducteur, sur QuranEnc">note</a></sup>');
function votdCard(){
  const[s,v]=votdRef().split(':').map(Number),q=need(s),sm=D.sm[s-1];
  if(!q)return'<section class="card"><p class="cat">Le verset du jour</p><p class="mut">'+(QERR?'Le verset du jour n\'a pas pu être chargé.':'Chargement…')+'</p></section>';
  return'<section class="card votd"><p class="cat">Le verset du jour</p><p class="qa" lang="ar" dir="rtl">'+esc(q.a[v-1])+'</p><p class="tr">'+esc(cite([q.s[v-1]],'«\u00a0','\u00a0»')[0])+'</p><p class="src">'+fmt('Sourate '+sm.name+' ('+s+'), verset '+v+', traduction Hamidullah')+'</p><div class="acts"><a class="lnk" href="#lecture-'+s+'-'+v+'">Lire la sourate</a>'+shBtn('v-'+s+'-'+v)+'</div></section>';
}
/* les invocations du moment, d'après les horaires de la ville (sinon, l'heure de l'appareil) */
function dkNow(){
  const t=ptDay(0),now=Date.now(),h=new Date().getHours(),T=k=>t[k].getTime();
  const q=t&&t.fajr?(now<T('fajr')||now>=T('isha')+36e5?'nuit':now<T('dhuhr')?'matin':now<T('asr')?'jour':'soir'):h<5||h>=22?'nuit':h<12?'matin':h<15?'jour':'soir';
  const[c,ti,x,id]={matin:['Ce matin','Les invocations du matin','Quelques minutes pour se placer sous la protection de Dieu.','matin-soir'],jour:['Aujourd\'hui','Les invocations après la prière','Après chaque prière obligatoire, quelques glorifications.','apres-priere'],
   soir:['Ce soir','Les invocations du soir','Quelques minutes pour se placer sous la protection de Dieu.','matin-soir'],nuit:['Avant de dormir','Les invocations du coucher','Les dernières paroles de la journée, comme les disait le Prophète ﷺ.','sommeil']}[q];
  return'<section class="card dkn"><p class="cat">'+c+'</p><h2 class="h3">'+ti+'</h2><p class="mut">'+fmt(x)+'</p><div class="acts"><a class="btn" href="#adhkar-'+id+'">Commencer</a><a class="btn2" href="#tasbih">Tasbîh</a></div></section>';
}

/* accueil selon le niveau */
let OBA={},OBS=0;   /* les réponses, et la question affichée */
function suggest(){const a=OBA.q1,r=+OBA.q2,g=+OBA.q3;let n=g;if(a==='non'&&g<=3)n=1;if(a==='nouveau'&&g>3)n=2;if(r===0&&g>=5)n=4;return Math.min(6,Math.max(1,n))}
/* les six niveaux, comme les six ciels : de l'aube à la nuit */
const LVC=['aube','matin','midi','asr','soir','nuit'];
function lvCard(n,sug){const L=D.meta.levels[n-1],on=LV()===n;return'<section class="card lvc'+(on?' on':'')+(sug?' sug':'')+'" id="lv-'+n+'"><span class="ts va lvs" data-ciel="'+LVC[n-1]+'" style="--p:'+(.08+.168*(n-1)).toFixed(3)+'" aria-hidden="true"></span><p class="cat">'+(sug?'Le niveau qui te correspond':'Niveau '+n+(on?'\u00a0·\u00a0ton niveau actuel':''))+'</p><h2>'+esc(L.name)+'</h2><p>'+fmt(L.who)+'</p><p class="mut">'+fmt(L.what)+'</p><div class="acts">'+(on&&!sug?'<a class="btn2" href="#aujourdhui">Revenir à l\'accueil</a>':'<button class="btn" data-a="setlvl" data-n="'+n+'">'+(sug?'Commencer':'Choisir ce niveau')+'</button>')+'</div></section>'}
/* le premier écran : dire ce qu'est Iqra', puis une question à la fois */
function vWelcome(){
  const qs=D.meta.ob,N=qs.length,fin=OBS>=N&&qs.every(q=>OBA[q.id]),i=Math.min(OBS,N-1),q=qs[i];
  const pts='<p class="obs">'+qs.map((_,k)=>'<i class="'+(fin||k<i?'on':k===i?'now':'')+'"></i>').join('')+'<span>'+(fin?'Voici ton point de départ':i?'Question '+(i+1)+' sur '+N:'Trois questions pour te guider')+'</span></p>';
  return head('اقْرَأْ','L\'islam, pas à pas','Comprendre, pratiquer, lire le Coran : en français, avec les sources, à ton rythme.')
   +'<div class="wrap stack">'+pts
   +(fin?lvCard(suggest(),true)+(OBA.q1==='nouveau'&&NU().length?'<p class="mut nuob">'+fmt('Le parcours « Nouveau musulman » s\'affichera aussi sur ton accueil : seize étapes pour ta première année.')+'</p>':'')+'<p class="obn"><button class="lnk" data-a="obp" data-i="0">Refaire les questions</button><a class="lnk" href="#niveau">Voir les six niveaux</a></p>'
     :'<section class="card obq"><h2 class="h3" tabindex="-1">'+fmt(q.q)+'</h2><div class="opts">'+q.o.map(o=>'<button class="opt'+(OBA[q.id]===o.v?' sel':'')+'" data-a="ob" data-q="'+q.id+'" data-v="'+esc(o.v)+'" aria-pressed="'+(OBA[q.id]===o.v)+'"><span>'+fmt(o.l)+'</span></button>').join('')+'</div></section>'
      +'<p class="obn">'+(i?'<button class="lnk" data-a="obp" data-i="'+(i-1)+'">Question précédente</button>':'')+'<a class="lnk" href="#niveau">Choisir mon niveau moi-même</a></p><p class="syob"><a class="lnk" href="#synchro">Tu as déjà commencé sur un autre appareil ?</a></p>')+'</div>';
}
function vLevel(){return head(null,'Ton niveau','Chaque niveau a son accueil et ses outils. Tu peux en changer quand tu veux : ta progression est conservée.')+'<div class="wrap stack">'+D.meta.levels.map(l=>lvCard(l.n,false)).join('')+'</div>'}
function vHome1(){
  return skyHero({k:'Découvrir',t:'L\'islam en clair',s:fmt('Ce que croient et font les musulmans, expliqué simplement.'),link:'<a class="hlink" href="#module-islam-clair">Commencer</a>'})
   +'<div class="wrap stack">'+hjCard()+nuCard()+'<section class="rep"><h2 class="sec">Par où continuer</h2><div class="tiles eg">'+['m:fondements','m:foi','m:prophete','m:coran-guide'].map(id=>tile(tuile(id))).join('')+'</div></section>'
   +votdCard()+nomCard()
   +'<section class="card"><p class="cat">Une question ?</p><h2 class="h3">Les idées reçues</h2><p>'+fmt('« Allâh », est-ce un autre Dieu ? Les musulmans croient-ils en Jésus ? Que veut dire « jihâd » ? Les réponses, avec leurs sources.')+'</p><div class="acts"><a class="btn" href="#questions">Lire les réponses</a></div></section>'
   +'<section class="card"><p class="cat">Le Coran en français</p><h2 class="h3">Le lire, tout simplement</h2><p>'+fmt('Les 114 sourates, avec la traduction de Muhammad Hamidullah verset par verset.')+'</p><div class="acts"><a class="btn2" href="#coran">Ouvrir le Coran</a></div></section>'
   +'<section class="card defi"><p class="cat">Envie d\'aller plus loin ?</p><p>'+fmt('Le niveau **Premiers pas** propose un parcours de 30 jours, la prière pas à pas et la lecture de l\'arabe.')+'</p><div class="acts"><button class="btn ok" data-a="setlvl" data-n="2">Passer à Premiers pas</button><a class="btn2" href="#niveau">Tous les niveaux</a></div></section></div>';
}
function vHome3(){
  const L=S.set.loc,nx=L?nextPrayer():null;
  const top=skyHero(nx?{k:'Prochaine prière\u00a0·\u00a0'+esc(L.name),t:esc(PN(nx.k)),s:hm(nx.t,L.tz)+(nx.tomorrow?' demain':'')+', '+cdSpan(nx.t)}:{k:'Pratiquer',t:'As-salâmou \'alaykoum',s:fmt('Choisis ta ville pour afficher les horaires de prière.'),link:'<a class="hlink" href="#ville">Choisir ma ville</a>'});
  return top+'<div class="wrap stack">'+rmTop()+dhTop()+nuCard()+(nx?prayerCard('frise'):'')+dkNow()+reviewCard()+repBlock()+votdCard()+hdDay()+nomCard()+rmEnd()+'</div>';
}
function vToday(){const l=LV();if(!l)return vWelcome();if(l===1)return vHome1();if(l===2)return vPath(true);if(l===3)return vHome3();return vHome4()}

/* apprendre */
function vLearn(){
  const en=encours(6);
  return head('عِلْم','Apprendre','Les bases de l\'islam expliquées simplement, puis tout ce qui les prolonge, avec les sources.','<a class="schb" href="#chercher">'+MI.search+'<span>Chercher dans Iqra\'</span></a>')
   +'<div class="wrap lrn"><nav class="jmp" aria-label="Rubriques">'+RUB.map(([t],i)=>'<button data-a="dgo" data-i="'+i+'">'+esc(t)+'</button>').join('')+'</nav>'
   +(en.length?'<section class="rep"><h2 class="sec">Reprendre</h2><div class="'+(en.length<3?'tiles':'hsc')+'">'+en.map(x=>tile(x,en.length===1)).join('')+'</div></section>':'')
   +RUB.map(([t,c,ids],i)=>'<section class="rub" id="dg'+i+'"><h2 class="sec">'+esc(t)+'</h2><div class="tiles '+(c==='nuit'?'eg':'av')+'">'+ids.map((id,j)=>tile(tuile(id),j===0&&c!=='nuit')).join('')+'</div></section>').join('')+'</div>';
}

/* Coran : liste, lecteur, recherche, plan de lecture */
let CF='';
function slist(q){
  q=strip(q).trim();const L=D.sm.filter(s=>!q||String(s.n)===q||strip(s.name).includes(q)||strip(s.mean).includes(q)||s.ar.includes(q));
  return L.map(s=>nrow('lecture-'+s.n,s.n,s.name,fmt(s.mean),false,'',{r:arc(s.ar,pl(s.nv,'verset'))})).join('')||'<p class="mut">Aucune sourate trouvée.</p>';
}
function vCoran(){
  const n=memoCount(),lv=LV()||2;
  const learn='<h2 class="sec">'+(lv<=3?'Apprendre avec la phonétique':'Sourates avec phonétique')+'</h2>'+GRP.map(g=>D.surahs.filter(s=>s.grp===g).map(srow).join('')).join('');
  const b=lectAt(),bs=b&&D.sm[b.s-1],tools=(b?row('lecture-'+b.s+'-'+b.v,MI.book,'Reprendre la lecture',fmt('Sourate '+bs.name+', verset '+b.v)):row('lecture-1',MI.book,'Commencer la lecture du Coran','Sourate Al-Fâtiha, puis la suite'))+row('recherche',MI.search,'Rechercher dans le Coran','En français ou en arabe')+row('plan',MI.plan,'Le Coran en 30 jours',pcount(S.juz)+' juz\' lus sur 30');
  const all='<h2 class="sec">Les 114 sourates</h2><input id="sf" class="inp" type="search" value="'+esc(CF)+'" placeholder="Filtrer par nom ou par numéro" aria-label="Filtrer les sourates" autocomplete="off"><div id="sl" class="list" style="padding-top:8px">'+slist(CF)+'</div>';
  return head('القُرْآن','Le Coran','Les 114 sourates en arabe, avec la traduction française de Muhammad Hamidullah.','<p class="pill">'+pl(n,'sourate')+' sur '+D.surahs.length+' par cœur</p>')
   +'<div class="wrap list">'+tools+(lv<=3?learn+all:all+learn)+'<h2 class="sec">Comprendre</h2>'+row('module-coran-guide',MI.book,'Le Coran, mode d\'emploi','Ce qu\'il est, comment il est organisé, comment le lire')+row('tafsir',MI.tafsir,'Le tafsir des sourates','L\'explication, verset par verset, de '+tfList().length+' sourates')+(SCL('coran').length?row('sciences-coran',MI.shelf,'Les sciences du Coran',scSub('coran')):'')+(D.dk.coran?row('adhkar-coran',MI.hands,'Les invocations du Coran','Les prières des prophètes et des croyants'):'')+'</div>';
}
let SV2={n:0,mem:false,rev:new Set()},PEND=0;
function vLecture(r){
  const s=D.sm[r.n-1],q=need(r.n),st=S.set,b=S.bm;if(SV2.n!==s.n)SV2={n:s.n,mem:false,rev:new Set()};
  const hd='<section class="band pagehead sh"><div class="wrap"><p class="big ar" lang="ar" style="'+posemot(s.ar,1.16)+'">'+esc(s.ar)+'</p><h1>'+fmt(s.name)+'</h1><p>'+fmt(s.mean)+'</p><p class="chips"><span>Sourate '+s.n+'</span><span>'+pl(s.nv,'verset')+'</span><span>'+esc(s.place)+'</span><span>Juz\' '+s.juz+'</span></p></div></section>';
  if(!q)return hd+'<div class="wrap"><p class="mut" style="padding:26px 0">'+(QERR?'La sourate n\'a pas pu être chargée. Vérifie ta connexion, puis réessaie.':'Chargement de la sourate…')+'</p></div>';
  const sj=new Set(D.meta.sajda),cls=[st.ar?'':'hideA',st.tr?'':'hideT',SV2.mem?'mem':''].join(' ');
  const vs=q.a.map((a,i)=>{const v=i+1,key='L'+s.n+'-'+v,on=!!(b&&b.s===s.n&&b.v===v),sjd=sj.has(s.n+':'+v);
    return'<div class="v'+(SV2.rev.has(key)?' rev':'')+(on?' bmd':'')+'" id="v-'+v+'" data-av="'+s.n+':'+v+'"><div class="vtop"><span class="num'+(v>99?' n3':'')+'"><b>'+v+'</b></span>'+(sjd?'<small class="mut">Verset de prosternation</small>':'')+'<span class="vbar">'+(INCL?'':'<button class="vplay" data-a="apv" data-sv="'+s.n+':'+v+'" aria-label="Écouter le verset '+v+'">'+I.vol+'</button>')+'<button class="vsh" data-a="sh" data-k="v-'+s.n+'-'+v+'" aria-label="'+(INCL?'Copier':'Partager')+' le verset '+v+'">'+I.share+'</button><button class="bmk'+(on?' on':'')+'" data-a="bm" data-s="'+s.n+'" data-v="'+v+'" aria-pressed="'+on+'" aria-label="Marque-page au verset '+v+'">'+(on?I.bmF:I.bm)+'</button></span></div><p class="qa" lang="ar" dir="rtl">'+esc(a)+(sjd?' <span class="sjm" aria-hidden="true">۩</span>':'')+'</p><button class="reveal" data-a="rev2" data-k="'+key+'">Afficher le verset '+v+'</button><p class="tr">'+trf(q.t[i],s.n)+'</p></div>'}).join('');
  const pv=D.sm[s.n-2],nx=D.sm[s.n];
  return hd+'<div class="wrap">'+(s.rich?'<p class="note">'+I.info+'<span>'+fmt('Cette sourate a aussi une page pour l\'apprendre, avec la phonétique et un sens simplifié.')+' <a href="#sourate-'+esc(s.rich)+'">L\'ouvrir</a></span></p>':'')+tfNote(s.n)
   +(INCL?'<p class="src lsnote">'+fmt('La récitation audio s\'écoute dans la version installée de l\'application.')+'</p>':'<button class="lsn" data-a="aps"><span class="lsi">'+I.play+'</span><span><b>Écouter la sourate</b><small>'+esc(recOf()[2])+'</small></span></button>')+'<div class="tools" role="toolbar" aria-label="Affichage des versets">'+tg('ar','Arabe',st.ar)+tg('tr','Traduction',st.tr)+'<button class="tg" data-a="mem2" aria-pressed="'+SV2.mem+'">Mémoriser</button></div>'
   +(SV2.mem?'<p class="note">'+I.info+'<span>'+fmt('Mode mémorisation : récite chaque verset de mémoire, puis touche « Afficher » pour vérifier.')+'</span></p>':'')
   +'<div class="vs '+cls+'">'+(s.n!==1&&s.n!==9?'<div class="bsm" data-av="'+s.n+':0"><p class="qa" lang="ar" dir="rtl">'+esc(D.meta.basmala.ar)+'</p></div>':'')+(s.n===9?'<p class="note">'+I.info+'<span>'+fmt('At-Tawba est la seule sourate qui ne commence pas par la basmala.')+'</span></p>':'')+vs+'</div>'
   +pnav(pv?['lecture-'+pv.n,'Sourate '+pv.n,pv.name]:['coran','Sommaire','Le Coran'],nx?['lecture-'+nx.n,'Sourate '+nx.n,nx.name]:['coran','Sommaire','Le Coran'])
   +'<p class="src" style="margin-top:18px">'+fmt('Texte arabe : Tanzil Project (tanzil.net). Traduction : Muhammad Hamidullah, publiée par QuranEnc (quranenc.com), version 1.0.0.')+'</p></div>';
}
let SR={q:'',busy:false};const SRN={};   /* la recherche en cours, et les textes déjà mis à plat */
const allQ=()=>Object.keys(Q2).length>=114;
function loadAll(){
  if(SR.busy||allQ())return;SR.busy=true;let i=0;
  const next=()=>{if(i>=114)return Promise.resolve();const n=++i;return getS(n).catch(()=>{}).then(()=>{updS();return next()})};
  Promise.all([next(),next(),next(),next(),next(),next()]).then(()=>{SR.busy=false;updS()});
}
function updS(){const el=document.getElementById('sres');if(el&&cur.v==='recherche')el.innerHTML=searchHTML()}
function searchHTML(){
  if(!allQ())return'<p class="mut">'+(SR.busy?'Chargement du Coran : '+Object.keys(Q2).length+' sourates sur 114…':'Le Coran n\'a pas pu être chargé entièrement. Vérifie ta connexion.')+'</p>';
  const q=SR.q.trim();if(q.length<2)return'<p class="mut">'+fmt('Tape au moins deux lettres. Exemples : miséricorde, patience, الرحمن.')+'</p>';
  // l'expression exacte d'abord ; sinon, tous les mots, dans n'importe quel ordre
  const isAr=/[؀-ۿ]/.test(q),N0=isAr?arN:plat;let nq=N0(q),hits=[],total=0,tous=false;const ws=nq.split(/\s+/).filter(w=>w.length>1);
  const TX=n=>SRN[(isAr?'a':'t')+n]||(SRN[(isAr?'a':'t')+n]=Q2[n][isAr?'a':'s'].map(N0));
  const passe=f=>{for(let n=1;n<=114;n++){if(!Q2[n])continue;const T=TX(n);for(let i=0;i<T.length;i++){const k=f(T[i]);if(k>=0){total++;if(hits.length<100)hits.push({n,v:i+1,k})}}}};
  passe(x=>x.indexOf(nq));if(!total&&ws.length>1){tous=true;nq=ws.reduce((m,w)=>w.length>m.length?w:m,'');passe(x=>ws.every(w=>x.includes(w))?x.indexOf(nq):-1)}
  return'<p class="mut">'+(total?pl(total,'verset trouvé','versets trouvés')+(tous?' avec tous ces mots':'')+(total>100?'\u00a0·\u00a0les 100 premiers':''):'Aucun résultat.')+'</p><div class="list" style="padding-top:8px">'+hits.map(h=>{
    const s=D.sm[h.n-1],d=Q2[h.n],t=d.s[h.v-1];let snip;
    if(isAr)snip='<span class="qa hitar" lang="ar" dir="rtl">'+esc(d.a[h.v-1])+'</span>';
    else{let a=Math.max(0,h.k-70),e=Math.min(t.length,h.k+nq.length+90);if(a>0){const sp=t.indexOf(' ',a);if(sp>=0&&sp<h.k)a=sp+1}if(e<t.length){const sp=t.lastIndexOf(' ',e);if(sp>h.k+nq.length)e=sp}snip='<small>'+(a?'…':'')+esc(t.slice(a,h.k))+'<mark>'+esc(t.slice(h.k,h.k+nq.length))+'</mark>'+esc(t.slice(h.k+nq.length,e))+(e<t.length?'…':'')+'</small>'}
    return'<a class="row hit" href="#lecture-'+h.n+'-'+h.v+'"><span><b>'+fmt(s.name)+'\u00a0·\u00a0'+h.n+':'+h.v+'</b>'+snip+'</span></a>'}).join('')+'</div>';
}
function vSearch(){loadAll();return head(null,'Rechercher dans le Coran','Dans la traduction française ou dans le texte arabe, avec ou sans voyelles.')+'<div class="wrap stack"><input id="sq" class="inp" type="search" value="'+esc(SR.q)+'" placeholder="Un mot en français ou en arabe" aria-label="Rechercher dans le Coran" autocomplete="off"><div id="sres">'+searchHTML()+'</div></div>'}
function vPlan(){
  const n=pcount(S.juz);
  return head('الخَتْمَة','Le Coran en 30 jours','Un juz\' par jour : en un mois, tu auras lu tout le Coran. Idéal pendant Ramadan.','<p class="pill">'+pl(n,'juz\' lu','juz\' lus')+' sur 30</p>')
   +'<div class="wrap list">'+D.meta.juz.map((p,i)=>{const j=i+1,on=isOn(S.juz,j),s=D.sm[p[0]-1];return'<div class="row jz'+(on?' on':'')+'"><button class="chk2" data-a="juz" data-j="'+j+'" aria-pressed="'+on+'" aria-label="Juz\' '+j+(on?', lu':', à lire')+'">'+(on?I.check:'')+'</button><a href="#lecture-'+p[0]+'-'+p[1]+'"><b>Juz\' '+j+'</b><small>'+fmt('Début : '+s.name+', verset '+p[1])+'</small></a><span class="chev">'+I.chev+'</span></div>'}).join('')
   +(n?'<button class="btn2 wide" data-a="juz0" style="margin-top:8px">Recommencer le plan</button>':'')+'</div>';
}

/* pratique : horaires, qibla, invocations, tasbîh, journal */
function vPratique(){
  const L=S.set.loc,q=qibla();
  return head('صَلَاة','Pratique','Horaires de prière, qibla, invocations et calendrier.')+'<div class="wrap stack">'+prayerCard('plein')
   +(L&&q!=null?'<a class="card qc" href="#qibla">'+compassSVG(q,'cmps')+'<span><span class="cat">Qibla</span><b>'+Math.round(q)+'°\u00a0·\u00a0vers le '+dir8(q)+'</b><small>'+fmt('Depuis '+cityName(L))+'</small></span></a>':'')
   +[['Prier',row('module-priere',MI.prayer,'La prière pas à pas','Ablutions, gestes et paroles')+row('invocations',MI.hands,'Invocations','Matin et soir, après la prière, au quotidien')+row('tasbih',MI.beads,'Tasbîh','Un compteur pour tes glorifications')+row('mosquees',MI.pin,'Les mosquées proches','Autour de ta ville, d\'après OpenStreetMap')],
     ['Les grands rendez-vous',rmRow()+hjRow()+row('module-calendrier',MI.moon,'Calendrier hégirien','Les mois, les fêtes, Ramadan')],
     ['Au quotidien',row('plan',MI.plan,'Le Coran en 30 jours',pcount(S.juz)+' juz\' lus sur 30')+row('zakat-calcul',MI.coin,'Calculer ma zakât','Une estimation à partir de ton épargne')+fqRow()+row('journal',MI.pen,'Mon journal','Tes notes, privées')]].map(([t,r])=>'<section><h2 class="lt">'+t+'</h2><div class="list" style="padding-top:0">'+r+'</div></section>').join('')+ramadanCard()+'</div>';
}
let CQ='';
/* sans recherche : les grandes villes du fuseau de l'appareil, puis des villes où l'on parle français */
const VILLES=['Paris','Marseille','Lyon','Toulouse','Lille','Strasbourg','Bruxelles','Genève','Montréal','Casablanca','Alger','Tunis','Dakar','Abidjan'];
function cityIdeas(){
  let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}
  const a=[];CT.forEach((c,i)=>{if(c[4]===tz&&a.length<8)a.push(i)});
  for(const v of VILLES){const i=CT.findIndex(c=>c[0]===v);if(i>=0&&!a.includes(i))a.push(i)}
  return a;
}
function cityHits(q){q=strip(q).trim();if(!q)return cityIdeas();const a=[],b=[];for(let i=0;i<CT.length;i++){const c=CT[i],n=strip(c[0]),al=c[7]?strip(c[7]):'';if(n.startsWith(q)||al.startsWith(q)){a.push(i);if(a.length>=40)break}else if(b.length<40&&(n.includes(q)||al.includes(q)))b.push(i)}return a.concat(b).slice(0,40)}
function cityList(l){return l.length?l.map(i=>{const c=CT[i];return'<button class="row wide" data-a="city" data-i="'+i+'"><span class="ico">'+MI.pin+'</span><span><b>'+esc(c[0])+(c[5]?' ('+esc(c[5])+')':'')+'</b><small>'+esc(country(c[1]))+'</small></span></button>'}).join(''):'<p class="mut">'+fmt('Aucune ville trouvée. Essaie la grande ville la plus proche.')+'</p>'}
function vCity(){
  if(!CT)getCities().then(()=>{if(cur.v==='ville')render()},()=>{if(cur.v==='ville'){const el=document.getElementById('cres');if(el)el.innerHTML='<p class="mut">La liste des villes n\'a pas pu être chargée.</p>'}});
  const L=S.set.loc;
  return head(null,'Ta ville','Pour calculer les horaires de prière et la direction de la qibla. Le calcul se fait sur ton appareil : rien n\'est envoyé.')
   +'<div class="wrap stack">'+(L?'<p class="note">'+MI.pin+'<span>'+fmt('Ville actuelle : **'+cityName(L)+'**')+'</span></p>':'')
   +'<input id="cq" class="inp" type="search" value="'+esc(CQ)+'" placeholder="Ex. : Lyon, Bruxelles, Casablanca" aria-label="Rechercher une ville" autocomplete="off">'
   +'<div class="acts" style="margin-top:0"><button class="btn2" data-a="geo">'+MI.pin+'Me localiser</button></div>'
   +'<div id="cres" class="list" style="padding-top:0">'+(CT?cityList(cityHits(CQ)):'<p class="mut">Chargement de la liste des villes…</p>')+'</div></div>';
}
function vMethod(){
  const L=S.set.loc,isFr=!!(L&&L.cc==='FR'),ms=D.meta.methods.slice();
  if(isFr)ms.sort((a,b)=>(['uoif','a15','gmp'].includes(b.id)?1:0)-(['uoif','a15','gmp'].includes(a.id)?1:0));
  return head(null,'Méthode de calcul','Les mosquées n\'utilisent pas toutes le même angle du soleil pour l\'aube (Fajr) et la nuit (\'Ichâ\'). Choisis celle de ta mosquée.')
   +'<div class="wrap stack">'+(isFr?'<p class="note">'+I.info+'<span>'+fmt('En France, trois conventions coexistent : 12° (Musulmans de France), 15° (certaines mosquées) et 18° (Grande Mosquée de Paris).')+'</span></p>':'')
   +'<div class="list" style="padding-top:0">'+ms.map(m=>{const on=S.set.pm===m.id;return'<button class="row wide'+(on?' sel':'')+'" data-a="pm" data-id="'+m.id+'" aria-pressed="'+on+'"><span><b>'+fmt(m.t)+'</b><small>'+fmt(m.x)+'</small></span>'+(on?'<span class="chev" style="color:var(--tq)">'+I.check+'</span>':'')+'</button>'}).join('')+'</div>'
   +'<section class="card"><h2 class="h3">L\'heure du \'Asr</h2><p class="mut">'+fmt('Les écoles malikite, chaféite et hanbalite placent le \'Asr plus tôt que l\'école hanafite.')+'</p><div class="seg2" role="group" aria-label="Heure du Asr"><button data-a="asr" data-v="shafi" aria-pressed="'+(S.set.asr!=='hanafi')+'">Majorité des écoles</button><button data-a="asr" data-v="hanafi" aria-pressed="'+(S.set.asr==='hanafi')+'">École hanafite</button></div></section>'
   +(L?'<a class="btn wide" href="#pratique">Voir mes horaires</a>':'<a class="btn wide" href="#ville">Choisir ma ville</a>')+'</div>';
}
function vQibla(){
  const L=S.set.loc,q=qibla();
  if(!L||q==null)return head(null,'Qibla','La direction de la Kaaba, à La Mecque, vers laquelle on se tourne pour prier.')+'<div class="wrap stack"><section class="card"><p>'+fmt('Choisis d\'abord ta ville : la direction se calcule à partir de ta position.')+'</p><div class="acts"><a class="btn" href="#ville">Choisir ma ville</a></div></section></div>';
  return head(null,'Qibla','La direction de la Kaaba, à La Mecque, vers laquelle on se tourne pour prier.')
   +'<div class="wrap stack qbw">'+compassSVG(q,'cmpl')+'<p class="qdeg"><b>'+Math.round(q)+'°</b> vers le '+dir8(q)+'</p><p class="mut" style="text-align:center">'+fmt('Depuis '+cityName(L)+', mesuré depuis le nord, dans le sens des aiguilles d\'une montre.')+'</p>'
   +'<section class="card"><h2 class="h3">Comment s\'orienter</h2>'+dots(['Ouvre l\'application Boussole de ton téléphone, ou prends une boussole.','Tourne-toi jusqu\'à ce que la boussole indique **'+Math.round(q)+'°**.','Éloigne-toi des objets métalliques et des appareils électriques, qui faussent la boussole.'])
   +('DeviceOrientationEvent' in window?'<div class="acts"><button class="btn2" data-a="compass">'+MI.compass+'Utiliser la boussole du téléphone</button></div>':'')+'</section></div>';
}
const QL={kursi:{h:'sourate-kursi',l:'Lire Âyat al-Koursî'},quls:{h:'sourate-112',l:'Lire les trois sourates'},'baqara-fin':{h:'lecture-2-285',l:'Lire les versets 285 et 286'}};
const DK={};
const fois=n=>n>1?n+' fois':'';
/* une invocation tirée du Coran : la ponctuation d'un extrait */
const dkFr=it=>it.lk?cite(it.frv||[it.fr],'«\u00a0','\u00a0»'):[it.fr];
function dkItem(it,key){
  const cnt=it.n>1?'<span class="dkc">'+fois(it.n)+'</span>':'',fav=isOn(S.fav,key);
  const fb='<button class="vsh" data-a="sh" data-k="dk-'+key+'" aria-label="'+(INCL?'Copier':'Partager')+' cette invocation">'+I.share+'</button><button class="fav'+(fav?' on':'')+'" data-a="fav" data-k="'+key+'" aria-pressed="'+fav+'" aria-label="'+(fav?'Retirer des favoris':'Ajouter aux favoris')+'">'+(fav?I.starSF:I.starS)+'</button>';
  if(it.q)return'<article class="dk"><div class="dkt"><b>'+fmt(it.t)+'</b>'+cnt+fb.slice(fb.indexOf('<button class="fav'))+'</div><p>'+fmt(it.x)+'</p><p class="src">'+fmt(it.src)+'</p><div class="acts"><a class="btn2" href="#'+QL[it.q].h+'">'+fmt(QL[it.q].l)+'</a></div></article>';
  const c=DK[key]!=null?DK[key]:it.n;
  return'<article class="dk"><div class="dkt">'+(it.t?'<b>'+fmt(it.t)+'</b>':'<span></span>')+cnt+fb+'</div><p class="ar dka" lang="ar" dir="rtl">'+esc(it.ar)+'</p>'+(S.set.ph?'<p class="ph">'+phs(it.ph)+'</p>':'')+'<p class="fr">'+(it.frv?vnums(dkFr(it),it.v0):fmt(dkFr(it)[0]))+'</p>'
   +(it.note?'<p class="note">'+I.info+'<span>'+fmt(it.note)+'</span></p>':'')+'<p class="src">'+fmt(it.src)+'</p>'+(it.lk?'<a class="lnk" href="#'+esc(it.lk)+'">Lire dans la sourate</a>':'')
   +(it.n>1?'<button class="cnt'+(c<=0?' done':'')+'" data-a="cnt" data-k="'+key+'" data-n="'+it.n+'">'+(c<=0?I.check+'Terminé':'<span>Compter\u00a0·\u00a0encore '+c+'</span>')+'</button>':'')+'</article>';
}
function favItems(){const out=[];for(const c of D.adhkar)c.items.forEach((it,i)=>{const k=c.id+'-'+i;if(isOn(S.fav,k))out.push([it,k])});return out}
const DKI=()=>({'matin-soir':TI.home,'apres-priere':MI.prayer,sommeil:MI.moon,quotidien:MI.maison,voyage:MI.valise,epreuves:MI.hands,jeune:MI.lamp,coran:MI.book});
function vAdhkarList(){
  const f=favItems();
  return head('ذِكْر','Invocations','Les paroles du Prophète ﷺ pour chaque moment de la journée, avec leur source.')
   +'<div class="wrap list">'+(f.length?row('adhkar-favoris',I.starSF,'Mes favoris',pl(f.length,'invocation')):'')+D.adhkar.filter(c=>c.id!=='coran').map(c=>row('adhkar-'+c.id,DKI()[c.id]||MI.hands,c.t,esc(c.sub),'<span class="rn">'+c.items.length+'<span class="vh"> invocation'+(c.items.length>1?'s':'')+'</span></span><span class="chev">'+I.chev+'</span>')).join('')
   +(D.dk.coran?'<h2 class="sec">Dans le Coran</h2>'+row('adhkar-coran',MI.book,'Les invocations du Coran',pl(D.dk.coran.items.length,'invocation')+' des prophètes et des croyants'):'')
   +'<h2 class="sec">Compter</h2>'+row('tasbih',MI.beads,'Tasbîh','Un compteur pour tes glorifications')+'</div>';
}
function vAdhkar(r){
  if(r.id==='coran')return vDuasCoran();
  if(r.id==='favoris'){const f=favItems();return head(null,'Mes favoris','Les invocations que tu as marquées d\'une étoile.')+'<div class="wrap stack">'+(f.length?f.map(([it,k])=>dkItem(it,k)).join(''):'<p class="mut">Aucun favori pour l\'instant.</p>')+'</div>'}
  const c=D.dk[r.id];
  return head(null,c.t,c.sub)+'<div class="wrap stack">'+c.items.map((it,i)=>dkItem(it,c.id+'-'+i)).join('')+'<p class="src">'+fmt('Textes arabes : recueil Hisn al-Mouslim. Phonétique et sens : reformulations de l\'application, à relire avec un imam.')+'</p></div>';
}
const TF=[{ar:'سُبْحَانَ اللَّهِ',ph:'Soubhâna llâh',fr:'Gloire à Dieu'},{ar:'الْحَمْدُ لِلَّهِ',ph:'Al-hamdou lillâh',fr:'Louange à Dieu'},{ar:'اللَّهُ أَكْبَرُ',ph:'Allâhou akbar',fr:'Dieu est le plus grand'},{ar:'لَا إِلَٰهَ إِلَّا اللَّهُ',ph:'Lâ ilâha illa llâh',fr:'Il n\'y a de divinité que Dieu'},{ar:'أَسْتَغْفِرُ اللَّهَ',ph:'Astaghfirou llâh',fr:'Je demande pardon à Dieu'},{ar:'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ',ph:'Allâhoumma salli \'alâ Mouhammad',fr:'Ô Dieu, prie sur Muhammad'}];
let TB={f:0,n:0,g:33};
function vTasbih(){
  const f=TF[TB.f];
  return'<div class="wrap tsw"><h1 class="vh">Tasbîh</h1><div class="tools tsf" role="group" aria-label="Formule">'+TF.map((x,i)=>'<button class="tg" data-a="tbf" data-i="'+i+'" aria-pressed="'+(i===TB.f)+'">'+phs(x.ph)+'</button>').join('')+'</div>'
   +'<p class="ar tsa" lang="ar" dir="rtl">'+esc(f.ar)+'</p><p class="mut" style="text-align:center;margin:0">'+fmt(f.fr)+'</p>'
   +'<button class="tsb" data-a="tb" aria-label="Compter"><b id="tbn">'+TB.n+'</b><small id="tbg">'+(TB.g?'sur '+TB.g:'sans limite')+'</small></button>'
   +'<div class="tsc"><div class="seg" role="group" aria-label="Objectif">'+[33,99,100,0].map(g=>'<button data-a="tbg" data-g="'+g+'" aria-pressed="'+(TB.g===g)+'">'+(g||'∞')+'</button>').join('')+'</div><button class="btn2" data-a="tb0">Remettre à zéro</button></div></div>';
}
let JD='';try{JD=localStorage.getItem('iqra.jd')||''}catch(e){}   /* le brouillon en cours, gardé sur l'appareil */
function vJournal(){
  const es=Object.entries(S.jr||{}).filter(([k,v])=>v&&v.x&&!v.del).sort((a,b)=>b[1].t-a[1].t);
  return head('يَوْمِيَّات','Mon journal','Tes pensées, tes intentions, tes progrès. Ce journal est privé : toi seul peux le lire.')
   +'<div class="wrap stack"><section class="card"><label for="jx"><b>Nouvelle note</b></label><textarea id="jx" class="inp" rows="4" placeholder="Aujourd\'hui, je…">'+esc(JD)+'</textarea><div class="acts"><button class="btn" data-a="jsave">Enregistrer</button></div></section>'
   +(es.length?es.map(([k,v])=>'<article class="card jr"><p class="cat">'+esc(cap(fr(new Date(v.t),{weekday:'long',day:'numeric',month:'long',year:'numeric'})))+'</p><p>'+esc(v.x).replace(/\n/g,'<br>')+'</p><button class="lnk dl" data-a="jdel" data-k="'+esc(k)+'">Supprimer</button></article>').join(''):'<p class="mut">Aucune note pour l\'instant.</p>')+'</div>';
}

/* ---------- phase 2 : hadiths, vocabulaire, révisions, zakât ---------- */
Object.assign(MI,{
 kaaba:ic('<path d="M4 7.5l8-3.5 8 3.5v10L12 21l-8-3.5z"/><path d="M4 7.5L12 11l8-3.5M12 11v10M4 11l8 3.5 8-3.5"/>'),
 quote:ic('<path d="M5 18c1.8-1 3-2.8 3-5.5V7H4v5.5h3M14 18c1.8-1 3-2.8 3-5.5V7h-4v5.5h3"/>'),
 repeat:ic('<path d="M4 12a8 8 0 0 1 13.7-5.6L20 9M20 4v5h-5M20 12a8 8 0 0 1-13.7 5.6L4 15M4 20v-5h5"/>'),
});
const frDate=s=>{const[y,m,d]=s.split('-').map(Number);return fr(new Date(y,m-1,d),{weekday:'long',day:'numeric',month:'long'})};

/* les 40 hadiths */
function vHadiths(){
  const n=pcount(S.hd);
  return head('الأَرْبَعُون','Les 40 hadiths de Nawawî','Les paroles du Prophète ﷺ qui résument l\'islam, réunies par l\'imam an-Nawawî au XIIIe siècle.','<p class="pill">'+pl(n,'hadith lu','hadiths lus')+' sur 42</p>')
   +'<div class="wrap list">'+D.hadiths.map(h=>{const on=isOn(S.hd,h.n);return nrow('hadith-'+h.n,h.n,h.t,fmt(h.src),on,'lu')}).join('')
   +(SCL('hadith').length?'<h2 class="sec">Aller plus loin</h2><div class="list" style="padding-top:6px">'+row('sciences-hadith',MI.shelf,'Comment un hadith est jugé',scSub('hadith'))+'</div>':'')+'<p class="src">'+fmt('Texte arabe : édition numérique des Quarante hadiths d\'an-Nawawî (hadith-api). Sens en français : reformulation de l\'application, à relire avec un imam.')+'</p></div>';
}
function vHadith(r){
  const h=D.hadiths[r.n-1],on=isOn(S.hd,h.n),pv=D.hadiths[r.n-2],nx=D.hadiths[r.n];
  return head(null,h.t,'Hadith '+h.n+' sur 42\u00a0·\u00a0d\'après '+h.nar)+'<div class="wrap stack">'
   +'<section class="card"><p class="ar hda" lang="ar" dir="rtl">'+esc(h.ar).replace(/\n/g,'<br>')+'</p>'+(h.arsrc?'<p class="ar hds" lang="ar" dir="rtl">'+esc(h.arsrc)+'</p>':'')+'</section>'
   +'<section class="card"><h2 class="h3">Le sens</h2><p>'+fmt(h.fr)+'</p><p class="src">'+fmt('Rapporté par '+h.src+'. Sens : reformulation de l\'application.')+'</p>'+shBtn('hadith-'+h.n)+'</section>'
   +(h.note?'<p class="note">'+I.info+'<span>'+fmt(h.note)+'</span></p>':'')
   +'<section class="card keepc"><h2 class="h3">Ce qu\'il faut retenir</h2>'+dots(h.keep)+'</section>'
   +'<button class="btn wide'+(on?' ok':'')+'" data-a="hd" data-n="'+h.n+'" aria-pressed="'+on+'">'+(on?I.check+'Lu et médité':'Je l\'ai lu et médité')+'</button>'
   +pnav(pv?['hadith-'+pv.n,'Hadith '+pv.n,pv.t]:['hadiths','Sommaire','Les 40 hadiths'],nx?['hadith-'+nx.n,'Hadith '+nx.n,nx.t]:['hadiths','Sommaire','Les 40 hadiths'])+'</div>';
}

/* chaque jour, un hadith (niveaux 3 et 4) ou une question où les écoles se comparent (niveaux 5 et 6) */
function hdDay(){const h=D.hadiths[jourN(D.hadiths.length)];
  return'<section class="card hdj"><p class="cat">Le hadith du jour</p><h2 class="h3">'+fmt(h.t)+'</h2><p>'+fmt(h.keep[0])+'</p><p class="src">'+fmt('D\'après '+h.nar+', rapporté par '+h.src+'.')+'</p><div class="acts"><a class="lnk" href="#hadith-'+h.n+'">Lire le hadith</a>'+shBtn('hadith-'+h.n)+'</div></section>'}
function fqDay(){if(!NFQ())return'';const q=D.fq[jourN(NFQ())];
  return'<section class="card fqj"><p class="cat">La question du jour</p><h2 class="h3">'+fmt(q.t)+'</h2><p>'+fmt(q.sub)+'</p><dl class="fqd">'+FQK.map(k=>'<div><dt>'+esc(cap(fqS(k).adj))+'</dt><dd>'+fmt(q.pos[k][0])+'</dd></div>').join('')+'</dl><div class="acts"><a class="lnk" href="#fiqh-'+q.id+'">Leurs preuves</a><a class="lnk" href="#fiqh-compare">Autres questions</a></div></section>'}

/* vocabulaire du Coran, révision espacée */
const VI=[0,1,3,7,14,30,60];
const occ=n=>n.toLocaleString('fr-FR')+'\u00a0'+(n>1?'occurrences':'occurrence');
const vdue=()=>{const t=today(),o=[];D.vocab.forEach((w,i)=>{const e=S.voc[i];if(e&&e.d<=t)o.push(i)});return o};
const vknown=()=>Object.values(S.voc||{}).filter(e=>e&&e.b>=3).length;
const vNewToday=()=>(S.vnew||{})[today()]||0;
const vRoom=()=>Math.max(0,Math.min(5-vNewToday(),D.vocab.length-Object.keys(S.voc||{}).length));
function vVocab(){
  const due=vdue().length,known=vknown(),M=D.meta.vocab,todo=due+vRoom();
  return head('مُفْرَدَات','Le vocabulaire du Coran','Les '+M.n+' formes de mots les plus fréquentes du texte coranique.','<p class="pill">'+pl(known,'mot maîtrisé','mots maîtrisés')+' sur '+M.n+'</p>')
   +'<div class="wrap stack"><section class="card"><p>'+fmt('Ces '+M.n+' formes représentent **'+String(M.cov).replace('.',',')+' %** des '+M.total.toLocaleString('fr-FR')+' mots du Coran. Révise quelques mots chaque jour : ceux que tu connais reviennent de plus en plus rarement.')+'</p>'
   +'<div class="acts">'+(todo?'<a class="btn" href="#vocabulaire-revision" data-a="vsnew">Réviser '+pl(todo,'mot')+'</a>':'<span class="mut">'+fmt('Rien à réviser aujourd\'hui. Reviens demain !')+'</span>')+'</div></section>'
   +'<div class="list" style="padding-top:0">'+D.vocab.map((w,i)=>{const e=S.voc[i];return'<a class="row vw" href="#lecture-'+w[3]+'-'+w[4]+'"><span class="vr">'+(i+1)+'</span><span><b>'+fmt(w[1])+'</b><small>'+occ(w[2])+(e?'\u00a0·\u00a0'+(e.b>=3?'<em class="okc">maîtrisé</em>':'en cours'):'')+'</small></span><span class="arn" lang="ar">'+esc(w[0])+'</span></a>'}).join('')+'</div>'
   +'<p class="src">'+fmt('Fréquences calculées sur le texte de Tanzil : chaque mot est compté sous sa forme écrite, sans sa voyelle finale. Sens : reformulation de l\'application. Touche un mot pour lire un verset où il apparaît.')+'</p></div>';
}
let VS=null;
function vsStart(){const due=vdue().slice(0,15),fresh=[],room=vRoom();for(let i=0;i<D.vocab.length&&fresh.length<room;i++)if(!S.voc[i])fresh.push(i);VS={q:due.concat(fresh),i:0,show:false,ok:0,ko:0,fresh:new Set(fresh)}}
function vVocabRev(){
  if(!VS)vsStart();
  if(!VS.q.length){VS=null;return head(null,'Révision du vocabulaire','Rien à réviser pour l\'instant.')+'<div class="wrap stack"><a class="btn2" href="#vocabulaire">Retour au vocabulaire</a></div>'}
  if(VS.i>=VS.q.length){const ok=VS.ok,ko=VS.ko;VS=null;return head(null,'Révision terminée',pl(ok,'mot su','mots sus')+', '+ko+' à revoir.')+'<div class="wrap stack"><section class="card"><p>'+fmt('Les mots sus reviendront plus tard, ceux à revoir dès demain. Reviens chaque jour : quelques minutes suffisent.')+'</p><div class="acts"><a class="btn" href="#vocabulaire">Terminer</a></div></section></div>'}
  const i=VS.q[VS.i],w=D.vocab[i];
  return head(null,'Révision du vocabulaire','Mot '+(VS.i+1)+' sur '+VS.q.length+(VS.fresh.has(i)?'\u00a0·\u00a0nouveau mot':''))
   +'<div class="wrap stack"><section class="card vcard"><p class="ar vca" lang="ar" dir="rtl">'+esc(w[0])+'</p>'
   +(VS.show?'<p class="vgl">'+fmt(w[1])+'</p><p class="mut" style="text-align:center">'+occ(w[2])+' dans le Coran\u00a0·\u00a0<a href="#lecture-'+w[3]+'-'+w[4]+'">voir un exemple</a></p><div class="vbtn"><button class="btn2" data-a="vko">À revoir</button><button class="btn" data-a="vok">Je savais</button></div>'
     :'<button class="btn wide" data-a="vshow">Afficher le sens</button>')+'</section></div>';
}

/* révisions des sourates apprises */
const MR=[1,3,7,14,30,60];
const mrGet=id=>S.mr[id]||{b:0,d:today()};
const mrDue=()=>D.surahs.filter(s=>isOn(S.memo,s.id)&&mrGet(s.id).d<=today());
function reviewCard(){
  const d=mrDue();if(!d.length)return'';
  return'<section class="card rvc"><p class="cat">Révisions du jour</p><h2 class="h3">'+pl(d.length,'sourate à réviser','sourates à réviser')+'</h2><p class="mut">'+fmt(d.map(s=>s.name).join(', '))+'</p><div class="acts"><a class="btn" href="#sourate-'+esc(d[0].id)+'">Commencer</a><a class="btn2" href="#revisions">Tout voir</a></div></section>';
}
function reviewBar(id){
  if(!isOn(S.memo,id))return'';const e=mrGet(id);
  if(e.d>today())return'<p class="note">'+I.info+'<span>'+fmt('Prochaine révision de cette sourate : '+frDate(e.d)+'.')+'</span></p>';
  return'<section class="card rvb"><p class="cat">Révision du jour</p><p>'+fmt('Active « Mémoriser », récite la sourate de mémoire, puis indique comment ça s\'est passé.')+'</p><div class="vbtn"><button class="btn2" data-a="mrko" data-id="'+esc(id)+'">À retravailler</button><button class="btn" data-a="mrok" data-id="'+esc(id)+'">Je la connais</button></div></section>';
}
function vSurah(r){return tfRow(r.id,vSurah0(r)).replace('<div class="wrap"><p class="intro">','<div class="wrap">'+reviewBar(r.id)+'<p class="intro">')}
function vRevisions(){
  const all=D.surahs.filter(s=>isOn(S.memo,s.id)).map(s=>[s,mrGet(s.id)]).sort((a,b)=>a[1].d<b[1].d?-1:a[1].d>b[1].d?1:0);
  return head('المُرَاجَعَة','Révisions','Les sourates apprises reviennent à intervalles de plus en plus longs : un jour, trois jours, une semaine, deux semaines, un mois, deux mois.')
   +'<div class="wrap list">'+(all.length?all.map(([s,e])=>row('sourate-'+s.id,MI.repeat,s.name,e.d<=today()?'À réviser aujourd\'hui':'Prochaine révision : '+frDate(e.d))).join('')
     :'<p class="mut">'+fmt('Aucune sourate apprise pour l\'instant. Dans l\'onglet Coran, ouvre une sourate à apprendre, puis touche « Je la connais par cœur ».')+'</p>')+'</div>';
}

/* calculateur de zakât (rien n'est enregistré) */
let ZK={ep:'',or:'',ag:'',pl:'',cr:'',dt:'',gp:'',np:'',fa:''};
const zn=v=>{const x=parseFloat(String(v).replace(/[\s  ]/g,'').replace(',','.'));return isFinite(x)&&x>0?x:0};
const eur=x=>{try{return x.toLocaleString('fr-FR',{style:'currency',currency:'EUR'})}catch(e){return x.toFixed(2)+' €'}};
function zkRes(){
  const tot=Math.max(0,zn(ZK.ep)+zn(ZK.or)+zn(ZK.ag)+zn(ZK.pl)+zn(ZK.cr)-zn(ZK.dt)),gp=zn(ZK.gp),nis=gp*85,np=zn(ZK.np),fa=zn(ZK.fa);
  let h='<p>'+fmt('Total soumis à la zakât : **'+eur(tot)+'**')+'</p>';
  if(!gp)h+='<p class="mut">'+fmt('Indique le prix du gramme d\'or pour connaître le seuil (nisâb).')+'</p>';
  else if(tot<nis)h+='<p>'+fmt('Seuil de 85 g d\'or : '+eur(nis)+'. Ton épargne est **en dessous du seuil** : aucune zakât n\'est due.')+'</p>';
  else h+='<p>'+fmt('Seuil de 85 g d\'or : '+eur(nis)+'.')+'</p><p class="zkt">'+fmt('Zakât à verser : **'+eur(tot*0.025)+'**')+'</p><p class="mut">'+fmt('Si tu as détenu au moins le seuil pendant une année lunaire complète.')+'</p>';
  if(np&&fa)h+='<p>'+fmt('Zakât al-fitr : '+np+' × '+eur(fa)+' = **'+eur(np*fa)+'**')+'</p>';
  return h;
}
const zf=(id,l,sub)=>'<label class="zf" for="zk-'+id+'"><span><b>'+fmt(l)+'</b>'+(sub?'<small>'+fmt(sub)+'</small>':'')+'</span><input id="zk-'+id+'" class="inp" inputmode="decimal" autocomplete="off" value="'+esc(ZK[id])+'" placeholder="0"></label>';
function vZakat(){
  return head('الزَّكَاة','Calculer ma zakât','Une estimation à partir de ton épargne. Les montants restent sur ton appareil et ne sont pas enregistrés.')
   +'<div class="wrap stack"><section class="card"><h2 class="h3">Ce que tu possèdes</h2>'+zf('ep','Épargne et comptes','En euros, argent disponible')+zf('or','Or','Valeur actuelle en euros')+zf('ag','Argent métal','Valeur actuelle en euros')+zf('pl','Placements et marchandises','Actions, stock destiné à la vente…')+zf('cr','Sommes qu\'on te doit','Si tu es sûr de les récupérer')+zf('dt','Dettes à payer bientôt','Elles sont déduites du total')+'</section>'
   +'<section class="card"><h2 class="h3">Le seuil (nisâb)</h2>'+zf('gp','Prix du gramme d\'or','En euros, le jour du calcul')+'</section>'
   +'<section class="card"><h2 class="h3">Zakât al-fitr</h2>'+zf('np','Personnes du foyer','Enfants compris')+zf('fa','Montant par personne','Annoncé par ta mosquée, en euros')+'</section>'
   +'<section class="card zkr" aria-live="polite"><h2 class="h3">Résultat</h2><div id="zkres">'+zkRes()+'</div></section>'
   +'<p class="note">'+I.info+'<span>'+fmt('Ce calcul est indicatif. Pour une entreprise, des placements complexes ou des biens agricoles, demande conseil à ta mosquée.')+'</span></p>'
   +'<a class="btn2 wide" href="#module-zakat">Comprendre la zakât</a></div>';
}

/* niveau 4 et plus : l'accueil d'étude */
function vHome4(){
  const due=vdue().length+vRoom(),x=nmDay();
  return skyHero({k:'Un nom de Dieu',t:fmt(x.tr),s:fmt(x.fr),link:'<a class="hlink" href="#nom-'+x.n+'">Découvrir ce nom</a>',w:x.ar,full:true})
   +'<div class="wrap stack">'+rmTop()+dhTop()+nuCard()+repBlock()+reviewCard()
   +(due?'<section class="card"><p class="cat">Vocabulaire du jour</p><h2 class="h3">'+pl(due,'mot à réviser','mots à réviser')+'</h2><p class="mut">'+fmt('Quelques minutes pour reconnaître les mots les plus fréquents du Coran.')+'</p><div class="acts"><a class="btn" href="#vocabulaire-revision" data-a="vsnew">Réviser</a></div></section>':'')
   +votdCard()+(LV()>4?fqDay():hdDay())+prayerCard()+rmEnd()+'</div>';
}

/* ---------- cours d'arabe : comprendre la langue du Coran ---------- */
MI.gram=ic('<path d="M4 7V5h11v2M9.5 5v14M7 19h5"/><path d="M14 12h6M17 12v7"/>');
let GQ={};
const NG=()=>D.gram.length;
function gQuiz(l){
  return'<section class="card gq"><p class="cat">Vérifie ce que tu as retenu</p>'+l.qz.map((q,i)=>{const k=l.n+'-'+i,pk=GQ[k];
    return'<div class="gqi"><p class="gqq">'+fmt(q.q)+'</p><div class="opts">'+q.o.map((o,j)=>'<button class="opt'+(pk!=null?(j===q.a?' good':j===pk?' bad':''):'')+'" data-a="gq" data-k="'+k+'" data-j="'+j+'"'+(pk!=null?' disabled':'')+'><span>'+fmt(o)+'</span></button>').join('')+'</div>'
     +(pk!=null?'<div class="qexp"><b>'+(pk===q.a?'Bonne réponse !':'Pas tout à fait.')+'</b> '+fmt(q.x||'')+'</div>':'')+'</div>'}).join('')+'</section>';
}
function vGram(){
  const n=pcount(S.gr),nx=D.gram.find(l=>!isOn(S.gr,l.n)),units=[...new Set(D.gram.map(l=>l.u))];
  return head('نَحْو','Comprendre l\'arabe du Coran',NG()+' leçons courtes pour comprendre comment fonctionne la langue du Coran, avec des exemples tirés des versets.','<p class="pill">'+pl(n,'leçon terminée','leçons terminées')+' sur '+NG()+'</p>')
   +'<div class="wrap"><div class="acts" style="margin:18px 0 6px">'+(nx?'<a class="btn" href="#arabe-'+nx.n+'">'+(n?'Continuer : leçon '+nx.n:'Commencer la leçon 1')+'</a>':'')+'<a class="btn2" href="#lire">Revoir l\'alphabet</a></div>'
   +'<p class="mut">'+fmt('Il suffit de savoir déchiffrer les lettres. Chaque leçon prend une dizaine de minutes et se termine par trois questions.')+'</p>'
   +units.map((u,i)=>'<h2 class="sec">Unité '+(i+1)+'\u00a0·\u00a0'+esc(u)+'</h2><div class="list" style="padding-top:6px">'+D.gram.filter(l=>l.u===u).map(l=>{const on=isOn(S.gr,l.n);return nrow('arabe-'+l.n,l.n,l.t,fmt(l.sub),on,'terminée')}).join('')+'</div>').join('')
   +'<p class="src">'+fmt('Exemples tirés du texte arabe du Coran (Tanzil) ; le sens des passages est donné par l\'application. Leçons à relire avec un enseignant d\'arabe.')+'</p></div>';
}
function vGramLesson(r){
  const l=D.gram[r.n-1],on=isOn(S.gr,l.n),pv=D.gram[r.n-2],nx=D.gram[r.n];
  return head(null,l.t,'Leçon '+l.n+' sur '+NG()+'\u00a0·\u00a0'+l.u)+'<div class="wrap mod gl">'+l.b.map(blk).join('')+gQuiz(l)
   +'<button class="btn wide'+(on?' ok':'')+'" data-a="gr" data-n="'+l.n+'" aria-pressed="'+on+'">'+(on?I.check+'Leçon terminée':'J\'ai terminé cette leçon')+'</button>'
   +pnav(pv?['arabe-'+pv.n,'Leçon '+pv.n,pv.t]:['arabe','Sommaire','L\'arabe du Coran'],nx?['arabe-'+nx.n,'Leçon '+nx.n,nx.t]:['arabe','Sommaire','L\'arabe du Coran'])+'</div>';
}
function gramCard(){
  const n=pcount(S.gr),nx=D.gram.find(l=>!isOn(S.gr,l.n));
  return'<section class="card" style="margin-top:24px"><p class="cat">Après l\'alphabet</p><h2 class="h3">Comprendre l\'arabe du Coran</h2><p class="mut">'+fmt(NG()+' leçons courtes : les mots, la phrase, le verbe, puis la Fâtiha mot à mot.')+'</p><div class="acts"><a class="btn" href="#arabe'+(n&&nx?'-'+nx.n:'')+'">'+(n?(nx?'Continuer le cours':'Revoir le cours'):'Commencer le cours')+'</a></div></section>';
}

/* ---------- tafsir des sourates apprises ---------- */
MI.tafsir=ic('<path d="M4 5h11M4 9h8M4 13h5"/><circle cx="15.5" cy="15" r="3.5"/><path d="M18 17.5l3 3"/>');
const tfList=()=>D.surahs.filter(s=>D.tafs[s.id]);
const tfRead=()=>tfList().filter(s=>isOn(S.tf,s.id)).length;
const tfSub=()=>pl(tfRead(),'tafsir lu','tafsirs lus')+' sur '+tfList().length;
function tfUnits(s){return s.id==='kursi'?s.verses[0].lines.map((l,i)=>({n:i+1,ar:l.ar,fr:l.fr})):s.verses.map(v=>({n:v.n,ar:v.ar,fr:v.fr}))}
function vTafsirList(){
  const L=tfList(),grs=[...new Set(L.map(s=>s.grp))];
  return head('تَفْسِير','Le tafsir des sourates','L\'explication, verset par verset, des sourates que l\'on apprend en premier.','<p class="pill">'+tfSub()+'</p>')
   +'<div class="wrap"><p class="intro">'+fmt('Le tafsir est la science qui explique le Coran. Ces explications résument les grands commentaires classiques : at-Tabarî (mort en 923), al-Qurtubî (mort en 1273), Ibn Kathîr (mort en 1373) et as-Sa\'dî (mort en 1956).')+'</p>'+(SCL('coran').length?'<p><a class="lnk" href="#sciences-coran-expliquer">Comment les savants expliquent le Coran ›</a></p>':'')
   +grs.map(g=>'<h2 class="sec">'+esc(g)+'</h2><div class="list" style="padding-top:6px">'+L.filter(s=>s.grp===g).map(s=>{const on=isOn(S.tf,s.id),num=s.id==='kursi'?2:s.n;return nrow('tafsir-'+esc(s.id),num,s.name,fmt(s.mean),on,'lu')}).join('')+'</div>').join('')
   +'<p class="src">'+fmt('Explications rédigées par l\'application d\'après ces commentaires, à relire avec un imam. Texte arabe : Tanzil.')+'</p></div>';
}
function vTafsir(r){
  const s=D.sur[r.id],t=D.tafs[r.id],U=tfUnits(s),L=tfList(),i=L.indexOf(s),pv=L[i-1],nx=L[i+1],on=isOn(S.tf,s.id),kur=s.id==='kursi';
  const parts=t.parts.map(p=>'<section class="tfp"><div class="tfv">'+U.slice(p.v[0]-1,p.v[1]).map(u=>'<div class="vt">'+(kur?'':'<span class="num'+(u.n>99?' n3':'')+'"><b>'+u.n+'</b></span>')+'<p class="qa" lang="ar" dir="rtl">'+esc(u.ar)+'</p></div><p class="tfs">'+fmt(u.fr)+'</p>').join('')+'</div><p class="tfx">'+fmt(p.x)+'</p></section>').join('');
  return'<section class="band pagehead sh"><div class="wrap"><p class="big ar" lang="ar" style="'+posemot(s.arname,1.16)+'">'+esc(s.arname)+'</p><h1>'+fmt('Tafsir : '+s.name)+'</h1><p>'+fmt(s.mean)+'</p><p class="chips"><span>'+fmt(s.ref||'Sourate '+s.n)+'</span><span>'+esc(s.place)+'</span></p></div></section>'
   +'<div class="wrap gl"><section class="card tfc"><p class="cat">Contexte</p><p>'+fmt(t.ctx)+'</p></section>'+parts
   +'<h2 class="sec">Mots clés</h2>'+blk({t:'table',head:['Mot','Sens'],rows:t.words})
   +'<section class="card keepc"><h2 class="h3">Ce qu\'il faut retenir</h2>'+dots(t.keep)+'</section>'
   +'<button class="btn wide'+(on?' ok':'')+'" data-a="tf" data-id="'+esc(s.id)+'" aria-pressed="'+on+'">'+(on?I.check+'Tafsir lu':'J\'ai lu ce tafsir')+'</button>'
   +'<div class="acts" style="margin-top:12px"><a class="btn2" href="#sourate-'+esc(s.id)+'">Apprendre la sourate</a><a class="btn2" href="#lecture-'+(kur?'2-255':s.n)+'">Lire dans le Coran</a></div>'
   +pnav(pv?['tafsir-'+pv.id,'Tafsir précédent',pv.name]:['tafsir','Sommaire','Le tafsir'],nx?['tafsir-'+nx.id,'Tafsir suivant',nx.name]:['tafsir','Sommaire','Le tafsir'])
   +'<p class="src" style="margin-top:18px">'+fmt('Explication rédigée par l\'application d\'après les commentaires classiques (at-Tabarî, al-Qurtubî, Ibn Kathîr, as-Sa\'dî), à relire avec un imam. Texte arabe : Tanzil. Sens des versets : reformulation de l\'application.')+'</p></div>';
}
function tfNote(n){const s=D.sm[n-1],id=s&&s.rich;if(!id||!D.tafs[id])return'';return'<p class="note">'+I.info+'<span>'+fmt('Cette sourate est expliquée verset par verset.')+' <a href="#tafsir-'+esc(id)+'">Lire le tafsir</a></span></p>'}
function tfRow(id,h){return D.tafs[id]?h.replace('<button class="btn wide','<div class="list" style="padding:0 0 14px">'+row('tafsir-'+id,MI.tafsir,'Lire le tafsir','L\'explication verset par verset')+'</div><button class="btn wide'):h}
/* ---------- la sîra en épisodes ---------- */
MI.sira=ic('<path d="M12 3v18"/><circle cx="12" cy="6" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="18" r="2"/><path d="M15 6h5M15 12h4M15 18h5M4 9h5M4 15h5"/>');
const NS=()=>D.sira.length;
const siSub=()=>pl(pcount(S.si),'épisode lu','épisodes lus')+' sur '+NS();
const siraRow=()=>row('sira',MI.sira,'La sîra du Prophète ﷺ',pcount(S.si)?siSub():'Sa vie en '+NS()+' épisodes, de La Mecque à Médine');
function vSira(){
  const nx=D.sira.find(e=>!isOn(S.si,e.n)),n=pcount(S.si),eras=D.meta.siraEras||[];
  return head('السِّيرَة','La sîra du Prophète ﷺ','La vie du Prophète Muhammad ﷺ en '+NS()+' épisodes, de La Mecque à Médine. Chacun se lit en cinq minutes.','<p class="pill">'+siSub()+'</p>')
   +'<div class="wrap"><div class="acts" style="margin:18px 0 6px">'+(nx?'<a class="btn" href="#sira-'+nx.n+'">'+(n?'Continuer : épisode '+nx.n:'Commencer le récit')+'</a>':'<a class="btn2" href="#sira-1">Relire depuis le début</a>')+'</div>'
   +eras.map(([e,y])=>'<h2 class="sec">'+esc(e)+'<small class="sirey">'+esc(y)+'</small></h2><div class="list" style="padding-top:6px">'+D.sira.filter(x=>x.era===e).map(x=>{const on=isOn(S.si,x.n);return nrow('sira-'+x.n,x.n,x.t,fmt(x.when+'\u00a0·\u00a0'+x.sub),on,'lu')}).join('')+'</div>').join('')
   +(SCL('histoire').length?'<div class="list" style="padding-top:18px">'+row('sciences-histoire',MI.sira,'Et après ? L\'histoire de l\'islam','Des premiers califes aux grandes civilisations')+'</div>':'')+'<p class="src">'+fmt('Récit rédigé par l\'application d\'après les sources classiques de la sîra et les recueils de hadiths, à relire avec un imam. Les dates de l\'ère commune sont approximatives.')+'</p></div>';
}
function vSiraEp(r){
  const e=D.sira[r.n-1],on=isOn(S.si,e.n),pv=D.sira[r.n-2],nx=D.sira[r.n];
  return head(null,e.t,'Épisode '+e.n+' sur '+NS()+'\u00a0·\u00a0'+e.when)+'<div class="wrap mod gl"><p class="chips sirc"><span>'+esc(e.era)+'</span></p>'+e.b.map(blk).join('')
   +'<section class="card keepc"><h2 class="h3">Ce qu\'il faut retenir</h2>'+dots(e.keep)+'</section>'+cpOfEp(e.n)
   +'<button class="btn wide'+(on?' ok':'')+'" data-a="si" data-n="'+e.n+'" aria-pressed="'+on+'">'+(on?I.check+'Épisode lu':'J\'ai lu cet épisode')+'</button>'
   +pnav(pv?['sira-'+pv.n,'Épisode '+pv.n,pv.t]:['sira','Sommaire','La sîra'],nx?['sira-'+nx.n,'Épisode '+nx.n,nx.t]:['sira','Sommaire','La sîra'])+(!nx&&SCL('histoire').length?'<div class="list" style="padding-top:14px">'+row('sciences-histoire-abou-bakr',MI.sira,'La suite : Abû Bakr et l\'unité retrouvée','L\'histoire de l\'islam, leçon 1')+'</div>':'')
   +'<p class="src" style="margin-top:18px">'+fmt('Récit rédigé par l\'application d\'après les sources classiques de la sîra et les recueils de hadiths, à relire avec un imam.')+'</p></div>';
}
/* ---------- les compagnons du Prophète ﷺ ---------- */
MI.comp=ic('<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9.5" r="2.4"/><path d="M3 20c.6-3.7 3-5.8 6-5.8s5.4 2.1 6 5.8"/><path d="M15.2 14.6c.6-.3 1.2-.4 1.8-.4 2.3 0 3.8 1.7 4.2 4.8"/>');
const NCP=()=>D.comp.length;
const CPSRC='Portraits rédigés par l\'application d\'après les sources classiques (sîra d\'Ibn Hichâm, Tabaqât d\'Ibn Sa\'d, al-Isâba d\'Ibn Hajar) et les recueils de hadiths, à relire avec un imam. Les dates de l\'ère commune sont approximatives.';
const cpSub=()=>pl(pcount(S.cp),'portrait lu','portraits lus')+' sur '+NCP();
const cpItem=c=>{const on=isOn(S.cp,c.id);return nrow('compagnon-'+c.id,c.n,c.name,fmt(c.sur),on,'lu')};
const cpOfEp=n=>{const l=D.comp.filter(c=>c.si.includes(n));return l.length?'<h2 class="bh">Les compagnons de cet épisode</h2><p class="cpch">'+l.map(c=>'<a href="#compagnon-'+c.id+'">'+fmt(c.sn)+'</a>').join('')+'</p>':''};
function vComp(){
  const nx=D.comp.find(c=>!isOn(S.cp,c.id)),n=pcount(S.cp),gs=D.meta.compGroups||[];
  return head('الصَّحَابَة','Les compagnons du Prophète ﷺ',NCP()+' portraits des hommes et des femmes qui ont entouré le Prophète ﷺ et nous ont transmis l\'islam.','<p class="pill">'+cpSub()+'</p>')
   +'<div class="wrap mod gl">'+(D.meta.compIntro||[]).map(blk).join('')
   +'<div class="acts" style="margin:18px 0 6px">'+(nx?'<a class="btn" href="#compagnon-'+nx.id+'">'+fmt((n?'Continuer : ':'Commencer : ')+nx.sn)+'</a>':'<a class="btn2" href="#compagnon-'+D.comp[0].id+'">Relire depuis le début</a>')+'</div></div>'
   +'<div class="wrap">'+gs.map(([g,y])=>'<h2 class="sec">'+esc(g)+'<small class="sirey">'+esc(y)+'</small></h2><div class="list" style="padding-top:6px">'+D.comp.filter(c=>c.grp===g).map(cpItem).join('')+'</div>').join('')
   +(SCL('histoire').length?'<div class="list" style="padding-top:18px">'+row('sciences-histoire',MI.sira,'Les califes, dans l\'histoire de l\'islam','Abû Bakr, \'Oumar, \'Outhmân et \'Alî, puis les grandes dynasties')+'</div>':'')+'<p class="src">'+fmt(CPSRC)+'</p></div>';
}
function vCompOne(r){
  const c=D.cpi[r.id],on=isOn(S.cp,c.id),pv=D.comp[c.n-2],nx=D.comp[c.n],eps=c.si.map(k=>D.sira[k-1]).filter(Boolean);
  return head(esc(c.ar),c.name,c.sur+'. '+c.when+'.','',c.f?'رَضِيَ اللهُ عَنْهَا':'رَضِيَ اللهُ عَنْهُ')
   +'<div class="wrap mod gl"><p class="chips sirc"><span>'+esc(c.grp)+'</span></p>'+c.b.map(blk).join('')
   +'<section class="card keepc"><h2 class="h3">Ce qu\'il faut retenir</h2>'+dots(c.keep)+'</section>'
   +(eps.length?'<h2 class="bh">Dans la sîra</h2><div class="list cpsi">'+eps.map(e=>nrow('sira-'+e.n,e.n,e.t,fmt(e.when),isOn(S.si,e.n),'lu')).join('')+'</div>':'')
   +(D.sci&&D.sci['histoire-'+c.id]?'<p class="cpch"><a href="#sciences-histoire-'+c.id+'">'+fmt('Son califat, dans l\'histoire de l\'islam')+'</a></p>':'')
   +'<button class="btn wide'+(on?' ok':'')+'" data-a="cp" data-id="'+c.id+'" aria-pressed="'+on+'">'+(on?I.check+'Portrait lu':'J\'ai lu ce portrait')+'</button>'
   +pnav(pv?['compagnon-'+pv.id,'Portrait '+pv.n,pv.sn]:['compagnons','Sommaire','Les compagnons'],nx?['compagnon-'+nx.id,'Portrait '+nx.n,nx.sn]:['compagnons','Sommaire','Les compagnons'])
   +'<p class="src" style="margin-top:18px">'+fmt(CPSRC)+'</p></div>';
}
/* ---------- les histoires des prophètes ---------- */
MI.proph=ic('<path d="M12 3l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L4.8 8.3l5-.7z"/><path d="M5 21h14"/>');
const NPP=()=>D.proph.length;
const PPSRC='Récits rédigés par l\'application à partir du Coran (traduction Hamidullah) et de hadiths authentiques, à relire avec un imam. Les détails venant des commentateurs ou des historiens sont signalés comme tels.';
const ppSub=()=>pl(pcount(S.pp),'histoire lue','histoires lues')+' sur '+NPP();
const ppName=p=>p.name+(p.tr!==p.name?' ('+p.tr+')':'');
const ppItem=p=>{const on=isOn(S.pp,p.id);return nrow('prophete-'+p.id,p.n,ppName(p),fmt(p.sur),on,'lu')};
const ppHero=(ar,salut,name,sub)=>head(esc(ar),name,sub,'',salut);
function vProph(){
  const nx=D.proph.find(p=>!isOn(S.pp,p.id)),n=pcount(S.pp),gs=D.meta.prophGroups||[];
  return head('الأَنْبِيَاء','Les histoires des prophètes','D\'Adam à Jésus, '+NPP()+' prophètes nommés dans le Coran, et Muhammad ﷺ, le sceau des prophètes.','<p class="pill">'+ppSub()+'</p>')
   +'<div class="wrap mod gl">'+(D.meta.prophIntro||[]).map(blk).join('')
   +'<div class="acts" style="margin:18px 0 6px">'+(nx?'<a class="btn" href="#prophete-'+nx.id+'">'+fmt((n?'Continuer : ':'Commencer : ')+nx.name)+'</a>':'<a class="btn2" href="#prophete-'+D.proph[0].id+'">Relire depuis le début</a>')+'<a class="btn2" href="#module-foi">Les six piliers de la foi</a></div></div>'
   +'<div class="wrap">'+gs.map(([g,y])=>'<h2 class="sec">'+esc(g)+'<small class="sirey">'+esc(y)+'</small></h2><div class="list" style="padding-top:6px">'+D.proph.filter(p=>p.grp===g).map(ppItem).join('')+'</div>').join('')
   +'<h2 class="sec">Le sceau des prophètes<small class="sirey">Le dernier messager</small></h2><div class="list" style="padding-top:6px">'+nrow('prophete-muhammad',NPP()+1,'Muhammad ﷺ',fmt('Le dernier des prophètes, envoyé à toute l\'humanité'))+'</div>'
   +(D.sci&&D.sci['croyance-invisible']?'<div class="list" style="padding-top:18px">'+row('sciences-croyance-invisible',MI.lamp,'Les anges, les livres, les messagers','Ce que les savants enseignent de la foi en l\'invisible')+'</div>':'')
   +'<p class="src">'+fmt(PPSRC)+'</p></div>';
}
function vProphOne(r){
  if(r.id==='muhammad'){const lt=D.proph[NPP()-1];
    return ppHero('مُحَمَّد','صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ','Muhammad','Le sceau des prophètes')+'<div class="wrap mod gl">'+(D.meta.prophEnd||[]).map(blk).join('')
     +pnav(['prophete-'+lt.id,'Récit '+lt.n,lt.name],['prophetes','Sommaire','Les prophètes'])+'<p class="src" style="margin-top:18px">'+fmt(PPSRC)+'</p></div>'}
  const p=D.ppi[r.id],on=isOn(S.pp,p.id),pv=D.proph[p.n-2],nx=D.proph[p.n];
  return ppHero(p.ar,'عَلَيْهِ السَّلَامُ',p.name,p.sur+(p.tr!==p.name?'. En arabe : '+p.tr+'.':''))
   +'<div class="wrap mod gl"><p class="chips sirc"><span>'+esc(p.grp)+'</span></p>'+p.b.map(blk).join('')
   +'<section class="card keepc"><h2 class="h3">Ce qu\'il faut retenir</h2>'+dots(p.keep)+'</section>'
   +'<button class="btn wide'+(on?' ok':'')+'" data-a="pp" data-id="'+p.id+'" aria-pressed="'+on+'">'+(on?I.check+'Histoire lue':'J\'ai lu cette histoire')+'</button>'
   +pnav(pv?['prophete-'+pv.id,'Récit '+pv.n,pv.name]:['prophetes','Sommaire','Les prophètes'],nx?['prophete-'+nx.id,'Récit '+nx.n,nx.name]:['prophete-muhammad','Le sceau des prophètes','Muhammad ﷺ'])
   +'<p class="src" style="margin-top:18px">'+fmt(PPSRC)+'</p></div>';
}
/* ---------- les beaux noms de Dieu ---------- */
MI.names=ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z"/>');
const NNM=()=>D.names.length;
const NMSRC='Sens et explications rédigés par l\'application d\'après les commentaires classiques, à relire avec un imam. Versets : traduction Hamidullah ; le nom est surligné dans le texte arabe.';
const nmSub=()=>pl(pcount(S.nm),'nom connu','noms connus')+' sur '+NNM();
const nmCard=x=>{const on=isOn(S.nm,x.n);return'<a class="nmc'+(on?' on':'')+'" href="#nom-'+x.n+'"><span class="ar" lang="ar" dir="rtl">'+esc(x.ar)+'</span><b>'+fmt(x.tr)+'</b><small>'+fmt(x.fr)+'</small>'+(on?'<i class="nmok">'+I.check+'</i>':'')+'</a>'};
const nmDay=()=>D.names[jourN(NNM())];
function nomCard(){if(!D.names||!D.names.length)return'';const x=nmDay();
  return'<section class="card nmday"><p class="cat">Un nom de Dieu</p><p class="ar nmbig" lang="ar" dir="rtl">'+esc(x.ar)+'</p><h2 class="h3">'+fmt(x.tr)+'<small>'+fmt(x.fr)+'</small></h2><p class="mut">'+fmt(x.x)+'</p><div class="acts"><a class="btn2" href="#nom-'+x.n+'">Découvrir ce nom</a><a class="lnk" href="#noms">Les '+NNM()+' noms</a></div></section>'}
const nmSh=x=>'<p class="shl">'+shBtn('nom-'+x.n)+'</p>';
const nmAr=x=>'<p class="ar nmv" lang="ar" dir="rtl">'+(x.arp?esc(x.arp)+' ':'')+'<mark>'+esc(x.arh)+'</mark>'+(x.arn?' '+esc(x.arn):'')+'</p>';
function vNames(){
  const nx=D.names.find(x=>!isOn(S.nm,x.n)),n=pcount(S.nm),ts=D.meta.namesThemes||[];
  return head('الأَسْمَاءُ الْحُسْنَى','Les beaux noms de Dieu',NNM()+' noms pour connaître Dieu, L\'aimer et L\'invoquer, avec leur sens et le verset ou le hadith où ils apparaissent.','<p class="pill">'+nmSub()+'</p>')
   +'<div class="wrap mod gl">'+(D.meta.namesIntro||[]).map(blk).join('')
   +'<div class="acts" style="margin:18px 0 6px"><a class="btn" href="#noms-quiz" data-a="nqr">S\'entraîner avec le quiz</a>'+(nx?'<a class="btn2" href="#nom-'+nx.n+'">'+fmt((n?'Continuer : ':'Commencer : ')+nx.tr)+'</a>':'')+'</div></div>'
   +'<div class="wrap">'+ts.map(([t,y])=>'<h2 class="sec">'+esc(t)+'<small class="sirey">'+esc(y)+'</small></h2><div class="nmg">'+D.names.filter(x=>x.th===t).map(nmCard).join('')+'</div>').join('')
   +(D.sci&&D.sci['croyance-attributs']?'<div class="list" style="padding-top:18px">'+row('sciences-croyance-attributs',MI.lamp,'Les noms et les attributs, chez les savants','Affirmer sans comparer : la règle de la croyance')+'</div>':'')
   +'<p class="src">'+fmt(NMSRC)+'</p></div>';
}
function vName(r){
  const x=D.names[r.n-1],on=isOn(S.nm,x.n),pv=D.names[x.n-2],nx=D.names[x.n];
  return head(esc(x.ar),x.tr,x.fr+'\u00a0·\u00a0nom '+x.n+' sur '+NNM(),'','سُبْحَانَهُ وَتَعَالَى')
   +'<div class="wrap mod gl"><p class="chips sirc"><span>'+esc(x.th)+'</span></p><p>'+fmt(x.x)+'</p>'+(x.arq2?blk(x.arq2):'')
   +(x.v?'<section class="card nmq"><p class="cat">Dans le Coran</p>'+nmAr(x)+'<p class="tr">'+fmt(cite([x.qx],'«\u00a0','\u00a0»')[0])+'</p><p class="src">'+fmt(x.qr)+'</p><div class="acts"><a class="btn2" href="#lecture-'+x.v.replace(':','-')+'">Lire dans la sourate</a></div></section>'
       :'<section class="card nmq"><p class="cat">Dans la sounna</p>'+nmAr(x)+(x.ph?'<p class="nmph">'+esc(x.ph)+'</p>':'')+'<p class="src">'+fmt(x.hr)+'</p></section>')
   +(x.live?'<section class="card keepc"><h2 class="h3">Pour le vivre</h2>'+dots([x.live])+'</section>':'')
   +(x.go?blk(x.go):'')+nmSh(x)
   +'<button class="btn wide'+(on?' ok':'')+'" data-a="nm" data-n="'+x.n+'" aria-pressed="'+on+'">'+(on?I.check+'Je connais ce nom':'Je connais ce nom')+'</button>'
   +pnav(pv?['nom-'+pv.n,'Nom '+pv.n,pv.tr]:['noms','Sommaire','Les 99 noms'],nx?['nom-'+nx.n,'Nom '+nx.n,nx.tr]:['noms','Sommaire','Les 99 noms'])
   +'<p class="src" style="margin-top:18px">'+fmt(NMSRC)+'</p></div>';
}
/* quiz : 10 noms, retrouver le sens parmi 4 propositions */
let NQZ=null;
function nqNew(){const pool=D.names.slice(),unk=pool.filter(x=>!isOn(S.nm,x.n)),src=(unk.length>=10?unk:pool).slice();
  for(let i=src.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[src[i],src[j]]=[src[j],src[i]]}
  const qs=src.slice(0,10).map(x=>{const others=pool.filter(o=>o.n!==x.n&&o.fr!==x.fr);for(let i=others.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[others[i],others[j]]=[others[j],others[i]]}
    const o=[x,...others.slice(0,3)];for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return{n:x.n,o:o.map(y=>y.n)}});
  NQZ={qs,i:0,ok:0,pk:null}}
function vNamesQuiz(){
  if(!NQZ)nqNew();
  const Z=NQZ,done=Z.i>=Z.qs.length;
  if(done)return head(null,'Quiz des beaux noms',Z.ok+' bonne'+(Z.ok>1?'s':'')+' réponse'+(Z.ok>1?'s':'')+' sur '+Z.qs.length)+'<div class="wrap mod gl"><section class="card"><p class="cat">Résultat</p><h2 class="h3">'+fmt(Z.ok>=8?'Excellent, mâ châ\' Allâh !':Z.ok>=5?'Bien joué, continue !':'Chaque nom appris est un pas de plus.')+'</h2><p class="mut">'+fmt('Relis les noms qui t\'ont posé problème, puis recommence : les noms que tu as marqués comme connus sont proposés en dernier.')+'</p><div class="acts"><button class="btn" data-a="nqr">Recommencer</button><a class="btn2" href="#noms">Les '+NNM()+' noms</a></div></section></div>';
  const q=Z.qs[Z.i],x=D.names[q.n-1],pk=Z.pk;
  return head(null,'Quiz des beaux noms','Question '+(Z.i+1)+' sur '+Z.qs.length+'\u00a0·\u00a0'+pl(Z.ok,'bonne réponse','bonnes réponses'))
   +'<div class="wrap mod gl"><section class="card gq"><p class="cat">Que signifie ce nom\u00a0?</p><p class="ar nmbig" lang="ar" dir="rtl">'+esc(x.ar)+'</p><p class="gqq">'+fmt(x.tr)+'</p><div class="opts">'
   +q.o.map(k=>{const y=D.names[k-1];return'<button class="opt'+(pk!=null?(k===q.n?' good':k===pk?' bad':''):'')+'" data-a="nq" data-k="'+k+'"'+(pk!=null?' disabled':'')+'><span>'+fmt(y.fr)+'</span></button>'}).join('')+'</div>'
   +(pk!=null?'<div class="qexp"><b>'+(pk===q.n?'Bonne réponse !':'Pas tout à fait.')+'</b> '+fmt(x.tr+' : '+x.fr+'. ')+'<a class="lnk" href="#nom-'+x.n+'">Voir ce nom</a></div><div class="acts"><button class="btn" data-a="nqn">'+(Z.i+1<Z.qs.length?'Question suivante':'Voir le résultat')+'</button></div>':'')
   +'</section></div>';
}
const rmTop=()=>{const r=ramadan();return r&&r.now?ramadanCard():''},rmEnd=()=>{const r=ramadan();return r&&r.now?'':ramadanCard()};
/* ---------- le parcours du Ramadan ---------- */
const RMI=[['j','J\'ai jeûné'],['p','Les cinq prières'],['t','La prière de la nuit'],['q',''],['d','Mes invocations'],['b','Une bonne action']];
const RMSRC='Leçons rédigées par l\'application ; versets : traduction Hamidullah ; hadiths vérifiés. Pour une question personnelle, demande l\'avis d\'un imam.';
const rmToday=()=>{const r=ramadan();return r&&r.now?Math.min(r.day,30):0};
const rmRead=()=>{let c=0;for(let i=1;i<=30;i++)if(isOn(S.rm,i))c++;return c};
const rmCnt=n=>RMI.filter(([k])=>isOn(S.rmc,n+'-'+k)).length;
const rmTot=k=>{let c=0;for(let i=1;i<=30;i++)if(isOn(S.rmc,i+'-'+k))c++;return c};
const rmRow=()=>{const td=rmToday(),r=ramadan();return row(td?'ramadan-'+td:'ramadan',MI.moon,'Le parcours du Ramadan',td?'Aujourd\'hui : jour '+td+'\u00a0·\u00a0'+D.rmd[td].t:(r&&r.days?'Dans '+pl(r.days,'jour')+'\u00a0·\u00a0':'')+'30 jours de leçons et de défis')};
const rmItem=(d,td)=>{const on=isOn(S.rm,d.n),c=rmCnt(d.n);return nrow('ramadan-'+d.n,d.n,d.t,fmt([d.n===td?'Aujourd\'hui':'',c?'Bilan : '+c+' sur 6':''].filter(Boolean).join(' · ')),on,'lu',{c:d.n===td?' today':''})};
function vRamadan(){
  const td=rmToday(),r=ramadan(),ps=D.meta.rmParts||[],nx=D.rmd.slice(1,31).find(d=>!isOn(S.rm,d.n));
  const st=td?'<section class="card ram"><div class="rnum"><b>'+td+'</b><span>Ramadan</span></div><div><h2 class="h3">Aujourd\'hui : jour\u00a0'+td+'</h2><p>'+fmt(D.rmd[td].t)+'</p><div class="acts"><a class="btn" href="#ramadan-'+td+'">Ouvrir le jour '+td+'</a></div></div></section>'
    :r&&r.days?'<section class="card ram"><div class="rnum"><b>'+r.days+'</b><span>'+(r.days>1?'jours':'jour')+'</span></div><div><h2 class="h3">Avant Ramadan '+r.y+'</h2><p>'+fmt('Début estimé le '+fr(r.date,{weekday:'long',day:'numeric',month:'long',year:'numeric'})+', selon le calendrier Umm al-Qura.')+'</p><div class="acts"><a class="btn" href="#ramadan-0">Se préparer</a></div></div></section>'
    :'<section class="card"><div class="acts"><a class="btn" href="#ramadan-0">Se préparer au Ramadan</a></div></section>';
  const fj=rmTot('j'),fq=rmTot('q'),ft=rmTot('t');
  return head('رَمَضَان','Le parcours du Ramadan','30 jours pour vivre pleinement le mois du jeûne et du Coran.','<p class="pill">'+pl(rmRead(),'jour lu','jours lus')+' sur 30</p>')
   +'<div class="wrap mod gl">'+st+(D.meta.rmIntro||[]).map(blk).join('')
   +((fj||fq||ft)?'<p class="rmstat"><span><b>'+fj+'</b> '+(fj>1?'jeûnes':'jeûne')+'</span><span><b>'+ft+'</b> '+(ft>1?'nuits de prière':'nuit de prière')+'</span><span><b>'+fq+'</b> juz\' lus</span></p>':'')
   +(!td&&nx&&rmRead()?'<div class="acts"><a class="btn2" href="#ramadan-'+nx.n+'">'+fmt('Continuer : jour '+nx.n)+'</a></div>':'')+'</div>'
   +'<div class="wrap"><div class="list" style="padding-top:6px">'+row('ramadan-0',MI.moon,'Se préparer au Ramadan','Avant le mois'+(isOn(S.rm,0)?'\u00a0·\u00a0lu':''))+'</div>'
   +ps.map(([p,y])=>'<h2 class="sec">'+esc(p)+'<small class="sirey">'+esc(y)+'</small></h2><div class="list" style="padding-top:6px">'+D.rmd.filter(d=>d.part===p).map(d=>rmItem(d,td)).join('')+'</div>').join('')
   +'<h2 class="sec">Et après<small class="sirey">Le mois de chawwâl</small></h2><div class="list" style="padding-top:6px">'+row('ramadan-31',MI.moon,'Après le Ramadan','Les six jours de chawwâl'+(isOn(S.rm,31)?'\u00a0·\u00a0lu':''))+'</div>'
   +'<p class="src">'+fmt(RMSRC)+'</p></div>';
}
function vRamadanDay(r){
  const n=r.n,d=D.rmd[n],on=isOn(S.rm,n),td=rmToday(),day=n>=1&&n<=30,c=day?rmCnt(n):0;
  const R1=k=>['ramadan-'+k,k===0?'Avant le mois':k===31?'Après le mois':'Jour '+k,D.rmd[k].t];
  return head(null,d.t,day?'Jour '+n+' sur 30\u00a0·\u00a0'+d.part+(n===td?'\u00a0·\u00a0aujourd\'hui':''):d.sub)
   +'<div class="wrap mod gl"><p class="chips sirc"><span>'+esc(day?d.part:d.sub)+'</span></p>'+d.b.map(blk).join('')
   +'<section class="card rmdefi"><p class="cat">Le défi du jour</p><p>'+fmt(d.defi)+'</p></section>'
   +(day?'<section class="card rmck"><p class="cat">Ma journée</p><div class="rmcl">'+RMI.map(([k,l])=>{const o=isOn(S.rmc,n+'-'+k);return'<button class="rmci'+(o?' on':'')+'" data-a="rmc" data-k="'+n+'-'+k+'" aria-pressed="'+o+'"><span class="rmbx">'+(o?I.check:'')+'</span><span>'+fmt(k==='q'?'Le juz\' '+n+' du Coran':l)+'</span></button>'}).join('')+'</div><p class="mut rmcn">'+c+' sur 6'+(c===6?'\u00a0·\u00a0belle journée, mâ châ\' Allâh !':'')+'</p><div class="acts"><a class="btn2" href="#plan">Le plan de lecture</a></div></section>':'')
   +'<button class="btn wide'+(on?' ok':'')+'" data-a="rm" data-n="'+n+'" aria-pressed="'+on+'">'+(on?I.check+'Leçon lue':'J\'ai lu la leçon')+'</button>'
   +pnav(n>0?R1(n-1):['ramadan','Sommaire','Le Ramadan'],n<31?R1(n+1):['ramadan','Sommaire','Le Ramadan'])
   +'<p class="src" style="margin-top:18px">'+fmt(RMSRC)+'</p></div>';
}
/* ---------- le ciel de l'heure ----------
   Six ciels, d'après les horaires de prière de la ville choisie (sans ville : l'heure de l'appareil).
   SK = {p : le ciel affiché, jour : le soleil est-il levé, f : la place de l'astre sur son arc (0 à l'est, 1 à l'ouest),
         md : le jour du mois lunaire, mk : les prières placées sur l'arc}. */
let SK=null;
const DARK=['nuit','aube','soir'];
const f1=n=>(Math.round(n*10)/10).toString();
/* les bornes du ciel, en minutes de l'horloge de l'appareil : index.html s'en sert avant même que l'application soit chargée */
let BRN='';
function bornes(l){
  const j=JSON.stringify(l.map(([ms,p])=>{const d=new Date(ms);return[d.getHours()*60+d.getMinutes(),p]}).sort((a,b)=>a[0]-b[0]));
  if(j!==BRN){BRN=j;try{localStorage.setItem('iqra.ciel',j)}catch(e){}}
}
function skyNow(){
  const now=Date.now(),d=new Date();let p,f,jour,mk=[],t=null,h=null;
  try{t=ptDay(0)}catch(e){}
  try{h=hijri(d)}catch(e){}
  if(t&&t.fajr&&t.isha&&!isNaN(t.fajr)&&!isNaN(t.isha)){
    const T=k=>t[k].getTime(),J=864e5,lever=T('sunrise'),coucher=T('maghrib');
    p=now<T('fajr')?'nuit':now<lever?'aube':now<T('dhuhr')-45*6e4?'matin':now<T('asr')?'midi':now<coucher-35*6e4?'asr':now<T('isha')?'soir':'nuit';
    jour=now>=lever&&now<coucher;
    bornes([[T('fajr'),'aube'],[lever,'matin'],[T('dhuhr')-45*6e4,'midi'],[T('asr'),'asr'],[coucher-35*6e4,'soir'],[T('isha'),'nuit']]);
    // la nuit va du coucher au lever suivant ; à un jour près, les horaires sont les mêmes
    const a=jour?lever:now<lever?coucher-J:coucher,b=jour?coucher:now<lever?lever:lever+J,at=ms=>(ms-a)/(b-a);
    f=at(now);
    const nx=nextPrayer(),L=S.set.loc,ks=jour?['dhuhr','asr','maghrib']:['isha','fajr'];
    mk=ks.filter(k=>k!=='maghrib'||nx&&nx.k==='maghrib').map(k=>{let ms=T(k);if(!jour){if(ms<a)ms+=J;if(ms>b)ms-=J}return{k,m:Math.max(.035,Math.min(.965,at(ms))),nx:!!(nx&&nx.k===k),h:hm(new Date(ms),L.tz)}});
  }else{
    const x=d.getHours()+d.getMinutes()/60;
    p=x<5.5?'nuit':x<7.5?'aube':x<11.5?'matin':x<15?'midi':x<17.2?'asr':x<19.3?'soir':'nuit';
    jour=x>=7.5&&x<18.8;f=jour?(x-7.5)/11.3:((x-18.8+24)%24)/12.7;
  }
  // réglage « Couleurs » : suivre le ciel, ou rester en clair ou en sombre
  const c=S.set.ciel;if(c==='jour'&&DARK.includes(p))p=p==='soir'?'asr':'matin';if(c==='nuit'&&!DARK.includes(p))p='nuit';
  return{p,jour,f:Math.max(.02,Math.min(.98,f)),md:h&&h.d?h.d:14,mk};
}
/* ---------- le grand mot arabe ----------
   Selon ses lettres et ses voyelles, un mot monte et descend plus ou moins. On mesure donc son encre, en cadratins (1 = le corps du texte), pour lui donner
   la plus grande taille possible et le poser juste au-dessus de l'horizon, sans couper une lettre ni toucher le texte qui précède.
   posemot(mot, interligne) rend les variables lues par styles.css : --wl la largeur (sur une échelle de 2,3 par cadratin), --mh et --mb le vide laissé
   au-dessus et au-dessous de l'encre dans sa ligne, --dr ce qui dépasse à droite. */
const ENC={};let ENX=null;
const police=()=>{try{return document.fonts.check('20px "Rakkas Horizon"','اقرأ')}catch(e){return true}};
function encre(w){
  if(ENC[w])return ENC[w];
  const n=Array.from(w.replace(/[\u064B-\u0652\u0670]/g,'')).reduce((a,c)=>a+(c===' '?.5:1),0);
  let e={l:Math.max(3,n)/2.3,h:.95,b:.3,A:.92,D:.6,d:0};   // à défaut de mesure : l'ordre de grandeur, d'après le nombre de lettres
  if(police())try{
    ENX=ENX||document.createElement('canvas').getContext('2d');ENX.font='200px "Rakkas Horizon"';ENX.direction='rtl';ENX.textAlign='right';
    const m=ENX.measureText(w),q=x=>Math.round(x*5)/1000;
    e=ENC[w]={l:q(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),h:q(m.actualBoundingBoxAscent),b:q(m.actualBoundingBoxDescent),A:q(m.fontBoundingBoxAscent),D:q(m.fontBoundingBoxDescent),d:q(m.actualBoundingBoxRight)};
  }catch(err){}
  return e;
}
function posemot(w,li){const e=encre(String(w)),base=(li-e.A-e.D)/2+e.A;return'--wl:'+(e.l*2.3).toFixed(2)+';--mh:'+(base-e.h).toFixed(3)+';--mb:'+(li-base-e.b).toFixed(3)+';--dr:'+e.d.toFixed(3)}
/* une étoile à huit branches (khatam) */
function star8(cx,cy,R){const r=R*.7654,o=[];for(let i=0;i<16;i++){const a=-Math.PI/2+i*Math.PI/8,q=i%2?r:R;o.push(f1(cx+q*Math.cos(a))+','+f1(cy+q*Math.sin(a)))}return'M'+o.join('L')+'Z'}
/* la lune, avec sa phase du jour dans le mois lunaire */
function moonPath(cx,cy,r,day){
  const age=(day+.6)%29.53,th=2*Math.PI*age/29.53,k=(1-Math.cos(th))/2,wax=age<14.77,rx=f1(r*Math.abs(Math.cos(th))),T=cx+','+(cy-r),B=cx+','+(cy+r);
  return wax?'M'+T+'A'+r+','+r+' 0 0 1 '+B+'A'+rx+','+r+' 0 0 '+(k<.5?0:1)+' '+T+'Z':'M'+T+'A'+r+','+r+' 0 0 0 '+B+'A'+rx+','+r+' 0 0 '+(k<.5?1:0)+' '+T+'Z';
}
const moonSVG=day=>'<svg class="lune" viewBox="0 0 48 48"><circle cx="24" cy="24" r="23"/><path d="'+moonPath(24,24,23,day)+'"/></svg>';
const PSH={fajr:'Fajr',sunrise:'Lever',dhuhr:'Dhohr',asr:'\'Asr',maghrib:'Maghrib',isha:'\'Ichâ\''};
/* le héros de l'accueil : l'arc du jour (ou de la nuit), l'astre à sa vraie place, la prochaine prière sur l'arc, un mot sur l'horizon.
   o : k = étiquette, t = titre, s = phrase, link = bouton, prog = les trente points, w = le mot (« اقرأ » sinon), full = mot entier au-dessus de l'horizon */
function skyHero(o){
  const K=SK||skyNow(),dt=new Date(),hd=hijriStr(dt);let st='';
  if(DARK.includes(K.p)){let s=11;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
    /* loin des textes : une étoile à côté d'une lettre se lirait comme un point */
    for(let i=0;i<18;i++){const h=i<13,x=h?74+rnd()*24:91+rnd()*8;st+='<i class="st'+(i%4===0?' tw':'')+'" style="left:'+f1(x)+'%;top:'+f1(h?2+rnd()*42:46+rnd()*18)+'%;--z:'+f1(1.2+rnd()*1.8)+'px;--d:'+f1(i%7*.6)+'s"></i>'}}
  const mk=K.mk.map(x=>'<i class="mk'+(x.nx?' nx':'')+'" style="--m:'+x.m.toFixed(3)+'"></i>'+(x.nx?'<span class="mkl" style="--m:'+x.m.toFixed(3)+';--r:'+(x.m>.58&&x.m<.86?1.2:.84-.09*Math.abs(Math.cos(Math.PI*x.m))).toFixed(3)+'">'+PSH[x.k]+'<b>'+x.h+'</b></span>':'')).join('');
  return'<section class="hero sky'+(K.jour?'':' nuitee')+'" style="--f:'+K.f.toFixed(3)+'"><div class="cels" aria-hidden="true">'+st+(K.jour?'':moonSVG(K.md))+mk+'</div>'
   +'<div class="skm'+(o.full?' full" style="'+posemot(o.w,1):'')+'" aria-hidden="true" lang="ar">'+esc(o.w||'اقرأ')+'</div>'
   +'<div class="wrap skyt"><p class="hdate"><span>'+esc(cap(fr(dt,{weekday:'long',day:'numeric',month:'long'})))+'</span>'+(hd?'<span>'+esc(hd)+'</span>':'')+'</p>'
   +(o.k?'<p class="hk">'+o.k+'</p>':'')+'<h1>'+o.t+'</h1>'+(o.s?'<p class="hs">'+o.s+'</p>':'')+(o.link||'')+(o.prog||'')+'</div></section>';
}
/* les horaires : la course du soleil, du lever au coucher */
function dayArc(t,nx){
  const now=Date.now(),T=k=>t[k].getTime(),x0=34,x1=306,yH=112,top=30;
  const X=ms=>x0+(x1-x0)*(ms-T('sunrise'))/(T('maghrib')-T('sunrise')),Y=x=>yH-(yH-top)*Math.sin(Math.PI*Math.max(0,Math.min(1,(x-x0)/(x1-x0))));
  const jour=now>=T('sunrise')&&now<=T('maghrib'),cx=X(now);
  let d='M'+x0+','+yH;for(let i=1;i<=24;i++){const x=x0+(x1-x0)*i/24;d+='L'+f1(x)+','+f1(Y(x))}
  const pt=k=>{const x=X(T(k)),y=Y(x),on=nx&&nx.k===k&&!nx.tomorrow,bas=k==='sunrise'||k==='maghrib';
    return'<circle class="dp'+(on?' nx':'')+'" cx="'+f1(x)+'" cy="'+f1(y)+'" r="'+(on?6.5:5)+'"/><text class="'+(on?'nx':'')+'" x="'+f1(x)+'" y="'+f1(bas?yH+22:y-15)+'">'+PSH[k]+'</text>'};
  return'<svg class="darc" viewBox="0 0 340 140" role="img" aria-label="La course du soleil aujourd\'hui"><path class="dh" d="M8,'+yH+'H332"/><path class="da" d="'+d+'"/>'
   +(jour?'<circle class="ds" cx="'+f1(cx)+'" cy="'+f1(Y(cx))+'" r="16"/><circle class="dsn" cx="'+f1(cx)+'" cy="'+f1(Y(cx))+'" r="9"/>':'')
   +['sunrise','dhuhr','asr','maghrib'].map(pt).join('')+'</svg>';
}
/* le profil : les trente jours en couronne */
function rosette30(n){let o='';for(let i=0;i<30;i++)o+='<path class="'+(i<n?'on':'')+'" d="M54,6C59,13 59,21 54,27C49,21 49,13 54,6Z" transform="rotate('+(i*12)+' 54 54)"/>';
  return'<svg class="ring" viewBox="0 0 108 108" role="img" aria-label="'+pl(n,'jour validé','jours validés')+' sur 30">'+o+'<circle cx="54" cy="54" r="24"/><text x="54" y="60.5" text-anchor="middle">'+n+'/30</text></svg>'}

/* les gestes : un éclat de petits soleils quand on valide */
let LCK={x:0,y:0,t:0};
document.addEventListener('pointerdown',e=>{LCK={x:e.clientX,y:e.clientY,t:Date.now()}},true);
const calme=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
function burst(){
  if(calme()||Date.now()-LCK.t>1500)return;
  const b=document.createElement('div');b.className='burst';b.setAttribute('aria-hidden','true');b.style.left=LCK.x+'px';b.style.top=LCK.y+'px';
  b.innerHTML=Array.from({length:12},(_,i)=>'<i style="--a:'+(i*30)+'deg;--d:'+(34+(i%3)*16)+'px"></i>').join('');
  document.body.appendChild(b);setTimeout(()=>b.remove(),950);
}
/* ---------- les parcours et les tuiles ----------
   Tout ce qui se lit dans l'ordre et se coche est décrit une seule fois ici : les tuiles d'Apprendre et « Reprendre » sur l'accueil s'en servent.
   w : le mot arabe de la page ; t : le titre ; s : une phrase ; u : l'unité comptée ;
   e() : l'état {n : fait, N : en tout, last : dernière coche, nx : [ancre, étape, titre] de la suite}. */
const rg=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const etat=(o,ks,item)=>{let n=0,last=0,nx=null;for(const k of ks){const v=o&&o[k],x=typeof v==='string'?pd(v).getTime():+v||0;if(x>0){n++;if(x>last)last=x}else if(!nx)nx=item(k)}return{n,N:ks.length,last,nx}};
const dern=o=>Object.values(o||{}).reduce((m,v)=>Math.max(m,Math.abs(+v||0)),0);
const PARC={
 parcours:{w:'الطَّرِيق',t:'Le parcours de 30 jours',s:'Une connaissance, une lettre, un défi',u:['jour validé','jours validés'],e:()=>etat(S.done,rg(1,30),d=>['jour-'+d,'Jour '+d,D.days[d-1].t])},
 lire:{w:'أ ب ت',t:'L\'alphabet et la lecture',s:'28 lettres, les voyelles, des exercices',u:['lettre découverte','lettres découvertes'],e:()=>etat(S.seen,rg(1,28),i=>['lettre-'+i,'Lettre '+i,D.letters[i-1].name])},
 sira:{w:'السِّيرَة',t:'La sîra du Prophète ﷺ',s:'Sa vie en 24 épisodes',u:['épisode lu','épisodes lus'],e:()=>etat(S.si,rg(1,NS()),n=>['sira-'+n,'Épisode '+n,D.sira[n-1].t])},
 compagnons:{w:'الصَّحَابَة',t:'Les compagnons',s:'24 portraits, d\'Abû\u00a0Bakr à Khâlid',u:['portrait lu','portraits lus'],e:()=>etat(S.cp,D.comp.map(c=>c.id),k=>['compagnon-'+k,'Portrait '+D.cpi[k].n,D.cpi[k].name])},
 prophetes:{w:'الأَنْبِيَاء',t:'Les prophètes',s:'24 récits, d\'Adam à Jésus',u:['histoire lue','histoires lues'],e:()=>etat(S.pp,D.proph.map(c=>c.id),k=>['prophete-'+k,'Récit '+D.ppi[k].n,D.ppi[k].name])},
 noms:{w:'الأَسْمَاءُ الْحُسْنَى',t:'Les beaux noms de Dieu',s:'99 noms, leur sens et un quiz',u:['nom connu','noms connus'],e:()=>etat(S.nm,rg(1,NNM()),n=>['nom-'+n,'Nom '+n,D.names[n-1].tr])},
 comportement:{w:'الأَخْلَاق',t:'Le bon comportement',s:'25 fiches : la parole, la famille, l\'argent…',u:['fiche lue','fiches lues'],e:()=>etat(S.ak,D.akh.map(c=>c.id),k=>['comportement-'+k,'Fiche '+D.aki[k].n,D.aki[k].t])},
 tafsir:{w:'تَفْسِير',t:'Le tafsir des sourates',s:'16 sourates, verset par verset',u:['tafsir lu','tafsirs lus'],e:()=>etat(S.tf,tfList().map(s=>s.id),k=>['tafsir-'+k,'Tafsir',D.sur[k].name])},
 arabe:{w:'نَحْو',t:'L\'arabe du Coran',s:'24 leçons : le mot, la phrase, le verbe',u:['leçon terminée','leçons terminées'],e:()=>etat(S.gr,rg(1,NG()),n=>['arabe-'+n,'Leçon '+n,D.gram[n-1].t])},
 hadiths:{w:'الأَرْبَعُون',t:'Les 40 hadiths de Nawawî',s:'Les paroles qui résument l\'islam',u:['hadith lu','hadiths lus'],e:()=>etat(S.hd,rg(1,42),n=>['hadith-'+n,'Hadith '+n,D.hadiths[n-1].t])},
 ramadan:{w:'رَمَضَان',t:'Le parcours du Ramadan',s:'30 jours de leçons et de défis',u:['jour lu','jours lus'],e:()=>etat(S.rm,rg(1,30),n=>['ramadan-'+n,'Jour '+n,D.rmd[n].t])},
 nouveau:{w:'أَهْلًا',t:'Nouveau musulman',s:'Tes premiers\u00a0pas, en 16 étapes',u:['action faite','actions faites'],e:()=>{const x=nuNext();return{n:nuDone(),N:nuTot(),last:dern(S.nu),nx:x&&['nouveau-'+x.id,'Étape '+x.n,x.t]}}},
 hajj:{w:'لَبَّيْكَ',t:'Préparer son hajj',s:'17 étapes, des démarches au retour',u:['action faite','actions faites'],e:()=>{const x=hjNext();return{n:hjDone(),N:hjTot(),last:dern(S.hj),nx:x&&['hajj-'+x.id,'Étape '+x.n,x.t]}}},
 erudit:{w:'طَلَبُ العِلْم',t:'L\'espace érudit',get s(){return scTot()+' leçons en '+['zéro','un','deux','trois','quatre','cinq','six','sept','huit'][SCK().length]+' volumes'},u:['leçon terminée','leçons terminées'],e:()=>{const r=scResume();return{n:scAll(),N:scTot(),last:dern(S.sc),nx:r&&['sciences-'+r.c+'-'+r.l.id,D.meta.sc[r.c].spine+', leçon '+r.l.n,r.l.t]}}},
 vocabulaire:{w:'مُفْرَدَات',t:'Le vocabulaire du Coran',s:'150 mots qui reviennent sans cesse',u:['mot maîtrisé','mots maîtrisés'],e:()=>({n:vknown(),N:D.vocab.length,last:Object.values(S.voc||{}).reduce((m,e)=>Math.max(m,(e&&e.t)||0),0),nx:vdue().length+vRoom()?['vocabulaire','Vocabulaire',pl(vdue().length+vRoom(),'mot')+' à réviser']:null})},
 fiqh:{w:'الفِقْه',t:'Le fiqh de ton école',s:'23 questions où les quatre écoles diffèrent'},
 revisions:{w:'مُرَاجَعَة',t:'Révisions des sourates',s:'Pour ne pas oublier ce que tu as appris'},
};
/* les modules : le mot arabe vient du contenu (m.ar), la phrase est raccourcie pour la tuile */
const MODS={fondements:'Islam, îmân, ihsân',foi:'Les six piliers de la foi',prophete:'Sa vie, son caractère','coran-guide':'Ce qu\'il est, comment le lire','idees-recues':'Les idées reçues, et ce que disent les textes',purification:'Les ablutions, grandes et petites',jeune:'Qui jeûne, et comment',zakat:'Qui la paie, combien, à qui',hajj:'Étape par étape',licite:'Cinq catégories d\'actes',droits:'Envers Dieu, soi-même, les autres',expressions:'Bismillâh, In châ\' Allâh…',calendrier:'L\'Hégire, les deux Aïd',tajwid:'Les règles de récitation'};
/* les rubriques d'Apprendre : la journée s'écoule de l'aube à la nuit */
const RUB=[
 ['Découvrir l\'islam','aube',['m:islam-clair','parcours','m:fondements','m:foi','noms','m:prophete','sira','compagnons','prophetes','m:coran-guide','nouveau','m:idees-recues']],
 ['Lire l\'arabe','matin',['lire','arabe','vocabulaire']],
 ['Pratiquer','midi',['m:priere','m:purification','m:jeune','ramadan','m:zakat','m:hajj','hajj','fiqh']],
 ['Vivre sa foi','asr',['comportement','m:licite','m:droits','m:expressions','m:calendrier']],
 ['Approfondir','soir',['erudit','tafsir','hadiths','m:tajwid','revisions']],
 ['Se tester','nuit',['q:bases','q:licite','q:comportement','q:noms']],
];
const CIEL=id=>(RUB.find(r=>r[2].includes(id))||RUB[0])[1];
const faits=(u,n,N)=>pl(n,u[0],u[1])+' sur '+N;
function tuile(id){
  const c=CIEL(id);
  if(id.startsWith('m:')){const m=D.mod[id.slice(2)];return m&&{id,h:'module-'+m.id,w:m.ar,t:m.t,s:fmt(MODS[m.id]||m.sub),c,p:isOn(S.md,m.id)?1:0}}
  if(id==='q:noms')return{id,h:'noms-quiz',w:'؟',t:'Les beaux noms',s:'Retrouver leur sens',c};
  if(id.startsWith('q:')){const k=id.slice(2),q=QUIZ[k],b=S.quiz[k];return q&&{id,h:'quiz-'+k,w:'؟',t:q.t,s:b!=null?'Meilleur score : '+b+'/'+q.n:fmt(q.sub),c,p:b!=null&&b>=q.n?1:0}}
  const P=PARC[id];if(!P)return null;
  if(!P.e)return{id,h:id,w:P.w,t:P.t,s:id==='revisions'&&mrDue().length?pl(mrDue().length,'sourate')+' à réviser aujourd\'hui':fmt(P.s),c};
  const x=P.e();return x.N?{id,h:id,w:P.w,t:P.t,s:x.n?faits(P.u,x.n,x.N):fmt(P.s),c,p:x.n/x.N}:null;
}
/* une tuile : un coin de ciel, le mot arabe posé sur l'horizon, et le soleil qui avance sur son arc avec la lecture */
function tile(x,lead){
  if(!x)return'';
  const p=x.p||0;
  return'<a class="tile'+(lead?' lead':'')+(p>=1?' fait':'')+'" data-ciel="'+x.c+'" href="#'+esc(x.h)+'"><span class="ts'+(p>0&&p<1?' va':'')+'" aria-hidden="true" style="--p:'+Math.max(.04,Math.min(.96,p)).toFixed(3)+';'+posemot(x.w,1.18)+'"><span class="tmot" lang="ar">'+esc(x.w)+'</span>'+(p>=1?'<i class="tok">'+I.check+'</i>':'')+'</span>'
   +'<span class="tx"><b>'+fmt(x.t)+'</b><small>'+x.s+(p>=1?'<span class="vh"> (terminé)</span>':'')+'</small></span></a>';
}
/* lire le Coran : là où l'on s'est arrêté, qu'on ait posé un marque-page ou non */
let LU=null;try{LU=JSON.parse(localStorage.getItem('iqra.lr')||'null')}catch(e){}
function lectAt(){const b=S.bm&&S.bm.s?S.bm:null,l=LU&&D.sm[LU.s-1]&&LU.v>=1&&LU.v<=D.sm[LU.s-1].nv?LU:null;return l&&(!b||(l.t||0)>(S.bmt||b.t||0))?l:b}
function lectTuile(){
  const b=lectAt();if(!b)return{h:'lecture-1',w:'القُرْآن',t:'Lire le Coran',s:'Depuis Al‑Fâtiha, avec la traduction',c:'midi'};
  const s=D.sm[b.s-1];return{h:'lecture-'+b.s+'-'+b.v,w:s.ar,t:s.name+', verset '+b.v,s:'Reprendre la lecture',c:'midi',p:b.v/s.nv};
}
/* ce qui est commencé, le plus récent d'abord */
function encours(max){
  const a=[];
  for(const id of Object.keys(PARC)){const P=PARC[id];if(!P.e)continue;const x=P.e();if(x.n>0&&x.n<x.N&&x.nx)a.push([x.last,{id,h:x.nx[0],w:P.w,t:x.nx[2],s:fmt((id==='erudit'||id==='vocabulaire'?'':P.t+' · ')+x.nx[1]),c:CIEL(id),p:x.n/x.N}])}
  return a.sort((p,q)=>q[0]-p[0]).slice(0,max).map(x=>x[1]);
}
const SUGG={3:['m:priere','comportement','sira','fiqh'],4:['tafsir','sira','arabe','hadiths'],5:['erudit','tafsir','hadiths','arabe'],6:['erudit','fiqh','tafsir','hadiths']};
/* « Reprendre » : la lecture du Coran, ce qui est en cours, puis des idées pour ce niveau */
function repBlock(){
  const a=encours(5),ids=new Set(a.map(x=>x.id)),plus=(SUGG[LV()]||SUGG[3]).filter(id=>!ids.has(id)).slice(0,Math.max(1,4-a.length));
  const T=[lectTuile(),...a,...plus.map(tuile).filter(Boolean)];
  return'<section class="rep" aria-labelledby="rept"><h2 class="sec" id="rept">'+(a.length||lectAt()?'Reprendre':'Pour commencer')+'</h2><div class="hsc" tabindex="-1">'+T.map(x=>tile(x)).join('')+'</div><a class="lnk" href="#apprendre">Tout ce qu\'il y a à apprendre</a></section>';
}
/* ---------- chercher dans toute l'application ----------
   L'index est construit au premier usage, sur l'appareil, à partir du contenu déjà chargé : rien n'est envoyé, et ça marche hors connexion. */
let CH={q:''},CIX=null,cht=0;
/* même longueur que l'original (une lettre accentuée = une lettre), pour surligner au bon endroit */
const plat=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’‘`]/g,'\'').replace(/[\u2011\u2010]/g,'-').replace(/\u00a0|\u202f/g,' ');
/* le texte français d'une page : on laisse l'arabe, les clés et les références de lien */
const HORS=new Set(['k','id','ar','arh','arp','arn','arname','h','icon','c','u','n','a','v','v0','lk','q','key','par','grp','th','cat','era','part']);
function texte(o,out){if(typeof o==='string'){if(o.length>1&&!/^[\u0600-\u06ff]/.test(o))out.push(o.replace(/\*\*/g,''))}else if(Array.isArray(o))o.forEach(x=>texte(x,out));else if(o&&typeof o==='object')for(const k in o){const v=o[k];if(k==='t'&&/^[a-z]{1,8}\d?$/.test(v))continue;/* le genre d'un bloc */if(!HORS.has(k)||(k==='h'||k==='q'||k==='a')&&(typeof v!=='string'||/ /.test(v)))texte(v,out)}return out}
function indexe(){
  const A=[],add=(h,t,k,o,b)=>{const p=texte(o,[]);if(p[0]===t)p.shift();const x=p.map(y=>/[.!?…:;,»”)]\s*$/.test(y)?y:y+'.').join(' ').replace(/\s+/g,' ');A.push({h,t,k,x,nt:plat(t),nk:plat(k),nx:plat(x),b:b||0})};
  D.modules.forEach(m=>{const f=m.id==='idees-recues';add('module-'+m.id,m.t,'Apprendre',f?m.sub:[m.sub,m.b],6);if(f)faqs().forEach((c,i)=>add('question-'+(i+1),c.q,'Question fréquente',c.a,5))});
  D.days.forEach(d=>add('jour-'+d.d,d.t,'Parcours de 30 jours, jour '+d.d,d));
  D.sm.forEach(s=>add('lecture-'+s.n,s.name,'Coran, sourate '+s.n,s.mean,5));
  D.surahs.forEach(s=>add('sourate-'+s.id,s.name,'Sourate à apprendre',[s.mean,s.intro,s.keep,s.verses.map(v=>v.lines?v.lines.map(l=>l.fr):v.fr)],2));
  tfList().forEach(s=>add('tafsir-'+s.id,'Tafsir : '+s.name,'Tafsir',[D.tafs[s.id].ctx,D.tafs[s.id].parts,D.tafs[s.id].keep]));
  D.hadiths.forEach(h=>add('hadith-'+h.n,h.t,'Hadith '+h.n+' de Nawawî',[h.fr,h.nar,h.keep,h.note||''],3));
  D.sira.forEach(e=>add('sira-'+e.n,e.t,'Sîra, épisode '+e.n,[e.sub,e.b,e.keep]));
  D.comp.forEach(c=>add('compagnon-'+c.id,c.name,'Compagnons',[c.sur,c.b,c.keep],3));
  D.proph.forEach(p=>add('prophete-'+p.id,ppName(p),'Prophètes',[p.sur,p.b,p.keep],4));add('prophete-muhammad','Muhammad ﷺ','Prophètes',D.meta.prophEnd||[],4);
  D.names.forEach(x=>add('nom-'+x.n,x.tr,'Nom de Dieu',[x.fr,x.x,x.live||''],3));
  D.akh.forEach(x=>add('comportement-'+x.id,x.t,'Bon comportement',[x.tr,x.sub,x.b,x.do||'',x.no||''],3));
  D.fq.forEach(x=>add('fiqh-'+x.id,x.t,'Fiqh des quatre écoles',x,3));
  D.nu.forEach(x=>add('nouveau-'+x.id,x.t,'Nouveau musulman',[x.sub,x.b,x.todo]));
  D.hj.forEach(x=>add('hajj-'+x.id,x.t,'Préparer son hajj',[x.sub,x.b,x.todo]));
  D.rmd.forEach(x=>add('ramadan-'+x.n,x.t,x.n>0&&x.n<31?'Ramadan, jour '+x.n:'Ramadan',[x.sub,x.b,x.defi||'']));
  D.gram.forEach(x=>add('arabe-'+x.n,x.t,'Arabe du Coran, leçon '+x.n,[x.sub,x.b]));
  SCK().forEach(c=>SCL(c).forEach(l=>add('sciences-'+c+'-'+l.id,l.t,SCT(c)+', leçon '+l.n,[l.sub,l.b,l.keep])));
  D.letters.forEach(l=>add('lettre-'+l.i,'La lettre '+l.name,'Alphabet',[l.x,l.word]));
  D.adhkar.forEach(c=>add('adhkar-'+c.id,c.t,'Invocations',[c.sub,c.items.map(i=>[i.t||'',i.fr||'',i.x||'',i.ph||'',i.note||''])],3));
  [['coran','Le Coran : les 114 sourates','Coran','lire ecouter arabe traduction francais hamidullah recitation',12],['invocations','Toutes les invocations','Invocations','doua dhikr adhkar matin soir hisn al-mouslim',9],['pratique','Horaires de prière','Outils','fajr sobh dhohr zohr asr maghrib icha heure adhan aujourd\'hui',8],['qibla','La qibla','Outils','direction de la kaaba la mecque boussole orientation',8],['ville','Choisir ma ville','Outils','position localisation horaires'],['methode','Méthode de calcul des horaires','Outils','angle 12 15 18 degres uoif grande mosquee de paris asr hanafite'],
   ['mosquees','Les mosquées proches','Outils','trouver une mosquee autour de moi carte itineraire salle de priere',6],['zakat-calcul','Calculer ma zakât','Outils','zakat montant nisab or argent epargne al-fitr',6],['tasbih','Tasbîh','Outils','compteur chapelet dhikr subhanallah',4],['plan','Le Coran en 30 jours','Outils','khatm juz plan de lecture'],['recherche','Rechercher un mot dans le Coran','Outils','verset traduction'],
   ['journal','Mon journal','Outils','notes privees'],['synchro','Mes appareils','Outils','sauvegarde transfert telephone ordinateur'],['progres','Profil et réglages','Outils','reglages parametres taille du texte phonetique recitateur ecole badges'],['niveau','Changer de niveau','Outils','debutant avance'],
   ['lire','L\'alphabet arabe','Lire l\'arabe','lettres voyelles fatha kasra damma lire apprendre a lire',6],['fiqh','Le fiqh de ton école','Fiqh','hanafite malikite chafeite hanbalite madhhab ecole',4],['fiqh-compare','Le fiqh comparé','Espace érudit','quatre ecoles'],['erudit','L\'espace érudit','Espace érudit','sciences savants cours etudier',4],
   ['noms','Les 99 noms de Dieu','Noms de Dieu','asma al-housna',5],['hadiths','Les 40 hadiths de Nawawî','Hadiths','',5],['sira','La sîra : la vie du Prophète ﷺ','Sîra','biographie mahomet muhammad',5],['prophetes','Les histoires des prophètes','Prophètes','',5],['compagnons','Les compagnons du Prophète ﷺ','Compagnons','sahaba califes',4],
   ['ramadan','Le parcours du Ramadan','Ramadan','jeune mois',5],['hajj','Préparer son hajj','Hajj','pelerinage la mecque oumra',5],['vocabulaire','Le vocabulaire du Coran','Arabe du Coran','mots frequents']].forEach(([h,t,k,x,b])=>A.push({h,t,k,x:'',nt:plat(t),nk:plat(k),nx:plat(x||''),b:(b||2)+2}));
  return A;
}
/* les mêmes mots, écrits autrement */
const SYN=[['coran','quran','koran','qoran'],['priere','salat','salah','namaz'],['jeune','siyam','sawm'],['ablution','ablutions','woudou','wudu','oudou'],['pelerinage','hajj','hadj'],['oumra','omra','umrah'],['aumone','zakat','zakah','sadaqa'],['invocation','invocations','doua','duaa','dua','adhkar','dhikr'],['unicite','tawhid'],['association','chirk','shirk'],['licite','halal'],['illicite','haram','interdit'],['usure','riba','interet'],
 ['muhammad','mohamed','mohammed','mahomet','mouhammad'],['oumar','omar','umar'],['outhman','othman','uthman'],['aicha','aisha','aïcha'],['moise','moussa','musa'],['jesus','issa','isa'],['abraham','ibrahim'],['joseph','youssef','yousouf','yusuf'],['noe','nouh','nuh'],['marie','maryam','meryem'],['david','daoud','dawud'],['salomon','soulayman','suleyman','sulayman'],['paradis','janna','jannah'],['enfer','jahannam'],['destin','qadar','mektoub'],['ange','anges','malaika'],['gabriel','jibril','djibril'],
 ['fatiha','fatihah','fatiha'],['koursi','kursi','koursy'],['souhour','sohour','suhur','suhoor'],['chahada','shahada'],['charia','sharia'],['voile','hijab','hidjab'],['mariage','couple','epouse','nikah'],['parents','mere','pere'],['djinn','djinns','jinn','jnoun'],['priere du vendredi','joumoua','jumua'],['kaaba','kaba'],['ramadan','ramadhan'],['mosquee','masjid'],['repentir','tawba','pardon'],
 ['jihad','djihad'],['hegire','hijra','hegira'],['inchallah','inshallah','in cha allah'],['machallah','mashallah','ma cha allah'],['hamdoulillah','alhamdoulillah','hamdulillah','al-hamdou li'],['aleykoum','alaykoum','alaikum'],
 ['tahajjud','tahajjoud','qiyam','priere de la nuit','tarawih'],['deuil','deces','funerailles','enterrement','janaza','obseques','defunt'],['regles','menstrues','menstruation','hayd'],['convertir','conversion','converti','convertie','reverti','reconversion','devenir musulman','devient-on musulman','embrasser l\'islam'],
 ['medisance','calomnie','commerage','ragots'],['dette','dettes','credit','emprunt','pret','banque'],['couple','mari','epoux'],['adhan','adhane','azan','appel a la priere'],['chapelet','tasbih','misbaha'],['savant','savants','oulema','ouelma'],['voisin','voisins','voisinage'],['mecque','makka','makkah'],['medine','madina','yathrib'],['coranique','coran'],['sunnah','sunna','sounna'],['islam','islamique']];
const VIDES=new Set('le la les l de des du d un une et en au aux a dans sur pour par que qui est ce se son sa ses mon ma mes ton ta tes je tu il elle on ne pas quel quelle quels quelles comment quoi c s n j m t qu'.split(' '));
const mots=q=>plat(q).replace(/\bin(?:ch?|sh?) ?a?'? ?allah?\b/g,'inchallah').replace(/\bma(?:ch?|sh?) ?a?'? ?allah?\b/g,'machallah').split(/[^a-z0-9œæ\-]+/).flatMap(w=>w.split('\'')).filter(w=>w.length>1);
/* un mot tel quel : les apostrophes de la transcription ne comptent pas (« aicha » trouve « 'Â'icha ») */
const exact=w=>Array.from(w).map(c=>c===' '?'[ -]':c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join("'?");
/* les écritures possibles d'un mot arabe transcrit : ou, u, o ; dj, j ; k, q ; i, y ; lettres doublées ; h muet */
function souple(w){
  let o='';for(let i=0;i<w.length;){
    const d=w.substr(i,2),c=w[i];let n=1;
    if(d==='ou'||d==='oo'){o+='(?:ou|oo|u|o)+';n=2}else if(c==='u'||c==='o')o+='(?:ou|oo|u|o)+';
    else if(d==='dj'||d==='dh'&&w[i+2]==='j'){o+='d?j+';n=2}else if(c==='j')o+='d?j+';
    else if(d==='ch'||d==='sh'){o+='(?:ch|sh)';n=2}else if(d==='ee'){o+='(?:i|ee|y)+';n=2}
    else if(c==='i'||c==='y')o+='[iy]+';else if('kqc'.includes(c))o+='[kqc]+';else if('ae'.includes(c))o+='[ae]+';else if(c==='h')o+=/[aeiouy]/.test(w[i+1]||'a')?'h?':'h';else o+=c.replace(/\W/,'\\$&')+'+';
    o+="'?";i+=n;while(w[i]&&w[i]===w[i-1])i++;
  }
  return o;
}
/* chaque mot cherché devient une expression : début de mot, au singulier comme au pluriel, et ses autres écritures */
function motif(w,large){
  const r=w.length>4?w.replace(/(s|x)$/,''):w,al=[...new Set(SYN.filter(l=>l.includes(w)||l.includes(r)).flat())].filter(x=>x!==w&&x!==r);
  return new RegExp('(^|[^a-z0-9])('+[...[r,...al].map(exact),...(large&&r.length>3&&new Set(r).size>2?[souple(r)]:[])].join('|')+')','g');
}
const utiles=q=>{const ws=mots(q),f=ws.filter(w=>!VIDES.has(w));return f.length?f:ws};
/* CHR : les expressions de la dernière recherche (pour surligner), CHP : vrai quand aucune page n'a tous les mots */
let CHR=[],CHP=false;
function cherche(q){
  const ws=utiles(q);CHR=[];CHP=false;if(!ws.length)return[];
  if(!CIX)CIX=indexe();
  const pq=plat(q).trim();
  const passe1=(re,tous)=>{
    const out=[];
    for(const e of CIX){
      let s=0,n=0;
      for(const r of re){
        r.lastIndex=0;const t=r.test(e.nt),entier=t&&/^[sx]?([^a-z0-9]|$)/.test(e.nt.slice(r.lastIndex));r.lastIndex=0;const k=r.test(e.nk);const x=e.nx.match(r);
        if(!t&&!k&&!x){if(tous)break;continue}
        n++;s+=(t?40:0)+(entier?10:0)+(k?22:0)+(x?Math.min(6,x.length)*2:0);
      }
      if(tous?n<re.length:!n)continue;
      if(!tous)s+=n*60;
      if(e.nt===pq)s+=60;else if(e.nt.startsWith(pq))s+=25;
      out.push([s+e.b,e]);
    }
    return out.sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
  };
  CHR=ws.map(w=>motif(w));let r=passe1(CHR,true);
  // rien : on accepte les autres façons d'écrire les mots arabes
  if(!r.length&&ws.some(w=>w.length>3)){const R2=ws.map(w=>motif(w,true)),l=passe1(R2,true);if(l.length){r=l;CHR=R2}}
  if(!r.length&&ws.length>1){CHR=ws.map(w=>motif(w,true));r=passe1(CHR,false).slice(0,12);CHP=r.length>0}
  return r;
}
/* « 2:255 », « sourate 18 », « juz 30 », « hadith 7 » : on y va tout droit */
function droit(q){
  const n=plat(q).trim();let m;
  if((m=/^(?:coran |sourate |s\.? ?)?(\d{1,3})(?: ?[:.,-] ?| v(?:erset)?\.? ?| )(\d{1,3})$/.exec(n))){const s=D.sm[m[1]-1],v=+m[2];if(s&&v>=1&&v<=s.nv)return['lecture-'+s.n+'-'+v,MI.book,s.name+', verset '+v,'Le Coran, '+s.n+':'+v]}
  if((m=/^(?:sourate|s\.?) ?(\d{1,3})$/.exec(n))){const s=D.sm[m[1]-1];if(s)return['lecture-'+s.n,MI.book,'Sourate '+s.n+' : '+s.name,s.mean+'\u00a0·\u00a0'+pl(s.nv,'verset')]}
  if((m=/^juz'?z? ?(\d{1,2})$/.exec(n))){const p=D.meta.juz[m[1]-1];if(p)return['lecture-'+p[0]+'-'+p[1],MI.book,'Juz\' '+m[1],'Commence à '+D.sm[p[0]-1].name+', verset '+p[1]]}
  if((m=/^hadith ?(\d{1,2})$/.exec(n))){const h=D.hadiths[m[1]-1];if(h)return['hadith-'+h.n,MI.quote||MI.book,'Hadith '+h.n+' : '+h.t,'Les 40 hadiths de Nawawî']}
  return null;
}
/* surligne les mots trouvés dans un texte (t : l'original, n : sa forme aplatie, de même longueur) */
function surligne(t,re){
  const n=plat(t),z=[];if(n.length!==t.length)return esc(nb(t));
  for(const r of re){r.lastIndex=0;let m;while((m=r.exec(n))){const a=m.index+m[1].length;z.push([a,a+m[2].length]);if(!m[0].length)r.lastIndex++}}
  z.sort((a,b)=>a[0]-b[0]);let o='',i=0;for(const[a,b]of z){if(a<i)continue;let e=b;while(e<t.length&&/[a-z0-9]/.test(n[e]))e++;o+=esc(nb(t.slice(i,a)))+'<mark>'+esc(t.slice(a,e))+'</mark>';i=e}
  return o+esc(nb(t.slice(i)));
}
function extrait(e,re){
  if(!e.x)return'';let k=-1;for(const r of re){r.lastIndex=0;const m=r.exec(e.nx);if(m&&(k<0||m.index<k))k=m.index}
  if(k<0)return esc(nb(e.x.slice(0,110).replace(/\s\S*$/,'')))+(e.x.length>110?'…':'');
  let a=Math.max(0,k-50),b=Math.min(e.x.length,k+100);if(a>0)a=e.x.indexOf(' ',a)+1;if(b<e.x.length)b=e.x.lastIndexOf(' ',b);
  return(a>0?'… ':'')+surligne(e.x.slice(a,b),re)+(b<e.x.length?'…':'');
}
const CHID=['prière','ablutions','jeûne','patience','parents','Paradis','zakât','Abraham','colère','destin','halal','Ramadan'];
function chercheHTML(){
  const q=CH.q.trim();
  if(mots(q).length<1&&!droit(q))return'<p class="mut">'+fmt('Une prière, un prophète, un mot du quotidien… Quelques idées :')+'</p><p class="cpch">'+CHID.map(x=>'<button data-a="chq" data-k="'+esc(x)+'">'+esc(x)+'</button>').join('')+'</p>';
  const vers=droit(q),r=vers?[]:cherche(q),re=CHR,max=40;
  const cor='<div class="list">'+row('recherche',MI.search,'Chercher « '+q+' » dans le Coran','Dans la traduction, verset par verset').replace('<a ','<a data-a="chc" ')+'</div>';
  if(vers)return'<div class="list">'+row(...vers)+'</div>';
  if(!r.length)return'<p class="mut">'+fmt('Rien trouvé pour « '+q+' ». Essaie un mot plus simple, ou cherche dans le texte du Coran.')+'</p>'+cor;
  return'<p class="mut" role="status">'+(CHP?'Aucune page ne réunit tous ces mots. Les plus proches\u00a0:':r.length>max?'Plus de '+max+' pages : les plus proches d\'abord':pl(r.length,'page trouvée','pages trouvées'))+'</p><div class="list chl">'
   +r.slice(0,max).map(e=>'<a class="row hit" href="#'+e.h+'"><span><small class="chk0">'+fmt(e.k)+'</small><b>'+surligne(e.t,re)+'</b>'+(e.x?'<small>'+extrait(e,re)+'</small>':'')+'</span><span class="chev">'+I.chev+'</span></a>').join('')+'</div>'+cor;
}
function vChercher(){
  return'<div class="wrap chw"><h1 class="vh">Chercher dans Iqra\'</h1><div class="chf">'+MI.search+'<input id="chi" class="inp" type="search" value="'+esc(CH.q)+'" placeholder="Chercher dans Iqra\'" aria-label="Chercher dans Iqra\'" autocomplete="off" autocapitalize="off" enterkeyhint="search"></div><div id="chr">'+chercheHTML()+'</div></div>';
}
/* ---------- les invocations du Coran ---------- */
const vnums=(vs,v0)=>vs.map((v,i)=>{const k=v.indexOf(' ');return'<span class="qvw"><span class="qvn">'+(v0+i)+'</span>'+fmt(k<0?v:v.slice(0,k))+'</span>'+(k<0?'':' '+fmt(v.slice(k+1)))}).join(' ');
function vDuasCoran(){
  const c=D.dk.coran;let g=-1;
  return head('رَبَّنَا',c.t,pl(c.items.length,'invocation')+' tirées du Coran : les prières des prophètes, celles des croyants, et celles que Dieu enseigne.')
   +'<div class="wrap stack"><div class="mod">'+c.intro.map(blk).join('')+'</div>'
   +'<nav class="cpch dgch" aria-label="Thèmes">'+c.groups.map((x,i)=>'<button data-a="dgo" data-i="'+i+'">'+esc(x)+'</button>').join('')+'</nav>'
   +'<p class="tgl">'+tg('ph','Afficher la phonétique',!!S.set.ph)+'</p>'
   +c.items.map((it,i)=>(it.g!==g?(g=it.g,'<h2 class="sec" id="dg'+g+'">'+esc(c.groups[g])+'</h2>'):'')+dkItem(it,'coran-'+i)).join('')
   +'<p class="src">'+fmt('Textes arabes : le Coran, d\'après le texte de Tanzil, avec la traduction de Muhammad Hamidullah. Phonétique rédigée pour l\'application, à relire avec un imam.')+'</p></div>';
}
/* ---------- partager ----------
   Sur le site installé : la feuille de partage du téléphone, avec un lien vers la page. Dans Claude, où elle est bloquée : le texte est copié. */
I.share=ic('<path d="M12 15V3.5M7.5 7.5L12 3l4.5 4.5"/><path d="M7 11H5.5v9.5h13V11H17"/>');
const shBtn=k=>'<button class="shb" data-a="sh" data-k="'+esc(k)+'">'+I.share+(INCL?'Copier':'Partager')+'</button>';
/* k → [le texte, l'ancre de la page] */
function shTxt(k){
  let m;const src=x=>String(x||'').replace(/\*\*/g,'');
  if((m=/^v-(\d+)-(\d+)$/.exec(k))){const q=Q2[+m[1]],s=D.sm[m[1]-1],v=+m[2];return q&&[q.a[v-1]+'\n\n« '+cite([q.s[v-1]])[0]+' »\n\nCoran, sourate '+s.name+' ('+s.n+'), verset '+v+'. Traduction : Muhammad Hamidullah.','lecture-'+s.n+'-'+v]}
  if((m=/^hadith-(\d+)$/.exec(k))){const h=D.hadiths[m[1]-1];return[h.t+'\n\n'+src(h.fr)+'\n\nHadith '+h.n+' des Quarante de Nawawî, rapporté par '+h.src+'. Sens reformulé.','hadith-'+h.n]}
  if((m=/^nom-(\d+)$/.exec(k))){const x=D.names[m[1]-1];return[x.ar+'\n'+x.tr+' : '+x.fr+'\n\n'+src(x.x),'nom-'+x.n]}
  if((m=/^dk-(.+)-(\d+)$/.exec(k))){const c=D.dk[m[1]],i=c&&c.items[+m[2]];return i&&[[i.t||'',i.ar,i.ph,dkFr(i).join(' '),src(i.src)].filter(Boolean).join('\n\n'),'adhkar-'+c.id]}
  if((m=/^q-(\d+)$/.exec(k))){const c=faqs()[m[1]-1];return[c.q+'\n\n'+src(c.a)+(c.ref?'\n\n'+src(c.ref):''),'question-'+m[1]]}
  if(k==='app')return['Iqra\', l\'islam pas à pas : le Coran, la prière, la vie du Prophète ﷺ et bien plus, en français.','aujourdhui'];
  return null;
}
function partage(k){
  const x=shTxt(k);if(!x)return;
  const url=location.origin+location.pathname+(x[1]==='aujourdhui'?'':'#'+x[1]),t=x[0]+(INCL?'':'\n\n'+url);
  if(!INCL&&navigator.share){navigator.share({text:t}).catch(()=>{});return}
  const non=()=>toast('La copie n\'est pas possible ici.');
  try{navigator.clipboard.writeText(t).then(()=>toast('Texte copié : colle-le où tu veux.'),non)}catch(e){non()}
}
/* ---------- écouter le Coran, trouver une mosquée ---------- */
const INCL=/claude/.test(location.hostname);
Object.assign(I,{
 play:ic('<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>'),
 pause:ic('<path d="M8.5 5v14M15.5 5v14" stroke-width="3.2"/>'),
 next:ic('<path d="M5.5 5.5v13l9-6.5z" fill="currentColor"/><path d="M18 5v14" stroke-width="2.6"/>'),
 rep:ic('<path d="M17 2.5l3 3-3 3"/><path d="M4 11.5v-2a4 4 0 0 1 4-4h12M7 21.5l-3-3 3-3"/><path d="M20 12.5v2a4 4 0 0 1-4 4H4"/>'),
 x:ic('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
 vol:ic('<path d="M4 9.5h3.5L12.5 5v14l-5-4.5H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.5 8.5 0 0 1 0 12"/>')
});
const RECS=[['ar.alafasy',128,'Mishary Alafasy','Voix claire et douce'],['ar.husary',128,'Mahmoud Al-Husary','Lent et très articulé, idéal pour apprendre'],['ar.abdulsamad',64,'Abdul Basit Abd as-Samad','Voix ample, rythme posé'],['ar.minshawi',128,'Mohamed Al-Minshawi','Récitation émouvante et mesurée'],['ar.mahermuaiqly',128,'Maher Al-Muaiqly','Récitation fluide']];
const recOf=()=>RECS.find(r=>r[0]===S.set.rec)||RECS[0];
let OFF=null;
const gid=(s,v)=>{if(!OFF){OFF=[0];for(const m of D.sm)OFF.push(OFF[OFF.length-1]+m.nv)}return OFF[s-1]+v};
const aurl=(s,v)=>{const r=recOf();return'https://cdn.islamic.network/quran/audio/'+r[1]+'/'+r[0]+'/'+(v?gid(s,v):1)+'.mp3'};

/* le lecteur : verset par verset, avec le verset en cours surligné */
const AP={q:[],i:0,rep:0,left:0,on:false,h:''};let AU=null,AN=null;
const apQueue=()=>[...V.querySelectorAll('[data-av]')].map(e=>e.dataset.av.split(':').map(Number));
function apStart(sv){
  if(INCL){toast('La récitation s\'écoute dans la version installée de l\'application.');return}
  const q=apQueue();if(!q.length)return;
  let i=sv?q.findIndex(([s,v])=>s===sv[0]&&v===sv[1]):0;if(i<0)i=0;
  AP.q=q;AP.i=i;AP.left=AP.rep;AP.h=location.hash;apLoad(true);
}
function apLoad(play){
  if(!AU){AU=new Audio();AU.preload='auto';
    AU.addEventListener('ended',apEnded);
    AU.addEventListener('play',()=>{AP.on=true;apUI()});AU.addEventListener('pause',()=>{AP.on=false;apUI()});
    AU.addEventListener('error',()=>{if(!AU.getAttribute('src'))return;apStop();toast('La récitation n\'a pas pu être chargée. Vérifie ta connexion.')})}
  const[s,v]=AP.q[AP.i];AU.src=aurl(s,v);
  if(play){try{const p=AU.play();if(p&&p.catch)p.catch(()=>{AP.on=false;apUI()})}catch(e){}}
  const n=AP.q[AP.i+1];if(n){if(!AN){AN=new Audio();AN.preload='auto'}AN.src=aurl(n[0],n[1])}
  apUI();apHi(true);apMeta();
}
function apEnded(){
  if(AP.rep===99||AP.left>1){if(AP.rep!==99)AP.left--;AU.currentTime=0;AU.play().catch(()=>{});return}
  if(AP.i<AP.q.length-1){AP.i++;AP.left=AP.rep;apLoad(true)}else{AP.on=false;apUI();apHi(false)}
}
function apStep(d){const i=AP.i+d;if(i<0||i>=AP.q.length)return;AP.i=i;AP.left=AP.rep;apLoad(true)}
function apStop(){AP.q=[];AP.on=false;if(AU){AU.pause();AU.removeAttribute('src');try{AU.load()}catch(e){}}apUI();apHi(false)}
function apUI(){
  const el=document.getElementById('aplayer');if(!el)return;
  if(!AP.q.length){el.hidden=true;document.body.classList.remove('apon');return}
  const[s,v]=AP.q[AP.i],sm=D.sm[s-1],r=recOf(),rl=AP.rep===99?'en boucle':AP.rep?AP.rep+' fois':'non';
  el.hidden=false;document.body.classList.add('apon');
  el.innerHTML='<button class="apb apm" data-a="app" aria-label="'+(AP.on?'Pause':'Écouter')+'">'+(AP.on?I.pause:I.play)+'</button>'
   +'<div class="apt"><b>'+fmt(sm.name+'\u00a0·\u00a0'+(v?'verset '+v:'basmala'))+'</b><small>'+(AP.q.length>1?(AP.i+1)+' sur '+AP.q.length+'\u00a0·\u00a0':'')+esc(r[2])+'</small></div>'
   +'<button class="apb apr'+(AP.rep?' on':'')+'" data-a="apr" aria-label="Répéter chaque verset : '+rl+'">'+I.rep+(AP.rep?'<i>'+(AP.rep===99?'∞':AP.rep)+'</i>':'')+'</button>'
   +'<button class="apb" data-a="apn" aria-label="Verset suivant"'+(AP.i<AP.q.length-1?'':' disabled')+'>'+I.next+'</button>'
   +'<button class="apb" data-a="apx" aria-label="Fermer le lecteur">'+I.x+'</button>';
}
function apHi(scroll){
  V.querySelectorAll('.playing').forEach(e=>e.classList.remove('playing'));
  if(!AP.q.length||location.hash!==AP.h)return;
  const[s,v]=AP.q[AP.i],el=V.querySelector('[data-av="'+s+':'+v+'"]');
  if(el){el.classList.add('playing');if(scroll)try{el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}catch(e){}}
}
function apMeta(){
  try{if(!('mediaSession' in navigator)||typeof MediaMetadata==='undefined')return;const[s,v]=AP.q[AP.i],sm=D.sm[s-1];
    navigator.mediaSession.metadata=new MediaMetadata({title:sm.name+' · '+(v?'verset '+v:'basmala'),artist:recOf()[2],album:'Iqra\'',artwork:[{src:'icon-512.png',sizes:'512x512',type:'image/png'}]});
    if(!apMeta.h){apMeta.h=1;const ms=navigator.mediaSession;ms.setActionHandler('play',()=>AU&&AU.play());ms.setActionHandler('pause',()=>AU&&AU.pause());ms.setActionHandler('nexttrack',()=>apStep(1));ms.setActionHandler('previoustrack',()=>apStep(-1))}
  }catch(e){}
}
const recSel=()=>'<select id="recsel" class="sel" aria-label="Récitateur">'+RECS.map(r=>'<option value="'+r[0]+'"'+(r===recOf()?' selected':'')+'>'+esc(r[2])+'</option>').join('')+'</select>';
document.addEventListener('change',e=>{if(e.target&&e.target.id==='recsel'){S.set.rec=e.target.value;S.st=Date.now();commit();render();toast('Récitateur : '+recOf()[2]+'.');if(AP.q.length&&AU)apLoad(!AU.paused)}});

/* les mosquées autour de la ville, ou de la position, d'après OpenStreetMap */
const MQ={k:'',st:'',items:[],t:0,here:null,r:5};
const mqCenter=()=>MQ.here||(S.set.loc?{lat:S.set.loc.lat,lng:S.set.loc.lng,name:S.set.loc.name}:null);
const hav=(a,b,c,d)=>{const r=Math.PI/180,x=Math.sin((c-a)*r/2),y=Math.sin((d-b)*r/2);return 12742*Math.asin(Math.sqrt(x*x+Math.cos(a*r)*Math.cos(c*r)*y*y))};
const brg=(a,b,c,d)=>{const r=Math.PI/180;return Math.atan2(Math.sin((d-b)*r)*Math.cos(c*r),Math.cos(a*r)*Math.sin(c*r)-Math.sin(a*r)*Math.cos(c*r)*Math.cos((d-b)*r))};
const km=d=>d<1?(Math.round(d*100)*10)+' m':(Math.round(d*10)/10).toString().replace('.',',')+' km';
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const mqDir=m=>IOS?'https://maps.apple.com/?daddr='+m.lat+','+m.lng:'https://www.google.com/maps/dir/?api=1&destination='+m.lat+','+m.lng;
function mqLoad(){
  const c=mqCenter();if(!c||INCL)return;
  const la=+(+c.lat).toFixed(3),ln=+(+c.lng).toFixed(3),k=la+','+ln+','+MQ.r;
  if(MQ.k===k)return;
  MQ.k=k;MQ.items=[];MQ.st='load';
  try{const o=(JSON.parse(localStorage.getItem('iqra.mq')||'{}')||{})[k];if(o&&Date.now()-o.t<7*864e5){MQ.items=o.items;MQ.t=o.t;MQ.st='ok';return}}catch(e){}
  const q='[out:json][timeout:25];nwr["amenity"="place_of_worship"]["religion"="muslim"](around:'+MQ.r*1000+','+la+','+ln+');out center;';
  (async()=>{
    let els=null;
    for(const u of['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter']){
      try{const res=await fetch(u,{method:'POST',body:'data='+encodeURIComponent(q),headers:{'Content-Type':'application/x-www-form-urlencoded'}});if(res.ok){els=(await res.json()).elements||[];break}}catch(e){}}
    if(MQ.k!==k)return;
    if(!els)MQ.st='err';
    else{MQ.items=els.map(e=>{const p=e.center||e,t=e.tags||{};if(p.lat==null||p.lon==null)return null;
        const ad=[[t['addr:housenumber'],t['addr:street']].filter(Boolean).join(' '),[t['addr:postcode'],t['addr:city']].filter(Boolean).join(' ')].filter(Boolean).join(', ');
        return{n:String(t.name||t['name:fr']||''),a:ad,lat:+p.lat,lng:+p.lon,d:hav(la,ln,p.lat,p.lon),b:brg(la,ln,p.lat,p.lon)}}).filter(Boolean).sort((x,y)=>x.d-y.d).slice(0,40);
      MQ.st='ok';MQ.t=Date.now();try{let o=JSON.parse(localStorage.getItem('iqra.mq')||'{}');if(!o||typeof o!=='object'||Array.isArray(o)||o.k)o={};o[k]={t:MQ.t,items:MQ.items};const ks=Object.keys(o).sort((x,y)=>o[y].t-o[x].t);for(const x of ks.slice(6))delete o[x];localStorage.setItem('iqra.mq',JSON.stringify(o))}catch(e){}}
    if(cur.v==='mosquees')render();
  })();
}
function mqRadar(){
  const R=MQ.r,P=128;let o='<circle cx="150" cy="150" r="'+P+'" fill="none" stroke="currentColor" stroke-opacity=".2"/><circle cx="150" cy="150" r="'+P/2+'" fill="none" stroke="currentColor" stroke-opacity=".2" stroke-dasharray="3 5"/>'
   +'<path d="M150,16V284M16,150H284" stroke="currentColor" stroke-opacity=".08"/><text x="150" y="12" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" fill-opacity=".65">N</text>'
   +'<text x="'+(150+P*.74)+'" y="'+(150-P*.74-4)+'" font-size="11.5" fill="currentColor" fill-opacity=".6">'+R+' km</text><text x="'+(150+P*.37)+'" y="'+(150-P*.37-4)+'" font-size="11.5" fill="currentColor" fill-opacity=".6">'+String(R/2).replace('.',',')+' km</text>';
  MQ.items.slice(0,15).map((m,i)=>[m,i]).reverse().forEach(([m,i])=>{const r=Math.min(m.d/R,1)*P,x=150+r*Math.sin(m.b),y=150-r*Math.cos(m.b);
    o+='<path d="'+star8(x,y,10)+'" fill="var(--acc)" stroke="var(--card)" stroke-width="1.5"/><text x="'+f1(x)+'" y="'+f1(y+3.8)+'" text-anchor="middle" font-size="10" font-weight="800" fill="var(--bg)">'+(i+1)+'</text>'});
  o+='<path d="'+star8(150,150,8)+'" fill="var(--red)"/>';
  return'<figure class="card mqmap"><svg viewBox="0 0 300 300" role="img" aria-label="Les mosquées les plus proches, placées selon leur direction et leur distance">'+o+'</svg><figcaption>'+fmt('Le point rouge : '+(MQ.here?'ta position':'le centre de '+mqCenter().name)+'. Les étoiles : les mosquées les plus proches, numérotées comme dans la liste.')+'</figcaption></figure>';
}
function vMosques(){
  const c=mqCenter();
  const hd=head('مَسَاجِد','Les mosquées proches',c?'Autour de '+(MQ.here?'ta position':c.name)+', d\'après la carte libre OpenStreetMap.':'D\'après la carte libre OpenStreetMap.');
  if(!c)return hd+'<div class="wrap stack"><section class="card"><h2 class="h3">Choisis ta ville</h2><p>'+fmt('La recherche se fait autour de la ville que tu as choisie pour les horaires de prière.')+'</p><div class="acts"><a class="btn" href="#ville">Choisir ma ville</a></div></section></div>';
  const osm='https://www.openstreetmap.org/search?query='+encodeURIComponent('mosquée')+'#map=14/'+(+c.lat).toFixed(4)+'/'+(+c.lng).toFixed(4);
  if(INCL)return hd+'<div class="wrap stack"><section class="card"><h2 class="h3">Ouvrir la carte</h2><p>'+fmt('Dans claude.ai, l\'application ne peut pas interroger la carte en direct : la liste des mosquées s\'affiche dans la version installée. Ici, tu peux ouvrir la carte autour de '+c.name+'.')+'</p><div class="acts"><a class="btn" href="'+esc(osm)+'" target="_blank" rel="noopener">Ouvrir la carte</a></div></section></div>';
  mqLoad();
  const bar='<div class="mqbar"><div class="seg2 mqr" role="group" aria-label="Distance">'+[2,5,10].map(r=>'<button data-a="mqr" data-r="'+r+'" aria-pressed="'+(MQ.r===r)+'">'+r+' km</button>').join('')+'</div>'
   +'<button class="btn2" data-a="mqgeo">'+MI.pin+(MQ.here?'Autour de ma ville':'Autour de ma position')+'</button></div>';
  let body;
  if(MQ.st==='err')body='<section class="card"><h2 class="h3">La recherche n\'a pas abouti</h2><p>'+fmt('Vérifie ta connexion, puis réessaie. Tu peux aussi ouvrir la carte.')+'</p><div class="acts"><button class="btn" data-a="mqf">Réessayer</button><a class="btn2" href="'+esc(osm)+'" target="_blank" rel="noopener">Ouvrir la carte</a></div></section>';
  else if(MQ.st!=='ok')body='<p class="mut mqst">'+fmt('Recherche des mosquées dans un rayon de '+MQ.r+' km…')+'</p>';
  else if(!MQ.items.length)body='<section class="card"><h2 class="h3">Aucune mosquée trouvée</h2><p>'+fmt('La carte n\'indique aucune mosquée dans un rayon de '+MQ.r+' km. Essaie une distance plus grande.')+'</p></section>';
  else body=mqRadar()+'<div class="list">'+MQ.items.map((m,i)=>nrow('',i+1,m.n||'Mosquée ou salle de prière',esc((m.a?m.a+'\u00a0·\u00a0':'')+km(m.d)),false,'',{href:esc(mqDir(m)),brut:1})).join('')+'</div>';
  return hd+'<div class="wrap stack">'+bar+body+'<p class="src">'+fmt('Données © contributeurs OpenStreetMap (licence ODbL). La carte est complétée par des bénévoles : une mosquée peut manquer, et ses horaires font foi. Touche une mosquée pour obtenir l\'itinéraire. Pour la recherche, la position, arrondie à une centaine de mètres, est envoyée au service Overpass d\'OpenStreetMap.')+'</p></div>';
}
/* ---------- le bon comportement (al-akhlâq) ---------- */
MI.akh=ic('<path d="M12 20.4s-7.6-4.5-7.6-10.3A4.3 4.3 0 0 1 12 7.5a4.3 4.3 0 0 1 7.6 2.6c0 5.8-7.6 10.3-7.6 10.3z"/>');
const NAK=()=>D.akh.length;
const AKSRC='Fiches rédigées par l\'application à partir du Coran (traduction Hamidullah) et de hadiths authentiques, à relire avec un imam. Hadiths tirés d\'al-Boukhârî et de Mouslim, et d\'autres recueils quand al-Albânî les juge authentiques ou bons. Pour une situation personnelle, demande conseil à un imam de confiance.';
const AKT={o:'Obligatoire',r:'Recommandé',d:'Déconseillé',i:'Interdit',v:'Avis divergents'};
const akTag=c=>'<span class="akt t-'+c+'">'+AKT[c]+'</span>';
const akSub=()=>pl(pcount(S.ak),'fiche lue','fiches lues')+' sur '+NAK()+(pcount(S.akd)?'\u00a0·\u00a0'+pl(pcount(S.akd),'défi relevé','défis relevés'):'');
const akItem=x=>{const on=isOn(S.ak,x.id),dn=isOn(S.akd,x.id);return nrow('comportement-'+x.id,x.n,x.t,fmt(x.sub)+(dn?'\u00a0·\u00a0<em class="okc">défi relevé</em>':''),on,'lue')};
const akList=(h,a)=>'<section class="card akc"><h2 class="h3">'+h+'</h2><ul class="akl">'+a.map(([c,t,n])=>'<li>'+akTag(c)+'<span><b>'+fmt(t)+'</b>'+(n?'<small>'+fmt(n)+'</small>':'')+'</span></li>').join('')+'</ul></section>';
function vAkh(){
  const nx=D.akh.find(x=>!isOn(S.ak,x.id)),n=pcount(S.ak),gs=D.meta.akhGroups||[],qb=S.quiz.comportement;
  return head('الأَخْلَاق','Le bon comportement',NAK()+' fiches pour vivre sa foi avec les autres : ce que disent le Coran et la Sounna, ce qui est demandé, ce qui est interdit, et un défi pour s\'exercer.','<p class="pill">'+akSub()+'</p>')
   +'<div class="wrap mod gl">'+(D.meta.akhIntro||[]).map(blk).join('')
   +'<div class="aklg" aria-label="Les mentions des fiches">'+['o','r','d','i','v'].map(akTag).join('')+'</div>'
   +'<div class="acts" style="margin:18px 0 6px">'+(nx?'<a class="btn" href="#comportement-'+nx.id+'">'+fmt((n?'Continuer : ':'Commencer : ')+nx.t)+'</a>':'<a class="btn2" href="#comportement-'+D.akh[0].id+'">Relire depuis le début</a>')
   +'<a class="btn2" href="#quiz-comportement">'+(qb!=null?'Refaire le quiz\u00a0·\u00a0'+qb+'/10':'Le quiz')+'</a></div></div>'
   +'<div class="wrap">'+gs.map(([g,y])=>'<h2 class="sec">'+esc(g)+'<small class="sirey">'+esc(y)+'</small></h2><div class="list" style="padding-top:6px">'+D.akh.filter(x=>x.grp===g).map(akItem).join('')+'</div>').join('')
   +'<p class="src">'+fmt(AKSRC)+'</p></div>';
}
function vAkhOne(r){
  const x=D.aki[r.id],on=isOn(S.ak,x.id),dn=isOn(S.akd,x.id),pv=D.akh[x.n-2],nx=D.akh[x.n];
  return head(esc(x.ar),x.t,x.tr+'\u00a0·\u00a0'+x.sub)
   +'<div class="wrap mod gl"><p class="chips sirc"><span>'+esc(x.grp)+'</span><span>Fiche '+x.n+' sur '+NAK()+'</span></p>'+x.b.map(blk).join('')
   +'<h2 class="bh">En pratique</h2>'+akList('Ce qui est demandé',x.do)+akList('Ce qui est interdit ou déconseillé',x.dont)
   +'<section class="card defi akd"><p class="cat">Le défi de la semaine</p><p>'+fmt(x.defi)+'</p><button class="chk" data-a="akd" data-id="'+x.id+'" aria-pressed="'+dn+'">'+(dn?I.check+'Défi relevé':'Je relève le défi')+'</button></section>'
   +(x.more&&x.more.length?'<h2 class="bh">Pour aller plus loin</h2><p class="cpch">'+x.more.map(([h,l])=>'<a href="#'+esc(h)+'">'+fmt(l)+'</a>').join('')+'</p>':'')
   +'<button class="btn wide'+(on?' ok':'')+'" data-a="ak" data-id="'+x.id+'" aria-pressed="'+on+'">'+(on?I.check+'Fiche lue':'J\'ai lu cette fiche')+'</button>'
   +pnav(pv?['comportement-'+pv.id,'Fiche '+pv.n,pv.t]:['comportement','Sommaire','Le bon comportement'],nx?['comportement-'+nx.id,'Fiche '+nx.n,nx.t]:['comportement','Sommaire','Le bon comportement'])
   +'<p class="src" style="margin-top:18px">'+fmt(AKSRC)+'</p></div>';
}
/* le quiz : classer des actes tirés des fiches (les avis divergents n'y figurent pas) */
function akQuiz(){
  if(!D.akh||!D.akh.length)return;
  const M={o:0,r:1,d:3,i:4},pool=[];
  for(const x of D.akh)for(const it of x.do.concat(x.dont))if(it[0] in M)pool.push({q:it[1],a:M[it[0]],e:(it[2]?it[2]+' ':'')+'Fiche « '+x.t+' ».'});
  QUIZ.comportement={t:'Quiz : le bon comportement',sub:'Obligatoire, recommandé, déconseillé ou interdit ? 10 actes à classer',n:10,tab:'apprendre',gen:()=>pick(pool,10).map(p=>({q:p.q,o:D.meta.cats,a:p.a,e:p.e,cat:true}))};
}
/* ---------- le fiqh de ton école ---------- */
MI.fiqh=ic('<path d="M12 3v18M5 21h14"/><path d="M4.5 7h15"/><path d="M7 7l-3 7a3 3 0 0 0 6 0z"/><path d="M17 7l-3 7a3 3 0 0 0 6 0z"/>');
const FQK=['h','m','c','b'];
const NFQ=()=>D.fq.length;
const FQSRC='Positions retenues dans chaque école, résumées par l\'application à partir des ouvrages de référence des quatre écoles, à relire avec des savants de chaque école. Hadiths : numéros de sunnah.com.';
const fqS=k=>(D.meta.fqSchools||[]).find(s=>s.k===k);
const mdh=()=>FQK.includes(S.set.mdh)?S.set.mdh:null;
const fqName=k=>'l\'école '+fqS(k).adj;
const fqNames=ks=>{const a=ks.map(k=>fqS(k).adj);return a.length===1?'L\'école '+a[0]:'Les écoles '+a.slice(0,-1).join(', ')+' et '+a[a.length-1]};
const fqRow=()=>D.fq&&D.fq.length?row('fiqh',MI.fiqh,'Le fiqh de ton école',mdh()?fmt('École '+fqS(mdh()).adj+'\u00a0·\u00a0'+NFQ()+' questions'):NFQ()+' questions où les quatre écoles diffèrent'):'';
const fqItem=q=>{const k=mdh();return nrow('fiqh-'+q.id,q.n,q.t,fmt(k?'Ton école : '+q.pos[k][0]:q.sub))};
const fqChoose=()=>{const k=mdh();return'<section class="card fqch" id="fqch"><h2 class="h3">Ton école</h2><p class="mut">'+fmt(k?'Son avis s\'affiche en premier sur chaque question. Tu peux en changer quand tu veux.':'Choisis-la pour voir son avis en premier. Si tu hésites, lis plus bas « Comment choisir son école ? ». Sans choix, les quatre écoles sont présentées à égalité.')+'</p><div class="opts fqopts">'
  +FQK.map(x=>{const s=fqS(x),on=k===x;return'<button class="opt'+(on?' sel':'')+'" data-a="mdh" data-k="'+x+'" aria-pressed="'+on+'"><span><b>'+fmt('École '+s.adj)+'</b><small>'+fmt(s.imam+'\u00a0·\u00a0'+s.city)+'</small></span></button>'}).join('')
  +'<button class="opt'+(k?'':' sel')+'" data-a="mdh" data-k="" aria-pressed="'+!k+'"><span><b>Je ne sais pas</b><small>Les quatre écoles à égalité</small></span></button></div></section>'};
function vFiqh(){
  const k=mdh(),gs=D.meta.fqGroups||[];
  return head('الفِقْه','Le fiqh de ton école',NFQ()+' questions de purification, de prière, de jeûne et de zakât où les quatre écoles juridiques n\'ont pas retenu le même avis.','<p class="pill">'+(k?'Ton école : '+fqS(k).adj:'Aucune école choisie')+'</p>')
   +'<div class="wrap mod gl">'+fqChoose()+(D.meta.fqIntro||[]).map(blk).join('')
   +'<h2 class="bh">Les quatre imams</h2><div class="fqim">'+FQK.map(x=>{const s=fqS(x);return'<div class="card'+(k===x?' on':'')+'"><p class="ar" lang="ar" dir="rtl">'+esc(s.ar)+'</p><h2 class="h3">'+fmt(s.imam)+'</h2><p class="cat">'+fmt(s.dates+'\u00a0·\u00a0'+s.city)+'</p><p>'+fmt(s.x)+'</p></div>'}).join('')+'</div></div>'
   +'<div class="wrap">'+(SCL('fiqh').length?'<div class="list" style="padding-top:10px">'+row('fiqh-compare',MI.scale,'Le fiqh comparé','Les '+NFQ()+' questions, les quatre écoles côte à côte')+row('sciences-fiqh',MI.shelf,'Les fondements du fiqh','Comment les savants tirent les règles des textes')+'</div>':'')+gs.map(([g,y])=>'<h2 class="sec">'+esc(g)+'<small class="sirey">'+esc(y)+'</small></h2><div class="list" style="padding-top:6px">'+D.fq.filter(q=>q.grp===g).map(fqItem).join('')+'</div>').join('')
   +'<p class="src">'+fmt(FQSRC)+'</p></div>';
}
function vFiqhOne(r){
  const q=D.fqi[r.id],k=mdh(),pv=D.fq[q.n-2],nx=D.fq[q.n];
  const same=x=>FQK.filter(y=>y!==x&&q.pos[y][0]===q.pos[x][0]&&q.pos[y][1]===q.pos[x][1]);
  const card=(ks,mine)=>'<section class="card fqs'+(mine?' fqme':'')+'"><p class="cat">'+(mine?'Ton école : '+fqName(k):fmt(fqNames(ks)))+'</p><h2 class="h3">'+fmt(q.pos[ks[0]][0])+'</h2><p>'+fmt(q.pos[ks[0]][1])+'</p>'
    +(mine&&same(k).length?'<p class="fqalso">'+fmt('C\'est aussi l\'avis '+(same(k).length>1?'des écoles ':'de l\'école ')+same(k).map(y=>fqS(y).adj).join(same(k).length>2?', ':' et ').replace(/, ([^,]*)$/,' et $1')+'.')+'</p>':'')+'</section>';
  const rest=FQK.filter(x=>x!==k),seen=new Set(),groups=[];
  for(const x of rest){if(seen.has(x))continue;const g=[x,...rest.filter(y=>y!==x&&!seen.has(y)&&q.pos[y][0]===q.pos[x][0]&&q.pos[y][1]===q.pos[x][1])];g.forEach(y=>seen.add(y));if(k&&q.pos[x][0]===q.pos[k][0]&&q.pos[x][1]===q.pos[k][1])continue;groups.push(g)}
  const asr=q.asr?'<section class="card"><p class="cat">Tes horaires de prière</p><p>'+fmt('Iqra\' calcule ton heure du \'asr avec le repère choisi ici.')+'</p><div class="seg2" role="group" aria-label="Heure du \'asr"><button data-a="asr" data-v="shafi" aria-pressed="'+(S.set.asr!=='hanafi')+'">Ombre égale à l\'objet</button><button data-a="asr" data-v="hanafi" aria-pressed="'+(S.set.asr==='hanafi')+'">Deux fois l\'objet</button></div></section>':'';
  return head(esc(q.ar),q.t,q.sub)
   +'<div class="wrap mod gl"><p class="chips sirc"><span>'+esc(q.grp)+'</span><span>Question '+q.n+' sur '+NFQ()+'</span></p><p>'+fmt(q.intro)+'</p>'
   +(k?card([k],true)+(groups.length?'<h2 class="bh">'+(rest.length-groups.flat().length?'Les autres avis':'Les autres écoles')+'</h2>':'<p class="note">'+I.info+'<span>'+fmt('Les quatre écoles ont ici le même avis.')+'</span></p>'):'<h2 class="bh">Les quatre écoles</h2>')
   +'<div class="fqlist">'+groups.map(g=>card(g,false)).join('')+'</div>'
   +(k?'':'<p class="mut fqhint"><a class="lnk" href="#fiqh">Choisir mon école</a> pour voir son avis en premier.</p>')
   +asr
   +'<h2 class="bh">D\'où vient la différence\u00a0?</h2><p>'+fmt(q.why)+'</p>'
   +(q.acc?'<p class="keep">'+I.q+'<span>'+fmt('Ce qui fait l\'accord : '+q.acc)+'</span></p>':'')+(SCL('fiqh').length?'<p class="cpch"><a href="#fiqh-compare">Les quatre écoles côte à côte</a><a href="#sciences-fiqh-divergences">Pourquoi les savants divergent</a></p>':'')
   +pnav(pv?['fiqh-'+pv.id,'Question '+pv.n,pv.t]:['fiqh','Sommaire','Le fiqh de ton école'],nx?['fiqh-'+nx.id,'Question '+nx.n,nx.t]:['fiqh','Sommaire','Le fiqh de ton école'])
   +'<p class="src" style="margin-top:18px">'+fmt(FQSRC)+'</p></div>';
}
const mdhSel=()=>'<select id="mdhsel" class="sel" aria-label="École juridique"><option value="">Aucune</option>'+FQK.map(x=>'<option value="'+x+'"'+(mdh()===x?' selected':'')+'>'+esc(fqS(x).adj[0].toUpperCase()+fqS(x).adj.slice(1))+'</option>').join('')+'</select>';
function setMdh(k){
  S.set.mdh=FQK.includes(k)?k:null;S.st=Date.now();commit();render();
  toast(S.set.mdh?'École '+fqS(S.set.mdh).adj+' choisie.'+(S.set.mdh==='h'&&S.set.asr!=='hanafi'?' Pour tes horaires, vois la question sur le \'asr.':''):'Les quatre écoles sont présentées à égalité.');
}
document.addEventListener('change',e=>{if(e.target&&e.target.id==='mdhsel')setMdh(e.target.value)});
/* ---------- nouveau musulman : les premiers pas ---------- */
MI.nu=ic('<path d="M12 20.5v-8.2"/><path d="M12 12.3c0-4.1 2.9-6.8 7.2-6.8 0 4.1-2.9 6.8-7.2 6.8z"/><path d="M12 14.6c0-3.2-2.3-5.4-5.7-5.4 0 3.2 2.3 5.4 5.7 5.4z"/>');
const NU=()=>D.nu||[];
const NUSRC='Étapes rédigées par l\'application à partir du Coran (traduction Hamidullah) et de hadiths authentiques, à relire avec un imam. Hadiths tirés d\'al-Boukhârî et de Mouslim, et d\'autres recueils quand al-Albânî les juge authentiques ou bons. Pour une situation personnelle (couple, travail, santé), demande conseil à un imam de confiance.';
const nuCnt=x=>x.todo.reduce((a,_,i)=>a+(isOn(S.nu,x.id+'-'+i)?1:0),0);
const nuFull=x=>nuCnt(x)===x.todo.length;
const nuTot=()=>NU().reduce((a,x)=>a+x.todo.length,0);
const nuDone=()=>NU().reduce((a,x)=>a+nuCnt(x),0);
const nuNext=()=>NU().find(x=>!nuFull(x));
const nuSub=()=>pl(nuDone(),'action faite','actions faites')+' sur '+nuTot();
/* la frise des quatre temps : un point de soleil par temps, plein quand toutes ses actions sont faites */
function nuFrise(){
  const nx=nuNext(),cur=nx?nx.part:null;
  return'<ol class="nufr">'+(D.meta.nuParts||[]).map(([p,,s])=>{
    const xs=NU().filter(x=>x.part===p),t=xs.reduce((a,x)=>a+x.todo.length,0),c=xs.reduce((a,x)=>a+nuCnt(x),0),st=c===t?'done':p===cur?'cur':'';
    return'<li class="'+st+'" aria-label="'+esc(p)+' : '+c+' action'+(c>1?'s':'')+' sur '+t+'"><span class="nudot" aria-hidden="true">'+(st==='done'?I.check:'')+'</span><b aria-hidden="true">'+esc(s)+'</b><span class="nubar" aria-hidden="true"><i style="width:'+Math.round(100*c/Math.max(t,1))+'%"></i></span></li>'}).join('')+'</ol>';
}
/* sur l'accueil, pour qui a dit au départ venir d'embrasser l'islam (ou l'a épinglé) */
function nuCard(){
  if(!S.set.nmu||!NU().length)return'';
  const nx=nuNext();if(!nx)return'';
  const d=nuDone();
  return'<section class="card nuhm"><p class="cat">Nouveau musulman</p><h2 class="h3">'+fmt(d?'Prochaine étape : '+nx.t:'Bienvenue dans l\'islam !')+'</h2><p>'+fmt(d?nx.sub+'.':'Seize étapes pour ta première année : ce qui presse, ce qui peut attendre, et comment avancer sans t\'épuiser.')+'</p>'+nuFrise()
   +'<div class="acts"><a class="btn" href="#nouveau-'+nx.id+'">'+(d?'Continuer':'Commencer')+'</a><a class="btn2" href="#nouveau">Toutes les étapes</a></div></section>';
}
const nuItem=x=>{const c=nuCnt(x),f=c===x.todo.length;return nrow('nouveau-'+x.id,x.n,x.t,fmt(x.sub)+(c&&!f?'\u00a0·\u00a0'+c+' sur '+x.todo.length:''),f,'faite')};
function vNu(){
  const nx=nuNext(),d=nuDone(),pin=!!S.set.nmu;
  return head('أَهْلًا','Nouveau musulman','Tes premiers pas après la chahâda : '+NU().length+' étapes pour ta première année, de ce qui presse à ce qui peut attendre.','<p class="pill">'+nuSub()+'</p>')
   +'<div class="wrap mod gl">'+nuFrise()+(D.meta.nuIntro||[]).map(blk).join('')
   +'<div class="acts" style="margin:18px 0 6px">'+(nx?'<a class="btn" href="#nouveau-'+nx.id+'">'+fmt((d?'Continuer : ':'Commencer : ')+nx.t)+'</a>':'<a class="btn2" href="#nouveau-'+NU()[0].id+'">Relire depuis le début</a>')+'</div>'
   +'<button class="chk nupin" data-a="nmu" aria-pressed="'+pin+'">'+(pin?I.check+'Affiché sur mon accueil':'Afficher sur mon accueil')+'</button></div>'
   +'<div class="wrap">'+(D.meta.nuParts||[]).map(([p,y])=>'<h2 class="sec">'+esc(p)+'<small class="sirey">'+esc(y)+'</small></h2><div class="list" style="padding-top:6px">'+NU().filter(x=>x.part===p).map(nuItem).join('')+'</div>').join('')
   +'<p class="src">'+fmt(NUSRC)+'</p></div>';
}
function vNuOne(r){
  const x=D.nui[r.id],pv=NU()[x.n-2],nx=NU()[x.n],c=nuCnt(x),m=x.todo.length;
  return head(esc(x.ar),x.t,x.sub)
   +'<div class="wrap mod gl"><p class="chips sirc"><span>'+esc(x.part)+'</span><span>Étape '+x.n+' sur '+NU().length+'</span></p>'+x.b.map(blk).join('')
   +'<section class="card nuck"><p class="cat">À faire</p><div class="rmcl">'+x.todo.map((t,i)=>{const k=x.id+'-'+i,o=isOn(S.nu,k);return'<button class="rmci'+(o?' on':'')+'" data-a="nu" data-k="'+k+'" aria-pressed="'+o+'"><span class="rmbx">'+(o?I.check:'')+'</span><span>'+fmt(t)+'</span></button>'}).join('')+'</div><p class="mut rmcn">'+pl(c,'action faite','actions faites')+' sur '+m+(c===m?'\u00a0·\u00a0étape terminée, bravo !':'')+'</p></section>'
   +(x.more&&x.more.length?'<h2 class="bh">Dans Iqra\'</h2><p class="cpch">'+x.more.map(([h,l])=>'<a href="#'+esc(h)+'">'+fmt(l)+'</a>').join('')+'</p>':'')
   +pnav(pv?['nouveau-'+pv.id,'Étape '+pv.n,pv.t]:['nouveau','Sommaire','Nouveau musulman'],nx?['nouveau-'+nx.id,'Étape '+nx.n,nx.t]:['nouveau','Sommaire','Nouveau musulman'])
   +'<p class="src" style="margin-top:18px">'+fmt(NUSRC)+'</p></div>';
}
function nuTick(k){
  const on=isOn(S.nu,k),now=Date.now();S.nu[k]=on?-now:now;commit();render();
  if(on)return;
  const x=D.nui[k.slice(0,k.lastIndexOf('-'))];
  if(nuDone()===nuTot()){burst();toast('Toutes les étapes sont faites, mâ châ\' Allâh !')}
  else if(x&&nuFull(x)){burst();toast('Étape terminée, bravo !')}
}
/* ---------- préparer son hajj ---------- */
const HJ=()=>D.hj||[];
const HJSRC='Guide rédigé par l\'application à partir du Coran (traduction Hamidullah) et de hadiths authentiques, à relire avec un imam. Hadiths tirés d\'al‑Boukhârî et de Mouslim, et d\'autres recueils quand al‑Albânî les juge authentiques ou bons. Les démarches changent chaque année : vérifie-les sur la plateforme officielle Nusuk Hajj et auprès des autorités de ton pays. Dates estimées d\'après le calendrier Umm al‑Qura ; les dates officielles sont annoncées en Arabie saoudite.';
const HJCAP='Schéma sans échelle : de La Mecque à \'Arafa, il y a une vingtaine de kilomètres. Chaque arc est un trajet, jour après jour.';
const hjCnt=x=>x.todo.reduce((a,_,i)=>a+(isOn(S.hj,x.id+'-'+i)?1:0),0);
const hjFull=x=>hjCnt(x)===x.todo.length;
const hjTot=()=>HJ().reduce((a,x)=>a+x.todo.length,0);
const hjDone=()=>HJ().reduce((a,x)=>a+hjCnt(x),0);
const hjNext=()=>HJ().find(x=>!hjFull(x));
const hjSub=()=>pl(hjDone(),'action faite','actions faites')+' sur '+hjTot();
/* le calendrier : le prochain 9 dhoul‑hijja selon Umm al‑Qura, ou le jour en cours, du 1er au 13 */
function dhh(){
  const t=new Date();t.setHours(12,0,0,0);const h=hijri(t);if(!h)return null;
  if(h.m===12&&h.d<=13){const a=new Date(t);a.setDate(a.getDate()+9-h.d);return{now:true,day:h.d,y:h.y,arafa:a}}
  const x=new Date(t);
  for(let i=1;i<400;i++){x.setDate(x.getDate()+1);const k=hijri(x);if(k&&k.m===12&&k.d===9)return{days:i,y:k.y,arafa:new Date(x)}}
  return null;
}
const dhDate=(r,d)=>{const x=new Date(r.arafa);x.setDate(x.getDate()+d-9);return x};
const o1=n=>n===1?'1er':String(n);
const dfr=(d,y)=>o1(d.getDate())+' '+fr(d,{month:'long'})+(y?' '+d.getFullYear():'');
const wfr=d=>fr(d,{weekday:'long'})+' '+dfr(d,1);
const DHSTEP={8:'tarwiya',9:'arafa',10:'nahr',11:'tachriq',12:'tachriq',13:'tachriq'};
const hjRow=()=>{if(!HJ().length)return'';const r=dhh(),st=r&&r.now?DHSTEP[r.day]:null;return row(st?'hajj-'+st:'hajj',MI.kaaba,'Préparer son hajj',r&&r.now?'Aujourd\'hui : '+r.day+' dhoul‑hijja':(r?'\'Arafa dans '+pl(r.days,'jour')+'\u00a0·\u00a0':'')+HJ().length+' étapes, des démarches au retour')};
/* la date d'une étape des jours du hajj : « 8 dhoul‑hijja », puis le jour estimé */
function hjDay(x){
  if(!x.hd)return'';
  const a=x.hd[0],b=x.hd[x.hd.length-1],r=dhh();
  const hl=x.night?'Nuit du '+a+' au '+b+' dhoul‑hijja':b!==a?o1(a)+' au '+b+' dhoul‑hijja':a+' dhoul‑hijja';
  if(!r)return'<span>'+hl+'</span>';
  const ga=dhDate(r,a),gb=dhDate(r,b);
  const gl=b===a?(r.now?'':'vers le ')+wfr(ga):(x.night?'nuit du ':'du ')+(ga.getMonth()===gb.getMonth()?o1(ga.getDate()):dfr(ga))+' au '+dfr(gb,1);
  return'<span>'+hl+'</span><span title="Estimation d\'après le calendrier Umm al‑Qura">'+gl+'</span>';
}
/* le trajet des jours du hajj : quatre lieux posés sur l'horizon, d'ouest en est (schéma sans échelle) ;
   chaque trajet est un arc ; ceux de l'étape sont tracés en soleil */
const HJP={m:[44,'La Mecque'],mi:[134,'Minâ'],mz:[222,'Mouzdalifa'],a:[306,'\'Arafa']};
const HJL={'8':['m','mi',30,'8',1],'9a':['mi','a',72,'9'],'9b':['a','mz',30,'9 au soir'],'10a':['mz','mi',30,'10'],'10b':['mi','m',46,''],'10c':['m','mi',60,''],'w':['mi','m',46,'adieu']};
const HJO=['8','9a','9b','10a','w'];
function hjRoute(legs,stay){
  const Y=100,ov=!legs,hi=new Set(legs||[]),lit=new Set(stay?[stay]:[]);
  const leg=(k,on)=>{
    const[f,t,h,lb,inn]=HJL[k],x1=HJP[f][0],x2=HJP[t][0],e=x2>x1?1:-1,a=x1+14*e,b=x2-14*e,c=Y-h*4/3;
    if(on){lit.add(f);lit.add(t)}
    return'<path class="hjl'+(on?' on':'')+'" d="M'+a+' '+Y+'C'+a+' '+c+' '+b+' '+c+' '+b+' '+Y+'"/>'
     +'<path class="hja'+(on?' on':'')+'" d="M'+(b-4)+' '+(Y-12)+'L'+(b+4)+' '+(Y-12)+'L'+b+' '+(Y-5)+'z"/>'
     +(lb&&(ov||on)?'<text class="hjd'+(on?' on':'')+'" x="'+(x1+x2)/2+'" y="'+(inn?Y-h+16:Y-h-6)+'">'+esc(lb)+'</text>':'');
  };
  let g='';
  for(const k of HJO)if(!hi.has(k))g+=leg(k,false);
  for(const k of Object.keys(HJL))if(hi.has(k))g+=leg(k,true);
  const icon={
    m:x=>'<rect class="hjk" x="'+(x-7)+'" y="'+(Y-15)+'" width="14" height="15" rx="1.5"/><rect class="hjb" x="'+(x-7)+'" y="'+(Y-11.5)+'" width="14" height="2.6"/>',
    mi:x=>'<path class="hjt" d="M'+(x-11)+' '+Y+'l5-9l5 9M'+(x+1)+' '+Y+'l5-9l5 9"/>',
    mz:x=>'<path class="hjk" d="M'+x+' '+(Y-21)+'A7 7 0 0 0 '+x+' '+(Y-7)+'A4 7 0 0 1 '+x+' '+(Y-21)+'Z"/>',
    a:x=>'<path class="hjh" d="M'+(x-18)+' '+Y+'Q'+(x-9)+' '+(Y-17)+' '+x+' '+(Y-17)+'Q'+(x+9)+' '+(Y-17)+' '+(x+18)+' '+Y+'z"/>'
  };
  let s='<line class="hjbase" x1="6" y1="'+Y+'" x2="334" y2="'+Y+'"/>';
  for(const[k,[x,n]]of Object.entries(HJP)){const on=!ov&&lit.has(k);s+=(stay===k?'<circle class="hjo" cx="'+x+'" cy="'+(Y-8)+'" r="17"/>':'')+icon[k](x)+'<circle class="hjs" cx="'+x+'" cy="'+Y+'" r="3"/><text class="hjn'+(on?' on':'')+'" x="'+x+'" y="'+(Y+21)+'">'+esc(n)+'</text>'}
  return'<svg viewBox="0 0 340 128" role="img" aria-label="Le trajet des jours du hajj, de La Mecque à \'Arafa" xmlns="http://www.w3.org/2000/svg">'+g+s+'</svg>';
}
/* le compte à rebours vers 'Arafa, en tête du guide */
function hjCount(){
  const r=dhh();if(!r)return'';
  if(r.now){const st=DHSTEP[r.day];return'<section class="card ram hjcd"><div class="rnum"><b>'+r.day+'</b><span>dhoul‑hijja '+r.y+'</span></div><div><h2 class="h3">Aujourd\'hui</h2><p>'+fmt(r.day<8?'Les dix premiers jours de dhoul‑hijja ont commencé. Le jour de \'Arafa tombe vers le '+wfr(r.arafa)+', selon le calendrier Umm al‑Qura.':'Ce sont les jours du hajj. Pour ceux qui ne sont pas partis, ce sont aussi les jours du takbîr.')+'</p>'+(st?'<div class="acts"><a class="btn2" href="#hajj-'+st+'">L\'étape du jour</a></div>':'')+'</div></section>'}
  return'<section class="card ram hjcd"><div class="rnum"><b>'+r.days+'</b><span>'+(r.days>1?'jours':'jour')+'</span></div><div><h2 class="h3">Avant le jour de \'Arafa '+r.y+'</h2><p>'+fmt('Estimé au '+wfr(r.arafa)+', selon le calendrier Umm al‑Qura ; l\'Aïd al‑Adhâ le lendemain. Les dates officielles sont annoncées en Arabie saoudite.')+'</p></div></section>';
}
/* la frise des quatre temps du guide */
function hjFrise(){
  const nx=hjNext(),cur=nx?nx.part:null;
  return'<ol class="nufr">'+(D.meta.hjParts||[]).map(([p,,s])=>{
    const xs=HJ().filter(x=>x.part===p),t=xs.reduce((a,x)=>a+x.todo.length,0),c=xs.reduce((a,x)=>a+hjCnt(x),0),st=c===t?'done':p===cur?'cur':'';
    return'<li class="'+st+'" aria-label="'+esc(p)+' : '+c+' action'+(c>1?'s':'')+' sur '+t+'"><span class="nudot" aria-hidden="true">'+(st==='done'?I.check:'')+'</span><b aria-hidden="true">'+esc(s)+'</b><span class="nubar" aria-hidden="true"><i style="width:'+Math.round(100*c/Math.max(t,1))+'%"></i></span></li>'}).join('')+'</ol>';
}
/* sur l'accueil : la carte de ton hajj quand tu pars cette année ; sinon, pour tous, les dix jours de dhoul‑hijja */
function hjCard(){
  if(!S.set.hjp||!HJ().length)return'';
  const nx=hjNext();if(!nx)return'';
  const r=dhh(),st=r&&r.now?DHSTEP[r.day]:null,go=st?D.hji[st]:nx;
  return'<section class="card ram hjhm">'+(r?'<div class="rnum"><b>'+(r.now?r.day:r.days)+'</b><span>'+(r.now?'dhoul‑hijja':(r.days>1?'jours':'jour')+' avant \'Arafa')+'</span></div>':'')
   +'<div><h2 class="h3">Ton hajj</h2><p>'+fmt((st?'Aujourd\'hui, '+r.day+' dhoul‑hijja : '+go.t+'.':'Prochaine étape : '+go.t+'.')+' '+hjSub()+'.')+'</p><div class="acts"><a class="btn2" href="#hajj-'+go.id+'">'+(st?'L\'étape du jour':'Continuer')+'</a><a class="btn2" href="#hajj">Le guide</a></div></div></section>';
}
function dhTop(){
  if(S.set.hjp)return hjCard();
  const r=dhh();if(!r||!r.now||!HJ().length)return'';
  const d=r.day,[t,p]=d<9?['Les dix jours de dhoul‑hijja','Les jours où les bonnes actions sont les plus aimées de Dieu. Le jour de \'Arafa tombe vers le '+wfr(r.arafa)+' : jeûne-le si tu le peux.']
   :d===9?['Jour de \'Arafa','Jeûne-le si tu le peux : ce jeûne efface les péchés de l\'année passée et de l\'année à venir. Et multiplie les invocations.']
   :d===10?['Aïd moubârak !','C\'est l\'Aïd al‑Adhâ : la prière de l\'Aïd, puis le sacrifice pour qui en a les moyens.']
   :['Les jours de tachrîq','Des jours de repas, de boisson et de rappel de Dieu : dis souvent « Allâhou akbar ».'];
  return'<section class="card ram dht"><div class="rnum"><b>'+d+'</b><span>dhoul‑hijja</span></div><div><h2 class="h3">'+fmt(t)+'</h2><p>'+fmt(p)+'</p><div class="acts"><a class="btn2" href="#hajj-dix-jours">Les dix jours</a></div></div></section>';
}
const hjItem=x=>{const c=hjCnt(x),f=c===x.todo.length;return nrow('hajj-'+x.id,x.n,x.t,fmt(x.sub)+(c&&!f?'\u00a0·\u00a0'+c+' sur '+x.todo.length:''),f,'faite')};
function vHj(){
  const nx=hjNext(),d=hjDone(),pin=!!S.set.hjp,ps=D.meta.hjParts||[];
  return head('لَبَّيْكَ','Préparer son hajj','Des mois avant le départ jusqu\'au retour : les démarches, la valise, puis les jours du pèlerinage un par un, avec leurs invocations.','<p class="pill">'+hjSub()+'</p>')
   +'<div class="wrap mod gl">'+hjCount()+hjFrise()+(D.meta.hjIntro||[]).map(blk).join('')
   +'<div class="acts" style="margin:18px 0 6px">'+(nx?'<a class="btn" href="#hajj-'+nx.id+'">'+fmt((d?'Continuer : ':'Commencer : ')+nx.t)+'</a>':'<a class="btn2" href="#hajj-'+HJ()[0].id+'">Relire depuis le début</a>')+'</div>'
   +'<button class="chk nupin" data-a="hjp" aria-pressed="'+pin+'">'+(pin?I.check:'')+'Je pars cette année</button><p class="mut hjhint">'+fmt(pin?'Ton hajj s\'affiche sur ton accueil, avec le compte à rebours et ta prochaine étape.':'Coche-le pour afficher ton hajj sur ton accueil, avec le compte à rebours.')+'</p>'
   +'<div class="list hjst">'+row('hajj-dix-jours',MI.moon,'Tu ne pars pas cette année ?','Les dix premiers jours de dhoul‑hijja : le jeûne de \'Arafa, le takbîr, le sacrifice')+'</div></div>'
   +'<div class="wrap">'+ps.map(([p,y],i)=>'<h2 class="sec">'+esc(p)+'<small class="sirey">'+esc(y)+'</small></h2>'+(i===2?'<figure class="card hjr">'+hjRoute(null)+'<figcaption>'+fmt(HJCAP)+'</figcaption></figure>':'')+'<div class="list" style="padding-top:6px">'+HJ().filter(x=>x.part===p).map(hjItem).join('')+'</div>').join('')
   +'<p class="src">'+fmt(HJSRC)+'</p></div>';
}
function vHjOne(r){
  const x=D.hji[r.id],pv=HJ()[x.n-2],nx=HJ()[x.n],c=hjCnt(x),m=x.todo.length,bag=x.id==='valise';
  return head(esc(x.ar),x.t,x.sub)
   +'<div class="wrap mod gl"><p class="chips sirc"><span>'+esc(x.part)+'</span><span>Étape '+x.n+' sur '+HJ().length+'</span>'+hjDay(x)+'</p>'
   +(x.legs?'<figure class="card hjr">'+hjRoute(x.legs,x.stay)+'<figcaption>'+fmt(x.rl)+'</figcaption></figure>':'')
   +x.b.map(blk).join('')
   +'<section class="card nuck"><p class="cat">'+esc(x.tl||'À faire')+'</p><div class="rmcl">'+x.todo.map((t,i)=>{const k=x.id+'-'+i,o=isOn(S.hj,k);return'<button class="rmci'+(o?' on':'')+'" data-a="hj" data-k="'+k+'" aria-pressed="'+o+'"><span class="rmbx">'+(o?I.check:'')+'</span><span>'+fmt(t)+'</span></button>'}).join('')+'</div>'
   +'<p class="mut rmcn">'+(bag?pl(c,'affaire prête','affaires prêtes'):pl(c,'action faite','actions faites'))+' sur '+m+(c===m?(bag?'\u00a0·\u00a0ta valise est prête !':'\u00a0·\u00a0étape terminée, bravo !'):'')+'</p></section>'
   +(x.more&&x.more.length?'<h2 class="bh">Dans Iqra\'</h2><p class="cpch">'+x.more.map(([h,l])=>'<a href="#'+esc(h)+'">'+fmt(l)+'</a>').join('')+'</p>':'')
   +pnav(pv?['hajj-'+pv.id,'Étape '+pv.n,pv.t]:['hajj','Sommaire','Préparer son hajj'],nx?['hajj-'+nx.id,'Étape '+nx.n,nx.t]:['hajj','Sommaire','Préparer son hajj'])
   +'<p class="src" style="margin-top:18px">'+fmt(HJSRC)+'</p></div>';
}
function hjTick(k){
  const on=isOn(S.hj,k),now=Date.now();S.hj[k]=on?-now:now;commit();render();
  if(on)return;
  const x=D.hji[k.slice(0,k.lastIndexOf('-'))];
  if(hjDone()===hjTot()){burst();toast('Toutes les étapes sont faites. Hajj mabroûr !')}
  else if(x&&hjFull(x)){burst();toast(x.id==='valise'?'Ta valise est prête.':'Étape terminée, bravo !')}
}
/* ---------- mes appareils : synchroniser sans compte ni serveur ----------
   La progression voyage dans un code (JSON compressé, puis base64url), un lien (#synchro=code) ou un fichier.
   À la réception, les données sont contrôlées clé par clé, puis fusionnées avec merge() : rien n'est perdu,
   le plus récent l'emporte pour chaque élément, et seule une remise à zéro plus récente remplace tout. */
MI.sync=ic('<rect x="2.5" y="5" width="12.5" height="9" rx="1.5"/><path d="M1 17.5h15.5"/><rect x="17" y="7.5" width="5.5" height="12" rx="1.3"/><path d="M19.2 17h1.1"/>');
const SYP='IQ1.',SYQ='IQ0.';
const SYL=[['done','jour du parcours','jours du parcours'],['md','module lu','modules lus'],['memo','sourate apprise par cœur','sourates apprises par cœur'],['juz','juz\' lu','juz\' lus'],['hd','hadith médité','hadiths médités'],['gr','leçon d\'arabe','leçons d\'arabe'],['tf','tafsir lu','tafsirs lus'],['si','épisode de la sîra','épisodes de la sîra'],['cp','portrait de compagnon','portraits de compagnons'],['pp','histoire de prophète','histoires de prophètes'],['nm','nom de Dieu','noms de Dieu'],['rm','leçon du Ramadan','leçons du Ramadan'],['ak','fiche du bon comportement','fiches du bon comportement'],['nu','action du nouveau musulman','actions du nouveau musulman'],['hj','action du hajj','actions du hajj'],['sc','leçon de l\'espace érudit','leçons de l\'espace érudit'],['voc','mot de vocabulaire','mots de vocabulaire'],['fav','favori','favoris'],['jr','note du journal','notes du journal']];
const syN=(s,k)=>k==='done'||k==='voc'?Object.keys(s[k]||{}).length:k==='jr'?Object.values(s.jr||{}).filter(v=>v&&v.x&&!v.del).length:pcount(s[k]);
const sySum=(s,nojr)=>{const a=SYL.filter(([k])=>!(nojr&&k==='jr')).map(([k,o,p])=>{const n=syN(s,k);return n?pl(n,o,p):''}).filter(Boolean);return a.length?a.join(', '):'pas encore de progression'};
let SY={key:'',code:'',busy:false,jr:false,show:INCL,prev:null,imp:null,err:'',got:'',inp:''};
let DLS;/* dans Claude : l'enregistrement de fichiers (capacité downloads) ; null s'il n'est pas permis ici */
const syLog=()=>{try{return JSON.parse(localStorage.getItem('iqra.sy'))||{}}catch(e){return{}}};
const syMark=k=>{try{const o=syLog();o[k]=Date.now();localStorage.setItem('iqra.sy',JSON.stringify(o))}catch(e){}};
const syLink=c=>location.origin+location.pathname+'#synchro='+c;
const syWhen=t=>fr(new Date(t),{day:'numeric',month:'long'})+' à '+fr(new Date(t),{hour:'2-digit',minute:'2-digit'});
const b64u=u=>{let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const ub64=t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
async function syRead(st,max){const rd=st.getReader(),parts=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;n+=value.length;if(n>max){try{rd.cancel()}catch(e){}throw new Error('trop long')}parts.push(value)}const u=new Uint8Array(n);let o=0;for(const p of parts){u.set(p,o);o+=p.length}return u}
function syPack(){const s=JSON.parse(JSON.stringify(S));if(!SY.jr)delete s.jr;return{a:'iqra',v:1,t:Date.now(),s}}
async function syEncode(o){
  const u=new TextEncoder().encode(JSON.stringify(o));
  try{if(typeof CompressionStream==='function')return SYP+b64u(await syRead(new Blob([u]).stream().pipeThrough(new CompressionStream('deflate-raw')),2e7))}catch(e){}
  return SYQ+b64u(u);
}
async function syDecode(t){
  t=String(t||'').trim();
  if(t.length>6e6)throw new Error('trop long');
  let txt;
  if(t[0]==='{')txt=t;
  else{
    if(/%[0-9A-F]{2}/i.test(t))try{t=decodeURIComponent(t)}catch(e){}
    const i=t.indexOf('synchro=');if(i>=0)t=t.slice(i+8);
    t=t.replace(/\s+/g,'');
    if(t.startsWith(SYP)){if(typeof DecompressionStream!=='function')throw new Error('navigateur');txt=new TextDecoder().decode(await syRead(new Blob([ub64(t.slice(SYP.length))]).stream().pipeThrough(new DecompressionStream('deflate-raw')),2e7))}
    else if(t.startsWith(SYQ))txt=new TextDecoder().decode(ub64(t.slice(SYQ.length)));
    else throw new Error('format');
  }
  let o;try{o=JSON.parse(txt)}catch(e){throw new Error('format')}
  if(!o||o.a!=='iqra'||o.v!==1||!o.s)throw new Error('format');
  return{t:typeof o.t==='number'&&isFinite(o.t)?o.t:0,s:syClean(o.s)};
}
/* ne garder que ce que l'application connaît, avec le bon type : une donnée inconnue ou mal formée est ignorée */
function syClean(o){
  const num=v=>typeof v==='number'&&isFinite(v),ds=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v),obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v),KK=/^[\w.:-]{1,64}$/;
  if(!obj(o))throw new Error('format');
  const map=(x,f)=>{const r={};if(obj(x)){let c=0;for(const[k,v]of Object.entries(x)){if(c>=8000)break;if(!KK.test(k))continue;const w=f(v);if(w!==undefined){r[k]=w;c++}}}return r};
  const out={v:1,ep:num(o.ep)?o.ep:0,st:num(o.st)?o.st:0,bmt:num(o.bmt)?o.bmt:0,intro:!!o.intro};
  for(const k of['defi','memo','seen','quiz','juz','fav','hd','gr','tf','si','cp','pp','nm','rm','rmc','ak','akd','nu','hj','sc','md','vnew'])if(k in o)out[k]=map(o[k],v=>num(v)?v:undefined);
  if('done' in o)out.done=map(o.done,v=>ds(v)?v:undefined);
  const card=v=>obj(v)&&num(v.b)&&ds(v.d)&&num(v.t)?{b:v.b,d:v.d,t:v.t}:undefined;
  if('voc' in o)out.voc=map(o.voc,card);
  if('mr' in o)out.mr=map(o.mr,card);
  if('jr' in o)out.jr=map(o.jr,v=>!obj(v)||!num(v.t)?undefined:num(v.del)?{del:v.del,t:v.t}:typeof v.x==='string'&&v.x.trim()?{x:v.x.slice(0,4000),t:v.t}:undefined);
  out.bm=obj(o.bm)&&Number.isInteger(o.bm.s)&&o.bm.s>=1&&o.bm.s<=114&&Number.isInteger(o.bm.v)&&o.bm.v>=1&&o.bm.v<=286?{s:o.bm.s,v:o.bm.v,t:num(o.bm.t)?o.bm.t:0}:null;
  const s=obj(o.set)?o.set:{},z={};
  for(const k of['ar','ph','fr','tr','free','pmok'])if(typeof s[k]==='boolean')z[k]=s[k];
  if(num(s.arz)&&s.arz>=.8&&s.arz<=2)z.arz=s.arz;
  if(Number.isInteger(s.lvl)&&s.lvl>=0&&s.lvl<=6)z.lvl=s.lvl;
  if(typeof s.pm==='string'&&D.meta.methods.some(m=>m.id===s.pm))z.pm=s.pm;
  if(s.asr==='shafi'||s.asr==='hanafi')z.asr=s.asr;
  if(typeof s.rec==='string'&&RECS.some(x=>x[0]===s.rec))z.rec=s.rec;
  if(['','h','m','c','b'].includes(s.mdh))z.mdh=s.mdh;
  if(['auto','jour','nuit'].includes(s.ciel))z.ciel=s.ciel;
  if([1,1.1,1.2].includes(s.tz))z.tz=s.tz;
  for(const k of['nmu','hjp'])if(s[k]===0||s[k]===1)z[k]=s[k];
  const L=s.loc,SAFE=/^[^<>"&\u0000-\u001f]+$/;
  if(L===null)z.loc=null;
  else if(obj(L)&&typeof L.name==='string'&&SAFE.test(L.name)&&L.name.length<=80&&num(L.lat)&&Math.abs(L.lat)<=90&&num(L.lng)&&Math.abs(L.lng)<=180&&typeof L.tz==='string'&&/^[\w+\-/]{1,60}$/.test(L.tz))
    z.loc={name:L.name,cc:typeof L.cc==='string'&&/^[A-Z]{2}$/.test(L.cc)?L.cc:'',lat:L.lat,lng:L.lng,tz:L.tz,label:typeof L.label==='string'&&L.label.length<=80&&(L.label===''||SAFE.test(L.label))?L.label:''};
  out.set=z;
  return out;
}
/* ce que la réception changerait sur cet appareil */
function syPreview(imp){
  const b=imp.s,ea=S.ep||0,eb=b.ep||0;
  if(ea>eb)return{kind:'old'};
  if(eb>ea){
    const m=norm(JSON.parse(JSON.stringify(b)));
    if(!('jr' in b)){m.jr={};for(const[k,v]of Object.entries(S.jr||{}))if(Math.max(v.t||0,v.del||0)>eb)m.jr[k]=v}
    return{kind:'reset',m};
  }
  const m=merge(S,b);
  if(JSON.stringify(m)===JSON.stringify(S))return{kind:'same'};
  const ch=[];for(const[k,o,p]of SYL){const d=syN(m,k)-syN(S,k);if(d)ch.push(pl(Math.abs(d),o,p)+(d>0?' en plus':' en moins'))}
  return{kind:'merge',m,ch,set:(b.st||0)>(S.st||0)};
}
const syErr=e=>({navigateur:'Ce navigateur ne sait pas lire ce code compressé. Mets-le à jour, ou envoie plutôt un fichier.','trop long':'Ce code est trop long pour être lu.'})[e&&e.message]||'Ce n\'est pas un code de synchronisation d\'Iqra\'. Vérifie qu\'il a été copié en entier.';
function syCheck(t){SY.prev=null;SY.imp=null;SY.err='';return syDecode(t).then(imp=>{SY.imp=imp;SY.prev=syPreview(imp)}).catch(e=>{SY.err=syErr(e)}).then(()=>{if(cur.v==='synchro'){render();const c=document.querySelector('.syprev');if(c)c.scrollIntoView({behavior:'smooth',block:'center'})}})}
/* prépare le code de cet appareil dès que la page s'affiche (le partage et le presse-papiers doivent suivre le geste sans attente) */
function syMake(){
  const k=SY.jr+JSON.stringify(S);if(SY.key===k||SY.busy)return;
  SY.busy=true;syEncode(syPack()).then(c=>{SY.code=c;SY.key=k}).catch(()=>{SY.code='';SY.key=k}).then(()=>{SY.busy=false;if(cur.v==='synchro')render()});
}
function syCopy(t,ok){
  const show=()=>{SY.show=true;render();const x=document.querySelector('.sycode');if(x){x.focus();x.select()}toast('Copie impossible ici : sélectionne le code ci-dessous.')};
  try{if(!navigator.clipboard||!navigator.clipboard.writeText)return show();navigator.clipboard.writeText(t).then(()=>{syMark('out');toast(ok)},show)}catch(e){show()}
}
function syFile(){
  const name='iqra-progression-'+today()+'.json',txt=JSON.stringify(syPack());
  if(INCL){
    if(!DLS)return;
    DLS.save({filename:name,data:txt}).then(()=>{syMark('out');toast('Fichier enregistré : '+name)}).catch(e=>{
      const c=e&&e.code;if(c==='declined')return;if(c==='rate_limited'){toast('Un instant, puis réessaie.');return}
      toast(c==='host_unavailable'?'Cette application ne peut pas enregistrer de fichier : ouvre Iqra\' dans un navigateur, ou copie le code.':'L\'enregistrement n\'est pas possible ici : copie plutôt le code.');DLS=null;render()});
    return;
  }
  let f;try{f=new File([txt],name,{type:'application/json'})}catch(e){f=new Blob([txt],{type:'application/json'})}
  try{if(navigator.canShare&&matchMedia('(pointer:coarse)').matches&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'Iqra\' : ma progression'}).then(()=>{syMark('out');toast('Fichier envoyé.')}).catch(()=>{});return}}catch(e){}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);syMark('out');toast('Fichier enregistré : '+name);
}
function syPrevCard(){
  const act=(ok,lbl)=>'<div class="acts">'+(ok?'<button class="btn" data-a="syok">'+lbl+'</button>':'')+'<button class="btn2" data-a="syno">'+(ok?'Annuler':'Fermer')+'</button></div>';
  if(SY.err)return'<section class="card syprev" role="alert"><p class="cat">Code illisible</p><p>'+fmt(SY.err)+'</p>'+act(false)+'</section>';
  const p=SY.prev,w=SY.imp&&SY.imp.t?', envoyé le '+syWhen(SY.imp.t)+',':'';
  if(p.kind==='old')return'<section class="card syprev" role="status"><p class="cat">Code trop ancien</p><p>'+fmt('Cet appareil a été remis à zéro après ce code'+w.replace(/,$/,'')+' : il n\'est plus pris en compte. Envoie un nouveau code depuis l\'autre appareil.')+'</p>'+act(false)+'</section>';
  if(p.kind==='same')return'<section class="card syprev" role="status"><p class="cat">Déjà à jour</p><p>'+fmt('Ce code'+w+' n\'apporte rien de nouveau : tout est déjà sur cet appareil.')+'</p>'+act(false)+'</section>';
  if(p.kind==='reset')return'<section class="card syprev" role="status"><p class="cat">Remplacer la progression</p><p>'+fmt('Ce code'+w+' vient d\'un appareil remis à zéro plus récemment. Sa progression remplacera celle de cet appareil : '+sySum(p.m)+'.')+'</p>'+act(true,'Remplacer')+'</section>';
  return'<section class="card syprev" role="status"><p class="cat">Ce que la fusion change</p>'+(p.ch.length?'<p>'+fmt('Ce code'+w+' apporte :')+'</p>'+dots(p.ch):'<p>'+fmt('Ce code'+w+' apporte des détails : révisions, quiz, défis ou réglages.')+'</p>')
   +(p.set?'<p>'+fmt('Les réglages de l\'autre appareil, plus récents, seront aussi repris (ville, niveau, affichage).')+'</p>':'')
   +'<p class="mut">'+fmt('Rien n\'est perdu : pour chaque élément, la fusion garde le plus récent des deux appareils.')+'</p>'+act(true,'Fusionner')+'</section>';
}
function vSync(r){
  if(r.code&&SY.got!==r.code){SY.got=r.code;syCheck(r.code)}
  if(INCL&&DLS===undefined){DLS=null;try{const c=window.claude;if(c&&typeof c.use==='function')c.use('downloads').then(d=>{DLS=d||null;if(DLS&&cur.v==='synchro')render()},()=>{})}catch(e){}}
  syMake();
  const lg=syLog(),acc=R.ready&&!R.ro,nj=syN(S,'jr'),ready=!!SY.code&&!SY.busy,dis=ready?'':' disabled';
  const where=acc?'Dans Claude, ta progression est enregistrée sur ton compte : elle suit déjà tes appareils, sans rien faire. Le code sert à la passer vers la version installée de l\'application, ou l\'inverse.'
   :'Ta progression est enregistrée sur cet appareil. Pour la retrouver sur ton téléphone ou ton ordinateur, envoie-la '+(INCL?'avec un code ou un fichier':'avec un lien, un code ou un fichier')+' : pas de compte, et rien ne passe par un serveur d\'Iqra\'.';
  const seen=[lg.out?'dernier envoi le '+syWhen(lg.out):'',lg.in?'dernière réception le '+syWhen(lg.in):''].filter(Boolean).join(' ; ');
  const steps=INCL?[['Sur l\'appareil où tu as avancé','Ouvre « Mes appareils » et appuie sur « Copier le code »'+(DLS?' ou « Enregistrer un fichier »':'')+'.'],['Envoie-le-toi','Par un message ou un e-mail à toi-même.'],['Sur l\'autre appareil','Colle le code dans « Recevoir sur cet appareil », vérifie ce qui change, puis appuie sur « Fusionner ».']]
   :[['Sur l\'appareil où tu as avancé','Ouvre « Mes appareils » et appuie sur « '+(navigator.share?'Envoyer le lien':'Copier le lien')+' ».'],['Envoie-le-toi','Par un message, un e-mail ou AirDrop.'],['Sur l\'autre appareil','Ouvre le lien : Iqra\' te montre ce qui va changer. Appuie sur « Fusionner ».']];
  return head('مُزَامَنَة','Mes appareils','Retrouve ta progression sur ton téléphone et ton ordinateur, sans compte : c\'est toi qui la transportes.')
   +'<div class="wrap mod gl">'+(SY.prev||SY.err?syPrevCard():'')
   +'<section class="card syst"><p class="cat">Où est ta progression\u00a0?</p><p>'+fmt(where)+'</p>'+(seen?'<p class="mut">'+fmt(cap(seen)+'.')+'</p>':'')+'</section>'
   +'<h2 class="bh">Envoyer depuis cet appareil</h2><section class="card sysend"><p>'+fmt('Ce qui part : '+sySum(S,!SY.jr)+'.')+'</p>'
   +(nj?'<label class="syjr"><input type="checkbox" id="syjr"'+(SY.jr?' checked':'')+'><span>'+fmt('Inclure mon journal privé ('+pl(nj,'note')+')')+'</span></label>':'')
   +'<div class="acts">'+(INCL?'':'<button class="btn" data-a="sylink"'+dis+'>'+(navigator.share?'Envoyer le lien':'Copier le lien')+'</button>')+'<button class="'+(INCL?'btn':'btn2')+'" data-a="sycopy"'+dis+'>Copier le code</button>'+(!INCL||DLS?'<button class="btn2" data-a="syout">Enregistrer un fichier</button>':'')+'</div>'
   +(SY.show&&SY.code?'<label class="vh" for="sycode">Code de synchronisation</label><textarea id="sycode" class="inp sycode" rows="3" readonly>'+esc(SY.code)+'</textarea>':'')
   +'<p class="mut">'+fmt('Ce code contient ta progression : envoie-le seulement à toi-même.')+'</p></section>'
   +'<h2 class="bh">Recevoir sur cet appareil</h2><section class="card syrecv"><label for="syin"><b>Colle ici le code'+(INCL?'':' ou le lien')+'</b></label><textarea id="syin" class="inp" rows="3" spellcheck="false" autocomplete="off" placeholder="IQ1.…">'+esc(SY.inp)+'</textarea>'
   +'<div class="acts"><button class="btn" data-a="syck">Vérifier</button><label class="btn2 syfl"><input type="file" id="syfile" class="syfi" accept=".json,application/json,text/plain"><span>Choisir un fichier</span></label></div></section>'
   +'<h2 class="bh">Comment faire</h2><ol class="steps">'+steps.map(([h,x])=>'<li><b>'+fmt(h)+'</b><span>'+fmt(x)+'</span></li>').join('')+'</ol>'
   +'<div class="note">'+fmt('Pour que tes deux appareils soient pareils, fais-le dans les deux sens. Seule une remise à zéro l\'emporte sur ce qui a été fait avant elle.')+'</div></div>';
}
function syApply(){
  const p=SY.prev;if(!p||!p.m)return;
  S=p.m;commit();syMark('in');
  const k=p.kind;SY.prev=null;SY.imp=null;SY.inp='';
  if(/^#synchro=/.test(location.hash))try{history.replaceState(null,'','#synchro')}catch(e){}
  render();burst();toast(k==='reset'?'Progression remplacée.':'Progression fusionnée.');
}
document.addEventListener('change',e=>{
  const t=e.target;if(!t)return;
  if(t.id==='syjr'){SY.jr=t.checked;render();return}
  if(t.id==='syfile'){const f=t.files&&t.files[0];if(!f)return;if(f.size>6e6){SY.err=syErr(new Error('trop long'));SY.prev=null;render();return}f.text().then(syCheck).catch(()=>{SY.err=syErr(null);render()})}
});
document.addEventListener('input',e=>{if(e.target&&e.target.id==='syin')SY.inp=e.target.value});
/* ---------- l'espace érudit : les volumes ouverts (sciences du Coran, du hadith, fondements du fiqh, histoire, croyance) ---------- */
MI.shelf=ic('<path d="M3 20.5h18"/><rect x="4.5" y="6.5" width="3.4" height="14" rx=".7"/><rect x="9.1" y="3.5" width="3.4" height="17" rx=".7"/><path d="M14.4 7.4l3.2-.9 3.5 13.1-3.2.9z"/>');
const SCSRC={coran:'Leçons rédigées par l\'application d\'après les ouvrages classiques des sciences du Coran (az-Zarkachî, as-Souyoûtî) et les recueils de hadiths, à relire avec un imam ou un enseignant. Versets : traduction de Muhammad Hamidullah.',
 hadith:'Leçons rédigées par l\'application d\'après les ouvrages classiques des sciences du hadith (Ibn as-Salâh, Ibn Hajar) et les recueils eux-mêmes, à relire avec un imam ou un enseignant. Numérotation des hadiths : celle de sunnah.com.',
 fiqh:'Leçons rédigées par l\'application d\'après les ouvrages classiques des fondements du fiqh (ach-Châfi\'î, al-Ghazâlî, Ibn Qudâma, ach-Châtibî) et ceux des quatre écoles, à relire avec un imam ou un enseignant, idéalement de ton école. Versets : traduction de Muhammad Hamidullah ; hadiths : numérotation de sunnah.com.',
 histoire:'Leçons rédigées par l\'application d\'après les historiens classiques (at-Tabarî, Ibn Kathîr, Ibn Khaldoûn) et des synthèses récentes, à relire avec un imam ou un enseignant. Les dates de l\'ère commune sont parfois approchées. Versets : traduction de Muhammad Hamidullah ; hadiths : numérotation de sunnah.com.',
 croyance:'Leçons rédigées par l\'application d\'après le Coran, la Sunna et les grands textes de la croyance sunnite (at-Tahâwî et ses commentateurs, al-Bayhaqî, al-Ghazâlî, Ibn Taymiyya), à relire avec un imam ou un enseignant. Les divergences entre écoles sont présentées sans être tranchées. Versets : traduction de Muhammad Hamidullah ; hadiths : numérotation de sunnah.com.'};
const SCI={coran:'book',hadith:'quote',fiqh:'fiqh',histoire:'sira',croyance:'lamp'};
const SCK=()=>Object.keys((D.meta&&D.meta.sc)||{}).filter(c=>SCL(c).length);
const SCL=c=>(D.scc&&D.scc[c])||[];
const SCT=c=>D.meta.sc[c].t;
const scDone=c=>SCL(c).filter(l=>isOn(S.sc,c+'-'+l.id)).length;
const scNext=c=>SCL(c).find(l=>!isOn(S.sc,c+'-'+l.id));
const scTot=()=>SCK().reduce((a,c)=>a+SCL(c).length,0);
const scAll=()=>SCK().reduce((a,c)=>a+scDone(c),0);
const scSub=c=>{const n=scDone(c),N=SCL(c).length;return n?pl(n,'leçon terminée','leçons terminées')+' sur '+N:esc(D.meta.sc[c].tag)+'\u00a0·\u00a0'+N+' leçons'};
const scDe=c=>{const t=SCT(c);if(D.meta.sc[c].de)return D.meta.sc[c].de;return/^Les /.test(t)?t.replace(/^Les /,'des '):/^L'/.test(t)?'de l\''+t.slice(2):'de '+t};
const NUMW=['Aucun','Un','Deux','Trois','Quatre','Cinq','Six','Sept','Huit'];
/* la leçon à reprendre : dans le cours ouvert en dernier, sinon dans l'ordre des volumes */
function scResume(){
  let lc=null,lt=0;for(const[k,v]of Object.entries(S.sc||{})){const t=Math.abs(v);if(t>lt&&D.sci[k]){lt=t;lc=D.sci[k].c}}
  for(const c of lc?[lc,...SCK().filter(x=>x!==lc)]:SCK()){const l=scNext(c);if(l)return{c,l,started:lt>0}}
  return null;
}
/* l'étagère : les volumes ouverts sont reliés, les autres en préparation ; les dos se lisent de bas en haut, comme en librairie */
function erShelf(){
  const HV=[100,95,92,97,90,94],H=[91,85,96,88,82,93];
  const vol=(c,i)=>{const N=SCL(c).length,n=scDone(c);return'<a class="spine" href="#sciences-'+c+'" style="--h:'+HV[i%HV.length]+'%;--p:'+(N?(n/N).toFixed(3):0)+'" aria-label="'+esc(SCT(c)+', '+n+' leçons terminées sur '+N)+'"><b>'+esc(D.meta.sc[c].spine)+'</b><small>'+n+'/'+N+'</small></a>'};
  return'<div class="shelf">'+SCK().map(vol).join('')
   +D.meta.erudit.soon.map(([t],i)=>'<span class="spine soon" style="--h:'+H[i%H.length]+'%" role="img" aria-label="'+esc(t+', en préparation')+'"><b>'+esc(t)+'</b></span>').join('')+'</div>';
}
function vErudit(){
  const E=D.meta.erudit,K=SCK(),r=scResume(),k=E.soon.length;
  return head('طَلَبُ العِلْم','L\'espace érudit','Les sciences que les savants ont bâties autour du Coran et de la Sunna.','<p class="pill">'+pl(scAll(),'leçon terminée','leçons terminées')+' sur '+scTot()+'</p>')
   +'<div class="wrap stack"><section class="card ers"><h2 class="vh">Les volumes de l\'espace érudit</h2>'+erShelf()
   +'<p class="src">'+fmt((K.length===1?'Un volume est ouvert.':(NUMW[K.length]||K.length)+' volumes sont ouverts.')+(k?' Les '+k+' autres sont en préparation.':''))+'</p>'
   +(r?'<div class="acts"><a class="btn" href="#sciences-'+r.c+'-'+r.l.id+'">'+fmt(r.started?'Continuer : '+r.l.t:'Commencer la première leçon')+'</a></div>':'')+'</section>'
   +'<div class="list" style="padding-top:0">'+K.map(c=>row('sciences-'+c,MI[SCI[c]]||MI.book,SCT(c),scSub(c))).join('')+(D.fq&&D.fq.length&&SCL('fiqh').length?row('fiqh-compare',MI.scale,'Le fiqh comparé','Les quatre écoles côte à côte, question par question'):'')+'</div>'
   +'<section class="card">'+E.intro.map(blk).join('')+'</section>'
   +'<h2 class="sec">Déjà dans Iqra\'</h2><div class="list" style="padding-top:6px">'+row('tafsir',MI.tafsir,'Le tafsir des sourates',tfSub())+row('hadiths',MI.quote,'Les 40 hadiths de Nawawî',pcount(S.hd)+' lus sur 42')+row('arabe',MI.gram,'Comprendre l\'arabe du Coran',pcount(S.gr)+' leçons terminées sur '+NG())+fqRow()+siraRow()+'</div>'
   +(k?'<h2 class="sec">En préparation</h2><section class="card"><ul class="dots">'+E.soon.map(([t,x])=>'<li><b>'+fmt(t)+'</b>\u00a0: '+fmt(x)+'</li>').join('')+'</ul></section>':'')+'</div>';
}
function vScList(c){
  const M=D.meta.sc[c],L=SCL(c),n=scDone(c),nx=scNext(c);
  return head(M.ar,M.t,M.sub,'<p class="pill">'+pl(n,'leçon terminée','leçons terminées')+' sur '+L.length+'</p>')
   +'<div class="wrap"><div class="acts" style="margin:18px 0 6px">'+(nx?'<a class="btn" href="#sciences-'+c+'-'+nx.id+'">'+(n?'Continuer : leçon '+nx.n:'Commencer la leçon 1')+'</a>':'<a class="btn2" href="#sciences-'+c+'-'+L[0].id+'">Relire depuis le début</a>')+'<a class="btn2" href="#erudit">L\'espace érudit</a></div>'
   +'<p class="mut">'+fmt(M.intro)+'</p>'
   +(M.frise?frise(M,c):'')
   +(M.also&&M.also.length?'<h2 class="sec">Avec ce cours</h2><div class="list" style="padding-top:6px">'+M.also.map(([h,t,s])=>row(h,({'fiqh-compare':MI.scale,fiqh:MI.fiqh,sira:MI.sira,compagnons:MI.comp,'module-foi':MI.star,noms:MI.names})[h]||MI.book,t,fmt(s))).join('')+'</div>':'')
   +M.units.map((u,i)=>'<h2 class="sec">'+esc(u)+'</h2><div class="list" style="padding-top:6px">'+L.filter(l=>l.u===i).map(l=>{const on=isOn(S.sc,c+'-'+l.id);return nrow('sciences-'+c+'-'+l.id,l.n,l.t,fmt(l.sub),on,'terminée')}).join('')+'</div>').join('')
   +'<p class="src">'+fmt(SCSRC[c]||'')+'</p></div>';
}
/* une chaîne de transmission : des personnes reliées par les mots de la transmission, jusqu'au Prophète ﷺ */
const ISL='<svg class="ilk" viewBox="0 0 24 24" aria-hidden="true"><g transform="rotate(-45 12 12)"><rect x="2.5" y="8" width="11" height="8" rx="4"/><rect x="10.5" y="8" width="11" height="8" rx="4"/></g></svg>';   /* un maillon */
function isnadHTML(b){
  return'<figure class="isn" aria-label="'+esc(b.aria)+'"><figcaption>'+fmt(b.cap)+'</figcaption><ol>'
   +b.items.map((x,i)=>x.f?'<li class="if">'+ISL+'<span class="ar" lang="ar" dir="rtl">'+esc(x.f.ar)+'</span><i>'+esc(x.f.tr)+'</i><span>'+fmt(x.f.x)+'</span></li>'
     :'<li class="ip'+(i===0?' au':'')+(x.p?' pr':'')+'"><b>'+fmt(x.n)+'</b>'+(x.d?'<small>'+fmt(x.d)+'</small>':'')+'</li>').join('')
   +'</ol><div class="im"><p class="cat">Le texte (matn)</p><p>'+fmt(b.m)+'</p><a class="lnk" href="#'+esc(b.go)+'">'+fmt(b.gol)+' ›</a></div><p class="src">'+fmt(b.ref)+'</p></figure>';
}
function vScOne(r){
  const c=r.c,l=D.sci[c+'-'+r.id],L=SCL(c),key=c+'-'+l.id,on=isOn(S.sc,key),pv=L[l.n-2],nx=L[l.n],M=D.meta.sc[c];
  const body=l.b.map(b=>b.t==='isnad'?isnadHTML(b):b.t==='wasat'?wasatHTML(b):(b.t==='cards'?'<h2 class="bh">Les mots à retenir</h2>':'')+blk(b)).join('');
  return head(l.ar,l.t,'Leçon '+l.n+' sur '+L.length+'\u00a0·\u00a0'+M.units[l.u])+'<div class="wrap mod gl scl">'+body
   +'<section class="card keepc"><h2 class="h3">Ce qu\'il faut retenir</h2>'+dots(l.keep)+'</section>'
   +gQuiz({n:'sc-'+key,qz:l.qz})
   +'<button class="btn wide'+(on?' ok':'')+'" data-a="sc" data-id="'+esc(key)+'" aria-pressed="'+on+'">'+(on?I.check+'Leçon terminée':'J\'ai terminé cette leçon')+'</button>'
   +(l.more&&l.more.length?'<h2 class="bh">Pour aller plus loin</h2><p class="cpch">'+l.more.map(([h,x])=>'<a href="#'+esc(h)+'">'+fmt(x)+'</a>').join('')+'</p>':'')
   +pnav(pv?['sciences-'+c+'-'+pv.id,'Leçon '+pv.n,pv.t]:['sciences-'+c,'Sommaire',M.spine],nx?['sciences-'+c+'-'+nx.id,'Leçon '+nx.n,nx.t]:['sciences-'+c,'Sommaire',M.spine])
   +'<p class="src" style="margin-top:18px">'+fmt(SCSRC[c]||'')+'</p></div>';
}
/* l'accueil des niveaux Étudier et Rechercher : la leçon à reprendre */
function scTick(id){
  const x=D.sci&&D.sci[id];if(!x)return;
  const on=isOn(S.sc,id),now=Date.now();S.sc=S.sc||{};S.sc[id]=on?-now:now;commit();render();
  if(!on){const N=SCL(x.c).length;toast(scDone(x.c)===N?'Les '+N+' leçons '+scDe(x.c)+' sont terminées, mâ châ\' Allâh !':'Leçon terminée.')}
}
/* le fiqh comparé : les questions du fiqh de ton école, les quatre écoles côte à côte.
   Sur chaque ligne, une case par école dans l'ordre des imams ; même couleur, même réponse. */
function fqGrp(q){
  const lab=FQK.map(k=>(q.pos[k]||[''])[0]);
  const u=[...new Set(lab)].map(l=>({l,n:lab.filter(x=>x===l).length,i:lab.indexOf(l)})).sort((a,b)=>b.n-a.n||a.i-b.i);
  return lab.map(l=>u.findIndex(x=>x.l===l));
}
function fqPat(g){const n=[0,0,0,0];g.forEach(x=>n[x]++);return{'4':'Les quatre écoles d\'accord','31':'Trois écoles d\'un même avis, une à part','22':'Deux avis, deux écoles chacun','211':'Trois avis','1111':'Quatre avis'}[n.filter(Boolean).join('')]||''}
function vFqCmp(){
  const me=mdh(),gs=D.meta.fqGroups||[];
  const hdr='<div class="cmh" aria-hidden="true"><span></span><span class="cmg">'+FQK.map(k=>'<i'+(k===me?' class="me"':'')+'>'+esc(fqS(k).adj)+'</i>').join('')+'</span><span class="cmc"></span></div>';
  const item=q=>{const G=fqGrp(q);return'<details class="cmr"><summary><span class="cmt"><b>'+fmt(q.t)+'</b><small>'+fmt(fqPat(G))+'</small></span><span class="cmg" aria-hidden="true">'+FQK.map((k,i)=>'<i class="cg'+G[i]+(k===me?' me':'')+'"></i>').join('')+'</span><span class="cmc">'+I.chev+'</span></summary>'
    +'<ul class="cml">'+FQK.map((k,i)=>'<li><i class="cg'+G[i]+'" aria-hidden="true"></i><span><b>'+fmt('École '+fqS(k).adj+(k===me?' (ton école)':''))+'</b>'+fmt(q.pos[k][0])+'</span></li>').join('')+'</ul>'
    +'<a class="lnk" href="#fiqh-'+q.id+'">D\'où vient la différence\u00a0? ›</a></details>'};
  return head('الفِقْهُ المُقَارَن','Le fiqh comparé',NFQ()+' questions où les écoles diffèrent, les quatre avis côte à côte.','<p class="pill">'+(me?'Ton école : '+fqS(me).adj:'Aucune école choisie')+'</p>')
   +'<div class="wrap"><section class="card cmleg"><p>'+fmt('Chaque ligne montre les quatre écoles, dans l\'ordre de leurs imams : hanafite, malikite, chaféite, hanbalite. Deux cases de même couleur : la même réponse. Touche une question pour lire les avis.')+'</p>'
   +(me?'':'<p><a class="lnk" href="#fiqh">Choisir mon école</a> pour la repérer dans le tableau.</p>')+'</section>'
   +gs.map(([g])=>'<h2 class="sec">'+esc(g)+'</h2>'+hdr+'<div class="cmlist">'+D.fq.filter(q=>q.grp===g).map(item).join('')+'</div>').join('')
   +(SCL('fiqh').length?'<div class="list" style="padding-top:22px">'+row('sciences-fiqh-divergences',MI.shelf,'Pourquoi les savants divergent','Une leçon des fondements du fiqh')+row('fiqh',MI.fiqh,'Le fiqh de ton école','Chaque question en détail, avec ses preuves')+'</div>':'')
   +'<p class="src">'+fmt(FQSRC)+'</p></div>';
}
/* la frise des dynasties : une ligne par dynastie, sa barre sur l'axe des siècles (600 à 1950) ; la couleur dit la région,
   le trait du soleil marque l'hégire. Chaque ligne mène à la leçon qui en parle. */
function frise(M,c){
  const A=600,W=1950-A,pc=y=>((y-A)/W*100).toFixed(3)+'%';
  return'<section class="frz"><h2 class="sec">La frise des dynasties</h2>'
   +'<p class="frl" aria-hidden="true">'+M.regions.map((r,i)=>'<span><i class="cg'+i+'"></i>'+esc(r)+'</span>').join('')+'</p>'
   +'<div class="frh" aria-hidden="true"><span></span><span class="frt">'+[800,1100,1400,1700].map(y=>'<b style="left:'+pc(y)+'">'+y+'</b>').join('')+'</span></div>'
   +'<ol class="frs">'+M.frise.map(([n,a,b,r,id,va,vb])=>'<li><a href="#sciences-'+c+'-'+esc(id)+'"><span class="frn"><b>'+fmt(n)+'</b><small>'+(va?'vers ':'')+a+'\u2009–\u2009'+(vb?'vers ':'')+b+'</small></span><span class="frt" aria-hidden="true"><i class="cg'+r+'" style="left:'+pc(a)+';width:'+((b-a)/W*100).toFixed(3)+'%"></i></span></a></li>').join('')+'</ol>'
   +'<p class="src">'+fmt(M.friseNote)+'</p></section>';
}
/* le juste milieu : pour chaque question, les deux excès de part et d'autre, la position des savants sunnites au centre */
function wasatHTML(b){
  const side=(x,m)=>'<li class="'+(m?'wsm':'wse')+'">'+(m?'<span class="vh">Le juste milieu : </span>':'')+'<b>'+fmt(x.n)+'</b><span class="ar" lang="ar" dir="rtl">'+esc(x.ar)+'</span><small>'+fmt(x.x)+'</small></li>';
  return'<figure class="wst"><figcaption>'+fmt(b.cap)+'</figcaption>'+b.rows.map(r=>'<div class="wsr"><p class="wsq">'+fmt(r.q)+'</p><ol class="wsl">'+side(r.l)+side(r.m,1)+side(r.r)+'</ol></div>').join('')+'</figure>';
}
/* ---------- profil ---------- */
const BADGES=[
 ['Premier pas','Valider le jour 1',()=>!!S.done[1]],['Fondations','Lire les 16 modules d\'Apprendre',()=>pcount(S.md)>=D.modules.length],['Une semaine','Valider 7 jours',()=>nDone()>=7],['Mi-parcours','Valider 15 jours',()=>nDone()>=15],['Parcours complet','Valider les 30 jours',()=>nDone()>=30],
 ['Régularité','7 jours d\'affilée',()=>bestStreak()>=7],['Al-Fâtiha','La connaître par cœur',()=>isOn(S.memo,'1')],['Les protectrices','Al-Ikhlâs, Al-Falaq, An-Nâs',()=>['112','113','114'].every(k=>isOn(S.memo,k))],
 ['Cinq sourates','Cinq sourates par cœur',()=>memoCount()>=5],['Lecteur','8/10 au quiz des lettres',()=>(S.quiz.lettres||0)>=8],['Les bases','12/14 au quiz des bases',()=>(S.quiz.bases||0)>=12],
 ['Premier juz\'','Lire un juz\' du Coran',()=>pcount(S.juz)>=1],['Khatm','Lire les 30 juz\'',()=>pcount(S.juz)>=30],['Quarante hadiths','Lire les 42 hadiths de Nawawî',()=>pcount(S.hd)>=42],['Vocabulaire','Maîtriser 50 mots du Coran',()=>vknown()>=50],['Ramadan','Lire les 30 jours du parcours du Ramadan',()=>rmRead()>=30],['Beaux noms','Connaître les 99 noms de Dieu',()=>pcount(S.nm)>=NNM()],['Prophètes','Lire les 24 histoires des prophètes',()=>pcount(S.pp)>=NPP()],['Bon comportement','Lire les 25 fiches du bon comportement',()=>D.akh.length>0&&pcount(S.ak)>=NAK()],['Bienvenue','Faire les actions du parcours du nouveau musulman',()=>NU().length>0&&nuDone()>=nuTot()],['Compagnons','Lire les 24 portraits des compagnons',()=>pcount(S.cp)>=NCP()],['Sîra','Lire les 24 épisodes de la sîra',()=>pcount(S.si)>=NS()],['Exégèse','Lire le tafsir des 16 sourates',()=>tfRead()>=tfList().length],['Grammaire','Terminer le cours d\'arabe',()=>pcount(S.gr)>=NG()],['Sciences du Coran','Terminer le cours des sciences du Coran',()=>SCL('coran').length>0&&scDone('coran')>=SCL('coran').length],['Sciences du hadith','Terminer le cours des sciences du hadith',()=>SCL('hadith').length>0&&scDone('hadith')>=SCL('hadith').length],['Fondements du fiqh','Terminer le cours des fondements du fiqh',()=>SCL('fiqh').length>0&&scDone('fiqh')>=SCL('fiqh').length],['Histoire de l\'islam','Terminer le cours d\'histoire de l\'islam',()=>SCL('histoire').length>0&&scDone('histoire')>=SCL('histoire').length],['Croyance et pensée','Terminer le cours de la croyance et de la pensée',()=>SCL('croyance').length>0&&scDone('croyance')>=SCL('croyance').length],['Fidélité','Réviser une sourate apprise',()=>Object.values(S.mr||{}).some(e=>e&&e.b>=1)]];
let BSEL=null,BIP=null,HCX=null;   /* l'étoile touchée, l'invite d'installation, l'état du Coran hors connexion */
/* les étapes franchies : un ciel où s'allume une étoile par badge */
function badgeSky(){
  const B=BADGES.map(b=>[b[0],b[1],!!b[2]()]),n=B.filter(b=>b[2]).length,c=7,l=Math.ceil(B.length/c);let s=23;const rnd=()=>(s=(s*16807)%2147483647)/2147483647-.5;
  const i0=BSEL!=null?BSEL:Math.max(0,B.findIndex(b=>!b[2])),x=B[i0];
  return'<section class="card ciel"><h2>Ton ciel</h2><p>'+fmt(n?pl(n,'étoile allumée','étoiles allumées')+' sur '+B.length+'.':'Une étoile s\'allume à chaque étape franchie.')+'</p><div class="badges" style="--l:'+l+'">'
   +B.map((b,i)=>'<button class="badge'+(b[2]?'':' off')+(i===i0?' sel':'')+'" data-a="bsel" data-i="'+i+'" aria-pressed="'+(i===i0)+'" style="left:'+((i%c+.5+rnd()*.42)/c*100).toFixed(1)+'%;top:'+((Math.floor(i/c)+.5+rnd()*.46)/l*100).toFixed(1)+'%"><b class="vh">'+fmt(b[0])+'</b><small class="vh"> '+fmt(b[1]+(b[2]?', obtenu':''))+'</small></button>').join('')
   +'</div><p class="bcap" role="status"><b>'+fmt((BSEL==null&&!x[2]?'Prochaine étoile : ':'')+x[0])+'</b> '+fmt(x[1])+(x[2]?'\u00a0·\u00a0obtenu':'')+'</p>'
   +'<details class="bls"><summary>Toutes les étoiles</summary><ul>'+B.map(b=>'<li'+(b[2]?' class="on"':'')+'><b>'+fmt(b[0])+'</b> '+fmt(b[1])+'</li>').join('')+'</ul></details></section>';
}
/* installer l'application : le navigateur le propose (Android, ordinateur) ; sur iPhone, le chemin à suivre */
const pose=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
function instCard(){
  if(INCL||pose()||!(BIP||IOS))return'';
  return'<section class="card"><h2 class="h3">Installer Iqra\'</h2><p>'+fmt(IOS?'Sur iPhone ou iPad, touche **Partager** dans Safari, puis **Sur l\'écran d\'accueil** : Iqra\' s\'ouvre alors comme une application, même sans connexion.':'Ajoute Iqra\' à ton écran d\'accueil : elle s\'ouvre comme une application, même sans connexion.')+'</p>'+(BIP?'<div class="acts"><button class="btn" data-a="inst">Installer</button></div>':'')+'</section>';
}
/* le Coran entier gardé sur l'appareil (site installé seulement) */
function offSet(){
  if(INCL||!('serviceWorker' in navigator)||!navigator.serviceWorker.controller)return'';
  if(HCX===null){HCX=0;try{caches.match(EDC(114)).then(r=>r&&caches.match(EDC(57))).then(r=>{if(r){HCX=2;if(cur.v==='progres')render()}})}catch(e){}}
  return'<div class="set"><span><b>Lire hors connexion</b><small id="offs">'+(HCX===2?'Le Coran entier est sur cet appareil.':HCX===1?'Téléchargement : '+Object.keys(Q2).length+' sourates sur 114…':'Garder les 114 sourates sur cet appareil (environ 3 Mo).')+'</small></span>'+(HCX?'':'<button class="btn2" data-a="off">Télécharger</button>')+'</div>';
}
function vProg(){
  const nd=nDone(),st=streak(),bs=bestStreak(),nm=memoCount(),nl=Object.keys(S.seen).length,nj=pcount(S.juz),nq=Object.keys(S.quiz).length,lv=LV(),L=S.set.loc;
  const stat=(v,l)=>'<div class="stat"><b>'+v+'</b><small>'+l+'</small></div>';
  const sw=(k,t,sub)=>'<div class="set"><span><b>'+t+'</b>'+(sub?'<small>'+fmt(sub)+'</small>':'')+'</span><button class="sw" role="switch" data-a="sw" data-k="'+k+'" aria-checked="'+!!S.set[k]+'" aria-label="'+esc(t)+'"></button></div>';
  const seg=(a,t,o,v,sub)=>'<div class="set'+(sub===0?' col':'')+'"><span><b>'+t+'</b></span><div class="seg" role="group" aria-label="'+esc(t)+'">'+o.map(([x,l,al])=>'<button data-a="'+a+'" data-v="'+x+'"'+(al?' aria-label="'+al+'"':'')+' aria-pressed="'+(v===x)+'">'+l+'</button>').join('')+'</div></div>';
  const ok=R.ready&&!R.ro;
  return'<section class="band pagehead"><div class="wrap"><div class="pg"><div><h1>Ton profil</h1><p>'+fmt(lv?'Niveau **'+D.meta.levels[lv-1].name+'**. '+(nd?pl(nd,'jour validé','jours validés')+' sur 30 dans le parcours.':''):'Choisis ton niveau pour personnaliser l\'application.')+'</p></div>'+rosette30(nd)+'</div></div></section>'
   +'<div class="wrap stack"><div class="stats">'+stat(st,st>1?'jours d\'affilée':'jour d\'affilée')+stat(bs,'meilleure série')+stat(nm,nm>1?'sourates par cœur':'sourate par cœur')+stat(nj,'juz\' lus sur 30')+stat(nl,nl>1?'lettres découvertes':'lettre découverte')+stat(nq,nq>1?'quiz terminés':'quiz terminé')+'</div>'
   +badgeSky()
   +'<div class="list" style="padding-top:0">'+row('niveau',MI.layers,'Ton niveau : '+(lv?D.meta.levels[lv-1].name:'à choisir'),'Changer de niveau, sans perdre ta progression')+row('journal',MI.pen,'Mon journal','Tes notes, privées')+row('synchro',MI.sync,'Mes appareils',ok?'Ta progression suit ton compte ; passe-la vers la version installée':'Retrouver ta progression sur un autre appareil')+'</div>'
   +instCard()
   +'<section class="card"><h2 class="h3">Réglages</h2>'
   +seg('ciel','Couleurs',[['auto','Selon l\'heure'],['jour','Claires'],['nuit','Sombres']],S.set.ciel||'auto',0)
   +seg('tz','Taille du texte',[[1,'A'],[1.1,'A','Plus grand'],[1.2,'A','Très grand']],S.set.tz||1).replace('class="seg"','class="seg sza"')
   +seg('arz','Taille du texte arabe',[[1,'أ'],[1.2,'أ','Plus grand'],[1.4,'أ','Très grand']],S.set.arz).replace('class="seg"','class="seg sza ara"')
   +sw('ph','Afficher la phonétique','La prononciation en lettres latines, sous le texte arabe.')+sw('fr','Afficher le sens simplifié','La reformulation en français simple, dans les sourates à apprendre.')+sw('tr','Afficher la traduction','La traduction de Muhammad Hamidullah, dans le Coran complet.')+'<div class="set"><span><b>Récitateur</b><small>'+fmt(INCL?'Pour écouter le Coran dans la version installée de l\'application.':recOf()[3])+'</small></span>'+recSel()+'</div><div class="set"><span><b>École juridique</b><small>'+fmt('Son avis s\'affiche en premier dans « Le fiqh de ton école ».')+'</small></span>'+mdhSel()+'</div>'+sw('free','Mode libre','Ouvre les 30 jours du parcours sans attendre le lendemain.')
   +'<div class="set"><span><b>Horaires de prière</b><small>'+fmt(L?cityName(L)+'\u00a0·\u00a0'+meth().t:'Aucune ville choisie')+'</small></span><a class="btn2" href="#ville">'+(L?'Modifier':'Choisir')+'</a></div>'+offSet()+'</section>'
   +'<section class="card"><h2 class="h3">À propos et sources</h2>'+D.meta.about.map(p=>'<p>'+fmt(p)+'</p>').join('')+'<p class="liens"><a href="https://tanzil.net">tanzil.net</a><a href="https://quranenc.com/fr/home">quranenc.com</a><a href="https://sunnah.com">sunnah.com</a><a href="https://github.com/batoulapps/adhan-js">adhan</a><a href="https://www.geonames.org">geonames.org</a></p><p class="src">'+fmt(ok?'Ta progression est enregistrée sur ton compte : tu la retrouves sur tous tes appareils.':'Ta progression est enregistrée sur cet appareil. Pour la retrouver ailleurs, ouvre « Mes appareils ».')+'</p>'+(INCL?'':'<div class="acts">'+shBtn('app')+'</div>')+'</section>'
   +'<button class="btn2 danger wide" data-a="reset">Réinitialiser ma progression</button></div>';
}

/* ---------- routeur ---------- */
const TOP=['aujourdhui','apprendre','coran','pratique','progres','questions'];
const VIEWS={aujourdhui:vToday,chercher:vChercher,parcours:()=>vPath(false),jour:vDay,apprendre:vLearn,module:vModule,coran:vCoran,sourate:vSurah,lecture:vLecture,recherche:vSearch,plan:vPlan,
 lire:vRead,lettre:vLetter,progres:vProg,quiz:vQuiz,pratique:vPratique,ville:vCity,methode:vMethod,qibla:vQibla,invocations:vAdhkarList,adhkar:vAdhkar,tasbih:vTasbih,
 journal:vJournal,niveau:vLevel,hadiths:vHadiths,hadith:vHadith,arabe:vGram,gram:vGramLesson,tafsir:vTafsirList,tafsir1:vTafsir,sira:vSira,sira1:vSiraEp,compagnons:vComp,comp1:vCompOne,prophetes:vProph,proph1:vProphOne,noms:vNames,'noms-quiz':vNamesQuiz,nom1:vName,ramadan:vRamadan,mosquees:vMosques,comportement:vAkh,akh1:vAkhOne,fiqh:vFiqh,fq1:vFiqhOne,nouveau:vNu,nu1:vNuOne,hajj:vHj,hj1:vHjOne,synchro:vSync,erudit:vErudit,'sciences-coran':()=>vScList('coran'),'sciences-hadith':()=>vScList('hadith'),'sciences-fiqh':()=>vScList('fiqh'),'fiqh-compare':vFqCmp,'sciences-histoire':()=>vScList('histoire'),'sciences-croyance':()=>vScList('croyance'),sc1:vScOne,rmd:vRamadanDay,vocabulaire:vVocab,'vocabulaire-revision':vVocabRev,revisions:vRevisions,'zakat-calcul':vZakat,bienvenue:vWelcome,questions:()=>vModule({id:'idees-recues'})};
const SIMPLE=['chercher','erudit','sciences-coran','sciences-hadith','sciences-fiqh','fiqh-compare','sciences-histoire','sciences-croyance','synchro','hajj','nouveau','fiqh','comportement','mosquees','ramadan','noms','noms-quiz','prophetes','compagnons','sira','tafsir','arabe','hadiths','vocabulaire','vocabulaire-revision','revisions','zakat-calcul','parcours','recherche','plan','lire','pratique','ville','methode','qibla','invocations','tasbih','journal','niveau','bienvenue','questions'];
let cur={v:'aujourdhui'};
/* d'autres noms pour les mêmes pages */
const ALIAS={accueil:'aujourdhui',profil:'progres',reglages:'progres',prieres:'pratique',horaires:'pratique',recherche_globale:'chercher',alphabet:'lire'};
function parse(){
  let h=location.hash.slice(1),m;h=ALIAS[h]||h;
  {const hh=h.replace(/^synchro%3D/i,'synchro=');if(hh.startsWith('synchro=')&&hh.length>8)return{v:'synchro',code:hh.slice(8)}}
  if(TOP.includes(h)||SIMPLE.includes(h))return{v:h};
  if((m=/^jour-(\d{1,2})$/.exec(h))&&+m[1]>=1&&+m[1]<=30)return{v:'jour',d:+m[1]};
  if((m=/^module-([a-z-]+)$/.exec(h))&&D.mod[m[1]])return{v:'module',id:m[1]};
  if((m=/^question-(\d{1,2})$/.exec(h))&&faqs()[m[1]-1])return{v:'module',id:'idees-recues',q:+m[1]};
  if((m=/^sourate-([a-z0-9]+)$/.exec(h))&&D.sur[m[1]])return{v:'sourate',id:m[1]};
  if((m=/^lecture-(\d{1,3})(?:-(\d{1,3}))?$/.exec(h))&&+m[1]>=1&&+m[1]<=114)return{v:'lecture',n:+m[1],vv:m[2]?Math.min(+m[2],D.sm[+m[1]-1].nv):0};
  if((m=/^lettre-(\d{1,2})$/.exec(h))&&+m[1]>=1&&+m[1]<=28)return{v:'lettre',i:+m[1]};
  if((m=/^quiz-([a-z]+)$/.exec(h))&&QUIZ[m[1]])return{v:'quiz',id:m[1]};
  if((m=/^ramadan-(\d{1,2})$/.exec(h))&&+m[1]>=0&&+m[1]<=31&&D.rmd[+m[1]])return{v:'rmd',n:+m[1]};
  if((m=/^nom-(\d{1,2})$/.exec(h))&&+m[1]>=1&&+m[1]<=D.names.length)return{v:'nom1',n:+m[1]};
  if((m=/^prophete-([a-z]+(?:-[a-z]+)*)$/.exec(h))&&(D.ppi[m[1]]||m[1]==='muhammad'))return{v:'proph1',id:m[1]};
  if((m=/^compagnon-([a-z]+(?:-[a-z]+)*)$/.exec(h))&&D.cpi[m[1]])return{v:'comp1',id:m[1]};
  if((m=/^comportement-([a-z]+(?:-[a-z]+)*)$/.exec(h))&&D.aki&&D.aki[m[1]])return{v:'akh1',id:m[1]};
  if((m=/^fiqh-([a-z]+(?:-[a-z]+)*)$/.exec(h))&&D.fqi&&D.fqi[m[1]])return{v:'fq1',id:m[1]};
  if((m=/^nouveau-([a-z]+(?:-[a-z]+)*)$/.exec(h))&&D.nui&&D.nui[m[1]])return{v:'nu1',id:m[1]};
  if((m=/^hajj-([a-z]+(?:-[a-z]+)*)$/.exec(h))&&D.hji&&D.hji[m[1]])return{v:'hj1',id:m[1]};
  if((m=/^sira-(\d{1,2})$/.exec(h))&&+m[1]>=1&&+m[1]<=D.sira.length)return{v:'sira1',n:+m[1]};
  if((m=/^tafsir-([a-z0-9]+)$/.exec(h))&&D.tafs[m[1]])return{v:'tafsir1',id:m[1]};
  if((m=/^arabe-(\d{1,2})$/.exec(h))&&+m[1]>=1&&+m[1]<=D.gram.length)return{v:'gram',n:+m[1]};
  if((m=/^hadith-(\d{1,2})$/.exec(h))&&+m[1]>=1&&+m[1]<=42)return{v:'hadith',n:+m[1]};
  if((m=/^adhkar-([a-z-]+)$/.exec(h))&&(D.dk[m[1]]||m[1]==='favoris'))return{v:'adhkar',id:m[1]};
  if((m=/^sciences-(coran|hadith|fiqh|histoire|croyance)-([a-z]+(?:-[a-z]+)*)$/.exec(h))&&D.sci&&D.sci[m[1]+'-'+m[2]])return{v:'sc1',c:m[1],id:m[2]};
  return{v:'aujourdhui'};
}
function tabOf(r){
  const v=r.v,l=LV();
  if(v==='jour'||v==='parcours')return l===2?'aujourdhui':'apprendre';
  if(v==='module')return r.id==='idees-recues'&&l===1?'questions':'apprendre';
  if(v==='lire'||v==='lettre'||['nouveau','nu1','fiqh','fq1','comportement','akh1','noms','noms-quiz','nom1','prophetes','proph1','compagnons','comp1','sira','sira1','arabe','gram','hadiths','hadith','vocabulaire','vocabulaire-revision','erudit','sciences-coran','sciences-hadith','sciences-fiqh','fiqh-compare','sciences-histoire','sciences-croyance','sc1'].includes(v))return'apprendre';
  if(v==='revisions'||v==='tafsir'||v==='tafsir1')return'coran';
  if(v==='zakat-calcul')return l===1?'aujourdhui':'pratique';
  if(v==='quiz')return QUIZ[r.id].tab==='lire'?'apprendre':QUIZ[r.id].tab;
  if(['sourate','lecture','recherche','plan'].includes(v))return'coran';
  if(['ramadan','rmd','hajj','hj1'].includes(v))return'pratique';
  if(['ville','methode','qibla','invocations','adhkar','tasbih','mosquees'].includes(v))return l===1?'aujourdhui':'pratique';
  if(['journal','niveau','synchro'].includes(v))return'progres';
  if(v==='bienvenue')return'aujourdhui';
  if(v==='chercher')return'';
  return v;
}
function title(r){
  const T={chercher:'Chercher',erudit:'L\'espace érudit','sciences-coran':'Les sciences du Coran','sciences-hadith':'Les sciences du hadith','sciences-fiqh':'Les fondements du fiqh','fiqh-compare':'Le fiqh comparé','sciences-histoire':'L\'histoire de l\'islam','sciences-croyance':'La croyance et la pensée',synchro:'Mes appareils',parcours:'Le parcours de 30 jours',recherche:'Rechercher',plan:'Le Coran en 30 jours',lire:'Lire l\'arabe',ville:'Ta ville',methode:'Méthode de calcul',qibla:'Qibla',invocations:'Invocations',tasbih:'Tasbîh',journal:'Mon journal',niveau:'Ton niveau',bienvenue:'Bienvenue',ramadan:'Le Ramadan',mosquees:'Mosquées proches',noms:'Les beaux noms','noms-quiz':'Quiz des noms',prophetes:'Les prophètes',compagnons:'Les compagnons',sira:'La sîra',tafsir:'Tafsir',arabe:'L\'arabe du Coran',hadiths:'Les 40 hadiths',vocabulaire:'Vocabulaire du Coran','vocabulaire-revision':'Révision',revisions:'Révisions','zakat-calcul':'Calculer ma zakât',comportement:'Le bon comportement',fiqh:'Le fiqh de ton école',nouveau:'Nouveau musulman',hajj:'Préparer son hajj'};
  if(T[r.v])return T[r.v];
  if(r.v==='jour')return'Jour '+r.d;if(r.v==='module')return D.mod[r.id].t.replace(/ ﷺ/,'');if(r.v==='sourate')return D.sur[r.id].name;
  if(r.v==='lecture')return D.sm[r.n-1].name;if(r.v==='hadith')return'Hadith '+r.n;if(r.v==='gram')return'Leçon '+r.n;if(r.v==='tafsir1')return'Tafsir';if(r.v==='nu1')return D.nui[r.id].t;if(r.v==='sira1')return'Épisode '+r.n;if(r.v==='comp1')return D.cpi[r.id].sn;if(r.v==='rmd')return r.n===0?'Se préparer':r.n===31?'Après le Ramadan':'Jour '+r.n;if(r.v==='nom1')return D.names[r.n-1].tr;if(r.v==='proph1')return r.id==='muhammad'?'Muhammad ﷺ':D.ppi[r.id].name;if(r.v==='adhkar')return r.id==='favoris'?'Mes favoris':D.dk[r.id].t;
  if(r.v==='akh1')return D.aki[r.id].t;
  if(r.v==='fq1')return D.fqi[r.id].t;
  if(r.v==='nu1')return D.nui[r.id].t;
  if(r.v==='hj1')return D.hji[r.id].t;
  if(r.v==='sc1')return D.sci[r.c+'-'+r.id].t;
  if(r.v==='lettre')return'Lettre '+D.letters[r.i-1].name;if(r.v==='quiz')return QUIZ[r.id].t;return'';
}
function tabsHTML(){
  const l=LV(),t=[['aujourdhui','Accueil',TI.home],['apprendre','Apprendre',TI.learn],['coran','Coran',TI.coran],l===1?['questions','Questions',TI.q]:['pratique','Pratique',TI.pray],['progres','Profil',TI.prof]];
  return t.map(([h,lb,i])=>'<a href="#'+h+'" data-t="'+h+'">'+i+lb+'</a>').join('');
}
let TABK='',VU=null;   /* VU : l'ancre de la page affichée */
/* ce que la personne a sous la main survit à un nouveau rendu de la même page : champs remplis, volets ouverts, défilement des bandes, focus */
const CLES=['k','id','n','d','j','v','i','g','s','q','r','sv'];
function repere(e){
  if(e.id)return'#'+CSS.escape(e.id);
  if(e.dataset.a)return'[data-a="'+e.dataset.a+'"]'+CLES.filter(k=>e.dataset[k]!=null).map(k=>'[data-'+k+'='+JSON.stringify(e.dataset[k])+']').join('');
  const h=e.getAttribute('href');return h?'a[href='+JSON.stringify(h)+']':null;
}
function garde(){
  const e=document.activeElement,dans=e&&e!==V&&V.contains(e),rep=dans?repere(e):null,txt=dans&&/^(INPUT|TEXTAREA)$/.test(e.tagName)&&e.selectionStart!=null?[e.selectionStart,e.selectionEnd]:null;
  const val=[...V.querySelectorAll('input[id]:not([type=file]):not([type=checkbox]),textarea[id]')].filter(x=>x.value!==x.defaultValue).map(x=>[x.id,x.value]),ouv=[...V.querySelectorAll('details')].map(x=>x.open),BD='.tools,.hsc,.jmp',bx=[...V.querySelectorAll(BD)].map(x=>x.scrollLeft);
  return()=>{
    for(const[id,v]of val){const x=document.getElementById(id);if(x&&x.value!==v)x.value=v}
    const d=V.querySelectorAll('details');if(d.length===ouv.length)d.forEach((x,k)=>{if(ouv[k])x.open=true});
    const b=V.querySelectorAll(BD);if(b.length===bx.length)b.forEach((x,k)=>{if(bx[k])x.scrollLeft=bx[k]});
    if(rep){let x=null;try{x=V.querySelector(rep)}catch(err){}if(x&&!x.disabled){x.focus({preventScroll:true});if(txt)try{x.setSelectionRange(txt[0],txt[1])}catch(err){}}else V.focus({preventScroll:true})}
  };
}
const vise=sel=>{const e=V.querySelector(sel);if(e){if(!e.matches('a,button,input,textarea,[tabindex]'))e.tabIndex=-1;e.focus({preventScroll:true})}};
function render(){
  if(!D)return;
  SK=skyNow();const RS=document.documentElement;RS.dataset.sky=SK.p;
  const r=cur=parse(),tab=tabOf(r),sub=!TOP.includes(r.v)||(r.v==='questions'&&LV()!==1),ici=location.hash;
  const nav=document.querySelector('.tabs'),k=String(LV());if(TABK!==k){nav.innerHTML=tabsHTML();TABK=k}
  nav.querySelectorAll('a').forEach(a=>{const on=a.dataset.t===tab;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  $('#back').hidden=!sub;$('#brand').hidden=sub;$('#ttl').hidden=!sub;$('#ttl').textContent=sub?title(r):'';$('#loupe').hidden=r.v==='chercher';
  const st=streak();$('#streak').hidden=!st;$('#streakn').textContent=st;
  RS.style.setProperty('--arz',S.set.arz||1);RS.style.setProperty('--tz',S.set.tz||1);
  const rends=VU===ici?garde():null;
  try{V.innerHTML=sep(VIEWS[r.v](r))}catch(e){V.innerHTML='<div class="wrap stack"><section class="card"><h1 class="h2">Oups</h1><p>Cette page n\'a pas pu s\'afficher.</p><a class="btn" href="#aujourdhui">Revenir à l\'accueil</a></section></div>';console.error(e)}
  if(rends)rends();VU=ici;apHi(false);
  {const h=V.querySelector('h1'),t=r.v!=='aujourdhui'&&h?h.textContent.trim():'';document.title=(t?t+' · Iqra\'':'Iqra\', l\'islam pas à pas')}
  {const mt=document.querySelector('meta[name=theme-color]');if(mt)try{mt.content=getComputedStyle($('.top')).backgroundColor}catch(e){}}
  if(PEND&&r.v==='lecture'){const el=document.getElementById('v-'+PEND);if(el){PEND=0;requestAnimationFrame(()=>el.scrollIntoView({block:'start'}))}}
}
/* l'historique : chaque page porte son rang ; en revenant en arrière, on retrouve l'endroit où l'on était */
const POS={};let RANG=0;
try{history.scrollRestoration='manual';RANG=(history.state&&history.state.iqra)||0}catch(e){}
let LAST=location.hash;const TPOS={};   /* la place gardée par onglet */
/* une question fréquente appelée par son adresse : on l'ouvre et on s'y place */
function ouvreQ(r,retour,seul){
  const d=r.q&&document.getElementById('question-'+r.q);if(!d)return false;
  d.open=true;if(!retour)d.scrollIntoView({block:'start'});if(!seul)d.firstElementChild.focus({preventScroll:true});return true;
}
function onRoute(){
  const y=window.scrollY,r=parse(),av=LAST;let retour=false;
  POS[RANG]=y;if(TOP.includes(av.slice(1)))TPOS[av]=y;LAST=location.hash;
  let st=null;try{st=history.state}catch(e){}
  if(st&&typeof st.iqra==='number'){retour=st.iqra<RANG;RANG=st.iqra}else{RANG++;try{history.replaceState({iqra:RANG},'')}catch(e){}}
  if(r.v==='lettre'&&!S.seen[r.i]){S.seen[r.i]=1;commit()}
  if(r.v==='quiz')Qz=null;if(r.v!=='progres')BSEL=null;
  PEND=r.v==='lecture'&&r.vv>1&&!retour?r.vv:0;
  const va=()=>{render();if(!PEND)window.scrollTo(0,retour?POS[RANG]||0:TOP.includes(r.v)?TPOS[LAST]||0:0)};
  passe(va,av,retour).then(()=>{if(ouvreQ(r,retour))return;if(r.v==='chercher'){const i=document.getElementById('chi');if(i&&!retour)i.focus()}else V.focus({preventScroll:true})});
}
/* d'une page à l'autre : fondu, et le mot de la tuile qui devient le mot de la page (et inversement) */
let MOT=null;
function passe(va,av,retour){
  if(!document.startViewTransition||calme()||document.hidden){MOT=null;va();if(!calme()){V.classList.remove('enter');void V.offsetWidth;V.classList.add('enter')}return Promise.resolve()}
  const de=retour?V.querySelector('.pagehead .big'):MOT;MOT=null;if(de)de.style.viewTransitionName='mot';
  const t=document.startViewTransition(()=>{
    va();
    const w=!de?null:retour?[...V.querySelectorAll('.tile')].find(x=>x.getAttribute('href')===av):null,vers=!de?null:retour?w&&w.querySelector('.tmot'):V.querySelector('.pagehead .big');
    if(vers)vers.style.viewTransitionName='mot';
  });
  const fin=()=>V.querySelectorAll('.tmot,.big').forEach(x=>{x.style.viewTransitionName=''});
  t.finished.then(fin,fin);t.ready.catch(()=>{});
  return t.updateCallbackDone.catch(e=>{console.error(e)});
}
addEventListener('hashchange',onRoute);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
setInterval(()=>{let again=false;document.querySelectorAll('.cd[data-t]').forEach(el=>{const ms=+el.dataset.t-Date.now();if(ms<=0)again=true;else el.textContent='dans '+dur(ms)});if(again)render()},30000);
/* au défilement : la rubrique en cours dans Apprendre, la dernière position de lecture du Coran */
let SCT0=0,ZST=null;
/* où est un élément à l'écran ? Avec le réglage « taille du texte » (zoom en CSS), certains navigateurs rendent les positions avant agrandissement : on le mesure une fois */
function agrandi(){
  const z=S.set.tz||1;if(z===1)return 1;
  if(ZST===null){const a=document.createElement('div');a.style.cssText='position:absolute;visibility:hidden;zoom:2';a.innerHTML='<i style="display:block;width:10px;height:10px"></i>';document.body.appendChild(a);ZST=a.firstChild.getBoundingClientRect().width>15;a.remove()}
  return ZST?1:z;
}
function auDefil(){
  SCT0=0;const z=agrandi();
  if(cur.v==='apprendre'){let k=-1;RUB.forEach((_,i)=>{const e=document.getElementById('dg'+i);if(e&&e.getBoundingClientRect().top*z<180)k=i});V.querySelectorAll('.jmp button').forEach((b,i)=>{const on=i===k;if(b.classList.contains('on')!==on){b.classList.toggle('on',on);if(on&&b.parentElement.scrollWidth>b.parentElement.clientWidth)b.parentElement.scrollTo({left:b.offsetLeft-20,behavior:calme()?'auto':'smooth'})}})}
  if(cur.v==='lecture'&&window.scrollY>300){
    const vs=V.querySelectorAll('.vs>.v'),h=162;let a=0,b=vs.length-1;while(a<b){const m=(a+b)>>1;if(vs[m].getBoundingClientRect().bottom*z>h)b=m;else a=m+1}
    if(vs.length){const v=a+1;if(!LU||LU.s!==cur.n||LU.v!==v){LU={s:cur.n,v,t:Date.now()};try{localStorage.setItem('iqra.lr',JSON.stringify(LU))}catch(e){}}}
  }
}
addEventListener('scroll',()=>{if(!SCT0)SCT0=setTimeout(auDefil,160)},{passive:true});

/* ---------- actions ---------- */
let tt;function toast(m){if(/( lue?s?[ .!,]|termin|ajouté|validé|relevé|bravo|mâ châ)/i.test(m))burst();const t=$('#toast');t.textContent=nb(m);t.classList.remove('act');t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2800)}
const dlg=$('#dlg');
const ferme=()=>{if(dlg.close){if(dlg.open)dlg.close()}else dlg.removeAttribute('open')};
const buzz=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
function setLevel(n){
  if(OBA.q1==='nouveau')S.set.nmu=1;S.set.lvl=n;S.set.ph=n<=3;S.set.fr=n<=3;S.set.tr=true;S.set.arz=n>=4?1.2:1;S.st=Date.now();commit();OBA={};OBS=0;TABK='';
  if(location.hash==='#aujourdhui'||!location.hash)render();else location.hash='#aujourdhui';
  window.scrollTo(0,0);toast('Niveau « '+D.meta.levels[n-1].name+' » activé.');
}
function pickCity(c){
  S.set.loc={name:c[0],cc:c[1],lat:c[2],lng:c[3],tz:c[4],label:c[5]||''};
  if(!S.set.pmok&&['FR'].includes(c[1])){S.st=Date.now();commit();location.hash='#methode';toast('Ville enregistrée. Choisis maintenant la méthode de ta mosquée.');return}
  S.st=Date.now();commit();location.hash='#pratique';toast('Ville enregistrée : '+c[0]+'.');
}
function nearest(lat,lng){let b=-1,bd=1e9;const k=Math.cos(lat*Math.PI/180);for(let i=0;i<CT.length;i++){const c=CT[i],dx=(c[3]-lng)*k,dy=c[2]-lat,d=dx*dx+dy*dy;if(d<bd){bd=d;b=i}}return b}
let compassOn=false;
function startCompass(){
  const go=()=>{if(compassOn)return;compassOn=true;addEventListener('deviceorientationabsolute',orient,true);addEventListener('deviceorientation',orient,true);toast('Tiens ton téléphone à plat, puis tourne-toi.')};
  const fail=()=>toast('La boussole n\'est pas accessible ici. Utilise l\'application Boussole de ton téléphone.');
  try{const P=window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission;if(typeof P==='function')P.call(DeviceOrientationEvent).then(s=>s==='granted'?go():fail(),fail);else go()}catch(e){fail()}
  setTimeout(()=>{if(compassOn&&!window.__hd)fail()},3000);
}
function orient(e){const h=e.webkitCompassHeading!=null?e.webkitCompassHeading:(e.absolute&&e.alpha!=null?360-e.alpha:null);if(h==null)return;window.__hd=1;const g=document.getElementById('qdial');if(g)g.setAttribute('transform','rotate('+(-h).toFixed(1)+' 100 100)')}
/* tout ce qui se lit se coche de la même façon. action → [clé dans S, compte, total, « tout est lu », « c'est lu »] */
const COCHE={
 hd:['hd',()=>pcount(S.hd),()=>42,()=>'Les 42 hadiths sont lus',k=>'Hadith '+k+' lu.'],
 rm:['rm',()=>rmRead(),()=>30,()=>'Les 30 jours du parcours sont lus',()=>'Leçon lue.'],
 nm:['nm',()=>pcount(S.nm),NNM,()=>'Les '+NNM()+' noms sont connus',()=>'Nom ajouté à ceux que tu connais.'],
 ak:['ak',()=>pcount(S.ak),()=>NAK(),()=>'Les '+NAK()+' fiches sont lues',()=>'Fiche lue.'],
 pp:['pp',()=>pcount(S.pp),NPP,()=>'Les '+NPP()+' histoires sont lues',()=>'Histoire lue.'],
 cp:['cp',()=>pcount(S.cp),NCP,()=>'Les '+NCP()+' portraits sont lus',()=>'Portrait lu.'],
 si:['si',()=>pcount(S.si),NS,()=>'Les '+NS()+' épisodes sont lus',k=>'Épisode '+k+' lu.'],
 tf:['tf',()=>tfRead(),()=>tfList().length,()=>'Les '+tfList().length+' tafsirs sont lus',()=>'Tafsir lu.'],
 gr:['gr',()=>pcount(S.gr),NG,()=>'Les '+NG()+' leçons sont terminées',k=>'Leçon '+k+' terminée.'],
 md:['md',()=>pcount(S.md),()=>D.modules.length,()=>'Les '+D.modules.length+' modules sont lus',()=>'Module lu.'],
};
function coche(act,k,now){
  const[o,n,N,tout,un]=COCHE[act];S[o]=S[o]||{};const on=isOn(S[o],k);S[o][k]=on?-now:now;commit();render();
  if(!on)toast(n()===N()&&!(act==='rm'&&(+k<1||+k>30))?tout()+', mâ châ\' Allâh !':un(k));
}
document.addEventListener('click',e=>{
  // le mot de la tuile touchée accompagne le passage à sa page ; toucher l'onglet déjà ouvert ramène en haut
  const l=e.target.closest('a[href^="#"]');
  if(l){MOT=l.classList.contains('tile')?l.querySelector('.tmot'):null;if(l.closest('.tabs')&&l.getAttribute('href')===location.hash)window.scrollTo({top:0,behavior:calme()?'auto':'smooth'})}
  const b=e.target.closest('[data-a]');if(!b)return;
  const a=b.dataset.a,now=Date.now();
  if(COCHE[a]){coche(a,b.dataset.n!=null?b.dataset.n:b.dataset.id,now);return}
  if(a==='sh'){partage(b.dataset.k);return}
  if(a==='chq'){CH.q=b.dataset.k;const i=$('#chi');if(i)i.value=CH.q;$('#chr').innerHTML=chercheHTML();return}
  if(a==='chc'){SR.q=CH.q.trim();return}
  if(a==='bsel'){BSEL=+b.dataset.i;render();return}
  if(a==='ciel'){S.set.ciel=b.dataset.v;S.st=now;commit();render();return}
  if(a==='tz'){S.set.tz=+b.dataset.v;S.st=now;commit();render();return}
  if(a==='inst'){if(BIP){BIP.prompt();BIP.userChoice.then(()=>{BIP=null;render()},()=>{})}return}
  if(a==='off'){HCX=1;render();const suit=()=>{const el=$('#offs');if(allQ()){HCX=2;toast('Le Coran entier est sur cet appareil.');if(cur.v==='progres')render();return}if(el)el.textContent='Téléchargement : '+Object.keys(Q2).length+' sourates sur 114…';if(!SR.busy){HCX=0;toast('Le téléchargement s\'est arrêté. Vérifie ta connexion.');if(cur.v==='progres')render();return}setTimeout(suit,250)};loadAll();setTimeout(suit,250);return}
  if(a==='maj'){location.reload();return}
  if(a==='vsnew'){VS=null;return}
  if(a==='aps'){apStart(null);return}
  if(a==='apv'){apStart(b.dataset.sv.split(':').map(Number));return}
  if(a==='app'){if(AU&&AP.q.length){if(AU.paused)AU.play().catch(()=>{});else AU.pause()}return}
  if(a==='apn'){apStep(1);return}
  if(a==='apr'){AP.rep={0:3,3:99,99:0}[AP.rep];AP.left=AP.rep;apUI();toast(AP.rep===99?'Le verset se répète en boucle.':AP.rep?'Chaque verset sera récité '+AP.rep+' fois.':'Répétition arrêtée.');return}
  if(a==='apx'){apStop();return}
  if(a==='mqr'){MQ.r=+b.dataset.r;render();return}
  if(a==='mqf'){MQ.k='';try{localStorage.removeItem('iqra.mq')}catch(e){}render();return}
  if(a==='mqgeo'){if(MQ.here){MQ.here=null;render();return}const fail=()=>toast('La localisation n\'est pas disponible ici.');try{if(!navigator.geolocation)return fail();navigator.geolocation.getCurrentPosition(p=>{MQ.here={lat:p.coords.latitude,lng:p.coords.longitude,name:'ta position'};render()},fail,{timeout:10000,maximumAge:600000})}catch(err){fail()}return}
  if(a==='dgo'){const el=document.getElementById('dg'+b.dataset.i);if(el)el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});return}
  if(a==='rmc'){const k=b.dataset.k,on=isOn(S.rmc,k);S.rmc[k]=on?-now:now;commit();render();if(!on)burst();return}
  if(a==='nq'){if(NQZ&&NQZ.pk==null){const k=+b.dataset.k;NQZ.pk=k;if(k===NQZ.qs[NQZ.i].n)NQZ.ok++;render();vise('[data-a=nqn]')}return}
  if(a==='nqn'){if(NQZ){NQZ.i++;NQZ.pk=null;render();window.scrollTo(0,0)}return}
  if(a==='nqr'){nqNew();if(location.hash!=='#noms-quiz'){location.hash='noms-quiz'}else{render();window.scrollTo(0,0)}return}
  if(a==='syck'){const t=$('#syin');SY.inp=t?t.value:'';if(!SY.inp.trim()){toast('Colle d\'abord un code ou un lien.');return}syCheck(SY.inp);return}
  if(a==='syok'){syApply();return}
  if(a==='syno'){SY.prev=null;SY.imp=null;SY.err='';if(/^#synchro=/.test(location.hash))try{history.replaceState(null,'','#synchro')}catch(e){}render();return}
  if(a==='sycopy'){if(SY.code)syCopy(SY.code,'Code copié : colle-le sur ton autre appareil.');return}
  if(a==='sylink'){if(!SY.code)return;const l=syLink(SY.code);if(navigator.share){navigator.share({title:'Iqra\' : ma progression',text:'Ouvre ce lien sur ton autre appareil pour y retrouver ta progression.',url:l}).then(()=>{syMark('out');toast('Lien envoyé.')}).catch(()=>{});return}syCopy(l,'Lien copié : ouvre-le sur ton autre appareil.');return}
  if(a==='syout'){syFile();return}
  if(a==='sc'){scTick(b.dataset.id);return}
  if(a==='nu'){nuTick(b.dataset.k);return}
  if(a==='hj'){hjTick(b.dataset.k);return}
  if(a==='hjp'){S.set.hjp=S.set.hjp?0:1;S.st=Date.now();commit();render();toast(S.set.hjp?'Ton hajj s\'affiche sur ton accueil.':'Ton hajj est retiré de ton accueil.');return}
  if(a==='nmu'){S.set.nmu=S.set.nmu?0:1;S.st=Date.now();commit();render();toast(S.set.nmu?'Le parcours s\'affiche sur ton accueil.':'Le parcours est retiré de ton accueil.');return}
  if(a==='mdh'){setMdh(b.dataset.k);return}
  if(a==='akd'){const id=b.dataset.id,on=isOn(S.akd,id);S.akd[id]=on?-now:now;commit();render();if(!on)toast('Défi relevé, bravo !');return}
  if(a==='gq'){const k=b.dataset.k;if(GQ[k]==null){GQ[k]=+b.dataset.j;render();const q=[...V.querySelectorAll('.gqi')].find(x=>x.querySelector('[data-k='+JSON.stringify(k)+']'));if(q){const x=q.querySelector('.qexp');if(x){x.tabIndex=-1;x.focus({preventScroll:true})}}}return}
  if(a==='vshow'){if(VS){VS.show=true;render()}return}
  if(a==='vok'||a==='vko'){if(!VS)return;const i=VS.q[VS.i],e=S.voc[i],nw=VS.fresh.has(i)&&!e;const nb=a==='vok'?(nw?2:Math.min(6,(e?e.b:0)+1)):0;S.voc[i]={b:nb,d:addDays(today(),a==='vok'?VI[nb]:1),t:now};if(nw){S.vnew=S.vnew||{};S.vnew[today()]=(S.vnew[today()]||0)+1}if(a==='vok')VS.ok++;else VS.ko++;VS.i++;VS.show=false;commit();render();window.scrollTo(0,0);return}
  if(a==='mrok'||a==='mrko'){const id=b.dataset.id,e=S.mr[id];const nb=a==='mrok'?Math.min(MR.length-1,e?e.b+1:1):0;S.mr[id]={b:nb,d:addDays(today(),MR[nb]),t:now};commit();render();toast(a==='mrok'?'Bravo ! Prochaine révision : '+frDate(S.mr[id].d)+'.':'On la revoit demain.');return}
  if(a==='back'){if(RANG>0)history.back();else location.hash='#'+(tabOf(cur)||'aujourdhui');return}
  if(a==='done'){const d=+b.dataset.d;if(S.done[d]||!canOpen(d))return;S.done[d]=today();commit();render();toast(d===30?'Parcours terminé, félicitations !':S.set.free?'Jour '+d+' validé, bravo !':'Bravo ! Le jour '+(d+1)+' s\'ouvrira demain.');return}
  if(a==='defi'){const d=+b.dataset.d;S.defi[d]=isOn(S.defi,d)?-now:now;commit();render();if(isOn(S.defi,d))toast('Défi relevé, bravo !');return}
  if(a==='intro'){S.intro=true;commit();render();return}
  if(a==='tg'){const k=b.dataset.k,grp=cur.v==='lecture'?['ar','tr']:['ar','ph','fr'];S.set[k]=!S.set[k];if(grp.every(x=>!S.set[x]))S.set[k]=true;S.st=now;commit();render();return}
  if(a==='mem'){SV.mem=!SV.mem;SV.rev=new Set();render();return}
  if(a==='rev'){SV.rev.add(b.dataset.k);render();return}
  if(a==='mem2'){SV2.mem=!SV2.mem;SV2.rev=new Set();render();return}
  if(a==='rev2'){SV2.rev.add(b.dataset.k);const v=b.closest('.v');if(v)v.classList.add('rev');return}
  if(a==='memo'){const id=b.dataset.id,on=isOn(S.memo,id);S.memo[id]=on?-now:now;if(!on)S.mr[id]={b:0,d:addDays(today(),1),t:now};commit();render();if(!on)toast('Mâ châ\' Allâh ! Sourate ajoutée à tes acquis.');return}
  if(a==='pick'){if(Qz&&Qz.picked==null){Qz.picked=+b.dataset.j;if(Qz.picked===Qz.qs[Qz.i].a)Qz.score++;render();vise('[data-a=next]')}return}
  if(a==='next'){if(!Qz)return;Qz.i++;Qz.picked=null;if(Qz.i>=Qz.qs.length){S.quiz[Qz.id]=Math.max(S.quiz[Qz.id]||0,Qz.score);commit()}render();window.scrollTo(0,0);return}
  if(a==='again'){startQuiz(Qz.id);render();return}
  if(a==='arz'){S.set.arz=+b.dataset.v;S.st=now;commit();render();return}
  if(a==='sw'){const k=b.dataset.k;S.set[k]=!S.set[k];S.st=now;commit();render();return}
  if(a==='reset'){if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');return}
  if(a==='dlg-close'){ferme();return}
  if(a==='reset-ok'){const keep={lvl:S.set.lvl,loc:S.set.loc,pm:S.set.pm,asr:S.set.asr,pmok:S.set.pmok,mdh:S.set.mdh,nmu:S.set.nmu,hjp:S.set.hjp,ciel:S.set.ciel,tz:S.set.tz,arz:S.set.arz};S=fresh();Object.assign(S.set,keep);S.ep=now;S.st=now;ferme();Qz=null;LU=null;JD='';try{localStorage.removeItem('iqra.lr');localStorage.removeItem('iqra.jd')}catch(e){}commit();location.hash='#aujourdhui';render();toast('Progression réinitialisée.');return}
  if(a==='ob'||a==='obp'){if(a==='ob'){OBA[b.dataset.q]=b.dataset.v;OBS=D.meta.ob.findIndex(x=>x.id===b.dataset.q)+1}else OBS=+b.dataset.i;render();const c=V.querySelector('.obs');if(c)c.scrollIntoView({block:'start',behavior:calme()?'auto':'smooth'});vise('.obq h2,.lvc .btn');return}
  if(a==='setlvl'){setLevel(+b.dataset.n);return}
  if(a==='bm'){const s=+b.dataset.s,v=+b.dataset.v,on=S.bm&&S.bm.s===s&&S.bm.v===v;S.bm=on?null:{s,v,t:now};S.bmt=now;commit();render();if(!on)toast('Marque-page posé au verset '+v+'.');return}
  if(a==='juz'){const j=b.dataset.j,on=isOn(S.juz,j);S.juz[j]=on?-now:now;commit();render();if(!on)toast(pcount(S.juz)===30?'Khatm : tu as lu tout le Coran, mâ châ\' Allâh !':'Juz\' '+j+' lu, bravo !');return}
  if(a==='juz0'){for(const k of Object.keys(S.juz))if(isOn(S.juz,k))S.juz[k]=-now;commit();render();return}
  if(a==='fav'){const k=b.dataset.k,on=isOn(S.fav,k);S.fav[k]=on?-now:now;commit();render();return}
  if(a==='cnt'){const k=b.dataset.k,n=+b.dataset.n;let c=DK[k]!=null?DK[k]:n;if(c<=0){DK[k]=n;c=n}else{c--;DK[k]=c}buzz(c?15:[30,60,30]);b.classList.toggle('done',c<=0);b.innerHTML=c<=0?I.check+'Terminé':sep('<span>Compter\u00a0·\u00a0encore '+c+'</span>');return}
  if(a==='tb'){TB.n++;const g=TB.g,hit=g&&TB.n%g===0;buzz(hit?[30,60,30]:12);const el=$('#tbn');if(el)el.textContent=TB.n;if(hit)toast(TB.n+' !');return}
  if(a==='tbf'){TB.f=+b.dataset.i;TB.n=0;render();return}
  if(a==='tbg'){TB.g=+b.dataset.g;render();return}
  if(a==='tb0'){TB.n=0;render();return}
  if(a==='city'){if(CT)pickCity(CT[+b.dataset.i]);return}
  if(a==='geo'){
    const fail=()=>toast('La localisation n\'est pas disponible ici. Choisis ta ville dans la liste.');
    try{if(!navigator.geolocation)return fail();navigator.geolocation.getCurrentPosition(p=>{getCities().then(()=>{const i=nearest(p.coords.latitude,p.coords.longitude);if(i>=0){const c=CT[i].slice();c[2]=+p.coords.latitude.toFixed(4);c[3]=+p.coords.longitude.toFixed(4);pickCity(c)}},fail)},fail,{timeout:10000,maximumAge:600000})}catch(err){fail()}
    return}
  if(a==='pm'){S.set.pm=b.dataset.id;S.set.pmok=true;S.st=now;commit();render();toast('Méthode enregistrée.');return}
  if(a==='asr'){S.set.asr=b.dataset.v;S.st=now;commit();render();return}
  if(a==='compass'){startCompass();return}
  if(a==='jsave'){const t=$('#jx'),x=t?t.value.trim():'';if(!x){toast('Écris quelques mots d\'abord.');return}S.jr[now.toString(36)]={x:x.slice(0,4000),t:now};JD='';try{localStorage.removeItem('iqra.jd')}catch(err){}t.value='';commit();render();toast('Note enregistrée.');return}
  if(a==='jdel'){const k=b.dataset.k;if(S.jr[k])S.jr[k]={del:now,t:S.jr[k].t};commit();render();return}
});
let ti=0;
document.addEventListener('input',e=>{
  const id=e.target.id;
  if(id==='chi'){CH.q=e.target.value;clearTimeout(cht);cht=setTimeout(()=>{const el=$('#chr');if(el)el.innerHTML=chercheHTML()},CIX?90:10)}
  else if(id==='jx'){JD=e.target.value;try{localStorage.setItem('iqra.jd',JD)}catch(err){}}
  else if(id==='sf'){CF=e.target.value;const el=$('#sl');if(el)el.innerHTML=slist(CF)}
  else if(id==='cq'){CQ=e.target.value;const el=$('#cres');if(el&&CT)el.innerHTML=cityList(cityHits(CQ))}
  else if(id&&id.startsWith('zk-')){ZK[id.slice(3)]=e.target.value;const el=$('#zkres');if(el)el.innerHTML=zkRes()}
  else if(id==='sq'){SR.q=e.target.value;clearTimeout(ti);ti=setTimeout(updS,220)}
});
dlg.addEventListener('click',e=>{if(e.target===dlg)ferme()});
/* « / » ouvre la recherche au clavier */
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||'')){e.preventDefault();location.hash='#chercher'}});

/* ---------- démarrage ---------- */
async function load(){
  const el=$('#load');
  try{
    const res=await fetch('content.json');if(!res.ok)throw new Error(res.status);
    let txt;
    if(res.body&&res.body.getReader){
      const rd=res.body.getReader(),parts=[];let n=0;
      // le soleil monte sur son arc à mesure que le contenu arrive
      const bt=document.querySelector('.boot'),N=bt?+bt.dataset.octets||1e6:1e6;
      for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);n+=value.length;if(bt)bt.style.setProperty('--f',Math.min(.5,.02+.48*n/N).toFixed(3))}
      const all=new Uint8Array(n);let o=0;for(const c of parts){all.set(c,o);o+=c.length}
      txt=new TextDecoder().decode(all);
    }else txt=await res.text();
    index(JSON.parse(txt));
    const pol=document.fonts&&document.fonts.load?document.fonts.load('20px "Rakkas Horizon"','اقرأ').catch(()=>{}):Promise.resolve();
    await Promise.race([pol,new Promise(ok=>setTimeout(ok,1200))]);
    if(!police())pol.then(()=>render());
    const r=parse();if(r.v==='lettre'&&!S.seen[r.i]){S.seen[r.i]=1;saveLocal()}
    render();ouvreQ(r,false,true);
  }catch(e){if(el)el.innerHTML='Le contenu n\'a pas pu être chargé. Vérifie ta connexion, puis réessaie.<br><button class="btn" data-a="maj" style="margin-top:18px">Réessayer</button>';console.error(e)}
}
load();
sync();
/* le site installé : hors connexion, et une invite quand une nouvelle version est prête */
addEventListener('beforeinstallprompt',e=>{e.preventDefault();BIP=e;if(cur.v==='progres')render()});
function majPrete(){const t=$('#toast');clearTimeout(tt);t.innerHTML='<span>Une nouvelle version est prête.</span><button data-a="maj">Actualiser</button>';t.classList.add('show','act')}
try{
  if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'&&/sw=1/.test(location.search))&&!INCL){
    const deja=!!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').then(g=>{
      g.addEventListener('updatefound',()=>{const w=g.installing;if(w&&deja)w.addEventListener('statechange',()=>{if(w.state==='activated')majPrete()})});
      document.addEventListener('visibilitychange',()=>{if(!document.hidden)g.update().catch(()=>{})});
    }).catch(()=>{});
  }
}catch(e){}
}
