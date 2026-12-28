const businesses=await json('shops.json'),catalog=$('shops'),pins=$('pins')
const cards97=[
 ['Aoptik Hjo','Optiker','4','0503-121 45','Mån–fre 09–18, lunchstängt 13–13.30','https://aoptik.se/butiker/hjo/',[-366.64,0,64.08],0],
 ['Hjogotten','Godis och glass','4','','Sön–tors 10–19, fre–lör 10–21','https://www.vastsverige.com/hjo/produkter/hjogotten/',[-375.62,0,64.25],0],
 ['Fastighetsbyrån','Fastighetsmäklare','5B','0503-129 60','','https://www.maklarsamfundet.se/kontor/26297',civicPoint97(8.2,1.4),2],
 ['Tidaholms Sparbank','Bank','7','','','https://www.tidaholms-sparbank.se/kontakta-oss.html',civicPoint97(43.73,1.52),4]
].map(([name,category,num,phone,hours,source,[x,,z],view97])=>({name,category,address:'Stora torget '+num+', Hjo',phone,hours,source,x,z,visible:true,view97}))
businesses.push(...cards97)

const elsas63=businesses.find(b=>b.name.startsWith("Elsa"))
{
 const p=mag63(10.211,.334)
 Object.assign(elsas63,{name:'Elsas Kök',x:p.x,z:p.z,phone:'+46739390019',category:'Restaurang',address:'Kihlbergsgården',hours:'Se restaurangens sociala medier eller ring för aktuella tider',timesSource:elsas63.source,note:'I magasinet vid Vättern. På menyn finns bland annat pasta, fisk, kött och sallader.'})
 delete elsas63.check}
const point74=quay12(534.522,192.039)
 const blackbird74={name:'Farbror Blå',category:'Gårdsboende och sommarkafé',address:'Långgatan 20',x:point74.x,z:point74.z,phone:'',hours:'Gårdshuset kan bokas året runt. Kaféet öppnar ibland på sommaren. Kontrollera öppettider före besök.',note:'Två enkelsängar, egen entré, kök, badrum och uteplats. Bokningslänk finns hos Visit Hjo.',source:'https://www.vastsverige.com/hjo/produkter/langgatan-20/',visible:true,unplaced:false}
 businesses.push(blackbird74)
 const pin67=port67(11.917,.138),salon67=businesses.find(b=>b.name==='Klippstugan')
Object.assign(salon67,{x:pin67.x,z:pin67.z,phone:'0503-317 12',address:'Långgatan 9B',hours:'Ring för att kontrollera öppettider och boka tid.',note:'Adress och telefon enligt katalog. Entréns exakta läge är uppskattat.',source:'https://hjo.cylex.se/frisersalong.html',timesSource:'https://hjo.cylex.se/frisersalong.html'})
const strandPin66=strand66(-.264,-1.309),strandSource66='https://www.vastsverige.com/hjo/produkter/strand-vandrarhem/'
const strandShop66={name:'Strand Vandrarhem',category:'Vandrarhem',address:'Långgatan 5',phone:'0708-91 23 90',x:strandPin66.x,z:strandPin66.z,hours:'Bokning året runt. Kontakta värden för ankomsttid.',note:'11 bäddar i 4 rum. Utvändig spiraltrappa till övervåningen och rum i markplan i gula längan. Gårdsgrindarna stängs nattetid.',source:strandSource66,timesSource:strandSource66,visible:true}
businesses.push(strandShop66)
const stores65=[businesses.find(b=>b.name==='Stugans butik'),{name:'Hjo Skönhet',category:'Skönhetssalong',address:'Långgatan 3',phone:'',hours:'Mån–tor 10–18 · Fre 10–15 · Lör–sön stängt',source:'https://www.bokadirekt.se/places/hjo-skonhet-131171',visible:true}]
const doors65=[3.77,21.803]
for(let i=0;i<2;i++){
 const p=lang65(doors65[i],.133),b=stores65[i]
 Object.assign(b,{x:p.x,z:p.z,timesSource:b.source,note:'Entréns placering i modellen är uppskattad.'})
 if(i)businesses.push(b)}
const stores64=[businesses.find(b=>b.name==='Salong Grönköping'),
 {name:'Fonus',address:'Långgatan 1B',category:'Begravningsbyrå',phone:'0503-318 80',hours:'Ring före besök. Telefonen är öppen dygnet runt.',source:'https://www.fonus.se/begravningsbyra/hjo/',visible:true},
 {name:'Familjens Jurist',address:'Långgatan 1B',category:'Juridisk rådgivning',phone:'',hours:'Telefon- och videomöten kan bokas vardagar 9–16.',note:'Kontoret anger Skövde för fysiska möten. Bekräfta besöksplats före resa.',source:'https://www.familjensjurist.se/kontor/hjo/',visible:true}]
Object.assign(stores64[0],{source:'https://www.vastsverige.com/hjo/produkter/salong-gronkoping/',phone:'0503 131 95',hours:'Ring för att boka tid och bekräfta öppettider.',note:'Tiderna varierar mellan kataloger.'})
const shopX64=[5.91,11.815,17.449]
for(let i=0;i<3;i++){
 const p=lang64(shopX64[i],.14),b=stores64[i]
 Object.assign(b,{x:p.x,z:p.z,timesSource:b.source});if(i)businesses.push(b)}
const doors62={"Pizzeria Alexandra":5.455,"Damas Minilivs":21.33}
for(const b of businesses)if(doors62[b.name]){
 const p=front62(doors62[b.name],.289)
 Object.assign(b,{x:p.x,z:p.z})}
const antiques=businesses.find(d=>d.name==='Tullstugan'),wellness={name:'Hamngatans Friskvård',category:'Friskvård',address:'Hamngatan 10',phone:'+46734233218',hours:'Mån–tis och tor–fre 10–18 · Ons och helg stängt',source:'https://medik8.se/pages/retailers',timesSource:'https://hjo.cylex.se/company/hamngatans%2Bfriskv%C3%A5rd-12230592.html',note:'Kataloguppgift. Ring för att bekräfta tiden.',visible:true}
const hp16=quay12(-59.32,227.32)
const belle16={name:'Hotell Bellevue',address:'Bangatan 2',category:'Hotell',phone:'0503-120 00',source:'https://hotellbellevue.se/kontakt-policy/',note:'Hans-Erland Heineman · 1971 och 1976. Kontakta receptionen för aktuella tider.',visible:true,x:hp16.x,z:hp16.z}
const point18=quay12(22.38,207.81),sys18=quay12(35.31,207.91)
const living18={name:'Livingroom',category:'Gym och friskvård',address:'Hamngatan 18',phone:'0503-10 108',source:'https://www.vastsverige.com/hjo/produkter/livingroom/',check:'https://sites.google.com/view/livingroom-hjo/startsida',note:'Gym och gruppträning. Kanot och SUP hyrs ut i den gröna boden i hamnen. Receptionens tider är inte verifierade.',x:point18.x,z:point18.z,visible:true}
const system18=businesses.find(b=>b.name==='Systembolaget')
const systemUrl18='https://www.systembolaget.se/butiker-ombud/butik/vastra-gotalands-lan/hjo/hamngatan-18-1607/'
Object.assign(system18,{phone:'0503-100 17',x:sys18.x,z:sys18.z,source:systemUrl18,timesSource:systemUrl18,hours:'Se butikens datumstyrda tider via Källa.',note:'Butik 1607 · Åran 2'})
const clinic18={name:'Optihealth Idrottsklinik Hjo',category:'Mottagning',address:'Hamngatan 18',phone:'073-509 79 76',hours:'Måndag–fredag 08–16 · Lördag och söndag stängt',source:'https://www.1177.se/hitta-vard/kontaktkort/Optihealth-Idrottsklinik-Hjo/',note:'Öppettider enligt 1177. Delar adress med Livingroom.',x:point18.x,z:point18.z,visible:true}
businesses.push(wellness,belle16,living18,clinic18)
Object.assign(antiques,{phone:'+46707522800',category:'Antik, kuriosa och retro',note:'I den gamla tullstugan på gaveln mot före detta Hotell Royal.',hours:'Öppet året runt · Ring för dagens tider',timesSource:antiques.source})
for(const [d,p] of [[antiques,quay12(193.04,208.17)],[wellness,pos10(0,5.532,.45)]])Object.assign(d,{x:p.x,z:p.z})
const iceShop=businesses.find(b=>b.name==='Moster Elins Glass'),icePoint=front13(7.53,.62)
Object.assign(iceShop,{x:icePoint.x,z:icePoint.z,category:'Glass och kafé',hours:'Ring för aktuella öppettider',timesSource:iceShop.source,note:'I den gamla hamnvaktarbostaden. Serveringsluckor och veranda är illustrerade efter foton.'})
delete iceShop.check
const fishShop=businesses.find(b=>b.name==='Hamnboden'),p12=quay12(57.16,121.94)
Object.assign(fishShop,{x:p12.x,z:p12.z,category:'Fisk, delikatesser och servering',note:'Tider från kartan. Visit Hjo hänvisar till butikens Instagram för aktuella öppettider. Entréläget är uppskattat.'})
function pos8(i,x,z){
 const [a,b]=courtMask.corner[i],[c,d]=courtMask.corner[(i+1)%8],l=Math.hypot(c-a,d-b)
 return V(a+((c-a)*x-(d-b)*z)/l,0,b+((d-b)*x+(c-a)*z)/l)
}
function local8(i,p){
 const [a,b]=courtMask.corner[i],[c,d]=courtMask.corner[(i+1)%8],l=Math.hypot(c-a,d-b)
 return [((p.x-a)*(c-a)+(p.z-b)*(d-b))/l,((p.z-b)*(c-a)-(p.x-a)*(d-b))/l]
}
const shop8=[
 [1,0,16.56,1,'Elon','E L O N','#8e2420','#ffffff'],
 [1,16.56,32.74,0,'Restaurang Ming','R E S T A U R A N G    M I N G','#752827','#ffe2a6'],
 [2,0,8.04,4,"Barberar'n",'B A R B E R A R ’ N','#342722','#fff2d6'],
 [2,8.04,18.48,3,'JITSY','J I T S Y','#18374b','#ffffff'],
 [2,18.48,32.34,2,'Vita Ranunkler','V i t a    R a n u n k l e r','#eee9db','#3f5143']
].map(([i,a,b,id,name,label,bg,ink])=>({i,a,b,id,name,label,bg,ink}))
for(const s of shop8){
 const d=businesses.find(d=>d.name===s.name),p=pos8(s.i,(s.a+s.b)/2,.29)
 Object.assign(d,{x:p.x,z:p.z,visible:true,unplaced:false})
 if(s.id===3){Object.assign(d,{timesSource:'https://www.jitsy.se/',hours:'Mån–fre 10–15',note:'Enligt butikens egen webbplats.'});delete d.check}
 if(s.id===0)d.address='Stora torget 1'
 if(s.id===1)d.source=d.timesSource
 if(s.id===2)Object.assign(d,{address:'Hamngatan 1',source:'https://www.vitaranunkler.se/butiken.html',timesSource:'https://www.vastsverige.com/hjo/produkter/vita-ranunkler/',hours:'Tis–fre 11–18 · Lör 10–14',note:'Ordinarie tider enligt besöksguiden. Hörnet mot Regeringsgatan. Kontrollera avvikelser på butikens sida.'})
}

const windows7={'Amanda Konsthantverk':[65.303,60.422,70.134],'Njuta':[50.077,45.46,54.875],'Tvålfabriken':[39.657,36.4,45.46],'Emils Cykel och Sport':[32.183,20.034,36.17]}
for(const d of businesses)if(windows7[d.name]){
 const p=lane7(windows7[d.name][0],.49);d.x=p.x;d.z=p.z
 if(d.name==='Njuta')d.category='Kafé, butik och chocolateria'
}
const stila23=businesses.find(b=>b.name==='Stila Mode & Design'),kansla23=businesses.find(b=>b.name==='Känsla')
Object.assign(stila23,{hours:'Mån–fre 11–13.30 och 14.30–18 · Lör 10–13',note:'Lunchstängt 13.30–14.30 på vardagar. Söndag anges inte på butikens sida.',timesSource:'https://www.stilahjo.se/oppettider.html',source:'https://www.stilahjo.se/'})
Object.assign(kansla23,{category:'Restaurang och vinbar',hours:'Tis–tor 17–21 · Fre 17–22 · Lör 12–22',note:'Tider enligt svenska startsidan. Säsongstider kan skilja sig. Känsla anger Hamngatan 3 och har även servering vid Röhsska huset.',timesSource:'https://www.kanslahjo.se/',source:'https://www.kanslahjo.se/'})
for(const [d,x] of [[stila23,6.166],[kansla23,21.266]]){
 const p=at23(x,.167);d.x=p.x;d.z=p.z;delete d.check}
const guide24='https://www.vastsverige.com/hjo/artiklar/shoppingkvarteret-vagen/'
const cafe24=businesses.find(b=>b.name.startsWith('Guldkanten')),sushi24=businesses.find(b=>b.name==='Castello'),old24=businesses.find(b=>b.name==='Hamnkrogen'),flowers24=businesses.find(b=>b.name==='Hjo Blomster'),yta24=businesses.find(b=>b.name==='Yta')
Object.assign(cafe24,{hours:'Mån–tis 08–15 · Ons–fre 08–18 · Lör–sön 10–16',note:'Ordinarie öppettider enligt caféet.',source:'https://www.guldkanten-hjo.se/kontakt/'})
Object.assign(old24,{address:'Magasinsgatan 10',hours:'',visible:false,note:'Osäker verksamhetsstatus. Hjos besöksguide visar Castello vid hamnen. Ingen separat entré är verifierad.',source:guide24})
delete old24.timesSource
Object.assign(sushi24,{name:'Castello · Oyu Sushi & Pasta',source:'https://www.oyusushi.se/',phone:'073-333 98 05',timesSource:'https://www.vastsverige.com/hjo/produkter/castello-sushi/',hours:'Enligt besöksguiden · Mån–tor 11–20 · Fre–lör 11–21 · Sön 11–20',note:'Visit Hjo använder namnet Castello. Beställningssidan anger Oyu Sushi & Pasta och avhämtning tis–fre 11–20, lör 12–20, stängt mån och sön. Ring vid osäkerhet.',category:'Sushi och pasta'})
const deli24={name:'Delicatezza Bianca',address:'Hamngatan 16',category:'Delikatesser',note:'Gemensam entré med Yta enligt Hjos besöksguide.',source:guide24}
businesses.push(deli24)
for(let [d,i,x,z] of [[cafe24,77,63.1,175.64],[sushi24,78,81.97,156.11],[flowers24,80,97.1,199.91],[yta24,81,80.09,206.13],[deli24,81,80.09,206.13]]){
 let p=quay12(x,z);Object.assign(d,{view24:i,x:p.x,z:p.z,visible:true,unplaced:false})}
Object.assign(yta24,{hours:'Mån–fre 11–18 · Lör 10–14',timesSource:'https://www.vastsverige.com/hjo/produkter/yta/'})
Object.assign(deli24,{hours:'Mån–tis 15–18 · Ons 11–18 · Tor 15–18 · Fre 11–18.30 · Lör 11–15 · Sön stängt',timesSource:'https://www.vastsverige.com/hjo/produkter/delicatezza-bianca/'})
Object.assign(flowers24,{hours:'Mån–fre 10–18 · Lör 10–14 · Sön stängt',timesSource:'https://www.interflora.se/hitta-butik/vastra-gotaland/florister/hjo-blomster/'})
const ica25=businesses.find(b=>b.name==='ICA Supermarket Hjo')
Object.assign(ica25,{source:ica25.timesSource,note:'Delikatessdisk mån–fre 09–18, lör 09–14. Postombud mån–fre 08–20, helger 10–13. Kontrollera avvikelser hos ICA.'})
const library25={name:'Hjo stadsbibliotek',address:'Bangatan 1B',category:'Kulturkvarteret',source:'https://hjo.se/Kultur_turism_fritid/biblioteket/besok-hjo-stadsbibliotek/oppetider2/',phone:'0503-350 10',hours:'Mån–ons och fre 10–18 · Tor 12–20 · Lör 11–17 · Sön stängt',note:'Ordinarie öppettider enligt Hjo kommun.'}
const ped25={name:'Kulturkvarteret Pedagogien',address:'Bangatan 1B',category:'Kultur och turistinformation',source:'https://www.vastsverige.com/hjo/information/kontakt-hjo-turistinformation/',phone:'0503-352 55',hours:'Ordinarie 2026 · Mån–ons och fre 10–18 · Tor 12–20 · Lör 11–17 · Sön stängt',note:'Gemensam entré vid den tidigare samskolan. Olika verksamheter har egna tider.'}
const cinema25={name:'Park',category:'Biograf och scen',address:'Samskoleparken',source:'https://www.vastsverige.com/hjo/kulturkvarteret/',note:'Tider beror på föreställning. Den ursprungliga byggnaden är från 1954.'}
businesses.push(library25,ped25,cinema25)
for(let [d,i,x,z] of [[ica25,89,-81.48,319.26],[library25,85,39.68,270.57],[ped25,85,39.68,270.57],[cinema25,86,63.15,262.73]]){
 const p=quay12(x,z);Object.assign(d,{view24:i,x:p.x,z:p.z,visible:true,unplaced:false})}
const grill27=businesses.find(b=>b.name==='Hjo-Grillen Gatukök')
{const p=quay12(-154.51,263.75);Object.assign(grill27,{x:p.x,z:p.z,view24:105,visible:true,unplaced:false,note:'Katalogtider, ring före besök. Visit Hjo anger Bangatan 11, kommunens äldre inventering anger 9. Vid parken Prärien mittemot Bellevue.'})}
let selected=null,shopQuery='',lastPin=-1
const pav42=businesses.find(b=>b.name==='Österhagens Glass'),bry43=businesses.find(b=>b.name==='Restaurang Bryggan')
Object.assign(pav42,{name:'Gula Paviljongen',address:'Hamngatan 7',hours:'',source:'https://www.vastsverige.com/hjo/produkter/gula-paviljongen/',timesSource:'',note:'Säsongstider ej bekräftade.',phone:'',check:''})
for(const [d,x,z,i] of [[pav42,125.18,224.1,0],[bry43,-6.97,91.17,3],[iceShop,14.43,135.1,6]]){const p=quay12(x,z);Object.assign(d,{x:p.x,z:p.z,visible:true,unplaced:false,view24:norr42+i})}
const np43=quay12(-26.37,77.46)
businesses.push({name:'Norra Piren',category:'Mat & dryck',address:'Hamnen 1',source:'https://www.restaurangbryggan.com/norrapiren',hours:'Sommarlunch 11–15.30 · Säsongsöppet',visible:true,view24:norr42+5,x:np43.x,z:np43.z})
Object.assign(bry43,{hours:'Datumstyrda öppettider. Se aktuella dagar via Källa.',timesSource:bry43.source})
const playground45={name:'Strömparterren',address:'Hamngatan · Mellan Norrbro och hamnen',category:'Lekplats',hours:'Kommunen anger renovering under 2026 och begränsad tillgång till lekutrustningen.',note:'Här ser du lekskeppet före renoveringen, återskapat efter en bild från senast 2023 och höjdmätningar från 2022. Utformningen efter renoveringen är inte bekräftad.',source:'https://www.hjo.se/Kultur_turism_fritid/friluftsliv-och-motion/lekplatser/',view24:playIndex45,x:play45(0,0).x,z:play45(0,0).z,visible:true}
const lift45={name:'Båtkranen',category:'Hjo Segelsällskap',address:'Lyftkajen · Södra hamnen',source:'https://hjosegling.wordpress.com/kranlyft/',hours:'Kontakta Hjo Segelsällskap för att avtala tid.',note:'Segelsällskapet anger högst 5 ton. Se klubbens anvisningar inför bokning.',visible:true,view24:launch45+1,x:quay12(100.67,103.37).x,z:quay12(100.67,103.37).z}
const slip45={name:'Båtrampen',category:'Sjösättning',address:'Vid parkeringen på Strömparterren',source:'https://www.hjo.se/trafik--utemiljo/hamn/',hours:'Kontrollera aktuella villkor hos hamnvärden.',note:'Hjo kommun anger bredden 4,5 meter och högst 9 ton. Rampen i 3D är en tolkning.',visible:true,view24:launch45,x:quay12(98,125.4).x,z:quay12(98,125.4).z}
const parking48={name:'Hamnparkeringen',category:'Parkering',address:'Magasinsgatan · Hamnen',source:'https://www.hjo.se/trafik--utemiljo/parkering/',hours:'1 juni–31 augusti · Alla dagar 09–18 · 20 kr/tim · Högst 4 timmar',note:'Betala med app eller sms via EasyPark eller Parkster. Följ skyltarna på plats. Bilarna i 3D är simulerade och visar inte lediga platser.',visible:true,view24:dockWalk48,x:quay12(107.99,154.8).x,z:quay12(107.99,154.8).z}
businesses.push(parking48)
function node(tag,parent,txt,cls=''){const e=document.createElement(tag);e.className=cls;e.textContent=txt;parent.append(e);return e}
function external(parent,url,label){if(!/^https?:\/\//i.test(url))return;const a=node('a',parent,label);a.href=url;a.target='_blank';a.rel='noopener noreferrer'}
function closeShops(){catalog.hidden=true;selected=null}
function catalogTop(label){
 catalog.replaceChildren();panel.hidden=true;catalog.hidden=false
 const close=button(catalog,'×',closeShops);close.style.cssText='float:right;font-size:19px;padding:3px 12px'
 node('em',catalog,label);catalog.scrollTop=0
}
function shopDistance(d){const p=walk?walker:cam.position;return Math.hypot(d.x-p.x,d.z-p.z)}
function listShops(){
 selected=null;catalogTop('Handel & service')
 node('h2',catalog,'Upptäck Hjo')
 const filter=node('input',catalog,'');filter.type='search';filter.placeholder='Sök på butik, gata eller kategori';filter.value=shopQuery;filter.setAttribute('aria-label','Sök butik')
 filter.onkeydown=e=>e.stopPropagation()
 const showPins=button(catalog,$('markers').checked?'Dölj skyltar':'Visa skyltar',()=>{$('markers').checked=!$('markers').checked;showPins.textContent=$('markers').checked?'Dölj skyltar':'Visa skyltar'});const count=node('p',catalog,''),list=node('div',catalog,'')
 function show(){
 shopQuery=filter.value;list.replaceChildren()
 const results=businesses.filter(d=>(d.name+' '+d.address+' '+d.category).toLowerCase().includes(shopQuery.toLowerCase())).sort((a,b)=>shopDistance(a)-shopDistance(b))
 count.textContent=results.length+' träffar · '+results.filter(x=>x.hours).length+' med tider'
 for(const d of results){
 const e=button(list,d.name,()=>details(d));e.className='entry'
 node('span',e,(d.address||d.category)+' · '+(d.visible?'ca '+Math.round(shopDistance(d))+' m':'Register')+(d.hours?'':' · Tider saknas'))
 }}
 filter.oninput=show;show()
}
function details(d){
 selected=d;catalogTop(d.category);node('h2',catalog,d.name)
 if(cards97.includes(d)){const other=cards97[cards97.indexOf(d)^1];button(catalog,other.name,()=>details(other))}
 node('p',catalog,d.address||'Gatuadress saknas i underlaget')
 node('em',catalog,d===parking48?'Sommaravgift':'Öppettider')
 node('p',catalog,d.hours||'Tider saknas. Kontrollera direkt med verksamheten.')
 node('span',catalog,(d.note||'')+(d.hours?' Helgdagar och säsong kan påverka tiderna.':''))
 if(d.phone){const a=node('a',node('p',catalog,''),'Ring '+d.phone);a.href='tel:'+d.phone.replace(/[^0-9+]/g,'')}
 if(d===parking48){button(catalog,'Gå till båtrampen',enter48);button(catalog,'Hela promenaden från Norrbro',longTour48);button(catalog,'Visa parkeringen',()=>jump(d))}else if(d===lift45||d===slip45){button(catalog,'Gå från rampen till kranen',walkPier45);button(catalog,d===lift45?'Visa båtrampen':'Visa båtkranen',()=>jump(d===lift45?slip45:lift45))}
 else if(d===playground45){button(catalog,'Gå runt lekskeppet',enter45);external(node('p',catalog,''),'https://www.hjo.se/contentassets/bc1722d1790647f99f651d063a5fc088/5758_lekplats_stromparterren.jpg','Kommunens foto')}
 else if(d.visible){button(catalog,'Visa i gatuvyn',()=>jump(d)).className='on';node('span',catalog,d===wellness?'Entrén följer kommunens äldre fasadfoto. Skylt och skyltfönster är tolkningar.':d===antiques?'Gaveln mot före detta Hotell Royal. Skylt och dörr efter sommarfoto 2025.':d===sushi24?'Entrén är tolkad från äldre foto och laserskanning. Dagens skyltning är osäker.':d===flowers24?'Gaveln mot Norrbro enligt äldre fasadfoto. Dagens dörrläge är osäkert.':d===yta24||d===deli24?'Gemensam entré. Gångplanets längd och antalet steg är uppskattade.':d===stila23?'Hörnbutiken vid Regeringsgatan. Läget är uppskattat efter foto.':d===kansla23?'Restaurangen längs Hamngatan. Skyltning är illustrativ.':'Ungefärligt läge. Skyltning är illustrativ och entrén är inte verifierad.')}
 else node('span',catalog,'Läget är osäkert eller utanför promenadområdet.')
 const links=node('p',catalog,'');external(links,d.source,'Källa')
 if(d.check)external(links,d.check,' · Sök öppettider');if(d.timesSource&&d.timesSource!==d.source)external(links,d.timesSource,' · Öppettider')
 external(links,'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(d.name+' '+d.address+' Hjo'),' · Sök på karta')
 if(d===living18||d===clinic18||d===system18)for(const e of [living18,clinic18,system18])if(e!==d)button(catalog,e.name,()=>details(e))
 if(d===kansla23)button(catalog,'Gå upp på terrassen',()=>$('patioTour').click());if(d===kansla23)button(catalog,'Visa uteserveringen',()=>{stop();place(72);catalog.hidden=true;selected=null})
 if(d===ica25)button(catalog,'Gå från parkeringen',()=>$('icaWalk25').click())
 if([library25,ped25,cinema25].includes(d))for(let v of [ped25,library25,cinema25])if(v!==d)button(catalog,v.name,()=>details(v))
 if(d===old24)button(catalog,"Castello vid hamnen",()=>details(sushi24));if(d===deli24||d===yta24){let other=d===deli24?yta24:deli24;button(catalog,other.name,()=>details(other))}
 if(d===stila23||d===kansla23){const other=d===flowers24?'Gaveln mot Norrbro enligt äldre fasadfoto. Dagens dörrläge är osäkert.':d===yta24||d===deli24?'Gemensam entré. Gångplanets längd och antalet steg är uppskattade.':d===stila23?kansla23:stila23;button(catalog,other.name+' · samma adress',()=>details(other))}
 button(catalog,'← Alla verksamheter',listShops)
}
$('shopsBtn').onclick=()=>catalog.hidden?listShops():closeShops()
$('settings').addEventListener('click',closeShops)
window.addEventListener('keydown',e=>{if(e.code==='Escape')closeShops()})
const hitTest=new T.Raycaster();hitTest.firstHitOnly=true
function jump(d){if(cards97.includes(d)){stop();closeShops();place(firstSquare97+d.view97);return}
 if(d.view24){stop();place(d.view24);catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
 if(d===stila23||d===kansla23){stop();place(d===flowers24?'Gaveln mot Norrbro enligt äldre fasadfoto. Dagens dörrläge är osäkert.':d===yta24||d===deli24?'Gemensam entré. Gångplanets längd och antalet steg är uppskattade.':d===stila23?67:68);catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
 if(d===living18||d===clinic18||d===system18){stop();place(d===system18?40:38);catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
 if(d===belle16){stop();place(33);catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
 stop()
 if(d===iceShop){place(16);const p=front13(4.28,7.19);cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(d.x,cam.position.y+.49,d.z);resetWalk();catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
if(d===fishShop){place(15);const p=quay12(57.3,129.45);cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(d.x,cam.position.y+.04,d.z);resetWalk();catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
if(d===antiques||d===wellness){place(d===antiques?11:10)
if(d===wellness){const q=pos10(0,4.2,5.8);cam.position.set(q.x,floor(q.x,q.z)+1.68,q.z);cam.lookAt(d.x,cam.position.y+.43,d.z);resetWalk()}
catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
const s8=shop8.find(s=>s.name===d.name)
 if(s8){
 place(9)
 let t=(s8.a+s8.b)*.5
 if(s8.id===1)t=10.4
 if(s8.id===0)t=24.3
 const q=pos8(s8.i,t,s8.i===1?10:6.25)
 cam.position.set(q.x,floor(q.x,q.z)+1.68,q.z);cam.lookAt(d.x,cam.position.y,d.z);resetWalk();pitch=.057
 catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
 if(windows7[d.name]){
 place(2);const a=windows7[d.name][0],q=lane7(a,a>58?8:5.85)
 cam.position.set(q.x,floor(q.x,q.z)+1.68,q.z);cam.lookAt(d.x,cam.position.y+.45,d.z);resetWalk()
 catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
 if(d===salon67){
 place(portIndex67);const q=port67(11.92,3.672)
 cam.position.set(q.x,floor(q.x,q.z)+1.68,q.z);cam.lookAt(d.x,cam.position.y+.26,d.z);resetWalk();pitch=.084
 catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
 if(d===blackbird74){
 place(repsIndex74);const p=quay12(536.241,186.411)
 cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(d.x,cam.position.y+.26,d.z);resetWalk();pitch=.114
 catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
 if(d===strandShop66){
 place(strandIndex66);const q=strand66(-5.029,2.881)
 cam.position.set(q.x,floor(q.x,q.z)+1.68,q.z);cam.lookAt(d.x,cam.position.y+.26,d.z);resetWalk();pitch=.111
 catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
 if(stores65.includes(d)){
 place(langIndex65);const q=lang65(doors65[stores65.indexOf(d)],4.02)
 cam.position.set(q.x,floor(q.x,q.z)+1.68,q.z);cam.lookAt(d.x,cam.position.y+.26,d.z);resetWalk();pitch=.063
 catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
 if(stores64.includes(d)){
 place(langIndex64);const q=lang64(shopX64[stores64.indexOf(d)],5.38)
 cam.position.set(q.x,floor(q.x,q.z)+1.68,q.z);cam.lookAt(d.x,cam.position.y+.26,d.z);resetWalk();pitch=.063
 catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
 if(doors62[d.name]){
 place(7);const q=front62(doors62[d.name],6.1)
 cam.position.set(q.x,floor(q.x,q.z)+1.68,q.z);cam.lookAt(d.x,cam.position.y+.26,d.z);resetWalk();pitch=.038
 catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
 if(d.address==='Kihlbergsgården' ||d.name==='Damas Minilivs'){
 place(d.name.startsWith('Elsa')?8:7);catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
 if(d.name.startsWith('Vete &')){place(6);catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true;return}
 let candidate=null,best=Infinity
 for(const range of [6,9,13,16,20,25,32,42,52,68,82])for(let i=0;i<32;i++){
 const ax=Math.cos(i*tau/32),az=Math.sin(i*tau/32),x=d.x+ax*range,z=d.z+az*range
 if(Math.hypot(x,z)>469)continue
 hitTest.set(V(x,90,z),V(0,-1,0));hitTest.far=96
 const obj=hitTest.intersectObjects([...floors,objects.Tak,objects.Bilar],false)[0]
 if(!obj||obj.point.y<0||![objects.Gangbana,objects.Vagar,objects.Stigar,objects.Pirar,objects.Torg].includes(obj.object))continue
 const score=range+(obj.object===objects.Vagar?6:0)
 if(score<best){candidate=obj.point.clone();best=score}
 }
 if(!candidate){node('p',catalog,'Ingen fri gångyta hittades i närheten.');return}
 place(2);Array.from(nav.children).forEach(b=>b.classList.remove('on'))
 cam.position.copy(candidate);cam.position.y+=1.68;cam.lookAt(d.x,cam.position.y,d.z);resetWalk()
 catalog.hidden=true;selected=d;lastPin=-1;$('markers').checked=true
}
const labels=businesses.filter(d=>d.visible).map(d=>{
 const el=button(pins,d.name,()=>details(d));el.className='pin';el.hidden=true
 return {d,el,anchor:V(d.x,Math.max(floor(d.x,d.z),1)+3.3,d.z)}
})
function shopTick(){
 if(old-lastPin<70&&lastPin!==-1)return
 lastPin=old
 const p=walk?walker:cam.position
 const lat=58.3045-(p.z+320.284)/111360,lon=14.2815+(p.x+724.7152)/(111320*Math.cos(58.3045*Math.PI/180))
 $('sv').href='https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+lat+','+lon+'&heading='+((360-cam.rotation.y*180/Math.PI)%360)
 cam.updateMatrixWorld()
 const placed=[]
 for(const {d,el,anchor} of labels.sort((a,b)=>(a.d===selected?-1:b.d===selected?1:shopDistance(a.d)-shopDistance(b.d)))){
 el.hidden=true
 if(placed.length>=4||!$('markers').checked||shopDistance(d)>(walk?61:340))continue
 const v=anchor.clone().project(cam)
 if(v.z>1||v.z<0||Math.abs(v.x)>.89)continue
 const x=(1+v.x)*innerWidth/2,y=(1-v.y)*innerHeight/2
 if(y<175||y>innerHeight-135||placed.some(q=>Math.abs(x-q.x)<151&&Math.abs(y-q.y)<41))continue
 if(walk&&d!==selected){
 const line=anchor.clone().sub(cam.position);hitTest.far=Math.max(0,line.length()-12);hitTest.set(cam.position,line.normalize())
 if(hitTest.intersectObject(objects.Byggnader,false).length)continue
 }
 el.style.left=x+'px';el.style.top=y+'px';el.hidden=false;placed.push({x,y})
 }}
canvas.addEventListener('click',e=>{
 if($('info').hidden)return
 hitTest.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);hitTest.far=700
 const h=hitTest.intersectObjects([objects.Byggnader,objects.Tak],false)[0];if(!h)return
 const near=businesses.filter(d=>d.visible&&Math.hypot(h.point.x-d.x,h.point.z-d.z)<16)
 if(near.length){node('span',$('info'),' · I närheten ');for(const d of near)button($('info'),d.name,()=>details(d))}
})
