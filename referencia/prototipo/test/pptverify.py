import json,sys,glob
from pptx import Presentation
from pptx.util import Emu
O='/tmp/claude-0/s/660445350046/scratchpad/alt/test/out/ppt/'
scr=json.load(open(O+'screen.json'))
def esn(x):
    x=x.replace(' ','').replace(' ','').replace(' ','').replace('%','').strip()
    return None if x in('—','') else float(x.replace('.','').replace(',','.'))
res={}
for card,info in scr.items():
    if card=='tab':continue
    pr=Presentation(O+info['fn']);sl=pr.slides[0]
    charts=[s for s in sl.shapes if s.has_chart];texts=' | '.join(s.text_frame.text for s in sl.shapes if s.has_text_frame)
    ch=charts[0].chart;plot=ch.plots[0];cats=list(plot.categories)
    head=info['head'];body=info['body']
    ok=True;det=[]
    merged={}
    for ser in plot.series:
        name=ser.name; base=name.split(' · Parcial')[0].split(' · Partial')[0]
        pv=list(ser.values); m=merged.setdefault(base,[None]*len(pv))
        for k,v in enumerate(pv):
            if v is not None: m[k]=v
    def tol(x):  # half a unit of the last digit shown on screen
        x=x.replace('\u2009','').replace('\u202f','').replace(' ','').replace('%','').strip()
        return 0.5*10**-(len(x.split(',')[1]) if ',' in x else 0)+1e-9
    for name,pv in merged.items():
        idx=head.index(name) if name in head else next(i for i,h in enumerate(head) if h in('Total','Media simple'))
        sv=[esn(r[idx]) for r in body]; tl=[tol(r[idx]) for r in body]
        eq=all((a is None and b is None) or (a is not None and b is not None and abs(a-b)<=t) for a,b,t in zip(sv,pv,tl))
        ok&=eq; det.append((name,pv,sv,eq))
    import zipfile,re
    Z=zipfile.ZipFile(O+info['fn']);xml=''.join(Z.read(n).decode() for n in Z.namelist() if re.match(r'ppt/charts/chart\d+\.xml$',n))
    res[card]=dict(native_chart=type(plot).__name__,cats=cats,series=len(plot.series),values_equal=ok,
        filters='Filtros:' in texts,calc='Cálculo:' in texts,coverage='Cobertura:' in texts and 'de 6' in texts,
        prov_text='Provisional (' in texts, partial_text='Año parcial (' in texts, dpt_marks=xml.count('<c:dPt>'))
    if not ok: print(card,det)
pr=Presentation(O+scr['tab']);res['tab']=dict(slides=len(pr.slides),charts=sum(1 for s in pr.slides for x in s.shapes if x.has_chart),tables=sum(1 for s in pr.slides for x in s.shapes if x.has_table))
for k,v in res.items():print(k,v)
