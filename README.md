# Packet Park

An interactive study lab for Network+ N10-009, Security+ SY0-801, Terraform Associate 004 and Akamai Delivery Manager. Switch between Plain English, Guided and Technical explanations as you study.

## Release and checkout practice

[Ship a safer cache rule](https://packetpark.pages.dev/#route/release) takes one R5 candidate through rules, staging, regression and a rollback rehearsal. The image is `assets.example.com/logo.svg` with a separate key for each size and a 300-second lifetime. Compare the first failing run with the repair. Inspect the 299, 300 and 301 second traces, then check the same live v1 and web v1 pair. The standalone [R17 practice](https://packetpark.pages.dev/#course/testing/b14) uses one hour. The [cache lab](https://packetpark.pages.dev/#course/edge/e3) is a separate 60-second exercise.

[Checkout](https://packetpark.pages.dev/#route/checkout) ends with three handover decisions. The draft is optional. Use fictional information only. Older completions keep their XP. Each scenario tracks its own evidence.

**Explore** shows the result. **Predict an outcome** hides it until you make a choice. Today remembers the selected worked example and its last experiment per profile. The short checks explain the selected answer. First attempts, retries and later recall are recorded separately from earned credit. The extra comparison cases are unscored.

## Worked examples in the course paths

Try the [TCP handshake](https://packetpark.pages.dev/#course/network/n3/w0), [negative DNS caching](https://packetpark.pages.dev/#course/network/n15/w6) or [passkeys](https://packetpark.pages.dev/#course/security/p17/w14). Watch a short example, change one detail and check the new picture and explanation. Open **How it works** to read the principle in your chosen explanation style. Use the topic buttons to return to the original overview or open a related film.

| Course | Where to find the new examples |
| --- | --- |
| [Network+](https://packetpark.pages.dev/#course/network) | Open a connection with TCP, find a gateway with ARP, separate IPv6 addressing from routing, follow NAT port mappings and explore Spanning Tree. Then follow a DHCP lease, time a cached DNS error, test a stateful firewall and find a path MTU. |
| [Security+](https://packetpark.pages.dev/#course/security) | Check a certificate hostname, read an email authentication result, test access to a receipt and compare network segments. Then verify a patch, identify a passkey’s scope, revoke a session, correct a copy of a log timeline and minimise the data in a support ticket. |

Find topics from **Courses** or open **Worked examples** on a course outline. Each example has a three-scene film, a prediction, a short experiment and a final check. These examples have 42 outcomes. The opening Network+ and Security+ lessons add six more. All use fictional data. Correct film answers appear under the course, independently of the 124 course steps, XP and exam scores. The 18 glossary entries follow the existing ones so pinned cards retain their IDs.

The networking examples draw on the specifications for [TCP](https://www.rfc-editor.org/rfc/rfc9293.html), [ARP](https://www.rfc-editor.org/rfc/rfc826.html), [IPv6 neighbour discovery](https://www.rfc-editor.org/rfc/rfc4861.html), [SLAAC](https://www.rfc-editor.org/rfc/rfc4862.html), [port translation](https://www.rfc-editor.org/rfc/rfc3022.html), [DHCP](https://www.rfc-editor.org/rfc/rfc2131.html), [negative caching](https://www.rfc-editor.org/rfc/rfc2308.html) and [IPv6 path MTU discovery](https://www.rfc-editor.org/rfc/rfc8201.html). See also [Cisco’s Spanning Tree guide](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst2960cx_3650cx/software/release/15-2_4_e/configurationguide/b_1524e_consolidated_3560cx_2960cx_cg/b_1524e_consolidated_3560cx_2960cx_cg_chapter_01110.pdf#page=11) and [NIST on stateful inspection](https://csrc.nist.gov/glossary/term/stateful_inspection).

Security references include [TLS service identity](https://www.rfc-editor.org/rfc/rfc9525.html), [DMARC](https://www.rfc-editor.org/rfc/rfc9989.html), NIST guidance on [authentication](https://pages.nist.gov/800-63-4/sp800-63b.html), [patch management](https://csrc.nist.gov/pubs/sp/800/40/r4/final) and [incident response](https://csrc.nist.gov/pubs/sp/800/61/r3/final), plus OWASP guidance on [authorisation](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html), [session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) and [logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html).

Run `node tests/walks.cjs` for the examples and navigation. The **Check lesson screens** workflow runs all JavaScript tests and exercises a synthetic profile in Chromium at five viewport sizes. It uses local files, mock responses and a silent audio fixture. No sign-in is required.

## Security+

[Start Security+](https://packetpark.pages.dev/#secplus) for 27 introductory lessons across all five SY0-801 domains. Each has three depths, key terms, a teach-back prompt, a check and links to related material. The track has its own map and leaves the original 92 level IDs intact. Progress belongs to each profile across linked devices.

[Five simulations](https://packetpark.pages.dev/#secplus/labs) cover change control, AI, recovery, edge log analysis and risk. [Practice](https://packetpark.pages.dev/#secplus/practice) draws on 108 original cases separate from the 27 checks. A 37-minute mini mock draws 37 items, distributed 6, 9, 7, 10 and 5 by domain. Its timer continues after you leave. Revisit missed or flagged questions after submission. Scores are for study only. Consult the [official objectives](https://assets.ctfassets.net/82ripq7fjls2/6TYWUym0Nudqa8nGEnegjG/efe4d00ab0b7980a594b83edf67db802/CompTIA_Security__SY0-801_Exam_Objectives__2.0_.pdf) for full scope.

## Simulator arcade

Open [Labs → Simulator arcade](https://packetpark.pages.dev/#sims). Each new lab has five predictions and an experiment. Try a setting, follow the moving packet, then change one thing. The result shows what stayed the same or changed. Each run starts from the displayed inputs. Under the hood explains the assumptions and links to references.

- In [Which shop opens?](https://packetpark.pages.dev/#sims/launch), keep staging ready and switch from a tester to a shopper. Follow [Is version 2 live?](https://packetpark.pages.dev/#sims/rollout) to check when a release actually reaches production.
- Compare Terraform plan, apply and refresh-only in [Three copies, one shop](https://packetpark.pages.dev/#sims/drift). In [Race the build](https://packetpark.pages.dev/#sims/order), connect a Delivery Manager environment to its workspace and try a slower schedule.
- Trace separate HTTPS connections in [Two locks, one photo](https://packetpark.pages.dev/#sims/locks). Read the evidence in [Who sent the 403?](https://packetpark.pages.dev/#sims/denied), then distinguish sign-in and permission in [Can I deploy?](https://packetpark.pages.dev/#sims/access).
- In [Pick the next hop](https://packetpark.pages.dev/#sims/routes), compare a specific network, a broader route and a default. Then revisit the two clocks below.

All examples are local simulations. They use no credentials and issue no infrastructure requests. Checkmarks and stars are stored per profile and count separately from course completion and XP. The diagrams support reduced motion. Run `node tests/sims.cjs` to check all 96 combinations, the eight goals, 40 predictions, saved progress and course links.

## Review and experiment

[Review queue](https://packetpark.pages.dev/#review) brings together missed and flagged questions from Network+, Security+, Terraform and the application tests. Choose up to five at a time across subjects or expand a subject for a focused round. Each round saves your place and the order of the options on this profile. If you guessed, select **Keep for review** before checking. A correct answer without that selection clears the question. The original test score stays intact. Review holds back questions in unsubmitted test attempts. Flashcards follow a separate schedule.

[Two clocks, one shop](https://packetpark.pages.dev/#clocks) is a fictional shop migration with six predictions. Try the experiment at 12:01. Change only the DNS lookup, then only the cached photo. Notice how a customer can reach the new address and still see an old image. Every test restarts from noon. A saved DNS record has 120 seconds left and the edge response has 300. This single-edge simulation excludes browser caching, prefetch and stale serving. It makes no live configuration changes. The extra exercise tracks solved predictions separately from the 124 course steps.

Each [work scenario](https://packetpark.pages.dev/#routes) now links to flashcards chosen from its lessons. A recall in a scenario updates the same card in the main deck. After starting a course, **Practice** offers a relevant short set, deck or saved test. The other certification sets remain available under **Quick sets & Network+ domains**.

Run `node tests/practice.cjs` from the repository root to exercise the 372 existing questions and tickets eligible for review, all five scenario decks, daily Stretch mode and the two-clock model.

## Practice catalogue

[Network+ exam room](https://packetpark.pages.dev/#exam) includes 80 scenarios across 25 objectives and four multi-step tickets. The 15-minute set samples two scenarios per domain and two tickets. The [Security+ practice room](https://packetpark.pages.dev/#secplus/practice) has four practice cases per objective. Each room has an untimed five-question mix and a **Practise by domain or topic** menu.

Timed and short sets prioritise fewer previous answers within each domain. Topic and domain sessions include the full selected set. A submitted blank counts against the score and enters review but stays fresh for selection. Counts belong to each learner profile. Older Network+ profiles retain their recorded attempts. Earlier Security+ builds kept individual choices only for the last submission, so earlier aggregate scores stay visible but cannot reconstruct a complete per-question history.

The [CertBase directory](https://github.com/certbasepro/comptia-certification-questions) was a reference for comparing catalogue scope. The additions are original exercises mapped to Packet Park’s N10-009 and SY0-801 lessons. No CertBase questions or external requests are needed. Run `node tests/catalogue.cjs` for coverage, ID stability, sampling, scoring and profile tests.

## Private access

[Packet Park](https://packetpark.pages.dev/) is invite-only. On a registered browser, sign in with your six-digit PIN. Older profiles can use their original PIN and choose **Switch to 6 digits**. Changing a PIN requires the current PIN. Tap your avatar to edit your profile, check when the session ends or **Lock now**.

Only the owner can create or manage guests. Access management requires a successful owner PIN check within the last 30 minutes, even during a longer study session.

- **Create a guest profile** lets you choose a name and avatar. Share the single-use link and give the six-digit setup PIN separately, for example by phone. Both expire after three minutes. Five incorrect attempts disable the pass. Anyone with both can activate it without another approval. The guest chooses a different private PIN on their own device and is signed in immediately. The owner can prepare several passes at once. Closing the profile panel hides the credentials. Cancel and reissue any lost pass.
- **Invite with manual approval** sends a single three-minute link. The guest opens it in a regular browser, optionally enters a display name and taps **Request access**. A checked link is still unused until the guest sees **Request sent** with an eight-character number. The owner checks that number privately and approves the device within five minutes. The guest has a further five minutes on that same browser to choose their own PIN. They can edit their name and avatar after joining. Creating another manual link cancels the previous unused manual link.
- Open **Guests** and search by name or short pass ID. Expand an active pass to update its name or avatar while keeping the same PIN, device and progress. You can also revoke access there. Each browser profile can hold one active pass. Learning data is stored per member ID. A new guest pass has a new ID and does not restore old progress.

Use a personal browser profile. Clearing cookies loses the device pass. Guests need a new invitation after revocation. The original owner can import pre-profile progress from the original browser. Linked devices keep local copies of learning data, including notes, in browser storage. Do not use sensitive data. The access controls cover this hosted app, not previously published source or copies.

## Use one profile on multiple devices

1. On a device where you are signed in, open **Avatar → Settings → Devices → Add a device**. Confirm your existing six-digit PIN and tap **Get code**. Older profiles need to upgrade their PIN first.
2. On the new device, open [Packet Park](https://packetpark.pages.dev/) in a regular browser or the installed app and tap **Link this device**. Enter the 12-character code and the same PIN. Give the device a name and choose how long to stay signed in.
3. Tap **Link and sign in**. Both devices can stay signed in. The profile, avatar, role, daily goal and study record follow you to the new device.

Keep the code and PIN private. A device code expires after three minutes, five attempts, cancellation or its first successful use. Only one code is current per profile. Replacing the code or ending the issuing session invalidates it. A code links a device to your own profile, including its permissions. Guests need their own invitation from the owner.

**Devices** lists linked browsers and their sign-in state. **Lock now** ends the current session. **Remove** requires your PIN and withdraws the other browser’s pass. Changing your PIN removes all other devices. Revoking a guest ends access on every device. These actions leave local learning data on that device. If you clear cookies, use another linked browser to get a new code. A PIN alone cannot restore a lost pass.

### Bring your progress across

Open each browser and installed app you used to study, online and signed in to the same profile. Check **Progress** or **Avatar → Settings** for **Progress synced** on each one. Wait for this message before clearing any site data. Original saves stay in their browsers as recovery copies. A new guest invitation creates a separate profile.

Completed lessons, lab work, Delivery Manager tickets, XP, streaks, drills, saved notes, mock results, review queues, flashcard schedules and unfinished rounds sync automatically. Short Network+ and Terraform quizzes resume in **Practice**. Timed tests keep their original deadlines. Video position and unsubmitted flashcard guesses stay on the current screen.

When both devices are open, updates arrive with the normal access check or when you return to the app. You can tap **Sync** to check immediately. Open lessons update when you return to a main tab so you can finish what you are doing. In **Progress → Backups** you can switch between conflicting notes or unfinished attempts, or export your own study record. Use fictional case notes only and keep exports private.

**Lock now** leaves drafts and recovery copies in this browser. **Settings → Sync, clear local work and lock** checks the online revision first. Close other tabs before using it. It deletes this profile’s local journals and recovery copies, including legacy owner storage only for the owner. It keeps the online record, linked device, downloads and other profiles. Recovery copies can contain work that never synced.

If a connection drops, leave browser data intact. Sign in to the same profile online to retry. When browser storage is unavailable, keep the app open until it confirms an online save. If a save needs attention, export a copy before closing.

## Access request alerts

Use **Avatar → Guests → Access requests** for manual invitations. The owner sees a badge and a **Review** button while studying. The visible app checks about once a minute and checks again when it returns to the foreground. Tap **Refresh** to check immediately. The guest can copy the eight-character request number. Confirm it privately and enter it before accepting. A declined or expired request needs a fresh invitation. Passes created with a one-time setup PIN activate directly.

For optional background delivery use **Guests → Phone alerts → Enable phone alerts** on the owner's device, allow notifications, then **Send test alert**. Alerts use empty Web Push messages. The notification contains no identifying information and opens Guests after any required PIN check. Background delivery depends on the phone, browser, permissions and network. Requests still appear in the app if push fails. **Turn off alerts** removes the saved endpoint. The app stores the subscription endpoint and the application's signing key in the private D1 table `owner_alerts`. Apply that table definition from `access/schema.sql` when upgrading.

## My pass and Stamp Trail

Tap your avatar to see XP, completed levels, streak and stamps. Pick one of four pass colours or tap a milestone to learn how to earn it. Use **Daily goal → Change** under **My pass** or **Settings** to adjust your target. **Settings** also contains the name, avatar and PIN controls.

Start **Stamp Trail** from your pass or Practice. Each of the 16 routes awards a stamp once you answer all its questions correctly. Missed questions return with shuffled choices. Use **Study this topic** for a refresher. The current round and stamps are saved per profile. These practice rounds do not affect mock test scores.

The 79 original scenarios include one for each of the 25 numbered [Network+ N10-009 objectives](https://assets.ctfassets.net/82ripq7fjls2/113XqW3JHT7AlIU33M63I0/af42da2af7383a38f318bad10aa9afbd/Network_Plus_N10-009_Exam_Objectives.pdf), one for each of the 37 [Terraform Associate 004 sub-objectives](https://developer.hashicorp.com/terraform/tutorials/certification-004/associate-review-004), and 17 for applied work including [Akamai Delivery Manager](https://techdocs.akamai.com/delivery-mgr/docs/welcome), automation and defensive testing. The tests check the objective IDs and lesson links. Use the chapters, labs and mock tests for deeper practice.

## Install Packet Park

- **iPhone or iPad** · Open a private invitation in a regular Safari tab and finish joining there. While signed in, tap **Install app** to see the illustrated guide. In Safari choose **Share → Add to Home Screen**, enable **Open as Web App** if offered, then tap **Add**. Depending on the Safari layout, Share may be inside More or the page menu. If the action is missing, scroll down in Share and choose Edit Actions.
- **Already installed before joining?** · Open the Home Screen icon. An unlinked app accepts a fresh invitation from the owner. Paste the complete link into the invitation field. The normal expiry, owner approval or setup PIN still applies. Used links cannot be redeemed again.
- **Mac** · In Safari on macOS Sonoma or later, choose **Share → Add to Dock → Add**.
- **Android** · After signing in with Chrome, tap **Install app** and follow Chrome’s prompts.

[iOS and iPadOS 17.2 or later](https://webkit.org/blog/14787/webkit-features-in-safari-17-2/) can copy the sign-in cookies when you install. Safari and the installed app have separate storage. Open each once while signed in to import older work. If the installed copy is unlinked, tap **Link this device** and generate a code in the original browser. If both contexts inherited the same pass, they share one session and lock together. On iPhone or iPad, optional owner alerts require the installed app and iOS or iPadOS 16.4 or later. See [Apple’s Home Screen instructions](https://support.apple.com/guide/iphone/iphea86e5236/ios).

Run `node tests/safari.cjs`, `node tests/install.cjs` and `node tests/access.mjs` for simulated browser behaviour, Home Screen access, install metadata and pass checks. The final system Share menu and alert delivery need an Apple device to verify.

A connection is required. Choose 30 minutes (default), 1 day or 7 days when signing in. This browser remembers the duration. Only use long sessions on a locked personal device. The server enforces the selected limit, and activity does not automatically extend it. The service worker removes older public lesson caches on update.

## Animated lessons

Open **Today → Animated lessons** or tap **Watch** inside a lesson. The [catalogue](https://packetpark.pages.dev/#films) has 112 films covering 92 guided levels, two Akamai workshops and the 18 worked examples. Try **The customer journey**, **DNS and domains**, **Certificates and trust** and **Edge caching** in that order.

Start with **Why is the menu still £4?** to see a cache hit after a price change. Each film now ends with a three-part narrated example, then asks you to use the same idea in a different situation. In **TCP handshake**, the diagram shows why opening with sequence number 100 leads to acknowledgement 101. You then work out what the server would send if the first number were 250. A correct answer reveals a short takeaway for future problems. An incorrect answer explains the reasoning and lets you revisit the worked example or try again.

In **Scenes**, read the transcript and takeaway, replay any scene or jump to the question. **Back** restores your previous playback state. Select the speaker to mute the narrator. Open **Playback settings** to change the voice or speed, or choose **Study diagram with full text**. Device speech and reduced motion also show the full explanation. With reduced motion enabled, each diagram shows its final state immediately.

Select **Ask me to predict what happens** and tap **Done** for an extra pause during the story. Choose an answer, read the reasoning and watch the next scene, or skip the prediction. This optional exercise awards no points and does not mark the lesson complete. Select **Pause after each scene** to hold the final picture until you continue. The profile remembers both preferences.

The two 403 examples deliberately reach different conclusions. Follow the matching decision records for the same request within each example.

The demonstrations use simplified, fictional records. The activation and configuration lessons follow the [Akamai Delivery Manager setup](https://techdocs.akamai.com/delivery-mgr/docs/set-up-delivery-manager) and [activation guide](https://techdocs.akamai.com/delivery-mgr/docs/initial-activation-environment). The timer and refresh examples draw on [HTTP caching](https://www.rfc-editor.org/rfc/rfc9111.html) and [Terraform planning modes](https://developer.hashicorp.com/terraform/cli/commands/plan).

The caption builder estimates phrase boundaries from the audio and the text, so timing within a sentence is approximate.

All 461 scenes use a shared timeline for narration and visual cues. Drag the slider to revisit part of a scene during studio or muted playback. The 112 new examples reveal evidence in time with the narration. Look for the point where a new observation changes the decision.

**Studio voice** plays short MP3s generated with Kokoro using a blend of 78% af_heart and 22% af_sarah. The renderer adjusts pronunciation, pace, sentence pauses and levels. The audio clock controls movement, the countdown and sentence highlighting. Select a scene to replay it. Pause and resume keep your place in the recording. The player respects reduced motion and pauses when the tab is hidden. If a recording is unavailable the app tries browser speech and then captions. Device speech can restart a line on resume. The studio narrator reads the question while the scenario and both choices stay visible. Device speech also reads the scenario and both choices. Both narrators explain the answer after you choose. Check marks stay separate from level completion, XP and mock results.

In continuous playback the player prepares the next scene or question using the signed-in session. It waits for an answer before requesting the explanation. It holds one upcoming clip in memory and discards it on close, mute or navigation away. If a clip is not ready, the normal audio request takes over. Brief waits leave the controls unchanged. After one second, a buffering message appears inside the pause button.

### Rebuild narration

Run **Build Packet Park narration** in GitHub Actions. It reads only lesson scripts and examples. Extract the four archives under a common folder called `tracks`. With Python, NumPy and FFmpeg installed, run `python narration/check.py tracks audio` from the repository root. This requires the approved audio. It compares the script hashes, decodes all clips, measures pauses and checks that the audio and generated captions match the stored release digest. Check `git diff --exit-code -- dist/cues.js`. The workflow checks both model digests, the four manifests and duplicate keys, then records the revision and SHA-256 checksums. Use the packaged output below. Include the access Worker on all routes. Keep the model and intermediate archives out of the website.

To reproduce the published cues independently, use `python narration/check.py --verify-release` and check the diff. The release record contains only timing measurements, a hash of the spoken script and a digest of all clips and captions. In CI the published cues must reproduce byte for byte. Fresh neural renders can differ by a frame between CPUs. Use `python narration/check.py --candidate candidate.js tracks audio` to compare a rebuild separately. This checks the exact script, word groupings, duration, sentence boundaries and caption timing. Inspect any timing changes before accepting a new release. To intentionally approve a new recording set, run `python narration/check.py --record-release tracks audio` and review both changed files together. The packager rejects unapproved substitutions.

The audio build uses [Kokoro ONNX](https://github.com/thewh1teagle/kokoro-onnx) and [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M). Run `node tests/cinema.cjs` for the 685 recording routes, media controls, device speech and caption fallback.

## Daily learning

[Today](https://packetpark.pages.dev/) starts in the original chapter order. Start a step in a course or work scenario and Today will remember your choice for that profile. Browsing another outline keeps your place. Finish a step to move forward, then return to earlier gaps. To reset the order, go to **Courses → Original chapter map → Follow the original order**.

[Courses](https://packetpark.pages.dev/#chapters) groups 124 steps into seven courses. There are three certification courses ([Network+](https://packetpark.pages.dev/#course/network), [Security+](https://packetpark.pages.dev/#course/security) and [Terraform Associate](https://packetpark.pages.dev/#course/terraform)) and four practical courses ([Akamai edge](https://packetpark.pages.dev/#course/edge), [Delivery Manager](https://packetpark.pages.dev/#course/delivery), [Security investigations](https://packetpark.pages.dev/#course/desk) and [Testing & release](https://packetpark.pages.dev/#course/testing)). Search across courses, lessons and labs, or open an outline for related animations and practice.

[Work scenarios](https://packetpark.pages.dev/#routes) connect the same activities across subjects. Investigate a [checkout failure](https://packetpark.pages.dev/#route/checkout), [release a cache rule](https://packetpark.pages.dev/#route/release), or practise incident recovery, identity and automation. Each step explains what to look for. Completing a shared activity counts everywhere it appears and awards completion credit once.

On the first visit to **Today**, a new learner picks a daily goal. Choose **Learn** for one new step, **Review** for five different flashcards, or **Stretch** for both. Security+ lessons and field labs count too. The target follows your signed-in profile. Today shows the next step and progress counters. Open your avatar and select **My pass → Daily goal → Change** to edit it. Changing your target preserves earned stars. Progress and streaks sync across linked devices. A day ends at local midnight. Missing a day resets your streak and preserves completed work.

[**Labs**](https://packetpark.pages.dev/#labs) groups Akamai edge, Terraform and automation, Security desk and the ten Network+ simulations. [Free play](https://packetpark.pages.dev/#free) includes Packet Express, Packet Islands and Trace Rescue.

[**Practice**](https://packetpark.pages.dev/#practice) separates flashcards and short quizzes from exam practice. [**Progress**](https://packetpark.pages.dev/#progress) shows your week, completed activities and scores for this profile.

## Understanding a level

Select **Aa** for reading style and the glossary. Expand **Try it** when available to explore the diagram. Open **Practise with a case**, read the situation and choose **Answer the question**. Compare the two cases after you answer. Which fact changes the decision? In Network+ and Terraform, **Terms** explains the language you’ll see in the quiz. Choose **Plain English**, **Guided** or **Technical** for the detail you need. Pass the graded checks to complete a level.

[Can you apply it?](https://packetpark.pages.dev/#apply-it) is under More exam practice. Its 25 Network+ and 16 Terraform scenarios are separate from the lesson checks and flashcards. Each correct answer scores one point. A guess marked unsure goes back into review even when correct. A shorter retry leaves the first and latest full-test results intact. Questions and answer order shuffle, but retakes reuse the same scenarios.

Use these untimed checks to find weak topics, then try a timed session on another day. The existing Network+ mini exam and Terraform timed self-test now recommend up to three levels after submission. The tests use original practice items. Their scores do not predict certification results or imply coverage of every exam task.

Run `node tests/refine.cjs` to check the 92 examples, 112 simplified study questions and explanations, independent tests, saved answers, review links, timing and reward rules.

## Read the clues

Each of the 92 levels and two additional Akamai workshops has a pair of original scenarios. Open **Read the clues**, decide from the evidence and tap **Change one clue**. Compare both outcomes and explain why the answer changed. **Take it further** reveals the technical principle and a reference for further study. Chapter search includes these examples.

In [Practice](https://packetpark.pages.dev/#practice), choose **Read the clues** for five short cases. Rounds prioritise missed decisions, then less-practised topics, favouring your current chapter and completed levels when tied. Each round is saved to your profile. Expand the everyday example for a hint and use the results to jump back to a lesson. This optional practice does not change your XP or count as an exam or level pass.

## Packet Express

Tap the four illustrated stops in Free play. Follow a photo request through DNS, TLS, the edge and the origin. Each stop rewards 10 XP on first success. Choose any stop to practise again or open its related lab. Open Progress to see activity totals.

## Trace Rescue

[Play the daily mystery](https://packetpark.pages.dev/#rescue) or choose one of eight simulated customer incidents. Compare evidence across DNS, browser TLS, edge and origin, select a diagnosis and a response, then verify the outcome. Open the field guide for a free lead. Best scores count once per mystery, up to 24 stars or 240 XP. The progress page shows the last seven days and XP by activity.

The learning path recommends a next step based on unfinished tests, due cards and corrections. Progress syncs with your profile. Previously saved Delivery Manager tickets count when their stored step shows verification. A later ticket no longer grants earlier ones.

Run `node tests/refine.cjs` from the repository root to check saved progress, screen rendering, all eight mysteries, simulated releases, timers and duplicate rewards. Run all six suites with Node 24 using `for test in tests/*.cjs tests/*.mjs; do node "$test" || exit 1; done`.

## Packet Islands

[Set sail with Pip](https://packetpark.pages.dev/#islands). Connect matching pairs, put network events in order and sort four parcels per island. Six islands cover transport, DNS, TLS, caching, delivery changes and incident review. Collect 18 stars to open a mixed lighthouse challenge. Clear a voyage without hints or mistakes for a crown. Replays preserve the best result and each star pays 10 XP once.

Sound is opt-in. Progress and outfits sync with your profile. Run `node tests/islands.cjs` to exercise all three puzzle types and replay scoring.

## Recall practice

[Play the daily mix](https://packetpark.pages.dev/#cards) or try [Which switch?](https://packetpark.pages.dev/#switch). The eight decks contain 286 cards covering 75 Network+ checks, 37 Terraform prompts, 14 edge scenarios, 10 Delivery Manager prompts, 12 testing and release decisions, 12 security scenarios, 27 Security+ prompts and 99 glossary terms. Save any term from the glossary. Practice answers are self-graded. The app saves ratings and deck progress to your profile, without storing the typed guess.

Misses return once per round and again the next day. Correct recalls on scheduled days progress through 1, 3, 7, 14 and 30 days. These are product defaults, not a proven optimal schedule. The day changes at local midnight. Early practice cannot extend the interval. The game contrasts similar concepts in six untimed turns. Review the difference after each decision.

Design references include the [IES learning practice guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) and a [meta-analysis of interleaving](https://pubmed.ncbi.nlm.nih.gov/31556629/). Run `node tests/cards.cjs` to check scheduling, scoring and contrast prompts.

## Security desk

[Open the live desk](https://packetpark.pages.dev/#security) or [filter the practice logs](https://packetpark.pages.dev/#security/logs). All events and identities are fictional. Keep work data and secrets out of your notes.

- Choose two supporting records, decide how to respond and verify the result across 12 simulated incidents.
- Compare your handover with the worked example. Drafts sync with your profile and can be exported as text.
- Review assisted cases the next UTC day. A clean first run schedules review in three days and a clean repeat in seven.
- Run `node tests/security.cjs` from the repository root to check the case logic and log answers.

## Hosting

This is a Cloudflare Pages Direct Upload project. Never publish the static directory on its own. The access check runs in `access/worker.mjs` as the Pages advanced-mode module (`_worker.js`) for every route. The production binding `ACCESS` points to D1 with `access/schema.sql`. Both environments must fail closed. Only production on the configured hostname is supported. Build with `python tools/package.py public audio` in a clean checkout after verifying narration. The output directory must be new. The script orders and fingerprints the private bundles, keeps public gate files separate, and includes the advanced-mode Worker and all 685 private clips. Deploy that directory together, then verify the unauthenticated gate and denied lesson and audio requests. Omitting the audio argument creates a test-only directory. A GitHub push alone does not deploy anything.

### Release checks and Free limits

Use Node 24 for all `tests/*.cjs` and `tests/*.mjs`. Run `python tests/screens.py` against source and `PARK_DIST=public python tests/screens.py` against packaged output. Both use a synthetic profile, the enforced script policy and five viewport sizes. The security tests cover headers on the gate, member page, denied requests, styles and audio ranges. HSTS is controlled separately at the host. Keep the last successful deployment available for rollback. Confirm the protected routes and ACCESS binding again after a rollback.

The [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) are 20,000 files, 25 MiB per file and 500 builds per month on Free. There is no automatic Cloudflare deployment from CI. Every request here runs the access Worker. The [shared daily request budget](https://developers.cloudflare.com/pages/functions/pricing/) is 100,000 across Workers and Pages Functions. [D1 Free](https://developers.cloudflare.com/d1/platform/pricing/) allows 5 million rows read and 100,000 rows written per day plus 5 GB stored across the account. Check account-wide usage and CPU before expanding access. Keep fail-open disabled so exhausting the request budget cannot expose the site.

The member page makes six JS and CSS requests. Normal visible sessions check once per minute plus focus and expiry events. The guest manager, pending approval and pairing views poll more often while active. Progress saves coalesce. Playback still requires an authenticated request per clip. Traffic, retries and other applications all affect available capacity.

### Installation and upgrades

Before upgrading to multiple devices, apply the additive statements in `access/schema.sql` starting with `linked_devices` through the last trigger, including the `park_passes` view. They retain original passes, PIN verifiers and sessions. Test with `node tests/access.mjs` and `node tests/safari.cjs`. This migration is separate from any optional guest reservation.

Before releasing cross-device progress, apply only the additive `CREATE TABLE IF NOT EXISTS learning_progress` statement at the end of `access/schema.sql` on an existing up-to-date installation. This adds one versioned document per member in the existing ACCESS database. It leaves existing profiles and goals in place. The Worker checks the live session and expected revision for every update. The progress request limit is 768 KiB. Run `node tests/progress.mjs` with Node 22.13+ for migration, conflicts, interrupted transfers, access control, and multi-device resumption using SQLite and the real Worker.

Apply the `CREATE TABLE IF NOT EXISTS learning_goals` statement in `access/schema.sql` to the bound database before deploying the updated worker. Existing browsers import the saved target once, including the old default of Learn. An existing profile preference takes priority. Run `node tests/goals.cjs` and `node tests/access.mjs` to test migration, editing and access.

Apply the idempotent `invite_checks` definition in `access/schema.sql` before upgrading the invitation flow. It records the first successful manual link check until the next invitation replaces it. For existing databases created before named guest passes, add `confirmed_until INTEGER NOT NULL DEFAULT 0` to `members` once and apply the idempotent table and trigger definitions in `access/schema.sql` before updating the Worker. Fresh installations use the schema as supplied.

The first owner opens /setup on their phone. An authenticated Cloudflare administrator must approve the exact pairing code for that browser in D1 with a short expiry in Unix milliseconds. There is no public approval route. Protect the Cloudflare account. If owner cookies are lost, access must be restored by a verified administrator. Do not commit codes, sessions, links or secrets.

### Phone alert signing

New installations require a production-only encrypted Pages secret named `PUSH_SIGNING_JWK` containing the private P-256 signing JWK. D1 holds the existing public key, subscription and a `secret:v1` marker. Exclude key material, subscription endpoints and credentials from source, logs, exported results and test data.

For an existing subscription, use an authorised administrator session to verify a random challenge against the saved public key, transfer the matching JWK directly to the production secret, then deploy the compatible Worker. Verify signing in that deployment against the same public key before replacing the old signing field with the marker. Make the write conditional on the unchanged key and subscription. Preserve the owner and endpoint. Never roll back past secret support after removal. A key rotation requires a planned resubscription on the owner device. Restrict access to backups and historical restores because they can still contain the previous row.

## Scope

The Terraform editor checks a limited set of exercise values. The labs simulate infrastructure, HTTP and DNS behaviour in the browser. They never require a real account or change live infrastructure. Use fictional inputs only.

The local `fixtures/ttl-v1` module pins Terraform 1.12.2 and uses the built-in provider. Run `bash tests/fixture.sh` to check formatting, validation, invalid values, saved-plan review, application in a temporary directory and a no-change repeat plan. The [Delivery Manager provider](https://registry.terraform.io/providers/akamai/delivery-manager-preview/1.0.0) exercise assumes version 1.0.0 with local name `dm`. Run `bash tests/preview.sh` for a schema-only check with the pinned lock file and no backend. This separate check never contacts an Akamai account. A valid configuration cannot establish service eligibility or activation status.

Independent learning project with original practice questions. No affiliation with or endorsement by CompTIA, HashiCorp or Akamai.

## FormFire Learning Hub

The optional private service in `access/formfire.mjs` exposes just two methods on the named `LearningHub` entrypoint. The owner of the connected FormFire workspace may check one reservation and request a three-minute named guest pass. Activation still uses the usual Packet Park gate, a separate setup PIN and the guest’s own new PIN. The reservation is for one browser. No change to Pages, the owner pass or ordinary invitations is required.

For an authorised installation, apply `access/formfire.sql` to the production ACCESS database after owner setup. This standalone script reserves the Alex guest with the owl avatar. Reapplying it preserves the slot, including a closed one. Copy `access/reservations.jsonc` to a temporary `.local.jsonc` config alongside it. Supply the production ACCESS database ID only to that service. Deploy the private reservation Worker first. Deploy `access/formfire.jsonc` with its sole service binding to `GuestReservation`. Expose only `LearningHub` to FormFire. Neither Worker should have a public route, preview or workers.dev URL. Check the live binding names and types after deployment. Restrict who can deploy or bind either service and who can access D1 or its backups. The database ID and any activation credentials stay out of source.

The guest appears in **Guests** when setup starts. The owner can cancel an outstanding pass or revoke the resulting guest. Either closes the reservation permanently. Expiry before activation allows another attempt. To take an unused reservation offline, set its `closed` flag to 1 and cancel any outstanding pass in Guests. An existing browser pass must be revoked separately. Recover a lost pass through the owner’s normal invitation process. Do not clear another person’s browser profile.

Run `node tests/access.mjs` with Node 24 to test activation, expiry, concurrency, lock, cancellation and revocation against temporary SQLite data.
