import datetime as dt, json, time, urllib.request, re, os
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from bad29 import fetch_baths
root=Path(__file__).parent
def now():return dt.datetime.now(dt.timezone.utc).isoformat(timespec='seconds')
def read(url):
 with urllib.request.urlopen(url,timeout=14) as r:return r.read().decode('utf-8-sig')
def get(url):return json.loads(read(url))
def save(name,d):
 p=root/name
 tmp=p.with_suffix('.%s.tmp'%os.getpid())
 tmp.write_text(json.dumps(d,ensure_ascii=False,allow_nan=False),encoding='utf8')
 tmp.replace(p)
def load(name):
 try:return json.loads((root/name).read_text(encoding='utf8'))
 except (ValueError,OSError):return {}
def forecast():
 url='https://opendata-download-metfcst.smhi.se/api/category/snow1g/version/1/geotype/point/lon/14.2895/lat/58.303/data.json'
 d=get(url)
 rows=[]
 for t in d['timeSeries'][:15]:
  x=t['data']
  row={k:x[k] for k in ('air_temperature','wind_from_direction','wind_speed','cloud_area_fraction','precipitation_amount_mean_deterministic','symbol_code','relative_humidity')}
  if all(isinstance(v,(int,float)) for v in row.values()) and -60<row['air_temperature']<55 and 0<=row['cloud_area_fraction']<=8 and 0<=row['wind_speed']<85 and 0<=row['wind_from_direction']<=360:
   rows.append(dict(time=t['time'],**row))
 if not rows:raise ValueError('Prognos saknas')
 return dict(rows=rows,created=d['createdTime'],url=url)
def station(p):
 id,period=(84180,'latest-months') if p==5 else (84050,'latest-day')
 url=f'https://opendata-download-metobs.smhi.se/api/version/latest/parameter/{p}/station/{id}/period/{period}/data.json'
 d=get(url)
 v=d['value'][-1]
 n=float(v['value'])
 lo,hi={1:(-65,55),3:(0,360),4:(0,85),5:(0,500),6:(0,100),7:(0,250)}[p]
 if not lo<=n<=hi:raise ValueError('Ogiltigt värde')
 return dict(value=n,date=v.get('date') or v['to'],quality=v['quality'],url=url)
def lake():
 url='https://opendata-download-hydroobs.smhi.se/api/version/1.0/parameter/3/station/154/period/corrected-archive/data.csv'
 lines=read(url).splitlines()
 if 'Vattenstånd;cm' not in lines:raise ValueError('Enhet')
 rows=[r.split(';')[:3] for r in lines[-100:] if re.match(r'^\d{4}-\d\d-\d\d;\d{4};[GOY];',r)]
 if not rows or not 8000<int(rows[-1][1])<9500:raise ValueError('Vattenstånd')
 return dict(rows=rows[-31:],url=url)
def people():
 url='https://api.kolada.se/v3/data/kpi/N01951/municipality/1497'
 rows=get(url)['values']
 return max([dict(year=x['period'],value=int(v['value']),url=url) for x in rows for v in x['values'] if v['gender']=='T' and not v['isdeleted'] and v.get('value')],key=lambda x:x['year'])
def baths():
 old=load('bad29.json')
 d=fetch_baths()
 for k in ['sites','sensors']:
  fresh={x['name']:x for x in d[k]}
  d[k]=list(({x['name']:x for x in old.get(k,[])}|fresh).values())
 save('bad29.json',d)
def refresh(full=False):
 d=load('town29.json')
 jobs={'forecast':forecast,**{str(p):lambda p=p:station(p) for p in (1,3,4,5,6,7)}}
 if full:jobs.update(lake=lake,people=people,baths=baths)
 with ThreadPoolExecutor(5) as pool:
  for key,f in [(k,pool.submit(fn)) for k,fn in jobs.items()]:
   try:
    record=f.result()
    if record:d[key]=dict(fetchedAt=now(),**record)
   except Exception as e:print(key,str(e),flush=True)
 save('town29.json',d)
 print(now(),list(d),flush=True)
def watch():
 i=0
 while True:
  try:refresh(i%12==0)
  except Exception as e:print(e,flush=True)
  time.sleep(1200)
  i+=1
if __name__=='__main__':refresh(True)
