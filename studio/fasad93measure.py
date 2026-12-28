exec(open("fasad93scan.py",encoding="utf-8-sig").read().split("for fid,wkb")[0])
def uv(x,z):
 return (x-601.58)*.999831-(z-204.53)*.01849,(x-601.58)*.01849+(z-204.53)*.999831
a,b=uv(X,Z)
for z in range(-10,41):
 print(str(z).rjust(3),' '.join(str(round(float(np.percentile(t,78)),1)).rjust(4) if (t:=h[(abs(a-x)<.59)&(abs(b-z)<.56)]).size else '    'for x in range(-3,30)))
for name in "Byggnader Glas Tak Snickerier Bilar Lyktstolpar Vaglinjer".split():
 a=np.fromfile(name+'.bin','<f4').reshape(-1,3,3)
 x,h,z=a.mean(1).T
 X,Z=local(x,z)
 ids=np.flatnonzero((X>595)&(X<631)&(Z>191.2)&(Z<246))
 for q in np.split(ids,np.flatnonzero(np.diff(ids)>1)+1):
  if not len(q): continue
  print(name,q[0],q[-1]+1,np.round([X[q].min(),X[q].max(),Z[q].min(),Z[q].max()],2))

