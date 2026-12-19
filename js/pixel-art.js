/* === Pixel art sprites and scene pixelation === */


const PAL={k:'#171827',w:'#f5e8c8',g:'#9da6b3',s:'#d8e2ec',b:'#795338',y:'#f5c96b',r:'#d9534f',G:'#61c879',d:'#2f5d43',u:'#5fa8e8',p:'#b98ae8',o:'#e0893a'};
const ART={
star:'...XX.../...XX.../XXXXXXXX/.XXXXXX./..XXXX../.XXXXXX./.XX..XX./XX....XX',
sword:'......XX/.....XXX/....XXX./y..XXX../.yXXX.../..yX..../.by.y.../bb......',
dagger:'......../....XX../...XXX../..XXX.../.yXX..../..y...../.b.y..../b.......',
shield:'XXXXXXXX/XXXyyXXX/XXXyyXXX/XyyyyyyX/XXXyyXXX/.XXyyXX./..XXXX../...XX...',
potion:'...bb.../...ww.../...ww.../..wXXw../.wXXXXw./wXXwXXXw/wXXXXXXw/.wwwwww.',
tunic:'.XX..XX./XXXXXXXX/XXXXXXXX/XXXXXXXX/..XXXX../..byyb../..XXXX../..XXXX..',
helm:'......../..XXXX../.XXXXXX./XXXXXXXX/XXkkkkXX/XX.kk.XX/XX....XX/........',
crown:'......../y..yy..y/yy.yy.yy/yyyyyyyy/yryyyyry/yyyyyyyy/......../........',
ring:'...XX.../..yXXy../.y....y./y......y/y......y/.y....y./..yyyy../........',
staff:'.....XX./....XXXX/.....XX./....b.../...b..../..b...../.b....../b.......',
axe:'...XXX../..XXXXb./..XXXbXX/...XbXXX/...b.XX./..b...../.b....../b.......',
orb:'..XXXX../.XwwXXX./XXwXXXXX/XXXXXXXX/XXXXXXXX/.XXXXXX./..bbbb../.bbbbbb.',
flame:'....X.../...XX.../..XXX.X./.XXXXXX./XXXyyXXX/XXyyyyXX/.XyyyyX./..XXXX..',
bolt:'....XXX./...XXX../..XXX.../.XXXXXX./...XXX../..XXX.../.XX...../X.......',
moon:'..XXXX../.XXX..../XXX...../XXX...../XXX...../XXXX..X/.XXXXXX./..XXXX..',
cross:'...XX.../...XX.../...XX.../XXXXXXXX/XXXXXXXX/...XX.../...XX.../...XX...',
bag:'...bb.../..b..b../.XXXXXX./XXXXXXXX/XXyyyyXX/XXXXXXXX/XXXXXXXX/.XXXXXX.',
die:'XXXXXXXX/XkXXXXXX/XXXXXXXX/XXXkkXXX/XXXkkXXX/XXXXXXXX/XXXXXXkX/XXXXXXXX',
scroll:'.bbbbbb./bXXXXXXb/.XkkkkX./.XXXXXX./.XkkkkX./.XXXXXX./bXXXXXXb/.bbbbbb.',
house:'...XX.../..XXXX../.XXXXXX./XXXXXXXX/.wwwwww./.wyywbw./.wyywbw./.wwwwbw.',
castle:'X.X..X.X/XXX..XXX/XXXXXXXX/XyXXXXyX/XXXXXXXX/XXXkkXXX/XXkkkkXX/XXkkkkXX',
tree:'..XXXX../.XXXXXX./XXXXXXXX/XXXXXXXX/.XXXXXX./...bb.../...bb.../..bbbb..',
trophy:'XXXXXXXX/X.XXXX.X/X.XXXX.X/.XXXXXX./...XX.../...XX.../..XXXX../.bbbbbb.',
warn:'...XX.../...XX.../..XkkX../..XkkX../.XXkkXX./.XXXXXX./XXXkkXXX/XXXXXXXX',
wolf:'X......X/XX....XX/XXXXXXXX/XyXXXXyX/XXXXXXXX/.XXwwXX./..wkkw../...ww...',
slime:'......../...XX.../..XXXX../.XXXXXX./.XkXXkX./XXXXXXXX/XXXXXXXX/.XXXXXX.',
goblin:'X......X/XXXXXXXX/.XXXXXX./.XrXXrX./XXXXXXXX/.XkkkkX./.XwXXwX./..XXXX..',
skull:'..XXXX../.XXXXXX./XXXXXXXX/XkkXXkkX/XkkXXkkX/XXXkkXXX/.XXXXXX./.X.XX.X.',
coin:'..XXXX../.XbbbbX./XXXbbXXX/XXXbbXXX/XXXbbXXX/XXXbbXXX/.XbbbbX./..XXXX..',
bone:'XX....../XXX...../.XXX..../..XXX.../...XXX../....XXX./.....XXX/......XX',
fang:'.XXXXX../.XXXXX../..XXXX../..XXX.../...XX.../...XX.../...X..../........',
mug:'......../.wwww.../wwwwww../.XXXXbb./.XXXX.b./.XXXX.b./.XXXXbb./.XXXX...',
heart:'.XX..XX./XXX.XXXX/XXXX.XXX/XXX.XXXX/.XXX.XX./..X.XX../...XX.../........',
clover:'.XX..XX./XXXXXXXX/.XXXXXX./...XX.../.XXXXXX./XXXXXXXX/.XX.dXX./....d...'};
function draw(art,pal,cls=''){let rows=art.split('/'),out='';rows.forEach((row,y)=>[...row].forEach((c,x)=>{if(c!=='.')out+=`<rect x="${x}" y="${y}" width="1" height="1" fill="${pal[c]}"/>`}));return `<svg class="px ${cls}" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${out}</svg>`}
function face([T,H,F,C,A,mod]){
 const rows=[
  '......TTTT......','....TTTTTTTT....','...TTTTTTTTTT...','..TTTHHHHHHTTT..',
  '..HHHFFFFFFHHH..','.HHHFFFFFFFFHHH.','.HHFFFFFFFFFFHH.','.HHFFkFFFFkFFHH.',
  '.HHFFFFFFFFFFHH.','..HHFFrrFFFFHH..','...HHFFFFFFHH...','....FFFFFFF.....',
  '...CCCCCCCCCC...','..CCCCCAAACCCCC.','..CCCCCAAACCCCC.','.CCCCCCCCCCCCCC.'
 ];
 if(mod==='hat'){rows[0]='......TTTT......';rows[1]='....TTTTTTTT....';rows[2]='TTTTTTTTTTTTTTTT';rows[3]='.TTTTTTTTTTTTTT.';}
 if(mod==='beard'){rows[9]='..HHHrrFFFFHHH..';rows[10]='...HHHHHHHHHH...';rows[11]='....HHHHHHHH....';}
 if(mod==='ears'){rows[5]='FHHHFFFFFFFFHHHF';rows[6]='FHHFFFFFFFFFFHHF';}
 return draw(rows.join('/'),{...PAL,T,H,F,C,A},'face')
}
const ICONS={};
'⭐ star y|⚔ sword s|🎒 bag b|🤝 shield G|🎲 die w|🗡 dagger s|✚ cross w|🛡 shield u|✦ orb p|🍺 mug y|📜 scroll w|🪧 scroll b|🏘 house r|🌳 tree G|🏰 castle g|⚠ warn y|🏆 trophy y|🔮 orb p|🐺 wolf g|🟢 slime G|👺 goblin G|💀 skull s|🪄 staff y|🥋 tunic w|🦺 tunic b|⛑ helm g|🍀 clover G|🧪 potion r|🔥 flame o|💧 potion u|🫙 potion G|🪙 coin y|🦴 bone w|🧥 tunic g|⛓ tunic s|🧢 helm d|👒 helm G|👑 crown y|🦷 fang w|💍 ring u|🪓 axe s|🌙 moon w|⚡ bolt y|💥 flame y|🌫 flame g|💔 heart r|🩹 cross r'.split('|').forEach(e=>{let[k,a,c]=e.split(' ');ICONS[k]=draw(ART[a],{...PAL,X:PAL[c]})});
Object.entries({'🧙':['#6f5aa8','#d8e2ec','#d8a77f','#594c82','#f5c96b','hat'],'🧺':['#a8452f','#a8452f','#f1c9a0','#456b4d','#f5e8c8'],'🍲':['#d8a77f','#9da6b3','#d8a77f','#795338','#f5e8c8','beard'],'😏':['#24202a','#24202a','#a87352','#8b4e3d','#f5c96b'],'🔨':['#24202a','#24202a','#a87352','#4a4f5c','#b8423f'],'🧝':['#d8b45a','#d8b45a','#f1c9a0','#356089','#795338','ears'],'🧓':['#43404f','#9a9aa6','#d8a77f','#4a4038','#d8cfb0','beard'],'🧔':['#2f3f5c','#3f2c20','#d8a77f','#2f3f5c','#f0c85a','hat'],'🥷':['#2c2a40','#2c2a40','#cbb8a8','#242238','#d9c26a'],'🎩':['#5b2733','#c9c4b8','#d8a77f','#5b2733','#f0c85a','hat'],'🦹':['#3b3147','#b7b1c2','#d0b49a','#241f33','#d9c26a']}).forEach(([k,v])=>ICONS[k]=face(v));
const RE=new RegExp('('+Object.keys(ICONS).join('|')+')\\uFE0F?','gu');
function swap(t){let p=t.parentElement;if(!p||p.closest('script,style,option,select,svg'))return;let parts=t.nodeValue.split(RE);if(parts.length<2)return;let f=document.createDocumentFragment();parts.forEach((v,i)=>{if(i%2){let h=document.createElement('template');h.innerHTML=ICONS[v];f.append(h.content)}else if(v)f.append(v)});t.replaceWith(f)}
function pixelize(n){if(n.nodeType===3)return swap(n);if(n.nodeType!==1)return;let w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),list=[],t;while(t=w.nextNode())list.push(t);list.forEach(swap)}
new MutationObserver(ms=>ms.forEach(m=>m.type==='characterData'?swap(m.target):m.addedNodes.forEach(pixelize))).observe(document.body,{childList:true,subtree:true,characterData:true});
pixelize(document.body);
