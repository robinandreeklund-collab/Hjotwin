async function json29(name){
 try{let r=await fetch(name+'29.json',{cache:'no-store',signal:AbortSignal.timeout(60000)});if(r.ok)return await r.json()}catch(e){console.warn(name,e)}
}
function nearest29(f){
 if(!f||Math.abs(Date.now()-Date.parse(f.created))>10800000)return
 return f.rows.find(x=>Math.abs(Date.parse(x.time)-Date.now())<=1800000)
}
async function weather29(){
 const x=nearest29((await json29('town'))?.forecast)
 if(!x)return
 const s=x.symbol_code
 return {source:'SMHI',cloud_cover:x.cloud_area_fraction*12.5,temperature_2m:x.air_temperature,wind_speed_10m:x.wind_speed,wind_direction_10m:x.wind_from_direction,
 weather_code:[11,21].includes(s)?95:s===7?45:0,snowfall:[15,16,17,25,26,27].includes(s)?1:0,precipitation:s>=8?1:0}
}
;(()=>{
 const box=document.createElement('div'),menu=$('data29'),labels={bad:'Bad',lake:'Vättern',sky:'Väder',town:'Service',rent:'Hyr'}
 box.id='facts29';box.hidden=true;box.setAttribute('role','region');box.setAttribute('aria-label','Hjodata')
 document.body.append(box)
 const node=(parent,tag,t='',cl='')=>{let e=document.createElement(tag);e.className=cl;e.textContent=t;parent.append(e);return e}
 const head=node(box,'section'),main=node(box,'div')
 const btn=(p,t,fn,cl)=>{const a=node(p,'button',t,cl);a.onclick=fn;return a}
 const hide=()=>{box.hidden=true;menu.classList.remove('on');menu.setAttribute('aria-expanded','false')}
 btn(head,'×',hide).setAttribute('aria-label','Stäng Hjodata');node(head,'h2','Hjodata')
 const tabs=node(head,'div')
 let tab='bad',site='',town,bad,services,run=0
 const date=(v,time=false)=>v?new Date(v).toLocaleString('sv-SE',{timeZone:'Europe/Stockholm',dateStyle:'medium',...(time?{timeStyle:'short'}:{})}):'okänt datum'
 const fmt=(n,unit='')=>Number.isFinite(n)?n.toLocaleString('sv-SE')+unit:'Saknas'
 const link=(p,t,u)=>{if(!u?.startsWith('https://'))return;let a=node(p,'a',t+' ↗');a.href=u;a.target='_blank';a.rel='noopener noreferrer'}
 const card=t=>{let a=node(main,'article');if(t)node(a,'h3',t);return a}
 const line=(a,t,c)=>node(a,'p',t,c)
 const visit=(a,i,t)=>{node(a,'br');btn(a,t,()=>{hide();stop();place(i)},'visit')}
 const stamp=(a,v)=>line(a,'Hämtat '+date(v,true),'sub')
 const swedish32=(days=0)=>new Date(Date.now()+days*86400000).toLocaleDateString('sv-SE',{timeZone:'Europe/Stockholm'})
 const state32={date:swedish32(1),hour:18,busy:false,filter:'',all:false}
 const address32='https://hjo.rbok.se/boka-resurser'
 function nearby32(n){
  if(n.startsWith('Bastu'))return 29
  if(n.startsWith('Estrid Ericsonskolans'))return 59
  if(n.startsWith('Guldkroksskolans'))return 53
  if(n.startsWith('Stora Torget'))return 3
  if(n.startsWith('Kulturkvarteret'))return n.includes('Park')?86:85
  if(n.includes('Bellevueterassen'))return 34
  if(n.includes('Stadsparken'))return 18
 }
 function rent32(){
  const s=state32,a=card('Hyr i Hjo')
  line(a,'Sök en timme i kommunens bokningskalender.','sub')
  const row=node(a,'div','','when32')
  const day=node(row,'input');day.type='date';day.min=swedish32();day.max=swedish32(30);day.value=s.date;day.setAttribute('aria-label','Datum')
  const hour=node(row,'select');hour.setAttribute('aria-label','Timme')
  for(let i=6;i<=22;i++)hour.add(new Option(String(i).padStart(2,'0')+'.00–'+String(i+1).padStart(2,'0')+'.00',String(i),false,i===s.hour))
  const clear=()=>{s.date=day.value;s.hour=+hour.value;s.data=null;s.error='';s.filter='';s.all=false;results.replaceChildren()}
  day.onchange=hour.onchange=clear
  const go=btn(a,s.busy?'Kontrollerar hos Rbok …':'Sök lediga tider',async()=>{
   if(!day.value||!day.reportValidity())return
   clear();s.busy=true;render()
   try{
    const response=await fetch('/times32',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({date:s.date,hour:s.hour}),signal:AbortSignal.timeout(55000)})
    const data=await response.json()
    if(!response.ok||!data.resources)throw Error(data.error||'Ingen bekräftad sökning.')
    s.data=data
   }catch(e){s.error=e.message.includes('Rbok')||e.message.includes('Välj')||e.message.includes('Vänta')||e.message.includes('sökning')?e.message:'Sökningen misslyckades. Använd Rbok direkt.'}
   finally{s.busy=false;if(tab==='rent')render()}
  },'visit')
  day.disabled=hour.disabled=go.disabled=s.busy
  link(a,'Öppna Rbok',address32)
  if(s.busy)line(a,'Jämför tillgängliga och ej tillgängliga resurser. Det tar normalt några sekunder.')
  const results=node(main,'div')
  if(s.error)line(node(results,'article'),s.error,'warn')
  if(!s.data)return
  const {resources,checked,start,end}=s.data
  const count=resources.filter(q=>q.available).length
  const intro=node(results,'article')
  node(intro,'h3',count+' av '+resources.length+' i Rboks lediga urval')
  line(intro,date(s.date)+' · '+start+'–'+end)
  line(intro,'Kontrollerat '+date(checked,true)+' · svensk tid','sub')
  line(intro,'Tider kan ändras. Kontrollera villkor och boka eller skicka förfrågan hos Rbok.','warn')
  const input=node(intro,'input');input.type='search';input.placeholder='Filtrera, t.ex. bastu eller Park';input.value=s.filter;input.setAttribute('aria-label','Filtrera resurser')
  const toggle=btn(intro,'',()=>{s.all=!s.all;showRows()})
  const list=node(results,'div')
  function showRows(){
   toggle.textContent=s.all?'Visa enbart lediga':'Visa även övriga'
   list.replaceChildren()
   for(const q of resources){
    if((!s.all&&!q.available)||!q.name.toLowerCase().includes(s.filter.toLowerCase().trim()))continue
    let item=node(list,'article')
    node(item,'h3',q.name);line(item,q.available?'Tillgänglig enligt Rbok':'Ej tillgänglig enligt Rbok',q.available?'yes32':'sub')
    const pos=nearby32(q.name)
    if(pos!=null)btn(item,'Visa området',()=>{hide();stop();place(pos)})
    if(q.available)link(item,'Till Rbok',address32)
   }
   if(!list.children.length)line(node(list,'article'),'Inga träffar i det här urvalet.')
  }
  input.oninput=()=>{s.filter=input.value;showRows()};showRows()
 }


 function render(){
  main.replaceChildren();box.scrollTop=0
  for(const a of tabs.children)a.classList.toggle('on',a.dataset.id===tab)
  if(tab==='rent'){rent32();return}else if(tab==='bad'){
   if(bad?.sites.length){
    const a=card('Badvatten · sjöprov'),sel=node(a,'select');sel.setAttribute('aria-label','Välj badplats')
    for(const s of bad.sites)sel.add(new Option(s.name,s.id,false,s.id===site))
    sel.onchange=()=>{site=sel.value;render();main.querySelector('select').focus()}
    const s=bad.sites[sel.selectedIndex]
    node(a,'strong',fmt(s.temperature,' °C')+(s.temperature!=null?' vid provet':''))
    line(a,date(s.sampleDate)+' · '+(s.quality||'Ingen bedömning')+' · '+(s.algae||'Algdata saknas'))
    line(a,s.advisory?'Avrådan · '+s.advisory:'Provet gäller provdagen. Kontrollera aktuella avrådanden hos HaV före bad.','warn')
    link(a,'HaV · badplats',s.url);link(a,'Provpunkt · OSM','https://www.openstreetmap.org/?mlat='+s.lat+'&mlon='+s.lon+'#map=17/'+s.lat+'/'+s.lon)
    const details=node(a,'details');node(details,'summary','Bakterier och tidigare prover')
    line(details,'E. coli '+(s.eColi??'–')+' · Enterokocker '+(s.enterococci??'–'))
    line(details,(s.classificationYear||'')+' · '+(s.classification||'Ingen årsbedömning'))
    for(const h of s.history.slice(1,6))line(details,date(h.sampleDate)+' · '+fmt(h.temperature,' °C')+' · '+h.quality)
    stamp(a,s.fetchedAt)
    if(s.name.includes('Strandpromenaden')){
 node(a,'br');visit(a,thermTrip91.id,'Badtermometern');visit(a,pierEntry89.id,'Norra bryggan');visit(a,southPier90.id,'Södra badplatsen');visit(a,seatView89.id,'Långbänken')
 }
 if(s.name.includes('Guldkroken'))visit(a,27,'Visa stranden i 3D')
   }
   for(const s of [meter91.current()||{name:'Vättern',note:'Aktuellt värde saknas',url:'https://hjoenergi.se/badtemperaturer/'},...(bad?.sensors||[]).filter(s=>s.name!=='Vättern')]){
    let a=card(s.name+' · Hjo Energi')
    if(s.temperature!=null)node(a,'strong',fmt(s.temperature,' °C'))
    line(a,s.observedAt?date(s.observedAt,true):s.note,'warn');if(s.fetchedAt)stamp(a,s.fetchedAt);link(a,'Mätvy',s.url)
   }
  }else if(tab==='lake'&&town?.lake){
   const {rows,url,fetchedAt}=town.lake,[d,v,q]=rows.at(-1),a=card('Vattenstånd · Motala')
   node(a,'strong',(v/100).toFixed(2).replace('.',',')+' m')
   line(a,date(d)+' · SMHI:s arkiv · '+({O:'okontrollerat',G:'kontrollerat',Y:'grovt kontrollerat'}[q]),'warn')
   const vs=rows.map(r=>+r[1]),lo=Math.min(...vs),hi=Math.max(...vs)
   const points=vs.map((v,i)=>[4+310*i/Math.max(1,vs.length-1),72-(v-lo)*64/Math.max(1,hi-lo)].join(',')).join(' ')
   const chart=node(a,'div');chart.innerHTML='<svg viewBox="0 0 318 80" aria-hidden="true"><polygon points="4,78 '+points+' 314,78" fill="#6ed9ce22"/><polyline fill="none" stroke="#83e4d7" stroke-width="2.5" points="'+points+'"/></svg>'
   line(a,date(rows[0][0])+' – '+date(d)+' · '+(hi-lo)+' cm mellan lägsta och högsta värdet')
   line(a,'Station 154 ligger i Motala. Arkivet kan ligga efter stationssidan. Värdet styr inte höjden i 3D-vyn.')
   stamp(a,fetchedAt);link(a,'SMHI · senaste nivå','https://www.smhi.se/vader/observationer/observationer/station/154');link(a,'Arkiv · CSV',url);visit(a,13,'Visa hamnen')
  }else if(tab==='sky'){
   const f=town?.forecast,x=nearest29(f),a=card('Hjo · punktprognos')
   if(x){
    node(a,'strong',fmt(x.air_temperature,' °C')+' · '+fmt(x.wind_speed,' m/s'))
    line(a,date(x.time,true)+' · '+fmt(x.wind_from_direction,'°')+' · '+fmt(x.cloud_area_fraction*12.5,' % moln'))
    stamp(a,f.fetchedAt);link(a,'SMHI · SNOW',f.url)
   }else line(a,'Ingen färsk SMHI-prognos. Vyn kan använda Open-Meteo som reserv.')
   visitWeather(a)
   const b=card('Visingsö A · cirka 24 km från Hjo')
   for(const [k,t,u] of [[1,'Luft',' °C'],[4,'Vind',' m/s'],[3,'Riktning','°'],[6,'Fukt',' %'],[7,'Timregn',' mm'],[5,'Dygnsnederbörd',' mm']]){
    const r=town?.[k],c=k===5?card('Hjo · nederbörd'):b
    if(r){line(c,t+' '+fmt(r.value,u)+' · '+date(r.date,true),Date.now()-r.date>10800000?'warn':'');if(k===1||k===5)link(c,'SMHI · observationer',r.url)}
   }
  }else if(tab==='town'){
   for(const s of services||[]){const a=card(s.name);line(a,s.summary);line(a,'Kontrollerat '+date(s.checked),'sub');link(a,'Hjo kommun',s.url);if(s.name.includes('bastun'))btn(a,'Hitta tider',()=>{tab='rent';render()});if(s.place!=null)visit(a,s.place,'Visa området')}
   if(town?.people){const p=town.people,a=card('Hjo kommun');line(a,fmt(p.value,' invånare')+' den 31 december '+p.year);link(a,'Kolada · SCB',p.url)}
  }
  if(!main.children.length)card('Uppgifter saknas för tillfället.')
 }
 function visitWeather(a){node(a,'br');btn(a,'Använd prognosen i 3D',()=>{hide();getWeather()},'visit')}
 for(const [k,v] of Object.entries(labels))btn(tabs,v,()=>{tab=k;render()}).dataset.id=k
 async function show(){
  box.hidden=false;menu.classList.add('on');menu.setAttribute('aria-expanded','true');catalog.hidden=true;panel.hidden=true;openPlaces22(false)
  const id=++run;if(tab==='rent'){render();if(town)return} else if(!town)main.textContent='Hämtar uppgifter …'
  const result=await Promise.all(['town','bad','service'].map(json29))
  if(id===run){[town,bad,services]=result;if(tab!=='rent')render()}
 }
 menu.onclick=()=>{
 if(!box.hidden)return hide()
 const [x,z]=local12(walk?walker:cam.position)
 if(x>587&&x<1341&&Math.abs(z-bankZ89(x))<28){site='SE0A21497000006280';tab='bad'}
 else if(x<587&&site==='SE0A21497000006280')site=''
 show()
}
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
 for(const ev of ['pointerdown','wheel','click'])box.addEventListener(ev,e=>e.stopPropagation())
 document.addEventListener('click',e=>{if(!box.hidden&&e.target!==menu&&!box.contains(e.target))hide()})
 const requested=new URLSearchParams(location.search).get('data')
 if(Object.hasOwn(labels,requested)){tab=requested;if(tab==='bad')place(27);if(tab==='rent')place(29);show()}
})()

