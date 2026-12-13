from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1000,'height':1000})
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'production.html').read_text())
 state=lambda:json.loads(page.locator('#state').inner_text())
 assert len(state()['channels'])==4
 page.get_by_role('button',name='Music mute',exact=True).click()
 assert state()['channels'][0]['muted']
 page.get_by_role('button',name='Voice solo',exact=True).click()
 assert state()['channels'][2]['solo']
 pan=page.get_by_role('slider',name='Music pan',exact=True)
 pan.focus();pan.press('End')
 assert state()['channels'][0]['pan']==100
 page.get_by_role('button',name='Output mode: Mono',exact=True).click()
 assert state()['mode']=='Mono'
 page.locator('#play').click()
 assert page.locator('#status').inner_text()=='Simulating'
 page.locator('#play').click()
 assert page.locator('#status').inner_text()=='Simulation paused'
 assert not errors,errors
 b.close()
 print('PASS: production control states and simulation')
