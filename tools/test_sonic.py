from pathlib import Path
from playwright.sync_api import sync_playwright
import os,io,wave,struct,math
root=Path(__file__).resolve().parents[1]
buf=io.BytesIO()
with wave.open(buf,'wb') as w:
 w.setnchannels(1);w.setsampwidth(2);w.setframerate(16000)
 w.writeframes(b''.join(struct.pack('<h',int(1000*math.sin(i*2*math.pi*440/16000))) for i in range(16000)))
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox','--mute-audio'])
 page=b.new_page()
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'sonic.html').read_text())
 page.locator('#unlock').click()
 page.locator('#files').set_input_files({'name':'test.wav','mimeType':'audio/wav','buffer':buf.getvalue()})
 page.get_by_role('button',name='Preview',exact=True).wait_for()
 page.get_by_role('button',name='Preview',exact=True).click()
 assert 'Previewing' in page.locator('#status').inner_text()
 page.locator('#stop').click()
 assert page.locator('#status').inner_text()=='Stopped all previews'
 assert not errors,errors
 b.close()
 print('PASS: local decode, preview and stop')
