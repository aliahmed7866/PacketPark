// Coordinates use a 360 × 248 stage. The player drives the six-unit clock.
// Each piece of scenery has a final state for people who prefer less motion.
function illustratedScene(f,i,still){
 if(f.scenes[i].steps)return null
 const k=f.key, cue=f.scenes[i],gold='#f5bf6c',cream='#f4fbff',sky='#99cdd9',teal='#65c8b3',rose='#f07e69',ink='#0d273c',wine='#963b50',wood='#99563c',slate='#22536e'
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
 // Keep the same places on screen as evidence changes.
 const tag=(x,y,w,text,c=slate,size=16)=>r(x-w/2,y-16,w,32,c,7)+label(x,y+5,text,c===slate||c===wine?cream:ink,size)
 const title=text=>label(180,28,text,cream,Math.min(18,556/text.length))
 const row=(j,name,value,c,t)=>g(0,65+j*55,label(80,5,name,cream,15)+fade(tag(239,0,196,value,c,16),t))
 const arrowDown=(x,y,c=gold)=>path('M'+x+' '+y+'v24m-5 -6 5 6 5 -6',c,2.5)
 const packet=(x,y,a,t,c=sky)=>soar(r(-10,-7,20,14,c,2)+path('M-8 -5l8 6 8 -6',ink,1.6),x,y,a,y,t,1.05)
 if(['e5','r5','s0'].includes(k)){
  // Each status is revealed only after the matching decision is available.
  const blocked=k==='s0',last=i===2
  let s=nodes('Buyer','Edge','Origin')+tag(53,49,88,'42 · 403',rose,15)
  if(i===0)s+=fade(tag(180,49,84,'?',slate,20)+tag(309,49,84,'?',slate,20),.55)
  if(i===1&&blocked)s+=fade(tag(181,49,108,'Could deny',slate,15),.3)+fade(tag(301,49,108,'Could deny',slate,15),times[0])
  if((i===1&&!blocked)||last){
   s+=line(78,125,142,sky,.1)+fade(tag(180,49,125,blocked?'42 · Denied':'42 · Sent on',blocked?rose:teal,15),1.05)
   if(blocked)s+=fade(g(244,125,cross)+tag(301,49,99,'No visit',slate,15),2.4)
   else s+=line(219,125,269,sky,2)+fade(tag(303,49,106,last?'42 · Denied':'42 · ?',last?rose:slate,15),last?2.4:3)
   if(last)s+=(blocked?'':line(269,81,219,rose,3.35,.5))+line(145,81,83,rose,blocked?3.4:4,.5)
  }
  return frame(s+result(!i?'Who refused request 42?':i===1?(blocked?'Two possible places to check':'The edge forwarded this visit'):blocked?'The edge blocked this payment':'The origin refused request 42',4.55))
 }
 if(k==='b13'){
  const request=(y,id,url,code,t,c)=>fade(tag(37,y,48,id,gold)+tag(139,y,140,url,slate,15),t)+
   (code?line(214,y,248,c,t+.55)+fade(tag(303,y,100,code,c,15),t+1.1):'')
  return frame(title('Practice HTTP history')+label(37,70,'ID',gold,14)+label(139,70,'Request',cream,14)+label(303,70,'Response',cream,14)+
   request(108,'42','GET /menu',i?'200 OK':'',.1,teal)+(i===2?request(169,'43','GET /logo','404',2,rose):i===1?fade(label(180,170,'Body · Today’s menu'),times[0]):'')+
   result(['Read the method and path','This reply belongs to the menu','Only the logo request failed'][i]))
 }
 if(k==='n6'){
  const tile=(x,y,text,c)=>g(x,y,r(-16,-14,32,28,c,6)+label(0,6,text,ink,16))
  if(!i)return frame(title('192.0.2.0')+many(4,j=>fade(g(0,j*41+65,label(35,5,[192,0,2,0][j],gold)+many(8,n=>g(76+n*35,0,r(-13,-14,26,28,slate,5)+label(0,6,'11000000000000000000001000000000'[j*8+n])))),.12+j*.58))+result('4 groups × 8 switches = 32 bits'))
  if(i===1)return frame(title('192.0.2.0/27')+tag(180,66,308,'192.0.2  ·  first 24 bits fixed',sky)+
   many(8,j=>fade(tile(40+j*40,125,j<3?'0':'?',j<3?sky:gold),j<3?.5:times[0]+(j-3)*.25))+
   fade(label(79,174,'3 fixed',sky),.8)+fade(label(239,174,'5 can change',gold),times[0])+result('24 + 3 fixed bits leave 5 free',4.85))
  if(i===2)return frame(title('Each free bit doubles the count')+many(5,j=>{
   const y=61+j*33,t=j*.89
   return fade(label(53,y+5,(j+1)+(j?' bits':' bit'),sky)+many(1<<(j+1),n=>r(104+n*5.75,y-8,4.2,16,n<(1<<j)?sky:gold,1))+label(318,y+5,2**(j+1),gold,18),t)
  })+result('32 possible addresses',4.75))
  return frame(title('192.0.2.0/27')+many(32,j=>fade(tile(40+j%8*40,61+Math.floor(j/8)*33,'.'+j,j===0||j===31?rose:teal),j===31?1.9:.12))+
   fade(label(180,195,'.0 network    ·    .31 broadcast',rose),1.92)+result('30 usable · include the router',times[0]))
 }
 if(k==='n8'||k==='l2'){
  const fallback=k==='n8'&&i===2, town=k==='l2'&&!i
  const comparing=k==='n8'&&i===0
  const destination=fallback?'203.0.113.7':'192.0.2.18'
  const entries=[['Oak St','192.0.2.16/28','East'],['Town','192.0.2.0/24','North'],['Default','0.0.0.0/0','West']]
  let s=title('Parcel for '+destination)
  for(const [j,[place,prefix,way]] of entries.entries()){
   if(!j&&town)continue
   const wins=j===(fallback?2:town?1:0),match=!fallback||j===2,y=68+54*j
   s+=label(47,y+5,place,cream,15)+tag(168,y,149,prefix,slate,15)
   s+=fade(tag(300,y,91,match?way:'No match',wins&&!comparing?teal:match?sky:rose,15),.45+j*.62)
   if(wins&&!comparing)s+=fade(path('M97 '+(y+20)+'h145',teal,3),3.4)
  }
  return frame(s+result(comparing?'Which matching sign is more precise?':fallback?'Only /0 matches · go west':town?'The town route matches · north':'/28 is more specific than /24 · east',4.25))
 }
 if(k==='n9'||k==='l3'){
  const block=i===2
  const sw=(x,name)=>g(x,131,r(-29,-45,58,90,slate,6)+many(2,j=>r(-19,j*44-31,38,18,ink)+dot(0,j*44-22,5,j?rose:sky)))+label(x,201,name,cream,14)
  let s=title('One trunk cable')+sw(42,'A')+sw(318,'B')+r(71,97,218,68,ink,14)
  for(let j=0;j<2;j++){
   const y=109+j*44,c=j?rose:sky,t=j?Math.min(2.7,times[0]):.15,stop=block&&j
   s+=path('M70 '+y+'H289',slate,2)+packet(76,y,stop?206:282,t,c)
   s+=fade(tag(147,y,128,(j?'Staff · 20':'Pupils · 10'),c,15),t+1.12)
   s+=fade(g(255,y,stop?cross:check,.86),t+1.22)
  }
  return frame(s+fade(label(180,63,block?'B allows VLAN 10 only':'B allows VLANs 10 and 20',block?gold:teal),.1)+result(block?'Link up · staff traffic blocked':'Tags keep the two groups separate',4.82))
 }
 if(k==='n14'||k==='l5'){
  const drill=k==='l5',lost=drill?12:7,down=drill?15:30
  if(drill)return frame(title('The recovery drill')+row(0,'Downtime','15 of 20 min',teal,.4)+
   (i?row(1,'Lost work','12 min · limit 5',rose,1.35):'')+
   (i===2?row(2,'Missed by','7 minutes',gold,2.5):'')+result(['Time goal met · 5 min to spare','Data loss exceeds the limit','RTO met · RPO missed'][i]))
  const markers=[32,88,328]
  let s=title(['Which orders could be lost?','How long was the shop down?','Two different targets'][i])
  for(let j=0;j<(i?3:2);j++){
   const x=markers[j],c=j===1?rose:cream
   s+=fade(dot(x,125,6,c)+label(x,105,['12:00','12:07','12:37'][j],c,14)+label(x,154,['Saved','Fault','Back'][j],c,14),j?i?.1:times[0]:.1)
  }
  s+=fade(path('M32 125H88',rose,5)+label(61,74,lost+' min',rose),i===1?.1:i===0?times[0]+.6:1.6)
  if(i)s+=fade(path('M88 125H328',sky,5)+label(211,74,down+' min',sky),i===1?.65:times[0])
  if(i===2)s+=fade(label(82,194,'RPO · data',rose)+label(263,194,'RTO · time',sky),times[0])
  return frame(s+result(['7 minutes of orders at risk','30 minutes without service','Compare each interval to its goal'][i]))
 }
 if(['d4','d6','d8','b10'].includes(k)){
  const api=k==='b10',pair=k==='d8'
  if(k==='d4'||pair){
   const base=pair?'Stage tested':'Snapshot',ref=pair?'Env 3 + names 2':'Rules v3'
   return frame(title(pair?'Which pair passed?':'Which version is pinned?')+tag(75,90,126,base,sky,15)+line(141,90,184,teal,.18)+
    fade(tag(269,90,158,ref,teal,15),.9)+(i?fade(tag(269,159,158,pair?'Env 4 · draft':'Rules v4 · draft',gold,15)+label(81,164,pair?'Untested':'Newer',gold),1.5):'')+
    result(pair?['Record both version numbers','A newer draft needs its own test','Verify the approved pair on live'][i]:['Save the exact reference','The snapshot stayed on v3','Follow the pointer to v3'][i]))
  }
  const stage=api?'Job 42':'Staging · job 42'
  const box=r(-28,-19,56,42,wood)+shape('M-28 -19L-16 -32H38L28 -19Z',gold)+r(-6,-19,12,42,cream)
  let s=title(stage)+g(49,106,api?box:rack,.88)+g(308,104,api?shop:rack,.87)+label(50,165,api?'Desk':'Request',cream,14)+label(308,165,api?'Delivery':'Staging',cream,14)
  s+=path('M85 104H273',slate,5)+move(dot(0,0,9,i===2?teal:gold),[85,91,180][i],104,[91,180,268][i],104,.35,1.5)
  s+=fade(tag(180,66,128,['Accepted','Pending',api?'Delivered':'Active'][i],i===2?teal:gold),.33)
  if(i===2)s+=fade(g(324,78,check),2.14)+fade(label(180,193,api?'Verify the parcel':'Check shop.example.com',teal),2.7)
  return frame(s+result(['Keep the tracking ID','A receipt does not prove success',api?'Check the result too':'Production is still separate'][i]))
 }
 if(k==='d7'||k==='b4'){
  const refresh=k==='d7'&&i>0,manual=k==='d7'||i>0,edited=refresh&&i===2
  const item=(j,name,changed,t)=>{
   const y=70+j*54
   return label(88,y+6,name,cream,16)+(changed?before(tag(256,y,128,'300 s',sky),t)+fade(tag(256,y,128,'60 s',gold),t):tag(256,y,128,'300 s',sky))
  }
  return frame(title(edited?'If 60 s is approved':refresh?'Apply refresh-only':'Menu freshness')+
   item(0,'File',edited,2.8)+item(1,'Saved state',refresh,edited?0:2.3)+item(2,'Service',manual,refresh||i===2?0:times[0])+
   result(edited?'Edit the file, then plan again':refresh?'Only the saved state changed':manual?'Investigate the manual change':'The three values agree'))
 }
 if(k==='d2'||k==='b8'||k==='b9'){
  const ref=k==='b9',names=k==='b8',parent='Workspace · ID 42'
  const child=(x,a,b,t)=>fade(path('M180 59V85H'+x+'V108',gold)+arrowDown(x,95)+tag(x,141,162,a,sky,15)+label(x,188,b,cream,14),t)
  return frame(tag(180,43,214,parent,teal,18)+(ref?
   child(180,'Environment',i?'Uses workspace.id':'Needs parent ID',1.2):
   child(92,'Environment',names?'Image rules':'Parent 42',.55)+child(268,'Hostname set',names?'shop.example.com':'Parent 42',i===2?.55:2))+
   result(ref?['The child needs a result','A reference creates the dependency','A typed value can miss that link'][i]:names?['Group the delivery setup','Rules govern matching requests','Route the names to the environment'][i]:['Both parts use the same parent','Rules belong to the environment','Independent children can run together'][i]))
 }
 if(k==='e4'||k==='r7'||k==='b12'||k==='s9'||k==='t7'){
  const route=k==='b12',timer=k==='r7',folder=k==='s9',plan=k==='t7'
  const values=plan?['State A','State B']:!i?['Tested','Check live']:timer?['5 minutes','1 hour']:folder?['Tested','Unverified']:['New banner','Old banner']
  let s=title(route?'shop.example.com':folder?'Folder label · live':plan?'Two workspaces':'Two release networks')
  if(route){
   s+=g(51,114,phone)+label(51,198,'Test',cream)+g(310,77,shop,.8)+g(310,176,shop,.8)
   s+=line(84,72,270,teal,.6)+packet(85,72,268,1,teal)+fade(label(185,61,'Staging',teal),.3)+
    path('M84 170H262',slate,2)+label(175,159,'Production',sky)+fade(label(173,196,'Usual route',sky,14),2.9)
  }else s+=many(2,j=>{
   const x=91+j*178,c=j?gold:teal
   return fade(label(x,67,j?'Production':'Staging',c)+g(x,122,plan?rack:shop,.92)+tag(x,191,151,values[j],c),j&&!i&&!plan?3.45:.1)
  })
  return frame(s+result(({e4:['New on staging','Visitors still see the old banner','Check the active production version'],r7:['Test the five-minute setting','Live still uses the older setting','Check which release answered'],b12:['Change the route, keep the name','Check the certificate for the shop','Verify name and network together'],s9:['Which network got the change?','A folder name proves very little','Check target, version and time'],t7:['Each has its own state','Preview A leaves B alone','Plan and approve B separately']})[k][i]))
 }
 if(k==='d5'){
  return frame(title('shop.example.com')+row(0,'DNS','Find an address',sky,.2)+
   (i?row(1,'Certificate','Verify the name',teal,i===2?1.3:2.25)+row(2,'Mapping','Choose the shop',gold,i===1?.48:3):
    g(91,151,shop)+g(269,151,shop)+label(91,212,'Shop A')+label(269,212,'Shop B'))+result(['One address can serve many shops','The name selects the setup','Verify all three for the same name'][i],4.65))
 }
 if(k==='s3'||k==='d3'||k==='b11'){
  const issue=k==='s3'&&i===1,rules=k==='d3',test=k==='s3'&&i===2
  const receipt=(letter,c)=>r(-23,-26,46,52,cream)+r(-15,-15,30,3,wood)+r(-15,-8,22,3,wood)+label(0,16,letter,c,17)
  const page=receipt('A',wine),secondPage=receipt('B',ink)
  let s=title(test?'Two fictional buyers':rules?'Only public images':'Who can receive this?')
  s+=g(49,90,test?page:photo)+g(49,175,test?secondPage:page)+label(127,96,test?'Receipt A':'Poster')+label(127,180,test?'Receipt B':'Receipt A')
  s+=line(176,90,226,teal,.35)+fade(tag(289,90,114,rules&&i?'300 s':test?'Buyer A':'Shared',teal),1)
  const t=Math.min(times[0],2.6)
  s+=issue||test?line(176,175,226,issue?rose:teal,t):fade(g(201,175,cross,.91),t)
  s+=fade(tag(289,175,114,issue||test?'Buyer B':'Private',issue?rose:test?teal:gold),t+.6)
  return frame(s+result(issue?'Wrong buyer · stop and report':test?'Compare each receipt with its owner':rules?['Exclude every private receipt','5 minutes × 60 = 300 seconds','A saved draft still needs activation'][i]:'Keep receipts out of shared storage'))
 }
 if(k==='r4'){
  const cup=(x,large)=>g(x,125,shape('M-36 -38H36L26 45H-26Z',cream)+r(-40,-43,80,12,teal)+label(0,12,'Sam',ink,18),large?1:.78)
  return frame(title(i===2?'Make the key specific':'Who ordered which drink?')+cup(86,false)+tag(86,198,150,i===2?'Sam + small':'Sam',sky)+
   (i?fade(cup(274,true)+tag(274,198,150,i===2?'Sam + large':'Sam',i===2?teal:sky),.52)+fade(g(180,125,i===2?check:cross),times[0]):'')+result(['One label, one order','One key now has two possible replies','Different sizes need different keys'][i]))
 }
 if(k==='s11'){
  let s=title(i===2?'Split by release':'100 checkout attempts')
  s+=many(100,j=>fade(dot(35+j%10*14,59+Math.floor(j/10)*15,5.3,j===99?rose:teal),.033*j))
  s+=tag(264,81,144,i===2?'Old · 99/99':'99% paid',teal,17)
  if(i)s+=fade(tag(264,151,144,'New · 0/1',rose,17)+path('M176 194L211 173',rose),3.37)
  return frame(s+result(['One failure in a hundred','The only new checkout failed','Check each version separately'][i]))
 }
 if(k==='n1'||k==='n22'){
  const local=k==='n1',remote=local?i===2:i>0,bad=remote&&!local,compare=bad&&i===2
  const printer=r(-28,-17,56,32,sky,5)+r(-19,-34,38,19,cream)+r(-22,4,44,9,ink)+r(-18,9,36,23,cream)+path('M-11 16h22m-22 6h15',slate,2)
  let s=title(compare?'Same network, different gateway':remote?'Traffic leaving the café':'Inside the café')
  if(compare)s+=row(0,'Yours','192.168.1.99',rose,.3)+row(1,'Neighbour','192.168.1.1',teal,1.4)+row(2,'Router','192.168.1.1',sky,2.7)
  else {
   const access=local&&i===0
   const router=r(-37,-14,74,31,sky)+path('M-26 -14v-23m52 0v23',cream,3)+many(4,j=>dot(-21+j*13,2,3,ink))
   s+=g(47,117,phone,.8)+label(47,192,local?'Phone':'You')+g(180,117,access||remote?router:rack,.85)+label(180,192,access?'Wi-Fi point':remote?'Gateway':'Switch')+
    g(309,117,remote?shop:access?rack:printer,.86)+label(309,192,remote?'Web':access?'Switch':'Printer')
   s+=line(75,117,139,sky,.32)+(bad?fade(g(143,117,cross),1.65):line(216,117,267,teal,2.1))
   if(bad)s+=fade(label(180,61,'Wrong gateway',rose),times[0])
  }
  return frame(s+result(compare?'Check your settings before the router':bad?'The frame cannot reach the router':remote?'The router forwards off the LAN':i||!local?'The print job stays local':'Wi-Fi joins the local network'))
 }
 if(k==='s5'||k==='s6'||k==='n17'||k==='n19'){
  const prompt=k==='s5',temp=k==='s6',policy=k==='n19'
  if(prompt)return frame(title(['Did you sign in?','You did not ask for this','Report the time and account'][i])+
   g(59,117,phone,1.22)+fade(g(59,111,i?cross:dot(0,0,16,gold)+label(0,6,'?',ink,19)),.28)+
   (i<2?fade(tag(232,91,202,'Sign-in · 14:02',sky),.6)+fade(tag(232,152,202,i?'Declined':'Awaiting approval',i?rose:gold),1.5):
   line(100,119,233,teal,.2)+g(282,119,rack)+label(280,193,'Support'))+
   result(['An unexpected request','Deny this sign-in','Use a trusted contact method'][i]))
  if(policy)return frame(title('First matching rule wins')+tag(67,115,108,'Pass holder',sky)+line(124,115,155,gold,.4)+
   fade(tag(250,103,179,'1   Deny everyone',rose),1)+(i?fade(tag(250,165,179,'2   Allow passes',slate),.2)+fade(g(142,165,cross),2.65):'')+
   result(i?'Rule 1 matched · rule 2 skipped':'Start at the top'))
  const pass=r(-41,-52,82,104,cream,9)+r(-41,-52,82,17,gold,5)+dot(0,-10,14,wood)+r(-23,6,46,14,wood,7)+label(0,39,'Sam',ink,15)
  const cases=temp?[['Project active','Extra access'],['Project ended','Still allowed'],['Current duties','Review access']]:[['Name checked','Entry allowed'],['Entry allowed','Case locked'],['Identity · Sam','Entry only']]
  const [first,last]=cases[i]
  return frame(title(temp?'A temporary pass':'A museum visit')+g(61,121,pass)+
   fade(tag(233,86,191,first,sky),.18)+fade(tag(233,157,191,last,i===1?rose:teal),times[0])+result(temp?
   ['A pass for the project','The pass outlasts the work','Check the agreed expiry'][i]:
   ['Authentication checks identity','The case needs extra permission','Authorisation limits actions'][i]))
 }
 if(k==='s4'||k==='n16'||k==='s8'){
  const office=k!=='s8',login=k==='s4'
  const laptop=r(-30,-24,60,44,cream)+r(-26,-20,52,35,slate)+r(-38,20,76,6,gold)
  let s=title(login?'Which address did the site see?':office?'Work and personal traffic':'An isolated laptop')
  if(login&&!i)return frame(s+g(179,111,shop,1.3)+fade(label(180,191,'Sign-in seen from another city',sky),1.28)+result('Check how the user connected'))
  s+=g(45,124,laptop,.85)+label(46,174,login?'Home':'Laptop',cream,14)
  if(office||i){
   const end=login?174:305
   s+=fade(path('M77 117L108 83H'+(end-38),slate,13)+g(end,80,rack,.75)+label(end,135,office?'Office':'Support',cream,15),.17)+
    soar(dot(0,0,5,teal),77,117,108,83,.2,.45)+packet(109,83,end-30,.65,teal)
   if(login)s+=line(208,83,269,sky,1.83)+g(309,84,shop,.81)+label(309,135,'Site',cream,15)+fade(label(204,182,i===1?'Site sees the office IP':'Check device, time and route',sky,16),times[0])
   else s+=fade(g(177,77,lock,.78)+label(183,53,office?'Tunnel':'Allowed',teal,14),.8)
  }
  if(!office||!login&&i===2)s+=fade(path('M77 132L124 176H'+(office?258:210),sky,3)+g(307,179,shop,.73)+label(179,203,office?'Direct web':'Blocked',office?sky:rose,14),.2)+packet(120,176,office?258:207,1.18)+(office?'':fade(g(220,176,cross),1.89))
  return frame(s+result(login?'A location is only one clue':office?['Encrypted trip to work','Office access rules still apply','Only selected routes use the tunnel'][i]:['Normal access is blocked','Support has a narrow exception','Compare the route with the policy'][i]))
 }
 if(k==='t5'||k==='t6'||k==='b5'){
  if(k==='t5')return frame(title(i?'One writer at a time':'Two people need the same state')+g(45,110,phone,.8)+g(315,110,phone,.8)+g(180,110,rack)+
   label(45,184,'Sam')+label(315,184,'Jo')+label(180,184,'State')+line(74,110,138,teal,.35)+
   (i?fade(g(180,80,lock),.5)+fade(tag(253,110,60,'Wait',gold,15),1.4):line(284,110,223,gold,.66))+
   result(['Both want to write','Sam holds a supported lock','Check the active run before retrying'][i]))
  const linked=k==='b5'?i>0:i===2,warning=k==='b5'&&i===2
  return frame(title(warning?'Plan proposes replacement':'One existing object')+g(295,114,shop,1.04)+label(295,184,k==='b5'?'Shop 42':'Sign 42')+
   g(61,111,r(-35,-43,70,86,cream)+many(5,j=>r(-23,-26+j*11,46-j*4,4,slate)))+label(60,184,'Resource')+
   (linked?fade(path('M99 111H246',teal,4)+tag(178,111,121,'State · 42',teal),.6):fade(tag(178,111,113,'No link',slate),.45))+
   (warning?fade(g(237,62,cross),1.3):'')+
   result(warning?'Pause and compare the configuration':linked?'Import connects the same object':i?'Match its ID to the resource':'Avoid creating a duplicate'))
 }
 if(k==='l0'||k==='n15'){
  const cafe=k==='l0',destination=cafe?'cafe.example.com':'shop.example.com'
  if(cafe&&!i)return frame(title(destination)+g(72,120,phone)+g(281,120,shop)+move(label(0,6,'?',gold,30),106,119,179,119,.36)+result('We have a name. Where is the café?'))
  if(cafe&&i===2)return frame(title('192.0.2.20')+g(53,121,phone)+g(303,123,shop)+line(86,90,257,sky,.72)+fade(label(174,71,'GET /menu',sky),.5)+line(257,147,86,teal,2.67)+fade(label(174,181,'Today’s menu',teal),3.1)+result('Ask the café for content'))
  const name=['DHCP server','DNS resolver','Time service'][i]
  return frame(title(i===1?destination:i?'Is the clock correct?':'Joining the network')+g(53,121,phone)+g(301,121,rack)+label(53,202,'Phone')+label(301,202,name,cream,14)+
   line(88,85,258,sky,.18)+fade(label(173,68,['Need settings','What address?','What time?'][i],sky),.3)+
   line(258,144,88,teal,2.13)+fade(label(173,173,['192.168.1.12','192.0.2.20','12:05'][i],teal),2.67)+
   result(['DHCP leases the phone an address','DNS gives the destination address','Check certificate dates with this clock'][i]))
 }
 if(k==='n11'||k==='s7'){
  const heat=k==='n11'
  let s=title(heat?'Power and cooling':'Is the sensor reporting?')+g(65,116,rack,1.2)+label(65,192,heat?'Switch':'Sensor')
  s+=tag(244,82,174,heat?'Power on':'0 new alerts',teal)
  if(heat)s+=fade(path('M165 155h159',slate,17)+r(160,148,54,14,sky)+
   (i?fade(r(214,148,108,14,rose),1.26):'')+label(244,193,i?'Rising heat':'Air flowing',i?rose:sky,16),.78)
  else s+=fade(tag(244,159,174,i?'3 hours ago':'Last update?',i?rose:sky),1.35)
  return frame(s+result(heat?['The battery buys time','Blocked air can trap heat','Check temperature and airflow'][i]:['Verify the last update','This screen may be stale','Expect a report every minute here'][i]))
 }
 if(k==='d0'||k==='d1'){
  if(k==='d0'){
   if(!i)return frame(title('Which provider?')+tag(180,71,211,'Local name · dm',sky)+fade(arrowDown(180,94),.6)+fade(tag(180,143,308,'akamai/delivery-manager-preview',teal,13),times[0])+result('The source identifies the package'))
   if(i===1)return frame(title('terraform init')+g(62,122,rack)+line(105,121,247,sky,.5)+move(r(-15,-13,30,26,gold),108,121,248,121,.5,1.52)+g(293,118,r(-32,-23,43,20,gold)+r(-32,-13,65,43,wood))+label(64,185,'Registry')+label(294,185,'Project')+result('Install the provider · keep secrets out'))
   return frame(title('Before planning')+row(0,'Account','Practice shop',sky,.4)+row(1,'Team','Shop delivery',sky,1.3)+row(2,'Allowed?','Verify the role',gold,2.35)+result('Confirm the target and permissions'))
  }
  return frame(title('Shop workspace')+g(120,116,r(-86,-54,102,32,wood,4)+r(-86,-38,172,100,wood)+
   move(r(-68,-18,136,48,cream)+label(0,4,'Settings',ink,16),0,-44,0,-22,.25,1.1)+r(-86,-4,172,67,gold)+label(0,37,'Shop team',ink,17))+
   (i===1?fade(g(285,119,lock,1.65)+label(284,182,'Who edits?'),times[0]):i===2?fade(g(295,117,shop)+g(230,116,cross),.15):'')+
   result(['A folder for the delivery setup','Check the account and team','No new traffic from a folder alone'][i]))
 }
 if(k==='l9'){
  const port=i===0?'443':'8443'
  return frame(title('192.0.2.20')+g(49,119,phone)+label(48,199,'Client')+
   many(2,j=>fade(tag(267,80+80*j,135,'Port '+(j?'8443':'443'),j===Number(i>0)?teal:slate),.15))+
   fade(path('M79 120L191 '+(i?160:80),teal,3)+g(171,i?153:87,lock,.65),.9)+
   result(i===2?'Check TLS on 192.0.2.20:8443':'HTTPS listens on '+port+' here'))
 }
 if(k==='n24'){
  const printer=r(-27,-16,54,30,sky)+r(-17,-30,34,18,cream)+r(-18,3,36,9,ink)+r(-14,7,28,23,cream)
  const sw=r(-35,-15,70,30,sky)+many(5,j=>r(j*12-29,-5,10,13,ink,1))
  let s=title('Printer MAC ends in 2A')+g(48,109,printer)+g(179,109,sw)+g(308,109,sw)+
   label(48,168,'Printer')+label(179,168,'Switch 2')+label(308,168,'Switch 1')
  if(i===2)s+=line(269,108,219,sky,.16)+fade(label(246,87,'Port 8',sky,14),.44)+line(140,108,81,gold,2.66)+fade(label(111,87,'Port 3',gold,14),2.91)
  else s+=line(80,108,139,sky,.1)+fade(label(111,87,'Port 3',sky,14),1.05)+(i===1?fade(tag(180,201,211,'Table · 2A → port 3',teal),times[0]):'')
  return frame(s+result(['Start at the local switch','Learn from the source address','Follow port 8, then port 3'][i],4.63))
 }
 if(k==='t1'||k==='t0'||k==='b1'){
  if(k==='t1'){
   if(!i)return frame(title('From a file to a request')+row(0,'File','Describe the goal',sky,.1)+row(1,'Terraform','Plan differences',gold,times[0])+row(2,'Provider','Speak to the API',teal,times[1])+result('Each part has one job',5))
   if(i===1)return frame(title('The provider calls the API')+tag(69,116,116,'Provider',sky)+line(133,116,229,gold,.35)+g(294,113,rack)+label(294,179,'Service')+fade(g(181,112,lock),times[0])+result('Check account and permission'))
   return frame(title('State remembers the link')+tag(75,111,134,'Menu rule',sky)+tag(287,111,122,'Object 42',teal)+fade(path('M143 111H224',gold,3)+g(182,106,lock),.8)+label(76,163,'File')+label(286,163,'Service')+result('Keep this record private'))
  }
  const change=i===2
  return frame(title(k==='b1'?'Convert the cache timer':'Define the desired result')+
   row(0,'Wanted',k==='b1'&&i?'5 × 60 = 300 s':'5 minutes',sky,.2)+
   row(1,'Service',change?'300 s':'60 s',change?teal:gold,1.27)+
   (i?row(2,change?'New plan':'Plan',change?'No changes':'60 s → 300 s',change?teal:gold,2.68):'')+
   result(change?'Check after the approved apply':i?'A preview leaves the timer alone':'Save the goal in a file'))
 }
 if(k==='e0'){
  const world=nodes()
  if(!i)return frame(world+fade(g(49,123,shop,.45))+fade(label(180,26,'shop.example.com?',cream,19),.4)+line(65,54,153,gold,times[0])+stamp(190,54,'DNS',1.4,sky)+line(123,82,75,teal,2.7)+fade(r(122,70,116,26,ink)+label(180,88,'192.0.2.20',teal,15),3.55)+result('DNS finds an edge address'))
  if(i===1)return frame(world+fade(r(46,10,268,54,cream,4)+label(168,33,'shop.example.com',ink,18)+r(84,43,133,3,wood)+r(84,50,96,3,wood))+
   fade(g(274,38,check,1.3),1.8)+link(111,3.4)+result('An encrypted first connection'))
  if(i===2)return frame(g(180,115,shelf,2.1)+fade(label(180,26,'Edge cache',gold,19))+
   before(fade(g(231,112,photo,1.26),times[0]),3.6)+fade(label(231,121,'?',cream,29),3.61)+move(path('M23 23l24 24',cream,9)+'<circle r="32" fill="none" stroke="'+gold+'" stroke-width="6"/>',129,112,231,112,.5,2.7)+result('Is the right picture still fresh?'))
  if(i===3)return frame(world+fade(label(180,30,'No usable copy',rose,18))+fade(g(180,77,cross),.5)+line(216,117,267,gold,times[0],1.45)+fade(g(308,63,photo),4.2)+result('Cache miss · ask the origin'))
  if(i===4)return frame(world+line(266,117,219,teal,.1)+move(photo,306,60,180,61,.12,1.5)+fade(g(210,68,check),3.4)+result('Allowed to store a copy',3.5))
  return frame(world+g(180,65,photo)+before(move(g(0,0,photo,.85),180,61,49,123,.05,1.1),1.93)+line(76,104,146,sky,1.96,.54)+line(145,140,78,teal,2.78,.67)+move(g(0,0,photo,.85),180,65,49,123,2.8,.9)+fade(label(180,27,'Next visit · cache hit',teal,17),1.69)+result('No return trip to the shop'))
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
   if(i===3)s+=line(82,91,139,sky,.08,.48)+move(g(0,0,menu(4),.59),180,124,51,114,.8,1.35)+fade(label(308,46,'No trip',gold),2.7)
   if(i===4)s+=stamp(180,119,'Stale',1.17,rose)+line(82,119,140,sky,1.65)+line(218,119,268,gold,2.9)+fade(label(51,42,'Request',sky),1.56)+fade(label(308,42,'Check',gold),2.9)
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
  if(i===2)return frame(g(63,120,rack,1.02)+label(60,187,'Resolver')+many(3,j=>{
   const y=43+j*72,t=[.6,2.5,3.95][j]
   return fade(path('M102 120L115 '+y,sky,1.5)+r(212,y-27,140,54,slate)+label(282,y-6,['Root','.com','Authoritative'][j]),t)+line(118,y-6,206,gold,t,.55)+line(206,y+10,118,teal,t+.68,.52)+fade(label(282,y+15,['Ask .com','Ask example.com','Alias found'][j],teal,14),t+.6)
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
   s+=(fail?link(111,.5):fade(label(182,229,'The edge proves it holds the key',gold),4.28))
  }else{
   s+=link(111,0)+line(217,90,268,gold,.48)+(fail||i===3?move(cert('origin.example.com'),254,39,205,39,.72,1.18):fade(label(180,36,'Edge acts as the client',cream,18),.35))
   s+=fail?link(243,i===1?3:.8,false):fade(path('M214 117h56',gold,3)+dot(243,116,15,gold)+label(243,122,'?',ink,18),2.3)
  }
  if(!fail&&!second)return frame(s+fade(path('M80 126H143',teal,3),4.6))
  return frame(s+result(!second?'The edge proves its identity':fail?'Browser ✓     Origin check failed':i===2?'A new TLS connection starts here':'Check the origin’s own certificate',4,second&&fail?rose:gold))
 }
 if(k==='n0'){
  const stack=reverse=>many(7,j=>{
   const y=37+j*26,t=reverse?(6-j)*.32:.1+j*.25
   return fade(r(96,y-18,168,23,j<3?sky:j===3?gold:teal,4)+label(180,y-1,(7-j)+'  '+['Application','Presentation','Session','Transport','Network','Data link','Physical'][j],ink,15),t)
  })
  if(i===0||i===4)return frame(g(48,116,phone)+g(312,116,phone)+g(48,113,photo,.93)+label(48,199,'You')+label(312,199,'Friend')+stack(i===4)+(i===4?move(g(0,0,photo,.93),180,23,312,113,2.25):'')+result(i?'Rebuild the photo at the other end':'What happens between phones?'))
  if(i===2)return frame(title('Arrival order')+many(3,j=>{
   const x=68+112*j
   const piece=r(-47,-21,94,42,[gold,sky,teal][j])+label(0,6,['1–100','101–200','201–300'][j],ink,17)
   return fade(g([180,292,68][j],65,piece),.1+j*.13)+move(piece,[180,292,68][j],65,x,173,1.52+j*.89,.78)
  })+fade(label(180,124,'Byte positions in order',cream,17),4.18)+result('TCP restores order'))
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
  if(i===3)return frame(title('Fixed file · new plan')+tag(83,87,150,'0 to destroy',teal)+tag(83,130,150,'60 s → 300 s',sky)+label(83,183,'Reviewed')+g(286,109,rack,1.08)+fade(g(180,65,check),.67)+line(166,111,235,gold,2.65)+before(label(285,184,'60 seconds'),3.75)+fade(label(285,184,'300 seconds',teal),3.75)+result('Apply only the new plan',4.38))
  return frame(g(89,107,doc)+fade(g(89,132,check),1.14)+fade(label(89,193,'No changes'),1.2)+fade(g(268,110,phone,1.2)+g(268,107,shop,.56)+label(268,193,'Test the shop'),times[1])+result('Check what the customer sees',4.85))
 }
 return null
}
