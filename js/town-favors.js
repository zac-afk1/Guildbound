/* === Town favors, NPC directory, shops, buying and selling === */
/* === Town favors: small problems the townsfolk need help with === */
const FAVORS={
 shop:[
  {id:'marla_oil',title:'The Missing Lamp Oil',problem:'A crate of lamp oil never reached my shelves. The carter swears he left it by the east gate. Without it, half the street will be dark tonight.',options:[
   {label:'Search the east gate',reward:{rep:2,town:1,give:'healthPotion'},text:'You find the crate behind a stack of feed sacks, right where the carter dropped it. Marla laughs with relief and presses a spare potion into your hand. +2 reputation, +1 town prosperity.'},
   {label:'Buy a fresh crate',gold:6,reward:{rep:3,town:1,give:'healthPotion'},text:'You pay for a fresh crate of oil. Marla claps her hands, promises to remember the kindness, and slips a spare potion into your pack. +3 reputation, +1 town prosperity.'}
  ]},
  {id:'marla_shelf',title:'Shelves on the Loose',problem:'The brackets on my back shelf have snapped. One good sneeze and the whole lot comes down on my head.',options:[
   {label:'Hold the shelf steady',reward:{rep:2,town:1},text:'You hold the shelf steady while Marla drives in new pegs. The jars stop rattling, and she sends you off with a wide smile. +2 reputation, +1 town prosperity.'},
   {label:'Buy a proper iron bracket',gold:4,reward:{rep:2,town:1,give:'healthPotion'},text:'The new iron bracket will outlast the shop. Marla insists you take a potion for your trouble. +2 reputation, +1 town prosperity, Health Potion.'}
  ]}
 ],
 smith:[
  {id:'dunna_bellows',title:'The Split Bellows',problem:'My old bellows split down the seam this morning. No bellows, no hot fire. No hot fire, no blades.',options:[
   {label:'Stitch the leather seam',reward:{rep:2,town:1},text:'You work the seam tight with waxed thread while Dunna holds the leather. The bellows wheeze, then roar back to life. +2 reputation, +1 town prosperity.'},
   {label:'Buy new bellows leather',gold:6,reward:{rep:3,town:1},text:'Fresh oxhide from the tannery. Dunna tests the bellows and the forge glows bright as noon. She grunts, which is how she says thank you. +3 reputation, +1 town prosperity.'}
  ]},
  {id:'dunna_hinge',title:'The Watch House Gate',problem:'The watch house gate hinge has cracked clean through. Bram is too proud to ask for help, but winter is coming.',options:[
   {label:'Help carry the new hinge',reward:{rep:2},text:'You haul the heavy iron hinge across the square. Bram nods once, and the gate swings true again. +2 reputation.'},
   {label:'Pay for the iron hinge',gold:5,reward:{rep:3,town:1},text:'Dunna sets the last rivet and waves off your thanks. The watch gate will hold for another twenty years. +3 reputation, +1 town prosperity.'}
  ]}
 ],
 inn:[
  {id:'hobb_tap',title:'The Leaking Tap',problem:'The cellar tap has sprung a leak. I am losing good ale by the cupful, and my knees are too old for those stairs.',options:[
   {label:'Tighten the tap for him',reward:{rep:2,town:1},text:'You wrap the thread and give the tap a firm turn. The drip slows, then stops. Hobb cheers and pours you a hot bowl of stew. +2 reputation, +1 town prosperity.'},
   {label:'Send for a plumber',gold:8,reward:{rep:2,town:1,give:'healthPotion'},text:'A plumber from the lower street fixes the pipe before supper. Hobb is so grateful he slips a potion into your pack. +2 reputation, +1 town prosperity, Health Potion.'}
  ]},
  {id:'hobb_blankets',title:'Beds for the Caravan',problem:'A trader caravan is at the gate with ten tired drivers and only six spare beds. I need blankets and a hand airing out the loft.',options:[
   {label:'Air the loft and carry blankets',reward:{rep:2,town:1},text:'You shake the dust from the spare mattresses and haul down every blanket you can find. The drivers sleep warm tonight. +2 reputation, +1 town prosperity.'},
   {label:'Buy new wool blankets',gold:5,reward:{rep:3,town:1},text:'New wool blankets, still smelling of the shop. Hobb tucks them under his arm and tells every driver who paid for them. +3 reputation, +1 town prosperity.'}
  ]}
 ],
 maud:[
  {id:'maud_lantern',title:'Oil for the Dawn Lantern',problem:'The great lantern has burned low. I have no oil left for tonight’s vigil.',options:[
   {label:'Trim the wick and use the old oil',reward:{rep:2,town:1},text:'You trim the wick and pour the last of the old oil. The flame steadies, and the temple glows warm. +2 reputation, +1 town prosperity.'},
   {label:'Buy fresh oil from Marla',gold:5,reward:{rep:3,town:1,give:'manaPotion'},text:'The fresh oil burns clear and bright. Maud blesses you and gives you a small tonic for the road. +3 reputation, +1 town prosperity, Mana Tonic.'}
  ]},
  {id:'maud_steps',title:'Steps and Sweeping',change:'templeFlowers',problem:'The temple steps are slick with moss, and I cannot reach the high windows. A little help would make the Dawn shine brighter.',options:[
   {label:'Scrub the steps and sweep the hall',reward:{rep:2,town:1,give:'healthPotion'},text:'You scrub until the stone is pale and sweep the dust from every corner. Maud leaves bread and a healing draught on the altar for you. +2 reputation, +1 town prosperity, Health Potion.'},
   {label:'Pay a neighbour to help',gold:4,reward:{rep:2,town:2},text:'A neighbour scrubs the steps while you clear the high windows. The temple is spotless by noon, and the whole street sees it. +2 reputation, +2 town prosperity.'}
  ]}
 ],
 odell:[
  {id:'odell_goat',title:'The Runaway Goat',problem:'My best milking goat has got loose again. She is probably eating the cabbage two stalls down.',options:[
   {label:'Catch the goat yourself',reward:{rep:2,town:1},text:'You corner the goat by the well and lead her home by the collar. She gives you a long, offended look. Odell laughs until he wheezes. +2 reputation, +1 town prosperity.'},
   {label:'Pay a market boy to fetch her',gold:2,reward:{rep:2,town:1,give:'healthPotion'},text:'A market boy finds her dozing under a cart and leads her back. Odell presses a potion into your hand. +2 reputation, +1 town prosperity, Health Potion.'}
  ]},
  {id:'odell_crows',title:'Crows in the Turnips',problem:'A flock of crows has found my turnip patch. They are pulling up seedlings like they own the place.',options:[
   {label:'Build a scarecrow with Odell',reward:{rep:2,town:1},text:'You stuff an old coat with straw and give it a hat. The crows take one look and move to the next field. +2 reputation, +1 town prosperity.'},
   {label:'Buy a bag of seed to replace the loss',gold:4,reward:{rep:3,town:1},text:'The fresh seed goes in before sunset. Odell promises you first pick of the harvest. +3 reputation, +1 town prosperity.'}
  ]}
 ],
 bram:[
  {id:'bram_roof',title:'A Singer on the Watch House',problem:'A farmer who had too much ale has climbed onto the watch house roof and will not come down. He is singing. Badly.',options:[
   {label:'Climb up and talk him down',reward:{rep:2,town:1},text:'You climb onto the roof and sit beside him until he runs out of verses. He climbs down on his own two feet. Bram almost smiles. +2 reputation, +1 town prosperity.'},
   {label:'Fetch the farmer’s family (2G)',gold:2,reward:{rep:2,town:1},text:'His daughter marches up to the watch house and calls him home. He goes quiet and climbs down at once. Bram says the watch owes you one. +2 reputation, +1 town prosperity.'}
  ]},
  {id:'bram_lanterns',title:'Lanterns Out on the North Road',change:'gateLamps',problem:'Two watch lanterns on the north road have gone out. I cannot spare a guard to relight them before dark.',options:[
   {label:'Walk the road and relight them',reward:{rep:2,town:1},text:'You walk the north road and light both lanterns before dusk. A carter passing by waves his thanks. +2 reputation, +1 town prosperity.'},
   {label:'Donate 4G for new lamp oil',gold:4,reward:{rep:2,town:2},text:'Fresh oil fills both lanterns, and a little is left for a spare. The watch will see the north road clearly tonight. +2 reputation, +2 town prosperity.'}
  ]}
 ],
 pip:[
  {id:'pip_bell',title:'The Cracked Bell',change:'townBell',problem:'The town bell has cracked down the side. I can still shout the hours, but my throat will not last a week.',options:[
   {label:'Carry the bell to Dunna and back',reward:{rep:2,town:1},text:'Dunna welds the crack shut, and you carry the bell back across the square. Pip rings it so hard a dog starts howling. +2 reputation, +1 town prosperity.'},
   {label:'Pay Dunna for the repair',gold:5,reward:{rep:3,town:1},text:'Dunna’s repair is quick and solid. Pip rings the evening hour, and the whole town looks up. +3 reputation, +1 town prosperity.'}
  ]},
  {id:'pip_rhyme',title:'A Rhyme for the Market',problem:'I need a new rhyme for market day, and my head is as empty as a cracked jug.',options:[
   {label:'Help Pip write a rhyme',reward:{rep:2,town:1},text:'You trade lines until Pip shouts “That’s the one!” and scribbles it on his cuff. He promises to cry your name at the market. +2 reputation, +1 town prosperity.'},
   {label:'Buy him a mug of cider',gold:3,reward:{rep:3,town:1},text:'One mug later, Pip has four verses and a dance to go with them. The market crowd will hear all about your kindness. +3 reputation, +1 town prosperity.'}
  ]}
 ]
};
const NPC_DIRECTORY=[['shop','🧺','Marla','General Store'],['smith','🔨','Dunna','Blacksmith'],['inn','🍲','Old Hobb','Innkeeper'],['maud','🧓','Sister Maud','Temple of the Dawn'],['odell','🧔','Farmer Odell','Market Stall'],['bram','🛡','Sergeant Bram','Town Watch'],['pip','😏','Pip','Town Crier']];
function ensureFavors(){
 if(!state.favors||typeof state.favors!=='object')state.favors={};
 if(!state.favorDone||typeof state.favorDone!=='object')state.favorDone={};
 if(!state.favorThanks||typeof state.favorThanks!=='object')state.favorThanks={};
 const day=state.day||1;
 NPC_DIRECTORY.forEach(([k])=>{const a=state.favors[k];if(a&&!(FAVORS[k]||[]).some(f=>f.id===a.id))delete state.favors[k]});
 if(state.favorDay===day)return;
 let active=NPC_DIRECTORY.filter(([k])=>state.favors[k]).length;
 const order=NPC_DIRECTORY.map(n=>n[0]).sort(()=>Math.random()-.5);
 order.forEach(k=>{
  if(state.favors[k])return;
  const left=(FAVORS[k]||[]).filter(f=>!state.favorDone[f.id]);
  if(!left.length)return;
  if(active>=2&&Math.random()>=.25)return;
  const f=left[Math.floor(Math.random()*left.length)];
  state.favors[k]={id:f.id,day};
  delete state.favorThanks[k];
  active++;
 });
 state.favorDay=day;
}
function activeFavor(k){const a=state.favors&&state.favors[k];return a&&FAVORS[k]?FAVORS[k].find(f=>f.id===a.id):null}
function favorRewardText(r={}){let p=[];if(r.rep)p.push('+'+r.rep+' reputation');if(r.town)p.push('+'+r.town+' town prosperity');if(r.gold)p.push('+'+r.gold+'G');if(r.give&&itemDB[r.give])p.push(itemDB[r.give].icon+' '+itemDB[r.give].name);return p.join(' · ')}
function favorHTML(k){
 const f=activeFavor(k);
 if(f)return `<div class="notice favor-box"><b>❗ FAVOR · ${f.title}</b><p>${f.problem}</p><div class="favor-options">${f.options.map((o,i)=>{const cost=o.gold||0;return `<div><button ${state.gold<cost?'disabled':''} onclick="solveFavor('${k}',${i})">${o.label}${cost?' · '+cost+'G':''}</button><span class="small">Reward: ${favorRewardText(o.reward)}</span></div>`}).join('')}</div></div>`;
 const t=state.favorThanks&&state.favorThanks[k];
 if(t)return `<div class="notice favor-done"><b>✔ FAVOR DONE · ${t.title}</b><p>${t.text}</p>${t.change&&TOWN_FEATURES[t.change]?`<p class="gold">Brackenridge changes: ${TOWN_FEATURES[t.change].text} <span class="small">See it in the Town scene above.</span></p>`:''}</div>`;
 return '';
}
function solveFavor(k,i){
 const f=activeFavor(k);if(!f)return;
 const o=f.options[i];if(!o)return;
 const cost=o.gold||0;if(state.gold<cost)return;
 const r=o.reward||{};
 state.gold-=cost;
 if(r.rep)state.rep+=r.rep;if(r.town)state.town+=r.town;if(r.gold)state.gold+=r.gold;if(r.give)addItem(r.give);
 state.favorDone[f.id]=state.day||1;
 if(f.change)addTownChange(f.change,'favor',f.title);
 delete state.favors[k];
 state.favorThanks[k]={title:f.title,text:o.text,day:state.day||1,change:f.change||null};
 const who=(NPC_DIRECTORY.find(n=>n[0]===k)||[])[2]||npcs[k]?.name||k;
 report.push('Favor for '+who+': '+f.title+' — '+o.text);
 sndSfx(cost?'coin':r.give?'item':'confirm');
 render();
}
function npcCardTitle(k){if(k==='gm')return npcs.gm.name;const x=NPC_DIRECTORY.find(n=>n[0]===k);return x?x[1]+' '+x[2]:npcs[k].name}
function npcRole(k){if(k==='gm')return state.guildmaster==='player'?'Retired Guildmaster':'Guildmaster of Brackenridge';const x=NPC_DIRECTORY.find(n=>n[0]===k);return x?x[3]:''}
function npcExtra(k){return k==='shop'?'<button style="width:100%;margin-top:8px" onclick="closeGuildMenu();openShop()">🎒 OPEN SHOP</button>':k==='smith'?'<button style="width:100%;margin-top:8px" onclick="closeGuildMenu();openForge()">OPEN FORGE</button>':''}
function npcSummaryCard(k){const n=npcs[k];return `<div class="panel"><h2>${n.name}</h2><div class="notice">“${said[k]||n.hi()}”</div><button style="width:100%" onclick="openGuildList('npc','${k}')">💬 TALK TO ${k==='gm'?'ROWENA':'THEM'}</button></div>`}
function townNpcRows(){return `<div class="guild-menu-grid">${NPC_DIRECTORY.map(([k,icon,name,role])=>{const f=activeFavor(k);return `<button class="npc-tile${f?' has-alert':''}" onclick="openGuildList('npc','${k}')"><span>${icon}</span>${f?'<i class="npc-alert" aria-hidden="true">!</i>':''}<b>${name}</b><small>${role}</small>${f?'<small class="npc-favor-alert">❗ Needs help</small>':''}</button>`}).join('')}</div>`}
function townNpcDirectory(){return `<div class="panel"><h2>👥 PEOPLE OF BRACKENRIDGE</h2><p class="small">Tap a face to hear the latest talk. A ❗ means someone needs a favor.</p>${townNpcRows()}</div>`}
function reportsHomeHTML(){const last=report.length?report[report.length-1]:'';return (last?`<div class="logline">${last}</div>`:'<p class="small">No reports yet.</p>')+`<button style="width:100%;margin-top:8px" onclick="openGuildList('reports')">📜 ALL REPORTS${report.length?' ('+report.length+')':''}</button>`}
function townProjectsBody(){return `<p class="small">Invest 25G to raise town prosperity by 1. Each project unlocks at a set level and changes the town for good.</p><div class="town-projects">${TOWN_PROJECTS.map(([n,t,d,ef])=>`<div class="town-project ${townHas(n)?'done':''}"><b>${townHas(n)?'✔ ':'◻ '}${t}</b> <span class="small">${townHas(n)?d+' <span class="gold">'+ef+'</span>':'Needs '+n+' prosperity. <span class="gold">'+ef+'</span>'}</span></div>`).join('')}</div><button style="width:100%;margin-top:8px;margin-bottom:8px" ${state.gold<25?'disabled':''} onclick="investTown()">${state.gold<25?'NOT ENOUGH GOLD':'INVEST 25G IN THE TOWN'}</button>`}
function renderTownInfo(){const info=$('townInfo');if(!info)return;info.innerHTML=`<p>Town prosperity: <span class="gold">${state.town}</span></p><p>Local reputation: ${state.rep>=60?'People recognize your name.':state.rep>=20?'The townsfolk are beginning to notice you.':'Most townsfolk have yet to hear of you.'}</p><p class="small">Town investments represent repairs, safer roads, and support for local merchants.</p>`;const sum=$('townProjectSummary');if(sum){const done=TOWN_PROJECTS.filter(([n])=>townHas(n)).length,next=TOWN_PROJECTS.find(([n])=>!townHas(n));sum.textContent=done+' of '+TOWN_PROJECTS.length+' complete'+(next?' · next: '+next[1]+' ('+next[0]+' prosperity)':' · all complete')}renderTownScene();renderTownChanges();renderTownWatch()}
function buy(id){if(state.gold<cost(id))return;state.gold-=cost(id);addItem(id);sndSfx('buy');said.shop='Pleasure doing business! One '+itemDB[id].name+'.';render()}
function sell(id){let k=inventory.find(x=>x.id===id);if(!k)return;let g=Math.floor(itemDB[id].price/2);state.gold+=g;sndSfx('sell');k.qty--;inventory=inventory.filter(x=>x.qty>0);said.shop='I will give you '+g+'G for that.';render()}
function renderNPCs(){renderTownEvent();ensureFavors();$('mqBox').innerHTML=mqSummaryCard();$('gmBox').innerHTML=npcSummaryCard('gm');$('townNpcs').innerHTML=townNpcDirectory();drawShop()}
