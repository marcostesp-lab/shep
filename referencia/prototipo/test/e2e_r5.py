import sys,glob,os,json,base64,io,re
from playwright.sync_api import sync_playwright
from common import *   # comun: URL, XL, STUB, SH, errs, issues, info, PRE y los recorridos compartidos
# N5: captures are overwritten by name; nothing created by other runs is deleted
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
    if cov!=f'Parcial: {n26} de 6': issues.append(f'{tag} coverage {cov} vs {n26}')  # alt: partial-year label added after r5 (as in e2e.py)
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
    scr={r[0]:[esn(c) for c in r[1:-4]] for r in rows}  # alt: table gained coverage/partial/LFL columns after r5 (as in e2e.py)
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
    # alt: exported files carry context (filters, method, coverage, provisional and partial-year marks)
    hdr=[c.strip('"') for c in lines[0]]; r26=dict(zip(hdr,next(l for l in lines[1:] if l[0]=='2026')))
    ws2=wb['Info']; inf={str(a):str(b) for a,b in ws2.iter_rows(values_only=True)}
    xr=[r for r in ws.iter_rows(values_only=True)]; xh=list(xr[0]); x26=dict(zip(xh,next(r for r in xr[1:] if str(r[0])=='2026')))
    ctx=dict(svg_filters=('Filtros' in svg or 'Filters' in svg) and 'Fondos' in svg, svg_method=inf.get('Método','~') in svg, svg_prov='Prov.' in svg, svg_partial=('Parcial: ' in svg) and ('año parcial' in svg),
             csv_cov=r26.get('Cobertura','').endswith('de 6'), csv_partial=r26.get('Parcial')=='Sí', csv_prov=r26.get('Estado')=='Provisional' and 'Total' in r26.get('Valores provisionales',''),
             xlsx_info=all(k in inf for k in ['Filtros','Método','Unidad']) and 'Fondos' in inf['Filtros'], xlsx_cov=str(x26.get('Cobertura','')).endswith('de 6'), xlsx_partial=x26.get('Parcial')=='Sí', xlsx_prov=x26.get('Estado')=='Provisional')
    info[tag+'_dl_context']=ctx
    for k,v in ctx.items():
        if not v: issues.append(f'{tag} export context {k} missing')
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
def screens(p,tag):
    shot(p,f'{tag}-01-part-home')
    if tag=='m': click(p,'.menub'); p.wait_for_timeout(300); shot(p,f'{tag}-01b-drawer'); p.locator('.sov').click(position={'x':370,'y':500})
    nav(p,'list'); shot(p,f'{tag}-02-part-list')
    click(p,'[data-a=openq][data-v=A26]'); shot(p,f'{tag}-03-part-q')
    # alt: r6 made 'one by one' the default view; r5 row checks need the list view on the environment section
    click(p,'[data-a=qview][data-v=list]')
    if p.locator('.secs [data-a=sec][data-v=env]').first.is_visible(): click(p,'.secs [data-a=sec][data-v=env]')
    else: p.select_option('.qmnav select[data-f=secsel]','env')
    p.wait_for_timeout(150)
    # rows per screen
    n=p.evaluate("[...document.querySelectorAll('.qrow')].filter(r=>{const b=r.getBoundingClientRect();return b.top>=0&&b.bottom<=innerHeight}).length")
    info[tag+'_rows_visible_first_screen']=n
    p.evaluate("document.querySelector('#row-env-ghg-scope1').scrollIntoView({block:'center'})")
    n2=p.evaluate("[...document.querySelectorAll('.qrow')].filter(r=>{const b=r.getBoundingClientRect();return b.top>=0&&b.bottom<=innerHeight}).length")
    info[tag+'_rows_visible_mid']=n2
    click(p,'[data-a=qexp][data-c=env-energy-consumption-nonrenewable]'); p.evaluate("document.querySelector('#row-env-energy-consumption-nonrenewable').scrollIntoView({block:'start'});window.scrollBy(0,-140)"); shot(p,f'{tag}-04-part-q-detail')
    click(p,'[data-a=qexp][data-c=env-energy-consumption-nonrenewable]')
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
    nav(p,'home'); p.select_option('#pcSel','c3'); nav(p,'list'); click(p,'[data-a=openq][data-v=A26]'); click(p,'[data-a=qexp][data-c=env-waste-hazardous]')
    p.evaluate("document.querySelector('#row-env-waste-hazardous').scrollIntoView({block:'start'});window.scrollBy(0,-150)"); shot(p,f'{tag}-23-part-devuelto')
    nav(p,'home'); p.select_option('#pcSel','c1')
def run(w,h,tag):
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        p=b.new_page(viewport={'width':w,'height':h},device_scale_factor=2 if w<500 else 1)
        p.on('console',lambda m: m.type=='error' and 'ERR_TUNNEL' not in m.text and errs.append(f'{tag} console: {m.text}'))
        p.on('pageerror',lambda e: errs.append(f'{tag} pageerror: {e}'))
        p.route('https://cdnjs.cloudflare.com/**',lambda r:r.fulfill(path=XL,content_type='application/javascript'))
        p.add_init_script(STUB)
        p.goto(URL); p.wait_for_timeout(500)
        screens(p,tag); dash_tests(p,tag); dl_tests(p,tag); part_dash_tests(p,tag); camp_tests(p,tag); plan_tests(p,tag); align(p,tag); e2e(p,tag)
        # no capability: controls hidden, nothing throws
        q=b.new_page(viewport={'width':w,'height':h}); qe=[]; q.on('pageerror',lambda e:qe.append(str(e)))
        q.goto(URL); q.wait_for_timeout(600); q.locator('.strip [data-a=role][data-v=gest]').click()
        if q.locator('.menub').is_visible(): q.locator('.menub').click(); q.wait_for_timeout(250)
        q.locator('.nav [data-v=dash]').click(); vis=sum(1 for e in q.locator('.dlc').all() if e.is_visible())
        info[tag+'_nostub']=(vis,qe)
        if vis or qe: issues.append(f'{tag} nostub {vis} {qe}')
        # declined
        r=b.new_page(viewport={'width':w,'height':h}); re_=[]; r.on('pageerror',lambda e:re_.append(str(e)))
        r.route('https://cdnjs.cloudflare.com/**',lambda x:x.fulfill(path=XL,content_type='application/javascript'))
        r.add_init_script(STUB_DECL); r.goto(URL); r.wait_for_timeout(600); r.locator('.strip [data-a=role][data-v=gest]').click()
        if r.locator('.menub').is_visible(): r.locator('.menub').click(); r.wait_for_timeout(250)
        r.locator('.nav [data-v=dash]').click(); r.locator('#dc-esg-ghg [data-a=dlm]').click(); r.locator('[data-a=dlx][data-v=csv]').first.click(); r.wait_for_timeout(500)
        tt=r.locator('#toast').inner_text(); info[tag+'_declined']=(tt,re_)
        if tt.strip() or re_: issues.append(f'{tag} declined surfaced {tt} {re_}')
        b.close()
run(390,844,'m'); run(1280,800,'d')
print('INFO',info); print('ERRORS',errs); print('ISSUES',issues)
