/* ---------- dashboards: gestora (portfolio) and participada (own data) ---------- */
Object.assign(T,{
navDash:'Dashboards|Dashboards',dtEsg:'ESG|ESG',dtEnv:'Ambiental|Environmental',dtSoc:'Social|Social',dtGov:'Gobernanza|Governance',
fFunds:'Fondos|Funds',fCos:'Participadas|Companies',fYears:'Años|Years',selAll:'Todo|All',filters:'Filtros|Filters',
allF:'Todos|All',allC:'Todas ({n})|All ({n})',nSel:'{n} seleccionadas|{n} selected',nFunds:'{n} fondos|{n} funds',nCos:'{n} participadas|{n} companies',
resetF:'Restablecer|Reset',resetAll:'Restablecer filtros|Reset filters',ownF:'Filtro propio|Own filter',useGlobal:'Usar filtros globales|Use global filters',close2:'Cerrar|Close',
mTot:'Total|Total',mCo:'Por participada|By company',seeData:'Ver datos|Show data',hideData:'Ocultar datos|Hide data',
dNote:'Totales sin ponderar por participación; no son los PIA del fondo.|Totals are not weighted by stake and are not the fund’s PAI.',
pNote:'Solo se muestran los datos de esta participada. 2026 corresponde al envío en curso y se marca con su estado.|Only this company’s data is shown. 2026 is the submission in progress, marked with its status.',
covL:'{n} de {t}|{n} of {t}',incY:'Año incompleto: {n} de {t} participadas con dato|Incomplete year: {n} of {t} companies reporting',incP:'Datos incompletos: {n} de {t}|Incomplete data: {n} of {t}',
mSum:'Suma de las que informan|Sum of reporting companies',
mRatio:'Ratio recalculado: {f}|Recomputed ratio: {f}',
mAvg:'Media simple, sin ponderar|Simple average, unweighted',
mYes:'% que responde «Sí»|% answering “Yes”',
mYesC:'% con alguna prueba|% with any testing',
mDist:'Participadas por nivel|Companies by level',
mCount:'Participadas que responden «Sí»|Companies answering “Yes”',
mOwn:'Valor declarado|Reported value',mOwnR:'Calculado: {f}|Computed: {f}',mTl:'Respuesta por periodo|Answer by period',
noSel:'Seleccione al menos un fondo y una participada.|Select at least one fund and one company.',
avgL:'Media simple|Simple average',vsY:'vs {y}|vs {y}',pp:'p. p.|pp',noCmp:'sin comparación: cobertura distinta|not comparable: different coverage',
uCos:'participadas|companies',uPctCos:'% de participadas|% of companies',uAns:'respuestas|answers',
fInt:'Σ emisiones totales / Σ ingresos netos (M EUR)|Σ total emissions / Σ net revenue (EUR m)',fRen:'Σ consumo renovable / Σ consumo total|Σ renewable consumption / Σ total consumption',
fTurn:'Σ bajas / Σ plantilla media|Σ departures / Σ average headcount',fBoard:'Σ mujeres / Σ miembros del consejo|Σ women / Σ board members',fCs:'Σ mujeres / Σ alta dirección|Σ women / Σ C-suite members',
ttScopes:'Emisiones de GEI por alcance|GHG emissions by scope',ttEnergy:'Consumo de energía por fuente|Energy consumption by source',ttHires:'Contrataciones netas|Net new hires',
ttCs:'Proporción de mujeres en la alta dirección|Share of women in the C-suite',ttUngcP:'Participadas con políticas de seguimiento del Pacto Mundial y la OCDE|Companies with UNGC/OECD monitoring policies',
ttGriev:'Participadas con mecanismo de reclamaciones|Companies with a grievance mechanism',ttSurvey:'Participadas con encuesta periódica a empleados|Companies with a regular employee survey',
ttCyber:'Participadas con pruebas de ciberseguridad|Companies with cybersecurity testing',ttViol:'Participadas con infracciones del Pacto Mundial o la OCDE|Companies with UNGC/OECD violations',
ttDecarb:'Estrategia de descarbonización, por nivel|Decarbonisation strategy, by level',ttTl:'Políticas y respuestas sí/no, por año|Policies and yes/no answers, by year',
sc1:'Alcance 1|Scope 1',sc2:'Alcance 2 (mercado)|Scope 2 (market)',sc3:'Alcance 3|Scope 3',enNr:'No renovable|Non-renewable',enR:'Renovable|Renewable',hTot:'Totales|Total',hOrg:'Orgánicas|Organic',
legProv:'Prov. = valor provisional (cierre parcial, no validado por Sfira)|Prov. = provisional value (partial close, not validated by Sfira)',
genOn:'Generado el {d}|Generated on {d}',cYear:'Año|Year',cCov:'Cobertura|Coverage',cSt:'Estado|Status',cProvList:'Valores provisionales|Provisional values',stDef:'Definitivo|Final',
iTitle:'Título|Title',iUnit:'Unidad|Unit',iFilters:'Filtros|Filters',iMethod:'Método|Method',iDate:'Fecha de generación|Generated',iNote:'Nota|Note',iSource:'Fuente|Source',iCards:'Tarjetas|Cards',valOwn:'Valor|Value',
});
const DY=['2023','2024','2025','2026'];
const COLC={c1:'var(--c-cat-1)',c2:'var(--c-cat-2)',c3:'var(--c-cat-3)',c4:'var(--c-cat-4)',c5:'var(--c-cat-5)',c6:'var(--c-cat-6)'};
const DC={
 ghg:{t:'env-ghg-total',kind:'sum',code:'env-ghg-total'},
 ghgsc:{tt:'ttScopes',kind:'sum',stack:[['env-ghg-scope1','sc1','var(--c-ser-1)'],['env-ghg-scope2-market','sc2','var(--c-ser-2)'],['env-ghg-scope3','sc3','var(--c-ser-3)']],u:'tCO2e'},
 int:{t:'env-ghg-intensity-revenue',kind:'ratio',num:['env-ghg-total'],den:['fin-revenue'],scale:1e6,fmtc:'env-ghg-intensity-revenue',f:'fInt'},
 ren:{t:'env-energy-consumption-renewable-share',kind:'ratio',num:['env-energy-consumption-renewable'],den:['env-energy-consumption-nonrenewable','env-energy-consumption-renewable'],pct:true,f:'fRen'},
 energy:{tt:'ttEnergy',kind:'sum',stack:[['env-energy-consumption-nonrenewable','enNr','var(--c-chart-2)'],['env-energy-consumption-renewable','enR','var(--c-cat-2)']],u:'MWh'},
 waste:{t:'env-waste-hazardous',kind:'sum',code:'env-waste-hazardous'},
 water:{t:'env-water-emissions',kind:'sum',code:'env-water-emissions'},
 fte:{t:'org-employees-fte',kind:'sum',code:'org-employees-fte'},
 hires:{tt:'ttHires',kind:'sum',lines:[['soc-hires-net-total','hTot','var(--c-ser-1)'],['soc-hires-net-organic','hOrg','var(--c-cat-2)']],u:'FTE'},
 turn:{t:'soc-turnover-rate',kind:'ratio',num:['soc-turnover-fte'],den:['org-employees-fte-average'],pct:true,f:'fTurn'},
 inj:{t:'soc-injuries',kind:'sum',code:'soc-injuries'},
 days:{t:'soc-days-lost-injury',kind:'sum',code:'soc-days-lost-injury'},
 gap:{t:'soc-pay-gap-unadjusted',kind:'avg',code:'soc-pay-gap-unadjusted',pct:true},
 survey:{tt:'ttSurvey',kind:'yes',code:'soc-survey-regular'},
 board:{t:'gov-board-female-share',kind:'ratio',num:['gov-board-female'],den:['gov-board-female','gov-board-male'],pct:true,f:'fBoard'},
 csuite:{tt:'ttCs',kind:'ratio',num:['gov-csuite-female'],den:['gov-csuite-total'],pct:true,f:'fCs'},
 ungcp:{tt:'ttUngcP',kind:'yes',code:'gov-ungc-policy'},
 griev:{tt:'ttGriev',kind:'yes',code:'gov-grievance-mechanism'},
 decarb:{tt:'ttDecarb',kind:'dist',code:'env-decarb-strategy',lv:[['no','var(--c-chart-3)'],['si','var(--c-ser-2)'],['si-c','var(--c-ser-1)']]},
 cyber:{tt:'ttCyber',kind:'yes',code:'gov-cyber-testing',pred:v=>Array.isArray(v)?v.length>0&&!v.includes('ninguna'):v!=='ninguna'},
 viol:{tt:'ttViol',kind:'count',code:'gov-ungc-violations'},
 'tl-esg':{tt:'ttTl',kind:'tl',codes:['gov-ungc-policy','gov-grievance-mechanism','soc-survey-regular','gov-ungc-violations']},
 'tl-env':{tt:'ttTl',kind:'tl',codes:['env-fossil-active','env-decarb-strategy']},
 'tl-soc':{tt:'ttTl',kind:'tl',codes:['soc-survey-regular','soc-satisfaction-method']},
 'tl-gov':{tt:'ttTl',kind:'tl',codes:['gov-ungc-policy','gov-grievance-mechanism','gov-ungc-violations','gov-cyber-testing','env-decarb-strategy']},
};
const GTABS=[['esg','dtEsg',['ghg','int','ren','turn','inj','gap','board','ungcp']],['env','dtEnv',['ghgsc','int','energy','ren','waste','water']],['soc','dtSoc',['fte','hires','turn','inj','days','gap','survey']],['gov','dtGov',['board','csuite','ungcp','griev','decarb','cyber','viol']]];
const PTABS=[['esg','dtEsg',['ghg','int','ren','turn','inj','gap','board','tl-esg']],['env','dtEnv',['ghgsc','int','energy','ren','waste','water','tl-env']],['soc','dtSoc',['fte','hires','turn','inj','days','gap','tl-soc']],['gov','dtGov',['board','csuite','tl-gov']]];
const HEAD=['ghg','int','ren','board','turn'];
const isP=()=>S.role==='part';
const DB=()=>isP()?S.pdb:S.db;
const TABS=()=>isP()?PTABS:GTABS;
const keyOf=cid=>cid.slice(cid.indexOf('-')+1);
const dTitle=d=>d.tt?t(d.tt):nm(CM[d.t]);
const isPct=d=>d.pct||d.kind==='yes';
const dUnit=d=>d.kind==='tl'?t('uAns'):d.kind==='yes'?t('uPctCos'):d.kind==='count'||d.kind==='dist'?t('uCos'):d.pct?'%':ul(d.u||CM[d.fmtc||d.code].u);
const dFmt=d=>isPct(d)?(v=>fnum(v,'gov-board-female-share')):(d.kind==='count'||d.kind==='dist')?(v=>String(v)):(v=>fnum(v,d.fmtc||d.code||(d.stack||d.lines)[0][0]));
const dMethod=d=>isP()?(d.kind==='tl'?t('mTl'):d.kind==='ratio'?t('mOwnR',{f:t(d.f)}):t('mOwn')):d.kind==='sum'?t('mSum'):d.kind==='ratio'?t('mRatio',{f:t(d.f)}):d.kind==='avg'?t('mAvg'):d.kind==='yes'?(d.pred?t('mYesC'):t('mYes')):d.kind==='dist'?t('mDist'):t('mCount');
const hasTog=d=>!isP()&&(d.kind==='sum'||d.kind==='ratio');

/* selection */
const dDef=()=>({funds:['F1','F2'],cos:null,years:DY.slice()});
const fOf=cid=>DB().card[cid]||DB().g;
const inFunds=f=>CO.filter(c=>c.f.some(x=>f.funds.includes(x)));
const selCos=f=>isP()?[COM[S.pc]]:(a=>f.cos?a.filter(c=>f.cos.includes(c.id)):a)(inFunds(f));
const selYears=f=>DY.filter(y=>f.years.includes(y)&&(DB().cur!==false||y!=='2026'));
const isDefault=f=>(isP()||(f.funds.length===2&&!f.cos))&&f.years.length===DY.length;

/* data */
function rec(cid,y,code){
 if(y==='2026'){if(isP()){const v=cleanV(val(sub(cid,'A26').vals,code),code);return v==null||Number.isNaN(v)?null:{v,p:false}}
  const g=gval(cid,'A26',code);return g&&g.v!=null&&!Number.isNaN(g.v)?{v:g.v,p:g.st==='prov'}:null}
 const v=val(H[cid][y],code);return v==null?null:{v,p:false}}
function aggCard(d,cos,years){
 return years.map(y=>{const row={y,n:cos.length,cov:0,prov:false,v:null,parts:{},byCo:{},tl:{},st:isP()&&y==='2026'?sub(cos[0].id,'A26').state:null};
  if(d.kind==='tl'){row.n=d.codes.length;d.codes.forEach(k=>{const r=rec(cos[0].id,y,k);row.tl[k]=r?r.v:null;if(r)row.cov++});return row}
  if(d.kind==='sum'){const comps=(d.stack||d.lines||[[d.code]]).map(x=>x[0]);
   cos.forEach(c=>{const rs=comps.map(k=>rec(c.id,y,k));if(!rs.every(Boolean))return;row.cov++;const p=rs.some(r=>r.p);if(p)row.prov=true;
    rs.forEach((r,i)=>row.parts[comps[i]]=(row.parts[comps[i]]||0)+r.v);row.byCo[c.id]={v:d.lines?rs[0].v:rs.reduce((a,r)=>a+r.v,0),p}});
   row.v=row.cov?(d.lines?row.parts[comps[0]]:Object.values(row.byCo).reduce((a,x)=>a+x.v,0)):null}
  else if(d.kind==='ratio'){let N=0,Q=0;
   cos.forEach(c=>{const nr=d.num.map(k=>rec(c.id,y,k)),dr=d.den.map(k=>rec(c.id,y,k));if(!nr.every(Boolean)||!dr.every(Boolean))return;
    const a=nr.reduce((s,r)=>s+r.v,0),b=dr.reduce((s,r)=>s+r.v,0);if(!(b>0))return;row.cov++;N+=a;Q+=b;const p=nr.concat(dr).some(r=>r.p);if(p)row.prov=true;row.byCo[c.id]={v:a/b*(d.scale||1),p}});
   row.parts={num:N,den:Q};row.v=Q>0?N/Q*(d.scale||1):null}
  else{cos.forEach(c=>{const r=rec(c.id,y,d.code);if(!r)return;row.cov++;if(r.p)row.prov=true;
    const yes=d.pred?d.pred(r.v):r.v===true;row.byCo[c.id]={v:d.kind==='avg'?r.v:yes?1:0,raw:r.v,p:r.p};if(d.kind==='dist')row.parts[r.v]=(row.parts[r.v]||0)+1});
   const vs=Object.values(row.byCo).map(x=>x.v);
   if(row.cov)row.v=d.kind==='avg'||d.kind==='yes'?vs.reduce((a,b)=>a+b,0)/vs.length:d.kind==='count'?vs.reduce((a,b)=>a+b,0):row.cov}
  if(!isP()&&row.cov>0&&row.cov<row.n){row.partial=true;const py=String(+y-1);
   if(DY.includes(py)){const cc=cos.filter(c=>row.byCo[c.id]);const r2=aggCard(d,cc,[py])[0];
    const vt=d.kind==='dist'?d.lv.map(([k])=>{const o=OPTS[d.code].find(x=>x[0]===k);return (L==='en'?o[2]:o[1])+': '+(r2.parts[k]||0)}).join(' · '):r2.v==null?'—':dFmt(d)(r2.v);
    row.lfl={y:py,v:d.kind==='dist'?null:r2.v,vt,n:cc.length,prov:r2.prov,dist:d.kind==='dist'}}}
  return row})}

/* chart specification: one description, two renderers (screen HTML/SVG and export SVG) */
function dSpec(cid,d,rows,cos){
 const mode=hasTog(d)?(DB().mode[cid]||'tot'):'tot';
 const coSeries=()=>cos.map(c=>({l:c.n,c:COLC[c.id],co:true,pts:rows.map(r=>r.byCo[c.id]?{v:r.byCo[c.id].v,p:r.byCo[c.id].p}:null)}));
 if(d.kind==='tl')return{type:'tl'};
 if(d.kind==='sum'&&!d.lines){
  if(mode==='co')return{type:'col',segs:cos.map(c=>({l:c.n,c:COLC[c.id],get:r=>r.byCo[c.id]?r.byCo[c.id].v:0}))};
  if(d.stack)return{type:'col',segs:d.stack.map(([k,l,c])=>({l:t(l),c,get:r=>r.parts[k]||0}))};
  return{type:'col',segs:[{l:dTitle(d),c:'var(--c-ser-1)',get:r=>r.v||0}]}}
 if(d.lines){if(mode==='co')return{type:'line',series:coSeries()};
  return{type:'line',series:d.lines.map(([k,l,c],i)=>({l:t(l),c,main:i===0,labelAll:true,pts:rows.map(r=>r.cov?{v:r.parts[k],p:r.prov}:null)}))}}
 if(d.kind==='ratio'){if(mode==='co')return{type:'line',series:coSeries()};
  return{type:'line',series:[{l:dTitle(d),c:'var(--c-ser-1)',w:2.5,labelAll:true,main:true,pts:rows.map(r=>r.v==null?null:{v:r.v,p:r.prov})}]}}
 if(d.kind==='avg'){if(isP())return{type:'line',series:[{l:dTitle(d),c:'var(--c-ser-1)',w:2.5,labelAll:true,main:true,pts:rows.map(r=>r.v==null?null:{v:r.v,p:false})}]};
  return{type:'line',series:[...coSeries().map(s=>Object.assign(s,{w:1.3})),{l:t('avgL'),c:'var(--c-n900)',w:2.8,dash:true,labelAll:true,main:true,pts:rows.map(r=>r.v==null?null:{v:r.v,p:r.prov})}]}}
 if(d.kind==='dist')return{type:'col',segs:d.lv.map(([k,c])=>{const o=OPTS[d.code].find(x=>x[0]===k);return{l:L==='en'?o[2]:o[1],c,get:r=>r.parts[k]||0}})};
 return{type:'col',segs:[{l:dTitle(d),c:'var(--c-ser-1)',get:r=>r.v||0}]}}

/* screen renderers */
const covHTML=r=>isP()&&r.n===1?'':`<small class="cov ${r.cov<r.n?'inc':''}" title="${esc(r.cov<r.n?(isP()?t('incP',{n:r.cov,t:r.n}):t('incY',{n:r.cov,t:r.n})):t('covL',{n:r.cov,t:r.n}))}">${r.cov}/${r.n}</small>`;
const stTag=r=>r.st?chipSt(r.st).replace('class="chip','class="chip mini'):'';
const partHTML=(r,fmt)=>r.partial?`<small class="cov part">${t('partL',{n:r.cov,t:r.n})}</small>${r.lfl&&(r.lfl.v!=null||r.lfl.dist)?`<small class="lfl" data-lfl="${r.lfl.v??''}">${esc(t('lflL',{n:r.lfl.n,y:r.lfl.y,v:r.lfl.vt}))}</small>`:''}`:'';
const curTag=r=>isP()&&r.st?`<small class="cov">${t('inCur')}</small>`:'';
const xCell=(r,fmt,extra)=>`<span>${r.y}${r.partial?partHTML(r,fmt):covHTML(r)}${extra||''}${curTag(r)}${stTag(r)}</span>`;
const xAxis=(rows,fmt)=>`<div class="dx">${rows.map(r=>xCell(r,fmt||String)).join('')}</div>`;
const legend=items=>`<div class="dleg">${items.map(([l,c,dash])=>`<span><i class="${dash?'dsh':''}" style="${dash?'--c:'+c:'background:'+c}"></i>${esc(l)}</span>`).join('')}</div>`;
function colChart(cid,rows,spec,fmt){
 const segs=spec.segs;const mx=Math.max(...rows.map(r=>r.v||0))||1;const sel=DB().sel[cid];
 return `${segs.length>1?legend(segs.map(s=>[s.l,s.c])):''}<div class="dcols">${rows.map(r=>{const h=r.v==null?0:Math.max(1.5,r.v/mx*100);
  return `<button class="dcol ${sel===r.y?'on':''}" data-a="dbsel" data-c="${cid}" data-v="${r.y}" data-raw="${r.v??''}" data-prov="${r.prov}" data-partial="${!!r.partial}" title="${esc(r.y+': '+(r.v==null?'—':fmt(r.v))+(isP()?'':' · '+t('covL',{n:r.cov,t:r.n})))}"><span class="dvl">${r.v==null?'<span class="mut">—</span>':esc(fmt(r.v))}${r.prov?miniProv():''}</span><span class="dbar ${r.prov?'pv':''} ${r.partial?'part':''}" style="height:${h}%">${segs.map(s=>{const sv=s.get(r);return sv>0&&r.v>0?`<i style="height:${sv/r.v*100}%;background:${s.c}"></i>`:''}).join('')}</span></button>`}).join('')}</div>${xAxis(rows,fmt)}`}
function lineGeom(rows,series){const all=series.flatMap(s=>s.pts.filter(p=>p&&p.v!=null).map(p=>p.v));if(!all.length)return null;
 let lo=Math.min(0,...all),hi=Math.max(...all);if(hi===lo)hi=lo+1;hi+=(hi-lo)*.08;const n=rows.length;
 return{lo,hi,X:i=>n===1?50:7+i*86/(n-1),Y:v=>8+(1-(v-lo)/(hi-lo))*82}}
function lineChart(cid,rows,spec,fmt){const series=spec.series;const G=lineGeom(rows,series);
 if(!G)return `<div class="empty">${t('noData')}</div>${xAxis(rows,fmt)}`;const {X,Y,lo}=G;const sel=DB().sel[cid];const many=series.length>2;
 const isPart=(s,i)=>!s.co&&!!rows[i].partial;
 const paths=series.map(s=>{const segs=[];let cur=[];const conn=[];let lastPt=null;s.pts.forEach((p,i)=>{if(p&&p.v!=null){const pt=`${X(i)},${Y(p.v)}`;if(isPart(s,i)){if(cur.length){segs.push(cur);cur=[]}if(lastPt)conn.push([lastPt,pt]);lastPt=null}else{cur.push(pt);lastPt=pt}}else{if(cur.length){segs.push(cur);cur=[]}lastPt=null}});if(cur.length)segs.push(cur);
  return segs.filter(sg=>sg.length>1).map(sg=>`<polyline points="${sg.join(' ')}" fill="none" stroke="${s.c}" stroke-width="${s.w||2}" vector-effect="non-scaling-stroke" stroke-linejoin="round" ${s.dash?'stroke-dasharray="5 4"':''}/>`).join('')}).join(''); /* B2: the partial-year point stands alone, not joined to the trend */
 const zero=lo<0?`<line x1="0" x2="100" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--line)" vector-effect="non-scaling-stroke"/>`:'';
 const dots=series.map(s=>s.pts.map((p,i)=>{if(!p||p.v==null)return '';const last=s.pts.slice(i+1).every(q=>!q||q.v==null);
  const lab=(s.labelAll&&!many)||(!many&&last)?`<span class="dlab ${s.labelAll?'':'end'}" style="left:${X(i)}%;top:${Y(p.v)}%">${esc(fmt(p.v))}</span>`:'';
  return `<button class="dpt ${p.p?'pv':''} ${isPart(s,i)?'part':''} ${sel===rows[i].y?'on':''}" style="left:${X(i)}%;top:${Y(p.v)}%;--c:${s.c}" data-a="dbsel" data-c="${cid}" data-v="${rows[i].y}" data-raw="${s.main?p.v:''}" data-prov="${p.p}" title="${esc(s.l+' · '+rows[i].y+': '+fmt(p.v))}" aria-label="${esc(s.l+' '+rows[i].y)}"></button>${lab}`}).join('')).join('');
 return `${series.length>1?legend(series.map(s=>[s.l,s.c,s.dash])):''}${many?series.filter(s=>s.labelAll).map(s=>`<div class="dmrow" aria-label="${esc(s.l)}">${s.pts.map((p,i)=>p&&p.v!=null?`<span class="dml ${p.p?'pv':''}" style="left:${X(i)}%">${esc(fmt(p.v))}</span>`:'').join('')}</div>`).join(''):''}<div class="dlin"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${zero}${paths}</svg>${dots}</div><div class="dx">${rows.map(r=>xCell(r,fmt,r.prov?miniProv():'')).join('')}</div>`}
const tlTxt=(v,code)=>v==null?'—':fv(v,code);
const tlCls=v=>v===true?'yes':v===false?'no':v==null?'na':'opt';
function tlChart(d,rows){return `<div class="tw dtl"><table class="tbl"><thead><tr><th class="sc">${t('hDato')}</th>${rows.map(r=>`<th class="r">${r.y} ${stTag(r)}</th>`).join('')}</tr></thead><tbody>${d.codes.map(k=>`<tr><td class="sc wrap">${esc(nm(CM[k]))}</td>${rows.map(r=>`<td class="r"><span class="tlv ${tlCls(r.tl[k])}" title="${esc(tlTxt(r.tl[k],k))}">${esc(tlTxt(r.tl[k],k))}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function dChart(cid,d,rows,spec){const fmt=dFmt(d);return spec.type==='tl'?tlChart(d,rows):spec.type==='line'?lineChart(cid,rows,spec,fmt):colChart(cid,rows,spec,fmt)}
function dDetail(cid,d,rows,cos){const y=DB().sel[cid];const r=rows.find(x=>x.y===y);if(!r||d.kind==='tl')return '';const fmt=dFmt(d);
 let parts='';if(d.stack)parts=d.stack.map(([k,l])=>`${t(l)}: ${r.cov?esc(fmt(r.parts[k]||0)):'—'}`).join(' · ');
 else if(d.lines)parts=d.lines.map(([k,l])=>`${t(l)}: ${r.cov?esc(fmt(r.parts[k])):'—'}`).join(' · ');
 else if(d.kind==='dist')parts=d.lv.map(([k])=>{const o=OPTS[d.code].find(x=>x[0]===k);return `${L==='en'?o[2]:o[1]}: ${r.parts[k]||0}`}).join(' · ');
 const miss=isP()?[]:cos.filter(c=>!r.byCo[c.id]).map(c=>c.n);
 return `<div class="ddet"><b>${y}</b> · ${r.v==null?'—':esc(fmt(r.v))} ${r.prov?miniProv():''}${stTag(r)}${isP()?'':' · '+t('covL',{n:r.cov,t:r.n})}${parts?`<div>${parts}</div>`:''}${miss.length?`<div class="mut">${L==='en'?'No data':'Sin dato'}: ${esc(miss.join(', '))}</div>`:''}</div>`}

/* data table (years as rows) shared by "Ver datos", CSV and Excel */
function dTableData(d,rows,cos){
 const fmt=dFmt(d),unit=dUnit(d),cols=[];
 const num=(x)=>x==null||x.v==null?null:(x.int||d.kind==='count'||d.kind==='dist')?x.v:isPct(d)?Math.round(x.v*1e6)/1e4:Math.round(x.v*1e4)/1e4;
 if(d.kind==='tl')d.codes.forEach(k=>cols.push({l:nm(CM[k]),get:r=>{const v=r.tl[k];return v==null?null:{txt:tlTxt(v,k),x:tlTxt(v,k),p:false}}}));
 else{
  const mk=(l,g,isCo)=>cols.push({l,get:r=>{const x=g(r);if(!x||x.v==null)return null;const txt=isCo&&['yes','count','dist'].includes(d.kind)?fv(x.raw,d.code):fmt(x.v);return{txt,x:isCo&&['yes','count','dist'].includes(d.kind)?txt:num(x),p:!!x.p}}});
  if(d.stack)d.stack.forEach(([k,l])=>mk(t(l),r=>r.cov?{v:r.parts[k],p:r.prov}:null));
  if(d.lines)d.lines.forEach(([k,l])=>mk(t(l),r=>r.cov?{v:r.parts[k],p:r.prov}:null));
  if(d.kind==='dist')d.lv.forEach(([k])=>{const o=OPTS[d.code].find(x=>x[0]===k);mk(L==='en'?o[2]:o[1],r=>r.cov?{v:r.parts[k]||0,p:r.prov,int:true}:null)});
  if(!d.lines&&d.kind!=='dist')mk(isP()?t('valOwn'):d.kind==='avg'?t('avgL'):t('mTot'),r=>r.v==null?null:{v:r.v,p:r.prov});
  if(!isP())cos.forEach(c=>mk(c.n,r=>r.byCo[c.id]?{v:r.byCo[c.id].v,raw:r.byCo[c.id].raw,p:r.byCo[c.id].p}:null,true));
 }
 const head=[t('cYear'),...cols.map(c=>c.l),t('cCov')].concat(isP()?[]:[t('cPart'),t('cLfl')]).concat([t('cSt')]).concat(isP()?[]:[t('cProvList')]);
 const body=rows.map(r=>{const cells=cols.map(c=>c.get(r));const provs=cols.filter((c,i)=>cells[i]&&cells[i].p).map(c=>c.l);
  const st=isP()?(r.st?t(r.st):t('Validado')):(r.v==null&&!cells.some(Boolean)?'—':r.prov?t('Provisional'):t('stDef'));
  const lfl=r.lfl&&(r.lfl.v!=null||r.lfl.dist)?r.lfl:null;
  return{y:r.y,cells,cov:t('covL',{n:r.cov,t:r.n}),inc:r.cov<r.n,st,provs,part:!!r.partial,lflTxt:lfl?t('lflL',{n:lfl.n,y:lfl.y,v:lfl.vt}):'',lflNum:lfl&&lfl.v!=null?num({v:lfl.v}):''}});
 return{unit,cols,head,body}}
function dTableHTML(td){return `<div class="tw dtbl"><table class="tbl"><thead><tr><th class="sc">${t('cYear')}</th>${td.cols.map(c=>`<th class="r">${esc(c.l)}</th>`).join('')}<th class="r">${t('cCov')}</th>${isP()?'':`<th>${t('cPart')}</th><th class="r">${t('cLfl')}</th>`}<th>${t('cSt')}</th></tr></thead><tbody>
 ${td.body.map(b=>`<tr><td class="sc"><b>${b.y}</b></td>${b.cells.map(x=>x?`<td class="r ${x.p?'prov':''}">${esc(x.txt)}</td>`:`<td class="r mut">—</td>`).join('')}<td class="r"><span class="cov ${b.inc?'inc':''}">${esc(b.cov)}</span></td>${isP()?'':`<td>${b.part?`<span class="cov part">${t('partS')}</span>`:'—'}</td><td class="r">${esc(b.lflTxt)||'—'}</td>`}<td>${esc(b.st)}</td></tr>`).join('')}</tbody></table></div>`}
const tdAoa=(td,unit)=>[td.head.map((h,i)=>i>0&&i<=td.cols.length&&unit&&unit!=='%'?`${h} (${unit})`:i>0&&i<=td.cols.length&&unit==='%'?`${h} (%)`:h),...td.body.map(b=>[Number(b.y),...b.cells.map(x=>x?x.x:''),b.cov].concat(isP()?[]:[b.part?t('yes'):t('no'),b.lflNum]).concat([b.st]).concat(isP()?[]:[b.provs.join(', ')]))];

/* filters */
function fSummary(f){const cos=selCos(f),ys=selYears(f);
 if(isP()){const yl=ys.length===DY.length?ys[0]+'–'+ys[ys.length-1]:ys.join(', ');return{fl:'',cl:COM[S.pc].n,yl,short:`${t('consol')} · ${yl}`,full:`${COM[S.pc].n} · ${t('consol')} · ${yl}`}}
 const fl=f.funds.length===2?t('allF'):f.funds.map(k=>FUNDS[k]).join(', ')||'—';
 const cl=!f.cos?t('allC',{n:cos.length}):cos.length===1?cos[0].n:t('nSel',{n:cos.length});
 const yl=ys.length===DY.length?ys[0]+'–'+ys[ys.length-1]:ys.join(', ');
 return{fl,cl,yl,short:`${f.funds.length===2?t('allF').toLowerCase()+' '+t('fFunds').toLowerCase():t('nFunds',{n:f.funds.length})} · ${t('nCos',{n:cos.length})} · ${yl}`,full:`${t('fFunds')}: ${fl} · ${t('fCos')}: ${f.cos?cos.map(c=>c.n).join(', '):cl} · ${t('fYears')}: ${yl}`}}
function popHTML(s){const P=DB().pop;const f=s==='g'?DB().g:fOf(s);let groups=P.g&&P.g!=='all'?[P.g]:['funds','cos','years'];if(isP())groups=['years'];const inF=inFunds(f);
 const G={funds:[t('fFunds'),Object.keys(FUNDS).map(k=>[k,FUNDS[k],f.funds.includes(k)])],cos:[t('fCos'),inF.map(c=>[c.id,c.n+(c.f.length>1?' ('+c.f.map(x=>FUNDS[x]).join(', ')+')':''),!f.cos||f.cos.includes(c.id)])],years:[t('fYears'),DY.map(y=>[y,y,f.years.includes(y)])]};
 return `<div class="popov" data-a="dbclose"></div><div class="pop ${s==='g'?'pgl':'pcd'}" role="dialog" aria-label="${t('filters')}"><div class="pophd"><b>${t('filters')}${s==='g'?'':' · '+esc(dTitle(DC[keyOf(s)]))}</b><button class="ib" data-a="dbclose" aria-label="${t('close2')}">${ic('x')}</button></div>
 ${groups.map(g=>`<div class="pgrp"><div class="pgh"><b>${G[g][0]}</b><button class="lk" data-a="dball" data-c="${s}" data-g="${g}">${t('selAll')}</button></div>${G[g][1].length?G[g][1].map(([v,l,on])=>`<label class="chk"><input type="checkbox" data-f="dbf" data-s="${s}" data-g="${g}" value="${v}" ${on?'checked':''}>${esc(l)}</label>`).join(''):`<div class="small mut">${t('noSel')}</div>`}</div>`).join('')}
 <div class="pft">${s!=='g'&&DB().card[s]?`<button class="btn xs q" data-a="dbreset" data-c="${s}">${t('useGlobal')}</button>`:''}<span class="sp"></span><button class="btn xs pri" data-a="dbclose">${t('close2')}</button></div></div>`}
const dlMenu=cid=>`<div class="popov" data-a="dlmclose"></div><div class="pop pcd dlmenu" role="menu"><div class="pophd"><b>${t('dl')}</b><button class="ib" data-a="dlmclose" aria-label="${t('close2')}">${ic('x')}</button></div>${[['png','dlPng'],['svg','dlSvg'],['csv','dlCsv'],['xlsx','dlXlsx']].concat(typeof PPTXFAIL!=='undefined'&&!PPTXFAIL?[['pptx','dlPptx']]:[]).map(([k,l])=>`<button class="mi dlc" role="menuitem" data-a="dlx" data-c="${cid}" data-v="${k}">${ic('down')}${t(l)}</button>`).join('')}${typeof CB_IMG!=='undefined'&&(CB_IMG||CB_TXT)?`<div class="misep" role="separator"></div>${CB_IMG?`<button class="mi" role="menuitem" data-a="cpimg" data-c="${cid}">${ic('copy')}${t('cpImg')}</button>`:''}${CB_TXT?`<button class="mi" role="menuitem" data-a="cptab" data-c="${cid}">${ic('copy')}${t('cpTab')}</button>`:''}`:''}</div>`;

/* card context: everything a card shows, reused by screen and export */
function cardCtx(cid){const d=DC[keyOf(cid)],f=fOf(cid),cos=selCos(f),years=selYears(f);const rows=cos.length?aggCard(d,cos,years):[];
 return{cid,d,f,cos,years,rows,spec:cos.length?dSpec(cid,d,rows,cos):null,title:dTitle(d),unit:dUnit(d),method:dMethod(d),sum:fSummary(f)}}
function dCard(tab,key){const cid=tab+'-'+key,C=cardCtx(cid),{d,cos,rows}=C,own=!!DB().card[cid],mode=DB().mode[cid]||'tot';const last=rows[rows.length-1];
 const body=cos.length?dChart(cid,d,rows,C.spec):`<div class="empty">${t('noSel')}</div>`;
 return `<section class="card dcard" id="dc-${cid}" data-card="${cid}"><div class="dch-h"><div class="dtt"><h2>${esc(C.title)}</h2><span class="small mut">${esc(C.unit)}</span></div>
 <div class="dact">${own?`<span class="chip own">${t('ownF')}</span><button class="lk" data-a="dbreset" data-c="${cid}">${t('resetF')}</button>`:''}
 ${hasTog(d)?`<span class="seg" role="group"><button data-a="dbmode" data-c="${cid}" data-v="tot" aria-pressed="${mode==='tot'}">${t('mTot')}</button><button data-a="dbmode" data-c="${cid}" data-v="co" aria-pressed="${mode==='co'}">${t('mCo')}</button></span>`:''}
 <button class="ib ${own?'onf':''}" data-a="dbpop" data-c="${cid}" data-g="all" aria-label="${t('filters')}" title="${t('filters')}">${ic('filter')}</button>
 <button class="ib dlmb" data-a="dlm" data-c="${cid}" aria-label="${t('dl')}" title="${t('dl')}">${ic('down')}</button></div></div>
 <div class="chart"><div class="dmeta">${esc(C.method)}${last&&!isP()?` · ${last.y}: ${t('covL',{n:last.cov,t:last.n})}`:''}</div>${own?`<div class="dsum">${esc(C.sum.full)}</div>`:''}
 ${body}${cos.length?dDetail(cid,d,rows,cos):''}
 ${cos.length&&d.kind!=='tl'?`<button class="lk" data-a="dbdata" data-c="${cid}">${DB().data[cid]?t('hideData'):t('seeData')}</button>${DB().data[cid]?dTableHTML(dTableData(d,rows,cos)):''}`:''}</div>
 ${DB().pop&&DB().pop.s===cid?popHTML(cid):''}${DB().dlm===cid?dlMenu(cid):''}</section>`}
function dHead(){const f=DB().g,cos=selCos(f),ys=selYears(f);if(!cos.length||!ys.length)return '';const ly=ys[ys.length-1],py=ys.length>1?ys[ys.length-2]:null;
 return `<div class="kpis dhead">${HEAD.map(k=>{const d=DC[k],fmt=dFmt(d);const rows=aggCard(d,cos,py?[py,ly]:[ly]);const A1=rows[rows.length-1],P1=py?rows[0]:null;
  let delta='';const dl=(a,b)=>isPct(d)?((x=>(x>=0?'+':'−')+new Intl.NumberFormat(loc(),{maximumFractionDigits:1}).format(Math.abs(x))+'\u2009'+t('pp'))((a-b)*100)):(b>0?pctVar(a/b):'');
  if(A1.partial&&A1.lfl&&A1.lfl.v!=null&&A1.v!=null)delta=`<span class="lflk">${dl(A1.v,A1.lfl.v)} ${esc(t('lflD',{n:A1.lfl.n,y:A1.lfl.y}))}</span>`;else if(A1.partial)delta=t('noCmp');else if(P1&&P1.v!=null&&A1.v!=null&&A1.cov!==P1.cov)delta=t('noCmp');else if(P1&&P1.v!=null&&A1.v!=null){if(isPct(d)){const dd=(A1.v-P1.v)*100;delta=(dd>=0?'+':'−')+new Intl.NumberFormat(loc(),{maximumFractionDigits:1}).format(Math.abs(dd))+' '+t('pp')}else if(P1.v>0)delta=pctVar(A1.v/P1.v);delta+=' '+t('vsY',{y:py})}
  return `<div class="kpi"><div class="kl">${esc(dTitle(d))}</div><div class="kv">${A1.v==null?'—':esc(fmt(A1.v))}${isPct(d)?'':`&#8201;<small>${esc(dUnit(d))}</small>`}</div><div class="km">${A1.prov?miniProv():''}${stTag(A1)}${isP()?'':(A1.partial?`<span class="cov part">${t('partL',{n:A1.cov,t:A1.n})}</span>`:`<span class="cov">${t('covL',{n:A1.cov,t:A1.n})}</span>`)}</div><div class="ks"><span class="ky">${ly}</span>${delta?' · '+delta:''}</div></div>`}).join('')}</div>`}
function gestDash(){
 const db=DB(),tab=db.tab,g=db.g,sm=fSummary(g),cards=TABS().find(x=>x[0]===tab)[2];
 const bar=isP()?`<button class="dfb" data-a="dbpop" data-c="g" data-g="years"><b>${t('fYears')}:</b><span>${esc(sm.yl)}</span>▾</button>
  <label class="dfb dfu"><b>${t('reportUnit')}:</b><select class="sel" data-f="unit-r" aria-label="${t('reportUnit')}"><option value="consol" selected>${t('consol')}</option>${COM[S.pc].units.map(u=>`<option disabled>${esc(u)} (${t('notReq')})</option>`).join('')}</select></label>
  <button class="dfb dfm" data-a="dbpop" data-c="g" data-g="years">${ic('filter')}<b>${t('filters')}</b><span>${esc(sm.short)}</span></button>`
 :`<button class="dfb" data-a="dbpop" data-c="g" data-g="funds"><b>${t('fFunds')}:</b><span>${esc(sm.fl)}</span>▾</button>
  <button class="dfb" data-a="dbpop" data-c="g" data-g="cos"><b>${t('fCos')}:</b><span>${esc(sm.cl)}</span>▾</button>
  <button class="dfb" data-a="dbpop" data-c="g" data-g="years"><b>${t('fYears')}:</b><span>${esc(sm.yl)}</span>▾</button>
  <button class="dfb dfm" data-a="dbpop" data-c="g" data-g="all">${ic('filter')}<b>${t('filters')}</b><span>${esc(sm.short)}</span></button>`;
 return `<div class="dtabs" role="tablist">${TABS().map(([k,l])=>`<button class="dtab" role="tab" data-a="dbtab" data-v="${k}" aria-selected="${tab===k}">${t(l)}</button>`).join('')}</div>
 <div class="dfwrap"><div class="dfbar">${bar}${isDefault(g)?'':`<button class="lk" data-a="dball" data-c="g" data-g="every">${t('resetAll')}</button>`}<label class="chk dcur"><input type="checkbox" data-f="dbcur" ${db.cur!==false?'checked':''}>${t('inclCur')}</label><span class="sp"></span>${dlBtn('dltab','',t('dlTab'))}${typeof PPTXFAIL!=='undefined'&&!PPTXFAIL?dlBtn('dltabppt','',t('dlTabPptx')):''}</div>
  ${db.pop&&db.pop.s==='g'?popHTML('g'):''}</div>
 <p class="dnote">${ic('info')}<span>${isP()?t('pNote'):t('dNote')}</span></p>
 ${tab==='esg'?dHead():''}
 <div class="dgrid">${cards.map(k=>dCard(tab,k)).join('')}</div>`}
function dbToggle(s,g,v,on){const db=DB();let f;if(s==='g')f=db.g;else{if(!db.card[s])db.card[s]=JSON.parse(JSON.stringify(db.g));f=db.card[s]}
 if(g==='funds'){f.funds=on?[...new Set([...f.funds,v])].sort():f.funds.filter(x=>x!==v);if(f.cos){const ids=inFunds(f).map(c=>c.id);f.cos=f.cos.filter(id=>ids.includes(id));if(!f.cos.length)f.cos=null}}
 if(g==='cos'){const ids=inFunds(f).map(c=>c.id);let cur=f.cos||ids.slice();cur=on?[...new Set([...cur,v])]:cur.filter(x=>x!==v);f.cos=ids.every(x=>cur.includes(x))?null:cur.filter(x=>ids.includes(x))}
 if(g==='years'){const cur=on?[...new Set([...f.years,v])]:f.years.filter(x=>x!==v);if(cur.length)f.years=DY.filter(y=>cur.includes(y))}
 render()}

/* export: self-contained SVG of what the card shows now */
function svgCard(cid){
 const C=cardCtx(cid),{d,rows,spec}=C,tk=lightTokens(),R=s=>String(s).replace(/var\((--[\w-]+)\)/g,(m,k)=>tk[k]||'#888888');
 const FF="Geist,Inter,system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";const fmt=dFmt(d);const W=820;
 const tx=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||12}" font-weight="${o.fw||400}" fill="${o.c||tk['--c-n900']}" text-anchor="${o.a||'start'}"${o.halo?' stroke="#ffffff" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke"':''}>${esc(s)}</text>`;
 let y=34,out='';out+=`<rect x="24" y="10" width="36" height="3" rx="1.5" fill="${tk['--c-ser-1']}"/>`;out+=tx(24,y,C.title,{fs:17,fw:650});y+=20;out+=tx(24,y,`${t('iUnit')}: ${C.unit}`,{c:tk['--c-n600']});y+=18;
 const filt=C.sum.full;{const s=`${t('iFilters')}: ${filt}`;const parts=s.length>118?[s.slice(0,s.lastIndexOf(' ',118)),s.slice(s.lastIndexOf(' ',118)+1)]:[s];parts.forEach(l=>{out+=tx(24,y,l,{c:tk['--c-n600']});y+=18})}out+=tx(24,y,C.method,{c:tk['--c-n600']});y+=14;
 let leg=[];if(spec&&spec.type==='col'&&spec.segs.length>1)leg=spec.segs.map(s=>[s.l,s.c]);if(spec&&spec.type==='line'&&spec.series.length>1)leg=spec.series.map(s=>[s.l,s.c]);
 if(spec&&spec.type==='line'&&spec.series.length>1)leg=spec.series.map(s=>[s.l,s.c,s.dash]);
 if(leg.length){let lx=24;y+=16;leg.forEach(([l,c,dash])=>{const w=Math.min(260,l.length*6.6+24);if(lx+w>W-24){lx=24;y+=16}out+=(dash?`<line x1="${lx}" x2="${lx+12}" y1="${y-4}" y2="${y-4}" stroke="${R(c)}" stroke-width="2.5" stroke-dasharray="4 2"/>`:`<rect x="${lx}" y="${y-8}" width="10" height="8" rx="2" fill="${R(c)}"/>`)+tx(lx+16,y,l,{fs:11,c:tk['--c-n600']});lx+=w})}
 y+=16;const top=y+34,ch=230,bot=top+ch,n=Math.max(1,rows.length),band=(W-80)/n,cx=i=>40+band*(i+.5);
 const provAny=rows.some(r=>r.prov)||(spec&&spec.type==='line'&&spec.series.some(s=>s.pts.some(p=>p&&p.p)));
 const ptag=(x,yy)=>`<rect x="${x-19}" y="${yy-11}" width="38" height="15" rx="3" fill="${tk['--prov-tag']}" stroke="${tk['--prov-bd']}" stroke-dasharray="3 2"/>`+tx(x,yy,'Prov.',{fs:10,fw:700,a:'middle',c:tk['--prov-ink']});
 if(!spec){out+=tx(W/2,top+ch/2,t('noSel'),{a:'middle',c:tk['--c-n600']})}
 else if(spec.type==='col'){const mx=Math.max(...rows.map(r=>r.v||0))||1;const bw=Math.min(72,band*.55);
  rows.forEach((r,i)=>{if(r.v==null){out+=tx(cx(i),bot-6,'—',{a:'middle',c:tk['--c-n600']});return}const h=Math.max(2,r.v/mx*(ch-10));let yy=bot;
   spec.segs.forEach(s=>{const sv=s.get(r);if(!(sv>0)||!(r.v>0))return;const sh=sv/r.v*h;yy-=sh;out+=r.prov?`<rect x="${cx(i)-bw/2}" y="${yy}" width="${bw}" height="${sh}" fill="${tk['--prov-bg']}" stroke="${tk['--prov-bd']}" stroke-dasharray="3 2"/>`:`<rect x="${cx(i)-bw/2}" y="${yy}" width="${bw}" height="${sh}" fill="${R(s.c)}"/>`;if(r.partial)out+=`<rect x="${cx(i)-bw/2}" y="${yy}" width="${bw}" height="${sh}" fill="url(#hatch)"/>`});
   if(r.partial)out+=`<rect x="${cx(i)-bw/2-2}" y="${bot-h-2}" width="${bw+4}" height="${h+2}" fill="none" stroke="${tk['--c-n600']}" stroke-dasharray="4 3"/>`;
   out+=tx(cx(i),bot-h-7,fmt(r.v),{a:'middle',fw:700});if(r.prov)out+=ptag(cx(i),bot-h-24)})}
 else if(spec.type==='line'){const all=spec.series.flatMap(s=>s.pts.filter(p=>p&&p.v!=null).map(p=>p.v));if(all.length){let lo=Math.min(0,...all),hi=Math.max(...all);if(hi===lo)hi=lo+1;hi+=(hi-lo)*.1;const Y=v=>top+(1-(v-lo)/(hi-lo))*(ch-10)+5;
  const endL=[];if(lo<0)out+=`<line x1="40" x2="${W-40}" y1="${Y(0)}" y2="${Y(0)}" stroke="${tk['--c-n200']}"/>`;
  spec.series.forEach(s=>{const pts=s.pts.map((p,i)=>p&&p.v!=null?`${cx(i)},${Y(p.v)}`:null);let seg=[],lastPt=null;const flush=()=>{if(seg.length>1)out+=`<polyline points="${seg.join(' ')}" fill="none" stroke="${R(s.c)}" stroke-width="${s.w||2}" ${s.dash?'stroke-dasharray="6 4"':''}/>`;seg=[]};
   pts.forEach((p,i)=>{if(p&&!s.co&&rows[i].partial){flush();lastPt=null}else if(p){seg.push(p);lastPt=p}else{flush();lastPt=null}});flush()});
  spec.series.forEach(s=>s.pts.forEach((p,i)=>{if(!p||p.v==null)return;out+=!s.co&&rows[i].partial?`<circle cx="${cx(i)}" cy="${Y(p.v)}" r="5.5" fill="${p.p?tk['--prov-tag']:'#fff'}" stroke="${tk['--c-n600']}" stroke-width="1.5" stroke-dasharray="2 2"/>`:p.p?`<circle cx="${cx(i)}" cy="${Y(p.v)}" r="5" fill="${tk['--prov-tag']}" stroke="${tk['--prov-bd']}" stroke-dasharray="2 2"/>`:`<circle cx="${cx(i)}" cy="${Y(p.v)}" r="4.5" fill="${R(s.c)}" stroke="#fff" stroke-width="1.5"/>`;
   const last=s.pts.slice(i+1).every(q=>!q||q.v==null);const many=spec.series.length>2;
   if(s.labelAll&&many){const ry=top-14;out+=`<rect x="${cx(i)-30}" y="${ry-13}" width="60" height="19" rx="5" fill="#ffffff" stroke="${tk['--c-n200']}"/>`+tx(cx(i),ry+1,fmt(p.v),{a:'middle',fw:700,fs:11.5});if(p.p)out+=ptag(cx(i)+52,ry+1)}
   else if(s.labelAll){out+=tx(cx(i),Y(p.v)-10,fmt(p.v),{a:'middle',fw:700,fs:11.5,halo:true});if(p.p)out+=ptag(cx(i),Y(p.v)-28)}
   else if(spec.series.length<=2&&last)out+=tx(cx(i),Y(p.v)-10,fmt(p.v),{a:'middle',fw:700,fs:11.5,halo:true});
   else if(last)endL.push({x:cx(i)+10,y:Y(p.v)+4,t:fmt(p.v)})}));
  endL.sort((a,b)=>a.y-b.y);for(let k=1;k<endL.length;k++)if(endL[k].y-endL[k-1].y<13)endL[k].y=endL[k-1].y+13;endL.forEach(e=>out+=tx(e.x,e.y,e.t,{fs:10.5,c:tk['--c-n600'],halo:true}));
  if(!spec.series.some(s=>s.labelAll))rows.forEach((r,i)=>{if(r.prov)out+=ptag(cx(i),top-2)});
  const ms=spec.series.find(s=>s.labelAll);if(ms&&spec.series.length>2)out+=`<line x1="24" x2="38" y1="${top-18}" y2="${top-18}" stroke="${R(ms.c)}" stroke-width="2.5" stroke-dasharray="4 2"/>`}}
 else if(spec.type==='tl'){const rh=26;let yy=top-8;out+=tx(40,yy,t('hDato'),{fs:11,fw:700,c:tk['--c-n600']});rows.forEach((r,i)=>out+=tx(330+i*((W-370)/n)+((W-370)/n)/2,yy,r.y,{fs:11,fw:700,a:'middle',c:tk['--c-n600']}));
  d.codes.forEach((k,j)=>{yy+=rh;out+=`<line x1="40" x2="${W-40}" y1="${yy-17}" y2="${yy-17}" stroke="${tk['--c-n200']}"/>`+tx(40,yy,nm(CM[k]).length>48?nm(CM[k]).slice(0,46)+'…':nm(CM[k]),{fs:11.5});rows.forEach((r,i)=>out+=tx(330+i*((W-370)/n)+((W-370)/n)/2,yy,tlTxt(r.tl[k],k).slice(0,18),{fs:11.5,a:'middle',fw:600,c:r.tl[k]===true?tk['--c-success']:tk['--c-n900']}))})}
 const axY=spec&&spec.type==='tl'?top+d.codes.length*26+6:bot;
 if(!spec||spec.type!=='tl'){out+=`<line x1="32" x2="${W-32}" y1="${bot}" y2="${bot}" stroke="${tk['--c-n200']}"/>`;
  rows.forEach((r,i)=>{out+=tx(cx(i),bot+18,r.y,{a:'middle',fw:700,c:tk['--c-n600']});const cv=isP()?(r.st?t('inCur')+' · '+t(r.st):''):r.partial?t('partL',{n:r.cov,t:r.n}):`${r.cov}/${r.n}`;if(cv)out+=tx(cx(i),bot+34,cv,{a:'middle',fs:10.5,fw:700,c:r.partial?tk['--c-n900']:tk['--c-n600']});
   if(r.lfl&&(r.lfl.v!=null||r.lfl.dist))out+=tx(cx(i),bot+49,t('lflL',{n:r.lfl.n,y:r.lfl.y,v:r.lfl.vt}),{a:'middle',fs:10,c:tk['--c-n600']})})}
 let fy=axY+(spec&&spec.type==='tl'?16:rows.some(r=>r.lfl)?68:54);
 if(provAny){out+=ptag(44,fy)+tx(70,fy,t('legProv'),{fs:11,c:tk['--c-n600']});fy+=20}
 if(!isP()&&rows.some(r=>r.partial)){out+=`<rect x="24" y="${fy-10}" width="26" height="13" fill="url(#hatch)" stroke="${tk['--c-n600']}" stroke-dasharray="3 2"/>`+tx(58,fy,t('partLeg'),{fs:11,c:tk['--c-n900']});fy+=18}
 {const words=(isP()?t('pNote'):t('dNote')).split(' ');let line='';const lines=[];words.forEach(w=>{if((line+' '+w).length>128){lines.push(line);line=w}else line=line?line+' '+w:w});if(line)lines.push(line);lines.forEach(l=>{out+=tx(24,fy,l,{fs:10.5,c:tk['--c-n600']});fy+=14})}fy+=8;
 out+=`<line x1="24" x2="${W-24}" y1="${fy-12}" y2="${fy-12}" stroke="${tk['--c-n200']}"/>`+tx(24,fy+2,t('genOn',{d:fdt(new Date())}),{fs:10.5,c:tk['--c-n600']})+tx(W-24,fy+2,`${t('proto')} · ${t('fict')}`,{fs:10.5,c:tk['--c-n600'],a:'end'});
 const H=Math.ceil(fy+16);
 return{svg:`<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="${FF}"><defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2.4" height="6" fill="#ffffff" fill-opacity=".6"/></pattern></defs><rect width="${W}" height="${H}" fill="${tk['--c-n0']}"/>${out}</svg>`,W,H}}
function cardFile(C,ext){const sc=isP()?slug(COM[S.pc].n):(C.f.cos?(C.cos.length===1?slug(C.cos[0].n):C.cos.length+'-participadas'):C.f.funds.length===2?(L==='en'?'all-funds':'todos-los-fondos'):slug(C.f.funds.map(k=>FUNDS[k]).join(' ')));
 return `${slug(C.title)}_${sc}_${C.years[0]||''}-${C.years[C.years.length-1]||''}_${isoDay()}.${ext}`}
function cardInfo(C){return[[t('iTitle'),C.title],[t('iUnit'),C.unit],[t('iFilters'),C.sum.full],[t('iMethod'),C.method],[t('iNote'),isP()?t('pNote'):t('dNote')],[t('iDate'),fdt(new Date())],[t('iSource'),`${t('proto')} · ${t('fict')}`]]}
function dlCard(cid,fmtk){const C=cardCtx(cid);if(!C.cos.length)return toast(t('noSelDl'));
 if(fmtk==='svg')return dlSave(cardFile(C,'svg'),async()=>svgCard(cid).svg);
 if(fmtk==='png')return dlSave(cardFile(C,'png'),async()=>{const s=svgCard(cid);return await svgToPng(s.svg,s.W,s.H)});
 const td=dTableData(C.d,C.rows,C.cos),aoa=tdAoa(td,C.unit);
 if(fmtk==='csv')return dlSave(cardFile(C,'csv'),async()=>toCSV(aoa));
 return dlSave(cardFile(C,'xlsx'),async()=>await toXLSX([[L==='en'?'Data':'Datos',aoa],['Info',cardInfo(C)]]))}
function dlTab(){const db=DB(),tab=db.tab,cards=TABS().find(x=>x[0]===tab)[2],tl=t(TABS().find(x=>x[0]===tab)[1]);
 const sheets=[],info=[[t('iTitle'),'Dashboards · '+tl],[t('iFilters'),fSummary(db.g).full],[t('iNote'),isP()?t('pNote'):t('dNote')],[t('iDate'),fdt(new Date())],[t('iSource'),`${t('proto')} · ${t('fict')}`],[],[t('iCards'),t('iMethod'),t('iFilters')]];
 cards.forEach(k=>{const C=cardCtx(tab+'-'+k);if(!C.cos.length)return;const td=dTableData(C.d,C.rows,C.cos);sheets.push([C.title,tdAoa(td,C.unit)]);info.push([C.title,C.method,C.sum.full])});
 if(!sheets.length)return toast(t('noSelDl'));sheets.push(['Info',info]);
 return dlSave(`dashboards-${slug(tl)}_${isP()?slug(COM[S.pc].n):slug(fSummary(db.g).short)}_${isoDay()}.xlsx`,async()=>await toXLSX(sheets))}

Object.assign(A,{
 dbtab:d=>{const db=DB();db.tab=d.v;db.pop=null;db.dlm=null;render()},
 dbpop:d=>{const db=DB();db.dlm=null;db.pop=db.pop&&db.pop.s===d.c&&db.pop.g===d.g?null:{s:d.c,g:d.g||'all'};render()},
 dbclose:()=>{DB().pop=null;render()},
 dlm:d=>{const db=DB();db.pop=null;db.dlm=db.dlm===d.c?null:d.c;if(db.dlm)loadPPTX().catch(()=>{if(DB().dlm)render()});render()},
 dlmclose:()=>{DB().dlm=null;render()},
 dlx:d=>{DB().dlm=null;render();if(d.v==='pptx')return dlCardPptx(d.c);dlCard(d.c,d.v)},
 cpimg:d=>{cpImg(d.c);DB().dlm=null;render()},
 cptab:d=>{cpTab(d.c);DB().dlm=null;render()},
 dltabppt:()=>dlTabPptx(),
 dltab:()=>dlTab(),
 dball:d=>{const db=DB();if(d.c==='g'&&d.g==='every'){db.g=dDef();render();return}
  let f;if(d.c==='g')f=db.g;else{if(!db.card[d.c])db.card[d.c]=JSON.parse(JSON.stringify(db.g));f=db.card[d.c]}
  if(d.g==='funds'){f.funds=['F1','F2'];f.cos=null}if(d.g==='cos')f.cos=null;if(d.g==='years')f.years=DY.slice();render()},
 dbreset:d=>{const db=DB();delete db.card[d.c];if(db.pop&&db.pop.s===d.c)db.pop=null;render()},
 dbmode:d=>{DB().mode[d.c]=d.v;render()},
 dbsel:d=>{const db=DB();db.sel[d.c]=db.sel[d.c]===d.v?null:d.v;render()},
 dbdata:d=>{const db=DB();db.data[d.c]=!db.data[d.c];render()},
});
Object.assign(T,{partL:'Parcial: {n} de {t}|Partial: {n} of {t}',partS:'Parcial|Partial',lflL:'mismas {n} en {y}: {v}|same {n} in {y}: {v}',lflD:'vs mismas {n} en {y}|vs same {n} in {y}',cPart:'Parcial|Partial',cLfl:'Mismas participadas, año anterior|Same companies, previous year',inclCur:'Incluir año en curso|Include current year',inCur:'en curso|in progress',
 partLeg:'Rayado: año parcial, no todas las participadas seleccionadas han informado. Compare solo con «mismas n».|Hatched: partial year, not all selected companies have reported. Compare only with “same n”.'});
/* inicio de la gestora: huella de carbono por participada */
Object.assign(T,{ghV:'Con valor visible|With a visible value',ghL:'Último año completo|Last complete year',ghLfl:'Mismas, año anterior|Same companies, prior year',ghCo:'Participada|Company',ghPend:'pendiente · {p} %|pending · {p} %'});
function ghgHome(camp){const code='env-ghg-total',C=CAMPS[camp],py=C.hist[2],cy=C.per;const d=CM[code];
 const rows=CO.map(c=>{const g=gval(c.id,camp,code);const v=g&&g.v!=null?g.v:null;return{c,g,v,p:val(H[c.id][py],code),s:sub(c.id,camp)}});
 const vis=rows.filter(r=>r.v!=null);const sum=a=>a.reduce((x,r)=>x+(r.v??0),0);const pAll=rows.reduce((x,r)=>x+(r.p||0),0);const pVis=vis.reduce((x,r)=>x+(r.p||0),0);
 const f=v=>fv(v,code);
 const head=`<div class="ghs"><span><b>${vis.length}/${rows.length}</b>${t('ghV')} · ${perL(cy)}</span><span><b>${vis.length?f(sum(vis)):'—'}</b>${perL(cy)}${vis.some(r=>r.g.st==='prov')?' · '+t('Provisional').toLowerCase():''}</span><span><b>${vis.length?f(pVis):'—'}</b>${t('ghLfl')} (${py})</span><span><b>${f(pAll)}</b>${t('ghL')} (${py})</span></div>`;
 const body=rows.map(r=>`<div class="ghl"><span class="nm">${esc(r.c.n)}</span><span class="r">${r.p==null?'—':f(r.p)}</span><span class="r">${r.v!=null?`${f(r.v)} ${r.g.st==='prov'?miniProv():'<span class="vm">✓</span>'}`:`<span class="pend">${esc(t('ghPend',{p:prog(r.s).p}))}</span>`}</span></div>`).join('');
 return head+`<div class="ghl h"><span>${t('ghCo')}</span><span class="r">${py} <span class="u">${ul(d.u)}</span></span><span class="r">${perL(cy)}</span></div>`+body}
if(DEBUG){window.__dash={rec:(c,y,k)=>rec(c,y,k),agg:(key,f)=>aggCard(DC[key],selCos(f),selYears(f)),svg:cid=>svgCard(cid).svg,table:cid=>{const C=cardCtx(cid);return tdAoa(dTableData(C.d,C.rows,C.cos),C.unit)}};}
