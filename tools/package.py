"""Build a new direct-upload directory. Never serve the static output without its Worker."""
import sys, re, shutil, hashlib, json
from pathlib import Path

if len(sys.argv)>2:
    sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'narration'))
    from manifest import bundle_digest
    release=json.loads(Path('narration/release.json').read_text())
    if bundle_digest(Path(sys.argv[2]),Path('dist/cues.js'))!=release['bundle']:
        raise ValueError('Release audio and cue digest mismatch. Review the recordings before packaging.')
out=Path(sys.argv[1])
out.mkdir(parents=True,exist_ok=False)
source=Path('dist')
html=(source/'park.html').read_text()
for name in ['index.html','gate.js','gate.css','sw.js','manifest.webmanifest','park-192.png','park-512.png','apple-touch-icon.png']:
    shutil.copyfile(source/name,out/name)
shutil.copyfile('access/worker.mjs',out/'_worker.js')

# Leave the public gate independent of authenticated study code.
def bundle(files,suffix):
    separator='\n;\n' if suffix=='js' else '\n'
    data=separator.join((source/f).read_text() for f in files).encode()
    name='learn-'+hashlib.sha256(data).hexdigest()[:16]+'.'+suffix
    (out/name).write_bytes(data)
    if suffix=='js':return f'<script src="/{name}"></script>'
    return f'<link rel="stylesheet" href="/{name}">'

def group(html,pattern,suffix):
    def collapse(match):
        files=re.findall(pattern,match[0])
        assert len(files)==len(set(files))
        # End bundles at a file boundary. Keep order and synchronous script execution.
        chunks=[[]]
        size=0
        for name in files:
            n=(source/name).stat().st_size
            if size+n>400_000:
                chunks.append([])
                size=0
            chunks[-1].append(name)
            size+=n
        return ''.join(bundle(chunk,suffix) for chunk in chunks)
    return re.sub('(?:'+pattern+')+',collapse,html)

html=group(html,r'<link rel="?stylesheet"? href="?/?([\w-]+\.css)"?>','css')
html=group(html,r'<script src="?/?([\w-]+\.js)"?></script>','js')
assert html.count('/*PROFILE*/')==1 and html.count('<script src=')<=6
assert html.count('rel="stylesheet"')==1 and not re.search(r'\son\w+=',html)
(out/'park.html').write_text(html)
if len(sys.argv)>2:
    audio=Path(sys.argv[2])
    voices=list(audio.glob('voice-*.mp3'))
    assert len(voices)==573
    for item in voices:shutil.copyfile(item,out/item.name)
else:
    print('UI tests only. Supply verified narration for a release.')
all_files=list(out.iterdir())
largest=max(p.stat().st_size for p in all_files)
assert len(all_files)<=20000 and largest<=25*1024*1024
print(len(all_files),'files, largest asset',largest,'bytes, member JS and CSS requests',html.count('<script src=')+1)
