from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox']); page=b.new_page(viewport={'width':1100,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content((root/'index.html').read_text());btn=page.locator('#demo button');cap=btn.locator('.bw-cap');page.wait_for_timeout(200);before=btn.bounding_box();box=before;page.mouse.move(box['x']+box['width']/2,box['y']+box['height']/2);page.mouse.down();page.wait_for_timeout(180);assert '0.9' in cap.evaluate('(e)=>getComputedStyle(e).transform');assert btn.bounding_box()==before;page.mouse.up();page.wait_for_timeout(180);assert cap.evaluate('(e)=>getComputedStyle(e).transform')=='none';page.select_option('#mode','latch');btn.click();page.wait_for_timeout(200);assert btn.get_attribute('aria-pressed')=='true';assert '0.9' in cap.evaluate('(e)=>getComputedStyle(e).transform');page.locator('#label').focus();assert btn.get_attribute('aria-pressed')=='true';btn.click();assert btn.get_attribute('aria-pressed')=='false';page.select_option('#mode','switch');btn.click();assert btn.get_attribute('aria-checked')=='true';page.locator('#loading').check();assert btn.is_disabled();page.locator('#loading').uncheck();page.locator('#disabled').check();assert btn.is_disabled();page.locator('#disabled').uncheck()
 for face in ['gold','emerald','ruby','sapphire','violet','white','black']:
  page.select_option('#face',face)
  for bezel in ['gold','rose','chrome','bronze','nickel']:
   page.select_option('#bezel',bezel);assert btn.get_attribute('data-face')==face and btn.get_attribute('data-bezel')==bezel;assert cap.evaluate('(e)=>getComputedStyle(e).backgroundImage')!='none'
 assert not errors,errors;b.close();print('PASS: fixed bezel, press/release, latch persistence, switch, disabled/busy, 35 material combinations; no browser errors')
