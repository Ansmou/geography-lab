/* World 3 "People and Resources", chapter 4 (room 3.4): Why Towns Grow. Case: The Case of the Mixed-Up Cargo, crate four (bus tickets for the Bara Shehr bus stand).
   Sort toy (pretend village): 8 reasons, 4 push (no work after harvest, the well has dried up, no hospital nearby, school only to class 5)
   and 4 pull (jobs in factories, a big hospital, a college for teenagers, cousins already live there). ran({wrong, tries}).
   Real facts (about): 4 in 10 Pakistanis live in towns and cities, so about 6 in 10 in villages; Karachi and Lahore have more than 10 million people each. */
(function(){
PL.word({id:'migration',w:'migration',say:'my-GRAY-shun',room:'3.4',mean:'When people move from one place to another to live there. It can be a short move or a long one.',ex:'Many families made the migration from their villages to Bara Shehr.',root:'From a Latin word meaning to move from one place to another.',formal:'Migration is the movement of people from one place to another, usually to live or work.',ur:'نقل مکانی'});
PL.word({id:'push-factor',w:'push factor',say:'PUSH FAK-ter',room:'3.4',mean:'A reason that pushes people to leave the place where they live, such as no work or a dried-up well.',ex:'A dried-up well was a push factor for the village.',root:'A push is a shove, so it sends people away.',formal:'A push factor is a condition at a person’s home place that encourages them to leave.',ur:'دھکیلنے والی وجہ'});
PL.word({id:'pull-factor',w:'pull factor',say:'PULL FAK-ter',room:'3.4',mean:'A reason that pulls people towards a new place, such as jobs or a big hospital.',ex:'Jobs in factories are a pull factor for a town.',root:'A pull is a tug, so it draws people in.',formal:'A pull factor is an attraction of another place that encourages people to move there.',ur:'کھینچنے والی وجہ'});
PL.word({id:'urban',w:'urban',say:'UR-bun',room:'3.4',mean:'To do with a town or city, where many people, shops and buildings are close together.',ex:'Bara Shehr is an urban place, with a busy bus stand.',root:'From a Latin word for a city.',formal:'Urban areas are towns and cities, with many people and mostly built-up land.',ur:'شہری'});
PL.word({id:'rural',w:'rural',say:'ROOR-ul',room:'3.4',mean:'To do with the countryside: villages and farms, with fewer people and more open land.',ex:'A village among wheat fields is a rural place.',root:'From a Latin word for the countryside.',formal:'Rural areas are countryside areas with fewer people, often based on farming.',ur:'دیہی'});

NEXT.concept({id:'move-pushpull',name:'Push factors and pull factors',world:'g3',room:'3.4',sum:'A push factor pushes people away from where they live, like no work or a dry well. A pull factor pulls them towards a new place, like jobs or a big hospital. People often have more than one reason.',dinner:'Think of a family that moved house, or a bird that flies away for winter. What pushed them out? What pulled them in?',home:'Write 3 push reasons and 3 pull reasons for moving from a village to a town. Which one would matter most to you?'});
NEXT.concept({id:'move-towns',name:'People moving makes towns grow',world:'g3',room:'3.4',sum:'When many people move to a town, it grows and needs more water, homes and buses. Urban means a town or city. Rural means the countryside. About 4 in 10 Pakistanis live in towns and cities.',dinner:'What does a town need more of when many new families arrive? Who plans for that?',home:'Look at a map of your area. Mark which places are urban and which are rural. Where do you think people are moving to?'});

NEXT.misc({id:'move-swap',c:'move-pushpull',kid:'Think of a door. A push sends people out, away from where they live. A pull draws them towards a new place. A big hospital in town is a pull.',parent:'Children often swap push and pull.',talk:'Ask: is a school in town a push or a pull for a village family? How can you tell?'});
NEXT.misc({id:'move-one',c:'move-pushpull',kid:'It is easy to think everyone moves for one reason only. Most families have several: a dry well can push them out while a job pulls them in.',parent:'Children often look for one single reason for a move.',talk:'Ask: can you think of two reasons a family might move at the same time?'});
NEXT.misc({id:'move-urban',c:'move-towns',kid:'Urban means a town or city. A village with farms around it is rural.',parent:'Children often mix up urban and rural.',talk:'Ask: is the place where you live urban or rural? How do you know?'});
NEXT.misc({id:'move-most',c:'move-towns',kid:'Karachi and Lahore are huge, so you are not alone if you think most people live in big cities. But about 6 in 10 people in Pakistan still live in villages.',parent:'Children often think big cities hold most of the people.',talk:'Ask: why do you think the biggest cities feel like they hold everyone?'});
NEXT.misc({id:'move-empty',c:'move-towns',kid:'Villages do not empty out when people move to towns. About 6 in 10 Pakistanis still live in them.',parent:'Children often think moving to towns leaves villages with nobody.',talk:'Ask: who looks after the fields and animals while some people are away in town?'});
NEXT.misc({id:'move-easy',c:'move-towns',kid:'Many people first think a big town fixes every problem. Towns bring jobs, schools and hospitals, but as they grow they need more water, homes and buses.',parent:'Children often think a big town has no problems at all.',talk:'Ask: what might a very crowded town need more of? Who could help plan it?'});

NEXT.episode({
  id:'g3-towns',title:'Why Towns Grow',world:'g3',room:'3.4',age:'8+',scene:'town',guest:'mehboob',
  concepts:['move-pushpull','move-towns'],words:['migration','push-factor','pull-factor','urban','rural'],
  hook:[
    {who:'narrator',say:'Bara Shehr at noon: striped shop awnings, rickshaws, and a crowded bus stand. Shehzadi’s horn plays its long, wobbly tune. A bus nearby answers with exactly the same one.'},
    {who:'mehboob',face:'worry',say:'Shehzadi, my dear, please do not be jealous. His horn has no style at all. Yours is much prettier.'},
    {who:'ilyas',face:'think',say:'Hmm. When I walked here with my measuring chain, the road ended at the sweet shop. Now new houses reach the edge of the fields, and the buses are crowded.'},
    {who:'taimur',face:'wow',say:'Sweet shop?! Wait, wait, wait! My map of Bara Shehr is nothing but sweet shops: Samosa Square, Jalebi Junction, Barfi Bridge. Where did all these people come from?'},
    {who:'mehboob',face:'happy',say:'From the villages, friend. People move to Bara Shehr, so the town keeps growing. It needs more water, more houses and more buses, and many people are working on that.'},
    {who:'narrator',say:'The bus-stand clerk signs for crate four and lifts the lid. Inside are hundreds of tiny paper tickets, for a new bus route from the villages to Bara Shehr.'},
    {who:'topi',face:'smug',say:'Pull factors push and push factors pull. Hoop!'},
    {who:'ilyas',face:'happy',say:'Hmm, let the map decide. Some reasons push people away from a place. Some pull them towards one. First a guess, then we sort the reasons.'}
  ],
  predict:{q:'A new factory opens in Bara Shehr. Is that a push or a pull?',c:'move-pushpull',truth:'pull',opts:[
    {k:'pull',label:'A pull: it draws people in',icon:'<svg viewBox="0 0 100 100"><rect x="50" y="44" width="40" height="38" fill="#8a8f99"/><rect x="56" y="24" width="8" height="22" fill="#6f747d"/><rect x="72" y="30" width="8" height="16" fill="#6f747d"/><path d="M8 64 H34" stroke="#17395c" stroke-width="7" stroke-linecap="round"/><path d="M30 52 L46 64 L30 76Z" fill="#17395c"/></svg>'},
    {k:'push',label:'A push: it sends people away',icon:'<svg viewBox="0 0 100 100"><rect x="50" y="44" width="40" height="38" fill="#8a8f99"/><rect x="56" y="24" width="8" height="22" fill="#6f747d"/><rect x="72" y="30" width="8" height="16" fill="#6f747d"/><path d="M42 64 H16" stroke="#17395c" stroke-width="7" stroke-linecap="round"/><path d="M20 52 L4 64 L20 76Z" fill="#17395c"/></svg>',m:'move-swap'}]},
  toyTip:'Tap a reason, then tap the box it belongs in. A wrong box bounces back with a clue.',
  toy:{type:'sort',prompt:'Why do people move from a village to Bara Shehr? Tap a reason, then tap a box.',
    bins:[{id:'push',label:'Push (leave village)'},{id:'pull',label:'Pull (go to city)'}],
    items:[
      {t:'No work after harvest',bin:'push',hint:'With no work, people leave to find some. That pushes them out of the village.'},
      {t:'The well has dried up',bin:'push',hint:'A dry well pushes families to leave and look for water.'},
      {t:'No hospital nearby',bin:'push',hint:'With no hospital near, people leave to find one. That is a push.',m:'move-swap'},
      {t:'School only to class 5',bin:'push',hint:'A school that stops early pushes families to move to a bigger one.'},
      {t:'Jobs in factories',bin:'pull',hint:'Jobs draw people to the town. That is a pull.'},
      {t:'A big hospital',bin:'pull',hint:'It draws people TO the city.',m:'move-swap'},
      {t:'A college for teenagers',bin:'pull',hint:'A college draws young people to the town.'},
      {t:'Cousins already live there',bin:'pull',hint:'Family already in town draws people towards it.'}
    ]},
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){var w=(E.last&&E.last.wrong)||0;return (E.pred==='pull'?'You said a pull. Yes! A new factory means jobs, and jobs draw people to the town. ':'You said a push. Hmm, let the map decide: a factory does not send people away. It calls them in with jobs, so it is a pull. ')+'You sorted all eight reasons'+(w?' with '+w+(w===1?' bounce.':' bounces.'):' with no bounces at all.');}},
    {who:'ilyas',face:'smug',say:'{{migration}} means people moving from one place to live in another. It can be a short move, from a village to the nearest town, or a long move to another country.'},
    {who:'ilyas',face:'happy',say:'A {{push-factor}} pushes people away from where they live. Examples are no work after harvest, a dried-up well, no hospital nearby, or a school that stops at class 5.'},
    {who:'ilyas',face:'happy',say:'A {{pull-factor}} pulls people towards a new place: jobs in factories, a big hospital, a college, or cousins who already live there.'},
    {who:'inaya',face:'cheer',say:'A push says “leave,” a pull says “come.” When many arrive, the town grows some.'},
    {who:'mehboob',face:'happy',say:'My cousin left his village because the well dried up. He came to Bara Shehr for a factory job. Two reasons, one bus ticket!'},
    {who:'ilyas',face:'smug',say:'{{urban}} means a town or city, where many people, shops and buildings are close together. {{rural}} means the countryside: villages and farms, with fewer people and more open land.'},
    {who:'ilyas',face:'think',say:'About 4 in 10 people in Pakistan live in towns and cities, so about 6 in 10 still live in villages. Karachi and Lahore are huge, with more than 10 million people each.'},
    {who:'ilyas',face:'happy',say:'When a town grows fast, it needs more water, homes, schools and buses. Towns can plan for that, and many people work to make it happen.'},
    {who:'topi',face:'cheer',say:'Topi had push and pull the wrong way round. A pull pulls people in. A push pushes them out. Crest up. Hoop!'},
    {who:'taimur',face:'happy',say:'Then my map of Bara Shehr needs people, not only sweet shops! Fine. Sweet shops AND people.'}
  ],
  why:[
    {q:'But WHY do people leave a village?',a:'Often something hard at home pushes them, like no work or a dry well. Often something good in town pulls them too.'},
    {q:'Does migration mean moving to another country?',a:'Not only. A short move from a village to the nearest town is migration too, and so is a move to another country.'},
    {q:'Is life in a big town easy for everyone?',a:'Not always. Many people find jobs, schools and hospitals. A growing town also needs more water, homes and buses, so people plan for that.'},
    {q:'Why do so many Pakistanis still live in villages?',a:'Farms need people to work them, and many families live near their fields and relatives. About 6 in 10 still live in villages.'}
  ],
  turn:[
    {type:'teach',c:'move-pushpull',q:'Topi says: “Pull factors push and push factors pull. Hoop!” What should the children tell him?',
      opts:['A pull draws people in; a push sends them away',{t:'Push draws people in, and pull sends them away',m:'move-swap'},{t:'People move for only one reason: a pull',m:'move-one'}],a:0,
      hint:'A pull is like a rope tugging you towards a place. Which one is the rope?',
      why:'A pull factor draws people towards a place, like jobs or a hospital. A push factor sends them away from where they live, like a dry well.'},
    {type:'fill',c:'move-towns',q:'When a family leaves its village to live in a town, that move is called ___.',
      bank:['migration','urban','rural','population'],a:'migration',uses:['migration'],
      hint:'Which word means people moving from one place to live in another?',
      why:'Migration means people moving from one place to live in another. Urban and rural describe the places themselves.'},
    {c:'move-towns',q:'Taimur says: “Most people in Pakistan live in big cities.” Is he right?',
      opts:['No: more people live in villages',{t:'Yes, nearly everyone lives in a city',m:'move-most'},{t:'No, as the villages are all empty now',m:'move-empty'}],a:0,
      hint:'Many people still live where the farms and fields are.',
      why:'About 4 in 10 Pakistanis live in towns and cities, so more people still live in villages, which are far from empty.'},
    {c:'move-pushpull',q:'A family leaves its village because the well dried up and the school stops at class 5. A cousin also finds them a job in town. What does this show?',
      opts:['People can have more than one reason',{t:'People move for one reason only',m:'move-one'},{t:'All three reasons are push factors',m:'move-swap'}],a:0,
      hint:'Count the reasons in the story. Are they all the same kind?',
      why:'The dry well and the school push the family out, and the job pulls them in. Most moves have more than one reason.'},
    {c:'move-towns',q:'What does “urban” mean?',
      opts:['A town or city with many people',{t:'A village with farms around it',m:'move-urban'},'A reason that pulls people to a town'],a:0,
      hint:'Think of Bara Shehr, with its bus stand and crowded shops.',
      why:'Urban means a town or city, with many people and buildings close together. A village among fields is rural.'},
    {c:'move-towns',q:'More and more families move to Bara Shehr. What happens to the town?',
      opts:['It grows, so it needs more water and homes',{t:'All is well, as moving fixes everything',m:'move-easy'},'It stays the same, as people only visit'],a:0,
      hint:'Think about the new houses at the edge of town and the crowded buses.',
      why:'More people means more homes, water, schools and buses are needed. Towns can plan for that, and many people work on it.'},
    {c:'move-pushpull',transfer:true,q:'A flock of birds leaves a dry pond and flies to a lake with plenty of fish. What is the pull factor for the birds?',
      opts:['The lake that has plenty of fish',{t:'The dry pond they left behind',m:'move-swap'},{t:'There is no pull, only a push',m:'move-one'}],a:0,
      hint:'A pull draws you towards a new place. Which place is the new one?',
      why:'The dry pond pushes the birds away, and the lake with fish pulls them in. Animals move for push and pull reasons too.'}
  ],
  more:[
    {c:'move-pushpull',q:'Which of these is a push factor?',
      opts:[{t:'A big hospital has opened in the town',m:'move-swap'},'There is no hospital near the village',{t:'A new college has opened in the city',m:'move-swap'}],a:1,
      hint:'A push sends people away from where they live.',
      why:'Having no hospital nearby can push a family to leave. The other two pull people in.'},
    {c:'move-pushpull',q:'Which pair has one push factor and one pull factor?',
      opts:[{t:'A big hospital, and new jobs in a town',m:'move-swap'},{t:'A dry well, and no work near home',m:'move-swap'},'A dry well, and new jobs in a town'],a:2,
      hint:'One should send people away. The other should draw them in.',
      why:'The dry well pushes people away. The new jobs pull them towards the town.'},
    {c:'move-towns',q:'Which of these places is rural?',
      opts:['A few homes with fields all round',{t:'A busy city full of shops and buses',m:'move-urban'},'A town with tall buildings side by side'],a:0,
      hint:'Rural means the countryside.',
      why:'Rural means the countryside, with villages, farms and open land. Towns and cities are urban.'},
    {type:'num',c:'move-towns',q:'About 4 in 10 people in Pakistan live in towns and cities. Picture 20 people like that. About how many of them would live in villages?',a:12,unit:'people',min:0,max:40,step:1,wrong:{'8':'move-most'},
      hint:'4 in 10 is the same as 8 in 20. Who is left?',
      why:'4 in 10 is the same as 8 in 20, so about 8 live in towns and cities. The rest live in villages: 20 - 8 = 12.'}
  ],
  recall:[
    {c:'dens-crowd',q:'Two pretend villages have the same number of people. One is spread over a big area, and the other is packed into a small area. Which has the higher population density?',
      opts:['The small one, with less room each',{t:'Both the same, as the people are equal',m:'dens-total'},{t:'The big one, as it covers more land',m:'dens-big'}],a:0,
      hint:'Density asks: how many people are in each square kilometre?',
      why:'The same people in a smaller area means more people in each square kilometre, so it is more crowded. Size alone does not decide it.'},
    {c:'irri-dam',q:'A high wall across a river stores water behind it. Where does the stored water sit?',
      opts:['In a reservoir behind the wall',{t:'In a lake that was always there',m:'irri-lake'},'In the canals below the wall'],a:0,
      hint:'The wall holds the river back, and the water collects behind it.',
      why:'A dam’s wall holds the river back, and the water collects in a reservoir behind it. The wall makes the reservoir; it is not a lake that was always there.'},
    {c:'mons-wind',q:'What is the monsoon?',
      opts:['A turning wind bringing summer rain',{t:'Any heavy rain, on any day of the year',m:'mons-anyrain'},{t:'Rain that falls in the cold winter',m:'mons-winter'}],a:0,
      hint:'Remember the wind that changes direction with the seasons.',
      why:'The monsoon is a wind that changes direction with the seasons. In summer it brings the heavy rain. A big shower on one day is not a monsoon.'}
  ],
  gadget:{id:'busTicket',name:'Bus Ticket',line:'A ticket for the new route from the villages to Bara Shehr. Taimur wants to ride it for the sweets.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'So people move to towns for jobs, schools and hospitals. Those are pull factors. They leave places with no work or water. Those are push factors.'},
    {who:'narrator',say:'The clerk stamps the first ticket for the new route, and the bus’s horn plays the wobbly tune again. Shehzadi’s headlamps look very cross.'},
    {who:'narrator',say:'Express has crawled in at last, with a paper ticket stuck to his shell. He seems to have chosen a window seat already.'},
    {who:'mehboob',face:'happy',say:'One crate left, friend. It is soft and white, and it goes to the cotton mill. Gently now, Shehzadi, my dear.'},
    {who:'taimur',face:'wow',say:'Clouds! Mehboob is delivering clouds!'}
  ],teaser:'Coming next: Farm, Factory, Shop'}
});
})();
