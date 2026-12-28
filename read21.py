exec(open('viewriver20.py',encoding='utf-8-sig').read().split('view(-238')[0])
sites={f:s.from_wkt(w) for f,n,t,w in json.loads((D/'schools21.json').read_bytes())if n=='Guldkroksskolan' or f==9436}
x,z,h,k=np.load(D/'corridor20.npz')['data']
if __name__=='__main__':
 view(-970,155,-625,375,.325,'campus21')
 for f,g in sites.items():
  g=max(g.geoms,key=lambda q:q.area) if hasattr(g,'geoms')else g
  p=np.array(g.simplify(.65).exterior.coords)
  y=h[s.contains_xy(g.buffer(-.4),x,z)]
  print(f,round(g.area),np.round(np.percentile(dtm(p),[10,50,90]),1),np.round(np.percentile(y,[20,50,95]),1)if y.size else '',p.round().astype(int).tolist()[:24])

