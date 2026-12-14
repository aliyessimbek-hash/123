import json,sys,subprocess,os
S=json.load(open('sessions.json'))["sessions"]
d=json.load(open(sys.argv[1]))
for m in d['media']:
    sid=[s for s in S if '/'+s+'/' in m['url']]
    if not sid: print('nomatch'); continue
    i=S.index(sid[0]); base='sec_%02d'%i
    w=m.get('words')
    json.dump({'prompt':m.get('prompt'),'duration':m.get('duration_secs'),'words':w},open(base+'.json','w'),ensure_ascii=False)
    if not os.path.exists(base+'.mp3'):
        subprocess.run(['curl','-s','-L','-o',base+'.mp3',m['url']],check=True)
    print(base, m.get('duration_secs'), 'words', len(w) if w else None, os.path.getsize(base+'.mp3'))
