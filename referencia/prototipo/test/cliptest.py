import base64,json,os
from playwright.sync_api import sync_playwright
import subprocess,time
SRV=subprocess.Popen(['python3','-m','http.server','8765','--bind','127.0.0.1','-d','/tmp/claude-0/s/660445350046/scratchpad/alt/prototipo'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
U='http://127.0.0.1:8765/index.html'
NM='/tmp/claude-0/s/660445350046/scratchpad/npmx/node_modules/'
STUB="window.__saves=[];window.claude={use:async n=>n==='downloads'?{save:async r=>(window.__saves.push(r),{status:'saved'})}:null};"
DENY="navigator.clipboard.write=()=>Promise.reject(new DOMException('denied','NotAllowedError'));navigator.clipboard.writeText=()=>Promise.reject(new DOMException('denied','NotAllowedError'));"
NOCB="Object.defineProperty(navigator,'clipboard',{value:undefined});"
GET='''async()=>{const r=__saves[__saves.length-1];const d=r.data;const b=new Uint8Array(d instanceof Blob?await d.arrayBuffer():d);let s='';for(let i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);return {fn:r.filename,bytes:btoa(s)}}'''
O='/tmp/claude-0/s/660445350046/scratchpad/alt/test/out/ppt/';import os;os.makedirs(O,exist_ok=True)
res={};errs=[]
def page(b,extra='',perm=True,stub=True):
    ctx=b.new_context(viewport={'width':1280,'height':800})
    if perm: ctx.grant_permissions(['clipboard-read','clipboard-write'],origin='http://127.0.0.1:8765')
    p=ctx.new_page();p.on('pageerror',lambda e:errs.append(str(e)))
    p.route('https://cdnjs.cloudflare.com/ajax/libs/xlsx/**',lambda r:r.fulfill(path=NM+'xlsx/dist/xlsx.full.min.js',content_type='application/javascript'))
    p.route('https://cdn.jsdelivr.net/npm/pptxgenjs@**',lambda r:r.fulfill(path=NM+'pptxgenjs/dist/pptxgen.bundle.js',content_type='application/javascript'))
    p.add_init_script((STUB if stub else '')+extra);p.goto(U);p.wait_for_timeout(500);p.click('.strip [data-v=gest]');p.click('.nav [data-v=dash]');return p
def toast(p):
    for _ in range(40):
        t=p.locator('#toast').inner_text()
        if t.strip():return t
        p.wait_for_timeout(100)
    return ''
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    p=page(b)
    p.locator('#dc-esg-ghg [data-a=dlm]').click();p.wait_for_timeout(200)
    res['menu']=p.locator('.dlmenu .mi').all_inner_texts()
    p.screenshot(path='/tmp/claude-0/s/660445350046/scratchpad/alt/prototipo/shots/d-80-dl-menu-pptx-copy.png')
    p.locator('[data-a=cpimg][data-c=esg-ghg]').click();t1=toast(p);p.wait_for_timeout(300)
    img=p.evaluate("""async()=>{const it=await navigator.clipboard.read();const ty=it.map(x=>x.types);if(!it[0].types.includes("image/png"))return {types:ty,size:0,sig:[]};const bl=await it[0].getType('image/png');const a=new Uint8Array(await bl.arrayBuffer());return {types:ty,size:bl.size,sig:Array.from(a.slice(0,8))}}""")
    print('T1',t1,img['types']);res['copy_image']=dict(toast=t1,types=img['types'],size=img['size'],png_sig=img['sig'][:4]==[137,80,78,71])
    p.locator('#dc-esg-ghg [data-a=dlm]').click();p.locator('[data-a=cptab][data-c=esg-ghg]').click();t2=toast(p)
    txt=p.evaluate("navigator.clipboard.readText()")
    p.locator('#dc-esg-ghg [data-a=dbdata]').click()
    body=p.evaluate("""()=>[...document.querySelectorAll('#dc-esg-ghg .dtbl tbody tr')].map(r=>[...r.cells].map(c=>c.innerText.trim()))""")
    lines=[l.split('\t') for l in txt.split('\r\n')]
    def esn(x):
        x=x.replace(' ','').replace(' ','').replace(' ','').replace('%','').strip();return None if x in('—','') else float(x.replace('.','').replace(',','.'))
    eq=all(abs(float(lines[i+1][1].replace(',','.'))-esn(r[1]))<0.6 for i,r in enumerate(body))
    res['copy_table']=dict(toast=t2,rows=len(lines),cols=len(lines[0]),header=lines[0][:3],tab_separated=len(lines[0])>5,total_equals_screen=eq,y2026=lines[-1][:2]+lines[-1][-5:])
    # participada: pptx with native table slide
    p.click('.strip [data-v=part]');p.click('.nav [data-v=dash]') if p.locator('.nav [data-v=dash]').is_visible() else None
    n0=p.evaluate('__saves.length');p.locator('[data-a=dltabppt]').click()
    for i in range(100):
        if p.evaluate('__saves.length')>n0:break
        p.wait_for_timeout(100)
    r=p.evaluate(GET);open(O+'part_'+r['fn'],'wb').write(base64.b64decode(r['bytes']));res['part_tab_pptx']=r['fn']
    p.context.close()
    # rejection branch
    p=page(b,DENY);p.locator('#dc-esg-ghg [data-a=dlm]').click();p.locator('[data-a=cpimg][data-c=esg-ghg]').click();r1=toast(p)
    p.locator('#dc-esg-ghg [data-a=dlm]').click();p.locator('[data-a=cptab][data-c=esg-ghg]').click();r2=toast(p)
    p.screenshot(path='/tmp/claude-0/s/660445350046/scratchpad/alt/prototipo/shots/d-81-copy-rejected-toast.png')
    res['rejected']=dict(image_toast=r1,table_toast=r2);p.context.close()
    # B6: no downloads capability, clipboard available: the menu stays, with copy options only
    p=page(b,'',True,False);vis=p.locator('#dc-esg-ghg [data-a=dlm]').is_visible()
    if vis:p.locator('#dc-esg-ghg [data-a=dlm]').click();p.wait_for_timeout(150)
    res['no_downloads_menu']=(vis,[x for x in p.locator('.dlmenu .mi').all_inner_texts() if x] if vis else [],[e.is_visible() for e in p.locator('.dlmenu .mi').all()] if vis else [])
    p.locator('[data-a=cptab][data-c=esg-ghg]').click();res['no_downloads_copy']=toast(p);p.context.close()
    # no clipboard API: options hidden
    p=page(b,NOCB,False);p.locator('#dc-esg-ghg [data-a=dlm]').click();res['no_api_menu']=p.locator('.dlmenu .mi').all_inner_texts();p.context.close()
    # PptxGenJS fails to load: option hidden after failure, nothing breaks
    ctx=b.new_context(viewport={'width':1280,'height':800});q=ctx.new_page();q.on('pageerror',lambda e:errs.append('nolib '+str(e)))
    q.route('https://cdn.jsdelivr.net/npm/pptxgenjs@**',lambda r:r.abort());q.add_init_script(STUB);q.goto(U);q.wait_for_timeout(500);q.click('.strip [data-v=gest]');q.click('.nav [data-v=dash]')
    q.locator('#dc-esg-ghg [data-a=dlm]').click();q.wait_for_timeout(800);res['nolib_menu']=q.locator('.dlmenu .mi').all_inner_texts();res['nolib_tabbtn']=q.locator('[data-a=dltabppt]').count();ctx.close()
    b.close()
for k,v in res.items():print(k,v)
print('errs',errs);SRV.terminate()
