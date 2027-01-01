{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nid=()=>Math.random().toString(36).slice(2,10);
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const plus=n=>{const d=today();d.setDate(d.getDate()+n);return iso(d)};
const pdate=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const until=s=>Math.round((pdate(s)-today())/864e5);
const fmt=s=>s?pdate(s).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'}):'No date';
const rel=n=>n===0?'Today':n===1?'Tomorrow':n===-1?'Yesterday':n<0?`${-n}d overdue`:`${n} days`;
const num=v=>v===''||v==null||isNaN(+v)?null:+v;
const pct=v=>v==null?'–':v.toFixed(1)+'%';
const COLORS=['#2dd4bf','#60a5fa','#fb7185','#fbbf24','#a3e635','#f472b6','#38bdf8','#fb923c'];
const DEFSTEPS=['Read the brief and marking criteria','Research and gather sources','Plan the structure','Write the first draft','Check calculations and references','Proofread and format','Submit'];
const mkSteps=(k=0)=>DEFSTEPS.map((t,i)=>({id:nid(),t,done:i<k}));
const STATUS={todo:'To do',doing:'In progress',done:'Submitted'};
const IC={edit:'<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4"/></svg>',del:'<svg viewBox="0 0 24 24"><path d="M4 7h16M10 7V4h4v3M6 7l1 13h10l1-13"/></svg>'};
const LS='studydesk.v1';

function seed(){
  const m=(code,name,lecturer,c,sem)=>({id:nid(),code,name,credits:20,year:2,sem,lecturer,target:70,color:COLORS[c]});
  const M=[m('FR201','Financial Reporting','Dr A. Mensah',0,1),m('MA202','Management Accounting','Prof L. Hart',1,1),m('CF203','Corporate Finance','Dr R. Iqbal',3,'both'),m('AA204','Audit & Assurance','Ms J. Kowalski',2,2),m('TX205','Taxation','Mr D. Osei',4,2),m('BL206','Business Law & Ethics','Dr S. Patel',6,2)];
  const [fr,ma,cf,aa,tx,bl]=M.map(x=>x.id);
  const t=(title,mod,d,weight,status,grade='')=>({id:nid(),title,mod,due:plus(d),weight,status,grade});
  const cl=(mod,type,day,start,end,room,from='',until='')=>({id:nid(),mod,type,day,start,end,room,from,until});
  const e=(title,mod,d,time,room,weight)=>({id:nid(),title,mod,date:plus(d),time,room,weight,grade:'',prep:Math.max(0,60-d)});
  const now=Date.now();
  return {sample:true,updated:0,modules:M,
    tasks:[t('IFRS 15 revenue presentation',fr,-20,20,'done',74),t('Budgeting group project',ma,-6,25,'done',71),t('Cost of capital mini-case',cf,-30,20,'done',69),t('Group accounts case study',fr,5,30,'doing'),t('Variance analysis report',ma,9,25,'todo'),t('Corporation tax computation quiz',tx,33,10,'todo'),t('Audit risk assessment memo',aa,40,20,'todo'),t('Contract law problem question',bl,45,30,'todo'),t('WACC & capital budgeting coursework',cf,60,20,'todo')],
    exams:[e('Financial Reporting final',fr,8,'09:30','Sports Hall',50),e('Management Accounting final',ma,11,'09:30','Sports Hall',50),e('Audit class test',aa,55,'14:00','Room B12',30),e('Corporate Finance final',cf,160,'14:00','Great Hall',60),e('Audit & Assurance final',aa,163,'09:30','Sports Hall',50),e('Taxation final',tx,166,'09:30','Great Hall',90),e('Business Law final',bl,169,'14:00','Room A3',70)],
    notes:[{id:nid(),mod:fr,title:'Consolidation checklist (IFRS 10)',updated:now-864e5,body:'1. Confirm control: power, exposure to variable returns, ability to use power.\n2. Goodwill = consideration + NCI at acquisition − fair value of net assets.\n3. Remove intra-group sales and unrealised profit in inventory.\n4. Cancel intra-group receivables and payables.\n5. Time-apportion the subsidiary’s profit if acquired mid-year.'},
      {id:nid(),mod:cf,title:'WACC: things I keep forgetting',updated:now-3*864e5,body:'Use market values, not book values, for the weights.\nCost of debt is post-tax: Kd × (1 − t).\nKe from CAPM: Rf + β(Rm − Rf).\nOnly use WACC when the project has the same business and financial risk as the firm.'},
      {id:nid(),mod:ma,title:'Variance formulas',updated:now-5*864e5,body:'Favourable = actual cost below standard, or actual revenue above budget.\nMaterial price: (SP − AP) × AQ\nMaterial usage: (SQ − AQ) × SP\nLabour rate: (SR − AR) × AH\nLabour efficiency: (SH − AH) × SR'}],
    todos:[{id:nid(),text:'Email tutor about the NCI calculation',done:false},{id:nid(),text:'Print the MA 2024 past paper',done:false},{id:nid(),text:'Book a library study room for Thursday',done:true}],
    classes:[cl(fr,'Lecture',1,'10:00','12:00','Lecture Theatre 1'),cl(fr,'Seminar',3,'14:00','15:00','Room B12'),cl(ma,'Lecture',2,'09:00','11:00','Room A2'),cl(ma,'Workshop',4,'13:00','14:00','Computer Lab 3'),cl(cf,'Lecture',4,'10:00','12:00','Great Hall'),cl(cf,'Seminar',3,'11:00','12:00','Room C4'),cl(aa,'Lecture',1,'14:00','16:00','Room A1'),cl(aa,'Seminar',3,'10:00','11:00','Room B4'),cl(tx,'Lecture',2,'13:00','15:00','Great Hall'),cl(tx,'Workshop',4,'15:00','16:00','Computer Lab 1'),cl(bl,'Seminar',5,'10:00','11:00','Room D2'),cl(bl,'Lecture',1,'09:00','10:00','Room A3')],
    degree:{cur:2,w:{1:0,2:40,3:60,4:0},manual:{1:64.5},target:70},terms:{1:{from:plus(-87),until:plus(-5)},2:{from:plus(19),until:plus(152)}},
    sessions:[{mod:fr,min:50,at:now-864e5},{mod:cf,min:25,at:now-2*864e5},{mod:ma,min:75,at:now-5*36e5},{mod:fr,min:25,at:now-3*36e5}]};
}
function sampleFolders(){
  const f=(name,parent,mod='')=>{const x={id:nid(),name,parent,mod};S.folders.push(x);return x.id};
  const y=f('Year 2',''),s1=f('Semester 1',y),s2=f('Semester 2',y),by={};
  S.modules.forEach((m,i)=>{by[m.id]=f(`${m.code} ${m.name}`,i<3?s1:s2,m.id)});
  for(const n of S.notes){if(!n.folder&&by[n.mod])n.folder=by[n.mod];if(!n.kind)n.kind='revision'}
  const fr=S.modules.find(m=>m.code==='FR201');if(!fr)return;
  S.notes.push({id:nid(),folder:by[fr.id],mod:fr.id,kind:'lecture',date:plus(-7),title:'Week 9 lecture: Group accounts and control',updated:Date.now()-7*864e5,body:'Key points\n• A parent controls a subsidiary when it has power, exposure to variable returns and the ability to use its power (IFRS 10).\n• Consolidate 100% of the subsidiary’s assets and liabilities, then show the NCI share separately.\n• NCI can be measured at fair value or at its share of net assets.\n\nQuestions for the seminar\n• When can a 45% holding still give control?'},
  {id:nid(),folder:by[fr.id],mod:fr.id,kind:'seminar',date:plus(-3),title:'Seminar 9: Goodwill on acquisition of S Ltd',updated:Date.now()-3*864e5,body:'P Ltd bought 80% of S Ltd. NCI measured at fair value. Goodwill working below.',grid:[['Goodwill working','£000'],['Consideration transferred','8000'],['NCI at fair value','2200'],['Less: share capital','(5000)'],['Less: retained earnings at acquisition','(3400)'],['Less: fair value uplift on land','(600)']]});
}
const blank=()=>({sample:false,updated:Date.now(),folders:[],modules:[],tasks:[],exams:[],notes:[],todos:[],sessions:[],classes:[],degree:defDegree()});
function guessTerms(){const d=today(),y=d.getMonth()>=7?d.getFullYear():d.getFullYear()-1;return {1:{from:`${y}-09-22`,until:`${y}-12-19`},2:{from:`${y+1}-01-19`,until:`${y+1}-05-29`}}}
const defDegree=()=>({cur:2,w:{1:0,2:40,3:60,4:0},manual:{},target:70});
function fix(){if(!S.v3){S.v3=1;for(const t of S.tasks||[])if(!Array.isArray(t.steps))t.steps=S.sample&&t.status!=='done'?mkSteps(t.status==='doing'?3:0):[]}
if(!Array.isArray(S.folders)){S.folders=[];if(S.sample)sampleFolders()}if(!Array.isArray(S.classes)&&S.sample){const sd=seed(),by={};for(const m of sd.modules)by[m.id]=S.modules.find(x=>x.code===m.code)?.id||'';S.classes=sd.classes.map(c=>({...c,mod:by[c.mod]||''}));if(!S.degree)S.degree=sd.degree}
for(const k of ['folders','modules','tasks','exams','notes','todos','sessions','classes'])if(!Array.isArray(S[k]))S[k]=[];
for(const t of S.tasks)if(!STATUS[t.status])t.status='todo';
if(!S.degree||typeof S.degree!=='object')S.degree=defDegree();const dd=defDegree();for(const k of ['w','manual'])if(!S.degree[k]||typeof S.degree[k]!=='object')S.degree[k]=dd[k];S.degree.cur=[1,2,3,4].includes(+S.degree.cur)?+S.degree.cur:1;S.degree.target=num(S.degree.target)||70;
if(!S.terms||typeof S.terms!=='object'||!S.terms[1]||!S.terms[2])S.terms=guessTerms();
if(!S.semMig){S.semMig=1;if(!S.sample)for(const m of S.modules)if(m.sem==null||m.sem==='')m.sem=1}
if(!S.cal||typeof S.cal!=='object')S.cal={dl:true,ex:true,cl:true,rem:2};S.sessions=S.sessions.filter(s=>Date.now()-s.at<90*864e5)}
let S;try{S=JSON.parse(localStorage.getItem(LS))}catch(e){}
if(!S||typeof S!=='object'||!S.modules)S=seed();fix();

/* saving: this device always, plus your Claude account when available */
let ref=null,writing=false,again=false,ct;
const setSync=t=>{$('#sync').textContent=t};
function save(){S.updated=Date.now();try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}if(SY.token&&SY.gist){SY.dirty=true;clearTimeout(SY.t);SY.t=setTimeout(syPush,1500)}if(ref){clearTimeout(ct);ct=setTimeout(push,800)}}
/* sync between devices through a secret gist on the user's own GitHub account */
const SY={token:'',gist:'',cal:'',login:'',last:0,base:0,busy:false,again:false,dirty:false,t:null,err:''};
try{Object.assign(SY,JSON.parse(localStorage.getItem('studydesk.sync'))||{});SY.busy=false;SY.dirty=!!SY.dirty}catch(e){}
const sySave=()=>{try{localStorage.setItem('studydesk.sync',JSON.stringify({token:SY.token,gist:SY.gist,cal:SY.cal,login:SY.login,last:SY.last,base:SY.base,dirty:SY.dirty}))}catch(e){}};
const CFILE='study-desk.ics',CDESC='Study Desk calendar (deadlines, exams and classes only)',SFILE='study-desk.json',SDESC='Study Desk sync (your app data, keep this secret)';
const ago=t=>{if(!t)return 'not yet';const m=Math.round((Date.now()-t)/60000);return m<1?'just now':m<60?m+' min ago':new Date(t).toLocaleString(undefined,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})};
async function gh(path,opt={}){const r=await fetch('https://api.github.com'+path,{...opt,cache:'no-store',headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+SY.token,...(opt.body?{'Content-Type':'application/json'}:{})}});
  if(!r.ok){const e=new Error('GitHub '+r.status);e.status=r.status;throw e}return r.status===204?null:r.json()}
async function readGist(g){const f=g&&g.files&&g.files[SFILE];if(!f)return null;let txt=f.content;
  if(f.truncated||txt==null){const r=await fetch(f.raw_url,{cache:'no-store'});txt=await r.text()}
  try{const d=JSON.parse(txt);return d&&d.data&&Array.isArray(d.data.modules)?d:null}catch(e){return null}}
const syPayload=()=>JSON.stringify({app:'study-desk',updated:S.updated||Date.now(),data:S});
function syShow(t){if(typeof claude!=='undefined')return;setSync(t||(SY.token?'Synced '+ago(SY.last):'Saved on this device'))}
function syErr(e){if(e&&(e.status===401||e.status===403)){SY.err='token';syShow('Sync stopped: reconnect it');}else{SY.err='net';syShow('Offline: will sync when back online')}}
function syTake(d,msg){const old=S;S=JSON.parse(JSON.stringify(d.data));S.updated=d.updated||Date.now();fix();try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}
  SY.base=S.updated;SY.dirty=false;$('#fmain').dataset.id='';renderAll();if(msg)toast(msg,()=>{S=old;save();renderAll()})}
const syBusyTyping=()=>{const a=document.activeElement;return !$('#modal').hidden||!!(a&&(a.tagName==='TEXTAREA'||(a.tagName==='INPUT'&&!['checkbox','range','radio','button'].includes(a.type))))};
async function syPull(force){if(!SY.token||!SY.gist||SY.busy)return;if(SY.dirty)return syPush();if(!force&&syBusyTyping())return;
  SY.busy=true;try{const d=await readGist(await gh('/gists/'+SY.gist));SY.busy=false;
    if(d&&(d.updated||0)>(S.updated||0))syTake(d);else if(!d){SY.dirty=true;return syPush()}
    SY.last=Date.now();SY.err='';sySave();syShow()}catch(e){SY.busy=false;if(e.status===404){SY.gist='';sySave();syConnect(SY.token,true)}else syErr(e)}}
async function syPush(){if(!SY.token||!SY.gist)return;if(SY.busy){SY.again=true;return}SY.busy=true;syShow('Syncing…');
  try{const g=await gh('/gists/'+SY.gist),d=await readGist(g);
    if(d&&(d.updated||0)>(SY.base||0)&&(d.updated||0)>(S.updated||0)){SY.busy=false;syTake(d,'Newer changes from your other device were loaded');SY.last=Date.now();sySave();syShow();return}
    await gh('/gists/'+SY.gist,{method:'PATCH',body:JSON.stringify({files:{[SFILE]:{content:syPayload()},...(g.files&&g.files[CFILE]?{[CFILE]:null}:{})}})});
    SY.base=S.updated;SY.dirty=false;SY.last=Date.now();SY.err='';sySave();syShow();syCalPush()}
  catch(e){if(e.status===404){SY.gist='';sySave();SY.busy=false;return syConnect(SY.token,true)}syErr(e)}
  SY.busy=false;if(SY.again){SY.again=false;syPush()}}
/* the calendar lives in its own secret gist, so a calendar link never leads to the rest of your data */
let calBusy=null,lastIcs='';
function syCalPush(force){if(!SY.token||!SY.gist)return Promise.resolve();if(calBusy)return calBusy;
  const txt=icsText(S.cal),key=txt.replace(/DTSTAMP:[^\r\n]*\r\n/g,'');if(!force&&SY.cal&&key===lastIcs)return Promise.resolve();
  calBusy=(async()=>{try{
    if(!SY.cal){let f=null;for(let pg=1;pg<=5&&!f;pg++){const l=await gh('/gists?per_page=100&page='+pg);f=l.find(g=>g.files&&g.files[CFILE]&&g.description===CDESC)||null;if(l.length<100)break}
      if(f)SY.cal=f.id;else{const g=await gh('/gists',{method:'POST',body:JSON.stringify({description:CDESC,public:false,files:{[CFILE]:{content:txt}}})});SY.cal=g.id;lastIcs=key;sySave();return}}
    await gh('/gists/'+SY.cal,{method:'PATCH',body:JSON.stringify({files:{[CFILE]:{content:txt}}})});lastIcs=key;sySave()}
    catch(e){if(e.status===404){SY.cal='';sySave()}}finally{calBusy=null}})();return calBusy}
async function syConnect(token,quiet){token=String(token||'').trim();if(!token){toast('Paste your GitHub token first');return}
  const prev={...SY};SY.token=token;syShow('Connecting…');
  try{const u=await gh('/user');SY.login=u.login||'';let found=null;
    for(let pg=1;pg<=5&&!found;pg++){const l=await gh('/gists?per_page=100&page='+pg);found=l.find(g=>g.files&&g.files[SFILE]&&g.description===SDESC)||null;if(l.length<100)break}
    if(found){SY.gist=found.id;const d=await readGist(await gh('/gists/'+found.id));
      if(d&&(S.sample&&!d.data.sample||(d.updated||0)>(S.updated||0))){syTake(d,quiet?'':'Sync is on. Your data was loaded from GitHub')}
      else{SY.dirty=true;SY.base=d?d.updated||0:0;SY.busy=false;await syPush();if(!quiet)toast('Sync is on. This device’s data is now saved to GitHub')}}
    else{const g=await gh('/gists',{method:'POST',body:JSON.stringify({description:SDESC,public:false,files:{[SFILE]:{content:syPayload()}}})});SY.gist=g.id;SY.base=S.updated||0;if(!quiet)toast('Sync is on. Do the same on your other device with the same token')}
    SY.last=Date.now();SY.err='';SY.dirty=false;sySave();syShow();syCalPush(true);if(editing&&editing.kind==='backup')openBackup()}
  catch(e){Object.assign(SY,prev);SY.busy=false;sySave();syShow();
    toast(e.status===401?'GitHub didn’t accept that token. Check you copied all of it':e.status===403||e.status===404?'That token can’t save gists. Make a new one with the “gist” box ticked':'Couldn’t reach GitHub. Check your internet and try again')}}
function syOff(){const keep={...SY};Object.assign(SY,{token:'',gist:'',cal:'',login:'',last:0,base:0,dirty:false,err:''});sySave();syShow();openBackup();
  toast('Sync turned off on this device',()=>{Object.assign(SY,keep);sySave();syShow();openBackup()})}
async function push(){if(!ref)return;if(writing){again=true;return}writing=true;
  try{await ref.set({state:JSON.parse(JSON.stringify(S)),updated:S.updated||Date.now()});setSync('Synced to your account')}
  catch(e){setSync(e&&e.code==='quota_exceeded'?'Account storage full, saved on this device':'Saved on this device')}
  writing=false;if(again){again=false;push()}}
(async()=>{
  if(typeof claude==='undefined'||!claude.use)return;
  const tm=setTimeout(()=>setSync('Saved on this device'),10000);
  try{const [db,u]=await Promise.all([claude.use('db'),claude.use('user')]);
    const id=db&&u?await u.id():null;if(!id){clearTimeout(tm);return}
    const r=db.doc('data/users/'+id+'/desk');const snap=await r.get();clearTimeout(tm);ref=r;
    const d=snap.exists?snap.data():null;
    if(d&&d.state&&(d.updated||0)>(S.updated||0)){S=JSON.parse(JSON.stringify(d.state));fix();try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}renderAll();setSync('Synced to your account')}
    else if(S.updated)push();else setSync('Synced to your account');
  }catch(e){clearTimeout(tm);setSync('Saved on this device')}
})();

const modOf=id=>S.modules.find(m=>m.id===id);
const col=m=>m&&/^#[0-9a-f]{6}$/i.test(m.color)?m.color:'#94a3b8';
const tag=id=>{const m=modOf(id);return `<span class="tag"><i style="background:${col(m)}"></i>${esc(m?m.code||m.name:'No module')}</span>`};
const modOpts=(sel,any)=>(any?`<option value="">${any}</option>`:'')+S.modules.map(m=>`<option value="${esc(m.id)}"${m.id===sel?' selected':''}>${esc((m.code?m.code+' · ':'')+m.name)}</option>`).join('');
function stats(m){let gw=0,w=0,tw=0;const pend=[];for(const x of [...S.tasks,...S.exams])if(x.mod===m.id){const wt=num(x.weight)||0,g=num(x.grade);tw+=wt;if(g!=null){gw+=g*wt;w+=wt}else if(wt)pend.push(x)}
  const cur=w?gw/w:null,rem=Math.max(0,100-w),tgt=num(m.target);return {cur,w,gw,tw,pend,rem,tgt,need:tgt!=null&&rem>0?(tgt*100-gw)/rem:null}}
const parseGrade=v=>{v=String(v??'').trim().replace('%','');const m=v.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
  if(m){const a=+m[1],b=+m[2];return b>0?{grade:Math.round(a/b*10000)/100,score:`${m[1]}/${m[2]}`}:{grade:'',score:''}}return {grade:v===''||isNaN(+v)?'':+v,score:''}};
const CLASSES=[[40,'Pass'],[50,'2:2'],[60,'2:1'],[70,'First']];
function gradeBlock(m){const s=stats(m),banked=s.gw/100,lost=Math.max(0,s.w-banked),best=banked+s.rem,f1=v=>(Math.round(v*10)/10).toLocaleString(undefined,{maximumFractionDigits:1});
  const need=t=>(t*100-s.gw)/s.rem,unentered=Math.max(0,100-s.tw);
  const where=s.pend.length===1&&unentered<=0?`in ${s.pend[0].title} (${num(s.pend[0].weight)}%)`:`across the remaining ${s.rem}%`;
  let body;
  if(!s.w)body=`<p class="gline">Nothing marked yet. ${s.tgt!=null?`To hit your ${s.tgt}% target you need to average <b>${s.tgt}%</b> across the module.`:''}</p>`;
  else if(s.rem<=0)body=`<p class="gneed">All marked: final module mark <b>${f1(s.cur)}%</b> (${cls(s.cur)}).</p>`;
  else{const tn=s.tgt!=null?need(s.tgt):null;
    const head=tn==null?'':tn<=0?`<p class="gneed">Your ${s.tgt}% target is already secured, even with 0 on the rest.</p>`:tn>100?`<p class="gneed">Your ${s.tgt}% target is now out of reach. Best possible is <b>${f1(best)}%</b>.</p>`:`<p class="gneed">To finish on ${s.tgt}%, you need <b>${f1(tn)}%</b> ${esc(where)}.</p>`;
    body=head+`<div class="chips">${CLASSES.map(([c,l])=>{const n=need(c);return `<span class="chip${n<=0?' ok':n>100?' no':''}${s.tgt===c?' tg':''}">${l} (${c}%): ${n<=0?'secured':n>100?'out of reach':`<b>${f1(n)}%</b>`}</span>`}).join('')}</div>`}
  const warn=s.tw>100?`<p class="gwarn">This module’s weights add up to ${s.tw}%, not 100%. Check the weights on its assignments and exams.</p>`:unentered>0&&s.rem>0?`<p class="gwarn">${unentered}% of this module isn’t entered yet. Add the exam or remaining coursework so the targets are spot on.</p>`:'';
  return `<div class="gmod"><div class="gtop"><div class="t"><i style="background:${col(m)}"></i><span>${esc(m.code?m.code+' · ':'')}${esc(m.name)}</span></div><div class="gnums"><div class="sec"><b>${f1(banked)}%</b><small>of module secured</small></div><div><b>${pct(s.cur)}</b><small>${s.cur!=null?'average on marked work · '+cls(s.cur):'no marks yet'}</small></div></div></div>
  <div class="meter gm"><i style="width:${Math.min(100,banked)}%;background:${col(m)}"></i><i class="lost" style="left:${Math.min(100,banked)}%;width:${Math.min(100-Math.min(100,banked),lost)}%"></i>${s.tgt!=null?`<u style="left:${Math.min(100,s.tgt)}%"></u>`:''}</div>
  ${s.w?`<p class="gline">You’ve secured <b>${f1(banked)}%</b> of the module from the ${s.w}% marked so far · ${s.rem}% still to come${s.pend.length?': '+esc(s.pend.map(x=>`${x.title} (${num(x.weight)}%)`).join(', ')):''} · best possible ${f1(best)}%</p>`:''}
  ${body}${warn}</div>`}
const cls=p=>p==null?'':p>=70?'First':p>=60?'2:1':p>=50?'2:2':p>=40?'Third':'Below pass';
const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const dow=d=>(d.getDay()+6)%7+1;
const modYear=m=>+m.year||S.degree.cur||1;
function yearAvg(y){const man=num(S.degree.manual?.[y]);const ms=S.modules.filter(m=>modYear(m)===y);let s=0,c=0;
  for(const m of ms){const st=stats(m),cr=num(m.credits)||0;if(st.cur!=null&&cr){s+=st.cur*cr;c+=cr}}
  const cr=ms.reduce((a,m)=>a+(num(m.credits)||0),0);
  return man!=null?{avg:man,man:true,mods:ms.length,cr}:{avg:c?s/c:null,man:false,mods:ms.length,cr,marked:c}}
function degree(){const D=S.degree,ys=[1,2,3,4].filter(y=>(num(D.w[y])||0)>0||S.modules.some(m=>modYear(m)===y)||num(D.manual?.[y])!=null);
  const rows=ys.map(y=>({y,w:num(D.w[y])||0,...yearAvg(y)}));const W=rows.reduce((a,r)=>a+r.w,0);
  const got=rows.filter(r=>r.w>0&&r.avg!=null),gw=got.reduce((a,r)=>a+r.w,0),proj=gw?got.reduce((a,r)=>a+r.avg*r.w,0)/gw:null;
  const done=rows.filter(r=>r.w>0&&r.y<D.cur&&r.avg!=null),doneW=done.reduce((a,r)=>a+r.w,0),doneS=done.reduce((a,r)=>a+r.avg*r.w,0);
  const left=rows.filter(r=>r.w>0&&!(r.y<D.cur&&r.avg!=null)),leftW=left.reduce((a,r)=>a+r.w,0);
  const needFor=t=>leftW>0?(t*W-doneS)/leftW:null;
  return {rows,W,proj,cur:D.cur,left,leftW,needFor,target:num(D.target)||70}}
const ytxt=ys=>ys.map(r=>'Year '+r.y).join(ys.length>2?', ':' and ').replace(/, (Year \d)$/,' and $1');
function renderDegree(){const g=degree(),t=g.target,f1=v=>(Math.round(v*10)/10).toFixed(1);
  if(!S.modules.length){$('#degree').innerHTML='';$('#degree').hidden=true;return}$('#degree').hidden=false;
  let need='';if(!g.W)need='Set how much each year counts to see your degree average.';else if(g.leftW>0){const n=g.needFor(t),nm=CLASSES.find(c=>c[0]===t)?.[1]||t+'%';
    need=n<=100&&g.proj!=null&&g.proj>=t?`You’re on track for a <b>${nm}</b>. Average <b>${f1(Math.max(n,0))}%</b> or more across ${ytxt(g.left)} to get it.`:n>100?`A ${nm} is out of reach now. Aim for the next class down.`:`For a <b>${nm}</b>, average <b>${f1(Math.max(0,n))}%</b> across ${ytxt(g.left)}.`}
  const chips=g.leftW>0?CLASSES.map(([v,nm])=>{const n=g.needFor(v);return `<span class="chip${v===t?' on':''}">${nm}: ${n<=0?'secured':n>100?'out of reach':f1(n)+'%'}</span>`}).join(''):'';
  $('#degree').innerHTML=`<header><h2>Degree average</h2><button class="btn sm" data-act="degset">Degree settings</button></header>
  <div class="deg"><div><div class="note-s">Projected degree result</div><div class="bignum">${g.proj==null?'–':f1(g.proj)+'%'}</div><p class="sub" style="margin:6px 0 0">${g.proj==null?'No marks in years that count yet':cls(g.proj)+' · based on marks so far'}</p></div>
  <div style="display:grid;gap:12px"><div class="yrs">${g.rows.map(r=>`<div class="yr${r.y===g.cur?' cur':''}"><b>Year ${r.y}</b><span class="note-s">${r.w?`Counts ${r.w}%`:'Doesn’t count'} · ${r.man?'from your transcript':r.mods?`${r.mods} ${r.mods===1?'module':'modules'}, ${r.cr} credits`:'no modules yet'}${r.y===g.cur?' · this year':''}</span><b>${r.avg==null?'–':f1(r.avg)+'%'}</b></div>`).join('')}</div>
  ${need?`<div class="need">${need}</div>`:''}${chips?`<div class="chips">${chips}</div>`:''}</div></div>`}
const modSem=m=>m&&(m.sem==1||m.sem==2)?+m.sem:m&&m.sem==='both'?'both':null;
const semName=v=>v===1?'Semester 1':v===2?'Semester 2':v==='both'?'Both semesters':'Semester not set';
function curSem(d){d=d||iso(today());const t=S.terms||{},a=t[1]||{},b=t[2]||{};
  if(a.from&&a.until&&d>=a.from&&d<=a.until)return 1;if(b.from&&b.until&&d>=b.from&&d<=b.until)return 2;
  if(a.until&&b.from&&d>a.until&&d<b.from)return 2;return 1}
const inBreak=()=>{const d=iso(today()),t=S.terms||{};return !(t[1]&&d>=t[1].from&&d<=t[1].until)&&!(t[2]&&d>=t[2].from&&d<=t[2].until)};
const classSem=c=>modSem(modOf(c.mod));
const inSem=(c,v)=>{const cs=classSem(c);return cs==null||cs==='both'||cs===v};
/* the teaching periods a class runs in: one semester, both (skipping the break between), or no limit */
function termRanges(c){const cs=classSem(c),t=S.terms||{};const rs=cs===1||cs===2?[t[cs]||{}]:cs==='both'?[t[1]||{},t[2]||{}]:[{}];
  return rs.map(r=>({from:[c.from,r.from].filter(Boolean).sort().pop()||'',until:[c.until,r.until].filter(Boolean).sort()[0]||''})).filter(r=>!r.from||!r.until||r.from<=r.until)}
const activeOn=(c,d)=>termRanges(c).some(r=>(!r.from||d>=r.from)&&(!r.until||d<=r.until));
const offText=(c,d)=>{const rs=termRanges(c),nx=rs.find(r=>r.from&&d<r.from);return nx?'Starts '+fmt(nx.from):rs.length&&rs.at(-1).until?'Ended '+fmt(rs.at(-1).until):'Not running this week'};
const fmtS=s=>s?pdate(s).toLocaleDateString(undefined,{day:'numeric',month:'short'}):'';
let ttSem=null,modView=null,asView=null;
function viewSem(){const d=iso(today()),t=S.terms||{},a=t[1]||{},b=t[2]||{};
  if(a.from&&a.until&&d>=a.from&&d<=a.until)return 1;if(b.from&&b.until&&d>=b.from&&d<=b.until)return 2;
  if(a.until&&b.from&&d>a.until&&d<b.from)return 1;if(b.until&&d>b.until)return 2;return 1}
const taskInSem=(t,v)=>{if(v==='all')return true;const ms=modSem(modOf(t.mod));return ms==null||ms==='both'||ms===v};
function openTerms(){editing={kind:'terms'};$('#mfields').oninput=null;const t=S.terms;$('#mtitle').textContent='Semester dates';$('#msave').textContent='Save';
  $('#mfields').innerHTML=`<p class="wide note-s" style="margin:0">When each semester’s teaching starts and ends. Your timetable, today’s classes and calendar use these, so Semester 1 classes stop when Semester 1 ends. Check your uni’s term dates page.</p>
  <div class="wide termtab"><span></span><span class="note-s">First day</span><span class="note-s">Last day</span>${[1,2].map(n=>`<b>Semester ${n}</b><input type="date" name="f${n}" value="${esc(t[n]?.from||'')}" aria-label="Semester ${n} first day" required><input type="date" name="u${n}" value="${esc(t[n]?.until||'')}" aria-label="Semester ${n} last day" required>`).join('')}</div>
  <p class="wide note-s" style="margin:0">Right now: <b>${esc(inBreak()?'between semesters, next is '+semName(curSem()):semName(curSem()))}</b>.</p>`;
  $('#modal').hidden=false}
const hm=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
function classRow(c,live){const m=modOf(c.mod);return `<div class="trow"><span class="bar4" style="background:${col(m)}"></span><div class="t" style="white-space:normal"><div><span class="tm">${esc(c.start)}–${esc(c.end)}</span> · ${esc(c.type)}${live?'<span class="badge">Now</span>':''}</div><div class="note-s">${esc(m?((m.code?m.code+' ':'')+m.name):'No module')}${c.room?' · '+esc(c.room):''}</div></div><button class="btn sm" data-act="cdoc" data-id="${esc(c.id)}">Notes</button></div>`}
function renderToday(){const el=$('#todayCard');if(!el)return;const d=iso(today()),w=dow(today()),now=hm();
  if(!S.classes.length){el.innerHTML=`<header><h2>Today’s classes</h2></header><p class="empty" style="padding:4px 0">Add your lectures and seminars to see today’s classes here.</p><div><button class="btn sm pri" data-act="add" data-kind="class">+ Add a class</button> <a class="btn sm" href="#timetable">Timetable</a></div>`;return}
  const tc=S.classes.filter(c=>+c.day===w&&activeOn(c,d)).sort((a,b)=>a.start<b.start?-1:1),brk=inBreak()&&!tc.length;
  let body=tc.map(c=>classRow(c,now>=c.start&&now<c.end)).join('');
  if(!tc.length){let nx=null;for(let i=1;i<=14&&!nx;i++){const dt=today();dt.setDate(dt.getDate()+i);const ds=iso(dt);const l=S.classes.filter(c=>+c.day===dow(dt)&&activeOn(c,ds)).sort((a,b)=>a.start<b.start?-1:1);if(l.length)nx={dt,c:l[0],n:l.length}}
    if(brk&&!nx){const ns=curSem(),T=S.terms[ns];if(T&&T.from>d){const dt=pdate(T.from);nx=null;body=`<p class="empty" style="padding:4px 0">Between semesters. ${esc(semName(ns))} starts <b>${esc(fmt(T.from))}</b>.</p>`}}
    if(!body)body=`<p class="empty" style="padding:4px 0">${brk?'Between semesters.':'No classes today.'}${nx?` Next: <b>${esc(nx.dt.toLocaleDateString(undefined,{weekday:'long'}))} ${esc(nx.c.start)}</b>, ${esc(nx.c.type.toLowerCase())} for ${esc(modOf(nx.c.mod)?.code||modOf(nx.c.mod)?.name||'a module')}${nx.n>1?` (${nx.n} classes that day)`:''}.`:''}</p>`}
  const left=tc.filter(c=>c.end>now).length;
  el.innerHTML=`<header><h2>Today’s classes</h2><span style="display:flex;gap:8px;align-items:center"><span class="note-s">${tc.length?(left?left+' still to go':'All done for today'):''}</span><a class="btn sm" href="#timetable">Timetable</a></span></header><div>${body}</div>`}
function renderTimetable(){if(ttSem==null)ttSem=viewSem();const d0=today(),w0=dow(d0),mon0=new Date(d0);mon0.setDate(mon0.getDate()-(w0-1));const now=hm();
  $$('#ttsem button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.s===ttSem));
  const T=S.terms[ttSem]||{},td=iso(d0);let mon=new Date(mon0);
  if(T.from&&td<T.from){mon=pdate(T.from);mon.setDate(mon.getDate()-(dow(mon)-1))}else if(T.until&&td>T.until){mon=pdate(T.until);mon.setDate(mon.getDate()-(dow(mon)-1))}
  const thisWeek=mon.getTime()===mon0.getTime(),w=thisWeek?w0:0;
  const wk=d=>Math.max(0,Math.ceil((pdate(d)-d0)/(7*864e5)));
  $('#ttTerm').textContent=T.from&&T.until?`${fmtS(T.from)} – ${fmtS(T.until)} · ${td<T.from?'starts in '+wk(T.from)+(wk(T.from)===1?' week':' weeks'):td>T.until?'finished':wk(T.until)<=1?'last week':wk(T.until)+' weeks left'}`:'Set your semester dates';
  const list=S.classes.filter(c=>inSem(c,ttSem));
  const used=new Set(list.map(c=>+c.day)),days=[1,2,3,4,5,...[6,7].filter(x=>used.has(x))];
  const cr=list.length,unset=S.modules.filter(m=>modSem(m)==null).length;$('#ttSub').textContent=cr?`${cr} ${cr===1?'class':'classes'} a week in ${semName(ttSem)} · tap Notes to open that class’s notes${unset?` · ${unset} ${unset===1?'module has':'modules have'} no semester set, so ${unset===1?'it shows':'they show'} in both`:''}`:`No classes in ${semName(ttSem)} yet. Add each weekly lecture, seminar or workshop once and it repeats every week.`;
  $('#tt').style.setProperty('--n',days.length);
  $('#tt').innerHTML=days.map(dn=>{const dt=new Date(mon);dt.setDate(mon.getDate()+dn-1);const ds=iso(dt),isT=dn===w;
    const l=list.filter(c=>+c.day===dn).sort((a,b)=>a.start<b.start?-1:1);
    return `<div class="ttd${isT?' now':''}${l.length?'':' emp'}"><header><span>${DAYS[dn-1]}</span>${isT?'<small>Today</small>':`<small style="color:var(--mute)">${dt.getDate()} ${esc(dt.toLocaleDateString(undefined,{month:'short'}))}</small>`}</header>
    ${l.map(c=>{const m=modOf(c.mod),on=activeOn(c,ds),live=isT&&on&&now>=c.start&&now<c.end;
      return `<div class="cls${on?'':' off'}${live?' live':''}" style="--c:${col(m)}"><span class="tm">${esc(c.start)}–${esc(c.end)}${live?'<span class="badge">Now</span>':''}</span><b style="font-size:15px">${esc(m?m.code||m.name:'No module')}</b><span class="ty">${esc(c.type)}${c.room?' · '+esc(c.room):''}</span>${on?'':`<span class="ty">${esc(offText(c,ds))}</span>`}
      <div class="acts"><button class="btn sm" data-act="cdoc" data-id="${esc(c.id)}">Notes</button><button class="ico" data-act="edit" data-kind="class" data-id="${esc(c.id)}" aria-label="Edit class">${IC.edit}</button><button class="ico" data-act="del" data-coll="classes" data-id="${esc(c.id)}" aria-label="Delete class">${IC.del}</button></div></div>`}).join('')||'<p class="empty" style="padding:2px 0;font-size:14px">Free</p>'}</div>`}).join('')}

/* calendar file (.ics) */
function icsText(o){o=o||S.cal||{};const R=num(o.rem)||2,L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Study Desk//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:Study Desk','X-PUBLISHED-TTL:PT1H','REFRESH-INTERVAL;VALUE=DURATION:PT1H'];
  const st=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,''),e=t=>String(t||'').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n');
  const dt=s=>String(s).replace(/-/g,''),tm=t=>String(t||'00:00').replace(':','')+'00',mc=id=>{const m=modOf(id);return m?(m.code||m.name):''};
  const al=(trig,txt)=>['BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+e(txt),'TRIGGER:'+trig,'END:VALARM'];
  const ev=(id,lines)=>L.push('BEGIN:VEVENT','UID:'+id+'@study-desk','DTSTAMP:'+st,...lines,'END:VEVENT');
  if(o.dl!==false)for(const t of S.tasks)if(t.status!=='done'&&t.due){const nx=pdate(t.due);nx.setDate(nx.getDate()+1);const md=mc(t.mod);
    ev('task-'+t.id,['DTSTART;VALUE=DATE:'+dt(t.due),'DTEND;VALUE=DATE:'+dt(iso(nx)),'SUMMARY:'+e('Due: '+t.title+(md?' ('+md+')':'')),'DESCRIPTION:'+e([(num(t.weight)!=null?t.weight+'% of the module':''),t.brief||''].filter(Boolean).join('\n')),'TRANSP:TRANSPARENT',
      ...al(R>1?`-P${R-1}DT15H`:'-PT15H',`${t.title} is due ${R===1?'tomorrow':'in '+R+' days'}`),...al('PT9H',`${t.title} is due today`)])}
  if(o.ex!==false)for(const x of S.exams)if(x.date&&num(x.grade)==null){const md=mc(x.mod),sum='SUMMARY:'+e('Exam: '+x.title+(md?' ('+md+')':''));
    if(x.time){const [h,mi]=x.time.split(':').map(Number),en=pad(Math.min(23,h+2))+':'+pad(mi||0);ev('exam-'+x.id,['DTSTART:'+dt(x.date)+'T'+tm(x.time),'DTEND:'+dt(x.date)+'T'+tm(en),sum,x.room?'LOCATION:'+e(x.room):'',...al(`-P${R}D`,`${x.title} exam in ${R} ${R===1?'day':'days'}`),...al('-PT2H',`${x.title} exam in 2 hours`)].filter(Boolean))}
    else{const nx=pdate(x.date);nx.setDate(nx.getDate()+1);ev('exam-'+x.id,['DTSTART;VALUE=DATE:'+dt(x.date),'DTEND;VALUE=DATE:'+dt(iso(nx)),sum,x.room?'LOCATION:'+e(x.room):'',...al(R>1?`-P${R-1}DT15H`:'-PT15H',`${x.title} exam ${R===1?'tomorrow':'in '+R+' days'}`)].filter(Boolean))}}
  if(o.cl!==false){const mon=today();mon.setDate(mon.getDate()-(dow(mon)-1));for(const c of S.classes){if(!c.day||!c.start||!c.end)continue;let d=new Date(mon);d.setDate(mon.getDate()+(+c.day-1));
    const d0=new Date(d),rs=termRanges(c);rs.forEach(({from,until},ri)=>{let d=new Date(d0);
    if(from){const f=pdate(from);while(d<f)d.setDate(d.getDate()+7)}if(until&&iso(d)>until)return;const ds=dt(iso(d)),m=modOf(c.mod);
    ev('class-'+c.id+(rs.length>1?'-s'+(ri+1):''),['DTSTART:'+ds+'T'+tm(c.start),'DTEND:'+ds+'T'+tm(c.end),'RRULE:FREQ=WEEKLY'+(until?';UNTIL='+dt(until)+'T235959':''),'SUMMARY:'+e(c.type+': '+(m?m.code||m.name:'Class')),c.room?'LOCATION:'+e(c.room):'',m&&m.name?'DESCRIPTION:'+e(m.name):''].filter(Boolean))})}}
  L.push('END:VCALENDAR');
  return L.map(l=>{let out='',u=l;while(new TextEncoder().encode(u).length>73){let k=73;while(new TextEncoder().encode(u.slice(0,k)).length>73)k--;out+=u.slice(0,k)+'\r\n ';u=u.slice(k)}return out+u}).join('\r\n')+'\r\n'}
const calUrl=()=>SY.token&&SY.cal&&SY.login?`gist.githubusercontent.com/${encodeURIComponent(SY.login)}/${encodeURIComponent(SY.cal)}/raw/${CFILE}`:'';
function openCal(){$('#mfields').oninput=null;editing={kind:'cal'};const o=S.cal,u=calUrl();$('#mtitle').textContent='Add to calendar';$('#msave').textContent='Download calendar file';
  if(SY.token&&SY.gist)syCalPush(true).then(()=>{if(!u&&calUrl()&&editing&&editing.kind==='cal')openCal()});
  const n={dl:S.tasks.filter(t=>t.status!=='done'&&t.due).length,ex:S.exams.filter(x=>x.date&&num(x.grade)==null).length,cl:S.classes.length};
  $('#mfields').innerHTML=`<p class="wide note-s" style="margin:0">Puts your deadlines, exams and classes into your iPhone, Mac or Google calendar, with reminders so nothing sneaks up on you.</p>
  <div class="wide calopt">${[['dl','Assignment deadlines',n.dl],['ex','Exams',n.ex],['cl','Weekly classes from your timetable',n.cl]].map(([k,l,c])=>`<label class="ckl"><input type="checkbox" class="chk" name="${k}"${o[k]!==false?' checked':''}><span>${l} <span class="note-s">(${c})</span></span></label>`).join('')}</div>
  <label class="fld wide"><span>Remind me about deadlines and exams</span><select name="rem">${[[1,'1 day before'],[2,'2 days before'],[3,'3 days before'],[7,'1 week before']].map(([v,l])=>`<option value="${v}"${+o.rem===v?' selected':''}>${l}</option>`).join('')}</select></label>
  ${u?`<div class="wide synbox on"><h3>Best option: subscribe</h3><p class="note-s" style="margin:4px 0 8px">Because sync is on, your calendar can update itself whenever you add or change a deadline. Do this once on each device.</p>
    <div class="gtools"><a class="btn sm pri" href="webcal://${esc(u)}">Subscribe in Calendar</a><button type="button" class="btn sm" data-act="calcopy">Copy link</button></div>
    <p class="note-s" style="margin:8px 0 0">iPhone and Mac: tap Subscribe, then Subscribe again. Android: in Google Calendar on a computer, choose Other calendars, then From URL, and paste the link.</p></div>`
   :`<p class="wide note-s" style="margin:0">Tap <b>Download calendar file</b>, then open it and choose <b>Add All</b>. If you add more deadlines later, download it again. ${inClaude?'':SY.token&&SY.gist?'Setting up your subscription link… it appears here in a moment.':'Tip: turn on sync (the arrow at the top) and you can subscribe instead, so your calendar updates by itself.'}</p>`}`;
  $('#modal').hidden=false}
function calDownload(){const txt=icsText(S.cal);try{const u=URL.createObjectURL(new Blob([txt],{type:'text/calendar;charset=utf-8'})),l=document.createElement('a');l.href=u;l.download='study-desk.ics';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),8000);toast(inClaude?'Calendar files can’t download inside Claude. This works in the app on your Home Screen':'Calendar file ready. Open it and choose Add All')}catch(e){toast('Couldn’t make the calendar file here')}}

/* degree settings */
function openDegree(){editing={kind:'degree'};const D=S.degree;$('#mtitle').textContent='Degree settings';$('#msave').textContent='Save';
  $('#mfields').innerHTML=`<label class="fld"><span>Year you’re in now</span><select name="cur">${[1,2,3,4].map(y=>`<option value="${y}"${+D.cur===y?' selected':''}>Year ${y}</option>`).join('')}</select></label>
  <label class="fld"><span>Degree result you’re aiming for</span><select name="target">${CLASSES.map(([v,n])=>`<option value="${v}"${+D.target===v?' selected':''}>${n} (${v}%+)</option>`).join('')}</select></label>
  <div class="wide"><p class="note-s" style="margin:0 0 8px">How much each year counts towards your final degree. Check your course handbook. Many UK degrees use Year 1 = 0%, Year 2 = 40%, Year 3 = 60%.</p>
  <div class="yrtab"><span></span><span class="note-s">Counts towards degree %</span><span class="note-s">Final year average, if you already know it (optional)</span>
  ${[1,2,3,4].map(y=>`<b>Year ${y}</b><input name="w${y}" type="number" min="0" max="100" step="any" inputmode="decimal" value="${esc(D.w[y]??0)}" aria-label="Year ${y} counts percent"><input name="m${y}" type="number" min="0" max="100" step="any" inputmode="decimal" placeholder="Uses your modules" value="${esc(D.manual?.[y]??'')}" aria-label="Year ${y} known average">`).join('')}</div>
  <p class="note-s" style="margin:8px 0 0" id="wsum"></p></div>
  <p class="wide note-s" style="margin:0">To put a module in a year, edit the module and choose its Year of study. Modules without one count as the year you’re in now.</p>`;
  const upd=()=>{if(!$('#wsum'))return;const t=[1,2,3,4].reduce((a,y)=>a+(+$('#mform').elements['w'+y].value||0),0);$('#wsum').textContent=`Adds up to ${t}%${t===100?'':' (it’s usually 100%)'}`};upd();$('#mfields').oninput=upd;
  $('#modal').hidden=false}
function overall(){let s=0,c=0;for(const m of S.modules){const st=stats(m),cr=num(m.credits)||0;if(st.cur!=null&&cr){s+=st.cur*cr;c+=cr}}return c?s/c:null}
function agenda(){return [...S.tasks.filter(t=>t.status!=='done'&&t.due).map(t=>({k:'task',id:t.id,title:t.title,mod:t.mod,date:t.due,meta:`${num(t.weight)??0}% · ${STATUS[t.status]||''}`})),
  ...S.exams.filter(e=>num(e.grade)==null&&e.date&&until(e.date)>=0).map(e=>({k:'exam',id:e.id,title:e.title,mod:e.mod,date:e.date,meta:['Exam',e.time,e.room].filter(Boolean).join(' · ')}))].sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0)}
const weekStart=()=>{const d=today();d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()};
const urg=n=>n<0?'late':n<=3?'soon':'';

function renderOverview(){
  const h=new Date().getHours();renderToday();
  $('#sample').innerHTML=S.sample?`<div class="glass banner"><span>You’re looking at sample modules and deadlines. Edit them, or clear everything and add your own.</span><button class="btn sm" data-act="fresh">Start fresh</button></div>`:'';
  const ag=agenda(),nx=ag.find(x=>until(x.date)>=0),od=ag.filter(x=>until(x.date)<0).length;
  const greet=(h<12?'Good morning':h<18?'Good afternoon':'Good evening')+' · '+new Date().toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long'});
  if(nx){const n=until(nx.date);$('#next').innerHTML=`<div class="lab">${esc(greet)}</div><div class="lab" style="margin-top:14px">Next up</div><div class="count">${n===0?'Today':n}${n?`<small>${n===1?'day':'days'}</small>`:''}</div><h2>${esc(nx.title)}</h2><p class="sub">${tag(nx.mod)} &nbsp;${esc(fmt(nx.date))} · ${esc(nx.meta)}</p>${od?`<p class="late" style="margin:8px 0 0;font-weight:700">${od} overdue ${od>1?'items':'item'}</p>`:''}`}
  else $('#next').innerHTML=`<div class="lab">${esc(greet)}</div><div class="count" style="font-size:48px">All clear</div><p class="sub">No upcoming deadlines. Add assignments and exams to see a countdown.</p>`;
  const dg=degree(),ov=dg.proj!=null?dg.proj:overall(),ovl=dg.proj!=null?'Degree average':'Average so far',wk=ag.filter(x=>x.k==='task'&&until(x.date)>=0&&until(x.date)<7).length;
  const ne=S.exams.filter(e=>e.date&&until(e.date)>=0).sort((a,b)=>a.date<b.date?-1:1)[0];
  const mins=S.sessions.filter(s=>s.at>=weekStart()).reduce((a,s)=>a+s.min,0);
  $('#kpis').innerHTML=[[pct(ov),ov==null?ovl:ovl+' · '+cls(ov)],[wk,'Assignments due in 7 days'],[ne?until(ne.date)+' days':'–',ne?'Until '+ne.title:'No exams booked'],[Math.floor(mins/60)+'h '+pad(mins%60)+'m','Focused this week']].map(([b,s])=>`<div class="kpi"><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
  let st='';for(let i=0;i<14;i++){const d=plus(i),dt=pdate(d),items=ag.filter(x=>x.date===d);
    st+=`<div class="day${i===0?' now':''}${dt.getDay()%6===0?' we':''}"><header><span>${dt.toLocaleDateString(undefined,{weekday:'short'})}</span><b>${dt.getDate()}</b></header>${items.map(x=>`<button class="pill${x.k==='exam'?' ex':''}" style="border-color:${col(modOf(x.mod))}" data-act="edit" data-kind="${x.k}" data-id="${esc(x.id)}" title="${esc(x.title)}">${x.k==='exam'?'Exam: ':''}${esc(x.title)}</button>`).join('')}</div>`}
  $('#strip').innerHTML=st;
  $('#up').innerHTML=ag.slice(0,6).map(x=>{const n=until(x.date);return `<div class="row">${x.k==='task'?`<input type="checkbox" class="chk" data-act="tdone" data-id="${esc(x.id)}" aria-label="Mark submitted">`:'<span style="width:22px;text-align:center;color:var(--gold);font-weight:700">E</span>'}<div class="t"><div>${esc(x.title)}</div>${tag(x.mod)}</div><span class="when ${urg(n)}">${rel(n)}</span></div>`}).join('')||'<p class="empty">Nothing due. Nice.</p>';
  const open=S.todos.filter(t=>!t.done).length;$('#todoCount').textContent=S.todos.length?open+' open':'';
  $('#todos').innerHTML=[...S.todos].sort((a,b)=>a.done-b.done).map(t=>`<div class="row"><input type="checkbox" class="chk" data-act="todo" data-id="${esc(t.id)}"${t.done?' checked':''} aria-label="Done"><div class="t"><div class="${t.done?'done-t':''}" style="white-space:normal">${esc(t.text)}</div></div><button class="ico" data-act="tododel" data-id="${esc(t.id)}" aria-label="Delete to-do">${IC.del}</button></div>`).join('')||'<p class="empty">Quick jobs go here: emails, printing, booking rooms.</p>';
  $('#grades').innerHTML=S.modules.map(gradeBlock).join('')||'<p class="empty">Add modules to track grades.</p>';
  const by={};for(const s of S.sessions)if(s.at>=weekStart())by[s.mod||'']=(by[s.mod||'']||0)+s.min;
  const mx=Math.max(1,...Object.values(by));$('#studyTotal').textContent=Math.floor(mins/60)+'h '+pad(mins%60)+'m';
  const rs=[...S.sessions].sort((a,b)=>b.at-a.at).slice(0,5);
  $('#recent').innerHTML=rs.length?`<div class="note-s" style="margin-top:10px">Recent sessions</div><div class="recent">${rs.map(x=>{const m=modOf(x.mod);return `<div class="row"><div class="t"><div>${esc(fmtMin(x.min))} · ${esc(m?m.code||m.name:'General')}</div></div><span class="note-s">${esc(new Date(x.at).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'}))}</span><button class="ico" data-act="sesdel" data-at="${esc(x.at)}" aria-label="Delete session">${IC.del}</button></div>`}).join('')}</div>`:'';
  $('#study').innerHTML=Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([k,v])=>{const m=modOf(k);return `<div class="bar"><span class="tag" style="overflow:hidden">${esc(m?m.code||m.name:'General')}</span><div class="meter"><i style="width:${v/mx*100}%;background:${col(m)}"></i></div><b>${Math.floor(v/60)}h ${pad(v%60)}m</b></div>`}).join('')||'<p class="empty">Finish a focus session to log time here.</p>';
  const tv=$('#tmod').value;$('#tmod').innerHTML=modOpts(tv,'General study');
}
function renderModules(){
  const cr=S.modules.reduce((a,m)=>a+(num(m.credits)||0),0),ov=overall();
  $('#modSub').textContent=`${S.modules.length} ${S.modules.length===1?"module":"modules"} · ${cr} credits${ov!=null?' · credit-weighted average '+pct(ov)+' ('+cls(ov)+')':''}`;
  const card=m=>{const s=stats(m),open=S.tasks.filter(t=>t.mod===m.id&&t.status!=='done').length,ex=S.exams.filter(e=>e.mod===m.id&&e.date&&until(e.date)>=0).sort((a,b)=>a.date<b.date?-1:1)[0];
    let need='No target set.';if(s.tgt!=null){need=s.rem<=0?(s.cur>=s.tgt?'Target reached.':'All work marked.'):s.need<=0?`Target of ${s.tgt}% already secured.`:s.need>100?`Target of ${s.tgt}% is out of reach; max possible is ${((s.cur||0)*s.w/100+s.rem).toFixed(1)}%.`:`Need <b>${s.need.toFixed(1)}%</b> on the remaining ${s.rem}% to reach ${s.tgt}%.`}
    return `<article class="glass pad card mod"><header><span class="code"><i style="background:${col(m)}"></i>${esc(m.code)} · ${esc(num(m.credits)??0)} credits</span><span><button class="ico" data-act="edit" data-kind="module" data-id="${esc(m.id)}" aria-label="Edit module">${IC.edit}</button><button class="ico" data-act="del" data-coll="modules" data-id="${esc(m.id)}" aria-label="Delete module">${IC.del}</button></span></header>
    <div><h3>${esc(m.name)}</h3>${m.lecturer?`<p class="sub" style="margin-top:4px">${esc(m.lecturer)}</p>`:''}</div>
    <div class="mline"><span>Secured so far<br><span class="big" style="color:var(--acc)">${(Math.round(s.gw/10)/10).toLocaleString(undefined,{maximumFractionDigits:1})}%</span><br>of the whole module</span><span style="text-align:right">Average on marked work<br><span class="big" style="color:var(--ink)">${pct(s.cur)}</span><br>${s.w}% assessed · ${open} open ${open===1?'task':'tasks'}</span></div>
    <div class="meter"><i style="width:${Math.min(100,s.w)}%;background:${col(m)}"></i></div>
    <div class="need">${need}</div>${ex?`<div class="mline"><span>Next exam</span><span>${esc(fmt(ex.date))} · ${until(ex.date)} days</span></div>`:''}</article>`};
  if(modView==null)modView=viewSem();$$('#modsem button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===String(modView)));
  const shown=modView==='all'?S.modules:S.modules.filter(m=>modYear(m)===S.degree.cur&&[modView,'both',null].includes(modSem(m)));
  {let a=0,c=0;for(const m of shown){const st=stats(m),k=num(m.credits)||0;if(st.cur!=null&&k){a+=st.cur*k;c+=k}}const cr2=shown.reduce((t,m)=>t+(num(m.credits)||0),0);
   $('#modSemInfo').textContent=modView==='all'?'Every module, grouped by year and semester':`Year ${S.degree.cur} · ${shown.length} ${shown.length===1?'module':'modules'} · ${cr2} credits${c?` · average ${pct(a/c)} (${cls(a/c)})`:''}${modView===curSem()&&!inBreak()?' · this semester':''}`}
  const yrs=new Set(shown.map(modYear)),cy=S.degree.cur,cs=curSem(),order=v=>v===1?1:v===2?2:v==='both'?3:4,groups={};
  for(const m of shown){const k=modYear(m)+'|'+(modSem(m)??'none');(groups[k]=groups[k]||[]).push(m)}
  const keys=Object.keys(groups).sort((a,b)=>{const [ya,sa]=a.split('|'),[yb,sb]=b.split('|'),pa=+ya===cy?0:+ya>cy?1:2,pb=+yb===cy?0:+yb>cy?1:2;return pa-pb||+yb-+ya||order(sa==='none'?null:sa==='both'?'both':+sa)-order(sb==='none'?null:sb==='both'?'both':+sb)});
  $('#mods').innerHTML=keys.map(k=>{const [y,sv]=k.split('|'),sem=sv==='none'?null:sv==='both'?'both':+sv,ms=groups[k];let a=0,c=0;for(const m of ms){const st=stats(m),cr=num(m.credits)||0;if(st.cur!=null&&cr){a+=st.cur*cr;c+=cr}}
    const cr=ms.reduce((t,m)=>t+(num(m.credits)||0),0),now=+y===cy&&(sem===cs||sem==='both');
    return `<div class="semh"><h2>${yrs.size>1?`Year ${esc(y)} · `:''}${esc(semName(sem))}${now&&sem!=='both'?`<span class="badge">${inBreak()?'Up next':'Now'}</span>`:''}</h2><span class="note-s">${ms.length} ${ms.length===1?'module':'modules'} · ${cr} credits${c?` · average ${pct(a/c)} (${cls(a/c)})`:''}${sem==null?' · edit a module to choose its semester':''}</span></div>`+ms.map(card).join('')}).join('')||(S.modules.length?`<div class="glass pad empty">No ${esc(semName(modView))} modules in Year ${esc(S.degree.cur)} yet. Add one, or edit a module and choose its semester.</div>`:'<div class="glass pad empty">No modules yet. Add your first one to start tracking.</div>');
}
let tf='open',tv='list';const openA=new Set();
const tprog=t=>{const st=t.steps||[];if(st.length)return {d:st.filter(x=>x.done).length,n:st.length,p:st.filter(x=>x.done).length/st.length*100};return {d:0,n:0,p:t.status==='done'?100:t.status==='doing'?50:0}};
const isLate=t=>t.status!=='done'&&t.due&&until(t.due)<0;
function taskRow(t){const n=t.due?until(t.due):null,g=num(t.grade),pr=tprog(t),m=modOf(t.mod),st=t.status||'todo';
  const right=st==='done'?(g!=null?`<span class="gr">${esc(g)}%</span><br><small class="note-s">${t.score?esc(t.score)+' · ':''}${cls(g)}</small>`:'<small class="note-s">Awaiting mark</small>'):`<span class="when ${urg(n)}">${n==null?'No date':rel(n)}</span>`;
  return `<details class="as st-${esc(st)}" data-id="${esc(t.id)}"${openA.has(t.id)?' open':''}><summary><span class="sdot"></span>
  <div><div class="ttl">${esc(t.title)}</div><div class="meta">${tag(t.mod)}<span>Due ${esc(fmt(t.due))}</span><span>${esc(num(t.weight)??'–')}% of module</span>${isLate(t)?'<span class="late" style="font-weight:700">Overdue</span>':''}</div></div>
  <div class="prog"><div class="meter"><i style="width:${pr.p}%"></i></div><small>${pr.n?`${pr.d} of ${pr.n} steps`:Math.round(pr.p)+'% done'}</small></div>
  <span class="spill">${esc(STATUS[st]||st)}</span><div style="text-align:right">${right}</div></summary>
  <div class="asb"><div class="card" style="gap:4px"><h3>Checklist</h3>
    ${(t.steps||[]).map(x=>`<div class="step"><label><input type="checkbox" class="chk" data-act="step" data-id="${esc(t.id)}" data-s="${esc(x.id)}"${x.done?' checked':''}><span class="${x.done?'done-t':''}">${esc(x.t)}</span></label><button class="ico" data-act="stepdel" data-id="${esc(t.id)}" data-s="${esc(x.id)}" aria-label="Remove step">${IC.del}</button></div>`).join('')||'<p class="empty" style="padding:4px 0">No steps yet.</p>'}
    <form class="stepf" data-id="${esc(t.id)}"><input name="s" data-stepin="${esc(t.id)}" placeholder="Add a step" aria-label="Add a step" autocomplete="off"><button class="btn sm">Add</button></form>
    ${!(t.steps||[]).length?`<button class="btn sm" data-act="stepdef" data-id="${esc(t.id)}" style="justify-self:start;margin-top:6px">Use the standard checklist</button>`:''}</div>
  <div class="card"><div class="fgrid2"><label class="fld"><span>Status</span><select data-ch="status" data-id="${esc(t.id)}">${Object.entries(STATUS).map(([k,v])=>`<option value="${k}"${st===k?' selected':''}>${v}</option>`).join('')}</select></label>
    <label class="fld"><span>Grade (% or 80/100)</span><input data-tf="grade" data-id="${esc(t.id)}" inputmode="decimal" value="${esc(t.score||t.grade||'')}" placeholder="Once marked"></label></div>
    ${t.brief?`<div class="fld"><span>Brief</span><p class="brief">${esc(t.brief)}</p></div>`:''}
    <label class="fld"><span>Feedback and what to improve</span><textarea data-tf="feedback" data-id="${esc(t.id)}" rows="3" placeholder="Paste tutor feedback here">${esc(t.feedback||'')}</textarea></label>
    <div class="gtools"><button class="btn sm" data-act="tdoc" data-id="${esc(t.id)}">${S.notes.some(n=>n.task===t.id)?'Open working doc':'Create working doc'}</button><button class="btn sm" data-act="edit" data-kind="task" data-id="${esc(t.id)}">Edit details</button><button class="ico" data-act="del" data-coll="tasks" data-id="${esc(t.id)}" aria-label="Delete assignment">${IC.del}</button></div></div></div></details>`}
function renderTasks(){
  if(asView==null)asView=viewSem();$$('#asem button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===String(asView)));
  const semMods=S.modules.filter(m=>asView==='all'||[asView,'both',null].includes(modSem(m)));
  let mf=$('#tmodf').value;if(mf&&!semMods.some(m=>m.id===mf))mf='';
  $('#tmodf').innerHTML=`<option value="">${asView==='all'?'All modules':'All '+esc(semName(asView))+' modules'}</option>`+semMods.map(m=>`<option value="${esc(m.id)}"${m.id===mf?' selected':''}>${esc((m.code?m.code+' · ':'')+m.name)}</option>`).join('');
  const pool=S.tasks.filter(t=>taskInSem(t,asView)&&(!mf||t.mod===mf)),cnt=f=>pool.filter(f).length;
  const gs=pool.map(t=>num(t.grade)).filter(v=>v!=null),avg=gs.length?gs.reduce((a,b)=>a+b,0)/gs.length:null;
  const F={all:()=>true,open:t=>t.status!=='done',todo:t=>(t.status||'todo')==='todo',doing:t=>t.status==='doing',done:t=>t.status==='done',late:isLate};
  $('#tsum').innerHTML=[['open','Still to do','',cnt(F.open)],['todo','Not started','st-todo',cnt(F.todo)],['doing','In progress','st-doing',cnt(F.doing)],['done','Submitted','st-done',cnt(F.done)],['late','Overdue','st-todo',cnt(F.late)]].map(([k,l,c,v])=>`<button class="sum ${c}" data-act="tf" data-f="${k}" aria-pressed="${tf===k}"><b>${v}</b><span>${c?'<i class="sdot" style="width:8px;height:8px;box-shadow:none"></i>':''}${l}</span></button>`).join('');
  $('#taskSub').textContent=`${asView==='all'?'':semName(asView)+' · '}${pool.length} ${pool.length===1?'assignment':'assignments'} · ${cnt(F.done)} submitted${avg!=null?' · average grade '+avg.toFixed(1)+'% ('+cls(avg)+')':''}${tf!=='open'?' · showing '+({all:'all',todo:'not started',doing:'in progress',done:'submitted',late:'overdue'}[tf]):''}`;
  const list=pool.filter(F[tf]||F.open).sort((a,b)=>(a.status==='done')-(b.status==='done')||(a.status==='done'?(a.due<b.due?1:-1):(a.due<b.due?-1:1)));
  if(!list.length){$('#tasks').innerHTML=`<div class="glass pad empty">${!S.tasks.length?'No assignments yet. Add one and choose its module from your list.':!pool.length&&asView!=='all'?`No ${esc(semName(asView))} assignments yet.${semMods.length?'':` Add ${esc(semName(asView))} modules first, then their assignments.`}`:'Nothing in this view. Pick another box above.'}</div>`;return}
  if(tv==='mod'){const ids=[...semMods.map(m=>m.id),''];
    $('#tasks').innerHTML=ids.map(id=>{const l=list.filter(t=>(modOf(t.mod)?t.mod:'')===id);if(!l.length)return '';const m=modOf(id),all=S.tasks.filter(t=>(modOf(t.mod)?t.mod:'')===id),dn=all.filter(t=>t.status==='done').length;
      return `<section class="mgrp"><header><h3><i style="background:${col(m)}"></i>${esc(m?(m.code?m.code+' · ':'')+m.name:'No module')}</h3><span class="note-s">${dn} of ${all.length} submitted${m&&stats(m).cur!=null?' · module mark so far '+pct(stats(m).cur):''}</span></header>${l.map(taskRow).join('')}</section>`}).join('')}
  else $('#tasks').innerHTML=list.map(taskRow).join('');
}
function weightHint(){const f=$('#mform'),sel=f.elements.mod,h=$('#mhint');if(!sel||!h)return;const m=modOf(sel.value);
  if(!S.modules.length){h.textContent='No modules yet. Add them in the Modules tab and they will appear in this list.';return}
  if(!m){h.textContent='Not linked to a module.';return}
  const others=[...S.tasks,...S.exams].filter(x=>x.mod===m.id&&x.id!==editing?.id),used=others.reduce((a,x)=>a+(num(x.weight)||0),0),left=Math.max(0,100-used);
  h.innerHTML=`<b>${esc(m.name)}</b>${m.lecturer?' · '+esc(m.lecturer):''}<br>${others.length} other assessments use ${used}% of this module, so <b>${left}%</b> is unassigned.`;
  const w=f.elements.weight;if(w)w.placeholder=left?left+'% unassigned':'';}
function examCard(e){const n=e.date?until(e.date):null,g=num(e.grade),p=num(e.prep)||0;
  return `<article class="glass pad card exam"><header>${tag(e.mod)}<span><button class="ico" data-act="edit" data-kind="exam" data-id="${esc(e.id)}" aria-label="Edit exam">${IC.edit}</button><button class="ico" data-act="del" data-coll="exams" data-id="${esc(e.id)}" aria-label="Delete exam">${IC.del}</button></span></header>
  ${g!=null?`<div class="dd" style="color:var(--acc)">${esc(g)}%<small>${e.score?esc(e.score):'result'}</small></div>`:n!=null&&n>=0?`<div class="dd">${n===0?'Today':n}${n?'<small>days</small>':''}</div>`:'<div class="dd" style="color:var(--mute)">Sat<small>awaiting result</small></div>'}
  <h3 style="font-size:19px">${esc(e.title)}</h3><p class="sub" style="margin:0">${esc(fmt(e.date))}${e.time?' · '+esc(e.time):''}${e.room?' · '+esc(e.room):''} · ${esc(num(e.weight)??'–')}% of module</p>
  ${g==null&&(n==null||n>=0)?`<label class="fld"><span>Revision confidence: <output id="po-${esc(e.id)}">${p}%</output></span><input type="range" min="0" max="100" step="5" value="${p}" data-ch="prep" data-id="${esc(e.id)}"></label>`:''}</article>`}
function renderExams(){
  const up=S.exams.filter(e=>num(e.grade)==null&&(!e.date||until(e.date)>=0)).sort((a,b)=>a.date<b.date?-1:1),past=S.exams.filter(e=>!up.includes(e)).sort((a,b)=>a.date<b.date?1:-1);
  $('#examSub').textContent=up.length?`${up.length} coming up · first in ${up[0].date?until(up[0].date):'?'} days`:'No upcoming exams';
  $('#exams').innerHTML=up.map(examCard).join('')||'<div class="glass pad empty">No exams booked. Add your exam timetable here.</div>';
  $('#pastEx').innerHTML=past.length?`<h2 style="margin:10px 0 14px">Sat and marked</h2><div class="exams">${past.map(examCard).join('')}</div>`:'';
}
const KINDS={lecture:'Lecture notes',seminar:'Seminar',working:'Workings',revision:'Revision',other:'Note'};
const FOLD='<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';
const DOCI='<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/></svg>';
let curF='',cur=null;
const fpath=id=>{const p=[];let f=S.folders.find(x=>x.id===id),g=0;while(f&&g++<50){p.unshift(f);const pid=f.parent;f=S.folders.find(x=>x.id===pid)}return p};
const kids=id=>S.folders.filter(f=>(f.parent||'')===id).sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));
const desc=id=>{const out=[id];for(const k of kids(id))out.push(...desc(k.id));return out};
const docsIn=id=>S.notes.filter(n=>(n.folder||'')===id).sort((a,b)=>b.updated-a.updated);
const fcount=id=>{const ids=desc(id);return S.notes.filter(n=>ids.includes(n.folder||'')).length};
const ficon=f=>{const m=f&&modOf(f.mod);return `<span class="fi" style="--fc:${m?col(m):'var(--acc)'}">${FOLD}</span>`};
const crumbs=(id,last)=>`<nav class="crumbs" aria-label="Folder path"><button data-act="fopen" data-id="">All files</button>${fpath(id).map(f=>`<span>/</span><button data-act="fopen" data-id="${esc(f.id)}">${esc(f.name)}</button>`).join('')}${last!=null?`<span>/</span><b>${esc(last||'Untitled')}</b>`:''}</nav>`;
function folderOpts(sel){const w=(p,d)=>kids(p).map(f=>`<option value="${esc(f.id)}"${f.id===sel?' selected':''}>${'  '.repeat(d)}${esc(f.name)}</option>`+w(f.id,d+1)).join('');return `<option value="">Top level</option>`+w('',0)}
const dshort=s=>s?pdate(s).toLocaleDateString(undefined,{day:'numeric',month:'short'}):'';
function docRow(n,path){const m=modOf(n.mod),where=path?fpath(n.folder||'').map(f=>f.name).join(' / ')||'Top level':'';
  return `<button class="drow" data-act="dopen" data-id="${esc(n.id)}"><span class="fi doc">${DOCI}</span><span class="t"><b>${esc(n.title||'Untitled')}</b><small>${esc([where,m&&m.code,n.date&&dshort(n.date),(n.body||'').slice(0,70)].filter(Boolean).join(' · '))}</small></span><span class="kind">${esc(KINDS[n.kind]||'Note')}</span></button>`}
function renderTree(){const br=(p,d)=>kids(p).map(f=>`<button class="tnode" style="padding-left:${10+d*16}px" data-act="fopen" data-id="${esc(f.id)}" aria-current="${f.id===curF&&!cur}">${ficon(f)}<span>${esc(f.name)}</span><small>${fcount(f.id)||''}</small></button>${br(f.id,d+1)}`).join('');
  $('#tree').innerHTML=`<button class="tnode" data-act="fopen" data-id="" aria-current="${curF===''&&!cur}">${ficon(null)}<span>All files</span><small>${S.notes.length||''}</small></button>`+br('',1)}
function renderFiles(){
  if(curF&&!S.folders.find(f=>f.id===curF))curF='';if(cur&&!S.notes.find(n=>n.id===cur))cur=null;renderTree();
  const q=$('#nq').value.trim().toLowerCase(),m=$('#fmain');
  if(q){m.dataset.id='';const r=S.notes.filter(n=>((n.title||'')+' '+(n.body||'')+' '+JSON.stringify(n.grid||'')).toLowerCase().includes(q)).sort((a,b)=>b.updated-a.updated);
    m.innerHTML=`<h2>${r.length} ${r.length===1?'result':'results'} for “${esc(q)}”</h2><div class="dlist">${r.map(n=>docRow(n,1)).join('')}</div>`;return}
  if(cur)return renderEditor();
  m.dataset.id='';const f=S.folders.find(x=>x.id===curF),sub=kids(curF),docs=docsIn(curF);
  let empty='';
  if(!sub.length&&!docs.length)empty=f?`<p class="empty">This folder is empty. Add documents for lectures and seminars, or folders inside it.</p><div class="gtools"><button class="btn pri sm" data-act="dnew">+ Document</button><button class="btn sm" data-act="fnew">+ Folder</button>${S.modules.length?'<button class="btn sm" data-act="fmods">+ A folder per module</button>':''}</div>`
    :`<p class="empty">No folders yet. Start with a folder for each semester, then add a folder per module inside.</p><div class="gtools"><button class="btn pri sm" data-act="fsem">Create Semester 1 and Semester 2</button><button class="btn sm" data-act="fnew">+ Folder</button></div>`;
  m.innerHTML=`<div class="fhead">${crumbs(curF)}${f?`<span class="gtools"><button class="btn sm" data-act="fmods">+ Module folders</button><button class="btn sm" data-act="fren">Rename</button><button class="ico" data-act="fdel" aria-label="Delete folder">${IC.del}</button></span>`:''}</div>
  <h2 class="fname">${f?esc(f.name):'All files'}</h2>
  ${sub.length?`<div class="fcards">${sub.map(x=>`<button class="fcard" data-act="fopen" data-id="${esc(x.id)}">${ficon(x)}<b>${esc(x.name)}</b><small>${kids(x.id).length?kids(x.id).length+' folders · ':''}${fcount(x.id)} ${fcount(x.id)===1?'document':'documents'}</small></button>`).join('')}</div>`:''}
  ${docs.length?`<div class="dlist">${docs.map(n=>docRow(n)).join('')}</div>`:''}${empty}`}
function renderEditor(){const n=S.notes.find(x=>x.id===cur),m=$('#fmain');if(!n)return;
  if(m.dataset.id===n.id)return;m.dataset.id=n.id;
  m.innerHTML=`<div class="fhead" id="dcrumb">${crumbs(n.folder||'',n.title)}</div>
  <div class="ned"><div style="display:flex;gap:6px;align-items:center"><input class="ttlin" id="ntitle" aria-label="Document title" placeholder="Untitled document"><button class="btn sm" data-act="dclose">Done</button><button class="ico" data-act="ndel" aria-label="Delete document">${IC.del}</button></div>
  <div class="dmeta"><label class="fld"><span>Type</span><select id="nkind">${Object.entries(KINDS).map(([k,v])=>`<option value="${k}"${(n.kind||'other')===k?' selected':''}>${v}</option>`).join('')}</select></label>
  <label class="fld"><span>Module</span><select id="nmodsel">${modOpts(n.mod,'No module')}</select></label>
  <label class="fld"><span>Session date</span><input type="date" id="ndate"></label>
  <label class="fld"><span>Folder</span><select id="nfolder">${folderOpts(n.folder||'')}</select></label></div>
  <textarea id="nbody" aria-label="Document text" placeholder="Lecture notes, seminar answers, questions to ask…"></textarea>
  <div id="gridw" class="card"></div><span class="note-s" id="nwc"></span></div>`;
  $('#ntitle').value=n.title||'';$('#nbody').value=n.body||'';$('#ndate').value=n.date||'';renderGrid(n);wc(n)}
const pnum=v=>{let s=String(v??'').trim();if(!s)return null;const neg=/^\(.*\)$/.test(s);s=s.replace(/[(),£$€\s]/g,'').replace('−','-');if(s===''||isNaN(+s))return null;return neg?-Math.abs(+s):+s};
const afmt=v=>{const a=Math.abs(v).toLocaleString(undefined,{maximumFractionDigits:2});return v<0?`(${a})`:a};
function renderGrid(n){const g=$('#gridw');
  if(!n.grid){g.innerHTML=`<div class="gtools"><button class="btn sm" data-act="gadd">+ Workings table</button><span class="note-s">For goodwill, T-accounts or NPV workings. Number columns total automatically; write negatives as (500) or −500.</span></div>`;return}
  g.innerHTML=`<h3>Workings</h3><div class="scroll"><table class="gridt"><tbody>${n.grid.map((r,i)=>`<tr>${r.map((c,j)=>`<td><input data-gr="${i}" data-gc="${j}" class="${i===0?'gh':''} ${j>0?'gn':''}" value="${esc(c)}" aria-label="Row ${i+1}, column ${j+1}"></td>`).join('')}</tr>`).join('')}</tbody><tfoot><tr id="gtot"></tr></tfoot></table></div>
  <div class="gtools"><button class="btn sm" data-act="grow">+ Row</button><button class="btn sm" data-act="gcol">+ Column</button><button class="btn sm" data-act="growx">− Row</button><button class="btn sm" data-act="gcolx">− Column</button><button class="btn sm" data-act="gdel">Remove table</button></div>`;renderTotals(n)}
function renderTotals(n){const cols=n.grid[0]?.length||0;let h='';for(let j=0;j<cols;j++){if(j===0){h+='<td>Total</td>';continue}let t=0,any=false;for(let i=1;i<n.grid.length;i++){const v=pnum(n.grid[i][j]);if(v!=null){t+=v;any=true}}h+=`<td>${any?esc(afmt(t)):''}</td>`}$('#gtot').innerHTML=h}
const wc=n=>{const w=(n.body||'').trim().split(/\s+/).filter(Boolean).length;$('#nwc').textContent=`${w} words · edited ${new Date(n.updated).toLocaleString(undefined,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}`};
let nt;const later=()=>{clearTimeout(nt);nt=setTimeout(save,400)};
const FIELDS={ntitle:'title',nbody:'body',nmodsel:'mod',nkind:'kind',ndate:'date'};
document.addEventListener('input',ev=>{const t=ev.target,n=S.notes.find(x=>x.id===cur);
  if(n&&FIELDS[t.id]){n[FIELDS[t.id]]=t.value;n.updated=Date.now();wc(n);later();if(t.id==='ntitle')$('#dcrumb').innerHTML=crumbs(n.folder||'',n.title)}
  if(n&&t.dataset.gr!=null&&n.grid){n.grid[+t.dataset.gr][+t.dataset.gc]=t.value;n.updated=Date.now();renderTotals(n);later()}
  if(t.id==='nq'){cur=null;renderFiles()}
  if(t.dataset.ch==='prep'){const o=$('#po-'+CSS.escape(t.dataset.id));if(o)o.textContent=t.value+'%'}
  if(t.dataset.cin)compute();
  if(t.id==='fq')renderFormulas()});
function openModFolders(){$('#msave').textContent='Save';const f=S.folders.find(x=>x.id===curF);editing={kind:'modfolders'};$('#mtitle').textContent='Add module folders';
  $('#mfields').innerHTML=`<p class="wide note-s" style="margin:0">Tick the modules for this ${f?'folder (“'+esc(f.name)+'”)':'level'}. Each gets its own folder.</p>`+(S.modules.map(m=>`<label class="wide ckl"><input type="checkbox" class="chk" name="m" value="${esc(m.id)}"${kids(curF).some(k=>k.mod===m.id)?' checked disabled':''}>${tag(m.id)} ${esc(m.name)}</label>`).join('')||'<p class="wide empty">Add your modules in the Modules tab first.</p>');
  $('#modal').hidden=false}
const nf=v=>Number(v).toLocaleString(undefined,{maximumFractionDigits:4});
const P=(k,l,d,t)=>[k,l,d,t];
const FG=[
['Liquidity',[
 {id:'cr',n:'Current ratio',e:'Current assets ÷ Current liabilities',u:'x',i:[P('ca','Current assets',120000),P('cl','Current liabilities',80000)],c:x=>x.ca/x.cl,w:x=>`${nf(x.ca)} ÷ ${nf(x.cl)}`,s:v=>v<1?'Below 1: current liabilities are bigger than current assets.':v>2.5?'High: could point to idle cash or slow-moving stock.':'In the typical range of roughly 1.5 to 2.'},
 {id:'qr',n:'Quick (acid test) ratio',e:'(Current assets − Inventory) ÷ Current liabilities',u:'x',i:[P('ca','Current assets',120000),P('inv','Inventory',45000),P('cl','Current liabilities',80000)],c:x=>(x.ca-x.inv)/x.cl,w:x=>`(${nf(x.ca)} − ${nf(x.inv)}) ÷ ${nf(x.cl)}`,s:v=>v<1?'Below 1: relies on selling inventory to pay short-term debts.':'At least 1: current liabilities covered without selling stock.'}]],
['Profitability',[
 {id:'gm',n:'Gross margin',e:'Gross profit ÷ Revenue × 100',u:'%',i:[P('gp','Gross profit',180000),P('rev','Revenue',500000)],c:x=>x.gp/x.rev*100,w:x=>`${nf(x.gp)} ÷ ${nf(x.rev)} × 100`},
 {id:'om',n:'Operating margin',e:'Operating profit ÷ Revenue × 100',u:'%',i:[P('op','Operating profit (PBIT)',75000),P('rev','Revenue',500000)],c:x=>x.op/x.rev*100,w:x=>`${nf(x.op)} ÷ ${nf(x.rev)} × 100`},
 {id:'nm',n:'Net profit margin',e:'Profit after tax ÷ Revenue × 100',u:'%',i:[P('pat','Profit after tax',48000),P('rev','Revenue',500000)],c:x=>x.pat/x.rev*100,w:x=>`${nf(x.pat)} ÷ ${nf(x.rev)} × 100`},
 {id:'roce',n:'ROCE',e:'PBIT ÷ (Equity + Non-current liabilities) × 100',u:'%',i:[P('pbit','PBIT',75000),P('eq','Total equity',300000),P('ncl','Non-current liabilities',150000)],c:x=>x.pbit/(x.eq+x.ncl)*100,w:x=>`${nf(x.pbit)} ÷ (${nf(x.eq)} + ${nf(x.ncl)}) × 100`},
 {id:'roe',n:'ROE',e:'Profit after tax ÷ Shareholders’ equity × 100',u:'%',i:[P('pat','Profit after tax',48000),P('eq','Shareholders’ equity',300000)],c:x=>x.pat/x.eq*100,w:x=>`${nf(x.pat)} ÷ ${nf(x.eq)} × 100`},
 {id:'roa',n:'Return on assets',e:'PBIT ÷ Total assets × 100',u:'%',i:[P('pbit','PBIT',75000),P('ta','Total assets',530000)],c:x=>x.pbit/x.ta*100,w:x=>`${nf(x.pbit)} ÷ ${nf(x.ta)} × 100`}]],
['Efficiency',[
 {id:'rd',n:'Receivables days',e:'Trade receivables ÷ Credit sales × 365',u:'days',i:[P('rec','Trade receivables',62000),P('cs','Credit sales',500000)],c:x=>x.rec/x.cs*365,w:x=>`${nf(x.rec)} ÷ ${nf(x.cs)} × 365`},
 {id:'pd',n:'Payables days',e:'Trade payables ÷ Credit purchases × 365',u:'days',i:[P('pay','Trade payables',41000),P('pur','Credit purchases (or cost of sales)',320000)],c:x=>x.pay/x.pur*365,w:x=>`${nf(x.pay)} ÷ ${nf(x.pur)} × 365`},
 {id:'invd',n:'Inventory days',e:'Inventory ÷ Cost of sales × 365',u:'days',i:[P('inv','Inventory',45000),P('cos','Cost of sales',320000)],c:x=>x.inv/x.cos*365,w:x=>`${nf(x.inv)} ÷ ${nf(x.cos)} × 365`},
 {id:'coc',n:'Cash operating cycle',e:'Inventory days + Receivables days − Payables days',u:'days',i:[P('a','Inventory days',51.3),P('b','Receivables days',45.3),P('c','Payables days',46.8)],c:x=>x.a+x.b-x.c,w:x=>`${nf(x.a)} + ${nf(x.b)} − ${nf(x.c)}`},
 {id:'at',n:'Asset turnover',e:'Revenue ÷ Capital employed',u:'x',i:[P('rev','Revenue',500000),P('ce','Capital employed',450000)],c:x=>x.rev/x.ce,w:x=>`${nf(x.rev)} ÷ ${nf(x.ce)}`}]],
['Gearing and investor ratios',[
 {id:'gear',n:'Gearing',e:'Debt ÷ (Debt + Equity) × 100',u:'%',i:[P('d','Debt',150000),P('eq','Equity',300000)],c:x=>x.d/(x.d+x.eq)*100,w:x=>`${nf(x.d)} ÷ (${nf(x.d)} + ${nf(x.eq)}) × 100`,s:v=>v>50?'Highly geared: more financial risk for shareholders.':'Low to moderate gearing.'},
 {id:'de',n:'Debt to equity',e:'Debt ÷ Equity × 100',u:'%',i:[P('d','Debt',150000),P('eq','Equity',300000)],c:x=>x.d/x.eq*100,w:x=>`${nf(x.d)} ÷ ${nf(x.eq)} × 100`},
 {id:'ic',n:'Interest cover',e:'PBIT ÷ Finance costs',u:'x',i:[P('pbit','PBIT',75000),P('fc','Finance costs',12000)],c:x=>x.pbit/x.fc,w:x=>`${nf(x.pbit)} ÷ ${nf(x.fc)}`,s:v=>v<3?'Below about 3 is often seen as risky.':'Comfortable cover.'},
 {id:'eps',n:'Earnings per share',e:'(Profit after tax − Preference dividends) ÷ Weighted average ordinary shares',u:'p',i:[P('pat','Profit after tax (£)',48000),P('pref','Preference dividends (£)',3000),P('sh','Weighted average ordinary shares',200000)],c:x=>(x.pat-x.pref)/x.sh*100,w:x=>`(${nf(x.pat)} − ${nf(x.pref)}) ÷ ${nf(x.sh)} × 100p`},
 {id:'pe',n:'P/E ratio',e:'Share price ÷ EPS',u:'x',i:[P('p','Share price (p)',360),P('eps','EPS (p)',22.5)],c:x=>x.p/x.eps,w:x=>`${nf(x.p)} ÷ ${nf(x.eps)}`},
 {id:'dy',n:'Dividend yield',e:'Dividend per share ÷ Share price × 100',u:'%',i:[P('dps','Dividend per share (p)',12),P('p','Share price (p)',360)],c:x=>x.dps/x.p*100,w:x=>`${nf(x.dps)} ÷ ${nf(x.p)} × 100`},
 {id:'dcov',n:'Dividend cover',e:'EPS ÷ Dividend per share',u:'x',i:[P('eps','EPS (p)',22.5),P('dps','Dividend per share (p)',12)],c:x=>x.eps/x.dps,w:x=>`${nf(x.eps)} ÷ ${nf(x.dps)}`}]],
['Corporate finance',[
 {id:'npv',n:'NPV, IRR and payback',e:'NPV = Σ CFₜ ÷ (1 + r)ᵗ',u:'£',i:[P('r','Discount rate %',10),P('cf','Cash flows from year 0, comma separated','-50000, 15000, 18000, 20000, 12000','text')],c:npvCalc,s:v=>v>=0?'Positive NPV: accept the project at this discount rate.':'Negative NPV: reject the project at this discount rate.'},
 {id:'capm',n:'CAPM (cost of equity)',e:'Ke = Rf + β(Rm − Rf)',u:'%',i:[P('rf','Risk-free rate %',4),P('b','Beta (β)',1.2),P('rm','Market return %',9)],c:x=>x.rf+x.b*(x.rm-x.rf),w:x=>`${nf(x.rf)} + ${nf(x.b)} × (${nf(x.rm)} − ${nf(x.rf)})`},
 {id:'wacc',n:'WACC',e:'Ke × E/(D+E) + Kd(1 − t) × D/(D+E)',u:'%',i:[P('ke','Cost of equity Ke %',10),P('kd','Pre-tax cost of debt Kd %',6),P('t','Tax rate %',25),P('e','Market value of equity',600000),P('d','Market value of debt',200000)],c:x=>{const V=x.e+x.d;return x.ke*x.e/V+x.kd*(1-x.t/100)*x.d/V},w:x=>`${nf(x.ke)} × ${nf(x.e)}/${nf(x.e+x.d)} + ${nf(x.kd)} × (1 − ${nf(x.t/100)}) × ${nf(x.d)}/${nf(x.e+x.d)}`,s:()=>'Use market values, not book values, for E and D.'},
 {id:'dgm',n:'Share value (dividend growth model)',e:'P₀ = D₀(1 + g) ÷ (Ke − g)',u:'£',i:[P('d0','Dividend just paid D₀ (£)',0.5),P('g','Growth rate g %',3),P('ke','Cost of equity Ke %',10)],c:x=>x.ke<=x.g?NaN:x.d0*(1+x.g/100)/((x.ke-x.g)/100),w:x=>`${nf(x.d0)} × ${nf(1+x.g/100)} ÷ (${nf(x.ke/100)} − ${nf(x.g/100)})`},
 {id:'kedgm',n:'Cost of equity (dividend growth)',e:'Ke = D₀(1 + g) ÷ P₀ + g',u:'%',i:[P('d0','Dividend just paid D₀ (£)',0.5),P('g','Growth rate g %',3),P('p0','Ex-dividend share price P₀ (£)',7.5)],c:x=>x.d0*(1+x.g/100)/x.p0*100+x.g,w:x=>`${nf(x.d0)} × ${nf(1+x.g/100)} ÷ ${nf(x.p0)} × 100 + ${nf(x.g)}`},
 {id:'gord',n:'Dividend growth rate (g = b × r)',e:'g = Retention ratio × Return on reinvested funds',u:'%',i:[P('b','Retention ratio %',40),P('r','Return on reinvested funds %',12)],c:x=>x.b*x.r/100,w:x=>`${nf(x.b/100)} × ${nf(x.r)}`},
 {id:'fv',n:'Future value',e:'FV = PV × (1 + r)ⁿ',u:'£',i:[P('pv','Present value',10000),P('r','Interest rate %',5),P('n','Years',4)],c:x=>x.pv*(1+x.r/100)**x.n,w:x=>`${nf(x.pv)} × ${nf(1+x.r/100)}^${nf(x.n)}`},
 {id:'pv',n:'Present value',e:'PV = FV ÷ (1 + r)ⁿ',u:'£',i:[P('fv','Future cash flow',15000),P('r','Discount rate %',8),P('n','Years',3)],c:x=>x.fv/(1+x.r/100)**x.n,w:x=>`${nf(x.fv)} ÷ ${nf(1+x.r/100)}^${nf(x.n)}`},
 {id:'ann',n:'Annuity (present value)',e:'PV = CF × (1 − (1 + r)⁻ⁿ) ÷ r',u:'£',i:[P('cf','Annual cash flow',5000),P('r','Discount rate %',8),P('n','Years',5)],c:x=>{const r=x.r/100;return r?x.cf*(1-(1+r)**-x.n)/r:x.cf*x.n},w:x=>{const r=x.r/100;return `${nf(x.cf)} × annuity factor ${r?((1-(1+r)**-x.n)/r).toFixed(3):nf(x.n)}`}},
 {id:'perp',n:'Perpetuity (present value)',e:'PV = CF₁ ÷ (r − g)',u:'£',i:[P('cf','Cash flow next year CF₁',2000),P('r','Discount rate %',8),P('g','Growth rate % (0 if none)',0)],c:x=>x.r<=x.g?NaN:x.cf/((x.r-x.g)/100),w:x=>`${nf(x.cf)} ÷ (${nf(x.r/100)} − ${nf(x.g/100)})`},
 {id:'ear',n:'Effective annual rate',e:'EAR = (1 + i ÷ m)ᵐ − 1',u:'%',i:[P('i','Nominal annual rate %',12),P('m','Compounding periods per year',12)],c:x=>((1+x.i/100/x.m)**x.m-1)*100,w:x=>`(1 + ${nf(x.i/100)} ÷ ${nf(x.m)})^${nf(x.m)} − 1`}]],
['Management accounting',[
 {id:'cpu',n:'Contribution per unit',e:'Selling price − Variable cost per unit',u:'£',i:[P('p','Selling price per unit',25),P('vc','Variable cost per unit',15)],c:x=>x.p-x.vc,w:x=>`${nf(x.p)} − ${nf(x.vc)}`},
 {id:'csr',n:'C/S ratio',e:'Contribution per unit ÷ Selling price × 100',u:'%',i:[P('p','Selling price per unit',25),P('vc','Variable cost per unit',15)],c:x=>(x.p-x.vc)/x.p*100,w:x=>`(${nf(x.p)} − ${nf(x.vc)}) ÷ ${nf(x.p)} × 100`},
 {id:'be',n:'Break-even point (units)',e:'Fixed costs ÷ Contribution per unit',u:'units',i:[P('fc','Fixed costs',40000),P('p','Selling price per unit',25),P('vc','Variable cost per unit',15)],c:x=>x.fc/(x.p-x.vc),w:x=>`${nf(x.fc)} ÷ (${nf(x.p)} − ${nf(x.vc)})`,s:v=>`Round up: ${Math.ceil(v).toLocaleString()} units needed to break even.`},
 {id:'ber',n:'Break-even revenue',e:'Fixed costs ÷ C/S ratio',u:'£',i:[P('fc','Fixed costs',40000),P('cs','C/S ratio %',40)],c:x=>x.fc/(x.cs/100),w:x=>`${nf(x.fc)} ÷ ${nf(x.cs/100)}`},
 {id:'tp',n:'Units for a target profit',e:'(Fixed costs + Target profit) ÷ Contribution per unit',u:'units',i:[P('fc','Fixed costs',40000),P('tp','Target profit',20000),P('c','Contribution per unit',10)],c:x=>(x.fc+x.tp)/x.c,w:x=>`(${nf(x.fc)} + ${nf(x.tp)}) ÷ ${nf(x.c)}`,s:v=>`Round up: ${Math.ceil(v).toLocaleString()} units.`},
 {id:'mos',n:'Margin of safety',e:'(Budgeted sales − Break-even sales) ÷ Budgeted sales × 100',u:'%',i:[P('bs','Budgeted sales (units)',6000),P('be','Break-even sales (units)',4000)],c:x=>(x.bs-x.be)/x.bs*100,w:x=>`(${nf(x.bs)} − ${nf(x.be)}) ÷ ${nf(x.bs)} × 100`},
 {id:'eoq',n:'Economic order quantity',e:'EOQ = √(2 × Co × D ÷ Ch)',u:'units',i:[P('co','Cost per order Co',50),P('d','Annual demand D',12000),P('ch','Holding cost per unit per year Ch',3)],c:x=>Math.sqrt(2*x.co*x.d/x.ch),w:x=>`√(2 × ${nf(x.co)} × ${nf(x.d)} ÷ ${nf(x.ch)})`},
 {id:'mpv',n:'Material price variance',e:'(Standard price − Actual price) × Actual quantity',u:'var',i:[P('sp','Standard price per kg',4),P('ap','Actual price per kg',4.2),P('aq','Actual quantity bought (kg)',5000)],c:x=>(x.sp-x.ap)*x.aq,w:x=>`(${nf(x.sp)} − ${nf(x.ap)}) × ${nf(x.aq)}`},
 {id:'muv',n:'Material usage variance',e:'(Standard quantity − Actual quantity) × Standard price',u:'var',i:[P('sq','Standard quantity for actual output',4800),P('aq','Actual quantity used',5000),P('sp','Standard price',4)],c:x=>(x.sq-x.aq)*x.sp,w:x=>`(${nf(x.sq)} − ${nf(x.aq)}) × ${nf(x.sp)}`},
 {id:'lrv',n:'Labour rate variance',e:'(Standard rate − Actual rate) × Actual hours paid',u:'var',i:[P('sr','Standard rate per hour',12),P('ar','Actual rate per hour',11.5),P('ah','Actual hours paid',2000)],c:x=>(x.sr-x.ar)*x.ah,w:x=>`(${nf(x.sr)} − ${nf(x.ar)}) × ${nf(x.ah)}`},
 {id:'lev',n:'Labour efficiency variance',e:'(Standard hours − Actual hours) × Standard rate',u:'var',i:[P('sh','Standard hours for actual output',1900),P('ah','Actual hours worked',2000),P('sr','Standard rate per hour',12)],c:x=>(x.sh-x.ah)*x.sr,w:x=>`(${nf(x.sh)} − ${nf(x.ah)}) × ${nf(x.sr)}`}]],
['Depreciation',[
 {id:'sl',n:'Straight-line depreciation (per year)',e:'(Cost − Residual value) ÷ Useful life',u:'£',i:[P('c','Cost',24000),P('rv','Residual value',4000),P('l','Useful life (years)',5)],c:x=>(x.c-x.rv)/x.l,w:x=>`(${nf(x.c)} − ${nf(x.rv)}) ÷ ${nf(x.l)}`},
 {id:'rb',n:'Reducing balance: carrying amount',e:'Cost × (1 − rate)ⁿ',u:'£',i:[P('c','Cost',24000),P('r','Depreciation rate %',25),P('n','Years of depreciation',3)],c:x=>x.c*(1-x.r/100)**x.n,w:x=>`${nf(x.c)} × ${nf(1-x.r/100)}^${nf(x.n)}`,s:()=>'Accumulated depreciation is cost minus this carrying amount.'}]]];
const FX=FG.flatMap(([g,l])=>l.map(f=>({...f,g})));
function npvCalc(x){const r=x.r/100,cf=String(x.cf).split(/[,;\s]+/).map(pnum).filter(v=>v!=null);if(!cf.length)return NaN;
  const at=k=>cf.reduce((a,c,t)=>a+c/(1+k)**t,0),npv=at(r);let irr=null;
  if(cf.length>1&&at(-0.99)*at(10)<0){let lo=-0.99,hi=10;for(let i=0;i<200;i++){const m=(lo+hi)/2;if(at(lo)*at(m)<=0)hi=m;else lo=m}irr=(lo+hi)/2}
  let cum=0,pb=null;for(let t=0;t<cf.length;t++){const prev=cum;cum+=cf[t];if(t>0&&prev<0&&cum>=0){pb=t-1+(-prev/cf[t]);break}}
  const f=v=>v.toLocaleString(undefined,{maximumFractionDigits:0});
  return {v:npv,work:cf.map((c,t)=>`${f(c)} × ${(1/(1+r)**t).toFixed(3)}`).join(' + '),html:`<div class="res"><div class="kpi"><b style="font-size:22px">${irr!=null?(irr*100).toFixed(2)+'%':'–'}</b><span>IRR</span></div><div class="kpi"><b style="font-size:22px">${pb!=null?pb.toFixed(2)+' yrs':'Not reached'}</b><span>Payback</span></div><div class="kpi"><b style="font-size:22px">${cf.length-1} yrs</b><span>Project life</span></div></div>
  <div class="scroll"><table style="margin-top:10px;font-size:14px"><thead><tr><th>Year</th><th class="n">Cash flow</th><th class="n">DF at ${esc(nf(x.r))}%</th><th class="n">PV</th></tr></thead><tbody>${cf.map((c,t)=>`<tr><td>${t}</td><td class="n">${f(c)}</td><td class="n">${(1/(1+r)**t).toFixed(3)}</td><td class="n">${f(c/(1+r)**t)}</td></tr>`).join('')}</tbody></table></div>`}}
const fmtR=(v,u)=>{const a=Math.abs(v),m=a.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
  return u==='%'?v.toFixed(2)+'%':u==='x'?v.toFixed(2)+' times':u==='days'?v.toFixed(1)+' days':u==='p'?v.toFixed(2)+'p':u==='£'?(v<0?'−£':'£')+m:u==='units'?v.toLocaleString(undefined,{maximumFractionDigits:2})+' units':u==='var'?'£'+m+(v>=0?' F':' A'):nf(v)};
let CS={id:'cr',vals:{}};try{Object.assign(CS,JSON.parse(localStorage.getItem('studydesk.calc'))||{})}catch(e){}
const curFx=()=>FX.find(f=>f.id===CS.id)||FX[0];
let lastCopy='';
function renderCalc(){const f=curFx(),v=CS.vals[f.id]||{};
  $('#fsel').innerHTML=FG.map(([g,l])=>`<optgroup label="${g}">${l.map(x=>`<option value="${x.id}"${x.id===f.id?' selected':''}>${x.n}</option>`).join('')}</optgroup>`).join('');
  $('#cname').textContent=f.n;$('#cexpr').textContent=f.e;
  $('#cins').innerHTML=f.i.map(([k,l,d,t])=>`<label class="fld${t==='text'||f.i.length===1?' wide':''}"><span>${l}</span><input data-cin="${k}" ${t==='text'?'':'inputmode="decimal"'} value="${esc(v[k]??d)}"></label>`).join('');
  compute();renderFormulas()}
function compute(){const f=curFx(),x={},raw={};let miss=false;
  for(const [k,,,t] of f.i){const el=$(`[data-cin="${k}"]`),val=el?el.value:'';raw[k]=val;if(t==='text')x[k]=val;else{const n=pnum(val);if(n==null)miss=true;x[k]=n}}
  CS.vals[f.id]=raw;try{localStorage.setItem('studydesk.calc',JSON.stringify(CS))}catch(e){}
  let r=miss?NaN:f.c(x),html='',work='';if(r&&typeof r==='object'){html=r.html;work=r.work;r=r.v}else if(!miss&&f.w)work=f.w(x);
  const ok=Number.isFinite(r);
  $('#cval').textContent=ok?fmtR(r,f.u):'–';
  $('#cwork').textContent=miss?'Fill in every value to see the answer.':ok?`= ${work}\n= ${fmtR(r,f.u)}`:'Can’t calculate with these numbers. Check for a zero divisor, or a rate lower than the growth rate.';
  $('#cwork').style.whiteSpace='pre-line';
  $('#csay').textContent=ok&&f.s?f.s(r):(ok&&f.u==='var'?(r>=0?'Favourable: cost less than standard.':'Adverse: cost more than standard.'):'');
  $('#cextra').innerHTML=ok?html:'';
  lastCopy=ok?`${f.n}\n${f.e}\n${f.i.map(([k,l])=>`${l}: ${raw[k]}`).join('\n')}\n= ${work}\n= ${fmtR(r,f.u)}`:''}
function pickFx(id,scroll){CS.id=id;renderCalc();if(scroll){$('#calcbox').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});setTimeout(()=>$('#cins input')?.focus({preventScroll:true}),350)}}
function renderFormulas(){const q=$('#fq').value.toLowerCase().trim(),cur=curFx().id;
  $('#flist').innerHTML=FG.map(([g,items])=>{const it=items.filter(x=>!q||(g+' '+x.n+' '+x.e).toLowerCase().includes(q));return it.length?`<div class="card"><h2>${g}</h2><div class="fgrid">${it.map(x=>`<button class="f" data-act="fpick" data-id="${x.id}" aria-pressed="${x.id===cur}"><b>${x.n}</b><code>${x.e}</code><span>${x.id===cur?'In the calculator':'Tap to calculate'}</span></button>`).join('')}</div></div>`:''}).join('')||'<p class="empty">No formula matches that search.</p>'}

/* forms */
const SELS={ctype:['Lecture','Seminar','Tutorial','Workshop','Lab','Other'].map(x=>[x,x]),daysel:DAYS.map((d,i)=>[i+1,d]),yearsel:[1,2,3,4].map(y=>[y,'Year '+y]),semsel:[[1,'Semester 1'],[2,'Semester 2'],['both','Both semesters (full year)']]};
const FORMS={module:{coll:'modules',label:'module',def:()=>({code:'',name:'',credits:20,year:S.degree.cur||1,sem:modView===1||modView===2?modView:curSem(),lecturer:'',target:70,color:COLORS[S.modules.length%COLORS.length]}),f:[['name','Module name','text',1,1],['code','Code','text'],['credits','Credits','number'],['year','Year of study','yearsel'],['sem','Semester','semsel'],['target','Target mark %','number'],['lecturer','Lecturer','text',0,1],['color','Colour','color',0,1]]},
task:{coll:'tasks',label:'assignment',def:()=>({title:'',mod:$('#tmodf').value||S.modules.find(m=>taskInSem({mod:m.id},asView??'all'))?.id||S.modules[0]?.id||'',due:plus(7),weight:'',status:'todo',grade:'',brief:'',feedback:''}),f:[['mod','Module','mod',0,1],['title','Assignment title','text',1,1],['due','Due date','date',1],['weight','Weight % of module','number'],['status','Status','status'],['grade','Grade once marked: a % (80) or a score (80/100)','grade',0,1],['brief','Brief: word limit, format, where to submit','textarea',0,1],['steps','Add the standard step checklist (brief, research, plan, draft, check, proofread, submit)','check',0,1]]},
class:{coll:'classes',label:'class',def:()=>{const w=dow(today());return {mod:S.modules[0]?.id||'',type:'Lecture',day:w>5?1:w,start:'10:00',end:'11:00',room:'',from:'',until:''}},f:[['mod','Module','mod',0,1],['type','Type','ctype'],['day','Day','daysel'],['start','Starts','time',1],['end','Ends','time',1],['room','Room or online link','text',0,1],['from','First week (optional)','date'],['until','Last week (optional)','date']]},
folder:{coll:'folders',label:'folder',def:()=>({name:'',parent:curF,mod:''}),f:[['name','Folder name','text',1,1],['mod','Linked module (colours the folder)','mod',0,1]]},
exam:{coll:'exams',label:'exam',def:()=>({title:'',mod:S.modules[0]?.id||'',date:plus(30),time:'09:30',room:'',weight:'',grade:'',prep:0}),f:[['mod','Module','mod',0,1],['title','Exam','text',1,1],['date','Date','date',1],['time','Start time','time'],['room','Location','text'],['weight','Weight % of module','number'],['grade','Result once released: a % (80) or a score (80/100)','grade',0,1]]}};
let editing=null;
function openForm(kind,id){$('#mfields').oninput=null;const C=FORMS[kind],it=id?S[C.coll].find(x=>x.id===id):C.def();if(!it)return;editing={kind,id};
  $('#mtitle').textContent=(id?'Edit ':'Add ')+C.label;$('#msave').textContent='Save';
  $('#mfields').innerHTML=C.f.map(([k,l,t,req,wide])=>{const v=it[k]??'';let inp;
    if(t==='check')return id?'':`<label class="ckl wide"><input type="checkbox" class="chk" name="${k}" checked><span>${l}</span></label>`;
    if(t==='textarea')return `<label class="fld wide"><span>${l}</span><textarea name="${k}" rows="3">${esc(v)}</textarea></label>`;
    if(t==='mod')return `<label class="fld wide"><span>${l}</span><select name="${k}">${S.modules.map(m=>`<option value="${esc(m.id)}"${m.id===v?' selected':''}>${esc((m.code?m.code+' · ':'')+m.name)}</option>`).join('')}<option value=""${!v||!modOf(v)?' selected':''}>No module</option></select></label>${kind==='task'||kind==='exam'?'<p class="hint" id="mhint"></p>':''}`;
    else if(t==='status')inp=`<select name="${k}">${Object.entries(STATUS).map(([a,b])=>`<option value="${a}"${v===a?' selected':''}>${b}</option>`).join('')}</select>`;
    else if(t==='color')return `<div class="fld wide"><span>${l}</span><div class="sw">${COLORS.map(c=>`<label><input type="radio" name="color" value="${c}"${v===c?' checked':''} aria-label="Colour ${c}"><i style="background:${c}"></i></label>`).join('')}</div></div>`;
    else if(SELS[t])inp=`<select name="${k}">${SELS[t].map(([a,b])=>`<option value="${a}"${String(v)===String(a)?' selected':''}>${b}</option>`).join('')}</select>`;
    else if(t==='grade')inp=`<input name="${k}" inputmode="decimal" placeholder="e.g. 80/100 or 72" value="${esc(it.score||v)}">`;
    else inp=`<input name="${k}" type="${t}" value="${esc(v)}"${req?' required':''}${t==='number'?' step="any" inputmode="decimal"':''}>`;
    return `<label class="fld${wide?' wide':''}"><span>${l}</span>${inp}</label>`}).join('');
  $('#modal').hidden=false;weightHint();setTimeout(()=>$('#mfields input,#mfields select')?.focus(),30)}
const closeForm=()=>{$('#modal').hidden=true;editing=null};
const inClaude=typeof claude!=='undefined';
const getTheme=()=>{try{return JSON.parse(localStorage.getItem('studydesk.theme'))||{}}catch(e){return {}}};
function setTheme(ch){const t={...getTheme(),...ch};try{localStorage.setItem('studydesk.theme',JSON.stringify(t))}catch(e){}applyTheme();if(editing&&editing.kind==='theme')openTheme()}
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',applyTheme);
function openTheme(){$('#mfields').oninput=null;editing={kind:'theme'};const t=getTheme(),cur=t.pal||'teal',mode=t.mode||'auto';$('#mtitle').textContent='Colour theme';$('#msave').textContent='Done';
  $('#mfields').innerHTML=`<div class="wide"><h3 style="margin-bottom:10px">Colour</h3><div class="pals">${PALS.map(p=>`<button type="button" class="pal" data-act="pal" data-id="${p.id}" aria-pressed="${p.id===cur}"><i style="background:linear-gradient(140deg,${p.a},${p.b})"></i>${esc(p.name)}</button>`).join('')}</div></div>
  <div class="wide"><h3 style="margin:6px 0 10px">Light or dark</h3><div class="modes">${[['auto','Match my device'],['light','Light'],['dark','Dark']].map(([k,l])=>`<button type="button" class="btn sm" data-act="tmodeset" data-m="${k}" aria-pressed="${k===mode}">${l}</button>`).join('')}</div></div>
  <p class="wide note-s" style="margin:0">Your theme is saved on this device, so your phone and Mac can each have their own.</p>`;
  $('#modal').hidden=false}
function openBackup(){$('#mfields').oninput=null;editing={kind:'backup'};$('#mtitle').textContent='Sync and backup';$('#msave').textContent='Restore backup';
  const n=[S.modules.length+' modules',S.tasks.length+' assignments',S.exams.length+' exams',S.notes.length+' documents'].join(', ');
  const tokUrl='https://github.com/settings/tokens/new?scopes=gist&description=Study%20Desk%20sync';
  const sync=inClaude?`<div class="wide synbox"><h3>Sync between devices</h3><p class="note-s" style="margin:4px 0 0">Sync works in the GitHub version of Study Desk, not inside Claude.</p></div>`
   :SY.token&&SY.gist?`<div class="wide synbox on"><h3>Sync between devices: on</h3><p class="note-s" style="margin:4px 0 8px">Connected to GitHub${SY.login?' as <b>'+esc(SY.login)+'</b>':''}. Last synced ${esc(ago(SY.last))}.${SY.err==='token'?' <b class="late">GitHub stopped accepting the token. Turn sync off and connect again with a new token.</b>':''} Changes show on your other devices within about a minute.</p><div class="gtools"><button type="button" class="btn sm pri" data-act="ssync">Sync now</button><button type="button" class="btn sm" data-act="soff">Turn off on this device</button></div></div>`
   :`<div class="wide synbox"><h3>Sync between devices</h3><ol class="steps"><li>Open <a href="${tokUrl}" target="_blank" rel="noopener">this GitHub page</a> and sign in if asked.</li><li>Set <b>Expiration</b> to <b>No expiration</b>. Leave the <b>gist</b> box ticked.</li><li>Scroll down, click <b>Generate token</b>, then copy the code (it starts with <b>ghp_</b>).</li><li>Paste it here and tap <b>Connect</b>. Then do the same on your other device with the same code.</li></ol>
     <div class="todo-in"><input id="stok" type="password" placeholder="Paste your token (ghp_…)" autocomplete="off" aria-label="GitHub token"><button type="button" class="btn pri" data-act="sconn">Connect</button></div>
     <p class="note-s" style="margin:8px 0 0">Your data is saved in a secret spot on your own GitHub account. Keep the token private, like a password.</p></div>`;
  $('#mfields').innerHTML=sync+`<h3 class="wide" style="margin-top:6px">Backup</h3><p class="wide note-s" style="margin:0">A backup holds everything: ${esc(n)}, folders, to-dos and study time. Use it to move your data to another device or another copy of Study Desk.</p>
  <div class="wide gtools"><button type="button" class="btn" data-act="bcopy">Copy backup</button><button type="button" class="btn" data-act="bdown">Download backup file</button></div>
  ${inClaude?'<p class="wide note-s" style="margin:0">Inside Claude, downloads may be blocked. Use Copy backup, then paste it into the other copy.</p>':''}
  <label class="fld wide"><span>Restore: paste a backup here, or choose a backup file</span><textarea id="brest" rows="5" placeholder="Paste your backup text here"></textarea></label>
  <input type="file" id="bfile" class="wide" accept=".json,application/json,text/plain" aria-label="Choose a backup file">
  <p class="wide note-s" style="margin:0">Restoring replaces what’s here now. You can undo it straight after.</p>`;
  $('#modal').hidden=false}
const backupText=()=>JSON.stringify({app:'study-desk',saved:new Date().toISOString(),data:S});
$('#mform').addEventListener('submit',ev=>{ev.preventDefault();if(!editing)return;
  if(editing.kind==='theme'){closeForm();return}
  if(editing.kind==='terms'){const fd=new FormData(ev.target),t={};for(const n of [1,2]){const f=fd.get('f'+n),u=fd.get('u'+n);if(!f||!u||u<f){const el=ev.target.elements[(!f?'f':'u')+n];el.focus();el.setCustomValidity(!f||!u?'Required':'The last day needs to be after the first day');el.reportValidity();el.setCustomValidity('');return}t[n]={from:f,until:u}}
    if(t[2].from<=t[1].until){const el=ev.target.elements.f2;el.focus();el.setCustomValidity('Semester 2 needs to start after Semester 1 ends');el.reportValidity();el.setCustomValidity('');return}
    S.terms=t;ttSem=null;modView=null;asView=null;save();closeForm();renderAll();toast('Semester dates saved');return}
  if(editing.kind==='cal'){const fd=new FormData(ev.target);S.cal={dl:fd.get('dl')==='on',ex:fd.get('ex')==='on',cl:fd.get('cl')==='on',rem:+fd.get('rem')||2};save();calDownload();return}
  if(editing.kind==='degree'){const fd=new FormData(ev.target),w={},m={};for(const y of [1,2,3,4]){w[y]=Math.max(0,+fd.get('w'+y)||0);const mv=String(fd.get('m'+y)||'').trim();if(mv!==''&&!isNaN(+mv))m[y]=+mv}
    S.degree={cur:+fd.get('cur')||1,target:+fd.get('target')||70,w,manual:m};save();closeForm();renderAll();toast('Degree settings saved');return}
  if(editing.kind==='backup'){let d;try{d=JSON.parse($('#brest').value.trim());if(d&&d.data)d=d.data}catch(e){d=null}
    if(!d||typeof d!=='object'||!Array.isArray(d.modules)){toast('That doesn’t look like a Study Desk backup');return}
    const old=S;S=JSON.parse(JSON.stringify(d));S.updated=Date.now();fix();cur=null;curF='';save();closeForm();renderAll();
    toast(`Backup restored: ${S.modules.length} modules, ${S.tasks.length} assignments`,()=>{S=old;S.updated=Date.now();save();renderAll()});return}

  if(editing.kind==='modfolders'){for(const id of new FormData(ev.target).getAll('m')){const m=modOf(id);if(m&&!kids(curF).some(k=>k.mod===id))S.folders.push({id:nid(),name:`${m.code} ${m.name}`.trim(),parent:curF,mod:id})}save();closeForm();renderAll();return}
  const C=FORMS[editing.kind],fd=new FormData(ev.target),o={};
  for(const [k,l,t,req] of C.f){if(t==='check'){if(!editing.id)o[k]=fd.get(k)==='on';continue}let v=fd.get(k)??'';v=String(v).trim();if(t==='grade'){const g=parseGrade(v);if(v&&g.grade===''){const el=ev.target.elements[k];el.focus();el.setCustomValidity('Use a % like 72 or a score like 80/100');el.reportValidity();el.setCustomValidity('');return}Object.assign(o,g);continue}if(req&&!v){const el=ev.target.elements[k];el.focus();el.setCustomValidity('Required');el.reportValidity();el.setCustomValidity('');return}o[k]=(t==='number'||(SELS[t]&&/^\d+$/.test(v)))&&v!==''?+v:v}
  if(editing.kind==='class'&&o.end<=o.start){const el=ev.target.elements.end;el.focus();el.setCustomValidity('The end time needs to be after the start time');el.reportValidity();el.setCustomValidity('');return}
  if(editing.kind==='class'&&o.from&&o.until&&o.until<o.from){const el=ev.target.elements.until;el.focus();el.setCustomValidity('The last week needs to be after the first week');el.reportValidity();el.setCustomValidity('');return}
  if(editing.kind==='task'){if(o.grade!==''&&o.status!=='done')o.status='done';if('steps' in o)o.steps=o.steps?mkSteps(o.status==='done'?7:0):[]}
  const arr=S[C.coll];if(editing.id)Object.assign(arr.find(x=>x.id===editing.id),o);else arr.push({...C.def(),...o,id:nid()});
  save();closeForm();renderAll();toast(editing?'Saved':'Saved')});

let tt,undoFn=null;
function toast(msg,undo){$('#tmsg').textContent=msg;undoFn=undo||null;$('#tundo').hidden=!undo;$('#toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>{$('#toast').hidden=true;undoFn=null},6000)}
$('#tundo').onclick=()=>{if(undoFn)undoFn();$('#toast').hidden=true;undoFn=null};
function del(coll,id){const i=S[coll].findIndex(x=>x.id===id);if(i<0)return;const [x]=S[coll].splice(i,1);save();renderAll();
  toast(`Deleted “${(x.title||x.name||x.text||'item').slice(0,40)}”`,()=>{S[coll].splice(i,0,x);save();renderAll()})}

/* timer */
const T={len:1500,left:1500,run:false,iv:null,end:0,brk:false};
const fmtMin=m=>`${Math.floor(m/60)}h ${pad(m%60)}m`;
let TM='pomo';const SW={acc:0,start:0,iv:null};
try{const o=JSON.parse(localStorage.getItem('studydesk.sw'));if(o){SW.acc=+o.acc||0;SW.start=+o.start||0}}catch(e){}
const swSave=()=>{try{localStorage.setItem('studydesk.sw',JSON.stringify({acc:SW.acc,start:SW.start}))}catch(e){}};
const swEl=()=>SW.acc+(SW.start?Date.now()-SW.start:0);
function drawSW(){const s=Math.floor(swEl()/1000),h=Math.floor(s/3600);$('#tleft').textContent=`${h}:${pad(Math.floor(s/60)%60)}:${pad(s%60)}`;
  $('#tlabel').textContent=SW.start?'Timing':s?'Paused':'Stopwatch';$('#arc').style.strokeDashoffset=326.7*(1-(s%3600)/3600);
  $('#tgo').textContent=SW.start?'Pause':s?'Resume':'Start';$('#tlog').hidden=!s;document.title=SW.start?`${$('#tleft').textContent} · Study Desk`:'Study Desk'}
function swMode(){clearInterval(T.iv);T.run=false;TM='sw';$('#ring').classList.add('sw');$$('#tmodes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==='sw'));clearInterval(SW.iv);SW.iv=setInterval(()=>{if(TM==='sw')drawSW()},500);drawSW()}
function logSession(min,mod,at){const x={mod,min,at};S.sessions.push(x);save();renderOverview();const m=modOf(mod);
  toast(`Logged ${fmtMin(min)} to ${m?m.code||m.name:'general study'}`,()=>{S.sessions=S.sessions.filter(y=>y!==x);save();renderOverview()})}
function drawT(){$('#tleft').textContent=pad(Math.floor(T.left/60))+':'+pad(T.left%60);$('#tlabel').textContent=T.brk?'Break':T.run?'Focusing':'Focus';$('#arc').style.strokeDashoffset=326.7*(1-T.left/T.len);$('#tgo').textContent=T.run?'Pause':'Start';document.title=T.run?`${$('#tleft').textContent} · Study Desk`:'Study Desk'}
function setT(m){TM='pomo';$('#ring').classList.remove('sw');$('#tlog').hidden=true;clearInterval(T.iv);T.run=false;T.len=T.left=m*60;T.brk=m===5;$$('#tmodes button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===m));drawT()}
function tick(){T.left=Math.max(0,Math.round((T.end-Date.now())/1000));drawT();if(T.left>0)return;
  clearInterval(T.iv);T.run=false;if(!T.brk){S.sessions.push({mod:$('#tmod').value,min:Math.round(T.len/60),at:Date.now()});save();renderOverview();toast(`${Math.round(T.len/60)} minutes logged. Take a 5 minute break.`);setT(5)}else{toast('Break over. Ready for another round?');setT(25)}}

/* events */
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
  if(a==='add')openForm(b.dataset.kind);else if(a==='edit')openForm(b.dataset.kind,id);else if(a==='close')closeForm();
  else if(a==='del')del(b.dataset.coll,id);
  else if(a==='tdone'){const t=S.tasks.find(x=>x.id===id);if(t){t.status='done';save();renderAll();toast(`Marked “${t.title.slice(0,40)}” submitted`,()=>{t.status='doing';save();renderAll()})}}
  else if(a==='todo'){const t=S.todos.find(x=>x.id===id);if(t){t.done=!t.done;save();renderOverview()}}
  else if(a==='tododel')del('todos',id);
  else if(a==='tf'){tf=tf===b.dataset.f&&tf!=='open'?'open':b.dataset.f;renderTasks()}
  else if(a==='tv'){tv=b.dataset.v;$$('#tview button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderTasks()}
  else if(a==='step'||a==='stepdel'||a==='stepdef'){const t=S.tasks.find(x=>x.id===id);if(!t)return;
    if(a==='stepdef')t.steps=mkSteps();else if(a==='stepdel')t.steps=(t.steps||[]).filter(x=>x.id!==b.dataset.s);
    else{const x=(t.steps||[]).find(x=>x.id===b.dataset.s);if(x)x.done=b.checked;const d=t.steps.filter(x=>x.done).length;
      if(d===t.steps.length&&t.status!=='done'){t.status='done';toast('All steps ticked: marked as submitted')}else if(d&&t.status==='todo')t.status='doing';else if(d<t.steps.length&&t.status==='done'&&num(t.grade)==null)t.status='doing'}
    save();renderAll()}
  else if(a==='tdoc'){const t=S.tasks.find(x=>x.id===id);if(!t)return;let n=S.notes.find(x=>x.task===t.id);
    if(!n){const fo=S.folders.filter(f=>f.mod&&f.mod===t.mod)[0];n={id:nid(),folder:fo?fo.id:'',mod:t.mod||'',kind:'working',date:iso(today()),task:t.id,title:t.title,body:t.brief?'Brief\n'+t.brief+'\n\nPlan\n':'Plan\n',updated:Date.now()};S.notes.push(n);save()}
    cur=n.id;curF=n.folder||'';$('#nq').value='';$('#fmain').dataset.id='';location.hash='files';renderFiles()}
  else if(a==='fopen'){curF=id;cur=null;$('#nq').value='';renderFiles()}
  else if(a==='dopen'){const n=S.notes.find(x=>x.id===id);if(n){cur=id;curF=n.folder||'';$('#nq').value='';renderFiles();$('#fmain').scrollIntoView({block:'nearest'})}}
  else if(a==='dclose'){cur=null;renderFiles()}
  else if(a==='dnew'){const f=S.folders.find(x=>x.id===curF);const n={id:nid(),folder:curF,mod:f?.mod||fpath(curF).map(x=>x.mod).filter(Boolean).pop()||'',kind:'lecture',date:iso(today()),title:'',body:'',updated:Date.now()};S.notes.push(n);cur=n.id;$('#nq').value='';save();renderFiles();$('#ntitle').focus()}
  else if(a==='ndel'){const keep=cur;cur=null;del('notes',keep)}
  else if(a==='fnew')openForm('folder');
  else if(a==='fren'&&curF)openForm('folder',curF);
  else if(a==='fmods')openModFolders();
  else if(a==='fsem'){for(const nm of ['Semester 1','Semester 2'])S.folders.push({id:nid(),name:nm,parent:curF,mod:''});save();renderFiles()}
  else if(a==='fdel'&&curF){const f=S.folders.find(x=>x.id===curF),ids=desc(curF),oldF=[...S.folders],oldN=[...S.notes],cnt=S.notes.filter(n=>ids.includes(n.folder)).length;
    S.folders=S.folders.filter(x=>!ids.includes(x.id));S.notes=S.notes.filter(n=>!ids.includes(n.folder));curF=f.parent||'';save();renderAll();
    toast(`Deleted “${f.name.slice(0,30)}” and ${cnt} ${cnt===1?'document':'documents'}`,()=>{S.folders=oldF;S.notes=oldN;save();renderAll()})}
  else if(/^g(add|row|col|rowx|colx|del)$/.test(a)){const n=S.notes.find(x=>x.id===cur);if(!n)return;
    if(a==='gadd')n.grid=[['Item','£'],['','']];
    else if(a==='grow')n.grid.push(n.grid[0].map(()=>''));
    else if(a==='gcol')n.grid.forEach(r=>r.push(''));
    else if(a==='growx'&&n.grid.length>1)n.grid.pop();
    else if(a==='gcolx'&&n.grid[0].length>1)n.grid.forEach(r=>r.pop());
    else if(a==='gdel'){const old=n.grid;delete n.grid;toast('Workings table removed',()=>{n.grid=old;save();renderGrid(n)})}
    n.updated=Date.now();save();renderGrid(n)}
  else if(a==='fpick')pickFx(id,true);
  else if(a==='creset'){delete CS.vals[CS.id];renderCalc()}
  else if(a==='ccopy'){if(!lastCopy)return;try{navigator.clipboard.writeText(lastCopy).then(()=>toast('Working copied. Paste it into a document in Files.'),()=>toast('Copy isn’t available here'))}catch(e){toast('Copy isn’t available here')}}
  else if(a==='backup')openBackup();
  else if(a==='cal')openCal();
  else if(a==='terms')openTerms();
  else if(a==='ttsem'){ttSem=+b.dataset.s;renderTimetable()}
  else if(a==='asem'){asView=b.dataset.s==='all'?'all':+b.dataset.s;renderTasks()}
  else if(a==='modsem'){modView=b.dataset.s==='all'?'all':+b.dataset.s;renderModules()}
  else if(a==='degset')openDegree();
  else if(a==='calcopy'){const u='https://'+calUrl();try{navigator.clipboard.writeText(u).then(()=>toast('Calendar link copied'),()=>toast(u))}catch(e){toast(u)}}
  else if(a==='cdoc'){const c=S.classes.find(x=>x.id===id);if(!c)return;const d=iso(today()),m=modOf(c.mod);let n=S.notes.find(x=>x.cls===c.id&&x.date===d);
    if(!n){const fo=S.folders.filter(f=>f.mod&&f.mod===c.mod)[0],kind=/Seminar|Tutorial|Workshop|Lab/.test(c.type)?'seminar':'lecture';
      n={id:nid(),folder:fo?fo.id:'',mod:c.mod||'',kind,date:d,cls:c.id,title:`${c.type}: ${new Date().toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'})}${m?' · '+(m.code||m.name):''}`,body:'',updated:Date.now()};S.notes.push(n);save()}
    cur=n.id;curF=n.folder||'';$('#nq').value='';$('#fmain').dataset.id='';location.hash='files';renderFiles()}
  else if(a==='theme')openTheme();
  else if(a==='pal')setTheme({pal:b.dataset.id});
  else if(a==='tmodeset')setTheme({mode:b.dataset.m});
  else if(a==='sconn')syConnect($('#stok').value);
  else if(a==='ssync'){if(SY.dirty)syPush().then(()=>openBackup());else syPull(true).then(()=>{openBackup();toast('Up to date')})}
  else if(a==='soff')syOff();
  else if(a==='bcopy'){const txt=backupText(),fall=()=>{$('#brest').value=txt;$('#brest').select();toast('Copy isn’t available here. The backup is in the box: select all and copy it')};
    try{navigator.clipboard.writeText(txt).then(()=>toast('Backup copied. Paste it into the other copy’s Restore box'),fall)}catch(e){fall()}}
  else if(a==='bdown'){try{const u=URL.createObjectURL(new Blob([backupText()],{type:'application/json'})),l=document.createElement('a');l.href=u;l.download=`study-desk-backup-${iso(today())}.json`;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast(inClaude?'If nothing downloaded, use Copy backup instead':'Backup file downloaded')}catch(e){toast('Download isn’t available here. Use Copy backup')}}
  else if(a==='tmode'){if(b.dataset.m==='sw')swMode();else setT(+b.dataset.m)}
  else if(a==='tlog'){const min=Math.round(swEl()/60000);if(min<1){toast('Less than a minute so far, keep going');return}SW.acc=0;SW.start=0;swSave();drawSW();logSession(min,$('#tmod').value,Date.now())}
  else if(a==='sesdel'){const at=+b.dataset.at,i=S.sessions.findIndex(x=>x.at===at);if(i>=0){const [x]=S.sessions.splice(i,1);save();renderOverview();toast(`Deleted ${fmtMin(x.min)} session`,()=>{S.sessions.push(x);save();renderOverview()})}}
  else if(a==='tgo'&&TM==='sw'){if(SW.start){SW.acc+=Date.now()-SW.start;SW.start=0}else SW.start=Date.now();swSave();drawSW()}
  else if(a==='treset'&&TM==='sw'){const old=SW.acc+(SW.start?Date.now()-SW.start:0);if(!old)return;SW.acc=0;SW.start=0;swSave();drawSW();toast('Stopwatch reset',()=>{SW.acc=old;swSave();drawSW()})}
  else if(a==='tgo'){if(T.run){clearInterval(T.iv);T.run=false;drawT()}else{T.run=true;T.end=Date.now()+T.left*1000;T.iv=setInterval(tick,250);drawT()}}
  else if(a==='treset')setT(T.brk?5:T.len/60);
  else if(a==='fresh'){const old=S;S=blank();cur=null;save();renderAll();toast('Sample data cleared',()=>{S=old;S.updated=Date.now();save();renderAll()})}
});
document.addEventListener('change',ev=>{const t=ev.target;
  if(t.id==='bfile'&&t.files&&t.files[0]){t.files[0].text().then(x=>{$('#brest').value=x;toast('Backup file loaded. Tap Restore backup to use it')},()=>toast('Couldn’t read that file'))}
  if(t.dataset.tf){const x=S.tasks.find(y=>y.id===t.dataset.id);if(x){if(t.dataset.tf==='grade'){const g=parseGrade(t.value);if(t.value.trim()&&g.grade===''){toast('Use a % like 72 or a score like 80/100');return}Object.assign(x,g)}else x[t.dataset.tf]=t.value.trim();if(t.dataset.tf==='grade'&&num(x.grade)!=null&&x.status!=='done')x.status='done';save();renderAll()}}
  if(t.name==='mod'&&t.closest('#mform'))weightHint();
  if(t.dataset.ch==='status'){const x=S.tasks.find(y=>y.id===t.dataset.id);if(x){x.status=t.value;save();renderAll()}}
  if(t.dataset.ch==='prep'){const x=S.exams.find(y=>y.id===t.dataset.id);if(x){x.prep=+t.value;save()}}
  if(t.id==='tmodf')renderTasks();if(t.id==='fsel')pickFx(t.value);
  if(t.id==='nfolder'){const n=S.notes.find(x=>x.id===cur);if(n){n.folder=t.value;curF=t.value;n.updated=Date.now();save();$('#dcrumb').innerHTML=crumbs(n.folder,n.title);renderTree()}}});
document.addEventListener('toggle',ev=>{const d=ev.target;if(d.classList&&d.classList.contains('as')){d.open?openA.add(d.dataset.id):openA.delete(d.dataset.id)}},true);
document.addEventListener('submit',ev=>{const f=ev.target;if(!f.classList.contains('stepf'))return;ev.preventDefault();const t=S.tasks.find(x=>x.id===f.dataset.id),v=f.elements.s.value.trim();if(!t||!v)return;
  (t.steps=t.steps||[]).push({id:nid(),t:v,done:false});if(t.status==='done'&&num(t.grade)==null)t.status='doing';save();renderAll();$(`[data-stepin="${CSS.escape(t.id)}"]`)?.focus()});
$('#mlogf').addEventListener('submit',ev=>{ev.preventDefault();const h=Math.max(0,Math.floor(+$('#mh').value||0)),m=Math.max(0,Math.floor(+$('#mm').value||0)),min=h*60+m;
  if(!min){toast('Enter hours and/or minutes first');return}const d=$('#md').value?pdate($('#md').value):new Date();const now=new Date();if(iso(d)===iso(now))d.setTime(now.getTime());else d.setHours(12,0,0,0);
  $('#mh').value='';$('#mm').value='';logSession(min,$('#tmod').value,d.getTime())});
$('#todoForm').addEventListener('submit',ev=>{ev.preventDefault();const v=$('#todoText').value.trim();if(!v)return;S.todos.push({id:nid(),text:v,done:false});$('#todoText').value='';save();renderOverview()});
$('#modal').addEventListener('click',ev=>{if(ev.target.id==='modal')closeForm()});
document.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.id==='stok'){ev.preventDefault();syConnect(ev.target.value);return}if(ev.key==='Enter'&&ev.target.id==='fq'){const b=$('#flist button.f');if(b)pickFx(b.dataset.id,true)}if(ev.key==='Escape'&&!$('#modal').hidden)closeForm()});

const VIEWS=['overview','timetable','modules','assignments','exams','files','formulas'];
function route(){let h=location.hash.slice(1);if(h==='notes')h='files';const v=VIEWS.includes(h)?h:'overview';$$('[data-view]').forEach(s=>s.hidden=s.dataset.view!==v);$$('.nav a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+v?'page':'false'));window.scrollTo(0,0)}
window.addEventListener('hashchange',route);
function renderAll(){$('#fmain').dataset.id='';renderOverview();renderTimetable();renderDegree();renderModules();renderTasks();renderExams();renderFiles()}
if(!inClaude&&'serviceWorker' in navigator&&location.protocol==='https:'){try{
  const hadSW=!!navigator.serviceWorker.controller;let reloaded=false;
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(reg=>{const chk=()=>reg.update().catch(()=>{});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')chk()});setInterval(chk,30*60000)}).catch(()=>{});
  // when a new version takes over, reload once so it shows straight away (only if nothing is being typed)
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!hadSW||reloaded)return;const go=()=>{if(reloaded)return;if(syBusyTyping()){setTimeout(go,5000);return}reloaded=true;if(SY.dirty)syPush();location.reload()};go()});
}catch(e){}}
renderAll();renderCalc();drawT();
if(!inClaude){syShow();syPull();window.addEventListener('focus',()=>syPull());document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')syPull();else if(SY.dirty)syPush()});window.addEventListener('online',()=>syPull());setInterval(()=>{if(document.visibilityState==='visible')syPull()},60000)}
setInterval(()=>{if(document.visibilityState==='visible'){renderToday();if(location.hash==='#timetable')renderTimetable()}},60000);
$('#md').value=iso(today());$('#md').max=iso(today());if(SW.start||SW.acc)swMode();route();
}
