from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':844})
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'advanced-forms.html').read_text())
 q=page.get_by_role('combobox',name='Find a game')
 q.fill('bad');q.press('ArrowDown');q.press('Enter');expect(q).to_have_value('BadDJ')
 page.get_by_label('House',exact=True).check();page.get_by_label('Rock',exact=True).check();expect(page.get_by_label('Country',exact=True)).to_be_disabled()
 page.get_by_label('End date',exact=True).fill('2026-12-12');expect(page.locator('#range .bw-af-note')).to_have_text('End date must be on or after start date.')
 page.get_by_role('button',name='Move Round one up').click();expect(page.locator('.bw-af-order-name').nth(1)).to_have_text('Round one')
 page.get_by_label('Room name').fill('ab');page.get_by_role('button',name='Validate',exact=True).click();expect(page.locator('#validation .bw-af-note')).to_have_text('Enter at least 3 characters.')
 page.get_by_role('button',name='Simulate error').click();expect(page.get_by_role('button',name='Retry')).to_be_visible()
 expect(page.locator('details')).to_have_count(7)
 assert not errors,errors
 b.close()
 print('PASS: advanced form interactions')
