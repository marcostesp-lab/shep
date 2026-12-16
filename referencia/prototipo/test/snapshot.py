"""Red de seguridad: vuelca el texto visible (innerText normalizado) de todas las pantallas,
paneles y dialogos principales de los tres roles en ES y EN.
Uso: python3 snapshot.py salida.json   (por defecto out/snap.json)"""
import sys,json,re,os
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__))
URL='file://'+os.path.dirname(HERE)+'/prototipo/index.html?debug=1'
XL='/tmp/claude-0/s/660445350046/scratchpad/npmx/node_modules/xlsx/dist/xlsx.full.min.js'
STUB="window.__saves=[];window.claude={use:async n=>n==='downloads'?{save:async r=>(window.__saves.push(r),{status:'saved'})}:null};"
OUT=sys.argv[1] if len(sys.argv)>1 else HERE+'/out/snap.json'
snap={};errs=[]
def norm(s):
    s=re.sub(r'\s+',' ',s).strip()
    s=re.sub(r'\b\d{1,2}:\d{2}(:\d{2})?\b','HH:MM',s)   # horas de reloj: no deterministas
    return s
def grab(p,key):
    p.wait_for_timeout(120)
    snap[key]=norm(p.evaluate('document.body.innerText'))
def click(p,sel): p.locator(sel).first.click()
def role(p,r): click(p,f'.strip [data-a=role][data-v="{r}"]')
def nav(p,v): click(p,f'.nav [data-v="{v}"]')
def step(p,key,fn):
    try: fn(); grab(p,key)
    except Exception as e:
        snap[key]='ERROR '+type(e).__name__; errs.append((key,str(e)[:120]))
def close_any(p):
    for sel in ['.ph [data-a=pclose]','.dlg [data-a=closem]','.pop .pft [data-a=dbclose]']:
        try:
            l=p.locator(sel)
            if l.count() and l.first.is_visible(): l.first.click(); p.wait_for_timeout(80)
        except Exception: pass
def run_lang(b,lang):
    ctx=b.new_context(viewport={'width':1440,'height':900});p=ctx.new_page()
    p.on('pageerror',lambda e:errs.append((lang,'pageerror '+str(e)[:120])))
    def route(r):
        u=r.request.url
        if 'xlsx' in u: r.fulfill(path=XL,content_type='application/javascript')
        elif u.startswith('file:'): r.continue_()
        else: r.abort()
    p.route('**/*',route); p.add_init_script(STUB)
    p.goto(URL); p.wait_for_timeout(500)
    if lang=='en': click(p,'.top [data-a=lang][data-v=en]')
    K=lambda s:f'{lang}/{s}'
    # ---- participada
    role(p,'part')
    step(p,K('part/home'),lambda:nav(p,'home'))
    step(p,K('part/list'),lambda:nav(p,'list'))
    def q(): click(p,'[data-a=openq][data-v=A26]')
    step(p,K('part/q1'),q)
    for i in (2,3):
        step(p,K(f'part/q{i}'),lambda:click(p,'[data-a=qnext]'))
    step(p,K('part/hist'),lambda:nav(p,'hist'))
    nav(p,'dash')
    for tb in ['esg','env','soc','gov']:
        step(p,K('part/dash-'+tb),lambda tb=tb:click(p,f'[data-a=dbtab][data-v={tb}]'))
    step(p,K('part/plan'),lambda:nav(p,'plan'))
    # ---- gestora
    role(p,'gest')
    for v in ['home','port','camp','data','dash','plans','exp']:
        step(p,K('gest/'+v),lambda v=v:nav(p,v))
    nav(p,'dash')
    for tb in ['esg','env','soc','gov']:
        step(p,K('gest/dash-'+tb),lambda tb=tb:click(p,f'[data-a=dbtab][data-v={tb}]'))
    nav(p,'camp'); step(p,K('gest/camp-detail'),lambda:click(p,'button[data-a=opencamp][data-v=A26]'))
    nav(p,'plans'); step(p,K('gest/plan-c1'),lambda:click(p,'button[data-a=openplan][data-c=c1]'))
    step(p,K('gest/ini-panel'),lambda:click(p,'tr[data-a=inip]')); close_any(p)
    nav(p,'data'); step(p,K('gest/cell-panel'),lambda:click(p,'.dg [data-a=cell][data-c=c2][data-v=env-ghg-scope1]')); close_any(p)
    # ---- sfira
    role(p,'sfira')
    for v in ['home','queue','plans','cat','log']:
        step(p,K('sfira/'+v),lambda v=v:nav(p,v))
    nav(p,'queue'); step(p,K('sfira/review-c2'),lambda:click(p,'button[data-a=opensub][data-c=c2]'))
    step(p,K('sfira/review-detail'),lambda:click(p,'[data-a=rexp][data-c=env-ghg-scope1]'))
    nav(p,'cat'); step(p,K('sfira/cat-panel'),lambda:click(p,'tr[data-a=catp][data-c=env-ghg-total]')); close_any(p)
    nav(p,'plans'); step(p,K('sfira/ini-panel'),lambda:click(p,'tr[data-a=inip]')); close_any(p)
    nav(p,'log')
    # filas del registro desplegables, si las hay
    step(p,K('sfira/log-expanded'),lambda:[e.click() for e in p.locator('[data-a=logx],[data-a=lgx],tr.click').all()[:0]])
    # ---- dialogos
    step(p,K('dlg/tour'),lambda:click(p,'[data-a=tour]')); close_any(p)
    step(p,K('dlg/scope'),lambda:click(p,'[data-a=scope]')); close_any(p)
    # menu de descarga de un grafico
    role(p,'gest'); nav(p,'dash')
    step(p,K('gest/dl-menu'),lambda:click(p,'.dcard [data-a=dlmenu],.dcard [data-a=dlm],.dcard .dlc button'))
    ctx.close()
with sync_playwright() as pw:
    b=pw.chromium.launch()
    for lang in ('es','en'): run_lang(b,lang)
    b.close()
json.dump(snap,open(OUT,'w'),ensure_ascii=False,indent=1,sort_keys=True)
print(len(snap),'pantallas;',sum(1 for v in snap.values() if v.startswith('ERROR')),'con ERROR;',sum(len(v) for v in snap.values()),'caracteres')
for e in errs: print('  ',e)
