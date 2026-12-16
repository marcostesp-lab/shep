/* ---------- UI layer (v2: application shell) ---------- */
Object.assign(T,{
servicePre:'Servicio prestado por|Service provided by',navHome:'Inicio|Home',navQ:'Cuestionarios|Questionnaires',navHist:'Histórico|History',navPort:'Cartera|Portfolio',navData:'Datos|Data',navExp:'Exportaciones|Exports',navRev:'Revisión|Review',navCat:'Catálogo|Catalogue',navLog:'Auditoría|Audit',
viewAs:'Ver como|View as',scopeLink:'Alcance de esta versión|Scope of this version',collapse:'Contraer menú|Collapse menu',menu:'Menú|Menu',tourS:'Recorrido|Walkthrough',resetS:'Reiniciar|Reset',
kProg:'Progreso, Anual 2026|Progress, Annual 2026',kPend:'Datos pendientes|Pending data points',kWarn:'Alertas por resolver|Warnings to resolve',kDays:'Días hasta la fecha límite|Days to deadline',
kProgS:'{a} de {b} datos|{a} of {b} data points',kPendS:'en {n} campañas abiertas|across {n} open campaigns',kWarnS:'sin comentario o devueltas|without comment or returned',kDaysS:'Anual 2026 · {d}|Annual 2026 · {d}',
kRep:'Participadas que reportan|Companies reporting',kRepS:'|',kAvg:'Progreso medio|Average progress',kAvgS:'sin valores|without values',kVal:'Validadas|Validated',kValS:'|',kProv:'Con valores provisionales|With provisional values',kProvS:'tras cierre parcial|after partial close',kOver:'Vencidas|Overdue',kOverS:'próximo vencimiento {d}|next deadline {d}',
kAwait:'Pendientes de revisión|Awaiting review',kAwaitS:'envíos recibidos|submissions received',kRet:'Devueltas|Returned',kRetS:'esperando corrección|awaiting correction',kOpenW:'Alertas abiertas|Open warnings',kOpenWS:'en envíos pendientes|in pending submissions',kValS2:'en las dos campañas|across both campaigns',
tasks:'Tareas pendientes|Pending tasks',activity:'Actividad reciente|Recent activity',attention:'Requieren atención|Need attention',workQ:'Cola de trabajo|Work queue',progBy:'Progreso por participada|Progress by company',keyChart:'Emisiones totales de GEI|Total GHG emissions',
taskFill:'Completar {n} datos pendientes|Complete {n} pending data points',taskWarn:'Explicar {n} alertas con un comentario|Explain {n} warnings with a comment',taskRet:'Corregir {n} datos devueltos|Fix {n} returned data points',taskSend:'Enviar el cuestionario|Submit the questionnaire',taskWait:'En revisión por Sfira|Under review by Sfira',taskReo:'Revisar el envío reabierto|Review the reopened submission',
noTasks:'No hay tareas pendientes.|No pending tasks.',noAct:'Sin actividad.|No activity.',
attNot:'Sin empezar|Not started',attRet:'Devuelta por Sfira|Returned by Sfira',attLow:'Progreso bajo ({p} %)|Low progress ({p}%)',attSent:'Enviada, pendiente de validación|Submitted, awaiting validation',
open2:'Abrir|Open',view:'Ver|View',fix:'Corregir|Fix',send:'Enviar|Submit',
colCamp:'Campaña|Campaign',colPer:'Periodo|Period',colDue:'Fecha límite|Deadline',colPC:'Cierre parcial|Partial close',colSector:'Sector|Sector',colFunds:'Fondos|Funds',colSent:'Enviado|Submitted',colWarn:'Alertas|Warnings',
fAll:'Todos|All',fPend:'Pendientes|Pending',fAlert:'Con alertas|With warnings',allSecs:'Todas las secciones|All sections',
hPrev:'Anterior|Previous',hVar:'Var.|Chg.',hVal:'Valor|Value',hDato:'Dato|Data point',hFlags:'Indicadores|Flags',hDec:'Decisión|Decision',
dDef:'Definición|Definition',dUnit:'Unidad canónica|Canonical unit',dConv:'Conversión|Conversion',dForm:'Fórmula|Formula',dOrig:'Valor original|Original value',
siOk:'Completo|Complete',siOkc:'Completo, con alerta explicada|Complete, warning explained',siWarn:'Alerta sin comentario|Warning without comment',siErr:'Formato incorrecto|Invalid format',siRet:'Devuelto por Sfira|Returned by Sfira',siEmpty:'Pendiente|Pending',siDer:'Derivado|Derived',
histSub:'Valores por periodo. Los periodos cerrados están validados por Sfira.|Values by period. Closed periods are validated by Sfira.',cur:'actual|current',

expSet:'Opciones de exportación|Export options',inclProv:'Incluir valores provisionales|Include provisional values',download:'Descargar .xlsx|Download .xlsx',
allThemes:'Todos los temas|All themes',allFw:'Todos los marcos|All frameworks',allRoles:'Todos los roles|All roles',allActs:'Todas las acciones|All actions',
pState:'Estado y fechas|Status and dates',pHist:'Histórico del dato|Value history',pEst:'Estimado|Estimate',pCm:'Comentario de la participada|Company comment',pNa:'No disponible|Not available',pcDate:'Cierre parcial|Partial close',vDate:'Validación|Validation',
logDate:'Fecha y hora|Date and time',logUser:'Usuario|User',logRole:'Rol|Role',logCo:'Participada|Company',logAct:'Acción|Action',logDet:'Detalle|Detail',
scopeT:'Alcance de esta versión|Scope of this version',
goExp:'Exportar|Export',
qToolbarFill:'Rellenar con ejemplo|Fill with sample',pcShort:'Cierre parcial|Partial close',searchLog:'Buscar en el registro|Search the log',plannedL:'Previsto: calculadora de carbono.|Planned: carbon calculator.',expCsv:'Descargar .csv|Download .csv',saveShort:'Guardar|Save',seeAll2:'Ver todo|See all',
});

/* icons */
const IP={home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',form:'M9 3h6v3H9zM7 4.5H5V21h14V4.5h-2M8 11h8M8 15h8M8 18.5h5',hist:'M12 7v5l3 2M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5M3.5 3.5v5h5',port:'M3 7h18v13H3zM8 7V4h8v3M3 12h18',grid:'M3 3h18v18H3zM3 9h18M3 15h18M9 3v18',chart:'M5 20V11M11 20V5M17 20v-7M3 20h18',down:'M12 3v12M7 10l5 5 5-5M4 21h16',rev:'M9 12l2 2 4-4M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',book:'M5 4h9a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4zM5 16a4 4 0 0 1 4-4h9',audit:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',menu:'M4 6h16M4 12h16M4 18h16',chev:'M9 6l6 6-6 6',x:'M6 6l12 12M18 6L6 18',col:'M15 6l-6 6 6 6',info:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v6M12 7.6v.4',lock:'M6 11h12v10H6zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11',flag:'M5 21V4h11l-2 4 2 4H5',pc:'M4 5h16v14H4zM4 10h16M9 5v14',cal:'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',filter:'M4 5h16l-6 7.5V19l-4 1.5v-8z',msg:'M4 5h16v11H9l-5 4z',bell:'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20.5a2 2 0 0 0 4 0'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IP[n]}"/></svg>`;
const NAV={part:[['home','navHome','home'],['list','navQ','form'],['dash','navDash','chart'],['plan','navPlan','flag'],['hist','navHist','hist']],gest:[['home','navHome','home'],['port','navPort','port'],['camp','navCamp','cal'],['data','navData','grid'],['dash','navDash','chart'],['plans','navPlans','flag'],['exp','navExp','down']],sfira:[['home','navHome','home'],['queue','navRev','rev'],['plans','navPlans','flag'],['cat','navCat','book'],['log','navLog','audit']]};
const parentOf=(r,v)=>v==='q'?'list':v==='review'?'queue':v==='campd'?(r==='gest'?'camp':'queue'):v==='plan'&&r!=='part'?'plans':null;
const tagc=x=>`<span class="chip tg">${x}</span>`;
const miniProv=()=>`<span class="chip prov-tag mini">${L==='en'?'Prov.':'Prov.'}</span>`;
const fdShort=d=>d?new Intl.DateTimeFormat(loc(),{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}).format(d):'';
const cosOf=f=>CO.filter(c=>f==='all'||c.f.includes(f));

function seedAll(){seed();Object.assign(S,{view:{part:'home',gest:'home',sfira:'home'},sec:'gen',qf:'all',qv:'one',qcur:null,ccode:null,cfocus:null,cfollow:true,cmode:'this',cpane:innerWidth>=1280,csheet:false,cdraft:{},cexp:{},bell:false,rfocus:null,panel:null,drawer:false,collapsed:false,sort:{k:'n',d:1},gTh:'all',gFw:'all',expProv:true,logQ:'',logA:'all',catFw:'all',ropen:{},rf:'all',db:{tab:'esg',g:{funds:['F1','F2'],cos:null,years:['2023','2024','2025','2026']},card:{},mode:{},sel:{},data:{},pop:null,dlm:null},pdb:{tab:'esg',g:{funds:['F1','F2'],cos:null,years:['2023','2024','2025','2026']},card:{},mode:{},sel:{},data:{},pop:null,dlm:null},
 plans:seedPlans(),pf:{pil:'all',st:'all',ow:'all',late:false,sort:true},pfFund:'all',cCamp:'A26',planCo:'c1'});seedComments();
 [['c1',1,D(2026,12,5,9,0)],['c5',1,D(2026,12,2,9,15)],['c6',2,D(2026,12,10,9,30)]].forEach(([c,n,dt])=>{sub(c,'A26').rem={n,last:dt};for(let k=1;k<=n;k++)LOG.push({ts:k===n?dt:new Date(dt.getTime()-6*864e5),who:USERS.gest.n,role:'gest',cid:c,camp:'A26',act:'aRem',det:'',dk:'ldRem',dp:{n:k},seed:true})});}

/* ---------- status helpers ---------- */
function rowState(s,code){
 if(FN[code]&&!(isDir(s,code)&&s.vals[code].raw!==''))return 'der';const e=s.vals[code];const k=check(s.cid,s.camp,code,e);
 if(s.ret[code]&&s.state==='Devuelto')return 'ret';
 if(k.err)return 'err';if(e&&e.pend)return 'pfp';const w=k.warn||coh(s,code);if(w&&!hasCm(e))return 'warn';
 if(isDone(e)||FN[code])return w?'okc':'ok';return 'empty'}
const SI={ok:['✓','siOk'],okc:['✓','siOkc'],warn:['!','siWarn'],err:['×','siErr'],ret:['↩','siRet'],empty:['','siEmpty'],der:['ƒ','siDer'],pfp:['≈','siPf']};
const stIcon=st=>`<span class="si si-${st}" title="${t(SI[st][1])}" aria-label="${t(SI[st][1])}">${SI[st][0]}</span>`;
function varHTML(s,code){
 const v=FN[code]?val(s.vals,code):(s.vals[code]&&!s.vals[code].na?s.vals[code].v:null);const p=prevVal(s.cid,s.camp,code);
 if(typeof v!=='number'||!Number.isFinite(v)||typeof p!=='number')return '<span class="ml">'+t('hVar')+'</span> —';
 if(p===0)return v===0?'<span class="ml">'+t('hVar')+'</span> —':`<span class="ml">${t('hVar')} </span><span class="hi">${t('fromZero')}</span>`;
 if(p<0)return '<span class="ml">'+t('hVar')+'</span> —';
 const k=FN[code]?{}:check(s.cid,s.camp,code,s.vals[code]);
 if(k.warn==='unit')return `<span class="chip unit-tag mini" title="${t('fUnit')}">${v/p>1?'×':'÷'}${new Intl.NumberFormat(loc()).format(10**Math.round(Math.abs(Math.log10(v/p))))}</span>`;
 const q=v/p;return `<span class="ml">${t('hVar')} </span><span class="${Math.abs(q-1)>.2?'hi':''}">${pctVar(q)}</span>`}
function prevHTML(s,code){const p=prevVal(s.cid,s.camp,code);return `<span class="ml">${perL(prevPer(s.camp))}: </span>${p==null?'—':esc(fvu(p,code))}`}
function derVal(vals,code){const v=val(vals,code);const d=CM[code];if(v==null)return '<span class="mut">—</span>';return esc(fv(v,code))+(d.u!=='%'&&d.u!=='número'?`&#8201;<small>${ul(d.u)}</small>`:'')}

/* ---------- shell ---------- */
function renderStrip(){
 document.getElementById('strip').innerHTML=`<span><b>${t('proto')}</b> · ${t('fict')}</span><span class="sp"></span>
 <span class="small mut vl">${t('viewAs')}</span><span class="seg" role="group" aria-label="${t('viewAs')}">${[['part','rPart'],['gest','rGest'],['sfira','rSfira']].map(([k,l])=>`<button data-a="role" data-v="${k}" aria-pressed="${S.role===k}">${t(l)}</button>`).join('')}</span>
 <button class="lk" data-a="tour">${t('tourS')}</button><button class="lk" data-a="reset">${t('resetS')}</button>`}
function renderSide(){
 const r=S.role,cur=parentOf(r,S.view[r])||S.view[r];
 const cnt=k=>r==='sfira'&&k==='queue'?CO.reduce((a,c)=>a+actC().filter(x=>sub(c.id,x).state==='Enviado').length,0):0;
 document.getElementById('brandslot').innerHTML=`<div class="brand"><div class="mark" aria-hidden="true">GD</div><div class="bt"><div class="bname">Gestora Demo</div><div class="bsub">${t('platform')}</div></div></div>`;
 document.getElementById('side').innerHTML=`<nav class="nav" aria-label="${t('menu')}">${NAV[r].map(([k,l,i])=>`<button data-a="nav" data-v="${k}" aria-current="${cur===k}" title="${t(l)}">${ic(i)}<span class="lbl">${t(l)}</span>${cnt(k)?`<span class="cnt">${cnt(k)}</span>`:''}</button>`).join('')}</nav>`;
 document.getElementById('foot').innerHTML=`<div class="sfoot"><span class="txt">${t('servicePre')} <span class="sfw"><i class="leaf" aria-hidden="true"></i>Sfira</span></span><span class="sdot" aria-hidden="true">·</span><button class="lk txt" data-a="scope">${t('scopeLink')}</button></div>`;
 const mb=document.querySelector('.menub');if(mb)mb.setAttribute('aria-expanded',String(!!S.drawer));
 document.body.classList.toggle('drawer',S.drawer);if(typeof manageFocus==='function')manageFocus()}
function crumbTitle(){
 const r=S.role,v=S.view[r];const navL=k=>t((NAV[r].find(x=>x[0]===k)||[])[1]||'');
 if(v==='q'){const C=CAMPS[S.camp];return{crumb:[['list',navL('list')]],title:t(C.n)+' · '+cn(S.pc)}}
 if(v==='review'){return{crumb:[['queue',navL('queue')]],title:cn(S.sSub)+' · '+t(CAMPS[S.sCamp].n)}}
 if(v==='campd'){const p=parentOf(r,v);return{crumb:[[p,navL(p)]],title:t(campOf(S.cCamp).n)}}
 if(v==='plan'&&r!=='part')return{crumb:[['plans',navL('plans')]],title:t('planOf',{c:cn(S.planCo)})};
 return{crumb:[],title:navL(v)}}
function renderTop(){
 const r=S.role,v=S.view[r],u=USERS[r];const ini=u.n.split(' ').map(x=>x[0]).join('');const ct=crumbTitle();
 const sub2=r==='part'?t('partUser'):r==='gest'?t('gestUser'):'Sfira · '+t('consultant');
 let ctx='';
 if(r==='part'&&v!=='q')ctx=`<label for="pcSel">${t('selectCo')}</label><select id="pcSel" class="sel" data-f="pcsel">${USERS.part.cos.map(id=>`<option value="${id}" ${id===S.pc?'selected':''}>${esc(cn(id))}</option>`).join('')}</select>`;
 if(r==='gest'&&['port','data','exp'].includes(v))ctx=campSel('gcamp',S.gCamp);
 if(r==='gest'&&v==='home')ctx=campSel('gcamp',S.gCamp);
 if(r==='sfira'&&(v==='queue'||v==='home'))ctx=campSel('scamp',S.sCamp);
 document.getElementById('top').innerHTML=`<button class="menub" data-a="drawer" aria-label="${t('menu')}" aria-expanded="${!!S.drawer}">${ic('menu')}</button>
 <span class="tsp"></span><span class="seg seg-d" role="group" aria-label="${t('langL')}"><button data-a="lang" data-v="es" aria-pressed="${L==='es'}">ES</button><button data-a="lang" data-v="en" aria-pressed="${L==='en'}">EN</button></span>
 ${bellHTML()}${S.bell?bellPop():''}<div class="user"><span class="av" aria-hidden="true">${ini}</span><span class="ut"><b>${esc(u.n)}</b>${esc(sub2)}</span></div>`;
 document.getElementById('phead').innerHTML=`<div class="ttl"><div class="crumb">${[[null,t(ROLE_L[r])],...ct.crumb].map(([k,l])=>k?`<button data-a="nav" data-v="${k}">${esc(l)}</button>`:`<span>${esc(l)}</span>`).join('<span class="crs" aria-hidden="true">/</span>')}</div><h1>${esc(ct.title)}</h1></div>
 ${ctx?`<div class="ctx">${ctx}</div>`:''}`}
const campSel=(f,v)=>`<label for="cs-${f}">${t('campaign')}</label><select id="cs-${f}" class="sel" data-f="${f}">${actC().map(k=>CAMPS[k]).map(C=>`<option value="${C.id}" ${C.id===v?'selected':''}>${t(C.n)}</option>`).join('')}</select>`;

/* ---------- participada ---------- */
function partTasks(cid){const out=[];
 actC().forEach(k=>{const s=sub(cid,k),p=prog(s),C=CAMPS[k];const r=submitSummary(s);
  if(s.state==='Devuelto'){const n=Object.keys(s.ret).length;out.push(['ret',n?t('taskRet',{n}):t('taskReo'),k,'fix'])}
  if(s.state==='Borrador'||s.state==='Devuelto'){
   if(r.nocm.length)out.push(['warn',t('taskWarn',{n:r.nocm.length}),k,'alert']);
   if(p.t-p.n>0)out.push(['empty',t('taskFill',{n:p.t-p.n}),k,'pend']);
   else if(!r.blocked)out.push(['ok',t('taskSend'),k,'all'])}
  if(s.state==='Enviado')out.push(['sent',t('taskWait'),k,'all'])});return out}
function partHome(){
 const c=COM[S.pc],s=sub(c.id,'A26'),p=prog(s);const ss=actC().map(k=>sub(c.id,k));
 const pend=ss.filter(x=>x.state==='Borrador'||x.state==='Devuelto').reduce((a,x)=>{const q=prog(x);return a+q.t-q.n},0);
 const warns=ss.filter(x=>x.state==='Borrador'||x.state==='Devuelto').reduce((a,x)=>a+submitSummary(x).nocm.length+submitSummary(x).errs.length+(x.state==='Devuelto'?Object.keys(x.ret).length:0),0);
 const tasks=partTasks(c.id);
 const acts=LOG.filter(e=>e.cid===c.id).sort((a,b)=>b.ts-a.ts).slice(0,5);
 return `<div class="kpis">
 ${kpi(t('kProg'),p.p+'&#8201;<small>%</small>',t('kProgS',{a:p.n,b:p.t}),true)}
 ${kpi(t('kPend'),pend,t('kPendS',{n:ss.filter(x=>x.state==='Borrador'||x.state==='Devuelto').length}))}
 ${kpi(t('kWarn'),warns,t('kWarnS'))}
 ${kpi(t('kDays'),daysTo(CAMPS.A26.due),t('kDaysS',{d:fd(CAMPS.A26.due)}))}</div>
 <div class="cols"><section class="card"><div class="card-h"><h2>${t('tasks')}</h2></div><div class="lst">${tasks.length?tasks.map(([st,txt,k,f])=>`<div class="li">${st==='sent'?`<span class="si si-ok">✓</span>`:stIcon(st==='ok'?'ok':st)}<span>${esc(txt)}<span class="lm2">${t(CAMPS[k].n)}</span></span><button class="btn xs ${st==='ret'||st==='ok'?'pri':''}" data-a="openq" data-v="${k}" data-f2="${f}">${st==='ret'?t('fix'):st==='ok'?t('send'):st==='sent'?t('view'):t('open2')}</button></div>`).join(''):`<div class="empty">${t('noTasks')}</div>`}</div></section>
 ${actCard(acts)}</div>`}
const kpi=(l,v,s,hot)=>`<div class="kpi ${hot?'hot':''}"><div class="kl">${l}</div><div class="kv">${v}</div><div class="ks">${s}</div></div>`;
function actCard(acts,title,more){const mv=more||(S.role==='sfira'?'log':null);return `<section class="card"><div class="card-h"><h2>${title||t('activity')}</h2></div><div class="lst">${acts.length?acts.map(e=>`<div class="la"><time>${fdShort(e.ts)}</time><span><b>${t(e.act)}</b> <span class="mut">${e.cid?'· '+esc(cn(e.cid)):''}</span></span><span class="lr lm small mut">${esc(e.who)}</span></div>`).join(''):`<div class="empty">${t('noAct')}</div>`}</div>${mv?`<button class="more" data-a="nav" data-v="${mv}">${t('seeAll2')} ›</button>`:''}</section>`}
function partList(){
 const c=COM[S.pc];
 return `<div class="tw"><table class="tbl"><thead><tr><th class="sc">${t('colCamp')}</th><th>${t('colPer')}</th><th>${t('colState')}</th><th>${t('colProg')}</th><th>${t('colDue')}</th><th>${t('colPC')}</th><th></th></tr></thead><tbody>
 ${actC().map(k=>{const s=sub(c.id,k),p=prog(s),C=CAMPS[k];return `<tr class="click" data-a="openq" data-v="${k}"><td class="sc"><button class="lk nm rowbtn" data-a="openq" data-v="${k}">${t(C.n)}</button></td><td>${C.type==='a'?(c.fy?t(c.fy):'2026'):perL(C.per)}</td><td>${chipSt(s.state)}</td><td><div class="pg">${bar(p.p)}<b>${p.p}&nbsp;%</b></div></td><td>${fd(C.due)} <span class="mut small">· ${daysTo(C.due)} d</span></td><td>${s.pc&&s.state!=='Validado'?`<span class="chip prov-tag mini">${t('Provisional')} · ${fd(s.pc.date)}</span>`:'<span class="mut">—</span>'}</td><td class="r"><button class="btn xs ${s.state==='Borrador'||s.state==='Devuelto'?'pri':''}" data-a="openq" data-v="${k}">${t('open2')}</button></td></tr>`}).join('')}
 </tbody></table></div>
 <p class="small mut" style="margin-top:10px">${t('linked',{n:USERS.part.cos.length})}${c.fy?' '+t('fyNote',{r:t(c.fy)}):''}</p>`}
function partHist(){
 const c=COM[S.pc];const s=sub(c.id,'A26');const pers=['2023','2024','2025'];
 const pts=A_PTS.filter(x=>S.gTh==='all'||THEME(x)===S.gTh);
 return `<div class="fbar"><span class="small mut">${t('histSub')}</span><span class="sp"></span><select class="sel" data-f="gth" aria-label="${t('theme')}"><option value="all">${t('allThemes')}</option>${['gen','env','soc','gov'].map(x=>`<option value="${x}" ${S.gTh===x?'selected':''}>${t(x)}</option>`).join('')}</select></div>
 <div class="tw tall"><table class="tbl"><thead><tr><th class="sc">${t('hDato')}</th>${pers.map(p=>`<th class="r">${p}</th>`).join('')}<th class="r">2026 <span class="mut">(${t('cur')})</span></th></tr></thead><tbody>
 ${pts.map(code=>{const d=CM[code];const cur=val(s.vals,code);return `<tr><td class="sc wrap"><div class="nm">${esc(nm(d))}</div><div class="cd">${code}${FN[code]?' · '+t('der'):''}</div></td>${pers.map(p=>`<td class="r">${esc(fvu(val(H[c.id][p],code),code))}</td>`).join('')}<td class="r"><b>${esc(fvu(cur,code))}</b> ${chipSt(s.state).replace('class="chip','class="chip mini')}</td></tr>`}).join('')}
 </tbody></table></div>`}

/* questionnaire */
function ctlHTML(s,code,ed,na){
 const d=CM[code],e=s.vals[code];const dis=(!ed||na)?'disabled':'';
 if(d.t==='num'){const dim=dimOf(code);const u=(e&&e.u)||d.u;
  return `<div class="ctl ${dim?'':''}"><input class="inp" id="in-${code}" inputmode="decimal" autocomplete="off" data-f="num" data-c="${code}" value="${esc(e&&!na?rawShow(e,code):'')}" placeholder="${na?t('na'):''}" ${dis} aria-label="${esc(nm(d))}">${dim?`<select class="sel" id="u-${code}" data-f="unitsel" data-c="${code}" ${dis} aria-label="${t('cUnit')}">${Object.keys(DIMS[dim]).map(k=>`<option value="${k}" ${k===u?'selected':''}>${ul(k)}</option>`).join('')}</select>`:`<span class="fixu">${ul(d.u)}</span>`}</div>`}
 if(d.t==='bool'){const v=e&&!na?e.v:null;return `<span class="yn" role="group" aria-label="${esc(nm(d))}"><button data-a="yn" data-c="${code}" data-v="1" aria-pressed="${v===true}" ${dis}>${t('yes')}</button><button data-a="yn" data-c="${code}" data-v="0" aria-pressed="${v===false}" ${dis}>${t('no')}</button></span>`}
 if(MULTI.has(code)){const v=e&&!na&&Array.isArray(e.v)?e.v:[];return `<div class="mchk" role="group" aria-label="${esc(nm(d))}">${OPTS[code].map(o=>`<label class="chk"><input type="checkbox" data-f="multi" data-c="${code}" value="${o[0]}" ${v.includes(o[0])?'checked':''} ${dis}>${esc(L==='en'?o[2]:o[1])}</label>`).join('')}</div>`}
 if(d.t==='opt'){const v=e&&!na?e.v:'';return `<select class="sel" id="in-${code}" data-f="opt" data-c="${code}" ${dis} aria-label="${esc(nm(d))}"><option value="">${na?t('na'):'—'}</option>${OPTS[code].map(o=>`<option value="${o[0]}" ${o[0]===v?'selected':''}>${code==='org-nace-section'?o[0]+' · ':''}${esc(L==='en'?o[2]:o[1])}</option>`).join('')}</select>`}
 return `<input class="inp" id="in-${code}" data-f="text" data-c="${code}" value="${esc(e&&!na?e.v||'':'')}" placeholder="${na?t('na'):''}" ${dis} aria-label="${esc(nm(d))}">`}
function qRow(s,code){
 const d=CM[code],e=s.vals[code],ed=editable(s,code),na=e&&e.na,der=!!FN[code],open=!!S.open[code];
 return `<div class="qrow ${S.cfocus===code?'foc':''} ${der?'der':''} ${s.ret[code]&&s.state==='Devuelto'?'retr':''} ${open?'open':''}" id="row-${code}">
 <div class="qn"><button class="qname" data-a="qexp" data-c="${code}" title="${esc(nm(d))}">${esc(nm(d))}</button><div class="qmeta"><span class="cd">${code}</span>${fwTags(code).map(tagc).join('')}${ccnt(s.cid,s.camp,code)}<span id="or-${code}">${origChip(e,code)}</span></div></div>
 <div class="qi">${der&&!isDir(s,code)?`<div class="qder" id="dv-${code}">${derVal(s.vals,code)}</div>`:ctlHTML(s,code,ed&&(s.state==='Borrador'||s.state==='Devuelto'),na)}</div>
 <div class="qp" id="pv-${code}">${prevHTML(s,code)}</div><div class="qv" id="var-${code}">${varHTML(s,code)}</div>
 <div class="qs" id="st-${code}">${stIcon(rowState(s,code))}</div>
 <button class="qe" data-a="qexp" data-c="${code}" aria-expanded="${open}" aria-label="${t('dDef')}">${ic('chev')}</button></div>${open?qDetail(s,code):''}`}
function qDetail(s,code){
 if(FN[code])return derDetail(s,code);
 const d=CM[code],e=s.vals[code],ed=editable(s,code),na=e&&e.na,der=!!FN[code];const [mc,mt]=der?['','']:msgFor(s,code);
 return `<div class="qdet" id="det-${code}">${s.ret[code]&&s.state==='Devuelto'?`<div class="retbox"><b>${t('sfiraSays')}:</b> ${esc(s.ret[code])}</div>`:''}
 <div class="dgrid"><div><dl class="dl"><dt>${t('cCode')}</dt><dd>${code}</dd><dt>${t('dDef')}</dt><dd>${esc(L==='en'?d.defEn:d.def)}</dd><dt>${t('cFw')}</dt><dd>${fwTags(code).map(tagc).join(' ')}</dd><dt>${t('dUnit')}</dt><dd>${esc(ul(d.u))} · ${t(d.nat)} · ${L==='en'?(d.agg==='Suma'?'Sum':'Not aggregable'):esc(d.agg)}</dd>
 ${der?`<dt>${t('dForm')}</dt><dd>${esc(d.f)}</dd>`:''}${!der&&dimOf(code)?`<dt>${t('dConv')}</dt><dd id="conv-${code}">${convText(code,e)||'—'}</dd>`:''}</dl>
 ${der?'':`<div class="msg ${mc}" id="msg-${code}" aria-live="polite">${mt}</div><div id="coh-${code}">${cohHTML(s,code)}</div><div id="qref-${code}">${qRefHTML(s,code)}</div>`}</div>
 ${der?'':`<div><div class="fld"><label for="cm-${code}">${t('comment')}</label><textarea class="inp" id="cm-${code}" data-f="cm" data-c="${code}" ${ed?'':'disabled'}>${esc(e&&e.cm||'')}</textarea></div>
 <div class="row"><label class="chk"><input type="checkbox" data-f="est" data-c="${code}" ${e&&e.est?'checked':''} ${ed&&!na?'':'disabled'}>${t('estimate')}</label><label class="chk"><input type="checkbox" data-f="na" data-c="${code}" ${na?'checked':''} ${ed?'':'disabled'}>${t('na')}</label></div>
 ${na?`<div class="fld"><label for="nar-${code}">${t('naReason')}</label><input class="inp" id="nar-${code}" data-f="nar" data-c="${code}" value="${esc(e.nar||'')}" ${ed?'':'disabled'}></div>`:''}</div>`}</div></div>`}
function qShown(s,code){if(S.qf==='all')return true;if(FN[code]&&!isDir(s,code))return false;const st=rowState(s,code);const e=s.vals[code];
 if(S.qf==='pend')return st==='empty'||st==='err'||st==='ret'||st==='pfp';return ['warn','err','ret','okc'].includes(st)||!!(e&&(e.est||e.na))}
function secCount(s,th){const ins=CAMPS[s.camp].pts.filter(x=>(th==='all'||THEME(x)===th)&&!FN[x]);const n=ins.filter(x=>isDone(s.vals[x])).length;return{n,t:ins.length,p:ins.length?Math.round(100*n/ins.length):0}}
function refreshQ(){
 if(!(S.role==='part'&&S.view.part==='q'))return;const s=sub(S.pc,S.camp);
 const set=setIfChanged;
 CAMPS[S.camp].pts.forEach(code=>{set('st-'+code,stIcon(rowState(s,code)));set('ls-'+code,stIcon(rowState(s,code)));set('var-'+code,varHTML(s,code));
  if(FN[code]){if(!isDir(s,code))set('dv-'+code,derVal(s.vals,code));refreshExtra(s,code);if(S.qv==='list'&&isDir(s,code)){set('conv-'+code,convText(code,s.vals[code])||'—')}return}
  const e=s.vals[code];set('conv-'+code,convText(code,e)||(S.qv==='one'?'':'—'));set('qref-'+code,qRefHTML(s,code));refreshExtra(s,code);
  const m=document.getElementById('msg-'+code);if(m){const [mc,mt]=msgFor(s,code);m.className='msg '+mc;m.textContent=mt}
  const inp=document.getElementById('in-'+code);if(inp&&CM[code].t==='num')inp.classList.toggle('bad',!!check(s.cid,s.camp,code,e).err)});
 ['all','gen','env','soc','gov'].forEach(th=>{const el=document.getElementById('sc-'+th);if(!el)return;const k=secCount(s,th);el.textContent=k.n+'/'+k.t;const b=document.querySelector('#sb-'+th+' i');if(b)b.style.width=k.p+'%'});
 const p=prog(s);set('ap-num',p.p+'&#8201;<small>%</small>');const b=document.querySelector('#ap-bar i');if(b)b.style.width=p.p+'%';set('ap-txt',t('dataOf',{a:p.n,b:p.t}));
 const qi=document.getElementById('qinfo');if(qi)qi.textContent=S.dirty?t('unsaved'):s.savedAt?t('saved',{d:fdt(s.savedAt)}):''}

/* ---------- gestora ---------- */
function gestHome(){
 const camp=S.gCamp,ss=CO.map(c=>sub(c.id,camp));const now=new Date();
 const rep=ss.filter(s=>prog(s).n>0).length,avg=Math.round(ss.reduce((a,s)=>a+prog(s).p,0)/ss.length);
 const nv=ss.filter(s=>s.state==='Validado').length,np=ss.filter(s=>s.state!=='Validado'&&s.pc).length;
 const over=ss.filter(s=>CAMPS[camp].due<now&&s.state!=='Enviado'&&s.state!=='Validado').length;
 const nextDue=actC().map(k=>CAMPS[k]).map(C=>C.due).filter(d=>d>now).sort((a,b)=>a-b)[0];
 const att=CO.map(c=>{const s=sub(c.id,camp),p=prog(s);if(s.state==='Devuelto')return[c,t('attRet'),s];if(p.n===0)return[c,t('attNot'),s];if(s.state==='Enviado')return[c,t('attSent'),s];if(s.state==='Borrador'&&p.p<60)return[c,t('attLow',{p:p.p}),s];return null}).filter(Boolean);
 const acts=LOG.filter(e=>e.cid).sort((a,b)=>b.ts-a.ts).slice(0,4);
 const gp=CO.map(c=>({c,p:prog(sub(c.id,camp)).p,s:sub(c.id,camp)}));
 return `<div class="kpis">${kpi(t('kRep'),`${rep}<small>/ ${CO.length}</small>`,t('kRepS'))}${kpi(t('kAvg'),avg+'&#8201;<small>%</small>',t('kAvgS'),true)}${kpi(t('kVal'),nv,t('kValS'))}${kpi(t('kProv'),np,t('kProvS'))}${kpi(t('kOver'),over,t('kOverS',{d:fd(nextDue)}))}</div>
 <div class="cols"><section class="card"><div class="card-h"><h2>${t('attention')}</h2></div><div class="lst">${att.length?att.slice(0,3).map(([c,why,s])=>`<div class="li">${stIcon(s.state==='Devuelto'?'ret':s.state==='Enviado'?'ok':'empty')}<span><b>${esc(c.n)}</b><span class="lm2">${esc(why)}</span></span><span class="lc">${chipSt(s.state)}</span>${s.state!=='Validado'?`<button class="btn xs" data-a="pcdlg" data-c="${c.id}" data-v="${camp}" title="${t('forcePC')}">${t('pcShort')}</button>`:''}</div>`).join(''):`<div class="empty">${t('noTasks')}</div>`}</div><button class="more" data-a="opencamp" data-v="${camp}">${t('seeAll2')}${att.length>3?' ('+att.length+')':''} ›</button></section>
 <section class="card"><div class="card-h"><h2>${t('keyChart')} · ${perL(CAMPS[camp].per)}</h2><button class="btn xs q" data-a="nav" data-v="dash">${t('navDash')}</button></div>${ghgHome(camp)}</section></div>
 <div class="cols"><section class="card hide-m"><div class="card-h"><h2>${t('progBy')}</h2><button class="btn xs q" data-a="nav" data-v="port">${t('navPort')}</button></div><div class="chart"><div class="hb">${gp.map(x=>`<div class="hrow"><div class="hn">${esc(x.c.n)}</div><div class="hline"><div class="hbar" style="width:${Math.max(1,x.p*.55)}%"></div><span class="hv">${x.p}&#8201;%</span>${chipSt(x.s.state).replace('class="chip','class="chip mini')}</div></div>`).join('')}</div></div></section>
 ${actCard(acts,null,'camp')}</div>`}
function cellBtn(cid,camp,code){const g=gval(cid,camp,code);
 if(!g)return{cls:'',h:`<span class="cv mut" style="font-weight:600">—</span><span class="ct"></span>`};
 const d=CM[code];const unit=d.t==='num'&&d.u!=='%'&&d.u!=='número'&&!(code==='fin-revenue'&&g.v>=1e6)?`&#8201;<small>${ul(d.u)}</small>`:'';
 const v=g.v==null?`<span class="cv mut small">${t('notInSnap')}</span>`:`<span class="cv" title="${esc(fv(g.v,code))}">${esc(fv(g.v,code))}${unit}</span>`;
 return{cls:g.st==='prov'?'prov':'',h:`${v}<span class="ct">${g.st==='prov'?miniProv():'<span class="vm" title="'+t('Validado')+'">✓</span>'}</span>`}}
function gestData(){
 const camp=S.gCamp,f=S.gDFund,cos=cosOf(f),C=CAMPS[camp];
 const pts=C.pts.filter(x=>(S.gTh==='all'||THEME(x)===S.gTh)&&(S.gFw==='all'||(S.gFw==='sfdr'?!!CM[x].pia:CM[x].edci)));
 const head=cos.map(c=>{const s=sub(c.id,camp);const sub2=s.state==='Validado'?t('Validado')+' '+fd(s.valAt):s.pc?t('Provisional')+' '+fd(s.pc.date):t('noSnap',{p:prog(s).p});return `<th class="hc">${esc(c.n)}<small>${sub2}</small></th>`}).join('');
 return `<div class="fbar"><span class="tabs">${['F1','F2'].map(k=>`<button class="tab" data-a="gdfund" data-v="${k}" aria-pressed="${f===k}">${FUNDS[k]}<span class="n">${cosOf(k).length}</span></button>`).join('')}</span>
 <select class="sel" data-f="gth" aria-label="${t('theme')}"><option value="all">${t('allThemes')}</option>${['gen','env','soc','gov'].map(x=>`<option value="${x}" ${S.gTh===x?'selected':''}>${t(x)}</option>`).join('')}</select>
 <select class="sel" data-f="gfw" aria-label="${t('cFw')}"><option value="all">${t('allFw')}</option><option value="sfdr" ${S.gFw==='sfdr'?'selected':''}>SFDR</option><option value="edci" ${S.gFw==='edci'?'selected':''}>EDCI</option></select>
 <span class="sp"></span><span class="legend"><span>${miniProv()} ${t('legendProv')}</span><span><span class="vm">✓</span> ${t('legendVal')}</span></span><button class="btn xs" data-a="nav" data-v="exp">${t('goExp')}</button></div>
 <div class="tw tall"><table class="tbl dg"><thead><tr><th class="sc">${t('hDato')}</th>${head}</tr></thead><tbody>
 ${pts.map(code=>`<tr><td class="sc wrap"><div class="nm">${esc(nm(CM[code]))}</div><div class="cd">${code}${FN[code]?' · '+t('der'):''}</div></td>${cos.map(c=>{const x=cellBtn(c.id,camp,code);return `<td class="cell ${x.cls}"><button class="cb" data-a="cell" data-c="${c.id}" data-v="${code}" aria-label="${esc(c.n)} · ${esc(nm(CM[code]))}">${x.h}</button></td>`}).join('')}</tr>`).join('')||`<tr><td class="sc" colspan="${cos.length+1}">${t('noData')}</td></tr>`}
 </tbody></table></div>`}
function evoBars(camp,cid,code,h){const C=CAMPS[camp];
 const pts=C.hist.map(p=>({p,v:val(H[cid][p],code)}));const g=gval(cid,camp,code);pts.push({p:C.per,v:g?g.v:null,st:g?g.st:null,cur:true});
 const mx=Math.max(...pts.map(x=>Math.abs(typeof x.v==='number'?x.v:0)))||1;
 return `<div class="vb" style="--h:${h||260}px">${pts.map(x=>`<div class="vcol"><div class="vl">${x.v==null?'<span class="mut small">'+t('noVal')+'</span>':esc(fv(x.v,code))}${x.cur&&x.st==='prov'?'<div style="margin-top:3px">'+miniProv()+'</div>':''}</div><div class="vbar ${x.cur?'on':''} ${x.cur&&x.st==='prov'?'pv':''}" style="height:${typeof x.v==='number'?Math.max(1.5,Math.abs(x.v)/mx*100):0}%"></div><div class="px">${perL(x.p)}</div></div>`).join('')}</div>`}
function exportRows(){
 const camp=S.gCamp,f=S.gDFund,C=CAMPS[camp];const rows=[];
 cosOf(f).forEach(c=>{C.pts.forEach(code=>{const g=gval(c.id,camp,code);if(!g||g.v==null)return;if(g.st==='prov'&&!S.expProv)return;const d=CM[code];const e=g.e;
  const nv=d.t==='num'?(d.u==='%'?Math.round(g.v*1e6)/1e4:Math.round(g.v*100)/100):null;
  rows.push({prov:g.st==='prov',num:nv,cells:[FUNDS[f],c.n,code,nm(d),d.t==='num'?new Intl.NumberFormat(loc(),{maximumFractionDigits:d.u==='%'?2:2,useGrouping:false}).format(nv):fv(g.v,code),d.t==='num'?ul(d.u):'',g.st==='prov'?t('Provisional'):t('Validado'),g.st==='prov'?fdt(g.date):'',g.st==='val'?fd(g.date):'',perL(C.per),t('consol'),FN[code]?t('der'):t('in'),t('or_'+origOf(e,code)),e&&e.est?t('yes'):t('no'),e&&e.u&&e.u!==d.u&&d.t==='num'?e.raw+' '+ul(e.u):'']})})});return rows}
function expAoa(){const cols=['xFund','xCo','xCode','xName','xVal','xU','xSt','xPc','xVd','xPer','xUnit','xOrig','xVOrig','xEst','xOv'];return [cols.map(k=>t(k)),...exportRows().map(r=>r.cells.map((x,j)=>j===4&&r.num!=null?r.num:x))]}
function gestExp(){
 const camp=S.gCamp,f=S.gDFund,C=CAMPS[camp];const cols=['xFund','xCo','xCode','xName','xVal','xU','xSt','xPc','xVd','xPer','xUnit','xOrig','xVOrig','xEst','xOv'];const rows=exportRows();const LT='ABCDEFGHIJKLMNO';
 return `<div class="fbar"><span class="small mut" style="font-weight:700">${t('expSet')}</span><span class="tabs">${['F1','F2'].map(k=>`<button class="tab" data-a="gdfund" data-v="${k}" aria-pressed="${f===k}">${FUNDS[k]}</button>`).join('')}</span>
 <label class="chk"><input type="checkbox" data-f="expprov" ${S.expProv?'checked':''}>${t('inclProv')}</label><span class="sp"></span><span class="small mut">${t('expRows',{n:rows.length})}</span><button class="btn pri dlc" data-a="download" data-f2="xlsx">${t('download')}</button><button class="btn dlc" data-a="download" data-f2="csv">${t('expCsv')}</button></div><p class="small mut nodl" style="margin:-4px 0 10px">${t('dlNote')}</p>
 <div class="sheet"><table><thead><tr><th></th>${cols.map((_,i)=>`<th>${LT[i]}</th>`).join('')}</tr></thead><tbody>
 <tr class="hr"><td class="rn">1</td>${cols.map(k=>`<td>${t(k)}</td>`).join('')}</tr>
 ${rows.map((r,i)=>`<tr><td class="rn">${i+2}</td>${r.cells.map((x,j)=>j===6?`<td class="${r.prov?'prov':''}">${r.prov?`<span class="chip prov-tag mini">${t('Provisional')}</span>`:`<span class="chip val-tag mini">${t('Validado')}</span>`}</td>`:`<td class="${r.prov&&(j===4||j===7)?'prov':''}" ${j===4?'style="text-align:right"':''} title="${esc(x)}">${esc(x)}</td>`).join('')}</tr>`).join('')}
 </tbody></table></div><div class="row" style="margin-top:6px"><span class="chip tg">${esc(FUNDS[f])} · ${t(C.n)}</span></div>`}

/* ---------- sfira ---------- */
function sfHome(){
 const all=[];CO.forEach(c=>actC().forEach(k=>all.push(sub(c.id,k))));
 const aw=all.filter(s=>s.state==='Enviado'),rt=all.filter(s=>s.state==='Devuelto'),vl=all.filter(s=>s.state==='Validado');
 const ow=aw.reduce((a,s)=>a+flags(s),0);
 const wq=all.filter(s=>s.state==='Enviado'||s.state==='Devuelto').sort((a,b)=>(a.state==='Enviado'?0:1)-(b.state==='Enviado'?0:1));
 return `<div class="kpis">${kpi(t('kAwait'),aw.length,t('kAwaitS'),true)}${kpi(t('kRet'),rt.length,t('kRetS'))}${kpi(t('kVal'),vl.length,t('kValS2'))}${kpi(t('kOpenW'),ow,t('kOpenWS'))}</div>
 <div class="cols"><section class="card"><div class="card-h"><h2>${t('workQ')}</h2><button class="btn xs q" data-a="nav" data-v="queue">${t('navRev')}</button></div><div class="lst">${wq.length?wq.map(s=>`<div class="li">${stIcon(s.state==='Devuelto'?'ret':'ok')}<span><b>${esc(cn(s.cid))}</b><span class="lm2">${t(CAMPS[s.camp].n)} · ${flags(s)} ${t('colWarn').toLowerCase()}</span></span><span class="lc">${chipSt(s.state)}</span><button class="btn xs ${s.state==='Enviado'?'pri':''}" data-a="opensub" data-c="${s.cid}" data-v="${s.camp}">${s.state==='Enviado'?t('review'):t('open')}</button></div>`).join(''):`<div class="empty">${t('noTasks')}</div>`}</div></section>
 ${actCard(LOG.slice().sort((a,b)=>b.ts-a.ts).slice(0,5))}</div>`}
function sfQueue(){
 const camp=S.sCamp;const all=CO.map(c=>sub(c.id,camp));const states=['Enviado','Devuelto','Borrador','Validado','all'];const list=all.filter(s=>S.sQ==='all'||s.state===S.sQ);
 return `<div class="fbar"><span class="tabs">${states.map(st=>`<button class="tab" data-a="sq" data-v="${st}" aria-pressed="${S.sQ===st}">${st==='all'?t('all'):t(st)}<span class="n">${st==='all'?all.length:all.filter(s=>s.state===st).length}</span></button>`).join('')}</span></div>
 <div class="tw">${list.length?`<table class="tbl"><thead><tr><th class="sc">${t('colCo')}</th><th>${t('colState')}</th><th>${t('colProg')}</th><th class="r">${t('colWarn')}</th><th>${t('colSent')}</th><th>${t('colLast')}</th><th>${t('colCamp')}</th><th class="r">${t('colAct')}</th></tr></thead><tbody>
 ${list.map(s=>{const p=prog(s),la=lastAct(s.cid,camp);return `<tr class="click" data-a="opensub" data-c="${s.cid}" data-v="${camp}"><td class="sc"><button class="lk nm rowbtn" data-a="opensub" data-c="${s.cid}" data-v="${camp}">${esc(cn(s.cid))}</button></td><td>${chipSt(s.state)} ${s.pc&&s.state!=='Validado'?miniProv():''}</td><td><div class="pg">${bar(p.p)}<b>${p.p}&nbsp;%</b></div></td><td class="r"><b>${flags(s)}</b></td><td>${s.sentAt?fd(s.sentAt):'—'}</td><td>${la?esc(t(la.act))+' <span class="mut small">· '+fdShort(la.ts)+'</span>':'—'}</td><td><button class="lk" data-a="opencamp" data-v="${camp}">${t(CAMPS[camp].n)}</button></td><td class="r"><button class="btn xs ${s.state==='Enviado'?'pri':''}" data-a="opensub" data-c="${s.cid}" data-v="${camp}">${s.state==='Enviado'?t('review'):t('open')}</button></td></tr>`}).join('')}
 </tbody></table>`:`<div class="empty">${L==='en'?'No submissions in this status.':'No hay envíos en este estado.'}</div>`}</div>`}
function rFlags(s,code){if(FN[code]&&!isDir(s,code))return '';const e=s.vals[code],k=check(s.cid,s.camp,code,e);const f=[];const ch=coh(s,code);if(ch)f.push(`<span class="chip warn-tag mini" title="${esc(cohHTML(s,code).replace(/<[^>]+>/g,''))}">${t('fCoh')}</span>`);const og=origOf(e,code);if(og==='direct')f.push(`<span class="chip dir-tag mini">${t('fDirect')}</span>`);else if(og==='qconf'||og==='qcorr'||og==='pend')f.push(`<span class="chip q-tag mini" title="${t('or_'+og)}">${t('fPf')}</span>`);
 if(k.warn==='unit')f.push(`<span class="chip unit-tag mini">${t('fUnit')}</span>`);if(k.warn==='var')f.push(`<span class="chip warn-tag mini">${t('fVar')}</span>`);if(k.warn==='zero')f.push(`<span class="chip warn-tag mini">${t('fZero')}</span>`);if(e&&e.est)f.push(`<span class="chip warn-tag mini">${t('fEst')}</span>`);if(e&&e.na)f.push(`<span class="chip warn-tag mini">${t('fNa')}</span>`);if(hasCm(e))f.push(`<span class="chip tg" title="${esc(e.cm)}">${t('comment')}</span>`);if(s.fixed[code])f.push(`<span class="chip st-Validado mini">${t('fixed')}</span>`);if(s.ret[code]&&s.state==='Devuelto')f.push(`<span class="chip st-Devuelto mini">${t('Devuelto')}</span>`);return f.join('')}
function rRow(s,code){
 const d=CM[code],der=!!FN[code],e=s.vals[code];const v=der?val(s.vals,code):(e&&!e.na?e.v:null);const p=prevVal(s.cid,s.camp,code);const dec=s.dec[code];const can=s.state==='Enviado'&&(!der||isDir(s,code));const open=!!S.ropen[code]||dec==='ret';
 return `<div data-rrow="${code}" class="rrow ${S.rfocus===code?'foc':''} ${der?'der':''} ${dec==='ret'||(s.ret[code]&&s.state==='Devuelto')?'retr':''}"><div><button class="qname" data-a="rexp" data-c="${code}">${esc(nm(d))}</button><div class="qmeta"><span class="cd">${code}</span>${der?tagc(t('der')):fwTags(code).map(tagc).join('')}${ccnt(s.cid,s.camp,code)}</div></div>
 <div class="rv">${e&&e.na?t('na'):esc(fvu(v,code))}</div><div class="rp"><span class="ml">${perL(prevPer(s.camp))}: </span>${esc(fvu(p,code))}</div><div class="qv">${varHTML(s,code)}</div><div class="rfl">${rFlags(s,code)}</div>
 <div>${can?`<span class="dec"><button class="btn xs okb" data-a="dec" data-c="${code}" data-v="ok" aria-pressed="${dec==='ok'}">${t('accept')}</button><button class="btn xs retb" data-a="dec" data-c="${code}" data-v="ret" aria-pressed="${dec==='ret'}">${t('ret')}</button></span>`:''}</div>
 <button class="qe" data-a="rexp" data-c="${code}" aria-expanded="${open}" aria-label="${t('dDef')}">${ic('chev')}</button></div>
 ${open?`<div class="qdet"><div class="dgrid"><dl class="dl"><dt>${t('vOrigin')}</dt><dd>${t('or_'+origOf(e,code))}${origDetail(s,code)}</dd>${rvExtra(s,code)}${der?`<dt>${t('dForm')}</dt><dd>${esc(d.f)}</dd>`:''}${e&&e.u&&e.u!==d.u&&!e.na&&d.t==='num'?`<dt>${t('dOrig')}</dt><dd>${esc(e.raw)} ${ul(e.u)}</dd>`:''}${hasCm(e)?`<dt>${t('participadaCm')}</dt><dd>${esc(e.cm)}</dd>`:''}${e&&e.na?`<dt>${t('naReason')}</dt><dd>${esc(e.nar)}</dd>`:''}${s.prevRet[code]?`<dt>${t('prevRet')}</dt><dd>${esc(s.prevRet[code])}</dd>`:''}${s.ret[code]&&s.state!=='Enviado'?`<dt>${t('sfiraSays')}</dt><dd>${esc(s.ret[code])}</dd>`:''}<dt>${t('dDef')}</dt><dd>${esc(L==='en'?d.defEn:d.def)}</dd></dl>
 <div>${dec==='ret'?`<div class="fld"><label for="rd-${code}">${t('retCm')}</label><textarea class="inp" id="rd-${code}" data-f="rdraft" data-c="${code}">${esc(s.rdraft[code]||'')}</textarea></div>`:''}</div></div></div>`:''}`}
function sfReview(){
 const s=sub(S.sSub,S.sCamp);if(!s){S.view.sfira='queue';return sfQueue()}
 const C=CAMPS[s.camp],p=prog(s);const nRet=Object.keys(s.dec).filter(k=>s.dec[k]==='ret').length;
 let note='';if(s.state==='Borrador')note=t('rvDraft',{p:p.p});else if(s.state==='Devuelto')note=t('rvRet',{d:fdt(s.retAt)})+(s.reopen?' '+t('reopenP',{r:esc(s.reopen)}):'');else if(s.state==='Validado')note=t('rvVal',{d:fdt(s.valAt)});else note=t('rvSent',{d:fdt(s.sentAt)});
 const ths=['gen','env','soc','gov'].filter(th=>C.pts.some(x=>THEME(x)===th));
 const shown=code=>{if(S.rf==='all')return true;if(FN[code]&&!isDir(s,code))return false;const e=s.vals[code];return !!(check(s.cid,s.camp,code,e).warn||coh(s,code)||isDir(s,code)||e&&(e.est||e.na)||s.ret[code]||s.fixed[code]||s.dec[code]==='ret')};
 const body=ths.map(th=>{const r=C.pts.filter(x=>THEME(x)===th&&shown(x));if(!r.length)return '';return `<div class="rhd grp"><span class="row" style="gap:8px">${th==='gen'?'':`<span class="chip th th-${th} mini">${TH_L[th]}</span>`}${t(th)}</span></div>`+r.map(x=>rRow(s,x)).join('')}).join('');
 const html=`<div class="qbar">${chipSt(s.state)}${s.pc&&s.state!=='Validado'?`<span class="chip prov-tag mini">${t('Provisional')} · ${fd(s.pc.date)}</span>`:''}<span class="small mut">${t('dataOf',{a:p.n,b:p.t})} · ${esc(COM[s.cid].u)}</span><span class="sp"></span>
 ${s.state==='Enviado'?`<button class="btn acc" data-a="retdlg" ${nRet?'':'disabled'}>${t('returnSub')}${nRet?' ('+nRet+')':''}</button><button class="btn pri" data-a="valdlg" ${nRet?'disabled':''}>${t('validate')}</button>`:''}
 ${s.state==='Validado'?`<button class="btn acc" data-a="reodlg">${t('reopen')}</button>`:`<button class="btn ${s.state==='Enviado'?'q':''}" data-a="pcdlg" data-c="${s.cid}" data-v="${s.camp}">${t('forcePC')}</button>`}
 ${cBtnM(subN(s.cid,s.camp))}</div>
 <div class="note n-lock">${ic('info')}<span>${note}</span></div>
 <div class="fbar"><span class="tabs">${[['all','fAll'],['alert','fAlert']].map(([k,l])=>`<button class="tab" data-a="rf" data-v="${k}" aria-pressed="${S.rf===k}">${t(l)}</button>`).join('')}</span></div>
 <div class="card qt"><div class="rhd"><span>${t('hDato')}</span><span class="r" style="text-align:right">${t('hVal')}</span><span style="text-align:right">${t('hPrev')} ${perL(prevPer(s.camp))}</span><span style="text-align:right">${t('hVar')}</span><span>${t('hFlags')}</span><span>${t('hDec')}</span><span></span></div>${body||`<div class="empty">${t('rvNoAlerts')}</div>`}</div>`;return sfReviewPane(html,s)}
function sfCat(){
 const tabs=`<div class="fbar cattabs"><span class="tabs" role="group">${[['data','catTabData'],['rules','catTabRules']].map(([k,l])=>`<button class="tab" data-a="cattab" data-v="${k}" aria-pressed="${(S.catTab||'data')===k}">${t(l)}</button>`).join('')}</span></div>`;
 if(S.catTab==='rules')return tabs+sfRules();
 const q=S.catQ.trim().toLowerCase();
 const list=CAT.filter(d=>(S.catTh==='all'||THEME(d.c)===S.catTh)&&(S.catO==='all'||d.o===S.catO)&&(S.catFw==='all'||(S.catFw==='sfdr'?!!d.pia:d.edci))&&(!q||d.c.includes(q)||d.es.toLowerCase().includes(q)||d.en.toLowerCase().includes(q)));
 return tabs+`<div class="fbar"><div class="grow"><input id="catQ" class="inp" data-f="catq" value="${esc(S.catQ)}" placeholder="${t('search')}" aria-label="${t('search')}"></div>
 <select class="sel" data-f="catth" aria-label="${t('theme')}"><option value="all">${t('allThemes')}</option>${['gen','env','soc','gov'].map(x=>`<option value="${x}" ${S.catTh===x?'selected':''}>${t(x)}</option>`).join('')}</select>
 <select class="sel" data-f="cato" aria-label="${t('origin')}"><option value="all">${t('origin')}: ${t('all')}</option><option value="in" ${S.catO==='in'?'selected':''}>${t('in')}</option><option value="der" ${S.catO==='der'?'selected':''}>${t('der')}</option></select>
 <select class="sel" data-f="catfw" aria-label="${t('cFw')}"><option value="all">${t('allFw')}</option><option value="sfdr" ${S.catFw==='sfdr'?'selected':''}>SFDR</option><option value="edci" ${S.catFw==='edci'?'selected':''}>EDCI</option></select>
 <span class="sp"></span><span class="small mut" id="catCount">${t('catCount',{n:list.length,t:CAT.length})}</span></div>
 <div class="tw tall"><table class="tbl"><thead><tr><th class="sc">${t('cCode')}</th><th>${t('cName')}</th><th>${t('cUnit')}</th><th>${t('cType')}</th><th>${t('cNat')}</th><th>${t('cAgg')}</th><th>${t('cOrig')}</th><th>${t('cFw')}</th><th>${t('cForm')}</th></tr></thead><tbody>
 ${list.map(d=>`<tr class="click" data-a="catp" data-c="${d.c}"><td class="sc"><button class="lk rowbtn cd" style="font-size:12.5px" data-a="catp" data-c="${d.c}" aria-label="${d.c} · ${esc(nm(d))}">${d.c}</button></td><td>${esc(nm(d))}</td><td>${esc(ul(d.u))}</td><td>${t(d.t)}</td><td>${t(d.nat)}</td><td>${L==='en'?(d.agg==='Suma'?'Sum':'Not aggregable'):esc(d.agg)}</td><td>${d.o==='der'?tagc(t('der')):t('in')}</td><td>${fwTags(d.c).map(tagc).join(' ')}</td><td class="mut small wrap" style="min-width:220px;max-width:300px">${esc(d.f||'')}</td></tr>`).join('')}
 </tbody></table></div>`}
function sfLog(){
 const q=S.logQ.trim().toLowerCase();const acts=[...new Set(LOG.map(e=>e.act))];
 const list=LOG.slice().sort((a,b)=>b.ts-a.ts).filter(e=>(S.logF==='all'||e.role===S.logF)&&(S.logA==='all'||e.act===S.logA)&&(!q||(e.who+' '+(e.cid?cn(e.cid):'')+' '+ldet(e)+' '+t(e.act)).toLowerCase().includes(q)));
 return `<div class="fbar"><div class="grow"><input id="logQ" class="inp" data-f="logq" value="${esc(S.logQ)}" placeholder="${t('searchLog')}" aria-label="${t('searchLog')}"></div>
 <select class="sel" data-f="logf" aria-label="${t('logRole')}"><option value="all">${t('allRoles')}</option>${['part','gest','sfira'].map(r=>`<option value="${r}" ${S.logF===r?'selected':''}>${t(ROLE_L[r])}</option>`).join('')}</select>
 <select class="sel" data-f="loga" aria-label="${t('logAct')}"><option value="all">${t('allActs')}</option>${acts.map(a=>`<option value="${a}" ${S.logA===a?'selected':''}>${t(a)}</option>`).join('')}</select>
 <span class="sp"></span><span class="small mut">${t('entries',{n:list.length})}</span></div>
 <div class="tw tall"><table class="tbl"><thead><tr><th class="sc">${t('logDate')}</th><th>${t('logUser')}</th><th>${t('logRole')}</th><th>${t('logCo')}</th><th>${t('colCamp')}</th><th>${t('logAct')}</th><th>${t('logDet')}</th></tr></thead><tbody>
 ${list.map(e=>`<tr class="${e.seed?'':'new'}"><td class="sc">${fdt(e.ts)}</td><td>${esc(e.who)}</td><td>${tagc(t(ROLE_L[e.role]))}</td><td>${e.cid?esc(cn(e.cid)):'—'}</td><td>${e.camp?t(CAMPS[e.camp].n):'—'}</td><td><b>${t(e.act)}</b></td><td class="mut" title="${esc(ldet(e))}" style="max-width:340px;overflow:hidden;text-overflow:ellipsis">${esc(ldet(e))||'—'}</td></tr>`).join('')}
 </tbody></table></div>`}

/* ---------- side panel ---------- */
function panelHTML(){
 const P=S.panel;if(!P)return '';let title='',body='';
 if(P.type==='cell'){const camp=S.gCamp,s=sub(P.cid,camp),code=P.code,d=CM[code],g=gval(P.cid,camp,code);title=nm(d);
  const e=g&&g.e;
  body=`<div class="cd">${code} · ${esc(cn(P.cid))}</div><div style="margin:12px 0 4px" class="big">${g&&g.v!=null?esc(fv(g.v,code))+(d.t==='num'&&d.u!=='%'&&d.u!=='número'&&!(code==='fin-revenue'&&g.v>=1e6)?`&#8201;<small>${ul(d.u)}</small>`:''):'—'}</div>
  <div class="row">${g?(g.st==='prov'?`<span class="chip prov-tag">${t('Provisional')}</span>`:`<span class="chip val-tag">${t('Validado')}</span>`):`<span class="chip">${t('noData')}</span>`}${chipSt(s.state)}</div>
  <h3>${t('pState')}</h3><dl class="dl">${s.pc&&s.state!=='Validado'?`<dt>${t('pcDate')}</dt><dd>${fdt(s.pc.date)} · ${esc(s.pc.by)}</dd>`:''}${s.valAt?`<dt>${t('vDate')}</dt><dd>${fdt(s.valAt)}</dd>`:''}<dt>${t('colProg')}</dt><dd>${prog(s).p} %</dd>
  ${e&&e.u&&e.u!==d.u&&d.t==='num'&&!e.na?`<dt>${t('dOrig')}</dt><dd>${esc(e.raw)} ${ul(e.u)}</dd>`:''}<dt>${t('vOrigin')}</dt><dd>${g&&g.v!=null?t('or_'+origOf(e,code)):'—'}</dd><dt>${t('pEst')}</dt><dd>${e&&e.est?t('yes'):t('no')}</dd>${hasCm(e)?`<dt>${t('pCm')}</dt><dd>${esc(e.cm)}</dd>`:''}${e&&e.na?`<dt>${t('pNa')}</dt><dd>${esc(e.nar)}</dd>`:''}${FN[code]?`<dt>${t('dForm')}</dt><dd>${esc(d.f)}</dd>`:''}</dl>
  ${d.t==='num'?`<h3>${t('pHist')}</h3>${evoBars(camp,P.cid,code,150)}`:''}
  <table class="tbl" style="margin-top:10px"><tbody>${CAMPS[camp].hist.map(p=>`<tr><td>${perL(p)}</td><td class="r">${esc(fvu(val(H[P.cid][p],code),code))}</td><td class="r"><span class="vm">✓</span></td></tr>`).join('')}<tr><td>${perL(CAMPS[camp].per)}</td><td class="r"><b>${g&&g.v!=null?esc(fvu(g.v,code)):'—'}</b></td><td class="r">${g?(g.st==='prov'?miniProv():'<span class="vm">✓</span>'):''}</td></tr></tbody></table>`}
 if(P.type==='cmt'){const r=cmtPanel();title=r.title;body=r.body}
 if(P.type==='ini'){const r=iniPanel();if(!r){S.panel=null;return ''}title=r.title;body=r.body}
 if(P.type==='cat'){const d=CM[P.code];title=nm(d);
  body=`<div class="cd">${d.c}</div><p>${esc(L==='en'?d.defEn:d.def)}</p><dl class="dl"><dt>${t('cUnit')}</dt><dd>${esc(ul(d.u))}</dd><dt>${t('cType')}</dt><dd>${t(d.t)}</dd><dt>${t('cNat')}</dt><dd>${t(d.nat)}</dd><dt>${t('cAgg')}</dt><dd>${L==='en'?(d.agg==='Suma'?'Sum':'Not aggregable'):esc(d.agg)}</dd><dt>${t('cOrig')}</dt><dd>${d.o==='der'?t('der'):t('in')}</dd>${d.f?`<dt>${t('cForm')}</dt><dd>${esc(d.f)}</dd>`:''}${d.o==='der'?`<dt>${t('cDir')}</dt><dd>${d.dir?t('yes'):t('no')}</dd>`:''}<dt>${t('cVal')}</dt><dd>${esc(d.val||'—')}</dd><dt>${t('cFw')}</dt><dd>${fwTags(d.c).map(tagc).join(' ')}</dd><dt>ES</dt><dd>${esc(d.es)}</dd><dt>EN</dt><dd>${esc(d.en)}</dd></dl>`}
 return `<div class="pov" data-a="pclose"></div><aside class="panel" role="dialog" aria-modal="true" aria-labelledby="pT"><div class="ph"><h2 id="pT">${esc(title)}</h2><button class="ib" data-a="pclose" aria-label="${t('close')}">${ic('x')}</button></div><div class="pb">${body}</div></aside>`}
function renderPanel(){document.getElementById('panel').innerHTML=panelHTML();manageFocus()}
/* M7: dialogs, side panels and menus take focus on open, keep it inside, close with Escape and give it back to their trigger */
let FOC={key:null,opener:null},LASTTRIG=null;
const FOCUSABLE='textarea:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),button:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])';
const visibleEls=el=>[...el.querySelectorAll(FOCUSABLE)].filter(x=>x.getClientRects().length>0);
/* N3: the mobile comment sheet and the mobile navigation drawer behave like the other overlays */
function overlayEl(){return document.querySelector('#modal .dlg')||document.querySelector('#panel .panel')||document.querySelector('.csheet .cpane')||(document.body.classList.contains('drawer')&&getComputedStyle(document.querySelector('.menub')).display!=='none'?document.getElementById('side'):null)||document.querySelector('.pop.dlmenu')||document.querySelector('.pop[role=dialog]')}
function overlayKey(el){if(!el)return null;if(el.id==='side')return 'd:drawer';if(el.matches('.cpane'))return 'c:sheet';if(el.matches('.dlg'))return 'm:'+(S.modal||[]).join('|');if(el.matches('.panel'))return 'p:'+JSON.stringify(S.panel&&[S.panel.type,S.panel.cid,S.panel.id,S.panel.code]);return 'o:'+el.className+':'+(el.getAttribute('aria-label')||'')}
function focusFirst(el){const all=visibleEls(el);if(!all.length){el.setAttribute('tabindex','-1');el.focus({preventScroll:true});return}
 const body=el.querySelector('.dlg-b,.pb');const field=body&&visibleEls(body).find(x=>x.matches('textarea,input:not([type=checkbox]),select'));
 const pri=el.querySelector('.dlg-f .btn.pri:not(:disabled)');const mi=el.querySelector('[role=menuitem]');
 (field||pri||mi||all.find(x=>!x.matches('[data-a=closem],[data-a=pclose],[data-a=dlmclose],[data-a=dbclose]'))||all[0]).focus({preventScroll:true})}
function manageFocus(){const el=overlayEl();const key=overlayKey(el);
 const later=()=>setTimeout(()=>{const x=overlayEl();if(x&&!x.contains(document.activeElement))focusFirst(x)},30);
 if(key&&key!==FOC.key){if(!FOC.key)FOC.opener=LASTTRIG;FOC.key=key;later()}
 else if(key&&el&&!el.contains(document.activeElement))later();
 else if(!key&&FOC.key){FOC.key=null;const o=FOC.opener;FOC.opener=null;setTimeout(()=>{let t2=o&&o.el&&o.el.isConnected?o.el:null;
  if(!t2&&o&&o.sel)try{t2=document.querySelector(o.sel)}catch(x){}if(t2&&t2.focus)t2.focus({preventScroll:true})},30)}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-a],button,a');if(!b||b.closest('#modal .dlg,#panel .panel,.pop'))return;
 const ds=b.dataset||{};const sel=ds.a?`[data-a="${ds.a}"]`+(ds.c?`[data-c="${ds.c}"]`:'')+(ds.v?`[data-v="${ds.v}"]`:''):(b.id?'#'+b.id:null);LASTTRIG={el:b,sel}},true);
document.addEventListener('keydown',ev=>{if(ev.key!=='Tab')return;const el=overlayEl();if(!el)return;const all=visibleEls(el);if(!all.length){ev.preventDefault();return}
 const i=all.indexOf(document.activeElement);
 if(!el.contains(document.activeElement)){ev.preventDefault();(ev.shiftKey?all[all.length-1]:all[0]).focus();return}
 if(ev.shiftKey&&i<=0){ev.preventDefault();all[all.length-1].focus()}else if(!ev.shiftKey&&i===all.length-1){ev.preventDefault();all[0].focus()}});

/* ---------- modals ---------- */
function dlg(title,body,foot){return `<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="dlgT"><div class="dlg-h"><h2 id="dlgT">${title}</h2><button class="ib" data-a="closem" aria-label="${t('close')}">${ic('x')}</button></div><div class="dlg-b">${body}</div><div class="dlg-f">${foot}</div></div>`}
function pcDlg(cid,camp){const s=sub(cid,camp);const P=pcSnap(cid,camp),n=P.n;
 return dlg(t('pcT'),`<p><b>${esc(cn(cid))}</b> · ${t(CAMPS[camp].n)}</p><ul class="sumlist"><li>${miniProv()}<span>${t('pcP1',{n,c:esc(cn(cid))})}</span></li><li>${ic('info')}<span>${t('pcP2')}</span></li><li>${ic('info')}<span>${t('pcP3')}</span></li><li>${ic('info')}<span>${t('pcP4')}</span></li></ul>${P.x?`<p class="small pcex"><b>${t('pcEx',{x:P.x})}</b></p>`:''}${n===0?`<p class="small" style="color:var(--key);font-weight:700">${t('pcEmpty')}</p>`:''}${s.pc?`<p class="small mut">${t('pcPrev',{d:fdt(s.pc.date)})}</p>`:''}`,
 `<button class="btn q" data-a="closem">${t('cancel')}</button><button class="btn pri" data-a="dopc" data-c="${cid}" data-v="${camp}">${t('pcDo')}</button>`)}
function submitSummary(s){const ins=inputs(s.camp);const miss=[],errs=[],nocm=[],warns=[],est=[],na=[],pend=[],cohs=[];
 ins.forEach(c=>{const e=s.vals[c];if(e&&e.pend)pend.push(c);else if(!isDone(e)){if(!(e&&!e.na&&Number.isNaN(e.v)))miss.push(c)}const k=check(s.cid,s.camp,c,e);if(k.err)errs.push(c);if(k.warn)(hasCm(e)?warns:nocm).push([c,k]);if(e&&e.est)est.push(c);if(e&&e.na)na.push(c);if(coh(s,c)&&!hasCm(e))cohs.push(c)});
 dirCodes(s).forEach(c=>{const e=s.vals[c];const k=check(s.cid,s.camp,c,e);if(k.err)errs.push(c);if(k.warn)(hasCm(e)?warns:nocm).push([c,k]);if(coh(s,c)&&!hasCm(e))cohs.push(c)});
 const dnull=nullDerived(s);
 return{miss,errs,nocm,warns,est,na,pend,cohs,dnull,blocked:miss.length+errs.length+nocm.length+pend.length>0||(dnull.length>0&&!S.subAck)}}
function submitDlg(){const s=sub(S.pc,S.camp),p=prog(s),r=submitSummary(s);
 const name=c=>`<span><b>${esc(nm(CM[c]))}</b> <span class="mut small">${c}</span></span>`;const li=(arr,f)=>arr.map(x=>`<li>${f(x)}</li>`).join('');
 const wl=k=>k.warn==='unit'?`<span class="chip unit-tag mini">${t('fUnit')}</span>`:k.warn==='zero'?`<span class="chip warn-tag mini">${t('fZero')}</span>`:`<span class="chip warn-tag mini">${t('fVar')} ${pctVar(k.ratio)}</span>`;
 let b=`<p>${t('sumIntro')}</p><div class="pg" style="margin:8px 0 12px"><span class="numeral">${p.p}&#8201;<small>%</small></span>${bar(p.p)}<span class="small mut">${t('dataOf',{a:p.n,b:p.t})}</span></div>`;
 if(r.miss.length)b+=`<h3>${t('blockMissing')}</h3><ul class="sumlist">${li(r.miss,c=>stIcon('empty')+name(c))}</ul>`;
 if(r.pend.length)b+=`<h3>${t('blockPf')}</h3><ul class="sumlist">${li(r.pend,c=>stIcon('pfp')+name(c)+`<span class="mut small">${esc(fvu(s.vals[c].v,c))}</span>`)}</ul><p><button class="btn pri sm" data-a="pfall">${t('pfAll')} (${r.pend.length})</button></p>`;
 if(r.errs.length)b+=`<h3>${t('blockErr')}</h3><ul class="sumlist">${li(r.errs,c=>stIcon('err')+name(c))}</ul>`;
 if(r.nocm.length)b+=`<h3>${t('blockCm')}</h3><ul class="sumlist">${li(r.nocm,([c,k])=>wl(k)+name(c))}</ul>`;
 if(r.warns.length)b+=`<h3>${t('sumWarns')}</h3><ul class="sumlist">${li(r.warns,([c,k])=>wl(k)+name(c))}</ul>`;
 if(r.dnull.length)b+=`<h3>${t('dNullT')}</h3><ul class="sumlist">${li(r.dnull,x=>`<span class="chip warn-tag mini">${t('fNa')}</span><span>${t('dNull',{d:'<b>'+esc(nm(CM[x.c]))+'</b>',s:x.m.map(m=>esc(nm(CM[m.c]))).join(', ')})}</span>`)}</ul><label class="chk dnack"><input type="checkbox" data-f="suback" ${S.subAck?'checked':''}>${t('dNullAck')}</label>`;
 if(r.cohs.length)b+=`<h3>${t('sumCoh')}</h3><ul class="sumlist">${li(r.cohs,c=>`<span class="chip warn-tag mini">${t('fCoh')}</span>`+name(c))}</ul>`;
 if(r.est.length)b+=`<h3>${t('sumEst')}</h3><ul class="sumlist">${li(r.est,c=>`<span class="chip warn-tag mini">${t('fEst')}</span>`+name(c))}</ul>`;
 if(r.na.length)b+=`<h3>${t('sumNa')}</h3><ul class="sumlist">${li(r.na,c=>`<span class="chip warn-tag mini">${t('fNa')}</span>`+name(c))}</ul>`;
 b+=`<p style="font-weight:800;color:${r.blocked?'var(--key)':'var(--ok)'}">${r.blocked?t('blockedMsg'):t('readyMsg')}</p>`;
 return dlg(t('sumT'),b,`<button class="btn q" data-a="closem">${t('cancel')}</button><button class="btn pri" data-a="dosubmit" ${r.blocked?'disabled':''}>${t('confirmSubmit')}</button>`)}
function valDlg(){const s=sub(S.sSub,S.sCamp);const ins=inputs(s.camp);const und=ins.filter(c=>!s.dec[c]).length;
 return dlg(t('valT'),`<p>${t('valP',{n:ins.length})}</p>${und?`<p class="small mut">${t('valAuto',{n:und})}</p>`:''}${s.pc?`<div class="row">${miniProv()} → <span class="chip val-tag mini">${t('Validado')}</span></div>`:''}`,`<button class="btn q" data-a="closem">${t('cancel')}</button><button class="btn pri" data-a="doval">${t('validate')}</button>`)}
function retDlg(){const s=sub(S.sSub,S.sCamp);const codes=Object.keys(s.dec).filter(k=>s.dec[k]==='ret');const missing=codes.filter(c=>!(s.rdraft[c]||'').trim());
 return dlg(t('retT2'),`<p>${t('retP2',{n:codes.length})}</p><ul class="sumlist">${codes.map(c=>`<li>${stIcon('ret')}<span><b>${esc(nm(CM[c]))}</b><br><span class="small ${s.rdraft[c]?'':'mut'}">${esc(s.rdraft[c]||'—')}</span></span></li>`).join('')}</ul>${missing.length?`<p class="small" style="color:var(--key);font-weight:800">${t('retNeed')}</p>`:''}`,
 `<button class="btn q" data-a="closem">${t('cancel')}</button><button class="btn acc" data-a="doret" ${missing.length?'disabled':''}>${t('returnSub')}</button>`)}
function reoDlg(){return dlg(t('reopenT2'),`<p>${t('reopenP2')}</p><div class="fld"><label for="reoR">${t('reopenR')}</label><textarea id="reoR" class="inp" data-f="reor"></textarea></div>`,`<button class="btn q" data-a="closem">${t('cancel')}</button><button class="btn acc" id="reoBtn" data-a="doreo" disabled>${t('reopenDo')}</button>`)}
const TOUR=[['part','q','t1'],['gest','campd','t2'],['gest','campd','t3'],['part','q','t4'],['sfira','review','t5'],['part','q','t6'],['sfira','review','t7'],['gest','data','t8']];
function tourDlg(){return dlg(t('tourT'),`<p>${t('tourP')}</p><ol class="steps">${TOUR.map(([r,v,k],i)=>`<li><span><span class="w">${t(ROLE_L[r])}</span>${t(k)}</span><button class="btn xs" data-a="tourgo" data-v="${i}">${t('go')}</button></li>`).join('')}</ol>`,`<button class="btn pri" data-a="closem">${t('close')}</button>`)}
function scopeDlg(){return dlg(t('scopeT'),`<p><b>${t('service')}</b> ${t('instance')}</p><p>${t('access')}</p><p class="note n-lock">${ic('lock')}<span>${t('protoPerm')}</span></p><h3>${t('outT')}</h3><p>${t('outP')}</p><p><b>${t('plannedL')}</b></p>`,`<button class="btn pri" data-a="closem">${t('close')}</button>`)}

/* ---------- render ---------- */
function render(){
 document.documentElement.lang=L;renderStrip();renderSide();renderTop();
 const r=S.role,v=S.view[r];let h='';
 if(r==='part')h=v==='q'?partQ():v==='list'?partList():v==='hist'?partHist():v==='dash'?gestDash():v==='plan'?partPlan(S.pc,false):partHome();
 else if(r==='gest')h=v==='port'?gestPort():v==='camp'?gestCamp():v==='campd'?gestCampD():v==='data'?gestData():v==='dash'?gestDash():v==='plans'?aggPlans():v==='plan'?partPlan(S.planCo,true):v==='exp'?gestExp():gestHome();
 else h=v==='campd'?gestCampD():v==='plans'?aggPlans():v==='plan'?partPlan(S.planCo,true):v==='review'?sfReview():v==='queue'?sfQueue():v==='cat'?sfCat():v==='log'?sfLog():sfHome();
 document.getElementById('content').innerHTML=h;
 renderPanel();renderModal();
 requestAnimationFrame(()=>document.documentElement.style.setProperty('--striph',document.getElementById('strip').offsetHeight+'px'))}
function renderModal(){const m=document.getElementById('modal');if(!S.modal){m.innerHTML='';document.body.style.overflow=S.panel?'hidden':'';manageFocus();return}
 const [k,a,b]=S.modal;const html=k==='pc'?pcDlg(a,b):k==='submit'?submitDlg():k==='val'?valDlg():k==='ret'?retDlg():k==='reo'?reoDlg():k==='tour'?tourDlg():k==='scope'?scopeDlg():k==='rem'?remDlg(a,b):k==='remall'?remAllDlg(a):k==='pcall'?pcAllDlg(a):k==='inidel'?delDlg():'';
 m.innerHTML=`<div class="ov" data-a="ovclick">${html}</div>`;document.body.style.overflow='hidden';
 manageFocus()}
let tt;function toast(msg){const el=document.getElementById('toast');el.innerHTML=`<div class="toast" role="status">${msg}</div>`;clearTimeout(tt);tt=setTimeout(()=>el.innerHTML='',2600)}
const go=(role,view)=>{S.role=role;if(view)S.view[role]=view;S.modal=null;S.panel=null;S.drawer=false;S.csheet=false;S.bell=false;render();window.scrollTo(0,0)};

/* ---------- actions ---------- */
function ensure(s,code){if(!s.vals[code])s.vals[code]={raw:'',u:CM[code].u,v:null};return s.vals[code]}
const A={
 role:d=>go(d.v),
 nav:d=>go(S.role,d.v),
 drawer:()=>{S.drawer=!S.drawer;renderSide()},
 collapse:()=>{S.collapsed=!S.collapsed;renderSide()},
 scope:()=>{S.modal=['scope'];S.drawer=false;renderSide();renderModal()},
 lang:d=>{/* N1: a field still being edited is committed in the language it was typed in, before switching */const ae=document.activeElement;if(ae&&ae.matches&&ae.matches('input,textarea,select')&&!ae.closest('.top'))ae.blur();const keep=[...document.querySelectorAll('#modal textarea,#modal input,#panel textarea,#panel input')].filter(x=>x.id&&x.type!=='checkbox').map(x=>[x.id,x.value]);L=d.v;render();keep.forEach(([id,v])=>{const x=document.getElementById(id);if(x&&x.value!==v){x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}))}})},
 tour:()=>{S.modal=['tour'];renderModal()},
 tourgo:d=>{const [r,v]=TOUR[+d.v];if(r==='part'){S.pc='c1';S.camp='A26';S.qf='all';S.sec='all'}if(r==='sfira'){S.sSub='c1';S.sCamp='A26';S.rf='all'}if(r==='gest'){S.cCamp='A26';S.gCamp='A26';S.gDFund='F1';S.gFund='all';S.gCo='c1'}go(r,v)},
 reset:()=>{const l=L;seedAll();L=l;render();window.scrollTo(0,0);toast(t('resetDone'))},
 openq:d=>{S.ccode='_gen';S.cfocus=null;S.cmode='this';S.camp=d.v;S.qf=d.f2==='alert'||d.f2==='fix'?'alert':d.f2==='pend'?'pend':'all';S.open={};if(d.f2)S.qv='one';S.qcur=null;S.cfollow=true;if(d.f2==='fix'||d.f2==='alert'){const s=sub(S.pc,S.camp);Object.keys(s.ret).forEach(c=>S.open[c]=true)}go('part','q')},
 sec:d=>{S.sec=d.v;if(S.qv==='one'){const s=sub(S.pc,S.camp);const f=qSeq(s).find(x=>THEME(x)===d.v);if(f)qGoTo(f)}else{S.cfocus=null;S.ccode='_gen'}render()},
 qf:d=>{S.qf=d.v;render()},
 qexp:d=>{S.open[d.c]=!S.open[d.c];S.cfocus=d.c;S.ccode=d.c;S.cmode='this';render()},
 yn:d=>{const s=sub(S.pc,S.camp);const e=ensure(s,d.c);const nv=d.v==='1';const old=e.v;e.v=nv;e.raw=String(nv);if(e.pf){e.pend=false;e.orig=nv===e.pf.v?'qconf':'qcorr'}commitSave(s);if(old!==nv)log('aChange',s.cid,s.camp,`${d.c}: ${old==null?'—':fv(old,d.c)} → ${fv(nv,d.c)}`);render()},
 save:()=>{const s=sub(S.pc,S.camp);commitSave(s);log('aSave',s.cid,s.camp,prog(s).p+' %');refreshQ();toast(t('toastSaved'))},
 fill:()=>{const s=sub(S.pc,S.camp);const y=S.camp==='A26'?Y26[s.cid]:null;
  inputs(S.camp).forEach(c=>{if(s.vals[c]&&s.vals[c].pend)return;/* fase 7 (T5): sample values never confirm a pending prefill */if(isDone(s.vals[c]))return;let v=y?y[c]:(c==='org-employees-fte'||c==='org-employees-fte-average'?Y26[s.cid][c]:c==='soc-injuries'?Math.round(Y26[s.cid][c]/4):rnd(Y26[s.cid][c]/4,0));
   if(v==null){s.vals[c]={na:true,nar:L==='en'?'Not measured yet.':'No se mide todavía.',raw:''};return}
   s.vals[c]=Object.assign(ent(c,v),{cm:s.vals[c]&&s.vals[c].cm||''})});
  commitSave(s);log('aChange',s.cid,s.camp,L==='en'?'sample values':'valores de ejemplo');render();toast(t('toastFill'))},
 submitdlg:()=>{S.subAck=false;S.modal=['submit'];renderModal()},
 dosubmit:()=>{const s=sub(S.pc,S.camp);const wasRet=s.state==='Devuelto';
  if(wasRet)Object.keys(s.ret).forEach(c=>{s.fixed[c]=true;s.prevRet[c]=s.ret[c]});
  s.ret={};s.dec={};s.rdraft={};s.state='Enviado';commitSave(s);s.sentAt=s.savedAt;S.open={};
  log(wasRet?'aResubmit':'aSubmit',s.cid,s.camp,prog(s).p+' %');S.modal=null;render();window.scrollTo(0,0);toast(t('toastSent'))},
 closem:()=>{S.modal=null;renderModal()},
 ovclick:(d,el,ev)=>{if(ev.target===el){S.modal=null;renderModal()}},
 pclose:()=>{S.panel=null;renderPanel();document.body.style.overflow=''},
 gfund:d=>{S.gFund=d.v;render()},
 gdfund:d=>{S.gDFund=d.v;render()},
 sort:d=>{S.sort=S.sort.k===d.v?{k:d.v,d:-S.sort.d}:{k:d.v,d:1};render()},
 gotodata:d=>{const c=COM[d.c];S.gDFund=S.gFund!=='all'&&c.f.includes(S.gFund)?S.gFund:c.f[0];S.gCo=d.c;go('gest','data')},
 cell:d=>{S.panel={type:'cell',cid:d.c,code:d.v};renderPanel();document.body.style.overflow='hidden'},
 catp:d=>{S.panel={type:'cat',code:d.c};renderPanel();document.body.style.overflow='hidden'},
 pcdlg:d=>{S.modal=['pc',d.c,d.v];renderModal()},
 dopc:d=>{doPC(d.c,d.v);S.modal=null;render();toast(t('pcDone'))},
 download:d=>{const a=expAoa();const C=CAMPS[S.gCamp];const base=`exportacion_${slug(FUNDS[S.gDFund])}_${slug(t(C.n))}_${isoDay()}`;if(d.f2==='csv')return dlSave(base+'.csv',async()=>toCSV(a));return dlSave(base+'.xlsx',async()=>await toXLSX([[t(C.n),a],['Info',[[t('iTitle'),t('expT')],[t('iFilters'),FUNDS[S.gDFund]+' · '+t(C.n)+' · '+(S.expProv?t('inclProv'):'—')],[t('iDate'),fdt(new Date())],[t('iSource'),`${t('proto')} · ${t('fict')}`]]]]))},
 sq:d=>{S.sQ=d.v;render()},
 rf:d=>{S.rf=d.v;render()},
 opensub:d=>{S.ccode='_gen';S.rfocus=null;S.cmode='this';S.sSub=d.c;if(d.v)S.sCamp=d.v;S.rf='all';S.ropen={};go('sfira','review')},
 rexp:d=>{S.ropen[d.c]=!S.ropen[d.c];S.rfocus=d.c;S.ccode=d.c;S.cmode='this';render()},
 dec:d=>{const s=sub(S.sSub,S.sCamp);s.dec[d.c]=s.dec[d.c]===d.v?undefined:d.v;if(!s.dec[d.c])delete s.dec[d.c];render();if(d.v==='ret'){const el=document.getElementById('rd-'+d.c);if(el)el.focus({preventScroll:true})}},
 valdlg:()=>{S.modal=['val'];renderModal()},
 retdlg:()=>{S.modal=['ret'];renderModal()},
 reodlg:()=>{S.modal=['reo'];renderModal()},
 doval:()=>{const s=sub(S.sSub,S.sCamp);s.state='Validado';s.valAt=new Date();s.dec={};s.fixed={};log('aVal',s.cid,s.camp,'');S.modal=null;render();toast(t('toastVal'))},
 doret:()=>{const s=sub(S.sSub,S.sCamp);const codes=Object.keys(s.dec).filter(k=>s.dec[k]==='ret');s.ret={};
  codes.forEach(c=>{s.ret[c]=s.rdraft[c].trim();log('aRetDp',s.cid,s.camp,c+': '+s.ret[c]);addMsg(s.cid,s.camp,c,ME.sfira,s.ret[c],{ret:true});log('aCmt',s.cid,s.camp,c+': '+s.ret[c].slice(0,80))});s.state='Devuelto';s.retAt=new Date();s.reopen=null;s.dec={};s.rdraft={};S.ropen={};
  log('aRet',s.cid,s.camp,String(codes.length));S.modal=null;render();toast(t('toastRet'))},
 doreo:()=>{const s=sub(S.sSub,S.sCamp);const r=(document.getElementById('reoR').value||'').trim();if(!r)return;
  const snap=pcSnap(s.cid,s.camp).snap;s.pc={date:new Date(),by:USERS.sfira.n,vals:snap};
  s.state='Devuelto';s.ret={};s.reopen=r;s.retAt=new Date();s.valAt=null;log('aReopen',s.cid,s.camp,r);S.modal=null;render();toast(t('toastReo'))},
};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');
 {const db=S.db&&DB();if(db&&(db.pop||db.dlm)&&!ev.target.closest('.pop')&&!(b&&['dbpop','dbclose','dlm','dlmclose'].includes(b.dataset.a))){db.pop=null;db.dlm=null;render();if(!b||['dbclose','dlmclose'].includes(b.dataset.a))return}}
 if(!b||b.disabled)return;
 if(b.tagName==='TR'&&ev.target.closest('button,select,input,textarea')&&ev.target.closest('[data-a]')!==b)return;
 const f=A[b.dataset.a];if(f){if(b.dataset.a!=='ovclick'||ev.target===b)f(b.dataset,b,ev)}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){const db=S.db&&DB();if(S.modal){S.modal=null;renderModal()}else if(db&&(db.dlm||db.pop)){db.dlm=null;db.pop=null;render()}else if(S.bell){S.bell=false;renderTop();manageFocus()}else if(S.csheet){S.csheet=false;render()}else if(S.modal){S.modal=null;renderModal()}else if(S.panel){A.pclose()}else if(S.drawer){S.drawer=false;renderSide()}}});
function rerenderKeep(id){const el=document.getElementById(id);const pos=el?el.selectionStart:0;render();const n=document.getElementById(id);if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}}}
/* M6: every committed change (leaving a field, picking an option) is saved; partial closes read only the saved copy */
function commitSave(s){s.saved=cloneVals(s.vals,s.cid,s.camp);s.savedAt=new Date();S.dirty=false}
const QF=new Set(['num','unitsel','multi','opt','text','cm','nar','est','na']);
/* N1/N4: the field shows what was typed; in the other language, the same stored number written in that language at full precision.
   A value in error keeps its text as typed (its message changes language, the text is not reinterpreted). */
function rawShow(e,code){if(e.raw==null)return '';if((e.rawL||'es')===L||typeof e.v!=='number'||!Number.isFinite(e.v))return e.raw;
 const n=parseNum(e.raw,e.rawL||'es');if(typeof n!=='number'||!Number.isFinite(n))return e.raw;return toRaw(n,L)}
function onField(ev,isChange){const el=ev.target;const f=el.dataset&&el.dataset.f;if(!f)return;const c=el.dataset.c;
 if(isChange&&QF.has(f)&&S.role==='part'&&S.view.part==='q'){setTimeout(()=>{const s=sub(S.pc,S.camp);if(s&&(s.state==='Borrador'||s.state==='Devuelto')&&S.dirty){commitSave(s);const qi=document.getElementById('qinfo');if(qi)qi.textContent=t('saved',{d:fdt(s.savedAt)})}},0)}
 if(f==='num'){const s=sub(S.pc,S.camp);const e=ensure(s,c);const rawPrev=e.raw;e.raw=el.value;e.rawL=L;const n=parseNum(el.value,L);const dim=dimOf(c);
  e.v=n==null?null:Number.isNaN(n)?NaN:(dim?rnd(n*DIMS[dim][e.u||CM[c].u],6):CM[c].u==='%'?n/100:n);const wasPend=!!e.pend;if(e.raw!==rawPrev)pfTouch(s,c,e);S.dirty=true;if(wasPend){const el2=document.getElementById('st-'+c);if(el2)el2.innerHTML=stIcon(rowState(s,c))}refreshQ();
  if(isChange&&e.logged!==e.raw){if(FN[c])log('aDirect',s.cid,s.camp,`${c}: ${e.raw||'—'} ${ul(e.u)}`);else if(e.pf)log(e.orig==='qcorr'?'aPfCorr':'aPfConf',s.cid,s.camp,`${c}: ${e.raw||'—'} ${ul(e.u)}`);else log('aChange',s.cid,s.camp,`${c}: ${e.raw||'—'} ${ul(e.u)}`);e.logged=e.raw}}
 else if(f==='unitsel'&&isChange){const s=sub(S.pc,S.camp);const e=ensure(s,c);e.u=el.value;const n=parseNum(e.raw,e.rawL||'es');const dim=dimOf(c);e.v=n==null?null:Number.isNaN(n)?NaN:rnd(n*DIMS[dim][e.u],6);pfTouch(s,c,e);S.dirty=true;refreshQ()}
 else if(f==='multi'&&isChange){const s=sub(S.pc,S.camp);const e=ensure(s,c);const old=fv(e.v,c);let a=Array.isArray(e.v)?e.v.slice():[];if(el.checked){a=el.value==='ninguna'?['ninguna']:a.filter(x=>x!=='ninguna').concat(el.value)}else a=a.filter(x=>x!==el.value);const ord=OPTS[c].map(o=>o[0]);a.sort((x,y)=>ord.indexOf(x)-ord.indexOf(y));e.v=a.length?a:null;e.raw=a.join(',');S.dirty=true;log('aChange',s.cid,s.camp,`${c}: ${old} → ${fv(e.v,c)}`);render()}
 else if(f==='opt'&&isChange){const s=sub(S.pc,S.camp);const e=ensure(s,c);const old=e.v;e.v=el.value||null;e.raw=el.value;S.dirty=true;log('aChange',s.cid,s.camp,`${c}: ${old??'—'} → ${el.value||'—'}`);refreshQ()}
 else if(f==='text'){const s=sub(S.pc,S.camp);const e=ensure(s,c);e.v=el.value.trim()?el.value:null;e.raw=el.value;S.dirty=true;refreshQ();if(isChange)log('aChange',s.cid,s.camp,c)}
 else if(f==='cm'){const s=sub(S.pc,S.camp);const e=ensure(s,c);e.cm=el.value;S.dirty=true;refreshQ()}
 else if(f==='nar'){const s=sub(S.pc,S.camp);const e=ensure(s,c);e.nar=el.value;S.dirty=true;refreshQ()}
 else if(f==='est'&&isChange){const s=sub(S.pc,S.camp);const e=ensure(s,c);e.est=el.checked;S.dirty=true;render()}
 else if(f==='na'&&isChange){const s=sub(S.pc,S.camp);const e=ensure(s,c);e.na=el.checked;if(e.na)e.est=false;S.dirty=true;render();if(e.na){const x=document.getElementById('nar-'+c);if(x)x.focus({preventScroll:true})}}
 else if(f==='pcsel'&&isChange){S.pc=el.value;S.open={};S.qcur=null;render()}
 else if(f==='unit-r'&&isChange){el.value='consol'}
 else if(f==='secsel'&&isChange){A.sec({v:el.value})}
 else if(f==='qjump'&&isChange){qGoTo(el.value);render()}
 else if(f==='cmp'&&!isChange){cmpInput(el)}
 else if(f==='gcamp'&&isChange){S.gCamp=el.value;render()}
 else if(f==='scamp'&&isChange){S.sCamp=el.value;render()}
 else if(f==='gdp'&&isChange){S.gDp=el.value;render()}
 else if(f==='gco'&&isChange){S.gCo=el.value;render()}
 else if(f==='gth'&&isChange){S.gTh=el.value;render()}
 else if(f==='gfw'&&isChange){S.gFw=el.value;render()}
 else if(f==='expprov'&&isChange){S.expProv=el.checked;render()}
 else if(f==='dbf'&&isChange){dbToggle(el.dataset.s,el.dataset.g,el.value,el.checked)}
 else if(f==='dbcur'&&isChange){DB().cur=el.checked;render()}
 else if(f==='ini'&&S.panel&&S.panel.draft){S.panel.draft[el.dataset.k]=el.value;if(isChange&&el.dataset.k==='code')renderPanel()}
 else if(isChange&&['pfpil','pfst','pfow'].includes(f)){S.pf[{pfpil:'pil',pfst:'st',pfow:'ow'}[f]]=el.value;render()}
 else if(isChange&&(f==='pflate'||f==='pfsort')){S.pf[f==='pflate'?'late':'sort']=el.checked;render()}
 else if(f==='rdraft'){const s=sub(S.sSub,S.sCamp);s.rdraft[c]=el.value}
 else if(f==='reor'){const b=document.getElementById('reoBtn');if(b)b.disabled=!el.value.trim()}
 else if(f==='catq'){S.catQ=el.value;rerenderKeep('catQ')}
 else if(f==='logq'){S.logQ=el.value;rerenderKeep('logQ')}
 else if(isChange&&['catth','cato','catfw','logf','loga'].includes(f)){S[{catth:'catTh',cato:'catO',catfw:'catFw',logf:'logF',loga:'logA'}[f]]=el.value;render()}
}
document.addEventListener('input',ev=>onField(ev,false));
document.addEventListener('change',ev=>onField(ev,true));
window.addEventListener('resize',()=>document.documentElement.style.setProperty('--striph',document.getElementById('strip').offsetHeight+'px'));

seedAll();render();
if(DEBUG){window.__S=()=>S;window.__LOG=()=>LOG;}
}
</script>
</body>
</html>
