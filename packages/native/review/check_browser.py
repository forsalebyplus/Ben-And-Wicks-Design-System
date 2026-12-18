"""Real Chromium via React Native Web, not iOS/tvOS or device focus validation.
Run Vite review server first. Set CHROMIUM_PATH if using external binary.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os
from PIL import Image
from io import BytesIO
root=Path(__file__).resolve().parent
url=os.getenv('BW_REVIEW_URL','http://127.0.0.1:5174/packages/native/review/index.html')
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or None,headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--no-proxy-server'])
    for scale,name in [(1,'comparison-1080p.webp'),(2,'comparison-4k.webp')]:
        page=browser.new_page(viewport={'width':1920,'height':1080},device_scale_factor=scale,reduced_motion='reduce')
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(url)
        native=page.locator('#native-root')
        expect(native.get_by_role('img',name='TIME: 1:18')).to_be_visible()
        expect(native.get_by_role('img',name='Hint: G__P')).to_be_visible()
        expect(native.get_by_role('img',name='Answer 1, concealed')).to_be_visible()
        expect(native.get_by_role('img',name='Answer 2: SAMPLE ANSWER, 42 points')).to_be_visible()
        page.evaluate('document.fonts.ready')
        expect(native.locator('svg').first).to_be_visible()
        assert native.locator('svg').count()>=40
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        assert page.evaluate('document.documentElement.scrollHeight<=innerHeight'),page.evaluate('document.documentElement.scrollHeight')
        assert not errors,errors
        capture=page.screenshot(type='jpeg',quality=89,animations='disabled')
        Image.open(BytesIO(capture)).save(root/name,'WEBP',quality=90,method=6)
        native.get_by_role('button',name='White',exact=True).click()
        expect(native.get_by_role('img',name='Hint: GR_P')).to_be_visible()
        expect(native.get_by_role('img',name='Answer 1: REVEALED, 17 points')).to_be_visible()
        native.get_by_role('button',name='White',exact=True).click()
        expect(native.get_by_role('img',name='Answer 1, concealed')).to_be_visible()
        expect(native.get_by_text('REVEALED',exact=True)).to_have_count(0)
        selected=native.get_by_role('button',name='Violet selected')
        expect(selected).to_have_attribute('aria-selected','true')
        selected.click()
        expect(selected).to_have_attribute('aria-selected','false')
        expect(native.get_by_role('button',name='Disabled')).to_be_disabled()
        expect(native.get_by_role('button',name='Loading')).to_be_disabled()
        assert not errors,errors
        print('PASS',scale,'x browser adapter sizing, accessibility names, reveal/conceal, latch and disabled/loading; screenshot',name)
        page.close()
    browser.close()
