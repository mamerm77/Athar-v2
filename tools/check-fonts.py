#!/usr/bin/env python3
"""Build check: every font family the app names must have an @font-face in the bundled CSS."""
import re,glob,sys,os
W=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'web')+os.sep
faces=set(re.findall(r"font-family:'([^']+)'",''.join(open(f).read() for f in [W+'fonts-local.css',W+'v2.css'] )))
used=set()
for f in glob.glob(W+'*.js')+glob.glob(W+'*.css'):
  if 'fonts-local' in f or '.min.' in f: continue
  for m in re.findall(r"font-family:([^;\"`}]+)",open(f,errors='ignore').read()):
    used|=set(re.findall(r"'([A-Z][^']+)'",m))
for f in ['themes.js','themes-x.js','themes-noor.js']:
  used|=set(re.findall(r"'([A-Z][A-Za-z0-9 ]+)'(?=\s*,\s*(?:serif|sans-serif|system-ui|cursive|monospace|'))",open(W+f).read()))
skip={'Segoe UI','Amiri Quran Local','Apple Color Emoji'}
bad=sorted(used-faces-skip)
print('missing:',bad or 'none'); sys.exit(1 if bad else 0)
