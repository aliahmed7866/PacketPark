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
