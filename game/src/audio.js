// Saltwind Vale — generated WebAudio: sea breeze, footsteps, chimes, festival tune.
let ctx=null,master=null,muted=false;
export function initAudio(){if(ctx)return;try{ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=.5;master.connect(ctx.destination);
  const len=ctx.sampleRate*2,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);let v=0;
  for(let i=0;i<len;i++){v=v*.98+(Math.random()*2-1)*.02;d[i]=v*3}
  const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=420;
  const g=ctx.createGain();g.gain.value=.05;src.connect(f).connect(g).connect(master);src.start();
  const lfo=ctx.createOscillator(),lg=ctx.createGain();lfo.frequency.value=.07;lg.gain.value=.025;lfo.connect(lg).connect(g.gain);lfo.start();
}catch(e){}}
function tone(fr,t0,dur,type='sine',vol=.18){if(!ctx||muted)return;const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=fr;
  g.gain.setValueAtTime(0,ctx.currentTime+t0);g.gain.linearRampToValueAtTime(vol,ctx.currentTime+t0+.02);
  g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+t0+dur);o.connect(g).connect(master);o.start(ctx.currentTime+t0);o.stop(ctx.currentTime+t0+dur+.05)}
export const sfx={
  step:()=>tone(90+Math.random()*40,0,.07,'triangle',.05),
  coin:()=>{tone(1180,0,.12,'sine',.14);tone(1560,.07,.18,'sine',.12)},
  petal:()=>{[880,1108,1318].forEach((f,i)=>tone(f,i*.07,.22,'sine',.12))},
  talk:()=>tone(520,0,.09,'triangle',.1),
  quest:()=>{[523,659,784,1046].forEach((f,i)=>tone(f,i*.11,.34,'triangle',.16))},
  flame:()=>{tone(196,0,.5,'sawtooth',.05);tone(784,.12,.4,'sine',.12)},
  cart:()=>tone(140,0,.16,'square',.05),
  win:()=>{[523,587,659,784,880,1046,1318].forEach((f,i)=>tone(f,i*.14,.5,'triangle',.17))},
};
export function toggleMute(){muted=!muted;if(master)master.gain.value=muted?0:.5;return muted}
