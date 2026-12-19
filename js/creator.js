/* === Character creator: look, past and title art === */
const look={skin:'#d8a77f',hair:'',color:''};
const tones={skin:['SKIN',['#f1c9a0','#d8a77f','#a87352','#6f4732']],hair:['HAIR/HOOD',['#6d5038','#24202a','#d8b45a','#a8452f','#302744']],color:['OUTFIT',['#8b4e3d','#456b4d','#594c82','#356089','#e7e0ce']]};
const about={Warrior:['Easy','Power Strike hits hard and Defend soaks blows.'],Thief:['Medium','Quick Strike for damage, Evade to dodge.'],'White Mage':['Hard','Heals whoever is hurt most. Bring a guild fighter along early.'],'Black Mage':['Medium','Fire hits very hard, but you are fragile.']};
function preview(){let cls=selectedClass||'Warrior';$('preview').innerHTML=guildboundCharacterArt({name:$('heroName').value.trim()||'Adventurer',cls,level:1,armorId:'travelerTunic',weaponId:{Warrior:'ironSword',Thief:'dagger','White Mage':'oakStaff','Black Mage':'noviceRod'}[cls],skin:look.skin,hair:look.hair,outfitColor:look.color});
 $('classInfo').innerHTML=`<b class="gold">${cls} · ${about[cls][0]}</b><p class="small">${about[cls][1]}</p>`+[['HP','hp',34],['MP','mp',14],['STR','str',8],['DEF','def',7],['AGI','agi',9],['INT','int',10]].map(([n,k,m])=>`<div class="bar"><b>${n}</b><i style="width:${classes[cls][k]/m*55}%"></i>${classes[cls][k]}</div>`).join('')}
function swatches(){$('swatches').innerHTML='';Object.entries(tones).forEach(([k,[label,list]])=>{let row=document.createElement('div');row.className='sw';row.innerHTML=`<span>${label}</span>`;list.forEach(v=>{let b=document.createElement('button');b.style.background=v;b.setAttribute('aria-label',label+' '+v);if(look[k]===v)b.className='on';b.onclick=()=>{look[k]=v;swatches();preview()};row.appendChild(b)});$('swatches').appendChild(row)})}
function titleArt(){let a='';const box=(x,y,w,h,f)=>a+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
 for(let i=0;i<30;i++)box((i*73)%320,(i*37)%80,2,2,'#f5e8c8');box(262,48,22,22,'#f5e8c8');box(270,44,22,22,'#3a3260');
 a+='<path d="M0 120L60 66L110 112L170 70L240 118L285 84L320 108V160H0Z" fill="#2b2950"/>';
 box(272,70,30,30,'#171827');box(283,82,8,18,'#b98ae8');
 [18,52,88,126,164,200].forEach((x,i)=>{let y=112-(i%3)*8;box(x,y,28,150-y,'#20243b');a+=`<path d="M${x-4} ${y}l18-16 18 16Z" fill="#8b4e3d"/>`;box(x+6,y+8,6,7,'#f5c96b');box(x+17,y+8,6,7,'#f5c96b')});
 box(0,142,320,18,'#171827');$('titleArt').innerHTML=`<svg viewBox="0 0 320 160" shape-rendering="crispEdges" role="img" aria-label="Brackenridge at night, the crypt glowing on the hill">${a}</svg>`}
$('diceBtn').onclick=()=>{let n=['Aldric','Mira','Rowan','Kestrel','Bram','Isolde','Fenn','Sable','Orin','Tamsin'];$('heroName').value=n[Math.floor(Math.random()*n.length)];preview()};
$('heroName').addEventListener('input',()=>{if(selectedClass)preview()});
document.querySelectorAll('[data-class]').forEach(b=>b.addEventListener('click',preview));
titleArt();swatches();document.querySelector('[data-class="Warrior"]').click();
(function(){const cc={Warrior:'#e0893a',Thief:'#61c879','White Mage':'#cfe4ff','Black Mage':'#b98ae8'},ic={Warrior:'⚔',Thief:'🗡','White Mage':'✚','Black Mage':'✦'},root=document.querySelector('.creator');
$('titleArt').firstElementChild?.setAttribute('preserveAspectRatio','xMidYMid slice');
const sync=()=>{if(!selectedClass)return;root.style.setProperty('--cc',cc[selectedClass]);$('crBadge').textContent=ic[selectedClass]+' '+selectedClass.toUpperCase()+' · '+about[selectedClass][0].toUpperCase();document.querySelectorAll('[data-class]').forEach(b=>b.classList.toggle('on',b.dataset.class===selectedClass));$('crStage').animate([{transform:'scale(.97)'},{transform:'scale(1)'}],{duration:180})};
document.querySelectorAll('[data-class]').forEach(b=>b.addEventListener('click',sync));sync();
document.querySelectorAll('[data-ct]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-ct]').forEach(x=>x.classList.toggle('selected',x===b));document.querySelectorAll('[data-cp]').forEach(p=>p.hidden=p.dataset.cp!==b.dataset.ct)});
const rollLook=()=>{Object.entries(tones).forEach(([k,[,list]])=>look[k]=list[Math.random()*list.length|0]);swatches();preview()};
$('lookDice').onclick=rollLook;
$('crRandom').onclick=()=>{let cl=Object.keys(classes);document.querySelector(`[data-class="${cl[Math.random()*cl.length|0]}"]`).click();$('diceBtn').click();rollLook()};})();
const BG={farm:{i:'🌾',n:'Farmhand',p:'+4 HP · +1 Health Potion',f:'You grew up behind a plow on the mill road.',fx:()=>{hero.maxHp+=4;hero.hp+=4;addItem('healthPotion')},r:'You have a farmhand’s patience, and that is rarer than courage. Brackenridge was built by people like you.'},
soldier:{i:'🛡',n:'Fallen Soldier',p:'+1 STR · +1 DEF',f:'You stood a wall once. You do not talk about it.',fx:()=>{hero.str++;hero.def++},r:'You carry yourself like someone who has held a wall. I will not ask where. I only ask that you hold this one.'},
urchin:{i:'🗝',n:'Alley Urchin',p:'+1 AGI · +15 gold',f:'You learned to read a crowd before you could read a page.',fx:()=>{hero.agi++;state.gold+=15},r:'You read a room like a ledger, and I suspect you have read mine. Good. Keep doing it.'},
scholar:{i:'📖',n:'Scribe’s Apprentice',p:'+1 INT · +2 MP',f:'Ink on your fingers and questions in your head.',fx:()=>{hero.int++;hero.maxMp+=2;hero.mp+=2},r:'Ink on your fingers and questions in your eyes. The Order hid its secrets in paper, and you can read paper.'}};
let pickedBg='farm';
function bgLine(){return BG[hero.backstory]?.r||'You came to us with nothing but a name. That is enough to begin.'}
(function(){const box=$('bgChoices'),info=$('bgInfo'),draw=()=>{box.innerHTML='';Object.entries(BG).forEach(([k,b])=>{let e=document.createElement('button');e.className=k===pickedBg?'on':'';e.innerHTML=`<b>${b.i} ${b.n}</b><span class="small">${b.p}</span>`;e.onclick=()=>{pickedBg=k;draw()};box.appendChild(e)});info.textContent=BG[pickedBg].f};draw();
npcs.gm.talk.splice(2,0,['What do you see in me?',()=>bgLine()]);})();
