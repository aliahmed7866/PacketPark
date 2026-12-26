// One small experiment per walkthrough. Each choice varies one detail and
// reports the evidence it changes. A film check never awards exam credit.
const Walks=(()=>{
 const entries=walkScripts.map(record=>{
  const [head,...parts]=record.split('\n')
  const [key,anchor,topic,title,cast]=head.split('|')
  const check=parts.pop().split('|')
  const [question,right,wrong,reason]=parts.pop().split('|')
  const prediction={scene:2,question,right,wrong,reason}
  const scenes=parts.map(line=>{
   const j=line.indexOf(' '),end=line.indexOf(':')
   return {move:line.slice(0,j),title:line.slice(j+1,end),text:line.slice(end+1)}
  })
  const chapter=anchor[0]==='p'?'security':lessons[+anchor.slice(1)].d
  return {key,anchor,topic,title,scenes,check,prediction,chapter,actors:cast.split('~').map(s=>[s[0],s.slice(2)])}
 })
 const get=k=>entries.find(e=>e.key===k)
 const at=k=>entries.filter(e=>e.anchor===k)
 const experiments={
  n0:['Which clue do you have?', 'One layer handles the signal. Others move the pieces into place and let the app turn them back into a picture.', 'Layer 1 carries bits. Layer 2 moves frames locally. Layer 3 routes the packet. Layer 4 can deliver a reliable stream. Layers 5 to 7 handle the conversation, representation and application.', 'The OSI model is a reference. Here TCP sequences bytes across IP packets. The application interprets the file format and colour profile after reassembly.',
   ['Odd colours','Layer 6 · Presentation','The whole file arrived. Start with how the app reads the colours. Try opening the same file in a second viewer.'],
   ['Late pieces','Layer 4 · Transport','A later piece gets there first. TCP uses sequence numbers to put the bytes back in order before the app reads them.'],
   ['No signal','Layer 1 · Physical','The phone can’t receive the Wi-Fi signal. Start with the radio and coverage. No bits can cross that link yet.']],
  p0:['An unusual order matches this rule', 'An alert tells someone what happened. A block stops the order. A single rule can do both.', 'A detective control identifies an event. A preventive control stops it. A corrective control helps restore normal service afterwards.', 'Separate the function from the implementation. Verify the matched rule, the action recorded for this request and the outcome at the checkout service. The example assumes no other rule intervenes.',
   ['Alert only','Detect · checkout continues','The analyst sees a warning. The rule allows the order through. The customer can still pay.'],
   ['Block only','Prevent · checkout stops','The rule refuses the order. The customer cannot pay. This setting sends no alert to the analyst.'],
   ['Both','Detect and prevent','The order stops and an alert goes to the analyst. Match the request ID to see exactly which control acted.']],
  w0:['What comes back after the SYN?','TCP uses a three-way handshake to open a connection.','The client sends a SYN. The server replies with SYN-ACK and the client acknowledges it.','The two peers exchange initial sequence numbers. A reset in response to a SYN can come from a host or an intermediary. Silence alone cannot identify the cause.',
   ['SYN-ACK','Reply received','The server acknowledged the opening message. Send the final ACK to complete the handshake.'],
   ['Reset','Connection refused','Something actively rejected the attempt. Check that the service is listening on the intended port.'],
   ['Silence','No reply observed','A lost packet, filtering and a missing return path could all look like this. Compare both ends before deciding.']],
  w1:['Where is the destination?','ARP finds a local hardware address from an IPv4 address.','Address Resolution Protocol lets a sender learn the next hop’s MAC address on this Ethernet link.','After route selection, resolve the on-link next hop. The Ethernet destination changes at each routed hop. Without translation the IP destination stays the same.',
   ['Same subnet','Frame → printer','The printer is on this Ethernet link. With an empty table the laptop asks for the printer’s MAC address.'],
   ['Remote subnet','Frame → gateway','The IP packet still names the remote printer. The frame needs the gateway’s MAC address for the first hop.']],
  w2:['Change the router lifetime','SLAAC lets a device make its own IPv6 address. A route out is a separate setting.','Stateless address autoconfiguration uses an advertised prefix and checks for a duplicate address. The router lifetime concerns forwarding.','An autonomous prefix in a Router Advertisement can support SLAAC with a zero Router Lifetime. Default router discovery and prefix validity use different timers.',
   ['1,800 seconds','Default router available','The laptop can use this router while the lifetime is valid. Assume a valid prefix and no other router.'],
   ['Zero','No default via this router','The address can remain valid. Local neighbours are still reachable even though there’s no default router here. No off-link frame is sent.'],
   ['Zero + router B','Default via B','The second router still advertises a valid lifetime. With forwarding available through B the same address can reach the website.']],
  w3:['Follow a reply to the shared IP','Port translation lets several devices share an outside address.','Network address and port translation assigns distinct outside ports to connections heading to the same server.','For this TCP example the outside address, remote endpoint and protocol are fixed. The translated port selects a live mapping back to the private address and port.',
   ['Port 40001','Laptop A · 10.0.0.4','A’s connection uses 40001 on the public side. The router restores A’s private address and original port.'],
   ['Port 40002','Laptop B · 10.0.0.5','Only the outside port changed. The second entry points back to B, even though both laptops chose the same local port.'],
   ['Port 40003','No matching entry','There are only two mappings in this example. The router has no destination for this reply.']],
  w4:['Break the direct link from A to B','Spanning Tree keeps a spare connection from creating a loop.','Switches agree on a loop-free set of forwarding ports. An alternate port can take over when a link fails.','In Rapid Spanning Tree, an alternate port can be discarding on a healthy physical link. After failure the topology must converge before the new path is usable.',
   ['Link up','A → B','One port on the B–C link is discarding. A broadcast can reach all three switches without circling back.'],
   ['Link down','A → C → B','Once the tree converges, B reaches A through C. There can be a short interruption during the change.']],
  w5:['Stop the trace after…','DHCP lends a device an address for a period of time called a lease.','A new DHCPv4 client typically goes through Discover, Offer, Request and Acknowledge. The initials spell DORA.','The client selects a server in DHCPREQUEST. A DHCPACK can confirm the binding and supply options. A capture missing a reply does not prove the server failed.',
   ['Offer','An address is available','A server has proposed a lease. The client hasn’t selected an offer yet.'],
   ['Request','The client has chosen','The laptop has requested an address. Look for a matching acknowledgement.'],
   ['ACK','Lease acknowledged','The server confirmed the lease. Now inspect the address, prefix, router and DNS options actually installed.']],
  w6:['The name appears at 12:00:30. Ask again at…','A resolver can remember that a name was missing.','A cached NXDOMAIN answer can outlive the change that creates the name. This resolver caches the error for 120 seconds.','An authoritative negative reply with an SOA can be cached. The negative TTL is bounded by the smaller of the SOA record TTL and its MINIMUM field. This example has no early refresh or stale serving.',
   ['12:00:30','90 seconds left','The authority has the new address. The resolver can still answer from its saved error.'],
   ['12:01:30','30 seconds left','The record has existed for a minute. The negative answer still has half a minute to run.'],
   ['12:02:00','Saved error expired','This resolver asks again. The authority now returns the address.']],
  w7:['What arrives from outside?','A stateful firewall remembers connections it has allowed.','A reply can match an existing state entry. A separate connection still has to pass the rules for new traffic.','A stateful TCP filter checks flow identity, direction and connection state. This example permits outbound opens and established replies only. Address translation is a separate decision.',
   ['Matching reply','Allowed · existing flow','The reverse addresses and ports match the established connection and the packet fits its state.'],
   ['New connection','Blocked · new flow','It came from the same server, but starts a separate conversation. The inbound rule denies it.']],
  w8:['Send an IPv6 packet through a 1,400 B tunnel','The path MTU is the largest packet that fits every link on a route.','An IPv6 router drops an oversized packet and sends a Packet Too Big message. The source can then reduce the size.','Path MTU discovery uses ICMPv6 type 2. These values include the IPv6 header. The tunnel limit is its effective inner MTU after encapsulation.',
   ['1,280 B','Fits · 120 B spare','This packet fits. A successful small transfer still tells you little about a full-size packet.'],
   ['1,400 B','Fits exactly','The size includes the IP header. A packet right at the limit can pass.'],
   ['1,500 B','100 B too large','The forwarding router drops it. The source needs the smaller limit to adapt.']],
  w9:['The browser requests pay.example.com','A certificate must cover the name you asked for.','A trusted issuer and valid dates are two checks. The browser also looks for a matching name in the certificate.','The reference DNS identity is compared to dNSName entries in the Subject Alternative Name extension. A wildcard in the complete leftmost label covers a single label. Assume the remaining TLS checks pass.',
   ['shop.example.com','Name mismatch','Sharing a server does not make shop.example.com a match for pay.example.com.'],
   ['*.example.com','Name matches','The wildcard covers the single label “pay”. It would not cover secure.pay.example.com.']],
  w10:['The From domain is shop.example. SPF fails.','DMARC checks whether a passing email authentication method matches the visible sender’s domain.','DMARC can pass via aligned SPF or aligned DKIM. A passing result still leaves the content and intent of the email unverified.','With strict DKIM alignment, the validated signature’s d= domain must equal the RFC5322.From domain. SPF uses its own authenticated identity. A display name supplies neither.',
   ['DKIM · shop.example','DMARC passes','The signature is valid for the From domain. Verify a new payment request independently.'],
   ['DKIM · mail.example','DMARC fails','The signature is valid for an unrelated domain. SPF also failed, so neither method provides alignment.']],
  w11:['Maya is signed in. Who owns the receipt?','Object permissions decide which individual records someone can use.','The service should check the requested action on the specific record each time. Here a customer can only read their own receipts.','The server binds the authenticated subject to the requested resource and action. A role check on its own cannot enforce per-customer ownership.',
   ['Maya','Allow · owner matches','The signed-in customer owns this receipt. Reading it fits the policy.'],
   ['Lee','Deny · different owner','The sign-in is still valid. The server refuses access because the requested record belongs to Lee.']],
  w12:['The stockroom service is healthy. Test from…','Segmentation limits which parts of a network can talk to each other.','Different VLANs separate local broadcasts. A policy on the routed path can restrict access to the stockroom service.','The same destination and service are tested from two source zones. Controls must apply to every relevant routed path. One successful test covers only that flow.',
   ['Guest Wi-Fi','Stockroom blocked','Guests can still browse the web. Check the same stockroom service from a permitted network as a control.'],
   ['Staff scanner','Stockroom reachable','The approved scanner can reach the service. Together the two results support the intended rule for these flows.']],
  w13:['Version 9 fixes the fault. Check server B.','Verify the software that’s running after an update.','An installer can update a file while the running service still uses the previous version. Check each instance.','Compare the active build on every in-scope instance with the fixed release. Repeat the relevant validation and a service health check before closing the change.',
   ['Files only','Running version 8','Version 9 is on disk. The service still reports version 8, so it needs the approved activation step.'],
   ['After restart','Running version 9','The fixed build is active on both servers. Repeat the fault check and test a normal purchase.']],
  w14:['The passkey belongs to shop.example','A passkey works with the site it belongs to.','A lookalike on an unrelated domain cannot ask the browser to sign in with the real shop’s passkey.','WebAuthn scopes credentials to a relying party ID. The browser enforces that scope and the server verifies the challenge, origin and signature. This example uses two unrelated domains.',
   ['shop.example','Credential in scope','The shop can request its own passkey. The user still has to approve the sign-in on their device.'],
   ['shop-lookalike.example','Outside the site’s scope','The same logo appears on an unrelated domain. It cannot request a credential for shop.example.']],
  w15:['An app checks a session store on each request','A session lets a service recognise someone who already signed in.','Changing a password may leave active sessions in place. Revocation ends the selected session at the service.','This example uses an opaque session ID with a server-side lookup on each request. A self-contained token can have different expiry and revocation behaviour.',
   ['Reset password','Tablet session active','This app keeps sessions across password changes. The missing tablet still has an active session.'],
   ['Revoke session','Fresh sign-in needed','The server rejects that session ID. Verify the outcome using the service’s session records.']],
  w16:['The request is at 10:00:05. The reply log says 10:00:03.','Clock skew can make two related events look out of order.','Check the time zone and measured clock offset. Match a shared request ID before comparing the corrected times.','Preserve raw timestamps and source metadata. Normalise a working copy to a common reference and record offset uncertainty. The clocks here have a known, constant offset.',
   ['Raw times','Reply appears 2 s early','A negative duration is a warning about the evidence. Check which system produced each timestamp.'],
   ['Correct by +5 s','Reply at 10:00:08','The reply clock was five seconds slow. The corrected interval for this request is three seconds.']],
  w17:['What will you attach to the ticket?','Data minimisation means sharing only what the task needs.','A timestamp and request ID are enough for this team to find the event. Remove unnecessary customer details from attachments too.','Limit fields, audience and retention to the support purpose. Even identifiers may be linkable. Never assume that removing visible text from a message also cleans its attachments.',
   ['Full screenshot','Extra data exposed','The screenshot includes a customer address and order contents. Neither helps the engineer locate this request.'],
   ['Time and request ID','Enough to trace the event','These fields locate the payment failure in this system. Use the approved channel and limit access to the support team.']]
 }
 const section=entry=>entry.anchor[0]==='n'?'Network+':'Security+'
 const terms=entries.map(e=>[e.topic,...experiments[e.key].slice(1,4)])
 // Append only. Pinned glossary cards keep their old numeric indices.
 for(const term of terms)if(!lex.some(t=>t[0]===term[0]))lex.push(term)
 const find=s=>entries.map(e=>{
  const [prompt,...detail]=experiments[e.key]
  const rank=(e.topic+' '+e.title).toLowerCase().includes(s)?1:[prompt,...detail.slice(0,3)].join(' ').toLowerCase().includes(s)?3:0
  const subject=e.anchor[0]==='n'?'network':'security'
  return {rank,l:{title:e.topic,kind:section(e)+' · '+e.title,action:"Study.start('"+subject+"','"+e.anchor+"','"+e.key+"')"}}
 })
 const seen=e=>!!state.cinema.seen[e.key]
 // The selected example follows the profile. Prediction attempts are transient.
 const selection=key=>{
  const i=state.study?.variants?.[key]
  return Number.isInteger(i)&&i>=0&&experiments[key]?.[i+4]?i:0
 }
 function experiment(key){
  const chosen=selection(key)
  const [prompt,plain,guided,technical,...variants]=experiments[key]
  const controls=variants.map(([label],i)=>'<button type="button" aria-pressed="'+(i===chosen)+'" data-click="Walks.change(this,\''+key+'\','+i+')">'+htmlSafe(label)+'</button>').join('')
  return '<div class="trySetting"><div role="group" aria-label="Compare outcomes">'+controls+'</div><output aria-live="polite" aria-atomic="true">'+result(key,chosen)+'</output>'+
    '<div>'+btn('Predict an outcome', "Walks.predict(this,'"+key+"')",'soft')+'</div>'+
    (key==='w8'?feedbackLab():'')+
    '<details><summary>How it works</summary><p>'+dText(plain,guided,technical)+'</p></details></div>'
 }
 function result(key,i){
  const [,label,reason]=experiments[key][i+4]
  return '<strong>'+htmlSafe(label)+'</strong><span>'+htmlSafe(reason)+'</span>'
 }
 function change(button,key,i){
  const root=button.closest('.trySetting')
  if(!experiments[key]?.[i+4])return
  ;(state.study.variants??={})[key]=i
  save()
  for(const b of root.querySelectorAll('[aria-pressed]'))b.setAttribute('aria-pressed',b===button)
  root.querySelector('output').innerHTML=result(key,i)
  const cover=root.closest('.walkBody')?.querySelector('.walkThumb')
  if(cover)cover.outerHTML=Cinema.preview(key,i)
 }
 function predict(el,key){
  const body=el.closest('.walkBody'),[prompt,,,,...choices]=experiments[key]
  const i=key==='w8'?2:Math.floor(Math.random()*choices.length)
  const ask=key==='w8'?'A 1,500 B IPv6 packet reaches a router with a 1,400 B outgoing MTU. Where does it stop?':prompt+' · '+choices[i][0]
  const labels=key==='w8'?['At the destination','Before leaving the laptop','At the tunnel router']:choices.map(v=>v[1])
  body.innerHTML='<div class="trySetting"><small>Predict · choose before seeing the result</small><h3>'+htmlSafe(ask)+'</h3>'+
   shuffle(labels.map((label,n)=>btn(htmlSafe(label),"Walks.commit(this,'"+key+"',"+i+","+n+")",'option'))).join('')+
   '<output tabindex="-1"></output></div>'
  body.querySelector('button').focus()
 }
 function commit(el,key,i,n){
  const body=el.closest('.walkBody'),out=body.querySelector('output')
  for(const button of body.querySelectorAll('button'))button.disabled=true
  out.innerHTML='<b>'+(i===n?'Correct':'Check the evidence')+'</b>'+result(key,i)+btn('Explore this change',"Walks.explore(this,'"+key+"',"+i+")")
  out.focus()
 }
 function explore(el,key,i){
  const body=el.closest('.walkBody')
  ;(state.study.variants??={})[key]=i;save()
  body.innerHTML=content(key,key)
  body.querySelector('.miniExperiment').open=true
  body.querySelector('[aria-pressed=true]').focus()
 }
 function feedbackLab(){
  return '<section class="ptb"><strong>Repeat the 1,500 B test</strong><p>Keep the same tunnel. No other size discovery is available.</p>'+
   btn('Deliver Packet Too Big','Walks.probe(this,true)','soft')+btn('Lose feedback','Walks.probe(this,false)','soft')+
   '<div role=status></div></section>'
 }
 function probe(el,delivered){
  const target=el.closest('.ptb').querySelector('[role=status]')
  const path=(size,pass)=>'<div class="mtuPath '+(pass?'fit':'drop')+'"><b>'+size+' B</b><i></i><span>'+(pass?'Storage':'Tunnel · drop')+'</span></div>'
  target.innerHTML=path(1280,true)+path(1500,false)+'<p>'+(delivered?'ICMPv6 type 2 reaches the laptop. It reduces packet size.':'No signal arrives. The sender retries at the same size.')+'</p>'+path(delivered?1400:1500,delivered)+
   '<small>Compare repeated failures at the same size with small probes and the return trace. One loss alone cannot establish an MTU problem.</small>'
 }
 function panel(anchor,baseKey,preferred){
  const extra=at(anchor)
  const keys=extra.map(e=>e.key)
  if(baseKey)keys.push(baseKey)
  if(!keys.length)return ''
  const chosen=keys.includes(preferred)?preferred:keys[0]
  const label=k=>get(k)?.topic||(anchor[0]==='p'?'Related film':'Overview')
  const tabs=keys.length>1?'<div class="walkTabs" role="group" aria-label="Animation topic">'+keys.map(k=>'<button aria-pressed="'+(k===chosen)+'" data-click="Walks.choose(this,\''+k+'\')">'+htmlSafe(label(k))+'</button>').join('')+'</div>':''
  return '<section class="walkPanel" aria-label="Watch and try">'+tabs+'<div class="walkBody">'+content(chosen,anchor)+'</div></section>'
 }
 function content(key,anchor){
  const example=get(key)?.key||(experiments[anchor]?anchor:null)
  const bridge=anchor==='p23'?'Who maintains this module and what evidence would justify accepting an update?':anchor==='p15'?'How could you verify the running version after maintenance?':''
  const activity=example?'<details class="miniExperiment"><summary>Try it · '+htmlSafe(experiments[example][0])+'</summary>'+experiment(example)+'</details>':''
  return Cinema.poster(key,example,example?selection(example):0)+(example?activity:bridge?'<p class="routeWhy">'+bridge+'</p>':'')
 }
 function choose(el,k){
  const parent=el.closest('.walkPanel')
  for(const b of parent.querySelectorAll('.walkTabs button'))b.setAttribute('aria-pressed',b===el)
  parent.querySelector('.walkBody').innerHTML=content(k,Study.current()?.l.key)
  Study.selectWalk(k)
 }
 function progress(course){
  const list=entries.filter(e=>course.list.includes(e.anchor))
  if(!list.length)return ''
  return Layout.fold('Worked examples · '+list.filter(seen).length+' / '+list.length+' checks',list.map(e=>btn((seen(e)?'✓ ':'')+htmlSafe(e.topic)+' →',"Study.start('"+course.id+"','"+e.anchor+"','"+e.key+"')",'spLink')).join(''))
 }
 return {entries,at,get,find,panel,choose,change,experiment,experiments,terms,progress,selection,predict,commit,explore,probe}
})()
