from pathlib import Path
from playwright.sync_api import sync_playwright,expect
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
import os
root=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
  page=b.new_page(reduced_motion='reduce')
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(f'http://127.0.0.1:{server.server_port}/core.html')
  expect(page.locator('#button .bw-control')).to_have_attribute('data-bezel','gold')
  page.locator('#theme-bezel').select_option('rose')
  expect(page.locator('#button .bw-control')).to_have_attribute('data-bezel','rose')
  page.locator('#override').click()
  expect(page.locator('#button .bw-control')).to_have_attribute('data-bezel','chrome')
  page.locator('#theme-plate').select_option('emerald')
  expect(page.locator('#plate .bw-answer')).to_have_attribute('data-revealed-face','emerald')
  page.locator('#reveal').click()
  expect(page.locator('#plate .bw-answer')).to_have_attribute('data-revealed','false')
  page.locator('#award').click()
  expect(page.locator('.bw-score-value')).to_have_text('305')
  page.locator('#json').fill('{"bezel":"bogus"}')
  page.locator('#apply').click()
  expect(page.locator('#exportstatus')).to_contain_text('Invalid theme')
  assert not errors,errors
  b.close()
finally:
 server.shutdown()
print('PASS: core theme lab interactions')
