// Question IDs use the existing saved bank keys. Each option maps by its
// canonical text, independent of display order. The catalogue test catches edits.
const Feedback=(()=>{
 const reasons={
 "n0": {
  "Session": "A session manages a dialogue. Encoding describes the representation of the characters within it.",
  "Application": "An application uses the text. The model separates that use from converting its representation."
 },
 "n1": {
  "Ethernet cables": "Both connections can use the same cable. The receiving TCP stack needs a header field.",
  "DNS aliases": "A DNS alias can resolve to the same IP. The alias is absent from TCP’s connection identifiers."
 },
 "n2": {
  "Network": "IP routes between networks. Look one layer closer to the local frame.",
  "Physical": "Bits cross the medium here. The frame has already been built before those bits are sent."
 },
 "n3": {
  "Storage array": "An array stores data. It does not associate wireless clients.",
  "Router without radio": "A router can forward IP traffic but needs a radio interface to accept Wi-Fi associations."
 },
 "n4": {
  "VPN": "A VPN can protect a path. It does not put reusable copies near visitors.",
  "Wireless controller": "A controller manages access points. It does not distribute web objects across edge sites."
 },
 "n5": {
  "Passive IDS": "A passive sensor sees a copy. It cannot drop the original packet in its forwarding path.",
  "NAS": "Network storage serves files. It is outside the inspection decision."
 },
 "n6": {
  "SaaS": "Software as a service hands the application to the customer ready to use. The provider maintains the OS.",
  "Managed application platform": "The platform manages the runtime and OS. Here the customer needs that control."
 },
 "n7": {
  "Layer 2 bridge": "A bridge forwards frames on a link. It leaves the source IP unchanged.",
  "DNS resolver": "A resolver returns addresses. It does not translate outgoing connections."
 },
 "n8": {
  "Stateful security group": "Here the group remembers allowed connections, so a reply can use that state.",
  "Caching proxy": "A cache reuses responses. This question asks how packets are filtered."
 },
 "n9": {
  "Multicast": "Multicast targets group subscribers. This address should route to one eligible site.",
  "Broadcast": "Broadcast reaches the local broadcast domain. It does not select a service site through routing."
 },
 "n10": {
  "53": "Port 53 answers DNS queries. Resolving a time server’s name precedes asking for time.",
  "161": "Port 161 receives SNMP queries. A clock query uses NTP."
 },
 "n11": {
  "SMTP 25": "SMTP transfers outbound mail between servers. It does not synchronise read flags.",
  "POP3 110": "POP3 retrieves mail. Port 110 is not its implicit TLS port and POP lacks shared mailbox state."
 },
 "n12": {
  "Telephone lead": "An ordinary phone lead lacks the specified four-pair channel performance for this link.",
  "Coax with F connector": "F connectors terminate coaxial cable. 10GBASE-T uses balanced twisted pairs."
 },
 "n13": {
  "Passive direct attach copper": "A passive DAC suits a short equipment link. Compare the specified reach to the distance here.",
  "Cat 5e": "Cat 5e is a copper channel with a much shorter reach. Consider optical loss and distance."
 },
 "n14": {
  "Single-mode LC patch": "A fibre patch needs matching optical transceivers. The requested direct cable has electrical ends.",
  "Satellite uplink": "Satellite introduces a long radio path to connect devices that share a rack."
 },
 "n15": {
  "Star": "A star still depends on its centre. The outer nodes lack direct links to one another.",
  "Single point-to-point link": "A single link connects only two nodes. Count the other pairs that still need a direct link."
 },
 "n16": {
  "Client and access": "Clients attach at the access layer. They do not aggregate the campus backbone.",
  "DNS and DHCP": "Address assignment and naming are services. The question is about forwarding tiers."
 },
 "n17": {
  "North-south": "Traffic crossing the site boundary would fit north–south. Both endpoints here are internal.",
  "Broadcast by definition": "Two internal servers can exchange unicast traffic. Direction does not determine the destination group."
 },
 "n18": {
  "64": "64 counts every address in a /26. Reserve network and broadcast on this LAN.",
  "30": "30 usable addresses fit a /27. A /26 has one more host bit."
 },
 "n19": {
  "172.32.4.1": "The private 172.16/12 range ends at 172.31.255.255. Compare the second octet.",
  "169.254.4.1": "169.254/16 is link-local. It cannot be routed like an ordinary private subnet."
 },
 "n20": {
  "/28": "A /28 supplies 16 total addresses. Reserving two leaves only 14.",
  "/26": "A /26 has space, but it consumes 64 addresses. A block of 32 already meets this LAN’s requirement."
 },
 "n21": {
  "NTP": "NTP keeps clocks aligned. It adds no Ethernet overlay.",
  "PAT": "PAT rewrites address and port mappings. It does not carry an Ethernet frame over an IP fabric."
 },
 "n22": {
  "Route aggregation": "Aggregation combines prefixes in a route advertisement. It does not compare settings to a baseline.",
  "Dual stack": "Dual stack deliberately supports two IP versions. Either can still diverge from the approved configuration."
 },
 "n23": {
  "Dual stack on the client": "The client here has no IPv4 stack to use. Translation has to occur elsewhere.",
  "VXLAN": "VXLAN carries frames over an underlay. Encapsulation alone cannot translate IPv6 to IPv4."
 },
 "n24": {
  "OSPF": "OSPF computes routes inside an administrative domain. The providers need to exchange policy across domains.",
  "STP": "Spanning Tree controls Ethernet loops. It has no interdomain IP path policy."
 },
 "n25": {
  "10.0.0.0/8": "The /8 matches, but compare how many leading bits the /24 also matches.",
  "0.0.0.0/0": "A default catches unmatched destinations. A matching installed specific route wins first."
 },
 "n26": {
  "FHRP": "A first-hop redundancy protocol supplies a resilient gateway. It need not translate ports.",
  "OSPF": "OSPF learns routes. Its table cannot identify which client owns a translated port."
 },
 "n27": {
  "Jumbo frames": "Jumbo frames raise a size limit. Broadcasts still cross the same ports.",
  "Full duplex": "Full duplex allows simultaneous transmission. It does not separate broadcast domains."
 },
 "n28": {
  "DNS TTL": "A DNS TTL controls cached name answers. It cannot remove a VLAN tag from a trunk.",
  "NTP source": "An NTP source affects clock agreement. Check the forwarding configuration for the missing VLAN."
 },
 "n29": {
  "Port translation": "Port translation identifies flows. It leaves a loop of bridged links intact.",
  "DHCP relay": "A relay carries DHCP traffic between networks. It cannot stop looping frames."
 },
 "n30": {
  "4": "Channel 4 overlaps nearby channels 1 and 6 in this 20 MHz plan.",
  "7": "Channel 7 sits beside 6. Their occupied spectrum overlaps."
 },
 "n31": {
  "Shared SSID": "Multiple radios can advertise one network name. Which field distinguishes their individual basic service sets?",
  "Default route": "A default route identifies an IP next hop after association. It does not identify the radio."
 },
 "n32": {
  "Omnidirectional": "An omnidirectional antenna spreads coverage around the site. This link needs gain along one direction.",
  "Captive portal": "A portal controls user access after joining. It cannot change the antenna pattern."
 },
 "n33": {
  "UPS": "A UPS supplies backup power. The question asks where the floor cabling terminates.",
  "PDU": "A PDU supplies power outlets. It is not a floor distribution location."
 },
 "n34": {
  "IP prefix": "The prefix controls reachability. It cannot change the direction of heat exhaust.",
  "Native VLAN": "The native VLAN concerns untagged frames. Look at physical intake and exhaust."
 },
 "n35": {
  "Basic PDU": "A basic distribution strip cannot supply energy when its input fails.",
  "Patch panel": "A patch panel terminates cables. It has no reserve power."
 },
 "n36": {
  "Rack elevation": "A rack elevation locates physical equipment. Address allocations can move without a rack change.",
  "Heat map": "A heat map shows signal or temperature. It does not record address ownership."
 },
 "n37": {
  "Change window": "A change window permits maintenance during a period. Vendor support can end on a different date.",
  "Lease expiry": "A lease controls use of an IP address. It says nothing about future vendor fixes."
 },
 "n38": {
  "Generic golden template": "A golden template may omit the device’s local exceptions. Recovery needs its actual prior configuration.",
  "Service agreement": "A service agreement describes commitments. It cannot restore a device configuration."
 },
 "n39": {
  "Poll": "Polling starts with a manager request. The switch reported the change without waiting for one.",
  "Flow record": "A flow record summarises conversations. This is a management event from the switch."
 },
 "n40": {
  "Hourly totals": "An hourly total hides packet order and individual header values.",
  "Inventory": "Inventory lists assets, not packets observed during the event."
 },
 "n41": {
  "Changing DNS": "Changing an answer alters the service before the team knows whether demand is abnormal.",
  "Disabling logs": "Turning off collection removes the comparison data needed to recognise a trend."
 },
 "n42": {
  "RTO": "RTO asks how long restoration takes. The question measures how far back the saved data goes.",
  "MTBF": "MTBF measures average operating time between failures. It says nothing about the latest recoverable write."
 },
 "n43": {
  "Active-passive": "In a passive design one member waits. Here both handle normal requests.",
  "Cold standby": "A cold standby needs preparation before it can serve any live traffic."
 },
 "n44": {
  "Live failover": "A live failover actually moves service. Talking through roles leaves traffic where it is.",
  "Full restore test": "A restore test reads a backup and rebuilds the system. This exercise only discusses the response."
 },
 "n45": {
  "CNAME": "A CNAME redirects a name lookup. The client needs help getting its first address request across a router.",
  "Time server": "A time server supplies clock information. It does not forward a DHCP discovery."
 },
 "n46": {
  "AAAA": "AAAA maps a name to an IPv6 address. This lookup starts with an address.",
  "MX": "MX names mail exchangers. It has no address-to-name mapping."
 },
 "n47": {
  "DoH alone": "DoH protects the connection to a resolver. It does not by itself verify the zone’s signed records.",
  "PTP": "Precision Time Protocol synchronises clocks. It supplies no DNS signatures."
 },
 "n48": {
  "Single user client": "A client tunnel joins one endpoint. Here two networks must exchange traffic through gateways.",
  "Browser portal": "A portal can offer selected applications. It does not automatically route both LANs."
 },
 "n49": {
  "Full tunnel": "A full tunnel would also carry ordinary internet traffic through the organisation.",
  "Serial console": "A serial console is a management connection, not a route policy for a VPN client."
 },
 "n50": {
  "Same production subnet GUI": "A web console on the failed subnet still depends on that subnet.",
  "Same production path API": "Changing to an API leaves the same broken production path in place."
 },
 "n51": {
  "Availability": "A file can remain available after its bytes have been altered.",
  "Confidentiality alone": "Keeping a file secret alone does not establish whether its contents changed."
 },
 "n52": {
  "Authentication": "The user has already proved identity. Reading and editing require separate permission decisions.",
  "Accounting": "A log can show who attempted the edit. Recording the attempt does not decide whether to allow it."
 },
 "n53": {
  "Public guest SSID": "A guest network accepts untrusted clients. The equipment controls a physical process.",
  "Visitor portal": "A guest portal handles visitor sign-in. It should not be the boundary protecting plant controllers."
 },
 "n54": {
  "Single cable break": "A broken cable can interrupt service but does not explain simultaneous traffic from many sources.",
  "Expired lease": "One expired lease affects a client. It does not generate a distributed surge."
 },
 "n55": {
  "ARP spoofing": "ARP changes a local IP-to-MAC mapping. Here the wrong answer arrived in a name lookup.",
  "MAC flooding": "A full switch table affects frame forwarding. It does not insert a false DNS answer."
 },
 "n56": {
  "Phishing": "Phishing uses deceptive communication. The observation concerns a physical entry point.",
  "Shoulder surfing": "Watching someone enter a code exposes information. The person here followed someone through the door."
 },
 "n57": {
  "MAC allowlist alone": "An address identifies an interface. An allowlist alone cannot prove control of the enrolled credential.",
  "URL filter": "URL filtering occurs after network access. The decision here is whether to admit a device."
 },
 "n58": {
  "Last match wins": "That rule order belongs to some other policy models. This list stops at the first match.",
  "DNS TTL expired": "A DNS timer does not change which firewall rule matches a packet."
 },
 "n59": {
  "Payroll LAN": "Putting a public service beside payroll would expose an internal trust zone.",
  "Device management VLAN": "Management interfaces need restricted reachability. Public clients should reach the proxy in a separate zone."
 },
 "n60": {
  "Replace every AP": "Replacing equipment assumes a cause before checking which users or sites are affected.",
  "Change all VLANs": "A broad VLAN change introduces another variable and may affect working users."
 },
 "n61": {
  "Declare success": "A failed prediction leaves the fault unexplained. Verify the original symptom before declaring recovery.",
  "Repeat indefinitely": "Repeating an unchanged failed test supplies no new evidence. Revise a condition first."
 },
 "n62": {
  "Erase logs": "Logs preserve the comparison between the failed and repaired service. Removing them cannot test recovery.",
  "Skip documentation": "Documentation records what happened. Skipping it does not establish that users can work."
 },
 "n63": {
  "Expired DNS cache": "A resolver cache cannot change the physical pairing of copper conductors.",
  "Bad default route": "A gateway determines off-link delivery. A cable tester can find a fault with no IP traffic."
 },
 "n64": {
  "DNS forwarder": "A DNS setting cannot produce Ethernet collision counters. Compare the link settings at both ends.",
  "Gateway address": "A wrong gateway can prevent off-link access. It does not change the link’s duplex."
 },
 "n65": {
  "SSID spelling": "A misspelt SSID affects association after the radio powers up.",
  "DHCP option 6": "DHCP option 6 supplies DNS servers. The device first needs electrical power."
 },
 "n66": {
  "Browser homepage": "A homepage changes the first URL. All off-subnet destinations share the routing problem.",
  "DNS suffix": "A suffix helps expand short names. It cannot repair a failed connection using a numeric address."
 },
 "n67": {
  "High jitter": "Variable packet delay does not consume all available DHCP leases.",
  "Wrong MX": "MX chooses a mail server. The client needs an address before it can contact one."
 },
 "n68": {
  "Power supply voltages": "A power issue would usually affect more than one VLAN on this working link.",
  "All users’ time zones": "Time zones affect displayed timestamps. They cannot decide which tags the trunk forwards."
 },
 "n69": {
  "LAN link": "The LAN can carry ten times the WAN rate. Every end-to-end transfer still crosses the slower link.",
  "Hostname length": "Name length may affect a query by a few bytes. It cannot raise the transit link rate."
 },
 "n70": {
  "Packet loss": "Loss means missing packets. Packets can all arrive with uneven spacing.",
  "DNS failure": "Name resolution precedes the call. The observed variation is in the media stream."
 },
 "n71": {
  "Mail records": "Mail routing records cannot measure contention on a radio channel.",
  "Patch panel colour": "Panel colour can help identify a cable. It gives no measure of channel airtime."
 },
 "n72": {
  "netstat": "A socket listing shows connections. It does not ask a particular resolver for a record.",
  "arp": "ARP inspects local address mappings. The question asks about a DNS answer."
 },
 "n73": {
  "Wi-Fi analyser": "A radio analyser observes wireless conditions. It cannot trace a specific copper pair.",
  "Speed test": "A speed test measures throughput on a working path. It cannot identify a loose cable end."
 },
 "n74": {
  "show route": "The routing table maps IP prefixes to next hops. You need a learned link-layer address.",
  "show power": "Power status tells you which port supplies energy. It does not identify the learned MAC."
 },
 "t0": {
  "Every individual API call in order": "Providers decide which API operations implement the configuration. An ordered script would need rewriting for each starting state.",
  "Only the differences from yesterday": "A difference list assumes yesterday’s state. A new environment still needs a complete description."
 },
 "t1": {
  "Share the latest state in a public repository": "State can contain credentials and live identifiers. Public exposure adds risk and does not explain the proposed edit.",
  "Make the edit in a console and keep a screenshot": "A screenshot records one moment. It cannot be reapplied or compared to a fresh plan as configuration."
 },
 "t2": {
  "Every vendor’s resource schema": "Resource types and arguments belong to individual providers. A new vendor can use a different schema.",
  "The credentials used by each service": "Credentials are issued by each service. Moving the workflow does not transfer access rights."
 },
 "t3": {
  "The .terraform directory": "The local working directory contains downloads. A clean runner should be able to rebuild it.",
  "terraform.tfstate": "State binds objects to addresses. It is not a record of acceptable provider checksums."
 },
 "t4": {
  "The state backend": "The backend stores state. It does not implement a resource’s service API.",
  "The formatting command": "Formatting rewrites layout. It cannot create or read a remote object."
 },
 "t5": {
  "Two required_version values": "required_version constrains the CLI. It does not configure a region.",
  "A second output block": "An output exposes a result after evaluation. It cannot select a second provider configuration."
 },
 "t6": {
  "Matching every object with the same display name": "Several objects can share a display name. Terraform needs the recorded remote identity for this address.",
  "An output description": "A description helps readers interpret a value. It establishes no object binding."
 },
 "t7": {
  "Apply, plan, validate, initialise": "An apply could change infrastructure before anyone has inspected the proposal. Prepare the directory first.",
  "Format, destroy, import": "Destroy would remove objects. Formatting and import do not form a release workflow."
 },
 "t8": {
  "terraform output": "Output reads values from state. It cannot download a missing plugin.",
  "terraform show": "Show reads a plan or state. The working directory still needs initialisation."
 },
 "t9": {
  "terraform fmt": "Formatting can succeed even when a resource reference is invalid.",
  "terraform state list": "A list of managed addresses does not check the arguments in the new configuration."
 },
 "t10": {
  "A screenshot of terraform show": "A reviewer can read a screenshot, but apply needs the actual saved plan file.",
  "A formatted .tfvars file": "Variables supply inputs. A new plan from those inputs can propose different actions."
 },
 "t11": {
  "It always produces a new plan first": "A file argument identifies an existing plan. If its state is stale Terraform can reject it instead of silently replanning.",
  "It only prints the actions": "Use show to inspect without changing objects. Apply can carry out the recorded operations."
 },
 "t12": {
  "terraform destroy -auto-approve": "An approved destroy command can remove live objects. The task asks only for a preview.",
  "terraform state rm": "Removing a state binding forgets an object while leaving it at the provider. It is a state change."
 },
 "t13": {
  "terraform fmt": "Ordinary fmt can rewrite the files. A CI style gate should leave the checkout untouched.",
  "terraform validate": "Validation can accept unformatted configuration. It checks a different property."
 },
 "t14": {
  "resource": "A resource block expresses a managed lifecycle. Here another team owns the object.",
  "output": "An output exposes a value already available. It cannot query the provider on its own."
 },
 "t15": {
  "Putting the workspace first in a file": "Terraform builds a graph. Moving a block to the top creates no dependency edge.",
  "Using the same quoted string in both blocks": "Identical strings can come from unrelated objects. Terraform needs a reference to infer the relationship."
 },
 "t16": {
  "Read the child’s var.hostname directly": "Input variables belong to the child’s scope. They are not the child’s public return values.",
  "Access the child’s local value through local.shop": "A local value is scoped to its module. The root cannot reach inside the child through its own locals."
 },
 "t17": {
  "set(string)": "A set of names loses both the numeric lifetime and the enabled flag.",
  "list(number)": "A list of numbers loses site keys and cannot represent the Boolean flag."
 },
 "t18": {
  "count based on list positions": "Removing the first element can change every later index. Stable names should keep their own addresses.",
  "One unnamed tuple": "A tuple stores ordered values. It cannot supply a stable name for each resource instance by itself."
 },
 "t19": {
  "depends_on by itself": "An ordering edge between different objects does not tell Terraform which half of a replacement goes first.",
  "ignore_changes on every attribute": "Ignoring differences can hide necessary changes. It does not provide overlap during replacement."
 },
 "t20": {
  "A description of valid values": "A description helps a reviewer but still lets an invalid value through.",
  "A check block alone": "A failing check assertion can produce a warning. The input needs a blocking condition."
 },
 "t21": {
  "It encrypts every state file": "Redaction controls display. Encryption at rest depends on how the backend stores the file.",
  "It prevents all persistence": "A sensitive value can still be present in state and saved plans. Limit access to both."
 },
 "t22": {
  "provider": "A provider configuration controls API access. A module’s location is a separate address.",
  "backend": "The backend selects where state lives. It cannot fetch a child module."
 },
 "t23": {
  "Read the root variable automatically": "A child has its own variable scope. A root input needs an explicit argument at the call site.",
  "Share a local value by giving both files the same name": "File names do not cross module boundaries. A local in the root stays in the root."
 },
 "t24": {
  "Set the module version to the alias": "A version selects module code. It cannot select a configured provider instance.",
  "Expose the credentials as an output": "An output can persist sensitive data in state. Pass the configured provider without exporting its credentials."
 },
 "t25": {
  "Rely only on the provider lock file": "The dependency lock file records providers. It cannot pin a remote module release.",
  "Set terraform.required_version to the module’s version": "The CLI version and the module release are independently selected."
 },
 "t26": {
  "Inside every .tf file": "Configuration files express intent. They do not become the default local state store.",
  "In the public provider registry": "The public registry distributes packages. It never receives local state by default."
 },
 "t27": {
  "Immediately remove the state lock": "The holder may still be writing. Removing a valid lock can allow conflicting updates.",
  "Retry with locking disabled": "Disabling locking lets writers race. Identify the operation holding the lock first."
 },
 "t28": {
  "Delete local state and apply": "Deleting the binding history can make existing objects appear absent. Preserve a secure recovery copy.",
  "Run terraform fmt to transfer state": "Formatting only changes source layout. It never migrates backend data."
 },
 "t29": {
  "A destroy plan": "A destroy plan asks what should be removed. The approved external edit must remain live.",
  "A provider upgrade": "Changing a plugin version does not record an out-of-band change in state."
 },
 "t30": {
  "Apply an identical name and hope it attaches": "An existing display name does not prove identity. Without an import Terraform can propose a new object.",
  "Remove the existing object first": "Deleting the live object causes disruption and defeats adoption in place."
 },
 "t31": {
  "terraform providers lock": "That command records provider selections and checksums. It cannot inventory managed objects.",
  "terraform fmt -list=true": "This lists configuration files needing formatting. It does not read the object bindings."
 },
 "t32": {
  "Publish a full state dump to a ticket": "A state dump can disclose values to everyone with ticket access. Collect only the needed diagnostic evidence.",
  "Permanently enable trace logging for all users": "Global trace logging increases exposure and volume long after the investigation ends."
 },
 "t33": {
  "An automatic production apply": "An automatic apply can change the service. The reviewer only needs a proposal.",
  "A state deletion": "Removing state neither previews a proposed change nor preserves the current bindings."
 },
 "t34": {
  "A resource description": "A description documents an intention. Nothing checks that a proposed region complies with it.",
  "An output marked sensitive": "A sensitive flag limits ordinary display. It does not block an unapproved destination."
 },
 "t35": {
  "A single shared state with two filenames for variables": "Different variable files can still act on the same state. Separate the run and state boundaries.",
  "A separate provider lock file per user": "The lock file selects provider packages. It provides no separation of run permissions or state."
 },
 "t36": {
  "Add cloud credentials to a root output": "A root output can expose the token in state. Authenticate through the supported CLI mechanism.",
  "Add a second backend alongside cloud": "A cloud block cannot coexist with another backend block. Choose a single state integration."
 },
 "p0": {
  "Preventive": "Prevention would stop the order. The customer was still able to pay.",
  "Corrective": "A corrective control would repair an effect after the event. This rule only reports it.",
  "Directive": "A directive tells people what to do. Here the system observed a particular transaction."
 },
 "p1": {
  "Test the rule only with blocked requests": "Blocked tests miss the cost of rejecting genuine orders. They do not specify when to revert.",
  "Increase cache time to reduce origin load": "Cache freshness changes origin demand. It does not define a safe response to checkout errors.",
  "Record only the planned deployment time": "A start time says when the change begins. Who can call it off, and based on which measurement?"
 },
 "p2": {
  "The issuer covers only the parent": "Issuer trust and hostname coverage are separate checks. A trusted issuer can sign a certificate for a different name.",
  "Aliases require a fixed IP": "A DNS alias can resolve correctly while the requested name still fails the certificate check.",
  "Wildcards need a dedicated server IP": "Several names can share an IP. The relevant evidence is how many labels precede example.com."
 },
 "p3": {
  "The curious employee": "The employee could act on the weakness. Removing one person would still leave the folder open.",
  "The salary information": "Salary records are the asset. Which configuration exposes them?",
  "The cost of a disclosure": "Cost describes the impact if disclosure happens. The question asks what makes disclosure possible."
 },
 "p4": {
  "Revenue through extortion": "Extortion would need evidence of a demand. The stated campaign supplies a different motive.",
  "Competitive intelligence gathering": "Intelligence gathering would need evidence that the group sought information. The manifesto highlights disruption.",
  "An unintentional disclosure": "A published claim of deliberate disruption weighs against an accident."
 },
 "p5": {
  "Vishing": "Vishing uses voice. The delivery channel here is a text message.",
  "Tailgating": "Tailgating requires physical entry behind someone else. Nobody crossed a doorway.",
  "Shoulder surfing": "Shoulder surfing relies on observing a screen or keyboard. Here the recipient was sent a message."
 },
 "p6": {
  "Remove the public directory listing": "Removing a listing can hide a link while the underlying service still answers requests.",
  "Change the service name only": "Renaming the endpoint does not remove the exposed software. Check whether it still responds.",
  "Suppress the alerts": "Silencing the alert only hides the observation. The old service remains reachable."
 },
 "p7": {
  "Single-account brute force": "A single-account attack would concentrate attempts on one identity. Here the pattern spans many accounts.",
  "Credentialed encryption": "Encryption protects data. The evidence describes failed authentication across accounts.",
  "A successful role elevation": "An attempt is not proof of a successful sign-in or permission change. Look for a separate success event."
 },
 "p8": {
  "Training data poisoning": "Poisoning changes learning inputs. This invoice influenced the assistant while it was processing a request.",
  "A physical hardware malfunction": "The behaviour tracks a written instruction in the document. Nothing indicates physical failure.",
  "Gradual model performance drift": "Drift develops across observations over time. This event follows a specific instruction in one input."
 },
 "p9": {
  "Replace failed host memory": "The cloud operator owns the physical host. The tenant still controls what runs in the virtual machine.",
  "Maintain physical building locks": "Facility access is the operator’s responsibility. The customer controls the guest system.",
  "Service the provider’s cooling system": "Cooling is part of the provider’s physical infrastructure. It does not keep the customer’s OS patched."
 },
 "p10": {
  "Trust the office network": "A managed device and an unmanaged device can share one office connection. The network alone cannot tell them apart.",
  "Base access only on the assigned role": "A role defines allowed actions. The same person can sign in from a noncompliant device.",
  "Use the encrypted tunnel as proof": "An encrypted path protects traffic. It cannot establish the patch level of its endpoint."
 },
 "p11": {
  "Disk encryption": "Disk encryption protects a powered-off drive. An authorised application can still display every digit.",
  "Data disposal": "Disposal removes the original record. The business still needs it for approved processing.",
  "Replication": "Replication makes another copy. Both views could still show the complete value."
 },
 "p12": {
  "RTO only": "Service returned in 18 minutes, inside the 20-minute limit. Calculate the age of the restored data separately.",
  "Both targets": "The data gap misses its target, but 18 minutes of downtime meets the recovery deadline.",
  "Neither target": "The copy predates the outage by eight minutes. That exceeds five even though service returned in time."
 },
 "p13": {
  "A passive detection sensor": "A passive sensor receives a copy. It cannot stop the original packet before delivery.",
  "A mirrored monitoring interface": "A mirror port observes traffic that has already taken its forwarding path.",
  "A collector of network traffic flows": "Flow records summarise conversations. A collector is outside the forwarding decision."
 },
 "p14": {
  "Change the recorded assignee and asset label": "Inventory changes identify the new custodian. They leave the old data on the device.",
  "Transfer the existing sign-in to the new user": "Reusing a sign-in breaks accountability and may preserve access from the former role.",
  "Remove the previous user’s desktop shortcuts": "Deleting shortcuts leaves files and cached credentials behind. Check retention obligations before erasing data."
 },
 "p15": {
  "Count recent support tickets": "Ticket volume can fall while an affected server remains exposed. Check that server directly.",
  "Check the approved installation window": "An approved window shows when work was allowed. It does not show the resulting build.",
  "Verify the vendor published a fix": "A published patch can exist while the affected service still runs an older version."
 },
 "p16": {
  "Declare the network free of incidents": "An empty dashboard may mean collection failed. Establish that a known event arrives first.",
  "Lower all rule thresholds": "Changing rule sensitivity cannot repair a missing source feed. Check each handoff first.",
  "Disable time synchronisation at the collector": "Unsynchronised clocks make correlation harder. Trace a test event with a known time and ID."
 },
 "p17": {
  "A separately managed password": "Two distinct passwords are both things the user knows. Which choice demonstrates control of an enrolled device?",
  "A memorised PIN": "Typing a PIN into a website adds a second knowledge check. A PIN used locally to unlock a key stays on the device.",
  "An additional personal knowledge question": "A personal fact is another piece of knowledge. The site needs evidence of possession."
 },
 "p18": {
  "More frequent retries": "More attempts can duplicate the action more often. How can the handler recognise an event it already processed?",
  "Additional execution privileges": "Broader rights expand what the automation can change. They do not distinguish retries.",
  "A longer retention window for logs": "Longer retention helps later investigation. It does not prevent the second execution."
 },
 "p19": {
  "Eradication": "Eradication would remove the underlying cause. Isolation alone leaves it to be investigated.",
  "Recovery": "Recovery restores normal operation. This device has just been separated from the network.",
  "Lessons learned": "Lessons learned follow the response. The team is currently limiting the spread."
 },
 "p20": {
  "The origin rejected R45": "R45 has zero upstream attempts. The forwarded request is R46.",
  "The browser failed to negotiate TLS": "The browser received an HTTP status over this HTTPS exchange. TLS had already succeeded.",
  "Both requests failed at DNS": "The recorded edge decision for R45 and upstream request for R46 both show progress beyond name resolution."
 },
 "p21": {
  "Policy statement": "A policy states the requirement. The operator needs the ordered actions to carry it out.",
  "Risk appetite statement": "Risk appetite sets tolerance for exposure. It does not tell an operator how to perform this task.",
  "Supplier NDA": "An agreement covers supplier obligations. It does not provide the internal sequence of steps."
 },
 "p22": {
  "£3,000": "£3,000 halves the cost per incident. The rate is two incidents in five years, or 0.4 per year.",
  "£12,000": "£12,000 is the total for both events. Spread that total over the five years.",
  "£30,000": "£30,000 assumes one event every year. The estimate gives only two across the entire period."
 },
 "p23": {
  "Extrapolate office findings across all services": "The office assessment covers a different environment. Check whether this product and its data flows were in scope.",
  "Rely on brand reputation": "Reputation provides no evidence that a particular control operated during the review period.",
  "Conclude the product failed its assessment": "An omitted product is unassessed by this report. An actual failure needs evidence from the product."
 },
 "p24": {
  "Replication": "Replication determines how many copies exist. First decide whether the service should collect this field.",
  "Availability": "Availability concerns whether data can be reached when needed. The identity document has no stated purpose.",
  "Non-repudiation": "Proof of who performed an action does not establish a need to collect the identity document."
 },
 "p25": {
  "The policy requiring production approval": "The policy establishes the rule. A release can happen without following it.",
  "Staging diagram": "A diagram shows the intended architecture. It does not link a real change to an earlier approval.",
  "Developer staffing records": "Staffing shows who was available. It cannot establish who authorised this release and when."
 },
 "p26": {
  "Trust a familiar voice": "A familiar voice can be imitated. Establish identity through a trusted channel.",
  "Call the number supplied by the caller": "A number supplied in the request can lead back to the same caller. Use an independently maintained directory.",
  "Accept knowledge of internal terms": "Internal vocabulary can appear in earlier correspondence. Verify authority before acting."
 }
}
 const reason=(key,label,explanation)=>{
  const why=reasons[key]?.[label]
  return why?'<b>'+htmlSafe(label)+'</b> · '+htmlSafe(why)+'<p>'+explanation+'</p>':explanation
 }
 function focus(selector){
  const el=$(selector)
  el?.focus?.({preventScroll:true})
  el?.scrollIntoView?.({block:'nearest'})
 }
 function record(id,choice,unsure=false){
  const log=state.study.responses??={}
  const day=Math.floor(Date.now()/86400000)
  const row=log[id]??={first:choice,day,revision:1}
  row.last=choice;row.due=choice!==0||!!unsure
  if(day>row.day&&row.delayed===undefined)row.delayed=choice
 }
 // These contrasts stay outside the scored banks and do not grant XP.
 const contrasts={
  n3:['Compare a client on port 51514 with a listener on port 443.',
   '443 → 51514 carries SYN and ACK for the outstanding opening request.','The original connection','The server acknowledges the client’s sequence number in this handshake.',
   '443 → 51515 carries SYN only. There is no outstanding request for that tuple.','A separate connection attempt','The destination port differs and there is no matching opening SYN.'],
  n6:['A host at 192.0.2.19/27 sends on an ordinary LAN. Its gateway is 192.0.2.1.',
   'The destination is 192.0.2.30. Which address is resolved?','The destination’s MAC','Both addresses belong to 192.0.2.0/27.',
   'The destination is 192.0.2.35. Only the default route matches.','The gateway’s MAC','The frame goes to the router. The packet keeps .35 as its destination.'],
  n15:['The authoritative A record now exists. A branch still reports a negative answer.',
   'A direct authoritative lookup succeeds. One recursive resolver reports 82 seconds left on its denial.','A cached denial','Changing the zone does not evict that resolver’s negative entry.',
   'A direct query to the authoritative server now returns NXDOMAIN too.','Check the published name and zone','The current authoritative answer also denies existence. Waiting for a resolver alone cannot fix it.'],
  t2:['Ticket R5 approves only the image TTL. The state serial and workspace match.',
   'Reviewed plan P9 changes image.input from 60 to 300. No other actions.','Apply reviewed P9','Use the exact approved artifact. Verify the output and repeat the plan.',
   'Plan P9 also destroys the shared workspace.','Hold the run','A matching lifetime does not authorise destruction. Reconcile and review a new plan.'],
  t5:['A remote backend reports an active lock for writer R8.',
   'The run log shows R8 is still applying.','Wait for R8 and coordinate','Concurrent state writers can overwrite each other. Replan after the writer finishes.',
   'R8 ended and the backend released the lock. The state serial advanced.','Refresh and replan','The earlier plan may be stale. Check the new proposal before applying.'],
  p20:['Two checkout responses have status 403. Match the records by ID.',
   'Q19 has BLOCK and zero upstream attempts.','Edge enforcement','The request stopped before any application call.',
   'Q20 has ALERT, forward and a matching application 403.','Application denial','The edge observed the request. Its forwarding log ties this denial to the application.']
 }
 function alternate(topic){
  if(contrasts[topic])return contrasts[topic]
  if(topic[0]!=='p')return cluePairs[topic]
  const q=plusBank.find(q=>!q.check&&q.u===Number(topic.slice(1)))
  return q&&['Apply the same objective to another case.',q.q,q.options[0],q.why,q.q,q.options[1],q.why]
 }
 function retry(id,topic){
  const row=state.study.responses?.[id]
  if(!row)return ''
  const history='First try · '+(row.first===0?'correct':'missed')+(row.due?' · Due for recall':' · Correct now')+
   (row.delayed!==undefined?' · Later recall '+(row.delayed?'missed':'correct'):'')
  const pair=alternate(topic)
  if(!pair)return '<p class=minor>'+history+'</p>'
  const side=topic[0]==='p'&&!contrasts[topic]?0:(row.first===0?1:0)
  const items=shuffle([0,1]).map(i=>btn(htmlSafe(pair[2+3*i]),"Feedback.transfer(this,'"+id+"','"+topic+"',"+side+","+i+")",'option')).join('')
  return '<p class=minor>'+history+'</p><details class=transfer><summary>Try a different case</summary><p>'+htmlSafe(pair[0])+'</p><strong>'+htmlSafe(pair[1+3*side])+'</strong>'+items+'<div role=status tabindex=-1></div></details>'
 }
 function transfer(el,id,topic,side,choice){
  const root=el.closest('details'),out=root.querySelector('[role=status]')
  const r=state.study.responses[id]
  if(r.transfer===undefined)r.transfer=side===choice
  if(side!==choice)r.due=true
  save()
  for(const b of root.querySelectorAll('button'))b.disabled=true
  out.innerHTML=notice(side===choice,htmlSafe(alternate(topic)[3+3*side]))
  out.focus()
 }
 return {reasons,record,reason,retry,focus,transfer}
})()
