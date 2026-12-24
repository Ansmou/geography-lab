/* World 2, chapter 5: Too Much, Too Little (toy: canvas). Case: The Case of the Dizzy Weather Vane, suspect 5: the flood siren. */
(function(){
PL.word({id:'flood',w:'flood',say:'FLUD',room:'2.5',mean:'When water covers land that is usually dry, often because a river rises over its banks.',ex:'The flood covered the low fields, but the high ground stayed dry.',root:'From an old English word for a flowing of water.',ur:'سیلاب',formal:'A flood is an overflow of water onto land that is normally dry.'});
PL.word({id:'drought',w:'drought',say:'DROWT',room:'2.5',mean:'A long dry time, months or even years, with much less rain than usual, so rivers, wells and fields run low.',ex:'In the drought the wells ran low and the fields turned brown.',root:'From an old English word for dryness.',ur:'خشک سالی',formal:'A drought is a long period of unusually low rainfall that causes a shortage of water.'});
PL.word({id:'early-warning',w:'early warning',say:'ER-lee WOR-ning',room:'2.5',mean:'A signal, such as a siren or a radio message, that comes before a flood or storm. It gives people time to get safe.',ex:'The early warning gave the village time to move to high ground.',root:'Early means before the time. Warn comes from an old word for giving notice.',ur:'پیشگی انتباہ',formal:'An early warning system detects a hazard and alerts people before it arrives.'});

NEXT.concept({id:'hazard-both',name:'Too much rain, too little rain',world:'g2',room:'2.5',sum:'Rain can be too much, and then a river floods. Or it can be too little for a long time, and then there is a drought. A river can flood far from where the rain fell.',dinner:'Rain in far-away hills can make a river rise here. Have you ever seen a river rise on a dry day?',home:'Pour a jug of water down a sandy slope. Where does the water run to?'});
NEXT.concept({id:'hazard-ready',name:'People get ready',world:'g2',room:'2.5',sum:'People plan ahead with warnings, trees on slopes, embankments, houses on stilts and stored water, so floods and droughts do less harm.',dinner:'If a warning siren sounded tonight, where would we go? What would we take?',home:'Make a storm-day plan: a safe place, a torch, a radio and water.'});

NEXT.misc({id:'hazard-here',c:'hazard-both',kid:'Lots of people think a river floods only where the rain falls. Rain far up in the hills runs downhill, so a river can flood a place where it is not raining at all.',parent:'Children often think a flood needs rain right overhead.',talk:'Ask: if it rains on a mountain, can a town far below get wet? How?'});
NEXT.misc({id:'hazard-hot',c:'hazard-both',kid:'A drought is not one hot day. It is a long dry time, months or even years, with much less rain than usual.',parent:'Children often mix up a drought with a hot spell.',talk:'Ask: if the sun is hot on Tuesday but it rains on Wednesday, is that a drought?'});
NEXT.misc({id:'hazard-nothing',c:'hazard-ready',kid:'People cannot stop the rain, but they can get ready. Warnings, trees, strong banks, raised houses and stored water make a big difference.',parent:'Children may feel floods and droughts are too big for anyone to help with.',talk:'Ask: what could our town do before a big rain? And before a dry year?'});
NEXT.misc({id:'hazard-trees',c:'hazard-ready',kid:'Cutting down trees on a slope can make floods bigger, not smaller. Trees slow the water that runs downhill.',parent:'Children may think trees get in the way of water and so cause floods.',talk:'Ask: what happens to rain running down bare soil compared with soil under trees?'});
NEXT.misc({id:'hazard-above',c:'hazard-both',kid:'The 7 m is how high the river is. The question asks how far it is above the mark, so take the mark away first.',parent:'Children may read the level itself instead of the difference from the mark.',talk:'Ask: if a post is 7 m high and the red mark is at 5 m, how far above the mark is the top?'});
NEXT.misc({id:'hazard-add',c:'hazard-both',kid:'To find how far above the mark the water is, you take away, not add. Adding the level and the mark gives a number that is too big.',parent:'Children sometimes add two numbers when the question asks for a difference.',talk:'Ask: when you ask how much taller you are than a friend, do you add or take away?'});
NEXT.misc({id:'hazard-siren',c:'hazard-ready',kid:'A siren does not stop a flood. It warns people, so they have time to move to high ground.',parent:'Children may think a warning makes the danger go away.',talk:'Ask: if a smoke alarm rings, does it put the fire out? What does it do?'});
NEXT.misc({id:'hazard-treesnone',c:'hazard-ready',kid:'Trees do make a difference. Their roots and leaves slow the water running downhill, so less of it reaches the river at once.',parent:'Children may think trees have no effect on floods.',talk:'Ask: would rain run faster down a grassy hill or a bare, smooth one?'});

NEXT.episode({
  id:'g2-flood',title:'Too Much, Too Little',world:'g2',room:'2.5',age:'8+',
  scene:'canalBank',
  concepts:['hazard-both','hazard-ready'],words:['flood','drought','early-warning'],
  hook:[
    {who:'narrator',say:'The cast hurries to the canal bank and stays behind the railing. A flood siren stands on a tall pole there. It is a loud horn that warns when a river may spill over its banks, which are its sides. Its test wail fades away.'},
    {who:'ilyas',face:'think',say:'Hmm, Taimur asked a fair question. The siren is our next suspect, so we will test it. But first, what is a siren for? Let us look at a pretend valley.'},
    {who:'narrator',say:'Ilyas unrolls a sketch. Hills stand at one end, with a river below them. Three fields lie beside the river, and the houses stand on tall legs, called stilts. A tall marker post, marked in metres, has a red line at 5.'},
    {who:'taimur',face:'cheer',say:'Look, my paper boat fleet! Lots of boats and one captain. When the river rises, they can sail all the way to the sea!'},
    {who:'inaya',face:'smug',say:'Score sheet: the 4:15 was 50 minutes late today. The puddles on the track are winning, folks!'},
    {who:'topi',face:'smug',say:'The river can only flood if it rains right here. Hoop!'},
    {who:'ilyas',face:'think',say:'Hmm, let the map decide. On this sketch it rains only in the hills. Watch the river and the fields, and try the helper buttons.'}
  ],
  predict:{q:'Very heavy rain falls up in the hills, far from the fields. What happens to the river down here?',c:'hazard-both',truth:'rises',opts:[
    {k:'rises',label:'It rises, even though it is dry here',icon:'<svg viewBox="0 0 100 100"><path d="M10 78 Q30 70 50 78 T90 78 V92 H10Z" fill="#6bb0d8"/><path d="M10 52 Q30 44 50 52 T90 52" fill="none" stroke="#3f87c9" stroke-width="4" stroke-dasharray="6 5"/><path d="M50 70 V30 M38 42 L50 28 L62 42" fill="none" stroke="#e2574c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>'},
    {k:'same',label:'It stays the same, because no rain falls here',icon:'<svg viewBox="0 0 100 100"><path d="M10 66 Q30 58 50 66 T90 66 V92 H10Z" fill="#6bb0d8"/><path d="M26 36 H74 M26 50 H74" stroke="#46647f" stroke-width="6" stroke-linecap="round"/></svg>',m:'hazard-here'}]},
  toyTip:'Pick how hard it rains in the hills, then press Rain \u25B6 and watch the river. Try the four helper buttons too. All numbers are pretend.',
  toy:function(api){
    var S=api.state;
    var LV=[1,2,3,4,7],WORD=['almost none','little','usual','heavy','very heavy'];
    var CLOUD=['#f3f6f9','#dfe6ec','#c4ced8','#9aa8b6','#7b8a99'];
    var NDROP=[2,8,16,26,40];
    var GX=420,GTOP=62,GBOT=270;
    var FX=[196,252,308];
    S.rain=3;S.lvl=3;S.trees=false;S.bank=false;S.siren=false;S.tank=false;
    S.t=0;S.storm=99;S.settle=0;S.hi=false;S.lo=false;S.hiLvl=7;S.sent=false;
    function target(){var l=LV[S.rain-1];if(S.rain===5&&S.trees)l=6;return l;}
    function gy(m){return GBOT-(GBOT-GTOP)*m/8;}
    function cx(y){return 150+16*Math.sin((y-100)/32);}
    function rw(y,l){return (6+2.2*l)*(0.8+0.4*(y-100)/196);}
    function fmt(v){var r=Math.round(v*10)/10;return (r===Math.floor(r))?String(r):r.toFixed(1);}
    var sd=api.stepper('Rain',1,5,3,function(v){S.rain=v;});
    api.button('Rain \u25B6',function(){S.lvl=Math.min(S.lvl,1);S.storm=0;S.settle=0;},'go big');
    var TG={};
    TG.trees=api.toggle('Trees on slopes',function(on){S.trees=on;});
    TG.bank=api.toggle('Embankment',function(on){S.bank=on;});
    TG.siren=api.toggle('Warning siren',function(on){S.siren=on;});
    TG.tank=api.toggle('Storage tank',function(on){S.tank=on;});
    function bump(el,dir){var bs=null;try{bs=el&&el.querySelectorAll?el.querySelectorAll('.step'):null;}catch(e){}if(bs&&bs.length>1&&bs[0].click){(dir>0?bs[1]:bs[0]).click();return true;}return false;}
    api.button('Start again',function(){
      var n=0;
      while(S.rain!==3&&n<6){if(!bump(sd,S.rain<3?1:-1))S.rain=3;n++;}
      ['trees','bank','siren','tank'].forEach(function(k){if(S[k]){var el=TG[k];if(el&&typeof el.click==='function')el.click();else S[k]=false;}});
      S.rain=3;S.lvl=3;S.storm=99;S.settle=0;
    });
    api.onTick(function(dt){
      S.t+=dt;S.storm+=dt;
      var tg=target(),d=tg-S.lvl,st=1.3*dt;
      if(Math.abs(d)<=st)S.lvl=tg;else S.lvl+=(d>0?st:-st);
      if(Math.abs(S.lvl-tg)<0.001)S.settle+=dt;else S.settle=0;
      if(S.settle>1){
        if(S.rain===5&&!S.hi){S.hi=true;S.hiLvl=tg;}
        if(S.rain===1&&!S.lo)S.lo=true;
      }
      if(S.hi&&S.lo&&!S.sent){S.sent=true;if(window.SFX&&SFX.tada)SFX.tada();api.ran({rain:5,level:S.hiLvl,low:1});api.say('You have seen too much rain and almost none. Now look at what helps!','ilyas');}
    });
    function flood(){return clamp((S.lvl-5)/2,0,1);}
    function reach(y){var re=cx(y)+rw(y,S.lvl)/2;return S.bank?re:re+flood()*(360-re);}
    function tree(x,y){line2(x,y,x,y-7,'#6b4426',3);dot(x,y-11,7,'#4f9f48');}
    function goat(x,y){
      ctx.fillStyle='#f3efe6';ctx.strokeStyle='#8a8478';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x,y,7,4.5,0,0,7);ctx.fill();ctx.stroke();
      dot(x+8,y-3,3.2,'#f3efe6');line2(x+7,y-6,x+8,y-9,'#8a8478',1.5);
      line2(x-4,y+3,x-4,y+8,'#8a8478',1.5);line2(x+4,y+3,x+4,y+8,'#8a8478',1.5);
    }
    function cart(x,y){
      ctx.fillStyle='#c9955a';ctx.fillRect(x-10,y-6,20,7);dot(x-6,y+3,3.5,'#5a3b24');dot(x+6,y+3,3.5,'#5a3b24');line2(x+10,y-3,x+17,y-8,'#5a3b24',2);
    }
    function house(hx){
      line2(hx+3,226,hx+3,250,'#6b4a2b',3);line2(hx+25,226,hx+25,250,'#6b4a2b',3);line2(hx+3,238,hx+25,238,'#6b4a2b',2);
      ctx.fillStyle='#d9a066';ctx.fillRect(hx,206,28,20);
      ctx.fillStyle='#b5573d';ctx.beginPath();ctx.moveTo(hx-3,206);ctx.lineTo(hx+14,192);ctx.lineTo(hx+31,206);ctx.closePath();ctx.fill();
      ctx.fillStyle='#7a5230';ctx.fillRect(hx+11,212,7,14);
    }
    function cloudAt(x,y,s,col){
      ctx.fillStyle=col;ctx.globalAlpha=.96;
      [[-26,5,13],[0,-5,17],[26,5,13],[-10,8,12],[12,8,12]].forEach(function(q){ctx.beginPath();ctx.arc(x+q[0]*s,y+q[1]*s,q[2]*s,0,7);ctx.fill();});
      ctx.globalAlpha=1;
    }
    function message(){
      var r=S.rain,l=S.lvl;
      if(r===5&&l<=5.05)return 'Very heavy rain in the hills: the river rises.';
      if(S.siren&&r>=4)return 'Siren heard: goats and carts are on high ground.';
      if(l>5.05&&S.bank)return 'Over the mark, but the embankment holds it back.';
      if(l>5.05&&S.trees)return 'Trees slow the water, but it is still too high.';
      if(l>5.05)return 'Over the mark! Water spreads over the low fields.';
      if(r===1)return S.tank?'A storage tank keeps 1 of 3 fields green.':'Almost no rain: low wells and brown fields.';
      if(r===2)return 'A little rain: the fields are green.';
      if(r===3)return 'Usual rain: the river stays far below the mark.';
      return 'Heavy rain: the river is high, under the mark.';
    }
    api.onDraw(function(){
      var i,y,x,f=flood(),lvl=S.lvl;
      ctx.fillStyle='#fbf3dc';ctx.fillRect(0,0,520,340);
      /* the valley picture */
      ctx.save();rr2(6,6,374,288,12);ctx.clip();
      skyBg();
      ctx.fillStyle='#b7d98f';ctx.fillRect(6,100,374,200);
      /* high ground with a tree and a tiny tortoise */
      ctx.fillStyle='#a9cd7e';ctx.strokeStyle='#7fa05a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(258,150);ctx.quadraticCurveTo(318,34,378,150);ctx.closePath();ctx.fill();ctx.stroke();
      line2(318,92,318,76,'#6b4426',5);dot(318,66,13,'#4f9f48');dot(308,72,9,'#5fb356');dot(329,72,9,'#5fb356');
      txt('high ground',318,144,17,'#17395c','center');
      ctx.fillStyle='#7a8450';ctx.beginPath();ctx.arc(350,131,7,Math.PI,0);ctx.closePath();ctx.fill();dot(359,130,3,'#a39a6b');line2(345,132,345,135,'#a39a6b',2);line2(354,132,354,135,'#a39a6b',2);
      /* the hills */
      ctx.fillStyle='#8dbb6a';ctx.beginPath();ctx.moveTo(6,108);ctx.quadraticCurveTo(70,28,160,108);ctx.closePath();ctx.fill();
      ctx.fillStyle='#7fae5c';ctx.beginPath();ctx.moveTo(96,108);ctx.quadraticCurveTo(170,40,246,108);ctx.closePath();ctx.fill();
      var HT=[[33,84],[54,73],[76,70],[100,73],[125,84],[148,79],[170,76],[193,79],[216,88]];
      for(i=0;i<HT.length;i++){
        if(S.trees)tree(HT[i][0],HT[i][1]);
        else{ctx.fillStyle='#c9a46b';ctx.beginPath();ctx.ellipse(HT[i][0],HT[i][1]+2,8,3.5,0,0,7);ctx.fill();}
      }
      /* the three fields */
      for(i=0;i<3;i++){
        var dry=(S.rain===1&&lvl<1.8&&!(S.tank&&i===0));
        ctx.fillStyle=dry?'#b79562':'#74c04f';ctx.fillRect(FX[i],178,50,90);
        if(dry){for(y=190;y<268;y+=16){line2(FX[i]+6,y,FX[i]+18,y+6,'#8f6f42',2);line2(FX[i]+18,y+6,FX[i]+30,y,'#8f6f42',2);line2(FX[i]+30,y,FX[i]+44,y+6,'#8f6f42',2);}}
        else{for(y=186;y<268;y+=12)line2(FX[i]+4,y,FX[i]+46,y,'#4f9a38',3);}
        ctx.strokeStyle='#6f5a3a';ctx.lineWidth=2;ctx.strokeRect(FX[i],178,50,90);
      }
      /* the river */
      ctx.beginPath();
      for(y=100;y<=292;y+=4){x=cx(y)-rw(y,lvl)/2;if(y===100)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
      for(y=292;y>=100;y-=4)ctx.lineTo(cx(y)+rw(y,lvl)/2,y);
      ctx.closePath();ctx.fillStyle='#4a9ad8';ctx.fill();
      /* the flood spreading over the low land */
      if(f>0){
        ctx.beginPath();
        for(y=152;y<=292;y+=4){var g=clamp((y-152)/30,0,1);x=cx(y)-rw(y,lvl)/2-f*52*g;if(y===152)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
        for(y=292;y>=152;y-=4){var g2=clamp((y-152)/30,0,1);var re=cx(y)+rw(y,lvl)/2;ctx.lineTo(S.bank?re:re+(reach(y)-re)*g2,y);}
        ctx.closePath();ctx.fillStyle='rgba(74,154,216,.78)';ctx.fill();
        for(i=0;i<6;i++){var wy=190+i*17;line2(cx(wy)+10,wy,Math.min(reach(wy)-4,350),wy,'rgba(255,255,255,.45)',2,[8,10]);}
      }
      /* the embankment */
      if(S.bank){
        ctx.lineCap='butt';
        ctx.beginPath();for(y=130;y<=292;y+=4){x=cx(y)+rw(y,7)/2+7;if(y===130)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
        ctx.strokeStyle='#8a6a46';ctx.lineWidth=11;ctx.stroke();
        ctx.beginPath();for(y=130;y<=292;y+=4){x=cx(y)+rw(y,7)/2+5;if(y===130)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
        ctx.strokeStyle='#b89a6c';ctx.lineWidth=3;ctx.stroke();
      }
      txt('fields',FX[1]+25,172,17,'#17395c','center');
      /* houses on stilts and a well */
      house(30);house(66);
      txt('houses',54,270,17,'#17395c','center');
      var wf=S.rain===1?0.2:(S.rain===2?0.55:0.9);
      ctx.fillStyle='#aeb7bf';ctx.fillRect(94,250,20,20);ctx.strokeStyle='#6b7480';ctx.lineWidth=2;ctx.strokeRect(94,250,20,20);
      ctx.fillStyle='#eaf1f6';ctx.fillRect(98,254,12,12);ctx.fillStyle='#4a9ad8';ctx.fillRect(98,254+12*(1-wf),12,12*wf);
      txt('well',104,288,17,'#17395c','center');
      /* the storage tank */
      if(S.tank){
        line2(200,168,198,176,'#6b7480',3);line2(218,168,220,176,'#6b7480',3);
        ctx.fillStyle='#c9d6df';ctx.fillRect(198,138,22,30);ctx.strokeStyle='#6b7480';ctx.lineWidth=2;ctx.strokeRect(198,138,22,30);
        ctx.fillStyle='#4a9ad8';ctx.fillRect(200,146,18,20);
        txt('tank',209,132,17,'#17395c','center');
        if(S.rain===1&&lvl<1.8){for(i=0;i<3;i++){var dp=((S.t*1.2+i/3)%1);dot(209,170+dp*14,2.4,'#2f6fb0');}}
      }
      /* the warning siren: a post, a horn and a sign */
      if(S.siren){
        line2(104,166,104,122,'#6b7480',4);
        ctx.fillStyle='#8e9aa6';ctx.beginPath();ctx.moveTo(98,114);ctx.lineTo(120,106);ctx.lineTo(120,126);ctx.lineTo(98,122);ctx.closePath();ctx.fill();
        ctx.fillStyle='#ffb703';ctx.strokeStyle='#7a4d00';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(93,166);ctx.lineTo(104,146);ctx.lineTo(115,166);ctx.closePath();ctx.fill();ctx.stroke();
        txt('!',104,164,17,'#7a4d00','center');
        if(S.rain>=4){var pu=1+0.15*Math.sin(S.t*8);ctx.strokeStyle='#e2574c';ctx.lineWidth=3;ctx.beginPath();ctx.arc(120,116,12*pu,-1,1);ctx.stroke();ctx.beginPath();ctx.arc(120,116,22*pu,-1,1);ctx.stroke();}
      }
      /* goats and a cart: on the high ground after a warning, otherwise on the grass by the fields */
      if(S.siren&&S.rain>=4){goat(296,124);goat(314,126);cart(338,122);}
      else if(reach(282)<228){goat(236,282);goat(252,284);cart(278,280);}
      /* clouds and rain over the hills */
      var cs=0.6+0.09*S.rain;
      cloudAt(48,46,cs,CLOUD[S.rain-1]);cloudAt(118,40,cs*1.05,CLOUD[S.rain-1]);cloudAt(184,48,cs*0.95,CLOUD[S.rain-1]);
      var nd=Math.round(NDROP[S.rain-1]*(S.storm<5?1.6:1));
      for(i=0;i<nd;i++){
        var dx=14+((i*53+7)%212),dy=70+((S.t*(150+(i%5)*20)+i*37)%38);
        line2(dx,dy,dx-2,dy+9,'#3f87c9',2);
      }
      /* water running down the slopes into the river */
      var nr=S.rain*(S.rain>1?1:0),sp=S.trees?0.18:0.38;
      for(i=0;i<nr;i++){
        var pp=((S.t*sp+i*0.19)%1),p2=((S.t*sp+i*0.23+0.5)%1);
        dot(118+(146-118)*pp,78+(106-78)*pp,2.4,'#2f6fb0');
        dot(190+(156-190)*p2,80+(106-80)*p2,2.4,'#2f6fb0');
      }
      ctx.restore();
      ctx.strokeStyle='#cfe0ee';ctx.lineWidth=2;rr2(6,6,374,288,12);ctx.stroke();
      panel(12,10,290,26,'rgba(255,253,246,.92)');
      txt('Rain in the hills: '+WORD[S.rain-1],20,29,17,'#17395c','left','800');
      /* the gauge post */
      panel(386,6,128,288,'#fffdf6','#cfe0ee');
      txt('River '+fmt(lvl)+' m',452,26,17,'#17395c','center','800');
      txt('(pretend)',452,44,17,'#46647f','center','700');
      ctx.fillStyle='#fff6dc';ctx.fillRect(GX,gy(8),20,gy(0)-gy(8));
      ctx.fillStyle='#4a9ad8';ctx.fillRect(GX,gy(Math.min(lvl,5)),20,gy(0)-gy(Math.min(lvl,5)));
      if(lvl>5){ctx.fillStyle='rgba(226,87,76,.8)';ctx.fillRect(GX,gy(lvl),20,gy(5)-gy(lvl));}
      ctx.strokeStyle='#8a6a4a';ctx.lineWidth=2;ctx.strokeRect(GX,gy(8),20,gy(0)-gy(8));
      for(i=0;i<=8;i++){line2(GX-6,gy(i),GX,gy(i),'#8a6a4a',2);txt(String(i),GX-9,gy(i)+6,17,'#46647f','right','700');}
      line2(GX-6,gy(5),512,gy(5),'#e2574c',3);
      txt('danger',446,gy(5)-5,17,'#c0392b','left','800');
      txt('5 m',446,gy(5)+17,17,'#c0392b','left','800');
      txt('not to scale',452,289,17,'#46647f','center','700');
      ctx.fillStyle='#17395c';ctx.beginPath();ctx.moveTo(GX+22,gy(lvl));ctx.lineTo(GX+30,gy(lvl)-5);ctx.lineTo(GX+30,gy(lvl)+5);ctx.closePath();ctx.fill();
      /* the caption */
      panel(6,298,508,36,'rgba(255,253,246,.95)');
      txt(message(),260,322,17,'#17395c','center','800');
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){return E.pred==='rises'?'You said the river would rise. Yes! The rain fell only in the hills, yet the water ran down the slopes into the river and on to the valley.':'You said it would stay the same. A fair guess, because the sky over the fields was dry. But rain in the hills runs downhill, so the river rose anyway.';}},
    {who:'ilyas',face:'smug',say:'Rain far up in the hills runs down in small streams. They join the river, and the river carries the extra water to us. So a river can flood a place where it is not raining.'},
    {who:'topi',face:'worry',say:'Topi was wrong. Rain far away can flood us right here. Crest down. Hoop!'},
    {who:'ilyas',face:'smug',say:function(E){var L=(E.last&&E.last.level)||7;return 'With very heavy rain the river reached '+L+' m, past the red danger mark at 5 m. A river that rises over its banks onto dry land makes a {{flood}}.';}},
    {who:'inaya',face:'cheer',say:'And the river climbs past the red line, folks! Rain in the hills, water in the valley!'},
    {who:'ilyas',face:'smug',say:'Now the other way round. With almost no rain, the river drops, the wells run low and the fields turn brown. A long dry time like that is a {{drought}}, not one hot day.'},
    {who:'ilyas',face:'happy',say:'People cannot stop the rain, but they can get ready. Trees on the slopes slow the water, so the river rises less. Cutting them down can make floods bigger.'},
    {who:'ilyas',face:'smug',say:'An embankment is a raised bank of earth beside a river. On the sketch it keeps the fields dry. A storage tank saves water, and in the drought it keeps one field green.'},
    {who:'ilyas',face:'smug',say:'An {{early-warning}} is a signal that comes before the water, so people have time to move to high ground. A siren cannot stop a flood. It gives people time.'},
    {who:'inaya',face:'think',say:'Storms from the sea, called cyclones, come with early warnings too. Listen to the warnings, follow the plan to a safe place, and never walk into flood water.'},
    {who:'narrator',say:'The siren wails again for its test, loud and long. Far away on the station roof, the tin camel does not even wobble.'},
    {who:'ilyas',face:'happy',say:'Suspect five, the flood siren: ruled out. Its sound did not move the camel.'},
    {who:'narrator',say:'On the sketch, a tiny tortoise sits under the tree on the high ground. Express arrived last, as always, but somehow he got there first. Then a thin drizzle starts, and Topi’s crest goes flat.'},
    {who:'topi',face:'cheer',say:'Rain far away, flood right here. Topi knows now. Hoop!'}
  ],
  why:[
    {q:'But WHY does the river rise when it is dry here?',a:'Rain in the hills runs downhill in small streams. They all join the river, which carries the extra water to the valley.'},
    {q:'Why do trees on the slopes help?',a:'Roots and leaves slow the water and soak some of it up, so less of it rushes into the river at once.'},
    {q:'If a siren cannot stop a flood, why have one?',a:'A warning gives people time to move to high ground and take their animals. Time to move keeps everyone safer.'}
  ],
  turn:[
    {type:'teach',c:'hazard-both',q:'Topi cannot decide. Is the trouble only too much rain, or can it be too little as well? Help him.',opts:['Both, so get ready for floods and for droughts',{t:'Both, but nobody can do anything about them',m:'hazard-nothing'},{t:'Just too much, and only where the rain falls',m:'hazard-here'}],a:0,hint:'Think about what the river and the fields did on the sketch, and what the helpers were for.',why:'Too much rain can flood a river and too little brings drought, so people plan ahead for both.'},
    {type:'num',c:'hazard-both',q:'On the sketch, how high is the river, in metres, when the rain is heavy (step 4)?',a:4,unit:'m',min:0,max:10,step:1,hint:'Set Rain to step 4, press Rain \u25B6 and read the post.',why:'Heavy rain (step 4) lifts the river to 4 m, still under the 5 m danger mark.'},
    {c:'hazard-ready',q:'Hardly any rain has fallen for months. The wells are low and the fields are brown. What helps most?',opts:['Water saved earlier in a storage tank',{t:'Nothing, a drought cannot be helped',m:'hazard-nothing'},{t:'Waiting one day, because it is only a hot spell',m:'hazard-hot'}],a:0,hint:'A drought is a long dry time. What could people save for it?',why:'A storage tank saves water for the dry time. A drought lasts months or even years, so waiting a day does not end it.'},
    {c:'hazard-ready',q:'People cut down all the trees on a hill above a river. Then very heavy rain falls. What happens?',opts:['The water runs off faster and floods get bigger',{t:'The flood is smaller, because the trees are gone',m:'hazard-trees'},{t:'Nothing changes; trees do not touch water',m:'hazard-treesnone'}],a:0,hint:'Remember the trees on the sketch and what they do to the water running downhill.',why:'Trees slow the water. Without them it rushes into the river faster, so the flood is bigger.'},
    {type:'order',c:'hazard-ready',q:'Put a flood plan in order.',items:['The warning siren sounds','People and animals move to high ground','The water goes down','People clean up and rebuild'],why:'The warning comes first, then everyone moves to high ground, then the water goes down, then people clean up and rebuild.'},
    {type:'num',c:'hazard-both',hard:true,q:'With no helpers, very heavy rain lifts the river to 7 m. The danger mark is at 5 m. How many metres is the water above the mark?',a:2,unit:'m',min:0,max:15,step:1,wrong:{'7':'hazard-above','12':'hazard-add'},hint:'The question asks how far above the mark. Take the mark away from the level.',why:'7 - 5 = 2. The water is 2 m above the danger mark.'},
    {c:'hazard-ready',transfer:true,q:'A school by the sea hears a storm warning on the radio. What should its storm plan say to do?',opts:['Follow the plan and go to the safe place early',{t:'Nothing can be done about storms, so carry on as usual',m:'hazard-nothing'},{t:'Ring the bell to stop the storm',m:'hazard-siren'}],a:0,hint:'A warning gives time. What is the best use of that time?',why:'A warning gives time to follow the plan and reach a safe place early. A bell or a siren cannot stop a storm.'}
  ],
  more:[
    {type:'num',c:'hazard-both',q:'A pretend river is 3 m high. The danger mark is at 6 m. Rain in the hills lifts the river by 8 m. How many metres above the mark is it now?',a:5,unit:'m',min:0,max:20,step:1,wrong:{'11':'hazard-above','17':'hazard-add'},
      why:'The river rises to 3 + 8 = 11 m, and 11 - 6 = 5 m above the mark.'},
    {c:'hazard-both',q:'It is sunny in a pretend village, but its river is rising fast. What could explain this?',
      opts:['Heavy rain fell far up in the hills',{t:'Nothing, as floods need rain right here',m:'hazard-here'},'The hot sun made extra river water'],a:0,
      why:'Rain in the hills runs downhill into the river and reaches places far away.'},
    {c:'hazard-ready',q:'A pretend village beside a river often floods. Which plan would help keep its homes dry?',
      opts:[{t:'Cut down the trees on the hills above',m:'hazard-trees'},'Build a strong embankment by the river',{t:'Make no plan, as nothing helps in floods',m:'hazard-nothing'}],a:1,
      why:'An embankment is a raised bank of earth that helps hold the river back.'},
    {c:'hazard-ready',q:'A family lives where the river floods. Why might they build their house on stilts?',
      opts:[{t:'No reason, as nothing helps in a flood',m:'hazard-nothing'},'So the house can hold rain for a drought','So flood water can pass under the floor'],a:2,
      why:'Stilts lift the floor above the water, so a flood does less harm.'}
  ],
  recall:[
    {c:'cgraph-read',q:'A climate graph for a town has blue bars and a red line. What do they show?',opts:['Bars show rain; the line shows temperature',{t:'Bars show the temperature; the line shows the rain',m:'cgraph-swap'},{t:'The tallest bar is the whole year’s rain',m:'cgraph-total'}],a:0,hint:'Bars are drawn for rain. The line goes up and down with the heat.',why:'Bars show the rain and the line shows the temperature, month by month. The tallest bar is only one month.'},
    {c:'mons-heat',q:'On a hot summer day, which warms up faster, the land or the sea?',opts:['The land warms up faster',{t:'The sea warms up faster',m:'mons-seahot'},'Both warm up at exactly the same speed'],a:0,hint:'Think of hot sand and cool water on a beach.',why:'Land heats up faster than the sea, so in summer the land gets hotter than the sea.'},
    {c:'contour-same',q:'Which is true of a contour line on a hill map?',opts:['Every spot on it is the same height',{t:'It is a road you can walk round the hill',m:'contour-road'},{t:'It can cross another line',m:'contour-cross'}],a:0,hint:'A contour line is drawn on the map, not on the hill. Every spot on it has one height.',why:'A contour line joins spots of the same height. It is not a road, and it never crosses another line.'}
  ],
  gadget:{id:'floodPost',name:'Flood Marker Post',line:'A post with a red line at the danger mark. Taimur wants to tie a paper boat flag to the top.'},
  next:{beats:[
    {who:'ilyas',face:'happy',say:'Too much rain can flood rivers and too little brings drought, so people plan ahead for both.'},
    {who:'inaya',face:'think',say:'Diary: out. Kettle: out. Graph: out. Siren: out. The monsoon wind turned the camel fairly, but nothing so far explains the sticking.'},
    {who:'ilyas',face:'think',say:'One suspect left: the breeze that blows along the canal.'},
    {who:'narrator',say:'A purple raincoat and yellow boots hurry along the path with a microphone. Sitara has come to record by the canal.'}
  ],teaser:'Coming next: Rivers to Fields'}
});
})();
