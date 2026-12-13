from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
 p=b.new_page(viewport={'width':1000,'height':900}); errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content((root/'mechanical.html').read_text())
 panel=p.locator('#panelmount .bw-answer'); box=panel.bounding_box()
 p.select_option('#panelBezel','nickel'); p.select_option('#frontFace','sapphire'); p.select_option('#backFace','emerald')
 assert panel.get_attribute('data-bezel')=='nickel' and panel.get_attribute('data-concealed-face')=='sapphire' and panel.get_attribute('data-revealed-face')=='emerald'
 p.locator('#reveal').click(); p.wait_for_timeout(600); assert panel.bounding_box()==box
 p.locator('#reveal').click();assert panel.locator('.bw-answer-text').inner_text()==''
 p.select_option('#frontFace','white');p.select_option('#backFace','black')
 assert panel.locator('.bw-answer-front').evaluate('(e)=>getComputedStyle(e).color')=='rgb(16, 18, 22)'
 assert panel.locator('.bw-answer-back').evaluate('(e)=>getComputedStyle(e).color')=='rgb(255, 255, 255)'
 p.select_option('#frontFace','black');p.select_option('#backFace','white')
 assert panel.get_attribute('data-concealed-face')=='black' and panel.get_attribute('data-revealed-face')=='white'
 p.set_content((root/'instruments.html').read_text());d=p.locator('#mount .bw-instrument')
 p.locator('#value').fill('8888');assert d.locator('.bw-seg.on').count()==28
 p.locator('#value').fill('00:24');assert d.locator('svg g').count()==5
 p.locator('#power').click();assert d.get_attribute('data-power')=='false'
 p.locator('#power').click();p.locator('#value').fill('12345');assert d.locator('.bw-overflow').is_visible()
 for color in ['amber','ruby','emerald','sapphire','ice','violet']:
  p.select_option('#color',color);assert d.get_attribute('data-color')==color
 assert not errors,errors
 b.close()
 print('PASS: panel treatments, reveal, LED digits, colon, power, overflow and colors')
