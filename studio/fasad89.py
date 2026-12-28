from pathlib import Path
base=Path(__file__).resolve().parent
def read(n):return (base/n).read_text(encoding="utf-8-sig")
def one(s,a,b):
 if s.count(a)!=1:raise ValueError((a,s.count(a)))
 return s.replace(a,b)
def patchmain(s):
 s=one(s,' const mask88=',""" const mask89={Byggnader:[8068,8084,8276,8308],Tak:[1854,1860,1900,1904],Glas:[11320,11440,11646,11684],Snickerier:[38740,39132,39856,39990]}[name]
 if(mask89)for(let k=0;k<4;k+=2)for(let j=mask89[k]*9+1;j<mask89[k+1]*9;j+=3)a[j]=-165
 const mask88=""")
 s=one(s,' function under86(x,z,y){',""" function kiln89(u,v,y=0){return quay12(379.404162+.55709592*u-.83044816*v,373.178736+.83044816*u+.55709592*v,y)}
 function frame89(x,z){return [.55709592*(x-379.404162)+.83044816*(z-373.178736),-.83044816*(x-379.404162)+.55709592*(z-373.178736)]}
 function blend89(u,v){
 const f=T.MathUtils.smoothstep,side=1.86*f(v,-4.752,4.319)
 return f(u,-14.365,-9.034)*(1-f(u,22.214-side,25.866-side))*f(v,-27.815,-22.094)*(1-f(v,14.07,17.438))}
 function level89(u,v){
 const f=T.MathUtils.smoothstep
 return 7.117-.0053*u+.064*f(v,3.8,5.62)-.042*f(v,.327,1.874)+.023*f(v,14,17)-.132*f(-v,11.927,24.78)*(1-f(u,1.358,13.815))+.032*f(-v,.348,3.614)}
 function sink89(x,z,y){
 const [p,q]=frame89(x,z)
 return y+blend89(p,q)*Math.min(0,level89(p,q)-.191-y)}
 function under86(x,z,y){""")
 s=one(s,' if(a[j+2]<34&&a[j+2]>-27&&a[j]<-452&&a[j]>-571){',""" if(a[j+2]>-8&&a[j+2]<43.17&&a[j]<-458.79&&a[j]>-500.491){
 const p89=local12({x:a[j],z:a[j+2]})
 a[j+1]=sink89(...p89,a[j+1])}
 if(a[j+2]<34&&a[j+2]>-27&&a[j]<-452&&a[j]>-571){""")
 return one(s,' if(x>366&&x<405&&z>381&&z<430){',""" if(x>355&&x<421&&z>343&&z<407){
 const [p,q]=frame89(x,z)
 if(blend89(p,q)>.447&&p> -11.19){trees.splice(j,1);continue}}
 if(x>366&&x<405&&z>381&&z<430){""")
def patchduvan(s):
 s=one(s," const keep88=tr.clone()",read('fasad89house.js')+read('fasad89garage.js')+"\n const keep88=tr.clone()")
 s=one(s," const [a,b]=frame88(x12,z12)", """ {
 const [a,b]=frame89(x12,z12)
 if(a>-.81&&a<16.59&&b>4.676&&b<14.521){
 $('info').hidden=false;$('info').textContent='Hantverksgatan 1 · Kakelugnsmakargården. Hörnhuset är från första hälften av 1800-talet. På fasaden syns den äldre träpanelen med brädor i olika bredder.';return}
 if((a>-.064&&a<11.138&&b<.521&&b> -11.132)||(a>8.907&&a<18.848&&b<.507&&b> -20.336)){
 $('info').hidden=false;$('info').textContent='Köpmannen 1 · Gårdslängorna. När gården byggdes om 1938 tillkom bland annat garage, lager, stall och vedförråd.';return}}
 const [a,b]=frame88(x12,z12)""")
 s=one(s,' const k=p.length/3\n p.push(...t.toArray());if(mat===cobbleMaterial)uv.push(t.x*.287,t.z*.287);else uv.push(.23*u,.23*v)',""" const [r89,s89]=frame89(405.33-.8601588*u-.5100263*v,404.88+.5100263*u-.8601588*v)
 t.y-=.162*blend89(r89,s89)
 const k=p.length/3
 p.push(...t.toArray());if(mat===cobbleMaterial)uv.push(t.x*.287,t.z*.287);else uv.push(.23*u,.23*v)""")
 s=one(s,' const k=p.length/3\n p.push(...t.toArray());if(mat===cobbleMaterial)uv.push(t.x*.287,t.z*.287);else uv.push(.258*u,.258*v)',""" const [r89,s89]=frame89(388.08-.911234*u-.41188905*v,403.01+.41188905*u-.911234*v)
 t.y-=.163*blend89(r89,s89)
 const k=p.length/3
 p.push(...t.toArray());if(mat===cobbleMaterial)uv.push(t.x*.287,t.z*.287);else uv.push(.258*u,.258*v)""")
 return one(s,' strip87(lawn,',read('fasad89ground.js')+'\n strip87(lawn,')
def patchnature(s):
 return one(s,' if(swX>366&&swX<405&&'," if(swX>355&&swX<421&&swZ>343&&swZ<407&&blend89(...frame89(swX,swZ))>.37){rnd();rnd();rnd();continue} if(swX>366&&swX<405&&")
def patchatlas(s):
 s=one(s,"if(i===sandIndex84||","if(i===kilnIndex89||i===sandIndex84||")
 return one(s,' else if(x44>366&&x44<405',""" else if(x44>355&&x44<421&&z44>343&&z44<407&&blend89(...frame89(x44,z44))>.389){const [u,v]=frame89(x44,z44);updated=v< -2.57&&u<18.87?'Köpmannen · Gårdslängorna':u< -1.32&&v>4.34?'Hantverksgatan · Kakelugnsmakargården':u>18.73?'Kyrkogatan':'Kyrkogatan · Kakelugnsmakargården'}
 else if(x44>366&&x44<405""")
route=[[23.748,-7.111],[23.658,-3.471],[22.617,.028],[20.093,2.214],[15.809,2.767],[10.913,2.524],[6.253,2.139],[1.874,2.091],[-.771,2.424],[-2.741,4.341],[-3.359,7.194],[-3.053,10.837],[-2.834,13.424]]
def patchcontrols(s):
 s=one(s,'const choice28=location.hash.slice(1)',"""const kilnIndex89=places.length
 places.push(['Kakelugnsmakargården',kiln89(23.748,-7.111).toArray(),kiln89(20.107,.604).toArray()]);pitches28.push(.073)
 const walkPath89=new T.CatmullRomCurve3("""+str(route)+""".map(t=>kiln89(...t)))
 function lookKiln89(u){
 const t=walkPath89.getPointAt(Math.min(1,u+.116))
 for(const [a,b,x,z]of [[.196,.072,16.75,-.128],[.363,.057,10.415,5.373],[.536,.052,4.21,.06],[.709,.07,.372,5.136],[.81,.063,.029,8.236]])t.lerp(kiln89(x,z),.807*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(kiln89(1.48,16.908),T.MathUtils.smoothstep(u,.847,.992))}
 function walkKiln89(){begin25(walkPath89,kilnIndex89,kiln89(20.107,.604),'Kyrkogatans krök');pitch=.073}
 const choice28=location.hash.slice(1)""")
 for a,b in [('activePath===walkPath88||','activePath===walkPath89||activePath===walkPath88||'),('i===cottage88?', "i===kilnIndex89?['walk89','Gå till Hantverksgatan']:i===cottage88?"),("id==='walk88'?","id==='walk89'?walkKiln89():id==='walk88'?"),("activePath===walkPath88?look88(u)","activePath===walkPath89?lookKiln89(u):activePath===walkPath88?look88(u)"),('activePath===walkPath88?.043','activePath===walkPath89?.088+.136*Math.exp(-(((u-.826)/.172)**2)):activePath===walkPath88?.043'),("choice28==='panel88'?cottage88","choice28==='kakel89'?kilnIndex89:choice28==='panel88'?cottage88")]:
  s=one(s,a,b)
 return s
if __name__=="__main__":
 build=read("v88build.mjs")
 for item,n,fn in [("town88atlas53","atlas",patchatlas),("town88main58","main",patchmain),("town88duvan54","duvan",patchduvan),("town88nature53","nature",patchnature),("town88controls58","controls",patchcontrols)]:
    (base/("fasad89"+n+".js")).write_text(fn(read(item+".js")),encoding="utf8")
    build=build.replace("'"+item+"'","'fasad89"+n+"'")
 (base/"fasad89index.html").write_text(read("v88index.html").replace("v88app.js","fasad89app.js").replace("V88","V89 • Kyrkogatan"),encoding="utf8")
 (base/"fasad89build.mjs").write_text(build.replace("v88app.js","fasad89app.js").replace("audit88app.js","fasad89auditapp.js"),encoding="utf8")
