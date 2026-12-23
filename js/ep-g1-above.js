/* World 1 "Maps", chapter 1 (1.1): A Bird's-Eye Map. Canvas toy: fly up over a pretend sketch of Nuqta Junction, then drag 7 symbols into the key. */
(function(){
PL.word({id:'map',w:'map',say:'MAP',room:'1.1',mean:'A flat drawing of a place, seen from straight above, with symbols for the things in it.',ex:'Our map of the junction shows the railway as a line.',root:'From a Latin word for a cloth, because early maps were drawn on cloth.',formal:'A map is a flat, simplified picture of an area as seen from above.',ur:'نقشہ'});
PL.word({id:'symbol',w:'symbol',say:'SIM-bul',room:'1.1',mean:'A small, simple picture or mark that stands for a real thing.',ex:'A blue circle can be the symbol for a well.',root:'From a Greek word for a sign that people agree on.',formal:'Map symbols are agreed pictures that stand for features on the ground.',ur:'علامت'});
PL.word({id:'key',w:'key',say:'KEE',room:'1.1',mean:'The box on a map that shows what each symbol stands for. It has nothing to do with door keys.',ex:'We looked in the key to find the pillar symbol.',root:'It borrows the name of a door key, because it helps you understand the map.',formal:'A map key (or legend) lists each symbol and its meaning.',ur:'نقشے کی کلید'});

NEXT.concept({id:'plan-above',name:'A map is a view from above',world:'g1',room:'1.1',sum:'A map shows a place as if seen from straight above, drawn flat, not from the side like a photo.',dinner:'If a bird looked down on our street, what shape would our roof be?',home:'Stand on a chair and draw your table from above, then from the side. Which one is a map?'});
NEXT.concept({id:'plan-key',name:'Symbols and the key',world:'g1',room:'1.1',sum:'Symbols stand for real things, and the key explains each one. Every map has its own key.',dinner:'What would you put in the key of a map of our home?',home:'Make a map of your room with 5 symbols and write its key.'});

NEXT.misc({id:'plan-side',c:'plan-above',kid:'A map looks straight down from above, not from the side like a photo. So a roof is just a flat shape.',parent:'Children often picture a map as a side-view photograph.',talk:'Ask: what does a roof look like to a bird flying right over it?'});
NEXT.misc({id:'plan-3d',c:'plan-above',kid:'It is easy to picture map shapes standing up like toy blocks. On a map, everything is drawn flat.',parent:'Children may expect buildings on a map to look three-dimensional.',talk:'Ask: can you draw a tall building flat, as a bird would see it?'});
NEXT.misc({id:'plan-photo',c:'plan-key',kid:'One green cloud can stand for a whole tree. A symbol need not look exactly like the real thing. It only needs to be simple and agreed.',parent:'Children often try to draw every detail instead of using a simple symbol.',talk:'Ask: how few lines can you use to draw a tree so that everyone knows it?'});
NEXT.misc({id:'plan-guess',c:'plan-key',kid:'Many people first try guessing what a symbol means. A guess can be wrong, so look in the key.',parent:'Children often guess a symbol from its shape instead of checking the key.',talk:'Ask: where on a map do you look to check a symbol?'});
NEXT.misc({id:'plan-allsame',c:'plan-key',kid:'Each map can choose its own symbols, so each map has its own key. A shape may mean something else on the next map.',parent:'Children may assume a symbol means the same thing on every map.',talk:'Ask: could a red triangle mean something different on two maps?'});
NEXT.misc({id:'plan-lock',c:'plan-key',kid:'The key on a map is not for opening anything! It is a box that explains what the symbols mean.',parent:'The word key can make children think of a door key.',talk:'Ask: why do you think a map’s explaining box is called a key?'});

var ROWS=[{id:'track',lab:'Railway'},{id:'station',lab:'Station'},{id:'trees',lab:'Trees'},{id:'well',lab:'Well'},{id:'bridge',lab:'Bridge'},{id:'school',lab:'School'},{id:'pillar',lab:'Survey pillar'}];
var TRAY=['well','track','pillar','school','trees','station','bridge'];
var DESC={track:'A line with cross ticks',station:'A small red square',trees:'A green cloud',well:'A blue circle',bridge:'Two lines over blue',school:'A black square with a flag',pillar:'A triangle with a dot'};
var HINT={track:'Trains run along it: the long line with cross ticks.',station:'Passengers wait there: the small red square.',trees:'Many leaves fit in one green cloud.',well:'It holds water: the blue circle.',bridge:'It carries the track over a stream: two lines over blue.',school:'It is a black square with a flag on top.',pillar:'A stone post on the hill: the triangle with a dot.'};
/* things in the pretend sketch: px,py inside the 310 x 214 picture, h = pretend height in pixels */
var THINGS=[
  {id:'station',px:170,py:62,h:26},{id:'school',px:150,py:168,h:22},{id:'well',px:262,py:150,h:12},{id:'pillar',px:266,py:40,h:30},
  {id:'trees',px:46,py:44,h:24},{id:'trees',px:226,py:178,h:24},{id:'bridge',px:100,py:100,h:8},{id:'track',px:155,py:100,h:0}
];
var SX=8,SY=8,SW=310,SH=214;

NEXT.episode({
  id:'g1-above',title:'A Bird’s-Eye Map',world:'g1',room:'1.1',age:'8+',
  serial:'The Case of the Parcel with No Address',opener:'A parcel with no address, six strange clues. Where does it belong?',
  scene:'junction',guest:'baqar',
  concepts:['plan-above','plan-key'],words:['map','symbol','key'],
  hook:[
    {who:'narrator',fx:'thud',say:'The 4:15 creaks into Nuqta Junction forty minutes late. It stops for one minute, drops a parcel on the platform, and puffs away.'},
    {who:'inaya',face:'smug',say:'And the 4:15 is forty minutes late! Score sheet: 40. Not a record, but a respectable try.'},
    {who:'taimur',face:'wow',say:'A parcel! Tied with yellow tape! Who is it for?'},
    {who:'ilyas',face:'think',say:'No address. Only six clues in map code, and a note: “Deliver to where the clues meet.” Hmm.'},
    {who:'narrator',say:'Surveyor Baqar steps off the train and tips his yellow cap. He frowns at his GPS, a gadget that finds your place using satellites.'},
    {who:'baqar',face:'worry',say:'My GPS says there is nothing here at all. No station, no platform, no you. But the machine is never wrong!'},
    {who:'topi',face:'smug',say:'Topi will draw the map! Every leaf on every tree. Every crack in every brick. Hoop!'},
    {who:'taimur',face:'happy',say:'My snack map is better. Look: Samosa Hill, Jalebi River, and a road made of biscuits.'},
    {who:'ilyas',face:'think',say:'Hmm. That is a lot of leaves. Let’s look from above. Topi, fly up.'}
  ],
  predict:{q:'Topi flies straight above the station. What will its roof look like?',c:'plan-above',truth:'flat',opts:[
    {k:'flat',label:'A flat shape',icon:'<svg viewBox="0 0 100 100"><rect x="26" y="34" width="48" height="32" fill="#e2574c"/></svg>'},
    {k:'side',label:'Just like from the platform',icon:'<svg viewBox="0 0 100 100"><rect x="24" y="48" width="52" height="30" fill="#c9a37a"/><polygon points="20,48 50,24 80,48" fill="#e2574c"/></svg>',m:'plan-side'}]},
  toyTip:'This is a pretend sketch of the junction. Press + to fly up. At the top, drag each symbol into its row in the key.',
  toy:function(api){
    var S=api.state;
    S.view=1;S.vt=1;S.placed={};S.n=0;S.sel=null;S.drag=null;S.wrong=0;S.auto=false;S.autoT=0;S.done=false;S.t=0;
    var sd=api.stepper('Fly up',1,3,1,function(v){S.view=v;});
    function bump(dir){
      var bs=null;try{bs=sd&&sd.querySelectorAll?sd.querySelectorAll('.step'):null;}catch(e){}
      if(bs&&bs.length>1&&bs[0].click){(dir>0?bs[1]:bs[0]).click();}else S.view=clamp(S.view+dir,1,3);
    }
    function rowOf(id){for(var i=0;i<ROWS.length;i++)if(ROWS[i].id===id)return i;return -1;}
    function finish(){if(S.done)return;S.done=true;api.ran({placed:S.n});api.say('All seven symbols are in the key. That is a map!');}
    function place(id){if(S.placed[id])return;S.placed[id]=true;S.n++;if(window.SFX&&SFX.pop)SFX.pop();if(S.n>=7)finish();}
    api.button('Show me ▶',function(){S.auto=true;S.autoT=0;},'go big');
    api.button('Start again',function(){
      S.placed={};S.n=0;S.sel=null;S.drag=null;S.auto=false;S.done=false;S.wrong=0;
      for(var i=0;i<4&&S.view>1;i++)bump(-1);
    });
    function tokenAt(x,y){for(var i=0;i<TRAY.length;i++){if(S.placed[TRAY[i]])continue;var tx=8+i*45;if(x>=tx&&x<=tx+40&&y>=268&&y<=308)return TRAY[i];}return null;}
    function rowAt(x,y){if(x<326||x>514)return -1;var r=Math.floor((y-44)/41);return (r>=0&&r<7)?r:-1;}
    function tryPlace(id,r){
      if(r<0)return;
      if(ROWS[r].id===id){S.sel=null;api.say('Yes! '+DESC[id]+' is the '+ROWS[r].lab.toLowerCase()+'.');place(id);}
      else{S.wrong++;if(window.SFX&&SFX.almost)SFX.almost();api.say('Not that row. '+HINT[id]);}
    }
    api.onPointer({
      down:function(x,y){
        if(S.auto)return;
        var id=tokenAt(x,y);
        if(id){
          if(S.view<3){api.say('Fly up first! A map is drawn from straight above. Press + under the picture until the dots are full.');return;}
          S.sel=id;S.drag={id:id,x:x,y:y,sx:x,sy:y,moved:false};return;
        }
        if(S.sel&&S.view>=3){var r=rowAt(x,y);if(r>=0)tryPlace(S.sel,r);}
      },
      move:function(x,y){var d=S.drag;if(!d)return;d.x=x;d.y=y;if(Math.hypot(x-d.sx,y-d.sy)>8)d.moved=true;},
      up:function(x,y){var d=S.drag;if(!d)return;S.drag=null;if(d.moved){var r=rowAt(x,y);if(r>=0)tryPlace(d.id,r);}}
    });
    api.onTick(function(dt){
      S.t+=dt;S.vt+=(S.view-S.vt)*Math.min(1,dt*5);if(Math.abs(S.view-S.vt)<.01)S.vt=S.view;
      if(S.auto&&!S.done){
        S.autoT+=dt;
        if(S.autoT>.5){S.autoT=0;
          if(S.view<3)bump(1);
          else{for(var i=0;i<TRAY.length;i++){if(!S.placed[TRAY[i]]){place(TRAY[i]);break;}}}
        }
      }
      if(S.done)S.auto=false;
    });
    function mix(a,b,t){var A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),c=[16,8,0].map(function(sh){return Math.round(((A>>sh)&255)*(1-t)+((B>>sh)&255)*t);});return '#'+((c[0]<<16)|(c[1]<<8)|c[2]).toString(16).padStart(6,'0');}
    /* one symbol, centred at (cx,cy), scale s */
    function sym(id,cx,cy,s){
      if(id==='track'){line2(cx-13*s,cy,cx+13*s,cy,'#3a3a3a',3*s);for(var i=-2;i<=2;i++)line2(cx+i*6*s,cy-5*s,cx+i*6*s,cy+5*s,'#3a3a3a',2*s);}
      else if(id==='station'){ctx.fillStyle='#e2574c';ctx.fillRect(cx-13*s,cy-9*s,26*s,18*s);}
      else if(id==='trees'){dot(cx-7*s,cy+3*s,8*s,'#4f9f48');dot(cx+7*s,cy+3*s,8*s,'#4f9f48');dot(cx,cy-5*s,9*s,'#5fb356');}
      else if(id==='well'){circ(cx,cy,11*s,'#4aa3e0','#2a6fa8',2);}
      else if(id==='bridge'){ctx.fillStyle='#4aa3e0';ctx.fillRect(cx-5*s,cy-12*s,10*s,24*s);line2(cx-13*s,cy-6*s,cx+13*s,cy-6*s,'#3a3a3a',2.5*s);line2(cx-13*s,cy+6*s,cx+13*s,cy+6*s,'#3a3a3a',2.5*s);}
      else if(id==='school'){ctx.fillStyle='#2b2b2b';ctx.fillRect(cx-12*s,cy-9*s,24*s,20*s);line2(cx+8*s,cy-9*s,cx+8*s,cy-20*s,'#2b2b2b',2*s);ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(cx+8*s,cy-20*s);ctx.lineTo(cx+19*s,cy-16*s);ctx.lineTo(cx+8*s,cy-12*s);ctx.fill();}
      else if(id==='pillar'){ctx.strokeStyle='#2b2b2b';ctx.lineWidth=3*s;ctx.fillStyle='#fff8e0';ctx.beginPath();ctx.moveTo(cx,cy-12*s);ctx.lineTo(cx+12*s,cy+9*s);ctx.lineTo(cx-12*s,cy+9*s);ctx.closePath();ctx.fill();ctx.stroke();dot(cx,cy+2*s,2.5*s,'#2b2b2b');}
    }
    function drawScene(k){
      ctx.save();rr2(SX,SY,SW,SH,10);ctx.clip();
      var gt=SY+66*k;
      ctx.fillStyle='#bfe0f5';ctx.fillRect(SX,SY,SW,SH);
      ctx.fillStyle=mix('#f6efd3','#86bd72',k);ctx.fillRect(SX,gt,SW,SY+SH-gt);
      if(k>.05){ctx.fillStyle='rgba(120,160,110,'+(.7*k)+')';ctx.beginPath();ctx.moveTo(SX,gt);ctx.lineTo(SX+60,gt-16*k);ctx.lineTo(SX+130,gt);ctx.lineTo(SX+210,gt-22*k);ctx.lineTo(SX+SW,gt);ctx.fill();}
      var gy=function(py){return gt+16+py/SH*(SY+SH-gt-34);};
      /* the stream */
      ctx.fillStyle='#7fc4ee';ctx.fillRect(SX+92,gt,16,SY+SH-gt);
      var list=THINGS.slice().sort(function(a,b){return a.py-b.py;});
      var glow=(S.sel&&S.vt>2.9)?S.sel:null;
      list.forEach(function(o){
        var x=SX+o.px,y=gy(o.py),L=o.h*k;
        if(o.id==='track'){
          var ty=gy(o.py);line2(SX,ty,SX+SW,ty,'#3a3a3a',3);for(var q=SX+6;q<SX+SW;q+=12)line2(q,ty-5*(1-.6*k),q,ty+5*(1-.6*k),'#3a3a3a',2);
          return;
        }
        if(o.id==='station'){ctx.fillStyle='#c9a37a';ctx.fillRect(x-13,y-L,26,L+9);}
        if(o.id==='school'){ctx.fillStyle='#8a8f99';ctx.fillRect(x-12,y-L,24,L+9);}
        if(o.id==='well'){ctx.fillStyle='#9a9a9a';ctx.fillRect(x-11,y-L,22,L);}
        if(o.id==='pillar'){ctx.fillStyle='#cfc8b8';ctx.fillRect(x-4,y-L,8,L+6);}
        if(o.id==='trees'){line2(x,y+4,x,y-L,'#7a5230',5);}
        if(o.id==='bridge'){if(L>1){line2(x-12,y-6,x-12,y-6-L,'#3a3a3a',2);line2(x+12,y-6,x+12,y-6-L,'#3a3a3a',2);}}
        sym(o.id,x,y-L,1);
        if(glow===o.id){var pulse=1+.12*Math.sin(S.t*8);circ(x,y-L,22*pulse,null,'#f2a516',4);}
      });
      ctx.restore();
      rr2(SX,SY,SW,SH,10);ctx.strokeStyle='#cfe0ee';ctx.lineWidth=2;ctx.stroke();
      var cap=S.vt<1.5?'From the platform':(S.vt<2.5?'Halfway up':'Topi’s view (pretend)');
      panel(SX+6,SY+SH-34,SW-12<230?SW-12:236,28,'rgba(255,253,246,.92)');
      txt(cap,SX+14,SY+SH-14,17,'#17395c','left','700');
    }
    function drawKey(){
      panel(326,8,188,324,'#fffdf6','#cfe0ee');
      txt('KEY',420,32,17,'#17395c','center','800');
      for(var i=0;i<7;i++){
        var ry=44+i*41,id=ROWS[i].id;
        rr2(334,ry+2,36,36,6);ctx.fillStyle=S.placed[id]?'#eaf6e4':'#f3efe3';ctx.fill();ctx.strokeStyle=S.placed[id]?'#5fa84f':'#cfc6a8';ctx.lineWidth=2;ctx.stroke();
        if(S.placed[id])sym(id,352,ry+20,.8);
        txt(ROWS[i].lab,378,ry+27,17,'#17395c','left','700');
        if(S.sel&&!S.placed[S.sel]&&!S.auto&&S.view>=3){ctx.strokeStyle='rgba(242,165,22,.35)';ctx.lineWidth=2;ctx.setLineDash([4,4]);rr2(330,ry,184,40,6);ctx.stroke();ctx.setLineDash([]);}
      }
    }
    api.onDraw(function(){
      ctx.fillStyle='#fbf3dc';ctx.fillRect(0,0,520,340);
      var k=(3-S.vt)/2;
      drawScene(k);
      txt(S.view<3?'Fly up first, then place symbols':'Drag a symbol into the key',8,258,17,S.view<3?'#c4630a':'#46647f','left','700');
      for(var i=0;i<TRAY.length;i++){
        var id=TRAY[i];if(S.placed[id])continue;
        var tx=8+i*45,sel=S.sel===id;
        rr2(tx,268,40,40,8);ctx.fillStyle=sel?'#ffe9a8':'#fffdf6';ctx.fill();ctx.strokeStyle=sel?'#f2a516':'#cfc6a8';ctx.lineWidth=2;ctx.stroke();
        if(!(S.drag&&S.drag.id===id))sym(id,tx+20,288,.78);
      }
      txt(S.n+' of 7 placed',8,330,17,'#46647f','left','700');
      drawKey();
      if(S.drag&&S.drag.moved){circ(S.drag.x,S.drag.y,26,'rgba(255,253,246,.95)','#f2a516',3);sym(S.drag.id,S.drag.x,S.drag.y,1);}
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){var n=(E.last&&E.last.placed)||7;return (E.pred==='flat'?'You said a flat shape. Yes! ':'You said it would look like the platform view. Hmm, let the map decide: ')+'from straight above, the roof is a flat red square. You placed '+n+' symbols in the key.';}},
    {who:'ilyas',face:'smug',say:'A {{map}} is a flat drawing of a place, seen from straight above. Each thing becomes a simple {{symbol}}: a line for the railway, a red square for the station.'},
    {who:'ilyas',face:'happy',say:'And the {{key}} is the box that says what every symbol means. A good map has one, because another map can use different symbols.'},
    {who:'topi',face:'worry',say:'Topi’s leaves did not fit on the paper. Not one. Hoop!'},
    {who:'topi',face:'happy',say:'One green cloud for every tree. Much better. Crest up. Hoop!'},
    {who:'inaya',face:'think',say:'Look at the last row of the key: a triangle with a dot. That is a survey pillar, a stone post that surveyors use for measuring. Clue one!'}
  ],
  why:[
    {q:'But WHY not draw every leaf?',a:'A map shows what helps you find your way. Too many tiny things would hide the railway and the station.'},
    {q:'Why look from above?',a:'From straight above, nothing hides behind anything else, and everything can be drawn flat on paper.'},
    {q:'Can I make up my own symbols?',a:'Yes! Put each one in your key, so anyone reading your map knows what it stands for.'}
  ],
  turn:[
    {type:'teach',c:'plan-above',q:'Topi asks: “So what do I tell Taimur about maps?”',opts:['A view from above, and the key explains symbols',{t:'A photo from the side, with every leaf drawn',m:'plan-photo'},{t:'A view from above, where you guess symbols',m:'plan-guess'}],a:0,why:'A map is a view from above, and the key tells you what each symbol means.',hint:'Think about where Topi flew, and what the box in the corner is for.'},
    {type:'fill',c:'plan-key',q:'A small picture that stands for a real thing on a map is a ___.',bank:['symbol','key','map'],a:'symbol',why:'A symbol is a small simple picture that stands for something real.',uses:['symbol'],hint:'The box that explains the pictures is the key. The pictures themselves are called something else.'},
    {c:'plan-above',q:'Which view makes a map of the junction?',opts:['Looking straight down from above',{t:'From the side, on the platform',m:'plan-side'},{t:'Tall solid shapes, like toy blocks',m:'plan-3d'}],a:0,why:'A map looks straight down, so everything is drawn flat.',hint:'Remember Topi’s roof when he flew straight over the station.'},
    {c:'plan-key',q:'A farm map has a blue circle. How can you tell it is a well?',opts:['Look up the circle in that map’s key',{t:'Every map uses blue circles for wells',m:'plan-allsame'},{t:'Guess: a well looks round from above',m:'plan-guess'}],a:0,why:'Each map explains its own symbols in its own key.',hint:'Where does a map explain what its symbols mean?'},
    {type:'order',c:'plan-key',q:'Put Topi’s map-making plan in order.',items:['Fly up and look straight down','See the flat shapes','Draw a symbol for each thing','Write the key that explains them'],why:'Look from above, see flat shapes, draw symbols, then write the key.'},
    {c:'plan-key',transfer:true,q:'A playground map has a red triangle in one corner. How do you find out what it is?',opts:['Check the key on the playground map',{t:'Guess: triangles usually mean slides',m:'plan-guess'},{t:'Use the key from the junction map',m:'plan-allsame'}],a:0,why:'The playground map explains its own symbols in its own key.',hint:'Every map explains its own symbols somewhere.'}
  ],
  more:[
    {c:'plan-above',q:'A round water tank stands on a pretend farm. How will the farm map show it?',
      opts:['As a flat circle, seen from above',{t:'As a tall tube, seen from the side',m:'plan-side'},{t:'As a solid shape that stands up',m:'plan-3d'}],a:0,
      why:'A map looks straight down, so the round top is drawn as a flat circle.'},
    {c:'plan-above',q:'Which of these could be used as a map of a village?',
      opts:[{t:'A photo taken from the end of one street',m:'plan-side'},'A flat drawing made looking straight down',{t:'A model with little houses that stand up',m:'plan-3d'}],a:1,
      why:'A map shows a place from straight above, and everything on it is drawn flat.'},
    {c:'plan-key',q:'The key on a pretend map says a black star means a school. What do two black stars show?',
      opts:[{t:'Two buildings shaped just like stars',m:'plan-photo'},{t:'Anything you like, so you can guess',m:'plan-guess'},'Two schools, because the key says so'],a:2,
      why:'The key tells you what a symbol means. A star symbol means a school on this map.'},
    {c:'plan-key',q:'On her map, Mira draws a small square for each house. The real houses have pointed roofs. Is that all right?',
      opts:['Yes, if the key says a square is a house',{t:'No, a symbol must look just like a house',m:'plan-photo'},{t:'Yes, and no key is needed, people guess',m:'plan-guess'}],a:0,
      why:'A symbol only needs to be simple and explained in the key.'}
  ],
  recall:[
    {c:'plan-above',q:'A map of a park shows a pond. The pond is drawn as if seen from...',opts:['Straight above, looking down',{t:'The side, like a photo',m:'plan-side'},{t:'Tall and solid, like a toy',m:'plan-3d'}],a:0,why:'A map looks straight down, so the pond is a flat shape.',hint:'Think of a bird flying right over the pond.'},
    {c:'plan-key',q:'A school-trip map has a box in the corner called the key. What is it for?',opts:['Says what each symbol means',{t:'Unlocks the school-trip gate',m:'plan-lock'},{t:'Lets you guess symbols by colour',m:'plan-guess'}],a:0,why:'The key explains what each symbol on the map stands for.',hint:'It is not for opening anything. It is for reading the map.'}
  ],
  gadget:{id:'symbolStamp',name:'Symbol Stamp Set',line:'One stamp for each symbol. Taimur wants one shaped like a samosa.'},
  next:{beats:[
    {who:'taimur',face:'cheer',say:'So a map shows places from above, and the key tells me what each symbol means!'},
    {who:'ilyas',face:'happy',say:'I have put my biscuits on a map too. Biscuits: square 4021, top shelf.'},
    {who:'narrator',say:'Express has crawled in at last. Stuck to his shell is a long strip of yellow tape. He looks very pleased with himself.'},
    {who:'inaya',face:'think',say:'Clue one: a survey pillar. But there are pillars on lots of hills. Which one?'},
    {who:'ilyas',face:'think',say:'Clue two says NE. We need the compass.'}
  ],teaser:'Coming next: Which Way Is North?'}
});
})();
