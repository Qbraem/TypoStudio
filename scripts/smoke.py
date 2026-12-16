#!/usr/bin/env python3
"""Smoke test for the web app in public/ (no server needed).

Serves public/ through Playwright route interception at http://app.local, skips the
splashes, then: renders every Story Builder template, renders every Library typo,
opens every Story Builder panel, and prints any page errors.

  python3 scripts/smoke.py            # needs: pip playwright + a Chrome/Chromium
  CHROME=/path/to/chrome python3 scripts/smoke.py
"""
import asyncio, mimetypes, os, sys
from playwright.async_api import async_playwright

PUB = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public")
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
SKIP = ("typoStudio.onboarded", "typoStudio.howto", "typoStudio.storyCoach")

async def serve(route):
    p = route.request.url.split("app.local", 1)[1].split("?")[0]
    f = os.path.join(PUB, "index.html" if p == "/" else p.lstrip("/"))
    if os.path.isfile(f):
        await route.fulfill(path=f, content_type=mimetypes.guess_type(f)[0] or "application/octet-stream")
    else:
        await route.fulfill(status=404, body="")

async def main():
    async with async_playwright() as p:
        kw = {"executable_path": CHROME} if os.path.exists(CHROME) else {}
        b = await p.chromium.launch(**kw)
        ctx = await b.new_context(viewport={"width": 430, "height": 932}, device_scale_factor=2, has_touch=True)
        pg = await ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append("PAGE: " + str(e)))
        pg.on("console", lambda m: m.type == "error" and "404" not in m.text and "Failed to load" not in m.text and errs.append("CONSOLE: " + m.text))
        await ctx.route("http://app.local/**", serve)
        await ctx.route("https://studio-typo.onrender.com/**", lambda r: r.fulfill(status=404, body=""))
        await pg.add_init_script(";".join(f"localStorage.setItem('{k}','1')" for k in SKIP)
                                 + ";localStorage.setItem('typoStudio.news','skip');localStorage.setItem('typoStudio.tplnews','skip')")
        await pg.goto("http://app.local/?typo&xmastpl&nytpl&valtpl")  # ?typo: start in Typo Templates; the tpl flags show every seasonal collection
        await pg.wait_for_timeout(3000)

        tpl = await pg.evaluate("""async()=>{const ids=STORY.tplIds,bad=[];
          for(let i=0;i<ids.length;i++){try{const u=await STORY.tplShot(i,270);if(!u||u.length<2000)bad.push(ids[i])}catch(e){bad.push(ids[i]+': '+e.message)}}
          return {n:ids.length,bad}}""")
        print(f"templates: {tpl['n']} rendered, failed: {tpl['bad'] or 'none'}")

        typ = await pg.evaluate("""async()=>{const all=SEEDS.concat(typeof ADVENT!=="undefined"?ADVENT:[]),bad=[];
          for(const d of all){try{await ensureFonts(d);const c=drawExport(d,.25);if(!c||!c.width)bad.push(d.id)}catch(e){bad.push(d.id+': '+e.message)}}
          return {n:all.length,bad}}""")
        print(f"typos: {typ['n']} rendered, failed: {typ['bad'] or 'none'}")

        await pg.evaluate("document.querySelectorAll('.news').forEach(n=>n.classList.add('hidden'))")
        await pg.evaluate("STORY.open()")
        await pg.wait_for_timeout(800)
        for t in ["tpl", "bg", "photo", "text", "fx", "layers"]:
            await pg.click(f'[data-tool="{t}"]')
            await pg.wait_for_timeout(250)
        print("panels: opened tpl, bg, photo, text, fx, layers")

        print("errors:", "none" if not errs else "")
        for e in errs[:20]:
            print("  " + e)
        await b.close()
        sys.exit(1 if errs or tpl["bad"] or typ["bad"] else 0)

asyncio.run(main())
