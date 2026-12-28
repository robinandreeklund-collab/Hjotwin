import geo,json
from pathlib import Path
from living18 import s as sh
P=Path(__file__).parent
f=geo.load_features()
bounds=sh.box(-2200,-1450,650,1520)
out=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2200 -1450 2850 2970"><path fill="#eee9dc" d="M-2200 -1450h2850v2970h-2850z"/>']
def layer(items,color,width=0):
 paths=[]
 for q in items:
  a=[(x-724.7152,-y-320.284) for x,y in q[-1]]
  if len(a)<(2 if width else 3):continue
  p=sh.LineString(a) if width else sh.Polygon(a)
  if not p.intersects(bounds):continue
  a=p.simplify(.65)
  if a.is_empty:continue
  points=a.coords if width else a.exterior.coords
  paths.append('M'+' '.join(f'{x:.1f},{y:.1f}' for x,y in points)+('' if width else 'Z'))
 style=f'fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"' if width else f'fill="{color}"'
 out.append('<path '+style+' d="'+' '.join(paths)+'"/>')
for k,c in [('forest','#bdcdb4'),('park','#c9d8bd'),('sand','#f3dfb2'),('water','#99bfc2')]:layer(f['areas'][k],c)
d=json.loads((P/'osm_hjo.json').read_bytes())['elements']
layer([(geo.geom(x['geometry']),)for x in d if 'geometry' in x and x['id'] in [24761538,885939400,885939399]],'#88b5be',7)
layer(f['piers_area'],'#e2dac6')
layer(f['piers_line'],'#e2dac6',4)
layer(f['paths'],'#fffdf5',2.2)
layer(f['roads'],'#faf9f2',6.5)
layer(f['areas']['square'],'#e2d4b8')
layer(f['buildings'],'#ccb8a4')
out.append('</svg>')
(P/'studio/map34.svg').write_text(''.join(out),encoding='utf8')

