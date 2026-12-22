#!/usr/bin/env python3
"""Builds mobile/www/ for the iOS & Android Capacitor apps directly from ../web/."""
import os
import re
import shutil

M = os.path.dirname(os.path.abspath(__file__))
R = os.path.dirname(M)
W = os.path.join(R, 'web')
DST = os.path.join(M, 'www')

BACKUP_RE = re.compile(r'\.brief\d+[a-z]*-backup$', re.IGNORECASE)
# New Madinah Mushaf (packs/hafs-printed/) is built-in by default;
# Green Hafs (mushaf/), Warsh (mushaf-warsh/), and extra mushafs (mushaf-x/) are downloadable on demand.
EXCLUDE_TOP_DIRS = {'mushaf', 'mushaf-warsh', 'mushaf-x'}


def ignore_fn(dirpath, names):
    is_root = os.path.abspath(dirpath) == os.path.abspath(W)
    return [
        n for n in names
        if BACKUP_RE.search(n)
        or n == '__pycache__'
        or n.endswith('.pyc')
        or n == '.DS_Store'
        or (is_root and n in EXCLUDE_TOP_DIRS)
    ]


shutil.rmtree(DST, ignore_errors=True)
shutil.copytree(W, DST, ignore=ignore_fn)

idx_path = os.path.join(DST, 'index.html')
h = open(idx_path, encoding='utf-8').read()

shim = r'''<script>
/* ATHAR mobile capability shim (Capacitor): native voices, native speech recognition, native haptics */
(function(){ const C=window.Capacitor; if(!C||!C.isNativePlatform||!C.isNativePlatform()) return; const Pl=C.Plugins;
  document.documentElement.classList.add('native-app');
  try{ Pl.StatusBar&&Pl.StatusBar.setStyle({style:'DARK'}); Pl.StatusBar&&Pl.StatusBar.setOverlaysWebView&&Pl.StatusBar.setOverlaysWebView({overlay:true}); }catch(e){}
  if(Pl.Haptics){ navigator.vibrate=function(p){ try{ if(Array.isArray(p)) Pl.Haptics.notification({type:'SUCCESS'}); else Pl.Haptics.impact({style:'LIGHT'}); }catch(e){} return true; }; }
  const lang=()=>document.documentElement.lang==='ar'?'ar-SA':'en-US';
  window.claude={ use(name){
    if(name==='tts' && Pl.TextToSpeech){ const L=[]; const emit=s=>L.forEach(f=>{try{f({state:s})}catch(e){}});
      return Promise.resolve({ speak(text,o={}){ const lg=String(o.language||'en').toLowerCase(), l=lg.startsWith('ar')?'ar-SA':lg.startsWith('id')?'id-ID':'en-US'; emit('speaking');
          return Pl.TextToSpeech.speak({text:String(text),lang:l,rate:Math.max(.5,Math.min(2,o.rate||1)),pitch:Math.max(.5,Math.min(2,o.pitch||1)),volume:1,category:'playback',queueStrategy:0}).catch(()=>{}).finally(()=>emit('idle')); },
        stop(){ emit('idle'); return Pl.TextToSpeech.stop().catch(()=>{}); }, onState(f){ L.push(f); return ()=>{}; } }); }
    if(name==='dictation' && Pl.SpeechRecognition){ const SR=Pl.SpeechRecognition, F=[],P=[],X=[]; let want=false, last='', t=0, on=false;
      const state=s=>{ if((s==='listening')!==on){ on=s==='listening'; X.forEach(f=>f({state:s})); } };
      const flush=()=>{ clearTimeout(t); if(last){ const x=last; last=''; F.forEach(f=>f({text:x})); } };
      const go=()=>SR.start({language:lang(),partialResults:true,popup:false,maxResults:1}).then(()=>state('listening'));
      SR.addListener('partialResults',d=>{ const x=(d.matches&&d.matches[0])||''; if(!x) return; last=x; P.forEach(f=>f({text:x})); clearTimeout(t);
        t=setTimeout(()=>{ flush(); if(want) SR.stop().catch(()=>{}); },1200); });
      SR.addListener('listeningState',d=>{ if(d.status==='stopped'){ flush(); if(want) setTimeout(()=>go().catch(()=>{ want=false; state('idle'); }),250); else state('idle'); } });
      return Promise.resolve({ async start(){ const av=await SR.available(); if(!av.available) throw Object.assign(new Error('unavailable'),{code:'unavailable'});
          let p=await SR.checkPermissions(); if(p.speechRecognition!=='granted') p=await SR.requestPermissions(); if(p.speechRecognition!=='granted') throw Object.assign(new Error('not_granted'),{code:'not_granted'});
          want=true; await go(); },
        stop(){ want=false; return SR.stop().catch(()=>{}).finally(()=>{ flush(); state('idle'); }); }, onFinal(f){F.push(f)}, onPartial(f){P.push(f)}, onState(f){X.push(f)} }); }
    return Promise.resolve(null); } };
})();
</script>
'''

if 'ATHAR mobile capability shim' not in h:
    if '<script src="boot.js"></script>' in h:
        h = h.replace('<script src="boot.js"></script>', '<script src="boot.js"></script>\n' + shim, 1)
    else:
        h = h.replace('</head>', shim + '</head>', 1)

open(idx_path, 'w', encoding='utf-8').write(h)
print('mobile/www ready:', len(h), 'bytes in index.html')
