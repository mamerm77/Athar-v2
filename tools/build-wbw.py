#!/usr/bin/env python3
"""Build web/wbw/sNNN.js word-by-word packs from the word data in athar/qul/.

Usage: python3 -I tools/build-wbw.py <qul-folder> <web-folder>

Each pack sets window.ATHAR_WBW[s] = {a:[ayah...], sp:{ayah:[first,last]}}
where an ayah is a list of words [translit, english, [[form, type, features], ...]].
Word n of an ayah is token n of ATHAR's Tanzil text split on spaces; sp lists the
one place (37:130 word 3) where one word spans two tokens.
"""
import json, os, re, sys, unicodedata

qul, web = sys.argv[1], sys.argv[2]
ld = lambda n: json.load(open(os.path.join(qul, n), encoding='utf-8'))
morph, en, tr, hafs = ld('morphology-qac.json'), ld('wbw-en.json'), ld('wbw-translit.json'), ld('words-hafs-tanzil.json')
spans = hafs['meta'].get('spans', {})

# ATHAR's own text, to check every word lines up
src = open(os.path.join(web, 'quran-data.js'), encoding='utf-8').read()
D = json.loads(src[src.index('['):src.rindex(']') + 1])

QAC = """Quranic Arabic Corpus (morphology, version 0.4)
Copyright (C) 2011 Kais Dukes
License: GNU General Public License
The Quranic Arabic Corpus includes syntactic and morphological annotation of the Quran,
and builds on the verified Arabic text distributed by the Tanzil project.
This annotation can be used in any website or application, provided its source
(the Quranic Arabic Corpus) is clearly indicated, and a link is made to
http://corpus.quran.com to enable users to keep track of changes.
Arabic edition: github.com/mustafa0x/quran-morphology (commit 8f38b39).
Please check updates at: http://corpus.quran.com/download"""
HEAD = ("/* ATHAR word-by-word pack, surah {s}. Built by tools/build-wbw.py from athar/qul (19 Dec 2026).\n"
        "Status: awaiting scholar review.\n\nGrammar per word:\n" + QAC +
        "\n\nEnglish word meanings and transliteration: Quran.com word by word (Quran Foundation).\n"
        "Full notices: wbw/NOTICE.md */\n")

def strip(t):
    return ''.join(c for c in unicodedata.normalize('NFD', t) if '\u0621' <= c <= '\u064A' or c in '\u0671')

os.makedirs(os.path.join(web, 'wbw'), exist_ok=True)
total = bad = 0
for s in range(1, 115):
    ayahs, sp = [], {}
    for v, a in enumerate(D[s - 1][4], 1):
        toks = a[0].split(' ')
        words, w = [], 1
        while f'{s}:{v}:{w}' in morph['words']:
            k = f'{s}:{v}:{w}'
            segs = morph['words'][k]
            words.append([tr['words'].get(k) or '', en['words'].get(k) or '', segs])
            if k in spans: sp[v] = spans[k]
            w += 1
        n = len(words)
        exp = len(toks) - sum(b - a_ for a_, b in [spans[x] for x in spans if x.startswith(f'{s}:{v}:')])
        if n != exp:
            bad += 1; print('count mismatch', s, v, n, len(toks))
        # letters check: the corpus segments joined vs the token(s) for that word
        ti = 0
        for i, wd in enumerate(words, 1):
            k = f'{s}:{v}:{i}'
            if k in spans: tok = ' '.join(toks[ti:ti + spans[k][1] - spans[k][0] + 1]); ti += spans[k][1] - spans[k][0] + 1
            else: tok = toks[ti]; ti += 1
            if strip(tok).replace('\u0671', '\u0627') != strip(''.join(x[0] for x in wd[2])).replace('\u0671', '\u0627'):
                bad += 1
                if bad < 10: print('letters differ', k, tok, wd[2])
        total += n
        ayahs.append(words)
    body = json.dumps({'a': ayahs, 'sp': sp}, ensure_ascii=False, separators=(',', ':'))
    with open(os.path.join(web, 'wbw', f's{s:03}.js'), 'w', encoding='utf-8') as f:
        f.write(HEAD.format(s=s) + f'(window.ATHAR_WBW=window.ATHAR_WBW||{{}})[{s}]={body};\n')
print('words', total, 'problems', bad)
sys.exit(1 if bad else 0)
