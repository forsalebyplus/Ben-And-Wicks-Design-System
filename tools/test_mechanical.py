"""Browser checks for the standalone mechanical studio."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
 p=b.new_page(viewport={'width':1100,'height':900}); errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)));p.goto((root/'mechanical.html').as_uri())
 buzz=p.locator('.bw-buzzer'); rim=buzz.locator('.bw-rim'); dome=buzz.locator('.bw-dome')
 box=rim.bounding_box();p.mouse.move(box['x']+box['width']/2,box['y']+box['height']/2);p.mouse.down();p.wait_for_timeout(140)
 assert rim.bounding_box()==box
 assert '0.94' in dome.evaluate('(e)=>getComputedStyle(e).transform')
 assert buzz.get_attribute('data-state')=='pending'
 p.mouse.up();p.wait_for_timeout(750);assert buzz.get_attribute('data-state')=='won'
 buzz.click();assert buzz.get_attribute('data-state')=='won'
 p.locator('#reset').click();p.locator('#outcome').select_option('locked');buzz.focus();p.keyboard.press('Space');p.wait_for_timeout(750);assert buzz.get_attribute('data-state')=='locked'
 for face in ['ruby','sapphire','emerald','gold','violet']:
  p.select_option('#face',face)
  for bezel in ['gold','rose','chrome','bronze','nickel']:
   p.select_option('#bezel',bezel);assert buzz.get_attribute('data-face')==face and buzz.get_attribute('data-bezel')==bezel
 panel=p.locator('.bw-answer');frame=panel.bounding_box();assert panel.locator('.bw-answer-text').inner_text()==''
 p.locator('#reveal').click();p.wait_for_timeout(600);assert panel.get_attribute('data-revealed')=='true';assert panel.locator('.bw-answer-text').inner_text()=='PIZZA';assert panel.bounding_box()==frame
 p.locator('#reveal').click();assert panel.locator('.bw-answer-text').inner_text()==''
 p.emulate_media(reduced_motion='reduce');assert panel.locator('.bw-answer-rotor').evaluate('(e)=>getComputedStyle(e).transitionDuration')=='0s'
 assert not errors,errors
 b.close();print('PASS: buzzer housing, press-in, server outcomes, keyboard, 25 materials, answer conceal/reveal, reduced motion')
