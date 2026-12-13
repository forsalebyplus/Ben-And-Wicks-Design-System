"""Render native transparent layers from canonical CSS. Requires playwright + Chromium."""
from pathlib import Path
import json, os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]; css=(root/'web/button.css').read_text(); tokens=json.loads((root/'tokens.json').read_text()); out=root/'native/assets'; out.mkdir(exist_ok=True)
base='body{margin:0;background:transparent}.bw-control{position:absolute;left:48px;top:48px;width:430px;max-width:none;height:70px}.bw-control:before,.bw-cap:before{animation:none!important;opacity:1}.bw-cap{transition:none!important}'
variants={'housing':'.bw-control:before,.bw-cap{display:none}', 'cap':'.bw-control{background:none;box-shadow:none}.bw-control:before,.bw-well,.bw-cap:before{display:none}', 'cap-pressed':'.bw-control{background:none;box-shadow:none}.bw-control:before,.bw-well,.bw-cap:before{display:none}.bw-cap{filter:brightness(.75);box-shadow:inset 0 4px 9px #0009,inset 0 -1px 2px var(--f4)}', 'light':'.bw-control{background:none;box-shadow:none}.bw-control:before,.bw-well{display:none}.bw-cap{background:none;box-shadow:none}', 'halo':'.bw-control{background:none;box-shadow:none}.bw-well,.bw-cap{display:none}'}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox']); page=b.new_page(viewport={'width':526,'height':166},device_scale_factor=3)
 for key,items in [('bezel',tokens['bezel']),('face',tokens['face'])]:
  for name in items:
   for typ in (['housing'] if key=='bezel' else ['cap','cap-pressed','light','halo']):
    face=name if key=='face' else 'gold'; bezel=name if key=='bezel' else 'gold'
    page.set_content(f'<style>{css}{base}{variants[typ]}</style><button class="bw-control" data-face="{face}" data-bezel="{bezel}"><span class="bw-well"></span><span class="bw-cap"></span></button>');page.screenshot(path=str(out/f'{typ}-{name}.png'),omit_background=True)
 b.close()
