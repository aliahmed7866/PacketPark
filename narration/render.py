"""Pre-render stable clips. No remote inference or learner input."""
from pathlib import Path
import os, hashlib, json
import numpy as np
from kokoro_onnx import Kokoro
import lameenc
from scripts import lines
from diction import phrasing

def create(name, line):
    chunks = []
    for words, pace, pause in phrasing(name,line):
        audio,sr = model.create(words, voice=voice, speed=pace, lang='en-us')
        assert sr == 24000 and len(audio) > 2400, (name,words)
        # Ease the clip boundaries without cutting consonants or amplifying breaths.
        ramp=np.linspace(0,1,int(sr*.005),dtype=np.float32)
        audio=audio.copy()
        audio[:len(ramp)]*=ramp
        audio[-len(ramp):]*=ramp[::-1]
        chunks.extend([audio,np.zeros(int(sr*pause),dtype=np.float32)])
    samples=np.concatenate(chunks)
    peak=np.max(np.abs(samples))
    assert 0.35 < len(samples)/sr < 35 and peak>.015, name
    rms=np.sqrt(np.mean(samples**2))
    pcm=(samples * min(28200/peak,3900/rms)).astype('<i2')
    enc=lameenc.Encoder()
    enc.set_bit_rate(48)
    enc.set_in_sample_rate(sr)
    enc.set_channels(1)
    enc.set_quality(2)
    data = enc.encode(pcm.tobytes()) + enc.flush()
    (out/(name+'.mp3')).write_bytes(data)
    manifest[name] = [hashlib.sha256(line.encode()).hexdigest(),round(len(data)/6000,3)]

out=Path('tracks')
out.mkdir(exist_ok=True)
manifest={}
model=Kokoro("kokoro-v1.0.onnx","voices-v1.0.bin")
# Keep the original narrator dominant, with a softer second studio style.
voice=.78*model.get_voice_style('af_heart')+.22*model.get_voice_style('af_sarah')
shard=int(os.environ.get('SHARD','0'))
rows=list(lines())
added=dict(rows[-112:])
for key, script in rows[shard::int(os.environ.get('PARTS','1'))]:
    if key not in added and not key.endswith(('-q','-why')): continue
    print('Recording',key,flush=True)
    create(key,script)
(out/f'index-{shard}.json').write_text(json.dumps(manifest))
