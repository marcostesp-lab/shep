import base64,io,sys,json,os
from playwright.sync_api import sync_playwright
U='file:///tmp/claude-0/s/660445350046/scratchpad/alt/prototipo/index.html'
NM='/tmp/claude-0/s/660445350046/scratchpad/npmx/node_modules/'
STUB="window.__saves=[];window.claude={use:async n=>n==='downloads'?{save:async r=>(window.__saves.push(r),{status:'saved'})}:null};"
O='/tmp/claude-0/s/660445350046/scratchpad/alt/test/out/ppt/';os.makedirs(O,exist_ok=True)
GET='''async()=>{const r=__saves[__saves.length-1];const d=r.data;const b=new Uint8Array(d instanceof Blob?await d.arrayBuffer():d);let s='';for(let i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);return {fn:r.filename,bytes:btoa(s)}}'''
errs=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    p=b.new_page(viewport={'width':1280,'height':800});p.on('pageerror',lambda e:errs.append(str(e)))
    p.route('https://cdnjs.cloudflare.com/ajax/libs/xlsx/**',lambda r:r.fulfill(path=NM+'xlsx/dist/xlsx.full.min.js',content_type='application/javascript'))
    p.route('https://cdn.jsdelivr.net/npm/pptxgenjs@**',lambda r:r.fulfill(path=NM+'pptxgenjs/dist/pptxgen.bundle.js',content_type='application/javascript'))
    p.add_init_script(STUB);p.goto(U);p.wait_for_timeout(500)
    p.click('.strip [data-v=gest]');p.click('.nav [data-v=dash]')
    def save(sel_open,sel_item):
        n0=p.evaluate('__saves.length')
        if sel_open:p.locator(sel_open).click();p.wait_for_timeout(300)
        p.locator(sel_item).first.click()
        for i in range(100):
            if p.evaluate('__saves.length')>n0:break
            p.wait_for_timeout(100)
        r=p.evaluate(GET);open(O+r['fn'],'wb').write(base64.b64decode(r['bytes']));return r['fn']
    out={}
    for card,tab in [('esg-ghg','esg'),('esg-int','esg'),('env-ghgsc','env'),('soc-gap','soc'),('gov-decarb','gov')]:
        p.click(f'[data-a=dbtab][data-v={tab}]')
        p.locator(f'#dc-{card} [data-a=dbdata]').click()
        rows=p.evaluate(f"""()=>[...document.querySelectorAll('#dc-{card} .dtbl thead th')].map(x=>x.innerText.trim())""")
        body=p.evaluate(f"""()=>[...document.querySelectorAll('#dc-{card} .dtbl tbody tr')].map(r=>[...r.cells].map(c=>c.innerText.trim()))""")
        p.locator(f'#dc-{card} [data-a=dbdata]').click()
        fn=save(f'#dc-{card} [data-a=dlm]',f'[data-a=dlx][data-c={card}][data-v=pptx]')
        out[card]=dict(fn=fn,head=rows,body=body)
    p.click('[data-a=dbtab][data-v=esg]')
    out['tab']=save(None,'[data-a=dltabppt]')
    json.dump(out,open(O+'screen.json','w'),ensure_ascii=False)
    print('errs',errs);b.close()
