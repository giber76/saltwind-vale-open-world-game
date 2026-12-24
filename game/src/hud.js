// Saltwind Vale — HUD: quest panel, compass, minimap with route, full map, title & win screens.
import { WORLD, LANDMARKS, QUESTS } from './config.js';
import { ROADS, RIVER, routeTo } from './world.js';
import { drawStar } from './render.js';
const TAU=Math.PI*2;
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function panel(c,x,y,w,h){rr(c,x,y,w,h,16);c.fillStyle='rgba(13,42,52,.88)';c.fill();c.strokeStyle='rgba(242,181,68,.9)';c.lineWidth=2.5;c.stroke()}
function wrap(c,text,x,y,maxW,lh){const words=text.split(' ');let line='',yy=y;
  for(const w of words){const test=line?line+' '+w:w;if(c.measureText(test).width>maxW&&line){c.fillText(line,x,yy);yy+=lh;line=w}else line=test}
  if(line)c.fillText(line,x,yy);return yy}
export function clockLabel(s){const m=Math.floor(s.clock)%1440;const hh=Math.floor(m/60),mm=m%60;return `${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`}
export function drawHUD(c,W,H,s){
  const q=QUESTS[s.quest];
  // top-left: title + clock + weather
  panel(c,18,16,252,64);c.textAlign='left';c.fillStyle='#ffd166';c.font='bold 25px Georgia';c.fillText('SALTWIND VALE',36,47);
  c.fillStyle='#d9f0f2';c.font='16px Georgia';
  c.fillText(`${s.dusk>.55?'🌙':s.dusk>.2?'🌇':'☀'} ${clockLabel(s)}   ${s.raining?'🌧 rain over the vale':'🍃 sea breeze'}`,36,70);
  // compass strip (top centre): landmark ticks by bearing from player
  const cw=Math.min(430,W-620);if(cw>180){const cx0=W/2-cw/2;panel(c,cx0,16,cw,46);
    c.fillStyle='#fff3d6';c.font='bold 16px Georgia';c.textAlign='center';
    for(const [lab,ang] of [['N',-Math.PI/2],['E',0],['S',Math.PI/2],['W',Math.PI]]){
      let rel=((ang-s.player.a+Math.PI*3)%TAU)-Math.PI;const px=W/2+rel/(Math.PI/2)*(cw/2-16);
      if(px>cx0+14&&px<cx0+cw-14)c.fillText(lab,px,46)}
    for(const l of LANDMARKS){const ang=Math.atan2(l.y-s.player.y,l.x-s.player.x);
      let rel=((ang-s.player.a+Math.PI*3)%TAU)-Math.PI;const px=W/2+rel/(Math.PI/2)*(cw/2-16);
      if(px>cx0+12&&px<cx0+cw-12){c.font='15px Georgia';c.fillText(l.icon,px,35)}}
    c.fillStyle='#f2b544';c.beginPath();c.moveTo(W/2-7,18);c.lineTo(W/2+7,18);c.lineTo(W/2,30);c.fill()}
  // quest panel (left)
  if(q&&s.mode!=='win'){panel(c,18,96,332,168);
    c.textAlign='left';c.fillStyle='#f2b544';c.font='bold 15px Georgia';c.fillText(`★ ERRAND ${s.quest+1} OF 6`,36,124);
    c.fillStyle='#ffffff';c.font='bold 21px Georgia';wrap(c,q.title,36,152,298,24);
    c.fillStyle='#d9f0f2';c.font='16px Georgia';const yy=wrap(c,q.text,36,196,298,21);
    const dist=Math.round(Math.hypot(q.x-s.player.x,q.y-s.player.y)/10);
    c.fillStyle='#ffd166';c.font='bold 16px Georgia';
    let extra=q.collect?`  ·  🌼 ${s.petalsGot}/5`:q.braziers?`  ·  🔥 ${s.braziersLit}/3`:'';
    c.fillText(`➤ ${q.who} · ${dist} m${extra}`,36,Math.min(252,yy+26))}
  // minimap (top-right) with roads, river, landmarks, gold route, player arrow
  drawMinimap(c,W-248,16,230,172,s);
  // bottom-left: stamina / coins / discoveries
  panel(c,18,H-92,300,76);c.textAlign='left';c.fillStyle='#fff3d6';c.font='bold 17px Georgia';
  c.fillText(`🪙 ${s.coins}    🌼 ${s.petalsGot}/5    📍 ${s.discovered.size}/10 places`,36,H-62);
  rr(c,36,H-52,252,12,6);c.fillStyle='rgba(255,255,255,.22)';c.fill();
  rr(c,36,H-52,252*Math.max(0,s.player.stamina),12,6);c.fillStyle=s.player.stamina>.25?'#7cc47c':'#ef6f5c';c.fill();
  c.fillStyle='#d9f0f2';c.font='13px Georgia';c.fillText(s.player.driving?`🚗 salt-cart ${Math.abs(Math.round(s.cart.speed*3.6))} km/h`:'stamina — SHIFT to sprint',36,H-26);
  // bottom-right controls
  panel(c,W-330,H-92,312,76);c.fillStyle='#d9f0f2';c.font='15.5px Georgia';c.textAlign='left';
  c.fillText('WASD walk/drive · SHIFT sprint · E talk/cart',W-312,H-62);
  c.fillText('M map · click waypoint · wheel zoom · P pause',W-312,H-36);
  // interact prompt
  if(s.nearLabel&&!s.dialogue){c.font='bold 19px Georgia';const w=c.measureText(s.nearLabel).width+44;
    panel(c,W/2-w/2,H-152,w,46);c.fillStyle='#ffd166';c.textAlign='center';c.fillText(s.nearLabel,W/2,H-122)}
  // dialogue box
  if(s.dialogue){panel(c,W/2-360,H-196,720,128);c.textAlign='left';
    c.fillStyle='#ffd166';c.font='bold 20px Georgia';c.fillText(s.dialogue.name,W/2-328,H-160);
    c.fillStyle='#ffffff';c.font='19px Georgia';wrap(c,s.dialogue.text,W/2-328,H-128,656,25);
    c.fillStyle='#9fd8de';c.font='14px Georgia';c.textAlign='right';c.fillText('E / click to continue ▸',W/2+328,H-84)}
  // toast + banner
  if(s.toast&&s.t<s.toast.until){c.font='bold 19px Georgia';const w=c.measureText(s.toast.text).width+48;
    panel(c,W/2-w/2,84,w,48);c.fillStyle='#fff3d6';c.textAlign='center';c.fillText(s.toast.text,W/2,115)}
  if(s.banner&&s.t<s.banner.until){const a=Math.min(1,(s.banner.until-s.t)/.6);
    c.save();c.globalAlpha=a;panel(c,W/2-310,H-238,620,104);
    c.fillStyle='#ffd166';c.font='bold 34px Georgia';c.textAlign='center';c.fillText(s.banner.text,W/2,H-190);
    c.fillStyle='#ffffff';c.font='19px Georgia';c.fillText(s.banner.sub,W/2,H-156);c.restore()}
}
function mapBase(c,x,y,w,h,s,labels){
  const sx=w/WORLD.w,sy=h/WORLD.h,P=(px,py)=>[x+px*sx,y+py*sy];
  rr(c,x,y,w,h,14);c.save();c.clip();
  c.fillStyle='#8fbf6d';c.fillRect(x,y,w,h);
  c.fillStyle='#35b6c4';c.fillRect(x,y+2420*sy,w,h);                       // sea
  c.beginPath();c.ellipse(...P(700,560),430*sx,260*sy,0,0,TAU);c.fillStyle='#39aec2';c.fill(); // lake
  c.beginPath();c.ellipse(...P(3150,1180),520*sx,430*sy,0,0,TAU);c.fillStyle='#e3c184';c.fill(); // ruins sand
  c.beginPath();c.ellipse(...P(1750,620),620*sx,400*sy,0,0,TAU);c.fillStyle='#5d9a5e';c.fill();
  c.strokeStyle='#2aa7b8';c.lineWidth=Math.max(4,150*sx);c.lineCap='round';c.beginPath();
  RIVER.forEach((p,i)=>{const[px,py]=P(p[0],p[1]);i?c.lineTo(px,py):c.moveTo(px,py)});c.stroke();
  c.strokeStyle='#ecd3a0';c.lineWidth=Math.max(2.5,46*sx);
  for(const road of ROADS){c.beginPath();road.forEach((p,i)=>{const[px,py]=P(p[0],p[1]);i?c.lineTo(px,py):c.moveTo(px,py)});c.stroke()}
  // gold route to current errand
  const q=QUESTS[s.quest];
  if(q&&s.mode!=='win'){const route=routeTo(s.player.x,s.player.y,q.x,q.y);
    c.strokeStyle='#f2b544';c.lineWidth=labels?5:4;c.setLineDash([10,8]);c.beginPath();
    route.forEach((p,i)=>{const[px,py]=P(p[0],p[1]);i?c.lineTo(px,py):c.moveTo(px,py)});c.stroke();c.setLineDash([]);
    const[qx,qy]=P(q.x,q.y);drawStar(c,qx,qy,labels?17:13,'#f2b544','#8a5a08')}
  for(const l of LANDMARKS){const[px,py]=P(l.x,l.y);
    c.beginPath();c.arc(px,py,labels?13:8,0,TAU);c.fillStyle=s.discovered.has(l.id)?'#fff3d6':'rgba(255,243,214,.55)';c.fill();
    c.strokeStyle='#17323b';c.lineWidth=2;c.stroke();c.font=`${labels?17:12}px Georgia`;c.textAlign='center';c.fillText(l.icon,px,py+(labels?6:4));
    if(labels){c.font='bold 16px Georgia';c.fillStyle='#17323b';
      const tw=c.measureText(l.name).width;rr(c,px-tw/2-7,py+16,tw+14,24,8);c.fillStyle='rgba(255,243,214,.92)';c.fill();
      c.fillStyle='#17323b';c.fillText(l.name,px,py+33)}}
  if(s.waypoint){const[px,py]=P(s.waypoint.x,s.waypoint.y);drawStar(c,px,py,11,'#ef6f5c','#8f2f22')}
  const[px,py]=P(s.player.x,s.player.y);
  c.save();c.translate(px,py);c.rotate(s.player.a);c.beginPath();c.moveTo(13,0);c.lineTo(-9,-8);c.lineTo(-5,0);c.lineTo(-9,8);c.closePath();
  c.fillStyle='#ef6f5c';c.fill();c.strokeStyle='#ffffff';c.lineWidth=2.4;c.stroke();c.restore();
  c.restore();rr(c,x,y,w,h,14);c.strokeStyle='rgba(242,181,68,.95)';c.lineWidth=3;c.stroke();
}
function drawMinimap(c,x,y,w,h,s){
  panel(c,x-8,y-8,w+16,h+38);mapBase(c,x,y,w,h,s,false);
  c.fillStyle='#ffd166';c.font='bold 14px Georgia';c.textAlign='left';c.fillText('MAP · M',x+2,y+h+22);
  const q=QUESTS[s.quest];c.fillStyle='#d9f0f2';c.textAlign='right';
  c.fillText(q?`★ ${Math.round(Math.hypot(q.x-s.player.x,q.y-s.player.y)/10)} m`:'★ festival!',x+w-2,y+h+22);
}
export function drawFullMap(c,W,H,s){
  c.fillStyle='rgba(10,32,42,.72)';c.fillRect(0,0,W,H);
  let w=Math.min(W-140,1060),h=w*WORLD.h/WORLD.w;if(h>H-190){h=H-190;w=h*WORLD.w/WORLD.h}const x=(W-w)/2,y=(H-h)/2+22;
  panel(c,x-22,y-58,w+44,h+104);
  c.fillStyle='#ffd166';c.font='bold 32px Georgia';c.textAlign='center';c.fillText('🗺  Saltwind Vale',W/2,y-20);
  mapBase(c,x,y,w,h,s,true);
  const q=QUESTS[s.quest];
  c.fillStyle='#ffffff';c.font='18px Georgia';
  c.fillText(q?`Gold dashes = your route · ★ ${q.title} · red arrow = you · M / ESC to close`:'M / ESC to close',W/2,y+h+34);
}
export function drawTitle(c,W,H,s){
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(10,40,54,.18)');g.addColorStop(.62,'rgba(10,40,54,.05)');g.addColorStop(1,'rgba(10,40,54,.62)');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  c.textAlign='center';
  c.font='bold 30px Georgia';c.fillStyle='#ffd166';c.fillText('✦  AN OPEN-WORLD ERRAND ADVENTURE  ✦',W/2,86);
  c.font='bold 96px Georgia';c.lineWidth=10;c.strokeStyle='rgba(13,42,52,.85)';
  c.strokeText('SALTWIND VALE',W/2,182);c.fillStyle='#fff3d6';c.fillText('SALTWIND VALE',W/2,182);
  c.font='italic 25px Georgia';c.fillStyle='#eaf7f5';
  c.fillText('Cross a living coastal valley on foot and by salt-cart — six errands before the festival lanterns fade.',W/2,226);
  const cards=[['🗺','Explore','10 landmarks, one gold route'],['🚗','Drive','the red salt-cart over Heron Bridge'],['★','Six errands','parcel · petals · shrine flames']];
  cards.forEach((card,i)=>{const x=W/2-470+i*320;panel(c,x,H-248,300,104);
    c.font='34px Georgia';c.fillText(card[0],x+150,H-204);c.fillStyle='#ffd166';c.font='bold 22px Georgia';c.fillText(card[1],x+150,H-172);
    c.fillStyle='#d9f0f2';c.font='16px Georgia';c.fillText(card[2],x+150,H-146)});
  const pulse=1+Math.sin(s.t*3.4)*.035;c.save();c.translate(W/2,H-92);c.scale(pulse,pulse);
  rr(c,-230,-34,460,68,34);c.fillStyle='#ef6f5c';c.fill();c.strokeStyle='#ffd166';c.lineWidth=3.5;c.stroke();
  c.fillStyle='#ffffff';c.font='bold 27px Georgia';c.fillText('▶  START THE ERRANDS  (Enter)',0,10);c.restore();
  c.fillStyle='#d9f0f2';c.font='16px Georgia';c.fillText('WASD walk · SHIFT sprint · E talk / drive · M map · mouse click sets a waypoint · wheel zooms',W/2,H-18);
}
export function drawWin(c,W,H,s){
  c.fillStyle='rgba(10,32,42,.55)';c.fillRect(0,0,W,H);
  panel(c,W/2-360,H/2-270,720,540);c.textAlign='center';
  c.font='52px Georgia';c.fillText('🎪',W/2,H/2-196);
  c.fillStyle='#ffd166';c.font='bold 46px Georgia';c.fillText('THE FESTIVAL BEGINS!',W/2,H/2-138);
  c.fillStyle='#ffffff';c.font='italic 20px Georgia';
  wrap(c,'Parcel delivered, garlands hung, shrine lit — and the whole vale is dancing under your lanterns.',W/2-300,H/2-96,600,27);
  const mins=Math.floor(s.elapsed/60),secs=Math.floor(s.elapsed%60);
  const stars=s.coins>=18&&s.discovered.size>=8?3:s.coins>=9?2:1;
  for(let i=0;i<3;i++)drawStar(c,W/2-84+i*84,H/2+8,36,i<stars?'#f2b544':'rgba(255,255,255,.25)','#a86e12');
  c.fillStyle='#d9f0f2';c.font='21px Georgia';
  c.fillText(`⏱ ${mins}:${String(secs).padStart(2,'0')}      🪙 ${s.coins} coins      📍 ${s.discovered.size}/10 places found`,W/2,H/2+84);
  c.fillText(`🌼 ${s.petalsGot}/5 sunpetals      🔥 ${s.braziersLit}/3 shrine flames      Score ${s.score}`,W/2,H/2+122);
  rr(c,W/2-200,H/2+158,400,62,31);c.fillStyle='#ef6f5c';c.fill();c.strokeStyle='#ffd166';c.lineWidth=3;c.stroke();
  c.fillStyle='#fff';c.font='bold 24px Georgia';c.fillText('↻  PLAY AGAIN  (R)',W/2,H/2+198);
}
export function drawPause(c,W,H){c.fillStyle='rgba(10,32,42,.55)';c.fillRect(0,0,W,H);panel(c,W/2-250,H/2-110,500,220);
  c.textAlign='center';c.fillStyle='#ffd166';c.font='bold 40px Georgia';c.fillText('⏸ PAUSED',W/2,H/2-30);
  c.fillStyle='#fff';c.font='19px Georgia';c.fillText('P resume · M map · R restart · N mute',W/2,H/2+22);
  c.fillText('WASD walk/drive · SHIFT sprint · E interact',W/2,H/2+56)}
