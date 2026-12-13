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
  page=b.new_page()
  url=f'http://127.0.0.1:{server.server_port}/'
  page.goto(url+'completion.html')
  page.get_by_role('button',name='Rooms',exact=True).click()
  expect(page.locator('#selected')).to_have_text('rooms')
  page.get_by_role('button',name='Open sheet').click()
  expect(page.locator('dialog[open]')).to_be_visible()
  page.locator('dialog[open]').get_by_role('button',name='Close').click()
  page.goto(url+'sequencer.html')
  page.locator('#at').fill('300');page.locator('#update').click()
  expect(page.locator('#json')).to_contain_text('"at": 300')
  page.goto(url+'component-reference.html')
  expect(page.locator('#title')).to_have_text('Mechanical button')
  expect(page.locator('iframe')).to_have_count(1)
  b.close()
finally:
 server.shutdown()
print('PASS: completion, sequencer, reference smoke')
