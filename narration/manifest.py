"""Fingerprint the exact private recordings and the cue file used together."""
import hashlib

def bundle_digest(audio,cues):
    clips=sorted(audio.glob('voice-*.mp3'))
    if len(clips)!=573:raise ValueError('Expected 573 private recordings')
    digest=hashlib.sha256()
    for path in [cues,*clips]:
        digest.update(path.name.encode()+b'\0'+hashlib.sha256(path.read_bytes()).digest())
    return digest.hexdigest()
