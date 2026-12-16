import sys,glob,os,json,base64,io,re
from playwright.sync_api import sync_playwright
from common import *   # comun: URL, XL, STUB, SH, errs, issues, info, PRE y los recorridos compartidos
import sys as _s
if len(_s.argv)<3:
    pass  # N5: captures are overwritten by name; nothing created by other runs is deleted
def q_tests(p,tag):
    role(p,'part'); nav(p,'list'); click(p,'[data-a=openq][data-v=A26]')
    r={}
    r['default_view']=S_(p,'S.qv'); r['cards']=p.locator('.qcard').count(); r['pos']=txt(p,'.qcard .qch .small')
    if r['default_view']!='one' or r['cards']!=1 or not r['pos'].lower().startswith('pregunta 1 de 4'): issues.append(f'{tag} default question view {r}')
    p.locator('[data-a=qnext]').scroll_into_view_if_needed()
    cov=p.evaluate("()=>{const b=document.querySelector('[data-a=qnext]'),r=b.getBoundingClientRect();const pts=[[r.left+4,r.top+4],[r.right-4,r.bottom-4],[(r.left+r.right)/2,(r.top+r.bottom)/2]];return pts.every(([x,y])=>{const e=document.elementFromPoint(x,y);return e&&b.contains(e)})}")
    r['continue_visible']=cov
    if not cov: issues.append(f'{tag} continue button covered')
    seq=[]
    for i in range(6): seq.append(S_(p,'S.qcur')); click(p,'[data-a=qnext]')
    r['walk']=seq; r['after6']=S_(p,'S.qcur')
    if [TH(c) for c in seq[:4]]!=['gen']*4 or TH(seq[4])!='env': issues.append(f'{tag} continue does not cross sections {seq}')
    click(p,'[data-a=qprev]'); r['prev']=S_(p,'S.qcur')
    if r['prev']!=seq[5]: issues.append(f'{tag} prev {r["prev"]}!={seq[5]}')
    # Enter = Continuar, saves draft
    goq(p,'org-employees-fte-average'); p.fill('#in-org-employees-fte-average','395'); p.press('#in-org-employees-fte-average','Enter'); p.wait_for_timeout(80)
    r['enter']=(S_(p,'S.qcur'),S_(p,"sub('c1','A26').vals['org-employees-fte-average'].v"),S_(p,"!!sub('c1','A26').savedAt"),S_(p,'S.dirty'))
    if r['enter'][0]=='org-employees-fte-average' or r['enter'][1]!=395 or not r['enter'][2]: issues.append(f'{tag} enter/continue {r["enter"]}')
    shot(p,f'{tag}-03c-q-after-enter')
    # list view: only current section
    goq(p,'env-ghg-scope1'); click(p,'[data-a=qview][data-v=list]')
    n=p.locator('.qrow').count(); exp=S_(p,"CAMPS.A26.pts.filter(x=>THEME(x)===S.sec).length"); ids=p.evaluate("[...document.querySelectorAll('.qrow')].map(e=>e.id.slice(4))")
    r['list']=(n,exp,S_(p,'S.sec'))
    if n!=exp or any(TH(i)!='env' for i in ids): issues.append(f'{tag} list view not limited to section {r["list"]}')
    shot(p,f'{tag}-04-part-q-list',True)
    click(p,'[data-a=qexp][data-c=env-energy-consumption-nonrenewable]'); p.evaluate("document.querySelector('#row-env-energy-consumption-nonrenewable').scrollIntoView({block:'start'});window.scrollBy(0,-140)"); shot(p,f'{tag}-04b-part-q-list-detail')
    click(p,'[data-a=qexp][data-c=env-energy-consumption-nonrenewable]')
    # persistence
    nav(p,'home'); nav(p,'list'); click(p,'[data-a=openq][data-v=A26]'); r['persist']=(S_(p,'S.qv'),p.locator('.qrow').count()>0)
    if r['persist']!=('list',True): issues.append(f'{tag} view choice not kept {r["persist"]}')
    # filters in both views
    click(p,'[data-a=qf][data-v=pend]'); nl=p.locator('.qrow').count()
    click(p,'[data-a=qview][data-v=one]'); jo=p.locator('.qmnav [data-f=qjump] option').count(); lo=p.locator('.sqi').count()
    expn=S_(p,"qSeq(sub('c1','A26')).filter(x=>THEME(x)===S.sec).length"); cur=S_(p,'S.qcur'); st=S_(p,"rowState(sub('c1','A26'),S.qcur)")
    r['filter_pend']=(nl,jo,lo,expn,cur,st)
    if not (nl==jo==lo==expn) or st not in ('empty','err','ret'): issues.append(f'{tag} pending filter {r["filter_pend"]}')
    shot(p,f'{tag}-03d-q-filter-pend')
    click(p,'[data-a=qf][data-v=all]')
    # multi-select cyber testing
    goq(p,'gov-cyber-testing'); n=p.locator('.qcard input[data-f=multi]').count()
    def setchk(v,on):
        el=p.locator(f'.qcard input[data-f=multi][value={v}]')
        (el.check if on else el.uncheck)(); p.wait_for_timeout(60)
    for v in ['analisis','intrusion','ninguna']: setchk(v,False) if p.locator(f'.qcard input[data-f=multi][value={v}]').is_checked() else None
    setchk('analisis',True); setchk('intrusion',True); a1=S_(p,"sub('c1','A26').vals['gov-cyber-testing'].v")
    setchk('ninguna',True); a2=S_(p,"sub('c1','A26').vals['gov-cyber-testing'].v")
    setchk('ninguna',False); setchk('sdlc',True); a3=S_(p,"sub('c1','A26').vals['gov-cyber-testing'].v")
    shot(p,f'{tag}-03e-q-multiselect')
    r['multi']=(n,a1,a2,a3)
    if n!=4 or a1!=['analisis','intrusion'] or a2!=['ninguna'] or a3!=['sdlc']: issues.append(f'{tag} multi-select {r["multi"]}')
    # thresholds: +25 % needs a comment, x150 is a unit warning
    goq(p,'env-ghg-scope2-market'); prev=S_(p,"prevVal('c1','A26','env-ghg-scope2-market')")
    old=p.locator('#in-env-ghg-scope2-market').input_value()
    p.fill('#in-env-ghg-scope2-market',str(round(prev*1.25))); w25=S_(p,"check('c1','A26','env-ghg-scope2-market',sub('c1','A26').vals['env-ghg-scope2-market']).warn")
    p.fill('#in-env-ghg-scope2-market',str(round(prev*1.15))); w15=S_(p,"check('c1','A26','env-ghg-scope2-market',sub('c1','A26').vals['env-ghg-scope2-market']).warn")
    p.fill('#in-env-ghg-scope2-market',str(round(prev*150))); w150=S_(p,"check('c1','A26','env-ghg-scope2-market',sub('c1','A26').vals['env-ghg-scope2-market']).warn")
    p.fill('#in-env-ghg-scope2-market',str(round(prev*90))); w90=S_(p,"check('c1','A26','env-ghg-scope2-market',sub('c1','A26').vals['env-ghg-scope2-market']).warn")
    p.fill('#in-env-ghg-scope2-market',old)
    r['thresholds']=(prev,w15,w25,w90,w150)
    if (w15,w25,w90,w150)!=(None,'var','var','unit'): issues.append(f'{tag} thresholds {r["thresholds"]}')
    info[tag+'_qview']=r
def part_tests(p,tag):
    r={}
    role(p,'gest'); nav(p,'dash'); click(p,'[data-a=dbtab][data-v=esg]')
    el=p.locator('#dc-esg-ghg [data-a=dbsel][data-v="2026"]').first
    card=txt(p,'#dc-esg-ghg'); lfl=p.locator('#dc-esg-ghg .lfl').first
    cov=p.evaluate("['c1','c2','c3','c4','c5','c6'].filter(c=>{const x=window.__dash.rec(c,'2026','env-ghg-total');return x&&x.v!=null})")
    hand=p.evaluate("['c3','c4'].map(c=>window.__dash.rec(c,'2025','env-ghg-total').v)")
    r['ghg2026']=dict(partial=el.get_attribute('data-partial'),label='Parcial: 2 de 6' in card,lfl=lfl.get_attribute('data-lfl'),lfltxt=lfl.inner_text(),covered=cov,hand_2025=hand,hand_sum=sum(hand))
    if el.get_attribute('data-partial')!='true' or 'Parcial: 2 de 6' not in card or cov!=['c3','c4'] or abs(float(lfl.get_attribute('data-lfl'))-8645)>0.5 or sum(hand)!=8645 or '8.645' not in lfl.inner_text():
        issues.append(f'{tag} partial GHG {r["ghg2026"]}')
    k=txt(p,'.kpi'); r['headline']=k.replace('\n',' ')
    lay=p.evaluate("""()=>[...document.querySelectorAll('.dhead .kpi')].map(k=>{const lh=x=>parseFloat(getComputedStyle(x).lineHeight)||x.getBoundingClientRect().height;const kv=k.querySelector('.kv'),km=k.querySelector('.km');
      const kmKids=[...km.children].map(c=>{const b=c.getBoundingClientRect();return (b.top+b.bottom)/2});return [kv.getBoundingClientRect().height<=lh(kv)*1.3, kmKids.every(y=>Math.abs(y-kmKids[0])<=3), km.scrollWidth<=km.clientWidth+1]})""")
    r['kpi_layout']=lay
    if not all(all(x) for x in lay): issues.append(f'{tag} kpi strip layout {lay}')
    if 'vs mismas 2 en 2025' not in k: issues.append(f'{tag} headline lfl {k}')
    # line chart: partial point not joined by the solid line
    lc=p.evaluate("""()=>{const c=[...document.querySelectorAll('.dcard')].find(x=>x.querySelector('.dlin')&&x.querySelector('.dpt.part'));if(!c)return null;
      const solid=[...c.querySelectorAll('.dlin svg polyline:not(.pconn)')].map(l=>l.getAttribute('points').trim().split(/\\s+/).length);return {id:c.id,solid,conn:c.querySelectorAll('polyline.pconn').length,pts:c.querySelectorAll('.dpt').length}}""")
    r['line']=lc
    if not lc or max(lc['solid'])!=3 or lc['conn']!=0: issues.append(f'{tag} line partial {lc}')
    shot(p,f'{tag}-50-dash-partial',True)
    p.locator('#dc-esg-ghg').scroll_into_view_if_needed(); shot(p,f'{tag}-50b-dash-partial-card')
    # CSV with partial + lfl
    n0=p.evaluate('__saves.length'); click(p,'#dc-esg-ghg [data-a=dlm]'); click(p,'[data-a=dlx][data-c=esg-ghg][data-v=csv]'); c1=waitsave(p,n0)['text']
    r['csv_on']=[l for l in c1.split('\r\n') if l.startswith('2026')]
    hdr=c1.lstrip('\ufeff').split('\r\n')[0].split(';'); row=r['csv_on'][0].split(';') if r['csv_on'] else []
    r['csv_cols']=dict(zip([x.strip('"') for x in hdr],row))
    if not row or r['csv_cols'].get('Parcial')!='Sí' or r['csv_cols'].get('Mismas participadas, año anterior')!='8645': issues.append(f'{tag} csv partial {r["csv_cols"]}')
    n0=p.evaluate('__saves.length'); click(p,'#dc-esg-ghg [data-a=dlm]'); click(p,'[data-a=dlx][data-c=esg-ghg][data-v=svg]'); sv=waitsave(p,n0)['text']
    r['svg_partial']=('Parcial: 2 de 6' in sv, '8.645' in sv)
    if r['svg_partial']!=(True,True): issues.append(f'{tag} svg partial {r["svg_partial"]}')
    # toggle off
    p.locator('[data-f=dbcur]').uncheck(); p.wait_for_timeout(80)
    r['off_chart']=p.locator('#dc-esg-ghg [data-v="2026"]').count()
    click(p,'#dc-esg-ghg [data-a=dbdata]'); r['off_table']=p.evaluate("[...document.querySelectorAll('#dc-esg-ghg .dtbl tbody tr')].map(r=>r.cells[0].innerText.trim())")
    n0=p.evaluate('__saves.length'); click(p,'#dc-esg-ghg [data-a=dlm]'); click(p,'[data-a=dlx][data-c=esg-ghg][data-v=csv]'); c2=waitsave(p,n0)['text']
    r['off_csv_has_2026']='2026' in c2.split('\r\n',1)[1]
    shot(p,f'{tag}-51-dash-current-year-off')
    if r['off_chart'] or '2026' in r['off_table'] or r['off_csv_has_2026']: issues.append(f'{tag} toggle off {r}')
    click(p,'#dc-esg-ghg [data-a=dbdata]'); p.locator('[data-f=dbcur]').check()
    info[tag+'_partial']=r
def sfira_rem_test(p,tag):
    role(p,'sfira'); nav(p,'queue'); click(p,'[data-a=opencamp]')
    n0=S_(p,"sub('c6','A26').rem.n"); btn=p.locator('[data-a=rem][data-c=c6]').count()
    click(p,'[data-a=rem][data-c=c6]'); shot(p,f'{tag}-45b-sfira-reminder-dlg'); click(p,'[data-a=dorem]')
    n1=S_(p,"sub('c6','A26').rem.n"); last=S_(p,"LOG.filter(e=>e.act==='aRem').slice(-1)[0].role")
    info[tag+'_sfira_rem']=(btn,n0,n1,last,p.locator('[data-a=remall]').count())
    if not btn or n1!=n0+1 or last!='sfira': issues.append(f'{tag} sfira reminder {info[tag+"_sfira_rem"]}')
def run(w,h,tag):
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        p=b.new_page(viewport={'width':w,'height':h},device_scale_factor=2 if w<500 else 1)
        p.on('console',lambda m: m.type=='error' and 'ERR_TUNNEL' not in m.text and errs.append(f'{tag} console: {m.text}'))
        p.on('pageerror',lambda e: errs.append(f'{tag} pageerror: {e}'))
        p.route('https://cdnjs.cloudflare.com/**',lambda r:r.fulfill(path=XL,content_type='application/javascript'))
        p.add_init_script(STUB)
        p.goto(URL); p.wait_for_timeout(500)
        screens(p,tag); part_tests(p,tag); q_tests(p,tag); c_tests(p,tag); dash_tests(p,tag); dl_tests(p,tag); part_dash_tests(p,tag); camp_tests(p,tag); plan_tests(p,tag); sfira_rem_test(p,tag); align(p,tag); e2e(p,tag)
        full_year_test(b,w,h,tag)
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
SIZES={'m':(390,844),'d':(1280,800),'t':(1024,768)}
for k in (sys.argv[1] if len(sys.argv)>1 else 'md'): run(*SIZES[k],k)
print('INFO',info); print('ERRORS',errs); print('ISSUES',issues)
