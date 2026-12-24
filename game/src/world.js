// Saltwind Vale — deterministic scenery: roads, river, buildings, flora, fauna, loot.
import { WORLD, LANDMARKS } from './config.js';
export function mulberry(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const rng = mulberry(20261224);
const R=(a,b)=>a+rng()*(b-a), pick=arr=>arr[Math.floor(rng()*arr.length)];
// Road network: polylines joining every landmark (the route the map draws).
export const ROADS=[
 [[620,2180],[900,2080],[1180,1980],[1450,1720],[1620,1420],[1850,1520],[2050,1650],[2400,1820],[2750,1980],[3050,2050]],
 [[1180,1980],[1120,1550],[1050,1080],[1250,760],[1750,620],[2300,600],[2750,620]],
 [[1620,1420],[1750,1050],[1750,620]],
 [[2050,1650],[2350,1400],[2750,1280],[3150,1180],[3050,1650],[3050,2050]],
 [[620,2180],[560,1700],[650,1150],[700,560],[1050,1080]],
 [[2750,620],[2950,900],[3150,1180]],
];
export function distToRoads(x,y){let best=1e9;for(const road of ROADS)for(let i=0;i<road.length-1;i++){const[ax,ay]=road[i],[bx,by]=road[i+1];const dx=bx-ax,dy=by-ay;const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));best=Math.min(best,Math.hypot(x-ax-dx*t,y-ay-dy*t))}return best}
// River Liss: a bezier-ish band crossed only at Heron Bridge.
export const RIVER=[[2050,-80],[1980,420],[2130,900],[2020,1300],[2050,1650],[2180,2050],[2100,2680]];
export function distToRiver(x,y){let best=1e9;for(let i=0;i<RIVER.length-1;i++){const[ax,ay]=RIVER[i],[bx,by]=RIVER[i+1];const dx=bx-ax,dy=by-ay;const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));best=Math.min(best,Math.hypot(x-ax-dx*t,y-ay-dy*t))}return best}
export const inWater=(x,y)=>distToRiver(x,y)<95 && Math.hypot(x-2050,y-1650)>150 || y>2420 || (Math.hypot((x-700)/430,(y-560)/260)<1);
export const HOUSES=[];
function house(x,y,w,h,roof,wall,label){HOUSES.push({x,y,w,h,roof,wall,label})}
// Gull Harbor cottages
for(let i=0;i<7;i++)house(430+i*95+R(-14,14),2020+(i%2)*105+R(-10,10),74,58,pick(['#c94f42','#e07a3f','#177e89']),pick(['#fff3d6','#ffe3b3','#e8f2e4']));
// Festival Square stalls + inn + bakery
house(1030,1830,120,84,'#8a4a8f','#fff3d6','The Lantern Inn');house(1330,1845,96,70,'#c94f42','#ffe3b3','Ana’s Bakery');
house(1045,2110,88,64,'#177e89','#fff3d6');house(1325,2115,88,64,'#e07a3f','#e8f2e4');
for(let i=0;i<5;i++)house(1010+i*92,1965+((i%2)*36),58,42,pick(['#ef6f5c','#f2b544','#2aa7b8','#8a5aa8','#79b657']),'#fff8e6');
// Windmill cottage, lighthouse cottage, shrine hut, farmhouses
house(1510,1510,92,68,'#7a5c3e','#fff3d6','Miller’s cottage');house(2920,2130,92,68,'#c94f42','#ffffff','Keeper’s cottage');
house(2620,760,80,60,'#8a5aa8','#fff3d6');house(880,1320,86,64,'#e07a3f','#ffe3b3');house(2380,940,86,64,'#c94f42','#e8f2e4');
house(520,980,80,60,'#177e89','#fff3d6');house(3220,1520,84,62,'#e07a3f','#fff3d6');
export const TREES=[],FLOWERS=[],ROCKS=[],GRASS=[],LAMPS=[],FENCES=[];
const clearOf=(x,y)=>distToRoads(x,y)>85&&distToRiver(x,y)>150&&y<2380&&LANDMARKS.every(l=>Math.hypot(x-l.x,y-l.y)>235)&&HOUSES.every(h=>Math.abs(x-h.x)>95||Math.abs(y-h.y)>85);
for(let i=0;i<900&&TREES.length<340;i++){const x=R(60,WORLD.w-60),y=R(60,2380);if(!clearOf(x,y))continue;
  const pine=(x>1350&&x<2150&&y<950)||y<420;TREES.push({x,y,s:R(.75,1.35),pine,hue:R(-14,14)})}
for(let i=0;i<1400;i++){const x=R(40,WORLD.w-40),y=R(40,2400);if(distToRiver(x,y)>110&&y<2400)FLOWERS.push({x,y,c:pick(['#ffd166','#ff8fa3','#ffffff','#c39bd3','#ff9f68']),s:R(2,4.5)})}
for(let i=0;i<260;i++){const x=R(40,WORLD.w-40),y=R(40,2450);if(distToRoads(x,y)>70)ROCKS.push({x,y,s:R(8,30),a:R(0,6.3)})}
for(let i=0;i<900;i++)GRASS.push({x:R(20,WORLD.w-20),y:R(20,2420),s:R(6,14),a:R(-.4,.4)});
for(const road of ROADS)for(let i=0;i<road.length-1;i++){const[ax,ay]=road[i],[bx,by]=road[i+1];const n=Math.floor(Math.hypot(bx-ax,by-ay)/260);for(let j=1;j<=n;j++)LAMPS.push({x:ax+(bx-ax)*j/(n+1)+34,y:ay+(by-ay)*j/(n+1)-20})}
for(let i=0;i<26;i++)FENCES.push({x:820+i*46,y:1240+Math.sin(i*.7)*26,a:Math.cos(i*.7)*.35});
export const MOUNTAINS=[];for(let i=0;i<15;i++)MOUNTAINS.push({x:2250+i*92+R(-25,25),y:250+((i%3)*70)+R(-20,20),s:R(150,250)});
for(let i=0;i<9;i++)MOUNTAINS.push({x:120+i*130,y:170+((i%2)*60),s:R(120,200)});
export const COINS=[];for(let i=0;i<36;i++){const l=pick(LANDMARKS);COINS.push({x:l.x+R(-320,320),y:l.y+R(-260,260),got:false})}
export const PETALS=[];for(let i=0;i<9;i++)PETALS.push({x:1050+R(-330,330),y:1080+R(-240,240),got:false});
export const BRAZIERS=[{x:2680,y:560,lit:false},{x:2820,y:560,lit:false},{x:2750,y:720,lit:false}];
export const DEER=[];for(let i=0;i<7;i++)DEER.push({x:R(350,1150),y:R(750,950),a:R(0,6.3),ph:R(0,9)});
export const GEESE=[];for(let i=0;i<9;i++)GEESE.push({x:430+i*34+R(-10,10),y:2295+R(-26,26),a:R(0,6.3),ph:R(0,9)});
export const BOATS=[{x:470,y:2500,c:'#c94f42',ph:0},{x:700,y:2530,c:'#177e89',ph:2},{x:920,y:2490,c:'#f2b544',ph:4}];
export const CART_HOME={x:1920,y:1560,a:-.5};
// Route from player to target: snap through nearest road nodes (simple graph walk).
const NODES=[];for(const road of ROADS)for(const p of road)if(!NODES.some(n=>n[0]===p[0]&&n[1]===p[1]))NODES.push(p);
export function routeTo(px,py,tx,ty){
  const near=(x,y)=>NODES.reduce((b,n,i)=>Math.hypot(n[0]-x,n[1]-y)<Math.hypot(NODES[b][0]-x,NODES[b][1]-y)?i:b,0);
  const s=near(px,py),g=near(tx,ty),prev=new Map([[s,-1]]),q=[s];
  const adj=i=>NODES.map((n,j)=>[n,j]).filter(([n,j])=>j!==i&&ROADS.some(r=>{for(let k=0;k<r.length-1;k++){const a=r[k],b=r[k+1];if((a===NODES[i]&&b===n)||(b===NODES[i]&&a===n))return true}return false})).map(([,j])=>j);
  while(q.length){const i=q.shift();if(i===g)break;for(const j of adj(i))if(!prev.has(j)){prev.set(j,i);q.push(j)}}
  const path=[];let cur=g;while(cur!==-1&&cur!==undefined){path.unshift(NODES[cur]);cur=prev.get(cur)}
  return [[px,py],...path,[tx,ty]];
}
export function blocked(x,y){
  if(x<36||y<36||x>WORLD.w-36||y>WORLD.h-36)return true;
  if(inWater(x,y))return true;
  for(const h of HOUSES)if(Math.abs(x-h.x)<h.w/2+12&&y>h.y-h.h/2-6&&y<h.y+h.h/2+16)return true;
  if(Math.hypot(x-1620,y-1420)<58||Math.hypot(x-3050,y-2050)<52)return true; // windmill & lighthouse bases
  return false;
}
