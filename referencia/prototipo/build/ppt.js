/* ---------- PowerPoint (native, editable charts) and clipboard ---------- */
IP.copy='M9 9h11v11H9zM15 9V4H4v11h5';
Object.assign(T,{
dlPptx:'PowerPoint (.pptx)|PowerPoint (.pptx)',dlTabPptx:'Pestaña en PowerPoint|Tab as PowerPoint',
cpImg:'Copiar imagen|Copy image',cpTab:'Copiar tabla|Copy table',cpImgOk:'Imagen copiada. Péguela donde quiera.|Image copied. Paste it anywhere.',
cpTabOk:'Tabla copiada. Al pegarla en Excel o PowerPoint cae en celdas.|Table copied. Pasting into Excel or PowerPoint fills cells.',
cpImgFail:'No se pudo copiar aquí; use Gráfico (PNG).|Could not copy here; use Chart (PNG).',cpTabFail:'No se pudo copiar aquí; use Tabla (CSV).|Could not copy here; use Table (CSV).',
pptLib:'No se ha podido preparar el PowerPoint. Pruebe con PNG o Excel.|The PowerPoint file could not be prepared. Try PNG or Excel.',
pCalc:'Cálculo|Calculation',pCov:'Cobertura|Coverage',pProvW:'Provisional ({y}): valores de un cierre parcial, no validados por Sfira{s}. En el gráfico, en ámbar.|Provisional ({y}): values from a partial close, not validated by Sfira{s}. Shown in amber in the chart.',
pPartW:'Año parcial ({y}): solo {n} de {t} participadas han informado; compare solo con las mismas participadas{l}. En el gráfico, en gris claro.|Partial year ({y}): only {n} of {t} companies have reported; compare only with the same companies{l}. Shown in light grey in the chart.',
});
const PPTX_URL='https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js';
let PPTXP=null,PPTXFAIL=false;
function loadPPTX(){if(window.PptxGenJS)return Promise.resolve(window.PptxGenJS);if(PPTXFAIL)return Promise.reject(new Error('pptx'));
 if(!PPTXP)PPTXP=new Promise((res,rej)=>{const s=document.createElement('script');s.src=PPTX_URL;s.onload=()=>window.PptxGenJS?res(window.PptxGenJS):(PPTXFAIL=true,rej(new Error('pptx')));s.onerror=()=>{PPTXFAIL=true;PPTXP=null;rej(new Error('pptx'))};document.head.appendChild(s)});return PPTXP}
const hex=v=>{v=String(v||'').trim();if(/^#[0-9a-f]{6}$/i.test(v))return v.slice(1).toUpperCase();if(/^#[0-9a-f]{3}$/i.test(v))return v.slice(1).split('').map(c=>c+c).join('').toUpperCase();
 const m=v.match(/[\d.]+/g);if(m&&m.length>=3)return m.slice(0,3).map(x=>Math.round(+x).toString(16).padStart(2,'0')).join('').toUpperCase();return '888888'};
/* series exactly as "Ver datos": every chart series is matched to its table column */
function pptSeries(C){const td=dTableData(C.d,C.rows,C.cos),sp=C.spec;const byL={};td.cols.forEach((c,i)=>byL[c.l]=i);
 const totIdx=td.cols.findIndex(c=>[t('mTot'),t('avgL'),t('valOwn')].includes(c.l));
 const list=sp.type==='col'?sp.segs.map(s=>({l:s.l,c:s.c})):sp.series.map(s=>({l:s.l,c:s.c,co:s.co,pts:s.pts}));
 return{td,series:list.map(s=>{let i=byL[s.l];if(i==null)i=totIdx>=0?totIdx:0;const vals=td.body.map(b=>{const x=b.cells[i];return x&&typeof x.x==='number'&&Number.isFinite(x.x)?x.x:null});
  const prov=td.body.map((b,k)=>sp.type==='col'?!!C.rows[k].prov&&vals[k]!=null:!!(s.pts&&s.pts[k]&&s.pts[k].p));
  const part=C.rows.map(r=>!isP()&&!s.co&&!!r.partial);return{name:s.l,col:td.cols[i].l,color:s.c,values:vals,prov,part}}).flatMap(s=>{
  /* B2: in line charts the partial-year point is its own series, so it is not joined to the trend */
  if(sp.type!=='line'||!s.part.some((p,k)=>p&&s.values[k]!=null))return[s];
  const main=Object.assign({},s,{values:s.values.map((v,k)=>s.part[k]?null:v)});
  const pt=Object.assign({},s,{name:s.name+' · '+t('partS')+' '+C.rows.filter(r=>r.partial).map(r=>r.y).join(', '),partOf:s.name,values:s.values.map((v,k)=>s.part[k]?v:null)});return[main,pt]})}}
function pptWarn(C){const out=[];const pr=C.rows.filter(r=>r.prov);const td=dTableData(C.d,C.rows,C.cos);
 if(pr.length){const provs=[...new Set(td.body.filter(b=>pr.some(r=>r.y===b.y)).flatMap(b=>b.provs))];out.push(t('pProvW',{y:pr.map(r=>r.y).join(', '),s:provs.length?' ('+provs.join(', ')+')':''}))}
 if(!isP())C.rows.filter(r=>r.partial).forEach(r=>{const f=dFmt(C.d);out.push(t('pPartW',{y:r.y,n:r.cov,t:r.n,l:r.lfl&&(r.lfl.v!=null||r.lfl.dist)?' · '+t('lflL',{n:r.lfl.n,y:r.lfl.y,v:r.lfl.vt}):''}))});return out}
function pptSlide(pptx,C,tk,type){const R=s=>String(s).replace(/var\((--[\w-]+)\)/g,(m,k)=>tk[k]||'#888888');const FONT='Arial';
 const sl=pptx.addSlide();sl.background={color:'FFFFFF'};
 sl.addShape(pptx.ShapeType.rect,{x:0.5,y:0.38,w:0.55,h:0.05,fill:{color:hex(tk['--c-ser-1'])},line:{color:hex(tk['--c-ser-1']),width:0}});
 sl.addText(C.title,{x:0.5,y:0.48,w:12.3,h:0.55,fontFace:FONT,fontSize:24,bold:true,color:hex(tk['--c-ser-1']),margin:0});
 sl.addText(C.unit?`${t('iUnit')}: ${C.unit}`:'',{x:0.5,y:1.02,w:12.3,h:0.3,fontFace:FONT,fontSize:12,color:hex(tk['--c-n600']),margin:0});
 const meta=[];let chartMeta=null;
 if(C.spec.type==='tl'){const head=[t('hDato'),...C.rows.map(r=>r.y)];const rows=C.d.codes.map(k=>[nm(CM[k]),...C.rows.map(r=>tlTxt(r.tl[k],k))]);
  sl.addTable([head.map(h=>({text:String(h),options:{bold:true,color:hex(tk['--c-n600']),fill:{color:'F5F7FA'}}})),...rows.map(r=>r.map((c,i)=>({text:String(c),options:{align:i?'right':'left'}})))],{x:0.5,y:1.45,w:12.3,fontFace:FONT,fontSize:12,color:hex(tk['--c-n900']),border:{type:'solid',pt:0.75,color:hex(tk['--c-n200'])},colW:[5.1,...C.rows.map(()=>7.2/C.rows.length)]})}
 else{const {series}=pptSeries(C);const labels=C.rows.map(r=>String(r.y));
  const data=series.map(s=>({name:s.name,labels,values:s.values}));const colors=series.map(s=>hex(R(s.color)));
  const allInt=series.every(s=>s.values.every(v=>v==null||Number.isInteger(v)));const fc=allInt?'#,##0':'#,##0.0';
  const stacked=C.spec.type==='col'&&series.length>1;
  const o={x:0.5,y:1.45,w:12.3,h:3.75,chartColors:colors,fontFace:FONT,showLegend:series.length>1,legendPos:'t',legendFontFace:FONT,legendFontSize:11,legendColor:hex(tk['--c-n600']),
   catAxisLabelFontFace:FONT,catAxisLabelFontSize:12,catAxisLabelColor:hex(tk['--c-n600']),catAxisLineColor:hex(tk['--c-n200']),valAxisHidden:true,valGridLine:{style:'none'},
   showValue:series.length<=3,dataLabelFormatCode:fc,dataLabelFontFace:FONT,dataLabelFontSize:11,dataLabelFontBold:true,dataLabelColor:hex(tk['--c-n900'])};
  const axis=stacked||(C.spec.type==='line'&&series.length>2);if(axis)Object.assign(o,{showValue:false,valAxisHidden:false,valAxisLabelFontFace:FONT,valAxisLabelFontSize:10,valAxisLabelColor:hex(tk['--c-n600']),valAxisLabelFormatCode:fc,valAxisLineShow:false,valGridLine:{color:hex(tk['--c-n200']),size:0.75}});
  if(C.spec.type==='col'){Object.assign(o,{barDir:'col',barGrouping:stacked?'stacked':'clustered',barGapWidthPct:80,dataLabelPosition:'outEnd'});sl.addChart(pptx.ChartType.bar,data,o)}
  else{Object.assign(o,{lineSize:2,lineDataSymbol:'circle',lineDataSymbolSize:7,dataLabelPosition:'t'});if(!axis)o.showValue=series.length<=2;sl.addChart(pptx.ChartType.line,data,o)}
  chartMeta={type:C.spec.type,series};}
 const cov=`${t('pCov')}: `+C.rows.map(r=>`${r.y} ${t('covL',{n:r.cov,t:r.n})}`).join(' · ');
 meta.push({text:`${t('iFilters')}: ${C.sum.full}`},{text:`${t('pCalc')}: ${C.method}`},{text:cov});
 const warns=C.spec.type==='tl'?[]:pptWarn(C);
 const runs=[...meta.map(m=>({text:m.text,options:{color:hex(tk['--c-n600']),breakLine:true}})),...warns.map(w=>({text:w,options:{color:hex(tk['--prov-ink']),bold:true,breakLine:true}})),
  {text:isP()?t('pNote'):t('dNote'),options:{color:hex(tk['--c-n600']),italic:true,breakLine:true}}];
 sl.addText(runs,{x:0.5,y:5.32,w:12.3,h:1.6,fontFace:FONT,fontSize:10.5,valign:'top',margin:0,paraSpaceAfter:2});
 sl.addShape(pptx.ShapeType.line,{x:0.5,y:6.98,w:12.3,h:0,line:{color:hex(tk['--c-n200']),width:0.75}});
 sl.addText(`${t('genOn',{d:fdt(new Date())})}  ·  ${t('proto')} · ${t('fict')}`,{x:0.5,y:7.02,w:12.3,h:0.28,fontFace:FONT,fontSize:9,color:hex(tk['--c-n600']),margin:0});
 return chartMeta}
/* native charts have no hatching: give provisional and partial points their own fill */
async function pptMarkPoints(buf,metas,tk){const Z=window.JSZip;if(!Z)return buf;const z=await Z.loadAsync(buf);
 const files=Object.keys(z.files).filter(f=>/^ppt\/charts\/chart\d+\.xml$/.test(f)).sort((a,b)=>parseInt(a.match(/\d+/)[0])-parseInt(b.match(/\d+/)[0]));
 const provF=hex(tk['--prov-tag']),provL=hex(tk['--prov-bd']),partF='D9DEE5',partL=hex(tk['--c-n600']);
 for(let k=0;k<files.length;k++){const m=metas[k]||{series:[]};let x=await z.file(files[k]).async('string');let si=0;
  x=x.replace(/<c:ser>([\s\S]*?)<\/c:ser>/g,(all,body)=>{const s=m.series[si++];if(!s)return all;let dpts='';
   s.values.forEach((v,i)=>{if(v==null||!(s.prov[i]||s.part[i]))return;const f=s.prov[i]?provF:partF,l=s.prov[i]?provL:partL;
    const sp=`<c:spPr><a:solidFill><a:srgbClr val="${f}"/></a:solidFill><a:ln w="15875"><a:solidFill><a:srgbClr val="${l}"/></a:solidFill><a:prstDash val="dash"/></a:ln></c:spPr>`;
    const sc=hex(String(s.color).replace(/var\((--[\w-]+)\)/g,(mm,kk)=>tk[kk]||'#888888'));dpts+=m.type==='line'?`<c:dPt><c:idx val="${i}"/><c:marker><c:symbol val="circle"/><c:size val="9"/>${sp}</c:marker><c:bubble3D val="0"/><c:spPr><a:ln w="19050"><a:solidFill><a:srgbClr val="${sc}"/></a:solidFill><a:prstDash val="sysDot"/></a:ln></c:spPr></c:dPt>`:`<c:dPt><c:idx val="${i}"/><c:invertIfNegative val="0"/><c:bubble3D val="0"/>${sp}</c:dPt>`});
   if(!dpts)return all;const at=body.search(/<c:dLbls>|<c:cat>/);if(at<0)return all;return '<c:ser>'+body.slice(0,at)+dpts+body.slice(at)+'</c:ser>'});
  x=x.replace(/<c:pt idx="\d+"><c:v><\/c:v><\/c:pt>/g,'').replace(/<c:dispBlanksAs val="[a-z]+"\/>/,'<c:dispBlanksAs val="gap"/>');z.file(files[k],x)}
 return await z.generateAsync({type:'arraybuffer'})}
const PPT_MIME='application/vnd.openxmlformats-officedocument.presentationml.presentation';
async function buildPptx(cards){const P=await loadPPTX().catch(()=>{throw new Error('pptx')});const pptx=new P();pptx.layout='LAYOUT_WIDE';pptx.author='Plataforma de datos ESG';pptx.company='Sfira';pptx.title=cards.length===1?cards[0].title:'Dashboards';
 const tk=lightTokens();const metas=cards.map(C=>pptSlide(pptx,C,tk));
 let buf=await pptx.write({outputType:'arraybuffer'});buf=await pptMarkPoints(buf,metas.filter(Boolean),tk);return new Blob([buf],{type:PPT_MIME})}
function dlCardPptx(cid){const C=cardCtx(cid);if(!C.cos.length)return toast(t('noSelDl'));return dlSave(cardFile(C,'pptx'),async()=>await buildPptx([C]))}
function dlTabPptx(){const db=DB(),tab=db.tab,cards=TABS().find(x=>x[0]===tab)[2],tl=t(TABS().find(x=>x[0]===tab)[1]);
 const Cs=cards.map(k=>cardCtx(tab+'-'+k)).filter(C=>C.cos.length);if(!Cs.length)return toast(t('noSelDl'));
 return dlSave(`dashboards-${slug(tl)}_${isP()?slug(COM[S.pc].n):slug(fSummary(db.g).short)}_${isoDay()}.pptx`,async()=>await buildPptx(Cs))}
/* clipboard */
const CB_IMG=!!(navigator.clipboard&&navigator.clipboard.write&&window.ClipboardItem&&(!ClipboardItem.supports||ClipboardItem.supports('image/png')));
const CB_TXT=!!(navigator.clipboard&&navigator.clipboard.writeText);
if(CB_IMG||CB_TXT)document.body.classList.add('can-cp');
function cardTSV(C){const td=dTableData(C.d,C.rows,C.cos),aoa=tdAoa(td,C.unit);const dec=L==='en'?'.':',';
 return aoa.map(r=>r.map(c=>typeof c==='number'?cellOut(c,dec):cellOut(String(c??'').replace(/[\t\r\n]+/g,' '),dec)).join('\t')).join('\r\n')}
function cpImg(cid){const C=cardCtx(cid);if(!C.cos.length)return toast(t('noSelDl'));
 let p;try{const blob=(async()=>{const s=svgCard(cid);return await svgToPng(s.svg,s.W,s.H)})();p=navigator.clipboard.write([new ClipboardItem({'image/png':blob})])}catch(e){p=Promise.reject(e)}
 p.then(()=>toast(t('cpImgOk')),()=>toast(t('cpImgFail')))}
function cpTab(cid){const C=cardCtx(cid);if(!C.cos.length)return toast(t('noSelDl'));let p;try{p=navigator.clipboard.writeText(cardTSV(C))}catch(e){p=Promise.reject(e)}
 p.then(()=>toast(t('cpTabOk')),()=>toast(t('cpTabFail')))}
