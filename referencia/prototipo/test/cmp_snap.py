import json,sys
a=json.load(open(sys.argv[1]));b=json.load(open(sys.argv[2]))
d=[k for k in sorted(set(a)|set(b)) if a.get(k)!=b.get(k)]
print(len(a),len(b),'diferentes:',len(d))
import difflib
for k in d:
    x=a.get(k,'').split(' ');y=b.get(k,'').split(' ')
    sm=difflib.SequenceMatcher(None,x,y,autojunk=False)
    for op,i1,i2,j1,j2 in sm.get_opcodes():
        if op!='equal': print(f'  [{k}] {" ".join(x[max(0,i1-3):i2+2])!r}  ->  {" ".join(y[max(0,j1-3):j2+2])!r}')
