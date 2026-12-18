import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); c=await b.new_context(viewport={'width':412,'height':915})
    await c.add_init_script("if(!localStorage.getItem('athar.v2'))localStorage.setItem('athar.v2',JSON.stringify({seenWelcome:true}))")
    pg=await c.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8811/index.html'); await pg.wait_for_timeout(2500)
    g={'pg':pg,'c':c,'b':b,'errs':errs,'asyncio':asyncio}
    exec(compile("async def _t():\n"+"\n".join('  '+l for l in open(sys.argv[1]).read().splitlines()),'t','exec'),g)
    await g['_t'](); print('ERRS',errs); await b.close()
asyncio.run(main())
