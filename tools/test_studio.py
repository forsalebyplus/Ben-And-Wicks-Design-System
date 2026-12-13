from pathlib import Path
from playwright.sync_api import sync_playwright,expect
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
import os
root=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
  page=b.new_page(viewport={'width':1200,'height':900})
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(f'http://127.0.0.1:{server.server_port}/studio.html')
  expect(page.locator('#title')).to_have_text('Mechanical controls')
  page.locator('#search').fill('fader')
  page.locator('[data-studio=production]').click()
  expect(page.locator('#title')).to_have_text('Production console')
  expect(page.locator('iframe')).to_have_attribute('src','production.html')
  page.get_by_role('button',name='Source & examples').click()
  expect(page.locator('iframe')).to_have_count(0)
  expect(page.locator('#code')).not_to_be_empty()
  page.get_by_role('button',name='Readiness').click()
  expect(page.locator('#auditrows tr')).to_have_count(18)
  assert not errors,errors
  b.close()
finally:
 server.shutdown()
print('PASS: studio navigation, preview, source and readiness')
