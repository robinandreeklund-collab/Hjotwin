from pathlib import Path
import sys
P=Path(__file__).parent
sys.path[:0]=[str(P/'terrain-tools'),str(P/'tools')]
import numpy as np,shapely as s,sqlite3,json,laspy,hashlib
from pyproj import Transformer
import geo
from hojd15 import project,sample
D=P/'geodata16'
downloads=Path.home()/'Downloads'
m=json.loads((P/'studio/seaside16.json').read_bytes())
a,b=m['dock']['o'];c,d=m['dock']['u']
back=Transformer.from_crs(3006,4326,always_xy=True)
def local(x,z):return [(x-a)*c+(z-b)*d,(z-b)*c-(x-a)*d]
def world(x,z):return [a+c*x-d*z,b+d*x+c*z]
def fromtm(e,n):
 lon,lat=back.transform(e,n)
 return local((lon-geo.LON0)*geo.MX-724.7152,(geo.LAT0-lat)*geo.MY-320.284)
def readpoly(wkb):
 offset=8+[0,32,48,48,64][(wkb[3]>>1)&7]
 return s.transform(s.from_wkb(wkb[offset:]),lambda xy:np.stack(fromtm(*xy.T),axis=1))
def footprints():
 db=sqlite3.connect('file:'+str(D/'byggnad_kn1497.gpkg')+'?mode=ro',uri=True)
 for fid,g,name,typ in db.execute('select fid,geometri,byggnadsnamn1,andamal1 from byggnad where fid in (select id from rtree_byggnad_geometri where minx<458800 and maxx>458100 and miny<6463000 and maxy>6462350)'):
  yield fid,readpoly(g),name,typ
def check(kind):
 for q in json.loads((D/(kind+'.json')).read_bytes())['features'][:6]:
  info=q['assets']['data'];fn=downloads/info['href'].split('/')[-1]
  if not fn.exists():continue
  assert fn.stat().st_size==info['file:size']
  if info.get('file:checksum','').startswith('1220'):
   with fn.open('rb') as src:assert hashlib.file_digest(src,'sha256').hexdigest()==info['file:checksum'][4:]
  yield fn
def scan():
 cache=D/'central18.npz'
 if not cache.exists():
  arrays=[]
  for fn in check('laser'):
   with laspy.open(fn) as ds:
    for pts in ds.chunk_iterator(500000):
     e,n=np.asarray(pts.x),np.asarray(pts.y)
     i=(e>458100)&(e<458850)&(n>6462250)&(n<6463000)
     if not i.any():continue
     x,z=fromtm(e[i],n[i])
     arrays.append(np.array([x,z,np.asarray(pts.z)[i],np.asarray(pts.classification)[i]],dtype='f'))
  np.savez_compressed(cache,data=np.concatenate(arrays,axis=1))
 return np.load(cache)['data']
if __name__=='__main__':
 for fid,poly,name,typ in footprints():
  if poly.intersects(s.box(9,161,53,210)):print(fid,name,typ,s.to_wkt(poly,rounding_precision=2)[:550])
 x,z,h,k=scan()
 print(len(h))
 for u in range(16,47,3):
  print(u,*[round(float(np.percentile(v,80)),1) if len(v:=h[(x>u)&(x<u+3)&(z>w)&(z<w+3)]) else '-' for w in range(166,208,3)])
 for fn in check('orto'):print(fn.name)
