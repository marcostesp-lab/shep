Object.assign(T,{
readsAs:'Se lee como|Read as',unitHint:'La relación se parece al factor {f} entre {u0} y {u}: ¿está el dato en {u}?|The ratio is close to the factor {f} between {u0} and {u}: is the value in {u}?',
zeroWarn:'Cambio desde cero: en {p} el valor fue 0. Añada un comentario que lo explique.|Change from zero: in {p} the value was 0. Add a comment explaining it.',
zeroOk:'Cambio desde cero respecto a {p}, explicado en el comentario.|Change from zero versus {p}, explained in the comment.',
fromZero:'desde 0|from 0',fZero:'Cambio desde cero|Change from zero',
qRef:'Referencia: {how} de 2026 = {v}. Sirve para comprobar la coherencia; no sustituye al dato anual.|Reference: {how} of 2026 = {v}. It is a consistency check; it does not replace the annual value.',qRefOff:'El anual introducido difiere {p}; revise la coherencia.|The annual value entered differs by {p}; check consistency.',qRefOff0:'El anual introducido no coincide; revise la coherencia.|The annual value entered does not match; check consistency.',
nat_flujo:'suma de los cuatro trimestres validados|sum of the four validated quarters',nat_saldo:'valor del cuarto trimestre validado|value of the validated fourth quarter',nat_media:'media de los cuatro trimestres validados|average of the four validated quarters',
pcEx:'Se excluyen {x} datos con error de formato o fuera de rango: la gestora los verá sin valor.|{x} data points with format or range errors are excluded: the manager will see them as empty.',pcExN:'{x} excluidos|{x} excluded',
langL:'Idioma|Language',noSelDl:'No hay participadas seleccionadas: no hay nada que descargar.|No companies selected: nothing to download.',
protoPerm:'En este prototipo todos los datos residen en el navegador y los permisos por rol son de demostración. En la aplicación real se aplican en el servidor.|In this prototype all data lives in the browser and role permissions are for demonstration only. In the real application they are enforced on the server.'
});
const ratioTxt=q=>{const x=q>=1?q:1/q;return new Intl.NumberFormat(loc(),{maximumFractionDigits:x>=100?0:x>=10?0:1}).format(x>=100?Math.round(x/10)*10:x)};
/* M2: unit warning quotes the observed ratio and, when it matches a conversion factor of the dimension, names the likely unit */
function unitHint(code,e,q){const dim=dimOf(code);if(!dim||!e)return '';const cur=e.u||CM[code].u;let best=null;
 Object.keys(DIMS[dim]).forEach(x=>{if(x===cur)return;const f=DIMS[dim][x]/DIMS[dim][cur];const d=Math.abs(Math.log10(q*f));if(d<Math.log10(1.6)&&(!best||d<best.d))best={x,d,f}});
 if(!best)return '';const k=DIMS[dim][cur]/DIMS[dim][best.x];return ' '+t('unitHint',{f:new Intl.NumberFormat(loc(),{maximumFractionDigits:1}).format(k>=1?k:1/k),u:ul(best.x),u0:ul(cur)})}
function msgFor(s,code){const e=s.vals[code];const k=check(s.cid,s.camp,code,e);
 if(k.err)return['m-err',t(k.err)];
 const per=perL(prevPer(s.camp));
 if(k.warn==='unit'){if(hasCm(e))return['m-ok',t('unitOk')];const p=prevVal(s.cid,s.camp,code);return['m-unit',t('unitWarn',{x:ratioTxt(k.ratio),dir:k.ratio>1?t('bigger'):t('smaller'),p:per,pv:fvu(p,code)})+unitHint(code,e,k.ratio)]}
 if(k.warn==='zero')return hasCm(e)?['m-ok',t('zeroOk',{p:per})]:['m-var',t('zeroWarn',{p:per})];
 if(k.warn==='var')return hasCm(e)?['m-ok',t('varOk',{v:pctVar(k.ratio),p:per})]:['m-var',t('varWarn',{v:pctVar(k.ratio),p:per})];
 return['',''] }
/* A1: unambiguous reading of what was typed (narrow spaces for thousands, interface decimal mark) */
function unamb(n){try{return new Intl.NumberFormat(loc(),{maximumFractionDigits:6,useGrouping:true}).formatToParts(n).map(p=>p.type==='group'?' ':p.value).join('')}catch(x){return String(n)}}
function convText(code,e){if(!e||e.na||e.v==null||typeof e.v!=='number'||!Number.isFinite(e.v))return '';const dim=dimOf(code);
 const cur=e.u||CM[code].u;const n=dim?e.v/DIMS[dim][cur]:CM[code].u==='%'?e.v*100:e.v;const u=CM[code].u==='%'?' %':' '+ul(cur);
 const read=hasSep(e.raw)?`${t('readsAs')} <b>${unamb(rnd(n,6))}${esc(u)}</b>`:'';
 if(!dim)return read;const base=CM[code].u;
 if(cur===base)return code==='fin-revenue'&&e.v>=1e6?[read,`${t('stored')} EUR: <b>${new Intl.NumberFormat(loc()).format(e.v)} EUR</b>`].filter(Boolean).join(' · '):read;
 return [read,`${t('equals')} <b>${fnum(e.v,code)} ${ul(base)}</b> · ${t('stored')} ${ul(base)}`].filter(Boolean).join(' · ')}
/* M4: reference from four validated quarters, with a coherence note above 1 % */
function qRefHTML(s,code){return qRuleHTML(s,code)}
const ROLE_L={part:'rPart',gest:'rGest',sfira:'rSfira'};
