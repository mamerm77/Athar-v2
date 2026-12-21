import asyncio, json, os
OUT=os.path.dirname(os.path.abspath(__file__))
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=1)
    pg=await c.new_page(); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and errs.append(m.text))
    await pg.goto('http://localhost:8811/index.html'); await pg.wait_for_timeout(2500)
    await pg.screenshot(path=os.path.join(OUT,'s_printed.png'))
    await pg.mouse.click(195,420); await pg.wait_for_timeout(500)
    await pg.screenshot(path=os.path.join(OUT,'s_printed2.png'))
    for r,pp in [('today',{}),('quran',{}),('reader',{'s':2,'v':255}),('athar',{}),('tasbih',{}),('adhkar',{}),('adhkar',{'c':0}),('prayers',{}),('qibla',{}),('library',{}),('gallery',{}),('settings',{}),('zakat',{})]:
      await pg.evaluate(f"__athar2.go('{r}',{json.dumps(pp)})"); await pg.wait_for_timeout(900)
      await pg.screenshot(path=os.path.join(OUT,f's_{r}{"_c" if pp.get("c") is not None else ""}.png'))
    for k in ['fiveskies','glass','tayiba']:
      await pg.evaluate(f"__athar2.setPreset('{k}');__athar2.go('today')"); await pg.wait_for_timeout(900); await pg.screenshot(path=os.path.join(OUT,f's_today_{k}.png'))
    print('ERR',errs[:10])
    await b.close()
asyncio.run(main())
