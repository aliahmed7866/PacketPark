// One postmark per route. Codes link to the existing lesson, not its position in a shuffled round.
// Each ticket includes two plausible alternatives and a worked distinction.
const StampBook=(()=>{
 const routes=[
 ['First delivery','Networking concepts',0],['Signal hill','Network implementation',1],
 ['Control room','Network operations',4],['Castle gate','Network security',5],['Repair dock','Troubleshooting',6],
 ['Blueprint bay','Infrastructure as code',4],['Tool shed','Terraform fundamentals',0],
 ['Launch pad','Core workflow',6],['Code garden','Configuration and expressions',1],
 ['Brick works','Reusable modules',2],['Vault island','State management',5],
 ['Repair shop','Maintenance',3],['Cloud club','HCP Terraform',4],
 ['Edge express','Akamai customer journey',3],['Release harbour','Delivery Manager',0],['Night watch','Security and testing',2]
 ].map(([title,topic,art],i)=>({title,topic,art,i,items:[]}))
 const cards={}
 const rows=`1.1|A parcel crosses two routers. Which field normally falls by one at each IPv4 router?|IP time to live|DNS lifetime|TCP port|An IPv4 packet has a hop budget called TTL. A router reduces it when forwarding. A DNS TTL counts seconds a saved answer can normally be reused.
1.2|A video editor needs shared folders. The team wants to open files by name without managing disks. Which storage fits?|NAS|SAN|A proxy|Network attached storage shares files. A storage area network usually presents blocks for a host to organise into a filesystem. A proxy relays requests.
1.3|The park sells tickets. Capacity grows for a concert and shrinks automatically overnight. What is the best term?|Elasticity|Multitenancy|A private circuit|Elasticity adjusts to current demand in both directions. Scalability is the ability to handle growth. Multitenancy lets different customers share infrastructure with isolation.
1.4|A tunnel needs to keep the packet contents private. Which IPsec component can provide encryption?|ESP with encryption|AH alone|GRE alone|ESP can encrypt the protected contents. AH checks authenticity and integrity without hiding content. GRE wraps packets. IKE negotiates security settings and keys.
1.5|A server and switch are one metre apart. Both support a matching plug-in twinax cable. Which label fits the cable?|Direct attach copper|Single-mode fibre|Coax with F connectors|A DAC is a short copper assembly with ends fitted to the cable. Match port speed and module support too. SFP and QSFP describe module families, not the medium by themselves.
1.6|Two servers exchange data across different leaf switches in a data centre. What kind of traffic is it?|East–west|North–south|Broadcast by definition|East–west means between internal workloads. A common path is leaf to spine to leaf. North–south crosses the boundary. The geographic direction does not matter.
1.7|Starting at 192.0.2.0, reserve the smallest ordinary LAN for 50 devices, then 25. Which second block fits immediately after the first?|192.0.2.64/27|192.0.2.32/27|192.0.2.64/28|The first group needs a /26 with 62 usable addresses. It occupies .0 through .63. A /27 starting at .64 gives 30 usable addresses. A /28 gives only 14. This is variable length subnetting.
1.8|A new office wants cloud security controls and managed wide-area connectivity together. Which design combines both?|SASE|SSE alone|VXLAN|SSE groups cloud-delivered security services. SASE combines these with networking such as SD-WAN. VXLAN carries layer 2 frames over an IP network and can connect data centres.
2.1|Two routers offer one shared gateway address. The active router fails and the standby takes the same address. What made this possible?|First-hop redundancy|Port address translation|A longer prefix|A first-hop redundancy protocol lets peers share a virtual IP. Clients keep their gateway address. PAT shares addresses by translating ports, a different job.
2.2|A phone and a laptop share one desk socket. Calls need a separate network while laptop frames stay untagged. What fits?|Voice VLAN plus data VLAN|A larger MTU|Link aggregation|A compatible phone tags its voice frames while passing laptop traffic in the data VLAN. A switch virtual interface can route between networks if policy allows it.
2.3|A 5 GHz access point detects radar on a regulated channel and has to move. What explains it?|Dynamic frequency selection|Band steering|A captive portal|DFS protects radar users on affected channels. IEEE 802.11h covers DFS and transmit power control. Band steering encourages a different band. The allowed channels depend on local rules.
2.4|A rack has plenty of outlets but loses power whenever the mains fails. What supplies short-term backup?|UPS|PDU alone|Patch panel|A power distribution unit shares a supply across outlets. An uninterruptible power supply adds stored energy. Check watts, VA, voltage and the runtime curve for the full load.
3.1|A switch is still running. The vendor has stopped providing fixes for it. Which milestone creates the immediate patching concern?|End of support|A missed service target|Warranty registration|End of support means updates under that support arrangement have ended. A product can stop being sold earlier. Track both dates, plan replacement and securely retire the old device.
3.2|A collector needs authenticated and encrypted switch statistics. Which mode meets both requirements?|SNMPv3 authPriv|SNMPv3 authNoPriv|SNMPv2c community|The word auth means the sender is checked. Priv adds privacy through encryption. A management information base describes available objects. Polling asks for them and a trap sends an event.
3.3|A repairable service ran for 600 hours and failed three times. Repairs took 2, 3 and 4 hours. What is its average repair time?|3 hours|200 hours|9 hours|Add the repair durations and divide by three. MTTR is 9 ÷ 3 = 3 hours. Mean operating time between failures, MTBF, is 600 ÷ 3 = 200 hours here.
3.4|A researcher needs a very precise shared clock across a local measurement network. Which protocol is designed for that?|PTP|NTS|SLAAC|Precision Time Protocol can use hardware timestamps for fine synchronisation. Network Time Security protects NTP exchanges. SLAAC uses IPv6 router advertisements to help hosts form addresses.
3.5|A broken production route cuts off the usual management page. Which option can still reach the console independently?|Out-of-band management|A second in-band tab|A jump host on the same broken path|A separately connected console can work when the production route fails. A jump host centralises administration but needs a working path too.
4.1|A site checks your password and a code from your registered authenticator. Which detail makes this two factors?|Knowledge plus possession|Two screens|Two different passwords|A password is something you know. The authenticator proves possession. Time-based codes depend on clock agreement. Single sign-on is about reusing a login across services, not the number of factors.
4.2|Names still resolve to the right IP. A local machine suddenly associates the gateway IP with an unexpected hardware address. Which records need checking first?|ARP and approved gateway changes|DNS zone serial|TLS expiry date|ARP links a local IPv4 address to a hardware address. A false association may indicate spoofing, but a legitimate gateway failover can also change it. Compare trusted records before assigning a cause.
4.3|A shared desk needs proof of user or device identity before normal wired access. Which control fits?|802.1X|A MAC address list alone|URL filtering|802.1X uses an access device and usually an authentication service such as RADIUS. Port security can limit learned hardware addresses. Neither an address list nor a URL filter proves the user’s identity.
5.1|After a move, calls fail on only one floor. What gives the clearest next test?|Compare a working desk with an affected one|Change every setting together|Replace the core immediately|Keep the application and time fixed. Compare the first point that differs, test one theory and record the result. Verify a full call and document the fix after approval.
5.2|A port counts many frames shorter than the Ethernet minimum. What are they called?|Runts|Giants|Queue drops|Runts are undersized frames. Giants exceed the accepted maximum. A drop means a frame was discarded. Check how the device counts errors and compare rates under similar loads.
5.3|Two switches compete to be the spanning-tree root for one VLAN. Which wins?|Lowest bridge ID|Highest port speed|Largest MAC address|The lowest bridge ID wins. Priority is compared before the MAC tie-breaker for the same instance. Each non-root switch selects its best root port. A designated port serves each segment. An alternate port can discard traffic to prevent loops.
5.4|A call drops only when moving between rooms. Each room has good signal when stationary. What should you investigate?|Client roaming and disassociation events|Public DNS expiry|The server disk size|Compare the moment the client leaves one radio with its next association. Check coverage overlap, credentials and network settings. An SSID names the network and a BSSID identifies the particular basic service set.
5.5|A technician knows the printer’s hardware address. Which switch view shows the port where it was learned?|MAC address table|ARP table|Routing table|The MAC table maps a VLAN and hardware address to a port. ARP maps an IPv4 address to a local hardware address. A route selects a next hop. Follow uplinks until you reach the access switch.
1a|Three shops should use the same delivery policy. What should the team keep in version control?|The desired configuration|A state file with credentials|A list of mouse clicks|Infrastructure as code describes the intended result. A provider works out service operations. Keep state protected separately because it can contain sensitive data.
1b|Two engineers propose conflicting changes to one cache duration. What makes the decision easiest to audit?|A reviewed change with a version history|A shared terminal session|Two manual edits|A branch isolates proposed work. Reviewing the difference and the resulting plan shows both the intention and its effect. Resolve the conflict before merging.
1c|A shop uses one vendor for DNS and another for delivery. What stays consistent across both?|The write, plan and apply workflow|All resource argument names|A single vendor credential|Terraform provides a common workflow. Each provider defines its own resource schema and authentication. A reference can connect values across providers.
2a|A team allows several plugin releases. What records the exact provider version chosen on initialisation?|.terraform.lock.hcl|The version range alone|A variable default|The constraint sets the permitted range. The dependency lock file records the selection and checksums for providers. Review changes to it alongside the code.
2b|Who understands how to read a Delivery Manager workspace from its service API?|A provider plugin|The state backend|The formatter|The provider translates operations into service requests. The backend holds state and may coordinate locks. The formatter changes layout.
2c|Two approved accounts need different settings for the same plugin. What gives the second configuration a distinct name?|A provider alias|A second resource label alone|An output block|An alias lets a resource select another configuration of the same provider. A source address selects the plugin package. Check the intended account in the plan.
2d|Terraform must connect a local resource address to an already managed remote object. What remembers the connection?|State|A comment|A formatting rule|State stores the binding. The provider reads the real object. Configuration says what you want. A matching name alone does not establish management.
3a|A team has proposed a change to a shop. Which review belongs immediately before applying it?|Inspect planned actions and targets|Announce success|Delete the previous state|Initialise the project and validate the configuration. Review what the plan will add, alter or remove. Apply the approved proposal and verify the customer experience.
3b|A new module source was added. What prepares the working directory to use it?|terraform init|terraform output|terraform fmt|Initialisation configures the backend and obtains required modules and providers. Formatting cannot install dependencies.
3c|A file is well formatted but references an undeclared variable. Which check can identify that without changing the shop?|terraform validate|terraform fmt|terraform output|Validation checks configuration consistency in an initialised directory. A valid file can still fail against real service permissions or limits.
3d|A plan shows one replacement and no growth in total objects. What needs attention?|A removal and creation may interrupt service|The plan has no actions|Only the file layout changes|The same total can hide a destructive replacement. Inspect the resource address, changed attribute and replacement order before approval.
3e|A pipeline applies an approved saved plan. Where should human approval happen?|Before the saved plan is applied|At a guaranteed second prompt|After deleting its state|Applying a saved plan does not ask for another interactive confirmation. Protect the plan as sensitive and review it before execution.
3f|An isolated training workspace is being retired. Which command only previews removing all its managed objects?|terraform plan -destroy|terraform destroy|terraform apply|Destroy planning lists proposed removals. Running destroy starts an execution workflow. Confirm the workspace and scope before any real decommission.
3g|CI should flag inconsistent indentation without editing any files. Which check fits?|terraform fmt -check|terraform fmt|terraform init|The check option reports differences. Plain fmt normally rewrites files. Formatting alone cannot establish correctness.
4a|The DNS team owns a zone. Your module only needs to read its identifier. Which block fits?|data|resource|output alone|A data source reads information. A managed resource makes Terraform responsible for an object. An output publishes a value the configuration already knows.
4b|An environment needs the workspace created by the same plan. What communicates the order naturally?|Reference its workspace_name attribute|Repeat the name as text|Put its file first alphabetically|A reference creates an edge in Terraform’s dependency graph. A matching string carries no information about which resource provides the value.
4c|The parent needs a hostname computed inside module media. What expression reads its declared hostname output?|module.media.hostname|var.media.hostname|local.media.hostname|The child publishes the value as an output. The parent reads it through the module call. Inputs carry values in the other direction.
4d|Each site has a numeric lifetime and a true or false switch. Which input type checks both fields?|map(object({ttl=number, enabled=bool}))|map(number)|list(string)|A map gives each site a name. The object defines the two fields and checks their types. A plain map of numbers cannot carry both.
4e|A shop list is reordered often. Which approach keeps the resource identities tied to stable shop names?|for_each over a map keyed by shop|count based on position|A randomly generated key per plan|A for expression can build a map from a list. for_each uses its keys for identity. Changing a key can change an address even when the object looks identical.
4f|An operation depends on another resource’s behaviour with no attribute reference. How can the author express that hidden dependency?|depends_on|description|sensitive|Use references when possible. An explicit dependency handles hidden ordering requirements. Overly broad dependencies can make more plan values unknown.
4g|A module must reject negative cache lifetimes supplied by its caller. Where should this input rule live?|Variable validation|A comment|A warning-only check block|Validate the input at the boundary. Preconditions test assumptions before an operation. Postconditions assess results. A failed check assertion normally reports a warning rather than blocking the operation.
4h|A password is marked sensitive. What still needs protecting?|Saved plans and state|Only screen recordings|Only the module name|Sensitive hides routine display. Values can still persist in state and plans. Where supported, ephemeral values and write-only arguments help keep certain secrets out of those files.
5a|A child module is stored beside the root in modules/site. Which argument locates it?|source = "./modules/site"|version = "./modules/site"|alias = "site"|A local path begins with ./ or ../ and is relative to the calling module. Registry and version-control sources use different address forms.
5b|A child needs the parent’s shop name. What makes the boundary explicit?|Declare a child input and pass the value|Read the parent’s locals directly|Assume matching variable names share data|Each module has its own scope. Pass inputs through the module call and expose results through outputs.
5c|A reusable module must use a particular provider configuration from its caller. Where should the connection be specified?|The module call’s providers map|The module’s output description|The backend key|The map connects provider names expected by the child to configurations in the parent. A child that uses additional aliases declares them in configuration_aliases.
5d|A team uses a public registry module. What can limit it to compatible releases?|A version constraint on the module call|The provider lock file alone|The folder name|Registry modules support a version argument. The provider lock file does not pin remote modules. A Git source can instead identify a specific revision.
6a|Which backend stores state on disk by default without a remote backend configuration?|Local|An object storage backend|HCP Terraform automatically|The default workspace normally uses terraform.tfstate in the working directory. Keep it out of source control. Other local workspaces use separate paths.
6b|A second run finds the state locked by an active deployment. What should happen?|Wait and verify the first run|Force both writers to proceed|Replace the dependency lock file|A state lock helps prevent conflicting writes on backends that support it. The provider dependency lock file solves a separate problem.
6c|A team has backed up state and configured a new remote backend. Which initialisation option offers to copy existing state?|terraform init -migrate-state|terraform init -reconfigure alone|terraform fmt -check|Migration transfers existing state after the relevant checks. Reconfigure ignores previous backend settings and does not perform migration. Verify the destination bindings afterwards.
6d|A reviewed edit already exists on the real shop. What previews recording it without modifying the service?|A refresh-only plan|A destroy plan|Formatting the code|Applying the reviewed refresh-only plan records the service’s current state. Update the desired configuration too or a normal plan may propose undoing the manual edit.
7a|An existing workspace is unmanaged. What is the purpose of importing it?|Bind its real identity to a resource address|Duplicate it in another account|Guarantee no future differences|Import establishes management. Align the configuration and inspect the plan afterwards. Keep one managed address per remote object.
7b|You know one tracked resource address. How do you inspect its stored attributes?|terraform state show ADDRESS|terraform state list|terraform providers|State show displays the selected object. State list shows addresses. Stored attributes can be older than the live service and may be sensitive.
7c|A provider error needs more diagnostic detail. Which temporary setting is designed for this?|TF_LOG|TF_VAR_region|TF_WORKSPACE|Set an appropriate log level for the investigation. Restrict log access, remove sensitive data before sharing and disable verbose logging afterwards.
8a|An HCP Terraform run needs to create the approved resources. Which run can proceed to an apply?|A standard run with its required approvals|A speculative plan|A configuration preview only|A speculative plan is for review. A standard run may proceed to apply when checks, permissions and approval settings allow it.
8b|An organisation needs to prevent changes that breach mandatory rules. Which feature can evaluate a proposed plan?|Policy enforcement|A workspace description|A naming convention alone|Policies can evaluate the planned changes before apply. Mandatory checks can block a run. Run permissions and protected variables address different risks.
8c|Two teams need independent state and variables under one shared organisational grouping. What fits?|Two HCP workspaces in one project|One state with two file names|A single workspace tag|Projects group workspaces. Each workspace can have its own state, variables, runs and permissions. Check target credentials separately.
8d|A CLI project already has a backend block. How should it use HCP Terraform’s cloud integration?|Plan a migration and use a cloud block without a backend block|Keep both blocks together|Add a login token to outputs|A configuration cannot contain both cloud and backend blocks. Authenticate through the supported flow, initialise and confirm the organisation and workspace.
e0|A shopper sees a fast image response. What would best establish whether the origin was contacted?|Matching edge and upstream records|A short page load time|The browser’s padlock|A local miss may be served by a parent cache. Confirm which system supplied the bytes with matching request evidence.
e1|shop.example.com is an alias to an assigned edge name. Which name does the browser normally keep in its address bar?|shop.example.com|The last DNS target|The resolver address|A CNAME changes how the address is found. It does not send an HTTP redirect. The URL still determines the service identity the browser expects.
e2|The only certificate name is *.example.com. Which visitor name matches it?|pay.example.com|example.com|pay.uk.example.com|The star covers a single label here. The bare domain and the deeper name need other coverage. Verify the certificate chain and dates too.
e3|A public image has a shared freshness lifetime of 300 seconds. Its current age is 260 seconds. How long remains?|40 seconds|260 seconds|300 seconds|Subtract age from lifetime. At 300 seconds it becomes stale. A cache may revalidate it. A fresh lifetime is separate from how long the copy stays in storage.
d1|The team wants one place to group its Delivery Manager application components. Which object is this?|Delivery Manager workspace|Terraform CLI workspace|Provider lock file|The delivery workspace groups service configuration. A Terraform CLI workspace separates state for a configuration. Similar names describe different jobs.
d3|A general rule allows caching. A later matching caching behaviour forbids storage for receipts. Under the lab’s last-match model, which applies?|Do not store the receipt|Store every response|Whichever lifetime is longest|Evaluate the matching behaviours in order. Verify the private route as well as a public image. A broad rule placed last could reverse the protection in this example.
d4|An active environment version needs a rule edit. Where should it be made?|A new draft version|Directly in the active version|The visitor’s DNS record|An activated environment version is read-only. Create a new version, review the rule references and test that exact candidate.
d5|A customer published the required ownership challenge. What can that establish?|Control of the hostname|That all public traffic moved|That the origin is healthy|Proof of control, certificate readiness and changing the customer’s traffic alias are different steps. Check each separately.
d6|The environment is named live but only rehearsal is approved. Where should the production-profile candidate be activated?|AKAMAI_STAGING|AKAMAI_PRODUCTION|AKAMAI_DEVELOPMENT|The label does not choose the network. Use the rehearsal target, check activation status and verify a request while the customer route stays unchanged.
b10|The simulated API returns 202 Accepted and a status location. What does that tell you?|The work was accepted for processing|The live release is verified|The batch is guaranteed to succeed|Follow the returned status location and suggested retry interval. Inspect individual results before moving on. A successful status query can describe a failed job.
b12|Which pairing routes test traffic to a Development environment in this model?|Environment on development and hostname set on staging|Both on development|Environment on production and hostname set on development|The development-profile environment activates on AKAMAI_DEVELOPMENT. The service hostname set activates on AKAMAI_STAGING. The test also needs the intended routing information.
s2|The browser trusts the site but a new image fetch fails the source identity check. Which connection failed?|Edge to origin|Browser to edge|The local DNS exchange|The edge also acts as a client. A good public certificate does not confirm the origin certificate. Verify a fresh upstream request after correction.
s3|Receipts must stay out of both private and shared caches. Which response directive fits?|no-store|private alone|no-cache alone|Private permits private storage. No-cache permits storage subject to validation before reuse. No-store instructs caches to avoid storing this response. Previously saved copies need separate attention.
b13|A fictional HTTP history shows 200 OK for an image request. What else confirms the intended size arrived?|Check the returned body and expected dimensions|Look only at the time|Check only the URL|A successful status can accompany the wrong asset. Compare the request, relevant headers and safe details of the response in the simulated history.
b14|A candidate fixes checkout but also lets a prohibited test order through. What should happen?|Pause and investigate the regression|Approve because checkout opens|Remove the negative test|The permitted order and prohibited control test different requirements. Keep both in the regression suite.
b15|An AI report assigns blame to a firewall using only a 403 screenshot. What should the handover say?|Cause unverified, request matching evidence|The firewall definitely denied it|The application definitely denied it|Several systems can return a denial. Record what is known, what is uncertain and which redacted request record could resolve it.
b16|A new version serves only 1% of visits. The overall error rate looks fine. What should you compare before expansion?|Errors by version with request totals|Only the overall percentage|The release name|A failing small group can disappear in an average. Compare counts, rates, key journeys and the agreed observation window before expanding.`.split('\n')

 for(const line of rows){
  const [id,q,a,b,c,why]=line.split('|')
  const net=lessons.find(l=>l.id===id),tf=tfChecks.find(l=>l.id===id)
  const route=net?net.d:tf?5+tf.d:id.startsWith('e')?13:id.startsWith('d')||['b10','b12'].includes(id)?14:15
  const key=net?'n'+net.i:tf?'t'+tf.d:id
  const level=Trail.levels.find(l=>l.key===key)
  cards[id]={id,level,route,q,options:[a,b,c],why}
  routes[route].items.push(id)
 }
 const book=state.stamps??={won:[],runs:{},last:0,theme:0}
 const has=r=>book.won.includes(r.i)
 const next=()=>routes[book.last]&&book.runs[book.last]?routes[book.last]:routes.find(r=>book.runs[r.i])||routes.find(r=>!has(r))||routes[0]
 const done=r=>r.items.length-(book.runs[r.i]?.left.length??r.items.length)
 const count=()=>routes.filter(has).length
 const label=c=>c.route<5?'Network+ '+c.id:c.route<13?'Terraform '+c.id:c.level.title
 const medal=r=>'<span class="mailStamp stamp'+r.art+(has(r)?' earned':'')+'">'+islandArt(r.art,has(r))+'<b>'+(has(r)?'★':String(r.i+1).padStart(2,'0'))+'</b></span>'
 const action=r=>book.runs[r.i]?'Resume':has(r)?'Replay':'Start'
 function entry(){
  const r=next()
  return btn(medal(r)+'<span class=grow><strong>Stamp Trail</strong><small>'+count()+'/16 stamps · '+action(r)+' '+r.title+'</small></span>'+icon(4),'StampBook.open()','tileLink stampLink')
 }
 function pass(){
  const cleared=Trail.levels.filter(l=>l.done()).length
  const n=Trail.streak()
  const featured=routes.filter(has).slice(-3)
  for(const r of routes)if(featured.length<3&&!has(r))featured.push(r)
  return '<div class=passStats>'+[[parkXP(),'XP'],[cleared+'/92','Levels'],[n,n===1?'Day streak':'Days in a row']].map(([v,t])=>'<span><b>'+v+'</b><small>'+t+'</small></span>').join('')+'</div>'+
   '<button id="openStamps" type=button><span><strong>Stamp Trail · '+count()+'/16</strong><small>'+action(next())+' '+next().title+' →</small></span><span class=mailStack>'+featured.map(medal).join('')+'</span></button>'
 }
 function show(body){
  Trail.leave()
  if(location.hash!=='#stamps')history.pushState(null,'',location.pathname+(location.search||'')+'#stamps')
  page(2,'Stamp Trail','<div class=mailGame>'+body+'</div>')
 }
 function open(){
  const r=next()
  const list=(a,b)=>'<div class=mailGrid>'+routes.slice(a,b).map(t=>btn(medal(t)+'<span><strong>'+t.title+'</strong><small>'+t.topic+'</small><small class=mailFlag>'+(book.runs[t.i]?'Resume · '+done(t)+'/'+t.items.length:has(t)?'★ Collected · Replay':t.items.length+' stops')+'</small></span>','StampBook.start('+t.i+')','routeTile')).join('')+'</div>'
  show(back('Practice','Layout.go(3)')+'<section class=mailBanner><div><small>YOUR COLLECTION</small><h2>'+count()+' of 16 stamps</h2><p>Get every stop right to earn a stamp. Misses come back for another try.</p>'+btn(action(r)+' '+r.title+' →','StampBook.start('+r.i+')')+'</div>'+islandArt(7,true,state.islands.hat)+'</section>'+
   '<h2>Network+ · N10-009</h2>'+list(0,5)+'<h2>Terraform Associate · 004</h2>'+list(5,13)+'<h2>On the job</h2>'+list(13,16))
 }
 function start(i){
  if(!routes[i])return
  book.last=i
  book.runs[i]??={left:shuffle(routes[i].items),combo:0,best:0,choice:null,order:shuffle([0,1,2]),miss:0}
  save();draw()
 }
 function draw(){
  const r=routes[book.last],run=book.runs[r.i]
  const card=cards[run.left[0]],answered=run.choice!==null,ok=run.choice===0
  const score=done(r)+Number(ok)
  const map='<div class=mailWay aria-label="'+score+' of '+r.items.length+' stops solved">'+r.items.map((_,i)=>'<span class="'+(i<score?'arrived':i===score?'here':'')+'">'+(i<score?'✓':i+1)+'</span>').join('')+'</div>'
  const top=back('Stamp book','StampBook.open()')+'<div class=mailLine>'+medal(r)+'<span><b>'+r.title+'</b><small>'+htmlSafe(label(card))+'</small></span><em>'+run.combo+' in a row</em></div>'+map
  const feedback=answered?'<div class="mailAnswer '+(ok?'arrived':'retry')+'" role=status><strong>'+(ok?'✓ Delivered!':'Try this stop again')+'</strong><p>'+htmlSafe(card.why)+'</p></div>'+btn(score===r.items.length?'Collect stamp ★':run.left.length===1?'Try again →':'Next stop →','StampBook.advance()'):''
  const choices=run.order.map((j,i)=>'<button class="ccOption '+(answered?j===0?'ccYes':j===run.choice?'ccNo mailWrong':'':'')+'" '+(answered?'disabled':'onclick="StampBook.answer('+j+')"')+'><span>'+String.fromCharCode(65+i)+'</span>'+htmlSafe(card.options[j])+'</button>').join('')
  show(top+'<section class=mailBox><h2>'+htmlSafe(card.q)+'</h2>'+choices+feedback+
   '<div class=mailFoot>'+btn('Study this topic →','StampBook.study()','back')+'<small>Round saved</small></div></section>')
  if(answered)document.querySelector('.mailAnswer')?.scrollIntoView({block:'nearest'})
 }
 function answer(j){
  const run=book.runs[book.last]
  if(!run||run.choice!==null||![0,1,2].includes(j))return
  run.choice=j
  if(j===0){run.combo++;run.best=Math.max(run.best,run.combo)}
  else{run.combo=0;run.miss++}
  save();draw()
 }
 function advance(){
  const i=book.last,r=routes[i],run=book.runs[i]
  if(!run||run.choice===null)return
  const id=run.left.shift()
  if(run.choice!==0)run.left.push(id)
  if(run.left.length){
   run.choice=null;run.order=shuffle([0,1,2]);save();return draw()
  }
  const repeat=has(r)
  if(!repeat)book.won.push(i)
  delete book.runs[i]
  save()
  const following=next()
  show('<section class=mailEnd>'+medal(r)+'<h2>'+r.title+' · '+(repeat?'replayed':'stamp earned!')+'</h2><p>'+r.items.length+' stops solved · Best run of '+run.best+'<br>'+count()+' of 16 stamps collected</p>'+
   (count()===routes.length?'<b>Full collection! Every route is complete.</b>':btn(action(following)+' '+following.title+' →','StampBook.start('+following.i+')'))+btn('See my stamp book','StampBook.open()','ccNext')+'</section>')
 }
 function study(){
  const run=book.runs[book.last]
  if(!run)return
  const l=cards[run.left[0]].level
  history.pushState(null,'',location.pathname+(location.search||''))
  Trail.launch(l.id)
 }
 function brief(key){
  const relevant=Object.values(cards).filter(c=>c.level.key===key)
  if(!relevant.length)return ''
  return '<div class=mailNotes>'+relevant.map(c=>'<details><summary>'+htmlSafe(label(c)+' · '+c.q)+'</summary><b>'+htmlSafe(c.options[0])+'</b><p>'+htmlSafe(c.why)+'</p></details>').join('')+
   btn(action(routes[relevant[0].route])+' stamp route →','StampBook.start('+relevant[0].route+')','ccNext')+'</div>'
 }
 function theme(i){
  if(Number.isInteger(i)&&i>=0&&i<4){book.theme=i;save()}
  return book.theme||0
 }
 function awards(){
  const items=[
   ['Explorer','Finish one level',Trail.levels.some(l=>l.done()),0],
   ['Builder','Pass a Network+ lab',state.labs.length,1],
   ['Sleuth','Solve a security case',cleared(),2],
   ['Courier','Clear an edge mission',state.edge.length,3],
   ['Engineer','Verify a delivery ticket',dmState.passed,4],
   ['Collector','Collect three stamps',count()>=3,6]
  ]
  return '<h3>Milestones · '+items.filter(a=>a[2]).length+'/6</h3><div class=passAwards>'+items.map(([name,how,won,id])=>'<button type=button class="'+(won?'got':'')+'" aria-label="'+name+' · '+how+'" onclick="StampBook.tip(this,'+id+')">'+islandArt(id,!!won)+'<small>'+name+'</small></button>').join('')+'</div><p id="awardTip" aria-live=polite>Tap a badge to see how to earn it.</p>'
 }
 function tip(el){
  el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===el)))
  document.getElementById('awardTip').textContent=(el.classList.contains('got')?'✓ Earned · ':'')+el.getAttribute('aria-label')
 }
 return {open,start,answer,advance,study,entry,brief,pass,routes,cards,count,theme,awards,tip}
})()
window.parkBook=StampBook
