await stage75('Förbereder promenaderna',.84)
;(function(){
const box=document.createElement('dialog')
box.id='atlas34';box.setAttribute('aria-labelledby','atlasTitle34')
box.innerHTML=`<div class="top34"><h2 id="atlasTitle34">Utforska Hjo</h2><button class="close34" aria-label="Stäng kartan">×</button>
<div class="query34"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10" cy="10" r="6.8"/><path d="M15 15l6 6"/></svg><input type="search" aria-label="Sök plats" placeholder="Sök plats, butik eller gata" autocomplete="off"></div>
<div class="tabs34"><button>Områden</button><button>Här nära</button><button>Sparade</button></div><div class="subtitle34"></div></div>
<div class="map34" aria-label="Karta över Hjo"><img alt="" src="map34.svg" draggable="false"><div class="pins34"></div><div class="mark34"></div><div class="here34">Position i 3D</div><div class="zoom34"><button aria-label="Zooma in">+</button><button aria-label="Zooma ut">−</button><button aria-label="Centrera kartan">⌖</button></div><a class="credit34" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap-bidragsgivare</a></div>
<div class="list34"></div>`
document.body.append(box)
const q=s=>box.querySelector(s),search=q('input'),list=q('.list34'),map=q('.map34'),pins=q('.pins34'),tabs=[...q('.tabs34').children],sub=q('.subtitle34')
const el=(p,tag,text='',cl='')=>{let b=document.createElement(tag);b.className=cl;b.textContent=text;p.append(b);return b}
const groups=['Hamnen','Stora torget','Stadsparken','Guldkroksbadet','Hjoån','Hamngatan','Kulturkvarteret','Guldkroksskolan','Estrid Ericsonskolan','Bellevue','Bangatan','Översikt','Sjögatan och Vallgården','Hjo Camping','Strandpromenaden']
const aliases={[indexBelle51]:'Stadsparken Bellevueterrassen schack hamnen',[bridgeIndex50]:'Färgaregården Långan Hamngatan 14 Antik Norrbro Tullstugan',[indexStream50]:'Strömparterren gångväg stig åpromenad',[launch50]:'Badtrappa piren lyftkajen',78:'Oyu Castello Hamnkrogen sushi pasta Magasinsgatan',[dockWalk48]:'parkering p-plats hamnplan hamnparkering avgift Magasinsgatan',[avenue47]:'gångväg Norrbro strandpromenad Vågen park hamn',[launch45]:'slip sjösättning trailer båtramp hamnen ramp Strömparterren',[launch45+1]:'kran båtlyft HSS Hjo Segelsällskap lyftkran hamnen',[playIndex45]:'lekpark lekplats lekskepp klätternät Hamngatan Strömparterren',3:'Stora torget kyrkan marknad',6:'Vete Råg bageri konditori kafé café',7:'Kihlbergsgården',8:'Kihlbergsgården',11:'Tullstugan',13:'S/S Trafik ångaren',15:'Hamnboden',23:'Guldkroksbadet pool',27:'Strandbadet',29:'badhyttsbastun bastu',32:'hotell hotel',38:'Living Room gym',40:'Systembolaget',42:'Livingroom Systembolaget',59:'Estrid Ericsson skolan',77:'café guldkanten',78:'hamnkrogen',89:'ICA Supermarket',111:'S/S Trafik',119:'Kihlbergsgården',[stair35]:'Villa Guldkroken verandan trappan'}
function group(i){if(i===side98||i>=firstSquare97&&i<firstSquare97+5)return group(1);if(i===villaEight98)return 14;if(i===chapelIndex98)return 5;if(i===sjIndex97||i===villaStop96)return 14;if(walks89[i-firstSea89])return 14;if(i===busIndex89)return 10;if(i===rowIndex89)return group(fieldIndex86);if(i===flowerIndex88)return 5;if(i===glassIndex87)return 5;if(i===shoreIndex87)return group(fieldIndex86);if(i===fieldIndex86)return group(spurIndex85);if(i===spurIndex85)return 13;if(i===hipIndex95||i===redIndex94||i===villaIndex93||i===bloomIndex90||i===photoBloom90)return 14;if(i===kilnIndex89||i===sandIndex84||i===kopIndex86||i===yardIndex87||i===cottage88)return 12;if(names34[i]?.startsWith('Hjo Camping ·'))return 13;if(i===crossIndex84)return 2;if([factoryIndex83,yardIndex83,skolIndex82,vallIndex81,gastIndex81,duvanIndex80,duvanIndex79,duvanIndex77,bergIndex76].includes(i))return 12;if(i===rowIndex83)return 2;if(i===turnIndex82)return 2;if(i===greenIndex81)return 2;if(i===meetingIndex80)return 2;if(i===blockIndex79)return 2;if(i===westIndex78)return group(rowIndex75);if(i===gapIndex78)return 2;if(i===rainIndex77)return 2;if(i===facilitiesIndex77)return 2;if(i===serviceIndex76)return 2;if(i===bergIndex76)return group(repsIndex74);if(i===rowIndex75)return group(launch45);if(i===woodlandIndex75)return 2;if(i===meadowIndex74)return 2;if(i===pierIndex73)return group(launch45);if(i===campIndex73)return 2;if(i===cabinIndex72)return 2;if(i===bridgeIndex71)return 2;if(i===woodIndex70)return 2;if(i===orchardIndex69||i===landingIndex69)return 2;if(i===headIndex68)return 2;if(i===northIndex67)return 2;if(i===cliffIndex66)return 2;if(i===langIndex65)return 1;if(i===forkIndex65)return 2;if(i===langIndex64)return 1;if(i===pierIndex64||i===jettyIndex64)return 2;if(i===ringIndex63)return 2;if(i===stairIndex62)return 2;if(i===amanda61)return 5;if(i===tennisIndex61)return 2;if([forsmans60,emil59,arch58].includes(i))return 5;if(i===strandIndex64)return 4;if(i===whiteIndex63)return 4;if(i===gardenIndex62)return 4;if(i===branchIndex61)return 4;if(i===facadeIndex60)return 4;if([hutIndex59,hutIndex58,beachIndex57,poolIndex56].includes(i))return 3;if(i===northIndex60)return 2;if(i===northIndex60)return 4;if(i===hutIndex59)return 4;if(i===yardIndex59)return 4;if(i===lotIndex58)return 4;if(i===hutIndex58)return 4;if(i===greenIndex57)return 4;if(i===beachIndex57)return 4;if(i===langan56)return group(10);if(i===poolIndex56)return 4;if(i===joinIndex55)return 4;if(i===bathIndex55)return 4;if(i===lind53)return 2;if(i===sideIndex53)return 4;if(i===indexBelle51)return 2;if(i===mouthIndex51)return 4;if(i===tipIndex51)return 0;
 if(i===indexStream50)return 4;if(i===bridgeIndex50)return 5
 if(i>=dockWalk48)return 0; if(i>=avenue47)return 4; if(i>=playIndex45)return i<playIndex45+3?4:0
 if(i>=norr42+3)return i===norr42+9?5:i===norr42+8?6:0
 if(i>=estuary40)return 4
 if(i>=guest36)return 0
 if(i===stair35)return 2
 if(i===0||i===4)return 11
 if(i===3||i>=5&&i<=8||i>=119)return 1
 if(i===1||i>=13&&i<=17||i>=111&&i<116||i===41||i>=76&&i<=78)return 0
 if(i===18||i>=19&&i<=22||i>=35&&i<=37||i>=116&&i<=118)return 2
 if(i>=23&&i<=30)return 3
 if(i>=43&&i<=49||i>=71&&i<=75)return 4
 if(i>=50&&i<=58)return 7
 if(i>=59&&i<=65)return 8
 if(i>=84&&i<=89)return 6
 if(i>=32&&i<=34||i===93||i===100||i===104)return 9
 if(i>=90)return 10
 return 5
}
const norm=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')
const names34={0:'Hamnen från luften',3:'Stora torget',6:'Vete & Råg',7:'Kihlbergsgården',13:'S/S Trafik',15:'Hamnbodarna',23:'Guldkroksbadet',29:'Södra långhuset',32:'Hotell Bellevue',40:'Systembolaget',42:'Hamngatan 18',89:'ICA Supermarket',111:'S/S Trafik · Ångaren',119:'Kihlbergsgården · Portalen'}
let label34='',point34=index
window.placeState34=()=>({index,label:label34||names34[index]||places[index][0],walk})
document.addEventListener('place34',()=>{if(index!==point34){label34='';point34=index}})
for(const [i,title,lookup] of [
 [cabinIndex72,'Strandstugorna','campingstugor stugorna vätterstranden'],
 [campIndex73,'Vändplanen vid sjön','campingplanen strandvägen'],
 [meadowIndex74,'Norra campingängen','norra ängen'],
 [woodlandIndex75,'Norra skogsbrynet','skogskanten skog'],
 [serviceIndex76,'Inre servicevägen','serviceväg'],
 [facilitiesIndex77,'Till servicehus F','norra servicehuset tvättstuga dusch wc'],
 [gapIndex78,'Häckpassagen vid F','genom häcken'],
 [blockIndex79,'Till servicehus D','södra servicehuset familjeskötrum wc dusch'],
 [meetingIndex80,'Förbi samlingslokal E','samlingslokalen elbil laddbox elbilsladdning servicehus D'],
 [greenIndex81,'Grässtråket vid 219–223','grässtråket husvagn gräsväg 219 220 221 222 223']
]){
 names34[i]='Hjo Camping · '+title
 aliases[i]=(aliases[i]||'')+' '+lookup
}
names34[turnIndex82]='Hjo Camping · Stugvägen till vändplanen'
aliases[turnIndex82]='stugväg vägen mot stugorna vändplanen vägskälet parkering'
names34[rowIndex83]='Hjo Camping · Sidovägen till parasollet'
aliases[rowIndex83]='rött parasoll sidovägen husvagn förtält'
names34[crossIndex84]='Hjo Camping · Till fyrvägskorsningen'
aliases[crossIndex84]='campingkors fyrvägskorsningen häcköppning norra tvärvägen'
names34[spurIndex85]='Hjo Camping · Stigen mot sjösidan'
aliases[spurIndex85]='campingstig gångstig smala stigen gräsavbrottet sjösidan'
names34[fieldIndex86]='Hjo Camping · Ängsstigen mot stranden'
aliases[fieldIndex86]='angsstig ängsstigen strandplatserna stig mellan husvagnarna strandpromenaden'
names34[shoreIndex87]='Hjo Camping · Strandgläntan'
aliases[shoreIndex87]='strandglanta norra gräsplanen Vättern strandbrink stenblock'
names34[rowIndex89]='Hjo Camping · Strandraden'
aliases[rowIndex89]='strandrad husvagnar husbilar Vättern strandraden'
names34[fromLong90.id]='Långgatan · Vägen till Strandpromenaden'
aliases[fromLong90.id]='strandstart strandpromenaden repslagaregatan långgatan trappa'
names34[southPier90.id]='Hjovieran · Södra badplatsen'
aliases[southPier90.id]='södra badbryggan strandpromenaden bad90'
names34[villaStop96]='Jönköpingsvägen 9'
aliases[villaStop96]='jönköpingsvägen 9 strandpromenaden villa sjömansgatan'
names34[laneSeven97.id]='Jönköpingsvägen 7 · Wallinsstugan 11'
aliases[laneSeven97.id]='jönköpingsvägen 7 wallinsstugan 11 tegelvilla 1953'
names34[northLane95.id]='Jönköpingsvägen · Mot Sjömansgatan'
aliases[northLane95.id]='jönköpingsvägen sjömansgatan norrut gångbana övergångsställe gårdhemsvägen'
names34[street96.id]='Fiskaregränd 1 · Wallinsstugan'
aliases[street96.id]='fiskaregränd 1 wallinsstugan 5 strandpromenaden trappa'
names34[crossTrip94.id]='Gårdhemsvägen · Övergångsstället'
aliases[crossTrip94.id]='jönköpingsvägen hjovieran strandpromenaden övergångsställe norra t-bryggan gårdhemsvägen'
names34[endTrip93.id]='Södra stranden · Gamla Landsvägen'
aliases[endTrip93.id]='strandpromenaden hjovieran strandstig södra sandstranden gamla landsvägen'
names34[thermTrip91.id]='Hjovieran · Badtermometern'
aliases[thermTrip91.id]='digital skylt badtemperatur termometer vatten vattentemperatur norra T-bryggan strandpromenaden'
const entries=places.map(([name,[x,,z]],i)=>({name:names34[i]||name,i,x,z,g:group(i),words:norm((names34[i]||name)+' '+name+' '+(aliases[i]||''))}))
const areas=groups.map((name,g)=>{const a=entries.filter(e=>e.g===g),p=entries[[13,3,21,27,43,2,85,50,59,32,105,4,skolIndex82,cabinIndex72,longSeat89.id][g]];return {name,g,x:p.x,z:p.z,n:a.length}})
let fav=new Set()
try{fav=new Set(JSON.parse(localStorage.getItem('hjoPlaces34')||'[]'))}catch{}
let mode=0,area=null,rows=[],cx,cz,scale,here,pan=null,frame
const distance=e=>Math.hypot(e.x-here.x,e.z-here.z)
let matches=[]
function business34(d){box.close();details(d)}
function go(e){
 if(e.i===undefined){area=e.g;mode=0;search.value='';render();return}
 box.close();stop();place(e.i);openPlaces22(false)
 history.replaceState(null,'',location.pathname+'#plats-'+e.i)
}
function render(){
 const term=norm(search.value),root=!term&&mode===0&&area==null
 rows=root?areas:entries.filter(e=>term?(e.words.includes(term)||norm(groups[e.g]).includes(term)):mode===2?fav.has(e.i):mode===1?true:e.g===area)
 if(term||mode===1)rows.sort((a,b)=>Number(b.words?.startsWith(term))-Number(a.words?.startsWith(term))||distance(a)-distance(b))
 if(mode===1&&!term)rows=rows.slice(0,12)
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode&&!term)))
 sub.replaceChildren()
 el(sub,'span',root?entries.length+' platser i '+areas.length+' områden':term?rows.length+' platser':mode===1?'Fågelvägen från din position':mode===2?rows.length+' sparade platser':groups[area]+' · '+rows.length+' platser')
 if(!root)el(sub,'button','↰ Alla områden').onclick=()=>tabs[0].click()
 list.replaceChildren();list.scrollTop=0
 matches=term?businesses.filter(d=>norm([d.name,d.address,d.category,d.name.startsWith('Vete &')?'bageri konditori':''].join(' ')).includes(term)).sort((a,b)=>shopDistance(a)-shopDistance(b)):[]
 if(!rows.length&&!matches.length)el(list,'p',term?'Ingen träff. Prova en annan stavning.':'Spara platser med stjärnan bredvid namnet.','empty34')
 rows.forEach((e,n)=>{
  const row=el(list,'div','','row34'),b=el(row,'button')
  row.classList.toggle('active34',root?e.g===group(index):e.i===index)
  el(b,'span',String(n+1).padStart(2,'0'),'num34')
  const cap=el(b,'span');el(cap,'strong',e.name)
  const d=distance(e)
  el(cap,'span',root?e.n+' platser':groups[e.g]+' · '+(d>999?(d/1000).toFixed(1).replace('.',',')+' km':Math.round(d)+' m'))
  b.onclick=()=>go(e)
  const highlight=()=>{for(const t of pins.querySelectorAll('button'))t.classList.toggle('selected34',+t.dataset.nr===n)}
  row.onpointerenter=highlight;b.onfocus=highlight
  if(root)el(b,'span','›','count34')
  else{
   const star=el(row,'button','','save34')
   const update=()=>{const has=fav.has(e.i);star.textContent=has?'★':'☆';star.setAttribute('aria-label',(has?'Ta bort ':'Spara ')+e.name);star.setAttribute('aria-pressed',String(has))}
   update();star.onclick=()=>{if(fav.has(e.i))fav.delete(e.i);else fav.add(e.i);try{localStorage.setItem('hjoPlaces34',JSON.stringify([...fav]))}catch{}if(mode===2&&!term)render();else update()}
  }
 })
 if(matches.length){
  el(list,'div','Butiker och service · '+matches.length,'empty34')
  for(const d of matches){
   const b=el(el(list,'div','','row34'),'button')
   const text=el(b,'span');el(text,'strong',d.name);el(text,'span',d.address||d.category);el(b,'span','›','count34');b.onclick=()=>business34(d)
  }
 }
 fit()
}
function fit(){
 if(!box.open)return
 const content=rows.length?rows:areas
 const xs=content.map(q=>q.x),zs=content.map(q=>q.z)
 cx=(Math.min(...xs)+Math.max(...xs))/2;cz=(Math.min(...zs)+Math.max(...zs))/2
 scale=Math.max(.055,Math.min(3.2,(map.clientWidth-109)/Math.max(14,Math.max(...xs)-Math.min(...xs)),(map.clientHeight-85)/Math.max(14,Math.max(...zs)-Math.min(...zs))))
 draw()
}
function draw(){
 const w=map.clientWidth,h=map.clientHeight,anchor=(a,x,z)=>{a.style.left=x+'px';a.style.top=z+'px'}
 const x=v=>(v-cx)*scale+w/2,z=v=>(v-cz)*scale+h/2,img=q('img')
 anchor(img,x(-2200),z(-1450));img.style.width=2850*scale+'px';img.style.height=2970*scale+'px'
 anchor(q('.mark34'),x(here.x),z(here.z))
 q('.here34').hidden=x(here.x)<0||x(here.x)>w||z(here.z)<0||z(here.z)>h
 pins.replaceChildren()
 const occupied=[[x(here.x),z(here.z),16,16],[w-32,32,56,60],[w-30,h-67,53,147],[62,24,124,39],[74,h-10,149,25]]
 const mobile=w<420||h<320
 rows.forEach((e,n)=>{
  const px=x(e.x),py=z(e.z)
  if(px<0||py<0||px>w||py>h)return
  let label=e.i===undefined&&!mobile?e.name:String(n+1)
  let width=label.length>2?label.length*6.8+23:34,height=mobile?28:34
  let ax=px,ay=py
  for(let i=0;i<200;i++){
   const r=i===0?0:8*Math.sqrt(i)
   ax=cl(px+Math.cos(i*2.4)*r,width/2+2,w-width/2-2);ay=cl(py+Math.sin(i*2.4)*r,height/2,h-height/2)
   if(occupied.every(([a,b,c,d])=>Math.abs(a-ax)>(c+width)/2||Math.abs(b-ay)>(d+height)/2))break
  }
  occupied.push([ax,ay,width,height])
  if(Math.hypot(ax-px,ay-py)>12){
   const line=el(pins,'div','','leader34');anchor(line,px,py);line.style.width=Math.hypot(ax-px,ay-py)+'px';line.style.transform='rotate('+Math.atan2(ay-py,ax-px)+'rad)'
  }
  const b=el(pins,'button',label,'pin34');anchor(b,ax,ay);b.dataset.nr=n;b.title=e.name;b.setAttribute('aria-label','Karta · '+e.name);b.onclick=()=>go(e)
  b.classList.toggle('selected34',e.i===undefined?e.g===group(index):e.i===index)
 })
}
function zoom(f){scale=cl(scale*f,.05,12);draw()}
const [plus,minus,center]=q('.zoom34').children
plus.onclick=()=>zoom(1.45);minus.onclick=()=>zoom(.69);center.onclick=fit
map.onwheel=e=>{e.preventDefault();zoom(e.deltaY>0?.83:1.2)}
map.onpointerdown=e=>{if(e.target.closest('button,a'))return;map.setPointerCapture(e.pointerId);pan=[e.clientX,e.clientY,cx,cz]}
map.onpointermove=e=>{if(!pan)return;cx=cl(pan[2]-(e.clientX-pan[0])/scale,-2100,550);cz=cl(pan[3]-(e.clientY-pan[1])/scale,-1350,1400);cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)}
map.onlostpointercapture=map.onpointerup=map.onpointercancel=()=>{pan=null}
tabs.forEach((t,i)=>t.onclick=()=>{mode=i;area=null;search.value='';render()})
search.oninput=render;search.onkeydown=e=>{if(e.key==='Enter'&&!rows.length&&matches[0]){e.preventDefault();business34(matches[0])}else if(e.key==='Enter'&&rows[0]){e.preventDefault();go(rows[0])}if(e.key==='ArrowDown'){e.preventDefault();list.querySelector('button')?.focus()}}
box.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();box.close()}}
q('.close34').onclick=()=>box.close()
box.onclose=()=>{allPlaces22.setAttribute('aria-expanded','false');keys={}}
box.onclick=e=>{if(e.target===box)box.close()}
window.openAtlas34=()=>{
 if(box.open)return
 window.closeHUD34?.();stop();keys={};drag=null;document.body.classList.remove('clean')
 here=(walk?walker:cam.position).clone();mode=0;area=null;search.value=''
 box.showModal();allPlaces22.setAttribute('aria-expanded','true');render()
 if(matchMedia('(pointer:fine)').matches)search.focus();else q('.close34').focus()
}
allPlaces22.onclick=window.openAtlas34
allPlaces22.setAttribute('aria-haspopup','dialog');allPlaces22.setAttribute('aria-controls','atlas34')
window.addEventListener('keydown',e=>{if(e.code==='KeyM'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest('input,textarea,select,[contenteditable]')){e.preventDefault();window.openAtlas34()}})
new ResizeObserver(()=>{if(box.open)fit()}).observe(map)
allPlaces22.title='Utforska Hjo · M'
const tourStops=[fullIndex48,dockWalk48,avenue47,launch45,launch45+1,playIndex45,norr42+9,norr42,norr42+3,norr42+6,norr42+8,estuary40,swim39,lakeSpot38,south37,south37+1,south37+2,guest36,111,116,stair35,119,27,32,40,43,50,59,68,77,85,89,101,105]
$('next28').onclick=()=>{
 const stopAt=tourStops.findIndex(i=>i===index)
 const candidate=stopAt<0?tourStops.findIndex(i=>group(i)===group(index)):stopAt
 const i=tourStops[(candidate+1)%tourStops.length]
 go(entries[i])
}
function updatePlace80(){
 if(!walk||box.open||document.hidden)return
 const d=e=>Math.hypot(walker.x-e.x,walker.z-e.z)
 let updated=''
 const [x44,z44]=local12(walker)
 if(z44>207.3&&z44<211.8&&x44>=16&&x44<=47.9)updated=x44<30.06?'Livingroom':'Systembolaget'
 else if(selected&&shopDistance(selected)<23)updated=selected.name
 else if(z44>=104.81&&z44<=144.76&&x44>=T.MathUtils.lerp(115.73+.08*(z44-104.81),109.72,T.MathUtils.smoothstep(z44,109.96,112.29))&&x44<=Math.min(151.1-.334*(z44-111),146.25-.103*(z44-125),137.53+(z44-104.81)*1.32))updated='Hamnplan · Parkering'
 else if(x44>=35&&x44<=69&&z44>=141.1&&z44<152.56)updated='Hamnplan · Västra parkeringen'
 else if(x44>=35&&x44<=63.19&&z44>=152.56&&z44<157.42)updated='Magasinsgatan · Hamnplan'
 else if(x44>63.19&&x44<97.37&&z44>152.55&&z44<157.1)updated='Magasinsgatan · Hamnplan'
 else if(x44>=461.15&&x44<463.55&&z44>=253.26&&z44<261.372){
 const v=cam.getWorldDirection(V()),axis=dock12.u
 updated=v.x*axis[0]+v.z*axis[1]<-.56?'Hörtigsgårdens gårdshus':'Sjögatan'
 }
 else if(x44>=461.157&&x44<463.51&&z44>239.83&&z44<255.75)updated='Sjögatan'
 else if(x44>449.172&&x44<461.157&&z44>=239.829&&z44<(index===duvanIndex79?256.29:253.26))updated='Sjögatan 8 · Duvan 10'
 else if(x44>436.021&&x44<Math.min(461.318,curb81(z44)-1.062)&&z44>253.26&&z44<fence80(x44)+3.6)updated=z44<261.372?'Hörtigsgårdens gårdshus':'Sjögatan 10 · Hörtigsgården'
 else if(x44>curb81(z44)-1.062&&x44<497.514&&z44>276.12&&z44<321.116)updated=z44<300.142?'Sjögatan 7 · Vallgården 3':'Sjögatan 9 · Gästgivaregården'
 else if(x44>556.18&&x44<589.21&&z44>339.1&&z44<362.13)updated='Johanssons vagnsfjäderfabrik'
 else if(x44>431.7&&x44<=455.34&&Math.abs(z44-school82(x44))<5.4)updated='Skolgatan'
 else if(x44>575.95&&x44<595.914&&z44>216.75&&z44<239.742)updated='Repslagaregatan 4'
 else if(x44>553.95&&x44<574.914&&z44>237.22&&z44<282.742)updated='Vallgatan 5'
 else if(x44>531.91&&x44<588.72&&z44>270.02&&z44<283.002)updated='Vallgatan'
 else if(x44>698.21&&x44<726.734&&z44>176.529&&z44<202.66)updated='Sjöbacka'
 else if(x44>461&&x44<744&&z44>394&&z44<648&&limit98(...loc98(x44,z44))> -6.007)updated='Hjo kyrkogård'
 else if(x44>591&&x44<632.043&&z44>187.009&&z44<242.562)updated=x44<596.033?'Repslagaregatan':'Jönköpingsvägen · Repslagaregatan 1'
 else if(x44>633&&x44<673&&z44>176&&z44<207)updated=x44>=653?'Jönköpingsvägen · Blombacka':'Jönköpingsvägen'
 else if(x44>355&&x44<421&&z44>343&&z44<407&&blend89(...frame89(x44,z44))>.389){const [u,v]=frame89(x44,z44);updated=v< -2.57&&u<18.87?'Köpmannen · Gårdslängorna':u< -1.32&&v>4.34?'Hantverksgatan · Kakelugnsmakargården':u>18.73?'Kyrkogatan':'Kyrkogatan · Kakelugnsmakargården'}
 else if(x44>366&&x44<405&&z44>381&&z44<430&&blend88(...frame88(x44,z44))>.426){const [u,v]=frame88(x44,z44);updated=v>6.437?'Kyrkogatan':'Kyrkogatan 10 · Kopparslagaren'}
 else if(x44>378&&x44<445&&z44>363&&z44<438&&blend87(...frame87(x44,z44))>.39){const [u,v]=frame87(x44,z44);updated=v< -7.23&&u> -5.77?'Kopparslagaren · Gården':v>13.471||u< -2.803?'Kyrkogatan':'Kyrkogatan 12 · Kopparslagaren'}
 else if(x44>407&&x44<464&&z44>364&&z44<449&&blend86(...frame86(x44,z44))>.427){const [u,v]=frame86(x44,z44);updated=u< -18.81?'Torggatan':u>16.73?'Torggatan 6 · Sandtorget':v>7.6?'Sandtorget · Kopparslagaren':'Torggatan 8 · Kopparslagaren'}
 else if(x44>435.23&&x44<481.52&&z44>school82(x44)+4.116&&z44<431.508)updated=x44<452.43||z44<375?'Sandtorget':z44<389.41?'Sjögatan 15 · Sandtorget':z44<397.818?'Sjögatan 17 · Sandtorget':z44<408.727?'Sjögatan 19 · Sandtorget':'Sjögatan 21 · Sandtorget'
 else if(x44>495&&x44<584.11&&z44>271.1&&z44<school82(x44)+2.19)updated=z44>school82(x44)-5.13?'Skolgatan · Vallgården':x44>556.189&&z44>339.121&&z44<355.441?'Johanssons vagnsfjäderfabrik':z44<284?'Vallgatan · Vallgården':'Kvarteret Vallgården'
 else if(x44>452.014&&x44<503.514&&z44>321.116&&z44<school82(x44)+2.144)updated=z44>school82(x44)-4.016?'Skolgatan · Vallgården':'Sjögatan · Vallgården'
 else if(x44>447.142&&x44<460.931&&z44>216.43&&z44<239.829)updated='Sjögatan 6 · Duvan 9'
 else if(x44>459.104&&x44<492.548&&z44>227.324&&z44<=260.433)updated='Bergagården · Sjögatan 5'
 else if(x44>=531&&x44<591.6&&z44>190.65-.035*(x44-531)&&z44<=214)updated='Långgatan 20–24 · Gårdssidan'
 else if(x44>=51&&x44<=70&&z44>=129.91&&z44<=141.1)updated='Hamnplan · Västra sjöbodarna'
 else if(x44>=42&&x44<51.9&&z44>=96&&z44<124.2)updated='Hjo hamn · Vid båtarna'
 else if(x44>=43&&x44<=65.8&&z44>=124.2&&z44<129.91)updated='Hamnplan · Vid magasinet'
 else if(x44>=65.8&&x44<=84.35&&z44>137.65&&z44<141.03)updated='Hamnplan · Bakom bodarna'
 else if(x44>=465.1&&x44<487.4&&z44>258.4&&z44<262.8)updated='Bergagården · Sjögatan 5'
 else if(x44>451&&x44<459&&z44<145&&z44>128)updated='Skolbryggan'
 else if(z44>193.5&&z44<=214&&Math.abs(x44-458.35)<3.15)updated='Sjögatan · Tullporten'
 else if(z44>=145&&z44<186&&Math.abs(x44-456.32-.0393*(z44-143))<3.6)updated='Sjögatan'
 else if(x44>473&&x44<543&&Math.abs(z44-189.94+.08*(x44-473))<3.13)updated='Långgatan'
 else if(x44<(index===rowIndex89?-1045.4:-1047)&&x44> -1102&&z44> -209&&z44< -189&&gap64(-x44,z44,track89)[0]<3.91)updated='Hjo Camping · Strandraden'
 else if(x44< -1099&&x44> -1113&&z44> -231&&z44< -183&&gap64(-x44,z44,track87)[0]<4.61)updated=z44< -219.5?'Hjo Camping · Strandgläntan':z44< -201?'Hjo Camping · Gläntan mot Vättern':'Hjo Camping · Norra gräsplanen'
 else if(x44< -1042&&x44> -1057&&z44> -196&&z44< -147.82&&gap64(-x44,z44,track86)[0]<2.44)updated=z44< -188.7?'Hjo Camping · Strandplatserna':Math.abs(z44+180.18)<1.76?'Hjo Camping · Vid strandpromenaden':z44< -168.15?'Hjo Camping · Ängen':'Hjo Camping · Ängsstigen'
 else if(x44< -1019&&x44> -1071&&z44> -154&&z44< -125.6&&gap64(-x44,z44,track85)[0]<4.11)updated=x44> -1053.74?'Hjo Camping · Stigen mellan platserna':z44< -146.2?'Hjo Camping · Avtaget mot sjösidan':'Hjo Camping · Inre servicevägen'
 else if(x44< -1015.93&&x44> -1068.33&&z44> -129&&z44< -106&&gap64(-x44,z44,track84)[0]<5.32)updated=x44< -1061?'Hjo Camping · Fyrvägskorsningen':x44< -1020?'Hjo Camping · Norra tvärvägen':'Hjo Camping · Häcköppningen'
 else if(x44< -953.1&&x44> -962&&z44> -50.2&&z44< -43.2)updated='Hjo Camping · Avfallsstationen'
 else if(x44< -948.4&&x44> -1021&&z44> -120&&z44< -94&&gap64(-x44,z44,track83)[0]<5.22)updated=x44< -998?'Hjo Camping · Vid röda parasollet':'Hjo Camping · Sidovägen'
 else if(x44>=-951&&x44<=-887&&z44>=-99&&z44<=-64&&gap64(-x44,z44,track81)[0]<5.35){
   updated=x44< -943.7?'Hjo Camping · Vägen mot stugorna':z44> -72?'Hjo Camping · Södra tvärvägen':'Hjo Camping · Grässtråket vid 219–223'
 }
 else if(x44>=-952&&x44<=-934&&z44>=-150&&z44< -85.8&&gap64(-x44,z44,track82)[0]<5.47){
   updated=z44< -141.39?'Hjo Camping · Vändplanen vid sjön':z44< -111.17?'Hjo Camping · Stugvägen':z44< -96.71&&z44> -103.4?'Hjo Camping · Vägskälet':'Hjo Camping · Vägen mot stugorna'
 }
 else if(x44> -940&&x44< -889&&z44> -74&&z44< -35&&gap64(-x44,z44,track80)[0]<5){
   updated=x44< -934?'Hjo Camping · Servicehus D':x44< -917?'Hjo Camping · Samlingslokal E':x44< -906?'Hjo Camping · Förbi samlingslokalen':'Hjo Camping · Södra tvärvägen'
 }
 else if(x44>=-982&&x44< -924&&z44> -74&&z44< -10&&gap64(-x44,z44,track79)[0]<6)updated=x44< -952?'Hjo Camping · Inre vägen':'Hjo Camping · Servicehus D'
 else if(x44> -1042&&x44< -976&&gap64(-x44,z44,track78)[0]<4.6)updated='Hjo Camping · Häckpassagen'
 else if(x44>=-1062&&x44<=-1030&&z44>=-66&&z44< -46)updated='Hjo Camping · Servicehus F'
 else if(x44< -1039&&x44> -1079&&gap64(-x44,z44,track77)[0]<3.81)updated='Hjo Camping · Till servicehus F'
 else if(x44< -1061&&x44>=-1130&&z44> -184.3&&gap64(-x44,z44,track76)[0]<3.9)updated='Hjo Camping · Servicevägen'
 else if(x44<=-1100&&x44>=-1161&&gap64(-x44,z44,track75)[0]<12)updated='Hjo Camping · Skogskanten'
 else if(x44<=-985.8&&x44>=-1161&&edge74(-x44,z44)>3)updated='Hjo Camping · Norra ängen'
 else if(x44< -936.9&&x44> -985.8&&z44< -89&&z44> -222)updated='Hjo Camping · Campingplanen'
 else if(x44<=-878&&x44>=-936.9&&z44< -84&&z44> -186)updated='Hjo Camping · Strandstugorna'
 else if(x44>543&&x44<596&&Math.abs(z44-189.94+.08*(x44-473))<5.85)updated='Långgatan'
 else if(x44< -812&&x44>=-878&&gap64(-x44,z44,track71)[0]<6)updated='Norra strandstråket · Bäckbron'
 else if(x44<=-755&&x44>=-813&&gap64(-x44,z44,track70)[0]<5)updated='Norra strandstråket · Skogsbrynet'
 else if(x44< -724&&x44> -734&&z44< -87&&z44> -117)updated='Norra strandstråket · Bryggan'
 else if(x44< -660&&x44> -755&&gap64(-x44,z44,track69)[0]<5)updated='Norra strandstråket · Trädraden'
 else if(x44< -562&&x44>=-660&&gap64(-x44,z44,track68)[0]<8)updated='Stadsparken · Norra strandstigen'
 else if(x44< -487&&x44>=-576&&z44>-43&&z44<46&&gap64(-x44,z44,track67)[0]<8){
 updated=x44< -541?'Stadsparken · Norra stigen':x44< -526?'Stadsparken · Norra bäckbron':'Stadsparken · Strandbranten'
 }
 else if(d(entries[index])>28){
  let nearby=null,best=33
  for(const p of entries){if(p.g===11)continue;const r=d(p);if(r<best){best=r;nearby=p}}
  updated=nearby?'Nära '+nearby.name.replace(/^Mot /,''):'Hjo'
 }
 if(index===glassIndex87&&x44>=59.6&&x44<=73&&z44>193&&z44<=209.6)updated='Hamngatan 16 · Hörnlokalen'
 if(index===flowerIndex88&&x44>=71&&x44<=111&&z44>207&&z44<=212.3)updated=x44<85?'Hamngatan · Yta och Bianca':x44<100?'Hamngatan · Hjo Blomster':'Hamngatan · Mot Norrbro'
 if(walk&&x44>=554&&x44<=587&&z44>180.28&&z44<186.25)updated=x44<579?'Långgatan':'Långgatan · Vid Strandpromenaden'
 if(walk&&playStair90(x44,z44))updated='Strandpromenaden · Stentrappan'
 if(!playStair90(x44,z44)&&walk&&x44>587&&x44<=1340&&Math.abs(z44-bankZ89(x44))<5)updated=x44>=905&&x44<=1165?'Strandpromenaden · Långbänken':'Strandpromenaden · Hjovieran'
 if(walk&&x44>=778&&x44<886&&beltNorth95(x44,z44-lineNorth95(x44))>.09)updated='Jönköpingsvägen'
if(walk&&x44>=671&&x44<=697&&z44>=171.2&&z44<=203.4)updated=x44<678&&z44<186?'Fiskaregränd · Trappan':'Fiskaregränd 1 · Wallinsstugan'
 if(walk&&x44>827&&x44<846&&z44>=148.7&&z44<178)updated='Jönköpingsvägen 9'
 if(walk&&onNeck94(x44,z44))updated='Jönköpingsvägen · Gårdhemsvägen'
if(walk&&x44>=1338&&x44<1419.75&&Math.abs(z44-pathEnd93(x44))<7.7)updated=x44>=1409?'Gamla Landsvägen':'Hjovieran · Södra strandstigen'
if(walk&&x44>1085&&x44<1094&&z44>40&&z44<bankZ89(x44)-1.75)updated='Hjovieran · Södra badplatsen'
 if(walk&&x44>894&&x44<907&&z44<115)updated='Hjovieran · Norra badbryggan'
 if(updated!==label34){label34=updated;document.dispatchEvent(new Event('place34'))}
}
let due80=false
function changed80(){
 if(due80)return
 due80=true
 queueMicrotask(()=>{due80=false;updatePlace80()})
}
document.addEventListener('spawn80',changed80)
document.addEventListener('visibilitychange',changed80)
box.addEventListener('close',changed80)
setInterval(updatePlace80,250)
changed80()
const initial=location.hash.match(/^#plats-(\d+)$/)
if(initial&&entries[+initial[1]])place(+initial[1])
})()



// From the inner camping lanes, low town details are screened by successive
// hedges and woodland. Keep terrain-scale surfaces, canopy instances, sky and the main lake.
// Scoped to the walking camera and restored after render, never used for picks.
{
 const before84=draw,pool84=[],bound84=new T.Sphere()
 const last84=V(0,-9999,0),previous84=V(0,-9999,0),look84=V(),south84=quay12(-3,0).sub(quay12(-4,0)).normalize()
 const far84=[],masks84=[]
 let pending84=true
 draw=function(){
    const jump84=previous84.distanceToSquared(cam.position)>2500
    previous84.copy(cam.position)
    if(jump84){last84.y=-9999;return before84()}
    if(!walk||frames<4||cam.position.y>10.9)return before84()
    const [x,z]=local12(cam.position)
    if(x> -834||x< -1170||z> -36||z< -224)return before84()
    cam.getWorldDirection(look84)
    if(look84.dot(south84)<-.32)return before84()
    if(pending84){
      pending84=false
      scene.traverse(o=>{
         if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||o===water||o===sky||!o.frustumCulled||o.children.length||o.material?.isShaderMaterial)return
         const g=o.geometry
         if(!g.boundingSphere)g.computeBoundingSphere()
         if(g.boundingSphere.radius<185)pool84.push(o)
      })
    }
    if(last84.distanceToSquared(cam.position)>16){
       last84.copy(cam.position)
       const edge=Math.min(-x-834,-z-36,z+224)
       const limit=1600-995*T.MathUtils.smoothstep(edge,0,45)
       far84.length=0
       for(const o of pool84){
          if(!o.geometry.boundingSphere)continue
          const b=bound84.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld)
          if(b.radius>185||b.center.y>53||b.center.distanceToSquared(cam.position)<(limit+b.radius)**2)continue
          far84.push(o)
       }
    }
    for(let i=0;i<far84.length;i++){
       masks84[i]=far84[i].layers.mask
       far84[i].layers.mask=0
    }
    try{return before84()}finally{for(let i=0;i<far84.length;i++)far84[i].layers.mask=masks84[i]}
 }
}
