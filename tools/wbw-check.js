// Word-by-word checks (2.81.0). Serve web/ on :8811 (tools/srv.sh), then: node tools/wbw-check.js  (CHROME=path to use a given Chromium)
const {chromium}=require(process.env.PW||'playwright');
const ok=(c,m)=>{ console.log((c?'PASS ':'FAIL ')+m); if(!c) process.exitCode=1; };
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox','--disable-gpu','--no-zygote','--disable-dev-shm-usage']});
  const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2}); const pg=await c.newPage(); const errs=[], reqs=[];
  pg.on('pageerror',e=>errs.push('PAGE '+e)); pg.on('console',m=>m.type()==='error'&&!/ERR_TUNNEL/.test(m.text())&&errs.push('CONSOLE '+m.text()));
  pg.on('request',r=>reqs.push(r.url()));
  await pg.goto('http://localhost:8811/index.html'); await pg.waitForTimeout(2500);
  ok(!reqs.some(u=>/\/wbw\//.test(u)),'no word data loaded at start');
  const open=async(s,v)=>{ await pg.evaluate(()=>document.getElementById('layer').innerHTML=''); await pg.evaluate(([s,v])=>__athar2.ayahSheet(s,v),[s,v]); await pg.waitForSelector('#layer .wbw-c',{timeout:8000}); };
  const t0=Date.now(); await open(2,255); console.log('2:255 grid ms',Date.now()-t0);
  const ex=async(s,v)=>pg.evaluate(([s,v])=>({cells:document.querySelectorAll('#layer .wbw-c').length,toks:QURAN_DATA[s-1][4][v-1][0].split(' ').length,spans:document.querySelectorAll('#layer [data-wa]').length,joined:[...document.querySelectorAll('#layer [data-wa]')].map(x=>x.textContent).join(' ')===QURAN_DATA[s-1][4][v-1][0]}),[s,v]);
  let r=await ex(2,255); ok(r.cells===50&&r.spans===50&&r.joined,`2:255 has 50 words, ayah text unchanged (${JSON.stringify(r)})`);
  await pg.screenshot({path:'/tmp/wbw-s1-grid.png'});
  await pg.click('#layer .wbw-c[data-wi="0"]'); await pg.waitForTimeout(400);
  const d=await pg.evaluate(()=>document.querySelector('#layer .wbw-d')?.innerText||'');
  ok(/Root/.test(d)&&/أ ل ه|ا ل ه/.test(d)&&/Allah/.test(d),'tap word 2 (Allah) shows meaning and root: '+d.replace(/\s+/g,' ').slice(0,160));
  await pg.screenshot({path:'/tmp/wbw-s2-word.png',fullPage:false});
  await pg.evaluate(()=>document.querySelector('#layer .wbw-c[data-wi="0"]').scrollIntoView());
  await pg.screenshot({path:'/tmp/wbw-s3-word-scrolled.png'});
  // tap a word in the ayah line itself
  await pg.evaluate(()=>document.querySelector('#layer .sheet>section').scrollTop=0); await pg.click('#layer [data-ayp] [data-wa="5"]'); await pg.waitForTimeout(300); await pg.screenshot({path:'/tmp/wbw-s6-ayahline.png'}); ok(await pg.evaluate(()=>{ const r=document.querySelector('#layer .wbw-d').getBoundingClientRect(); return r.top<innerHeight&&r.bottom<=innerHeight+1; }),'word card is on screen right after tapping a word in the ayah line');
  ok(await pg.evaluate(()=>document.querySelector('#layer .wbw-c.on')?.dataset.wi==='5'),'tapping the word in the ayah line selects it');
  // verbs, moods: 2:6 and particles
  await open(2,6); await pg.click('#layer .wbw-c[data-wi="6"]'); await pg.waitForTimeout(200);
  console.log('2:6 word7:', (await pg.evaluate(()=>document.querySelector('#layer .wbw-d').innerText)).replace(/\s+/g,' ').slice(0,260));
  for(const [s,v] of [[1,1],[37,130],[15,7],[114,6],[2,282]]){ await open(s,v); r=await ex(s,v); ok(r.joined&&r.cells===r.spans,`${s}:${v} ${r.cells} words for ${r.toks} text tokens`); }
  // root link
  await open(1,2); await pg.click('#layer .wbw-c[data-wi="3"]'); await pg.waitForTimeout(200); await pg.click('#layer [data-wroot]'); await pg.waitForTimeout(1500);
  ok(await pg.evaluate(()=>!document.querySelector('#layer .sheet')&&/ر-ب-ب|ر ب ب|Root|root/i.test(document.getElementById('app').innerText)),'Root across the Qur’an opens the roots screen');
  // hide toggle persists
  await open(1,2); await pg.click('#layer [data-wtg]'); await pg.waitForTimeout(200);
  ok(await pg.evaluate(()=>!document.querySelector('#layer .wbw-c')&&__athar2.S.wbw===false),'Hide turns word by word off and remembers it');
  await pg.click('#layer [data-wtg]'); await pg.waitForSelector('#layer .wbw-c'); ok(true,'Show brings it back');
  // Arabic UI
  await pg.evaluate(()=>{ __athar2.S.lang='ar'; document.documentElement.dir='rtl'; document.documentElement.lang='ar'; }); await open(2,3); await pg.click('#layer .wbw-c[data-wi="3"]'); await pg.waitForTimeout(200);
  const ad=await pg.evaluate(()=>document.querySelector('#layer').innerText); ok(/الجذر/.test(ad)&&/كلمة بكلمة/.test(ad)&&/المدوّنة القرآنية/.test(ad),'Arabic labels: '+ad.replace(/\s+/g,' ').slice(0,200));
  await pg.screenshot({path:'/tmp/wbw-s4-ar.png'});
  // themes: render under each preset quickly
  for(const k of ['fiveskies','glass','tayiba']){ await pg.evaluate(k=>{ __athar2.setPreset(k); },k).catch(()=>{}); await open(2,255); await pg.click('#layer .wbw-c[data-wi="0"]'); await pg.waitForTimeout(250); await pg.screenshot({path:`/tmp/wbw-s5-${k}.png`}); }
  ok(errs.length===0,'no page errors '+JSON.stringify(errs.slice(0,5)));
  console.log('wbw requests', reqs.filter(u=>/\/wbw\//.test(u)).length);
  await b.close();
})();
