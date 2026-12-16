/* ---------- downloads (claude.ai `downloads` capability) ---------- */
Object.assign(T,{
dl:'Descargar|Download',dlPng:'Gráfico (PNG)|Chart (PNG)',dlSvg:'Gráfico (SVG)|Chart (SVG)',dlCsv:'Tabla (CSV)|Table (CSV)',dlXlsx:'Tabla (Excel)|Table (Excel)',dlTab:'Descargar pestaña (Excel)|Download tab (Excel)',
dlRate:'Hay otra descarga en curso o demasiadas seguidas. Espere y vuelva a intentarlo.|Another download is in progress or there were too many in a row. Wait and try again.',
dlHost:'Esta aplicación no puede guardar archivos. Abra la página en un navegador o en un ordenador para descargarlo.|This app cannot save files. Open the page in a browser or on a computer to download it.',
dlNA:'La descarga no está disponible aquí.|Download is not available here.',dlLib:'No se ha podido preparar el archivo Excel. Pruebe con CSV.|The Excel file could not be prepared. Try CSV.',
dlNote:'Las descargas se activan al abrir la página publicada.|Downloads become available when the page is opened as published.',
});
let DL=null,DLBUSY=false;
const XLSX_URL='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
let XLSXP=null;
function loadXLSX(){if(window.XLSX)return Promise.resolve(window.XLSX);if(!XLSXP)XLSXP=new Promise((res,rej)=>{const s=document.createElement('script');s.src=XLSX_URL;s.onload=()=>window.XLSX?res(window.XLSX):rej(new Error('xlsx'));s.onerror=()=>{XLSXP=null;rej(new Error('xlsx'))};document.head.appendChild(s)});return XLSXP}
(async()=>{try{const u=window.claude&&window.claude.use;if(typeof u!=='function')return;const d=await window.claude.use('downloads');if(d){DL=d;document.body.classList.add('can-dl');loadXLSX().catch(()=>{})}}catch(e){}})();
async function dlSave(filename,dataFn){
 if(!DL||DLBUSY)return;DLBUSY=true;
 try{const data=await dataFn();await DL.save({filename,data})}
 catch(e){const c=e&&e.code;if(c==='declined'){}else if(c==='rate_limited')toast(t('dlRate'));else if(c==='host_unavailable')toast(t('dlHost'));else if(e&&e.message==='xlsx')toast(t('dlLib'));else if(e&&e.message==='pptx'){PPTXFAIL=true;toast(t('pptLib'));render()}else toast(t('dlNA'))}
 finally{DLBUSY=false}}
const slug=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60);
const isoDay=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
/* M1/A3: text cells a spreadsheet could read as a formula get a leading apostrophe; numbers stay numbers; NaN, Infinity, null and undefined become empty */
const safeTxt=s=>{s=String(s??'');return /^[=+\-@\t\r]/.test(s)?"'"+s:s};
const cellOut=(c,dec)=>typeof c==='number'?(Number.isFinite(c)?String(c).replace('.',dec):''):c==null?'':safeTxt(c);
function toCSV(aoa){const sep=L==='en'?',':';',dec=L==='en'?'.':',';const q=s=>/[";,\n\r]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;
 return '﻿'+aoa.map(r=>r.map(c=>typeof c==='number'?cellOut(c,dec):q(cellOut(c,dec))).join(sep)).join('\r\n')}
const cleanAoa=aoa=>aoa.map(r=>r.map(c=>typeof c==='number'?(Number.isFinite(c)?c:''):c==null?'':c));
async function toXLSX(sheets){sheets=sheets.map(([n,a])=>[n,cleanAoa(a)]);const X=await loadXLSX();const wb=X.utils.book_new();const used=new Set();
 sheets.forEach(([name,aoa])=>{let n=String(name).replace(/[\\\/\?\*\[\]:]/g,' ').slice(0,31).trim()||'Hoja';let k=2;while(used.has(n.toLowerCase()))n=n.slice(0,28)+' '+(k++);used.add(n.toLowerCase());
  const ws=X.utils.aoa_to_sheet(aoa);ws['!cols']=(aoa[0]||[]).map((_,i)=>({wch:Math.min(48,Math.max(10,...aoa.map(r=>String(r[i]??'').length+2)))}));X.utils.book_append_sheet(wb,ws,n)});
 const out=X.write(wb,{bookType:'xlsx',type:'array'});return new Blob([out],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
function lightTokens(){const r=document.documentElement;const prev=r.getAttribute('data-theme');r.setAttribute('data-theme','light');const cs=getComputedStyle(r);const o={};
 ['--c-ser-1','--c-ser-2','--c-ser-3','--c-cat-1','--c-cat-2','--c-cat-3','--c-cat-4','--c-cat-5','--c-cat-6','--c-chart-2','--c-chart-3','--c-n0','--c-n50','--c-n200','--c-n600','--c-n900','--prov-bg','--prov-bd','--prov-tag','--prov-ink','--c-warning','--c-warning-bg','--c-accent','--c-success','--c-success-bg','--c-info','--c-error'].forEach(k=>o[k]=cs.getPropertyValue(k).trim());
 if(prev==null)r.removeAttribute('data-theme');else r.setAttribute('data-theme',prev);return o}
async function svgToPng(svg,w,h){const img=new Image();const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 await new Promise((res,rej)=>{img.onload=res;img.onerror=()=>rej(new Error('png'));img.src=url});
 const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const g=c.getContext('2d');g.scale(2,2);g.drawImage(img,0,0,w,h);
 return await new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(new Error('png')),'image/png'))}
const dlBtn=(a,attrs,label)=>`<button class="btn xs q dlc" data-a="${a}" ${attrs||''}>${label}</button>`;
