/* World 3 "People and Resources", chapter 3 (room 3.3): Crowded and Empty. Case: The Case of the Mixed-Up Cargo, crate three (colour tiles for the wall map).
   Canvas toy: the pretend district, 4 x 4 squares, each 1 km x 1 km (rows north to south, columns west to east).
     row 1 (hills) 2, 5, 12, 4; row 2: 3, 30, 55, 8; row 3 (flat, river and road): 15, 60, 52, 20; row 4 (dry land): 6, 25, 18, 2.
   Key: 0 to 9 pale, 10 to 49 middle, 50 or more dark. Result: 3 dark (55, 60, 52), 6 middle, 7 pale. Busiest 60, emptiest 2 (58 apart).
   The river runs down between columns 2 and 3; the road crosses row 3. The busiest square (60, row 3, column 2) is Bara Shehr.
   ran({dark:3, coloured:16, wrong, helped}) once all 16 squares are coloured. */
(function(){
PL.word({id:'population',w:'population',say:'POP-yoo-LAY-shun',room:'3.3',mean:'The number of people who live in a place.',ex:'The population of our pretend district is the number of people living in its sixteen squares.',root:'From a Latin word for a people.',formal:'The population of an area is the total number of people who live there.',ur:'آبادی'});
PL.word({id:'population-density',w:'population density',say:'POP-yoo-LAY-shun DEN-sih-tee',room:'3.3',mean:'How crowded a place is: how many people live in each square kilometre (1 km²). It is not the total number of people.',ex:'A busy market square has a high population density.',root:'Density comes from a Latin word for thick, as in thickly packed.',formal:'Population density is the number of people living in each unit of area, usually each square kilometre.',ur:'آبادی کی کثافت'});
PL.word({id:'choropleth-map',w:'choropleth map',say:'KOR-uh-pleth map',room:'3.3',mean:'A map that colours each area by a number, such as how many people live there, and uses a key to say what each colour means.',ex:'Our tile map is a choropleth map: dark squares have many people and pale squares have few.',root:'From two Greek words: one for a place and one for a crowd or an amount.',formal:'A choropleth map shades each area according to the value of a statistic, with a key that explains the shades.',ur:'رنگوں سے دکھانے والا نقشہ'});

NEXT.concept({id:'dens-crowd',name:'Population density is how crowded a place is',world:'g3',room:'3.3',sum:'Population density is how many people live in each square kilometre. It tells you how crowded a place is. It is not the total number of people, and it is not how big the place is.',dinner:'Which is more crowded: 30 children in a small classroom, or 30 children in a big hall? Why?',home:'Draw a grid of 4 by 4 squares and put dots in each one for pretend people. Make a key with three colours and colour each square by its dots.'});
NEXT.concept({id:'dens-why',name:'Why some places are crowded and some are empty',world:'g3',room:'3.3',sum:'Flat land, water, roads and jobs draw people in. Steep, dry land has few people.',dinner:'What would you look for if you were choosing where to build a new village? Why?',home:'Look at a map of your area. Find the river, the main roads and the hills. Where would you expect more people to live?'});

NEXT.misc({id:'dens-total',c:'dens-crowd',kid:'Density is how many people live in each square kilometre, not the total number. It tells you how crowded a place is.',parent:'Children often use the total population as if it were the density.',talk:'Ask: which is more crowded, 30 children in a small room or 30 children in a big hall?'});
NEXT.misc({id:'dens-big',c:'dens-crowd',kid:'It is easy to think a bigger place must be more crowded. Size is not crowding. A big place can be thinly spread, and a small place can be packed.',parent:'Children often link crowded with big, not with people in each bit of space.',talk:'Ask: can a huge empty desert be less crowded than a small village? Why?'});
NEXT.misc({id:'dens-dark',c:'dens-crowd',kid:'Dark can look empty, like night, so you are not alone if you read it that way. Here dark means MANY people. Always read the key.',parent:'Children often read a dark shade as little or nothing.',talk:'Ask: on a map, does dark always mean the same thing? Where do you check?'});
NEXT.misc({id:'dens-hills',c:'dens-why',kid:'Picture a steep, dry hill: hard to farm, and little water. Few people live there. Flat land near water and roads draws people in.',parent:'Children often guess that people live where the land is high or hard to reach.',talk:'Ask: where would you build a house if you needed water, a road and a shop nearby?'});
NEXT.misc({id:'dens-two',c:'dens-crowd',kid:'There is a middle, as well as crowded and empty. Some places have a fair number of people, and the middle shade shows them.',parent:'Children often use only two groups, many and few, and skip the middle one.',talk:'Ask: is a place with 30 people in each square kilometre crowded, empty, or somewhere in between?'});
NEXT.misc({id:'dens-roads',c:'dens-why',kid:'A common idea is that roads and rivers make no difference to where people live. They do: water, easy travel and jobs all draw people in.',parent:'Children often do not link rivers and roads with where people settle.',talk:'Ask: why do so many towns grow up where a road crosses a river?'});

var ROW=[[2,5,12,4],[3,30,55,8],[15,60,52,20],[6,25,18,2]];
var TER=[['hill','hill','hill','hill'],['dry','farm','farm','dry'],['farm','town','farm','farm'],['dry','dry','dry','dry']];

NEXT.episode({
  id:'g3-density',title:'Crowded and Empty',world:'g3',room:'3.3',age:'8+',scene:'mapRoom',
  concepts:['dens-crowd','dens-why'],words:['population','population-density','choropleth-map'],
  hook:[
    {who:'narrator',say:'In the old ticket hall, now the map room, the flat crate lies open on the Map Counter. Mehboob has gone to find tea. Outside, Shehzadi’s horn plays a lonely, wobbly tune.'},
    {who:'ilyas',face:'happy',say:'Hmm. Mehboob’s list says: “Survey Office again, a big flat box.” These are my tiles, for the wall map! And if anyone wants tea, it lives in square 4021, second shelf.'},
    {who:'narrator',say:'Ilyas holds up a handful of tiles. They are all orange, from the colour of weak tea to the colour of a brick.'},
    {who:'taimur',face:'wow',say:'Wait, wait, wait! The wall map has sixteen squares, and there are only three colours? And what do the colours MEAN?'},
    {who:'ilyas',face:'think',say:'This is a pretend district: sixteen squares, each one kilometre wide. Every dot is a pretend person. We count the dots in a square, and the key card tells us which tile it gets.'},
    {who:'inaya',face:'smug',say:'Some places are crowded, some places are bare. Three little shades show who lives where.'},
    {who:'topi',face:'smug',say:'The biggest district must be the most crowded. Hoop!'},
    {who:'ilyas',face:'happy',say:'Hmm, let the map decide. First a guess. Then we count the dots and colour the squares.'}
  ],
  predict:{q:'Where in our pretend district will the most people live?',c:'dens-why',truth:'river',opts:[
    {k:'river',label:'Beside the river and the road',icon:'<svg viewBox="0 0 100 100"><rect x="10" y="14" width="80" height="72" rx="8" fill="#dcedb8"/><path d="M52 14 q-9 18 0 36 q9 18 0 36" stroke="#4aa3e0" stroke-width="8" fill="none"/><rect x="10" y="54" width="80" height="7" fill="#8d8d8d"/><g fill="#5a3a22"><circle cx="38" cy="36" r="3"/><circle cx="30" cy="46" r="3"/><circle cx="40" cy="70" r="3"/><circle cx="64" cy="40" r="3"/><circle cx="72" cy="48" r="3"/><circle cx="66" cy="72" r="3"/><circle cx="76" cy="66" r="3"/><circle cx="34" cy="66" r="3"/></g></svg>'},
    {k:'hills',label:'Up on the steep hills',icon:'<svg viewBox="0 0 100 100"><rect x="10" y="14" width="80" height="72" rx="8" fill="#d8e0b0"/><path d="M10 82 Q30 30 52 82Z" fill="#b7c58a"/><path d="M42 82 Q66 24 90 82Z" fill="#a8b87a"/><g fill="#5a3a22"><circle cx="30" cy="42" r="3"/><circle cx="72" cy="38" r="3"/></g></svg>',m:'dens-hills'}]},
  toyTip:'Tap a square to count its dots. Then tap a key colour and a square to colour it. A wrong tile bounces back with a clue.',
  toy:function(api){
    var S=api.state;
    var X0=8,Y0=8,C=64;
    var TILE={pale:'#fde3b0',middle:'#f4a14a',dark:'#b8501c'};
    var BAND=['pale','middle','dark'];
    var LAB={pale:'Pale: 0 to 9',middle:'Middle: 10 to 49',dark:'Dark: 50 or more'};
    var RULE={pale:'0 to 9',middle:'10 to 49',dark:'50 or more'};
    function band(n){return n>=50?'dark':(n>=10?'middle':'pale');}
    function sq(r,c){return r*4+c;}
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function makeRnd(seed){var s=seed;return function(){s=(s*9301+49297)%233280;return s/233280;};}
    /* dot positions: a different, fixed scatter in each square, one dot per pretend person */
    var DOTS=[];
    (function(){
      for(var r=0;r<4;r++)for(var c=0;c<4;c++){
        var rnd=makeRnd(7+(r*4+c)*131),cells=[],i,j,t;
        for(i=0;i<64;i++)cells.push(i);
        for(i=63;i>0;i--){j=Math.floor(rnd()*(i+1));t=cells[i];cells[i]=cells[j];cells[j]=t;}
        var list=[];
        for(i=0;i<ROW[r][c];i++){var k=cells[i];list.push([X0+c*C+6+(k%8)*7+rnd()*1.6,Y0+r*C+6+Math.floor(k/8)*7+rnd()*1.6]);}
        DOTS.push(list);
      }
    })();
    function reset(){S.col={};S.n=0;S.sel=null;S.cs=null;S.counted={};S.queue=null;S.pick=null;S.wrong=0;S.auto=false;S.autoT=0;S.done=false;S.helped=false;S.msg=null;S.mt=0;}
    S.t=0;reset();
    function msg(a,b){S.msg=[a,b||''];S.mt=2.6;}
    function startCount(r,c){
      var N=ROW[r][c],i=sq(r,c);
      S.sel={r:r,c:c};
      if(S.counted[i])S.cs={r:r,c:c,N:N,k:N,t:0,dur:1,fin:true};
      else S.cs={r:r,c:c,N:N,k:0,t:0,dur:Math.min(1.6,.3+N*.022),fin:false};
    }
    function finish(){
      if(S.done)return;
      S.done=true;S.auto=false;snd('tada');
      var d=0;for(var i=0;i<16;i++)if(S.col[i]==='dark')d++;
      api.ran({dark:d,coloured:S.n,wrong:S.wrong,helped:S.helped});
      api.say('All 16 squares are coloured. Look at where the dark ones are!');
    }
    function tryColour(r,c,b){
      var i=sq(r,c),N=ROW[r][c];
      if(S.col[i]){msg('Already coloured.','Tap another square.');return;}
      if(band(N)===b){
        S.col[i]=b;S.n++;S.pick=null;snd('ok');
        msg('Yes! '+N+' people','is '+RULE[b]+'.');
        api.say('Yes! '+N+' people is '+RULE[b]+', so this square gets the '+b+' tile.');
        if(S.n>=16)finish();
      }else{
        S.wrong++;S.pick=null;snd('almost');
        msg('Not that tile.','Check the key card.');
        api.say('Not that tile. '+N+' people is not '+RULE[b]+'. Check the key card.'+(b==='pale'&&N>=50?' Dark does not mean empty here!':''));
      }
    }
    function tapSquare(r,c){
      snd('pop');S.queue=null;
      var b=S.pick;S.pick=null;
      startCount(r,c);
      if(b){
        if(S.col[sq(r,c)]){msg('Already coloured.','Tap another square.');return;}
        if(S.cs.fin)tryColour(r,c,b);else S.queue=b;
      }
    }
    function choose(b){
      snd('tap');S.pick=b;
      var s=S.sel;
      if(s&&!S.col[sq(s.r,s.c)]){
        S.pick=null;
        if(S.cs&&S.cs.fin)tryColour(s.r,s.c,b);else S.queue=b;
      }else msg('Now tap a square.','');
    }
    function autoStep(){
      for(var i=0;i<16;i++){
        if(!S.col[i]){
          var r=Math.floor(i/4),c=i%4;
          S.counted[i]=true;startCount(r,c);S.col[i]=band(ROW[r][c]);S.n++;S.helped=true;snd('pop');
          if(S.n>=16)finish();
          return;
        }
      }
      finish();
    }
    api.button('Colour them for me ▶',function(){if(!S.done){S.auto=true;S.autoT=0;S.pick=null;S.queue=null;}},'go big');
    api.button('↺ Start again',function(){reset();});
    api.onPointer({down:function(x,y){
      if(S.auto)return;
      var i;
      for(i=0;i<3;i++){var ry=40+i*36;if(x>=278&&x<=514&&y>=ry-2&&y<=ry+34){choose(BAND[i]);return;}}
      var c=Math.floor((x-X0)/C),r=Math.floor((y-Y0)/C);
      if(x>=X0&&y>=Y0&&c>=0&&c<4&&r>=0&&r<4)tapSquare(r,c);
    }});
    api.onTick(function(dt){
      S.t+=dt;
      if(S.mt>0){S.mt-=dt;if(S.mt<=0)S.msg=null;}
      var cs=S.cs;
      if(cs&&!cs.fin){
        cs.t+=dt;
        var k=Math.min(cs.N,Math.floor(cs.N*cs.t/cs.dur));
        if(k>cs.k){cs.k=k;if(k%6===0)snd('tap');}
        if(cs.k>=cs.N){
          cs.fin=true;S.counted[sq(cs.r,cs.c)]=true;
          var q=S.queue;S.queue=null;
          if(q)tryColour(cs.r,cs.c,q);
        }
      }
      if(S.auto&&!S.done){S.autoT+=dt;if(S.autoT>.34){S.autoT=0;autoStep();}}
    });
    function terrain(t,x,y){
      var base={hill:'#d8e0b0',dry:'#f3e6c2',farm:'#dcedb8',town:'#ebdcc2'}[t],i;
      ctx.fillStyle=base;ctx.fillRect(x,y,C,C);
      if(t==='hill'){ctx.fillStyle='#c4d196';ctx.beginPath();ctx.arc(x+20,y+C-4,16,Math.PI,0);ctx.fill();ctx.beginPath();ctx.arc(x+47,y+C-4,13,Math.PI,0);ctx.fill();}
      else if(t==='dry'){ctx.fillStyle='#e2d09c';for(i=0;i<4;i++)ctx.fillRect(x+8+i*14,y+C-12-(i%2)*10,8,3);}
      else if(t==='farm'){for(i=1;i<4;i++)line2(x+4,y+i*16,x+C-4,y+i*16,'#cbe0a2',2);}
      else if(t==='town'){ctx.fillStyle='#d3bd9a';ctx.fillRect(x+10,y+10,10,10);ctx.fillRect(x+40,y+12,12,10);ctx.fillRect(x+12,y+42,12,10);ctx.fillRect(x+42,y+44,10,10);}
    }
    function terrainText(r,c){
      var a=(r===2&&c===1)?'Bara Shehr, on the road':(r===2?'Flat land, on the road':(TER[r][c]==='hill'?'Steep hills':(TER[r][c]==='dry'?'Dry, stony land':'Flat farmland')));
      return [a,(c===1||c===2)?'Beside the river':'Far from the river'];
    }
    api.onDraw(function(){
      var r,c,i,k,b,x,y;
      ctx.fillStyle='#fbf3dc';ctx.fillRect(0,0,520,340);
      /* the district */
      for(r=0;r<4;r++)for(c=0;c<4;c++){
        x=X0+c*C;y=Y0+r*C;b=S.col[sq(r,c)];
        terrain(TER[r][c],x,y);
        if(b){ctx.fillStyle=TILE[b];ctx.fillRect(x,y,C,C);}
      }
      for(i=0;i<5;i++){line2(X0+i*C,Y0,X0+i*C,Y0+4*C,'#b79a6a',1.5);line2(X0,Y0+i*C,X0+4*C,Y0+i*C,'#b79a6a',1.5);}
      /* the road across row 3, and the river between columns 2 and 3 */
      var ry=Y0+2.5*C;
      ctx.fillStyle='#8d8d8d';ctx.fillRect(X0,ry-4,4*C,8);
      line2(X0,ry,X0+4*C,ry,'#f4f4f4',1.5,[6,6]);
      for(k=0;k<2;k++){
        ctx.strokeStyle=k?'#6bc0f0':'#2a7fb8';ctx.lineWidth=k?5:8;ctx.beginPath();
        for(y=Y0;y<=Y0+4*C;y+=4){var rx=X0+2*C+Math.sin((y-Y0)/18+S.t*.8)*2;if(y===Y0)ctx.moveTo(rx,y);else ctx.lineTo(rx,y);}
        ctx.stroke();
      }
      ctx.fillStyle='#7a5a3a';ctx.fillRect(X0+2*C-9,ry-6,18,12);line2(X0+2*C-9,ry,X0+2*C+9,ry,'#f4f4f4',1.5);
      ctx.strokeStyle='#5a3a22';ctx.lineWidth=2.5;ctx.strokeRect(X0,Y0,4*C,4*C);
      /* the dots: one for each pretend person */
      var cs=S.cs;
      for(r=0;r<4;r++)for(c=0;c<4;c++){
        var list=DOTS[sq(r,c)],mine=cs&&cs.r===r&&cs.c===c,dc=S.col[sq(r,c)]==='dark'?'#fff1d6':'#5a3a22';
        for(k=0;k<list.length;k++){
          if(mine&&k<cs.k)dot(list[k][0],list[k][1],3.2,'#d9533c');
          else dot(list[k][0],list[k][1],2.2,dc);
        }
      }
      if(cs){ctx.strokeStyle='#f2a516';ctx.lineWidth=4;ctx.strokeRect(X0+cs.c*C+2,Y0+cs.r*C+2,C-4,C-4);}
      txt('Each square is 1 km wide.',8,288,17,'#46647f','left','700');
      txt('Pretend map, not to scale.',8,310,17,'#46647f','left','700');
      txt('Coloured: '+S.n+' of 16',8,332,17,'#17395c','left','800');
      /* the key card */
      var cnt={pale:0,middle:0,dark:0};
      for(i=0;i<16;i++)if(S.col[i])cnt[S.col[i]]++;
      panel(278,8,236,148,'#fffdf6','#cfe0ee');
      txt('KEY: people in 1 km²',290,31,17,'#17395c','left','800');
      for(i=0;i<3;i++){
        var by=40+i*36,bb=BAND[i],on=S.pick===bb;
        rr2(284,by,226,32,8);ctx.fillStyle=on?'#ffe9a8':'#f7f1e3';ctx.fill();ctx.strokeStyle=on?'#f2a516':'#d9ceb0';ctx.lineWidth=on?3:2;ctx.stroke();
        ctx.fillStyle=TILE[bb];ctx.fillRect(292,by+4,44,24);ctx.strokeStyle='#7a5a3a';ctx.lineWidth=2;ctx.strokeRect(292,by+4,44,24);
        txt(LAB[bb],344,by+22,17,'#17395c','left','700');
        txt('×'+cnt[bb],504,by+22,17,'#46647f','right','700');
      }
      /* what is in the chosen square */
      panel(278,164,236,104,'#fffdf6','#cfe0ee');
      if(!cs){txt('Tap a square to',290,198,17,'#46647f','left','700');txt('count its dots.',290,222,17,'#46647f','left','700');}
      else{
        var tt=terrainText(cs.r,cs.c);
        txt(tt[0],290,188,17,'#5a3a22','left','700');txt(tt[1],290,208,17,'#5a3a22','left','700');
        txt(cs.fin?(cs.N+' people'):(cs.k+'...'),290,240,26,'#17395c','left','800');
        txt(cs.fin?'in 1 km² (pretend)':'counting the dots',290,261,17,'#46647f','left','700');
      }
      /* a short message */
      panel(278,276,236,56,'#fffdf6','#cfe0ee');
      var m=S.msg;
      if(!m){m=S.n>=16?['All 16 coloured!','']:(S.pick?['Now tap a square.','']:['Tap a key colour,','then tap a square.']);}
      txt(m[0],290,299,17,'#17395c','left','700');
      if(m[1])txt(m[1],290,321,17,'#17395c','left','700');
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){var w=(E.last&&E.last.wrong)||0;return (E.pred==='river'?'You said beside the river and the road. Yes! Look at your finished map: the dark tiles sit on flat land, beside the river and the road.':'You said the hills. Hmm, let the map decide: the hill squares came out pale or middle, and the dark tiles sit beside the river and the road.')+(w?' A few tiles bounced back, and the key put them right.':'');}},
    {who:'narrator',say:'While you were colouring, Inaya pressed a pale tile on the busiest square of the wall map. Then she looked at the key card, and her face changed.'},
    {who:'inaya',face:'worry',say:'I thought dark looked empty, like night. So the busiest place got a pale tile! But on this key, dark means MANY people. Oh no.'},
    {who:'inaya',face:'cheer',say:'Ha! Score sheet: Inaya, one slip. The 4:15 has never admitted even one.'},
    {who:'ilyas',face:'smug',say:'A {{choropleth-map}} colours each area by a number, and a key says what each colour means. Here dark means many people. Another map might use dark for something else, so always read its key.'},
    {who:'ilyas',face:'happy',say:'The {{population}} of a place is the number of people who live there. At the 2023 count, Pakistan had about 240 million people. That is a very big population.'},
    {who:'ilyas',face:'think',say:'But crowded is a different idea. {{population-density}} is how many people live in each square kilometre, a square 1 km wide and 1 km long. Our squares are all 1 km², so each count of dots IS the density.'},
    {who:'taimur',face:'happy',say:'I counted the busiest square and got 61. Then I counted again and got 60. One dot was hiding!'},
    {who:'ilyas',face:'think',say:'Topi, a big district can hold many people in total and still be thinly spread. Crowded means many people in each square kilometre. All our squares are the same size, so the counts are a fair test.'},
    {who:'topi',face:'cheer',say:'Topi counts the people in each square, not how big the place is. Crest up. Hoop!'},
    {who:'ilyas',face:'happy',say:'Why are the dark squares beside the river and the road? Flat land is easy to farm and to build on. People need water every day. Roads bring shops, buses and jobs.'},
    {who:'ilyas',face:'think',say:'The steep, dry hills have few people. They are hard to farm, hard to find water on, and far from the road. Even so, a few people live there, so pale does not mean nobody.'},
    {who:'taimur',face:'cheer',say:'My snack map can be a choropleth map too! Dark for the jalebi district, pale for the carrot patch. I will write the key first!'}
  ],
  why:[
    {q:'But WHY do people crowd beside the river?',a:'Water is needed every day. The land by a river is flat and good for farms and homes, and roads and jobs gather there too.'},
    {q:'Does a pale square mean nobody lives there?',a:'No. On our key, pale means 0 to 9 people in each km². A pale square can still have a few people living in it.'},
    {q:'Do two dark squares have exactly the same number of people?',a:'Not exactly. Dark means 50 or more, so one dark square can hold more people than another dark square.'},
    {q:'Why are all the squares the same size?',a:'Same-size squares make a fair test. Then a bigger count really does mean more people in each km², so a more crowded place.'}
  ],
  turn:[
    {type:'teach',c:'dens-why',q:'Topi asks the children: “Why are some places crowded and others nearly empty?” What should they tell him?',
      opts:['Flat land, water, roads and jobs draw people',{t:'Steep, dry hills draw the most people',m:'dens-hills'},{t:'Rivers and roads make no difference',m:'dens-roads'}],a:0,
      hint:'Think about what sat beside the dark squares: a river and a road.',
      why:'Flat land is easy to farm and build on, water is needed every day, and roads and jobs bring people together. Steep, dry hills have few people.'},
    {type:'num',c:'dens-crowd',q:'On the district map you coloured, how many of the 16 squares are dark (50 or more people)?',a:3,unit:'squares',min:0,max:16,step:1,wrong:{'7':'dens-dark'},
      hint:'Dark squares are the busiest ones. Think of the flat squares beside the river and the road.',
      why:'Three squares hold 50 or more people, beside the river and the road. They get the dark tile, and dark means many people.'},
    {c:'dens-crowd',q:'What does “high population density” mean?',
      opts:['Many people live in each square km',{t:'A large total number of people live there',m:'dens-total'},{t:'The place covers a very large area',m:'dens-big'}],a:0,
      hint:'Density is about how tightly people are packed, square by square.',
      why:'Density is how many people live in each square kilometre. It is not the total, and it is not the size of the place. Our dots showed it.'},
    {c:'dens-crowd',q:'A square on the map holds 30 people. The key says pale 0 to 9, middle 10 to 49, dark 50 or more. Which tile does it get?',
      opts:['Middle: 30 is from 10 to 49',{t:'Pale, because 30 is under 50',m:'dens-two'},{t:'Dark, as dark means few people',m:'dens-dark'}],a:0,
      hint:'Find which range on the key card 30 falls into.',
      why:'30 is from 10 to 49, so the square gets the middle tile. Pale is for very few people and dark is for many.'},
    {type:'fill',c:'dens-crowd',q:'A map that colours each area by a number, and uses a key to explain the colours, is a ___.',
      bank:['choropleth map','population','symbol'],a:'choropleth map',uses:['choropleth-map'],
      hint:'Which word names a map coloured by amounts, like the tile map on the wall?',
      why:'A choropleth map shades each area by an amount, such as people in each square kilometre, and its key says what each shade means.'},
    {c:'dens-crowd',hard:true,type:'num',q:'Brain-buster: on the district map the busiest square holds 60 people and the emptiest holds 2. How many more people are in the busiest square?',a:58,unit:'people',min:0,max:100,step:1,
      hint:'Take the smaller number away from the bigger number.',
      why:'60 - 2 = 58. Both squares are 1 km², so the busiest square has 58 more people in each square kilometre.'},
    {c:'dens-crowd',transfer:true,q:'A small classroom and a big hall each have 30 children in them. Which room feels more crowded?',
      opts:['The small classroom: less room for each child',{t:'Both the same: each holds 30 children',m:'dens-total'},{t:'The big hall: a bigger room is busier',m:'dens-big'}],a:0,
      hint:'Think about how much space each child gets.',
      why:'The same number of children in less space is more crowded. That is density: people in each bit of space.'}
  ],
  more:[
    {c:'dens-crowd',q:'Pretend town P has 100 people spread over 10 km². Pretend village Q has 60 people in 2 km². Which is more crowded?',
      opts:[{t:'Town P: it has more people in total',m:'dens-total'},'Village Q: more people in each km²',{t:'Town P: it covers more land',m:'dens-big'}],a:1,
      hint:'Share the people out between the squares.',
      why:'Town P has 10 people in each km², but village Q has 30. So village Q is more crowded.'},
    {type:'num',c:'dens-crowd',q:'In a pretend place, 40 people are spread evenly over 4 squares. Each square is 1 km². What is the population density, in people per km²?',a:10,unit:'people',min:0,max:60,step:1,wrong:{'40':'dens-total'},
      hint:'Share the 40 people equally between the 4 squares.',
      why:'40 shared between 4 squares is 10. So 10 people live in each square kilometre.'},
    {c:'dens-why',q:'On a pretend map’s key, pale means few people. The map has a steep, dry ridge and a flat plain with a river and a road. Where will the pale squares most likely be?',
      opts:[{t:'On the flat plain by the river',m:'dens-hills'},{t:'Anywhere: land makes no difference',m:'dens-roads'},'Up on the steep, dry ridge'],a:2,
      hint:'Pale means few people. Where is life hardest?',
      why:'Steep, dry land is hard to farm and it is hard to find water there, so few people live on it.'},
    {c:'dens-why',q:'A new road is built across a flat pretend valley, and shops and jobs open beside it. What is likely to happen next?',
      opts:['More people come to live nearby',{t:'Nothing, as roads make no difference',m:'dens-roads'},{t:'People leave for the steep, dry hills',m:'dens-hills'}],a:0,
      hint:'Think about what draws people in.',
      why:'Roads, shops and jobs draw people in, and flat land is easy to build on.'}
  ],
  recall:[
    {c:'rock-three',q:'Which of these sentences about rocks is true?',
      opts:['Marble is changed by heat and squeezing',{t:'Marble is made by fire, just like granite',m:'rock-marble'},{t:'Rock salt is food, so it is not a rock',m:'rock-saltfood'},{t:'All rocks are made in just the same way',m:'rock-allsame'}],a:0,
      hint:'Rocks are made in three ways: by fire, by layers, or by squeezing and heating.',
      why:'Marble is limestone that heat and squeezing changed. Rock salt is a rock too, and rocks form in three different ways.'},
    {c:'forest-types',q:'Which sentence about Pakistan’s mangrove forests is right?',
      opts:['Their roots guard the coast',{t:'They grow on cold mountain tops',m:'forest-mangrove'},{t:'They give wood and nothing else',m:'forest-wood'}],a:0,
      hint:'Think of where the Indus river reaches the sea.',
      why:'Mangroves grow in salty water at the Indus delta. Their roots slow the waves and guard the coast, and fish shelter among them.'},
    {c:'grid-ref',q:'How do you name a grid square on a park map?',
      opts:['Read the lines at its bottom-left',{t:'Read the lines at its top-right',m:'grid-topright'},{t:'Count squares in from the edge',m:'grid-count'}],a:0,
      hint:'Think about which corner map-makers agreed to use.',
      why:'A grid square is named by the two lines that meet at its bottom-left corner: along first, then up. Counting from the edge can go wrong.'}
  ],
  gadget:{id:'colourKey',name:'Colour Key Card',line:'Pale, middle, dark: a card that tells you which tile each square gets. Taimur wants a snack-coloured one.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'So now we know: some places are crowded and some nearly empty. Flat land, water, roads and jobs draw people in.'},
    {who:'ilyas',face:'smug',say:'The tiles go on the wall map. The busiest square, with the dark tile, is Bara Shehr, our market town on the road.'},
    {who:'narrator',say:'Express has crawled onto the palest tile in the box and gone to sleep. A nearly empty place, now with one tortoise.'},
    {who:'narrator',fx:'thud',say:'Outside, Mehboob lifts the next crate down from Shehzadi. It rattles, as if it were full of hundreds of little paper squares.'},
    {who:'taimur',face:'wow',say:'Wait, wait, wait! Hundreds of squares? And Bara Shehr is the busiest square on the whole map? Let us go and see it!'}
  ],teaser:'Coming next: Why Towns Grow'}
});
})();
