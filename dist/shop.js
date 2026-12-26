const shopPath=[
['01','Connect the provider','The delivery team gives you an empty working directory. Declare the Delivery Manager plugin under the local name dm and initialise the directory.','2a · 2b · 3b','The provider calls the service API. The local name dm can differ from its registry address. The beta guide uses a dedicated Delivery Manager source. The profile below is fictional.',
[['Registry source',['"hashicorp/akamai"','"akamai/delivery-manager-preview"','"akamai/akamai"'],1,'Select the dedicated Delivery Manager provider for this configuration. The general Akamai plugin has a separate source.']],
'terraform {\n  required_providers {\n    dm = {\n      source  = @0\n      version = "= 1.0.0"\n    }\n  }\n}\nprovider "dm" {\n  edgerc         = "~/.edgerc"\n  config_section = "training"\n}',
'What has init created at Akamai?',['No remote objects','An active environment','A public DNS record'],'Initialisation prepares providers and dependencies. Resource creation requires a later apply.','set-up-delivery-manager'],
['02','Give the shop a workspace','Create workspace shop on the fictional LAB-ONLY contract. The access team assigned group 12345. Use the provider you just installed.','1a · 2d · 4c','A Delivery Manager workspace groups your application assets. Terraform state records its binding. The HCP Terraform workspace that might run this configuration is a different thing.',
[['Provider reference',['akamai','dm'],1,'Use the local provider name from providers.tf.'],['Access group',['"98765"','"12345"'],1,'This lab account is entitled to group 12345 only. A valid string can still select the wrong group.']],
'resource "akamai_deliverymanager_workspace" "shop" {\n  provider         = @0\n  workspace_name   = "shop"\n  product_id       = "Download_Delivery"\n  contract_id      = "LAB-ONLY"\n  default_group_id = @1\n  description      = "Shop delivery"\n}',
'What identifies this object in Terraform state?',['akamai_deliverymanager_workspace.shop','LAB-ONLY','default_group_id'],'The type and local label form the address. The provider connects that address to the remote identity.','rc-workspace'],
['03','Wire the service containers','Create the live environment plus a web hostname set and an assets rule set. The site must be eligible for staging and later live traffic. Use a reference to the workspace.','4b · 4f · 5b','The environment holds delivery behaviour. The hostname set groups customer-facing names. An assets rule set belongs to its environment. A reference creates a dependency even if the text value is already known.',
[['Workspace expression',['"shop"','akamai_deliverymanager_workspace.shop.workspace_name'],1,'The string is equal today, but a reference tells Terraform to build the workspace first.'],['Profile',['"DEVELOPMENT"','"PRODUCTION"'],1,'Development has a dedicated test network. Select Production here to rehearse staging before the live rollout.']],
'resource "akamai_deliverymanager_environment" "live" {\n  provider         = dm\n  workspace_name   = @0\n  environment_name = "live"\n  profile          = { use_case = @1 }\n}\nresource "akamai_deliverymanager_hostname_set" "web" {\n  provider          = dm\n  workspace_name    = @0\n  hostname_set_name = "web"\n}\nresource "akamai_deliverymanager_custom_rule_set" "assets" {\n  provider         = dm\n  workspace_name   = @0\n  environment_name = akamai_deliverymanager_environment.live.environment_name\n  rule_set_name    = "assets"\n}',
'Which can be created in parallel after the workspace exists?',['Environment and hostname set','Environment and its child rule set','Workspace and its own dependent environment'],'The hostname set and environment depend on the workspace independently. The rule set still waits for the environment.','set-up-delivery-manager'],
['04','Set a five-minute TTL','The team wants public assets cached for 300 seconds. This dedicated hostname serves static files only. Set a five-minute lifetime for its first rule version.','4a · 4c · 4g','Rules hold behaviours, and the rule set version captures those rules. The provider accepts a duration string in this example. The validator here enforces the ticket as well as the supported values.',
[['Cache lifetime',['"1h"','"60s"','"5m"'],2,'Five minutes equals 300 seconds. The duration here is a quoted string.'],['Rule set',['"orders"','akamai_deliverymanager_custom_rule_set.assets.rule_set_name'],1,'Link the version to the assets container created in the previous apply.']],
'resource "akamai_deliverymanager_custom_rule_set_version" "assets" {\n  provider         = dm\n  workspace_name   = akamai_deliverymanager_workspace.shop.workspace_name\n  environment_name = akamai_deliverymanager_environment.live.environment_name\n  rule_set_name    = @1\n  rules = [{\n    name = "public-assets"\n    behaviors = [{\n      name    = "caching"\n      options = { ttl = @0 }\n    }]\n  }]\n}',
'The rule version exists. What is the customer seeing?',['The previous delivery path','A five-minute cache immediately','An automatic DNS change'],'A rule version is a stored configuration. An environment must select it and be activated with a routed hostname before it serves requests.','rc-custom-rule-set-version'],
['05','Publish an environment version','Attach the assets rule version returned by the last apply, v1. Send origin fetches to media-origin.example.net. The public hostname is assets.example.com.','4d · 4e · 4f','Origins and rule order are collections of objects. The example deliberately uses a version number recorded from a prior apply. A literal version by itself creates no graph dependency.',
[['Origin hostname',['"assets.example.com"','"media-origin.example.net"'],1,'The public hostname will point at the CDN. Use the distinct upstream here to avoid routing back into the delivery path.'],['Rule version',['2','1'],1,'Only assets v1 is recorded in the simulated inventory.'],['Enabled',['false','true'],1,'A disabled binding leaves the rule out of delivery.']],
'resource "akamai_deliverymanager_environment_version" "release" {\n  provider         = dm\n  workspace_name   = akamai_deliverymanager_workspace.shop.workspace_name\n  environment_name = akamai_deliverymanager_environment.live.environment_name\n  origins = [{\n    origin_name = "main"\n    options = { hostname = @0 }\n  }]\n  rule_set_order = [{\n    rule_set_name = akamai_deliverymanager_custom_rule_set.assets.rule_set_name\n    namespace     = "CUSTOM_RULES"\n    version       = @1\n    enabled       = @2\n  }]\n}',
'What is the risk of hard-coding a new rule version in the same apply that creates it?',['Terraform cannot infer that dependency from the number','Terraform will encrypt the number','Terraform automatically picks the newest version'],'When building together, reference a supported output attribute or model a hidden dependency explicitly. Here the version was created and checked in an earlier run.','rc-environment-version'],
['06','Route the hostname','Create web v1 for assets.example.com. Use the assigned Standard TLS edge hostname and route the set to live. Simulated ownership verification follows the apply.','3c · 4b · 6a','The service hostname is what the browser requests. The edge hostname is the DNS destination. The origin is a third name. A hostname set version describes routing and certificate settings.',
[['Service name',['"media-origin.example.net"','"assets.example.com"'],1,'The public host belongs in the hostnames list.'],['Edge target',['"assets.example.com"','"assets.example.com.edgesuite.net"'],1,'Use the assigned edgesuite.net fixture, not a self-reference.'],['Environment',['"dev"','akamai_deliverymanager_environment.live.environment_name'],1,'Route to the live environment object. The activation network comes later.']],
'resource "akamai_deliverymanager_hostname_set_version" "web" {\n  provider           = dm\n  workspace_name     = akamai_deliverymanager_workspace.shop.workspace_name\n  hostname_set_name  = akamai_deliverymanager_hostname_set.web.hostname_set_name\n  target_environment = @2\n  hostnames = [{\n    hostname = @0\n    certificate_configuration = { cert_provisioning_type = "DEFAULT" }\n    edge_hostname_configuration = {\n      edge_hostname_type = "STANDARD"\n      edge_hostname      = @1\n    }\n  }]\n}',
'What does the validation record accomplish here?',['Proves control for the hostname workflow','Switches all visitor traffic','Activates every environment'],'Control verification and the eventual customer traffic alias are separate changes. A successful validation does not prove that the deployed TLS certificate is ready.','rc-hostname-set-version'],
['07','Activate staging','Deploy live v1 and web v1 to staging. The production site must still use its legacy origin. Confirm the staging TLS identity and test reuse and expiry.','3d · 3e · 7b','The environment name live does not choose the network. An activation selects actual versions and the target network. In this exercise the first fetch warms a single empty cache.',
[['Network',['"AKAMAI_PRODUCTION"','"AKAMAI_STAGING"'],1,'This release is approved for staging only. Choose staging even though the environment is named live.'],['Hostname set version',['2','1'],1,'Activate the assigned web v1 alongside live v1 on staging.']],
'',
'An apply finished. What evidence best verifies this release?',['Check activation status, certificate and the actual response on staging','Only count resources in state','Only check that the plan was saved'],'A control-plane action is only one part of the workflow. Check the delivered response and correct network as well.','rc-activation'],
['08','Handle an out-of-band edit','The support team changed the workspace description to Shop delivery EU in Control Center. Keep that approved edit. Record it in state without changing the remote object, then align your code.','6b · 6d · 7b','The remote object has changed independently. A refresh-only plan can record the observed description. It cannot rewrite your configuration file. Compare all three values.',
[['Plan mode',['normal','refresh-only'],1,'A normal plan with the old configuration would revert the approved edit.'],['New description in code',['"Shop delivery"','"Shop delivery EU"'],1,'Align the desired configuration with the approved remote description after refreshing state.']],
'',
'Which file does refresh-only apply edit automatically?',['The state snapshot, not the .tf configuration','The workspace source file','The provider lock file'],'Refresh-only records remote reality. Updating the desired description in HCL makes the next normal plan clean.','rc-workspace'],
['09','Promote the tested pair','The simulated change window is open. Activate the same environment and hostname set versions on production. Verify readiness before switching the fictional traffic alias.','3e · 8a · 8b','Approve the exact tested version pair. The production and staging activations use separate Terraform addresses in this training project. DNS is managed independently here.',
[['Network',['"AKAMAI_STAGING"','"AKAMAI_PRODUCTION"'],1,'The tested candidate is now approved for the production network.'],['Hostname set version',['2','1'],1,'Keep web v1 with the tested environment.'],['Environment version',['2','1'],1,'Keep the reviewed environment version from the staging run.']],
'',
'Which change actually moves this shop’s public requests to the ready edge?',['Publishing the customer traffic CNAME','Saving a plan','Editing the workspace description'],'With the versions active and TLS ready, the service alias controls how new DNS lookups reach the edge. Cached DNS answers may keep sending some visitors to the old path.','rc-activation']]
function activationSource(name){return 'resource "akamai_deliverymanager_active_state" "'+name+'" {\n  provider            = dm\n  workspace_name      = akamai_deliverymanager_workspace.shop.workspace_name\n  network             = @0\n  environment_name    = akamai_deliverymanager_environment.live.environment_name\n  environment_version = '+(name==='staging'?'1':'@2')+'\n  hostname_sets = [{\n    hostname_set_name = akamai_deliverymanager_hostname_set.web.hostname_set_name\n    version           = @1\n  }]\n}'}
shopPath[6][6]=activationSource('staging')
shopPath[8][6]=activationSource('prod')
shopPath[7][6]='# Proposed workspace.tf edit after the refresh\n'+shopPath[1][6].replace('@0','dm').replace('@1','"12345"').replace('"Shop delivery"','@1')
const filesDM=['providers','workspace','containers','assets','environment','hostnames','staging','workspace','production']
const dmState=learn.release??={passed:0,cards:[]}
const dmRecords=['Provider ready · no remote resources','Workspace shop · group 12345','Environment live · web and assets containers','assets v1 · TTL 300 s','live v1 · assets v1 · media-origin.example.net','web v1 · assets.example.com → live','Staging · live v1 + web v1 · verified','Workspace description · Shop delivery EU','Production · live v1 + web v1 · traffic switched']
// A deep link may open a later ticket as standalone practice.
// Reconstruct verified tickets from saved work, never from the highest index.
dmState.verified??=shopPath.flatMap((_,i)=>dmState.cards[i]?.step===6?[i]:[])
dmState.passed=dmState.verified.length
function dmNext(){let n=shopPath.findIndex((_,i)=>!dmState.verified.includes(i));return n<0?8:n}
function dmCredit(i){
 if(!dmState.verified.includes(i))dmState.verified.push(i)
 dmState.passed=dmState.verified.length
}
const dmNames=['Provider','Workspace','Containers','Rules','Origin','Hostname','Stage','Drift','Promote']
const dmStages=['init','validate','plan','apply','verify','quiz','done']
let stageDM=0,cardDM,taskDM
function dmLanding(){return row(3,'Terraform × Delivery Manager',dmState.passed+' / 9 tickets · '+(dmState.passed===9?'Replay your release':shopPath[dmNext()][1]),'releaseDM()').replace('class="row"','class="row buildrow"')}
function ticketCards(){
 return Release.active()?(state.study.r5Cards??={}):dmState.cards
}
function dmProof(c){
 const p=c?.proof
 return Release.valid(p)&&p.active&&p.tls&&p.miss===200&&p.hit&&p.validation===304
}
function releaseDM(i=dmNext()){
const guided=Trail.follow('d'+i)
clearInterval(tfTimer);stageDM=i;taskDM=shopPath[i];if(Release.active()&&ticketCards()[i]?.step===6&&!Release.passed('d'+i))delete ticketCards()[i]
if(i===6&&ticketCards()[i]?.step===5&&!dmProof(ticketCards()[i])){
 const c=ticketCards()[i]
 c.step=4;c.seen=0;c.trace=[];delete c.proof
}
cardDM=ticketCards()[i]??={values:taskDM[5].map(()=>0),step:i===0?0:1,trace:[],seen:0,clock:0}
save();page(5,guided?guided.title:'Terraform × Delivery Manager',(guided?'':back('Automation lab','studio()'))+Coach.block('d'+i)+'<div id=dmView></div><div id=sources></div>');renderDM();sources(9);$('#sources').insertAdjacentHTML('beforebegin','<p class=minor>Training simulation · akamai/delivery-manager-preview 1.0.0 · local name dm. The general provider akamai/akamai has a different schema. The lab supports the listed HCL values, assumes product defaults and simplifies asynchronous operations. No account connection or real traffic. <a target=_blank rel=noopener href="'+dmBase+'docs/'+taskDM[10]+'">Read the resource guide ↗</a></p>')}
function sourceDM(i,v){let t=shopPath[i];return t[6].replace(/@(\d+)/g,(_,j)=>t[5][j][1][v[j]])}
function dmAddresses(i){return Array.from(shopPath[i][6].matchAll(/resource "([^"]+)" "([^"]+)"/g),m=>m[1]+'.'+m[2])}
function dmHistory(i){return '<details class=dmhistory><summary>Inspect project files &amp; state</summary><p>Each ticket adds to the same simulated working directory. Replaying an earlier ticket uses its original starting point.</p>'+ (i===0?'New directory · no applied resources':shopPath.slice(0,i).map((t,j)=>i>7&&j===1?'':info(filesDM[j]+'.tf · '+(j===6&&!dmProof(dmState.cards[6])?'Provided staging evidence · live v1 + web v1':dmRecords[j]),code(sourceDM(j,t[5].map(x=>x[2]))))).join(''))+code('terraform state list\n'+(shopPath.slice(0,i).flatMap((_,j)=>j===7?[]:dmAddresses(j)).join('\n')||'(empty)'))+'</details>'}
function dmValues(){return cardDM.values.map((v,j)=>taskDM[5][j][1][v])}
function dmEnvironment(){let i=stageDM,c=cardDM,ap=i+(c.step>=4?1:0),ready=i+(c.step>=5?1:0)
let summary=[['Rules',ap>=4?'v1 · 5m':'None'],['Staging',i===8?(c.values[2]!==1||c.values[1]!==1?'Pair differs':dmProof(dmState.cards[6])?'Tested here':'Provided'):i===6&&dmProof(c)?'Verified':ap>=7?'Queued':'Inactive'],['Visitors',ready>=9?'Akamai CDN':'Legacy']]
if(i===7)summary=[['Code',c.step>=5?'EU':'Original'],['State',c.step>=4?'EU':'Original'],['Remote','EU']]
return '<div class="slot dmstats">'+summary.map(([t,v])=>'<div><small>'+t+'</small><b>'+v+'</b></div>').join('')+'</div>'}
function renderDM(){let i=stageDM,c=cardDM,t=taskDM
const inventory= i===4?'Prior apply · assets v1 recorded.':i===6||i===8?'Prior inventory · live v1 + web v1.':''
const graph=i===4?'version = akamai_deliverymanager_custom_rule_set_version.assets.version':
 'environment_version = akamai_deliverymanager_environment_version.release.version\n# Within hostname_sets\nversion = akamai_deliverymanager_hostname_set_version.web.version'
const provenance=i===8?(dmProof(dmState.cards[6])?'Your staging run':'Provided staging evidence')+' · live v1 + web v1 on staging · TLS passed · MISS, HIT, 304. Only that pair is eligible.':''
$('#dmView').innerHTML=(Release.active()?Release.summary(Release.candidate):'')+
 (provenance?box('Promotion evidence',provenance):'')+
 (inventory?info(inventory,'These literal version numbers came from an earlier apply. In a single graph, reference the version resource’s documented output where available. For a hidden ordering dependency use depends_on. Ordering alone cannot select the approved version.'+code(graph)):'')+
 '<div class=buildhead><div class=tag>assets.example.com · '+dmState.passed+' / 9 complete</div><h2>'+t[0]+' · '+dText(ticketWords[i][0],t[1],t[1])+'</h2><p>'+dText(ticketWords[i][1],ticketWords[i][2],t[2])+'</p>'+track(dmState.passed,9)+'</div>'+(Trail.isGuided()?'':'<div class=dmsteps>'+dmNames.map((n,j)=>'<button class="'+(i===j?'pick':'')+'" '+(j>dmNext()&&!dmState.verified.includes(j)&&i!==j?'disabled':'data-click="releaseDM('+j+')"')+'>'+(dmState.verified.includes(j)?'✓ ':j+1+' ')+n+'</button>').join('')+'</div>')+(i>dmNext()?'<p class=minor>Standalone practice · Earlier steps are simulated here. Only the tickets you solve count. '+soft('Continue the main path','releaseDM()')+'</p>':'')+'<div id=dmStats>'+dmEnvironment()+'</div>'+dmHistory(i+(c.step>=4?1:0))+'<div class="card dmcode"><span class=tag>Associate '+t[3]+'</span><p class=denseOnly>'+t[4]+'</p>'+termLinks(ticketWords[i][4])+'<div class=flex><h3>'+filesDM[i]+'.tf</h3>'+ (c.step<4?soft('Edit HCL','dmType()'):'')+'</div><div id=dmInputs></div><div id=dmHint></div></div><div class=card id=dmConsole aria-live=polite></div>'
dmFields();dmConsole()}
function dmFields(){let c=cardDM,t=taskDM;$('#dmInputs').innerHTML=(c.step<4?'<div class=dmfields>'+t[5].map(([label,a],j)=>sel('dmval'+j,dText(ticketCaptions[stageDM][j],label,label),a.map(htmlSafe),c.values[j],'dmSet('+j+',this.value)').replace('<select ','<select data-dmindex='+j+' ')).join('')+'</div>':'')+ticketMap()+'<div class=liteOnly>'+info('Show the Terraform code',code(sourceDM(stageDM,c.values)))+'</div><div class=technicalCode>'+code(sourceDM(stageDM,c.values))+'</div>';updateOptions()}
function dmSet(j,v){cardDM.values[j]=Number(v);dmInvalidate()}
function clearEvidence(i){
 if(Release.active()){Release.revoke('d'+i);delete state.study.failedSuite}
 if(i===6)delete cardDM.proof
}
function dmInvalidate(){clearEvidence(stageDM);cardDM.step=stageDM?1:0;cardDM.trace=[];cardDM.seen=0;save();$('#dmHint').innerHTML='';dmFields();dmConsole()}
function dmType(){let c=cardDM;$('#dmInputs').innerHTML=ptext('Edit the exercise values using the choices below. Other lines are fixed for this simulation.')+editPad('dmtyped',sourceDM(stageDM,c.values),330)+taskDM[5].map(([name,opts],j)=>stageDM===7&&j===0?sel('dmMode',name,opts,c.values[j]):'<div class=minor>'+name+': '+htmlSafe(opts.join('  ·  '))+'</div>').join('')+buttons(btn('Use my edits','dmParse()'),soft('Cancel','cancelDM()'));$('#dmHint').innerHTML='';$('#dmConsole').innerHTML=box('Editing','Use your edits or cancel before running commands.');$('#dmtyped').focus()}
function dmParse(){let t=taskDM,normal=x=>x.trim().replace(/\r/g,'').split('\n').map(l=>l.trim().replace(/\s*=\s*/g,'=')).filter(Boolean).join('\n'),sample=normal(val('dmtyped')),match
function visit(v){if(v.length===t[5].length){if(normal(sourceDM(stageDM,v))===sample)match=v;return}t[5][v.length][1].forEach((_,j)=>visit([...v,j]))}visit([])
if(!match){$('#dmHint').innerHTML=notice(false,'Check quotes, brackets and the listed values. Keep the supplied block structure and change every repeated expression consistently.');return}
if(stageDM===7)match[0]=num('dmMode');cardDM.values=match;dmInvalidate()}
function dmConsole(){let c=cardDM,i=stageDM,t=taskDM,step=c.step,mode=i===7&&c.values[0]===1
$('#dmStats').innerHTML=dmEnvironment()
let commands=['terraform init','terraform validate','terraform plan '+(mode?'-refresh-only ':'')+'-out=release.plan','terraform apply release.plan',i===5?'Verify domain control':i===6?['Check activation & TLS','Send first GET','Repeat after 120 s','Check ages 299, 300 and 301 s'][c.seen]:i===7?'Save HCL and run normal plan':i===8?['Check active versions & TLS','Publish simulated CNAME','Request the public image'][c.seen]:'Inspect result']
let labels=['Prepare','Validate','Plan','Apply','Verify','Explain'],prompt=['Choose the provider, then initialise.','Check the supported structure and values.','Preview the proposed operations. No changes are applied.','Read the plan above. Apply only the reviewed actions.','Check the result before moving on.']
let content='<div class=flex><h3>Run the change</h3>'+soft('Restart ticket','restartDM()')+'</div>'+flow(labels,step)+(c.trace.length?'<pre class=term>'+htmlSafe(c.trace.slice(-3).join('\n\n'))+'</pre>':'')
if(step<5)content+=dmExplain()+buttons(btn(dmCommandLabel(commands[step],step)+' →','dmExecute()'),step<4?soft('Hint','dmHelp()'):'')
else if(step===5)content+='<h3>'+ticketCheck(0)+'</h3>'+shuffle([0,1,2]).map(n=>btn(ticketCheck(n+1),'dmChoose('+n+')','option')).join('')
else content+=notice(true,'<b>✓ Ticket verified</b><br>'+ticketCheck(4))+buttons(Trail.isGuided()?'':dmState.passed<9?btn('Next · '+shopPath[dmNext()][1]+' →','releaseDM()'):btn('Experiment with versions →','playCDN()'),soft('Review related lesson','dmStudy()'))
$('#dmConsole').innerHTML=content+'<div id=dmMsg></div>'}
function dmStudy(){let d=[1,1,3,3,3,2,2,5,7][stageDM];workshop(0,d)}
function restartDM(){let i=stageDM;clearEvidence(i);delete ticketCards()[i];releaseDM(i)}
function dmHelp(){let j=taskDM[5].findIndex((x,k)=>x[2]!==cardDM.values[k]);dmNotify(j===-1?'The selected values match the ticket. Run the next command.':taskDM[5][j][3],j===-1)}
function dmNotify(t,y=false){$('#dmMsg').innerHTML=notice(y,t);$('#dmMsg').scrollIntoView({block:'nearest'})}
function dmChoose(n){if(cardDM.step!==5)return;if(n)return dmNotify(ticketCheck(4)+' Try again.');if(Release.active()){
 const missing=Release.need('d'+stageDM)
 if(missing)return dmNotify(missing)
 if(stageDM===6&&!dmProof(cardDM))return dmNotify('Repeat staging with the approved pair.')
 Release.mark('d'+stageDM,cardDM.proof)
}
cardDM.step=6;dmCredit(stageDM);save();refreshXP();renderDM();$('#dmConsole').scrollIntoView({block:'nearest'})}
function dmExecute(){if(cardDM.step>=5)return;let c=cardDM,i=stageDM,t=taskDM,bad=t[5].findIndex((x,j)=>x[2]!==c.values[j]),step=c.step,reply='',hold=false
if(Release.active()&&i===6&&Release.need('d6'))return dmNotify(Release.need('d6'))
if(step===0){if(bad!==-1)return dmHelp();reply='Initialised · dm → akamai/delivery-manager-preview\nDependency selection recorded in .terraform.lock.hcl (simulation).'}
if(step===1){if(i===1&&c.values[0]===0)return dmNotify('Missing provider configuration. The installed local name is dm.');reply='Configuration shape accepted. The ticket and account checks run at plan time.'}
if(step===2){let p=dmAddresses(i).map(a=>'+ '+a).join('\n');reply=i===0?'No managed resources yet. 0 to add.':i===7?(c.values[0]?'Refresh-only · state description: Shop delivery → Shop delivery EU\nNo remote write.':'Normal plan · remote description: Shop delivery EU → Shop delivery\nThis would undo the manual change.'):p+'\nPlan: '+dmAddresses(i).length+' to add, 0 to change, 0 to destroy.\n'+dmValues().join(' · ')
if(bad!==-1){c.trace.push(reply+'\nLAB HOLD · '+t[5][bad][0]);c.trace=c.trace.slice(-4);save();dmConsole();return dmNotify(t[5][bad][3]+' The exercise blocks this plan. Terraform itself may accept a valid but unintended value.')}}
if(step>=3&&bad!==-1){dmInvalidate();return dmNotify('The candidate changed. Review the plan again.')}
if(step===3)reply=i===0?'Empty plan applied. Provider ready.':i===7?'State refreshed. The actual service was not changed.':i===6||i===8?'Activation submitted · waiting for network readiness.':'Apply complete · '+dmRecords[i]
if(step===4){
if(i===6||i===8){
 const ticket=Release.candidate,{host,path,variant,ttl}=ticket
 const get='GET '+path+'?'+variant+'=S',pair=Release.pair(ticket)
 const events=[
  [ticket.network+' active · '+pair+'\nSAN '+host+' ✓ · public traffic unchanged',{...ticket,active:true,tls:true}],
  [get+' at 0 s · MISS · origin 200\nCached for '+ttl+' seconds.',{miss:200}],
  [get+' at 120 s · HIT · '+Release.inspect(120).left+' s left\nOrigin calls: 1',{hit:true}],
  [get+' · independent probes from the same fill\n'+[ttl-1,ttl,ttl+1].map(age=>{
   const result=Release.inspect(age)
   return age+' s · '+result.status+(result.origin?' · origin 304, reuse body · client 200':' · 1 s left')
  }).join('\n')+'\nA changed image returns 200 on validation. No stale serving.',{validation:Release.inspect(ttl).origin}]
 ]
 if(i===6){
  if(c.seen&&(!Release.valid(c.proof)||!Number.isInteger(c.seen)||c.seen<0||c.seen>=events.length))c.seen=0
  const [message,result]=events[c.seen++]
  c.proof={...c.proof,...result}
  reply=message;hold=c.seen<events.length
 }else{
  if(!Number.isInteger(c.seen)||c.seen<0||c.seen>2)c.seen=0
  const messages=['AKAMAI_PRODUCTION active · '+pair+'\nSAN '+host+' ✓ · traffic alias unchanged',host+' → '+host+'.edgesuite.net\nNew lookups can reach the edge. Existing answers may persist.','Cold resolver · '+get+' → edge 200 ✓\nTTL '+ttl+' s · correct content · release verified.']
  reply=messages[c.seen++];hold=c.seen<messages.length
 }
}
 else reply=['terraform providers · akamai/delivery-manager-preview\nNo remote state bindings.','terraform state show akamai_deliverymanager_workspace.shop\nworkspace_name = "shop" · default_group_id = "12345"','terraform state list\n'+dmAddresses(2).join('\n')+'\nNo versions are active.','assets v1 · caching ttl = "5m" · no active deployment','live v1 · rule order: assets v1 enabled\nOrigin: media-origin.example.net','Platform ownership verified in simulated DNS.\nCertificate readiness must be checked after activation.','','Description edit saved. terraform plan → No changes.'][i]}
c.trace.push(reply);if(!hold)c.step++;save();renderDM();$('#dmConsole').scrollIntoView({block:'nearest'})}
const chapterDM=[
['One release, three types of change','For assets.example.com the desired rule is a five-minute TTL. Plan the rule version first, then the environment binding and activation. A resource can exist even when no visitor receives it.',3],
['Select the delivery plugin','Use the beta Delivery Manager provider under the local name dm. A second provider such as akamai/akamai may manage other supported objects. Pick the correct plugin explicitly for each resource.',0],
['Review the network in the plan','A staging activation and a production activation can each show one resource to add. Read the network, scope and version pair before approving either one.',6],
['Pass a rule into a version','The live environment selects a specific ordered version of the assets rule. In a module, validate duration inputs and check that the target is authorised. Keep credentials out of outputs.',4],
['Make the shop reusable','A root module can pass the Delivery Manager provider, a workspace name and the origin to a child that declares the same provider requirement. Each module instance needs unique remote names.',2],
['Keep an approved manual edit','A support engineer edits the workspace description in Control Center. Compare the HCL, state and real service. Refresh-only updates the recorded values, then your code needs to catch up.',7],
['Identify the exact object','Before changing a live binding, inspect the address and version you own. Confirm import support and the identifier format in the provider version you use before adopting an existing object. Never assume an import format.',1],
['Separate the two workspaces','The HCP Terraform workspace runs the plan and owns state. The Akamai workspace contains the shop’s delivery configurations. Gate production on a verified staging run and explicit approval.',8]]
function dmChapter(d){let [title,txt,i]=chapterDM[d],t=shopPath[i],jump=i<=dmNext()||dmState.verified.includes(i)
let src=sourceDM(i,t[5].map(x=>x[2]))
if(d===4)src='module "assets" {\n  source         = "./modules/delivery"\n  providers      = { dm = dm }\n  workspace_name = "shop"\n  origin         = "media-origin.example.net"\n}\n# The child must declare source akamai/delivery-manager-preview for dm.'
if(d===6)src='terraform state list\nterraform state show akamai_deliverymanager_workspace.shop\nterraform show release.plan'
return panel(title,'<span class=tag>Akamai · Ticket '+t[0]+'</span>'+ptext(txt)+info('Show the worked example',code(src))+btn(jump?'Practise this ticket →':'Continue the prerequisite tickets →',jump?'releaseDM('+i+')':'releaseDM()'))}
function dmBanner(){let i=dmNext();return '<div class=buildhead><div class=flex><div class=grow><div class=tag>Akamai · Terraform Associate 004</div><h2>'+dText('Put a shop online','Deploy a shop with Terraform','Delivery Manager deployment with Terraform')+'</h2></div>'+pixel(3)+'</div><p>'+dText('Help a shop put its pictures online. Try each change in a test area before visitors see it.','Use Terraform to connect the shop to Akamai. Edit settings and compare staging with production.','Reconcile Delivery Manager resources, pin rule versions and verify delivery after activation.')+'</p>'+btn(dmState.passed===9?'Review the release →':(i?'Resume':'Start')+' · '+shopPath[i][1]+' →','releaseDM()')+'<br><small>'+dmState.passed+' / 9 delivery tickets · Browser simulation</small>'+track(dmState.passed,9)+'</div>'}
let cdn
function playCDN(){
cdn={rules:[300],env:[1],stage:1,prod:1,chosen:0,time:0,plan:null,tested:[1],traces:['Starting point · Both networks serve live v1 with assets v1.'],draft:60}
page(5,'Version sandbox',back('Automation lab','studio()')+'<div id=versionLab></div><div id=sources></div>');sources(9);drawCDN()}
function drawCDN(){
let m=cdn,r=m.rules.length,e=m.env.length,proposed=m.chosen||r+(m.draft===m.rules.at(-1)?0:1)
let hcl='resource "akamai_deliverymanager_custom_rule_set_version" "assets" {\n  # Existing workspace and rule set bindings omitted\n  rules = [{\n    name = "public-assets"\n    behaviors = [{\n      name = "caching"\n      options = { ttl = "'+m.draft+'s" }\n    }]\n  }]\n}\n# Environment version · rule_set_order entry\n# assets → v'+proposed
let candidate=m.target||e
function summary(n,key){let v=m[key],rv=m.env[v-1],ttl=m.rules[rv-1]
return '<div class=card><div class=tag>'+n+'</div><h2>live v'+v+' · '+ttl+' s</h2><p>assets v'+rv+' · web v1</p>'+timeline(ttl,m.time)+box('GET /logo.svg',m.time===0?'MISS · empty cache':m.time<ttl?'HIT · '+(ttl-m.time)+' s remaining':'STALE · validate with origin')+'</div>'}
$('#versionLab').innerHTML=intro('Free practice · independent simulation','Can you change staging only?','Start with two identical networks. Shorten freshness to 60 seconds, apply the versions and activate staging. Compare a request at 120 seconds. Production should still return a HIT.')+'<div class=grid>'+summary('Staging','stage')+summary('Production','prod')+'</div>'+panel('1 · Build your candidate',sel('ttlSandbox','Cache duration for public assets',['60 s','300 s','3600 s'],[60,300,3600].indexOf(m.draft),'draftCDN(+this.value)')+sel('pinSandbox','Which rule version should the environment use?',['Latest after apply',...m.rules.map((x,i)=>'Pin v'+(i+1)+' · '+x+' s')],m.chosen,'chooseCDN(+this.value)')+code(hcl)+buttons(btn('Terraform plan','planCDN()'),soft('Apply versions','applyCDN()'))+'<div id=diffBox>'+(m.plan?code(m.plan.diff||'No changes.'):ptext('Changing inputs clears any saved plan.'))+'</div>'+info('Why did nothing change for customers?','A new rule version does not change pinned environments. A new environment version needs activation. This exercise models each distinct edit as a new numbered version for clarity. Actual draft and provider behaviour can differ.'))+panel('2 · Activate a specific version',sel('releaseTarget','Environment version',m.env.map((x,j)=>'live v'+(j+1)+' → assets v'+x+' · '+m.rules[x-1]+' s'),candidate-1,'targetCDN(+this.value)')+buttons(btn('Activate staging','deployCDN(0)'),soft('Promote to production','deployCDN(1)'))+code('network = "AKAMAI_STAGING"\nenvironment = { environment_name = "live", version = '+candidate+' }\n# web v1 stays routed to live')+ptext('To roll back, select a previously verified version and activate it again. Production requires a staging check in this simulation.'))+panel('3 · Compare the same image',ptext('Each comparison starts with an empty cache and one GET at t=0 on each network. Pick the age of a second request. No eviction or other requests intervene.')+buttons(...[0,30,120,301,3601].map(n=>act(n+' s','timeCDN('+n+')')))+box('Time · '+m.time+' s','Compare the two network results below. A stale object can be revalidated instead of downloaded again.')+'<div class=grid>'+summary('Staging','stage')+summary('Production','prod')+'</div>'+buttons(btn('Verify staging','verifyCDN()'),soft('Reset sandbox','playCDN()')))+panel('Change history',code(m.traces.slice(0,8).join('\n\n')))+'<div id=cdnAlert aria-live=polite></div>'
}
function cdMessage(t,ok=true){cdn.traces.unshift(t);drawCDN();let el=$('#cdnAlert');el.innerHTML=notice(ok,t);el.scrollIntoView({block:'nearest'})}
function planCDN(){let m=cdn,r=m.rules.length,e=m.env.length,change=m.draft!==m.rules.at(-1),pin=m.chosen||r+Number(change),touch=m.env.at(-1)!==pin
m.plan={change,pin,touch,diff:(change?'~ assets · '+m.rules.at(-1)+'s → '+m.draft+'s · new v'+(r+1)+'\n':'')+(touch?'~ live · pin assets v'+pin+' · new live v'+(e+1):'')};drawCDN();$('#diffBox').scrollIntoView({block:'nearest'})}
function applyCDN(){let m=cdn,p=m.plan;if(!p)return cdMessage('Preview the current inputs with Terraform plan first.',false);if(p.change)m.rules.push(m.draft);if(p.touch)m.env.push(p.pin);m.target=m.env.length;m.plan=null;let t=p.diff?'Saved assets v'+m.rules.length+'. Latest live v'+m.env.length+' points to assets v'+m.env.at(-1)+'. Both networks are unchanged.':'No changes to apply.';m.traces.unshift(t);drawCDN();$('#diffBox').innerHTML=notice(true,t);$('#diffBox').scrollIntoView({block:'nearest'})}
function deployCDN(prod){let m=cdn,v=m.target||m.env.length,ok=!prod||m.tested.includes(v);if(ok)m[prod?'prod':'stage']=v;let t=ok?(prod?'Production':'Staging')+' now serves live v'+v+'.':'Verify this version in staging first.';m.traces.unshift(t);drawCDN();let el=$('#releaseTarget').parentElement;el.insertAdjacentHTML('afterend',notice(ok,t));el.scrollIntoView({block:'nearest'})}
function verifyCDN(){let m=cdn;if(!m.tested.includes(m.stage))m.tested.push(m.stage);let ttl=m.rules[m.env[m.stage-1]-1],old=m.rules[m.env[m.prod-1]-1]
cdMessage('Staging live v'+m.stage+' verified in the model. '+(ttl===60&&old===300&&m.time===120?'Goal met. Staging must revalidate at 120 s while production still has 180 s left.':'Staging TTL '+ttl+' s. Production TTL '+old+' s. For the suggested exercise compare 60 s vs 300 s at 120 s.'))}
