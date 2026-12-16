
h=open('head.html').read();l=open('logic.js').read();u=open('ui.js').read();x=open('extra.js').read()
extra="".join(open(f).read()+"\n" for f in ['dl.js','ppt.js','dash.js','camp.js','plans.js','qv.js','rules.js'])
m="\nseedAll();render();"
assert m in u
u=u.replace(m,"\n"+extra+m)
open('tpl.html','w').write(h+l+x+u)
