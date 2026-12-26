// Independent application questions never appear in study decks or count as lesson XP.
const Checkpoint=(()=>{
 const bank=`n0|A desktop has no link light. A known working laptop on the same cable also has no link. Which OSI layer should be investigated FIRST?|Physical|Network|Transport|Presentation|The devices cannot establish the basic signal. Check the cable and switch port before testing addresses or applications.
n1|A retailer has three web servers. One still accepts connections but fails every checkout test. Which device can remove it from the request pool based on this failure?|Load balancer with application health checks|Layer 2 switch|Wireless controller|Network storage appliance|A checkout health check tests the actual service. A switch can still see a working physical connection while the application is broken.
n2|A team deploys its own application code but requires the supplier to manage the operating system and runtime. Which service model fits BEST?|PaaS|IaaS|SaaS|Colocation|A platform runs the team’s code and looks after the machinery underneath. Renting a virtual computer would leave the operating system to the team.
n3|A video source sends one stream to a group address. Only receivers that join the group need it. Which traffic pattern is this?|Multicast|Anycast|Unicast|Broadcast|Multicast delivers to group members. Anycast selects one destination, while a broadcast goes to the whole local group.
n4|A new link uses single-mode fibre. Both transceivers fit their sockets, but one is a short-range multimode model. Which change is most appropriate?|Fit compatible optics matched to the fibre and distance|Change the VLAN number|Increase the IP prefix length|Enable link aggregation|A connector fitting does not mean the light signals are compatible. Establish a working light path before changing network settings.
n5|A warehouse uses a star topology with one central switch. All workstations lose local communication at once. Each workstation has power. What shared fault is most likely?|Failure of the central switch|A single workstation cable break|A missing public DNS entry|A failed internet uplink only|Local transfers go through the centre of the star, even without internet access. A single spoke failure normally affects one device.
n6|A host is assigned 192.0.2.78/28. Which address is the broadcast address of this subnet?|192.0.2.79|192.0.2.63|192.0.2.80|192.0.2.95|Four free bits give groups of 16. The group containing 78 starts at 64. Its last number is 79. The next group begins at 80.
n7|A company wants to compare intended switch configurations with the live network each night and alert on differences. What should it implement?|Automated drift detection against versioned files|A longer DHCP lease|A second default route|A weekly bandwidth test|The question asks whether settings changed. Comparing saved intent with reality answers that directly. A traffic test can pass even with wrong settings.
n8|A router has routes for 10.0.0.0/8 via A, 10.4.0.0/16 via B and 10.4.8.0/24 via C. Which next hop receives traffic for 10.4.9.8?|B|C|A|A default gateway instead|The /24 is for 10.4.8, so it does not match 10.4.9. Both broader routes match. Of those, /16 is the more specific.
n9|A phone works on a desk port but a PC connected through the phone gets an address in the voice network. What should be checked FIRST?|Access and voice VLAN assignments|The DNS cache lifetime|Spanning tree root priority|The provider’s routing table|The PC is reaching a network, but the wrong one. Check which group handles ordinary PC frames and which handles tagged voice frames.
n10|A busy office has strong 2.4 GHz signals. A survey shows heavy overlap and most clients support 5 GHz. What is the best next design step?|Plan less crowded 5 GHz channels and verify coverage|Set every radio to maximum power|Use the same channel for every radio|Add a second Wi-Fi name on each existing channel|New channel space can relieve competition. A second name still uses the same airtime. Verify coverage because the new band travels differently through walls.
n11|A switch and its local backup battery both fail during maintenance on a single power circuit. The replacement switch has two power supplies. Which design best removes this single point of failure?|Feed the supplies from independent protected circuits|Connect both to the same outlet strip|Use a higher speed uplink|Add a second fan|Two supplies still share a failure if they depend on one circuit. Independent power paths address that specific risk.
n12|An approved routing update is scheduled for tonight. Which change record detail most directly supports a fast recovery if payment traffic fails?|A tested rollback procedure with a trigger|The annual licence cost|The rack serial number|An updated list of staff titles|A trigger tells the team when to stop. A tested rollback tells them how to restore service. Approval alone cannot undo the change.
n13|An engineer needs to identify which source and destination pairs transferred the most bytes yesterday. The payload must not be collected. Which data is most suitable?|Flow records|Full packet payloads|A single CPU reading|A cable test report|Flow records summarise who talked to whom and how much. A full recording collects more than needed and a CPU reading cannot identify the pair.
n14|The recovery target is 45 minutes of downtime and 10 minutes of lost data. A system fails at 10:00, returns at 10:40 and restores data through 09:45. Which target was missed?|RPO only|RTO only|Both targets|Neither target|It took 40 minutes to return, within 45. Fifteen minutes of work were lost, more than the allowed ten. RPO measures that data gap.
n15|A mail server’s address stays the same. The organisation wants incoming mail for its domain sent to a different mail host. Which record specifies the preferred mail destination?|MX|PTR|AAAA|TXT|MX names the mail exchanger. A and AAAA supply addresses for a host, while PTR is used to look up a name from a number.
n16|Staff should reach a private server only through an audited intermediate machine. Which solution best matches that requirement?|Jump host|Forward DNS resolver|Network time server|Wireless repeater|A jump host provides a controlled place to connect through. A resolver finds names but is not the point where staff sign in for an administrative session.
n17|A report remains accurate and available but is accidentally sent to unauthorised recipients. Which property was lost?|Confidentiality|Integrity|Availability|Redundancy|The wrong people could read it. Integrity concerns changes to the content, while availability concerns access when needed.
n18|A second device starts issuing unauthorised address leases. New clients receive the wrong gateway. What is the most likely cause?|Rogue DHCP server|DNS cache expiry|Expired website certificate|Congested Wi-Fi channel|The clue is the source of the leases. DHCP supplies the gateway. A web certificate does not set a computer’s network settings.
n19|Guests must reach the internet but never the payroll network. Which change enforces this even if both networks share switches?|Separate guest VLAN with filtering between networks|Hide the guest Wi-Fi name|Rename the payroll servers|Shorten the DHCP lease|Separate the groups, then restrict what can cross between them. Names and lease lengths do not enforce access rules.
n20|A technician has confirmed that an outdated route causes an outage. The proposed fix may interrupt another site. What should happen before implementation?|Plan the change and assess its impact|Declare the ticket resolved|Change several routes simultaneously|Discard the evidence|Identifying the cause is not the same as proving a change is safe. Assess the other site and prepare recovery before acting.
n21|A copper link shows increasing frame errors. A short known-good replacement between the same ports eliminates them. What is the best next step?|Certify the original cable run|Change the DHCP server|Replace the DNS zone|Reset the wireless controller|The ports stayed the same while the cable changed. Test the original run for length, damage and signal problems.
n22|A PC configured as 10.2.1.7/16 sends local address requests for 10.2.2.9. Its actual network is 10.2.1.0/24. What should be corrected?|Subnet mask|DNS search domain|Local clock|Switch power budget|The /16 makes both destinations appear local. With /24 the PC recognises that the other network needs a router.
n23|A file transfer uses a 1 Gbps local link and a 200 Mbps remote link. Measured throughput is 185 Mbps with negligible loss. Which statement is most reasonable?|The remote link caps the path and overhead reduces useful throughput|Both links add to give 1.2 Gbps|The transfer must reach exactly 1 Gbps|Only DNS speed sets the sustained rate|Every byte crosses the narrower link. Protocol information and other overhead use part of that capacity.
n24|A site responds locally. A technician wants to see the sequence of responding routers towards the site from another office. Which tool fits BEST?|traceroute|nslookup|A tone generator|A cable crimper|A route trace samples responses along a path. A missing response can mean a router ignores the probe, so compare with end-to-end results.
t0|Three engineers need to recreate identical test environments after a release. Which artefact best captures the intended infrastructure?|Versioned Terraform configuration|A screen recording of the console|The latest application logs|Only a copy of the provider executable|Configuration describes the target and can be reviewed and reused. A log describes events and a provider is only the tool for speaking to a service.
t0|A pull request changes a cache lifetime from 60 to 300 seconds. Which evidence best helps a reviewer spot unintended resource deletions?|A plan for the intended workspace alongside the code change|Only the formatted file|A provider version list|Only the workspace name|The files show intent. The plan shows the proposed effects on the selected environment, including removals outside the intended change.
t1|Two workspaces use the same provider package but different service accounts. What allows two named configurations of that provider in one root module?|Provider aliases|Two output blocks|A lifecycle rule|A moved block|An alias distinguishes configured connections. The package can stay the same even when the connection settings differ.
t1|A provider constraint permits several compatible releases. Which file records the selected provider version so another team member can initialise consistently?|.terraform.lock.hcl|terraform.tfvars|terraform.tfstate.backup|outputs.tf|A constraint gives an allowed range. The lock file records the specific provider selection. A variables file supplies inputs.
t2|A developer changes a module source. Which command normally prepares the working directory to use the new source?|terraform init|terraform output|terraform state list|terraform fmt|Initialisation fetches the new dependency. Formatting only changes layout, while listing state shows tracked objects.
t2|An approved plan is saved as shop.tfplan. Which command requests those saved changes rather than creating a fresh proposal?|terraform apply shop.tfplan|terraform show shop.tfplan|terraform plan -out=shop.tfplan|terraform validate|Applying a saved plan uses that proposal if still valid and does not ask for another approval. Show only displays it. Protect plan files.
t3|A map contains keys blue and green. The team wants removing blue to leave the address for green unchanged. Which resource argument best expresses this?|for_each using the map|count using the length of a sorted list|depends_on using the other resource|create_before_destroy|A key makes the address follow the name. A numbered position can change when an earlier entry is removed.
t3|An input must be a positive number. The author wants an invalid value to stop the run as an input error. Which feature fits?|A validation block on the variable|A descriptive comment|A check block alone|A sensitive output|Validation rejects an invalid input. A description only informs the reader and a failed standalone check normally reports a warning.
t4|A child module defines output hostname. Its call in the root module is named store. How should the root read that result?|module.store.hostname|var.store.hostname|output.store.hostname|module.hostname.store|Start with module, then the name given at the call, then the output name. A variable is an input to the current module.
t4|A team must limit the releases of a registry module without changing the Terraform CLI version. Where does the constraint belong?|version in the module call|required_version in the terraform block|The provider alias|A state lock|A registry module has its own version setting. required_version constrains the Terraform program itself.
t5|An operator intentionally changed a remote setting. A refresh-only plan was reviewed and applied. Configuration still declares the previous value. What might the next normal plan propose?|Change the remote setting back to the configured value|Rewrite the configuration automatically|Forget every tracked resource|Disable all future refreshes|Refresh-only updates the record of reality. The old file still describes the earlier target, so a normal plan can propose restoring that target.
t5|A colleague’s active run holds a shared state lock. A second run cannot write. What is the best response?|Coordinate with the owner and wait for completion|Delete the shared state file|Disable locking for the next run|Remove the lock immediately|The lock is preventing conflicting writes. Confirm the owner and the status of the run before treating a lock as abandoned.
t6|A service already exists. A matching resource block has been written. What should the team do to bind its existing ID to the configured address?|Import the existing object and review the plan|Create another object under a different name|Run fmt and assume it is linked|Delete the provider lock file|Import records the relationship between the address and the actual object. Review differences before allowing changes.
t6|An engineer needs the addresses that Terraform currently tracks without listing every attribute. Which command best fits?|terraform state list|terraform show|terraform output|terraform providers|State list gives the tracked addresses. Show can expose far more detail. Outputs report only selected results.
t7|A team wants an HCP Terraform run on a proposed change that cannot apply infrastructure changes. Which run fits?|Speculative plan|Automatic apply|A state migration|A destroy apply|A speculative plan is for preview and review. It cannot be promoted directly to an apply operation.
t7|Two teams share an HCP Terraform project. Their state and input values must remain independent. What should they use?|Separate workspaces with appropriate access|A shared workspace with different filenames|A single variable set only|Two provider aliases alone|A workspace separates state and run settings. File names and aliases do not divide a shared state record.`.split('\n').map((line,id)=>{const [key,ask,...rest]=line.split('|'),why=rest.pop();return {id,key,ask,options:rest,why}})

 const data=state.checkpoints??={last:{},first:{},pending:[]}
 const labels=['Network+','Terraform']
 const group=q=>q.key.startsWith('n')?0:1
 const level=q=>Trail.levels.find(l=>l.key===q.key)
 const title=q=>level(q).title
 const area=q=>group(q)?tfTopics[+q.key.slice(1)]:domains[lessons[+q.key.slice(1)].d]
 const count=rows=>rows.filter(r=>r.pick===0).length
 const review=r=>r.pick!==0||r.unsure
 const available=i=>bank.filter(q=>group(q)===i)
 function entry(){
  const text=data.run?'Resume · '+labels[data.run.i]+' · '+data.run.rows.filter(r=>r.pick!=null).length+' answered':data.pending.length?data.pending.length+' to revisit · Review mistakes and guesses':'25 Network+ and 16 Terraform scenarios'
  return row(6,'Can you apply it?',text,'Checkpoint.open()')
 }
 function open(){
  Trail.leave()
  if(location.hash!=='#apply-it')history.replaceState(null,'',location.pathname+(location.search||'')+'#apply-it')
  if(data.run)return draw()
  const panels=labels.map((name,i)=>{
   const last=data.last[i],total=available(i).length,miss=data.pending.filter(id=>group(bank[id])===i)
   return '<section class=mockCard><div class=mockBadge>'+total+' questions · '+(i?'8 Terraform topics':'5 Network+ domains')+'</div><h2>'+name+'</h2>'+
    (last?'<p>First attempt <b>'+data.first[i]+'/'+total+'</b> · Latest full test <b>'+count(last)+'/'+total+'</b></p>'+soft('Review full test','Checkpoint.report('+i+')'):'')+
    (miss.length?'<p>'+miss.length+' missed, skipped or marked unsure.</p>'+btn('Retry '+miss.length,'Checkpoint.start('+i+',true)'):'')+
    btn(last?'Retake full test':'Start '+name+' test','Checkpoint.start('+i+')',last?'soft':'primary')+'</section>'
  }).join('')
  page(2,'Can you apply it?',back('Practice','practice()')+'<p>Try new situations in exam language without hints. Mark a guess as unsure. You can pause and resume on a linked device. Explanations appear after submission.</p>'+panels+'<details><summary>How should I use my score?</summary><p>Use the first attempt as your starting point. One point per correct answer. A correct guess earns a point but stays on your review list. Explain each decision, revisit weak topics, then try a timed practice session on another day. These short tests sample the syllabus and cannot predict a certification result.</p></details>'+soft('Network+ exam room','examHub()')+soft('Terraform timed practice','workshop(7)'))
 }
 function start(i,retry=false){
  if(data.run)return draw()
  const qs=available(i).filter(q=>!retry||data.pending.includes(q.id))
  if(!qs.length)return open()
  data.run={i,retry,at:0,rows:shuffle(qs).map(q=>({id:q.id,order:shuffle([0,1,2,3]),pick:null,unsure:false}))}
  draw()
 }
 function draw(step){
  Trail.leave()
  const a=data.run
  if(!a)return open()
  const n=a.rows.length
  if(Number.isInteger(step))a.at=Math.min(n,Math.max(0,step))
  save()
  const k=a.at,r=a.rows[k],answered=a.rows.filter(v=>v.pick!=null).length
  const nav='<div class=ribbon>'+a.rows.map((v,i)=>btn((i+1)+(v.unsure?' ?':''),'Checkpoint.draw('+i+')','jump '+(v.pick!==null?'filled ':'')+(k===i?'current':''))).join('')+'</div>'
  let body='<section class=mockCard><div class=mockBadge>'+labels[a.i]+(a.retry?' · Retry':' · Application test')+' · '+answered+'/'+n+' answered</div>'+track(answered,n)
  if(r){
   const q=bank[r.id]
   body+='<small>Question '+(k+1)+' of '+n+'</small><h3>'+htmlSafe(q.ask)+'</h3>'+r.order.map((v,j)=>'<button class=ccOption aria-pressed="'+(r.pick===v)+'" data-click="Checkpoint.pick('+v+')">'+'ABCD'[j]+' · '+htmlSafe(q.options[v])+'</button>').join('')+'<button class=ccNext aria-pressed="'+r.unsure+'" data-click="Checkpoint.flag()">'+(r.unsure?'✓ Unsure · tap to clear':'I’m unsure')+'</button><div class=mockNav>'+(k?soft('Back','Checkpoint.draw('+(k-1)+')'):'')+btn(k===n-1?'Review →':r.pick==null?'Skip →':'Next →','Checkpoint.draw('+(k+1)+')')+'</div></section>'+soft('Review & submit','Checkpoint.draw('+n+')')
  }else body+='<h2>Check your answers</h2><p>'+(n-answered)+' unanswered · '+a.rows.filter(v=>v.unsure).length+' marked unsure (?). Tap a number to return. Skipped questions earn zero.</p>'+nav+btn('Submit test','Checkpoint.submit()')+'</section>'
  page(2,'Application test',back('Pause & save','practice()')+body)
 }
 function redraw(){
  const y=window.scrollY
  draw()
  if(y)scrollTo(0,y)
 }
 function pick(j){const r=data.run?.rows[data.run.at];if(!r||!r.order.includes(j))return;r.pick=j;redraw()}
 function flag(){const r=data.run?.rows[data.run.at];if(!r)return;r.unsure=!r.unsure;redraw()}
 function submit(){
  const a=data.run;if(!a||a.at!==a.rows.length)return
  const pending=new Set(data.pending)
  for(const r of a.rows){if(review(r))pending.add(r.id);else pending.delete(r.id)}
  data.pending=[...pending]
  if(!a.retry){data.first[a.i]??=count(a.rows);data.last[a.i]=a.rows}
  delete data.run;save();report(a.i,a.retry?a.rows:null)
 }
 function report(i,retry=null){
  const rows=retry||data.last[i];if(!rows)return open()
  const yes=count(rows),uncertain=rows.filter(r=>r.unsure&&r.pick===0).length
  const areas=[...new Set(rows.map(r=>area(bank[r.id])))]
  const scores=areas.map(label=>{const selected=rows.filter(r=>area(bank[r.id])===label);return '<div class=checkRow><span>'+label+'</span><b>'+count(selected)+' / '+selected.length+'</b></div>'}).join('')
  const queue=data.pending.filter(id=>group(bank[id])===i)
  const target=queue.length?bank[rows.find(r=>r.pick!==0&&queue.includes(r.id))?.id??queue[0]]:null
  const next=target?'<p>Start with <b>'+htmlSafe(title(target))+'</b>. Try the example, then explain why the other choice fails.</p>'+btn('Revisit this level','Checkpoint.visit('+target.id+')')+soft('Retry '+queue.length+' to review','Checkpoint.start('+i+',true)'):'<p>You cleared this review list. Check what you still remember on another day with a timed session.</p>'+btn('Timed practice menu',i?'workshop(7)':'examHub()')
  const explanations=rows.map((r,j)=>{
   const q=bank[r.id],status=r.pick==null?'Skipped':r.pick!==0?'Missed':r.unsure?'Correct · unsure':'Correct'
   return '<details><summary>'+status+' · '+(j+1)+'. '+htmlSafe(title(q))+'</summary><p>'+htmlSafe(q.ask)+'</p>'+(r.pick!=null?'<p>You chose <b>'+htmlSafe(q.options[r.pick])+'</b></p>':'')+'<strong>Answer · '+htmlSafe(q.options[0])+'</strong><p>'+htmlSafe(q.why)+'</p>'+soft('Practise this concept','Checkpoint.visit('+q.id+')')+'</details>'
  })
  page(2,'Test review',back('All tests','Checkpoint.open()')+'<section class=mockCard><div class=mockBadge>'+labels[i]+(retry?' · Retry':' · Full test')+'</div><h2>'+yes+' / '+rows.length+' correct · '+Math.round(100*yes/rows.length)+'%</h2>'+track(yes,rows.length)+'<p>'+uncertain+' correct but unsure. '+(rows.length-yes)+' missed or skipped. This is a practice score.</p>'+next+'<details><summary>Topic breakdown</summary>'+scores+'</details></section>'+Review.entry()+'<section class=mockCard><h2>Review the reasoning</h2><p>Open one at a time. Which detail rules out your next best choice?</p>'+[true,false].map(v=>explanations.filter((_,j)=>review(rows[j])===v).join('')).join('')+'</section>')
 }
 function visit(id){const l=level(bank[id]);Trail.launch(l.id)}
 return {entry,open,start,draw,pick,flag,submit,report,visit,bank}
})()
