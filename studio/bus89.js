const buses89=(()=>{
 const {root,track,L,marks,vehicles,sample,coach,drive,posts}=station89
 const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Stockholm',dateStyle:'short',timeStyle:'medium',hourCycle:'h23'})
 const ui=document.createElement('section');ui.hidden=true
 ui.style.cssText='position:fixed;top:82px;left:16px;z-index:10;background:#10292dee;color:#fff;padding:14px 16px;border:1px solid #fff3;border-radius:16px;font:14px/1.5 system-ui;width:min(311px,calc(100vw - 64px));box-shadow:0 10px 24px #08192333;backdrop-filter:blur(14px);font-variant-numeric:tabular-nums'
 ui.innerHTML='<div style="display:flex;justify-content:space-between"><strong>Hjo busstation</strong><time style="color:#ffdc91"></time></div><div style="font-size:12px;color:#bcdad9"></div><div style="margin:9px 0"></div><a style="color:#badcde;font-size:12px" target="_blank" rel="noopener" href="https://www.vasttrafik.se/reseplanering/mer-om-reseplanering/avgangstavla/">Västtrafiks avgångstavla ↗</a>'
 ui.style.maxHeight='calc(100dvh - 200px)';ui.style.overflowY='auto';document.body.appendChild(ui)
 const [head,status,list]=ui.children
 const tabs=document.createElement('div')
 tabs.style.cssText='display:flex;gap:6px;margin:9px 0 2px'
 let dir='Nu'
 for(const name of ['Nu','Avgångar','Ankomster']){
 const b=document.createElement('button');b.textContent=name
 b.style.cssText='color:#fff;font:600 12px system-ui;background:#ffffff14;border-radius:20px;padding:5px 10px;border:none;cursor:pointer'
 b.onclick=()=>{dir=name;last=-1};tabs.appendChild(b)}
 ui.insertBefore(tabs,list)
 let preview=null,cache=[],stamp='',last=-1,liveData=[],nextFetch=0
 function rows(date){
 const id=times89.days[date],result=times89.patterns[id]
 return (result||[]).map(([time,n,p,name])=>({date,time,n,p,name,t:3600*Number(time.slice(0,2))+60*Number(time.slice(3))}))
 }
 function update(day){
 if(stamp===day)return
 const d=new Date(day+'T12:00Z')
 const add=i=>new Date(+d+i*86400000).toISOString().slice(0,10)
 cache=[...rows(add(-1)).filter(v=>v.t>=86340).map(v=>({...v,t:v.t-86400})),...rows(day),...rows(add(1)).map(v=>({...v,t:v.t+86400}))]
 stamp=day
 }
 function clock(ms){
 const [date,time]=fmt.format(ms).split(' '),[h,m,s]=time.split(':').map(Number)
 return {date,time,t:h*3600+m*60+s+(ms%1000)/1000}
 }
 function match(now){
 const fresh=now-liveData.at<90000&&now>=liveData.at
 const rows=cache.map(v=>({...v}))
 if(fresh)for(const e of liveData.events){
 const v=rows.find(r=>e.date===r.date&&r.n===e.n&&r.time===e.time&&!!r.p===e.out)
 if(!v)continue
 if(e.cancel)v.cancel=true
 if(e.delta!=null&&Math.abs(e.delta)<7200){v.t+=e.delta;v.estimate=true}
 if(e.out&&marks[e.platform])v.p=e.platform
 }
 return rows.sort((a,b)=>a.t-b.t)
 }
 function toggle(){
 if(preview){preview=null;last=-1;return}
 const now=Date.now(),a=clock(now);update(a.date)
 const e=match(now).find(r=>r.p&&!r.cancel&&r.t>a.t)
 if(e)preview={e,start:performance.now()}
 last=-1
 }
 function btime(t){return new Date(((t+86400)%86400)*1000).toISOString().slice(11,16)}
 function board(a,rows){
 head.lastChild.textContent=preview?btime(a.t)+' · Prov':a.time
 const rel=rows.filter(v=>v.t>=a.t-16&&v.t<a.t+86400)
 status.textContent=preview?'Provkörning · simulerad körning':times89.days[a.date]==null?'Tidtabell saknas för datumet':rel.some(v=>v.estimate||v.cancel)?'Västtrafik · prognoser markerade med ≈':'Västtrafik · planerade tider · ingen realtid'
 list.replaceChildren()
 tabs.hidden=!!preview;tabs.style.display=preview?'none':'flex'
 for(const b of tabs.children){const yes=b.textContent===dir;b.setAttribute('aria-pressed',String(yes));b.style.background=yes?'#ffdf98':'#ffffff14';b.style.color=yes?'#112927':'white'}
 const visible=rel.filter(v=>dir==='Nu'||!!v.p===(dir==='Avgångar')).slice(0,dir==='Nu'?4:7)
 if(!visible.length&&!preview)list.textContent='Inga fler tider inom 24 timmar.'
 if(preview&&!visible.includes(preview.e))visible.unshift(preview.e)
 for(const v of visible){
 if(v.t>=86400&&!list.querySelector('small')){
 const tomorrow=document.createElement('small');tomorrow.textContent='I morgon';tomorrow.style.color='#ffdf98';list.appendChild(tomorrow)}
 const row=document.createElement('div')
 row.style.cssText='display:grid;grid-template-columns:52px 37px 1fr 22px;gap:4px;padding:5px 0;border-top:1px solid #ffffff22;align-items:center;font-size:13px'
 for(const [j,label] of [v.cancel?'Inställd':(v.estimate?'≈':'')+btime(v.t),v.n,(v.p?'Till ':'Från ')+v.name.replace(' resecentrum','').replace(' busstation',''),v.p||'↓'].entries()){
 const cell=document.createElement('span');cell.textContent=label
 if(j===1)cell.style.cssText='text-align:center;padding:1px 2px;background:#126991;border-radius:4px;font-weight:bold'
 if(j===3||v.cancel)cell.style.color='#ffdf98'
 if(j===0&&v.t>=86400)cell.title="I morgon";row.appendChild(cell)
 }
 list.appendChild(row)}
 if(index===busIndex89){$('guided28').textContent=preview?'Tillbaka till nu':'Provkör nästa buss';$('guided28').disabled=!preview&&!rows.some(v=>v.p&&!v.cancel&&v.t>a.t)}
 }
 let active=[],refresh=''
 function tick(){
 const [x,z]=local12(walk?walker:cam.position)
 root.visible=Math.abs(x+218)<180&&Math.abs(z-230)<180
 const show=walk&&x>-259&&x< -180&&z>211&&z<251&&index===busIndex89
 if(!show&&preview){preview=null;last=-1}
 if(ui.hidden===show)ui.hidden=!show
 if(!root.visible){for(const b of vehicles)if(b.traffic89)b.traffic89.root.visible=false;return}
 const now=Date.now()
 if(now>nextFetch){nextFetch=now+30000;fetch('bus89live.json',{cache:'no-store'}).then(r=>r.json()).then(d=>{if(Array.isArray(d.events)){liveData=d;last=-1}}).catch(()=>{})}
 const a=clock(now);update(a.date)
 if(preview){a.t=preview.e.t-24+(performance.now()-preview.start)*.001;if(a.t>preview.e.t+22){preview=null;last=-1;return}}
 const second=Math.floor(a.t)
 if(last!==second||refresh!==stamp+show){refresh=stamp+show;last=second
 const rows=match(now)
 if(show)board(a,preview?[preview.e]:rows)
 active=(preview?[preview.e]:rows).filter(v=>!v.cancel&&Math.abs(v.t-a.t)<62)
 }
 let used=0
 const occupied=[]
 for(const e of active.slice().sort((a,b)=>(marks[b.p]||0)-(marks[a.p]||0))){
 const t=a.t-e.t,stop=marks[e.p||'D'],dwell=e.p?18:12
 const u=t+(e.p?dwell:0),sec=u<0?u:u>dwell?u-dwell:0
 let s=stop+Math.sign(sec)*(Math.abs(sec)<5?.4*sec*sec:4*Math.abs(sec)-10)
 for(const other of occupied)if(Math.abs(s-other)<12.65)s=other-12.65
 if(s<0||s>L)continue
 occupied.push(s)
 const bus=vehicles[used]||(vehicles[used]=coach());used++
 const a89=bus.traffic89??={car:true,root:{position:V()}}
 a89.root.visible=true;a89.speed=Math.min(4,Math.abs(sec)*.8)
 drive(bus,s,e,Math.max(0,Math.min(1,(u-.3)*1.5,(dwell-u-.42)*1.5)))
 }
 for(let i=0;i<vehicles.length;i++){
 const b=vehicles[i]
 if(i>=used){b.g.visible=false;b.traffic89.root.visible=false}
 else b.g.getWorldPosition(b.traffic89.root.position)
 }
 }
 document.addEventListener('place34',()=>{preview=null;last=-1;$('guided28').disabled=false})
 function blocks(p){
 const [x,z]=local12(p)
 if(x< -260||x> -176||z<210||z>260)return false
 for(const [u,v,l]of posts)if(Math.abs(x-u)<l/2+.24&&Math.abs(z-v)<1.33&&(Math.abs(z-v-.68)<.71||Math.abs(x-u)>l/2-.23))return true
 for(const {g}of vehicles)if(g.visible&&root.visible){
 const q=g.worldToLocal(p.clone().setY(g.position.y+1))
 if(Math.abs(q.x)<6.21&&Math.abs(q.z)<1.49)return true}
 return false
 }
 return {tick,toggle,blocks,clock,match,rows}
})()
