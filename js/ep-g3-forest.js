/* World 3 "People and Resources", chapter 1 (3.1): Trees That Work Hard. Canvas toy: a pretend hill of 10 trees above a river. Cut, plant, rain.
   Case: The Case of the Mixed-Up Cargo, crate one (baby trees for the tree nursery). Guest: Mehboob. */
(function(){
PL.word({id:'deforestation',w:'deforestation',say:'dee-FOR-iss-TAY-shun',room:'3.1',mean:'Cutting down so many trees that a forest is lost.',ex:'Deforestation left the hill above the road almost bare.',root:'From "de-", meaning away, and "forest": to take the forest away.',ur:'جنگلات کی کٹائی',formal:'Deforestation is the clearing of forest, usually for wood or to make room for farms, roads or buildings.'});
PL.word({id:'mangrove',w:'mangrove',say:'MAN-grohv',room:'3.1',mean:'A tree that grows in salty water on a muddy coast. Its tangled roots stand in the water.',ex:'Young fish hide among the mangrove roots near the coast.',root:'Maybe from an old word for a tree, joined to "grove", a small wood.',ur:'تمر کا درخت',formal:'Mangroves are salt-tolerant trees of muddy tropical coasts. Their roots protect the shore and shelter young fish.'});
PL.word({id:'soil-erosion',w:'soil erosion',say:'SOYL ee-ROH-zhun',room:'3.1',mean:'When rain or wind wears soil away and carries it off somewhere else.',ex:'Soil erosion turned the river brown after the storm.',root:'Erosion comes from a Latin word meaning to gnaw away.',ur:'مٹی کا کٹاؤ',formal:'Soil erosion is the removal of topsoil by water or wind. It is faster where plants no longer cover the ground.'});

NEXT.concept({id:'forest-soil',name:'Tree roots hold the soil',world:'g3',room:'3.1',sum:'Tree roots hold soil in place. When too many trees are cut, rain washes the soil down into the river, and new trees take years to grow back.',dinner:'Why is a river often brown after a big storm on a bare hillside?',home:'Fill two trays with soil, and press a handful of grass onto one. Tilt both trays and sprinkle water. Which tray loses more soil?'});
NEXT.concept({id:'forest-types',name:'Pakistan’s forests and what they give',world:'g3',room:'3.1',sum:'Pakistan has mountain, river, scrub, planted and mangrove forests. Forests give wood, fruit, shade, homes for animals and clean water, and mangroves guard the coast. About 5% of the land is forest.',dinner:'Which forest would you visit near the sea? Which one in the northern mountains?',home:'Collect five things that come from trees, such as paper, a pencil and a fruit, and sort them by what part of the tree gave them.'});

NEXT.misc({id:'forest-nodiff',c:'forest-soil',kid:'It is easy to think trees make no difference to the soil. Roots hold soil like little fingers, so a bare slope loses much more soil in the rain.',parent:'Children often think soil stays put by itself.',talk:'Ask: what do you think holds a sandcastle together? What holds a hill together?'});
NEXT.misc({id:'forest-onetree',c:'forest-soil',kid:'A baby tree has tiny roots and needs years to grow. So one new tree cannot mend a bare hill: a hill needs many trees and time.',parent:'Children often think planting a single tree fixes the problem straight away.',talk:'Ask: how many trees would it take to cover a whole hill? How long would they take to grow?'});
NEXT.misc({id:'forest-wood',c:'forest-types',kid:'Think of one tree: shade to sit in, fruit to pick, a home for a bird. Trees also give clean water, and their roots hold the soil. They are not only for wood.',parent:'Children often see a tree as one useful thing.',talk:'Ask: name three things a forest gives us that are not wood.'});
NEXT.misc({id:'forest-mangrove',c:'forest-types',kid:'Mangroves grow in salty water on muddy coasts, where their roots stand in the sea. They are not mountain trees.',parent:'Children often place a tree in the wrong habitat.',talk:'Ask: what is different about a tree whose roots stand in salty water all day?'});
NEXT.misc({id:'forest-flip',c:'forest-soil',kid:'Try it in your head: a hill full of trees and a bare hill. More trees means LESS soil washed away, because roots hold it.',parent:'Children sometimes read a cause and its effect the wrong way round.',talk:'Ask: if every tree stands on the hill, how much soil does the rain take?'});
NEXT.misc({id:'forest-lots',c:'forest-types',kid:'Many people first think most of Pakistan is forest. In fact only about 5 parts in every 100 of the land are forest, so every forest matters.',parent:'Children often picture a whole country as green.',talk:'Ask: what else covers Pakistan besides forest? Think of deserts, plains, mountains and farms.'});
NEXT.misc({id:'forest-north',c:'forest-types',kid:'A common idea is that forests grow only on cold northern mountains. Pakistan also has forest beside rivers, on dry hills, in planted woods and at the coast.',parent:'Children often link forests with only one kind of place.',talk:'Ask: where have you seen trees growing near our home?'});

var N=10,TRAIN=4;
var XS=[40,140,240,340,440,90,190,290,390,490];
var CUT3=[9,4,7,2,5,0,8,3,6,1];

NEXT.episode({
  id:'g3-forest',title:'Trees That Work Hard',world:'g3',room:'3.1',age:'8+',
  serial:'The Case of the Mixed-Up Cargo',opener:'Five crates, no labels, one very polite truck driver. Who ordered what?',
  scene:'junction',guest:'mehboob',
  concepts:['forest-soil','forest-types'],words:['deforestation','mangrove','soil-erosion'],
  hook:[
    {who:'mehboob',face:'happy',say:'Salaam, Nuqta Junction! Shehzadi, my dear, say hello to these nice people.'},
    {who:'narrator',fx:'thud',say:'Dust settles round a truck painted in every colour, with SHEHZADI in curly letters on the door. Five wooden crates are roped on the back, and every label has blown away.'},
    {who:'mehboob',face:'worry',say:'My list says: a tree nursery by the canal. Ilyas Sahib, Survey Office. The Survey Office again, a big flat box. The Bara Shehr bus stand. The Bara Shehr cotton mill. But which crate is which?'},
    {who:'inaya',face:'smug',say:'Five crates, five names, but no labels in sight. Match each to its owner, and we will be right.'},
    {who:'narrator',say:'Mehboob pries open the first crate. Inside, in little paper pots, stand rows of seedlings: baby trees, each no taller than a pencil.'},
    {who:'taimur',face:'wow',say:'Wait, wait, wait! Baby trees! I will plant them all on my snack map, in Pakora Forest. The trees grow pakoras instead of leaves!'},
    {who:'topi',face:'smug',say:'Trees are only for wood, and for Topi to sit in. Hoop!'},
    {who:'mehboob',face:'think',say:'The tree nursery, a place that grows baby trees, wants some for the bare hill above the road. Hardly one tree is left on it. And when it rains, the river below that hill looks very strange.'},
    {who:'ilyas',face:'think',say:'Hmm, let the map decide. Here is a pretend hill with ten trees and a river below it. First a guess, then we test it.'}
  ],
  predict:{q:'Rain falls on a bare hill with no trees. What happens to the river below?',c:'forest-soil',truth:'brown',opts:[
    {k:'brown',label:'It turns muddy brown',icon:'<svg viewBox="0 0 100 100"><path d="M6 66 L50 30 L94 66Z" fill="#c9a37a"/><g fill="#3f87c9"><path d="M30 8 q-5 10 0 13 q5 -3 0 -13Z"/><path d="M52 4 q-5 10 0 13 q5 -3 0 -13Z"/><path d="M72 10 q-5 10 0 13 q5 -3 0 -13Z"/></g><path d="M4 72 Q28 62 50 72 T96 70 V92 H4Z" fill="#8a5a34"/></svg>'},
    {k:'clear',label:'It stays clear and blue',m:'forest-nodiff',icon:'<svg viewBox="0 0 100 100"><path d="M6 66 L50 30 L94 66Z" fill="#c9a37a"/><g fill="#3f87c9"><path d="M30 8 q-5 10 0 13 q5 -3 0 -13Z"/><path d="M52 4 q-5 10 0 13 q5 -3 0 -13Z"/><path d="M72 10 q-5 10 0 13 q5 -3 0 -13Z"/></g><path d="M4 72 Q28 62 50 72 T96 70 V92 H4Z" fill="#6bb0d8"/></svg>'}]},
  toyTip:'Tap a tree to cut it, or press Cut 3 trees. Press Rain and watch the soil and the river. Press Plant a tree to grow one back.',
  toy:function(api){
    var S=api.state;
    var TREES=[];
    function hillY(x){return 96+x*0.22+8*Math.sin(x/55);}
    for(var i=0;i<N;i++){TREES.push({x:XS[i],y:hillY(XS[i])+(i<5?10:40)});}
    S.up=[];S.grow=[];for(i=0;i<N;i++){S.up.push(true);S.grow.push(1);}
    S.stack=[];S.fall=[];S.raining=false;S.rt=0;S.base=0;S.rn=N;S.shown=0;S.rains=0;S.fewest=null;S.sent=false;
    S.rc=[127,196,238];S.t=0;S.dirt=[];S.cap='Tap a tree to cut it, then press Rain.';
    function nUp(){var n=0;for(var k=0;k<N;k++)if(S.up[k])n++;return n;}
    function say(m){S.cap=m;}
    function standing(){var n=nUp();return plural(n,'tree')+(n===1?' is':' are')+' standing. Press Rain.';}
    function sfx(k){if(window.SFX&&SFX[k])SFX[k]();}
    function cutTree(k){
      if(!S.up[k])return;
      S.up[k]=false;S.stack.push(k);S.fall.push({x:TREES[k].x,y:TREES[k].y,t:0});sfx('thud');
    }
    function cut3(){
      if(S.raining){say('Wait for the rain to stop.');return;}
      var c=0;
      for(var k=0;k<N&&c<3;k++){if(S.up[CUT3[k]]){cutTree(CUT3[k]);c++;}}
      if(!c)say('No trees left to cut. Press Plant a tree.');
      else say(standing());
    }
    function plant(){
      if(S.raining){say('Wait for the rain to stop.');return;}
      if(!S.stack.length){say('Every stump has a tree again.');return;}
      var k=S.stack.pop();S.up[k]=true;S.grow[k]=0;sfx('pop');
      say('A tree grows back. Pretend: real trees take years.');
    }
    function startRain(){
      if(S.raining)return;
      var n=nUp();S.base=N-n;S.rn=n;S.raining=true;S.rt=0;S.shown=0;S.dirt=[];
      for(var k=0;k<S.base*3;k++)S.dirt.push({x:20+Math.random()*470,d:Math.random()*2.2,y:8+Math.random()*30});
      say('Rain is falling on the hill...');
    }
    function again(){
      S.up=[];S.grow=[];for(var k=0;k<N;k++){S.up.push(true);S.grow.push(1);}
      S.stack=[];S.fall=[];S.raining=false;S.rt=0;S.base=0;S.shown=0;S.dirt=[];
      say('All ten trees are back. Tap a tree to cut it.');
    }
    api.button('Cut 3 trees',cut3);
    api.button('Rain \u25B6',startRain,'go big');
    api.button('Plant a tree',plant);
    api.button('Start again',again);
    function finishRain(){
      S.raining=false;S.shown=S.base;S.rains++;
      var fewer=!S.fewest||S.rn<S.fewest.trees;
      if(fewer)S.fewest={trees:S.rn,baskets:S.base};
      if(S.rains>=2&&S.fewest.baskets>0){
        if(!S.sent){
          S.sent=true;sfx('tada');
          api.ran({trees:S.fewest.trees,baskets:S.fewest.baskets});
          api.say('Fewer trees, more soil in the river. You have seen the idea!');
        }else if(fewer)api.ran({trees:S.fewest.trees,baskets:S.fewest.baskets});
      }
      if(S.base===0)say('The roots held all the soil. The river stays clear.');
      else if(S.base<=2)say('A little soil washed away. The river still looks clear.');
      else if(S.base<=6)say('Lots of soil washed away. The river is muddy.');
      else say('So much soil washed away! The river is brown.');
    }
    api.onPointer({down:function(x,y){
      if(S.raining){say('Wait for the rain to stop.');return;}
      var best=-1,bd=1e9,k,d;
      for(k=0;k<N;k++){
        if(!S.up[k])continue;
        var t=TREES[k];
        if(Math.abs(x-t.x)<=22&&y>=t.y-52&&y<=t.y+8){d=Math.abs(x-t.x)+Math.abs(y-(t.y-24))*.3;if(d<bd){bd=d;best=k;}}
      }
      if(best>=0){cutTree(best);say(standing());return;}
      for(k=0;k<N;k++){
        if(S.up[k])continue;
        if(Math.abs(x-TREES[k].x)<=22&&y>=TREES[k].y-24&&y<=TREES[k].y+8){say('A stump. Press Plant a tree to grow one back.');return;}
      }
    }});
    function target(sh){return sh<=2?[127,196,238]:(sh<=6?[184,154,104]:[122,74,38]);}
    api.onTick(function(dt){
      S.t+=dt;
      var k,f;
      for(k=0;k<N;k++)if(S.grow[k]<1)S.grow[k]=Math.min(1,S.grow[k]+dt*1.8);
      for(k=S.fall.length-1;k>=0;k--){f=S.fall[k];f.t+=dt;if(f.t>.7)S.fall.splice(k,1);}
      if(S.raining){
        S.rt+=dt;
        S.shown=Math.min(S.base,Math.floor(S.base*S.rt/3.2+.0001));
        if(S.rt>=TRAIN)finishRain();
      }
      var tg=target(S.shown),a=Math.min(1,dt*2.5);
      for(k=0;k<3;k++)S.rc[k]+=(tg[k]-S.rc[k])*a;
    });
    function mix(a,b,t){var A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),c=[16,8,0].map(function(sh){return Math.round(((A>>sh)&255)*(1-t)+((B>>sh)&255)*t);});return '#'+((c[0]<<16)|(c[1]<<8)|c[2]).toString(16).padStart(6,'0');}
    function tree(x,y,s){
      ctx.fillStyle='#7a5230';ctx.fillRect(x-4*s,y-18*s,8*s,18*s);
      dot(x,y-30*s,16*s,'#4f9f48');dot(x-9*s,y-24*s,11*s,'#5fb356');dot(x+9*s,y-25*s,11*s,'#3f8a3c');
    }
    function stump(x,y){
      ctx.fillStyle='#7a5230';ctx.fillRect(x-6,y-7,12,7);
      ctx.fillStyle='#c99a62';ctx.beginPath();ctx.ellipse(x,y-7,6,3,0,0,7);ctx.fill();
    }
    function plural(n,w){return n+' '+w+(n===1?'':'s');}
    api.onDraw(function(){
      var i,k,x,y,n=nUp(),bare=(N-n)/N;
      skyBg();
      /* sun or rain clouds */
      if(S.raining){cloud(380,40,1.2);cloud(450,56,1);ctx.fillStyle='rgba(90,110,140,.35)';ctx.fillRect(0,0,520,340);}
      else{circ(470,34,18,'#ffd166','#f2b134',2);for(i=0;i<8;i++){var an=i*Math.PI/4;line2(470+Math.cos(an)*24,34+Math.sin(an)*24,470+Math.cos(an)*32,34+Math.sin(an)*32,'#ffd166',3);}}
      /* the hill: green while trees stand, brown when it is bare */
      ctx.fillStyle=mix('#8fbf5a','#b98e5a',bare);
      ctx.beginPath();ctx.moveTo(0,268);for(x=0;x<=520;x+=20)ctx.lineTo(x,hillY(x));ctx.lineTo(520,268);ctx.closePath();ctx.fill();
      /* the river */
      ctx.fillStyle='rgb('+Math.round(S.rc[0])+','+Math.round(S.rc[1])+','+Math.round(S.rc[2])+')';
      ctx.fillRect(0,268,520,44);
      for(i=0;i<6;i++){x=((i*96+S.t*28)%560)-20;line2(x,282+(i%2)*14,x+26,282+(i%2)*14,'rgba(255,255,255,.45)',3);}
      /* the bank */
      ctx.fillStyle='#7fc26a';ctx.fillRect(0,312,520,28);ctx.fillStyle='#6bae5b';ctx.fillRect(0,312,520,4);
      /* trees and stumps, back to front */
      for(k=0;k<N;k++){
        var t=TREES[k];
        if(S.up[k]){var g=S.grow[k];tree(t.x,t.y,.35+.65*g);}
        else stump(t.x,t.y);
      }
      S.fall.forEach(function(f){
        ctx.save();ctx.translate(f.x,f.y);ctx.rotate(Math.min(1,f.t/.45)*1.25);ctx.globalAlpha=Math.max(0,1-f.t/.7);tree(0,0,1);ctx.restore();ctx.globalAlpha=1;
      });
      /* rain and soil */
      if(S.raining){
        for(i=0;i<46;i++){x=((i*53+S.t*90)%560)-20;y=(i*37+S.t*340)%270;line2(x,y,x-4,y+11,'#3f87c9',2);}
        S.dirt.forEach(function(d){
          var p=(S.rt-d.d)/1.7;if(p<0||p>1)return;
          var sx=d.x,sy=hillY(d.x)+d.y;
          dot(sx+60*p,sy+(284-sy)*p,4.5,'#7a4a26');
        });
      }
      /* counters */
      panel(6,6,396,58,'rgba(255,253,246,.92)');
      txt('Trees standing: '+n+' of '+N,16,28,17,'#17395c','left','800');
      txt('Soil washed away: '+plural(S.shown,'basket')+' (pretend)',16,52,17,S.shown>6?'#8a3a1a':'#17395c','left','800');
      /* river label */
      var rw=S.shown<=2?'clear':(S.shown<=6?'muddy':'brown');
      panel(372,278,140,28,'rgba(255,253,246,.92)');
      txt('River: '+rw,382,298,17,'#17395c','left','800');
      /* the caption on the bank */
      txt(S.cap,10,332,17,'#17395c','left','700');
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){
      var tr=(E.last&&typeof E.last.trees==='number')?E.last.trees:6,b=(E.last&&typeof E.last.baskets==='number')?E.last.baskets:4;
      var head=E.pred==='brown'?'You said the river turns brown. Yes! ':'You said the river stays clear. Hmm, let the map decide: not quite. ';
      return head+'In your rain with the fewest trees, '+(tr===0?'no trees':(tr===1?'1 tree':tr+' trees'))+' stood and '+(b===1?'1 basket':b+' baskets')+' of soil washed away (pretend).';}},
    {who:'ilyas',face:'smug',say:'Rain loosens the soil on a bare slope and carries it downhill into the river. That is {{soil-erosion}}: rain or wind wearing soil away. Tree roots grip the soil like thousands of little fingers.'},
    {who:'inaya',face:'cheer',say:'And the drops hit the bare slope! The soil slides, the river turns brown, and Topi’s crest goes flat. What a rain, folks!'},
    {who:'ilyas',face:'smug',say:'Cutting down so many trees that a forest is lost is called {{deforestation}}.'},
    {who:'ilyas',face:'happy',say:'People do need wood, so some cutting is fine if new trees are planted. The trouble is a whole hill left bare.'},
    {who:'ilyas',face:'smug',say:'Pakistan has many kinds of forest. Deodar, our national tree, grows in the northern mountains. Chir pine grows on the Murree hills.'},
    {who:'ilyas',face:'smug',say:'Riverine forest, which means forest beside a river, grows along the Indus. Scrub forest, low tough bushes and small trees, grows on dry hills.'},
    {who:'ilyas',face:'smug',say:'The Indus river splits into channels and meets the sea at the Indus delta. There grow {{mangrove}} trees, with their roots standing in salty water.'},
    {who:'ilyas',face:'happy',say:'Their roots calm the waves that hit the coast, and young fish shelter among them.'},
    {who:'ilyas',face:'happy',say:'Forests give us wood, fruit, shade and homes for animals. Their roots hold the soil, so rain soaks in and the water stays cleaner. Changa Manga is a big forest that people planted.'},
    {who:'ilyas',face:'think',say:'But only about 5 out of every 100 parts of Pakistan’s land are forest. Replanting helps, but slowly. A baby tree needs years to grow strong roots, so one tree cannot mend a bare hill at once.'},
    {who:'taimur',face:'think',say:'So even Pakora Forest needs roots, or all the pakoras will wash into the river.'},
    {who:'topi',face:'cheer',say:'Trees are for wood, shade, fruit, homes and holding soil. And for Topi to sit in. Hoop!'},
    {who:'ilyas',face:'happy',say:'Baby trees, a tree nursery and a bare hill above the road. Crate one is solved.'}
  ],
  why:[
    {q:'But WHY do roots hold the soil?',a:'Roots spread under the ground and grip the soil like fingers, so the rain cannot easily wash it away.'},
    {q:'Why is a brown river a problem?',a:'Mud can block canals, and the hill loses the soil that new plants need to grow.'},
    {q:'Can people ever cut trees?',a:'Yes, wood is useful. The trick is to plant new trees to replace the old ones, so the hill keeps its roots.'},
    {q:'Why do mangroves grow in salty water?',a:'Mangroves have special roots and leaves that cope with salt, so they can grow where most trees cannot.'}
  ],
  turn:[
    {type:'teach',c:'forest-soil',q:'Topi says: "Trees are only for wood, and for Topi to sit in. Hoop!" What do you tell Topi?',opts:['Trees give wood, and their roots hold soil',{t:'Yes, trees are only for wood, so cut them',m:'forest-wood'},{t:'Trees do nothing, as rain just wets soil',m:'forest-nodiff'}],a:0,hint:'Think about the roots, and about what the rain did to the bare hill.',why:'Trees give wood, and their roots hold the soil. If too many are cut, rain washes the soil away.'},
    {type:'num',c:'forest-soil',q:'Back to the pretend hill. All 10 trees are standing and the rain falls. How many baskets of soil wash away?',a:0,unit:'baskets',min:0,max:10,step:1,wrong:{'10':'forest-flip'},hint:'Baskets washed away = 10 minus the trees standing. How many trees are cut?',why:'Baskets washed away = 10 minus the trees standing. With all 10 standing, that is 10 - 10 = 0.'},
    {c:'forest-types',q:'Where do mangroves grow?',opts:['In salty water, on a muddy coast',{t:'On cold mountains, with deodars',m:'forest-mangrove'},{t:'In fresh river water, far from the sea'}],a:0,hint:'Remember the Indus delta, where the river meets the sea.',why:'Mangroves grow in salty water on muddy coasts. Their roots calm waves and shelter young fish.'},
    {c:'forest-soil',q:'The bare hill gets one new tree planted today. Is the hill safe from washing away now?',opts:['No, one small tree cannot hold a hill',{t:'Yes, one tree can hold a whole hill',m:'forest-onetree'},{t:'It was safe before, trees do not matter',m:'forest-nodiff'}],a:0,hint:'A baby tree has tiny roots. How much soil can tiny roots hold?',why:'One baby tree has small roots and needs years to grow. A hill needs many trees with strong roots to hold its soil.'},
    {type:'fill',c:'forest-soil',q:'Cutting down so many trees that a forest is lost is called ___.',bank:['deforestation','soil erosion','mangrove'],a:'deforestation',uses:['deforestation'],hint:'The word starts with "de", which means taking away.',why:'Deforestation is cutting down so many trees that a forest is lost. Soil erosion is what rain can then do to the bare soil.'},
    {c:'forest-types',q:'Which sentence about Pakistan’s forests is true?',opts:['Forests cover a small part of the land',{t:'Forests cover most of the land, like a quilt',m:'forest-lots'},{t:'Forests grow only on cold northern hills',m:'forest-north'}],a:0,hint:'Think about deserts, plains and dry hills as well as mountains.',why:'Only about 5 parts in every 100 of Pakistan’s land are forest. They grow in the mountains, beside rivers, on dry hills and at the coast.'},
    {c:'forest-soil',transfer:true,q:'A school field has bare soil in one corner and thick grass in the other. After a heavy rain, which corner loses more soil?',opts:['The bare corner, as no roots hold its soil',{t:'The grassy corner, as grass stays wet',m:'forest-flip'},{t:'Both the same, as plants do not matter',m:'forest-nodiff'}],a:0,hint:'Grass roots hold soil like tree roots do. Which corner has none?',why:'Grass roots hold the soil, just like tree roots. The bare corner has nothing to hold it, so rain washes more of it away.'}
  ],
  more:[
    {type:'num',c:'forest-soil',q:'A pretend hill once had 10 trees. For each tree that is cut down, rain washes away 1 basket of soil. Only 3 trees still stand. How many baskets wash away?',a:7,unit:'baskets',min:0,max:20,step:1,wrong:{'3':'forest-flip'},
      hint:'Start with 10 and take away the trees still standing.',
      why:'10 - 3 = 7 trees are gone, so 7 baskets wash away. With only a few trees left, lots of soil washes away.'},
    {c:'forest-soil',q:'The same heavy rain falls on two pretend hills. Hill A is full of old trees. Hill B has just been cleared. Which river gets muddier?',
      opts:[{t:'The river below Hill A, with more trees',m:'forest-flip'},'The river below Hill B, the cleared one',{t:'Both the same, as trees change nothing',m:'forest-nodiff'}],a:1,
      hint:'Which hill has no roots to hold it?',
      why:'Roots hold soil in place. The cleared hill loses more soil into its river.'},
    {c:'forest-types',q:'A family says, “A forest gives us wood.” What else can a forest give?',
      opts:['Fruit, shade and homes for animals',{t:'Nothing else, as trees are only wood',m:'forest-wood'},'Sea salt, marble and pink rock lamps'],a:0,
      hint:'Think about who lives in trees and what grows on them.',
      why:'Forests give fruit, shade, homes for animals and cleaner water, as well as wood.'},
    {c:'forest-types',q:'A pupil says, “Pakistan’s forests grow only in the cold north.” Which example shows this is not true?',
      opts:[{t:'Deodar trees in the northern mountains',m:'forest-north'},{t:'Mangroves growing on cold mountains',m:'forest-mangrove'},'Mangroves growing on the salty coast'],a:2,
      hint:'Look for a forest that is far from cold mountains.',
      why:'Mangroves grow in salty water at the coast, far from the northern mountains.'}
  ],
  recall:[
    {c:'irri-barrage',q:'A low wall with gates stands across a big river. What does it do for the farms nearby?',opts:['It sends river water into canals',{t:'It holds a huge lake behind a tall wall',m:'irri-same'},{t:'Nothing, as fields only use rain water',m:'irri-rain'}],a:0,hint:'The wall is low, so it lifts the river a little. Where does the water go next?',why:'A barrage is a low wall with gates. It raises the river so water can flow into canals that reach the fields.'},
    {c:'hazard-ready',q:'Very heavy rain is coming to a town beside a river. What helps people get ready?',opts:['Listening for warnings and moving early',{t:'Waiting, as nothing at all can be done',m:'hazard-nothing'},{t:'Cutting down trees to shrink the flood',m:'hazard-trees'}],a:0,hint:'People can plan ahead. Warnings, high ground and stored water all help.',why:'People can get ready with warnings, high ground and stored water. Trees on slopes slow the water running downhill, so cutting them does not make floods smaller.'},
    {c:'plan-key',q:'A trail map has a small black triangle. How can you find out what it stands for?',opts:['Find the triangle in the map’s key',{t:'Guess that a triangle means a tent',m:'plan-guess'},{t:'Use any map’s key, as they all match',m:'plan-allsame'}],a:0,hint:'Every map explains its own symbols in one box.',why:'The key lists what each symbol stands for. Different maps can use one symbol for different things, so check the key each time.'}
  ],
  gadget:{id:'seedBall',name:'Seed Ball',line:'A small ball of mud with seeds inside, for tossing onto a bare hillside. Taimur hopes it grows pakoras.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'Forests give us wood and hold the soil. If too many trees are cut, rain washes the soil away.'},
    {who:'mehboob',face:'cheer',say:'Crate one goes to the tree nursery by the canal, for the bare hill above the road. One crate done, four to go!'},
    {who:'narrator',fx:'thud',say:'Mehboob and Ilyas heave the next crate down from the truck. It is so heavy that Shehzadi’s springs let out a long, creaky sigh.'},
    {who:'mehboob',face:'worry',say:'Sorry, Shehzadi, my dear! I did not know this one weighed as much as a buffalo.'},
    {who:'narrator',say:'Express has crawled in at last, with a green leaf stuck on his shell like a tiny hat. He looks very proud of it.'}
  ],teaser:'Coming next: Salt, Marble and Shiny Stones'}
});
})();
