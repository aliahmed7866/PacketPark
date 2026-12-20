// Small integer coordinates keep the park legible on high-density phone screens.
const islandArt=(()=>{
 const ink='#142a4a',white='#fff9e8',sun='#ffca4f',red='#ef6053',teal='#2cba91'
 const memo={}
 function render(id,lit=false,hat=-1){
  const key=[id,lit,hat].join('.')
  if(memo[key])return memo[key]
  const c=document.createElement('canvas'),pip=id===7
  c.width=pip?26:86;c.height=pip?25:62
  const g=c.getContext('2d')
  function box(x,y,w,h,f){g.fillStyle=f;g.fillRect(x,y,w,h)}
  function disk(x,y,w,h,f){for(let i=-h;i<=h;i++){
   let d=Math.round(w*Math.sqrt(1-i*i/((h+.5)**2)))
   box(x-d,y+i,d*2+1,1,f)
  }}
  function pole(x,y){box(x,y,1,14,ink);box(x-1,y-1,3,2,sun);box(x+1,y+1,8,5,ink);box(x+1,y+1,7,4,lit?sun:red);box(x+1,y+1,2,4,white)}
  function pine(x,y,s=1){
   box(x-1,y-5,3,6,'#684d49')
   for(let a=0;a<3;a++)for(let j=0;j<6;j++){
    let d=Math.floor(j*.76*s)+1
    box(x-d,y-8-a*4+j,d*2+1,2,ink)
    box(x-d+1,y-8-a*4+j,d*2-1,1,'#127766')
    box(x-d+1,y-8-a*4+j,d,1,'#31c581')
   }
  }
  function roof(x,y,w,h,f){
   for(let j=0;j<=h;j++){
    let d=Math.round(j*w/h)
    box(x-d-1,y+j,d*2+3,2,ink)
    box(x-d,y+j,d*2+1,1,f)
    box(x-d,y+j,d,1,'#ff9a5b')
   }
  }
  function tower(x,y,h){
   box(x-6,y-h,13,h,ink);box(x-5,y-h+1,11,h-2,white);box(x+2,y-h+1,4,h-2,'#9ab8d0')
   box(x-6,y-h-3,13,5,ink);for(let a=-6;a<6;a+=5)box(x+a,y-h-6,3,4,ink)
   box(x-1,y-h+4,3,5,ink);box(x-1,y-h+4,2,4,lit?sun:'#59c6ff')
  }
  if(pip){
   sprite(g,0,5,10,1)
   if(hat===1){box(6,8,14,3,ink);box(8,5,10,5,ink);box(9,6,8,3,red);box(6,9,10,1,'#ff9062');box(10,6,2,2,white)}
   if(hat===2){box(5,10,2,9,ink);box(19,10,2,9,ink);box(7,8,12,2,ink);for(let x of [4,19]){box(x,13,3,6,ink);box(x+1,14,1,4,'#cc94ff')}}
   if(hat===3){box(7,8,12,4,ink);box(8,9,10,2,sun);for(let x of [7,12,17]){box(x,5,2,4,ink);box(x,6,1,4,sun)}box(12,4,2,2,red)}
   return memo[key]=c.toDataURL()
  }
  const grass=['#65d59c','#83d46e','#b5e6ed','#ffda86','#a2da81','#ad9eed','#73dfa6'][id]
  disk(43,50,39,10,'#2796bb');disk(43,48,41,10,'#7de5ef');disk(43,49,37,10,'#238ea6')
  disk(43,46,35,10,ink);disk(43,45,34,10,'#b36751');disk(43,43,34,10,'#e99158')
  for(let x=18;x<69;x+=7)box(x,49-(x%3),3,4,'#b36344')
  disk(43,41,35,10,ink);disk(43,41,34,10,'#ffe39b');disk(43,39,32,10,grass)
  for(let j=0;j<18;j++)box(17+j*17%52,36+j*11%9,2,1,j%2?'#fff4b2':'#529d7b')
  if(id===0){
   for(let a=0;a<3;a++){let x=21+a*7;box(x,42+a*3,10,8,ink);box(x+1,43+a*3,8,5,'#c58053');box(x+1,43+a*3,8,2,'#ffca76')}
   box(32,24,23,17,ink);box(33,25,21,15,white);box(48,25,6,15,'#b3cadb');roof(43,13,15,13,red)
   box(39,31,8,10,ink);box(40,32,5,8,'#2198bc');box(45,35,1,2,sun)
   pine(25,35);pine(61,40);pole(54,15)
  }else if(id===1){
   for(let j=0;j<5;j++)pine(20+j*12,38+j%2*4,1.4)
   box(40,18,6,26,ink);box(41,18,4,25,'#986148')
   for(let [x,y] of [[34,21],[51,21],[42,13]]){disk(x,y,11,9,ink);disk(x,y,10,8,'#209769');disk(x-1,y-2,9,6,'#68d76c');box(x-4,y-5,5,2,'#c9f070');box(x+3,y+1,2,3,red)}
   box(37,29,12,7,ink);box(38,30,10,5,sun);box(40,32,6,1,ink);box(44,31,1,3,ink)
  }else if(id===2){
   for(let [x,y,h] of [[29,18,18],[55,15,22],[42,4,36]])for(let j=0;j<h;j++){
    let d=Math.floor(j*.63)
    box(x-d-1,y+j,d*2+3,2,ink)
    box(x-d,y+j,d*2+1,1,j<h*.4?white:'#7887b7')
    box(x+1,y+j,d,1,j<h*.33?'#bcdaed':'#505886')
   }
   pine(21,43);pine(62,41);sprite(g,4,34,24,1)
  }else if(id===3){
   box(24,22,3,20,'#7c493d');box(26,28,3,8,'#b97249')
   for(let s of [-1,1])for(let a=0;a<12;a++){box(25+s*a,17+Math.floor(a*a/15),3,4,'#137762');box(25+s*a,17+Math.floor(a*a/15),2,2,'#5ad67a');box(25+s*a,22+Math.floor(a*a/20),2,2,'#239362')}
   box(38,26,23,17,ink);box(40,24,19,4,ink);box(40,27,19,14,'#ad5b36');box(40,27,19,4,'#ec8646')
   for(let x of [42,55])box(x,26,2,15,sun)
   box(38,32,23,2,ink);box(47,31,5,6,ink);box(48,32,3,4,sun)
  }else if(id===4){
   pine(21,40);pine(65,37);box(36,17,15,25,ink);box(37,18,13,23,white);box(41,34,5,8,ink);roof(43,10,10,10,red)
   for(let a=-13;a<=13;a++){box(43+a,20+a,3,2,ink);box(43+a,20-a,3,2,ink);if(Math.abs(a)>4){box(43+a,20+a,3,1,sun);box(43+a,20-a,3,1,sun)}}
   disk(44,20,3,3,ink);box(43,19,3,3,red)
  }else if(id===5){
   tower(43,37,22);pole(43,2);box(24,30,37,13,ink);box(25,31,35,10,'#8783c5')
   tower(27,44,16);tower(59,44,16);box(39,34,9,9,ink);box(41,32,5,3,ink);box(41,35,5,7,lit?sun:'#474877')
  }else{
   if(lit)for(let j=0;j<32;j++)box(43+j,16-Math.floor(j/5),1,2+Math.floor(j/3),'#ffeda0')
   pine(21,40);pine(63,37);tower(43,43,24)
   box(38,25,11,5,red);box(35,12,17,10,ink);box(37,13,13,6,lit?sun:'#527699');box(41,13,1,6,ink);box(46,13,1,6,ink);roof(43,4,9,7,red)
  }
  if(lit) sprite(g,6,60,5,1)
  return memo[key]=c.toDataURL()
 }
 return (id,lit,hat)=>'<img class="isSprite" alt="" src="'+render(id,lit,hat)+'">'
})()
