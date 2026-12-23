/* Geography, World 1 "Maps", chapter 4 (room 1.4): Squares on the Map. 4-figure grid references, eastings first.
   Toy numbers (pretend Nuqta Sheet): lines 39 to 46 along the bottom, 20 to 27 up the side, so 7 x 7 squares (39..45, 20..26), 1 km each.
   Squares: junction 4021, old well 4023, Trig Hill pillar 4325, Round Hill 4424, mango orchard 4221, pond 4120 (Express sits here),
   canal footbridge 4020, school 3920, bus stop 3921, neem grove 3922. Topi reads corridor first: "43 along, 25 up: 4325".
   Muddled way: "25 up, 43 along: 2543... that square is not on this map!" (4021 -> 2140). ran() after 3 different squares incl. 4325. */
(function(){
PL.word({id:'grid-square',w:'grid square',say:'grid skwair',room:'1.4',
  mean:'One of the equal squares a map is cut into by its grid lines. On the Nuqta Sheet, each grid square is 1 km wide.',
  ex:'The mango orchard fills one grid square on the wall map.',
  root:'A grid is a set of crossing lines, like the bars of a cooking grill.',
  ur:'گرڈ کا خانہ',
  formal:'A grid square is one of the squares formed where the horizontal and vertical grid lines of a map cross.'});
PL.word({id:'grid-reference',w:'grid reference',say:'grid REF-er-ens',room:'1.4',
  mean:'A short number that names one grid square. Four figures give the numbers of the square\u2019s bottom-left corner lines: along first, then up.',
  ex:'The grid reference of the school is 3920.',
  root:'To refer to something is to point at it, so a reference points at one square.',
  ur:'گرڈ حوالہ',
  formal:'A four-figure grid reference identifies a grid square by the easting and then the northing of its south-west corner.'});
PL.word({id:'easting',w:'easting',say:'EE-sting',room:'1.4',
  mean:'The number of a line that runs up the map, read along the bottom. It says how far east the square is, and it comes first.',
  ex:'In 4325, the easting is 43.',
  root:'From east, because the numbers grow as you go east.',
  ur:'مشرقی نمبر',
  formal:'An easting is the number of a vertical grid line, giving the distance east; it is written first in a grid reference.'});
PL.word({id:'northing',w:'northing',say:'NOR-thing',room:'1.4',
  mean:'The number of a line that runs across the map, read up the side. It says how far north the square is, and it comes second.',
  ex:'In 4325, the northing is 25.',
  root:'From north, because the numbers grow as you go north.',
  ur:'شمالی نمبر',
  formal:'A northing is the number of a horizontal grid line, giving the distance north; it is written second in a grid reference.'});

NEXT.concept({id:'grid-ref',name:'A four-figure grid reference names one square',world:'g1',room:'1.4',
  sum:'A four-figure grid reference names one whole grid square. You read the two lines that meet at its bottom-left corner. The pillar is in square 4325, which is a whole square, not one exact dot.',
  dinner:'A map square has its bottom-left corner at line 12 along and line 34 up. What is its reference? Which corner did you use?',
  home:'Draw a grid on a page of squared paper and number the lines. Hide a coin in one square and give its four-figure reference for someone else to find.'});
NEXT.concept({id:'grid-order',name:'Eastings first, then northings',world:'g1',room:'1.4',
  sum:'A grid reference goes along the bottom first (the easting), then up the side (the northing). Along the corridor, then up the stairs.',
  dinner:'Which number comes first in a grid reference, the one along the bottom or the one up the side? How do you remember?',
  home:'Make up your own saying for remembering "along first, then up" and use it to read three squares on any map with a grid.'});

NEXT.misc({id:'grid-swap',c:'grid-order',
  kid:'Along the bottom comes first, then up the side. If you go up the stairs before the corridor, you get a number that is not on the map. 2543 is not a square here, but 4325 is.',
  parent:'Children write the northing before the easting.',
  talk:'Ask: which number do you read first, the one along the bottom or the one up the side?'});
NEXT.misc({id:'grid-topright',c:'grid-ref',
  kid:'A square is named by the lines at its bottom-left corner, not its top or right edge. The well\u2019s square is 4023, not 4124.',
  parent:'Children read the reference from the top or right line of the square.',
  talk:'Ask: which corner of the square do we use? Point to the two lines that meet there.'});
NEXT.misc({id:'grid-count',c:'grid-ref',
  kid:'Do not count squares in from the edge. Read the numbers on the grid lines instead. The pillar is not "the fifth square": it is square 4325.',
  parent:'Children count squares from the edge instead of reading the line numbers.',
  talk:'Ask: the lines are numbered 39, 40, 41 and so on. Why read those numbers instead of counting squares?'});
NEXT.misc({id:'grid-point',c:'grid-ref',
  kid:'A four-figure reference names a whole square, 1 km wide on this sheet, not one exact dot. The pillar is somewhere inside square 4325.',
  parent:'Children think a four-figure reference marks one exact point.',
  talk:'Ask: if a square is 1 km wide, can a four-figure reference tell you exactly where inside it a thing is?'});
NEXT.misc({id:'grid-oneline',c:'grid-ref',
  kid:'One line number is not enough. You need two: one along the bottom and one up the side. Together they name one square.',
  parent:'Children use only one line number, or match only one of the two numbers.',
  talk:'Ask: if I only tell you "40", how many squares could I mean? What else do you need?'});
NEXT.misc({id:'grid-add',c:'grid-ref',
  kid:'The two numbers do not add. You write them side by side. Along 3 and up 2 is written 32, not 5.',
  parent:'Children add the easting and the northing instead of writing them side by side.',
  talk:'Ask: if a square is 3 along and 2 up, do we write 5, or 3 and 2 next to each other?'});

NEXT.episode({
  id:'g1-grid',title:'Squares on the Map',world:'g1',room:'1.4',age:'8+',scene:'mapRoom',
  concepts:['grid-ref','grid-order'],words:['grid-square','grid-reference','easting','northing'],
  hook:[
    {who:'ilyas',face:'happy',say:'Four figures, 4325. Numbers like that name a square. Look at the wall map: lines cut it into little squares, and every line has a number.'},
    {who:'taimur',face:'wow',say:'Ilyas Sahib, is that why the biscuit tin says "square 4021, top shelf"? I thought it was a secret biscuit code!'},
    {who:'ilyas',face:'smug',say:'Hmm. Square 4021 is the one the junction stands in. So yes. The biscuits live on the platform, top shelf.'},
    {who:'topi',face:'smug',say:'Topi counts the squares. The pillar is in the fifth square. Hoop!'},
    {who:'inaya',face:'smug',say:'Easy. I read the side, then the bottom. The pillar is in square 2543.'},
    {who:'inaya',face:'think',say:'Score sheet: the 4:15 was 45 minutes late today. Now a riddle. One number from the side, one from below. Put them in order, and the square will show.'}
  ],
  predict:{q:'To name a grid square, which number comes first?',c:'grid-order',truth:'along',opts:[
    {k:'along',label:'The one along the bottom',icon:'<svg viewBox="0 0 100 100"><path d="M14 64 H80" stroke="#17395c" stroke-width="7" stroke-linecap="round"/><path d="M68 50 L86 64 L68 78Z" fill="#17395c"/></svg>'},
    {k:'up',label:'The one up the side',icon:'<svg viewBox="0 0 100 100"><path d="M36 86 V20" stroke="#17395c" stroke-width="7" stroke-linecap="round"/><path d="M22 32 L36 14 L50 32Z" fill="#17395c"/></svg>',m:'grid-swap'}]},
  toyTip:'Tap a square, or use Along and Up and press Read it aloud. Topi reads the number. Then try Topi\u2019s muddled way.',
  toy:function(api){
    var S=api.state;
    var X0=56,Y0=12,C=36;
    var PLC={
      '4021':{n:['Junction'],s:'junction'},'4023':{n:['Old well'],s:'well'},'4325':{n:['Trig Hill','(survey pillar)'],s:'pillar'},
      '4424':{n:['Round Hill'],s:'hill'},'4221':{n:['Mango orchard'],s:'orchard'},'4120':{n:['Pond','Express sits here'],s:'pond'},
      '4020':{n:['Canal footbridge'],s:'bridge'},'3920':{n:['School'],s:'school'},'3921':{n:['Bus stop'],s:'bus'},'3922':{n:['Neem grove'],s:'neem'}};
    var BLUE='#3f87c9',RED='#d9533c';
    S.e=43;S.n=25;S.musd=false;S.rd=null;S.seen={};S.cnt=0;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function xL(e){return X0+C*(e-39);}
    function yL(n){return Y0+C*(27-n);}
    function startRead(){S.rd={e:S.e,n:S.n,musd:S.musd,t:0,s:0,fin:false};snd('tap');}
    api.stepper('Along',1,7,5,function(v){S.e=38+v;S.rd=null;});
    api.stepper('Up',1,7,6,function(v){S.n=19+v;S.rd=null;});
    api.button('Read it aloud \u25B6',function(){startRead();},'go big');
    api.toggle('Topi\u2019s muddled way',function(on){S.musd=on;startRead();});
    api.onPointer({down:function(x,y){
      var c=Math.floor((x-X0)/C),r=Math.floor((y-Y0)/C);
      if(c<0||c>6||r<0||r>6)return;
      S.e=39+c;S.n=26-r;startRead();
    }});
    api.onTick(function(dt){
      var R=S.rd;if(!R||R.fin)return;
      R.t+=dt;
      var st=R.t>=1.7?3:(R.t>=1.1?2:(R.t>=.5?1:0));
      if(st>R.s){R.s=st;snd('pop');}
      if(st===3){
        R.fin=true;
        var code=''+R.e+R.n;
        if(R.musd){
          api.say('"'+R.n+' up, '+R.e+' along: '+R.n+R.e+'... that square is not on this map! Hoop!"','topi');
        }else{
          api.say('"'+R.e+' along, '+R.n+' up: '+code+'. Hoop!"','topi');
          if(!S.seen[code]){S.seen[code]=1;S.cnt++;}
          if(S.cnt>=3&&S.seen['4325'])api.ran({sq:code,n:S.cnt});
        }
      }
    });
    function sym(s,x,y){
      if(s==='junction'){ctx.fillStyle='#d9533c';ctx.fillRect(x-8,y-8,16,16);ctx.strokeStyle='#7a2a1c';ctx.lineWidth=2;ctx.strokeRect(x-8,y-8,16,16);}
      else if(s==='well')circ(x,y,9,'#6bb0d8','#2b1d16',2);
      else if(s==='pillar'){ctx.fillStyle='#fff';ctx.strokeStyle='#2b1d16';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y-11);ctx.lineTo(x+10,y+8);ctx.lineTo(x-10,y+8);ctx.closePath();ctx.fill();ctx.stroke();dot(x,y+2,2.5,'#2b1d16');}
      else if(s==='hill'){ctx.fillStyle='#c9a46a';ctx.beginPath();ctx.ellipse(x,y+8,14,14,0,Math.PI,0);ctx.fill();ctx.fillStyle='#a8844a';ctx.fillRect(x-14,y+8,28,3);}
      else if(s==='orchard'){circ(x-6,y+3,7,'#5fa84f');circ(x+5,y-4,7,'#4e9440');circ(x+6,y+7,6,'#5fa84f');}
      else if(s==='pond'){ctx.fillStyle='#8fc3e8';ctx.beginPath();ctx.ellipse(x,y+4,15,10,0,0,7);ctx.fill();ctx.fillStyle='#7a8450';ctx.beginPath();ctx.ellipse(x+2,y+3,7,5,0,Math.PI,0);ctx.fill();}
      else if(s==='bridge'){line2(x-14,y+4,x+14,y+4,'#8fc3e8',8);line2(x-8,y-9,x-8,y+14,'#6b4426',3);line2(x+8,y-9,x+8,y+14,'#6b4426',3);}
      else if(s==='school'){ctx.fillStyle='#2b1d16';ctx.fillRect(x-8,y-4,16,14);line2(x-8,y-4,x-8,y-14,'#2b1d16',2);ctx.fillStyle='#d9533c';ctx.fillRect(x-8,y-14,9,6);}
      else if(s==='bus'){line2(x,y-10,x,y+12,'#555',3);ctx.fillStyle='#f2b134';ctx.fillRect(x-9,y-10,18,10);}
      else if(s==='neem'){circ(x-6,y+3,7,'#3f7f3a');circ(x+5,y-3,8,'#3f7f3a');circ(x+3,y+7,6,'#4e9440');}
    }
    api.onDraw(function(){
      var R=S.rd,st=R?R.s:0,i,j,e=S.e,n=S.n,code=''+e+n,P=PLC[code];
      ctx.fillStyle='#fbf3dc';ctx.fillRect(0,0,520,340);
      /* the wall map */
      ctx.fillStyle='#f3e6c0';ctx.fillRect(X0,Y0,7*C,7*C);
      ctx.fillStyle='rgba(255,207,74,.6)';ctx.fillRect(xL(e),yL(n+1),C,C);
      ctx.strokeStyle='#b79a6a';ctx.lineWidth=1.5;
      for(i=0;i<8;i++){line2(X0+i*C,Y0,X0+i*C,Y0+7*C,'#b79a6a',1.5);line2(X0,Y0+i*C,X0+7*C,Y0+i*C,'#b79a6a',1.5);}
      ctx.strokeStyle='#5a3a22';ctx.lineWidth=2.5;ctx.strokeRect(X0,Y0,7*C,7*C);
      Object.keys(PLC).forEach(function(k){var ce=+k.slice(0,2),cn=+k.slice(2);sym(PLC[k].s,xL(ce)+C/2,yL(cn+1)+C/2);});
      /* line numbers */
      for(i=0;i<8;i++){txt(String(39+i),xL(39+i),Y0+7*C+24,17,'#3a2a1a','center','700');txt(String(20+i),X0-9,yL(20+i)+6,17,'#3a2a1a','right','700');}
      txt('along the bottom',X0+3.5*C,Y0+7*C+52,17,'#46647f','center','700');
      ctx.save();ctx.translate(14,Y0+3.5*C);ctx.rotate(-Math.PI/2);txt('up the side',0,0,17,'#46647f','center','700');ctx.restore();
      /* the corner and the lines Topi reads */
      var bx=xL(e),by=yL(n);
      var first=R?(R.musd?'n':'e'):null,second=R?(R.musd?'e':'n'):null;
      function showE(){line2(bx,by,bx,Y0+7*C,BLUE,4,[6,4]);circ(bx,Y0+7*C+18,15,null,BLUE,3);}
      function showN(){line2(bx,by,X0,by,RED,4,[6,4]);circ(X0-20,by,15,null,RED,3);}
      if(R&&st>=1){if(first==='e')showE();else showN();}
      if(R&&st>=2){if(second==='e')showE();else showN();}
      circ(bx,by,6,'#d9533c','#fff',2);
      /* Topi's panel */
      panel(322,12,188,252,'rgba(255,253,246,.95)','#b79a6a');
      txt('Topi reads:',334,38,18,'#5a3a22');
      if(!R){
        txt('Tap a square, or',334,76,18,'#46647f');txt('press Read it',334,100,18,'#46647f');txt('aloud.',334,124,18,'#46647f');
      }else{
        var a=R.musd?(R.n+' up'):(R.e+' along'),b=R.musd?(R.e+' along'):(R.n+' up');
        var ca=R.musd?RED:BLUE,cb=R.musd?BLUE:RED;
        if(st>=1)txt(a,334,78,24,ca);
        if(st>=2)txt(b,334,110,24,cb);
        if(st>=3){
          if(R.musd){txt(R.n+''+R.e+'?',334,152,32,'#17395c');txt('Not on this',334,180,18,RED);txt('map!',334,202,18,RED);}
          else txt('Square '+code,334,152,26,'#17395c');
        }
      }
      txt('In this square:',334,222,17,'#5a3a22','left','700');
      if(P){txt(P.n[0],334,244,18,'#17395c');if(P.n[1])txt(P.n[1],334,262,17,'#46647f','left','700');}
      else txt('just fields',334,244,18,'#46647f');
      txt('pretend sketch, not to scale',512,332,17,'#5a3a22','right','700');
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){return E.pred==='along'?'You said along. Right: Topi read the number along the bottom first.':'You said up. Hmm, watch Topi again. He read the number along the bottom first. That is the rule.';}},
    {who:'ilyas',face:'think',say:'Think of a building. You walk along the corridor first, then climb the stairs. A square\u2019s number goes the same way: along first, then up.'},
    {who:'inaya',face:'happy',say:'Ha! I said the pillar was 2543. I went up the stairs before the corridor! No wonder there was no such square.'},
    {who:'ilyas',face:'happy',say:'Each box on this wall map is a {{grid-square}}. Its name is a {{grid-reference}}, four figures long.'},
    {who:'ilyas',face:'think',say:'The first two figures are the {{easting}}: a line number read along the bottom. The last two are the {{northing}}: a line number read up the side.'},
    {who:'ilyas',face:'smug',say:'Which two lines? The two that meet at the square\u2019s bottom-left corner. For the pillar that is 43 along and 25 up, so it sits in square 4325.'},
    {who:'topi',face:'worry',say:'Topi counted squares from the edge. Topi reads the line numbers now. Hoop!'},
    {who:'taimur',face:'cheer',say:'Then I name the junction\u2019s square Jalebi Junction. It has the biscuits AND the jalebis!'},
    {who:'inaya',face:'happy',say:'I go along the corridor, then up the stairs, to give a grid square\u2019s number. No more slips for me.'}
  ],
  why:[
    {q:'But WHY the bottom-left corner?',a:'Every square has four corners, so map-makers agreed on one. With the same corner every time, everybody gets the same number.'},
    {q:'Does 4325 show one exact spot?',a:'No. It names a whole square, 1 km wide on this sheet. The pillar is somewhere inside that square.'},
    {q:'The bottom numbers reach 46, but the last square is 45. Why?',a:'A square sits between two lines. The last line, 46, is just the right-hand edge of square 45.'}
  ],
  turn:[
    {type:'teach',c:'grid-order',q:'Topi asks the children: "How do I give a grid square\u2019s number?" What should they tell him?',
      opts:['Read along the bottom first, then up the side',{t:'Read up the side first, then along the bottom',m:'grid-swap'},{t:'Count the squares in from the edge of the map',m:'grid-count'}],a:0,
      hint:'Corridor first, then stairs.',
      why:'Go along the corridor first, then up the stairs: the easting first, then the northing. Read the line numbers, do not count squares.'},
    {type:'fill',c:'grid-ref',q:'The old well is in the square 2 km north of the junction\u2019s square, 4021. Its grid reference is ___.',
      bank:['4023',{t:'2340',m:'grid-swap'},{t:'4124',m:'grid-topright'},{t:'40',m:'grid-oneline'}],a:'4023',
      hint:'Going north changes the up number, not the along number.',
      why:'Two squares north keeps the easting at 40 and takes the northing from 21 to 23. The well is in 4023.'},
    {c:'grid-ref',q:'Which place lies in grid square 3920?',
      opts:['The school',{t:'The junction',m:'grid-topright'},{t:'The bus stop',m:'grid-oneline'}],a:0,
      hint:'Find 39 along the bottom, then 20 up the side.',
      why:'39 along and 20 up is the bottom-left corner of the school\u2019s square. The bus stop shares only the 39.'},
    {c:'grid-ref',q:'What does the grid reference 4021 show on the Nuqta Sheet?',
      opts:['The whole of one square',{t:'One exact dot in the square',m:'grid-point'},{t:'The line numbered 40 only',m:'grid-oneline'}],a:0,
      hint:'How wide is a square on this sheet?',
      why:'A four-figure reference names a whole square, 1 km wide here. It does not mark one exact dot.'},
    {type:'order',c:'grid-order',q:'Put the steps for giving a grid reference in order.',
      items:['Find the square\u2019s bottom-left corner','Read the easting along the bottom','Read the northing up the side','Write the easting first, then the northing'],
      why:'Corner first, then the easting along the bottom, then the northing up the side. Write them together, easting first.'},
    {c:'grid-order',hard:true,q:'Split each square into 10 small steps. The pillar\u2019s exact spot is 432 along and 253 up. What is its six-figure grid reference?',
      opts:['432253',{t:'253432',m:'grid-swap'},{t:'432 + 253 = 685',m:'grid-add'}],a:0,
      hint:'Easting first, then northing, side by side.',
      why:'Six figures still go along first, then up: easting 432, then northing 253, written side by side.'},
    {c:'grid-ref',transfer:true,q:'A car park plan has lines 1 to 5 along the bottom and 1 to 4 up the side. A red car stands in the square whose bottom-left corner is at 3 along and 2 up. Its reference is...',
      opts:['32 (along first)',{t:'23 (up first)',m:'grid-swap'},{t:'5 (3 + 2)',m:'grid-add'}],a:0,
      hint:'Along first, then up. Write them side by side.',
      why:'Along 3, then up 2, written side by side: 32. You do not add them.'}
  ],
  more:[
    {c:'grid-ref',q:'A square lies between lines 12 and 13 along the bottom, and lines 30 and 31 up the side. What is it called?',
      opts:[{t:'Square 1331',m:'grid-topright'},{t:'Square 42',m:'grid-add'},'Square 1230'],a:2,
      why:'Use the lines at the bottom-left corner: 12 along and 30 up, written side by side.'},
    {c:'grid-ref',q:'Two stalls stand far apart, but both are inside grid square 1507. What four-figure references do they have?',
      opts:['Both have the same one, 1507',{t:'Each differs, as 1507 is one dot',m:'grid-point'},{t:'One is 1507, the other is 1608',m:'grid-topright'}],a:0,
      why:'A four-figure reference names a whole square, so everything inside it shares it.'},
    {c:'grid-order',q:'In the grid reference 0724, which figures do you read along the bottom?',
      opts:[{t:'The 24, which is the last pair',m:'grid-swap'},'The 07, which is the first pair','The 72, which is the middle pair'],a:1,
      why:'The easting comes first. It is the first two figures, 07.'},
    {c:'grid-order',q:'A square has its bottom-left corner where easting line 18 meets northing line 56. What is its reference?',
      opts:[{t:'It is 5618',m:'grid-swap'},'It is 8165','It is 1856'],a:2,
      why:'Write the easting first and then the northing: 18, then 56.'}
  ],
  recall:[
    {type:'fill',c:'dir-eight',q:'On a park map, the swings are down and to the right of the gate. North is up. The swings are to the ___ of the gate.',
      bank:['south-east',{t:'east-south',m:'dir-order'},{t:'south-west',m:'dir-swap'}],a:'south-east',
      hint:'Down is south, and right is east. Which name starts with north or south?',why:'Down is south and right is east, so the swings are south-east. In-between names start with north or south.'},
    {type:'num',c:'scale-bar',q:'On Saad\u2019s town map, 1 mark = 3 km. His string covers 4 marks. How far is it really?',a:12,unit:'km',min:0,max:40,step:1,wrong:{'7':'scale-add','4':'scale-same'},
      hint:'Each mark stands for 3 km. Multiply.',why:'4 marks \u00d7 3 km = 12 km.'},
    {c:'plan-key',q:'Mira\u2019s plan uses a red square for the cafe. Another map uses a red square for a bus stop. Why?',
      opts:['Each map has its own key for its symbols',{t:'All maps share symbols, so one is a mistake',m:'plan-allsame'},{t:'You should guess from the colour alone',m:'plan-guess'}],a:0,
      hint:'Where does each map explain its symbols?',why:'Every map has its own key, so the same shape can mean different things on different maps.'}
  ],
  gadget:{id:'gridGlass',name:'Grid Glass',line:'Along first, then up. Read the bottom-left corner and the square tells you its name.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'Square 4325 holds Trig Hill, with the pillar on top. Round Hill is in a different square. So clue four points at Trig Hill.'},
    {who:'narrator',fx:'thud',say:'Express has crawled onto the pond square, 4120. He sits down and will not move. A reed is stuck on his shell.'},
    {who:'taimur',face:'worry',say:'But 33\u00B0 N? It is freezing today, not 33 degrees!'}
  ],teaser:'Coming next: Lines Around the World'}
});
})();
