"""Unit tests of the annual-from-quarters rules (pure functions), plus where they show on screen.
Fase 7: no debug hooks. The pure functions (NAT_RULE, deriveAnnual, resolveRule) are cut out of the page source and evaluated on their own;
what they produce on screen is read from the DOM. Expectations are written by hand."""
import sys, re
from playwright.sync_api import sync_playwright
PAGE='/tmp/claude-0/s/660445350046/scratchpad/alt/prototipo/index.html'
U='file://'+PAGE
SH='/tmp/claude-0/s/660445350046/scratchpad/alt/prototipo/shots/'
src=open(PAGE,encoding='utf-8').read()
def cut(start, end_pat):
    i=src.index(start); j=src.index(end_pat,i)+len(end_pat); return src[i:j]
PURE=cut('const NAT_RULE=', '};')+'\n'+cut('function deriveAnnual(', "return null}")+'\n'+cut('function resolveRule(', "src:'cat'}}")
CASES=[('flujo',[1,2,3,4],10),('saldo',[100,110,120,130],130),('media',[10,20,30,40],25),('flujo',[1,2,3,None],None),('saldo',[1,2,3],None),
       ('media',[1,2,'NaN',4],None),('otro',[1,2,3,4],None),('flujo',[0,0,0,0],0),('flujo',[-1,2,3,4],8),
       ('sum',[1,2,3,4],10),('last',[None,None,None,7],7),('last',[1,2,3,None],None),('avg',[2,4,6,8],5),('report',[1,2,3,4],None),('sum',[1,None,3,4],None),
       ('any',[False,False,True,False],True),('any',[False]*4,False),('any',[False,None,False,False],None),('any',[True,None,None,None],True)]
RES=[(('sum',None,None,True),('sum','cat')),(('sum','avg',None,True),('avg','inst')),(('sum','avg','report',True),('report','exc')),(('last','avg','sum',False),('report','noq4'))]
fails=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    p=b.new_page(); p.goto('about:blank')
    for rule,qs,want in CASES:
        got=p.evaluate("([s,r,q])=>{const f=new Function(s+';return {deriveAnnual};')();return f.deriveAnnual(r,q.map(x=>x==='NaN'?NaN:x))}",[PURE,rule,qs])
        ok=(got is None and want is None) or (got is not None and want is not None and got==want if isinstance(want,bool) else got is not None and want is not None and abs(got-want)<1e-12)
        print(('  ' if ok else '✗ ')+f'deriveAnnual {rule} {qs} -> {got} (want {want})')
        if not ok: fails.append((rule,qs,got))
    for args,want in RES:
        got=p.evaluate("([s,a])=>{const f=new Function(s+';return {resolveRule};')();const r=f.resolveRule(...a);return [r.rule,r.src]}",[PURE,list(args)])
        ok=tuple(got)==want; print(('  ' if ok else '✗ ')+f'resolveRule {args} -> {got} (want {want})')
        if not ok: fails.append(('resolve',args,got))
    # on screen (no hooks): c3 has four validated quarters; c2 has no validated T4
    p=b.new_page(viewport={'width':1280,'height':900});p.route('**/fonts.g*/**',lambda r:r.abort());p.goto(U);p.wait_for_timeout(400)
    p.select_option('#pcSel','c3');p.locator('.nav [data-v=list]').click();p.locator('[data-a=openq][data-v=A26]').first.click()
    p.locator('.secs [data-a=sec][data-v=env]').click();p.locator('.sqi[data-c="env-energy-consumption-renewable"]').click();p.wait_for_timeout(200)
    t=p.locator('.qcard').inner_text()
    if 'Calculado desde trimestres' not in t or 'Diferencia con el calculado' not in t: fails.append(('ref not shown',t[:200]))
    p.screenshot(path=SH+'d-99-quarterly-reference.png')
    p.locator('.secs [data-a=sec][data-v=gen]').click();p.locator('.sqi[data-c="fin-revenue"]').click();p.wait_for_timeout(150)
    t2=p.locator('.qcard').inner_text()
    if 'Calculado desde trimestres y confirmado' not in t2 or 'difiere' in t2: fails.append(('revenue coherent ref',t2[:300]))
    p.locator('.strip [data-a=role][data-v=sfira]').click();p.locator('button[data-a=opensub][data-c=c2]').first.click();p.locator('[data-a=rexp][data-c=fin-revenue]').first.click();p.wait_for_timeout(150)
    t3=p.locator('[data-rrow="fin-revenue"] + .qdet').inner_text()
    print('c2 (no validated T4):',t3.split('\n')[1:3])
    if 'Falta T4 validado' not in t3: fails.append(('c2 should not derive',t3[:200]))
    b.close()
print('UNIT',len(fails),'failures',fails);sys.exit(1 if fails else 0)
