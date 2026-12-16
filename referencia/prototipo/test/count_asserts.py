"""Cuenta las comprobaciones (guardas que pueden escribir en issues/errs) ejecutadas por una suite.
Uso: python3 count_asserts.py <entrada.py> <salida.json> [args de la suite...]
Traza solo los .py de alt/test (entrada y modulos comunes). Una comprobacion = una ejecucion de la
linea de un `if` cuyo cuerpo llama a issues.append / errs.append (o de la propia llamada si no hay if)."""
import sys,ast,json,os,runpy,collections
HERE=os.path.dirname(os.path.abspath(__file__))
entry=os.path.abspath(sys.argv[1]);out=sys.argv[2];args=sys.argv[3:]
def guard_lines(path):
    t=ast.parse(open(path).read());L=set()
    def is_app(n):
        return isinstance(n,ast.Call) and isinstance(n.func,ast.Attribute) and n.func.attr=='append' and isinstance(n.func.value,ast.Name) and n.func.value.id in('issues','errs')
    def has_app(nodes):
        return any(is_app(x) for n in nodes for x in ast.walk(n))
    inif=set()
    for n in ast.walk(t):
        if isinstance(n,ast.If) and has_app(n.body):
            L.add(n.test.lineno)
            for b in n.body:
                for x in ast.walk(b):
                    if is_app(x): inif.add(x.lineno)
    for n in ast.walk(t):
        if is_app(n) and n.lineno not in inif and n.lineno not in L: L.add(n.lineno)
    return L
targets={}
def load(p):
    if p not in targets and p.startswith(HERE+os.sep) and p.endswith('.py'):
        targets[p]=guard_lines(p)
cnt=collections.Counter()
def tr(frame,ev,arg):
    p=frame.f_code.co_filename
    if p not in targets:
        if not p.startswith(HERE+os.sep) or not p.endswith('.py'): return None
        load(p)
    L=targets[p]
    def lt(fr,e,a):
        if e=='line' and fr.f_lineno in L: cnt[(os.path.basename(p),fr.f_lineno)]+=1
        return lt
    return lt
sys.argv=[entry]+args
sys.path.insert(0,HERE)
load(entry)
sys.settrace(tr)
try: runpy.run_path(entry,run_name='__main__')
finally:
    sys.settrace(None)
    tot=sum(cnt.values())
    json.dump({'total':tot,'sitios':len(cnt),'por_sitio':{f'{k[0]}:{k[1]}':v for k,v in sorted(cnt.items())}},open(out,'w'),indent=0)
    print('ASSERTS',os.path.basename(entry),tot,'en',len(cnt),'sitios')
