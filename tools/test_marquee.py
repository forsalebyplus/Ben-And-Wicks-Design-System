from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
 p=b.new_page(viewport={'width':900,'height':900})
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content((root/'marquees.html').read_text())
 m=p.locator('#mount .bw-marquee')
 assert m.locator('.bw-lamp').count()>12
 p.select_option('#shape','capsule')
 assert m.locator('.bw-lamp').count()>12
 p.select_option('#effect','chase')
 assert m.get_attribute('data-effect')=='chase'
 p.locator('#pause').click()
 assert m.get_attribute('data-paused')=='true'
 p.select_option('#border','plain')
 assert m.locator('.bw-lamp').count()==0
 p.select_option('#border','bulbs')
 p.select_option('#effect','off')
 assert m.get_attribute('data-effect')=='off'
 p.locator('#title').fill('WINNER')
 assert m.locator('.bw-marquee-title').inner_text()=='WINNER'
 p.emulate_media(reduced_motion='reduce')
 p.select_option('#effect','breathe')
 assert m.locator('.bw-lamp').first.evaluate('(e)=>getComputedStyle(e).animationName')=='none'
 assert not errors,errors
 b.close()
 print('PASS: marquee geometry, styles, controls, text, and reduced motion')
