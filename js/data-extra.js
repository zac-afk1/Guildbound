/* === Extra items, bosses and quests added after the base data === */
[['featherCap','Feather Cap','🧢','head','common',{agi:2},35],['greatHelm','Iron Greathelm','⛑','head','rare',{def:4},110],['ironBand','Iron Band','💍','accessory','common',{def:2},55],['swiftCharm','Swift Charm','🍀','accessory','uncommon',{agi:3},60],['sageRing','Sage Ring','🔮','accessory','rare',{int:3},75],
['brigandine','Brigandine','🦺','armor','uncommon',{def:3,str:1,tint:'#6b4a3a'},70],['mageRobe','Woven Robe','🥋','armor','uncommon',{def:2,int:2,tint:'#3f4f8f'},70],['rogueLeathers','Night Leathers','🧥','armor','uncommon',{def:2,agi:3,tint:'#35353f'},70],
['scarjawTooth','Scarjaw’s Tooth','🦷','accessory','epic',{str:3,agi:2},130],['bogPearl','Bog Pearl','🔮','accessory','epic',{int:4,def:1},140],['barrowCrown','Barrow Crown','👑','head','legendary',{str:3,int:4,def:2},260],['kingsPlate','King’s Plate','🧥','armor','legendary',{def:7,str:1,tint:'#c9a648'},300],['kingSeal','Royal Seal','🪙','material','epic',{},160],
...[['Warrior','Kingsblade','⚔','str'],['Thief','Kingsfang','🗡','agi'],['White Mage','Kingscrook','🪄','int'],['Black Mage','Kingsorb','🔮','int']].map(([cls,n,ic,k])=>['king'+cls,n,ic,'weapon','legendary',{cls,[k]:11,tint:'#ffd76a'},320])
].forEach(([id,name,icon,slot,rarity,stats,price])=>itemDB[id]={name,icon,slot,rarity,price,desc:slot==='material'?'A royal trophy. Sells well.':'Fine adventuring gear.',...stats});
Object.assign(bossDrops,{'Old Scarjaw':[['wolfPelt',1],['scarjawTooth',.35]],'Bog Mother':[['slimeGel',1],['bogPearl',.35]],'Barrow King':[['kingSeal',1],['barrowCrown',.25],['kingsPlate',.2],['king',.2]]});
[['cellar','Cellar Trouble','Something wet is loose in Marla’s cellar.','slime','🟢','well',0,14,4,20,20,['Cellar Slime','Blue Slime','Lesser Slime']],
['strays','Strays at the Farm','Lean wolves are circling the sheep pens.','wolf','🐺','forest',0,22,5,26,20,['Stray Wolf','Mangy Wolf']],
['turnips','The Turnip Heist','Goblins made off with a market cart.','goblin','👺','bridge',0,18,5,30,26,['Turnip Thief','Goblin Lookout']],
['watch','Midnight Watch','Lights are moving in the old graveyard.','wight','💀','dungeon',1,32,7,52,42,['Grave Stalker','Bone Guard']],
['alpha','The Alpha’s Den','Old Scarjaw leads the pack. Bring him down.','wolf','🐺','forest',1,40,7,58,46,['Old Scarjaw','Greyback','Fang']],
['bog','The Bog Mother','Something huge is breeding slimes in the marsh.','slime','🟢','well',2,60,8,85,68,['Bog Mother','Green Slime','Blue Slime']],
['barrow','Barrow Depths','Below the crypt, a king refuses to stay buried.','wight','💀','dungeon',3,80,11,120,100,['Barrow King','Bone Guard','Grave Stalker']]
].forEach(([id,name,desc,kind,emoji,bg,rank,hp,atk,xp,gold,names])=>quests.push({id,name,desc,kind,emoji,bg,rank,hp,atk,xp,gold,names,count:names.length,enemy:names[0],diff:['Easy','Moderate','Hard','Elite'][rank]}));
quests.sort((a,b)=>a.rank-b.rank);
