"""Collect unpacked build outputs, verify every caption and clip, then stage for Pages."""
import argparse, json, hashlib, subprocess, re
from pathlib import Path

import numpy as np
from scripts import lines
from diction import terms, phrasing
from manifest import bundle_digest

expected=dict(lines())
source_hash=hashlib.sha256(json.dumps([(k,s,list(phrasing(k,s))) for k,s in expected.items()]).encode()).hexdigest()
reference=Path('narration/release.json')
published=Path('dist/cues.js')

def measure(src,out):
    out.mkdir(parents=True,exist_ok=True)
    def unique(pairs):
        data={}
        for name,value in pairs:
            if name in data:raise ValueError('Duplicate recording '+name)
            data[name]=value
        return data

    files=unique((p.stem,p) for p in src.rglob('*.mp3'))
    manifests=unique((p.name,p) for p in src.rglob('index-*.json'))
    if set(manifests)!={f'index-{i}.json' for i in range(4)}:
        raise ValueError('Expected four narration shards')
    index={}
    for i in range(4):
        shard=json.loads(manifests[f'index-{i}.json'].read_text(),object_pairs_hook=unique)
        if set(shard)!=set(list(expected)[i::4]):raise ValueError(f'Wrong clips in shard {i}')
        index.update(shard)
    if not (len(expected)==685 and files.keys()==expected.keys()==index.keys()):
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
    raw=subprocess.run(['ffmpeg','-v','error','-xerror','-f','mp3','-i','pipe:0','-ar','24000','-ac','1','-f','s16le','-'],input=b''.join(files[k].read_bytes() for k in expected),capture_output=True,check=True)
    samples=np.frombuffer(raw.stdout,dtype='<i2')
    offset=0
    # Keep only quiet intervals in 10 ms bins. No audio or transcript is
    # required in git to reproduce timings for an already approved release.
    facts={}
    for key in expected:
        size=files[key].stat().st_size*4
        pcm=samples[offset:offset+size].astype(float)
        offset+=size
        rms=np.sqrt(np.mean(pcm[:len(pcm)//240*240].reshape(-1,240)**2,axis=1))
        def quiet(threshold,minimum):
            spans=np.flatnonzero(np.diff(np.r_[0,rms<threshold,0])).reshape(-1,2)
            return spans[spans[:,1]-spans[:,0]>=minimum].tolist()
        facts[key]=[size,quiet(210,9),quiet(280,4) if key[-1].isdigit() else []]
    if offset!=len(samples):raise ValueError('Decoded length mismatch')
    return facts

# Short caption pages for story mode. Keep sentence boundaries, then choose
# natural breaks near audible pauses. The source text stays in films.js.
def weight(word):
    spoken={'IP':3,'TCP':5,'DNS':5,'OSI':5,'API':5,'IPv4':10,'IPv6':10,'AAAA':5,'HTTPS':9,'TTL':5,'TLS':5,'443':9,'SYN-ACK':7,'DHCP':7,'ICMPv6':11,'DMARC':6,'SLAAC':4}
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
                # Keep the return signal intact, including the compound technical name.
                if words[end-1:end+1] in (['sends','back'],['back','a'],['Packet','Too'],['Too','Big'],['Big','message.']):score+=22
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


PAUSE_RADIUS=.052
FRAME_SECONDS=576/24000

def generate(facts,output):
    if set(facts)!=set(expected):raise ValueError('Missing release timings')
    timings={}
    for key,text in expected.items():
        size,zones,_=facts[key]
        chunks=[len(s)+1 for s in re.split(r'(?<=[.!?])\s+',text)]
        if len(chunks)<2:continue
        duration=size//240
        gaps=[((a+b)/2/duration,b-a) for a,b in zones if b-a>=9 and a>5 and b<duration-5]
        cuts=[]
        for pos in np.cumsum(chunks)[:-1]/sum(chunks):
            choices=[(abs(c-pos)-min(w,50)*.002,c) for c,w in gaps if abs(c-pos)<.14 and (not cuts or c>cuts[-1]+.045)]
            cuts.append(round(float(min(choices)[1] if choices else pos),4))
        if all(a<b for a,b in zip(cuts,cuts[1:])):timings[key]=cuts
    output.write_text('// Normalised sentence positions from narration/check.py\nconst studioCuts='+json.dumps(timings,separators=(',',':'),sort_keys=True)+'\n')
    print(len(timings),'multi-sentence clips timed.')

    beats={}
    for key,line in expected.items():
        if not key[-1].isdigit():continue
        size,_,zones=facts[key]
        duration=size//240
        gaps=[((a+b)/2/duration,b-a) for a,b in zones if b-a>=4 and a>6 and b<duration-6]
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
                    margin=min(PAUSE_RADIUS,(end-start)*.14)
                    choices=[(abs(c-target)-min(w,30)*.0016,c) for c,w in gaps if abs(c-target)<margin]
                    stop=min(choices)[1] if choices else target
                entries.append([pos+count,round(float(stop),4)])
            pos+=len(words)
        assert entries[-1]==[len(line.split()),1] and all(a[1]<b[1] for a,b in zip(entries,entries[1:])),key
        # Extend very short pages using adjacent time. Preserve audio endpoints
        # and limit how far a caption can move from the detected pause.
        seconds=round(size/24000,3)
        min_page=1.01/seconds
        original=[stop for _,stop in entries]
        for i in range(len(entries)-2,-1,-1):
            entries[i][1]=round(max(original[i]-.38/seconds,min(original[i],entries[i+1][1]-min_page)),4)
        for i in range(len(entries)-1):
            left=entries[i-1][1] if i else 0
            entries[i][1]=round(min(original[i]+.38/seconds,max(left+min_page,entries[i][1])),4)
        assert all(0<a[1]<b[1] for a,b in zip(entries,entries[1:])),key
        beats[key]=[seconds,*entries]
    output.open('a').write('// Seconds followed by [word count so far, end fraction].\nconst storyBeats='+json.dumps(beats,separators=(',',':'),sort_keys=True)+'\n')
    print(len(beats),'scenes with',sum(len(a)-1 for a in beats.values()),'caption pages.')

    with output.open('a') as cues:
        cues.write('// Shared with the studio renderer in narration/diction.py.\nconst studioTerms='+json.dumps(terms,separators=(',',':'),sort_keys=True)+'\n')
    durations=[scene[0]*(stop-(scene[j][1] if j else 0)) for scene in beats.values() for j,(_,stop) in enumerate(scene[1:])]
    print(sum(d<1 for d in durations),'pages under one second at normal speed.')
    if any(d<1 for d in durations):raise ValueError('Review captions under one second')
    return beats,timings


def shared_break(a,b,fresh,approved):
    # Each render searches either side of a word boundary. Two pauses can
    # straddle that boundary. If the selected pauses are more than a radius
    # apart, accept only a pause independently found in the other recording.
    # Neither recording is allowed to replace the approved cues during CI.
    separation=abs(a-b)
    rounding=.0001  # cue positions are stored to four decimals
    if separation<=PAUSE_RADIUS+rounding:return True
    if separation>2*PAUSE_RADIUS+rounding:return False
    def measured(facts,seconds):
        length=facts[0]//240
        return any(begin>6 and end<length-6 and end-begin>=4 and
                   abs((begin+end)/200-seconds)<=FRAME_SECONDS
                   for begin,end in facts[2])
    return measured(approved,a*fresh[0]/24000) or measured(fresh,b*approved[0]/24000)

def compare(new,old,actual,reference):
    # New CPU renders may differ by one 24 kHz MP3 frame. A fresh
    # render never supersedes the reviewed timing or audio fingerprints.
    for key in old:
        if abs(new[key][0]-old[key][0])>576:
            raise ValueError('Clip duration changed '+key)
    beats,cuts=actual
    old_beats,old_cuts=reference
    if set(cuts)!=set(old_cuts):raise ValueError('Missing sentence cues')
    for k,group in cuts.items():
        if len(group)!=len(old_cuts[k]) or any(abs(a-b)*new[k][0]/24000>.024 for a,b in zip(group,old_cuts[k])):
            raise ValueError('Sentence break moved by more than one frame '+k)
    drift=[]
    for k,scene in beats.items():
        prior=old_beats[k]
        if [p[0] for p in scene[1:]]!=[p[0] for p in prior[1:]]:
            raise ValueError('Caption words changed '+k)
        for (_,a),(_,b) in zip(scene[1:],prior[1:]):
            if not shared_break(a,b,new[k],old[k]):
                raise ValueError('Caption has no matching pause in the comparison window '+k)
            drift.append(abs(a*scene[0]-b*prior[0]))
    print('Fresh render checked separately. Maximum shift',round(max(drift),3),'s.')

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    mode=parser.add_mutually_exclusive_group()
    mode.add_argument('--record-release',action='store_true')
    mode.add_argument('--candidate',type=Path,metavar='CUES_FILE')
    mode.add_argument('--verify-release',action='store_true')
    parser.add_argument('paths',type=Path,nargs='*',metavar='DIR')
    args=parser.parse_args()
    if len(args.paths)!=(0 if args.verify_release else 2):
        parser.error('Supply the tracks and audio directories unless verifying saved release measurements')
    if args.record_release:
        src,out=args.paths
        facts=measure(src,out)
        generate(facts,published)
        record=dict(source=source_hash,bundle=bundle_digest(out,published),clips=facts)
        reference.write_text(json.dumps(record,separators=(',',':')).replace('],"','],\n"')+'\n')
        return
    approved=json.loads(reference.read_text())
    if source_hash!=approved['source']:raise ValueError('Spoken script has changed. Review and record new narration.')
    if args.verify_release:
        generate(approved['clips'],published)
        return
    src,out=args.paths
    facts=measure(src,out)
    if args.candidate:
        if args.candidate.resolve()==published.resolve():raise ValueError('Use a separate candidate file')
        original=generate(approved['clips'],published)
        fresh=generate(facts,args.candidate)
        compare(facts,approved['clips'],fresh,original)
    else:
        if bundle_digest(out,published)!=approved['bundle']:raise ValueError('Unapproved audio or cue file')
        generate(facts,published)
        if bundle_digest(out,published)!=approved['bundle']:raise ValueError('Cues differ from deployment')
        print('The recordings and generated captions match the release digest.')

if __name__=='__main__':main()
