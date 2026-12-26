// Short transfer reminders for review. Keep the challenge and the scored checks independent.
const filmTakeaways=Object.fromEntries(`
n0|If the bytes match, open the same file in another viewer to isolate how it is being interpreted.
n1|Trace every dependency of a local task. A printer can be nearby while its sign-in service is online.
n2|For each layer, identify who controls the setting. Moving to a hosted service can change that answer.
n3|Write down the destination address, transport and port. A successful test covers that combination.
n4|Check both ends against the fibre type, distance and loss budget. The least capable part limits the link.
n5|For a full mesh of n sites, count n × (n − 1) ÷ 2 links. One new site adds n more links.
n6|For an ordinary /27 LAN, 5 host bits give 2⁵ = 32 addresses. Reserve two and count the gateway too.
n7|Test the change again after a restart or automation run. That tells you which configuration persists.
n8|First discard routes that miss the address. Among matching routes, choose the longest prefix.
n9|Trace the affected VLAN hop by hop. A working second VLAN only proves that part of the link works.
n10|Check signal strength and channel use separately. Even a strong signal can spend time waiting.
n11|Draw the whole path to the service. Its usable backup time ends when the first essential device loses power.
n12|Place backups on a timeline with the fault. Practise restoring a copy from a known working point.
n13|Compare like periods first. Then subtract the completion rate from the arrival rate to see how fast a queue grows.
n14|RPO asks how much recent data you can lose. RTO asks how long the service can be unavailable.
n15|A clock error can make a valid certificate look early or expired. Compare the device clock with a trusted source.
n16|Look up the route for each destination. A connected VPN can carry only part of a device’s traffic.
n17|Authentication establishes identity. Authorisation determines what that identity can do to this resource.
n18|Compare requests, completed work and errors over the same interval before classifying a traffic spike.
n19|For a first-match policy, trace one allowed and one refused example from the top of the list.
n20|Time each stage of one request. Use a shared request ID to connect client delays with server events.
n21|Check each device against its port limit, then add the demand across all ports and compare it with the switch budget.
n22|Test a neighbour, the gateway and a remote address in order. Investigate the first boundary that fails.
n23|Latency measures delay. Jitter measures variation in delay. Compare individual arrival times with their deadlines.
n24|A learned address points towards a device. Follow each uplink until you can confirm the physical endpoint.
e0|Count edge requests and origin requests separately. A cached response can finish a visit at the edge.
e1|An alias and the address it points to have separate lifetimes. Track the expiry of each answer.
e2|Start with the hostname the client requested. Check the certificate presented on that specific connection.
e3|Expiry ends freshness. A 304 response to a conditional request can let the cache reuse its existing body.
e4|Check the active version and a visible change in the response on the intended network.
e5|Follow one request ID across the edge and origin. Find the decision that produced its response.
t0|Compare the names and resource addresses in a plan. Equal totals can hide a creation and a deletion.
t1|Validation checks the configuration. Planning can still need permission to read existing resources.
t2|Review the exact plan you intend to apply. A saved plan captures the inputs used when it was made.
t3|Carry the unit through each calculation. Check both the input field and the value in the plan.
t4|A reference to a module output passes a value and tells Terraform what the consumer depends on.
t5|A lock protects a state operation. A later state change can still make a previously saved plan stale.
t6|Match the remote object ID with the intended Terraform address before import. Review the resulting plan.
t7|Read the workspace, state and inputs together. The same configuration can describe different changes.
d0|Use the full provider source address to identify the provider and the lock file to check its selected version.
d1|Match the account and workspace ID before relying on a display name.
d2|Draw an arrow for each required input. Independent branches can run together once their inputs exist.
d3|Test just before and at the freshness boundary. Test a private response separately for accidental sharing.
d4|Identify exactly which version changed and which companion version stayed in place.
d5|Keep the intended hostname in the test. A single edge address can serve different sites.
d6|After activation, compare what visitors receive for two distinct requests with what you expected.
d7|Refresh updates Terraform’s view of the remote object. Change the configuration to make an approved fix persist.
d8|Record the exact pair of versions you tested. Changing either part creates a new combination to verify.
l0|A missing DNS request may mean the answer is still cached. Check the remaining lifetime before tracing the next step.
l1|For a block of size B, the last address is start + B − 1. The next block begins at start + B.
l2|A longer prefix only takes priority when its range includes the destination.
l3|Compare the VLANs allowed at each end of a trunk. Only their overlap can pass through both ends.
l4|Compare airtime for equal amounts of data. A slower client can use a larger share of the channel.
l5|Measure recovery until the service meets its agreed usability test. Include the time spent verifying it.
l6|For a rule that requires every condition, record the outcome of each check before deciding.
l7|Change one thing per test. Compare a different device on the same network and the same device on a different network.
l8|Check the combined peak when devices start together as well as their normal power draw.
l9|For a direct TCP reply, the source and destination ports swap places. Match the addresses as well.
r0|Separate a missing DNS name from an existing name with no record of the requested type.
r1|A shorter TTL helps future lookups. A resolver may keep an earlier answer until its original lifetime ends.
r2|A wildcard like *.example.com covers one label in that position. Check the base domain separately.
r3|A fresh hit can hide a broken connection to the origin. Compare a hit with a request that needs the origin.
r4|If a request detail changes a shareable response, ensure the cache distinguishes those variants.
r5|Treat each retry as a separate attempt. Match its ID, timestamp and result before explaining a failure.
r6|A rule match can generate a log without blocking a request. Find the action that actually ended processing.
r7|Trace a response back to the active version and the time the stored copy was made.
s0|A 403 tells you access was refused. Use matching decision records to establish where and why.
s1|Remaining freshness equals the original lifetime minus elapsed time. Check again when the saved answer expires.
s2|The visitor and the edge can be separate TLS clients. Each validates the name on its own connection.
s3|Use two authorised test accounts with distinct markers to verify that private responses stay separate.
s4|A location estimate describes a network address. Check the device and gateway session before inferring travel.
s5|Declining a sign-in prompt stops that approval. Check existing sessions and recent activity separately.
s6|Trace all active grants, including inherited group membership, to establish effective access.
s7|Check that monitoring is receiving expected events before treating a quiet chart as evidence.
s8|Define a network exception by source, destination and service. Verify both the allowed flow and a nearby refusal.
s9|Match the build number and target environment to the version actually serving visitors.
s10|Export only the fields needed for the task. Reopen the exported file and inspect what it contains.
s11|Failure rate = failed attempts ÷ total attempts in that group. Compare groups before combining them.
b1|Read the action and the before-and-after values. A fresh plan after the change can show any remaining differences.
b2|A missing key can trigger a default. An explicit zero is still a supplied value.
b3|Trace the module’s provider mapping back to the account that will receive the change.
b4|Compare declared intent, recorded state and the live value. Agreement between two can hide a difference in the third.
b5|Import links an existing object to an address. A conflicting configuration can still propose replacing it.
b6|Tie an approval to the reviewed run and revision. Recheck both after any change.
b7|Use terraform plan to propose changes and terraform show to inspect a plan you already saved.
b8|Trace the hostname to the active configuration, then check which rule matches the request.
b9|An unknown value can describe a valid dependency. Identify which operation will supply it.
b10|HTTP 202 means accepted for processing. Follow the job ID to a final result before considering a retry.
b11|Classify a response by its contents and who may see it. A filename extension alone cannot establish privacy.
b12|Preserve the real hostname when testing a different route. Verify the intended site in the response.
b13|Compare the response body and variant for each request. Different content can have the same success status.
b14|Pair a test of the intended change with a regression test of a behaviour that must stay the same.
b15|Match the test to the claim. A successful public file request gives no evidence about a private receipt.
b16|Decide the rollback threshold before release. After restoring the previous version, repeat the original service test.
w0|For a SYN with no data, the acknowledgement is the sender’s starting number plus one. Each direction counts separately.
w1|A frame addresses the next local hop. The packet carries the final IP destination across a routed path without translation.
w2|Check address validity and default-router lifetime separately. A host can retain its address while its route changes.
w3|A translated port directs a reply only while its mapping is valid. Check the mapping at the time the reply arrives.
w4|Trace the forwarding links before and after convergence. A standby path can restore reachability after a brief gap.
w5|A missed renewal can leave time on the lease. The client must stop using the address when the lease expires.
w6|A missing-name response can be cached. Count from when the resolver saved the failure, even if the name now exists.
w7|Match both addresses, both ports, the protocol and the connection state before treating traffic as a reply.
w8|Maximum payload = path MTU − IP headers − transport headers. Account for any extra headers on that path.
w9|For a certificate wildcard, count labels. One wildcard at the left covers exactly one level of subdomain.
w10|DMARC needs an aligned SPF or DKIM pass. Compare the authenticated domain with the visible From domain.
w11|Check the person, action and specific record together. Two people with the same role can own different records.
w12|Pair a blocked test with a permitted test against the same working service to isolate the policy’s effect.
w13|Verify the running version on every instance. A single successful request can miss an older server.
w14|Passkeys are scoped to a relying party ID. An unrelated site cannot inherit that identity by copying the design.
w15|Check which session was revoked. Test the removed session and one that should still work.
w16|Correct known clock offsets before putting events in order. Add the missing seconds to a slow clock.
w17|Start with the smallest set of fields that identifies the event. Review the attachment as well as the message.
`.trim().split('\n').map(line=>line.split('|')))
