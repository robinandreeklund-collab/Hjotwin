
 // Fascia, painted sashes, recessed panes and contrasting muntins are separate surfaces.
 function face(side){
 const at=(u,t)=>[[u,-t],[-t,D-u],[W-u,D+t],[W,u]][side]
 return (c,u,y,t,w,h,d,k='frame')=>{
 const [x,z]=at(u,t)
 cub(k,c,side===3?x+t:x,y,z,side%2?d:w,h,side%2?w:d)}
 }
 function sash(side,u,y,w,h,t=0,mode=0){
 const o=face(side),mini=mode===1
 const a=mini?.049:.107
 o(0x5f564a,u,y,t+.014,w+.08,h+.093,.043)
 o(trim,u,y,t+.042,w,h,.074)
 o(dark,u,y,t+.079,w-a*1.6,h-a*1.7,.032)
 o(0x627776,u,y,t+.099,w-a*2.35,h-a*2.23,.019,'glass')
 for(const s of [-1,1]){
 o(ivory,u+s*(w-a*.58)/2,y,t+.079,a*.64,h-.019,.095)
 o(trim,u,y+s*(h-a*.56)/2,t+.084,w-.03,a*.58,.088)
 o(ivory,u+s*(w*.5-a),y,t+.114,.032,h-a*1.8,.044)
 }
 o(trim,u,y,t+.132,.049,h-a*1.47,.05)
 if(!mini)for(const d of mode===2?[.16]:[-.144,.144])o(ivory,u,y+h*d,t+.132,w-a*1.89,.034,.039)
 o(0xada795,u,y-h*.5-.041,t+.131,w+.171,.071,.213)
 o(trim,u,y+h*.5+.02,t+.097,w+.197,.076,.133)
 }
 for(const side of [0,2]){
 for(const u of [1.73,8.24]){sash(side,u,5.64,1.71,1.734);sash(side,u,3.682,.89,.408,0,1)}
 if(side===2)sash(side,4.997,5.64,1.52,1.73)}
 for(const side of [1,3]){
 for(const u of [2.28,6.53]){
 sash(side,u,5.653,1.49,1.739)
 sash(side,u,3.678,.812,.419,0,1)}
 for(const u of [3.19,5.61])sash(side,u,8.543,1.19,1.575,0,2)
 const o=face(side)
 o(trim,4.405,7.089,.066,8.92,.124,.141)
 o(trim,4.405,9.875,.194,5.73,.107,.452)
 }
 // FID 3434, covered bay, plus the deeper white projection visible in the orthophoto.
 const centre=4.775
 cub('wall',wall,centre,8.33,.945,2.139,2.454,1.86)
 box(trim,centre,9.612,.856,2.36,.171,2.121)
 box(slate,centre,9.728,.858,2.417,.072,2.167)
 sash(0,centre,8.419,1.681,2.114,-.01,2)
 for(let s of [-1,1])box(trim,centre+1.031*s,8.31,-.018,.143,2.363,.143)
 cub('plinth',stone,centre,3.54,-.523,2.491,1.13,1.042)
 cub('wall',wall,centre,5.54,-.49,2.472,2.975,.988)
 box(trim,centre,6.86,-.889,2.94,.229,1.866)
 box(slate,centre,6.995,-.912,3.045,.084,1.917)
 for(const i of [-1,1]){
 const x=centre+i*1.32
 box(trim,x,5.403,-1.544,.173,2.764,.173)
 box(trim,x,6.57,-1.544,.261,.223,.261)
 box(trim,x,4.23,-1.544,.242,.226,.242)
 box(trim,x,7.525,-.85,.087,.959,1.625,'frame')
 box(0xece5d8,x,7.997,-.85,.138,.074,1.788)}
 for(let j=0;j<=16;j++)box(trim,centre-1.312+j*.164,7.494,-1.674,j%4===0?.077:.045,.93,.066)
 for(let y of [7.132,7.951])box(ivory,centre,y,-1.674,2.782,.095,.116)
 box(shade,centre,7.994,-1.674,2.822,.039,.158)
 box(trim,centre,5.291,-1.036,1.78,2.448,.167)
 box(green,centre,5.289,-1.141,1.527,2.326,.115)
 for(let i of [-1,1]){
 const x=centre+i*.374
 box(0x244133,x,4.634,-1.204,.602,.729,.067)
 box(0x466654,x,4.633,-1.242,.527,.632,.039)
 cub('glass',0x64879a,x,5.74,-1.219,.564,1.161,.053)
 for(let y of [5.569,5.929])box(green,x,y,-1.257,.57,.038,.049)
 box(green,x,5.738,-1.257,.026,1.176,.046)
 }
 box(brass,centre+.096,5.067,-1.284,.049,.235,.047)
 box(brass,centre+.156,5.106,-1.326,.157,.031,.034)
 for(let i=0;i<2;i++){
 const x=centre+(i===0?-1:1)*1.063
 box(trim,x,5.364,-1.05,.17,2.593,.167)
 }
 barrier(centre,5.04,-.585,2.518,4.61,1.177)
 barrier(centre,8.043,-.773,2.94,2.348,1.805)
 for(const i of [-1,1])barrier(centre+1.32*i,5.57,-1.544,.174,2.83,.174)
 cub('stair',0xb7afa4,centre,3.552,-1.598,2.936,1.111,1.121)
 for(let j=0;j<5;j++){
 const z=-2.32-j*.316,top=4.108-(j+1)*.153
 cub('stair',0xb0aaa2,centre,top-.438,z,2.416,.875,.328)
 box(0xcec4af,centre,top-.024,z-.143,2.437,.039,.061)}
 for(const i of [-1,1]){
 const x=centre+i*1.138
 for(let j=0;j<=5;j++){
 const y=4.103-j*.153
 box(dark,x,y+.407,-2.14-j*.316,.034,.858,.034)}
 pole(dark,[x,4.962,-2.09],[x,4.129,-3.827],.035)}
 // Side entrance towards the small garden path.
 const left=face(1)
 left(trim,4.43,5.337,.068,1.33,2.388,.156)
 left(green,4.43,5.264,.168,1.061,2.236,.118)
 left(0x567770,4.43,5.691,.235,.734,.889,.049,'glass')
 left(brass,4.812,5.065,.283,.169,.045,.039)
 left(slate,4.43,6.645,.513,1.67,.132,1.219)
 for(let i=0;i<5;i++)cub('stair',0xa49685,-.493-.296*i,3.71-i*.138,4.397,.326+(i===0?.373:0),.812,1.63)

