/* World 4 "Our Whole Planet", chapter 4 (4.4): Hot Rainforest, Frozen Antarctica. Sort toy: which feature helps where. Case: note four plays at Antarctica. */
(function(){
PL.word({id:'ecosystem',w:'ecosystem',say:'EE-koh-SIS-tum',room:'4.4',mean:'All the living things in a place, together with their surroundings, depending on each other.',ex:'The icy sea is an ecosystem: krill, fish, penguins and seals all depend on each other.',root:'From a Greek word for home, joined with system, a group of parts that work together.',formal:'An ecosystem is a community of living organisms interacting with each other and with their physical environment.',ur:'ماحولیاتی نظام'});
PL.word({id:'adaptation',w:'adaptation',say:'AD-ap-TAY-shun',room:'4.4',mean:'A special feature of a plant or animal that helps it live in the place where it lives.',ex:'A penguin’s thick blubber is an adaptation to the cold.',root:'From a Latin word meaning to fit something to something else.',formal:'An adaptation is a feature of an organism that helps it to survive in its environment.',ur:'ماحول کے مطابق خصوصیت'});
PL.word({id:'rainforest',w:'rainforest',say:'RAYN-FOR-ist',room:'4.4',mean:'A thick forest in a hot place, where it is warm and wet all year. Very tall trees and many animals live there.',ex:'Frogs and birds live high in the trees of the rainforest.',root:'Joins the words rain and forest.',formal:'A tropical rainforest is a dense forest near the equator, with high temperatures and heavy rainfall all year.',ur:'بارانی جنگل'});

NEXT.concept({id:'eco-adapt',name:'Features that suit a place',world:'g4',room:'4.4',sum:'Living things have features (adaptations) that suit where they live. A feature is not chosen: helpful ones build up slowly over very many generations.',dinner:'Why do you think a camel has wide feet? What would a penguin need in a hot place?',home:'Look at three plants near your home. How might their leaves suit the place they grow?'});
NEXT.concept({id:'eco-system',name:'Living things depend on each other',world:'g4',room:'4.4',sum:'An ecosystem is the living things in a place and their surroundings, all depending on each other.',dinner:'What would happen to the penguins if there were no krill or fish?',home:'Draw a food chain from a garden or a park, starting with the smallest living thing.'});

NEXT.misc({id:'eco-choose',c:'eco-adapt',kid:'An animal cannot grow a feature just by wanting it. Long ago some animals had a helpful feature, lived longer and had more babies. After very many generations it became common.',parent:'Children often think animals choose or wish for their features.',talk:'Ask: could you grow a thick coat just by wishing? How could a penguin end up with blubber?'});
NEXT.misc({id:'eco-swap',c:'eco-adapt',kid:'A feature that helps in one place may not help in another. Penguins huddle to stay warm in freezing wind, so a hot rainforest is the wrong home for them.',parent:'Children often think an animal would be fine anywhere.',talk:'Ask: would a rainforest frog be happy in the snow? What feature would it need?'});
NEXT.misc({id:'eco-same',c:'eco-adapt',kid:'Leaves are not the same everywhere. Rainforest leaves can have drip tips to shed rain, and plants in dry places may have tiny leaves or spines.',parent:'Children often think all leaves are alike.',talk:'Ask: how is a cactus different from a rainforest plant? Why?'});
NEXT.misc({id:'eco-alone',c:'eco-system',kid:'Living things in a place depend on each other: one eats another, or gives it a home. Take one away and the others can suffer.',parent:'Children often picture each animal living on its own.',talk:'Ask: what does a frog need from the trees and the insects around it?'});
NEXT.misc({id:'eco-pretty',c:'eco-adapt',kid:'Features like drip tips are not just for looks. Each one does a job that helps the plant or animal live where it lives.',parent:'Children may think an odd feature is only decoration.',talk:'Ask: what job could a pointy leaf tip do when it rains all day?'});
NEXT.misc({id:'eco-empty',c:'eco-system',kid:'Antarctica is not empty. Penguins, seals, fish and krill live in and by the sea, and a little moss grows on bare rocks.',parent:'Children often think very cold places have no life at all.',talk:'Ask: which animals can you name that live in icy places?'});

NEXT.episode({
  id:'g4-biomes',title:'Hot Rainforest, Frozen Antarctica',world:'g4',room:'4.4',age:'8+',
  scene:'globeRoom',sky:'night',guest:'junaid',
  concepts:['eco-adapt','eco-system'],words:['ecosystem','adaptation','rainforest'],
  hook:[
    {who:'narrator',say:'Night in the globe room. Stars peek through the window, and the old globe glows in the lamplight. The door bangs open, and in stomps Dr Junaid Soomro, an orange parka over three jumpers.'},
    {who:'junaid',face:'worry',say:'Brrr! Is the heater broken? It is a warm summer night, and I am freezing. I worked in Antarctica for a long time, and I still feel the cold.'},
    {who:'taimur',face:'wow',say:'Wait, wait, wait! You really lived in Antarctica? Did a penguin ever talk to you?'},
    {who:'junaid',face:'happy',say:'Not once. But they huddle, which means they stand packed close together to share warmth, and they take turns on the cold outside edge. That is how a penguin would do it!'},
    {who:'narrator',say:'Topi waddles up to Express and squeezes in tight. Express pulls his head into his shell. It is not a huddle. It is hardly even a hug.'},
    {who:'inaya',face:'smug',say:'One land is hot and drips all day. One land is ice, far, far away.'},
    {who:'topi',face:'smug',say:'Penguins grew thick blubber because they wanted to be warm. Hoop!'},
    {who:'ilyas',face:'think',say:'Hmm, let the map decide. Blubber, by the way, is a thick layer of fat under the skin. Here are eight clues from two very different places. For each one, decide where it helps living things survive.'}
  ],
  predict:{q:'Why do some rainforest leaves have pointy tips?',c:'eco-adapt',truth:'drip',opts:[
    {k:'drip',label:'So rain runs off fast',icon:'<svg viewBox="0 0 100 100"><path d="M50 14C26 36 22 58 36 72C44 80 62 80 70 70C80 56 74 34 50 14Z" fill="#5fa84f" stroke="#3f7d3a" stroke-width="3"/><path d="M50 72L50 90" stroke="#3f7d3a" stroke-width="4" stroke-linecap="round"/><path d="M50 94q-5-7 0-12q5 5 0 12Z" fill="#3f87c9"/><path d="M50 26V68" stroke="#3f7d3a" stroke-width="2.5"/></svg>'},
    {k:'pretty',label:'Only to look pretty',icon:'<svg viewBox="0 0 100 100"><path d="M50 14C26 36 22 58 36 72C44 80 62 80 70 70C80 56 74 34 50 14Z" fill="#8fd18a" stroke="#3f7d3a" stroke-width="3"/><circle cx="76" cy="26" r="7" fill="#f2a516"/><circle cx="26" cy="30" r="5" fill="#e2574c"/></svg>',m:'eco-pretty'}]},
  toyTip:'Tap a clue, then tap the box where it helps living things survive. A wrong box bounces back with a hint.',
  toy:{type:'sort',prompt:'Where does this help living things survive? Tap a clue, then a box.',
    bins:[{id:'rain',label:'Tropical rainforest'},{id:'ice',label:'Antarctica'}],
    items:[
      {t:'Drip-tip leaves',bin:'rain',hint:'Heavy rain falls here often, all year. A pointy tip lets the water run off the leaf.'},
      {t:'Buttress roots',bin:'rain',hint:'Buttress roots are wide, flat roots that spread out like props and hold a very tall tree up.'},
      {t:'Tall trees reach for light',bin:'rain',hint:'The forest floor is dark, so trees grow very tall to reach the sunlight at the top.'},
      {t:'Frog high in the treetops',bin:'rain',hint:'Treetops are warm and wet, with insects to eat, so some frogs live way up there.'},
      {t:'Thick blubber',bin:'ice',hint:'Blubber is a thick layer of fat under the skin. It keeps the body warm in freezing air and water.'},
      {t:'Penguins huddling',bin:'ice',hint:'Penguins stand close together to share warmth in the freezing wind. A hot rainforest needs no huddle.',m:'eco-swap'},
      {t:'Krill in the icy sea',bin:'ice',hint:'Krill are tiny shrimp-like animals that swim in cold seas. Fish, penguins and seals feed on them or on animals that do.'},
      {t:'Moss on bare, icy rocks',bin:'ice',hint:'Almost nothing grows in the cold, but a little moss clings to bare rocks. Antarctica is not empty.',m:'eco-empty'}
    ]},
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){return E.pred==='drip'?'You said pointy tips let the rain run off. Yes! Water slides off the tip, so the leaf dries fast in the warm, wet air.':'You said pointy tips are only for looks. Hmm, let the map decide: a drip tip has a job. It lets heavy rain run off the leaf.';}},
    {who:'ilyas',face:'smug',say:'A {{rainforest}} is a thick forest in a hot place, where it is warm and wet all year. Tall trees, drip tips and treetop frogs all suit it.'},
    {who:'ilyas',face:'smug',say:'Every clue you sorted is an {{adaptation}}: a special feature that helps a plant or animal live where it lives. Blubber is one. Drip tips are one too.'},
    {who:'junaid',face:'think',say:'Topi, a penguin cannot grow blubber, its thick layer of fat, just by wanting it. Long ago, some penguins had a little more blubber. They stayed warmer, lived longer and had more chicks.'},
    {who:'junaid',face:'smug',say:'A generation is one family step: a penguin, then its chicks. After very many generations, thick blubber became normal. The features that suit a place are the ones that last.'},
    {who:'topi',face:'worry',say:'Topi cannot grow a feature by wishing. Crest down. Hoop!'},
    {who:'junaid',face:'happy',say:'And a penguin in a rainforest would be in trouble. Too hot and wet for blubber, and no icy sea full of krill.'},
    {who:'ilyas',face:'smug',say:'Look at the icy sea. Tiny krill, little shrimp-like animals, feed the fish, the fish feed the penguins, and a leopard seal hunts the penguins.'},
    {who:'ilyas',face:'smug',say:'Living things and their surroundings, all depending on each other, make an {{ecosystem}}. A rainforest is an ecosystem too.'},
    {who:'taimur',face:'cheer',say:'Then my lunch box is an ecosystem! The samosa depends on the chutney, and I depend on both.'},
    {who:'topi',face:'cheer',say:'Features that suit a place last. Topi’s crest suits Topi. Crest up. Hoop!'}
  ],
  why:[
    {q:'But WHY do some leaves have drip tips?',a:'A rainforest is hot and wet all year, with lots of heavy rain. A pointy tip lets the water run off fast, so the leaf does not stay soggy.'},
    {q:'Why do penguins huddle?',a:'Antarctica is the coldest, windiest, driest continent. Penguins stand close together and take turns on the cold edge, so everyone shares the warmth.'},
    {q:'Does anything live in Antarctica?',a:'Yes. A little moss grows on bare rocks, and the icy sea is full of life: krill, fish, penguins and seals.'}
  ],
  turn:[
    {type:'teach',c:'eco-adapt',q:'Topi says: “Penguins did not grow blubber by wanting it. Hoop!” Taimur thinks wishing works. Who is right?',opts:['Topi: it built up over generations, as it suited the cold',{t:'Taimur: an animal grows a feature when it wants one',m:'eco-choose'},{t:'Neither: blubber is just to make penguins look round',m:'eco-pretty'}],a:0,hint:'Think about the penguins that stayed warmer, lived longer and had more chicks.',why:'Features that suit a place last over many generations. Wanting a feature does not make it grow.'},
    {type:'fill',c:'eco-adapt',q:'A special feature that helps a living thing survive where it lives is called an ___.',bank:['adaptation','ecosystem','rainforest'],a:'adaptation',uses:['adaptation'],hint:'Blubber, drip tips and buttress roots are all examples of it.',why:'An adaptation is a feature that helps a plant or animal live in its place.'},
    {c:'eco-system',q:'In a rainforest, trees give frogs a home, and frogs eat insects that eat leaves. Do these living things depend on each other?',opts:['Yes, they all depend on each other',{t:'No, each one lives by itself',m:'eco-alone'},{t:'Only the biggest trees depend on anything'}],a:0,hint:'Think about who eats what, and who gives a home to whom.',why:'Living things in a place depend on each other for food and homes. That is an ecosystem.'},
    {c:'eco-adapt',q:'A friend says: “All leaves are the same, wherever a plant grows.” Is that right?',opts:['No, leaves suit where they grow',{t:'Yes, a leaf is a leaf, wherever it grows',m:'eco-same'},{t:'No, leaves differ only to look pretty',m:'eco-pretty'}],a:0,hint:'Remember the drip tips. Do plants in a dry desert need them?',why:'Leaves are adapted to their place. Drip tips shed rain; desert plants may have tiny leaves or spines.'},
    {type:'order',c:'eco-system',q:'Put this Antarctic food chain in order, starting with the smallest.',items:['Krill','Fish that eat krill','Penguins that eat fish','Leopard seal that eats penguins'],why:'Krill are eaten by fish, fish by penguins, and penguins by a leopard seal.'},
    {c:'eco-adapt',transfer:true,q:'A camel has wide feet that do not sink into soft sand. Why does it have them?',opts:['They suit the soft sand of the desert where camels live',{t:'The camel wanted wide feet, so it slowly grew some',m:'eco-choose'},{t:'Wide feet help any animal, even in a rainforest',m:'eco-swap'}],a:0,hint:'Features suit a place and build up over many generations.',why:'Wide feet suit soft sand, so camels with them did well in the desert. They would not help everywhere.'}
  ],
  more:[
    {c:'eco-adapt',q:'A pretend animal lives in the snow. Over very many generations, thick fur became common. Why?',
      opts:['Furry ones lived longer and had more babies',{t:'Each one wished to be warm, and so its fur grew',m:'eco-choose'},{t:'Thick fur only grew to make them pretty',m:'eco-pretty'}],a:0,
      hint:'Which animals would do better in the cold?',
      why:'Animals with thicker fur stayed warmer, lived longer and had more babies, so thick fur spread.'},
    {c:'eco-adapt',q:'Would a penguin’s thick blubber help it to live in a hot, wet rainforest?',
      opts:[{t:'Yes, a helpful feature works anywhere',m:'eco-swap'},{t:'Yes, it can choose to lose its blubber',m:'eco-choose'},'No, it suits a cold place, not a hot one'],a:2,
      hint:'What is blubber for?',
      why:'Blubber keeps warmth in. That helps in icy places, but not in a hot rainforest.'},
    {c:'eco-system',q:'In the icy sea, imagine nearly all the krill disappear. What is likely to happen to the fish that eat krill?',
      opts:[{t:'Nothing, as each animal lives alone',m:'eco-alone'},'They would have much less food',{t:'Nothing, as no animals live in that sea',m:'eco-empty'}],a:1,
      hint:'Think about who eats whom.',
      why:'Living things depend on each other. Without krill, those fish lose food, and penguins may suffer too.'},
    {c:'eco-system',q:'Which of these is an ecosystem?',
      opts:['A pond with its water, plants and fish',{t:'One fish that needs nothing around it',m:'eco-alone'},'A list of animal names written inside a book'],a:0,
      hint:'Look for living things and their surroundings.',
      why:'An ecosystem is the living things in a place and their surroundings, all depending on each other.'}
  ],
  recall:[
    {c:'erode-fast',q:'Which sentence about moving water is right?',opts:['Fast water can carry pebbles and sand',{t:'Slow water carries the most sand and pebbles',m:'erode-slowcarry'},{t:'Waves cannot wear away hard rock',m:'erode-waves'}],a:0,hint:'Think about which water has the most push.',why:'Fast water has the push to lift and carry pebbles and sand. Waves can wear even hard rock away, slowly.'},
    {c:'world-asia',q:'Pakistan’s south coast touches the Arabian Sea. Which ocean is that sea part of?',opts:['The Indian Ocean',{t:'It is a sixth ocean',m:'world-arabian'},{t:'The Pacific Ocean',m:'world-pacific'}],a:0,hint:'Most maps count five oceans, and the Arabian Sea is not one of them.',why:'The Arabian Sea is part of the Indian Ocean. Pakistan is in Asia, far from the Pacific.'},
    {c:'wx-diff',q:'It rained all morning at Nuqta Junction. Is that weather or climate?',opts:['Weather, because it is about one day',{t:'Climate, because one wet morning shows it',m:'wx-oneday'},{t:'Climate, because climate means today’s sky',m:'wx-swap'}],a:0,hint:'Weather is today. Climate is the usual pattern over many years.',why:'One rainy morning is weather. Climate is the usual pattern over many years.'}
  ],
  gadget:{id:'fieldBook',name:'Explorer’s Field Book',line:'A little green book for jotting down features. Taimur wants a page for his lunch box ecosystem.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'Plants and animals have special features that help them live where it is hot and wet, or freezing cold.'},
    {who:'narrator',say:'Dr Junaid and Ilyas Sahib turn the old globe slowly, all the way down to its white cap at the bottom. Antarctica faces the lamp.'},
    {who:'narrator',fx:'ding',say:'Ding! The fourth note rings out, low and chilly, like wind over ice.'},
    {who:'junaid',face:'cheer',say:'Antarctica! My old home, and the coldest, windiest, driest continent on Earth. I miss the penguins. I do not miss the cold.'},
    {who:'narrator',say:'Express crawls in last. A small feather is stuck to his shell. Penguin or hoopoe? Nobody can tell.'},
    {who:'narrator',say:'Dr Junaid unscrews the cap of his ice-core tube. Inside is a long stick of ice, drilled out of Antarctica. He tips it so the lamp shines through.'},
    {who:'junaid',face:'think',say:'Ice remembers the air.'}
  ],teaser:'Coming next: A Warmer Blanket'}
});
})();
