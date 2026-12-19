/* === Sound and music, sound controls, screen hooks and typewriter text === */
/* === Sound design: chiptune effects and music made in code with the Web Audio API === */
const SND={ctx:null,master:null,musicBus:null,sfxBus:null,noise:null,on:true,vol:.7,unlocked:false,track:null,timer:null,pending:false,lockTimer:null,musicDelay:0,battleTrack:'battle',step:0,next:0,lastScreen:null,lastSfxAt:0};
let audioSaved=false;try{const a=JSON.parse(localStorage.getItem('guildboundAudio')||'{}');if(typeof a.on==='boolean'){SND.on=a.on;audioSaved=true}if(Number.isFinite(a.vol)){SND.vol=Math.max(0,Math.min(1,a.vol));audioSaved=true}}catch(e){}
function sndStore(){audioSaved=true;if(state&&typeof state==='object'){state.soundOn=SND.on;state.soundVol=SND.vol}try{localStorage.setItem('guildboundAudio',JSON.stringify({on:SND.on,vol:SND.vol}))}catch(e){}}
function sndCtx(){
 if(SND.ctx)return SND.ctx;
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
 try{
  const c=new AC();SND.ctx=c;
  SND.master=c.createGain();SND.master.gain.value=SND.vol;SND.master.connect(c.destination);
  SND.musicBus=c.createGain();SND.musicBus.gain.value=.5;SND.musicBus.connect(SND.master);
  SND.sfxBus=c.createGain();SND.sfxBus.gain.value=.9;SND.sfxBus.connect(SND.master);
  const len=Math.floor(c.sampleRate*.75),buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
  SND.noise=buf;
 }catch(e){SND.ctx=null}
 return SND.ctx;
}
function sndVol(){if(SND.master&&SND.ctx)SND.master.gain.setTargetAtTime(SND.vol,SND.ctx.currentTime,.02)}
function sndTone(freq,dur,o){
 o=o||{};if(!SND.on||!freq)return;
 const c=sndCtx();if(!c)return;
 const t=o.at!=null?o.at:c.currentTime+(o.when||0);
 const osc=c.createOscillator(),g=c.createGain();
 osc.type=o.type||'square';osc.frequency.setValueAtTime(freq,t);
 if(o.to)osc.frequency.exponentialRampToValueAtTime(Math.max(20,o.to),t+dur);
 const v=Math.max(.0002,o.vol==null?.12:o.vol);
 g.gain.setValueAtTime(.0001,t);
 g.gain.exponentialRampToValueAtTime(v,t+(o.attack||.006));
 g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(dur,.03));
 osc.connect(g);g.connect(o.bus||SND.sfxBus);
 osc.start(t);osc.stop(t+dur+.04);
}
function sndNoise(dur,o){
 o=o||{};if(!SND.on)return;
 const c=sndCtx();if(!c||!SND.noise)return;
 const t=o.at!=null?o.at:c.currentTime+(o.when||0);
 const src=c.createBufferSource();src.buffer=SND.noise;src.loop=true;
 if(o.rate)src.playbackRate.setValueAtTime(o.rate,t);
 let node=src;
 if(o.filter){const f=c.createBiquadFilter();f.type=o.filter;f.frequency.setValueAtTime(o.freq||1200,t);if(o.to)f.frequency.exponentialRampToValueAtTime(Math.max(40,o.to),t+dur);f.Q.value=o.q||1;node.connect(f);node=f}
 const g=c.createGain();g.gain.setValueAtTime(.0001,t);
 g.gain.exponentialRampToValueAtTime(Math.max(.0002,o.vol==null?.15:o.vol),t+(o.attack||.006));
 g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 node.connect(g);g.connect(o.bus||SND.sfxBus);
 src.start(t,Math.random()*.3);src.stop(t+dur+.04);
}
const SND_SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function sndNote(n){const m=/^([A-G])([#b]?)(-?\d)$/.exec(n);if(!m)return 0;const s=SND_SEMI[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0);return 440*Math.pow(2,(((Number(m[3])+1)*12+s)-69)/12)}
function sndSfx(name){
 if(!SND.on)return;
 SND.lastSfxAt=performance.now();
 const T=(f,d,o)=>sndTone(typeof f==='string'?sndNote(f):f,d,o),N=(d,o)=>sndNoise(d,o);
 const arp=(notes,type,vol,gap,len,extra)=>notes.forEach((n,i)=>{const o={type:type||'square',vol:vol||.13,when:i*gap};if(extra)Object.assign(o,extra);T(n,len||.09,o)});
 switch(name){
  case 'tap':T('D6',.035,{vol:.07});T('A6',.05,{vol:.06,when:.03});break;
  case 'cursor':T(1320,.04,{vol:.08});break;
  case 'confirm':T(988,.06,{vol:.11});T(1319,.09,{vol:.11,when:.055});break;
  case 'cancel':T(659,.06,{vol:.1});T(440,.09,{vol:.1,when:.055});break;
  case 'blip':T(900+Math.random()*160,.022,{vol:.035});break;
  case 'hit':N(.11,{vol:.2,filter:'lowpass',freq:2200,to:300});T(210,.11,{vol:.15,to:70});break;
  case 'crit':N(.16,{vol:.26,filter:'lowpass',freq:3200,to:200});T(240,.14,{vol:.17,to:60});arp(['C6','E6','G6'],'square',.13,.045,.08);break;
  case 'miss':N(.16,{vol:.1,filter:'bandpass',freq:1800,to:400,q:.8,rate:.7});break;
  case 'cast':arp(['C5','E5','G5','C6','E6'],'square',.1,.04,.07);T('C4',.3,{type:'triangle',vol:.12});break;
  case 'heal':arp(['G5','B5','D6','G6'],'triangle',.16,.07,.16);T('G4',.45,{type:'sine',vol:.08});break;
  case 'enemyHit':N(.09,{vol:.15,filter:'lowpass',freq:900,to:200});T(150,.1,{vol:.12,to:80});break;
  case 'enemyDown':T(392,.09,{vol:.12});T(311,.09,{vol:.12,when:.08});T(196,.22,{vol:.14,when:.16,to:70});N(.28,{vol:.14,when:.14,filter:'lowpass',freq:1500,to:120});break;
  case 'hurt':T(300,.2,{type:'sawtooth',vol:.15,to:90});N(.18,{vol:.2,filter:'lowpass',freq:700,to:150});break;
  case 'levelup':arp(['C5','E5','G5','C6','E6','G6'],'square',.12,.085,.1);arp(['C4','E4','G4','C5'],'triangle',.14,.13,.3);arp(['E6','G6'],'square',.1,.13,.22,{when:.62});break;
  case 'item':T('E6',.06,{vol:.1});T('B6',.11,{vol:.1,when:.06});break;
  case 'coin':T('B5',.05,{vol:.09});T('E6',.12,{vol:.09,when:.05});break;
  case 'quest':arp(['D5','F#5','A5','D6'],'square',.11,.075,.1);break;
  case 'complete':arp(['G5','B5','D6','G6'],'square',.12,.1,.12);arp(['G4','D5'],'triangle',.14,.3,.34);break;
  case 'save':T('G5',.07,{type:'triangle',vol:.13});T('D6',.12,{type:'triangle',vol:.13,when:.08});T('G6',.16,{type:'triangle',vol:.1,when:.18});break;
  case 'transition':N(.3,{vol:.12,filter:'bandpass',freq:500,to:2600,q:.7,rate:.8});T(440,.28,{type:'triangle',vol:.1,to:880});break;
  case 'boss':T(110,.75,{type:'sawtooth',vol:.16,to:70});T(116,.75,{vol:.08,to:73,when:.02});N(.8,{vol:.14,filter:'lowpass',freq:320,to:90});T(82,.7,{type:'triangle',vol:.16,when:.45,to:55});break;
  case 'defeat':arp(['G4','F#4','F4','E4'],'triangle',.16,.2,.32);T('C3',.8,{type:'triangle',vol:.14,when:.72,to:65});break;
  case 'chest':arp(['E5','G#5','B5','E6'],'triangle',.14,.055,.1);N(.25,{vol:.06,filter:'highpass',freq:3000,when:.15,rate:1.3});break;
  case 'buy':N(.05,{vol:.1,filter:'highpass',freq:2500,rate:1.4});T('B5',.05,{vol:.1});T('E6',.13,{vol:.1,when:.055});break;
  case 'sell':T('E6',.05,{vol:.09});T('B5',.12,{vol:.09,when:.05});N(.05,{vol:.08,filter:'highpass',freq:2500,when:.05});break;
 }
}
const SND_MUSIC={
 title:{bpm:132,ch:[
  ['C5 . E5 . G5 . E5 . A5 - G5 . E5 . D5 . C5 . E5 . G5 . C6 . B5 - G5 . E5 - D5 -','lead',.085],
  ['C3 . G3 . C3 . G3 . A2 . E3 . A2 . E3 . F2 . C3 . F2 . C3 . G2 . D3 . G2 . B2 .','bass',.22],
  ['k . h . s . h . k . h . s . h . k . h . s . h . k . h k s . h .','drum',.5]
 ]},
 guild:{bpm:104,ch:[
  ['G4 - B4 - D5 - B4 - C5 - E5 - D5 - B4 - A4 - C5 - B4 - G4 - A4 - B4 - G4 - . .','lead',.075],
  ['G2 . G2 . D3 . D3 . C3 . C3 . G2 . G2 . A2 . A2 . E3 . E3 . D3 . D3 . G2 . G2 .','bass',.21],
  ['h . . . h . . . h . . . h . . . h . . . h . . . h . . . h . h .','drum',.45]
 ]},
 explore:{bpm:92,ch:[
  ['A4 - - E5 - - D5 - C5 - - B4 - - E4 - A4 - - E5 - - G5 - E5 - D5 - - C5 - -','lead',.07],
  ['A2 - - - E3 - - - F2 - - - C3 - - - D2 - - - A2 - - - E2 - - - E3 - - -','bass',.22],
  ['A3 E4 A4 E4 A3 E4 A4 E4 F3 C4 F4 C4 F3 C4 F4 C4 D3 A3 D4 A3 D3 A3 D4 A3 E3 B3 E4 B3 E3 B3 E4 B3','pad',.085]
 ]},
 battle:{bpm:150,ch:[
  ['E5 . B4 . G5 . B4 . E5 . B4 . A5 . G5 . E5 . B4 . G5 . B4 . D5 . G5 . F#5 . D5 .','lead',.085],
  ['E2 E2 E3 E2 E2 E2 E3 E2 C2 C2 C3 C2 C2 C2 C3 C2 D2 D2 D3 D2 D2 D2 D3 D2 B1 B1 B2 B1 B1 B1 B2 B1','bass',.23],
  ['k . h . s . h . k . h . s . h . k . h . s . h . k . h k s . h .','drum',.55]
 ]},
 boss:{bpm:164,ch:[
  ['E5 E5 F5 E5 E5 D#5 E5 . B4 . B4 . E5 . D5 . E5 E5 F5 E5 G5 F#5 E5 . D5 . B4 . A#4 . B4 .','lead',.09],
  ['E2 E2 E3 E2 E2 E2 E3 E2 E2 E2 E3 E2 D#2 D#2 D#3 D#2 E2 E2 E3 E2 E2 E2 E3 E2 A#1 A#1 A#2 A#1 B1 B1 B2 B1','bass',.24],
  ['k h s h k h s h k h s h k k s s k h s h k h s h k h s h k s k s','drum',.6]
 ]},
 victory:{bpm:140,loop:false,ch:[
  ['G5 - G5 - G5 . C6 - E6 - - - D6 - C6 - D6 - E6 - F6 - G6 - C7 - - - G6 - - -','lead',.1],
  ['C3 - - - C3 - - - G3 - - - G3 - - - F3 - - - G3 - - - C3 - - - G2 - - -','bass',.23],
  ['k . . . k . . . k . . . s . s . k . . . k . . . k . k . s s s s','drum',.55]
 ]}
};
function sndDrum(tok,t,vol){
 const v=vol==null?.5:vol;
 if(tok==='k'){sndTone(150,.11,{type:'triangle',vol:.32*v,to:45,at:t,bus:SND.musicBus});sndNoise(.03,{vol:.08*v,filter:'lowpass',freq:300,at:t,bus:SND.musicBus})}
 else if(tok==='s'){sndNoise(.09,{vol:.2*v,filter:'bandpass',freq:1800,q:.7,at:t,bus:SND.musicBus});sndTone(190,.05,{type:'triangle',vol:.12*v,to:120,at:t,bus:SND.musicBus})}
 else if(tok==='h'){sndNoise(.03,{vol:.07*v,filter:'highpass',freq:6500,at:t,bus:SND.musicBus})}
}
function sndMusicStop(){if(SND.timer){clearInterval(SND.timer);SND.timer=null}SND.track=null;SND.step=0;SND.next=0}
function sndMusicStart(track){
 if(SND.track===track&&(SND.timer||!SND.on||!SND.unlocked))return;
 sndMusicStop();
 if(!SND.on||!SND.unlocked)return;
 SND.track=track;
 const c=sndCtx();if(!c)return;
 const T=SND_MUSIC[track];if(!T)return;
 SND.step=0;SND.next=c.currentTime+.1+(SND.musicDelay||0);SND.musicDelay=0;
 SND.timer=setInterval(sndMusicTick,30);
 sndMusicTick();
}
function sndMusicTick(){
 const c=SND.ctx;if(!c||!SND.track||!SND.on)return;
 const T=SND_MUSIC[SND.track];if(!T)return;
 if(SND.next<c.currentTime-.05)SND.next=c.currentTime+.03;
 const stepDur=60/T.bpm/4;
 const rows=T.ch.map(ch=>[ch[0].split(' '),ch[1],ch[2]]);
 const total=Math.max.apply(null,rows.map(r=>r[0].length));
 while(SND.next<c.currentTime+.28){
  const time=SND.next;
  rows.forEach(([a,kind,vol])=>{
   const tok=a[SND.step%a.length];
   if(!tok||tok==='.')return;
   if(kind==='drum'){sndDrum(tok,time,vol);return}
   if(tok==='-')return;
   let len=1;while(len<8&&a[(SND.step+len)%a.length]==='-')len++;
   const f=sndNote(tok);if(!f)return;
   const dur=stepDur*len*(kind==='lead'?.9:kind==='pad'?.8:.96);
   if(kind==='bass')sndTone(f,dur,{type:'triangle',vol:vol||.2,at:time,bus:SND.musicBus,attack:.004});
   else if(kind==='pad')sndTone(f,dur,{type:'triangle',vol:vol||.07,at:time,bus:SND.musicBus,attack:.015});
   else sndTone(f,dur,{type:'square',vol:vol||.09,at:time,bus:SND.musicBus,attack:.004});
  });
  SND.step++;SND.next+=stepDur;
  if(T.loop===false&&SND.step>=total){clearInterval(SND.timer);SND.timer=null;SND.track=null;SND.step=0;SND.next=0;break}
 }
}
function sndFanfare(kind){
 if(SND.lockTimer){clearTimeout(SND.lockTimer);SND.lockTimer=null}
 sndMusicStop();SND.pending=false;
 if(kind==='victory'&&SND.on){sndUnlock();sndMusicStart('victory')}
 else if(kind!=='victory')sndSfx('defeat');
 SND.lockTimer=setTimeout(()=>{SND.lockTimer=null;if(SND.pending){SND.pending=false;sndScene()}},kind==='victory'?3900:2500);
}
function sndScene(){
 if(!SND.unlocked)return;
 if(SND.lockTimer){SND.pending=true;return}
 const act=document.querySelector('.screen.active')?.id||'intro';
 let track=null;
 if(act==='intro')track='title';
 else if(act==='story')track='explore';
 else if(act==='battle')track=SND.battleTrack||'battle';
 else if(act==='game'){const tab=document.querySelector('.nav button.selected')?.dataset.tab;track=tab==='quests'?'explore':'guild'}
 if(!track){sndMusicStop();return}
 sndMusicStart(track);
}
function sndScreenChange(id){
 const d=$('soundDock'),dock=$('battleControlsDock');
 if(d&&dock){if(id==='battle'){if(d.parentElement!==dock)dock.insertBefore(d,dock.firstChild)}else if(d.parentElement!==document.body){document.body.insertBefore(d,$('app')||document.body.firstChild)}}
 if(SND.lastScreen&&SND.lastScreen!==id)sndSfx('transition');
 SND.lastScreen=id;
 sndScene();
}
function sndFromState(st){
 if(!st||typeof st!=='object')return;
 if(!audioSaved){
  if(st.soundOn!=null)SND.on=!!st.soundOn;
  if(Number.isFinite(Number(st.soundVol)))SND.vol=Math.max(0,Math.min(1,Number(st.soundVol)));
 }
 sndVol();sndSyncUI();sndStore();
 if(SND.on){if(SND.unlocked)sndScene()}else if(SND.lockTimer){clearTimeout(SND.lockTimer);SND.lockTimer=null;sndMusicStop()}
}
function sndSyncUI(){
 const b=$('soundToggle'),s=$('soundVol');if(!b||!s)return;
 b.textContent=SND.on?'🔊':'🔇';
 b.setAttribute('aria-label',SND.on?'Sound on. Tap to mute.':'Sound off. Tap to unmute.');
 b.setAttribute('aria-pressed',SND.on?'true':'false');
 b.classList.toggle('off',!SND.on);
 s.value=Math.round(SND.vol*100);s.disabled=!SND.on;
}
function sndUnlock(){
 const c=sndCtx();if(!c)return;
 if(c.state==='suspended')c.resume().catch(()=>{});
 if(SND.unlocked)return;
 SND.unlocked=true;
 ['pointerdown','keydown','touchstart'].forEach(ev=>document.removeEventListener(ev,sndUnlock,true));
 sndScene();
}
function sndToggle(){
 if(SND.on&&SND.ctx)sndSfx('cursor');
 if(!SND.on){
  SND.on=true;sndVol();sndStore();sndSyncUI();
  sndUnlock();
  if(SND.unlocked)sndScene();
  sndSfx('confirm');
 }else{
  SND.on=false;
  if(SND.lockTimer){clearTimeout(SND.lockTimer);SND.lockTimer=null;SND.pending=false}
  sndMusicStop();sndVol();sndStore();sndSyncUI();
 }
}
function sndSetVol(v){
 SND.vol=Math.max(0,Math.min(1,Number(v)||0));sndVol();sndStore();
 const s=$('soundVol');if(s&&Math.round(SND.vol*100)!==Number(s.value))s.value=Math.round(SND.vol*100);
}
let typeStoryTimer=null,typeStoryDone=null;
function typeStoryStart(el,text){
 if(typeStoryTimer){clearInterval(typeStoryTimer);typeStoryTimer=null}
 typeStoryDone=null;
 if(!el)return;
 const html=String(text),tokens=html.match(/<[^>]+>|[\s\S]/g)||[];
 if(!tokens.length){el.innerHTML=html;return}
 let i=0;el.innerHTML='';
 typeStoryDone=()=>{if(typeStoryTimer){clearInterval(typeStoryTimer);typeStoryTimer=null}el.innerHTML=html;typeStoryDone=null};
 typeStoryTimer=setInterval(()=>{
  if(!el.isConnected){clearInterval(typeStoryTimer);typeStoryTimer=null;typeStoryDone=null;return}
  i=Math.min(tokens.length,i+3);
  el.innerHTML=tokens.slice(0,i).join('');
  if(i%18<3)sndSfx('blip');
  if(i>=tokens.length){clearInterval(typeStoryTimer);typeStoryTimer=null;typeStoryDone=null}
 },22);
}
(function sndInit(){
 const b=$('soundToggle'),s=$('soundVol');
 if(b)b.addEventListener('click',sndToggle);
 if(s)s.addEventListener('input',()=>sndSetVol(Number(s.value)/100));
 document.addEventListener('click',e=>{
  if(!SND.on||!SND.unlocked)return;
  const btn=e.target.closest('button,a,[role="button"],[onclick]');
  if(!btn||btn.disabled||btn.closest('#soundDock'))return;
  if(performance.now()-(SND.lastSfxAt||0)<45)return;
  sndSfx('tap');
 });
 document.addEventListener('pointerdown',()=>{if(SND.unlocked&&SND.on&&SND.ctx&&SND.ctx.state!=='running')SND.ctx.resume().catch(()=>{})},true);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&SND.on&&SND.ctx&&SND.ctx.state==='suspended'){SND.ctx.resume().catch(()=>{});SND.next=0}});
 sndSyncUI();
 ['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,sndUnlock,{capture:true,passive:true}));
})();
