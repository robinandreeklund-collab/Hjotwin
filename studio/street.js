const guide=routes.find(([n,k,p])=>n==='Hamngatan'&&p[0][0]===-291.01)[2].slice().reverse().map(([x,z])=>V(x,0,z))
const stroll=new T.CatmullRomCurve3(guide)
