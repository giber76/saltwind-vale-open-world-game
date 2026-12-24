// Saltwind Vale — keyboard + mouse input (WASD/arrows, E interact, M map, wheel zoom, click waypoint).
export const keys=new Set();export const mouse={x:0,y:0,down:false,clicked:null,wheel:0};
export function bindInput(canvas,onKey){
  addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();
    if(!keys.has(k))onKey(k);keys.add(k)});
  addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
  canvas.addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY});
  canvas.addEventListener('mousedown',e=>{mouse.down=true;mouse.clicked={x:e.clientX,y:e.clientY}});
  addEventListener('mouseup',()=>mouse.down=false);
  canvas.addEventListener('wheel',e=>{mouse.wheel+=Math.sign(e.deltaY)},{passive:true});
}
export function moveVector(){
  let x=0,y=0;
  if(keys.has('a')||keys.has('arrowleft'))x-=1;if(keys.has('d')||keys.has('arrowright'))x+=1;
  if(keys.has('w')||keys.has('arrowup'))y-=1;if(keys.has('s')||keys.has('arrowdown'))y+=1;
  const m=Math.hypot(x,y)||1;return{x:x/m,y:y/m,active:!!(x||y)};
}
