# Builds www/ for the iOS/Android app from the web build (../athar/index.html), reusing the desktop's offline assets.
import subprocess, shutil, os
M=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(M); D=os.path.join(R,'desktop'); W=os.path.join(R,'web')
subprocess.run(['python3', os.path.join(D,'prepare.py'), os.path.join(W,'index.html')], cwd=D, check=True)
shutil.rmtree(M+'/www', ignore_errors=True); shutil.copytree(D+'/app', M+'/www')
h=open(M+'/www/index.html',encoding='utf-8').read()
shim=r'''<script>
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
  if(Pl.App) Pl.App.addListener('backButton',({canGoBack})=>{ const a=window.__athar; if(a&&a.U&&a.U.mode!=='counter'&&a.U.mode!=='home'&&a.setMode) a.setMode('home'); else Pl.App.minimizeApp&&Pl.App.minimizeApp(); });
})();
</script>
'''
h=h.replace('<script type="importmap">', shim+'<script type="importmap">',1)
open(M+'/www/index.html','w',encoding='utf-8').write(h); print('www ready', len(h))
