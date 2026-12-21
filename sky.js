
let c=sky.getContext('2d'),w,s,x,y;
function draw(){
w=sky.width=Math.round(240*sky.clientWidth/sky.clientHeight);s=Math.floor(w*.76);
let seed=24,r=()=>((seed=seed*16807%2147483647)/2147483647),rect=(x,y,a,b,k)=>{c.fillStyle=k;c.fillRect(Math.floor(x),Math.floor(y),a,b)}
let g=c.createLinearGradient(0,0,0,240);['#29275e','#66549b','#d67d9d','#ffb17c','#ffdc94','#9c739d','#39396a','#161933'].forEach((v,i)=>g.addColorStop(i/7,v));rect(0,0,w,240,g)
for(let i=0;i<w/3;i++)rect(r()*w,r()*89,1,1,'#fff6daaa')
for(y=-21;y<=21;y++){let a=Math.round(Math.sqrt(441-y*y));rect(s-a,115+y,2*a,1,'#ffedb1')}
for(let i=0;i<32;i++){x=r()*w;y=r()*119;for(let j=0;j<10;j++)rect(x+r()*55,y+r()*6,4+Math.floor(r()*37),1+Math.floor(r()*2),'#ffb29b50')}
for(let i=0;i<3;i++){let h=0;for(x=0;x<w;x++){h=h*.94+r()*2-1;y=119+i*14+Math.sin(x*.043+i)*7+Math.cos(x*.019)*10+h;rect(x,y,1,160-Math.floor(y),['#ae688a','#694f81','#393964'][i]);if(i===2&&r()<.32){let a=r()*8;rect(x,158-a,4,Math.ceil(a),'#34315a');rect(x,159-a,1,1,'#ffcf88')}}}
for(let i=0;i<w*2;i++){y=r()*62;rect(r()*w,160+y,Math.ceil(r()*12),1,'#ffb8ae44');if(i%6===0)rect(s+(r()-.5)*(18+y),160+y,Math.ceil(r()*9),1,'#ffcb89aa')}
let ink='#161833';for(x=0;x<w;x++){y=209+8*Math.sin(x*.023)+r()*5;rect(x,y,1,50,ink);if(r()<.2)rect(x,y-4,1,6,ink)}
for(let i=0;i<2;i++){let a=Math.floor(w*(.94-i*.31)),b=52+i*65;rect(a,b,3,166,ink);for(let j of [6,13])rect(a-8,b+j,19,2,ink);for(x=0;x<w*.31;x++)for(let j of [6,13,24])rect(a-x,b+j+65*x/(w*.31)+21*Math.sin(Math.PI*x/(w*.31)),1,1,ink)}
for(let i=0;i<90;i++){x=r()*w;if(x>w*.2&&x<w*.96)continue;let h=r()*65;for(y=0;y<h;y++)rect(x-y*.19,212-h+y,1+Math.floor(y*.38),1,ink)}
g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#11132be8');g.addColorStop(.65,'#15153711');rect(0,0,w,240,g)}
onresize=draw;draw()
function tick(){clock.textContent='◷ '+new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Tokyo'})+' JST'}tick();setInterval(tick,1000)

