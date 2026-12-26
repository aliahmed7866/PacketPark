// Motion uses the same normalised clock as the original illustrations.
// Each family describes a different observation, with a complete static frame.
function walkPicture(f,i,still,glyph,story){
 const k=f.key,scene=f.scenes[i],prefix=k+'-'+i
 const ink='#092438',paper='#f2fbff',dim='#a8c7d8',sea='#7ff0ce',gold='#ffd485',red='#ffa499',sky='#8ccaff',slate='#1c455d'
 const total=(n,cb)=>Array.from({length:n},(_,n)=>cb(n)).join('')
 const rect=(x,y,w,h,color,r=7)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+color+'"/>'
 const disk=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const path=(d,c,w=2,dash='')=>'<path d="'+d+'" stroke="'+c+'" fill="none" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+(dash||'none')+'"/>'
 const group=(x,y,a,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+a+'</g>'
 const text=(x,y,s,c=paper,z=16,w=324)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+Math.min(z,w/(.61*String(s).length)).toFixed(2)+'" font-weight="680" fill="'+c+'">'+htmlSafe(String(s))+'</text>'
 const icon=(letter,x,y,s=.82)=>group(x,y,'<g stroke="'+ink+'" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none">'+glyph[letter]+'</g>',s)
 const tag=(x,y,w,s,c=slate)=>rect(x-w/2,y-15,w,30,c,8)+text(x,y+5,s,c===slate?paper:ink,15,w-8)
 const appear=(a,t=.1)=>still?a:'<g opacity="0"><animate attributeName="opacity" from="0" to="1" begin="'+t+'s" dur=".3s" fill="freeze"/><animateTransform attributeName="transform" type="translate" from="0 5" to="0 0" begin="'+t+'s" dur=".36s" fill="freeze"/>'+a+'</g>'
 const move=(a,x,y,u,v,t,d,hide=false)=>{
  if(still)return hide?'':group(u,v,a)
  return '<g opacity="0"><set attributeName="opacity" to="1" begin="'+t+'s" dur="'+d+'s" fill="'+(hide?'remove':'freeze')+'"/><animateTransform attributeName="transform" type="translate" from="'+x+' '+y+'" to="'+u+' '+v+'" begin="'+t+'s" dur="'+d+'s" fill="freeze" calcMode="spline" keySplines=".29 .1 .4 1"/>'+a+'</g>'
 }
 const tick=path('M-5 0l3 4 7-9',ink,3),cross=path('M-4 -4l8 8m-8 0 8-8',ink,3)
 const badge=(x,y,ok)=>group(x,y,disk(0,0,11,ok?sea:red)+(ok?tick:cross))
 const packet=color=>rect(-10,-7,20,14,color,3)+path('M-8 -5L0 1 8 -5',ink,1.5)
 const cuts=studioCuts[prefix]||[],beat=Math.max(1.25,Math.min(3.6,(cuts[0]??.42)*6))
 const trip=(x,y,u,v,c,t,d=1.25)=>move(packet(c),x,y,u,v,t,d,true)
 const line=(x,y,u,v,c,w=3,dash='')=>path('M'+x+' '+y+'L'+u+' '+v,c,w,dash)
 const arrow=(x,y,u,c)=>line(x,y,u,y,c)+path('M'+(u+(x<u?-7:7))+' '+(y-6)+'L'+u+' '+y+'l'+(x<u?-7:7)+' 6',c,2.8)
 const node=(j,x,y,hot=true)=>disk(x,y,31,hot?'#2a596e':'#193a50')+disk(x,y,28,slate)+icon(f.actors[j][0],x,y)+text(x,y+49,f.actors[j][1],hot?paper:dim,15,104)
 function frame(body,caption,col=sea){
  const headline=story?'':rect(0,0,360,34,slate,0)+text(180,23,scene.title,paper,17)
  const aria=[scene.title,scene.text,caption].join(' ')
  return '<svg class="filmArt" data-frame="'+prefix+'" viewBox="0 0 360 248" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+htmlSafe(aria)+'" font-family="system-ui,sans-serif">'+
   '<g opacity=".2">'+total(13,j=>total(7,n=>disk(12+j*28,20+n*31,1,'#76bcd1')))+'</g>'+headline+
   (story?body:group(14,25,body,.92))+rect(10,209,340,34,'#092438',9)+appear(text(180,231,caption,col,16,320),Math.max(3.7,beat+.7))+'</svg>'
 }
 if(k==='w0'||k==='w5'){
  const tcp=k==='w0',j=tcp?1:2
  const rows=tcp?[['SYN','Seq 20'],['SYN-ACK','Seq 70 · Ack 21'],['ACK','Ack 71']]:[['Discover','Broadcast'],['Offer','192.0.2.8'],['Request','Selected'],['ACK','Lease']]
  const last=tcp?i:i+1
  let b=''
  for(const [a,x] of [[0,49],[j,311]]){
   b+=icon(f.actors[a][0],x,28,.69)+text(x,63,f.actors[a][1],dim,14,90)+line(x,75,x,199,'#4c7a8f',2,'4 6')
  }
  rows.forEach(([name,detail],n)=>{
   if(n>last)return
   const y=86+n*(tcp?48:35),right=n%2===0,a=right?50:310,u=360-a,active=n===last,c=active?sea:dim
   const t=active&&i===0&&!tcp?beat:active?.28:.05
   b+=appear(arrow(a,y,u,c)+tag(180,y,tcp?(story?108:211):(story?102:185),story?name:name+'  ·  '+detail,active?sea:slate),t)
   if(active||i===0)b+=trip(a,y,u,y,gold,t+.26,1.55)+appear(disk(u,y,5,gold),t+1.7)
  })
  return frame(b,(tcp?['Client starts the connection','Server acknowledges the SYN','TCP open · TLS still to come']:['One address offered','Waiting for confirmation','Lease confirmed'])[i])
 }
 if(k==='w4'){
  let b=''
  const A=[54,64],B=[306,64],C=[180,147]
  function link(a,b,open,send,when){
   return line(...a,...b,open?sea:'#977483',3,open?'':'6 7')+(send?trip(...a,...b,gold,when,1.1):'')
  }
  b+=link(A,B,i!==2,i!==2,.2)+link(A,C,true,i>0,.35)+link(B,C,i!==1,i===0,1.4)
  if(i===0)b+=trip(...C,...A,gold,2.6)+trip(...A,...B,red,3.8)
  if(i===1)b+=appear(badge(256,97,false)+tag(294,168,111,'Discarding',red),beat)
  if(i===2)b+=appear(badge(180,64,false)+tag(180,27,105,'Link down',red),.2)+trip(...C,...B,gold,beat+.25)
  return frame(b+node(0,...A)+node(1,...B)+node(2,...C),['All ports forwarding · loop risk','One spare link breaks the loop','New path after convergence'][i],i===0?gold:sea)
 }
 if(k==='w3'){
  const row=(j,publicPort)=>{const x=j?285:75
   return icon('C',x,40)+text(x,79,'Laptop '+(j?'B':'A'))+text(x,100,(story?'Local port ':j?'10.0.0.5:':'10.0.0.4:')+'5100',dim,14,140)+
   arrow(x,138,j?213:147,j?gold:sky)+tag(x,181,119,publicPort,j?gold:sky)
  }
  let b=row(0,i?'40001':'?')+row(1,i?'40002':'?')+icon('R',180,137)+text(180,70,story?'Shared IP':'192.0.2.9',sea,14,90)
  if(i<2)b+=trip(75,137,144,137,sky,.35)+trip(285,137,214,137,gold,beat)
  if(i===2)b+=move(packet(gold),181,12,181,103,.2,1.3,true)+trip(216,124,285,109,gold,beat)+appear(badge(323,42,true),beat+1.15)
  return frame(b,['Same local port · different devices','Two outside ports','Reply to 40002 → laptop B'][i])
 }
 if(k==='w6'){
  const remaining=[120,90,0][i]
  const angle=remaining/120*360
  const from=[0,360,270][i]
  const arc='<circle cx="100" cy="101" r="55" fill="none" stroke="'+(i===2?sea:gold)+'" stroke-width="8" stroke-linecap="round" transform="rotate(-90 100 101)" pathLength="360" stroke-dasharray="'+angle+' 360">'+
   (still?'':'<animate attributeName="stroke-dasharray" from="'+from+' 360" to="'+angle+' 360" begin=".32s" dur="2.1s" fill="freeze"/>')+'</circle>'
  const b=disk(100,101,60,slate)+arc+appear(text(100,109,remaining+' s',paper,24),.45)+text(100,187,'Cache left',dim,15)+
   text(255,33,['12:00:00','12:00:30','12:02:00'][i],paper,20)+text(255,68,'Authority',dim,14)+appear(tag(255,91,145,i?'192.0.2.8':'NXDOMAIN',i?sea:red))+
   text(255,141,'Resolver',dim,14)+appear(tag(255,167,145,i===2?'192.0.2.8':'NXDOMAIN',i===2?sea:red),beat)
  return frame(b,['Name missing · error saved','New record · old answer','Fresh lookup finds the address'][i],i===1?gold:sea)
 }
 if(k==='w13'){
  let b=text(180,27,'Patch target  ·  version 9',sky,16)
  for(const j of [0,1]){
   const x=j?261:99,good=i===2||!j
   b+=icon('D',x,73)+text(x,118,'Server '+(j?'B':'A'),paper,17)+tag(x,145,132,'Files · v9')+
    appear(tag(x,181,132,!i?'Checking…':good?'Live · v9':'Live · v8',!i?slate:good?sea:red),j?beat:.2)
   if(i)b+=appear(badge(x+32,66,good),j?beat+.4:.4)
  }
  return frame(b,['Installer finished','B still runs the old process','Both instances verified'][i],i===1?red:sea)
 }
 if(k==='w16'){
  const axis=y=>line(27,y,333,y,'#47697d',2)+total(11,n=>line(30+n*30,y-5,30+n*30,y+5,dim,1))
  const b=text(180,24,'Request 42  ·  10:00',sky,16)+axis(75)+axis(160)+tag(180,52,132,'Sent · 05 s',sea)+disk(180,75,7,sea)+
   line(180,85,180,154,'#a0bcd0',2,'4 5')+(!i?'':appear(tag(188,112,90,'+5 s',gold),.2))+
   move(disk(0,0,7,i?sea:red)+tag(0,24,131,i?'Reply · 08 s':'Reply · 03 s',i?sea:red),120,160,i?270:120,160,i?beat:.05,1.15)
  return frame(b,['Raw logs · −2 seconds','Correct a copy of the timestamps','Elapsed · 3 seconds'][i],i?sea:red)
 }
 if(k==='w17'){
  let b=rect(54,16,252,179,paper,12)+rect(54,16,252,38,sky,10)+text(180,42,'Support ticket',ink,17)
  ;['Request   ·   42','Time   ·   10:15','Address   ·   8 Park Rd','Order   ·   £37.20'].forEach((v,j)=>{
   const y=77+32*j,keep=j<2
   b+=text(170,y,v,ink,15,201)
   if(i)b+=appear(badge(275,y-5,keep),j*.56)
   if(i===2&&!keep)b+=appear(rect(71,y-17,181,24,ink,4),beat+(j-2)*.5)
  })
  return frame(b,['Which fields help trace it?','Keep the time and request ID','Omit private details in images too'][i])
 }
 const comparison={
  w9:['Browser requests','pay.example.com','Only DNS name','shop.example.com','Valid dates · trusted chain','The hostname still has to match','Stop · wrong identity'],
  w10:['From domain','shop.example','Verified signature','shop.example','Read past the display name','Aligned DKIM · DMARC passes','Verify the payment separately'],
  w11:['Signed in','Maya','Receipt owner',i===2?'Lee':'Maya','Check a specific order','Maya can read her own receipt','Deny access to Lee’s receipt'],
  w14:['Passkey for','shop.example','Visiting',i===0?'shop.example':'shop-lookalike.example','Public key registered','Same design · different domain','Shop passkey unavailable here']
 }[k]
 if(comparison){
  const [a,v,b,w]=comparison,ok=v===w
  const colour=!i?sky:ok?sea:red
  const block=(y,letter,title,value,c)=>rect(19,y,322,78,slate,13)+disk(58,y+39,27,ink)+icon(letter,58,y+39,.73)+
   text(208,y+26,title,dim,14,232)+text(208,y+55,value,c,18,232)
  const stage=block(12,f.actors[0][0],a,v,sky)+appear(block(118,f.actors[1][0],b,i||k==='w14'?w:'Pending',colour),beat)+
    (i?move(disk(0,0,12,colour)+(ok?tick:cross),58,83,58,104,beat+.25,.64)+appear(text(205,109,ok?'Match':'Different',colour,14),beat+.75):line(58,92,58,116,dim,2,'4 6'))
  return frame(stage,comparison[i+4],k==='w10'&&i===2?gold:colour)
 }
 // Keep nodes stationary. Only the direction, evidence and stopping point change.
 const routes={
  w1:[['Outside the subnet','192.0.2.4/24 → 198.51.100.8','Route via the gateway','0'],
      ['Who has 192.0.2.1?','ARP request · local broadcast','Only neighbours hear it','01'],
      ['Gateway replies','Frame → gateway  ·  IP → shop','One packet · two destinations','10','01']],
  w2:[['Router advertisement','Prefix 2001:db8:1::/64 · A = 1','Prefix available','01'],
      ['Check for a duplicate','Tentative address · 2001:db8:1::8','No conflict in this example','1'],
      ['Router lifetime · 0','Address valid · no default route','Local traffic can still work','12!']],
  w7:[['Outbound connection','New TCP flow · allowed','Firewall saves the flow','01','12'],
      ['Reply to the laptop','Reverse flow · established','The reply matches state','21','10'],
      ['Separate connection','New inbound flow · no match','Blocked by the inbound policy','21!']],
  w8:[['Small packet · 1,280 B','Tunnel limit · 1,400 B','Small test passes','01','12'],
      ['Large packet · 1,500 B','ICMPv6 · Packet Too Big','Source learns the 1,400 B limit','01!','10'],
      ['Smaller packet · 1,400 B','Tunnel limit · 1,400 B','Fits the path','01','12']],
  w12:[['Two networks','Guest VLAN 20 · stock VLAN 40','Separate local networks','01'],
       ['A route exists','Can forward · check permission','Which policy applies?','01'],
       ['Guest → stockroom','Stockroom denied · web allowed','Verify both paths','01','12!']],
  w15:[['Tablet signed in','Session 24 · active','The service remembers the tablet','01','12'],
       ['Password reset','Session 24 · still active','Requests still work in this app','01','12'],
       ['Session revoked','Session 24 · invalid','Next request needs a sign-in','01!']]
 }
 const [label,detail,caption,...steps]=routes[k][i],stop=steps.some(s=>s.endsWith('!'))
 let body=tag(180,26,254,label,sky)+line(55,97,305,97,'#436279',3,'4 6')
 const xs=[55,180,305]
 steps.forEach((s,j)=>{
  if(s.length===1)return
  const x=xs[+s[0]],u=xs[+s[1]],dir=Math.sign(u-x),bad=s.endsWith('!'),t=j?Math.max(1.85,beat):.18,y=j&&s[1]===steps[0][0]?111:92
  const start=x+dir*31,end=u-dir*34
  body+=appear(arrow(start,y,end,bad?red:sea),t)+trip(start,y,end,y,bad?red:gold,t+.12,1.14)
  if(bad)body+=appear(badge(end,y,false),t+1.17)
 })
 if(k==='w8'){
  const width=[246,288,269][i]
  body+=rect(39,169,282,9,slate,4)+appear(rect(39,169,width,9,stop?red:sea,4),.25)+line(308,164,308,183,paper)
 }
 body+=total(3,j=>node(j,xs[j],97,steps.some(s=>s.includes(String(j)))))+appear(text(180,k==='w8'?199:184,detail,gold,16),beat)
 return frame(body,caption,stop?red:sea)
}
