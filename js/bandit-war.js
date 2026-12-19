/* === The Bandit War story line and the Bandit King fight === */
/* === The Bandit War: Champion-rank story line === */
let storyTrack='main',banditPart=1,storySoloParty=null;
let kingStance='windup',kingPhase2=false,kingPlayerAttacked=false,kingParried=false;
const KING_HP=180;
const KING_INTENTS={windup:['⚠ BANDIT KING: HEAVY BLOW — DEFEND NOW!','intent king-slam','heavy'],riposte:['🛡 BANDIT KING: RIPOSTE — DO NOT ATTACK! GUARD OR WAIT.','intent king-riposte','attack'],opening:['🕊 BANDIT KING: OFF BALANCE — ATTACK NOW FOR BONUS DAMAGE!','intent king-opening','attack'],frenzy:['🔥 BANDIT KING: FRENZY — TWO STRIKES! DEFEND NOW!','intent king-frenzy','heavy']};
const KING_NEXT={windup:'RIPOSTE — do not attack. Guard or wait.',riposte:'OFF BALANCE — strike now!',opening:'HEAVY BLOW — defend now!',frenzy:'RIPOSTE — do not attack. Guard or wait.'};
function isKingFight(){return !!(activeQuest&&activeQuest.mode==='banditking'&&enemies[0]&&enemies[0].king)}
function kingSetIntent(){const foe=enemies[0];if(!foe)return;const d=KING_INTENTS[kingStance]||KING_INTENTS.windup,el=$('enemyIntent');if(el){el.className=d[1];el.textContent=d[0]}foe.intent=d[2]}
function kingTurn(guarded){
 const foe=enemies[0];if(!foe||foe.hp<=0){setBattleBusy(false);finish(true);return}
 const stance=kingStance,def=hero.def+gearBonus('def')+(state.armorBonus||0);
 const hit=(raw,gf,uf)=>{if(evading&&Math.random()<.55)return{miss:true,d:0};const d=guarded?Math.max(1,Math.ceil(raw*gf)-Math.floor(def*.08)):Math.max(3,raw-Math.floor(def*uf));return{miss:false,d}};
 let notes=[],total=0,next='windup';
 sndSfx('enemyHit');battleAnim('enemy-'+foe.id,'attack');battleProjectile('enemy-'+foe.id,'heroSprite','◆');
 if(stance==='windup'){
  const r=hit(30+Math.floor(Math.random()*6),.15,.6);total+=r.d;
  notes.push(r.miss?'The Bandit King brings his axe down in a HEAVY BLOW — you slip aside!':guarded?'The Bandit King brings his axe down in a HEAVY BLOW — you brace behind your guard and take only '+r.d+' damage!':'The Bandit King brings his axe down in a HEAVY BLOW — you did not guard, and take '+r.d+' damage!');
  next='riposte';
 }else if(stance==='frenzy'){
  let n=0;for(let i=0;i<2;i++){const r=hit(15+Math.floor(Math.random()*3),.16,.4);if(r.miss){notes.push('One of his strikes misses as you slip aside.')}else{total+=r.d;n++}}
  notes.unshift('The Bandit King lashes out in a FRENZY — '+(guarded?'you block most of both strikes and take ':'you take ')+total+' damage!');
  next='riposte';
 }else if(stance==='riposte'){
  if(kingPlayerAttacked){const r=hit(14+Math.floor(Math.random()*5),.2,.35);total+=r.d;notes.push('The Bandit King parries your blow and answers with a RIPOSTE for '+r.d+' damage! Do not attack into his guard.');next='windup'}
  else{const r=hit(8+Math.floor(Math.random()*3),.2,.4);total+=r.d;notes.push('The Bandit King’s riposte '+(guarded?'scrapes across your guard':'clips you')+' for '+r.d+' damage. He overreaches and stumbles — he is OFF BALANCE!');next='opening'}
 }else{
  const r=hit(6,.2,.4);total+=r.d;
  if(kingPlayerAttacked){notes.push('The Bandit King staggers and swings wildly for '+r.d+' damage.')}
  else{const healed=Math.min(18,foe.maxHp-foe.hp);if(healed>0)foe.hp+=healed;notes.push('You held back while he was open. The Bandit King catches his breath'+(healed?' and recovers '+healed+' HP':'')+'; a weak swing does '+r.d+' damage.')}
  next='windup';
 }
 setTimeout(()=>{
  if(total>0){hero.hp=Math.max(0,hero.hp-total);battleAnim('heroSprite','hit');sndSfx('hurt');battleEffect('-'+total,'damage','heroSprite')}else{battleEffect('MISS','shield','heroSprite')}
  if(!kingPhase2&&foe.hp>0&&foe.hp<=foe.maxHp*.5){kingPhase2=true;next=stance==='frenzy'?'riposte':'frenzy';notes.push('The Bandit King ROARS and tears off his cloak. He is ENRAGED — his attacks come faster now!');banner('ENRAGED!','#ff8a80');sndSfx('boss')}
  turn++;kingStance=next;kingPlayerAttacked=false;kingParried=false;evading=false;battleGuard=false;
  kingSetIntent();renderBattle();
  $('battleLog').textContent=notes.join(' ')+' Next: '+KING_NEXT[next];
  if(hero.hp<=0){setBattleBusy(false);finish(false);return}
  setBattleBusy(false);
 },640);
}
function banditMarkup(){return `<svg viewBox="0 0 100 110" aria-label="Full-body bandit raider" shape-rendering="crispEdges"><ellipse cx="50" cy="102" rx="32" ry="5" fill="#111827" opacity=".5"/><path d="M30 30 L50 14 L70 30 L66 50 L34 50Z" fill="#3b3340" stroke="#1d1a24" stroke-width="4"/><path d="M32 30 L68 30 L68 40 L32 40Z" fill="#b5433d"/><rect x="38" y="41" width="6" height="5" fill="#f3d36a"/><rect x="56" y="41" width="6" height="5" fill="#f3d36a"/><path d="M34 52 L66 52 L70 86 L58 86 L54 62 L46 62 L42 86 L30 86Z" fill="#6b4a3a" stroke="#2b2025" stroke-width="3"/><path d="M32 56 L16 72 L22 78 L40 64 M68 56 L86 50 L88 57 L70 66" fill="#3b3340" stroke="#1d1a24" stroke-width="4"/><path d="M86 48 L96 22 L92 50 L88 58Z" fill="#c9d2dc" stroke="#394454" stroke-width="3"/></svg>`}
function banditKingMarkup(){return `<svg viewBox="0 0 110 120" aria-label="Full-body Bandit King Vorst" shape-rendering="crispEdges"><ellipse cx="55" cy="112" rx="40" ry="6" fill="#111827" opacity=".55"/><path d="M28 44 L55 22 L82 44 L76 62 L34 62Z" fill="#d7a078" stroke="#2b2025" stroke-width="4"/><path d="M36 40 L44 43 L42 48 L36 46 M66 43 L74 40 L74 46 L66 48" fill="#241c1c"/><path d="M40 53 L70 53 L64 62 L46 62Z" fill="#3a2a24"/><path d="M50 33 L55 25 L60 33Z" fill="#241c1c"/><path d="M30 26 L36 8 L45 20 L55 4 L65 20 L74 8 L80 26Z" fill="#f5c96b" stroke="#7a5a24" stroke-width="4"/><circle cx="55" cy="17" r="3" fill="#b5433d"/><path d="M28 64 L84 64 L92 112 L66 112 L60 80 L48 80 L42 112 L18 112Z" fill="#8a2f2f" stroke="#3a1a1a" stroke-width="4"/><path d="M32 66 L94 78 L92 88 L28 78 M78 66 L100 62 L102 70 L84 80" fill="#6b3a2e" stroke="#2b1616" stroke-width="4"/><path d="M96 42 L106 24 L103 48 L116 58 L108 64 L96 54Z" fill="#c9d2dc" stroke="#394454" stroke-width="3"/><path d="M100 36 L106 14 L116 34 L112 46Z" fill="#b5433d" stroke="#4a2424" stroke-width="3"/></svg>`}
const partB1=[
 {bg:'town',t:[['N','Dusk settles over Brackenridge. You are crossing the market square when the town bell starts to clang — fast and hard, the alarm.'],['BR','Fire at the west stalls! Bandits at the gate! Red scarves in the torchlight — dozens of them! All hands to the square!'],['N','The market gate bursts open. Armed figures pour through the smoke, driving the watch back toward the fountain.'],['Y','Hold the fountain, Sergeant. I will break their front.']]},
 {bg:'market',t:[['N','Three raiders come at you through the smoke. One waves a blazing brand; the others swing blades at anything that moves.'],['O','Take the square! The King wants this town on its knees by morning!']]},
 {f:['Raiders in the Market','Bandit raiders with torches push into the square.','town',[['bandit','Bandit Raider',30,8],['bandit','Bandit Torchbearer',26,8],['bandit','Bandit Raider',30,8]]]},
 {bg:'market',t:[['N','The last torch drops and hisses out in the fountain. The raiders stumble back. At the edge of the smoke, a lean bandit in a red scarf is already climbing the wall.'],['Y','That one is getting away!'],['O','You think you have won? This was only the first knock! The King is coming, and I will be back with all of his host!'],['N','He rolls over the wall and is gone, his laugh hanging in the smoke. The watch puts out the fires. The gate holds — for tonight.'],['BR','They knew our patrol routes and they knew the bell would be slow. This was no wandering gang. There is a King behind them, and he means to come back.'],['Y','Then we find his road before he finds ours.']]}
];
const partB2=[
 {bg:'hall',t:[['N','Morning. The market still smells of smoke. Sergeant Bram spreads a torn map across the guild table.'],['BR','A carter saw red scarves on the west road at dawn. They are stopping every wagon and taking a “King’s toll”. That is where their reinforcements are gathering.'],['Y','Then we shut the toll down and find out where the rest are camped.']]},
 {bg:'road',t:[['N','Half a mile past the last farm, a barricade of carts blocks the west road. Bandits lounge behind it, counting coins into a helmet.'],['O','Toll is everything you carry. Or you can turn around and tell the King you were too scared to pay.'],['Y','The toll is closed. Permanently.'],['O','Ha! You are the one from the market! The King will pay well for your head. Too bad you will not live to collect it.']]},
 {f:['The West Road Barricade','Bandit cutthroats and archers guard the King’s toll.','forest',[['bandit','Bandit Cutthroat',30,9],['bandit','Bandit Archer',26,9],['bandit','Bandit Brute',40,9]]]},
 {bg:'road',t:[['N','The barricade breaks. A wounded bandit drops his bow and raises his hands.'],['N','“They are gathering at Raven’s Hollow,” he stammers. “Rook is bringing the whole host together. The King rides at the head of them.”'],['Y','Rook. The one who got away.'],['N','On the ridge above the road, a red scarf snaps in the wind. Rook watches for a moment, then spits and walks into the trees.'],['BR','That was him, all right. He is gathering reinforcements just like he promised. Next time, we hit them before they are ready.']]}
];
const partB3=[
 {bg:'hollow',t:[['N','Raven’s Hollow is a bowl of dark pines below the ridge. Cook fires glow between the trees, and the sound of forty rough voices drifts up through the branches.'],['BR','The whole host is camped in there. If they march on Brackenridge, the watch cannot hold them.'],['Y','They will not march. We break them here, tonight.']]},
 {bg:'hollow',t:[['N','You come down through the trees. The camp sees you too late. A figure in a red sash steps out of the largest tent, a curved blade loose in his hand.'],['O','The Champion of Brackenridge. I promised the King I would bring him your head. I keep my promises.'],['Y','Your promises are worth less than your tolls, Rook.'],['O','Then come and collect!']]},
 {f:['The Hollow Camp','Rook, the King’s Herald, and his picked bandits make their stand.','forest',[['bandit','Rook, the King’s Herald',64,11],['bandit','Bandit Brute',40,10],['bandit','Bandit Cutthroat',30,9],['bandit','Bandit Archer',26,9]]]},
 {bg:'hollow',t:[['N','Rook goes down hard in the cook fire’s glow. The rest of the camp breaks and scatters into the trees. The watch takes the wounded prisoner.'],['O','You think this ends here? The King is at the old quarry. He has been waiting for a worthy blade to cross his.'],['BR','Then we march on the quarry at first light.'],['O','He will not fight your whole guild, Champion. He will call for you. One on one. And if you are too cowardly to come alone, he burns Brackenridge to the ground.']]}
];
const partB4=[
 {bg:'quarry',t:[['N','Dawn at the old quarry. The bandit host lines the rim of the stone pit, spears up and silent. At the bottom, on a flat shelf of grey rock, a huge man in a red cloak waits with an axe across his shoulders.'],['V','So. The whole of Brackenridge sends its Champion. I am Vorst. I took this host out of nothing, and I will take your town with these two hands.'],['Y','Your raids end today, Vorst.'],['V','Then come down alone. No companions. No watch. One blade against one, and the winner’s folk live.'],['BR','This is madness. We can rush them together.'],['Y','No. Hold the ridge. This is mine.']]},
 {bg:'quarry',t:[['N','You walk out onto the stone. The King shrugs off his cloak and rolls his shoulders. His axe is as long as a farm cart’s shaft.'],['V','Watch me, Champion. When I wind up, you had better guard. When I set my feet to parry, do not be a fool and swing. And when I stumble, strike — or I will catch my breath and cut you down.'],['N','He is telling the truth. He has never met a blade he could not read, and he thinks you cannot read his.'],['Y','Let us find out.']]},
 {f:['The Bandit King','Single combat on the quarry floor. Read his stance before you act.','dungeon',[['banditking','Bandit King Vorst',KING_HP,13]]]},
 {bg:'quarry',t:()=>[['N','The Bandit King’s axe slips from his fingers and rings on the stone. He drops to one knee, then falls. The host along the rim goes silent.'],['V','...Good. A clean blow. No one has ever... read me before.'],['Y','Your war is over, Vorst.'],['N','You take up his blade from the stone. Along the rim, the bandits look at their fallen King, then at you. One by one they throw down their spears.'],['BR','It is done. Brackenridge will sleep easy tonight — and for many nights after.'],['N','They will call you the Bandit’s Bane. And high over the market gate, a new banner rises in the morning wind.']]}
];
const banditChapters={1:partB1,2:partB2,3:partB3,4:partB4};
const BANDIT_STEPS={1:{title:'Raiders at the Market',reward:{gold:100,xp:140,rep:10,give:'redbandScarf'}},2:{title:'The West Road Toll',reward:{gold:160,xp:220,rep:15,give:'banditCoat'}},3:{title:'The Hollow Camp',reward:{gold:240,xp:320,rep:20}},4:{title:'The Bandit King',reward:{gold:400,xp:500,rep:40,give:['crownsplitter','banditKingSignet']}}};
const crownsplitterByClass={Warrior:'crownsplitterW',Thief:'crownsplitterT','White Mage':'crownsplitterM','Black Mage':'crownsplitterB'};
function banditWarHTML(){
 if((state.rank||0)<4)return '<h2 style="margin-top:14px">⚔ THE BANDIT WAR</h2><div class="notice"><b>🔒 Locked</b><p class="small">Bandits are raiding the roads, led by a man they call the Bandit King. Reach Champion rank at the guild to unlock this story.</p></div>';
 let html='<h2 style="margin-top:14px">⚔ THE BANDIT WAR</h2><p class="small">Bandits raid Brackenridge. Follow their trail through four steps and end their King.</p>';
 if(state.bandit4)html+='<div class="notice"><span class="gold">✔ COMPLETE · The Bandit King is slain and Brackenridge is safe.</span></div>';
 for(const n of [1,2,3,4]){const st=BANDIT_STEPS[n],done=!!state['bandit'+n],open=n===1||!!state['bandit'+(n-1)];
  if(done)html+=`<div class="notice"><b>Step ${n} · ${st.title}</b> <span class="gold">✔ COMPLETE</span></div>`;
  else if(open)html+=`<div class="notice"><b>Step ${n} · ${st.title}</b><p class="small">${['','Red scarves raid the market at dusk. Repel them at the gate.','Bandits are taking a “King’s toll” on the west road. Shut it down.','The bandit host gathers at Raven’s Hollow. Break them before they march.','Single combat. You fight the Bandit King alone — no companions. Read his stance before you act.'][n]}</p><span class="small">Reward: ${st.reward.gold}G · ${st.reward.xp} XP · +${st.reward.rep} reputation${n===4?' · a unique weapon and ring':n===3?'':' · rare gear'}</span><br><button onclick="closeGuildMenu();startBandit(${n})">${n===4?'FACE THE BANDIT KING':'BEGIN STEP '+n} →</button></div>`;
  else html+=`<div class="notice"><b>Step ${n} · ${st.title}</b><p class="small">🔒 Finish step ${n-1} first.</p></div>`;
 }
 return html;
}
function startBandit(n){
 if(!hero||battleActive||(state.rank||0)<4||state['bandit'+n])return;
 if(n>1&&!state['bandit'+(n-1)])return;
 const go=()=>{hero.hp=hero.maxHp;hero.mp=hero.maxMp;party.forEach(m=>m.currentHp=m.hp);storyTrack='bandit';banditPart=n;step=line=0;state.failed=0;runStory()};
 if(n===4)go();else openPartySelection(go);
}
function retryStory(){if(storyTrack==='bandit')return startBandit(banditPart);return storyPart===5?startStory5():storyPart===4?startStory4():storyPart===3?startStory3():storyPart===2?startStory2():startStory()}
function banditDone(){
 const n=banditPart,st=BANDIT_STEPS[n]||{title:'The Bandit War',reward:{}},rw=st.reward||{};
 const pay=n===4?{total:0,text:''}:payParty(rw.gold||0);
 const net=Math.max(0,(rw.gold||0)-pay.total);
 state['bandit'+n]=1;state.failed=0;state.gold+=net;state.xp+=rw.xp||0;state.rep+=rw.rep||0;
 awardCompanionXP(Math.floor(rw.xp||0));
 const given=[];if(rw.give){(Array.isArray(rw.give)?rw.give:[rw.give]).forEach(g=>{const id=g==='crownsplitter'?(crownsplitterByClass[hero.cls]||'crownsplitterW'):g;if(itemDB[id]){addItem(id);given.push(itemDB[id].icon+' '+itemDB[id].name)}})}
 if(n===4){addTownChange('victoryBanner','bandit','The Bandit War');state.banditTitle=1}
 hero.hp=hero.maxHp;hero.mp=hero.maxMp;party.forEach(m=>m.currentHp=m.hp);
 let up='';while(state.xp>=state.level*30){state.xp-=state.level*30;state.skillPoints=(state.skillPoints??points())+1;state.level++;sndSfx('levelup');hero.maxHp+=4;hero.maxMp+=2;hero.str++;hero.def++;if(hero.cls.endsWith('Mage'))hero.int++;if(hero.cls==='Thief')hero.agi++;hero.hp=hero.maxHp;hero.mp=hero.maxMp;up+=' · LEVEL UP!'}
 report.push('Bandit War step '+n+' complete: '+st.title+'.');
 sndSfx('complete');render();setStoryScene('town');
 const tail=(pay.total?' · Party pay '+pay.total+'G':'')+up+(given.length?'<br><span class="gold">Reward: '+given.join(' · ')+'</span>':'');
 const msg=n===4?'The Bandit King is slain. His host breaks and scatters, and Brackenridge is safe. They will call you the Bandit’s Bane. +400 gold · +500 XP · +40 reputation'+tail+'<br><span class="gold">A guild banner now flies over the gate. See it on the Town screen.</span>':(n===1?'The raiders are driven from the market. Rook escapes, vowing to return with the King’s host. +'+net+' gold · +'+(rw.xp||0)+' XP · +'+(rw.rep||0)+' reputation'+tail:n===2?'The King’s toll is broken, and you learn the host gathers at Raven’s Hollow. +'+net+' gold · +'+(rw.xp||0)+' XP · +'+(rw.rep||0)+' reputation'+tail:'Rook and his picked bandits are beaten. The trail leads to the old quarry — and to the Bandit King himself. +'+net+' gold · +'+(rw.xp||0)+' XP · +'+(rw.rep||0)+' reputation'+tail);
 talkScreen('🏆 Bandit War · '+st.title,msg,[['RETURN TO THE GUILD',home]]);
}
