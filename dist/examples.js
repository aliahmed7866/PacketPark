// Keyed to the stable activity identifiers used by Trail. Correct choice is shuffled on screen.
const filmChecks=Object.fromEntries(`n0|A friend sends a message with a photo. The file arrives, but some letters in the caption look wrong.|Every piece arrives, but the app reads the letters in the wrong alphabet. Which job needs attention?|Reading the format|Carrying the radio signal|The delivery worked. Interpreting the bytes is the presentation layer’s job in this model. A stronger signal would deliver the same unreadable message.
n1|Your café has one cable. A wireless access point lets phones join. A switch connects local devices and a router takes traffic to other networks.|The internet line breaks. Can a phone still print to a printer on the same local network, with local access allowed?|Yes, they still have a local path|No, all traffic needs the internet|The message stays inside the café. A cloud printing service would change the answer because it needs a path outside.
n2|Your team patches the operating system on a rented server that runs the booking app.|You switch to a finished online ordering app. Who now updates the computer system underneath it?|The app provider|The person placing orders|Buying a finished service moves that maintenance job to the provider. You still manage who can use your account.
n3|A hotel has a main number and a separate extension for each department. A network port plays a similar role for services sharing an address.|The right hotel answers but you reach the kitchen instead of reception. What should you check first?|The extension number|The street address|You reached the building. Likewise, a computer can be reachable while the service on the requested port is wrong or unavailable.
n4|This copper Ethernet link is rated for 100 metres. The team needs a connection between buildings.|Two offices are 3 km apart. Would ordinary 100 m network cable carry the signal in one run?|No, choose fibre and ends rated for the distance|Yes, if both computers are fast|Faster computers cannot restore a signal that fades along the cable. Match the cable and the devices at both ends to the distance.
n5|Four shops each have a direct road to every other shop. Each pair shares one road, so there are six roads. This is a full mesh.|A fifth shop joins. How many new roads preserve that pattern?|Four|One|The newcomer needs a direct road to each existing shop. One road would give access through a neighbour, but the paths would no longer all be direct.
n6|A /27 leaves five of the 32 bits in an IPv4 address available. That gives you 32 addresses. On this LAN, reserve one for the network and one for broadcasts.|You have 30 laptops and one router needing addresses. Will /27 fit?|No, 31 devices need a larger block|Yes, there are 32 numbers|Count the router too. Moving to /26 frees one more bit, doubling the block to 64 with 62 ordinary device addresses.
n7|The network team keeps a configuration file for rebuilding the shop. A colleague changes a setting on the router without updating that file.|If the shop rebuilds from that old recipe, will the manual change automatically come back?|No, it was never written down|Yes, because it worked yesterday|This gap is called drift. Compare the running setup with the recipe and agree which version you want before rebuilding.
n8|A sorting office has a sign for all of London and another for one street in London. Both match the address. A router uses the most specific matching route.|The general sign is listed first. Which direction wins for your street?|The street sign|The first sign in the list|A router checks how much of the destination matches each installed route. A default route is a last resort for destinations with no closer match.
n9|A school uses the same switches for pupils and teachers. Each group has a numbered virtual network, a VLAN. The cable between switches carries labels for both groups.|Only teachers lose access across that cable. Is a completely unplugged cable likely?|No, check which group labels are allowed|Yes, replace the shared cable first|Pupil traffic still crosses. A missing teacher label at either end explains why only one group fails.
n10|Two nearby Wi-Fi radios share a busy channel. Their clients have a strong signal but spend much of the time waiting to send.|An empty, non-overlapping channel is available. What could reduce the wait?|Move one radio to that channel|Turn up both radios on the busy channel|Louder voices still need to take turns. Separating the conversations frees airtime when the channels do not overlap.
n11|A switch in an office cupboard needs electricity and cool air. A battery backup can bridge a short power cut, but it cannot cool a blocked air intake.|The power is steady and the switch is getting hotter each minute. What do you inspect first?|Air vents and exhaust direction|Battery run time|The symptom tracks heat. Check whether another machine is blowing hot air directly into the intake.
n12|Before updating a shop’s network, Sam saves the working settings and records the change. A list of device names helps find the right box but cannot recreate its settings.|The update breaks checkout. Which record can restore the old settings?|The copy saved just before the update|The list of device names|An inventory says what exists. A backup records how it was set up. Check the copy works and verify checkout after restoring.
n13|At noon the office usually uses most of its connection. Overnight the same link is almost idle.|A graph jumps to 75% at lunch. What would make that figure meaningful?|Compare it with previous lunches|Compare it only with midnight|Normal demand changes through the day. A matching comparison helps you spot a real change before guessing the cause.
n14|A shop saves orders every ten minutes. The last copy is from 12:00. A fault at 12:07 stops sales until 12:37.|How much recent work might be missing from that copy?|Seven minutes|Thirty minutes|Seven minutes is the gap before the fault. Thirty minutes is the time service was down. Losing work and waiting for recovery are different problems.
n15|A guest joins Wi-Fi. DHCP lends the phone an address. DNS looks up the shop’s address by name. A time service keeps its clock accurate.|The phone has a valid address. A test server responds by number but its name cannot be found. Which job should you test?|Looking up names|Lending the phone an address|The number test shows the route works. Try the same name through the phone’s name lookup service to narrow the fault.
n16|A work tunnel protects messages between your laptop and the office. With a split tunnel, only selected trips go through the office.|Your work files go through the office while a film goes straight through your home connection. Is the film using that office tunnel?|No, it takes the home route|Yes, the tunnel covers every app|Routing decides which trips enter the tunnel. A full tunnel would normally send both through the office.
n17|A reader signs in to a reporting tool. The tool checks separate permissions for viewing, editing and deleting reports.|You signed in and can read the report but cannot edit it. What is the likely missing piece?|Permission to edit|Proof that the password works|Signing in already succeeded. Check the permission for this report before changing the password.
n18|A network flood can keep thousands of people from reaching a site. Support has received one report of a failed connection.|The site works for everyone except one household. Does that prove a coordinated flood?|No, check the household’s path first|Yes, any failed visit proves a flood|One symptom can have many causes. Look for unusual volume from many sources and a wider service impact before calling it a distributed attack.
n19|The entrance rules say “deny all visitors” followed by “allow visitors with passes”. Staff stop at the first match, just as a first-match firewall does.|You have a pass. What happens under those rules?|You are turned away|The more specific rule wins|This guard stops on the first match. Put a permitted exception before the general refusal. This differs from choosing the most specific network route.
n20|A customer says checkout is slow. Ask when it started, who else is affected and which step stalls. Then test one possible cause at a time.|A known working cable makes no difference. What did you learn?|The cable is less likely to be the cause|The server must be broken|Ruling out one cause does not prove another. Compare a second device on the same network to decide what to test next.
n21|A switch can send power along the same cable as data. Imagine a 60 watt shared allowance with three cameras each using 18 watts.|Can it supply another 12 watt camera at full demand?|No, only 6 watts remain|Yes, there is a spare socket|Three times 18 is 54. There are 6 watts left. Physical sockets and available power are separate limits.
n22|Your laptop knows the local printer directly. To reach a different network it sends messages to a router called its default gateway.|Printing works, but every outside address fails on this laptop alone. What would you check?|The saved gateway address|The printer driver|The printer uses a local path. Compare the laptop’s gateway with a working neighbour before changing shared equipment.
n23|Speech arrives as small pieces. A steady delay makes you wait, but uneven gaps make the audio break up. This variation is called jitter.|Both calls average 50 ms. One always takes 50 ms. The other alternates 10 and 90 ms. Which has more jitter?|The alternating call|Both are identical|An average hides the swings. The receiver has to absorb changing delays or risk gaps in playback.
n24|A technician needs to trace a printer connection to the switch port at the far end of a cable.|You know the printer’s hardware address. Which evidence tells you where the switch last saw it?|The switch’s address-to-socket table|A list of website names|A switch learns a device’s hardware address from arriving messages. Its MAC address table links that address to a port.`.split('\n').map(s=>{const [key,...parts]=s.split('|');return [key,parts]}))
for(const row of `l0|Your phone wants a menu from a café website. It knows the café name but has no saved address.|Which job can happen before the phone contacts the café server?|Look up the name|Download the menu|A lookup finds the destination. Only then can the phone connect and ask for the menu.
l1|You divide 256 address numbers into four equal groups. Each group has 64 numbers starting at 0, 64, 128 or 192.|Where does number 130 belong?|The group starting at 128|The group starting at 64|The second group ends at 127. Count from zero and include both ends.
l2|A delivery sign sends all town traffic north, with a separate route east for Oak Street.|A parcel is for Oak Street. Which route is more precise?|East|North|The smaller matching area tells you more. In a routing table a longer matching prefix describes a smaller area.
l3|The school uses red labels for staff traffic and blue for students. The link carries both groups but the receiving switch accepts only blue.|Which group gets through?|Students|Both groups|Sharing the cable is only half the job. Both ends must accept the group’s label.
l4|A Wi-Fi channel is a shared space for talking. Nearby rooms can hear each other through thin walls.|Would putting nearby busy radios on the same channel give each one all the airtime?|No, they take turns|Yes, each has its own name|Different Wi-Fi names still use the same radio space. Check which channels overlap.
l5|The shop can tolerate 20 minutes offline and losing up to 5 minutes of orders. A trial restores service in 15 minutes using a 12-minute-old copy from before the fault.|Which target was missed?|Keeping recent orders|Getting back online in time|15 is below 20. The copy is 12 minutes behind the fault, more than the allowed 5.
l6|A firewall checks the source, destination and service before allowing a connection.|A rule permits web visits. Does it necessarily allow remote administration?|No, those are different services|Yes, both use the same building|The destination can be the same while the requested service differs. Limit access to the intended service.
l7|A colleague cannot reach one page. You can compare their experience with someone on the same team.|What narrows the search with the least disruption?|Try the same page from a second device|Restart every shared service|One comparison separates a local problem from a wider one while keeping the evidence intact.
l8|A power supply offers 90 watts. Four phones each reserve 15 watts.|Can a camera reserving 25 watts fit within that total?|Yes, 30 watts remain before adding it|No, four phones use the whole supply|90 minus 60 leaves 30. Check the individual socket can also supply 25 watts.
l9|Secure websites usually use port 443. An administrator can configure the same service on a different port.|Someone uses a different counter for a secure website. Does the number alone prove it is safe?|No, check the actual secure connection|Yes, any high number means safe|Port numbers help you find a service. The connection and identity checks tell you about protection.
e0|Akamai’s edge server can reuse a saved image or request the file from the shop’s own server, the origin.|The edge already holds a fresh public picture it may reuse. Who needs to send it to you?|The edge alone|The origin on every visit|A cache hit means the nearby copy can answer. Personal orders take a different path because sharing the answer would be unsafe.
e1|In shop.example.com, com is the top-level domain. A CNAME can point shop.example.com to a separate edge hostname.|The shop points to an edge name. The number behind that edge name changes. Must you rewrite the sign?|No, the target name is unchanged|Yes, a CNAME stores the old number|An A record holds an IPv4 number. A CNAME points to another name, whose address can change. Existing saved answers can linger until their timer expires.
e2|The browser checks the name, dates and chain of trust on the edge certificate. The edge can open another protected connection to the shop.|The browser trusts the edge. Does that prove the shop’s own certificate passed the second check?|No, each connection has its own checks|Yes, trust carries across both|The first check covers your trip to the edge. The edge is a new caller when it connects to the shop.
e3|An edge saves a public menu at noon. It can reuse that copy for five minutes without asking the shop. That lifetime is called TTL.|The shop edits the menu at 12:01. Could a visitor still see the earlier price at 12:03?|Yes, the saved menu is still fresh by its timer|No, an edit always removes every copy|A timer measures age, not whether the original changed. Once stale, the edge may check for changes before downloading a replacement.
e4|A rehearsal site shows tomorrow’s banner while the live shop still shows today’s.|What confirms the public release?|Check the live site and active version|Check only the rehearsal link|A good rehearsal proves the candidate can work there. The live network has its own release step.
e5|The customer’s browser shows HTTP 403. The edge and the application can both refuse a request.|Which clue can locate the refusal?|The same request’s decision record|A different successful visit|Match the request number at each step. An unrelated success cannot explain this refusal.
r0|A DNS resolver has saved an answer saying the shop’s name does not exist.|A listing is added. Could yesterday’s failed lookup still matter while its timer runs?|Yes, a failed lookup can be saved|No, only numbers can be saved|Compare the visitor’s remembered answer with the source directory and check the remaining time.
r1|Two offices look up the same shop. One resolver has a new address and the other still holds yesterday’s answer.|Could they reach different places using the same name?|Yes, compare both saved addresses|No, a name always means one number|A name can lead to different addresses. Check the answer each visitor actually used.
r2|The certificate lists *.example.com. That covers a name such as tea.example.com.|Does it also cover hot.tea.example.com?|No, there are two extra parts|Yes, the star covers any depth|A wildcard here replaces one complete part only. Count the parts separated by dots.
r3|A courier collects a photo from a warehouse and hands it to you. You trust the courier, but the warehouse still has to prove its identity to them.|Could the collection fail after your connection succeeded?|Yes, the second trip can fail|No, one successful trip covers both|Look at which connection reported the error. A working browser connection cannot answer for the trip upstream.
r4|A café stores large and small orders under the customer’s first name alone.|Two customers called Sam order different sizes. What would prevent confusion?|Include the size in the label|Keep the same labels for longer|If size changes the answer, size belongs in the lookup label. That label is the cache key.
r5|Several gates can stop a parcel. Each records its tracking number and its decision.|What links two records to the same parcel most reliably?|An identical unique tracking number|Being in the same minute|Busy gates handle many parcels every minute. Match the request ID and look for the gate that actually stopped it.
r6|A security guard can write down a concern and still let someone through.|Does an entry saying “observed” prove the guard refused access?|No, look for the action taken|Yes, any note means refused|A matching rule and an enforced refusal are different events. Follow the same request to the next stop.
r7|The bakery tests a new price on a practice till. The counter downstairs still uses yesterday’s settings.|Where should you check before changing the price again?|The version active on the real till|The practice receipt alone|A saved change, a tested change and a live change can be three different versions.
s0|A customer reports a refused payment. The edge and the payment service each record the requests they handle.|What connects the decision to this exact payment?|Its unique request number|Any refusal around the same time|Line up the records for the same trip and check whether the shop received it.
s1|The shop has published a new address. A visitor’s DNS resolver may still hold the old one.|Which comparison would reveal that?|The visitor’s answer and the current directory entry|Two copies of the homepage|First establish where the visitor was sent. A page from another destination can look fine.
s2|A browser connects securely to the edge. The edge opens a second secure connection to the shop.|Where should you look if only the second conversation fails?|The shop connection’s identity check|Only the browser’s padlock|The edge checks the name and identity of its own destination separately.
s3|The edge can share a public poster with everyone. Two customers receiving the same private receipt would be a serious fault.|Which test exposes a mix-up safely?|Compare two made-up customers’ receipts|Open one public poster twice|Test both orders of arrival using fictional accounts. The first response must never become someone else’s receipt.
s4|A work connection can make a login appear to come from the company office even while the user is at home.|Does a distant map pin prove account misuse?|No, compare device and sign-in evidence|Yes, a pin proves a person’s location|A network address often locates an exit point. Check independent evidence and ask the person through a trusted route.
s5|A sign-in prompt on your phone asks you to let a session continue.|A prompt appears when you did not try to log in. What is the safe response?|Decline it and report the unexpected prompt|Approve to find out who asked|Approval can let another person in. The support team can check related sessions and records.
s6|A contractor still has access to the delivery reports a week after the project ends.|What decides whether that pass should stay?|The current job and approved need|Whether it has ever been used|Permission should follow present duties. Check the owner and any activity before closing the case.
s7|A dashboard shows no warnings. The device feeding it last reported three hours ago.|Can you conclude everything is fine?|No, check that reports are arriving|Yes, the count is zero|Silence can mean a quiet system or a missing feed. A fresh test event distinguishes them.
s8|An isolated laptop can still report to the support team through an allowed management connection.|Does a support message alone prove isolation failed?|No, check which connections are permitted|Yes, no message can ever pass|Compare actual traffic with the intended isolation policy. A management exception may be deliberate.
s9|The team named a workspace “live”. Its latest deployment went to staging.|Which evidence shows who received the change?|The network and version in the release record|The folder name|Labels are chosen by people. The activation record tells you where that version was used.
s10|A Terraform report hides a secret on screen. The saved plan may still contain the value.|What should you check before sharing that file?|Who can read it and what it contains|Only whether the printout hides the value|Hiding a value on screen does not remove it from a saved file. Treat working files as private.
s11|Most shoppers are fine after an update. A small group using the new version cannot pay.|Which view will reveal the difference?|Compare checkout results by version|Look only at total home page visits|Overall averages can hide a small affected group. Compare the same action before and after the change.`.split('\n')){const [key,...parts]=row.split('|');filmChecks[key]=parts}
for(const row of `t0|Terraform compares the total number of services you specify with the ones it manages.|You describe three shops. Two matching shops are already managed. What should a clean plan propose?|Create one more|Create three more|Three is the target total. Terraform works out the difference. Read the plan to check it recognised the existing two.
t1|A provider translates Terraform operations into calls to the service. State records which objects belong to your configuration.|The translator is installed. Has that alone created a shop?|No, it only prepares communication|Yes, installation builds the shop|An installed tool can speak to the service. You still need a description of the change and an approved action.
t2|You write a shopping list, get a quote, then place the order. In Terraform the quote is a plan. Applying it is the step that requests changes.|The quote says a shop will be removed. When is the best time to question it?|Before applying|After applying|A plan is a chance to catch an unwanted change. Inspect why removal is proposed and revise the files before proceeding.
t3|The input variable holds a time in minutes. The expression multiplies that number by 60 to get seconds.|The input goes from 2 to 5 minutes. What does the calculation produce now?|300 seconds|120 seconds|The formula stays the same. The new input changes the result, so you can reuse one recipe for many sites.
t4|A module is a reusable set of instructions. Think of a bakery that takes a flavour as input and hands back a labelled cake as output.|Two shops need different flavours. Must you copy the whole recipe?|No, use it twice with different inputs|Yes, a recipe can only make one cake|Each call gets its own inputs and tracked objects. Fixing the shared recipe can then benefit both shops.
t5|Terraform records which objects it manages in state. A lock gives one run at a time permission to write to that record.|Two teammates want to update the same notebook. What should the second do?|Check the first run and wait|Remove the sign immediately|Two writers could overwrite each other. A lock protects the record while an update is in progress.
t6|An existing shop sign was installed before anyone started keeping records. You want Terraform to manage that exact sign.|Do you order a second sign?|No, record the existing one and compare settings|Yes, always rebuild to take control|Import connects a real object to its address in your files. Inspect the next plan for differences before making changes.
t7|The team has separate workspaces for testing and production, each with its own settings and state.|The rehearsal change passes. Does that automatically approve the live change?|No, check the live work area too|Yes, both belong to the same team|Each workspace has its own settings and state. The same files can propose different changes in each.
b1|A command line is a way to give a tool written instructions. This practice window simulates changing a picture’s lifetime from one minute to five.|Which result would you expect after applying and checking the new setting?|300 seconds and no further change needed|60 seconds and the same change still pending|Five minutes is 300 seconds. Compare the result with the goal and run another preview to check they agree.
b2|HCL is the writing style Terraform reads. A map pairs labels with values, like shop names with their opening hours.|Only the Leeds entry changes. Do the London hours also have to change?|No, each label can have its own value|Yes, a map has one shared value|The same instructions read each named entry. A stable name helps Terraform track which item changed.
b3|A module defines what to create. Its provider configuration controls which account it uses.|The recipe is correct but the wrong account is selected. Is it safe to continue?|No, check which provider is connected|Yes, the recipe decides the account|A valid recipe can still be sent to the wrong place. Check both the settings and the connection to the module.
b4|Your file says five minutes. The service now says one minute because someone changed it by hand.|What should you find out first?|Which setting is intended and why it changed|How fast you can overwrite the service|Compare the file, recorded state and live setting. An emergency change may be intentional.
b5|You want to take over a shop that already exists. Import tells Terraform which real shop matches your local description.|The next preview proposes replacing that shop. Should you accept it automatically?|No, compare the description with the shop|Yes, import always requires replacement|Import establishes a link. Differences in the written settings can still cause a disruptive plan.
b6|An online workspace lets the team inspect the same change together. A rule can stop changes that exceed an agreed limit.|A review run produces a plan. Has that alone updated the live service?|No, the plan describes possible changes|Yes, any online run changes the service|A preview can run without permission to carry out a change. Check the run’s purpose and final status.
b7|A colleague is reviewing a proposed edit. They have permission to inspect the effects before anyone changes the service.|A teammate asks to preview a change without making it. Which job fits?|Plan|Apply|Plan shows the expected difference. Apply asks the service to make it. Use the action in the question to rule out the wrong job.
b8|A Delivery Manager workspace groups a shop’s environments, hostname sets and rules.|Is creating the folder enough to send customers to the new setup?|No, the pieces still need connecting and activating|Yes, the folder directs visitors|A container organises the work. Name mapping and active versions decide what actually serves visitors.
b9|One file creates a folder. Another instruction needs the name that creation returns. A direct reference tells Terraform about that link.|Does typing the same name twice tell Terraform which must be created first?|No, reference the first result|Yes, identical text guarantees order|A repeated word is just text. A reference makes one instruction depend on the result of another.
b10|An API accepts a job and returns a tracking number. You can use it to look up the job’s status.|Does the tracking number prove delivery is complete?|No, check the final status|Yes, accepted means finished|A service can accept work and process it later. Follow the job until it finishes and check the result.
b11|A shop wants to share public images and keep receipts private. A rule describes which requests it applies to and what to do.|Which pair best tests whether the policy separates the two?|One public image and one private receipt|Two copies of the same public image|Check the case the rule should cover and a case it must leave alone. A public success tells you little about privacy.
b12|A test route sends a visit to a rehearsal server while the browser still asks for the real shop name.|Why keep that name during the test?|It affects the certificate and shop selected|It only changes the colour of the page|One server can host several shops. Changing the requested name can test a different identity or set of rules.
b13|In this fictional history, each visit has a request and a reply. Burp Suite shows the two together, like a question and its answer.|Two entries share a time. What helps you identify the right reply?|The matching history entry and requested path|The size of the window|Look at what was asked for, then read its paired reply. A nearby line may belong to a separate request.
b14|Regression testing checks that a change has not broken something that worked before. Keep a known result for comparison.|You changed the banner. What else is worth testing?|A previously working checkout|Only the new banner colour|A change in a shared part of a shop can affect unrelated pages. Compare the same actions on both versions.
b15|A tool reports a possible checkout fault. The team needs to decide whether the report justifies changing the configuration.|What makes the report convincing?|Evidence showing the expected and actual behaviour|A confident description alone|Check the claim against the supplied records. If the evidence is incomplete, say what is still unknown.
b16|A release rehearsal includes a way back to the last working version. Before starting, decide how to recognise success and failure.|The new shop loads, but customers cannot pay. Has the release passed?|No, an essential journey failed|Yes, a page appeared|A useful test checks the customer’s goal. Follow the agreed recovery plan and verify checkout again.
d0|The local provider name is dm. Its source identifies the plug-in that translates Terraform actions into Delivery Manager requests.|Does the nickname alone tell Terraform where to get the translator?|No, it needs the provider source|Yes, any nickname downloads the right tool|The source identifies the package. The local name is how this folder refers to it.
d1|A workspace groups the delivery settings a team manages for its shop.|Does creating a folder publish its contents to customers?|No, it organises the work|Yes, it switches public traffic|You need the workspace before adding its parts. It is not a release by itself.
d2|The environment and hostname set each use the workspace name. Neither uses a value from the other.|Once the workspace exists, can two independent parts be prepared side by side?|Yes, if neither needs the other’s result|No, the file order forces them to wait|Dependencies decide what must wait. A shared starting point does not force one child to wait for its sibling.
d3|A public picture can stay fresh for five minutes. You save that rule as a numbered draft.|Does saving a new rule alone change the picture visitors receive?|No, it still needs to be used in a release|Yes, saving is the last step|A version records a choice. Check which version the active setup actually uses.
d4|An environment version is a snapshot of a particular setup. It can refer to a specific numbered set of rules.|A newer rule is saved elsewhere. Does the old snapshot automatically point to it?|No, check the version it references|Yes, newest is always selected|A fixed reference makes the setup repeatable. Inspect which rule number is included before promotion.
d5|The shop has an address customers type and settings for serving those visitors. A hostname mapping connects the name to its destination in the delivery setup.|Two shop names reach the same server. Could they still show different shops?|Yes, the requested name can select a different setup|No, one server always means one shop|A server can handle several names. The public address lookup and the rule for handling a name do different jobs.
d6|The team has asked Akamai to activate two versions on staging so it can test them before production.|The test says the release request was accepted. Is it time to assume staging is ready?|No, wait for completion and test the result|Yes, accepted means active|A queued change can still fail. Confirm the version on the intended network and run a sample visit.
d7|An approved edit changes the live workspace description. Terraform’s state records the object, while the configuration says what the team wants.|If you update only the notebook, could the old file still propose reversing that edit later?|Yes, update the intended description too|No, the file rewrites itself|Refreshing the record does not rewrite the desired settings. Agree the intended change and review a new preview.
d8|You tested a particular pair of versions together. A newer untested one arrives just before launch.|Which pair has evidence that it works together?|The pair you actually tested|Whatever is newest|Use the reviewed pair, verify the live customer journey and keep the known working pair available for recovery.`.split('\n')){const [key,...parts]=row.split('|');filmChecks[key]=parts}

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
