/* World 2, chapter 2: The Never-Ending Water Trip (toy: canvas). Case: The Case of the Dizzy Weather Vane, suspect 2: the kettle steam. */
(function(){
PL.word({id:'water-cycle',w:'water cycle',say:'WAW-ter SY-kul',room:'2.2',mean:'The endless trip of water: up from the sea and land, into clouds, down as rain and snow, and back again.',ex:'Rain on the hills runs down a river, reaches the sea, and joins the water cycle again.',root:'Cycle comes from a Greek word for a circle or a wheel.',ur:'پانی کا چکر',formal:'The water cycle is the continuous movement of water between the oceans, the air and the land.'});
PL.word({id:'evaporation',w:'evaporation',say:'ee-VAP-uh-RAY-shun',room:'2.2',mean:'When the sun warms liquid water and it turns into invisible water vapour that rises into the air. It does not need boiling.',ex:'Evaporation dried the puddle on the warm platform.',root:'From a Latin word meaning to turn into vapour.',ur:'بخارات بننا',formal:'Evaporation is the change of liquid water into water vapour below its boiling point.'});
PL.word({id:'condensation',w:'condensation',say:'KON-den-SAY-shun',room:'2.2',mean:'When water vapour cools and turns back into tiny drops of liquid water. Clouds are made of these drops.',ex:'Condensation made the cold glass wet on the outside.',root:'From a Latin word meaning to make thick.',ur:'بخارات کا پانی بننا',formal:'Condensation is the change of water vapour into liquid water as it cools.'});
PL.word({id:'precipitation',w:'precipitation',say:'pre-SIP-ih-TAY-shun',room:'2.2',mean:'Water that falls from clouds to the ground: rain, snow and hail.',ex:'The precipitation on the mountain fell as snow.',root:'From a Latin word meaning to fall headfirst.',ur:'بارش اور برف باری',formal:'Precipitation is any water, liquid or solid, that falls from clouds to the ground.'});
PL.word({id:'groundwater',w:'groundwater',say:'GROUND-waw-ter',room:'2.2',mean:'Water that has soaked into the soil and rocks and is stored underground. A well can reach it.',ex:'The village well draws up groundwater.',root:'Joins the words ground and water.',ur:'زیرِ زمین پانی',formal:'Groundwater is water held in the soil and rock beneath the surface.'});

NEXT.concept({id:'cycle-loop',name:'The same water goes round and round',world:'g2',room:'2.2',sum:'Water goes up as vapour, forms clouds, falls as rain or snow and flows back to the sea. It is the same water going round again and again.',dinner:'Where does a puddle go when it dries? Where might that water be next week?',home:'Put a saucer of water in the sun and mark the water level each hour.'});
NEXT.concept({id:'cycle-cloud',name:'How clouds form',world:'g2',room:'2.2',sum:'Evaporation needs no boiling. Water vapour is invisible. Clouds are tiny drops of water, not steam. Very high, cold clouds are tiny bits of ice.',dinner:'Why does a cold glass of water get wet on the outside on a hot day?',home:'Ask a grown-up to boil a kettle. Stand well back, because steam burns. Can you see the clear gap by the spout before the white puff?'});

NEXT.misc({id:'cycle-steam',c:'cycle-cloud',kid:'Lots of people think clouds are steam. A cloud is made of tiny drops of liquid water. Vapour itself is invisible.',parent:'Children often say clouds are steam or smoke.',talk:'Ask: what is a cloud made of? Is the white puff from a kettle really vapour?'});
NEXT.misc({id:'cycle-boil',c:'cycle-cloud',kid:'Water does not have to boil to evaporate. A puddle dries on a warm day with no boiling at all.',parent:'Children often think evaporation only happens when water boils.',talk:'Ask: how does washing dry on a line? Did anyone boil it?'});
NEXT.misc({id:'cycle-new',c:'cycle-loop',kid:'Rain is old water, not brand-new water. It went up as vapour and now it is coming down again.',parent:'Children often think clouds make new water.',talk:'Ask: where did the rain water come from before it was a cloud?'});
NEXT.misc({id:'cycle-lost',c:'cycle-loop',kid:'Water that soaks into the ground is not lost. It becomes groundwater, and later it can flow back to a river or the sea.',parent:'Children often think water that disappears into the soil is gone for good.',talk:'Ask: where do wells get their water?'});
NEXT.misc({id:'cycle-vapvis',c:'cycle-cloud',kid:'Water vapour is invisible. The white puff you see over a kettle is already tiny drops.',parent:'Children often think vapour is the white mist they can see.',talk:'Ask: is there a clear gap between a kettle spout and the white puff?'});
NEXT.misc({id:'cycle-leak',c:'cycle-cloud',kid:'The drops on a cold glass do not leak through it. Vapour in the air cools against the glass and turns into drops.',parent:'Children often think the water seeps out of the glass.',talk:'Ask: does a glass of ice water sweat more on a hot day or a cold day?'});
NEXT.misc({id:'cycle-snow',c:'cycle-loop',kid:'Snow on a mountain is still part of the water trip. It melts in summer, runs down rivers and reaches the sea.',parent:'Children often think snow and ice are stuck and leave the water cycle.',talk:'Ask: where does a mountain\u2019s snow go in summer?'});

NEXT.episode({
  id:'g2-cycle',title:'The Never-Ending Water Trip',world:'g2',room:'2.2',age:'8+',
  scene:'weatherYard',
  concepts:['cycle-loop','cycle-cloud'],words:['water-cycle','evaporation','condensation','precipitation','groundwater'],
  hook:[
    {who:'ilyas',face:'think',say:'Hmm. The kettle is a fair suspect, so let us test it. Steam can push things. Where does the steam go?'},
    {who:'narrator',say:'Ilyas holds the whistling kettle at the window. A white puff leaves the spout, drifts up a little way and fades before it reaches the roof. His glasses fog up.'},
    {who:'taimur',face:'wow',say:'Wait, wait, wait! It just vanished! And Ilyas cannot see anything!'},
    {who:'taimur',face:'think',say:'Here is another vanishing trick. I drew a chalk ring round my puddle at breakfast. Now the puddle is much smaller, and nobody boiled it!'},
    {who:'inaya',face:'smug',say:'And the sun is winning, folks! The puddle keeps shrinking and shrinking.'},
    {who:'topi',face:'smug',say:'Clouds are steam from a giant kettle in the sky. Hoop!'},
    {who:'ilyas',face:'think',say:'Hmm, let the map decide. Watch one drop of water go round on this sketch. Then name each step of its trip.'}
  ],
  predict:{q:'The puddle shrank and nobody boiled it. Where did the water go?',c:'cycle-loop',truth:'air',opts:[
    {k:'air',label:'Into the air, as invisible vapour',icon:'<svg viewBox="0 0 100 100"><ellipse cx="50" cy="80" rx="36" ry="9" fill="#6bb0d8"/><g fill="none" stroke="#9fc3e8" stroke-width="4" stroke-linecap="round" opacity=".8"><path d="M32 68q-6-10 0-18q6-8 0-16M50 66q-6-10 0-18q6-8 0-16M68 68q-6-10 0-18q6-8 0-16"/></g></svg>'},
    {k:'ground',label:'Only into the ground, gone for good',icon:'<svg viewBox="0 0 100 100"><rect x="10" y="50" width="80" height="40" fill="#a27b52"/><ellipse cx="50" cy="50" rx="36" ry="7" fill="#6bb0d8"/><path d="M50 58v22M44 74l6 8l6-8" stroke="#3f87c9" stroke-width="5" fill="none" stroke-linecap="round"/></svg>',m:'cycle-lost'}]},
  toyTip:'Watch one full trip. Then tap a name in the tray, and tap the dashed ring where it happens. A simple sketch, not to scale.',
  toy:function(api){
    var S=api.state;
    var L=[[190,236],[300,230],[345,200],[395,140],[440,96],[480,128],[520,110]];
    var SP=[0,1,1.6,2.6];
    var NAMES=['condensation','groundwater','evaporation','precipitation'];
    var SPOTS=[
      {id:'evaporation',x:95,y:222,r:44,lx:95,ly:196,hint:'Water leaves the sea and goes up as vapour.'},
      {id:'condensation',x:412,y:70,r:34,lx:262,ly:70,hint:'Vapour cools and turns into tiny drops.'},
      {id:'precipitation',x:398,y:125,r:30,lx:262,ly:122,hint:'Rain and snow fall from the cloud.'},
      {id:'groundwater',x:390,y:279,r:30,lx:390,ly:279,hint:'Water soaks into the ground and is stored there.'}
    ];
    S.sun=2;S.t=1;S.loops=0;S.placed={};S.sel=null;S.msg='';S.mt=0;S.wrong=0;S.helped=false;S.sent=false;S.chips=[];S.ck=0;
    function surf(x){for(var i=1;i<L.length;i++){if(x<=L[i][0]){var a=L[i-1],b=L[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);}}return L[L.length-1][1];}
    function nPlaced(){var n=0;for(var i=0;i<SPOTS.length;i++)if(S.placed[SPOTS[i].id])n++;return n;}
    function say(m){S.msg=m;S.mt=3;}
    api.stepper('Sun',1,3,2,function(v){S.sun=v;});
    api.button('Restart trip \u25B6',function(){S.t=.5;S.loops=0;},'go big');
    api.button('Name them for me',function(){for(var i=0;i<SPOTS.length;i++)S.placed[SPOTS[i].id]=true;S.helped=true;S.sel=null;});
    api.onTick(function(dt){
      S.ck+=dt;S.t+=dt*SP[S.sun];
      if(S.t>=16){S.t-=16;S.loops++;}
      if(S.mt>0){S.mt-=dt;if(S.mt<=0)S.msg='';}
      if(!S.sent&&S.loops>=1&&nPlaced()===4){S.sent=true;if(window.SFX)SFX.tada();api.ran({loops:S.loops,sun:S.sun,helped:S.helped});api.say('One full trip, and all four steps named!','ilyas');}
    });
    api.onPointer({down:function(x,y){
      var i,c;
      if(y>=296){
        for(i=0;i<S.chips.length;i++){c=S.chips[i];if(x>=c.x&&x<=c.x+c.w){S.sel=c.id;if(window.SFX)SFX.tap();S.msg='';return;}}
        return;
      }
      if(!S.sel){say('Tap a name in the tray first.');return;}
      var best=null,bd=1e9,d;
      for(i=0;i<SPOTS.length;i++){var sp=SPOTS[i];if(S.placed[sp.id])continue;d=Math.sqrt((x-sp.x)*(x-sp.x)+(y-sp.y)*(y-sp.y));if(d<=sp.r+8&&d<bd){bd=d;best=sp;}}
      if(!best){say('Tap one of the dashed rings.');return;}
      if(best.id===S.sel){S.placed[best.id]=true;S.sel=null;S.msg='';if(window.SFX)SFX.ok();}
      else{S.wrong++;for(i=0;i<SPOTS.length;i++)if(SPOTS[i].id===S.sel)say(SPOTS[i].hint);S.sel=null;if(window.SFX)SFX.almost();}
    }});
    api.onDraw(function(){
      var t=S.t,i,x,y,p,a,s,q,W='#ffffff';
      skyBg();
      /* sun */
      var sr=18+S.sun*3;
      for(i=0;i<8;i++){var an=i*Math.PI/4+S.ck*.3;line2(50+Math.cos(an)*(sr+4),50+Math.sin(an)*(sr+4),50+Math.cos(an)*(sr+6+S.sun*5),50+Math.sin(an)*(sr+6+S.sun*5),'#ffd166',4);}
      circ(50,50,sr,'#ffd166','#f2b134',2);
      /* land, mountains, underground */
      ctx.fillStyle='#8fbf5a';ctx.beginPath();ctx.moveTo(L[0][0],L[0][1]);for(i=1;i<L.length;i++)ctx.lineTo(L[i][0],L[i][1]);ctx.lineTo(520,292);ctx.lineTo(190,292);ctx.closePath();ctx.fill();
      ctx.fillStyle='#a27b52';ctx.fillRect(190,252,330,40);
      ctx.fillStyle='#7fbfe8';ctx.fillRect(190,270,330,18);
      ctx.fillStyle=W;ctx.beginPath();ctx.moveTo(440,96);ctx.lineTo(424,113);ctx.lineTo(433,109);ctx.lineTo(441,118);ctx.lineTo(450,110);ctx.lineTo(459,113);ctx.closePath();ctx.fill();
      txt('mountains',470,196,17,'#17395c','center');
      /* sea */
      ctx.fillStyle='#4a9ad8';ctx.fillRect(0,236,190,56);
      for(i=0;i<5;i++)line2(10+i*38,246+Math.sin(S.ck*2+i)*2,30+i*38,246+Math.sin(S.ck*2+i)*2,'#8fc6ee',3);
      txt('Arabian Sea',95,268,17,W,'center');
      txt('sketch, not to scale',8,288,17,W,'left');
      /* river */
      ctx.strokeStyle='rgba(74,154,216,.75)';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();
      for(x=425;x>=190;x-=10){if(x===425)ctx.moveTo(x,surf(x)-2);else ctx.lineTo(x,surf(x)-2);}ctx.stroke();
      /* well */
      ctx.fillStyle='#5b4630';ctx.fillRect(245,233,10,43);ctx.fillStyle='#4a9ad8';ctx.fillRect(245,264,10,12);
      ctx.fillStyle='#9aa5ad';ctx.fillRect(241,226,18,8);ctx.fillStyle='#c9d2da';ctx.fillRect(247,244,6,6);
      txt('well',250,220,17,'#17395c','center');
      /* groundwater always drifts slowly towards the sea */
      for(i=0;i<7;i++){x=520-((S.ck*14+i*47)%330);dot(x,279,3.5,'rgba(47,111,176,.7)');}
      /* vapour: invisible, so drawn faint */
      a=t<5?1:(t<8?1-(t-5)/3:0);
      if(a>0){for(i=0;i<14;i++){var x0=18+i*11;p=((t*.3)+i/14)%1;x=x0+(412-x0)*p;y=232-(232-72)*p+Math.sin(p*14+i)*5;dot(x,y,4,'rgba(255,255,255,'+(.32*a)+')');}}
      /* the cloud grows, rains, then fades */
      s=0;if(t>=5&&t<8)s=1.5*((t-5)/3);else if(t>=8&&t<11)s=1.5-.5*((t-8)/3);else if(t>=11)s=1-(t-11)/5;
      if(s>.12){var cc=(t>=8&&t<11)?'#b4bfcd':'#ffffff';ctx.fillStyle=cc;ctx.globalAlpha=.95;
        [[-30,4,14],[0,-6,18],[30,4,14],[-12,8,12],[14,8,12]].forEach(function(q){ctx.beginPath();ctx.arc(412+q[0]*s,70+q[1]*s,q[2]*s,0,7);ctx.fill();});ctx.globalAlpha=1;}
      /* rain and snow */
      if(t>=8&&t<11){for(i=0;i<20;i++){x=366+i*5.6;var sy=surf(x);if(sy-100<8)continue;y=100+((t*2.4+i*.37)%1)*(sy-100);
        if(x>=450)dot(x,y,3,W);else{line2(x,y,x-1,y+8,'#3f87c9',3);}}}
      /* the trip back: river dots, soaking, and the underground drift to the sea */
      if(t>=11){q=(t-11)/5;
        for(i=0;i<10;i++){p=q*1.4-i*.09;if(p<0||p>1)continue;x=425-235*p;dot(x,surf(x)-3,4.5,'#2f6fb0');}
        for(i=0;i<6;i++){p=q*1.1-i*.12;if(p<0||p>1)continue;if(p<.35){dot(330,surf(330)+p/.35*(279-surf(330)),4,'#2f6fb0');}else{dot(330-(p-.35)/.65*130,279,4,'#2f6fb0');}}}
      /* the four spots: dashed rings, or the placed names */
      for(i=0;i<SPOTS.length;i++){var sp=SPOTS[i];
        if(S.placed[sp.id]){
          if(sp.lx!==sp.x||sp.ly!==sp.y)line2(sp.lx+60,sp.ly,sp.x-sp.r*.6,sp.y,'#e2a000',2);
          ctx.font='800 17px Quicksand, sans-serif';var lw=ctx.measureText(sp.id).width+18;
          panel(sp.lx-lw/2,sp.ly-14,lw,28,'#fff6dc','#e2a000');txt(sp.id,sp.lx,sp.ly+6,17,'#17395c','center');
        }else{
          ctx.setLineDash([6,5]);circ(sp.x,sp.y,sp.r+(S.sel?Math.sin(S.ck*5)*3:0),'rgba(255,255,255,.18)',S.sel?'#e2574c':'rgba(226,87,76,.7)',3);ctx.setLineDash([]);
          txt('?',sp.x,sp.y+8,24,'#e2574c','center');
        }
      }
      /* trips counter */
      txt('Trips: '+S.loops+' (pretend)',10,124,17,'#17395c','left');
      /* the caption strip */
      var cap=t<5?'Water vapour: really invisible, drawn faint':(t<8?'Cold air makes the vapour into tiny drops':(t<11?'Rain and snow fall on the mountains':'Rivers run to the sea. Some water soaks in'));
      panel(104,6,412,28,'rgba(255,255,255,.8)',null);
      txt(S.msg||cap,112,26,17,S.msg?'#c0392b':'#17395c','left');
      /* the tray of names */
      ctx.fillStyle='#fff6dc';ctx.fillRect(0,296,520,44);ctx.fillStyle='#e8dcc8';ctx.fillRect(0,296,520,3);
      var left=[],tot=0,gap=8;S.chips=[];
      ctx.font='800 17px Quicksand, sans-serif';
      for(i=0;i<NAMES.length;i++)if(!S.placed[NAMES[i]]){left.push({id:NAMES[i],w:ctx.measureText(NAMES[i]).width+18});}
      if(!left.length){txt('All four named. Watch the trip again!',260,324,18,'#17395c','center');}
      else{
        for(i=0;i<left.length;i++)tot+=left[i].w+(i?gap:0);
        x=(520-tot)/2;
        for(i=0;i<left.length;i++){var c2=left[i];S.chips.push({id:c2.id,x:x,w:c2.w});
          panel(x,303,c2.w,32,S.sel===c2.id?'#ffd166':'#ffffff',S.sel===c2.id?'#e2a000':'#cfe0ee');
          txt(c2.id,x+c2.w/2,326,17,'#17395c','center');x+=c2.w+gap;}
      }
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){return E.pred==='air'?'You said the puddle went up into the air. Yes! It left as invisible vapour, and nobody had to boil it.':'You said it only went into the ground. Some does soak in, but a lot rises into the air as invisible vapour.';}},
    {who:'ilyas',face:'smug',say:function(E){var n=(E.last&&E.last.loops)||1;return 'You watched '+(n===1?'one full trip':n+' full trips')+' of the {{water-cycle}}: the same water goes up, over, down and back again.';}},
    {who:'ilyas',face:'smug',say:'{{evaporation}} is liquid water turning into invisible vapour that rises into the air. The sun\u2019s warmth speeds it up. No boiling is needed.'},
    {who:'ilyas',face:'smug',say:'High up it is cold. The vapour cools and turns into tiny drops. That is {{condensation}}, and the drops together make a cloud.'},
    {who:'ilyas',face:'smug',say:'When the drops grow big and heavy they fall. Rain, and snow when it is freezing, are {{precipitation}}.'},
    {who:'ilyas',face:'smug',say:'Some rain soaks into the soil and rocks. Water stored underground is {{groundwater}}, and a well can reach it. Rivers carry some to the sea, and a lot goes back into the air from soil and plants.'},
    {who:'inaya',face:'think',say:'Now the kettle. See the clear gap by the spout? That is the invisible vapour. The white puff is tiny drops, just like a cloud.'},
    {who:'ilyas',face:'happy',say:'And that puff fades long before the roof. Suspect two, the kettle: ruled out.'},
    {who:'topi',face:'cheer',say:'Clouds are tiny drops, not steam. Topi saw it from above. Hoop!'},
    {who:'taimur',face:'wow',say:'Do clouds taste of chai?'},
    {who:'ilyas',face:'happy',say:'Hmm. They taste of plain water, I am afraid.'},
    {who:'inaya',face:'smug',say:'If Express joined the trip, he would be the slowest drop of water in the whole sky!'}
  ],
  why:[
    {q:'But WHY does the water never run out?',a:'It keeps moving round the trip. The sun lifts it, cold air makes clouds, and it falls back as rain and snow.'},
    {q:'Can I see water vapour?',a:'No, it is invisible. The white puff over a kettle is already tiny drops, and those you can see.'},
    {q:'Does a puddle need a hot day to dry?',a:'No. It dries on a cool day too, just more slowly. Warmth and wind both help it dry faster.'}
  ],
  turn:[
    {type:'teach',c:'cycle-cloud',q:'Topi says: "A cloud is tiny drops of water. Hoop!" Taimur says a giant kettle must have made it. Who is right?',opts:['Topi: clouds are tiny drops of liquid water',{t:'Taimur: clouds are steam from a giant kettle',m:'cycle-steam'},{t:'Neither: water must boil to make a cloud',m:'cycle-boil'}],a:0,hint:'Think about the white puff over the kettle. What is it made of?',why:'Clouds are tiny drops of liquid water. No kettle and no boiling are needed.'},
    {type:'order',c:'cycle-loop',q:'Put the water trip in order, starting at the sea.',items:['Water rises as vapour','Vapour cools into cloud drops','Rain or snow falls','It flows back to the sea'],why:'Evaporation, condensation, precipitation, then the river takes the water back to the sea.'},
    {type:'fill',c:'cycle-cloud',q:'Vapour cooling into tiny drops high in the sky is called ___.',bank:['condensation','evaporation','precipitation'],a:'condensation',uses:['condensation'],hint:'Which word is about vapour cooling down?',why:'Condensation is vapour cooling into tiny drops. Evaporation is the way up, and precipitation is the fall.'},
    {c:'cycle-loop',q:'Rain falls on Nuqta Junction. Is it brand-new water?',opts:['No, it is old water going round again',{t:'Yes, the cloud makes brand-new water',m:'cycle-new'},{t:'Water that soaks in is lost, so rain is new',m:'cycle-lost'}],a:0,hint:'Where was the rain before it was in the cloud?',why:'Rain is old water. It went up as vapour and is coming down again. Water that soaks in is not lost.'},
    {c:'cycle-cloud',q:'Sea water warms in the sun and some rises as vapour. What can you see of the vapour?',opts:['Nothing at all, vapour is invisible',{t:'A white mist, like kettle steam',m:'cycle-vapvis'},{t:'Only a little, when the water boils',m:'cycle-boil'}],a:0,hint:'Look at the faint shimmer on the sketch.',why:'Vapour is invisible. The white puff over a kettle is tiny drops, and a puddle needs no boiling.'},
    {c:'cycle-loop',hard:true,q:'Why does snow on the mountains still join the water trip?',opts:['It melts in summer and runs down to the sea',{t:'It does not: snow on mountains stays there',m:'cycle-snow'},{t:'It is brand-new water, made in the cold',m:'cycle-new'}],a:0,why:'In summer the snow melts and runs down the river to the sea, so it joins the trip again.'},
    {c:'cycle-cloud',transfer:true,q:'A cold glass of water "sweats" on a hot day. Where do the drops on the outside come from?',opts:['Vapour in the air that has cooled',{t:'The water leaked through the glass',m:'cycle-leak'},{t:'The water inside boiled and escaped',m:'cycle-boil'}],a:0,hint:'There is vapour in the air all around. What happens to vapour that touches something cold?',why:'Vapour in the air touches the cold glass, cools and turns into drops. That is condensation, just like a cloud.'}
  ],
  more:[
    {c:'cycle-loop',q:'A drop of water is in a river today. Could it be part of a cloud again one day?',
      opts:[{t:'No, each cloud makes its own new water',m:'cycle-new'},'No, it must stay in the sea for ever','Yes, it can go round again and again'],a:2,
      why:'It is the same water going round: to the sea, up as vapour and into clouds.'},
    {c:'cycle-loop',q:'Snow melts on a pretend hill and the water soaks into the ground. What can happen to it next?',
      opts:['It can reach a river and then the sea',{t:'It is lost from the water trip for good',m:'cycle-lost'},{t:'It is used up, so rain must be all new',m:'cycle-new'}],a:0,
      why:'Water in the ground is groundwater. It can flow on and join the trip again.'},
    {c:'cycle-cloud',q:'Wet washing dries on a cool, windy day. What has happened to the water?',
      opts:[{t:'It boiled, though the day felt cool',m:'cycle-boil'},'It became vapour without boiling',{t:'It became a white steam you can see',m:'cycle-vapvis'}],a:1,
      why:'Water can evaporate without boiling, and the vapour cannot be seen.'},
    {c:'cycle-cloud',q:'After a warm bath, tiny drops cover the bathroom mirror. Where did they come from?',
      opts:[{t:'Water leaked through from behind it',m:'cycle-leak'},{t:'The bath boiled and splashed the glass',m:'cycle-boil'},'Vapour in the air cooled on the glass'],a:2,
      why:'Vapour cools when it touches the mirror and turns into drops. This is condensation.'}
  ],
  recall:[
    {c:'wx-diff',q:'A radio reporter says: "Karachi has mild, not very cold, winters year after year." Weather or climate?',opts:['Climate, because it is the usual pattern',{t:'Weather, because it is about the sky today',m:'wx-swap'},{t:'Neither, because winter is a season'}],a:0,hint:'Weather is today. Climate is the usual pattern.',why:'Mild winters year after year are a usual pattern, so that is climate.'},
    {c:'latlong-hemi',q:'Pakistan is in which two hemispheres?',opts:['Northern and eastern',{t:'Southern and eastern',m:'latlong-south'},{t:'Northern, but western'}],a:0,hint:'Pakistan is north of the equator.',why:'Pakistan is north of the equator and east of the prime meridian: northern and eastern.'},
    {c:'grid-order',q:'In a grid reference, which number do you say first?',opts:['Along first (easting)',{t:'Up first (northing)',m:'grid-swap'},{t:'The bigger number first'}],a:0,hint:'Along the corridor, then up the stairs.',why:'Eastings come first: along, then up.'}
  ],
  gadget:{id:'cloudJar',name:'Cloud Jar',line:'A jar for watching tiny drops gather into a small cloud. Taimur asks if it tastes of chai.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'Water goes up as invisible vapour, makes clouds, falls as rain and flows back to the sea, again and again.'},
    {who:'narrator',say:'A big grey cloud rolls over the station. Wind tugs the washing line, and the tin camel swings right round.'},
    {who:'inaya',face:'wow',say:'And the camel stops, pointing to the sea side! What a turn, folks!'}
  ],teaser:'Coming next: The Wind That Turns Around'}
});
})();
