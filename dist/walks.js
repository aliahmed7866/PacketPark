// The narration builder reads these six-line records too. The anchor is
// the parent lesson, never a new exam objective or an old progress ID.
const walkScripts = `
w0|n3|TCP handshake|Did the connection open?|C Laptop~D Server~K TLS
01 First contact:Your laptop wants a secure page. Before it can check the certificate, it needs a TCP connection. Watch the first message, called a SYN.
10 A reply comes back:The server sends a SYN-ACK. That tells us the first message got there, and a reply made it back.
01+ The last step:Your laptop sends an acknowledgement. Once the server gets it, the handshake is complete. The certificate check still lies ahead.
What can the server send to acknowledge the opening request?|A SYN-ACK|The final page|A SYN-ACK acknowledges the opening SYN and supplies the server’s own starting sequence number.
The first message is a SYN with sequence number 250 and no data.|Which acknowledgement number should the shop send back?|251|250|The SYN takes one position in the sequence. The receiver asks for the next position, so it acknowledges two hundred and fifty one.

w1|n6|ARP and the gateway|Whose address goes on the frame?|C Laptop~R Gateway~H Shop
0 Read the prefix:Your laptop and the shop are on different networks. Your laptop has a route through the office gateway.
01 Ask the neighbours:It knows the gateway’s IP address. It still needs a local hardware address, so it broadcasts an ARP request.
10+ Two destinations:The gateway replies with its hardware address. The frame goes to the gateway, but the packet inside still names the shop.
Which address should the laptop look up on the local link?|The gateway’s hardware address|The shop’s hardware address|ARP reaches the local link. In this example the gateway is the next hop on that link.
A new print job goes to a printer on the same Ethernet subnet. The laptop has no saved hardware address for it.|Whose local address should the laptop ask for?|The printer’s|The default gateway’s|The printer is on the local link. The gateway becomes the next hop only when a route sends the packet through that router.

w2|n7|IPv6 and SLAAC|An address with no way out|R Router~C Laptop~H Website
01 A router speaks:Here’s a new laptop on an IPv6 network. A router advertises a prefix the laptop can use to make its own address.
1 Build an address:The laptop forms an address and checks whether a neighbour is already using it. This way of setting an address is called SLAAC.
1 Local route lookup:Now look at the router lifetime. It’s zero. The laptop can keep its address, but this router isn’t offering to be its default way out.
Which value tells you whether this router offers a default route?|Router lifetime|Address length|The prefix helps form an address. The advertisement carries a separate lifetime for the default router.
Router A advertises a lifetime of zero. Router B is a valid default router. The laptop’s address remains valid.|How can the laptop reach a remote site now?|Use router B with its existing address|Discard its address and wait for router A|A zero router lifetime removes that router as a default choice. It does not cancel the address or the other router.

w3|n8|NAT and port translation|Two laptops, one public IP|C Laptop A~R Router~C Laptop B
01 Two requests:Two laptops open the same website. They happen to choose the same source port, but their private addresses are different.
21 Separate the calls:The router shares one public address. It gives each connection a different outside port and records both choices.
12+ Match the reply:A reply arrives for the second port. The router looks it up and sends the reply to the second laptop.
What can the router change to keep the connections distinct?|The outside source port|The website’s name|Both connections use the same destination. A different translated source port distinguishes them at the shared address.
Two active connections share one public address. A uses port 41001 and B uses 41002 with the same shop.|A reply comes back to the second outside port. Which laptop receives it?|Laptop B|Laptop A|The outside port identifies the second mapping for this conversation. The shared public address alone cannot distinguish the two laptops.

w4|n9|Spanning Tree|Why leave a good cable idle?|S Switch A~S Switch B~S Switch C
01 A loop of switches:Three switches form a triangle. If they all forward a broadcast around that loop, copies can keep coming back.
02 One path waits:Spanning Tree puts one port into a discarding state. The cable still works. The switches have a loop-free path for ordinary traffic.
12+ A cable fails:Now one of the active links breaks. Once the switches agree on a new tree, the spare path can carry traffic.
The spare port is discarding data. What happens if an active link breaks?|The spare can start forwarding after convergence|The spare cable must be replaced|The spare link can become part of the new forwarding tree once the switches agree on a safe path.
A triangle has two forwarding links and one spare port in a discarding state. A forwarding link breaks.|What should happen after the switches establish a new loop-free path?|The spare port can begin forwarding|The spare must stay blocked until the failed cable is repaired|The earlier block prevented a loop. After the failure, the spare link can restore connectivity as part of the new tree.

w5|n15|DHCP leases|An offer is only a start|C Laptop~S Switch~D DHCP
02 Find a server:You join the office network with no lease. Your laptop broadcasts a discovery message, and a DHCP server offers an address.
02 Choose an offer:The laptop requests the address it wants. Listen for the next reply. This is where the server confirms the lease.
20+ Confirm the lease:There’s the acknowledgement. It confirms the lease and includes settings like the gateway and the name server in this example.
The laptop sent its request. Which reply would confirm the lease?|DHCPACK|Another offer|An offer proposes an address. An acknowledgement confirms the selected lease.
A laptop has a valid lease until 18:00. It sends a renewal at 16:00 and receives no answer.|What can the laptop do while the original lease remains valid?|Keep the address and retry renewal|Immediately abandon the address after one unanswered request|One missing reply does not cancel the existing lease. Without a successful renewal the laptop must stop using the address when the lease expires.

w6|n15|Negative DNS caching|The new name still fails|C Browser~D Resolver~D Authority
12 The missing name:At noon, the resolver asks for a name that doesn’t exist yet. It can remember that answer for two minutes.
02 The record appears:Thirty seconds later, the team creates the record. The server in charge has it. The resolver still has a minute and a half left.
10+ Ask again:After two minutes, the saved error expires. The next lookup can fetch the new address. That’s negative caching.
A colleague asks the same resolver after one minute. What might come back?|The saved error|A guaranteed new address|The original negative answer still has a minute left on this resolver.
Resolver A cached a missing name at 10:00 for two minutes. The name appeared at 10:01. Resolver B has no cached result.|At ten oh one and thirty seconds, which resolver may still report the missing name from its cache?|A, with 30 seconds remaining|B, because a new record resets every resolver|Only A saved the earlier failure. B can ask for the new record while A still has half a minute left.

w7|n19|Stateful firewalls|Why does the reply get through?|C Laptop~K Firewall~H Website
01 Permission to leave:A laptop opens a connection to a website. The firewall allows that outbound connection and keeps a record of it.
21 Match the return:The website replies. The firewall recognises the return traffic because the addresses and ports match the connection in reverse.
21! A different request:Now the website tries to open a separate connection back. That’s a new request. Our policy blocks it.
Does a reply need to be treated like a brand new connection here?|No, it can match existing state|Yes, every inbound packet starts a connection|A stateful firewall can match return traffic to an allowed connection while blocking new inbound attempts.
A laptop opened a TCP connection to the shop. The firewall permits matching replies and blocks new inbound connections.|A different computer sends a new SYN to the laptop. How should the firewall classify it?|A separate inbound attempt|A reply on the existing shop connection|The new sender and opening message do not match the existing conversation. A permitted reply needs matching connection state.

w8|n23|Path MTU discovery|Small messages work, uploads stall|C Laptop~R Tunnel~D Storage
02+ A tiny test:You can reach the storage server with a small packet. Try a larger one on the same IPv6 path.
01! A narrower link:The tunnel can carry fourteen hundred bytes. This packet is a hundred bytes too large. The router drops it and sends back a Packet Too Big message.
02+ Try a smaller packet:The sender learns the limit. It can now send smaller packets that fit through the tunnel.
Which device needs to learn the smaller limit?|The sender|Only the destination|An IPv6 router sends the size feedback towards the source. The sender can then adapt.
A path permits 1,400 bytes. A packet carries 1,350 bytes of data and 60 bytes of headers.|By how much does this packet exceed the path limit?|10 bytes|It fits with 50 bytes left|Count the headers too. The packet totals fourteen hundred and ten bytes, so the source needs to reduce its size by at least ten.

w9|p2|TLS hostname checks|A trusted certificate for the wrong shop|C Browser~K Certificate~H Store
01 Read the address:You type pay dot example dot com. That’s the name the browser expects, even if the site shares a server with another shop.
12 Read the certificate:The certificate is in date, and the browser trusts the issuer. Look closely at the only name on it. It starts with shop.
10! Keep the warning:The names don’t match. The browser can’t confirm that this is the payment site. Check which certificate the server is presenting.
Can the trusted issuer make up for the different name?|No, the requested name must also match|Yes, a trusted issuer covers every site|A valid chain and a matching service identity are separate checks.
A certificate contains only *.example.com. Its dates and trust chain are valid.|Which additional entry would cover a request for the base domain itself?|example.com|*.shop.example.com|The existing wildcard needs exactly one label before the base. A deeper wildcard still does not cover the bare domain.

w10|p5|Email authentication|What a DMARC pass tells you|F Email~K Mail check~C Inbox
01 A familiar name:An invoice arrives with your supplier’s name on it. Anyone can type that display name. Check the domain in the From address.
12+ Check the match:The signature passes, and the signing domain matches the From domain. That’s enough for a DMARC pass in this example.
2 A separate decision:The message asks for new bank details. The domain check passed, but the payment request still needs checking through a contact you already trust.
Does a passing domain check prove the new payment details are genuine?|No, verify the change separately|Yes, the check approves the payment|The check is about domain use. It cannot establish whether a particular request is genuine.
The visible sender is shop.example. The matching domain’s signature passes. The other authentication method fails.|What does this matching signature establish about a new payment request?|The domain check can pass, but the payment still needs verification|The sender has independently authorised this payment|An aligned signature can satisfy the domain check. A genuine account can still send a mistaken or unauthorised payment instruction.

w11|p10|Object permissions|Same role, different receipts|C Maya~K App~F Receipt
01 Start with a user:Maya signs in and opens her receipt. The app checks the order record and finds her account on it.
12+ Ask for one record:She can read that order. Now a support link opens a different receipt. Maya is still signed in, and her role hasn’t changed.
12! Check again:This one belongs to Lee. The app checks ownership again and refuses the request. Each receipt needs its own decision.
Should the first approval carry over to Lee’s receipt?|No, check the second order separately|Yes, viewing any receipt grants access to all|Maya has permission to read her own receipts. Ownership can change between requests.
Maya and Lee share the same role. The policy lets a customer read only their own receipts.|The app hides Lee’s receipt from Maya’s menu. Which check still has to run?|The server checks the owner on each read|The server checks only that Maya is a customer|Both people have the same role. The server needs the owner of the requested receipt to distinguish the permitted read.

w12|p13|Network segmentation|Guest Wi-Fi and the stockroom|W Guest~K Policy~D Stock
01 A separate network:A visitor joins the guest network. Stockroom scanners are on a different network, but there’s a router between them.
12 Check the path:The router knows how to reach the stockroom. That means we need a rule to decide whether a guest can go there.
12! Test both sides:The rule blocks guest traffic to the stockroom. We also check that visitors can still browse the web. Both results matter.
Does a separate network name alone show that guest access is blocked?|No, check the forwarding policy|Yes, different names prevent routing|A router can connect different networks. Check the actual traffic rules between them.
The guest request fails. The approved staff device successfully reaches the same service at the same time.|What does the staff result add to the guest test?|Evidence the service was available during the test|Proof that every possible route is protected|The successful control makes a total outage less likely. These two observations cover only the paths and service tested.

w13|p15|Patch verification|Did every server get the fix?|C Release~D Server A~D Server B
01 A green tick:The update job says it finished. The shop uses two servers. Let’s check which version each one is actually running.
02 One still behind:The first server is running version nine. The second has the new files on disk, but it’s still running version eight.
02+ Verify the change:After an approved restart, both servers report version nine. We repeat the original check and try a test purchase before closing the ticket.
Is a successful download enough to close the ticket?|No, check the running version|Yes, the job finished|The second server can still run the earlier software while the new files wait on disk.
Both servers have version 9 on disk. The running service on B still reports version 8.|Which result would justify closing the patch task?|Both processes run version 9 and the fault and health checks pass|Both installation jobs finished without an error|Writing the files did not replace the running process on B. Verify the version serving traffic and repeat the relevant checks.

w14|p17|Passkeys and phishing|The sign-in page looks identical|C Browser~K Passkey~H Website
12 Set up a passkey:You create a passkey for the shop. Your device keeps a private key safe. The shop stores the matching public key.
01 Check the site:Now a link takes you to a lookalike site on an unrelated domain. The page looks right, but the browser checks the site’s identity.
12! A different domain:The lookalike can’t ask the browser to use the shop’s passkey. That check happens even if you miss the spelling change.
What matters to the browser here?|The site’s domain|The logo and colours|The browser enforces which site can request a credential. The page design does not set that boundary.
The real shop moves to an unrelated domain. Its logo and design remain identical. No related-site arrangement exists.|Which fact matters when asking for the old passkey?|Whether the new site is within the credential’s scope|Whether the login screen looks identical|The browser checks the relying party identity. Copying the appearance of the old site cannot bring an unrelated domain into scope.

w15|p19|Session revocation|The lost tablet is still signed in|P Tablet~K Session~D Service
01 A missing tablet:A colleague loses a tablet. It was already signed in to the order system. The service remembers that session.
12 A password changes:The team changes the password. In this app, that doesn’t cancel existing sessions. The tablet can still request an order.
01! Close the session:The team revokes the tablet’s session at the service. The next request needs a fresh sign-in. They check the logs to confirm it.
What should the team cancel to stop this existing session?|The tablet’s session at the service|Only the sign-in screen on another laptop|This app checks a server-side session on each request. Changing a password alone leaves that record active.
The service checks each session against its store. Both devices use separate sessions and only the laptop is revoked.|Which device needs a new sign in on its next request?|The laptop only|Both devices|The service removed a single session identifier. The other device still presents a separate valid session.

w16|p20|Clock skew in logs|The reply appears to arrive first|C Front end~T Clock~D Orders
02 A strange timeline:One order appears in two logs. The reply looks two seconds earlier than the request. Start by matching the request numbers.
21 Measure the offset:They match. The order server’s clock is five seconds slow. Keep the original times and add five seconds to its time in your working copy.
10+ A three-second gap:The corrected reply now falls three seconds after the request. Check the clock before you use timestamps to explain an incident.
The server clock runs five seconds slow. Which way should its time move for the comparison?|Five seconds later|Five seconds earlier|A slow clock displays an earlier time. Add the measured difference to put it on the reference timeline.
Request 81 starts at 10:00:10. Its reply shows 10:00:17 on a clock that runs four seconds fast.|How much time passed after correcting the reply clock?|3 seconds|11 seconds|Subtract four seconds from the fast reply clock. The corrected reply is thirteen seconds past ten, three seconds after the request.

w17|p24|Data minimisation|What belongs in a support ticket?|F Order~K Review~C Support
01 A failed payment:Support needs to trace a failed payment. You have the time, a request number and the customer’s full order.
12 Keep the useful fields:The engineer can find the event with the time and request number. The customer’s home address adds nothing to this investigation.
12+ Check the attachment:You remove the address from the message. Before sending, check the screenshot too. It still shows the full order.
What should happen to a screenshot that repeats private details?|Omit it or remove those details|Keep it because the message was edited|Attachments can expose exactly the information you removed from the message.
Support can trace an order with a request ID and time. The screenshot also shows a name and home address.|Which attachment meets the stated support need?|A checked extract with the ID and time|The full screenshot with a shorter message|A shorter message still leaves the address in the attachment. Check the actual file and keep only the fields needed to trace the event.
`.trim().split(/\n\n+/)
