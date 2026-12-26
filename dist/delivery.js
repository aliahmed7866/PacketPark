const dmGuide=[
['Workspace','The shop’s application boundary. It groups the product, contract, access group, shared assets and environments. This is distinct from a Terraform workspace that stores state.','akamai_deliverymanager_workspace'],
['Hostname set','The container groups service hostnames. A version describes domains, TLS and routing. The public service name is what visitors type. The edge hostname is the DNS target.','akamai_deliverymanager_hostname_set'],
['Environment','A configuration track with its own versions. The environment version defines origins and the ordered rule sets. A profile limits where it can activate.','akamai_deliverymanager_environment'],
['Rule set','This custom container belongs to one environment. Its version contains rules, matching conditions and behaviours. Pin the intended version in the environment’s rule order.','akamai_deliverymanager_custom_rule_set'],
['Activation','Select the network and versions. An active environment must also have a routed, active hostname set on the correct network to serve that name. Public DNS cutover is separate.','akamai_deliverymanager_active_state']]
function dmMap(i=0){work(intro('Akamai · beta','Build the shop’s delivery configuration','A workspace groups the shop’s delivery settings. Each container has a name. Save settings in a version, then activate the versions you want on the target network.')+panel('Delivery Manager components',makeTabs(dmGuide.map(a=>a[0]),i,'dmMap')+box(dmGuide[i][0],dmGuide[i][1])+code(dmGuide[i][2]+(i>0&&i<4?'\n'+dmGuide[i][2]+'_version':''))+info('Coming from Property Manager?','Separate the jobs that you may associate with a property. Delivery Manager splits domain routing, environment versions, reusable settings and activation. A workspace variable set version can hold shared variables. This is a conceptual comparison, not a direct resource migration. The December 17 beta announcement lists hostname transfers as UI-only.')+info('Profiles and networks','One production environment can coexist with testing and development environments. A Production or Testing profile can use staging or production. A Development profile uses AKAMAI_DEVELOPMENT. An environment name alone never proves where it is active.')+info('Versions, cloning and merges','Cloning gives a new environment a starting point. Compare source and target versions, resolve conflicting settings, origins, variables and rules, then create a new target version. Merging does not itself activate the target. Preserve the known-good versions for recovery.'))+panel('Wire a staging deployment',ptext('The goal is to test production configuration v3 on staging with hostname set v2 and image rule v5. The public CNAME must stay unchanged.')+sel('dmEnv','Production environment points to',['Rule set container only','Image rules v5 plus origin.example.net'],0)+sel('dmHost','Hostname set v2 routes shop.example.com to',['The production environment','A Terraform state file','The contract ID'],1)+sel('dmNet','Network and activation selection',['Development · environment only','Production · both versions','Staging · environment v3 and hostname set v2'],0)+sel('dmCut','Public DNS',['Replace the traffic alias now','Leave unchanged during this test'],0)+btn('Check routing graph','checkGraph()')))}
function checkGraph(){clearWork();let p=[num('dmEnv')===1,num('dmHost')===0,num('dmNet')===2,num('dmCut')===1],s=['Pin v5 in the environment version alongside the origin.','A hostname route selects an environment.','Both intended versions must be active on staging for this rehearsal.','The task is a staging test. Keep public DNS as it is.'];if(p.includes(false))signal(false,s[p.indexOf(false)]);else won('Staging can now use the shop hostname, environment v3, image rules v5 and the correct origin. Customer traffic stays on its existing path.')}
function dmHcl(){work(panel('Draw dependencies with references',ptext('A workspace and environment are being created together. A repeated string cannot tell Terraform that it must create one before the other. Choose the expressions to build an explicit reference chain.')+info('Provider setup and authentication','Akamai’s beta setup guide lists akamai/akamai and akamai/delivery-manager-preview. Declare provider sources in required_providers. Configure authentication using a protected EdgeGrid profile outside your configuration. Use an explicit provider reference for a non-default local provider name. Check supported plugin versions and entitlement before real use.')+sel('dmRef','Environment workspace_name',['"shop"','akamai_deliverymanager_workspace.shop.workspace_name','var.unrelated_name'],0,'drawHcl()')+sel('dmRule','Environment version rule order',['image rules v1 · old','image rules v5 · approved'],0,'drawHcl()')+sel('dmNetwork','Activation network',['AKAMAI_PRODUCTION','AKAMAI_STAGING','AKAMAI_DEVELOPMENT'],0,'drawHcl()')+'<div id=hclExample></div><small>Illustrative excerpts with fictional IDs. Existing hostname and rule versions are assumed. This is not a complete provider configuration.</small>'+buttons(btn('Preview staging plan','dmPlan()'),soft('Reset','workshop(9)'))+'<div id=dmPlan></div>')+info('What if I reference a version number as a literal?','A literal 5 identifies a version but has no graph edge to the object that created it. For resources in the same apply use exported attributes where supported or model hidden dependencies with depends_on. Inspect the actual version numbers and plan before activation.')+info('What does apply mean for delivery?','Terraform reconciles the declared resources. Version creation alone is separate from deployment. Including an activation resource can cause an actual activation during apply. Approve that plan separately from content edits. Check network status and customer behaviour afterwards.'));drawHcl()}
function drawHcl(){clearWork();$('#dmPlan').innerHTML='';let w=val('dmRef')==='1'?'akamai_deliverymanager_workspace.shop.workspace_name':val('dmRef')==='0'?'"shop"':'var.unrelated_name',r=num('dmRule')?5:1,n=$('#dmNetwork').selectedOptions[0].textContent
$('#hclExample').innerHTML=code('terraform {\n  required_providers {\n    dm = {\n      source  = "akamai/delivery-manager-preview"\n      version = "= 1.0.0"\n    }\n  }\n}\nprovider "dm" {\n  edgerc = "~/.edgerc"\n  config_section = "default"\n}\nresource "akamai_deliverymanager_workspace" "shop" {\n  provider = dm\n  workspace_name = "shop"\n  default_group_id = "12345"\n  product_id = "Download_Delivery"\n  contract_id = "LAB-ONLY"\n}\nresource "akamai_deliverymanager_environment" "live" {\n  provider = dm\n  workspace_name = '+w+'\n  environment_name = "live"\n  profile = { use_case = "PRODUCTION" }\n}')+code('# Inside an environment version\nrule_set_order = [{\n  rule_set_name = "images"\n  namespace = "CUSTOM_RULES"\n  enabled = true\n  version = '+r+'\n}]\n\n# Inside an activation, assuming existing versions\nnetwork = "'+n+'"\nenvironment_name = "live"\nenvironment_version = 3\nhostname_sets = [{ hostname_set_name = "web", version = 2 }]')}
function dmPlan(){let a=num('dmRef')===1,b=num('dmRule')===1,c=num('dmNetwork')===1;$('#dmPlan').innerHTML=code('Conceptual plan · no API calls\n'+(a?'workspace → environment':'Missing dependency on workspace')+'\nImage rules v'+(b?5:1)+'\nTarget '+$('#dmNetwork').selectedOptions[0].textContent);if(a&&b&&c)won('The graph models the workspace dependency. The intended rule and staging target match the approved release.');else signal(false,!a?'Choose the workspace attribute reference. A variable is independent of the new workspace.':!b?'The release requests rule version 5.':'Test a Production profile on staging before live deployment.')}
const apiBase='/delivery-manager/v1',samplePayload={workspaceName:'shop',contractId:'LAB-ONLY',productId:'Download_Delivery',defaultGroupId:'12345',environmentName:'production',serviceHostnames:['shop.example.com'],hostnameSetName:'web',originHostname:'origin.example.net'}
let job
function dmApi(){job={step:0,out:['Ready · local simulator only. No authentication required.'],data:null};clearWork();drawApi()}
function drawApi(){let s=job.step,route=['POST /workspace-onboarding','GET /batch/status/42','GET /batch/status/42','DNS validation record','GET /workspaces/shop/hostname-sets/web/versions/1?includeDomStatus=true','POST /workspaces/shop/activations','GET the activation Location','Verify staging'][s],actions=['Send request','Advance by Retry-After and poll','Advance and poll again','Publish the selected lab record','Check domain status','Request activation','Poll returned Location','Test staging']
let fields=s===0?sel('apiMethod','HTTP method',['GET','POST'],0)+'<p>Repair the missing group ID using <b>"12345"</b>. Keep the remaining sample values. Do not paste real data.</p>'+editPad('payload',JSON.stringify({...samplePayload,defaultGroupId:''},null,2),290)+soft('Fill example',"restorePayload()")+sel('fault','Simulated outcome',['Normal batch','Inject a command failure'],0):s===3?sel('proof','Which DNS change proves control?',['Switch the customer traffic CNAME','Copy the returned validation CNAME pair'],0):s===5?sel('apiNet','Activate v1 of production and routed web v1 on',['AKAMAI_DEVELOPMENT','AKAMAI_STAGING','AKAMAI_PRODUCTION'],0):s===7?sel('smoke','What establishes release readiness?',['Batch status alone','Confirm TLS readiness and request the expected page on staging'],0):''
work(panel('Onboard shop.example.com',ptext('Quickstart submits a batch. Follow its status, prove control and activate on staging. This API exercise is independent of the Terraform scenario.')+info('Before making real API calls','Delivery Manager is in beta. Verify access to the contract, group and product. Use EdgeGrid authentication with appropriately scoped permissions. The guide specifies a 131072-byte signing body setting for affected EdgeGrid clients. The mock never accepts keys or sends requests.')+flow(['Request','Batch','Poll','Proof','Verify','Activate','Poll','Test'],s)+code(route.replace(' /',' '+apiBase+'/'))+fields+buttons(btn(actions[s],'sendMock()'),soft('Restart','dmApi()'))+'<div id=apiFeedback aria-live=polite></div><pre class=term>'+htmlSafe(job.out.join('\n\n'))+'</pre>')+info('Required fields vs this lab','The onboarding API requires workspaceName, contractId, productId, defaultGroupId and environmentName. Adding serviceHostnames creates hostname components. The lab also requests a named hostname set and origin. Only the supplied fictional values are accepted.')+info('How should an automation client react?','Treat 202 as acceptance. Follow Location and wait Retry-After between polls. Stop on terminal failure, inspect the failed command and reconcile uncertain results before repeating a write. Never assume a timed-out POST failed. Cap retries and log only sanitised IDs and outcomes.')+info('Where do I inspect a version?','GET /delivery-manager/v1/workspaces/shop/environments/production/versions lists versions. Append /1 to read the first. Check each routed hostname set version separately. After activation create another version for edits. The validation alias and traffic CNAME have distinct purposes.'))}
function sendMock(){let s=job.step,err=t=>{$('#apiFeedback').innerHTML=notice(false,t);$('#apiFeedback').scrollIntoView({block:'nearest'})}
if(s===0){if(!num('apiMethod'))return err('Choose POST to create this onboarding job. GET reads an existing resource.');let j;try{j=JSON.parse(val('payload'))}catch{return err('Invalid JSON. Check quotation marks, commas and braces.')}for(let k in samplePayload)if(JSON.stringify(j?.[k])!==JSON.stringify(samplePayload[k]))return err('Check '+k+'. '+(k==='defaultGroupId'?'Use the numeric string "12345" for this group.':'Use Fill example to restore the shop scenario.'));job.fail=num('fault');job.data=true}
if(s===2&&job.fail){job.out.unshift('ERROR · new-environment failed in fixture. Later commands CANCELLED. Earlier batch actions rolled back.');job.step=0;drawApi();return err('The batch failed. Inspect the command result, fix the input and use Normal batch. This rollback behaviour is specific to Quickstart.')}
if(s===3&&!num('proof'))return err('Use the challenge record. Moving visitor traffic is a separate release decision.')
if(s===5&&num('apiNet')!==1)return err('The production profile needs AKAMAI_STAGING for this rehearsal. Development has a dedicated network.')
if(s===7&&!num('smoke'))return err('The batch only created components. Check the actual TLS result and the delivered response.')
job.out.unshift(['202 Accepted · Location: /delivery-manager/v1/batch/status/42\nRetry-After: 5 · statusId: 42 · PENDING','200 · PROCESSING · workspace created · Retry-After: 5','200 · COMPLETE · production v1, web v1\nvalidationCname: _proof.shop.example.com → proof.example.net (fixture)','Challenge published in simulated DNS. Public traffic unchanged.','Ownership: VALIDATED · certificate checks may continue after activation.','Activation queued · follow the returned Location.','Activation complete · environment v1 and web v1 on staging.','TLS ready · GET / → 200 · shop content verified.'][s]);if(s<7)job.step++;drawApi();if(s===7)won('The staging release is verified. A production activation and customer DNS change are separate decisions.')}
const lifetimes=[60,300,3600]
function dmRules(){
 const t=Release.ticket()
 work(Release.summary(t)+panel('Which rule wins?',ptext('Apply the general 60-second default first. Give the public image its approved lifetime. Keep orders out of shared storage.')+
  sel('order','Rule order from top to bottom',['Orders → Images → All','All → Images → Orders'],0,'ruleTrace()')+
  sel('policy','Orders behaviour',['Cache 60 s','Do not store'],0,'ruleTrace()')+
  sel('duration','Images behaviour',lifetimes.map(n=>'Cache '+n+' s'),0,'ruleTrace()')+
  '<div id=ruleTrace></div>'+btn('Run all three assertions','ruleTrace(true)'))+
  info('What does the trace assume?','This model takes the last matching cache behaviour on each host. A separate header edit could still apply. Check product and version rules before using this ordering elsewhere.'))
 ruleTrace()
}
function ruleTrace(check=false){
 const t=Release.ticket(),rules=[['All',null,'/',60],['Images',t.host,t.path,lifetimes[num('duration')]],['Orders',t.control,'/account/',num('policy')?0:60]]
 if(!num('order'))rules.reverse()
 let good=true
 $('#ruleTrace').innerHTML=[[t.control,'/help',60],[t.host,t.path,t.ttl],[t.control,'/account/orders',0]].map(([h,p,want])=>{
  const a=rules.filter(([,host,path])=>(!host||host===h)&&p.startsWith(path)),v=a.at(-1)[3],ok=v===want
  good=good&&ok
  return notice(ok,'<b>'+h+p+'</b> · '+a.map(x=>x[0]).join(' → ')+'<br>Final behaviour · '+(v?v+' seconds':'no storage'))
 }).join('')
 clearWork()
 if(!check)return
 if(Release.active()){
  Release.revoke('b11')
  const missing=Release.need('b11')
  if(missing||!good)save()
  if(missing)return signal(false,missing)
 }
 if(!good)return signal(false,'Check the last matching rule, its host and the lifetime on the ticket.')
 Release.mark('b11')
 won('Only the public image gets '+t.ttl+' seconds. The two controls retain their original policy.')
}
function dmDev(){work(panel('Test without switching public DNS',ptext('The staging certificate covers shop.example.com. The Development version is activated on AKAMAI_DEVELOPMENT. Configure the local model to show its new banner only to test users.')+sel('devURL','URL, TLS SNI and HTTP Host',['test-target.example.net','shop.example.com'],0)+sel('devConnect','Connection destination',['Production DNS','Assigned staging test DNS target'],0)+sel('devRoute','Akamai-Env-Target on each request',['Absent','Simulated environment marker'],0)+sel('devNames','Service hostname membership',['Development only','Active on both staging and development'],0)+btn('Trace test request','traceDev()')+'<div id=devTrace></div>')+info('Why keep the service hostname?','TLS happens before HTTP. The edge uses staging TLS settings before it can read the environment marker. Keep the visitor name in the URL, SNI and Host. The marker then selects the development configuration. A real environment token is sensitive. Never enter one here.'))}
function traceDev(){clearWork();let a=['devURL','devConnect','devRoute','devNames'].map(num),errors=['The certificate covers the service hostname. Preserve it.','A normal production connection does not reach the test target.','The staging connection has no development routing data.','The service name needs to be available on both sides.'];let e=a.indexOf(0);$('#devTrace').innerHTML=code('Name: '+(a[0]?'shop.example.com':'test-target.example.net')+'\nDestination: '+(a[1]?'staging target':'production')+'\nEnvironment marker: '+(a[2]?'[SIMULATED]':'absent')+'\nResult: '+(e<0?'200 · development banner':'fixture did not reach development'));if(e<0)won('The customer identity stayed constant. The connection destination and environment marker selected the test version.');else signal(false,errors[e])}
const mockRows=[['/img/bag.webp?size=S','image/webp','public, max-age=3600','Image S · 20 KB'],['/account/orders','application/json','private, no-store','Example order · 123'],['/help','text/html','public, max-age=60','Returns and exchanges']]
let httpSelection=0,replays=[]
function burpLab(){httpSelection=0;replays=[];burpDraw()}
function burpDraw(){work(panel('Read a request like a support engineer',ptext('This Burp Suite exercise models Proxy history and Repeater using fixed examples. Nothing leaves Packet Park. Select the image, replay two sizes and compare the returned representations.')+box('1 · HTTP history','History records the conversation. Select a row to inspect the request method, path, status and response type.')+mockRows.map(([p,t],i)=>btn('GET '+p+' · 200 · '+t,'selectReplay('+i+')','option '+(i===httpSelection?'pick':''))).join('')+code('GET '+mockRows[httpSelection][0]+' HTTP/1.1\nHost: shop.example.com\n\nHTTP/1.1 200 OK\nContent-Type: '+mockRows[httpSelection][1]+'\nCache-Control: '+mockRows[httpSelection][2])+btn('Send to simulated Repeater','loadReplay()')+'<div id=replay></div>')+info('Where do cookies and TLS fit?','A browser may carry session cookies and authorisation headers. Treat captured messages as private. Use sanitised fixtures in training. An HTTPS response has already passed transport checks before the HTTP status can be interpreted.')+info('Can an HTTP 200 prove correctness?','No. Check the expected representation, privacy headers and application outcome. A large image request that receives a small image is wrong even when the status is 200.'))}
function loadReplay(){$('#replay').innerHTML=box('2 · Repeater','Keep the same method and hostname. Compare safe requests one change at a time.')+(httpSelection===0?sel('size','Image size',['S','L'],0):'')+buttons(btn('Replay fixture','playMock()'))+'<div id=replies aria-live=polite></div>';$('#replay').scrollIntoView({block:'nearest'})}
function playMock(){let [path,type,cc,body]=mockRows[httpSelection],large=!httpSelection&&num('size')===1;if(large){path=path.replace('=S','=L');body='Image L · 94 KB'}replays.unshift({path,body,cc});$('#replies').innerHTML=code(replays.slice(0,5).map(x=>'GET '+x.path+' → 200\n'+x.cc+'\n'+x.body).join('\n\n'));if(['S','L'].every(v=>replays.some(r=>r.path.endsWith('='+v))))$('#replies').innerHTML+=box('3 · Explain the comparison','Which part must distinguish the two image representations in this caching model?')+buttons(act('Response status alone','explainReplay(false)'),act('Size in the cache key','explainReplay(true)'));else $('#replies').innerHTML+=ptext('Select the image and replay both S and L.');$('#replies').scrollIntoView({block:'nearest'})}
function explainReplay(ok){if(ok)won('The status and content type match. The size changes the body, so the shared cache must preserve that distinction.');else signal(false,'Both responses have status 200, yet the body sizes differ. Compare the query parameters.')}
let suiteCount=0
let failedSuite
function regressionLab(){
 suiteCount=0
 const t=Release.ticket()
 failedSuite=Release.active()&&Release.valid(state.study.failedSuite)&&Array.isArray(state.study.failedSuite.results)&&state.study.failedSuite.results.length===5?state.study.failedSuite:null
 work(Release.summary(t)+panel('Test the candidate',ptext(Release.active()?
  'Run the broken defaults. Diagnose why the second size fails, then repair and retest. The first failed run stays here until reset.':
  'Practice accepts a correct first run. Try the broken defaults to see what changes.')+
  sel('regKey','Representations',['Ignore size','Preserve size'],0,'clearSuite()')+
  sel('regOrders','Account rule',['Inherit shared default','Explicit private, no-store'],0,'clearSuite()')+
  sel('regImg','Image TTL',lifetimes.map(n=>n+' seconds'),0,'clearSuite()')+
  '<div id=suiteCause></div>'+buttons(btn('Run regression suite','runSuite()'),soft('Reset','resetSuite()'))+
  '<div id=suiteRes aria-live=polite></div>')+info('Reading a comparison','A status of 200 can hide a wrong body. Compare size, freshness and storage separately. Each size order starts cold. In the account test, two authorised users request their own body. A permissive policy makes this simulated cache reuse the first response. A header alone cannot prove a real disclosure. The help page is a control.'))
 if(failedSuite)suiteCause()
}
function resetSuite(){
 if(Release.active()){delete state.study.failedSuite;Release.revoke('b14');save()}
 workshop(14)
}
function suiteCause(){
 $('#suiteCause').innerHTML=sel('diagnosis','What caused S to reach the L request?',
  ['Choose a cause','TTL too short','Both sizes used the same key','The account bypassed storage'],0)
}
function clearSuite(){clearWork();$('#suiteRes').innerHTML='<p>Candidate changed. Run the suite again.</p>'}
function suiteRows(t,separate,privateOrders,ttl){
 const orders=exclude=>{
  const stored=new Map()
  const bodies=['A','B'].map(user=>{
   if(!exclude&&!stored.has('orders'))stored.set('orders',user)
   return stored.get('orders')||user
  })
  return (exclude?t.policy:'public, max-age=60')+' · A gets '+bodies[0]+' · B gets '+bodies[1]
 }
 const series=(a,b)=>[a,b,a,b].map(size=>separate?size:a).join(' ')
 return [
  ['Size S first','S L S L',series('S','L'),'S L S L'],
  ['Size L first','L S L S',series('L','S'),'L S L S'],
  ['Image TTL','60 s',ttl+' s',t.ttl+' s'],
  ['Orders · users A and B',orders(true),orders(privateOrders),orders(true)],
  ['Help','200 · 60 s','200 · 60 s','200 · 60 s']]
}
function runSuite(){
 clearWork()
 const t=Release.ticket(),rows=suiteRows(t,num('regKey')===1,num('regOrders')===1,lifetimes[num('regImg')])
 const fails=rows.filter(x=>x[2]!==x[3]),base=failedSuite?.results
 $('#suiteRes').innerHTML='<h3>Run '+(++suiteCount)+' · '+(5-fails.length)+' / 5 passed</h3>'+
  rows.map(([n,b,c,w],i)=>notice(c===w,'<b>'+(c===w?'PASS':'FAIL')+' · '+n+'</b><br>'+
   (base?'First failure '+htmlSafe(base[i])+(base[i]===c?' · unchanged':' → '+c):'Previous release '+b+' → Candidate '+c)+'<br>Expected '+w)).join('')
 if(Release.active()){
  Release.revoke('b14')
  const missing=Release.need('b14')
  if(missing){save();return signal(false,missing)}
  if(!base&&fails.length===4&&num('regImg')===0){
   state.study.failedSuite=failedSuite={...t,results:rows.map(r=>r[2])}
   suiteCause()
  }
  save()
  if(!failedSuite)return signal(false,'Record the broken defaults first. Reset and run before changing any settings.')
  if(!fails.length&&num('diagnosis')!==2)return signal(false,'What did the second request share with the first? Select a cause and rerun.')
 }
 if(fails.length)return signal(false,'Hold release. '+fails.map(x=>x[0]).join(' · ')+' failed. Check which input changes the body and which changes its lifetime.')
 Release.mark('b14',{failedFirst:true,identity:true,private:true,freshness:true})
 won('Both sizes survive a change in order. The agreed '+t.ttl+' seconds apply to the image. Orders stay private.')
}
let aiIndex=0,aiHits=[]
const aiCases=[
['“Sensitive order data definitely leaked.”','One synthetic response had public, max-age=60. There is no evidence of storage or delivery to a second user.','Flag the policy failure, hold the release and investigate exposure','A permissive header violates the intended policy. It is not proof that another person saw data.',['Confirm a breach immediately','Dismiss because HTTP returned 200']],
['“The edge blocked checkout.”','The matching edge reference records ALERT and forwarding. The application recorded 403 for the same reference.','Attribute the observed denial to the application','The model confused a logged warning with a denial. Time, reference and the forwarding decision identify the source.',['Disable the edge policy','Trust the AI conclusion because the status was 403']],
['“The update is safe to run everywhere.”','The report cites an unofficial copy with no verified provenance, signed release evidence or approved scope.','Keep it offline and request a provenance and scope review','A version number alone cannot establish safety. Require a trusted source, review of permissions, isolation and accountable approval.',['Assume the newest copy is safe','Allow production testing based on a high confidence score']],
['“The report is ready for a public ticket.”','The report contains customer identifiers and raw authorisation headers.','Restrict access, redact the report and follow the exposure process','Keep minimum necessary evidence. Notify the responsible team if secrets were exposed and handle them under the incident plan.',['Publish the unmodified report','Share all raw data with an external model']]]
function aiLab(){aiIndex=0;aiHits=[];drawAI()}
function drawAI(){let [claim,evidence,best,why,other]=aiCases[aiIndex];work(panel('Review an AI security report',ptext('Review fictional AI findings and check what the evidence supports. This exercise runs entirely inside Packet Park. It uses no live agent, scanner or customer data.')+info('Can I assume a release is safe?','A release label alone cannot establish safety. Verify publisher identity, independent assurance, update history and data handling with your security team. Use fictional records for practice.')+flow(['Evidence','Attribution','Provenance','Privacy'],aiIndex)+box('AI claim',claim)+'<div class=note><b>Evidence available</b><br>'+evidence+'</div>'+shuffle([0,1,2]).map(j=>btn(j?other[j-1]:best,'judgeAI('+j+')','option')).join('')+'<div id=judgement></div>'))}
function judgeAI(j){let correct=!j;$('#judgement').innerHTML=notice(correct,aiCases[aiIndex][3])+(correct&&aiIndex<3?btn('Next finding','nextClaim()'):'');if(correct){if(!aiHits.includes(aiIndex))aiHits.push(aiIndex);if(aiHits.length===4)won('The review distinguishes observed facts from inferred impact and protects private evidence.')}}
function pipelineLab(){
 const t=Release.ticket(),integrated=Release.active(),missing=integrated&&Release.need('b16')
 if(missing)return work(Release.summary(t)+panel('Hold promotion',missing)+
  btn('Try independent R17 practice',"Study.start('testing','b16')",'soft'))
 sequence('Release '+t.id+' · '+t.ttl+' seconds',Release.summary(t)+(integrated?'Rehearse the tested change. Introduce a fault at the gate and decide how to recover.':'Rehearse an independent one-hour change.'),[
['Diff','Which change belongs in this pull request?',['Scope '+t.ttl+' seconds to '+t.host+t.path+' and preserve the account exception','The small diff protects the privacy boundary.'],['Use '+(integrated?3600:300)+' seconds for the image','Compare the new lifetime to the ticket. The two releases have different requirements.'],['Change DNS and TLS at the same time','Unrelated changes make failures harder to attribute.']],
['Plan','CI shows a workspace replacement alongside the TTL edit.',['Stop and reconcile the unexpected replacement','Review found an unrelated name change. It was reverted.'],['Approve the whole plan','A workspace replacement is not part of the ticket.'],['Ignore Terraform state','The binding is important to understand the replacement.']],
['Apply','A peer approves a corrected saved plan that only creates a candidate version.',['Apply that reviewed artifact and inspect the new version','The version exists. A traffic change is still separate.'],['Apply a different unreviewed change','That breaks the link between review and execution.'],['Assume the candidate is already live','A version can exist without activation.']],
['Test','The staging activation returns an asynchronous acknowledgement.',['Poll to completion, verify TLS and run behaviour checks','Test traffic reaches the staging version.'],['Move production DNS now','Accepted work can still fail.'],['Keep posting the same activation','Repeated writes can create conflicts.']],
['Versions','Staging tested '+Release.pair(t)+'. Production proposes live v2 + web v1.',
 ['Hold for tests on the changed pair','The release owner restores the approved pair and confirms the staging results.'],
 ['Use the latest version','A different environment version can change the response.'],
 ['Check only the hostname','The same hostname can point at different rules.']],
 ['Gate','A fault is injected after the green run. All responses return 200 but the order response is public.',['Block, fix the privacy rule and rerun the suite','A fresh candidate passes all assertions.'],['Promote because every status is 200','Status alone cannot verify privacy.'],['Skip account tests','This would hide the failed requirement.']],
['Live','The approved production activation completes. What should the pipeline verify?',['Check live content, origin load, errors and private-route behaviour','The rollout detects rising origin errors on a critical route.'],['Close the ticket immediately','A successful deployment alone does not prove service health.'],['Switch the origin to an unrelated host','That adds an unreviewed change.']],
['Recovery','The approved rollback threshold is met.',['Restore the known-good compatible versions under the rollback plan and verify recovery','Record affected versions, checks, times and cause. Reconcile Terraform with the restored configuration.'],['Edit Terraform state to say the old version is live','State edits do not restore delivery.'],['Assume a purge rolls back rules','A purge affects cached content, not the active configuration.']]],t.id+' rolled back to the previous delivery path. Verify the live route, origin load and both users’ private responses. Check existing copies separately and invalidate affected keys if needed.',()=>{if(integrated)Release.mark('b16')})}
