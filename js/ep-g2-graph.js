/* World 2, chapter 4: Reading a Climate Graph (toy: canvas, 10+, one subtract). Case: The Case of the Dizzy Weather Vane, suspect 4: Sitara's mixed-up graph (ruled out).
   Data (real long-term averages, about, rounded; PLACES below is the single source for the toy, the story and the questions):
   Karachi temp 19..31 (range 12), rain year 200; Lahore 13..34 (range 21), year 630, July 190; Quetta 5..29 (range 24), year 250, wettest Jan/Feb 50;
   Murree 3..22 (range 19), year 1,700, July 330. */
(function(){
var MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
var MI=['J','F','M','A','M','J','J','A','S','O','N','D'];
var PLACES=[
  {n:'Karachi',kind:'coast',t:[19,21,25,28,30,31,30,29,29,28,24,20],r:[5,5,5,0,0,15,70,60,20,5,5,10]},
  {n:'Lahore',kind:'lowland plain',t:[13,16,21,27,32,34,32,31,30,26,19,14],r:[20,30,25,20,20,60,190,180,60,10,5,10]},
  {n:'Quetta',kind:'dry upland',t:[5,7,13,18,23,27,29,28,23,17,11,7],r:[50,50,45,20,10,5,15,10,0,5,10,30]},
  {n:'Murree',kind:'highland',t:[3,4,9,14,19,22,21,20,18,14,9,5],r:[100,120,150,110,80,130,330,320,170,80,50,60]}
];
PLACES.forEach(function(P){var hi=0,lo=0,s=0;P.t.forEach(function(v,i){if(v>P.t[hi])hi=i;if(v<P.t[lo])lo=i;});P.r.forEach(function(v){s+=v;});P.hi=hi;P.lo=lo;P.year=s;P.range=P.t[hi]-P.t[lo];});

PL.word({id:'climate-graph',w:'climate graph',say:'KLY-mit graf',room:'2.4',mean:'A picture for one place. Blue bars show how much rain falls in each month, and a red line shows the temperature in each month.',ex:'The climate graph for Lahore has two very tall bars, in July and August.',root:'Graph comes from a Greek word meaning to draw or write.',ur:'آب و ہوا کا گراف',formal:'A climate graph combines a bar chart of monthly rainfall with a line graph of monthly temperature.'});
PL.word({id:'temperature-range',w:'temperature range',say:'TEM-pruh-chur raynj',room:'2.4',mean:'How far apart a place\u2019s hottest and coldest months are. You find it by taking the coldest month\u2019s temperature away from the hottest month\u2019s.',ex:'A place with a big temperature range has a hot summer and a cold winter.',root:'Here range means the stretch from the lowest to the highest.',ur:'درجۂ حرارت کا فرق',formal:'The annual temperature range is the difference between the highest and the lowest monthly mean temperatures.'});

NEXT.concept({id:'cgraph-read',name:'Rain bars and a temperature line',world:'g2',room:'2.4',sum:'A climate graph shows rain as blue bars, in millimetres (mm). It shows temperature as a red line, in degrees Celsius (\u00B0C), month by month. Each bar is one month: the tallest bar is not the rain of the whole year.',dinner:'On a climate graph, do you read the bars or the line to see how hot July is? And which to see how wet it is?',home:'Look up a town\u2019s rain and temperature for each month with a grown-up. Draw a bar for each month\u2019s rain, then add a line for the temperature.'});
NEXT.concept({id:'cgraph-range',name:'Temperature range',world:'g2',room:'2.4',sum:'The temperature range of a place is its hottest month minus its coldest month. You take away: you do not add, and you do not stop at the hottest month.',dinner:'If July is 34 degrees and January is 13 degrees, how far apart are they?',home:'Find the hottest and coldest daily readings in a week of your own weather notes. Take the smaller away from the bigger.'});

NEXT.misc({id:'cgraph-swap',c:'cgraph-read',kid:'Lots of people read the bars as temperature. The bars show rain, in millimetres. The red line shows temperature, in degrees. A bar of 330 is 330 millimetres of rain, not 330 degrees!',parent:'Children often mix up which part of a climate graph shows rain and which shows temperature.',talk:'Ask: which part of the graph would you read to find how hot July is?'});
NEXT.misc({id:'cgraph-total',c:'cgraph-read',kid:'The tallest bar is only one month, the wettest one. The rain for the whole year is all twelve bars added up.',parent:'Children often take the tallest bar as the total for the year.',talk:'Ask: how many bars would you add up to find the rain for one whole year?'});
NEXT.misc({id:'cgraph-add',c:'cgraph-range',kid:'To find the range, take the coldest month away from the hottest. Adding them gives a big number that is not the range.',parent:'Children often add two readings instead of finding the gap between them.',talk:'Ask: if the hottest month is 34 and the coldest is 13, can the range be bigger than 34?'});
NEXT.misc({id:'cgraph-hot',c:'cgraph-range',kid:'The range is not the hottest month on its own. It is how far the hottest month is above the coldest month.',parent:'Children often give the hottest temperature as the range.',talk:'Ask: what does the range tell you that the hottest month alone does not?'});
NEXT.misc({id:'cgraph-line',c:'cgraph-read',kid:'The red line shows temperature, not rain. To read the rain, use the blue bars and the left-hand scale.',parent:'Children sometimes read the temperature line as if it showed rain.',talk:'Ask: which scale goes with the bars, the left one or the right one?'});
NEXT.misc({id:'cgraph-summer',c:'cgraph-read',kid:'Not every place is wettest in summer. Quetta\u2019s tallest bars are in winter. Read each place\u2019s own bars before you decide.',parent:'Children often assume every place gets its rain in the same season.',talk:'Ask: is the rainiest season where we live the same as in the mountains?'});

NEXT.episode({
  id:'g2-graph',title:'Reading a Climate Graph',world:'g2',room:'2.4',age:'10+',
  scene:'weatherYard',guest:'sitara',
  concepts:['cgraph-read','cgraph-range'],words:['climate-graph','temperature-range'],
  hook:[
    {who:'narrator',say:'Sitara marches into the weather yard with a big chart under her arm. Blue bars stand along the bottom, and a red line wiggles above them.'},
    {who:'sitara',face:'worry',say:'This is my graph for Murree. It says 330 right there, on the tallest bar! So why did my listeners laugh at "330 degrees"?'},
    {who:'inaya',face:'smug',say:'And the crowd goes quiet, folks. At 330 degrees you would need a very, very large fridge.'},
    {who:'taimur',face:'think',say:'Wait, wait, wait! What is the red wiggly line for? And why is one bar so tall? Is it a blue sandcastle?'},
    {who:'topi',face:'smug',say:'The tallest bar is all the rain of the year. Hoop!'},
    {who:'ilyas',face:'think',say:'Hmm, let the graph decide. One picture can hold two kinds of facts at once. This card has four places. Karachi is on the coast, Lahore on low flat land, Quetta on high dry land and Murree in the hills.'}
  ],
  predict:{q:'On a climate graph, what do the blue bars show?',c:'cgraph-read',truth:'rain',opts:[
    {k:'rain',label:'The rain in each month',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="52" width="14" height="36" fill="#4a9ad8"/><rect x="34" y="34" width="14" height="54" fill="#4a9ad8"/><rect x="54" y="62" width="14" height="26" fill="#4a9ad8"/><rect x="74" y="44" width="14" height="44" fill="#4a9ad8"/><path d="M20 12q-5 8 0 11q5-3 0-11ZM50 8q-5 8 0 11q5-3 0-11ZM80 12q-5 8 0 11q5-3 0-11Z" fill="#2f6fb0"/></svg>'},
    {k:'temp',label:'The temperature in each month',icon:'<svg viewBox="0 0 100 100"><rect x="40" y="10" width="20" height="60" rx="10" fill="#fff" stroke="#46647f" stroke-width="4"/><rect x="46" y="30" width="8" height="40" fill="#e2574c"/><circle cx="50" cy="76" r="14" fill="#e2574c" stroke="#46647f" stroke-width="4"/></svg>',m:'cgraph-swap'}]},
  toyTip:'Press + to change the place. Drag along the graph to read one month. Then tap the hottest red dot and the coldest red dot. The numbers are real ones, rounded to easy numbers. Murree\u2019s are the least certain.',
  toy:function(api){
    var S=api.state;
    var X0=56,X1=462,Y0=68,Y1=248,CW=(X1-X0)/12,RMAX=350,TMAX=40;
    S.place=1;S.mon=6;S.hot=false;S.cold=false;S.auto=false;S.at=0;S.rdone={};S.sent=false;S.drag=false;S.mv=false;S.msg='';S.mt=0;S.t=0;
    function cur(){return PLACES[S.place];}
    function cx(i){return X0+(i+.5)*CW;}
    function ry(v){return Y1-v/RMAX*(Y1-Y0);}
    function ty(v){return Y1-v/TMAX*(Y1-Y0);}
    function nDone(){return Object.keys(S.rdone).length;}
    function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');}
    function monAt(x){return clamp(Math.floor((x-X0)/CW),0,11);}
    function inChart(x,y){return x>=X0-10&&x<=X1+10&&y>=Y0-16&&y<=Y1+36;}
    function say(m){S.msg=m;S.mt=2.5;}
    function reset(){S.hot=false;S.cold=false;S.auto=false;S.at=0;S.mon=6;S.msg='';S.mt=0;}
    function mark(which){
      var P=cur();
      if(which==='hot'){if(S.hot)return;S.hot=true;S.mon=P.hi;}else{if(S.cold)return;S.cold=true;S.mon=P.lo;}
      if(window.SFX&&SFX.pop)SFX.pop();
      if(S.hot&&S.cold){
        S.rdone[S.place]=true;
        if(nDone()>=2&&!S.sent){S.sent=true;if(window.SFX&&SFX.tada)SFX.tada();api.ran({place:P.n,range:P.range,hot:P.t[P.hi],cold:P.t[P.lo],places:nDone()});api.say('Two places done. The range is the hottest month minus the coldest month.');}
        else api.say(P.n+': '+P.t[P.hi]+' - '+P.t[P.lo]+' = '+P.range+' \u00B0C. Try another place!');
      }
    }
    api.stepper('Place',1,4,2,function(v){S.place=v-1;reset();});
    api.button('Show me \u25B6',function(){if(S.hot&&S.cold)reset();S.auto=true;S.at=0;},'go big');
    api.button('Start again',function(){reset();});
    api.onPointer({
      down:function(x,y){if(S.auto||!inChart(x,y))return;S.drag=true;S.dx=x;S.dy=y;S.mv=false;S.mon=monAt(x);},
      move:function(x,y){if(!S.drag)return;if(Math.hypot(x-S.dx,y-S.dy)>7)S.mv=true;if(inChart(x,y))S.mon=monAt(x);},
      up:function(x,y){
        if(!S.drag)return;S.drag=false;if(S.mv)return;
        var P=cur(),m=monAt(x);
        if(Math.abs(y-ty(P.t[m]))>26)return;
        if(m===P.hi){if(!S.hot)mark('hot');}
        else if(m===P.lo){if(!S.cold)mark('cold');}
        else{if(window.SFX&&SFX.almost)SFX.almost();say('Not that one. Look again!');}
      }
    });
    api.onTick(function(dt){
      S.t+=dt;
      if(S.mt>0){S.mt-=dt;if(S.mt<=0)S.msg='';}
      if(S.auto){S.at+=dt;if(S.at>.6&&!S.hot)mark('hot');if(S.at>1.5&&!S.cold)mark('cold');if(S.at>1.6)S.auto=false;}
    });
    function tag(s,x,y,col){ctx.font='800 17px Quicksand, sans-serif';ctx.textAlign='center';ctx.lineWidth=5;ctx.lineJoin='round';ctx.strokeStyle='rgba(255,253,246,.95)';ctx.strokeText(s,x,y);ctx.fillStyle=col;ctx.fillText(s,x,y);ctx.textAlign='left';}
    api.onDraw(function(){
      var P=cur(),i,x,y,v,both=S.hot&&S.cold;
      ctx.fillStyle='#fbf3dc';ctx.fillRect(0,0,520,340);
      txt(P.n+' ('+P.kind+')',12,28,20,'#17395c','left','800');
      txt('Year: about '+fmt(P.year)+' mm',508,28,17,'#2f6fb0','right','800');
      txt('Rain (mm)',12,58,17,'#2f6fb0','left','800');txt('about, rounded',260,58,17,'#46647f','center','700');txt('Temp (\u00B0C)',508,58,17,'#c0392b','right','800');
      /* the chart */
      ctx.fillStyle='#fffdf6';ctx.fillRect(X0,Y0-6,X1-X0,Y1-Y0+6);
      [100,200,300].forEach(function(g){var gy=ry(g);line2(X0,gy,X1,gy,'#e3dbc2',1.5);txt(String(g),X0-8,gy+6,17,'#2f6fb0','right','700');});
      txt('0',X0-8,Y1+6,17,'#2f6fb0','right','700');txt('0',X1+8,Y1+6,17,'#c0392b','left','700');
      [10,20,30,40].forEach(function(g){var gy=ty(g);line2(X1,gy,X1+5,gy,'#c0392b',2);txt(String(g),X1+8,gy+6,17,'#c0392b','left','700');});
      line2(X0,Y0-6,X0,Y1,'#17395c',2);line2(X0,Y1,X1,Y1,'#17395c',2);line2(X1,Y0-6,X1,Y1,'#c0392b',2);
      for(i=0;i<12;i++){
        var sel=i===S.mon;
        if(sel){ctx.fillStyle='rgba(255,215,100,.38)';ctx.fillRect(cx(i)-CW/2,Y0-6,CW,Y1-Y0+6);}
        var bh=P.r[i]>0?Math.max(2,P.r[i]/RMAX*(Y1-Y0)):0;
        ctx.fillStyle=sel?'#2b78bd':'#4a9ad8';ctx.fillRect(cx(i)-10,Y1-bh,20,bh);
        txt(MI[i],cx(i),270,17,sel?'#c4630a':'#17395c','center',sel?'800':'700');
      }
      /* the red temperature line */
      ctx.strokeStyle='#e2574c';ctx.lineWidth=3;ctx.lineJoin='round';ctx.beginPath();
      for(i=0;i<12;i++){x=cx(i);y=ty(P.t[i]);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);}ctx.stroke();
      for(i=0;i<12;i++)circ(cx(i),ty(P.t[i]),i===S.mon?7:4.5,'#e2574c','#ffffff',2);
      /* the hottest and coldest dots, once found */
      var hx=cx(P.hi),hy=ty(P.t[P.hi]),lx=cx(P.lo),ly=ty(P.t[P.lo]);
      if(both){line2(X0,hy,X1,hy,'#c0392b',2,[6,5]);line2(X0,ly,X1,ly,'#1f6fae',2,[6,5]);var mid=(hy+ly)/2;arrow(X1-6,mid,X1-6,hy+3,'#17395c',3);arrow(X1-6,mid,X1-6,ly-3,'#17395c',3);}
      if(S.hot){circ(hx,hy,12,null,'#c0392b',3);tag(P.t[P.hi]+'\u00B0',hx,hy-17,'#c0392b');}
      if(S.cold){circ(lx,ly,12,null,'#1f6fae',3);tag(P.t[P.lo]+'\u00B0',lx,ly+31,'#1f6fae');}
      /* the readouts */
      panel(8,282,224,52);
      txt(MON[S.mon],16,303,17,'#17395c','left','800');
      txt('Rain '+P.r[S.mon]+' mm',16,325,17,'#2f6fb0','left','800');txt('Temp '+P.t[S.mon]+' \u00B0C',126,325,17,'#c0392b','left','800');
      panel(240,282,272,52);
      if(both){txt('Range: '+P.t[P.hi]+' - '+P.t[P.lo]+' = '+P.range+' \u00B0C',250,305,20,'#17395c','left','800');txt('hottest minus coldest',250,326,17,'#46647f','left','700');}
      else{txt(S.msg||(S.hot?'Now tap the coldest dot':'Tap the hottest red dot'),250,305,17,S.msg?'#c0392b':'#17395c','left','800');txt('Drag to read a month',250,326,17,'#46647f','left','700');}
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){return E.pred==='rain'?'You said the bars show rain. Yes! Each blue bar is the rain in one month, in millimetres (mm). A millimetre is a very small length.':'You said the bars show temperature. Hmm, let the graph decide: the bars are the rain, in millimetres (mm). The red line is the temperature.';}},
    {who:'ilyas',face:'smug',say:'A {{climate-graph}} puts two facts on one picture. The blue bars show the rain in each month. The red line shows the temperature in each month, in degrees Celsius (\u00B0C).'},
    {who:'sitara',face:'wow',say:'Oh! So the 330 on Murree\u2019s tallest bar is millimetres of rain, not degrees! My report was muddled, and my listeners were right to laugh.'},
    {who:'ilyas',face:'smug',say:'And Topi, each bar is one month. The tallest bar is only the wettest month. For the whole year, add up all twelve bars. The card does that sum in the corner.'},
    {who:'ilyas',face:'smug',say:'Now the line. The {{temperature-range}} of a place is how far apart its hottest and coldest months are. To find it, take the coldest month away from the hottest.'},
    {who:'inaya',face:'smug',say:'Easy, folks! Lahore: hottest month 34, coldest month 13. Add them up: 34 + 13 = 47!'},
    {who:'inaya',face:'worry',say:'Wait. A range of 47, when the hottest month is only 34? That cannot be right. My one slip, folks! Ha ha!'},
    {who:'ilyas',face:'happy',say:'A good catch. A gap is found by taking away: 34 - 13 = 21 \u00B0C. That is Lahore\u2019s temperature range.'},
    {who:'inaya',face:'smug',say:'Score sheet: Inaya, one slip. Funny, 47 is also how many minutes late the 4:15 was last Tuesday.'},
    {who:'ilyas',face:'happy',say:'In Pakistan Studies \u201CHot Plains, Cold Peaks\u201D you climbed a mountain with a thermometer. Murree\u2019s graph shows why: its red line sits far below the plains.'},
    {who:'narrator',say:'Express has crawled up to the Climate Card. He is reading it upside down. Nobody has the heart to tell him.'},
    {who:'ilyas',face:'happy',say:'So Sitara read the rain bars as temperature. Her report was muddled, but a muddled report cannot make a camel stick. Suspect four, the mixed-up graph: ruled out.'},
    {who:'topi',face:'cheer',say:'Bars are rain. The line is hot and cold. Topi reads it right. Hoop!'}
  ],
  why:[
    {q:'But WHY are there two scales, one on each side?',a:'Rain is measured in millimetres and temperature in degrees. They need different scales, so the left side is for the bars and the right side is for the line.'},
    {q:'Why add up the bars for a whole year?',a:'Each bar is only one month. Adding all twelve gives the rain for the year, which is how we tell a dry place from a wet one.'},
    {q:'Why does Murree\u2019s line sit lower than Lahore\u2019s?',a:'Murree is up in the hills, and the air gets cooler the higher you go. So every month there is cooler than on the plain.'}
  ],
  worked:{intro:'Work it out like a map-maker, one step at a time.',
    q:'Lahore\u2019s hottest month is 34 \u00B0C and its coldest is 13 \u00B0C. What is its temperature range?',
    steps:['Find the hottest month: 34 \u00B0C.','Find the coldest month: 13 \u00B0C.','Take away: 34 - 13 = 21.'],
    a:'21 \u00B0C'},
  fade:[
    {q:'Now Karachi, on the coast. Its hottest month is 31 \u00B0C and its coldest is 19 \u00B0C.',
      steps:['Find the hottest month: 31 \u00B0C.','Find the coldest month: 19 \u00B0C.','Take away: 31 - 19 = 12.'],blank:2,
      ask:{type:'num',c:'cgraph-range',q:'Karachi: hottest month 31 \u00B0C, coldest month 19 \u00B0C. What is its temperature range?',a:12,unit:'\u00B0C',min:0,max:60,step:1,wrong:{'50':'cgraph-add','31':'cgraph-hot'},hint:'Take the coldest month away from the hottest month.',why:'31 - 19 = 12 \u00B0C. The range is the hottest minus the coldest.'}},
    {q:'Last one, all on your own. Quetta is high, dry ground. Its hottest month is 29 \u00B0C and its coldest is 5 \u00B0C.',
      steps:['Hottest month: 29 \u00B0C. Coldest month: 5 \u00B0C.','Take away: 29 - 5 = 24.'],
      ask:{type:'num',c:'cgraph-range',q:'Quetta: hottest month 29 \u00B0C, coldest month 5 \u00B0C. What is its temperature range?',a:24,unit:'\u00B0C',min:0,max:60,step:1,wrong:{'34':'cgraph-add','29':'cgraph-hot'},hint:'Take the coldest month away from the hottest month.',why:'29 - 5 = 24 \u00B0C. You take away; you do not add.'}}
  ],
  turn:[
    {type:'teach',c:'cgraph-read',q:'Topi read a note about a {{climate-graph}}: "The blue bars show how hot each month is." Is the note right?',opts:['No: bars show rain, and the line shows heat',{t:'Yes: bars show heat, and the line shows rain',m:'cgraph-swap'},{t:'No: the tallest bar is a whole year of rain',m:'cgraph-total'}],a:0,uses:['climate-graph'],hint:'Blue bars and a red line: which one is the rain?',why:'A climate graph shows rain as bars and temperature as a line, month by month. Each bar is one month, not the whole year.'},
    {type:'num',c:'cgraph-range',q:'Murree\u2019s hottest month is 22 \u00B0C and its coldest is 3 \u00B0C. What is its {{temperature-range}}?',a:19,unit:'\u00B0C',min:0,max:60,step:1,wrong:{'25':'cgraph-add','22':'cgraph-hot'},uses:['temperature-range'],hint:'Take the coldest month away from the hottest month.',why:'22 - 3 = 19 \u00B0C. The range is the hottest minus the coldest.'},
    {type:'num',c:'cgraph-read',q:'Lahore in July: the blue bar reaches 190 on the left scale (mm). The red dot sits at 32 on the right scale (\u00B0C). How many mm of rain fell in July?',a:190,unit:'mm',min:0,max:400,step:10,hint:'Bars show rain, and the line shows temperature.',why:'The blue bar is rain, so July had 190 mm. The 32 belongs to the red line, which is temperature in \u00B0C.'},
    {c:'cgraph-read',q:'Karachi\u2019s tallest bar is 70 mm. Quetta\u2019s tallest bar is 50 mm. Added up over the year, Karachi gets 200 mm and Quetta 250 mm. Which place is drier all year?',opts:['Karachi, because its whole year adds up to less',{t:'Quetta, because its tallest bar is shorter',m:'cgraph-total'},{t:'Both the same, because both have small bars'}],a:0,hint:'Add up the whole year, not just the tallest bar.',why:'The whole year is what counts, and Karachi\u2019s twelve bars add up to less than Quetta\u2019s. One tall bar does not tell you the year.'},
    {c:'cgraph-read',q:'On Quetta\u2019s graph the tallest bars are 50 mm in January and February. The July and August bars are only 15 mm and 10 mm. When does Quetta get most of its rain?',opts:['In winter, in January and February',{t:'In the summer monsoon, as everywhere',m:'cgraph-summer'},{t:'In July, where the red line is highest',m:'cgraph-line'}],a:0,hint:'Look for the tallest blue bars. Which months are they?',why:'The tallest bars are in January and February, so Quetta\u2019s wettest months are in winter. Not every place is wettest in summer.'},
    {type:'num',c:'cgraph-read',hard:true,q:'In July, Lahore\u2019s bar is 190 mm and Karachi\u2019s bar is 70 mm. How many mm wetter is Lahore in July?',a:120,unit:'mm',min:0,max:400,step:10,wrong:{'260':'cgraph-add'},hint:'Take the smaller bar away from the bigger bar.',why:'190 - 70 = 120 mm. Lahore gets 120 mm more rain in July.'},
    {c:'cgraph-range',transfer:true,q:'A school keeps a weather diary. Its hottest month is 30 \u00B0C and its coldest month is 6 \u00B0C. What is its temperature range?',opts:['24 \u00B0C, by taking 6 from 30',{t:'36 \u00B0C, by adding the two months',m:'cgraph-add'},{t:'30 \u00B0C, the hottest month alone',m:'cgraph-hot'}],a:0,hint:'Take the coldest month away from the hottest month.',why:'30 - 6 = 24 \u00B0C. The range is the hottest minus the coldest, so you take away.'}
  ],
  more:[
    {c:'cgraph-read',q:'On a pretend climate graph, March has the tallest blue bar and the lowest point on the red line. What was March like?',
      opts:['The wettest month and also the coldest',{t:'The hottest month, with little rain',m:'cgraph-swap'},{t:'It had all the rain of the whole year',m:'cgraph-total'}],a:0,
      why:'The tallest bar is the month with the most rain. The lowest point on the red line is the coldest month.'},
    {type:'num',c:'cgraph-read',q:'A pretend graph has rain bars of 20 mm in May, 60 mm in June and 90 mm in July. The other months have none. How much rain falls in the year?',a:170,unit:'mm',min:0,max:500,step:10,wrong:{'90':'cgraph-total'},
      why:'Add all the bars: 20 + 60 + 90 = 170 mm.'},
    {type:'num',c:'cgraph-range',q:'A pretend town’s coldest month is 9 °C. Its temperature range is 17 °C. How warm is its hottest month?',a:26,unit:'°C',min:0,max:60,step:1,
      why:'The hottest month is one range above the coldest: 9 + 17 = 26 °C.'},
    {c:'cgraph-range',q:'Pretend Town A goes from 10 °C in its coldest month to 30 °C in its hottest. Town B goes from 25 °C to 35 °C. Which range is bigger?',
      opts:[{t:'Town B, as it gets the hottest',m:'cgraph-hot'},'Town A, with a range of 20 °C',{t:'Town B, as 25 and 35 make 60',m:'cgraph-add'}],a:1,
      why:'Town A’s range is 30 - 10 = 20 °C. Town B’s is only 35 - 25 = 10 °C.'}
  ],
  recall:[
    {c:'mons-wind',q:'Which wind brings Pakistan\u2019s big summer rains?',opts:['The monsoon wind from the sea in summer',{t:'Any wind, whenever a big storm comes',m:'mons-anyrain'},{t:'The monsoon wind from the land in winter',m:'mons-winter'}],a:0,hint:'It is the wind that turns round with the seasons.',why:'The monsoon wind blows in from the sea in summer, from about July to September, and brings heavy rain.'},
    {c:'cycle-loop',q:'Rain soaks into the soil of a farm. What can happen to that water next?',opts:['It can flow on to the sea and then go round again',{t:'It is lost for ever once it soaks into the soil',m:'cycle-lost'},{t:'It stays in that exact spot, and nothing moves it'}],a:0,hint:'Wells and rivers get their water from the ground.',why:'Water in the ground is groundwater. It can feed wells and rivers and reach the sea, so it joins the water trip again.'},
    {c:'scale-bar',q:'A hiking map says 1 mark = 3 km. The trail is 4 marks long. How long is the trail really?',opts:['12 km, by multiplying 4 by 3',{t:'4 km, the same as the marks',m:'scale-same'},{t:'7 km, by adding 3 and 4',m:'scale-add'}],a:0,hint:'Each mark stands for 3 km. Count the marks, then multiply.',why:'4 marks of 3 km each is 4 \u00D7 3 = 12 km. You multiply; you do not add.'}
  ],
  gadget:{id:'climateCard',name:'Climate Card',line:'A card with blue bars for rain and a red line for temperature, month by month. Sitara pins it beside her microphone.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'A climate graph shows rain as bars and temperature as a line, month by month.'},
    {who:'sitara',face:'cheer',say:'Thank you, Nuqta! Next time I will say "Murree: 330 millimetres of rain in July". And I will read the right side for the temperature!'},
    {who:'narrator',say:'Behind them the tin camel is still stuck, pointing at the neem tree. The graph explains Sitara\u2019s muddle, but it cannot explain a stuck camel.'},
    {who:'inaya',face:'think',say:'So suspect four is out. Who, or what, is making the camel stick?'},
    {who:'narrator',say:'From far down the track, a long, low wail rolls in. WAAAH. It is the flood siren at the canal, having its test.'},
    {who:'taimur',face:'wow',say:'Wait, wait, wait! Can a siren make a camel stick?'}
  ],teaser:'Coming next: Too Much, Too Little'}
});
})();
