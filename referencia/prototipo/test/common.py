"""Modulo comun de las suites e2e (e2e.py, e2e_r5.py, e2e_r6.py).
Contiene el preambulo, las listas de resultados (errs, issues, info) y las funciones de recorrido que eran
identicas en las tres suites (o en e2e.py y e2e_r6.py; e2e_r5.py redefine dash_tests, dl_tests y screens
con su propia version). Cada suite lo importa con `from common import *` y conserva solo lo que la distingue."""
import sys,glob,os,json,base64,io,re
from playwright.sync_api import sync_playwright
URL='file:///tmp/claude-0/s/660445350046/scratchpad/alt/prototipo/index.html?debug=1'
XL='/tmp/claude-0/s/660445350046/scratchpad/npmx/node_modules/xlsx/dist/xlsx.full.min.js'
STUB="window.__saves=[];window.claude={use:async n=>n==='downloads'?{save:async r=>(window.__saves.push(r),{status:'saved'})}:null};"
STUB_DECL="window.__saves=[];window.claude={use:async n=>n==='downloads'?{save:async r=>{throw {code:'declined',message:'no'}}}:null};"
SH='/tmp/claude-0/s/660445350046/scratchpad/alt/prototipo/shots/'
errs=[];issues=[];info={}
PRE="const S=__S(),LOG=__LOG();const {CAMPS,THEME,qSeq,rowState,sub,thrN,subN,unread,val,fv,prevVal,check}=__T;"
def hs(p,name):
    w=p.evaluate('[document.documentElement.scrollWidth,window.innerWidth]')
    if w[0]>w[1]: issues.append(f'HSCROLL {name} {w}')
def shot(p,name,full=False):
    p.wait_for_timeout(120); hs(p,name); p.screenshot(path=SH+name+'.png',full_page=full)
def click(p,sel): p.locator(sel).first.click()
def role(p,r): click(p,f'.strip [data-a=role][data-v="{r}"]')
def nav(p,v):
    if p.locator('.menub').is_visible(): click(p,'.menub'); p.wait_for_timeout(250)
    click(p,f'.nav [data-v="{v}"]')
def txt(p,sel): return p.locator(sel).first.inner_text()
def openG(p,g):
    if p.locator('.dfb.dfm').is_visible(): click(p,'.dfb.dfm')
    else: click(p,f'.dfb[data-g="{g}"]')
    p.wait_for_timeout(80)
def closePop(p): click(p,'.pop .pft [data-a=dbclose]')
def raw(p,card,year):
    el=p.locator(f'#dc-{card} [data-a=dbsel][data-v="{year}"][data-raw]:not([data-raw=""])').first
    return float(el.get_attribute('data-raw')), el.get_attribute('data-prov')
def recs(p,code,year,cos):
    return p.evaluate(f"""()=>{json.dumps(cos)}.map(c=>{{const r=window.__dash.rec(c,'{year}','{code}');return r?r.v:null}})""")
def esnum(s):
    s=s.strip().replace(' ','').replace(' ','').replace('%','').strip().split('\n')[0]
    return float(s.replace('.','').replace(',','.'))
def dash_tests(p,tag):
    role(p,'gest'); nav(p,'dash')
    for tab,n in [('esg',8),('env',6),('soc',7),('gov',7)]:
        click(p,f'[data-a=dbtab][data-v={tab}]'); c=p.locator('.dcard').count()
        if c!=n: issues.append(f'{tag} tab {tab} cards {c}!={n}')
        shot(p,f'{tag}-40-dash-{tab}',True)
    click(p,'[data-a=dbtab][data-v=esg]')
    ALL=['c1','c2','c3','c4','c5','c6'];F2=['c1','c4','c5'];F1=['c1','c2','c3','c6']
    v_all,_=raw(p,'esg-ghg','2025'); exp_all=sum(recs(p,'env-ghg-total','2025',ALL))
    lab_all=esnum(p.locator('#dc-esg-ghg [data-a=dbsel][data-v="2025"] .dvl').inner_text())
    info[tag+'_hand_ghg2025_all']=(lab_all,round(exp_all),recs(p,'env-ghg-total','2025',ALL))
    if abs(v_all-exp_all)>0.5 or abs(lab_all-round(exp_all))>1: issues.append(f'{tag} ghg all {v_all} vs {exp_all}')
    openG(p,'funds'); p.locator('.pop input[data-g=funds][value=F1]').uncheck(); closePop(p)
    v_f2,_=raw(p,'esg-ghg','2025'); exp_f2=sum(recs(p,'env-ghg-total','2025',F2))
    if abs(v_f2-exp_f2)>0.5: issues.append(f'{tag} ghg F2 {v_f2} vs {exp_f2}')
    shot(p,f'{tag}-41-dash-fund2')
    # FTE 2024 Fondo II hand check in social tab
    click(p,'[data-a=dbtab][data-v=soc]')
    lab=esnum(p.locator('#dc-soc-fte [data-a=dbsel][data-v="2024"] .dvl').inner_text()); r=recs(p,'org-employees-fte','2024',F2)
    info[tag+'_hand_fte2024_F2']=(lab,sum(r),r)
    if abs(lab-sum(r))>0.5: issues.append(f'{tag} fte F2 {lab} vs {sum(r)}')
    click(p,'[data-a=dbtab][data-v=esg]')
    openG(p,'funds'); p.locator('.pop input[data-g=funds][value=F1]').check(); closePop(p)
    v_b,_=raw(p,'esg-ghg','2025')
    if abs(v_b-exp_all)>0.5: issues.append(f'{tag} both funds double count? {v_b} vs {exp_all}')
    info[tag+'_ghg_F2_vs_all']=(v_f2,v_b,'naive F1+F2 would be',sum(recs(p,'env-ghg-total','2025',F1))+exp_f2)
    # renewable share 2023 Fondo I hand check (env tab)
    openG(p,'funds'); p.locator('.pop input[data-g=funds][value=F2]').uncheck(); closePop(p)
    click(p,'[data-a=dbtab][data-v=env]')
    rv,_=raw(p,'env-ren','2023'); ren=recs(p,'env-energy-consumption-renewable','2023',F1); nr=recs(p,'env-energy-consumption-nonrenewable','2023',F1)
    exp=sum(ren)/(sum(ren)+sum(nr)); info[tag+'_hand_ren2023_F1']=(round(rv*100,2),round(exp*100,2),ren,nr)
    if abs(rv-exp)>1e-9: issues.append(f'{tag} ren share {rv} vs {exp}')
    click(p,'[data-a=dball][data-c=g][data-g=every]'); click(p,'[data-a=dbtab][data-v=esg]')
    # coverage 2026
    cov=p.locator('#dc-esg-ghg .dx > span').nth(3).locator('.cov').inner_text(); n26=sum(1 for x in recs(p,'env-ghg-total','2026',ALL) if x is not None)
    info[tag+'_cov2026']=(cov,n26)
    if cov!=f'Parcial: {n26} de 6': issues.append(f'{tag} coverage {cov} vs {n26}')
    # card override
    click(p,'#dc-esg-int [data-a=dbpop]'); p.locator('#dc-esg-int .pop input[data-g=years][value="2023"]').uncheck()
    shot(p,f'{tag}-42-card-filter')
    closePop(p)
    own=p.locator('#dc-esg-int .own').count(); xs=p.locator('#dc-esg-int .dx > span').count(); gx=p.locator('#dc-esg-ghg .dx > span').count()
    click(p,'#dc-esg-int .dact [data-a=dbreset]'); own2=p.locator('#dc-esg-int .own').count(); xs2=p.locator('#dc-esg-int .dx > span').count()
    info[tag+'_override']=(own,xs,gx,own2,xs2)
    if not(own==1 and xs==3 and gx==4 and own2==0 and xs2==4): issues.append(f'{tag} override {own,xs,gx,own2,xs2}')
    # global year filter
    openG(p,'years'); p.locator('.pop input[data-g=years][value="2023"]').uncheck(); closePop(p)
    yx=p.locator('#dc-esg-ghg .dx > span').count(); info[tag+'_yearfilter_x']=yx
    if yx!=3: issues.append(f'{tag} year filter {yx}')
    click(p,'[data-a=dball][data-c=g][data-g=every]')
def only_c1(p):
    role(p,'gest'); nav(p,'dash'); click(p,'[data-a=dbtab][data-v=esg]')
    openG(p,'cos')
    for c in ['c2','c3','c4','c5','c6']: p.locator(f'.pop input[data-g=cos][value={c}]').uncheck()
    closePop(p)
    r=raw(p,'esg-ghg','2026') if p.locator('#dc-esg-ghg [data-a=dbsel][data-v="2026"][data-raw]:not([data-raw=""])').count() else (None,None)
    click(p,'[data-a=dball][data-c=g][data-g=every]'); return r
def lastsave(p):
    return p.evaluate("""async()=>{const r=__saves[__saves.length-1];const d=r.data;let bytes=null,text=null;
      if(typeof d==='string')text=d;else{const b=new Uint8Array(d instanceof Blob?await d.arrayBuffer():d);let s='';for(let i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);bytes=btoa(s)}
      return {fn:r.filename,text,bytes,n:__saves.length}}""")
def waitsave(p,n0):
    # fase 6: wait for the save event itself (the downloads capability call), not a fixed time
    try: p.wait_for_function('n=>window.__saves&&window.__saves.length>n', arg=n0, timeout=30000)
    except Exception: issues.append('no save'); return None
    return lastsave(p)
def dl_tests(p,tag):
    role(p,'gest'); nav(p,'dash'); click(p,'[data-a=dbtab][data-v=esg]')
    vis=p.locator('#dc-esg-ghg [data-a=dlm]').is_visible(); info[tag+'_dl_visible_with_stub']=vis
    if not vis: issues.append('dl button hidden with stub')
    labels=[x.split('\n')[0].strip() for x in p.locator('#dc-esg-ghg .dvl').all_inner_texts()]
    title=txt(p,'#dc-esg-ghg h2')
    res={}
    for fm in ['png','svg','csv','xlsx']:
        n0=p.evaluate('__saves.length'); click(p,'#dc-esg-ghg [data-a=dlm]'); shot(p,f'{tag}-44-dl-menu') if fm=='png' else None
        click(p,f'[data-a=dlx][data-c=esg-ghg][data-v={fm}]'); res[fm]=waitsave(p,n0)
    png=base64.b64decode(res['png']['bytes']); ok_png=png[:8]==b'\x89PNG\r\n\x1a\n' and len(png)>2000
    svg=res['svg']['text']; 
    import xml.dom.minidom as md
    try: md.parseString(svg.encode()); ok_xml=True
    except Exception as e: ok_xml=False
    ok_lab=all(l in svg for l in labels if l!='—') and title in svg
    # table on screen
    click(p,'#dc-esg-ghg [data-a=dbdata]')
    rows=p.evaluate("""()=>[...document.querySelectorAll('#dc-esg-ghg .dtbl tbody tr')].map(r=>[...r.cells].map(c=>c.innerText.trim()))""")
    def esn(x):
        x=x.replace(' ','').replace(' ','').replace('%','').strip()
        return None if x in('—','') else float(x.replace('.','').replace(',','.'))
    scr={r[0]:[esn(c) for c in r[1:-4]] for r in rows}
    csv=res['csv']['text']; ok_bom=csv.startswith('﻿'); lines=[l.split(';') for l in csv.lstrip('﻿').split('\r\n')]
    csvd={l[0]:[None if c=='' else float(c.replace(',','.')) for c in l[1:1+len(next(iter(scr.values())))]] for l in lines[1:]}
    def close(a,b):
        return all((x is None and y is None) or (x is not None and y is not None and abs(x-y)<=max(0.51,abs(x)*1e-3)) for x,y in zip(a,b))
    ok_csv=all(close(scr[k],csvd.get(k,[])) for k in scr)
    import openpyxl
    wb=openpyxl.load_workbook(io.BytesIO(base64.b64decode(res['xlsx']['bytes'])),data_only=True)
    ws=wb[wb.sheetnames[0]]; xl={str(r[0]):list(r[1:1+len(next(iter(scr.values())))]) for r in ws.iter_rows(min_row=2,values_only=True)}
    ok_num=all(isinstance(v,(int,float)) for k in xl for v in xl[k] if v not in (None,''))
    ok_xlsx=all(close(scr[k],[None if v in (None,'') else float(v) for v in xl.get(k,[])]) for k in scr) and 'Info' in wb.sheetnames
    info[tag+'_dl']=dict(files=[res[k]['fn'] for k in res],png=ok_png,svg_xml=ok_xml,svg_labels=ok_lab,csv_bom=ok_bom,csv_eq=ok_csv,xlsx_eq=ok_xlsx,xlsx_numeric=ok_num,sheets=wb.sheetnames)
    for k,v in [('png',ok_png),('svgxml',ok_xml),('svglab',ok_lab),('csv',ok_csv and ok_bom),('xlsx',ok_xlsx and ok_num)]:
        if not v: issues.append(f'{tag} download {k} failed')
    click(p,'#dc-esg-ghg [data-a=dbdata]')
    n0=p.evaluate('__saves.length'); click(p,'[data-a=dltab]'); r=waitsave(p,n0)
    wb=openpyxl.load_workbook(io.BytesIO(base64.b64decode(r['bytes']))); info[tag+'_tab_sheets']=(r['fn'],len(wb.sheetnames))
    if len(wb.sheetnames)!=9: issues.append(f'{tag} tab sheets {len(wb.sheetnames)}')
    nav(p,'exp')
    for fm in ['xlsx','csv']:
        n0=p.evaluate('__saves.length'); click(p,f'[data-a=download][data-f2={fm}]'); r=waitsave(p,n0); info[tag+'_exp_'+fm]=r['fn']
    nav(p,'camp'); click(p,'button[data-a=opencamp][data-v=A26]'); n0=p.evaluate('__saves.length'); click(p,'[data-a=dlcamp][data-f2=xlsx]'); info[tag+'_camp_dl']=waitsave(p,n0)['fn']
    nav(p,'plans'); n0=p.evaluate('__saves.length'); click(p,'[data-a=dlplan][data-f2=xlsx]'); r=waitsave(p,n0)
    wb=openpyxl.load_workbook(io.BytesIO(base64.b64decode(r['bytes']))); info[tag+'_plan_dl']=(r['fn'],wb.sheetnames)
def part_dash_tests(p,tag):
    role(p,'part'); nav(p,'home'); p.select_option('#pcSel','c1'); nav(p,'dash'); click(p,'[data-a=dbtab][data-v=esg]')
    raw=float(p.locator('#dc-esg-ghg [data-a=dbsel][data-v="2025"]').get_attribute('data-raw'))
    content=p.locator('#content').inner_text(); others=[n for n in ['Logística Atlántica','Clínicas Dentales Levante','Software de Gestión Ibérica','Alimentación Sierra Sur','Envases Técnicos Mediterráneo'] if n in content]
    st26=p.locator('#dc-esg-ghg .dx > span').nth(3).inner_text()
    nav(p,'hist'); h=p.evaluate("""()=>{const r=[...document.querySelectorAll('tbody tr')].find(r=>r.innerText.includes('env-ghg-total'));const i=[...document.querySelectorAll('thead th')].findIndex(th=>th.innerText.trim()==='2025');return r.cells[i].innerText}""")
    hv=float(h.split(' ')[0].replace('.','').replace(',','.'))
    info[tag+'_part_dash']=dict(dash2025=raw,hist2025=hv,others_in_dom=others,label2026=st26.replace('\n',' '))
    if raw!=hv or others: issues.append(f'{tag} participada dashboard {raw} {hv} {others}')
def camp_tests(p,tag):
    role(p,'gest'); nav(p,'camp')
    row=p.evaluate("""()=>{const r=[...document.querySelectorAll('tbody tr')].find(r=>r.innerText.includes('2026')&&r.cells[3].innerText.match(/Anual|Annual/));const c=[...r.cells].map(x=>x.innerText.trim());return c}""")
    cnts=[int(x) for x in row[8:12]]; info[tag+'_camp_counts']=(row[6],cnts)
    if sum(cnts)!=int(row[6]): issues.append(f'{tag} campaign counts {cnts} vs {row[6]}')
    click(p,'button[data-a=opencamp][data-v=A26]')
    before=txt(p,'[data-rem=c6]'); nlog0=p.evaluate("__LOG().filter(e=>e.act==='aRem').length")
    click(p,'[data-a=rem][data-c=c6]'); shot(p,f'{tag}-45-reminder-dlg'); click(p,'[data-a=dorem]')
    after=txt(p,'[data-rem=c6]'); nlog1=p.evaluate("__LOG().filter(e=>e.act==='aRem').length")
    info[tag+'_reminder']=(before,after,nlog0,nlog1)
    if not(int(after.split()[0])==int(before.split()[0])+1 and nlog1==nlog0+1): issues.append(f'{tag} reminder')
    pv0=p.evaluate("['c1','c5','c6'].map(c=>{const r=window.__dash.rec(c,'2026','fin-revenue');return r?r.p:null})")
    click(p,'[data-a=pcall]'); shot(p,f'{tag}-46-pcall-dlg'); click(p,'[data-a=dopcall]')
    role(p,'gest'); nav(p,'data'); click(p,'[data-a=gdfund][data-v=F2]')
    c5prov=p.evaluate("""()=>{const t=document.querySelector('.dg');const hi=[...t.rows[0].cells].findIndex(c=>c.textContent.includes('Alimentación'));return [...t.rows].slice(1).filter(r=>r.cells[hi].classList.contains('prov')).length}""")
    pv1=p.evaluate("['c1','c5','c6'].map(c=>{const r=window.__dash.rec(c,'2026','fin-revenue');return r?r.p:null})")
    info[tag+'_bulk_pc']=dict(before=pv0,after=pv1,c5_prov_cells=c5prov)
    if not(pv0[0] is None and pv1[0] is True and pv1[1] is True and c5prov>15): issues.append(f'{tag} bulk pc {pv1} {c5prov}')
def plan_tests(p,tag):
    def aggrow(cid):
        return p.evaluate(f"""()=>[...document.querySelector('tr[data-a=openplan][data-c={cid}]').cells].map(c=>c.innerText.trim())""")
    def kpis():
        return [x.strip() for x in p.locator('.kpis .kv').all_inner_texts()]
    role(p,'gest'); nav(p,'plans'); click(p,'[data-a=pffund][data-v=F1]')
    info[tag+'_plan_F1_before']=(kpis(),aggrow('c1'))
    role(p,'part'); nav(p,'home'); p.select_option('#pcSel','c1'); nav(p,'plan')
    k0=kpis(); click(p,'[data-a=ininew]')
    p.fill('#ini-title','Auditoría energética de las tres plantas'); p.select_option('#ini-pil','E'); p.fill('#ini-owner','Andrés Ibarra'); p.fill('#ini-role','Director de Operaciones')
    p.fill('#ini-due','2026-12-01'); p.select_option('#ini-status','ec'); p.fill('#ini-code','env-energy-consumption-nonrenewable'); p.dispatch_event('#ini-code','change')
    shot(p,f'{tag}-47-ini-new'); click(p,'[data-a=inisave]')
    p.fill('#upd-note','Visita a Valladolid realizada.'); p.fill('#upd-prog','20'); click(p,'[data-a=iniupd]'); shot(p,f'{tag}-48-ini-updated')
    click(p,'.ph [data-a=pclose]'); k1=kpis()
    late=p.locator('tr[data-a=inip]:has-text("Auditoría energética") .late').count()
    info[tag+'_plan_part']=(k0,k1,late)
    if not(int(k1[0])==int(k0[0])+1 and late==1 and int(k1[3])==int(k0[3])+1): issues.append(f'{tag} plan create {k0} {k1} {late}')
    role(p,'gest'); nav(p,'plans'); click(p,'[data-a=pffund][data-v=F1]')
    info[tag+'_plan_F1_after']=(kpis(),aggrow('c1'))
    role(p,'sfira'); nav(p,'plans'); click(p,'tr[data-a=inip]:has-text("Auditoría energética")')
    p.fill('#upd-note','Revisado por Sfira: falta el alcance de la auditoría.'); click(p,'[data-a=ininote]')
    sf=p.locator('.ulog .ul:has-text("Revisado por Sfira") .chip:has-text("Sfira")').count(); lg=p.evaluate("__LOG().filter(e=>e.act==='aPlanNote').length")
    shot(p,f'{tag}-49-sfira-note'); click(p,'.ph [data-a=pclose]')
    info[tag+'_sfira_note']=(sf,lg)
    if not(sf==1 and lg==1): issues.append(f'{tag} sfira note')
def TH(code): return {'env':'env','soc':'soc','gov':'gov'}.get(code.split('-')[0],'gen')
def S_(p,expr): return p.evaluate("(()=>{"+PRE+"return "+expr+"})()")
def phone(p): return p.locator('.menub').is_visible()
def goq(p,code):
    if phone(p):
        p.select_option('.qmnav [data-f=secsel]',TH(code)); p.select_option('.qmnav [data-f=qjump]',code)
    else:
        click(p,f'.secs [data-a=sec][data-v={TH(code)}]'); click(p,f'.sqi[data-c="{code}"]')
    p.wait_for_timeout(60)
    if S_(p,'S.qcur')!=code: issues.append(f'goq failed {code} -> {S_(p,"S.qcur")}')
def openpane(p):
    if phone(p): click(p,'.cbtnm'); p.wait_for_timeout(150)
    elif p.locator('.ctab').count(): click(p,'.ctab')
def closesheet(p):
    if S_(p,'S.csheet'): p.keyboard.press('Escape'); p.wait_for_timeout(100)
def mention(p,prefix,text_before,text_after,tag,shotname=None):
    p.locator('#cmp-in').click(); p.keyboard.type(text_before+'@'+prefix); p.wait_for_timeout(80)
    sug=p.locator('#cmp-sug'); vis=sug.is_visible(); s=sug.inner_text() if vis else ''
    if shotname: shot(p,shotname)
    p.keyboard.press('Enter'); v=p.locator('#cmp-in').input_value()
    p.keyboard.type(text_after); click(p,'[data-a=cpost]'); p.wait_for_timeout(80)
    return vis,s,v
def c_tests(p,tag):
    r={}
    role(p,'part'); nav(p,'list'); click(p,'[data-a=openq][data-v=A26]'); goq(p,'env-ghg-scope1'); openpane(p)
    shot(p,f'{tag}-60-q-comments-pane')
    vis,s,v=mention(p,'Ele','Revisa este dato, ',' por favor, la variación frente a 2025.',tag,f'{tag}-61-mention-autocomplete')
    th=S_(p,"__cm.threads()['c1|A26|env-ghg-scope1']")
    r['autocomplete']=(vis,'Elena Vidal' in s,v)
    if not vis or 'Elena Vidal' not in s or '@Elena Vidal ' not in v: issues.append(f'{tag} autocomplete {r["autocomplete"]}')
    if not th or th['msgs'][-1]['mentions']!=['u-ev']: issues.append(f'{tag} mention not stored')
    shot(p,f'{tag}-62-comment-posted')
    if not phone(p): r['left_marker']=txt(p,'.sqi[data-c="env-ghg-scope1"] .ccnt')
    closesheet(p)
    role(p,'sfira'); b=p.locator('.bell .bdg'); r['sf_bell']=b.inner_text() if b.count() else '0'
    if r['sf_bell']!='1': issues.append(f'{tag} sfira bell {r["sf_bell"]}')
    click(p,'[data-a=bell]'); shot(p,f'{tag}-63-notifications'); click(p,'.nit')
    p.wait_for_timeout(150)
    r['sf_open']=(S_(p,'S.view.sfira'),S_(p,'S.sSub'),S_(p,'S.ccode'),S_(p,'unread()'))
    pane=p.locator('.csheet .cpane' if phone(p) else '.rq3 > .cpane').first.inner_text()
    if r['sf_open'][:3]!=('review','c1','env-ghg-scope1') or 'Revisa este dato' not in pane: issues.append(f'{tag} sfira open from bell {r["sf_open"]}')
    shot(p,f'{tag}-64-sfira-review-thread')
    vis,s,v=mention(p,'Jav','Correcto. ',' lo dejamos anotado para el informe del fondo.',tag)
    r['sf_reply']=(vis,v)
    r['rrow_marker']=(txt(p,'[data-rrow="env-ghg-scope1"] .ccnt'),S_(p,"thrN('c1','A26','env-ghg-scope1')"))
    if r['rrow_marker'][0].strip()!=str(r['rrow_marker'][1]): issues.append(f'{tag} review row marker {r["rrow_marker"]}')
    shot(p,f'{tag}-65-sfira-replied')
    closesheet(p)
    role(p,'gest'); b=p.locator('.bell .bdg'); r['g_bell']=b.inner_text() if b.count() else '0'
    if r['g_bell']!='1': issues.append(f'{tag} gest bell {r["g_bell"]}')
    click(p,'[data-a=bell]'); click(p,'.nit'); p.wait_for_timeout(150)
    ptxt=p.locator('.panel').inner_text(); r['g_open']=(S_(p,'S.view.gest'),'lo dejamos anotado' in ptxt)
    if r['g_open']!=('campd',True): issues.append(f'{tag} gest open from bell {r["g_open"]}')
    shot(p,f'{tag}-66-gest-thread-from-bell')
    click(p,'.ph [data-a=pclose]')
    btn=txt(p,'[data-a=cmtp][data-c=c1]'); n=S_(p,"subN('c1','A26')"); r['campd_btn']=(btn,n)
    if f'({n})' not in btn: issues.append(f'{tag} campd comments count {btn} vs {n}')
    click(p,'[data-a=cmtp][data-c=c1]'); shot(p,f'{tag}-67-gest-comments-panel')
    leak=p.evaluate("""()=>{const {CAMPS,sub,val,fv}=__T;const tx=document.querySelector('.panel').innerText;const s=sub('c1','A26');const out=[];
      CAMPS.A26.pts.forEach(c=>{const v=val(s.vals,c);if(typeof v==='number'&&Math.abs(v)>=100){const f=fv(v,c);if(tx.includes(f))out.push(c+'='+f)}});return out}""")
    r['leak']=leak
    if leak: issues.append(f'{tag} gest comments panel shows values {leak}')
    click(p,'.panel .tli[data-v="env-ghg-scope1"]'); click(p,'.panel [data-a=cres]')
    res1=S_(p,"__cm.threads()['c1|A26|env-ghg-scope1'].resolved"); shot(p,f'{tag}-68-thread-resolved')
    click(p,'.panel [data-a=cres]'); res2=S_(p,"__cm.threads()['c1|A26|env-ghg-scope1'].resolved")
    r['resolve']=(res1,res2)
    if r['resolve']!=(True,False): issues.append(f'{tag} resolve/reopen {r["resolve"]}')
    click(p,'.ph [data-a=pclose]')
    acts=S_(p,"LOG.map(e=>e.act)"); r['log']={a:acts.count(a) for a in ['aCmt','aMention','aCmtRes','aCmtReo']}
    if any(v==0 for v in r['log'].values()): issues.append(f'{tag} audit missing {r["log"]}')
    role(p,'sfira'); nav(p,'log'); shot(p,f'{tag}-69-audit-comments')
    # list-view row marker
    role(p,'part'); nav(p,'list'); click(p,'[data-a=openq][data-v=A26]'); goq(p,'env-ghg-scope3'); click(p,'[data-a=qview][data-v=list]')
    r['row_marker']=(txt(p,'#row-env-ghg-scope3 .ccnt'),S_(p,"thrN('c1','A26','env-ghg-scope3')"))
    if r['row_marker'][0].strip()!=str(r['row_marker'][1]): issues.append(f'{tag} list row marker {r["row_marker"]}')
    click(p,'[data-a=qview][data-v=one]')
    info[tag+'_comments']=r
def full_year_test(b,w,h,tag):
    q=b.new_page(viewport={'width':w,'height':h}); qe=[]; q.on('pageerror',lambda e:qe.append(str(e)))
    q.goto(URL); q.wait_for_timeout(500); q.evaluate('__demoFillAll()')
    role(q,'gest'); nav(q,'dash')
    el=q.locator('#dc-esg-ghg [data-a=dbsel][data-v="2026"]').first
    r=(el.get_attribute('data-partial'),q.locator('#dc-esg-ghg .cov.part').count(),q.locator('#dc-esg-ghg .dbar.part').count(),qe)
    info[tag+'_all_six']=r
    if r[0]!='false' or r[1] or r[2] or qe: issues.append(f'{tag} partial mark after all six {r}')
    shot(q,f'{tag}-52-dash-all-reported')
    q.close()
def screens(p,tag):
    shot(p,f'{tag}-01-part-home')
    if tag=='m': click(p,'.menub'); p.wait_for_timeout(300); shot(p,f'{tag}-01b-drawer'); p.locator('.sov').click(position={'x':370,'y':500})
    nav(p,'list'); shot(p,f'{tag}-02-part-list')
    click(p,'[data-a=openq][data-v=A26]'); shot(p,f'{tag}-03-part-q-question')
    click(p,'[data-a=qnext]'); click(p,'[data-a=qnext]'); shot(p,f'{tag}-03b-part-q-question3')
    nav(p,'hist'); shot(p,f'{tag}-05-part-hist')
    nav(p,'dash')
    for tb in ['esg','env','soc','gov']:
        click(p,f'[data-a=dbtab][data-v={tb}]'); shot(p,f'{tag}-05b-part-dash-{tb}',True)
    click(p,'[data-a=dbtab][data-v=esg]')
    nav(p,'plan'); shot(p,f'{tag}-05c-part-plan',True)
    p.select_option('#pcSel','c3'); shot(p,f'{tag}-05d-part-plan-empty'); p.select_option('#pcSel','c1')
    role(p,'gest'); shot(p,f'{tag}-06-gest-home',True)
    nav(p,'port'); shot(p,f'{tag}-07-gest-port')
    nav(p,'camp'); shot(p,f'{tag}-07b-gest-camps'); click(p,'button[data-a=opencamp][data-v=A26]'); shot(p,f'{tag}-07c-gest-campd',True)
    nav(p,'plans'); shot(p,f'{tag}-07d-gest-plans',True); click(p,'button[data-a=openplan][data-c=c1]'); shot(p,f'{tag}-07e-gest-plan-c1')
    click(p,'tr[data-a=inip]'); shot(p,f'{tag}-07f-gest-ini-panel'); click(p,'.ph [data-a=pclose]')
    nav(p,'data'); shot(p,f'{tag}-08-gest-data')
    click(p,'.dg [data-a=cell][data-c=c2][data-v=env-ghg-scope1]'); shot(p,f'{tag}-09-gest-cell-panel'); click(p,'.ph [data-a=pclose]')
    nav(p,'dash'); shot(p,f'{tag}-10-gest-dash')
    nav(p,'exp'); shot(p,f'{tag}-11-gest-exp')
    role(p,'sfira'); shot(p,f'{tag}-12-sfira-home')
    nav(p,'plans'); shot(p,f'{tag}-12b-sfira-plans')
    nav(p,'queue'); shot(p,f'{tag}-13-sfira-queue')
    click(p,'button[data-a=opensub][data-c=c2]'); shot(p,f'{tag}-14-sfira-review')
    click(p,'[data-a=rexp][data-c=env-ghg-scope1]'); shot(p,f'{tag}-15-sfira-review-detail')
    nav(p,'cat'); shot(p,f'{tag}-16-catalogue'); click(p,'tr[data-a=catp][data-c=env-ghg-total]'); shot(p,f'{tag}-17-cat-panel'); click(p,'.ph [data-a=pclose]')
    nav(p,'log'); shot(p,f'{tag}-18-audit')
    click(p,'[data-a=tour]'); shot(p,f'{tag}-19-tour'); click(p,'.dlg [data-a=closem]')
    if tag=='m' and not p.locator('[data-a=scope]').first.is_visible(): click(p,'.menub'); p.wait_for_timeout(250)  # alt: scope link lives in the page footer
    click(p,'[data-a=scope]'); shot(p,f'{tag}-20-scope'); click(p,'.dlg [data-a=closem]')
    click(p,'.top [data-a=lang][data-v=en]'); role(p,'part'); nav(p,'home'); shot(p,f'{tag}-21-en-part-home'); nav(p,'list'); click(p,'[data-a=openq][data-v=A26]'); shot(p,f'{tag}-22-en-q'); click(p,'.top [data-a=lang][data-v=es]')
    # devuelto c3
    nav(p,'home'); p.select_option('#pcSel','c3'); nav(p,'list'); click(p,'[data-a=openq][data-v=A26]')
    info[tag+'_c3_first']=S_(p,'S.qcur')
    if S_(p,'S.qcur')!='env-waste-hazardous': issues.append(f'{tag} devuelto does not open on returned question')
    shot(p,f'{tag}-23-part-devuelto')
    openpane(p); shot(p,f'{tag}-23b-devuelto-return-thread'); closesheet(p)
    nav(p,'home'); p.select_option('#pcSel','c1')
def e2e(p,tag):
    role(p,'part'); nav(p,'list'); click(p,'[data-a=openq][data-v=A26]')
    if S_(p,'S.qv')!='one': click(p,'[data-a=qview][data-v=one]')
    p0=txt(p,'#ap-num')
    goq(p,'env-ghg-scope3'); p.fill('#in-env-ghg-scope3','41500'); p.dispatch_event('#in-env-ghg-scope3','change')
    goq(p,'env-energy-consumption-renewable'); p.fill('#in-env-energy-consumption-renewable','8000000')
    st=p.locator('#st-env-energy-consumption-renewable .si').get_attribute('class'); vr=txt(p,'#var-env-energy-consumption-renewable')
    if 'si-warn' not in st: issues.append('no warn icon '+st)
    m=p.locator('#msg-env-energy-consumption-renewable').get_attribute('class')
    if 'm-unit' not in m: issues.append('unit msg missing '+m)
    shot(p,f'{tag}-24-unit-warning')
    p.select_option('#u-env-energy-consumption-renewable','kWh')
    m=p.locator('#msg-env-energy-consumption-renewable').get_attribute('class')
    if 'm-unit' in m: issues.append('unit warning persists')
    conv=txt(p,'#conv-env-energy-consumption-renewable'); p1=txt(p,'#ap-num')
    if p0==p1: issues.append('progress static')
    click(p,'[data-a=save]')
    role(p,'gest'); nav(p,'camp'); click(p,'button[data-a=opencamp][data-v=A26]'); prog=p.locator('tbody tr:has-text("Industrias")').first.inner_text()
    click(p,'[data-a=pcdlg][data-c=c1]'); shot(p,f'{tag}-25-pc-dialog'); click(p,'[data-a=dopc]')
    nav(p,'data'); nprov=p.locator('.dg td.prov').count(); info[tag+'_c1_2026_after_pc']=only_c1(p); shot(p,f'{tag}-43-dash-after-pc',True)
    role(p,'part'); nav(p,'list'); click(p,'[data-a=openq][data-v=A26]'); click(p,'[data-a=fill]'); click(p,'[data-a=save]'); click(p,'[data-a=submitdlg]')
    if p.locator('[data-a=pfall]').count(): click(p,'[data-a=pfall]')   # fase 7: sample values leave prefills pending; the user confirms them
    if p.locator('[data-a=dosubmit]').is_disabled():
        click(p,'.dlg [data-a=closem]')
        for code in S_(p,"CAMPS.A26.pts.filter(c=>rowState(sub('c1','A26'),c)==='warn')"):
            goq(p,code); p.fill(f'#cm-{code}','Explicación de prueba.')
        click(p,'[data-a=submitdlg]')
        if p.locator('[data-a=pfall]').count(): click(p,'[data-a=pfall]')
    shot(p,f'{tag}-26-submit-dialog')
    click(p,'[data-a=dosubmit]'); st1=txt(p,'.qbar .chip'); goq(p,'env-ghg-scope1'); locked=p.locator('#in-env-ghg-scope1').is_disabled(); shot(p,f'{tag}-27-part-locked')
    role(p,'sfira'); nav(p,'queue'); click(p,'button[data-a=opensub][data-c=c1]')
    click(p,'[data-a=dec][data-c=env-ghg-scope3][data-v=ret]'); p.fill('#rd-env-ghg-scope3','Confirme el alcance 3: falta la categoría 4.')
    click(p,'[data-a=dec][data-c=env-ghg-scope1][data-v=ok]')
    p.locator('#rd-env-ghg-scope3').scroll_into_view_if_needed(); shot(p,f'{tag}-28-sfira-return')
    click(p,'[data-a=retdlg]'); click(p,'[data-a=doret]')
    th=S_(p,"__cm.threads()['c1|A26|env-ghg-scope3'].msgs.slice(-1)[0]"); ret_in_thread=bool(th and th.get('ret') and 'categoría 4' in th['text'])
    if not ret_in_thread: issues.append(f'{tag} returned comment not in thread')
    role(p,'part'); nav(p,'home'); shot(p,f'{tag}-29-part-home-returned')
    click(p,'.li [data-a=openq][data-f2=fix]'); first=S_(p,'S.qcur'); shot(p,f'{tag}-29b-fix-question'); openpane(p); shot(p,f'{tag}-29c-fix-thread'); closesheet(p)
    click(p,'[data-a=qf][data-v=all]'); seq0=S_(p,"qSeq(sub('c1','A26'))[0]")
    if first!='env-ghg-scope3' or seq0!='env-ghg-scope3': issues.append(f'{tag} devuelto order {first} {seq0}')
    st2=txt(p,'.qbar .chip'); goq(p,'env-ghg-scope1'); other=p.locator('#in-env-ghg-scope1').is_disabled(); goq(p,'env-ghg-scope3'); fixen=p.locator('#in-env-ghg-scope3').is_enabled()
    shot(p,f'{tag}-30-part-returned')
    p.fill('#in-env-ghg-scope3','43800'); p.dispatch_event('#in-env-ghg-scope3','change'); click(p,'[data-a=submitdlg]')
    if p.locator('[data-a=dosubmit]').is_disabled():
        click(p,'.dlg [data-a=closem]'); goq(p,'env-ghg-scope3')
        p.fill('#cm-env-ghg-scope3','Añadida la categoría 4.'); click(p,'[data-a=submitdlg]')
    click(p,'[data-a=dosubmit]')
    role(p,'sfira'); nav(p,'queue'); click(p,'button[data-a=opensub][data-c=c1]')
    fixed=p.locator('.rrow .chip:has-text("Corregido")').count()
    click(p,'[data-a=valdlg]'); click(p,'[data-a=doval]'); st3=txt(p,'.qbar .chip')
    nav(p,'queue'); click(p,'[data-a=sq][data-v=all]'); click(p,'button[data-a=opensub][data-c=c4]'); click(p,'[data-a=reodlg]')
    rd=p.locator('#reoBtn').is_disabled(); p.fill('#reoR','Corrección de ingresos tras auditoría'); re=p.locator('#reoBtn').is_enabled(); click(p,'#reoBtn'); st4=txt(p,'.qbar .chip')
    info[tag+'_c1_2026_after_val']=only_c1(p)
    role(p,'gest'); nav(p,'data'); click(p,'[data-a=gdfund][data-v=F1]')
    c1=p.evaluate("""()=>{const t=document.querySelector('.dg');const hi=[...t.rows[0].cells].findIndex(c=>c.textContent.includes('Industrias'));const r=[...t.rows].slice(1);return [r.filter(x=>x.cells[hi].classList.contains('prov')).length,r.filter(x=>x.cells[hi].querySelector('.vm')).length]}""")
    shot(p,f'{tag}-31-gest-final')
    role(p,'sfira'); nav(p,'log'); nlog=p.locator('tbody tr.new').count(); shot(p,f'{tag}-32-audit-after')
    print(tag,dict(p0=p0,p1=p1,var=vr,conv=conv,prog=prog.replace('\n',' | ')[:120],nprov=nprov,st1=st1,locked=locked,ret_in_thread=ret_in_thread,first_returned=first,st2=st2,other_locked=other,fix_enabled=fixen,fixed=fixed,st3=st3,reo_dis=rd,reo_en=re,st4=st4,c1_prov_val=c1,newlog=nlog))
    for k,v in [('st1',st1=='Enviado'),('locked',locked),('st2',st2=='Devuelto'),('other',other),('fixen',fixen),('st3',st3=='Validado'),('reo',rd and re),('st4',st4=='Devuelto')]:
        if not v: issues.append(f'{tag} flow {k}')
def align(p,tag):
    role(p,'part'); nav(p,'list'); click(p,'[data-a=openq][data-v=A26]'); click(p,'[data-a=qview][data-v=list]'); goq_list=None
    xs=p.evaluate("""()=>{const s=new Set();document.querySelectorAll('.qrow .qi').forEach(e=>s.add(Math.round(e.getBoundingClientRect().left)));const v=new Set();document.querySelectorAll('.qrow .qv').forEach(e=>v.add(Math.round(e.getBoundingClientRect().right)));return [[...s],[...v]]}""")
    info[tag+'_q_col_x']=xs
    click(p,'[data-a=qview][data-v=one]')
