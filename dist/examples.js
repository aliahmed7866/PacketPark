// Keyed to the stable activity identifiers used by Trail. Correct choice is shuffled on screen.
const filmChecks=Object.fromEntries(`n0|Both phones have the same bytes. One displays £ and the other displays Â£.|The same message displays two different currency symbols. What would you compare first?|The character encodings|The TCP delivery order|Both phones have the same bytes. Compare how they decode the text before investigating delivery.
n1|The printer accepts local jobs directly. The router also provides internet access.|The internet connection fails, but the local network stays up. Which task can still finish?|A direct print job by local address|A new upload to an online drive|The local job stays inside the café. The upload needs a path beyond the café router.
n2|A company runs its own booking system on a rented virtual machine.|The supplier replaces a failed disk. Who normally installs security updates inside the rented operating system?|The team running the virtual machine|The supplier replacing the physical disk|Renting the machine leaves the guest operating system with your team. A managed application shifts more of that work to the supplier.
n3|Both tests use the same IP address. The web server listens on TCP 443.|The page opens, but the mail service on the same address fails. Which test isolates the difference?|Test the mail service’s own port and protocol|Repeat the successful web request|A working page proves that the web service answered. Mail can have a separate listener and access rules at the same address.
n4|The fibre type and speed match. The route is 900 m. One end is rated for 2 km and the other for 550 m.|Which reach limits this proposed link?|The 550 m end|The 2 km end|Every part of the link must support the full distance. A longer reach at one end cannot extend the rating at the other.
n5|Six branches already have one direct link per pair.|A seventh branch joins a full mesh of six. How many new links do you need?|6 new links|21 new links|The new branch needs one link to each existing branch. Twenty one counts the whole network, including the fifteen links already there.
n6|A LAN needs 30 laptop addresses and one gateway address. Reserve the network and broadcast addresses.|Which is the smallest of these two subnets that fits thirty one devices?|/26 with 62 usable addresses|/27 with 30 usable addresses|A slash twenty seven has thirty two addresses in total. Reserving two leaves thirty, one short once the gateway is counted.
n7|The approved design now enables a backup link. The running switch matches it, but the saved file does not.|Which action keeps the approved change after a rebuild?|Update the file and test a rebuild|Save a picture of the working switch|A picture helps a person check the result. The rebuild reads the file, so that is where the approved change must be recorded.
n8|Route A covers .0 through .255. Route B covers .64 through .95. Both are installed.|A packet is for address eighty seven in this range. Which route wins?|B, the narrower match|A, the first entry|Eighty seven falls inside both ranges. The narrower matching prefix takes priority regardless of where it appears in the list.
n9|Two switches share one trunk. Local staff traffic works on each switch. Pupils can cross the trunk.|Only staff traffic fails between switches. Which check best fits that pattern?|Compare the staff VLAN on both trunk ends|Replace the shared cable immediately|Pupil traffic already crosses the cable. Check whether both switches carry the staff network before treating the entire link as broken.
n10|The signal stays strong. Calls slow down only when channel use approaches 95%.|Which trial best tests whether nearby radios are competing for airtime?|Move one to a quiet, non-overlapping channel|Give each radio a different network name|A different name still uses the same airtime. Change the channel while keeping the device and location fixed, then compare delays.
n11|A switch, router and access point all need power. Only the switch and router have battery backup.|During a power cut, wired users stay online but every wireless device disconnects. Which part would you check first?|The access point’s power supply|The router’s internet connection|The wired users still reach the internet. The access point is the part of the wireless path that lost its power source.
n12|09:30 tested configuration. 10:00 failed change. 10:05 automatic backup.|Which copy would you examine first for a rollback?|The tested 09:30 copy|The newer 10:05 copy|The later backup was taken after the failed change. Check the earlier working copy and verify the affected service after restoration.
n13|Tuesday lunch peaks usually reach 80%. Nights usually stay below 10%.|The same link reaches seventy percent at noon and at midnight. Which reading deserves investigation first?|Midnight|Noon|At noon that level fits the usual pattern. At midnight it is far above the normal range for that time.
n14|Latest usable copy at 13:05. Sales stop at 13:09 and resume at 13:31.|The limits are five minutes of lost work and twenty minutes offline. Which target did the shop miss?|Recovery time only|Recovery point only|The copy is four minutes behind, within the loss limit. The outage lasts twenty two minutes, two beyond the recovery target.
n15|A laptop can contact the same test server by address. A lookup for its name returns no address.|Which evidence would narrow the failure next?|The reply from the configured DNS resolver|The remaining time on the laptop’s address lease|The laptop already has working connectivity to that address. The failed step is finding the address from the name.
n16|A tunnel carries office routes. The default route uses the local connection.|A new office service uses a public address outside the tunnel routes. Which path will this laptop choose?|The local default route|The office tunnel because the team owns the service|The route lookup uses the destination address. Ownership alone does not add a route for the new service.
n17|Maya signs in and reads a report. Her role permits reading and commenting.|What should happen when Maya tries to delete the report?|Keep the session and refuse deletion|Permit deletion because she can read it|The session establishes who is asking. Each action still needs permission, and this role does not include deletion.
n18|One shop reports an unusual spike. Most requests finish quickly and sales rise with the traffic.|Which evidence would most improve the incident assessment?|Request patterns and failure rates against a normal sale|A second copy of the total visit count|The count shows volume. Comparing behaviour and service impact with a normal sale helps distinguish real demand from disruption.
n19|First match wins. Rule 1 permits staff printing. Rule 2 denies all other printing.|A guest sends a print job. Which rule decides it?|Rule 2, because the first rule requires staff|Rule 1, because it mentions printing|A rule must match the source as well as the service. The guest misses the first rule and reaches the denial.
n20|The delay appears on one laptop. The same cable works normally with a second laptop.|Which test changes one more thing while keeping the comparison useful?|Try another known working laptop adapter on the same link|Change the router, switch and cable together|Changing one part keeps the result interpretable. Replacing several parts together hides which one affected the delay.
n21|The switch has 60 W in total. Three devices each reserve 16 W. The spare port supports 30 W.|Can this switch supply one more device needing fifteen watts at full demand?|No, only 12 W remain|Yes, the spare port supports 30 W|The existing devices reserve forty eight watts. The port can handle fifteen, but the shared budget has only twelve left.
n22|Local printing works. A destination on another network fails only from one laptop.|The gateway setting looks correct. What would you check before changing the office router?|Whether that laptop can reach its gateway|Whether the printer can complete another local job|Printing stays local. Reaching the gateway tests the next step that the failing journey actually needs.
n23|Call A takes 60 ms every time. Call B alternates between 20 ms and 80 ms.|Which call has more variable delay even though its average is lower?|Call B|Call A|The second call averages fifty milliseconds but swings by sixty. The first is slower on average and has no variation in this sample.
n24|A switch learned a printer’s address on port 9. Port 9 connects to another switch.|Where should you look next to locate the physical printer socket?|The next switch’s MAC table for the same network|The router’s list of leased IP addresses|The uplink shows the direction towards the printer. Follow the hardware address on the next switch to narrow down the physical port.`.split('\n').map(s=>{const [key,...parts]=s.split('|');return [key,parts]}))
for(const row of `l0|A phone has a fresh saved address, but the browser opens a new connection for the menu.|Which step can the phone skip on this visit?|Sending a fresh DNS query|Reaching the service that provides the menu|The saved answer supplies an address. It does not contain the menu, so the browser still needs a source for the page.
l1|A network is divided into equal blocks of 64 addresses, beginning at zero.|Which block contains the address ending in one hundred and twenty seven?|64 through 127|128 through 191|Count sixty four places starting with sixty four itself. The last one is one hundred and twenty seven, just before the next block.
l2|The wider route covers .0 to .255. The narrower one covers .128 to .255.|A packet needs the host ending in ninety. Which route can carry it?|The wider route|The narrower route|Ninety falls outside the smaller range. The longest prefix rule compares only routes that actually match.
l3|End A allows networks 10, 20 and 30. End B allows 20 and 40.|Which network can cross this trunk in both directions?|20|30|Twenty is present on both lists. Thirty is available at the first switch but missing from the far end.
l4|Two equally busy access points share a channel. Each has a different network name.|Which change can let them transmit at the same time with less interference?|Choose clear, non-overlapping channels|Give the two networks matching names|The radios share airtime because of their frequencies. Changing a network name leaves the radio overlap in place.
l5|The target is 20 minutes. Restoration takes 14 minutes and checks take another 5 before reopening.|If verification takes two extra minutes on the next drill, how does that affect the target?|Miss by 1 minute|Meet it with 6 minutes spare|Fourteen minutes for restoration plus seven for verification makes twenty one. The recovery clock runs until the service is usable.
l6|Permit staff to reach the web service only. Deny other traffic. The same server also runs an admin service.|A staff laptop requests the admin service. What should the policy do?|Deny this service|Allow it because the destination is the same|The web permission names a service as well as a destination. A different service on that server needs its own permission.
l7|A page works on a phone using mobile data and fails on a laptop using office Wi-Fi.|Which test separates the device change from the network change?|Try the same phone on office Wi-Fi|Try another laptop on a third network|Keeping the phone fixed changes just the network. A new laptop on another network changes two things at once.
l8|Budget 90 W. Four phones each reserve 15 W. A camera reserves 25 W. Each port can supply its device.|How much power remains after adding the camera?|5 watts|30 watts|The phones reserve sixty watts, leaving thirty before the camera. Subtract its twenty five watts to leave five.
l9|Both sites listen on port 8443. One presents a valid certificate for a different site.|Which evidence would establish that the secure connection is to the intended site?|Successful identity and trust checks for the requested name|The fact that both sites use the same port|The port selects a service endpoint. The certificate and secure handshake supply the evidence about who is answering.
e0|The edge can share public images. Orders are always private and fetched from the shop.|The same visitor requests a fresh cached logo and a new order. Which request still needs the origin?|The order|Both, because this is a new visit|The edge can reuse the matching logo across visits. The order follows the private policy and needs its own origin request.
e1|Alias lifetime 1 hour. Target address lifetime 60 seconds. Both were saved at noon.|At two minutes past noon, which answer needs refreshing first?|The target’s address|The alias pointing to the target|Each record has its own lifetime. The alias still has fifty eight minutes left, while the address has already expired.
e2|The edge received the browser’s request and logged a certificate failure during an origin fetch.|Which identity should you compare with the certificate that failed?|The origin identity the edge expected|Only the name typed into the browser|The browser already reached the edge. The failed check belongs to the connection the edge opened towards the origin.
e3|At noon the edge stores a menu for 300 seconds. At 12:05 the origin confirms the old version with a 304.|What can the edge send the customer after that confirmation?|The stored menu body|An empty menu because the reply had no body|The confirmation tells the edge its saved copy is still valid. A new response body was unnecessary because the edge already had one.
e4|A release record says active on staging. The public address still returns yesterday’s banner.|Which evidence would show whether the new banner reached customers?|The live version and a public banner request|Another successful staging visit|Another rehearsal only repeats the staging evidence. Match the active production version to the banner served on the public path.
e5|The browser reports request 48. An origin refusal has ID 49. An edge denial has ID 48.|Which entry explains the customer’s refusal?|The edge denial|The origin refusal at the same second|The edge entry carries the customer’s identifier. The other refusal is close in time but belongs to a separate request.
r0|At noon the resolver saves a missing name response for 180 seconds. At 12:01 the owner adds the name.|At two minutes past noon, how much of the original negative lifetime remains?|60 seconds|120 seconds|The timer started at noon. Two minutes have elapsed, and adding the name does not restart the original timer.
r1|Resolver A saved the old address at 09:00 and B at 09:03. Both use a five minute lifetime.|The address changes at nine oh four. Which resolver’s old answer expires first?|A at 09:05|B at 09:08|Both timers last five minutes, but they began at different times. The resolver that stored its answer first reaches expiry first.
r2|The only name on the certificate is *.example.com. Its issuer and dates are valid.|Which requested hostname fits this wildcard?|books.example.com|new.books.example.com|The star replaces one label. The second name puts two labels in front of the example domain and needs separate coverage.
r3|A cached image works. An uncached page fails and the edge reports a certificate error during its fetch.|Which connection needs the next certificate check?|Edge to origin|Browser to edge|The image came from the edge without a fetch. The failing page needed another connection, and the error occurs on that leg.
r4|The key ignores size. A large picture fills the empty cache, then a small picture is requested while it is fresh.|Which body could a cache hit wrongly deliver?|The large picture|The requested small picture|Both requests share one key. The large picture filled it first, so a hit can return the wrong size.
r5|A request has ID 54 at the edge and origin. The device retries with ID 55 in the same second.|Which record should be paired with the retry?|The origin record linked to 55|The earliest record in that second|A second can contain several attempts. Match the identifier propagated for the retry before comparing times.
r6|The first rule logs a match and continues. The shop later returns a successful receipt for that request.|What does the matching log entry establish?|The rule observed the request|The rule blocked the purchase|The action was to log and continue. A completed purchase on that same request is evidence that this rule allowed it through.
r7|Staging gives an image five minutes. Production gives a newly fetched copy one hour.|Which test most directly investigates the different lifetime?|Compare active rules for the same host and image on both networks|Clear the old image and repeat only the staging test|The production copy is already new. Compare the rules applied to the same request before clearing any more copies.
s0|Request A passed the edge and the origin returned 403. Request B stopped at the edge.|Which refusal needs the shop’s own access decision examined first?|Request A|Request B|The origin issued the refusal for A. Request B stopped earlier, so the shop had no opportunity to decide it.
s1|Two resolvers return different addresses. The earlier address still has 30 seconds of freshness.|Which observation would strengthen the case for ordinary caching?|The earlier answer changes after expiry to match the authority|The old answer remains indefinitely after every refresh|Convergence after expiry fits the original timer. A persistent difference after fresh lookups needs another explanation.
s2|The browser rejects the certificate before sending the first HTTP request. The origin certificate is valid.|Which certificate should be checked first?|The one the edge presents to the browser|Only the one presented by the origin|The failure happens on the first connection. A valid certificate on the second connection cannot satisfy the browser’s check.
s3|Fictional customer B sees customer A’s marker in a private receipt. The public logo is also shared.|Which observation requires immediate investigation?|A’s marker in B’s receipt|The same logo on both pages|Private records belong to one customer. A shared public logo is expected and cannot explain the receipt mix-up.
s4|Two login events show distant cities. Only one is linked to an approved company gateway.|What would best help assess the second event?|Compare its device and session with the user’s confirmed activity|Assume both events used the gateway|The gateway explains only the event that matches its records. The other sign in needs evidence of its own.
s5|A user rejected an unexpected sign-in prompt. An earlier login succeeded from an unfamiliar device.|Which action addresses the remaining risk?|Report both events and investigate the existing session|Close the incident because the prompt was rejected|The rejected prompt covers one attempt. It cannot cancel or explain a different session that already succeeded.
s6|A direct grant was removed. A project group still grants the same access and the assignment has ended.|Which check establishes whether the user can still edit?|Review effective access including group membership|Read only the list of direct grants|Group membership can grant editing independently. Check the combined result before declaring that access has ended.
s7|A monitor expects one event per minute. The latest event is over an hour old. The dashboard shows zero errors.|Which question needs answering before reporting a healthy service?|Are fresh events reaching the monitor?|Was the previous hour’s error count also zero?|The current interval has missing evidence. Older results cannot establish what happened while the reporting path was quiet.
s8|An isolation policy permits management messages but blocks ordinary business traffic.|Which observation would contradict the isolation policy?|A successful new connection to a staff file share|A successful report to the approved management service|The report uses a permitted exception. Ordinary file access should be blocked, so that successful connection needs investigation.
s9|A job succeeded on staging. A customer still sees the earlier build on the public network.|Which conclusion fits both facts?|The test release succeeded but live deployment remains unverified|The new version must be live because the job passed|The job result names staging. A separate production record and customer check are needed to establish what is live.
s10|A preview masks a private value. The underlying saved plan has never been reviewed for sharing.|Which approach gives a colleague the change totals with less exposure?|Share a checked summary containing just the totals|Send the whole plan because the preview masks values|Masking the display can leave private values in the file. A checked summary limits the data to what the colleague needs.
s11|Build A completes 980 of 1,000 payments. Build B completes 18 of 20.|Which build has the higher failure rate?|B, with 10% failed|A, with 20 failures|Divide the failures by attempts for each build. Two out of twenty is ten percent, while twenty out of a thousand is two percent.`.split('\n')){const [key,...parts]=row.split('|');filmChecks[key]=parts}
for(const row of `t0|The file asks for three named services. Two match the existing managed services and nothing else has changed.|How many creations should the plan propose?|One|Three|Three is the final total. Terraform already tracks two matching services, so only the missing one needs creating.
t1|The provider installed successfully. During planning the remote service refused access to read a shop.|Which check addresses the failed step?|Review the identity and permissions used by the provider|Install the same provider again|Installation made the provider available. The service then refused the identity it used, so repeating installation misses the failed check.
t2|The saved plan updates one resource. A later file edit adds a second intended change.|Which plan should the team review to apply both changes together?|A new plan built from the edited file|The earlier saved plan without rebuilding it|The saved plan represents the earlier proposal. A later edit cannot add operations to that file.
t3|The module accepts minutes and calculates seconds by multiplying by 60.|The proposed lifetime is four hundred and eighty seconds. Which input produced it?|8|480|Divide four hundred and eighty by sixty to recover the eight minute input. Entering seconds as minutes would multiply the value again.
t4|The parent needs the hostname created inside a child module. The child has no hostname output.|How should the parent get the hostname through the module’s interface?|Have the child expose a hostname output|Reach directly into the child’s private resource list|The child chooses which results to expose. An output gives the parent a stable reference even if the child later changes its internal resources.
t5|Sam is actively applying a plan. Jo needs to change the same locked state.|What should Jo do before preparing the next change?|Wait for Sam, then plan from the updated state|Use a saved plan from before Sam’s change without checking it|The lock prevents simultaneous writes. Once Sam finishes, the earlier plan may be stale because the state has changed.
t6|The existing shop should stay in place. Its import succeeded but the next plan proposes replacement.|Which action protects the shop while you investigate?|Check the imported ID and replacement fields before applying|Apply because import proved the configuration matches|Import records which object Terraform manages. A replacement proposal means the next step could still remove it.
t7|A change passed in the rehearsal workspace. Production has separate state and different credentials.|Which evidence belongs in the production decision?|A fresh plan in the production workspace|Only the approved rehearsal plan|Each workspace compares against its own objects and settings. The rehearsal result cannot show exactly what the production run would change.
b1|The applied value is 300 seconds. No files or resources have changed since.|What would a second plan normally show for this resource?|No changes|Another increase of 300 seconds|The value describes the desired total. Repeating a plan compares that total with the existing value instead of adding it again.
b2|The map contains York = 0. Missing entries use a default of 10.|Which lookup receives the default value?|Leeds, which has no entry|York, which has a zero entry|Zero is a stored value. The default is used for the city whose key is absent.
b3|The module name says test. Its provider configuration points at production.|What must change before this test can safely proceed?|The provider selection and verified account|Only the module’s displayed name|The provider determines which service account receives the operation. Renaming the module does not move that connection.
b4|An emergency changed the service to 60 seconds. The old file still asks for 300. The team approves keeping 60.|Which action prevents the next normal plan from reversing the emergency change?|Record 60 in the file and review a new plan|Refresh the state and leave the file at 300|Refreshing records what exists. The normal plan still compares that record with the file, so the intended value belongs in both.
b5|An imported resource points to shop 17. The approved inventory names shop 71. The display names match.|Which detail should stop the change?|The conflicting identifiers|The fact that the names are equal|The identifier links an address to a specific object. Verify that link before letting a plan act on a different shop.
b6|A reviewer approved revision A. Revision B adds a deletion and starts a separate run.|Which evidence matters before applying the new run?|Review of the deletion and policy result for B|Approval of the earlier plan for A|The earlier reviewer never saw the added deletion. Approval needs to cover the plan that will actually be applied.
b7|A teammate wants to know what would change today. Yesterday’s saved plan predates an approved edit.|Which command addresses the question about today?|terraform plan|terraform show on yesterday’s saved file|A new plan compares the present configuration with the managed objects. Showing the saved file explains the older proposal.
b8|The logo rule is correct. The selected hostname list omits the name customers actually request.|Which correction addresses the mismatch?|Review the hostname selection and test the customer name|Only increase the rule’s lifetime|A longer lifetime changes reuse after the rule applies. First establish that the customer’s request reaches the intended rules.
b9|Two resources use the same text label. Neither one references the other.|What would tell Terraform that the child needs the parent’s generated identifier?|Use a reference to the parent’s ID in the child|Move the parent block above the child|A reference conveys which result the child needs. The order of blocks in a file cannot supply that relationship.
b10|Job 19 returned 202. A later status check on job 19 reports failure.|Which result determines whether this job finished successfully?|The final failure for job 19|The original acceptance response|Acceptance starts the work. The later failure belongs to that same job and describes how the work ended.
b11|Both paths end in an image extension. The logo is public and the signed-in receipt is private.|Which outcome would demonstrate the intended boundary?|Reuse the public logo and keep each receipt private|Share both because their extensions match|An extension describes the file format. It cannot tell the cache whether a particular body contains private account data.
b12|A staging visit loads the test host’s home page. The ticket requires verification of the public shop name.|Which retest checks the customer’s identity path on staging?|Route the intended shop name through the approved staging path|Check only that the staging address responds|The name affects certificate selection and site routing. A response from a different host leaves those checks open.
b13|Two menu requests return 200. The English reply contains English text and the French reply also contains English text.|Which assertion catches this regression?|Compare each response language with the language requested|Check both status codes equal 200|Both requests completed successfully. The defect is in the content chosen for the second request.
b14|A new image rule meets its lifetime target. The earlier checkout test passed only before that rule changed.|Which evidence is missing before release?|The same checkout and privacy checks on the new build|A second copy of the original baseline|The baseline tells you what worked before. Repeating those checks on the changed build reveals what the edit might have broken.
b15|A report claims that two users saw the same private order. Its only evidence is that both responses returned 200.|Which result would directly support the claim in a controlled test?|The same unique private order marker appears for both fictional users|Both responses have the same status and length|Different orders can have the same length and status. A unique marker tied to one account tests whether its content crossed the boundary.
b16|Rollback starts after two failed test payments. Both attempts failed and the previous version has been restored.|Which result establishes that the affected journey recovered?|The same payment check now completes successfully|The deployment tool reports the older version active|The version record tells you what is running. The payment check tests whether the customer can use it again.
d0|Both teams use the short name dm. Only one project has the approved provider version.|Which comparison identifies what each project actually selected?|Provider source and locked version|The local name in each resource block|The short name works inside the configuration. The source and selected version identify the actual provider package.
d1|Two accounts contain a workspace labelled Shop. Only one is approved for the change.|Which evidence identifies the correct destination?|The approved account and workspace ID|The matching workspace label alone|People can reuse labels in separate accounts. Compare both identifiers with the approved record to avoid changing the wrong workspace.
d2|Rules and hostnames each reference the workspace. Neither references the other.|The workspace now exists. What can Terraform schedule next?|Both independent children|Only the child written first in the file|Both children have the result they need. Their positions in the file do not introduce another dependency.
d3|The logo has a 300 second lifetime. The order path must stay private. The logo test passes.|Which remaining result would stop the release?|A second test user receives the first user’s receipt|A matching public logo is reused after 299 seconds|The logo is still fresh at that age. Sharing a receipt crosses a customer boundary and fails the private requirement.
d4|Snapshot X points to rules version 5. A later edit saves version 6 without changing X.|Which rules would you expect a release using the original snapshot to select?|Version 5|Version 6|The reference still points to five. Saving a newer draft does not change what the earlier snapshot selected.
d5|A test reaches the expected server address. The response contains another shop’s catalogue.|Which comparison helps explain the wrong catalogue?|The requested hostname against the active name list|The same server address against itself|Several shop names can share an address. Check which name the request supplied and which shop the active configuration associates with it.
d6|A staging job is complete. A request for a large logo returns the small version.|What should the release owner do?|Hold promotion and investigate the variant|Approve because the job completed|Completion confirms that the job ran. The response shows the active behaviour failed the size requirement.
d7|File 300 seconds. Service 60 seconds. A refresh only apply updates the state.|With no other edits, what will the next normal plan usually propose?|Change the service back to 300 seconds|Keep 60 because refreshing changed the file|Refresh updated the record of the service. The unchanged configuration still asks for three hundred seconds.
d8|Staging passed with rules 4 and names 2. The release candidate uses rules 4 and names 3.|Which evidence is still missing?|A successful staging test of rules 4 with names 3|A second approval of rules 4 with names 2|The new names may change which requests reach the rules. Testing an older pair again cannot establish the behaviour of the new pair.`.split('\n')){const [key,...parts]=row.split('|');filmChecks[key]=parts}

// One short explanation for every Network+ and Terraform lesson check, in bank order.
const bites=`Presentation|A pound sign can turn into Â£ if the reader uses the wrong encoding. The presentation layer describes how to interpret the bytes.
Source port|Each connection needs a distinct combination of addresses and ports. With the other three values fixed, the laptop uses different source ports.
Data link|A MAC address identifies a device on a local link. Ethernet frames and the switching decisions made with them belong to layer 2.
Access point|An access point bridges wireless devices onto the local network. A router becomes relevant when traffic has to cross into another network.
CDN|A content delivery network can serve a saved copy from an edge server. Repeat requests can then avoid the long trip to Sydney.
Inline IPS|An inline intrusion prevention system can stop matching traffic as it passes. A passive detector can alert the team but cannot drop that traffic itself.
IaaS|With infrastructure as a service, the provider runs the physical equipment. Your team still patches the operating system inside the virtual machine.
NAT gateway|A public NAT gateway can translate each outgoing connection to a public address and direct replies back to the right server.
Stateless ACL|A stateless access list judges each packet on its own. If the outbound rule permits a request, the return packet must still match an inbound rule.
Anycast|With anycast, routing selects a path to one site advertising the address. The choice depends on network routes and policy, so the closest site on a map may lose.
NTP|Network Time Protocol normally uses UDP port 123. A badly wrong clock can make a valid certificate look expired or make two related log entries look unrelated.
IMAP|IMAP keeps the mailbox on the server so devices can share changes. Port 993 starts TLS as soon as the connection opens.
Cat 6A|Cat 6A supports 10GBASE-T across a compliant 100-metre channel. Count the patch leads as part of that distance.
Single-mode fibre|Single-mode fibre suits long runs. Match both transceivers to the fibre, the speed and the actual loss and distance of the link.
Twinax DAC|A twinax direct-attach copper cable connects compatible ports over a short distance. Check both switches support the cable and speed.
Full mesh|A full mesh gives each pair its own link. Four offices need six links. Adding a fifth requires another four.
Two-tier design|The access layer connects end devices. A collapsed core combines the distribution and core roles in the other layer.
East–west|Traffic between systems inside the site is east–west. A customer request crossing into the site is north–south.
Address blocks|Six bits remain after the /26 prefix, giving 64 addresses. Reserve the network and broadcast addresses. The remaining 62 include the router.
Private IPv4|The private 172 range starts at 172.16.0.0 and ends at 172.31.255.255. A 169.254 address is link-local, a different category.
Choosing a size|The computers and router need 30 addresses. Add two for the network and broadcast. A /27 gives exactly 32 addresses.
VXLAN|VXLAN puts an Ethernet frame inside a packet that routers can forward. The far endpoint removes the outer headers and delivers the frame.
Drift|This difference is configuration drift. Check why the edit happened before restoring the file or adopting the new value.
NAT64|NAT64 translates between IPv6 and IPv4. It often works with DNS64, which gives the client an IPv6 destination for the IPv4 service.
BGP|BGP lets independently managed networks advertise which addresses they can reach. Routing policy helps decide which paths to use.
Longest match|The /24 matches 24 bits. The /8 matches eight and the default route matches none of the bits specifically. The router chooses the /24.
PAT|Port address translation keeps a mapping for each connection. The translated port helps identify the internal device that should receive a reply.
VLAN|A VLAN creates a separate broadcast domain. Traffic between VLANs needs routing and may also need a rule to permit it.
Trunk|A trunk carries several VLANs. If VLAN 30 is missing from either end’s allowed list, other VLANs can keep working while 30 fails.
Spanning tree|Spanning tree keeps a loop-free forwarding path by blocking redundant paths as needed. A spare link can take over if the active path fails.
Wi-Fi channels|Channel 11 completes the common 1, 6 and 11 plan. Check local channel availability and interference before choosing a real deployment.
BSSID|The SSID is the name people see. The BSSID identifies a particular basic service set, so it can tell you which one a client actually joined.
Directional antenna|A directional antenna concentrates energy towards the other building. Check the alignment and the space around the path for obstructions.
IDF|An intermediate distribution frame, or IDF, connects a floor or area to the building backbone. A power unit cannot perform this job.
Airflow|Check which side takes in cool air and which side exhausts hot air. Arrange equipment so one unit does not feed hot air straight into another.
UPS|A UPS supplies temporary battery power. Its running time depends on the connected load. A power distribution unit alone provides no backup.
IPAM|IP address management records allocations and reservations. A silent device might still own an address, so a failed ping is insufficient.
End of support|End of support sets the deadline for vendor assistance. A product can still be running after support ends, so schedule migration before that date.
Backup|A backup taken just before the change preserves the working settings. A diagram helps locate the equipment but cannot restore the configuration.
SNMP trap|An SNMP trap reports an event without waiting for the monitor to ask. Polling works the other way round, with the monitor asking for a reading.
Packet capture|A packet capture can show individual SYN, ACK and other flags in sequence. Summary counters alone cannot reconstruct that exchange.
Baseline|A time-based baseline compares the reading with a similar period. Otherwise a normal lunch rush and an unusual overnight transfer look identical.
RPO and RTO|The recovery point objective limits how far back the data can go. The recovery time objective limits how long the service can be down.
Active-active|Active-active means both sites handle live work. Check that the surviving site has enough capacity for the extra demand.
Tabletop exercise|In a tabletop exercise, people work through a scenario and decide who acts, when to escalate and what to tell users. It cannot prove a restore will work.
DHCP relay|A DHCP relay hears the local broadcast and forwards the request to the server. Ordinary routing alone does not carry the broadcast across that boundary.
PTR|A reverse DNS lookup asks for a PTR record. An AAAA lookup goes in the other direction, from a name to an IPv6 address.
DNSSEC|DNSSEC lets a validating resolver check signatures against a chain of trust. It protects the answer’s authenticity and integrity. The lookup can still be visible to others.
Site-to-site VPN|A site-to-site VPN connects the two gateways. Staff can reach the other office’s permitted services without each person starting a separate tunnel.
Split tunnel|Split tunnelling sends selected traffic through the VPN. The remaining destinations use another route, usually the local internet connection.
Out-of-band access|An out-of-band console uses a separate management path. It can remain available even when the production routing table is wrong.
Integrity|Integrity means the record has stayed accurate and free of unauthorised changes. A record can remain private and available even if someone alters it.
Authorisation|Authorisation checks whether the account may perform that action. A successful sign-in establishes identity but grants no particular editing right on its own.
OT|Operational technology controls physical processes. Separate this equipment from guest access so a visitor’s device cannot reach production controls directly.
DDoS|A distributed denial-of-service attack uses multiple sources to exhaust capacity. Confirm the traffic pattern because a genuine surge can also overload a shop.
DNS poisoning|DNS poisoning puts false information in a resolver’s cache. Clients can then go to the wrong server even while the published record is correct.
Tailgating|Tailgating bypasses an individual access check. A log entry for one valid pass cannot account for a second person who followed.
802.1X|With 802.1X, a switch can require authentication before allowing ordinary traffic on a port. A separate policy decides the access granted afterwards.
First match|This firewall stops at the first match. A narrower exception below a matching denial will never run for that request.
Screened subnet|A screened subnet sits between networks with different levels of trust. Restrict the proxy’s access to internal services as well as traffic arriving from outside.
Scope|Ask when the slowdown began, which tasks are slow and who else can reproduce it. That tells you whether to start with one device, one room or the whole service.
Test a theory|The result weakens the cable theory. Keep the working cable in place and test another likely cause so you can tell which change matters.
Verify the outcome|Repeat the action that failed for the user. A successful ping shows reachability, but it cannot prove an order now reaches the payment system.
Split pair|A split pair can connect the right pin numbers using the wrong twisted pairs. The wire still conducts, but interference between pairs increases.
Duplex|The two ends disagree about whether they can send and receive at once. Check negotiation and confirm the same duplex setting at both ends.
PoE budget|Check the Power over Ethernet budget for the switch and the individual port. A spare network port may have too little power available for the new device.
Default gateway|Traffic to another network usually goes to the default gateway. Local traffic can still work when that gateway is missing or wrong.
DHCP pool|The DHCP scope has run out of leases. Existing devices can keep working while new devices fail to obtain an address.
Allowed VLANs|The trunk must allow VLAN 20 at both ends. A mismatch can affect just one group even when the cable and other groups work normally.
Throughput|Every transfer between offices crosses the slower link. Its 100 Mbps capacity sets an upper bound, and the useful data rate may be lower.
Jitter|Jitter is variation in delay. A call can sound uneven even when the average delay seems low and no packets are lost.
Airtime|Check how much airtime each channel uses and whether other equipment is interfering. Signal strength alone cannot tell you how long a device waits to transmit.
nslookup|Use nslookup to ask a DNS server for the record. Compare its answer with the expected address and note which server supplied it.
Toner and probe|A toner sends a recognisable signal down the cable. A probe helps you find it among the cables at the other end.
MAC address table|The MAC address table links a source address to the port that last received its traffic. If that port connects to another switch, check the next switch too.
Desired state|Describe the resources and settings you want. Terraform uses those declarations and the objects it already manages to propose the changes.
Version history|Version control records who changed the files and why. The plan shows what the proposed edit would do in the selected environment.
Common workflow|The resources and settings differ, but the team can still write the configuration, inspect a plan and apply the approved changes.
Provider lock file|The dependency lock file records selected provider versions and checksums. Commit it with the configuration so colleagues can repeat those selections.
Provider|The provider calls the service API. Terraform uses the result to compare the actual setting with the value declared in the file.
Alias|An alias gives an additional provider configuration a name. A resource can select it explicitly so the change reaches the intended region.
State binding|State links the resource address in the configuration to the remote object’s identity. A matching display name alone would be ambiguous.
Workflow|Initialise the directory and validate the configuration. Review the plan against the change request before you apply it.
init|Run terraform init to install the required modules and providers and prepare the backend. Initialising alone does not deploy a service.
validate|Terraform validate checks the configuration’s syntax and internal consistency. A valid file can still select the wrong account or an unavailable service.
Saved plan|The -out option writes the proposed actions to a plan file. Protect that file because it can contain sensitive values. Review a new plan if the saved one becomes stale.
apply|Supplying the saved plan counts as approval. Check the target and reviewed file first because the usual interactive confirmation is skipped.
Removal preview|The -destroy option changes the goal of a plan to removal. Inspect the proposed deletions before deciding whether the team should proceed.
Formatting|The -check option makes terraform fmt report files that need formatting. It leaves their contents alone and can signal a problem to the build.
Data source|A data block reads information for the configuration to use. The team that owns the network can continue managing its lifecycle.
Reference|Read the name from the workspace resource. Terraform can then order the operations, even if the environment block appears first in the file.
Output|The child declares an output called hostname. For a module call named shop, the parent reads that value as module.shop.hostname.
Types|The map key identifies the site. Each object holds a numeric ttl and a true or false enabled value. The type lets Terraform catch incompatible inputs.
for_each|Use for_each with stable site names as keys. The name identifies the resource instance, so changing the display order need not change its address.
Replacement order|The create_before_destroy rule changes the order of replacement. Check that both objects can exist at once and that their names will not collide.
Validation|Put a validation condition on the input variable and explain the allowed range in its error message. A comment cannot reject an invalid value.
Sensitive values|Terraform hides it in normal output. The value can still appear in a saved plan or state, so control who can read those files.
Module source|The source tells Terraform which directory, registry entry or repository to use. Choose a source the team trusts and review changes to it.
Module input|The child declares a region input. The parent supplies region = var.region in the module call. Matching names alone do not pass data between modules.
Provider mapping|The providers mapping connects the child’s provider name to the chosen configuration in the parent. Check the account before applying.
Module version|Specify a version constraint in the module call. The provider lock file records provider selections separately from module versions.
Local state|The default local file is terraform.tfstate in the working directory. Keep it private and out of version control because it can contain secrets.
Locking|Check whether a teammate or pipeline is still writing state. Wait or coordinate with the owner so the two runs cannot overwrite each other.
Moving state|Back up the state securely, configure the new backend and review the migration with terraform init -migrate-state. Verify the destination before any further apply.
Refresh only|A refresh-only plan shows how the recorded state would change. Applying it updates state. Update the configuration too if the manual change should last.
Import|Describe the resource and identify the existing object in an import block. Review the plan for unexpected changes before applying the import.
State list|Terraform state list shows what the current state tracks. An entry alone cannot prove that the remote object still exists.
Diagnostics|Set TF_LOG for the investigation, restrict access to the output and switch it off afterwards. Debug logs can contain sensitive values.
Speculative plan|A speculative plan estimates the effects of a proposed edit. If the team accepts it, a separate run can apply the reviewed change.
Policy|A mandatory policy check can block a plan that violates the rule. An advisory warning may still allow the run to proceed.
Workspaces|Give each team a workspace in the project. Each workspace has its own state, variables and run history. Check who can manage each one.
Cloud connection|Use a cloud block to select the organisation and workspace, authenticate and initialise the directory. Check the selected workspace before starting a run.`.split('\n').map(line=>line.split('|'))

const plainChecks=`A message arrives intact, but the reader uses the wrong character encoding. Which OSI layer covers this?
Your laptop opens two TCP connections to the same website on port 443. What distinguishes them at your end?
A switch reads a frame’s destination MAC address. Which OSI layer is involved?
What lets a phone join the wired office network over Wi-Fi?
London viewers keep fetching a public video from Sydney. What could serve copies nearer to them?
Which device sits in the traffic path and can drop requests that match a threat signature?
You want to rent a virtual machine and manage its operating system. Which cloud service fits?
Private servers need to download updates from the internet. What can provide a shared public exit?
Which filter needs a separate rule for replies because it forgets earlier packets?
Several sites advertise the same service address. Routing sends your request to one of them. What is this called?
A laptop asks a time server to set its clock. Which destination port does it normally use?
You want the same inbox on your phone and laptop, with encryption from the start. Which service fits?
Which copper cable supports 10 gigabits per second over a standard 100-metre channel?
Two buildings are 12 km apart. Which link would you specify first?
Two compatible switches sit a metre apart. Which short copper cable comes with connectors for their high-speed ports?
Every office has a direct link to every other office. What layout is this?
A campus uses two network layers. Which jobs share the upper layer?
An internal web server queries an internal database. Which direction describes that traffic?
An ordinary /26 subnet has 64 IPv4 addresses. How many can you assign to devices?
Which IPv4 address belongs to a private network range?
A room has 29 computers and a router. What is the smallest ordinary IPv4 subnet that fits?
Which technology carries local Ethernet frames across a routed IP network?
Someone changes a router by hand. Its settings now differ from the approved file. What happened?
An IPv6-only phone needs an IPv4-only website. Which technology can translate between them?
Which protocol lets independent internet providers exchange routes?
A router has three routes for 10.1.2.3. Which one matches the most leading bits?
An office shares one public IPv4 address. Which method uses port numbers to direct replies to the right device?
Which feature separates two groups’ local broadcasts on one switch?
Only VLAN 30 fails across the link between two switches. What should you check first?
Which feature prevents traffic from circulating endlessly when switches have a spare link?
Two nearby 2.4 GHz radios use 20 MHz channels 1 and 6. Which channel completes the usual three-channel plan?
Two radios advertise ParkGuest. What identifies the individual wireless network a device joined?
Two buildings need a wireless link aimed directly between them. Which antenna fits?
Which wiring room gathers connections from one floor before they join the building’s main links?
A switch draws in hot air from the server beside it. What needs correcting?
Which device keeps a switch running through a brief power cut?
Where would you check whether someone has already allocated an IP address?
When does the supplier stop offering help under its published support policy?
What can restore the exact settings a switch used before a failed change?
A switch sends a one-way SNMP alert when a link fails. What is this message called?
Which record shows the order of the flags in a TCP connection?
What helps you judge whether 80% link use is normal at noon but unusual at midnight?
The shop can lose at most ten minutes of recent orders. Which recovery target states that limit?
Both sites already serve customers when one fails. What arrangement is this?
How can a team rehearse decisions during an outage without redirecting real customers?
A phone needs an address from a server on another subnet. What forwards the phone’s local DHCP request?
You have an IPv6 address. Which DNS record can return its hostname?
Which DNS feature lets a resolver verify a signed answer even if a cache supplied it?
Two offices need a protected link between their networks. Which type of VPN fits?
The payroll app uses a VPN, but video goes directly through the home connection. What is this arrangement?
A routing change blocks normal access to a router. Which independent path might still work?
Someone secretly changed a record. Which property of the data did you lose?
A user signs in and reads a report. What decides whether they may edit it?
Which factory network controls machinery and needs separation from guest phones?
A flood of requests from many sources makes a service unavailable. Which attack fits?
Someone inserted a false address into a DNS cache. What is this called?
A stranger follows a staff member through a restricted entrance without presenting a pass. What happened?
Which standard can check a user or device before a wired port grants normal network access?
A visitor matches a block rule and an exception below it. Why does the block rule win on this firewall?
Where can a company place a public proxy while keeping it separate from internal systems?
One person reports slow Wi-Fi. What should you establish first?
A known working cable makes no difference to the fault. What should you do next?
The service responds again. What should you verify before closing the ticket?
A cable passes a pin check but fails a test for interference between wire pairs. Which fault fits?
One end of a link uses half duplex and the other uses full duplex. Late collisions appear. What should you fix?
A new access point reports insufficient power. Other access points work. Which switch limit matters?
One laptop can reach local devices but no outside address. Which setting should you check?
New devices give themselves 169.254 addresses. The address pool has no free leases. What is the problem?
VLAN 20 stops crossing a link while VLAN 10 still works. What should you compare on the two switches?
A gigabit office network reaches another office over a 100 Mbps link. What limits the transfer rate?
All the voice packets arrive, but their delay varies from one packet to the next. What is this called?
Wi-Fi bars are full but the channel is busy. What should guide your choice of a quieter channel?
The server responds by IP address. Which tool can check whether DNS returns the right address for its name?
Which tools help trace an unlabelled copper cable to its far end?
You know the printer’s MAC address. Which command shows the switch port that learned it?
The shop needs three matching environments. What goes in the Terraform configuration?
Two engineers need to review a change and repeat it later. What should they keep together?
Different providers manage the servers and the DNS records. Which part of the team’s routine stays the same?
Which file records the provider versions Terraform selected for this configuration?
Which part of Terraform reads an existing setting from Akamai?
Two regions use the same provider with different settings. How do you choose between the two connections?
How does Terraform know which existing workspace belongs to a resource in your file?
Which sequence gives you a chance to check the proposed changes before they run?
You changed where a module comes from. Which command prepares the directory again?
Which command checks whether the configuration fits together without testing the live service?
How can the team keep the specific plan it reviewed for a later apply?
What happens when you apply a valid saved plan?
Which command previews removal of the resources Terraform manages without deleting them?
How can the build report formatting differences without rewriting anyone’s files?
Another team manages a network. You only need to read its ID. Which block fits?
An environment needs the name of a workspace Terraform creates. How should you express that dependency?
A child module creates a hostname. How does the parent read it?
Each site needs a lifetime in seconds and an on or off setting. Which type keeps those values under a site name?
How can you keep a site’s identity stable when someone reorders the list of sites?
How can you ask Terraform to create a replacement before removing the old object?
Where can you reject a negative cache lifetime when a caller supplies it?
What protection does marking an ordinary Terraform value sensitive provide?
Which module setting tells Terraform where to get the code?
A parent module has a region value. How does it pass that value to a child?
How does a parent select a specific account connection for a child module?
How do you restrict a registry module to compatible releases?
With the default local backend and default workspace, where does Terraform normally keep state?
Another run holds the state lock. What is your first move?
How can you move existing local state to a shared backend while keeping the resource bindings?
A colleague made an approved change outside Terraform. What should you review before recording it without changing the service?
A workspace exists outside Terraform. How do you bring that same object under management?
Which command lists the resource addresses in the selected state?
How do you temporarily collect detailed Terraform diagnostics?
Which HCP Terraform run lets a team review changes without applying them?
What can prevent a plan that violates an organisation’s rules from going ahead?
Two teams share a project but need separate state and variables. How should they organise HCP Terraform?
How can you connect a command-line project to its HCP Terraform workspace?`.split('\n')

const everydayTerms=`OSI|Open Systems Interconnection. Seven jobs that help explain how data gets from one app to another. You can check one job at a time when something breaks.
Bit|One switch with two possible positions, 0 and 1. Each extra bit doubles how many patterns you can make.
Byte|A group of eight bits. File sizes are usually in bytes while network speeds are often in bits per second.
Packet|One small addressed piece of a message. A large transfer usually needs many of these pieces.
Protocol|An agreed way to speak and reply. Two devices need shared rules to make sense of a conversation.
Port|A number that identifies a network service. HTTPS usually uses port 443. A physical port is a socket you can plug into.
Router|The device that reads the destination address and chooses where to send a message next between networks.
Switch|A local sorting desk. It learns which device is connected where and uses that information to forward messages.
Server|A program or machine that answers requests. Your phone can be the customer and a shop’s server can send it a menu.
Client|The side that asks for something. A browser asking a shop for a page is a client.
LAN|Local area network. A group of connected devices in a place such as an office or home.
WAN|Wide area network. A connection across a larger area, such as the link joining two offices in different cities.
IP address|A network delivery address. A device may use several, and its address can change when it moves between networks.
IPv4|An address format with 32 bits. Its four numbers look like 192.0.2.14.
IPv6|A newer address format with room for many more devices. Its addresses can look like 2001:db8::14.
Prefix|The part at the front of an address shared by a group. The number after the slash tells you how many bits name the group.
Gateway|A way out of a network. Your default gateway takes messages to other networks when there is no more specific route.
UDP|A way to send messages without waiting for a conversation to start. The service using it decides what to do about a missing message.
VPN|Virtual private network. A protected tunnel across another network. Its settings decide which journeys use it.
Proxy|An intermediary that makes a request on someone else’s behalf. A shop can receive visitors through a reverse proxy.
Domain|A name in the DNS hierarchy. In shop.example.com, shop sits beneath example.com and com is the top-level domain.
Resolver|The lookup service your device asks about a name. It can remember an answer or ask other directory servers.
Authoritative DNS|The servers responsible for publishing DNS records for a zone. A resolver may still have an older answer.
A record|A DNS record that maps a name to an IPv4 address, such as 192.0.2.10.
AAAA record|A DNS record that maps a name to an IPv6 address, such as 2001:db8::10.
MX record|An entry telling email systems which mail server receives messages for a domain.
NXDOMAIN|The name lookup says the requested name does not exist. This is different from a missing web page on an existing site.
HTTPS|A web conversation protected with TLS. Your browser checks the site’s identity before sending the protected request.
403|The service understood the request but refused it. Look at matching records to see who said no.
404|The service could not find the requested page or chose not to reveal it. It has already received the request.
TTL in seconds|How long a saved answer remains fresh in this example. 60 seconds is one minute. 300 seconds is five minutes.
CLI|Command-line interface. You type an instruction instead of pressing a button. The practice terminal here only simulates selected commands.
Plug-in|A small add-on that gives a tool another ability, such as talking to a particular supplier.
Variable|A named input you can change without rewriting the instructions, such as the number of minutes to keep a copy.
Backend|Where Terraform keeps its record of managed things. It can be on a computer or in a shared service.
HCP Terraform|An online service where teams can organise Terraform runs, shared records, permissions and reviews.
Deployment|Putting a selected version into use somewhere. Check whether that place is a test area or the live service.
Log|A record of events. Use a time and a matching request number to follow one visit through several systems.`.split('\n').map(line=>line.split('|'))
