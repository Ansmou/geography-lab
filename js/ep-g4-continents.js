/* World 4 "Our Whole Planet", chapter 1 (4.1): Seven Continents, Five Oceans. Canvas toy: tap each land and sea on a flat sketch of the world to name it, then find Pakistan.
   Case: The Case of the Silent Music Globe, note one (Asia). No country borders anywhere; Pakistan is only a glowing dot. */
(function(){
PL.word({id:'continent',w:'continent',say:'KON-tin-ent',room:'4.1',mean:'One of the giant lands of the Earth. Most continents hold many countries. A continent is not a country itself.',ex:'Pakistan is a country in the continent of Asia.',root:'From a Latin word for holding together, because a continent is land that holds together.',formal:'A continent is one of the Earth’s very large landmasses. Most maps count seven.',ur:'براعظم'});
PL.word({id:'ocean',w:'ocean',say:'OH-shun',room:'4.1',mean:'One of the giant seas that cover most of the Earth. They are all joined together.',ex:'The Pacific is the largest ocean.',root:'From a Greek word for the great river that the old Greeks thought circled the world.',formal:'An ocean is a very large body of salt water. Most maps count five.',ur:'سمندر'});

NEXT.concept({id:'world-seven',name:'Seven continents and five oceans',world:'g4',room:'4.1',sum:'Most maps count seven continents (giant lands, and most hold many countries) and five oceans (giant seas, all joined together). The Pacific is the largest.',dinner:'Can you name a continent, an ocean and a country? Which of the three is the biggest?',home:'Look at a globe or a world map and say the name of every continent and ocean you can find.'});
NEXT.concept({id:'world-asia',name:'Pakistan is in Asia',world:'g4',room:'4.1',sum:'Pakistan is a country in the continent of Asia. Its coast is on the Arabian Sea, which is a part of the Indian Ocean.',dinner:'Which ocean is the closest one to our home? Is it the Pacific?',home:'Find Pakistan on a globe, then trace your finger down to the sea beside it and say its name.'});

NEXT.misc({id:'world-country',c:'world-seven',kid:'Picture one giant land with many countries inside: that is a continent. Pakistan is one country inside the continent of Asia.',parent:'Children often treat continents and countries as the same kind of thing.',talk:'Ask: is Asia a country or a continent? Name one country inside it.'});
NEXT.misc({id:'world-atlantic',c:'world-seven',kid:'Many people first think the Atlantic is the biggest ocean. It is the second biggest. The Pacific is the largest, bigger than all the land put together.',parent:'Children often guess the Atlantic is the largest because it is the best known.',talk:'Ask: which ocean wraps round both edges of a flat world map?'});
NEXT.misc({id:'world-arabian',c:'world-asia',kid:'The Arabian Sea is a part of the Indian Ocean, the part that is beside Pakistan. It is not an ocean of its own.',parent:'Children often count a named sea as an extra ocean.',talk:'Ask: which big ocean is the Arabian Sea part of?'});
NEXT.misc({id:'world-pacific',c:'world-asia',kid:'It is easy to think Pakistan is beside the Pacific. That ocean is on the far side of Asia. Pakistan’s coast is on the Arabian Sea, part of the Indian Ocean.',parent:'Children often name the Pacific because it is the ocean they have heard of most.',talk:'Ask: which side of Asia is Pakistan on, the east or the south-west?'});
NEXT.misc({id:'world-ice',c:'world-seven',kid:'Imagine digging down through Antarctica’s thick ice. You would reach real land and rock, so it is a continent, not just floating ice.',parent:'Children often think a frozen place cannot be a continent.',talk:'Ask: is there land under the ice at the bottom of the world?'});
NEXT.misc({id:'world-arctic',c:'world-seven',kid:'The two names sound alike, so you are not alone if you mix them up. The Arctic is an ocean round the North Pole. Antarctica is a continent round the South Pole.',parent:'Children often mix up the two polar names.',talk:'Ask: which polar place is land, and which is sea with ice on it?'});
NEXT.misc({id:'world-mix',c:'world-seven',kid:'Most maps count seven continents (the lands) and five oceans (the seas). Seven for land, five for sea.',parent:'Children often swap the count of continents and oceans.',talk:'Ask: how many lands and how many seas does a world map show?'});
NEXT.misc({id:'world-small',c:'world-seven',kid:'A common idea is that the ocean near us must be small. The Indian Ocean is big, the third largest. The Arctic is the smallest ocean.',parent:'Children often judge an ocean’s size by how close it is.',talk:'Ask: which ocean is the thin one at the very top of the map?'});

NEXT.episode({
  id:'g4-continents',title:'Seven Continents, Five Oceans',world:'g4',room:'4.1',age:'8+',
  serial:'The Case of the Silent Music Globe',opener:'An old globe with a music box inside, silent for fifty years. Can you turn the world the right way?',
  scene:'globeRoom',sky:'dusk',
  concepts:['world-seven','world-asia'],words:['continent','ocean'],
  hook:[
    {who:'taimur',face:'wow',say:'Wait, wait, wait! Did that globe just go PING?'},
    {who:'ilyas',face:'happy',say:'Ah... ah... ACHOO! Fifty years of dust in one blow. That was a sneeze with a very long history.'},
    {who:'inaya',face:'think',say:'Look! A note on the stand, in faded ink. It says: “I play when the world is turned the right way.”'},
    {who:'narrator',say:'Ilyas Sahib switches on the old station radio. It hisses and crackles, and then a shivering voice comes through.'},
    {who:'junaid',radio:true,face:'cheer',say:'Dr Junaid here, calling from far away. Brrr! Even my radio is cold. A penguin would call this a warm day. Name the big lands and big seas on your globe, and let the music box sing!'},
    {who:'inaya',face:'smug',say:'Easy! The biggest sea of all is the Atlantic. I am sure. Write it down.'},
    {who:'topi',face:'smug',say:'Asia is a country. Topi has visited it. Hoop!'},
    {who:'ilyas',face:'think',say:'Hmm, let the map decide. Here is the globe flattened into a sketch: only land and sea, with no lines between countries. Tap each shape to name it.'}
  ],
  predict:{q:'Which is usually bigger on a world map: a continent (one of the giant named lands) or a single country?',c:'world-seven',truth:'continent',opts:[
    {k:'continent',label:'A continent',icon:'<svg viewBox="0 0 100 100"><path d="M14 40 Q22 14 52 18 Q82 14 90 42 Q92 70 64 84 Q44 92 28 76 Q10 62 14 40Z" fill="#e9a15b" stroke="#8a5530" stroke-width="3"/><path d="M40 22 L46 50 L30 74 M46 50 L72 44 M72 44 L76 80" fill="none" stroke="#fff6dc" stroke-width="3"/></svg>'},
    {k:'country',label:'A country',icon:'<svg viewBox="0 0 100 100"><path d="M36 38 Q44 28 58 34 Q68 42 62 56 Q50 66 38 58 Q30 48 36 38Z" fill="#e9a15b" stroke="#8a5530" stroke-width="3"/></svg>',m:'world-country'}]},
  toyTip:'Tap each giant land (a continent) and each giant sea (an ocean) to name it. Then press Find Pakistan. It is a sketch, not to scale.',
  toy:function(api){
    var S=api.state;
    var MX=10,MY=42,MW=500,MH=244;
    function X(lon){return MX+(lon+180)*500/360;}
    function Y(lat){return 66+(72-lat)*1.297;}
    /* simple sketch outlines, written as longitude, latitude pairs; a continent can be a few shapes with one name */
    var RAW={
      namerica:[-166,66,-156,71,-140,70,-125,70,-110,72,-95,71,-85,69,-82,66,-70,62,-62,58,-56,52,-65,46,-70,42,-74,39,-76,35,-81,31,-80,26,-83,29,-89,30,-94,29,-97,26,-97,21,-94,18,-91,19,-87,21,-88,16,-84,15,-83,10,-79,8.5,-80,7.5,-84,9,-88,13,-92,14.5,-97,16,-105,19,-109,25,-114,31,-117,32,-121,35,-124,40,-124,47,-130,53,-137,58,-148,60,-153,58,-162,58,-165,62],
      samerica:[-77,8.5,-72,12,-65,10.5,-60,8,-52,5,-50,0,-45,-2,-35,-5,-35,-9,-39,-14,-40,-20,-48,-26,-53,-34,-58,-38,-63,-41,-65,-47,-68,-52,-70,-55,-74,-52,-73,-44,-72,-37,-71,-30,-70,-20,-76,-14,-81,-6,-80,0,-78,3],
      europe:[-10,37,-9,43,-2,44,-1,46,-5,48.5,2,51,8,54,9,57,5,60,5,62,14,67,20,70,28,71,40,67,60,69,60,60,58,52,52,50,48,46,40,44,41,41.5,29,41,26,40,24,38,22,37,20,40,18,40,16,38,15,40,12,42,8,44,3,43,0,39,-2,37,-6,36],
      asia:[60,69,75,72,100,72,120,72,140,72,160,70,172,68,180,65,180,64,170,60,163,58,160,53,156,51,156,57,150,59,141,54,140,48,135,43,130,42,129,35,126,35,125,39,121,40,120,37,122,33,120,28,115,23,108,21.5,106,17,109,12,105,9,100,13,100,7,103,1.5,98,8,98,16,94,17,91,22,87,21,80,15,80,10,77,8,73,17,72,21,68,23,66,25.5,61,25,57,25.5,56,27,52,27.5,50,30,48,29,50,26,56,24,59,22,57,19,52,16,45,13,43,13,39,21,35,28,34,29.5,35,33,36,36,30,36.5,27,37.5,26,40,29,41,41,41.5,40,44,48,46,52,50,58,52,60,60],
      africa:[-17,21,-13,28,-9,32,-6,35.5,10,37,11,33,20,31,25,32,32,31.5,33,28,36,22,38,18,43,12,51,12,51,10,48,5,41,-2,40,-10,40,-15,35,-20,35,-25,32,-29,28,-33,20,-35,18,-33,15,-27,12,-17,13,-10,9,-1,9,4,5,6,-4,5,-8,4.5,-13,8,-17,14],
      australia:[114,-22,122,-18,130,-12,136,-12,137,-16,142,-11,146,-18,153,-26,151,-34,147,-39,141,-38,135,-34,131,-31,124,-34,116,-35,113,-26]
    };
    function px(a){var o=[];for(var i=0;i<a.length;i+=2)o.push([X(a[i]),Y(a[i+1])]);return o;}
    var POLY={};Object.keys(RAW).forEach(function(k){POLY[k]=px(RAW[k]);});
    POLY.antarctica=[[10,266],[60,258],[120,264],[180,258],[250,262],[320,258],[390,264],[450,258],[510,264],[510,286],[10,286]];
    var CONT=[
      {id:'asia',col:'#e9a15b',lab:[[400,95]],fact:'Asia: the biggest continent. Pakistan is in it.'},
      {id:'africa',col:'#e6c35c',lab:[[288,150]],fact:'Africa: the second biggest continent.'},
      {id:'namerica',col:'#7fc26a',lab:[[121,98,'North','America']],fact:'North America: it joins South America by a thin neck of land.'},
      {id:'samerica',col:'#a6d46a',lab:[[177,172,'South','America']],fact:'South America: home of the great Amazon rainforest.'},
      {id:'antarctica',col:'#f4f8fb',lab:[[260,275]],fact:'Antarctica: the coldest, windiest, driest continent.'},
      {id:'europe',col:'#c58bd6',lab:[[284,88]],fact:'Europe: one of the smaller continents, joined to Asia.'},
      {id:'australia',col:'#e8836f',lab:[[446,192]],fact:'Australia (also called Oceania): the smallest continent.'}
    ];
    var NAME={asia:'Asia',africa:'Africa',namerica:'North America',samerica:'South America',antarctica:'Antarctica',europe:'Europe',australia:'Australia'};
    var OCN=[
      {id:'arctic',nm:'Arctic Ocean',col:'#a9dcf0',lab:[[260,57,'Arctic Ocean']],fact:'Arctic Ocean: the smallest ocean, round the North Pole.'},
      {id:'pacific',nm:'Pacific Ocean',col:'#5fb0ea',lab:[[62,165,'Pacific','Ocean'],[478,224,'Pacific']],fact:'Pacific Ocean: the largest ocean. It wraps round both edges of this sketch!'},
      {id:'atlantic',nm:'Atlantic Ocean',col:'#86d0d6',lab:[[212,100,'Atlantic','Ocean']],fact:'Atlantic Ocean: between the Americas on one side and Europe and Africa on the other.'},
      {id:'indian',nm:'Indian Ocean',col:'#8fa8ee',lab:[[372,205,'Indian','Ocean']],fact:'Indian Ocean: the sea south of Asia, between Africa and Australia.'},
      {id:'southern',nm:'Southern Ocean',col:'#b4c6f0',lab:[[270,248,'Southern Ocean']],fact:'Southern Ocean: the cold sea all round Antarctica.'}
    ];
    var ORDER=['asia','pacific','africa','atlantic','namerica','indian','samerica','southern','europe','arctic','australia','antarctica'];
    var PX=X(69),PY=Y(28),AX=349,AY=137;
    S.named={};S.nc=0;S.no=0;S.pak=false;S.sel=null;S.selT=0;S.msg='';S.t=0;S.auto=false;S.autoT=0;S.helped=false;S.done=false;
    function inPoly(p,x,y){var c=false;for(var i=0,j=p.length-1;i<p.length;j=i++){if(((p[i][1]>y)!==(p[j][1]>y))&&(x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0]))c=!c;}return c;}
    function contAt(x,y){
      if(inPoly(POLY.asia,x,y))return 'asia';
      var ks=['europe','africa','namerica','samerica','australia','antarctica'];
      for(var i=0;i<ks.length;i++)if(inPoly(POLY[ks[i]],x,y))return ks[i];
      return null;
    }
    /* which ocean a sea point belongs to: west of the Americas is Pacific, east of them is Atlantic; the Indian Ocean runs from
       Africa east to about 100 degrees (north of the equator), 125 (just south) or 147 (south of Australia) */
    function lonOf(x){return (x-MX)*360/MW-180;}
    function latOf(y){return 72-(y-66)/1.297;}
    function inAmericas(x,y){return inPoly(POLY.namerica,x,y)||inPoly(POLY.samerica,x,y);}
    function classify(x,y,eastOfAmericas){
      if(x>=250&&x<=340&&y>=100&&y<=124)return 'small';
      if(y<66)return 'arctic';
      if(y>=234)return 'southern';
      var lon=lonOf(x),lat=latOf(y);
      if(lon<20)return eastOfAmericas?'atlantic':'pacific';
      var B=lat>=0?100:(lat>-12?125:147);
      return lon<B?'indian':'pacific';
    }
    function oceanAt(x,y){
      if(x<MX||x>MX+MW||y<MY||y>MY+MH)return null;
      var east=false;for(var xx=x-2;xx>=MX;xx-=3)if(inAmericas(xx,y)){east=true;break;}
      return classify(x,y,east);
    }
    /* the ocean colours, worked out once as strips of small squares */
    var RUNS={};OCN.forEach(function(o){RUNS[o.id]=[];});
    (function(){var G=4,x,y;for(y=MY;y<MY+MH;y+=G){var east=false,cur=null,x0=0;
      for(x=MX;x<=MX+MW;x+=G){var id=null;
        if(x<MX+MW){if(inAmericas(x+G/2,y+G/2))east=true;id=classify(x+G/2,y+G/2,east);if(id==='small')id=null;}
        if(id!==cur){if(cur)RUNS[cur].push([x0,y,x-x0,G]);cur=id;x0=x;}
      }}})();
    function find(id){for(var i=0;i<CONT.length;i++)if(CONT[i].id===id){CONT[i].k='c';return CONT[i];}for(var j=0;j<OCN.length;j++)if(OCN[j].id===id){OCN[j].k='o';return OCN[j];}return null;}
    function check(){
      if(S.done||S.nc<7||S.no<5||!S.pak)return;
      S.done=true;if(window.SFX&&SFX.tada)SFX.tada();
      api.ran({c:S.nc,o:S.no,helped:S.helped});
      api.say('Every land and sea is named, and Pakistan is found. Look at the whole world at once!');
    }
    function nameIt(id,extra){
      var o=find(id);if(!o)return;
      if(!S.named[id]){S.named[id]=true;if(o.k==='c')S.nc++;else S.no++;if(window.SFX&&SFX.pop)SFX.pop();}
      S.sel=id;S.selT=0;S.msg=extra||o.fact;check();
    }
    function tap(x,y){
      var id=contAt(x,y);
      if(!id){id=oceanAt(x,y);if(id==='small'){S.msg='That small sea sits between two lands. Tap a big blue ocean, or a land.';return;}}
      if(!id)return;
      if(id==='indian'&&S.pak&&Math.hypot(x-AX,y-AY)<20){nameIt('indian','The Arabian Sea is a part of the Indian Ocean. It is the sea beside Pakistan.');return;}
      nameIt(id);
    }
    api.button('Find Pakistan',function(){
      S.pak=true;S.msg='Pakistan is a country inside Asia, beside the Arabian Sea. That sea is part of the Indian Ocean.';check();
    },'go big');
    api.button('Name them for me',function(){S.auto=true;S.autoT=0;S.helped=true;});
    api.button('Start again',function(){S.named={};S.nc=0;S.no=0;S.pak=false;S.sel=null;S.msg='';S.auto=false;S.autoT=0;S.helped=false;S.done=false;});
    api.onPointer({down:function(x,y){if(S.auto)return;tap(x,y);}});
    api.onTick(function(dt){
      S.t+=dt;S.selT+=dt;
      if(S.auto){
        S.autoT+=dt;
        if(S.autoT>.45){S.autoT=0;
          var nx=null;for(var i=0;i<ORDER.length;i++)if(!S.named[ORDER[i]]){nx=ORDER[i];break;}
          if(nx)nameIt(nx);
          else{S.auto=false;S.pak=true;S.msg='Pakistan is a country inside Asia, beside the Arabian Sea. That sea is part of the Indian Ocean.';check();}
        }
      }
    });
    function polyPath(p){ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(var i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);ctx.closePath();}
    function halo(s,x,y,sz,col){ctx.font='800 '+sz+'px Quicksand, sans-serif';ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=5;ctx.strokeStyle='rgba(255,253,246,.92)';ctx.strokeText(s,x,y);ctx.fillStyle=col||'#17395c';ctx.fillText(s,x,y);ctx.textAlign='left';}
    function label(l,named,nm){
      var x=l[0],y=l[1];
      if(!named){halo('?',x,y+8,26,'#c4630a');return;}
      if(l.length>3){halo(l[2],x,y-4,17);halo(l[3],x,y+16,17);}
      else halo(l[2]||nm,x,y+6,17);
    }
    api.onDraw(function(){
      var pulse=.5+.5*Math.sin(S.t*6),i,j;
      ctx.fillStyle='#fbf3dc';ctx.fillRect(0,0,520,340);
      txt('Continents '+S.nc+'/7',10,26,17,S.nc>=7?'#2e8b3e':'#17395c','left','800');
      txt('a sketch, not to scale',260,26,17,'#46647f','center','700');
      txt('Oceans '+S.no+'/5',510,26,17,S.no>=5?'#2e8b3e':'#17395c','right','800');
      /* the sea */
      ctx.fillStyle='#d6ecf8';ctx.fillRect(MX,MY,MW,MH);
      for(i=0;i<OCN.length;i++){
        var oc=OCN[i];
        var rs=RUNS[oc.id];
        if(S.named[oc.id]){ctx.fillStyle=oc.col;for(j=0;j<rs.length;j++)ctx.fillRect(rs[j][0],rs[j][1],rs[j][2],rs[j][3]);}
        if(S.sel===oc.id){ctx.fillStyle='rgba(255,255,255,'+(.15+.3*pulse)+')';for(j=0;j<rs.length;j++)ctx.fillRect(rs[j][0],rs[j][1],rs[j][2],rs[j][3]);}
      }
      /* the lands */
      var ks=['namerica','samerica','europe','africa','asia','australia','antarctica'];
      for(i=0;i<ks.length;i++){
        var cd=find(ks[i]);polyPath(POLY[ks[i]]);
        ctx.fillStyle=S.named[ks[i]]?cd.col:'#efe3c4';ctx.fill();ctx.strokeStyle='#7a6a4a';ctx.lineWidth=1.5;ctx.stroke();
      }
      if(S.sel&&NAME[S.sel]){polyPath(POLY[S.sel]);ctx.strokeStyle='rgba(242,165,22,'+(.55+.45*pulse)+')';ctx.lineWidth=4;ctx.stroke();}
      ctx.strokeStyle='#2e6ea8';ctx.lineWidth=2;ctx.strokeRect(MX,MY,MW,MH);
      /* names, or question marks that invite a tap */
      for(i=0;i<CONT.length;i++)for(j=0;j<CONT[i].lab.length;j++)label(CONT[i].lab[j],S.named[CONT[i].id],NAME[CONT[i].id]);
      for(i=0;i<OCN.length;i++)for(j=0;j<OCN[i].lab.length;j++)label(OCN[i].lab[j],S.named[OCN[i].id],OCN[i].nm);
      /* Pakistan: one glowing dot, no outline */
      if(S.pak){
        circ(PX,PY,10+8*pulse,'rgba(226,87,76,.25)',null);
        circ(PX,PY,6,'#e2574c','#ffffff',2);
        line2(PX+7,PY+2,396,128,'#e2574c',2);
        halo('Pakistan',430,134,17,'#b3261e');
        ctx.setLineDash([4,4]);circ(AX,AY,16,null,'#e2574c',2);ctx.setLineDash([]);
        line2(AX+10,AY+11,362,158,'#e2574c',2);
        halo('Arabian Sea',404,164,17,'#b3261e');
      }
      /* the caption */
      var c=S.msg;
      if(!c){c=(S.nc>=7&&S.no>=5)?'All twelve are named. Now press Find Pakistan.':'Tap a ? to name that land or sea. Twelve places to find.';}
      ctx.font='700 17px Quicksand, sans-serif';ctx.fillStyle='#17395c';ctx.textAlign='left';wrap(c,10,308,496,20);
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){return (E.pred==='continent'?'You said a continent. Yes! ':'You said a country. Hmm, let the map decide: ')+'Pakistan is a country, and so are many others. Nearly all of them fit inside one giant land, and Asia is one of those.';}},
    {who:'ilyas',face:'smug',say:'A {{continent}} is one of the giant lands of the Earth, and most of them hold many countries. Most maps show Asia, Africa, North America, South America, Antarctica, Europe and Australia.'},
    {who:'ilyas',face:'smug',say:'An {{ocean}} is one of the giant seas. The Pacific, Atlantic, Indian, Southern and Arctic all join up into one big sea of the world.'},
    {who:'inaya',face:'wow',say:'The Pacific is HUGE! It wraps round both edges of the sketch. My Atlantic was nowhere near. One slip on the score sheet. Ha ha!'},
    {who:'ilyas',face:'smug',say:'Now your glowing dot. Pakistan is a country in south Asia, beside the Arabian Sea. The Arabian Sea is part of the Indian Ocean, not an ocean of its own.'},
    {who:'topi',face:'cheer',say:'Asia is a continent with many countries inside. Topi has visited some of them. Crest up. Hoop!'},
    {who:'taimur',face:'wow',say:'Can I add Biscuitland? It is a continent made of biscuits, with a tea ocean all round it.'},
    {who:'ilyas',face:'happy',say:'Hmm. A lovely map. But the real sea has no room left, and the biscuits would go soggy.'},
    {who:'junaid',radio:true,face:'cheer',say:'Bravo! Even a penguin would be impressed, and penguins are hard to impress. Brrr! I will go and stand near a kettle.'},
    {who:'narrator',fx:'ding',say:'Ilyas turns the old globe until Asia faces the lamp. DING! A clear, sweet note rings out of the stand. One note of the tune is awake.'}
  ],
  why:[
    {q:'But WHY do some maps count a different number of continents?',a:'People choose names so that everyone can share maps. Most maps count seven. A few join North and South America into one, so check how your map counts.'},
    {q:'Why is the Pacific so huge?',a:'It covers more of the Earth than any other ocean, and it wraps round the back of a real globe. It is bigger than all the land put together.'},
    {q:'Antarctica is covered in ice. Is it really a continent?',a:'Yes. Under the thick ice there is real land and rock. The Arctic is different: it is an ocean, with ice floating on the sea.'},
    {q:'Why does the sea by Pakistan have its own name, the Arabian Sea?',a:'Parts of an ocean near the land often get a local name. The Arabian Sea is the part of the Indian Ocean beside Pakistan.'}
  ],
  turn:[
    {c:'world-asia',q:'Pakistan has a coast on the Arabian Sea. Which ocean is the Arabian Sea part of?',opts:['The Indian Ocean',{t:'The Pacific Ocean',m:'world-pacific'},{t:'It is its own ocean',m:'world-arabian'}],a:0,hint:'Look at the dashed ring on the sketch. Which ocean is it in?',why:'The Arabian Sea is part of the Indian Ocean. The Pacific is on the far side of Asia.'},
    {type:'num',c:'world-seven',q:'Most maps count how many oceans?',a:5,unit:'oceans',min:0,max:10,step:1,wrong:{'6':'world-arabian','7':'world-mix'},hint:'Count the blue names you tapped on the sketch.',why:'Most maps count five oceans: Pacific, Atlantic, Indian, Southern and Arctic. The Arabian Sea is only part of the Indian Ocean.'},
    {type:'fill',c:'world-seven',q:'A giant land like Africa or Asia, with many countries inside, is called a ___.',bank:['continent','ocean',{t:'country',m:'world-country'}],a:'continent',uses:['continent'],hint:'A country sits inside it. Which word names the giant land?',why:'A continent is a giant land, and most hold many countries. An ocean is a giant sea.'},
    {c:'world-seven',q:'Which continent is the coldest, windiest and driest of all?',opts:['Antarctica, round the South Pole',{t:'The Arctic, round the North Pole',m:'world-arctic'},'Africa, because it is so big'],a:0,hint:'Junaid worked at the very bottom of the world.',why:'Antarctica is the coldest, windiest, driest continent. The Arctic is an ocean, not a continent.'},
    {type:'teach',c:'world-seven',q:'Topi asks: “How many continents and oceans do most maps show, and where is Pakistan?” What do you tell him?',opts:['Seven continents and five oceans; Pakistan is a country in Asia',{t:'Asia is a country, so Pakistan is just a town inside it',m:'world-country'},{t:'Seven continents, five oceans; the Atlantic is the biggest',m:'world-atlantic'}],a:0,hint:'Think of the counters on the sketch, and the Pacific.',why:'Most maps count seven continents and five oceans. Pakistan is a country in the continent of Asia. The Pacific is the largest ocean.'},
    {c:'world-seven',hard:true,q:'Which is the smallest of the oceans?',opts:['The Arctic Ocean',{t:'The Indian Ocean',m:'world-small'},'The Southern Ocean'],a:0,hint:'Look at the thin blue strip at the very top of the sketch.',why:'The Arctic Ocean, round the North Pole, is the smallest. The Indian Ocean is the third largest.'},
    {c:'world-seven',transfer:true,q:'A world jigsaw has one big land piece for each continent that most maps show. How many land pieces is that?',opts:['Seven',{t:'Five',m:'world-mix'},{t:'Six',m:'world-ice'}],a:0,hint:'Count the lands you named on the sketch.',why:'Most maps show seven continents, and Antarctica is one of them. Five is the number of oceans.'}
  ],
  more:[
    {c:'world-seven',q:'Which of these is an ocean, not a continent?',
      opts:[{t:'Antarctica',m:'world-arctic'},'Australia','The Arctic'],a:2,
      hint:'One of them is a sea round a pole.',
      why:'The Arctic is an ocean round the North Pole. Antarctica and Australia are continents.'},
    {c:'world-seven',q:'Under the thick ice of Antarctica, what would you find?',
      opts:[{t:'Only sea water, so it is an ocean',m:'world-ice'},'Real land and rock, so it is a continent',{t:'Just more ice floating, so it is not land',m:'world-ice'}],a:1,
      hint:'A continent is a giant land.',
      why:'Antarctica has land and rock under its ice, so it is a continent.'},
    {c:'world-asia',q:'A boat sets off from Pakistan’s coast. Where is it sailing first?',
      opts:['The Arabian Sea',{t:'The Pacific Ocean',m:'world-pacific'},'The Atlantic Ocean'],a:0,
      hint:'Think of the sea beside Pakistan.',
      why:'Pakistan’s coast is on the Arabian Sea, which is part of the Indian Ocean.'},
    {c:'world-asia',q:'Which pair gives Pakistan’s continent and the ocean by its coast?',
      opts:[{t:'Asia and the Pacific Ocean',m:'world-pacific'},'Asia and the Indian Ocean','Africa and the Indian Ocean'],a:1,
      hint:'The Arabian Sea is part of this ocean.',
      why:'Pakistan is in Asia, and its coast is on the Arabian Sea, part of the Indian Ocean.'}
  ],
  recall:[
    {c:'jobs-sectors',q:'A shopkeeper sells rice and soap from a stall in the market. Which sector is his job in?',opts:['Tertiary, as it is a service',{t:'Secondary, because he sells things',m:'jobs-shop'},{t:'Primary, because his stall is outdoors',m:'jobs-outdoor'}],a:0,hint:'Primary takes from nature, secondary makes things, tertiary helps people.',why:'A shopkeeper gives a service to people, so the job is tertiary. Working outdoors or selling things does not make it primary or secondary.'},
    {c:'latlong-hemi',q:'Which two hemispheres is Pakistan in?',opts:['Northern and eastern',{t:'Southern and eastern',m:'latlong-south'},'Northern and western'],a:0,hint:'The equator splits north from south. Is Pakistan above it or below it?',why:'Pakistan is north of the equator and east of the 0° line, so it is in the northern and eastern hemispheres.'},
    {c:'dir-eight',q:'A compass has eight points. Which point is halfway between north and east?',opts:['North-east',{t:'North-west',m:'dir-swap'},{t:'East-north',m:'dir-order'}],a:0,hint:'In-between points say north or south first, then east or west.',why:'North-east sits halfway between north and east. The in-between points always start with north or south.'}
  ],
  gadget:{id:'miniGlobe',name:'Mini Globe',line:'A little globe that spins. Taimur asks if Biscuitland fits on it.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'Most maps count seven continents and five oceans, and Pakistan is in Asia, by the Indian Ocean. That is note one of the tune.'},
    {who:'narrator',say:'Express crawls in last, a blue paper boat on his shell, as if he had sailed across the Pacific.'},
    {who:'narrator',say:'Inaya leans close to the globe in the lamplight. A thin line is drawn right round it, like a crack in an eggshell.'},
    {who:'inaya',face:'think',say:'Why is our world drawn cracked, like an egg?'}
  ],teaser:'Coming next: The Cracked Egg Planet'}
});
})();
