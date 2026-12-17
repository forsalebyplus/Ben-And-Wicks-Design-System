"""Chromium acceptance tests against actual modules and customization studio."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import threading, functools, os
from playwright.sync_api import sync_playwright, expect
root=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/date-pickers.html'
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
  page=b.new_page(viewport={'width':1060,'height':920},timezone_id='America/New_York')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(url);single=page.locator('#single');r=page.locator('#range')
  expect(single.locator('.bw-date-day[aria-pressed=true]')).to_have_count(1)
  expect(r.locator('.bw-date-day[aria-pressed=true]')).to_have_count(2)
  expect(r.locator('.bw-date-day[data-in-range=true]')).to_have_count(4)
  expect(single.locator('[aria-current=date]')).to_have_attribute('data-date','2026-12-16')
  expect(single.locator('.bw-date-value')).to_have_text('December 19, 2026')
  # single selection closes and commits; keyboard restores focus.
  single.locator('[data-date="2026-12-21"]').click()
  expect(single.locator('.bw-date-field')).to_have_attribute('aria-expanded','false')
  expect(single.locator('.bw-date-field')).to_be_focused()
  expect(single.locator('.bw-date-value')).to_have_text('December 21, 2026')
  assert page.evaluate('bwDateStudio.single.getValue()')=='2026-12-21'
  single.locator('.bw-date-field').press('ArrowDown')
  expect(single.locator('[data-date="2026-12-21"]')).to_be_focused()
  page.keyboard.press('ArrowRight');expect(single.locator('[data-date="2026-12-22"]')).to_be_focused()
  page.keyboard.press('ArrowDown');expect(single.locator('[data-date="2026-12-29"]')).to_be_focused()
  page.keyboard.press('PageDown');expect(single.locator('[data-date="2027-01-29"]')).to_be_focused()
  page.keyboard.press('Shift+PageUp');expect(single.locator('[data-date="2026-01-29"]')).to_be_focused()
  page.keyboard.press('Escape');expect(single.locator('.bw-date-field')).to_be_focused()
  expect(single.locator('.bw-date-value')).to_have_text('December 21, 2026')
  # Range draft, reverse selection, apply, cancellation, same-day, month rollover.
  r.locator('[data-date="2026-12-27"]').click()
  assert page.evaluate('bwDateStudio.range.getValue().start')=='2026-12-18'
  expect(r.get_by_role('button',name='Apply range')).to_be_disabled()
  r.locator('[data-date="2026-12-24"]').click()
  expect(r.locator('.bw-date-day[data-in-range=true]')).to_have_count(2)
  r.get_by_role('button',name='Apply range').click()
  assert page.evaluate('bwDateStudio.range.getValue()')=={'start':'2026-12-24','end':'2026-12-27','error':''}
  expect(r.locator('.bw-date-value')).to_have_text('Dec 24 – Dec 27, 2026')
  r.locator('.bw-date-field').click();r.locator('[data-date="2026-12-29"]').click();r.get_by_role('button',name='Cancel selection').click()
  assert page.evaluate('bwDateStudio.range.getValue().start')=='2026-12-24'
  r.locator('.bw-date-field').click();r.locator('[data-date="2026-12-30"]').click();r.get_by_role('button',name='Next month').click();r.locator('[data-date="2027-01-02"]').click()
  r.get_by_role('button',name='Apply range').click()
  assert page.evaluate('bwDateStudio.range.getValue()')=={'start':'2026-12-30','end':'2027-01-02','error':''}
  # Constraint and invalid draft handling without changing committed values.
  page.evaluate("bwDateStudio.range.update({disabledDates:['2026-12-20']});bwDateStudio.range.setValue({start:'2026-12-18',end:'2026-12-19'});bwDateStudio.range.open()")
  expect(r.locator('[data-date="2026-12-20"]')).to_be_disabled()
  r.locator('[data-date="2026-12-19"]').click();r.locator('[data-date="2026-12-22"]').click()
  expect(r.get_by_role('button',name='Apply range')).to_be_disabled()
  expect(r.locator('.bw-date-status')).to_have_text('The range includes an unavailable date.')
  r.get_by_role('button',name='Cancel selection').click()
  # API programmatic writes are silent and reject invalid values; hidden form names.
  assert page.evaluate("bwDateStudio.single.setValue('2026-02-29')")==False
  page.evaluate("bwDateStudio.single.update({name:'eventDate',min:'2026-12-01',max:'2026-12-31'});bwDateStudio.single.setValue('2026-12-19');bwDateStudio.single.open()")
  expect(single.locator('input[name=eventDate]')).to_have_value('2026-12-19')
  expect(single.get_by_role('button',name='Previous month')).to_be_disabled()
  expect(single.get_by_role('button',name='Next month')).to_be_disabled()
  # All exposed material variants and actual computed surfaces.
  page.locator('#opt-bezel').select_option('chrome');page.locator('#opt-face').select_option('emerald');page.locator('#opt-surface').select_option('porcelain');page.locator('#opt-selectionShape').select_option('circle')
  expect(single.locator('.bw-date-picker')).to_have_attribute('data-bezel','chrome')
  expect(single.locator('.bw-date-picker')).to_have_attribute('data-face','emerald')
  expect(single.locator('.bw-date-picker')).to_have_attribute('data-surface','porcelain')
  assert '64c68b' in single.locator('.bw-date-picker').evaluate("e=>getComputedStyle(e).getPropertyValue('--face')")
  expect(single.locator('.bw-date-picker')).to_have_attribute('data-selection-shape','circle')
  page.locator('#opt-weekStart').select_option('1')
  expect(single.locator('.bw-date-week span').first).to_have_text('Mon')
  page.locator('#opt-glow').uncheck();expect(single.locator('.bw-date-picker')).to_have_attribute('data-glow','false')
  page.emulate_media(reduced_motion='reduce')
  assert single.locator('.bw-date-day').first.evaluate("e=>getComputedStyle(e).transitionDuration")=='0s'
  page.locator('#opt-presentation').select_option('inline');expect(single.locator('.bw-date-field')).to_be_hidden();expect(single.locator('.bw-date-bezel')).to_be_visible()
  page.locator('#opt-presentation').select_option('disclosure');expect(single.locator('.bw-date-field')).to_be_visible()
  expect(page.locator('#states .bw-date-picker[data-disabled=true] .bw-date-field')).to_be_disabled()
  # Mobile: no horizontal overflow, interaction still fits.
  page.set_viewport_size({'width':320,'height':900})
  page.locator('#open-both').click()
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  assert single.locator('.bw-date-toolbar').evaluate('e=>e.scrollWidth <= e.clientWidth')
  assert r.locator('.bw-date-grid').evaluate('e=>e.scrollWidth <= e.clientWidth')
  # Default look at desktop (optional QA artifact outside repository).
  if os.environ.get('DATE_SCREENSHOT'):
   page.set_viewport_size({'width':1060,'height':920});page.goto(url);page.locator('.showcase').screenshot(path=os.environ['DATE_SCREENSHOT'])
  assert not errors,errors
  b.close()
  print('PASS: date/range selection, keyboard, draft/apply/cancel, cross-month, constraints, form values, material controls, reduced motion, and 320px layout')
finally: server.shutdown()
