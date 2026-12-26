const stops=['terraform','terminal','expressions','modules','state','maintenance','hcp','tfexam','delivery','dmhcl','api','rules','development','burp','regression','artex','pipeline']
const courses=[
['Terraform Associate 004','Work through eight topics and 37 questions.'],
['CLI practice','Change a simulated cache lifetime from 60 to 300 seconds.'],
['HCL playground','Generate Akamai cache rule versions from a map of sites.'],
['Providers and modules','Select the account a child module uses and read its output.'],
['Drift and locking','Compare the file, saved state and live setting after a manual change.'],
['Adopt a resource','Import an existing object and investigate a risky plan.'],
['HCP Terraform','Review a run, handle sensitive values and approve a change.'],
['Terraform practice exam','Mixed questions, targeted review and explanations.'],
['Delivery Manager map','Build an Akamai workspace and connect its versioned components.'],
['Delivery Manager in HCL','Connect provider resources and inspect a staging plan.'],
['API workbench','Repair a JSON request, follow the batch and validate a domain.'],
['Rules simulator','See which caching rule wins and why.'],
['Development routing','Route a test while preserving the visitor’s hostname.'],
['Burp Suite basics','Read HTTP history and replay fictional shop requests.'],
['Regression testing','Compare a baseline and a candidate against test assertions.'],
['ARTEX and AI review','Assess AI claims against evidence and decide what to report.'],
['Release rehearsal','Run a fictional change from code review to rollback.']]
const learn=state.build??={done:[],correct:[],review:[],runs:[]}
const htmlSafe=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const code=v=>'<pre>'+htmlSafe(v)+'</pre>',act=(t,f)=>btn(t,f,'tbtn'),buttons=(...a)=>'<div class=ribbon>'+a.join('')+'</div>',makeTabs=(names,i,f)=>'<div class=tabs>'+names.map((t,j)=>btn(t,f+'('+j+')',j===i?'active':'soft')).join('')+'</div>'
function studioRow(){return row(2,'Terraform × Akamai','Delivery Manager · '+dmState.passed+'/9 tickets · Automation labs '+learn.done.length+'/'+stops.length,'studio()').replace('class="row"','class="row buildrow"')}
function tfRow(){return row(6,'Terraform Associate 004',learn.correct.length+' / '+tfChecks.length+' checks passed · '+learn.review.length+' to retry','workshop(7)')}
function studyRow(i){return row(i<8?2:i<13?3:4,courses[i][0],courses[i][1],'workshop('+i+')',learn.done.includes(i)?'<span class=badge>✓</span>':'')}
const studyGroups=['Terraform Associate','Akamai Delivery Manager','Testing and automation']
function studio(){
 const groups=studyGroups.map((t,j)=>{
  const ids=courses.map((_,i)=>i).filter(i=>(i<8?0:i<13?1:2)===j)
  return Layout.fold(t+' · '+ids.filter(i=>learn.done.includes(i)).length+'/'+ids.length,ids.map(studyRow).join(''))
 }).join('')
 page(5,'Automation lab',back('Labs','Layout.go(2)')+dmBanner()+groups+
  row(3,'Version sandbox','Test a new cache lifetime and roll back.','playCDN()')+
  Layout.fold('How the simulation works',scene('tf')+'<p>Choose settings, preview the changes and apply them in the simulator. Verify the result and answer the checkpoint. Only your progress is saved. No real services are changed. Use fictional values and never enter credentials.</p>'))
}
let activity=0
function workshop(i,topic=0){clearInterval(tfTimer);Trail.follow(i?'b'+i:'t'+topic);const guided=window.parkJourney?.isGuided();activity=i;learn.last=i;save();page(5,guided&&i===0?tfTopics[topic]:courses[i][0],(guided?'':back('Automation lab','studio()')+(i<13?dmLanding():'')+'<div class=tag>'+studyGroups[i<8?0:i<13?1:2]+' · '+(i+1)+' / '+stops.length+' · Simulation</div>')+(i&&i!==7?Coach.block('b'+i):'')+(guided&&i?Layout.fold('Workshop guide',workshopLead(i),state.depth===2):workshopLead(i))+'<div id=bodywork></div><div id=runoutput aria-live=polite></div><div id=finishwork></div><div id=sources></div>'+(guided?'':'<div class=ribbon>'+ (i?soft('← Previous','workshop('+(i-1)+')'):'')+soft('All activities','studio()')+(i<16?soft('Next →','workshop('+(i+1)+')'):'')+'</div>'));[()=>tfLearn(topic),tfTerminal,tfMap,tfModules,tfDrift,tfAdopt,tfCloud,tfExam,dmMap,dmHcl,dmApi,dmRules,dmDev,burpLab,regressionLab,aiLab,pipelineLab][i]();sources(i)}
function work(t){$('#bodywork').innerHTML=t}
function panel(t,b){return '<div class=card><h2>'+t+'</h2>'+b+'</div>'}
function signal(ok,msg){$('#runoutput').innerHTML=notice(ok,msg);$('#runoutput').scrollIntoView({block:'nearest'})}
function won(msg){if(!learn.done.includes(activity))learn.done.push(activity);save();refreshXP();$('#finishwork').innerHTML=notice(true,'<b>✓ Activity passed</b><br>'+msg)+(window.parkJourney?.isGuided()?'':activity<16?btn('Continue · '+courses[activity+1][0],'workshop('+(activity+1)+')'):btn('Back to the lab','studio()'));$('#finishwork').scrollIntoView({block:'nearest'})}
function clearWork(){$('#runoutput').innerHTML=$('#finishwork').innerHTML=''}
function flow(a,i){return '<div class=flow>'+a.map((v,j)=>'<span class="'+(j<i?'ok':j===i?'now':'')+'">'+(j<i?'✓ ':'')+v+'</span>').join('')+'</div>'}
function editPad(id,v,h=210){return '<textarea spellcheck=false class=codepad aria-label="Edit sample code" id="'+id+'" style="height:'+h+'px">'+htmlSafe(v)+'</textarea>'}
const tfBase='https://developer.hashicorp.com/terraform/',dmBase='https://techdocs.akamai.com/delivery-mgr/',tref='tutorials/certification-004/associate-review-004'
function sources(i){let links=i<8?[[tref,'Associate 004 objectives'],['cli/commands/plan','Execution plans'],['language','Terraform language'],['language/manage-sensitive-data','Sensitive data'],['cloud-docs','HCP Terraform']]:i<13||i===16?[['docs/welcome','Delivery Manager beta'],['docs/set-up-delivery-manager','Terraform setup'],['reference/get-started','API prerequisites'],['reference/quickstart','API quickstart'],['reference/post-create-activation','Activation'],['docs/test-development-environment','Development routing'],['https://techdocs.akamai.com/delivery-mgr-rules/docs/rule-configuration-logic','Rule logic'],['changelog/dec-17th-2026-introducing-multiple-environments-and-hostname-transfers','December release']]:i===13?[['https://portswigger.net/burp/documentation/desktop/tools/repeater','Burp Repeater'],['https://portswigger.net/burp/documentation/desktop/tools/proxy/http-history','HTTP history']]:i===14?[['https://techdocs.akamai.com/test-ctr/docs/functional-test','Test Center regression concepts'],['docs/test-development-environment','Development tests']]:[['https://www.cert.europa.eu/blog/from-penetration-testing-to-cyber-threat-beware-of-artex','CERT-EU advisory'],['https://www.reuters.com/world/china/chinese-developer-makes-artex-ai-agent-closed-source-after-korean-bank-hack-2026-10-09/','Reuters reporting']]
$('#sources').innerHTML='<details class="ref section"><summary>Sources and further reading</summary>'+links.map(([l,t])=>'<a rel=noopener target=_blank href="'+(l.startsWith('http')?'':i<8?tfBase:dmBase)+l+'">'+t+' ↗</a>').join('')+'</details>'}
let walkthrough
function sequence(heading,context,items,after,onPass){let k=0,log=[];function draw(){let current=items[k];work(panel(heading,ptext(context)+flow(items.map(x=>x[0]),k)+log.map(l=>'<div class=minor>✓ '+l+'</div>').join('')+(current?'<div class=case><h3>'+current[1]+'</h3></div>'+shuffle(current.slice(2).map((_,i)=>i)).map(n=>btn(current[2+n][0],'walkthrough('+n+')','option')).join('')+'<div id=why aria-live=polite></div>':box('Result',after))))}
walkthrough=n=>{let c=items[k];if(n){$('#why').innerHTML=notice(false,c[2+n][1]);return}log.push(c[2][1]);k++;draw();if(k===items.length){onPass?.();won(after)}};draw()}
