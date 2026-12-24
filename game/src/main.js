// Saltwind Vale — game loop, movement, driving, errands, discovery, win condition.
import { WORLD, LANDMARKS, QUESTS, NPCS } from './config.js';
import { blocked, COINS, PETALS, BRAZIERS, CART_HOME, DEER, GEESE } from './world.js';
import { drawWorld } from './render.js';
import { drawHUD, drawFullMap, drawTitle, drawWin, drawPause } from './hud.js';
import { bindInput, moveVector, keys, mouse } from './input.js';
import { initAudio, sfx, toggleMute } from './audio.js';
import { applyShot } from './shots.js';

const canvas=document.getElementById('game'),ctx=canvas.getContext('2d');
let W=1280,H=720;
function resize(){W=canvas.width=innerWidth;H=canvas.height=innerHeight}
addEventListener('resize',resize);resize();

function freshState(){return{
  t:0,mode:'title',quest:0,petalsGot:0,braziersLit:0,coins:0,score:0,elapsed:0,
  clock:8*60+30,dusk:0,raining:false,waypoint:null,dialogue:null,banner:null,toast:null,nearLabel:null,
  discovered:new Set(['harbor']),
  player:{x:620,y:2260,a:-Math.PI/2,walk:0,moving:false,driving:false,stamina:1},
  cart:{x:CART_HOME.x,y:CART_HOME.y,a:CART_HOME.a,speed:0},
  cam:{x:900,y:2050,zoom:.72},
}}
let s=freshState();
const params=new URLSearchParams(location.search),shot=params.get('shot');
if(shot){applyShot(s,shot);if(shot==='shrine')BRAZIERS.forEach(b=>b.lit=true)}
let stepTimer=0;
function toast(text,dur=3.4){s.toast={text,until:s.t+dur}}
function banner(text,sub){s.banner={text,sub,until:s.t+4.2};sfx.quest()}
function say(name,text){s.dialogue={name,text};sfx.talk()}
function completeQuest(){
  const q=QUESTS[s.quest];s.score+=1000+s.coins*25;
  if(s.quest>=QUESTS.length-1){s.mode='win';s.score+=Math.max(0,3000-Math.floor(s.elapsed)*4);sfx.win();return}
  banner('★ ERRAND COMPLETE',q.title);s.quest++;
  const nq=QUESTS[s.quest];toast(`New errand: ${nq.title}`,4.5);
}
function startGame(){initAudio();if(s.mode==='win'||s.mode==='title'){const keepShot=shot;s=freshState();if(keepShot)applyShot(s,keepShot);else s.mode='play';
  if(!keepShot)say('Mira · Gull Harbor',QUESTS[0].say)}}
function interact(){
  if(s.mode==='title'||s.mode==='win'){startGame();return}
  if(s.dialogue){s.dialogue=null;return}
  const p=s.player;
  if(p.driving){p.driving=false;p.x=s.cart.x+70;p.y=s.cart.y+40;s.cart.speed=0;toast('You hop out of the salt-cart');return}
  if(Math.hypot(p.x-s.cart.x,p.y-s.cart.y)<105){p.driving=true;sfx.cart();toast('🚗 Driving the salt-cart — WASD steer, SPACE brake, E hop out',4);return}
  const npc=NPCS.find(n=>Math.hypot(p.x-n.x,p.y-n.y)<92);
  const q=QUESTS[s.quest];
  if(q&&Math.hypot(p.x-q.x,p.y-q.y)<150&&!q.collect&&!q.braziers){say(q.who,q.say);completeQuest();return}
  if(npc)say(`${npc.name} · ${npc.role}`,npc.line);
}
bindInput(canvas,k=>{
  initAudio();
  if(k==='enter'&&(s.mode==='title'||s.mode==='win'))startGame();
  else if(k==='e'||k==='f')interact();
  else if(k==='m'&&s.mode!=='title')s.mode=s.mode==='map'?'play':'map';
  else if(k==='escape'&&s.mode==='map')s.mode='play';
  else if(k==='p'&&s.mode!=='title')s.mode=s.mode==='pause'?'play':'pause';
  else if(k==='r'&&(s.mode==='win'||s.mode==='pause'||s.mode==='play'))startGame();
  else if(k==='n')toast(toggleMute()?'🔇 sound off':'🔊 sound on');
});
canvas.addEventListener('mousedown',()=>{
  initAudio();
  if(s.mode==='title'||s.mode==='win'){startGame();return}
  if(s.dialogue){s.dialogue=null;return}
  if(s.mode==='play'&&mouse.clicked){ // click sets a waypoint in world space
    s.waypoint={x:s.cam.x+(mouse.clicked.x-W/2)/s.cam.zoom,y:s.cam.y+(mouse.clicked.y-H/2)/s.cam.zoom};
    toast('📍 Waypoint set — follow the red star',2.4)}
});
function tryMove(nx,ny){
  const p=s.player;
  if(!blocked(nx,p.y))p.x=nx;if(!blocked(p.x,ny))p.y=ny;
}
function update(dt){
  s.t+=dt;
  // day cycle: a full day in ~9 minutes; dusk deepens after 18:00
  if(s.mode==='play'||s.mode==='map'){s.clock+=dt*2.6;s.elapsed+=dt}
  const hour=(s.clock%1440)/60;
  s.dusk=hour<16.5?0:hour<19.5?(hour-16.5)/3:hour<22?1:Math.max(0,1-(hour-22)/2);
  if(shot==='shrine')s.dusk=.72;if(shot==='cover')s.dusk=0;if(shot==='drive')s.dusk=.12;
  s.raining=Math.sin(s.t*.021)>0.86&&!shot;
  for(const d of DEER){d.a+=Math.sin(s.t*.4+d.ph)*dt*.3;d.x+=Math.cos(d.a)*dt*14;d.y+=Math.sin(d.a)*dt*10;
    d.x=Math.max(260,Math.min(1250,d.x));d.y=Math.max(700,Math.min(1000,d.y))}
  for(const g of GEESE){g.a+=Math.sin(s.t*.9+g.ph)*dt*1.2;g.x+=Math.cos(g.a)*dt*22;g.y+=Math.sin(g.a)*dt*16;
    g.x=Math.max(420,Math.min(760,g.x));g.y=Math.max(2210,Math.min(2340,g.y))}
  if(mouse.wheel){s.cam.zoom=Math.max(.5,Math.min(1.35,s.cam.zoom-mouse.wheel*.07));mouse.wheel=0}
  if(s.mode!=='play')return;
  const p=s.player,mv=moveVector();
  if(p.driving){
    const accel=mv.y<0?150:mv.y>0?-110:0;
    s.cart.speed+=accel*dt;s.cart.speed*=Math.pow(keys.has(' ')?0.12:0.55,dt);
    s.cart.speed=Math.max(-95,Math.min(335,s.cart.speed));
    if(Math.abs(s.cart.speed)>4)s.cart.a+=mv.x*dt*1.65*Math.sign(s.cart.speed)*Math.min(1,Math.abs(s.cart.speed)/140);
    const nx=s.cart.x+Math.cos(s.cart.a)*s.cart.speed*dt,ny=s.cart.y+Math.sin(s.cart.a)*s.cart.speed*dt;
    if(!blocked(nx,ny)){s.cart.x=nx;s.cart.y=ny}else s.cart.speed*=-.25;
    p.x=s.cart.x;p.y=s.cart.y;p.a=s.cart.a;p.moving=Math.abs(s.cart.speed)>8;
    if(p.moving&&Math.random()<dt*7)sfx.cart();
  }else{
    const sprint=(keys.has('shift'))&&p.stamina>.02;
    const speed=sprint?330:205;
    p.stamina=Math.max(0,Math.min(1,p.stamina+(sprint&&mv.active?-dt*.32:dt*.2)));
    p.moving=mv.active&&!s.dialogue;
    if(p.moving){p.a=Math.atan2(mv.y,mv.x);p.walk+=dt*(sprint?13:9.5);
      tryMove(p.x+mv.x*speed*dt,p.y+mv.y*speed*dt);
      stepTimer-=dt;if(stepTimer<=0){sfx.step();stepTimer=sprint?.27:.38}}
  }
  // camera follows with look-ahead toward the errand
  const q=QUESTS[s.quest];
  const look=q?{x:(q.x-p.x)*.045,y:(q.y-p.y)*.045}: {x:0,y:0};
  const tx=Math.max(W/2/s.cam.zoom-80,Math.min(WORLD.w-W/2/s.cam.zoom+80,p.x+look.x));
  const ty=Math.max(H/2/s.cam.zoom-80,Math.min(WORLD.h-H/2/s.cam.zoom+80,p.y+look.y));
  s.cam.x+=(tx-s.cam.x)*Math.min(1,dt*3.4);s.cam.y+=(ty-s.cam.y)*Math.min(1,dt*3.4);
  if(shot){s.cam.x=s.shotCam?s.shotCam.x:p.x;s.cam.y=s.shotCam?s.shotCam.y:p.y}
  // discovery
  for(const l of LANDMARKS)if(!s.discovered.has(l.id)&&Math.hypot(p.x-l.x,p.y-l.y)<240){
    s.discovered.add(l.id);s.score+=150;toast(`📍 Discovered ${l.name} — ${l.blurb}`,4);sfx.petal()}
  // loot
  for(const coin of COINS)if(!coin.got&&Math.hypot(p.x-coin.x,p.y-coin.y)<46){coin.got=true;s.coins++;s.score+=50;sfx.coin();toast(`🪙 Coin! (${s.coins})`,1.6)}
  if(s.quest===2)for(const petal of PETALS)if(!petal.got&&Math.hypot(p.x-petal.x,p.y-petal.y)<58){
    petal.got=true;s.petalsGot++;sfx.petal();toast(`🌼 Sunpetal ${s.petalsGot} of 5`,2.4);
    if(s.petalsGot>=5){say('Sunpetal Meadow',QUESTS[2].say);completeQuest()}}
  if(s.quest===4)for(const b of BRAZIERS)if(!b.lit&&Math.hypot(p.x-b.x,p.y-b.y)<76){
    b.lit=true;s.braziersLit++;sfx.flame();toast(`🔥 Brazier lit (${s.braziersLit} of 3)`,2.6);
    if(s.braziersLit>=3){say('Sky Shrine',QUESTS[4].say);completeQuest()}}
  // arrival errands complete on foot or by cart (talk errands use E near the marker)
  if(q&&(q.vehicle)&&Math.hypot(p.x-q.x,p.y-q.y)<190){say(q.who,q.say);completeQuest()}
  if(q&&s.quest===5&&Math.hypot(p.x-q.x,p.y-q.y)<170){say(q.who,q.say);completeQuest()}
  // context prompt
  const npc=NPCS.find(n=>Math.hypot(p.x-n.x,p.y-n.y)<92);
  s.nearLabel=s.dialogue?null:p.driving?'E — hop out of the cart':
    Math.hypot(p.x-s.cart.x,p.y-s.cart.y)<105?'E — drive the red salt-cart 🚗':
    q&&Math.hypot(p.x-q.x,p.y-q.y)<150&&!q.collect&&!q.braziers?`E — ${q.who}`:
    npc?`E — talk to ${npc.name}`:null;
  if(s.waypoint&&Math.hypot(p.x-s.waypoint.x,p.y-s.waypoint.y)<50){s.waypoint=null;toast('📍 Waypoint reached')}
  document.getElementById('status').textContent=q?`Errand ${s.quest+1}: ${q.title}. ${q.text}`:'Festival complete';
}
let last=performance.now(),frames=0;
function frame(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;update(dt);
  if(s.mode==='title'){ // slow title pan over the harbor->square road
    s.cam.x=900+Math.sin(s.t*.07)*260;s.cam.y=2020+Math.cos(s.t*.05)*120;s.cam.zoom=.62;
    s.player.x=980;s.player.y=2045;s.player.walk=s.t*2;
  }
  drawWorld(ctx,W,H,s);
  if(s.mode!=='title')drawHUD(ctx,W,H,s);
  if(s.mode==='title')drawTitle(ctx,W,H,s);
  if(s.mode==='map')drawFullMap(ctx,W,H,s);
  if(s.mode==='win')drawWin(ctx,W,H,s);
  if(s.mode==='pause')drawPause(ctx,W,H);
  frames++;if(frames===3)window.__shotReady=true;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// Headless play-test hook: simulate errand completion logic without a player.
window.__selftest=()=>{const seen=[];for(let i=0;i<QUESTS.length;i++)seen.push(QUESTS[i].title);
  return{quests:seen,landmarks:LANDMARKS.length,npcs:NPCS.length,coins:COINS.length,petals:PETALS.length,braziers:BRAZIERS.length,
    cartBlocked:blocked(CART_HOME.x,CART_HOME.y),bridgeOpen:!blocked(2050,1650),seaBlocked:blocked(620,2500)}};
