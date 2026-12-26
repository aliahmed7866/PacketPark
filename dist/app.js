const $=s=>document.querySelector(s),main=$('article'),paths=['M3 5q5-3 9 0 4-3 9 0v15q-5-3-9 0-4-3-9 0z M12 5v15','M8 3h8m-6 0v7l-7 10q0 1 2 1h14q2 0 2-1l-7-10V3M7 15h10','M9 4H5v17h14V4h-4 M9 2h6v5H9z M9 14l2 2 4-5','M4 20V10m8 10V4m8 16v-7','M9 5l7 7-7 7','M5 12h14m-6-6 6 6-6 6']
const icon=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="'+paths[i]+'"/></svg>'
const labs=['Follow a packet','Subnet workshop','Route selector','VLAN bridge','Wi-Fi planner','Recovery drill','Firewall gate','Help desk','Power budget','Port arcade'],descs=['Take a web request from your laptop to a remote server.','Carve a LAN into usable blocks.','Pick the next hop from a routing table.','Connect two labs across a trunk.','Untangle neighbouring channels.','Keep lost work and downtime within limits.','Order rules and test traffic.','Investigate a broken connection.','Fit devices within a switch’s PoE limit.','Match services to their destination ports.']
let state={done:[],miss:[],labs:[]},local=true
const progressKey=window.parkMember?'pp-progress-'+window.parkMember.id:'packetpark'
if(window.parkSync?.enabled)Object.assign(state,window.parkSync.read())
else try{
 const prior=localStorage[progressKey]??(window.parkMember?.role==='owner'?localStorage.packetpark:null)
 Object.assign(state,JSON.parse(prior||'{}'))
 if(window.parkMember?.role==='owner'&&prior&&!localStorage[progressKey]){
  localStorage[progressKey]=prior
  if(localStorage[progressKey]===prior)localStorage.removeItem('packetpark')
 }
}catch{local=false}
function save(){window.parkJourney?.sync();if(window.parkSync?.enabled)return window.parkSync.saved();try{localStorage[progressKey]=JSON.stringify(state)}catch{local=false}}
const done=i=>lessons[i].qs.every(q=>state.done.includes(q.key)),count=()=>lessons.filter(l=>done(l.i)).length,group=d=>lessons.filter(l=>l.d===d),shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},pick=a=>a[Math.floor(Math.random()*a.length)],btn=(t,f,c='primary')=>'<button class="'+c+'" data-click="'+f.replaceAll('"','&quot;')+'">'+t+'</button>',track=(n,t)=>'<div class=track><i style="width:'+100*n/t+'%"></i></div>',tile=i=>'<span class=tile style="background:'+colors[i]+'33">'+pixel(i)+'</span>',row=(i,t,s,f,e='')=>btn(tile(i)+'<span class=grow><strong>'+t+'</strong><small>'+s+'</small></span>'+e+icon(4),f,'row'),back=(t,f)=>btn('‹ &nbsp; '+t,f,'back')
$('#brand').innerHTML=pixel(0)+'Packet Park'
function xpTotals(){
 return [
  ['Security+ lessons and labs',state.plus?state.plus.done.length*10+state.plus.labs.length*30:0],['Network+ checks and labs',state.done.length*10+state.labs.length*30],
  ['Exam practice',examState.correct.length*10],
  ['Akamai missions',state.edge.length*30],
  ['Delivery Manager tickets',dmState.passed*30],
  ['Build labs and Terraform checks',learn.done.length*30+learn.correct.length*10],
  ['Cases and log investigations',cleared()*30+deskBook.drills.length*10],
  ['Flashcards and switches',Cards.xp()],['Packet Islands',Islands.xp()],['Trace rescue',Rescue.xp()],['Packet Express',state.express.length*10]
 ]
}
function parkXP(){return xpTotals().reduce((n,t)=>n+t[1],0)}
function refreshXP(){let el=$('header .chip');if(el)el.innerHTML=Cards.badgeIcon()+' '+parkXP()+' XP'}
function page(n,h,body,section=null){
Plus.stop()
if((location.hash.startsWith('#sims')&&!body.startsWith('<section class=simPage'))||(location.hash==='#review'&&!body.startsWith('<section class=revPage'))||(location.hash==='#clocks'&&!body.startsWith('<section class=clocksPage')))history.replaceState(null,'',location.pathname+(location.search||''))
if(section!=null||['Free play','Automation lab','Exam room'].includes(h))Trail.leave()
if(/^#(?:course|route)\//.test(location.hash)&&!Study.current()&&!body.startsWith('<section class=coursePage'))history.replaceState(null,'',location.pathname+(location.search||''))
if(location.hash==='#routes'&&section!==1)history.replaceState(null,'',location.pathname+(location.search||''))
if(location.hash.startsWith('#secplus')&&!body.startsWith('<section class="sp '))history.replaceState(null,'',location.pathname+(location.search||''))
if(location.hash==='#apply-it'&&!['Can you apply it?','Application test','Test review'].includes(h))history.replaceState(null,'',location.pathname+location.search)
if(['#free','#chapters'].includes(location.hash)&&!['Free play','Chapters','Courses','Work scenarios'].includes(h))history.replaceState(null,'',location.pathname+location.search)
if(location.hash==='#rescue'&&!body.startsWith('<div class=rescue>'))history.replaceState(null,'',location.pathname+location.search)
if(location.hash==='#islands'&&!body.startsWith('<div class="voyage">'))history.replaceState(null,'',location.pathname+location.search)
if((n!==6&&location.hash.startsWith('#security'))||(['#cards','#switch'].includes(location.hash)&&!body.startsWith('<div class=fc>')))history.replaceState(null,'',location.pathname+location.search)

const top=Layout.render(n,h,body,section),crumb='<div id=pathContext>'+Trail.context()+'</div>'
const reading=body.includes('class="lessonIntro"')
main.innerHTML=(reading?crumb+top:top+crumb)+body+'<div id=pathEnd>'+Trail.footer()+'</div>'+(!local?'<p>Browser storage unavailable. Check sync in Progress before closing.</p>':'')
scrollTo(0,0)
const heading=main.querySelector?.('h1,h2')
if(heading){heading.tabIndex=-1;heading.focus?.({preventScroll:true})}
park();window.parkSync?.rendered()}
function domainRow(d){let a=group(d),n=a.filter(l=>done(l.i)).length;return row(d+1,domains[d],a.length+' lessons · '+weights[d]+'% of exam','showDomain('+d+')','<span class=stat><small>'+n+' / '+a.length+'</small>'+track(n,a.length)+'</span>')}
function home(){Trail.show()}
function playground(){
 return back('Labs','Layout.go(2)')+Express.start()+Islands.banner()+Rescue.entry()+Cards.entry()+
  Layout.fold('Browse Network+ lessons',domains.map((_,d)=>domainRow(d)).join('')+'<p class=muted>Based on the <a href="https://assets.ctfassets.net/82ripq7fjls2/113XqW3JHT7AlIU33M63I0/af42da2af7383a38f318bad10aa9afbd/Network_Plus_N10-009_Exam_Objectives.pdf">N10-009 objectives</a>. Independent practice material.</p>')+
  Layout.fold('More labs',deskRow()+studioRow()+edgeRow()+row(0,'Network+ simulations','All ten labs','Layout.go(2)'))
}
function showDomain(d){page(0,domains[d],back('Today','home()')+group(d).map(l=>row(d+1,l.id+' · '+l.title,done(l.i)?'✓ Complete':l.qs.filter(q=>state.done.includes(q.key)).length+' / 3 checks passed','lesson('+l.i+')')).join(''))}
function lesson(i){
 Trail.follow('n'+i)
 const l=lessons[i],guided=Trail.isLesson(i),left=l.qs.filter(q=>!state.done.includes(q.key)).length
 const label=guided&&left?(left===1?'Answer last question':'Start '+left+' checks'):'Take the quiz'
 const [title,plain,guidedText]=netNotes[i],key='n'+i
 const intro='<div class="lessonIntro"><h2>'+htmlSafe(title)+'</h2><p>'+dText(plain,guidedText,netFocus[i][0])+'</p></div>'
 const explanation=lessonGuide(i)+'<details class=note><summary>Case · '+cases[i][0]+'</summary><p>'+cases[i][1]+'</p></details>'
 const more=btn(examState.active?'Resume Network+ practice':'Exam cases for '+l.id,'topicExam('+i+')','spLink')+([6,15].includes(i)?btn('Return to the packet map · new destination','packetTransfer('+i+')','spLink'):'')+Study.related('n'+i)+StampBook.brief('n'+i)+btn('Try 3 flashcards',"Cards.start('l"+i+"')",'fcLink')+related(l.id)+row(0,labs[l.lab],descs[l.lab],'lab('+l.lab+','+i+')')
 page(0,l.title,(guided?'':back(domains[l.d],'showDomain('+l.d+')'))+
  intro+Walks.panel(key,key,Study.current()?.walk)+
  '<div class=lessonSteps>'+btn(label+' '+icon(5),'quizFor('+i+')')+'</div>'+
  Decisions.panel(key)+'<div class=lessonDetail>'+Layout.fold('Study notes & diagrams',explanation,state.depth===2)+'</div>'+
  '<div class=lessonExtra>'+Layout.fold('Practise with a case',Coach.block(key,false))+Layout.fold('Related practice',more)+'</div>')
}
function list(){page(1,'Labs',Layout.labHub(),2)}
function stats(){page(3,'Progress',Layout.progress(),4)}
function practice(){page(2,'Practice',Layout.practiceHub(),3)}
let queue,pos,score,origin,wrong,locked
function quizFor(i){let qs=lessons[i].qs;quiz(Trail.isLesson(i)&&!done(i)?qs.filter(q=>!state.done.includes(q.key)):qs,i)}
function quiz(a,i=-1){queue=a;pos=score=0;origin=i;wrong=[];saveQuick();question()}
function saveQuick(){
 if(pos===queue.length)delete state.quick
 else state.quick={ids:queue.map(q=>q.key),at:pos,score,origin,wrong:wrong.map(q=>q.key)}
 save()
}
function resumeQuick(){
 const q=state.quick
 if(!q)return practice()
 queue=q.ids.map(i=>bank[i]);pos=q.at;score=q.score;origin=q.origin;wrong=q.wrong.map(i=>bank[i])
 question()
}
function question(){
if(pos===queue.length){let n=origin+1;page(2,'Round complete','<div class=card>'+pixel(6,55)+'<h2>'+score+' / '+pos+' correct</h2><p>'+(wrong.length?'Review the missed questions below, then retry them.':'All answers correct.')+'</p>'+ (wrong.length?btn('Retry missed','retryQuiz()'):Trail.isLesson(origin)?'':origin>=0&&n<25?btn('Next lesson','lesson('+n+')'):btn('More practice','practice()'))+back('Today','home()')+'</div>'+(wrong.length?Review.entry():'')+wrong.map(q=>'<details><summary>'+Coach.ask('n'+q.key,q.ask)+'</summary><p>'+q.a[0]+' · '+Coach.why('n'+q.key,q.why)+'</p></details>').join(''));return}
locked=false;let q=queue[pos];page(2,'Quiz',back(origin<0?'Practice':'Lesson',origin<0?'practice()':'lesson('+origin+')')+'<div class=card><div class=tag>'+ (pos+1)+' / '+queue.length+' · Objective '+lessons[q.i].id+'</div>'+track(pos,queue.length)+'<h2 class=section>'+Coach.ask('n'+q.key,q.ask)+'</h2>'+shuffle([0,1,2]).map(j=>btn(q.a[j],'answer('+j+',this)','option')).join('')+'<div id=feedback role=status tabindex=-1></div></div>')}
function answer(j,b){if(locked)return;locked=true;let q=queue[pos++];Feedback.record('n'+q.key,j);document.querySelectorAll('.option').forEach(e=>{e.disabled=true;if(e.textContent===q.a[0])e.classList.add('good')})
if(j){wrong.push(q);b.classList.add('bad');if(!state.miss.includes(q.key))state.miss.push(q.key)}else{score++;if(!state.done.includes(q.key))state.done.push(q.key);state.miss=state.miss.filter(k=>k!==q.key)}saveQuick();$('.chip').innerHTML=Cards.badgeIcon()+' '+parkXP()+' XP';$('#feedback').innerHTML='<div class="'+(j?'bad':'good')+'"><b>'+(j?'Answer · '+q.a[0]:'Correct')+'</b><br>'+Feedback.reason('n'+q.key,q.a[j],Coach.why('n'+q.key,q.why))+'</div>'+Feedback.retry('n'+q.key,'n'+q.i)+btn(pos===queue.length?'See results':'Next question','question()');Feedback.focus('#feedback')}
let mode,source,step,run,story,scenario
function lab(i,from=-1){Trail.follow('l'+i);mode=i;source=from;step=0;page(1,labs[i],(Trail.isGuided()?'':back(from<0?'All labs':'Return to lesson',from<0?'list()':'lesson('+from+')'))+Coach.block('l'+i)+guide(...labTips[i])+ (i===1?info('Try a subnet diagram',prefixPicture()):'')+'<div class=card id=work></div><div id=result role=status tabindex=-1></div>');[packet,subnet,route,vlan,wifi,recover,gate,desk,power,ports][i]()}
function finish(ok,msg){let first=!state.labs.includes(mode);if(ok&&first){state.labs.push(mode);save();$('.chip').innerHTML=Cards.badgeIcon()+' '+parkXP()+' XP'}
$('#result').innerHTML='<div class="'+(ok?'good':'bad')+'"><b>'+(ok?'Lab passed'+(first?' · +30 XP':''):'Try again')+'</b><br>'+msg+'</div>'+(ok?'<div class="flex wrap">'+(Trail.isGuided()?'':btn(source>=0?'Back to lesson':mode===0?'Start lesson 1.1':'All labs',source>=0?'lesson('+source+')':mode===0?'lesson(0)':'list()'))+btn('Play again','retryLab()','option')+'</div>':'');Feedback.focus('#result')}
function board(names,active){return '<div class=board>'+names.map(([i,t],j)=>'<div class="'+(j===active?'here':'')+'">'+pixel(i)+'<br>'+t+'</div>').join('<i></i>')+'</div>'}
const journey=[
[0,'You type park.example. The browser has no cached address. What must it learn first?','Server IP via DNS','Server MAC via ARP','DNS resolves the name to 203.0.113.8. ARP works only on the local link.'],
[0,'Your laptop is 192.168.1.9/24. The server is 203.0.113.8. Which MAC do you need for the first frame?','Default gateway MAC','Remote server MAC','The /24 makes the first three octets the local network. ARP asks for the local gateway’s MAC because the server is remote.'],
[1,'The browser starts HTTPS over TCP. The switch knows the gateway port. How does it forward the SYN frame?','Look up the destination MAC','Look up TCP port 443','The switch learned MAC locations from source addresses. It sends this frame only to the gateway port.'],
[2,'The gateway removes the Ethernet frame. Which field guides its route lookup?','Destination IP','Source MAC','The router selects a next hop by destination prefix, reduces TTL and builds a new frame. Here the gateway translates the IP and preserves the source port.'],
[3,'The remote TCP listener receives the SYN. What comes back first?','SYN-ACK','A new inbound SYN','The SYN-ACK belongs to the original connection. The client replies with ACK. Then TLS establishes protection before the HTTP request and response travel over the connection.']]
function packet(){let [at,q,a,b]=journey[step];$('#work').innerHTML=(step===0?box('Worked preview · HTTPS over TCP','DNS gives the remote IP. With a /24, 192.168.1.9 and 203.0.113.8 are on different networks, so the first frame goes to the gateway. Try the map again from the subnet and DNS lessons.'):'')+'<div class=tag>Hop challenge · '+(step+1)+' / 5</div>'+track(step,5)+'<p>'+descs[0]+'</p>'+board([[2,'Laptop'],[3,'Switch'],[1,'Router'],[3,'Server']],at)+(step>=2?'<p>One TCP connection · laptop 51514 ↔ web server 443</p>':'')+'<p><b>'+dText(packetQuestions[step][0],q,q)+'</b></p>'+shuffle([0,1]).map(j=>btn(dText(packetQuestions[step][j+1],j?b:a,j?b:a),'hop('+j+')','option')).join('')+'<div id=hint></div>'}
function packetTransfer(i){
 lab(0,i)
 $('#work').innerHTML=board([[2,'Laptop'],[3,'Switch'],[1,'Router'],[3,'Printer']],0)+
  '<p>The laptop is still 192.168.1.9/24. This time DNS returned 192.168.1.80 for the printer. With an empty ARP table, whose MAC must it resolve?</p>'+
  btn('Gateway','packetLocal(false)','option')+btn('Printer','packetLocal(true)','option')
}
function packetLocal(local){
 $('#result').innerHTML=notice(local,local?'Both addresses share 192.168.1.0/24. ARP resolves the printer directly.':'Compare the first 24 bits. Is a router needed for this destination?')+btn('Return to lesson','lesson('+source+')')
}
function hop(j){let why=dText(packetQuestions[step][3],journey[step][4],journey[step][4]);if(j){$('#hint').innerHTML='<div class=bad>'+['Does this lookup need a name or a local link address?','Compare the two /24 networks before choosing a neighbour.','Which layer does this switch use?','Which address survives a change of Ethernet link?','Has the server confirmed the first SYN yet? Compare a reply with a new inbound SYN.'][step]+'</div>';return}document.querySelectorAll('.option').forEach(b=>b.disabled=true);step++;if(step===5){finish(true,why);return}$('#hint').innerHTML='<div class=good>'+why+'</div>'+btn('Send onward '+icon(5),'packet()')}
const field=(id,t,a)=>'<label>'+t+(a?'<select id="'+id+'">'+a.map(v=>'<option>'+v+'</option>').join('')+'</select>':'<input inputmode=numeric id="'+id+'" autocomplete=off>')+'</label>',val=id=>$('#'+id).value,num=id=>val(id)===''?NaN:Number(val(id))
function task(goal,html,hint,action,check){$('#work').innerHTML='<div class=tag>Mission</div><p>'+goal+'</p>'+html+'<details><summary>Need a hint?</summary><p>'+hint+'</p></details>'+btn(action,'run()');run=check}
function subnet(){let p=pick([25,26,27,28,29,30]),size=2**(32-p),x=pick(Array.from({length:256/size},(_,i)=>i))*size,ip=x+1+Math.floor(Math.random()*(size-2))
task('Find the subnet containing <b>192.168.7.'+ip+'/'+p+'</b>. Enter only the final octet for each address.','<pre>Mask   255.255.255.'+(256-size)+'\nBinary '+(256-size).toString(2).padStart(8,'0')+' (last octet)</pre>'+field('net','Network address')+field('bc','Broadcast address')+field('hosts','Usable host count'),'There are 32 − '+p+' host bits. Block size = 2 raised to that power. Count up in blocks from zero until you reach the block holding '+ip+'.','Check subnet',()=>{let ok=num('net')===x&&num('bc')===x+size-1&&num('hosts')===size-2;finish(ok,'Block size '+size+'. Round '+ip+' down to a multiple of '+size+' to get '+x+'. The next block starts at '+(x+size)+', so broadcast is .'+(x+size-1)+'. Usable range .'+(x+1)+' to .'+(x+size-2)+' ('+(size-2)+' hosts).')})}
function longestPrefix(matches){
 return matches.reduce((best,item)=>!best||Number(item[0].split('/')[1])>Number(best[0].split('/')[1])?item:best,null)
}
function route(){let a=pick([1,4,9]),b=pick([8,16,32]),c=pick([3,145,197]),dest=pick(['10.'+a+'.'+b+'.'+c,'10.'+a+'.77.8','10.66.7.8','192.0.2.8','10.'+a+'.'+b+'.211']),r=[['0.0.0.0/0','ISP'],['10.0.0.0/8','Core'],['10.'+a+'.0.0/16','Campus'],['10.'+a+'.'+b+'.0/24','Studio'],['10.'+a+'.'+b+'.128/25','Annex']],n=s=>s.split('.').reduce((t,v)=>t*256+Number(v),0),matches=r.filter(([s])=>{let [ip,p]=s.split('/');return Math.floor(n(dest)/2**(32-p))===Math.floor(n(ip)/2**(32-p))}),win=longestPrefix(matches)
task('Forward a packet to <b>'+dest+'</b> using the installed routes.','<pre>'+shuffle(r).map(([ip,h])=>ip.padEnd(20)+h).join('\n')+'</pre>'+field('hop','Next hop',shuffle(r.map(r=>r[1]))),'Compare network bits. A /25 ending in .128 covers .128 through .255. A /0 matches everything.','Forward packet',()=>finish(val('hop')===win[1],'Matching prefixes in increasing specificity are '+matches.map(m=>m[0]).join(' → ')+'. The longest match sends it to '+win[1]+'.'))}
function vlan(){let id=pick([10,20,30]);task('Bring laptop B into laptop A’s VLAN '+id+'. Both switches have all VLANs. Keep the uplink tagged and permit only that VLAN.',board([[2,'A'],[3,'SW1'],[3,'SW2'],[2,'B']])+field('access','B access VLAN',[10,20,30])+field('link','Uplink mode on both ends',['Access','802.1Q trunk'])+field('allow','Permitted VLAN',[30,20,10]),'An access port assigns untagged traffic to a VLAN. A trunk preserves VLAN identity across switches.','Send ARP request',()=>{let m=val('link')==='Access'?'The uplink cannot carry the required tagged traffic.':num('allow')!==id?'SW1 drops VLAN '+id+' at the trunk.':num('access')!==id?'SW2 receives the frame but B is in another broadcast domain.':'';finish(!m,m||'SW1 tags the frame. SW2 removes the tag at B’s access port. B can now reply.')})}
function wifi(){let a=pick([1,6,11]);task('Three neighbouring 2.4 GHz APs share a hall. AP A uses channel '+a+'. Choose a 20 MHz plan with centres at least 5 channel numbers apart.','<div id=spectrum></div>'+field('b','AP B channel',Array.from({length:11},(_,i)=>i+1))+field('c','AP C channel',Array.from({length:11},(_,i)=>i+1)),'Channel centres here are 5 MHz apart. Use the conventional 1, 6, 11 plan.','Survey channels',()=>{let v=[a,num('b'),num('c')].sort((x,y)=>x-y),gap=Math.min(v[1]-v[0],v[2]-v[1]);finish(gap>=5,'Closest centres are '+gap*5+' MHz apart. '+(gap===0?'Same-channel clients share airtime.':gap<5?'Leave more space to reduce adjacent-channel interference.':'Each AP has room in this simplified plan.'))})
let draw=()=>$('#spectrum').innerHTML=[a,num('b'),num('c')].map((v,i)=>'<div style="margin:4px 0;text-align:center;font-weight:bold;width:30%;margin-left:'+(v-1)*7+'%;background:'+colors[i]+';border-radius:8px">'+'ABC'[i]+' · '+v+'</div>').join('');$('#b').onchange=$('#c').onchange=draw;draw()}
function recover(){let p=pick([5,15,30]),t=pick([10,30,60]);task('Minimise cost while meeting RPO '+p+' min and RTO '+t+' min. Longer backup intervals and slower standby options cost less. Assume instant backups and no replication delay.',field('freq','Backup interval (minutes)',[60,30,15,5])+field('time','Time to restore (minutes)',[120,60,30,10]),'Pick the largest interval within the data-loss target and the slowest recovery within the outage target.','Simulate failure',()=>{let v=num('freq'),w=num('time');finish(v===p&&w===t,'Worst-case lost work approaches '+v+' min. Downtime is '+w+' min. '+(v>p?'Back up more often. ':w>t?'Restore faster. ':v<p||w<t?'Targets met. Reduce cost by using the full allowance.':'Both targets met at minimum cost.'))})}
function gate(){let rules=['Deny all','Allow guest → web TCP 443','Allow staff → files TCP 445','Allow guest → any'];task('Permit guest HTTPS to web and staff SMB to files. Deny everything else. This simulated filter stops at the first match and allows unmatched traffic.',[1,2,3].map(i=>field('r'+i,'Rule '+i,rules)).join('')+'<pre id=trace>Waiting for test traffic…</pre>','Place specific permissions above a broad denial. Test both allowed and forbidden traffic.','Run test traffic',()=>{let r=[1,2,3].map(i=>rules.indexOf(val('r'+i))),ok=true;$('#trace').textContent=['Guest → web 443','Staff → files 445','Guest → files 445','Staff → web 80'].map((s,i)=>{let j=r.findIndex(x=>x===0||x===i+1&&i<2||x===3&&i%2===0),allow=r[j]!==0;ok=ok&&(allow===(i<2));return s+' · '+(j<0?'default':'rule '+(j+1))+' · '+(allow?'allow':'deny')}).join('\n');finish(ok,ok?'Specific rules admit the two services. The final deny catches other traffic.':'Read the first matching rule on each line. A broad match can hide later rules.')})}
function desk(){let fault=pick([0,1,2,3]),fix=['Reconnect cable','Restore DHCP service','Set gateway to 10.4.0.1','Restore DNS service'],tests=['ipconfig','ping 10.4.0.1','ping 203.0.113.7','nslookup park.example'],log=new Set()
task('Ticket 42 · The park kiosk cannot load park.example. Run at least two checks in this simulated terminal. The router is 10.4.0.1 and the web server is 203.0.113.7.','<div class="flex wrap">'+tests.map((s,i)=>btn(s,'probe('+i+')','chip')).join('')+'</div><pre id=out>Choose a diagnostic command.</pre>'+field('fix','Proposed repair',shuffle(fix)),'Check link and address first. Compare the gateway with the expected value. If the remote IP works, test name resolution.','Apply and verify',()=>{if(log.size<2)return finish(false,'Gather two distinct observations before changing settings.');if(fix[fault]!==val('fix'))return finish(false,'The page still fails. Change rolled back. '+['Check physical link state.','169.254 suggests no lease.','Compare the configured gateway with the router.','A working remote IP narrows the problem to name resolution.'][fault]);$('#out').textContent+='\n> '+fix[fault]+'\nLink up · 10.4.0.21/24 · gateway 10.4.0.1\npark.example → 203.0.113.7 · HTTP 200 OK';finish(true,['The link must be up before DHCP or DNS can work.','A valid lease replaced the self-assigned address.','Local traffic worked but the incorrect next hop prevented remote traffic.','IP connectivity was healthy. DNS now returns the correct address.'][fault]);document.querySelectorAll('#work button').forEach(e=>e.disabled=true)})
window.probe=i=>{if(!log.size)$('#out').textContent='';log.add(i);$('#out').textContent+='\n> '+tests[i]+'\n'+[['Media disconnected','169.254.5.4/16 · no gateway','10.4.0.21/24 · gateway 10.4.0.99','10.4.0.21/24 · gateway 10.4.0.1'][fault],fault>=2?'Reply · 1 ms':'Unreachable',fault===3?'Reply · 18 ms':'Unreachable','DNS request timed out (remote resolver)'][i]+'\n'}}
function power(){let w=pick([90,120,150]),phones=pick([2,3,4]),base=phones*7;task('A switch provides '+w+' W of PoE. Keep '+phones+' phones at 7 W each and reserve 15 W for expansion. Fit as many 25 W APs as possible. Assume these are switch-side allocations.',field('ap','Number of APs',[0,1,2,3,4,5,6])+'<div id=watts></div>','Subtract phone power and reserve from the total, then divide by 25 and round down.','Power on',()=>{let remain=w-base-num('ap')*25;finish(remain>=15&&remain<40,'Phones use '+base+' W. '+(remain<0?'Over budget by '+(-remain)+' W.':remain<15?'Only '+remain+' W spare. Preserve the reserve.':remain>=40?'Another AP fits.':remain+' W spare. Another AP would break the reserve.'))})
let draw=()=>{let n=base+num('ap')*25;$('#watts').innerHTML=track(Math.min(n,w),w)+'<p>'+n+' W allocated / '+w+' W total</p>'};$('#ap').onchange=draw;draw()}
function ports(){let pairs=shuffle('SSH:22 DNS:53 HTTP:80 HTTPS:443 NTP:123 SMB:445 RDP:3389 LDAPS:636 IMAPS:993 SNMP-query:161 SMTP-relay:25 TFTP:69 LDAP:389 POP3:110 DHCPv4-server:67 Syslog-UDP:514 Telnet:23 FTP-control:21 SFTP:22 SIP-TLS:5061'.split(' ').map(x=>x.split(':'))).slice(0,5)
function turn(){let [name,n]=pairs[step];task('Round '+(step+1)+' of 5 · Route <b>'+name+'</b> to its standard initial destination port.',field('port','Port number'),'Reference · '+pairs.map(p=>p.join(' ')).sort().join(' · '),'Connect',()=>{if(num('port')!==+n)return finish(false,name+' normally uses '+n+'. Enter that number to reconnect.');if(++step===5){$("#work button").disabled=true;return finish(true,pairs.map(p=>p.join(' ')).join(' · '))};$('#result').innerHTML='';turn();$('#port').focus()});$('#port').onkeydown=e=>{if(e.key==='Enter'&&step<5)run()}}
turn()}
