"""Regressions for independent renders of the same approved script."""
from check import shared_break

# In this six-second clip a short pause spans 4.19–4.23 s, a second
# 4.66–4.72 s. A new render can lose the earlier dip under the detector.
both=[144000,[],[[419,423],[466,472]]]
later=[144000,[],[[466,472]]]
empty=[144000,[],[]]
assert shared_break(.7817,.7017,later,both)
assert shared_break(.7017,.7817,both,later)
assert not shared_break(.7817,.7017,later,empty)
assert not shared_break(.7817,.6017,later,both)
assert not shared_break(.7817,.7017,later,[144000,[],[[468,470]]])
print('Confirmed shared pauses and rejected unsupported shifts.')
