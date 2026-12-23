/* World 1 "Maps", chapter 2 (1.2): Which Way Is North? Canvas toy: turn the compass ring to the north arrow, then fly Topi in 8 directions across the pretend Nuqta Sheet. */
(function(){
PL.word({id:'compass',w:'compass',say:'KUM-pus',room:'1.2',mean:'A tool with a needle that points north. It helps you find all the other directions.',ex:'Turn the ring until N meets the needle.',root:'From an old word for a circle or a measuring tool.',formal:'A magnetic compass has a needle that lines up with the Earth’s magnetic field, pointing roughly north.',ur:'قطب نما'});
PL.word({id:'compass-point',w:'compass point',say:'KUM-pus POYNT',room:'1.2',mean:'One of the named directions on a compass: north, east, south, west and the four in between.',ex:'North-east is the compass point between north and east.',root:'Here “point” means a mark around the edge of the compass ring.',formal:'The eight main compass points are N, NE, E, SE, S, SW, W and NW.',ur:'سمت'});

NEXT.concept({id:'dir-eight',name:'The eight compass points',world:'g1',room:'1.2',sum:'There are eight compass points: N, NE, E, SE, S, SW, W, NW. The in-between ones start with north or south.',dinner:'Which way is our front door from the kitchen? Use a compass point.',home:'Stand in the middle of a room and name which compass point each wall faces.'});
NEXT.concept({id:'dir-north',name:'North is fixed, not where you face',world:'g1',room:'1.2',sum:'On these maps north is up, shown by the north arrow, and a compass needle points north. North does not change when you turn round.',dinner:'If you spin round, does north spin too?',home:'Turn round slowly with a compass. Which way does the needle point each time?'});

NEXT.misc({id:'dir-beak',c:'dir-north',kid:'North stays put when you turn round: only your beak (or nose) moves. It is not just wherever you are facing.',parent:'Children often treat north as the direction they face.',talk:'Ask: if you spin on the spot, does north spin with you?'});
NEXT.misc({id:'dir-sky',c:'dir-north',kid:'It is easy to think north means up in the sky. On a map, north is up on the paper. On the ground it is a direction across the land.',parent:'Children may mix up “up on the map” with “up in the sky”.',talk:'Ask: can you walk north? Can you walk up into the sky?'});
NEXT.misc({id:'dir-swap',c:'dir-eight',kid:'Picture the map: east is on the right and west is on the left. So up and to the right is north-EAST.',parent:'Children often swap east and west.',talk:'Ask: on a map, which side is east, left or right?'});
NEXT.misc({id:'dir-order',c:'dir-eight',kid:'The in-between points start with north or south. So we say north-east, never east-north.',parent:'Children may name a compass point in the wrong word order.',talk:'Ask: how do we say it, north-east or east-north?'});
NEXT.misc({id:'dir-four',c:'dir-eight',kid:'Many people first learn just four directions. There are four more in between, like north-east.',parent:'Children may not know about the in-between compass points.',talk:'Ask: what direction is halfway between north and east?'});

var NAMES=['north','north-east','east','south-east','south','south-west','west','north-west'];
var SHORT=['N','NE','E','SE','S','SW','W','NW'];
var PLACE=['old well','Trig Hill pillar','mango orchard','pond','canal footbridge','school','bus stop','neem grove'];
var J={x:140,y:240};
var SPOT=[{x:140,y:160},{x:260,y:80},{x:220,y:240},{x:180,y:280},{x:140,y:280},{x:100,y:280},{x:100,y:240},{x:100,y:200}];
var RC={x:430,y:92,r:68};

NEXT.episode({
  id:'g1-compass',title:'Which Way Is North?',world:'g1',room:'1.2',age:'8+',
  scene:'mapRoom',
  concepts:['dir-eight','dir-north'],words:['compass','compass-point'],
  hook:[
    {who:'narrator',fx:'thud',say:'In the map room, Ilyas Sahib hauls open the big drawer chest. It sticks, groans, and finally gives way.'},
    {who:'ilyas',face:'happy',say:'Rulers, pencils, one odd sock... and here it is. The pocket compass.'},
    {who:'taimur',face:'think',say:'Wait, wait, wait! What does NE even mean? New Eggs? No Entry?'},
    {who:'inaya',face:'smug',say:'Clue two is only two letters: NE. Which way is that from our junction? Think, then answer.'},
    {who:'topi',face:'smug',say:'North is where Topi’s beak points. Right now Topi faces the tea tin. So north is the tea tin. Hoop!'},
    {who:'narrator',say:'Topi hops onto the hanging lamp and spins round and round, just like on his tin camel. Taimur follows the beak with his finger and gets dizzy.'},
    {who:'taimur',face:'worry',say:'Now north is the clock! Now the door! Now my sandwich! Wait, wait, wait! North cannot keep moving!'},
    {who:'ilyas',face:'think',say:'Hmm. Let the map decide. The Nuqta Sheet, our wall map, has a north arrow. Let’s line the compass up with it.'}
  ],
  predict:{q:'Trig Hill is up and to the right on this map. Which way is that?',c:'dir-eight',truth:'ne',opts:[
    {k:'ne',label:'North-east',icon:'<svg viewBox="0 0 100 100"><path d="M30 70 L70 30" stroke="#2a8a4a" stroke-width="8" fill="none"/><polygon points="76,24 54,30 70,46" fill="#2a8a4a"/></svg>'},
    {k:'nw',label:'North-west',icon:'<svg viewBox="0 0 100 100"><path d="M70 70 L30 30" stroke="#e2574c" stroke-width="8" fill="none"/><polygon points="24,24 46,30 30,46" fill="#e2574c"/></svg>',m:'dir-swap'},
    {k:'en',label:'East-north',icon:'<svg viewBox="0 0 100 100"><text x="50" y="62" font-size="34" text-anchor="middle" fill="#e2574c">E-N</text></svg>',m:'dir-order'}]},
  toyTip:'This is a pretend sketch, not to scale. First drag the ring until N meets the north arrow. Then pick a direction and fly Topi.',
  toy:function(api){
    var S=api.state;
    S.ang=90;S.aligned=false;S.dir=1;S.cur=0;S.fly=null;S.tour=null;S.hold=0;S.landed=-1;S.pos={x:J.x,y:J.y};S.head=0;
    S.tried={};S.spin=false;S.spinT=0;S.spinA=0;S.rd=null;S.t=0;S.said=false;
    function norm(a){a=((a%360)+360)%360;return a>180?a-360:a;}
    function heading(d){return Math.atan2(SPOT[d].x-J.x,-(SPOT[d].y-J.y))*180/Math.PI;}
    function snap(){S.ang=((Math.round(S.ang/45)*45)%360+360)%360;S.aligned=(S.ang===0);if(S.aligned){if(window.SFX&&SFX.pop)SFX.pop();api.say('Click! The N on the ring now matches the north arrow on the map.');}}
    function startFly(d){S.fly={d:d,t:0,ph:S.aligned?1:0};S.landed=-1;S.pos={x:J.x,y:J.y};S.head=heading(d);S.cur=d;}
    function checkRan(){
      var n=0,b=0;for(var k in S.tried){n++;if(k%2===1)b++;}
      if(n>=4&&b>=2)api.ran({tried:n,inbetween:b});
    }
    api.stepper('Direction',1,8,1,function(v){S.dir=v;if(!S.tour)S.cur=v-1;});
    api.button('Fly Topi ▶',function(){if(S.tour||S.fly)return;S.spin=false;startFly(S.dir-1);S.single=true;},'go big');
    api.button('Fly all 8 ▶',function(){if(S.tour||S.fly)return;S.spin=false;S.tour={i:0};S.hold=0;S.single=false;});
    api.button('Spin Topi',function(){if(S.tour||S.fly)return;S.spin=true;S.spinT=2.5;S.landed=-1;S.pos={x:J.x,y:J.y};});
    api.button('Start again',function(){S.ang=90;S.aligned=false;S.fly=null;S.tour=null;S.landed=-1;S.pos={x:J.x,y:J.y};S.tried={};S.hold=0;S.head=0;S.spin=false;});
    function ringAngle(x,y){return Math.atan2(x-RC.x,-(y-RC.y))*180/Math.PI;}
    api.onPointer({
      down:function(x,y){
        if(S.fly||S.tour)return;
        if(Math.hypot(x-RC.x,y-RC.y)<RC.r+8){S.rd={a0:ringAngle(x,y),ang0:S.ang,sx:x,sy:y,moved:false};S.aligned=false;}
      },
      move:function(x,y){var r=S.rd;if(!r)return;if(Math.hypot(x-r.sx,y-r.sy)>6)r.moved=true;if(r.moved)S.ang=r.ang0+(ringAngle(x,y)-r.a0);},
      up:function(x,y){var r=S.rd;if(!r)return;S.rd=null;if(!r.moved)S.ang=r.ang0+45;snap();}
    });
    api.onTick(function(dt){
      S.t+=dt;
      if(S.spin){S.spinA+=dt*160;S.head=S.spinA;S.spinT-=dt;if(S.spinT<=0){S.spin=false;S.head=0;api.say('Topi spun round and his beak pointed everywhere. The needle still points north. North did not move.');}}
      if(S.hold>0)S.hold-=dt;
      var f=S.fly;
      if(f){
        if(f.ph===0){
          var a=norm(S.ang),st=dt*220;
          if(Math.abs(a)<=st){S.ang=0;S.aligned=true;if(window.SFX&&SFX.pop)SFX.pop();f.ph=1;}
          else S.ang=a-(a>0?st:-st);
        }else{
          f.t+=dt/1.1;var e=f.t>=1?1:f.t*f.t*(3-2*f.t),T=SPOT[f.d];
          S.pos={x:J.x+(T.x-J.x)*e,y:J.y+(T.y-J.y)*e};
          if(f.t>=1){S.landed=f.d;S.tried[f.d]=1;S.fly=null;S.hold=.6;checkRan();
            if(S.single)api.say('Topi flies '+NAMES[f.d]+' and lands at the '+PLACE[f.d]+'.');}
        }
      }else if(S.tour&&S.hold<=0){
        if(S.tour.i>=8){S.tour=null;api.say('Topi has flown to all eight compass points.');}
        else{startFly(S.tour.i);S.tour.i++;}
      }
    });
    function topi(x,y,h){
      ctx.save();ctx.translate(x,y);ctx.rotate(h*Math.PI/180);
      ctx.fillStyle='#f2a516';ctx.beginPath();ctx.moveTo(-4,4);ctx.lineTo(0,18);ctx.lineTo(4,4);ctx.fill();
      dot(0,0,10,'#f2c9a0');
      ctx.fillStyle='#17395c';ctx.beginPath();ctx.moveTo(-3,-9);ctx.lineTo(0,-22);ctx.lineTo(3,-9);ctx.fill();
      dot(-3,-2,1.6,'#17395c');dot(3,-2,1.6,'#17395c');
      ctx.restore();
    }
    function drawRing(){
      var c=RC;
      circ(c.x,c.y,c.r,'#fffdf6',S.aligned?'#2a8a4a':'#17395c',S.aligned?5:3);
      circ(c.x,c.y,c.r-34,'#f3efe3','#cfc6a8',2);
      for(var i=0;i<8;i++){
        var a=(i*45+S.ang)*Math.PI/180,sx=Math.sin(a),sy=-Math.cos(a);
        line2(c.x+sx*(c.r-34),c.y+sy*(c.r-34),c.x+sx*(c.r-26),c.y+sy*(c.r-26),'#46647f',2);
        var lx=c.x+sx*(c.r-18),ly=c.y+sy*(c.r-18);
        if(S.cur===i&&(S.fly||S.landed>=0||S.tour||true))circ(lx,ly,14,'#ffe9a8');
        txt(SHORT[i],lx,ly+6,17,i===0?'#c0392b':'#17395c','center','800');
      }
      /* the needle always points straight up (north) */
      ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(c.x,c.y-30);ctx.lineTo(c.x-7,c.y);ctx.lineTo(c.x+7,c.y);ctx.fill();
      ctx.fillStyle='#9aa8b5';ctx.beginPath();ctx.moveTo(c.x,c.y+30);ctx.lineTo(c.x-7,c.y);ctx.lineTo(c.x+7,c.y);ctx.fill();
      dot(c.x,c.y,3,'#17395c');
      ctx.fillStyle='#17395c';ctx.beginPath();ctx.moveTo(c.x,c.y-c.r-2);ctx.lineTo(c.x-7,c.y-c.r-12);ctx.lineTo(c.x+7,c.y-c.r-12);ctx.fill();
    }
    api.onDraw(function(){
      ctx.fillStyle='#fbf3dc';ctx.fillRect(0,0,520,340);
      /* the map */
      panel(8,8,330,324,'#fffaf0','#cfc6a8');
      txt('Nuqta Sheet',16,30,17,'#17395c','left','800');
      txt('pretend sketch, not to scale',16,326,17,'#46647f','left','700');
      arrow(306,76,306,42,'#c0392b',4);txt('N',306,32,17,'#c0392b','center','800');
      for(var i=0;i<8;i++)line2(J.x,J.y,SPOT[i].x,SPOT[i].y,'rgba(70,100,127,.25)',1.5,[4,5]);
      var cols=['#8a8f99','#c0392b','#e8a33a','#4aa3e0','#6aa6a0','#2b2b2b','#a06a3c','#5fb356'];
      for(var j=0;j<8;j++){
        var P=SPOT[j];
        if(S.cur===j)circ(P.x,P.y,17,null,'#f2a516',4);
        if(S.landed===j)circ(P.x,P.y,22,null,'#2a8a4a',4);
        circ(P.x,P.y,9,cols[j],'#17395c',2);
      }
      ctx.fillStyle='#17395c';ctx.fillRect(J.x-9,J.y-9,18,18);ctx.fillStyle='#fff8e0';ctx.fillRect(J.x-3,J.y-9,6,18);
      if(S.spin){var rr=36,hr=S.head*Math.PI/180;line2(J.x,J.y,J.x+Math.sin(hr)*rr*1.6,J.y-Math.cos(hr)*rr*1.6,'#f2a516',4,[6,5]);}
      topi(S.pos.x,S.pos.y-(S.fly&&S.fly.ph===1?6:0),S.head);
      /* the compass */
      drawRing();
      /* the info panel */
      panel(346,176,168,156,'#fffdf6','#cfe0ee');
      txt(S.aligned?'Ring clicked!':'Turn the ring: N up',356,198,17,S.aligned?'#2a8a4a':'#c4630a','left','800');
      txt(SHORT[S.cur],356,232,28,'#17395c','left','800');
      txt(NAMES[S.cur],404,230,17,'#17395c','left','700');
      txt('Topi lands at:',356,260,17,'#46647f','left','700');
      txt(S.landed>=0?PLACE[S.landed]:'...',356,284,17,'#17395c','left','800');
      txt(S.spin?'Beak “north” spins!':(S.fly?'Topi is flying...':(S.tour?'Touring...':'')),356,314,17,'#c4630a','left','700');
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){
      var p=E.pred;
      if(p==='ne')return 'You said north-east. Yes! Up is north and right is east, so up and to the right is north-east.';
      if(p==='nw')return 'You said north-west. Hmm, let the map decide: the right side is east, so up and right is north-east.';
      return 'You said east-north. Close! But the in-between points start with north or south: it is north-east.';}},
    {who:'ilyas',face:'smug',say:'A {{compass}} has a needle that points north. Turn its ring until N meets the needle. Then the ring shows you every other direction.'},
    {who:'ilyas',face:'smug',say:'The eight {{compass-point|compass points}} are N, NE, E, SE, S, SW, W and NW. The in-between ones start with north or south: north-east, never east-north.'},
    {who:'topi',face:'worry',say:'Topi spun round. The beak moved. North did not move at all. Crest down. Hoop!'},
    {who:'inaya',face:'think',say:'On these maps, north is up, shown by the north arrow. Clue two: the place is north-east of the junction.'},
    {who:'ilyas',face:'happy',say:'If you have been to Pakistan Studies, “Where in the World?” used a compass rose, the star of direction names, for whole countries. Today we use it for our own hill.'}
  ],
  why:[
    {q:'But WHY can’t north be where I face?',a:'Because then north would change every time you turned round. A map needs one fixed direction that everyone agrees on.'},
    {q:'Does north mean up in the sky?',a:'No. On a map, north is up on the paper. On the ground, it is a direction you can walk along.'},
    {q:'Why “north-east” and not “east-north”?',a:'It is a rule that makes names easy to read: say north or south first, then east or west.'}
  ],
  turn:[
    {type:'teach',c:'dir-north',q:'Topi cannot decide. When he turns round, does north turn too, or stay where it is? Help him.',opts:['It stays put, and only your beak turns round',{t:'It turns too: north is wherever you are facing',m:'dir-beak'},{t:'North is up in the sky, so it cannot turn at all',m:'dir-sky'}],a:0,why:'North does not move when you turn round. That is why the eight compass points can name ways to go.',hint:'Remember: when Topi spun round, did north spin too?'},
    {type:'fill',c:'dir-eight',q:'On the map, up and to the left is ___.',bank:['north-west',{t:'west-north',m:'dir-order'},{t:'north-east',m:'dir-swap'}],a:'north-west',why:'Up is north and left is west, so it is north-west.',hint:'Left on a map is west. Say north or south first.'},
    {c:'dir-eight',q:'Which way is the school from the junction?',opts:['South-west, down and left',{t:'South-east, near the pond',m:'dir-swap'},{t:'West-south, by the bus stop',m:'dir-order'}],a:0,why:'The school is down and to the left of the junction: south-west.',hint:'Down is south. Is the school on the left or right side?'},
    {c:'dir-north',q:'A compass needle points to...',opts:['North, every time',{t:'The way you face',m:'dir-beak'},{t:'The sky above you',m:'dir-sky'}],a:0,why:'The needle points north, and it stays pointing north when you turn round.',hint:'Think about Topi spinning: the needle did not spin with him.'},
    {type:'order',c:'dir-eight',q:'Go clockwise round the ring, starting at the top. Put the four main points in order.',items:['North','East','South','West'],why:'Clockwise from the top: north, east, south, west.'},
    {c:'dir-eight',hard:true,q:'A 16-point compass adds names between the eight. Which one sits halfway between N and NE?',opts:['NNE (north-north-east)',{t:'ENE (east-north-east)',m:'dir-order'},{t:'NNW (north-north-west)',m:'dir-swap'}],a:0,why:'Halfway between north and north-east is north-north-east, NNE.',hint:'It leans a little east of north, and starts with N.'},
    {c:'dir-eight',transfer:true,q:'On a beach map, the lifeguard hut is down and to the right of the café. Where is the hut?',opts:['South-east, by the boats',{t:'South-west, by the pier',m:'dir-swap'},{t:'East-south, near the dunes',m:'dir-order'},{t:'There is no such direction',m:'dir-four'}],a:0,why:'Down is south and right is east, so it is south-east.',hint:'Down is south. Right is east. Say south first.'}
  ],
  more:[
    {c:'dir-eight',q:'North is up on a pretend map. You go south-east from a tent. Which way do you move on the map?',
      opts:[{t:'Down and to the left',m:'dir-swap'},'Down and to the right','Up and to the right'],a:1,
      why:'South is down and east is to the right.'},
    {c:'dir-eight',q:'What can you say about the direction halfway between south and west?',
      opts:[{t:'It is called west-south',m:'dir-order'},{t:'It has no name of its own',m:'dir-four'},'It is called south-west'],a:2,
      why:'It is one of the eight points. South goes first in the name.'},
    {c:'dir-north',q:'You stand facing south. Where is north now?',
      opts:['Behind your back',{t:'In front of your nose',m:'dir-beak'},{t:'Straight up above you',m:'dir-sky'}],a:0,
      why:'North is opposite south, and it does not move when you turn.'},
    {c:'dir-north',q:'Two friends stand face to face. Each holds a compass flat. What do the two needles do?',
      opts:[{t:'Each points the way its friend faces',m:'dir-beak'},'Both point the same way, to north',{t:'Both point straight up to the sky',m:'dir-sky'}],a:1,
      why:'North is fixed, so both needles point to it, whichever way the friends face.'}
  ],
  recall:[
    {c:'plan-key',q:'A zoo map has a green cloud, a brown square and a blue circle. Where do you check what they stand for?',opts:['In the zoo map’s key',{t:'Guess from their colours',m:'plan-guess'},{t:'They mean the same on every map',m:'plan-allsame'}],a:0,why:'Each map explains its own symbols in its key.',hint:'Which box on a map explains its symbols?'},
    {c:'plan-above',q:'A photo of a library from the street shows its front wall. A map of the library shows it from...',opts:['Straight above, looking down',{t:'The street, like the photo',m:'plan-side'},{t:'Tall and solid, like a toy',m:'plan-3d'}],a:0,why:'A map looks straight down, so the library is a flat shape.',hint:'Think of a bird flying right over the library.'},
    {type:'fill',c:'plan-key',q:'A museum map uses a tiny cup picture for the café. That picture is a ___.',bank:['symbol','key','map'],a:'symbol',uses:['symbol'],why:'A symbol is a small picture that stands for a real thing.',hint:'The picture stands for the café. What do we call a picture that stands for something?'}
  ],
  gadget:{id:'pocketCompass',name:'Pocket Compass',line:'Its needle swings to north and then keeps still. Unlike Ilyas, who paces.'},
  next:{beats:[
    {who:'inaya',face:'cheer',say:'North, east, south and west, and the four in-between points, tell me which way to go.'},
    {who:'taimur',face:'happy',say:'Never Eat Soggy Wheat! That is N, E, S, W, going round like a clock.'},
    {who:'inaya',face:'smug',say:'Never Eat Soggy Jalebis is better. Wheat is not even a snack.'},
    {who:'narrator',say:'Ilyas paces from the window to the door and back, three times, counting under his breath.'},
    {who:'ilyas',face:'happy',say:'Clue two solved: the place is north-east of the junction.'},
    {who:'taimur',face:'wow',say:'How far north-east? To the end of the world?'}
  ],teaser:'Coming next: How Far Is It Really?'}
});
})();
