const DEBUG=window.__DEBUG===true||/[?&]debug=1(&|$)/.test(location.search);
/* ---------- i18n ---------- */
const T={
proto:'Prototipo|Prototype',fict:'datos ficticios|fictitious data',tour:'Ver recorrido de la demo|View demo walkthrough',reset:'Reiniciar demo|Reset demo',
rPart:'Participada|Portfolio co.',rGest:'Gestora|Manager',rSfira:'Sfira|Sfira',platform:'Plataforma de datos ESG|ESG data platform',
ldData:'{n} datos|{n} data points',ldOpen:'{n} datos · 6 participadas|{n} data points · 6 companies',ldInv:'6 participadas · Microsoft / enlace de un solo uso|6 companies · Microsoft / one-time link',ldRem:'recordatorio n.º {n}|reminder #{n}',ldChg:'{c}: — → {v} kWh|{c}: — → {v} kWh',
Borrador:'Borrador|Draft',Enviado:'Enviado|Submitted',Devuelto:'Devuelto|Returned',Validado:'Validado|Validated',Provisional:'Provisional|Provisional',
env:'Medioambiente|Environment',soc:'Social|Social',gov:'Gobernanza|Governance',gen:'General|General',
flujo:'Flujo|Flow',saldo:'Saldo|Stock',media:'Media|Average',
in:'Introducido|Entered',der:'Derivado|Derived',
num:'Numérico|Numeric',bool:'Sí o no|Yes/no',opt:'Opción|Option',text:'Texto|Text',
yes:'Sí|Yes',no:'No|No',
save:'Guardar borrador|Save draft',submit:'Enviar|Submit',confirmSubmit:'Confirmar envío|Confirm submission',cancel:'Cancelar|Cancel',close:'Cerrar|Close',
comment:'Comentario|Comment',estimate:'Estimado|Estimate',na:'No disponible|Not available',naReason:'Motivo por el que no está disponible|Reason it is not available',

deadline:'Fecha límite|Deadline',

reportUnit:'Unidad informante|Reporting unit',consol:'Consolidado|Consolidated',notReq:'no requerida en esta campaña|not required in this campaign',
linked:'Su usuario está vinculado a {n} participadas.|Your user is linked to {n} portfolio companies.',

dataOf:'{a} de {b} datos|{a} of {b} data points',
partialSeen:'Cierre parcial de la gestora el {d}. Puede seguir editando.|Partial close by the manager on {d}. You can keep editing.',

unsaved:'Cambios sin guardar|Unsaved changes',saved:'Borrador guardado {d}|Draft saved {d}',

lockSentT:'Pendiente de revisión|Awaiting review',

lockValT:'Envío validado|Submission validated',
retT:'Sfira ha devuelto el envío|Sfira returned the submission',

reopenT:'Sfira ha reabierto el envío|Sfira reopened the submission',
reopenP:'Motivo: {r}. Puede modificar cualquier dato y volver a enviar.|Reason: {r}. You can change any data point and resubmit.',
sfiraSays:'Comentario de Sfira|Sfira comment',
pending:'Pendiente de: {c}|Waiting for: {c}',
errNum:'Formato de número no válido. Use coma decimal y punto para los miles (p. ej. 1.234,5); sin espacios, letras ni notación científica.|Invalid number format. Use a decimal point and a comma for thousands (e.g. 1,234.5); no spaces, letters or scientific notation.',errNeg:'El valor no puede ser negativo.|The value cannot be negative.',errPos:'El valor debe ser mayor que cero.|The value must be greater than zero.',errInt:'Introduzca un número entero.|Enter a whole number.',
unitWarn:'Posible error de unidad: el valor es unas {x} veces {dir} que el de {p} ({pv}). Compruebe la unidad elegida (por ejemplo, kWh frente a MWh). Si el dato es correcto, explíquelo en un comentario.|Possible unit error: the value is about {x} times {dir} than {p} ({pv}). Check the unit selected (for example kWh versus MWh). If the value is correct, explain it in a comment.',
bigger:'mayor|larger',smaller:'menor|smaller',
varWarn:'Variación de {v} respecto a {p}, por encima del umbral de ±20 %. Añada un comentario que la explique.|Change of {v} versus {p}, above the ±20% threshold. Add a comment explaining it.',
varOk:'Variación de {v} respecto a {p}, explicada en el comentario.|Change of {v} versus {p}, explained in the comment.',
unitOk:'Posible error de unidad revisado y explicado en el comentario.|Possible unit error reviewed and explained in the comment.',
equals:'equivale a|equals',stored:'se guarda en|stored in',
sumT:'Revisar y enviar|Review and submit',
sumIntro:'Al enviar, el cuestionario queda bloqueado hasta que Sfira lo valide o lo devuelva con comentarios.|Once submitted, the questionnaire is locked until Sfira validates it or returns it with comments.',

blockMissing:'Faltan datos por completar o marcar como no disponibles|Some data points are still empty or not marked as not available',
blockErr:'Hay valores con formato incorrecto|Some values have an invalid format',
blockCm:'Alertas sin comentario|Warnings without a comment',
sumWarns:'Alertas explicadas|Explained warnings',sumEst:'Valores estimados|Estimated values',sumNa:'Marcados como no disponibles|Marked as not available',
readyMsg:'Todo listo para enviar.|Ready to submit.',
blockedMsg:'Resuelva lo anterior para poder enviar.|Resolve the points above to submit.',
toastSaved:'Borrador guardado|Draft saved',toastSent:'Envío realizado|Submission sent',toastFill:'Valores de ejemplo añadidos|Sample values added',

// gestora


allFunds:'Todos los fondos|All funds',companies:'Participadas|Portfolio companies',sent:'Enviados|Submitted',validated:'Validados|Validated',returned:'Devueltos|Returned',
colCo:'Participada|Company',colState:'Estado|Status',colProg:'Progreso|Progress',colLast:'Última actividad|Last activity',colAct:'Acción|Action',
forcePC:'Forzar cierre parcial|Force partial close',viewData:'Ver datos|View data',
noData:'Sin datos|No data',
pcT:'Forzar cierre parcial|Force partial close',
pcP1:'Se tomará una instantánea de los {n} datos introducidos hasta ahora por {c} y se pondrá a disposición de la gestora en tablas, gráficos y exportaciones.|A snapshot of the {n} data points entered so far by {c} will be made available to the manager in tables, charts and exports.',
pcP2:'Los valores aparecerán marcados como provisionales: no están validados por Sfira.|Values will be marked as provisional: they are not validated by Sfira.',
pcP3:'El borrador no se bloquea. La participada puede seguir editando hasta el envío definitivo.|The draft is not locked. The company can keep editing until final submission.',
pcP4:'Cuando Sfira valide el envío, los valores definitivos sustituirán a los provisionales.|When Sfira validates the submission, final values will replace the provisional ones.',
pcEmpty:'Esta participada aún no ha introducido ningún dato; la instantánea estará vacía.|This company has not entered any data yet; the snapshot will be empty.',
pcPrev:'Sustituye al cierre parcial anterior, del {d}.|Replaces the previous partial close of {d}.',
pcDo:'Forzar cierre parcial|Force partial close',pcDone:'Cierre parcial realizado|Partial close done',

campaign:'Campaña|Campaign',fund:'Fondo|Fund',
legendProv:'Valor de un cierre parcial, no validado por Sfira|Value from a partial close, not validated by Sfira',legendVal:'Validado por Sfira|Validated by Sfira',
export:'Exportar a Excel|Export to Excel',
noSnap:'Sin cierre parcial · {p} %|No partial close · {p}%',notInSnap:'sin valor|no value',


noVal:'Sin valor|No value',
expT:'Vista previa de la exportación|Export preview',


expRows:'{n} filas con datos. Las participadas sin cierre parcial ni validación no se exportan.|{n} rows with data. Companies with no partial close or validation are not exported.',
xFund:'Fondo|Fund',xCo:'Participada|Company',xUnit:'Unidad informante|Reporting unit',xPer:'Periodo|Period',xCode:'Código|Code',xName:'Dato|Data point',xVal:'Valor|Value',xU:'Unidad|Unit',xOrig:'Origen|Origin',xSt:'Estado|Status',xPc:'Fecha de cierre parcial|Partial close date',xVd:'Fecha de validación|Validation date',xEst:'Estimado|Estimate',xOv:'Valor original|Original value',
// sfira

all:'Todos|All',review:'Revisar|Review',open:'Abrir|Open',

validate:'Validar envío|Validate submission',returnSub:'Devolver envío|Return submission',reopen:'Reabrir|Reopen',
accept:'Aceptar|Accept',ret:'Devolver|Return',retCm:'Comentario para la participada|Comment for the company',
onlyAlerts:'Solo datos con alertas|Only data points with warnings',
rvDraft:'El envío está en borrador ({p} %). Se puede consultar y forzar un cierre parcial, pero no validar.|The submission is a draft ({p}%). You can view it and force a partial close, but not validate it.',
rvRet:'Devuelto a la participada el {d}. Esperando corrección.|Returned to the company on {d}. Awaiting correction.',
rvVal:'Validado el {d}. Para modificarlo hay que reabrirlo con un motivo.|Validated on {d}. Reopen it with a reason to change it.',
rvSent:'Enviado el {d}. Acepte o devuelva cada dato; los no marcados se aceptan al validar.|Submitted on {d}. Accept or return each data point; unmarked ones are accepted on validation.',
fixed:'Corregido tras devolución|Fixed after return',prevRet:'Comentario anterior|Previous comment',
val:'Valor|Value',participadaCm:'Comentario de la participada|Company comment',
fVar:'Variación|Variation',fUnit:'Posible error de unidad|Possible unit error',fEst:'Estimado|Estimate',fNa:'No disponible|Not available',
reopenT2:'Reabrir envío validado|Reopen validated submission',reopenP2:'El envío volverá a la participada para que lo modifique. Los valores validados pasarán a mostrarse a la gestora como provisionales hasta la nueva validación.|The submission goes back to the company for changes. Validated values will show to the manager as provisional until validated again.',
reopenR:'Motivo de la reapertura (obligatorio)|Reason for reopening (required)',reopenDo:'Reabrir envío|Reopen submission',
valT:'Validar envío|Validate submission',valP:'Los {n} datos pasarán a ser definitivos y sustituirán a los valores provisionales en la vista de la gestora.|The {n} data points become final and replace provisional values in the manager’s view.',
valAuto:'{n} datos sin marcar se aceptarán.|{n} unmarked data points will be accepted.',
retT2:'Devolver envío|Return submission',retP2:'La participada recibirá {n} datos señalados con sus comentarios y podrá corregirlos y volver a enviar.|The company will receive {n} flagged data points with comments and can fix and resubmit them.',
retNeed:'Escriba un comentario en cada dato devuelto.|Write a comment for every returned data point.',
toastVal:'Envío validado|Submission validated',toastRet:'Envío devuelto|Submission returned',toastReo:'Envío reabierto|Submission reopened',

search:'Buscar por código o nombre|Search by code or name',origin:'Origen|Origin',theme:'Tema|Theme',
cCode:'Código|Code',cName:'Dato|Data point',cUnit:'Unidad|Unit',cType:'Tipo|Type',cNat:'Naturaleza|Nature',cAgg:'Agregación|Aggregation',cOrig:'Origen|Origin',cForm:'Fórmula|Formula',cFw:'Marcos|Frameworks',cVal:'Validación|Validation',
catCount:'{n} de {t} datos|{n} of {t} data points',

entries:'{n} entradas|{n} entries',
aOpen:'Campaña abierta|Campaign opened',aInv:'Invitaciones enviadas|Invitations sent',aChange:'Dato modificado|Data point changed',aSave:'Borrador guardado|Draft saved',aSubmit:'Envío realizado|Submission sent',aResubmit:'Envío corregido y reenviado|Submission fixed and resent',
aPC:'Cierre parcial forzado|Partial close forced',aRetDp:'Dato devuelto|Data point returned',aRet:'Envío devuelto|Submission returned',aVal:'Envío validado|Submission validated',aReopen:'Envío reabierto|Submission reopened',
outT:'Fuera de alcance en esta versión|Out of scope in this version',
outP:'cálculo de PIA a nivel de fondo, carga de documentos y evidencias, comparativas entre clientes, cálculo de huella de carbono y paneles personalizados por el usuario.|fund-level PAI calculation, document and evidence upload, cross-client benchmarks, carbon-footprint calculation and user-built dashboards.',
service:'Servicio prestado por Sfira.|Service provided by Sfira.',
access:'Acceso solo por invitación. Inicio de sesión con Microsoft o con un enlace de un solo uso enviado por correo. Un usuario de participada puede estar vinculado a varias participadas.|Access by invitation only. Sign-in with Microsoft or a one-time email link. A portfolio-company user can be linked to several companies.',
instance:'Instancia de Gestora Demo. Cada gestora tiene su propia instancia con su marca.|Gestora Demo instance. Each manager has its own branded instance.',
tourT:'Recorrido de la demo|Demo walkthrough',tourP:'Un mismo estado compartido entre las tres vistas. Siga los pasos para ver el flujo completo.|One shared state across the three views. Follow the steps to see the full flow.',
go:'Ir|Go',
t1:'Completar datos de Industrias Metálicas del Norte, campaña Anual 2026|Fill in data for Industrias Metálicas del Norte, Annual 2026 campaign',
t2:'Ver cómo avanza el progreso, sin valores|See progress move, without values',
t3:'Forzar un cierre parcial y ver los valores provisionales en Datos|Force a partial close and see provisional values under Data',
t4:'Volver y enviar el cuestionario|Go back and submit the questionnaire',
t5:'Devolver un dato con comentario|Return one data point with a comment',
t6:'Corregir el dato y volver a enviar|Fix the data point and resubmit',
t7:'Validar el envío|Validate the submission',
t8:'Ver los valores definitivos|See the final values',
resetDone:'Demo reiniciada|Demo reset',
fy:'Ejercicio|Fiscal year',fyNote:'Ejercicio no natural: {r}. Se etiqueta con el año en que termina.|Non-calendar fiscal year: {r}. Labelled by the year in which it ends.',
consultant:'Consultora|Consultant',
gestUser:'Usuario de gestora|Manager user',partUser:'Usuario de participada|Company user',

quarterNote:'Campaña trimestral: pide un subconjunto de datos.|Quarterly campaign: asks for a subset of data points.',
derived:'Derivado|Derived',formula:'Fórmula|Formula',
q:'datos|data points',


selectCo:'Participada|Company',
rvNoAlerts:'No hay datos con alertas en este envío.|There are no data points with warnings in this submission.',
};
let L='es';
const t=(k,o)=>{let s=(T[k]||k).split('|');s=(L==='en'?s[1]:s[0])??s[0];if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nm=d=>L==='en'?d.en:d.es;

/* ---------- reference data ---------- */
const DIMS={energy:{kWh:.001,MWh:1,GWh:1000,GJ:1/3.6,TJ:1000/3.6},ghg:{kgCO2e:.001,tCO2e:1,ktCO2e:1000},mass:{kg:.001,t:1,kt:1000},eur:{EUR:1,kEUR:1000,MEUR:1e6}};
const dimOf=c=>({MWh:'energy',tCO2e:'ghg',t:'mass',EUR:'eur'})[CM[c].u]||null;
const ULBL={kEUR:'miles EUR|k EUR',MEUR:'M EUR|EUR m','número':'número|number','EUR/hora':'EUR/hora|EUR/hour','sí/no':'sí/no|yes/no','sección NACE':'sección NACE|NACE section','opción':'opción|option','texto':'texto|text','puntuación':'puntuación|score','días':'días|days','opción múltiple':'opción múltiple|multiple choice'};
const ul=u=>ULBL[u]?t(ULBL[u]):u;
const FN={
'env-ghg-total':[['env-ghg-scope1','env-ghg-scope2-market','env-ghg-scope3'],(a,b,c)=>a+b+c],
'env-ghg-intensity-revenue':[['env-ghg-total','fin-revenue'],(g,r)=>r>0?g/(r/1e6):null],
'env-energy-consumption-total':[['env-energy-consumption-nonrenewable','env-energy-consumption-renewable'],(a,b)=>a+b],
'env-energy-consumption-nonrenewable-share':[['env-energy-consumption-nonrenewable','env-energy-consumption-total'],(a,x)=>x>0?a/x:null],
'soc-pay-gap-unadjusted':[['soc-pay-hourly-male','soc-pay-hourly-female'],(m,f)=>m>0?(m-f)/m:null],
'gov-board-female-share':[['gov-board-female','gov-board-male'],(f,m)=>(f+m)>0?f/(f+m):null],
'env-energy-consumption-renewable-share':[['env-energy-consumption-renewable','env-energy-consumption-total'],(a,x)=>x>0?a/x:null],
'soc-turnover-rate':[['soc-turnover-fte','org-employees-fte-average'],(a,b)=>b>0?a/b:null],
'soc-hires-net-total':[['org-employees-fte','prev:org-employees-fte'],(a,b)=>a-b],
'soc-hires-net-organic':[['soc-hires-net-total','soc-fte-change-ma'],(a,b)=>a-b],
'env-energy-intensity-revenue':[['env-energy-consumption-total','fin-revenue'],(e,r)=>r>0?(e/1000)/(r/1e6):null],
'gov-board-total':[['gov-board-female','gov-board-male'],(f,m)=>f+m],
'env-waste-hazardous-total':[['env-waste-hazardous','env-waste-radioactive'],(a,b)=>a+b],
'env-energy-production-nonrenewable-share':[['env-energy-production-nonrenewable','env-energy-production-renewable'],(a,b)=>(a+b)>0?a/(a+b):null]};
/* M4 + fase 5: annual value derived from quarters, by closing rule (sum | last | avg | report). Pure. The old nature names are accepted. */
const NAT_RULE={flujo:'sum',saldo:'last',media:'avg'};
function deriveAnnual(rule,qs){rule=NAT_RULE[rule]||rule;if(!Array.isArray(qs)||qs.length!==4)return null;const ok=v=>typeof v==='number'&&Number.isFinite(v);
 /* fase 6: yes/no flow data: yes if any validated quarter said yes; no only when the four quarters said no */
 if(rule==='any'){if(qs.some(v=>v===true))return true;return qs.every(v=>v===false)?false:null}
 if(rule==='last')return ok(qs[3])?qs[3]:null;
 if(rule==='sum'||rule==='avg'){if(!qs.every(ok))return null;const s=qs.reduce((a,b)=>a+b,0);return rule==='sum'?s:s/4}
 return null}
/* effective closing rule: the most specific of catalogue default, instance setting and company exception; without a requested T4 it is always "report". Pure. */
function resolveRule(def,inst,exc,q4){if(q4===false)return{rule:'report',src:'noq4'};if(exc)return{rule:exc,src:'exc'};if(inst)return{rule:inst,src:'inst'};return{rule:def,src:'cat'}}
/* fase 6: default rule from nature AND type: % flows are reported again, yes/no flows use "any", stocks of any type use "last"; derived data have none (formula) */
function defRule(code){const d=CM[code];if(FN[code]||d.o==='der')return 'formula';
 if(d.t==='num'){if(d.nat==='flujo')return d.u==='%'?'report':'sum';if(d.nat==='saldo')return 'last';if(d.nat==='media')return 'avg';return 'report'}
 if(d.nat==='saldo')return 'last';if(d.t==='bool'&&d.nat==='flujo')return 'any';return 'report'}
const rulesFor=code=>{const d=CM[code];return FN[code]||d.o==='der'?[]:d.t==='num'?['sum','last','avg','report']:d.t==='bool'?['any','last','report']:['last','report']};
function effRule(cid,code){const R=(typeof S!=='undefined'&&S&&S.qr)||{q4:true,inst:{},exc:{}};const r=resolveRule(defRule(code),R.inst[code],R.exc[cid]&&R.exc[cid][code],R.q4);r.def=defRule(code);return r}
function quarterRef(cid,year,code){const d=CM[code];if(!d||(d.t!=='num'&&d.t!=='bool')||FN[code])return null;
 const qv=['T1','T2','T3'].map(q=>{const h=H[cid]&&H[cid][q+' '+year];const v=h?h[code]:null;return typeof v==='number'||typeof v==='boolean'?v:null});
 /* fase 7 (T4): a hidden Q4 campaign is never used, not even for references */
 const s4=qOn()?sub(cid,'Q4'):null;const v4=s4&&s4.state==='Validado'&&CAMPS.Q4.per==='T4 '+year?val(s4.vals,code):null;qv.push(typeof v4==='number'||typeof v4==='boolean'?v4:null);
 const have=qv.filter(v=>v!=null).length;if(!have)return null;const R=effRule(cid,code);
 /* fase 7 (T1): one cumulative of ALL validated and usable quarters; the reference and the plausibility check both read it */
 const idx=qv.map((v,i)=>v!=null?i:-1).filter(i=>i>=0);const num=d.t==='num';
 const cum=num?qv.filter(v=>v!=null).reduce((a,b)=>a+b,0):null;const li=idx[idx.length-1];
 return{qs:qv,have,idx,nat:d.nat,t:d.t,rule:R.rule,src:R.src,def:R.def,v:R.rule==='report'?null:deriveAnnual(R.rule,qv),cum,
  last:qv[li],lastQ:'T'+(li+1),mean:num?cum/have:null}}
const OPTS={
'org-nace-section':[['A','Agricultura, ganadería, silvicultura y pesca','Agriculture, forestry and fishing'],['B','Industrias extractivas','Mining and quarrying'],['C','Industria manufacturera','Manufacturing'],['D','Suministro de energía eléctrica, gas, vapor y aire acondicionado','Electricity, gas, steam and air conditioning supply'],['E','Suministro de agua, saneamiento y gestión de residuos','Water supply, sewerage and waste management'],['F','Construcción','Construction'],['G','Comercio al por mayor y al por menor','Wholesale and retail trade'],['H','Transporte y almacenamiento','Transportation and storage'],['I','Hostelería','Accommodation and food service'],['J','Información y comunicaciones','Information and communication'],['K','Actividades financieras y de seguros','Financial and insurance activities'],['L','Actividades inmobiliarias','Real estate activities'],['M','Actividades profesionales, científicas y técnicas','Professional, scientific and technical activities'],['N','Actividades administrativas y servicios auxiliares','Administrative and support services'],['Q','Actividades sanitarias y de servicios sociales','Human health and social work']],
'env-decarb-strategy':[['no','No','No'],['si','Sí, sin supervisión del consejo','Yes, without board oversight'],['si-c','Sí, con supervisión del consejo','Yes, with board oversight']],
'gov-cyber-testing':[['ninguna','Ninguna','None'],['analisis','Análisis de vulnerabilidades programados','Scheduled vulnerability scans'],['intrusion','Pruebas de intrusión','Penetration testing'],['sdlc','Pruebas de seguridad en el ciclo de desarrollo','Security testing in the development cycle']]};
const MULTI=new Set(['gov-cyber-testing']);const cyArr=v=>v==='varias'?['analisis','intrusion']:[v];
const THEME=c=>c.startsWith('env')?'env':c.startsWith('soc')?'soc':c.startsWith('gov')?'gov':'gen';
const TH_L={env:'E',soc:'S',gov:'G',gen:'—'};
/* fase 7 (T2): accepted range of a direct entry, per derived data point, in stored units (shares as fractions) — the catalogue validation of each formula */
const DRANGE={'env-ghg-total':{min:0},'env-energy-consumption-total':{min:0},'env-waste-hazardous-total':{min:0},'gov-board-total':{min:0,int:true},
 'soc-pay-gap-unadjusted':{min:-1,max:1,err:'errPct2'},'gov-board-female-share':{min:0,max:1,err:'errPct'},'env-energy-consumption-nonrenewable-share':{min:0,max:1,err:'errPct'},'env-energy-consumption-renewable-share':{min:0,max:1,err:'errPct'},
 'env-energy-production-nonrenewable-share':{min:0,max:1,err:'errPct'},'soc-turnover-rate':{min:0},'soc-hires-net-total':{},'soc-hires-net-organic':{},'env-ghg-intensity-revenue':{min:0},'env-energy-intensity-revenue':{min:0}};
const RULES={'soc-pay-hourly-male':'pos','soc-pay-hourly-female':'pos','gov-board-female':'int','gov-board-male':'int','soc-injuries':'int','gov-csuite-total':'int','gov-csuite-female':'int','soc-fte-change-ma':'any','soc-hires-net-total':'any','soc-hires-net-organic':'any'};
const fwTags=c=>{const d=CM[c],o=[];if(d.pia)o.push((L==='en'?'SFDR PAI ':'SFDR PIA ')+d.pia);if(d.edci)o.push('EDCI');return o};

const A_PTS=['fin-revenue','org-nace-section','org-employees-fte','org-employees-fte-average',
'env-ghg-scope1','env-ghg-scope2-market','env-ghg-scope3','env-ghg-total','env-ghg-intensity-revenue','env-energy-consumption-nonrenewable','env-energy-consumption-renewable','env-energy-consumption-total','env-energy-consumption-nonrenewable-share','env-energy-consumption-renewable-share','env-energy-production-nonrenewable','env-energy-production-renewable','env-energy-production-nonrenewable-share','env-waste-hazardous','env-waste-radioactive','env-waste-hazardous-total','env-water-emissions','env-fossil-active','env-decarb-strategy',
'soc-pay-hourly-male','soc-pay-hourly-female','soc-pay-gap-unadjusted','soc-fte-change-ma','soc-hires-net-total','soc-hires-net-organic','soc-turnover-fte','soc-turnover-rate','soc-injuries','soc-days-lost-injury','soc-survey-regular','soc-satisfaction-method',
'gov-board-female','gov-board-male','gov-board-female-share','gov-csuite-total','gov-csuite-female','gov-ungc-violations','gov-ungc-policy','gov-grievance-mechanism','gov-cyber-testing'];
const Q_PTS=['fin-revenue','org-employees-fte','org-employees-fte-average','env-energy-consumption-nonrenewable','env-energy-consumption-renewable','env-energy-consumption-total','env-energy-consumption-nonrenewable-share','soc-injuries','gov-ungc-violations'];
const CAMPS={
A26:{id:'A26',n:'Anual 2026|Annual 2026',per:'2026',hist:['2023','2024','2025'],due:new Date(2027,2,31),pts:A_PTS,type:'a'},
Q4:{id:'Q4',n:'T4 2026|Q4 2026',per:'T4 2026',hist:['T1 2026','T2 2026','T3 2026'],due:new Date(2027,0,31),pts:Q_PTS,type:'q'}};
/* fase 6: without a requested Q4 the quarterly campaign is not offered anywhere (its data are kept) */
const qOn=()=>!(typeof S!=='undefined'&&S&&S.qr&&S.qr.q4===false);const actC=()=>Object.keys(CAMPS).filter(k=>k!=='Q4'||qOn());
const perL=p=>L==='en'?p.replace(/^T(\d)/,'Q$1'):p;
const inputs=camp=>CAMPS[camp].pts.filter(c=>!FN[c]);
const FUNDS={F1:'Fondo I',F2:'Fondo II'};
const CO=[
{id:'c1',n:'Industrias Metálicas del Norte',s:'Transformados metálicos|Metal processing',f:['F1','F2'],u:'Lucía Herrera',units:['Filial Portugal','Planta Valladolid']},
{id:'c2',n:'Logística Atlántica',s:'Transporte y almacenaje|Transport and warehousing',f:['F1'],u:'Marta Gil',units:['Plataforma Zaragoza']},
{id:'c3',n:'Clínicas Dentales Levante',s:'Servicios sanitarios|Healthcare services',f:['F1'],u:'Lucía Herrera',units:['Red de clínicas Murcia']},
{id:'c4',n:'Software de Gestión Ibérica',s:'Software empresarial|Business software',f:['F2'],u:'Pablo Méndez',units:['Filial Lisboa']},
{id:'c5',n:'Alimentación Sierra Sur',s:'Alimentación y bebidas|Food and beverages',f:['F2'],u:'Raúl Prieto',units:['Planta Jaén','Planta Córdoba'],fy:'jul 2025 – jun 2026|Jul 2025 – Jun 2026'},
{id:'c6',n:'Envases Técnicos Mediterráneo',s:'Envases industriales|Industrial packaging',f:['F1'],u:'Sergio Navas',units:['Planta Valencia']}];
const COM={};CO.forEach(c=>COM[c.id]=c);
const USERS={part:{n:'Lucía Herrera',cos:['c1','c3']},gest:{n:'Javier Ortega'},sfira:{n:'Elena Vidal'}};

/* ---------- fictitious history ---------- */
const B={
c1:{rev:81.2e6,s1:3760,s2:2540,s3:40100,nr:20300,r:6400,w:305,fte:412,pm:19.6,pf:17.3,bf:2,bm:5,inj:11,nace:'C',dec:'si',sat:'eNPS anual',tr:.11,dl:16,wa:1.1,cs:7,cf:2,sv:0,up:1,gr:0,cy:'analisis'},
c2:{rev:124e6,s1:18200,s2:880,s3:21700,nr:73500,r:3050,w:44,fte:948,pm:16.3,pf:15.0,bf:1,bm:6,inj:23,nace:'H',dec:'si-c',sat:'Encuesta de clima bienal, escala 1–10',tr:.19,dl:21,wa:.05,cs:8,cf:1,sv:2,up:0,gr:0,cy:'varias'},
c3:{rev:57.5e6,s1:205,s2:470,s3:5150,nr:2080,r:1870,w:12.2,fte:636,pm:18.8,pf:16.1,bf:3,bm:4,inj:4,nace:'Q',dec:'no',sat:'eNPS semestral',tr:.14,dl:9,wa:.02,cs:6,cf:3,sv:0,up:2,gr:1,cy:'ninguna'},
c4:{rev:36.4e6,s1:34,s2:118,s3:2870,nr:375,r:1240,w:.8,fte:287,pm:31.4,pf:27.6,bf:2,bm:5,inj:1,nace:'J',dec:'si',sat:'eNPS trimestral',tr:.09,dl:5,wa:0,cs:6,cf:2,sv:0,up:0,gr:0,cy:'varias'},
c5:{rev:209e6,s1:9700,s2:5350,s3:95200,nr:47600,r:8900,w:138,fte:1142,pm:15.6,pf:14.1,bf:2,bm:7,inj:31,nace:'C',dec:'si',sat:'',tr:.16,dl:14,wa:3.2,cs:9,cf:2,sv:9,up:2,gr:0,cy:'analisis'},
c6:{rev:68.3e6,s1:6050,s2:3270,s3:37700,nr:32700,r:4150,w:218,fte:377,pm:18.0,pf:15.8,bf:1,bm:5,inj:9,nace:'C',dec:'no',sat:'Encuesta de clima anual',tr:.12,dl:18,wa:.8,cs:6,cf:1,sv:1,up:9,gr:2,cy:'ninguna'}};
const K={'fin-revenue':['rev',1.06,-3],'env-ghg-scope1':['s1',.965,0],'env-ghg-scope2-market':['s2',.93,0],'env-ghg-scope3':['s3',.985,0],'env-energy-consumption-nonrenewable':['nr',.97,0],'env-energy-consumption-renewable':['r',1.12,0],'env-waste-hazardous':['w',.98,1],'org-employees-fte':['fte',1.035,0],'soc-pay-hourly-male':['pm',1.03,2],'soc-pay-hourly-female':['pf',1.045,2],'soc-injuries':['inj',1,0]};
function noise(s){let h=7;for(const ch of s)h=(h*31+ch.charCodeAt(0))|0;return((h>>>0)%1000)/500-1}
const rnd=(v,d)=>{if(d<0){const p=10**-d;return Math.round(v/p)*p}const p=10**d;return Math.round(v*p)/p};
function yearVals(cid,i){const b=B[cid],o={};
 for(const c in K){const [k,g,d]=K[c];let v=b[k]*g**(i-2)*(1+.035*noise(cid+c+i));if(c==='soc-injuries')v=Math.max(0,Math.round(b.inj+3*noise(cid+c+i)*(i-2)/2));o[c]=rnd(v,d)}
 o['gov-board-female']=b.bf-(i===0&&b.bf>1?1:0);o['gov-board-male']=b.bm+(i===0?1:0);
 o['org-nace-section']=b.nace;o['env-fossil-active']=false;o['gov-ungc-violations']=false;
 o['env-decarb-strategy']=i===0&&b.dec!=='no'?'no':b.dec;o['soc-satisfaction-method']=b.sat||null;
 const fa=rnd(o['org-employees-fte']*(.985+.01*noise(cid+'fa'+i)),0);o['org-employees-fte-average']=fa;
 o['soc-fte-change-ma']=(cid==='c2'&&i===2)?35:(cid==='c5'&&i===1)?60:(cid==='c1'&&i===3)?18:0;
 o['soc-turnover-fte']=Math.round(fa*b.tr*(1+.12*noise(cid+'tr'+i)));
 o['soc-days-lost-injury']=Math.round(o['soc-injuries']*b.dl*(1+.15*noise(cid+'dl'+i)));
 o['env-water-emissions']=rnd(b.wa*.97**(i-2)*(1+.05*noise(cid+'wa'+i)),2);
 o['soc-survey-regular']=i>=b.sv;o['gov-ungc-policy']=i>=b.up;o['gov-grievance-mechanism']=i>=b.gr;
 o['gov-csuite-total']=b.cs;o['gov-csuite-female']=Math.max(0,b.cf-(i<1&&b.cf>1?1:0)+(cid==='c6'&&i>=3?1:0));
 o['gov-cyber-testing']=cyArr(b.cy==='ninguna'&&cid==='c3'&&i>=2?'analisis':b.cy);
 if(cid==='c6'&&i===1)o['gov-ungc-violations']=true;
 /* fase 5: new inputs, from their own hashes (the values above do not change). Own production only at c5 (solar + gas cogeneration) and c6 (solar since 2024). */
 o['env-waste-radioactive']=0;
 o['env-energy-production-renewable']=cid==='c5'?rnd(2350*1.04**(i-2)*(1+.03*noise(cid+'prr'+i)),0):cid==='c6'?(i>=1?rnd(880*(1+.03*noise(cid+'prr'+i)),0):0):0;
 o['env-energy-production-nonrenewable']=cid==='c5'?rnd(5200*.98**(i-2)*(1+.03*noise(cid+'prn'+i)),0):0;
 return o}
const H={},Y26={};
function setPrev(o,p){if(o)Object.defineProperty(o,'__prev',{value:p,enumerable:false,configurable:true,writable:true});return o}
const linkP=(o,cid,camp)=>camp==='A26'?setPrev(o,H[cid]['2025']):o;
CO.forEach(c=>{H[c.id]={};H[c.id]['2022']=yearVals(c.id,-1);['2023','2024','2025'].forEach((y,i)=>{H[c.id][y]=yearVals(c.id,i);setPrev(H[c.id][y],H[c.id][String(2022+i)])});Y26[c.id]=yearVals(c.id,3);
 ['T1 2026','T2 2026','T3 2026'].forEach((q,i)=>{const y=Y26[c.id],o={};
  ['fin-revenue','env-energy-consumption-nonrenewable','env-energy-consumption-renewable'].forEach(k=>o[k]=rnd(y[k]/4*(1+.06*noise(c.id+k+q)),k==='fin-revenue'?-3:0));
  o['org-employees-fte']=rnd(y['org-employees-fte']*(1+.015*noise(c.id+q)),0);o['org-employees-fte-average']=rnd(y['org-employees-fte-average']*(1+.012*noise(c.id+'fa'+q)),0);o['soc-injuries']=Math.max(0,Math.round(y['soc-injuries']/4+noise(c.id+'i'+q)));o['gov-ungc-violations']=c.id==='c1'&&q==='T2 2026';H[c.id][q]=o})});

/* ---------- values ---------- */
function val(vals,code,prev){
 if(!vals)return null;if(prev===undefined)prev=vals.__prev;
 if(FN[code]){const de=vals[code];if(de&&typeof de==='object'&&de.orig==='direct'&&de.v!=null)return de.v;const [d,f]=FN[code];const a=d.map(x=>x.startsWith('prev:')?val(prev,x.slice(5),null):val(vals,x,prev));return a.some(x=>x==null||Number.isNaN(x))?null:f(...a)}
 const e=vals[code];if(e==null)return null;if(typeof e!=='object')return e;if(e.na||e.pend)return null;return e.v??null}
/* N1: a number written back into an input keeps its full precision (only binary noise is removed), in the given language, without grouping */
const plainNum=n=>{let x=String(+Number(n).toPrecision(15));if(/e/i.test(x))x=Number(n).toFixed(20).replace(/0+$/,'').replace(/\.$/,'');return x};
const toRaw=(n,lang)=>{const x=plainNum(n);return (lang||'es')==='en'?x:x.replace('.',',')};
function ent(code,v,unit,extra){const dim=dimOf(code);if(!dim||typeof v!=='number')return Object.assign({raw:typeof v==='number'?toRaw(v):'',u:CM[code].u,v},extra||{});
 const u=unit||CM[code].u;return Object.assign({raw:toRaw(v/DIMS[dim][u]),u,v:rnd(v,6)},extra||{})}
/* one strict parser, tied to the interface language: ES 1.234,5 · EN 1,234.5. Anything else is NaN (format error). */
function parseNum(s,lang){s=String(s??'').trim();if(!s)return null;const lg=lang||L;
 const dec=lg==='en'?'.':',',grp=lg==='en'?',':'.';
 if(!/^[-+]?[0-9.,]+$/.test(s))return NaN;
 /* N4: a lone leading or trailing decimal mark (".5", "5.", and in ES ",5", "5,") is unambiguous */
 const lone=s.match(/^([-+]?)(\d*)[.,](\d*)$/);if(lone&&(lone[2]===''||lone[3]==='')&&(lone[2]+lone[3])!==''&&(s.includes(dec)||/\./.test(s))){const n=Number((lone[1]==='-'?'-':'')+(lone[2]||'0')+'.'+(lone[3]||'0'));return Number.isFinite(n)?n:NaN}
 const re=lg==='en'?/^([-+]?)(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d+))?$/:/^([-+]?)(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?$/;const m=s.match(re);if(!m)return NaN;
 const n=Number((m[1]==='-'?'-':'')+m[2].split(grp).join('')+(m[3]!=null?'.'+m[3]:''));return Number.isFinite(n)?n:NaN}
const hasSep=s=>/[.,]/.test(String(s??''));
const loc=()=>L==='en'?'en-GB':'es-ES';
function fnum(v,code){if(v==null||Number.isNaN(v))return '—';const u=code?CM[code].u:'';
 if(u==='%')return new Intl.NumberFormat(loc(),{maximumFractionDigits:1,minimumFractionDigits:1}).format(v*100)+' %';
 const a=Math.abs(v);const d=a>=1000?0:a>=100?1:a>=10?1:2;
 const md=u==='EUR/hora'?2:(u==='número'||u==='FTE'&&a>=100)?0:d;
 return new Intl.NumberFormat(loc(),{maximumFractionDigits:md,useGrouping:"always"}).format(v)}
function fv(v,code){const d=CM[code];if(v==null)return '—';
 if(d.t==='bool')return v?t('yes'):t('no');
 if(Array.isArray(v))return v.length?v.map(k=>{const o=(OPTS[code]||[]).find(x=>x[0]===k);return o?(L==='en'?o[2]:o[1]):k}).join(', '):'—';
 if(d.t==='opt'){const o=(OPTS[code]||[]).find(x=>x[0]===v);return o?(code==='org-nace-section'?o[0]+' · ':'')+(L==='en'?o[2]:o[1]):v}
 if(d.t==='text')return v;
 if(code==='fin-revenue'&&Math.abs(v)>=1e6)return new Intl.NumberFormat(loc(),{maximumFractionDigits:1}).format(v/1e6)+' '+ul('MEUR');
 return fnum(v,code)}
const fvu=(v,code)=>{const d=CM[code];if(v==null)return '—';const s=fv(v,code);if(d.t!=='num'||d.u==='%'||d.u==='número'||code==='fin-revenue'&&Math.abs(v)>=1e6)return s;return s+' '+ul(d.u)};
const fd=d=>d?new Intl.DateTimeFormat(loc(),{day:'2-digit',month:'2-digit',year:'numeric'}).format(d):'';
const fdt=d=>d?new Intl.DateTimeFormat(loc(),{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(d):'';
const D=(y,m,d,h,mi)=>new Date(y,m-1,d,h||9,mi||0);

/* ---------- state ---------- */
const C3ORIG=[['fin-revenue','qconf'],['env-energy-consumption-nonrenewable','qconf'],['env-energy-consumption-renewable','qcorr','El anual incluye la regularización de las lecturas de contador de diciembre; el T4 se informó con una estimación.'],['org-employees-fte','qconf'],['org-employees-fte-average','qconf'],['soc-injuries','qconf']];
let S,LOG;
function seed(){
 LOG=[];const subs={};
 const mk=(cid,camp,state,vals,x)=>subs[cid+'|'+camp]=Object.assign({cid,camp,state,vals,ret:{},dec:{},rdraft:{},pc:null,fixed:{},prevRet:{},sentAt:null,valAt:null,retAt:null,reopen:null,savedAt:null},x||{});
 const y=Y26;
 const full=(cid,pts,over)=>{const o={};pts.filter(c=>!FN[c]).forEach(c=>{const v=y[cid][c];o[c]=v==null?{na:true,nar:'',raw:''}:ent(c,v)});return Object.assign(o,over||{})};
 // c1 draft ~ half done
 mk('c1','A26','Borrador',{'fin-revenue':ent('fin-revenue',rnd(y.c1['fin-revenue'],-5),'MEUR'),'org-nace-section':ent('org-nace-section','C'),
  'env-ghg-scope1':ent('env-ghg-scope1',y.c1['env-ghg-scope1']),'env-ghg-scope2-market':ent('env-ghg-scope2-market',y.c1['env-ghg-scope2-market']),
  'env-energy-consumption-nonrenewable':ent('env-energy-consumption-nonrenewable',y.c1['env-energy-consumption-nonrenewable'],'kWh'),
  'env-fossil-active':ent('env-fossil-active',false),'gov-board-female':ent('gov-board-female',2),'gov-board-male':ent('gov-board-male',5)},{savedAt:D(2026,12,10,17,42)});
 mk('c2','A26','Enviado',full('c2',A_PTS,{'env-ghg-scope1':ent('env-ghg-scope1',rnd(y.c2['env-ghg-scope1']*1.38,0),null,{cm:'Incorporación de 40 cabezas tractoras diésel a la flota propia en marzo de 2026.'}),
  'env-ghg-scope3':ent('env-ghg-scope3',y.c2['env-ghg-scope3'],null,{est:true,cm:'Estimación por el método de gasto a partir de las compras del ejercicio.'}),
  'env-energy-consumption-nonrenewable':ent('env-energy-consumption-nonrenewable',y.c2['env-energy-consumption-nonrenewable'],'GJ')}),{sentAt:D(2026,11,25,12,5)});subs['c2|A26'].pc={date:D(2026,11,20,18,30),by:'Javier Ortega',vals:JSON.parse(JSON.stringify(subs['c2|A26'].vals))};delete subs['c2|A26'].pc.vals['env-ghg-scope3'];delete subs['c2|A26'].pc.vals['soc-injuries'];
 {const v=subs['c2|A26'].vals;const tot=rnd(y.c2['env-ghg-scope1']*1.38+y.c2['env-ghg-scope2-market']+y.c2['env-ghg-scope3'],-2);
  v['env-ghg-scope3']={na:true,nar:'Solo se dispone del total.',raw:''};
  v['env-ghg-total']=Object.assign(ent('env-ghg-total',tot),{orig:'direct',cm:'Total calculado por la consultora de carbono; no facilita el desglose del alcance 3.'});
  v['soc-injuries']=ent('soc-injuries',15,null,{cm:'Dato tomado del registro de la mutua a 31/12.'})}
 mk('c3','A26','Devuelto',full('c3',A_PTS,{'env-waste-hazardous':{raw:'12400',u:'t',v:12400,cm:'Dato facilitado por el gestor de residuos autorizado.'},'soc-pay-hourly-female':ent('soc-pay-hourly-female',y.c3['soc-pay-hourly-female'],null,{est:true}),'soc-injuries':ent('soc-injuries',y.c3['soc-injuries'],null,{cm:'Menos accidentes tras el plan de prevención en clínicas.'}),'soc-days-lost-injury':ent('soc-days-lost-injury',y.c3['soc-days-lost-injury'],null,{cm:'Baja coherente con la reducción de accidentes.'})}),
  {sentAt:D(2026,11,27,10,20),retAt:D(2026,12,4,16,10),ret:{'env-waste-hazardous':'El valor es unas 1.000 veces el de 2025. Parece que el dato del gestor está en kg y se ha introducido como t. Revise la unidad.'},dec:{}});C3ORIG.forEach(([c,o,cm])=>{const e=subs['c3|A26'].vals[c];e.orig=o;if(cm)e.cm=cm});subs['c3|A26'].pc={date:D(2026,11,28,9,5),by:'Javier Ortega',vals:JSON.parse(JSON.stringify(subs['c3|A26'].vals))};
 mk('c4','A26','Validado',full('c4',A_PTS,{'soc-injuries':ent('soc-injuries',y.c4['soc-injuries'],null,{cm:'Dos accidentes in itinere más que en 2025; ninguno grave.'}),'soc-days-lost-injury':ent('soc-days-lost-injury',y.c4['soc-days-lost-injury'],null,{cm:'Una baja larga explica la subida.'})}),{sentAt:D(2026,11,18,9,30),valAt:D(2026,12,2,11,15)});
 const c5=full('c5',A_PTS,{'soc-satisfaction-method':{na:true,nar:'La empresa no mide todavía la satisfacción de los empleados.',raw:''}});
 ['env-ghg-scope3','soc-injuries','gov-ungc-violations','soc-pay-hourly-male'].forEach(c=>delete c5[c]);
 const snap={};['fin-revenue','org-nace-section','org-employees-fte','env-ghg-scope1','env-ghg-scope2-market','env-energy-consumption-nonrenewable','env-energy-consumption-renewable','env-waste-hazardous','env-fossil-active','gov-board-female','gov-board-male'].forEach(c=>snap[c]=Object.assign({},c5[c]));
 snap['env-ghg-scope1']=ent('env-ghg-scope1',rnd(y.c5['env-ghg-scope1']*.97,0));
 mk('c5','A26','Borrador',c5,{pc:{date:D(2026,12,1,10,40),by:'Javier Ortega',vals:snap},savedAt:D(2026,12,11,13,2)});
 mk('c6','A26','Borrador',{});
 const q=(cid)=>{const o={};const yy=Y26[cid];['fin-revenue','env-energy-consumption-nonrenewable','env-energy-consumption-renewable'].forEach(k=>o[k]=ent(k,rnd(yy[k]/4,k==='fin-revenue'?-3:0)));o['org-employees-fte']=ent('org-employees-fte',yy['org-employees-fte']);o['org-employees-fte-average']=ent('org-employees-fte-average',yy['org-employees-fte-average']);o['soc-injuries']=ent('soc-injuries',Math.round(yy['soc-injuries']/4));o['gov-ungc-violations']=ent('gov-ungc-violations',false);return o};
 {const y=Y26.c1,h=k=>['T1 2026','T2 2026','T3 2026'].reduce((a,q)=>a+H.c1[q][k],0),o={};
  ['fin-revenue','env-energy-consumption-nonrenewable','env-energy-consumption-renewable'].forEach(k=>o[k]=ent(k,rnd(y[k]-h(k),k==='fin-revenue'?-3:0)));
  o['org-employees-fte']=ent('org-employees-fte',y['org-employees-fte']);o['org-employees-fte-average']=ent('org-employees-fte-average',4*y['org-employees-fte-average']-h('org-employees-fte-average'));o['soc-injuries']=ent('soc-injuries',Math.max(0,y['soc-injuries']-h('soc-injuries')));o['gov-ungc-violations']=ent('gov-ungc-violations',false);
  mk('c1','Q4','Validado',o,{sentAt:D(2026,12,11,9,40),valAt:D(2026,12,12,17,5)})}
 const q2=q('c2');delete q2['org-employees-fte'];delete q2['soc-injuries'];mk('c2','Q4','Borrador',q2);
 {const y=Y26.c3,h=k=>['T1 2026','T2 2026','T3 2026'].reduce((a,q)=>a+H.c3[q][k],0),o={};
  ['fin-revenue','env-energy-consumption-nonrenewable'].forEach(k=>o[k]=ent(k,rnd(y[k]-h(k),k==='fin-revenue'?-3:0)));
  o['env-energy-consumption-renewable']=ent('env-energy-consumption-renewable',rnd(y['env-energy-consumption-renewable']-h('env-energy-consumption-renewable')+y['env-energy-consumption-renewable']*.06,0));
  o['org-employees-fte']=ent('org-employees-fte',y['org-employees-fte']);o['org-employees-fte-average']=ent('org-employees-fte-average',4*y['org-employees-fte-average']-h('org-employees-fte-average'));o['soc-injuries']=ent('soc-injuries',Math.max(0,y['soc-injuries']-h('soc-injuries')));o['gov-ungc-violations']=ent('gov-ungc-violations',false);
  mk('c3','Q4','Validado',o,{sentAt:D(2026,12,13,10,0),valAt:D(2026,12,14,12,30)})}mk('c4','Q4','Enviado',q('c4'),{sentAt:D(2026,12,12,8,50)});mk('c5','Q4','Borrador',{});mk('c6','Q4','Borrador',{});
 Object.values(subs).forEach(x=>{linkP(x.vals,x.cid,x.camp);if(x.pc)linkP(x.pc.vals,x.cid,x.camp);x.saved=cloneVals(x.vals,x.cid,x.camp)});
 const nIn=k=>inputs(k).length,nPc=k=>inputs('A26').filter(c=>isDone(subs[k+'|A26'].pc.vals[c])).length;
 S={role:'part',view:{part:'home',gest:'port',sfira:'queue'},pc:'c1',camp:'A26',unit:'consol',gFund:'all',gDFund:'F1',gCamp:'A26',gDp:'env-ghg-total',gCo:'c1',sQ:'Enviado',sCamp:'A26',sSub:null,onlyAlerts:false,catQ:'',catTh:'all',catO:'all',logF:'all',open:{},dirty:false,subs,modal:null,sessionStart:Date.now(),qr:{q4:true,inst:{},exc:{c1:{'soc-injuries':'report'}}}};
 const lg=(ts,who,role,cid,camp,act,det,dk,dp)=>LOG.push({ts,who,role,cid,camp,act,det:det||'',seed:true,dk,dp});
 lg(D(2026,11,3,9,12),'Elena Vidal','sfira',null,'A26','aOpen','','ldOpen',{n:nIn('A26')});
 lg(D(2026,11,3,9,15),'Elena Vidal','sfira',null,'A26','aInv','','ldInv');
 lg(D(2026,11,18,9,30),'Pablo Méndez','part','c4','A26','aSubmit','');
 lg(D(2026,11,20,18,30),'Javier Ortega','gest','c2','A26','aPC','','ldData',{n:nPc('c2')});
 lg(D(2026,11,25,12,5),'Marta Gil','part','c2','A26','aSubmit','');
 lg(D(2026,11,27,10,20),'Lucía Herrera','part','c3','A26','aSubmit','');
 lg(D(2026,11,28,9,5),'Javier Ortega','gest','c3','A26','aPC','','ldData',{n:nPc('c3')});
 lg(D(2026,12,1,10,40),'Javier Ortega','gest','c5','A26','aPC','','ldData',{n:nPc('c5')});
 lg(D(2026,12,2,11,15),'Elena Vidal','sfira','c4','A26','aVal','');
 lg(D(2026,12,4,16,8),'Elena Vidal','sfira','c3','A26','aRetDp','env-waste-hazardous');
 lg(D(2026,12,4,16,10),'Elena Vidal','sfira','c3','A26','aRet','1');
 lg(D(2026,12,10,17,40),'Lucía Herrera','part','c1','A26','aChange','','ldChg',()=>({c:'env-energy-consumption-nonrenewable',v:fv(20856000,'env-energy-consumption-nonrenewable')}));
 lg(D(2026,12,10,17,42),'Lucía Herrera','part','c1','A26','aSave','');
 lg(D(2026,12,11,13,2),'Raúl Prieto','part','c5','A26','aSave','');
 lg(D(2026,12,12,8,0),'Elena Vidal','sfira',null,'Q4','aOpen','','ldOpen',{n:nIn('Q4')});
 lg(D(2026,12,13,10,0),'Lucía Herrera','part','c3','Q4','aSubmit','');lg(D(2026,12,14,12,30),'Elena Vidal','sfira','c3','Q4','aVal','');
 lg(D(2026,12,12,8,50),'Pablo Méndez','part','c4','Q4','aSubmit','');
 lg(D(2026,12,11,9,40),'Lucía Herrera','part','c1','Q4','aSubmit','');lg(D(2026,12,12,17,5),'Elena Vidal','sfira','c1','Q4','aVal','');
 lg(D(2026,11,3,9,10),'Elena Vidal','sfira',null,null,'aRule','','ldRuleExc',()=>({c:cn('c1'),d:nm(CM['soc-injuries']),r:t('rlS_report')}));
 lg(D(2026,11,24,16,30),'Marta Gil','part','c2','A26','aDirect','','ldDirect',()=>({d:nm(CM['env-ghg-total']),v:fvu(val(subs['c2|A26'].vals,'env-ghg-total'),'env-ghg-total')}));
 lg(D(2026,11,24,16,31),'Marta Gil','part','c2','A26','aNaBreak','','ldNaBreak',()=>({d:nm(CM['env-ghg-scope3']),r:'Solo se dispone del total.'}));
 lg(D(2026,11,26,18,0),'Lucía Herrera','part','c3','A26','aPfConf','','ldPfConf',{n:5});
 syncAllPF();Object.values(subs).forEach(x=>{if(x.camp==='A26')x.saved=cloneVals(x.vals,x.cid,x.camp)});
}
const sub=(cid,camp)=>S.subs[cid+'|'+camp];
const cloneVals=(v,cid,camp)=>{const o={};Object.keys(v||{}).forEach(k=>{const e=v[k];o[k]=e&&typeof e==='object'?Object.assign({},e,Array.isArray(e.v)?{v:e.v.slice()}:{}):e});return linkP(o,cid,camp)};
const ldet=e=>e.dk?t(e.dk,typeof e.dp==='function'?e.dp():e.dp):e.det;
function log(act,cid,camp,det){const r=S.role;LOG.push({ts:new Date(),who:USERS[r].n,role:r,cid,camp,act,det:det||''})}
const isDone=e=>!!e&&!e.pend&&(e.na?!!(e.nar&&e.nar.trim()):(Array.isArray(e.v)?e.v.length>0:(e.v!=null&&e.v!==''&&!Number.isNaN(e.v))));
function prog(s){const ins=inputs(s.camp);const n=ins.filter(c=>isDone(s.vals[c])).length;return{n,t:ins.length,p:Math.round(100*n/ins.length)}}
const prevPer=camp=>CAMPS[camp].hist[2];
const prevVal=(cid,camp,code)=>val(H[cid][prevPer(camp)],code);
function check(cid,camp,code,e){
 const d=CM[code];const r={err:null,warn:null,ratio:null};if(!e||e.na)return r;
 if(d.t==='num'){if(e.raw!==''&&Number.isNaN(e.v)){r.err='errNum';return r}
  if(e.v==null)return r;
  if(FN[code]){const g=DRANGE[code]||{min:0};if(g.min!=null&&e.v<g.min-1e-12){r.err=g.min===0?'errNeg':g.err||'errRange';return r}if(g.max!=null&&e.v>g.max+1e-12){r.err=g.err||'errRange';return r}if(g.int&&!Number.isInteger(e.v)){r.err='errInt';return r}}
  else if(e.v<0&&RULES[code]!=='any'){r.err='errNeg';return r}
  if(RULES[code]==='pos'&&e.v<=0){r.err='errPos';return r}
  if(RULES[code]==='int'&&!Number.isInteger(e.v)){r.err='errInt';return r}
  if(!FN[code]&&d.u==='%'&&(e.v<0||e.v>1)){r.err='errPct';return r}
  const p=prevVal(cid,camp,code);if(p==null||typeof p!=='number')return r;
  if(p===0&&e.v===0)return r;
  if(p===0){r.warn='zero';return r}
  if(e.v===0&&p>0){r.ratio=0;r.warn='var';return r}
  if(p>0&&e.v>0){const q=e.v/p,iq=p/e.v,ok=x=>x>=100*(1-1e-9)&&x<=2500*(1+1e-9);r.ratio=q;
   if(ok(q)||ok(iq))r.warn='unit';else if(Math.abs(q-1)>.2+1e-12)r.warn='var'}}
 return r}
const hasCm=e=>!!(e&&e.cm&&e.cm.trim());
function flags(s){let n=0;inputs(s.camp).forEach(c=>{const e=s.vals[c];const k=check(s.cid,s.camp,c,e);if(k.warn)n++;if(e&&e.est)n++;if(e&&e.na)n++;if(coh(s,c))n++});dirCodes(s).forEach(c=>{if(check(s.cid,s.camp,c,s.vals[c]).warn)n++;if(coh(s,c))n++});return n}
function lastAct(cid,camp){let l=null;for(const e of LOG)if(e.cid===cid&&e.camp===camp&&(!l||e.ts>l.ts))l=e;return l}
/* A3: what the manager sees is never NaN/Infinity, nor a negative where the data point does not allow it */
const cleanV=(v,code)=>typeof v==='number'&&(!Number.isFinite(v)||(v<0&&!FN[code]&&RULES[code]!=='any'))?null:v;
function gval(cid,camp,code){const s=sub(cid,camp);if(!s)return null;
 if(s.state==='Validado')return{v:cleanV(val(s.vals,code),code),st:'val',date:s.valAt,e:s.vals[code]};
 if(s.pc)return{v:cleanV(val(s.pc.vals,code),code),st:'prov',date:s.pc.date,e:s.pc.vals[code]};return null}
const editable=(s,code)=>s.state==='Borrador'||(s.state==='Devuelto'&&(Object.keys(s.ret).length===0||code in s.ret));
const pctVar=q=>(q>=1?'+':'−')+new Intl.NumberFormat(loc(),{maximumFractionDigits:q>3||q<.33?0:1}).format(Math.abs(q-1)*100)+' %';
const chipSt=st=>`<span class="chip st-${st}">${t(st)}</span>`;
const bar=p=>`<div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;
const cn=id=>COM[id].n;
const daysTo=d=>Math.max(0,Math.ceil((d-new Date())/864e5));

