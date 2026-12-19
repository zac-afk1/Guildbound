/* === Night Watch at the walls === */
/* === Night Watch at the walls: repeatable wave defense at 10+ town prosperity === */
const NIGHT_WAVES=[
 {foes:[['Bandit Scout','bandit',28,6],['Bandit Raider','bandit',32,7]]},
 {foes:[['Bandit Raider','bandit',32,7],['Bandit Raider','bandit',32,7],['Bandit Cutthroat','bandit',26,8]]},
 {foes:[['Bandit Brute','bandit',46,9],['Bandit Archer','bandit',26,8],['Bandit Archer','bandit',26,8]]},
 {foes:[['Raid Captain','bandit',62,11],['Bandit Brute','bandit',40,9],['Bandit Cutthroat','bandit',28,8]]}
];
const NIGHT_WATCH_TOTAL=4;
let nightWatchWave=1;
function nightWatchState(){state.nightWatch=state.nightWatch&&typeof state.nightWatch==='object'?state.nightWatch:{wins:0,best:0};state.nightWatch.wins=Number(state.nightWatch.wins)||0;state.nightWatch.best=Number(state.nightWatch.best)||0;return state.nightWatch}
function nightWatchBonuses(){return [{n:3,on:townHas(3),name:'Repaired well',text:'Restores 25% HP and 4 MP to the party at the start of each new wave.'},{n:6,on:townHas(6),name:'New temple roof',text:'The temple’s blessing guards your first blow in every wave.'},{n:10,on:townHas(10),name:'Lantern-lit streets',text:'The watch lights the raiders: you and your companions deal +20% damage.'}]}
function nightWatchDamage(d){return activeQuest&&activeQuest.mode==='nightwatch'&&townHas(10)?Math.ceil(d*1.2):d}
function nightWatchBody(){
 const unlocked=townHas(10),nw=nightWatchState();
 const works=nightWatchBonuses().map(b=>`<div class="town-project ${b.on?'done':''}"><b>${b.on?'✔ ':'◻ '}${b.name}</b> <span class="small">${b.on?b.text:'Not built yet. Needs '+b.n+' prosperity.'}</span></div>`).join('');
 if(!unlocked)return `<p class="small">🔒 Unlocks at town prosperity 10. You have ${state.town}.</p><p class="small">Hold the walls against four waves of raiders. Your town works will fight beside you.</p>`;
 return `<p>Raiders test the walls after dark. Hold four waves in a row without leaving the field. Between waves you catch your breath — and the town works you built help you.</p><div class="town-projects">${works}</div><p class="small">Reward per win: 90G · 120 XP · +6 reputation${nw.wins?'':' · +1 town prosperity on your first win'}</p><p class="small gold">Wins: ${nw.wins}${nw.best?' · Best: wave '+nw.best:''} · Repeatable</p><button style="width:100%;margin-top:6px" onclick="startNightWatch()">🌙 TAKE THE NIGHT WATCH</button>`;
}
function renderTownWatch(){const box=$('townWatchPanel');if(!box)return;box.innerHTML='<div class="panel"><h2>🌙 NIGHT WATCH AT THE WALLS</h2>'+nightWatchBody()+'</div>'}
function startNightWatch(){if(!hero||battleActive)return;if(!townHas(10))return;nightWatchState();sndSfx('quest');openPartySelection(()=>launchNightWatch())}
function launchNightWatch(){
 if(!hero||battleActive||!townHas(10))return;nightWatchState();
 activeQuest={id:'nightwatch',mode:'nightwatch',name:'Night Watch at the Walls',desc:'Hold the walls through four waves of raiders.',bg:'walls',diff:'Night Watch',rank:0,gold:90,xp:120,rep:6,town:0};
 battleActive=true;battleBusy=false;battleGuard=false;protectActive=false;evading=false;enemy=null;selectedEnemyId=null;nightWatchWave=1;
 spawnNightWatchWave();battleGuard=false;
 openBattle();applyNightWatchStartBonuses();renderBattle();banner('WAVE 1 / '+NIGHT_WATCH_TOTAL,'#ffd76c');
}
function spawnNightWatchWave(){const wave=NIGHT_WAVES[nightWatchWave-1]||NIGHT_WAVES[0],lvl=state.level||1,hs=1+Math.max(0,lvl-4)*.08,ab=Math.floor(Math.max(0,lvl-4)*.5);enemies=wave.foes.map(([name,kind,hp,atk],i)=>{const h=Math.ceil(hp*hs);return{id:'foe'+i,name,kind,hp:h,maxHp:h,atk:atk+ab,intent:'attack',alive:true}});enemy=enemies[0];selectedEnemyId='foe0';turn=1;battleGuard=false;evading=false;protectActive=false}
function applyNightWatchStartBonuses(){const notes=['Wave '+nightWatchWave+' of '+NIGHT_WATCH_TOTAL+'.'];$('battleDifficulty').textContent='NIGHT WATCH · WAVE '+nightWatchWave+'/'+NIGHT_WATCH_TOTAL;if(townHas(6)){battleGuard=true;notes.push('Temple blessing: your first blow this wave is guarded.')}if(townHas(3)&&nightWatchWave>1){const h=Math.ceil(hero.maxHp*.25),m=Math.min(4,hero.maxMp-hero.mp);hero.hp=Math.min(hero.maxHp,hero.hp+h);if(m>0)hero.mp+=m;party.forEach(p=>{if(p.currentHp>0)p.currentHp=Math.min(p.hp,p.currentHp+Math.ceil(p.hp*.25))});battleEffect('+'+h,'heal','heroSprite');notes.push('The repaired well: fresh water restores '+h+' HP'+(m>0?' and '+m+' MP':'')+'.')}if(townHas(10))notes.push('Lantern light: +20% damage from you and your companions.');$('battleLog').textContent=notes.join(' ')}
function nightWatchFinish(victory){
 if(!victory){activeQuest.mode='nightwatchLost';return finish(false)}
 if(nightWatchWave<NIGHT_WATCH_TOTAL){nightWatchWave++;setBattleBusy(true);sndSfx('confirm');banner('WAVE CLEARED!','#9bffb0');$('battleLog').textContent='Wave '+(nightWatchWave-1)+' cleared! The next wave is climbing toward the walls...';setTimeout(()=>{if(!battleActive)return;spawnNightWatchWave();applyNightWatchStartBonuses();buildSprites();chooseEnemyIntent();renderBattle();setBattleBusy(false);banner('WAVE '+nightWatchWave+' / '+NIGHT_WATCH_TOTAL,'#ffd76c')},1300);return}
 battleActive=false;evading=false;won=true;battleBusy=false;battleGuard=false;protectActive=false;selectedEnemyId=null;passDay();
 const nw=nightWatchState(),firstWin=!nw.wins;nw.wins++;nw.best=Math.max(nw.best,NIGHT_WATCH_TOTAL);
 let g=activeQuest.gold,x=activeQuest.xp,pay=payParty(g),share=pay.total;g-=share;state.gold+=g;state.xp+=x;state.rep+=activeQuest.rep;if(firstWin)state.town+=1;state.completed++;sndSfx('item');
 const companionLevelNotices=awardCompanionXP(Math.floor(x*(1+(state.facilities?.training||0)*.1)));
 hero.hp=Math.min(hero.maxHp,hero.hp+Math.ceil(hero.maxHp*.2));hero.mp=Math.min(hero.maxMp,hero.mp+2);party.forEach(m=>m.currentHp=Math.min(m.hp,m.currentHp+Math.ceil(m.hp*(.25+(state.facilities?.infirmary||0)*.1))));
 const helped=nightWatchBonuses().filter(b=>b.on).map(b=>b.name);
 let msg=`All four waves break against the walls. Brackenridge holds!<p class="gold">+${g} gold · +${x} XP · +${activeQuest.rep} reputation${firstWin?' · +1 town prosperity':''}</p>${firstWin?'<p class="gold">The town sleeps easier. Town prosperity is now '+state.town+'.</p>':''}<p class="small">Night Watch wins: ${nw.wins}. ${helped.length?'Town works that helped: '+helped.join(', ')+'.':'The town has no works to aid the watch yet.'}</p>`;
 while(state.xp>=state.level*30){state.xp-=state.level*30;state.skillPoints=Math.max(0,Number(state.skillPoints)||0)+1;state.level++;sndSfx('levelup');hero.maxHp+=4;hero.maxMp+=2;hero.str++;hero.def++;if(hero.cls.endsWith('Mage'))hero.int++;if(hero.cls==='Thief')hero.agi++;hero.hp=hero.maxHp;hero.mp=hero.maxMp;msg+=`<p class="green">LEVEL UP! You are now level ${state.level}.</p>`}
 if(promote())msg+=`<p class="gold">GUILD PROMOTION! You are now ${ranks[state.rank]} rank.</p>`;
 if(companionLevelNotices.length)msg+='<p class="gold">'+companionLevelNotices.join('<br>')+'</p>';
 if(share)msg+=`<p class="small">Party pay: ${pay.text}. You keep ${g}G.</p>`;
 report.push('Night Watch held: all four waves defeated (+'+g+'G, +'+x+' XP'+(firstWin?', town prosperity +1':'')+').');
 $('resultTitle').textContent='VICTORY!';$('resultSprite').textContent='🌙';$('resultText').innerHTML=msg;show('result');sndFanfare('victory');render();
}
