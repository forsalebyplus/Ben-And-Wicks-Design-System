"""Run the full white/black visual state matrix with actual canonical CSS.
Optional BUTTON_QA_DIR saves PNG screenshots of each named state for human review.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os
root=Path(__file__).resolve().parents[1]
states={'default':'momentary','focused':'momentary','pressed':'momentary','latchOff':'latch','latchOn':'latch','switchOff':'switch','switchOn':'switch','disabled':'momentary','loading':'momentary','noGlow':'momentary'}
faces=['white','black'];bezels=['gold','rose','chrome','bronze','nickel']
qa_dir=os.environ.get('BUTTON_QA_DIR')
if qa_dir: Path(qa_dir).mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1140,'height':950},reduced_motion='reduce')
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'index.html').read_text())
 matrix=page.locator('#neutralReview');expect(matrix.locator('.bw-control')).to_have_count(10)
 assert page.locator('#face option').all_text_contents()==['Gold','Emerald','Ruby','Sapphire','Violet','White','Black']
 dimensions={}
 for state,mode in states.items():
  page.locator('#neutralState').select_option(state)
  for bezel in bezels:
   for face in faces:
    control=matrix.locator(f'.bw-control[data-face="{face}"][data-bezel="{bezel}"]');cap=control.locator('.bw-cap')
    expect(control).to_have_attribute('data-mode',mode)
    style=control.evaluate("e=>{const c=e.querySelector('.bw-cap'),s=getComputedStyle(c),r=e.getBoundingClientRect(),root=getComputedStyle(e);return {width:r.width,height:r.height,bg:s.backgroundImage,ink:s.color,transform:s.transform,rootBg:root.backgroundImage,opacity:root.opacity,focus:root.outlineStyle,focusEdge:getComputedStyle(e,'::after').content,glow:getComputedStyle(e,'::before').opacity,capLight:getComputedStyle(c,'::before').animationName}}")
    key=(face,bezel)
    if state=='default':dimensions[key]=(style['width'],style['height'],style['rootBg'])
    assert dimensions[key]==(style['width'],style['height'],style['rootBg'])
    assert style['height']==70 and style['bg']!='none' and style['rootBg']!='none'
    expected='rgb(20, 23, 27)' if face=='white' else 'rgb(249, 248, 245)'
    assert style['ink']==('rgb(255, 240, 203)' if state=='switchOff' else expected)
    if state in ['pressed','latchOn']:
     assert '0.9' in style['transform'],(state,face,bezel,style)
    else: assert style['transform']=='none'
    if state=='focused':assert style['focus']=='solid' and style['focusEdge']=='""'
    if state=='latchOn':expect(control).to_have_attribute('aria-pressed','true')
    if state=='latchOff':expect(control).to_have_attribute('aria-pressed','false')
    if state=='switchOff':expect(control).to_have_attribute('aria-checked','false')
    if state=='switchOn':expect(control).to_have_attribute('aria-checked','true')
    if state=='disabled':expect(control).to_be_disabled();assert float(style['opacity'])<1
    if state=='loading':expect(control).to_be_disabled();expect(control).to_have_attribute('aria-busy','true');expect(control.locator('.bw-spin')).to_have_count(1)
    if state=='noGlow':assert style['glow']=='0'
  if qa_dir:matrix.screenshot(path=str(Path(qa_dir)/(state+'.png')))
 # Interactive behavior with both new faces, all bezels. Callback/state changes use actual lab component.
 demo=page.locator('#demo .bw-control')
 for face in faces:
  page.locator('#face').select_option(face)
  for bezel in bezels:
   page.locator('#bezel').select_option(bezel)
   page.locator('#mode').select_option('momentary');demo.click();expect(page.locator('#status')).to_contain_text('Action fired')
   page.locator('#mode').select_option('latch');page.locator('#selected').uncheck();demo.click();expect(demo).to_have_attribute('aria-pressed','true');demo.click();expect(demo).to_have_attribute('aria-pressed','false')
   page.locator('#mode').select_option('switch');demo.click();expect(demo).to_have_attribute('aria-checked','true');page.locator('#loading').check();expect(demo).to_be_disabled();page.locator('#loading').uncheck();demo.click();expect(demo).to_have_attribute('aria-checked','false')
 page.set_viewport_size({'width':360,'height':850});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
 assert not errors,errors;b.close()
print('PASS: 100 real-render neutral face/bezel/state samples and interactive mode checks; screenshots only if BUTTON_QA_DIR is set')
