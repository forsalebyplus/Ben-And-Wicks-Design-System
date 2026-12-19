"""Actual Chromium acceptance and review screenshots of canonical CSS/factory."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
css=(root/'web/button.css').read_text()
js=(root/'web/button.js').read_text().replace('export function createButton','function createButton')
faces=['gold','emerald','ruby','sapphire','violet','white','black']
bezels=['gold','rose','chrome','bronze','nickel']
states=['rest','pressed','disabled','latch','focus','loading','hover']
qa=os.getenv('BUTTON_SHAPE_QA_DIR')
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or None,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1240,'height':920},device_scale_factor=1,reduced_motion='reduce')
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    def mount(extra=''):
        # Fresh document/global realm prevents repeated script declarations during captures.
        page.goto('about:blank')
        page.set_content(f'''<style>{css}
        *{{box-sizing:border-box}}body{{margin:0;background:#180f16;color:#f9e9d9;font:15px system-ui;padding:30px}}.matrix{{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:24px 12px;align-items:center}}.matrix .bw-control{{max-width:none;--bw-button-height:var(--sample-height)}}.header{{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#dfb78a;text-align:center}}.state{{grid-column:1/-1;color:#eabf93;font-weight:700;margin-top:4px}}h1{{margin:0 0 10px;font-size:26px}}p{{margin:0 0 24px;color:#c5ae9d}}{extra}</style><div id="mount"></div><script>{js}
        const $=id=>document.getElementById(id);
        const options=state=>({{rest:{{}},pressed:{{preview:'pressed'}},disabled:{{disabled:true}},latch:{{mode:'latch',selected:true}},focus:{{preview:'focused'}},loading:{{loading:true}},hover:{{}}}}[state]);
        const add=(parent,o,height,width)=>{{const c=createButton(o);if(height)c.element.style.height=height+'px';if(width){{c.element.style.width=width+'px';c.element.style.maxWidth='none'}}parent.append(c.element);return c}};
        const settle=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
        </script>''')
    mount('#mount{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}')
    size_cases=[48,56,70,100,140]
    # All seven faces, five bezels, both shapes and every state at two sizes.
    for height in [56,100]:
        result=page.evaluate('''async ({faces,bezels,states,height})=>{
          const mount=$('mount'),samples=[];
          for(const face of faces)for(const bezel of bezels)for(const state of states)for(const shape of ['pill','bubble']){
            const c=add(mount,{label:'OK',face,bezel,shape,...options(state)},height,240);
            samples.push({c,shape,state,face,bezel});
          }
          await settle();let failures=[];
          for(const {c,shape,state,face,bezel} of samples){
            const e=c.element,root=getComputedStyle(e),cap=getComputedStyle(e.querySelector('.bw-cap')),well=getComputedStyle(e.querySelector('.bw-well')),halo=getComputedStyle(e,'::before');
            const r=shape==='pill'?25:height*.26,eq=(x,y)=>Math.abs(parseFloat(x)-y)<.02;
            const expect=(condition,label)=>{if(!condition)failures.push({face,bezel,state,shape,label,got:[root.borderTopLeftRadius,well.borderTopLeftRadius,cap.borderTopLeftRadius,halo.borderTopLeftRadius]})};
            expect(e.getBoundingClientRect().height===height,'height');expect(eq(root.borderTopLeftRadius,r),'outer');expect(eq(well.borderTopLeftRadius,r-7),'well');expect(eq(cap.borderTopLeftRadius,r-9),'cap');expect(eq(halo.borderTopLeftRadius,r),'halo');
            expect(root.backgroundImage!=='none'&&cap.backgroundImage!=='none','materials');
            expect((state==='pressed'||state==='latch')?cap.transform!=='none':cap.transform==='none','cap movement');
            expect(e.disabled===(state==='disabled'||state==='loading'),'disabled/busy');
            if(state==='latch')expect(e.getAttribute('aria-pressed')==='true','latch');
            if(state==='loading')expect(e.getAttribute('aria-busy')==='true'&&!!e.querySelector('.bw-spin'),'loading');
            if(state==='focus'){expect(root.outlineStyle==='solid','focus outline');if(['white','black'].includes(face))expect(eq(getComputedStyle(e,'::after').borderTopLeftRadius,r+8),'neutral outer focus edge');}
            if(state==='disabled')expect(halo.opacity==='0','disabled glow');
          }
          samples.forEach(({c})=>c.destroy());return {count:samples.length,failures};
        }''',dict(faces=faces,bezels=bezels,states=states,height=height))
        assert not result['failures'],result['failures'][:5]
        print(f"PASS: {result['count']} material/state/shape samples at {height}px")
    # Scoped opt-in, explicit override/reset, resizing, and direct-style width extremes.
    result=page.evaluate('''async sizes=>{
      const scope=$('mount');scope.style.setProperty('--bw-button-bubble','1');
      const a=add(scope,{label:'Go'},56,600),b=add(scope,{label:'OK',shape:'pill'},56,80);
      await settle();const r=e=>parseFloat(getComputedStyle(e).borderTopLeftRadius),eq=(a,b)=>Math.abs(a-b)<.02;
      const checks=[eq(r(a.element),14.56),eq(r(b.element),25)];
      b.update({shape:undefined});checks.push(eq(r(b.element),14.56));
      scope.style.removeProperty('--bw-button-bubble');checks.push(eq(r(a.element),25),eq(r(b.element),25));
      a.update({shape:'bubble'});a.element.style.height='100px';await settle();checks.push(eq(r(a.element),26));
      for(const h of sizes){a.element.style.height=h+'px';await settle();checks.push(eq(r(a.element),h*.26))}
      const c=add(scope,{label:'A',shape:'bubble'},null,100);c.element.style.setProperty('--bw-button-height','56px');await settle();checks.push(eq(r(c.element),14.56));
      const raw=document.createElement('button');raw.className='bw-control';raw.dataset.shape='bubble';raw.style.setProperty('--bw-button-height','56px');scope.append(raw);checks.push(eq(r(raw),14.56));
      a.destroy();b.destroy();c.destroy();raw.remove();return checks;
    }''',size_cases)
    assert all(result),result
    # Real pointer/focus and controlled latch, not only static preview states.
    page.evaluate('''()=>{window.presses=0;window.c=add($('mount'),{shape:'bubble',label:'Go',onPress:()=>presses++},56,300);
      window.l=add($('mount'),{shape:'bubble',label:'Latch',mode:'latch',onChange:selected=>l.update({selected})},100,300)}''')
    btn=page.get_by_role('button',name='Go',exact=True);cap=btn.locator('.bw-cap')
    btn.hover();assert cap.evaluate("e=>getComputedStyle(e).transform")=='none'
    box=btn.bounding_box();page.mouse.move(box['x']+box['width']/2,box['y']+box['height']/2);page.mouse.down()
    assert cap.evaluate("e=>getComputedStyle(e).transform")!='none';assert btn.bounding_box()==box
    page.mouse.up();assert page.evaluate('presses')==1
    page.keyboard.press('Tab');page.keyboard.press('Shift+Tab');assert btn.evaluate("e=>e.matches(':focus-visible')")
    assert btn.evaluate("e=>getComputedStyle(e).outlineStyle")=='solid'
    latch=page.get_by_role('button',name='Latch',exact=True);latch.click();assert latch.get_attribute('aria-pressed')=='true';latch.click();assert latch.get_attribute('aria-pressed')=='false'
    page.evaluate('()=>{c.destroy();l.destroy()}')
    if qa:
        out=Path(qa);out.mkdir(parents=True,exist_ok=True)
        for height in [56,100]:
            mount()
            page.evaluate('''async height=>{
             const mount=$('mount'),h=document.createElement('h1');h.textContent='Mechanical button — '+height+' px';mount.append(h);
             const p=document.createElement('p');p.textContent='Pill (legacy 25 px) vs bubble ('+(height*.26).toFixed(2)+' px) · identical face and bezel materials';mount.append(p);
             const grid=document.createElement('div');grid.className='matrix';grid.style.setProperty('--sample-height',height+'px');mount.append(grid);
             const palette=[['gold','gold'],['violet','nickel'],['white','chrome']];
             for(const state of ['rest','pressed','disabled','latch','focus','loading']){
              const title=document.createElement('div');title.className='state';title.textContent=state==='latch'?'Latch selected':state==='focus'?'Focus visible':state[0].toUpperCase()+state.slice(1);grid.append(title);
              for(const [face,bezel] of palette)for(const shape of ['pill','bubble']){
               const cell=document.createElement('div');const head=document.createElement('div');head.className='header';head.style.marginBottom='10px';head.textContent=face+' · '+shape;cell.append(head);grid.append(cell);
               add(cell,{face,bezel,shape,label:'Ready',...options(state)});
              }
             }await settle();
            }''',height)
            page.screenshot(path=str(out/f'button-shapes-{height}.png'),full_page=True,animations='disabled')
    assert not errors,errors
    browser.close()
print('PASS: scoped inheritance, responsive height, short/wide geometry, pointer press, focus, latch; screenshot matrix generated when requested')
