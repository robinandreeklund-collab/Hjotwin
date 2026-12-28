from pathlib import Path
import urllib.request as req,json
from collections import Counter
import geo
P=Path(__file__).parent/'geodata16'
P.mkdir(exist_ok=True)
def search(name,api,layer=''):
 url=f'https://api.lantmateriet.se/stac-{api}/v1/search?bbox={geo.W},{geo.S},{geo.E},{geo.N}&limit=100'+('&collections='+layer if layer else '')
 file=P/(name+'.json')
 if not file.exists():
  raw=req.urlopen(url,timeout=25).read()
  value=json.loads(raw)
  if 'features' not in value:raise ValueError('Not a collection')
  file.write_bytes(raw)
 d=json.loads(file.read_bytes())
 return d
if __name__=='__main__':
 for name,api,layer in [('laser','hojd','dsm-skoglig-copc'),('orto','bild','')]:
  data=search(name,api,layer)
  print(name,len(data['features']),data.get('numberMatched'),[l['rel'] for l in data['links']],Counter(i['collection'] for i in data['features']))
  for q in data['features'][:1]:
   print(q['id'],str(q['properties'])[:300],list(q['assets']))
   for k,v in list(q['assets'].items())[:2]:print(k,v.get('file:size'),v.get('proj:bbox'),v.get('proj:shape'),v.get('href'))
