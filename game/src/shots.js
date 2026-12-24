// Saltwind Vale — deterministic screenshot scenes (?shot=cover|map|drive|shrine).
// Each scene is a real game state rendered by the game's own code in a browser.
export function applyShot(s,name){
  s.mode='play';s.dialogue=null;s.banner=null;s.toast=null;
  if(name==='cover'){ // Gull Harbor -> Festival Square road: character, route, landmarks, task
    s.player.x=1005;s.player.y=2155;s.player.a=-.7;s.shotCam={x:1095,y:1985};s.quest=1;s.petalsGot=0;s.coins=7;
    s.discovered=new Set(['harbor','square']);s.clock=9*60+24;s.cam.zoom=.72;
    s.toast={text:'📍 Festival Square discovered!',until:1e9};
  }else if(name==='map'){ // full parchment map over the windmill fields
    s.player.x=1620;s.player.y=1500;s.player.a=-1.2;s.quest=3;s.petalsGot=5;s.coins=14;
    s.discovered=new Set(['harbor','square','windmill','meadow','bridge']);s.clock=13*60+10;s.cam.zoom=.8;s.mode='map';
  }else if(name==='drive'){ // driving the salt-cart across Heron Bridge toward the Light
    s.player.driving=true;s.cart.x=2065;s.cart.y=1662;s.cart.a=.18;s.shotCam={x:2100,y:1620};s.cart.speed=9;
    s.player.x=s.cart.x;s.player.y=s.cart.y;s.player.a=.18;s.quest=3;s.petalsGot=5;s.coins=19;
    s.discovered=new Set(['harbor','square','windmill','meadow','bridge']);s.clock=16*60+42;s.cam.zoom=.74;
  }else if(name==='shrine'){ // dusk at the Sky Shrine, braziers lit, dialogue + banner
    s.player.x=2750;s.player.y=790;s.shotCam={x:2750,y:660};s.player.a=-Math.PI/2;s.quest=5;s.petalsGot=5;s.coins=24;s.braziersLit=3;
    s.discovered=new Set(['harbor','square','windmill','meadow','bridge','lighthouse','shrine','ruins','lake','forest']);
    s.clock=19*60+18;s.cam.zoom=.76;
    s.banner={text:'🔥 SKY SHRINE LIT!',sub:'Errand complete — return to Festival Square for the fair',until:1e9};
  }
  s.cam.x=s.shotCam?s.shotCam.x:s.player.x;s.cam.y=s.shotCam?s.shotCam.y:s.player.y;
}
