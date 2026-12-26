// Short, unscored comparisons. Canonical option zero is correct, display order varies.
// Each follow-up changes the evidence. This bank does not enter the exam or award XP.
const Decisions=(()=>{
 const cases={
  n8:['From policy to packet delivery',[
   ['Two eligible BGP paths advertise 192.0.2.0/24. East has local preference 200, West 100. In this example, higher local preference wins. West is closer. Which path is installed?',
    ['East','The stated preference selects East for this prefix.'],
    ['West','Physical distance does not override this routing policy.']],
   ['The forwarding table now has 192.0.2.0/24 via East and 192.0.2.128/25 via Campus. A packet targets 192.0.2.150.',
    ['Campus','The /25 matches .128 through .255. It is the more specific installed route.'],
    ['East','The earlier policy compared two /24 paths. Forwarding compares all matching prefixes.']],
   ['Both sites serve the anycast address 192.0.2.30. East withdraws its /24. After convergence West is the only remaining /24. Where do new packets to .30 go?',
    ['West','The service address stays the same. Its reachable instance changes.'],
    ['Campus','The campus /25 excludes .30. It cannot take this traffic.']],
   ['A reply to public port 40002 maps to laptop B. The firewall denies the return flow. Which control prevents delivery?',
    ['Firewall policy','A correct translation does not grant permission.'],
    ['Port translation','The mapping still points to B. Look separately at the policy decision.']],
   ['Now policy permits that flow but the dynamic port mapping expired. The router has no static mapping. What is missing?',
    ['The translation entry','Permission alone cannot identify the internal destination.'],
    ['A firewall allow rule','The policy already allows this flow. Find the port-to-laptop mapping.']]
  ]],
  e2:['Test the second TLS connection',[
   ['The visitor verified the edge certificate and received a warm HIT. The origin now requires a client certificate. What does the HIT prove?',
    ['Only the visitor connection was tested','No origin fetch occurred. The origin might reject the next fetch.'],
    ['Both connections work','A cache HIT can hide a broken edge-to-origin handshake.']],
   ['Force a cold fetch. The edge validates origin.example.net but sends no client certificate. The origin requires one. Which peer rejects which identity?',
    ['The origin rejects the edge client','In mutual TLS, the edge is a client on this second connection.'],
    ['The visitor rejects the origin','The visitor sees the edge certificate. The missing credential belongs to the edge client.']],
   ['The client credential is fixed. TLS now succeeds with SNI origin.example.net, but the origin receives the wrong HTTP Host and serves its default site. What should you inspect?',
    ['The forwarded Host and virtual host','SNI selects the TLS identity. Host can select a different application after TLS succeeds.'],
    ['The visitor certificate','The application already received the request. The wrong page is evidence about routing after TLS.']]
  ]],
  e3:['Compare three caches and two accounts',[
   ['An optional parent cache sits between edge and origin. The child reports MISS and the parent reports HIT. How many origin requests occurred?',
    ['Zero','The parent supplied the body. The main 60-second lab models a single cache.'],
    ['One','A child MISS only proves that the child needed an upstream response.']],
   ['Now the parent times out and this model allows one direct retry to origin. There are no other retries. How many origin requests occur?',
    ['One','The retry bypasses the failed parent. Without that fallback, the request could fail.'],
    ['Two','The failed request reached only the parent. The origin sees the direct retry.']],
   ['The browser stored a 600-second copy at time zero. The edge stored a 300-second copy. At 301 seconds the user reopens the asset normally. Assume no forced reload. Who supplies it?',
    ['The browser','Its own copy is still fresh. An edge purge cannot recall a browser copy.'],
    ['The edge after revalidation','The edge is stale, but this request never leaves the browser.']],
   ['Two test users can read only their own orders. The origin now sends private, no-store. The edge still has an older shared response. What should be checked before reopening traffic?',
    ['Remove shared copies and retest both users','Test both user orders and a forbidden cross-account request. Keep object checks at the application.'],
    ['Trust the new header alone','A new response policy cannot reliably remove older shared copies that still satisfy requests.']]
  ]],
  e5:['Separate signals from actions',[
   ['A monitored office IP sends 120 requests in one minute from 30 accounts. A known crawler sends 40 from a different IP. A bot classifier tags the crawler for observation only. Which event proves a block?',
    ['Neither observation','Counts and classifications are signals. Check the enforcement action and forwarding record.'],
    ['The crawler tag','Observation leaves the forwarding decision open. A known crawler can also be legitimate.']],
   ['In this simulation the rate rule denies requests above 10 per authenticated account per minute. Three office accounts each send 12. All others send fewer than 10. Which requests should be denied?',
    ['The last two from each of those three accounts','Six requests exceed the account limit. Check an allowed tenth and a denied eleventh request for the same account.'],
    ['Every request after the tenth at the office IP','The rule counts individual accounts. A shared IP is a different key.']],
   ['Request F2 has a bot observation, a rate allow, one upstream attempt and a matching application 403. Who issued this denial?',
    ['The application','Correlate F2 at both layers. Use a permitted account as the control.'],
    ['The rate limiter','Its decision is explicitly allow. The request was forwarded.']]
  ]],
  t1:['Inspect a provider change',[
   ['The project uses akamai/akamai. A new module declares dm as the local name for akamai/delivery-manager-preview. Is an alias for the original provider enough?',
    ['No, review the additional provider source','Aliases configure instances of a provider. The two sources identify different plugins.'],
    ['Yes, name the alias dm','A local name does not change the provider source or its resource schemas.']],
   ['A pull request changes a selected provider version and checksums in .terraform.lock.hcl. The ticket only approved a TTL change. What should CI do?',
    ['Hold and review the dependency change','Check the intended source, constraints, trusted checksums and release notes. Review the resulting plan again.'],
    ['Accept because validate passed','Configuration consistency does not establish approval for a dependency upgrade.']]
  ]],
  t5:['Reconcile a remote change',[
   ['The remote state store supports locking. CI-19 holds the lock and is writing state. A second pipeline can read state but was not approved to apply. What should it do?',
    ['Wait and coordinate with CI-19','Check the lock owner. A read grant does not confer permission to change state or infrastructure.'],
    ['Apply using the earlier plan','The plan may be stale and the second pipeline lacks approval.']],
   ['CI-19 finished. An approved console change set TTL to 300. A refresh-only apply recorded 300, but configuration still says 60. What will a new normal plan propose in this model?',
    ['Change 300 back to 60','Refresh-only updated state. Amend the desired configuration to retain the approved change.'],
    ['No changes','State agrees with the service, but the configuration still asks for 60.']],
   ['Code, state and service now all say 300. What evidence verifies reconciliation?',
    ['A repeat plan with zero changes','Inspect the correct workspace and backend, then verify service behaviour separately.'],
    ['An unlocked state file','An unlocked backend establishes availability for another writer. It says nothing about the diff.']]
  ]]
 }
 function render(key,step){
  const [,items]=cases[key],[prompt,...options]=items[step]
  return '<div class=minor>Practice · '+(step+1)+' of '+items.length+'</div><p>'+htmlSafe(prompt)+'</p>'+
   shuffle(options.map(([label],i)=>btn(htmlSafe(label),"Decisions.choose(this,'"+key+"',"+step+","+i+")",'option'))).join('')+
   '<div role=status tabindex=-1></div>'
 }
 function panel(key){
  const entry=cases[key]
  return entry?'<details class=decisions><summary>'+entry[0]+'</summary><div class=decision>'+render(key,0)+'</div></details>':''
 }
 function choose(el,key,step,answer){
  const root=el.closest('.decision'),out=root.querySelector('[role=status]'),items=cases[key][1]
  if(!answer)for(const b of root.querySelectorAll('button'))b.disabled=true
  const next=step+1===items.length?0:step+1
  out.innerHTML=notice(!answer,htmlSafe(items[step][answer+1][1]))+
   (answer?'':btn(next?'Change the evidence →':'Practise again',"Decisions.next(this,'"+key+"',"+next+")",'soft'))
  out.focus()
 }
 function next(el,key,step){
  const root=el.closest('.decision')
  root.innerHTML=render(key,step)
  root.querySelector('button').focus()
 }
 return {cases,panel,choose,next}
})()
