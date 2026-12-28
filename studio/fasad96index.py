from pathlib import Path
src=Path("fasad96list.json").read_text(encoding="utf-8")
html="""<!doctype html><html lang="sv"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hjo • Strandpromenadens hus</title>
<style>
*{box-sizing:border-box}body{margin:0;color:#f1f5f4;background:#091c24;font:15px/1.45 system-ui}a{color:#65dfdf}main{max-width:1780px;margin:auto;padding:20px}h1{font-size:clamp(25px,3vw,42px);line-height:1.07;letter-spacing:-.03em;margin:4px 0 10px}p{margin:5px 0 10px}small,footer{color:#adc4cd}nav{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0;align-items:center}select,input,button{background:#18333d;color:#eef8fc;border:1px solid #42616a;border-radius:6px;padding:8px;font:inherit}button{cursor:pointer}input{min-width:170px;width:235px}section{display:grid;grid-template-columns:52% 48%;gap:12px}#panel{position:relative}img{width:100%;display:block}#mark{position:absolute;border:3px solid white;box-shadow:0 0 0 2px #df3282,0 0 0 7px #df328245;transform:translate(-50%,-50%);border-radius:50%;width:48px;height:48px;pointer-events:none}.list{overflow:auto;max-height:73vh}table{border-collapse:collapse;font-size:13px;width:100%;white-space:nowrap}th{position:sticky;top:0;background:#25414b;text-align:left}td,th{padding:9px 7px;border-bottom:1px solid #24414b}tbody tr{cursor:pointer}tbody tr:hover,.current{background:#245461}#detail{padding:14px;background:#13313b;margin:8px 0;min-height:130px}footer{margin-top:16px;max-width:1000px}b{color:#ffdf62}#photo{cursor:crosshair}@media(max-width:980px){section{display:block}.list{max-height:52vh}main{padding:11px}}
</style>
<main><small>HJO  /  INVENTERING V96  /  UTGÅNGSLÄGE V95</small>
<h1>Husen vid Strandpromenaden</h1>
<p>Långgatan – Gamla Landsvägen · 861 m gångväg · 171 byggnadsdelar i Lantmäteriets karta och 8 extra konturer i OpenStreetMap.</p>
<nav><input id="q" placeholder="Sök FID, gata eller namn" aria-label="Sök"><select id="sheet" aria-label="Kartblad"><option value="">Alla kartblad</option></select><select id="priority" aria-label="Prioritet"><option value="">Alla prioriteringar</option><option value="1">P1 · första kontroller</option><option value="2">P2 · gatumiljö</option><option value="3">P3 · bakre miljö</option></select><select id="status" aria-label="Status"><option value="">Alla statusar</option></select><button id="reset">Rensa</button> <span id="hits"></span></nav>
<section><div><div id="panel"><img id="photo" alt="Flygfoto med gångväg och byggnadskonturer"><div id="mark"></div></div>
<p><a id="open" target="_blank">Öppna kartan i full storlek</a> · Välj ett hus på bilden eller i tabellen.</p>
<small><span style="color:#49f7d8">Turkos</span> V90/V93 · <span style="color:#ff795d">Korall</span> låg eller ingen takträff · <span style="color:#fca5fc">Rosa</span> enbart OSM · <b>Gul</b> P1–P2 · ljusgrå P3</small></div>
<div><div id="detail"></div><div class="list"><table><thead><tr><th>FID</th><th>P</th><th>Adress</th><th>Status</th><th>Tak</th><th>Gångväg</th></tr></thead><tbody id="rows"></tbody></table></div></div></section>
<footer>Tak avser andel av kartkonturen som täcks av Tak.bin före specialmodeller. Mark och laser P92 är indikationer i meter över lokalt nollplan. Frågetecken anger osäker koppling. Ett streck betyder att adress saknas i uttaget. Ljusa blå linjen följer gångvägen enligt OpenStreetMap. Vättern är upptill.<br>
<a href="fasad96.csv">CSV</a> · <a href="fasad96.geojson">GeoJSON</a> · <a href="fasad96.md">Metod och källor</a> · © Lantmäteriet och <a href="https://www.openstreetmap.org/copyright">OpenStreetMap-bidragsgivare</a>.</footer></main>
<script>
const data=DATA,el=s=>document.getElementById(s),fields=['q','sheet','priority','status'];let chosen='69',filtered=[]
for(let i=1;i<7;i++)el('sheet').add(new Option('Karta '+i+' · x '+(450+i*140)+'–'+(590+i*140),i))
for(let s of [...new Set(data.map(b=>b.status))].sort())el('status').add(new Option(s,s))
function show(b){
 if(!b){el('mark').hidden=true;el('detail').textContent='Ingen träff.';return}
 chosen=b.key;el('mark').hidden=false
 let f='studio/fasad96karta'+b.sheet+'.jpg';el('open').href=f;el('photo').src=f;el('mark').style.left=b.mapx+'%';el('mark').style.top=b.mapy+'%'
 el('detail').innerHTML='<b>'+b.key+' · '+b.address+'</b> · '+b.evidence+' · '+b.status+'<br>'+b.note+'<br><small>Karta '+b.sheet+' · x '+b.x+' / z '+b.z+' · '+b.area+' m² · '+b.nearline+' · '+b.typ+'<br>Mark '+b.grade+' · laser P92 '+b.altitude+' · '+b.laser+' punkter '+(b.osm?' · <a target="_blank" href="https://www.openstreetmap.org/way/'+b.osm+'">OSM '+b.osm+'</a>':'')+'</small>'
 for(let t of el('rows').children)t.classList.toggle('current',t.dataset.key===chosen)
}
function update(){const [q,s,p,t]=fields.map(k=>el(k).value.trim().toLowerCase())
 filtered=data.filter(b=>(!s||b.sheet==s)&&(!p||b.rank==p)&&(!t||b.status.toLowerCase()===t)&&[b.key,b.address,b.note,b.osm].join(' ').toLowerCase().includes(q))
 el('hits').textContent=filtered.length+' av '+data.length
 el('rows').innerHTML=filtered.map(b=>'<tr tabindex="0" data-key="'+b.key+'"><td style="color:'+b.color+'">'+b.key+'</td><td>'+b.rank+'</td><td>'+b.address+'</td><td>'+b.status+'</td><td>'+b.ratio+' %</td><td>'+Math.round(b.dist)+' m</td></tr>').join('')
 for(let [i,t]of [...el('rows').children].entries()){t.onclick=()=>show(filtered[i]);t.onkeydown=e=>{if(e.key==='Enter')t.click()}}
 show(filtered.find(b=>b.key===chosen)||filtered[0])}
fields.forEach(k=>el(k).oninput=update)
el('reset').onclick=()=>{fields.forEach(k=>el(k).value='');chosen='69';update()}
el('photo').onclick=e=>{let r=e.target.getBoundingClientRect(),q=data.find(b=>b.key===chosen);if(!q)return
 let dist=b=>Math.hypot((e.clientX-r.left)-r.width*b.mapx/100,(e.clientY-r.top)-r.height*b.mapy/100)
 let b=filtered.filter(b=>b.sheet===q.sheet).sort((a,b)=>dist(a)-dist(b))[0];if(!b)return;show(b)
 el('rows').querySelector('.current')?.scrollIntoView({block:'nearest'})}
update()
</script></html>"""
Path("../fasad96.html").write_text(html.replace("DATA",src),encoding="utf-8")

