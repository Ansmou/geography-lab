/* World 2, chapter 3: The Wind That Turns Around (toy: canvas, 10+). Case: The Case of the Dizzy Weather Vane, suspect 3: the monsoon wind (ruled IN).
   Toy numbers (all pretend, drawn from the constants below): both start at 25 C. Summer: land 45, sea 30, the wind blows in from the sea
   (south-west on this sketch). Winter: land 10, sea 20, the wind blows out from the land (north-east). A vane's arrow points INTO the wind. */
(function(){
var T0=25,SUM={land:45,sea:30},WIN={land:10,sea:20};

PL.word({id:'monsoon',w:'monsoon',say:'mon-SOON',room:'2.3',mean:'A wind that turns round with the seasons. In Pakistan the summer monsoon blows in from the sea, from about July to September, and brings heavy rain.',ex:'The monsoon wind turned the tin camel to face the sea.',root:'From an old Arabic word, mausim, which means a season.',ur:'مون سون، برسات کی موسمی ہوا',formal:'A monsoon is a wind that reverses its direction with the seasons, bringing a wet season and a dry season.'});

NEXT.concept({id:'mons-wind',name:'The monsoon is a wind that turns round',world:'g2',room:'2.3',sum:'The monsoon is a wind that changes direction with the seasons. In summer it blows in from the sea and brings heavy rain, from about July to September. A wind is named for where it comes from.',dinner:'Which way was the wind blowing at the last rainstorm? Did it come from the sea or from the land?',home:'Tie a ribbon to a stick outside and write down which way it points each day for a week.'});
NEXT.concept({id:'mons-heat',name:'Land heats and cools faster than the sea',world:'g2',room:'2.3',sum:'Land warms up and cools down faster than the sea. In summer the land is hotter, so air rises over it and cooler sea air blows in. In winter it is the other way round.',dinner:'On a hot day at the beach, which is hotter to touch, the sand or the water?',home:'On a mild, sunny morning, ask a grown-up to check that a paving stone is not too hot. Touch it quickly, then touch a bowl of water that sat in the same sun. Which feels warmer?'});

NEXT.misc({id:'mons-anyrain',c:'mons-wind',kid:'Lots of people call any heavy rain a monsoon. The monsoon is a whole season of changed wind, not one shower or one big storm.',parent:'Children often use monsoon to mean any big downpour.',talk:'Ask: if it rains very hard on one day in January, is that the monsoon? Why not?'});
NEXT.misc({id:'mons-towards',c:'mons-wind',kid:'A west wind comes from the west. A wind is named for where it comes from, not where it is going.',parent:'Children often name a wind for the way it blows towards.',talk:'Ask: if a wind blows from the sea onto the land, is it a sea wind or a land wind?'});
NEXT.misc({id:'mons-winter',c:'mons-wind',kid:'The monsoon rain comes in summer, not winter. In winter the wind has turned and blows from the land, and the plains are much drier.',parent:'Children often place the monsoon in the cold months.',talk:'Ask: which season has the most rain where we live?'});
NEXT.misc({id:'mons-seahot',c:'mons-heat',kid:'In summer the land heats up faster than the sea, so the land gets hotter. The sea stays cooler, which is why a sea breeze feels fresh.',parent:'Children often think the sea is hotter than the land in summer.',talk:'Ask: on a sunny beach day, which is too hot to stand on, the sand or the water?'});
NEXT.misc({id:'mons-add',c:'mons-heat',kid:'To find how much hotter one place is, take the smaller number away from the bigger. Adding the two temperatures only makes a bigger number.',parent:'Children often add two temperatures when they should find the gap between them.',talk:'Ask: if one room is 30 degrees and another is 25, how much hotter is the first one?'});
NEXT.misc({id:'mons-same',c:'mons-heat',kid:'Land and sea do not heat up at the same speed. Land warms and cools faster, and that difference is what pushes the wind.',parent:'Children often think the sun warms land and sea equally.',talk:'Ask: why is the sand burning at noon when the sea is only warm?'});

/* a small helper: blend two #rrggbb colours */
function mix(a,b,t){var A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),c=[16,8,0].map(function(sh){return Math.round(((A>>sh)&255)*(1-t)+((B>>sh)&255)*t);});return '#'+((c[0]<<16)|(c[1]<<8)|c[2]).toString(16).padStart(6,'0');}

NEXT.episode({
  id:'g2-monsoon',title:'The Wind That Turns Around',world:'g2',room:'2.3',age:'10+',
  scene:'junction',guest:'sitara',
  concepts:['mons-wind','mons-heat'],words:['monsoon'],
  hook:[
    {who:'narrator',say:'Sitara hurries in through the station gate in her purple raincoat and yellow boots. A gust grabs her umbrella. FWUMP! It flips inside out.'},
    {who:'sitara',face:'cheer',say:'Sitara\u2019s Sky Report, live from Nuqta Junction! Today\u2019s forecast: wet, sticky and a little bit sideways. Also, my umbrella is now a soup bowl.'},
    {who:'sitara',face:'worry',say:'But my listeners ask where this wind is coming from, and I cannot tell them! Nuqta, you have a weather vane. Please help me!'},
    {who:'ilyas',face:'think',say:'Hmm. In the cold months our log shows the camel pointing north-east, towards the land. Now it points south-west, towards the sea. The wind has turned right round.'},
    {who:'topi',face:'smug',say:'Yesterday\u2019s shower was a monsoon. Any big rain is a monsoon. Hoop!'},
    {who:'taimur',face:'wow',say:'Wait, wait, wait! Is a monsoon just a shower? And how can a wind turn right round? Did the old wind get lost?'},
    {who:'ilyas',face:'happy',say:'A wind does not turn for no reason. Let the sketch decide: a sea and a stretch of land, side by side, and our station near the shore. The sun shines on both.'}
  ],
  predict:{q:'In summer the sun shines on the land and the sea together. Which one heats up faster?',c:'mons-heat',truth:'land',opts:[
    {k:'land',label:'The land',icon:'<svg viewBox="0 0 100 100"><rect x="6" y="64" width="88" height="26" rx="6" fill="#c9a46a"/><rect x="40" y="12" width="14" height="56" rx="7" fill="#fff" stroke="#46647f" stroke-width="3"/><rect x="44" y="22" width="6" height="46" fill="#e2574c"/><circle cx="47" cy="72" r="9" fill="#e2574c"/></svg>'},
    {k:'sea',label:'The sea',icon:'<svg viewBox="0 0 100 100"><rect x="6" y="64" width="88" height="26" rx="6" fill="#4f9ddb"/><rect x="40" y="12" width="14" height="56" rx="7" fill="#fff" stroke="#46647f" stroke-width="3"/><rect x="44" y="44" width="6" height="24" fill="#e2574c"/><circle cx="47" cy="72" r="9" fill="#e2574c"/></svg>',m:'mons-seahot'},
    {k:'same',label:'Both the same',icon:'<svg viewBox="0 0 100 100"><rect x="4" y="64" width="44" height="26" rx="6" fill="#c9a46a"/><rect x="52" y="64" width="44" height="26" rx="6" fill="#4f9ddb"/><rect x="19" y="30" width="10" height="38" rx="5" fill="#fff" stroke="#46647f" stroke-width="3"/><rect x="22" y="40" width="4" height="28" fill="#e2574c"/><rect x="71" y="30" width="10" height="38" rx="5" fill="#fff" stroke="#46647f" stroke-width="3"/><rect x="74" y="40" width="4" height="28" fill="#e2574c"/></svg>',m:'mons-same'}]},
  toyTip:'Press Heat up and watch the two thermometers and the arrow on the roof. Then switch Winter on. This is a pretend sketch, not to scale.',
  toy:function(api){
    var S=api.state;
    S.winter=false;S.p=0;S.run=false;S.t=0;S.fl=0;S.vane=-Math.PI/2;S.seen={s:false,w:false};S.sent=false;
    function land(){var tg=S.winter?WIN.land:SUM.land,e=1-Math.pow(1-S.p,2);return T0+(tg-T0)*e;}
    function sea(){var tg=S.winter?WIN.sea:SUM.sea;return T0+(tg-T0)*S.p;}
    function wind(){return Math.min(1,Math.abs(land()-sea())/15);}
    function start(){S.p=0;S.run=true;}
    var go=api.button('Heat up \u25B6',function(){start();},'go big');
    api.toggle('Winter',function(on){S.winter=on;go.innerHTML=on?'Cool down \u25B6':'Heat up \u25B6';start();});
    api.button('Start again',function(){S.p=0;S.run=false;});
    api.onTick(function(dt){
      S.t+=dt;
      if(S.run){S.p=Math.min(1,S.p+dt/3);if(S.p>=1)S.run=false;}
      S.fl+=dt*(30+110*wind());
      var target=S.p<.15?-Math.PI/2:(S.winter?-Math.PI/4:3*Math.PI/4);
      var d=target-S.vane;while(d>Math.PI)d-=2*Math.PI;while(d<=-Math.PI)d+=2*Math.PI;
      S.vane+=d*Math.min(1,dt*3.2);S.dv=d;
      if(S.p>=.6){
        var k=S.winter?'w':'s';
        if(!S.seen[k]){
          S.seen[k]=true;
          if(S.seen.s&&S.seen.w&&!S.sent){S.sent=true;if(window.SFX&&SFX.tada)SFX.tada();api.ran({season:S.winter?'winter':'summer',sl:SUM.land,ss:SUM.sea,wl:WIN.land,ws:WIN.sea});api.say('Both seasons seen. The wind turned right round, and so did the vane!');}
          else if(k==='s')api.say('Summer: land '+SUM.land+' \u00B0C, sea '+SUM.sea+' \u00B0C. The hot land pulls the wind in from the sea.');
          else api.say('Winter: land '+WIN.land+' \u00B0C, sea '+WIN.sea+' \u00B0C. Now the wind blows out from the land.');
        }
      }
    });
    function thermo(x,y,h,t){
      rr2(x,y,10,h,5);ctx.fillStyle='#ffffff';ctx.fill();ctx.strokeStyle='#46647f';ctx.lineWidth=2;ctx.stroke();
      var fh=h*clamp(t/50,0,1);ctx.fillStyle='#e2574c';ctx.fillRect(x+2,y+h-fh,6,fh);
      circ(x+5,y+h+6,7,'#e2574c','#46647f',2);
    }
    function vane(cx,cy,a){
      ctx.fillStyle='#b5523b';rr2(cx-22,cy-18,44,36,5);ctx.fill();ctx.strokeStyle='#7a2a1c';ctx.lineWidth=2;ctx.stroke();
      ctx.save();ctx.translate(cx,cy);ctx.rotate(a);
      line2(-22,0,24,0,'#3a3a3a',4);
      ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(36,0);ctx.lineTo(20,-9);ctx.lineTo(20,9);ctx.closePath();ctx.fill();
      ctx.fillStyle='#3a3a3a';ctx.beginPath();ctx.moveTo(-22,0);ctx.lineTo(-32,-10);ctx.lineTo(-14,0);ctx.lineTo(-32,10);ctx.closePath();ctx.fill();
      dot(0,0,6,'#e9b44c');
      ctx.restore();
    }
    var CL=[[300,96],[350,146],[240,126],[205,76],[430,132]];
    var WAVES=[[18,132],[38,196],[86,252],[56,306],[128,322],[196,314]];
    api.onDraw(function(){
      var sum=!S.winter,p=S.p,L=land(),Z=sea(),w=wind(),wet=sum?clamp((p-.2)/.5,0,1):0,i,j,k;
      /* the map: land everywhere, the sea in the lower left, a sandy shore between them */
      ctx.fillStyle=sum?mix('#d9d3a0','#9fcf73',clamp(p*1.6,0,1)):mix('#d9d3a0','#ece4c4',p);ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#4f9ddb';ctx.beginPath();ctx.moveTo(0,70);ctx.lineTo(270,340);ctx.lineTo(0,340);ctx.closePath();ctx.fill();
      line2(0,70,270,340,'#f1e3b0',7);
      for(i=0;i<WAVES.length;i++){var wv=WAVES[i],wy=Math.sin(S.t*2+i)*2;line2(wv[0],wv[1]+wy,wv[0]+24,wv[1]+wy,'#9bd0f2',3);}
      /* hills, seen from above */
      ctx.fillStyle='#b8a779';ctx.beginPath();ctx.ellipse(440,176,54,34,0,0,7);ctx.fill();
      ctx.fillStyle='#a89867';ctx.beginPath();ctx.ellipse(440,176,36,22,0,0,7);ctx.fill();
      ctx.fillStyle='#988858';ctx.beginPath();ctx.ellipse(440,176,17,10,0,0,7);ctx.fill();
      txt('hills',440,226,17,'#17395c','center','700');
      /* the sun */
      var sr=sum?15:11;
      for(i=0;i<8;i++){var an=i*Math.PI/4+S.t*.3;line2(40+Math.cos(an)*(sr+4),66+Math.sin(an)*(sr+4),40+Math.cos(an)*(sr+10),66+Math.sin(an)*(sr+10),sum?'#ffd166':'#ffe7a3',3);}
      circ(40,66,sr,sum?'#ffd166':'#ffe7a3','#f2b134',2);
      /* wind: arrows travel from the cooler place to the hotter place */
      var D=sum?1:-1,dx=.7071*D,dy=-.7071*D;
      if(w>.02){
        ctx.globalAlpha=clamp(.25+.6*w,0,.85);
        for(k=0;k<13;k++){for(j=0;j<3;j++){
          var s=((S.fl+k*97+j*300)%900)-450,c=(k-6)*55,x=260+.7071*c+dx*s,y=170+.7071*c+dy*s;
          if(x<4||x>516||y<40||y>336)continue;
          arrow(x-dx*9,y-dy*9,x+dx*9,y+dy*9,sum?'#2f7fc4':'#a8793a',3);
          if(sum)dot(x+5,y+5,2.6,'#3f87c9');
        }}
        ctx.globalAlpha=1;
      }
      /* air rises over the hotter place */
      var rise=sum?[[345,224],[372,190],[160,126]]:[[112,215],[176,262],[226,318]];
      if(w>.1){
        ctx.globalAlpha=clamp(w*1.5,0,.95);
        for(i=0;i<rise.length;i++){var wob=Math.sin(S.t*3+i)*3;arrow(rise[i][0],rise[i][1]+10-wob,rise[i][0],rise[i][1]-22-wob,'#e8742a',4);}
        txt('air rises',rise[0][0]+12,rise[0][1]-2,17,'#b3501a','left','800');
        ctx.globalAlpha=1;
      }
      /* clouds build over the land in summer, and it rains */
      if(wet>.05){
        for(i=0;i<CL.length;i++){
          var sc=wet*(1+.08*Math.sin(S.t+i)),cx=CL[i][0]+Math.sin(S.t*.4+i)*4,cy=CL[i][1];
          ctx.fillStyle=mix('#ffffff','#8d84ab',wet);ctx.globalAlpha=.92;
          [[-22,4,14],[0,-6,18],[22,4,14],[-8,10,12],[12,10,12]].forEach(function(q){ctx.beginPath();ctx.arc(cx+q[0]*sc,cy+q[1]*sc,q[2]*sc,0,7);ctx.fill();});
          ctx.globalAlpha=1;
          if(wet>.7){for(j=0;j<7;j++){var rx=cx-22+j*7.5,ry=cy+26+((S.t*80+j*17+i*29)%34);line2(rx,ry,rx-2,ry+8,'#2f6fb0',2.5);}}
        }
      }
      /* the station roof and its camel vane */
      vane(265,190,S.vane+Math.sin(S.t*14)*.07*Math.min(1,Math.abs(S.dv||0)));
      txt('station vane',265,236,17,'#17395c','center','700');
      /* readouts */
      panel(8,6,504,30,'rgba(255,253,246,.92)');
      var cap=p<.01&&!S.run?'Both start at 25 \u00B0C. Press the big button.':(sum?'Summer: the land heats up faster than the sea':'Winter: the land cools down faster than the sea');
      txt(cap,18,27,17,'#17395c','left','800');
      thermo(372,44,56,L);panel(396,44,116,30);txt('Land '+Math.round(L)+' \u00B0C',404,65,17,'#17395c','left','800');
      thermo(20,226,56,Z);panel(40,262,112,30);txt('Sea '+Math.round(Z)+' \u00B0C',48,283,17,'#17395c','left','800');
      line2(500,136,500,104,'#17395c',3);ctx.fillStyle='#17395c';ctx.beginPath();ctx.moveTo(500,96);ctx.lineTo(493,110);ctx.lineTo(507,110);ctx.closePath();ctx.fill();
      txt('N',500,90,17,'#17395c','center','800');
      var l1,l2;
      if(p<.12){l1='Calm: no wind yet';l2='Both are '+T0+' \u00B0C';}
      else{l1=sum?'Wind from the sea':'Wind from the land';l2='Vane points '+(sum?'SW':'NE');}
      panel(296,244,216,50);txt(l1,306,266,17,'#17395c','left','800');txt(l2,306,286,17,'#46647f','left','700');
      panel(232,311,280,26,'rgba(255,253,246,.85)',null);txt('pretend numbers, not to scale',506,330,17,'#46647f','right','700');
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){var L=(E.last&&E.last.sl)||SUM.land,Z=(E.last&&E.last.ss)||SUM.sea;return E.pred==='land'?'You said the land. Yes! In summer the land reached '+L+' \u00B0C while the sea only reached '+Z+' \u00B0C (pretend numbers).':(E.pred==='sea'?'You said the sea. Hmm, let the map decide: the land reached '+L+' \u00B0C and the sea only '+Z+' \u00B0C. The land heats up faster.':'You said both the same. Hmm, look at the thermometers: the land reached '+L+' \u00B0C and the sea only '+Z+' \u00B0C. They do not heat at the same speed.');}},
    {who:'ilyas',face:'smug',say:'The land heats up faster, and it cools down faster too. Sea water needs a lot of heat to warm up, and it keeps its warmth for longer.'},
    {who:'ilyas',face:'smug',say:'In summer the hot land warms the air above it, and that air rises. Cool, damp air from the sea slides in to fill the gap. This moving air is wind, and it brings rain clouds.'},
    {who:'ilyas',face:'smug',say:'In winter it flips. The land cools fast and the sea stays warmer. So the air flows the other way, out from the land, cool and dry.'},
    {who:'ilyas',face:'happy',say:'A wind that turns round with the seasons and brings the summer rain is the {{monsoon}}. In Pakistan its wet wind blows from about July to September.'},
    {who:'ilyas',face:'think',say:'Now the camel. A weather vane is a pointer that swings with the wind. Its arrow points into the wind, to where the wind comes from.'},
    {who:'inaya',face:'smug',say:'On this sketch that is the south-west in summer, towards the sea. In winter it is the north-east. Real maps have a twist: in the north, much of the wet wind comes in from the east. And the wind has turned, folks!'},
    {who:'sitara',face:'cheer',say:'So my umbrella flipped because a south-west wind came in from the sea! A wind is named for where it comes from. Breaking news: Sitara understands the wind!'},
    {who:'topi',face:'worry',say:'One shower is not a monsoon? Topi\u2019s crest droops. Hoop!'},
    {who:'ilyas',face:'happy',say:'Right, Topi. A shower on one day, or a big storm in January, is just rain. The monsoon is the whole season of changed wind and rain.'},
    {who:'ilyas',face:'think',say:'Some winter rain and snow does fall in the north and the west. It comes from weather systems called western depressions. That is another story.'},
    {who:'topi',face:'cheer',say:'Wheee! The camel swings round and Topi rides it like a fairground ride, wings out. Topi is riding the monsoon! Topi is also dizzy. Hoop!'},
    {who:'ilyas',face:'happy',say:'And that explains the camel. It swung round because the wind swung round. The vane was right. Suspect three, the monsoon wind: ruled IN.'}
  ],
  why:[
    {q:'But WHY does the land heat up faster than the sea?',a:'Sea water takes a lot of heat to warm up, and it mixes with cooler water below. Soil and rock warm up quickly, and cool down quickly too.'},
    {q:'Why does the vane point into the wind?',a:'The wind pushes hardest on the big tail, so the tail swings away and the pointed end faces the wind. That is why a vane shows where the wind comes from.'},
    {q:'Does it rain every day in the monsoon?',a:'No. Wet days come with dry spells, which are runs of days without rain. The monsoon wind brings the wet air, but each day\u2019s weather still changes.'}
  ],
  turn:[
    {type:'teach',c:'mons-wind',q:'Topi asks: "Why does Pakistan get monsoon rain in summer? Hoop!" What do you tell Topi?',opts:['Hot summer land pulls in wet wind from the sea',{t:'A hotter summer sea blows rain on to the land',m:'mons-seahot'},{t:'Any very heavy rain is a monsoon, in any month',m:'mons-anyrain'}],a:0,hint:'Think about which heats up faster in summer, and where the wind blows in from.',why:'In summer the land gets hotter than the sea, so wet sea wind blows in and brings the monsoon rain.'},
    {type:'num',c:'mons-heat',q:'In the sketch, summer land is 45 \u00B0C and the sea is 30 \u00B0C (pretend). How many degrees hotter is the land than the sea?',a:15,unit:'\u00B0C',min:0,max:80,step:1,wrong:{'75':'mons-add'},hint:'Find the gap: take the smaller number away from the bigger one.',why:'45 - 30 = 15 \u00B0C. To find how much hotter, take the smaller number away from the bigger.'},
    {c:'mons-wind',q:'The radio says "a west wind today". Where does that wind come from?',opts:['From the west, blowing to the east',{t:'From the east, blowing to the west',m:'mons-towards'},{t:'Only in western Pakistan'}],a:0,hint:'Winds are named for where they start, like a sea breeze starts at the sea.',why:'A wind is named for where it comes from. A west wind starts in the west and blows towards the east.'},
    {c:'mons-wind',q:'Sitara says the monsoon rain has started. Which month is she most likely talking about?',opts:['July, in the wet summer',{t:'January, in the cold winter',m:'mons-winter'},{t:'Any month with a big storm',m:'mons-anyrain'}],a:0,hint:'The monsoon is the wet summer season.',why:'The monsoon blows in summer. January is cold, and the wind has turned and blows from the land.'},
    {type:'fill',c:'mons-wind',q:'The wind that turns round with the seasons and brings Pakistan\u2019s summer rain is called the ___.',bank:['monsoon',{t:'shower',m:'mons-anyrain'},'climate'],a:'monsoon',uses:['monsoon'],hint:'Its name comes from an old word for a season.',why:'The monsoon is a wind that changes direction with the seasons. In summer it blows from the sea and brings the rain.'},
    {type:'num',c:'mons-heat',hard:true,q:'In winter (pretend) the land is 10 \u00B0C and the sea is 20 \u00B0C. How many degrees warmer is the sea than the land?',a:10,unit:'\u00B0C',min:0,max:60,step:1,wrong:{'30':'mons-add'},hint:'Take the smaller number away from the bigger one.',why:'20 - 10 = 10 \u00B0C. In winter the sea is the warmer one, so the wind blows out from the cooler land.'},
    {c:'mons-heat',transfer:true,q:'On a hot afternoon at the beach, a cool breeze blows in from the sea. Why?',opts:['The sand heats faster, so cool sea air flows in',{t:'The sea is hotter, so it blows air out',m:'mons-seahot'},{t:'Both are equally warm, so air wanders',m:'mons-same'}],a:0,hint:'Which heats up faster in the sun, sand or sea?',why:'Sand heats up faster than the sea. Warm air rises over the sand, and cooler sea air flows in to fill the gap. The monsoon works the same way, but over a whole season.'}
  ],
  more:[
    {c:'mons-wind',q:'The arrow of a weather vane points to the north. Where is the wind coming from?',
      opts:[{t:'From the south, the other end',m:'mons-towards'},'From high up, straight above','From the north, where it points'],a:2,
      why:'The arrow points into the wind, to where the wind comes from.'},
    {c:'mons-wind',q:'One big January storm drops lots of rain on a town. Is this the monsoon?',
      opts:['No, one storm is not the monsoon',{t:'Yes, any heavy rain is a monsoon',m:'mons-anyrain'},{t:'Yes, monsoon rain comes in winter',m:'mons-winter'}],a:0,
      why:'The monsoon is a whole summer season of changed wind and rain.'},
    {type:'num',c:'mons-heat',q:'On a pretend summer day the land is 38 °C. The sea is 9 degrees cooler than the land. How warm is the sea?',a:29,unit:'°C',min:0,max:60,step:1,wrong:{'47':'mons-add'},
      why:'Cooler means take away: 38 - 9 = 29 °C.'},
    {c:'mons-heat',q:'The sun sets and the air turns chilly over a beach. Which cools down faster, the sand or the sea?',
      opts:[{t:'Both cool at one speed',m:'mons-same'},'The sand cools faster','The sea cools faster'],a:1,
      why:'Land heats up faster than the sea, and it cools down faster too.'}
  ],
  recall:[
    {c:'cycle-cloud',q:'A kettle puffs a white cloud by its spout. What is a real cloud in the sky made of?',opts:['Lots of tiny drops of liquid water',{t:'Steam from a giant kettle up there',m:'cycle-steam'},{t:'Water vapour that you can see',m:'cycle-vapvis'}],a:0,hint:'Water vapour is invisible. Look at the clear gap by the spout.',why:'A cloud is made of tiny drops of liquid water. Vapour itself is invisible, and clouds are not steam.'},
    {c:'wx-seasons',q:'A visitor says: "Pakistan has the same weather in every month." What is a good reply?',opts:['No, it has four different seasons',{t:'Yes, every month is much alike',m:'wx-sameyear'},{t:'It has no pattern, only daily change'}],a:0,hint:'Think of what you wear in December and in July.',why:'Pakistan has a cold season, a hot season, the monsoon and a post-monsoon season, each with its own usual weather.'},
    {c:'dir-eight',q:'On a zoo map the pond is down and to the right of the gate. North is up. Which compass point is it?',opts:['South-east, as right is east',{t:'South-west, because down is south',m:'dir-swap'},{t:'East-south, because east comes first',m:'dir-order'}],a:0,hint:'Down is south and right is east. Say south first.',why:'Down is south and right is east, so the pond is south-east. In-between names start with north or south.'}
  ],
  gadget:{id:'windSock',name:'Wind Sock',line:'A striped sock that fills with wind. Its wide end faces where the wind comes from. Taimur asks for a small one, for his hat.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'In summer the land gets hotter than the sea, so wet sea wind blows in and brings the monsoon rain.'},
    {who:'narrator',say:'Next morning the air is warm and calm. Express crawls in last, with a soggy paper boat on his shell. But the tin camel is stuck, pointing straight at the neem tree.'},
    {who:'taimur',face:'worry',say:'Wait, wait, wait! There is a little breeze, and the camel will not move at all! Is it broken after all?'},
    {who:'sitara',face:'cheer',say:'Good morning, Nuqta! Sitara\u2019s Sky Report, live from the station, with today\u2019s numbers. Murree, 330 degrees! Everyone in the hills, please pack a very large fan!'},
    {who:'inaya',face:'smug',say:'Murree at 330 degrees? The snowmen up there would boil! Somebody has muddled a graph, folks.'}
  ],teaser:'Coming next: Reading a Climate Graph'}
});
})();
