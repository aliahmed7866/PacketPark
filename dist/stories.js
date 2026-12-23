// Coordinates use a 360 × 248 stage. The player drives the six-unit clock.
// Each piece of scenery has a final state for people who prefer less motion.
function illustratedScene(f,i,still){
 const k=f.key, cue=f.scenes[i],gold='#f5bf6c',cream='#fff1d3',sky='#99cdd9',teal='#65c8b3',rose='#f07e69',ink='#251f30',wine='#963b50',wood='#99563c',slate='#3c5268'
 const times=storyBeats[k+'-'+i].slice(1).map(([,v])=>v*6)
 const many=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
 const g=(x,y,s,m=1)=>'<g transform="translate('+x+' '+y+') scale('+m+')">'+s+'</g>'
 const r=(x,y,w,h,c,b=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+b+'" fill="'+c+'"/>'
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const path=(d,c,w=2,fill='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="'+fill+'"/>'
 const shape=(d,c)=>path(d,'none',0,c)
 const label=(x,y,s,c=cream,size=16)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle" font-size="'+size+'" font-weight="600">'+htmlSafe(s)+'</text>'
 const fade=(s,t=.1)=>still?s:'<g opacity="0"><animate attributeName="opacity" from="0" to="1" begin="'+t+'s" dur=".34s" fill="freeze"/><animateTransform attributeName="transform" type="translate" from="0 6" to="0 0" begin="'+t+'s" dur=".4s" fill="freeze"/>'+s+'</g>'
 const before=(s,t)=>still?'':'<g>'+s+'<set attributeName="opacity" to="0" begin="'+t+'s" fill="freeze"/></g>'
 const move=(s,x,y,a,b,t,d=1.1)=>still?g(a,b,s):'<g opacity="0"><set attributeName="opacity" to="1" begin="'+t+'s" fill="freeze"/><animateTransform attributeName="transform" type="translate" from="'+x+' '+y+'" to="'+a+' '+b+'" calcMode="spline" keySplines=".33 0 .18 1" begin="'+t+'s" dur="'+d+'s" fill="freeze"/>'+s+'</g>'
 const soar=(...args)=>before(move(...args),args[5]+(args[6]||1.1))
 const line=(x,y,b,c,t,d=.75)=>fade(path('M'+x+' '+y+'H'+b,c,2)+path('M'+(b-Math.sign(b-x)*6)+' '+(y-5)+'L'+b+' '+y+'l'+(-Math.sign(b-x)*6)+' 5',c),t)+soar(dot(0,0,5,cream),x,y,b,y,t+.1,d)
 const result=(s,t=4,c=gold)=>fade(label(180,233,s,c,Math.min(16,550/s.length)),t)
 const bench=r(14,174,332,5,wood)+r(13,172,334,3,gold)
 const photo=r(-22,-18,44,36,cream)+r(-19,-15,38,27,sky,1)+dot(10,-7,5,gold)+shape('M-19 12V7L-6 -7 2 4 10 -1 19 7V12Z',slate)+shape('M-19 12L-4 0 11 12Z',teal)
 const phone=r(-29,-55,58,110,cream,10)+r(-26,-52,52,104,ink,8)+r(-23,-42,46,80,slate,5)+r(-7,-48,14,2,gold)+r(-9,44,18,3,cream)
 const rack=many(3,j=>g(0,j*27-27,r(-37,-12,74,25,sky,4)+r(-34,-9,68,19,slate,3)+many(4,n=>r(-27+n*5,-4,2,9,sky))+dot(22,0,4,teal)))
 const shop=r(-39,-17,78,58,cream)+r(-32,1,33,27,slate)+r(9,-1,22,42,wood)+dot(16,21,2,gold)+path('M-25 18l8 -9m-1 13 9 -10',sky)+many(7,j=>g(-36+j*12,0,shape('M-6 -21l'+(6-j*2)+' -20h12L6 -21v6a6 6 0 0 1-12 0Z',j%2?cream:rose)))
 const lock=path('M-9 -4v-8a9 9 0 0 1 18 0v8',cream,5)+r(-15,-6,30,24,gold,4)+dot(0,4,4,ink)+r(-2,5,4,7,ink)
 const check=dot(0,0,13,teal)+path('M-6 0l4 5 8 -10',ink,3)
 const cross=dot(0,0,13,rose)+path('M-5 -5L5 5M5 -5L-5 5',ink,3)
 const shelf=r(-44,23,88,6,wood)+r(-46,20,92,4,gold)+many(4,j=>r(-35+j*10,-15-(j%2)*9,9,35+(j%2)*9,[wine,teal,cream,rose][j],1))
 const nodes=(a='Browser',b='Edge',c='Origin')=>bench+g(49,126,phone,.82)+g(180,135,rack,.91)+g(310,135,shop,.89)+label(49,200,a)+label(180,200,b)+label(310,200,c)
 const link=(x,t,good=true)=>fade(path('M'+(x-31)+' 116h62',good?teal:rose,4)+g(x,111,good?lock:cross,.86),t)
 const stamp=(x,y,s,t,c=cream)=>fade(r(x-36,y-14,72,28,c,5)+label(x,y+6,s,ink),t)
 function frame(body){
  return '<svg xmlns="http://www.w3.org/2000/svg" class="filmArt" data-frame="'+k+'-'+i+'" viewBox="0 0 360 248" role="img" aria-label="'+htmlSafe(cue.title+'. '+cue.text)+'" font-family="system-ui,sans-serif">'+body+'</svg>'
 }
 if(k==='e0'){
  const world=nodes()
  if(!i)return frame(world+fade(g(49,123,shop,.45))+fade(label(180,26,'shop.example.com?',cream,19),.4)+line(65,54,153,gold,times[0])+stamp(190,54,'DNS',1.4,sky)+line(123,82,75,teal,2.7)+fade(r(122,70,116,26,ink)+label(180,88,'192.0.2.20',teal,15),3.55)+result('DNS finds an edge address'))
  if(i===1)return frame(world+fade(r(46,10,268,54,cream,4)+label(168,33,'shop.example.com',ink,18)+r(84,43,133,3,wood)+r(84,50,96,3,wood))+
   fade(g(274,38,check,1.3),1.8)+link(111,3.4)+result('An encrypted first connection'))
  if(i===2)return frame(g(180,115,shelf,2.1)+fade(label(180,26,'Edge cache',gold,19))+
   fade(g(231,112,photo,1.26),times[0])+move(path('M23 23l24 24',cream,9)+'<circle r="32" fill="none" stroke="'+gold+'" stroke-width="6"/>',129,112,231,112,.5,2.7)+result('Is the right picture still fresh?'))
  if(i===3)return frame(world+fade(label(180,30,'No usable copy',rose,18))+fade(g(180,77,cross),.5)+line(216,117,267,gold,times[0],1.45)+fade(g(308,63,photo),4.2)+result('Cache miss · ask the origin'))
  if(i===4)return frame(world+line(266,117,219,teal,.1)+move(photo,306,60,180,61,.12,1.5)+fade(g(210,68,check),3.4)+result('Allowed to store a copy',3.5))
  return frame(world+g(180,65,photo)+move(g(0,0,photo,.85),180,61,49,123,.05,1.1)+line(145,117,78,teal,1.6)+fade(label(180,27,'A future cache hit',teal,17),1.4)+result('No return trip to the shop'))
 }
 if(k==='e3'){
  const mug=shape('M-15 -9h30v14q0 13-15 13T-15 5Z',cream)+path('M14 -6h4q13 0 0 14h-4',cream,4)+path('M-6 -15q4 -4 0 -10M3 -15q4 -4 0 -10',cream,1.5)+r(-19,19,38,3,gold)
  const menu=p=>r(-35,-43,70,86,gold,6)+r(-32,-40,64,80,wine,4)+g(0,-12,mug,.84)+label(0,30,'£'+p,cream,22)
  const remain=[5,5,4,2,0][i],last=[5,5,5,4,2][i]
  const clock=dot(0,0,24,ink)+'<circle r="21" stroke="'+(i===4?rose:teal)+'" stroke-width="4" stroke-dasharray="132" stroke-dashoffset="'+((5-remain)*26.4)+'" transform="rotate(-90)" fill="none">'+(still?'':'<animate attributeName="stroke-dashoffset" from="'+((5-last)*26.4)+'" to="'+((5-remain)*26.4)+'" dur="1.4s" fill="freeze"/>')+'</circle>'+label(0,5,remain*60+'s',cream,14)
  let s=bench+label(51,199,'Visitor')+label(180,199,'Edge')+label(308,199,'Origin')+g(51,116,phone)+g(308,124,i===2?before(menu(4),1.75)+fade(menu(5),1.75):menu(i<2?4:5))
  if(!i)s+=g(180,129,rack)+line(219,123,269,gold,.45)+fade(label(180,49,'Fresh for 5 minutes',teal,18),times[1])
  else{
   s+=i===1?move(menu(4),308,124,180,124,.05,1.36):g(180,124,menu(4))
   s+=fade(g(180,42,clock),i===1?1.44:0)
   if(i===3)s+=move(g(0,0,menu(4),.59),180,124,51,114,.16,1.4)
   if(i===4)s+=stamp(180,119,'Stale',1.36,rose)+line(82,119,140,sky,1.8)+line(218,119,268,gold,2.9)+fade(label(51,42,'Request',sky),1.7)
  }
  return frame(s+result(['The edge asks for a menu','5 minutes × 60 = 300 seconds','The edge still has the £4 menu','A hit can serve the old price','A request triggers the check'][i],3.6))
 }
 if(k==='e1'){
  if(!i){
   const names=['shop','.example','.com'],xs=[66,180,294],ts=[times[2],times[1],times[0]]
   return frame(many(3,j=>g(xs[j],95,r(-54,-29,108,58,slate,6)+before(label(0,7,names[j],cream,21),ts[j])+fade(r(-54,-29,108,58,[teal,sky,gold][j],6)+label(0,7,names[j],ink,21),ts[j])))+
    fade(label(294,53,'Top level',gold),times[0])+fade(path('M128 134v10h219v-10',sky)+label(237,169,'Domain',sky)+label(237,191,'example.com'),times[1])+fade(label(66,54,'Subdomain',teal),times[2])+fade(path('M328 216H32l12 -7M32 216l12 7',gold),.1))
  }
  if(i===1)return frame(bench+g(63,116,phone)+g(255,134,shelf,1.25)+label(63,200,'Browser')+label(255,200,'Resolver')+fade(label(180,37,'shop.example.com?',cream,20))+line(96,120,189,gold,.5)+move(dot(0,0,20,sky)+label(0,7,'?',ink,22),330,79,268,89,times[0])+result('Is there a saved answer?'))
  if(i===2)return frame(g(70,120,rack,1.1)+label(70,187,'Resolver')+many(3,j=>{
   const y=47+j*74,t=[.6,2.5,3.95][j]
   return fade(r(213,y-23,138,46,slate)+label(282,y+5,['Root','.com','Authoritative'][j]),t)+line(111, y-7,207,gold,t,.55)+line(207,y+10,111,teal,t+.68,.52)
  })+result('Each reply guides the next step',5))
  if(i===3)return frame(fade(r(61,21,238,56,cream)+label(180,56,'shop.example.com',ink,21))+fade(path('M180 81v54m-8 -8 8 8 8 -8',gold,3)+label(231,114,'CNAME',gold),.55)+move(r(-119,-28,238,56,sky)+label(0,7,'edge.example.net',ink,21),180,113,180,168,times[0]) +result('Another name, still no IP address',times[2]))
  return frame(label(180,38,'edge.example.net',cream,21)+many(2,j=>fade(r(34,66+j*68,292,54,slate)+r(34,66+j*68,82,54,j?sky:teal)+label(75,100+j*68,j?'AAAA':'A',ink,20)+label(222,100+j*68,j?'2001:db8::20':'192.0.2.20',cream,20),j?times[0]:.2))+result('Try connecting to an address',times[1]))
 }
 if(['e2','r3','s2'].includes(k)){
  const fail=k!=='e2',second=fail?i>=1:i>=2
  if(!fail&&i===1)return frame(r(63,12,234,194,cream,7)+r(88,37,184,3,wood)+r(88,46,126,3,wood)+many(3,j=>fade(label(160,85+j*46,['Hostname','Valid dates','Trusted chain'][j],ink,17)+g(260,80+j*46,check),[.6,2.3,3.9][j]))+result('Check all three',4.45))
  const cert=host=>r(-104,-21,208,42,cream)+label(-8,5,host,ink,16)+dot(86,0,10,wine)+dot(86,0,5,gold)
  let s=nodes()
  if(!second){
   if(!fail)s+=before(line(77,108,141,gold,.15),2.2)+move(cert('shop.example.com'),188,40,116,40,times[0],1.25)+fade(g(180,81,check),4.2)
   else s+=fade(g(116,40,cert('shop.example.com')))
   s+=link(111,fail?.5:4.3)
  }else{
   s+=link(111,0)+line(217,90,268,gold,.48)+fade(g(242,40,cert('origin.example.com')),.68)
   s+=fail?link(243,i===1?3:.8,false):fade(path('M214 117h56',gold,3)+dot(243,116,15,gold)+label(243,122,'?',ink,18),2.3)
  }
  return frame(s+result(!second?'The edge proves its identity':fail?'Browser ✓     Origin check failed':'The edge must check the origin',4,second&&fail?rose:gold))
 }
 if(k==='n0'){
  const stack=reverse=>many(7,j=>{
   const y=37+j*26,t=reverse?(6-j)*.32:.1+j*.25
   return fade(r(96,y-18,168,23,j<3?sky:j===3?gold:teal,4)+label(180,y-1,(7-j)+'  '+['Application','Presentation','Session','Transport','Network','Data link','Physical'][j],ink,15),t)
  })
  if(i===0||i===4)return frame(g(48,116,phone)+g(312,116,phone)+g(48,113,photo,.93)+label(48,199,'You')+label(312,199,'Friend')+stack(i===4)+(i===4?move(g(0,0,photo,.93),180,23,312,113,2.25):'')+result(i?'Rebuild the photo at the other end':'What happens between phones?'))
  if(i===2)return frame(g(180,41,photo)+many(3,j=>{
   const x=68+112*j
   return move(r(-47,-23,94,46,[gold,sky,teal][j])+label(0,6,['1–100','101–200','201–300'][j],ink,17),[180,292,68][j],110,x,169,times[0]+.25*j,1.8)
  })+fade(label(180,93,'Byte positions',cream,18),3.8)+result('TCP restores order'))
  const parts=i===1?['7   App','6   Format','5   Session']:['3   IP','2   Frame','1   Bits']
  const objects=i===1?[g(0,0,phone,.72),photo,g(-10,-7,r(-26,-14,52,28,teal,8)+dot(-9,0,3,ink)+dot(0,0,3,ink)+dot(9,0,3,ink))+r(-8,12,41,18,cream,6)]:[shape('M0 32Q-46 -26 0 -30Q46 -26 0 32',rose)+dot(0,-9,10,cream),r(-42,-25,84,50,sky)+r(-25,-21,50,42,slate)+g(0,0,photo,.84),many(3,j=>path('M-'+(9+j*10)+' '+(3-j*10)+'q'+(9+j*10)+' -'+(9+j*10)+' '+(18+j*20)+' 0',gold,5))+dot(0,17,5,teal)]
  return frame(many(3,j=>fade(g(64+j*116,111,objects[j])+label(64+j*116,181,parts[j]),(i===1?[.45,2.9,4.23]:[.15,...times])[j]))+result(i===1?'The top three layers':'One wireless hop',4.72))
 }
 if(k==='n3'){
  const hotel=r(57,49,246,143,cream)+r(48,42,264,12,wood)+r(123,11,114,40,slate)+label(180,38,'HOTEL',gold,20)+many(3,j=>g(105+75*j,0,r(-25,98,50,93,j===1&&i?teal:slate)+dot(16,147,3,gold)+label(0,84,['80','443','22'][j],ink,18)))+r(43,191,274,6,wood)
  if(i<2)return frame(hotel+(i?fade(g(180,140,lock),times[1]):move(dot(0,0,12,rose)+dot(0,0,5,cream),16,5,71,69,.32))+result(i?'HTTPS usually uses port 443':'IP address · 192.0.2.20',1.3))
  return frame(g(46,118,phone)+g(311,120,rack)+line(83,91,266,sky,.1)+fade(label(173,72,'GET /menu',sky,18),.3)+line(266,148,83,teal,2.8)+fade(label(173,181,'200 OK',teal,18),3)+result('HTTP gives both sides a shared format'))
 }
 if(k==='t2'){
  const folder=r(-72,-32,75,38,wood,6)+r(-72,-20,144,70,wood,5)+shape('M-72 0h144l-8 50H-64Z',gold)
  const doc=r(-53,-64,106,128,cream)+many(4,j=>r(-39,-45+j*14,76-j*6,4,wood))
  if(i===0)return frame(g(180,139,folder)+many(3,j=>move(r(-46,-15,92,30,[teal,sky,cream][j])+label(0,5,['Backend','Provider','Module'][j],ink,15),67+j*113,40,180,84+30*j,[1.2,2.9,4.3][j],.9))+result('Prepare the working folder',5))
  if(i===1)return frame(g(92,102,doc)+fade(g(92,130,check,1.5),.45)+label(92,192,'Configuration')+fade(g(262,107,rack,1.35)+label(262,192,'Live service')+dot(262,104,22,gold)+label(262,111,'?',ink,21),times[1])+result('A valid file can still be rejected',4.3))
  if(i===2)return frame(g(85,102,doc)+label(85,132,'−1 shop',wine,19)+g(267,111,shop,1.35)+label(85,193,'Proposed')+label(267,193,'Still live')+fade(g(159,104,cross),times[1])+result('Stop and review the removal',times[1],rose))
  if(i===3)return frame(g(79,105,doc)+g(79,132,check)+label(79,197,'Reviewed plan')+g(285,96,rack,1.28)+line(139,91,230,gold,1.3)+before(label(285,194,'60 seconds'),3.4)+fade(label(285,194,'300 seconds',teal),3.4)+result('Apply the revised plan',3.9))
  return frame(g(89,107,doc)+fade(g(89,132,check),1.14)+fade(label(89,193,'No changes'),1.2)+fade(g(268,110,phone,1.2)+g(268,107,shop,.56)+label(268,193,'Test the shop'),times[1])+result('Check what the customer sees',4.85))
 }
 return null
}
