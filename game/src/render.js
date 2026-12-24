// Saltwind Vale — world renderer: terrain, river, roads, landmarks, people, cart, weather.
import { WORLD, LANDMARKS, NPCS, QUESTS } from './config.js';
import { ROADS,RIVER,HOUSES,TREES,FLOWERS,ROCKS,GRASS,LAMPS,FENCES,MOUNTAINS,COINS,PETALS,BRAZIERS,DEER,GEESE,BOATS } from './world.js';
const TAU=Math.PI*2;
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function ellipse(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill()}
function poly(c,pts,col){c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}
function line(c,pts,col,w,dash){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.setLineDash(dash||[]);c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.setLineDash([])}
export function drawWorld(c,W,H,s){
  const z=s.cam.zoom,cx=s.cam.x,cy=s.cam.y;
  const X=x=>(x-cx)*z+W/2, Y=y=>(y-cy)*z+H/2;
  const view={l:cx-W/2/z-160,r:cx+W/2/z+160,t:cy-H/2/z-220,b:cy+H/2/z+160};
  const inV=(x,y,m=120)=>x>view.l-m&&x<view.r+m&&y>view.t-m&&y<view.b+m;
  // --- terrain base + biomes (drawn in screen space via transform) ---
  c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-cx,-cy);
  const g=c.createLinearGradient(0,0,0,WORLD.h);g.addColorStop(0,'#8fbf6d');g.addColorStop(.55,'#79b657');g.addColorStop(1,'#a8c66a');
  c.fillStyle=g;c.fillRect(-400,-400,WORLD.w+800,WORLD.h+800);
  ellipse(c,1050,1080,560,380,'#a5d977');            // sunpetal meadow
  ellipse(c,1750,620,620,400,'#5d9a5e');             // pinewhisper wood floor
  ellipse(c,3150,1180,520,430,'#e3c184');            // amber ruins sand
  ellipse(c,2750,620,560,420,'#b9c9a8');             // shrine highland
  ellipse(c,700,560,620,380,'#8fc46f');
  // farm fields with crop stripes
  for(const [fx,fy,fw,fh,col] of [[760,1380,420,240,'#d9b95c'],[1280,900,360,220,'#c9d66a'],[2250,820,400,230,'#d9b95c'],[420,1500,330,210,'#b7d977']]){
    c.fillStyle=col;c.fillRect(fx,fy,fw,fh);c.strokeStyle='rgba(120,90,30,.35)';c.lineWidth=5;
    for(let i=1;i<8;i++){c.beginPath();c.moveTo(fx,fy+fh*i/8);c.lineTo(fx+fw,fy+fh*i/8);c.stroke()}}
  // coast sand + sea
  c.fillStyle='#f0d49a';c.fillRect(-400,2330,WORLD.w+800,130);
  const sea=c.createLinearGradient(0,2420,0,3000);sea.addColorStop(0,'#35b6c4');sea.addColorStop(1,'#0f6f96');
  c.fillStyle=sea;c.fillRect(-400,2420,WORLD.w+800,700);
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=5;
  for(let i=0;i<26;i++){const wx=((i*173+s.t*36)%(WORLD.w+300))-150,wy=2460+(i%5)*46+Math.sin(s.t*1.4+i)*5;
    c.beginPath();c.arc(wx,wy,26,.15*Math.PI,.85*Math.PI);c.stroke()}
  // mirror lake
  ellipse(c,700,560,430,260,'#39aec2');ellipse(c,700,545,390,228,'#63c7d4');
  c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=4;
  for(let i=0;i<9;i++){c.beginPath();c.arc(430+i*70,500+((i*37)%120)+Math.sin(s.t*1.6+i)*4,22,.1*Math.PI,.9*Math.PI);c.stroke()}
  // river Liss
  line(c,RIVER,'#f0d49a',215);line(c,RIVER,'#2aa7b8',178);line(c,RIVER,'#57c3d2',120);
  c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=5;
  for(let i=0;i<22;i++){const p=RIVER[i%(RIVER.length-1)],q=RIVER[i%(RIVER.length-1)+1],f=((i*.37+s.t*.05)%1);
    const wx=p[0]+(q[0]-p[0])*f+Math.sin(i*7)*38,wy=p[1]+(q[1]-p[1])*f;c.beginPath();c.arc(wx,wy,24,.1*Math.PI,.9*Math.PI);c.stroke()}
  // festival plaza + harbor quay
  ellipse(c,1180,1980,300,215,'#e8cf9e');ellipse(c,1180,1980,255,178,'#f4e2b8');
  c.fillStyle='#9a7a52';c.fillRect(330,2330,700,44);
  for(let i=0;i<14;i++){c.fillStyle=i%2?'#8a6a44':'#a9885c';c.fillRect(330+i*50,2330,48,44)}
  // roads: pale dirt with darker edge + centre stones
  for(const road of ROADS){line(c,road,'#c8a468',64);line(c,road,'#ecd3a0',50);line(c,road,'rgba(160,120,70,.5)',6,[2,34])}
  // Heron Bridge: planks, rails, posts over the river
  c.save();c.translate(2050,1650);c.rotate(-.08);
  c.fillStyle='#8a5f36';c.fillRect(-190,-52,380,104);c.fillStyle='#a97644';
  for(let i=0;i<13;i++)c.fillRect(-186+i*30,-50,24,100);
  c.fillStyle='#6e4a28';c.fillRect(-196,-66,392,14);c.fillRect(-196,52,392,14);
  for(let i=0;i<7;i++){c.fillRect(-190+i*62,-78,12,34);c.fillRect(-190+i*62,44,12,34)}
  c.restore();
  // grass tufts + flowers + fences (ground detail)
  c.strokeStyle='rgba(46,107,79,.55)';c.lineWidth=3;
  for(const t of GRASS){if(!inV(t.x,t.y,30))continue;c.beginPath();c.moveTo(t.x,t.y);c.lineTo(t.x+t.a*10,t.y-t.s);c.moveTo(t.x+5,t.y);c.lineTo(t.x+5-t.a*8,t.y-t.s*.8);c.stroke()}
  for(const f of FLOWERS){if(!inV(f.x,f.y,30))continue;ellipse(c,f.x,f.y,f.s,f.s,f.c)}
  for(const f of FENCES){if(!inV(f.x,f.y))continue;c.save();c.translate(f.x,f.y);c.rotate(f.a);c.fillStyle='#8a6a44';c.fillRect(-22,-4,44,7);c.fillRect(-20,-16,7,30);c.fillRect(13,-16,7,30);c.restore()}
  // mountains (north horizon + shrine peak)
  for(const m of MOUNTAINS){if(!inV(m.x,m.y,320))continue;
    poly(c,[[m.x-m.s,m.y+m.s*.72],[m.x,m.y-m.s],[m.x+m.s,m.y+m.s*.72]],'#7d94a6');
    poly(c,[[m.x,m.y-m.s],[m.x+m.s,m.y+m.s*.72],[m.x+m.s*.25,m.y+m.s*.72]],'#5f7c92');
    poly(c,[[m.x-m.s*.34,m.y-m.s*.42],[m.x,m.y-m.s],[m.x+m.s*.34,m.y-m.s*.42],[m.x+m.s*.12,m.y-m.s*.3],[m.x,m.y-m.s*.46],[m.x-m.s*.14,m.y-m.s*.3]],'#ffffff')}
  // boats bobbing at the quay
  for(const b of BOATS){const by=b.y+Math.sin(s.t*1.5+b.ph)*6;c.save();c.translate(b.x,by);c.rotate(Math.sin(s.t+b.ph)*.04);
    poly(c,[[-62,0],[62,0],[40,30],[-40,30]],b.c);c.fillStyle='#6e4a28';c.fillRect(-3,-86,6,88);
    poly(c,[[4,-84],[4,-8],[52,-8]],'#fff6e0');poly(c,[[-4,-74],[-4,-8],[-42,-8]],'#ffe3b3');c.restore()}
  // coins + sunpetals (sparkle loot)
  for(const coin of COINS){if(coin.got||!inV(coin.x,coin.y))continue;const bob=Math.sin(s.t*3+coin.x)*4;
    ellipse(c,coin.x,coin.y+12,13,5,'rgba(0,0,0,.18)');ellipse(c,coin.x,coin.y+bob,12,12,'#f2b544');ellipse(c,coin.x,coin.y+bob,8,8,'#ffd166');
    c.fillStyle='#a86e12';c.font='bold 12px Georgia';c.textAlign='center';c.fillText('¢',coin.x,coin.y+bob+4)}
  for(const p of PETALS){if(p.got||!inV(p.x,p.y))continue;const bob=Math.sin(s.t*2.6+p.x)*5;
    const glow=c.createRadialGradient(p.x,p.y+bob,2,p.x,p.y+bob,42);glow.addColorStop(0,'rgba(255,209,102,.85)');glow.addColorStop(1,'rgba(255,209,102,0)');
    c.fillStyle=glow;c.beginPath();c.arc(p.x,p.y+bob,42,0,TAU);c.fill();
    for(let i=0;i<6;i++){const a=i/6*TAU+s.t*.6;ellipse(c,p.x+Math.cos(a)*11,p.y+bob+Math.sin(a)*11,9,6,'#ffd166')}
    ellipse(c,p.x,p.y+bob,7,7,'#ef6f5c')}
  // --- sorted uprights: houses, trees, lamps, people, landmarks, player, cart ---
  const ents=[];
  for(const h of HOUSES)if(inV(h.x,h.y,220))ents.push({y:h.y+h.h/2,f:()=>drawHouse(c,h,s)});
  for(const t of TREES)if(inV(t.x,t.y,160))ents.push({y:t.y,f:()=>drawTree(c,t,s)});
  for(const r of ROCKS)if(inV(r.x,r.y)&&r.s>15)ents.push({y:r.y,f:()=>{ellipse(c,r.x,r.y+r.s*.4,r.s,r.s*.42,'rgba(0,0,0,.16)');ellipse(c,r.x,r.y,r.s,r.s*.72,'#93a3ad');ellipse(c,r.x-r.s*.25,r.y-r.s*.25,r.s*.55,r.s*.4,'#b4c2ca')}});
  for(const l of LAMPS)if(inV(l.x,l.y))ents.push({y:l.y,f:()=>drawLamp(c,l,s)});
  for(const d of DEER)if(inV(d.x,d.y))ents.push({y:d.y,f:()=>drawDeer(c,d,s)});
  for(const gp of GEESE)ents.push({y:gp.y,f:()=>drawGoose(c,gp,s)});
  for(const n of NPCS)if(inV(n.x,n.y,200))ents.push({y:n.y,f:()=>{drawPerson(c,n.x,n.y,n.coat,n.hair,Math.sin(s.t*1.6+n.x)*.12,1,false);drawNameTag(c,n.x,n.y-92,n.name)}});
  ents.push({y:1420+70,f:()=>drawWindmill(c,1620,1420,s)});
  ents.push({y:2050+70,f:()=>drawLighthouse(c,3050,2050,s)});
  ents.push({y:620+60,f:()=>drawShrine(c,s)});
  ents.push({y:1180+60,f:()=>drawRuins(c,s)});
  ents.push({y:1980+40,f:()=>drawFestival(c,s)});
  if(!s.player.driving)ents.push({y:s.cart.y+16,f:()=>drawCart(c,s.cart,s,false)});
  ents.push({y:s.player.y+16,f:()=>s.player.driving?drawCart(c,s.cart,s,true):drawPerson(c,s.player.x,s.player.y,'#177e89','#2a1c12',s.player.walk,1.12,true,s.player.a)});
  ents.sort((a,b)=>a.y-b.y).forEach(e=>e.f());
  // quest objective beam + bouncing star (world space)
  const q=QUESTS[s.quest];
  if(q&&s.mode!=='win'){const bob=Math.sin(s.t*3.2)*12;
    const beam=c.createLinearGradient(0,q.y-330,0,q.y);beam.addColorStop(0,'rgba(242,181,68,0)');beam.addColorStop(1,'rgba(242,181,68,.45)');
    c.fillStyle=beam;c.fillRect(q.x-17,q.y-330,34,330);
    ellipse(c,q.x,q.y,44+Math.sin(s.t*3.2)*7,15,'rgba(242,181,68,.5)');
    drawStar(c,q.x,q.y-150+bob,30,'#f2b544','#a86e12')}
  if(s.waypoint){drawStar(c,s.waypoint.x,s.waypoint.y-56+Math.sin(s.t*4)*7,17,'#ef6f5c','#8f2f22');
    c.strokeStyle='rgba(239,111,92,.8)';c.lineWidth=4;c.beginPath();c.arc(s.waypoint.x,s.waypoint.y,24+Math.sin(s.t*4)*5,0,TAU);c.stroke()}
  c.restore();
  // drifting cloud shadows + birds + dusk fireflies / rain (screen space)
  c.fillStyle='rgba(20,50,60,.10)';
  for(let i=0;i<5;i++){const px=((i*479+s.t*17)%(W+520))-260,py=90+i*137%Math.max(200,H-160);ellipse(c,px,py,190,52,'rgba(20,50,60,.10)');ellipse(c,px+110,py+22,130,40,'rgba(20,50,60,.08)')}
  c.strokeStyle='rgba(23,50,59,.75)';c.lineWidth=2.6;
  for(let i=0;i<7;i++){const bx=((i*263+s.t*44)%(W+160))-80,by=64+((i*53)%130)+Math.sin(s.t*2+i)*7,fl=Math.sin(s.t*9+i*2)*6;
    c.beginPath();c.moveTo(bx-13,by+fl);c.quadraticCurveTo(bx-4,by-6,bx,by);c.quadraticCurveTo(bx+4,by-6,bx+13,by+fl);c.stroke()}
  const dusk=s.dusk; // 0 day .. 1 night
  if(dusk>.25){for(let i=0;i<46;i++){const fx=(i*197+Math.sin(s.t*.9+i*3)*36)%W,fy=(i*149+Math.cos(s.t*.7+i)*28)%H;
    ellipse(c,fx,fy,2.6,2.6,`rgba(255,224,130,${.35+.55*Math.abs(Math.sin(s.t*2+i))})`)}}
  if(s.raining){c.strokeStyle='rgba(190,230,245,.55)';c.lineWidth=2;c.beginPath();
    for(let i=0;i<130;i++){const rx=(i*131+s.t*620)%W,ry=(i*197+s.t*900)%H;c.moveTo(rx,ry);c.lineTo(rx-7,ry+22)}c.stroke()}
  // day-cycle tint + vignette
  if(dusk>0){c.fillStyle=`rgba(24,26,74,${dusk*.34})`;c.fillRect(0,0,W,H);
    const warm=c.createLinearGradient(0,0,0,H);warm.addColorStop(0,`rgba(255,122,60,${dusk*.16})`);warm.addColorStop(1,'rgba(255,122,60,0)');c.fillStyle=warm;c.fillRect(0,0,W,H)}
  const vg=c.createRadialGradient(W/2,H/2,Math.min(W,H)*.42,W/2,H/2,Math.max(W,H)*.78);
  vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(10,30,38,.34)');c.fillStyle=vg;c.fillRect(0,0,W,H);
  return {X,Y};
}
export function drawStar(c,x,y,r,fill,edge){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rad=i%2?r*.48:r;const px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad;i?c.lineTo(px,py):c.moveTo(px,py)}c.closePath();c.fillStyle=fill;c.fill();c.lineWidth=3;c.strokeStyle=edge;c.stroke()}
function drawNameTag(c,x,y,name){c.font='bold 17px Georgia';const w=c.measureText(name).width+22;rr(c,x-w/2,y-16,w,27,13);c.fillStyle='rgba(16,44,54,.82)';c.fill();c.strokeStyle='rgba(242,181,68,.85)';c.lineWidth=2;c.stroke();c.fillStyle='#fff3d6';c.textAlign='center';c.fillText(name,x,y+4)}
function drawHouse(c,h,s){
  ellipse(c,h.x,h.y+h.h/2+8,h.w*.62,15,'rgba(0,0,0,.18)');
  c.fillStyle=h.wall;c.fillRect(h.x-h.w/2,h.y-h.h/2,h.w,h.h);
  c.fillStyle='rgba(0,0,0,.10)';c.fillRect(h.x+h.w/2-14,h.y-h.h/2,14,h.h);
  poly(c,[[h.x-h.w/2-13,h.y-h.h/2+4],[h.x,h.y-h.h/2-46],[h.x+h.w/2+13,h.y-h.h/2+4]],h.roof);
  poly(c,[[h.x,h.y-h.h/2-46],[h.x+h.w/2+13,h.y-h.h/2+4],[h.x+8,h.y-h.h/2+4]],'rgba(0,0,0,.16)');
  c.fillStyle='#6e4a28';rr(c,h.x-12,h.y+h.h/2-40,24,40,9);c.fill();ellipse(c,h.x+6,h.y+h.h/2-20,3,3,'#f2b544');
  for(const wx of[h.x-h.w/2+17,h.x+h.w/2-17]){c.fillStyle=s.dusk>.3?'#ffd166':'#bfe6ef';rr(c,wx-10,h.y-8,20,22,4);c.fill();c.strokeStyle='#6e4a28';c.lineWidth=3;c.stroke();
    c.fillStyle='#ef6f5c';c.fillRect(wx-12,h.y+14,24,7)}
  if(h.label)drawNameTag(c,h.x,h.y-h.h/2-66,h.label);
}
function drawTree(c,t,s){
  ellipse(c,t.x+8,t.y+6,34*t.s,11*t.s,'rgba(0,0,0,.18)');
  c.fillStyle='#6e4a28';c.fillRect(t.x-5*t.s,t.y-34*t.s,10*t.s,38*t.s);
  if(t.pine){for(let i=0;i<3;i++){const w=(58-i*14)*t.s,y0=t.y-(30+i*34)*t.s;
    poly(c,[[t.x-w/2,y0],[t.x,y0-58*t.s],[t.x+w/2,y0]],i%2?'#2e6b4f':'#35795a')}}
  else{const sway=Math.sin(s.t*1.2+t.x)*2;
    ellipse(c,t.x+sway,t.y-72*t.s,42*t.s,38*t.s,'#4d9455');ellipse(c,t.x-30*t.s+sway,t.y-50*t.s,30*t.s,27*t.s,'#5da862');
    ellipse(c,t.x+30*t.s+sway,t.y-52*t.s,31*t.s,28*t.s,'#67b56b');ellipse(c,t.x-12*t.s+sway,t.y-88*t.s,26*t.s,22*t.s,'#7cc47c');
    c.fillStyle='#ef6f5c';for(let i=0;i<5;i++)ellipse(c,t.x+Math.sin(t.x+i*2.4)*30*t.s,t.y-(55+((i*23)%44))*t.s,4.5,4.5,'#ef6f5c')}
}
function drawLamp(c,l,s){
  c.fillStyle='#31424c';c.fillRect(l.x-3,l.y-52,6,54);ellipse(c,l.x,l.y-60,11,13,'#31424c');
  const lit=s.dusk>.2;ellipse(c,l.x,l.y-60,7,9,lit?'#ffd166':'#dfeef2');
  if(lit){const g=c.createRadialGradient(l.x,l.y-60,4,l.x,l.y-60,74);g.addColorStop(0,'rgba(255,209,102,.5)');g.addColorStop(1,'rgba(255,209,102,0)');c.fillStyle=g;c.beginPath();c.arc(l.x,l.y-60,74,0,TAU);c.fill()}
}
export function drawPerson(c,x,y,coat,hair,walk,sc=1,hero=false,face=0){
  const bob=Math.abs(Math.sin(walk))*4,sw=Math.sin(walk)*11;
  ellipse(c,x,y+6,24*sc,8*sc,'rgba(0,0,0,.22)');
  c.save();c.translate(x,y-bob);c.scale(sc,sc);
  c.strokeStyle='#33424e';c.lineWidth=9;c.lineCap='round';
  c.beginPath();c.moveTo(-6,-26);c.lineTo(-6+sw,-2);c.moveTo(7,-26);c.lineTo(7-sw,-2);c.stroke();      // legs
  c.fillStyle='#5a3a22';ellipse(c,-6+sw,0,8,4.5,'#5a3a22');ellipse(c,7-sw,0,8,4.5,'#5a3a22');        // boots
  poly(c,[[-17,-24],[17,-24],[13,-62],[-13,-62]],coat);                                                 // coat
  c.fillStyle='rgba(255,255,255,.22)';c.fillRect(-13,-62,7,38);
  c.strokeStyle=coat;c.lineWidth=9;
  c.beginPath();c.moveTo(-14,-56);c.lineTo(-21,-32-sw*.7);c.moveTo(14,-56);c.lineTo(21,-32+sw*.7);c.stroke(); // arms
  ellipse(c,-21,-30-sw*.7,5.5,5.5,'#f2c49b');ellipse(c,21,-30+sw*.7,5.5,5.5,'#f2c49b');
  if(hero){c.fillStyle='#c94f42';rr(c,-11,-64,22,30,7);c.fill();c.fillStyle='#f2b544';c.fillRect(-11,-46,22,6); // backpack
    c.strokeStyle='#ef6f5c';c.lineWidth=7;c.beginPath();c.moveTo(8,-66);c.quadraticCurveTo(30,-58+Math.sin(walk*1.4)*5,38,-44+Math.sin(walk*1.4)*7);c.stroke()} // scarf
  ellipse(c,0,-76,15,16,'#f2c49b');                                                                      // head
  c.fillStyle=hair;c.beginPath();c.arc(0,-82,15.5,Math.PI*.95,Math.PI*2.05);c.fill();c.fillRect(-15.5,-84,31,7);
  if(hero){ellipse(c,0,-90,19,7,'#f2b544');poly(c,[[-13,-90],[0,-108],[13,-90]],'#f2b544')}             // straw hat
  c.fillStyle='#26333c';ellipse(c,-5,-75,2.2,2.8,'#26333c');ellipse(c,5,-75,2.2,2.8,'#26333c');
  c.strokeStyle='#b06a4a';c.lineWidth=2.4;c.beginPath();c.arc(0,-69,5,.15*Math.PI,.85*Math.PI);c.stroke();
  c.restore();
}
function drawCart(c,cart,s,driven){
  c.save();c.translate(cart.x,cart.y);c.rotate(cart.a);
  ellipse(c,4,16,72,20,'rgba(0,0,0,.24)');
  for(const[wx,wy]of[[-38,-30],[38,-30],[-38,30],[38,30]]){ellipse(c,wx,wy,17,17,'#2c2c30');ellipse(c,wx,wy,8,8,'#c9d4da')}
  rr(c,-58,-34,116,68,16);c.fillStyle='#c0392b';c.fill();rr(c,-58,-34,116,26,16);c.fillStyle='#e2574c';c.fill();
  rr(c,-30,-24,58,48,10);c.fillStyle='#7fd4e0';c.fill();c.fillStyle='rgba(255,255,255,.55)';poly(c,[[-24,-20],[-2,-20],[-18,20],[-28,20]],'rgba(255,255,255,.5)');
  rr(c,34,-20,20,40,7);c.fillStyle='#f2b544';c.fill();                       // salt sacks / cargo
  ellipse(c,-52,0,9,13,'#ffd166');ellipse(c,58,-22,6,8,'#fff3d6');ellipse(c,58,22,6,8,'#fff3d6'); // lanterns
  if(driven)drawPerson(c,-4,-6,'#177e89','#2a1c12',0,.92,true);
  c.restore();
  if(driven||s.quest===3)drawNameTag(c,cart.x,cart.y-96,driven?'Salt-cart · SPACE brake':'Red salt-cart — press E');
}
function drawWindmill(c,x,y,s){
  ellipse(c,x,y+64,86,20,'rgba(0,0,0,.18)');
  poly(c,[[x-52,y+64],[x-34,y-150],[x+34,y-150],[x+52,y+64]],'#f6ead2');
  poly(c,[[x+8,y-150],[x+34,y-150],[x+52,y+64],[x+16,y+64]],'rgba(160,120,80,.28)');
  poly(c,[[x-46,y-146],[x,y-196],[x+46,y-146]],'#7a5c3e');
  c.fillStyle='#6e4a28';rr(c,x-14,y+14,28,50,12);c.fill();
  c.fillStyle=s.dusk>.3?'#ffd166':'#bfe6ef';rr(c,x-11,y-96,22,28,5);c.fill();rr(c,x-11,y-46,22,24,5);c.fill();
  c.save();c.translate(x,y-158);c.rotate(s.t*.55);
  for(let i=0;i<4;i++){c.rotate(Math.PI/2);c.fillStyle='#fff6e0';poly(c,[[0,0],[16,-118],[44,-104],[10,-8]],'#fff6e0');
    c.strokeStyle='#8a6a44';c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.lineTo(24,-112);c.stroke()}
  c.restore();ellipse(c,x,y-158,13,13,'#6e4a28');
  drawNameTag(c,x,y-232,'Tiller Windmill');
}
function drawLighthouse(c,x,y,s){
  ellipse(c,x,y+66,92,22,'rgba(0,0,0,.2)');
  for(let i=0;i<6;i++){const w0=58-i*5,w1=58-(i+1)*5,y0=y+64-i*44;
    poly(c,[[x-w0,y0],[x-w1,y0-44],[x+w1,y0-44],[x+w0,y0]],i%2?'#ffffff':'#d94f3d')}
  c.fillStyle='#31424c';c.fillRect(x-36,y-222,72,16);rr(c,x-26,y-262,52,44,8);c.fillStyle='#ffd166';c.fill();
  c.strokeStyle='#31424c';c.lineWidth=5;c.strokeRect(x-26,y-262,52,44);
  poly(c,[[x-38,y-260],[x,y-302],[x+38,y-260]],'#31424c');
  const a=s.t*.7;c.save();c.globalAlpha=.30+.22*s.dusk;
  poly(c,[[x,y-240],[x+Math.cos(a)*560,y-240+Math.sin(a)*190],[x+Math.cos(a+.16)*560,y-240+Math.sin(a+.16)*190]],'#ffe9a3');c.restore();
  c.fillStyle='#6e4a28';rr(c,x-13,y+18,26,46,11);c.fill();
  drawNameTag(c,x,y-336,'Saltwind Light');
}
function drawShrine(c,s){
  const x=2750,y=620;ellipse(c,x,y+58,190,34,'rgba(0,0,0,.16)');
  c.fillStyle='#cfd8dc';c.fillRect(x-150,y+34,300,26);c.fillStyle='#aebec6';c.fillRect(x-118,y+8,236,28);
  for(const px of[x-104,x+104]){c.fillStyle='#c0392b';c.fillRect(px-11,y-150,22,168)}
  c.fillStyle='#c0392b';c.fillRect(x-148,y-176,296,22);c.fillRect(x-118,y-128,236,15);
  poly(c,[[x-160,y-176],[x,y-214],[x+160,y-176]],'#8f2f22');
  ellipse(c,x,y-92,17,17,'#f2b544');drawStar(c,x,y-92,12,'#fff3d6','#a86e12');
  for(const b of BRAZIERS){c.fillStyle='#5a4632';poly(c,[[b.x-22,b.y],[b.x+22,b.y],[b.x+12,b.y+34],[b.x-12,b.y+34]],'#5a4632');
    if(b.lit){const fl=Math.sin(s.t*11+b.x)*5;poly(c,[[b.x-15,b.y],[b.x,b.y-52-fl],[b.x+15,b.y]],'#ff8c42');
      poly(c,[[b.x-8,b.y],[b.x,b.y-34-fl],[b.x+8,b.y]],'#ffd166');
      const g=c.createRadialGradient(b.x,b.y-24,4,b.x,b.y-24,110);g.addColorStop(0,'rgba(255,170,70,.55)');g.addColorStop(1,'rgba(255,170,70,0)');
      c.fillStyle=g;c.beginPath();c.arc(b.x,b.y-24,110,0,TAU);c.fill()}
    else ellipse(c,b.x,b.y-4,15,7,'#3c3c40')}
  drawNameTag(c,x,y-248,'Sky Shrine');
}
function drawRuins(c,s){
  const x=3150,y=1180;ellipse(c,x,y+70,230,38,'rgba(0,0,0,.14)');
  for(let i=0;i<6;i++){const px=x-170+i*68,h=[150,96,178,70,132,104][i];
    c.fillStyle='#e6d7b8';c.fillRect(px-17,y+58-h,34,h);c.fillStyle='rgba(160,130,80,.4)';c.fillRect(px+7,y+58-h,10,h);
    c.fillStyle='#d8c49c';c.fillRect(px-23,y+50-h,46,14);c.fillRect(px-23,y+52,46,13)}
  c.fillStyle='#e6d7b8';c.fillRect(x-196,y-128,250,22);
  drawNameTag(c,x,y-178,'Amber Ruins');
}
function drawFestival(c,s){
  const x=1180,y=1980;
  // bunting strings across the plaza + lantern poles
  for(const [ax,ay,bx,by] of [[x-270,y-160,x+270,y-150],[x-290,y+30,x+290,y+10],[x-180,y-190,x+190,y+150]]){
    c.strokeStyle='rgba(90,60,40,.7)';c.lineWidth=3;c.beginPath();c.moveTo(ax,ay);
    c.quadraticCurveTo((ax+bx)/2,(ay+by)/2+58,bx,by);c.stroke();
    const cols=['#ef6f5c','#f2b544','#2aa7b8','#8a5aa8','#79b657'];
    for(let i=1;i<14;i++){const f=i/14,px=(1-f)*(1-f)*ax+2*(1-f)*f*(ax+bx)/2+f*f*bx,py=(1-f)*(1-f)*ay+2*(1-f)*f*((ay+by)/2+58)+f*f*by;
      poly(c,[[px-11,py],[px+11,py],[px,py+24]],cols[i%5])}}
  drawNameTag(c,x,y-238,'Festival Square');
}
function drawDeer(c,d,s){
  const graze=Math.sin(s.t*.8+d.ph)>.2?10:0;
  ellipse(c,d.x,d.y+8,34,9,'rgba(0,0,0,.18)');c.save();c.translate(d.x,d.y);
  c.strokeStyle='#8a5f3a';c.lineWidth=6;c.lineCap='round';
  c.beginPath();c.moveTo(-18,-18);c.lineTo(-20,4);c.moveTo(16,-18);c.lineTo(19,4);c.stroke();
  ellipse(c,0,-30,34,19,'#b07a4a');ellipse(c,-8,-36,18,11,'#c48d58');
  c.strokeStyle='#b07a4a';c.lineWidth=11;c.beginPath();c.moveTo(26,-38);c.lineTo(42,-54+graze);c.stroke();
  ellipse(c,47,-56+graze,13,9,'#c48d58');
  c.strokeStyle='#7a5230';c.lineWidth=3.4;c.beginPath();c.moveTo(42,-63+graze);c.lineTo(34,-84+graze);c.moveTo(38,-74+graze);c.lineTo(26,-80+graze);c.moveTo(48,-64+graze);c.lineTo(48,-86+graze);c.stroke();
  c.restore();
}
function drawGoose(c,gp,s){
  const wob=Math.sin(s.t*6+gp.ph)*3;ellipse(c,gp.x,gp.y+6,22,7,'rgba(0,0,0,.16)');
  ellipse(c,gp.x,gp.y-12+wob*.3,25,16,'#ffffff');ellipse(c,gp.x-8,gp.y-16,15,10,'#e8eef0');
  c.strokeStyle='#ffffff';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(gp.x+18,gp.y-18);c.lineTo(gp.x+28,gp.y-40+wob);c.stroke();
  ellipse(c,gp.x+30,gp.y-42+wob,9,8,'#ffffff');poly(c,[[gp.x+37,gp.y-44+wob],[gp.x+52,gp.y-40+wob],[gp.x+37,gp.y-36+wob]],'#f29b38');
}
