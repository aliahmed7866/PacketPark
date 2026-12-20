const shapes=[
['    bbbbbbbb','   bwwwwwwwwb','  bwwwwwwwwwwb',' bbbbbbbbbbbbbb',' bccccccccccccb',' bcbbccccccbbcb',' bcbbccccccbbcb',' bcppcbccbcppcb',' bccccbbbbccccb',' bbbbbbbbbbbbbb','   bb      bb'],
['      bbbb','     bwwwwb','    bwccccwb','    bwccccwb','     bbbbb b','       bb','  bbbbbbbbbbbb','  b    bb    b',' bbb  bbbb  bbb','bwwwbbwwwwbbwwwb','bcc c bccccb cccb'.replaceAll(' ',''),'bbbbbbbbbbbbbbbb'],
['  bbbbbbbbbbb',' bwwwwwwwwwwwb',' bwccccccccccb',' bwcbbcccbbccb',' bwccccccccccb',' bbbbbbbbbbbbb','    bcbbbbc',' bbbbbbbbbbbbb','bwbbbbbbbbbbbcb','bwwwwwwwwwwwwwb',' bbbbbbbbbbbbb'],
['  bbbbbbbbbbbb',' bwcccccccccccb',' bwbbccccwbwbcb',' bbbbbbbbbbbbbb',' bwcccccccccccb',' bwbbccccwbwbcb',' bbbbbbbbbbbbbb',' bwcccccccccccb',' bwbbccccwbwbcb',' bbbbbbbbbbbbbb'],
['       bb','    bbbwwbbb',' bbbwwwwwwwwbbb',' bwcccccccccccb',' bwccccccccwccb',' bwcccccccwwccb',' bwccwcccwwcccb',' bwccwwcwwccccb','  bwccwwwccccb','   bwcccccccb','    bwcccccb','     bbbbb b'.replace(' ',' ') ,'       bb'],
['          bbbb','         bcccb','        bcccb','        bcccb  b','        bcccbbb b','       bcccccccb','      bcccbbbbb','     bcccb','    bcccb','   bcccb','  bcccb',' bcccb',' bbbb'],
['       b','      byb','     bywyb','     byyyb',' bbbbbyyybbbbb',' bywwyyyyyyyyb','  byyyyyyyyyb','   byyyyyyyb','    byyyyyb','   byyyyyyyb','   byybbb yyb','   bbb   bbb']
]
const colors=['#74d6ff','#8d91fc','#3bd6ac','#ffb15e','#fa86a2','#5bc9f6','#ffd641']
function sprite(g,id,x,y,s){let a=shapes[id];a.forEach((r,j)=>[...r].forEach((k,i)=>{if(k!=' '){g.fillStyle=({b:'#182748',w:'#fff',p:'#ff8493',y:'#ffce31',c:colors[id]})[k];g.fillRect(x+i*s,y+j*s,s,s)}}))}
function pixel(i,n=0){let c=document.createElement('canvas');c.width=c.height=18;sprite(c.getContext('2d'),i,1,Math.floor((18-shapes[i].length)/2),1);return '<img alt="" class=pixel '+(n?'style="width:'+n+'px;height:'+n+'px"':'')+' src="'+c.toDataURL()+'">'}
function park(){
let c=document.querySelector('.hero canvas');if(!c)return
let g=c.getContext('2d'),w=c.width=Math.round(c.offsetWidth/3),h=c.height=Math.round(c.offsetHeight/3),m=window.innerWidth<=720,X=Math.floor(w*(m?.65:.755)),Y=m?h-36:Math.round(h*.42),seed=133
function r(n){seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)}
function box(x,y,a,b,f){g.fillStyle=f;g.fillRect(Math.round(x),Math.round(y),a,b)}
let grad=g.createLinearGradient(0,0,m?0:w,m?h:0);grad.addColorStop(0,'#e1f6ff');grad.addColorStop(1,'#80cfff');box(0,0,w,h,grad)
function cloud(x,y){for(let [a,b,d,e] of [[0,0,35,3],[5,-4,24,5],[10,-8,14,6],[13,-10,8,5]])box(x+a,y+b,d,e,'#ffffffc9')}
cloud(X-49,Y-12);cloud(X+19,Y-18);cloud(w-19,Y+6)
for(let k=0;k<3;k++)for(let x=0;x<w;x++){let a=(m?1:Math.max(0,Math.min(1,(x/w-.3)*3))),t=Math.round((m?22:h*.45)*a*(1-k*.26)*(.66+.25*Math.sin(x*.08+k*2)+.1*Math.cos(x*.19)));box(x,h-t,1,t,['#77b6e8','#538bcb','#307197'][k])}
function tree(x,y,t){box(x-1,y-4,3,5,'#624764');for(let i=0;i<t;i++){let a=Math.floor(i*.32);box(x-a,y-t-3+i,2*a+1,1,'#146777');box(x-a,y-t-3+i,a+1,1,'#20b687')}}
for(let i=0;i<w;i+=4)tree(i,h-6,3+r(6)+(i>w*.88?9:0))
box(0,h-7,w,7,'#45ba79');box(0,h-9,w,4,'#a3e967')
for(let i=0;i<w/3;i++)box(r(w),h-8+r(8),2,1,['#278778','#fffb99','#81de56'][r(3)])
for(let x of [1,w-4,w-13])tree(x,h-4,14+r(14))
let s=m||w<245?2:3
for(let d of [-1,1]){for(let j=0;j<3;j++){let len=(8-j*2)*s,x=X+d*5*s-(d<0?len:0),y=Y+(j*2-2)*s;box(x,y,len,3*s,'#20335a');box(x+s,y+s,len-2*s,s,'white')}}
sprite(g,0,X-8*s,Y-5*s,s)
for(let [x,y] of [[X-20*s,Y+4*s],[X+16*s,Y-6*s],[X-12*s,Y-8*s],[X+13*s,Y+5*s]]){box(x-2,y,5,1,'#fff');box(x,y-2,1,5,'#fff');box(x-1,y-1,3,3,'#ffdb4e')}
}
window.onresize=park
