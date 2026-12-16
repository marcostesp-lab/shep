/* ---------- gestora: campaigns and portfolio directory ---------- */
Object.assign(T,{
navCamp:'Campañas|Campaigns',cQ:'Cuestionario|Questionnaire',cOpen:'Apertura|Opened',cDue:'Fecha límite|Deadline',cN:'Participadas|Companies',
cSt2:'Situación|Status',cOpenS:'Abierta|Open',cClosed:'Cerrada|Closed',tA:'Anual|Annual',tQ:'Trimestral|Quarterly',
qA:'Cuestionario ESG anual|Annual ESG questionnaire',qQ:'Cuestionario trimestral|Quarterly questionnaire',
kPart:'Participadas|Companies',kOverdue:'Vencidas|Overdue',kDaysL:'Días hasta la fecha límite|Days to deadline',
colDone:'Datos completados|Data points completed',colWarn2:'Alertas abiertas|Open warnings',colRem:'Recordatorios|Reminders',colPC2:'Último cierre parcial|Last partial close',colDays:'Plazo|Time left',
overdueN:'Vencida hace {n} d|Overdue by {n} d',daysN:'{n} d|{n} d',remind:'Enviar recordatorio|Send reminder',remindAll:'Recordar a las pendientes|Remind pending companies',pcAll:'Cierre parcial a las no validadas|Partial close for non-validated',
remT:'Enviar recordatorio|Send reminder',remP:'Se enviará un correo a los usuarios de {c} recordando la campaña {k} y su fecha límite ({d}). En el prototipo no se envía ningún correo.|An email will be sent to the users of {c} reminding them of campaign {k} and its deadline ({d}). The prototype sends no email.',
remAllP:'Se enviará un recordatorio a las {n} participadas que aún no han enviado:|A reminder will be sent to the {n} companies that have not submitted yet:',
pcAllP:'Se tomará una instantánea de los datos introducidos hasta ahora por las {n} participadas no validadas y se pondrá a disposición de la gestora marcada como provisional. Los borradores no se bloquean.|A snapshot of the data entered so far by the {n} non-validated companies will be made available to the manager, marked as provisional. Drafts are not locked.',
remDo:'Enviar recordatorio|Send reminder',remDone:'Recordatorio registrado|Reminder logged',remAllDone:'{n} recordatorios registrados|{n} reminders logged',pcAllDone:'{n} cierres parciales realizados|{n} partial closes done',
noTargets:'No hay participadas a las que aplicar esta acción.|There are no companies this action applies to.',
aRem:'Recordatorio enviado|Reminder sent',dlCampX:'Estado (Excel)|Status (Excel)',dlCampC:'Estado (CSV)|Status (CSV)',
pastNote:'Campaña cerrada: todos los envíos están validados. Los datos forman parte del histórico.|Closed campaign: all submissions are validated. Its data is part of the history.',
openCamp:'Ver campaña|View campaign',colFy:'Cierre del ejercicio|Fiscal year end',colUsers:'Usuarios vinculados|Linked users',colLastV:'Último periodo validado|Latest validated period',colInCamp:'Estado en {k}|Status in {k}',
fyDec:'31 dic|31 Dec',fyJun:'30 jun|30 Jun',dirNote:'Directorio de la cartera. El seguimiento de cada cuestionario está en Campañas.|Portfolio directory. Tracking of each questionnaire is under Campaigns.',
});
CAMPS.A26.open=D(2026,11,3);CAMPS.Q4.open=D(2026,12,12);
const PASTC=[{id:'A25',n:'Anual 2025|Annual 2025',per:'2025',type:'a',open:D(2025,11,4),due:new Date(2026,2,31),val:D(2026,3,20)},{id:'A24',n:'Anual 2024|Annual 2024',per:'2024',type:'a',open:D(2024,11,5),due:new Date(2025,2,31),val:D(2025,3,24)},{id:'A23',n:'Anual 2023|Annual 2023',per:'2023',type:'a',open:D(2023,11,6),due:new Date(2024,2,31),val:D(2024,4,2)}];
const LINKS={c1:2,c2:1,c3:1,c4:2,c5:1,c6:1};
const isOpenC=id=>!!CAMPS[id];
const campOf=id=>CAMPS[id]||PASTC.find(x=>x.id===id);
function campStats(id){if(!isOpenC(id))return{n:CO.length,avg:100,c:{Borrador:0,Enviado:0,Devuelto:0,Validado:CO.length},over:0};
 const ss=CO.map(c=>sub(c.id,id)),c={Borrador:0,Enviado:0,Devuelto:0,Validado:0};ss.forEach(s=>c[s.state]++);
 return{n:ss.length,avg:Math.round(ss.reduce((a,s)=>a+prog(s).p,0)/ss.length),c,over:ss.filter(s=>CAMPS[id].due<new Date()&&s.state!=='Enviado'&&s.state!=='Validado').length}}
const openWarn=s=>{const r=submitSummary(s);return r.nocm.length+r.errs.length};
function gestCamp(){
 const rows=[...actC().map(k=>CAMPS[k]),...PASTC];
 return `<div class="tw"><table class="tbl"><thead><tr><th class="sc">${t('colCamp')}</th><th>${t('cQ')}</th><th>${t('colPer')}</th><th>${t('cType')}</th><th>${t('cOpen')}</th><th>${t('cDue')}</th><th class="r">${t('cN')}</th><th>${t('colProg')}</th><th class="r">${t('Borrador')}</th><th class="r">${t('Enviado')}</th><th class="r">${t('Devuelto')}</th><th class="r">${t('Validado')}</th><th>${t('cSt2')}</th></tr></thead><tbody>
 ${rows.map(C=>{const st=campStats(C.id),op=isOpenC(C.id);return `<tr class="click" data-a="opencamp" data-v="${C.id}"><td class="sc"><button class="lk nm" data-a="opencamp" data-v="${C.id}">${t(C.n)}</button></td><td>${C.type==='a'?t('qA'):t('qQ')}</td><td>${perL(C.per)}</td><td>${C.type==='a'?t('tA'):t('tQ')}</td><td>${fd(C.open)}</td><td>${fd(C.due)}</td><td class="r">${st.n}</td><td><div class="pg">${bar(st.avg)}<b>${st.avg}&#8201;%</b></div></td>${['Borrador','Enviado','Devuelto','Validado'].map(k=>`<td class="r">${st.c[k]}</td>`).join('')}<td>${op?`<span class="chip st-Enviado">${t('cOpenS')}</span>`:`<span class="chip">${t('cClosed')}</span>`}</td></tr>`}).join('')}
 </tbody></table></div>`}
function campDays(C,s){if(s&&(s.state==='Enviado'||s.state==='Validado'))return '—';const now=new Date();if(C.due<now)return `<span class="chip st-Devuelto mini">${t('overdueN',{n:Math.ceil((now-C.due)/864e5)})}</span>`;return t('daysN',{n:daysTo(C.due)})}
function campAoa(id){const C=campOf(id),op=isOpenC(id);const head=[t('colCo'),t('colFunds'),t('colState'),t('colProg')+' (%)',t('colDone'),t('colWarn2'),t('colLast'),t('colRem'),t('colPC2'),t('cDue')];
 return [head,...CO.map(c=>{if(!op)return[c.n,c.f.map(f=>FUNDS[f]).join(', '),t('Validado'),100,'',0,fd(C.val),0,'',fd(C.due)];const s=sub(c.id,id),p=prog(s),la=lastAct(c.id,id);const r=s.rem||{n:0};
  return[c.n,c.f.map(f=>FUNDS[f]).join(', '),t(s.state),p.p,`${p.n}/${p.t}`,openWarn(s),la?t(la.act)+' · '+fdt(la.ts):'',r.n,s.pc?fdt(s.pc.date):'',fd(C.due)]})]}
function gestCampD(){
 const id=S.cCamp||'A26',C=campOf(id),op=isOpenC(id),st=campStats(id),gest=S.role==='gest';
 const kp=`<div class="kpis">${kpi(t('kPart'),st.n,t(C.n))}${kpi(t('kAvg'),st.avg+'&#8201;<small>%</small>',t('kAvgS'),true)}${kpi(t('kVal'),st.c.Validado,t('kValS'))}${kpi(t('kOverdue'),st.over,fd(C.due))}${kpi(t('kDaysL'),op?daysTo(C.due):'—',op?t('cOpenS'):t('cClosed'))}</div>`;
 const fn=`campana-${slug(t(C.n))}_estado_${isoDay()}`;
 const tools=`<div class="fbar">${op?`${chipSt('Borrador')} ${st.c.Borrador} · ${chipSt('Enviado')} ${st.c.Enviado} · ${chipSt('Devuelto')} ${st.c.Devuelto} · ${chipSt('Validado')} ${st.c.Validado}`:`<span class="small mut">${t('pastNote')}</span>`}<span class="sp"></span>
  ${op?`<button class="btn xs" data-a="remall" data-v="${id}">${t('remindAll')}</button>`:''}${op?`<button class="btn xs" data-a="pcall" data-v="${id}">${t('pcAll')}</button>`:''}
  ${dlBtn('dlcamp',`data-v="${id}" data-f2="xlsx" data-n="${fn}"`,t('dlCampX'))}${dlBtn('dlcamp',`data-v="${id}" data-f2="csv" data-n="${fn}"`,t('dlCampC'))}</div>`;
 const rows=CO.map(c=>{
  if(!op)return `<tr><td class="sc"><span class="nm">${esc(c.n)}</span></td><td>${chipSt('Validado')}</td><td><div class="pg">${bar(100)}<b>100&#8201;%</b></div></td><td class="r">—</td><td class="r">0</td><td>${fd(C.val)}</td><td class="r">0</td><td>—</td><td>—</td><td></td></tr>`;
  const s=sub(c.id,id),p=prog(s),la=lastAct(c.id,id),r=s.rem||{n:0};
  return `<tr><td class="sc"><span class="nm">${esc(c.n)}</span><div class="cd">${c.f.map(f=>FUNDS[f]).join(', ')}</div></td><td>${chipSt(s.state)}</td><td><div class="pg">${bar(p.p)}<b>${p.p}&#8201;%</b></div></td><td class="r">${p.n}/${p.t}</td><td class="r">${openWarn(s)?`<span class="chip warn-tag mini">${openWarn(s)}</span>`:'0'}</td>
  <td>${la?esc(t(la.act))+' <span class="mut small">· '+fdShort(la.ts)+'</span>':'—'}</td><td class="r" data-rem="${c.id}">${r.n}${r.last?` <span class="mut small">· ${fd(r.last)}</span>`:''}</td><td>${s.pc&&s.state!=='Validado'?`<span class="chip prov-tag mini">${fd(s.pc.date)}</span>`:s.pc?fd(s.pc.date):'—'}</td><td>${campDays(C,s)}</td>
  <td class="r"><span class="row" style="justify-content:flex-end;flex-wrap:nowrap">${(s.state==='Borrador'||s.state==='Devuelto')?`<button class="btn xs" data-a="rem" data-c="${c.id}" data-v="${id}">${t('remind')}</button>`:''}${s.state!=='Validado'?`<button class="btn xs" data-a="pcdlg" data-c="${c.id}" data-v="${id}">${t('pcShort')}</button>`:''}${gest&&(s.state==='Validado'||s.pc)?`<button class="btn xs q" data-a="gotodata" data-c="${c.id}">${t('viewData')}</button>`:''}<button class="btn xs q" data-a="cmtp" data-c="${c.id}" data-v="${id}" title="${t('cmts')}">${t('cmts')} (${subN(c.id,id)})</button>${!gest?`<button class="btn xs q" data-a="opensub" data-c="${c.id}" data-v="${id}">${t('open')}</button>`:''}</span></td></tr>`}).join('');
 return kp+tools+`<div class="tw"><table class="tbl"><thead><tr><th class="sc">${t('colCo')}</th><th>${t('colState')}</th><th>${t('colProg')}</th><th class="r">${t('colDone')}</th><th class="r">${t('colWarn2')}</th><th>${t('colLast')}</th><th class="r">${t('colRem')}</th><th>${t('colPC2')}</th><th>${t('colDays')}</th><th class="r">${t('colAct')}</th></tr></thead><tbody>${rows}</tbody></table></div><p class="small mut" style="margin-top:8px">${t('kAvgS')}</p>`}
function gestPort(){
 const camp=S.gCamp;let cos=cosOf(S.gFund);
 const key={n:c=>c.n,s:c=>t(c.s),st:c=>['Borrador','Devuelto','Enviado','Validado'].indexOf(sub(c.id,camp).state),u:c=>LINKS[c.id]};
 const k=S.sort.k in key?S.sort.k:'n',dir=S.sort.d;cos=cos.slice().sort((a,b)=>{const x=key[k](a),y=key[k](b);return (x>y?1:x<y?-1:0)*dir});
 const th=(kk,l,cls)=>`<th class="sortable ${cls||''}" data-a="sort" data-v="${kk}" aria-sort="${k===kk?(dir>0?'ascending':'descending'):'none'}">${l}${k===kk?(dir>0?' ▲':' ▼'):''}</th>`;
 return `<div class="fbar"><span class="tabs">${[['all',t('allFunds')],['F1',FUNDS.F1],['F2',FUNDS.F2]].map(([kk,l])=>`<button class="tab" data-a="gfund" data-v="${kk}" aria-pressed="${S.gFund===kk}">${l}<span class="n">${cosOf(kk).length}</span></button>`).join('')}</span><span class="sp"></span><span class="small mut">${t('dirNote')}</span></div>
 <div class="tw"><table class="tbl"><thead><tr>${th('n',t('colCo'),'sc')}${th('s',t('colSector'))}<th>${t('colFunds')}</th><th>${t('colFy')}</th>${th('u',t('colUsers'),'r')}<th>${t('colLastV')}</th>${th('st',t('colInCamp',{k:t(CAMPS[camp].n)}))}</tr></thead><tbody>
 ${cos.map(c=>{const s=sub(c.id,camp),lv=sub(c.id,'A26').state==='Validado'?'2026':'2025';return `<tr><td class="sc"><span class="nm">${esc(c.n)}</span></td><td>${t(c.s)}</td><td>${c.f.map(f=>tagc(FUNDS[f])).join(' ')}</td><td>${c.fy?t('fyJun'):t('fyDec')}</td><td class="r">${LINKS[c.id]}</td><td>${lv} <span class="chip val-tag mini">${t('Validado')}</span></td><td><button class="lk" data-a="opencamp" data-v="${camp}" title="${t('openCamp')}">${chipSt(s.state)} <span>${prog(s).p}&#8201;%</span></button></td></tr>`}).join('')}
 </tbody></table></div>`}
function remDlg(cid,camp){const C=CAMPS[camp];return dlg(t('remT'),`<p>${t('remP',{c:esc(cn(cid)),k:t(C.n),d:fd(C.due)})}</p>`,`<button class="btn q" data-a="closem">${t('cancel')}</button><button class="btn pri" data-a="dorem" data-c="${cid}" data-v="${camp}">${t('remDo')}</button>`)}
const remTargets=camp=>CO.filter(c=>['Borrador','Devuelto'].includes(sub(c.id,camp).state));
const pcTargets=camp=>CO.filter(c=>sub(c.id,camp).state!=='Validado');
function remAllDlg(camp){const ts=remTargets(camp);return dlg(t('remindAll'),ts.length?`<p>${t('remAllP',{n:ts.length})}</p><ul class="sumlist">${ts.map(c=>`<li>${chipSt(sub(c.id,camp).state)}<span>${esc(c.n)}</span></li>`).join('')}</ul><p class="small mut">${t('remP',{c:'…',k:t(CAMPS[camp].n),d:fd(CAMPS[camp].due)}).split('. ').slice(-1)[0]}</p>`:`<p>${t('noTargets')}</p>`,`<button class="btn q" data-a="closem">${t('cancel')}</button><button class="btn pri" data-a="doremall" data-v="${camp}" ${ts.length?'':'disabled'}>${t('remDo')} (${ts.length})</button>`)}
function pcAllDlg(camp){const ts=pcTargets(camp);return dlg(t('pcAll'),ts.length?`<p>${t('pcAllP',{n:ts.length})}</p><ul class="sumlist">${ts.map(c=>`<li>${chipSt(sub(c.id,camp).state)}<span>${esc(c.n)} · ${prog(sub(c.id,camp)).p}&#8201;%${(x=>x?' · '+t('pcExN',{x}):'')(pcSnap(c.id,camp).x)}</span></li>`).join('')}</ul>${(x=>x?`<p class="small"><b>${t('pcEx',{x})}</b></p>`:'')(ts.reduce((a,c)=>a+pcSnap(c.id,camp).x,0))}<ul class="sumlist"><li>${miniProv()}<span>${t('pcP2')}</span></li><li>${ic('info')}<span>${t('pcP4')}</span></li></ul>`:`<p>${t('noTargets')}</p>`,`<button class="btn q" data-a="closem">${t('cancel')}</button><button class="btn pri" data-a="dopcall" data-v="${camp}" ${ts.length?'':'disabled'}>${t('pcDo')} (${ts.length})</button>`)}
/* A3/M6: a partial close takes only what was saved, and only values that pass format and range checks */
function pcSnap(cid,camp){const s=sub(cid,camp);const src=s.saved||s.vals;const snap=cloneVals(src,cid,camp);let x=0;
 inputs(camp).forEach(c=>{const e=snap[c];if(!e||e.na)return;const bad=CM[c].t==='num'&&(e.v!=null&&(typeof e.v!=='number'||!Number.isFinite(e.v))||(e.raw!==''&&e.raw!=null&&e.v==null&&CM[c].t==='num'));
  if(bad||check(cid,camp,c,e).err){delete snap[c];x++}});
 /* fase 5: a prefill awaiting confirmation never enters a partial close; a direct entry of a derived data point is checked like an input */
 Object.keys(snap).forEach(c=>{const e=snap[c];if(e&&e.pend)delete snap[c];else if(FN[c]&&e&&e.orig==='direct'&&e.v!=null&&(typeof e.v!=='number'||!Number.isFinite(e.v)||check(cid,camp,c,e).err)){delete snap[c];x++}});
 return{snap,n:inputs(camp).filter(c=>isDone(snap[c])).length,x}}
function doPC(cid,camp){const s=sub(cid,camp);const r=pcSnap(cid,camp);s.pc={date:new Date(),by:USERS[S.role].n,vals:r.snap,excl:r.x};log('aPC',cid,camp,r.n+(L==='en'?' data points':' datos')+(r.x?(L==='en'?` · ${r.x} excluded`:` · ${r.x} excluidos`):''))}
function doRem(cid,camp){const s=sub(cid,camp);s.rem=s.rem||{n:0};s.rem.n++;s.rem.last=new Date();log('aRem',cid,camp,(L==='en'?'reminder #':'recordatorio n.º ')+s.rem.n)}
Object.assign(A,{
 opencamp:d=>{S.cCamp=d.v;go(S.role,'campd')},
 rem:d=>{S.modal=['rem',d.c,d.v];renderModal()},
 dorem:d=>{doRem(d.c,d.v);S.modal=null;render();toast(t('remDone'))},
 remall:d=>{S.modal=['remall',d.v];renderModal()},
 doremall:d=>{const ts=remTargets(d.v);ts.forEach(c=>doRem(c.id,d.v));S.modal=null;render();toast(t('remAllDone',{n:ts.length}))},
 pcall:d=>{S.modal=['pcall',d.v];renderModal()},
 dopcall:d=>{const ts=pcTargets(d.v);ts.forEach(c=>doPC(c.id,d.v));S.modal=null;render();toast(t('pcAllDone',{n:ts.length}))},
 dlcamp:d=>{const aoa=campAoa(d.v);if(d.f2==='csv')return dlSave(d.n+'.csv',async()=>toCSV(aoa));return dlSave(d.n+'.xlsx',async()=>await toXLSX([[t(campOf(d.v).n),aoa],['Info',[[t('iTitle'),t(campOf(d.v).n)],[t('iDate'),fdt(new Date())],[t('iNote'),t('kAvgS')],[t('iSource'),`${t('proto')} · ${t('fict')}`]]]]))},
});
