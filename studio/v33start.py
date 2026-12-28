from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
import webbrowser,os,sys,threading,subprocess,time,json,datetime as dt
from pathlib import Path
from urllib.request import urlopen
from datafeed29 import watch
from homes33 import monitor
os.chdir(Path(__file__).parent)
host='127.0.0.1:8745'
url='http://'+host+'/city96.html'
cache={}
gate=threading.Lock()
last=-100
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def reply(self,status,data):
  body=json.dumps(data,ensure_ascii=False).encode()
  self.send_response(status)
  self.send_header('Content-Type','application/json; charset=utf-8')
  self.send_header('Cache-Control','no-store')
  self.send_header('Content-Length',str(len(body)))
  self.end_headers();self.wfile.write(body)
 def do_POST(self):
  global last
  if self.path!='/times32' or self.headers.get('Host')!=host or self.headers.get('Origin')!='http://'+host or self.headers.get('Content-Type')!='application/json':return self.reply(403,{})
  try:
   n=int(self.headers.get('Content-Length',0))
   if not 0<n<130:raise ValueError()
   params=json.loads(self.rfile.read(n))
   day=dt.date.fromisoformat(params['date']);hour=params['hour']
   if type(hour)!=int or not 6<=hour<=22 or not 0<=(day-dt.date.today()).days<=30 or dt.datetime.combine(day,dt.time(hour))<=dt.datetime.now():raise ValueError()
  except (ValueError,TypeError,KeyError):return self.reply(400,{'error':'Välj en kommande timme inom 30 dagar.'})
  key=(day,hour)
  if not gate.acquire(False):return self.reply(429,{'error':'En sökning pågår. Försök igen om en stund.'})
  try:
   current=time.monotonic()
   if key in cache and current-cache[key][0]<300:return self.reply(200,cache[key][1])
   if current-last<10:return self.reply(429,{'error':'Vänta tio sekunder mellan sökningarna.'})
   last=current
   result=subprocess.run(['node','rbok32.cjs',day.isoformat(),str(hour)],capture_output=True,timeout=50,creationflags=getattr(subprocess,'CREATE_NO_WINDOW',0))
   if result.returncode:raise ValueError()
   data=json.loads(result.stdout)
   cache[key]=(time.monotonic(),data)
   return self.reply(200,data)
  except (ValueError,OSError,subprocess.TimeoutExpired):
   return self.reply(503,{'error':'Rbok kunde inte bekräfta urvalet. Kontrollera direkt hos Rbok.'})
  finally:gate.release()
try:server=ThreadingHTTPServer(('127.0.0.1',8745),Handler)
except OSError:
 if b'Hjo' not in urlopen(url,timeout=2).read(800):raise
 webbrowser.open(url)
else:
 threading.Thread(target=watch,daemon=True).start()
 from temp91 import poll
 def temperature():
  while True:
   poll()
   time.sleep(300)
 threading.Thread(target=temperature,daemon=True).start()
 threading.Thread(target=monitor,daemon=True).start()
 if '--no-browser' not in sys.argv:webbrowser.open(url)
 server.serve_forever()
