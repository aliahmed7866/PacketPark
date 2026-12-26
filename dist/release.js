// A completed practice activity pays once. Scenario evidence must also match this build.
const Release=(()=>{
 const candidate=Object.freeze({
  id:'R5',revision:2,host:'assets.example.com',path:'/logo.svg',variant:'size',
  ttl:300,policy:'private, no-store',control:'shop.example.com',network:'AKAMAI_STAGING',
  environment:'live',envVersion:1,hostnameSet:'web',hostVersion:1,ruleVersion:1
 })
 const practice=Object.freeze({...candidate,id:'R17',host:'shop.example.com',path:'/img/bag.webp',ttl:3600})
 const active=()=>Study.current()?.c.id==='release'
 const ticket=()=>active()?candidate:practice
 const pair=t=>t.environment+' v'+t.envVersion+' + '+t.hostnameSet+' v'+t.hostVersion
 const summary=t=>'<div class="routeWhy"><strong>'+(t.id==='R17'?'Independent practice · R17':'R5 · Five-minute release')+
  '</strong><br>'+t.host+t.path+'?'+t.variant+'=S or L · '+t.ttl+' s<br>'+t.network+' · '+pair(t)+
  '<br>Unchanged controls on '+t.control+' · /help 60 s · /account/orders '+t.policy+'</div>'
 const record=()=>state.study.releaseEvidence??={}
 const keys=['d3','b11','d6','b14','b16']
 const valid=(r,t=candidate)=>!!r&&Object.entries(t).every(([k,v])=>r[k]===v)
 function passed(key){
  const data=record(), index=keys.indexOf(key)
  return index>=0&&keys.slice(0,index+1).every(k=>{
   const r=data[k]
   return valid(r)&&r.ok===true&&
    (k!=='d6'||(r.tls===true&&r.active===true&&r.miss===200&&r.hit===true&&r.validation===304))&&
    (k!=='b14'||(r.failedFirst===true&&r.identity&&r.private&&r.freshness))
  })
 }
 function revoke(key){
  const i=keys.indexOf(key)
  if(i<0)return
  if(i<keys.indexOf('b14'))delete state.study.failedSuite
  for(const k of keys.slice(i))delete record()[k]
 }
 function mark(key,result={}){
  if(!active())return
  record()[key]={...candidate,...result,ok:true}
 }
 function need(key){
  const prior=keys.slice(0,keys.indexOf(key)).find(k=>!passed(k))
  return prior?'Finish '+htmlSafe(Study.byKey.get(prior).title)+' for this candidate first. '+
   btn('Go to required step',"Study.start('release','"+prior+"')",'soft'):''
 }
 // Time is age since fill. No stale serving, prefetch or browser cache.
 function inspect(age,changed=false,t=candidate){
  if(age<t.ttl)return {status:'HIT',left:t.ttl-age,origin:null}
  return {status:'stale',left:0,origin:changed?200:304}
 }
 return {candidate,ticket,active,pair,summary,keys,passed,revoke,mark,need,inspect,valid}
})()
