/* g1-contour: "Hills on Flat Paper" (World 1 Maps, room 1.6, 8+). Clue six: 300 = the line round the top of Trig Hill (top 310 m). Solves the parcel case. */
(function(){
PL.word({id:'contour-line',w:'contour line',say:'KON-toor line',room:'1.6',mean:'A line on a map that joins places at the same height above the sea.',ex:'Every place on the 100 m contour line is 100 metres high.',root:'From an Italian word for "outline": the line goes round the outline of the hill.',ur:'ہم ارتفاع لکیر',formal:'A contour line joins points of equal height above sea level.'});
PL.word({id:'spot-height',w:'spot height',say:'SPOT hite',room:'1.6',mean:'One exact height at one place on a map, marked with a dot or a triangle and a number.',ex:'The spot height by the pillar tells us how high the top of the hill is.',root:'"Spot" means one single place, and "height" means how high it is.',ur:'نقطے کی بلندی',formal:'A spot height is a single surveyed height shown at a point on a map.'});

NEXT.concept({id:'contour-same',name:'Contour lines and spot heights',world:'g1',room:'1.6',sum:'A contour line joins places at the same height and two contour lines never cross. A spot height is the one exact height of one place, like a hilltop.',dinner:'Why can two contour lines never cross?',home:'Look at a map of a hilly place, or draw a lump of clay hill from above. Mark three places that are the same height and join them.'});
NEXT.concept({id:'contour-steep',name:'Steep and gentle slopes on a map',world:'g1',room:'1.6',sum:'When contour lines are close together the ground is steep. When they are far apart the ground is gentle.',dinner:'On a map of a hill, which side would you pick for an easy walk, and why?',home:'Draw a small hill with one side steep and one side gentle. Draw its contour lines from above.'});

NEXT.misc({id:'contour-flat',c:'contour-steep',kid:'Close lines mean the ground climbs fast, so it is steep. They do not mean flat land: it is the other way round.',parent:'Children read crowded lines as "smooth and tidy" instead of "a quick change of height".',talk:'Ask: if you climb 50 metres in a very short walk, is that steep or flat?'});
NEXT.misc({id:'contour-road',c:'contour-same',kid:'At first it can seem that contour lines are roads or walls on the ground. They are only drawn on the map.',parent:'Children treat map lines as real things in the landscape.',talk:'Ask: if you walked along a contour line, would you go up, down or stay the same height?'});
NEXT.misc({id:'contour-cross',c:'contour-same',kid:'Picture one spot on a hill: it cannot be two different heights at once. So contour lines never cross.',parent:'Children draw lines crossing like roads.',talk:'Ask: could one spot on a hill be 100 m high and 150 m high at once?'});
NEXT.misc({id:'contour-spot',c:'contour-same',kid:'A spot height is how high the ground is above the sea at that one spot. It is not how tall a tree or a person is.',parent:'Children read a height number as the height of an object standing there.',talk:'Ask: does the number by the hilltop triangle tell us about the pillar or about the ground?'});
NEXT.misc({id:'contour-wide',c:'contour-steep',kid:'With lines far apart, you travel a long way across the map for each step up. So that slope is gentle, not steep.',parent:'Children swap the meaning of wide and narrow gaps between lines.',talk:'Ask: which is easier, going up 50 metres over a long walk or a short walk?'});
NEXT.misc({id:'contour-water',c:'contour-same',kid:'You are not alone if you think contour lines show water. The water in the toy was pretend, just a way to find places that are the same height.',parent:'Children keep the picture of the toy (water) and think the lines are water.',talk:'Ask: is there real water on a hilltop? What do the lines really show?'});

NEXT.episode({
  id:'g1-contour',title:'Hills on Flat Paper',world:'g1',room:'1.6',age:'8+',scene:'trigHill',guest:'baqar',
  concepts:['contour-same','contour-steep'],words:['contour-line','spot-height'],
  hook:[
    {who:'narrator',say:'Frost crunches on the path up Trig Hill. The cast keep to the marked path, and Express plods up after them, one slow step at a time.'},
    {who:'baqar',face:'cheer',say:'Welcome to my hill! Clue six says 300. My GPS, the gadget that finds your place from satellites, will tell us in a flash. The machine is never wrong!'},
    {who:'narrator',say:'The GPS beeps once. Its screen says: No signal.'},
    {who:'baqar',face:'worry',say:'The hills must be blocking the sky. Hmm. Ilyas, have you got your paper map?'},
    {who:'ilyas',face:'think',say:'I have. Let me count my paces to the top. One hundred and eight, one hundred and nine... Oh dear. I have lost count.'},
    {who:'taimur',face:'think',say:'But WHY would a flat paper show a lumpy hill? How can lines show a hill?'},
    {who:'topi',face:'smug',say:'Close lines mean flat ground, like a neat road. Topi will land on the road. Hoop!'},
    {who:'ilyas',face:'happy',say:'Hmm, let the map decide. Pretend water rises round the hill, 50 metres at a time. Nobody gets wet. Each new height gets a line on the map.'}
  ],
  predict:{q:'On a map, lines close together mean the ground is...',c:'contour-steep',truth:'steep',opts:[
    {k:'steep',label:'Steep, a hard climb',icon:'<svg viewBox="0 0 100 100"><path d="M8 88 L58 18 L92 88Z" fill="#9fbf6a" stroke="#17395c" stroke-width="3"/><path d="M8 88 L58 18" stroke="#e2574c" stroke-width="5"/></svg>'},
    {k:'flat',label:'Flat, an easy walk',m:'contour-flat',icon:'<svg viewBox="0 0 100 100"><path d="M6 84 Q50 64 94 84Z" fill="#9fbf6a" stroke="#17395c" stroke-width="3"/><path d="M6 84 L94 84" stroke="#17395c" stroke-width="3"/></svg>'}]},
  toyTip:'Press + to raise the pretend water one step at a time. Watch the map. Then press Show the steep side.',
  toy:function(api){
    var S=api.state;
    S.lvl=0;S.wl=0;S.steep=false;S.done=false;
    var MY=262,GY=150;
    function xw(h){return 140+90*h/310;}
    function xe(h){return 490-260*h/310;}
    function ry(h){return 8+48*(1-h/310);}
    function ys(h){return GY-110*h/310;}
    function ell(h){var a=xw(h),b=xe(h),rx=Math.max(8,(b-a)/2);ctx.beginPath();ctx.ellipse((a+b)/2,MY,rx,ry(h),0,0,Math.PI*2);}
    function tag(s,x,y,col){ctx.font='800 17px Quicksand, sans-serif';ctx.textAlign='center';ctx.lineWidth=5;ctx.lineJoin='round';ctx.strokeStyle='rgba(255,255,255,.92)';ctx.strokeText(s,x,y);ctx.fillStyle=col||'#17395c';ctx.fillText(s,x,y);ctx.textAlign='left';}
    function goal(){return S.lvl*50;}
    var stp=api.stepper('Water level (pretend)',0,6,0,function(v){S.lvl=v;});
    api.button('Fill to 300 m ▶',function(){
      /* press the stepper's + so its dots stay in step with the water */
      try{var pb=stp&&stp.querySelectorAll?stp.querySelectorAll('.step')[1]:null;if(pb&&typeof pb.click==='function'){for(var i=0;i<6;i++)pb.click();}}catch(e){}
      S.lvl=6;},'go big');
    api.toggle('Show the steep side',function(on){S.steep=on;});
    api.onTick(function(dt){
      var g=goal();
      if(S.wl<g){S.wl=Math.min(g,S.wl+90*dt);}else if(S.wl>g){S.wl=Math.max(g,S.wl-90*dt);}
      if(!S.done&&S.lvl===6&&S.wl>=300){S.done=true;api.ran({lines:6});api.say('The 300 m line is a tiny ring round the very top. The pillar stands inside it, 310 m up!');}
    });
    api.onDraw(function(){
      var k,h;
      ctx.fillStyle='#eef6fb';ctx.fillRect(0,0,520,340);
      /* side view */
      ctx.fillStyle='#dff0fb';rr2(6,6,508,160,10);ctx.fill();
      ctx.save();rr2(6,6,508,160,10);ctx.clip();
      ctx.globalAlpha=.6;ctx.fillStyle='#4aa3cf';ctx.fillRect(6,GY-110*S.wl/310,508,110*S.wl/310+16);ctx.globalAlpha=1;
      ctx.fillStyle='#9fbf6a';ctx.beginPath();ctx.moveTo(140,GY);ctx.lineTo(230,GY-110);ctx.lineTo(490,GY);ctx.closePath();ctx.fill();
      ctx.strokeStyle='#5a7a3a';ctx.lineWidth=2.5;ctx.lineJoin='round';ctx.stroke();
      if(S.steep){ctx.fillStyle='rgba(226,120,40,.45)';ctx.beginPath();ctx.moveTo(140,GY);ctx.lineTo(230,GY-110);ctx.lineTo(230,GY);ctx.closePath();ctx.fill();}
      for(k=1;k<=6;k++){h=50*k;if(S.wl>=h-0.01){line2(xw(h),ys(h),xe(h),ys(h),'#17395c',1.5,[4,4]);}}
      ctx.fillStyle='#f2f2ee';ctx.fillRect(226,GY-124,8,14);ctx.fillStyle='#d9a62a';ctx.fillRect(225,GY-126,10,3);
      ctx.fillStyle='#8fbf5a';ctx.fillRect(6,GY,508,16);
      ctx.restore();
      tag('310 m',190,GY-112,'#17395c');
      if(S.steep){tag('steep',112,GY-52,'#b2501a');tag('gentle',430,GY-52,'#2a7a3a');}
      txt('Water level: '+Math.round(S.wl)+' m (pretend)',508,28,17,'#17395c','right');
      /* the map from above */
      ctx.fillStyle='#fbf3dc';rr2(6,176,508,158,10);ctx.fill();
      txt('The map, from above',16,198,17,'#46647f');
      ctx.save();rr2(6,176,508,158,10);ctx.clip();
      ell(0);ctx.fillStyle='#dcebc0';ctx.fill();
      if(S.steep){ctx.save();ctx.beginPath();ctx.rect(0,176,230,158);ctx.clip();ell(0);ctx.fillStyle='rgba(226,120,40,.4)';ctx.fill();ctx.restore();}
      ctx.restore();
      for(k=1;k<=5;k++){h=50*k;if(S.wl>=h-0.01){ell(h);ctx.strokeStyle='#8a5a2a';ctx.lineWidth=3;ctx.stroke();}}
      if(S.wl>=299.99){ctx.beginPath();ctx.arc(230,MY,8,0,Math.PI*2);ctx.strokeStyle='#8a5a2a';ctx.lineWidth=3;ctx.stroke();}
      for(k=1;k<=5;k++){h=50*k;if(S.wl>=h-0.01)tag(String(h),xe(h),MY+6,'#6a3f12');}
      /* survey pillar: a triangle with a dot, and its spot height */
      ctx.fillStyle='#17395c';ctx.beginPath();ctx.moveTo(230,MY-6);ctx.lineTo(236,MY+4);ctx.lineTo(224,MY+4);ctx.closePath();ctx.fill();
      circ(230,MY,1.8,'#fff');
      ctx.font='800 17px Quicksand, sans-serif';ctx.textAlign='left';ctx.lineWidth=5;ctx.strokeStyle='rgba(255,255,255,.92)';ctx.strokeText('310',242,MY-12);ctx.fillStyle='#17395c';ctx.fillText('310',242,MY-12);
      if(S.steep){tag('steep',92,MY+6,'#b2501a');tag('gentle',455,214,'#2a7a3a');}
      txt('pretend sketch, not to scale',508,328,17,'#46647f','right');
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){return E.pred==='steep'?'You said steep. Look at the west side: the lines are squashed close together because the ground climbs fast.':'You said flat. Look at the west side: the lines are squashed together, and that is the steepest side. Hmm, not a neat road at all.';}},
    {who:'ilyas',face:'smug',say:'Each line joins places at the same height. That is a {{contour-line}}. If you walked along one, you would stay at the same height.'},
    {who:'narrator',say:'Topi lands on the west side, slides all the way down the steep slope on his tail, and ends up in a frosty bush.'},
    {who:'topi',face:'worry',say:'Close lines are not a neat road. They are a steep slope. Hoop!'},
    {who:'taimur',face:'cheer',say:'The west side is Samosa Cliff! The lines are squashed together like samosas in a box.'},
    {who:'ilyas',face:'happy',say:'Close together means steep. Far apart means gentle, like the east side. The number by the triangle is a {{spot-height}}: one exact height at one place.'},
    {who:'inaya',face:'cheer',say:'And the 300 m line is a tiny ring round the very top. The pillar inside it is 310 m up. Clue six: the top of Trig Hill!'},
    {who:'ilyas',face:'happy',say:'So: contour lines join places at the same height. When they are close together, the hill is steep.'}
  ],
  why:[
    {q:'But WHY do the lines make rings?',a:'A hill gets smaller as you go up. Each height has its own ring round the hill, and the rings fit inside each other.'},
    {q:'But WHY can two contour lines never cross?',a:'One place has only one height at a time. A crossing would be one spot with two different heights.'},
    {q:'Is there really water on the hill?',a:'No. The water was only pretend, a way to find places that are the same height. A real map just has the lines.'}
  ],
  turn:[
    {type:'teach',c:'contour-steep',q:'Topi says: "The lines are squashed close on this side, so it is a flat, easy walk. Hoop!" What do you tell Topi?',opts:['No: each line is one height, so close is steep',{t:'Yes: close lines are neat paths on flat land',m:'contour-flat'},{t:'Yes: it is lines far apart that mean steep',m:'contour-wide'}],a:0,why:'A contour line joins places at the same height. Close lines mean a steep hill.',hint:'Remember Samosa Cliff on the west side. Were its lines close or far apart?'},
    {type:'num',c:'contour-same',q:'The map has lines at 50, 100, 150 and so on up to 300 m. What is the height of the third line up from the bottom?',a:150,unit:'m',min:0,max:300,step:50,wrong:{'300':'contour-spot'},why:'The lines go 50, 100, 150. The third line up is the 150 m line.',hint:'Count the lines upwards: 50, 100, and then the third.'},
    {c:'contour-same',q:'Can two contour lines on a map cross each other?',opts:['No, one place cannot have two heights',{t:'Yes, like two roads crossing on the hill',m:'contour-road'},{t:'Yes, where the hill is very steep',m:'contour-cross'}],a:0,why:'A contour line joins places of one height. A crossing would be a place with two heights at once.',hint:'Could one spot be 100 m high and 150 m high at the same moment?',uses:['contour-line']},
    {type:'fill',c:'contour-same',q:'The number by the triangle at the top, showing one exact height, is a ___.',bank:['spot height',{t:'tree height',m:'contour-spot'},{t:'water level',m:'contour-water'}],a:'spot height',why:'A spot height is one exact height of the ground at one place.',hint:'It tells the height of one single spot.',uses:['spot-height']},
    {c:'contour-steep',q:'Baqar wants an easy walk up Trig Hill. Which side should he pick?',opts:['The east, where lines are far apart',{t:'The west, where lines are close together',m:'contour-flat'},'Either side is just the same'],a:0,why:'Lines far apart mean a gentle slope, so the east side is the easy walk.',hint:'Which side is Samosa Cliff? Pick the other one.'},
    {type:'num',c:'contour-same',q:'The top of Trig Hill is 310 m. How many metres is the top above the 250 m line?',a:60,unit:'m',min:0,max:150,step:10,hard:true,why:'310 - 250 = 60 metres.',hint:'Take the lower height away from the top height.'},
    {c:'contour-steep',transfer:true,q:'A sand hill on a beach has close lines on the sea side and far apart lines on the land side. Which side is gentler?',opts:['The land side, with lines far apart',{t:'The sea side, where the lines are close',m:'contour-flat'},{t:'Neither: the lines are paths in the sand',m:'contour-road'}],a:0,why:'Lines far apart mean a gentle slope. The lines show heights, not water.',hint:'Far apart lines are the gentle ones.'}
  ],
  more:[
    {type:'num',c:'contour-same',q:'On a pretend map, Ali walks from a tree to a gate and stays on the 200 m contour line all the way. How high is the gate?',a:200,unit:'m',min:0,max:600,step:50,
      why:'A contour line joins places at the same height, so the gate is at 200 m too.'},
    {c:'contour-same',q:'A pretend map shows a spot height of 85 m beside a rock. What does it tell you?',
      opts:[{t:'The rock itself is exactly 85 m tall',m:'contour-spot'},'A path round the rock is 85 m long','The ground at that spot is 85 m high'],a:2,
      why:'A spot height is the height of the ground at one place.'},
    {c:'contour-steep',q:'A pretend hill path crosses six contour lines in its first kilometre and only one in its second. Which part is steeper?',
      opts:['The first part, as lines are close',{t:'The second, as lines are far apart',m:'contour-wide'},'Neither, as both parts are 1 km long'],a:0,
      why:'Six lines in 1 km are closer together than one line in 1 km. Close lines mean steep ground.'},
    {c:'contour-steep',q:'Two pretend hills are the same height. Hill A has close contour lines. Hill B has lines far apart. What is true?',
      opts:[{t:'Hill A is flat and easy to walk',m:'contour-flat'},'Hill B has the gentler slopes',{t:'Hill B has the steeper slopes',m:'contour-wide'}],a:1,
      why:'Lines far apart mean a gentle slope. Lines close together mean a steep one.'}
  ],
  recall:[
    {c:'latlong-lines',q:'A sea map says a buoy floats at 20° S. What does that tell us?',opts:['It is 20 degrees south of the equator',{t:'The sea there is 20 degrees cold, so it is chilly',m:'latlong-temp'},{t:'It is exactly 20 km from the equator',m:'latlong-km'}],a:0,why:'Latitude counts degrees north or south of the equator. It is not a temperature or a distance in kilometres.',hint:'Latitude tells how far north or south of the equator.'},
    {c:'grid-ref',q:'On a park map the swings are in the square whose bottom-left lines are 12 (along) and 08 (up). What is its four-figure reference?',opts:['1208',{t:'0812',m:'grid-swap'},{t:'1309, using the top-right corner',m:'grid-topright'}],a:0,why:'Eastings first, then northings, read from the bottom-left corner: 12 then 08.',hint:'Along first, then up. Use the bottom-left corner.'},
    {c:'scale-bar',q:'On a farm map, one mark on the scale bar stands for 100 m. A hedge is 3 marks long. How long is it really?',opts:['300 m',{t:'100 m + 3 = 103 m',m:'scale-add'},{t:'3 m',m:'scale-same'}],a:0,why:'3 marks x 100 m = 300 m. You multiply the marks by what one mark stands for.',hint:'Marks times what one mark stands for.'}
  ],
  gadget:{id:'heightPencil',name:'Height Pencil',line:'It draws a line at one height, all the way round a hill.'},
  next:{beats:[
    {who:'narrator',say:'At the top, Taimur sets the parcel with the yellow tape down beside the white pillar. Express arrives last and looks very pleased with himself.'},
    {who:'inaya',face:'smug',say:'Delivered! The 4:15 was 41 minutes late today, but our parcel arrived right on time.'},
    {who:'taimur',face:'wow',say:'Wait, wait, wait! Baqar, your cap is exactly the same yellow as the tape!'},
    {who:'baqar',face:'worry',say:'Ahem. I sent the parcel. My GPS lost its signal on this hill, and I wanted to see if the junction\'s explorers could find a place with a paper map.'},
    {who:'baqar',face:'happy',say:'Open it. The machine is never wrong. But today the map was right first.'},
    {who:'narrator',say:'Inside lies a new printed map, still smelling of ink. Taimur peers at it. "Which speck is us?" he asks.'},
    {who:'ilyas',face:'happy',scene:'junction',say:'Case closed. Nuqta Junction is on a map at last, even if it is only one tiny dot.'},
    {who:'narrator',fx:'whoosh',say:'A new wind sweeps along the platform. Up on the roof, the tin camel creaks and turns all by itself.'},
    {who:'topi',face:'worry',say:'The camel is moving without Topi. Topi did not tell it to. Hoop!'}
  ],teaser:'Coming next: Weather or Climate?',to:'g2-weather'}
});
})();
