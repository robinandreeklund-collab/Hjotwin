"""Run with python -B temp91.py. Reuses an existing V33 server on 8745."""
import json, time, sys, os, subprocess, socket
from urllib.request import urlopen
from pathlib import Path
from bad29 import sensor
root=Path(__file__).resolve().parent
def active():
 try:
  with urlopen('http://127.0.0.1:8745/city98.html',timeout=3) as r:
   return b'city91app.js' in r.read()
 except OSError:return False
def poll():
 try:
  data=sensor(22)
  if data['temperature'] is None:raise ValueError('missing temperature')
  tmp=root/'vattern91.tmp'
  tmp.write_text(json.dumps(data,ensure_ascii=False),encoding='utf8')
  os.replace(tmp,root/'vattern91.json')
  print(data['fetchedAt'],data['temperature'],flush=True)
 except Exception as e:print(type(e).__name__,flush=True)
if __name__=='__main__':
 with socket.socket() as guard:
  guard.bind(('127.0.0.1',18791))
  if not active():
   server=subprocess.Popen([sys.executable,'-B','v33start.py','--no-browser'],cwd=root)
   for _ in range(25):
    if active():break
    time.sleep(.5)
  while active():
   poll()
   if '--once' in sys.argv:break
   time.sleep(300)
