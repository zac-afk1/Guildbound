/* === Town life: daily events and NPC talk === */
/* === Town life: small random events each day === */
const TOWN_EVENTS=[
 {id:'dispute',icon:'⚖️',title:'A MINOR DISPUTE',
  text:()=>state.guildmaster==='player'?'Two neighbours are shouting over a broken fence, and a crowd has gathered at the market cross. Sergeant Bram steps back and looks at you. As Guildmaster, they want your ruling.':'Two neighbours are shouting over a broken fence, and a crowd has gathered at the market cross. Sergeant Bram looks tired. The guild’s word can settle this.',
  choices:[
   {label:'Pay for the fence yourself (6G)',fn:()=>{if(state.gold<6)return{ok:false,text:'You reach for your purse and find it nearly empty. The argument goes on without you.'};state.gold-=6;state.rep+=2;state.town+=1;return{ok:true,text:'You flip the coin to the fence builder. Both neighbours mutter an apology and the crowd drifts away. +2 reputation, +1 town prosperity.'}}},
   {label:'Rule who must fix it',fn:()=>{const gm=state.guildmaster==='player';state.rep+=gm?3:2;return{ok:true,text:(gm?'As Guildmaster, you name the one who broke the fence and set a fair deadline. He grumbles, then picks up a hammer. ':'You hear both sides and name the one who broke it. He grumbles, then picks up a hammer. ')+(gm?'+3':'+2')+' reputation.'}}},
   {label:'Send both to Sergeant Bram',fn:()=>{state.rep+=1;return{ok:true,text:'You send them to the watch house. Bram sighs, takes their names, and promises a fair hearing. +1 reputation.'}}}
  ]},
 {id:'merchant',icon:'🛒',title:'A MERCHANT PASSES THROUGH',minDay:2,
  text:()=>'A covered wagon rumbles through the east gate. The driver pushes back her hood and calls out that she has goods from the coast.',
  choices:[
   {label:'Buy a cut-price potion (6G)',fn:()=>{if(state.gold<6)return{ok:false,text:'You count your coin and come up short. She shrugs and clicks her tongue at the mule.'};state.gold-=6;addItem('healthPotion');return{ok:true,text:'You pay 6G. She wraps a health potion in waxed cloth and wishes you luck.'}}},
   {label:'Trade road news',fn:()=>{state.rep+=1;return{ok:true,text:'You tell her which roads are safe. She tells you which are not. Word gets around that the guild looks after travellers. +1 reputation.'}}},
   {label:'Wish her safe roads',fn:()=>({ok:true,text:'The wagon creaks on toward the market square. The driver tips her hat.'})}
  ]},
 {id:'charity',icon:'🏮',title:'THE TEMPLE ASKS',
  text:()=>'Sister Maud stands on the temple steps with a wooden box. A family on the west side lost their barn to a fire last night.',
  choices:[
   {label:'Donate 15G',fn:()=>{if(state.gold<15)return{ok:false,text:'You cannot spare 15G today. Maud touches your arm and says the thought still counts.'};state.gold-=15;state.rep+=4;state.town+=2;return{ok:true,text:'Maud bows her head. Before sundown the family has timber, bread, and a place to sleep. +4 reputation, +2 town prosperity.'}}},
   {label:'Donate 5G',fn:()=>{if(state.gold<5)return{ok:false,text:'Your purse is too light for even a few coins today.'};state.gold-=5;state.rep+=2;state.town+=1;return{ok:true,text:'Maud sets the coins in the box with care. “Every coin is a nail in a new roof,” she says. +2 reputation, +1 town prosperity.'}}},
   {label:'Offer a day’s labour',fn:()=>{state.rep+=2;state.town+=1;return{ok:true,text:'You carry timber until your back aches. The family eats hot soup that night and speaks the guild’s name kindly. +2 reputation, +1 town prosperity.'}}}
  ]},
 {id:'cart',icon:'🍎',title:'A TIPPED CART',
  text:()=>'A farm cart has lost a wheel at the crossroads. Apples roll into the gutter while the driver chases them one by one.',
  choices:[
   {label:'Help gather the apples',fn:()=>{state.rep+=1;state.gold+=3;return{ok:true,text:'You gather apples until your arms are full. The grateful driver presses 3G into your hand. +3G, +1 reputation.'}}},
   {label:'Fit a new wheel pin (3G)',fn:()=>{if(state.gold<3)return{ok:false,text:'You have no coin for an iron pin. The cart stays where it fell.'};state.gold-=3;state.rep+=2;state.town+=1;return{ok:true,text:'You buy an iron pin from the smith and set the wheel true. The cart rolls on, and the driver tells the whole market. +2 reputation, +1 town prosperity.'}}},
   {label:'Walk on by',fn:()=>({ok:true,text:'You leave the driver to her apples. Life in Brackenridge goes on.'})}
  ]},
 {id:'tracks',icon:'👣',title:'TROUBLE AT THE TURNIP FIELD',
  text:()=>'Farmer Odell hurries up to you, hat in hand. Something small and green has been raiding his turnip field at night.',
  choices:[
   {label:'Rig a scarecrow and a lantern',fn:()=>{state.town+=1;state.rep+=1;return{ok:true,text:'You hang a lantern from a pole with a rattling tin can. Anything small and green will think twice. +1 reputation, +1 town prosperity.'}}},
   {label:'Tell Sergeant Bram',fn:()=>{state.rep+=1;return{ok:true,text:'Bram adds the field to the night patrol. “Probably goblins,” he says. “Stay off the north road after dark.” +1 reputation.'}}},
   {label:'Leave it to the farmer',fn:()=>({ok:true,text:'Odell nods and shuffles back to his fence.'})}
  ]},
 {id:'tale',icon:'📖',title:'AN OLD TALE BY THE WELL',
  text:()=>'An old adventurer sits on the well wall, telling anyone who stops how she once fought a wight with a soup ladle. A small crowd has gathered.',
  choices:[
   {label:'Listen to the whole story',fn:()=>{state.xp+=8;state.rep+=1;return{ok:true,text:'It is a good story, and a useful one: she shows you where a wight’s guard drops. +8 XP, +1 reputation.'}}},
   {label:'Buy her a hot meal (4G)',fn:()=>{if(state.gold<4)return{ok:false,text:'You cannot spare the coin today. She waves it off with a smile.'};state.gold-=4;state.rep+=2;return{ok:true,text:'She eats well and tells the crowd you are a good sort. +2 reputation.'}}},
   {label:'Ask about the old roads',fn:()=>{state.rep+=1;return{ok:true,text:'She draws a rough map in the dust: safe paths, bad bridges, and one well that never runs dry. Some of the watch is listening too. +1 reputation.'}}}
  ]}
];
function rollTownEvent(day){state.townEvent=null;if(Math.random()<.72){const pool=TOWN_EVENTS.filter(e=>day>=(e.minDay||1)),ev=pool[Math.floor(Math.random()*pool.length)];state.townEvent={id:ev.id,day,done:false,ok:true,result:''}}state.townEventDay=day}
function renderTownEvent(){const box=$('townEvent');if(!box)return;const day=state.day||1;if(state.townEventDay!==day)rollTownEvent(day);const ev=state.townEvent&&TOWN_EVENTS.find(e=>e.id===state.townEvent.id);if(!ev){box.innerHTML='<div class="panel"><h2>🏘 TOWN LIFE</h2><p class="small">All is quiet in Brackenridge today. Travel, rest, or wait a day, and new talk will find the town square.</p></div>';return}box.innerHTML=`<div class="panel"><h2>${ev.icon} ${ev.title}</h2><div class="notice">“${ev.text()}”</div>${state.townEvent.done?`<div class="notice">${state.townEvent.result}</div>`:`<div class="actions">${ev.choices.map((c,i)=>`<button data-town-event="${i}">${c.label}</button>`).join('')}</div>`}</div>`;box.querySelectorAll('[data-town-event]').forEach(b=>b.onclick=()=>pickTownEvent(Number(b.dataset.townEvent)))}
function pickTownEvent(i){const ev=state.townEvent&&TOWN_EVENTS.find(e=>e.id===state.townEvent.id);if(!ev||state.townEvent.done)return;const r=ev.choices[i].fn();state.townEvent.done=true;state.townEvent.ok=!!r.ok;state.townEvent.result=r.text;report.push(ev.icon+' '+ev.title+': '+r.text);sndSfx(r.ok?'confirm':'cancel');render()}
function talk(k,i){said[k]=npcs[k].talk[i][1]();render()}
function npcContent(k,extra=''){let n=npcs[k];return `<div class="notice">“${said[k]||n.hi()}”</div>`+favorHTML(k)+`<div class="actions">${n.talk.map((t,i)=>`<button onclick="talk('${k}',${i})">${typeof t[0]==='function'?t[0]():t[0]}</button>`).join('')}</div>${extra}`}
function npcBox(k,extra=''){let n=npcs[k];return `<div class="panel"><h2>${n.name}</h2>${npcContent(k,extra)}</div>`}
