// Preferences follow the signed-in pass. Only the target is synchronised.
// Streaks, earned stars, lessons and answers stay in the existing local journal.
window.parkGoals=(()=>{
 const journal=state.trail,member=window.parkMember
 const choices=[
  {id:1,title:'Learn',task:'Finish 1 new level',art:0},
  {id:0,title:'Review',task:'Rate 5 different flashcards',art:1},
  {id:2,title:'Stretch',task:'1 new level and 5 different cards',art:6}
 ]
 const mode=id=>choices.find(c=>c.id===id)
 const dialog=()=>document.getElementById?.('goalDialog')
 const valid=g=>!!mode(g?.mode)&&Number.isInteger(g.revision)&&g.revision>0
 let revision=valid(member?.dailyGoal)?member.dailyGoal.revision:0
 let saving=false,initialising=null
 function refreshProfile(){
  const active=mode(journal.mode)
  for(const row of document.querySelectorAll('#passDialog .goalLink')){
   row.querySelector('small').textContent=active.title+' · '+['5 cards','1 level','1 level + 5 cards'][active.id]
   row.setAttribute('aria-label','Change daily goal, currently '+active.title)
  }
  const stats=document.querySelector('#passDialog .passStats')
  if(stats&&window.parkBook){
   const n=Trail.streak(),last=stats.lastElementChild
   last.querySelector('b').textContent=n
   last.querySelector('small').textContent=n===1?'Day streak':'Days in a row'
  }
 }
 function receive(pref){
  if(!valid(pref)||pref.revision<=revision)return
  revision=pref.revision
  if(member)member.dailyGoal=pref
  if(journal.mode!==pref.mode||!journal.goalChosen)Trail.choose(pref.mode)
  refreshProfile()
  const d=dialog()
  if(!saving&&d?.open&&d.dataset.first==='true')d.close()
 }
 function migrate(){
  if(!journal.goalChosen||revision||!window.saveParkGoal||initialising)return
  initialising=window.saveParkGoal(journal.mode,true).then(receive).catch(()=>{
   // Keep the local choice. Reopening the app retries this one-time import.
  }).finally(()=>{initialising=null})
 }
 function bindProfile(panel){
  for(const row of panel.querySelectorAll('.goalLink'))row.onclick=()=>open(false)
  refreshProfile()
 }
 function firstVisit(){
  if(journal.goalChosen){migrate();return}
  if(!dialog()||(member?.role==='owner'&&location.search==='?requests=1')||$('dialog[open]'))return
  open(true)
 }
 function open(first){
  const d=dialog()
  if(!d||d.open||saving)return
  const current=mode(journal.mode)
  const cancel=first?'':'<button type="button" class="goalCancel">Cancel</button>'
  const help=first?'Pick a target for each day. You can change it later from your profile.':'Changes start today. You keep any stars you’ve earned.'
  const options=choices.map(c=>'<label class="goalOption"><input type="radio" name="target" value="'+c.id+'" '+(current===c?'checked':'')+'><span class="goalArt">'+pixel(c.art,34)+'</span><span><strong>'+c.title+'</strong><small>'+c.task+'</small></span></label>').join('')
  const s=Trail.snapshot()
  const fallback=!s.l&&!s.earned?'<p class="goalTip">You’ve cleared this path. Review is active until you choose a path with more levels.</p>':''
  d.dataset.first=String(first)
  d.innerHTML='<form id="dailyForm"><h2 id="goalTitle">'+(first?'Choose your daily goal':'Daily goal')+'</h2><p id="goalHelp">'+help+'</p>'+
   '<fieldset aria-label="Daily goal">'+options+'</fieldset>'+fallback+
   '<div id="goalError" role="alert"></div><div class="goalButtons">'+cancel+'<button type="submit" class="saveGoal">Save goal</button></div></form>'
  const form=d.querySelector('form'),submit=form.querySelector('button[type=submit]'),message=form.querySelector('#goalError')
  if(!first)form.querySelector('.goalCancel').onclick=()=>d.close()
  d.oncancel=e=>{
   if(saving||first)e.preventDefault()
   // Native Back/Escape accepts the current default on first visit.
   if(first&&!saving){Trail.choose(current.id);d.close();migrate()}
  }
  form.onsubmit=async event=>{
   event.preventDefault()
   const selected=Number(form.elements.namedItem("target").value)
   if(saving||!mode(selected))return
   saving=true
   submit.disabled=true
   submit.textContent='Saving…'
   form.querySelector('fieldset').disabled=true
   if(!first)form.querySelector('.goalCancel').disabled=true
   message.textContent=''
   try{
    if(initialising)await initialising
    if(window.saveParkGoal){
     const pref=await window.saveParkGoal(selected,first)
     if(!valid(pref))throw Error('Invalid preference')
     receive(pref)
    }else{
     Trail.choose(selected)
     refreshProfile()
    }
    d.close()
   }catch{
    if(first){
     // A temporary connection failure must not cause repeat onboarding.
     Trail.choose(selected)
     d.close()
     const notice=document.createElement('p')
     notice.className='goalNotice'
     notice.setAttribute('role','status')
     notice.textContent=local?'Goal saved here. We’ll sync it with your profile when you reopen the app.':'Goal set for this session. Try saving again from your profile.'
     $('#todayPath')?.prepend(notice)
    }else{
     message.textContent='Couldn’t save your goal. Check your connection and retry.'
    }
   }finally{
    saving=false
    submit.disabled=false
    submit.textContent='Save goal'
    form.querySelector('fieldset').disabled=false
    if(!first)form.querySelector('.goalCancel').disabled=false
   }
  }
  d.showModal()
  d.scrollTop=0
 }
 // Wait for the other app modules before importing an existing goal.
 document.addEventListener?.('DOMContentLoaded',migrate,{once:true})
 return {firstVisit,bindProfile,receive}
})()
