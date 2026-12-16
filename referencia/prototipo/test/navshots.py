from playwright.sync_api import sync_playwright
from PIL import Image
U='file:///tmp/claude-0/s/660445350046/scratchpad/alt/prototipo/index.html'
SH='/tmp/claude-0/s/660445350046/scratchpad/alt/prototipo/shots/'
crops=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for lang in ['es','en']:
      for w in [768,900,1024,1100,1280,1440,1600]:
        p=b.new_page(viewport={'width':w,'height':400});p.route('**/fonts.g*/**',lambda r:r.abort());p.goto(U);p.wait_for_timeout(250)
        p.click('.strip [data-v=gest]')
        if lang=='en':p.click('.top [data-a=lang][data-v=en]')
        f=SH+f'nav-{lang}-{w}.png';p.screenshot(path=f,clip={'x':0,'y':0,'width':w,'height':100});crops.append(f);p.close()
    b.close()
ims=[Image.open(f) for f in crops];W=max(i.width for i in ims)
o=Image.new('RGB',(W,sum(i.height+6 for i in ims)),'white');y=0
for i in ims:o.paste(i,(0,y));y+=i.height+6
o.save(SH+'d-90-nav-widths-es-en.png')
import os
for f in crops:os.remove(f)
