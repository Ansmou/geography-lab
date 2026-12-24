/* World 4 "Our Whole Planet", chapter 5 (4.5, 10+): A Warmer Blanket. Canvas toy: thicken and thin Earth's gas blanket, then read a pretend glacier, thermometer and sea line.
   Case of the Silent Music Globe: note five plays at a glacier in the northern mountains. One subtract: 10 km - 7 km = 3 km. */
(function(){
PL.word({id:'greenhouse-effect',w:'greenhouse effect',say:'GREEN-howss ih-FEKT',room:'4.5',mean:'Gases in the air that act like a blanket. Sunlight warms the ground, the warm ground gives off heat, and these gases hold some of that heat in. Some of it is natural and keeps Earth warm enough for life.',ex:'The greenhouse effect keeps Earth warm, and extra gas makes the blanket thicker.',root:'A greenhouse is a glass house for plants. It stays warm too, but in a different way: the glass stops the warm air from leaving.',ur:'گرین ہاؤس اثر',formal:'The greenhouse effect is the warming of Earth because certain gases in the air absorb heat and send some of it back down.'});
PL.word({id:'glacier',w:'glacier',say:'GLASS-ee-er',room:'4.5',mean:'A huge, slow river of ice that slides down a mountain valley. It is made of snow that piled up and turned to ice.',ex:'A glacier in the northern mountains is many kilometres long.',root:'From an old French word for ice.',ur:'گلیشیئر',formal:'A glacier is a large body of ice, formed from compressed snow, that moves slowly downhill under its own weight.'});
PL.word({id:'climate-change',w:'climate change',say:'KLY-mit chaynj',room:'4.5',mean:'A change in the usual weather pattern of places over many years. Today the world is slowly getting warmer.',ex:'Climate change is making many glaciers shorter.',root:'Climate is from a Greek word for the slope of the Earth towards the Sun. Change is from an old French word for to switch.',ur:'موسمیاتی تبدیلی',formal:'Climate change is a long-term shift in average temperatures and weather patterns, now driven mostly by human activities that add greenhouse gases.'});

NEXT.concept({id:'warm-blanket',name:'The gas blanket round the Earth',world:'g4',room:'4.5',sum:'Sunlight warms the ground, and the warm ground gives off heat. Gases in the air hold some of that heat in, like a blanket. Some of that is natural and keeps Earth warm. Burning fuel and cutting forests add extra gas, so more heat is kept in and the world warms.',dinner:'Why do you feel warmer under a blanket? How is the Earth a bit like you in bed?',home:'Fill two jars with warm water. Wrap one in a scarf and leave one bare. Feel which stays warm longer.'});
NEXT.concept({id:'warm-help',name:'What people can do',world:'g4',room:'4.5',sum:'People can stop the blanket getting thicker: save energy, walk when we can and use clean power. Trees soak some of the gas back up. Many small steps add up.',dinner:'What is one thing at home we could switch off, or walk to, this week?',home:'Pick one small habit, such as switching off a light, and tick it off for seven days.'});

NEXT.misc({id:'warm-ozone',c:'warm-blanket',kid:'Many people first mix these two up. The greenhouse effect is gases trapping heat like a blanket. The ozone hole is a thin patch in a high layer of air that shields us from sunburn.',parent:'Children often fold two environment stories into one.',talk:'Ask: which story is about a blanket, and which is about a thin patch high above us?'});
NEXT.misc({id:'warm-allbad',c:'warm-blanket',kid:'A natural blanket of gases keeps Earth warm enough for life. So the greenhouse effect is not all bad: the trouble is the extra gas on top.',parent:'Children often hear the word greenhouse only as a warning.',talk:'Ask: what would a night outside be like with no blanket at all?'});
NEXT.misc({id:'warm-coldday',c:'warm-blanket',kid:'It is easy to think one cold day shows the world is not warming. One day is only weather. The warming shows up in the pattern over many years.',parent:'Children judge climate from one day they remember.',talk:'Ask: if one day is very hot, does that prove the world is warming? Why not?'});
NEXT.misc({id:'warm-nothing',c:'warm-help',kid:'Picture many homes each switching off one light. Many small steps add up: saving energy, walking, planting trees and using clean power all help.',parent:'Children can feel helpless about big problems.',talk:'Ask: what is one small thing our home could do this week?'});
NEXT.misc({id:'warm-add',c:'warm-blanket',kid:'To find how much shorter the glacier got, take the short length away from the long one. Adding 10 and 7 would give a number longer than the glacier ever was.',parent:'Children add two numbers when they should find the difference.',talk:'Ask: a stick was 10 cm long and is now 7 cm. How much shorter is it?'});
NEXT.misc({id:'warm-cooler',c:'warm-blanket',kid:'Think of an extra blanket on your bed: you get warmer. A thicker blanket of gas traps more heat and makes the Earth warmer.',parent:'Children may think any layer round the Earth shades it.',talk:'Ask: do you feel warmer or cooler under two blankets?'});
NEXT.misc({id:'warm-nature',c:'warm-blanket',kid:'A common idea is that only people change the climate. Nature does too, with big volcanoes and changes in the Sun. But most of today’s fast warming is from gases people add.',parent:'Children may think climate has one cause only.',talk:'Ask: can you name one natural thing that can change the climate?'});

NEXT.episode({
  id:'g4-warming',title:'A Warmer Blanket',world:'g4',room:'4.5',age:'10+',
  scene:'junction',guest:'junaid',
  concepts:['warm-blanket','warm-help'],words:['greenhouse-effect','glacier','climate-change'],
  hook:[
    {who:'narrator',say:'Morning on the platform. Dr Junaid tilts his ice-core tube in the sunshine, and tiny silver bubbles glitter inside the ice.'},
    {who:'junaid',face:'happy',say:'Each bubble is a sip of air from long ago. Today I want to show you a glacier, a huge, slow river of ice high in the mountains.'},
    {who:'taimur',face:'wow',say:'Wait, wait, wait! A river of ice must be freezing. Can we knit it a blanket?'},
    {who:'junaid',face:'smug',say:'Ha! Not that kind of blanket, Taimur. The Earth wears a blanket you cannot see, made of gases, and it is changing glaciers all over the world.'},
    {who:'narrator',say:'Junaid wraps his scarf round the thermometer in the white weather box. \u201cNow it is cosy too,\u201d he says. Ilyas unwraps it again, smiling.'},
    {who:'narrator',say:'Express crawls onto the platform last, as always. Taimur has tucked a tiny knitted sock over his shell, just in case of glaciers.'},
    {who:'inaya',face:'smug',say:'Yesterday the 4:15 was forty minutes late. Score sheet: 40. At least one thing round here stays the same.'},
    {who:'topi',face:'smug',say:'Topi knows the blanket! It is the hole in the ozone, a thin layer of gas high in the sky. Topi read it on a bottle cap. Hoop!'},
    {who:'ilyas',face:'think',say:'Hmm, let the map decide. Junaid\u2019s toy can thicken or thin the blanket. Then we read the glacier, the thermometer and the sea line.'}
  ],
  predict:{q:'The Earth wears a blanket of gas. If the blanket gets thicker, the Earth will get...',c:'warm-blanket',truth:'warmer',opts:[
    {k:'warmer',label:'Warmer',icon:'<svg viewBox="0 0 100 100"><rect x="42" y="14" width="16" height="52" rx="8" fill="#fff" stroke="#17395c" stroke-width="4"/><circle cx="50" cy="74" r="14" fill="#e2574c" stroke="#17395c" stroke-width="4"/><rect x="46" y="30" width="8" height="40" fill="#e2574c"/><path d="M76 42v-22m-9 9l9-9l9 9" stroke="#e2574c" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'},
    {k:'cooler',label:'Cooler',icon:'<svg viewBox="0 0 100 100"><rect x="42" y="14" width="16" height="52" rx="8" fill="#fff" stroke="#17395c" stroke-width="4"/><circle cx="50" cy="74" r="14" fill="#3f87c9" stroke="#17395c" stroke-width="4"/><rect x="46" y="50" width="8" height="20" fill="#3f87c9"/><path d="M76 20v22m-9-9l9 9l9-9" stroke="#3f87c9" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',m:'warm-cooler'}]},
  toyTip:'Factory smoke, Cars and Cut forest thicken the blanket. Plant trees and Solar panels thin it. Thicken it all the way, then thin it again. The toy speeds time up, and all numbers are pretend.',
  toy:function(api){
    var S=api.state;
    var GL=[0,0,10,9,8,7];                 /* glacier length in km (pretend), by blanket level 2 to 5 */
    var TH=[0,0,0,.5,1,1.5];               /* thermometer rise in degrees C (pretend) */
    var TL=['','','+0','+0.5','+1','+1.5'];
    var SEA=[0,0,0,1,2,3];                 /* sea line marks (pretend) */
    var PB=[0,0,.12,.38,.62,.85];          /* chance that a heat dot bounces back down at the blanket */
    var NAME=['','','Natural blanket','Thicker blanket','Thicker still','Thickest blanket'];
    var EX=118,EY=196,ER=44,BIN=54;
    S.level=2;S.hit5=false;S.vL=2;S.vg=GL[2];S.vt=0;S.vs=0;S.t=0;S.sp=0;S.parts=[];S.gas=[];
    for(var i=0;i<90;i++)S.gas.push({a:i*2.399963,u:(i*.618034)%1});
    function move(d,line){
      var before=S.level;
      S.level=clamp(S.level+d,2,5);
      if(S.level===before){
        if(window.SFX&&SFX.almost)SFX.almost();
        if(d>0)api.say('That is the thickest blanket in this toy. Try Plant trees or Solar panels to thin it.','junaid');
        else api.say('The natural blanket stays. It keeps Earth warm enough for life.','junaid');
        return;
      }
      if(window.SFX&&SFX.pop)SFX.pop();
      api.say(S.level===5?'The thickest blanket in the toy! Read the glacier. Then thin it again with Plant trees or Solar panels.':line,'junaid');
      if(S.level===5)S.hit5=true;
      if(S.hit5&&d<0)api.ran({level:S.level,glacier:GL[S.level],low:GL[5],high:GL[2]});
    }
    api.button('Factory smoke',function(){move(1,'Factory smoke adds gas, so the blanket gets thicker.');});
    api.button('Cars',function(){move(1,'Cars burning fuel add gas too. The blanket gets thicker.');});
    api.button('Cut forest',function(){move(1,'Fewer trees soak up less gas, so the blanket gets thicker.');});
    api.button('Plant trees',function(){move(-1,'New trees soak up gas as they grow. The blanket gets thinner.');});
    api.button('Solar panels',function(){move(-1,'Solar panels make power without burning fuel, so less gas goes up. In time that helps the blanket get thinner.');});
    api.button('Start again',function(){S.level=2;S.hit5=false;S.parts=[];},'sm');
    api.onTick(function(dt){
      S.t+=dt;
      var k=Math.min(1,dt*3);
      S.vL+=(S.level-S.vL)*k;S.vg+=(GL[S.level]-S.vg)*k;S.vt+=(TH[S.level]-S.vt)*k;S.vs+=(SEA[S.level]-S.vs)*k;
      S.sp+=dt;
      if(S.sp>.12&&S.parts.length<46){S.sp=0;S.parts.push({a:Math.random()*Math.PI*2,r:ER,d:1,dec:false});}
      for(var i=S.parts.length-1;i>=0;i--){
        var p=S.parts[i];p.r+=p.d*58*dt;
        if(p.d>0&&!p.dec&&p.r>=BIN){p.dec=true;if(Math.random()<PB[S.level])p.d=-1;}
        if((p.d<0&&p.r<=ER)||p.r>108)S.parts.splice(i,1);
      }
    });
    api.onDraw(function(){
      var L=S.level,v=S.vL,T=(v-1)*6,i;
      ctx.fillStyle='#eef6fc';ctx.fillRect(0,0,520,340);
      /* the sun and its light coming in */
      circ(EX,24,13,'#ffd166','#f2b134',2);
      for(i=0;i<8;i++){var an=i*Math.PI/4;line2(EX+Math.cos(an)*17,24+Math.sin(an)*17,EX+Math.cos(an)*23,24+Math.sin(an)*23,'#f2b134',3);}
      txt('Sunshine',EX+30,30,17,'#c4630a','left','700');
      arrow(EX-30,46,EX-30,160,'#f2b134',3);arrow(EX+30,46,EX+30,160,'#f2b134',3);
      /* the gas blanket */
      circ(EX,EY,BIN+T,'rgba(140,110,190,'+(.14+.04*(v-1))+')');
      circ(EX,EY,BIN,'#eef6fc');
      var n=Math.round((v-1)*22);
      for(i=0;i<n&&i<S.gas.length;i++){var g=S.gas[i],r=BIN+g.u*T+Math.sin(S.t*2+i)*1.2,aa=g.a+S.t*.05;dot(EX+Math.cos(aa)*r,EY+Math.sin(aa)*r,3,'#7d5fb0');}
      /* the Earth */
      circ(EX,EY,ER,'#4a9ad8','#2f6fb0',2);
      dot(EX-14,EY-12,11,'#6bb35a');dot(EX+14,EY+10,13,'#6bb35a');dot(EX+16,EY-18,7,'#6bb35a');
      txt('Earth',EX,EY+6,17,'#ffffff','center','800');
      /* heat dots leaving the Earth: some bounce back down at the blanket */
      for(i=0;i<S.parts.length;i++){var q=S.parts[i];dot(EX+Math.cos(q.a)*q.r,EY+Math.sin(q.a)*q.r,3,'#f0642b');}
      dot(14,22,4,'#f0642b');txt('heat',24,28,17,'#46647f','left','700');
      txt(NAME[L],10,304,17,'#17395c','left','800');
      txt('Level '+L+' of 5',10,326,17,'#46647f','left','700');
      /* right side: the glacier, the thermometer, the sea line */
      panel(228,6,286,328,'#fffdf6','#cfe0ee');
      txt('Glacier (pretend)',244,30,17,'#17395c','left','800');
      txt('was 10 km',450,30,17,'#e2574c','center','700');
      var gy=42,gh=30;
      ctx.fillStyle='#8f949e';ctx.fillRect(238,gy-6,12,gh+12);
      rr2(250,gy,Math.max(16,20*S.vg),gh,8);ctx.fillStyle='#e6f4fc';ctx.fill();ctx.strokeStyle='#8fc6ee';ctx.lineWidth=2;ctx.stroke();
      line2(450,gy-6,450,gy+gh+14,'#e2574c',2,[4,4]);
      line2(250,84,450,84,'#17395c',2);
      for(i=0;i<=10;i++)line2(250+i*20,84,250+i*20,84+(i%5===0?10:6),'#17395c',2);
      txt('0',250,112,17,'#17395c','center','700');txt('5',350,112,17,'#17395c','center','700');txt('10',450,112,17,'#17395c','center','700');txt('km',474,112,17,'#46647f','left','700');
      txt('Glacier: '+GL[L]+' km long',244,140,18,'#17395c','left','800');
      txt('Thermometer '+TL[L]+' \u00B0C (pretend)',244,172,17,'#17395c','left','800');
      rr2(250,180,230,18,9);ctx.fillStyle='#e8eef4';ctx.fill();
      if(S.vt>0.02){rr2(250,180,Math.max(18,S.vt/1.5*230),18,9);ctx.fillStyle='#e2574c';ctx.fill();}
      txt('Sea line: mark '+SEA[L]+' (pretend)',244,226,17,'#17395c','left','800');
      var ys=300-S.vs*18;
      ctx.save();rr2(244,236,266,76,8);ctx.clip();
      ctx.fillStyle='#f4f9fd';ctx.fillRect(244,236,266,76);
      ctx.fillStyle='rgba(74,154,216,.8)';ctx.fillRect(244,ys,266,314-ys);
      for(i=0;i<6;i++)line2(250+i*44,ys+Math.sin(S.t*2+i)*2,270+i*44,ys+Math.sin(S.t*2+i)*2,'#a9d3f2',3);
      ctx.restore();
      rr2(244,236,266,76,8);ctx.strokeStyle='#cfe0ee';ctx.lineWidth=2;ctx.stroke();
      ctx.fillStyle='#7a5230';ctx.fillRect(322,240,8,72);
      for(i=0;i<=3;i++){var my=300-i*18;line2(312,my,322,my,'#17395c',2);txt(String(i),306,my+6,17,'#17395c','right','800');}
      txt('Not to scale. Pretend numbers.',244,328,17,'#46647f','left','700');
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){var l=E.last||{},lo=l.low||7,hi=l.high||10;return (E.pred==='warmer'?'You said warmer. Yes! ':'You said cooler. Hmm, let the map decide. ')+'With the thickest blanket the pretend glacier shrank from '+hi+' km to '+lo+' km, and the thermometer climbed. The toy speeds time up.';}},
    {who:'junaid',face:'happy',say:'That invisible blanket is the {{greenhouse-effect}}: gases in the air that act like a blanket. Sunlight warms the ground, the warm ground gives off heat, and these gases hold some of it in. Without any, Earth would be far too cold for life.'},
    {who:'junaid',face:'think',say:'So some of the blanket is natural, and good. The trouble is the extra gas. Burning fuel in cars and factories adds it. Cutting forests adds to it too, because trees soak gas up.'},
    {who:'inaya',face:'cheer',say:'More gas, a thicker blanket, more heat kept in. And Plant trees or Solar panels thin it again. Cause and effect, folks!'},
    {who:'junaid',face:'happy',say:'We call this {{climate-change}}: the usual {{climate}} of places changing over many years. The world is now about 1.4 \u00B0C warmer than in the late 1800s.'},
    {who:'junaid',face:'happy',say:'Pakistan\u2019s northern mountains hold more than 13,000 {{glacier|glaciers}}. Around the world, many glaciers are getting shorter as it warms.'},
    {who:'ilyas',face:'happy',say:'Now the hopeful part. People can stop the blanket getting thicker: save energy, walk or cycle, and use clean power. New trees soak some of the gas back up. Many countries agreed to work together too, in the Paris Agreement of 2015.'},
    {who:'inaya',face:'think',say:'Topi, the ozone hole is a different thing: a thin patch in a high layer of air that shields us from sunburn. The blanket is gases trapping heat.'},
    {who:'topi',face:'happy',say:'Blanket of gas, trapping heat. The ozone hole is another story. Crest up. Hoop!'},
    {who:'junaid',face:'smug',say:'And I am still cold. But now I know why many glaciers are getting shorter.'}
  ],
  why:[
    {q:'But WHY is a blanket of gas bad if it keeps us warm?',a:'A little is good. Too much traps too much heat, like sleeping under ten blankets on a summer night.'},
    {q:'But WHY does one cold day not stop the warming?',a:'One day is weather. Climate change is the pattern over many years, and that pattern is getting warmer.'},
    {q:'Do trees really help?',a:'Yes. Trees soak up gas as they grow, so more trees means less gas in the blanket. They work best together with saving energy.'}
  ],
  turn:[
    {type:'teach',c:'warm-blanket',q:'Topi says: \u201cThe greenhouse effect is the hole in the ozone. Hoop!\u201d What do you tell Topi?',opts:['It is gases that hold heat in, like a warm blanket',{t:'Yes, it is a hole in the sky letting heat in',m:'warm-ozone'},{t:'It is a blanket of gas that cools the Earth',m:'warm-cooler'}],a:0,uses:['greenhouse-effect'],hint:'Think about the blanket on the toy. What did it do to the heat?',why:'The greenhouse effect is gases trapping heat like a blanket. The ozone hole is a different thing: a thin patch in a high layer of air that shields us from sunburn.'},
    {type:'num',c:'warm-blanket',q:'In the toy (pretend numbers), the glacier was 10 km long with the natural blanket and 7 km with the thickest one. How much shorter did it get?',a:3,unit:'km',min:0,max:20,step:1,wrong:{'17':'warm-add'},hint:'Shorter means the glacier lost some length. Take the small number away from the big one.',why:'10 take away 7 is 3 km shorter. Adding 10 and 7 gives 17, which is longer than the glacier ever was.'},
    {c:'warm-blanket',q:'One very cold day came last week. Does it show the world is not getting warmer?',opts:[{t:'Yes, one cold day shows the world is cooling',m:'warm-coldday'},'No. One day is only weather, not the long pattern',{t:'Yes, weather and climate are the very same',m:'wx-swap'}],a:1,hint:'Which is longer, one day or many years?',why:'One cold day is weather. Climate change is the pattern over many years, and that pattern is getting warmer.'},
    {c:'warm-blanket',q:'Is every bit of the greenhouse effect bad for Earth?',opts:[{t:'Yes, any gas blanket is bad for Earth',m:'warm-allbad'},'No, a natural blanket keeps Earth warm',{t:'Yes, but it only happens in glass greenhouses'}],a:1,uses:['greenhouse-effect'],hint:'What would Earth be like with no blanket at all?',why:'Some of the blanket is natural and keeps Earth warm enough for life. The trouble is the extra gas on top.'},
    {c:'warm-help',q:'Which of these can a child do to help thin the blanket?',opts:[{t:'Nothing. Only big machines can help',m:'warm-nothing'},'Walk short trips and plant a tree',{t:'Burn rubbish so it goes away'}],a:1,hint:'Look at the toy buttons that thinned the blanket.',why:'Walking instead of riding in a car, saving energy and planting trees all help. Burning rubbish adds more gas.'},
    {c:'warm-blanket',hard:true,q:'Nature changed the climate long before cars. Which of these can change it with no help from people?',opts:[{t:'Nothing, only people can',m:'warm-nature'},'Cars on a busy road','Changes in the heat of the Sun'],a:2,hint:'Think about the Sun, or about what comes out of a big volcano.',why:'Changes in the Sun and big volcanoes can change the climate. Today\u2019s fast warming comes mostly from the gases people add.'},
    {c:'warm-blanket',transfer:true,q:'A blanket keeps you warm at night. What do gases round the Earth do that is a bit like that?',opts:[{t:'They let heat in through the ozone hole',m:'warm-ozone'},'They hold in heat from the warm ground','They make sunshine itself hotter'],a:1,hint:'Think about your own blanket. What does it do to heat?',why:'A blanket holds in your body\u2019s heat. In a similar way, sunlight warms the ground, the ground gives off heat, and these gases hold some of it in.'}
  ],
  more:[
    {c:'warm-blanket',q:'People burn more fuel and cut down more forests. What happens to the gas blanket round the Earth?',
      opts:[{t:'It gets thicker and cools the Earth',m:'warm-cooler'},'It gets thicker and keeps more heat in',{t:'It turns into a hole in the ozone',m:'warm-ozone'}],a:1,
      hint:'Think of adding another blanket to a bed.',
      why:'Both add extra gas. A thicker blanket keeps more heat in, so the world warms.'},
    {type:'num',c:'warm-blanket',q:'A pretend glacier was 15 km long. Years later, in a warmer world, it is 11 km long. How much shorter is it?',a:4,unit:'km',min:0,max:30,step:1,wrong:{'26':'warm-add'},
      hint:'Take the new length away from the old one.',
      why:'15 - 11 = 4, so the glacier is 4 km shorter.'},
    {c:'warm-help',q:'It is a sunny day, but a light has been left on in your bright room. What helps to thin the gas blanket?',
      opts:[{t:'Leave it on, as one light changes nothing',m:'warm-nothing'},{t:'Leave it on and wait for big machines',m:'warm-nothing'},'Switch off the light you do not need'],a:2,
      hint:'Saving energy helps.',
      why:'Saving energy helps to thin the blanket, and many small steps add up.'},
    {c:'warm-help',q:'Lots of families each save a little energy. Why is that worth doing?',
      opts:['Many small savings add up to a lot',{t:'It is not, as small steps do nothing',m:'warm-nothing'},'One family can fix it all in a day'],a:0,
      hint:'Think of many small drops filling a bucket.',
      why:'One small step is small, but many of them together make a real difference.'}
  ],
  recall:[
    {c:'eco-adapt',q:'A cactus has fat stems that store water and sharp spines instead of leaves. Why do those features help it?',opts:[{t:'The cactus grew them because it wanted to',m:'eco-choose'},'They suit the hot, dry place it lives in',{t:'It would live as well in a rainforest',m:'eco-swap'}],a:1,hint:'Think about where a cactus lives and what that place is like.',why:'Its features suit a hot, dry place. They came slowly over very many generations. A plant cannot grow a feature because it wants to.'},
    {c:'irri-dam',q:'A dam is a high wall across a river. What does it do?',opts:[{t:'It makes a natural lake appear by itself',m:'irri-lake'},'It holds back water in a big reservoir','It makes the river run faster everywhere'],a:1,hint:'Think about what gathers behind the wall.',why:'A dam stores water in a reservoir. The reservoir is not a natural lake: people made it by building the wall.'},
    {c:'hazard-ready',q:'Heavy rain is on the way and the river may flood. What can a village do to get ready?',opts:[{t:'Nothing, because no one can get ready for a flood',m:'hazard-nothing'},{t:'Cut the trees on the hills to slow the water',m:'hazard-trees'},'Listen to warnings and go to high ground'],a:2,hint:'Think about warnings and where the water cannot reach.',why:'People can prepare: listen to warnings and move to high ground. Cutting trees on hills can make floods worse, not smaller.'}
  ],
  gadget:{id:'glacierRuler',name:'Glacier Ruler',line:'Junaid\u2019s long ruler for measuring glaciers, marked in kilometres. Taimur wants to measure his sandwich with it.'},
  next:{beats:[
    {who:'junaid',face:'happy',say:'Burning fuel adds gases that trap heat like a thicker blanket. We can help by saving energy and planting trees.'},
    {who:'taimur',face:'cheer',say:'Then I will switch off my lamp, walk to the station, and plant a tree for every glacier!'},
    {who:'narrator',scene:'globeRoom',fx:'ding',say:'In the globe room, Ilyas turns the old globe to the northern mountains, to a pale tongue of ice. Ding! The fifth note rings out.'},
    {who:'ilyas',face:'think',say:'Five notes played, one to go. And the last line of the faded note has come clear: \u201cwhere the sun works hardest.\u201d'},
    {who:'inaya',face:'smug',say:'Wide sky, no shade, sand all around: where is the sun\u2019s hardest work found?'}
  ],teaser:'Coming next: Sun, Wind and Water Power'}
});
})();
