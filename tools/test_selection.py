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
  page=b.new_page(viewport={'width':390,'height':844})
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(f'http://127.0.0.1:{server.server_port}/selection.html')
  c=page.locator('#interactive .bw-selection').first
  expect(c).to_have_attribute('data-checked','true')
  c.locator('label').click()
  expect(c).to_have_attribute('data-checked','false')
  page.locator('#indicator-checkbox').select_option('x')
  expect(c).to_have_attribute('data-indicator','x')
  mixed=page.locator('#states .bw-selection').filter(has_text='Mixed')
  expect(mixed).to_have_attribute('data-mixed','true')
  mixed.locator('label').click()
  expect(mixed).to_have_attribute('data-mixed','false')
  expect(mixed).to_have_attribute('data-checked','true')
  page.get_by_text('Expert',exact=True).click()
  expect(page.locator('#groups input[type=radio]:checked')).to_have_value('expert')
  page.get_by_text('Read-only',exact=True).click()
  expect(page.locator('#states .bw-selection').filter(has_text='Read-only')).to_have_attribute('data-checked','true')
  assert not errors,errors
  b.close()
finally: server.shutdown()
print('PASS selection controls browser interactions')
