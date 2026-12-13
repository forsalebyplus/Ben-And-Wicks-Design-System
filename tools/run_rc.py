#!/usr/bin/env python3
"""Execute repository QA and report real results; never marks native/device gates passed."""
import argparse,json,subprocess,sys,os
from pathlib import Path
root=Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser();p.add_argument('--pure-only',action='store_true');p.add_argument('--output',default='rc-test-results.json');args=p.parse_args()
commands=[['node','tools/generate_core.mjs','--check'],['node','tools/generate_native_tokens.mjs','--check']]
commands += [['node',str(x.relative_to(root))] for x in sorted((root/'tools').glob('test_*.mjs'))]
if not args.pure_only: commands += [[sys.executable,str(x.relative_to(root))] for x in sorted((root/'tools').glob('test_*.py'))]
results=[]
for cmd in commands:
 print('RUN',' '.join(cmd),flush=True)
 try:
  r=subprocess.run(cmd,cwd=root,capture_output=True,text=True,timeout=180)
  results.append({'command':cmd,'exit_code':r.returncode,'stdout':r.stdout,'stderr':r.stderr})
 except (OSError,subprocess.TimeoutExpired) as e:
  results.append({'command':cmd,'exit_code':-1,'stderr':str(e)})
 print('PASS' if results[-1]['exit_code']==0 else 'FAIL',flush=True)
report={'suite':'pure-only' if args.pure_only else 'pure+browser','results':results,'native_device_validation':'not run by this script','production_release':'not determined'}
Path(args.output).write_text(json.dumps(report,indent=2))
sys.exit(0 if all(r['exit_code']==0 for r in results) else 1)
