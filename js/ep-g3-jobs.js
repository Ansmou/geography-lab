/* World 3 "People and Resources", chapter 5 (3.5): Farm, Factory, Shop. Sort toy: nine jobs into primary, secondary and tertiary. Closes the case: The Case of the Mixed-Up Cargo (crate five: cotton for the mill). */
(function(){
PL.word({id:'sector',w:'sector',say:'SEK-ter',room:'3.5',mean:'A group of jobs of the same kind. The three big groups are primary, secondary and tertiary.',ex:'Farming and fishing are in the primary sector.',root:'From a Latin word for to cut, because a sector is a piece cut from a whole.',formal:'An economic sector is a group of jobs of one type: primary (raw materials), secondary (making things) or tertiary (services).',ur:'شعبہ'});
PL.word({id:'food-crop',w:'food crop',say:'FOOD krop',room:'3.5',mean:'A crop that farmers grow mainly for people to eat.',ex:'Wheat is a food crop: it is ground into flour for roti.',root:'Crop comes from an old English word for the head of a grain plant.',formal:'A food crop is grown mainly to feed the people who grow it and the people near them.',ur:'غذائی فصل'});
PL.word({id:'cash-crop',w:'cash crop',say:'KASH krop',room:'3.5',mean:'A crop that farmers grow mainly to sell for money.',ex:'Cotton is a cash crop: the farmer sells it to the mill.',root:'Cash means ready money. A cash crop is grown to earn cash.',formal:'A cash crop is grown mainly to be sold, for example to factories or to other countries, rather than eaten at home.',ur:'نقد آور فصل'});

NEXT.concept({id:'jobs-sectors',name:'Three kinds of jobs',world:'g3',room:'3.5',sum:'Primary jobs take things from nature, secondary jobs make things, and tertiary jobs give services. A job goes in a box by what the work does, not where it happens.',dinner:'A baker bakes bread from flour. Which kind of job is that? And the farmer who grew the wheat?',home:'List five jobs on your street and sort them into: takes from nature, makes things, helps people.'});
NEXT.concept({id:'jobs-crops',name:'Food crops and cash crops',world:'g3',room:'3.5',sum:'A food crop is grown mainly to eat, a cash crop mainly to sell, and rice is both. Rabi crops are sown in winter, kharif crops in summer.',dinner:'Is the wheat in our roti a food crop or a cash crop? Could a farmer sell some of it too?',home:'Find three crops in the kitchen and say if each is a food crop, a cash crop or both.'});

NEXT.misc({id:'jobs-outdoor',c:'jobs-sectors',kid:'A driver works outdoors but takes nothing from nature: he moves things for people, so it is a service. Primary means taking things from nature.',parent:'Children often sort a job by where the work happens, not by what the work does.',talk:'Ask: a farmer and a bus driver both work outdoors. Which one takes something from nature?'});
NEXT.misc({id:'jobs-mill',c:'jobs-sectors',kid:'It is easy to think a mill worker is primary, as cotton comes from a farm. But the mill worker does not grow it. Making it into cloth is secondary.',parent:'Children often sort a worker by where the material came from, not by what the worker does with it.',talk:'Ask: a baker uses wheat from a farm. Is the baker a farmer?'});
NEXT.misc({id:'jobs-shop',c:'jobs-sectors',kid:'A shopkeeper handles things all day but does not make them. Selling is a service, so it is tertiary.',parent:'Children often confuse selling goods with making goods.',talk:'Ask: does the shopkeeper make the biscuits, or help you get them?'});
NEXT.misc({id:'jobs-rice',c:'jobs-crops',kid:'Many people first think rice is only a food crop. Rice is also sold to other countries, so it is a food crop and a cash crop.',parent:'Children often put each crop in one box only.',talk:'Ask: can a crop be eaten at home and sold abroad too?'});
NEXT.misc({id:'jobs-add',c:'jobs-sectors',kid:'Picture everyone who has a job. “Not on farms” means take the farm workers away from everyone, so the answer is smaller than the whole. Do not add.',parent:'Children sometimes add the two numbers instead of taking one away.',talk:'Ask: 20 children, 12 wearing hats. How many have no hat? Can the answer be bigger than 20?'});
NEXT.misc({id:'jobs-machine',c:'jobs-sectors',kid:'A common idea is that any job with a machine is secondary. But a truck driver makes nothing: he moves things for people, which is a service.',parent:'Children often link secondary jobs with machines, not with making things.',talk:'Ask: does a bus driver make something new, or take people somewhere?'});
NEXT.misc({id:'jobs-rabi',c:'jobs-crops',kid:'Look at both ends of the season. Rabi crops go in the ground in winter and are cut in spring. Kharif crops go in the ground in summer and are cut in autumn.',parent:'Children often mix up the sowing season with the harvest season.',talk:'Ask: wheat is cut in spring. When was it sown?'});
NEXT.misc({id:'jobs-cottonfood',c:'jobs-crops',kid:'You are not alone if you think cotton is a food crop, as we use it daily. A food crop is one we mainly eat. Cotton goes to the mill, so it is a cash crop.',parent:'Children often mix up a crop we use daily with a crop we eat.',talk:'Ask: do we eat our cotton shirts? Where does cotton go from the farm?'});

NEXT.episode({
  id:'g3-jobs',title:'Farm, Factory, Shop',world:'g3',room:'3.5',age:'10+',
  scene:'town',guest:'mehboob',
  concepts:['jobs-sectors','jobs-crops'],words:['sector','food-crop','cash-crop'],
  hook:[
    {who:'narrator',say:'Shehzadi rolls across Bara Shehr and stops beside the cotton mill. This textile mill is a factory that turns cotton into thread and cloth. The last crate is big, soft and white.'},
    {who:'mehboob',face:'happy',say:'Clouds? Ha! No, no, my friend. Cotton! Shehzadi, my dear, please open the back door slowly, so nobody gets a face full of fluff.'},
    {who:'narrator',say:'The door swings open. A white puff floats out and lands on Taimur\u2019s nose.'},
    {who:'taimur',face:'wow',say:'It is like a cloud you could sleep on! Wait, wait, wait. Where does cotton come from? Does it grow, or does a machine make it?'},
    {who:'inaya',face:'smug',say:'Riddle time! A plant in the field, a mill in the town, a shop for the cloth, where the shirts hang down. How many kinds of job is that?'},
    {who:'ilyas',face:'think',say:'Hmm. Field, mill and shop are three different kinds of job. Geographers sort jobs into three big groups with long names: primary, secondary and tertiary.'},
    {who:'mehboob',face:'cheer',say:'Then I am secondary! I work with a machine, and Shehzadi is a machine. Ha ha ha!'},
    {who:'topi',face:'smug',say:'Mehboob drives outdoors, so he is primary, like a farmer. Hoop!'},
    {who:'ilyas',face:'think',say:'Hmm. Two ideas about one driver. Let the sorting decide. Here are nine jobs and three boxes. Ask what the work really does.'}
  ],
  predict:{q:'A mill worker turns cotton into cloth. Which kind of job is that?',c:'jobs-sectors',truth:'making',opts:[
    {k:'making',label:'A making job',icon:'<svg viewBox="0 0 100 100"><polygon points="16,80 16,48 34,36 34,48 52,36 52,48 70,36 70,80" fill="#c9a37a"/><rect x="60" y="14" width="9" height="26" fill="#8a6f55"/><rect x="24" y="58" width="10" height="10" fill="#fff8e0"/><rect x="42" y="58" width="10" height="10" fill="#fff8e0"/></svg>'},
    {k:'nature',label:'A from-nature job',icon:'<svg viewBox="0 0 100 100"><path d="M50 86V44" stroke="#5fa84f" stroke-width="5" fill="none"/><path d="M50 70q-16 -4 -20 -16M50 62q14 -2 20 -14" stroke="#5fa84f" stroke-width="4" fill="none"/><g fill="#fffdf6" stroke="#cfc6a8" stroke-width="2"><circle cx="50" cy="34" r="12"/><circle cx="32" cy="48" r="10"/><circle cx="68" cy="44" r="10"/></g></svg>',m:'jobs-mill'}]},
  toyTip:'Tap a job, then tap the box where it belongs. A wrong box bounces back with a clue.',
  toy:{type:'sort',prompt:'What kind of job is it? Tap a job, then a box.',
    bins:[{id:'p',label:'Primary (from nature)'},{id:'s',label:'Secondary (making)'},{id:'t',label:'Tertiary (services)'}],
    items:[
      {t:'Cotton farmer',bin:'p',hint:'Growing cotton in a field takes from nature.'},
      {t:'Fisher',bin:'p',hint:'Fish come out of the water: that takes from nature.'},
      {t:'Salt miner',bin:'p',hint:'Salt comes out of the ground: that takes from nature.'},
      {t:'Textile mill worker',bin:'s',hint:'It makes cloth from cotton.',m:'jobs-mill'},
      {t:'Flour miller',bin:'s',hint:'Grinding wheat into flour makes something new.'},
      {t:'Truck builder',bin:'s',hint:'Building trucks makes something new.'},
      {t:'Shopkeeper',bin:'t',hint:'A shop sells things that other people made.',m:'jobs-shop'},
      {t:'Teacher',bin:'t',hint:'Teaching helps people: that is a service.'},
      {t:'Truck driver',bin:'t',hint:'Driving is a service: he moves things for people.',m:'jobs-outdoor'}
    ]},
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){var w=(E.last&&E.last.wrong)||0;return (E.pred==='making'?'You said a making job. Yes! The':'You said a from-nature job. A fair guess, because cotton comes from a plant. But the')+' mill worker does not grow the cotton. The mill turns it into cloth. '+(w>0?'A few jobs bounced back with a clue, and that is how sorting works.':'Not one job bounced back. Neat sorting!');}},
    {who:'ilyas',face:'smug',say:'A {{sector}} is a group of jobs of the same kind. Primary jobs take things from nature: farming, fishing, mining. Secondary jobs make things: cloth, flour, trucks.'},
    {who:'ilyas',face:'smug',say:'Tertiary jobs are services. A service is help for people, not a thing you hold: selling, teaching, driving, nursing. Some people add a fourth group, quaternary, for research and computers. We will just name it today.'},
    {who:'mehboob',face:'worry',say:'So I make nothing and dig nothing. I carry. A service, then: tertiary! Shehzadi, my dear, you are a fine machine, but the machine does not choose the box. The work does.'},
    {who:'topi',face:'worry',say:'Outdoors does not make a job primary. Topi\u2019s crest goes down. Hoop!'},
    {who:'topi',face:'happy',say:'Primary takes from nature. Driving helps people. Crest up. Hoop!'},
    {who:'inaya',face:'think',say:'Look at one bale: a farmer picks the cotton (primary), the mill makes cloth (secondary), a shop sells the cloth (tertiary). One bale, all three sectors!'},
    {who:'taimur',face:'cheer',say:'Look at my cotton beard! I am Ilyas Sahib!'},
    {who:'ilyas',face:'smug',say:'Hmm. A beard is not a job, Taimur. But I think mine is a little neater.'},
    {who:'ilyas',face:'smug',say:'Farmers grow two kinds of crop. A {{food-crop}} is grown mainly to eat, like the golden wheat of this spring harvest. A {{cash-crop}} is grown mainly to sell, like cotton and sugarcane.'},
    {who:'ilyas',face:'happy',say:'Rice is both. Families eat it here, and it is also sold to other countries. So one crop can be a food crop and a cash crop.'},
    {who:'ilyas',face:'smug',say:'Crops also have sowing seasons. Rabi crops are sown in winter and cut in spring, like wheat. Kharif crops are sown in the hot summer, like cotton and rice.'},
    {who:'inaya',face:'think',say:'Now a pretend village, not a real one. 20 people there have jobs, and 12 of them work on farms. Farm work is primary. The others do jobs like milling flour or keeping a shop.'}
  ],
  why:[
    {q:'But WHY is a driver not primary? He works outdoors!',a:'Primary means taking things from nature, like crops, fish or salt. A driver takes nothing from nature. He moves things for people, so his job is a service.'},
    {q:'Why is the mill worker secondary and not primary?',a:'The cotton came from a farm, but the mill worker does not grow it. The mill makes cloth from it, and making things is secondary.'},
    {q:'Why do farmers grow cotton if we cannot eat it?',a:'Cotton is a cash crop. The farmer sells it to the mill, and the money buys food and other things for the family.'}
  ],
  turn:[
    {type:'teach',c:'jobs-sectors',q:'Topi cannot decide. “A driver works outdoors with a big truck. Which kind of job is his? Hoop!” Help Topi.',opts:['Tertiary, because driving is a service',{t:'Primary, as he works outdoors all day',m:'jobs-outdoor'},{t:'Secondary, as a truck is a machine',m:'jobs-machine'}],a:0,hint:'Primary takes things from nature. What does a driver take from nature?',why:'A driver takes nothing from nature and makes nothing. He moves things for people, which is a service, so the job is tertiary.'},
    {type:'num',c:'jobs-sectors',q:'In a pretend village, 20 people have jobs. 12 of them work on farms. How many people do NOT work on farms?',a:8,min:0,max:40,step:1,wrong:{'32':'jobs-add'},hint:'Take the 12 farm workers away from the 20.',why:'20 take away 12 leaves 8. So 8 people have other jobs.'},
    {c:'jobs-crops',q:'A farmer grows rice. What kind of crop is rice?',opts:['Both: eaten here and sold abroad',{t:'Just a food crop: rice is for eating',m:'jobs-rice'},{t:'Just a cash crop: rice is for selling'}],a:0,hint:'Think about who eats rice and who else buys it.',why:'Families eat rice here, and it is also sold to other countries. So it is a food crop and a cash crop.'},
    {type:'fill',c:'jobs-crops',q:'Farmers grow cotton mainly to sell it to the mill. Cotton is a ___.',bank:['cash crop',{t:'food crop',m:'jobs-cottonfood'},'sector'],a:'cash crop',uses:['cash-crop'],hint:'Is cotton grown mainly to eat, or mainly to sell?',why:'Cotton goes to the mill and is sold for money, so it is a cash crop.'},
    {type:'order',c:'jobs-sectors',q:'Put the cotton\u2019s journey in order, from the start.',items:['A farmer grows cotton in a field','The mill makes cloth from the cotton','A shop sells the cloth'],why:'The farmer grows the cotton (primary), the mill makes cloth (secondary), and the shop sells it (tertiary).'},
    {c:'jobs-crops',hard:true,q:'A farmer sows wheat in November and cuts it in April. What kind of crop is wheat?',opts:['Rabi, because it is sown in winter',{t:'Kharif, because it is cut in spring',m:'jobs-rabi'},{t:'Neither: wheat is sown at any time'}],a:0,hint:'Rabi crops grow through the cold months. Kharif crops grow through the hot months.',why:'Wheat goes in the ground in winter and is cut in spring, so it is a rabi crop. The word rabi means spring, the time of the harvest.'},
    {c:'jobs-sectors',transfer:true,q:'In a seaside town, which job is a primary job?',opts:['Catching crabs along the sandy beach',{t:'Watching swimmers as a lifeguard',m:'jobs-outdoor'},{t:'Building boats from wood in a shed',m:'jobs-mill'}],a:0,hint:'Primary takes things from nature. Which job does that?',why:'Catching crabs takes from nature. A lifeguard gives a service, and a boat builder makes things, even though the wood came from trees.'}
  ],
  more:[
    {type:'num',c:'jobs-sectors',q:'In a pretend town, 30 people have jobs. 9 catch fish and 8 make cloth. All the others teach, drive or sell things. How many have tertiary jobs?',a:13,unit:'people',min:0,max:60,step:1,wrong:{'47':'jobs-add'},
      hint:'Take away the people who catch fish and the people who make cloth.',
      why:'Teaching, driving and selling are services, so they are tertiary. 9 + 8 = 17 people do other jobs, and 30 - 17 = 13.'},
    {c:'jobs-sectors',q:'Which of these people does a secondary job?',
      opts:[{t:'A shopkeeper who sells bread all day',m:'jobs-shop'},'A baker who makes bread from flour',{t:'A driver who runs a big lorry engine',m:'jobs-machine'}],a:1,
      hint:'Secondary jobs make things. Who makes something?',
      why:'The baker makes a new thing, bread. Selling and driving are services.'},
    {c:'jobs-crops',q:'A farmer sows cotton in the hot summer. Is cotton a rabi crop or a kharif crop?',
      opts:[{t:'Rabi, as it is cut when days cool',m:'jobs-rabi'},'Neither, as we cannot eat cotton','Kharif, as it is sown in summer'],a:2,
      hint:'Which crops go in the ground in the hot months?',
      why:'Kharif crops are sown in the hot summer and cut in autumn. The word kharif means autumn.'},
    {c:'jobs-crops',q:'Farmers grow a pretend plant and sell it all to a rope maker. Nobody eats it. What kind of crop is it?',
      opts:['A cash crop, as it is grown to sell',{t:'A food crop, as we use rope every day',m:'jobs-cottonfood'},'A food crop, as it grows on a farm'],a:0,
      hint:'A food crop is grown mainly to eat.',
      why:'A cash crop is grown mainly to sell. A food crop is grown mainly to eat, and nobody eats this plant.'}
  ],
  recall:[
    {c:'move-pushpull',q:'A family leaves a village and moves to a city. Which of these is a pull factor?',opts:['Good schools in the city',{t:'The village well has dried up',m:'move-swap'},{t:'Only jobs pull people to a city',m:'move-one'}],a:0,hint:'A pull factor draws people towards the new place.',why:'A pull factor draws people towards a place, like good schools. A dried-up well pushes people away.'},
    {c:'dens-why',q:'A pretend district has steep, dry hills in the north and a flat plain with a river in the south. Where will more people live?',opts:['On the flat plain beside the river',{t:'In the steep, dry northern hills',m:'dens-hills'},{t:'Far from the river, in a quiet spot'}],a:0,hint:'Think about flat land, water and roads.',why:'Flat land, water and roads make it easy to live and work, so more people gather there than on steep, dry hills.'},
    {c:'cgraph-read',q:'A climate graph has bars and one line. What do the bars show?',opts:['How much rain falls each month',{t:'How warm it is each month',m:'cgraph-swap'},{t:'How windy it is each month'}],a:0,hint:'Think about what a rain gauge collects each month.',why:'The bars show how much rain fell in each month. The line shows the temperature.'}
  ],
  gadget:{id:'cottonBoll',name:'Cotton Boll',line:'A soft white boll from the last bale. Taimur has already tried it as a beard.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'Some jobs take things from nature, some make things, and some help people: primary, secondary and tertiary. One bale of cotton used all three.'},
    {who:'narrator',say:'Express crawls into the mill yard last, as always. Five paper labels are stuck all over his shell, curled and dusty, where the wind put them.'},
    {who:'inaya',face:'cheer',say:'Five labels: the tree nursery, Ilyas Sahib, the Survey Office, the bus stand and the mill. Seedlings, salt lamps, map tiles, tickets and cotton. Every crate had its owner!'},
    {who:'taimur',face:'wow',say:'The wind stuck the answers on Express! He was the last to arrive, but he brought the labels!'},
    {who:'mehboob',face:'cheer',say:'Five crates, five owners, five labels. Shehzadi, my dear, we can go home.'},
    {who:'ilyas',face:'think',scene:'junction',say:'And I have a job for myself too. That old globe in the waiting room needs a good dusting.'},
    {who:'narrator',fx:'ding',say:'Ilyas Sahib blows. A cloud of dust flies up, and from deep inside the globe comes one tiny, rusty ping.'}
  ],teaser:'Coming next: Seven Continents, Five Oceans',to:'g4-continents'}
});
})();
