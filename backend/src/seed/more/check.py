import json,re,collections,concurrent.futures as f,subprocess
slug=lambda s:re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
old=json.load(open('../content/tools.json'));names={t['slug'] for t in old};cats={c['slug']:{g['name'] for g in c['groups']} for c in json.load(open('../content/categories.json'))}
tops={t['category'] for t in old};pl={p['tag'] for p in json.load(open('../content/platforms.json'))};E=[]
rows=[l.rstrip('\n').split('|') for l in open('tools.txt') if l.strip() and l[0]!='#'];new=set();urls={}
for r in rows:
    if len(r)!=11: E.append((r[0],len(r)));continue
    s=slug(r[0])
    if s in names or s in new: E.append(('DUPLICATE',r[0]))
    new.add(s);urls[r[1]]=r[0]
    if r[2] not in tops or r[3].split('+')[0] not in 'OFP' or r[4] not in('Easy','Medium','Hard'): E.append(r)
    for g in r[9].split(','):
        c,n=g.split('/')
        if n not in cats[c]: E.append((r[0],g))
    E+=[(r[0],p) for p in filter(None,r[10].split(',')) if p not in pl]
for l in open('swaps.txt'):
    if l[0]!='#':
        p=l.strip().split('|')
        for o in p[3:]:
            o=o.split('~')
            if len(o)!=6: E.append((p[0],o))
            urls.setdefault(o[1],o[0])
for l in open('sets.txt'):
    if l[0]!='#':
        p=l.strip().split('|');E+=[(p[0],t) for t in p[2].split(',') if t not in names|new]
print('problems',E);print('tools',len(rows),dict(collections.Counter(r[2] for r in rows)),'links',len(urls))
def chk(u):
    return u,subprocess.run(['curl','-sL','-m','20','-A','Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/140 Safari/537.36','-o','/dev/null','-w','%{http_code} %{url_effective}',u],capture_output=True,text=True).stdout
h=lambda x:re.sub(r'^www\.','',x.split('/')[2])
with f.ThreadPoolExecutor(16) as ex:
    for u,o in ex.map(chk,urls):
        c,_,e=o.partition(' ')
        if c!='200' or h(u)!=h(e): print(urls[u],u,'->',o[:140])
