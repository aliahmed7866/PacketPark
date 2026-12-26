"""One script source for building and validating the voice files."""
from pathlib import Path
import re

def lines():
    counts={}
    ex={}
    for chunk in Path('dist/examples.js').read_text().split(chr(96))[1:6:2]:
        for row in chunk.splitlines():
            key,_,q,_,_,reason=row.split('|')
            ex[key]=(q,reason)
    for row in Path('dist/films.js').read_text().split(chr(96))[1].splitlines():
        if not row: continue
        key,_,*scenes=row.split('|')
        counts[key]=len(scenes)
        for j,c in enumerate(scenes):yield key+'-'+str(j),c.split(':',1)[1]
        yield key+'-q',ex[key][0]
        yield key+'-why',ex[key][1]

    records = Path('dist/walks.js').read_text().split(chr(96))[1].strip()
    for record in re.split(r'\n\n+', records):
        header, *scenes, prediction, check = record.splitlines()
        key = header.split('|')[0]
        assert len(scenes) == 3 and len(prediction.split('|')) == 4
        counts[key]=len(scenes)
        for i, scene in enumerate(scenes):
            yield f'{key}-{i}', scene.split(':', 1)[1]
        _, question, _, _, explanation = check.split('|')
        yield key+'-q', question
        yield key+'-why', explanation

    # Append one fully narrated decision per film, keeping earlier IDs stable.
    cases=Path('dist/worked.js').read_text().split(chr(96))[1].strip().splitlines()
    for row in cases:
        key,title,*cells=row.split('|')
        assert title and len(cells)==3 and all(len(x.split('~'))==3 for x in cells),key
        parts=[cell.split('~')[2] for cell in cells]
        assert all(len(re.split(r'(?<=[.!?])\s+',p))==1 and p.endswith('.') for p in parts),key
        yield f'{key}-{counts.pop(key)}', ' '.join(parts)
    assert not counts,counts
