from playwright.sync_api import sync_playwright, expect
from pathlib import Path
import tempfile, subprocess
# From repo root with Node dependencies, Python Playwright and Chrome installed.
preview=tempfile.TemporaryDirectory()
html=Path(preview.name)/'machine.html'
subprocess.run(['node','-e',r"""const b=require('esbuild').buildSync({stdin:{contents:'import React from \'react\';import {createRoot} from \'react-dom/client\';import Machine from \'./src/visualizations/JoinMachine.jsx\';createRoot(document.querySelector(\'main\')).render(<Machine/>)',resolveDir:process.cwd(),loader:'jsx'},jsx:'automatic',bundle:true,outdir:'out',write:false});require('fs').writeFileSync(process.argv[1],'<meta charset=utf-8><style>'+b.outputFiles.find(x=>x.path.endsWith('.css')).text+'</style><main></main><script>'+b.outputFiles.find(x=>x.path.endsWith('.js')).text+'</script>')""",str(html)],check=True)
with sync_playwright() as p:
 b=p.chromium.launch(channel="chrome",headless=True)
 for motion,width in [('no-preference',1100),('reduce',360)]:
  page=b.new_page(reduced_motion=motion,viewport={'width':width,'height':850})
  page.set_default_timeout(4000)
  page.goto(html.as_uri())
  status=page.locator('.jm-controls [role=status]')
  feed=page.locator('.jm-controls .jm-next')
  def guess(n): page.locator('.jm-guess input').nth(n).check()
  expect(feed).to_be_disabled()
  guess(1)
  if width>500:
   feed.press('Enter')
   feed.press('Enter')
   expect(status).to_contain_text('0 of 3')
   page.locator('.jm-controls button').first.click()
   page.wait_for_timeout(1200)
   expect(status).to_contain_text('0 of 3')
   guess(1)
  for i,total in enumerate([200,350,550]):
   feed.press('Enter')
   if i==0 and width>500:
    feed.press('Space')
    expect(status).to_contain_text('0 of 3')
   expect(status).to_contain_text('$'+str(total))
   expect(feed).to_be_focused()
  feed.press('Enter')
  guess(0)
  for total in [100,250,450]:
   feed.press('Space')
   expect(status).to_contain_text('$'+str(total))
  expect(status).to_contain_text('reconcile the till')
  feed.press('Tab')
  expect(page.locator('[name=rows]')).to_be_focused()
  for key,val in zip(['rows','sum','sales'],['4','230','130']): page.locator('[name='+key+']').fill(val)
  page.locator('[value=skip]').check()
  page.locator('[type=submit]').click()
  expect(page.locator('form [role=status]')).to_contain_text('Which table')
  page.locator('[value=left]').check()
  page.locator('[type=submit]').click()
  expect(page.locator('form [role=status]')).to_contain_text('Correct')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  print(motion,width,'passed')
 b.close()
