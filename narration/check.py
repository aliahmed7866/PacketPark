"""Collect unpacked build outputs, verify every caption and clip, then stage for Pages."""
import json, hashlib, sys, subprocess, re
from pathlib import Path

src,out=map(Path,sys.argv[1:])
out.mkdir(parents=True,exist_ok=True)
def lines():
    ex={}
    for chunk in Path('dist/examples.js').read_text().split(chr(96))[1:6:2]:
        for row in chunk.splitlines():
            key,_,q,_,_,reason=row.split('|')
            ex[key]=(q,reason)
    for row in Path('dist/films.js').read_text().split(chr(96))[1].splitlines():
        if not row: continue
        key,_,*scenes=row.split('|')
        for j,c in enumerate(scenes):yield key+'-'+str(j),c.split(':',1)[1]
        yield key+'-q',ex[key][0]
        yield key+'-why',ex[key][1]
expected=dict(lines())
files={p.stem:p for p in src.rglob('*.mp3')}
index={}
for p in src.rglob('index-*.json'):index.update(json.loads(p.read_text()))
if not (len(expected)==483 and files.keys()==expected.keys()==index.keys()):
    raise ValueError('Incomplete render')
duration=0
for k,line in expected.items():
    digest,seconds=index[k]
    data=files[k].read_bytes()
    if digest!=hashlib.sha256(line.encode()).hexdigest() or abs(seconds-len(data)/6000)>.001 or not .35<seconds<36:
        raise ValueError('Mismatched recording '+k)
    duration+=seconds
    (out/('voice-'+k+'.mp3')).write_bytes(data)
subprocess.run(['ffmpeg','-v','error','-xerror','-f','mp3','-i','pipe:0','-f','null','-'],input=b''.join(p.read_bytes() for p in files.values()),check=True)
print(len(files),'clips checked and decoded.',round(duration,1),'seconds.')

# Align sentence breaks with quiet gaps near the expected boundaries.
# The encoder writes 24 kHz mono MP3s at a constant 48 kbit/s.
import numpy as np
raw=subprocess.run(['ffmpeg','-v','error','-xerror','-f','mp3','-i','pipe:0','-ar','24000','-ac','1','-f','s16le','-'],input=b''.join(files[k].read_bytes() for k in expected),capture_output=True,check=True)
samples=np.frombuffer(raw.stdout,dtype='<i2')
offset=0
timings={}
for key,text in expected.items():
    size=files[key].stat().st_size*4
    pcm=samples[offset:offset+size].astype(float)
    offset+=size
    chunks=[len(s)+1 for s in re.split(r'(?<=[.!?])\s+',text)]
    if len(chunks)<2:continue
    volume=np.sqrt(np.mean(pcm[:len(pcm)//240*240].reshape(-1,240)**2,axis=1))
    zones=np.flatnonzero(np.diff(np.r_[0,volume<210,0])).reshape(-1,2)
    duration=len(volume)
    gaps=[((a+b)/2/duration,b-a) for a,b in zones if b-a>=9 and a>5 and b<duration-5]
    cuts=[]
    for pos in np.cumsum(chunks)[:-1]/sum(chunks):
        choices=[(abs(c-pos)-min(w,50)*.002,c) for c,w in gaps if abs(c-pos)<.14 and (not cuts or c>cuts[-1]+.045)]
        cuts.append(round(float(min(choices)[1] if choices else pos),4))
    if all(a<b for a,b in zip(cuts,cuts[1:])):timings[key]=cuts
assert offset==len(samples),(offset,len(samples))
Path('dist/cues.js').write_text('// Normalised sentence positions from narration/check.py\nconst studioCuts='+json.dumps(timings,separators=(',',':'),sort_keys=True)+'\n')
print(len(timings),'multi-sentence clips timed.')

# Short caption pages for story mode. Keep sentence boundaries, then choose
# natural breaks near audible pauses. The source text stays in films.js.
def weight(word):
    spoken={'IP':3,'TCP':5,'DNS':5,'OSI':5,'API':5,'IPv4':10,'IPv6':10,'AAAA':5,'HTTPS':9,'TTL':5,'TLS':5,'443':9}
    return spoken.get(word.rstrip('.,?!'), max(2.2,len(word)**.8+0.8)) + word.count('.')*0.4

def pages(words):
    # Prefer a balanced line over splitting an article from its noun.
    if sum(map(len,words))+len(words)<=39 and len(words)<=8:return [len(words)]
    cost=[0]+[float('inf')]*len(words)
    prev={}
    for end in range(1,len(words)+1):
        for start in range(max(0,end-9),end):
            part=words[start:end]
            size=len(' '.join(part))
            if size>41 and len(part)>1:continue
            score=cost[start]+4+((size-29)/9)**2
            if end<len(words):
                if part[-1].lower() in 'a an the to and or with it for of by from in is at can that your its like then called this on into needs'.split():score+=7
                if part[-1].endswith(','):score-=5
                if words[end].lower() in 'if so where when but and or before after then while whether for that to from with called'.split():score-=1.8
            if score<cost[end]:cost[end],prev[end]=score,start
    cuts=[]
    end=len(words)
    while end:
        cuts.append(end)
        end=prev[end]
    return cuts[::-1]

offset=0
beats={}
for key,line in expected.items():
    size=files[key].stat().st_size*4
    pcm=samples[offset:offset+size].astype(float)
    offset+=size
    if not key[-1].isdigit():continue
    energy=np.sqrt(np.mean(pcm[:len(pcm)//240*240].reshape(-1,240)**2,axis=1))
    zones=np.flatnonzero(np.diff(np.r_[0,energy<280,0])).reshape(-1,2)
    gaps=[((a+b)/2/len(energy),b-a) for a,b in zones if b-a>=4 and a>6 and b<len(energy)-6]
    bounds=[0,*timings.get(key,[]),1]
    entries=[]
    pos=0
    for sentence,start,end in zip(re.split(r'(?<=[.!?])\s+',line),bounds,bounds[1:]):
        words=sentence.split()
        weights=np.cumsum([weight(w) for w in words])
        for count in pages(words):
            stop=end
            if count<len(words):
                target=start+(end-start)*weights[count-1]/weights[-1]
                margin=min(.052,(end-start)*.14)
                choices=[(abs(c-target)-min(w,30)*.0016,c) for c,w in gaps if abs(c-target)<margin]
                stop=min(choices)[1] if choices else target
            entries.append([pos+count,round(float(stop),4)])
        pos+=len(words)
    assert entries[-1]==[len(line.split()),1] and all(a[1]<b[1] for a,b in zip(entries,entries[1:])),key
    beats[key]=[round(len(pcm)/24000,3),*entries]
Path('dist/cues.js').open('a').write('// Seconds followed by [word count so far, end fraction].\nconst storyBeats='+json.dumps(beats,separators=(',',':'),sort_keys=True)+'\n')
print(len(beats),'scenes with',sum(len(a)-1 for a in beats.values()),'caption pages.')
