cd /tmp/claude-0/s/660445350046/scratchpad/alt
F='^ERRORS|^ISSUES|Error|line [0-9]+, in'
echo R5; timeout 1500 python3 test/e2e_r5.py > test/out/r5.log 2>&1; grep -E "$F" test/out/r5.log | cut -c1-300
echo R6; timeout 1500 python3 test/e2e_r6.py > test/out/r6.log 2>&1; grep -E "$F" test/out/r6.log | cut -c1-300
echo E2E; timeout 2400 python3 test/e2e.py mtd > test/out/e2e.log 2>&1; grep -E "$F|HSCROLL" test/out/e2e.log | cut -c1-300
echo C6; timeout 300 python3 test/c6.py 2>&1 | grep -E "^light|^dark"
echo CLIP; timeout 300 python3 test/cliptest.py 2>&1 | grep -vE "agent-proxy|^- |^If a|^Allowed|^Use the"
echo PPT; rm -f test/out/ppt/*.pptx; timeout 300 python3 test/ppttest.py && python3 test/pptverify.py
echo INDEP; timeout 1800 python3 test/indep.py > test/out/indep.log 2>&1; grep -E "^✗|INDEP|FAILURES|line [0-9]+, in" test/out/indep.log
echo UNIT; timeout 300 python3 test/unit_derive.py 2>&1 | grep -E "UNIT|✗"
python3 test/navshots.py
python3 test/look.py d light "role:gest;nav:plans;js:[...document.querySelectorAll('tr[data-a=inip]')].find(r=>r.innerText.includes('calderas')).click();shot:d-93-ini-panel-gestora;[data-a=pclose];role:sfira;nav:plans;js:[...document.querySelectorAll('tr[data-a=inip]')].find(r=>r.innerText.includes('calderas')).click();shot:d-94-ini-panel-sfira;[data-a=pclose];role:gest;nav:dash;js:document.querySelector('#dc-esg-int').scrollIntoView({block:'center'});shot:d-92-partial-point-no-connector" >/dev/null 2>&1
cd prototipo/shots && for f in _d-9*.png; do mv "$f" "${f#_}"; done
