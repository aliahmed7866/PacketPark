"""One script source for building and validating the voice files."""
from pathlib import Path
import re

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

    records = Path('dist/walks.js').read_text().split(chr(96))[1].strip()
    for record in re.split(r'\n\n+', records):
        header, *scenes, prediction, check = record.splitlines()
        key = header.split('|')[0]
        assert len(scenes) == 3 and len(prediction.split('|')) == 4
        for i, scene in enumerate(scenes):
            yield f'{key}-{i}', scene.split(':', 1)[1]
        _, question, _, _, explanation = check.split('|')
        yield key+'-q', question
        yield key+'-why', explanation
