from pathlib import Path
base=Path(__file__).parent
def read(n):return (base/n).read_text(encoding="utf-8-sig")
def sub(s,a,b):
    assert s.count(a)==1,(a,s.count(a))
    return s.replace(a,b)
def mainpatch(s):
    k=" const mask90="
    return sub(s,k,""" const mask96={Byggnader:[53446,53486],Tak:[11896,11904]}[name]
 if(mask96)for(let j=mask96[0]*9+1;j<mask96[1]*9;j+=3)a[j]=-165
"""+k)
def naturepatch(s):
    k=" stands50.push(...grove57);wood47.push(...grove57)"
    return sub(s,k,k+"""
 for(let j=trees.length-1;j>=0;j--){
   const t=trees[j],[x,z]=local12({x:t[1],z:t[2]})
   if(x>687&&x<694&&z>191&&z<194)trees.splice(j,1)
 }
""")
def patch(s):
    k=" const keep89=tr.clone()"
    s=sub(s,k,read("play96villa.js")+read("play96garden.js")+"\n"+k)
    s=sub(s,"+(u-.5)*1.312","+(u-.5)*3.912")
    s=sub(s,"const rise=2.31+.862*f(d,1.21,3.98)+.084*f(d,3.98,5.01)","const rise=2.311+.879*T.MathUtils.clamp((d-1.11)/2.99,0,1)+.064*f(d,4.1,5.01)")
    s=sub(s,"const y=Math.max(level(x,z)+.018,rise)","const raw96=level(x,z),y=Math.max(raw96,T.MathUtils.lerp(raw96-.084,rise,f(u,0,.32)*(1-f(u,.68,1))))")
    k=" mesh90(link,pav,'Gånganslutning vid sidogatan','stone')"
    s=sub(s,k,k+"\n floors[floors.length-1].visible=false\n"+read("play96stairs.js"))
    k=" if(x12>653.376&&x12<669.091"
    return sub(s,k,""" if(x12>674.23&&x12<698.17&&z12>184.49&&z12<212.53){
   $('info').hidden=false;$('info').textContent='Fiskaregränd 1 · Wallinsstugan 5. Privat villa från omkring 1890–1905. Från sjön syns glasverandan, den vita spritputsen och de gröna korspostfönstren.';return}
"""+k)
if __name__=="__main__":
    for key,fn in [('main',mainpatch),('nature',naturepatch),('duvan',patch)]:
        src=fn(read("joint95"+key+".js"))
        (base/("play96"+key+".js")).write_text(src,encoding="utf8")
    src=read("city95build.mjs").replace("city95app","play96app").replace("audit95app","play96auditapp").replace('audit53','play96audit')
    for key in ('main','nature','duvan'):src=src.replace('joint95'+key,'play96'+key)
    (base/'play96build.mjs').write_text(src,encoding='utf8')
