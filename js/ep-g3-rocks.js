/* World 3 "People and Resources", chapter 2 (3.2): Salt, Marble and Shiny Stones. Sort toy: how was each rock made?
   Case: The Case of the Mixed-Up Cargo, crate two (rock-salt lamps for Ilyas's waiting room). Guest: Mehboob. Place: the visitor entrance of the salt mine. */
(function(){
PL.word({id:'igneous',w:'igneous',say:'IG-nee-us',room:'3.2',mean:'Made from hot melted rock that cooled and went hard. The word means "made by fire".',ex:'Granite is an igneous rock.',root:'From a Latin word for fire.',ur:'آتشی چٹان',formal:'Igneous rocks form when molten rock, called magma or lava, cools and solidifies.'});
PL.word({id:'sedimentary',w:'sedimentary',say:'SED-ih-MEN-tuh-ree',room:'3.2',mean:'Made in layers. Sand, mud and tiny shells settle, pile up and press into stone.',ex:'Sandstone is a sedimentary rock.',root:'From a Latin word for settling down.',ur:'رسوبی چٹان',formal:'Sedimentary rocks form when sediment is laid down in layers and pressed hard, or when minerals are left behind as water dries up.'});
PL.word({id:'metamorphic',w:'metamorphic',say:'MET-uh-MOR-fik',room:'3.2',mean:'Changed by heat and squeezing deep underground. The word means "changed shape".',ex:'Marble is a metamorphic rock.',root:'From Greek words for change and shape.',ur:'تبدیل شدہ چٹان',formal:'Metamorphic rocks are existing rocks changed by great heat and pressure, without melting completely.'});
PL.word({id:'mineral',w:'mineral',say:'MIN-er-ul',room:'3.2',mean:'A natural material with its own make-up. Rocks are made of minerals.',ex:'Salt is a mineral, and rock salt is made of it.',root:'From an old word for something dug from a mine.',ur:'معدنی مادہ',formal:'A mineral is a naturally formed solid with a set chemical make-up. Rocks are made of one or more minerals.'});

NEXT.concept({id:'rock-three',name:'Three ways rocks are made',world:'g3',room:'3.2',sum:'Igneous rocks form when melted rock cools. Sedimentary rocks build up in layers. Metamorphic rocks are changed by heat and squeezing. Rock salt is sedimentary, and marble is metamorphic.',dinner:'Is a pebble from a riverbed made the same way as a piece of marble? Why or why not?',home:'Look at three stones outside. Which has layers, which has sparkly grains, and which is smooth and hard? Sort them into three piles.'});
NEXT.concept({id:'rock-mineral',name:'Rocks are made of minerals',world:'g3',room:'3.2',sum:'Rocks are made of minerals. Some minerals hold metals, like copper and iron. Others, like salt and gypsum, are very useful but are not metals.',dinner:'Which things in our kitchen or our house came from a mineral? Salt? The cement in the walls?',home:'Make a list of five useful things that come from the ground, and mark which are metals and which are not.'});

NEXT.misc({id:'rock-saltfood',c:'rock-three',kid:'You are not alone if you think rock salt is just food. It is food AND a rock, made in layers when salty water dried up.',parent:'Children often keep "rock" and "food" in two separate boxes.',talk:'Ask: can something be a rock and also be useful to eat? What about the salt on our table?'});
NEXT.misc({id:'rock-marble',c:'rock-three',kid:'Marble is limestone changed by heat and squeezing deep underground. Granite is made by fire, but marble is not.',parent:'Children often link every hard, shiny stone with melted rock.',talk:'Ask: what happens to a lump of play dough if you squeeze it hard for a long time?'});
NEXT.misc({id:'rock-allsame',c:'rock-three',kid:'It is easy to think all rocks form the same way. Rocks are made by fire, by layers or by squeezing, so there are three ways.',parent:'Children often picture one kind of rock-making.',talk:'Ask: can you name two rocks that were made in different ways?'});
NEXT.misc({id:'rock-metal',c:'rock-mineral',kid:'Salt and gypsum are minerals, and they are not metals. Some other minerals do hold metals.',parent:'Children often link the word mineral with shiny metals such as gold and copper.',talk:'Ask: is the salt on our table a metal? Is it a mineral?'});
NEXT.misc({id:'rock-gems',c:'rock-mineral',kid:'Think of the salt on a plate, or the white gypsum in plaster. Both are minerals, so a mineral can be plain, not only a jewel like a ruby or diamond.',parent:'Children often think a mineral has to be rare and sparkly.',talk:'Ask: name a plain mineral that you use every day.'});
NEXT.misc({id:'rock-shiny',c:'rock-mineral',kid:'Picture plain grey limestone going into cement, then cement building houses and roads. A rock or a mineral can be very useful without being shiny or costly.',parent:'Children often equate useful with shiny or expensive.',talk:'Ask: what is more useful for building a wall, a gold ring or a pile of crushed limestone?'});
NEXT.misc({id:'rock-look',c:'rock-three',kid:'At first it can seem that rocks that look alike were made alike. But granite cooled from melted rock and slate was squeezed, though both are hard and grey.',parent:'Children often group rocks by colour and feel alone.',talk:'Ask: can two things look the same but be made in different ways?'});
NEXT.misc({id:'rock-never',c:'rock-three',kid:'Many people first think a rock never changes. Rocks do change, very slowly: heat and squeezing can turn limestone into marble.',parent:'Children often think rocks are fixed and permanent.',talk:'Ask: if a rock can change, how long do you think it takes?'});

NEXT.episode({
  id:'g3-rocks',title:'Salt, Marble and Shiny Stones',world:'g3',room:'3.2',age:'8+',
  scene:'saltMine',guest:'mehboob',
  concepts:['rock-three','rock-mineral'],words:['igneous','sedimentary','metamorphic','mineral'],
  hook:[
    {who:'narrator',say:'The painted truck groans to a stop at the visitor entrance of the Khewra Salt Mine, in the Salt Range of Punjab. The walls are pink and white, and a little rail trolley waits on its track.'},
    {who:'mehboob',face:'worry',say:'Please, Shehzadi, my dear, just one little hill! There, thank you. Crate two is full of heavy pink lumps, so I brought it to a place that knows pink rocks.'},
    {who:'narrator',say:'A guide in a yellow vest waves from behind a rail. "Welcome! Please stay on the visitor path. The working tunnels are for the miners." Taimur licks the nearest wall. "Salty!" The guide sighs. "Everyone does."'},
    {who:'inaya',face:'smug',say:'It is pink, it is hard, it is salty to lick. Is it food or a rock? Please answer quick.'},
    {who:'topi',face:'smug',say:'Rock salt is food, not a rock. Topi sprinkles it on his worms. Hoop!'},
    {who:'taimur',face:'think',say:'Wait, wait, wait! The rock by our platform tastes of dust, not salt. Do rocks come in different kinds?'},
    {who:'ilyas',face:'think',say:'Hmm, let the map decide. The guide says rocks are made in three ways. Let us sort some rocks, and see where a pink lump of salt belongs.'}
  ],
  predict:{q:'Marble is a smooth, shiny stone used for floors. How was marble made?',c:'rock-three',truth:'squeeze',opts:[
    {k:'squeeze',label:'Heated and squeezed deep down',icon:'<svg viewBox="0 0 100 100"><rect x="26" y="38" width="48" height="24" fill="#e9dcc8" stroke="#8a7a60" stroke-width="3"/><path d="M26 50 H74" stroke="#c9b898" stroke-width="3"/><path d="M50 8 V32 M42 24 L50 34 L58 24" stroke="#e2574c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M50 92 V68 M42 76 L50 66 L58 76" stroke="#e2574c" stroke-width="5" fill="none" stroke-linecap="round"/></svg>'},
    {k:'fire',label:'Melted rock that cooled',m:'rock-marble',icon:'<svg viewBox="0 0 100 100"><path d="M20 78 Q30 40 50 50 Q56 24 66 34 Q84 52 80 78Z" fill="#f08a5a" stroke="#c9602e" stroke-width="3"/><path d="M38 78 Q44 58 52 66 Q60 52 66 78Z" fill="#ffd166"/></svg>'}]},
  toyTip:'Tap a rock, then tap the box where it belongs. A wrong box bounces the rock back with a clue.',
  toy:{type:'sort',prompt:'How was each rock made? Tap a rock, then tap a box.',
    bins:[{id:'ig',label:'Igneous (fire)'},{id:'sed',label:'Sedimentary (layers)'},{id:'met',label:'Metamorphic (squeezed)'}],
    items:[
      {t:'Granite',bin:'ig',hint:'Melted rock cooled slowly underground and set hard.'},
      {t:'Limestone',bin:'sed',hint:'It is built from layers of tiny sea shells and mud.'},
      {t:'Marble',bin:'met',hint:'Marble is limestone changed by heat and squeezing.',m:'rock-marble'},
      {t:'Rock salt',bin:'sed',hint:'It is dug from layers in the ground. It is a rock too.',m:'rock-saltfood'},
      {t:'Basalt',bin:'ig',hint:'Melted rock came out onto the surface, cooled and set hard.'},
      {t:'Sandstone',bin:'sed',hint:'Sand grains pile up in layers and press into stone.'},
      {t:'Slate',bin:'met',hint:'Slate is soft mud rock, squeezed and heated deep down.'},
      {t:'Gypsum',bin:'sed',hint:'It was left behind in layers when salty water dried up.'}
    ]},
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){
      var w=(E.last&&typeof E.last.wrong==='number')?E.last.wrong:0;
      var head=E.pred==='squeeze'?'You said marble is heated and squeezed. Yes! ':'You said melted rock that cooled. Hmm, that makes granite, but marble is made another way. ';
      return head+(w===0?'And you sorted all 8 rocks without one wrong box.':'And you sorted all 8 rocks. The boxes that bounced back taught you something too.');}},
    {who:'ilyas',face:'smug',say:'{{igneous|Igneous}} rocks, like granite and basalt, are made from hot melted rock that cools and goes hard. The word means "made by fire".'},
    {who:'ilyas',face:'smug',say:'{{sedimentary|Sedimentary}} rocks are made in layers. Sand, mud and tiny sea shells settle, pile up and press into stone. Limestone and sandstone are made this way.'},
    {who:'ilyas',face:'happy',say:'Rock salt and gypsum are sedimentary too. Long ago, salty water dried up and left them behind in layers. So rock salt is a rock.'},
    {who:'ilyas',face:'smug',say:'{{metamorphic|Metamorphic}} rocks are rocks changed by heat and squeezing, deep underground. Limestone becomes marble, and soft mud rock becomes slate. The word means "changed shape".'},
    {who:'inaya',face:'cheer',say:'Fire, layers, squeeze: three ways for rocks, you see. So salt is a rock, as true as can be.'},
    {who:'topi',face:'cheer',say:'Salt is a rock, and a food too. Topi still sprinkles it on worms. Hoop!'},
    {who:'ilyas',face:'smug',say:'Rocks are made of {{mineral|minerals}}. A mineral is a natural material with its own make-up, the way a wall is made of bricks.'},
    {who:'ilyas',face:'happy',say:'Some minerals hold metal. Copper and gold come from rocks in Balochistan, and so does chromite, a mineral that gives the metal chromium. Iron ore, rock with iron in it, is found in Balochistan and Punjab.'},
    {who:'ilyas',face:'happy',say:'Other rocks and minerals are not dug for metal, but they are very useful. Limestone is crushed and heated to make cement. Soft white gypsum goes into plaster. Marble, from Khyber Pakhtunkhwa, makes floors and walls.'},
    {who:'ilyas',face:'happy',say:'Khewra is one of the oldest and largest salt mines in the world, and its rock salt is pink. People eat salt, so rock salt is both a rock and a food.'},
    {who:'ilyas',face:'think',say:'Digging rock makes dust and leaves holes in hills. So careful miners work safely, fill holes in, and plant trees back, like the baby trees from crate one.'},
    {who:'narrator',say:'Mehboob turns one pink lump over. It has a flat bottom and a small round hole for a bulb.'},
    {who:'ilyas',face:'wow',say:'Rock-salt lamps! I ordered them for the waiting room, so passengers can wait for the 4:15 in a warm pink glow.'},
    {who:'inaya',face:'smug',say:'Score sheet: 48 minutes late today. That is a lot of glow.'},
    {who:'taimur',face:'happy',say:'Can I lick the lamp?'},
    {who:'ilyas',face:'smug',say:'Hmm. Everyone does. But no.'},
    {who:'mehboob',face:'cheer',say:'Crate two has found its owner. Shehzadi, my dear, you may stop sulking.'}
  ],
  why:[
    {q:'But WHY does rock salt taste salty if it is a rock?',a:'Rock salt is made of the same salt we eat. A rock can be made of salt, just as another rock can be made of sand grains.'},
    {q:'Can one rock change into another?',a:'Yes, but very slowly, over a very long time. Heat and squeezing can turn limestone into marble.'},
    {q:'Why are the walls pink?',a:'Small amounts of other minerals mixed into the salt give it a pink colour.'}
  ],
  turn:[
    {type:'teach',c:'rock-three',q:'Topi reads a sign on a food stall: “Rock salt is food, not a rock.” Hoop! Is the sign right?',opts:['No: it is a rock that formed in layers',{t:'Yes, we eat salt, so it is not a rock',m:'rock-saltfood'},{t:'No: it is a rock made by fire, like all rocks',m:'rock-allsame'}],a:0,hint:'The guide said rocks are made in three ways. Which way makes layers?',why:'Rock salt is a sedimentary rock, left in layers when salty water dried up. Rocks form by fire, layers or squeezing.'},
    {type:'fill',c:'rock-three',q:'Rock salt was left in layers when salty water dried up, so it is a ___ rock.',bank:['sedimentary','igneous','metamorphic'],a:'sedimentary',uses:['sedimentary'],hint:'Think about layers settling and piling up.',why:'Rocks made in layers are sedimentary. Igneous rocks come from melted rock, and metamorphic rocks are squeezed and heated.'},
    {c:'rock-mineral',q:'What is a mineral?',opts:['A natural material that makes up rocks',{t:'A shiny metal dug out of rock, like copper',m:'rock-metal'},{t:'A jewel that is cut and polished for a ring',m:'rock-gems'}],a:0,hint:'Rocks are made of them, the way a wall is made of bricks.',why:'A mineral is a natural material with its own make-up, and rocks are made of minerals. Salt and gypsum are minerals too. Limestone is a rock, made mostly of a mineral called calcite.'},
    {c:'rock-three',q:'Granite and slate are both hard grey rocks. Were they made the same way?',opts:['No, they formed in different ways',{t:'Yes, they look alike, so they formed alike',m:'rock-look'},{t:'Yes, every rock is made the same way',m:'rock-allsame'}],a:0,hint:'Granite is igneous and slate is metamorphic. Are those the same kind?',why:'Granite cooled from melted rock, and slate was squeezed and heated. Looks can fool you: rocks form in three ways.'},
    {type:'order',c:'rock-three',q:'Put the story of marble in order.',items:['Layers of limestone build up','They are buried deep underground','Heat and squeezing change the rock','The limestone becomes marble'],why:'Limestone builds up in layers, is buried, is heated and squeezed, and then becomes marble.'},
    {c:'rock-mineral',hard:true,q:'A builder is mixing cement for a new house. Which of these helps make it?',opts:['Limestone, a pale, common stone',{t:'Copper, a shiny red-brown metal',m:'rock-metal'},{t:'Gold, a costly yellow metal',m:'rock-shiny'}],a:0,hint:'Think of plain pale rock that is crushed and heated, not something shiny.',why:'Limestone is crushed and heated to help make cement. Valuable or shiny does not mean useful for building.'},
    {c:'rock-three',transfer:true,q:'A big hall has a shiny floor made of marble. Which story fits that stone?',opts:['Limestone changed by heat and squeezing',{t:'Melted rock that cooled, like granite',m:'rock-marble'},{t:'It was always marble, never changed',m:'rock-never'}],a:0,hint:'Marble is metamorphic. What does that word mean?',why:'Marble is limestone changed by heat and squeezing deep underground. Rocks can change, but very slowly.'}
  ],
  more:[
    {c:'rock-three',q:'Deep underground, soft mud rock is squeezed and heated for a very long time. It turns into slate. What kind of rock is slate?',
      opts:['Metamorphic, as it was changed','Igneous, as it was melted and cooled',{t:'Still mud rock, as rocks never change',m:'rock-never'}],a:0,
      hint:'Which word means changed shape?',
      why:'Rock changed by heat and squeezing is metamorphic. It does not need to melt.'},
    {c:'rock-three',q:'Sand and tiny shells settle, pile up and slowly press into stone. What kind of rock does this make?',
      opts:[{t:'Igneous, as all rock comes from fire',m:'rock-allsame'},'Metamorphic, changed by strong heat','Sedimentary, made in layers'],a:2,
      hint:'Think about how the sand and shells pile up.',
      why:'Rocks built up in layers are called sedimentary.'},
    {c:'rock-mineral',q:'Gypsum is soft, white and not a metal. Can it still be a mineral?',
      opts:[{t:'No, only metals can be called minerals',m:'rock-metal'},'Yes, many useful minerals are not metals',{t:'No, only sparkly jewels are minerals',m:'rock-gems'}],a:1,
      hint:'Think about the salt on your table.',
      why:'A mineral does not have to be a metal or a jewel. Gypsum is a useful mineral used in plaster.'},
    {c:'rock-mineral',q:'Topi says, “A dull mineral is no use to anyone.” Which example shows Topi is wrong?',
      opts:[{t:'Shiny gold is the only useful mineral',m:'rock-shiny'},{t:'Only jewels like rubies are minerals',m:'rock-gems'},'Plain white gypsum goes into plaster'],a:2,
      hint:'Look for a plain mineral that does a job.',
      why:'Gypsum is not shiny or costly, but it helps to make plaster for buildings.'}
  ],
  recall:[
    {c:'forest-soil',q:'A steep hill has lost its trees. Which sentence is true?',opts:['Rain can wash its soil into the river',{t:'Trees make no difference to the soil',m:'forest-nodiff'},{t:'One new tree will make it safe at once',m:'forest-onetree'}],a:0,hint:'Think about what tree roots do to the soil.',why:'Tree roots hold the soil. On a bare hill, rain can wash it down into the river, and one baby tree cannot hold a whole hill.'},
    {c:'contour-steep',q:'A map of a ridge shows contour lines packed close together on its north side. What is the north side like?',opts:['Steep, climbing fast',{t:'Gentle, an easy climb',m:'contour-flat'},{t:'Steep only if lines are far apart',m:'contour-wide'}],a:0,hint:'Close lines mean the land changes height over a short distance.',why:'Contour lines packed close together mean the ground climbs quickly, so it is steep.'},
    {c:'cycle-cloud',q:'Look up at a fluffy white cloud. What is it made of?',opts:['Lots of tiny drops of liquid water',{t:'Steam that rose from boiling water',m:'cycle-steam'},{t:'Sea water that boiled and rose',m:'cycle-boil'}],a:0,hint:'Vapour is invisible. What can you see when it cools?',why:'A cloud is made of tiny drops of liquid water. Vapour itself is invisible, and no boiling is needed.'}
  ],
  gadget:{id:'handLens',name:'Hand Lens',line:'A small magnifying glass for looking closely at the grains in a rock. Taimur uses it on his lunch, just in case.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'Rocks are made by fire, by layers or by squeezing, and some give us useful things like salt and marble.'},
    {who:'mehboob',face:'cheer',scene:'junction',say:'Salt lamps for Ilyas Sahib, so crate two is done! Shehzadi, my dear, you carried them beautifully.'},
    {who:'narrator',say:'Mehboob lifts the lid of the next crate, a flat box. Inside lie square tiles in three shades: pale, middle and dark.'},
    {who:'narrator',say:'Express crawls in last, stuck to a pink lump of salt. He does not seem to mind at all.'}
  ],teaser:'Coming next: Crowded and Empty'}
});
})();
