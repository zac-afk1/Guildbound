/* === Guildmaster’s Office: contracts, dispatches, parties and weekly report === */
/* === Guildmaster's Office: post-game guild management === */
const GUILD_TIERS=[
 {name:'Easy',days:1,rep:2,need:16,mult:2.6,fee:.22},
 {name:'Moderate',days:2,rep:4,need:40,mult:2.6,fee:.28},
 {name:'Hard',days:2,rep:7,need:80,mult:2.6,fee:.33},
 {name:'Elite',days:3,rep:10,need:150,mult:2.6,fee:.38}
];
function ensureGuildState(){
 state.guildParties=Array.isArray(state.guildParties)?state.guildParties.filter(p=>p&&typeof p==='object'):[];
 state.guildOffers=Array.isArray(state.guildOffers)?state.guildOffers.filter(o=>o&&typeof o==='object'):[];
 state.guildDispatches=Array.isArray(state.guildDispatches)?state.guildDispatches.filter(d=>d&&typeof d==='object'):[];
 state.guildSerial=Number(state.guildSerial)||0;
 state.guildDone=Number(state.guildDone)||0;
 const members=state.guildMembers||[];
 state.guildParties.forEach(p=>{p.memberIds=(p.memberIds||[]).filter(id=>members.some(m=>m.id===id)).slice(0,maxPartySize());p.name=String(p.name||'Company').slice(0,20)});
 state.guildParties=state.guildParties.filter(p=>p.memberIds.length);
 state.guildDispatches.forEach(d=>{d.memberIds=(d.memberIds||[]).filter(id=>members.some(m=>m.id===id))});
 state.guildDispatches=state.guildDispatches.filter(d=>d.memberIds.length);
 if(state.guildmaster==='player'&&!state.guildSeeded){state.guildSeeded=1;refillGuildOffers()}
}
function guildMemberById(id){return (state.guildMembers||[]).find(m=>m.id===id)}
function partyById(id){return (state.guildParties||[]).find(p=>p.id===id)}
function offerById(id){return (state.guildOffers||[]).find(o=>o.id===id)}
function dispatchOfParty(partyId){return (state.guildDispatches||[]).find(d=>d.partyId===partyId)}
function memberDuty(id){
 const busy=(state.guildDispatches||[]).find(d=>(d.memberIds||[]).includes(id));
 if(busy)return {status:'busy',dispatch:busy};
 const m=guildMemberById(id);
 if(m&&m.injuredUntil&&(state.day||1)<m.injuredUntil)return {status:'injured'};
 return {status:'ready'};
}
function memberPower(m){return m.atk*2+m.def*1.5+m.hp*.15+(m.level||1)*3+(m.cls==='White Mage'?6:0)}
function guildPartyPower(memberIds){return (memberIds||[]).reduce((n,id)=>{const m=guildMemberById(id);return n+(m?memberPower(m):0)},0)}
function dispatchChance(memberIds,tier){const need=(GUILD_TIERS[tier]||GUILD_TIERS[0]).need;const c=.5+(guildPartyPower(memberIds)-need)/(need*1.6);return Math.max(.1,Math.min(.95,c))}
function rollGuildOffer(){
 const tiers=[0,0,1,1,2,3];const tier=tiers[Math.random()*tiers.length|0];
 const taken=(state.guildOffers||[]).map(o=>o.template);
 let pool=quests.filter(q=>q.rank===tier&&!taken.includes(q.id));if(!pool.length)pool=quests.filter(q=>q.rank===tier);
 if(!pool.length)return null;
 const q=pool[Math.random()*pool.length|0],T=GUILD_TIERS[tier];
 const reward=Math.max(10,Math.round(q.gold*T.mult/5)*5);
 const startFee=Math.max(5,Math.round(reward*T.fee/5)*5);
 return {id:'go'+(++state.guildSerial),template:q.id,title:q.name,desc:q.desc,client:CLIENTS[Math.random()*CLIENTS.length|0],tier,reward,startFee,days:T.days,rep:T.rep,expires:(state.day||1)+2+(Math.random()*2|0)};
}
function refillGuildOffers(){
 state.guildOffers=(state.guildOffers||[]).filter(o=>o&&questById(o.template)&&o.expires>=(state.day||1));
 let guard=0;
 while(state.guildOffers.length<3&&guard++<10){const o=rollGuildOffer();if(!o)break;state.guildOffers.push(o)}
}
function passDay(){if(!hero)return;ensureWeek();const prev=state.day||1;state.day=prev+1;tickGuildDay();if(Math.floor((state.day-1)/7)>Math.floor((prev-1)/7))weekRollover()}
function tickGuildDay(){
 if(state.guildmaster!=='player')return;
 ensureGuildState();
 const due=state.guildDispatches.filter(d=>d.endsDay<=state.day);
 state.guildDispatches=state.guildDispatches.filter(d=>d.endsDay>state.day);
 due.sort((a,b)=>a.endsDay-b.endsDay).forEach(resolveDispatch);
 refillGuildOffers();
}
function awardGuildMemberXP(m,amount){
 m.level=m.level||1;m.xp=(m.xp||0)+amount;m.bond=(m.bond||0)+1;let notices=[],needed=companionNextXP(m);
 while(m.xp>=needed){m.xp-=needed;m.level++;m.skillPoints=(m.skillPoints||0)+1;m.hp+=4;m.atk+=1;if(m.level%2===0)m.def+=1;m.currentHp=Math.min(m.hp,(m.currentHp??m.hp)+4);m.skill=companionSkill(m);notices.push(m.name+' reached level '+m.level+'! '+m.skill+' improved.');needed=companionNextXP(m)}
 return notices;
}
function resolveDispatch(d){
 const members=(d.memberIds||[]).map(guildMemberById).filter(Boolean);
 if(!members.length){report.push('Contract closed: '+d.title+'. Its party had already left the guild.');return}
 const chance=Number.isFinite(d.chance)?d.chance:dispatchChance(d.memberIds,d.tier);
 if(Math.random()<chance){
  const wages=members.reduce((n,m)=>n+Math.floor(d.reward*cutOf(m)/100),0),hall=townHas(22)?1.1:1,net=Math.max(0,Math.floor((d.reward-wages)*hall));
  state.gold+=net;sndSfx('item');state.rep+=d.rep;state.guildDone=(state.guildDone||0)+1;state.completed=(state.completed||0)+1;
  ensureWeek();state.week.done++;state.week.net+=net;state.week.wages+=wages;state.week.items.push({title:d.title,party:d.partyName,ok:true,net,wages});
  const xp=Math.floor((25+d.tier*15)*(1+(state.facilities?.training||0)*.1));
  let notices=[];
  members.forEach(m=>{m.currentHp=m.hp;notices.push(...awardGuildMemberXP(m,xp));state.roster={...(state.roster||{}),[m.id]:m}});
  report.push('Contract complete: '+d.title+'. '+d.partyName+' came home. The guild earned '+net+'G after '+wages+'G in wages'+(hall>1?' (with the guild hall bonus)':'')+' and gained +'+d.rep+' reputation.');
  notices.forEach(n=>report.push(n));
 }else{
  ensureWeek();state.week.failed++;state.week.items.push({title:d.title,party:d.partyName,ok:false});
  const days=1+(d.tier>=2?1:0)+(Math.random()<.3?1:0),until=(state.day||1)+days;
  sndSfx('hurt');members.forEach(m=>{m.injuredUntil=until;m.currentHp=Math.max(1,Math.ceil(m.hp*.4));state.roster={...(state.roster||{}),[m.id]:m}});
  report.push('Contract failed: '+d.title+'. '+d.partyName+' came home hurt and empty-handed. The start cost was lost, and the party cannot work again until day '+until+'.');
 }
}
/* === Weekly guild report === */
function ensureWeek(){
 if(!state.week||typeof state.week!=='object'){
  state.week={index:Math.floor(((state.day||1)-1)/7)+1,startDay:state.day||1,sent:0,done:0,failed:0,net:0,wages:0,fees:0,townStart:state.town||0,projects:TOWN_PROJECTS.filter(([n])=>townHas(n)).map(([n])=>n),items:[]};
 }else{
  const w=state.week;w.items=Array.isArray(w.items)?w.items:[];w.projects=Array.isArray(w.projects)?w.projects:[];['sent','done','failed','net','wages','fees'].forEach(k=>w[k]=Number(w[k])||0);w.index=Number(w.index)||1;w.startDay=Number(w.startDay)||1;w.townStart=Number(w.townStart)||0;
 }
}
function weekRollover(){
 ensureWeek();const w=state.week,now=state.town||0;
 const newProjects=TOWN_PROJECTS.filter(([n])=>townHas(n)&&!w.projects.includes(n)).map(([,t])=>t);
 const r={week:w.index,startDay:w.startDay,endDay:state.day-1,sent:w.sent,done:w.done,failed:w.failed,net:w.net,wages:w.wages,fees:w.fees,items:w.items.slice(),townDelta:Math.max(0,now-w.townStart),townNow:now,newProjects,fresh:1};
 state.weekReport=r;
 report.push('Week '+r.week+' report: '+r.done+' of '+r.sent+' guild contract'+(r.sent===1?'':'s')+' completed, '+r.net+'G earned, town prosperity '+(r.townDelta?'+'+r.townDelta:'unchanged')+'.');
 state.week={index:w.index+1,startDay:state.day,sent:0,done:0,failed:0,net:0,wages:0,fees:0,townStart:now,projects:TOWN_PROJECTS.filter(([n])=>townHas(n)).map(([n])=>n),items:[]};
}
function weekReportHTML(r){
 const items=(r.items||[]).map(it=>`<div class="logline">${it.ok?'✔':'✖'} ${esc(it.title)} — ${esc(it.party)}: ${it.ok?'came home with '+it.net+'G after '+it.wages+'G in wages':'failed and came home hurt'}</div>`).join('');
 const town=r.townDelta?'+'+r.townDelta:'no change';
 return `<p class="small">Days ${r.startDay}–${r.endDay} · ${r.done} of ${r.sent} contract${r.sent===1?'':'s'} completed</p><div class="notice"><b>Parties sent:</b> ${r.sent} · <b>Completed:</b> ${r.done} · <b>Failed:</b> ${r.failed}<br><b>Guild earnings:</b> <span class="gold">${r.net}G</span> after ${r.wages}G in wages${r.fees?' · Start costs paid: '+r.fees+'G':''}<br><b>Town prosperity:</b> <span class="gold">${town}</span> (now ${r.townNow})</div>${(r.newProjects||[]).length?`<p class="small gold">New town works: ${r.newProjects.map(esc).join(', ')}.</p>`:''}${items||'<p class="small">No guild parties set out this week.</p>'}`;
}
function showWeekReport(){
 const r=state.weekReport;if(!r)return;const modal=$('guildModal');if(!modal)return;guildModalView=null;
 modal.innerHTML=`<div class="menu-modal"><div class="menu-modal-head"><span>📅 WEEK ${r.week} REPORT</span><button onclick="closeWeekReport()" aria-label="Close">✕</button></div><div class="menu-modal-body"><h2>THE GUILD’S WEEK</h2>${weekReportHTML(r)}<p class="small">A new week begins. Contracts on the desk and parties on the road carry on.</p><button style="width:100%;margin-top:8px" onclick="closeWeekReport()">CONTINUE</button></div></div>`;
 r.fresh=0;modal.classList.add('open');sndSfx('confirm');
}
function closeWeekReport(){guildModalView=null;const m=$('guildModal');if(m)m.classList.remove('open');render()}
function maybeShowWeekReport(){
 if(!state.weekReport||!state.weekReport.fresh)return;
 const g=$('game');if(!g||!g.classList.contains('active'))return;
 const gm=$('guildModal'),sm=$('shopModal'),pm=$('partyModal');
 if((gm&&gm.classList.contains('open'))||(sm&&sm.classList.contains('open'))||(pm&&pm.classList.contains('open')))return;
 showWeekReport();
}
function saveGuildParty(draft){
 ensureGuildState();
 const max=maxPartySize();
 let ids=[...new Set(draft.memberIds||[])].filter(id=>guildMemberById(id)).slice(0,max);
 if(!ids.length)return false;
 if(ids.some(id=>{const s=memberDuty(id).status;if(s==='ready')return false;const cur=draft.id?partyById(draft.id):null;return !(cur&&cur.memberIds.includes(id))}))return false;
 const name=(String(draft.name||'').trim()||'Company '+(state.guildParties.length+1)).slice(0,20);
 state.guildParties.forEach(p=>{if(p.id!==draft.id)p.memberIds=(p.memberIds||[]).filter(id=>!ids.includes(id))});
 const cur=draft.id?partyById(draft.id):null;
 if(cur){cur.name=name;cur.memberIds=ids}else{state.guildParties.push({id:'gp'+(++state.guildSerial),name,memberIds:ids})}
 state.guildParties=state.guildParties.filter(p=>p.memberIds.length);
 report.push(name+' is ready at the guild.');sndSfx('confirm');
 return true;
}
function deleteGuildParty(id){
 if(dispatchOfParty(id))return;
 const p=partyById(id);if(!p)return;
 state.guildParties=state.guildParties.filter(x=>x.id!==id);
 report.push(p.name+' was disbanded.');
 render();
}
function openGuildPartyBuilder(partyId,returnOfferId){
 ensureGuildState();
 const existing=partyId?partyById(partyId):null;
 if(existing&&dispatchOfParty(existing.id)){if(returnOfferId)openDispatchPicker(returnOfferId);else closeGuildMenu();return}
 const modal=$('guildModal');if(!modal)return;guildModalView=null;
 const max=maxPartySize();
 const draft={id:existing?existing.id:null,name:existing?existing.name:'Company '+(state.guildParties.length+1),memberIds:[...(existing?existing.memberIds:[])]};
 const draw=()=>{
  const members=state.guildMembers||[];
  const rows=members.map(m=>{
   const duty=memberDuty(m.id),picked=draft.memberIds.includes(m.id);
   const other=state.guildParties.find(p=>p.id!==draft.id&&(p.memberIds||[]).includes(m.id));
   const canPick=picked||duty.status==='ready';
   const statusText=picked?'In this party':duty.status==='busy'?'Away on a contract':duty.status==='injured'?'Injured · back day '+m.injuredUntil:other?'In '+esc(other.name):'Ready';
   return `<div class="good"><span class="pface">${companionMarkup(m)}</span><div><b>${esc(m.name)}</b><br><span class="small">Lv ${m.level||1} ${m.cls} · ${statusText}</span></div><button data-gp-pick="${m.id}" ${canPick?'':'disabled'}>${picked?'REMOVE':'ADD'}</button></div>`;
  }).join('')||'<p class="small">No guild members yet. Hire companions in the Recruitment Hall first.</p>';
  modal.innerHTML=`<div class="menu-modal"><div class="menu-modal-head"><span>🛡 GUILD PARTY</span><button onclick="closeGuildMenu()" aria-label="Close">✕</button></div><div class="menu-modal-body"><label for="gpName">Party name</label><input id="gpName" maxlength="20" value="${esc(draft.name)}"><p class="small">Choose up to ${max} ready member${max===1?'':'s'}. Members in another party move to this one.</p><div id="gpChoices" class="goods">${rows}</div><p id="gpSummary" class="small gold">${draft.memberIds.length}/${max} chosen · Party power ${Math.round(guildPartyPower(draft.memberIds))}</p><div class="row"><button id="gpSave" ${draft.memberIds.length?'':'disabled'}>SAVE PARTY</button><button id="gpBack">${returnOfferId?'BACK TO CONTRACT':'CANCEL'}</button></div></div></div>`;
  modal.classList.add('open');
  const nameInput=$('gpName');if(nameInput)nameInput.oninput=e=>{draft.name=e.target.value};
  $('gpChoices').onclick=e=>{
   const b=e.target.closest('[data-gp-pick]');if(!b||b.disabled)return;
   const id=b.dataset.gpPick;
   if(draft.memberIds.includes(id))draft.memberIds=draft.memberIds.filter(x=>x!==id);
   else if(draft.memberIds.length<max)draft.memberIds.push(id);
   draw();
  };
  $('gpSave').onclick=()=>{if(saveGuildParty(draft)){if(returnOfferId)openDispatchPicker(returnOfferId);else{closeGuildMenu();render()}}};
  $('gpBack').onclick=()=>{if(returnOfferId)openDispatchPicker(returnOfferId);else closeGuildMenu()};
 };
 draw();
}
function openDispatchPicker(offerId){
 ensureGuildState();
 const o=offerById(offerId);if(!o){closeGuildMenu();return}
 const modal=$('guildModal');if(!modal)return;guildModalView=null;
 const rows=state.guildParties.map(p=>{
  const members=(p.memberIds||[]).map(guildMemberById).filter(Boolean);
  const duties=members.map(m=>memberDuty(m.id).status);
  const ready=members.length>0&&duties.every(s=>s==='ready');
  const reason=!members.length?'No members':duties.includes('busy')?'A member is away':duties.includes('injured')?'A member is injured':'';
  const pct=Math.round(dispatchChance(p.memberIds,o.tier)*100);
  const afford=state.gold>=o.startFee;
  return `<div class="good"><span>${ready?'🛡':'⏳'}</span><div><b>${esc(p.name)}</b><br><span class="small">${members.map(m=>esc(m.name.split(' ')[0])+' L'+(m.level||1)).join(', ')}<br>Power ${Math.round(guildPartyPower(p.memberIds))} · Success chance ${pct}%${reason?' · '+reason:''}</span></div><button data-send-party="${p.id}" ${ready&&afford?'':'disabled'}>${!ready?'PARTY NOT READY':afford?'PAY '+o.startFee+'G & SEND':'NEED '+o.startFee+'G'}</button></div>`;
 }).join('')||'<p class="small">No guild parties yet. Create one first.</p>';
 modal.innerHTML=`<div class="menu-modal"><div class="menu-modal-head"><span>📜 SEND A PARTY</span><button onclick="closeGuildMenu()" aria-label="Close">✕</button></div><div class="menu-modal-body"><h2>${esc(o.title)}</h2><p class="small">${esc(o.desc)}<br>Client: ${esc(o.client)} · Takes ${o.days} day${o.days>1?'s':''} · Start cost ${o.startFee}G · Reward ${o.reward}G · +${o.rep} reputation</p><p class="small">Pay the start cost now. The reward is paid when the party comes home. Members take their usual wage share from the reward.</p><div class="goods">${rows}</div><div class="row"><button id="dpNewParty">+ NEW PARTY</button><button onclick="closeGuildMenu()">CANCEL</button></div></div></div>`;
 modal.classList.add('open');
 modal.querySelectorAll('[data-send-party]').forEach(b=>b.onclick=()=>dispatchParty(offerId,b.dataset.sendParty));
 const np=$('dpNewParty');if(np)np.onclick=()=>openGuildPartyBuilder(null,offerId);
}
function dispatchParty(offerId,partyId){
 ensureGuildState();
 if(state.guildmaster!=='player')return;
 const o=offerById(offerId),p=partyById(partyId);
 if(!o||!p)return;
 const ids=[...p.memberIds].filter(id=>guildMemberById(id));
 if(!ids.length||ids.some(id=>memberDuty(id).status!=='ready'))return;
 if(state.gold<o.startFee){report.push('The guild treasury cannot cover the '+o.startFee+'G start cost for '+o.title+'.');closeGuildMenu();render();return}
 state.gold-=o.startFee;sndSfx('coin');
 state.guildOffers=state.guildOffers.filter(x=>x.id!==o.id);sndSfx('confirm');
 party.filter(m=>ids.includes(m.id)).forEach(m=>report.push(m.name+' left your party to take a guild contract.'));
 party=party.filter(m=>!ids.includes(m.id));
 const endsDay=(state.day||1)+o.days;
 state.guildDispatches.push({id:'gd'+(++state.guildSerial),offerId:o.id,title:o.title,client:o.client,tier:o.tier,reward:o.reward,startFee:o.startFee,days:o.days,rep:o.rep,endsDay,partyId:p.id,partyName:p.name,memberIds:ids,chance:dispatchChance(ids,o.tier)});
 ensureWeek();state.week.sent++;state.week.fees+=o.startFee;
 report.push(p.name+' set out for “'+o.title+'”. Start cost '+o.startFee+'G paid. Back on day '+endsDay+'.');
 closeGuildMenu();render();
}
function officeDispatchesHTML(){
 const day=state.day||1;
 return state.guildDispatches.map(d=>{const names=d.memberIds.map(id=>esc((guildMemberById(id)||{name:'?'}).name.split(' ')[0])).join(', ');const left=Math.max(0,d.endsDay-day);return `<div class="guild-facility"><b>${esc(d.title)}</b><span class="small">${esc(d.partyName)} · ${names}<br>Back on day ${d.endsDay} (${left===0?'today':left+' day'+(left>1?'s':'')+' left'}) · Reward ${d.reward}G · Chance ${Math.round((d.chance||0)*100)}%</span></div>`}).join('');
}
function officeOffersHTML(){
 const day=state.day||1;
 return state.guildOffers.map(o=>{const left=o.expires-day;return `<div class="guild-facility"><b>${esc(o.title)} <span class="badge">${GUILD_TIERS[o.tier].name}</span></b><span class="small">${esc(o.desc)}<br>Client: ${esc(o.client)} · ${o.days} day${o.days>1?'s':''} · ${left<=0?'Expires today':'Expires in '+left+' day'+(left>1?'s':'')}<br>Start cost ${o.startFee}G · Reward ${o.reward}G · +${o.rep} reputation</span><button onclick="openDispatchPicker('${o.id}')">CHOOSE PARTY →</button></div>`}).join('')||'<p class="small">No contracts on the desk. Wait a day for new clients.</p>';
}
function officePartiesHTML(){
 return state.guildParties.map(p=>{
  const busy=dispatchOfParty(p.id);
  const members=(p.memberIds||[]).map(guildMemberById).filter(Boolean);
  const info=members.map(m=>{const s=memberDuty(m.id).status;return esc(m.name.split(' ')[0])+' L'+(m.level||1)+(s==='injured'?' (injured until day '+m.injuredUntil+')':'')}).join(', ');
  return `<div class="guild-facility"><b>${esc(p.name)} ${busy?'<span class="badge urgent">AWAY</span>':''}</b><span class="small">${info||'No members'}<br>Power ${Math.round(guildPartyPower(p.memberIds))}${busy?' · On contract: '+esc(busy.title)+' (back day '+busy.endsDay+')':''}</span>${busy?'':`<button onclick="openGuildPartyBuilder('${p.id}')">EDIT PARTY</button><button onclick="deleteGuildParty('${p.id}')" style="background:#4a3a44">DISBAND</button>`}</div>`;
 }).join('')||'<p class="small">No guild parties yet. Create a party from your guild members, then send it on a contract.</p>';
}
function renderGuildOffice(){
 const btn=$('officeNavBtn');if(btn)btn.hidden=state.guildmaster!=='player';
 const root=$('officeBox');if(!root||!hero)return;
 ensureGuildState();
 if(state.guildmaster!=='player'){root.innerHTML='<div class="panel"><h2>🏛 GUILDMASTER’S OFFICE</h2><div class="notice small">This desk opens when you become Guildmaster. Complete Part 5 · The Passing of the Torch to take up the torch.</div></div>';return}
 const day=state.day||1;
 const lastReport=state.weekReport;
 root.innerHTML=`<div class="panel guild-dashboard"><h2>🏛 GUILDMASTER’S OFFICE</h2><p class="small">Clients bring contracts to your desk. Form a party from your guild members, pay the start cost, and send them out. Each contract resolves after its days pass.</p><div class="guild-meta"><b class="gold">Treasury ${state.gold}G</b><span class="small">Day ${day} · ${state.guildDone} contract${state.guildDone===1?'':'s'} completed · ${state.guildDispatches.length} part${state.guildDispatches.length===1?'y':'ies'} away</span></div><button style="width:100%;margin-top:8px" onclick="waitDay()">WAIT A DAY · RESOLVE EXPEDITIONS</button><div class="guild-menu-grid"><button onclick="openGuildList('officeContracts')"><span>📜</span><b>Contracts</b><small>${state.guildOffers.length} on the desk</small></button><button onclick="openGuildList('officeParties')"><span>⚔</span><b>Guild Parties</b><small>${state.guildParties.length} formed · ${state.guildDispatches.length} away</small></button>${lastReport?`<button onclick="openGuildList('weekReport')"><span>📅</span><b>Last Week</b><small>Week ${lastReport.week} report · ${lastReport.done} of ${lastReport.sent} done</small></button>`:''}</div><p class="small" style="margin-top:8px">Days also pass when you finish a contract, rest at the inn, or wait at the Quest Board.</p></div>`;
}
