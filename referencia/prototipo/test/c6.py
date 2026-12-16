from playwright.sync_api import sync_playwright
U='file:///tmp/claude-0/s/660445350046/scratchpad/alt/prototipo/index.html'
JS="""()=>{function rgb(s){const m=s.match(/[\\d.]+/g).map(Number);return m}
function lum(c){const a=c.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]}
function bg(e){while(e){const c=getComputedStyle(e).backgroundColor;const m=rgb(c);if(m.length<4||m[3]>0.9)if(!(m.length==4&&m[3]==0))return m;e=e.parentElement}return [255,255,255]}
const out=[];['.pf-tag','.q-tag','.dir-tag','.dli .dn','.dli .dval','.dli .dmiss','.dli .df','.dli .dcm','.dbh','.dlink','.m-coh','.qref.pf .qrt','.qref .qrt .mut','.chip.rx','.mtn','.chip.rc-part','.chip.rc-gest','.chip.rc-sfira','.ccnt','.bell .bdg','.sqi[aria-current=true] .sqn','.cov.part','.lfl','.cmh time','.ctab','.btn.pri','.btn.acc','.btn.q','.btn:not(.pri):not(.q):not(.acc)','.seg button[aria-pressed=true]','.seg button[aria-pressed=false]','.tab[aria-pressed=false]','.nav button','.bsub','.sfoot','.kpi .kl','.kpi .ks','.tbl th','.chip.tg','.lk','.crumb','.dfb b','.dvl','.dx','.qch .small','.st-Borrador','.st-Enviado','.st-Devuelto','.st-Validado','.prov-tag','.chip.th','.strip .lk','.strip .seg button[aria-pressed=true]','.strip .seg button[aria-pressed=false]','.strip b','.nav button[aria-current=true]','.nav button:not([aria-current=true])','.nav .cnt','.sfoot .lk','.sfoot .txt','.sfw','.bsub','.bname','.mark','.secs .lt.th-env','.secs .lt.th-soc','.secs .lt.th-gov','.crumb','.cd','.ghl .pend','.ghs','.dhead .km .cov','.dhead .ky','.st-Enviado','.lfl','.dgrid>.dcard h2'].forEach(s=>{const e=document.querySelector(s);if(!e)return out.push([s,'-']);const f=rgb(getComputedStyle(e).color),b=bg(e);const L1=lum(f),L2=lum(b);out.push([s,((Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05)).toFixed(2)])});return out}"""
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for cs in ['light','dark']:
        p=b.new_page(viewport={'width':1280,'height':800},color_scheme=cs);p.goto(U);p.wait_for_timeout(300)
        p.click('.nav [data-v=list]');p.locator('[data-a=openq][data-v=A26]').first.click();p.click('[data-a=sec][data-v=env]');p.click('.sqi[data-c="env-ghg-scope3"]')
        r=p.evaluate(JS)
        p.click('[data-a=sec][data-v=gen]');p.click('.sqi[data-c="org-employees-fte"]');r+=p.evaluate(JS)
        p.click('[data-a=sec][data-v=soc]');p.click('.sqi[data-c="soc-injuries"]');p.fill('#in-soc-injuries','5');p.dispatch_event('#in-soc-injuries','change');r+=p.evaluate(JS)
        p.click('.strip [data-v=gest]');p.click('.nav [data-v=dash]');r+=p.evaluate(JS);p.click('.nav [data-v=data]');r+=p.evaluate(JS);p.click('.strip [data-v=sfira]');p.click('.nav [data-v=queue]');p.locator('button[data-a=opensub][data-c=c2]').first.click();r+=p.evaluate(JS)
        p.click('.strip [data-v=part]');p.click('[data-a=cpclose]') if p.locator('[data-a=cpclose]').count() else None
        v=[x for x in r if x[1]!='-'];print(cs,'min',min(float(x[1]) for x in v),'below4.5',[x for x in v if float(x[1])<4.5])
    b.close()
