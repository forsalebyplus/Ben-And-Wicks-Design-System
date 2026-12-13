from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
 page=b.new_page()
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'wallet.html').read_text())
 balance=page.locator('.bw-balance-value')
 assert balance.inner_text()=='125'
 page.get_by_role('button',name='Claim',exact=True).click()
 assert balance.inner_text()=='125'
 page.get_by_role('button',name='Simulate failure').click()
 assert balance.inner_text()=='125'
 page.get_by_role('button',name='Retry',exact=True).click()
 page.get_by_role('button',name='Confirm demo grant').click()
 assert balance.inner_text()=='135'
 assert page.get_by_role('button',name='Claimed',exact=True).is_disabled()
 page.locator('#advance').click()
 page.locator('#advance').click()
 assert page.get_by_role('progressbar').get_attribute('aria-valuenow')=='5'
 assert balance.inner_text()=='135'
 page.locator('#reset').click()
 assert balance.inner_text()=='125'
 assert not errors,errors
 b.close()
 print('PASS: wallet and reward state')
