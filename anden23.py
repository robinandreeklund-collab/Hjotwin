from river20 import *
p=next(p for f,p,n,t in footprints()if f==1996).geoms[0]
o=np.array([241.56,222.36]);a=np.array([[-.993714,.11195],[-.11195,-.993714]])
def conv(g):return s.transform(g,lambda xy:(xy-o)@a)
if __name__=='__main__':
 print(((np.array(p.exterior.coords)-o)@a).round(2))
 print([(q['tags']['highway'],((np.array(local(*path(q).T)).T-o)@a).round(1).tolist()[:10])for q in e if 'highway'in q.get('tags',{}) and len(path(q))>1 and s.LineString(np.stack(local(*path(q).T),1)).distance(p)<8][:4])
 print([(f,s.to_wkt(conv(v).simplify(.3),rounding_precision=1)[:145]) for f,v,n,t in footprints() if v.distance(p)<3])
 x,z,h,k=scan();u,v=((np.stack([x,z],1)-o)@a).T
 for j in np.arange(0,-12,-1):
  print(j,' '.join('%.1f'%np.percentile(b,58)if len(b:=h[(u>i)&(u<i+3)&(v>j-1)&(v<j)]-88.74)else '-'for i in range(0,24,3)))
