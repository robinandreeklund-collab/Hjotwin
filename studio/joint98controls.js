const places=[
 ['Hamnen',[175,33,45],[-80,1,-57]],
 ['Södra piren',[32.35,2.82,-7.2],[15,1,-24.4]],
 ['Hamngatan',lane7(79,12).toArray(),lane7(63,.2).toArray()],
 ['Torget',[-345,0,40],[-355,0,-20]],
 ['Flygvy',[316,278,289],[-185,0,-85]],['Duvan',[-354.5,0,38.3],[-362,0,64]],['Kaféet',[-350.2,0,53.42],[-358.8,0,64]],['Kihlbergsgården · Porten',front62(13.04,11.24).toArray(),front62(13.04,-3).toArray()],['Elsas Kök · Kihlbergsgården',mag63(12.273,8.885).toArray(),mag63(11.942,.55).toArray()],['Källaren',pos8(1,38.5,12.8).toArray(),pos8(1,31,0).toArray()],['Royal',pos10(1,18,9.3).toArray(),pos10(1,7,.1).toArray()],['Tullen',pos10(2,15.7,1.44).toArray(),pos10(2,9.4,-1.7).toArray()],['Färgaregården',pos10(3,1,11).toArray(),pos10(3,5.7,0).toArray()],['Trafik',quay12(14.67,11.31).toArray(),quay12(3.76,-4).toArray()],['Magasinet',quay12(1,94).toArray(),quay12(12,104).toArray()],['Bodarna',quay12(49,126.61).toArray(),quay12(63,118).toArray()],['Moster Elins',front13(9.53,8.52).toArray(),front13(2.07,.2).toArray()],['Verandan',front13(.18,8.29).toArray(),front13(-5.3,-1).toArray()],['Parkvägen',quay12(-10,155).toArray(),quay12(-39,155.77).toArray()],
 ...[['Idun',-96.9,155.31,-103,170],['Viktoria',-122,151,-130,170],['Flora',-154.38,149.1,-158,169],['Guldkroken',-189.27,158.92,-185.51,173],['Badet',-80.2,135.52,-61,95],['Bassängen',-32,121,-73,103],['Badhytterna',-138,98.41,-150,106.68],['Plaskdammen',-116,115,-127,108],['Stranden',-109.69,83.17,-138.7,100.51],['Rampen',-111,90,-118,73],['Långhuset',-121,90.34,-129,100],['Vättern',-159,100,-152,82]].map(([name,x,z,a,b])=>[name,quay12(x,z).toArray(),quay12(a,b).toArray()])]
let walk=false,index=0,tour=false,started=0,keys={},drag=null,live=false,weather=0,temp=19,cloud=.14,wind=3,angle=0,old=0
const nav=document.querySelector('nav'),panel=document.querySelector('aside')
function button(parent,label,fn){const e=document.createElement('button');e.textContent=label;e.onclick=fn;parent.append(e);return e}
window.placeState34=()=>({index,label:places[index]?.[0],walk})
function place(i){endGuide94()
 resetInput35()
 if(document.activeElement===$('allPlaces22')&&!document.querySelector('dialog[open]'))sceneFocus35()
 index=i;walk=i>0&&i!==4;document.dispatchEvent(new Event("place34"))
 $('guided28').hidden=i<first28
 if(i===langan56||i===12||i===11||i===10){const b=$('guided28');b.hidden=false;b.textContent='Gå till Tullstugan';b.onclick=()=>$('northWalk').click()}
 if(i===8){const b=$('guided28');b.hidden=false;b.textContent='Gå ut mot Vättern';b.onclick=()=>begin25(deckRoute63,8,mag63(14.316,.37),'Förbi Elsas Kök mot Vättern')}
 if(i===7){const b=$('guided28');b.hidden=false;b.textContent='Gå genom Kihlbergsgården';b.onclick=()=>$('yardWalk').click()}
 if(i===72){
 const b=$('guided28');b.hidden=false;b.textContent='Gå upp på terrassen';b.onclick=()=>$('patioTour').click()}
 if(i===78){
 const btn=$('guided28');btn.hidden=false;btn.textContent='Gå till entrén';btn.onclick=()=>begin25(dinner49,78,quay12(81.97,156.5),'Magasinsgatan 10 · Till restaurangen')}
 if(i>=79&&i<=81){const btn=$('guided28');btn.hidden=false;btn.textContent=i===81?'Till Hjo Blomster':'Gå till Yta och Bianca';btn.onclick=()=>i===81?(stop(),place(80)):begin25(path46,80,quay12(97,203),'Hamngatan 16 · Runt hörnet till Yta och Bianca')}
 if(i===38||i===39||i===40){const btn=$('guided28');btn.hidden=false;btn.textContent=i===40?'Gå till Systembolaget':'Gå till Livingroom';btn.onclick=()=>enter44(i===40)}
 if(i>=first28&&i!==langan56){
 const [id,label]=walks89[i-firstSea89]?['sea89',walks89[i-firstSea89].button]:i===busIndex89?['bus89','Provkör nästa buss']:i===rowIndex89?['row89','Gå mot strandraden']:i===flowerIndex88?['flower88','Gå till Norrbro']:i===glassIndex87?['glass87','Gå runt hörnet']:i===shoreIndex87?['shore87','Gå mot strandgläntan']:i===fieldIndex86?['field86','Gå över ängen']:i===spurIndex85?['spur85','Gå till stigen']:i===crossIndex84?['cross84','Gå till fyrvägskorsningen']:i===rowIndex83?['row83','Gå till parasollet']:i===turnIndex82?['turn82','Gå längs stugvägen']:i===greenIndex81?['green81','Gå till grässtråket']:i===meetingIndex80?['meeting80','Gå till samlingslokal E']:i===blockIndex79?['block79','Gå till servicehus D']:i===gapIndex78?['gap78','Gå genom häcken']:i===facilitiesIndex77?['facilities77','Gå till servicehus F']:i===serviceIndex76?['service76','Gå längs servicevägen']:i===rainIndex77?['rain77','Gå in under taket']:i===westIndex78?['west78','Gå till båtarna']:i===rowIndex75?['row75','Gå längs bodarna']:i===woodlandIndex75?['woodland75','Gå till skogskanten']:i===meadowIndex74?['meadow74','Gå längs ängen']:i===pierIndex73?['hss73','Gå ut på brädgången']:i===campIndex73?['camproad73','Gå längs campingen']:i===cabinIndex72?['camping72','Gå förbi stugorna']:i===bridgeIndex71?['creek71','Gå över bäckbron']:i===woodIndex70?['wood70','Gå längs skogsbrynet']:i===orchardIndex69?['orchard69','Gå längs trädraden']:i===landingIndex69?['landing69','Gå ut på bryggan']:i===headIndex68?['head68','Gå längs strandstigen']:i===northIndex67?['north67','Gå över bäckbron']:i===cliffIndex66?['cliff66','Gå längs branten']:i===forkIndex65?['fork65','Gå genom Gamleparken']:i===strandIndex64?['strand64','Gå längs sanden']:i===pierIndex64?['rav64','Gå över bron']:i===jettyIndex64?['jetty64','Gå ut på bryggan']:i===factoryIndex83?['factory83','Gå längs fabriken']:i===chapelIndex98?['walk98','Gå till kapellet']:i===sjIndex97?['walk97','Gå förbi Sjöbacka']:i===hipIndex95?['walk95','Gå längs Vallgatan']:i===redIndex94?['walk94','Gå mot Långgatan']:i===villaIndex93?['walk93','Följ Repslagaregatan']:i===bloomIndex90?['walk90','Gå förbi Blombacka']:i===kilnIndex89?['walk89','Gå till Hantverksgatan']:i===cottage88?['walk88','Gå förbi staketet']:i===yardIndex87?['walk87','Gå till gården']:i===kopIndex86?['walk86','Gå förbi hörntornet']:i===sandIndex84?['walk84','Gå längs Sandtorget']:i===yardIndex83?['walk83','Följ Skolgatan']:i===skolIndex82?['walk82','Gå till Skolgatan']:i===vallIndex81?['walk81','Gå till Gästgivaregården']:i===gastIndex81?['gast81','Gå genom porten']:i===duvanIndex80?['walk80','Gå till smidesgrinden']:i===duvanIndex79?['walk79','Gå förbi Duvan 10']:i===duvanIndex77?['walk77','Gå förbi Duvan 9']:i===bergIndex76?['walk76','Gå längs Bergagården']:i===repsIndex74?['walk74','Gå till Farbror Blå']:i===northIndex73?['walk73','Gå längs träfasaderna']:i===yardIndex72?['walk72','Gå genom porten']:i===gateIndex71?['walk71','Gå längs Tullporten']:i===greyIndex70?['walk70','Gå förbi längan']:i===villaIndex69?['walk69','Gå förbi villorna']:i===schoolIndex68?['walk68','Gå till Skolbryggan']:i===portIndex67?['walk67','Gå mot Sjögatan']:i===strandIndex66?['walk66','Gå till gamla bageriet']:i===langIndex65?['walk65','Gå till gårdshusen']:i===langIndex64?['walk64','Gå till drängstugan']:i===whiteIndex63?['white63','Gå till dörren']:i===ringIndex63?['loop63','Gå runt i parken']:i===gardenIndex62?['garden62','Gå längs sidogången']:i===stairIndex62?['lake62','Gå nerför strandtrappan']:i===amanda61?['port61','Gå genom porten']:i===branchIndex61?['branch61','Gå mot åmynningen']:i===tennisIndex61?['park61','Gå förbi tennisbanorna']:i===facadeIndex60?['door60','Gå vidare till Hamngatan']:i===northIndex60?['park60','Gå upp genom parken']:i===yardIndex59?['yard59','Följ gårdsgången']:i===hutIndex59?['hut59','Gå till Norra långhuset']:i===lotIndex58?['lot58','Gå till åkanten']:i===hutIndex58?['hut58','Gå längs stranden']:i===greenIndex57?['green57','Gå förbi paviljongen']:i===beachIndex57?['beach57','Gå till Strandbadet']:i===poolIndex56?['pool56','Gå till bassängen']:i===joinIndex55?['join55','Gå längs ån till Norrbro']:i===bathIndex55?['pass55','Gå till badet']:i===lind53?['bench53','Gå till bänkarna']:i===sideIndex53?['side53','Gå mot Hamnplan']:i===indexBelle51?['chess51','Gå till schackspelet']:i===tipIndex51?['tip51','Gå till pirspetsen']:i===mouthIndex51?['mouth51','Gå till mynningen']:i===bridgeIndex50?['bridge50','Gå till Tullstugan']:i===indexStream50?['stream50','Gå längs ån']:i===launch50?['south50','Gå till badtrappan']:i===fullIndex48?['full48','Gå från bron till kranen']:i>=dockWalk48?['walk48','Gå till båtrampen']:i>=avenue47?['park47',i===avenue47+2?'Gå mot Norrbro':'Gå mot hamnen']:i>=launch45?['lift45',i===launch45+1||i===launch45+4?'Visa båtrampen':'Gå till kranen']:i>=playIndex45?['play45','Gå runt skeppet']:i===norr42+9?['gym20button','Gå till Livingroom']:i===norr42+8?['ica43','Visa entrén']:i>=norr42+6?['iceWalk','Gå till luckan']:i>=norr42+3?['swimWalk','Följ kajen']:i>=norr42?['norr42','Gå till kiosken']:i>=estuary40?['estuary40','Följ strandkanten']:i>=swim39?['swim39',i>=swim39+3?'Gå till badtrappan':'Ner till vattnet']:i>=lakeSpot38?['lake38',i===lakeSpot38?'Visa läsidan':'Visa sjösidan']:i===south37+5?['lights37','Visa södra fyren']:i>=south37?['lights37',i===south37+1||i===south37+4?'Till norra fyren':'Till södra fyren']:i>=guest36?['guest36','Längs gästkajen']:i===stair35?['steps35','Upp på verandan']:i>=groups28.torg?['yardWalk','Genom portlidret']:i>=groups28.park?['villasWalk','Gå längs villorna']:['dockWalk','Gå längs Trafik']
 $('guided28').textContent=label;$('guided28').onclick=()=>id==='row89'?walkRow89():id==='sea89'?beachStart89(i):id==='bus89'?buses89.toggle():id==='flower88'?walkFlowers88():id==='glass87'?walkGlass87():id==='shore87'?walkShore87():id==='field86'?walkField86():id==='spur85'?walkSpur85():id==='cross84'?walkCross84():id==='row83'?walkRow83():id==='turn82'?walkTurn82():id==='green81'?walkGreen81():id==='meeting80'?walkMeeting80():id==='block79'?walkBlock79():id==='gap78'?walkGap78():id==='facilities77'?walkFacilities77():id==='service76'?walkService76():id==='rain77'?walkRain77():id==='west78'?walkWest78():id==='row75'?walkRow75():id==='woodland75'?walkWoodland75():id==='meadow74'?walkMeadow74():id==='hss73'?walkPier73():id==='camproad73'?walkCamp73():id==='camping72'?walkCabin72():id==='creek71'?walkBridge71():id==='wood70'?walkWood70():id==='orchard69'?walkOrchard69():id==='landing69'?walkLanding69():id==='head68'?walkHead68():id==='north67'?walkNorth67():id==='cliff66'?walkCliff66():id==='fork65'?walkFork65():id==='strand64'?walkStrand64():id==='rav64'?start64():id==='jetty64'?deckTour64():id==='factory83'?pastFactory83():id==='walk98'?walkChapel98():id==='walk97'?walkSj97():id==='walk95'?walkHip95():id==='walk94'?walkRed94():id==='walk93'?walkVilla93():id==='walk90'?walkBloom90():id==='walk89'?walkKiln89():id==='walk88'?walk88():id==='walk87'?walkYard87():id==='walk86'?walkKop86():id==='walk84'?walkSand84():id==='walk83'?walkYard83():id==='walk82'?walkSkol82():id==='walk81'?walkVall81(false):id==='gast81'?walkVall81(true):id==='walk80'?walkDuvan80():id==='walk79'?walkDuvan79():id==='walk77'?walkDuvan77():id==='walk76'?walkBerg76():id==='walk74'?walkReps74():id==='walk73'?lane73():id==='walk72'?inside72():id==='walk71'?gate71():id==='walk70'?grey70():id==='walk69'?villa69():id==='walk68'?school68():id==='walk67'?visitPort67():id==='walk66'?visitStrand66():id==='walk65'?visitLang65():id==='walk64'?visitLang64():id==='white63'?walkWhite63():id==='loop63'?start63():id==='garden62'?walkGarden62():id==='lake62'?start62():id==='port61'?visitPort61():id==='branch61'?walkBranch61():id==='park61'?start61():id==='door60'?fromDoor60():id==='park60'?start60():id==='yard59'?walkYard59():id==='hut59'?start59():id==='lot58'?walkLot58():id==='hut58'?start58():id==='green57'?walkGreen57():id==='beach57'?start57():id==='pool56'?start56():id==='join55'?walkJoin55():id==='pass55'?start55():id==='bench53'?begin25(benchPath53,lind53,quay12(-70,141.2),'Bellevueterrassen · Mot badet'):id==='side53'?walkSide53():id==='chess51'?enter51():id==='tip51'?walkTip51():id==='mouth51'?walkMouth51():id==='bridge50'?$('northWalk').click():id==='stream50'?walkStream50():id==='south50'?begin25(southPath50,launch50,south39(127,3),'Södra piren · Från lyftkajen till badtrappan'):id==='full48'?longTour48():id==='walk48'?enter48():id==='park47'?stroll47(i===avenue47+2):id==='lift45'?(i===launch45+1||i===launch45+4?(stop(),place(launch45)):walkPier45()):id==='play45'?enter45():id==='norr42'?enter42():id==='ica43'?(stop(),place(89)):id==='estuary40'?enter40():id==='swim39'?start39(i):id==='lake38'?(stop(),place(i===lakeSpot38?lakeSpot38+1:lakeSpot38)):id==='lights37'?start37(i):id==='guest36'?start36():id==='steps35'?enter35():$(id).click()}
 if(i===villaStop96){const b=$('guided28');b.textContent='Gå från övergången till Sjömansgatan';b.onclick=()=>beachStart89(northLane95.id)}
if(i===side98||i===villaEight98){
 const b=$('guided28');b.hidden=false;b.textContent=i===side98?'Gå runt hörnet':'Till nummer 7'
 b.onclick=i===side98?cornerWalk98:()=>{stop();place(laneSeven97.id)}}
if(stopsSquare97[i-firstSquare97]){
 const b=$('guided28');b.hidden=false;b.textContent=stopsSquare97[i-firstSquare97][5]
 b.onclick=()=>{stop();closeShops();place(firstSquare97+(i-firstSquare97+1)%5)}}
const [,p,l]=places[i];cam.position.set(...p)
 if(walk){cam.position.y=Math.max(1,floor(p[0],p[2]))+1.68;cam.lookAt(l[0],cam.position.y-.1,l[2])}else cam.lookAt(...l)
 cam.rotation.reorder('YXZ');resetWalk();if(i>=first28)pitch=pitches28[i-first28]??-.075;else if(i>=105)pitch=[.044,.021,-.078,.049,.107,.041][i-105];else if(i>=101)pitch=[.171,.169,.453,.046][i-101];else if(i>=93)pitch=[-.007,-.074,.042,.083,-.028,-.071,.021,.113][i-93];else if(i>=84)pitch=[.196,.053,.166,.236,.214,.168,.069,.094,.084][i-84];else if(i>=76)pitch=[.152,.097,.079,.125,.125,.018,.133,.16][i-76];else if(i>=71)pitch=[.218,.364,.211,.167,.217][i-71];else if(i>=66)pitch=[.267,.129,.143,.232,.26][i-66];else if(i>=59)pitch=[.105,.17,.19,.122,.098,.12,.064][i-59];else if(i>=50)pitch=[.263,.344,.088,.135,.128,.31,.095,.07,.131][i-50];else if(i>=43)pitch=[-.165,-.173,-.096,-.236,-.23,-.183,-.128][i-43];else if(i>=38)pitch=[.079,.055,.092,.031,.061][i-38];else if(i>=35)pitch=[.09,.1,.041][i-35];else if(i>=32)pitch=[.072,.089,.033][i-32];else if(i===31)pitch=-.156;else if(i>=19)pitch=[.156,.169,.204,.186,-.169,-.156,.033,-.172,.032,-.164,.087,-.092][i-19];if(i===28)pitch=-.315;if(i===16)pitch=.098;if(i===17)pitch=.063;if(i===18)pitch=.012;if(i===13)pitch=.079;if(i===14)pitch=.115;if(i===15)pitch=.04;if(i===1)pitch=-.237;if(i===10||i===12)pitch=.179;if(i===11)pitch=.08;if(i===9)pitch=.175;if(i===2)pitch=.157;if(i===3)pitch=.154;if(i===5)pitch=.157;if(i===6)pitch=.061;if(i===7)pitch=.139;if(i===8)pitch=.018
 Array.from(nav.children).forEach((el,j)=>el.classList.toggle('on',i===j))
 nav.children[i]?.scrollIntoView({block:'nearest',inline:'nearest'});$('hint').textContent=walk?'Dra för att titta · WASD / pilar för att gå · Skift för högre fart · H dölj meny':'Dra för att titta · WASD för att flyga · Q / E för höjd · Rulla för att zooma'
 $('info').hidden=true;$('info').textContent=''
}
let squareTour=false,squareMeters=0
const duvanRoute=new T.CatmullRomCurve3([[-354.5,38.3],[-354.5,45],[-354.4,51],[-354.25,56.9],[-355.2,58.4],[-358.75,59.15]].map(([x,z])=>V(x,0,z)))
const crossing63=[7.245,4.873,2.944,1.176,.471,-1.44,-4.58,-7.55,-9.6,-11.92,-14.624].map(z=>mag63(14.316,z))
const deckRoute63=new T.CatmullRomCurve3([mag63(12.273,8.885),mag63(13.125,7.19),mag63(14.041,5.899),...crossing63.slice(2)])
function gaze63(path,u){
 const target=path.getPointAt(Math.min(1,u+.077))
 if(path===yardPath){
 target.lerp(front62(14.55,-5.83),.73*Math.exp(-((u-.176)**2)/.00115))
 target.lerp(quay12(319.42,191.85),.454*Math.exp(-((u-.532)**2)/.0018))
 target.lerp(mag63(10.211,0),.539*Math.exp(-((u-.682)**2)/.0018))}
 return target.lerp(mag63(13,-28.732),T.MathUtils.smoothstep(u,.86,.992))}
const yardPath=new T.CatmullRomCurve3([...[11.24,6.45,3,.43,-3.22,-5.82,-9.6,-11.67].map(z=>front62(13.04,z)),quay12(317.73,216.962),quay12(318.756,212.03),quay12(317.958,204.71),quay12(316.54,196.5),quay12(315.851,189.08),quay12(316.441,186.081),...crossing63])
 const hamPath=new T.CatmullRomCurve3([[79,12],[71,9.1],[63,6.6],[57,4.52],[51,2.13],[43,2.02],[34,1.77],[24,1.8],[16,1.8],[9,1.7],[3,1.69]].map(([x,z])=>lane7(x,z)))
 $('hamWalk').onclick=()=>{stop();place(2);activePath=hamPath;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Hamngatan · Dra eller tryck Esc för att avbryta'}
 const cornerPath=new T.CatmullRomCurve3([pos8(1,38.5,12.8),pos8(1,37,10),pos8(1,35.6,7.6),pos8(1,34.34,4),pos8(1,33.6,1.7),pos8(2,1.23,1.34),pos8(2,7,1.23),pos8(2,16,1.21),pos8(2,24,1.22),pos8(2,30,1.24)])
 function gaze8(u){
 const t=cornerPath.getPointAt(Math.min(1,u+.123)),[a,b]=local8(2,t)
 if(u<.19)return pos8(1,28+u*26,0)
 return pos8(2,Math.max(a,34.4*T.MathUtils.smoothstep(u,.65,.87)),.17).lerp(lane7(18,.38),T.MathUtils.smoothstep(u,.78,1.0))
 }
 $('cornerWalk').onclick=()=>{stop();place(9);activePath=cornerPath;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Källaren 2 · Dra eller tryck Esc för att avbryta'}
 let fromBridge50=location.hash==='#norr50'
const bridgePath50=new T.CatmullRomCurve3([[110.55,211.26],[116,211.26],[124.9,211.27],[130.62,211.12],[140,211.01],[149,211.06],[155,211.14],[160.41,211.22],[164.7,211.26],[168.63,211.21],[173.1,211.06],[178,211.08],[182,211],[188.06,210.98],[192.2,210.95],[194.59,210.32],[195.38,208.83],[195.72,207.61]].map(([x,z])=>quay12(x,z)))
let northPath=fromBridge50?bridgePath50:null
const oldPath50=new T.CatmullRomCurve3([pos10(0,8,1.56),pos10(0,3.42,1.78),pos10(0,.71,1.92),pos10(1,21,2.42),pos10(1,13.07,2.92),pos10(1,7.387,3.69),pos10(1,4.48,4.17),pos10(2,12.6,-1.65)])
$('northWalk').onclick=()=>{fromBridge50=index===bridgeIndex50||index===12;northPath=fromBridge50?bridgePath50:oldPath50;stop();place(fromBridge50?bridgeIndex50:10);const q=northPath.getPoint(0),to=fromBridge50?quay12(121,211.08):pos10(0,2,0);cam.position.set(q.x,floor(q.x,q.z)+1.68,q.z);cam.lookAt(to.x,cam.position.y+.45,to.z);resetWalk();activePath=northPath;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Mot Tullstugan · Dra eller tryck Esc för att avbryta'}
function look10(u){if(fromBridge50){
 const p=northPath.getPointAt(Math.min(1,u+.069))
 return p.lerp(quay12(122,207),.31*Math.exp(-(((u-.067)/.051)**2))).lerp(quay12(174.1,209.86),.47*Math.exp(-(((u-.661)/.03)**2))).lerp(quay12(191.94,209.66),.48*Math.exp(-(((u-.843)/.031)**2))).lerp(quay12(192.93,208.12),T.MathUtils.smoothstep(u,.921,.983))}
 let t=northPath.getPointAt(Math.min(1,u+.16));const [x]=local10(1,t);return t.lerp(pos10(1,x,.15),.62).lerp(pos10(2,9.41,-1.8),T.MathUtils.smoothstep(u,.59,.9))}
function pierPt(x,d=0){return V(x+.43*d,0,-5.51+.476*(x-43.71)-.903*d)}
const pierPath=new T.CatmullRomCurve3([33.7,29,25,19,10,3,-4,-11,-16].map(x=>pierPt(x,-3.265)))
$('pierWalk').onclick=()=>{stop();place(1);activePath=pierPath;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Längs södra piren · Dra eller tryck Esc för att avbryta'}
const dockPath=new T.CatmullRomCurve3([[14.67,11.31],[12,7],[6,5.51],[-2.4,4],[-11,4.7],[-13.87,7.36]].map(([x,z])=>quay12(x,z)))
$('dockWalk').onclick=()=>{stop();place(13);activePath=dockPath;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='S/S Trafik · Klicka på fartyget för fakta'}
const railPath=new T.CatmullRomCurve3([[1,94],[2.5,81],[2.1,69],[1.84,51],[1.69,39],[1.37,30],[1.91,22],[2.44,14],[1.78,8]].map(([x,z])=>quay12(x,z)))
$('quayWalk').onclick=()=>{stop();place(14);activePath=railPath;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Lastkajen · Förbi kranen och godsvagnen'}
function railGaze12(u){
 let q=railPath.getPointAt(Math.min(1,u+.134))
 const look=(x,z,a)=>q.lerp(quay12(x,z),a)
 look(12,104,1-T.MathUtils.smoothstep(u,0,.088))
 look(7,43,.771*Math.exp(-((u-.532)**2)/.0038))
 look(-2.56,27,.786*Math.exp(-((u-.721)**2)/.0044))
 look(0,-3,T.MathUtils.smoothstep(u,.735,.925))
 return q
}
const icePath=new T.CatmullRomCurve3([[-10.4,7.34],[-6.93,7.046],[-2.81,6.712],[1.68,6.48],[6.38,6.036],[8.25,4.03],[7.53,2.994]].map(([x,z])=>front13(x,z)))
$('iceWalk').onclick=()=>{stop();place(17);const q=icePath.getPoint(0),to=front13(-5,1.52);cam.position.set(q.x,floor(q.x,q.z)+1.68,q.z);cam.lookAt(to.x,cam.position.y+.09,to.z);resetWalk();activePath=icePath;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Moster Elins · Klicka på luckan för kontaktuppgifter'}
const shorePath=new T.CatmullRomCurve3([[-103.14,92.5],[-109.54,91.32],[-114,91.63],[-117.93,92.65],[-125.81,95.82],[-131.98,97.75],[-140.26,99.86],[-155.86,104.133],[-163.16,105.81],[-173.29,106.76],[-184.91,107.955],[-194.92,108.821]].map(([x,z])=>quay12(x,z)))
$('shoreWalk').onclick=()=>{stop();place(27);const p=shorePath.getPoint(0),to=quay12(-115,83);cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(to.x,cam.position.y,to.z);resetWalk();activePath=shorePath;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Strandbadet · Från rampen till norra långhuset · Dra för att ta över'}
function shoreAim15(u){
 const t=T.MathUtils.smoothstep,a=shorePath.getPointAt(Math.min(1,u+.104))
 return quay12(-115,84).lerp(a,t(u,.03,.184)).lerp(quay12(-130,100.65),t(u,.166,.228)*(1-t(u,.237,.29))).lerp(quay12(-161,108.95),t(u,.34,.51)*(1-t(u,.534,.601))).lerp(quay12(-189,87),t(u,.61,.702)*(1-t(u,.737,.849))).lerp(quay12(-199,111.3),t(u,.811,.963))}
const swimPath=new T.CatmullRomCurve3([[-4.5,98.4],[-11.3,98.2],[-20,98.15],[-28.46,97.75],[-30.39,100.96],[-31.44,115],[-32.61,122.63],[-37.55,125.85],[-47.78,125.03],[-66,123.565],[-84.88,122.3],[-97.09,120.93],[-102.43,118.88],[-114.36,114.55]].map(([x,z])=>quay12(x,z)))
$('swimWalk').onclick=()=>{stop();place(23);const p=swimPath.getPoint(0),to=quay12(-28,97);cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(to.x,cam.position.y,to.z);resetWalk();activePath=swimPath;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Från kajen till Guldkroksbadet · Dra för att ta över'}
function swimAim(u){
 const t=T.MathUtils.smoothstep
 return quay12(-27,97).lerp(quay12(-47,109),t(u,.075,.236)).lerp(quay12(-84,102),t(u,.36,.594)).lerp(quay12(-125,109),t(u,.746,.933))}
const path37=pts=>new T.CatmullRomCurve3(pts.map(([x,z])=>quay12(x,z)))
const southWalk37=path37([[98.1,-98.19],[101.66,-96.78],[104.42,-94.93],[107.6,-94.17],[110.46,-93.36],[111.36,-91.48],[110.09,-89.1]])
const northWalk37=path37([[-99,-97.42],[-102,-96.33],[-105,-95.48],[-108,-95.11],[-110.16,-94.65],[-111.55,-93.08]])
const fullWalk37=path37([[-3,-117],[24,-114.45],[42,-112.07],[65,-106.98],[86.6,-101.67],...southWalk37.points.map(p=>local12(p))])
function start37(i){stop();if(i===south37+5){place(south37);return}const north=i===south37+1||i===south37+4,full=i===south37+2
 place(north?south37+1:full?i:south37);activePath=north?northWalk37:full?fullWalk37:southWalk37
 squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Vågbrytaren · Separat virtuell utsiktspunkt'}
function focus37(u){
 if(activePath===fullWalk37&&u<.86)return activePath.getPointAt(Math.min(1,u+.1))
 const north=activePath===northWalk37,s=north?-1:1
 const a=north?quay12(-108.8,-91.6):quay12(107.4,-90.7)
 const angle=Math.atan2(a.x-walker.x,a.z-walker.z),d=quay12(0,125).sub(walker),delta=Math.atan2(d.x,d.z)-angle
 const u37=T.MathUtils.smoothstep(u,activePath===fullWalk37?.985:.8,1.05)
 const v=angle+u37*Math.atan2(Math.sin(delta),Math.cos(delta))
 return walker.clone().add(V(Math.sin(v),0,Math.cos(v)).multiplyScalar(Math.hypot(walker.x-a.x,walker.z-a.z)))}
const approach39=[[71.34,8.86],[72.78,9.43],[73.65,10.35],[73.73,11.44],[73.73,13.12],[73.73,15.26]]
const swimPath39=path39(approach39),walkPath39=path39([[58.3,3],[63,3.2],[68.8,3.22],[70.76,5.21],...approach39])
function path39(pts){return new T.CatmullRomCurve3(pts.map(([x,z])=>south39(x,z)))}
const return39=path39(approach39.slice().reverse())
function climb39(){
 const p=south39(73.73,15.26)
 if(Math.hypot(walker.x-p.x,walker.z-p.z)>.64){start39(index);return}
 stop();activePath=return39;squareTour=true;squareMeters=0
 $('guided28').textContent='Ner till vattnet';$('guided28').onclick=()=>start39(index)
 $('hint').textContent='Tillbaka upp på Södra piren'
}
function start39(i){
 stop();const long=i>=swim39+3;place(long?swim39+4:swim39);activePath=long?walkPath39:swimPath39
 squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Södra piren · Ner mot Vättern'}
const route40=new T.CatmullRomCurve3([123,127,131,135,139,143,147,151,154.8].map(x=>quay12(x,.532*x+27.66+.28*Math.sin(.28*x))))
function enter40(){stop();place(estuary40+1);activePath=route40;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Hjoån · Mot mynningen i Vättern'}
const route36=new T.CatmullRomCurve3([[8.37,87.6],[8.95,83],[9.24,78],[9.25,71],[9.33,63],[8.52,55],[6.62,48]].map(([x,z])=>quay12(x,z)))
function start36(){stop();place(guest36);activePath=route36;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Gästkajen · Mot S/S Trafik'}
const steps35=new T.CatmullRomCurve3([[-186.62,165.17],[-186.63,168.4],[-186.64,170.3],[-186.68,172.03]].map(([x,z])=>quay12(x,z)))
function enter35(){
 stop();place(stair35);activePath=steps35;squareTour=true;squareMeters=0
 $('hint').textContent='Villa Guldkroken · Tre steg till verandan'
}
const villaPath=new T.CatmullRomCurve3([[-92,158.91],[-99.71,159.09],[-115.83,148.94],[-124.54,144.55],[-129.86,142.61],[-136.75,143.16],[-148.89,146.47],[-149.96,147.35],[-155.68,151],[-165.62,152.65],[-172.79,148.74],[-178.26,144.96],[-180.49,145.06],[-181.49,147.98],[-181.47,155.71],[-182.18,159.17],[-185.82,160.81],[-186.6,163.39],[-186.61,168.16],[-186.64,170.35],[-186.66,171.97]].map(([x,z])=>quay12(x,z)))
$('villasWalk').onclick=()=>{stop();place(19);const p=villaPath.getPoint(0),to=quay12(-103,169);cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(to.x,cam.position.y,to.z);resetWalk();activePath=villaPath;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Idun · Viktoria · Flora · Guldkroken · Klicka på en villa'}
function villaAim(u){
 const v28=u*1.245
 if(v28>.93)return quay12(-185.54-T.MathUtils.smoothstep(u,.86,.98),172.57)
 u=v28
 const t=T.MathUtils.smoothstep,p=quay12(-103,170)
 return p.lerp(quay12(-130,170),t(u,.088,.289)).lerp(quay12(-158,170),t(u,.369,.566)).lerp(quay12(-185.54,172.57),t(u,.661,.863))}
const avenue13=new T.CatmullRomCurve3([[24,122.4],[18.8,124.4],[12,126],[5,127.6],[2.12,129.39],[1.68,134],[1.65,144.1],[1.7,153],[1.1,160.97],[-1.42,159.903],[-6.48,154.94],[-17,155.136],[-38,155.52],[-56.4,155.86],[-60.7,156.71],[-72.29,164.6],[-76.71,167.55],[-82.84,161.63],[-92,158.91]].map(([x,z])=>quay12(x,z)))
$('parkWalk').onclick=()=>{stop();place(16);let q=avenue13.getPoint(0),to=quay12(11,126);cam.position.set(q.x,floor(q.x,q.z)+1.68,q.z);cam.lookAt(to.x,cam.position.y+.135,to.z);resetWalk();activePath=avenue13;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Från hamnen till Stadsparken · Dra för att ta över'}
function parkAim13(u){
 const t=avenue13.getPointAt(Math.min(1,u+.048))
 return t.lerp(quay12(-99.71,159.09),T.MathUtils.smoothstep(u,.94,1))
}

let activePath=duvanRoute
 $('yardWalk').onclick=()=>{stop();place(7);activePath=yardPath;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Genom porten · Dra eller tryck Esc för att avbryta'}
 
$('sqWalk').onclick=()=>{stop();place(5);activePath=duvanRoute;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Promenad till Vete & Råg · Dra eller tryck Esc för att avbryta'}
function stop(){if(squareTour)$('hint').textContent='Dra för att titta · WASD för att gå · H dölj meny';squareTour=false;tour=false;$('tour').textContent='Starta rundtur'}
places.push(['Viktoriagatan',[-173.75,0,-403.33],[-178.75,0,-407.33]])
for(const [label,x,z,tx,tz] of [['Bellevue',-115.9,187.61,-79,200.3],['Hotellentrén',-60.44,243.47,-59.45,226.98],['Parkfasaden',-34.21,165.5,-50.6,190.5]])places.push([label,quay12(x,z).toArray(),quay12(tx,tz).toArray()])
const arrival16=new T.CatmullRomCurve3([[-91,237.68],[-82.5,237.53],[-73.6,236.7],[-65.9,235.95],[-60.82,234.09],[-59.28,231.38]].map(([x,z])=>quay12(x,z)))
$('goGate').onclick=()=>{stop();place(33);const p=arrival16.getPoint(0),to=quay12(-70,226);cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(to.x,cam.position.y+.72,to.z);resetWalk();activePath=arrival16;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Hotell Bellevue · Från hotellflygeln till receptionen'}
for(const [label,x,z,tx,tz] of [['Parkentrén',5.04,211.76,-8.8,212.03],['Smidesbågen',-3.85,211.71,-9.6,212.065],['Floragatan',-2.27,221.34,-2.14,192.34]])places.push([label,quay12(x,z).toArray(),quay12(tx,tz).toArray()])
const gate17=new T.CatmullRomCurve3([[5.04,211.76],[1.14,211.71],[-3.9,211.7],[-8.82,212.03],[-16.1,212.51],[-22.1,212.9],[-25.48,212.35],[-26.18,210.11],[-23.62,201.38],[-20.2,193.34],[-18.03,188.14],[-15.67,175.82],[-10.62,167.84],[-7.14,162.03],[-6.48,154.94]].map(([x,z])=>quay12(x,z)))
$('arrival17').onclick=$('goGate').onclick
$('goGate').onclick=()=>{stop();place(35);activePath=gate17;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Genom Stadsparken · Från Floragatan förbi Bellevue till Parkvägen'}
function target17(u){
 const p=gate17.getPointAt(Math.min(1,u+.109))
 if(u>.84)return p.lerp(quay12(-25,155.3),T.MathUtils.smoothstep(u,.84,1))
 return p.lerp(quay12(-39,187.15),T.MathUtils.smoothstep(u,.42,.6)*(1-T.MathUtils.smoothstep(u,.62,.75))*.64)
}
for(const [label,x,z,tx,tz] of [['Livingroom',23.44,212.3,22.38,207.5],['Hamngatan 18',29.25,224,29.25,207.48],['Systembolaget',34.33,212.26,35.31,207.9],['Hamnfasaden',14.83,152.1,31.43,166],['Entréerna',29.18,221.66,29.18,207.5]])places.push([label,quay12(x,z).toArray(),quay12(tx,tz).toArray()])
const gym18=new T.CatmullRomCurve3([[29.18,221.66],[29.18,218.9],[29.18,214.4],[29.18,212.6],[27.91,211.11],[25.59,210.76],[23.43,210.31],[22.38,208.96]].map(([x,z])=>quay12(x,z)))
$('park17button').onclick=$('goGate').onclick
$('goGate').onclick=()=>{stop();place(42);activePath=gym18;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Hamngatan 18 · Från Hamngatan till Livingroom'}
for(let [n,x,z,a,b] of [['Hjoån',-264.19,-165.35,-233,-139],['Norrbro',-193.86,-116.13,-196,-89],['Mynningen',-145.15,-38.92,-137,-25],['Ånabacken',-390.89,-222.5,-357,-224],['Hammarsvägen',-577.6,-151.82,-553,-165],['Matorpsbron',-842.6,-375.5,-815,-367],['Ådalen',-279,-170,-263,-167]])places.push([n,[x,0,z],[a,0,b]])
const cross20=new T.CatmullRomCurve3([[-269.25,-161.54],[-267.66,-162.8],[-264.19,-165.35],[-260.8,-167.9],[-259.08,-169.14]].map(([x,z])=>V(x,0,z)))
const shop44=new T.CatmullRomCurve3([[29.18,221.66],[29.18,218.9],[29.18,214.4],[29.18,212.6],[30.55,210.84],[33.05,210.36],[34.86,209.92],[35.31,208.96]].map(([x,z])=>quay12(x,z)))
function enter44(right){
 stop();catalog.hidden=true;selected=null;lastPin=-1;place(42);activePath=right?shop44:gym18;squareTour=true;squareMeters=0;panel.hidden=true
 $('hint').textContent='Hamngatan 18 · Över gatan till '+(right?'Systembolaget':'Livingroom')
 const btn=$('guided28');btn.hidden=false;btn.textContent=right?'Gå till Livingroom':'Gå till Systembolaget';btn.onclick=()=>enter44(!right)
}
$('gym20button').onclick=()=>enter44(false)
$('shop44button').onclick=()=>enter44(true)
$('goGate').onclick=()=>{stop();place(43);let q=cross20.getPoint(0);cam.position.set(q.x,floor(q.x,q.z)+1.68,q.z);cam.lookAt(-261,cam.position.y-.75,-167);resetWalk();activePath=cross20;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Stadsgårdsbron · Blick mot Norrbro och Vättern'}
for(let [n,x,z,a,b] of [['Guldkroksskolan',-711.74,275.36,-734.7,265.8],['Klockgaveln',-721.87,271.72,-734.7,265.8],['Centralskolan',-720.19,253.29,-698.22,223.1],['Gymnastikhuset',-738.65,236,-744.2,218],['Regnskyddet',-728.66,229.9,-726,218],['Linnégatan',-699,198,-696,213],['Skolgården',-762.24,285.59,-798.15,273.3],['Bollplanen',-950,249.2,-920,245.5],['Västra gården',-903.15,302.4,-875,272]])places.push([n,[x,0,z],[a,0,b]])
const skolPath21=new T.CatmullRomCurve3([[-711.74,275.36],[-717.4,273.8],[-721.5,272.3],[-726.12,269.65],[-730.26,267.89]].map(([x,z])=>V(x,0,z)))
$('river21button').onclick=$('goGate').onclick
$('goGate').onclick=()=>{stop();place(50);activePath=skolPath21;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Guldkroksskolan · Mot klockgaveln på folkskolan från 1910'}
const point22=(x,z)=>V(-1947.4+.993883*x+.110434*z,0,-182.9-.110434*x+.993883*z)
for(let [n,x,z,a,b] of [['Estrid Ericsonskolan',53.1,29,52,4],['Huvudentrén',51.94,12.58,53.42,0],['Tegelhörnet',58.12,19.5,43,12.2],['Cykelställen',82.4,11.98,59.72,3.98],['Norra gården',58.67,-35.83,53.77,-16.89],['Västra fasaden',-19.83,-7.41,3.14,-8.19],['Falköpingsvägen',53.1,44,48,3]])places.push([n,point22(x,z).toArray(),point22(a,b).toArray()])
const route22=new T.CatmullRomCurve3([[53.1,29],[52.68,22],[52.58,17.1],[52.61,12.7],[53.34,6.11],[53.43,3.294]].map(p=>point22(...p)))
$('school21button').onclick=$('goGate').onclick
$('goGate').onclick=()=>{stop();place(59);activePath=route22;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Estrid Ericsonskolan · Över förplatsen från Falköpingsvägen'}
function at23(x,z){return quay12(241.56-.993714*x+.11195*z,222.36-.11195*x-.993714*z)}
function back23(p){
 const [x,z]=local12(p)
 return [-.993714*(x-241.56)-.11195*(z-222.36),.11195*(x-241.56)-.993714*(z-222.36)]}
for(const [name,x,z,X,Z] of [['Anden 1',-6.144,8.059,5.33,0],['Stila',6.168,7.97,6.168,0],['Känsla',21.266,7.653,21.266,0],['Regeringsgatan',-6.107,-7.12,-.654,-6.73],['Hamngatan 3',13.28,7.79,11.02,0]])places.push([name,at23(x,z).toArray(),at23(X,Z).toArray()])
const route23=new T.CatmullRomCurve3([[.142,1.31],[1.62,1.128],[5.75,1.133],[9.3,1.15],[15.46,1.196],[19.1,1.176],[21.21,1.33]].map(p=>at23(...p)))
$('estrid22button').onclick=$('goGate').onclick
$('goGate').onclick=()=>{stop();place(66);const p=route23.getPointAt(0),to=at23(4,0);cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(to.x,cam.position.y,to.z);resetWalk();activePath=route23;squareTour=true;squareMeters=0;panel.hidden=true;$('hint').textContent='Hamngatan 3 · Från Stila till Känsla'}
for(const [n,x,z,X,Z] of [['Röhsska huset',60.32,5.84,46.04,-9.084],['Uteserveringen',73.508,-11.33,66.84,-10.04],['Glasverandan',56.75,-19.67,45.82,-12.39],['Norrbro mot stan',73.49,.609,50,-4.95],['Åträdgården',58.3,-24.505,45.91,-8.13]])places.push([n,at23(x,z).toArray(),at23(X,Z).toArray()])
function terrace23(x,z){return at23(51.72+x*.98169+z*.1905,-1.82-x*.1905+z*.98169)}
const climb23=new T.CatmullRomCurve3([22.09,19.23,17.43,15.68,13.07,10.31,7.63,5.29,2.4].map(x=>terrace23(x,-4.88)))
$('patioTour').onclick=()=>{stop();place(72);const p=climb23.getPointAt(0),to=terrace23(0,-4.88);cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(to.x,cam.position.y,to.z);resetWalk();pitch=.198;activePath=climb23;squareTour=true;squareMeters=0;panel.hidden=true;catalog.hidden=true;$('hint').textContent='Känsla · Uppför trappan till trädäcket'}
for(let [n,x,z,X,Z] of [['Vågen',51.6,145.7,70,164],['Guldkanten',56.35,175.64,63.3,175.64],['Castello · Sushi & Pasta',81.97,147.3,81.97,156.5],['Hamngatan 16',95.4,216.7,83.5,205.9],['Hjo Blomster',105.4,209.6,96.94,201.1],['Yta',89.6,209.32,81,206.45],['Magasinsgatan',56.69,194.65,63.3,168],['Innergården',80.05,190,80.05,168.12]])places.push([n,quay12(x,z).toArray(),quay12(X,Z).toArray()])
const quayWalk24=new T.CatmullRomCurve3([[60.13,180.7],[60.13,175.64],[60.13,166],[60.13,157.21],[61.42,153.91],[64.56,152.354],[70,153.06],[77.4,153.03],[81.97,153.06]].map(([x,z])=>quay12(x,z)))
$('shop23button').onclick=$('goGate').onclick
$('goGate').onclick=()=>{stop();place(77);const p=quayWalk24.getPointAt(0),to=quay12(63.3,175.64);cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(to.x,cam.position.y,to.z);resetWalk();activePath=quayWalk24;squareTour=true;squareMeters=0;panel.hidden=true;catalog.hidden=true;$('hint').textContent='Magasinsgatan · Från kaféet runt hörnet till hamnsidan'}
for(let [n,x,z,X,Z] of [['Pedagogien',6.47,254.21,22.72,266.82],['Kulturkvarteret',39.63,260.35,39.63,270.85],['Park 1954',63.16,248.135,63.15,263],['Samskolan',8.414,260.673,20.44,267],['Biblioteket',1.68,292.15,12.42,301.76],['ICA',-75.87,336.92,-76.31,319.035],['Vasagatan',-101.92,307.06,-88.36,287.33],['Bangatan',-95.01,253.44,-74.18,267.33],['Entrétorget',31.18,259.64,43.89,270.81]])places.push([n,quay12(x,z).toArray(),quay12(X,Z).toArray()])
const culture25=new T.CatmullRomCurve3([[5.32,262.17],[12.35,261.51],[20.07,260.64],[27.52,259.87],[33,259.17],[38.28,259.884],[39.61,263.83],[39.61,268.844]].map(([x,z])=>quay12(x,z)))
const market25=new T.CatmullRomCurve3([[-77.34,345.851],[-77.39,338.7],[-77.72,329.01],[-78.29,325.71],[-80.42,324.053],[-81.48,322.71]].map(([x,z])=>quay12(x,z)))
$('quay24button').onclick=$('goGate').onclick
function begin25(path,i,target,txt){
 stop();place(i);const p=path.getPointAt(0);cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(target.x,cam.position.y+.89,target.z);resetWalk();activePath=path;squareTour=true;squareMeters=0;panel.hidden=true;catalog.hidden=true;$('hint').textContent=txt}
$('goGate').onclick=()=>begin25(culture25,84,quay12(15,266.79),'Bangatan · Förbi samskolan till Kulturkvarteret')
$('icaWalk25').onclick=()=>begin25(market25,89,quay12(-81.48,319.04),'Vasagatan 1 · Från parkeringen till ICA')
const link25=new T.CatmullRomCurve3([[-81.48,322.71],[-86,321.13],[-90.24,320.37],[-90.36,317.16],[-90.28,301],[-90.45,284],[-90.39,270.42],[-89.54,266.19],[-86.25,264.67],[-67.09,264.21],[-48.28,263.72],[-26.77,263.18],[-3.97,263.28],[5.32,262.17],[12.35,261.51],[20.07,260.64],[27.52,259.87],[33,259.17],[38.28,259.884],[39.61,263.83],[39.61,268.844]].map(([x,z])=>quay12(x,z)))
$('link25').onclick=()=>begin25(link25,89,quay12(-87,319.18),'ICA till Kulturkvarteret · Vasagatan och Bangatan')
function aim25(u){
 const t=Math.min(1,u),p=link25.getPointAt(Math.min(1,t+.043))
 if(t<.04)p.lerp(quay12(-87,319.18),.64*(1-t/.04))
 else if(t>.72)p.lerp(quay12(20.24,266.79),.59*Math.exp(-((t-.815)**2)/.0027))
 if(t>.9)p.lerp(quay12(39.62,270.85),T.MathUtils.smoothstep(t,.9,.972))
 return p}
for(let [n,x,z,X,Z] of [['Vid Bellevue',-30.86,264.63,-65.24,246.28],['Refugen',-26.67,261.72,-26.67,244.43],['Hamnbacken',-15.15,264.43,-3.28,248.01],['Floragatan söder',-5.86,263.124,15.72,263.06],['Vasahörnet',-91.17,265.137,-67.21,259.64],['Över Vasagatan',-91.9,274.91,-107,274.98],['Vasastråket',-90.32,308.124,-95,285.24],['Hotellets infart',-53.19,244.599,-63.61,228.04]])places.push([n,quay12(x,z).toArray(),quay12(X,Z).toArray()])
$('culture26').onclick=$('goGate').onclick
$('goGate').onclick=$('link25').onclick
for(let [n,x,z,X,Z] of [['Villa Vettern',-13.04,247.31,-20.127,267.12],['Bangatan 5A',-20.079,249.336,-20.117,267.22],['Kryssräcket',-22.733,262.112,-20.09,266.357],['Mot Bellevue',-24.65,264.838,-53.01,226.655]])places.push([n,quay12(x,z).toArray(),quay12(X,Z).toArray()])
const cross26=new T.CatmullRomCurve3([[-17.77,263.27],[-21.272,263.36],[-25.51,262.91],[-26.57,260.62],[-26.64,254.56],[-26.59,249.28],[-28.13,247.54],[-34.34,247.34],[-43.51,247.39],[-50.014,247.19],[-52.29,245.32],[-53.34,239.36],[-56.22,236.27],[-59.04,233.75],[-59.26,230.25]].map(([x,z])=>quay12(x,z)))
function aim26(u){
 const p=cross26.getPointAt(Math.min(1,u+.132))
 if(u<.23)p.lerp(quay12(-20.09,267.12),1-T.MathUtils.smoothstep(u,.014,.194))
 if(u>.39)p.lerp(quay12(-59.29,227.31),T.MathUtils.smoothstep(u,.395,.817))
 return p}
$('hotel27').onclick=()=>begin25(cross26,101,quay12(-20.09,267.12),'Villa Vettern · Över Bangatan till Bellevue')
for(let [n,x,z,X,Z] of [['Hjo-Grillen',-149.19,249.36,-155.02,264.13],['Serveringen',-145.29,260.27,-154.52,264.88],['Luckan',-154.51,262.43,-154.51,264.31],['Prärien',-137.35,300.55,-145.9,307.06],['Mittenträdet',-152.97,306.65,-143.51,305.99],['Parkgången',-169.53,279.43,-156.1,269.16]])places.push([n,quay12(x,z).toArray(),quay12(X,Z).toArray()])
const trail27=new T.CatmullRomCurve3([[-106.78,275.12],[-111.02,275.86],[-115.61,277.96],[-120.59,282.68],[-136.77,299.65],[-140.3,300.51],[-145.42,300.71],[-149.4,299.67],[-164.43,284.38],[-177.17,271.72],[-181.24,267.17],[-179.71,262.15],[-175.11,261.43],[-163.69,261.59],[-158.39,261.52],[-154.51,262.72]].map(([x,z])=>quay12(x,z)))
$('goGate').onclick=()=>begin25(trail27,108,quay12(-121,283),'Prärien · Till Hjo-Grillen genom parken')
function aim27(u){
 const p=trail27.getPointAt(Math.min(1,u+.081))
 return p.lerp(quay12(-154.51,264.19),T.MathUtils.smoothstep(u,.788,.981))}
const views28={"hamn": [["Ångaren", 13.28, 8.48, -1.7, -3.35, 0.143], ["Landgången", 7.54, 5.21, 3.98, -1.62, 0.128], ["Akterdäck", -14.54, 4.92, -9.41, -2.36, 0.213], ["Trafik från kajen", -3, 13, 0, -3, 0.081], ["Vid stäven", 15.036, 5.83, 10.17, -2.61, 0.086]], "park": [["Villa Guldkroken", -195.74, 155.83, -185.53, 172.91, 0.158], ["Kurverandan", -186.44, 164.07, -186.5, 171.63, 0.127], ["Guldkrokens gavel", -202.22, 170.1, -193.64, 178.32, 0.204]], "torg": [["Portalen 2D", -317.067, 45.544, -317.759, 48.482, -0.073], ["Kihlbergs port", -315.72, 46.19, -317.759, 48.482, -0.017], ["Gårdsmagasinet", -273.979, 61.151, -268.029, 63.96, 0.144]]}
const first28=places.length,pitches28=[],groups28={}
for(const [key,rows] of Object.entries(views28)){
 groups28[key]=places.length
 const vec=(x,z)=>key==='torg'?V(x,0,z):quay12(x,z)
 for(let [name,x,z,X,Z,pitch] of rows){
 places.push([name,vec(x,z).toArray(),vec(X,Z).toArray()])
 pitches28.push(pitch)}}
const stair35=places.length
places.push(['Villatrappan',quay12(-186.62,165.17).toArray(),quay12(-186.67,173.09).toArray()])
pitches28.push(.045)
const guest36=places.length
for(const [label,x,z,tx,tz,p] of [
 ['Gästkajen',8.37,87.6,13.4,73.4,-.115],['Hamnmagasinet · kajen',3,125,13.4,116,.18],['Vättersniporna',23,122.4,31,116,-.25],['Bodraden',70,124.4,72,131,.104],['Gästplats 8',9.15,78,13,76.8,-.25],['Kajfronten',14.2,101.53,10.4,90,-.23]]){
 places.push([label,quay12(x,z).toArray(),quay12(tx,tz).toArray()]);pitches28.push(p)}
const south37=places.length
for(const [label,x,z,tx,tz,p] of [
 ['Hjo Södra fyr',98.1,-98.19,107.4,-90.7,.126],['Hjo Norra fyr',-99,-97.42,-108.8,-91.6,.129],['Vågbrytaren',-3,-117,21,-114,-.065],['Fyrbalkongen från piren',103.92,-94.62,107.4,-90.7,.36],['Inloppet från norr',-104.88,-94.84,-96,4,-.062],['Fyrutsikt från Södra piren',81.58,-41.41,107.4,-90.7,.015]]){
 places.push([label,quay12(x,z).toArray(),quay12(tx,tz).toArray()]);pitches28.push(p)}
const lakeSpot38=places.length
for(const [label,x,z,tx,tz,p] of [
 ['Vättern · vågorna',-9,-121.15,12,-131.47,-.32],['Lä bakom vågbrytaren',-9,-113.76,14,-108.55,-.285],['Vågorna vid fyren',110,-97.59,101,-102.3,-.24]]){
 places.push([label,quay12(x,z).toArray(),quay12(tx,tz).toArray()]);pitches28.push(p)}
const swim39=places.length
function south39(x,z){return V(-x,0,z).applyAxisAngle(up,-Math.atan2(39.8,83.62)).add(V(43.71,0,-5.51))}
for(const [label,x,z,tx,tz,p] of [
 ['Södra pirens badtrappa',71.34,8.86,73.73,13.55,-.251],['Trappan mot Vättern',73.73,12.41,73.73,17.51,-.482],['Bänken vid badtrappan',71.5,12.41,67.49,10.52,-.217],['Sittplatserna på piren',43.81,3.54,34,6.11,-.115],['Södra pirens gång',58.3,3,68.22,5,-.102]]){
 places.push([label,south39(x,z).toArray(),south39(tx,tz).toArray()]);pitches28.push(p)}
const estuary40=places.length
for(const [label,x,z,tx,tz,p] of [
 ['Hjoåns utlopp',155,111,169.7,116.7,-.148],['Stenskoningen',123,93.22,151,108,-.127],['Strandkanten vid Hjoån',176.5,123.45,169.4,116.4,-.127],['Åbrinken',151,140,159,117,-.131],['Mot småbåtshamnen',148,106.7,119,90,-.102]]){
 places.push([label,quay12(x,z).toArray(),quay12(tx,tz).toArray()]);pitches28.push(p)}
const norr42=places.length
for(const [label,x,z,tx,tz,p] of [['Gula Paviljongen',129.82,219.69,125.19,224.36,.018],['Glassluckan vid ån',125.25,221.37,125.25,224.34,-.034],['Norrbro',113,203.5,118.3,210,-.168],['Bryggan',5.81,96.4,-5.7,90.01,.066],['Glasverandan',4.5,72.9,-4.12,82.88,.089],['Norra Piren',-20,71,-25,79,.082],['Moster Elins Glass',11.4,126.5,17.14,135.1,.145],['Glassluckan',14.43,132.45,14.43,135.4,.001],['ICA Supermarket',-76,337,-80,319,.138],['Livingroom och Systembolaget',29.16,224.7,29.16,207.5,.057]]){
 places.push([label,quay12(x,z).toArray(),quay12(tx,tz).toArray()]);pitches28.push(p)}
const route42=new T.CatmullRomCurve3([[105.6,219.28],[107.27,219.47],[108.61,220.12],[109.52,220.18],[111,219.72],[112,219.43],[119.3,219.3],[123.37,219.66],[125.23,221.31],[125.26,222.96]].map(([x,z])=>quay12(x,z)))
function enter42(){begin25(route42,norr42,quay12(112,219.66),'Gula Paviljongen');$('hint').textContent='Norrbro · Till Gula Paviljongen'}
const playIndex45=places.length
for(const [label,u,v,x,z,p] of [['Strömparterren · Lekplats',-4.35,8.17,.23,-.81,-.038],['Lekskeppet',-7.3,.185,0,.19,-.014],['Klätternätet',-2.71,-.53,.46,-.75,-.088]]){
 places.push([label,play45(u,v).toArray(),play45(x,z).toArray()]);pitches28.push(p)}
const route45=new T.CatmullRomCurve3([[-4.35,8.17],[-2.63,6.17],[-2.09,4.03],[-1.71,2.1],[-1.6,.01],[-1.79,-2.61],[-2.39,-4.43],[-1.7,-6.79],[.81,-7.03],[2.5,-5.52]].map(([u,v])=>play45(u,v)))
function enter45(){begin25(route45,playIndex45,play45(.01,-.4),'Strömparterren · Lekskeppet före renoveringen')}
const launch45=places.length
for(const [label,x,z,X,Z,t] of [['Båtrampen', 100.84, 129.06, 96.82, 114.96, -0.119], ['Båtkranen', 105.72, 94.47, 100.88, 105.45, 0.173], ['Från HSS', 87.2, 122.4, 96.2, 123.4, -0.14], ['Kran från rampen', 96.3, 124.4, 100.95, 106.24, 0.116], ['Kranspelet', 103.41, 105.51, 100.67, 103.37, -0.102], ['Lyftkajen', 102.92, 119.35, 100.67, 103.37, 0.151], ['Från sjöboden', 100.1, 123.8, 87.6, 110.12, -0.031]]){
 places.push([label,quay12(x,z).toArray(),quay12(X,Z).toArray()]);pitches28.push(t)}
const quay45=new T.CatmullRomCurve3([[100.72,130.3],[99.7,127.8],[99.75,125.68],[101.78,123.34],[103.29,120.69],[103.34,115.9],[102.49,110.95],[102.98,107.37],[103.39,105.74]].map(([x,z])=>quay12(x,z)))
function walkPier45(){begin25(quay45,launch45,quay12(95.6,121.14),'Strömparterren · Från rampen till båtkranen')}
const path46=new T.CatmullRomCurve3([[102,201],[99.3,203.5],[98.9,207.3],[96,208.65],[89.2,208.65],[86.6,207.15],[85.1,206.79],[83,206.79],[81,206.79]].map(([x,z])=>quay12(x,z)))
const avenue47=places.length
for(const [label,x,z,X,Z,t] of [['Strömparterren · Från Norrbro',107.3,207,102,183,.068],['Vågen · Parksidan',105.8,194,96,178,.15],['Strömparterren · Från hamnen',105.17,156,106,184,.043]]){
 places.push([label,quay12(x,z).toArray(),quay12(X,Z).toArray()]);pitches28.push(t)}
const roadPark47=Array.from({length:18},(_,i)=>{const z=207-3*i;return quay12(line47(z),z)})
const through47=new T.CatmullRomCurve3(roadPark47),back47=new T.CatmullRomCurve3(roadPark47.slice().reverse())
function stroll47(reverse){
 const path=reverse?back47:through47
 begin25(path,avenue47+(reverse?2:0),path.getPointAt(.17),'Strömparterren · '+(reverse?'Mot Norrbro':'Mot hamnen'))
 const btn=$('guided28');btn.textContent=reverse?'Gå mot hamnen':'Gå mot Norrbro';btn.onclick=()=>stroll47(!reverse)}
const dockWalk48=places.length
for(const [label,x,z,X,Z,t] of [['Hamnparkeringen',105.03,159.34,108,149.5,.035],['Magasinsgatan · Sjöbodarna',103.41,153.04,81.29,142.54,.02],['Infarten till båtrampen',104.44,142.13,96.2,121.6,.001],['Hamnplan · Snedparkeringen',109.3,146.83,124.22,136.7,-.02]]){
 places.push([label,quay12(x,z).toArray(),quay12(X,Z).toArray()]);pitches28.push(t)}
const arrival48=new T.CatmullRomCurve3([[105.03,159.34],[104.95,156.4],[105.12,153.4],[104.86,150.25],[104.18,146.6],[103.25,142.82],[102.53,139.16],[101.62,134.79],[100.84,129.06]].map(([x,z])=>quay12(x,z)))
function enter48(){
 begin25(arrival48,dockWalk48,quay12(108,150),'Hamnparkeringen · Från parken till båtrampen')
 const btn=$('guided28');btn.textContent='Vidare till kranen';btn.onclick=walkPier45}
const fullIndex48=places.length
places.push(['Norrbro till båtkranen',quay12(107.38,207).toArray(),quay12(104,185).toArray()]);pitches28.push(.032)
const whole48=new T.CatmullRomCurve3([...roadPark47,...arrival48.points.slice(2,-1),quay12(100.72,130.3),...quay45.points.slice(1)])
function longTour48(){
 begin25(whole48,fullIndex48,quay12(105,192),'Norrbro · Strömparterren · Hamnplan · HSS')
 const btn=$('guided28');btn.textContent='Visa båtkranen';btn.onclick=()=>{stop();place(launch45+1)}}
function look48(u){
 const t=T.MathUtils.smoothstep
 const aim=whole48.getPointAt(Math.min(1,u+.056))
 const glance=(x,z,c,w,d)=>aim.lerp(quay12(x,z),d*Math.exp(-(((u-c)/w)**2)))
 glance(97.25,177,.18,.059,.43);glance(124,175,.32,.052,.28)
 glance(89,143,.552,.044,.23)
 glance(98,125.4,.733,.055,.65)
 return aim.lerp(quay12(100.67,103.37),t(u,.81,.975))}
const dinner49=new T.CatmullRomCurve3([[86.3,152.91],[84.3,153.01],[82.55,153.04],[82,153.46],[81.97,154.55],[81.97,155.71]].map(([x,z])=>quay12(x,z)))
const launch50=places.length
places.push(['Södra piren från lyftkajen',south39(143,2.52).toArray(),south39(127,3).toArray()]);pitches28.push(-.073)
const southPath50=path39([[143,2.52],[136,2.96],[127,3],[119,3],[107,2.86],[94,3.01],[80,3.07],[75.41,3.11],[73.7,4.27],[73,6.83],[73.17,8.96],[73.72,10.72],[73.73,12.08]])
function descend50(){
 const p=southPath50.getPointAt(1)
 if(Math.hypot(walker.x-p.x,walker.z-p.z)>.66){begin25(southPath50,launch50,south39(127,3),'Södra piren · Från lyftkajen till badtrappan');return}
 stop();activePath=swimPath39;squareTour=true;squareMeters=swimPath39.getLength()-3.18
 $('hint').textContent='Södra piren · Nedför badtrappan'
}
// Append last so the base place order stays intact.
const indexStream50=places.length
places.push(['Hjoån · Åstigen',streamRoute50.getPointAt(0).toArray(),streamRoute50.getPointAt(.155).toArray()]);pitches28.push(-.043)
function walkStream50(){
 begin25(streamRoute50,indexStream50,streamRoute50.getPointAt(.135),'Strömparterren · Längs Hjoån mot Norrbro')
 pitch=-.05
}
function gazeStream50(u){
 const m=streamRoute50.getPointAt(Math.min(1,u+.093))
 const look=(x,z,c,a,w)=>m.lerp(quay12(x,z),a*Math.exp(-(((u-c)/w)**2)))
 look(151.3,178,.3,.28,.057);look(126.55,176.49,.476,.227,.058);look(131,204.47,.69,.34,.081)
 return m.addScaledVector(streamRoute50.getTangentAt(1),5*T.MathUtils.smoothstep(u,.85,.987))
}

const bridgeIndex50=places.length
places.push(['Norrbro till Tullstugan',bridgePath50.getPoint(0).toArray(),quay12(121,211.08).toArray()]);pitches28.push(.11)
if(!fromBridge50)northPath=oldPath50
const tipIndex51=places.length
places.push(['Södra pirens spets',south39(56,3).toArray(),south39(44,3).toArray()]);pitches28.push(-.049)
const mouthIndex51=places.length
places.push(['Längs stranden till Hjoåns mynning',quay12(104.55,87.27).toArray(),quay12(113,88).toArray()]);pitches28.push(-.063)
const tipRoute51=path39([[56,3],[43,2.95],[26,3],[10,3],[4,2.86],[1,2.71],[-.65,2.69],[-2.4,2.93],[-3.48,3.54],[-3.64,4.73]])
const mouthRoute51=new T.CatmullRomCurve3([[104.55,87.27],[108.4,87.6],[111,88.4],[114,89.2],...[116,119,122,125,128,131,134,137,140,143,146,149,152,155].map(x=>[x,.532*x+27.66+.28*Math.sin(.28*x)])].map(([x,z])=>quay12(x,z)))
function walkTip51(){begin25(tipRoute51,tipIndex51,tipRoute51.getPointAt(.13),'Södra piren · Ut till pirspetsen');pitch=-.05}
function walkMouth51(){begin25(mouthRoute51,mouthIndex51,mouthRoute51.getPointAt(.13),'Hjoån · Längs stranden till mynningen');pitch=-.069}
function gazeTip51(u){return tipRoute51.getPointAt(Math.min(1,u+.101)).lerp(south39(-24,7),T.MathUtils.smoothstep(u,.91,.999))}
function gazeMouth51(u){return mouthRoute51.getPointAt(Math.min(1,u+.107)).lerp(quay12(169.7,116.7),T.MathUtils.smoothstep(u,.882,.991))}
const indexBelle51=places.length
places.push(['Stadsparken · Bellevueterrassen',routeBelle51.getPointAt(0).toArray(),routeBelle51.getPointAt(.136).toArray()]);pitches28.push(.032)
function enter51(){begin25(routeBelle51,indexBelle51,routeBelle51.getPointAt(.136),'Från hamnen till Bellevueterrassen');pitch=.03}
function lookBelle51(u){return routeBelle51.getPointAt(Math.min(1,u+.092)).lerp(quay12(-63.27,170.74),T.MathUtils.smoothstep(u,.86,.992))}

const sideIndex53=places.length
 places.push(['Hjoån från mynningen mot Hamnplan',quay12(154,111).toArray(),quay12(151,123).toArray()]);pitches28.push(-.082)
 const sideRoute53=new T.CatmullRomCurve3([[154,111],[153,114],[152.1,117],[151.6,119],[150.7,122],[149.9,126],[149.7,131],[149.1,136],[148.1,140],[147.3,143],[145,145.6],[141,146],[138,145]].map(([x,z])=>quay12(x,z)))
 function walkSide53(){begin25(sideRoute53,sideIndex53,sideRoute53.getPointAt(.16),'Hjoån · Från mynningen mot Hamnplan');pitch=-.081}
 function gazeSide53(u){return sideRoute53.getPointAt(Math.min(1,u+.136)).lerp(quay12(163,134),.31*Math.exp(-(((u-.487)/.119)**2))).lerp(quay12(126,141),T.MathUtils.smoothstep(u,.91,.996))}
 const benchPath53=new T.CatmullRomCurve3([[-68.47,148.72],[-69.1,146.52],[-70.7,144.7],[-71.36,143.27]].map(([x,z])=>quay12(x,z)))
const lind53=places.length
places.push(['Bellevueterrassen · Utsikt mot badet',quay12(-68.47,148.72).toArray(),quay12(-70.22,141.99).toArray()])
pitches28.push(-.127)
const path55=new T.CatmullRomCurve3([[-59.74,155.99],[-46,155.67],[-28.46,155.34],[-14,155.1],[-8.26,154.84],[-5.42,153.68],[-3.81,150.84],[-3.75,142],[-3.67,132],[-3.43,122],[-2.08,116.7],[-2.01,106],[-2.94,101.74],[-5.28,99.14],[-8.18,98.01],[-11.46,97.93],[-14.99,97.82]].map(([x,z])=>quay12(x,z)))
const bathIndex55=places.length
places.push(['Guldkroksbadet · Från Bellevueterrassen',path55.getPointAt(0).toArray(),path55.getPointAt(.1).toArray()])
pitches28.push(-.068)
function start55(){begin25(path55,bathIndex55,path55.getPointAt(.09),'Från Bellevueterrassen till badentrén i hamnen');pitch=-.068}
function look55(u){
 const t=path55.getPointAt(Math.min(1,u+.054))
 t.lerp(quay12(-14.86,145.33),.169*Math.exp(-(((u-.505)/.03)**2)))
 return t.addScaledVector(path55.getTangentAt(1),5*T.MathUtils.smoothstep(u,.94,1))
}
const joinIndex55=places.length
 places.push(['Hamnplan längs Hjoån till Norrbro',quay12(138,145).toArray(),quay12(144.25,147.57).toArray()]);pitches28.push(-.109)
 const joinRoute55=new T.CatmullRomCurve3([
 ...[[138,145],[140.8,145.29],[142.39,145.8],[143.63,147.23],[143.96,148.8]].map(([x,z])=>quay12(x,z)),
 ...Array.from({length:69},(_,j)=>streamRoute50.getPointAt(j/68)),quay12(111.35,203.73),quay12(109.24,205.23),quay12(107.51,206.49)])
 function walkJoin55(){begin25(joinRoute55,joinIndex55,joinRoute55.getPointAt(.075),'Hamnplan · Längs Hjoån till Norrbro');pitch=-.103}
 function gazeJoin55(u){
 const m=joinRoute55.getPointAt(Math.min(1,u+.065))
 const look=(x,z,c,a,w)=>m.lerp(quay12(x,z),a*Math.exp(-(((u-c)/w)**2)))
 look(154,169,.288,.208,.057);look(136,198,.63,.183,.062)
 return m.lerp(quay12(121.71,215.16),T.MathUtils.smoothstep(u,.926,.998))}
 const path56=new T.CatmullRomCurve3([[-14.99,97.82],[-21,97.89],[-24,98.57],[-25.51,100.45],[-26.05,103.53],[-26.27,108.31],[-26.61,114.73],[-26.93,118.82],[-27.88,121.47],[-30.21,122.68],[-34.02,122.79],[-38.74,122.57]].map(([x,z])=>quay12(x,z)))
const poolIndex56=places.length
places.push(['Guldkroksbadet · Bassängkanten',path56.getPointAt(0).toArray(),path56.getPointAt(.18).toArray()])
pitches28.push(-.074)
function start56(){begin25(path56,poolIndex56,path56.getPointAt(.18),'Genom badet till 50-metersbassängen');pitch=-.074}
function look56(u){
 const t=path56.getPointAt(Math.min(1,u+.104))
 t.lerp(quay12(-35.55,110),.26*Math.exp(-(((u-.493)/.098)**2)))
 return t.lerp(quay12(-53,106),T.MathUtils.smoothstep(u,.83,.979))
}
const langan56=places.length;pitches28.push(.196)
 places.push(['Hamngatan 10 · Långan 3',pos10(0,5.01,6.818).toArray(),pos10(0,5.01,0).toArray()])
 const path57=new T.CatmullRomCurve3([[-38.74,122.57],[-42.55,122.28],[-49,121.77],[-60.2,120.93],[-71.6,120.065],[-82.5,119.24],[-86,119.94],[-89.25,120.16],[-94.73,119.91],[-97.21,118.19],[-98.01,113.56],[-97.46,106.27],[-97.1,100.05],[-97.22,95.54],[-98.14,92.88],[-100.07,92.04],[-103.1,92.49],[-107.84,93.49],[-112.44,94.53],[-116.25,95.22]].map(([x,z])=>quay12(x,z)))
const beachIndex57=places.length
places.push(['Guldkroksbadet · Mot Strandbadet',path57.getPointAt(0).toArray(),path57.getPointAt(.123).toArray()])
pitches28.push(-.086)
function start57(){begin25(path57,beachIndex57,path57.getPointAt(.115),'Förbi lilla bassängen mot Strandbadet');pitch=-.086}
function look57(u){
 const t=path57.getPointAt(Math.min(1,u+.075))
 t.lerp(quay12(-89.5,106),.281*Math.exp(-(((u-.63)/.062)**2)))
 t.lerp(quay12(-112.1,85),.226*Math.exp(-(((u-.92)/.046)**2)))
 return t.lerp(quay12(-130,97),T.MathUtils.smoothstep(u,.91,.995))
}
const emil59=places.length
 places.push(['Hamngatan 6 · Långan 5',lane7(18.47,2.973).toArray(),lane7(18.47,-9.991).toArray()]);pitches28.push(.031)
const greenIndex57=places.length
 places.push(['Från Norrbro förbi Gula Paviljongen',quay12(115.8,219.49).toArray(),quay12(125.18,222.89).toArray()]);pitches28.push(-.046)
 const greenRoute57=new T.CatmullRomCurve3([[115.8,219.49],[121,219.4],[125,219.23],[129,219.18],[135,219.1],[141,219.05],[147,219],[151,218.78],[155,218.62]].map(([x,z])=>quay12(x,z)))
 function walkGreen57(){begin25(greenRoute57,greenIndex57,greenRoute57.getPointAt(.159),'Norrbro · Förbi Gula Paviljongen längs Hamngatan');pitch=-.061}
 function gazeGreen57(u){
 const m=greenRoute57.getPointAt(Math.min(1,u+.138))
 m.lerp(quay12(125.8,224.9),.712*Math.exp(-(((u-.195)/.117)**2)))
 m.lerp(quay12(136.1,229.8),.412*Math.exp(-(((u-.431)/.095)**2)))
 return m.lerp(quay12(166,219.14),T.MathUtils.smoothstep(u,.78,.997))}
 const path58=new T.CatmullRomCurve3([[-116.25,95.22],[-117.76,95.28],[-123,97.11],[-128.53,99.085],[-132.57,100.51],[-135.45,100.74],[-141.6,101.98],[-146.14,103.62],[-152.61,105.76],[-157.34,106.41],[-160.33,105.75],[-162.44,104.78]].map(([x,z])=>quay12(x,z)))
const hutIndex58=places.length
places.push(['Strandbadet · Badhytterna',path58.getPointAt(0).toArray(),path58.getPointAt(.17).toArray()])
pitches28.push(-.078)
function start58(){begin25(path58,hutIndex58,path58.getPointAt(.16),'Längs Södra långhuset och badhytterna');pitch=-.074}
function look58(u){
 const t=path58.getPointAt(Math.min(1,u+.117))
 t.lerp(quay12(-126,99.3),.26*Math.exp(-(((u-.087)/.081)**2)))
 t.lerp(quay12(-145.7,107),.33*Math.exp(-(((u-.43)/.114)**2)))
 return t.lerp(quay12(-162.14,111.42),T.MathUtils.smoothstep(u,.881,.985))
}
const lotIndex58=places.length
 places.push(['Från Hamngatan till åkanten',quay12(154.96,210).toArray(),quay12(156,198).toArray()]);pitches28.push(-.11)
 const lotRoute58=new T.CatmullRomCurve3([[154.96,210],[154.78,207],[154.67,205.47],[155.53,202.7],[156.63,199.1],[157.46,196.59],[158.5,193.5],[159.67,190.2],[160.65,187.37],[162.63,185.2]].map(([x,z])=>quay12(x,z)))
 function walkLot58(){begin25(lotRoute58,lotIndex58,lotRoute58.getPointAt(.16),'Från Hamngatan till åkanten');pitch=-.11}
 function gazeLot58(u){const m=lotRoute58.getPointAt(Math.min(1,u+.18));return m.lerp(quay12(153,177),T.MathUtils.smoothstep(u,.76,.998))}
 const path59=new T.CatmullRomCurve3([[-162.44,104.78],[-162.73,106.34],[-163.74,107.82],[-165.79,108.81],[-168.86,109.06],[-173.41,109.41],[-177.66,109.68],[-182.5,110.04],[-186.54,110.09],[-190.83,109.88],[-195.72,109.51],[-199.49,109.21]].map(([x,z])=>quay12(x,z)))
const hutIndex59=places.length
places.push(['Strandbadet · Norra långhuset',path59.getPointAt(0).toArray(),path59.getPointAt(.156).toArray()])
pitches28.push(-.078)
function start59(){begin25(path59,hutIndex59,path59.getPointAt(.16),'Längs norra hytterna till Norra långhuset');pitch=-.074}
function look59(u){
 const t=path59.getPointAt(Math.min(1,u+.122))
 t.lerp(quay12(-168.55,110.4),.256*Math.exp(-(((u-.104)/.075)**2)))
 t.lerp(quay12(-182.75,111.7),.4*Math.exp(-(((u-.486)/.094)**2)))
 t.lerp(quay12(-191.38,110.75),.42*Math.exp(-(((u-.68)/.092)**2)))
 return t.lerp(quay12(-205.33,109.39),T.MathUtils.smoothstep(u,.86,.993))
}
const yardIndex59=places.length
 places.push(['Gårdsgången vid Hjoån',quay12(162.63,185.2).toArray(),quay12(169,180).toArray()]);pitches28.push(-.06)
 const yardRoute59=new T.CatmullRomCurve3([[162.63,185.2],[164.66,182.95],[167.3,180.7],[170.43,179.1],[174.1,178.32],[177.4,178.04],[179.35,178.18],[180.78,179.28],[181.43,181.5],[181.59,184.5],[181.43,190.5],[181.35,195.6],[181.35,203.6],[181.32,208],[181.32,211.45]].map(([x,z])=>quay12(x,z)))
 function walkYard59(){begin25(yardRoute59,yardIndex59,yardRoute59.getPointAt(.08),'Gårdsgången vid Hjoån · Till Hamngatan');pitch=-.06}
 function gazeYard59(u){const m=yardRoute59.getPointAt(Math.min(1,u+.088));return m.lerp(quay12(179,216.2),T.MathUtils.smoothstep(u,.805,.998))}
 const path60=new T.CatmullRomCurve3([[-199.49,109.21],[-201.04,109.32],[-203.44,110.34],[-207,111.94],[-212,114.09],[-215.99,115.91],[-219.8,118.42],[-223,120.46],[-226,122.46],[-227.85,123.64]].map(([x,z])=>quay12(x,z)))
const northIndex60=places.length
places.push(['Stadsparken · Stigen från Strandbadet',path60.getPointAt(0).toArray(),path60.getPointAt(.172).toArray()])
pitches28.push(-.063)
function start60(){begin25(path60,northIndex60,path60.getPointAt(.16),'Från Norra långhuset upp genom Stadsparken');pitch=-.063}
function look60(u){
 const t=path60.getPointAt(Math.min(1,u+.183))
 t.lerp(quay12(-217,105),.169*Math.exp(-(((u-.275)/.091)**2)))
 return t.lerp(quay12(-228.71,128.09),T.MathUtils.smoothstep(u,.837,.986))
}
const facadeIndex60=places.length
 places.push(['Gårdshuset vid Hjoån',quay12(173.74,178.32).toArray(),quay12(185.72,176.8).toArray()]);pitches28.push(.084)
 const forsmans60=places.length
 places.push(['Hamngatan 4 · Forsmansgården',lane7(56.454,3.03).toArray(),lane7(56.454,-11).toArray()]);pitches28.push(.031)
const arch58=places.length
 places.push(['Hamngatan 8 · Gårdsvalvet',lane7(1.626,-5.074).toArray(),lane7(1.626,-16.77).toArray()]);pitches28.push(.032)
const path61=new T.CatmullRomCurve3([[-227.85,123.64],[-226.29,125.82],[-224.17,130.23],[-224.11,131.58],[-225.32,131.79],[-230.39,129.66],[-237.46,126.61],[-242.6,124.3],[-244.7,123.82],[-251,122.97],[-260,120.93],[-271.56,118.32],[-279.64,116.54]].map(([x,z])=>quay12(x,z)))
const tennisIndex61=places.length
places.push(['Stadsparken · Parkbanorna',path61.getPointAt(0).toArray(),path61.getPointAt(.092).toArray()])
pitches28.push(.023)
function start61(){begin25(path61,tennisIndex61,path61.getPointAt(.092),'Via vägskälet till Parkbanorna');pitch=.017}
function look61(u){
 const t=path61.getPointAt(Math.min(1,u+.092))
 t.lerp(quay12(-251,136),.31*Math.exp(-(((u-.52)/.13)**2)))
 t.lerp(quay12(-264,139),.32*Math.exp(-(((u-.74)/.11)**2)))
 return t.lerp(quay12(-282.58,128.8),T.MathUtils.smoothstep(u,.86,.992))
}
const branchIndex61=places.length
 places.push(['Gårdsstråket mot åmynningen',quay12(181.35,178).toArray(),quay12(182.9,156).toArray()]);pitches28.push(-.073)
 const branchRoute61=new T.CatmullRomCurve3([[181.35,178],[181.61,174.8],[182.12,170.1],[182.59,165.8],[182.8,161.8],[182.93,157.7],[183.06,155.12],[183.58,153.61],[184.76,152.82],[186.55,152.46],[189.65,151.6],[191.7,150.1]].map(([x,z])=>quay12(x,z)))
 function walkBranch61(){begin25(branchRoute61,branchIndex61,branchRoute61.getPointAt(.13),'Från gården mot åmynningen');pitch=-.074}
 function gazeBranch61(u){
 const m=branchRoute61.getPointAt(Math.min(1,u+.104))
 m.lerp(quay12(185.8,162.6),.256*Math.exp(-(((u-.278)/.096)**2)))
 return m.lerp(quay12(192.68,144.1),T.MathUtils.smoothstep(u,.82,.998))}
 const amanda61=places.length
 places.push(['Hamngatan 2 · Amanda och gårdsporten',lane7(73.161,4.223).toArray(),lane7(73.161,-10).toArray()]);pitches28.push(.031)
const portPath61=new T.CatmullRomCurve3([
 ...[4.223,2.35,.61,-3,-5,-9,-10.51,-11.46].map(z=>lane7(73.161,z)),
 quay12(301.42,209.59),quay12(300.01,207.82),quay12(299.07,204.62),quay12(298.21,201.25)])
 function portLook61(u){
 const t=portPath61.getPointAt(Math.min(1,u+.11))
 return t.lerp(quay12(296,195.55),T.MathUtils.smoothstep(u,.78,.99))
 }
 function visitPort61(){begin25(portPath61,amanda61,portPath61.getPointAt(.18),'Genom porten vid Amanda · Hamngatan 2');pitch=-.045}
 const path62=new T.CatmullRomCurve3([[-279.64,116.54],[-278.5,112.41],[-277.879,110.331],[-277.08,105.95],[-276.45,102.49],[-276.27,101.15],[-276.74,100.78],[-277.85,100.84],[-282.2,99.61],[-288,97.95],[-296,95.66],[-303.62,93.43],[-305.37,92.63],[-311.48,88.02],[-315.16,85.31],[-320.85,82.27],[-327.83,78.66],[-332.463,76.238]].map(([x,z])=>quay12(x,z)))
const stairIndex62=places.length
places.push(['Stadsparken · Strandtrappan',path62.getPointAt(0).toArray(),path62.getPointAt(.092).toArray()])
pitches28.push(-.217)
function start62(){begin25(path62,stairIndex62,path62.getPointAt(.092),'Nedför trappan till den nedre parkstigen');pitch=-.217}
function look62(u){
 const t=path62.getPointAt(Math.min(1,u+.071))
 t.lerp(quay12(-297,84),.195*Math.exp(-(((u-.413)/.088)**2)))
 t.lerp(quay12(-313,72),.14*Math.exp(-(((u-.645)/.074)**2)))
 return t.lerp(quay12(-342,71.34),T.MathUtils.smoothstep(u,.86,.992))
}
const gardenIndex62=places.length
 places.push(['Sidogången vid åmynningen',quay12(191.7,150.1).toArray(),quay12(192.62,144.01).toArray()]);pitches28.push(-.073)
 const gardenRoute62=new T.CatmullRomCurve3([[191.7,150.1],[192.18,149.11],[192.4,147.98],[192.52,146.26],[192.64,144.77],[192.98,143.98],[193.63,143.71],[194.74,143.79],[196.23,143.91]].map(([x,z])=>quay12(x,z)))
 function walkGarden62(){begin25(gardenRoute62,gardenIndex62,gardenRoute62.getPointAt(.29),'Sidogången vid åmynningen');pitch=-.074}
 function gazeGarden62(u){const m=gardenRoute62.getPointAt(Math.min(1,u+.209));return m.lerp(quay12(198.54,140.74),T.MathUtils.smoothstep(u,.59,.998))}
 const path63=new T.CatmullRomCurve3([...bank63.slice(4,15),[371,72.7],...ring63,[368.39,77.26]].map(([s,z])=>quay12(-s,z)))
const ringIndex63=places.length
places.push(['Stadsparken · Runda stigen',path63.getPointAt(0).toArray(),path63.getPointAt(.052).toArray()])
pitches28.push(-.125)
function start63(){begin25(path63,ringIndex63,path63.getPointAt(.052),'Längs Vättern och ett varv på den runda stigen');pitch=-.125}
function look63(u){
 const t=path63.getPointAt(Math.min(1,u+.04))
 t.lerp(quay12(-361.2,62.2),.36*Math.exp(-(((u-.173)/.044)**2)))
 t.lerp(quay12(-352,67),.243*Math.exp(-(((u-.438)/.035)**2)))
 return t.lerp(quay12(-371,71.34),T.MathUtils.smoothstep(u,.939,.992))
}
const whiteIndex63=places.length
 places.push(['Vita huset vid åmynningen',quay12(196.23,143.91).toArray(),quay12(190.61,143.39).toArray()]);pitches28.push(.084)
 const whiteRoute63=new T.CatmullRomCurve3([[196.23,143.91],[195.43,143.84],[194.21,143.77],[193,143.65],[191.89,143.52],[191.24,143.31]].map(([x,z])=>quay12(x,z)))
 function walkWhite63(){begin25(whiteRoute63,whiteIndex63,whiteRoute63.getPointAt(.45),'Vita huset vid åmynningen');pitch=.031}
 const langIndex64=places.length
 places.push(['Långgatan 1 · Hasselqvistska gården',lang64(25.617,7.618).toArray(),lang64(15.797,.07).toArray()]);pitches28.push(.179)
 const walkPath64=new T.CatmullRomCurve3([...[[-3.211,3.588],[.529,2.643],[5.911,2.631],[11.815,2.601],[17.449,2.613],[23,2.66],[25.97,1.796],[26.87,-1.231],[26.74,-5.868],[26.71,-10.851]].map(q=>lang64(...q)),quay12(354.316,210.421),quay12(352.977,207.657),quay12(352.455,204.94)])
 function lookLang64(u){
 const t=walkPath64.getPointAt(Math.min(1,u+.11))
 for(const [a,b,x,z] of [[.113,.069,5.91,0],[.257,.084,11.815,0],[.413,.083,17.449,0],[.689,.064,24.51,-6.228]])t.lerp(lang64(x,z),.733*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(355.718,202.728),T.MathUtils.smoothstep(u,.865,.991))}
 function visitLang64(){begin25(walkPath64,langIndex64,lang64(5.91,.039),'Långgatan · Från torget till drängstugan');pitch=.062}
 const path64=new T.CatmullRomCurve3([...track64.slice(0,5),[377.087,68.18],[383.075,65.94],[389.063,63.7],...track64.slice(5,8)].map(([s,z])=>quay12(-s,z)))
const water64=new T.CatmullRomCurve3([[-381.271,55.036],[-380.49,51.25],[-379.61,47.51],[-378.813,44.395],[-378.82,43.68]].map(([x,z])=>quay12(x,z)))
const pierIndex64=places.length
places.push(['Stadsparken · Bron över ravinen',path64.getPointAt(0).toArray(),path64.getPointAt(.139).toArray()])
pitches28.push(-.15)
const jettyIndex64=places.length
places.push(['Stadsparken · Bryggan vid bäckmynningen',water64.getPointAt(0).toArray(),water64.getPointAt(.56).toArray()])
pitches28.push(-.211)
function start64(){begin25(path64,pierIndex64,path64.getPointAt(.139),'Från runda stigen över ravinen');pitch=-.156}
function deckTour64(){begin25(water64,jettyIndex64,water64.getPointAt(.54),'Ut på bryggan i Vättern');pitch=-.21}
function look64(u){
 const t=path64.getPointAt(Math.min(1,u+.138))
 t.lerp(quay12(-378.87,43.69),.51*Math.exp(-(((u-.578)/.103)**2)))
 return t.lerp(quay12(-403.13,55.77),T.MathUtils.smoothstep(u,.829,.981))
}
const strandIndex64=places.length
 places.push(['Sandstranden vid åmynningen',quay12(173.16,120.13).toArray(),quay12(185.6,124.44).toArray()]);pitches28.push(-.095)
 const strandRoute64=new T.CatmullRomCurve3([[173.16,120.13],[175.61,120.89],[178.14,121.79],[180.75,122.46],[182.37,123.28],[184.49,124.28],[186.34,124.96]].map(([x,z])=>quay12(x,z)))
 function walkStrand64(){begin25(strandRoute64,strandIndex64,strandRoute64.getPointAt(.212),'Längs sandstranden vid åmynningen');pitch=-.093}
 function gazeStrand64(u){
 const m=strandRoute64.getPointAt(Math.min(1,u+.239))
 m.lerp(quay12(189,113),.193*Math.exp(-(((u-.398)/.147)**2)))
 return m.lerp(quay12(197.41,127.6),T.MathUtils.smoothstep(u,.741,.999))}
 const langIndex65=places.length
 places.push(['Långgatan 3 · Långan',lang65(25.732,4.001).toArray(),lang65(15.091,.027).toArray()]);pitches28.push(.18)
 const walkPath65=new T.CatmullRomCurve3([...[[-13.3,1.51],[-5.601,1.584],[.67,1.74],[6.882,1.81],[13.46,1.875],[22.08,1.79],[25.812,.867],[26.413,-1.98],[26.633,-7.73],[26.617,-11.26]].map(t=>lang65(...t)),...[[389.511,194.477],[384.361,193.02],[378.814,191.833],[375.371,188.063],[373.258,181.333],[371.218,175.307],[369.459,170.27]].map(t=>quay12(...t))])
 function lookLang65(u){
 const t=walkPath65.getPointAt(Math.min(1,u+.067))
 for(const [a,b,x] of [[.171,.043,3.77],[.367,.043,21.803]])t.lerp(lang65(x,0),.832*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(369.87,165.185),T.MathUtils.smoothstep(u,.86,.993))}
 function visitLang65(){begin25(walkPath65,langIndex65,lang65(3.77,.039),'Långgatan · Från skyltfönstren till gårdshusen');pitch=.062}
 const forkRoute65=new T.CatmullRomCurve3(track65.slice(0,16).map(([s,z])=>quay12(-s,z)))
const forkIndex65=places.length
places.push(['Stadsparken · Gamleparken',forkRoute65.getPointAt(0).toArray(),forkRoute65.getPointAt(.113).toArray()])
pitches28.push(-.218)
function walkFork65(){begin25(forkRoute65,forkIndex65,forkRoute65.getPointAt(.113),'Genom Gamleparken');pitch=-.218}
function aimFork65(u){
 const t=forkRoute65.getPointAt(Math.min(1,u+.13))
 t.lerp(quay12(-417,45.55),.532*Math.exp(-(((u-.386)/.092)**2)))
 return t.lerp(quay12(-458.23,43.19),T.MathUtils.smoothstep(u,.819,.97))
}
 const strandIndex66=places.length
 places.push(['Strand Vandrarhem · Långgatan 5',strand66(-7.431,3.892).toArray(),strand66(1.46,-2.841).toArray()]);pitches28.push(.207)
 const walkPath66=new T.CatmullRomCurve3([...[[-13.65,1.727],[-7.66,1.664],[-5.499,.742],[-4.763,-1.92],[-4.514,-6.017],[-4.736,-11.752],[-4.782,-15.91]].map(t=>strand66(...t)),...[[396.339,187.496],[395.872,183.951],[394.714,180.279],[393.31,178.889]].map(t=>quay12(...t))])
 function lookStrand66(u){
 const t=walkPath66.getPointAt(Math.min(1,u+.104))
 for(const [a,b,x,z] of [[.101,.061,.14,-2.923],[.235,.048,-.11,-1.27],[.475,.083,-2.12,-12.143],[.619,.059,3.111,-16.664]])t.lerp(strand66(x,z),.71*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(392.123,174.113),T.MathUtils.smoothstep(u,.743,.992))}
 function visitStrand66(){begin25(walkPath66,strandIndex66,strand66(0,-2.93),'Strand · Från Långgatan till gamla bageriet');pitch=.121}
 const cliffRoute66=new T.CatmullRomCurve3(track66.slice(0,9).map(([s,z])=>quay12(-s,z)))
const cliffIndex66=places.length
places.push(['Stadsparken · Strandbranten',cliffRoute66.getPointAt(0).toArray(),cliffRoute66.getPointAt(.113).toArray()])
pitches28.push(-.135)
function walkCliff66(){begin25(cliffRoute66,cliffIndex66,cliffRoute66.getPointAt(.113),'Längs strandbranten');pitch=-.135}
function aimCliff66(u){
 const t=cliffRoute66.getPointAt(Math.min(1,u+.13))
 t.lerp(quay12(-480,11),.373*Math.exp(-(((u-.575)/.12)**2)))
 return t.lerp(quay12(-499.93,20.63),T.MathUtils.smoothstep(u,.819,.97))
}
const portIndex67=places.length
 places.push(['Långgatan 7 · Blå porten',port67(-4.913,4.843).toArray(),port67(3.127,-.023).toArray()]);pitches28.push(.249)
 const walkPath67=new T.CatmullRomCurve3([[-10.15,3.988],[-7.031,3.402],[-4.991,2.973],[-1.761,2.148],[2.929,2.084],[6.12,2.053],[9.757,2.021],[12.052,1.926],[15.972,1.927],[19.268,1.892],[23.687,2.447],[26.289,2.62]].map(t=>port67(...t)))
 function lookPort67(u){
 const t=walkPath67.getPointAt(Math.min(1,u+.145))
 for(const [a,b,x] of [[.244,.091,1.491],[.415,.074,6.234],[.552,.064,9.296],[.631,.044,11.917]])t.lerp(port67(x,.099),.815*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(453.819,181.519),T.MathUtils.smoothstep(u,.819,.993))}
 function visitPort67(){begin25(walkPath67,portIndex67,port67(1.47,-1.087),'Långgatan · Från Strand mot Sjögatan');pitch=.123}
 const northRoute67=new T.CatmullRomCurve3(track67.slice(0,22).map(([s,z])=>quay12(-s,z)))
const northIndex67=places.length
places.push(['Stadsparken · Norra bäckbron',northRoute67.getPointAt(0).toArray(),northRoute67.getPointAt(.113).toArray()])
pitches28.push(-.135)
function walkNorth67(){begin25(northRoute67,northIndex67,northRoute67.getPointAt(.113),'Över bäckbron till parkens norra stig');pitch=-.135}
function aimNorth67(u){
 const t=northRoute67.getPointAt(Math.min(1,u+.13))
 t.lerp(quay12(-541,-23),.208*Math.exp(-(((u-.755)/.105)**2)))
 return t.lerp(quay12(-567.7,-31.73),T.MathUtils.smoothstep(u,.819,.97))
}
const schoolIndex68=places.length
 places.push(['Storskolan · Sjögatan 1',quay12(456.6,193.247).toArray(),quay12(467.415,187.891).toArray()]);pitches28.push(.237)
 const walkPath68=new T.CatmullRomCurve3([[450.856,192.47],[454.945,191.96],[457.675,190.837],[458.805,188.239],[458.874,182.099],[458.611,177.144],[457.837,172.421],[457.532,165.817],[457.381,160.418],[457.011,154.029],[456.456,147.927],[455.23,143.069],[454.814,137.552],[454.55,134.58],[454.41,132.45]].map(q=>quay12(...q)))
 function lookSchool68(u){
 const t=walkPath68.getPointAt(Math.min(1,u+.138))
 for(const [a,b,x,z] of [[.132,.115,466.314,189.32],[.293,.068,462.282,182.121],[.427,.059,461.538,172.213],[.606,.087,461.517,157.418]])t.lerp(quay12(x,z),.692*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(451.48,112.38),T.MathUtils.smoothstep(u,.783,.965))}
 function school68(){begin25(walkPath68,schoolIndex68,quay12(466,189),'Sjögatan · Från Storskolan till Skolbryggan');pitch=.129}
 const headRoute68=new T.CatmullRomCurve3(track68.slice(0,16).map(([s,z])=>quay12(-s,z)))
const headIndex68=places.length
places.push(['Stadsparken · Norra strandstigen',headRoute68.getPointAt(0).toArray(),headRoute68.getPointAt(.113).toArray()])
pitches28.push(-.135)
function walkHead68(){begin25(headRoute68,headIndex68,headRoute68.getPointAt(.113),'Mot parkens norra vägskäl');pitch=-.135}
function aimHead68(u){
 const t=headRoute68.getPointAt(Math.min(1,u+.13))
 t.lerp(quay12(-607,-74),.249*Math.exp(-(((u-.579)/.119)**2)))
 return t.lerp(quay12(-642.4,-79.54),T.MathUtils.smoothstep(u,.819,.97))
}
const villaIndex69=places.length
 places.push(['Långgatan 15–17 · Villorna',quay12(515.661,187.799).toArray(),quay12(508.84,176.37).toArray()]);pitches28.push(.139)
 const walkPath69=new T.CatmullRomCurve3([[475.142,190.614],[481.431,189.485],[487.431,188.433],[499.456,186.916],[509.737,186.292],[515.723,185.942],[519.81,185.562],[525.091,185.347],[529.316,185.013],[536.288,184.69],[542.816,184.398]].map(q=>quay12(...q)))
 function lookVilla69(u){
 const t=walkPath69.getPointAt(Math.min(1,u+.174))
 for(const [a,b,x,z] of [[.176,.062,491.76,178.79],[.492,.133,508.717,176.51],[.617,.069,509.457,176.144],[.762,.093,531.363,170.414],[.861,.092,537.26,172.659]])t.lerp(quay12(x,z),.811*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(531.243,171.04),T.MathUtils.smoothstep(u,.887,.981))}
 function villa69(){begin25(walkPath69,villaIndex69,quay12(488,182),'Långgatan · Från Storskolan till villorna');pitch=.081}
 const orchardRoute69=new T.CatmullRomCurve3(track69.slice(0,19).map(([s,z])=>quay12(-s,z)))
const landingRoute69=new T.CatmullRomCurve3(walkout69.map(([s,z])=>quay12(-s,z)))
const orchardIndex69=places.length
places.push(['Norra strandstråket · Trädraden',orchardRoute69.getPointAt(0).toArray(),orchardRoute69.getPointAt(.088).toArray()])
pitches28.push(-.121)
const landingIndex69=places.length
places.push(['Norra strandstråket · Bryggan',landingRoute69.getPointAt(0).toArray(),landingRoute69.getPointAt(.39).toArray()])
pitches28.push(-.318)
function walkOrchard69(){begin25(orchardRoute69,orchardIndex69,orchardRoute69.getPointAt(.088),'Längs trädraden till bryggan');pitch=-.121}
function walkLanding69(){begin25(landingRoute69,landingIndex69,landingRoute69.getPointAt(.318),'Ned till bryggan');pitch=-.318}
function aimOrchard69(u){
 const t=orchardRoute69.getPointAt(Math.min(1,u+.088))
 t.lerp(quay12(-688,-99),.247*Math.exp(-(((u-.493)/.079)**2)))
 t.lerp(quay12(-721,-62),.276*Math.exp(-(((u-.812)/.066)**2)))
 return t.lerp(quay12(-730.4,-98.6),T.MathUtils.smoothstep(u,.901,.997))
}
const greyIndex70=places.length
 places.push(['Grå längan · Storskolan',quay12(487.219,189.457).toArray(),quay12(494.141,178.219).toArray()]);pitches28.push(.121)
 const walkPath70=new T.CatmullRomCurve3([[469.821,190.719],[476.834,190.161],[482.63,189.415],[488.636,188.571],[494.12,187.592],[499.387,186.987],[504.638,186.805],[510.52,186.201]].map(q=>quay12(...q)))
 function lookGrey70(u){
 const t=walkPath70.getPointAt(Math.min(1,u+.193))
 for(const [a,b,x,z]of [[.227,.079,488.413,174.697],[.427,.093,493.586,178.781],[.583,.082,496.674,185.46]])t.lerp(quay12(x,z),.816*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(508.871,176.499),T.MathUtils.smoothstep(u,.662,.921))}
 function grey70(){begin25(walkPath70,greyIndex70,quay12(490,176),'Långgatan · Från skolan till tegelvillan');pitch=.064}
 const woodRoute70=new T.CatmullRomCurve3(track70.slice(0,12).map(([s,z])=>quay12(-s,z)))
const woodIndex70=places.length
places.push(['Norra strandstråket · Skogsbrynet',woodRoute70.getPointAt(0).toArray(),woodRoute70.getPointAt(.147).toArray()])
pitches28.push(-.128)
function walkWood70(){begin25(woodRoute70,woodIndex70,woodRoute70.getPointAt(.147),'Förbi skogsbrynet');pitch=-.128}
function aimWood70(u){
 const t=woodRoute70.getPointAt(Math.min(1,u+.148))
 t.lerp(quay12(-771.43,-113.35),.264*Math.exp(-(((u-.584)/.11)**2)))
 return t.lerp(quay12(-800.84,-102.67),T.MathUtils.smoothstep(u,.814,.971))
}
const branch70=document.createElement('button')
branch70.type='button';branch70.id='branch70';branch70.hidden=true
branch70.textContent='Fortsätt mot skogsbrynet'
const branchStyle70=document.createElement('style')
branchStyle70.textContent='#branch70:not([hidden]){position:fixed;left:50%;transform:translateX(-50%);z-index:5;bottom:calc(var(--bottom34,16px) + 61px);display:block;padding:11px 22px;white-space:nowrap;color:white;border:1px solid #ffffff35;background:rgba(13,36,39,.94);border-radius:26px;cursor:pointer}body:has(#branch70:not([hidden])) #hint{display:none!important}#branch70:hover{background:#27514e}.clean #branch70{display:none!important}@media(max-width:760px){#branch70:not([hidden]){bottom:calc(var(--bottom34,16px) + 169px)}}'
document.head.append(branchStyle70);document.body.append(branch70)
branch70.onclick=()=>{
 const p=walker.clone(),a=yaw,b=pitch
 const near=p.clone().setY(0).distanceTo(woodRoute70.getPointAt(0).setY(0))<.32
 branch70.hidden=true;walkWood70()
 if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
}
const gateIndex71=places.length
 places.push(['Tullporten · Långgatan',quay12(457.906,211.311).toArray(),quay12(462.6,205).toArray()]);pitches28.push(.135)
 const walkPath71=new T.CatmullRomCurve3([[457.906,211.311],[458.219,202.019],[458.942,196.799],[461.31,193.591],[467.871,192.712],[478.482,191.622],[486.71,190.523],[495.78,189.311],[503.31,188.956],[518.928,188.52]].map(q=>quay12(...q)))
 function lookGate71(u){
 const t=walkPath71.getPointAt(Math.min(1,u+.117))
 for(const [a,b,x,z]of [[.045,.082,462.911,204.354],[.271,.071,466.298,198.66],[.516,.085,487.241,195.85],[.72,.085,500.139,193.426]])t.lerp(quay12(x,z),.841*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(521.171,192.537),T.MathUtils.smoothstep(u,.79,.971))}
 function gate71(){begin25(walkPath71,gateIndex71,quay12(462.6,205),'Sjögatan · Tullporten och Bredbergsgården');pitch=.135}
 const bridgeRoute71=new T.CatmullRomCurve3(track71.slice(0,20).map(([s,z])=>quay12(-s,z)))
const bridgeIndex71=places.length
places.push(['Norra strandstråket · Bäckbron',bridgeRoute71.getPointAt(0).toArray(),bridgeRoute71.getPointAt(.147).toArray()])
pitches28.push(-.128)
function walkBridge71(){begin25(bridgeRoute71,bridgeIndex71,bridgeRoute71.getPointAt(.147),'Över bäckbron');pitch=-.128}
function aimBridge71(u){
 const t=bridgeRoute71.getPointAt(Math.min(1,u+.148))
 t.lerp(quay12(-837.4,-120.44),.375*Math.exp(-(((u-.661)/.081)**2)))
 return t.lerp(quay12(-866.9,-113.1),T.MathUtils.smoothstep(u,.814,.971))
}
const yardIndex72=places.length
 places.push(['Bredbergsgården · Portlidret',quay12(517.931,188.361).toArray(),quay12(518.522,194.65).toArray()]);pitches28.push(.065)
 const walkPath72=new T.CatmullRomCurve3([[517.931,188.361],[518.254,192.753],[518.644,197.924],[519.008,202.76],[519.141,204.349],[520.928,204.98],[521.891,205.973],[522.034,210.641],[522.132,214.557],[522.153,218.386]].map(q=>quay12(...q)))
 function lookYard72(u){
 const t=walkPath72.getPointAt(Math.min(1,u+.128))
 for(const [a,b,x,z]of [[.527,.066,515.677,202.753],[.726,.091,514.63,209.982]])t.lerp(quay12(x,z),.861*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(518.974,202.743),T.MathUtils.smoothstep(u,.76,.98))}
 function inside72(){begin25(walkPath72,yardIndex72,quay12(518.58,197.214),'Bredbergsgården · Genom portlidret');pitch=.065}
 const cabinRoute72=new T.CatmullRomCurve3(track72.slice(0,18).map(([s,z])=>quay12(-s,z)))
const cabinIndex72=places.length
places.push(['Norra strandstråket · Strandstugorna',cabinRoute72.getPointAt(0).toArray(),cabinRoute72.getPointAt(.147).toArray()])
pitches28.push(-.128)
function walkCabin72(){begin25(cabinRoute72,cabinIndex72,cabinRoute72.getPointAt(.147),'Hjo Camping');pitch=-.128}
function aimCabin72(u){
 const t=cabinRoute72.getPointAt(Math.min(1,u+.148))
 t.lerp(quay12(-911,-133.33),.459*Math.exp(-(((u-.661)/.081)**2)))
 return t.lerp(quay12(-945.37,-153.91),T.MathUtils.smoothstep(u,.814,.972))
}
const northIndex73=places.length
 places.push(['Långgatan 19 och 21',quay12(533.827,188.225).toArray(),quay12(548.893,183.819).toArray()]);pitches28.push(.134)
 const walkPath73=new T.CatmullRomCurve3([[533.827,188.225],[543.726,187.875],[551.176,187.368],[558.991,186.92],[565.664,186.862],[573.011,186.61],[582.803,186.007],[589.266,185.574]].map(q=>quay12(...q)))
 function lookNorth73(u){
 const t=walkPath73.getPointAt(Math.min(1,u+.146))
 for(const [a,b,x,z]of [[.241,.137,553.054,183.713],[.486,.074,562.414,175.692],[.663,.087,572.371,183.121]])t.lerp(quay12(x,z),.887*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(573.414,182.911),T.MathUtils.smoothstep(u,.684,.874))}
 function lane73(){begin25(walkPath73,northIndex73,quay12(548.893,183.819),'Långgatan · Mot Storskolan 6');pitch=.134}
 const campRoute73=new T.CatmullRomCurve3(track73.slice(0,13).map(([s,z])=>quay12(-s,z)))
const campIndex73=places.length
places.push(['Norra strandstråket · Campingplanen',campRoute73.getPointAt(0).toArray(),campRoute73.getPointAt(.147).toArray()])
pitches28.push(-.128)
function walkCamp73(){begin25(campRoute73,campIndex73,campRoute73.getPointAt(.147),'Förbi husvagnarna');pitch=-.128}
function aimCamp73(u){
 const t=campRoute73.getPointAt(Math.min(1,u+.148))
 t.lerp(quay12(-969.3,-154.92),.582*Math.exp(-(((u-.661)/.081)**2)))
 return t.lerp(quay12(-997.56,-173.83),T.MathUtils.smoothstep(u,.814,.973))
}
const framePier73=v=>quay12(98-2.94*.87148-.49042*v,125.4+2.94*.49042-.87148*v)
const pierRoute73=new T.CatmullRomCurve3([-4.78,-2,0,3.8,7.9,11.44].map(framePier73))
const pierIndex73=places.length
function aimPier73(u){
 const t=framePier73(-4.78+16.22*u+8)
 const q=quay12(94.6,103.14)
 return t.lerp(q,.55*T.MathUtils.smoothstep(u,.45,1))
}
places.push(['HSS · Brädgången vid båtrampen',pierRoute73.getPointAt(0).toArray(),aimPier73(0).toArray()])
pitches28.push(-.218)
function walkPier73(){begin25(pierRoute73,pierIndex73,aimPier73(0),'HSS · Längs båtrampen');pitch=-.218}
const repsIndex74=places.length
 places.push(['Repslagaregården · Långgatan 24',quay12(593.396,204.071).toArray(),quay12(588.597,198.317).toArray()]);pitches28.push(.211)
 const walkPath74=new T.CatmullRomCurve3([[593.396,204.071],[593.448,195.261],[592.771,189.531],[589.455,187.128],[582.051,186.619],[574.331,186.639],[564.147,186.706],[552.112,186.976],[544.321,187.565],[535.47,187.867],[530.418,187.961]].map(q=>quay12(...q)))
 function lookReps74(u){
 const t=walkPath74.getPointAt(Math.min(1,u+.104))
 for(const [a,b,x,z]of [[.041,.09,588.421,196.991],[.27,.079,582.347,192.966],[.471,.101,566.311,190.34],[.721,.081,549.781,190.961],[.881,.05,540.921,194.431]])t.lerp(quay12(x,z),.856*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(535.911,192.214),T.MathUtils.smoothstep(u,.898,.986))}
 function walkReps74(){begin25(walkPath74,repsIndex74,quay12(588.597,198.317),'Från Repslagaregården till Farbror Blå');pitch=.211}
 const meadowRoute74=new T.CatmullRomCurve3(track74.map(([s,z])=>quay12(-s,z)))
const meadowIndex74=places.length
places.push(['Norra strandstråket · Norra campingängen',meadowRoute74.getPointAt(0).toArray(),meadowRoute74.getPointAt(.147).toArray()])
pitches28.push(-.128)
function walkMeadow74(){begin25(meadowRoute74,meadowIndex74,meadowRoute74.getPointAt(.147),'Till norra campingängen');pitch=-.128}
function aimMeadow74(u){
 const t=meadowRoute74.getPointAt(Math.min(1,u+.148))
 t.lerp(quay12(-1042.38,-201.46),.313*Math.exp(-(((u-.661)/.081)**2)))
 return t.lerp(quay12(-1070.45,-182.54),T.MathUtils.smoothstep(u,.814,.974))
}
const woodlandRoute75=new T.CatmullRomCurve3(track75.map(([s,z])=>quay12(-s,z)))
const woodlandIndex75=places.length
places.push(['Norra strandstråket · Skogskanten',woodlandRoute75.getPointAt(0).toArray(),woodlandRoute75.getPointAt(.147).toArray()])
pitches28.push(-.128)
function walkWoodland75(){begin25(woodlandRoute75,woodlandIndex75,woodlandRoute75.getPointAt(.147),'Till skogskanten');pitch=-.128}
function aimWoodland75(u){
 const t=woodlandRoute75.getPointAt(Math.min(1,u+.148))
 t.lerp(quay12(-1096.82,-202.6),.313*Math.exp(-(((u-.661)/.081)**2)))
 return t.lerp(quay12(-1139,-191),T.MathUtils.smoothstep(u,.814,.974))
}
const rowRoute75=new T.CatmullRomCurve3([[83.87,139.53],[81,139.55],[76.2,139.51],[71,139.51],[67.15,139.52]].map(([x,z])=>quay12(x,z)))
const rowIndex75=places.length
function aimRow75(u){
 const t=quay12(77.1-16.72*u,139.46)
 const q=quay12(73.48-16.72*u,135.28)
 return t.lerp(q,.49*Math.exp(-(((u-.42)/.26)**2)))
}
places.push(['Hamnplan · Bakom bodarna',rowRoute75.getPointAt(0).toArray(),aimRow75(0).toArray()])
pitches28.push(-.12)
function walkRow75(){begin25(rowRoute75,rowIndex75,aimRow75(0),'Hamnplan · Bakom bodarna');pitch=-.12}
const bergIndex76=places.length
 places.push(['Bergagården · Sjögatan 5',quay12(463.614,259.199).toArray(),quay12(468.491,251.37).toArray()]);pitches28.push(.211)
 const walkPath76=new T.CatmullRomCurve3([[463.614,259.199],[464.248,254.481],[464.196,247.382],[464.052,242.769],[463.966,237.966],[463.872,233.446],[463.694,231.749],[463.842,230.783]].map(q=>quay12(...q)))
 function lookBerg76(u){
 const t=walkPath76.getPointAt(Math.min(1,u+.187))
 for(const [a,b,x,z]of [[.041,.133,469.021,251.94],[.39,.146,465.64,242.281],[.619,.119,465.758,234.826]])t.lerp(quay12(x,z),.762*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(465.581,230.779),T.MathUtils.smoothstep(u,.674,.874))}
 function walkBerg76(){begin25(walkPath76,bergIndex76,quay12(468.491,251.37),'Längs Bergagården till gamla tryckeriet');pitch=.211}
 const serviceRoute76=new T.CatmullRomCurve3(track76.map(([s,z])=>quay12(-s,z)))
const serviceIndex76=places.length
places.push(['Norra strandstråket · Inre servicevägen',serviceRoute76.getPointAt(0).toArray(),serviceRoute76.getPointAt(.077).toArray()])
pitches28.push(-.128)
function walkService76(){begin25(serviceRoute76,serviceIndex76,serviceRoute76.getPointAt(.077),'Längs servicevägen');pitch=-.128}
function aimService76(u){
 const t=serviceRoute76.getPointAt(Math.min(1,u+.071))
 t.lerp(quay12(-1092.68,-135.82),.165*Math.exp(-(((u-.661)/.081)**2)))
 return t.lerp(quay12(-1056.19,-121.8),T.MathUtils.smoothstep(u,.814,.974))
}
const duvanIndex77=places.length
 places.push(['Sjögatan 6 · Duvan 9',quay12(459.103,216.423).toArray(),quay12(453.898,225.276).toArray()]);pitches28.push(.211)
 const walkPath77=new T.CatmullRomCurve3([[459.103,216.423],[459.297,220.936],[459.645,224.422],[459.756,227.843],[459.986,234.685],[460.294,239.025]].map(q=>quay12(...q)))
 function lookDuvan77(u){
 const t=walkPath77.getPointAt(Math.min(1,u+.257))
 for(const [a,b,x,z]of [[.041,.168,453.233,225.427],[.401,.144,458.702,226.749],[.677,.142,458.93,234.351]])t.lerp(quay12(x,z),.874*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(458.992,243.719),T.MathUtils.smoothstep(u,.719,.973))}
 function walkDuvan77(){begin25(walkPath77,duvanIndex77,quay12(453.898,225.276),'Förbi den gröna gaveln och grinden');pitch=.211}
 const facilitiesRoute77=new T.CatmullRomCurve3(track77.map(([s,z])=>quay12(-s,z)))
const facilitiesIndex77=places.length
places.push(['Norra strandstråket · Servicehus F',facilitiesRoute77.getPointAt(0).toArray(),facilitiesRoute77.getPointAt(.077).toArray()])
pitches28.push(-.128)
function walkFacilities77(){begin25(facilitiesRoute77,facilitiesIndex77,facilitiesRoute77.getPointAt(.077),'Till servicehus F');pitch=-.128}
function aimFacilities77(u){
 const t=facilitiesRoute77.getPointAt(Math.min(1,u+.071))
 t.lerp(quay12(-1056.79,-56.85),.17*Math.exp(-(((u-.661)/.081)**2)))
 return t.lerp(quay12(-1039.31,-59.69),T.MathUtils.smoothstep(u,.814,.974))
}
const rainIndex77=places.length,rainRoute77=new T.CatmullRomCurve3([[-14.6,-6.03],[-13.3,-4.24],[-12.75,-2.36],[-12.31,-.7],[-11.47,-.24],[-10.74,-.21]].map(q=>campRoof77(...q)))
function aimRain77(u){return campRoof77(-10.98+2.55*u,-1.62+1.64*u)}
places.push(['Hjo Camping · Under plåttaket',rainRoute77.getPointAt(0).toArray(),aimRain77(0).toArray()]);pitches28.push(-.067)
function walkRain77(){begin25(rainRoute77,rainIndex77,aimRain77(0),'Servicehus F · Till diskplatsen');pitch=-.067}
const gapRoute78=new T.CatmullRomCurve3(track78.map(([s,z])=>quay12(-s,z)))
const gapIndex78=places.length
places.push(['Norra strandstråket · Häckpassagen',gapRoute78.getPointAt(0).toArray(),gapRoute78.getPointAt( .077).toArray()])
pitches28.push(-.128)
function walkGap78(){begin25(gapRoute78,gapIndex78,gapRoute78.getPointAt( .077),'Genom häckpassagen');pitch=-.128}
function aimGap78(u){
 const t=gapRoute78.getPointAt(Math.min(1,u+.071))
 t.lerp(quay12(-1007,-46.1),.17*Math.exp(-(((u-.572)/.081)**2)))
 return t.lerp(quay12(-970.25,-20.3),T.MathUtils.smoothstep(u,.814,.974))
}
const westIndex78=places.length
const westRoute78=new T.CatmullRomCurve3([[64.78,139.59],[62,139.58],[60.43,139.31],[59.94,138.39],[59.93,136.72],[59.93,131.53],[59.74,128.95],[58.33,126.93],[55.19,126.3],[50.75,126.24],[47.13,125.79],[46.05,123.51],[45.85,119.27],[45.89,113.1],[45.99,107.82],[46.03,104.39]].map(q=>quay12(...q)))
function aimWest78(u){
 const t=westRoute78.getPointAt(Math.min(1,u+.11))
 return t.lerp(quay12(45.75,94.3),T.MathUtils.smoothstep(u,.78,.997))
}
places.push(['Hamnplan · Mellan sjöbodarna',westRoute78.getPointAt(0).toArray(),aimWest78(0).toArray()]);pitches28.push(-.073)
function walkWest78(){begin25(westRoute78,westIndex78,aimWest78(0),'Mellan sjöbodarna till båtarna');pitch=-.073}
const duvanIndex79=places.length
 places.push(['Sjögatan 8 · Duvan 10',quay12(460.836,255.791).toArray(),quay12(458.713,249.502).toArray()]);pitches28.push(.121)
 const walkPath79=new T.CatmullRomCurve3([[460.836,255.791],[460.298,252.167],[460.091,249.215],[460.166,245.773],[460.116,241.387],[460.061,237.286]].map(q=>quay12(...q)))
 function lookDuvan79(u){
 const t=walkPath79.getPointAt(Math.min(1,u+.251))
 for(const [a,b,x,z]of [[.083,.161,457.112,250.06],[.391,.136,458.935,246.128],[.648,.143,458.93,241.555]])t.lerp(quay12(x,z),.841*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(458.843,232.719),T.MathUtils.smoothstep(u,.749,.972))}
 function walkDuvan79(){begin25(walkPath79,duvanIndex79,quay12(458.713,249.502),'Från den röda brevlådan mot sjön');pitch=.121}
 const blockRoute79=new T.CatmullRomCurve3(track79.map(([s,z])=>quay12(-s,z)))
const blockIndex79=places.length
places.push(['Norra strandstråket · Servicehus D',blockRoute79.getPointAt(0).toArray(),blockRoute79.getPointAt(.077).toArray()])
pitches28.push(-.128)
function walkBlock79(){begin25(blockRoute79,blockIndex79,blockRoute79.getPointAt(.077),'Till servicehus D');pitch=-.128}
function aimBlock79(u){
 const t=blockRoute79.getPointAt(Math.min(1,u+.071))
 t.lerp(quay12(-944.76,-56.14),.17*Math.exp(-(((u-.697)/.081)**2)))
 return t.lerp(quay12(-940.91,-56.64),T.MathUtils.smoothstep(u,.814,.974))
}
const duvanIndex80=places.length
 places.push(['Sjögatan 10 · Hörtigsgården',quay12(459.67,253.416).toArray(),quay12(458.433,258.882).toArray()]);pitches28.push(.121)
 const walkPath80=new T.CatmullRomCurve3([[459.67,253.416],[459.554,258.862],[459.218,267.632],[458.442,278.529],[457.738,287.919],[457.059,297.827],[456.696,301.978],[455.434,303.125],[451.28,304.587],[446.612,306.245],[443.729,307.371]].map(q=>quay12(...q)))
 function lookDuvan80(u){
 const t=walkPath80.getPointAt(Math.min(1,u+.084))
 for(const [a,b,x,z]of [[.059,.063,458.112,258.998],[.195,.089,453.129,268.881],[.427,.093,455.212,288.428],[.514,.06,456.548,289.978],[.824,.08,450.812,296.583]])t.lerp(quay12(x,z),.787*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(448.824,295.997),T.MathUtils.smoothstep(u,.888,.981))}
 function walkDuvan80(){begin25(walkPath80,duvanIndex80,quay12(458.433,258.882),'Från gårdshuset till smidesgrinden');pitch=.121}
 const meetingRoute80=new T.CatmullRomCurve3(track80.map(([s,z])=>quay12(-s,z)))
const meetingIndex80=places.length
places.push(['Norra strandstråket · Samlingslokal E',meetingRoute80.getPointAt(0).toArray(),meetingRoute80.getPointAt(.077).toArray()])
pitches28.push(-.128)
function walkMeeting80(){begin25(meetingRoute80,meetingIndex80,meetingRoute80.getPointAt(.077),'Till samlingslokal E');pitch=-.128}
function aimMeeting80(u){
 const t=meetingRoute80.getPointAt(Math.min(1,u+.071))
 t.lerp(quay12(-926.86,-52.21),.467*Math.exp(-(((u-.201)/.09)**2)))
 return t.lerp(quay12(-892.44,-77.91),T.MathUtils.smoothstep(u,.814,.974))
}
const vallIndex81=places.length
 places.push(['Sjögatan 7 · Vallgården 3',quay12(463.78,278.418).toArray(),quay12(466.079,282.511).toArray()]);pitches28.push(.219)
 const gastIndex81=places.length
 places.push(['Sjögatan 9 · Gästgivaregården',quay12(461.97,301.342).toArray(),quay12(462.341,306.738).toArray()]);pitches28.push(.167)
 const points81=[[463.78,278.418],[463.391,286.115],[462.645,294.333],[461.97,301.342],[461.164,310.178],[460.591,314.391],[459.853,316.604],[460.767,317.01],[466.114,317.526],[473.807,318.331],[476.625,317.801],[477.604,312.811]].map(q=>quay12(...q))
 const walkPath81=new T.CatmullRomCurve3(points81),gastPath81=new T.CatmullRomCurve3(points81.slice(3))
 function lookVall81(u){
 const path=activePath===walkPath81?walkPath81:gastPath81
 const t=path.getPointAt(Math.min(1,u+4.26/path.getLength())),v=path===walkPath81?u:1-(1-u)*path.getLength()/walkPath81.getLength()
 for(const [a,b,x,z]of [[.041,.056,466.211,282.111],[.203,.048,463.792,292.611],[.44,.05,462.31,307.134],[.614,.077,464.436,317.438]])t.lerp(quay12(x,z),.746*Math.exp(-(((v-a)/b)**2)))
 return t.lerp(quay12(485.413,307.198),T.MathUtils.smoothstep(v,.93,.991))}
 function walkVall81(n){begin25(n?gastPath81:walkPath81,n?gastIndex81:vallIndex81,n?quay12(462.341,306.738):quay12(466.079,282.511),'Genom portgången på Sjögatan 9');pitch=n?.167:.219}
 const greenRoute81=new T.CatmullRomCurve3(track81.map(([s,z])=>quay12(-s,z)))
const greenIndex81=places.length
places.push(['Norra strandstråket · Grässtråket',greenRoute81.getPointAt(0).toArray(),greenRoute81.getPointAt(.077).toArray()])
pitches28.push(-.128)
function walkGreen81(){begin25(greenRoute81,greenIndex81,greenRoute81.getPointAt(.077),'Till grässtråket');pitch=-.128}
function aimGreen81(u){
 const t=greenRoute81.getPointAt(Math.min(1,u+.071))
 t.lerp(quay12(-904.82,-82.89),.171*Math.exp(-(((u-.317)/.084)**2)))
 return t.lerp(quay12(-944.61,-97.83),T.MathUtils.smoothstep(u,.814,.974))
}
const skolIndex82=places.length
 places.push(['Från Gästgivaregården till Skolgatan',quay12(477.604,312.811).toArray(),quay12(474.884,318.331).toArray()]);pitches28.push(.062)
 const walkPath82=new T.CatmullRomCurve3([[477.604,312.811],[476.625,317.801],[473.807,318.331],[466.114,317.526],[460.767,317.01],[458.517,317.384],[457.588,324.997],[457.015,335.456],[456.548,348.122],[456.197,357.018],[457.267,360.889],[462.874,362.609],[472.977,363.979]].map(q=>quay12(...q)))
 function lookSkol82(u){
 const t=walkPath82.getPointAt(Math.min(1,u+.063))
 for(const [a,b,x,z]of [[.074,.039,471.212,318.011],[.318,.049,458.182,330.611],[.453,.057,466.071,334.266],[.627,.064,459.631,350.533],[.84,.048,463.832,359.311]])t.lerp(quay12(x,z),.75*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(478.857,359.776),T.MathUtils.smoothstep(u,.911,.985))}
 function walkSkol82(){begin25(walkPath82,skolIndex82,quay12(474.884,318.331),'Genom porten till Skolgatan');pitch=.062}
 const turnRoute82=new T.CatmullRomCurve3(track82.map(([s,z])=>quay12(-s,z)))
const turnIndex82=places.length
places.push(['Norra strandstråket · Stugvägen',turnRoute82.getPointAt(0).toArray(),turnRoute82.getPointAt(.077).toArray()])
pitches28.push(-.128)
function walkTurn82(){begin25(turnRoute82,turnIndex82,turnRoute82.getPointAt(.077),'Till vändplanen');pitch=-.128}
function aimTurn82(u){
 const t=turnRoute82.getPointAt(Math.min(1,u+.071))
 t.lerp(quay12(-933.17,-116.91),.221*Math.exp(-(((u-.414)/.109)**2)))
 return t.lerp(quay12(-937.14,-154.86),T.MathUtils.smoothstep(u,.814,.974))
}
const yardIndex83=places.length
 places.push(['Vallgården till vagnsfjäderfabriken',quay12(472.84,363.96).toArray(),quay12(482.971,363.673).toArray()]);pitches28.push(.073)
 const walkPath83=new T.CatmullRomCurve3([[472.84,363.96],[483.047,365.331],[496.867,367.71],[509.55,369.72],[522.057,371.756],[538.498,374.18],[550.675,375.861],[555.039,373.61],[555.706,367.098],[556.061,359.294],[558.55,355.616],[566.145,356.911],[576.383,357.992],[584.22,356.79]].map(t=>quay12(...t)))
 function lookYard83(u){
 const t=walkPath83.getPointAt(Math.min(1,u+.059))
 for(const [a,b,x,z]of [[.112,.045,492,361],[.236,.059,507.7,362.664],[.423,.05,532.855,366.938],[.595,.047,548.11,365.34],[.779,.039,553.007,353.31]])t.lerp(quay12(x,z),.94*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(575.114,350.112),T.MathUtils.smoothstep(u,.886,.969))}
 function walkYard83(){begin25(walkPath83,yardIndex83,quay12(482.971,363.673),'Vallgården till vagnsfjäderfabriken');pitch=.073}
 const rowRoute83=new T.CatmullRomCurve3(track83.map(([s,z])=>quay12(-s,z)))
const rowIndex83=places.length
places.push(['Norra strandstråket · Sidovägen',rowRoute83.getPointAt(0).toArray(),rowRoute83.getPointAt(.077).toArray()])
pitches28.push(-.128)
function walkRow83(){begin25(rowRoute83,rowIndex83,rowRoute83.getPointAt(.077),'Till parasollet');pitch=-.128}
function aimRow83(u){
 const t=rowRoute83.getPointAt(Math.min(1,u+.071))
 t.lerp(quay12(-1004.07,-104.48),.43*Math.exp(-(((u-.826)/.069)**2)))
 return t.lerp(quay12(-1026,-116.5),T.MathUtils.smoothstep(u,.907,.986))
}
const factoryIndex83=places.length
 places.push(['Johanssons vagnsfjäderfabrik',quay12(584.22,356.79).toArray(),quay12(574.61,350.09).toArray()])
 pitches28.push(.168)
 const factoryPath83=new T.CatmullRomCurve3(walkPath83.points.slice(-4).reverse())
 function lookFactory83(u){
  const pos=factoryPath83.getPointAt(T.MathUtils.clamp(u,0,1)),[x,z]=local12(pos)
  const k=T.MathUtils.smoothstep(u,.64,1)
  const inspect=Math.exp(-(((u-.55)/.12)**2))
  return quay12(x-8.19*(1-k)*(1-.83*inspect)+.78*k,350.08+3.7*Math.sin(Math.PI*u)*(1-k)*(1-inspect))
 }
 function pastFactory83(){begin25(factoryPath83,factoryIndex83,quay12(574.61,350.09),'Längs fabrikens tegelfasad');pitch=.168}
 const sandIndex84=places.length
 places.push(['Sjögatan 15–21 vid Sandtorget',quay12(454.804,363.11).toArray(),quay12(457.12,378.773).toArray()]);pitches28.push(.121)
 const walkPath84=new T.CatmullRomCurve3([[454.804,363.11],[453.377,369.507],[451.322,373.096],[449.22,377.861],[449.039,381.776],[450.111,385.731],[452.089,390.261],[453.211,395.264],[454.176,401.613],[453.373,407.412],[453.011,413.429],[454.242,420.864],[455.692,425.423],[458.092,428.585],[463.863,429.281]].map(t=>quay12(...t)))
 function lookSand84(u){
 const t=walkPath84.getPointAt(Math.min(1,u+.063))
 for(const [a,b,x,z]of [[.104,.065,460.917,377.422],[.26,.058,457.127,386.864],[.401,.048,457.53,395.145],[.549,.046,457.055,404.291],[.688,.049,457.06,416.867]])t.lerp(quay12(x,z),.89*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(460.271,425.078),T.MathUtils.smoothstep(u,.882,.991))}
 function walkSand84(){begin25(walkPath84,sandIndex84,quay12(457.12,378.773),'Längs Sandtorget');pitch=.121}
 const crossRoute84=new T.CatmullRomCurve3(track84.map(([s,z])=>quay12(-s,z)))
const crossIndex84=places.length
places.push(['Norra strandstråket · Fyrvägskorsningen',crossRoute84.getPointAt(0).toArray(),crossRoute84.getPointAt(.077).toArray()])
pitches28.push(-.128)
function walkCross84(){begin25(crossRoute84,crossIndex84,crossRoute84.getPointAt(.077),'Till fyrvägskorsningen');pitch=-.128}
function aimCross84(u){
 const t=crossRoute84.getPointAt(Math.min(1,u+.071))
 t.lerp(quay12(-1036.31,-121.15),.187*Math.exp(-(((u-.344)/.067)**2)))
 return t.lerp(quay12(-1074.23,-125.16),T.MathUtils.smoothstep(u,.817,.988))
}
const spurRoute85=new T.CatmullRomCurve3(track85.map(([s,z])=>quay12(-s,z)))
const spurIndex85=places.length
places.push(['Norra strandstråket · Stigen mot sjösidan',spurRoute85.getPointAt(0).toArray(),spurRoute85.getPointAt(.077).toArray()])
pitches28.push(-.128)
function walkSpur85(){begin25(spurRoute85,spurIndex85,spurRoute85.getPointAt(.077),'Till stigen');pitch=-.128}
function aimSpur85(u){
 const t=spurRoute85.getPointAt(Math.min(1,u+.071))
 return t.lerp(quay12(-1016.44,-141.72),T.MathUtils.smoothstep(u,.849,.985))
}
const kopIndex86=places.length
 places.push(['Kopparslagaren vid Sandtorget',kop86(34.31,7.988).toArray(),kop86(24.473,1.794).toArray()]);pitches28.push(.148)
 const walkPath86=new T.CatmullRomCurve3([[34.31,7.988],[31.65,7.94],[26.57,8.453],[20.833,8.6],[15.975,8.322],[9.416,8.172],[2.264,7.942],[-3.981,7.631],[-7.614,6.417],[-10.711,3.297],[-13.73,1.278],[-19.332,1.167],[-23.171,1.343]].map(t=>kop86(...t)))
 function lookKop86(u){
 const t=walkPath86.getPointAt(Math.min(1,u+.11))
 for(const [a,b,x,z]of [[.147,.075,22.559,.019],[.298,.062,13.512,.041],[.438,.077,6.061,.132],[.586,.095,1.497,-2.614],[.847,.041,-16.228,.065]])t.lerp(kop86(x,z),.9*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(kop86(-27.138,-.27),T.MathUtils.smoothstep(u,.923,.988))}
 function walkKop86(){begin25(walkPath86,kopIndex86,kop86(24.473,1.794),'Förbi hörntornet');pitch=.151}
 const fieldRoute86=new T.CatmullRomCurve3(track86.map(([s,z])=>quay12(-s,z)))
const fieldIndex86=places.length
places.push(['Norra strandstråket · Ängsstigen',fieldRoute86.getPointAt(0).toArray(),fieldRoute86.getPointAt(.077).toArray()])
pitches28.push(-.128)
function walkField86(){begin25(fieldRoute86,fieldIndex86,fieldRoute86.getPointAt(.077),'Över ängen');pitch=-.128}
function aimField86(u){
 const t=fieldRoute86.getPointAt(Math.min(1,u+.071))
 return t.lerp(quay12(-1030.82,-213.96),T.MathUtils.smoothstep(u,.824,.998))
}
const yardIndex87=places.length
 places.push(['Kyrkogatan 12 · Kopparslagaren',yard87(-28.437,14.211).toArray(),yard87(-14.882,13.921).toArray()]);pitches28.push(.052)
 const walkPath87=new T.CatmullRomCurve3([[-28.437, 14.211], [-23.916, 14.731], [-18.617, 14.914], [-11.873, 15.137], [-6.107, 14.961], [-2.028, 14.216], [-1.056, 10.356], [-1.271, 6.712], [-1.428, 3.737], [-1.43, -0.293], [-1.47, -5.43], [-1.296, -8.197], [0.973, -10.51], [1.618, -14.617], [1.929, -16.381]].map(t=>yard87(...t)))
 function lookYard87(u){
 const t=walkPath87.getPointAt(Math.min(1,u+.128))
 for(const [a,b,x,z]of [[.223,.049,-6.34,12.79],[.492,.085,3.824,.107],[.612,.079,4.697,.057],[.769,.052,-.584,-15.73],[.873,.056,4.673,-14.289]])t.lerp(yard87(x,z),.863*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(yard87(.414,-20.073),T.MathUtils.smoothstep(u,.91,.98))}
 function walkYard87(){begin25(walkPath87,yardIndex87,yard87(-14.882,13.921),'Kyrkogatan och gården');pitch=.051}
 const shoreRoute87=new T.CatmullRomCurve3(track87.map(([s,z])=>quay12(-s,z)))
const shoreIndex87=places.length
places.push(['Norra strandstråket · Strandgläntan',shoreRoute87.getPointAt(0).toArray(),shoreRoute87.getPointAt(.077).toArray()])
pitches28.push(-.128)
function walkShore87(){begin25(shoreRoute87,shoreIndex87,shoreRoute87.getPointAt(.077),'Mot strandgläntan');pitch=-.128}
function aimShore87(u){
 const t=shoreRoute87.getPointAt(Math.min(1,u+.071))
 return t.lerp(quay12(-block87[0],block87[1]),T.MathUtils.smoothstep(u,.682,.991))
}
const glassPath87=new T.CatmullRomCurve3([[61.3,194.44],[61.3,198.24],[61.29,201.6],[61.28,204.98],[61.47,206.72],[62.32,207.89],[63.61,208.25],[66.54,208.34],[69.18,208.37],[71.84,208.39]].map(q=>quay12(...q)))
 const glassIndex87=places.length
 places.push(['Hamngatan 16 · Hörnlokalen',glassPath87.getPointAt(0).toArray(),quay12(63.23,204.14).toArray()])
 pitches28.push(.062)
 function aimGlass87(u){
 const t=glassPath87.getPointAt(Math.min(1,u+.17))
 const f=T.MathUtils.smoothstep
 t.lerp(quay12(63.32,203.02),.56*f(u,.02,.28)*(1-f(u,.31,.52)))
 return t.lerp(quay12(68.86,205.81),.83*f(u,.605,.912))
 }
 function walkGlass87(){begin25(glassPath87,glassIndex87,quay12(63.23,204.14),'Runt hörnet vid Hamngatan 16');pitch=.062}
 const cottage88=places.length
 places.push(['Kyrkogatan 10 · Kopparslagaren',ky88(-10.42,6.418).toArray(),ky88(.719,.223).toArray()]);pitches28.push(.045)
 const walkPath88=new T.CatmullRomCurve3([[-10.42, 6.418], [-8.26, 5.676], [-6.33, 4.212], [-4.167, 3.33], [-1.631, 3.381], [0.213, 3.869], [2.674, 4.323], [5.824, 4.266], [8.741, 3.364], [9.827, 1.812]].map(t=>ky88(...t)))
 function look88(u){
 const t=walkPath88.getPointAt(Math.min(1,u+.175))
 for(const [a,b,x,z]of [[.142,.092,-.041,-2.092],[.354,.122,.043,-4.761],[.538,.112,2.273,-.041],[.763,.137,4.127,.106]])t.lerp(ky88(x,z),.856*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(ky88(6.142,-1.136),T.MathUtils.smoothstep(u,.819,.986))}
 function walk88(){begin25(walkPath88,cottage88,ky88(.719,.223),'Förbi den blå dörren');pitch=.045}
 const flowerPath88=new T.CatmullRomCurve3([[71.84,208.39],[74.2,208.79],[77.55,209.02],[81.3,209.04],[85.85,209.02],[89.7,208.99],[93.1,208.94],[96.52,208.91],[98.37,208.97],[101.7,209.54],[104.2,210.37],[107.9,211.21],[110.55,211.26]].map(t=>quay12(...t)))
 const flowerIndex88=places.length
 places.push(['Hamngatan · Förbi Hjo Blomster',flowerPath88.getPointAt(0).toArray(),quay12(78.54,207.01).toArray()])
 pitches28.push(-.033)
 function walkFlowers88(){begin25(flowerPath88,flowerIndex88,quay12(78.54,207.01),'Förbi Hjo Blomster till Norrbro');pitch=-.033}
 function aimFlowers88(u){
 const t=flowerPath88.getPointAt(Math.min(1,u+.15))
 const fade=T.MathUtils.smoothstep
 t.lerp(quay12(81.68,206.51),.61*fade(u,.045,.18)*(1-fade(u,.19,.32)))
 t.lerp(quay12(94.96,206.02),.58*fade(u,.327,.479)*(1-fade(u,.51,.608)))
 t.lerp(quay12(96.87,203.46),.71*fade(u,.566,.687)*(1-fade(u,.706,.866)))
 return t.lerp(quay12(119,211.26),fade(u,.83,.979))
 }
 function nextFlowers88(toBridge){
 stop()
 const b=$('guided28')
 b.textContent=toBridge?'Fortsätt mot Tullstugan':'Fortsätt till Norrbro'
 const from=walker.clone()
 b.onclick=()=>{
 const p=walker.clone(),a=yaw,h=pitch,c=cam.position.clone(),q=cam.quaternion.clone(),e=eye35,body=hero.root.rotation.y
 const near=p.distanceTo(from)<.35
 if(toBridge){place(bridgeIndex50);$('northWalk').click()}else walkFlowers88()
 if(near){walker.copy(p);hero.root.rotation.y=body;yaw=a;pitch=h;eye35=e;cam.position.copy(c);cam.quaternion.copy(q)}
 }
 }


const kilnIndex89=places.length
 places.push(['Kakelugnsmakargården',kiln89(23.748,-7.111).toArray(),kiln89(20.107,.604).toArray()]);pitches28.push(.073)
 const walkPath89=new T.CatmullRomCurve3([[23.748, -7.111], [23.658, -3.471], [22.617, 0.028], [20.093, 2.214], [15.809, 2.767], [10.913, 2.524], [6.253, 2.139], [1.874, 2.091], [-0.771, 2.424], [-2.741, 4.341], [-3.359, 7.194], [-3.053, 10.837], [-2.834, 13.424]].map(t=>kiln89(...t)))
 function lookKiln89(u){
 const t=walkPath89.getPointAt(Math.min(1,u+.116))
 for(const [a,b,x,z]of [[.196,.072,16.75,-.128],[.363,.057,10.415,5.373],[.536,.052,4.21,.06],[.709,.07,.372,5.136],[.81,.063,.029,8.236]])t.lerp(kiln89(x,z),.807*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(kiln89(1.48,16.908),T.MathUtils.smoothstep(u,.847,.992))}
 function walkKiln89(){begin25(walkPath89,kilnIndex89,kiln89(20.107,.604),'Kyrkogatans krök');pitch=.073}
 const rowRoute89=new T.CatmullRomCurve3(track89.map(([s,z])=>quay12(-s,z)))
const rowIndex89=places.length
places.push(['Norra strandstråket · Strandraden',rowRoute89.getPointAt(0).toArray(),rowRoute89.getPointAt(.077).toArray()])
pitches28.push(-.128)
function walkRow89(){begin25(rowRoute89,rowIndex89,rowRoute89.getPointAt(.077),'Mot strandraden');pitch=-.128}
function aimRow89(u){
 const t=rowRoute89.getPointAt(Math.min(1,u+.071))
 return t.lerp(quay12(-1105.7,-216),T.MathUtils.smoothstep(u,.91,.999))
}
const busIndex89=places.length
 places.push(['Hjo busstation · Bangatan',quay12(-198.5,227.74).toArray(),quay12(-210,222.05).toArray()]);pitches28.push(-.049)
 const walks89=[],firstSea89=places.length
function seaside89(x,d=0){return quay12(x,bankZ89(x)+d)}
function shoreline89(a,b,label,button){
 const n=Math.ceil((b-a)/2),pts=Array.from({length:n+1},(_,i)=>seaside89(a+(b-a)*i/n))
 return tripSea89(pts,label,button)}
function tripSea89(pts,label,button){
 const id=places.length,path=new T.CatmullRomCurve3(pts),q=path.getPointAt(Math.min(1,6/path.getLength()))
 places.push([label,pts[0].toArray(),q.toArray()]);pitches28.push(-.068)
 const o={path,label,button,id,q}
 walks89.push(o);return o}
const beachNorth89=shoreline89(589.5,715,'Strandpromenaden · Från Långgatan','Följ stranden')
const beachMiddle89=shoreline89(715,904.49,'Strandpromenaden · Mot badbryggan','Gå till badbryggan')
const pierEntry89=tripSea89([seaside89(904.49),...[[903.78,114.3],[902.89,110.53],[902.06,106.98],[901.1,102.91],[900.14,98.61]].map(a=>quay12(...a))],'Strandpromenaden · Norra badbryggan','Gå ut på bryggan')
const longSeat89=shoreline89(904.49,1040,'Strandpromenaden · Långbänken','Gå längs bänken')
const southSeat89=shoreline89(1040,1164,'Strandpromenaden · Södra bänken','Följ bänken söderut')
const southBeach89=shoreline89(1164,1331,'Strandpromenaden · Mot södra stranden','Följ vattnet söderut')
const seatView89=shoreline89(924,1040,'Strandpromenaden · Sitt vid Vättern','Gå längs bänken')
const fromLong90=tripSea89([[555.8,184.84],[560.5,184.56],[565,184.317],[570,184.176],[572.33,184.163],[574.81,184.014],[579.7,183.65],[583.94,183.15],[585.94,182.934],[586.86,182.481],[587.63,181.431],[588.55,180.584],[589.5,bankZ89(589.5)]].map(p=>quay12(...p)),'Långgatan · Vägen till Strandpromenaden','Gå från Långgatan')
function landing90(v,u=0){return quay12(1087.84+.949*u+.316*v,43.02-.316*u+.949*v)}
const southPier90=tripSea89([seaside89(1091.59),...[10,7,4,2,1.08].map(v=>landing90(v))],'Strandpromenaden · Södra badplatsen','Gå ut på södra bryggan')
const backPier90=tripSea89([...[1.08,4,7,10,11.3].map(v=>landing90(v)),seaside89(1092.4),seaside89(1094),seaside89(1096)],'Strandpromenaden · Tillbaka till långbänken','Gå tillbaka till bänken')
const continue90=shoreline89(1096,1164,'Strandpromenaden · Söder om badplatsen','Fortsätt längs bänken')
function beachStart89(id){
 const t=walks89[id-firstSea89];if(!t)return
 begin25(t.path,id,t.q,t.label);pitch=-.066}
function lookSea89(t,u){
 const path=t.path,v=Math.min(1,u),len=path.getLength()
 const p=path.getPointAt(v),q=path.getPointAt(Math.min(1,v+6/len))
 if((1-v)*len<6)q.addScaledVector(path.getTangentAt(1),6-(1-v)*len)
 if(t===street96)return q.lerp(quay12(686.48,199.53),.08+.91*T.MathUtils.smoothstep(u,.29,.94))
 if(t===laneSeven97)return q.lerp(quay12(763.75,185.11),.961*Math.exp(-((u-.532)**2)/.088))
if(t===northLane95){const [x,z]=local12(p);return q.lerp(quay12(x-4,z-5),.37*Math.exp(-((x-861)**2)/64)+.51*Math.exp(-((x-818)**2)/108)+.35*Math.exp(-((x-795)**2)/72))}
if(t===crossTrip94)return q.lerp(quay12(902.98,112.99),.56*T.MathUtils.smoothstep(v,.64,1))
if(northbound93.includes(t)){
 const [x,z]=local12(p)
 return q.lerp(quay12(x-4,z-4),.37*Math.sin(Math.PI*v)**2*(.64+.36*Math.sin(16*v)))}
 if(t===endTrip93){const [x,z]=local12(p);return q.lerp(quay12(x+4.3,z-5.3),.55*Math.exp(-((x-1367)**2)/110)+.26*Math.exp(-((x-1387)**2)/81))}
if(t===thermTrip91||t===pierEntry89)return q.lerp(thermPoint91(-3.2,22.75),.56*T.MathUtils.smoothstep(v,.67,1))
 if(t===fromT92)return q
 if(t===southPier90||t===backPier90)return q
 if(t===fromLong90)return q.lerp(quay12(593.4,bankZ89(593.4)),T.MathUtils.smoothstep(u,.91,.999))
 const [x,z]=local12(p)
 const w= Math.sin(v*3.14159)**2
 return q.lerp(quay12(x+4,z-6),w*(.36+.31*Math.sin(v*15))).lerp(quay12(x+3,z+2),.5*w*Math.max(0,Math.sin(v*17+2.3)))}
function nextSea89(t){
 stop()
 let target=t===beachMiddle89?longSeat89:walks89[t.id-firstSea89+1]
 if(t===crossTrip94)target=pierEntry89
if(t===street96||t===northLane95)return
if(t===laneSeven97)return
if(t===fromLong90)target=beachNorth89;
 if(t===endTrip93)target=northbound93[0]; if(t===northbound93[3])target=pierEntry89; if(t===southBeach89)target=endTrip93; if(t===thermTrip91||t===pierEntry89)target=fromT92
 if(t===fromT92)target=longSeat89
 if(t===continue90)target=southBeach89; if(t===seatView89)target=southSeat89;if(!target)return
 const b=$('guided28');b.textContent=target.button
 b.onclick=()=>{
 const p=walker.clone(),a=yaw,h=pitch
 beachStart89(target.id)
 if(p.distanceTo(walker)<.35){walker.copy(p);eye35=p.y;yaw=a;pitch=h;hero.root.rotation.y=a+Math.PI}
 }}
const seaButton89=document.createElement('button')
seaButton89.style.cssText='position:fixed;bottom:124px;left:50%;transform:translateX(-50%);background:#143637;color:#fff4db;z-index:11;border:1px solid #fff5;border-radius:20px;padding:10px 19px;font:600 14px system-ui'
seaButton89.hidden=true;document.body.appendChild(seaButton89)
let seat89=0,sitting89=false,chair94=null
const mix94=T.MathUtils.lerp
let exit94=null,advance94=false,savedGuide94=null
function seatGuide94(){
 const el=$('guided28')
 savedGuide94={label:el.textContent,click:el.onclick,hidden:el.hidden}
 el.hidden=false;el.textContent='Res dig och gå vidare'
 el.onclick=()=>{advance94=true;sitting89=false}
}
function endGuide94(){
 if(savedGuide94){
 const el=$('guided28')
 el.textContent=savedGuide94.label;el.onclick=savedGuide94.click;el.hidden=savedGuide94.hidden
 savedGuide94=null}
 advance94=false
}
function resume94(){
 const [x]=local12(walker)
 const [dest,arc]=x<880?[904.49,beachMiddle89]:x<1036?[1040,longSeat89]:[1164,southSeat89]
 const pts=[walker.clone().setY(0)]
 for(let j=x+1.6;j<dest-.5;j+=2)pts.push(seaside89(j))
 pts.push(seaside89(dest))
 const path=new T.CatmullRomCurve3(pts),first=path.getPointAt(Math.min(1,5/path.getLength()))
 exit94={...arc,path}
 const a=yaw,h=pitch,where=walker.clone(),heading=hero.root.rotation.y
 begin25(path,arc.id,first,arc.label)
 walker.copy(where);eye35=where.y;yaw=a;pitch=h;hero.root.rotation.y=heading
}
document.addEventListener('spawn80',endGuide94)

function beginSeat94(){
 if(chair94){advance94=false;sitting89=!sitting89;return}
 const [x,z]=local12(walker),slope=(bankSeat89(x+.4)-bankSeat89(x-.4))/.8
 const pos=x+(z-bankSeat89(x))*slope/(1+slope*slope)
 const anchor=quay12(pos,bankSeat89(pos),bankH89(pos)+.482)
 const normal=quay12(pos+slope,bankSeat89(pos)-1,anchor.y).sub(anchor).normalize()
 const stand=anchor.clone().addScaledVector(normal,.407)
 stand.y=floor(stand.x,stand.z)
 const distance=Math.hypot(walker.x-stand.x,walker.z-stand.z)
 const facing=Math.atan2(-normal.x,-normal.z)
 chair94={stand,anchor,facing,start:walker.clone(),heading:hero.root.rotation.y,view:yaw,tilt:pitch,distance,progress:0,duration:Math.max(.57,distance/.84),startGait:gait}
 seatGuide94();sitting89=true;vel.setScalar(0)
}
document.addEventListener('spawn80',()=>{sitting89=false;seat89=0;chair94=null})
const shortTurn94=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))
function updateChair94(dt){
 const s=chair94
 if(!s)return
 if(squareTour||!walk){chair94=null;sitting89=false;seat89=0;return}
 if(!sitting89&&seat89<=0){
 const go=advance94
 chair94=null;endGuide94()
 if(go)resume94()
 return}
 if(s.progress<1&&sitting89){
 s.progress=Math.min(1,s.progress+dt/s.duration)
 const a=T.MathUtils.smoothstep(s.progress,0,1)
 const turn=T.MathUtils.smoothstep(s.progress,0,.81)
 walker.lerpVectors(s.start,s.stand,a);walker.y=floor(walker.x,walker.z);eye35=walker.y
 hero.root.rotation.y=s.heading+turn*shortTurn94(s.heading,s.facing+Math.PI)
 yaw=s.view+turn*shortTurn94(s.view,s.facing+(s.offset||0))
 pitch=mix94(s.tilt,fp?-.048:-.21,turn)
 const strength=Math.min(1,s.distance/.46)*Math.sin(Math.PI*s.progress)**.45
 gait=T.MathUtils.euclideanModulo(s.startGait-s.distance*a/1.26,1)
 blend=strength
 }
 if(s.progress===1||!sitting89)seat89=cl(seat89+dt*(sitting89?1.06:-1.19),0,1)
}
function seatView94(){
 const s=chair94
 if(!s)return
 const t=T.MathUtils.smoothstep(seat89,0,1)
 const e=hero.chair.apply(t,s.anchor.y-walker.y,.316)
 const center=V(walker.x,walker.y+1.44,walker.z)
 if(e){
 const local=V(0,e.y,e.z)
 const head=local.applyMatrix4(hero.root.matrixWorld)
 center.y=mix94(walker.y+1.44,head.y-.56,t)
 center.x=head.x;center.z=head.z
 if(fp){
 cam.position.set(head.x,mix94(walker.y+1.67,head.y,Math.min(1,t*3)),head.z)
 cam.rotation.set(pitch,yaw,0,'YXZ')
 return
 }
 }
 if(!fp&&t>0&&hero.root.visible){
 const view=V(0,0,-1).applyEuler(new T.Euler(pitch,yaw,0,'YXZ'))
 const range=Math.min(zoom,mix94(dist,Math.min(dist,2.94),t))
 cam.position.copy(center).addScaledVector(view,-range)
 cam.position.y=Math.max(cam.position.y,floor(cam.position.x,cam.position.z)+.28)
 cam.lookAt(center)
 }
}
function seatTick89(dt){
 const [x,z]=local12(walker),at=walk&&x>=587&&x<=1368&&!squareTour
 const pier=at&&index!==thermTrip91.id&&index!==pierEntry89.id&&Math.abs(x-904.49)<2.4&&Math.abs(z-bankZ89(x))<2
 const south=at&&index!==southPier90.id&&Math.abs(x-1091.59)<1.9&&Math.abs(z-bankZ89(x))<1.6
 const bench=at&&!south&&(x>=912&&x<=1157||x>=694&&x<=869)&&z<bankSeat89(x)-.19&&z>bankZ89(x)-1.52
 seatView94()
 const xButton=chair94&&!fp&&innerWidth>550?'18%':'50%'
 if(seaButton89.style.left!==xButton)seaButton89.style.left=xButton
 seaButton89.hidden=!chair94&&!pier&&!bench&&!south
 if(!seaButton89.hidden){
 const label=chair94?(sitting89?'Res dig':'Sitt vid Vättern'):south?'Ut på södra bryggan':pier?'Ut på badbryggan':'Sitt vid Vättern'
 if(seaButton89.textContent!==label){seaButton89.textContent=label;seaButton89.onclick=()=>{
 if(chair94){beginSeat94();return}
 if(south){beachStart89(southPier90.id);return}
 if(pier){beachStart89(pierEntry89.id);return}
 beginSeat94()
 }}
 }
}

function thermPoint91(x,d){return quay12(904.49+.974*x-.225*d,117.24-.225*x-.974*d)}
const thermTrip91=tripSea89([thermPoint91(-.45,1.97),thermPoint91(-.27,3.8),thermPoint91(0,6),...pierEntry89.path.points.slice(2)],'Hjovieran · Badtermometern','Fortsätt ut på T-bryggan')
const face91=thermPoint91(-1.52,3.68)
places[thermTrip91.id][2]=face91.toArray()
pitches28[thermTrip91.id-first28]=-.075
const endTrip93=tripSea89([seaside89(1331),...[1333,1336,1340,1345,1351,1355,1361,1366,1369.313,1375,1381,1388,1393,1396.515,1401,1405,1409,1412,1415.284].map(x=>quay12(x,pathEnd93(x)))],'Södra stranden · Gamla Landsvägen','Följ strandstigen till Gamla Landsvägen')

const fromT92=tripSea89([...pierEntry89.path.points].reverse(),'Hjovieran · Tillbaka från T-bryggan','Tillbaka till Strandpromenaden')
const northbound93=[endTrip93,southBeach89,southSeat89,longSeat89].map((t,j)=>tripSea89([...t.path.points].reverse(),'Strandpromenaden · '+['Från Gamla Landsvägen','Från sanden till bänken','Längs bänken norrut','Till badtermometern'][j],['Gå tillbaka längs stranden','Fortsätt norrut','Följ bänken norrut','Gå till T-bryggan'][j]))
const crossTrip94=tripSea89([[889.43,140.28],[889.02,137.93],[888.23,134.25],[887.66,130.56],[887.65,129.13],[888.03,127.6],[888.48,125.97],[888.39,124.29],[888.77,123.04],[890.28,bankZ89(890.28)],[893,bankZ89(893)],[896,bankZ89(896)],[900,bankZ89(900)],[902.25,bankZ89(902.25)],[904.49,bankZ89(904.49)]].map(([x,z])=>quay12(x,z)),'Gårdhemsvägen · Övergången mot Hjovieran','Gå ner till Strandpromenaden')
const street96=tripSea89([[674.95,172.18],[674.18,175.61],[673.46,178.32],[673,181.6],[672.71,185.6],[672.48,189.5],[672.4,192.65]].map(a=>quay12(...a)),'Fiskaregränd 1 · Wallinsstugan','Gå upp mot villan')
const northLane95=tripSea89([886.03,882,878,875,871,867,860,854,848,844,840,835,830,827,824.39,821.46,819.2,816,813,810,805,800,795,790,785,780.26].map(x=>posNorth95(x,sampleNorth95(x,5))),'Jönköpingsvägen · Norrut till Sjömansgatan','Följ vägen norrut')
const laneSeven97=tripSea89([780.26,778,775,771,767,763,759,755,752,750.71].map(x=>quay12(x,upperSeven97(x))),'Jönköpingsvägen 7 · Wallinsstugan 11','Gå förbi tegelvillan')
const villaStop96=places.length
 places.push(['Jönköpingsvägen 9 · Från gatan',quay12(834.321,150.985).toArray(),quay12(836.905,162.362).toArray()]);pitches28.push(.211)
const bloomIndex90=places.length
 places.push(['Blombacka',quay12(639.018,187.422).toArray(),quay12(647.124,189.405).toArray()]);pitches28.push(.093)
 const photoBloom90=places.length
 places.push(['Blombacka från sjösidan',quay12(663.244,178.931).toArray(),quay12(663.437,192.621).toArray()]);pitches28.push(.134)
 const walkPath90=new T.CatmullRomCurve3([[639.018, 187.422], [644.413, 186.971], [651.324, 186.214], [657.159, 185.708], [660.653, 185.389], [664.641, 185.114], [667.714, 184.808]].map(t=>quay12(...t)))
 function lookBloom90(u){
 const t=walkPath90.getPointAt(Math.min(1,u+.187))
 for(const [a,b,x,z] of [[.207,.128,648,191],[.411,.071,656.123,198.914],[.745,.167,663.341,192.394]])t.lerp(quay12(x,z),.887*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(664.398,192.487),T.MathUtils.smoothstep(u,.847,.992))}
 function walkBloom90(){begin25(walkPath90,bloomIndex90,quay12(647.124,189.405),'Mot Blombacka');pitch=.093}
 const villaIndex93=places.length
 places.push(['Repslagaregatan 1',quay12(618.629,187.49).toArray(),quay12(610.931,206.896).toArray()]);pitches28.push(.116)
 const walkPath93=new T.CatmullRomCurve3([[618.629, 187.49], [613.889, 187.744], [607.011, 188.203], [600.872, 188.617], [597.596, 190.505], [595.239, 193.617], [594.933, 198.761], [594.594, 205.662], [594.311, 213.729], [593.994, 223.581], [593.741, 232.02]].map(t=>quay12(...t)))
 function lookVilla93(u){
 const t=walkPath93.getPointAt(Math.min(1,u+.118))
 for(const [a,b,x,z]of [[0,.087,610.931,206.896],[.158,.085,605,205.27],[.321,.08,601.73,204.768],[.524,.083,601.688,213.112],[.723,.118,599.615,216.491]])t.lerp(quay12(x,z),.893*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(601.067,234.631),T.MathUtils.smoothstep(u,.863,.997))}
 function walkVilla93(){begin25(walkPath93,villaIndex93,quay12(610.931,206.896),'Längs Repslagaregatan');pitch=.116}
 const redIndex94=places.length
 places.push(['Repslagaregatan 4',quay12(593.751,236.514).toArray(),quay12(586.149,228.958).toArray()]);pitches28.push(.161)
 const walkPath94=new T.CatmullRomCurve3([[593.751, 236.514], [593.337, 230.267], [592.826, 224.401], [592.656, 219.114], [592.672, 213.119], [592.842, 207.831], [592.95, 203.82]].map(t=>quay12(...t)))
 function lookRed94(u){
 const t=walkPath94.getPointAt(Math.min(1,u+.195))
 for(const [a,b,x,z]of [[0,.143,586.149,228.958],[.231,.12,588.864,225.713],[.453,.149,588.645,220.748],[.722,.146,585.134,217.363]])t.lerp(quay12(x,z),.882*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(589.818,196.417),T.MathUtils.smoothstep(u,.828,.992))}
 function walkRed94(){begin25(walkPath94,redIndex94,quay12(586.149,228.958),'Till Repslagaregården');pitch=.161}
 const hipIndex95=places.length
 places.push(['Vallgatan 5',quay12(581.174,278.229).toArray(),quay12(567.559,266.192).toArray()]);pitches28.push(.084)
 const walkPath95=new T.CatmullRomCurve3([[581.174, 278.229], [574.681, 277.85], [569.511, 277.335], [562.558, 276.991], [556.556, 276.84], [550.946, 276.791], [545.341, 276.628]].map(t=>quay12(...t)))
 function lookHip95(u){
 const t=walkPath95.getPointAt(Math.min(1,u+.195))
 for(const [a,b,x,z]of [[0,.143,567.559,266.192],[.28,.162,566.66,262.255],[.493,.126,562.99,265.707],[.626,.098,559.553,255.196]])t.lerp(quay12(x,z),.935*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(535.721,274.61),T.MathUtils.smoothstep(u,.751,.985))}
 function walkHip95(){begin25(walkPath95,hipIndex95,quay12(567.559,266.192),'Längs Vallgatan');pitch=.084}
 const sjIndex97=places.length
 places.push(['Sjöbacka',quay12(695.491,181.682).toArray(),quay12(708.58,189.982).toArray()]);pitches28.push(.168)
 const walkPath97=new T.CatmullRomCurve3([[695.491, 181.682], [699.107, 181.601], [704.942, 181.544], [710.448, 181.302], [715.736, 181.191], [721.116, 180.712], [723.175, 181.36], [723.891, 185.942], [724.18, 190.66]].map(t=>quay12(...t)))
 function lookSj97(u){
 const t=walkPath97.getPointAt(Math.min(1,u+.195))
 for(const [a,b,x,z]of [[0,.176,708.58,189.982],[.212,.165,705.423,189.993],[.41,.138,709.004,189.975],[.585,.162,714.83,188.61],[.878,.16,716.998,191.843]])t.lerp(quay12(x,z),.856*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(quay12(717.328,193.371),T.MathUtils.smoothstep(u,.911,.998))}
 function walkSj97(){begin25(walkPath97,sjIndex97,quay12(708.58,189.982),'Förbi Sjöbacka');pitch=.168}

function civicPoint97(u,d){return [-377.72+.124675*u+.992198*d,0,56.2-.992198*u+.124675*d]}
const firstSquare97=places.length, stopsSquare97=[
 ['gott97','Stora torget 4 · Aoptik och Hjogotten',[-371.1,0,53.35],[-371.1,0,64.6],.133,'Till hörntrappan'],
 ['trappa97','Stora torget 5 · Hörntrappan',civicPoint97(-1.7,7),civicPoint97(2.4,.4),.15,'Till Fastighetsbyrån'],
 ['byra97','Stora torget 5B · Fastighetsbyrån',civicPoint97(6.7,8),civicPoint97(6.7,.5),.136,'Se hela husraden'],
 ['stad97','Stadshuset · Stora torget',civicPoint97(23.4,32),civicPoint97(23.4,.5),.116,'Till banken'],
 ['bank97','Stora torget 7 · Tidaholms Sparbank',civicPoint97(40,13),civicPoint97(40,.5),.166,'Till Hjogotten']]
for(const [hash,label,p,q,angle] of stopsSquare97){places.push([label,p,q]);pitches28.push(angle)}
 const chapelIndex98=places.length
 places.push(['Hjo kyrkogård',point98(-78.66,0).toArray(),point98(-63,0).toArray()]);pitches28.push(.021)
 const walkPath98=new T.CatmullRomCurve3([[-78.66, 0], [-71.22, 0], [-59.74, 0], [-43.852, -0.083], [-26.128, -0.123], [-16.2, 0.06], [-8.75, 0.217], [-5.465, 0.452]].map(t=>point98(...t)))
 function lookChapel98(u){
 const t=walkPath98.getPointAt(Math.min(1,u+.195))
 for(const [a,b,x,z]of [[.282,.137,-44,-6.717],[.519,.119,-28,6.52]])t.lerp(point98(x,z),.733*Math.exp(-(((u-a)/b)**2)))
 return t.lerp(point98(.05,0),T.MathUtils.smoothstep(u,.612,.949))}
 function walkChapel98(){begin25(walkPath98,chapelIndex98,point98(-64,0),'Längs allén');pitch=.021}

 const side98=places.length,civic98=(a,b)=>V(...civicPoint97(a,b))
 const routeSide98=new T.CatmullRomCurve3([[-2.63,-19],[-2.15,-11.2],[-1.88,-4.51],[-1.71,.43],[-1.57,2.67],[-.26,4.42],[3.32,5.67],[6.79,5.97]].map(t=>civic98(...t)))
 function glance98(u){
 const r=routeSide98.getPointAt(Math.min(1,u+.17))
 r.lerp(civic98(1.75,.65),.9*Math.exp(-(((u-.704)/.094)**2)))
 return r.lerp(civic98(6.88,.5),T.MathUtils.smoothstep(u,.761,.955))}
 function cornerWalk98(){begin25(routeSide98,side98,routeSide98.getPointAt(.25),'Längs gaveln till Fastighetsbyrån');pitch=-.083}
 places.push(['Torggatan · Hörntrappan',routeSide98.getPointAt(0).toArray(),routeSide98.getPointAt(.39).toArray()]);pitches28.push(-.083)
 const villaEight98=places.length
 places.push(['Jönköpingsvägen 8 · Snipan 13',quay12(782,169).toArray(),quay12(795,185).toArray()]);pitches28.push(.182)
 const choice28=location.hash.slice(1)
 const squareChoice97=stopsSquare97.findIndex(v=>v[0]===choice28)

const sequence28=[...Object.values(groups28),stair35,guest36,south37]
$('next28').onclick=()=>{
 const here=index>=first28?index:index===13?groups28.hamn:index===19?groups28.park:index===7?groups28.torg:-1
 const next=sequence28.find(n=>n>here)??first28
 stop();place(next);openPlaces22(false);panel.hidden=true;catalog.hidden=true}

const allPlaces22=$('allPlaces22'),foot22=nav.parentElement
function openPlaces22(state){
 foot22.classList.toggle('expanded22',state)
 allPlaces22.setAttribute('aria-expanded',String(state));allPlaces22.textContent=state?'Stäng ×':'Alla platser ↑'
 if(!state)nav.children[index]?.scrollIntoView({block:'nearest',inline:'center'})}
allPlaces22.onclick=()=>openPlaces22(!foot22.classList.contains('expanded22'))
places.forEach(([label],i)=>button(nav,label,()=>{stop();place(i);openPlaces22(false)}))
$('tour').onclick=()=>{if(tour)return stop();tour=true;started=performance.now();$('tour').textContent='Stoppa rundtur';panel.hidden=true;place(0)}
$('settings').onclick=()=>panel.hidden=!panel.hidden
$('reset').onclick=()=>location.reload()
$('base').onclick=$('fancy').onclick=e=>{plain.visible=e.target.id==='base';water.visible=!plain.visible;$('base').classList.toggle('on',plain.visible);$('fancy').classList.toggle('on',water.visible)}
function size(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();r.setPixelRatio(Math.min(devicePixelRatio,[1.15,1.65,.72,2][$('quality').selectedIndex]));r.setSize(innerWidth,innerHeight);r.shadowMap.enabled=$('quality').selectedIndex!==2;r.shadowMap.needsUpdate=true}
onresize=size;$('quality').onchange=size;size()
const canvas=r.domElement
// Movement and looking use independent pointers. An unused pointer never
// cancels the gesture of another finger or generates a shop click.
const stick35=document.createElement('button'),pad35=$('pad'),forward35=$('forward')
stick35.id='stick35';stick35.type='button';stick35.className='glass'
stick35.setAttribute('aria-label','Styr riktning. Dra för att gå eller använd piltangenterna.')
stick35.title='Dra för att gå i valfri riktning'
stick35.innerHTML='<span aria-hidden="true"></span>'
pad35.prepend(stick35)
forward35.setAttribute('aria-label','Håll in för att gå framåt')
forward35.title='Håll in för att gå framåt'
canvas.tabIndex=-1
canvas.setAttribute('aria-label','Hjo i 3D. WASD eller piltangenter för att gå. M öppnar kartan.')
$('allPlaces22').setAttribute('aria-keyshortcuts','M')
let move35=null,look35=null,forwardTouch35=0,rightTouch35=0,held35=false
const blocked35=new Set()
function blockTap35(i){
 if(blocked35.size>=16)blocked35.clear()
 blocked35.add(i)
}
function endMove35(){
 const held=move35
 move35=null;rightTouch35=forwardTouch35=0;held35=false
 pad35.classList.remove('moving35')
 stick35.style.removeProperty('--dx35');stick35.style.removeProperty('--dy35')
 if(held?.button.hasPointerCapture(held.id))held.button.releasePointerCapture(held.id)
}
function endLook35(cancel){
 const held=look35
 look35=drag=null
 if(held){
  if(cancel)blockTap35(held.id)
  if(canvas.hasPointerCapture(held.id))canvas.releasePointerCapture(held.id)
 }
}
function resetInput35(){
 keys={};endMove35();endLook35(true);vel.setScalar(0)
}
window.resetInput35=resetInput35
function sceneFocus35(){if(document.activeElement!==canvas)canvas.focus({preventScroll:true})}
const edits35='input,textarea,select,[contenteditable]:not([contenteditable=false]),[role=combobox],[role=textbox]'
const layers35='dialog[open],#facts29:not([hidden]),#shops:not([hidden]),aside:not([hidden]),#routes34:not([hidden]),#actions:not([hidden])'
function ignore35(e){
 return e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.isComposing||e.target.closest?.(edits35+',dialog')||document.querySelector('dialog[open]')
}
// Stop game shortcuts at the document boundary, after each control has
// handled its native navigation, and before the older global V/M handlers.
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')return
 if(ignore35(e)||e.target.closest?.('#actions,aside,#facts29,#shops,#routes34')&&/^Arrow/.test(e.code))e.stopPropagation()
})
window.onkeydown=e=>{
 if(e.code==='Escape'){
  if(document.querySelector('dialog[open]'))return
  panel.hidden=true;stop();$('info').hidden=true;resetInput35();return
 }
 if(ignore35(e)||!(/^(Key[WASDQE]|Arrow(Left|Right|Up|Down)|Shift(Left|Right))$/.test(e.code)))return
 if(e.repeat&&!keys[e.code])return
 if(!e.code.startsWith('Shift')){stop();e.preventDefault()}
 keys[e.code]=1
}
window.onkeyup=e=>{delete keys[e.code]}
window.addEventListener('blur',resetInput35)
window.addEventListener('pagehide',resetInput35)
document.addEventListener('visibilitychange',resetInput35)
document.addEventListener('focusin',e=>{if(e.target.closest?.(edits35+',dialog'))resetInput35()})
document.addEventListener('pointerdown',e=>{
 if(e.target!==canvas&&!pad35.contains(e.target))resetInput35()
},true)
const panels35=new MutationObserver(records=>{
 for(const {target} of records){
  if(target===document.body){
   if(document.body.classList.contains('clean'))resetInput35()
  }else if(target.matches(layers35))resetInput35()
 }
})
panels35.observe(document.body,{attributes:true,attributeFilter:['class']})
function observePanels35(){
 for(const target of document.querySelectorAll('dialog,#facts29,#shops,aside,#routes34,#actions')){
  panels35.observe(target,{attributes:true,attributeFilter:['hidden','open']})
 }
 const help=$('help34')
 if(help&&matchMedia('(pointer:coarse)').matches)help.textContent='Dra cirkeln med vänster tumme för att gå eller backa. Dra i bilden med höger tumme för att titta. Håll in Gå framåt för att fortsätta rakt fram.'
}
const init35=new MutationObserver(()=>{
 if(!$('load')&&$('routes34')){init35.disconnect();observePanels35()}
})
init35.observe(document.body,{childList:true})
observePanels35()
function moveGesture35(e){
 if(!move35||move35.id!==e.pointerId||move35.button!==stick35)return
 const dx=e.clientX-move35.x,dy=e.clientY-move35.y
 const length=Math.hypot(dx,dy),radius=Math.min(46,length)
 const factor=cl((length-10)/36,0,1)/Math.max(1,length)
 forwardTouch35=-dy*factor;rightTouch35=dx*factor
 const q=radius/Math.max(1,length)
 stick35.style.setProperty('--dx35',dx*q+'px')
 stick35.style.setProperty('--dy35',dy*q+'px')
}
for(const button of [stick35,forward35]){
 button.onpointerdown=e=>{
  if(move35||e.button!==0||document.querySelector('dialog[open]'))return
  e.preventDefault();stop()
  button.setPointerCapture(e.pointerId)
  move35={id:e.pointerId,x:e.clientX,y:e.clientY,button}
  if(button===stick35)pad35.classList.add('moving35')
  else forwardTouch35=1
 }
 button.onpointermove=moveGesture35
 button.onlostpointercapture=button.onpointerup=button.onpointercancel=e=>{
  if(e.pointerId===move35?.id)endMove35()
 }
 button.oncontextmenu=e=>e.preventDefault()
 button.onkeydown=e=>{
  if(e.key!==' '&&e.key!=='Enter')return
  e.preventDefault()
  if(!move35&&!e.repeat){stop();held35=true}
 }
 button.onkeyup=e=>{if(e.key===' '||e.key==='Enter')held35=false}
 button.onblur=()=>held35=false
}
canvas.addEventListener('click',e=>{
 if(blocked35.delete(e.pointerId)||move35){e.preventDefault();e.stopImmediatePropagation()}
},true)
canvas.onpointerdown=e=>{
 if(e.button!==0)return
 if(look35){blockTap35(e.pointerId);return}
 blocked35.delete(e.pointerId)
 stop();sceneFocus35()
 look35={id:e.pointerId,moved:!!move35}
 drag=[e.clientX,e.clientY,walk?pitch:cam.rotation.x,walk?yaw:cam.rotation.y]
 canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
 if(!drag||look35?.id!==e.pointerId)return
 const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
 if(Math.hypot(dx,dy)>=(e.pointerType==='touch'?7:4))look35.moved=true
 if(walk){yaw=drag[3]-dx*.004*lens65.sensitivity;pitch=cl(drag[2]-dy*.004*lens65.sensitivity,-1.18,.85);return}
 cam.rotation.y=drag[3]-dx*.004;cam.rotation.x=cl(drag[2]-dy*.004,-1.54,1.54)
}
canvas.onpointerup=e=>{
 if(look35?.id!==e.pointerId)return
 const tap=drag&&!look35.moved&&!move35&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<(e.pointerType==='touch'?7:4)
 endLook35(!tap)
 if(tap){
 ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);ray.far=1200
 const hit=ray.intersectObjects([objects.Byggnader,objects.Tak,...floors],false)[0]
 $('info').hidden=true
 if(hit&&[objects.Byggnader,objects.Tak].includes(hit.object)){
 const p=hit.point; $('info').hidden=false;$('info').textContent='Hus i Hjo · '+Math.round(hit.distance)+' m bort · '+(58.3045-(p.z+320.284)/111360).toFixed(5)+'° N, '+(14.2815+(p.x+724.715)/58490).toFixed(5)+'° E'
 }}
}
canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(look35?.id===e.pointerId)endLook35(true)}
canvas.onwheel=e=>{stop();if(walk)dist=cl(dist+e.deltaY*.004,1.9,5.6);if(!walk){cam.translateZ(cl(e.deltaY,-120,120)*.12);cam.position.y=Math.max(cam.position.y,1.8+floor(cam.position.x,cam.position.z))}}
function motion(dt,now){
 if(!branch70.hidden&&(squareTour||walker.distanceTo(woodRoute70.getPointAt(0).setY(walker.y))>4))branch70.hidden=true
 if(squareTour){
 const duvanLength=activePath.getLength(),u=squareMeters/duvanLength
 const light37=activePath===southWalk37||activePath===northWalk37||activePath===fullWalk37
 const up39=activePath===return39,bath39=up39||activePath===swimPath39||activePath===walkPath39,remaining39=duvanLength-squareMeters
 const on47=activePath===through47||activePath===back47
 const arcSea89=exit94?.path===activePath?exit94:walks89.find(t=>t.path===activePath)
 const aim=arcSea89?lookSea89(arcSea89,u):activePath===rowRoute89?aimRow89(u):activePath===flowerPath88?aimFlowers88(u):activePath===glassPath87?aimGlass87(u):activePath===shoreRoute87?aimShore87(u):activePath===fieldRoute86?aimField86(u):activePath===spurRoute85?aimSpur85(u):activePath===crossRoute84?aimCross84(u):activePath===rowRoute83?aimRow83(u):activePath===turnRoute82?aimTurn82(u):activePath===greenRoute81?aimGreen81(u):activePath===meetingRoute80?aimMeeting80(u):activePath===blockRoute79?aimBlock79(u):activePath===gapRoute78?aimGap78(u):activePath===facilitiesRoute77?aimFacilities77(u):activePath===serviceRoute76?aimService76(u):activePath===rainRoute77?aimRain77(u):activePath===westRoute78?aimWest78(u):activePath===rowRoute75?aimRow75(u):activePath===woodlandRoute75?aimWoodland75(u):activePath===meadowRoute74?aimMeadow74(u):activePath===pierRoute73?aimPier73(u):activePath===campRoute73?aimCamp73(u):activePath===cabinRoute72?aimCabin72(u):activePath===bridgeRoute71?aimBridge71(u):activePath===woodRoute70?aimWood70(u):activePath===orchardRoute69?aimOrchard69(u):activePath===landingRoute69?quay12(-726.5,-126.91):activePath===headRoute68?aimHead68(u):activePath===northRoute67?aimNorth67(u):activePath===cliffRoute66?aimCliff66(u):activePath===forkRoute65?aimFork65(u):activePath===strandRoute64?gazeStrand64(u):activePath===path64?look64(u):activePath===water64?quay12(-376.04,31):activePath===factoryPath83?lookFactory83(u):activePath===routeSide98?glance98(u):activePath===walkPath98?lookChapel98(u):activePath===walkPath97?lookSj97(u):activePath===walkPath95?lookHip95(u):activePath===walkPath94?lookRed94(u):activePath===walkPath93?lookVilla93(u):activePath===walkPath90?lookBloom90(u):activePath===walkPath89?lookKiln89(u):activePath===walkPath88?look88(u):activePath===walkPath87?lookYard87(u):activePath===walkPath86?lookKop86(u):activePath===walkPath84?lookSand84(u):activePath===walkPath83?lookYard83(u):activePath===walkPath82?lookSkol82(u):activePath===walkPath81||activePath===gastPath81?lookVall81(u):activePath===walkPath80?lookDuvan80(u):activePath===walkPath79?lookDuvan79(u):activePath===walkPath77?lookDuvan77(u):activePath===walkPath76?lookBerg76(u):activePath===walkPath74?lookReps74(u):activePath===walkPath73?lookNorth73(u):activePath===walkPath72?lookYard72(u):activePath===walkPath71?lookGate71(u):activePath===walkPath70?lookGrey70(u):activePath===walkPath69?lookVilla69(u):activePath===walkPath68?lookSchool68(u):activePath===walkPath67?lookPort67(u):activePath===walkPath66?lookStrand66(u):activePath===walkPath65?lookLang65(u):activePath===walkPath64?lookLang64(u):activePath===whiteRoute63?quay12(190.46,143.217):activePath===path63?look63(u):activePath===gardenRoute62?gazeGarden62(u):activePath===path62?look62(u):activePath===portPath61?portLook61(u):activePath===branchRoute61?gazeBranch61(u):activePath===path61?look61(u):activePath===path60?look60(u):activePath===yardRoute59?gazeYard59(u):activePath===path59?look59(u):activePath===lotRoute58?gazeLot58(u):activePath===path58?look58(u):activePath===greenRoute57?gazeGreen57(u):activePath===path57?look57(u):activePath===path56?look56(u):activePath===joinRoute55?gazeJoin55(u):activePath===path55?look55(u):activePath===benchPath53?quay12(-71.4,137):activePath===sideRoute53?gazeSide53(u):activePath===routeBelle51?lookBelle51(u):activePath===tipRoute51?gazeTip51(u):activePath===mouthRoute51?gazeMouth51(u):activePath===streamRoute50?gazeStream50(u):activePath===southPath50?southPath50.getPointAt(Math.min(1,u+.101)).lerp(south39(73.73,19),T.MathUtils.smoothstep(u,.86,.98)).lerp(south39(101,8.9),.43*Math.exp(-(((u-.416)/.062)**2))):activePath===dinner49?quay12(81.97,156.4):activePath===whole48?look48(u):activePath===arrival48?arrival48.getPointAt(Math.min(1,u+.22)).lerp(quay12(87,143),.34*Math.exp(-((u-.35)**2)/.013)).lerp(quay12(97.1,121),T.MathUtils.smoothstep(u,.59,.98)):on47?activePath.getPointAt(Math.min(1,u+.17)).addScaledVector(activePath.getTangentAt(1),5*T.MathUtils.smoothstep(u,.83,.98)).lerp(quay12(97.25,activePath===through47?177:195),.55*Math.exp(-((u-.38)**2)/.013)).lerp(quay12(124,175),.37*Math.exp(-((u-.66)**2)/.009)):activePath===path46?path46.getPointAt(Math.min(1,u+.17)).lerp(quay12(80.1,205.85),T.MathUtils.smoothstep(u,.79,.99)):activePath===quay45?quay12(95.64,121.08).lerp(quay12(100.67,103.37),T.MathUtils.smoothstep(u,.18,.43)):activePath===route45?play45(0,3.8-8.5*T.MathUtils.smoothstep(u,0,.79)):activePath===route42?activePath.getPointAt(Math.min(1,u+.23)).lerp(quay12(125.25,224.35),T.MathUtils.smoothstep(u,.52,.9)):activePath===route40?activePath.getPointAt(Math.min(1,u+.17)).lerp(quay12(169.7,116.7),T.MathUtils.smoothstep(u,.59,.94)):up39?south39(73.73-5*T.MathUtils.smoothstep(u,.42,.9),8.83):bath39?(remaining39>8?activePath.getPointAt(Math.min(1,u+4/duvanLength)):south39(73.73,17.9)):light37?focus37(u):activePath===route36?quay12(13.2+5*Math.sin(Math.min(1,u)*Math.PI),local12(walker)[1]-9):activePath===steps35?quay12(-186.7,173.31):activePath===trail27?aim27(u):activePath===cross26?aim26(u):activePath===link25?aim25(u):activePath===culture25?quay12(15+24.61*T.MathUtils.smoothstep(u,0,.736),266.79+4.06*T.MathUtils.smoothstep(u,.53,.74)):activePath===market25?quay12(-81.48,319.035):activePath===quayWalk24?quay12(63.3+18.67*T.MathUtils.smoothstep(u,.53,.94),175.64-19.14*T.MathUtils.smoothstep(u,.14,.56)):activePath===climb23?terrace23(0,-4.88-1.11*Math.sin(Math.PI*u)):activePath===route23?at23(Math.min(21.26,.142+u*21.068+5.73-4.43*Math.exp(-((u-.325)**2)/.011)),0):activePath===route22?point22(53.45-7.5*Math.sin(Math.PI*Math.min(1,u*1.65)),4.27*(1-u)):activePath===skolPath21?V(-734.756,0,265.797):activePath===cross20?V(-258+11*Math.sin(u*Math.PI),0,-169+21*Math.sin(u*Math.PI)):activePath===gym18||activePath===shop44?quay12(29.18+(activePath===shop44?6.13:-6.8)*T.MathUtils.smoothstep(u,.23,.68),207.6):activePath===gate17?target17(u):activePath===arrival16?quay12(-79+19.7*T.MathUtils.smoothstep(u,0,.79),224+3.8*T.MathUtils.smoothstep(u,.4,.92)):activePath===shorePath?shoreAim15(u):activePath===swimPath?swimAim(u):activePath===villaPath?villaAim(u):activePath===avenue13?parkAim13(u):activePath===icePath?front13(Math.min(7.53,-5.412+u*19.66),.424):activePath===railPath?railGaze12(u):activePath===dockPath?quay12(4-12*Math.sin(Math.min(1,u)*2.68),-3):activePath===pierPath?pierPt(walker.x-9,1.3+6.84*Math.cos(12*u)):activePath===northPath?look10(u):activePath===cornerPath?gaze8(u):activePath===hamPath?lane7(Math.max(2,79-76*u-(u<.26?11:4.7+2.6*Math.cos(23*u))),.23):activePath===yardPath||activePath===deckRoute63?gaze63(activePath,u):V(-361+1.3*u,0,64)
 const a=Math.atan2(walker.x-aim.x,walker.z-aim.z)-yaw
 const arc88=Math.atan2(Math.sin(a),Math.cos(a)),turn88=arc88*(1-Math.exp(-3.3*dt))
 if((arcSea89===fromT92||arcSea89===northbound93[0])&&squareMeters<.001&&Math.abs(arc88)>.36){
 yaw+=T.MathUtils.clamp(turn88,-2.13*dt,2.13*dt)
 hero.root.rotation.y=yaw+Math.PI
 walkFrame(dt,now/1000,0,0,0);return}
 yaw+=activePath===flowerPath88?T.MathUtils.clamp(turn88,-1.28*dt,1.28*dt):turn88
 pitch=T.MathUtils.damp(pitch,arcSea89?(arcSea89===laneSeven97?-.078+.243*Math.exp(-((u-.54)**2)/.096):arcSea89===street96?-.088+.273*T.MathUtils.smoothstep(u,.15,.86):arcSea89===northLane95?-.12+.11*Math.exp(-((u-.657)**2)/.018):arcSea89===crossTrip94?-.122-.147*Math.exp(-((u-.411)**2)/.027):arcSea89===endTrip93?-.107-.13*Math.exp(-((u-.34)**2)/.013)+.162*Math.exp(-((u-.88)**2)/.008):arcSea89===southPier90?-.163-.26*T.MathUtils.smoothstep(u,.45,1):arcSea89===pierEntry89?-.152:-.083+.041*Math.sin(u*11)):activePath===rowRoute89?-.118+.058*Math.exp(-(((u-.506)/.163)**2))-.017*T.MathUtils.smoothstep(u,.73,.975):activePath===flowerPath88?-.049+.08*Math.sin(u*6.283):activePath===glassPath87?.057-.16*u:activePath===shoreRoute87?-.118+.058*Math.exp(-(((u-.506)/.163)**2))-.096*T.MathUtils.smoothstep(u,.73,.975):activePath===fieldRoute86?-.103-.131*Math.exp(-(((u-.622)/.23)**2)):activePath===spurRoute85?-.103-.131*Math.exp(-(((u-.622)/.23)**2)):activePath===crossRoute84?-.135+.065*Math.exp(-(((u-.593)/.263)**2)):activePath===rowRoute83?-.135+.065*Math.exp(-(((u-.593)/.263)**2)):activePath===turnRoute82?-.135+.065*Math.exp(-(((u-.593)/.263)**2)):activePath===greenRoute81?-.135+.065*Math.exp(-(((u-.593)/.263)**2)):activePath===meetingRoute80?-.121+.147*Math.exp(-(((u-.193)/.123)**2)):activePath===blockRoute79?-.126+.229*T.MathUtils.smoothstep(u,.59,.873):activePath===gapRoute78?-.126-.014*Math.exp(-(((u-.572)/ .077)**2)):activePath===facilitiesRoute77?-.126-.014*Math.exp(-(((u-.661)/.078)**2)):activePath===serviceRoute76?-.126-.014*Math.exp(-(((u-.661)/.078)**2)):activePath===rainRoute77?-.067-.18*u:activePath===westRoute78?-.073-.079*u:activePath===rowRoute75?-.12+.08*Math.sin(u*Math.PI):activePath===woodlandRoute75?-.126-.014*Math.exp(-(((u-.661)/.078)**2)):activePath===meadowRoute74?-.126-.014*Math.exp(-(((u-.661)/.078)**2)):activePath===pierRoute73?-.218+.122*T.MathUtils.smoothstep(u,.38,1):activePath===campRoute73?-.118-.031*Math.exp(-(((u-.661)/.078)**2)):activePath===cabinRoute72?-.123-.039*Math.exp(-(((u-.661)/.078)**2)):activePath===bridgeRoute71?-.142-.165*Math.exp(-(((u-.661)/.078)**2)):activePath===woodRoute70?-.092-.075*Math.exp(-(((u-.584)/.109)**2)):activePath===orchardRoute69?-.107-.075*Math.exp(-(((u-.491)/.091)**2))-.193*T.MathUtils.smoothstep(u,.91,.995):activePath===landingRoute69?-.128-.304*Math.exp(-(((u-.198)/.25)**2))+.102*T.MathUtils.smoothstep(u,.65,.942):activePath===headRoute68?-.091-.06*Math.exp(-(((u-.442)/.121)**2))-.093*Math.exp(-(((u-.579)/.119)**2)):activePath===northRoute67?-.086-.132*Math.exp(-(((u-.442)/.111)**2))-.063*Math.exp(-(((u-.725)/.139)**2)):activePath===cliffRoute66?-.09-.036*Math.exp(-(((u-.082)/.11)**2))-.158*Math.exp(-(((u-.575)/.139)**2)):activePath===forkRoute65?-.114-.123*Math.exp(-(((u-.082)/.11)**2))-.173*Math.exp(-(((u-.392)/.127)**2)):activePath===strandRoute64?-.094+.104*T.MathUtils.smoothstep(u,.545,.96):activePath===path64?-.073-.151*Math.exp(-(((u-.07)/.126)**2))-.208*Math.exp(-(((u-.578)/.13)**2)):activePath===water64?-.231+.183*T.MathUtils.smoothstep(u,.65,.95):activePath===factoryPath83?.142+.079*Math.sin(u*Math.PI):activePath===routeSide98?-.083+.155*T.MathUtils.smoothstep(u,.51,.925):activePath===walkPath98?.021+.138*T.MathUtils.smoothstep(u,.811,.998):activePath===walkPath97?.151+.133*Math.exp(-(((u-.912)/.149)**2))+.067*Math.exp(-(((u-.449)/.137)**2)):activePath===walkPath95?.075:activePath===walkPath94?.159+.141*Math.exp(-(((u-.413)/.299)**2)):activePath===walkPath93?.11+.104*Math.exp(-(((u-.68)/.192)**2)):activePath===walkPath90?.129+.112*Math.exp(-(((u-.806)/.181)**2)):activePath===walkPath89?.088+.136*Math.exp(-(((u-.826)/.172)**2)):activePath===walkPath88?.043+.043*Math.exp(-(((u-.673)/.213)**2)):activePath===walkPath87?.054+.104*Math.exp(-(((u-.584)/.11)**2)):activePath===walkPath86?.157+.225*Math.exp(-(((u-.598)/.106)**2)):activePath===walkPath84?.091+.167*T.MathUtils.smoothstep(u,.795,.975):activePath===walkPath83?.076+.083*Math.sin(u*Math.PI):activePath===walkPath82?.033+.147*T.MathUtils.smoothstep(u,.268,.474):activePath===walkPath81||activePath===gastPath81?.186-.164*T.MathUtils.smoothstep(u,.365,.592):activePath===walkPath80?.125+.056*Math.exp(-(((u-.51)/.148)**2)):activePath===walkPath79?.121:activePath===walkPath77?.184-.068*T.MathUtils.smoothstep(u,.198,.451):activePath===walkPath76?.168+.107*Math.exp(-(((u-.397)/.181)**2))-.071*T.MathUtils.smoothstep(u,.594,.869):activePath===walkPath74?.161+.137*Math.exp(-(((u-.476)/.133)**2))-.072*T.MathUtils.smoothstep(u,.801,.911):activePath===walkPath73?.132+.114*Math.exp(-(((u-.26)/.132)**2))-.173*Math.exp(-(((u-.49)/.065)**2))+.092*Math.exp(-(((u-.661)/.081)**2)):activePath===walkPath72?.021+.107*T.MathUtils.smoothstep(u,.402,.541)+.097*T.MathUtils.smoothstep(u,.837,.961):activePath===walkPath71?.082+.083*Math.exp(-(((u-.261)/.141)**2))+.127*T.MathUtils.smoothstep(u,.589,.744):activePath===walkPath70?.045+.067*Math.exp(-(((u-.499)/.141)**2))+.067*T.MathUtils.smoothstep(u,.733,.944):activePath===walkPath69?.033+.092*T.MathUtils.smoothstep(u,.344,.521)+.042*T.MathUtils.smoothstep(u,.67,.871):activePath===walkPath68?.202-.29*T.MathUtils.smoothstep(u,.135,.357)+.123*Math.exp(-(((u-.598)/.081)**2)):activePath===walkPath67?.142-.115*T.MathUtils.smoothstep(u,.291,.566)-.113*T.MathUtils.smoothstep(u,.777,.949):activePath===walkPath66?.047+.109*T.MathUtils.smoothstep(u,.72,.88):activePath===walkPath65?.056+.117*T.MathUtils.smoothstep(u,.672,.88):activePath===walkPath64?.088-.155*T.MathUtils.smoothstep(u,.433,.72)+.226*T.MathUtils.smoothstep(u,.821,.993):activePath===whiteRoute63?.045-.225*T.MathUtils.smoothstep(u,.13,.98):activePath===path63?-.066-.074*(1.-T.MathUtils.smoothstep(u,.057,.137))+.149*Math.exp(-(((u-.257)/.091)**2)):activePath===gardenRoute62?-.064+.17*T.MathUtils.smoothstep(u,.37,.904):activePath===path62?-.23-.158*T.MathUtils.smoothstep(u,.013,.072)+.31*T.MathUtils.smoothstep(u,.138,.237)+.113*Math.exp(-(((u-.562)/.119)**2)):activePath===portPath61?-.052:activePath===branchRoute61?-.062+.115*Math.exp(-(((u-.282)/.104)**2)):activePath===path61?.025-.082*T.MathUtils.smoothstep(u,.045,.194):activePath===path60?-.079+.182*T.MathUtils.smoothstep(u,.13,.54)-.32*T.MathUtils.smoothstep(u,.8,.99):activePath===yardRoute59?-.061-.049*u:activePath===path59?-.081:activePath===lotRoute58?-.106:activePath===path58?-.059:activePath===greenRoute57?-.072+.103*Math.exp(-(((u-.456)/.13)**2)):activePath===path57?-.079-.073*Math.exp(-(((u-.65)/.08)**2)):activePath===path56?-.067-.104*T.MathUtils.smoothstep(u,.74,.99):activePath===joinRoute55?-.094-.053*Math.exp(-(((u-.086)/.043)**2)):activePath===path55?-.068+.115*Math.exp(-(((u-.92)/.038)**2)):activePath===benchPath53?-.154:activePath===sideRoute53?-.123:activePath===routeBelle51?.034-.344*T.MathUtils.smoothstep(u,.78,1):activePath===tipRoute51?-.055-.132*Math.exp(-(((u-.93)/.061)**2)):activePath===mouthRoute51?-.095:activePath===streamRoute50?-.047-.108*Math.exp(-(((u-.68)/.084)**2)):activePath===southPath50?-.061-.342*T.MathUtils.smoothstep(u,.89,.978):activePath===dinner49?.055-.38*Math.exp(-(((u-.63)/.163)**2)):activePath===whole48?.012+.091*Math.exp(-(((u-.18)/.06)**2))-.206*Math.exp(-(((u-.744)/.069)**2))+.162*T.MathUtils.smoothstep(u,.81,.87)-.213*T.MathUtils.smoothstep(u,.95,1):activePath===arrival48?-.046-.104*T.MathUtils.smoothstep(u,.67,1):on47?.014+.138*Math.exp(-((u-.38)**2)/.014):activePath===path46?-.056-.19*Math.sin(Math.PI*T.MathUtils.smoothstep(u,.56,.9)):activePath===quay45?-.242+.418*T.MathUtils.smoothstep(u,.2,.4)-.215*T.MathUtils.smoothstep(u,.81,.97):activePath===route45?-.053+.062*Math.sin(u*6):activePath===route42?-.061-.173*T.MathUtils.smoothstep(u,.81,.986):activePath===route40?-.13:up39?-.125+.194*(1-T.MathUtils.smoothstep(u,.13,.69)):bath39?-.15-.425*T.MathUtils.smoothstep(remaining39,-1.2,1.1)*(1-T.MathUtils.smoothstep(remaining39,4,10)):light37?(activePath===fullWalk37&&u<.86?-.04:T.MathUtils.lerp(Math.atan2(1.31,Math.max(3,Math.hypot(aim.x-walker.x,aim.z-walker.z))),-.052,T.MathUtils.smoothstep(u,activePath===fullWalk37?.985:.8,1.05))):activePath===route36?-.135-.085*Math.sin(Math.PI*Math.min(1,u)):activePath===steps35?-.14-.11*Math.sin(Math.min(1,u)*Math.PI):activePath===trail27?-.033+.133*Math.sin(u*3.14159)-.056*T.MathUtils.smoothstep(u,.94,1):activePath===cross26?.273-.326*T.MathUtils.smoothstep(u,.0,.157)+.143*T.MathUtils.smoothstep(u,.382,.781)-.097*T.MathUtils.smoothstep(u,.82,1):activePath===link25?.025+.152*Math.exp(-((u-.823)**2)/.0029):activePath===culture25?.046+.226*Math.sin(Math.PI*Math.min(1,u*1.521))-.059*u:activePath===market25?.162-.106*u:activePath===quayWalk24?.075+.138*Math.sin(Math.PI*u)**2:activePath===climb23?.169-.304*T.MathUtils.smoothstep(u,.04,.48)+.186*T.MathUtils.smoothstep(u,.57,.99):activePath===route23?.074+.125*Math.sin(Math.PI*u):activePath===route22?.109+.109*Math.sin(Math.min(1,u)*Math.PI)-.068*u:activePath===skolPath21?.253+.101*Math.sin(Math.PI*u)-.082*u:activePath===cross20?-.081-.24*Math.sin(u*Math.PI):activePath===gym18||activePath===shop44?-.088+.172*T.MathUtils.smoothstep(u,.19,.59)-.093*T.MathUtils.smoothstep(u,.83,.98):activePath===gate17?.101-.12*T.MathUtils.smoothstep(u,.081,.172)+.051*Math.sin(u*11):activePath===arrival16?.105-.115*T.MathUtils.smoothstep(u,.62,.97):activePath===shorePath?-.051+.075*Math.sin(13*u)-.114*(1-T.MathUtils.smoothstep(u,.07,.17)):activePath===swimPath?-.028-.081*T.MathUtils.smoothstep(u,.181,.35):activePath===villaPath?.148+.064*Math.cos(12*u)-.179*T.MathUtils.smoothstep(u,.93,1):activePath===avenue13?.05+.195*Math.exp(-((u-.22)**2)/.008):activePath===icePath?.027+.058*Math.sin(Math.min(1,u)*Math.PI):activePath===railPath?.064+.088*Math.cos(12*u):activePath===dockPath?.098+.117*Math.sin(Math.PI*Math.min(1,u)):activePath===pierPath?-.162-.064*Math.cos(12*u):activePath===northPath?.064+.114*Math.sin(Math.PI*Math.min(1,u))**2:activePath===cornerPath?.048+.137*Math.max(0,1-3*u):activePath===hamPath?.105+.056*Math.cos(21*u):activePath===deckRoute63?-.066:activePath===yardPath?.14*Math.max(0,1-4*u)-.029-.139*Math.exp(-((u-.784)**2)/.001):.17-.145*u,3,dt)
 let hold48=activePath===flowerPath88&&squareMeters<.01&&Math.abs(arc88)>.68
 if(activePath===arrival48||activePath===whole48){
 const [x,z]=local12(walker)
 if(z>=153&&z<155.9)hold48=agents.some(a=>{if(a.route48!==17)return false
 const [u,v]=local12(a.curve.getPoint(a.t));return u>100.3&&v>135.89})}
 if(!hold48)squareMeters+=(up39&&u<.51?.78:bath39&&remaining39<4?.73:activePath===steps35&&u>.55?.87:1.46)*dt
 walkFrame(dt,now/1000,0,0,(squareMeters+(hold48?.19:1.5))/duvanLength)
 if((activePath===path58||activePath===lotRoute58)&&remaining39< -2.15){
 const north=activePath===path58,next=north?path59:yardRoute59
 stop();$('guided28').textContent=north?'Fortsätt till Norra långhuset':'Fortsätt längs gårdsgången'
 $('guided28').onclick=()=>{
 const p=walker.clone(),a=yaw,b=pitch
 const near=p.clone().setY(0).distanceTo(next.getPointAt(0).setY(0))<.32
 if(north)start59();else walkYard59()
 if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
 };return}
 if(activePath===path59&&remaining39< -2.15){
 stop();$('guided28').textContent='Fortsätt upp genom parken'
 $('guided28').onclick=()=>{
 const p=walker.clone(),a=yaw,b=pitch
 const near=p.clone().setY(0).distanceTo(path60.getPointAt(0).setY(0))<.32
 start60()
 if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
 };return}
 if(activePath===path60&&remaining39< -2.15){
 stop();$('guided28').textContent='Fortsätt till tennisbanorna'
 $('guided28').onclick=()=>{
 const p=walker.clone(),a=yaw,b=pitch
 const near=p.clone().setY(0).distanceTo(path61.getPointAt(0).setY(0))<.32
 start61()
 if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
 };return}
 if(activePath===path61&&remaining39< -2.15){
 stop();$('guided28').textContent='Fortsätt nerför strandtrappan'
 $('guided28').onclick=()=>{
 const p=walker.clone(),a=yaw,b=pitch
 const near=p.clone().setY(0).distanceTo(path62.getPointAt(0).setY(0))<.32
 start62()
 if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
 };return}
 if((activePath===path62||activePath===gardenRoute62)&&remaining39< -.83){
 const ring=activePath===path62
 stop();$('guided28').textContent=ring?'Fortsätt till runda stigen':'Till vita huset'
 $('guided28').onclick=()=>{
 const p=walker.clone(),a=yaw,b=pitch
 const near=p.clone().setY(0).distanceTo((ring?path63:whiteRoute63).getPointAt(0).setY(0))<.32
 if(ring)start63();else walkWhite63()
 if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
 };return}
 if(activePath===path63&&remaining39< -2.15){
 stop();$('guided28').textContent='Fortsätt över gångbron'
 $('guided28').onclick=()=>{
 const p=walker.clone(),a=yaw,b=pitch
 const near=p.clone().setY(0).distanceTo(path64.getPointAt(0).setY(0))<.32
 start64()
 if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
 };return}
 if(activePath===path64&&remaining39< -2.15){
 stop();$('guided28').textContent='Fortsätt till Gamleparken'
 lens65.fork.hidden=false
 $('guided28').onclick=()=>{
 const p=walker.clone(),a=yaw,b=pitch
 const near=p.clone().setY(0).distanceTo(forkRoute65.getPointAt(0).setY(0))<.32
 lens65.fork.hidden=true;walkFork65()
 if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
 };return}
 if(activePath===pierRoute73&&remaining39< -1.5){stop();return}
 if(activePath===rainRoute77&&remaining39< -1.5){stop();return}
 if(activePath===westRoute78&&remaining39< -1.5){stop();return}
 if(activePath===rowRoute75&&remaining39< -1.5){stop();return}
 if(arcSea89&&remaining39< -1.26){nextSea89(arcSea89);return}
 if((activePath===glassPath87||activePath===flowerPath88)&&remaining39< -1.5){nextFlowers88(activePath===flowerPath88);return} if(activePath===shoreRoute87&&remaining39< -2.15){stop();return} if(activePath===rowRoute89&&remaining39< -2.15){stop();return} if(activePath===fieldRoute86&&remaining39< -2.15){stop();return} if(activePath===spurRoute85&&remaining39< -2.15){stop();return}
 if(activePath===crossRoute84&&remaining39< -2.15){
   stop();$('guided28').textContent='Fortsätt till stigen'
   $('guided28').onclick=()=>{
      const p=walker.clone(),a=yaw,b=pitch
      const near=p.clone().setY(0).distanceTo(spurRoute85.getPointAt(0).setY(0))<.32
      walkSpur85()
      if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
   }
   return
 }
 if(activePath===rowRoute83&&remaining39< -2.15){
   stop();$('guided28').textContent='Fortsätt till fyrvägskorsningen'
   $('guided28').onclick=()=>{
      const p=walker.clone(),a=yaw,b=pitch
      const near=p.clone().setY(0).distanceTo(crossRoute84.getPointAt(0).setY(0))<.32
      walkCross84()
      if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
   }
   return
 } if(activePath===turnRoute82&&remaining39< -2.15){stop();return}
 if(activePath===greenRoute81&&remaining39< -2.15){
  stop();$('guided28').textContent='Fortsätt längs stugvägen'
  $('guided28').onclick=()=>{
    const p=walker.clone(),a=yaw,b=pitch
    const near=p.clone().setY(0).distanceTo(turnRoute82.getPointAt(0).setY(0))<.32
    walkTurn82()
    if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
  }
  return
 }
 if(activePath===meetingRoute80&&remaining39< -2.15){
  stop();$('guided28').textContent='Fortsätt till grässtråket'
  $('guided28').onclick=()=>{
    const p=walker.clone(),a=yaw,b=pitch
    const near=p.clone().setY(0).distanceTo(greenRoute81.getPointAt(0).setY(0))<.32
    walkGreen81()
    if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
  }
  return
 }
 if(activePath===blockRoute79&&remaining39< -2.15){
  stop();$('guided28').textContent='Fortsätt till samlingslokal E'
  $('guided28').onclick=()=>{
    const p=walker.clone(),a=yaw,b=pitch
    const near=p.clone().setY(0).distanceTo(meetingRoute80.getPointAt(0).setY(0))<.32
    walkMeeting80()
    if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
  }
  return
 }
 if(activePath===gapRoute78&&remaining39< -2.15){
  stop();$('guided28').textContent='Fortsätt till servicehus D'
  $('guided28').onclick=()=>{
    const p=walker.clone(),a=yaw,b=pitch
    const near=p.clone().setY(0).distanceTo(blockRoute79.getPointAt(0).setY(0))<.32
    walkBlock79()
    if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
  }
  return
 }
 if(activePath===facilitiesRoute77&&remaining39< -2.15){
  stop();$('guided28').textContent='Fortsätt genom häckpassagen'
  $('guided28').onclick=()=>{
    const p=walker.clone(),a=yaw,b=pitch
    const near=p.clone().setY(0).distanceTo(gapRoute78.getPointAt(0).setY(0))<.32
    walkGap78()
    if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
  }
  return
 }
 if(activePath===serviceRoute76&&remaining39< -2.15){
  stop();$('guided28').textContent='Fortsätt till servicehus F'
  $('guided28').onclick=()=>{
    const p=walker.clone(),a=yaw,b=pitch
    const near=p.clone().setY(0).distanceTo(facilitiesRoute77.getPointAt(0).setY(0))<.32
    walkFacilities77()
    if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
  }
  return
 }
 if(activePath===woodlandRoute75&&remaining39< -2.15){
  stop();$('guided28').textContent='Fortsätt till servicevägen'
  $('guided28').onclick=()=>{
    const p=walker.clone(),a=yaw,b=pitch
    const near=p.clone().setY(0).distanceTo(serviceRoute76.getPointAt(0).setY(0))<.32
    walkService76()
    if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
  }
  return
 }
 if(activePath===meadowRoute74&&remaining39< -2.15){
  stop();$('guided28').textContent='Fortsätt till skogskanten'
  $('guided28').onclick=()=>{
    const p=walker.clone(),a=yaw,b=pitch
    const near=p.clone().setY(0).distanceTo(woodlandRoute75.getPointAt(0).setY(0))<.32
    walkWoodland75()
    if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
  }
  return
 }
 if(activePath===campRoute73&&remaining39< -2.15){
  stop();$('guided28').textContent='Fortsätt till campingängen'
  $('guided28').onclick=()=>{
    const p=walker.clone(),a=yaw,b=pitch
    const near=p.clone().setY(0).distanceTo(meadowRoute74.getPointAt(0).setY(0))<.32
    walkMeadow74()
    if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
  }
  return
 }
 if(activePath===cabinRoute72&&remaining39< -2.15){
  stop();$('guided28').textContent='Fortsätt längs campingen'
  $('guided28').onclick=()=>{
    const p=walker.clone(),a=yaw,b=pitch
    const near=p.clone().setY(0).distanceTo(campRoute73.getPointAt(0).setY(0))<.32
    walkCamp73()
    if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
  }
  return
 }
 if(activePath===bridgeRoute71&&remaining39< -2.15){
  stop();$('guided28').textContent='Fortsätt till strandstugorna'
  $('guided28').onclick=()=>{
    const p=walker.clone(),a=yaw,b=pitch
    const near=p.clone().setY(0).distanceTo(cabinRoute72.getPointAt(0).setY(0))<.32
    walkCabin72()
    if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
  }
  return
 }
 if(activePath===woodRoute70&&remaining39< -2.15){
  stop();$('guided28').textContent='Fortsätt över bäckbron'
  $('guided28').onclick=()=>{
    const p=walker.clone(),a=yaw,b=pitch
    const near=p.clone().setY(0).distanceTo(bridgeRoute71.getPointAt(0).setY(0))<.32
    walkBridge71()
    if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
  }
  return
 }
 if(activePath===landingRoute69&&remaining39< -2.15){stop();return}
 if((activePath===headRoute68||activePath===orchardRoute69)&&remaining39< -2.15){
  const down=activePath===orchardRoute69,next=down?landingRoute69:orchardRoute69
  stop();if(down)branch70.hidden=false;$('guided28').textContent=down?'Gå ut på bryggan':'Fortsätt längs trädraden'
  $('guided28').onclick=()=>{
   const p=walker.clone(),a=yaw,b=pitch
   const near=p.clone().setY(0).distanceTo(next.getPointAt(0).setY(0))<.32
   branch70.hidden=true;if(down)walkLanding69();else walkOrchard69()
   if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
  }
  return
 }
 if(activePath===northRoute67&&remaining39< -2.15){stop();$('guided28').textContent='Fortsätt längs strandstigen';$('guided28').onclick=()=>{const p=walker.clone(),a=yaw,b=pitch;const near=p.clone().setY(0).distanceTo(headRoute68.getPointAt(0).setY(0))<.32;walkHead68();if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}};return}
 if(activePath===cliffRoute66&&remaining39< -2.15){stop();$('guided28').textContent='Fortsätt till bäckbron';$('guided28').onclick=()=>{const p=walker.clone(),a=yaw,b=pitch;const near=p.clone().setY(0).distanceTo(northRoute67.getPointAt(0).setY(0))<.32;walkNorth67();if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}};return}
 if(activePath===forkRoute65&&remaining39< -2.15){stop();$('guided28').textContent='Fortsätt längs branten';$('guided28').onclick=()=>{const p=walker.clone(),a=yaw,b=pitch;const near=p.clone().setY(0).distanceTo(cliffRoute66.getPointAt(0).setY(0))<.32;walkCliff66();if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}};return}
 if(remaining39< -1.27&&(activePath===walkPath81||activePath===gastPath81||activePath===walkPath82||activePath===walkPath83)){
 const link=activePath===walkPath83?[factoryPath83,pastFactory83,'Gå längs fabriken']:activePath===walkPath82?[walkPath83,walkYard83,'Fortsätt till fabriken']:[walkPath82,walkSkol82,'Fortsätt till Skolgatan']
 stop()
 const b=$('guided28'),[next,go,label]=link
 b.textContent=label
 b.onclick=()=>{
 const p=walker.clone(),a=yaw,c=pitch,near=p.clone().setY(0).distanceTo(next.getPointAt(0).setY(0))<.42
 go()
 if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=c;hero.root.rotation.y=a+Math.PI}
 }
 return
 }
 if((activePath===factoryPath83||activePath===routeSide98||activePath===walkPath98||activePath===walkPath97||activePath===walkPath95||activePath===walkPath94||activePath===walkPath93||activePath===walkPath90||activePath===walkPath89||activePath===walkPath88||activePath===walkPath87||activePath===walkPath86||activePath===walkPath84||activePath===walkPath83||activePath===walkPath82||activePath===walkPath81||activePath===gastPath81||activePath===walkPath80||activePath===walkPath79||activePath===walkPath77||activePath===walkPath76||activePath===walkPath74||activePath===walkPath73||activePath===walkPath72||activePath===walkPath71||activePath===walkPath70||activePath===walkPath69||activePath===walkPath68||activePath===walkPath67||activePath===walkPath66||activePath===walkPath65||activePath===walkPath64||activePath===water64)&&remaining39< -1.27){stop();return}
 if(activePath===path57&&remaining39< -2.55){
 stop();$('guided28').textContent='Fortsätt längs stranden';$('guided28').onclick=()=>{
 const p=walker.clone(),a=yaw,b=pitch
 const near=p.clone().setY(0).distanceTo(path58.getPointAt(0).setY(0))<.32
 start58()
 if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
 };return}
 if(activePath===path56&&remaining39< -2.35){
 stop();$('guided28').textContent='Fortsätt till Strandbadet';$('guided28').onclick=()=>{
 const p=walker.clone(),a=yaw,b=pitch
 const near=p.clone().setY(0).distanceTo(path57.getPointAt(0).setY(0))<.32
 start57()
 if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}
 };return}
 if(activePath===path55&&remaining39< -1.35){
 stop();$('guided28').textContent='Fortsätt till bassängen';$('guided28').onclick=()=>{
 const p=walker.clone(),a=yaw,b=pitch
 const near=p.clone().setY(0).distanceTo(path56.getPointAt(0).setY(0))<.32
 start56()
 if(near){
 walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI
 }
 };return}
 if(activePath===sideRoute53&&remaining39< -2.15){
 stop();$('guided28').textContent='Fortsätt till Norrbro';$('guided28').onclick=walkJoin55;return}
 if(activePath===branchRoute61&&remaining39< -2.15){
 stop();$('guided28').textContent='Fortsätt längs sidogången'
 $('guided28').onclick=()=>{
 const p=walker.clone(),a=yaw,b=pitch
 const near=p.clone().setY(0).distanceTo(gardenRoute62.getPointAt(0).setY(0))<.32
 walkGarden62()
 if(near){walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI}}
 return}
 if((activePath===strandRoute64||activePath===whiteRoute63||activePath===gardenRoute62||activePath===portPath61||activePath===branchRoute61||activePath===yardRoute59||activePath===lotRoute58||activePath===greenRoute57||activePath===joinRoute55||activePath===tipRoute51||activePath===mouthRoute51)&&remaining39< -2.15){stop();return}
 if(activePath===southPath50&&remaining39<-.91){
 stop();$('guided28').textContent='Ner till vattnet';$('guided28').onclick=descend50;return}
 if(bath39&&!up39&&remaining39< -1.42){$('guided28').textContent='Upp på piren';$('guided28').onclick=climb39}
 if(bath39?remaining39< -1.42:(activePath===villaPath&&u>1&&walker.distanceToSquared(quay12(-186.66,171.97).setY(walker.y))<.0025)||u>=(activePath===dinner49?1.49:activePath===steps35?1.31:activePath===yardPath?1.04:1.12))stop()
 return
 }
 if(tour){
 let t=(now-started)*.001
 if(t>34){stop();place(3);return}
 if(t<18){cam.position.set(205-t*7.7,49-t*2.35,78-t*5);cam.lookAt(-80,2,-78);return}
 if(index!==2){place(2);walker.copy(stroll.getPointAt(.29));walker.y=floor(walker.x,walker.z)};walkFrame(dt,now/1000,0,0,Math.max(.001,t-18));return
 }
 const forward=cl((keys.KeyW||keys.ArrowUp||0)-(keys.KeyS||keys.ArrowDown||0)+forwardTouch35+Number(held35),-1,1)
 const right=cl((keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0)+rightTouch35,-1,1)
 if(walk){
 if(chair94){
 if(forward||right){advance94=false;sitting89=false}
 updateChair94(dt)
 if(chair94){walkFrame(dt,now/1000,0,0,0);return}}
 walkFrame(dt,now/1000,forward,right,0);return}
 const p=cam.position,v=V(right,0,-forward).applyAxisAngle(V(0,1,0),cam.rotation.y).normalize().multiplyScalar(Math.min(1,Math.hypot(right,forward))*dt*(walk?3:40)*(keys.ShiftLeft?2.8:1))
 if(!walk&&(v.lengthSq()||keys.KeyE||keys.KeyQ||p.y<1.7)){p.add(v);p.y+=dt*28*((keys.KeyE||0)-(keys.KeyQ||0));p.y=cl(p.y,Math.max(1.7,floor(p.x,p.z)+1.7),580);const k=Math.max(1,Math.hypot(p.x,p.z)/2280);p.x/=k;p.z/=k}
}
const names=['Sol','Mulet','Regn','Dimma','Snö','Åska','Växlande']
function manual(){request++;live=false;$('live').classList.remove('on');$('live').textContent='Prognos'}
function setWeather(i){weather=i;Array.from($('weather').children).forEach((e,j)=>e.classList.toggle('on',i===j))}
names.forEach((name,i)=>button($('weather'),name,()=>{manual();setWeather(i);$('wind').value=[3,5,7,1,3,13,7][i];$('season').selectedIndex=i===4?2:0;update()}))
for(const id of ['time','wind','bearing38','season','style','ripple','mirror','tint'])$(id).oninput=()=>{if(['time','season','wind','bearing38'].includes(id))manual();update()}
let raw,request=0
async function getWeather(){
 const id=++request;$('live').textContent='Hämtar …'
 try{
 let d=await weather29();if(!d){const res=await fetch('https://api.open-meteo.com/v1/forecast?latitude=58.303&longitude=14.2895&wind_speed_unit=ms&current=temperature_2m,wind_speed_10m,wind_direction_10m,cloud_cover,weather_code,precipitation,snowfall',{signal:AbortSignal.timeout(8500)})
 d=(await res.json()).current;}if(!d||id!==request)throw Error()
 raw=d;live=true;$('live').classList.add('on');$('live').textContent='Prognos'
 const code=d.weather_code
 setWeather(code>=95?5:d.snowfall>0||[71,73,75,77,85,86].includes(code)?4:d.precipitation>0?2:[45,48].includes(code)?3:d.cloud_cover>60?1:0)
 $('wind').value=d.wind_speed_10m;$('season').selectedIndex=[2,2,3,3,3,0,0,0,1,1,1,2][new Date().getMonth()]
 update()
 }catch{if(id===request){manual();$('live').textContent='Offline · försök igen';update()}}
}
$('live').onclick=()=>{if(live){manual();update()}else getWeather()}
setInterval(()=>{if(live)getWeather()},900000)
setInterval(()=>{if(live)update()},60000)
function update(){
 const season=$('season').selectedIndex,style=$('style').selectedIndex
 const date=new Date()
 if(live){const parts=date.toLocaleTimeString('sv-SE',{timeZone:'Europe/Stockholm'}).split(':');$('time').value=+parts[0]*60+ +parts[1]}
 const min=+$('time').value,clock=String(Math.floor(min/60)).padStart(2,'0')+':'+String(min%60).padStart(2,'0')
 if(!live)date.setTime(Date.UTC(2026,[5,9,0,3][season],15,season===2? -1:-2,min))
 const pos=getPosition(date,58.303,14.2895),alt=pos.altitude*Math.PI/180,az=pos.azimuth*Math.PI/180
 dir.set(Math.sin(az)*Math.cos(alt),Math.sin(alt),-Math.cos(az)*Math.cos(alt))
 const day=U.day.value=T.MathUtils.smoothstep(alt,-.16,.16)*.965+.035,warm=U.warm.value=1-T.MathUtils.smoothstep(alt,.02,.56)
 cloud=U.cloud.value=live?raw.cloud_cover/100:[.1,.94,.98,.79,.92,1,.46][weather]
 wind=U.breeze.value=live?raw.wind_speed_10m:+$('wind').value
 temp=live?raw.temperature_2m:Math.round([17,8,-4,10][season]+Math.sin(alt)*9-cloud*4)
 const from38=live&&Number.isFinite(raw.wind_direction_10m)?Math.round(raw.wind_direction_10m)%360:+$('bearing38').value
 $('bearing38').value=from38
 $('compass38').value=['N','NO','Ö','SO','S','SV','V','NV'][Math.round(from38/45)%8]+' · '+from38+'°'
 U.bearing.value=(from38+90)*Math.PI/180
 U.rain.value=+(weather===2||weather===5)
 U.snow.value=weather===4?.93:season===2&&!live?.63:0
 U.ice.value=!live&&temp<-5?.38:0
 U.wet.value=U.rain.value
 objects.Vagar.material.roughness=U.rain.value?.13:.88
 objects.Trad.material.color.set([0xffffff,0xff9638,0xb7c4c6,0xeaff9b][season]);cold66(live?[11,0,1,2].includes(date.getMonth()):season===2)
 $('hour').value=clock;$('speed').value=wind.toFixed(1)+' m/s'
 $('status').textContent=(live?(raw.source||'Open-Meteo'):'Demo')+'  ·  '+clock+'  ·  '+temp+' °C  ·  '+names[weather]+'  ·  '+wind.toFixed(1)+' m/s'
 hemi.intensity=(.16+day*(1.10-cloud*.29))*(style===2?1.32:1)
 hemi.color.set(0xcce7ff).lerp(C(0xffcfb2),warm*.32)
 sun.color.set(0xfff4df).lerp(C(0xff9951),warm*.85)
 sun.intensity=cl(alt*16,0,1)*(1-cloud*.94)*3.1
 skyTime58(date,cloud,weather);water.userData.refresh58=true
 sun.position.copy(dir).multiplyScalar(700).add(sun.target.position)
 w.sunColor.value.copy(sun.color).multiplyScalar(sun.intensity*.46)
 w.sunDirection.value.copy(dir);w.strength.value=$('ripple').value/100;w.refl.value=$('mirror').value/100;w.waterColor.value.set($('tint').value)
 scene.fog.color.set(0x10213b).lerp(C(0xc3deee).lerp(C(0xffc7a2),warm*.74).lerp(C(0x9caab2),cloud),day)
 scene.fog.density=weather===3?.013:weather===4?.005:U.rain.value?.004:style===1?.0023:.00152
 r.toneMappingExposure=[.94,.89,1.12][style];canvas.style.filter=['none','contrast(1.13) saturate(.9)','saturate(1.32) brightness(1.06)'][style]
 r.shadowMap.needsUpdate=true
}
setWeather(0);place(choice28==='gavel98'?side98:choice28==='atta98'?villaEight98:squareChoice97>=0?firstSquare97+squareChoice97:choice28==='fisk96'?street96.id:choice28==='sju97'?laneSeven97.id:choice28==='nio96'?villaStop96:choice28==='jonkoping95'?northLane95.id:choice28==='overgang94'?crossTrip94.id:choice28==='norr93'?northbound93[0].id:choice28==='strand93'?endTrip93.id:choice28==='strandstart'?fromLong90.id:choice28==='vinter92'?pierEntry89.id:choice28==='retur92'?fromT92.id:choice28==='temp91'?thermTrip91.id:choice28==='bad90'?southPier90.id:choice28==='bank94'?seatView89.id:choice28==='folk95'?seatView89.id:choice28==='sitt89'?seatView89.id:choice28==='banken89'?longSeat89.id:choice28==='brygga89'?pierEntry89.id:choice28==='strand89'?beachNorth89.id:choice28==='soder89'?southSeat89.id:choice28==='buss89'?busIndex89:choice28==='strandrad'?rowIndex89:choice28==='blomster88'?flowerIndex88:choice28==='horn87'?glassIndex87:choice28==='strandglanta'?shoreIndex87:choice28==='angsstig'?fieldIndex86:choice28==='campingstig'?spurIndex85:choice28==='campingkors'?crossIndex84:choice28==='parasoll'?rowIndex83:choice28==='stugvag'?turnIndex82:choice28==='grasstrak'?greenIndex81:choice28==='samlingslokal'?meetingIndex80:choice28==='servicehusd'?blockIndex79:choice28==='sjogang'?westIndex78:choice28==='hackpassage'?gapIndex78:choice28==='tak77'?rainIndex77:choice28==='servicehusf'?facilitiesIndex77:choice28==='servicevag'?serviceIndex76:choice28==='bodrad'?rowIndex75:choice28==='skogskant'?woodlandIndex75:choice28==='norrangen'?meadowIndex74:choice28==='hss73'?pierIndex73:choice28==='campingplan'?campIndex73:choice28==='strandstugor'?cabinIndex72:choice28==='backbron'?bridgeIndex71:choice28==='skogsrand'?woodIndex70:choice28==='fruktlund'?orchardIndex69:choice28==='norrbrygga'?landingIndex69:choice28==='norrkant'?headIndex68:choice28==='norrstig'?northIndex67:choice28==='branten'?cliffIndex66:choice28==='gamleparken'?forkIndex65:choice28==='sand64'?strandIndex64:choice28==='bryggan'?pierIndex64:choice28==='bryggdack'?jettyIndex64:choice28==='vitahuset63'?whiteIndex63:choice28==='rundeln'?ringIndex63:choice28==='sidogang62'?gardenIndex62:choice28==='trappan'?stairIndex62:choice28==='gardsgang61'?branchIndex61:choice28==='tennis'?tennisIndex61:choice28==='gardshus60'?facadeIndex60:choice28==='parkstig'?northIndex60:choice28==='gard59'?yardIndex59:choice28==='norrhytt'?hutIndex59:choice28==='aplan58'?lotIndex58:choice28==='hytter'?hutIndex58:choice28==='emil59'?emil59:choice28==='forsman60'?forsmans60:choice28==='valv58'?arch58:choice28==='fabrik83'?factoryIndex83:choice28==='blomfoto90'?photoBloom90:choice28==='kapell98'?chapelIndex98:choice28==='sj97'?sjIndex97:choice28==='hip95'?hipIndex95:choice28==='panel94'?redIndex94:['villa93','villa96'].includes(choice28)?villaIndex93:choice28==='blom90'?bloomIndex90:choice28==='kakel89'?kilnIndex89:choice28==='panel88'?cottage88:choice28==='gard87'?yardIndex87:choice28==='koppar86'?kopIndex86:choice28==='sand84'?sandIndex84:choice28==='vall83'?yardIndex83:choice28==='skol82'?skolIndex82:choice28==='vall81'?vallIndex81:choice28==='gast81'?gastIndex81:choice28==='duvan80'?duvanIndex80:choice28==='duvan79'?duvanIndex79:choice28==='duvan77'?duvanIndex77:choice28==='berg76'?bergIndex76:choice28==='reps74'?repsIndex74:choice28==='stors73'?northIndex73:choice28==='bred72'?yardIndex72:choice28==='tull71'?gateIndex71:choice28==='gard70'?greyIndex70:choice28==='villa69'?villaIndex69:choice28==='skol68'?schoolIndex68:choice28==='port67'?portIndex67:choice28==='strand66'?strandIndex66:choice28==='lang65'?langIndex65:choice28==='lang64'?langIndex64:choice28==='elsas63'?8:choice28==='kihlberg62'?7:choice28==='amanda61'?amanda61:choice28==='agront'?greenIndex57:choice28==='strandgang'?beachIndex57:choice28==='langan56'?langan56:choice28==='bassang'?poolIndex56:choice28==='abro55'?joinIndex55:choice28==='badstig'?bathIndex55:choice28==='lind53'?lind53:choice28==='aakant'?sideIndex53:choice28==='kanslagang'?72:choice28==='parkschack'?indexBelle51:choice28==='kvall51'?80:choice28==='skylt51'?81:choice28==='middag51'?78:choice28==='pirspets'?tipIndex51:choice28==='mynning51'?mouthIndex51:choice28==='astig'?indexStream50:choice28==='norr50'?bridgeIndex50:choice28==='tull50'?11:choice28==='royal50'?10:choice28==='sodrapiren'?launch50:choice28==='helahamnen'?fullIndex48:choice28==='hamnplan'?dockWalk48:choice28==='bodpark'?dockWalk48+1:choice28==='infart'?dockWalk48+2:choice28==='parkgang'?avenue47:choice28==='parksida'?avenue47+1:choice28==='motbron'?avenue47+2:choice28==='blomster'?80:choice28==='yta'?81:choice28==='vagen46'?79:choice28==='batramp'?launch45:choice28==='kran'?launch45+1:choice28==='lyftkaj'?launch45+5:choice28==='lekpark'?playIndex45:choice28==='skepp'?playIndex45+1:choice28==='aran'?norr42+9:choice28==='ica43'?norr42+8:choice28==='elins'?norr42+6:choice28==='bryggan'?norr42+3:choice28==='norrbro'?norr42+2:choice28==='gula'?norr42:choice28==='utlopp'?estuary40:choice28==='badtrappa'?swim39:choice28==='vagor'?lakeSpot38:choice28==='fyr'?south37:choice28==='norrfyr'?south37+1:choice28==='gastkaj'?guest36:choice28==='trappa'?stair35:choice28==='ramp'?28:choice28==='hytter'?29:location.hash==='#entre'?33:location.hash==='#park'?34:location.hash==='#hotel'?32:location.hash==='#gata17'?35:location.hash==='#gate'?36:location.hash==='#hamn'?15:location.hash==='#gym'?38:location.hash==='#system'?40:location.hash==='#torget'?9:location.hash==='#mynning'?45:location.hash==='#norrbro'?44:location.hash==='#an'?43:location.hash==='#central'?52:location.hash==='#folk'?50:location.hash==='#norr'?63:location.hash==='#estrid'?59:location.hash==='#stila'?67:location.hash==='#kansla'?68:location.hash==='#rohsska'?71:location.hash==='#terrass'?72:location.hash==='#guldkanten'?77:['#castello','#hamnkrogen'].includes(location.hash)?78:location.hash==='#vagen'?79:location.hash==='#vag24'?76:location.hash==='#ica'?89:location.hash==='#kultur'?85:location.hash==='#parkbio'?86:location.hash==='#pedagogien'?84:location.hash==='#vasa'?98:location.hash==='#refug'?94:location.hash==='#bellevue26'?93:location.hash==='#parken27'?108:location.hash==='#luckan'?107:location.hash==='#villa26'?101:choice28==='grillen'?105:(Object.hasOwn(groups28,choice28)?groups28[choice28]:first28));update()
if(choice28==='villa96'){
 manual();$('time').value=620;setWeather(0);update();if(!fp)changeView()
 const p=quay12(614.062,187.665),q=quay12(614.68,210.47)
 p.y=floor(p.x,p.z);cam.position.copy(p);cam.lookAt(q.x,p.y,q.z);resetWalk();pitch=.109}
if(choice28==='folk95'){manual();$('time').value=967;setWeather(0);update();if(!fp)changeView()}
if(choice28==='bank94'){
 manual();$('time').value=991;setWeather(0);update()
 if(fp)changeView();beginSeat94();chair94.offset=-1.05}
if(choice28==='vinter92'){
 manual();$('season').selectedIndex=2;$('time').value=615;setWeather(0);update()
}
if(choice28==='kanslagang'){
 const p=climb23.getPointAt(0),to=terrace23(0,-4.88)
 cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(to.x,cam.position.y,to.z);resetWalk();pitch=.198
}
if(location.hash==='#promenad'||location.hash==='#trappa'&&fp)changeView()
if(location.hash==='#gata'){
 place(31)
}







window.addEventListener('keydown',e=>{if(ignore35(e)&&e.code!=='Escape')return;if(e.code==='KeyH'&&!e.repeat)document.body.classList.toggle('clean');if(e.code==='Escape')document.body.classList.remove('clean')})

const levelBtn18=$('level18')
let cursor18=null,compare18=false
function levelUpdate18(){
 levelBtn18.hidden=!walk
 if(!walk)return
 const x=walker.x+512,z=walker.z+512
 if(!cursor18||x<0||x>=1024||z<0||z>=1024){
 levelBtn18.textContent='Gångyta '+(walker.y+88.74).toFixed(1).replace('.',',')+' m';return}
 const a=Math.floor(x),b=Math.floor(z),i=a+1025*b,t=x-a,s=z-b
 const raw=.01*((1-s)*((1-t)*cursor18[i]+t*cursor18[i+1])+s*((1-t)*cursor18[i+1025]+t*cursor18[i+1026]))
 const dec=x=>x.toFixed(1).replace('.',',')
 const label=compare18?'Mark '+dec(raw)+' · Gångyta '+dec(walker.y+88.74)+' m':'↥ '+dec(raw)+' m'
 if(levelBtn18.textContent!==label)levelBtn18.textContent=label
}
levelBtn18.onclick=()=>{compare18=!compare18;levelUpdate18()}
rh18file('cursor').then(b=>{cursor18=new Uint16Array(b);levelUpdate18()})
setInterval(levelUpdate18,350)


if(choice28==='fyr'||choice28==='norrfyr'){manual();$('time').value=1360;update()}

function showEvening51(rain){
 manual();$('season').selectedIndex=1;$('time').value=1145;setWeather(rain?2:0);update()
}
$('dawn58').onclick=()=>{
 manual();$('season').selectedIndex=0;$('time').value=270;$('wind').value=8;$('bearing38').value=104;setWeather(6);update()
}
$('evening51').onclick=()=>showEvening51(false)
$('rain51').onclick=()=>showEvening51(true)
if(['kvall51','skylt51','middag51'].includes(choice28))showEvening51(choice28==='skylt51')
if(choice28==='moln58'||choice28==='gryning58'){
 manual();place(swim39);$('time').value=choice28==='gryning58'?270:985
 $('wind').value=8;$('bearing38').value=104;setWeather(6);update()
 const p=south39(73.72,10.72),q=south39(73.73,18)
 cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);if(choice28==='gryning58')cam.lookAt(p.x+dir.x,cam.position.y,p.z+dir.z)
 else cam.lookAt(q.x,cam.position.y,q.z)
 resetWalk();pitch=.058
}
if(choice28==='vagor'){manual();$('time').value=1050;$('wind').value=12;$('bearing38').value=117;update()}

function fromDoor60(){
 const a=yaw,b=pitch,p=walker.clone()
 walkYard59()
 let closest=Infinity,t=0
 for(let j=0;j<=250;j++){
 const d=yardRoute59.getPointAt(j/250).setY(p.y).distanceToSquared(p)
 if(d<closest){closest=d;t=j/250}
 }
 if(closest<1.6){
 squareMeters=t*yardRoute59.getLength()
 walker.copy(p);eye35=p.y;yaw=a;pitch=b;hero.root.rotation.y=a+Math.PI
 }
}

if(choice28==='var66'||choice28==='vinter66'){
 manual();place(cliffIndex66);$('season').selectedIndex=choice28==='var66'?3:2
 $('time').value=760;setWeather(0);update()
}

if(choice28==='spar67'){
 manual();place(northIndex67);$('season').selectedIndex=2
 $('time').value=760;setWeather(0);update()
 if(fp)changeView()
}

if(choice28==='lyktor67'){
 manual();place(northIndex67);$('season').selectedIndex=2
 $('time').value=961;setWeather(0);update()
 const p=quay12(-530.39,6.39),q=quay12(-535,.1)
 cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(q.x,cam.position.y-.81,q.z)
 resetWalk();pitch=-.14
 $('guided28').onclick=()=>{
 const p=walker.clone(),a=yaw,b=pitch
 walkNorth67()
 let best=Infinity,at=0
 for(let j=0;j<=500;j++){const v=northRoute67.getPointAt(j/500);v.y=p.y
 const d=v.distanceToSquared(p);if(d<best){best=d;at=j/500}}
 if(best<1.6){squareMeters=at*northRoute67.getLength();walker.copy(p);eye35=p.y;yaw=a;pitch=b}
 }
}

if(choice28==='parkvinter68'||choice28==='parkkvall68'){
 manual();place(headIndex68);$('season').selectedIndex=2
 $('time').value=choice28==='parkvinter68'?740:958;setWeather(0);update()
 if(fp)changeView()
}

if(choice28==='skolbryggan'){
 manual();place(schoolIndex68);$('season').selectedIndex=0
 $('time').value=1085;setWeather(0);update()
 const p=quay12(455.72,144.95),q=quay12(454.35,131.55)
 cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(q.x,cam.position.y-.81,q.z)
 resetWalk();pitch=-.19
 $('guided28').onclick=()=>{
 const p=walker.clone(),a=yaw,b=pitch
 school68()
 let best=Infinity,at=0
 for(let j=0;j<=500;j++){const v=walkPath68.getPointAt(j/500);v.y=p.y
 const d=v.distanceToSquared(p);if(d<best){best=d;at=j/500}}
 if(best<1.6){squareMeters=at*walkPath68.getLength();walker.copy(p);eye35=p.y;yaw=a;pitch=b}
 }
}


if(choice28==='tak77'){manual();$('time').value=991;setWeather(2);memory=1;update()}
