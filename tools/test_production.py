from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1000,'height':1000})
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'production.html').read_text())
 state=lambda:json.loads(page.locator('#state').inner_text())
 assert len(state()['channels'])==4
 page.get_by_role('button',name='Music mute',exact=True).click()
 assert state()['channels'][0]['muted']
 page.get_by_role('button',name='Voice solo',exact=True).click()
 assert state()['channels'][2]['solo']
 pan=page.get_by_role('slider',name='Music pan',exact=True)
 assert page.locator('#mixer .bw-rotary[data-origin=center]').count()==4
 assert page.locator('#mixer .bw-fader').count()==5
 assert pan.get_attribute('aria-valuetext')=='Centre'
 def bounds():
  return page.locator('#pan-demo .bw-rotary').evaluate("(e)=>[e.style.getPropertyValue('--rotary-fill-start'),e.style.getPropertyValue('--rotary-fill-end'),e.querySelector('.bw-rotary-arc').getAttribute('d')]")
 near=page.get_by_role('slider',name='Balance pan',exact=True)
 assert bounds()[:2]==['49.5%','50%']
 assert near.get_attribute('aria-valuetext')=='1 left'
 assert bounds()[2]
 page.locator('#pan-zero').click()
 assert bounds()==['50%','50%','']
 assert near.get_attribute('aria-valuetext')=='Centre'
 page.locator('#pan-right').click()
 assert bounds()[:2]==['50%','60%']
 assert near.get_attribute('aria-valuetext')=='20 right'
 near.press('Delete')
 assert near.input_value()=='0'
 near.press('ArrowLeft');assert near.input_value()=='-1'
 near.press('ArrowRight');assert near.input_value()=='0'
 near.press('Home');assert near.input_value()=='-100'
 near.press('PageUp');assert int(near.input_value())>-100
 near.press('PageDown');assert int(near.input_value())==-100
 near.press('End');assert near.input_value()=='100'
 page.locator('#pan-demo .bw-dial').dblclick()
 assert near.input_value()=='0'
 page.emulate_media(reduced_motion='reduce')
 near.press('End');near.press('Delete')
 assert near.input_value()=='0'
 assert page.locator('#pan-demo .bw-rotary-arc').evaluate("(e)=>getComputedStyle(e).transitionDuration")=='0s'
 # Drag a tiny amount inside the pointer detent, then beyond it.
 dial=page.locator('#pan-demo .bw-dial');box=dial.bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
 page.mouse.move(x,y);page.mouse.down();page.mouse.move(x,y-1);page.mouse.up()
 assert near.input_value()=='0'
 page.mouse.move(x,y);page.mouse.down();page.mouse.move(x,y-15);page.mouse.up()
 assert int(near.input_value())>2
 pan.focus();pan.press('End')
 assert state()['channels'][0]['pan']==100
 page.get_by_role('button',name='Output mode: Mono',exact=True).click()
 assert state()['mode']=='Mono'
 page.locator('#play').click()
 assert page.locator('#status').inner_text()=='Simulating'
 page.locator('#play').click()
 assert page.locator('#status').inner_text()=='Simulation paused'
 # Verify legacy API and default visual path with the embedded canonical factory.
 assert page.evaluate("()=>{const c=createRotary();return c.element.dataset.originTrack==='false'&&!c.element.querySelector('.bw-rotary-arc')&&typeof c.setValue==='function'&&c.getValue()===0}")
 # Simulate two touch pointer releases with capture loss between them.
 page.evaluate("()=>{panDemo.setValue(40);const d=panDemo.element.querySelector('.bw-dial');d.setPointerCapture=()=>{};for(let i=0;i<2;i++){for(const type of ['pointerdown','pointerup','lostpointercapture'])d.dispatchEvent(new PointerEvent(type,{pointerId:i+1,pointerType:'touch',isPrimary:true,button:0,clientX:30,clientY:30,bubbles:true}))}}")
 assert near.input_value()=='0'
 assert not errors,errors
 b.close()
 print('PASS: production control states and simulation')
