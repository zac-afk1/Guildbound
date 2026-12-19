/* === Town: townsfolk, projects and the living town scene === */
const said={};
const npcs={
 gm:{get name(){return guildmasterTitle()},hi:()=>state.guildmaster==='player'?'You look good behind that desk. Do not let the paperwork win.':['Fresh boots. Take an easy contract and come back breathing.','You are getting noticed. The north bridge needs someone like you.','The crypt stirs, and I trust few with it. You are one.','Veteran. The recruits whisper your name now.','Champion. Brackenridge sleeps because of you.'][state.rank],
  talk:[['Any advice?',()=>'Watch for heavy blows and defend. And rest at the inn before a hard job.'],['What about the crypt?',()=>state.rank<2?'Not until you make Journeyman.':'The dead there were quiet for a century. Someone woke them.'],['Open the quest board',()=>{setTimeout(()=>{closeGuildMenu();showTab('quests')});return 'Choose wisely.'}]]},
 shop:{name:'🧺 Marla, General Store',hi:()=>'Welcome in! Buy something, or at least do not bleed on the floor.',
  talk:[['Heard any rumors?',()=>['Wolves got bold after the old hunter vanished.','Goblins are charging a toll. In turnips!','A lantern was seen near the barrow at midnight.'][state.completed%3]],['Any discounts?',()=>'Invest in the town and I can trim prices. You are at '+off()+'% off.'+(townHas(15)?' The new market stalls bring in buyers from all over.':'')]]},
 inn:{name:'🍲 Old Hobb, Innkeeper',hi:()=>'Stew is hot and the beds are mostly clean.'+(townHas(3)?' Clean water from the new well makes the stew better, too.':''),
  talk:[[()=>'Rest ('+innCost()+'G)',()=>{const c=innCost();if(state.gold<c)return 'No coin, no bed. Sorry, friend.';state.gold-=c;sndSfx('coin');passDay();hero.hp=hero.maxHp;party.forEach(m=>m.currentHp=m.hp);sndSfx('heal');hero.mp=hero.maxMp;party.forEach(m=>m.currentHp=m.hp);return 'You wake fully restored.'}]]},
 maud:{name:'🧓 Sister Maud, Temple of the Dawn',hi:()=>'The lantern is lit and the door is open. Rest a moment, traveller.'+(townHas(6)?' The new roof keeps the rain off the lantern.':''),
  talk:[[()=>'Heal the party ('+templeCost()+'G)',()=>{const c=templeCost();if(state.gold<c)return 'The temple asks little, but it does ask. Come back with '+c+'G.';if(hero.hp>=hero.maxHp&&hero.mp>=hero.maxMp&&party.every(m=>(m.currentHp||m.hp)>=m.hp))return 'You are already whole. Save your coin.';state.gold-=c;sndSfx('coin');hero.hp=hero.maxHp;hero.mp=hero.maxMp;party.forEach(m=>m.currentHp=m.hp);sndSfx('heal');return 'Warm light, steady hands. You leave the temple whole again.'}],['What does the temple need?',()=>state.town>=6?'The temple roof no longer leaks, thanks to you. The Dawn shines on Brackenridge.':'A new roof would be a fine start. Invest in the town and the temple will not forget it.']]},
 odell:{name:'🧔 Farmer Odell, Market Stall',hi:()=>'Turnips, carrots, and news. The news is free.',
  talk:[['What is the talk of the market?',()=>state.story5?'They say the guild has a new Guildmaster. A good one, I hope.':state.story?['The council keeps posting notices with that grey seal. Gives me a chill.','Goblins stole a cart of turnips. Bold as brass, they are.','A courier came through talking about a crypt. I did not stay to listen.'][state.completed%3]:'A courier went missing up the mill road. If you see Wren, tell her my turnips are waiting.'],['How are the harvests?',()=>state.town>=10?'Best yields in years. Safer roads mean the carts get here whole.':'Fair. The roads are not safe enough to move much grain.']]},
 bram:{name:'🛡 Sergeant Bram, Town Watch',hi:()=>state.town>=10?'Lanterns on every corner and a watch that can see them. The town sleeps easier.':'We do what we can with what we have. Some nights that is one lantern and a loud voice.',
  talk:[['Any trouble in town?',()=>state.town>=10?'Only small things. Drunk farmers and a stray dog. I will take that over the crypt any night.':'Too much. Wolves on the road, lights in the graveyard, and the watch stretched thin.'],['Any advice for a fight?',()=>'Watch their feet before they swing. If a foe winds up slow, guard. If it is hurt, hit it hard.']]},
 pip:{name:'😏 Pip, Town Crier',hi:()=>'Hear ye, hear ye! Brackenridge is '+['small and stubborn','getting back on its feet','growing steadier','a proper market town','the pride of the valley','a town folks talk about','a town worth singing about'][Math.min(6,Math.floor((state.town||0)/3))]+'!',
  talk:[['How is the town doing?',()=>'Prosperity sits at '+state.town+'. '+(state.town<3?'We need repairs and safer roads. Invest 25G and see what changes.':state.town<10?'They are starting to notice the difference. Keep investing and watch Brackenridge grow.':'Brackenridge is thriving. Folk are proud to live here again.')],['Who is in charge here?',()=>state.guildmaster==='player'?'The guild stands with the town, and the whole street knows the Guildmaster’s name.':'Guildmaster Rowena, more or less. The guild keeps us safe.']]}
};
function townHas(n){return (state.town||0)>=n}
const off=()=>Math.min(20,state.town*2)+(townHas(15)?10:0),cost=id=>Math.ceil(itemDB[id].price*(100-off())/100);
const TOWN_PROJECTS=[
 [3,'Repaired well','Clean water for every household.','Inn beds cost 5G instead of 10G.'],
 [6,'New temple roof','Sister Maud’s lantern burns all night.','Temple healing costs 4G instead of 8G.'],
 [10,'Lantern-lit streets','The watch sees from one end of town to the other.','Losing a fight costs 8% of your gold instead of 15%.'],
 [15,'Market stalls','Travellers stop and spend their coin.','Shop prices drop by 10% more.'],
 [22,'Expanded guild hall','The guild is the pride of the valley.','Guild contracts pay 10% more.']
];
const innCost=()=>townHas(3)?5:10;
const templeCost=()=>townHas(6)?4:8;
/* === Town that changes: finished requests and favors leave a mark on Brackenridge === */
const TOWN_FEATURES={
 stream:{text:'The mill ditch runs clear and bright.',x:480,y:316},
 mill:{text:'The old mill wheel turns again.',x:690,y:200},
 barrowLanterns:{text:'Lanterns burn along the Barrow Road.',x:250,y:262},
 newStall:{text:'A new stall opens in the market square.',x:472,y:240},
 sheepfold:{text:'Sheep graze the hill fold again.',x:890,y:168},
 templeFlowers:{text:'Flowers bloom on the temple steps.',x:533,y:232},
 gateLamps:{text:'Two bright lamps light the north gate.',x:66,y:178},
 townBell:{text:'The town bell hangs whole and rings clean.',x:530,y:92},
 victoryBanner:{text:'A guild banner flies over the gate.',x:472,y:70}
};
function addTownChange(id,kind,source){if(!TOWN_FEATURES[id])return false;state.townChanges=state.townChanges&&typeof state.townChanges==='object'?state.townChanges:{};if(state.townChanges[id])return false;state.townChanges={...state.townChanges,[id]:{kind,source:source||'',day:state.day||1}};report.push('Brackenridge changes: '+TOWN_FEATURES[id].text+' ('+(source||'your work')+')');return true}
function townSceneSVG(){
 const on=id=>!!(state.townChanges&&state.townChanges[id]);
 const keys=Object.keys(state.townChanges||{}).filter(id=>TOWN_FEATURES[id]);
 const pins=keys.map((id,i)=>{const f=TOWN_FEATURES[id];return `<g><circle cx="${f.x}" cy="${f.y}" r="19" fill="#f5c96b" stroke="#3b2a15" stroke-width="5"/><text x="${f.x}" y="${f.y+7}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="21" font-weight="bold" fill="#231a10">${i+1}</text></g>`}).join('');
 let s='';
 s+='<defs><linearGradient id="twSky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5f8fa8"/><stop offset="1" stop-color="#dcc78f"/></linearGradient></defs>';
 s+='<rect width="960" height="360" fill="url(#twSky)"/><circle cx="790" cy="60" r="32" fill="#ffe2a0"/>';
 s+='<path d="M0 215L120 136l110 79 120-96 140 96 120-82 130 82 100-66 120 66v145H0Z" fill="#526c65"/>';
 s+='<rect y="240" width="960" height="120" fill="#63834f"/>';
 s+='<path d="M60 360L165 300h300l70 60Z" fill="#c9ae7c"/><path d="M92 360L182 308h266l52 52Z" fill="#d8be8c"/>';
 s+='<path d="M0 342Q240 330 480 344T960 336V360H0Z" fill="#4d5b3f"/>';
 // gate posts
 s+='<rect x="20" y="204" width="22" height="78" fill="#6f6a76" stroke="#3a3540" stroke-width="4"/><rect x="100" y="204" width="22" height="78" fill="#6f6a76" stroke="#3a3540" stroke-width="4"/><path d="M14 204h34v12H14zM94 204h34v12H94z" fill="#8d8894"/>';
 if(on('gateLamps'))s+='<circle class="tw-glow" cx="31" cy="196" r="30" fill="#ffe08a" opacity=".55"/><circle class="tw-glow" cx="111" cy="196" r="30" fill="#ffe08a" opacity=".55"/><rect x="19" y="186" width="24" height="18" fill="#ffd76a" stroke="#7a5a24" stroke-width="3"/><rect x="99" y="186" width="24" height="18" fill="#ffd76a" stroke="#7a5a24" stroke-width="3"/>';
 // house
 s+='<rect x="150" y="176" width="126" height="86" fill="#bd865e" stroke="#453c42" stroke-width="6"/><path d="M134 178L213 118l79 60Z" fill="#594454" stroke="#453c42" stroke-width="6"/><rect x="180" y="196" width="28" height="24" fill="#ffd98a" stroke="#5a3f2c" stroke-width="4"/><rect x="234" y="218" width="28" height="44" fill="#6b4630" stroke="#3d2a1d" stroke-width="4"/>';
 // guild hall
 s+='<rect x="296" y="150" width="140" height="112" fill="#b27a55" stroke="#453c42" stroke-width="6"/><path d="M278 152L366 94l88 58Z" fill="#4c3f57" stroke="#453c42" stroke-width="6"/><rect x="346" y="212" width="38" height="50" fill="#5f4130" stroke="#3a2a20" stroke-width="4"/><rect x="312" y="176" width="28" height="26" fill="#ffd98a" stroke="#5a3f2c" stroke-width="4"/><rect x="392" y="176" width="28" height="26" fill="#ffd98a" stroke="#5a3f2c" stroke-width="4"/><circle cx="366" cy="168" r="13" fill="#f5c96b" stroke="#7a5a24" stroke-width="4"/>';
 if(on('victoryBanner'))s+='<rect x="446" y="78" width="6" height="76" fill="#3a2a20"/><path class="tw-banner" d="M452 82h62l-12 16 12 16h-62Z" fill="#6b4aa8" stroke="#f5c96b" stroke-width="5"/><path d="M470 94l6-10 6 10 6-10 6 10" fill="none" stroke="#f5c96b" stroke-width="4"/>';
 // temple
 s+='<rect x="470" y="176" width="120" height="86" fill="#d8c9a8" stroke="#453c42" stroke-width="6"/><path d="M454 178L530 128l76 50Z" fill="#7a6c8c" stroke="#453c42" stroke-width="6"/><rect x="512" y="104" width="36" height="30" fill="#c9b993" stroke="#453c42" stroke-width="5"/><path d="M504 106L530 84l26 22Z" fill="#594454" stroke="#453c42" stroke-width="5"/><rect x="516" y="216" width="28" height="46" fill="#54466a" stroke="#332a44" stroke-width="4"/><circle cx="530" cy="196" r="10" fill="#ffe08a" stroke="#7a5a24" stroke-width="4"/>';
 if(on('townBell'))s+='<g class="tw-bell"><path d="M518 126q12-22 24 0l4 6h-32Z" fill="#f5c96b" stroke="#7a5a24" stroke-width="3"/><circle cx="530" cy="132" r="3" fill="#7a5a24"/></g>';
 if(on('templeFlowers'))s+='<rect x="480" y="250" width="46" height="12" fill="#6b4630" stroke="#3d2a1d" stroke-width="3"/><rect x="534" y="250" width="46" height="12" fill="#6b4630" stroke="#3d2a1d" stroke-width="3"/><g fill="#4f8a4a"><circle cx="488" cy="246" r="6"/><circle cx="500" cy="244" r="6"/><circle cx="512" cy="246" r="6"/><circle cx="542" cy="246" r="6"/><circle cx="556" cy="244" r="6"/><circle cx="570" cy="246" r="6"/></g><g><circle cx="488" cy="240" r="5" fill="#e77b78"/><circle cx="500" cy="237" r="5" fill="#ffd76a"/><circle cx="512" cy="240" r="5" fill="#fff"/><circle cx="542" cy="240" r="5" fill="#b98ae8"/><circle cx="556" cy="237" r="5" fill="#e77b78"/><circle cx="570" cy="240" r="5" fill="#ffd76a"/></g>';
 // mill
 s+='<rect x="706" y="164" width="150" height="98" fill="#b58660" stroke="#453c42" stroke-width="6"/><path d="M690 166L781 114l91 52Z" fill="#5b4450" stroke="#453c42" stroke-width="6"/><rect x="790" y="212" width="32" height="50" fill="#5f4130" stroke="#3a2a20" stroke-width="4"/><rect x="736" y="188" width="26" height="24" fill="#ffd98a" stroke="#5a3f2c" stroke-width="4"/>';
 if(on('mill'))s+='<g class="tw-wheel"><circle cx="700" cy="250" r="36" fill="none" stroke="#6b4a2e" stroke-width="10"/><path d="M700 214v72M664 250h72M675 225l50 50M725 225l-50 50" stroke="#8a6238" stroke-width="6"/><circle cx="700" cy="250" r="9" fill="#3a2a20"/></g><circle cx="700" cy="250" r="5" fill="#c9a06a"/><path d="M862 252q8-14 18 0h-18zM880 254q7-11 15 0h-15zM872 258q5-9 12 0h-12z" fill="#e7d9b8" stroke="#8a6f4a" stroke-width="2"/>';
 // watch tower
 s+='<rect x="884" y="120" width="52" height="140" fill="#8a8794" stroke="#3a3540" stroke-width="6"/><path d="M880 120h60v-14h-12v8h-12v-8h-12v8h-12v-8h-12Z" fill="#6f6a76" stroke="#3a3540" stroke-width="4"/><rect x="900" y="170" width="20" height="28" fill="#ffd98a" stroke="#5a3f2c" stroke-width="4"/><rect x="900" y="226" width="20" height="34" fill="#4b3a2a" stroke="#2e211a" stroke-width="3"/>';
 // hill + sheepfold
 s+='<path d="M826 245Q886 198 960 212V245Z" fill="#5d7c4c"/>';
 if(on('sheepfold'))s+='<path d="M836 240v-26M860 232v-26M884 228v-26M908 228v-26M932 230v-26M836 222h96" stroke="#8a6238" stroke-width="5" fill="none"/><g><rect x="852" y="204" width="26" height="16" rx="8" fill="#f3ead2" stroke="#6b5a44" stroke-width="3"/><circle cx="879" cy="206" r="7" fill="#4b3a2a"/><path d="M856 220v8M870 220v8" stroke="#4b3a2a" stroke-width="4"/></g><g><rect x="902" y="210" width="24" height="15" rx="7" fill="#f3ead2" stroke="#6b5a44" stroke-width="3"/><circle cx="927" cy="212" r="6" fill="#4b3a2a"/><path d="M906 225v8M918 225v8" stroke="#4b3a2a" stroke-width="4"/></g>';
 // new market stall
 if(on('newStall'))s+='<rect x="438" y="284" width="74" height="34" fill="#a8794f" stroke="#4b3520" stroke-width="4"/><rect x="436" y="262" width="78" height="24" fill="#b5433d"/><rect x="446" y="262" width="12" height="24" fill="#f3ead2"/><rect x="470" y="262" width="12" height="24" fill="#f3ead2"/><rect x="494" y="262" width="12" height="24" fill="#f3ead2"/><path d="M430 262h90l-10 10h-70Z" fill="#8a2f2f"/><circle cx="456" cy="280" r="8" fill="#f5c96b"/><circle cx="474" cy="278" r="8" fill="#e0893a"/><circle cx="492" cy="281" r="7" fill="#9bffb0"/>';
 // barrow road lanterns
 if(on('barrowLanterns')){let g='';for(const x of [200,250,300]){g+='<rect x="'+(x-4)+'" y="296" width="8" height="52" fill="#3f2f35"/><circle class="tw-glow" cx="'+x+'" cy="288" r="24" fill="#ffe08a" opacity=".5"/><rect x="'+(x-9)+'" y="278" width="18" height="18" fill="#ffd76a" stroke="#7a5a24" stroke-width="3"/><path d="M'+(x-12)+' 278h24l-12-9Z" fill="#4b3a2a"/>'}s+='<g>'+g+'</g>'}
 // stream
 if(on('stream'))s+='<path d="M0 342Q240 330 480 344T960 336V360H0Z" fill="#3f7fae"/><path class="tw-flow" d="M0 350Q240 338 480 352T960 344" fill="none" stroke="#c9f2ff" stroke-width="5" stroke-dasharray="18 24"/><rect x="464" y="326" width="66" height="10" fill="#8a6238" stroke="#4d3520" stroke-width="3"/>';
 s+=pins;
 return '<svg viewBox="0 0 960 360" role="img" aria-label="Brackenridge, a town that grows with your deeds" shape-rendering="crispEdges" preserveAspectRatio="xMidYMid slice">'+s+'</svg>';
}
function renderTownScene(){const box=$('townScene');if(!box)return;box.innerHTML=townSceneSVG()+'<div class="scene-label">BRACKENRIDGE</div>'}
function renderTownChanges(){const box=$('townChanges');if(!box)return;const list=Object.keys(state.townChanges||{}).filter(id=>TOWN_FEATURES[id]);if(!list.length){box.innerHTML='<div class="panel"><h2>🏘 BRACKENRIDGE REMEMBERS</h2><p class="small">Finish town requests or big favors to change Brackenridge. Each one adds something you can see in the town scene above.</p></div>';return}box.innerHTML='<div class="panel"><h2>🏘 BRACKENRIDGE REMEMBERS</h2>'+list.map((id,i)=>{const f=TOWN_FEATURES[id],r=state.townChanges[id]||{};const kind=r.kind==='favor'?'big favor':r.kind==='bandit'?'story victory':'town request';return '<div class="town-change"><span class="pin">'+(i+1)+'</span><div><b>'+esc(f.text)+'</b><br><span class="small">Unlocked by '+kind+': '+esc(r.source||'your work')+(r.day?' · day '+r.day:'')+'</span></div></div>'}).join('')+'</div>'}
