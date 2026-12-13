from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
 page=b.new_page()
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'navigation.html').read_text())
 tab=page.get_by_role('tab',name='Lobby')
 tab.focus()
 tab.press('ArrowRight')
 assert page.get_by_role('tab',name='Gameplay').get_attribute('aria-selected')=='true'
 page.locator('#confirm').click()
 assert page.locator('dialog').is_visible()
 page.keyboard.press('Escape')
 assert not page.locator('dialog').is_visible()
 page.locator('#success').click()
 assert page.get_by_text('Player joined',exact=True).is_visible()
 page.get_by_role('button',name='Dismiss Player joined').click()
 assert not page.locator('.bw-toast').count()
 page.locator('#progressValue').focus()
 page.keyboard.press('End')
 assert page.get_by_role('progressbar').get_attribute('aria-valuenow')=='100'
 assert not errors,errors
 b.close()
 print('PASS: navigation and feedback')
