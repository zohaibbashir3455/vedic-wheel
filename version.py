"""Run this after changing any file and before pushing: python3 version.py
It gives sw.js a new VERSION, made from the contents of all files, so that phones fetch the new copy."""
import hashlib,os,re,json
here=os.path.dirname(os.path.abspath(__file__)); sw=os.path.join(here,'sw.js'); s=open(sw,encoding='utf8').read()
files=json.loads(re.search(r'FILES=(\[.*?\])',s,re.S).group(1)); h=hashlib.sha256()
for f in sorted(files): h.update(open(os.path.join(here,'index.html' if f=='./' else f),'rb').read())
h.update(re.sub(r"VERSION='[^']*'",'',s).encode()); v=h.hexdigest()[:10]
open(sw,'w',encoding='utf8').write(re.sub(r"VERSION='[^']*'",f"VERSION='{v}'",s,count=1)); print('version',v)
