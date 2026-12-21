"""Real Chromium acceptance: actual pointer/keyboard events and rendered shape."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}'
try:
 with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or None,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1100,'height':900},reduced_motion='no-preference')
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url+'/slide-confirm.html')
    first=page.get_by_role('button',name='Choose prompt').first
    first.wait_for()
    reset=page.get_by_role('button',name='Reset examples')
    log=page.locator('#log')
    thumb=first.locator('.bw-slide-thumb')
    def phase():return first.get_attribute('data-phase')
    def drag(frac,release=True):
        box=thumb.bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
        travel=float(first.evaluate("(e)=>parseFloat(e.style.getPropertyValue('--_bw-slide-travel'))"))
        page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+travel*frac,y,steps=8)
        if release:page.mouse.up()
    thumb.click();thumb.click();assert phase()=='idle' and log.inner_text()=='No confirmations'
    first.click(position={'x':160,'y':28});assert phase()=='idle'
    drag(.5);assert phase()=='idle' and log.inner_text()=='No confirmations'
    assert thumb.evaluate('(e)=>getComputedStyle(e).transitionDuration')!='0s'
    page.wait_for_timeout(400)
    assert abs(thumb.bounding_box()['x']-first.bounding_box()['x']-6)<1
    drag(.95,False);assert phase()=='confirmed' and log.inner_text()=='1 confirmation(s)'
    page.mouse.up();assert first.locator('.bw-slide-label').inner_text()=='Confirmed'
    first.press('Enter');assert log.inner_text()=='1 confirmation(s)'
    reset.click();assert phase()=='idle'
    first.focus();first.press('Enter');assert phase()=='armed'
    assert first.locator('xpath=following-sibling::*').inner_text()=='Activate again to confirm'
    first.press('Space');assert phase()=='confirmed' and log.inner_text()=='1 confirmation(s)'
    reset.click();first.focus();page.keyboard.down('Enter');page.keyboard.down('Enter');page.keyboard.up('Enter');assert phase()=='armed'
    page.wait_for_timeout(3150);assert phase()=='idle'
    # AT-style programmatic activation (no pointer source).
    first.evaluate('(e)=>e.click()');assert phase()=='armed'
    first.evaluate('(e)=>e.click()');assert phase()=='confirmed'
    reset.click()
    for name in ['Unavailable','Saving']:
        target=page.get_by_role('button',name=name).first
        assert target.is_disabled()
        target.evaluate('(e)=>e.click()')
    assert log.inner_text()=='No confirmations'
    page.emulate_media(reduced_motion='reduce')
    assert thumb.evaluate('(e)=>getComputedStyle(e).transitionDuration')=='0s'
    drag(.8);assert phase()=='idle';assert abs(thumb.bounding_box()['x']-first.bounding_box()['x']-6)<1;drag(.95);assert phase()=='confirmed'
    reset.click()
    for shape in ['pill','bubble']:
      for height in [56,48]:
        section=page.locator(f'.examples.{shape}'+('.small' if height==48 else ':not(.small)'))
        for track in section.locator('.bw-slide-track').all():
          data=track.evaluate("""e=>({h:e.offsetHeight,r:parseFloat(getComputedStyle(e).borderTopLeftRadius),thumbH:e.querySelector('.bw-slide-thumb').offsetHeight,thumbR:parseFloat(getComputedStyle(e.querySelector('.bw-slide-thumb')).borderTopLeftRadius),glow:getComputedStyle(e,'::before').display})""")
          assert data['h']==height and data['glow']=='none',data
          if shape=='bubble':assert abs(data['r']-height*.26)<.03 and abs(data['thumbR']-data['thumbH']*.26)<.03,data
    # All 35 material combinations for both shapes/heights plus resize/cancel/update.
    report=page.evaluate("""async()=>{const {createSlideConfirm}=await import('/web/slide-confirm.js');const p=document.createElement('div');document.body.append(p);let calls=0,checks=0;for(const face of ['gold','emerald','ruby','sapphire','violet','white','black'])for(const bezel of ['gold','rose','chrome','bronze','nickel'])for(const shape of ['pill','bubble'])for(const h of [48,56]){const c=createSlideConfirm({face,bezel,shape,onConfirm:()=>calls++});c.element.style.height=h+'px';p.append(c.element);const t=c.element.querySelector('button'),w=t.querySelector('.bw-slide-well'),th=t.querySelector('.bw-slide-thumb');if(getComputedStyle(t).backgroundImage==='none'||getComputedStyle(w).backgroundImage==='none'||getComputedStyle(th).backgroundImage==='none')throw Error('material');c.update({disabled:true});t.click();if(!t.disabled||calls)throw Error('disabled');c.update({disabled:false,loading:true});if(!t.disabled||t.getAttribute('aria-busy')!=='true')throw Error('loading');c.update({loading:false});t.click();if(t.dataset.phase!=='armed')throw Error('arm');c.reset();if(t.dataset.phase!=='idle')throw Error('reset');c.destroy();checks++}p.remove();return checks}""")
    assert report==140
    # Real touch input in Chromium (not a replacement for Safari/device QA).
    touch=browser.new_context(has_touch=True,is_mobile=True,viewport={'width':820,'height':1000})
    tp=touch.new_page();tp.goto(url+'/slide-confirm.html');tb=tp.get_by_role('button',name='Choose prompt').first
    th=tb.locator('.bw-slide-thumb');th.wait_for();th.tap();assert tb.get_attribute('data-phase')=='idle'
    box=th.bounding_box();tx=box['x']+box['width']/2;ty=box['y']+box['height']/2
    distance=float(tb.evaluate("(e)=>parseFloat(e.style.getPropertyValue('--_bw-slide-travel'))"))
    cdp=touch.new_cdp_session(tp)
    cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':tx,'y':ty}]})
    for i in range(1,9):cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':tx+distance*.95*i/8,'y':ty}]})
    cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    assert tb.get_attribute('data-phase')=='confirmed' and tp.locator('#log').inner_text()=='1 confirmation(s)'
    touch.close()
    # Registry's real, editable factory preview.
    reference=browser.new_page();reference.goto(url+'/component-reference.html#component=slide-confirm')
    rb=reference.frame_locator('iframe').get_by_role('button',name='Choose prompt');rb.wait_for()
    rb.press('Enter');rb.press('Enter');assert rb.get_attribute('data-phase')=='confirmed'
    reference.frame_locator('iframe').get_by_role('button',name='Reset').click();assert rb.get_attribute('data-phase')=='idle'
    reference.close()
    first.evaluate('(e)=>{e.click();e.click()}')
    target=os.getenv('SLIDE_CONFIRM_QA_DIR')
    if target:
        Path(target).mkdir(parents=True,exist_ok=True)
        page.screenshot(path=str(Path(target)/'slide-confirm.png'),full_page=True)
    assert not errors,errors
    print(f'PASS: real browser pointer, short/full drag, exactly once, reset, keyboard and AT activation, expiry, disabled/loading, reduced motion, 48/56px shape and {report} palette combinations')
    browser.close()
finally:
 server.shutdown()
