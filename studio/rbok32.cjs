// Public Hjo Rbok search. Never select a resource, open booking details or sign in.
const {chromium}=require('playwright')
const [date,hour]=process.argv.slice(2),url='https://hjo.rbok.se/boka-resurser'
const hm=n=>String(n).padStart(2,'0')+':00'
const start=hm(+hour),end=hm(+hour+1)
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
async function query(browser,yes){
 const page=await browser.newPage({locale:'sv-SE',timezoneId:'Europe/Stockholm'})
 try{
 page.setDefaultTimeout(12500)
 const by=(role,name)=>page.getByRole(role,{name,exact:true})
 const choices=by('checkbox','Välj resurs')
 await page.goto(url,{waitUntil:'domcontentloaded'})
 await choices.first().waitFor()
 const rows=()=>choices.evaluateAll(cs=>cs.map(x=>{let e=x;while(e&&!e.innerText?.trim())e=e.parentElement;return e?.innerText.trim().split('\n')[0]}))
 const list=await rows()
 check(list.length>0&&list.length<50&&new Set(list).size===list.length&&list.every(s=>s&&s.length<150),'Ändrad resurslista')
 await by('button','Visa eller dölj filter').click()
 const radio=by('radio',yes?'Tillgängliga':'Ej tillgängliga')
 await radio.check()
 const search=by('button',yes?'Sök tillgängliga':'Sök ej tillgängliga')
 await search.waitFor()
 const d=by('combobox','datepicker'),t=by('combobox','timepicker')
 async function set(input,v){
  if(await input.inputValue()===v)return
  await input.click();await input.press('Home');await input.press('Control+a');await input.pressSequentially(v.replace(/[-:]/g,''),{delay:35});await input.press('Tab');await page.waitForTimeout(330)
 }
 await set(d.last(),date);await set(d.first(),date)
 if(+hour<16){await set(t.first(),start);await set(t.last(),end)}
 else{await set(t.last(),end);await set(t.first(),start)}
 const verify=async()=>{
  check(await radio.isChecked()&&await d.first().inputValue()===date&&await d.last().inputValue()===date&&await t.first().inputValue()===start&&await t.last().inputValue()===end&&await page.getByRole('combobox').filter({hasText:/^\s*\u200b?\s*1 tim\s*$/}).count()===1,'Tidsfiltret kunde inte bekräftas')
 }
 await verify();await search.click()
 for(let n=0;n<16;n++){await page.waitForTimeout(400);if(await choices.count()<list.length)break}
 await page.waitForTimeout(700)
 await verify()
 const result=await rows()
 check(result.every(s=>list.includes(s))&&result.length<list.length,'Sökresultatet kunde inte bekräftas')
 return {list,result}
 }finally{await page.close()}
}
async function run(){
 check(/^\d{4}-\d{2}-\d{2}$/.test(date)&&Number.isInteger(+hour)&&+hour>=6&&+hour<=22,'Ogiltig tid')
 const b=await chromium.launch({channel:'chrome'})
 try{
 const [a,z]=await Promise.all([query(b,true),query(b,false)])
 check(a.list.join('|')===z.list.join('|')&&a.list.every(n=>a.result.includes(n)!==z.result.includes(n)),'Rbok gav motstridiga svar')
 console.log(JSON.stringify({date,start,end,url,checked:new Date().toISOString(),resources:a.list.map(name=>({name,available:a.result.includes(name)}))}))
 }finally{await b.close()}
}
run().catch(e=>{console.error(e.message.slice(0,200));process.exitCode=1})
