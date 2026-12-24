/* World 4 "Our Whole Planet", chapter 2 (4.2): The Cracked Egg Planet. Canvas toy: the Earth's layers, then the Indian plate pushing north (1, 10 or 100 years at about 4 cm a year, sped up hugely), then plates pulling apart.
   Case: The Case of the Silent Music Globe, note two (the high mountains). No buildings, no people in danger. */
(function(){
PL.word({id:'crust',w:'crust',say:'KRUST',room:'4.2',mean:'The thin, hard outer skin of the Earth that we live on. It is like the shell of an egg.',ex:'Mountains and oceans sit on the Earth’s crust.',root:'From a Latin word for a hard outer skin.',formal:'The crust is the thin, solid outer layer of the Earth, about 5 to 70 km thick.',ur:'قشرِ زمین'});
PL.word({id:'mantle',w:'mantle',say:'MAN-tul',room:'4.2',mean:'The thick layer of hot rock under the crust. It is mostly solid and flows very slowly. It is not a sea of lava.',ex:'The plates ride very slowly on the mantle.',root:'From an old word for a cloak, because it wraps round the core.',formal:'The mantle is the layer between the crust and the core, made of hot rock that is mostly solid but flows very slowly.',ur:'زمین کی درمیانی تہہ'});
PL.word({id:'core',w:'core',say:'KOR',room:'4.2',mean:'The middle of the Earth, made of hot metal. The outer part is liquid and the inner part is solid.',ex:'The core is under the mantle. Its centre is about 6,400 km down.',root:'From an old word for the heart or the middle of something.',formal:'The core is the innermost part of the Earth: a liquid metal outer core around a solid metal inner core.',ur:'زمین کا مرکزہ'});
PL.word({id:'tectonic-plate',w:'tectonic plate',say:'tek-TON-ik PLAYT',room:'4.2',mean:'One of the huge pieces of the Earth’s hard outer shell: the crust and the stiff top of the layer beneath it. Plates move very slowly.',ex:'The Indian plate pushes north into the Eurasian plate.',root:'Tectonic comes from a Greek word for a builder, because moving plates build mountains.',formal:'Tectonic plates are large slabs of the Earth’s solid outer shell that move slowly over the softer mantle below.',ur:'ٹیکٹونک پلیٹ'});
PL.word({id:'earthquake',w:'earthquake',say:'URTH-kwayk',room:'4.2',mean:'A shaking of the ground, made when rock under the surface suddenly slips. If it happens: drop, cover, hold on.',ex:'In an earthquake we drop to the floor, cover our heads and hold on.',root:'Simply the earth plus quake, which means shake.',formal:'An earthquake is a sudden release of energy in the crust that makes the ground shake.',ur:'زلزلہ'});
PL.word({id:'volcano',w:'volcano',say:'vol-KAY-no',room:'4.2',mean:'A mountain with an opening where hot melted rock and gas come out from deep inside the Earth.',ex:'A volcano can grow where two plates pull apart.',root:'From Vulcan, the Roman god of fire.',formal:'A volcano is an opening in the crust through which hot molten rock, ash and gas escape.',ur:'آتش فشاں'});

NEXT.concept({id:'plate-layers',name:'The layers of the Earth',world:'g4',room:'4.2',sum:'The Earth has a thin crust, a thick mantle of hot rock that flows very slowly, a liquid outer core and a solid inner core. The middle is about 6,400 km down.',dinner:'If the Earth were a boiled egg, which part would be the shell, and which part the yolk?',home:'Cut a boiled egg in half and match each part to a layer of the Earth.'});
NEXT.concept({id:'plate-move',name:'Plates move slowly',world:'g4',room:'4.2',sum:'The Earth’s hard outer shell is broken into plates that move a few cm a year. Where plates push together, mountains grow and earthquakes happen. In an earthquake: drop, cover, hold on.',dinner:'What else grows about as slowly as the plates move? Look at your fingernails.',home:'Mark where your fingernail starts today, then see how far it grows in a month.'});

NEXT.misc({id:'plate-lava',c:'plate-layers',kid:'It is easy to think the mantle is a sea of liquid lava. It is hot rock that is mostly solid and flows very slowly, like very thick putty.',parent:'Children often picture the inside of the Earth as a lake of lava.',talk:'Ask: can very thick, slow rock be solid and still flow?'});
NEXT.misc({id:'plate-crust',c:'plate-layers',kid:'Think of an egg: the shell is very thin. The crust is like that. We live on it, but it is the thinnest layer.',parent:'Children often think the layer they can see must be the biggest.',talk:'Ask: in a boiled egg, is the shell thick or thin?'});
NEXT.misc({id:'plate-still',c:'plate-move',kid:'The plates creep a few cm every year, about as fast as a fingernail grows. So the ground does move, very slowly.',parent:'Children often think the Earth is fixed and still.',talk:'Ask: how can something move without you ever noticing?'});
NEXT.misc({id:'plate-run',c:'plate-move',kid:'Many people first think they should run outside when the ground shakes. The safe plan is: Drop, cover, hold on.',parent:'Children often want to run outside in an earthquake, but in most buildings running is risky. One exception: on the ground floor of a mud-brick house with a heavy roof, the advice is to get out quickly to open ground. Agree a plan for your own home.',talk:'Ask: what are the three words to remember in an earthquake?'});
NEXT.misc({id:'plate-fast',c:'plate-move',kid:'Look at your fingernail: you cannot see it grow. Plates are just as slow, a few cm a year.',parent:'Children often think a plate moves as fast as a vehicle.',talk:'Ask: if something moves as slowly as a fingernail grows, would you ever see it move?'});
NEXT.misc({id:'plate-unit',c:'plate-move',kid:'A quick check helps here: 100 cm make 1 metre, so 400 cm is 4 metres, not 40.',parent:'Children often mix up how many centimetres make a metre.',talk:'Ask: how many centimetres are in one metre?'});

NEXT.episode({
  id:'g4-plates',title:'The Cracked Egg Planet',world:'g4',room:'4.2',age:'10+',
  scene:'globeRoom',sky:'night',
  concepts:['plate-layers','plate-move'],words:['crust','mantle','core','tectonic-plate','earthquake','volcano'],
  hook:[
    {who:'narrator',say:'Night at the junction. Stars shine in the globe room window. Taimur has brought his snack, a boiled egg, and he taps it on the globe stand. Tap, tap, crack.'},
    {who:'taimur',face:'happy',say:'Look! The shell is cracked into pieces, but they still fit like a jigsaw, just like the lines on the globe. And now I am eating the planet. Mmm, a little salty.'},
    {who:'inaya',face:'think',say:'Egg shell pieces sit still on the egg. Do the Earth’s pieces stay still too, or do they move? I will write down my guess.'},
    {who:'topi',face:'smug',say:'Under the shell is the mantle, the layer below. Topi knows: it is a sea of hot lava. Topi will not swim in it. Hoop!'},
    {who:'ilyas',face:'think',say:'Hmm, let the map decide. We cannot dig into the Earth, so here is a pretend model of its insides. It speeds time up hugely, so watch closely.'}
  ],
  predict:{q:'The Earth’s hard outer shell is broken into huge pieces. How fast does one piece move?',c:'plate-move',truth:'cm',opts:[
    {k:'cm',label:'A few cm a year',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="40" width="72" height="16" rx="3" fill="#f2d28a" stroke="#8a6a2a" stroke-width="3"/><path d="M24 40v8M34 40v8M44 40v8M54 40v8M64 40v8M74 40v8" stroke="#8a6a2a" stroke-width="3"/><path d="M30 76h18m-6-6l6 6l-6 6" stroke="#2e8b3e" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'},
    {k:'metres',label:'Metres every day',icon:'<svg viewBox="0 0 100 100"><path d="M10 56h74m-14-16l16 16l-16 16" stroke="#e2574c" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 30h14M22 80h18" stroke="#9fc3e8" stroke-width="5" stroke-linecap="round"/></svg>',m:'plate-fast'}]},
  toyTip:'Press Push to push the Indian plate north. Change the Years dots to try 1, 10 and 100 years. Then switch on Pull apart and Inside the Earth. The movement is sped up hugely.',
  toy:function(api){
    var S=api.state;
    var YRS=[1,10,100],HM=[12,38,70],DX=[8,26,60],GP=[8,24,56],VH=[12,34,62],QT=[[.55],[.3,.7],[.25,.55,.85]];
    var Y0=160,XB=255,CX=165,CY=160,R=125;
    var LAY=[
      {id:'crust',nm:'Crust',d:'thin hard skin',y:48,f:'Crust: a thin, hard skin, about 5 to 70 km thick. It is the top of the broken plates.'},
      {id:'mantle',nm:'Mantle',d:'slow-flowing rock',y:110,f:'Mantle: hot rock that is mostly solid. It flows very slowly, not like lava.'},
      {id:'outer',nm:'Outer core',d:'liquid metal',y:172,f:'Outer core: very hot liquid metal.'},
      {id:'inner',nm:'Inner core',d:'solid metal',y:234,f:'Inner core: solid metal at the very centre, about 6,400 km down.'}
    ];
    S.v=1;S.inside=false;S.pull=false;S.run=false;S.p=0;S.dur=2.6;S.shake=0;S.t=0;S.bigYears=0;S.pushDone=false;S.seenInside=false;S.seenPull=false;S.sent=false;S.layer=null;S.msg='';
    function resetRun(){S.run=false;S.p=0;S.shake=0;S.msg='';}
    function startRun(){
      if(S.inside){S.msg='Turn off Inside the Earth first, then push the plates.';return;}
      S.run=true;S.p=0;S.msg='';
    }
    api.stepper('Years',1,3,1,function(v){S.v=v;resetRun();if(S.pull)startRun();});
    api.button('Push ▶',function(){startRun();},'go big');
    api.toggle('Inside the Earth',function(on){S.inside=on;S.layer=null;S.msg='';if(on)S.seenInside=true;else{resetRun();if(S.pull)startRun();}});
    api.toggle('Pull apart',function(on){S.pull=on;resetRun();if(on)startRun();});
    api.button('Start again',function(){resetRun();S.layer=null;});
    function smooth(p){return p*p*(3-2*p);}
    function layerAt(x,y){
      var d=Math.hypot(x-CX,y-CY);
      if(d<26)return 'inner';if(d<72)return 'outer';if(d<R-8)return 'mantle';if(d<=R)return 'crust';
      if(x>=314){for(var i=0;i<LAY.length;i++)if(y>=LAY[i].y-20&&y<=LAY[i].y+26)return LAY[i].id;}
      return null;
    }
    api.onPointer({down:function(x,y){
      if(!S.inside)return;
      var l=layerAt(x,y);if(l){S.layer=l;if(window.SFX&&SFX.tap)SFX.tap();}
    }});
    api.onTick(function(dt){
      S.t+=dt;
      if(S.shake>0)S.shake=Math.max(0,S.shake-dt);
      if(S.run){
        var p0=S.p;S.p=Math.min(1,S.p+dt/S.dur);
        var qs=S.pull?[]:QT[S.v-1];
        for(var i=0;i<qs.length;i++)if(p0<qs[i]&&S.p>=qs[i]){S.shake=.5;if(window.SFX&&SFX.thud)SFX.thud();}
        if(S.pull&&S.p>=.5)S.seenPull=true;
        if(S.p>=1){S.run=false;if(!S.pull){S.pushDone=true;S.bigYears=Math.max(S.bigYears,YRS[S.v-1]);}}
      }
      if(!S.sent&&S.pushDone&&S.bigYears>=10&&S.seenInside&&S.seenPull){
        S.sent=true;if(window.SFX&&SFX.tada)SFX.tada();
        api.ran({years:S.bigYears,view:'pull'});
        api.say('You looked inside the Earth, pushed a plate and pulled two apart. A cracked egg planet!');
      }
    });
    function halo(s,x,y,sz,col){ctx.font='800 '+sz+'px Quicksand, sans-serif';ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=5;ctx.strokeStyle='rgba(255,253,246,.92)';ctx.strokeText(s,x,y);ctx.fillStyle=col||'#17395c';ctx.fillText(s,x,y);ctx.textAlign='left';}
    function caption(s){ctx.font='700 17px Quicksand, sans-serif';ctx.fillStyle='#17395c';ctx.textAlign='left';wrap(s,10,314,496,20);}
    function drawInside(){
      var i,a;
      ctx.fillStyle='#fbf3dc';ctx.fillRect(0,0,520,340);
      txt('Inside the Earth (not to scale)',10,24,17,'#17395c','left','800');
      circ(CX,CY,R,'#8a5a34','#5a3a1a',2);
      circ(CX,CY,R-8,'#d98a3a');
      /* rock chunks in the mantle: solid, not lava */
      for(i=0;i<26;i++){a=i*2.399;var rr=80+((i*37)%38),bx=CX+Math.cos(a)*rr,by=CY+Math.sin(a)*rr;rr2(bx-7,by-4,14,9,3);ctx.fillStyle='#b9712b';ctx.fill();}
      circ(CX,CY,72,'#f5c542','#d9a500',2);
      for(i=0;i<3;i++){ctx.strokeStyle='#e0a82a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(CX,CY,40+i*13+Math.sin(S.t*2+i)*2,.5+i,1.6+i);ctx.stroke();}
      circ(CX,CY,26,'#fff3b0','#d9a500',2);
      /* cracks in the crust: the egg shell */
      var CR=[.15,1.05,1.9,2.9,3.8,4.7,5.6];
      for(i=0;i<CR.length;i++)line2(CX+Math.cos(CR[i])*(R-9),CY+Math.sin(CR[i])*(R-9),CX+Math.cos(CR[i])*(R+1),CY+Math.sin(CR[i])*(R+1),'#fbf3dc',3);
      if(S.layer){
        var rad={crust:[R-8,R],mantle:[72,R-8],outer:[26,72],inner:[0,26]}[S.layer];
        ctx.strokeStyle='#17395c';ctx.lineWidth=3;
        if(rad[0]>0)circ(CX,CY,rad[0],null,'#17395c',3);
        circ(CX,CY,rad[1],null,'#17395c',3);
      }
      var pts=[[-60,R-4],[-25,100],[10,50],[30,12]];
      for(i=0;i<LAY.length;i++){
        var L=LAY[i],on=S.layer===L.id,an=pts[i][0]*Math.PI/180,pr=pts[i][1],ex=CX+Math.cos(an)*pr,ey=CY+Math.sin(an)*pr;
        line2(314,L.y-6,ex,ey,'#17395c',2);circ(ex,ey,4,'#17395c');
        if(on){panel(316,L.y-24,196,52,'#fff1c9','#f2a516');}
        txt(L.nm,322,L.y,17,'#17395c','left','800');
        txt(L.d,322,L.y+20,17,'#46647f','left','600');
      }
      caption(S.layer?(function(){for(var k=0;k<LAY.length;k++)if(LAY[k].id===S.layer)return LAY[k].f;})():'The centre is about 6,400 km down. Tap a layer to read about it.');
    }
    function surf(x,H){var u=Math.abs(x-XB)/95;if(u>=1||H<=0)return Y0;return Y0-H*Math.pow(1-u*u,1.8)*(1+.12*Math.sin(x*.55));}
    function bot(x,H){var u=Math.abs(x-XB)/110;if(u>=1||H<=0)return Y0+44;return Y0+44+.55*H*Math.pow(1-u*u,1.5);}
    function drawSide(){
      var i,e=smooth(S.p),yrs=YRS[S.v-1],v=S.v-1,H=S.pull?0:HM[v]*e,dx=DX[v]*e,gap=S.pull?GP[v]*e:0,vh=S.pull?VH[v]*e:0;
      ctx.fillStyle='#fbf3dc';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#cfe8fa';ctx.fillRect(0,0,520,Y0);
      /* the mantle underneath: slow rock */
      ctx.fillStyle='#c27a3a';ctx.fillRect(0,Y0+30,520,298-(Y0+30));
      for(i=0;i<24;i++){var cx=(i*97)%500+10,cy=Y0+58+((i*53)%70);rr2(cx,cy,16,9,3);ctx.fillStyle='#a8642a';ctx.fill();}
      txt('Mantle: slow-flowing rock',260,282,17,'#fff3dc','center','700');
      /* the two plates */
      var lx=S.pull?XB-gap/2:XB,rx=S.pull?XB+gap/2:XB;
      function topY(x){return S.pull?Y0:surf(x,H);}
      function botY(x){return S.pull?Y0+44:bot(x,H);}
      if(S.pull&&gap>0){
        ctx.fillStyle='rgba(255,122,47,.85)';ctx.beginPath();ctx.ellipse(XB,Y0+76,30+gap/3,24,0,0,7);ctx.fill();
        ctx.fillStyle='#ff7a2f';ctx.fillRect(lx,Y0,rx-lx,76);
      }
      ctx.beginPath();ctx.moveTo(0,topY(0));
      for(i=5;i<lx;i+=5)ctx.lineTo(i,topY(i));
      ctx.lineTo(lx,topY(lx));ctx.lineTo(lx,botY(lx));
      for(i=Math.floor((lx-1)/5)*5;i>0;i-=5)ctx.lineTo(i,botY(i));
      ctx.lineTo(0,botY(0));ctx.closePath();ctx.fillStyle='#d8b878';ctx.fill();ctx.strokeStyle='#6b4a2a';ctx.lineWidth=2;ctx.stroke();
      ctx.beginPath();ctx.moveTo(rx,topY(rx));
      for(i=Math.ceil((rx+1)/5)*5;i<520;i+=5)ctx.lineTo(i,topY(i));
      ctx.lineTo(520,topY(520));ctx.lineTo(520,botY(520));
      for(i=515;i>rx;i-=5)ctx.lineTo(i,botY(i));
      ctx.lineTo(rx,botY(rx));ctx.closePath();ctx.fillStyle='#9fb96f';ctx.fill();ctx.strokeStyle='#6b4a2a';ctx.lineWidth=2;ctx.stroke();
      if(!S.pull)line2(XB,surf(XB,H),XB,bot(XB,H),'#5a3a1a',3);
      if(S.pull){
        txt('Plate',75,Y0+30,17,'#4a3416','center','800');txt('Plate',440,Y0+30,17,'#2f4a20','center','800');
        arrow(205,Y0+20,150,Y0+20,'#e2574c',3);arrow(305,Y0+20,360,Y0+20,'#e2574c',3);
        /* the volcano grows in the gap */
        if(vh>1){
          var bw=vh*1.5+gap/2+4;
          ctx.beginPath();ctx.moveTo(XB-bw,Y0);ctx.lineTo(XB-6,Y0-vh);ctx.lineTo(XB+6,Y0-vh);ctx.lineTo(XB+bw,Y0);ctx.closePath();ctx.fillStyle='#7a5444';ctx.fill();ctx.strokeStyle='#4a3024';ctx.lineWidth=2;ctx.stroke();
          ctx.fillStyle='#ff9a3d';ctx.beginPath();ctx.ellipse(XB,Y0-vh,7,3,0,0,7);ctx.fill();
          for(i=0;i<3;i++){var q=((S.t*.9+i/3)%1);dot(XB+Math.sin(i*2+S.t)*8,Y0-vh-q*26,3.5*(1-q)+1,'rgba(255,154,61,'+(1-q)+')');}
          if(vh>25)halo('Volcano',XB,Y0-vh-14,17,'#17395c');
        }
      }else{
        txt('Indian plate',78,Y0+30,17,'#4a3416','center','800');txt('Eurasian plate',420,Y0+30,17,'#2f4a20','center','800');
        arrow(150,Y0+20,215,Y0+20,'#e2574c',3);
        /* a flag shows how far the Indian plate has moved */
        var fx=110+dx,fy=surf(fx,H);
        if(dx>2){line2(110,Y0-12,110,Y0,'rgba(23,57,92,.45)',2,[3,3]);arrow(110,Y0-40,fx,Y0-40,'#e2574c',3);}
        line2(fx,fy,fx,fy-26,'#17395c',3);ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(fx,fy-26);ctx.lineTo(fx+14,fy-20);ctx.lineTo(fx,fy-14);ctx.fill();
        if(H>=30)halo('High mountains',XB,surf(XB,H)-10,17,'#17395c');
        /* the earthquake marker */
        if(S.run||S.shake>0){
          var rp=(S.t*1.6)%1;
          ctx.strokeStyle='rgba(226,87,76,'+(1-rp)+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(XB,Y0+56,8+rp*26,0,7);ctx.stroke();
          circ(XB,Y0+56,7,'#e2574c','#ffffff',2);
          halo('Earthquake',XB+84,Y0+62,17,'#b3261e');
        }
      }
      txt('South',10,76,17,'#46647f','left','700');txt('North',510,76,17,'#46647f','right','700');
      /* the readout */
      panel(6,4,508,52,'rgba(255,253,246,.9)','#cfe0ee');
      txt('Years: '+yrs+(S.pull?'':' (sped up hugely)'),14,24,17,'#17395c','left','800');
      var cm=S.run?Math.round(4*yrs*S.p):4*yrs;
      txt(S.pull?'The plates part a little each year (sped up)':'The Indian plate moves about '+cm+' cm',14,46,17,'#c4630a','left','800');
      var cap=S.msg;
      if(!cap){
        if(S.pull)cap='Plates pull apart. Hot rock rises through the gap and builds a volcano.';
        else if(S.run)cap='Two plates push together. The rock crumples up, and the ground shakes.';
        else if(S.p>=1)cap='Real mountains took millions of years to grow. The toy speeds time up hugely.';
        else cap='Press the Push button to push the Indian plate north into Asia. Try 1, 10 and 100 years.';
      }
      caption(cap);
    }
    api.onDraw(function(){
      ctx.save();
      if(S.shake>0)ctx.translate((Math.random()-.5)*S.shake*7,(Math.random()-.5)*S.shake*6);
      if(S.inside)drawInside();else drawSide();
      ctx.restore();
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){var n=(E.last&&E.last.years)||10;return (E.pred==='cm'?'You said a few centimetres. Yes! ':'You said metres every day. Hmm, let the map decide: ')+'the plates creep about as slowly as a fingernail grows. Your longest push was '+n+' years, and the toy sped it up hugely.';}},
    {who:'ilyas',face:'smug',say:'The {{crust}} is the thin, hard skin of the Earth, like the egg shell. Under it is the {{mantle}}, thick hot rock. It is mostly solid and flows very slowly, so it is not a sea of lava.'},
    {who:'ilyas',face:'smug',say:'In the middle is the {{core}}, made of metal. The outer part is liquid and the inner part is solid. The very centre is about 6,400 km down.'},
    {who:'topi',face:'cheer',say:'Slow rock, not lava! Topi is glad. Topi still will not stand on the mantle. Hoop!'},
    {who:'ilyas',face:'happy',say:'You stand on the crust, Topi. The mantle is much too far down to bother you.'},
    {who:'ilyas',face:'smug',say:'The Earth’s hard outer shell is broken into huge pieces called {{tectonic-plate|tectonic plates}}. A plate is the crust and the stiff top of the mantle. Plates ride on the slow rock below and move a few centimetres a year.'},
    {who:'ilyas',face:'smug',say:'Where two plates push together, the crust crumples upwards into mountains. The Indian plate is pushing north into Asia, and that is how the high mountains of the north grew.'},
    {who:'ilyas',face:'smug',say:'Real mountains took millions of years to grow. In Pakistan Studies “Mountains, Plateaux and Deserts” you met K2. That is why K2 is so high.'},
    {who:'ilyas',face:'smug',say:'Plates push, stick, and then slip. That sudden shaking is an {{earthquake}}. If you ever feel one, remember: Drop, cover, hold on.'},
    {who:'ilyas',face:'smug',say:'Where plates pull apart, hot rock rises through the gap. It can build a {{volcano}}, a mountain with an opening for hot melted rock.'},
    {who:'inaya',face:'wow',say:'Shell, white, yolk. Crust, mantle, core. Taimur was eating a model planet!'},
    {who:'narrator',fx:'ding',say:'Ilyas turns the old globe to the high mountains. DING! A second note sings out of the stand, a little deeper than the first.'}
  ],
  why:[
    {q:'But WHY do we not feel the plates move?',a:'They move about as slowly as a fingernail grows, so you do not notice it. Sometimes they stick, then slip a little all at once, and that is an earthquake.'},
    {q:'What should I do in an earthquake?',a:'Drop to the floor, cover your head and neck under a strong table, and hold on until the shaking stops. Do not run outside while it shakes. Ask a grown-up to make a plan for your own home.'},
    {q:'Is the mantle really not lava?',a:'Right. The mantle is hot rock that is mostly solid but flows very slowly, a little like very thick putty. Lava is melted rock that comes out of a volcano.'},
    {q:'Why can the toy grow mountains so fast?',a:'It is a pretend model that speeds time up hugely. Real mountains took millions of years to grow.'}
  ],
  worked:{intro:'Work out how far a plate moves, one step at a time.',
    q:'The Indian plate moves about 4 cm each year. How far does it move in 10 years?',
    steps:['One year is 4 cm.','Count the years: 10 years.','Multiply: 4 × 10 = 40.'],
    a:'40 cm'},
  fade:[
    {q:'Now 100 years of the same slow push.',
      steps:['One year is 4 cm.','Count the years: 100 years.','Multiply: 4 × 100 = 400.'],blank:2,
      ask:{type:'num',c:'plate-move',q:'4 cm each year, for 100 years. How many cm is that?',a:400,unit:'cm',min:0,max:500,step:10,hint:'Four centimetres, a hundred times. Multiply.',why:'4 cm × 100 years = 400 cm.'}},
    {q:'Last one, all on your own. The toy showed 1 year as 4 cm.',
      steps:['Count the years: 10 years.','Multiply: 4 × 10 = 40 cm.'],
      ask:{type:'num',c:'plate-move',q:'Each year is 4 cm. How far does the plate move in 10 years?',a:40,unit:'cm',min:0,max:100,step:1,hint:'4 cm in each of 10 years. Multiply, do not add.',why:'4 cm × 10 years = 40 cm. You multiply, because every year adds the same 4 cm.'}}
  ],
  turn:[
    {c:'plate-move',q:'The ground starts to shake in an earthquake. What should you do?',opts:['Drop, cover your head, and hold on',{t:'Run outside as fast as you can',m:'plate-run'},{t:'Stand next to a window and watch'}],a:0,hint:'Three short words: one is about the floor, one about your head, one about gripping.',why:'Drop to the floor, cover your head and neck, and hold on until the shaking stops.'},
    {c:'plate-layers',q:'Which layer of the Earth is the thinnest?',opts:['The crust, the outside skin we live on',{t:'The mantle, as the crust is thickest',m:'plate-crust'},{t:'The outer core, as it is runny'}],a:0,hint:'Think of an egg. Is the shell thick or thin?',why:'The crust is the thinnest layer, a thin skin like an egg shell. The mantle is very thick.'},
    {type:'order',c:'plate-layers',q:'Put the Earth’s layers in order, starting at the top where we stand.',items:['Crust','Mantle','Outer core','Inner core'],why:'Going down: the thin crust, the thick mantle, the liquid outer core and the solid inner core.'},
    {c:'plate-move',q:'Do the Earth’s plates move?',opts:['Yes, a few cm in a whole year',{t:'No, the ground never moves',m:'plate-still'},{t:'Yes, many metres every single day',m:'plate-fast'}],a:0,hint:'Think of the toy’s readout: about 4 cm for each year.',why:'The plates move a few cm a year, about as fast as a fingernail grows. That is slow, but over a very long time it builds mountains.'},
    {type:'teach',c:'plate-move',q:'Topi asks: “What is the big idea about the cracked Earth?” What do you tell him?',opts:['Plates creep slowly, and where they push together, mountains grow',{t:'The outer shell is one solid piece that never moves at all',m:'plate-still'},{t:'The plates float on a sea of lava that pushes up mountains',m:'plate-lava'}],a:0,hint:'Remember the crust, the plates, and how fast they move.',why:'The hard outer shell is broken into plates that move slowly. Where they push together, mountains grow and earthquakes happen.'},
    {type:'num',c:'plate-move',hard:true,q:'In 100 years a plate moves 400 cm. How many metres is that?',a:4,unit:'m',min:0,max:50,step:1,wrong:{'40':'plate-unit'},hint:'There are 100 cm in 1 metre.',why:'100 cm make 1 metre, so 400 cm make 4 metres.'},
    {c:'plate-move',transfer:true,q:'In spring, ice on a pond cracks into big flat pieces that drift and bump slowly. Which part of the Earth acts like that?',opts:['The outer shell, broken into plates',{t:'The mantle, which is a runny sea of lava',m:'plate-lava'},{t:'Nothing, as Earth has no moving pieces',m:'plate-still'}],a:0,hint:'Which part is broken into pieces that ride on something slow?',why:'The hard outer shell is broken into plates that creep over the slow rock below, a bit like ice pieces on a pond.'}
  ],
  more:[
    {c:'plate-layers',q:'Which of these layers of the Earth is liquid?',
      opts:[{t:'The mantle',m:'plate-lava'},'The outer core','The inner core'],a:1,
      hint:'It is one half of the core.',
      why:'The outer core is liquid. The mantle is mostly solid, and the inner core is solid.'},
    {c:'plate-layers',q:'Imagine drilling straight down through the Earth’s crust. Which layer would you reach next?',
      opts:['The mantle, made of thick hot rock',{t:'A wide sea of runny liquid lava',m:'plate-lava'},'The inner core, made of solid metal'],a:0,
      hint:'Go down one layer from the crust.',
      why:'Under the crust is the mantle. It is hot rock that is mostly solid and flows very slowly.'},
    {type:'num',c:'plate-move',q:'A pretend plate moves 3 cm each year. How many cm does it move in 20 years?',a:60,unit:'cm',min:0,max:200,step:1,
      hint:'3 cm for each of the 20 years. Multiply.',
      why:'3 × 20 = 60, so the plate moves 60 cm.'},
    {c:'plate-move',q:'Which of these is closest to the speed of a moving plate?',
      opts:[{t:'A bicycle on a flat road',m:'plate-fast'},{t:'A stone that never shifts',m:'plate-still'},'A fingernail as it grows'],a:2,
      hint:'Plates move only a few cm in a year.',
      why:'Plates creep a few cm a year, about as fast as a fingernail grows.'}
  ],
  recall:[
    {c:'world-seven',q:'Which ocean is the largest of all?',opts:['The Pacific Ocean',{t:'The Atlantic Ocean',m:'world-atlantic'},'The Indian Ocean'],a:0,hint:'It wraps round both edges of a flat world map.',why:'The Pacific is the largest ocean, bigger than all the land put together.'},
    {c:'rock-three',q:'Which sentence about rocks is true?',opts:['Marble is a rock changed by heat',{t:'Marble is made when lava cools',m:'rock-marble'},{t:'Rock salt is only food, not a rock',m:'rock-saltfood'}],a:0,hint:'Igneous rocks form from cooled melted rock, sedimentary from layers, metamorphic from squeezing and heating.',why:'Marble is limestone changed by heat and squeezing, so it is metamorphic. Rock salt is a sedimentary rock.'},
    {c:'contour-same',q:'What does one contour line on a hill map show?',opts:['Places at the same height',{t:'A road running round the hill',m:'contour-road'},{t:'A spot where two heights cross',m:'contour-cross'}],a:0,hint:'It is not a road. It joins places that are equally high.',why:'A contour line joins places at the same height. Contour lines never cross.'}
  ],
  gadget:{id:'platePuzzle',name:'Plate Puzzle',line:'Cracked pieces that slide together. Taimur asks if the egg is part of the puzzle.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'The Earth’s hard outer shell is broken into plates that move slowly. Where they push together, mountains grow and earthquakes happen. That is note two.'},
    {who:'narrator',say:'Express crawls in last, a bit of egg shell stuck to his own shell. He is still faster than a plate, just.'},
    {who:'narrator',say:'On the stand, the faded note has a second line in pale ink: “Follow the water to the sea.”'},
    {who:'taimur',face:'cheer',say:'Follow the water! Can we bring snacks? Not boiled eggs. I have eaten enough planet for one day.'}
  ],teaser:'Coming next: Water Shapes the Land'}
});
})();
