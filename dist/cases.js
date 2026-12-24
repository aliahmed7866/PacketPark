const incidents=`Edge|Checkout returns 403|edge(5)|403 desk
A shopper tries to pay and sees “Access denied”. Did the shop receive the request?|Trace request R41. Which service returned the 403?|Match the policy action and upstream attempt count for R41 to identify where the HTTP 403 originated.
R41 · POST /pay · 403 · upstream_attempts=0|No request went to the shop.
R41 · policy P7 · action=deny|This is an enforced decision for the same request.
R42 · origin /pay · 200|R42 is a different request.
R41 · browser TLS · trusted|The secure connection worked. That alone cannot identify who refused access.
R40 · policy P7 · action=observe|A recorded match can be observation only. Check the action and ID.
Ask the security team to review P7 with a redacted request sample|A block is confirmed. Whether the request should have passed is still unknown.
Restart the payment server|This particular request never reached it.
Turn off P7 for all customers|An unverified report cannot justify removing protection everywhere.
Replay approved valid and blocked examples on staging, then monitor both outcomes|Preserve protection while testing the customer’s problem.
See whether the homepage loads|A different path can use different rules.
Check for zero blocks across the site|Legitimate security blocks should still happen.
Match identifiers before timestamps. A status code describes the outcome. The enforcement record tells you which component acted.
Edge|DNS still says the shop is missing|edge(1)|DNS lab
The shop is back online. Why do some phones still say the name doesn’t exist?|Which resolver still has a negative answer for shop.example.com in its cache?|Compare the authoritative and recursive responses for the same name (QNAME) and record type (QTYPE) after the DNS record was restored.
09:01 · authoritative · shop.example.com A → 192.0.2.8|The zone currently supplies an address.
09:02 · resolver A · shop.example.com A → cached NXDOMAIN · 82s left|This resolver remembers an earlier “name missing” result.
09:02 · resolver B · mail.example.com A → 192.0.2.9|Mail is a different hostname.
09:03 · shop · certificate valid|Certificate checks happen after finding an address.
09:03 · image cache · 92% hits|Web content and name lookups use separate caches.
Track affected resolvers through expiry and check for continuing failures|Preserve the working zone and measure the remaining impact.
Purge the image cache|The browser cannot reach the image server yet.
Keep changing the A record|New edits complicate recovery and do not erase existing negative answers.
Repeat the same lookup via resolver A after expiry and load the shop|Confirm recovery on the affected path.
Check the authoritative server alone|It already has the correct answer.
Use another device on resolver B only|A different path cannot prove resolver A recovered.
A resolver can remember that a name was missing. A corrected zone can therefore coexist with failures. If failures persist, compare authoritative servers and resolver behaviour.
Edge|Two encrypted connections|edge(2)|Certificate lab
The browser accepts the certificate, but the page fails. Which connection broke?|Check both TLS results for R61. What happened between the browser and the edge, then between the edge and the origin?|For R61, compare the client TLS result with the hostname and certificate names on the upstream connection.
R61 · browser → edge · shop.example.com · TLS OK|The browser successfully checked the edge.
R61 · edge → origin · expected media.example.net · certificate names old.example.net · mismatch|The upstream name is absent from the certificate.
R61 · HTTP 502|A gateway error has several possible causes.
R60 · old.example.net · TLS OK|Another connection used a different expected name.
R61 · DNS · media.example.net A 192.0.2.7|Finding a server does not verify its identity.
Ask the origin owner to align the approved server name and certificate|Check the intended name, the name sent during TLS and the certificate the server presents.
Renew only the visitor certificate|That leg already passed.
Skip origin identity checks|This would remove protection on the failing connection.
Test a fresh origin fetch with name and chain verification enabled|A fresh fetch exercises both connections.
Load a saved image from the edge|A cache hit can skip the origin.
Check certificate dates alone|An in-date certificate can identify the wrong host.
Think of two separate calls. The browser authenticates the edge. The edge must independently authenticate the upstream server when using verified HTTPS.
Edge|Whose receipt is this?|edge(3)|Cache simulator
One test shopper sees another shopper’s receipt. Which two records show how it happened?|Who placed the receipt in the cache? Who received that copy next?|Match the cache key on the first response to the later HIT. Compare the signed-in user with the receipt owner for both requests.
10:00 · user A · /receipt · key K · MISS → stored owner A|The shared copy came from A.
10:01 · user B · /receipt · key K · HIT → owner A|A different viewer received A’s data.
10:02 · user A · /logo · HIT|Public artwork can be shared.
10:03 · user B · /orders · BYPASS → owner B|This response belongs to the correct viewer.
10:04 · /receipt · status 200|A successful HTTP response says nothing about ownership.
Escalate possible exposure immediately and request scoped bypass plus purge under the incident plan|Preserve minimal evidence, stop fresh sharing, remove affected copies and involve privacy responders.
Only lower the lifetime to a minute|A single minute still permits unintended reuse.
Send unredacted receipts to a team chat|This risks another disclosure.
Confirm isolation with two synthetic accounts in both orders and check existing stored copies|Use distinct fixtures. Verify the route never reuses another account’s data.
Confirm the second request is fast|Speed says nothing about privacy.
Only test signed-out traffic|The reported issue requires two identities.
A cache key groups requests that may share an answer. Personal pages need an explicit safe caching policy. The sample shows one mix-up and cannot establish the full number affected.
Identity|A sign-in far from home|lab(7)|Help desk
A sign-in appears to come from another country. Could the company network explain the location?|Which records link session S8 to a recognised device and the company VPN?|Match the device ID and source IP recorded by the identity provider for S8 to the managed VPN’s device ID and exit IP.
S8 · identity · device D3 enrolled · key sign-in passed · 192.0.2.4|A registered device and verified factor support the explanation.
S8 · corporate VPN · device D3 · exit 192.0.2.4|The company gateway explains the apparent location.
S8 · IP location · distance 3900 km|Distance is the alert trigger. It cannot confirm physical travel.
S9 · device D4 · login denied|Different session and device.
S8 · browser language · English|A common setting gives little confidence about identity.
Check session activity and confirm with the user through a known channel|A VPN is plausible. Validate context before closing.
Declare a takeover from distance alone|The address can belong to a gateway.
Suppress all travel alerts for the company|This would hide unrelated cases.
Confirm the expected activity with the user and compare subsequent actions with their role|Document the decision and escalate if unexpected activity remains.
Verify the city name in a second location database|Both databases may locate the same exit point.
Check that no one else raised a ticket|Silence is weak evidence.
An IP address can describe a gateway. Correlate device, session, actions and an independent user check. Keep uncertainty visible.
Identity|An unexpected approval|lab(7)|Help desk
An employee denies signing in. Did the service give someone access?|Check whether the service opened a session for U7, then find what the account owner said when contacted separately.|Compare the session issuance record with the verified callback for U7. A sign-in prompt alone tells you nothing about whether access was granted.
11:07 · U7 · challenge approved · session S3 issued|A usable session was created.
11:09 · verified callback · U7 denies any sign-in|The account owner disputes the event.
11:05 · U7 · challenge declined|A rejected prompt alone does not establish access.
11:08 · U8 · session S4 issued|Different user.
11:04 · U7 · five prompts|Unexpected prompts are concerning but do not show that access succeeded.
Escalate urgently and have the identity team revoke affected sessions under the response plan|Preserve event IDs, assess scope and follow the approved account recovery procedure.
Wait for another approval before reporting|The disputed active session needs prompt action.
Only tell the user to change the password|Existing sessions may remain active after a password change.
Check session invalidation, later activity and authorised access after recovery|Look for continuing access and review changes during the disputed session.
See if the prompts stopped|An existing session may no longer need prompts.
Check the account display name|The name can stay the same during misuse.
Separate attempted access from issued access. Preserve the original timeline. Never ask a user for a password or a verification code.
Identity|When temporary access expires|workshop(6)|Team access
A contractor’s permission to edit the live site ended at noon. Can they still make changes?|Compare the expiry time in approval J8 with the permissions U2 has after noon.|Check U2’s effective production role after the exception expired. Include permissions inherited from group membership.
11:00 UTC · approval J8 · U2 editor expires 12:00 UTC|This sets the approved boundary.
12:14 UTC · U2 · effective production editor via group G5|The group still grants the privilege after expiry.
12:13 UTC · U2 · direct grants none|Group permissions can still apply.
12:01 UTC · U3 · viewer|Different principal.
12:10 UTC · U2 · no recorded edits|Unused access is still access.
Request removal of the expired grant through the group owner and review activity since expiry|Check for a documented extension and preserve the user’s legitimate access.
Delete the entire group|Other authorised users may depend on it.
Close because there are no direct grants|Effective access includes inherited roles.
Recheck effective access and confirm intended read access remains|Verify both removal and continued legitimate work.
Look for a completed ticket only|A closed request is not proof of access removal.
Only inspect the direct grants list|That list already omitted the relevant path.
Least privilege includes time as well as scope. Review the final permissions a person receives through all paths.
Operations|An empty alert chart|lab(7)|Help desk
The dashboard shows no alerts. Is the sensor still recording events?|Find the newest event on sensor E4 and the last one the collector received.|Compare E4’s local events with the collector’s last ingestion time. Could a delay explain the empty chart?
14:10 · E4 local · event 981 written|The source is still producing records.
14:11 · collector E4 · last accepted 13:20 · queue 440|Records are waiting before they reach the central system.
14:10 · alert chart · 0 matches|An empty chart could mean no events or no data.
14:09 · E5 · event accepted|A different sensor still works.
14:02 · dashboard login OK|Access to the dashboard cannot prove data freshness.
Report a visibility gap and ask the collection team to preserve and drain the queue safely|Identify the blind window and arrange alternate monitoring during recovery.
Mark the period incident-free|You lack complete evidence.
Erase queued records to reset the counter|That could destroy the evidence needed for review.
Trace event 981 into the central view, check gaps and confirm fresh events arrive|Verify historical coverage and current latency separately.
Check that the queue reaches zero only|A dropped queue also reads zero.
Refresh the dashboard once|This cannot confirm the missing period was backfilled.
Compare event time with arrival time. A delayed feed can make a quiet dashboard misleading. Reassess the blind window once logs arrive.
Operations|An isolated laptop|lab(3)|Network segmentation
The team blocked a laptop’s network access. Which two records support keeping that block in place?|Find the confirmed incident and the same laptop’s connection attempt after isolation.|Match the endpoint team’s finding for H2 with the blocked outbound attempt after containment.
15:01 · H2 · endpoint team confirms unsafe file execution|A responder verified the event on this host.
15:06 · H2 · outbound attempt blocked after isolation|Activity continues. The record shows an attempt, not successful transfer.
15:07 · H3 · outbound allowed|A different device.
15:02 · H2 · battery low|A power warning does not establish compromise.
15:08 · H2 · no successful transfers in one feed|One negative observation cannot establish a clean endpoint.
Keep isolation in place and escalate to endpoint responders with timestamps|Let authorised responders preserve evidence, investigate scope and decide recovery.
Reconnect it to see if the warning returns|That could expose other devices.
Wipe it immediately without coordination|This may destroy evidence and exceed your role.
Require responder clearance, a validated clean state and monitored restoration|Use the approved return-to-service checks.
Confirm the laptop boots|A working operating system can still be unsafe.
Use a single blocked event as proof of cleanup|Containment and eradication are different outcomes.
Report the distinction between attempted and successful communication. A blocked event is useful evidence of a control working, not proof that the cause has gone.
Delivery|The wrong network|releaseDM(6)|Staging ticket
The team approved a test. Would this plan change the live site?|Compare the approved and planned networks for change C7.|Check the Delivery Manager activation target for C7 against the approved network and version pair.
C7 · approval · staging only · versions 4 and 2|The change record limits scope.
C7 · plan · network AKAMAI_PRODUCTION · versions 4 and 2|The plan targets the live network.
C7 · environment name live|A label alone does not determine the activation network.
C7 · validation passed|Valid syntax cannot check the change approval.
C6 · production approved|A separate change has separate authority.
Hold the change, correct the target and request a new plan review|A preview gives you a chance to stop an unintended live release.
Apply because the versions match|The target also matters.
Rename the environment and leave the network unchanged|The activation target would still be production.
Verify the corrected plan, staging result and unchanged production baseline|Check the intended effect and the boundary that must stay untouched.
Check for a green pipeline alone|A pipeline can successfully do the wrong thing.
Check that the hostname still exists|Existence does not tell you what was activated.
Validation checks structure. A plan shows intent. An approval grants a limited scope. Compare all three before a change.
Delivery|A saved plan in a shared folder|workshop(4)|State lab
A saved file may contain a password. Who can read it?|Check the scanner result for file A9 and the list of people who can open it.|Use the classification result and access control list for Terraform plan A9 to assess potential exposure. Keep the credential out of the report.
A9 · scanner · credential field present · value withheld|The simulated scanner reports sensitive content without exposing it.
A9 · access list · all contractors can read|The audience is wider than the release team.
A9 · console preview · sensitive value hidden|The terminal display is not the saved plan.
A8 · private artifact|A different file.
A9 · download audit unavailable|Missing history cannot prove who accessed the file.
Escalate, restrict access through the owner and coordinate rotation if exposure is plausible|Keep safe metadata and assess access history. Avoid copying the credential.
Paste the plan into a public issue for review|That could spread the sensitive value.
Rely on the hidden terminal value|Saved plans can contain unredacted sensitive input.
Check effective readers and any required credential replacement with the owners|Confirm access is limited, old credentials are retired when necessary and dependent services work.
Confirm the job name changed|Renaming does not change permissions.
Only delete your local copy|The shared artifact would remain.
Treat plan and state files as sensitive. Separate possible exposure from confirmed use. Never include secrets in a handover.
Delivery|Errors after a release|playCDN()|Version sandbox
A release finished, but some shoppers see errors. What changed for those shoppers?|Find the new version and compare error rates for the same group before and after release.|Compare the rollout cohort’s 5xx rate before and after activation. The timing alone cannot establish the cause.
16:00 · cohort A · v7 → v8 active|This pins the change to a time and group.
16:05 · cohort A · errors 2/1000 → 80/1000|The rate rose from 0.2% to 8% in the affected group.
16:03 · cohort B · v7 · 2/1000 errors|Useful comparison, but it does not measure the impact in A.
16:00 · pipeline · completed|A successful change operation cannot establish customer health.
16:06 · cohort A · 1 support ticket|One report cannot quantify the change in error rate.
Pause expansion and involve the release owner to assess an approved rollback|Compare cohorts and preserve evidence. There is enough impact to act before the root cause is certain.
Declare v8 the proven root cause|A simultaneous upstream problem is still possible.
Expand to all users to get more data|That risks widening customer impact.
Measure cohort A against baseline after mitigation and check representative purchases|Verify both customer outcomes and the metric over a meaningful window.
Read the rollback job status alone|A successful operation may leave the problem unresolved.
Only check cohort B|The affected group needs its own verification.
A change can be correlated with impact without being the root cause. State the denominator, affected population, time and what remains uncertain.`.split('\n').reduce((a,line,i)=>{if(i%14===0)a.push([]);a.at(-1).push(line.split('|'));return a},[])
