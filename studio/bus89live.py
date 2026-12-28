"""Local read-only feed for Västtrafik Planera Resa v4. No credentials in the web client."""
import json,os,base64,time,datetime as dt
from pathlib import Path
from urllib.request import Request,urlopen
from urllib.parse import urlencode,urlparse
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError
def get(url,auth,payload=None):
 if urlparse(url).scheme!='https' or not (urlparse(url).hostname or '').endswith('.vasttrafik.se'):raise ValueError('Västtrafik HTTPS required')
 req=Request(url,data=payload,headers={'Accept':'application/json','Authorization':auth})
 with urlopen(req,timeout=10) as r:return json.load(r)
def event(row,out):
 j=row.get('serviceJourney') or {}
 line=j.get('line') or row.get('line') or {}
 s=str(line.get('shortName') or line.get('designation') or line.get('name') or '')
 if s not in ('402','406','415'):return
 p=row.get('realtimeStopPoint') or row.get('stopPoint') or {}
 if p.get('platform')=='X':return
 a=dt.datetime.fromisoformat(row['plannedTime'])
 if a.tzinfo is None:return
 try:h=a.astimezone(ZoneInfo('Europe/Stockholm'))
 except ZoneInfoNotFoundError:h=a.astimezone()
 b=row.get('estimatedTime')
 delta=int(dt.datetime.fromisoformat(b).timestamp()-a.timestamp()) if b else None
 return dict(date=h.date().isoformat(),time=h.strftime('%H:%M'),out=out,n=int(s),platform=p.get('platform'),cancel=bool(row.get('isCancelled') or row.get('isPartCancelled') and row.get('isCancelledAtStopPoint')),delta=delta)
def run():
 key=os.getenv('VT_CLIENT_ID');secret=os.getenv('VT_CLIENT_SECRET')
 if not(key and secret):return False
 api=os.environ.get('VT_API','https://ext-api.vasttrafik.se/pr/v4').rstrip('/')
 token_url=os.environ.get('VT_TOKEN_URL','https://ext-api.vasttrafik.se/token')
 until=0;gid=None
 while True:
  try:
   if time.time()>until:
    body=get(token_url,'Basic '+base64.b64encode((key+':'+secret).encode()).decode(),b'grant_type=client_credentials')
    token='Bearer '+body['access_token'];until=time.time()+max(30,int(body.get('expires_in',300))-45)
   if not gid:
    loc=get(api+'/locations/by-text?'+urlencode({'q':'Hjo busstation','types':'stoparea'}),token)
    gid=next(v['gid'] for v in loc['results'] if v.get('name','').lower().split(',')[0]=='hjo busstation' and str(v.get('gid','')).startswith('9021'))
   events=[]
   for mode in ['departures','arrivals']:
    answer=get(api+'/stop-areas/'+str(gid)+'/'+mode+'?timeSpanInMinutes=90&limit=50',token)
    for row in answer['results']:
     e=event(row,mode=='departures')
     if e:events.append(e)
   f=Path(__file__).with_name('bus89live.json')
   tmp=f.with_suffix('.tmp');tmp.write_text(json.dumps({'at':int(time.time()*1000),'events':events}),encoding='utf-8');tmp.replace(f)
  except Exception as err:
   print('Västtrafik svarade inte:',type(err).__name__,getattr(err,'code',''),flush=True)
   if getattr(err,'code',0)==401:until=0
   time.sleep(45)
  time.sleep(30)
if __name__=='__main__':
 if run() is False:print('Tidtabellsläge. VT_CLIENT_ID och VT_CLIENT_SECRET saknas.')

