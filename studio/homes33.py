"""Local read-only feed. Only public sale facts, no photographs or contact data."""
from html.parser import HTMLParser
import sys
sys.path.append(str(__import__('pathlib').Path(__file__).resolve().parent.parent))
try:
 from homesGeo33 import enrich
except (ImportError,OSError, __import__("sqlite3").OperationalError):
 def enrich(rows):return None
import re, json, time, datetime as dt, hashlib
from pathlib import Path
from urllib.parse import urljoin
from datafeed29 import read,save,load,now
import broker33,extra33
MAG='https://magnussonmakleri.se/till-salu/'
MODEL='https://magnussonmakleri.se/objekt/obj5nwt65q39lzvr833v4/'
def number(n):
 try:
  f=float(n.replace(',','.'))
  if 0<f<1e10:return int(f) if f.is_integer() else f
 except (TypeError,AttributeError,ValueError):pass
class Cards(HTMLParser):
 def __init__(self):
  super().__init__();self.seen=0;self.cards=[];self.card=None
 def handle_starttag(self,t,attrs):
  if t!='article':return
  a=dict(attrs)
  if not a.get('data-municipality') or not a.get('data-type'):return
  self.seen+=1
  if a['data-municipality'].casefold()=='hjo' and a['data-type'] in ('houses','cottages'):
   self.card=a;self.words=[]
 def handle_data(self,d):
  if self.card:self.words.append(d)
 def handle_endtag(self,t):
  if t!='article' or not self.card:return
  a=self.card;self.card=None
  if re.search('snart till salu|kommande|såld|slutpris', ' '.join(self.words),re.I):return
  addr=[s.strip() for s in re.split(r' [–-] ',a['data-title'])]
  if not re.fullmatch('/objekt/[a-zA-Z0-9_-]+/',a['data-url']):raise ValueError('Objektlänk')
  item=dict(address=addr[0],locality=addr[1] if len(addr)>2 else 'Hjo',price=number(a.get('data-price')),rooms=number(a.get('data-rooms')),area=number(a.get('data-livingspace')),broker='Magnusson Mäkleri',url=urljoin(MAG,a['data-url']),kind='Villa' if a['data-type']=='houses' else 'Fritidshus')
  if item['url']==MODEL and item['address']=='Klämmesbovägen 2':
   item.update(year=1929,lot=1249,model='8347',lat=58.3031763849,lon=14.0983607469)
  self.cards.append(item)
def magnusson():
 d=Cards();d.feed(read(MAG))
 if d.seen<1:raise ValueError('Listformat')
 return d.cards
feeds={'Boatlas':(extra33.SOURCE,extra33.fetch),'Magnusson Mäkleri':(MAG,magnusson),'HusmanHagberg':(broker33.SOURCE,broker33.fetch)}
def update(old,feeds=feeds):
 stamp=now();events=old.get('events',[]);sources={};entries=[]
 for name,(url,get) in feeds.items():
  prev={x['url']:x for x in old.get('items',[]) if x['source']==name}
  src=old.get('sources',{}).get(name,{})
  try:
   rows=get()
   if not isinstance(rows,list) or any(not row.get('address') or not row['url'].startswith('https://')for row in rows):raise ValueError()
   rows={a['url']:a for a in rows}
  except Exception:
   sources[name]=dict(src,url=url,error=True);entries.extend(prev.values());continue
  sources[name]=dict(url=url,count=len(rows),checked=stamp,error=False)
  for link,row in rows.items():
   before=prev.get(link,{})
   row.update(id=hashlib.sha256(link.encode()).hexdigest()[:16],source=name,first=before.get('first',stamp))
   entries.append(row)
   if not src.get('checked'):continue
   if not before or before['price']!=row['price']:
    events.insert(0,dict(time=stamp,type='price' if before else 'new',item=row,previous=before.get('price')))
  for link in prev.keys()-rows.keys():
   events.insert(0,dict(time=stamp,type='gone',item=prev[link]))
 return dict(checked=stamp,items=entries,sources=sources,events=events[:200])
def refresh():
 d=update(load('homes33.json'));enrich(d['items']);save('homes33.json',d);print(d['sources'],flush=True)
def monitor():
 while True:
  try:
   age=time.time()-dt.datetime.fromisoformat(load('homes33.json').get('checked','1970-01-01')).timestamp()
   if age>=21600:refresh()
  except Exception as e:print(e,flush=True)
  time.sleep(300)
if __name__=='__main__':refresh()

