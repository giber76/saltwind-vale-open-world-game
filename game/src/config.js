// Saltwind Vale — world dimensions, palette, landmarks and the errand chain.
export const WORLD = { w: 3600, h: 2600 };
export const PALETTE = {
  ink:'#17323b', paper:'#fff3d6', gold:'#f2b544', coral:'#ef6f5c', teal:'#177e89',
  sea:'#2aa7b8', deepSea:'#167a96', sand:'#f0d49a', grass:'#79b657', meadow:'#93c96a',
  pine:'#2e6b4f', roof:'#c94f42', roof2:'#e07a3f', stone:'#8d9aa5'
};
// Named places the route, minimap, full map and signs all agree on.
export const LANDMARKS = [
  { id:'harbor',   name:'Gull Harbor',      x:620,  y:2180, icon:'⚓', blurb:'Fishing boats & Mira the post-keeper' },
  { id:'square',   name:'Festival Square',  x:1180, y:1980, icon:'🎪', blurb:'Bunting, stalls & the evening fair' },
  { id:'windmill', name:'Tiller Windmill',  x:1620, y:1420, icon:'✿', blurb:'Old Bram grinds the festival flour' },
  { id:'meadow',   name:'Sunpetal Meadow',  x:1050, y:1080, icon:'🌼', blurb:'Golden flowers for the garlands' },
  { id:'bridge',   name:'Heron Bridge',     x:2050, y:1650, icon:'🌉', blurb:'The only crossing of the River Liss' },
  { id:'lighthouse',name:'Saltwind Light',  x:3050, y:2050, icon:'🗼', blurb:'Keeper Sella tends the great lamp' },
  { id:'shrine',   name:'Sky Shrine',       x:2750, y:620,  icon:'⛩', blurb:'Three braziers above the clouds' },
  { id:'ruins',    name:'Amber Ruins',      x:3150, y:1180, icon:'🏛', blurb:'Coins glint among broken columns' },
  { id:'lake',     name:'Mirror Lake',      x:700,  y:560,  icon:'💧', blurb:'Deer drink at dawn' },
  { id:'forest',   name:'Pinewhisper Wood', x:1750, y:620,  icon:'🌲', blurb:'Fireflies after dusk' },
];
// Six linked errands carry the player across the whole map, on foot then by cart.
export const QUESTS = [
  { title:'A parcel for the mill', who:'Mira · Gull Harbor', x:620, y:2180,
    text:'Talk to Mira at Gull Harbor and collect the festival parcel.',
    say:'“Wren! The fair starts at dusk and Bram still needs his parcel. Follow the gold route — and mind the geese.”' },
  { title:'Over the hill to Tiller Windmill', who:'Old Bram · Tiller Windmill', x:1620, y:1420,
    text:'Carry the parcel north-east to Old Bram at the windmill.',
    say:'“Flour, yeast and Mira’s terrible handwriting. Perfect. Now — garlands need five sunpetals from the meadow.”' },
  { title:'Five sunpetals', who:'Sunpetal Meadow', x:1050, y:1080, collect:5,
    text:'Gather 5 glowing sunpetals in the meadow west of the mill.',
    say:'Five sunpetals gathered. They smell of honey and warm afternoons.' },
  { title:'Drive the salt-cart to the Light', who:'Keeper Sella · Saltwind Light', x:3050, y:2050, vehicle:true,
    text:'Take the red salt-cart by Heron Bridge, cross the river and reach the lighthouse.',
    say:'“You drove the whole coast road! Light the Sky Shrine braziers and the fair can begin.”' },
  { title:'Light the Sky Shrine', who:'Sky Shrine', x:2750, y:620, braziers:3,
    text:'Climb to the Sky Shrine and light its 3 braziers (walk to each flame).',
    say:'The third brazier catches. Below, the whole vale answers with lanterns.' },
  { title:'Home for the festival', who:'Festival Square', x:1180, y:1980,
    text:'Return to Festival Square before the lanterns fade.',
    say:'“Parcel delivered, garlands hung, shrine lit. Wren — you carried the whole festival home.”' },
];
export const NPCS = [
  { name:'Mira', role:'Post-keeper', x:660, y:2140, coat:'#ef6f5c', hair:'#3b2a20', line:'“Gold dashes on your map are the route. M opens the big map.”' },
  { name:'Old Bram', role:'Miller', x:1665, y:1475, coat:'#7a5c3e', hair:'#e8e2d4', line:'“Wind’s fair. The cart by Heron Bridge is faster than your boots.”' },
  { name:'Keeper Sella', role:'Lighthouse keeper', x:3010, y:2005, coat:'#177e89', hair:'#222', line:'“From the Light you can see every road you crossed.”' },
  { name:'Pip', role:'Goose enthusiast', x:1120, y:1935, coat:'#f2b544', hair:'#6b3f1d', line:'“I named all nine geese. The mean one is also called Pip.”' },
  { name:'Ana', role:'Baker', x:1260, y:2050, coat:'#c94f42', hair:'#201812', line:'“Try a salt bun when the fair opens. On the house, hero.”' },
  { name:'Tomas', role:'Ferryman (retired)', x:1985, y:1585, coat:'#3e6b8a', hair:'#d9d9d9', line:'“Bridge replaced my boat. I still wave at the river.”' },
  { name:'Yuki', role:'Shrine tender', x:2705, y:690, coat:'#8a5aa8', hair:'#141414', line:'“Three flames, three wishes. Choose yours quietly.”' },
  { name:'Rook', role:'Coin hunter', x:3090, y:1240, coat:'#4a4a52', hair:'#101010', line:'“Ruins keep what the road forgets. Look for the glint.”' },
];
