/* World 2, chapter 6: Rivers to Fields (toy: canvas). Case: The Case of the Dizzy Weather Vane, suspect 6: the canal breeze; the case closes here. */
(function(){
PL.word({id:'dam',w:'dam',say:'DAM',room:'2.6',mean:'A high, strong wall built across a river. It holds the water back and stores it in a lake behind it.',ex:'Tarbela Dam holds back the River Indus.',root:'An old word for a bank or wall that holds water back.',ur:'ڈیم',formal:'A dam is a barrier across a river that stores water and raises its level.'});
PL.word({id:'reservoir',w:'reservoir',say:'REZ-uh-vwar',room:'2.6',mean:'A lake that people make, by building a dam, to store water for later.',ex:'The reservoir behind the dam is full after the monsoon.',root:'From a French word for a place where things are kept.',ur:'پانی کا ذخیرہ',formal:'A reservoir is an artificial lake used to store water.'});
PL.word({id:'barrage',w:'barrage',say:'BA-rahzh',room:'2.6',mean:'A low wall across a river, with gates. It raises the river a little so water can flow into canals. It stores very little.',ex:'Sukkur Barrage sends water from the Indus into canals.',root:'From a French word for a barrier.',ur:'بیراج',formal:'A barrage is a river barrier with gates that controls the water level so that water can be sent into canals.'});
PL.word({id:'irrigation',w:'irrigation',say:'IR-ih-GAY-shun',room:'2.6',mean:'Bringing water to fields along canals and channels, so crops do not have to wait for rain.',ex:'Irrigation turned the dry brown field green.',root:'From a Latin word for leading water to a place.',ur:'آبپاشی',formal:'Irrigation is the supply of water to land by canals and channels to grow crops.'});

NEXT.concept({id:'irri-dam',name:'Dams and reservoirs',world:'g2',room:'2.6',sum:'A dam is a high wall across a river. It stores water in a reservoir, a lake that people make, so there is water in the dry season.',dinner:'Where does the water in our taps come from? Could it have been stored behind a dam?',home:'Build a sand wall across a trickle of water in a tray. What collects behind the wall?'});
NEXT.concept({id:'irri-barrage',name:'Barrages, canals and fields',world:'g2',room:'2.6',sum:'A barrage is a low wall with gates. It raises the river so water can go into canals, which carry it to the fields. It stores very little.',dinner:'If every gate on a canal stays open, what happens to the river below? Who has to share?',home:'Fill a tray with water and make two channels with your fingers. Where does the water go when you open each one?'});

NEXT.misc({id:'irri-same',c:'irri-barrage',kid:'Lots of people think a barrage is a small dam that stores water. A barrage is low and stores very little. It steers river water into canals. The tall dam is the one that stores water.',parent:'Children often treat any wall across a river as a dam.',talk:'Ask: which wall holds a big lake, and which wall has gates to send water sideways?'});
NEXT.misc({id:'irri-endless',c:'irri-barrage',kid:'Opening gates does change the river below. Each open gate takes water into its canal, so less is left in the river. In a dry season the river below can run very thin.',parent:'Children may think a river has endless water, so taking some changes nothing.',talk:'Ask: if three friends each pour a cup from one jug, how much is left for the fourth?'});
NEXT.misc({id:'irri-rain',c:'irri-barrage',kid:'Fields do not get water only from rain. Canals bring river water to them, even in dry months. That is irrigation.',parent:'Children often think crops can only grow when it rains.',talk:'Ask: what do farmers do in a month with no rain?'});
NEXT.misc({id:'irri-lake',c:'irri-dam',kid:'A reservoir is not a natural lake. People make it by building a dam across a river, to store water.',parent:'Children may think the lake behind a dam was always there.',talk:'Ask: what would happen to the water if the dam wall was not there?'});
NEXT.misc({id:'irri-sent',c:'irri-barrage',kid:'Check which water is asked for: the water left in the river. Take the water sent to the canals away from the water that arrived.',parent:'Children may answer with a number from the picture without checking what is asked.',talk:'Ask: if you have 8 sweets and give away 6, how many do you have left?'});
NEXT.misc({id:'irri-makes',c:'irri-dam',kid:'Dams and barrages do not make water. They hold it, store it or steer it. The water still comes from rain and snow.',parent:'Children may think a dam or a tap creates new water.',talk:'Ask: where did the water behind the dam come from before it arrived?'});

NEXT.episode({
  id:'g2-canals',title:'Rivers to Fields',world:'g2',room:'2.6',age:'8+',
  scene:'canalBank',guest:'sitara',
  concepts:['irri-dam','irri-barrage'],words:['dam','reservoir','barrage','irrigation'],
  hook:[
    {who:'sitara',face:'cheer',say:'Good afternoon, Nuqta! Sitara\u2019s Sky Report, live from the canal bank. Purple clouds, deep puddles, and my umbrella has already flipped. FWUMP! Sorry, listeners!'},
    {who:'taimur',face:'wow',say:'Wait, wait, wait! Look at the water gates! One big river goes in, and little canals come out, one to each field. How does the water know where to go?'},
    {who:'ilyas',face:'think',say:'It does not know. People steer it with walls and gates. Some walls hold water back for later, and some send it sideways. Which is which?'},
    {who:'inaya',face:'smug',say:'Score sheet: the 4:15 was 44 minutes late today. Water does not wait for trains, folks!'},
    {who:'topi',face:'smug',say:'A barrage is a little dam that keeps all the water for Topi. Hoop!'},
    {who:'ilyas',face:'think',say:'Hmm, let the map decide. This sketch has a tall wall, a low wall with three gates, and three fields. Open the gates in the wet season and in the dry season.'}
  ],
  predict:{q:'One wall is tall and holds back a lake. One wall is low and has gates. Which one stores lots of water for the dry season?',c:'irri-dam',truth:'dam',opts:[
    {k:'dam',label:'The dam, the tall wall',icon:'<svg viewBox="0 0 100 100"><rect x="8" y="22" width="42" height="26" fill="#4a9ad8"/><path d="M50 20 H66 V82 H50Z" fill="#c9c4b8" stroke="#8a857a" stroke-width="3"/><path d="M66 70 H92 V82 H66Z" fill="#6bb0d8"/></svg>'},
    {k:'barrage',label:'The barrage, the low wall with gates',icon:'<svg viewBox="0 0 100 100"><rect x="8" y="50" width="34" height="30" fill="#6bb0d8"/><path d="M42 54 H64 V82 H42Z" fill="#c9c4b8" stroke="#8a857a" stroke-width="3"/><path d="M47 60 H59 V74 H47Z" fill="#5a6772"/><path d="M64 70 H92 V82 H64Z" fill="#6bb0d8"/></svg>',m:'irri-same'}]},
  toyTip:'Press Gate 1, 2 and 3 to open or close them. Then switch on Dry season and open all three. A sketch, not to scale. The water units are pretend.',
  toy:function(api){
    var S=api.state;
    var GX=[203,273,343],NAME=['Gate 1','Gate 2','Gate 3'];
    S.dry=false;S.open=[false,false,false];S.t=0;S.hold=0;S.sent=false;
    function inflow(){return S.dry?8:12;}
    function nOpen(){return (S.open[0]?1:0)+(S.open[1]?1:0)+(S.open[2]?1:0);}
    function below(){return inflow()-2*nOpen();}
    var again=api.button('Start again',function(){
      S.open=[false,false,false];S.hold=0;
      if(S.dry){if(tgDry&&typeof tgDry.click==='function')tgDry.click();else S.dry=false;}
      paintGates();
    });
    var tgDry=api.toggle('Dry season',function(on){S.dry=on;});
    var gb=[];
    function paintGates(){for(var k=0;k<3;k++){if(gb[k]&&gb[k].style)gb[k].style.background=S.open[k]?'#ffe9a8':'';}}
    NAME.forEach(function(nm,k){gb[k]=api.button(nm,function(){S.open[k]=!S.open[k];paintGates();});});
    try{if(again&&again.parentNode&&again.parentNode.appendChild)again.parentNode.appendChild(again);}catch(e){}
    api.onTick(function(dt){
      S.t+=dt;
      if(S.dry&&nOpen()===3)S.hold+=dt;else S.hold=0;
      if(S.hold>1&&!S.sent){S.sent=true;if(window.SFX&&SFX.tada)SFX.tada();api.ran({open:3,below:below()});api.say('All three gates open in the dry season. Look at the river below!','ilyas');}
    });
    function flowV(x,y0,y1,n,sp,col){for(var i=0;i<n;i++){var p=((S.t*sp+i/n)%1);dot(x,y0+(y1-y0)*p,2.6,col);}}
    function message(){
      var k=nOpen();
      if(!k)return S.dry?'Dry season: dam lets out 8 units. Gates are shut.':'Wet season: 12 units arrive. All gates are shut.';
      return k+(k>1?' gates':' gate')+' open: '+(2*k)+' units to fields, '+below()+' left below.';
    }
    api.onDraw(function(){
      var i,k,x,lakeTop=S.dry?36:26,inn=inflow(),bl=below();
      if(S.dry){var g=ctx.createLinearGradient(0,0,0,340);g.addColorStop(0,'#fde9bd');g.addColorStop(1,'#fff6e0');ctx.fillStyle=g;ctx.fillRect(0,0,520,340);}
      else skyBg();
      /* mountains, the reservoir and the dam */
      ctx.fillStyle='#a9b4bd';ctx.beginPath();ctx.moveTo(0,100);
      [[50,34],[100,64],[150,22],[220,8],[300,16],[380,6],[440,24],[480,50],[520,28]].forEach(function(p){ctx.lineTo(p[0],p[1]);});
      ctx.lineTo(520,100);ctx.closePath();ctx.fill();
      ctx.fillStyle='#ffffff';
      [[150,22],[220,8],[380,6]].forEach(function(p){ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0]-12,p[1]+14);ctx.lineTo(p[0]+12,p[1]+14);ctx.closePath();ctx.fill();});
      ctx.fillStyle='#b7d98f';ctx.fillRect(0,98,520,202);
      ctx.fillStyle='#4a9ad8';rr2(160,lakeTop,260,60-lakeTop,6);ctx.fill();
      txt('reservoir',290,51,17,'#ffffff','center','800');
      ctx.fillStyle='#c9c4b8';ctx.fillRect(150,54,280,44);ctx.strokeStyle='#8a857a';ctx.lineWidth=2;ctx.strokeRect(150,54,280,44);
      for(i=0;i<13;i++)line2(170+i*20,58,170+i*20,94,'#b0aa9c',2);
      txt('dam',290,82,17,'#17395c','center','800');
      ctx.fillStyle='#8a95a0';ctx.fillRect(284,94,12,6);
      /* the sun in the dry season, a rain cloud in the wet season */
      if(S.dry){
        for(i=0;i<8;i++){var an=i*Math.PI/4+S.t*.3;line2(60+Math.cos(an)*26,44+Math.sin(an)*26,60+Math.cos(an)*36,44+Math.sin(an)*36,'#ffd166',4);}
        circ(60,44,20,'#ffd166','#f2b134',2);
      }else{
        ctx.fillStyle='#8d9aa8';[[-24,4,13],[0,-6,17],[24,4,13],[-10,8,12],[12,8,12]].forEach(function(q){ctx.beginPath();ctx.arc(60+q[0],38+q[1],q[2],0,7);ctx.fill();});
        for(i=0;i<9;i++){var dx=34+i*8,dy=58+((S.t*130+i*23)%34);line2(dx,dy,dx-2,dy+8,'#3f87c9',2);}
      }
      /* the stream from the dam, then the pool above the barrage */
      ctx.fillStyle='#4a9ad8';ctx.fillRect(284,98,12,8);flowV(290,98,106,2,1.6,'#ffffff');
      ctx.fillStyle='#4a9ad8';ctx.fillRect(150,104,300,26);
      for(i=0;i<9;i++)line2(180+i*30,116+Math.sin(S.t*2+i)*2,196+i*30,116+Math.sin(S.t*2+i)*2,'#8fc6ee',2);
      panel(156,106,108,22,'rgba(255,253,246,.94)');txt('arrive: '+inn,164,123,17,'#17395c','left','800');
      /* the barrage: a low wall with three gates and a wide river channel */
      ctx.fillStyle='#c9c4b8';ctx.fillRect(150,130,300,28);ctx.strokeStyle='#8a857a';ctx.lineWidth=2;ctx.strokeRect(150,130,300,28);
      txt('barrage',143,150,17,'#17395c','right','800');
      for(k=0;k<3;k++){
        var gx=GX[k]-20,op=S.open[k];
        ctx.fillStyle=op?'#4a9ad8':'#5a6772';ctx.fillRect(gx,133,40,24);
        if(op){ctx.fillStyle='#5a6772';ctx.fillRect(gx,133,40,5);}
        txt(String(k+1),GX[k],152,17,'#ffffff','center','800');
      }
      ctx.fillStyle='#4a9ad8';ctx.fillRect(385,133,55,24);
      for(i=0;i<3;i++)line2(392+i*16,142+i*5,402+i*16,142+i*5,'#8fc6ee',2);
      /* canals and fields */
      for(k=0;k<3;k++){
        var cxk=GX[k],on=S.open[k];
        ctx.fillStyle=on?'#4a9ad8':'#d7c49a';ctx.fillRect(cxk-6,158,12,74);
        if(on){flowV(cxk,160,230,4,.9,'#ffffff');panel(cxk+9,184,26,24,'rgba(255,253,246,.94)');txt('2',cxk+22,202,17,'#17395c','center','800');}
        ctx.fillStyle=on?'#74c04f':'#b79562';ctx.fillRect(cxk-30,232,60,60);
        if(on){for(i=0;i<5;i++)line2(cxk-24,240+i*11,cxk+24,240+i*11,'#4f9a38',3);}
        else{for(i=0;i<3;i++){line2(cxk-22,242+i*18,cxk-10,248+i*18,'#8f6f42',2);line2(cxk-10,248+i*18,cxk+2,242+i*18,'#8f6f42',2);line2(cxk+2,242+i*18,cxk+14,248+i*18,'#8f6f42',2);}}
        ctx.strokeStyle='#6f5a3a';ctx.lineWidth=2;ctx.strokeRect(cxk-30,232,60,60);
      }
      /* the river below the barrage: thin when most of the water is taken */
      var rwid=3+bl*1.5;
      ctx.fillStyle='#4a9ad8';ctx.fillRect(412-rwid/2,158,rwid,134);
      flowV(412,160,290,4,.8,'#ffffff');
      panel(426,196,90,24,'rgba(255,253,246,.94)');txt('below '+bl,431,214,17,'#17395c','left','800');
      txt('Pretend units',8,262,17,'#46647f','left','700');
      txt('not to scale',8,282,17,'#46647f','left','700');
      /* the caption */
      panel(6,298,508,36,'rgba(255,253,246,.95)');
      txt(message(),260,322,17,'#17395c','center','800');
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){return E.pred==='dam'?'You said the dam. Yes! The tall wall holds a big lake of river water behind it, saved for the dry season.':'You said the barrage. A fair guess, because both are walls across a river. But the barrage is low and stores very little. The tall dam is the store.';}},
    {who:'ilyas',face:'smug',say:'A {{dam}} is a high wall built across a river. It holds the water back in a lake behind it. That lake is a {{reservoir}}, a lake that people make to store water.'},
    {who:'inaya',face:'think',say:'In the wet season, 12 units reached the barrage. In the dry season the dam let out its stored water, and 8 units arrived.'},
    {who:'ilyas',face:'smug',say:'A {{barrage}} is a low wall across a river, with gates. It raises the river a little, so water can flow into the canals. A barrage stores very little water.'},
    {who:'ilyas',face:'smug',say:'Each open gate sent a share of water down its canal and turned one field green. That is {{irrigation}}: bringing water to fields along canals, so crops do not have to wait for rain.'},
    {who:'inaya',face:'wow',say:'And look at the river below the barrage when all three gates are open in the dry season. It is only a thin stream!'},
    {who:'ilyas',face:'happy',say:'So canal keepers, the people who work the gates, must share the water with care, between the fields and the river below.'},
    {who:'ilyas',face:'smug',say:'Real ones are big. Tarbela Dam on the River Indus was finished in 1976, and Mangla Dam on the River Jhelum in 1967. Sukkur Barrage on the Indus opened in 1932.'},
    {who:'ilyas',face:'smug',say:'Pakistan has one of the biggest canal systems in the world. Our own barrage is 10 km from the junction, and the gate keys are on the top shelf, next to the biscuits.'},
    {who:'topi',face:'worry',say:'A barrage sends water, a dam keeps it. Topi was wrong. Crest down. Hoop!'},
    {who:'narrator',say:'The rain stops. A rainbow stretches over the canal. Sitara holds up her flipped umbrella, and it looks like a bowl full of colours.'},
    {who:'inaya',face:'think',say:'Now the last suspect: the canal breeze. Sitara, what is the breeze doing here?'},
    {who:'sitara',face:'wow',say:'Gentle and steady, listeners! It blows the same way all afternoon, and not a single gust!'},
    {who:'ilyas',face:'happy',say:'A gentle, steady breeze would turn the camel once and let it rest. It cannot make it stick. Suspect six, the canal breeze: ruled out.'}
  ],
  why:[
    {q:'But WHY does a dam need such a high wall?',a:'A higher wall can hold a deeper, bigger lake behind it. That stored water is saved for the dry months.'},
    {q:'Why not store water behind every barrage?',a:'A barrage is low, so only a little water can be held behind it. Its job is to raise the river a little so the canals can take water in.'},
    {q:'Can a field get too much water?',a:'Yes. Water left standing on a field can make the soil soggy and salty, so crops grow badly. Canal keepers share water with care.'}
  ],
  turn:[
    {type:'teach',c:'irri-barrage',q:'Topi says: “A barrage is a little dam that keeps all the water for Topi. Hoop!” What do you tell Topi?',opts:['Dams store water; barrages send it into canals',{t:'Right, a barrage is a small dam that stores lots of water',m:'irri-same'},{t:'Fields only drink rain, so skip canals',m:'irri-rain'}],a:0,hint:'Think about which wall held a lake and which wall had the gates.',why:'A dam stores river water in a reservoir. A barrage is low and sends water into canals, which carry it to the fields.'},
    {type:'num',c:'irri-barrage',q:'It is the dry season and all 3 gates are open. How many units are left in the river below the barrage?',a:2,unit:'units',min:0,max:12,step:1,wrong:{'8':'irri-endless','6':'irri-sent'},hint:'Try it on the sketch: Dry season on, all three gates open, then read the number below.',why:'In the dry season 8 units arrive. Three open gates take 2 each, which is 6, so 2 units are left in the river.'},
    {type:'fill',c:'irri-barrage',q:'A low wall across a river, with gates that send water into canals, is a ___.',bank:[{t:'dam',m:'irri-same'},'barrage','reservoir'],a:'barrage',uses:['barrage'],hint:'The tall wall that holds a lake is not this one. Which word is for the low wall with gates?',why:'A barrage is a low wall with gates that sends river water into canals. A dam is tall and stores water.'},
    {c:'irri-barrage',q:'No rain has fallen for a month. Where do the fields beside a canal get their water?',opts:['From the canal, filled by the river',{t:'They get none, only rain feeds fields',m:'irri-rain'},{t:'From the barrage, which stores water for months',m:'irri-same'}],a:0,hint:'Remember the canals on the sketch. What did they carry?',why:'Canals carry river water to the fields, even in dry months. That is irrigation. A barrage stores very little.'},
    {c:'irri-dam',q:'A reservoir sits behind a dam. How did that lake get there?',opts:['People built the dam and the lake formed',{t:'It is a natural lake that was always there',m:'irri-lake'},{t:'The dam made the water from nothing',m:'irri-makes'}],a:0,hint:'Think about what the dam wall holds back.',why:'A reservoir is a lake that people make by building a dam across a river. The dam does not make water. It holds river water back.'},
    {c:'irri-barrage',hard:true,q:'In the dry season a canal keeper, the person who works the gates, leaves all three gates open for a whole week. What happens in the river below?',opts:['It runs very thin farther down the river',{t:'Nothing changes, because the river is endless',m:'irri-endless'},{t:'The dam makes more water for it',m:'irri-makes'}],a:0,why:'Each open gate takes water into its canal, so less is left in the river. In a dry season it can run very thin.'},
    {c:'irri-barrage',transfer:true,q:'A garden hose feeds 3 sprinklers, and each sprinkler uses a share of the water. You switch all 3 on. What happens to the water left at the end of the hose?',opts:['Less is left, because each sprinkler takes a share',{t:'The same is left, because switching on changes nothing',m:'irri-endless'},{t:'More is left, because sprinklers make extra water',m:'irri-makes'}],a:0,hint:'Think of the gates on the sketch. Each open one took its share.',why:'Each open sprinkler takes a share of the water, just like each open gate, so less is left at the end.'}
  ],
  more:[
    {c:'irri-dam',q:'A pretend valley gets a lot of rain in summer and none in spring. How could a dam help farmers in spring?',
      opts:[{t:'It makes new water when spring comes',m:'irri-makes'},{t:'It waits for a natural lake to appear',m:'irri-lake'},'It saves summer water in a reservoir'],a:2,
      why:'A dam stores river water in a reservoir, ready for the dry months.'},
    {c:'irri-dam',q:'After many dry months a reservoir is almost empty. Why can the dam not fill it up on its own?',
      opts:['A dam only holds water and makes none',{t:'The dam must be switched on to make water',m:'irri-makes'},{t:'A natural lake under it has run dry',m:'irri-lake'}],a:0,
      why:'The water comes from rain and snow. A dam can only hold what arrives.'},
    {type:'num',c:'irri-barrage',q:'15 pretend units of water reach a barrage. Four open gates each send 3 units into a canal. How many units stay in the river?',a:3,unit:'units',min:0,max:30,step:1,wrong:{'12':'irri-sent'},
      why:'The canals take 4 × 3 = 12 units, and 15 - 12 = 3 units stay in the river.'},
    {c:'irri-barrage',q:'In a dry season, a canal keeper shuts one of the open gates on a barrage. What happens in the river below?',
      opts:[{t:'Nothing, as a river never changes',m:'irri-endless'},'There is more water left in it','There is less water left in it'],a:1,
      why:'A shut gate sends nothing to its canal, so that water stays in the river.'}
  ],
  recall:[
    {c:'hazard-both',q:'Which of these is a drought?',opts:['Months and months with hardly any rain',{t:'One very hot afternoon with a clear sky',m:'hazard-hot'},{t:'A river rising over its banks'}],a:0,hint:'A drought is a long dry time, not one day.',why:'A drought is a long dry time, months or even years, with much less rain than usual. One hot afternoon is not a drought.'},
    {c:'cycle-loop',q:'Rain soaks into the soil by a well. What is true of that water?',opts:['It is old water and can come up in the well',{t:'It is lost for good, because it went underground',m:'cycle-lost'},{t:'It is brand-new water made by the cloud',m:'cycle-new'}],a:0,hint:'Water keeps going round. A well can reach water that soaked in.',why:'Rain is old water that went up as vapour and came down again. Water that soaks in becomes groundwater, and a well can reach it.'},
    {c:'wx-diff',q:'Fog covered the canal this morning. Is that weather or climate?',opts:['Weather, because it is about this morning',{t:'Climate, because it is what the sky did today',m:'wx-swap'},{t:'Climate, because one morning shows it',m:'wx-oneday'}],a:0,hint:'Weather is for today. Climate is the usual pattern over many years.',why:'Fog this morning is the sky today, so it is weather. Climate is the usual pattern over many years, and one morning cannot show it.'}
  ],
  gadget:{id:'canalKey',name:'Canal Gate Key',line:'A big key for lifting a canal gate. Ilyas files it on the top shelf, next to the biscuits.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'Dams store river water, barrages send it into canals, and canals carry it to the fields.'},
    {who:'narrator',say:'Express crawls along the path at last, behind the railing. Stuck to his shell is a shiny bottle cap.'},
    {who:'taimur',face:'wow',say:'A bottle cap! Wait, wait, wait! Topi collects bottle caps. Topi, where do you keep them?'},
    {who:'topi',face:'worry',say:'Somewhere safe. Somewhere hollow. Somewhere with a tail. Topi will not say. Hoop!'},
    {who:'narrator',scene:'junction',say:'Back at the junction, Ilyas taps the tin camel\u2019s hollow tail. Clink, clink, clink! Dozens of shiny bottle caps tumble onto the platform.'},
    {who:'inaya',face:'smug',say:'So the camel was never broken, folks! The monsoon wind turned it fairly, and Topi\u2019s caps jammed the part it spins on.'},
    {who:'topi',face:'worry',say:'Topi\u2019s crest droops. Topi will move his treasure to a tin box. Hoop!'},
    {who:'ilyas',face:'happy',say:'Case closed. The wind turned the vane, and the bottle caps stuck it. Nobody broke anything.'},
    {who:'sitara',face:'cheer',say:'Listeners, here is Nuqta Junction\u2019s first full monsoon record. A wind that blew in from the sea. Hot, sticky afternoons and purple clouds. And one tin camel that turned for a good reason.'},
    {who:'sitara',face:'cheer',say:'And that is Nuqta Junction’s first full monsoon record. Sitara Baig signing off, umbrella inside out as usual!'},
    {who:'narrator',scene:'junction',say:'Far down the road, a horn plays a long, wobbly tune. Dust rises behind a truck painted in every colour there is.'},
    {who:'taimur',face:'wow',say:'Wait, wait, wait! A truck? Nothing ever comes to Nuqta Junction except the 4:15!'}
  ],teaser:'Coming next: Trees That Work Hard',to:'g3-forest'}
});
})();
