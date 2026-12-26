// The app keeps live references to many nested collections. The sync layer
// works with independent JSON snapshots and applies changes in place at rest.
window.parkSync=(()=>{
 const json=JSON.stringify,copy=x=>JSON.parse(json(x))
 const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
 const keys=(...xs)=>new Set(xs.flatMap(x=>Object.keys(x||{})))
 const same=(a,b)=>a===b||json(a)===json(b)
 const union=(a,b)=>[...new Set([...(a||[]),...(b||[])])]
 const wins=new Set('done labs edge paths incidents express exam.seen exam.correct build.done build.correct build.release.verified deskBook.drills flash.awarded plus.done plus.labs clocks.won stamps.won rescue.days'.split(' '))
 const queues=new Set('miss exam.miss build.review plus.review plus.needs checkpoints.pending flash.pins'.split(' '))
 const attempts=/^(quick|build\.practice|exam\.active|plus\.run|build\.trial|checkpoints\.run|revisit\.run|clues\.run|rescue\.run|deskBook\.cases\.\d+\.run|flash\.rounds\.[\w-]+|stamps\.runs\.\d+|islands\.runs\.\d+|build\.release\.cards\.\d+)$/
 const note=/^deskBook\.cases\.\d+\.note$/
 const dropUnsafe=k=>k==='prototype'||k in Object.prototype
 const parse=s=>JSON.parse(s,(k,v)=>dropUnsafe(k)?undefined:v)
 function normalise(s){
  if(s?.build?.release){
   const r=s.build.release
   r.verified=union(r.verified,(r.cards||[]).flatMap((c,i)=>c?.step===6?[i]:[]))
   r.passed=r.verified.length
  }
  if(s?.trail&&s.trail.goalChosen==null)s.trail.goalChosen=[0,1,2].includes(s.trail.mode)
  if(s?.exam&&!s.exam.correct)s.exam.correct=(s.exam.seen||[]).filter(i=>!s.exam.miss?.includes(i))
  return s
 }
 // Merge local edits relative to the last acknowledged version. An absent
 // ancestor means two previously independent devices are being joined.
 function merge(base,mine,theirs){
  if(!theirs)return copy(mine)
  if(!mine||same(mine,base)||same(mine,theirs))return copy(theirs)
  if(same(base,theirs))return copy(mine)
  const extra={}
  function keep(path,value){
   if(value==null||value==='')return
   const list=extra[path.replaceAll('.','_')]??=[]
   if(!list.some(x=>same(x,value)))list.push(value)
  }
  const rank=r=>(r.stage||0)*100+(r.step||r.phase||r.at||0)*10+(r.done?.length||r.seen?.length||0)+(r.rows||[]).filter(x=>x.pick!=null||x.a!=null||x.picks?.length||x.choice!=null).length
  function run(path,b,a,c){
   if(!a||!c){
    if(!b)return a??c
    keep(path,a||c)
    return a??c??null
   }
   // Never splice two randomised tests or carry a deadline into another test.
   const identity=r=>r&&[r.until,r.end,r.i,r.kind,r.retry,r.rows?.map(x=>[x.id,x.i,x.k,x.v,x.order])]
   if(a.rows&&c.rows&&same(identity(a),identity(c))&&(!b||same(identity(a),identity(b)))){
    const out=copy(rank(a)>rank(c)?a:c)
    let clash=false
    out.rows=a.rows.map((r,i)=>{
     const prior=b?.rows[i],other=c.rows[i],row={...other}
     for(const k of ['a','pick','picks','choice','flag','unsure','mark']){
      if(!(k in r)||same(r[k],other[k])||same(r[k],prior?.[k]))continue
      if(same(other[k],prior?.[k]))row[k]=r[k]
      else if(!prior&&(other[k]==null||other[k]===false||other[k]?.length===0))row[k]=r[k]
      else clash=true
     }
     return row
    })
    if(clash){if(!same(out,a))keep(path,a);if(!same(out,c))keep(path,c)}
    return out
   }
   const preferMine=rank(a)>rank(c)
   keep(path,preferMine?c:a)
   return preferMine?a:c
  }
  function combine(path,b,a,c){
   if(wins.has(path)||/^simulators\.[\w-]+\.won$|^trail\.days\.\d+\.(keys|plus|plusLabs)$/.test(path))return union(c,a)
   if(queues.has(path)){
    // A resolved miss or unpinned card is removed only if it was in the common snapshot.
    return union(c,a).filter(i=>!b?.includes(i)||(a?.includes(i)&&c?.includes(i)))
   }
   if(path==='build.release.cards'){
    return Array.from({length:Math.max(a?.length||0,c?.length||0)},(_,i)=>combine(path+'.'+i,b?.[i],a?.[i],c?.[i])??null)
   }
   if(/^savedCopies\./.test(path)){
    const out=[]
    for(const item of [...(c||[]),...(a||[])]){
     if(b?.some(x=>same(x,item))&&(!a?.some(x=>same(x,item))||!c?.some(x=>same(x,item))))continue
     if(!out.some(x=>same(x,item)))out.push(item)
    }
    return out
   }
   if(/^islands\.stars\.|^rescue\.stars\.|^trail\.days\.\d+\.cards$|^plus\.best$/.test(path)){
    return a==null?c:c==null?a:Math.max(a,c)
   }
   if(/^(rescue\.attempts|revisit\.cleared|deskBook\.cases\.\d+\.attempts|clues\.seen\.\w+\.n|(exam|plus)\.attempts\.\d+)$/.test(path)){
    return Math.max(a||0,c||0,b||0)+Math.max(0,Math.min(a||0,c||0)-(b||0))
   }
   // A fresh installation has default settings but no preference to import.
   if(!base&&path==='depth'&&a&&c===0)return a
   if(!base&&path==='trail.mode'&&mine.trail?.goalChosen&&!theirs.trail?.goalChosen)return a
   if(same(a,c))return a
   if(same(a,b))return c
   if(same(c,b))return a
   if(note.test(path)){
    if(!a||!c){if(b)keep(path,b);return c||a}
    keep(path,a)
    return c
   }
   if(attempts.test(path)){
    if(b&&(a==null||c==null)){keep(path,a??c);return a==null?a:c}
    return run(path,b,a,c)
   }
   if(/^flash\.record\.[\w-]+$/.test(path)&&a&&c){
    const later=a.last>c.last||(a.last===c.last&&a.due<c.due)?a:c
    return {...later,known:!!(a.known||c.known)}
   }
   if(path==='exam.runs'||path==='build.runs'||path==='plus.history'){
    // Overlap with the previous suffix identifies already-shared history.
    const added=items=>{
     if(!b?.length)return items||[]
     const n=items.findIndex((_,i)=>same(items.slice(i),b.slice(0,items.length-i)))
     return n<0?items:items.slice(0,n)
    }
    return [...added(a||[]),...added(c||[]),...(b||[])]
   }
   if(path==='revisit.recent')return union(c,a).slice(-400)
   if(/^plus\.answers\.\d+$/.test(path)&&a&&c)return c.map((v,i)=>v===-1||v===b?.[i]?a[i]??v:v)
   if(/^simulators\.[\w-]+$/.test(path)&&a&&c){
    return {...((a.won.length>c.won.length||(!c.order&&a.order))?a:c),won:union(c.won,a.won),star:!!(c.star||a.star)}
   }
   if(['plus.last','exam.last','build.lastTest'].includes(path)||/^checkpoints\.last\.\d+$/.test(path)){
    if(a&&c)keep(path,a)
    return c??a
   }
   if(obj(a)&&obj(c)){
    const out={}
    for(const k of keys(c,a)){
     if(dropUnsafe(k))continue
     const v=combine(path?path+'.'+k:k,b?.[k],a[k],c[k])
     if(v!==undefined)out[k]=v
    }
    return out
   }
   return c??a
  }
  const out=combine('',base,mine,theirs)
  for(const [slot,items] of Object.entries(extra)){
   const list=(out.savedCopies??={})[slot]??=[]
   for(const v of items)if(!list.some(x=>same(x,v)))list.push(v)
  }
  return normalise(copy(out))
 }
 function patch(target,source){
  if(Array.isArray(target))target.length=source.length
  for(const k of Object.keys(target))if(!Object.hasOwn(source,k))delete target[k]
  for(const [key,v] of Object.entries(source)){
   if(dropUnsafe(key))continue
   const prev=target[key]
   if(obj(v)&&obj(prev)||Array.isArray(v)&&Array.isArray(prev))patch(prev,v)
   else target[key]=v
  }
 }
 const member=window.parkMember
 const enabled=!!member&&Object.hasOwn(member,'progress')&&typeof window.fetch==='function'
 const key=enabled?'pp-sync-v1-'+member.id:''
 let revision=0,base=null,work=null,view=null,ready=false,unreadable=false,offline=false
 let running,timer,retries=0,refresh=false,changed=false,needRead=false,observed=0
 let lastStorage=null,status='Checking progress',hint='Checking this profile for saved work.',tone='busy'
 const sameProfile=r=>r&&Number.isSafeInteger(r.revision)&&r.revision>=0&&(r.revision===0?r.data===null:obj(r.data))
 function read(){
  const remote=member.progress
  let prior,raw
  try{
   raw=localStorage[key];lastStorage=raw
   try{
    prior=raw&&parse(raw)
    if(prior&&(!obj(prior.work)||!sameProfile(prior)))throw Error()
   }catch{
    // Never overwrite the only copy of an unreadable journal.
    const recovery=key+'-recovery-'+Date.now()
    localStorage[recovery]=raw
    if(localStorage[recovery]!==raw)throw Error()
    prior=null
   }
   if(!prior){
    // Keep the old browser journal untouched as a recovery copy. An unscoped
    // pre-profile save can only belong to the original owner.
    for(const legacy of [member.role==='owner'?localStorage.packetpark:null,localStorage['pp-progress-'+member.id]]){
     if(legacy==null)continue
     try{
      const old=parse(legacy)
      if(obj(old))work=merge(null,work,normalise(old))
     }catch{/* Leave malformed old records untouched for recovery. */}
    }
   }else{
    work=prior.work
    base=prior.data
    revision=prior.revision
   }
  }catch(e){
   local=false
   unreadable=e?.name!=='SecurityError'
  }
  if(sameProfile(remote)&&remote.revision>=revision){
   if(remote.revision>revision)work=merge(base,work,remote.data)
   base=remote.data;revision=remote.revision
  }else needRead=true
  delete member.progress
  return work?copy(work):{}
 }
 function paint(){
  for(const pane of document.querySelectorAll('[data-study-sync]')){
   pane.dataset.state=tone
   pane.querySelector('strong').textContent=status
   pane.querySelector('small').textContent=hint
   const btn=pane.querySelector('button')
   btn.disabled=tone==='busy'
   btn.onclick=()=>flush(true)
  }
 }
 function show(s,h,t='busy'){
  status=s;hint=h;tone=t;paint()
 }
 function panel(){
  if(!enabled)return ''
  return '<div class="studySync" data-study-sync data-state="'+tone+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18a4.5 4.5 0 0 1-.8-8.94A7 7 0 0 1 18.9 10 4 4 0 0 1 19 18M8 14l3 3 5-6"/></svg><span role="status"><strong>'+status+'</strong><small>'+hint+'</small></span><button type="button" aria-label="Sync progress now">Sync</button></div>'
 }
 function result(){
  const quiet=!local?'No browser backup. Keep this page open until each change syncs.':
   changed?'Return to a main tab to see changes from your other device.':'Saved to your profile.'
  show(local?'Progress synced':'Saved online',quiet,local?'ok':'warn')
 }
 function pending(){
  show('Saving progress',local?'Saved on this device. Updating your profile…':'Keep this page open until sync finishes.')
 }
 function store(){
  if(unreadable||!work)return
  try{
   const other=localStorage[key]
   // A second tab may have saved just before this tab was hidden.
   if(other&&other!==lastStorage){
    const record=parse(other)
    if(!sameProfile(record)||!obj(record.work))throw Error()
    if(record.revision>=revision){
     work=merge(base,work,record.work)
     base=record.data;revision=record.revision
    }else if(!same(record.work,record.data))work=merge(record.data,record.work,work)
    changed=!same(work,view)
   }
   const packed=json({revision,data:base,work})
   if(other!==packed)localStorage[key]=packed
   lastStorage=packed
   local=true
  }catch{local=false}
 }
 function later(delay=1400){
  clearTimeout(timer)
  timer=setTimeout(()=>flush(),delay)
 }
 function saved(){
  if(!enabled||!ready)return
  const next=copy(state)
  if(!same(view,next)){
   work=changed?merge(view,next,work):next
   view=next
   store()
  }
  if(!same(work,base)&&!running){pending();later()}
 }
 function accept(record){
  if(!sameProfile(record))throw Error('Invalid version')
  if(record.revision<revision){
   if(needRead)throw Error('Missing earlier server record')
   return
  }
  if(record.revision>revision){
   work=merge(base,work,record.data)
   revision=record.revision;base=record.data
   changed=!same(work,view)
   store()
  }
  needRead=false
  apply()
 }
 function apply(){
  if(!changed||!main.classList.contains('hub')||document.querySelector('dialog[open]')||
    main.contains(document.activeElement)&&document.activeElement?.matches('input,textarea,select'))return
  const next=copy(work)
  // Never treat imported achievements as new completions on today's date.
  if(member.dailyGoal&&next.trail){
   next.trail.mode=member.dailyGoal.mode
   next.trail.goalChosen=true
  }
  patch(state,next)
  document.documentElement.dataset.depth=state.depth
  Trail.rebase()
  changed=false
  view=copy(state)
  const position=window.scrollY
  const opened=Array.from(main.querySelectorAll('details[open]'),e=>e.id||e.querySelector('summary')?.textContent)
  const section=Number(main.className.match(/hub(\d)/)?.[1]||0)
  ;[home,()=>Trail.show(1),list,practice,stats][section]()
  for(const el of main.querySelectorAll('details')){
   if(opened.includes(el.id||el.querySelector('summary')?.textContent))el.open=true
  }
  window.scrollTo(0,position)
  if(!running&&same(base,work))result()
 }
 function rendered(){
  if(!enabled||!ready)return
  paint()
  if(changed)queueMicrotask(apply)
 }
 async function post(record,leaving){
  const body=json({profile:member.id,...record})
  const bytes=new TextEncoder().encode(body).length
  if(bytes>768*1024)throw Object.assign(Error(),{status:413})
  const res=await window.fetch('/api/progress',{method:'POST',body,cache:'no-store',credentials:'same-origin',
   keepalive:!!leaving&&bytes<62000,
   headers:{'Content-Type':'application/json','X-Park':'1'},
   signal:typeof AbortSignal!=='undefined'&&AbortSignal.timeout?AbortSignal.timeout(14000):undefined})
  if(!res.ok&&res.status!==409)throw Object.assign(Error(),{status:res.status})
  return {conflict:res.status===409,value:await res.json()}
 }
 async function send(leaving){
  if(needRead||observed>revision||refresh){
   refresh=false
   const {value}=await post({},leaving)
   accept(value)
  }
  for(let i=0;i<4&&!same(work,base);i++){
   const sent=work,at=revision
   const {conflict,value}=await post({revision:at,data:sent},leaving)
   if(conflict){
    if(value.revision<=at)throw Error('No newer version')
    accept(value)
   }else{
    if(value.revision!==at+1)throw Error('Invalid receipt')
    if(revision<=at){base=sent;revision=value.revision}
    store()
    apply()
   }
  }
  if(!same(work,base))throw Error('Sync busy')
  retries=0;offline=false;result()
 }
 function flush(force=false,leaving=false){
  if(!enabled||!ready)return
  clearTimeout(timer)
  if(unreadable)return show('Check browser data','Your original save is intact. Keep this browser data and reopen the app.','warn')
  if(force)refresh=true
  if(running)return running
  store()
  if(!needRead&&!refresh&&observed<=revision&&same(work,base)){apply();result();return}
  if(!same(work,base))pending()
  else show('Checking progress','Looking for updates from your other devices.')
  running=send(leaving).catch(e=>{
   const held=local?'Your changes are saved here. ':'Keep this page open. '
   if(e.status===401||e.status===403)return show('Sync paused',held+'Sign in to this profile to continue.','warn')
   if([400,413,422].includes(e.status))return show('Sync needs attention',held+'Keep your data and export a backup in Progress.','warn')
   offline=true;needRead=true
   show('Waiting to sync',held+'We’ll retry automatically.','warn')
   later(Math.min(90000,2000*2**Math.min(retries++,6)))
  }).finally(()=>{
   running=null
   if(!offline&&(tone!=='warn'||status==='Saved online')&&(refresh||observed>revision||!same(work,base)))later(120)
  })
  return running
 }
 function observe(n){
  if(!enabled||!Number.isSafeInteger(n))return
  observed=Math.max(observed,n)
  if(ready&&observed>revision&&!running&&!offline)later(60)
 }
 function start(){
  if(!enabled)return
  ready=true
  work=view=copy(state)
  store()
  if(!same(base,work)||needRead||observed>revision)later(100)
  else result()
  window.addEventListener('online',()=>flush(true))
  window.addEventListener('pagehide',()=>flush(false,true))
  window.addEventListener('storage',e=>{if(ready&&e.key===key&&!e.newValue){
    // Another tab cleared this profile after locking. Never recreate its journal.
    ready=false;clearTimeout(timer);window.location?.reload();return
   }
   if(ready&&e.key===key&&e.newValue&&e.newValue!==lastStorage){store();apply();later(150)}})
  document.addEventListener('visibilitychange',()=>{
   if(document.hidden)flush(false,true)
   else if(offline||!same(work,base))flush(true)
  })
  document.addEventListener('close',()=>{if(changed)queueMicrotask(apply)},true)
  document.addEventListener('focusout',()=>{if(changed)queueMicrotask(apply)})
 }
 function slots(){
  const labels={exam_last:'Network+ result',build_lastTest:'Terraform result',plus_last:'Security+ result',checkpoints_last_0:'Network+ application result',checkpoints_last_1:'Terraform application result',quick:'Network+ quiz',build_practice:'Terraform practice',exam_active:'Network+ exam',plus_run:'Security+ test',build_trial:'Terraform test',
   checkpoints_run:'Application test',revisit_run:'Review queue',clues_run:'Clue round',rescue_run:'Trace Rescue'}
  return Object.entries(state.savedCopies||{}).flatMap(([k,list])=>{
   let path=k.split('_'),name=labels[k]
   const n=Number(path[2])+1
   if(k.startsWith('deskBook_cases_'))name='Case '+n+(k.endsWith('_note')?' note':' attempt')
   if(k.startsWith('build_release_cards_'))name='Delivery ticket '+(Number(path[3])+1)
   if(k.startsWith('flash_rounds_')){name='Flashcards';path=['flash','rounds',k.slice(13)]}
   if(k.startsWith('islands_runs_'))name='Island '+n
   if(k.startsWith('stamps_runs_'))name='Stamp '+n
   if(!name||!Array.isArray(list)||path.some(dropUnsafe))return []
   return list.map((data,i)=>({k,path,name,data,i}))
  })
 }
 function tools(){
  if(!enabled)return ''
  const versions=slots()
  return '<details class="studyCopies"><summary>Backups'+(versions.length?' · '+versions.length+' alternate saves':'')+'</summary>'+
   (versions.length?'<p>Two devices saved different versions. Choose a copy to use it. Your current version stays here. Exam timers keep running.</p>':'')+
   versions.map(({name,data,i},j)=>'<div><span>'+name+' · '+(i+1)+'<small>'+htmlSafe(typeof data==='string'?data.slice(0,65):data.title||data.name||('Step '+((data.at??data.step??data.phase??data.stage??0)+1)))+'</small></span><button type="button" data-click="window.parkSync.restore('+j+')">Use copy</button></div>').join('')+
   '<p>Download your current learning record, including any notes. Keep this private.</p><button type="button" data-click="window.parkSync.download()">Export progress</button></details>'
 }
 function restore(i){
  const slot=slots()[i]
  if(!slot)return
  const {k,data,path}=slot,field=path.pop(),parent=path.reduce((o,k)=>o?.[k],state)
  if(!parent)return
  const old=parent[field]
  state.savedCopies[k].splice(slot.i,1)
  if(old!=null&&old!=='')state.savedCopies[k].push(old)
  parent[field]=copy(data)
  save();stats()
 }
 function download(){
  const url=URL.createObjectURL(new Blob([json(work)],{type:'application/json'}))
  const a=document.createElement('a');a.download='Packet-Park-progress.json';a.href=url;a.click()
  setTimeout(()=>URL.revokeObjectURL(url),3000)
 }
 async function lockAndClear(lock){
  const blocked=()=>{throw Error('Unable to confirm sync. Your browser copy was kept. Check your connection and retry.')}
  if(!enabled||!ready||unreadable)blocked()
  saved()
  if(running)await running
  await flush(true)
  if(!ready||!local||offline||unreadable||tone!=='ok'||!revision||!same(work,base)||observed>revision||localStorage[key]!==lastStorage)blocked()
  ready=false
  clearTimeout(timer)
  try{await lock()}catch(e){ready=true;throw e}
  try{
   if(localStorage[key]!==lastStorage)return false
   const keys=Object.keys(localStorage).filter(k=>k.startsWith(key+'-recovery-'))
   if(member.role==='owner')keys.push('packetpark')
   keys.push('pp-progress-'+member.id,key)
   for(const k of keys)delete localStorage[k]
   return keys.every(k=>localStorage[k]==null)
  }catch{return false}
 }
 return {lockAndClear,enabled,read,saved,start,observe,flush,panel,paint,rendered,tools,restore,download,merge}
})()
