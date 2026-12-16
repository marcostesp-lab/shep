/* ---------- fase 5: derived data shown as live results, direct entry of a derived data point, annual closing rules and prefill from quarters ---------- */
Object.assign(T,{
rpRefB:'Referencia informativa: {l}.|Reference only: {l}.',errPct2:'Debe estar entre −100 y 100 %.|Must be between −100% and 100%.',errRange:'Fuera del rango admitido.|Outside the accepted range.',pfAuto:'Confirmado el valor calculado desde trimestres: {v}|Confirmed the value calculated from quarters: {v}',pfUndo:'Deshacer|Undo',pfOnNext:'confirmado al continuar|confirmed on continue',pfUndone:'vuelve a pendiente|back to pending',dNullT:'Derivados que quedarán sin valor|Derived data points that will have no value',dNull:'{d} quedará sin valor: falta {s}, marcado como no disponible.|{d} will have no value: {s} is missing, marked as not available.',dNullAck:'Confirmo que se envía con estos derivados sin valor.|I confirm submitting with these derived data points empty.',aPfUndo:'Confirmación deshecha|Confirmation undone',
rl_sum:'suma de los cuatro trimestres|sum of the four quarters',rl_last:'valor del último trimestre (T4)|value of the last quarter (Q4)',rl_avg:'media de los cuatro trimestres|average of the four quarters',rl_report:'se informa de nuevo; los trimestres no lo determinan|reported again; the quarters do not determine it',
os_pend:'Calculado · por confirmar|Calculated · to confirm',os_qconf:'Calculado · confirmado|Calculated · confirmed',os_qcorr:'Calculado · corregido|Calculated · corrected',os_direct:'Entrada directa|Direct entry',rvRule:'Regla de cierre|Closing rule',
rlS_sum:'Suma|Sum',rlS_last:'Último (T4)|Last (Q4)',rlS_avg:'Media|Average',rlS_report:'Informar de nuevo|Report again',rlS_any:'Sí en algún trimestre|Yes in any quarter',rlS_formula:'Por fórmula|By formula',rl_any:'«sí» si lo fue en algún trimestre validado|“yes” if it was in any validated quarter',rl_formula:'por fórmula, desde los anuales de sus fuentes|by formula, from the annual values of its sources',hw_any:'«sí» en algún trimestre de {a}|“yes” in any quarter of {a}',
hw_sum:'suma de {a} validados|sum of validated {a}',hw_last:'{a} validado|validated {a}',hw_avg:'media de {a} validados|average of validated {a}',
rsrc_cat:'regla del catálogo para datos de {n}|catalogue rule for {n} data points',rsrc_inst:'regla de la gestora|manager rule',rsrc_exc:'excepción para esta participada|exception for this company',rsrc_noq4:'la instancia no pide T4|the instance does not ask for Q4',
pfPend:'Calculado desde trimestres: {how} = {v}. Pendiente de confirmar.|Calculated from quarters: {how} = {v}. Awaiting confirmation.',
pfConf:'Calculado desde trimestres y confirmado: {how} = {v}.|Calculated from quarters and confirmed: {how} = {v}.',
pfCalc:'Calculado desde trimestres: {how} = {v}.|Calculated from quarters: {how} = {v}.',
pfRule:'Regla de cierre anual: {r} ({src}).|Annual closing rule: {r} ({src}).',
pfOk:'Confirmar|Confirm',pfUse:'Usar el calculado|Use the calculated value',pfAll:'Confirmar todos los calculados|Confirm all calculated values',
rpRef:'Referencia informativa: acumulado {q} = {v}.|Reference only: {q} cumulative = {v}.',rpRefS:'Referencia informativa: último trimestre validado ({q}) = {v}.|Reference only: last validated quarter ({q}) = {v}.',rpRefM:'Referencia informativa: media de {q} = {v}.|Reference only: average of {q} = {v}.',
pfMiss:'Falta {m} validado: no se calcula el anual.|{m} not validated: the annual value is not calculated.',
cohQ:'El anual difiere {p} del calculado desde trimestres ({v}). Añada un comentario; no impide el envío.|The annual value differs by {p} from the value calculated from quarters ({v}). Add a comment; it does not block submission.',
cohQok:'Diferencia con el calculado desde trimestres ({p}) explicada en el comentario.|Difference from the value calculated from quarters ({p}) explained in the comment.',
cohP:'El anual ({a}) es menor que el acumulado de {q} ({b}); en un dato de flujo no debería serlo. Añada un comentario; no impide el envío.|The annual value ({a}) is lower than the {q} cumulative ({b}); for a flow data point it should not be. Add a comment; it does not block submission.',
cohPok:'Anual menor que el acumulado de {q}, explicado en el comentario.|Annual value lower than the {q} cumulative, explained in the comment.',
cohD:'La entrada directa ({a}) difiere {p} del cálculo con el desglose ({b}). Añada un comentario; no impide el envío.|The direct entry ({a}) differs by {p} from the value calculated from the breakdown ({b}). Add a comment; it does not block submission.',
cohDok:'Diferencia entre la entrada directa ({a}) y el cálculo con el desglose ({b}) explicada en el comentario.|Difference between the direct entry ({a}) and the value calculated from the breakdown ({b}) explained in the comment.',
or_typed:'Introducido|Typed in',or_qconf:'Calculado desde trimestres y confirmado|Calculated from quarters and confirmed',or_qcorr:'Calculado desde trimestres y corregido|Calculated from quarters and corrected',or_direct:'Introducido directamente, sin desglose|Entered directly, without breakdown',or_pend:'Calculado desde trimestres, pendiente de confirmar|Calculated from quarters, awaiting confirmation',or_calc:'Calculado por fórmula|Calculated by formula',xVOrig:'Origen del valor|Value origin',xOrig:'Tipo de dato|Data type',cDir:'Admite entrada directa|Accepts a direct entry',
vOrigin:'Origen del valor|Value origin',
dMiss:'sin valor: falta {d}|no value: {d} missing',dNaS:'no disponible|not available',dPendS:'pendiente de confirmar|awaiting confirmation',
dDirOn:'No tengo el desglose: introducir {d} directamente|I do not have the breakdown: enter {d} directly',dDirOff:'Quitar la entrada directa y volver al cálculo|Remove the direct entry and go back to the calculation',
dDirT:'Entrada directa|Direct entry',dDirP:'Este valor sustituye al cálculo. Si después completa el desglose, se comprueba que ambos coinciden.|This value replaces the calculation. If you later complete the breakdown, both are checked against each other.',
dNaBtn:'Marcar el desglose como no disponible|Mark the breakdown as not available',dNaR:'Motivo|Reason',dNaDef:'Solo se dispone del total.|Only the total is available.',
dNaPend:'Faltan en el desglose: {d}. Para enviar, márquelos como no disponibles con un motivo.|Missing from the breakdown: {d}. To submit, mark them as not available with a reason.',dNaDone:'Desglose no disponible: {d}.|Breakdown not available: {d}.',
dCm:'Comentar|Comment',dResT:'Resultado calculado|Calculated result',dFromBreak:'con el desglose|from the breakdown',
blockPf:'Confirme los datos calculados desde trimestres|Confirm the data points calculated from quarters',sumCoh:'Avisos de coherencia sin comentario (no impiden el envío)|Consistency warnings without a comment (they do not block submission)',
siPf:'Calculado, pendiente de confirmar|Calculated, awaiting confirmation',errPct:'Debe estar entre 0 y 100 %.|Must be between 0 and 100%.',
fCoh:'Coherencia|Consistency',fDirect:'Entrada directa|Direct entry',fPf:'Desde trimestres|From quarters',
aRule:'Regla de cierre anual cambiada|Annual closing rule changed',aDirect:'Derivado introducido directamente|Derived data point entered directly',aDirOff:'Entrada directa retirada|Direct entry removed',aNaBreak:'Desglose marcado como no disponible|Breakdown marked as not available',aPfConf:'Calculado desde trimestres confirmado|Value calculated from quarters confirmed',aPfCorr:'Calculado desde trimestres corregido|Value calculated from quarters corrected',
ldRuleExc:'Excepción · {c} · {d}: {r}|Exception · {c} · {d}: {r}',ldDirect:'{d}: {v}|{d}: {v}',ldNaBreak:'{d} · {r}|{d} · {r}',ldPfConf:'{n} datos|{n} data points',
catTabData:'Datos|Data points',catTabRules:'Reglas de cierre anual|Annual closing rules',
rqTitle:'Trimestres que pide la instancia|Quarters the instance asks for',rqAll:'T1–T4|Q1–Q4',rqNo4:'T1–T3, sin T4|Q1–Q3, no Q4',
rqNote:'Sin T4: la campaña T4 no se ofrece en ningún rol, sus validados no se usan para derivar (regla efectiva «Informar de nuevo») y sus datos se conservan.|Without Q4: the Q4 campaign is not offered in any role, its validated values are not used to derive (effective rule “Report again”) and its data are kept.',rqOn:'Con T4: la campaña T4 se pide y, validada, sirve para derivar el anual según cada regla.|With Q4: the Q4 campaign is requested and, once validated, derives the annual value by each rule.',
rcDef:'Por defecto|Default',rcInst:'Regla de la gestora|Manager rule',rcExc:'Excepciones por participada|Company exceptions',rDefOpt:'Por defecto ({r})|Default ({r})',
rIntro:'Cómo se obtiene el dato anual a partir de los trimestres validados. Gana la regla más específica: excepción de la participada, regla de la gestora y, si no hay ninguna, la del catálogo según la naturaleza del dato.|How the annual value is obtained from the validated quarters. The most specific rule wins: company exception, manager rule and, if neither exists, the catalogue rule for the data point’s nature.',
rNoExc:'—|—',rRemove:'Quitar la excepción {c}|Remove the exception {c}',rAddT:'Añadir una excepción|Add an exception',rAdd:'Añadir|Add',rEff:'Se aplica|Applies',
ruleInst:'Gestora · {d}: {r}|Manager · {d}: {r}',ruleQ4:'Trimestres pedidos: {r}|Quarters requested: {r}',ruleExcDel:'Excepción retirada · {c} · {d}|Exception removed · {c} · {d}'
});
const qn=i=>(L==='en'?'Q':'T')+i;
const qRange=(a,b)=>a===b?qn(a):qn(a)+'–'+qn(b);
const ruleHow=rule=>rule==='any'?t('hw_any',{a:qRange(1,4)}):rule==='last'?t('hw_last',{a:qn(4)}):t('hw_'+rule,{a:qRange(1,4)});
const ruleSrc=(r,code)=>r.src==='cat'?t('rsrc_cat',{n:t(CM[code].nat).toLowerCase()}):t('rsrc_'+r.src);
const ANN_Q=()=>Q_PTS.filter(c=>!FN[c]&&(CM[c].t==='num'||CM[c].t==='bool')&&CAMPS.A26.pts.includes(c));
const isDir=(s,code)=>{const e=s&&s.vals[code];return !!(FN[code]&&e&&e.orig==='direct')};
const dirCodes=s=>Object.keys(s.vals).filter(c=>FN[c]&&s.vals[c]&&s.vals[c].orig==='direct'&&s.vals[c].v!=null);
/* formula value from the breakdown, ignoring a direct entry of this same data point (a nested derived data point can still come from its own direct entry) */
function calcVal(vals,code){const [d,f]=FN[code];const prev=vals.__prev;const a=d.map(x=>x.startsWith('prev:')?val(prev,x.slice(5),null):val(vals,x,prev));return a.some(x=>x==null||Number.isNaN(x))?null:f(...a)}
function srcInputs(code){const o=[];FN[code][0].forEach(x=>{if(x.startsWith('prev:'))return;(FN[x]?srcInputs(x):[x]).forEach(y=>{if(!o.includes(y))o.push(y)})});return o}
const qOrder=camp=>QORD.flatMap(th=>CAMPS[camp].pts.filter(x=>THEME(x)===th));
/* a derived data point is shown under the LAST input question it depends on, in questionnaire order */
function hostOf(camp,code){const ord=qOrder(camp);const ins=srcInputs(code).filter(x=>ord.includes(x));if(!ins.length)return null;return ins.sort((a,b)=>ord.indexOf(a)-ord.indexOf(b)).pop()}
const hosted=(camp,code)=>qOrder(camp).filter(x=>FN[x]&&hostOf(camp,x)===code);
/* what is missing for the calculation: input sources that are empty, awaiting confirmation or not available */
function derMissing(s,code){const o=[];FN[code][0].forEach(x=>{if(x.startsWith('prev:'))return;
 if(FN[x]){if(val(s.vals,x)!=null)return;derMissing(s,x).forEach(m=>{if(!o.some(y=>y.c===m.c))o.push(m)});return}
 const e=s.vals[x];const why=e&&e.pend?'pend':e&&e.na?'na':!isDone(e)||val(s.vals,x)==null?'empty':null;if(why&&!o.some(y=>y.c===x))o.push({c:x,why})});return o}
function origOf(e,code){if(!e)return FN[code]?'calc':null;if(e.pend)return 'pend';if(e.orig&&e.orig!=='typed')return e.orig;return FN[code]?'calc':'typed'}
function origChip(e,code,force){const o=origOf(e,code);if(!o||(!force&&(o==='typed'||o==='calc')))return '';const cls=o==='pend'?'pf-tag':o==='direct'?'dir-tag':'q-tag';return `<span class="chip mini ${cls}" title="${t('or_'+o)}">${t((force?'or_':'os_')+o)}</span>`}
/* consistency warnings: they ask for a comment but never block submission */
function coh(s,code){const e=s.vals[code];if(!e||e.na||e.pend||typeof e.v!=='number'||!Number.isFinite(e.v))return null;
 if(FN[code]){if(e.orig!=='direct'||derMissing(s,code).length)return null;const b=calcVal(s.vals,code);if(b==null||!Number.isFinite(b))return null;if(Math.abs(e.v-b)<=Math.abs(b)*.01+1e-12)return null;return{k:'dir',a:e.v,b}}
 if(s.camp!=='A26')return null;const r=quarterRef(s.cid,'2026',code);if(!r)return null;
 if(r.v!=null){if(Math.abs(e.v-r.v)<=Math.abs(r.v)*.01+1e-12)return null;return{k:'q',a:e.v,b:r.v}}
 const rc=refCum(r);if(r.nat==='flujo'&&rc&&e.v<rc.v-1e-9*Math.max(1,Math.abs(rc.v)))return{k:'plaus',a:e.v,b:rc.v,lbl:rc.lbl};return null}
/* fase 7 (T1): the single cumulative of the validated and usable quarters (what the reference shows and the plausibility check uses) */
function refCum(r){if(!r||r.t!=='num'||r.cum==null)return null;return{v:r.cum,lbl:qLbl(r.idx)}}
const qLbl=idx=>{const a=idx[0]+1,b=idx[idx.length-1]+1;return idx.length===b-a+1?qRange(a,b):idx.map(i=>qn(i+1)).join(', ')};
const pv2=(a,b)=>b?pctVar(a/b):'—';
function cohHTML(s,code){const c=coh(s,code);if(!c)return '';const e=s.vals[code],ok=hasCm(e),F=v=>esc(fvu(v,code));
 const m=c.k==='q'?(ok?t('cohQok',{p:pv2(c.a,c.b)}):t('cohQ',{p:pv2(c.a,c.b),v:F(c.b)})):c.k==='plaus'?(ok?t('cohPok',{q:c.lbl}):t('cohP',{a:F(c.a),b:F(c.b),q:c.lbl})):(ok?t('cohDok',{a:F(c.a),b:F(c.b)}):t('cohD',{a:F(c.a),b:F(c.b),p:pv2(c.a,c.b)}));
 return `<div class="msg ${ok?'m-ok':'m-coh'}">${m}</div>`}
/* prefill from validated quarters (rules sum / last / avg); "report" never prefills */
const pfEnt=(c,v,rule,cm)=>Object.assign(ent(c,v),{pend:true,pf:{rule,v},orig:'pend'},cm?{cm}:{});
function syncPF(s){if(!s||s.camp!=='A26')return false;let ch=false;
 ANN_Q().forEach(c=>{if(!editable(s,c))return;const r=quarterRef(s.cid,'2026',c);const v=r&&r.v!=null&&(typeof r.v==='boolean'||Number.isFinite(r.v))?r.v:null;const e=s.vals[c];
  if(e&&e.pend){if(v==null){if(e.cm){s.vals[c]={raw:'',u:CM[c].u,v:null,cm:e.cm}}else delete s.vals[c];ch=true}else if(e.pf.v!==v||e.pf.rule!==r.rule){s.vals[c]=pfEnt(c,v,r.rule,e.cm);ch=true}return}
  const empty=!e||(!e.na&&(e.raw==null||e.raw==='')&&e.v==null);
  if(empty&&v!=null&&!(s.pfx&&s.pfx[c])){s.vals[c]=pfEnt(c,v,r.rule,e&&e.cm);ch=true}});
 return ch}
function syncAllPF(){Object.values(S.subs).forEach(s=>{if(syncPF(s))s.saved=cloneVals(s.vals,s.cid,s.camp)})}
/* a typed change on a prefilled field: confirmed if it keeps the calculated value, corrected otherwise; emptied, it stops being prefilled */
function pfTouch(s,c,e){if(!e||!e.pf||FN[c])return;e.pend=false;
 if(e.raw===''||e.raw==null){(s.pfx=s.pfx||{})[c]=true;delete e.pf;e.orig='typed';return}
 e.orig=typeof e.v==='number'&&Math.abs(e.v-e.pf.v)<=1e-9*Math.max(1,Math.abs(e.pf.v))?'qconf':'qcorr'}
function qRuleHTML(s,code){if(s.camp!=='A26')return '';const r=quarterRef(s.cid,'2026',code);if(!r)return '';const e=s.vals[code],ed=editable(s,code)&&(s.state==='Borrador'||s.state==='Devuelto');const F=v=>esc(fvu(v,code));
 let main='',btn='',cls='';
 if(r.rule!=='report'&&r.v!=null){
  if(e&&e.pend){main=t('pfPend',{how:ruleHow(r.rule),v:F(r.v)});cls='pf';if(ed)btn=`<button class="btn xs pri" data-a="pfok" data-c="${code}">${t('pfOk')}</button>`}
  else if(e&&e.orig==='qconf'){main=t('pfConf',{how:ruleHow(r.rule),v:F(r.v)});cls='ok'}
  else{main=t('pfCalc',{how:ruleHow(r.rule),v:F(r.v)});if(ed&&e&&!e.na&&e.v!=null&&Math.abs(e.v-r.v)>1e-9*Math.max(1,Math.abs(r.v)))btn=`<button class="btn xs" data-a="pfuse" data-c="${code}">${t('pfUse')}</button>`}}
 else{const rc=refCum(r);const ref=r.t!=='num'?t('rpRefB',{l:r.qs.map((v,i)=>v==null?null:qn(i+1)+' '+F(v)).filter(Boolean).join(', ')}):r.nat==='flujo'?(rc?t('rpRef',{q:rc.lbl,v:F(rc.v)}):''):r.nat==='saldo'?t('rpRefS',{q:qn(+r.lastQ.slice(1)),v:F(r.last)}):t('rpRefM',{q:qLbl(r.idx),v:F(r.mean)});
  main=(r.rule!=='report'?t('pfMiss',{m:r.rule==='last'||r.qs[3]==null?qn(4):r.qs.map((v,i)=>v==null?qn(i+1):null).filter(Boolean).join(', ')})+' ':'')+ref}
 return `<div class="qref ${cls}">${ic('info')}<span class="qrt">${main} <span class="mut">${t('pfRule',{r:t('rl_'+r.rule),src:ruleSrc(r,code)})}</span></span>${btn}</div>`}
/* ----- derived results in the one-by-one view ----- */
function derLine(s,code){const d=CM[code],e=s.vals[code],dir=isDir(s,code)&&e.v!=null;const v=val(s.vals,code);
 const miss=v==null&&!dir?derMissing(s,code):[];const n=thrN(s.cid,s.camp,code);
 const missTxt=miss.length?`<span class="dmiss">${t('dMiss',{d:miss.map(m=>esc(nm(CM[m.c]))+(m.why==='pend'?' ('+t('dPendS')+')':m.why==='na'?' ('+t('dNaS')+')':'')).join(', ')})}</span>`:'';
 const k=dir?check(s.cid,s.camp,code,e):{};const vh=v!=null&&!k.err?`<span class="dvar">${varHTML(s,code)}</span>`:'';
 return `<span class="dn">${esc(nm(d))}</span><b class="dval" id="dlv-${code}">${v==null?(miss.length?'':'<span class="mut">—</span>'):derVal(s.vals,code)}</b>${missTxt}${dir?origChip(e,code):''}${vh}<span class="df" title="${t('dForm')}">= ${esc(d.f)}</span><button class="lk small dcm" data-a="dcm" data-c="${code}">${ic('msg')}${t('dCm')}${n?' ('+n+')':''}</button>`}
function naBreakHTML(s,code){const e=s.vals[code];if(!isDir(s,code)||e.v==null)return '';const miss=derMissing(s,code);const emp=miss.filter(m=>m.why==='empty'),na=miss.filter(m=>m.why==='na');const ed=editable(s,code);
 let h='';if(emp.length)h+=`<div class="dna"><p class="small">${t('dNaPend',{d:emp.map(m=>'<b>'+esc(nm(CM[m.c]))+'</b>').join(', ')})}</p>${ed?`<div class="row dnarow"><label class="small mut" for="dnar-${code}">${t('dNaR')}</label><input class="inp" id="dnar-${code}" data-f="dnar" data-c="${code}" value="${esc((S.dnar&&S.dnar[code])??t('dNaDef'))}"><button class="btn xs" data-a="dirna" data-c="${code}">${t('dNaBtn')}</button></div>`:''}</div>`;
 if(na.length)h+=`<p class="small mut">${t('dNaDone',{d:na.map(m=>esc(nm(CM[m.c]))).join(', ')})}</p>`;return h}
function dirFields(s,code,noCtl){const e=s.vals[code],ed=editable(s,code)&&(s.state==='Borrador'||s.state==='Devuelto');const [mc,mt]=msgFor(s,code);
 return `<div class="dirf"><div class="row dirh"><b>${t('dDirT')}</b></div><p class="small mut">${t('dDirP')}</p>
 ${noCtl?'':ctlHTML(s,code,ed,false)+`<div class="conv2" id="conv-${code}">`+(convText(code,e)||'')+'</div>'}
 <div class="msg ${mc}" id="msg-${code}" aria-live="polite">${mt}</div><div id="coh-${code}">${cohHTML(s,code)}</div><div id="dna-${code}">${naBreakHTML(s,code)}</div>
 <div class="fld"><label for="cm-${code}">${t('comment')}</label><textarea class="inp" id="cm-${code}" data-f="cm" data-c="${code}" rows="2" ${ed?'':'disabled'}>${esc(e.cm||'')}</textarea></div>
 ${ed?`<button class="lk small" data-a="diroff" data-c="${code}">${t('dDirOff')}</button>`:''}</div>`}
function derBlock(s,code){const d=CM[code],ed=editable(s,code)&&(s.state==='Borrador'||s.state==='Devuelto');const dir=isDir(s,code);
 return `<div class="dres ${dir?'dir':''}" id="dres-${code}"><div class="dli" id="dli-${code}">${derLine(s,code)}</div>${dir?dirFields(s,code):d.dir&&ed?`<button class="lk small dlink" data-a="diron" data-c="${code}">${t('dDirOn',{d:esc(nm(d))})}</button>`:''}</div>`}
function derDetail(s,code){const d=CM[code],e=s.vals[code],ed=editable(s,code)&&(s.state==='Borrador'||s.state==='Devuelto'),dir=isDir(s,code);
 return `<div class="qdet" id="det-${code}"><div class="dgrid"><div><dl class="dl"><dt>${t('cCode')}</dt><dd>${code}</dd><dt>${t('dDef')}</dt><dd>${esc(L==='en'?d.defEn:d.def)}</dd><dt>${t('cFw')}</dt><dd>${fwTags(code).map(tagc).join(' ')}</dd><dt>${t('dForm')}</dt><dd>${esc(d.f)}</dd><dt>${t('vOrigin')}</dt><dd>${t('or_'+origOf(e,code))}${origDetail(s,code)}</dd></dl>${dir?`<div class="conv2" id="conv-${code}">${convText(code,e)||''}</div>`:''}</div>
 <div><div class="dli" id="dli-${code}">${derLine(s,code)}</div>${dir?dirFields(s,code,true):d.dir&&ed?`<button class="lk small dlink" data-a="diron" data-c="${code}">${t('dDirOn',{d:esc(nm(d))})}</button>`:''}</div></div></div>`}
function origDetail(s,code){const e=s.vals[code];const o=origOf(e,code);
 if((o==='qconf'||o==='qcorr'||o==='pend')&&s.camp==='A26'){const r=quarterRef(s.cid,'2026',code);if(r&&r.v!=null)return ' · '+t('pfCalc',{how:ruleHow(r.rule),v:esc(fvu(r.v,code))})}
 if(o==='direct'){const b=calcVal(s.vals,code);const m=derMissing(s,code);return ' · '+(b!=null?`${t('dFromBreak')}: ${esc(fvu(b,code))}`:t('dMiss',{d:m.map(x=>esc(nm(CM[x.c]))).join(', ')}))}return ''}
/* review detail: closing rule with its reference, and any consistency warning */
function rvExtra(s,code){let h='';const q=qRuleHTML(s,code);if(q)h+=`<dt>${t('rvRule')}</dt><dd>${q.replace(/<button[^>]*>.*?<\/button>/g,'').replace(/<svg.*?<\/svg>/g,'').replace(/<\/?div[^>]*>/g,'')}</dd>`;
 const c=cohHTML(s,code);if(c)h+=`<dt>${t('fCoh')}</dt><dd>${c.replace(/<\/?div[^>]*>/g,'')}</dd>`;return h}
function derResults(s,code){const hs=hosted(s.camp,code);if(!hs.length)return '';return `<section class="dbox" aria-label="${t('dResT')}"><div class="dbh">${t('dResT')}</div>${hs.map(x=>derBlock(s,x)).join('')}</section>`}
/* live refresh pieces (called from refreshQ) */
function refreshExtra(s,code){const set=setIfChanged;
 if(FN[code]){set('dli-'+code,derLine(s,code));if(isDir(s,code)){const e=s.vals[code];set('conv-'+code,convText(code,e)||'');set('coh-'+code,cohHTML(s,code));set('dna-'+code,naBreakHTML(s,code));
   const m=document.getElementById('msg-'+code);if(m){const [mc,mt]=msgFor(s,code);m.className='msg '+mc;m.textContent=mt}const inp=document.getElementById('in-'+code);if(inp)inp.classList.toggle('bad',!!check(s.cid,s.camp,code,e).err)}return}
 set('coh-'+code,cohHTML(s,code));set('or-'+code,origChip(s.vals[code],code))}
/* ----- Sfira: annual closing rules (Catálogo › Reglas de cierre anual) ----- */
function sfRules(){const R=S.qr;const all=CAT.map(d=>d.c);const codes=all.filter(c=>rulesFor(c).length);
 const seg=`<span class="seg" role="group" aria-label="${t('rqTitle')}"><button data-a="rq4" data-v="1" aria-pressed="${R.q4!==false}">${t('rqAll')}</button><button data-a="rq4" data-v="0" aria-pressed="${R.q4===false}">${t('rqNo4')}</button></span>`;
 const rows=all.map(c=>{const d=CM[c],def=defRule(c),opts=rulesFor(c);const ex=CO.filter(co=>R.exc[co.id]&&R.exc[co.id][c]);
  return `<tr data-rule="${c}"><td class="sc"><b>${esc(nm(d))}</b><div class="cd small">${c}</div></td><td class="rnat" data-l="${t('cNat')}">${t(d.nat)}</td><td class="rdef" data-l="${t('rcDef')}">${t('rlS_'+def)}</td>
  <td class="rins" data-l="${t('rcInst')}">${opts.length?`<select class="sel" data-f="rinst" data-c="${c}" aria-label="${t('rcInst')} · ${esc(nm(d))}"><option value="">${t('rDefOpt',{r:t('rlS_'+def)})}</option>${opts.map(o=>`<option value="${o}" ${R.inst[c]===o?'selected':''}>${t('rlS_'+o)}</option>`).join('')}</select>`:`<span class="mut">${t('rlS_formula')}</span>`}</td>
  <td class="rexc" data-l="${t('rcExc')}">${ex.length?ex.map(co=>`<span class="chip rx">${esc(co.n)} · ${t('rlS_'+R.exc[co.id][c])}<button class="ib xs" data-a="rexcdel" data-c="${c}" data-v="${co.id}" aria-label="${t('rRemove',{c:esc(co.n)})}">${ic('x')}</button></span>`).join(' '):`<span class="mut">${t('rNoExc')}</span>`}</td></tr>`}).join('');
 const X=S.rxd||(S.rxd={c:codes[0],co:CO[0].id,r:'report'});if(!rulesFor(X.c).includes(X.r))X.r=rulesFor(X.c).slice(-1)[0];
 const add=`<div class="card rxadd"><b>${t('rAddT')}</b><div class="row"><select class="sel" data-f="rxc" aria-label="${t('cName')}">${codes.map(c=>`<option value="${c}" ${X.c===c?'selected':''}>${esc(nm(CM[c]))}</option>`).join('')}</select><select class="sel" data-f="rxco" aria-label="${t('selectCo')}">${CO.map(co=>`<option value="${co.id}" ${X.co===co.id?'selected':''}>${esc(co.n)}</option>`).join('')}</select><select class="sel" data-f="rxr" aria-label="${t('rEff')}">${rulesFor(X.c).map(o=>`<option value="${o}" ${X.r===o?'selected':''}>${t('rlS_'+o)}</option>`).join('')}</select><button class="btn pri" data-a="rexcadd">${t('rAdd')}</button></div></div>`;
 return `<p class="small mut rintro">${t('rIntro')}</p><div class="fbar rq"><span class="small"><b>${t('rqTitle')}</b></span>${seg}<span class="small mut rqfx" id="rqfx">${R.q4===false?t('rqNote'):t('rqOn')}</span></div>
 <div class="tw rtw"><table class="tbl rtbl"><colgroup><col style="width:30%"><col style="width:11%"><col style="width:15%"><col style="width:20%"><col></colgroup><thead><tr><th class="sc">${t('cName')}</th><th>${t('cNat')}</th><th>${t('rcDef')}</th><th>${t('rcInst')}</th><th>${t('rcExc')}</th></tr></thead><tbody>${rows}</tbody></table></div>${add}`}
const ruleChanged=(det,cid)=>{log('aRule',cid||null,null,det);syncAllPF();render()};
const ruleLbl=r=>r?t('rlS_'+r):t('rcDef');
Object.assign(A,{
 pfok:d=>{const s=sub(S.pc,S.camp);const e=s.vals[d.c];if(!e||!e.pend)return;e.pend=false;e.orig='qconf';commitSave(s);log('aPfConf',s.cid,s.camp,`${d.c}: ${fvu(e.v,d.c)}`);render()},
 pfall:()=>{const s=sub(S.pc,S.camp);const ps=inputs(s.camp).filter(c=>s.vals[c]&&s.vals[c].pend);ps.forEach(c=>{s.vals[c].pend=false;s.vals[c].orig='qconf'});if(ps.length){commitSave(s);log('aPfConf',s.cid,s.camp,ps.join(', '))}render();renderModal()},
 pfuse:d=>{const s=sub(S.pc,S.camp);const r=quarterRef(s.cid,'2026',d.c);if(!r||r.v==null)return;const o=s.vals[d.c]||{};s.vals[d.c]=Object.assign(ent(d.c,r.v),{orig:'qconf',pf:{rule:r.rule,v:r.v}},o.cm?{cm:o.cm}:{},o.est?{est:true}:{});commitSave(s);log('aPfConf',s.cid,s.camp,`${d.c}: ${fvu(r.v,d.c)}`);render()},
 diron:d=>{const s=sub(S.pc,S.camp);s.vals[d.c]={raw:'',u:CM[d.c].u,v:null,orig:'direct'};S.dirty=true;render();const x=document.getElementById('in-'+d.c);if(x)x.focus({preventScroll:true})},
 diroff:d=>{const s=sub(S.pc,S.camp);const had=s.vals[d.c]&&s.vals[d.c].v!=null;delete s.vals[d.c];
  /* fase 7 (T3): sources marked "not available" by the one-step button of this direct entry go back to empty and pending; those marked by hand are kept */
  const back=Object.keys(s.vals).filter(c=>s.vals[c]&&s.vals[c].na&&s.vals[c].nab===d.c);back.forEach(c=>{const o=s.vals[c];s.vals[c]=Object.assign({raw:'',u:CM[c].u,v:null},o.cm?{cm:o.cm}:{})});
  commitSave(s);if(had)log('aDirOff',s.cid,s.camp,d.c+(back.length?' · '+back.join(', '):''));render()},
 pfundo:d=>{const s=sub(S.pc,S.camp);const e=s&&s.vals[d.c];if(!e||!e.pf||e.orig!=='qconf')return;e.pend=true;e.orig='pend';commitSave(s);log('aPfUndo',s.cid,s.camp,`${d.c}: ${t('pfUndone')}`);document.getElementById('toast').innerHTML='';render()},
 suback:()=>{},
 dirna:d=>{const s=sub(S.pc,S.camp);const el=document.getElementById('dnar-'+d.c);const r=((el&&el.value)||'').trim()||t('dNaDef');const emp=derMissing(s,d.c).filter(m=>m.why==='empty').map(m=>m.c);
  emp.forEach(c=>{const o=s.vals[c]||{};s.vals[c]=Object.assign({na:true,nar:r,raw:'',nab:d.c},o.cm?{cm:o.cm}:{})});if(emp.length){commitSave(s);log('aNaBreak',s.cid,s.camp,`${emp.join(', ')} · ${r}`)}render()},
 dcm:d=>{S.ccode=d.c;S.cfollow=false;S.cmode='this';if(innerWidth<900)S.csheet=true;else S.cpane=true;render()},
 cattab:d=>{S.catTab=d.v;render()},
 rq4:d=>{const v=d.v==='1';if(S.qr.q4!==false===v)return;S.qr.q4=v;if(!v)['gCamp','sCamp','cCamp','camp'].forEach(k=>{if(S[k]==='Q4')S[k]='A26'});ruleChanged(t('ruleQ4',{r:v?t('rqAll'):t('rqNo4')}))},
 rexcdel:d=>{const R=S.qr;if(R.exc[d.v]){delete R.exc[d.v][d.c];ruleChanged(t('ruleExcDel',{c:cn(d.v),d:nm(CM[d.c])}),d.v)}},
 rexcadd:()=>{const X=S.rxd;const R=S.qr;(R.exc[X.co]=R.exc[X.co]||{})[X.c]=X.r;ruleChanged(t('ldRuleExc',{c:cn(X.co),d:nm(CM[X.c]),r:ruleLbl(X.r)}),X.co)}
});
{const dv=A.doval,dr=A.doreo;A.doval=()=>{dv();syncAllPF();render()};A.doreo=()=>{dr();syncAllPF();render()}}
document.addEventListener('change',ev=>{const el=ev.target,f=el.dataset&&el.dataset.f;if(!f)return;
 if(f==='rinst'){const c=el.dataset.c;if(el.value)S.qr.inst[c]=el.value;else delete S.qr.inst[c];ruleChanged(t('ruleInst',{d:nm(CM[c]),r:ruleLbl(el.value)}))}
 else if(f==='rxc'||f==='rxco'||f==='rxr'){S.rxd[{rxc:'c',rxco:'co',rxr:'r'}[f]]=el.value;if(f==='rxc')render()}});
document.addEventListener('input',ev=>{const el=ev.target;if(el.dataset&&el.dataset.f==='dnar'){(S.dnar=S.dnar||{})[el.dataset.c]=el.value}});

/* fase 7 (T5): confirming a prefill by moving on is visible and can be undone */
{const qn0=A.qnext;A.qnext=()=>{const s=sub(S.pc,S.camp);const c=S.qcur;const pe=c&&s&&s.vals[c];let auto=null;
 if(pe&&pe.pend&&editable(s,c)&&(s.state==='Borrador'||s.state==='Devuelto')){pe.pend=false;pe.orig='qconf';S.dirty=true;log('aPfConf',s.cid,s.camp,`${c}: ${fvu(pe.v,c)} · ${t('pfOnNext')}`);auto=c}
 qn0();if(auto)toastUndo(t('pfAuto',{v:fvu(pe.v,auto)}),auto)}}
function toastUndo(msg,code){const el=document.getElementById('toast');el.innerHTML=`<div class="toast tact" role="status"><span>${esc(msg)}</span><button class="lk tundo" data-a="pfundo" data-c="${code}">${t('pfUndo')}</button></div>`;clearTimeout(tt);tt=setTimeout(()=>el.innerHTML='',8000)}
/* fase 7 (T3): derived data of the questionnaire that will have no value because a source is "not available" */
function nullDerived(s){return CAMPS[s.camp].pts.filter(c=>FN[c]&&!isDir(s,c)&&val(s.vals,c)==null).map(c=>({c,m:derMissing(s,c)})).filter(x=>x.m.length&&x.m.every(m=>m.why==='na'))}
document.addEventListener('change',ev=>{const el=ev.target;if(el.dataset&&el.dataset.f==='suback'){S.subAck=el.checked;renderModal()}});
/* fase 7: live refresh only replaces a block whose markup really changed, so a click that blurs a field does not lose its target */
const TPL=document.createElement('template');
function setIfChanged(id,h){const el=document.getElementById(id);if(!el)return;TPL.innerHTML=h;if(TPL.innerHTML!==el.innerHTML)el.innerHTML=h}
