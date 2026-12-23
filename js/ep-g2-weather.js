/* World 2, chapter 1: Weather or Climate? (toy: sort). Case: The Case of the Dizzy Weather Vane, suspect 1: the weather diary. */
(function(){
PL.word({id:'weather',w:'weather',say:'WETH-er',room:'2.1',mean:'What the sky and air are doing now or today: rain, wind, fog, sun or heat.',ex:'The weather this morning was foggy, and by lunch it was sunny.',root:'From an old English word for wind and storm.',ur:'آج کا موسم',formal:'Weather is the state of the atmosphere at a particular place and time.'});
PL.word({id:'climate',w:'climate',say:'KLY-mit',room:'2.1',mean:'The usual pattern of weather in a place, taken over many years (about 30).',ex:'Quetta has a climate with cold winters.',root:'From a Greek word for the slope of the Earth towards the Sun.',ur:'آب و ہوا',formal:'Climate is the average weather of a place, usually measured over about 30 years.'});
PL.word({id:'season',w:'season',say:'SEE-zun',room:'2.1',mean:'A part of the year with its own usual weather.',ex:'The monsoon is the wet season of the summer.',root:'From an old French word for sowing seeds at the right time.',ur:'موسم کا حصہ، رُت',formal:'A season is one of the divisions of the year, marked by its typical weather.'});
PL.word({id:'rain-gauge',w:'rain gauge',say:'RAYN gayj',room:'2.1',mean:'A tube with marks on its side that catches rain so you can measure how much fell.',ex:'After the storm, the rain gauge showed how many millimetres of rain had fallen.',root:'Gauge comes from an old French word meaning to measure.',ur:'بارش ناپنے کا آلہ',formal:'A rain gauge collects rainfall and records its depth, usually in millimetres.'});

NEXT.concept({id:'wx-diff',name:'Weather or climate',world:'g2',room:'2.1',sum:'Weather is what the sky does now or today. Climate is the usual pattern over many years (about 30).',dinner:'Is "it is hot today" weather or climate? What about "June is hot here"?',home:'Write three weather notes for today and three climate notes for your town.'});
NEXT.concept({id:'wx-seasons',name:'Pakistan\u2019s four seasons',world:'g2',room:'2.1',sum:'Pakistan has a cold season, a hot season, the monsoon and a post-monsoon season, each with its own usual weather.',dinner:'Which season is it now? What changes in the next one?',home:'Make a year wheel with the four seasons and their months.'});

NEXT.misc({id:'wx-swap',c:'wx-diff',kid:'Lots of people mix these up. Climate is not today\u2019s sky. It is the usual pattern over many years. Today\u2019s sky is weather.',parent:'Children often swap the two words, or use climate for today\u2019s weather.',talk:'Ask: is "it is raining" weather or climate? And "Lahore is hot in June"?'});
NEXT.misc({id:'wx-oneday',c:'wx-diff',kid:'One hot or rainy day is only weather. It cannot show the climate, which needs the pattern over many years.',parent:'Children often judge a place\u2019s climate from one day they remember.',talk:'Ask: if it snows once in Karachi, is Karachi snowy? Why not?'});
NEXT.misc({id:'wx-gauge',c:'wx-diff',kid:'A rain gauge catches rain, so it measures how much rain fell. Wind and heat need other instruments.',parent:'Children sometimes think one instrument measures every kind of weather.',talk:'Ask: which instrument would you use for wind? For heat?'});
NEXT.misc({id:'wx-sameyear',c:'wx-seasons',kid:'Pakistan\u2019s weather is not the same all year. The year has four seasons, and the monsoon in July to September is the wettest.',parent:'Children often think weather stays the same through the year.',talk:'Ask: what do you wear in December? In July? Why?'});
NEXT.misc({id:'wx-fewdays',c:'wx-diff',kid:'A few days or even one year is too short. Climate comes from many years, because one odd year can fool us.',parent:'Children often think a short run of weather is the climate.',talk:'Ask: if this July is very dry, does that change Nuqta\u2019s climate?'});
NEXT.misc({id:'wx-daily',c:'wx-diff',kid:'Weather changes by the hour, but climate is the slow, usual pattern. It does not change from day to day.',parent:'Children often say climate changes as quickly as weather.',talk:'Ask: which changes faster, the weather or the climate?'});

NEXT.episode({
  id:'g2-weather',title:'Weather or Climate?',world:'g2',room:'2.1',age:'8+',
  serial:'The Case of the Dizzy Weather Vane',
  opener:'The tin camel on the roof will not sit still. Is it broken, or is the wind up to something?',
  scene:'junction',
  concepts:['wx-diff','wx-seasons'],words:['weather','climate','season','rain-gauge'],
  hook:[
    {who:'inaya',face:'think',say:'The tin camel has turned three times since breakfast. And the wind sock says something different every hour.'},
    {who:'taimur',face:'worry',say:'Wait, wait, wait! Is the camel broken? Topi has been holding on to it all morning!'},
    {who:'ilyas',face:'think',say:'Hmm, let the map decide. Sitara Baig wants Nuqta\u2019s readings, the numbers from our instruments, for her radio show. First we check our records. Come to the weather yard.'},
    {who:'narrator',scene:'weatherYard',say:'Behind the platform stand a white box with slanted slats, a tall wind sock and a tin rain pot on a post. A thermometer hides inside the box, out of the sun.'},
    {who:'taimur',face:'cheer',say:'Look at my Weather Diary! Monday: rain at breakfast. Climate: rainy. Mood: soggy.'},
    {who:'sitara',radio:true,face:'cheer',say:'Good afternoon, Nuqta! Sitara\u2019s Sky Report calling. Please send me Nuqta\u2019s climate today! FWUMP! That was my umbrella flipping inside out. Sorry, listeners!'},
    {who:'inaya',face:'worry',say:'Climate today? Groan. Those two words do not belong together. Taimur, your diary has the same muddle.'},
    {who:'topi',face:'smug',say:'Today is rainy, so Nuqta\u2019s climate is rainy. Hoop!'},
    {who:'ilyas',face:'happy',say:'Hmm. Two words, one muddle. Let us sort some sky words into two boxes and see where each one fits.'}
  ],
  predict:{q:'Lahore is hot in June. Is that weather or climate?',c:'wx-diff',truth:'climate',opts:[
    {k:'climate',label:'Climate',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="45" r="20" fill="#ffd166"/><g stroke="#ffd166" stroke-width="5" stroke-linecap="round"><path d="M50 12v8M50 70v8M17 45h8M75 45h8M27 22l6 6M73 22l-6 6"/></g><rect x="22" y="84" width="56" height="6" rx="3" fill="#2a9d8f"/></svg>'},
    {k:'weather',label:'Weather',icon:'<svg viewBox="0 0 100 100"><g fill="#c3ced8"><ellipse cx="52" cy="42" rx="26" ry="14"/><circle cx="38" cy="38" r="13"/><circle cx="58" cy="32" r="15"/></g><g fill="#3f87c9"><path d="M36 62q-4 8 0 11q4-3 0-11ZM52 66q-4 8 0 11q4-3 0-11ZM66 62q-4 8 0 11q4-3 0-11Z"/></g></svg>',m:'wx-swap'}]},
  toyTip:'Tap a sky word, then tap the box where it belongs. Wrong box? It bounces back with a clue.',
  toy:{type:'sort',prompt:'Today\u2019s sky, or what usually happens?',
    bins:[{id:'w',label:'Weather (today)'},{id:'c',label:'Climate (usually)'}],
    items:[
      {t:'It is raining right now',bin:'w',hint:'Right now is weather. It can change in an hour.'},
      {t:'Windy this morning',bin:'w',hint:'This morning only: that is weather.'},
      {t:'Hot and sunny today',bin:'w',hint:'One day is weather, not the usual pattern.',m:'wx-oneday'},
      {t:'Fog on the platform today',bin:'w',hint:'Fog today is weather.'},
      {t:'Lahore is hot in June',bin:'c',hint:'Lahore is hot every June, year after year. That is its usual pattern.',m:'wx-swap'},
      {t:'Quetta has cold winters',bin:'c',hint:'Cold winters again and again: that is climate.'},
      {t:'Monsoon rain most summers',bin:'c',hint:'Most summers, year after year: the usual pattern.'},
      {t:'Murree: snow most winters',bin:'c',hint:'Most winters means a pattern over many years.'}
    ]},
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){return E.pred==='climate'?'You said climate for Lahore in June. Right: it is hot every June, year after year.':'You said weather for Lahore in June. A fair guess, because it is hot on the day. But it is hot every year, so it is climate.';}},
    {who:'ilyas',face:'smug',say:'{{weather}} is what the sky is doing now or today: rain, wind, fog or sun. It can change in an hour.'},
    {who:'ilyas',face:'smug',say:'{{climate}} is the usual pattern of weather over many years, about 30 of them. That is why Lahore is hot in June and Quetta is cold in winter.'},
    {who:'inaya',face:'cheer',say:'Weather is the sky today. Climate is the usual way. And here comes a grey cloud, folks! It moves in from the west. That is weather!'},
    {who:'ilyas',face:'happy',say:'Pakistan\u2019s year has four {{season|seasons}}. A {{season}} is a part of the year with its own usual weather.'},
    {who:'ilyas',face:'happy',say:'Cold season: December to March. Hot season: April to June. Monsoon, the wet summer season: July to September. Post-monsoon: October to November.'},
    {who:'ilyas',face:'smug',say:'The {{rain-gauge}} is a tube with marks on its side. It catches rain, so we can read how many millimetres fell. A millimetre is a tiny length. It does not measure wind or heat.'},
    {who:'taimur',face:'wow',say:'So "climate: rainy" after one wet morning was really weather! I will write "weather: rainy, mood: soggy".'},
    {who:'ilyas',face:'happy',say:'Yes. The diary mixed up two words, but a diary cannot spin a camel. Suspect one, the diary: ruled out.'},
    {who:'topi',face:'cheer',say:'Rainy today is weather. Climate needs many years. Topi knows now. Hoop!'}
  ],
  why:[
    {q:'But WHY look at so many years for the climate?',a:'One odd year can be much wetter or drier than usual. Many years together show what is usual.'},
    {q:'Can the weather change but the climate stay the same?',a:'Yes. A cool, wet day in a hot, dry place is weather. The place still has a hot, dry climate.'},
    {q:'Does the rain gauge tell us the climate?',a:'Not by itself. It shows the rain of one day. Written down for many years, the readings can show the climate.'}
  ],
  turn:[
    {type:'teach',c:'wx-diff',q:'Topi says: "Today is rainy, so Nuqta\u2019s climate is rainy. Hoop!" What do you tell Topi?',opts:['Today is weather. Climate is the usual pattern.',{t:'Climate is today. Weather is the usual pattern.',m:'wx-swap'},{t:'You are right, one wet day shows the climate',m:'wx-oneday'}],a:0,hint:'Think about which word is for one day and which is for many years.',why:'Weather is the sky today. Climate is the usual pattern over many years, so one wet day cannot show it.'},
    {type:'fill',c:'wx-diff',q:'Quetta\u2019s winters are cold year after year. That usual pattern over many years is called its ___.',bank:[{t:'weather',m:'wx-swap'},'climate','season'],a:'climate',uses:['climate'],hint:'Which word means the usual pattern over many years?',why:'The usual pattern over many years is the climate.'},
    {c:'wx-diff',q:'What does a rain gauge measure?',opts:['How much rain fell',{t:'How fast the wind blows',m:'wx-gauge'},{t:'How hot the air is',m:'wx-gauge'}],a:0,why:'A rain gauge catches rain and shows how much fell. Wind and heat need other instruments.'},
    {type:'order',c:'wx-seasons',q:'Put Pakistan\u2019s seasons in order, starting from December.',items:['Cold season (Dec to Mar)','Hot season (Apr to Jun)','Monsoon (Jul to Sep)','Post-monsoon (Oct to Nov)'],why:'Cold, then hot, then monsoon, then post-monsoon.'},
    {c:'wx-seasons',q:'Which month is in Pakistan\u2019s monsoon season?',opts:['August, in late summer','February, in late winter',{t:'Every month, all year round',m:'wx-sameyear'}],a:0,hint:'The monsoon is the wet summer season.',why:'The monsoon runs from July to September, so August is in it. The year has four different seasons.'},
    {c:'wx-diff',hard:true,q:'Why do people look at about 30 years of weather to find a climate?',opts:['Counting many years evens out the odd ones',{t:'One year is enough to show the climate',m:'wx-fewdays'},{t:'Climate changes daily, so we keep checking',m:'wx-daily'}],a:0,why:'One odd year can fool us. Counting many years shows the usual pattern, and that changes slowly.'},
    {c:'wx-diff',transfer:true,q:'A family packs for a week by the sea in the summer holidays. What helps most when they pack, a week ahead?',opts:['The usual summer weather by that sea',{t:'What the sky is doing at home today',m:'wx-oneday'},{t:'The sky today, as that is the climate',m:'wx-swap'}],a:0,hint:'They pack a week early, so they need the usual pattern.',why:'The usual summer pattern there is the climate, and it helps you pack early. The sky at home today is only weather.'}
  ],
  more:[
    {c:'wx-diff',q:'A forecast says, “It will be windy this afternoon.” Is that about weather or climate?',
      opts:[{t:'Climate, as it is about today',m:'wx-swap'},'Climate, as wind comes each year','Weather, as it is about today'],a:2,
      why:'What the sky does now or today is weather.'},
    {c:'wx-diff',q:'A pretend town has had one very wet year. Does that show that its climate is wet?',
      opts:['No, climate needs many years',{t:'Yes, one whole year is enough',m:'wx-fewdays'},{t:'Yes, climate is the latest rain',m:'wx-swap'}],a:0,
      why:'One odd year can fool us. Climate is the usual pattern over about 30 years.'},
    {c:'wx-seasons',q:'A friend will visit Pakistan in May. Which season should they pack for?',
      opts:[{t:'Any, as all months are alike',m:'wx-sameyear'},'The hot season, April to June','The cold season, December to March'],a:1,
      why:'May falls in the hot season, which runs from April to June.'},
    {c:'wx-seasons',q:'In Pakistan, is November usually the same kind of season as August?',
      opts:[{t:'Yes, all months have one weather',m:'wx-sameyear'},'Yes, both are in the monsoon season','No, they are in different seasons'],a:2,
      why:'August is in the monsoon. November is in the post-monsoon season.'}
  ],
  recall:[
    {c:'plan-key',q:'A map has a tiny tent symbol. How can you be sure what it stands for?',opts:['Look for that symbol in the map\u2019s key',{t:'Guess it, without looking at any key',m:'plan-guess'},{t:'Check it looks just like a real tent',m:'plan-photo'}],a:0,hint:'A key explains the symbols on a map.',why:'The key tells you what each symbol stands for, so you do not need to guess.'},
    {c:'dir-eight',q:'Which name is right for the point between north and west?',opts:['North-west: north goes first',{t:'North-east, as it is near north',m:'dir-swap'},{t:'West-north, as west goes first',m:'dir-order'}],a:0,hint:'In-between names start with north or south.',why:'In-between names start with north or south, so it is north-west.'},
    {c:'contour-steep',q:'On a hill map, one side has contour lines packed very close together. What is that side like?',opts:['Steep, so it climbs fast',{t:'Flat, like a level road',m:'contour-flat'},{t:'The lines cannot show slope'}],a:0,hint:'Close lines: the land climbs fast.',why:'Lines packed close together mean the land climbs quickly, so it is steep.'}
  ],
  gadget:{id:'weatherDiary',name:'Weather Diary',line:'A diary with two columns: "weather today" and "climate". Taimur promises to use the right one.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'Weather is what the sky does today. Climate is what it usually does, year after year.'},
    {who:'narrator',say:'Up on the roof, the tin camel spins again. In the window of the old ticket hall, Ilyas\u2019s kettle begins to whistle.'},
    {who:'taimur',face:'wow',say:'The kettle! Steam is pushing it!'}
  ],teaser:'Coming next: The Never-Ending Water Trip'}
});
})();
