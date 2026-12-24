/* g1-latlong: "Lines Around the World" (World 1 Maps, room 1.5, 10+). Clue five of the parcel case: 33° N. */
(function(){
PL.word({id:'equator',w:'equator',say:'ee-KWAY-ter',room:'1.5',mean:'The imaginary line round the middle of the Earth, halfway between the two poles. Its latitude is 0°.',ex:'A ship that crosses the equator goes from one hemisphere to the other.',root:'From a Latin word meaning "to make equal": when the sun is right above it, day and night are about equal.',ur:'خطِ استوا',formal:'The equator is the line of latitude at 0°, dividing the Earth into the northern and southern hemispheres.'});
PL.word({id:'hemisphere',w:'hemisphere',say:'HEM-iss-feer',room:'1.5',mean:'Half of the Earth. The equator makes a northern and a southern half. The 0° line of longitude, running on round the back, makes an eastern and a western half.',ex:'Pakistan is in the northern hemisphere and the eastern hemisphere.',root:'From Greek: "hemi" means half and "sphaira" means ball.',ur:'نصف کرہ',formal:'A hemisphere is half of the Earth, named by the great circle that divides it.'});
PL.word({id:'latitude',w:'latitude',say:'LAT-ih-tyood',room:'1.5',mean:'How far north or south of the equator a place is, counted in degrees. Its lines run round the world like belts.',ex:'A place at 33° N is 33 degrees north of the equator.',root:'From a Latin word meaning "width".',ur:'عرض البلد',formal:'Latitude is the angular distance north or south of the equator, from 0° to 90°.'});
PL.word({id:'longitude',w:'longitude',say:'LON-jih-tyood',room:'1.5',mean:'How far east or west of the 0° line (the middle line) a place is, counted in degrees. Its lines run from pole to pole.',ex:'A place at 70° E is 70 degrees east of the 0° line.',root:'From a Latin word meaning "length".',ur:'طول البلد',formal:'Longitude is the angular distance east or west of the prime meridian, from 0° to 180°.'});

NEXT.concept({id:'latlong-lines',name:'Latitude and longitude lines',world:'g1',room:'1.5',sum:'Latitude lines run round the world like belts and tell how far north or south of the equator a place is. Longitude lines run from pole to pole and tell how far east or west.',dinner:'If a place is at 33° N, is it hot, or is it a place on a map? How can you tell?',home:'Find a globe or an atlas. Point to the equator, then run a finger along one line of latitude and one line of longitude.'});
NEXT.concept({id:'latlong-hemi',name:'Hemispheres',world:'g1',room:'1.5',sum:'The equator splits the Earth into a northern and a southern hemisphere. The 0° line of longitude, with its partner on the far side, splits it into an eastern and a western one. Pakistan is in the northern and eastern hemispheres.',dinner:'Which two hemispheres are we in? Which hemisphere is Australia in?',home:'Draw a circle for the Earth. Draw the equator and shade the northern half. Mark roughly where Pakistan sits.'});

NEXT.misc({id:'latlong-swap',c:'latlong-lines',kid:'Latitude lines go round the world like belts. The lines that run from pole to pole are the longitude lines.',parent:'Children mix up which set of lines runs round the Earth and which runs pole to pole.',talk:'Ask: if you walked along the equator, which way would you go, and would you ever reach a pole?'});
NEXT.misc({id:'latlong-temp',c:'latlong-lines',kid:'It is easy to read 33° N as a temperature. Here the degrees measure how far north a place is, not how hot it is.',parent:'Children know degrees from thermometers and assume the degree sign always means heat.',talk:'Ask: what else can degrees measure? (A turn, an angle.) Why does the letter N matter?'});
NEXT.misc({id:'latlong-painted',c:'latlong-lines',kid:'Step across the equator and the land looks the same on both sides. The line is only drawn on maps and globes.',parent:'Children treat imaginary map lines as real lines in the landscape.',talk:'Ask: if you stood on the equator, what would you see under your feet?'});
NEXT.misc({id:'latlong-south',c:'latlong-hemi',kid:'Pakistan is north of the equator, so it is in the northern hemisphere, not the southern one.',parent:'Children mix up which side of the equator a country is on.',talk:'Ask: is Pakistan above or below the equator on a globe?'});
NEXT.misc({id:'latlong-add',c:'latlong-lines',kid:'Count up from 24 to 37: that is the gap. To find it, take the smaller number away from the bigger, and do not add.',parent:'Children add two readings when they should subtract them to find a difference.',talk:'Ask: how would you find the gap between floor 3 and floor 10 of a building?'});
NEXT.misc({id:'latlong-ew',c:'latlong-hemi',kid:'Many people mix up eastern and western at first. Pakistan is east of the 0° line, so it is in the eastern hemisphere.',parent:'Children swap east and west when naming a hemisphere.',talk:'Ask: on a map, which side is east? Is Pakistan to the right or left of the middle of the world map?'});
NEXT.misc({id:'latlong-km',c:'latlong-lines',kid:'A common idea is that the number in 10° N is kilometres. Degrees are slices of the way round the Earth, so 10° is much further than 10 km.',parent:'Children take a degree to be a distance in familiar units.',talk:'Ask: is a degree of latitude shorter or longer than a kilometre? (A lot longer.)'});

NEXT.episode({
  id:'g1-latlong',title:'Lines Around the World',world:'g1',room:'1.5',age:'10+',scene:'junction',sky:'dusk',
  concepts:['latlong-lines','latlong-hemi'],words:['equator','hemisphere','latitude','longitude'],
  hook:[
    {who:'narrator',say:'Dusk settles over Nuqta Junction. Frost starts to glitter on the rails. Inaya\'s score sheet says the 4:15 was 38 minutes late today.'},
    {who:'inaya',face:'cheer',say:'And the Sun drops below the western edge of the sky! The crowd goes wild. The crowd is one tortoise, and he is asleep.'},
    {who:'taimur',face:'think',say:'Wait, wait, wait! The weather board says 3 degrees. So 33 degrees must be a roasting place. My woolly hat would melt like a jalebi!'},
    {who:'topi',face:'smug',say:'The N is for Nest. And Topi knows the equator: a red line painted on the ground. Topi will fly there and sit on it. Hoop!'},
    {who:'topi',face:'happy',say:'Topi must pack for the equator. One sun hat, three bottle caps and a fan. Hoop!'},
    {who:'ilyas',face:'think',say:'Hmm. Let the globe decide. The Earth is a big ball. Its very top and very bottom points are called the poles.'},
    {who:'ilyas',face:'happy',say:'Mapmakers draw lines on a globe, so every place gets its own numbers. Some lines say how far north a place is. Which way do they run?'}
  ],
  predict:{q:'On a globe, the lines that say "how far north" run...',c:'latlong-lines',truth:'round',opts:[
    {k:'round',label:'Round the world, like belts',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="#cfe8f7" stroke="#17395c" stroke-width="3"/><ellipse cx="50" cy="34" rx="33" ry="6" fill="none" stroke="#e08a1e" stroke-width="3"/><ellipse cx="50" cy="50" rx="38" ry="7" fill="none" stroke="#e08a1e" stroke-width="3"/><ellipse cx="50" cy="66" rx="33" ry="6" fill="none" stroke="#e08a1e" stroke-width="3"/></svg>'},
    {k:'pole',label:'From pole to pole, top to bottom',m:'latlong-swap',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="#cfe8f7" stroke="#17395c" stroke-width="3"/><ellipse cx="50" cy="50" rx="10" ry="38" fill="none" stroke="#2e7fc4" stroke-width="3"/><ellipse cx="50" cy="50" rx="26" ry="38" fill="none" stroke="#2e7fc4" stroke-width="3"/><path d="M50 12 V88" stroke="#2e7fc4" stroke-width="3"/></svg>'}]},
  toyTip:'Drag the dot round the globe, or use the buttons. Then press Show Pakistan.',
  toy:function(api){
    var S=api.state,D=Math.PI/180;
    var CX=175,CY=170,R=148,P0=20*D,L0=55;
    S.lat=30;S.lon=70;S.visN=true;S.visS=false;S.pak=false;S.zoom=0;S.zt=0;S.si=0;S.drag=false;S.done=false;
    var spots=[[30,70],[-20,30],[0,40],[10,80],[-30,110]];
    var LAND={
      eur:[[36,-9],[43,-9],[43,-2],[48,-5],[51,2],[54,8],[57,10],[55,22],[60,25],[66,25],[70,28],[69,40],[66,40],[68,60],[73,70],[77,100],[72,130],[70,160],[66,178],[62,165],[58,163],[52,156],[60,150],[55,135],[48,140],[43,132],[39,127],[35,129],[38,121],[31,122],[23,117],[21,108],[10,107],[9,105],[1,104],[8,98],[14,98],[16,94],[22,91],[21,87],[15,80],[8,77],[21,73],[25,67],[25,61],[23,59],[20,58],[17,55],[13,45],[12,43],[21,39],[28,34],[31,34],[36,36],[37,27],[40,26],[40,23],[37,23],[40,19],[45,13],[44,8],[43,3],[37,-2],[36,-6]],
      afr:[[35,-6],[37,10],[32,22],[31,32],[22,37],[12,43],[11,51],[2,46],[-5,40],[-15,41],[-25,35],[-34,26],[-34,18],[-23,14],[-12,13],[-5,9],[4,9],[5,-5],[10,-15],[21,-17],[28,-13]],
      aus:[[-11,132],[-12,142],[-19,147],[-28,153],[-38,147],[-35,138],[-35,117],[-22,114],[-14,127]],
      mad:[[-12,49],[-25,47],[-24,44],[-16,44]]
    };
    function view(z){R=148+322*z;P0=(20+10*z)*D;L0=55+14*z;}
    function proj(la,lo){var f=la*D,dl=(lo-L0)*D,cosc=Math.sin(P0)*Math.sin(f)+Math.cos(P0)*Math.cos(f)*Math.cos(dl);
      var x=Math.cos(f)*Math.sin(dl),y=Math.cos(P0)*Math.sin(f)-Math.sin(P0)*Math.cos(f)*Math.cos(dl);
      return {x:CX+R*x,y:CY-R*y,v:cosc>0.001};}
    function pp(la,lo){var p=proj(la,lo);if(!p.v){var dx=p.x-CX,dy=p.y-CY,d=Math.sqrt(dx*dx+dy*dy)||1;p.x=CX+dx/d*R;p.y=CY+dy/d*R;}return p;}
    function inv(px,py){var x=(px-CX)/R,y=-(py-CY)/R,rho=Math.sqrt(x*x+y*y);if(rho>0.98)return null;
      if(rho<1e-6)return {lat:P0/D,lon:L0};
      var c=Math.asin(rho),sc=Math.sin(c),cc=Math.cos(c);
      var la=Math.asin(cc*Math.sin(P0)+y*sc*Math.cos(P0)/rho);
      var lo=L0*D+Math.atan2(x*sc,rho*Math.cos(P0)*cc-y*Math.sin(P0)*sc);
      return {lat:la/D,lon:lo/D};}
    function line(fn,a,b,st){ctx.beginPath();var pen=false,t,p,q;for(t=a;t<=b+1e-6;t+=st){q=fn(t);p=proj(q[0],q[1]);if(p.v){if(!pen){ctx.moveTo(p.x,p.y);pen=true;}else ctx.lineTo(p.x,p.y);}else pen=false;}ctx.stroke();}
    function latLine(la,a,b){line(function(t){return [la,t];},a,b,2.5);}
    function lonLine(lo,a,b){line(function(t){return [t,lo];},a,b,2.5);}
    function poly(pts,fill,stroke){ctx.beginPath();pts.forEach(function(q,i){var p=pp(q[0],q[1]);if(i)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y);});ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=1.5;ctx.stroke();}
    function tag(s,x,y,col){ctx.font='800 17px Quicksand, sans-serif';ctx.textAlign='center';ctx.lineWidth=5;ctx.lineJoin='round';ctx.strokeStyle='rgba(255,255,255,.92)';ctx.strokeText(s,x,y);ctx.fillStyle=col||'#17395c';ctx.fillText(s,x,y);ctx.textAlign='left';}
    function pakA(la,lo){var u=(lo-69)/8,v=(la-30.5)/6.5,d=Math.sqrt(u*u+v*v);if(d>1)return 0;var a=Math.min(1,(1-d)*3);var ne=(u+v)/1.414;if(ne>0.1)a*=Math.max(0,1-(ne-0.1)*1.4);return a;}
    function mark(){if(S.lat>0)S.visN=true;if(S.lat<0)S.visS=true;}
    function setPos(la,lo){la=Math.max(-80,Math.min(80,la));var p=proj(la,lo);if(!p.v)return false;
      if(la===S.lat&&lo===S.lon)return true;S.lat=la;S.lon=lo;mark();if(window.SFX&&SFX.pop)SFX.pop();return true;}
    function fromPointer(x,y){if(x>346)return;var g=inv(x,y);if(!g)return;
      var la=Math.round(g.lat/10)*10,lo=Math.round(g.lon/10)*10;la=Math.max(-80,Math.min(80,la));
      var p=proj(la,lo);if(p.v&&Math.abs(p.x-CX)<R&&Math.abs(p.y-CY)<R)setPos(la,lo);}
    function fmt(v,a,b){return v===0?'0°':Math.abs(v)+'° '+(v>0?a:b);}

    api.button('Next spot ▶',function(){S.si=(S.si+1)%spots.length;var s=spots[S.si];if(!setPos(s[0],s[1])){S.lat=s[0];S.lon=s[1];mark();}},'go big');
    api.button('North ▲ 10°',function(){setPos(S.lat+10,S.lon);});
    api.button('South ▼ 10°',function(){setPos(S.lat-10,S.lon);});
    api.toggle('Show Pakistan',function(on){S.pak=on;S.zt=on?1:0;});
    api.onPointer({down:function(x,y){S.drag=true;fromPointer(x,y);},move:function(x,y){if(S.drag)fromPointer(x,y);},up:function(){S.drag=false;}});
    api.onTick(function(dt){
      S.zoom+=(S.zt-S.zoom)*Math.min(1,dt*4);if(Math.abs(S.zt-S.zoom)<0.003)S.zoom=S.zt;
      if(!S.done&&S.visN&&S.visS&&S.pak){S.done=true;api.ran({lat:S.lat,lon:S.lon,pak:true});api.say('The dot has been north and south of the equator, and Pakistan is on the globe!');}
    });
    api.onDraw(function(){
      view(S.zoom);var i,p,la,lo;
      ctx.fillStyle='#e9f1f8';ctx.fillRect(0,0,520,340);
      ctx.save();rr2(6,6,338,328,12);ctx.clip();
      ctx.fillStyle='#f4f9fd';ctx.fillRect(0,0,350,340);
      circ(CX,CY,R,'#bfe3f7','#17395c',3);
      /* continents: blobs, no borders */
      poly(LAND.eur,'#d9e6b8','rgba(110,140,80,.8)');poly(LAND.afr,'#d9e6b8','rgba(110,140,80,.8)');poly(LAND.aus,'#d9e6b8','rgba(110,140,80,.8)');poly(LAND.mad,'#d9e6b8','rgba(110,140,80,.8)');
      /* grid every 10 degrees */
      ctx.strokeStyle='rgba(23,57,92,.28)';ctx.lineWidth=1;ctx.setLineDash([]);
      for(la=-80;la<=80;la+=10)latLine(la,-180,180);
      for(lo=-180;lo<180;lo+=10)lonLine(lo,-90,90);
      /* the equator and the 0 degree line (imaginary lines, drawn dashed) */
      ctx.setLineDash([8,5]);ctx.lineWidth=3;ctx.strokeStyle='#8a3fa0';latLine(0,-180,180);ctx.strokeStyle='#2a8f7a';lonLine(0,-90,90);ctx.setLineDash([]);
      p=proj(0,L0-38);if(p.v&&p.y>20&&p.y<325&&p.x>40&&p.x<320)tag('equator 0°',p.x,p.y-8,'#8a3fa0');
      p=proj(8,0);if(p.v&&p.y>20&&p.y<325&&p.x>40&&p.x<320)tag('0° line',p.x,p.y,'#2a8f7a');
      /* Pakistan: a soft shape, northern and north-eastern edge fades out, no border line, no names */
      if(S.zoom>0.01){
        var rad=Math.max(2.6,R*D*1.1);
        for(la=24;la<=37;la++)for(lo=61;lo<=77;lo++){var a=pakA(la,lo);if(a>0.03){p=proj(la,lo);if(p.v){ctx.globalAlpha=a*0.22*Math.min(1,S.zoom*2);circ(p.x,p.y,rad,'#e9a23b');}}}
        ctx.globalAlpha=1;
        ctx.setLineDash([5,5]);ctx.lineWidth=2;ctx.strokeStyle='rgba(122,79,191,'+Math.min(1,S.zoom*1.5)+')';
        latLine(24,55,82);latLine(37,55,82);lonLine(61,19,41);lonLine(77,19,41);ctx.setLineDash([]);
        if(S.zoom>0.7){
          p=proj(37,57);tag('37° N',p.x,p.y-6,'#7a4fbf');p=proj(24,57);tag('24° N',p.x,p.y-6,'#7a4fbf');
          p=proj(21,61);tag('61° E',p.x,p.y+6,'#7a4fbf');p=proj(40,77);tag('77° E',p.x,p.y+6,'#7a4fbf');
          p=proj(33,72);ctx.fillStyle='#17395c';ctx.beginPath();ctx.moveTo(p.x,p.y-8);ctx.lineTo(p.x+7,p.y);ctx.lineTo(p.x,p.y+8);ctx.lineTo(p.x-7,p.y);ctx.closePath();ctx.fill();
          tag('Nuqta, about 33° N',p.x+10,p.y-12,'#17395c');
        }
      }
      /* the dot, with its own latitude belt and longitude line */
      ctx.lineWidth=3.5;ctx.strokeStyle='#e08a1e';latLine(S.lat,-180,180);ctx.strokeStyle='#2e7fc4';lonLine(S.lon,-90,90);
      p=proj(S.lat,S.lon);S.onScreen=p.v&&p.x>16&&p.x<334&&p.y>16&&p.y<324;
      if(p.v){circ(p.x,p.y,9,'#e2574c','#fff',3);}
      ctx.restore();
      rr2(6,6,338,328,12);ctx.strokeStyle='#cfe0ee';ctx.lineWidth=2;ctx.stroke();
      /* readout panel */
      panel(352,8,162,324);
      txt('Latitude',362,34,17,'#c47612');txt(fmt(S.lat,'N','S'),362,64,28,'#17395c');
      txt('Longitude',362,98,17,'#1f6fae');txt(fmt(S.lon,'E','W'),362,128,28,'#17395c');
      txt('Halves',362,162,17,'#46647f');
      txt(S.lat>0?'northern half':(S.lat<0?'southern half':'on the equator'),362,186,17,'#17395c');
      txt(S.lon>0?'eastern half':(S.lon<0?'western half':'on the 0° line'),362,208,17,'#17395c');
      ctx.fillStyle='#46647f';ctx.font='700 17px Quicksand, sans-serif';
      if(S.pak){wrap('Pakistan: a sketch, not to scale',362,242,142,20);}
      else wrap('Drag the dot, or press the buttons.',362,242,142,20);
      if(S.pak&&!S.onScreen){ctx.fillStyle='#b24a2a';wrap('The dot is off the edge. Switch Show Pakistan off.',362,292,142,20);}
    });
  },
  reveal:[
    {who:'ilyas',face:'happy',say:function(E){return E.pred==='round'?'You said round the world, like belts. Yes: the globe agrees with you.':'You said pole to pole. Hmm, the globe shows those lines are a different set. The "how far north" lines run round the world.';}},
    {who:'ilyas',face:'smug',say:'The line round the middle is the {{equator}}, at 0°. It is imaginary, only drawn on maps and globes. A train crosses it and nothing changes under the wheels.'},
    {who:'topi',face:'worry',say:'No red paint? Then where will Topi sit? Hoop!'},
    {who:'ilyas',face:'happy',say:'The belts are lines of {{latitude}}. Latitude tells how far north or south of the equator a place is. Pakistan lies between about 24° N and 37° N.'},
    {who:'taimur',face:'wow',say:'So 33° N is not 33 degrees of heat! Phew. My woolly hat is safe. But what about the lines that go top to bottom?'},
    {who:'ilyas',face:'happy',say:'Those lines of {{longitude}} run from pole to pole. Longitude tells how far east or west of the 0° line a place is.'},
    {who:'ilyas',face:'smug',say:'The equator cuts the Earth into a northern and a southern half. Each half is a {{hemisphere}}, a word for half a ball. The 0° line makes an eastern and a western half too.'},
    {who:'inaya',face:'cheer',say:'And 33° N is Nuqta Junction\'s own latitude! Clue five says: near here. Score: Taimur nil, globe one.'},
    {who:'ilyas',face:'happy',say:'So: latitude lines go round the world like belts. Pakistan is north of the equator and east of the middle line.'}
  ],
  why:[
    {q:'But WHY does the number have an N next to it?',a:'The N says north of the equator. A place south of it gets an S. Without the letter you would not know which way to go.'},
    {q:'But WHY is 33° N not a temperature?',a:'Degrees measure many things. Here a degree is a slice of the way round the Earth, counted from the equator. It is the same on a frosty day or a hot one.'},
    {q:'Could I see the equator from the train?',a:'No. It is only drawn on maps and globes. The ground looks the same on both sides of it.'}
  ],
  turn:[
    {type:'teach',c:'latlong-lines',q:'Topi says: "Latitude lines go round like belts, and Pakistan is north of the equator." Taimur shakes his head. Who is right?',opts:['Topi: they go round, and Pakistan is north',{t:'Taimur: they run from pole to pole, top to bottom',m:'latlong-swap'},{t:'Taimur: Pakistan is south of the equator',m:'latlong-south'}],a:0,why:'Latitude lines go round the world like belts. Pakistan is north of the equator and east of the middle line.',hint:'Think of belts: do they run round a waist or up and down?'},
    {type:'num',c:'latlong-lines',q:'On the globe, Pakistan reaches from about 24° N up to about 37° N. How many degrees of latitude is that?',a:13,unit:'degrees',min:0,max:70,step:1,wrong:{'61':'latlong-add'},why:'37 - 24 = 13 degrees. To find the gap between two numbers, take the smaller away from the bigger.',hint:'Find the gap between the two numbers: subtract.',uses:['latitude']},
    {c:'latlong-hemi',q:'Which two halves of the globe is Pakistan in?',opts:['Northern and eastern',{t:'Southern and eastern, below the equator',m:'latlong-south'},{t:'Northern and western, left of the 0° line',m:'latlong-ew'}],a:0,why:'Pakistan is north of the equator and east of the 0° line.',hint:'Is Pakistan above or below the equator, and right or left of the 0° line?',uses:['hemisphere']},
    {type:'fill',c:'latlong-lines',q:'How far a place is north or south of the equator is its ___.',bank:['latitude',{t:'longitude',m:'latlong-swap'},{t:'temperature',m:'latlong-temp'}],a:'latitude',why:'Latitude counts degrees north or south of the equator. It is not a temperature.',hint:'The belts round the world are lines of this word.',uses:['latitude']},
    {c:'latlong-lines',q:'Topi flies down to sit on the equator. What does he find on the ground?',opts:['Ordinary ground or sea, no line',{t:'A red line painted along the ground',m:'latlong-painted'},{t:'Ground frozen at exactly 0 degrees',m:'latlong-temp'}],a:0,why:'The equator is imaginary. It is drawn on maps and globes. In a few places people have painted a line for visitors, but the Earth itself has no line.',hint:'Remember the train that crossed it and felt nothing.',uses:['equator']},
    {type:'num',c:'latlong-lines',q:'Pakistan stretches from about 61° E to about 77° E. How many degrees of longitude is that?',a:16,unit:'degrees',min:0,max:140,step:1,wrong:{'138':'latlong-add'},hard:true,why:'77 - 61 = 16 degrees. Longitude gaps work like latitude gaps: subtract.',hint:'Take the smaller number away from the bigger one.',uses:['longitude']},
    {c:'latlong-hemi',transfer:true,q:'A ship\'s screen reads 10° N, 50° E. Where is the ship?',opts:['North of the equator and east of 0°',{t:'South of the equator, east of the 0° line',m:'latlong-south'},{t:'About 10 km north of the equator',m:'latlong-km'}],a:0,why:'N means north of the equator and E means east of the 0° line. The numbers are degrees, not kilometres.',hint:'The letters tell you the direction. The numbers are degrees.'}
  ],
  more:[
    {type:'num',c:'latlong-lines',q:'Pretend Town A is at 8° N. Town B is 25 degrees of latitude further north. What is the latitude of Town B, in degrees north?',a:33,unit:'° N',min:0,max:90,step:1,
      why:'Latitude counts north from the equator, so 8 + 25 = 33° N.'},
    {c:'latlong-lines',q:'You find a line on a globe that runs from the North Pole to the South Pole. What kind of line is it?',
      opts:['A line of longitude',{t:'A line of latitude',m:'latlong-swap'},'The equator itself'],a:0,
      why:'Longitude lines run from pole to pole. Latitude lines go round like belts.'},
    {c:'latlong-hemi',q:'A pretend ship is at 20° S, 30° W. Which two halves of the globe is it in?',
      opts:[{t:'Southern and eastern',m:'latlong-ew'},'Southern and western','Northern and western'],a:1,
      why:'S means south of the equator, and W means west of the 0° line.'},
    {c:'latlong-hemi',q:'A pretend town is at 12° S, 45° E. Which hemispheres does it share with Pakistan?',
      opts:['Only the northern one',{t:'Both south and east',m:'latlong-south'},'Only the eastern one'],a:2,
      why:'Pakistan is north and east. The town is east too, but it is south of the equator.'}
  ],
  recall:[
    {c:'grid-order',q:'A park map names the ice-cream stall as square 1705. Which way do you move first?',opts:['Along the bottom first, then up',{t:'Up the side first, then along the bottom',m:'grid-swap'},'Whichever number is bigger'],a:0,why:'Eastings come first: along the corridor, then up the stairs.',hint:'Corridor first, then stairs.'},
    {c:'scale-maps',q:'A zoo map and a district map are printed on the same size of paper. What is true?',opts:['Each has its own scale bar',{t:'Both have the same scale',m:'scale-allsame'},{t:'The bigger drawing shows the bigger place',m:'scale-bigmap'}],a:0,why:'Different maps have different scales, so you must read each map\'s own scale bar.',hint:'Look at what each map\'s scale bar says one mark stands for.'},
    {c:'dir-north',q:'On a beach map the north arrow points to the top. Mina turns round to face the sea. Where is north now?',opts:['Still where the arrow points',{t:'Wherever Mina faces after her turn',m:'dir-beak'},{t:'Up, high in the sky above her',m:'dir-sky'}],a:0,why:'North stays where the north arrow and the compass needle point. It does not turn with you.',hint:'Does the north arrow move when Mina turns?'}
  ],
  gadget:{id:'globeNet',name:'Globe Net',line:'A net of lines that gives every place on Earth its own two numbers.'},
  next:{beats:[
    {who:'inaya',face:'happy',say:'Clue five solved. The place at 33° N is on Nuqta Junction\'s own latitude, so it is near. Only one clue is left.'},
    {who:'taimur',face:'think',say:'The last clue just says "300". Three hundred what? Three hundred jalebis? Three hundred hops?'},
    {who:'ilyas',face:'happy',say:'Hmm. A map of a hill uses numbers like that. We will walk up Trig Hill in the morning, with Baqar, and let the map decide.'},
    {who:'topi',face:'smug',say:'Topi will lead the way. From the sky. Hoop!'}
  ],teaser:'Coming next: Hills on Flat Paper'}
});
})();
