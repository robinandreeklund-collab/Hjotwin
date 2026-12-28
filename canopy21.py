from read21 import *
i=(x>-790)&(x<-670)&(z>225)&(z<314)&(k==1)
P=np.stack([x[i],z[i]],1)
H=h[i]-dtm(P)
for b in sites.values():H[s.contains_xy(b.buffer(4.6),*P.T)]=0
trees=[]
for j in np.argsort(-H):
 if H[j]<7:continue
 a,b=P[j]
 if np.sum((np.hypot(*((P-P[j]).T))<3.6)&(H>5))<11:continue
 if a> -715 and b>275+(a+707)*(-1.23):continue
 trees.append([round(float(a),1),round(float(b),1),round(float(H[j]),1)])
 H[np.hypot(*((P-P[j]).T))<max(7,H[j]*.56)]=0
print(trees)
Path('studio/trees21b.json').write_text(json.dumps(trees))

