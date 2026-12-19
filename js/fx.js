/* === Battle effects and enemy attack choreography === */
const mid=id=>{let a=$(id)?.getBoundingClientRect(),f=$('battlefield').getBoundingClientRect();return a?{x:a.left+a.width/2-f.left,y:a.top+a.height/2-f.top}:{x:f.width/2,y:f.height/2}};
const pix=(p,w,h,bg,frames,dur=350,delay=0)=>{let d=document.createElement('i');d.className='fx';d.style.cssText=`left:${p.x-w/2}px;top:${p.y-h/2}px;width:${w}px;height:${h}px;background:${bg}`;$('battlefield').appendChild(d);d.animate(frames,{duration:dur,delay,fill:'forwards',easing:'steps(9)'}).onfinish=()=>d.remove();return d};
const move=(x,y,o=1,s=1)=>({translate:`${x}px ${y}px`,opacity:o,scale:s});
const slash=(p,c,deg,delay=0,len=70,th=6)=>pix(p,len,th,c,[{rotate:deg+'deg',scale:'0 1',opacity:1},{rotate:deg+'deg',scale:'1 1',opacity:1},{rotate:deg+'deg',scale:'1.2 .2',opacity:0}],260,delay);
const burst=(p,c,n=8,r=36,delay=0)=>{for(let i=0;i<n;i++){let a=i/n*6.283;pix(p,7,7,c,[move(0,0),move(Math.cos(a)*r,Math.sin(a)*r,0)],420,delay)}};
const ring=(p,c,delay=0,size=60,from=.2,to=1.2)=>{pix(p,size,size,'none',[{scale:from,opacity:1},{scale:to,opacity:0}],460,delay).style.border='4px solid '+c};
const fly=(a,b,c,size=12,delay=0,dur=380)=>{for(let i=0;i<4;i++)pix(a,size-i*2,size-i*2,c,[move(0,0),move(b.x-a.x,b.y-a.y,1-i*.2)],dur,delay+i*35)};
const beam=(p,c,delay=0)=>pix({x:p.x,y:p.y/2},18,p.y+24,c,[{scale:'0 1',opacity:1},{scale:'1.5 1',opacity:.9},{scale:'0 1',opacity:0}],480,delay);
const rise=(id,c)=>{let p=mid(id);for(let i=0;i<7;i++){let x=Math.random()*40-20;pix({x:p.x+x,y:p.y+20},9,9,c,[move(0,0),move(0,-55,0)],600,i*60).style.clipPath='polygon(35% 0,65% 0,65% 35%,100% 35%,100% 65%,65% 65%,65% 100%,35% 100%,35% 65%,0 65%,0 35%,35% 35%)'}};
const smoke=p=>{for(let i=0;i<12;i++)pix(p,12,12,i%2?'#9da6b3':'#6b6f80',[move(0,10),move(Math.random()*80-40,Math.random()*50-35,0,2.2)],600,i*20)};
const quake=delay=>setTimeout(()=>$('battlefield').animate([move(0,0),move(-7,3),move(6,-3),move(-4,2),move(0,0)],300),delay);
const lunge=(from,b,reach=.72)=>{let a=mid(from),x=(b.x-a.x)*reach,y=(b.y-a.y)*reach;$(from)?.animate([{translate:'0 0'},{translate:`${x}px ${y}px`,offset:.5},{translate:`${x}px ${y}px`,offset:.75},{translate:'0 0'}],{duration:850,easing:'ease-in'})};
const friends=()=>['heroSprite',...party.filter(m=>m.currentHp>0).map(m=>'ally-'+m.id)];
function swing(from,to,cls,kind){let a=mid(from),b=mid(to),mage=cls.endsWith('Mage');
if(kind==='magic'){let white=cls==='White Mage',c=white?'#fff3b0':'#e0893a';ring(a,c,0,50,1.4,.2);fly(a,b,c,18,150,420);burst(b,c,14,48,580);burst(b,white?'#fff':'#b8423f',8,28,640);return}
if(mage){let c=cls==='White Mage'?'#fff3b0':'#b98ae8';fly(a,b,c,11,120);burst(b,c,7,26,520);return}
lunge(from,b);
if(kind==='powerStrike'){slash(b,'#ffd76a',90,470,110,14);ring(b,'#ffd76a',560,80);burst(b,'#f5c96b',12,52,560);quake(560)}
else if(kind==='quick')[-40,40,-10,75].forEach((d,i)=>slash(b,i%2?'#8ec9e8':'#fff',d,400+i*85,64,5));
else if(cls==='Thief'){slash(b,'#fff',-45,440);slash(b,'#8ec9e8',45,540)}
else{slash(b,'#fff',-45,470,84,9);burst(b,'#d8e2ec',6,28,520)}}
let fxMove=null;
function skillFx(id,all,one){let a=mid('heroSprite'),t=mid(one),foes=all.map(mid);
const S={slam:()=>{lunge('heroSprite',t);ring(t,'#d8e2ec',430,90);burst(t,'#9da6b3',12,48,450);quake(450)},
cleave:()=>{lunge('heroSprite',t,.5);let c={x:foes.reduce((n,p)=>n+p.x,0)/foes.length,y:t.y};slash(c,'#fff',-10,350,200,12);slash(c,'#ffd76a',8,430,200,6);foes.forEach(p=>burst(p,'#f5c96b',6,30,450))},
execute:()=>{lunge('heroSprite',t);slash(t,'#ff4d4d',45,430,110,12);slash(t,'#ff4d4d',-45,530,110,12);burst(t,'#b8423f',14,55,600);quake(550)},
stab:()=>{lunge('heroSprite',t,1.25);slash(t,'#d8e2ec',0,460,90,5);burst(t,'#b8423f',8,34,500)},
mark:()=>{ring(t,'#b98ae8',0,110,1.3,.1);lunge('heroSprite',t);[45,-45,90].forEach((d,i)=>slash(t,'#b98ae8',d,460+i*80,100,9));burst(t,'#ff4d4d',16,60,680);quake(680)},
smoke:()=>{smoke(a);lunge('heroSprite',t);slash(t,'#d8e2ec',-30,460)},
fan:()=>foes.forEach((p,i)=>{fly(a,p,'#d8e2ec',9,i*90,300);slash(p,'#fff',30,320+i*90,40,4)}),
smite:()=>{beam(t,'#fff3b0');burst(t,'#fff',12,42,220)},
judge:()=>foes.forEach((p,i)=>{beam(p,'#ffd76a',i*130);burst(p,'#fff3b0',10,38,220+i*130)}),
burst:()=>foes.forEach((p,i)=>{fly(a,p,'#e0893a',16,i*80);burst(p,'#ffb347',14,46,400+i*80);burst(p,'#b8423f',8,26,460+i*80)}),
meteor:()=>foes.forEach((p,i)=>{let top={x:p.x-70,y:-20};fly(top,p,'#e0893a',28,i*140,420);ring(p,'#ffd76a',440+i*140,90);burst(p,'#b8423f',14,58,440+i*140);quake(440+i*140)}),
shard:()=>{fly(a,t,'#bfeaff',14);burst(t,'#8ec9e8',12,42,400);ring(t,'#bfeaff',420)},
blizzard:()=>{let w=$('battlefield').clientWidth;for(let i=0;i<40;i++)pix({x:w*(.4+Math.random()*.6),y:0},5,5,'#e8f6ff',[move(0,0),move(-60,t.y+40,.6)],700,i*15);foes.forEach(p=>ring(p,'#8ec9e8',500))}};
(S[id]||(()=>friends().forEach(f=>{rise(f,'#ffd76a');ring(mid(f),id==='aegis'?'#5fa8e8':'#8bd18b',100)})))()}

const SLIME='......kkkk....../....kkllGGkk..../...klwwlGGGGk.../..klwllGGGGGGk../.kllGGGGGGGGGGk./.kGGkkGGGGkkGGk./kGGGkwGGGGkwGGGk/kGGGGGGGGGGGGGGk/kGGGGGkkkkGGGGGk/kdGGGGGGGGGGGGdk/.kddddddddddddk./..kkkkkkkkkkkk..';
document.querySelectorAll('.scene').forEach(el=>{el.classList.add('painted');let p=el.querySelector('.pixel');if(p&&!p.id)p.style.visibility='hidden'});


/* Enemy attack choreography: each monster uses a distinct physical attack. */
function foeSwing(from,to){
 const e=enemies.find(x=>'enemy-'+x.id===from),a=mid(from),b=mid(to),kind=e?.kind,heavy=e?.intent==='heavy';
 const actor=$(from); if(actor){actor.classList.remove('attack');void actor.offsetWidth;actor.classList.add('attack');}
 if(kind==='wolf'){
   lunge(from,b,.78);
   [-24,-8,10,25].forEach((dx,i)=>slash({x:b.x+dx,y:b.y-4},heavy?'#ffd0a1':'#ff8a80',58+i*5,360+i*48,heavy?58:43,heavy?7:5));
   burst(b,heavy?'#ffd36b':'#ff9a86',heavy?13:8,heavy?42:26,520);
 } else if(kind==='goblin'){
   lunge(from,b,.72);
   slash({x:b.x-4,y:b.y-10},heavy?'#ffd76a':'#d8e2ec',heavy?-42:38,390,heavy?100:72,heavy?11:7);
   slash({x:b.x+8,y:b.y+3},'#fff1c2',-24,470,heavy?80:52,5);
   burst(b,'#c78c57',heavy?12:6,heavy?38:23,530);
 } else if(kind==='slime'){
   actor?.querySelector('.monster')?.animate([
     {transform:'translate(0,0) scale(1,1)'},{transform:`translate(${(b.x-a.x)*.35}px,-24px) scale(.78,1.25)`,offset:.48},
     {transform:`translate(${(b.x-a.x)*.7}px,0) scale(1.25,.72)`,offset:.78},{transform:'translate(0,0) scale(1,1)'}
   ],{duration:760,easing:'cubic-bezier(.2,.7,.25,1)'});
   burst(b,e?.name==='Blue Slime'?'#8ec9e8':'#61c879',heavy?15:9,heavy?42:28,500);
   ring(b,e?.name==='Blue Slime'?'#8ec9e8':'#8bd18b',520,heavy?76:54,1.2,.35);
 } else if(kind==='wight'){
   ring(a,'#b98ae8',0,58,1.25,.1);smoke(a);
   actor?.animate([{opacity:1,filter:'brightness(1)'},{opacity:.12,filter:'brightness(2)',offset:.4},{opacity:.08,transform:'translate(12px,-5px)',offset:.55},{opacity:1,transform:'translate(24px,0)',filter:'brightness(1.8)'},{opacity:1,transform:'translate(0,0)',filter:'brightness(1)'}],{duration:760,easing:'steps(5,end)'});
   ring(b,'#d5a9ff',350,heavy?94:68,1.3,.15);fly(a,b,'#b98ae8',heavy?20:12,390,420);burst(b,'#c99cff',heavy?14:8,heavy?48:30,620);
 } else if(kind==='bandit'){
   lunge(from,b,.72);slash(b,'#ffd0a1',heavy?-42:38,400,heavy?94:64,heavy?10:6);slash(b,'#fff1c2',-24,480,heavy?70:48,5);burst(b,'#c78c57',heavy?12:7,heavy?38:24,530);
 } else if(kind==='banditking'){
   lunge(from,b,.82);slash(b,'#ffd76a',-46,380,heavy?130:84,heavy?14:8);slash(b,'#fff',42,470,heavy?120:70,heavy?10:6);slash(b,'#b5433d',6,560,heavy?110:60,heavy?9:5);burst(b,'#ffb347',heavy?18:10,heavy?54:32,600);
 } else {
   lunge(from,b,.7);slash(b,'#ff8a80',35,420,heavy?92:58,heavy?10:6);burst(b,'#ff8a80',8,30,520);
 }
 if(heavy){ring(b,'#ff4d4d',560,96);quake(580);}
}
