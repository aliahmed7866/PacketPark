// Keyed to the stable activity identifiers used by Trail. Correct choice is shuffled on screen.
const examples=Object.fromEntries(`n0|You send a photo. Your app chooses how to write it, your phone splits it into numbered pieces and the radio carries them. The receiver works backwards. The seven OSI layers are a checklist of these jobs.|Every piece arrives, but the app reads the letters in the wrong alphabet. Which job needs attention?|Reading the format|Carrying the radio signal|The delivery worked. Interpreting the bytes is the presentation layer’s job in this model. A stronger signal would deliver the same unreadable message.
n1|Your café has one cable. A wireless access point lets phones join. A switch connects local devices and a router takes traffic to other networks.|The internet line breaks. Can a phone still print to a printer on the same local network, with local access allowed?|Yes, they still have a local path|No, all traffic needs the internet|The message stays inside the café. A cloud printing service would change the answer because it needs a path outside.
n2|Renting a virtual computer is like renting an empty kitchen. The owner maintains the building. You choose the equipment and keep it clean.|You switch to a finished online ordering app. Who now updates the computer system underneath it?|The app provider|The person placing orders|Buying a finished service moves that maintenance job to the provider. You still manage who can use your account.
n3|An internet address gets a message to a computer. A port number directs it to a service, like an extension at a hotel. A protocol is the agreed way to talk.|The right hotel answers but you reach the kitchen instead of reception. What should you check first?|The extension number|The street address|You reached the building. Likewise, a computer can be reachable while the service on the requested port is wrong or unavailable.
n4|Copper carries electrical signals and fibre carries light. Both have limits. A lead that works inside one cupboard might fail between buildings.|Two offices are 3 km apart. Would ordinary 100 m network cable carry the signal in one run?|No, choose fibre and ends rated for the distance|Yes, if both computers are fast|Faster computers cannot restore a signal that fades along the cable. Match the cable and the devices at both ends to the distance.
n5|Four shops each have a direct road to every other shop. Each pair shares one road, so there are six roads. This is a full mesh.|A fifth shop joins. How many new roads preserve that pattern?|Four|One|The newcomer needs a direct road to each existing shop. One road would give access through a neighbour, but the paths would no longer all be direct.
n6|Imagine 32 numbered homes. An IPv4 address has 32 switches called bits. /27 fixes 27 of them for the street. The 5 left can each be on or off, giving 2 × 2 × 2 × 2 × 2 = 32 numbers. Reserve the first and last, leaving 30 for devices.|You have 30 laptops and one router needing addresses. Will /27 fit?|No, 31 devices need a larger block|Yes, there are 32 numbers|Count the router too. Moving to /26 frees one more bit, doubling the block to 64 with 62 ordinary device addresses.
n7|A shop has a saved recipe for its network. Someone changes a setting directly on a device. The shop still works, but its saved recipe now tells a different story.|If the shop rebuilds from that old recipe, will the manual change automatically come back?|No, it was never written down|Yes, because it worked yesterday|This gap is called drift. Compare the running setup with the recipe and agree which version you want before rebuilding.
n8|A parcel depot has a general sign for London and a more specific sign for your street. A router also uses the most specific matching direction.|The general sign is listed first. Which direction wins for your street?|The street sign|The first sign in the list|A router checks how much of the destination matches each installed route. A default route is a last resort for destinations with no closer match.
n9|A school uses the same switches for pupils and teachers. Each group has a numbered virtual network, a VLAN. The cable between switches carries labels for both groups.|Only teachers lose access across that cable. Is a completely unplugged cable likely?|No, check which group labels are allowed|Yes, replace the shared cable first|Pupil traffic still crosses. A missing teacher label at either end explains why only one group fails.
n10|Two nearby Wi-Fi radios sharing a channel take turns, like people using a walkie-talkie. Waiting can slow both even with full signal bars.|An empty, non-overlapping channel is available. What could reduce the wait?|Move one radio to that channel|Turn up both radios on the busy channel|Louder voices still need to take turns. Separating the conversations frees airtime when the channels do not overlap.
n11|A switch in an office cupboard needs electricity and cool air. A battery backup can bridge a short power cut, but it cannot cool a blocked air intake.|The power is steady and the switch is getting hotter each minute. What do you inspect first?|Air vents and exhaust direction|Battery run time|The symptom tracks heat. Check whether another machine is blowing hot air directly into the intake.
n12|Before updating a shop’s network, Sam saves the working settings and records the change. A list of device names helps find the right box but cannot recreate its settings.|The update breaks checkout. Which record can restore the old settings?|The copy saved just before the update|The list of device names|An inventory says what exists. A backup records how it was set up. Check the copy works and verify checkout after restoring.
n13|Twenty people waiting for lunch is normal at noon and surprising at midnight. A baseline is a picture of what is usual for that place and time.|A graph jumps to 75% at lunch. What would make that figure meaningful?|Compare it with previous lunches|Compare it only with midnight|Normal demand changes through the day. A matching comparison helps you spot a real change before guessing the cause.
n14|A shop saves orders every ten minutes. The last copy is from 12:00. A fault at 12:07 stops sales until 12:37.|How much recent work might be missing from that copy?|Seven minutes|Thirty minutes|Seven minutes is the gap before the fault. Thirty minutes is the time service was down. Losing work and waiting for recovery are different problems.
n15|A guest joins Wi-Fi. DHCP lends the phone an address. DNS looks up the shop’s address by name. A time service keeps its clock accurate.|The phone has a valid address. A test server responds by number but its name cannot be found. Which job should you test?|Looking up names|Lending the phone an address|The number test shows the route works. Try the same name through the phone’s name lookup service to narrow the fault.
n16|A work tunnel protects messages between your laptop and the office. With a split tunnel, only selected trips go through the office.|Your work files go through the office while a film goes straight through your home connection. Is the film using that office tunnel?|No, it takes the home route|Yes, the tunnel covers every app|Routing decides which trips enter the tunnel. A full tunnel would normally send both through the office.
n17|A museum checks your ticket at the entrance. Staff need an extra pass to open a display case. Proving who you are and deciding what you may do are separate jobs.|You signed in and can read the report but cannot edit it. What is the likely missing piece?|Permission to edit|Proof that the password works|Signing in already succeeded. Check the permission for this report before changing the password.
n18|One visitor cannot reach a shop. In another incident a huge crowd from many different places overwhelms the entrance. Scale changes what you investigate.|The site works for everyone except one household. Does that prove a coordinated flood?|No, check the household’s path first|Yes, any failed visit proves a flood|One symptom can have many causes. Look for unusual volume from many sources and a wider service impact before calling it a distributed attack.
n19|A guard reads a list from the top and stops at the first matching rule. First is “deny all visitors”. Below is “allow visitors with passes”.|You have a pass. What happens under those rules?|You are turned away|The more specific rule wins|This guard stops on the first match. Put a permitted exception before the general refusal. This differs from choosing the most specific network route.
n20|A customer says checkout is slow. Ask when it started, who else is affected and which step stalls. Then test one possible cause at a time.|A known working cable makes no difference. What did you learn?|The cable is less likely to be the cause|The server must be broken|Ruling out one cause does not prove another. Compare a second device on the same network to decide what to test next.
n21|A switch can send power along the same cable as data. Imagine a 60 watt shared allowance with three cameras each using 18 watts.|Can it supply another 12 watt camera at full demand?|No, only 6 watts remain|Yes, there is a spare socket|Three times 18 is 54. There are 6 watts left. Physical sockets and available power are separate limits.
n22|Your laptop knows the local printer directly. To reach a different network it sends messages to a router called its default gateway.|Printing works, but every outside address fails on this laptop alone. What would you check?|The saved gateway address|The printer driver|The printer uses a local path. Compare the laptop’s gateway with a working neighbour before changing shared equipment.
n23|Speech arrives as small pieces. A steady delay makes you wait, but uneven gaps make the audio break up. This variation is called jitter.|Both calls average 50 ms. One always takes 50 ms. The other alternates 10 and 90 ms. Which has more jitter?|The alternating call|Both are identical|An average hides the swings. The receiver has to absorb changing delays or risk gaps in playback.
n24|A repair kit contains a name lookup tool, a route tracing tool and a physical cable finder. Choose the one that answers your exact question.|You know the printer’s hardware address. Which evidence tells you where the switch last saw it?|The switch’s address-to-socket table|A list of website names|A switch learns a device’s hardware address from arriving messages. Its MAC address table links that address to a port.`.split('\n').map(s=>{const [key,...parts]=s.split('|');return [key,parts]}))
for(const row of `l0|Your phone wants a menu from a café website. It knows the café name but has no saved address.|Which job can happen before the phone contacts the café server?|Look up the name|Download the menu|A lookup finds the destination. Only then can the phone connect and ask for the menu.
l1|You divide 256 address numbers into four equal groups. Each group has 64 numbers starting at 0, 64, 128 or 192.|Where does number 130 belong?|The group starting at 128|The group starting at 64|The second group ends at 127. Count from zero and include both ends.
l2|A delivery sign sends all town traffic north, with a separate route east for Oak Street.|A parcel is for Oak Street. Which route is more precise?|East|North|The smaller matching area tells you more. In a routing table a longer matching prefix describes a smaller area.
l3|Think of a cable between two schools carrying coloured envelopes. Red is staff and blue is students. A receiving switch accepts only blue.|Which group gets through?|Students|Both groups|Sharing the cable is only half the job. Both ends must accept the group’s label.
l4|A Wi-Fi channel is a shared space for talking. Nearby rooms can hear each other through thin walls.|Would putting nearby busy radios on the same channel give each one all the airtime?|No, they take turns|Yes, each has its own name|Different Wi-Fi names still use the same radio space. Check which channels overlap.
l5|The shop can tolerate 20 minutes offline and losing up to 5 minutes of orders. A trial restores service in 15 minutes using a 12-minute-old copy from before the fault.|Which target was missed?|Keeping recent orders|Getting back online in time|15 is below 20. The copy is 12 minutes behind the fault, more than the allowed 5.
l6|A door guard checks who is asking, which room they want and what they want to do. A firewall checks similar details about a connection.|A rule permits web visits. Does it necessarily allow remote administration?|No, those are different services|Yes, both use the same building|The destination can be the same while the requested service differs. Limit access to the intended service.
l7|A colleague cannot reach one page. You can compare their experience with someone on the same team.|What narrows the search with the least disruption?|Try the same page from a second device|Restart every shared service|One comparison separates a local problem from a wider one while keeping the evidence intact.
l8|A power supply offers 90 watts. Four phones each reserve 15 watts.|Can a camera reserving 25 watts fit within that total?|Yes, 30 watts remain before adding it|No, four phones use the whole supply|90 minus 60 leaves 30. Check the individual socket can also supply 25 watts.
l9|A port is like a numbered counter. Different services have usual counters, but an administrator can move them.|Someone uses a different counter for a secure website. Does the number alone prove it is safe?|No, check the actual secure connection|Yes, any high number means safe|Port numbers help you find a service. The connection and identity checks tell you about protection.
e0|You ask a local bookshop for a book. They can hand you a fresh copy or fetch it from the publisher. Akamai’s nearby server is called the edge. The shop’s main server is the origin.|The edge already holds a fresh public picture it may reuse. Who needs to send it to you?|The edge alone|The origin on every visit|A cache hit means the nearby copy can answer. Personal orders take a different path because sharing the answer would be unsafe.
e1|In shop.example.com, com is the ending, example.com is the registered name in this example and shop is a name beneath it. A CNAME is a sign pointing to another name.|The shop points to an edge name. The number behind that edge name changes. Must you rewrite the sign?|No, the target name is unchanged|Yes, a CNAME stores the old number|An A record holds an IPv4 number. A CNAME points to another name, whose address can change. Existing saved answers can linger until their timer expires.
e2|A website certificate works like an ID listing the names it covers. Your browser checks the requested name, dates and who vouched for it. Akamai can make a separate protected connection to the shop.|The browser trusts the edge. Does that prove the shop’s own certificate passed the second check?|No, each connection has its own checks|Yes, trust carries across both|The first check covers your trip to the edge. The edge is a new caller when it connects to the shop.
e3|An edge saves a public menu at noon. It can reuse that copy for five minutes without asking the shop. That lifetime is called TTL.|The shop edits the menu at 12:01. Could a visitor still see the earlier price at 12:03?|Yes, the saved menu is still fresh by its timer|No, an edit always removes every copy|A timer measures age, not whether the original changed. Once stale, the edge may check for changes before downloading a replacement.
e4|A rehearsal site shows tomorrow’s banner while the live shop still shows today’s.|What confirms the public release?|Check the live site and active version|Check only the rehearsal link|A good rehearsal proves the candidate can work there. The live network has its own release step.
e5|A website says 403, meaning the request was refused. More than one place can say no.|Which clue can locate the refusal?|The same request’s decision record|A different successful visit|Match the request number at each step. An unrelated success cannot explain this refusal.
r0|A directory can remember “no such shop” as well as an address.|A listing is added. Could yesterday’s failed lookup still matter while its timer runs?|Yes, a failed lookup can be saved|No, only numbers can be saved|Compare the visitor’s remembered answer with the source directory and check the remaining time.
r1|Two friends use different address books. One refreshed its entries this morning. The other still holds yesterday’s list.|Could they reach different places using the same name?|Yes, compare both saved addresses|No, a name always means one number|A name can lead to different addresses. Check the answer each visitor actually used.
r2|A pass for *.example.com covers one name in place of the star, such as tea.example.com.|Does it also cover hot.tea.example.com?|No, there are two extra parts|Yes, the star covers any depth|A wildcard here replaces one complete part only. Count the parts separated by dots.
r3|A courier collects a photo from a warehouse and hands it to you. You trust the courier, but the warehouse still has to prove its identity to them.|Could the collection fail after your connection succeeded?|Yes, the second trip can fail|No, one successful trip covers both|Look at which connection reported the error. A working browser connection cannot answer for the trip upstream.
r4|A café stores large and small orders under the customer’s first name alone.|Two customers called Sam order different sizes. What would prevent confusion?|Include the size in the label|Keep the same labels for longer|If size changes the answer, size belongs in the lookup label. That label is the cache key.
r5|Several gates can stop a parcel. Each records its tracking number and its decision.|What links two records to the same parcel most reliably?|An identical unique tracking number|Being in the same minute|Busy gates handle many parcels every minute. Match the request ID and look for the gate that actually stopped it.
r6|A security guard can write down a concern and still let someone through.|Does an entry saying “observed” prove the guard refused access?|No, look for the action taken|Yes, any note means refused|A matching rule and an enforced refusal are different events. Follow the same request to the next stop.
r7|The bakery tests a new price on a practice till. The counter downstairs still uses yesterday’s settings.|Where should you check before changing the price again?|The version active on the real till|The practice receipt alone|A saved change, a tested change and a live change can be three different versions.
s0|A payment can be refused by the front desk or the shop behind it.|What connects the decision to this exact payment?|Its unique request number|Any refusal around the same time|Line up the records for the same trip and check whether the shop received it.
s1|An address lookup service can hold an old answer after the main directory changes.|Which comparison would reveal that?|The visitor’s answer and the current directory entry|Two copies of the homepage|First establish where the visitor was sent. A page from another destination can look fine.
s2|The visitor speaks privately to the edge. The edge then speaks privately to the shop.|Where should you look if only the second conversation fails?|The shop connection’s identity check|Only the browser’s padlock|The edge checks the name and identity of its own destination separately.
s3|A public poster is safe to photocopy for everyone. A receipt belongs to one customer.|Which test exposes a mix-up safely?|Compare two made-up customers’ receipts|Open one public poster twice|Test both orders of arrival using fictional accounts. The first response must never become someone else’s receipt.
s4|A work connection can make a login appear to come from the company office even while the user is at home.|Does a distant map pin prove account misuse?|No, compare device and sign-in evidence|Yes, a pin proves a person’s location|A network address often locates an exit point. Check independent evidence and ask the person through a trusted route.
s5|A login approval is like buzzing someone through a locked door.|A prompt appears when you did not try to log in. What is the safe response?|Decline it and report the unexpected prompt|Approve to find out who asked|Approval can let another person in. The support team can check related sessions and records.
s6|A temporary pass stays on a worker’s badge after the project ends.|What decides whether that pass should stay?|The current job and approved need|Whether it has ever been used|Permission should follow present duties. Check the owner and any activity before closing the case.
s7|A dashboard shows no warnings. The device feeding it last reported three hours ago.|Can you conclude everything is fine?|No, check that reports are arriving|Yes, the count is zero|Silence can mean a quiet system or a missing feed. A fresh test event distinguishes them.
s8|An isolated laptop can still report to the support team through an allowed management connection.|Does a support message alone prove isolation failed?|No, check which connections are permitted|Yes, no message can ever pass|Compare actual traffic with the intended isolation policy. A management exception may be deliberate.
s9|A folder called “live” contains a change that was tested only in rehearsal.|Which evidence shows who received the change?|The network and version in the release record|The folder name|Labels are chosen by people. The activation record tells you where that version was used.
s10|A printed report covers up a private value. The saved working file can still contain it.|What should you check before sharing that file?|Who can read it and what it contains|Only whether the printout hides the value|Hiding a value on screen does not remove it from a saved file. Treat working files as private.
s11|Most shoppers are fine after an update. A small group using the new version cannot pay.|Which view will reveal the difference?|Compare checkout results by version|Look only at total home page visits|Overall averages can hide a small affected group. Compare the same action before and after the change.`.split('\n')){const [key,...parts]=row.split('|');examples[key]=parts}
for(const row of `t0|Imagine setting up identical shops. Instead of remembering every click, you write down the result you want. Terraform compares that description with what exists.|You describe three shops. Two matching shops are already managed. What should a clean plan propose?|Create one more|Create three more|Three is the target total. Terraform works out the difference. Read the plan to check it recognised the existing two.
t1|Terraform is a project manager. A provider is a translator for a particular service. State is a notebook linking names in your files to real objects.|The translator is installed. Has that alone created a shop?|No, it only prepares communication|Yes, installation builds the shop|An installed tool can speak to the service. You still need a description of the change and an approved action.
t2|You write a shopping list, get a quote, then place the order. In Terraform the quote is a plan. Applying it is the step that requests changes.|The quote says a shop will be removed. When is the best time to question it?|Before applying|After applying|A plan is a chance to catch an unwanted change. Inspect why removal is proposed and revise the files before proceeding.
t3|A recipe takes a number of minutes and multiplies it by 60. A named input is a variable. The calculation is an expression.|The input goes from 2 to 5 minutes. What does the calculation produce now?|300 seconds|120 seconds|The formula stays the same. The new input changes the result, so you can reuse one recipe for many sites.
t4|A module is a reusable set of instructions. Think of a bakery that takes a flavour as input and hands back a labelled cake as output.|Two shops need different flavours. Must you copy the whole recipe?|No, use it twice with different inputs|Yes, a recipe can only make one cake|Each call gets its own inputs and tracked objects. Fixing the shared recipe can then benefit both shops.
t5|A shared notebook links the shop in your file to its real record. A lock is a temporary “someone is writing” sign.|Two teammates want to update the same notebook. What should the second do?|Check the first run and wait|Remove the sign immediately|Two writers could overwrite each other. A lock protects the record while an update is in progress.
t6|An existing shop sign was installed before anyone started keeping records. You want Terraform to manage that exact sign.|Do you order a second sign?|No, record the existing one and compare settings|Yes, always rebuild to take control|Import connects a real object to its address in your files. Inspect the next plan for differences before making changes.
t7|A team keeps rehearsal and live settings in separate work areas. A shared service can run their plans and collect approvals.|The rehearsal change passes. Does that automatically approve the live change?|No, check the live work area too|Yes, both belong to the same team|Each workspace has its own settings and state. The same files can propose different changes in each.
b1|A command line is a way to give a tool written instructions. This practice window simulates changing a picture’s lifetime from one minute to five.|Which result would you expect after applying and checking the new setting?|300 seconds and no further change needed|60 seconds and the same change still pending|Five minutes is 300 seconds. Compare the result with the goal and run another preview to check they agree.
b2|HCL is the writing style Terraform reads. A map pairs labels with values, like shop names with their opening hours.|Only the Leeds entry changes. Do the London hours also have to change?|No, each label can have its own value|Yes, a map has one shared value|The same instructions read each named entry. A stable name helps Terraform track which item changed.
b3|A reusable recipe can work in different kitchens. The provider settings choose the kitchen and the module supplies the recipe.|The recipe is correct but the wrong account is selected. Is it safe to continue?|No, check which provider is connected|Yes, the recipe decides the account|A valid recipe can still be sent to the wrong place. Check both the settings and the connection to the module.
b4|Your file says five minutes. The service now says one minute because someone changed it by hand.|What should you find out first?|Which setting is intended and why it changed|How fast you can overwrite the service|Compare the file, recorded state and live setting. An emergency change may be intentional.
b5|You want to take over a shop that already exists. Import tells Terraform which real shop matches your local description.|The next preview proposes replacing that shop. Should you accept it automatically?|No, compare the description with the shop|Yes, import always requires replacement|Import establishes a link. Differences in the written settings can still cause a disruptive plan.
b6|An online workspace lets the team inspect the same change together. A rule can stop changes that exceed an agreed limit.|A review run produces a plan. Has that alone updated the live service?|No, the plan describes possible changes|Yes, any online run changes the service|A preview can run without permission to carry out a change. Check the run’s purpose and final status.
b7|Two answers may sound familiar. Look for the word that tells you what must stay unchanged.|A teammate asks to preview a change without making it. Which job fits?|Plan|Apply|Plan shows the expected difference. Apply asks the service to make it. Use the action in the question to rule out the wrong job.
b8|Think of a workspace as a shop folder. Inside it are settings for handling visitors and lists of names that bring them there.|Is creating the folder enough to send customers to the new setup?|No, the pieces still need connecting and activating|Yes, the folder directs visitors|A container organises the work. Name mapping and active versions decide what actually serves visitors.
b9|One file creates a folder. Another instruction needs the name that creation returns. A direct reference tells Terraform about that link.|Does typing the same name twice tell Terraform which must be created first?|No, reference the first result|Yes, identical text guarantees order|A repeated word is just text. A reference makes one instruction depend on the result of another.
b10|An API is a way for programs to make requests. Imagine a parcel desk giving you a tracking number when it accepts a parcel.|Does the tracking number prove delivery is complete?|No, check the final status|Yes, accepted means finished|A service can accept work and process it later. Follow the job until it finishes and check the result.
b11|A shop wants to share public images and keep receipts private. A rule describes which requests it applies to and what to do.|Which pair best tests whether the policy separates the two?|One public image and one private receipt|Two copies of the same public image|Check the case the rule should cover and a case it must leave alone. A public success tells you little about privacy.
b12|A test route sends a visit to a rehearsal server while the browser still asks for the real shop name.|Why keep that name during the test?|It affects the certificate and shop selected|It only changes the colour of the page|One server can host several shops. Changing the requested name can test a different identity or set of rules.
b13|In this fictional history, each visit has a request and a reply. Burp Suite shows the two together, like a question and its answer.|Two entries share a time. What helps you identify the right reply?|The matching history entry and requested path|The size of the window|Look at what was asked for, then read its paired reply. A nearby line may belong to a separate request.
b14|Regression testing checks that a change has not broken something that worked before. Keep a known result for comparison.|You changed the banner. What else is worth testing?|A previously working checkout|Only the new banner colour|A change in a shared part of a shop can affect unrelated pages. Compare the same actions on both versions.
b15|An AI tool reports a possible problem. Think of it as a tip from a witness. It might be right, mistaken or missing context.|What makes the report convincing?|Evidence showing the expected and actual behaviour|A confident description alone|Check the claim against the supplied records. If the evidence is incomplete, say what is still unknown.
b16|A release rehearsal includes a way back to the last working version. Before starting, decide how to recognise success and failure.|The new shop loads, but customers cannot pay. Has the release passed?|No, an essential journey failed|Yes, a page appeared|A useful test checks the customer’s goal. Follow the agreed recovery plan and verify checkout again.
d0|Before working on the shop, give Terraform the right translator for Delivery Manager. The short label dm is the nickname in your folder.|Does the nickname alone tell Terraform where to get the translator?|No, it needs the provider source|Yes, any nickname downloads the right tool|The source identifies the package. The local name is how this folder refers to it.
d1|A workspace groups the shop’s delivery settings. Think of a labelled project folder with an owner and access rules.|Does creating a folder publish its contents to customers?|No, it organises the work|Yes, it switches public traffic|You need the workspace before adding its parts. It is not a release by itself.
d2|The shop needs a place for its behaviour rules and a list of names. Both belong to one workspace.|Once the workspace exists, can two independent parts be prepared side by side?|Yes, if neither needs the other’s result|No, the file order forces them to wait|Dependencies decide what must wait. A shared starting point does not force one child to wait for its sibling.
d3|A public picture can stay fresh for five minutes. You save that rule as a numbered draft.|Does saving a new rule alone change the picture visitors receive?|No, it still needs to be used in a release|Yes, saving is the last step|A version records a choice. Check which version the active setup actually uses.
d4|An environment version is a snapshot of a particular setup. It can refer to a specific numbered set of rules.|A newer rule is saved elsewhere. Does the old snapshot automatically point to it?|No, check the version it references|Yes, newest is always selected|A fixed reference makes the setup repeatable. Inspect which rule number is included before promotion.
d5|The shop has an address customers type and settings for serving those visitors. A hostname mapping connects the name to its destination in the delivery setup.|Two shop names reach the same server. Could they still show different shops?|Yes, the requested name can select a different setup|No, one server always means one shop|A server can handle several names. The public address lookup and the rule for handling a name do different jobs.
d6|Staging is a rehearsal network. It lets you test a candidate release before sending normal visitors to it.|The test says the release request was accepted. Is it time to assume staging is ready?|No, wait for completion and test the result|Yes, accepted means active|A queued change can still fail. Confirm the version on the intended network and run a sample visit.
d7|Someone made an approved edit outside Terraform. Your saved description and the real service now disagree.|If you update only the notebook, could the old file still propose reversing that edit later?|Yes, update the intended description too|No, the file rewrites itself|Refreshing the record does not rewrite the desired settings. Agree the intended change and review a new preview.
d8|You tested a particular pair of versions together. A newer untested one arrives just before launch.|Which pair has evidence that it works together?|The pair you actually tested|Whatever is newest|Use the reviewed pair, verify the live customer journey and keep the known working pair available for recovery.`.split('\n')){const [key,...parts]=row.split('|');examples[key]=parts}

// One short explanation for every Network+ and Terraform lesson check, in bank order.
const bites=`Presentation|Letters travel as numbers. If the sender and reader disagree about the alphabet, the letters come out wrong. Layer 6 describes that translation.
Source port|Two calls can leave one phone. A temporary number for each connection helps your computer give each reply to the right conversation. This is a layer 4 job.
Data link|A switch reads the local delivery label, called a MAC address. Layer 2 covers this short trip. Layer 3 handles the journey between networks.
Access point|Think of a wireless entrance to a wired room. A phone can join the local network without plugging in a cable.
CDN|A content delivery network puts copies of popular files near the people asking for them. A London viewer can avoid repeated trips to Sydney.
Inline IPS|An intrusion prevention system sits in the path and can stop a matching message. A detector that only watches can raise an alarm but cannot stop it there.
IaaS|Infrastructure as a service rents you computing equipment. Like renting an unfurnished flat, you look after what you install, including the operating system.
NAT gateway|Private computers can ask a shared exit to send requests on their behalf. It remembers which computer should get each reply.
Stateless ACL|An access list with no memory judges every message separately. Even a reply needs permission to come back through.
Anycast|Several sites advertise the same address. The network picks one route using its rules. That site need not be the closest on a map.
NTP|Computers ask a time service to set their clocks. The usual destination for this service is UDP port 123. Remember the job first, then learn the number.
IMAP|The mail stays on the server so your phone and laptop see the same folders. Port 993 normally starts this conversation with protection already on.
Cat 6A|For 10 gigabits a second across 100 metres, choose copper rated for both requirements. A shorter successful test does not establish the full distance.
Single-mode fibre|A thin path carries light over long distances. On a 12 km link, choose light senders and receivers that work together across that distance.
Twinax DAC|A direct attach copper cable comes with its ends fitted. It is convenient for nearby compatible sockets in one equipment rack.
Full mesh|Every pair has its own direct link. More sites mean many more cables, but a direct trip does not depend on a middle site.
Two-tier design|One layer connects users. Another collects those links and moves traffic across the site. It combines the distribution and core jobs.
East–west|This describes traffic inside a site, such as the shop asking its own database for a price. A customer entering from outside is north–south.
Address blocks|With /26, six bits are free. Double 1 six times to get 64 numbers. Reserve the group and broadcast numbers in an ordinary subnet, leaving 62.
Private IPv4|The private part of 172 runs from 172.16 through 172.31. So 172.30 fits and 172.32 falls outside. A number beginning with 172 alone is insufficient.
Choosing a size|Add 29 clients, one router and two reserved numbers. That makes 32. Five free bits give exactly 32 numbers, so the prefix is 32 minus 5, or /27.
VXLAN|Imagine putting a local envelope inside a larger addressed parcel. The outer parcel crosses routers while keeping the local message intact for the far end.
Drift|The settings in use have moved away from the saved instructions. A working device can still have drift if someone made a change by hand.
NAT64|A translator lets a device that speaks only the newer IPv6 address language reach a service using the older IPv4 language.
BGP|Different internet providers need to tell each other which destinations they can reach. BGP is the language they use to share those routes.
Longest match|A /24 describes a smaller group than a /16. If both match the destination and are installed, the /24 gives more exact directions.
PAT|Many callers use one public number. Different temporary port numbers let the shared exit return each answer to its caller.
VLAN|One physical switch can act like several separate rooms. A message shouted to everyone in one room stays in that group.
Trunk|A shared link carries several numbered groups. If just one disappears, check whether both ends allow that particular number.
Spanning tree|Copies of a message could circle forever on a loop. This feature keeps a spare route out of normal use until needed.
Wi-Fi channels|At 2.4 GHz with the usual 20 MHz width, channels 1, 6 and 11 leave space between conversations. Check local rules and nearby usage.
BSSID|A network name can be shared by several radios. The BSSID identifies a particular wireless service on one radio, like a branch ID.
Directional antenna|Pointing the signal towards the other building concentrates energy where it is needed. An all-around antenna spreads it in many directions.
IDF|A floor’s small wiring room gathers local connections before they run back to the main room. It is called an intermediate distribution frame.
Airflow|A fan needs cooler air at its intake. Feeding hot exhaust straight into another machine defeats the cooling even if every fan spins.
UPS|An uninterruptible power supply uses a battery to keep equipment going during a brief outage or until a longer-term supply starts.
IPAM|An address register shows who already has each network number. Check it before assigning a new one so two devices do not claim the same address.
End of support|A supplier can stop selling a product while still helping existing owners. The support deadline tells you when that help ends under the agreement.
Backup|The copy made immediately before a change captures the last working settings. An older copy may also undo other useful work.
SNMP trap|Instead of waiting to be asked, a device sends a message when something happens. Think of a doorbell compared with checking the door every minute.
Packet capture|A recording of individual network messages lets you see their exact order and control marks. A totals chart cannot show that sequence.
Baseline|Build a picture of normal demand for comparable times. A busy lunch rush can be expected even if the same traffic at midnight is unusual.
RPO and RTO|The recovery point objective asks how far back you can afford to lose work. The recovery time objective asks how long customers can wait for service.
Active-active|Both sites already serve customers. If one fails the other has to handle more work, so capacity matters.
Tabletop exercise|The team talks through a pretend outage and agrees who would do what. Real customer traffic stays where it is.
DHCP relay|A new device calls out for an address on its local network. A relay passes that request on to an address server across a router.
PTR|For a reverse lookup you start with a number and ask for the name. A pointer record supplies that name for either IPv4 or IPv6.
DNSSEC|A validating lookup service checks digital signatures to see whether signed directory answers came from the expected source unchanged. The lookup itself can still be visible.
Site-to-site VPN|The gateways at two offices maintain a protected path between networks, so every employee does not have to open a separate tunnel.
Split tunnel|Work messages can take the protected office route while unrelated traffic travels directly through the home provider.
Out-of-band access|A separate management path is like a side entrance. It can still work when a fault blocks the ordinary route to the device.
Integrity|A record can be readable and still be wrong. Integrity means you can trust that nobody changed it without permission.
Authorisation|Signing in proves identity. A separate permission check decides whether that person can read, edit or delete a particular item.
OT|Operational technology runs physical equipment such as factory machines. Keep guest devices separate so trouble on guest Wi-Fi cannot easily reach production.
DDoS|A distributed denial of service can overwhelm a service with traffic from many places. Check the pattern and impact before deciding why a site is busy.
DNS poisoning|A false address in a saved directory can keep sending visitors to the wrong place. Compare trusted answers and rule out an ordinary old entry.
Tailgating|One person opens a restricted door with a valid pass and another slips in without their own check. The door worked, but the identity check was skipped.
802.1X|A network socket can ask a device or user to prove identity before granting ordinary access. Plugging in the cable alone is insufficient.
First match|Some rule lists stop as soon as one rule fits. A broad refusal placed before a narrower permission can make that permission unreachable.
Screened subnet|Put the public reception desk in a separate area with limited routes to private rooms. A proxy can receive visitors without opening the whole office.
Scope|Ask who is affected, what fails and when it started. One phone failing suggests different checks from an entire office losing service.
Test a theory|Change one thing and predict the result. If a working replacement changes nothing, give other causes more weight.
Verify the outcome|A green light is useful but the customer needs the task to work. Repeat their original action, check for side effects and record the result.
Split pair|Each wire can reach the correct pin yet be twisted with the wrong partner. That lets signals leak between pairs, especially at speed.
Duplex|One end expects both sides to speak at once. The other expects turn-taking. Check that both agree on how to use the link.
PoE budget|Power over Ethernet sends electricity through network cables. Add the power needed by all devices and check the limit for each socket too.
Default gateway|Local neighbours are reached directly. For other networks, check the address of the router that should carry the message out.
DHCP pool|The address lender has run out of numbers. Existing customers may still work while new ones give themselves a temporary 169.254 address.
Allowed VLANs|A shared cable can carry many groups. If only one group fails, compare the list of permitted numbers at both ends.
Throughput|A trip through a wide road and then a narrow bridge can carry only what fits through the bridge. The slowest link sets an upper limit.
Jitter|Uneven arrival times interrupt speech even when nothing is lost. Compare the gaps between messages as well as their average delay.
Airtime|Full signal bars mean you can hear the radio. They do not mean the channel is free. Check who else is talking and how often.
nslookup|Ask the name service directly what number it returns for a name. This separates finding the destination from loading a page there.
Toner and probe|A sender puts an identifiable signal on a suitable cable. A matching probe helps find its other end among unlabelled wires.
MAC address table|A switch remembers the socket where it last heard from each device. Look up the printer’s hardware address to trace the connection.
Desired state|Write how many shops you want in total. Terraform compares that target with what it manages to work out what needs doing.
Version history|Save each change to the instructions with its reason and review the proposed effect. A screenshot alone cannot rebuild a shop.
Common workflow|A translator handles each supplier’s language. Your team can still follow the same write, preview and apply routine across suppliers.
Provider lock file|A rule says which versions are acceptable. The file .terraform.lock.hcl records the particular provider versions selected and how to check the downloads.
Provider|A plug-in knows how to ask a particular supplier about real settings. The place that stores your records has a different job.
Alias|Give two connections short labels such as east and west. The same plug-in can then use different settings for each region.
State binding|The saved record connects a local name to an actual object ID. Two real objects can have similar names, so guessing from the label is risky.
Workflow|Write the goal, prepare the folder, check the instructions, preview the change and only then ask the service to make it.
init|Prepare a folder by getting the plug-ins and shared recipes it needs. Repeat after introducing a new recipe source.
validate|Check that the instructions fit together. A recipe can make sense even if the shop supplying the ingredients is closed.
Saved plan|Use plan -out to keep the exact proposal for review and later use. Protect the saved file because it can contain private values.
apply|Using a saved plan requests its actions without another confirmation prompt. Check the plan and approval before that step.
Removal preview|plan -destroy lists what would be removed. A preview gives the team a chance to spot a mistake before deletion.
Formatting|fmt -check reports files whose layout differs from the standard. The check leaves the files alone.
Data source|Looking up a network someone else manages is like reading a directory. A data block reads information without taking ownership.
Reference|Using the workspace’s actual result in another instruction tells Terraform which thing must exist first. Matching words alone do not show that relationship.
Output|A reusable recipe returns selected results through outputs. The caller can then use a value like module.shop.hostname.
Types|A map is a list of named entries. An object groups fields within each entry. A number holds seconds and a Boolean holds yes or no.
for_each|Give each shop its own stable key. Removing one key leaves the names of the other shops unchanged.
Replacement order|create_before_destroy asks for the successor first. Both versions must be allowed to exist together while they swap.
Validation|An input rule can reject a negative lifetime at the door. A written note only tells the reader what you hoped they would enter.
Sensitive values|Covering a value on screen does not erase it from the saved record. Protect the files as well as controlling what people see.
Module source|A module is a saved recipe. Its source tells Terraform where to fetch it, like the address of a shared cookbook.
Module input|Two kitchens might both use a label called region. One still needs to pass its value to the other when ordering the recipe.
Provider mapping|Connect a shared recipe to the intended account. A providers mapping tells the child module which of the parent’s connections to use.
Module version|For a registry recipe, choose compatible releases in the module block. The provider lock file records plug-ins, a separate kind of dependency.
Local state|In the default local setup, terraform.tfstate is the notebook kept in the working folder. Keep it private and out of shared code history.
Locking|Only one writer should be editing the same record. Find out who holds the lock before deciding whether there is a problem.
Moving state|Keep a protected backup and use init -migrate-state to move the record under controlled conditions. Verify the links at the new location.
Refresh only|Review what changed outside your files. Applying a refresh-only plan updates the record of reality without asking to change the real objects.
Import|Connect an existing object to a matching description, then check the proposed differences. This avoids accidentally ordering a duplicate.
State list|terraform state list shows the names in the notebook. It cannot prove every real object is still there.
Diagnostics|TF_LOG temporarily adds detail about what Terraform is doing. Restrict the log because it can contain private information and switch it off afterwards.
Speculative plan|A team can preview what a proposed change would do without giving that run a way to apply it.
Policy|A mandatory rule can stop an unacceptable change before it takes effect. A comment alone depends on someone noticing it.
Workspaces|Keep separate sets of records and inputs for separate teams. A project can group them together without mixing their settings.
Cloud connection|Tell Terraform which online workspace to use, sign in securely and prepare the folder. The online workspace can then handle the run.`.split('\n').map(line=>line.split('|'))

const plainChecks=`Which job in the seven-layer model makes sure both devices read letters the same way?
Your laptop has two conversations with one website at once. Which numbers help it tell the replies apart?
A switch reads a device’s local hardware label. Which layer covers that short trip?
What lets a phone join a wired office network without plugging in?
The same video keeps travelling from Sydney to London. What service could keep a copy nearer London?
Which security tool sits in the path and can stop a message that matches a danger pattern?
You want to rent a computer and update its operating system yourself. Which type of cloud service is that?
Which shared exit lets private computers download updates without giving each one a public address?
Which kind of filter forgets earlier messages, so even the reply needs its own rule?
Different sites offer the same internet address. The network chooses where to send you. What is this called?
Your device asks a time server to set its clock. Which numbered port does that service usually use?
You want your inbox to match on both devices and the connection protected from the start. Which service and port fit?
Which copper cable suits 10 gigabits a second over 100 metres?
What type of connection would you choose for two buildings 12 kilometres apart?
Two compatible switches are one metre apart. Which short copper cable comes with its ends fitted?
Every shop has its own direct line to every other shop. What is this layout called?
A campus has just two equipment layers. Which two jobs share the upper one?
A shop’s website asks a database inside the same site for a price. What do we call this traffic direction?
A /26 gives you 64 numbers. How many are available for devices after keeping two aside?
Which of these numbers is set aside for use inside private networks?
A room has 29 computers and a router. What is the smallest ordinary address block that fits them all?
Which technology wraps local messages so they can cross several routed networks as if the devices shared one local network?
A router’s real settings no longer match its saved recipe after a manual change. What is this called?
Your phone speaks only IPv6. Which translator can help it reach an older IPv4-only website?
Which language do different internet providers use to share directions to networks?
Which listed route gives the most precise directions for 10.1.2.3?
A whole office shares one public address. Replies find the right computer using different port numbers. What is this called?
Which feature lets one switch keep two groups’ local announcements separate?
Only group 30 fails to cross a shared cable. Which list should you check?
Which feature stops messages circling forever when switches have a spare path?
Two nearby radios use channels 1 and 6. Which other common 2.4 GHz channel helps avoid overlap?
Two radios both say ParkGuest. Which identifier tells you which radio service you joined?
You want to aim the signal at just one other building. Which antenna suits that?
What is the wiring room that gathers one floor’s connections called?
A switch is taking in hot air from another machine. What should you fix first?
What keeps a switch powered during a short electricity cut?
Where would you check whether someone already has a network address?
Which date tells you when the supplier stops helping you with a product?
What can put the settings back exactly as they were before a failed update?
A switch sends a warning about a broken connection without being asked. What is that kind of SNMP message called?
Which recording shows the exact order of the control marks in a TCP conversation?
What helps you see why being 80% busy is normal at lunch but strange at midnight?
The shop can lose at most ten minutes of recent orders. Which recovery target measures that?
Both locations are already serving customers when one fails. What is this arrangement called?
How can staff talk through an outage without moving actual customer traffic?
A new phone asks for an address. Who passes its local request to an address server on another network?
You have an IPv6 number and want the name. Which directory record goes that way?
Which system checks that signed directory answers are genuine even when they come from a saved copy?
Two offices need a protected link between their whole networks. Which type of tunnel fits?
Only work traffic uses the office tunnel. Films go straight through your home provider. What is that called?
The normal route to a router is broken. Which separate management entrance could still work?
Someone secretly changed the records. Which promise about the data was broken?
The shop knows who you are. What decides whether you can edit the report?
Which factory network controls the machines and should be kept apart from guest phones?
A huge flood from many places makes a site unusable. What type of attack does that resemble?
A false entry in a saved name directory keeps sending people to the wrong address. What could explain this?
A stranger slips in behind an employee without using a pass. What is this called?
Which standard can check who you are before a wired socket lets you join?
A blocking rule above your permission rule fits the same visitor. Why does the visitor still get blocked?
Where can you put a public reception server while separating it from private systems?
One person reports slow Wi-Fi. What should you find out before changing anything?
You swapped in a working cable and nothing changed. What should you do with your original guess?
The service responds again. What must you check before calling the repair complete?
All the wires reach the right pins, but signals leak between pairs. What wiring mistake could explain it?
One end takes turns while the other talks and listens at once. Which agreement needs fixing?
A new wireless unit says the switch cannot supply enough electricity. What total should you check?
One computer can reach local neighbours but no outside addresses. Which exit setting matters most?
The address server has no numbers left to lend. New devices choose 169.254 addresses. What happened?
One group vanishes across a shared switch link. Which settings at both ends should agree?
A fast local link feeds a much slower wide-area link. Which one limits the speed of the whole trip?
Every piece of a call arrives, but the gaps vary wildly. What is that called?
The Wi-Fi signal is strong but the channel is crowded. What evidence should guide your choice of a better channel?
A number works but the matching name fails. Which tool asks the name service directly?
Which pair of tools can help find the far end of an unlabelled copper wire?
You know a printer’s hardware address. Which switch command shows where that address was learned?
A shop wants three matching setups. What should it write in its Terraform files?
Which approach lets another person see why a change was made and repeat it later?
Different companies supply your computers and name directory. Which part of your Terraform routine stays the same?
Which file records the exact plug-in versions selected for the team?
Which part of Terraform speaks directly to the supplier to read a real setting?
You want to use the same plug-in with two different regional settings. How can you name each connection?
How does Terraform remember which real shop belongs to the name in your file?
Which order lets you check what will change before you make it happen?
You added a new source for a shared recipe. What command gets it ready?
Which command checks that the instructions fit together without checking whether the live service is up?
What should the team keep so it can carry out exactly the change it reviewed?
What happens when you apply an existing, valid saved plan?
How do you see what removing everything would do without actually removing it?
How can a build check whether a file is neatly laid out without changing it?
Another team owns a network. You just want to look up its number. What kind of block do you use?
What tells Terraform to wait for the workspace before building something that needs it?
A reusable recipe creates a website name. How does it hand that name back to the caller?
Each site needs its own number of seconds and on/off switch. What kind of collection holds all that?
You want to track each shop by name even if the list order changes. What fits?
How could you ask for the replacement to be ready before the old item is removed?
Where can a reusable recipe refuse a negative number of seconds when it is supplied?
What does marking a value sensitive actually do?
Which setting tells Terraform where to find a reusable recipe?
A parent recipe knows the region. How does it pass that value to a smaller recipe?
How can a parent tell a smaller recipe exactly which named supplier connection to use?
How can you limit a shared registry recipe to compatible releases?
With the usual local setup and default workspace, which file holds the record of managed objects?
Someone else is writing to the same record. What should you do first?
How can you safely move existing records from your computer to a shared location?
Someone made an approved change by hand. How can you update the record without changing the service?
A real service exists but is missing from the notebook. How do you start managing that same object?
Which command lists the names of objects Terraform tracks?
How can you temporarily get extra detail about what Terraform is doing?
Which online run previews a change without applying it?
What team rule can block an unacceptable plan?
Two teams need their own settings and records under one project. How should they organise them?
How do you connect the command-line project to its online work area?`.split('\n')

const everydayTerms=`OSI|Open Systems Interconnection. Seven jobs that help explain how data gets from one app to another. You can check one job at a time when something breaks.
Bit|One switch with two possible positions, 0 and 1. Each extra bit doubles how many patterns you can make.
Byte|A group of eight bits. File sizes are usually in bytes while network speeds are often in bits per second.
Packet|One small addressed piece of a message. A large transfer usually needs many of these pieces.
Protocol|An agreed way to speak and reply. Two devices need shared rules to make sense of a conversation.
Port|A numbered door to a service on a computer. For example, protected websites usually use port 443. A physical port is a socket you can plug into.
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
Domain|A name in the internet directory. In shop.example.com, shop sits beneath example.com and com is the top-level domain.
Resolver|The lookup service your device asks about a name. It can remember an answer or ask other directory servers.
Authoritative DNS|The directory service responsible for giving the published answers for a set of names.
A record|A directory entry that gives an IPv4 address for a name. An AAAA record gives an IPv6 address.
AAAA record|A directory entry that connects a name to an IPv6 address.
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
