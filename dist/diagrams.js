// Six units of diagram time per scene. A pause in the voice track anchors the next visual.
function lessonPicture(f,i,still,glyph,story=false){
 const k=f.key, cue=f.scenes[i], cuts=typeof studioCuts==='undefined'?[]:studioCuts[k+'-'+i]||[]
 const second=Math.min(4.4,(cuts[0]??.43)*6),third=Math.min(4.95,(cuts[1]??.72)*6)
 const white='#f6f9ff',blue='#83ceff',mint='#65efd3',red='#ff9a96',yellow='#ffdb77',lilac='#c8b2ff',ink='#0d1b36',pad='#243962',muted='#c2d2f2'
 const each=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
 const txt=(x,y,s,z=16,c=white,w=325)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+Math.min(z,w/(.615*String(s).length)).toFixed(2)+'" text-anchor="middle" font-weight="700">'+htmlSafe(s)+'</text>'
 const rect=(x,y,w,h,c,r=9)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const path=(d,c=muted,w=3)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
 const at=(x,y,s,m=1)=>'<g transform="translate('+x+' '+y+') scale('+m+')">'+s+'</g>'
 const icon=(g,x,y,m=.82)=>at(x,y,'<g stroke="'+ink+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none">'+glyph[g]+'</g>',m)
 const tag=(x,y,w,s,c=pad,z=15)=>rect(x-w/2,y-15,w,30,c,8)+txt(x,y+5,s,z,c===pad||c===ink?white:ink,w-9)
 const appear=(s,t=.15)=>still?s:'<g opacity="0"><animate attributeName="opacity" from="0" to="1" begin="'+t+'s" dur=".25s" fill="freeze"/><animateTransform attributeName="transform" type="translate" from="0 5" to="0 0" begin="'+t+'s" dur=".27s" fill="freeze"/>'+s+'</g>'
 const until=(s,t)=>still?'':'<g>'+s+'<set attributeName="opacity" to="0" begin="'+t+'s" fill="freeze"/></g>'
 function travel(s,x,y,u,v,t,d=1.35){
  if(still)return at(u,v,s)
  return '<g opacity="0"><set attributeName="opacity" to="1" begin="'+t+'s" fill="freeze"/><animateTransform attributeName="transform" type="translate" from="'+x+' '+y+'" to="'+u+' '+v+'" begin="'+t+'s" dur="'+d+'s" fill="freeze"/>'+s+'</g>'
 }
 const arrow=(a,b,y,c=blue)=>path('M'+a+' '+y+'H'+b+'m'+(a<b?-7:7)+' -6L'+b+' '+y+'l'+(a<b?-7:7)+' 6',c,2.7)
 const packet=(a,b,y,c,t=.2,d=1.65)=>arrow(a,b,y,c)+travel(rect(-8,-6,16,12,c,3)+path('M-6 -4L0 1 6 -4',ink,1.7),a,y,b-Math.sign(b-a)*13,y,t,d)
 const flash=(x,y,w,h,c,t=.12,d=1.3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+Math.min(6,h/2)+'" fill="'+c+'">'+(still?'':'<animate attributeName="width" from="0" to="'+w+'" begin="'+t+'s" dur="'+d+'s" fill="freeze"/><set attributeName="width" to="0" begin="0s" end="'+t+'s"/>')+'</rect>'
 const photo=rect(-16,-13,32,26,white,4)+rect(-13,-10,26,20,blue,2)+dot(7,-5,3,yellow)+'<path fill="#14786d" d="M-13 10V6L-4 -3 2 4 7 0 13 6V10Z"/>'
 function finish(body,point,accent=mint,t=third){
  const title=cue.title.replace(/12\.(\d\d)/g,'12:$1')
  const desc=title+'. '+cue.text+' '+point
  if(story){
   // Keep the precise lesson-specific diagram, with the title in the player.
   const illustration=body+appear(txt(180,232,point,16,accent,334),t)
   const ocean=illustration.replaceAll('#243962','#193e59').replaceAll('#1c3259','#19364d')
     .replaceAll('#304a74','#22536e').replaceAll('#c2d2f2','#cee1ef').replaceAll('#ffdb77','#f5bf6c')
     .replaceAll('#83ceff','#9ed6de').replaceAll('#65efd3','#82dec7').replaceAll('#f6f9ff','#f4fbff')
   return '<svg xmlns="http://www.w3.org/2000/svg" class="filmArt" data-frame="'+k+'-'+i+'" viewBox="0 0 360 248" role="img" aria-label="'+htmlSafe(desc)+'" font-family="system-ui,sans-serif">'+
     at(0,-15,ocean)+'</svg>'
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" class="filmArt" data-frame="'+k+'-'+i+'" viewBox="0 0 360 248" role="img" aria-label="'+htmlSafe(desc)+'" font-family="system-ui,sans-serif">'+
    rect(0,0,360,248,'#0a2339',0)+rect(0,0,360,45,'#18445c',0)+
    txt(180,29,title,19,white,330)+body+
    rect(0,204,360,44,ink,0)+appear(txt(180,232,point,16,accent,334),t)+'</svg>'
 }
 function journey(names,icons,leg,payload,result,style='normal'){
  const a=+leg[0],b=+leg[1],xs=[52,180,308],c=style==='stop'?red:style==='ok'?mint:yellow
  let body=each(3,j=>{
   const hot=j===a||j===b
   return '<g opacity="'+(hot?1:.6)+'">'+dot(xs[j],136,30,hot?pad:'#192f57')+icon(icons[j],xs[j],136,.92)+txt(xs[j],189,names[j],15,hot?white:muted,106)+'</g>'
  })
  if(a!==b){
   const dir=Math.sign(b-a),x=xs[a]+32*dir,y=xs[b]-32*dir
   if(Math.abs(a-b)===1){
    if(style==='stop')body+=packet(x,y-13*dir,136,c,.38,2)+appear(txt(y,144,'×',25,c),2.35)
    else if(style==='photo')body+=arrow(x,y,136,c)+travel(at(0,0,photo,.75),x,136,y-15*dir,136,.35,2.45)
    else body+=packet(x,y,136,c,.4,2.2)
   }else body+=packet(xs[a],xs[b],97,c,.35,2.15)
  }else body+=appear(dot(xs[a]+22,114,12,c)+txt(xs[a]+22,119,style==='stop'?'×':style==='ok'?'✓':'?',16,ink),second)
  return finish(appear(tag(180,69,Math.min(330,Math.max(124,payload.length*9+30)),payload,c,16))+body,result,c)
 }
 function compare(left,right,one,two,note,hot=1,warn=false){
  const tone=warn?red:mint
  let body=''
  for(const [j,row] of [one,two].entries()){
   const y=65+j*67,focus=j===hot,c=focus?tone:muted
   body+=rect(14,y,332,57,pad,12)+rect(14,y,5,57,c,3)
   body+=txt(98,y+22,j?right:left,15,c,146)+txt(98,y+43,row[0],14,white,149)
   body+=appear(tag(257,y+28,144,row[1],focus?c:ink,17),j===hot?second:.12)
  }
  return finish(body,note,tone)
 }
 // Each row attaches a condition to its outcome. The visual emphasis changes, not the order.
 function pair(a,b,lines){
  const [u,v,point,h=1,w=false]=lines[i]
  return compare(a,b,u.split('|'),v.split('|'),point,h,w)
 }
 function steps(rows,note,hot=i,warning=false){
  const c=warning?red:mint
  const body=rows.map((r,j)=>{
   const y=78+j*47,[a,b]=r.split('|'),active=hot===j
   // Keep later actions hidden while the learner is still gathering clues.
   if(['n12','d1','b7','b6','s5','b15','b16'].includes(k)&&j>i){
    return rect(12,y-20,336,40,pad,11)+dot(34,y,13,ink)+txt(34,y+5,j+1,14,white)+
     txt(124,y+5,a,15,muted,141)+txt(272,y+5,'?',18,yellow)
   }
   return rect(12,y-20,336,40,active?'#304a74':'#1c3259',11)+
    dot(34,y,13,active?c:pad)+txt(34,y+5,j+1,14,active?ink:white)+
    txt(124,y+5,a,15,active?white:muted,141)+appear(tag(272,y,134,b,active?c:ink,15),[.08,Math.min(second,2.3),Math.min(third,3.8)][j])
  }).join('')
  return finish(body,note,c,Math.max(3.9,third))
 }
 function terminal(command,lines,note,warn=false){
  const c=warn?red:mint
  return finish(rect(12,58,336,135,'#091932',12)+[red,yellow,mint].map((a,j)=>dot(30+15*j,74,4,a)).join('')+
   txt(180,105,command,17,blue,309)+appear(txt(180,142,lines[0],18,c,309),1.1)+appear(txt(180,174,lines[1],16,white,309),second),note,c)
 }
 if(k==='e0'){
  const names=['Browser','Edge','Origin']
  if(!i)return finish(icon('P',51,128)+icon('D',180,128)+icon('D',307,128)+txt(51,177,'Browser')+txt(180,177,'DNS')+txt(307,177,'Edge')+
   tag(180,69,237,'shop.example.com?',blue)+packet(79,148,112,blue,.15,1.5)+appear(packet(148,79,145,mint,second,1.2),second)+appear(txt(307,101,'192.0.2.20',14,mint),second),'DNS returns the edge IP')
  if(i===1)return journey(names,'PKH','10','Certificate for shop.example.com','Browser verifies the edge','ok')
  if(i===2)return journey(names,'PDH','11','Look for a fresh public image','A usable copy saves a trip')
  return journey(names,'PDH',['12','21','10'][i-3],['GET /photo.jpg','Image returned','Image delivered'][i-3],
   ['Miss · ask the shop’s server','Store only if the rule permits','Next visit may stop at the edge'][i-3],i===3?'normal':'photo')
 }
 if(k==='e1'){
  if(!i){
   const names=['shop','.example','.com'], x=[63,180,297]
   return finish(each(3,j=>until(tag(x[j],93,107,names[j],pad,19),[third,second,1][j])+appear(tag(x[j],93,107,names[j],[mint,blue,yellow][j],19),[third,second,1][j]))+
    appear(txt(297,139,'Top level',15,yellow),1)+appear(path('M130 153v8H340v-8',blue)+txt(235,185,'Domain · example.com',15,blue),second)+appear(txt(63,139,'Subdomain',15,mint),third),'Read right to left · start at .com',white,.1)
  }
  if(i===1)return journey(['Browser','Resolver','Saved IP?'],'PDT','01','Where is shop.example.com?','First check for a saved answer')
  if(i===2){
   let s=tag(76,125,118,'Resolver',blue,17)
   for(const [j,name] of ['Root','.com','Authority'].entries()){
    const y=76+j*50,t=j*1.62
    s+=tag(284,y,118,name,pad,16)+appear(path('M135 125L153 '+y,muted,2)+arrow(153,216,y-5,yellow)+arrow(216,153,y+9,mint),t)+
      travel(dot(0,0,5,yellow),153,y-5,200,y-5,t+.05,.68)+travel(dot(0,0,5,mint),215,y+9,169,y+9,t+.78,.7)
   }
   return finish(s,'Ask →     ← Reply',mint,.1)
  }
  if(i===3)return finish(tag(180,78,242,'shop.example.com',blue,18)+appear(path('M180 96v35m-7 -7 7 7 7 -7',yellow)+txt(241,118,'CNAME',14,yellow),.7)+appear(tag(180,159,242,'edge.example.net',mint,18),second),'Next · find the target’s IP')
  return finish(tag(180,72,218,'edge.example.net',blue)+appear(tag(57,120,72,'A',mint)+txt(215,126,'192.0.2.20',19),.5)+appear(tag(57,168,72,'AAAA',lilac)+txt(215,174,'2001:db8::20',19),second),'The browser can try an address')
 }
 if(['e2','r3','s2'].includes(k)){
  const failed=k!=='e2'&&i>=1,origin=k==='e2'?i>=2:i>0
  const c=failed?red:origin?yellow:mint
  const names=['Browser','Edge','Origin']
  let s=each(3,j=>icon('PKH'[j],54+j*126,118,.89)+txt(54+j*126,162,names[j],15))
  s+=appear(path('M84 119H150',mint,4)+tag(117,86,67,'Link 1',mint),k==='e2'&&i===0?3.9:.05)
  if(origin)s+=appear(path('M210 119H276',c,4)+tag(243,86,67,'Link 2',c)+dot(243,119,11,c)+txt(243,124,failed?'×':'?',16,ink),.65)
  const details=k==='e2'?['shop.example.com','Name ✓    Dates ✓    Trust ✓','New handshake at the origin','origin.example.com · separate ID'][i]:['Browser check passed','Origin check failed','Check both hostnames'][i]
  return finish(s+appear(txt(180,191,details,15,c),second),origin?(failed?'TLS · first link OK, second failed':'TLS checks each link separately'):'The edge proves its identity',c)
 }
 if(k==='e3'){
  const values=[0,300,240,120,0],x=[52,180,308]
  let s=each(3,j=>txt(x[j],71,['Visitor','Edge','Origin'][j],15,muted)+rect(x[j]-33,87,66,58,pad,11))
  const price=(j,n)=>tag(x[j],116,60,n,n==='£4'?mint:n==='£5'?yellow:pad,21)
  s+=i===2?until(price(2,'£4'),second):price(2,i<2?'£4':'£5')
  if(i===2)s+=appear(price(2,'£5'),second)
  if(i!==0)s+=i===1?appear(price(1,'£4'),1.9):i===4?until(price(1,'£4'),1.22):price(1,'£4')
  if(i===0)s+=packet(214,273,117,blue)
  if(i===1)s+=packet(273,214,117,mint)
  if(i===3)s+=packet(85,144,101,blue,.1,.55)+appear(packet(146,87,131,mint,.81,.95),.8)+appear(price(0,'£4'),1.92)
  if(i===4)s+=appear(tag(180,116,64,'Stale',red),1.22)+appear(packet(85,144,116,blue,1.65,.95),1.65)+appear(packet(215,274,116,yellow,2.9,.95),2.9)
  let start=(values[i-1]||0)*.65,end=values[i]*.65
  s+=rect(18,171,195,11,pad,5)+'<rect x="18" y="171" height="11" width="'+end+'" rx="5" fill="'+mint+'">'+(still?'':'<animate attributeName="width" from="'+start+'" to="'+end+'" dur="1.3s" fill="freeze"/>')+'</rect>'+txt(277,182,['First fetch','300 s left','240 s left','120 s left','Time up'][i],15,i===4?red:mint)
  return finish(s,['Ask the origin for the menu','Save a copy for five minutes','Only the shop’s copy changed','Hit · the edge still serves £4','Recheck on the next request'][i],i===4?yellow:mint)
 }
 if(k==='r2'){
  let text=['*','tea','hot.tea'][i],c=i===2?red:mint
  return finish(tag(118,83,82,'*',yellow,21)+txt(230,89,'.example.com',17)+
   appear(tag(118,141,82,text,c,17)+txt(230,147,'.example.com',17),.55)+
   appear(txt(180,186,['One slot for one label','One label · match','Two labels · no match'][i],17,c),second),'Certificate wildcard · one level',c)
 }

 if(k==='n0'){
  const jobs=['Application','Presentation','Session','Transport','Network','Data link','Physical']
  const details=['Application · send','Presentation · format','Session · chat','Transport · TCP','Network · IP','Data link · frame','Physical · bits']
  const order=[[0],[0,1,2],[3],[4,5,6],[6,5,4,3,2,1,0]][i]
  let s=icon('P',43,115,1.24)+icon('P',317,115,1.24)+txt(43,173,'You',15)+txt(317,173,'Friend',15)
  s+=at(43,111,photo,.85)
  for(const [j,name] of jobs.entries()){
   const y=50+21*j,row=(c,t)=>rect(81,y,198,19,c,5)+txt(180,y+14,(7-j)+'  '+t,14,c===pad?muted:ink,193)
   const when=order.indexOf(j)*(i===4?.49:1.36)+.08
   if(order.includes(j))s+=until(row(pad,name),when)+appear(row(i===4?mint:yellow,i===4?name:details[j]),when)
   else s+=row(pad,name)
  }
  if(i===4)s+=travel(at(0,0,photo,.85),260,111,317,111,3.55,1)
  return finish(s,['7 jobs help move one photo','App → format → session','TCP puts bytes back in order','IP → frame → bits','Work back up the stack'][i])
 }
 if(k==='n5'){
  const pts=[[[85,123],[275,123]],[[55,166],[180,79],[305,166]],[[69,83],[291,83],[291,162],[69,162]]][i]
  let s='',n=0
  for(const [j,[x,y]] of pts.entries())for(const [u,v] of pts.slice(0,j)){
   const h=j===pts.length-1
   s+=path('M'+x+' '+y+'L'+u+' '+v,pad,4)+appear(path('M'+x+' '+y+'L'+u+' '+v,h?yellow:mint,4),h?.5+n++*1.1:0)
  }
  s+=pts.map(([x,y],j)=>icon('H',x,y,1)+tag(x,y+9,30,'ABCD'[j],ink)).join('')
  return finish(s,['2 shops · 1 road','3 shops · 1 + 2 = 3 roads','4 shops · 3 + 3 = 6 roads'][i])
 }
 if(k==='n6'){
  const bits=i<2
  let s=txt(180,62,bits?'One IPv4 address':'One /27 block',16,muted)
  for(let j=0;j<32;j++){
   const x=33+j%8*42,y=90+(j>>3)*28,edge=j===0||j===31
   const color=bits?(i===1&&j>=27?yellow:blue):(i===3&&edge?red:mint)
   const cell=(c,v)=>rect(x-18,y-11,36,23,c,5)+txt(x,y+5,v,14,ink)
   const bit=('11000000000000000000001000000000')[j]
   s+=rect(x-18,y-11,36,23,pad,5)
   if(bits){
    s+=i===1&&j>=27?until(cell(blue,bit),second+(j-27)*.3):!i&&j===31?until(cell(blue,bit),second):cell(blue,bit)
    if(i===1&&j>=27)s+=appear(cell(yellow,'?'),second+(j-27)*.3)
    if(!i&&j===31)s+=appear(cell(yellow,1),second)
   }else if(i===2)s+=appear(cell(mint,j),Math.ceil(Math.log2(j+1))*.78)
   else s+=edge?until(cell(mint,j),j===0?.45:1.8)+appear(cell(color,j),j===0?.45:1.8):cell(mint,j)
  }
  return finish(s,['32 switches · each can be 0 or 1','27 fixed bits · 5 free bits','2 → 4 → 8 → 16 → 32 addresses','0 network · 1–30 hosts · 31 broadcast'][i],i===1?yellow:mint)
 }
 if(k==='l1'){
  let s=txt(180,73,'Last number of the address',16,muted)
  for(let j=0;j<4;j++){
   let x=54+84*j,c=[blue,yellow,mint,lilac][j]
   s+=rect(x-40,95,80,53,pad,7)+appear(rect(x-40,95,80,53,i===2&&j!==2?pad:c,7)+txt(x,127,j*64+'–'+(j*64+63),15,i===2&&j!==2?muted:ink,76),j*.78)
  }
  if(i===2)s+=appear(txt(222,177,'↑ 150',18,mint),second)
  return finish(s,['256 ÷ 4 = 64 per block','Start at 0 · add 64 each time','150 fits between 128 and 191'][i])
 }
 if(k==='n23'){
  let s=''
  const times=i===0?[50,50,50,50,50,50]:[10,90,10,90,10,90]
  const rows=i===2?['In','Out']:['Sent','In']
  s+=txt(180,73,i===0?'Every packet takes 50 ms':i===1?'Delay alternates · 10 ms and 90 ms':'A buffer holds early packets',16)
  rows.forEach((name,j)=>{
   const y=111+j*57
   s+=txt(32,y+5,name,15,muted)+path('M61 '+y+'H339',pad,4)
   times.forEach((ms,n)=>{
    const delay=i===2?(j?110:ms):j?ms:0,x=68+(160*n+delay)*.29
    s+=appear(dot(x,y,10,j?mint:yellow)+txt(x,y+4,n+1,12,ink),(n+delay/160)*.78)
   })
  })
  return finish(s,['Same spacing before and after','Average 50 ms · uneven arrivals','Smoother playback · extra delay'][i],mint,4.62)
 }
 if(k==='n9'||k==='l3'){
  let s=icon('S',42,128)+icon('S',318,128)+txt(42,170,'A',14)+txt(318,170,'B',14)
  s+=txt(180,69,'One shared cable',16,muted)+rect(65,89,230,83,pad,14)
  for(const [j,name] of ['Pupils · 10','Staff · 20'].entries()){
   const y=111+35*j,c=j?red:blue,blocked=i===2&&j===1
   s+=path('M73 '+y+'H287',ink,3)+travel(tag(0,0,100,name,c,14),121,y,blocked?179:236,y,.28+j*.65,2.1)
   if(blocked)s+=appear(path('M247 134v25',red,5)+txt(270,154,'×',24,red),1.5)
  }
  return finish(s,['Each group has its own VLAN tag','VLAN tags identify the two groups','VLAN 20 is missing from the list'][i],i===2?red:mint)
 }
 if(k==='n10'||k==='l4'){
  const separate=i===2&&k==='n10'
  let s=txt(180,73,separate?'Different channels':'Same channel',17)
  for(let j=0;j<2;j++){
   const y=110+j*53
   s+=icon('W',33,y,.72)+txt(72,y+5,j?'B':'A',16)
   for(let n=0;n<4;n++){
    const hot=separate||n%2===j
    s+=appear(tag(120+61*n,y,56,hot?'Talk':'Wait',hot?(j?mint:blue):pad,14),n*.9+.22)
   }
  }
  return finish(s,separate?'Both can talk at once':'They take turns using airtime')
 }
 if(k==='n21'||k==='l8'){
  const big=k==='l8',total=big?90:60,w=big?15:18,n=big?4:3,extra=big?25:12
  let s=txt(180,76,total+' W available',19)+rect(20,101,320,34,pad)
  if(i)for(let j=0;j<n;j++)s+=appear(rect(20+j*w*320/total,101,w*320/total-3,34,blue,5)+txt(20+(j+.5)*w*320/total,123,w+' W',14,ink),j*.43)
  if(i===2&&big)s+=appear(rect(234,101,87,34,mint,5)+txt(277,123,'25 W',15,ink),second)
  s+=appear(txt(180,172,i===2?(big?'60 + 25 = 85 W':'6 W left < 12 W needed'):i?n+' × '+w+' W = '+w*n+' W':big?'4 phones · 15 W each':'One cable · power and data',17),second)
  return finish(s,i===2?(big?'5 W left · check the port limit':'Free socket · too little power'):i?(total-w*n)+' W left':'All ports share this budget',i===2&&!big?red:mint)
 }
 if(k==='n14'){
  let s=path('M34 121H330',pad,8)+flash(34,117,56,8,red,.1,1.25)
  if(i)s+=flash(90,117,240,8,blue,1,2.2)
  ;[34,90,330].forEach((x,j)=>{
   if(j===2&&!i)return
   s+=dot(x,121,7,j===1?red:mint)+txt(x,99,['12:00','12:07','12:37'][j],14)+txt(x,153,['Saved','Fault','Back'][j],14,muted)
  })
  return finish(s+appear(txt(180,187,['7 min of orders at risk','30 min offline','RPO · lost work    RTO · downtime'][i],16,yellow),second),['Look back to the last backup','Count from fault to recovery','Compare against RPO and RTO'][i])
 }
 if(k==='n8'||k==='l2'){
  const last=k==='n8'&&i===2
  let s=txt(180,72,last?'Destination outside town':'Parcel for Oak Street',17)
  const names=['Oak Street','Whole town','Anywhere'],ways=['East','North','West']
  for(let j=0;j<3;j++){
   const hot=last?j===2:j===(i===0&&k==='l2'?1:0),y=99+j*38
   if(k==='l2'&&!i&&j===0)continue
   s+=tag(94,y,150,names[j],hot?blue:pad)+arrow(178,216,y,hot?mint:pad)+appear(tag(279,y,107,ways[j],hot?mint:pad),hot?second:.15)
  }
  return finish(s,last?'No closer match · use the default':!i?'Which sign describes the parcel?':'The most specific match wins')
 }
 if(k==='n15'){
  return journey(...[
   [['Phone','DHCP','Shop'],'PRH','10','Lease · 192.168.1.12','The phone gets its own address'],
   [['Phone','DNS','Shop'],'PDH','10','Shop · 192.0.2.20','DNS finds the destination'],
   [['Phone','Time','Shop'],'PTH','10','Clock sync','Check the certificate dates']
  ][i])
 }
 if(k==='n1')return journey(...[
  [['Phone','Wi-Fi','Switch'],'PWS','01','Join the access point','Wi-Fi joins the local network'],
  [['Phone','Switch','Printer'],'PSF','12','Print job','The job stays on this network'],
  [['Phone','Router','Web'],'PRD','12','Another network','The router forwards beyond the café']
 ][i])
 if(k==='l0')return journey(...[
  [['Phone','Resolver','Café'],'PDH','00','cafe.example.com','Name known · address unknown'],
  [['Phone','Resolver','Café'],'PDH','10','192.0.2.20','Resolver returns the answer'],
  [['Phone','Router','Café'],'PRH','02','GET /menu','Request the menu from the café']
 ][i])
 if(k==='n24'){
  const body=icon('F',51,117)+icon('S',180,117)+icon('S',309,117)+txt(51,163,'Printer')+txt(180,163,'Switch 2')+txt(309,163,'Switch 1')+
   tag(180,72,223,'Printer MAC · …2A',blue)+
   (i===2?packet(276,213,117,mint)+packet(147,83,117,yellow,second,1.2):packet(83,147,117,blue))+
   (i?appear(txt(115,188,'Port 3',14,yellow),1.2):'')+(i===2?txt(247,188,'Port 8',14,mint):'')
  return finish(body,['Find the printer’s address','Switch 2 learns …2A on port 3','Trace port 8 to switch 2, then port 3'][i])
 }
 if(k==='n3'||k==='l9'){
  const other=k==='l9'&&i>0
  let s=tag(180,76,247,'Server · 192.0.2.20',blue,18)
  for(const [j,num] of [80,443,8443].entries()){
   const x=76+104*j,hot=other?j===2:j===1
   s+=rect(x-37,101,74,74,pad)+rect(x-24,113,48,62,ink,4)+(hot&&(i||k==='l9')?until(txt(x,147,num,16,muted),second):txt(x,147,num,16,muted))
   if(hot&&(i||k==='l9'))s+=appear(rect(x-24,113,48,62,yellow,4)+txt(x,147,num,16,ink)+dot(x+16,161,3,ink),second)
  }
  return finish(s,(k==='l9'?['HTTPS usually uses 443','This example uses port 8443','Check TLS on 192.0.2.20:8443']:['IP address · find the server','Port 443 · select the service','Both sides speak HTTPS'])[i])
 }
 if(k==='n4'){
  if(!i)return steps(['Copper|Electrical','Fibre|Light','Wireless|Radio'],'Match the signal to the medium',1)
  const fail=i===1
  return finish(icon('H',40,115)+icon('H',320,115)+path('M64 115H296',pad,6)+flash(64,112,fail?30:232,6,fail?red:mint,.35,2)+txt(180,82,'3 kilometres',16)+appear(txt(180,175,fail?'Office cable · out of range':'Fibre · compatible ends',16),second),fail?'A normal patch lead falls short':'Check distance and speed',fail?red:mint)
 }
 if(k==='n13'||k==='s11'){
  const shop=k==='n13'
  let s=''
  if(!shop&&i===2)return compare('Old version','New version',['99 of 99','100% paid'],['0 of 1','0% paid'],'Check each group separately',1,true)
  const rows=shop?[['Noon','20 orders',1],['Midnight','20 orders',1]]:[['All','99% paid',.99],['New','0% paid',0]]
  for(const [j,[label,value,p]] of rows.entries()){
   if(!i&&j)continue
   const y=86+j*66
   s+=txt(59,y,label,15)+rect(106,y-15,230,19,pad,6)+flash(106,y-15,p*230,19,j?red:mint,j*.94+.05,1.6)+appear(txt(220,y+26,value+(shop?(j?' · unexpected':' · usual'):(j?' · 0 of 1':' · 99 of 100')),14,j?red:mint),1.7+j*.94)
  }
  return finish(s,shop?(i===0?'What’s normal at lunchtime?':'Compare similar times of day'):!i?'A high average can hide failures':'Check each version separately')
 }

 if(k==='t2'){
  const rows=[
   ['terraform init','Backend ready','Providers and modules ready','Prepare the project'],
   ['terraform validate','Configuration valid','Live service still untested','Check the files first'],
   ['terraform plan','− 1 shop to destroy','Stop · investigate this change','A preview leaves the shop intact'],
   ['terraform apply saved.plan','Fixed file · new plan','0 to destroy · 60 s → 300 s','Apply only the revised, reviewed plan'],
   ['terraform plan','No changes','Check the real shop too','Test the customer journey']
  ][i]
  return terminal('$ '+rows[0],rows.slice(1,3),rows[3],i===2)
 }
 if(k==='t3'||k==='b1'){
  if(k==='b1'&&i===2)return terminal('$ terraform plan',['Service verified · 300 s','No changes'],'Check the service and the next plan')
  const min=(k==='t3'&&i<2)?2:5
  return finish(tag(65,117,95,min+' min',blue,19)+arrow(116,137,117)+tag(180,117,73,'× 60',yellow,19)+arrow(222,244,117)+
   appear(tag(298,117,93,min*60+' s',mint,20),second)+txt(65,163,'Input',15)+txt(180,163,'Formula',15)+txt(298,163,'Result',15),
   (k==='b1'?['Plan · 60 s → 300 s','Check the unit in the plan','Verify 300 s at the service']:['One input in minutes','Convert minutes to seconds','Same formula · different input'])[i])
 }
 if(k==='t5'){
  let s=icon('P',47,110)+icon('D',180,110)+icon('P',313,110)+txt(47,159,'Sam')+txt(180,159,'Shared state')+txt(313,159,'Jo')
  if(!i)s+=arrow(76,148,110)+arrow(284,212,110)
  else s+=packet(76,148,110,mint)+appear(icon('K',207,88,.62),.33)+appear(tag(258,110,61,'Wait',yellow),second)
  return finish(s,['Two writers · one record','Sam holds the lock','Wait for the active write to finish'][i])
 }
 if(k==='b9')return steps(['Workspace|ID 42','Reference|workspace.id','Environment|Uses ID 42'],['The parent returns its ID','Reference the actual output','A typed value can miss the link'][i])
 if(k==='d2'||k==='b8'){
  const parent='Shop workspace · 42'
  return finish(tag(180,78,216,parent,blue,18)+
   each(2,j=>{
    const x=j?265:95
    return appear(path('M180 94V114H'+x+'V141m-5 -6 5 6 5 -6',mint)+tag(x,165,148,(j?'Hostname set':'Environment'),i===j+1?mint:pad),j?second:.55)
   }),['Two parts share one parent','Environment holds the behaviour','Names belong to the workspace'][i])
 }
 if(k==='d4'||k==='d8'){
  const tested=k==='d8',draft=i>0
  let s=tag(91,120,142,tested?'Tested pair':'Snapshot',blue,17)+arrow(163,201,120,mint)+tag(270,120,131,tested?'E3 + H2':'Rules v3',mint)
  if(draft)s+=appear(tag(270,171,131,tested?'E4 · draft':'v4 · draft',yellow),.65)
  return finish(s+txt(180,76,tested?'Environment + hostnames':'Version reference',16,muted),tested?['Keep both version numbers','A draft has no test result','Promote the exact tested pair'][i]:['Pin the chosen version','Both versions exist','The pointer still selects v3'][i])
 }
 if(k==='d6'||k==='b10'){
  let s=txt(180,76,(k==='d6'?'Staging · ':'')+'Job 42',18,yellow)
  for(let j=0;j<3;j++){
   const x=63+j*117,c=j<i?blue:j===i?mint:pad
   if(j)s+=path('M'+(x-99)+' 120h80',j<=i?mint:pad,4)
   if(j>i)s+=dot(x,120,17,pad)+txt(x,126,String(j+1),16,muted)
   if(j<=i)s+=appear(dot(x,120,17,c)+txt(x,126,j===1&&i===1?'…':'✓',18,ink),j*.69)
   s+=txt(x,170,['Accepted','Pending',k==='d6'?'Active':'Done'][j],16,j===i?mint:muted)
  }
  return finish(s,['Save the tracking number','Accepted can still mean waiting',k==='d6'?'Test staging · live is separate':'Verify the actual result'][i])
 }
 if(k==='d7'||k==='b4'||k==='n7'){
  const router=k==='n7',drift=k==='d7'||i>0
  if(k==='d7'&&i===2)return steps(['File edit|300 s → 60 s','Saved state|60 seconds','Service|60 seconds'],'If approved, edit and plan again',0)
  let rows=router?['File|Port 3 on','Router|Port 3 '+(drift?'off':'on'),'Comparison|'+(drift?'Drift':'Match')]:
   ['File|300 seconds','State|'+(k==='d7'&&i>0?'60':'300')+' seconds','Service|'+(drift?'60':'300')+' seconds']
  return steps(rows,({n7:['Deploy from the file','The file stayed the same','Review before rebuilding'],d7:['Investigate the difference','Refresh-only apply updates state','Keep 60 s? Update the file too'],b4:['State tracks the live object','The service changed by hand','Find out why before applying']})[k][i],k==='d7'?[2,1,0][i]:[0,2,2][i],drift&&!(k==='d7'&&i===1))
 }
 if(k==='t6'||k==='b5'){
  const object=k==='b5'?'Shop 42':'Sign 42'
  const linked=k==='t6'?i===2:i>0
  let s=icon('F',70,104,1.07)+icon('H',290,104,1.07)+txt(70,155,'Resource',15)+txt(290,155,object,15)
  if(linked)s+=appear(path('M94 106H262',mint)+tag(180,106,102,'In state',mint),.38)
  else s+=tag(180,106,105,'No link',pad)
  return finish(s,(!i?object+' already exists':!linked?'Match the address to the ID':k==='b5'&&i===2?'Stop · why replace the shop?':'Import links the same object'),k==='b5'&&i===2?red:mint)
 }
 if(k==='t0'||k==='t1'||k==='d0'){
  const lines={
   t0:[['Shop configuration','Menu lifetime = 300 s','Save the desired result','Describe the goal'],['terraform plan','Service 60 s → file 300 s','Review the difference','Nothing has changed yet'],['terraform apply','Approved · set 300 s','Check the live value','Repeat the process safely']],
   t1:[['File → Terraform → Provider','Menu lifetime = 300 s','Provider knows the service','Each part has its own job'],['Provider → API','Request · update menu rule','Check account and rights','The API receives the request'],['Terraform state','Menu rule ↔ object 42','Link saved in state','Protect this record']],
   d0:[['Local name · dm','akamai/delivery-manager','The source picks the package','A nickname is local to the module'],['terraform init','Install the provider','Keep secrets out of the file','Prepare the project'],['Practice account','Target · Shop team','Can this role edit the rule?','Check account and permission']]
  }[k][i]
  return terminal(lines[0],lines.slice(1,3),lines[3])
 }
 if(k==='n16'||k==='s4'||k==='s8'){
  const isolate=k==='s8',exit=k==='s4'
  let s=icon('C',50,122,1.05)+txt(50,169,'Laptop',15)+icon('D',312,85)+icon('H',312,165)
  s+=txt(209,68,isolate?'Support':'Office tunnel',15)+txt(206,193,isolate?'Ordinary web':'Direct web',15)
  if(!isolate||i>0)s+=path('M80 120L114 86H280','#186766',15)+packet(116,279,86,mint)
  if(isolate||(!exit&&i===2))s+=path('M80 124L114 160H280',pad,10)+packet(116,isolate?194:279,160,isolate?red:blue)+
    (isolate?txt(206,169,'×',28,red):'')
  return finish(s,({n16:['Protected path to work','Office rules still apply','Other traffic can go directly'],s4:['Where did the login appear?','The office can be the exit','Check the route before deciding'],s8:['Ordinary traffic blocked','A support exception still works','Check the allowed destination']})[k][i])
 }
 if(k==='s0'||k==='e5'||k==='r5'||k==='b13'){
  const ok=k==='b13',stage=i
  const blocked=k==='s0',rows=ok?
   ['Request 42|GET /menu','Reply 42|'+(i?'200 OK':'Await reply'),'Request 43|'+(i===2?'Logo · 404':'Not checked')]:
   ['Browser 42|403 refused','Edge 42|'+(!i?'Check log':blocked?(i===2?'Denied':'Possible'):'Forwarded'),
    'Origin 42|'+(i===2?(blocked?'No visit':'Denied'):blocked&&i?'Possible':'Check log')]
  return steps(rows,ok?['Read the method and path','Pair the response with the request','Only the logo request failed'][i]:
   ['Status alone cannot tell us','Follow the same request ID',blocked?'Edge refused this payment':'Origin refused this visit'][i],blocked&&i===2?1:stage,!ok&&i===2)
 }
 if(k==='t4'||k==='b2'){
  const map=k==='b2'
  return finish(tag(180,75,231,map?'Shop hours · map':'One shop module',blue,18)+
   each(2,j=>appear(tag(77,121+j*49,120,j?'London':'Leeds',pad)+arrow(147,192,121+j*49)+tag(270,121+j*49,128,map?(j?'10 am':i?'8 am':'9 am'):i===2?(j?'ID 43':'ID 42'):'New shop',j===i-1?yellow:mint),j?second:.33)),
   (map?['Each name selects a value','Only Leeds changed','London still opens at 10']:['Reuse the same design','Each branch has its own name','Pass each ID to the next step'])[i])
 }
 if(k==='n12')return steps(['Save|Settings v1','Change|Try v2','If it fails|Restore v1'],['Save the working settings','Make one agreed change','Verify the restored version'][i])
 if(k==='n19')return pair('Rule 1','Rule 2',[
  ['All visitors|Deny','Pass holders|Allow','Start at the top',0,true],
  ['All visitors|Deny','Pass holders|Skipped','Stop at the first match',0,true],
  ['All visitors|Matched','Pass holders|Unreached','An earlier rule can hide a later one',0,true]])
 if(k==='d5')return steps(['DNS|Find an IP','Certificate|Check name','Mapping|Choose site'],['Which shop did they ask for?','Map the name to the right setup','Check all three for one name'][i],[0,2,1][i])
 if(k==='d1')return steps(['Account|Practice shop','Workspace|Shop team','Public traffic|Unchanged'],['Group the shop settings','Verify who can edit','Creating a workspace sends no traffic'][i])
 if(k==='b7')return steps(['Request|Preview only','terraform plan|'+(i<2?'Check verb':'Preview'),'terraform apply|Can change'],['What did the team ask for?','Keep the service unchanged','Choose plan for a preview'][i],i,i===2)
 if(k==='b6')return steps(['Proposed|Shared plan','Policy|Review limits','Run status|Preview only'],['Review as a team','A rule may stop the change','Was the plan actually applied?'][i])
 if(k==='s5')return steps(['Login request|Unexpected','Approval|Declined','Trusted help|Report time'],['You did not start this sign-in','Decline the prompt','Keep the code private'][i],i,!i)
 if(k==='b15')return steps(['AI claim|Possible fault','Records|Insufficient','Verdict|Unverified'],['A claim needs evidence','Compare expected and actual','Ask for the missing evidence'][i])
 if(k==='b16')return steps(['Previous|Working v1','Release v2|Payment fails','Recovery|Retest v1'],['Agree when to stop','Test more than the home page','Verify checkout after rollback'][i],i,i===1)

 if(['e4','t7','r7','s9','b12','b3'].includes(k)){
  const examples={
   e4:[['New banner','Old banner'],['Test the new banner','Real shoppers still see the old one','Check the live version']],
   t7:[['Plan A','Plan B'],['Each workspace has its own state','Preview A changes nothing live','Review plan B separately']],
   r7:[['5 min','60 min'],['Shorter timer in rehearsal','Live still uses one hour','Check the version on each network']],
   s9:[['Tested','Unknown'],['A folder name is only a label','Which users got the update?','Check activation and target']],
   b12:[['Test route','Usual route'],['Same name · shop.example.com','Test traffic goes to staging','Verify host and environment']],
   b3:[['Shop A','Shop B'],['One module · two accounts','Provider settings select an account','Check the target before apply']]
  }[k]
  const hot=({b12:0,b3:0,t7:i===2?1:0})[k]??(i?1:0)
  let s=each(2,j=>{
   const x=95+170*j,c=hot===j?yellow:blue
   const name=k==='b3'?'Account '+(j?'B':'A'):j?'Production':'Staging'
   const status=examples[0][j]
   return rect(x-78,61,156,128,pad,15)+txt(x,85,name,16,c)+icon(k==='t7'?'F':'H',x,119,.85)+appear(tag(x,166,136,status,c,16),j===hot?.35:second)
  })
  return finish(s,examples[1][i])
 }
 if(k==='r0'||k==='r1'||k==='s1'){
  const negative=k==='r0',two=k==='r1'
  const top=two?'Sam’s resolver':'Authority',bottom=two?'Jo’s resolver':'Saved answer'
  const old=negative?'No such name':'192.0.2.10',fresh='192.0.2.20'
  let s=each(2,j=>{
   const y=84+j*76
   return icon(j?'T':'D',39,y,.83)+txt(116,y+5,j?bottom:top,14,white,105)+
    appear(tag(260,y,149,j||!i&&!two?old:fresh,j?yellow:mint),j&&i===2?second:.2)
  })
  if(two)s+=txt(117,116,'285 s left',14,mint,118)+rect(187,109,146,7,pad,3)+flash(187,109,139,7,mint,.3,.8)
  s+=rect(187,184,146,7,pad,3)+flash(187,184,two?39:[131,87,39][i],7,yellow,.4,1.35)+txt(117,191,(two?80:[270,178,80][i])+' s left',14,yellow,118)
  return finish(s,(negative?['A missing name can be cached','The new record exists at the source','The cached miss can still be used']:two?['Sam sees the newer address','Jo can still see the old one','Compare addresses and timers']:['The resolver saved an address','Only the source has changed','Check the remaining lifetime'])[i])
 }
 if(k==='r4'){
  if(i===2)return steps(['Small|Sam + small','Large|Sam + large','Cache keys|Different'],'Include size if the result depends on it',2)
  const drink=(x,y,m)=>at(x,y,'<path d="M-21 -22H21L16 24H-16Z" fill="#ffe0ad"/>'+rect(-24,-28,48,9,lilac,4)+txt(0,6,'Sam',15,ink),m)
  return finish(drink(85,123,.92)+txt(85,184,'Small',16)+
   (i?appear(drink(275,116,1.32)+txt(275,184,'Large',16),.5)+appear(tag(180,116,83,'Sam?',yellow,18),second):''),
   ['One label · one order','Two sizes share the same label','Include size in the cache key'][i])
 }
 if(k==='n2')return pair('Provider','Customer',[
  ['Rented VM|Building','Rented VM|Equipment','Rent a kitchen · choose your tools',0],
  ['Infrastructure|Hardware','Operating system|Updates','The customer patches the VM'],
  ['Ordering app|Runs the app','User access|Permissions','You still choose who can sign in']])
 if(k==='n11')return pair('Power','Cooling',[
  ['Battery|On','Air intake|Open','The switch stays on',0],
  ['Battery|On','Air intake|Blocked','Temperature rises',1,true],
  ['Power light|On','Temperature|High','Check airflow and fan readings',1,true]])
 if(k==='n17')return pair('Identity','Permission',[
  ['Named pass|Sam','Display case|Locked','Authentication · who are you?',0],
  ['Museum entry|Allowed','Open case|Denied','Entry does not unlock the case',1,true],
  ['Who signed in?|Sam','What can Sam do?|Enter only','Authorisation sets the limits']])
 if(k==='n18'){
  let s=icon('H',304,123,1.2)+rect(242,76,9,98,pad)+rect(242,111,9,25,mint)
  s+=each(i?15:1,j=>travel(dot(0,0,10,j?blue:yellow),26,126,221-(j%5)*36,124+(i?Math.floor(j/5)*29-29:0),j*.17,1.8))
  return finish(s+txt(177,69,i?'Many arrivals · one entrance':'One customer reports trouble',16),['Who else is affected?','Demand can exceed capacity','A crowd alone cannot prove intent'][i])
 }
 if(k==='n20')return pair('Original test','Repeat test',[
  ['Checkout|Slow','Scope|Who else?','Identify the slow step',0],
  ['Old cable|Slow','Known good cable|Retest','Change one thing at a time'],
  ['Old cable|Slow','Known good cable|Still slow','The cable is less likely',1,true]])
 if(k==='n22'&&i===2)return steps(['Your gateway|192.168.1.99','Neighbour|192.168.1.1','Router|192.168.1.1'],'Compare the gateway settings',0,true)
 if(k==='n22')return pair('Local printer','Remote site',[
  ['Same network|Works','Via gateway|Unverified','Local printing stays inside',0],
  ['Same network|Works','Wrong gateway|Fails','Remote traffic needs a way out',1,true],
  ['This laptop|Works','This laptop|Fails','Compare with a working neighbour',1,true]])
 if(k==='l5'){
  let s=''
  for(const [j,[title,actual,limit]] of [['Offline',15,20],['Data lost',12,5]].entries()){
   if(!i&&j)continue
   const y=92+j*70
   s+=txt(55,y+4,title,15)+rect(104,y-10,222,19,pad)+flash(104,y-10,actual*10,19,j?red:mint,j*.6+.1,1.6)+path('M'+(104+limit*10)+' '+(y-16)+'v32',yellow,3)+appear(txt(208,y+32,actual+' min · limit '+limit+' min',14),1.75+j*.6)
  }
  return finish(s,['Back within the 20 minute target','12 minutes lost · 7 over target','Recovery passed · data loss failed'][i],i?red:mint)
 }
 if(k==='l6'&&i===2)return steps(['Server|Same IP','TCP 443|Rule matches','TCP 8443|No match here'],'Check the remaining rules too',2,true)
 if(k==='l6')return steps(['Source|Visitor','Destination|Shop','Service|HTTPS · 443'],['Who wants to go where?','This rule allows web traffic','A different port needs a check'][i],[0,2,2][i])
 if(k==='l7')return pair('Sam','Jo',[
  ['Same page|Fails','Same page|Unknown','Find a useful comparison',0,true],
  ['Same page|Fails','Same page|Works','One destination · two users'],
  ['Same page|Fails','Same page|Works','Compare devices and permissions',0,true]])
 if(k==='r6')return journey(['Buyer','Monitor','Shop'],'PKH',['01','12','11'][i],['Rule matched','Buyer continues','Log · allowed'][i],['The monitor records a concern','A flag can still allow the visit','Check the action in the record'][i],i?'ok':'normal')
 if(k==='s6')return pair('Assignment','Permission',[
  ['Project|Active','Extra access|Granted','Access has a purpose',0],
  ['Project|Ended','Extra access|Still active','The permission outlasts the work',1,true],
  ['Current duties|Check','Agreed expiry|Review','Remove access through the process']])
 if(k==='s7')return pair('Alerts','Sensor',[
  ['Dashboard|0 new','Last update|Unknown','Is the screen up to date?',0],
  ['Dashboard|0 new','Last update|3 hours ago','The data may be stale',1,true],
  ['Expected|Every minute','Last update|3 hours ago','Verify reporting before trusting zero',1,true]])
 if(k==='s10')return pair('Report','Saved plan',[
  ['Displayed value|••••••','File access|Check','Only the display is masked',0],
  ['Displayed value|••••••','Original value|May remain','The file still needs protection',1,true],
  ['Approved view|Redacted','Original file|Restricted','Check who can read the original']])
 if(k==='b14')return pair('Page','Order',[
  ['Before edit|Loads','Before edit|Confirmed','Save a working example'],
  ['New banner|Looks good','After edit|Untested','Check the important action',1,true],
  ['Same test|Loads','Final order|Confirmed','Verify what the shop recorded']])
 if(k==='s3'||k==='d3'||k==='b11'){
  const bad=k==='s3'&&i===1
  let s=icon('F',46,88)+icon('K',46,165)+txt(119,94,'Poster',15)+txt(119,171,'Receipt A',15)
  s+=packet(163,213,90,mint)+tag(281,90,124,k==='d3'&&i>0?(i===2?'Draft · 300 s':'300 s'):'Shared',mint)
  s+=bad?packet(163,213,165,red)+tag(281,165,124,'Buyer B!',red):path('M163 165H185',muted)+appear(txt(197,172,'×',26,red)+tag(281,165,124,'Private',yellow),second)
  return finish(s,({s3:['Public and private are different','Wrong buyer · stop and report','Test two fictional buyers'],d3:['Match public images only','Five minutes = 300 seconds','A draft still needs activation'],b11:['Public image may be reused','Exclude personal receipts','Test both sides of the rule']})[k][i],bad?red:mint)
 }
 throw new Error('Missing lesson diagram '+k)
}
