// Each run is a fresh, local thought experiment. The same model drives the
// predictions, the moving diagram, the experiment controls and the trace.
const Sims=(()=>{
 const dm='https://techdocs.akamai.com/delivery-mgr/',tf='https://developer.hashicorp.com/terraform/'
 const labels=['Shop UK','Shop EU']
 // A beat labels an event on screen and the time its path is reached.
 const beat=(seconds,text)=>[seconds,text]
 const labList=[
 {
  id:'launch',group:'Akamai Delivery Manager',icon:'shop',name:'Which shop opens?',
  courses:['delivery','release','edge','testing'],tags:'dns hostname environment staging production cutover',
  brief:'Open a test shop without moving any customers.',
  intro:['Staging is a private rehearsal. Production is the public shop. DNS is the address book shoppers use.',
   'A tester can go straight to staging. A shopper follows public DNS. Each network needs its own active setup.',
   'The first activation on each network includes the environment and its routed service hostname set. A staging override is local to the tester.'],
  controls:[['Visitor','Shopper','Staging tester'],['Public DNS','Old shop','Akamai'],['Active setup','Neither','Staging only','Production only','Both']],
  question:'Where does this visit end?',
  cases:[['A private rehearsal',1,0,1],['The same day, a real shopper',0,0,1],['Someone switched DNS early',0,1,1],['The grand opening',0,1,3],['A production-only launch',1,1,2]],
  answers:['Old shop','Staging shop','Production shop','No shop here'],
  goal:'Serve shoppers on Akamai and keep a working rehearsal shop for testers.',
  hint:'Trace the visitor first. Then see if that destination has a shop ready.',
  run(test,dns,active){
   const target=test?1:dns?2:0,ready=!target||!!(active&target),id=ready?target:3
   const why=[
    'The address book still gives the old address. Even a fully ready Akamai shop would get no visits from this shopper.',
    'Only the tester takes the special route. Staging has a shop ready and public DNS stays as it was.',
    'The shopper gets the Akamai address and the public network has a complete setup. Both pieces are in place.',
    (test?'The tester goes straight to staging.':'DNS sends this shopper to production.')+' That network has no active shop. The other network cannot fill in for it.'
   ][id]
   return {id,why,goal:id===2&&active===3,
    beats:[beat(0,test?'Test route':'Read DNS'),beat(.5,['Old address','Staging','Production'][target]),beat(1,ready?'Shop opens':'No setup')],
    trace:(test?'Local test mapping':'Fresh public lookup')+' → '+['legacy host','AKAMAI_STAGING','AKAMAI_PRODUCTION'][target]+(target?ready?' · active pair':' · no active pair':''),
    scene:show=>fork(show,[test?'tool':'person',test?'Tester':'Shopper',test?'Test route':'Public DNS'],
     [['shop','Old shop','Ready'],['flask','Staging',active&1?'Ready':'Empty'],['cloud','Production',active&2?'Ready':'Empty']],target,!ready)}
  },
  model:'A ready setup means a matching environment version and service hostname set version active on that network. Assume valid certificates, a reachable origin and a fresh DNS lookup. Later changes can be activated separately. For real changes, verify staging and production before moving traffic.',
  links:[['First activation',dm+'docs/initial-activation-environment'],['Activation API',dm+'reference/post-create-activation']]
 },
 {
  id:'rollout',group:'Akamai Delivery Manager',icon:'flask',name:'Is version 2 live?',
  courses:['delivery','automation','release','testing'],tags:'api poll location activation status staging production automation',
  brief:'Follow a release from the first receipt to the last check.',
  intro:['Both shops start on version 1. You ask one to switch to version 2. A receipt means your request arrived. Our shop switches only when the job succeeds.',
   'The API accepts a request for v2. Check its progress, then verify the active version on the chosen network.',
   'Follow the Location returned by the asynchronous activation. Check the terminal result and the active version on the target network. Public DNS already points to production.'],
  controls:[['Target','Staging','Production'],['Eventual result','Succeeds','Fails'],['Check time','Receipt','In progress','Finished']],
  question:'Which networks are on v2 at this check?',
  cases:[['The receipt arrives',1,0,0],['Still rolling out',1,0,1],['A successful rehearsal',0,0,2],['A failed public release',1,1,2],['Verify the live shop',1,0,2]],
  answers:['Neither network','Staging only','Production only','Both networks'],
  goal:'Verify a finished rehearsal on v2 while shoppers stay on v1.',
  hint:'Look at the check time. Has the job finished successfully on that network?',
  run(prod,fails,at){
   const done=at===2,ok=done&&!fails,id=ok?prod+1:0,stage=id===1?'v2':'v1',live=id===2?'v2':'v1'
   const job=done?(fails?'Failed':'Succeeded'):at?'Working':'Accepted'
   const why=done?(fails?'The job ended with an error. In this run the old version stayed active. Check the job details and both versions before retrying.':
    prod?'The production check now reads v2. Shoppers get the new behaviour. Staging was outside this request.':'The test shop proves v2 works there. The public shop still serves v1 until its own successful release.'):
    at?'The release is still in progress. These checks still show v1. Check again after the job finishes.':'A receipt is like an order number. It lets you check progress. The two version checks still read v1.'
   return {id,why,goal:id===1,
    beats:[beat(0,'Ask for v2'),beat(.68,job),beat(1.38,prod?'Public '+live:'Staging '+stage)],
    trace:'POST → Location → '+job+'\nVerified staging '+stage+'  /  production '+live,
    scene:show=>rollout(show,prod,at,job,stage,live,fails)}
  },
  model:'An illustrative timeline, with simplified job labels. One existing environment changes, using the same service hostname set. We take two independent version readings. In this example there is no partial rollout or other change. Always check actual versions after an error.',
  links:[['Request an activation',dm+'reference/post-create-activation'],['Read an activation',dm+'reference/get-activation']]
 },
 {
  id:'drift',group:'Terraform × Delivery Manager',icon:'code',name:'Three copies, one shop',
  courses:['terraform','delivery','automation','release'],tags:'terraform drift state apply plan refresh-only workspace description',
  brief:'Fix a workspace label that someone edited by hand.',
  intro:['Code is your wish list. State is your saved note, starting at Shop UK. Live is what Akamai shows. Plan previews. Apply saves.',
   'Someone can edit the workspace description outside Terraform. Plan previews a change. Apply carries it out. Saved state starts at Shop UK.',
   'Compare configured description, persisted snapshot (Shop UK) and provider read. Each independent run starts with the same Terraform state.'],
  controls:[['Code wants',...labels],['Live label',...labels],['Command','Plan','Apply','Plan refresh-only','Apply refresh-only']],
  question:'Which label values change after the command?',
  cases:[['Someone changed the live label',0,1,0],['Preview a new note',0,1,2],['Save what you saw',0,1,3],['Restore the label from code',0,1,1],['The team renamed the shop',1,0,1]],
  answers:['Nothing saved','State only','Live label only','Both state and live'],
  goal:'Make both saved state and live say Shop EU when live starts as Shop UK.',
  hint:'A plan only previews. Refresh-only lets Terraform record what it finds. Code stays as written.',
  run(code,live,cmd){
   const apply=cmd%2,refresh=cmd>1,after=apply&&!refresh?code:live,stored=apply?after:0
   const id=stored+(after!==live?2:0),next=code!==after
   const forecast=refresh?live?'would record Shop EU in state':'finds state already matches live':code!==live?'would change live to '+labels[code]:'finds live already matches code'
   const why=!apply?'This is a preview. Terraform '+forecast+'. Neither the saved note nor the shop changes.':
    refresh?(live?'Terraform copies the live label into the saved note.':'The saved note already matches the shop.')+(next?' The next ordinary plan will still propose '+labels[code]+' because the code stayed the same.':' All three copies now match.'):
    (code===live?'Live already matches the code.':'Terraform changes the shop label to match the code.')+(stored?' State now records Shop EU.':' The saved value is still Shop UK.')
   return {id,why,goal:id===3&&!live,
    beats:[beat(0,'Read '+labels[live]),beat(.77,refresh?'Code skipped':code===live?'Code agrees':'Code differs'),beat(apply&&live!==after?2.15:1.48,apply?'Save '+labels[stored]:'Preview only')],
    trace:'terraform '+(apply?'apply':'plan')+(refresh?' -refresh-only':'')+'\nState  UK → '+(stored?'EU':'UK')+'   Live  '+(live?'EU':'UK')+' → '+(after?'EU':'UK'),
    scene:show=>drift(show,code,live,after,stored,apply,refresh)}
  },
  model:'We compare just the description value on one tracked workspace. Assume a fresh provider read, no concurrent updates and an approved, successful apply. Labels have no effect on shop traffic. A refresh-only apply updates state without rewriting your source.',
  snippet:'resource "akamai_deliverymanager_workspace" "shop" {\n  # Other required fields omitted\n  description = "Shop UK"\n}',
  links:[['Workspace arguments',dm+'docs/rc-workspace'],['State and drift',tf+'tutorials/state/resource-drift'],['Refresh-only',tf+'tutorials/cloud-get-started/cloud-refresh-only']]
 },
 {
  id:'order',group:'Terraform × Delivery Manager',icon:'tool',name:'Race the build',
  courses:['terraform','delivery','automation'],tags:'terraform dependency graph reference implicit workspace environment depends_on',
  brief:'Race two build jobs, then make the order reliable.',
  intro:['The workspace is a folder. The environment goes inside. A link tells Terraform to wait for the folder. Typing its name gives no such instruction.',
   'A reference connects the environment to the workspace. A typed name can look identical but leaves the jobs independent.',
   'An expression referencing the workspace resource creates an implicit dependency. A literal alone creates no graph edge. Times are illustrative.'],
  controls:[['Environment uses','Typed name','Reference'],['Workspace ready','1 second','5 seconds'],['First free slot','2 seconds','6 seconds']],
  question:'When does the environment try to start?',
  cases:[['A quick folder',0,0,0],['The same code on a slow day',0,1,0],['Connect the jobs',1,1,0],['A busy worker',1,0,1],['A lucky schedule',0,1,1]],
  answers:['At 2s · succeeds','At 2s · too early','At 5s · succeeds','At 6s · succeeds'],
  goal:'Make the early 2s slot safe even when the workspace takes 5s.',
  hint:'A worker must be free. With a reference the folder must also be ready.',
  run(ref,slow,late){
   const ws=slow?5:1,slot=late?6:2,start=ref?Math.max(slot,ws):slot,fail=start<ws
   const id=fail?1:start===2?0:start===5?2:3
   const why=fail?'At 2 seconds the worker asks for a folder that only exists at 5 seconds. A typed name leaves the jobs free to race.':
    ref?(slot<ws?'The worker is free at 2s but waits until 5s. The reference tells Terraform what must exist first.':'The folder is ready before the worker is free. The reference still protects the order on a slower run.'):
    'This time the folder is ready first. The timing was lucky. Try a 5s workspace and a 2s worker, then switch to a reference.'
   return {id,why,goal:id===2,
    beats:[beat(0,'Start folder'),beat(Math.min(ws,slot)*.35,ws<slot?'Ready at '+ws+'s':'Free at '+slot+'s'),beat(start*.35,fail?'Too early':'Start at '+start+'s')],
    trace:'workspace_name = '+(ref?'akamai_deliverymanager_workspace.shop.workspace_name':'"shop"')+'\nWorkspace ready '+ws+'s  /  environment attempt '+start+'s',
    scene:show=>race(show,ws,slot,start,fail,ref)}
  },
  model:'Both resources are new. The slot is the earliest time a worker is available for the environment and it stays available. Our fictional API needs a ready workspace and does not retry. Real durations and scheduling vary. File order gives no guarantee.',
  snippet:'resource "akamai_deliverymanager_environment" "web" {\n  workspace_name = akamai_deliverymanager_workspace.shop.workspace_name\n  # Other arguments omitted\n}',
  links:[['Akamai environments',dm+'docs/rc-environment'],['Terraform references',tf+'language/expressions/references#named-values-and-dependencies']]
 },
 {
  id:'locks',group:'Security & trust',icon:'lock',name:'Two locks, one photo',
  courses:['security','edge','delivery','checkout','network'],tags:'tls ssl wildcard certificate san origin cache hit miss https',
  brief:'Find which certificate matters on each trip.',
  intro:['Your browser checks the name on the nearby server’s certificate. That server, the edge, checks the shop’s own server only if it needs to fetch the photo.',
   'Each HTTPS connection has a name check. A fresh cache hit can skip the second connection to the origin.',
   'Browser → edge and edge → origin are independent TLS sessions. Check each certificate against its own expected DNS name.'],
  controls:[['Browser visits','shop.example.com','pay.shop.example.com'],['Edge certificate','*.example.com','Exact visitor name'],['Saved photo','Fresh copy','No copy'],['Origin certificate','Right name','Wrong name']],
  question:'Where does the photo request end?',
  cases:[['A photo close to home',0,0,0,1],['The same photo after eviction',0,0,1,1],['An extra dot',1,0,0,0],['Fix just the visitor side',1,1,1,1],['Both names match',1,1,1,0]],
  answers:['Browser stops','Edge serves photo','Origin check fails','Origin sends photo'],
  goal:'Fetch a missing photo for pay.shop.example.com with both checks passing.',
  hint:'The star covers one name part only. Check the visitor first. Does the edge even need a second trip?',
  run(deep,exact,miss,bad){
   const host=deep?'pay.shop.example.com':'shop.example.com',cert=exact?host:'*.example.com'
   const front=matchesName(host,cert),id=!front?0:!miss?1:bad?2:3
   const why=[
    'The star can stand for “shop” but cannot cover “pay.shop”. The browser stops before asking for a photo, even if one is saved.',
    'The browser accepts the name. The edge already has a fresh photo. No connection to the shop’s own server is needed on this visit.',
    'The first lock opens. With no saved photo, the edge must fetch one. The second server shows the wrong name, so the edge stops the fetch.',
    'The first name matches. The edge needs a photo and checks the second name too. The origin sends the photo back through the edge.'
   ][id]
   const contact=id>=2
   return {id,why,goal:!!deep&&id===3,beats:[beat(0,'Connect'),beat(.65,front?'Edge ✓':'Name failed'),...(front?[beat(contact?1.3:.85,contact?bad?'Origin failed':'Origin ✓':'Cache hit')]:[])],
    trace:host+' ↔ '+cert+'  '+(front?'✓':'×')+'\n'+(contact?'origin.example.net ↔ '+(bad?'other.example.net  ×':'origin.example.net  ✓'):'Origin TLS skipped'),
    scene:show=>chain(show,[['person','Browser',deep?'pay.shop…':'shop…'],['lock','Edge',exact?'Exact name':'Wildcard'],['shop','Origin',bad?'Wrong name':'Right name']],contact?2:1,id===0||id===2,id===0?'Name failed':id===1?'Fresh photo':id===2?'Name failed':'Photo sent',id===1||id===3)}
  },
  model:'Both hostnames are configured. Assume trusted, in-date certificates, no browser cache, one reusable public photo and a fresh HTTPS connection when needed. The edge verifies origin.example.net. A broken origin check can be hidden by a fresh hit.',
  links:[['Origin connections',dm+'docs/troubleshoot-origin-connections'],['Wildcard rules','https://www.rfc-editor.org/rfc/rfc9525.html#section-6.3']]
 },
 {
  id:'denied',group:'Security & trust',icon:'shield',name:'Who sent the 403?',
  courses:['security','desk','edge','checkout','testing'],tags:'waf application firewall http 403 alert deny logs origin',
  brief:'Follow one checkout request through two doors.',
  intro:['A 403 means “forbidden”. The guard at the edge and the shop itself can both say no. Look for the first one that stops you.',
   'The web application firewall (WAF) can record a match or block it. The shop independently checks permission if the request arrives.',
   'Attribute the HTTP response using a correlated request ID, final WAF action and upstream status. A rule match alone does not establish enforcement.'],
  controls:[['Rule matched','No','Yes'],['On a match','Alert only','Deny'],['Shop permission','Allowed','Refused']],
  question:'Who answers this request?',
  cases:[['An alert at checkout',1,0,1],['Same alert, permitted account',1,0,0],['A stricter guard',1,1,1],['Nothing matched',0,1,1],['A permitted order',0,1,0]],
  answers:['Edge · 403','Shop · 403','Shop · 200'],
  goal:'Record a rule match and let an authorised shopper finish checkout.',
  hint:'A guard who only writes a note lets the request through. A deny action needs a match.',
  run(match,deny,refuse){
   const block=match&&deny,id=block?0:refuse?1:2
   const why=block?'The guard blocks this match before the shop sees it. The edge returns 403. Changing the shop permission would have no effect.':
    (match?'The guard writes an alert and passes the request on. ':'No rule matched, so the guard lets this request through. ')+(refuse?'The shop checks permission and returns 403. The shop’s own log proves the request arrived.':'The shop accepts the order and returns 200. A successful response can still have an alert.')
   return {id,why,goal:id===2&&!!match,beats:[beat(0,'Order 42'),beat(.65,block?'Blocked':match?'Alert only':'Passed'),beat(block?1.55:1.3,block?'Edge 403':refuse?'Shop 403':'Shop 200')],
    trace:'ID 42  WAF  '+(block?'DENY':match?'ALERT':'NO MATCH')+'\nID 42  Shop  '+(block?'not contacted':refuse?'403':'200')+'\nID 42  Browser  '+(id===2?'200':'403'),
    scene:show=>chain(show,[['person','Shopper','Order 42'],['shield','Edge guard',match?'Matched':'No match'],['shop','Shop',refuse?'No access':'Allowed']],block?1:2,id!==2,id===2?'200 OK':'403 refused',true)}
  },
  model:'Fictional, complete logs. We model one rule, no other policies, no caching and an unchanged response on the way back. In real investigations, check log coverage and correlate IDs before attributing a 403. A missing log alone cannot prove blocking.',
  links:[['Akamai rule actions','https://techdocs.akamai.com/application-security/reference/siem-action-and-attack-type-exceptions']]
 },
 {
  id:'access',group:'Security & trust',icon:'key',name:'Can I deploy?',
  courses:['security','desk','identity','automation'],tags:'identity mfa rbac device access permissions authentication authorisation conditional',
  brief:'Try a badge, a device check and a job role.',
  intro:['A password has already worked. Our shop also asks for a second proof, a safe device and permission to publish.',
   'In this company, signing in needs multi-factor authentication (MFA) and a compliant device. The app then checks your job role.',
   'This fictional policy requires successful MFA and device compliance. Application authorisation separately requires the deploy role.'],
  controls:[['Second proof','Missing','Passed'],['Device check','Failed','Passed'],['Role','Viewer','Publisher']],
  question:'What is the first result?',
  cases:[['A publisher with only a password',0,1,1],['A borrowed device',1,0,1],['Signed in as a viewer',1,1,0],['Ready to publish',1,1,1],['Three checks remain',0,0,0]],
  answers:['Need second proof','Device blocked','View only','Can publish'],
  goal:'Get signed in with read access but no permission to publish.',
  hint:'Follow the checks from left to right. A job title cannot skip a failed sign-in check.',
  run(mfa,device,role){
   const id=!mfa?0:!device?1:!role?2:3
   return {id,goal:id===2,why:[
    'A password is only one proof. The shop pauses for the second proof before checking the device or the role.',
    'You proved who you are. This device still fails the company’s rules. A publisher badge cannot override that check.',
    'The shop knows who you are and accepts your device. Your viewer badge lets you read, but the publish button stays locked.',
    'Both sign-in checks pass and the publisher role grants this particular action. That does not grant every other permission.'
   ][id],
    beats:[beat(0,mfa?'Proof ✓':'Need proof'),...(mfa?[beat(.65,device?'Device ✓':'Device failed')]:[]),...(mfa&&device?[beat(1.3,role?'Publish':'Read only')]:[])],
    trace:'MFA '+(mfa?'✓':'required')+' → device '+(!mfa?'skipped':device?'✓':'failed')+' → role '+(id<2?'skipped':role?'publisher':'viewer'),
    scene:show=>chain(show,[['key','2nd proof',mfa?'Passed':'Missing'],['device','Device',device?'Passed':'Failed'],['badge','Role',role?'Publisher':'Viewer']],Math.min(id,2),id!==3,['Proof needed','Blocked','View only','Publish ✓'][id],false)}
  },
  model:'Our made-up company evaluates these checks in order for teaching. Real systems can combine checks and use different policies. This represents a decision about one action, never a real permission change.',
  links:[['Conditional access policies','https://learn.microsoft.com/en-gb/entra/identity/conditional-access/concept-conditional-access-policies']]
 },
 {
  id:'routes',group:'Network+ & edge',icon:'router',name:'Pick the next hop',
  courses:['network','outage','edge'],tags:'subnet router routing table longest prefix match cidr ipv4 default route',
  brief:'Steer a packet using the most specific address match.',
  intro:['Think country, town, then street. Use the most precise sign that fits. The default sign catches everything else.',
   'A /24 matches the first three address numbers here. A /16 matches the first two. A /0 is the fallback.',
   'Select the longest matching prefix from installed IPv4 routes. A non-matching prefix never wins, regardless of its length.'],
  controls:[['Destination','10.8.4.9','10.8.5.9','10.9.4.9'],['Lab · 10.8.4.0/24','Absent','Installed'],['Town · 10.8.0.0/16','Absent','Installed']],
  question:'Which exit does this router use?',
  cases:[['Three signs fit',0,1,1],['Next street over',1,1,1],['Another town',2,1,1],['Lab route removed',0,0,1],['Only a fallback',0,0,0]],
  answers:['Lab · /24','Town · /16','Default · /0'],
  goal:'Keep both routes installed and send a packet through Town.',
  hint:'Compare the address from the left. Lab needs 10.8.4 and Town needs 10.8. Ignore absent routes.',
  run(dest,lab,town){
   const ip=['10.8.4.9','10.8.5.9','10.9.4.9'][dest],hit24=lab&&ip.startsWith('10.8.4.'),hit16=town&&ip.startsWith('10.8.')
   const id=hit24?0:hit16?1:2
   const why=hit24?'10.8.4 matches all three required numbers. That is the most precise available sign, so the lab exit wins.':
    (lab?'The address does not begin with 10.8.4. ':'There is no lab sign. ')+(hit16?'It does begin with 10.8, so the town sign beats the fallback.':(town?'It also misses 10.8. ':'The town sign is absent too. ')+'Only the default exit fits.')
   return {id,why,goal:!!lab&&!!town&&id===1,beats:[beat(0,'Read IP'),beat(.5,'Compare'),beat(1,['Lab /24','Town /16','Default /0'][id])],
    trace:ip+' matches '+[hit24&&'/24',hit16&&'/16','/0'].filter(Boolean).join(', ')+' → '+['/24','/16','/0'][id],
    scene:show=>fork(show,['router','Router',ip],[['tool','Lab /24',lab?'10.8.4.x':'Absent'],['shop','Town /16',town?'10.8.x.x':'Absent'],['cloud','Default /0','Any IP']],id,false)}
  },
  model:'An exit is a next hop, not a guarantee of arrival. All installed routes are usable. There is always a default route. The number shortcut works for the byte-aligned prefixes here. Other prefix lengths can split a number into individual bits.',
  links:[['IPv4 route selection','https://www.rfc-editor.org/rfc/rfc1812.html#section-5.2.4.3']]
 }
 ]
 // Draw with the same scale on every phone. Paths have visible direction
 // markers at rest, so reduced motion and a paused frame tell the same story.
 const ink='#244767',mint='#087668',red='#b13845',idle='#8299ae'
 const glyph={
  shop:'M3 11v10h18V11 M2 9l2-6h16l2 6q-2.5 5-5 0-2.5 5-5 0-2.5 5-5 0-2.5 5-5 0 M9 21v-6h6v6',
  person:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2q0-6 8-6t8 6v2z',
  flask:paths[1],cloud:'M7 19h11a4 4 0 0 0 0-8A6 6 0 0 0 6 9a5 5 0 0 0 1 10z',
  shield:'M12 2l9 4q0 12-9 16Q3 18 3 6z M8 11l3 3 5-5',
  key:'M12 8a5 5 0 1 1-5-5q5 0 5 5M11 11l10 10m-4-4 3-3m-6 0 2-2',
  badge:'M3 5h18v15H3z M9 5V2h6v3 M10 11a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M5 17q3-6 6 0m3-6h4m-4 4h3',
  device:'M4 4h16v13H4zM2 20h20M9 11l2 2 4-5',
  router:'M2 10h20v10H2z M5 10V3m14 7V3 M6 15h1m3 0h1m3 0h4',
  lock:'M4 10h16v11H4z M7 10V7a5 5 0 0 1 10 0v3 M12 14v3',
  code:'M7 6l-5 6 5 6M17 6l5 6-5 6M14 3l-4 18',
  tool:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5m-9 5v10',
  note:paths[2],clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2'
 }
 function symbol(k,x,y,c=ink,r=20){
  const s=r/20
  return '<g transform="translate('+x+' '+y+') scale('+s+')"><circle r="20" fill="'+(c===mint?'#d2f8e9':c===red?'#ffe2df':'#fff')+'" stroke="'+c+'" stroke-width="1.8"/><path d="'+glyph[k]+'" transform="translate(-13 -13) scale(1.08)" fill="none" stroke="'+c+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></g>'
 }
 function label(x,y,t,c=ink,size=13,left=false){
  return '<text text-anchor="'+(left?'start':'middle')+'" x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'" font-weight="700">'+htmlSafe(t)+'</text>'
 }
 function pin([k,title,value],x,y,c,side=false,r=20){
  return symbol(k,x,y,c,r)+label(side?x+28:x,side?y-2:y+r+18,title,ink,13,side)+label(side?x+28:x,side?y+14:y+r+34,value,c===idle?'#536b81':c,12,side)
 }
 function board(h,svg){
  return '<svg class=simMap aria-hidden="true" viewBox="0 0 340 '+h+'"><defs>'+
   [mint,red,ink].map((c,i)=>'<marker id="tip'+i+'" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5 0 10z" fill="'+c+'"/></marker>').join('')+
   '</defs>'+svg+'</svg>'
 }
 function line(path,c=idle,t=0,dur=.7){
  const active=c!==idle
  const rail='<path d="'+path+'" stroke="'+c+'" stroke-width="'+(active?2.6:1.7)+'" fill="none" '+(active?'marker-end="url(#tip'+[mint,red,ink].indexOf(c)+')"':'stroke-dasharray="4 4"')+'/>'
  if(!active)return rail
  // A finite animation with a static annotated end state. Replaying creates
  // a fresh SVG clock. Match the motion preference before starting the clock.
  const noMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  return rail+(noMotion?'':'<g opacity="0" class="simPulse"><set attributeName="opacity" to="1" begin="'+t+'s" dur="'+dur+'s"/><circle r="10" fill="#fff" stroke="'+c+'" stroke-width="1.6"/><rect x="-6" y="-4.5" width="12" height="9" rx="1.5" fill="'+c+'"/><path d="M-5 -3L0 1 5 -3" stroke="#fff" stroke-width="1.4" fill="none"/><animateMotion path="'+path+'" begin="'+t+'s" dur="'+dur+'s" fill="freeze"/></g>')
 }
 function fork(show,from,options,index,fail){
  const path=i=>'M78 75 C135 75 117 '+(26+i*50)+' 167 '+(26+i*50)
  const tone=i=>show&&i===index?fail?red:mint:idle
  return board(152,options.map((_,i)=>line(path(i),tone(i),0,1)).join('')+pin(from,54,75,ink)+
   options.map((v,i)=>pin(v,190,26+50*i,tone(i),true,17)).join('')+
   (show?label(319,31+50*index,fail?'×':'✓',tone(index),18):''))
 }
 function chain(show,nodes,end,stop,status,reply){
  const tone=i=>!show||i>end?idle:i===end&&stop?red:mint
  const x=i=>52+i*118
  let body=nodes.map((n,i)=>pin(n,x(i),56,tone(i))).join('')
  if(show&&end===0)body+=line('M12 56H29',tone(0),0,.55)
  for(let i=1;i<=2;i++)body+=line('M'+(x(i-1)+23)+' 56H'+(x(i)-25),tone(i),(i-1)*.65,.65)
  if(show&&reply)for(let i=end;i>0;i--){
   const from=x(i),to=x(i-1)
   body+=line('M'+(from-7)+' 33V24Q'+(from-7)+' 12 '+(from-19)+' 12H'+(to+19)+' Q'+(to+7)+' 12 '+(to+7)+' 24V33',tone(end),end*.65+(end-i)*.65,.65)
  }
  if(show)body+=label(x(end),131,status,tone(end),13)
  return board(143,body)
 }
 function rollout(show,p,at,job,stage,live,fail){
  const complete=at===2,c=show?complete?fail?red:mint:ink:idle
  const tracks=[0,1].map(i=>line('M166 58Q193 58 204 '+(i?110:33),show&&complete&&!fail&&i===p?mint:idle,.68)).join('')
  return board(144,tracks+line('M69 58H118',show?ink:idle)+pin(['note','Request','v2'],46,58,ink)+
   pin(['clock','Job',show?job:'Check…'],142,58,c)+
   [0,1].map(i=>pin([i?'cloud':'flask',i?'Production':'Staging',show?(i?live:stage):'Started v1'],228,i?112:31,i===p?c:idle,true)).join(''))
 }
 function drift(show,code,live,after,stored,apply,refresh){
  const change=live!==after,saveNote=stored!==0
  const value=(before,end)=>show&&before!==end?(before?'EU':'UK')+' → '+(end?'EU':'UK'):labels[before]
  return board(169,
   line('M156 41Q111 -11 66 41',!refresh&&show?ink:idle,0,.75)+
   line('M76 60H145',!refresh&&apply&&change&&show?mint:idle,.8,.65)+
   line('M195 60H265',show&&(refresh||apply)?apply?mint:ink:idle,refresh?0:change?1.5:.8,.72)+
   pin(['code','Code',labels[code]],52,60,refresh?idle:ink)+
   pin(['cloud','Live',value(live,after)],170,60,change&&show?mint:ink)+
   pin(['note','State',value(0,stored)],289,60,saveNote&&show?mint:ink)+
   label(170,149,show?apply?refresh?'Read live → record state':'Apply code → record state':refresh?'Preview only · read live label':'Read live → compare with code':'Before the command',ink,13))
 }
 function race(show,ws,slot,attempt,fail,ref){
  const t=s=>90+s*37
  let body=''
  for(let s=0;s<=6;s++)body+='<path stroke="#d2e4ef" d="M'+t(s)+' 30v76"/>'+label(t(s),21,s+'s',ink,12)
  body+=label(9,53,'Folder',ink,13,true)+label(9,96,'Worker',ink,13,true)
  body+=line('M90 49H'+t(ws),show?mint:idle,0,ws*.35)+label(t(ws),39,'Ready',mint,11)
  body+=line('M90 92H'+t(slot),show?ink:idle,0,slot*.35)+label(t(slot),82,'Free',ink,11)
  if(show&&attempt>slot)body+=line('M'+t(slot)+' 92H'+t(attempt),mint,slot*.35,(attempt-slot)*.35)
  if(show)body+=label(t(attempt),111,fail?'× Early':'✓ Start',fail?red:mint,12)
  return board(151,body+label(170,138,ref?'Reference · waits for both':'Typed name · worker goes when free'))
 }
 const book=state.simulators??={}
 const find=id=>labList.find(l=>l.id===id)
 const record=l=>book[l.id]??={at:0,won:[],pick:null,free:false,values:l.cases[0].slice(1),star:false}
 const score=l=>record(l).won.length+Number(record(l).star)
 const total=()=>labList.reduce((n,l)=>n+score(l),0)+state.clocks.won.length
 const max=labList.reduce((n,l)=>n+l.cases.length+1,6)
 const link=l=>"Sims.open('"+l.id+"')"
 const badge=l=>'<svg class=simBadge viewBox="0 0 46 46" aria-hidden="true">'+symbol(l.icon,23,23,score(l)===6?mint:ink)+'</svg>'
 const stamps=l=>'<span class=simStamps aria-label="'+score(l)+' of 6 complete">'+l.cases.map((_,i)=>'<i class="'+(record(l).won.includes(i)?'got':'')+'"></i>').join('')+'<b class="'+(record(l).star?'got':'')+'">'+(record(l).star?'★':'☆')+'</b></span>'
 const tileFor=l=>btn(badge(l)+'<span><b>'+l.name+'</b><small>'+l.brief+'</small>'+stamps(l)+'</span>'+icon(4),link(l),'simTile')
 function go(hash){
  Trail.leave()
  if(location.hash!==hash)history.pushState(null,'',hash)
 }
 function entry(){
  return btn('<span class=revIcon>'+pixel(5,36)+'</span><span><b>Simulator arcade · '+total()+'/'+max+'</b><small>Two clocks, one shop + '+labList.length+' animated labs</small></span>'+icon(4),'Sims.hub()','revLink simEntry')
 }
 function search(){
  return [['Simulator arcade','Interactive labs','Sims.hub()','simulations animated experiment predict'],...labList.map(l=>[l.name,'Simulator · '+l.group,link(l),(l.group+' '+l.tags+' simulator').toLowerCase()])]
 }
 function related(c){
  const items=labList.filter(l=>l.courses.includes(c.id)),clocks=['edge','delivery','checkout','release','network'].includes(c.id)
  return Layout.fold('Interactive simulators · '+(items.length+Number(clocks)),items.map(tileFor).join('')+(clocks?Clocks.entry():'')+btn('All simulators →','Sims.hub()','spLink'))
 }
 function hub(){
  go('#sims')
  const next=labList.find(l=>score(l)>0&&score(l)<6)||labList.find(l=>score(l)<6)
  const button=next?btn((score(next)?'Continue':'Play')+' · '+next.name+' →',link(next),'simStart'):btn('Explore both clocks →','Clocks.open()','simStart')
  const intro='<div class=simHero><div>'+pixel(6,44)+'<div><b>'+total()+' / '+max+' challenges</b>'+track(total(),max)+'</div></div><p>Guess what happens, watch it play out, then change one thing. Solve each experiment to earn a star.</p>'+button+'</div>'
  const sections=[...new Set(labList.map(l=>l.group))].map((group,i)=>'<h2 class=groupTitle>'+group+'</h2><div class=simGrid>'+labList.filter(l=>l.group===group).map(tileFor).join('')+(i===3?Clocks.entry():'')+'</div>').join('')
  page(1,'Simulator arcade','<section class=simPage>'+back('Labs','Layout.go(2)')+intro+sections+'</section>')
 }
 let lab
 function route(){
  if(location.hash==='#sims')hub()
  else if(location.hash.startsWith('#sims/'))open(location.hash.slice(6))
  else return false
  return true
 }
 function open(id){
  lab=find(id)
  if(!lab)return hub()
  go('#sims/'+id)
  const detail=Layout.fold('Under the hood','<p>'+lab.model+'</p>'+(lab.snippet?'<small>Example only · partial configuration</small><pre>'+htmlSafe(lab.snippet)+'</pre>':'')+lab.links.map(([name,url])=>'<a href="'+url+'" target="_blank" rel="noopener">'+name+' ↗</a>').join(''))
  const related=Layout.fold('Keep learning',lab.courses.map(key=>Study.all.find(c=>c.id===key)).map(c=>btn(c.title+' →',"Study.open('"+c.id+"')",'spLink')).join(''))
  page(1,lab.name,'<section class=simPage>'+back('All simulators','Sims.hub()')+'<div id=simGame>'+render()+'</div>'+detail+related+'</section>')
  save()
 }
 function tabs(r){
  return '<div class=studyTabs role=group aria-label="Lab mode">'+['Predict','Experiment '+(r.star?'★':'☆')].map((s,i)=>'<button id="simTab'+i+'" aria-pressed="'+(!!i===r.free)+'" onclick="Sims.mode('+i+')">'+s+'</button>').join('')+'</div>'
 }
 function progress(r){
  return '<div class=clockSteps>'+lab.cases.map((v,i)=>'<button id="simStep'+i+'" aria-label="Prediction '+(i+1)+(r.won.includes(i)?', solved':'')+'" aria-pressed="'+(i===r.at)+'" onclick="Sims.step('+i+')">'+(r.won.includes(i)?'✓':i+1)+'</button>').join('')+'</div>'
 }
 function settings(values,free){
  return '<div class="simInputs '+(free?'editable':'')+'">'+lab.controls.map(([title,...opts],i)=>free?
   '<label>'+title+'<select id="simInput'+i+'" onchange="Sims.change('+i+',this.selectedIndex)">'+opts.map((s,j)=>'<option '+(values[i]===j?'selected':'')+'>'+s+'</option>').join('')+'</select></label>':
   '<span>'+title+'<strong>'+opts[values[i]]+'</strong></span>').join('')+'</div>'
 }
 function finish(){
  const n=labList.indexOf(lab)
  const next=labList.slice(n+1).concat(labList.slice(0,n)).find(l=>score(l)<6)
  return '<div class=simPrize>'+pixel(6,40)+'<b>All six solved!</b></div>'+btn(next?'Next lab · '+next.name+' →':'Back to the arcade →',next?link(next):'Sims.hub()','primary')
 }
 function actions(r,o){
  if(!r.free&&r.pick!==o.id)return btn('Try again','Sims.retry()','primary')+btn('Test a different setting','Sims.copy()','revWatch')
  if(score(lab)===6)return finish()
  if(r.free)return (r.won.length<5?btn(r.won.includes(r.at)?'Next prediction →':'Back to prediction →','Sims.next()','revWatch'):'')
  return (r.won.length<5?btn('Next prediction →','Sims.next()','primary'):btn('Earn the experiment star →','Sims.mode(1)','primary'))+btn('Experiment with this setup','Sims.copy()','revWatch')
 }
 function map(o,show){
  if(!show)return o.scene(false)
  const beats=o.beats.map(([at,text],i)=>'<span style="animation-delay:'+at+'s"><b>'+(i+1)+'</b>'+htmlSafe(text)+'</span>').join('')
  return o.scene(true)+'<div class=simBeats>'+beats+'</div>'
 }
 function compare(r,o){
  if(!r.free||!r.last)return ''
  const i=r.values.findIndex((v,i)=>v!==r.last[i])
  if(i===-1)return ''
  const prev=lab.run(...r.last),opts=lab.controls[i]
  return '<div class=simCompare><b>'+opts[0]+'</b> · '+opts[r.last[i]+1]+' → '+opts[r.values[i]+1]+
   '<br>'+(prev.id===o.id?'Same outcome':'Previously · '+lab.answers[prev.id])+'</div>'
 }
 function feedback(r,o){
  const win=r.pick===o.id
  const top=r.free?(o.goal?r.star?'★ Goal reached!':'You found a working example. Try changing it and rebuilding it for a star.':'Experiment result'):win?'✓ You called it!':'Your guess · '+lab.answers[r.pick]
  return '<div id=simResult role=status tabindex="-1" class="simFeedback '+(!r.free&&!win?'retry':'')+'"><small>'+top+'</small><h2>'+lab.answers[o.id]+'</h2>'+compare(r,o)+'<p>'+o.why+'</p>'+
   '<pre>'+htmlSafe(o.trace)+'</pre></div>'+actions(r,o)
 }
 function render(){
  const r=record(lab),free=r.free,c=lab.cases[r.at],values=free?r.values:c.slice(1),o=lab.run(...values),show=free||r.pick!=null
  if(!r.order)r.order=shuffle(lab.answers.map((_,i)=>i))
  const title=free?'<div class=simGoal><b>'+(o.goal&&r.star?'★ Goal reached':'☆ Your mission')+'</b> '+lab.goal+'</div>':
   progress(r)+'<small class=simKicker>'+lab.group+' · '+(r.at+1)+'/5</small><h2>'+c[0]+'</h2>'
  const hint='<details class=simHint><summary>Need a hint?</summary><p>'+lab.hint+'</p></details>'
  const ask='<h3 id=simAsk>'+lab.question+'</h3><div class=simChoices>'+r.order.map((j,i)=>btn('<span>'+String.fromCharCode(i+65)+'</span>'+lab.answers[j],'Sims.predict('+j+')','simPick')).join('')+'</div>'+hint
  const game='<div class=simCard>'+title+settings(values,free)+'<div id=simScene>'+map(o,show)+'</div>'+
   (show?'<div class=simBar>'+btn('↻ Replay','Sims.replay()','simReplay')+(free?btn('Reset setup','Sims.reset()','simReplay')+hint:'')+'</div>'+feedback(r,o):ask)+'</div>'
  const note=(!r.free&&r.at===0&&r.pick==null)?'<p class=simBrief>'+dText(...lab.intro)+'</p>':'<details class=simBrief><summary>How to play</summary><p>'+dText(...lab.intro)+'</p></details>'
  return tabs(r)+note+game
 }
 // Keep the controls stable and keyboard focus local between independent runs.
 function paint(focus,align=false){
  const y=window.scrollY
  $('#simGame').innerHTML=render()
  save()
  const el=$('#'+focus)
  el?.focus?.({preventScroll:true})
  if(align){
   const target=focus==='simResult'?$('#simScene'):$('.simCard')
   target?.scrollIntoView?.({block:'start'})
  }else if(y)scrollTo(0,y)
 }
 function mode(i){
  const r=record(lab)
  r.free=!!i
  paint('simTab'+i)
  if(r.free)$('#simTab1')?.scrollIntoView?.({block:'start'})
 }
 function step(i){
  if(!Number.isInteger(i)||!lab.cases[i])return
  const r=record(lab)
  r.at=i;r.free=false;r.pick=null;r.order=null
  paint('simStep'+i,true)
 }
 function next(){
  const r=record(lab)
  if(r.free&&!r.won.includes(r.at))return step(r.at)
  for(let d=1;d<=lab.cases.length;d++){
   const i=(r.at+d)%lab.cases.length
   if(!r.won.includes(i))return step(i)
  }
  mode(1)
 }
 function predict(i){
  const r=record(lab)
  if(r.free||r.pick!=null||!Number.isInteger(i)||!lab.answers[i])return
  r.pick=i
  if(i===lab.run(...lab.cases[r.at].slice(1)).id&&!r.won.includes(r.at))r.won.push(r.at)
  paint('simResult',true)
 }
 function change(i,v){
  const r=record(lab)
  if(!r.free||!Number.isInteger(i)||!Number.isInteger(v)||v<0||!lab.controls[i]?.[v+1])return
  if(r.values[i]===v)return
  r.last=r.values.slice()
  r.values[i]=v
  if(lab.run(...r.values).goal)r.star=true
  paint('simInput'+i)
 }
 function reset(first=true){
  const r=record(lab)
  r.last=null
  r.values=lab.cases[first?0:r.at].slice(1)
  r.free=true
  paint('simInput0',true)
 }
 function replay(){
  const r=record(lab)
  if(r.free||r.pick!=null)$('#simScene').innerHTML=map(lab.run(...(r.free?r.values:lab.cases[r.at].slice(1))),true)
 }
 return {hub,open,related,route,entry,search,mode,step,next,change,predict,reset,copy:()=>reset(false),retry:()=>step(record(lab).at),replay,labList,total}
})()
