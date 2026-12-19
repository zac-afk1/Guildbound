/* === Core setup: helpers, calling data, quest data and shared game state === */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const classes={
 Warrior:{hp:34,mp:5,str:8,def:7,agi:5,int:3,weapon:"Iron sword",sprite:"🛡️"},
 Thief:{hp:27,mp:7,str:7,def:4,agi:9,int:4,weapon:"Dagger",sprite:"🗡️"},
 "White Mage":{hp:25,mp:13,str:3,def:4,agi:5,int:9,weapon:"Oak staff",sprite:"✚"},
 "Black Mage":{hp:23,mp:14,str:3,def:3,agi:6,int:10,weapon:"Apprentice rod",sprite:"🔮"}
};
const quests=[
 {id:"wolves",name:"Wolves on the East Road",desc:"Caravans have reported wolves stalking the road.",enemy:"Dire Wolf",emoji:"🐺",hp:19,atk:5,xp:22,gold:18,diff:"Easy",rank:0},
 {id:"slimes",name:"A Slippery Problem",desc:"Clear the old well of a cluster of strange slimes.",enemy:"Green Slime",emoji:"🟢",hp:25,atk:4,xp:28,gold:22,diff:"Easy",rank:0},
 {id:"goblins",name:"Goblin Tollkeepers",desc:"A goblin band has claimed the northern bridge.",enemy:"Goblin Chief",emoji:"👺",hp:39,atk:7,xp:48,gold:38,diff:"Moderate",rank:1},
 {id:"crypt",name:"The Silent Crypt",desc:"Something has disturbed the barrow beyond the mill.",enemy:"Crypt Wight",emoji:"💀",hp:57,atk:9,xp:75,gold:60,diff:"Hard",rank:2}
];
const TOWN_QUESTS=[
 {id:"tq_ditch",town:1,name:"Slimes in the Mill Ditch",client:"Farmer Odell",icon:"🌾",desc:"Slimes have choked the mill ditch and flooded the lower fields. Clear them before the harvest rots.",enemy:"Ditch Slime",names:["Ditch Slime","Mud Slime","Reed Slime"],kind:"slime",emoji:"🟢",bg:"well",hp:34,atk:6,count:3,xp:60,gold:50,rep:8,diff:"Tough",reqText:"",ready:()=>true,change:"stream"},
 {id:"tq_mill",town:2,name:"Raiders at the Old Mill",client:"Marla, General Store",icon:"🌻",desc:"Goblins have taken the old mill and are stealing every grain cart on the river road. Drive them out and the mill can grind again.",enemy:"Mill Raider",names:["Mill Raider","Grain Thief","Goblin Bruiser"],kind:"goblin",emoji:"👺",bg:"bridge",hp:48,atk:8,count:3,xp:90,gold:72,rep:10,diff:"Hard",reqText:"Reach Apprentice rank",ready:()=>state.rank>=1,change:"mill"},
 {id:"tq_barrow",town:2,name:"The Barrow Road",client:"Pip, Town Crier",icon:"👣",desc:"The dead walk the barrow road at night. No pilgrim or trader will use it while they do. Put them back to rest.",enemy:"Barrow Wight",names:["Barrow Wight","Bone Stalker","Grave Shade"],kind:"wight",emoji:"💀",bg:"dungeon",hp:62,atk:9,count:3,xp:120,gold:95,rep:12,diff:"Hard",reqText:"Reach 25 reputation",ready:()=>state.rep>=25,change:"barrowLanterns"},
 {id:"tq_warehouse",town:3,name:"The Storehouse Gang",client:"Sergeant Bram, Town Watch",icon:"🛡",desc:"A goblin gang is holed up in the old river storehouse, robbing market stalls after dark. Sergeant Bram needs them gone for good.",enemy:"Storehouse Thug",names:["Storehouse Thug","Goblin Lookout","Goblin Cutter"],kind:"goblin",emoji:"👺",bg:"dungeon",hp:56,atk:9,count:3,xp:105,gold:88,rep:12,diff:"Hard",reqText:"Town prosperity 5",ready:()=>state.town>=5,change:"newStall"},
 {id:"tq_sheepfold",town:4,name:"Wolves at the Sheepfold",client:"Old Hobb, Innkeeper",icon:"🐺",desc:"Grey wolves have come down from the hills and are raiding the sheepfolds outside the walls. Every lost flock is meat the town will not have this winter.",enemy:"Hill Wolf",names:["Hill Wolf","Grey Alpha","Frost Fang"],kind:"wolf",emoji:"🐺",bg:"forest",hp:70,atk:10,count:3,xp:150,gold:120,rep:15,diff:"Very Hard",reqText:"Town prosperity 10",ready:()=>state.town>=10,change:"sheepfold"}
];
const findQuest=id=>quests.find(q=>q.id===id)||TOWN_QUESTS.find(q=>q.id===id);
let hero=null,selectedClass=null,enemy=null,enemies=[],party=[],activeQuest=null,turn=0,won=false,report=[],selectedEnemyId=null;
let partyTactics={},protectActive=false,evading=false,battleActive=false,battleBusy=false,battleGuard=false;
let state={statFix:1,guildmaster:'rowena',gold:20,xp:0,level:1,skillPoints:1,rank:0,rep:0,completed:0,town:0,weaponBonus:0,armorBonus:0,favors:{},favorDone:{},favorThanks:{}};
