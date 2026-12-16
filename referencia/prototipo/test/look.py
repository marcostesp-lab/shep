import sys
from playwright.sync_api import sync_playwright
U='file:///tmp/claude-0/s/660445350046/scratchpad/alt/prototipo/index.html?debug=1'
SH='/tmp/claude-0/s/660445350046/scratchpad/alt/prototipo/shots/'
size=sys.argv[1]; cs=sys.argv[2] if len(sys.argv)>2 else 'light'
W={'m':(390,844),'t':(1024,768),'d':(1280,800),'w':(1440,900)}[size]
steps=sys.argv[3].split(';') if len(sys.argv)>3 else []
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    p=b.new_page(viewport={'width':W[0],'height':W[1]},color_scheme=cs)
    errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    p.route('**/fonts.googleapis.com/**',lambda r:r.abort());p.route('**/fonts.gstatic.com/**',lambda r:r.abort())
    p.goto(U);p.wait_for_timeout(400)
    n=0
    for s in steps:
        if s.startswith('shot:'):
            name=s[5:];full=name.endswith('!');name=name.rstrip('!')
            p.wait_for_timeout(200);p.screenshot(path=SH+'_'+name+'.png',full_page=full);continue
        if s.startswith('nav:'):
            if p.locator('.menub').is_visible(): p.locator('.menub').click();p.wait_for_timeout(200)
            p.locator(f'.nav [data-v="{s[4:]}"]').first.click();continue
        if s.startswith('role:'):
            p.locator(f'.strip [data-a=role][data-v="{s[5:]}"]').first.click();continue
        if s.startswith('js:'):
            p.evaluate(s[3:]);continue
        p.locator(s).first.click();p.wait_for_timeout(100)
    w=p.evaluate('[document.documentElement.scrollWidth,innerWidth]')
    print('errs',errs,'w',w)
    b.close()
