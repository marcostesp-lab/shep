cd /tmp/claude-0/s/660445350046/scratchpad/alt/build && python3 - <<'P'
h=open('head.html').read()
a=h.index('<style>\n');b=h.index('</style>')
h=h[:a]+'<style>\n'+open('style.css').read()+h[b:]
open('head.html','w').write(h)
P
python3 assemble.py && python3 cat.py >/dev/null
