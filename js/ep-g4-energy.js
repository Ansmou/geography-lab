/* World 4 "Our Whole Planet", chapter 6 (4.6, 8+): Sun, Wind and Water Power. Sort toy: will it run out? Renewable or non-renewable.
   Case of the Silent Music Globe, SOLVED here: note six plays at the Thar desert, the whole tune plays, a drawer opens (Ilyas's first map, aged eight).
   This is the last chapter of the app: next has no `to`, and its last three beats are fixed word for word. */
(function(){
PL.word({id:'renewable',w:'renewable',say:'rih-NYOO-uh-bul',room:'4.6',mean:'Energy from a source that keeps coming back, such as sunshine, wind, flowing water and waves, so it will not run out.',ex:'Wind power is renewable: the wind blows again tomorrow.',root:'From re, meaning again, and new: to make new again.',ur:'قابلِ تجدید',formal:'A renewable resource is replaced by natural processes as fast as, or faster than, it is used.'});
PL.word({id:'non-renewable',w:'non-renewable',say:'non rih-NYOO-uh-bul',room:'4.6',mean:'Energy from a source that can run out, because only so much is in the ground. Coal, oil, gas and uranium are non-renewable.',ex:'Coal is non-renewable: once it is burned, it is gone.',root:'Non means not, so it is a source that is not renewable.',ur:'ناقابلِ تجدید',formal:'A non-renewable resource exists in a limited amount and is used much faster than nature can replace it.'});
PL.word({id:'fossil-fuel',w:'fossil fuel',say:'FOSS-ul FYOO-ul',room:'4.6',mean:'Coal, oil and natural gas. They formed from ancient plants and sea animals buried for millions of years. Burning them gives power and adds gas to the air.',ex:'The old power station burned a fossil fuel called coal.',root:'Fossil comes from a Latin word for dug up, because these fuels are dug or pumped from the ground.',ur:'رکازی ایندھن',formal:'Fossil fuels are fuels rich in carbon, formed from the remains of ancient living things.'});

NEXT.concept({id:'energy-renew',name:'Renewable or not?',world:'g4',room:'4.6',sum:'Sunshine, wind, flowing water and waves keep coming back, so they are renewable. Coal, oil, gas and uranium can run out, so they are non-renewable. Burning fossil fuels thickens the gas blanket.',dinner:'Which of these will still be here for your grandchildren: sunshine, or the coal under the ground?',home:'Look round your home and find two things that use power. Which could use sunshine or wind instead?'});
NEXT.concept({id:'energy-mix',name:'Pakistan\u2019s power and what we can do',world:'g4',room:'4.6',sum:'In words: the biggest share of Pakistan\u2019s electricity comes from burning fuels (gas, coal and oil). Dams and nuclear plants make a lot too. Solar panels are spreading fast. Each home can help by saving power.',dinner:'What is one thing at home that we leave on when nobody is using it?',home:'Walk round the house and switch off one thing that is on for nobody. Do it again tomorrow.'});

NEXT.misc({id:'energy-nuclear',c:'energy-renew',kid:'It is easy to think strong means endless. Uranium is dug from the ground and only so much exists, so nuclear power is non-renewable.',parent:'Children often mix up powerful and endless.',talk:'Ask: where does uranium come from? Can the ground make more in a lifetime?'});
NEXT.misc({id:'energy-noeffect',c:'energy-renew',kid:'Picture a big dam: it can change a river and the land beside it. So even renewable power needs careful choices.',parent:'Children often split energy into good and bad with nothing in between.',talk:'Ask: if we build a wall across a river, what might change upstream and downstream?'});
NEXT.misc({id:'energy-sunout',c:'energy-renew',kid:'The Sun will keep shining for billions of years, far longer than people have lived on Earth. Sunshine will not run out soon.',parent:'Children may think everything we use must run out one day.',talk:'Ask: will the Sun rise tomorrow? What about in a thousand years?'});
NEXT.misc({id:'energy-allsolar',c:'energy-mix',kid:'You are not alone if you think most of Pakistan’s electricity comes from the sun. Solar panels are spreading fast, but the biggest share still comes from burning fuels (gas, coal and oil). Dams and nuclear plants make a lot too.',parent:'Children often meet solar panels everywhere and assume they are the main source. Burning fuels gave the biggest share in 2026. The mix changes, so check a recent source.',talk:'Ask: where do you see solar panels near us? Do they make all the power for the town?'});
NEXT.misc({id:'energy-forever',c:'energy-renew',kid:'Coal, oil and gas took millions of years to form, and we use them far faster than that. So they will not last for ever.',parent:'Children see fuel being sold every day and assume there is no end to it.',talk:'Ask: if a jar of sweets is filled once and we eat three a day, what happens?'});
NEXT.misc({id:'energy-waste',c:'energy-mix',kid:'Many people first think sun power is fine to waste. Panels and wires take materials and space to make, and power we save is power nobody has to make.',parent:'Children may think renewable means free and endless to waste.',talk:'Ask: if a light is on in an empty room, who is it helping?'});
NEXT.misc({id:'energy-tiny',c:'energy-mix',kid:'Picture many homes, each saving a little. It adds up to a lot, so what happens at home matters, not only the power stations.',parent:'Children can feel too small to make a difference.',talk:'Ask: if every home on our street switched off one light, what would change?'});
NEXT.misc({id:'energy-calm',c:'energy-renew',kid:'A common idea is that a calm day means wind is not renewable. Renewable means the source keeps coming back. A calm day is only a pause, and the wind returns.',parent:'Children may mix up renewable with always available.',talk:'Ask: does the Sun disappear at night? Does it come back in the morning?'});

NEXT.episode({
  id:'g4-energy',title:'Sun, Wind and Water Power',world:'g4',room:'4.6',age:'8+',
  scene:'junction',guest:'junaid',
  concepts:['energy-renew','energy-mix'],words:['renewable','non-renewable','fossil-fuel'],
  hook:[
    {who:'narrator',say:'Midday on the platform. The sun beats down on the station roof, and the tin camel is too hot to touch. Dr Junaid sits in the sunniest spot, wearing three jumpers.'},
    {who:'taimur',face:'wow',say:'Wait, wait, wait! Where the sun works hardest? Does the sun have a job? Does it get tea breaks?'},
    {who:'ilyas',face:'happy',say:'Hmm. Look up at our roof, Taimur. Those flat blue panels turn sunshine into electricity, the power that lights our lamps.'},
    {who:'inaya',face:'smug',say:'Two rules. Never look straight at the Sun, and never through my binoculars. And never touch the wires.'},
    {who:'narrator',say:'Express crawls up last, with a paper sun stuck on his shell. Up on the roof, Topi polishes a panel with his crest.'},
    {who:'topi',face:'smug',say:'Shiny panels, more power. And nuclear power, made from the metal uranium, never runs out because it is so strong. Hoop!'},
    {who:'junaid',face:'think',say:'Hmm. Strong and endless are two different things, Topi. Let us sort every kind of energy: which ones will run out, and which will not?'}
  ],
  predict:{q:'Which of these will not run out, however much we use it?',c:'energy-renew',truth:'sun',opts:[
    {k:'sun',label:'Sunshine',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="18" fill="#ffd166" stroke="#f2b134" stroke-width="4"/><g stroke="#f2b134" stroke-width="5" stroke-linecap="round"><path d="M50 16v10M50 74v10M16 50h10M74 50h10M26 26l7 7M74 26l-7 7M26 74l7-7M74 74l-7-7"/></g></svg>'},
    {k:'gas',label:'Natural gas',icon:'<svg viewBox="0 0 100 100"><path d="M50 12c8 16 26 26 26 48a26 26 0 0 1-52 0c0-14 7-20 13-28c2 8 6 10 8 10c-2-12 0-20 5-30z" fill="#f08a2b" stroke="#c4630a" stroke-width="3"/><path d="M50 54c6 8 13 12 13 20a13 13 0 0 1-26 0c0-6 4-10 7-14c2 4 4 4 6 4z" fill="#ffd166"/></svg>',m:'energy-forever'}]},
  toyTip:'Tap an energy source, then tap the box where it belongs. A wrong box bounces it back with a clue.',
  toy:{type:'sort',prompt:'Will it run out? Tap an energy source, then a box.',
    bins:[{id:'r',label:'Renewable'},{id:'n',label:'Non-renewable'}],
    items:[
      {t:'Sunshine',bin:'r',hint:'The Sun will keep shining for billions of years, so sunshine is renewable.',m:'energy-sunout'},
      {t:'Wind',bin:'r',hint:'Wind keeps blowing. A calm day is only a pause.',m:'energy-calm'},
      {t:'River water (hydro)',bin:'r',hint:'Rain refills rivers again and again, so flowing water keeps coming back.'},
      {t:'Sea waves',bin:'r',hint:'Waves keep rolling in, pushed by the wind.'},
      {t:'Coal',bin:'n',hint:'Coal took millions of years to form, and we burn it much faster than it forms.'},
      {t:'Oil',bin:'n',hint:'Oil is pumped from deep underground. Once it is used up, it is gone.'},
      {t:'Natural gas',bin:'n',hint:'Gas also comes from underground, and only so much is there.',m:'energy-forever'},
      {t:'Uranium (nuclear)',bin:'n',hint:'Uranium is dug from the ground and only so much exists. Strong is not the same as endless.',m:'energy-nuclear'}
    ]},
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){return (E.pred==='sun'?'You said sunshine. Yes! ':'You said gas. Hmm, let the map decide: gas is pumped from underground, and only so much is there. ')+'You sorted all eight kinds of energy. Sunshine, wind, river water and waves keep coming back. Coal, oil, gas and uranium do not.';}},
    {who:'ilyas',face:'smug',say:'{{renewable}} energy comes from a source that keeps coming back: sunshine, wind, flowing water and sea waves. It will not run out.'},
    {who:'ilyas',face:'smug',say:'{{non-renewable}} energy comes from a source that can run out, because only so much is in the ground. Coal, oil, natural gas and uranium are all non-renewable.'},
    {who:'junaid',face:'happy',say:'Coal, oil and natural gas have a special name: {{fossil-fuel|fossil fuels}}. They formed from ancient plants and tiny sea animals, buried for millions of years.'},
    {who:'junaid',face:'think',say:'We burn fossil fuels to make power. Burning them adds extra gas to the blanket round the Earth. That thickens the {{greenhouse-effect}}, so the Earth warms.'},
    {who:'ilyas',face:'happy',say:'Topi, strong is not the same as endless. Uranium is dug from the ground and only so much exists, so nuclear power is non-renewable.'},
    {who:'ilyas',face:'happy',say:'Here is where Pakistan\u2019s electricity comes from, in words. The biggest share comes from burning fuels (gas, coal and oil). Dams like Tarbela and nuclear plants make a lot too. Solar panels are spreading fast.'},
    {who:'junaid',face:'think',say:'Water power is renewable, but a big {{dam}} still changes a river and the land beside it. Renewable does not mean no effect at all.'},
    {who:'taimur',face:'cheer',say:'So the sun does have a job! But it takes the night off.'},
    {who:'topi',face:'happy',say:'Sun, wind, water: they keep coming back. Uranium and coal do not. Crest up. Hoop!'}
  ],
  why:[
    {q:'But WHY does coal run out?',a:'It took millions of years to form, and we burn it much faster than new coal can form.'},
    {q:'But WHY does the Sun not run out?',a:'The Sun will keep shining for billions of years, far longer than people have lived on Earth.'},
    {q:'But WHY use fuels at all, if burning them warms the planet?',a:'Fuels give a lot of power, and our machines were built for them. Changing takes time, so we use more sun, wind and water, and waste less.'}
  ],
  turn:[
    {type:'teach',c:'energy-renew',q:'Topi says: \u201cNuclear power never runs out because it is so strong. Hoop!\u201d What do you tell Topi?',opts:[{t:'Sunshine will soon run out, not nuclear power',m:'energy-sunout'},'Sun, wind and water come back, but uranium does not',{t:'Yes, Topi. Nuclear power is renewable because it is strong',m:'energy-nuclear'}],a:1,uses:['renewable','non-renewable'],hint:'Which energy sources keep coming back? Which one is dug from the ground?',why:'Sun, wind and water keep coming back, so they are renewable. Uranium is dug up and only so much exists, so nuclear power is non-renewable.'},
    {type:'fill',c:'energy-renew',q:'Coal, oil and natural gas formed from ancient plants and animals. Together they are called ___.',bank:['fossil fuels',{t:'renewable energy',m:'energy-forever'},'solar panels'],a:'fossil fuels',uses:['fossil-fuel'],hint:'Fossils are the very old remains of plants and animals.',why:'Coal, oil and gas are fossil fuels. They formed over millions of years, and burning them adds gas to the blanket round the Earth.'},
    {c:'energy-mix',q:'In words, where does the biggest single share of Pakistan\u2019s electricity come from?',opts:[{t:'Sunshine, caught by the solar panels',m:'energy-allsolar'},'Burning fuels such as gas, coal and oil','Water power from the big river dams'],a:1,hint:'Solar panels are spreading fast, but do they give the biggest single share yet?',why:'The biggest share comes from burning fuels (gas, coal and oil). Dams and nuclear plants make a lot too. Solar panels are spreading fast.'},
    {c:'energy-renew',q:'A huge dam is built on a river to make water power. Does the dam change the river?',opts:[{t:'No, renewable power has no effect on nature',m:'energy-noeffect'},{t:'Yes, it makes the river flow faster everywhere'},'Yes, it changes the river and its banks'],a:2,hint:'A dam is a big wall across the river. What happens to the water and the land around it?',why:'A dam stores water in a reservoir and changes how the river flows. Water power is renewable, but it can still affect nature.'},
    {c:'energy-mix',q:'Which is a good way to save power at home?',opts:['Switch off lights and fans you are not using',{t:'Leave them on, because sunshine is free',m:'energy-waste'},{t:'Do nothing, because only power stations matter',m:'energy-tiny'}],a:0,hint:'Think about a light that is on in an empty room.',why:'Power we save is power nobody has to make. Many homes saving a little add up to a lot.'},
    {c:'energy-renew',transfer:true,q:'A home has a small wind turbine, a windmill that makes electricity. On a calm day it stops. Is wind power still renewable?',opts:['Yes. The wind comes back after calm days',{t:'No, because it stops on calm days',m:'energy-calm'},{t:'No, because wind is a kind of fossil fuel'}],a:0,hint:'Does the Sun disappear at night? Does it come back?',why:'Renewable means the source keeps coming back. A calm day is only a pause, and the wind returns.'}
  ],
  more:[
    {c:'energy-renew',q:'A pretend village makes power from sea waves. Which kind of energy is this?',
      opts:['Renewable, as waves keep coming',{t:'Non-renewable, as waves can go calm',m:'energy-calm'},'Non-renewable, as it is a fossil fuel'],a:0,
      hint:'Will the waves come back?',
      why:'Waves keep coming back, so wave power is renewable. A calm spell is only a pause.'},
    {c:'energy-renew',q:'Natural gas comes out of the ground every day. Will it last for ever?',
      opts:[{t:'Yes, new gas forms as fast as we use it',m:'energy-forever'},'No, we use it far faster than it forms',{t:'Yes, all fuel from the ground is endless',m:'energy-forever'}],a:1,
      hint:'Think how long it took to form.',
      why:'Gas took millions of years to form. We use it much faster than that, so it can run out.'},
    {c:'energy-mix',q:'A home has solar panels. Is it still worth switching off a fan that nobody is using?',
      opts:[{t:'No, sun power is fine to waste',m:'energy-waste'},{t:'No, one home is too small to matter',m:'energy-tiny'},'Yes, power we save need not be made'],a:2,
      hint:'Think about what happens when lots of homes save.',
      why:'Saved power is power nobody has to make, and many homes saving a little add up.'},
    {c:'energy-mix',q:'Solar panels are spreading fast in Pakistan. Does this mean most electricity now comes from the sun?',
      opts:[{t:'Yes, most of it now comes from solar panels',m:'energy-allsolar'},'No, burning fuels still give the biggest share','Yes, no other kind of power is used now'],a:1,
      hint:'Spreading fast is not the same as biggest.',
      why:'Solar is growing, but burning gas, coal and oil still gives the biggest share.'}
  ],
  recall:[
    {c:'warm-blanket',q:'Which sentence about the greenhouse effect is correct?',opts:[{t:'It is another name for the ozone hole',m:'warm-ozone'},{t:'It is always bad, even the natural part',m:'warm-allbad'},'Gases trap heat, some of it naturally'],a:2,hint:'Think of a blanket round the Earth.',why:'The greenhouse effect is gases trapping heat like a blanket. Some of it is natural and keeps Earth warm. It is not the ozone hole.'},
    {c:'jobs-crops',q:'Rice is eaten by families and also sold to other countries. What kind of crop is rice?',opts:[{t:'Only a food crop, because people eat it',m:'jobs-rice'},'Both a food crop and a cash crop',{t:'Only a cash crop, because it is sold abroad'}],a:1,hint:'A crop can be eaten at home and sold, both at once.',why:'Rice feeds families and is also sold abroad, so it is both a food crop and a cash crop.'},
    {c:'move-towns',q:'Many families move from villages to a busy town to find work. What happens to the town?',opts:[{t:'Nothing changes, because most people already live in cities',m:'move-most'},{t:'It becomes urban, which means a small village',m:'move-urban'},'It grows and becomes more urban'],a:2,hint:'People moving in means more homes, shops and roads.',why:'When many families move in, the town grows. Urban means a busy built-up place such as a town or a city, not a village.'}
  ],
  gadget:{id:'solarTorch',name:'Solar Torch',line:'A torch that charges in sunshine and shines in the dark. Taimur promises never to shine it in anyone\u2019s eyes.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'Sun, wind and water power do not run out. Coal, oil and gas can, and burning them warms the planet.'},
    {who:'junaid',face:'happy',say:'This Solar Torch is the warmest thing I have held in years. Even the penguins would queue for it.'},
    {who:'inaya',face:'think',say:'Six notes, and the sixth place is where the sun works hardest. Dr Junaid, you have travelled all over the world. Where is that?'},
    {who:'junaid',face:'happy',say:'In Pakistan, the Thar desert is one of the sunniest places: wide, dry and golden. Let us turn the globe there.'},
    {who:'narrator',scene:'globeRoom',say:'In the globe room, Ilyas turns the old globe slowly, until the golden sand of the Thar desert faces the window.'},
    {who:'narrator',fx:'ding',say:'Ding! The sixth note rings out. All six notes join together, and the old globe plays a whole tune for the first time in fifty years.'},
    {who:'taimur',face:'wow',say:'It is playing a whole song! Wait, wait, wait! Something clicked at the bottom of the stand!'},
    {who:'narrator',say:'A little drawer in the stand slides open. Inside lies a folded sheet of old, yellow paper. It shows a world of wobbly blobs, one labelled \u201cAfrica (I think)\u201d.'},
    {who:'ilyas',face:'happy',say:'My first map of the world. I drew it when I was eight years old. I had forgotten all about it.'},
    {who:'taimur',face:'cheer',say:'It looks like my maps!'},
    {who:'ilyas',face:'smug',say:'Every map-maker starts with wonky continents, Taimur. Hmm, let the map decide: this one is not so bad.'},
    {who:'narrator',scene:'junction',fx:'ding',say:'The platform clock says 4:15. A whistle blows. The 4:15 pulls in, exactly on time.'},
    {who:'inaya',face:'wow',say:'On time! Zero minutes late! I have to write that on my score sheet twice.'},
    {who:'ilyas',face:'happy',say:'Then today the whole world turned the right way. Where shall we explore next?'}
  ],teaser:'More worlds are coming. Visit your map wall!'}
});
})();
