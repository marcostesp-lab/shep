/* ---------- questionnaire in three panes · comments, mentions, notifications ---------- */
Object.assign(T,{
vOne:'Una a una|One by one',vList:'Lista|List',qPos:'Pregunta {i} de {n} · {s}|Question {i} of {n} · {s}',prev2:'Anterior|Previous',next2:'Continuar|Continue',
lastQ:'Ha llegado a la última pregunta.|You have reached the last question.',retFirst:'Primero se muestran los datos devueltos por Sfira; solo esos son editables.|Returned data points come first; only those can be edited.',
qEmpty:'No hay preguntas con este filtro en esta sección.|No questions match this filter in this section.',qJump:'Pregunta|Question',
cmts:'Comentarios|Comments',cThis:'Esta pregunta|This question',cAll:'Todos|All',cGen:'General del cuestionario|Questionnaire (general)',cNone:'Sin comentarios todavía. Escriba @ para mencionar a alguien.|No comments yet. Type @ to mention someone.',
cPh:'Escriba un comentario. Use @ para mencionar.|Write a comment. Use @ to mention.',cSend:'Publicar|Post',cResolve:'Marcar resuelto|Mark resolved',cReopen:'Reabrir|Reopen',cResolved:'Resuelto|Resolved',cRet:'Devolución|Return',cShow:'Ver {n} mensajes|Show {n} messages',cNoThreads:'No hay hilos con comentarios.|No threads with comments.',
cMail:'Aviso por correo simulado.|E-mail notice simulated.',
notifs:'Avisos|Notifications',nNone:'No tiene avisos.|You have no notifications.',nMention:'{w} le ha mencionado en {c}|{w} mentioned you in {c}',markRead:'Marcar todo como leído|Mark all as read',nMailSim:'Copia por correo simulada.|E-mail copy simulated.',
aCmt:'Comentario publicado|Comment posted',aMention:'Mención|Mention',aCmtRes:'Hilo resuelto|Thread resolved',aCmtReo:'Hilo reabierto|Thread reopened',
hidePane:'Ocultar comentarios|Hide comments',cmtFor:'Comentarios · {c}|Comments · {c}',back2:'Volver a la lista|Back to list',cNoVal:'Los comentarios los leen la participada, la gestora y Sfira. No incluya cifras sin validar.|Comments are read by the company, the manager and Sfira. Do not include unvalidated figures.',
});
const PEOPLE=[
 {id:'u-lh',n:'Lucía Herrera',r:'part',ti:'Responsable de Sostenibilidad|Head of Sustainability',cos:['c1','c3']},
 {id:'u-tg',n:'Teresa Gómez',r:'part',ti:'Directora Financiera|CFO',cos:['c1']},
 {id:'u-ai',n:'Andrés Ibarra',r:'part',ti:'Director de Operaciones|COO',cos:['c1']},
 {id:'u-cs',n:'Carmen Soto',r:'part',ti:'Directora de Personas|HR Director',cos:['c1']},
 {id:'u-ns',n:'Nuria Sanz',r:'part',ti:'Gerente|General Manager',cos:['c3']},
 {id:'u-mg',n:'Marta Gil',r:'part',ti:'Directora de RR. HH.|HR Director',cos:['c2']},
 {id:'u-iv',n:'Íñigo Vidal',r:'part',ti:'Director de Flota|Fleet Director',cos:['c2']},
 {id:'u-pm',n:'Pablo Méndez',r:'part',ti:'Director Financiero|CFO',cos:['c4']},
 {id:'u-af',n:'Ana Ferrer',r:'part',ti:'Responsable de Talento|Talent Lead',cos:['c4']},
 {id:'u-rp',n:'Raúl Prieto',r:'part',ti:'Director Industrial|Industrial Director',cos:['c5']},
 {id:'u-em',n:'Elisa Mora',r:'part',ti:'Responsable de RR. HH.|HR Lead',cos:['c5']},
 {id:'u-sn',n:'Sergio Navas',r:'part',ti:'Director General|CEO',cos:['c6']},
 {id:'u-jo',n:'Javier Ortega',r:'gest',ti:'Gestora Demo · Inversiones|Gestora Demo · Investments',cos:'*'},
 {id:'u-ev',n:'Elena Vidal',r:'sfira',ti:'Sfira · Consultora|Sfira · Consultant',cos:'*'}];
const PID={};PEOPLE.forEach(p=>PID[p.id]=p);
const ME={part:'u-lh',gest:'u-jo',sfira:'u-ev'};
const peopleFor=cid=>PEOPLE.filter(p=>p.cos==='*'||p.cos.includes(cid));
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
let MID=0,NID=0,CMP=null;
const tkey=(cid,camp,code)=>`${cid}|${camp}|${code||'_gen'}`;
const thr=(cid,camp,code)=>S.threads[tkey(cid,camp,code)];
const thrN=(cid,camp,code)=>{const x=thr(cid,camp,code);return x?x.msgs.length:0};
const subThreads=(cid,camp)=>Object.values(S.threads).filter(x=>x.cid===cid&&x.camp===camp&&x.msgs.length);
const subN=(cid,camp)=>subThreads(cid,camp).reduce((a,x)=>a+x.msgs.length,0);
const mentionsIn=(text,cid)=>peopleFor(cid).filter(p=>text.includes('@'+p.n)).map(p=>p.id);
function addMsg(cid,camp,code,uid,text,extra){const k=tkey(cid,camp,code);if(!S.threads[k])S.threads[k]={k,cid,camp,code:code||null,resolved:false,msgs:[]};const th=S.threads[k];
 const m=Object.assign({id:'m'+(++MID),uid,text,ts:new Date(),mentions:mentionsIn(text,cid)},extra||{});th.msgs.push(m);if(!(extra&&extra.seed))th.resolved=false;return m}
function seedComments(){S.threads={};S.notifs=[];MID=0;NID=0;
 const sm=(cid,code,uid,text,ts,x)=>addMsg(cid,'A26',code,uid,text,Object.assign({ts,seed:true},x||{}));
 sm('c1','env-ghg-scope3','u-lh','@Andrés Ibarra ¿tenemos ya los datos de transporte de proveedores para el alcance 3?',D(2026,12,9,11,20));
 sm('c1','env-ghg-scope3','u-ai','Los envía logística esta semana. @Lucía Herrera te aviso cuando los tenga.',D(2026,12,11,9,5));
 sm('c1',null,'u-jo','Recordad que la fecha límite de la campaña es el 31 de marzo. Cualquier duda de criterio, a Sfira.',D(2026,12,4,10,0));
 sm('c1','soc-pay-hourly-female','u-cs','La auditoría retributiva da la remuneración por hora; la cargo cuando la cierre el comité.',D(2026,12,10,16,40));
 sm('c2','env-ghg-scope1','u-ev','@Marta Gil la variación del alcance 1 está explicada en el comentario; la damos por buena.',D(2026,11,27,12,0));
 const r3=sub('c3','A26');Object.keys(r3.ret).forEach(code=>sm('c3',code,'u-ev',r3.ret[code],r3.retAt,{ret:true}));
 S.notifs.push({id:'n'+(++NID),to:'u-lh',from:'u-ai',ts:D(2026,12,11,9,5),cid:'c1',camp:'A26',code:'env-ghg-scope3',read:false});
 S.notifs.push({id:'n'+(++NID),to:'u-mg',from:'u-ev',ts:D(2026,11,27,12,0),cid:'c2',camp:'A26',code:'env-ghg-scope1',read:true})}
function msgHTML(m,cid){const p=PID[m.uid];let txt=esc(m.text);peopleFor(cid).forEach(q=>{txt=txt.split(esc('@'+q.n)).join(`<span class="mtn">@${esc(q.n)}</span>`)});
 return `<div class="cm"><div class="cmh"><b>${esc(p.n)}</b><span class="chip mini rc-${p.r}">${t(ROLE_L[p.r])}</span>${m.ret?`<span class="chip mini st-Devuelto">${t('cRet')}</span>`:''}<span class="sp"></span><time>${fdShort(m.ts)}</time></div><div class="cmt2">${txt}</div></div>`}
const thTitle=x=>x.code?nm(CM[x.code]):t('cGen');
function composer(cid,camp,code){const k=tkey(cid,camp,code);return `<div class="cmp"><div class="sug" id="cmp-sug" role="listbox" hidden></div><textarea class="inp" id="cmp-in" data-f="cmp" data-k="${k}" data-cid="${cid}" placeholder="${t('cPh')}" rows="2" aria-label="${t('cPh')}">${esc(S.cdraft[k]||'')}</textarea>
 <div class="row" style="flex-wrap:nowrap;align-items:flex-start"><span class="small mut" style="flex:1">${t('cMail')}</span><button class="btn xs" data-a="cpost" data-k="${k}">${t('cSend')}</button></div></div>`}
function threadHTML(cid,camp,code){const k=tkey(cid,camp,code),x=S.threads[k];const msgs=x?x.msgs:[];const res=x&&x.resolved;const open=!res||S.cexp[k];
 return `<div class="thr ${res?'res':''}" data-thread="${k}"><div class="thh"><div><b>${esc(code?nm(CM[code]):t('cGen'))}</b>${code?`<div class="cd">${code}</div>`:''}</div><span class="sp"></span>${res?`<span class="chip mini st-Validado">${t('cResolved')}</span>`:''}${msgs.length?`<button class="lk" data-a="cres" data-k="${k}">${res?t('cReopen'):t('cResolve')}</button>`:''}</div>
 ${open?(msgs.length?`<div class="cms">${msgs.map(m=>msgHTML(m,cid)).join('')}</div>`:`<p class="small mut">${t('cNone')}</p>`):`<button class="lk" data-a="cexp" data-k="${k}">${t('cShow',{n:msgs.length})}</button>`}
 ${composer(cid,camp,code)}</div>`}
function threadList(cid,camp,act){const xs=subThreads(cid,camp).sort((a,b)=>b.msgs[b.msgs.length-1].ts-a.msgs[a.msgs.length-1].ts);
 if(!xs.length)return `<p class="small mut">${t('cNoThreads')}</p>`;
 return `<div class="tlist">${xs.map(x=>{const m=x.msgs[x.msgs.length-1];return `<button class="tli" data-a="${act}" data-v="${x.code||'_gen'}"><span class="row" style="gap:6px;flex-wrap:nowrap"><b class="tln">${esc(thTitle(x))}</b><span class="sp"></span>${x.resolved?`<span class="chip mini st-Validado">${t('cResolved')}</span>`:''}<span class="ccnt">${ic('msg')}${x.msgs.length}</span></span><span class="small mut tls">${esc(PID[m.uid].n)}: ${esc(m.text.length>90?m.text.slice(0,88)+'…':m.text)}</span><span class="small mut">${fdShort(m.ts)}</span></button>`}).join('')}</div>`}
function cPane(cid,camp,code,act){const n=subN(cid,camp);
 const body=S.cmode==='all'?threadList(cid,camp,act):threadHTML(cid,camp,code==='_gen'?null:code);
 return `<aside class="card cpane" aria-label="${t('cmts')}"><div class="cph"><b>${t('cmts')}</b><span class="ccnt">${ic('msg')}${n}</span><span class="sp"></span><span class="seg" role="group"><button data-a="cmode" data-v="this" aria-pressed="${S.cmode!=='all'}">${t('cThis')}</button><button data-a="cmode" data-v="all" aria-pressed="${S.cmode==='all'}">${t('cAll')}</button></span><button class="ib" data-a="cpclose" aria-label="${t('hidePane')}" title="${t('hidePane')}">${ic('x')}</button></div>
 <div class="cpb">${S.cmode!=='all'&&code!=='_gen'?`<button class="lk small" data-a="${act}" data-v="_gen">${t('cGen')} (${thrN(cid,camp,null)})</button>`:''}${body}</div></aside>`}
const cTab=(n)=>`<button class="ctab" data-a="cpopen" aria-label="${t('cmts')}" title="${t('cmts')}">${ic('msg')}<span>${n}</span></button>`;
const cBtnM=(n)=>`<button class="btn xs cbtnm" data-a="csheet">${ic('msg')}${t('cmts')} (${n})</button>`;
const ccnt=(cid,camp,code)=>{const n=thrN(cid,camp,code);return n?`<span class="ccnt" title="${t('cmts')}">${ic('msg')}${n}</span>`:''};
function wrapPane(main,pane,cid,camp){const n=subN(cid,camp);
 const on=S.cpane&&!S.csheet;return `<div class="q3 ${on?'':'nocp'}">${main}${on?pane:cTab(n)}</div>${S.csheet?`<div class="pov" data-a="csheetclose"></div><div class="csheet">${pane}</div>`:''}`}

/* sequence and navigation */
const QORD=['gen','env','soc','gov'];
/* fase 5: the one-by-one sequence holds input data only; each derived data point is a live result inside the card of its last source */
function qSeq(s){const C=CAMPS[s.camp];let pts=QORD.flatMap(th=>C.pts.filter(x=>THEME(x)===th)).filter(x=>!FN[x]&&qShown(s,x));
 if(s.state==='Devuelto'&&Object.keys(s.ret).length){const rh=Object.keys(s.ret).map(x=>FN[x]?hostOf(s.camp,x):x);const r=pts.filter(x=>rh.includes(x));pts=[...r,...pts.filter(x=>!rh.includes(x))];return pts}
 return pts}
function qSync(s){const seq=qSeq(s);if(S.qv==='one'){if(!S.qcur||!seq.includes(S.qcur))S.qcur=seq[0]||null;if(S.qcur)S.sec=THEME(S.qcur);if(S.cfollow!==false)S.ccode=S.qcur||'_gen'}
 const ths=QORD.filter(th=>CAMPS[s.camp].pts.some(x=>THEME(x)===th));if(!ths.includes(S.sec))S.sec=ths[0];return seq}
function secList(s,th,seq){return seq.filter(x=>THEME(x)===th)}
function qCard(s,code,seq){
 const d=CM[code],e=s.vals[code],ed=editable(s,code),na=e&&e.na,der=!!FN[code];const inSec=QORD.flatMap(th=>secList(s,th,seq)).filter(x=>THEME(x)===THEME(code));
 const i=inSec.indexOf(code)+1;const gi=seq.indexOf(code);const [mc,mt]=der?['','']:msgFor(s,code);
 const ret=s.ret[code]&&s.state==='Devuelto';
 return `<article class="card qcard ${der?'der':''} ${ret?'retr':''}" id="row-${code}"><div class="qch"><span class="small mut">${t('qPos',{i,n:inSec.length,s:t(THEME(code))})}</span><span class="sp"></span><span class="qs" id="st-${code}">${stIcon(rowState(s,code))}</span></div>
 <h2 class="qct">${esc(nm(d))}</h2><div class="qmeta wrapm"><span class="cd">${code}</span>${fwTags(code).map(tagc).join('')}${der?tagc(t('der')):''}<span id="or-${code}">${origChip(e,code)}</span></div>
 <p class="qdef">${esc(L==='en'?d.defEn:d.def)}</p>
 ${ret?`<div class="retbox"><b>${t('sfiraSays')}:</b> ${esc(s.ret[code])}</div>`:''}
 ${der?`<div class="qderb"><span class="qder big2" id="dv-${code}">${derVal(s.vals,code)}</span><div class="small mut">${t('dForm')}: ${esc(d.f)}</div></div>`:`<div class="qin">${ctlHTML(s,code,ed,na)}<div class="conv2" id="conv-${code}">${convText(code,e)||''}</div><div id="qref-${code}">${qRefHTML(s,code)}</div></div>`}
 <div class="qpv"><span>${t('hPrev')} ${perL(prevPer(s.camp))}: <b id="pv-${code}">${esc(fvu(prevVal(s.cid,s.camp,code),code))}</b></span><span>${t('hVar')}: <b class="qv" id="var-${code}">${varHTML(s,code)}</b></span></div>
 ${der?'':`<div class="msg ${mc}" id="msg-${code}" aria-live="polite">${mt}</div><div id="coh-${code}">${cohHTML(s,code)}</div>
 ${derResults(s,code)}
 <div class="fld"><label for="cm-${code}">${t('comment')}</label><textarea class="inp" id="cm-${code}" data-f="cm" data-c="${code}" ${ed?'':'disabled'} rows="2">${esc(e&&e.cm||'')}</textarea></div>
 <div class="row"><label class="chk"><input type="checkbox" data-f="est" data-c="${code}" ${e&&e.est?'checked':''} ${ed&&!na?'':'disabled'}>${t('estimate')}</label><label class="chk"><input type="checkbox" data-f="na" data-c="${code}" ${na?'checked':''} ${ed?'':'disabled'}>${t('na')}</label></div>
 ${na?`<div class="fld"><label for="nar-${code}">${t('naReason')}</label><input class="inp" id="nar-${code}" data-f="nar" data-c="${code}" value="${esc(e.nar||'')}" ${ed?'':'disabled'}></div>`:''}`}
 <div class="qnav"><button class="btn" data-a="qprev" ${gi<=0?'disabled':''}>‹ ${t('prev2')}</button><span class="small mut">${gi+1} / ${seq.length}</span><button class="btn pri" data-a="qnext">${gi>=seq.length-1&&(s.state==='Borrador'||s.state==='Devuelto')?t('sumT'):t('next2')} ›</button></div></article>`}
function partQ(){
 const c=COM[S.pc],s=sub(c.id,S.camp),C=CAMPS[S.camp],p=prog(s);const seq=qSync(s);
 const ths=QORD.filter(th=>C.pts.some(x=>THEME(x)===th));
 let notes='';
 if(s.state==='Enviado')notes+=`<div class="note n-lock">${ic('lock')}<span><b>${t('lockSentT')}.</b> ${t('Enviado')} ${fdt(s.sentAt)}</span></div>`;
 if(s.state==='Validado')notes+=`<div class="note n-lock">${ic('lock')}<span><b>${t('lockValT')}.</b> ${fdt(s.valAt)}</span></div>`;
 if(s.state==='Devuelto'){const n=Object.keys(s.ret).length;notes+=`<div class="note n-ret">${ic('flag')}<span>${n?`<b>${t('retT')}.</b> ${t('taskRet',{n})}. ${t('retFirst')}`:`<b>${t('reopenT')}.</b> ${esc(s.reopen||'')}`}</span></div>`}
 if(s.pc&&s.state!=='Validado')notes+=`<div class="note n-prov">${ic('pc')}<span>${t('partialSeen',{d:fdt(s.pc.date)})}</span></div>`;
 const secs=`<nav class="card secs" aria-label="${t('allSecs')}">${ths.map(th=>{const k=secCount(s,th),cur=S.sec===th;const qs=secList(s,th,seq);
  return `<button class="secb" data-a="sec" data-v="${th}" aria-current="${cur}"><span class="lt th-${th}">${th==='gen'?'·':TH_L[th]}</span><span>${t(th)}</span><span class="c" id="sc-${th}">${k.n}/${k.t}</span>${bar(k.p).replace('class="bar"',`class="bar" id="sb-${th}"`)}</button>
  ${cur?`<div class="sql">${qs.length?qs.map(x=>`<button class="sqi" data-a="qgo" data-c="${x}" aria-current="${(S.qv==='one'?S.qcur:S.cfocus)===x}"><span class="sqn">${esc(nm(CM[x]))}</span>${ccnt(s.cid,s.camp,x)}<span id="ls-${x}">${stIcon(rowState(s,x))}</span></button>`).join(''):`<span class="small mut" style="padding:4px 8px">${t('qEmpty')}</span>`}</div>`:''}`}).join('')}</nav>`;
 const secQs=secList(s,S.sec,seq);const secRows=S.qv==='list'?QORD.flatMap(th=>C.pts.filter(x=>THEME(x)===th)).filter(x=>THEME(x)===S.sec&&qShown(s,x)):secQs;
 const mobileNav=`<div class="qmnav"><select class="sel" data-f="secsel" aria-label="${t('allSecs')}">${ths.map(th=>{const k=secCount(s,th);return `<option value="${th}" ${S.sec===th?'selected':''}>${t(th)} · ${k.n}/${k.t}</option>`}).join('')}</select>${S.qv==='one'&&secQs.length?`<select class="sel" data-f="qjump" aria-label="${t('qJump')}">${secQs.map((x,i)=>`<option value="${x}" ${x===S.qcur?'selected':''}>${i+1}. ${esc(nm(CM[x]))}</option>`).join('')}</select>`:''}</div>`;
 const view=`<span class="seg" role="group" aria-label="${t('vOne')} / ${t('vList')}"><button data-a="qview" data-v="one" aria-pressed="${S.qv==='one'}">${t('vOne')}</button><button data-a="qview" data-v="list" aria-pressed="${S.qv==='list'}">${t('vList')}</button></span>`;
 let center;
 if(S.qv==='one')center=S.qcur?qCard(s,S.qcur,seq):`<div class="card empty">${t('qEmpty')}</div>`;
 else center=`<div class="card qt"><div class="qhd"><span>${t('hDato')}</span><span>${t('hVal')}</span><span class="r">${t('hPrev')} ${perL(prevPer(S.camp))}</span><span class="r">${t('hVar')}</span><span></span><span></span></div>${secRows.length?secRows.map(x=>qRow(s,x)).join(''):`<div class="empty">${t('qEmpty')}</div>`}</div>`;
 const canEdit=s.state==='Borrador'||s.state==='Devuelto';
 const abar=canEdit?`<div class="abar ${S.qv==='one'?'flow':''}"><span class="numeral" id="ap-num">${p.p}&#8201;<small>%</small></span><div class="pg">${bar(p.p).replace('class="bar"','class="bar" id="ap-bar"')}<span class="info" id="ap-txt">${t('dataOf',{a:p.n,b:p.t})}</span></div><span class="info" id="qinfo">${S.dirty?t('unsaved'):s.savedAt?t('saved',{d:fdt(s.savedAt)}):''}</span><span class="sp"></span><button class="btn" data-a="save"><span class="blong">${t('save')}</span><span class="bshort">${t('saveShort')}</span></button><button class="btn ${S.qv==='one'?'':'pri'}" data-a="submitdlg">${t('submit')}</button></div>`:'';
 const main=`${secs}<div class="qmain">${mobileNav}<div class="row qvh">${S.qv==='list'?`<h2 class="qsec">${t(S.sec)}</h2>`:''}<span class="sp"></span>${view}</div>${center}${abar}</div>`;
 const code=S.qv==='one'?(S.ccode||S.qcur||'_gen'):(S.ccode||'_gen');
 return `<div class="qbar">${chipSt(s.state)}<span class="small mut">${C.type==='a'?t('fy')+' 2026'+(c.fy?' ('+t(c.fy)+')':''):t('quarterNote')}</span><span class="small mut">${t('deadline')} <b>${fd(C.due)}</b></span>
 <label class="small mut ul" for="unitSel">${t('reportUnit')}</label><select id="unitSel" class="sel" data-f="unit-r"><option value="consol" selected>${t('consol')}</option>${c.units.map(u=>`<option disabled>${esc(u)} (${t('notReq')})</option>`).join('')}</select>
 <span class="sp"></span><span class="tabs" role="group">${[['all','fAll'],['pend','fPend'],['alert','fAlert']].map(([k,l])=>`<button class="tab" data-a="qf" data-v="${k}" aria-pressed="${S.qf===k}">${t(l)}</button>`).join('')}</span>
 ${s.state==='Borrador'?`<button class="lk" data-a="fill">${t('qToolbarFill')}</button>`:''}${cBtnM(subN(s.cid,s.camp))}</div>${notes}
 ${wrapPane(main,cPane(s.cid,s.camp,code,'cgoq'),s.cid,s.camp)}`}

/* sfira review with comments pane */
function sfReviewPane(html,s){const code=S.ccode||S.rfocus||'_gen';const on=S.cpane&&!S.csheet;return `<div class="rq3 ${on?'':'nocp'}"><div class="rqmain">${html}</div>${on?cPane(s.cid,s.camp,code,'cgor'):cTab(subN(s.cid,s.camp))}</div>${S.csheet?`<div class="pov" data-a="csheetclose"></div><div class="csheet">${cPane(s.cid,s.camp,code,'cgor')}</div>`:''}`}

/* gestora: side panel with the submission's threads (no values) */
function cmtPanel(){const P=S.panel;const head=`<p class="small mut">${t('cNoVal')}</p>`;
 if(!P.code)return{title:t('cmtFor',{c:cn(P.cid)}),body:head+threadList(P.cid,P.camp,'cpanelgo')+`<hr class="hr">`+threadHTML(P.cid,P.camp,null)};
 return{title:t('cmtFor',{c:cn(P.cid)}),body:`<button class="lk" data-a="cpanelgo" data-v="">‹ ${t('back2')}</button>${head}${threadHTML(P.cid,P.camp,P.code==='_gen'?null:P.code)}`}}

/* notifications */
const myN=()=>S.notifs.filter(n=>n.to===ME[S.role]).sort((a,b)=>b.ts-a.ts);
const unread=()=>myN().filter(n=>!n.read).length;
function bellHTML(){const u=unread();return `<button class="ib bell" data-a="bell" aria-label="${t('notifs')} (${u})" title="${t('notifs')}">${ic('bell')}${u?`<span class="bdg">${u}</span>`:''}</button>`}
function bellPop(){const ns=myN();return `<div class="popov" data-a="bell"></div><div class="pop npop" role="dialog" aria-label="${t('notifs')}"><div class="pophd"><b>${t('notifs')}</b>${ns.some(n=>!n.read)?`<button class="lk" data-a="nall">${t('markRead')}</button>`:''}</div>
 ${ns.length?ns.map(n=>`<button class="nit ${n.read?'':'un'}" data-a="nopen" data-v="${n.id}"><b>${esc(t('nMention',{w:PID[n.from].n,c:n.code?nm(CM[n.code]):t('cGen')}))}</b><span class="small mut">${esc(cn(n.cid))} · ${t(CAMPS[n.camp].n)} · ${fdShort(n.ts)}</span></button>`).join(''):`<p class="small mut">${t('nNone')}</p>`}<p class="small mut" style="margin:8px 0 0">${t('nMailSim')}</p></div>`}

/* actions */
function qGoTo(code){if(FN[code]){const s=sub(S.pc,S.camp);const h=s&&hostOf(s.camp,code);if(h){S.qcur=h;S.sec=THEME(h);S.ccode=code;S.cfollow=false;return}}S.qcur=code;S.sec=THEME(code);S.ccode=code;S.cfollow=true}
function saveDraftQuiet(){const s=sub(S.pc,S.camp);if(S.dirty){commitSave(s);log('aSave',s.cid,s.camp,prog(s).p+' %')}}
Object.assign(A,{
 qview:d=>{S.qv=d.v;if(d.v==='list'){S.cfocus=S.qcur;if(S.qcur)S.open[S.qcur]=true}if(d.v==='one'){const s=sub(S.pc,S.camp);const seq=qSeq(s);const f=seq.find(x=>THEME(x)===S.sec);if(f&&(!S.qcur||THEME(S.qcur)!==S.sec))qGoTo(f)}render()},
 qgo:d=>{if(S.qv==='one')qGoTo(d.c);else{S.open[d.c]=true;S.cfocus=d.c;S.ccode=d.c}S.cmode='this';render();const el=document.getElementById('row-'+d.c);if(el&&S.qv==='list')el.scrollIntoView({block:'center'})},
 qnext:()=>{const s=sub(S.pc,S.camp);const seq=qSeq(s);const i=seq.indexOf(S.qcur);if(s.state==='Borrador'||s.state==='Devuelto')saveDraftQuiet();
  if(i<seq.length-1){qGoTo(seq[i+1]);render();const c=document.querySelector('.qcard');if(c)c.scrollIntoView({block:'nearest'})}
  else if(s.state==='Borrador'||s.state==='Devuelto'){render();A.submitdlg()}else toast(t('lastQ'))},
 qprev:()=>{const s=sub(S.pc,S.camp);const seq=qSeq(s);const i=seq.indexOf(S.qcur);if(i>0){qGoTo(seq[i-1]);render()}},
 cmode:d=>{S.cmode=d.v;render()},
 cpclose:()=>{if(S.csheet){S.csheet=false}else S.cpane=false;render()},
 cpopen:()=>{S.cpane=true;render()},
 csheet:()=>{S.csheet=true;render()},
 csheetclose:()=>{S.csheet=false;render()},
 cgoq:d=>{S.cmode='this';if(d.v==='_gen'){S.ccode='_gen';S.cfollow=false}else{if(S.qv==='one')qGoTo(d.v);else{S.open[d.v]=true;S.cfocus=d.v;S.ccode=d.v;S.sec=THEME(d.v)}}render()},
 cgor:d=>{S.cmode='this';S.ccode=d.v;if(d.v!=='_gen'){S.rfocus=d.v;S.ropen[d.v]=true}render();const el=document.querySelector(`[data-rrow="${d.v}"]`);if(el)el.scrollIntoView({block:'center'})},
 cexp:d=>{S.cexp[d.k]=!S.cexp[d.k];render()},
 cres:d=>{const x=S.threads[d.k];x.resolved=!x.resolved;log(x.resolved?'aCmtRes':'aCmtReo',x.cid,x.camp,(x.code||t('cGen')));if(S.panel)renderPanel();render()},
 cpost:d=>{const el=document.getElementById('cmp-in');const text=(el&&el.value||'').trim();if(!text){if(el)el.focus();return}
  const [cid,camp,code0]=d.k.split('|');const code=code0==='_gen'?null:code0;const uid=ME[S.role];const m=addMsg(cid,camp,code,uid,text);S.cdraft[d.k]='';
  log('aCmt',cid,camp,`${code||t('cGen')}: ${text.slice(0,80)}`);
  m.mentions.filter(x=>x!==uid).forEach(x=>{S.notifs.push({id:'n'+(++NID),to:x,from:uid,ts:new Date(),cid,camp,code,read:false});log('aMention',cid,camp,`${PID[x].n} · ${code||t('cGen')}`)});
  CMP=null;if(S.panel&&S.panel.type==='cmt')renderPanel();render()},
 cpick:d=>{cmpPick(+d.v)},
 bell:()=>{S.bell=!S.bell;renderTop();manageFocus()},
 nall:()=>{myN().forEach(n=>n.read=true);S.bell=false;render()},
 nopen:d=>{const n=S.notifs.find(x=>x.id===d.v);n.read=true;S.bell=false;S.cmode='this';const code=n.code||'_gen';
  if(S.role==='part'){if(USERS.part.cos.includes(n.cid))S.pc=n.cid;S.camp=n.camp;S.qv='one';S.qf='all';if(n.code)qGoTo(n.code);S.ccode=code;S.cfollow=!!n.code;if(innerWidth>=900)S.cpane=true;go('part','q');if(innerWidth<900){S.csheet=true;render()}}
  else if(S.role==='sfira'){S.sSub=n.cid;S.sCamp=n.camp;S.rf='all';S.ccode=code;if(n.code){S.rfocus=n.code;S.ropen={};S.ropen[n.code]=true}if(innerWidth>=900)S.cpane=true;go('sfira','review');if(innerWidth<900){S.csheet=true;render()}else if(n.code){const el=document.querySelector(`[data-rrow="${n.code}"]`);if(el)el.scrollIntoView({block:'center'})}}
  else{S.cCamp=n.camp;go('gest','campd');S.panel={type:'cmt',cid:n.cid,camp:n.camp,code};renderPanel();document.body.style.overflow='hidden'}},
 cmtp:d=>{S.panel={type:'cmt',cid:d.c,camp:d.v,code:null};renderPanel();document.body.style.overflow='hidden'},
 cpanelgo:d=>{S.panel.code=d.v||null;renderPanel()},
});
/* mention autocomplete */
function cmpInput(el){S.cdraft[el.dataset.k]=el.value;const pre=el.value.slice(0,el.selectionStart);const m=pre.match(/@([^\s@]{0,24})$/);const box=document.getElementById('cmp-sug');if(!box)return;
 if(!m){box.hidden=true;CMP=null;return}const q=norm(m[1]);const list=peopleFor(el.dataset.cid).filter(p=>p.id!==ME[S.role]&&(norm(p.n).startsWith(q)||norm(p.n).split(' ').some(w=>w.startsWith(q))));
 if(!list.length){box.hidden=true;CMP=null;return}CMP={el,start:pre.length-m[0].length,end:el.selectionStart,list,idx:0};drawSug()}
function drawSug(){const box=document.getElementById('cmp-sug');if(!box||!CMP)return;box.hidden=false;
 box.innerHTML=CMP.list.map((p,i)=>`<button type="button" class="sgi ${i===CMP.idx?'on':''}" role="option" aria-selected="${i===CMP.idx}" data-a="cpick" data-v="${i}"><b>${esc(p.n)}</b><span class="small mut">${esc(t(p.ti))}</span><span class="chip mini rc-${p.r}">${t(ROLE_L[p.r])}</span></button>`).join('')}
function cmpPick(i){if(!CMP)return;const p=CMP.list[i];const el=document.getElementById('cmp-in')||CMP.el;const v=el.value;const ins='@'+p.n+' ';el.value=v.slice(0,CMP.start)+ins+v.slice(CMP.end);S.cdraft[el.dataset.k]=el.value;
 const pos=CMP.start+ins.length;CMP=null;const box=document.getElementById('cmp-sug');if(box)box.hidden=true;el.focus();try{el.setSelectionRange(pos,pos)}catch(e){}}
document.addEventListener('keydown',ev=>{
 if(ev.target.id==='cmp-in'){if(CMP&&!document.getElementById('cmp-sug').hidden){if(ev.key==='ArrowDown'){CMP.idx=(CMP.idx+1)%CMP.list.length;drawSug();ev.preventDefault();return}if(ev.key==='ArrowUp'){CMP.idx=(CMP.idx-1+CMP.list.length)%CMP.list.length;drawSug();ev.preventDefault();return}
   if(ev.key==='Enter'||ev.key==='Tab'){cmpPick(CMP.idx);ev.preventDefault();return}if(ev.key==='Escape'){CMP=null;document.getElementById('cmp-sug').hidden=true;ev.stopPropagation();return}}
  if(ev.key==='Enter'&&(ev.ctrlKey||ev.metaKey)){ev.preventDefault();A.cpost({k:ev.target.dataset.k})}return}
 if(ev.key==='Enter'&&ev.target.matches&&ev.target.matches('.qcard input.inp')&&!ev.isComposing){ev.preventDefault();ev.target.dispatchEvent(new Event('change',{bubbles:true}));A.qnext()}},true);
document.addEventListener('mousedown',ev=>{if(ev.target.closest('.sgi'))ev.preventDefault()});
if(DEBUG){window.__cm={threads:()=>S.threads,notifs:()=>S.notifs};}
/* test hook: give every company values for the current year and close partially */
if(DEBUG){window.__demoFillAll=()=>{const pc=S.pc,camp=S.camp;S.camp='A26';CO.forEach(c=>{S.pc=c.id;const s=sub(c.id,'A26');if(s.state==='Borrador'||s.state==='Devuelto')A.fill();if(s.state!=='Validado')doPC(c.id,'A26')});S.pc=pc;S.camp=camp;render()};}
if(DEBUG){window.__T={CAMPS,THEME,qSeq,rowState,sub,thrN,subN,unread,val,fv,prevVal,check,parseNum,deriveAnnual,quarterRef,gval,pcSnap,H,CM};}
