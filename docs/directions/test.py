from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome')
 page=b.new_page(reduced_motion='reduce')
 page.set_default_timeout(3500)
 page.on('pageerror',lambda e: print(e))
 page.goto(Path('docs/directions/index.html').resolve().as_uri())
 for width in [1280,360]:
  page.set_viewport_size({'width':width,'height':820})
  for i in range(3):
   page.locator('aside a').nth(i).click()
   for j in range(4):
    page.locator('nav a').nth(j).click()
    page.wait_for_selector(['.hero','.desk','.map','.lesson'][j])
    if page.evaluate('document.documentElement.scrollWidth>innerWidth'):print("overflow",width,i,j)
    if j==0:
     if i==1:page.locator(".lever").click()
     page.screenshot(path=f'docs/directions/{width}-{i}.png')
     page.locator('.lever').click()
    if j==2:
     page.locator('.index button').nth(5).click()
     page.locator('.focus .line').click()
     page.locator('.index button').nth(3).click()
    if j==3:
     reset=page.locator('.jm-controls button').first
     if reset.is_enabled(): reset.click()
     page.locator('.jm-guess input').nth(2).check()
     page.locator('.jm-controls .jm-next').click()
     assert '$200' in page.locator('.jm-controls').inner_text()
   print(width,i,'pass',flush=True)
 b.close()
