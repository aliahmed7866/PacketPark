// The narration builder reads these six-line records too. The anchor is
// the parent lesson, never a new exam objective or an old progress ID.
const walkScripts = `
w0|n3|TCP handshake|Did the connection open?|C Laptop~D Server~K TLS
01 First contact:Your laptop wants a secure page. Before it can check the certificate, it needs a TCP connection. Watch the first message, called a SYN.
10 A reply comes back:The server sends a SYN-ACK. That tells us the first message got there, and a reply made it back.
01+ The last step:Your laptop sends an acknowledgement. Once the server gets it, the handshake is complete. The certificate check still lies ahead.
What can the server send to acknowledge the opening request?|A SYN-ACK|The final page|A SYN-ACK acknowledges the opening SYN and supplies the server’s own starting sequence number.
You see the three messages, then a certificate warning.|Which part already worked?|The TCP handshake|The certificate check|The two computers opened a connection. The browser still needs to check the identity of the site.

w1|n6|ARP and the gateway|Whose address goes on the frame?|C Laptop~R Gateway~H Shop
0 Read the prefix:Your laptop and the shop are on different networks. Your laptop has a route through the office gateway.
01 Ask the neighbours:It knows the gateway’s IP address. It still needs a local hardware address, so it broadcasts an ARP request.
10+ Two destinations:The gateway replies with its hardware address. The frame goes to the gateway, but the packet inside still names the shop.
Which address should the laptop look up on the local link?|The gateway’s hardware address|The shop’s hardware address|ARP reaches the local link. In this example the gateway is the next hop on that link.
Now the laptop sends a job directly to a printer on the same subnet. Its local address table is empty.|Whose hardware address does the laptop need this time?|The printer’s|The gateway’s|The printer is on the same link. The laptop can send the frame straight to the printer.

w2|n7|IPv6 and SLAAC|An address with no way out|R Router~C Laptop~H Website
01 A router speaks:Here’s a new laptop on an IPv6 network. A router advertises a prefix the laptop can use to make its own address.
1 Build an address:The laptop forms an address and checks whether a neighbour is already using it. This way of setting an address is called SLAAC.
12! Look at the lifetime:Now look at the router lifetime. It’s zero. The laptop can keep its address, but this router isn’t offering to be its default way out.
Which value tells you whether this router offers a default route?|Router lifetime|Address length|The prefix helps form an address. The advertisement carries a separate lifetime for the default router.
The laptop has a usable IPv6 address and can reach a neighbour. There’s no other router and no static route.|What would explain why a remote address is unreachable?|No default route|A missing IPv4 address|Local traffic can work without a default route. Check the advertised router lifetime separately from the address.

w3|n8|NAT and port translation|Two laptops, one public IP|C Laptop A~R Router~C Laptop B
01 Two requests:Two laptops open the same website. They happen to choose the same source port, but their private addresses are different.
21 Separate the calls:The router shares one public address. It gives each connection a different outside port and records both choices.
12+ Match the reply:A reply arrives for the second port. The router looks it up and sends the reply to the second laptop.
What can the router change to keep the connections distinct?|The outside source port|The website’s name|Both connections use the same destination. A different translated source port distinguishes them at the shared address.
A uses outside port 40001. B uses 40002. Both connections are still active.|A reply arrives for the first port. Where does it go?|Laptop A|Laptop B|The router’s live mapping connects that outside port to the first laptop. A shared public address alone can’t tell you which laptop made the request.

w4|n9|Spanning Tree|Why leave a good cable idle?|S Switch A~S Switch B~S Switch C
01 A loop of switches:Three switches form a triangle. If they all forward a broadcast around that loop, copies can keep coming back.
02 One path waits:Spanning Tree puts one port into a discarding state. The cable still works. The switches have a loop-free path for ordinary traffic.
12+ A cable fails:Now one of the active links breaks. Once the switches agree on a new tree, the spare path can carry traffic.
The spare port is discarding data. What happens if an active link breaks?|The spare can start forwarding after convergence|The spare cable must be replaced|The spare link can become part of the new forwarding tree once the switches agree on a safe path.
Both ends have a link light. The spare port reports a Spanning Tree role of alternate.|Does that tell you the cable is broken?|No, it may be a working backup|Yes, a good link always forwards|A link light tells you about the physical connection. Spanning Tree decides which ports forward ordinary frames.

w5|n15|DHCP leases|An offer is only a start|C Laptop~S Switch~D DHCP
02 Find a server:You join the office network with no lease. Your laptop broadcasts a discovery message, and a DHCP server offers an address.
02 Choose an offer:The laptop requests the address it wants. Listen for the next reply. This is where the server confirms the lease.
20+ Confirm the lease:There’s the acknowledgement. It confirms the lease and includes settings like the gateway and the name server in this example.
The laptop sent its request. Which reply would confirm the lease?|DHCPACK|Another offer|An offer proposes an address. An acknowledgement confirms the selected lease.
A trace shows discovery, an offer and a request. The capture ends there.|What is still unconfirmed?|Whether the server acknowledged the lease|Whether any server made an offer|The trace contains an offer. It ends before we see an acknowledgement, so we need more evidence to say how the exchange finished.

w6|n15|Negative DNS caching|The new name still fails|C Browser~D Resolver~D Authority
12 The missing name:At noon, the resolver asks for a name that doesn’t exist yet. It can remember that answer for two minutes.
02 The record appears:Thirty seconds later, the team creates the record. The server in charge has it. The resolver still has a minute and a half left.
10+ Ask again:After two minutes, the saved error expires. The next lookup can fetch the new address. That’s negative caching.
A colleague asks the same resolver after one minute. What might come back?|The saved error|A guaranteed new address|The original negative answer still has a minute left on this resolver.
A second resolver has no saved answer. The authoritative server already has the new address.|Must both resolvers return the same answer right now?|No, one can still remember the error|Yes, the change clears every cache|Each resolver has its own cache. A new lookup can find the address while another resolver still remembers the earlier error.

w7|n19|Stateful firewalls|Why does the reply get through?|C Laptop~K Firewall~H Website
01 Permission to leave:A laptop opens a connection to a website. The firewall allows that outbound connection and keeps a record of it.
21 Match the return:The website replies. The firewall recognises the return traffic because the addresses and ports match the connection in reverse.
21! A different request:Now the website tries to open a separate connection back. That’s a new request. Our policy blocks it.
Does a reply need to be treated like a brand new connection here?|No, it can match existing state|Yes, every inbound packet starts a connection|A stateful firewall can match return traffic to an allowed connection while blocking new inbound attempts.
An outbound connection ended yesterday. Its state entry is gone. The rule allows only new outbound connections and matching replies.|What happens to a new inbound connection today?|It is blocked|Yesterday’s entry still allows it|The old entry has expired. The firewall has to evaluate this as a new connection under the current policy.

w8|n23|Path MTU discovery|Small messages work, uploads stall|C Laptop~R Tunnel~D Storage
02+ A tiny test:You can reach the storage server with a small packet. Try a larger one on the same IPv6 path.
01! A narrower link:The tunnel can carry fourteen hundred bytes. This packet is a hundred bytes too large. The router drops it and sends back a Packet Too Big message.
02+ Try a smaller packet:The sender learns the limit. It can now send smaller packets that fit through the tunnel.
Which device needs to learn the smaller limit?|The sender|Only the destination|An IPv6 router sends the size feedback towards the source. The sender can then adapt.
Small uploads succeed. Larger transfers stall at the same hop and no size feedback reaches the sender.|Which signal would help the sender adjust?|An ICMPv6 Packet Too Big message|A longer DNS cache lifetime|The size warning tells the sender what fits. A quick reply to a small test only proves that a small packet made the trip.

w9|p2|TLS hostname checks|A trusted certificate for the wrong shop|C Browser~K Certificate~H Store
01 Read the address:You type pay dot example dot com. That’s the name the browser expects, even if the site shares a server with another shop.
12 Read the certificate:The certificate is in date, and the browser trusts the issuer. Look closely at the only name on it. It starts with shop.
10! Keep the warning:The names don’t match. The browser can’t confirm that this is the payment site. Check which certificate the server is presenting.
Can the trusted issuer make up for the different name?|No, the requested name must also match|Yes, a trusted issuer covers every site|A valid chain and a matching service identity are separate checks.
Two sites share an address. Their certificate lists both names and passes the other checks.|Can the same certificate cover both names?|Yes, both names are listed|No, every name needs its own server|One certificate can list several names. The browser still checks the specific name you asked for.

w10|p5|Email authentication|What a DMARC pass tells you|F Email~K Mail check~C Inbox
01 A familiar name:An invoice arrives with your supplier’s name on it. Anyone can type that display name. Check the domain in the From address.
12+ Check the match:The signature passes, and the signing domain matches the From domain. That’s enough for a DMARC pass in this example.
2 A separate decision:The message asks for new bank details. The domain check passed, but the payment request still needs checking through a contact you already trust.
Does a passing domain check prove the new payment details are genuine?|No, verify the change separately|Yes, the check approves the payment|The check is about domain use. It cannot establish whether a particular request is genuine.
A signature passes for a different, unrelated domain. The other authentication check fails.|Is that signature enough for DMARC to pass?|No, it needs alignment|Yes, any valid signature will do|At least one passing method has to align with the domain in the From address. A signature from an unrelated domain won’t do that.

w11|p10|Object permissions|Same role, different receipts|C Maya~K App~F Receipt
01 Start with a user:Maya signs in and opens her receipt. The app checks the order record and finds her account on it.
12+ Ask for one record:She can read that order. Now a support link opens a different receipt. Maya is still signed in, and her role hasn’t changed.
12! Check again:This one belongs to Lee. The app checks ownership again and refuses the request. Each receipt needs its own decision.
Should the first approval carry over to Lee’s receipt?|No, check the second order separately|Yes, viewing any receipt grants access to all|Maya has permission to read her own receipts. Ownership can change between requests.
A customer can see only their own receipts in the menu. A saved link still points at a different customer’s order.|Where should the ownership check happen?|On the server for each request|Only when building the menu|A menu controls what appears on screen. The server must decide whether this user may read the requested record.

w12|p13|Network segmentation|Guest Wi-Fi and the stockroom|W Guest~K Policy~D Stock
01 A separate network:A visitor joins the guest network. Stockroom scanners are on a different network, but there’s a router between them.
12 Check the path:The router knows how to reach the stockroom. That means we need a rule to decide whether a guest can go there.
12! Test both sides:The rule blocks guest traffic to the stockroom. We also check that visitors can still browse the web. Both results matter.
Does a separate network name alone show that guest access is blocked?|No, check the forwarding policy|Yes, different names prevent routing|A router can connect different networks. Check the actual traffic rules between them.
Guest web browsing works. The stockroom service is unreachable from guests and staff alike.|Have we proved the guest rule is working?|No, check the service from an allowed device|Yes, guests cannot reach it|A broken service could give you the same result. Check a permitted path as well as the one that should be blocked.

w13|p15|Patch verification|Did every server get the fix?|C Release~D Server A~D Server B
01 A green tick:The update job says it finished. The shop uses two servers. Let’s check which version each one is actually running.
02 One still behind:The first server is running version nine. The second has the new files on disk, but it’s still running version eight.
02+ Verify the change:After an approved restart, both servers report version nine. We repeat the original check and try a test purchase before closing the ticket.
Is a successful download enough to close the ticket?|No, check the running version|Yes, the job finished|The second server can still run the earlier software while the new files wait on disk.
One of three servers was offline during the update. The other two passed their checks.|What should stay open?|Verification of the missing server|A full rollback of both verified servers|The two results cover only the machines we checked. Keep the missing one in scope and verify it before it returns to service.

w14|p17|Passkeys and phishing|The sign-in page looks identical|C Browser~K Passkey~H Website
12 Set up a passkey:You create a passkey for the shop. Your device keeps a private key safe. The shop stores the matching public key.
01 Check the site:Now a link takes you to a lookalike site on an unrelated domain. The page looks right, but the browser checks the site’s identity.
12! A different domain:The lookalike can’t ask the browser to use the shop’s passkey. That check happens even if you miss the spelling change.
What matters to the browser here?|The site’s domain|The logo and colours|The browser enforces which site can request a credential. The page design does not set that boundary.
The real shop changes its logo and layout. It keeps the same sign-in domain and account settings.|Does the new design stop the passkey working?|No, the site identity is unchanged|Yes, the old logo is part of the key|The passkey belongs to the site’s sign-in identity. The colours and logo play no part in that check.

w15|p19|Session revocation|The lost tablet is still signed in|P Tablet~K Session~D Service
01 A missing tablet:A colleague loses a tablet. It was already signed in to the order system. The service remembers that session.
12 A password changes:The team changes the password. In this app, that doesn’t cancel existing sessions. The tablet can still request an order.
01! Close the session:The team revokes the tablet’s session at the service. The next request needs a fresh sign-in. They check the logs to confirm it.
What should the team cancel to stop this existing session?|The tablet’s session at the service|Only the sign-in screen on another laptop|This app checks a server-side session on each request. Changing a password alone leaves that record active.
The app checks its session store on every request. Only the lost tablet’s session was revoked.|What happens to a separate, valid laptop session?|It can continue|It must end as well|Revocation can target a single session. Some services also offer a separate option to sign out everywhere.

w16|p20|Clock skew in logs|The reply appears to arrive first|C Front end~T Clock~D Orders
02 A strange timeline:One order appears in two logs. The reply looks two seconds earlier than the request. Start by matching the request numbers.
21 Measure the offset:They match. The order server’s clock is five seconds slow. Keep the original times and add five seconds to its time in your working copy.
10+ A three-second gap:The corrected reply now falls three seconds after the request. Check the clock before you use timestamps to explain an incident.
The server clock runs five seconds slow. Which way should its time move for the comparison?|Five seconds later|Five seconds earlier|A slow clock displays an earlier time. Add the measured difference to put it on the reference timeline.
Two requests arrived in the same second. The clocks agree but each request has a different trace number.|What helps you pair each response with its request?|The matching trace number|The shared second alone|A busy service handles several requests at once. A shared timestamp can group them, but a unique trace number separates them.

w17|p24|Data minimisation|What belongs in a support ticket?|F Order~K Review~C Support
01 A failed payment:Support needs to trace a failed payment. You have the time, a request number and the customer’s full order.
12 Keep the useful fields:The engineer can find the event with the time and request number. The customer’s home address adds nothing to this investigation.
12+ Check the attachment:You remove the address from the message. Before sending, check the screenshot too. It still shows the full order.
What should happen to a screenshot that repeats private details?|Omit it or remove those details|Keep it because the message was edited|Attachments can expose exactly the information you removed from the message.
Support can locate the failure using a request number and a timestamp. The log also includes a session token.|Which fields belong in this ticket?|The request number and time|The entire log with the token|Keep the fields that help trace the failure. Leave out the token and use the approved support channel.
`.trim().split(/\n\n+/)
