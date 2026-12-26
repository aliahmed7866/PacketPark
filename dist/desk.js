const deskBook=state.deskBook??={cases:{},drills:[]},caseBook=deskBook.cases
const caseNames=['Evidence','Response','Verification'],deskAreas=['Edge','Identity','Operations','Delivery']
const deskNow=()=>Math.floor(Date.now()/86400000)
const cleared=()=>Object.values(caseBook).filter(x=>x.done).length
const caseStatus=i=>{const x=caseBook[i];return x?.run?'Resume':!x?.done?'New':x.due<=deskNow()?'Review due':'✓ Solved'}
function recommend(){
 const ids=incidents.map((_,i)=>i)
 return ['Resume','Review due','New'].map(s=>ids.find(i=>caseStatus(i)===s)).find(i=>i!=null)??ids.sort((a,b)=>caseBook[a].due-caseBook[b].due)[0]
}
function deskRow(){let i=recommend();return btn('<span class=shield>'+icon(8)+'</span><span class=grow><strong>Security desk</strong><small>'+cleared()+'/12 solved · '+(cleared()===12&&caseStatus(i)==='✓ Solved'?'Review':caseStatus(i))+' · '+incidents[i][0][1]+'</small></span>'+icon(4),'deskGo()','row patrol')}
function deskGo(i,replay=false){if(typeof Trail!=='undefined')Trail.follow('s'+i);let hash='#security'+(i==null?'':'/'+(i+1));if(!(typeof Study!=='undefined'&&Study.current())&&location.hash!==hash)history.pushState(null,'',hash);if(i==null)deskHub();else openCase(i,replay)}
function deskLanding(){if(location.hash==='#security/logs'){logBench();return true}const m=location.hash.match(/^#security(?:\/(\d+))?$/);if(!m)return false;const i=Number(m[1])-1;incidents[i]?openCase(i):deskHub();return true}
const nightArt='<svg aria-hidden="true" viewBox="0 0 200 145" class=radar><g fill="none" stroke="#6edfc5" opacity=".4"><circle cx="100" cy="72" r="67"/><circle cx="100" cy="72" r="47"/><circle cx="100" cy="72" r="26"/><path d="M33 72H167M100 5V139M53 25l94 94M53 119l94-94"/></g><path fill="#63efcb" opacity=".26" d="M100 72L100 5A67 67 0 0 1 164 52Z"/><path stroke="#8affdf" stroke-width="2" d="M100 72L164 52"/><g fill="#a7ffdd"><circle cx="135" cy="48" r="5"/><circle cx="61" cy="87" r="4"/><circle cx="114" cy="109" r="3"/></g><circle cx="135" cy="48" r="10" fill="none" stroke="#a7ffdd"/></svg>'
function deskHub(filter='All'){
 let i=recommend(),due=incidents.filter((_,n)=>caseStatus(n)==='Review due').length,solved=Object.values(caseBook).filter(c=>c.done)
 let skills=caseNames.map((k,j)=>{let n=solved.filter(c=>!c.last[j]).length;return '<div><b>'+k+'</b> '+(solved.length?n+'/'+solved.length:'—')+track(n,solved.length||1)+'</div>'}).join('')
 let intro='<div class="buildhead patrolhead">'+nightArt+'<div class=tag>On shift · '+cleared()+'/12 solved · '+due+' due</div><h2>'+incidents[i][0][1]+'</h2><p>'+dText('Find two clues, make a safe decision and check it worked.','Triage a simulated incident and write a short handover.','Correlate telemetry, choose a proportionate response and validate recovery.')+'</p>'+btn((caseStatus(i)==='Resume'?'Resume':cleared()===12||caseStatus(i)==='Review due'?'Review':'Start')+' case →','deskGo('+i+','+Boolean(caseBook[i]?.done&&!caseBook[i]?.run)+')')+'</div>'
 let cards=incidents.map((c,n)=>{let [area,title]=c[0],s=caseStatus(n),x=caseBook[n];return filter!=='All'&&filter!==area?'':row(deskAreas.indexOf(area)+1,title,area+' · '+s+(x?.done?' · '+(3-x.last.filter(Boolean).length)+'/3 first try':''),'deskGo('+n+')')}).join('')
 page(6,'Security desk',intro+row(0,'Log detective','Filter simulated events · '+deskBook.drills.length+'/4 investigations','logBench()')+
 '<div class="card briefing"><h3>First try on your latest runs</h3><div class=skillbars>'+skills+'</div>'+focusTip(solved)+'<small>30 XP per unique case. Review after one day if you needed help, three days for a clean run and seven for a clean repeat. Reviews use UTC dates.</small></div>'+
 '<h2 class=section>Case library</h2><div class=deskTabs>'+['All',...deskAreas].map(a=>btn(a,"filterDesk('"+a+"')",a===filter?'active':'')).join('')+'</div>'+cards+
 '<details class="card briefing"><summary>How to practise on shift</summary><p>Try one case without hints. In your own words explain what happened, what you cannot prove and who needs to act. Compare with the worked example, then try the linked practical lab. A later review is a new attempt.</p><p>All records are fictional. Real incidents follow your organisation’s escalation and change procedures. For training, use only the supplied data.</p><p>Further reading · <a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final">NIST incident response</a> · <a href="https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html">OWASP logging</a> · <a href="https://www.rfc-editor.org/rfc/rfc9111.html">HTTP caching</a> · <a href="https://developer.hashicorp.com/terraform/cli/commands/plan">Terraform plans</a> · <a href="https://techdocs.akamai.com/delivery-mgr/docs/welcome">Delivery Manager</a></p></details>')
}
function focusTip(solved){
 if(!solved.length)return '<p>Start with the highlighted case. A hint marks that step as assisted. You can still earn full XP.</p>'
 const misses=caseNames.map((_,i)=>solved.filter(x=>x.last[i]).length)
 const k=misses.indexOf(Math.max(...misses))
 if(!misses[k])return '<p>Clean runs so far. Try explaining your next decision aloud before checking it.</p>'
 return '<p><b>Focus on '+caseNames[k].toLowerCase()+'</b> · '+[
 'Match the same request, account or device across two independent records. Practise in Log detective.',
 'Before acting, name the affected scope, the owner and the safest reversible step.',
 'Check the original symptom and one thing that must keep working. A completed change alone proves neither.'
 ][k]+'</p>'
}
function newRun(){return {step:0,miss:[false,false,false],choices:[],order:[shuffle([2,3,4,5,6]),shuffle([7,8,9]),shuffle([10,11,12])],feedback:'',hint:false}}
function needsBrief(i){return i===0&&!caseBook[i]?.briefVerified&&(caseBook[i]?.run?.awaitingBrief||typeof Study!=='undefined'&&Study.current()?.c.id==='checkout')}
function handover(){
 const questions=[
  ['What can the team prove?',['Choose evidence','R42 proves P7 blocked both customers','R41 has P7 deny and zero upstream attempts','The timestamps establish request order']],
  ['What is still uncertain?',['Choose an assumption','Whether a legitimate order was blocked in error','Whether R41 was forwarded','Whether R42 got a 200']],
  ['What should the owner verify?',['Choose a control pair','Try two homepage requests','Disable P7 and repeat the payment','On staging, allow a valid payment and deny a flagged one']]
 ]
 $('#caseBody').innerHTML=panel('Hand over checkout',ptext('The policy owner needs evidence, an open question and a test. No free-text note is required.')+
  questions.map(([label,options],i)=>sel('brief'+i,label,options,0)).join('')+btn('Check handover','checkBrief()')+'<div id=briefFeedback tabindex=-1 role=status></div>')
}
function checkBrief(){
 const x=caseBook[0]
 if(!needsBrief(0)||(!x.done&&x.run?.step!==3))return
 const wrong=[2,1,3].findIndex((v,i)=>num('brief'+i)!==v)
 if(wrong!==-1){
  $('#briefFeedback').innerHTML=notice(false,['Which two records match the affected request ID?','An enforced deny proves what happened. Does it establish intent?','Test the same route with one permitted and one denied request.'][wrong])
  return Feedback.focus('#briefFeedback')
 }
 x.briefVerified=true;x.done=true;x.run=null;save();openCase(0)
}
function openCase(i,replay=false){
 let x=caseBook[i]??={};if(replay||!x.done&&!x.run)x.run=newRun();save()
 let c=incidents[i],r=x.run,s=r?.step??3
 let intro=(typeof Trail!=='undefined'&&Trail.isGuided()?'':back('All cases','deskGo()'))+'<div class="caseTitle"><div class=tag>'+c[0][0]+' · Case '+(i+1)+' / 12 · Simulation</div><h2>'+c[0][1]+'</h2><p>'+dText(...c[1])+'</p></div>'
 let flowbar='<div class="stepsDesk">'+[...caseNames,'Handover'].map((label,n)=>'<span class="'+(n===s?'here':n<s?'past':'')+'">'+(n<s?'✓ ':n+1+' ')+label+'</span>').join('')+'</div>'
 page(6,'Security desk',intro+(typeof Coach==='undefined'||s!==0?'':Coach.block('s'+i))+readDesk(i)+flowbar+'<div id=caseBody></div>')
 if(s===3)return needsBrief(i)?handover():caseReport(i)
 let prior=s?'<div class="briefing prior"><b>Your evidence</b><p>'+c[2][0]+'<br>'+c[3][0]+'</p>'+(s===2?'<b>Response</b><p>'+c[7][0]+'</p>':'')+'</div>':''
 let heading=['Pin the two strongest records','What should you do next?','What would confirm the result?'][s]
 $('#caseBody').innerHTML=prior+'<section class="card briefing"><h3>'+heading+'</h3><p>'+['Choose two records, then check them together.','Choose one action within your role.','Choose one way to verify the outcome.'][s]+'</p><div id=caseOptions></div><div class=deskTabs>'+btn('Check','gradeCase('+i+')','primary')+btn('Hint · assisted','hintCase('+i+')','')+'</div><div role=status id=coach></div></section>'
 paintChoices(i)
}
function paintChoices(i){
 let r=caseBook[i].run,c=incidents[i]
 $('#caseOptions').innerHTML=r.order[r.step].map((k,n)=>'<button aria-pressed="'+r.choices.includes(k)+'" data-click="pinRecord('+i+','+k+')" class="record"><span>'+String.fromCharCode(n+65)+'</span>'+c[k][0]+'</button>').join('')
 $('#coach').innerHTML=deskFeedback(i)
}
function pinRecord(i,k){
 let r=caseBook[i].run
 if(r.choices.includes(k))r.choices=r.choices.filter(v=>v!==k)
 else if(r.step)r.choices=[k]
 else if(r.choices.length<2)r.choices.push(k)
 else {$('#coach').textContent='Unpin one record before choosing another.';return}
 r.feedback='';save();paintChoices(i);$('#caseOptions').children[r.order[r.step].indexOf(k)].focus({preventScroll:true})
}
function hintCase(i){
 let r=caseBook[i].run;r.miss[r.step]=true;r.feedback='hint';save();paintChoices(i);showCoach()
}
function showCoach(){$('#coach').scrollIntoView({block:'center'})}
function gradeCase(i){
 let r=caseBook[i].run,s=r.step,expected=[[2,3],[7],[10]][s]
 if(r.choices.length!==expected.length){$('#coach').textContent='Choose '+expected.length+' before checking.';return}
 const ok=r.choices.every(k=>expected.includes(k))
 if(!ok)r.miss[s]=true
 r.feedback=ok?'pass':'retry'
 save();paintChoices(i);showCoach()
}
function advanceCase(i){
 let x=caseBook[i],r=x.run;if(!r||r.feedback!=='pass')return;r.feedback='';r.choices=[]
 if(++r.step===3){x.last=r.miss;x.due=deskNow()+(r.miss.some(Boolean)?1:x.done?7:3);if(needsBrief(i))r.awaitingBrief=true;else{x.done=true;x.run=null}x.attempts=(x.attempts||0)+1}
 save();openCase(i)
}
function reportText(i){
 let c=incidents[i];return ['Simulation · '+c[0][1],'Evidence',c[2][0],c[3][0],'Recommended action',c[7][0],'Verification needed',c[10][0],'Limits and context',c[13][0]].join('\n')
}
function caseReport(i){
 let x=caseBook[i],c=incidents[i],n=recommend()
 $('#caseBody').innerHTML='<div class="card briefing"><div class=tag>Case solved · '+(3-x.last.filter(Boolean).length)+'/3 first try · Run '+x.attempts+'</div><h2>Brief the next engineer</h2><p>'+c[13][0]+'</p><label for=shiftNote>What happened, what is still uncertain, and what needs checking?</label><p><small>Optional. Use fictional data only. Your note syncs across linked devices. This is a self-review exercise.</small></p><textarea rows=5 id=shiftNote maxlength=1600 placeholder="I observed … I can’t yet confirm … I recommend … Verify by …"></textarea><details><summary>Compare with a worked handover</summary><div class=modelNote>'+htmlSafe(reportText(i))+'</div></details><div class=deskTabs>'+btn('Save as text','downloadNote('+i+')','active')+btn('Retry case','openCase('+i+',true)','')+'</div></div>'+row(0,'Practise · '+c[0][3],'Related hands-on lab',c[0][2])+(typeof Trail!=='undefined'&&Trail.isGuided()?'':n!==i?btn('Next · '+incidents[n][0][1],'deskGo('+n+')'):btn('All cases','deskGo()'))
 let el=$('#shiftNote');el.value=x.note||'';el.oninput=()=>{x.note=el.value;save()}
}
function downloadNote(i){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['Packet Park · Training only\nMy notes\n'+(caseBook[i].note||'No draft')+'\n\nWorked handover\n'+reportText(i)],{type:'text/plain'}));a.download='PacketPark-case-'+(i+1)+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
const drillEvents=`09:01 A1 /pay 200 origin
09:02 B2 /pay 403 edge
09:03 A1 /logo 200 edge
09:04 C3 /pay 403 origin
09:05 B2 /pay 403 edge
09:06 C3 /logo 200 edge
09:07 D4 /pay 200 origin
09:08 A1 /pay 502 edge
09:09 D4 /pay 403 edge
09:10 B2 /login 403 origin
09:11 A1 /pay 200 origin
09:12 E5 /pay 502 edge
09:13 B2 /pay 200 origin
09:14 D4 /logo 200 origin
09:15 A1 /login 200 origin
09:16 D4 /login 403 origin`.split('\n').map(v=>v.split(' '))
const queries=[
 ['How many payment requests did the edge refuse?','Count edge 403 responses for /pay.','Filter path=/pay, status=403 and responder=edge. Count events.',3,'Three refusals at 09:02, 09:05 and 09:09. The 09:04 refusal came from the origin.'],
 ['How many different visitors received those edge refusals?','Count distinct visitor IDs for edge 403s on /pay.','Compute distinct visitor_id for that same subset.',2,'B2 appears twice and D4 once. Count each ID once. An ID is a proxy for a visitor, not a verified person.'],
 ['For B2, how many payment requests succeeded after the refusals?','Count /pay successes for B2 after 09:05.','Correlate B2 with subsequent HTTP 200 responses on /pay.',1,'B2 has a 200 at 09:13. That shows an HTTP success. Confirm an actual purchase using the order system.'],
 ['What percentage of all payment requests got a gateway error?','Calculate the 502 rate for /pay. Give a whole percentage.','Compute 100 × count(/pay with 502) ÷ count(all /pay).',20,'Two of ten payment requests returned 502. Dividing by all sixteen entries would measure a different population.']
]
let qIndex=0
function logBench(i=queries.findIndex((_,n)=>!deskBook.drills.includes(n))){
 if(location.hash!=='#security/logs')history.pushState(null,'','#security/logs');qIndex=i<0?0:i;let q=queries[qIndex]
 page(6,'Log detective',back('Security desk','deskGo()')+'<div class="card briefing"><div class=tag>Simulated HTTP logs · UTC</div><div class=deskTabs>'+queries.map((_,n)=>btn((deskBook.drills.includes(n)?'✓ ':'')+'Task '+(n+1),'logBench('+n+')',qIndex===n?'active':'')).join('')+'</div><h3>'+dText(...q.slice(0,3))+'</h3><p>200 means OK, 403 means refused and 502 means a gateway error. “Reply” shows who returned the status. One row is one request.</p><div class=filterGrid>'+['Visitor','Path','Status','Reply'].map((s,n)=>'<label>'+s+'<select data-change="filterLog()"><option value="">All</option>'+[...new Set(drillEvents.map(r=>r[n+1]))].map(v=>'<option>'+v+'</option>').join('')+'</select></label>').join('')+'</div><div class=deskTabs><b id=matched></b>'+btn('Clear filters','clearLog()','active')+'</div><div class=logTable><table><thead><tr><th>Time</th><th>ID</th><th>Path</th><th>Code</th><th>Reply</th></tr></thead><tbody id=logRows></tbody></table></div><div class=deskTabs><input type=number aria-label="Your answer" placeholder="Answer" id=logAnswer min=0>'+btn('Check','checkLog()')+'</div><div id=logResult role=status></div></div>');filterLog()
}
function clearLog(){document.querySelectorAll('.filterGrid select').forEach(s=>s.value='');filterLog()}
function filterLog(){
 let f=Array.from(document.querySelectorAll('.filterGrid select'),s=>s.value)
 let a=drillEvents.filter(r=>f.every((v,n)=>!v||v===r[n+1]))
 $('#matched').textContent=a.length+' of '+drillEvents.length+' requests'
 $('#logRows').innerHTML=a.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')||'<tr><td colspan=5>No matches. Clear one filter.</td></tr>'
}
function checkLog(){
 let q=queries[qIndex],input=$('#logAnswer').value,ok=input!==''&&Number(input)===q[3]
 if(ok&&!deskBook.drills.includes(qIndex)){deskBook.drills.push(qIndex);save();refreshXP()}
 $('#logResult').innerHTML='<p class="advice '+(ok?'right':'')+'">'+(ok?'Correct. '+q[4]:'Try again. '+q[2])+'</p>'+(ok?(qIndex<3?btn('Next task →','logBench('+(qIndex+1)+')'):btn('Back to desk','deskGo()')):'')
 $('#logResult').scrollIntoView({block:'center'})
}
lex.push(...`Triage|Decide what needs attention first.|Check urgency, impact and who can help.|Prioritise alerts by business impact, scope, confidence and time sensitivity.
Telemetry|Clues sent by systems about what they are doing.|Logs, measurements and traces from devices or services.|Operational signals whose coverage, latency and integrity affect incident confidence.
Containment|Stop a problem spreading.|Temporarily limit damage while people investigate.|Apply authorised, scoped controls to limit impact while preserving evidence.
Session|A signed-in visit.|A service remembers a sign-in across requests.|An authenticated context with a lifetime and revocation rules.
VPN|A protected connection to another network.|Your traffic may appear to come from a shared gateway.|A virtual private network tunnels selected traffic. Egress location can differ from endpoint location.
Cohort|A group of visitors.|A subset receiving the same release.|A population defined for comparing rollout or experiment outcomes.
ACL|A list of who can do what.|Access control list, with permissions for people or groups.|Rules on a resource governing operations by principals. Check inherited grants too.
Responder|Who sent a reply or who helps with an incident.|In logs, the server returning a status. In an incident, the person handling it.|Distinguish the emitting service from the underlying cause.
Artifact|A file produced by a job.|A pipeline output such as a saved plan.|A persisted build or release output requiring appropriate access and retention.
NXDOMAIN|The lookup says the name does not exist.|A DNS answer for a missing name can itself be cached.|A negative DNS response for a nonexistent domain, distinct from an existing name missing a record type.
Egress|Traffic leaving a system.|Outbound connections from a network or device.|Traffic exiting a defined trust boundary. An attempt is distinct from successful transfer.
Policy|A rule about what is allowed.|A set of checks and actions for requests.|An ordered set of conditions and enforcement outcomes within a scope.`.split('\n').map(v=>v.split('|')).filter(r=>!lex.some(t=>t[0]===r[0])))
const deskLessons=`20|HTTP Policy|R41 is a tracking number for one request. “Upstream” means the next server towards the shop. An attempt is a try to contact it.|Compare the request ID, the policy action and the number of upstream attempts. A rule can observe without blocking.|Correlate by request identifier and check enforcement mode before attributing an HTTP status.|Find a matching decision and a record of whether that same request was forwarded.
15|DNS NXDOMAIN TTL|One server keeps the official answer. Other servers remember a copy for a while. Read the time next to each answer.|Compare the authoritative DNS record with the recursive resolver’s cached response for the same name and type.|Check QNAME, QTYPE, response code, resolver identity and remaining negative TTL.|Find what the zone says now and what the affected resolver is still returning.
17|TLS Origin|The browser calls the edge. The edge may make its own call to the shop. Look at who is talking to whom.|A certificate must cover the name expected on that connection. Dates are only one check.|Separate downstream establishment from upstream peer identity validation. Compare the expected hostname with the certificate names.|Find both connection results for the same request, rather than a general error.
19|Cache Edge|A MISS means the server had to get the item. A HIT means it used a saved copy. Compare who asked with who owns the answer.|The key identifies the stored response. Check whether a shared hit returned a different shopper’s representation.|Track cache key, principal and representation owner across fill and reuse. A 200 status is insufficient.|Follow the same key from storage to reuse. Check the owner on both lines.
16|VPN Session|A sign-in may appear to come from a company gateway miles away. A session number links records from the same visit.|Match the device ID and the gateway address to a successful sign-in. Treat location estimates as approximate.|Correlate endpoint enrolment and authentication context with VPN egress. Preserve residual uncertainty.|Find two records containing the same device and address.
17|Session Triage|Being asked to approve a sign-in is different from a service letting someone in. A callback means a separate conversation with the owner.|Separate a requested challenge, an issued session and independent confirmation of identity.|Look for issuance plus out-of-band evidence of unauthorised use. Prompt counts alone cannot show compromise.|Which event granted access? Which source independently questions it?
17|ACL|A person can get permission directly or by being on a team. The effective role is what they can actually do.|Compare the end of the approved exception with inherited permissions after that time.|Check the entitlement window in UTC against the effective principal permission set, including transitive grants.|Find the approval deadline and the final access decision after it.
13|Telemetry|A sensor writes down events. A collector brings the records to a central screen. A queue is a line of records waiting to move.|Compare source event time, last accepted time and queue depth for the same sensor.|Distinguish generation, ingestion and alert evaluation. Verify the coverage interval across all three.|Find the latest event at the source and compare it to what the central collector has received.
19|Containment Egress|Isolation limits where a laptop can send data. A blocked attempt means something tried to connect and was stopped on that path.|Match the device ID on the endpoint finding and the later network decision.|Correlate endpoint execution evidence with post-isolation egress controls. Avoid inferring successful transfer.|Follow H2 across the endpoint and network records in time order.
12|Activation Terraform|Staging is a practice area. Production affects real visitors. Read where the change will run and where it is allowed to run.|The environment name and activation target are separate settings. Compare the change reference and target network.|Check change scope against the proposed activation network and version pair. A successful validate step does not confer approval.|Match C7 in the change ticket and plan. Look for the target setting.
19|Artifact ACL|A screen can hide a value while the underlying file still contains it. A reader is someone with permission to open that file.|Compare artifact classification with the access list. Access does not establish that the file was read.|Distinguish sensitive data at rest, effective read access and evidence of actual disclosure.|Which two records describe the contents and audience of the same file?
13|Cohort Telemetry|One group got an update. To compare errors fairly, ask how many failed out of the same number of requests before and after.|Compare the change time and error rate for the same rollout group. The unchanged group is a useful control.|Compare within-cohort rates across the release boundary and examine a reference cohort before assigning causation.|Find the rollout record and the before-and-after metric for the updated group.`.split('\n').map(v=>v.split('|'))
function readDesk(i){
 let [j,terms,a,b,c]=deskLessons[i]
 return '<details class="briefing decoder"><summary>How to read this · '+lessons[j].id+' '+lessons[j].title+'</summary><p>'+dText(a,b,c)+'</p>'+termLinks(terms)+btn('Study this concept','lesson('+j+')','active')+'<p><small>Return via Desk to resume your case.</small></p></details>'
}
function deskFeedback(i){
 let r=caseBook[i].run,c=incidents[i],s=r.step,ok=r.feedback==='pass'
 if(r.feedback==='hint')return '<p class=advice>'+[deskLessons[i][5],'Prefer the narrowest safe action. Keep evidence and involve the owner.','Check the original failure and make sure legitimate use still works.'][s]+'</p>'
 if(!['pass','retry'].includes(r.feedback))return ''
 return '<div class="advice '+(ok?'right':'')+'"><b>'+(ok?'Good call':'Try again')+'</b>'+r.choices.map(k=>'<p>'+String.fromCharCode(65+r.order[s].indexOf(k))+' · '+c[k][1]+'</p>').join('')+(ok?btn(['Choose response →','Verify outcome →','Write handover →'][s],'advanceCase('+i+')'):'')+'</div>'
}
