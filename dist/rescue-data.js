// Synthetic, read-only observations. The numbers in "proof" are evidence panel IDs.
const rescueFiles=[
 {
  title:'The shop has disappeared',path:'GET /',symptom:'The shop is back after a DNS edit, but a customer still sees “site not found”.',
  clues:['09:04 · resolver A · cached NXDOMAIN · 75 s left','09:03 · authoritative A · 192.0.2.15','No handshake for this visit','No request for this visit','Other visitors get HTTP 200'],
  proof:[0,1],why:'The zone has an address. This customer’s resolver still remembers the earlier missing name. That explains why no request reached the edge.',
  labels:['A saved negative DNS answer','An expired public certificate','A missing page on the origin'],
  repair:['Recheck the affected resolver after its negative answer expires','Purge the homepage','Replace the shop certificate'],
  verify:'09:06 · resolver A → 192.0.2.15 · home page 200',test:'Retry the same name through resolver A',link:'edge(1)',lab:'DNS lab'
 },
 {
  title:'The wrong shop',path:'GET /sale',symptom:'Only the east office gets yesterday’s shop after a migration. It should now reach 192.0.2.20.',
  clues:['East resolver · A 192.0.2.10 · 55 s left','Authoritative A · 192.0.2.20 · change complete','Visitor connection trusted','New edge has no matching request','New site health check · 200'],
  proof:[0,1],why:'The two answers point to different servers. The affected office still has the old positive address cached. An HTTP purge cannot change a DNS answer.',
  labels:['Old route held by a resolver','New site is offline','New edge returned a saved page'],
  repair:['Allow the old DNS answer to expire and check both routes during the change','Purge a picture at the new edge','Change the new site’s footer'],
  verify:'East resolver → 192.0.2.20 · sale page v2',test:'Repeat the visit from the east office',link:'edge(1)',lab:'DNS lab'
 },
 {
  title:'The browser warning',path:'GET /login',symptom:'Visitors to pay.eu.example.com see a certificate warning before the sign-in page appears.',
  clues:['pay.eu.example.com resolves to the intended edge','Release ticket · host pay.eu.example.com · expected certificate includes this name','Presented SAN list · *.example.com only · dates and chain valid','No HTTP request arrived','No origin fetch'],
  proof:[1,2],why:'The intended host has two labels before example.com. The presented wildcard covers only one. The visitor cannot verify the edge identity.',
  labels:['The public certificate misses the requested name','The origin refused a password','DNS has no address'],
  repair:['Have the certificate owner deploy coverage for pay.eu.example.com','Disable browser trust checks','Increase the page cache lifetime'],
  verify:'New browser connection · pay.eu.example.com covered · trust OK · 200',test:'Test a fresh connection using the full hostname',link:'edge(2)',lab:'Certificate lab'
 },
 {
  title:'The broken image',path:'GET /coat.webp',symptom:'The homepage has a padlock. A new product picture returns a gateway error.',
  clues:['Shop and media hostnames resolve','Origin target · media.example.net','Visitor TLS verified · shop.example.com','R17 · MISS · upstream TLS failed · 502','R17 · certificate names old.example.net only · expected media.example.net'],
  proof:[3,4],why:'The matching request ID connects the edge error to a failed origin identity check. A valid browser connection covers only the first part of this trip.',
  labels:['Origin certificate name mismatch','An expired browser certificate','A stale image cache hit'],
  repair:['Have the owner align the approved origin name and its certificate','Skip upstream identity verification','Renew only the public certificate'],
  verify:'Fresh MISS · upstream identity verified · 200 image/webp',test:'Fetch an uncached image with verification enabled',link:'edge(2)',lab:'Certificate lab'
 },
 {
  title:'The tiny banner',path:'GET /banner?size=L',symptom:'A large banner randomly turns into a thumbnail. The design team has checked the original files.',
  clues:['Shop resolves to expected address','Both image sizes are enabled','Visitor TLS trusted','R22 · size L · key /banner · HIT · width 90','Earlier fill · size S · key /banner · width 90. Direct L width 900.'],
  proof:[3,4],why:'The small fill and large request share a cache key, even though the upstream images differ. Expiry alone would let the next request recreate the error.',
  labels:['Size variants share a key','The large original is missing','Resolver used a previous address'],
  repair:['Separate the sizes in the key, then retire affected copies','Extend freshness to a day','Keep one key and purge only once'],
  verify:'S → 90 px · L → 900 px · repeat both in reverse order · correct',test:'Request both sizes in both orders',link:'edge(3)',lab:'Cache simulator'
 },
 {
  title:'A checkout stops',path:'POST /pay',symptom:'A customer reports a 403 on payment. Support wants to know which component made the decision.',
  clues:['DNS route correct','No approved policy changes today','Visitor TLS established','R36 · P7 enforce deny · HTTP 403','R36 · upstream attempts 0'],
  proof:[3,4],why:'A deny decision and no upstream attempt for the same ID locate the refusal at the edge. They do not prove whether the customer should have passed.',
  labels:['An edge rule refused the request','The payment server rejected it','The TLS handshake failed'],
  repair:['Send a redacted sample to the policy owner for scoped review','Remove all checkout protection','Restart the database'],
  verify:'Owner confirms a false positive · staging replay of approved order passes · blocked control still denied',test:'Check both permitted and blocked fixtures',link:'edge(5)',lab:'403 desk'
 },
 {
  title:'Another checkout stops',path:'POST /pay',symptom:'A customer gets a 403 for an order. The edge also logged a policy match. Find who refused this request.',
  clues:['DNS route correct','No release in this window','Visitor TLS established','R51 · P7 observe only · forwarded · upstream 403','R51 · application refused order · expired session'],
  proof:[3,4],why:'A recorded match can be observation only. Here the edge forwarded the request and the application rejected an expired session.',
  labels:['The application refused the session','The edge enforced P7','The browser did not connect'],
  repair:['Check the approved sign-in flow with a fresh test session','Remove the observation rule','Allow expired sessions'],
  verify:'Valid test session → 200 · expired session still denied',test:'Compare a valid session with an expired one',link:'edge(5)',lab:'403 desk'
 },
 {
  title:'Five minutes or an hour?',path:'GET /catalogue',symptom:'A five-minute cache rule passed testing. Live visitors still receive the old catalogue for an hour.',
  clues:['Public name points to the correct delivery path','Version 8 · 300 s · staging only. Version 7 · 3600 s · production.','Both TLS checks passed','Production sample · v7 · freshness 3600 s','Origin has the new catalogue'],
  proof:[1,3],why:'The release record and the production response agree. Version 8 passed staging but has not been activated on the customer network.',
  labels:['The tested version is still on staging','No DNS answer exists','The public certificate expired'],
  repair:['Seek approval to promote the tested versions and plan for old copies','Rename the environment to production','Assume a saved plan has already deployed'],
  verify:'Approved promotion · production v8 · new fill 300 s · existing copies handled',test:'Check the live version and a new cache fill',link:'releaseDM(6)',lab:'Staging ticket'
 }
]

// Each entry gives a short reading of the two decisive records and
// targeted feedback for each distractor in the diagnosis and response steps.
const rescueNotes=[
 {
  plain:['The visitor’s lookup service still remembers “no such name” for 75 more seconds.','The official directory already lists an address for the shop.'],
  hints:['A certificate is checked after the browser finds an address. Did it get that far?','A missing page needs a web request. Look for one at the edge.','Clearing a saved page only helps after the browser finds the site.','Changing a certificate can’t update a saved DNS answer. Which timer is running?']
 },
 {
  plain:['The office lookup service still sends visitors to the address ending in .10.','The official directory now points to the address ending in .20.'],
  hints:['A healthy new site can still be missed. Compare the last number of each address.','Look for a matching request at the new edge before blaming its saved content.','Clearing one picture cannot send the office to a different address.','Editing the new site only helps visitors who already reach it.']
 },
 {
  plain:['The shop needs a certificate for the full name pay.eu.example.com.','The certificate is in date. Its star stands for one name segment, such as shop in shop.example.com.'],
  hints:['A login form must load before a password can be checked. When did the warning appear?','The visitor received a certificate. What must already have worked for that to happen?','Disabling checks removes the visitor’s proof of identity. Keep verification on.','A page cache controls content after the secure connection succeeds.']
 },
 {
  plain:['The edge had no saved copy. Its secure connection to the source failed.','The source proved its identity for old.example.net. The edge asked for media.example.net.'],
  hints:['The padlock covers the visitor’s connection. Which connection failed for R17?','MISS means the edge needed to fetch a copy. What stopped that fetch?','Skipping the identity check would let an untrusted source supply images.','The visitor already trusts the shop. Follow R17 to the second connection.']
 },
 {
  plain:['The large request got a saved image just 90 pixels wide. Its storage label is /banner.','The small version was stored under /banner. The source has a 900-pixel large version.'],
  hints:['Look at the width returned directly by the source for size L.','The correct edge answered. Compare the storage labels for the two sizes.','A longer lifetime keeps the wrong image available for longer.','Imagine the next visitor fills the empty slot with a small image. What happens to a large request?']
 },
 {
  plain:['Rule P7 actively blocked R36. The browser got a refusal.','The edge made zero attempts to contact the payment server for R36.'],
  hints:['The payment server would need to receive the request. Check the attempt count.','An HTTP refusal was returned over a secure connection. What succeeded first?','One report cannot justify removing protection for everyone. Ask for a narrow review.','There is no evidence this request reached the database. Follow R36.']
 },
 {
  plain:['P7 recorded the request and let it through. The refusal came back from upstream.','The order system says this customer’s sign-in had expired.'],
  hints:['A rule can record an event without blocking it. Look for the forwarding decision.','R51 reached the application. Which connections were needed to get that far?','Removing a logging rule loses evidence and leaves the expired session unchanged.','Expired sign-ins should stay invalid. What could a test customer renew safely?']
 },
 {
  plain:['The five-minute rule is on the test site. The live site still lists the one-hour rule.','Real visitors are getting version 7 with a lifetime of 3,600 seconds, or one hour.'],
  hints:['A visitor reached the edge and received a reply. Could a missing address explain its lifetime?','Both secure connections passed. Compare the version numbers instead.','Renaming a test environment does not activate its rules for live visitors.','A saved plan describes a change. Which record shows the version actually serving visitors?']
 }
]
const rescueLeads=[
 'A browser needs an address before it can ask for a page. Start with the lookup on the affected device.',
 'Two offices can remember different addresses. Compare what the east office remembers with the official entry.',
 'The warning happens before sign-in. Compare the full name in the address bar with the certificate the visitor received.',
 'The page works but an image fails. Follow the image request ID across the two servers involved.',
 'Imagine labelling two different boxes. What label gets used to store and retrieve each image?',
 'A refusal can come from either server. Did the edge send this particular request any further?',
 'Seeing a rule in a log is only a lead. Compare its action with what the next server recorded.',
 'Passing a test and going live are separate steps. Compare the release record with a real visitor’s response.'
]
