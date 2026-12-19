/* === Character, armor and companion art === */
/* === Character & armor art v3: richer class silhouettes, layered armor and readable gear === */
function guildboundCharacterArt({name='Adventurer',cls='Warrior',level=1,armorId='travelerTunic',headId=null,weaponId='ironSword',color=null,skin=null,hair=null,outfitColor=null,companion=false,afro=false}){
 const palettes={
  Warrior:{cloth:'#9b4938',dark:'#472a2a',trim:'#edc66e',skin:'#d7a078',hair:'#68402d',glow:'#ffbd65'},
  Thief:{cloth:'#376b50',dark:'#1b342d',trim:'#b6d49a',skin:'#e0ad83',hair:'#3b2925',glow:'#78e59a'},
  'White Mage':{cloth:'#eee6d1',dark:'#b8ad98',trim:'#e9c96d',skin:'#e9bd9a',hair:'#956247',glow:'#fff0a5'},
  'Black Mage':{cloth:'#57477f',dark:'#28213f',trim:'#d0a2ff',skin:'#bd8867',hair:'#29213a',glow:'#bd8bff'}
 };
 const basePalette=palettes[cls]||palettes.Warrior;
 const p={...basePalette,skin:skin||basePalette.skin,hair:hair||basePalette.hair,cloth:outfitColor||basePalette.cloth};
 const armor=itemDB?.[armorId]||{}, helm=itemDB?.[headId]||{}, weapon=itemDB?.[weaponId]||{};
 const gear={
  travelerTunic:['#8d5742','#57372f','#b58a61','#e4bd70'], leatherVest:['#87583b','#493126','#c08b55','#f0c27a'],
  wolfhideCoat:['#727c86','#3d4650','#c2cbd1','#e5edf0'], brigandine:['#77503d','#382b2b','#c5b18e','#f0ce78'],
  chainShirt:['#718296','#354252','#d5dfeb','#f2d58a'], mageRobe:[cls==='White Mage'?'#eee6d1':'#62518d',cls==='White Mage'?'#b9ad98':'#302746','#c8b9dc',cls==='White Mage'?'#f0d27a':'#d3a6ff'],
  rogueLeathers:['#3d674d','#1d342d','#839b7a','#d2e0a8'], wightMail:['#5a5874','#29283e','#b5b3d1','#d5a7ff'],
  kingsPlate:['#a33c43','#4d202b','#f0d07b','#fff0b8']
 };
 let [main,dark,metal,trim]=gear[armorId]||[p.cloth,p.dark,'#9d927f',p.trim];
 if(armorId==='travelerTunic'&&outfitColor)main=outfitColor;
 if(armor.tint)main=armor.tint;
 const helmColor={ironHelm:'#aab7c5',featherCap:'#5b985b',scoutHood:'#315c43',snagtoothCap:'#9a7045',sageCirclet:'#e8cb73',greatHelm:'#9aa9ba',barrowCrown:'#e8c86f'}[headId]||p.hair;
 const weaponColor=weapon.tint||({ironSword:'#d4e0eb',steelSword:'#f0f4f7',kingWarrior:'#f4d47d',warAxe:'#c9a06a',dagger:'#d4e0eb',shadowDagger:'#a99bd4',venomFang:'#78e49a',kingThief:'#f4d47d',oakStaff:'#936943',blessedStaff:'#e9cc78',moonStaff:'#d5e6ff',noviceRod:'#a995d2',emberRod:'#e58b4b',stormRod:'#7ce4ff'}[weaponId]||'#d4e0eb');
 const R=(x,y,w,h,c,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${extra}/>`;
 const P=(d,fill,stroke='#202638',sw=3)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="miter"/>`;
 let s=`<ellipse cx="80" cy="191" rx="46" ry="7" fill="#080d18" opacity=".58"/>`;
 if(['epic','legendary'].includes(armor.rarity)||['epic','legendary'].includes(weapon.rarity)) s+=`<ellipse class="character-aura" cx="80" cy="108" rx="61" ry="79" fill="none" stroke="${p.glow}" stroke-width="3" stroke-dasharray="4 7" opacity=".5"/>`;
 // Distinct back silhouettes: cloak, split coat tails and class-specific hems.
 if(cls==='Warrior') s+=P('M49 66 L34 78 L39 143 L55 164 L69 143 L91 143 L105 164 L121 143 L126 78 L109 66 L99 83 L61 83Z',dark);
 else if(cls==='Thief') s+=P('M51 67 L34 78 L29 145 L47 157 L66 139 L94 139 L113 157 L131 145 L126 78 L109 67 L98 87 L62 87Z',dark);
 else s+=P('M51 66 L34 82 L24 178 L48 188 L80 170 L112 188 L136 178 L126 82 L109 66 L97 85 L63 85Z',dark);
 // Legs: class silhouettes, articulated greaves and boots.
 s+=R(53,137,23,39,'#594236')+R(84,137,23,39,'#594236')+R(49,168,28,15,'#30303b')+R(83,168,29,15,'#30303b')+R(45,180,35,9,'#191f2c')+R(80,180,38,9,'#191f2c');
 s+=R(51,169,25,4,metal)+R(85,169,25,4,metal)+R(50,179,28,3,trim)+R(84,179,30,3,trim);
 // Body silhouette, shoulder/arm shape and class-specific cut.
 if(cls==='Warrior'){
  s+=P('M47 66 L64 56 L96 56 L113 66 L123 119 L108 145 L52 145 L37 119Z',main);
  s+=P('M45 68 L61 61 L69 82 L56 103 L39 96Z',metal)+P('M115 68 L99 61 L91 82 L104 103 L121 96Z',metal);
  s+=R(65,62,30,7,metal)+R(77,70,7,67,dark)+R(56,83,48,5,trim)+R(56,108,48,5,trim);
 }else if(cls==='Thief'){
  s+=P('M52 66 L68 58 L92 58 L108 66 L113 125 L100 143 L60 143 L47 125Z',main);
  s+=P('M48 68 L34 82 L40 121 L55 113 L61 82Z',dark)+P('M112 68 L126 82 L120 121 L105 113 L99 82Z',main);
  s+=P('M54 75 L106 75 L96 92 L64 92Z',dark,'none',0)+R(76,76,8,60,trim)+R(55,106,50,5,dark)+R(58,114,44,5,metal);
 }else{
  s+=P('M51 65 L68 56 L92 56 L109 65 L120 117 L139 179 L21 179 L40 117Z',main);
  s+=P('M69 62 L80 78 L91 62 L99 177 L61 177Z',dark,'none',0)+R(76,69,8,106,trim)+R(45,111,70,5,trim);
  s+=P('M49 70 L28 88 L22 139 L40 144 L58 99Z',main)+P('M111 70 L132 88 L138 139 L120 144 L102 99Z',main);
 }
 // Forearms, gloves and hands layered over torso.
 s+=R(31,92,14,29,p.skin)+R(115,92,14,29,p.skin)+R(28,117,18,17,p.skin)+R(114,117,18,17,p.skin);
 s+=R(29,127,17,8,metal)+R(114,127,17,8,metal);
 // Face, ears, hair, brows and nose.
 if(afro){s+=`<ellipse cx="80" cy="25" rx="35" ry="27" fill="${p.hair}" stroke="#202638" stroke-width="3"/>`;for(const [cx,cy] of [[56,15],[67,8],[84,6],[99,13],[107,25],[52,27]])s+=`<circle cx="${cx}" cy="${cy}" r="3" fill="#fff" opacity=".12"/>`;}
 s+=R(58,22,44,43,p.skin)+R(49,36,9,17,p.skin)+R(102,36,9,17,p.skin);
 if(cls==='Thief') s+=P('M49 39 L50 18 L64 7 L96 8 L111 26 L109 44 L98 31 L62 31Z',p.hair);
 else if(cls==='White Mage') s+=P('M52 30 L56 8 L102 8 L110 31 L98 25 L91 17 L72 20 L62 32Z',p.hair);
 else if(cls==='Black Mage') s+=P('M47 34 L51 13 L69 6 L94 8 L111 30 L99 29 L87 18 L63 24Z',p.hair);
 else s+=P('M51 31 L53 12 L67 6 L95 8 L108 22 L106 35 L95 24 L68 23 L59 35Z',p.hair);
 s+=R(65,39,8,4,'#222433')+R(88,39,8,4,'#222433')+R(76,52,9,3,'#98564b')+R(56,32,5,9,p.skin)+R(99,32,5,9,p.skin);
 s+=R(61,47,5,3,'#f1d0b5','opacity=".45"')+R(94,47,5,3,'#f1d0b5','opacity=".45"');
 // Armor-specific material treatment; each set has a distinct read at phone scale.
 if(armorId==='chainShirt'){
  for(let y=79;y<135;y+=7) for(let x=56+(y%14?3:0);x<108;x+=7) s+=R(x,y,4,4,'#d7e0e9')+R(x+1,y+1,2,2,'#62748a');
  s+=P('M47 72 L62 70 L57 101 L43 104Z',metal)+P('M113 72 L98 70 L103 101 L117 104Z',metal);
 }else if(['brigandine','kingsPlate','wightMail'].includes(armorId)){
  s+=P('M52 73 L80 82 L108 73 L104 130 L80 144 L56 130Z',metal);
  for(let y=87;y<=119;y+=11){s+=R(59,y,42,4,dark)+R(75,y-3,10,9,trim)}
  s+=P('M80 91 L91 103 L80 117 L69 103Z',main,'#242b39',2);
  if(armorId==='kingsPlate') s+=R(76,82,8,9,'#f9e7a1')+P('M80 82 L88 91 L80 101 L72 91Z','#b63e43','#f5d77e',2);
  if(armorId==='wightMail') s+=R(59,78,5,5,'#d4c9ef')+R(96,78,5,5,'#d4c9ef')+R(76,120,8,8,'#9d8abf');
 }else if(armorId==='wolfhideCoat'){
  s+=P('M47 67 L64 72 L57 99 L42 91Z','#d4d9dc','#45505b',3)+P('M113 67 L96 72 L103 99 L118 91Z','#d4d9dc','#45505b',3);
  for(let i=0;i<4;i++)s+=R(46+i*5,72+i*2,3,9,'#f4f2e9')+R(112-i*5,72+i*2,3,9,'#f4f2e9');
 }else if(armorId==='rogueLeathers'){
  s+=P('M55 74 L105 133 M105 74 L55 133','#b7c99d','none',0)+R(72,99,16,15,'#26352d')+R(76,103,8,7,trim);
  s+=R(57,78,8,8,metal)+R(95,119,8,8,metal);
 }else if(armorId==='mageRobe'){
  s+=P('M68 64 L80 78 L92 64 L100 176 L60 176Z',dark,'none',0)+R(76,72,8,99,trim)+P('M80 118 L91 130 L80 143 L69 130Z',metal,trim,2);
  s+=R(31,151,19,5,trim)+R(110,151,19,5,trim);
 }else if(armorId==='leatherVest'){
  s+=P('M49 70 L67 65 L78 91 L60 112 L44 103Z',dark,metal,2)+P('M111 70 L93 65 L82 91 L100 112 L116 103Z',dark,metal,2);
  s+=P('M53 77 L72 103 M107 77 L88 103','none','#d3a66a',3);
 }
 // Shoulder guards, belt, buckle and insignia.
 s+=P('M42 68 L58 61 L68 77 L52 90 L37 82Z',metal)+P('M118 68 L102 61 L92 77 L108 90 L123 82Z',metal);
 s+=R(45,126,70,8,dark)+R(74,122,14,16,trim)+R(78,127,6,6,'#3b2b2b');
 if(cls==='Warrior')s+=P('M80 87 L89 98 L80 111 L71 98Z',trim,'#5b4634',2);
 if(cls==='Thief')s+=P('M80 87 L89 98 L80 109 L71 98Z','#c5dda0','#294536',2);
 if(cls==='White Mage'||cls==='Black Mage')s+=R(77,89,6,24,trim)+R(69,98,22,6,trim)+R(79,93,2,16,'#fff4d0');
 // Helmets and hoods: clear silhouettes, not recolored hair.
 if(headId){
  if(headId==='sageCirclet'||headId==='barrowCrown'){
   s+=P('M53 28 L57 13 L66 23 L72 7 L80 22 L88 7 L95 23 L103 13 L107 29Z',helmColor,'#514331',3)+R(76,17,8,8,'#a9dfff')+R(78,19,4,4,'#fff4c4');
  }else if(headId==='scoutHood'){
   s+=P('M48 40 L48 19 L63 6 L98 7 L113 25 L109 49 L98 37 L61 37 L52 59Z',helmColor,'#1e3029',4)+P('M52 38 L80 43 L108 38 L98 52 L62 52Z','#1c3029','#17231f',2);
  }else if(headId==='snagtoothCap'){
   s+=P('M47 32 L57 12 L101 12 L113 34 L102 38 L91 28 L63 29Z',helmColor,'#493525',4)+R(60,31,8,9,'#f4e7c9')+R(94,31,8,9,'#f4e7c9')+R(78,17,8,7,trim);
  }else if(headId==='featherCap'){
   s+=P('M48 34 L57 18 L101 18 L112 35 L101 40 L61 40Z',helmColor,'#233d2a',3)+P('M82 20 L91 0 L99 3 L92 26Z','#b84a46','#6b2b31',2);
  }else{
   s+=P('M48 38 L48 19 L61 7 L100 7 L113 24 L109 53 L98 40 L61 40 L52 53Z',helmColor,'#202838',4)+R(75,39,10,16,'#242a38')+R(78,42,4,5,'#f3d77a');
   if(headId==='greatHelm')s+=R(60,47,40,6,'#171d2a')+R(76,49,8,4,'#f3d77a');
  }
 }
 // Weapons are drawn as their own recognizable silhouettes with grips and guards.
 if(cls==='Warrior'){
  if(weaponId==='warAxe'){
   s+=R(133,69,6,88,'#805638')+P('M137 65 L151 55 L160 64 L157 95 L139 91Z',weaponColor,'#343342',3)+R(127,145,18,5,metal);
  }else{
   s+=P('M130 43 L137 43 L137 139 L130 139Z',weaponColor,'#303746',2)+P('M126 45 L141 45 L137 36 L130 36Z','#f5f7fa','#465366',2)+R(122,137,24,7,'#8a603c')+R(130,144,7,12,'#4b3025');
   if(weaponId==='kingWarrior')s+=R(127,73,13,4,trim)+R(127,104,13,4,trim);
  }
 }else if(cls==='Thief'){
  s+=P('M129 84 L137 75 L145 85 L138 121 L131 126Z',weaponColor,'#28313b',2)+R(126,122,20,6,'#76533e')+R(134,128,5,11,'#443027');
  if(weaponId==='kingThief'||weaponId==='venomFang')s+=P('M22 85 L14 76 L7 85 L14 121 L21 126Z',weaponColor,'#28313b',2)+R(12,121,20,6,'#76533e');
  if(weaponId==='venomFang')s+=R(137,94,4,6,'#9affae')+R(132,105,4,5,'#9affae');
 }else{
  s+=R(132,47,6,126,'#80583c')+R(128,39,14,8,metal)+P('M118 39 L135 16 L152 39 L135 59Z',weaponColor,'#363246',3)+R(131,32,8,13,p.glow,'opacity=".85"')+`<circle cx="135" cy="38" r="13" fill="none" stroke="${p.glow}" stroke-width="2" opacity=".65"/>`;
 }
 if(['epic','legendary'].includes(weapon.rarity))s+=`<path class="weapon-glint" d="M119 29 L151 61 M151 29 L119 61" stroke="#fff6c9" stroke-width="3"/>`;
 // Fine pixel highlights and equipment seams.
 s+=R(60,80,4,4,'#fff','opacity=".22"')+R(96,80,4,4,'#fff','opacity=".22"')+R(53,135,6,3,trim)+R(101,135,6,3,trim);
 return `<svg class="character-art-v2" viewBox="0 0 164 198" role="img" aria-label="${name}, level ${level} ${cls}, wearing ${armor.name||armorId}${headId?', '+(helm.name||headId):''}" shape-rendering="crispEdges"><g class="character-idle">${s}</g></svg>`;
}
function avatarMarkup(){
 const armorId=equipped?.armor||((hero.cls==='White Mage'||hero.cls==='Black Mage')?'mageRobe':'travelerTunic');
 return guildboundCharacterArt({name:hero.name,cls:hero.cls,level:state.level,armorId,headId:equipped?.head,weaponId:equipped?.weapon||({Warrior:'ironSword',Thief:'dagger','White Mage':'blessedStaff','Black Mage':'noviceRod'}[hero.cls]),skin:hero.skin,hair:hero.hair,outfitColor:hero.color,companion:false});
}
function companionMarkup(m){
 const cls=m.cls||'Warrior';
 const gear={Warrior:{armor:'brigandine',head:'ironHelm',weapon:'steelSword'},Thief:{armor:'rogueLeathers',head:'scoutHood',weapon:'shadowDagger'},'White Mage':{armor:'mageRobe',head:'sageCirclet',weapon:'blessedStaff'},'Black Mage':{armor:'wightMail',head:'barrowCrown',weapon:'stormRod'}}[cls]||{armor:'travelerTunic',weapon:'ironSword'};
 if(m.id==='garrick')return guildboundCharacterArt({name:m.name,cls:'Warrior',level:m.level||1,armorId:'brigandine',headId:null,weaponId:'steelSword',skin:'#6b452e',hair:'#1d1818',afro:true,companion:true});
 return guildboundCharacterArt({name:m.name,cls,level:m.level||1,armorId:gear.armor,headId:gear.head,weaponId:gear.weapon,companion:true});
}
