from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
 page=b.new_page(reduced_motion='reduce')
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'screen-production.html').read_text())
 page.locator('#slow').click()
 expect(page.locator('#deck [data-scene=lobby]')).to_be_visible()
 page.get_by_role('button',name='Results',exact=True).click()
 expect(page.locator('#status')).to_have_text('On-air: results')
 expect(page.locator('#deck .bw-screen-layer')).to_have_count(1)
 page.locator('#fail').click()
 expect(page.locator('#status')).to_have_text('Preparation failed — retained current screen')
 expect(page.locator('#deck [data-scene=results]')).to_be_visible()
 page.get_by_role('button',name='Lobby',exact=True).click()
 expect(page.locator('#status')).to_have_text('On-air: lobby')
 assert not errors,errors
 b.close()
 print('PASS: preparation, supersession, failure retention, reduced motion')
