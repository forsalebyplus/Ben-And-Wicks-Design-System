from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
 page=b.new_page(reduced_motion='reduce',viewport={'width':390,'height':844})
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'data.html').read_text())
 expect(page.locator('.bw-score-value')).to_have_text('280')
 expect(page.locator('.bw-rank')).to_have_count(4)
 page.locator('#award').click()
 expect(page.locator('.bw-rank').first.locator('.bw-rank-player strong')).to_have_text('Team Nova')
 expect(page.locator('.bw-score-value')).to_have_text('330')
 page.get_by_role('button',name='Points',exact=True).click()
 expect(page.locator('tbody tr').first.locator('td').nth(2)).to_have_text('225')
 page.locator('#empty').click()
 expect(page.locator('.bw-score-value')).to_have_text('—')
 expect(page.locator('.bw-rank')).to_have_count(0)
 page.locator('#reset').click()
 expect(page.locator('.bw-rank')).to_have_count(4)
 expect(page.locator('details')).to_have_count(6)
 assert not errors,errors
 b.close()
 print('PASS: data updates, local sorting, empty/reset, code samples')
