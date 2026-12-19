#!/usr/bin/env python3
"""Five Skies sanctuary checks (2.82.0). Serve web/ on :8811 (tools/srv.sh), then: python3 tools/fiveskies-check.py  (CHROME=path to use a given Chromium)"""
import asyncio, os, sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    kw={'executable_path':os.environ['CHROME'],'args':['--no-sandbox','--disable-gpu','--no-zygote']} if os.environ.get('CHROME') else {}
    b=await p.chromium.launch(**kw); c=await b.new_context(viewport={'width':390,'height':844})
    await c.add_init_script("localStorage.setItem('athar.v2',JSON.stringify({seenWelcome:true}))")
    pg=await c.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8811/index.html'); await pg.wait_for_timeout(3000); bad=[]
    def ok(cond,msg): print(('PASS ' if cond else 'FAIL ')+msg); cond or bad.append(msg)
    for sel in ['[data-skysheet]','[data-wxcyc]','[data-support]','[data-goto=qibla]']:
      ok(await pg.locator(sel).count()>0, 'Today has '+sel)
    ok(await pg.evaluate("document.querySelector('.heroDock').textContent.includes('Sunnah')"),'Today table shows Sunnah and Fard')
    await pg.click('[data-skysheet]'); await pg.wait_for_timeout(300); await pg.click('[data-skph=maghrib]'); await pg.click('[data-skwx=rain]'); await pg.wait_for_timeout(400)
    ok(await pg.locator('[data-skylive]').count()==1,'sky preview pill shows'); ok(await pg.locator('[data-wxfx]').count()==1,'rain is drawn')
    await pg.click('.sheet [data-x]'); await pg.click('[data-skylive]'); await pg.wait_for_timeout(300); ok(await pg.locator('[data-skylive]').count()==0,'back to live')
    nav=await pg.evaluate("document.querySelector('[role=tablist]').getBoundingClientRect().top"); bot=await pg.evaluate("Math.max(...[...document.querySelectorAll('.heroDock .btn')].map(b=>b.getBoundingClientRect().bottom))")
    ok(bot<=nav,'Today buttons sit above the tab bar')
    await pg.evaluate("__athar2.go('mosques',{})"); await pg.wait_for_timeout(800); await pg.click('[data-showtoday]'); await pg.wait_for_timeout(300)
    ok('Showing' in await pg.inner_text('[data-showtoday]'),'Show on Today sets the mosque')
    await pg.evaluate("__athar2.S.tabs='sky5';__athar2.go('today',{})"); await pg.wait_for_timeout(500)
    ok(await pg.evaluate("[...document.querySelectorAll('[data-tab]')].map(b=>b.dataset.tab).join()")=='today,salah,qibla,quran,greet','Sanctuary tab set')
    await pg.evaluate("__athar2.go('greet',{k:'jumuah'})"); await pg.wait_for_timeout(600); ok(await pg.locator('[data-bl]').count()==1,'greeting card has Another wish')
    # $1 mosque pictures: no lock without a store, lock and unlock with the test store
    await pg.evaluate("__athar2.S.tabs='athar'"); await pg.evaluate("__athar2.go('gallery',{})"); await pg.wait_for_timeout(600)
    ok(await pg.locator('.lockb').count()==0,'no locks without a store')
    await pg.goto('http://localhost:8811/index.html?store=test'); await pg.wait_for_timeout(2500)
    await pg.evaluate("__athar2.go('gallery',{})"); await pg.wait_for_timeout(800)
    n=await pg.locator('.lockb').count(); ok(n>0,f'pictures show $1 locks with a store ({n})')
    ok(await pg.evaluate("!__athar2.artLocked('dusk01')&&!__athar2.artLocked('dusk02')&&!__athar2.artLocked('dusk03')"),'Al-Aqsa, Nabawi and Haram stay free')
    ok(await pg.evaluate("!__athar2.artLocked(__athar2.S.art)"),'the picture in use stays unlocked')
    await pg.click('.art-tile[data-a="dusk04"]'); await pg.wait_for_timeout(400)
    ok('$1.00' in await pg.inner_text('[data-artbuy]'),'buy sheet shows $1.00')
    await pg.click('[data-artbuy]'); await pg.wait_for_timeout(500)
    ok(await pg.evaluate("!__athar2.artLocked('dusk04')"),'test purchase unlocks the picture')
    await pg.evaluate("__athar2.S.artOwned=[]; __athar2.S.artGrand=true"); await pg.evaluate("__athar2.artRestore()"); await pg.wait_for_timeout(500)
    ok(await pg.evaluate("!__athar2.artLocked('dusk04')"),'restore purchases brings it back')
    ok(not errs,'no page errors '+str(errs[:3])); await b.close(); sys.exit(1 if bad else 0)
asyncio.run(main())
