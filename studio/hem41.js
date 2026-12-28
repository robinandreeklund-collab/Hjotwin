import {mount,volume} from './house33.js'
const $=id=>document.getElementById(id),put=(p,t,v='',cl='')=>{let e=document.createElement(t);e.textContent=v;e.className=cl;p.append(e);return e}
const read=k=>JSON.parse(localStorage.getItem('hem33'+k)||'null'),save=(k,v)=>localStorage.setItem('hem33'+k,JSON.stringify(v))
let data,tab='all',current,model,only=false,favorites=read('saved')||[],prefs=read('prefs')||{},last=read('last')||new Date().toISOString()
if(!read('last'))save('last',last)
const fmt=n=>n?.toLocaleString('sv-SE'),price=n=>n?fmt(n)+' kr':'Pris saknas',date=s=>s?new Date(s).toLocaleString('sv-SE',{timeZone:'Europe/Stockholm',dateStyle:'medium',timeStyle:'short'}):'Ingen kontakt'
const matches=x=>(!prefs.price||x.price&&x.price<=prefs.price)&&(!prefs.area||x.area>=prefs.area)&&(!prefs.rooms||x.rooms>=prefs.rooms)&&(!prefs.term||[x.address,x.locality].join(' ').toLowerCase().includes(prefs.term.toLowerCase()))
function sketch(x){
 if(!x.shape)return ''
 const a=x.shape.map(q=>q[0]),b=x.shape.map(q=>q[1]),m=(Math.max(...a)+Math.min(...a))/2,n=(Math.max(...b)+Math.min(...b))/2,k=62/Math.max(1,Math.max(...a)-Math.min(...a),Math.max(...b)-Math.min(...b))
 const pts=x.shape.map(([x,y])=>[45+(x-m)*k,42-(y-n)*k].join(',')).join(' ')
 return '<svg viewBox="0 0 90 85" aria-hidden="true"><rect width="90" height="85" fill="#dbe4d7"/><path d="M0 21H90M0 42H90M0 63H90M22 0V85M45 0V85M68 0V85" stroke="#c3d2c2" stroke-width=".7"/><polygon points="'+pts+'" fill="#aec1a6" transform="translate(2 3)"/><polygon points="'+pts+'" stroke="#547162" stroke-width="1.2" fill="#fffbed"/></svg>'
}
function show(x){
 const same=current?.id===x.id;current=x
 if(!same||!model){
  model?.dispose();model=null;history.replaceState(null,'','#'+x.id)
  $('render').replaceChildren()
  try{if(x.model)model=mount($('render'));else if(x.shape)model=volume($('render'),x.shape)}catch{model=null}
  if(!model)$('render').innerHTML=sketch(x)
  $('reset').hidden=$('drag').hidden=!model
 }
 $('badge').textContent=!model?'3D-vy saknas':x.model?'3D-skiss · uppskattad fasad':'Byggnadsvolym · antagen höjd'
 $('area').textContent=(x.locality||'Hjo kommun')+'   /   '+(x.kind||'Villa')
 $('address').textContent=x.address;$('price').textContent=price(x.price)
 $('stats').replaceChildren()
 for(const q of [x.area&&fmt(x.area)+' m²',x.rooms&&fmt(x.rooms)+' rum',x.lot&&fmt(x.lot)+' m² tomt',x.year&&'Byggår '+x.year])if(q)put($('stats'),'span',q)
 const s=data.sources[x.source]
 $('details').textContent=x.broker+' · '+(s.error?'Senast känd uppgift. ':'')+(x.model?'Möjlig huskontur, 4,8 m från kartpunkten. Färg, takform och fönster är uppskattade.':x.shape?'Kartpunkten '+(x.gap?'ligger '+fmt(x.gap)+' m från en möjlig byggnad.':'ligger i byggnadskonturen.')+' Höjden 3,3 m är schematisk.':'Ingen säker matchning till en byggnad.')
 $('open').href=x.url;$('map').hidden=!x.lat
 const east=(x.lon-14.2815)*58488.06533-724.7152,south=(58.3045-x.lat)*111360-320.284
 $('city').hidden=!(Math.abs(east)<1310&&east<790&&Math.abs(south)<1300);$('city').href='city98.html?house='+x.id
 if(x.lat)$('map').href='https://www.openstreetmap.org/?mlat='+x.lat+'&mlon='+x.lon+'#map=18/'+x.lat+'/'+x.lon
 const saved=favorites.includes(x.id)
 $('fav').textContent=saved?'♥':'♡';$('fav').setAttribute('aria-pressed',String(saved));$('fav').setAttribute('aria-label',saved?'Ta bort från sparade':'Spara hus')
 $('edit').hidden=!x.model||!model
 if(x.model&&model){const c=read('color')||'#9b372b';model.tint(c);$('sample').style.background=c}
 for(const a of $('items').children)a.classList.toggle('selected',a.dataset.id===x.id)
}
function render(){
 const term=$('find').value.trim().toLowerCase(),sort=$('sort').value
 const filter=x=>(!only||matches(x))&&(!term||[x.address,x.locality,x.broker].join(' ').toLowerCase().includes(term))
 const rows=data.items.filter(x=>filter(x)&&(tab!=='saved'||favorites.includes(x.id)))
 rows.sort((a,b)=>({model:Number(!!b.model)-Number(!!a.model),low:(a.price||1e12)-(b.price||1e12),high:(b.price||0)-(a.price||0),area:(b.area||0)-(a.area||0),first:b.first.localeCompare(a.first)})[sort])
 const changes=data.events.filter(e=>filter(e.item)),eventView=tab==='events'
 for(let b of document.querySelectorAll('nav button'))b.classList.toggle('current',b.dataset.tab===tab)
 $('only').textContent=only?'✓ Mina villkor':'Mina villkor'
 $('sort').hidden=eventView
 $('detail').hidden=$('rail').hidden=eventView||!rows.length
 const empty=$('empty');empty.hidden=!$('rail').hidden;empty.replaceChildren()
 const alerts=data.events.filter(e=>e.time>last&&matches(e.item))
 $('notice').hidden=!alerts.length
 $('notice').textContent=alerts.length+' ändringar matchar din bevakning. Öppna Händelser för att se dem.'
 $('check').textContent=Object.values(data.sources).some(s=>s.error)?'En källa svarar inte · senaste kända uppgifter visas':(data.checked?'Kontrollerat '+date(data.checked):'Inväntar första uppdateringen')+' · var sjätte timme medan servern körs'
 if(eventView){
  put(empty,'h2','Händelser')
  put(empty,'p','Nya annonser, prisändringar och försvunna träffar sedan första kontrollen.','note')
  if(!changes.length)put(empty,'p','Inga ändringar i urvalet ännu.')
  for(const e of changes){let row=put(empty,'div','','end');put(row,'span',e.item.address+' · '+({new:'Ny annons',price:price(e.previous)+' → '+price(e.item.price),gone:'Visas inte längre hos källan'})[e.type]);put(row,'small',date(e.time))}
  return
 }
 if(!rows.length){put(empty,'h2',tab==='saved'?'Inga sparade hus i urvalet':'Inga träffar');put(empty,'p',tab==='saved'?'Tryck på hjärtat för att spara ett hus.':'Prova ett bredare urval.');return}
 $('count').textContent=rows.length+(rows.length===1?' annons':' annonser')
 $('items').replaceChildren()
 for(let x of rows){
  const btn=put($('items'),'button','','match');btn.innerHTML=sketch(x);btn.dataset.id=x.id
  const txt=put(btn,'div');put(txt,'strong',x.address);put(txt,'small',[x.locality||'Hjo kommun',x.area&&fmt(x.area)+' m²',x.rooms&&fmt(x.rooms)+' rum'].filter(Boolean).join(' · '));put(txt,'b',price(x.price))
  put(btn,'i',favorites.includes(x.id)?'♥':'›');btn.onclick=()=>{show(x);if(innerWidth<951)$('detail').scrollIntoView({behavior:'smooth'})}
 }
 show(rows.find(x=>x.id===(current?.id||location.hash.slice(1)))||rows[0])
}
function dialog(title){
 const b=$('body');b.replaceChildren();put(b,'h2',title);$('modal').showModal();return b
}
$('modal').querySelector('.x').onclick=()=>$('modal').close()
$('reset').onclick=()=>model?.home()
$('fav').onclick=()=>{favorites=favorites.includes(current.id)?favorites.filter(id=>id!==current.id):[...favorites,current.id];save('saved',favorites);render()}
$('only').onclick=()=>{only=!only;render()}
$('find').oninput=$('sort').onchange=render
for(const btn of document.querySelectorAll('nav button'))btn.onclick=()=>{tab=btn.dataset.tab;if(tab==='events'){last=new Date().toISOString();save('last',last)}render()}
$('watch').onclick=()=>{
 const b=dialog('Min bevakning')
 put(b,'p','Spara ett lokalt urval. Nya träffar och ändringar visas här i tjänsten. Lämna fält tomma för alla hus.')
 const f=put(b,'form')
 for(const [key,name]of [['term','Adress eller ort'],['price','Högsta pris i kr'],['area','Minsta boarea i m²'],['rooms','Minsta antal rum']]){
  const i=put(put(f,'label',name),'input');i.name=key;i.type=key==='term'?'text':'number';i.value=prefs[key]||'';i.min=0;i.step='any'
 }
 put(f,'button','Spara bevakning','solid')
 f.onsubmit=e=>{e.preventDefault();prefs=Object.fromEntries(new FormData(f));save('prefs',prefs);only=true;$('modal').close();render()}
}
$('about').onclick=()=>{
 const b=dialog('Källor och täckning')
 for(const [k,s] of Object.entries(data.sources)){const a=put(b,'a',k+' ↗');a.href=s.url;a.target='_blank';a.rel='noopener';put(b,'small',(s.error?'Källfel · ':'')+(s.count??'–')+' annonser · '+date(s.checked))}
 put(b,'p','Kommunen är sökområdet. Urvalet är inte heltäckande. Boatlas är en sekundärkälla och kan visa inaktuella uppgifter. Samma hus kan förekomma hos flera källor.')
 put(b,'p','Tjänsten jämför annonslänkar. En borttagen annons behöver inte betyda att huset är sålt. Sparade val lagras i den här webbläsaren.')
 put(b,'p','Byggnadskonturer © Lantmäteriet. Modellerna är illustrationer av möjliga byggnader, inte uppmätta fasader.','note')
}
$('edit').onclick=()=>{
 const b=dialog('Prova en fasadfärg')
 put(b,'p','Välj en egen bild eller en bild du har tillstånd att använda. Klicka på fasaden för att välja färg. Bilden lämnar inte din webbläsare.')
 const file=put(b,'input');file.type='file';file.accept='image/jpeg,image/png,image/webp'
 const c=put(b,'canvas');c.id='ref';c.hidden=true
 const col=put(b,'input');col.type='color';col.style.height='52px';col.value=read('color')||'#9b372b'
 file.onchange=async()=>{if(!file.files[0])return;try{
 const img=await createImageBitmap(file.files[0]);const ratio=Math.min(400/img.width,275/img.height);c.width=Math.max(1,Math.round(img.width*ratio));c.height=Math.max(1,Math.round(img.height*ratio));c.style.width='auto';c.style.maxWidth='100%';c.getContext('2d').drawImage(img,0,0,c.width,c.height);img.close();c.hidden=false
 }catch{put(b,'p','Kunde inte läsa bilden.')}}
 c.onclick=e=>{const a=c.getBoundingClientRect(),rgb=c.getContext('2d').getImageData((e.clientX-a.left)*c.width/a.width,(e.clientY-a.top)*c.height/a.height,1,1).data;col.value='#'+Array.from(rgb.slice(0,3)).map(v=>v.toString(16).padStart(2,'0')).join('')}
 put(b,'button','Använd färgen','solid').onclick=()=>{save('color',col.value);$('modal').close();show(current)}
 put(b,'button','Återställ','line').onclick=()=>{save('color',null);$('modal').close();show(current)}
}
async function load(){
 try{const r=await fetch('homes33.json',{cache:'no-store'});if(!r.ok)throw Error();const v=await r.json();if(v.checked!==data?.checked){data=v;render()}}
 catch{$('check').textContent='Kunde inte hämta nya uppgifter. Kontrollera lokalservern.'}
}
load();setInterval(load,300000)
