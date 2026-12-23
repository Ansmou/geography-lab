/* Geography, World 1 "Maps", chapter 3 (room 1.3): How Far Is It Really? Scale and the scale bar.
   Toy numbers (all pretend, 1 mark = 40 px on the canvas for both bars):
   Nuqta Sheet (1 mark = 1 km): junction to Trig Hill pillar 5 marks = 5 km; Round Hill 5 marks = 5 km; old well 2 marks = 2 km; mango orchard 2 marks = 2 km.
   District map (1 mark = 5 km): junction to Bara Shehr 6 marks = 30 km; junction to the barrage 2 marks = 10 km. */
(function(){
PL.word({id:'scale',w:'scale',say:'skayl',room:'1.3',
  mean:'How much smaller a map is than the real place. A scale tells you what one little mark on the map stands for in real life.',
  ex:'On the district map, the scale said one mark stood for 5 km.',
  root:'From a Latin word for a ladder: its steps are all the same size, like the marks on a map.',
  ur:'پیمانہ',
  formal:'The scale of a map is the relationship between a distance on the map and the real distance on the ground.'});
PL.word({id:'scale-bar',w:'scale bar',say:'skayl bar',room:'1.3',
  mean:'A strip of equal marks along the edge of a map. It tells you how far one mark is in real life, so you can count marks and find a real distance.',
  ex:'Baqar laid his string on the scale bar and counted the marks.',
  root:'A bar is a straight strip, and the scale bar is the strip that holds the map\u2019s scale.',
  ur:'پیمانے کی پٹی',
  formal:'A scale bar is a line on a map divided into sections that show real distances. You measure along it with a ruler or string.'});

NEXT.concept({id:'scale-bar',name:'Reading a scale bar',world:'g1',room:'1.3',
  sum:'To find a real distance, count the marks the string covers and multiply by what one mark stands for. Six marks of 5 km each is 30 km. The length on paper is not the real distance.',
  dinner:'A map says 1 mark = 2 km and your string covers 4 marks. How far is it really? Did you multiply, or add?',
  home:'Draw a map of your street. Choose what one mark stands for, then measure two places with a piece of string and work out the real distance.'});
NEXT.concept({id:'scale-maps',name:'Different maps, different scales',world:'g1',room:'1.3',
  sum:'Different maps can have different scales. On one map a mark may stand for 1 km, and on another for 5 km. Read the scale bar before you measure.',
  dinner:'A town map and a district map both show the same bus stop. Which one needs its marks to stand for more kilometres, and why?',
  home:'Look at two maps of different sizes (an atlas page and a town map). Find each scale bar and compare what one mark stands for.'});

NEXT.misc({id:'scale-same',c:'scale-bar',
  kid:'The map length is not the real distance. Six marks on the map do not mean six kilometres. Count the marks, then multiply by what one mark stands for.',
  parent:'Children read the length on the paper as if it were the real distance.',
  talk:'Ask: the string is 6 marks long and each mark is 5 km. Is the real distance 6 km or more?'});
NEXT.misc({id:'scale-add',c:'scale-bar',
  kid:'You multiply, not add. Each mark stands for the same real distance. So 2 marks of 5 km is 2 \u00d7 5 = 10 km, not 2 + 5.',
  parent:'Children add the number of marks to the kilometres on the bar instead of multiplying.',
  talk:'Ask: if one mark is 5 km, how far is 2 marks? Is it 5 + 2, or 5 and 5 together?'});
NEXT.misc({id:'scale-allsame',c:'scale-maps',
  kid:'Different maps have different scales. On the Nuqta Sheet a mark is 1 km. On the District map a mark is 5 km. Always read the scale bar of the map you are using.',
  parent:'Children think every map uses the same scale.',
  talk:'Ask: can one mark be 1 km on one map and 5 km on another? Where do you look to find out?'});
NEXT.misc({id:'scale-bigmap',c:'scale-maps',
  kid:'How big a map is drawn does not tell you how big the real place is. A district map can fit on a small card. Read the scale bar instead.',
  parent:'Children think a bigger drawing must show a bigger real place.',
  talk:'Ask: a postcard map and a poster map show the same town. Is the town bigger on the poster?'});
NEXT.misc({id:'scale-gps',c:'scale-bar',
  kid:'A GPS can lose its signal, especially under thick walls or in the hills. A map with a scale bar and a string still works.',
  parent:'Children think only a machine can measure a distance, and that a map is no use without one.',
  talk:'Ask: if your phone has no signal, how could you still tell how far two places are on a paper map?'});
NEXT.misc({id:'scale-guess',c:'scale-bar',
  kid:'Guessing from how far apart the dots look is risky, because every map shrinks the real place by a different amount. Use the scale bar.',
  parent:'Children judge a real distance by eye from the map instead of measuring.',
  talk:'Ask: two dots look close on a district map. Could they still be many kilometres apart?'});

NEXT.episode({
  id:'g1-scale',title:'How Far Is It Really?',world:'g1',room:'1.3',age:'10+',scene:'mapRoom',guest:'baqar',
  concepts:['scale-bar','scale-maps'],words:['scale','scale-bar'],
  hook:[
    {who:'baqar',face:'smug',say:'Back again! The clue says 5 km, and a kilometre (km) is 1000 metres. My GPS will measure that in a second. The machine is never wrong!'},
    {who:'narrator',fx:'blip',say:'Baqar taps the GPS. The little screen blinks: No signal. He taps it again. No signal.'},
    {who:'taimur',face:'smug',say:'It is never wrong. It just says nothing at all. Very clever!'},
    {who:'ilyas',face:'think',say:'Hmm, let the map decide. Look at the stripe of black and white blocks along the bottom. Each block stands for a real distance.'},
    {who:'taimur',face:'happy',say:'I measure my snack map with a jalebi! Samosa Hill is three jalebis from the chai stall. So it is three jalebis in real life too!'},
    {who:'inaya',face:'smug',say:'Three jalebis on paper, Taimur. Not in real life. Also, you ate one jalebi, so your map just got shorter.'},
    {who:'ilyas',face:'happy',say:'Now the District map. It shows Bara Shehr, a made-up market town. We will lay a string on it and see how far the town is.'},
    {who:'topi',face:'smug',say:'Bara Shehr is 6 little marks away, so Topi needs 6 hops. Hoop!'}
  ],
  predict:{q:'The string is 6 marks long on the District map. How far away is Bara Shehr really?',c:'scale-bar',truth:'far',opts:[
    {k:'far',label:'Much more than 6 km',icon:'<svg viewBox="0 0 100 100"><text x="50" y="62" font-size="30" font-weight="800" text-anchor="middle" fill="#17395c">MORE</text></svg>'},
    {k:'six',label:'6 km',icon:'<svg viewBox="0 0 100 100"><text x="50" y="64" font-size="40" font-weight="800" text-anchor="middle" fill="#17395c">6</text></svg>',m:'scale-same'}]},
  toyTip:'Tap a place on the map, then press the button to lay the string on the scale bar. The District map button switches to the second map.',
  toy:function(api){
    var S=api.state;
    var MARK=40,BX=100,BY=280,SY=268;
    var MAPS=[
      {name:'Nuqta Sheet',km:1,J:{x:110,y:205,lx:96,ly:211,al:'right'},dest:[
        {n:'Trig Hill',x:230,y:45,hill:1,pil:1},
        {n:'Round Hill',x:270,y:85,hill:1},
        {n:'Old well',x:110,y:125,well:1},
        {n:'Mango orchard',x:190,y:205,tree:1}]},
      {name:'District map',km:5,J:{x:70,y:80,lx:70,ly:58,al:'center'},dest:[
        {n:'Bara Shehr',x:262,y:224,town:1},
        {n:'The barrage',x:150,y:80,dam:1}]}];
    MAPS.forEach(function(M){M.dest.forEach(function(D){D.len=Math.hypot(D.x-M.J.x,D.y-M.J.y);D.m=Math.round(D.len/MARK);});});
    S.m=0;S.sel=0;S.ph=0;S.t=0;S.cnt=0;S.stretch=1;S.meas=[false,false];S.said=false;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function pick(i){S.sel=i;S.ph=0;S.t=0;S.cnt=0;S.stretch=0;}
    function lay(){
      S.ph=1;S.t=0;S.cnt=0;S.stretch=1;snd('swish');
      if(!S.said){S.said=true;api.say('No signal again! Fine, the string it is.','baqar');}
    }
    api.toggle('District map',function(on){S.m=on?1:0;pick(0);lay();});
    api.button('Lay it on the scale bar \u25B6',function(){if(S.ph===0||S.ph===3)lay();},'go big');
    api.onPointer({down:function(x,y){
      if(y>240)return;
      var M=MAPS[S.m],best=-1,bd=30;
      M.dest.forEach(function(D,i){var d=Math.hypot(D.x-x,D.y-y);if(d<bd){bd=d;best=i;}});
      if(best>=0){snd('tap');pick(best);}
    }});
    api.onTick(function(dt){
      if(S.stretch<1)S.stretch=Math.min(1,S.stretch+dt*4);
      var M=MAPS[S.m],D=M.dest[S.sel];
      if(S.ph===1){S.t+=dt;if(S.t>=.8){S.ph=2;S.t=0;}}
      else if(S.ph===2){
        S.t+=dt;
        while(S.t>=.15&&S.cnt<D.m){S.t-=.15;S.cnt++;snd('pop');}
        if(S.cnt>=D.m){
          S.ph=3;S.meas[S.m]=true;
          var km=D.m*M.km;
          if(S.meas[0]&&S.meas[1]){api.ran({marks:D.m,km:km,map:M.name});api.say('Same string idea, different bar. A mark is worth more on the District map.','ilyas');}
          else api.say('Now switch to the other map and measure there too.','ilyas');
        }
      }
    });
    function ease(u){return u*u*(3-2*u);}
    api.onDraw(function(){
      var M=MAPS[S.m],J=M.J,D=M.dest[S.sel],len=D.m*MARK,i;
      ctx.fillStyle='#fbf3dc';ctx.fillRect(0,0,520,340);
      rr2(8,6,504,230,10);ctx.fillStyle=S.m?'#e6efd0':'#f3e6c0';ctx.fill();ctx.strokeStyle='#b79a6a';ctx.lineWidth=2;ctx.stroke();
      txt(M.name,18,30,18,'#5a3a22');
      /* scenery */
      if(S.m){
        ctx.strokeStyle='#8fc3e8';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(150,14);ctx.bezierCurveTo(130,60,170,110,200,150);ctx.bezierCurveTo(225,190,190,215,196,232);ctx.stroke();ctx.lineCap='butt';
      }
      /* places */
      M.dest.forEach(function(P,k){
        var sel=k===S.sel;
        if(P.hill){ctx.fillStyle='#c9a46a';ctx.beginPath();ctx.ellipse(P.x,P.y+6,24,15,0,Math.PI,0);ctx.fill();ctx.fillStyle='#a8844a';ctx.fillRect(P.x-24,P.y+6,48,3);}
        if(P.pil){ctx.fillStyle='#fff';ctx.strokeStyle='#2b1d16';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(P.x,P.y-12);ctx.lineTo(P.x+8,P.y+2);ctx.lineTo(P.x-8,P.y+2);ctx.closePath();ctx.fill();ctx.stroke();dot(P.x,P.y-2,2.5,'#2b1d16');}
        else if(P.well)circ(P.x,P.y,9,'#6bb0d8','#2b1d16',2);
        else if(P.tree){circ(P.x-8,P.y+2,8,'#5fa84f');circ(P.x+6,P.y-4,8,'#4e9440');circ(P.x+7,P.y+8,7,'#5fa84f');}
        else if(P.town){ctx.fillStyle='#8a8f98';ctx.fillRect(P.x-14,P.y-8,12,12);ctx.fillRect(P.x,P.y-12,12,16);ctx.fillRect(P.x-6,P.y+4,14,9);}
        else if(P.dam){ctx.fillStyle='#4a3a2a';ctx.fillRect(P.x-10,P.y-14,5,28);ctx.fillRect(P.x+5,P.y-14,5,28);ctx.fillStyle='#d9a62a';ctx.fillRect(P.x-10,P.y-2,20,5);}
        else if(!P.hill)circ(P.x,P.y,7,'#2b1d16');
        if(sel&&S.ph===0)circ(P.x,P.y,20,null,'#ffb300',3);
        txt(P.n,P.x+(P.hill?30:16),P.y+(P.hill?2:6),17,'#3a2a1a','left','700');
      });
      /* the junction */
      ctx.fillStyle='#d9533c';ctx.fillRect(J.x-8,J.y-8,16,16);ctx.strokeStyle='#7a2a1c';ctx.lineWidth=2;ctx.strokeRect(J.x-8,J.y-8,16,16);
      txt('Junction',J.lx,J.ly,17,'#3a2a1a',J.al,'700');
      /* GPS joke */
      panel(366,12,142,34,'#fde8e4','#d9533c');txt('GPS: No signal',376,35,17,'#b3321f');
      /* the scale bar */
      txt('Scale bar: 1 mark = '+M.km+' km (pretend)',14,258,17,'#3a2a1a','left','700');
      for(i=0;i<8;i++){
        var on=(S.ph>=2)&&i<S.cnt;
        ctx.fillStyle=on?'#ffcf4a':(i%2?'#fff6dc':'#2b1d16');ctx.fillRect(BX+i*MARK,BY,MARK,24);
        ctx.strokeStyle='#2b1d16';ctx.lineWidth=2;ctx.strokeRect(BX+i*MARK,BY,MARK,24);
        if(on)txt(String(i+1),BX+i*MARK+MARK/2,BY+19,17,'#2b1d16','center','800');
      }
      /* the string */
      var u=S.ph===0?0:(S.ph===1?ease(Math.min(1,S.t/.8)):1),
          e=S.ph===0?ease(S.stretch):1,
          ax=J.x+(BX-J.x)*u,ay=J.y+(SY-J.y)*u,
          bx0=J.x+(D.x-J.x)*e,by0=J.y+(D.y-J.y)*e,
          bx=bx0+((BX+len)-bx0)*u,by=by0+(SY-by0)*u;
      line2(ax,ay,bx,by,'#d9533c',5);dot(ax,ay,6,'#d9533c');dot(bx,by,6,'#d9533c');
      /* result panel */
      panel(330,100,178,112,'rgba(255,253,246,.95)','#b79a6a');
      if(S.ph===3){
        txt(D.n,340,124,17,'#5a3a22');
        txt(D.m+' marks',340,150,22,'#17395c');
        txt('1 mark = '+M.km+' km',340,176,18,'#46647f');
        txt(D.m+' \u00d7 '+M.km+' = '+(D.m*M.km)+' km',340,202,22,'#d9533c');
      }else if(S.ph===0){
        txt('Tap a place.',340,128,18,'#46647f');txt('Then press the',340,152,18,'#46647f');txt('button below.',340,176,18,'#46647f');
      }else{
        txt('Counting marks...',340,128,18,'#46647f');
      }
      txt('pretend map',512,332,17,'#5a3a22','right','700');
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){return E.pred==='far'?'You said far. Right: the string is short on the paper, but the real distance is long.':'You said 6 km. Careful: 6 is how many marks, not how many kilometres. Each mark stands for more.';}},
    {who:'ilyas',face:'think',say:'A {{scale}} tells you how much smaller the map is than the real place. A {{scale-bar}} shows it as a strip of equal marks, each worth a real distance.'},
    {who:'baqar',face:'happy',say:'So I count the marks the string covers, then multiply by what one mark stands for. Six marks of 5 km each is 30 km. My string beat my GPS today.'},
    {who:'taimur',face:'wow',say:'And a mark is not always 1 km! On the Nuqta Sheet it was 1 km. On the District map it was 5 km. Different maps can have different scales.'},
    {who:'topi',face:'worry',say:'Topi hopped 6 times for nothing. Now Topi counts the marks, then multiplies. Hoop!'},
    {who:'inaya',face:'smug',say:'Clue three is cracked. Now we can turn marks on the Nuqta Sheet into real kilometres.'}
  ],
  why:[
    {q:'But WHY does a map need a scale?',a:'The real place is far too big for paper. A map shrinks it, and the scale says how much it was shrunk.'},
    {q:'Why is one mark 1 km on one map and 5 km on another?',a:'A district map must fit a lot of land onto the same paper. So each mark has to stand for more real distance.'},
    {q:'What if the road bends?',a:'A string measures a straight line. For a bendy road, lay the string along each bend, then use the scale bar. The road is longer than the straight line.'}
  ],
  worked:{intro:'Work it out like a surveyor, one step at a time.',
    q:'On the District map, the string to Bara Shehr covers 6 marks. How far is the town really?',
    steps:['Count the marks the string covers: 6 marks.','Read the scale bar: 1 mark = 5 km.','Multiply: 6 \u00d7 5 = 30.'],
    a:'30 km'},
  fade:[
    {q:'Now the barrage on the District map. The string covers 2 marks.',
      steps:['Count the marks the string covers: 2 marks.','Read the scale bar: 1 mark = 5 km.','Multiply: 2 \u00d7 5 = 10.'],blank:2,
      ask:{type:'num',c:'scale-bar',q:'2 marks, and 1 mark = 5 km. How many km is the barrage from the junction?',a:10,unit:'km',min:0,max:50,step:5,
        hint:'Two marks, 5 km each. Multiply.',why:'2 marks \u00d7 5 km = 10 km.'}},
    {q:'Last one, all on your own. The Nuqta Sheet says 1 mark = 1 km. The string to the pillar covers 5 marks.',
      steps:['Count the marks: 5 marks.','Multiply: 5 \u00d7 1 = 5 km.'],
      ask:{type:'num',c:'scale-bar',q:'How many km is the pillar from the junction?',a:5,unit:'km',min:0,max:50,step:1,wrong:{'6':'scale-add'},
        hint:'5 marks, and each mark is 1 km. Multiply.',why:'5 marks \u00d7 1 km = 5 km. You multiply; you do not add.'}}
  ],
  turn:[
    {type:'teach',c:'scale-bar',q:'Topi says: "My string covers 6 marks on the District map, so the town is 6 km away. Hoop!" What do you tell Topi?',
      opts:['Each mark is 5 km, so it is 6 × 5 = 30 km',{t:'Yes, the length on the map is the real distance',m:'scale-same'},{t:'Add the 6 marks to the 5 km, so it is 11 km',m:'scale-add'}],a:0,
      hint:'Think about what each black or white block is worth.',
      why:'Each mark stands for a real distance. You count the marks and multiply. The paper length is not the real distance.'},
    {type:'num',c:'scale-bar',q:'On the District map, 1 mark = 5 km. Taimur\u2019s string from the junction to the cattle fair covers 2 marks. How far is the fair really?',a:10,unit:'km',min:0,max:50,step:1,wrong:{'7':'scale-add','2':'scale-same'},
      hint:'Each mark is 5 km. How many marks are there?',why:'2 marks \u00d7 5 km = 10 km.'},
    {c:'scale-maps',q:'Baqar\u2019s string covers 2 marks on the Nuqta Sheet and 2 marks on the District map. Why are the real distances different?',
      opts:['One mark is worth a different number of km on each map',{t:'All maps share one scale, so one string must have stretched',m:'scale-allsame'},{t:'The drawing is bigger, so the real place is bigger',m:'scale-bigmap'}],a:0,
      hint:'Look at what each map\u2019s scale bar says one mark is worth.',
      why:'The Nuqta Sheet says 1 mark = 1 km, and the District map says 1 mark = 5 km. Same marks, different scale, different real distance.'},
    {type:'fill',c:'scale-bar',q:'A strip of equal marks that says how far each mark is in real life is the ___.',bank:['scale bar','key','compass'],a:'scale bar',
      hint:'It is the strip you lay the string on.',why:'The scale bar shows what one mark stands for. A key explains symbols, and a compass shows direction.'},
    {c:'scale-bar',q:'Baqar\u2019s GPS has no signal on the hill. How can he still measure a distance on his paper map?',
      opts:['He can lay a string along it and use the scale bar',{t:'He cannot, as only a GPS can measure distance',m:'scale-gps'},{t:'He can guess from how far apart the dots look',m:'scale-guess'}],a:0,
      hint:'Remember what Baqar did in the map room.',
      why:'A string and the scale bar still work with no signal. Guessing by eye is risky, because every map shrinks the real place by a different amount.'},
    {type:'num',c:'scale-bar',hard:true,q:'Baqar walks from the junction to Bara Shehr on the District map and straight back again. How many km is that in all?',a:60,unit:'km',min:0,max:100,step:1,wrong:{'22':'scale-add','12':'scale-same'},
      hint:'Work out one way first, then think about the way back.',why:'One way is 6 \u00d7 5 = 30 km. There and back is 30 + 30 = 60 km.'},
    {type:'num',c:'scale-bar',transfer:true,q:'A bus map says 1 mark = 2 km. The string from the school to the market covers 4 marks. How far is the market?',a:8,unit:'km',min:0,max:20,step:1,wrong:{'6':'scale-add','4':'scale-same'},
      hint:'Each mark is 2 km. How many marks are there?',why:'4 marks \u00d7 2 km = 8 km.'}
  ],
  more:[
    {type:'num',c:'scale-bar',q:'On a pretend forest map, 1 mark = 4 km. A string along a path covers 7 marks. How long is the path really?',a:28,unit:'km',min:0,max:80,step:1,wrong:{'11':'scale-add','7':'scale-same'},
      why:'7 marks × 4 km = 28 km.'},
    {type:'num',c:'scale-bar',q:'On a pretend map, 1 mark = 3 km. Two towns are really 18 km apart in a straight line. How many marks apart are they on the map?',a:6,unit:'marks',min:0,max:30,step:1,
      why:'Each mark stands for 3 km, and 6 × 3 = 18, so they are 6 marks apart.'},
    {c:'scale-maps',q:'On pretend Map A, 1 mark = 2 km. On Map B, 1 mark = 10 km. Where do 3 marks mean the longer distance?',
      opts:['On Map B, where it is 30 km',{t:'On neither, as maps share a scale',m:'scale-allsame'},'On Map A, where it is 6 km'],a:0,
      why:'Map B gives 3 × 10 = 30 km. Map A gives 3 × 2 = 6 km.'},
    {c:'scale-maps',q:'One pretend map is a huge poster. Another is a small card. How can you tell which shows the longer road?',
      opts:[{t:'Pick the poster, as big maps show more',m:'scale-bigmap'},'Measure each road and use its scale bar',{t:'Compare string lengths, as scales match',m:'scale-allsame'}],a:1,
      why:'Paper size does not tell you. Each map has its own scale, so use both scale bars.'}
  ],
  recall:[
    {c:'plan-key',q:'Taimur draws a garden map. He draws a tree as a green cloud shape. How will other people know what the green cloud means?',
      opts:['He adds the green cloud to the key',{t:'They can simply guess what it means',m:'plan-guess'},{t:'A symbol must look exactly like the tree',m:'plan-photo'}],a:0,
      hint:'Where does a map explain its symbols?',why:'The key is the box that tells you what each symbol stands for.'},
    {c:'dir-eight',q:'On a park map, the pond is up and to the left of the gate. North is up. Which compass point is the pond from the gate?',
      opts:['north-west (NW)',{t:'north-east (NE)',m:'dir-swap'},{t:'west-north (WN)',m:'dir-order'}],a:0,
      hint:'Up is north, and left is west. Say the north or south part first.',why:'Up is north and left is west, so the pond is north-west. In-between names start with north or south.'},
    {c:'dir-north',q:'Taimur spins round three times holding a compass. Then he stops and looks at it. Which way does the needle point?',
      opts:['Towards the north',{t:'The way Taimur is facing',m:'dir-beak'},{t:'Up into the sky',m:'dir-sky'}],a:0,
      hint:'Does the needle care which way Taimur is facing?',why:'A compass needle points to north, however Taimur turns.'}
  ],
  gadget:{id:'scaleString',name:'Scale String',line:'Lay it on the map, count the marks, then multiply by what one mark is worth.'},
  next:{beats:[
    {who:'taimur',face:'cheer',say:'The scale bar tells me how many real kilometres each bit of the map stands for.'},
    {who:'ilyas',face:'happy',say:'Clue three says 5 km. So the parcel lies 5 km north-east of the junction. That points near Trig Hill.'},
    {who:'inaya',face:'think',say:'But look at the Nuqta Sheet. Trig Hill is 5 marks from the junction, and so is Round Hill. Two hills are that far away.'},
    {who:'narrator',fx:'thud',say:'Express arrives last. A scrap of string is stuck on his shell. It is 5 marks long, of course.'},
    {who:'taimur',face:'wow',say:'Two hills! Which one is it? Wait, wait, wait! I need more clues.'},
    {who:'inaya',face:'smug',say:'Score sheet: the 4:15 came fifty minutes late today. A new record. The next clue is a number: 4325.'}
  ],teaser:'Coming next: Squares on the Map'}
});
})();
