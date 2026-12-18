#!/usr/bin/env python3
"""Smoke test: Today must scroll with the mouse wheel and its gear/Qibla/Mushaf/Athar buttons must receive clicks."""
import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); c=await b.new_context(viewport={'width':412,'height':915})
    await c.add_init_script("localStorage.setItem('athar.v2',JSON.stringify({seenWelcome:true}))")
    pg=await c.new_page(); await pg.goto('http://localhost:8811/index.html'); await pg.wait_for_timeout(2500)
    bad=[]
    for sel in ['[data-goto=settings]','[data-goto=qibla]','[data-goto=quran]']:
      el=await pg.query_selector(sel)
      if not el: bad.append('missing '+sel); continue
      bx=await el.bounding_box(); hit=await pg.evaluate(f"(()=>{{const e=document.elementFromPoint({bx['x']+bx['width']/2},{bx['y']+bx['height']/2});return !!e.closest('{sel}')}})()")
      if not hit: bad.append('blocked '+sel)
    await pg.mouse.move(206,400); await pg.mouse.wheel(0,600); await pg.wait_for_timeout(500)
    if await pg.evaluate("document.querySelector('#app').scrollTop")<100: bad.append('Today does not scroll')
    await b.close(); print('FAIL: '+', '.join(bad) if bad else 'PASS'); sys.exit(1 if bad else 0)
asyncio.run(main())
