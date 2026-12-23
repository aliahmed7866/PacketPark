// Match the diagrams to the narration clock. Device speech and captions work independently.
const Cinema=(()=>{
 const esc=htmlSafe
 const library={},levels=Object.fromEntries(Trail.levels.map(l=>[l.key,l]))
 const ink='#112544',gold='#ffdb70',aqua='#67f3db',snow='#f8fbff',blue='#6ac6ff',pink='#ff8994'
 const glyph={
  P:'<rect x="-16" y="-25" width="32" height="50" rx="7" fill="#eef6ff"/><rect x="-12" y="-19" width="24" height="35" rx="2" fill="#69dcff"/><path d="M-6 -6v5M6 -6v5M-4 5q4 4 8 0M-2 20h4"/>',
  H:'<path fill="#ffe1a2" d="M-22 -10h44v31h-44z"/><path fill="#9ceaff" d="M-16 -3h14v13h-14zm21 0h11v24H5z"/><path fill="#ff8794" d="M-19 -22h38l7 14q-5 9-13 2-6 7-13 0-7 7-13 0-8 7-13-2z"/><path stroke="white" d="M-9 -19l-3 10M9 -19l3 10"/>',
  D:'<rect x="-21" y="-21" width="42" height="42" rx="5" fill="#afbcff"/><path d="M-21 -7h42m-42 14h42M-13 -14h12m-12 14h12m-12 14h12"/><path stroke="#21ffb7" stroke-width="5" d="M12 -14h.1M12 0h.1M12 14h.1"/>',
  C:'<rect x="-24" y="-20" width="48" height="39" rx="5" fill="#a4afff"/><path fill="#203c5b" d="M-19 -13h38v26h-38z"/><path stroke="#72ffca" d="M-12 -6l6 6-6 6M1 6h10"/>',
  F:'<path fill="#fff3cc" d="M-17 -23H6L17 -12v35h-34z"/><path fill="#ffb269" d="M6 -23v11h11"/><path d="M-9 -5H6M-9 2H9M-9 9H2"/>',
  T:'<circle r="22" fill="#ffdc78"/><circle r="16" fill="#fff9db"/><path d="M0 -12V0L9 4M-4 -26h8"/>',
  R:'<path fill="#72d5ff" d="M-24 -12h48V15h-48z"/><path d="M-15 -12v-12m30 12v-12M-17 1h33m-6 -6 6 6-6 6m-20-12-6 6 6 6"/>',
  S:'<rect x="-27" y="-14" width="54" height="29" rx="4" fill="#94c7ff"/><path fill="#253151" d="M-21 -3h8v10h-8zM-10 -3h8v10h-8zM2 -3h8v10H2zM13 -3h8v10h-8z"/><path stroke="#25ffbe" d="M-20 -9h5m5 0h5m5 0h5"/>',
  K:'<path fill="#4edac4" d="M0 -24l21 8v14q-1 16-21 27-20-11-21-27v-14z"/><path fill="white" d="M-7 -3a7 7 0 1 1 10 6l2 8h-10l2-8z"/>',
  W:'<path stroke="#62e5ff" stroke-width="6" d="M-24 -7q24-23 48 0M-15 2q15-15 30 0M-6 11q6-6 12 0"/><circle cy="19" r="5" fill="#ffdf75"/>',
  G:'<rect x="-24" y="-20" width="48" height="40" rx="5" fill="#c6d6ff"/><path fill="#273962" d="M-19 -15h38v30h-38z"/><path stroke="#6dffcc" d="M-16 5h6l4-13 8 18 6-14 4 5h4"/>',
  L:[10,0,-10].map((y,i)=>'<path fill="'+[blue,'#c3adff',aqua][i]+'" d="M-23 '+y+'l23-11 23 11-23 11z"/>').join(''),
  B:'<rect x="-14" y="-21" width="28" height="45" rx="4" fill="#78e9ad"/><path d="M-5 -25H5"/><path fill="#ffe183" d="M4 -15L-9 5H0L-3 16 10 -3H1z"/>'
 }
 const prefs=state.cinema??={seen:{},rate:1,voice:'',muted:false}
 const label=(x,y,value,size=13,fill=snow)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="'+fill+'" font-weight="750">'+esc(value)+'</text>'
 for(const row of filmScripts){
  const [key,actors,...parts]=row.split('|'),level=levels[key]
  const scenes=parts.map(p=>{
   const i=p.indexOf(' '),j=p.indexOf(':')
   return {move:p.slice(0,i),title:p.slice(i+1,j),text:p.slice(j+1)}
  })
  library[key]={key,chapter:level?.chapter.i??5,title:level?.title||(key==='e4'?'Staging and production':'Where did the 403 come from?'),actors:actors.split('~').map(s=>[s[0],s.slice(2)]),scenes}
 }
 const films=Object.values(library).sort((a,b)=>a.chapter-b.chapter||(levels[a.key]?.id??500)-(levels[b.key]?.id??500))
 const sky='<rect width="360" height="248" fill="url(#skyFilm)"/><circle cx="310" cy="43" r="24" fill="#fff4bf" opacity=".17"/><circle cx="310" cy="43" r="15" fill="#ffebac"/>'+
 Array.from({length:32},(_,i)=>'<circle cx="'+(i*73%360)+'" cy="'+(i*29%154)+'" r="'+(i%4?.9:1.7)+'" fill="white" opacity=".'+(i%5+3)+'"/>').join('')+
 '<path fill="#4159a7" d="M0 120h20v-18h22V90h14v9h12v20h24v14h27v18h85v-18h21v-20h24V91h16V75h10v15h11v22h28v-13h21V85h25v163H0z"/><path fill="#283e85" d="M0 126h39v11h29v12h32v10h29v12h137v-25h31v-18h31v-11h32v131H0z"/>'+
 Array.from({length:36},(_,i)=>'<rect x="'+(i*41%356)+'" y="'+(125+i*21%41)+'" width="4" height="5" fill="#ffd891" opacity=".48"/>').join('')+
 '<rect y="170" width="360" height="78" fill="#192e62"/>'
 function strip(f,i,still){
  let tags,hot=[]
  if(f.key==='n0'){tags=['App','Format','Session','TCP','IP','Link','Bits'];hot=[[0],[0,1,2],[3],[4,5,6],[0,1,2,3,4,5,6]][i]}
  if(['n6','l1'].includes(f.key)){
   const subnet=f.key==='n6'
   return Array.from({length:32},(_,k)=>'<rect x="'+(23+k*9.9)+'" y="208" width="8" height="13" rx="2" fill="'+(subnet?(i<2?k<27?blue:gold:i===3&&(k===0||k===31)?pink:aqua):[blue,gold,aqua,'#cfacff'][k>>3])+'"/>').join('')+label(180,238,subnet?(i<2?'27 fixed  +  5 free':i===3?'Network    ·    30 devices    ·    Broadcast':'32 possible addresses'):'0–63      64–127      128–191      192–255',12)
  }
  const bands={

   n1:'Join|Local|Routed',n2:'Rent|Maintain|Subscribe',n3:'Address|Port|Protocol',n4:'Medium|Range|Speed',n5:'1 road|3 roads|6 roads',n7:'Desired|Actual|Drift',n8:'Match|Longest|Default',n9:'Tag|Allow|Drop',n10:'Signal|Contention|Channel',n11:'Power|Heat|Cooling',n12:'Backup|Change|Rollback',n13:'Normal|Outlier|Baseline',n14:'7 min lost|30 min down|Target',n15:'DHCP|DNS|Time',n16:'Tunnel|Office|Internet',n17:'Identity|Permission|Decision',n18:'Scope|Volume|Impact',n19:'Rule 1|Rule 2|Order',n20:'Scope|Test|Verify',n22:'LAN|Gateway|Compare',n24:'Source|Learn|Locate',
   e0:'DNS|TLS|Rules|Miss|Store|Send',e1:'Name|Resolver|Authority|Alias|IP',t0:'Describe|Compare|Apply',t1:'Config|Provider|State',t2:'init|validate|plan|apply|verify',t3:'Input|Expression|Result',t4:'Module|Inputs|Outputs',t5:'State|Lock|Wait',t6:'Identify|Import|Review',t7:'Workspace|Preview|Approval',
   d0:'Source|Init|Account',d1:'Create|Access|Publish?',d2:'Parent|Behaviour|Names',d3:'Match|TTL|Version',d4:'Rules v3|Draft v4|Still v3',d5:'Name|Mapping|Verify',d6:'Submit|Pending|Active',d7:'Drift|Refresh|Plan',d8:'Evidence|Review|Release',
   b10:'Request|Job ID|Status',b13:'Request|Response|Pair',b14:'Baseline|Change|Retest',b15:'Claim|Evidence|Verdict',b16:'Prepare|Test|Recover'
  }
  if(bands[f.key]){tags=bands[f.key].split('|');hot=[i]}
  const meters={
   n21:[[0,54,54],60,['60 W available','54 W allocated','6 W left · 12 W needed']],
   l8:[[0,60,85],90,['90 W available','60 W reserved','85 W if added']],
   e3:[[0,300,240,120,0],300,['First fetch','300 s left','240 s left','120 s left','Stale · recheck']],
   l5:[[15,12,12],20,['15 min offline · target 20','12 min lost · target 5','12 min lost · 7 over target']]
  }
  if(meters[f.key]){
   const [values,max,titles]=meters[f.key],width=300*values[i]/max
   const warn=f.key==='l5'?i>0:f.key==='e3'?i===4:f.key==='n21'&&i===2
   return '<rect x="30" y="204" width="300" height="9" rx="4" fill="#496398"/><rect x="30" y="204" width="'+width+'" height="9" rx="4" fill="'+(warn?pink:aqua)+'">'+(still?'':'<animate attributeName="width" from="'+(i?300*values[i-1]/max:0)+'" to="'+width+'" dur="1.3s" fill="freeze"/>')+'</rect>'+label(180,234,titles[i],13)
  }

  if(f.key==='e2'||f.key==='s2'||f.key==='r3'){tags=['Browser ↔ Edge','Edge ↔ Origin'];hot=[i<(f.key==='e2'?2:1)?0:1]}
  if(f.key==='n23')return Array.from({length:10},(_,k)=>'<rect x="'+(22+k*32+(i===1&&k%2?21:0))+'" y="207" width="6" height="13" rx="2" fill="'+(i?gold:aqua)+'"/>').join('')+label(180,238,['Even gaps · 50 ms delay','Uneven gaps · same mean delay','Even playback · added delay'][i],12)
  if(tags){
   let w=336/tags.length
   return tags.map((v,j)=>'<rect x="'+(12+j*w)+'" y="207" width="'+(w-3)+'" height="28" rx="6" fill="'+(hot.includes(j)?gold:'#30497a')+'"/>'+label(10+(j+.5)*w,225,v,tags.length>5?10.7:12,hot.includes(j)?ink:snow)).join('')
  }
  return f.scenes.map((_,j)=>'<rect x="'+(180+(j-f.scenes.length/2)*30+2)+'" y="217" rx="3" width="25" height="6" fill="'+(j<=i?aqua:'#40558c')+'"/>').join('')
 }
 // The audio clock sweeps six diagram seconds per scene, whatever the speaking rate.
 function board(f,i,still){
  const panel=(x,y,w,h,c,r=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
  const at=(x,y,content)=>'<g transform="translate('+x+' '+y+')">'+content+'</g>'
  const enter=(content,t=0)=>still?content:'<g opacity="0"><animate attributeName="opacity" values="0;1" begin="'+t+'s" dur=".32s" fill="freeze"/><animateTransform attributeName="transform" type="translate" from="0 7" to="0 0" begin="'+t+'s" dur=".38s" fill="freeze"/>'+content+'</g>'
  const box=(x,y,w,h,text,c=gold,sz=14)=>panel(x,y,w,h,c)+label(x+w/2,y+h/2+sz*.35,text,sz,[ink,'#32477a','#203765'].includes(c)?snow:ink)
  const pane=panel(12,59,336,139,'#132958',14)
  const icon=(g,x,y)=>at(x,y,'<g stroke="'+ink+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none">'+glyph[g]+'</g>')
  let out=pane
  if(f.key==='n0'){
   const jobs=['Application','Presentation','Session','Transport','Network','Data link','Physical']
   const hot=[[0],[0,1,2],[3],[4,5,6],[6,5,4,3,2,1,0]][i]
   out+=icon('P',55,121)+icon('P',305,121)+label(55,170,'You',14)+label(305,170,'Friend',14)
   for(const [j,job] of jobs.entries()){
    const name=(7-j)+'   '+job,y=63+j*19
    out+=box(104,y,152,17,name,'#32477a',12)
    if(hot.includes(j))out+=enter(box(104,y,152,17,name,i===4?aqua:gold,12),hot.indexOf(j)*(i===4?.68:1.3))
   }
   return out
  }
  if(f.key==='n5'){
   const pts=[[[90,126],[270,126]],[[76,171],[180,85],[284,171]],[[79,88],[282,88],[282,167],[79,167]]][i]
   let k=0
   for(const [j,[x,y]] of pts.entries())for(const [u,v] of pts.slice(0,j)){
    out+=enter('<path d="M'+x+' '+y+' L'+u+' '+v+'" stroke="'+aqua+'" stroke-width="4" stroke-linecap="round"/>',k++*.62)
   }
   return out+pts.map(([x,y],n)=>icon('H',x,y)+label(x,y+7,'ABCD'[n],14,ink)).join('')
  }
  if(f.key==='n6'||f.key==='l1'){
   const subnet=f.key==='n6'
   out+=label(180,81,subnet?(i<2?'32 bits in one address':'32 addresses in the block'):'256 addresses in four blocks',14)
   for(let j=0;j<32;j++){
    const free=j>=27,reserved=j===0||j===31
    const c=subnet?(i<2?(free?gold:blue):(i===3&&reserved?pink:aqua)):[blue,gold,aqua,'#c8adff'][j>>3]
    const bit=i<2&&subnet, x=27+j%8*39,y=89+(j>>3)*25
    const tile=box(x,y,34,21,bit?(free?'?':'•'):subnet?String(j):j%8===0?String(j*8):j%8===7?String(j*8+7):'·',c,12)
    out+=enter(tile,bit&&free?2+(j-27)*.42:!subnet?(j>>3)*.9:i===2?Math.log2(j+1)*.75:j*.03)
   }
   return out
  }
  if(f.key==='e1'){
   const parts=[['shop','.example','.com'],['Browser','Resolver','Cache'],['Root','.com','Authority'],['Shop','Alias','Edge name'],['A','or','AAAA']][i]
   const details=['Subdomain   ·   Domain label   ·   Top level','Can we reuse a saved answer?','Follow each referral to the next server','An alias points to a name','IPv4 address                    IPv6 address'][i]
   out+=label(180,84,i?'Who can answer?':'Read from right to left',15,aqua)
   parts.forEach((v,k)=>{
    out+=enter(box(21+k*109,101,100,41,v,[blue,'#c8adff',gold][k],15),(i?k:2-k)*1.08)
   })
   return out+enter(label(180,174,details,13),2.8)
  }
  if(f.key==='e3'){
   const cards=[['Visitor','…'],['Edge',i===0?'Asking':i===4?'Stale':'£4'],['Origin',i<2?'£4':'£5']]
   if(i===3)cards[0][1]='£4'
   cards.forEach(([name,price],j)=>{
    const x=24+j*109
    out+=label(x+46,88,name,14)+panel(x,102,93,68,'#32477a')
    out+=enter(label(x+46,145,price,price.length>2?17:27,price==='£5'?gold:price==='Stale'?pink:aqua),j===[1,1,2,0,1][i]?1.9:0)
   })
   return out
  }
  if(f.key==='t2'||f.key==='t0'||f.key==='t1'){
   const lines={
    t2:[['$ terraform init','Providers installed','Ready to work'],['$ terraform validate','Configuration valid','Service still untested'],['$ terraform plan','− 1 resource to destroy','Stop and check the deletion'],['$ terraform apply saved.plan','Corrected plan approved','Now test the shop'],['$ terraform plan','No changes','Check a real customer journey']],
    t0:[['Desired state','Cache the menu for 5 minutes','Save the configuration'],['Compare with the shop','Current   60 s   →   Desired   300 s','Review the difference'],['After approval','Apply the change','Verify the new 300 s rule']],
    t1:[['Configuration','Menu lifetime = 300 seconds','Provider translates the request'],['Provider → Service','Request a change to the rule','Check the account permissions'],['Terraform state','Menu rule  ↔  object 42','Keep this mapping private']]
   }[f.key][i]
   return out+'<circle cx="31" cy="75" r="4" fill="'+pink+'"/><circle cx="45" cy="75" r="4" fill="'+gold+'"/><circle cx="59" cy="75" r="4" fill="'+aqua+'"/>'+lines.map((l,k)=>enter(label(180,105+k*34,l,Math.min(17,470/l.length),k===0?aqua:k===1?gold:snow),k*1.4)).join('')
  }
  if(f.key==='n23'){
   for(let r=0;r<2;r++){
    out+=label(180,82+63*r,r===0?'Sent':i===2?'After buffering':'Received',14)
    for(let j=0;j<10;j++)out+=enter(panel(35+j*30+(r&&i===1&&j%2?16:0),91+r*63,9,22,r?gold:aqua,4),j*.38+r*(i===1&&j%2?.74:.5))
   }
   return out
  }
  return ''
 }
 function art(f,i,still=false){
  const {move,title}=f.scenes[i],x=[58,180,302],a=+move[0],b=+move[1],hit=move.includes('!'),tone=hit?pink:move.includes('+')?aqua:gold
  let focus=Number.isInteger(b)?b:a
  const badge=hit?'×':move.includes('+')?'✓':''
  const chart=board(f,i,still)
  let out='<svg class="filmArt" viewBox="0 0 360 248" role="img" aria-label="'+esc(chart?title+' — '+f.scenes[i].text:title+' — '+f.actors[a][1]+(focus!==a?(hit?' blocked on the way to ':' to ')+f.actors[focus][1]:''))+'"><defs><linearGradient id="skyFilm" x2="0" y2="1"><stop stop-color="#101d50"/><stop offset="1" stop-color="#6679d1"/></linearGradient></defs>'+sky
  out+='<rect x="14" y="13" width="332" height="40" rx="13" fill="#102049" opacity=".86"/>'+label(180,39,title,Math.min(18,535/title.length),tone)
  if(chart)return out+chart+strip(f,i,still)+'</svg>'
  out+='<path d="M58 127H302" stroke="#94adf1" stroke-width="3" stroke-dasharray="5 5"/>'
  let parcel=''
  if(focus!==a){
   const side=Math.sign(b-a),from=x[a]+side*19,to=x[b]-side*19,high=Math.abs(b-a)===2?10:49
   const path='M'+from+' 106 Q'+((from+to)/2)+' '+high+' '+to+' 106'
   out+='<path d="'+path+'" fill="none" stroke="'+tone+'" stroke-width="3.5" stroke-dasharray="5 6" stroke-linecap="round"/>'
   out+='<path d="M0 0L-13 -6 -2 -14z" transform="translate('+to+' 109) scale('+side+' 1)" fill="'+tone+'"/>'
   parcel='<g '+(still?'transform="translate('+((from+to)/2)+' '+((high+106)/2)+')"':'')+'>'+(still?'':'<animateMotion dur="4.5s" fill="freeze" path="'+path+'" keyPoints="0;'+(hit?'.62;.62':'1;1')+'" keyTimes="0;.75;1" calcMode="linear"/>')+'<rect x="-11" y="-8" width="22" height="16" rx="3" fill="'+tone+'" stroke="'+ink+'" stroke-width="2"/><path d="M-9 -6L0 1 9 -6" fill="none" stroke="'+ink+'" stroke-width="2"/></g>'
  }
  f.actors.forEach(([g,name],j)=>{
   const live=j===focus,active=live||j===a
   out+='<g transform="translate('+x[j]+' 126)" opacity="'+(active?1:.72)+'">'
   if(live)out+='<circle r="35" fill="'+tone+'" fill-opacity=".15" stroke="'+tone+'" stroke-width="2">'+(still?'':'<animate attributeName="r" values="31;39;35" dur="1s" begin="'+(focus===a?0:3)+'s" fill="freeze"/>')+'</circle>'
   out+='<path d="M-35 26h70v9l-7 5h-56l-7-5z" fill="#12234e"/><rect x="-35" y="25" width="70" height="7" rx="3" fill="'+(active?tone:'#90acf0')+'"/><g stroke="'+ink+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none">'+(live&&!still?'<animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="1s" begin="'+(focus===a?0:3)+'s" fill="freeze"/>':'')+glyph[g]+'</g>'
   if(live&&badge)out+='<circle cx="23" cy="-23" r="12" stroke="'+ink+'" stroke-width="2" fill="'+tone+'"/>'+label(23,-17,badge,18,ink)
   out+=label(0,64,name,Math.min(14,158/name.length),live?tone:snow)+'</g>'
  })
  return out+parcel+strip(f,i,still)+'</svg>'
 }

 const sound=window.speechSynthesis,canSpeak=!!sound&&!!window.SpeechSynthesisUtterance
 const still=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 const voices=()=>canSpeak?sound.getVoices().filter(v=>/^en([-_]|$)/i.test(v.lang)).sort((a,b)=>(b.lang==='en-GB')-(a.lang==='en-GB')||Number(b.localService)-Number(a.localService)):[]
 const root=()=>$('#filmRoom')
 let f,index,playing=false,generation=0,clock,watchdog,utterance,fromList=false,quiet=false,filter='',answers,feedback=''
 function spoken(s){
  return s.replace(/AAAA/g,'quad A').replace(/\bdm\b/g,'D M').replace(/\*\.example\.com/g,'star dot example dot com').replace(/([\w.]+)\.example\.com/g,(_,n)=>n.replaceAll('.',' dot ')+' dot example dot com')
   .replace(/\b(OSI|TCP|IP|DNS|DHCP|HTTPS|VPN|MAC|HCL|API|AI|RTO|RPO|TTL|HCP|UDP|CLI|ID|URL|TLS|SNI|SSH|MFA|WAF|VM|CDN)\b/g,m=>m.split('').join(' '))
   .replace(/IPv([46])/g,'I P version $1').replace(/CNAME/g,'C name').replace(/VLANs?/g,m=>m==='VLAN'?'vee lan':'vee lans')
   .replace(/\/(2[0-9])\b/g,' slash $1').replace(/(\d+) ms\b/g,'$1 milliseconds').replace(/Akamai/g,'Ah kah my')
 }
 // One audio element stays unlocked across scene changes on mobile browsers.
 const studio=typeof window.Audio==='function'?new window.Audio():null
 const usesTrack=()=>!!studio&&!prefs.voice&&!prefs.muted&&!quiet
 let track=null, frame
 function fraction(p){
  p=Math.min(1,Math.max(0,p))
  const fill=$('#filmElapsed')
  if(fill?.style)fill.style.transform='scaleX('+p+')'
  if(!still())$('.filmArt')?.setCurrentTime?.(p*6)
  const parts=document.querySelectorAll(feedback?'#filmQuiz .filmPhrase':'#filmLines .filmPhrase')
  for(const part of parts)part.classList.toggle('saying',p>=Number(part.dataset.start)&&p<Number(part.dataset.end))
 }
 function clearTrack(){
  if(frame)window.cancelAnimationFrame?.(frame)
  frame=null
  if(!track)return
  track=null
  studio.onended=studio.onerror=studio.onplaying=studio.onwaiting=null
  studio.pause()
 }
 function spin(){
  if(!track||!playing)return
  if(studio.duration>0&&Number.isFinite(studio.duration)){
   if(Math.abs((track.last??-1)-studio.currentTime)>=.035){
    fraction(studio.currentTime/studio.duration)
    track.last=studio.currentTime
   }
   const counter=$('#filmTime')
   const left=Math.ceil((studio.duration-studio.currentTime)/prefs.rate)
   if(counter&&counter.textContent!==left+'s')counter.textContent=left+'s'
  }
  frame=window.requestAnimationFrame?.(spin)
 }
 function startAudio(){
  const active=track
  if(!active)return
  const attempt=active.attempt=(active.attempt||0)+1
  clearTimeout(watchdog)
  watchdog=setTimeout(active.fallback,6500)
  try{
   studio.playbackRate=prefs.rate
   studio.play().catch(e=>{
    if(track!==active||!playing||active.attempt!==attempt)return
    if(e.name==='NotAllowedError'){
     toggle()
     $('#filmStatus').textContent='Tap Resume to play the narration.'
    }else active.fallback()
   })
  }catch{active.fallback()}
 }
 function record(id,line,done){
  const ticket=++generation
  const current=()=>track?.ticket===ticket&&ticket===generation
  function fallback(){
   if(!current()||!playing)return
   clearTimeout(watchdog);clearTrack()
   $('#filmTime').textContent=''
   for(const part of document.querySelectorAll('.filmPhrase'))part.classList.remove('saying')
   $('#filmStatus').textContent='Using the device voice for this line.'
   $('.filmArt')?.setCurrentTime?.(0)
   $('.filmArt')?.unpauseAnimations?.()
   listen(line,done)
  }
  track={ticket,fallback}
  $('#filmTime').textContent=''
  studio.onplaying=()=>{
   if(!current()||!playing)return
   clearTimeout(watchdog)
   $('#filmStatus').textContent=''
   if(frame)window.cancelAnimationFrame?.(frame)
   spin()
  }
  studio.onwaiting=()=>{
   if(!current()||!playing)return
   $('#filmStatus').textContent='Loading narration…'
   clearTimeout(watchdog);watchdog=setTimeout(fallback,6500)
  }
  studio.onerror=fallback
  studio.onended=()=>{
   if(!current()||!playing)return
   $('#filmTime').textContent=''
   fraction(1);clearTimeout(watchdog);clearTrack()
   clock=setTimeout(()=>{if(ticket===generation)done()},350)
  }
  $('.filmArt')?.pauseAnimations?.()
  fraction(0)
  studio.src='/voice-'+f.key+'-'+id+'.mp3'
  studio.preservesPitch=true
  startAudio()
 }
 function narrate(line,done){
  if(usesTrack())return record(feedback?'why':index===f.scenes.length?'q':index,line,done)
  listen(line,done)
 }
 function phrases(line,id=index===f.scenes.length?'q':index){
  if(!usesTrack()||still())return esc(line)
  const groups=line.split(/(?<=[.?!])\s+/)
  const breaks=typeof studioCuts==='undefined'?[]:studioCuts[f.key+'-'+id]||[]
  let pos=0
  return groups.map((s,i)=>{
   const start=breaks[i-1]??(pos/line.length)
   pos+=s.length+1
   return '<span class="filmPhrase" data-start="'+start+'" data-end="'+(breaks[i]??(pos/line.length))+'">'+esc(s)+'</span>'
  }).join(' ')
 }
 function stop(){
  generation++;playing=false;clearTrack();clearTimeout(clock);clearTimeout(watchdog)
  if(utterance){utterance=null;sound.cancel()}
  $('.filmArt')?.pauseAnimations?.()
 }
 function close(){
  stop();if(studio){studio.removeAttribute('src');studio.load()}f=null;root().close();root().innerHTML='';if(location.hash==='#films')history.replaceState(null,'',location.pathname+(location.search||''))
 }
 function listen(line,done){
  const ticket=++generation
  let ended=false
  function advance(wait=350){
   if(ended||ticket!==generation)return
   ended=true;clearTimeout(watchdog);utterance=null
   clock=setTimeout(()=>{if(ticket===generation)done()},wait)
  }
  const duration=Math.max(5300,line.split(/\s+/).length*403/prefs.rate)
  function silent(){
   if(ticket!==generation||ended)return
   quiet=true
   if($('#filmStatus'))$('#filmStatus').textContent='Captions only. Check your English speech settings, then retry.'
   tools()
   advance(duration)
  }
  if(prefs.muted||quiet)return advance(duration)
  if(!canSpeak)return silent()
  try{
   const u=utterance=new window.SpeechSynthesisUtterance(spoken(line))
   const all=voices(),v=all.find(v=>v.voiceURI===prefs.voice)||all.find(v=>/natural|neural|premium|enhanced/i.test(v.name))||all.find(v=>v.localService)||all[0]
   if(v)u.voice=v
   u.lang=v?.lang||'en-GB';u.rate=prefs.rate
   const start=Date.now()
   u.onend=()=>Date.now()-start<350&&line.length>22?silent():advance()
   u.onerror=silent
   watchdog=setTimeout(()=>{
    if(ticket!==generation||ended)return
    silent();sound.cancel()
   },duration*2+4000)
   sound.speak(u)
  }catch{silent()}
 }
 const action=(t,cmd,c='')=>'<button type="button" class="'+c+'" onclick="Cinema.'+cmd+'">'+t+'</button>'
 const filmIcon='<svg viewBox="0 0 32 32" width="36" height="36" aria-hidden="true"><rect x="2" y="4" width="28" height="24" rx="6" fill="#5d52d9"/><path d="M13 10l10 6-10 6z" fill="#fff0a9"/><path stroke="#a9fff0" stroke-width="2" stroke-dasharray="3 3" d="M6 8h20M6 24h20"/></svg>'
 function entry(k,hub=false){
  if(!hub&&!library[k])return ''
  const key=hub?'list()':"open('"+k+"')"
  return action(filmIcon+'<span><b>'+(hub?'Animated lessons':'Watch the animation')+'</b><small>'+(hub?films.length+' short lessons · audio & captions':library[k].scenes.length+' scenes · '+(prefs.seen[k]?'Replay':'Listen with captions'))+'</small></span><strong>›</strong>',key,'filmEntry')
 }
 const bar=(title,back=false)=>'<div class="filmTop">'+(back?action('‹ All','list()'):'')+'<b>'+esc(title)+'</b><button class="filmX" type="button" aria-label="Close animation" onclick="Cinema.close()">✕</button></div>'
 function show(body){
  const d=root()
  d.innerHTML=body
  if(!d.open)d.showModal()
  d.scrollTop=0
  d.oncancel=e=>{e.preventDefault();close()}
 }
 function list(){
  stop();f=null
  show(bar('Animated lessons')+'<div class="filmShelf"><p>'+Object.keys(prefs.seen).length+' of '+films.length+' quick checks solved · No exam scores affected</p><input aria-label="Find an animation" type="search" placeholder="Search DNS, caching, subnetting…" oninput="Cinema.search(this.value)"><div id="filmResults"></div></div>')
  $('.filmShelf input').value=filter;search(filter)
 }
 function search(s){
  filter=s;const term=s.trim().toLowerCase()
  let html=''
  for(const ch of Trail.chapters){
   const rows=films.filter(v=>v.chapter===ch.i&&[ch.title,v.title,...v.scenes.flatMap(c=>[c.title,c.text])].join(' ').toLowerCase().includes(term))
   if(!rows.length)continue
   html+='<details '+(term||!html?'open':'')+'><summary>'+esc(ch.title)+' · '+rows.length+'</summary>'+rows.map(v=>action('<i>'+(prefs.seen[v.key]?'✓':'▶')+'</i><span>'+esc(v.title)+'</span><small>'+v.scenes.length+' scenes</small>',"open('"+v.key+"',true)",'filmRow')).join('')+'</details>'
  }
  $('#filmResults').innerHTML=html||'<p>No matching animations. Try a shorter word.</p>'
 }
 function open(k,shelf=false){
  stop();f=library[k];fromList=shelf;quiet=false
  show(bar(f.title,shelf)+'<div class="filmView"><div id="filmStage"></div><div id="filmLines"></div><div class="filmTransport">'+action('‹','skip(-1)','filmPrev')+'<button type="button" id="filmPlay" onclick="Cinema.toggle()"></button>'+action('›','skip(1)','filmNext')+'</div><div id="filmSteps"></div><div class="filmPrefs"><button id="filmAudio" type="button" onclick="Cinema.mute()"></button><select aria-label="Narration speed" onchange="Cinema.speed(this.value)">'+[.75,1,1.25,1.5].map(n=>'<option value="'+n+'" '+(prefs.rate===n?'selected':'')+'>'+n+'×</option>').join('')+'</select><select id="filmVoice" aria-label="Narrator" onchange="Cinema.voice(this.value)"></select></div><small role="status" id="filmStatus"></small><div id="filmQuiz"></div></div>')
  $('.filmPrev').setAttribute('aria-label','Previous scene');$('.filmNext').setAttribute('aria-label','Next scene')
  fillVoices();scene(0)
 }
 function fillVoices(){
  if(!$('#filmVoice'))return
  const options=voices()
  $('#filmVoice').innerHTML=(studio?'<option value="">Studio voice</option>':'')+'<option value="'+(studio?'device':'')+'" '+(prefs.voice==='device'?'selected':'')+'>Device voice</option>'+options.map(v=>'<option value="'+esc(v.voiceURI)+'" '+(prefs.voice===v.voiceURI?'selected':'')+'>'+esc(v.name)+'</option>').join('')
  $('#filmVoice').disabled=!studio&&!options.length
 }
 function tools(){
  $('#filmAudio').textContent=quiet?'Retry voice':prefs.muted?'Voice off':'Voice on'
  $('#filmAudio').setAttribute('aria-pressed',String(!quiet&&!prefs.muted))
  $('#filmPlay').textContent=playing?'Ⅱ  Pause':track?'▶  Resume':feedback&&prefs.muted?'▶  Replay':'▶  Replay line'
  $('#filmPlay').setAttribute('aria-label',playing?'Pause':track?'Resume':'Replay current line')
  $('.filmPrev').disabled=index===0;$('.filmNext').disabled=index===f.scenes.length
 }
 function scene(n,run=true){
  if(!f||n<0||n>f.scenes.length)return
  stop();index=n;playing=run;feedback=''
  const test=n===f.scenes.length,c=f.scenes[n],line=test?examples[f.key][1]:c.text
  $('#filmStage').innerHTML=test?'':art(f,n,still())
  root().scrollTop=0
  $('#filmLines').innerHTML='<div class="filmCue"><small>'+(test?'YOUR TURN':('SCENE '+(n+1)+' / '+f.scenes.length))+'</small><small id="filmTime"></small></div><p>'+phrases(line)+'</p>'
  $('#filmSteps').innerHTML=[...f.scenes,null].map((_,i)=>'<button type="button" aria-label="'+(_?'Scene '+(i+1):'Quick check')+'" aria-pressed="'+(i===n)+'" onclick="Cinema.scene('+i+')"><i class="'+(i<=n?'lit':'')+'">'+(i===n&&usesTrack()?'<b id="filmElapsed"></b>':'')+'</i></button>').join('')
  $('#filmStatus').textContent=quiet?'Captions only. Check your English speech settings, then retry.':''
  $('#filmQuiz').innerHTML=test?question():''
  tools()
  if(!run){$('.filmArt')?.pauseAnimations?.();return}
  narrate(test&&!usesTrack()?line+' First option. '+answers[0]+'. Second option. '+answers[1]+'.':line,()=>{
   if(!test)scene(index+1)
   else {playing=false;tools()}
  })
 }
 function replay(){
  if(index!==f.scenes.length)return scene(index)
  stop();playing=true;tools()
  $('#filmStatus').textContent=''
  if(feedback&&prefs.muted){playing=false;tools();return}
  narrate(feedback||examples[f.key][1]+(usesTrack()?'':' First option. '+answers[0]+'. Second option. '+answers[1]+'.'),()=>{playing=false;tools()})
 }
 function toggle(){
  if(track){
   playing=!playing
   if(playing)startAudio()
   else{
    clearTimeout(watchdog);studio.pause()
    if(frame)window.cancelAnimationFrame?.(frame)
    frame=null
   }
   tools();return
  }
  if(!playing)return feedback&&prefs.muted?scene(0):replay()
  stop();tools()
 }
 function mute(){
  prefs.muted=quiet?false:!prefs.muted;quiet=false;save()
  tools()
  if(playing||!prefs.muted)replay()
  else if(track){stop();tools()}
 }
 function voice(v){prefs.voice=v;prefs.muted=false;quiet=false;save();replay()}
 function speed(v){if(![.75,1,1.25,1.5].includes(+v))return;prefs.rate=+v;save();if(track)studio.playbackRate=prefs.rate;else if(playing)replay()}
 function skip(by){scene(index+by)}
 function question(){
  const [story,,a,b]=examples[f.key]
  answers=shuffle([a,b])
  return '<details><summary>Read the example</summary><p>'+esc(story)+'</p></details><div id="filmChoices">'+answers.map((v,i)=>action(esc(v),'answer('+i+')')).join('')+'</div>'
 }
 function answer(i){
  const [,,a,,why]=examples[f.key],ok=answers[i]===a
  if(!$('#filmChoices'))return
  stop();tools()
  if(ok){prefs.seen[f.key]=1;save()}
  const title=ok?'✓ Nicely done':'Look at the clue'
  $('#filmQuiz').innerHTML='<div class="filmResult '+(ok?'filmRight':'')+'" role="status"><b>'+title+'</b><p>'+phrases(why,'why')+'</p></div>'+action(ok?'Replay animation':'Try again',ok?'scene(0)':'scene('+index+')')+action(fromList?'All animations':'Back to lesson',fromList?'list()':'close()','filmDone')
  const nextFilm=films[films.indexOf(f)+1]
  if(ok&&fromList&&nextFilm&&!filter)$('#filmQuiz').insertAdjacentHTML('beforeend',action('Next · '+esc(nextFilm.title)+' →',"open('"+nextFilm.key+"',true)",'filmDone'))
  $('#filmQuiz').scrollIntoView({block:'nearest'})
  $('#filmLines p').textContent=examples[f.key][1]
  feedback=why
  if(!prefs.muted&&!quiet)replay()
 }
 if(canSpeak)sound.addEventListener?.('voiceschanged',fillVoices)
 document.addEventListener?.('visibilitychange',()=>{if(document.hidden&&playing)toggle()})
 window.addEventListener?.('pagehide',stop)
 window.addEventListener?.('hashchange',()=>{if(root()?.open)close()})
 return {entry,list,search,open,close,scene,skip,toggle,speed,mute,voice,answer,films,art,spoken}
})()

