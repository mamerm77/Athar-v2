#!/usr/bin/env python3
"""2.94.1 regression checks. Serve web/ on :8811 (tools/srv.sh), then: python3 tools/fixes-2941-check.py  (CHROME=path to use a given Chromium)
Recitation is checked with a short stand-in clip: the audio hosts are answered locally, so no real recitation is downloaded."""
import asyncio, os, sys, struct, math, io, wave
from playwright.async_api import async_playwright
buf=io.BytesIO(); w=wave.open(buf,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(8000)
w.writeframes(b''.join(struct.pack('<h',int(2000*math.sin(i/3))) for i in range(3200))); w.close(); TONE=buf.getvalue()
URL='http://localhost:8811/index.html'
async def main():
  async with async_playwright() as p:
    kw={'executable_path':os.environ['CHROME'],'args':['--no-sandbox','--disable-gpu','--no-zygote']} if os.environ.get('CHROME') else {}
    b=await p.chromium.launch(**kw); bad=[]
    def ok(cond,msg): print(('PASS ' if cond else 'FAIL ')+msg); cond or bad.append(msg)
    async def ctx(lang='en',extra='',down=()):
      c=await b.new_context(viewport={'width':390,'height':844})
      await c.add_init_script("localStorage.setItem('athar.v2',JSON.stringify(Object.assign({seenWelcome:true,lang:'%s'},%s)))"%(lang,extra or '{}'))
      await c.add_init_script("window.__src=[];const _p=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){__src.push(String(this.src));return _p.call(this)}")
      def mk(host):
        async def h(route):
          if host in down: return await route.fulfill(status=404,body='x')
          await route.fulfill(status=200,body=TONE,headers={'content-type':'audio/wav'})
        return h
      for host in ['everyayah.com','cdn.islamic.network','audio-cdn.tarteel.ai']: await c.route(f'**/{host}/**',mk(host))
      pg=await c.new_page(); errs=[]
      if os.environ.get('DEBUG'): pg.on('response',lambda r: ('everyayah' in r.url or 'islamic' in r.url) and print('RESP',r.status,r.url[-40:])); pg.on('pageerror',lambda e:errs.append(str(e)))
      pg.on('console',lambda m: m.type=='error' and 'Failed to load resource' not in m.text and errs.append(m.text))
      await pg.goto(URL); await pg.wait_for_timeout(2500); return c,pg,errs
    # 1 recitation keeps going when EveryAyah fails (falls back to cdn.islamic.network) and shows no error
    c,pg,errs=await ctx(down=('everyayah.com',))
    await pg.evaluate("__athar2.S.mode='text';__athar2.go('reader',{s:112})"); await pg.wait_for_timeout(600)
    await pg.keyboard.press('Shift'); await pg.click('[data-play]'); await pg.wait_for_timeout(3500)
    src=await pg.evaluate("__src"); os.environ.get('DEBUG') and print(src); ok(any('cdn.islamic.network' in u and u.endswith('/6223.mp3') for u in src),'reader recitation falls back to cdn.islamic.network and moves to the next ayah')
    ok('Could not' not in await pg.inner_text('#toast'),'no error toast while the fallback plays')
    # 1b tapping an ayah opens its sheet (2.94.0 threw 'L is not a function')
    await pg.evaluate("__athar2.go('reader',{s:1})"); await pg.wait_for_timeout(600); await pg.locator('[data-ay]').nth(2).click(force=True); await pg.wait_for_timeout(1200)
    ok('1:3' in await pg.inner_text('#layer'),'tapping an ayah opens the ayah sheet'); await pg.evaluate("document.getElementById('layer').innerHTML=''")
    # 2 text reader: a tap on empty space brings the bars back after they auto-hide
    await pg.evaluate("__athar2.go('reader',{s:2})"); await pg.wait_for_timeout(5200)
    hid=await pg.evaluate("document.getElementById('app').classList.contains('chrome-off')"); await pg.mouse.click(195,200); await pg.wait_for_timeout(300)
    ok(hid and not await pg.evaluate("document.getElementById('app').classList.contains('chrome-off')"),'reader bars come back on a tap')
    # 3 word by word Listen falls back when the timed audio is missing
    await pg.evaluate("__athar2.go('wbw',{s:1,v:1})"); await pg.wait_for_timeout(1500)
    await c.unroute('**/audio-cdn.tarteel.ai/**'); await c.route('**/audio-cdn.tarteel.ai/**',lambda r: r.fulfill(status=404,body='x'))
    await pg.click('[data-wplay]'); await pg.wait_for_timeout(2500)
    ok(any('everyayah.com' in s for s in await pg.evaluate("__src")),'word by word Listen falls back to EveryAyah')
    ok(not errs,'no page errors (recitation) '+str(errs[:2])); await c.close()
    # 4 prayers owed and Ramadan make-up no longer share one record
    c,pg,errs=await ctx('ar',"{qada:{owe:{fajr:3},done:{fajr:1}}}")
    await pg.evaluate("__athar2.go('qadasalah',{})"); await pg.wait_for_timeout(500)
    ok(await pg.evaluate("document.querySelector('[data-qo=fajr]').value")=='3','prayers owed keep the old count')
    await pg.evaluate("__athar2.go('qada',{})"); await pg.wait_for_timeout(500); await pg.evaluate("__athar2.go('qadasalah',{})"); await pg.wait_for_timeout(500)
    # 5 Arabic Hijri dates (fasting tracker, date converter)
    for s in ['fasting','hconv']: await pg.evaluate(f"__athar2.go('{s}',{{}})"); await pg.wait_for_timeout(600)
    ok(not errs,'no errors on qada, fasting, date converter in Arabic '+str(errs[:2]))
    # 6 selected chip is readable in Mushaf Classic over a picture
    await pg.evaluate("__athar2.setPreset('noor_mushaf');__athar2.go('settings',{})"); await pg.wait_for_timeout(700)
    ok(await pg.evaluate("(()=>{const c=getComputedStyle(document.querySelector('#app .chip.on'));return c.color!==c.backgroundColor})()"),'selected settings tab is readable in Mushaf Classic')
    await c.close(); await b.close(); sys.exit(1 if bad else 0)
asyncio.run(main())
