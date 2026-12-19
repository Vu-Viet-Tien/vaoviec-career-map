import sys,re
W='D:/3. Dạy học/VAOVIEC/VÀO VIỆC/vaoviec-career-map/dist/workspace/'
for arg in sys.argv[1:]:
    f,skin=arg.split(':')
    p=W+f+'-assets/case.js'; s=open(p,encoding='utf-8').read()
    if "skin:" not in s:
        m=re.search(r"\n  ui: \{\n", s); assert m,f
        s=s[:m.end()]+f"    skin: '{skin}',\n"+s[m.end():]; open(p,'w',encoding='utf-8').write(s)
    h=W+f+'.html'; t=open(h,encoding='utf-8').read()
    tag=f'<script defer src="/workspace/skins/kit.js"></script><script defer src="/workspace/skins/{skin}.js"></script>'
    if f'skins/{skin}.js' not in t:
        t=t.replace('<script defer src="/workspace/mission-engine.js">',tag+'<script defer src="/workspace/mission-engine.js">',1); assert tag in t,f
        open(h,'w',encoding='utf-8').write(t)
    print('wired',f,skin)
