/* World 4 "Our Whole Planet", chapter 3 (4.3): Water Shapes the Land. Canvas toy: a pretend river from hill to sea, then a coast with waves. Case: note three plays at the Indus delta. */
(function(){
PL.word({id:'erosion',w:'erosion',say:'ee-ROH-zhun',room:'4.3',mean:'When moving water wears rock and soil away, and picks up the pieces and carries them off.',ex:'Fast water caused erosion and cut a deep valley in the hills.',root:'From a Latin word meaning to gnaw away.',formal:'Erosion is the wearing away and removal of rock and soil by water, waves, wind or ice.',ur:'کٹاؤ'});
PL.word({id:'deposition',w:'deposition',say:'dep-uh-ZISH-un',room:'4.3',mean:'When slow water drops the pebbles, sand and mud it was carrying, so they settle and pile up.',ex:'Deposition at the river’s mouth left a bank of sand.',root:'From a Latin word meaning to put down.',formal:'Deposition is the laying down of material carried by water, wind or ice when its energy falls.',ur:'تہہ نشینی'});
PL.word({id:'delta',w:'delta',say:'DEL-tuh',room:'4.3',mean:'A fan of sand and mud built where a river drops its load at the sea. The river splits into small streams there.',ex:'The Indus built a big delta where it reaches the sea.',root:'The Greeks named it after their letter delta, a triangle, because many deltas look like one.',formal:'A delta is a landform built from sediment dropped where a river enters a sea or lake, often splitting into several channels.',ur:'ڈیلٹا'});
PL.word({id:'headland',w:'headland',say:'HED-land',room:'4.3',mean:'A rocky point of land that sticks out into the sea. Waves wear it away slowly.',ex:'Big waves crashed against the headland at the edge of the bay.',root:'Made from head, meaning the end, and land.',formal:'A headland is a high point of land, usually rock, that juts out into the sea.',ur:'راس'});

NEXT.concept({id:'erode-fast',name:'Fast water carries, waves wear rock',world:'g4',room:'4.3',sum:'Fast water picks up and carries pebbles, sand and mud (erosion). Waves slowly wear a rocky headland away.',dinner:'Which can push a leaf further, a slow trickle or a rushing tap? What could the rushing water carry?',home:'Pour water slowly, then quickly, down a tray of sand. Which one carries more sand away?'});
NEXT.concept({id:'erode-build',name:'Slow water drops its load',world:'g4',room:'4.3',sum:'When water slows down it drops what it carries (deposition). Over very many years this builds beaches and deltas.',dinner:'Where does sand go when waves wear it off a rock? Where might it end up?',home:'Tip a jug of muddy water into a still bowl. What settles at the bottom first, and what last?'});

NEXT.misc({id:'erode-slowcarry',c:'erode-fast',kid:'Lots of people think slow water carries the most. Fast water has more push, so it lifts and carries more. Slow water drops its load.',parent:'Children often think slow water carries more because it has more time.',talk:'Ask: which would push a leaf along better, a slow trickle or a rushing tap?'});
NEXT.misc({id:'erode-waves',c:'erode-fast',kid:'Waves can wear away even hard rock. It takes a very long time, but every wave takes off a tiny bit.',parent:'Children often think rock is far too hard for water to change.',talk:'Ask: what happens to a bar of soap in water, day after day? Rock is much harder, but waves have much longer.'});
NEXT.misc({id:'erode-overnight',c:'erode-build',kid:'Deltas are not made overnight, and headlands are not worn away overnight. Real ones take very many years. Our toy was sped up hugely.',parent:'Children may think land changes quickly because toys and stories show it quickly.',talk:'Ask: would a delta look different if you visited two days in a row? What about 100 years apart?'});
NEXT.misc({id:'erode-source',c:'erode-build',kid:'A delta forms at the river’s mouth, where the river reaches the sea. It does not form where the river starts.',parent:'Children often place the delta at the beginning of a river.',talk:'Ask: where does a river slow down the most? What happens to its load there?'});
NEXT.misc({id:'erode-wash',c:'erode-build',kid:'Moving water does not only wear land away. When it slows down it drops its load and builds new land, like beaches and deltas.',parent:'Children often think water can only destroy and never build.',talk:'Ask: where did the sand on a beach come from? Who put it there?'});
NEXT.misc({id:'erode-fastdrop',c:'erode-build',kid:'Water drops its load where it slows down, not where it rushes fastest. Fast water keeps on carrying.',parent:'Children may mix up where water picks up its load and where it drops it.',talk:'Ask: when a river reaches the wide, still sea, does it speed up or slow down?'});
NEXT.misc({id:'erode-fixed',c:'erode-build',kid:'A beach or delta does not stay the same for ever. It grows and shrinks as water drops sand and carries it away. A delta changes slowly, but one big storm can change a beach in a night.',parent:'Children often think the shape of the land never changes.',talk:'Ask: could the coast look different in 1,000 years? Why?'});
NEXT.misc({id:'erode-gone',c:'erode-build',kid:'Sand does not vanish. Moving water carries it somewhere else and drops it there.',parent:'Children may think sand washed away has disappeared.',talk:'Ask: if a wave takes sand off one beach, where might it go?'});

NEXT.episode({
  id:'g4-shape',title:'Water Shapes the Land',world:'g4',room:'4.3',age:'8+',
  scene:'coast',
  concepts:['erode-fast','erode-build'],words:['erosion','deposition','delta','headland'],
  hook:[
    {who:'narrator',say:'A breezy morning at the coast. The explorers stand on dry sand, well back from the waves. Ilyas Sahib’s long scarf flaps, and Inaya’s binoculars swing as she scans the sea.'},
    {who:'taimur',face:'cheer',say:'Look at my sand map of the junction! Samosa Hill, Jalebi River, and a road made of pebbles. Nobody step on the pebbles, please.'},
    {who:'narrator',fx:'whoosh',say:'A big wave slides up the beach and back again. Samosa Hill has flopped over, the Jalebi River is a puddle, and the pebble road is gone.'},
    {who:'taimur',face:'worry',say:'Wait, wait, wait! The sea ate my map! Where did all that sand go?'},
    {who:'inaya',face:'smug',say:'The sand went out where the waves go. Where it ends up, I do not know.'},
    {who:'narrator',say:'Express arrives last, as always. Sand has piled up to his shell, and a small pebble sits on top like a tiny hat.'},
    {who:'topi',face:'smug',say:'Slow water carries the most sand. It has more time. Hoop!'},
    {who:'ilyas',face:'think',say:'Hmm, let the map decide. Water brought us here: a river runs into the sea on one side, and a rocky point sticks out on the other. First follow the river. Change how fast it runs.'}
  ],
  predict:{q:'A pebble lies in a stream. Which water can pick it up and carry it?',c:'erode-fast',truth:'fast',opts:[
    {k:'fast',label:'Fast water',icon:'<svg viewBox="0 0 100 100"><path d="M6 40q11-12 22 0t22 0t22 0t22 0" fill="none" stroke="#3f87c9" stroke-width="6" stroke-linecap="round"/><path d="M6 60q11-12 22 0t22 0t22 0t22 0" fill="none" stroke="#6bb0d8" stroke-width="6" stroke-linecap="round"/><circle cx="48" cy="82" r="9" fill="#8b8d93"/><path d="M62 82h22M76 74l10 8l-10 8" fill="none" stroke="#3f87c9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'},
    {k:'slow',label:'Slow water',icon:'<svg viewBox="0 0 100 100"><path d="M6 50q22-7 44 0t44 0" fill="none" stroke="#6bb0d8" stroke-width="6" stroke-linecap="round"/><circle cx="48" cy="76" r="9" fill="#8b8d93"/><path d="M62 76h10" stroke="#6bb0d8" stroke-width="5" stroke-linecap="round"/></svg>',m:'erode-slowcarry'}]},
  toyTip:'Pick a Water speed, then press Run. Try slow, then fast. Then tap Coast: there, Water speed sets how big the waves are. A pretend sketch, sped up hugely.',
  toy:function(api){
    var S=api.state;
    /* the river, seen from above: hill (top left) to sea (right). Lengths along the path decide where grains are. */
    var PTS=[[34,44],[62,70],[84,104],[96,138],[136,160],[186,150],[226,164],[250,200],[286,226],[336,234],[366,236]];
    var CL=[0],LT=0,q;
    for(q=1;q<PTS.length;q++){LT+=Math.hypot(PTS[q][0]-PTS[q-1][0],PTS[q][1]-PTS[q-1][1]);CL.push(LT);}
    var NAMES=['pebbles','sand','mud'],NEED=[3,2,1];            /* NEED = the slowest water speed that can lift this kind */
    var COL=['#8b8d93','#e6c26f','#7b5330'],RAD=[4.6,3.4,2.6];
    var V=[85,125,175],SPD=['Slow','Medium','Fast'],WAVE=['small waves, gentle hits','medium waves, harder hits','big waves, hardest hits'];
    var FR=[[.12,.38],[.4,.68],[.7,.98]];                         /* where each kind drops in the fan: pebbles near, mud far */
    var MX=366,MY=236;
    S.speed=2;S.coast=false;S.seen={slow:false,fast:false,coast:false};S.sent=false;S.seed=11;S.wt=0;S.lastPh=0;S.flow=0;S.t=0;S.saidCoast=false;
    function kindsAt(s){var r=[],k;for(k=0;k<3;k++)if(NEED[k]<=s)r.push(NAMES[k]);return r;}
    function stayAt(s){var r=[],k;for(k=0;k<3;k++)if(NEED[k]>s)r.push(NAMES[k]);return r;}
    function andList(a){return a.length<2?(a[0]||''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];}
    function cap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
    function rnd(){S.seed=(S.seed*1664525+1013904223)%4294967296;return S.seed/4294967296;}
    function deltaR(n){return Math.min(72,6+n*.9);}
    function BT(n){return Math.min(46,4+n*1.6);}
    function P(){return [2.4,1.9,1.5][S.speed-1];}
    function mix(a,b,t){var A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),c=[16,8,0].map(function(sh){return Math.round(((A>>sh)&255)*(1-t)+((B>>sh)&255)*t);});return '#'+((c[0]<<16)|(c[1]<<8)|c[2]).toString(16).padStart(6,'0');}
    function at(u){u=clamp(u,0,LT);var i=1;while(i<PTS.length-1&&CL[i]<u)i++;var a=PTS[i-1],b=PTS[i],l=CL[i]-CL[i-1],t=l?(u-CL[i-1])/l:0,dx=b[0]-a[0],dy=b[1]-a[1],d=Math.sqrt(dx*dx+dy*dy)||1;return {x:a[0]+dx*t,y:a[1]+dy*t,tx:dx/d,ty:dy/d};}
    function makeBed(){var a=[],i;for(i=0;i<15;i++)a.push({k:i%3,u:6+i*3.6,off:((i*7)%5-2)*1.6,st:'bed',dl:0,v:0,age:0,dt:0,dist:0,ang:0});return a;}
    function reset(){S.bed=makeBed();S.settled=[];S.drop=[0,0,0];S.nset=0;S.running=false;S.rt=0;S.runSpeed=2;S.lastSpeed=0;S.cut=0;S.pieces=[];S.cn=0;S.bn=0;S.energy=2;S.splash=0;}
    reset();
    function checkRan(){
      if(S.sent||!(S.seen.slow&&S.seen.fast&&S.seen.coast))return;
      S.sent=true;if(window.SFX&&SFX.tada)SFX.tada();
      api.ran({speed:S.speed,slow:true,fast:true,coast:true,dropped:S.nset});
      api.say('You tried slow water, fast water and the waves. Now you can say what each one does!');
    }
    var tg;
    function goRiver(){if(!S.coast)return;if(tg&&typeof tg.click==='function')tg.click();S.coast=false;}
    function startRun(){
      if(S.running)return;
      if(S.coast)goRiver();
      S.running=true;S.rt=0;S.runSpeed=S.speed;S.bed=makeBed();
      var n=0;
      S.bed.forEach(function(g){if(NEED[g.k]<=S.speed){g.st='wait';g.dl=n*.09;g.v=V[S.speed-1];n++;}});
      if(window.SFX&&SFX.swish)SFX.swish();
    }
    function runLine(s){var st=stayAt(s);return SPD[s-1]+' water lifts '+andList(kindsAt(s))+(st.length?'. '+cap(andList(st))+' stay.':'.');}
    function finishRun(){
      S.running=false;S.lastSpeed=S.runSpeed;S.bed=makeBed();
      if(S.runSpeed===1)S.seen.slow=true;
      if(S.runSpeed===3)S.seen.fast=true;
      if(window.SFX&&SFX.ok)SFX.ok();
      api.say(runLine(S.runSpeed));
      checkRan();
    }
    function hit(){
      S.splash=.35;S.energy+=S.speed;
      while(S.energy>=3){
        S.energy-=3;
        var n=S.cn;S.cn++;S.cut=Math.min(18,S.cut+1.2);
        var x0=70+(n%3)*20,y0=226-S.cut,tx=205+((n*53)%270),ty=151+BT(S.bn)*.6*(((n*37)%10)/10);
        S.pieces.push({x0:x0,y0:y0,cx:x0+(tx-x0)*.35,cy:276,tx:tx,ty:ty,t:0});
        if(!S.saidCoast){S.saidCoast=true;api.say('A wave broke a piece off the rock!');}
        if(!S.seen.coast){S.seen.coast=true;checkRan();}
      }
    }
    api.stepper('Water speed',1,3,2,function(v){S.speed=v;});
    api.button('Run ▶',startRun,'go big');
    api.button('Start again',function(){reset();});
    tg=api.toggle('Coast',function(on){S.coast=on;if(on){S.wt=P()*.2;S.lastPh=.2;}});
    api.onTick(function(dt){
      S.t+=dt;S.flow+=dt*V[S.speed-1]*.7;
      if(S.splash>0)S.splash-=dt;
      if(S.running){
        S.rt+=dt;var busy=false;
        S.bed.forEach(function(g){
          if(g.st==='wait'){busy=true;g.dl-=dt;if(g.dl<=0){g.st='move';g.age=0;}}
          else if(g.st==='move'){
            busy=true;g.age+=dt;var f=1;if(g.u>LT-34)f=Math.max(.25,(LT-g.u)/34);g.u+=g.v*f*dt;
            if(g.u>=LT){g.u=LT;g.st='drop';g.dt=0;var R=deltaR(S.nset+1),fr=FR[g.k];g.dist=R*(fr[0]+rnd()*(fr[1]-fr[0]));g.ang=(rnd()-.5)*1.7;}
          }
          else if(g.st==='drop'){
            busy=true;g.dt+=dt/.9;
            if(g.dt>=1){g.st='done';S.settled.push({x:MX+Math.cos(g.ang)*g.dist,y:MY+Math.sin(g.ang)*g.dist,k:g.k});if(S.settled.length>240)S.settled.shift();S.drop[g.k]++;S.nset++;}
          }
        });
        if(!busy)finishRun();
      }
      if(S.coast){
        var Pp=P();S.wt+=dt;var ph=(S.wt/Pp)%1;
        if(S.lastPh<.37&&ph>=.37)hit();
        S.lastPh=ph;
        for(var i=S.pieces.length-1;i>=0;i--){var pc=S.pieces[i];pc.t+=dt/3.2;if(pc.t>=1){S.pieces.splice(i,1);S.bn++;}}
      }
    });
    function chips(){
      var C=[['Slow',S.seen.slow],['Fast',S.seen.fast],['Coast',S.seen.coast]],i,cx;
      for(i=0;i<3;i++){
        cx=6+i*80;rr2(cx,3,76,26,8);ctx.fillStyle=C[i][1]?'#e3f4d8':'#f3efe3';ctx.fill();ctx.strokeStyle=C[i][1]?'#5fa84f':'#cfc6a8';ctx.lineWidth=2;ctx.stroke();
        txt(C[i][0],cx+8,22,17,'#17395c','left','700');
        if(C[i][1]){line2(cx+57,16,cx+62,21,'#3f8f3a',3);line2(cx+62,21,cx+70,9,'#3f8f3a',3);}
      }
      txt('pretend, sped up hugely',514,22,17,'#46647f','right','700');
    }
    function drawRiver(){
      var i,k,p,x,y,nx,ny,g,R;
      ctx.fillStyle='#cfe3a4';ctx.fillRect(0,32,520,256);
      ctx.fillStyle='#cdb78b';ctx.beginPath();ctx.moveTo(0,32);ctx.lineTo(150,32);ctx.lineTo(132,100);ctx.lineTo(112,164);ctx.lineTo(0,204);ctx.closePath();ctx.fill();
      /* V marks: the valley sides in the hills */
      var vu=[16,44,74,104];
      for(i=0;i<vu.length;i++){p=at(vu[i]);nx=-p.ty;ny=p.tx;
        for(k=-1;k<=1;k+=2){if(k<0&&i>1)continue;x=p.x+nx*k*24;y=p.y+ny*k*24;line2(x-7,y-6,x,y+5,'#8a6a3c',2.5);line2(x,y+5,x+7,y-6,'#8a6a3c',2.5);}}
      /* the sea */
      ctx.fillStyle='#4a9ad8';ctx.beginPath();ctx.moveTo(378,32);ctx.lineTo(520,32);ctx.lineTo(520,288);ctx.lineTo(368,288);ctx.lineTo(374,262);ctx.lineTo(364,236);ctx.lineTo(362,214);ctx.lineTo(374,150);ctx.lineTo(366,90);ctx.closePath();ctx.fill();
      for(i=0;i<4;i++){x=392+((i*37)%60);y=146+i*34;line2(x,y+Math.sin(S.t*2+i)*2,x+26,y+Math.sin(S.t*2+i+1)*2,'rgba(255,255,255,.4)',3);}
      /* the fan of sand and mud */
      R=deltaR(S.nset);
      if(S.nset>0){
        ctx.fillStyle='#ead79e';ctx.strokeStyle='#c9a95a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(MX-3,MY-7);ctx.arc(MX,MY,R,-1.05,1.05);ctx.lineTo(MX-3,MY+7);ctx.closePath();ctx.fill();ctx.stroke();
        if(R>22){for(i=-1;i<=1;i++)line2(MX,MY,MX+Math.cos(i*.55)*R*.95,MY+Math.sin(i*.55)*R*.95,'#7fc4ee',3);}
        for(i=0;i<S.settled.length;i++){g=S.settled[i];dot(g.x,g.y,RAD[g.k]*.85,COL[g.k]);}
        var nm=clamp(Math.floor((R-8)/6),0,5),MG=[[.55,-.5],[.62,.3],[.8,-.15],[.42,.15],[.78,.55]];
        for(i=0;i<nm;i++){x=MX+Math.cos(MG[i][1])*R*MG[i][0];y=MY+Math.sin(MG[i][1])*R*MG[i][0];line2(x,y+6,x,y-3,'#5a3a22',3);dot(x,y-7,6,'#3f7d3a');dot(x-4,y-5,4.5,'#5fa84f');}
      }
      /* the river */
      ctx.lineCap='round';
      for(i=1;i<PTS.length;i++){ctx.strokeStyle='#5aa9e6';ctx.lineWidth=5+(i/(PTS.length-1))*8;ctx.beginPath();ctx.moveTo(PTS[i-1][0],PTS[i-1][1]);ctx.lineTo(PTS[i][0],PTS[i][1]);ctx.stroke();}
      for(i=0;i<12;i++){p=at((S.flow+i*36)%LT);line2(p.x,p.y,p.x+p.tx*8,p.y+p.ty*8,'rgba(255,255,255,.65)',2);}
      /* the waterfall */
      p=at(66);nx=-p.ty;ny=p.tx;
      for(i=-1;i<=2;i++)line2(p.x+p.tx*i*4-nx*8,p.y+p.ty*i*4-ny*8,p.x+p.tx*i*4+nx*8,p.y+p.ty*i*4+ny*8,'#ffffff',3);
      /* grains on the bed and on their way */
      for(i=0;i<S.bed.length;i++){g=S.bed[i];
        if(g.st==='done')continue;
        if(g.st==='drop'){var e=1-(1-Math.min(1,g.dt))*(1-Math.min(1,g.dt));x=MX+Math.cos(g.ang)*g.dist*e;y=MY+Math.sin(g.ang)*g.dist*e;}
        else{p=at(g.u);x=p.x-p.ty*g.off;y=p.y+p.tx*g.off;if(g.st==='move')y-=5*Math.sin(Math.PI*Math.min(1,g.age/.4));}
        dot(x,y,RAD[g.k],COL[g.k]);}
      /* labels */
      txt('steep valley',100,50,17,'#6b4f35','left','700');
      txt('waterfall',92,98,17,'#17395c','left','700');
      txt('bend',264,176,17,'#17395c','left','700');
      txt('mouth',318,266,17,'#17395c','left','700');
      txt('sea',470,166,17,'#ffffff','left','700');
      /* what has dropped so far */
      panel(372,36,144,92,'rgba(255,253,246,.92)');
      txt('Dropped so far',380,56,17,'#17395c','left','700');
      for(k=0;k<3;k++){dot(388,70+k*21,RAD[k]+1,COL[k]);txt(NAMES[k]+' '+S.drop[k],402,77+k*21,17,'#17395c','left','700');}
    }
    function drawCoast(){
      var i,x,y,Pp=P(),f,amp,a,pc,t,bt=BT(S.bn);
      ctx.fillStyle='#cfe3a4';ctx.fillRect(0,32,520,118);
      ctx.fillStyle='#4a9ad8';ctx.fillRect(0,150,520,138);
      ctx.fillStyle='rgba(190,230,250,.35)';ctx.beginPath();ctx.moveTo(165,150);ctx.lineTo(520,150);ctx.lineTo(520,288);ctx.lineTo(215,288);ctx.closePath();ctx.fill();
      /* waves roll in from the bottom */
      for(i=0;i<3;i++){
        f=((S.wt/Pp)+i/3)%1;y=286-f*136;a=Math.sin(Math.PI*f);
        ctx.strokeStyle='rgba(255,255,255,'+(.85*a)+')';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();
        for(x=8;x<=512;x+=8){amp=x<165?2+S.speed*2.2:2;var wy=y+Math.sin(x/16+S.wt*3+i)*amp;if(x===8)ctx.moveTo(x,wy);else ctx.lineTo(x,wy);}
        ctx.stroke();
      }
      /* the beach in the calm bay */
      ctx.fillStyle='#f2dca4';ctx.beginPath();ctx.moveTo(166,150);ctx.lineTo(520,150);ctx.lineTo(520,150+bt);ctx.bezierCurveTo(420,150+bt+6,300,150+bt-4,172,150+bt*.4);ctx.closePath();ctx.fill();
      /* pieces rolling along, turning from rock into sand */
      for(i=0;i<S.pieces.length;i++){
        pc=S.pieces[i];t=pc.t;
        x=(1-t)*(1-t)*pc.x0+2*(1-t)*t*pc.cx+t*t*pc.tx;y=(1-t)*(1-t)*pc.y0+2*(1-t)*t*pc.cy+t*t*pc.ty;
        var sz=6-2.5*t;ctx.fillStyle=mix('#8a7d70','#e6c26f',t);ctx.fillRect(x-sz/2,y-sz/2,sz,sz);
      }
      /* the headland */
      ctx.fillStyle='#857563';ctx.strokeStyle='#5f5345';ctx.lineWidth=3;ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(16,146);ctx.lineTo(26,190);ctx.lineTo(56,224-S.cut);ctx.lineTo(112,228-S.cut);ctx.lineTo(148,198);ctx.lineTo(164,146);ctx.closePath();ctx.fill();ctx.stroke();
      line2(40,176,92,190,'#85766a',3);line2(104,168,136,186,'#85766a',3);line2(60,206,96,212,'#85766a',3);
      txt('hard rock',34,166,17,'#fff8e8','left','800');
      if(S.splash>0){var sp=1-S.splash/.35;for(i=0;i<5;i++)dot(56+i*14,230-S.cut-sp*12-(i%2)*5,3+sp*3,'rgba(255,255,255,.85)');}
      txt('calm water',262,262,17,'#17395c','left','700');
      if(bt>=16)txt('beach',340,150+bt*.5+6,17,'#8a5a14','left','700');
      panel(316,34,200,54,'rgba(255,253,246,.92)');
      txt('Bits broken off: '+S.cn,326,55,17,'#17395c','left','700');
      txt('Beach sand added: '+S.bn,326,78,17,'#17395c','left','700');
    }
    api.onDraw(function(){
      ctx.fillStyle='#fbf3dc';ctx.fillRect(0,0,520,340);
      chips();
      if(S.coast)drawCoast();else drawRiver();
      var l1,l2;
      if(S.coast){
        l1='Water speed '+S.speed+': '+WAVE[S.speed-1];
        l2=S.pieces.length?'Waves roll the pieces along and grind them to sand.':(S.bn>0?'The sand settles in the calm water: a beach grows.':'Waves hit the rock. Watch what breaks off.');
      }else{
        l1='Water speed '+S.speed+': lifts '+andList(kindsAt(S.speed));
        if(S.running){var near=S.bed.some(function(g){return g.st==='drop'||(g.st==='move'&&g.u>LT-80);});l2=near?'At the sea the water slows and drops what it carries.':'The water lifts what it can carry.';}
        else l2=S.lastSpeed?runLine(S.lastSpeed):'Press Run and watch the grains.';
      }
      panel(4,291,512,46,'#fffdf6');
      txt(l1,14,311,17,'#17395c','left','800');
      txt(l2,14,330,17,'#46647f','left','700');
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){return E.pred==='fast'?'You said fast water can carry a pebble. Yes! In the toy, only the fastest water lifted the pebbles, along with the sand and mud.':'You said slow water. Hmm, let the map decide: in the toy, the slowest water left the pebbles and sand lying on the bed and lifted only mud.';}},
    {who:'ilyas',face:'smug',say:'{{erosion}} is when moving water wears rock and soil away, and picks up the pieces. Fast water is strong enough to carry pebbles, sand and mud all together.'},
    {who:'ilyas',face:'smug',say:'At the sea the river slows down and cannot hold on to the grains it carries, called its load. Dropping the load is {{deposition}}: the heavy pebbles drop first, then sand, and the light mud travels furthest.'},
    {who:'ilyas',face:'smug',say:'Run after run, the pile grows. After very many years it becomes a {{delta}}.'},
    {who:'ilyas',face:'smug',say:'A delta is a fan of sand and mud at the sea. The river drops its load there and splits into small streams. Real deltas take very many years. Our toy sped time up hugely.'},
    {who:'ilyas',face:'happy',say:'Those little {{mangrove}} trees grow in the salty mud of a delta. The Indus has a big delta with mangrove forests.'},
    {who:'ilyas',face:'smug',say:'In Pakistan Studies “The River’s Long Journey” you followed the Indus; today we see how it built its delta. Now dams and canals hold back much of its mud, so the delta is shrinking.'},
    {who:'inaya',face:'wow',say:'And now the sea, folks! The big wave rolls in... and it smashes the {{headland}}, the rocky point sticking out into the water!'},
    {who:'ilyas',face:'smug',say:'Waves wear that rock away bit by bit, over many years. The pieces roll along and grind into sand. In the calm bay, the sheltered curve of sea beside the rock, the sand settles and builds a beach.'},
    {who:'taimur',face:'wow',say:'So the sea did not eat my sand map! It carried the sand away and dropped it somewhere calm. Then my map is part of the beach!'},
    {who:'inaya',face:'smug',say:'Fast water lifts and takes away. Slow water drops it down to stay.'},
    {who:'topi',face:'cheer',say:'Fast water carries. Slow water drops. Topi had it upside down. Crest up now. Hoop!'}
  ],
  why:[
    {q:'But WHY does fast water carry more?',a:'Fast water has more push, so it can lift heavier pebbles. Slow water has little push, so it can lift only the lightest mud.'},
    {q:'Why does the river drop its load at the sea?',a:'The sea is wide and still, so the river slows down at its mouth. With no push left it drops the grains, heaviest first.'},
    {q:'Do waves really break a headland?',a:'Yes, but very slowly. Each wave takes off a tiny bit, and over many years the rock cracks and wears away. The toy was sped up hugely.'}
  ],
  turn:[
    {type:'teach',c:'erode-fast',q:'Topi says: “Slow water carries the most sand. It has more time. Hoop!” What do you tell Topi?',opts:['Fast water carries the most, and slow water drops its sand',{t:'Right, Topi: slow water has more time, so it carries most',m:'erode-slowcarry'},{t:'Water only wears land away. It never builds anything',m:'erode-wash'}],a:0,hint:'Think about which water lifted the pebbles in the toy, and which water dropped its load at the sea.',why:'Fast water has the push to carry sand. Slow water drops it, and that builds new land.'},
    {type:'num',c:'erode-fast',q:'In the river toy, how many kinds of grain can the fastest water carry?',a:3,unit:'kinds',min:0,max:5,step:1,wrong:{'1':'erode-slowcarry'},hint:'Set the toy to speed 3 and name what it lifts.',why:'Fast water lifts pebbles, sand and mud: 3 kinds. Slow water lifts mud only.'},
    {type:'order',c:'erode-build',q:'Put the journey of a grain of sand in order, from the fast river to the sea.',items:['Fast water picks the sand up','The river carries the sand along','The water slows down at the sea','The sand is dropped and piles up'],why:'Fast water picks the sand up and carries it. At the sea the water slows down, drops the sand, and it piles up.'},
    {c:'erode-build',q:'Where does a delta form?',opts:['Where the river meets the sea',{t:'Up in the hills at its start',m:'erode-source'},{t:'Where the water rushes fastest',m:'erode-fastdrop'}],a:0,hint:'Think about where the river slows down and drops its load.',why:'A delta forms at the river’s mouth, where the river slows down at the sea and drops its load.'},
    {c:'erode-fast',q:'Can sea waves really wear away hard rock, like a headland?',opts:['Yes, slowly, over very many years',{t:'No, rock is far too hard for waves',m:'erode-waves'},{t:'Yes, one big storm can flatten it at once',m:'erode-overnight'}],a:0,hint:'Remember the rock in the coast view. What happened to it, wave after wave?',why:'Each wave takes off a tiny bit. Over very many years, waves can wear hard rock away.'},
    {c:'erode-build',q:'How long does a new delta take to build?',opts:['Very many years, as mud settles bit by bit',{t:'One stormy night, as a wave dumps sand',m:'erode-overnight'},{t:'No time at all: it was always there',m:'erode-fixed'}],a:0,hint:'Our toy was sped up hugely. Real deltas are not.',why:'Real deltas build up slowly, over very many years. The toy only sped time up.'},
    {c:'erode-build',transfer:true,q:'A garden hose sprays hard on a sandy path. Further down the water slows on flat ground. What happens to the sand it carried?',opts:['The slow water drops it, and it piles up',{t:'It vanishes when the water slows down',m:'erode-gone'},{t:'The slow water carries even more sand than before',m:'erode-slowcarry'}],a:0,hint:'Where did the river in the toy drop its load: where it was fast, or where it slowed down?',why:'Water drops what it carries where it slows down. The sand piles up, like a tiny delta.'}
  ],
  more:[
    {c:'erode-fast',q:'After heavy rain, a stream rushes much faster than before. What is it likely to do now?',
      opts:['Carry bigger and heavier bits',{t:'Carry less, as it has less time',m:'erode-slowcarry'},'Carry nothing but clean water'],a:0,
      hint:'More speed means more push.',
      why:'Fast water has more push, so it can lift and carry heavier pieces.'},
    {c:'erode-fast',q:'Waves hit a rocky cliff every day. What is likely after very many years?',
      opts:[{t:'The cliff is the same, as rock wins',m:'erode-waves'},'The cliff is worn back bit by bit','The cliff grows, as waves add rock'],a:1,
      hint:'Each wave does a tiny bit.',
      why:'Each wave takes off a tiny bit of rock. Over very many years that adds up.'},
    {c:'erode-build',q:'A fast river flows into a still lake and slows down. What happens to the sand it was carrying?',
      opts:[{t:'It vanishes into the water',m:'erode-gone'},'It gets carried even faster','It drops and piles up there'],a:2,
      hint:'Slow water has little push.',
      why:'When water slows down it drops its load, so the sand piles up.'},
    {c:'erode-build',q:'A beach has been there for many years. Will it always stay the same shape?',
      opts:['No, water can add sand or take it away',{t:'Yes, a built beach is finished for good',m:'erode-fixed'},'Yes, moving water never shifts sand'],a:0,
      hint:'Does the water ever stop moving sand?',
      why:'Beaches grow and shrink as water drops sand and carries it away. Most days the change is small, but a storm can move a lot.'}
  ],
  recall:[
    {c:'plate-layers',q:'Which sentence about the layers of the Earth is right?',opts:['The crust is the thinnest layer',{t:'The mantle is a sea of liquid lava',m:'plate-lava'},{t:'The crust is the thickest layer',m:'plate-crust'}],a:0,hint:'Think of the shell on a boiled egg.',why:'The crust is the thin outside skin of the Earth. The mantle under it is mostly solid rock that flows very slowly.'},
    {c:'forest-types',q:'Which sentence about forests is right?',opts:['Mangroves guard the coast by the sea',{t:'Trees are only useful for making wood',m:'forest-wood'},{t:'Mangroves grow best on mountain tops',m:'forest-mangrove'}],a:0,hint:'Mangroves are trees that live in salty water.',why:'Mangroves grow by the sea and guard the coast. Forests also give shade, food, clean water and homes for animals.'},
    {c:'cycle-loop',q:'Monsoon rain soaks into a field. Is that water lost for good?',opts:['No, it can flow to a river or sea',{t:'Yes, soaked-in water is gone for good',m:'cycle-lost'},{t:'Yes, the next rain is brand-new water',m:'cycle-new'}],a:0,hint:'Water keeps going round and round.',why:'Water that soaks in can flow on to a river or the sea, and then it goes round the water trip again.'}
  ],
  gadget:{id:'sandSieve',name:'Sand Sieve',line:'A sieve for sorting pebbles, sand and mud. Taimur plans to sieve his sand map back together.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'Fast water picks up and carries rocks and sand. Slow water drops them, and that builds beaches and deltas.'},
    {who:'narrator',scene:'globeRoom',say:'Back in the globe room that evening, Ilyas Sahib turns the old globe slowly. The Indus delta, a green and blue fan of land and sea, faces the lamp.'},
    {who:'narrator',fx:'ding',say:'Ding! A third note rings out from inside the globe, soft and wavy, like water slowing down.'},
    {who:'narrator',say:'Express crawls in last. A little fan of sand has dried on his shell, a tiny delta, with one leaf standing up for a mangrove.'},
    {who:'narrator',say:'Ilyas Sahib’s phone buzzes on the table. It is Dr Junaid, calling from far away.'},
    {who:'junaid',radio:true,face:'cheer',say:'Dr Junaid here! Even my phone is cold. I hear the globe played a third note. Do not turn it again without me. I am coming in person, with three jumpers!'},
    {who:'taimur',face:'wow',say:'THREE jumpers? How will his arms fit inside?'}
  ],teaser:'Coming next: Hot Rainforest, Frozen Antarctica'}
});
})();
