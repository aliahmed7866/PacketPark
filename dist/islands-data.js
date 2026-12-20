// Each stop has one wiring board, one ordered path and four parcels to sort.
// Data is fictional. IDs are positions, so append new islands after the existing six.
const islandLevels=[
 {
  name:'Port Pier',tag:'Ports & protocols',land:'pier',link:'lab(9)',practice:'Port arcade',
  brief:'The ferry labels washed away. Reconnect four services to their usual server ports.',
  pairs:[
   ['HTTPS','443','A secure web visit normally uses 443.'],
   ['DNS','53','Ordinary DNS lookups use port 53.'],
   ['SSH','22','Secure remote terminal sessions usually use 22.'],
   ['NTP','123','Network time clients normally ask a server on UDP 123.']],
  task:'Build the path for a new HTTPS visit over TCP. There are no cached answers or open connections.',
  path:[
   ['Look up the site name','The browser needs a destination address first.'],
   ['Open the TCP connection','In this example the secure conversation travels over a new TCP connection.'],
   ['Complete the TLS handshake','The browser checks the certificate and establishes protected communication before this request.'],
   ['Send the HTTP request','The request for the page travels inside the protected connection.']],
  docks:['TCP','UDP'],sort:'Deliver each parcel to the transport it describes. Use the specific example on the parcel.',
  parcels:[
   ['The transport promises an ordered stream of bytes.',0,'TCP orders the stream and retransmits lost data.'],
   ['A regular NTP time query goes to port 123.',1,'This time query uses UDP.'],
   ['The default SSH connection opens on port 22.',0,'SSH normally uses a reliable TCP stream.'],
   ['An application wants individual datagrams without built-in retransmission.',1,'UDP sends datagrams. The application can add reliability if needed.']]
 },
 {
  name:'DNS Grove',tag:'Finding the shop',land:'tree',link:'edge(1)',practice:'DNS lab',
  brief:'Pip needs the shop’s address. Connect each DNS record to the kind of answer it gives.',
  pairs:[
   ['A','IPv4 address','A maps a name to an IPv4 address.'],
   ['AAAA','IPv6 address','Four As point to a 128-bit IPv6 address.'],
   ['CNAME','Another name','An alias directs the lookup to another hostname.'],
   ['MX','Mail server','Mail exchange records tell senders where to deliver email.']],
  task:'Pip asks a recursive resolver for shop.example.com. Put the lookup stops in order. Assume empty caches, a direct A record and no aliases.',
  path:[
   ['Ask a root server','Start at the top of the DNS hierarchy. The root refers the resolver to .com.'],
   ['Ask a .com server','The top-level domain gives a referral for example.com.'],
   ['Ask the authoritative server for example.com','The server for the zone has the requested A record.'],
   ['Return the address to Pip','The resolver can now reply and cache the result for its lifetime.']],
  docks:['Address lookup','Web content'],sort:'Which part of the journey should the engineer investigate first?',
  parcels:[
   ['A resolver still returns the old IP.',0,'The saved DNS answer has its own expiry.'],
   ['The IP is correct. A cached image still shows last week’s price.',1,'Inspect the web response, its age and cache key.'],
   ['The resolver remembers that the name did not exist.',0,'A negative DNS answer can stay cached for a while.'],
   ['A proxy reuses an old HTML response without calling the shop.',1,'That is reuse of a stored HTTP response.']]
 },
 {
  name:'TLS Peak',tag:'Trust & certificates',land:'peak',link:'edge(2)',practice:'Certificate lab',
  brief:'Two secure connections protect the mountain pass. Wire each term to its job.',
  pairs:[
   ['SNI','Name sent by client','The client normally signals the desired server name during the handshake.'],
   ['SAN','Names on certificate','The subject alternative name extension lists identities the certificate covers.'],
   ['Trust chain','Path to trusted root','The verifier checks a certificate path to a trusted authority.'],
   ['Validity','Time window','Check whether the current time is within the certificate’s dates.']],
  task:'A new visitor requests an uncached image. The edge uses a fresh HTTPS connection to the origin. Rebuild this simplified trip.',
  path:[
   ['Browser verifies the edge certificate','The browser checks the identity of the public hostname.'],
   ['Edge receives the image request','The protected request identifies the object the browser wants.'],
   ['Edge checks the cache and finds no copy','Only a miss triggers an upstream connection in this example.'],
   ['Edge verifies the origin certificate','On the new upstream connection the edge checks the origin identity.']],
  docks:['Browser → Edge','Edge → Origin'],sort:'Which connection does this evidence describe?',
  parcels:[
   ['The visitor’s browser rejects the certificate for the public shop URL.',0,'The browser is verifying the edge.'],
   ['The edge log says the upstream certificate is expired.',1,'Upstream means the server the edge contacted.'],
   ['The public certificate does not cover the name typed in the browser.',0,'The browser checks the name from the URL.'],
   ['An origin fetch fails because the edge cannot build a trusted chain.',1,'The edge is the TLS client on this leg.']]
 },
 {
  name:'Cache Cove',tag:'Safe edge caching',land:'palm',link:'edge(3)',practice:'Cache simulator',
  brief:'Keep the right pictures in the right lockers. Connect the cache terms.',
  pairs:[
   ['HIT','Saved copy used','A hit can avoid a trip to the source server.'],
   ['MISS','No usable copy found','A miss here needs a fetch from the origin.'],
   ['Cache key','Label for a copy','A key groups requests that can share the same representation.'],
   ['TTL','Freshness lifetime','Time to live says how long the copy can normally stay fresh.']],
  task:'Rebuild the first fill and second visit for a public logo. Assume caching is allowed and the first lookup misses.',
  path:[
   ['Look for the logo using its key','The edge first checks whether it can reuse an object.'],
   ['Fetch the missing logo from the origin','A miss requires the original in this scenario.'],
   ['Store the returned logo for five minutes','First receive the content, then save it under the key.'],
   ['Reuse it for a matching request a minute later','One minute is inside the five-minute freshness window.']],
  docks:['Fresh','Stale'],sort:'The public logo stays fresh for 300 seconds. Compare its current age with that limit. No extra rules apply.',
  parcels:[
   ['Age 299 seconds',0,'One second of freshness remains.'],
   ['Age exactly 300 seconds',1,'At the boundary the age is no longer less than the freshness lifetime.'],
   ['Age 4 minutes 10 seconds',0,'250 seconds have passed. That leaves 50 seconds.'],
   ['Age 5 minutes 12 seconds',1,'312 seconds is 12 beyond the lifetime. Stale does not necessarily mean deleted.']]
 },
 {
  name:'Change Bay',tag:'Terraform × Akamai',land:'mill',link:'releaseDM(6)',practice:'Delivery Manager staging',
  brief:'The shop has a release window. Connect the Terraform commands to their jobs.',
  pairs:[
   ['init','Prepare the folder','Initialise the backend and install the requested plug-ins.'],
   ['validate','Check configuration','Validation checks internal consistency. It cannot confirm customer traffic.'],
   ['plan','Preview changes','Review the intended changes and network before proceeding.'],
   ['apply','Carry out changes','An apply can execute a reviewed plan. Verify the actual service afterwards.']],
  task:'The shop has an approved staging candidate. Put these release gates in order. Public DNS still uses the old route.',
  path:[
   ['Activate the candidate on staging','First make this version available for testing.'],
   ['Test that staging version with a real request in the simulation','Check the certificate, routing and response before asking for approval.'],
   ['Get approval and activate the tested pair on production','Promote the exact approved versions. Confirm readiness before traffic moves.'],
   ['Switch the traffic alias and check the visitor journey','A fresh lookup and an actual request test the public path.']],
  docks:['Proceed','Hold'],sort:'The ticket allows staging only for versions 4 and 2. Assume the other checks pass. Should this step proceed?',
  parcels:[
   ['The plan targets production, with the correct versions.',1,'An approved version does not authorise a different network.'],
   ['The plan targets staging with version 5 instead of 4.',1,'The version differs from the approved pair.'],
   ['The environment is named live. The actual target is staging, with versions 4 and 2.',0,'The activation network determines the target. The name alone does not.'],
   ['A reviewer requests a read-only check of the staged certificate and page.',0,'Testing the staging result stays within the approved scope.']]
 },
 {
  name:'Watchtower',tag:'Incident response',land:'castle',link:'deskGo()',practice:'Security desk',
  brief:'A storm knocked out the alert board. Match each incident clue to its meaning.',
  pairs:[
   ['403','Request refused','The status describes a refusal. You still need the enforcement record to identify who refused it.'],
   ['502','Bad gateway','A gateway received an invalid upstream response. Check upstream evidence.'],
   ['NXDOMAIN','Name missing','DNS reports the queried name does not exist.'],
   ['Log backlog','Events waiting','Records are waiting for collection or processing. A quiet dashboard may be misleading.']],
  task:'A shopper reports a blocked order. Rebuild the desk’s evidence-first workflow for this non-emergency ticket.',
  path:[
   ['Record the affected request ID and time','Start with a precise identifier and a time window.'],
   ['Match the ID across edge and origin evidence','Use the recorded ID to establish what handled this request.'],
   ['Ask the owner to review the identified rule','Use the matching evidence to explain which control needs review.'],
   ['Check the approved fix using allowed and blocked examples','Verify recovery and continued protection before closure.']],
  docks:['Observed fact','Unproven claim'],sort:'A log says “R41 · policy P7 · deny · upstream attempts 0”. Which statements does this record support directly?',
  parcels:[
   ['Policy P7 denied R41.',0,'The decision is in the record.'],
   ['The customer was definitely malicious.',1,'A rule decision cannot establish intent.'],
   ['The log recorded no upstream attempt for R41.',0,'The field explicitly says zero.'],
   ['Every customer was blocked.',1,'One record cannot establish total impact.']]
 }
]

const islandGuides=[
 ['A port is like a numbered door. A server can have several services at one address. The number helps traffic reach the right one.','The destination port identifies the intended service on a host. Check the transport as well. TCP and UDP have separate port spaces.','Match the destination socket to its transport and port. A conventional port is a clue to the application, not proof of its identity.'],
 ['DNS is an address book. Your device asks a helper to find the answer. The helper can remember a previous answer for a while.','A recursive resolver can follow referrals from the root down to the authoritative server. DNS and web content have separate caches.','Distinguish DNS record type, delegation and resolver cache lifetime from HTTP freshness. Cached delegations can shorten the illustrated lookup.'],
 ['Picture two phone calls. Your browser checks who answers the first. The edge checks who answers the second.','A certificate identifies a server on one TLS connection. The visitor checks the public name and the edge checks the origin on a separate connection.','Verify each TLS leg independently. Inspect the expected identity, names in SAN, trust path and validity. SNI guides certificate selection.'],
 ['Imagine a locker with a label and a timer. The label finds the picture. The timer tells you when to check whether the picture is still current.','The cache key selects a response. Compare its age in seconds with its freshness lifetime. A stale copy may be revalidated.','For this puzzle, reuse as fresh requires current_age to be strictly less than freshness_lifetime. Assume a matching representation and no directives requiring validation.'],
 ['A plan is a preview. Applying it makes the change. Staging is where you rehearse before a release goes to real visitors.','Match the proposed network, versions and scope to the change ticket. A green validation alone does not approve a release.','Separate configuration validation, plan review, activation status and data-plane verification. An environment label does not select the activation network.'],
 ['Think like a detective. A record can tell you what happened to one request. It may not tell you why or how many people were affected.','Match the request ID and time across logs. Distinguish the actual decision from assumptions about the user.','Separate an observed enforcement action from intent and impact. Correlate request identifiers, policy actions and upstream attempts before attributing a refusal.']
]
