from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
 page=b.new_page()
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'scenes.html').read_text())
 state=lambda:json.loads(page.locator('#state').inner_text())
 page.get_by_role('button',name='Intro',exact=True).click()
 page.get_by_role('button',name='Finish transition').click()
 assert 'curtain' not in state()
 assert page.locator('.curtain-left, .curtain-right').count()==0
 assert state()['chase']
 page.locator('#reduced').check()
 assert page.locator('#stage').get_attribute('data-chase')=='false'
 page.get_by_role('button',name='Blackout',exact=True).click()
 assert state()['blackout']==1
 page.get_by_role('button',name='Question',exact=True).click()
 assert state()['blackout']==0
 assert not errors,errors
 b.close()
 print('PASS: scene cues, settling and reduced motion')
