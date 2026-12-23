"""Pre-render stable clips. No remote inference or learner input."""
from pathlib import Path
import re, os, hashlib, json
import numpy as np
from kokoro_onnx import Kokoro
import lameenc

def pronounce(line):
    line = line.replace('IPv4','I P version four').replace('IPv6','I P version six')
    line = line.replace('AAAA','quad A').replace('CNAME','C name').replace('VLAN','vee lan')
    line = line.replace('Akamai','Ah-kah-my').replace('*.','star dot ').replace('443','four forty three')
    line = re.sub(r'(?<=\w)\.(?=[a-z])',' dot ',line)
    line = re.sub(r'\b(OSI|DNS|DHCP|VPN|IP|ID|API|AI|HTTPS|HCL|TTL|TCP|UDP|HCP|RTO|RPO|SNI|TLS|CDN|dm|VM)\b', lambda m: ' '.join(m[0].upper()),line)
    return line.replace(' init ', ' innit ').replace('Init ', 'Innit ').replace('’',"'")

def create(name,line):
    samples,sr = model.create(pronounce(line),voice='af_heart',speed=0.99,lang='en-us')
    peak = np.max(np.abs(samples))
    assert 0.35 < len(samples)/sr < 35 and peak > 0.015, name
    pcm = (samples * (27800/peak)).astype('<i2')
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
model = Kokoro("kokoro-v1.0.onnx","voices-v1.0.bin")
films = Path('dist/films.js').read_text().split(chr(96))[1].strip().splitlines()
examples = {}
for part in Path('dist/examples.js').read_text().split(chr(96))[1:6:2]:
    for row in part.splitlines():
        k, *fields = row.split('|')
        examples[k] = fields
shard=int(os.environ.get('SHARD','0'))
for row in [x for x in films if x][shard::int(os.environ.get('PARTS','1'))]:
    key,actors,*cues = row.split('|')
    print('Recording',key,flush=True)
    for i,cue in enumerate(cues):
        create(key+'-'+str(i),cue.split(':',1)[1])
    story,question,right,wrong,why = examples[key]
    create(key+'-q',question)
    create(key+'-why',why)
(out/f'index-{shard}.json').write_text(json.dumps(manifest))
