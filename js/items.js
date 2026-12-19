/* === Items, loot tables, inventory and equipment === */
const itemDB={
 ironSword:{cls:'Warrior',name:'Iron Sword',icon:'⚔️',slot:'weapon',rarity:'common',desc:'A dependable guild-issue blade.',str:2,def:0,price:18},
 dagger:{cls:'Thief',name:'Adventurer Dagger',icon:'🗡️',slot:'weapon',rarity:'common',desc:'Light, quick, and easy to handle.',str:1,agi:1,price:14},
 oakStaff:{cls:'White Mage',name:'Oak Staff',icon:'🪄',slot:'weapon',rarity:'common',desc:'A focus for modest spellwork.',int:2,price:18},
 noviceRod:{cls:'Black Mage',name:'Novice Rod',icon:'🔮',slot:'weapon',rarity:'common',desc:'A simple wand for a new mage.',int:2,price:18},
 travelerTunic:{name:'Traveler Tunic',icon:'🥋',slot:'armor',rarity:'common',desc:'Better than traveling in rags.',def:1,price:12},
 leatherVest:{tint:'#765036',name:'Reinforced Leather',icon:'🦺',slot:'armor',rarity:'uncommon',desc:'Sturdy leather with extra stitching.',def:3,price:35},
 ironHelm:{name:'Iron Cap',icon:'⛑️',slot:'head',rarity:'uncommon',desc:'A little extra protection for the head.',def:1,price:24},
 luckyCharm:{name:'Lucky Charm',icon:'🍀',slot:'accessory',rarity:'rare',desc:'A curious charm said to turn fortune.',agi:1,int:1,price:50},
 healthPotion:{name:'Health Potion',icon:'🧪',slot:'consumable',rarity:'common',desc:'Restores 18 HP.',heal:18,price:10},
 steelSword:{name:'Steel Sword',icon:'⚔️',slot:'weapon',cls:'Warrior',rarity:'rare',desc:'Heavy, keen steel.',str:5,price:90},
  shadowDagger:{name:'Shadow Dagger',icon:'🗡️',slot:'weapon',cls:'Thief',rarity:'rare',desc:'It barely catches the light.',str:3,agi:3,price:90},
  blessedStaff:{name:'Blessed Staff',icon:'🪄',slot:'weapon',cls:'White Mage',rarity:'rare',desc:'Warm to the touch.',int:5,price:90},
  emberRod:{name:'Ember Rod',icon:'🔥',slot:'weapon',cls:'Black Mage',rarity:'rare',desc:'Still smoulders.',int:5,price:90},
  manaPotion:{name:'Mana Tonic',icon:'💧',slot:'consumable',rarity:'common',desc:'Restores 8 MP.',mana:8,price:12},
  redbandScarf:{name:'Redband Scarf',icon:'🧣',slot:'accessory',rarity:'rare',desc:'Taken from the raiders at the market gate. It still smells of smoke.',agi:2,str:1,price:120},
  banditCoat:{name:'Bandit Captain’s Coat',icon:'🧥',slot:'armor',rarity:'rare',desc:'A heavy red-trimmed coat. It turns a blade well.',def:4,agi:2,tint:'#7a2f2f',price:160},
  crownsplitterW:{name:'Crownsplitter',icon:'⚔️',slot:'weapon',cls:'Warrior',rarity:'epic',desc:'The Bandit King’s own blade, reforged for your hand.',str:9,tint:'#e0a15a',price:320},
  crownsplitterT:{name:'Crownsplitter',icon:'🗡️',slot:'weapon',cls:'Thief',rarity:'epic',desc:'The Bandit King’s own blade, reforged for your hand.',str:5,agi:5,tint:'#e0a15a',price:320},
  crownsplitterM:{name:'Crownsplitter',icon:'🪄',slot:'weapon',cls:'White Mage',rarity:'epic',desc:'The Bandit King’s weapon, remade as a staff for your hand.',int:9,tint:'#e0a15a',price:320},
  crownsplitterB:{name:'Crownsplitter',icon:'🔮',slot:'weapon',cls:'Black Mage',rarity:'epic',desc:'The Bandit King’s weapon, remade as a rod for your hand.',int:9,tint:'#e0a15a',price:320},
  banditKingSignet:{name:'Bandit King’s Signet',icon:'💍',slot:'accessory',rarity:'epic',desc:'A heavy gold ring cut with a crude crown.',str:2,def:2,agi:1,int:2,price:260}
};
[['wolfPelt','Wolf Pelt','🐺','material','common',{},6],['slimeGel','Slime Gel','🫙','material','common',{},5],['goblinCoin','Goblin Coin','🪙','material','common',{},9],['boneShard','Bone Shard','🦴','material','uncommon',{},14],
['wolfhideCoat','Wolfhide Coat','🧥','armor','uncommon',{def:2,agi:1,tint:'#7d848c'},50],['chainShirt','Chain Shirt','⛓️','armor','rare',{def:5,tint:'#8f9aab'},120],['wightMail','Wight Mail','🛡️','armor','epic',{def:4,int:3,tint:'#4d4a66'},160],
['scoutHood','Scout Hood','🧢','head','uncommon',{def:1,agi:2},45],['snagtoothCap','Snagtooth’s Cap','👒','head','rare',{def:2,str:2},80],['sageCirclet','Sage Circlet','👑','head','rare',{def:1,int:3},90],
['wolfFang','Wolf Fang Charm','🦷','accessory','uncommon',{str:2},40],['gelRing','Gel Ring','💍','accessory','uncommon',{def:1,int:1},40],['graveRing','Grave Ring','💀','accessory','epic',{str:2,int:3},130],
['warAxe','War Axe','🪓','weapon','epic',{cls:'Warrior',str:8,tint:'#e0a15a'},180],['venomFang','Venom Fang','🗡️','weapon','epic',{cls:'Thief',str:5,agi:4,tint:'#7ee08a'},180],['moonStaff','Moon Staff','🌙','weapon','epic',{cls:'White Mage',int:8,tint:'#cfe4ff'},180],['stormRod','Storm Rod','⚡','weapon','epic',{cls:'Black Mage',int:8,tint:'#6fd6ff'},180]
].forEach(([id,name,icon,slot,rarity,stats,price])=>itemDB[id]={name,icon,slot,rarity,price,desc:slot==='material'?'A monster trophy. Sells at the store.':'Fine adventuring gear.',...stats});
const epicWeapon={Warrior:'warAxe',Thief:'venomFang','White Mage':'moonStaff','Black Mage':'stormRod'};
const dropTable={wolf:[['wolfPelt',.6],['wolfFang',.08],['wolfhideCoat',.06],['healthPotion',.15]],slime:[['slimeGel',.6],['manaPotion',.2],['gelRing',.08]],goblin:[['goblinCoin',.5],['healthPotion',.15],['scoutHood',.08],['ironHelm',.07],['leatherVest',.07]],wight:[['boneShard',.6],['sageCirclet',.1],['graveRing',.06],['manaPotion',.2]]};
const bossDrops={'Snagtooth':[['snagtoothCap',1],['goblinCoin',1]],'Goblin Chief':[['goblinCoin',1],['chainShirt',.25],['weapon',.08]],'Crypt Wight':[['boneShard',1],['wightMail',.15],['weapon',.15]],'Hollow Ring-Bearer':[['boneShard',1],['graveRing',.15],['wightMail',.15]],'Toll Captain Ives':[['goblinCoin',2],['chainShirt',.2]],'Quartermaster Aldous Vane':[['goblinCoin',3],['chainShirt',.25],['wightMail',.15]],'The Crownbearer':[['goblinCoin',4],['graveRing',.2],['wightMail',.2]]};
function rollDrops(){let got=[];enemies.forEach(e=>(bossDrops[e.name]||dropTable[e.kind]||[]).forEach(([id,p])=>{if(Math.random()<p){if(id==='weapon')id=epicWeapon[hero.cls];if(id==='king')id='king'+hero.cls;addItem(id);got.push(itemDB[id].icon+' '+itemDB[id].name)}}));if(got.length)report.push('Loot: '+got.join(', '));return got}
let inventory=[],equipped={weapon:null,armor:null,head:null,accessory:null};
function addItem(id,qty=1){if(!itemDB[id])return;let found=inventory.find(x=>x.id===id);if(found)found.qty+=qty;else inventory.push({id,qty})}
function gearBonus(key){let bonus=Object.values(equipped).reduce((n,id)=>n+(id&&itemDB[id][key]?itemDB[id][key]:0),0);bonus+=['weapon','armor'].reduce((n,slot)=>{let id=equipped[slot],it=itemDB[id];if(!it)return n;let main=it.slot==='armor'?'def':it.int?'int':(it.agi||0)>(it.str||0)?'agi':'str';return n+(main===key?(state.forge?.[id]||0)*(slot==='weapon'?2:1):0)},0);if(hero&&TREE[hero.cls])bonus+=TREE[hero.cls].p.reduce((n,p)=>n+(p[2]===key?p[3]*rankOf(p[0]):0),0);return bonus}
function equipItem(id){let item=itemDB[id];if(!item||!['weapon','armor','head','accessory'].includes(item.slot))return;if(item.cls&&item.cls!==hero.cls){report.push(item.name+' is for '+(item.cls==='Thief'?'Thieves':item.cls+'s')+' only.');render();return;}let stack=inventory.find(x=>x.id===id);if(!stack)return;let old=equipped[item.slot];if(old)addItem(old);equipped[item.slot]=id;stack.qty--;if(stack.qty<=0)inventory=inventory.filter(x=>x.qty>0);sndSfx('confirm');render()}
function useItem(id){let item=itemDB[id],stack=inventory.find(x=>x.id===id);if(!item||!stack||item.slot!=='consumable')return;let changed=false;if(item.heal&&hero.hp<hero.maxHp){hero.hp=Math.min(hero.maxHp,hero.hp+item.heal);changed=true}if(item.mana&&hero.mp<hero.maxMp){hero.mp=Math.min(hero.maxMp,hero.mp+item.mana);changed=true}if(changed){sndSfx(item.heal?'heal':'item');stack.qty--;if(stack.qty<=0)inventory=inventory.filter(x=>x.qty>0);report.push('Used '+item.name+'.');render()}else alert('You do not need that right now.')}
