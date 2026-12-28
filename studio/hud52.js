// HUD V34. The original controls remain the owners of the simulation actions.
;(()=>{
 const id=x=>document.getElementById(x),q=x=>document.querySelector(x)
 function setup(){
  if(id('load')||!id('allPlaces22')||!id('facts29'))return
  observer.disconnect()
  const top=q('header'),foot=q('footer'),panel=q('aside'),more=id('actions'),shops=id('shops'),data=id('facts29'),atlas=id('allPlaces22'),guided=id('guided28'),hint=id('hint')
  const el=(parent,tag,key,text)=>{const a=document.createElement(tag);if(key)a.id=key;if(text)a.textContent=text;parent.append(a);return a}
  const btn=(p,k,t,fn)=>{const a=el(p,'button',k,t);a.type='button';a.onclick=fn;return a}
  const art={
   pin:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
   shop:'M4 11v9h16v-9M3 9l2-5h14l2 5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM10 20v-6h4v6M9 9l1-5m5 5-1-5',
   facts:'M3 6h18M3 18h18M3 12h18M8 3v6m8 0v6M6 15v6',
   info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v5m0-9v.4',
   more:'M4 7h16M4 12h16M4 17h16',
   map:'M3 5.5 9 3l6 2.5L21 3v15.5L15 21l-6-2.5L3 21ZM9 3v15.5M15 5.5V21',
   walk:'M15 4a1.6 1.6 0 1 1-3.2 0A1.6 1.6 0 1 1 15 4ZM6 13l1-4 5-1.6 3.5 4.5 3.5 1M12 8l-1.5 6 3.8 2.6.7 5M10.5 14l-2 4.7L5 21',
   next:'M5 12h14m-6-6 6 6-6 6',
   view:'M2 12S6 5 12 5s10 7 10 7-4 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
   route:'M4 20a2 2 0 1 1 4 0 2 2 0 1 1-4 0Zm12-16a2 2 0 1 1 4 0 2 2 0 1 1-4 0ZM8 20h8a4 4 0 0 0 0-8H8a4 4 0 0 1 0-8h8'
  }
  function icon(a,key,label){
   if(label){a.setAttribute('aria-label',label);a.title=label}
   const svg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+art[key]+'"/></svg>'
   a.style.setProperty('--icon34','url("data:image/svg+xml,'+encodeURIComponent(svg)+'")')
   a.classList.add('icon34')
  }
  document.body.classList.add('hud34')
  const loc=el(top,'div','loc34')
  top.prepend(loc);loc.append(q('header b'))
  const here=el(loc,'div','here34')
  const where=el(here,'strong','where34')
  where.setAttribute('aria-live','polite')
  const weather=el(here,'span','weather34')
  const strip=el(top,'div','strip34')
  strip.append(id('shopsBtn'),id('data29'),id('settings'))
  id('settings').textContent='Miljö'
  icon(id('shopsBtn'),'shop','Butiker')
  icon(id('data29'),'info','Hjodata')
  icon(id('settings'),'facts','Miljö')
  const wreck=btn(strip,'vrak41','Vrak',()=>location.assign(q('a[href*="deep"]').href))
  wreck.title='Dyk till vraken i Vättern'
  strip.append(id('audio'))
  const menu=btn(strip,'menu34','Mer',()=>toggle(more))
  icon(menu,'more','Mer')
  const dock=el(foot,'div','dock34')
  const routes=el(document.body,'section','routes34')
  const route=btn(dock,'route34','Promenader',()=>toggle(routes))
  icon(route,'route','Promenader')
  dock.prepend(atlas,guided)
  dock.append(id('perspective'),id('next28'))
  icon(atlas,'map','Alla platser · M')
  icon(guided,'walk')
  icon(id('next28'),'next','Nästa plats')
  icon(id('perspective'),'view')
  function caption(){
   const p=id('perspective')
   p.title=p.textContent;p.setAttribute('aria-label',p.textContent)
   if(atlas.textContent!=='Platser')atlas.textContent='Platser'
   route.hidden=!guided.hidden
   const info=window.placeState34?.()
   const label=info?.label||q('footer nav .on')?.textContent||'Stadsvandring'
   if(where.textContent!==label){where.textContent=label;where.title=label}
  }
  const cap=new MutationObserver(caption)
  for(const a of [atlas,id('perspective'),guided])cap.observe(a,{childList:true,attributes:true,attributeFilter:['hidden']})
  document.addEventListener('place34',caption);caption()
  const links=[...more.querySelectorAll('a:not(#sv)')]
  more.hidden=true;routes.hidden=true
  function section(a,label,trigger){
   const h=document.createElement('div')
   a.prepend(h);h.className='section34'
   el(h,'h2',null,label)
   const x=btn(h,null,'×',()=>{a.hidden=true;trigger.focus()});x.setAttribute('aria-label','Stäng '+label)
   a.setAttribute('aria-label',label)
  }
  section(more,'Mer i Hjo',menu)
  section(routes,'Promenader',route)
  panel.id=panel.id||'environment34'
  section(panel,'Miljö',id('settings'))
  const routeList=el(routes,'div','routeList34')
  el(more,'h3',null,'Upptäck')
  const row=el(more,'div','links34')
  if(links.length>=2){links[0].textContent='Hjo Hem ↗';links[1].textContent='Vrak i Vättern ↗'}
  const allWalk=btn(row,'allWalk34','Promenader',()=>toggle(routes))
  icon(allWalk,'route')
  row.append(...links,id('sv'))
  const rest=el(more,'div','rest34')
  el(rest,'h3',null,'Väder och vy')
  rest.append(id('status'),id('live'),id('level18'))
  const clean=btn(rest,'hide34','Dölj HUD · H',()=>{close();document.body.classList.add('clean')})
  clean.title='Tryck H eller Esc för att visa igen'
  const help=el(more,'p','help34','Dra för att titta. Gå med WASD eller piltangenterna. Skift ökar farten, M öppnar kartan, V växlar vy och H döljer menyerna. Avbryt med Esc.')
  const restore=btn(document.body,'restore34','Visa HUD',()=>document.body.classList.remove('clean'))
  const touch=matchMedia('(pointer:coarse)').matches
  if(touch){clean.textContent='Dölj HUD';help.textContent='Dra för att titta. Håll in Gå framåt för att röra dig. Dra för att avsluta en guidad promenad.'}
  let inWalk=false
  for(const b of [...panel.children]){
   if(b.id==='goGate')inWalk=true
   if(b.id==='market')inWalk=false
   if(inWalk&&b.tagName==='BUTTON')routeList.append(b)
  }
  routeList.append(id('tour'))
  routeList.addEventListener('click',e=>{if(e.target.closest('button'))routes.hidden=true})
  const panels=[[more,menu],[routes,route],[panel,id('settings')],[shops,id('shopsBtn')],[data,id('data29')]]
  function close(except){
   for(const [a,t] of panels)if(!a.hidden&&a!==except){
    if(a===data)a.querySelector('section button')?.click()
    else if(a===shops)t.click()
    else a.hidden=true
   }
  }
  function toggle(a){const open=a.hidden;close();a.hidden=!open;if(open)a.querySelector('.section34 button').focus({preventScroll:true})}
  window.closeHUD34=()=>close()
  for(const [a,t] of panels){
   const sync=()=>t.setAttribute('aria-expanded',String(!a.hidden))
   t.setAttribute('aria-controls',a.id)
   new MutationObserver(sync).observe(a,{attributes:true,attributeFilter:['hidden']});sync()
   if(![routes,more].includes(a))t.addEventListener('click',()=>close(a),true)
  }
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!more.hidden)menu.focus();if(!routes.hidden)(route.hidden?menu:route).focus();more.hidden=routes.hidden=true}})
  document.addEventListener('pointerdown',e=>{
   if(panels.some(([a,t])=>a.contains(e.target)||t.contains(e.target)))return
   if(e.target.closest('dialog'))return
   close()
  },true)
  document.addEventListener('click',e=>{if(dock.contains(e.target)&&!route.contains(e.target))close()},true)
  const status=id('status')
  // Keep the whole display recoverable after a pointer-initiated hide.
  if(!touch)clean.addEventListener('click',()=>{
   restore.classList.add('peek34')
   setTimeout(()=>restore.classList.remove('peek34'),4200)
  })
  function climate(){
   const [src,time,temp,sky]=status.textContent.split('·').map(t=>t.trim())
   weather.textContent=[src,time,temp,sky].filter(Boolean).join(' · ')
   weather.title=status.textContent
  }
  new MutationObserver(climate).observe(status,{childList:true});climate()
  let timer
  function announce(){hint.classList.remove('quiet34');clearTimeout(timer);timer=setTimeout(()=>hint.classList.add('quiet34'),5300)}
  new MutationObserver(announce).observe(hint,{childList:true});announce()
  for(const [i,t] of Object.entries({style:'Bildstil',season:'Årstid',quality:'Bildkvalitet',time:'Tid i Hjo',wind:'Vind',ripple:'Krusningar',mirror:'Spegling',swipe:'Jämför renderingar'}))id(i)?.setAttribute('aria-label',t)
 }
 const observer=new MutationObserver(setup)
 observer.observe(document.documentElement,{childList:true,subtree:true})
 setup()
})()
