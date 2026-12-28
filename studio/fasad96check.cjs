const {chromium}=require("playwright"),{pathToFileURL}=require("url"),path=require('path')
;(async()=>{let b=await chromium.launch({channel:'chrome',args:['--disable-gpu']})
try{let p=await b.newPage({viewport:{width:1500,height:1040}}),errors=[]
p.on('pageerror',e=>errors.push(e.message));await p.goto(pathToFileURL(path.resolve('../fasad96.html')).href)
console.log(await p.locator('#hits').innerText())
for(let i=1;i<7;i++){
await p.selectOption('#sheet',''+i);await p.evaluate(()=>document.querySelector('img').decode());console.log(i,await p.locator('#hits').innerText())}
await p.click('#reset')
await p.fill('#q','Sjöbacka');console.log(await p.locator('#detail').innerText());await p.click('#reset')
await p.selectOption('#priority','1');console.log(await p.locator('#hits').innerText());await p.screenshot({path:'fasad96qa.jpg'})
console.log(errors)
}finally{await b.close()}})()
