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
  for i in range(4):
   page.locator('aside a').nth(i).click()
   for j in range(4):
    page.locator('nav a').nth(j).click()
    page.wait_for_selector(['.hero','.desk','.map','.lesson'][j])
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,i,j)
    if j==0:
     if i==1:page.locator("figure .lever").click()
     page.screenshot(path=f'docs/directions/{width}-{i}.png')
     page.locator('figure .lever').click()
    if j==2:
     page.locator('.index button').nth(5).click()
     page.locator('.focus .line').click()
     page.locator('.index button').nth(3).click()
    if j==3:
     reset=page.locator('.jm-controls button').first
     if reset.is_enabled(): reset.click()
     page.locator('.jm-guess input').nth(2).check()
     page.locator('.jm-controls .jm-next').click()
     if i==3:
      page.locator('.trace button').click()
      assert '$550' in page.locator('.trace').inner_text()
     assert '$200' in page.locator('.jm-controls').inner_text()
   print(width,i,'pass',flush=True)
 page.emulate_media(reduced_motion='no-preference')
 for width in [1280,360]:
  page.set_viewport_size({'width':width,'height':820})
  page.locator('nav a').first.click()
  page.locator('.copy button').click()
  page.wait_for_timeout(950)
  assert page.evaluate('document.fonts.check("560 30px Fraunces")')
  page.evaluate("""() => {window.seenReceipt=false;document.addEventListener('animationstart',e=>{if(e.pseudoElement==='::view-transition-group(receipt)') window.seenReceipt=true})}""")
  page.locator('.copy a').click()
  page.wait_for_selector('.lesson')
  page.wait_for_timeout(950)
  assert page.locator('.jm-guess').is_visible()
  assert page.evaluate('window.seenReceipt')
  print('Motion flow',width)
 b.close()
