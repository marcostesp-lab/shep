"""Independent checks: expected values are computed here, in Python, from the sample data definition,
never by calling functions of the page. The page is only read through its DOM and its exported files.
Usage: python3 test/indep.py [path-to-index.html]   (default: alt/prototipo/index.html)
Data files go to alt/test/out/indep/; screenshots go to alt/prototipo/shots/ (overwritten by name; nothing else is deleted)."""
import sys, os, io, re, json, math, base64, zipfile, csv, glob
from playwright.sync_api import sync_playwright

ALT = '/tmp/claude-0/s/660445350046/scratchpad/alt/'
PAGE = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else ALT + 'prototipo/index.html'
URL = 'file://' + PAGE
OUT = ALT + 'test/out/indep/'; os.makedirs(OUT, exist_ok=True)
NM = '/tmp/claude-0/s/660445350046/scratchpad/npmx/node_modules/'   # read-only local copies of the CDN libraries
STUB = "window.__saves=[];window.claude={use:async n=>n==='downloads'?{save:async r=>(window.__saves.push(r),{status:'saved'})}:null};"
FAIL = []; INFO = {}
SENT2 = re.compile(r'654[.,\u202f\u00a0 ]?321')
def check(name, ok, detail=''):
    INFO[name] = ('OK' if ok else 'FAIL') + (f' · {detail}' if detail else '')
    if not ok: FAIL.append(f'{name}: {detail}')

# ---------- 1. sample data, ported to Python (JS semantics: 32-bit hash, Math.round half up) ----------
def jsround(x): return math.floor(x + 0.5)
def rnd(v, d):
    if d < 0: p = 10 ** -d; return jsround(v / p) * p
    p = 10 ** d; return jsround(v * p) / p
def noise(s):
    h = 7
    for ch in s:
        h = (h * 31 + ord(ch)) & 0xFFFFFFFF
        if h >= 2**31: h -= 2**32
    return ((h & 0xFFFFFFFF) % 1000) / 500 - 1
B = {
 'c1': dict(rev=81.2e6, s1=3760, s2=2540, s3=40100, nr=20300, r=6400, w=305, fte=412, pm=19.6, pf=17.3, bf=2, bm=5, inj=11, tr=.11, sv=0, up=1, gr=0),
 'c2': dict(rev=124e6, s1=18200, s2=880, s3=21700, nr=73500, r=3050, w=44, fte=948, pm=16.3, pf=15.0, bf=1, bm=6, inj=23, tr=.19, sv=2, up=0, gr=0),
 'c3': dict(rev=57.5e6, s1=205, s2=470, s3=5150, nr=2080, r=1870, w=12.2, fte=636, pm=18.8, pf=16.1, bf=3, bm=4, inj=4, tr=.14, sv=0, up=2, gr=1),
 'c4': dict(rev=36.4e6, s1=34, s2=118, s3=2870, nr=375, r=1240, w=.8, fte=287, pm=31.4, pf=27.6, bf=2, bm=5, inj=1, tr=.09, sv=0, up=0, gr=0),
 'c5': dict(rev=209e6, s1=9700, s2=5350, s3=95200, nr=47600, r=8900, w=138, fte=1142, pm=15.6, pf=14.1, bf=2, bm=7, inj=31, tr=.16, sv=9, up=2, gr=0),
 'c6': dict(rev=68.3e6, s1=6050, s2=3270, s3=37700, nr=32700, r=4150, w=218, fte=377, pm=18.0, pf=15.8, bf=1, bm=5, inj=9, tr=.12, sv=1, up=9, gr=2)}
K = {'fin-revenue': ('rev', 1.06, -3), 'env-ghg-scope1': ('s1', .965, 0), 'env-ghg-scope2-market': ('s2', .93, 0), 'env-ghg-scope3': ('s3', .985, 0),
     'env-energy-consumption-nonrenewable': ('nr', .97, 0), 'env-energy-consumption-renewable': ('r', 1.12, 0), 'env-waste-hazardous': ('w', .98, 1),
     'org-employees-fte': ('fte', 1.035, 0), 'soc-pay-hourly-male': ('pm', 1.03, 2), 'soc-pay-hourly-female': ('pf', 1.045, 2), 'soc-injuries': ('inj', 1, 0)}
FUNDS = {'c1': ['F1', 'F2'], 'c2': ['F1'], 'c3': ['F1'], 'c4': ['F2'], 'c5': ['F2'], 'c6': ['F1']}
DEC = {'c1': 'si', 'c2': 'si-c', 'c3': 'no', 'c4': 'si', 'c5': 'si', 'c6': 'no'}
def year(cid, i):
    b = B[cid]; o = {}
    for c, (k, g, d) in K.items():
        v = b[k] * g ** (i - 2) * (1 + .035 * noise(cid + c + str(i)))
        if c == 'soc-injuries': v = max(0, jsround(b['inj'] + 3 * noise(cid + c + str(i)) * (i - 2) / 2))
        o[c] = rnd(v, d)
    o['gov-board-female'] = b['bf'] - (1 if i == 0 and b['bf'] > 1 else 0); o['gov-board-male'] = b['bm'] + (1 if i == 0 else 0)
    fa = rnd(o['org-employees-fte'] * (.985 + .01 * noise(cid + 'fa' + str(i))), 0); o['org-employees-fte-average'] = fa
    o['soc-turnover-fte'] = jsround(fa * b['tr'] * (1 + .12 * noise(cid + 'tr' + str(i))))
    o['soc-survey-regular'] = i >= b['sv']
    o['env-decarb-strategy'] = 'no' if (i == 0 and DEC[cid] != 'no') else DEC[cid]
    o['gov-ungc-violations'] = (cid == 'c6' and i == 1)
    o['pay-gap'] = (o['soc-pay-hourly-male'] - o['soc-pay-hourly-female']) / o['soc-pay-hourly-male']
    o['ghg'] = o['env-ghg-scope1'] + o['env-ghg-scope2-market'] + o['env-ghg-scope3']
    return o
Y = {c: {str(2023 + i): year(c, i) for i in range(3)} for c in B}
for c in B: Y[c]['2026'] = year(c, 3)
# quarters T1–T3 2026 (history) and the validated T4 2026 of c3, as defined in the sample data
def quarters(cid):
    y = Y[cid]['2026']; q = {}
    for n in ['T1 2026', 'T2 2026', 'T3 2026']:
        o = {}
        for k in ['fin-revenue', 'env-energy-consumption-nonrenewable', 'env-energy-consumption-renewable']:
            o[k] = rnd(y[k] / 4 * (1 + .06 * noise(cid + k + n)), -3 if k == 'fin-revenue' else 0)
        o['org-employees-fte'] = rnd(y['org-employees-fte'] * (1 + .015 * noise(cid + n)), 0)
        o['org-employees-fte-average'] = rnd(y['org-employees-fte-average'] * (1 + .012 * noise(cid + 'fa' + n)), 0)
        q[n] = o
    h = lambda k: sum(q[n][k] for n in q)
    q['T4 2026'] = {'fin-revenue': rnd(y['fin-revenue'] - h('fin-revenue'), -3), 'org-employees-fte': y['org-employees-fte'],
                    'org-employees-fte-average': 4 * y['org-employees-fte-average'] - h('org-employees-fte-average'),
                    'env-energy-consumption-renewable': rnd(y['env-energy-consumption-renewable'] - h('env-energy-consumption-renewable') + y['env-energy-consumption-renewable'] * .06, 0)}
    return q
Q3 = quarters('c3'); QN = ['T1 2026', 'T2 2026', 'T3 2026', 'T4 2026']
QEXP = {'flujo fin-revenue': sum(Q3[n]['fin-revenue'] for n in QN), 'saldo org-employees-fte': Q3['T4 2026']['org-employees-fte'],
        'media org-employees-fte-average': sum(Q3[n]['org-employees-fte-average'] for n in QN) / 4,
        'flujo renewable': sum(Q3[n]['env-energy-consumption-renewable'] for n in QN)}
# who has a visible 2026 value for the manager (validated or partial close), per the sample data
C5SNAP = {'fin-revenue', 'org-nace-section', 'org-employees-fte', 'env-ghg-scope1', 'env-ghg-scope2-market', 'env-energy-consumption-nonrenewable', 'env-energy-consumption-renewable', 'env-waste-hazardous', 'env-fossil-active', 'gov-board-female', 'gov-board-male'}
def vis26(codes):
    out = []
    for c in ['c2', 'c3', 'c4', 'c5']:
        if c == 'c2' and set(codes) & {'env-ghg-scope3', 'soc-injuries'}: continue
        if c == 'c5' and not set(codes) <= C5SNAP: continue
        out.append(c)
    return out
ALL = list(B); F1 = [c for c in ALL if 'F1' in FUNDS[c]]; F2 = [c for c in ALL if 'F2' in FUNDS[c]]
S = lambda cos, y, k: sum(Y[c][y][k] for c in cos)
EXP = {
 'ghg 2023 all': S(ALL, '2023', 'ghg'), 'ghg 2024 all': S(ALL, '2024', 'ghg'), 'ghg 2025 all': S(ALL, '2025', 'ghg'),
 'ghg 2025 F2': S(F2, '2025', 'ghg'), 'ghg 2025 F1': S(F1, '2025', 'ghg'),
 'fte 2024 F2': S(F2, '2024', 'org-employees-fte'),
 'ren 2023 %': 100 * S(ALL, '2023', 'env-energy-consumption-renewable') / (S(ALL, '2023', 'env-energy-consumption-renewable') + S(ALL, '2023', 'env-energy-consumption-nonrenewable')),
 'int 2025': S(ALL, '2025', 'ghg') / (S(ALL, '2025', 'fin-revenue') / 1e6),
 'turn 2025 %': 100 * S(ALL, '2025', 'soc-turnover-fte') / S(ALL, '2025', 'org-employees-fte-average'),
 'ghg 2026 c3+c4': Y['c3']['2026']['ghg'] + Y['c4']['2026']['ghg'], 'ghg 2025 c3+c4': Y['c3']['2025']['ghg'] + Y['c4']['2025']['ghg']}
for y in ['2023', '2024', '2025']:
    f = S(ALL, y, 'gov-board-female'); m = S(ALL, y, 'gov-board-male'); EXP[f'board {y} %'] = 100 * f / (f + m)
    EXP[f'survey {y} %'] = 100 * sum(1 for c in ALL if Y[c][y]['soc-survey-regular']) / 6
    EXP[f'gap {y} %'] = 100 * sum((Y[c][y]['soc-pay-hourly-male'] - Y[c][y]['soc-pay-hourly-female']) / Y[c][y]['soc-pay-hourly-male'] for c in ALL) / 6
# the auditor's reference figures, fixed by hand
REF = {'ghg 2025 all': 255392, 'ghg 2025 F2': 161684, 'ghg 2025 F1': 139384, 'fte 2024 F2': 1741, 'ren 2023 %': 9.91, 'int 2025': 437.49, 'turn 2025 %': 14.51,
       'board 2023 %': 15.6, 'board 2024 %': 25.6, 'board 2025 %': 25.6, 'survey 2023 %': 50, 'survey 2024 %': 66.7, 'survey 2025 %': 83.3,
       'gap 2023 %': 13.7, 'gap 2024 %': 12.5, 'gap 2025 %': 11.2, 'ghg 2026 c3+c4': 8481, 'ghg 2025 c3+c4': 8645}
for k, r in REF.items():
    d = len(str(r).split('.')[1]) if '.' in str(r) else 0
    check(f'port matches reference · {k}', abs(EXP[k] - r) <= 0.5 * 10 ** -d + 1e-9, f'{EXP[k]:.4f} vs {r}')

# ---------- helpers on the page ----------
def esn(x):
    x = x.replace(' ', '').replace(' ', '').replace('\xa0', '').replace(' ', '').replace('%', '').strip().split('\n')[0]
    return float(x.replace('.', '').replace(',', '.'))
def decs(x):
    x = x.replace('%', '').strip().split('\n')[0]; return len(x.split(',')[1].strip()) if ',' in x else 0
def near(shown_txt, exp):
    """equal within the rounding of what is shown"""
    return abs(esn(shown_txt) - exp) <= 0.5 * 10 ** -decs(shown_txt) + 1e-9
def mkpage(b, w=1280, h=900, stub=True, url=URL):
    ctx = b.new_context(viewport={'width': w, 'height': h}, accept_downloads=False); ctx.set_default_timeout(8000)
    p = ctx.new_page(); errs = []
    p.on('pageerror', lambda e: errs.append(str(e)))
    p.route('https://cdnjs.cloudflare.com/ajax/libs/xlsx/**', lambda r: r.fulfill(path=NM + 'xlsx/dist/xlsx.full.min.js', content_type='application/javascript'))
    p.route('**/pptxgen.bundle.js', lambda r: r.fulfill(path=NM + 'pptxgenjs/dist/pptxgen.bundle.js', content_type='application/javascript'))
    p.route('**/fonts.g*/**', lambda r: r.abort())
    if stub: p.add_init_script(STUB)
    p.goto(url); p.wait_for_timeout(500); p.errs = errs; return p
def click(p, sel): p.locator(sel).first.click(); p.wait_for_timeout(60)
def role(p, r): click(p, f'.strip [data-a=role][data-v="{r}"]')
def nav(p, v):
    if p.locator('.menub').is_visible(): click(p, '.menub')
    click(p, f'.nav [data-v="{v}"]')
GET = '''async()=>{const r=__saves[__saves.length-1];const d=r.data;let s='';if(typeof d==='string')return{fn:r.filename,text:d};const b=new Uint8Array(d instanceof Blob?await d.arrayBuffer():d);for(let i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);return {fn:r.filename,bytes:btoa(s)}}'''
def save(p, *clicks):
    n0 = p.evaluate('__saves.length')
    for c in clicks: click(p, c)
    try: p.wait_for_function('n=>window.__saves.length>n', arg=n0, timeout=15000)
    except Exception: return None
    r = p.evaluate(GET); data = r['text'].encode() if 'text' in r else base64.b64decode(r['bytes'])
    open(OUT + r['fn'], 'wb').write(data); return r['fn'], data
def xlsx_cells(data):
    z = zipfile.ZipFile(io.BytesIO(data)); out = []
    shared = re.findall(r'<si>(.*?)</si>', z.read('xl/sharedStrings.xml').decode()) if 'xl/sharedStrings.xml' in z.namelist() else []
    for n in z.namelist():
        if re.match(r'xl/worksheets/sheet\d+\.xml', n): out.append(z.read(n).decode())
    return out, ' '.join(re.sub('<[^>]+>', '', s) for s in shared)
def all_text_of(fn, data):
    if fn.endswith('.xlsx') or fn.endswith('.pptx'):
        z = zipfile.ZipFile(io.BytesIO(data)); return ' '.join(re.sub('<[^>]+>', ' ', z.read(n).decode('utf8', 'ignore')) for n in z.namelist() if n.endswith('.xml'))
    if fn.endswith('.png'): return ''
    return data.decode('utf8', 'ignore')

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    # T7 (fase 7): every section runs isolated; a missing element fails that section (reported, counted) and the run goes on
    _src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'indep_body.py')).read().split('\n')
    _chunks, _cur, _name = [], [], 'setup'
    for _l in _src:
        if _l.startswith('# ----------') or _l.startswith('# ====='):
            if _cur: _chunks.append((_name, '\n'.join(_cur)))
            _cur, _name = [], _l.strip('# -=').strip()
        _cur.append(_l)
    if _cur: _chunks.append((_name, '\n'.join(_cur)))
    for _name, _code in _chunks:
        try: exec(compile(_code, f'indep_body.py [{_name[:40]}]', 'exec'), globals())
        except Exception as _ex:
            check(f'section completed · {_name[:70]}', False, f'{type(_ex).__name__}: {str(_ex).splitlines()[0][:220]}')
            for _c in list(b.contexts):
                try: _c.close()
                except Exception: pass
    b.close()

ok = len(INFO) - len(FAIL)
json.dump(INFO, open(OUT + 'result.json', 'w'), ensure_ascii=False, indent=1)
for k, v in INFO.items(): print(('  ' if v.startswith('OK') else '✗ ') + k + ' — ' + v)
print(f'\nINDEP {ok}/{len(INFO)} passed'); print('FAILURES', FAIL)
sys.exit(1 if FAIL else 0)
