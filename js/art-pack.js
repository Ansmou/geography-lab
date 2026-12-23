/* Story Lab: subject art for Geography (cast, home scene and the g1/g2 places). Loaded after art.js.
   Cast: ilyas, taimur, inaya (outfits change per world g1..g4, base outfit at home), topi the hoopoe and express the tortoise (small),
   guests baqar, sitara, mehboob, junaid.
   Scenes here: junction (home), mapRoom, trigHill, weatherYard, canalBank. (saltMine, town, globeRoom, coast and all ART.props live in
   art-scenes2.js and art-props.js.) Every scene is 800 x 340 and ends with o.inner. o = {sky, world, scene, inner}; the world and sky
   repaint the weather: g1 frosty clear morning, g2 grey-purple monsoon with puddles, g3 golden harvest noon, g4 starry and pink dawn. */
(function(){
'use strict';
if(!ART.ctx)ART.ctx={world:null,scene:null};

/* ---------- people: base outfit at home, a new outfit in each world ---------- */
var WAIST='<path d="M38 104 L52 100 L54 154 L30 154Z M82 104 L68 100 L66 154 L90 154Z" fill="#6b4f35"/><g fill="#e8c27a"><circle cx="44" cy="122" r="1.8"/><circle cx="44" cy="136" r="1.8"/><circle cx="76" cy="122" r="1.8"/><circle cx="76" cy="136" r="1.8"/></g><path d="M78 126 Q86 136 80 144" fill="none" stroke="#d9a62a" stroke-width="1.6"/>';
var BEANIE=function(crown,band,pom){return '<path d="M35 32 Q35 8 60 8 Q85 8 85 32Z" fill="'+crown+'"/><rect x="32" y="24" width="56" height="10" rx="5" fill="'+band+'"/><circle cx="60" cy="7" r="6" fill="'+pom+'"/>';};
var POCKET=function(x,y){return '<rect x="'+x+'" y="'+y+'" width="14" height="12" rx="2" fill="#55633a" stroke="#434f2e" stroke-width="1.4"/><path d="M'+x+' '+(y+4)+' H'+(x+14)+'" stroke="#434f2e" stroke-width="1.2"/>';};
var OUT={
  ilyas:{
    base:{skin:'#b07a52',hair:'short',hairCol:'#e6e2da',beard:true,glasses:true,top:'#efe6d2',topDark:'#6b4f35',bottom:'#efe6d2',shoes:'#3a2a1a',extra:WAIST},
    g1:{skin:'#b07a52',hair:'short',hairCol:'#e6e2da',beard:true,glasses:true,top:'#efe6d2',topDark:'#6b4f35',bottom:'#efe6d2',shoes:'#3a2a1a',
      extra:WAIST+'<path d="M24 100 Q60 88 96 100 L102 142 Q60 132 18 142Z" fill="#8a5a34" stroke="#6b4426" stroke-width="1.6"/><path d="M30 108 Q60 120 90 108" fill="none" stroke="#a87a4c" stroke-width="1.6"/><path d="M26 124 H94 M24 134 H96" stroke="#6b4426" stroke-width="1" stroke-dasharray="3 3"/><path d="M22 142 v6 M30 141 v6 M38 140 v6 M82 140 v6 M90 141 v6 M98 142 v6" stroke="#8a5a34" stroke-width="2"/>'},
    g2:{skin:'#b07a52',hair:'short',hairCol:'#e6e2da',beard:true,glasses:true,top:'#efe6d2',topDark:'#6b4f35',bottom:'#efe6d2',shoes:'#3a2a1a',
      extra:WAIST+'<path d="M26 98 Q60 86 94 98 L104 154 Q60 164 16 154Z" fill="#dff1fa" opacity=".5" stroke="#9cc4dc" stroke-width="2"/><path d="M34 104 Q60 116 86 104" fill="none" stroke="#fff" stroke-width="2" opacity=".85"/><path d="M28 122 L24 146 M96 122 L100 146" stroke="#fff" stroke-width="2" opacity=".7"/>'},
    g3:{skin:'#b07a52',hair:'cap',capCol:'#f0e6c8',hairCol:'#e6e2da',beard:true,glasses:true,top:'#f8f2e0',topDark:'#d8cdb0',bottom:'#f4eedd',shoes:'#6b4a2a',
      extra:'<path d="M78 126 Q86 136 80 144" fill="none" stroke="#d9a62a" stroke-width="1.6"/><rect x="70" y="120" width="16" height="14" rx="2" fill="#efe3c0" stroke="#d8cdb0" stroke-width="1.4"/>'},
    g4:{skin:'#b07a52',hair:'short',hairCol:'#e6e2da',beard:true,glasses:true,top:'#efe6d2',topDark:'#6b4f35',bottom:'#efe6d2',shoes:'#3a2a1a',
      extra:WAIST+'<path d="M32 98 Q60 112 88 98 L92 110 Q60 126 28 110Z" fill="#b5483a"/><path d="M84 106 Q100 120 94 156 L82 154 Q86 126 78 114Z" fill="#b5483a"/><path d="M82 138 H94 M82 146 H93" stroke="#efe6d2" stroke-width="2"/><path d="M90 156 v6 M86 156 v6 M82 156 v6" stroke="#b5483a" stroke-width="2"/>'}
  },
  taimur:{
    base:{skin:'#c68a5a',hair:'curly',hairCol:'#1d1a18',top:'#d62839',topDark:'#a01e2b',bottom:'#264653',shoes:'#f4a261'},
    g1:{skin:'#c68a5a',hair:'curly',hairCol:'#1d1a18',top:'#d62839',topDark:'#a01e2b',bottom:'#264653',shoes:'#f4a261',
      extra:'<path d="M30 126 H90 M29 134 H91" stroke="#f4efe6" stroke-width="3"/><path d="M44 98 Q60 112 76 98 L77 106 Q60 120 43 106Z" fill="#a01e2b"/>'+BEANIE('#2a6f97','#f4efe6','#f4efe6')},
    g2:{skin:'#c68a5a',hair:'curly',hairCol:'#1d1a18',top:'#f2c230',topDark:'#d9a416',bottom:'#264653',shoes:'#2a6f97',
      extra:'<path d="M34 98 Q60 120 86 98 L90 110 Q60 132 30 110Z" fill="#d9a416"/><path d="M60 114 V156" stroke="#b8860b" stroke-width="2"/><g fill="#b8860b"><circle cx="60" cy="124" r="2"/><circle cx="60" cy="136" r="2"/><circle cx="60" cy="148" r="2"/></g><path d="M36 132 H50 M70 132 H84" stroke="#b8860b" stroke-width="2.4" stroke-linecap="round"/>'},
    g3:{skin:'#c68a5a',hair:'cap',capCol:'#e36a3c',hairCol:'#1d1a18',top:'#f6e7b8',topDark:'#d9c27a',bottom:'#4a6f8a',shoes:'#f4a261',
      extra:'<path d="M30 126 H90" stroke="#e8d59a" stroke-width="2"/>'},
    g4:{skin:'#c68a5a',hair:'curly',hairCol:'#1d1a18',top:'#6f7f4a',topDark:'#55633a',bottom:'#264653',shoes:'#f4a261',
      extra:POCKET(34,114)+POCKET(72,114)+POCKET(33,134)+POCKET(73,134)+'<path d="M60 108 V156" stroke="#434f2e" stroke-width="2"/><path d="M44 98 Q60 114 76 98 L72 104 Q60 122 48 104Z" fill="#d62839"/>'}
  },
  inaya:{
    base:{skin:'#a8714a',hair:'hijab',scarf:'#3d5a80',top:'#ee9b00',topDark:'#b87700',bottom:'#f6f1e7',shoes:'#5a3b2a'},
    g1:{skin:'#a8714a',hair:'hijab',scarf:'#3d5a80',top:'#ee9b00',topDark:'#b87700',bottom:'#f6f1e7',shoes:'#5a3b2a',
      extra:'<path d="M34 104 Q16 122 24 144 L33 141 Q28 124 40 112Z M86 104 Q104 122 96 144 L87 141 Q92 124 80 112Z" fill="#9aa0a8"/><path d="M32 102 L50 100 L52 156 L28 156Z M88 102 L70 100 L68 156 L92 156Z" fill="#9aa0a8" stroke="#7a8089" stroke-width="1.4"/><g fill="#6b7078"><circle cx="45" cy="118" r="1.8"/><circle cx="45" cy="132" r="1.8"/><circle cx="45" cy="146" r="1.8"/></g>'},
    g2:{skin:'#a8714a',hair:'hijab',scarf:'#3d5a80',top:'#1f3a5f',topDark:'#162b47',bottom:'#f6f1e7',shoes:'#2f6f4e',
      extra:'<path d="M34 98 Q60 118 86 98 L90 108 Q60 128 30 108Z" fill="#162b47"/><g fill="#f2c230"><circle cx="60" cy="122" r="2.2"/><circle cx="60" cy="134" r="2.2"/><circle cx="60" cy="146" r="2.2"/></g><rect x="39" y="164" width="17" height="26" rx="5" fill="#2f6f4e"/><rect x="64" y="164" width="17" height="26" rx="5" fill="#2f6f4e"/><path d="M42 168 H53 M67 168 H78" stroke="#4f9a72" stroke-width="2"/>'},
    g3:{skin:'#a8714a',hair:'hijab',scarf:'#3d5a80',top:'#f2c46a',topDark:'#d9a43e',bottom:'#f6f1e7',shoes:'#5a3b2a',
      extra:'<ellipse cx="60" cy="25" rx="46" ry="8" fill="#e8c76a" stroke="#c9a23e" stroke-width="1.6"/><path d="M38 25 Q38 1 60 1 Q82 1 82 25Z" fill="#f0d680" stroke="#c9a23e" stroke-width="1.6"/><rect x="38" y="17" width="44" height="6" fill="#d94b3d"/><path d="M46 24 L44 8 M60 24 V3 M74 24 L76 8" stroke="#d9b852" stroke-width="1.2"/>'},
    g4:{skin:'#a8714a',hair:'hijab',scarf:'#3d5a80',top:'#8a7a4a',topDark:'#6b5d38',bottom:'#f6f1e7',shoes:'#5a3b2a',
      extra:'<path d="M60 106 V156" stroke="#6b5d38" stroke-width="2"/><path d="M44 100 Q60 148 76 100" fill="none" stroke="#3a2a22" stroke-width="2.4"/><g fill="#2a2a2a"><rect x="46" y="124" width="12" height="18" rx="4"/><rect x="62" y="124" width="12" height="18" rx="4"/></g><rect x="56" y="130" width="8" height="5" fill="#3a3a3a"/><circle cx="52" cy="142" r="3.4" fill="#8fb4d0"/><circle cx="68" cy="142" r="3.4" fill="#8fb4d0"/><rect x="34" y="112" width="12" height="10" rx="2" fill="#6b5d38"/><rect x="74" y="112" width="12" height="10" rx="2" fill="#6b5d38"/>'}
  }
};
function outfitted(key){
  var cache={};
  return {fn:function(f,h){
    var w=(ART.ctx&&ART.ctx.world)||'',set=OUT[key],o=set[w]||set.base,k=set[w]?w:'base';
    return (cache[k]||(cache[k]=ART.person(o)))(f,h);
  }};
}
ART.cast.ilyas=outfitted('ilyas');
ART.cast.taimur=outfitted('taimur');
ART.cast.inaya=outfitted('inaya');

/* guests: one per world, one outfit each */
ART.cast.baqar={fn:ART.person({skin:'#c99a73',hair:'cap',capCol:'#f2b134',hairCol:'#2a1f18',top:'#ff9f1c',topDark:'#3a3a3a',bottom:'#3d405b',shoes:'#2a2a2a',
  extra:'<path d="M46 100 L50 156 M74 100 L70 156" stroke="#3a3a3a" stroke-width="3"/><path d="M33 124 H87 M32 138 H88" stroke="#f4f4c0" stroke-width="4"/><rect x="80" y="112" width="10" height="8" rx="1.5" fill="#3a3a3a"/>'})};
ART.cast.sitara={fn:ART.person({skin:'#b8825a',hair:'long',hairCol:'#2a1a12',top:'#7b2cbf',topDark:'#5a1f8a',bottom:'#2a2a2a',shoes:'#ffd166',
  extra:'<path d="M34 98 Q60 112 86 98 L90 108 Q60 126 30 108Z" fill="#ffd166"/><path d="M80 108 Q94 122 88 144 L80 142 Q84 126 74 114Z" fill="#ffd166"/><path d="M60 114 V156" stroke="#5a1f8a" stroke-width="2"/><g fill="#ffd166"><circle cx="60" cy="128" r="2"/><circle cx="60" cy="142" r="2"/></g>'})};
ART.cast.mehboob={fn:ART.person({skin:'#9a6640',hair:'cap',capCol:'#ffffff',hairCol:'#4a4a4a',beard:true,top:'#e9c46a',topDark:'#6b4226',bottom:'#f1faee',shoes:'#5a3a1a',
  extra:'<path d="M28 100 Q50 94 72 104 L68 122 Q46 112 26 116Z" fill="#c8302e"/><path d="M34 106 L66 114 M32 112 L64 120" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 3"/>'})};
ART.cast.junaid={fn:ART.person({skin:'#b07850',hair:'short',hairCol:'#3a2a22',glasses:true,top:'#ff6d00',topDark:'#c45000',bottom:'#1d3557',shoes:'#3a3a3a',
  extra:'<circle cx="41" cy="72" r="4.4" fill="#e87a6a" opacity=".5"/><circle cx="79" cy="72" r="4.4" fill="#e87a6a" opacity=".5"/><path d="M30 98 Q60 114 90 98 L94 110 Q60 130 26 110Z" fill="#f3efe6"/><path d="M60 118 V156" stroke="#c45000" stroke-width="2.4"/><rect x="34" y="132" width="14" height="12" rx="3" fill="#e65f00" stroke="#c45000" stroke-width="1.4"/><rect x="72" y="132" width="14" height="12" rx="3" fill="#e65f00" stroke="#c45000" stroke-width="1.4"/>'})};

/* ---------- Topi the hoopoe (100 x 100, small): faces happy cheer wow think smug worry. Crest up = proud, down = worried ---------- */
function feather(bx,by,tx,ty,w){
  var dx=tx-bx,dy=ty-by,l=Math.sqrt(dx*dx+dy*dy),nx=-dy/l*w,ny=dx/l*w,mx=(bx+tx)/2,my=(by+ty)/2,px=bx+dx*.68,py=by+dy*.68,r=function(n){return Math.round(n*10)/10;};
  return '<path d="M'+r(bx+nx)+' '+r(by+ny)+' Q'+r(mx+nx*1.4)+' '+r(my+ny*1.4)+' '+tx+' '+ty+' Q'+r(mx-nx*1.4)+' '+r(my-ny*1.4)+' '+r(bx-nx)+' '+r(by-ny)+'Z" fill="#e3a16f" stroke="#c9824f" stroke-width="1"/>'
    +'<path d="M'+r(px+nx*.7)+' '+r(py+ny*.7)+' Q'+r(px+dx*.17+nx*.7)+' '+r(py+dy*.17+ny*.7)+' '+tx+' '+ty+' Q'+r(px+dx*.17-nx*.7)+' '+r(py+dy*.17-ny*.7)+' '+r(px-nx*.7)+' '+r(py-ny*.7)+'Z" fill="#2a2428"/>';
}
function topi(f){
  f=f||'happy';
  var K='#2a2428',B='#e3a16f',BD='#c9824f',W='#f8f4ec',eyes,extra='',up=true,i;
  var eye=function(x,y,r,dx,dy){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+K+'"/><circle cx="'+(x+1+(dx||0))+'" cy="'+(y-1.2+(dy||0))+'" r="'+(r*.34)+'" fill="#fff"/>';};
  if(f==='cheer'){
    eyes='<path d="M35 37 Q41 30 47 37 M53 37 Q59 30 65 37" fill="none" stroke="'+K+'" stroke-width="3" stroke-linecap="round"/>';
    extra='<circle cx="32" cy="45" r="4" fill="#f09a8a" opacity=".6"/><circle cx="68" cy="45" r="4" fill="#f09a8a" opacity=".6"/>';
  }else if(f==='wow'){
    eyes=eye(41,36,4.8)+eye(59,36,4.8);
    extra='<path d="M22 34 L15 31 M22 42 L15 44 M78 34 L85 31 M78 42 L85 44" stroke="'+K+'" stroke-width="2.2" stroke-linecap="round"/>';
  }else if(f==='think'){
    eyes=eye(41,36,3.8,-1.8,-1.6)+eye(59,36,3.8,-1.8,-1.6);
    extra='<path d="M33 27 L46 31" stroke="'+K+'" stroke-width="2.6" stroke-linecap="round"/><circle cx="80" cy="30" r="2" fill="#bcd"/><circle cx="86" cy="22" r="3" fill="#bcd"/>';
  }else if(f==='smug'){
    eyes='<path d="M36 36 A5 5 0 0 0 46 36Z" fill="'+K+'"/><path d="M54 36 A5 5 0 0 0 64 36Z" fill="'+K+'"/><path d="M35 36 H47 M53 36 H65" stroke="'+K+'" stroke-width="2.4" stroke-linecap="round"/>';
  }else if(f==='worry'){
    up=false;
    eyes=eye(41,37,3.8)+eye(59,37,3.8);
    extra='<path d="M34 28 L46 33 M66 28 L54 33" stroke="'+K+'" stroke-width="2.6" stroke-linecap="round"/><path d="M76 24 Q80 32 76 36 Q72 32 76 24Z" fill="#8fd0f5"/>';
  }else{
    eyes=eye(41,36,4)+eye(59,36,4);
  }
  var tips=up?[[22,9],[35,3],[50,1],[65,3],[78,9]]:[[20,34],[24,24],[50,11],[76,24],[80,34]],bases=[[40,27],[45,24],[50,23],[55,24],[60,27]],crest='';
  for(i=0;i<5;i++)crest+=feather(bases[i][0],bases[i][1],tips[i][0],tips[i][1],4.2);
  return '<g class="ch topi"><ellipse cx="50" cy="97" rx="26" ry="3.6" fill="rgba(60,40,20,.2)"/>'
    +'<path d="M38 86 L34 100 L66 100 L62 86Z" fill="'+K+'"/><path d="M36 93 H64 M35 97 H65" stroke="'+W+'" stroke-width="3"/>'
    +'<path d="M42 96 v3 M58 96 v3" stroke="#8a7a6a" stroke-width="2.4" stroke-linecap="round"/>'
    +'<path d="M26 58 Q15 80 30 96 Q38 80 37 58Z" fill="'+K+'"/><path d="M74 58 Q85 80 70 96 Q62 80 63 58Z" fill="'+K+'"/>'
    +'<g fill="none" stroke="'+W+'" stroke-width="3"><path d="M20 70 Q28 66 37 70 M18 80 Q27 76 35 80 M22 90 Q29 86 34 89"/><path d="M80 70 Q72 66 63 70 M82 80 Q73 76 65 80 M78 90 Q71 86 66 89"/></g>'
    +'<ellipse cx="50" cy="70" rx="22" ry="25" fill="'+B+'"/><ellipse cx="50" cy="76" rx="13" ry="17" fill="#f2cfa6"/>'
    +'<path d="M44 66 Q50 70 56 66 M42 76 Q50 80 58 76" fill="none" stroke="'+BD+'" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>'
    +crest
    +'<circle cx="50" cy="39" r="19" fill="'+B+'"/><ellipse cx="50" cy="46" rx="12" ry="9" fill="#f2cfa6"/>'
    +'<g class="eye" style="transform-box:fill-box;transform-origin:center">'+eyes+'</g>'+extra
    +'<path d="M45 44 Q50 41 55 44 Q55 58 51 74 Q50 75 49 74 Q45 58 45 44Z" fill="'+K+'"/><path d="M48 47 Q49 60 50 70" stroke="#5a4a50" stroke-width="1.2" fill="none"/></g>';
}
ART.cast.topi={fn:topi,small:true};

/* ---------- Express the tortoise (100 x 100, small, never speaks): faces are eyes only ---------- */
function express(f){
  f=f||'happy';
  var K='#2a2a20',eyes,extra='';
  var eye=function(x,y,r,dx,dy){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+K+'"/><circle cx="'+(x+.9+(dx||0))+'" cy="'+(y-1+(dy||0))+'" r="'+(r*.34)+'" fill="#fff"/>';};
  if(f==='cheer'){eyes='<path d="M38 77 Q43 71 48 77 M52 77 Q57 71 62 77" fill="none" stroke="'+K+'" stroke-width="2.6" stroke-linecap="round"/>';}
  else if(f==='wow'){eyes=eye(43,76,4.4)+eye(57,76,4.4);}
  else if(f==='think'){eyes=eye(43,76,3.4,-1.6,-1.5)+eye(57,76,3.4,-1.6,-1.5);extra='<path d="M36 69 L47 72" stroke="'+K+'" stroke-width="2.4" stroke-linecap="round"/>';}
  else if(f==='smug'){eyes='<path d="M39 77 A4 4 0 0 0 47 77Z" fill="'+K+'"/><path d="M53 77 A4 4 0 0 0 61 77Z" fill="'+K+'"/><path d="M38 77 H48 M52 77 H62" stroke="'+K+'" stroke-width="2.2" stroke-linecap="round"/>';}
  else if(f==='worry'){eyes=eye(43,77,3.4)+eye(57,77,3.4);extra='<path d="M37 70 L47 74 M63 70 L53 74" stroke="'+K+'" stroke-width="2.4" stroke-linecap="round"/><path d="M70 66 Q74 73 70 77 Q66 73 70 66Z" fill="#8fd0f5"/>';}
  else{eyes=eye(43,76,3.4)+eye(57,76,3.4);}
  return '<g class="ch express"><ellipse cx="50" cy="97" rx="40" ry="4" fill="rgba(60,40,20,.2)"/>'
    +'<ellipse cx="22" cy="90" rx="11" ry="8" fill="#a39a6b"/><ellipse cx="78" cy="90" rx="11" ry="8" fill="#a39a6b"/>'
    +'<path d="M14 94 v3 M20 96 v3 M26 96 v3 M74 96 v3 M80 96 v3 M86 94 v3" stroke="#6f6648" stroke-width="2" stroke-linecap="round"/>'
    +'<path d="M12 78 Q12 22 50 22 Q88 22 88 78Z" fill="#7a8450" stroke="#5f6a3c" stroke-width="2.4"/>'
    +'<g fill="#a3ad6b" stroke="#5f6a3c" stroke-width="2" stroke-linejoin="round"><path d="M40 32 H60 L66 48 L50 56 L34 48Z"/><path d="M18 56 L32 52 L40 64 L34 76 L16 76Z"/><path d="M82 56 L68 52 L60 64 L66 76 L84 76Z"/><path d="M42 62 L58 62 L62 76 L38 76Z"/></g>'
    +'<path d="M66 30 Q80 26 84 40 Q70 44 66 30Z" fill="#4f9a3c"/><path d="M68 32 Q76 34 82 40" fill="none" stroke="#3a7a2a" stroke-width="1.4"/>'
    +'<rect x="10" y="74" width="80" height="9" rx="4.5" fill="#5f6a3c"/>'
    +'<ellipse cx="50" cy="80" rx="16" ry="14" fill="#a39a6b"/><path d="M38 90 Q50 95 62 90" fill="none" stroke="#8a8158" stroke-width="2"/>'
    +'<g class="eye" style="transform-box:fill-box;transform-origin:center">'+eyes+'</g>'+extra
    +'<path d="M48 83 v1.5 M52 83 v1.5" stroke="#6f6648" stroke-width="1.8" stroke-linecap="round"/><path d="M45 88 Q50 91 55 88" fill="none" stroke="#6f6648" stroke-width="1.8" stroke-linecap="round"/></g>';
}
ART.cast.express={fn:express,small:true};

/* ---------- the weather of each world (shared by all the places drawn here) ---------- */
function env(o){
  var w=o.world||'',s=o.sky,e={w:w,top:'#8fd0f5',bot:'#fdeccb',sun:[640,70,'#fff3b0',28],cl:'#fff',cop:.9,hill:'#b9c9a2',hill2:'#a6bb8a',field:'#9cc063',field2:'#86b04e',grass:'#8fbf5a',mound:'#9fbf6a',plat:'#d9cdb6',pl:'#c2b499',tree:'#4f8f45',tree2:'#64a954',water:'#6fb3d2',stars:0,frost:0,puddle:0,dust:0,shadow:0};
  if(w==='g1'){e.top='#6fb7ee';e.bot='#eaf4fa';e.sun=[110,132,'#fff6c8',22];e.cop=.55;e.hill='#a7bdb6';e.hill2='#93aca6';e.field='#b3c08c';e.field2='#a0b078';e.grass='#a9b98a';e.mound='#b4bd95';e.plat='#d5d9dc';e.pl='#b8bec4';e.tree='#5b8a58';e.tree2='#6e9c68';e.water='#8fc4dc';e.frost=1;e.shadow=1;}
  else if(w==='g2'){e.top='#4f4a78';e.bot='#bdaec6';e.sun=null;e.cl='#6c6592';e.hill='#7f86a0';e.hill2='#6d7592';e.field='#5f9a4a';e.field2='#4e8a3e';e.grass='#5a8f48';e.mound='#5f9a4a';e.plat='#b9b2a6';e.pl='#9d968a';e.tree='#3f7a45';e.tree2='#4f8c52';e.water='#85a0a6';e.puddle=1;}
  else if(w==='g3'){e.top='#74bff0';e.bot='#fff0bf';e.sun=[560,56,'#fffbe0',30];e.cop=.6;e.hill='#d8c98e';e.hill2='#c9b878';e.field='#e2bf4a';e.field2='#d1a93a';e.grass='#cdb86a';e.mound='#d9bf6a';e.plat='#e0cfa6';e.pl='#c9b688';e.tree='#5c9a48';e.tree2='#73ad55';e.water='#6fb0c4';e.dust=1;}
  else if(w==='g4'){e.top='#2c2f6e';e.bot='#f4a98c';e.sun=[620,238,'#ffd2a0',28];e.cop=.5;e.cl='#f7c9d4';e.hill='#7a6a9a';e.hill2='#6a5a8a';e.field='#6a8a6a';e.field2='#5a7a5e';e.grass='#5f8460';e.mound='#6a8a6a';e.plat='#b9a9b0';e.pl='#9d8d98';e.tree='#3a6a52';e.tree2='#4a7a5e';e.water='#6a8cb8';e.stars=1;}
  if(s==='dusk'){e.top='#3b3f7a';e.bot='#ffc27a';e.sun=[640,226,'#ffd27a',28];e.cop=.45;}
  else if(s==='night'){e.top='#070b24';e.bot='#3b3f7a';e.sun=[650,72,'#fff3b0',18];e.cop=.2;e.stars=1;}
  e.lit=(e.stars||s==='dusk'||s==='night')?1:0;
  return e;
}
var STARS=[[40,24],[96,70],[150,30],[210,92],[262,40],[318,78],[372,20],[430,64],[488,102],[540,34],[596,86],[700,26],[752,70],[780,104],[60,120],[330,40],[690,100]];
function clouds(e){
  if(e.w==='g2')return '<g fill="#4d4770"><ellipse cx="120" cy="70" rx="120" ry="42"/><ellipse cx="330" cy="40" rx="140" ry="46"/><ellipse cx="560" cy="64" rx="130" ry="44"/><ellipse cx="740" cy="40" rx="110" ry="40"/></g><g fill="#6c6592"><ellipse cx="90" cy="52" rx="80" ry="30"/><ellipse cx="300" cy="22" rx="90" ry="30"/><ellipse cx="560" cy="44" rx="90" ry="30"/><ellipse cx="720" cy="22" rx="70" ry="26"/></g><g fill="#9a93bd" opacity=".8"><ellipse cx="70" cy="36" rx="46" ry="16"/><ellipse cx="520" cy="26" rx="50" ry="16"/><ellipse cx="320" cy="8" rx="50" ry="14"/></g><g fill="#7d749f" opacity=".7"><ellipse cx="200" cy="130" rx="80" ry="22"/><ellipse cx="640" cy="120" rx="90" ry="22"/></g>';
  if(e.w==='g1')return '<g fill="#fff" opacity=".6"><ellipse cx="300" cy="50" rx="110" ry="5"/><ellipse cx="520" cy="80" rx="80" ry="4"/><ellipse cx="700" cy="40" rx="60" ry="4"/><ellipse cx="420" cy="30" rx="50" ry="3"/></g>';
  if(e.w==='g4')return '<g fill="'+e.cl+'" opacity=".6"><ellipse cx="180" cy="120" rx="110" ry="6"/><ellipse cx="460" cy="150" rx="140" ry="6"/><ellipse cx="700" cy="110" rx="80" ry="5"/></g>';
  return '<g fill="'+e.cl+'" opacity="'+e.cop+'"><ellipse cx="130" cy="62" rx="42" ry="13"/><ellipse cx="160" cy="52" rx="28" ry="12"/><ellipse cx="420" cy="40" rx="38" ry="11"/><ellipse cx="450" cy="32" rx="24" ry="10"/><ellipse cx="720" cy="120" rx="34" ry="10"/></g>';
}
function sky(e,id){
  var h='<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+e.top+'"/><stop offset="1" stop-color="'+e.bot+'"/></linearGradient><radialGradient id="'+id+'g"><stop offset="0" stop-color="#fff6c8"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs><rect width="800" height="340" fill="url(#'+id+')"/>',i;
  if(e.stars){h+='<g fill="#fff8d6">';for(i=0;i<STARS.length;i++)h+='<circle cx="'+STARS[i][0]+'" cy="'+STARS[i][1]+'" r="'+(i%4===0?2.2:1.4)+'"/>';h+='</g>';}
  if(e.sun)h+='<circle cx="'+e.sun[0]+'" cy="'+e.sun[1]+'" r="'+(e.sun[3]*3)+'" fill="url(#'+id+'g)" opacity=".8"/><circle cx="'+e.sun[0]+'" cy="'+e.sun[1]+'" r="'+e.sun[3]+'" fill="'+e.sun[2]+'"/>';
  return h+clouds(e);
}
function hills(e){
  return '<path d="M0 232 Q120 190 260 214 Q380 180 520 210 Q660 176 800 206 V270 H0Z" fill="'+e.hill+'"/><path d="M0 246 Q160 212 320 236 Q500 206 680 232 Q750 224 800 230 V272 H0Z" fill="'+e.hill2+'"/>';
}
/* weather lying on a ground that starts at y0: frost, puddles or dust */
function fx(e,y0){
  var s='',i;
  if(e.frost)s+='<g fill="#fff" opacity=".6"><ellipse cx="70" cy="'+(y0+12)+'" rx="60" ry="5"/><ellipse cx="190" cy="'+(y0+36)+'" rx="70" ry="5"/><ellipse cx="640" cy="'+(y0+20)+'" rx="80" ry="5"/><ellipse cx="740" cy="'+(y0+50)+'" rx="60" ry="5"/><ellipse cx="420" cy="'+(y0+66)+'" rx="90" ry="4"/></g>';
  if(e.puddle){
    [[120,y0+34,52],[690,y0+26,58],[640,y0+58,40],[60,y0+60,40]].forEach(function(p){
      s+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="'+p[2]+'" ry="'+(p[2]*.14)+'" fill="#7f9fc0"/><ellipse cx="'+(p[0]-8)+'" cy="'+(p[1]-1)+'" rx="'+(p[2]*.6)+'" ry="'+(p[2]*.06)+'" fill="#c9d8ea" opacity=".8"/><ellipse cx="'+(p[0]+14)+'" cy="'+(p[1]+1)+'" rx="7" ry="1.8" fill="none" stroke="#e8f0f8" stroke-width="1.2"/>';});}
  if(e.dust)s+='<g fill="#d8b878" opacity=".3"><ellipse cx="90" cy="'+(y0+20)+'" rx="80" ry="8"/><ellipse cx="700" cy="'+(y0+40)+'" rx="90" ry="8"/><ellipse cx="400" cy="'+(y0+70)+'" rx="110" ry="6"/></g>';
  return s;
}
function bricks(x,y,w,h,col,line){
  var s='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+col+'"/><g stroke="'+line+'" stroke-width="1.4" opacity=".55">',yy,xx,k=0;
  for(yy=y+10;yy<y+h;yy+=10){s+='<path d="M'+x+' '+yy+' H'+(x+w)+'"/>';k++;for(xx=x+(k%2?14:4);xx<x+w;xx+=20)s+='<path d="M'+xx+' '+(yy-10)+' V'+yy+'"/>';}
  return s+'</g>';
}
function neem(x,base,s,e){
  return '<rect x="'+(x-7*s)+'" y="'+(base-100*s)+'" width="'+(14*s)+'" height="'+(100*s)+'" fill="#6b4426"/><path d="M'+x+' '+(base-60*s)+' Q'+(x+30*s)+' '+(base-80*s)+' '+(x+46*s)+' '+(base-96*s)+' M'+x+' '+(base-50*s)+' Q'+(x-26*s)+' '+(base-72*s)+' '+(x-42*s)+' '+(base-90*s)+'" fill="none" stroke="#6b4426" stroke-width="'+(8*s)+'" stroke-linecap="round"/>'
    +'<circle cx="'+x+'" cy="'+(base-130*s)+'" r="'+(44*s)+'" fill="'+e.tree+'"/><circle cx="'+(x-44*s)+'" cy="'+(base-110*s)+'" r="'+(34*s)+'" fill="'+e.tree2+'"/><circle cx="'+(x+46*s)+'" cy="'+(base-112*s)+'" r="'+(34*s)+'" fill="'+e.tree+'"/><circle cx="'+(x+14*s)+'" cy="'+(base-96*s)+'" r="'+(30*s)+'" fill="'+e.tree2+'"/><circle cx="'+(x-20*s)+'" cy="'+(base-150*s)+'" r="'+(26*s)+'" fill="'+e.tree2+'" opacity=".8"/>';
}
function stevenson(x,base){
  var s='<rect x="'+(x-18)+'" y="'+(base-16)+'" width="4" height="16" fill="#8a5a34"/><rect x="'+(x+14)+'" y="'+(base-16)+'" width="4" height="16" fill="#8a5a34"/><rect x="'+(x-24)+'" y="'+(base-48)+'" width="48" height="32" fill="#f4f4ee" stroke="#b9bec2" stroke-width="2"/><g stroke="#cfd3d6" stroke-width="1.6">',i;
  for(i=0;i<5;i++)s+='<path d="M'+(x-24)+' '+(base-44+i*6)+' H'+(x+24)+'"/>';
  return s+'</g><path d="M'+(x-29)+' '+(base-48)+' L'+(x+29)+' '+(base-48)+' L'+(x+25)+' '+(base-55)+' L'+(x-25)+' '+(base-55)+'Z" fill="#fff" stroke="#b9bec2" stroke-width="2"/><circle cx="'+(x+17)+'" cy="'+(base-32)+'" r="1.8" fill="#8a5a34"/>';
}
function fence(x1,x2,base){
  var s='<path d="M'+x1+' '+(base-18)+' H'+x2+' M'+x1+' '+(base-8)+' H'+x2+'" stroke="#8a5a34" stroke-width="3"/>',x;
  for(x=x1;x<=x2;x+=20)s+='<rect x="'+(x-2)+'" y="'+(base-24)+'" width="4" height="24" fill="#6b4426"/>';
  return s;
}
function platform(e,y0){
  return '<rect y="'+y0+'" width="800" height="'+(340-y0)+'" fill="'+e.plat+'"/><g stroke="'+e.pl+'" stroke-width="2"><path d="M0 '+(y0+30)+' H800 M0 '+(y0+56)+' H800"/><path d="M110 '+y0+' v30 M310 '+y0+' v30 M510 '+y0+' v30 M710 '+y0+' v30 M210 '+(y0+30)+' v26 M410 '+(y0+30)+' v26 M610 '+(y0+30)+' v26 M60 '+(y0+56)+' v22 M260 '+(y0+56)+' v22 M460 '+(y0+56)+' v22 M660 '+(y0+56)+' v22"/></g>';
}
function rainfall(n){var s='<g stroke="#dbe9ff" stroke-width="1.5" stroke-linecap="round" opacity=".4">',i,x,y;for(i=0;i<n;i++){x=(i*97+31)%820;y=(i*53+17)%300;s+='<path d="M'+x+' '+y+' l-5 14"/>';}return s+'</g>';}

/* ---------- Nuqta Junction (home) ---------- */
ART.scenes.junction=function(o){
  var e=env(o),h=sky(e,'gjA'),i,t,p,q,lit=e.lit,win=lit?'#ffd27a':'#cfe3ee';
  h+=hills(e)
    +'<rect y="236" width="800" height="34" fill="'+e.field+'"/><path d="M0 246 H800 M0 256 H800" stroke="'+e.field2+'" stroke-width="3" stroke-dasharray="14 8"/>';
  /* the single track, curving away to the right */
  h+='<path d="M0 246 H430 Q640 246 800 214 V232 Q650 268 430 268 H0Z" fill="#9b9183"/>'
    +'<g stroke="#5a4a3a" stroke-width="3">';
  for(i=0;i<20;i++){h+='<path d="M'+(8+i*21.5)+' 249 L'+(2+i*21.5)+' 267"/>';}
  for(i=1;i<=6;i++){t=.15+i*.14;p=function(a,b,c,d){return (1-t)*(1-t)*a+2*(1-t)*t*b+t*t*c;};
    h+='<path d="M'+Math.round(p(430,640,800)-5)+' '+Math.round(p(252,252,220)-2)+' L'+Math.round(p(430,650,800)-9)+' '+Math.round(p(262,262,228)+3)+'"/>';}
  h+='</g><path d="M0 252 H430 Q640 252 800 220" fill="none" stroke="'+(e.frost?'#d8dee4':'#6b6f76')+'" stroke-width="3"/><path d="M0 262 H430 Q650 262 800 228" fill="none" stroke="'+(e.frost?'#d8dee4':'#6b6f76')+'" stroke-width="3"/>';
  h+=platform(e,262)+'<rect y="262" width="800" height="5" fill="#a89c88"/><rect y="268" width="800" height="4" fill="#f2c230"/>';
  /* the station */
  h+='<rect x="304" y="62" width="22" height="46" fill="#a04a35"/><rect x="300" y="58" width="30" height="6" fill="#7a3a2a"/>'
    +'<path d="M268 108 L470 60 L672 108Z" fill="#8f4a35"/><path d="M290 102 L470 66 M310 94 L470 76 M630 102 L470 66 M610 94 L470 76" stroke="#7a3a2a" stroke-width="2" opacity=".6"/><rect x="268" y="104" width="404" height="8" fill="#6f3322"/>'
    +bricks(292,112,356,150,'#b5573d','#8f3f2a')
    +'<rect x="372" y="118" width="196" height="28" rx="4" fill="#1d3b5a" stroke="#f6efe0" stroke-width="2.4"/><text x="470" y="138" font-size="16" font-weight="700" text-anchor="middle" fill="#f6efe0" font-family="Quicksand,Segoe UI,sans-serif" letter-spacing="1.5">NUQTA JUNCTION</text>'
    +'<g><rect x="316" y="164" width="34" height="50" rx="2" fill="'+win+'" stroke="#f0e6d0" stroke-width="4"/><path d="M333 164 V214 M316 188 H350" stroke="#f0e6d0" stroke-width="3"/><rect x="586" y="172" width="34" height="50" rx="2" fill="'+win+'" stroke="#f0e6d0" stroke-width="4"/><path d="M603 172 V222 M586 196 H620" stroke="#f0e6d0" stroke-width="3"/><rect x="450" y="196" width="42" height="66" rx="3" fill="#4a3020" stroke="#f0e6d0" stroke-width="4"/></g>'
    +'<circle cx="606" cy="150" r="15" fill="#fff6dc" stroke="#3a2a22" stroke-width="3"/><g stroke="#3a2a22" stroke-width="1.6"><path d="M606 137 v3 M606 160 v3 M593 150 h3 M616 150 h3"/></g><path d="M606 150 L615.5 155.5" stroke="#3a2a22" stroke-width="2" stroke-linecap="round"/><path d="M606 150 L611.4 154.5" stroke="#3a2a22" stroke-width="2.6" stroke-linecap="round"/><circle cx="606" cy="150" r="2" fill="#e2574c"/>'
    +'<rect x="288" y="256" width="364" height="6" fill="#8f4a35"/>';
  /* the tin-camel weather vane on the roof */
  h+='<g><path d="M470 62 V40" stroke="#4a5560" stroke-width="3.4"/><path d="M454 52 H486" stroke="#4a5560" stroke-width="3"/><circle cx="454" cy="52" r="3" fill="#e2574c"/><circle cx="486" cy="52" r="3" fill="#e2574c"/>'
    +'<g fill="#b9c4cd" stroke="#6f7c8a" stroke-width="1.6" stroke-linejoin="round"><rect x="456" y="30" width="4" height="12"/><rect x="463" y="30" width="4" height="12"/><rect x="477" y="30" width="4" height="12"/><rect x="484" y="30" width="4" height="12"/><ellipse cx="472" cy="24" rx="19" ry="8"/><ellipse cx="466" cy="14" rx="6" ry="6"/></g>'
    +'<path d="M486 22 Q496 16 494 6" fill="none" stroke="#6f7c8a" stroke-width="7" stroke-linecap="round"/><path d="M486 22 Q496 16 494 6" fill="none" stroke="#b9c4cd" stroke-width="4.4" stroke-linecap="round"/><ellipse cx="498" cy="5" rx="7" ry="3.6" fill="#b9c4cd" stroke="#6f7c8a" stroke-width="1.6"/><circle cx="498" cy="4" r="1.2" fill="#3a2418"/><path d="M453 22 Q447 26 449 34" fill="none" stroke="#6f7c8a" stroke-width="2"/></g>';
  /* bench, weather box behind a low fence, neem tree */
  h+='<g><rect x="24" y="226" width="76" height="6" rx="2" fill="#8a5a34"/><rect x="24" y="236" width="76" height="7" rx="2" fill="#a8683a"/><path d="M30 243 V262 M94 243 V262 M30 232 V226" stroke="#5a3a22" stroke-width="4"/></g>'
    +stevenson(164,262)+fence(114,216,270)
    +neem(735,262,1,e);
  if(e.shadow)h+='<g fill="#233a5a" opacity=".16"><path d="M652 262 L800 262 L800 296 L694 296Z"/><path d="M737 268 L800 286 L800 300 L728 276Z"/><path d="M104 264 L150 264 L120 276 L98 276Z"/><path d="M168 268 L214 270 L188 282 L170 280Z"/></g>';
  h+=fx(e,262)+(o.inner||'');
  return h;
};

/* ---------- the old ticket hall: a big wall map, the Map Counter, a wide drawer chest, a hanging lamp ---------- */
ART.scenes.mapRoom=function(o){
  var e=env(o),h='<rect width="800" height="340" fill="#e6d5b2"/>',i,x,y;
  h+='<g stroke="#d6c39a" stroke-width="2" opacity=".7"><path d="M120 0 V200 M280 0 V200 M440 0 V200 M600 0 V200 M760 0 V200"/></g>'
    +'<rect y="200" width="800" height="66" fill="#9a6b43"/><g stroke="#85592f" stroke-width="2"><path d="M0 214 H800"/><path d="M80 214 V266 M200 214 V266 M320 214 V266 M440 214 V266 M560 214 V266 M680 214 V266 M790 214 V266"/></g><rect y="196" width="800" height="6" fill="#6b4426"/>'
    +'<rect y="266" width="800" height="74" fill="#b98a5c"/><g stroke="#9a6d42" stroke-width="2"><path d="M0 292 H800 M0 318 H800"/><path d="M90 266 v26 M250 266 v26 M410 266 v26 M570 266 v26 M730 266 v26 M170 292 v26 M330 292 v26 M490 292 v26 M650 292 v26 M60 318 v22 M260 318 v22 M460 318 v22 M660 318 v22"/></g><rect y="262" width="800" height="6" fill="#6b4426"/>'
    +'<g><rect x="240" y="298" width="320" height="38" rx="3" fill="#9c3a2c"/><rect x="248" y="304" width="304" height="26" fill="none" stroke="#e8c27a" stroke-width="2"/><g fill="#e8c27a" opacity=".85"><path d="M284 317 l8 -7 l8 7 l-8 7Z M344 317 l8 -7 l8 7 l-8 7Z M404 317 l8 -7 l8 7 l-8 7Z M464 317 l8 -7 l8 7 l-8 7Z M516 317 l6 -7 l8 7 l-8 7Z"/></g></g>';
  /* window with the morning outside */
  h+='<clipPath id="gmC"><rect x="296" y="40" width="64" height="90"/></clipPath><g clip-path="url(#gmC)">'+sky(e,'gmW')+(e.frost?'<g fill="#fff" opacity=".6"><path d="M296 130 L296 108 L318 130Z M360 130 L360 108 L338 130Z"/></g>':'')+'</g><rect x="296" y="40" width="64" height="90" fill="none" stroke="#7a4a28" stroke-width="6"/><path d="M328 40 V130 M296 85 H360" stroke="#7a4a28" stroke-width="4"/>';
  /* the big wall map (a pretend sheet: lines 39 to 46 across, 20 to 27 up) */
  h+='<rect x="26" y="30" width="188" height="214" rx="5" fill="#7a4a28"/><rect x="30" y="52" width="180" height="188" fill="#f3e9c6"/><rect x="26" y="30" width="188" height="20" rx="5" fill="#5a3a22"/><text x="120" y="44" font-size="10" font-weight="700" text-anchor="middle" fill="#f6efe0" font-family="Quicksand,Segoe UI,sans-serif">NUQTA SHEET (pretend)</text>'
    +'<rect x="52" y="62" width="132" height="132" fill="#e8d9a8"/>'
    +'<path d="M112 62 Q100 100 124 130 T150 194" fill="none" stroke="#6bb0d8" stroke-width="3"/>'
    +'<g fill="none" stroke="#a8884a" stroke-width="1.4"><ellipse cx="151" cy="95" rx="10" ry="8"/><ellipse cx="151" cy="95" rx="5.5" ry="4.4"/></g><path d="M151 90 L155 99 H147Z" fill="#fff" stroke="#8a6a3c" stroke-width="1"/>'
    +'<path d="M85 161 H184" stroke="#6b4a2a" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="85" cy="161" r="3.6" fill="#d9533c"/>'
    +'<g stroke="#b79a6a" stroke-width="1">';
  for(i=0;i<7;i++){x=52+i*22;y=62+i*22;h+='<path d="M'+x+' 62 V194 M52 '+y+' H184"/>';}
  h+='</g><g font-size="8" fill="#5a3a22" font-family="Quicksand,Segoe UI,sans-serif" text-anchor="middle">';
  for(i=0;i<7;i++){h+='<text x="'+(52+i*22)+'" y="204">'+(39+i)+'</text><text x="42" y="'+(65+(6-i)*22+0)+'" text-anchor="middle">'+(20+i)+'</text>';}
  h+='</g>';
  /* ticket window: Map Counter */
  h+='<rect x="580" y="52" width="180" height="150" rx="6" fill="#7a4a28"/><rect x="592" y="66" width="156" height="94" fill="#33261a"/><g fill="#d8c08a"><ellipse cx="620" cy="130" rx="6" ry="22"/><ellipse cx="640" cy="136" rx="6" ry="18"/><ellipse cx="700" cy="132" rx="6" ry="20"/><ellipse cx="722" cy="138" rx="6" ry="16"/></g>'
    +'<g stroke="#c9a46a" stroke-width="3">';
  for(i=0;i<13;i++)h+='<path d="M'+(598+i*12.5)+' 66 V160"/>';
  h+='</g><rect x="576" y="160" width="188" height="14" rx="3" fill="#b98a5c" stroke="#7a4a28" stroke-width="2"/><rect x="580" y="174" width="180" height="30" fill="#8a5a34"/>'
    +'<rect x="618" y="28" width="104" height="24" rx="4" fill="#1d3b5a" stroke="#f6efe0" stroke-width="2"/><text x="670" y="45" font-size="12" font-weight="700" text-anchor="middle" fill="#f6efe0" font-family="Quicksand,Segoe UI,sans-serif" letter-spacing="1">MAP COUNTER</text>'
    +'<circle cx="600" cy="154" r="6" fill="#d9a62a" stroke="#a87a14" stroke-width="2"/><path d="M600 148 V144" stroke="#a87a14" stroke-width="2"/>';
  /* wide drawer chest */
  h+='<rect x="590" y="206" width="170" height="58" rx="3" fill="#a8683a" stroke="#6b4426" stroke-width="3"/><path d="M590 225 H760 M590 245 H760" stroke="#6b4426" stroke-width="2.4"/><g fill="#e8c27a"><circle cx="640" cy="216" r="3"/><circle cx="675" cy="216" r="3"/><circle cx="710" cy="216" r="3"/><circle cx="640" cy="235" r="3"/><circle cx="675" cy="235" r="3"/><circle cx="710" cy="235" r="3"/><circle cx="675" cy="254" r="3"/></g>'
    +'<rect x="596" y="264" width="10" height="4" fill="#6b4426"/><rect x="744" y="264" width="10" height="4" fill="#6b4426"/>'
    +'<g transform="rotate(-6 650 200)"><rect x="620" y="196" width="60" height="9" rx="4.5" fill="#f6efe0" stroke="#c9b98a" stroke-width="1.6"/><rect x="640" y="196" width="6" height="9" fill="#d9533c"/></g>';
  /* hanging lamp */
  h+='<path d="M450 0 V56" stroke="#4a3a2a" stroke-width="2.4"/><circle cx="450" cy="90" r="46" fill="#ffe08a" opacity=".25"/><path d="M424 82 Q450 50 476 82Z" fill="#2f6b4f"/><rect x="420" y="80" width="60" height="5" rx="2.5" fill="#24523c"/><circle cx="450" cy="90" r="6" fill="#fff3b0"/>';
  h+=(e.frost?'<rect width="800" height="340" fill="#cfe3f0" opacity=".12"/>':'')+(o.inner||'');
  return h;
};

/* ---------- Trig Hill: a gentle hill, a white survey pillar on top, fields below, the station a dot in the distance ---------- */
ART.scenes.trigHill=function(o){
  var e=env(o),h=sky(e,'gtA'),i;
  h+='<path d="M0 220 Q150 170 300 204 Q420 172 560 196 Q700 170 800 190 V270 H0Z" fill="'+e.hill+'"/>'
    +'<rect y="262" width="800" height="78" fill="'+e.grass+'"/>'
    +'<path d="M0 226 L150 220 L110 262 L0 262Z" fill="'+e.field+'"/><path d="M150 220 L230 218 L240 262 L110 262Z" fill="'+e.field2+'"/><path d="M0 240 L60 236 L30 262 L0 262Z" fill="'+e.field2+'" opacity=".7"/><path d="M230 218 L300 222 L330 262 L240 262Z" fill="'+e.field+'" opacity=".9"/>'
    +'<g stroke="#fff" stroke-width="1" opacity=".25"><path d="M20 250 L140 232 M60 258 L170 238 M170 240 L228 238 M270 250 L286 224"/></g>'
    /* the station as a dot, with its single track */
    +'<path d="M0 224 H84 M96 224 H190" stroke="#6b6f76" stroke-width="2"/><rect x="82" y="214" width="14" height="10" fill="#b5573d"/><path d="M80 214 L89 208 L98 214Z" fill="#8f4a35"/><path d="M89 208 V200" stroke="#4a5560" stroke-width="1.6"/><circle cx="89" cy="199" r="2" fill="#b9c4cd"/>'
    /* the hill */
    +'<path d="M200 340 L200 304 Q380 276 470 220 Q540 166 596 130 Q640 106 690 116 Q760 132 800 166 V340Z" fill="'+e.mound+'"/>'
    +'<path d="M690 116 Q760 132 800 166 V340 H650 Q700 240 690 116Z" fill="#000" opacity=".08"/>'
    +'<path d="M300 340 Q420 304 470 266 Q540 214 604 136" fill="none" stroke="#d8c8a0" stroke-width="12" stroke-linecap="round"/><path d="M300 340 Q420 304 470 266 Q540 214 604 136" fill="none" stroke="#e8dcb8" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 14"/>'
    +'<g fill="'+e.tree+'"><circle cx="716" cy="152" r="12"/><circle cx="740" cy="170" r="10"/></g><g fill="#6b4426"><rect x="714" y="160" width="4" height="10"/><rect x="738" y="177" width="4" height="9"/></g>'
    /* the survey pillar */
    +'<path d="M621 114 L626 78 H638 L643 114Z" fill="#f2f2ee" stroke="#c4c8c8" stroke-width="1.6"/><path d="M624 78 H640 L638 71 H626Z" fill="#e0e0dc" stroke="#c4c8c8" stroke-width="1.4"/><ellipse cx="632" cy="71" rx="4.4" ry="1.6" fill="#d9a62a"/><path d="M621 114 H643" stroke="#b9bec2" stroke-width="2"/>';
  if(e.frost)h+='<g fill="#fff" opacity=".5"><ellipse cx="560" cy="170" rx="46" ry="5"/><ellipse cx="660" cy="132" rx="44" ry="4"/><ellipse cx="500" cy="236" rx="50" ry="5"/></g><path d="M643 114 L720 134 L720 144 L636 122Z" fill="#233a5a" opacity=".16"/>';
  h+=fx(e,262)+(o.inner||'');
  return h;
};

/* ---------- the weather yard behind the platform: Stevenson screen, rain gauge, wind sock, puddles ---------- */
ART.scenes.weatherYard=function(o){
  var e=env(o),h=sky(e,'gwA'),i,seg,x1,x2,yc1,yc2,h1,h2;
  h+=hills(e)
    +'<rect y="236" width="800" height="34" fill="'+e.field+'"/>'
    /* low yard wall with bottle caps on top */
    +bricks(0,212,500,52,'#b5573d','#8f3f2a')+'<rect x="0" y="206" width="500" height="8" fill="#d8cdb6"/>'
    +'<g stroke="#5a4a3a" stroke-width="1.4"><circle cx="38" cy="201" r="5" fill="#d94b3d"/><circle cx="56" cy="201" r="5" fill="#f2c230"/><circle cx="74" cy="201" r="5" fill="#c9d2da"/></g><g stroke="#8a2a20" stroke-width="1" opacity=".6"><path d="M34 199 h8 M52 199 h8 M70 199 h8"/></g>'
    /* the back of the station */
    +bricks(540,96,260,168,'#b5573d','#8f3f2a')+'<path d="M526 100 L800 100 L800 84 L540 84Z" fill="#6f3322"/><rect x="526" y="98" width="274" height="8" fill="#8f4a35"/>'
    +'<rect x="596" y="140" width="40" height="56" rx="2" fill="'+(e.lit?'#ffd27a':'#cfe3ee')+'" stroke="#f0e6d0" stroke-width="4"/><path d="M616 140 V196 M596 168 H636" stroke="#f0e6d0" stroke-width="3"/>'
    +'<rect x="672" y="106" width="8" height="156" fill="#8e9aa6" stroke="#6b7480" stroke-width="1.6"/><path d="M672 106 Q660 106 660 116" fill="none" stroke="#8e9aa6" stroke-width="6"/>'
    +platform(e,262)+'<rect y="262" width="800" height="5" fill="#a89c88"/>';
  /* wind sock on its pole */
  h+='<path d="M706 262 V122" stroke="#6b7480" stroke-width="5" stroke-linecap="round"/><circle cx="706" cy="122" r="5" fill="#4a5560"/>';
  for(i=0;i<5;i++){x1=704-12*i;x2=x1-12;yc1=130+i*3.2;yc2=yc1+3.2;h1=10-i*1.5;h2=h1-1.5;
    h+='<path d="M'+x1+' '+(yc1-h1)+' L'+x2+' '+(yc2-h2)+' L'+x2+' '+(yc2+h2)+' L'+x1+' '+(yc1+h1)+'Z" fill="'+(i%2?'#fff':'#e8602c')+'" stroke="#c9c3b8" stroke-width=".8"/>';}
  /* rain gauge on a post, a screen behind a fence, an umbrella, a paper boat */
  h+=stevenson(96,262)+fence(46,150,270)
    +'<path d="M196 262 V230" stroke="#6b4426" stroke-width="5"/><path d="M182 214 H212 L208 232 H186Z" fill="#e8edf0" stroke="#9aa5ad" stroke-width="2"/><ellipse cx="197" cy="214" rx="15" ry="3.4" fill="#c9d2da" stroke="#9aa5ad" stroke-width="1.6"/><rect x="214" y="206" width="9" height="50" rx="3" fill="#e8f2f8" stroke="#9aa5ad" stroke-width="1.8"/><rect x="215.5" y="232" width="6" height="22" rx="2" fill="#4a9ad8"/><path d="M214 214 H219 M214 222 H219 M214 230 H219 M214 238 H219 M214 246 H219" stroke="#6b7480" stroke-width="1.2"/>'
    +'<g transform="rotate(-8 756 262)"><path d="M756 262 V176" stroke="#8a95a0" stroke-width="3"/><path d="M756 174 L747 238 Q756 246 765 238Z" fill="#e2574c"/><path d="M756 262 q0 8 -8 6" fill="none" stroke="#6b4426" stroke-width="3" stroke-linecap="round"/></g>'
    +fx(e,262)+'<g><path d="M588 300 H614 L608 309 H594Z" fill="#fff" stroke="#c9c3b8" stroke-width="1.4"/><path d="M601 300 V285 L612 299Z" fill="#fff6dc" stroke="#c9c3b8" stroke-width="1.2"/></g>';
  h+=(e.w==='g2'?rainfall(16):'')+(o.inner||'');
  return h;
};

/* ---------- the canal bank: a wide canal, a low barrage with lifting gates, rice fields, a footbridge; the cast stays behind a railing ---------- */
ART.scenes.canalBank=function(o){
  var e=env(o),h=sky(e,'gcA'),i,x;
  h+='<path d="M0 176 Q120 150 260 168 Q400 146 540 166 Q680 148 800 164 V190 H0Z" fill="'+e.hill+'" opacity=".8"/>'
    +'<rect y="164" width="800" height="100" fill="'+e.field+'"/>'
    +'<g stroke="'+e.field2+'" stroke-width="3" stroke-dasharray="3 6"><path d="M0 176 H130 M670 176 H800 M0 188 H130 M670 188 H800 M0 200 H130 M670 200 H800 M0 214 H60 M740 214 H800"/></g>'
    +'<g stroke="#e8e4c0" stroke-width="2" opacity=".5"><path d="M0 182 H130 M670 182 H800 M0 194 H130 M670 194 H800"/></g>'
    +'<g fill="'+e.tree+'"><circle cx="40" cy="150" r="22"/><circle cx="76" cy="156" r="18"/><circle cx="742" cy="148" r="22"/><circle cx="772" cy="158" r="16"/></g><g fill="#6b4426"><rect x="38" y="160" width="5" height="16"/><rect x="740" y="158" width="5" height="16"/></g>'
    /* water */
    +'<path d="M130 186 L670 186 L880 266 L-80 266Z" fill="'+e.water+'"/><g stroke="#fff" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"><path d="M200 210 q14 -4 28 0 M420 204 q14 -4 28 0 M560 222 q14 -4 28 0 M300 240 q14 -4 28 0 M120 250 q14 -4 28 0 M660 246 q14 -4 28 0"/></g>'
    /* the barrage: piers, lifting gates, winch posts, a footbridge deck on top */
    +'<rect x="126" y="150" width="548" height="10" fill="#c9c4b8" stroke="#a8a396" stroke-width="1.6"/><path d="M126 138 H674" stroke="#6b7480" stroke-width="2.4"/>';
  for(i=0;i<=8;i++){x=130+i*67;h+='<rect x="'+(x-4)+'" y="160" width="9" height="28" fill="#b5b0a4" stroke="#9a958a" stroke-width="1.2"/><path d="M'+x+' 138 V150" stroke="#6b7480" stroke-width="2.4"/>';
    if(i<8)h+='<rect x="'+(x+8)+'" y="'+(i%3===0?164:i%3===1?172:168)+'" width="51" height="'+(i%3===0?20:i%3===1?12:16)+'" fill="#5f7f78" stroke="#46625c" stroke-width="1.6"/><path d="M'+(x+10)+' '+(i%3===0?190:i%3===1?190:190)+' h47" stroke="#fff" stroke-width="3" opacity=".7" stroke-dasharray="6 4"/><path d="M'+(x+33)+' 152 V'+(i%3===0?164:i%3===1?172:168)+'" stroke="#8e9aa6" stroke-width="2"/>';}
  h+='<g fill="#8e9aa6"><rect x="248" y="130" width="6" height="10"/><rect x="450" y="130" width="6" height="10"/></g>'
    /* embankment, railing and the safe path */
    +'<rect y="262" width="800" height="16" fill="'+e.grass+'"/>'
    +'<rect y="278" width="800" height="62" fill="#cdb88f"/><g stroke="#b6a07a" stroke-width="2"><path d="M0 304 H800 M0 326 H800"/><path d="M90 278 v26 M250 278 v26 M410 278 v26 M570 278 v26 M730 278 v26 M170 304 v22 M330 304 v22 M490 304 v22 M650 304 v22"/></g>'
    +'<g fill="#5a8a3a"><path d="M20 266 l-4 -22 l8 18 l4 -20 l4 22Z M770 266 l-4 -22 l8 18 l4 -20 l4 22Z"/></g>'
    +'<g stroke="#8a95a0" stroke-width="4" stroke-linecap="round">';
  for(i=0;i<17;i++)h+='<path d="M'+(10+i*47)+' 280 V'+((i===1||i===3)?240:252)+'"/>';
  h+='</g><path d="M0 254 H800 M0 268 H800" stroke="#8a95a0" stroke-width="3"/>'
    +'<rect x="46" y="222" width="100" height="32" rx="3" fill="#fff6dc" stroke="#c9a23e" stroke-width="2"/><text x="96" y="236" font-size="9.5" font-weight="700" text-anchor="middle" fill="#8f3f2a" font-family="Quicksand,Segoe UI,sans-serif">STAY BEHIND</text><text x="96" y="248" font-size="9.5" font-weight="700" text-anchor="middle" fill="#8f3f2a" font-family="Quicksand,Segoe UI,sans-serif">THE RAILING</text>'
    +fx(e,278)+(e.w==='g2'?rainfall(8):'')+(o.inner||'');
  return h;
};

})();

/* ---- scenes saltMine, town, globeRoom, coast (was art-scenes2.js; merged because the checker loads only art-pack.js) ---- */
/* Geography: art-scenes2 (loaded after art-pack.js): saltMine, town, globeRoom, coast (800x340 stages) */
(function(){
'use strict';
var ART=window.ART;
function cloud(x,y,s,op){return '<g fill="#fff" opacity="'+(op||.75)+'"><ellipse cx="'+x+'" cy="'+y+'" rx="'+54*s+'" ry="'+12*s+'"/><ellipse cx="'+(x+22*s)+'" cy="'+(y-9*s)+'" rx="'+30*s+'" ry="'+11*s+'"/></g>';}
function bush(x,base,s,c){c=c||'#5fa84f';return '<circle cx="'+x+'" cy="'+(base-12*s)+'" r="'+16*s+'" fill="'+c+'"/><circle cx="'+(x+16*s)+'" cy="'+(base-8*s)+'" r="'+12*s+'" fill="#4f8f45"/><circle cx="'+(x-15*s)+'" cy="'+(base-7*s)+'" r="'+11*s+'" fill="#7bc65f"/>';}
function rick(x,base,col){return '<g transform="translate('+x+' '+(base-62)+')"><path d="M6 40 L6 22 Q6 14 16 12 L56 12 Q66 12 66 22 L66 44Z" fill="'+col+'"/><path d="M8 14 Q30 2 66 14Z" fill="#2a2e36"/><rect x="14" y="20" width="36" height="14" rx="2" fill="#cfe9f6" opacity=".8"/><path d="M66 24 L80 36 L82 46 H66Z" fill="'+col+'"/><rect x="2" y="42" width="82" height="8" rx="3" fill="#2a2e36" opacity=".85"/><circle cx="18" cy="54" r="9" fill="#2b1d16"/><circle cx="18" cy="54" r="3.4" fill="#c9c3c7"/><circle cx="72" cy="54" r="8" fill="#2b1d16"/><circle cx="72" cy="54" r="3" fill="#c9c3c7"/><circle cx="80" cy="40" r="3" fill="#fff3b0"/></g>';}

/* ---------- the old salt mine: hillside, timber-framed mouth, pink-and-white salt, a little rail trolley ---------- */
ART.scenes.saltMine=function(o){
  var h='<defs><linearGradient id="smS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f5"/><stop offset="1" stop-color="#f7ecd0"/></linearGradient></defs>'
    +'<rect width="800" height="340" fill="url(#smS)"/><circle cx="700" cy="56" r="28" fill="#fff3b0"/><circle cx="700" cy="56" r="40" fill="#fff3b0" opacity=".3"/>'+cloud(150,60,1)+cloud(520,40,.8,.6)
    +'<path d="M0 210 Q90 140 190 170 Q250 120 330 150 Q420 90 520 140 Q600 120 680 170 Q750 150 800 190 V280 H0Z" fill="#b99a78"/>'
    +'<path d="M0 240 Q80 160 200 120 Q330 70 470 100 Q620 120 730 190 Q780 210 800 230 V300 H0Z" fill="#d2ae86"/>'
    +'<g stroke="#e9b8b0" stroke-width="7" fill="none" opacity=".7" stroke-linecap="round"><path d="M60 214 Q150 164 250 150"/><path d="M440 130 Q560 128 650 180"/><path d="M520 160 Q620 160 700 214"/></g>'
    +'<g fill="#f2e3d6" opacity=".8"><path d="M96 190 l12 -6 l8 8 l-10 6Z"/><path d="M566 142 l14 -4 l6 8 l-12 5Z"/></g>'
    +'<g><path d="M250 276 V150 Q330 90 410 150 V276Z" fill="#8a6a50"/><path d="M262 276 V156 Q330 108 398 156 V276Z" fill="#241a22"/>'
    +'<path d="M262 276 V158 L300 190 V262Z" fill="#e8a0a8"/><path d="M398 276 V158 L360 190 V262Z" fill="#f4d9d4"/><path d="M300 190 Q330 176 360 190 V262 H300Z" fill="#3a2a34"/>'
    +'<g stroke="#fff6f0" stroke-width="3" opacity=".8"><path d="M268 190 L296 208 M268 222 L296 236 M392 190 L364 208 M392 222 L364 236"/></g>'
    +'<g stroke="#c8606c" stroke-width="3" opacity=".55"><path d="M268 206 L296 222 M392 206 L364 222"/></g>'
    +'<path d="M312 262 L300 276 M348 262 L360 276" stroke="#6b4a2a" stroke-width="3"/>'
    +'<rect x="238" y="140" width="184" height="14" rx="3" fill="#7a4a28"/><rect x="246" y="150" width="16" height="130" fill="#7a4a28"/><rect x="398" y="150" width="16" height="130" fill="#7a4a28"/><path d="M262 156 L290 140 M398 156 L370 140" stroke="#5a3a22" stroke-width="6"/>'
    +'<path d="M330 154 V168" stroke="#3a2418" stroke-width="2"/><circle cx="330" cy="176" r="14" fill="#ffd27a" opacity=".3"/><rect x="324" y="166" width="12" height="14" rx="3" fill="#ffe08a" stroke="#b8841f" stroke-width="2"/></g>'
    +'<rect y="276" width="800" height="64" fill="#cdb48e"/><path d="M0 290 Q200 282 400 292 T800 286" fill="none" stroke="#b79d76" stroke-width="3"/><g fill="#b79d76"><ellipse cx="90" cy="318" rx="20" ry="4"/><ellipse cx="640" cy="326" rx="24" ry="4"/></g>'
    +'<g stroke="#6b4a2a" stroke-width="3" stroke-linecap="round"><path d="M0 306 H800" stroke="#8e9aa6" stroke-width="4"/><path d="M0 318 H800" stroke="#8e9aa6" stroke-width="4"/></g><g stroke="#6b4a2a" stroke-width="5"><path d="M30 302 V322 M90 302 V322 M150 302 V322 M210 302 V322 M270 302 V322 M330 302 V322 M390 302 V322 M450 302 V322 M510 302 V322 M570 302 V322 M630 302 V322 M690 302 V322 M750 302 V322"/></g>'
    +'<g><path d="M474 270 H616 L606 306 H484Z" fill="#8a5a34" stroke="#5a3a22" stroke-width="3" stroke-linejoin="round"/><rect x="470" y="264" width="150" height="9" rx="3" fill="#6b4426"/>'
    +'<path d="M486 268 L500 246 L520 262 L536 238 L560 262 L576 244 L604 268Z" fill="#f6dcd8" stroke="#d9a0a0" stroke-width="2" stroke-linejoin="round"/><path d="M500 246 L506 262 M536 238 L542 262 M576 244 L580 262" stroke="#e8a0a8" stroke-width="3"/><path d="M520 262 L536 238 L548 262Z" fill="#e8a0a8"/>'
    +'<circle cx="500" cy="316" r="11" fill="#2b1d16"/><circle cx="500" cy="316" r="4" fill="#c9c3c7"/><circle cx="590" cy="316" r="11" fill="#2b1d16"/><circle cx="590" cy="316" r="4" fill="#c9c3c7"/><path d="M620 286 H640" stroke="#6b4a2a" stroke-width="4" stroke-linecap="round"/></g>'
    +'<g><path d="M690 300 L706 268 L722 276 L736 296 L760 300 L770 318 H680Z" fill="#f2cfc8" stroke="#d99a94" stroke-width="2" stroke-linejoin="round"/><path d="M706 268 L712 300 M736 296 L722 276" stroke="#fff" stroke-width="3" opacity=".7"/></g>'
    +bush(60,284,1.1)+bush(200,282,.8)+'<g fill="#e9a8b8"><circle cx="30" cy="294" r="3"/><circle cx="120" cy="296" r="3"/></g><g fill="#f2c94c"><circle cx="150" cy="292" r="3"/><circle cx="76" cy="298" r="3"/></g>'
    +(o.inner||'');
  return h;
};

/* ---------- Bara Shehr: a busy market street, a bus stand, rickshaws and the painted truck ---------- */
ART.scenes.town=function(o){
  var h='<defs><linearGradient id="twS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f5"/><stop offset="1" stop-color="#fbeed0"/></linearGradient></defs>'
    +'<rect width="800" height="270" fill="url(#twS)"/>'+cloud(120,40,.9,.7)+cloud(600,30,.8,.6),i,b,x,aw=['#e2574c','#2a9d8f','#f2b134','#7b2cbf','#3f87c9'];
  b=[[0,150,96,'#f0c6a0'],[150,130,120,'#f7e0a0'],[280,140,92,'#a8d8c8'],[420,128,110,'#f2b8a0'],[548,134,100,'#c9c0e8']];
  b.forEach(function(s,k){
    h+='<rect x="'+s[0]+'" y="'+(250-s[2])+'" width="'+s[1]+'" height="'+s[2]+'" fill="'+s[3]+'"/><rect x="'+(s[0]-3)+'" y="'+(246-s[2])+'" width="'+(s[1]+6)+'" height="8" fill="#b98a5c"/>'
      +'<g fill="#6b4a3a" opacity=".85"><rect x="'+(s[0]+14)+'" y="'+(262-s[2])+'" width="22" height="22" rx="2"/><rect x="'+(s[0]+s[1]-36)+'" y="'+(262-s[2])+'" width="22" height="22" rx="2"/></g>'
      +'<rect x="'+(s[0]+10)+'" y="'+(214-0)+'" width="'+(s[1]-20)+'" height="36" fill="#3a2a22" opacity=".8"/>'
      +'<path d="M'+(s[0]+4)+' 206 H'+(s[0]+s[1]-4)+' L'+(s[0]+s[1]-12)+' 224 H'+(s[0]+12)+'Z" fill="'+aw[k%5]+'"/><g fill="#fff6dc" opacity=".8">';
    for(i=0;i<6;i++)h+='<path d="M'+(s[0]+8+i*(s[1]-16)/6)+' 206 h'+((s[1]-16)/12)+' l-'+(2)+' 18 h-'+((s[1]-16)/12-4)+'Z" />';
    h+='</g><rect x="'+(s[0]+s[1]/2-24)+'" y="'+(192)+'" width="48" height="12" rx="2" fill="'+aw[(k+2)%5]+'"/>'
      +'<g><circle cx="'+(s[0]+24)+'" cy="244" r="6" fill="#e2574c"/><circle cx="'+(s[0]+38)+'" cy="244" r="6" fill="#f2b134"/><circle cx="'+(s[0]+52)+'" cy="244" r="6" fill="#5fa84f"/></g>';
  });
  h+='<path d="M10 120 Q150 150 290 118 T580 122" fill="none" stroke="#6b4a2a" stroke-width="1.6"/><g>';
  for(i=0;i<9;i++){x=36+i*64;h+='<path d="M'+x+' 134 l7 0 l-3.5 14Z" fill="'+aw[i%5]+'"/>';}
  h+='</g>'
    +'<rect y="250" width="800" height="16" fill="#cfc4ae"/><rect y="266" width="800" height="74" fill="#6b6f78"/><path d="M0 266 H800" stroke="#8a8f98" stroke-width="3"/><g stroke="#e8e0c8" stroke-width="4" stroke-dasharray="26 22" opacity=".8"><path d="M0 306 H800"/></g>'
    /* bus stand (right) */
    +'<g><rect x="640" y="262" width="150" height="8" fill="#b98a5c"/><path d="M630 150 H800 V162 H630Z" fill="#2a9d8f"/><rect x="642" y="162" width="6" height="100" fill="#6b4426"/><rect x="778" y="162" width="6" height="100" fill="#6b4426"/><rect x="654" y="236" width="120" height="8" fill="#8a5a34"/><rect x="662" y="244" width="6" height="18" fill="#6b4426"/><rect x="760" y="244" width="6" height="18" fill="#6b4426"/></g>'
    +'<g><rect x="610" y="196" width="5" height="70" fill="#6b7480"/><circle cx="612" cy="196" r="14" fill="#e2574c" stroke="#fff" stroke-width="3"/><rect x="605" y="192" width="14" height="8" fill="#fff"/></g>'
    /* bus */
    +'<g><rect x="560" y="198" width="230" height="92" rx="12" fill="#3f87c9"/><rect x="560" y="246" width="230" height="10" fill="#fff6dc"/><g fill="#cfe9f6"><rect x="572" y="210" width="34" height="28" rx="3"/><rect x="612" y="210" width="34" height="28" rx="3"/><rect x="652" y="210" width="34" height="28" rx="3"/><rect x="692" y="210" width="34" height="28" rx="3"/><rect x="738" y="206" width="42" height="40" rx="5"/></g><rect x="566" y="200" width="218" height="6" fill="#2e6ea8"/><circle cx="608" cy="294" r="17" fill="#2b1d16"/><circle cx="608" cy="294" r="7" fill="#c9c3c7"/><circle cx="732" cy="294" r="17" fill="#2b1d16"/><circle cx="732" cy="294" r="7" fill="#c9c3c7"/><circle cx="784" cy="270" r="4" fill="#fff3b0"/></g>'
    +rick(330,326,'#f2b134')+rick(440,330,'#5fa84f')
    /* painted truck "Shehzadi", parked at left, facing left */
    +'<g><rect x="30" y="176" width="190" height="124" rx="6" fill="#d8352a"/><rect x="30" y="176" width="190" height="10" fill="#f2b134"/><rect x="30" y="290" width="190" height="10" fill="#2a2e36"/>'
    +'<path d="M30 186 H220 V196 H30Z" fill="#2a9d8f"/><rect x="40" y="206" width="170" height="74" rx="30" fill="none" stroke="#ffd166" stroke-width="5"/><rect x="48" y="214" width="154" height="58" rx="24" fill="#f2862a"/>'
    +'<g transform="translate(125 244)"><circle cx="0" cy="-16" r="10" fill="#d8352a"/><circle cx="15" cy="-5" r="10" fill="#d8352a"/><circle cx="9" cy="12" r="10" fill="#d8352a"/><circle cx="-9" cy="12" r="10" fill="#d8352a"/><circle cx="-15" cy="-5" r="10" fill="#d8352a"/><circle cx="0" cy="0" r="9" fill="#ffd166" stroke="#e2a82a" stroke-width="2"/><circle cx="0" cy="0" r="3.4" fill="#2a9d8f"/></g>'
    +'<g fill="#fff6dc"><circle cx="66" cy="244" r="5"/><circle cx="184" cy="244" r="5"/><path d="M80 262 q8 -10 16 0Z M154 262 q8 -10 16 0Z"/></g>'
    +'<path d="M220 206 H266 L290 242 V300 H220Z" fill="#2a9d8f"/><path d="M230 214 H260 L278 242 H230Z" fill="#cfe9f6"/><rect x="266" y="270" width="26" height="30" fill="#f2b134"/><path d="M14 250 H30 M14 262 H30" stroke="#2a2e36" stroke-width="4"/><g fill="#f2b134"><circle cx="20" cy="190" r="4"/><circle cx="26" cy="204" r="4"/></g>'
    +'<circle cx="86" cy="304" r="20" fill="#2b1d16"/><circle cx="86" cy="304" r="9" fill="#ffd166"/><circle cx="162" cy="304" r="20" fill="#2b1d16"/><circle cx="162" cy="304" r="9" fill="#ffd166"/><circle cx="256" cy="304" r="20" fill="#2b1d16"/><circle cx="256" cy="304" r="9" fill="#ffd166"/></g>'
    +(o.inner||'');
  return h;
};

/* ---------- the globe room: an old waiting room at night, a big old globe, a telescope, star charts ---------- */
ART.scenes.globeRoom=function(o){
  var h='<defs><clipPath id="grG"><circle cx="440" cy="168" r="78"/></clipPath><radialGradient id="grL" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>'
    +'<rect width="800" height="340" fill="#262a55"/><g stroke="#2f3466" stroke-width="10" opacity=".7"><path d="M60 0 V230 M140 0 V230 M220 0 V230 M300 0 V230 M380 0 V230 M460 0 V230 M540 0 V230 M620 0 V230 M700 0 V230 M780 0 V230"/></g>'
    +'<rect y="226" width="800" height="14" fill="#6b4430"/><rect y="238" width="800" height="102" fill="#4a3020"/><g stroke="#3a2418" stroke-width="2"><path d="M0 268 H800 M0 300 H800"/><path d="M120 238 v30 M300 238 v30 M480 238 v30 M660 238 v30 M60 268 v32 M210 268 v32 M390 268 v32 M570 268 v32 M740 268 v32 M120 300 v40 M300 300 v40 M480 300 v40 M660 300 v40"/></g>'
    /* window with night sky */
    +'<g><path d="M60 226 V80 Q60 30 130 30 Q200 30 200 80 V226Z" fill="#5a3a22"/><path d="M70 226 V82 Q70 40 130 40 Q190 40 190 82 V226Z" fill="#0b1236"/><g fill="#fff8d6"><circle cx="96" cy="70" r="2.2"/><circle cx="150" cy="58" r="1.6"/><circle cx="170" cy="100" r="2.2"/><circle cx="110" cy="120" r="1.6"/><circle cx="84" cy="160" r="1.8"/><circle cx="176" cy="160" r="1.6"/><circle cx="130" cy="90" r="1.4"/></g><circle cx="150" cy="130" r="14" fill="#fff3b0"/><circle cx="158" cy="126" r="12" fill="#0b1236"/><path d="M130 40 V226 M70 128 H190" stroke="#5a3a22" stroke-width="6"/><rect x="54" y="222" width="152" height="10" rx="3" fill="#7a4a28"/></g>'
    /* telescope on a tripod */
    +'<g><path d="M130 242 L104 316 M130 242 L156 316 M130 242 L130 316" stroke="#3a2418" stroke-width="5" stroke-linecap="round"/><g transform="rotate(-40 130 226)"><rect x="118" y="168" width="24" height="76" rx="6" fill="#c9962a" stroke="#8a5a14" stroke-width="3"/><rect x="116" y="162" width="28" height="12" rx="4" fill="#6b4a2a"/><rect x="121" y="238" width="18" height="14" rx="3" fill="#8a5a14"/></g><circle cx="130" cy="236" r="7" fill="#8e9aa6" stroke="#4a5560" stroke-width="2"/></g>'
    /* star charts on the wall */
    +'<g><g transform="rotate(-4 560 100)"><rect x="520" y="60" width="86" height="104" fill="#f6efe0" stroke="#c9b98a" stroke-width="2"/><rect x="526" y="66" width="74" height="92" fill="#1d2a5e"/><g fill="#fff8d6"><circle cx="540" cy="86" r="2.4"/><circle cx="560" cy="100" r="2.4"/><circle cx="578" cy="92" r="2.4"/><circle cx="590" cy="118" r="2.4"/><circle cx="552" cy="130" r="2"/><circle cx="574" cy="142" r="2"/></g><path d="M540 86 L560 100 L578 92 L590 118 M560 100 L552 130 L574 142" fill="none" stroke="#8fd0f5" stroke-width="1.4"/><circle cx="513" cy="62" r="3" fill="#e2574c"/></g>'
    +'<g transform="rotate(5 680 130)"><rect x="640" y="90" width="80" height="100" fill="#efdcae" stroke="#c9a96a" stroke-width="2"/><circle cx="680" cy="136" r="30" fill="none" stroke="#8a6a3c" stroke-width="2"/><circle cx="680" cy="136" r="20" fill="none" stroke="#8a6a3c" stroke-width="1.4"/><g fill="#8a6a3c"><circle cx="668" cy="126" r="2.4"/><circle cx="692" cy="130" r="2.4"/><circle cx="676" cy="150" r="2.4"/><circle cx="698" cy="146" r="2.4"/></g><path d="M668 126 L692 130 L698 146 L676 150Z" fill="none" stroke="#c9433a" stroke-width="1.4"/><circle cx="680" cy="86" r="3" fill="#3f87c9"/></g></g>'
    /* old waiting-room bench */
    +'<g><rect x="680" y="214" width="110" height="10" rx="3" fill="#7a4a28"/><rect x="684" y="224" width="8" height="32" fill="#5a3a22"/><rect x="778" y="224" width="8" height="32" fill="#5a3a22"/><rect x="684" y="180" width="102" height="30" rx="4" fill="#7a4a28" opacity=".7"/></g>'
    /* lamp glow */
    +'<circle cx="440" cy="168" r="150" fill="url(#grL)"/><path d="M440 0 V26" stroke="#3a2418" stroke-width="3"/><path d="M424 38 L440 22 L456 38Z" fill="#c9962a"/><circle cx="440" cy="44" r="8" fill="#ffe08a"/>'
    /* the big globe on its stand */
    +'<g><path d="M420 316 L400 330 H480 L460 316 M440 262 V316" stroke="#5a3a22" stroke-width="9" stroke-linecap="round"/><path d="M370 332 H510" stroke="#5a3a22" stroke-width="8" stroke-linecap="round"/><path d="M380 316 L440 292 L500 316" fill="none" stroke="#5a3a22" stroke-width="6" stroke-linecap="round"/>'
    +'<circle cx="440" cy="168" r="78" fill="#3f87c9"/><g clip-path="url(#grG)"><path d="M380 130 Q396 108 430 112 Q448 122 436 142 Q424 156 410 150 Q396 170 408 196 Q396 206 384 188 Q372 160 380 130Z" fill="#7bc65f"/><path d="M450 100 Q482 92 500 110 Q508 130 490 140 Q494 160 474 170 Q452 150 460 130 Q444 118 450 100Z" fill="#c9b469"/><path d="M458 190 Q480 184 498 200 Q496 220 470 232 Q452 218 458 190Z" fill="#7bc65f"/><path d="M400 222 Q420 214 434 230 Q420 244 404 240Z" fill="#c9b469"/><path d="M420 92 Q440 84 460 92 Q440 100 420 92Z" fill="#f6efe0"/>'
    +'<g fill="none" stroke="#fff" stroke-width="1.6" opacity=".35"><ellipse cx="440" cy="168" rx="78" ry="22"/><ellipse cx="440" cy="168" rx="26" ry="78"/><ellipse cx="440" cy="168" rx="56" ry="78"/><path d="M362 140 Q440 156 518 140 M362 196 Q440 180 518 196"/></g><path d="M392 120 Q400 100 424 92" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".25"/></g>'
    +'<circle cx="440" cy="168" r="78" fill="none" stroke="#2e6ea8" stroke-width="2"/><ellipse cx="440" cy="168" rx="92" ry="92" fill="none" stroke="#c9962a" stroke-width="5" transform="rotate(-23 440 168)" stroke-dasharray="420 160" stroke-dashoffset="-70"/><path d="M416 82 L464 254" stroke="#8a5a14" stroke-width="2.6" opacity=".8"/><circle cx="440" cy="256" r="6" fill="#c9962a"/></g>'
    +(o.inner||'');
  return h;
};

/* ---------- the breezy coast: a rocky headland, a sandy bay, waves, mangroves where a river meets the sea ---------- */
ART.scenes.coast=function(o){
  var h='<defs><linearGradient id="csS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f5"/><stop offset="1" stop-color="#fbe8d0"/></linearGradient><linearGradient id="csW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb3c8"/><stop offset="1" stop-color="#2f84b8"/></linearGradient></defs>'
    +'<rect width="800" height="160" fill="url(#csS)"/><circle cx="600" cy="90" r="26" fill="#fff3b0"/><circle cx="600" cy="90" r="38" fill="#fff3b0" opacity=".3"/>'
    +'<g fill="#fff" opacity=".7"><ellipse cx="170" cy="52" rx="60" ry="9"/><ellipse cx="260" cy="40" rx="34" ry="7"/><ellipse cx="460" cy="60" rx="50" ry="8"/><ellipse cx="700" cy="40" rx="44" ry="7"/></g>'
    +'<rect y="156" width="800" height="110" fill="url(#csW)"/><path d="M0 156 H800" stroke="#e8f6f8" stroke-width="3" opacity=".7"/>'
    +'<g fill="none" stroke="#e8f6f8" stroke-width="2.6" stroke-linecap="round" opacity=".7"><path d="M330 178 q14 -7 28 0 t28 0 t28 0"/><path d="M430 200 q14 -7 28 0 t28 0"/><path d="M350 224 q16 -8 32 0 t32 0 t32 0"/><path d="M470 244 q16 -8 32 0 t32 0"/></g>'
    +'<g><path d="M360 200 L398 200 L392 194Z" fill="#fff6dc"/><path d="M356 200 H402 L396 210 H364Z" fill="#c9683c"/><path d="M380 200 V172 M380 174 L396 196 H380Z" stroke="#6b4a2a" stroke-width="2" fill="#fff6dc"/></g>'
    /* rocky headland on the left */
    +'<path d="M0 64 Q50 56 100 84 Q170 100 220 150 Q262 190 330 236 Q300 262 220 268 L0 270Z" fill="#9a8a78"/><path d="M0 64 Q50 56 100 84 Q170 100 220 150 Q190 150 130 128 Q60 112 0 120Z" fill="#6fa857"/><path d="M0 120 Q60 112 130 128 Q190 150 220 150 Q262 190 330 236 Q250 224 200 200 Q120 170 0 180Z" fill="#b8a690"/>'
    +'<g stroke="#85766a" stroke-width="3" fill="none" opacity=".7"><path d="M20 196 Q100 190 190 212 M30 230 Q120 224 240 246"/></g><g fill="#7a6a5a" opacity=".6"><path d="M150 250 l16 -14 l18 14Z M250 254 l12 -10 l12 10Z"/></g>'
    +'<g fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".85"><path d="M236 266 q10 -8 22 -2 q10 -8 22 -2 q12 -6 24 -2"/><path d="M120 270 q10 -6 20 0"/></g>'
    /* mangroves and the river mouth, right */
    +'<path d="M540 240 Q570 200 630 196 Q720 188 800 184 V340 H520Z" fill="#7a6a4a"/><path d="M590 206 Q640 196 690 204 L760 340 H540Z" fill="#6fb0b8" opacity=".95"/><path d="M590 206 Q640 196 690 204" fill="none" stroke="#e8f6f8" stroke-width="3" opacity=".8"/><g fill="none" stroke="#e8f6f8" stroke-width="2" opacity=".6"><path d="M620 240 q12 -6 24 0 t24 0 M600 290 q14 -7 28 0 t28 0"/></g>'
    +'<g stroke="#5a3a22" stroke-width="3" fill="none" stroke-linecap="round"><path d="M560 224 V196 M552 226 L560 206 M570 226 L562 206 M740 214 V186 M732 216 L740 196 M750 216 L742 196 M790 210 V180 M782 212 L790 192 M798 212 L792 192"/></g>'
    +'<g fill="#3f7d3a"><circle cx="558" cy="190" r="16"/><circle cx="742" cy="180" r="18"/><circle cx="790" cy="176" r="16"/><circle cx="712" cy="196" r="12"/><circle cx="578" cy="198" r="12"/></g><g fill="#5fa84f"><circle cx="550" cy="184" r="12"/><circle cx="734" cy="174" r="14"/><circle cx="772" cy="184" r="12"/><circle cx="700" cy="190" r="9"/></g>'
    +'<g stroke="#5a3a22" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M580 300 V274 M574 302 L580 284 M586 302 L580 284 M744 312 V286 M738 314 L744 294 M750 314 L744 294"/></g><g fill="#3f7d3a"><circle cx="580" cy="268" r="14"/><circle cx="744" cy="280" r="14"/></g><g fill="#5fa84f"><circle cx="574" cy="264" r="10"/><circle cx="738" cy="276" r="10"/></g>'
    /* sandy bay */
    +'<path d="M0 270 Q180 238 380 252 Q500 260 560 250 L600 340 H0Z" fill="#f2dca4"/><path d="M0 270 Q180 238 380 252 Q500 260 560 250" fill="none" stroke="#fff" stroke-width="5" opacity=".9"/><path d="M0 284 Q180 252 380 266 Q500 274 566 266" fill="none" stroke="#e8f6f8" stroke-width="3" opacity=".55"/>'
    +'<g fill="#d9bd7e" opacity=".7"><ellipse cx="100" cy="316" rx="30" ry="4"/><ellipse cx="320" cy="326" rx="40" ry="4"/><ellipse cx="460" cy="306" rx="24" ry="3"/></g>'
    +'<g><path d="M200 300 q6 -10 14 -2 q8 6 0 12 q-10 2 -14 -10Z" fill="#f0a0a8" stroke="#d9707a" stroke-width="1.6"/><path d="M400 312 q4 -8 12 -2 q6 6 0 10 q-8 2 -12 -8Z" fill="#fff6dc" stroke="#c9b98a" stroke-width="1.6"/><path d="M280 322 l10 -8 l8 8Z" fill="#8fd0f5" opacity=".0"/></g>'
    +'<g fill="none" stroke="#3a3a4a" stroke-width="2.4" stroke-linecap="round"><path d="M300 70 q8 -8 16 0 q8 -8 16 0"/><path d="M360 96 q6 -6 12 0 q6 -6 12 0"/><path d="M140 100 q8 -8 16 0 q8 -8 16 0"/></g>'
    +'<g stroke="#4f8f45" stroke-width="3" stroke-linecap="round" fill="none"><path d="M24 336 Q30 318 46 312 M34 336 Q38 322 52 322 M520 336 Q526 324 540 320"/></g>'
    +(o.inner||'');
  return h;
};
})();

/* ---- props: crates, holds, gadgets, extras (was art-props.js) ---- */
/* Geography: art-props (loaded after art-pack.js). Every crate, hold, gadget and extra prop: svg inner for a 100x100 box. */
(function(){
'use strict';
var ART=window.ART,P={};
var F='font-family="Quicksand,Segoe UI,sans-serif"';

/* ---------- crates ---------- */
P.parcel='<rect x="12" y="30" width="76" height="56" rx="5" fill="#c99a62" stroke="#8a5f34" stroke-width="3"/><path d="M12 42 H88" stroke="#a87a48" stroke-width="2.4"/><path d="M12 30 L20 22 H80 L88 30Z" fill="#dcb680" stroke="#8a5f34" stroke-width="2.4" stroke-linejoin="round"/><path d="M50 22 V86 M12 58 H88" stroke="#f3e6c0" stroke-width="3" stroke-dasharray="6 3"/><circle cx="50" cy="58" r="5" fill="#e2574c"/><path d="M46 56 Q34 44 38 52Z M54 56 Q66 44 62 52Z" fill="#e2574c"/><rect x="52" y="62" width="30" height="22" rx="2" fill="#fff6dc" stroke="#c9b98a" stroke-width="2" transform="rotate(-6 67 73)"/><text x="67" y="80" font-size="18" font-weight="700" text-anchor="middle" fill="#e2574c" '+F+' transform="rotate(-6 67 73)">?</text>';
P.weatherVane='<path d="M50 62 V96" stroke="#6b7480" stroke-width="5" stroke-linecap="round"/><path d="M30 78 H70 M50 70 V86" stroke="#8e9aa6" stroke-width="4" stroke-linecap="round"/><g fill="#e2574c"><circle cx="30" cy="78" r="4"/><circle cx="70" cy="78" r="4"/><circle cx="50" cy="70" r="4"/><circle cx="50" cy="86" r="4"/></g><g stroke="#6f7c8a" stroke-width="2.4" stroke-linejoin="round" fill="#c3ced8"><path d="M26 34 Q26 26 34 28 Q40 18 48 28 Q56 26 66 30 L70 20 Q74 12 82 16 Q88 20 84 26 L76 30 L72 40 L70 62 H64 L62 44 L40 44 L38 62 H32 L32 44 Q26 44 26 34Z"/></g><circle cx="80" cy="20" r="1.6" fill="#3a2418"/><path d="M26 32 Q18 36 20 48" fill="none" stroke="#6f7c8a" stroke-width="3" stroke-linecap="round"/><path d="M36 30 Q40 24 44 30" fill="none" stroke="#8e9aa6" stroke-width="2"/>';
P.cargoCrate='<rect x="8" y="14" width="84" height="74" rx="4" fill="#c99a5a" stroke="#7a4a28" stroke-width="4"/><path d="M8 38 H92 M8 64 H92" stroke="#a87a42" stroke-width="2.4"/><rect x="8" y="14" width="10" height="74" fill="#a87a42"/><rect x="82" y="14" width="10" height="74" fill="#a87a42"/><path d="M18 20 L82 82 M82 20 L18 82" stroke="#8a5a30" stroke-width="5"/><g fill="#2b1d16"><path d="M26 28 l5 -7 l5 7 h-3 v7 h-4 v-7Z M38 28 l5 -7 l5 7 h-3 v7 h-4 v-7Z"/><rect x="58" y="22" width="22" height="3.4"/><rect x="62" y="28" width="14" height="3.4"/></g><g transform="translate(50 56)"><circle cx="0" cy="-12" r="8" fill="#d8352a"/><circle cx="11" cy="-4" r="8" fill="#d8352a"/><circle cx="7" cy="9" r="8" fill="#d8352a"/><circle cx="-7" cy="9" r="8" fill="#d8352a"/><circle cx="-11" cy="-4" r="8" fill="#d8352a"/><circle cx="0" cy="0" r="7" fill="#ffd166" stroke="#e2a82a" stroke-width="2"/><circle cx="0" cy="0" r="2.6" fill="#2a9d8f"/></g><g fill="#2b1d16"><circle cx="14" cy="22" r="1.8"/><circle cx="86" cy="22" r="1.8"/><circle cx="14" cy="80" r="1.8"/><circle cx="86" cy="80" r="1.8"/></g>';
P.musicGlobe='<circle cx="44" cy="42" r="30" fill="#3f87c9" stroke="#c9962a" stroke-width="4"/><path d="M26 34 Q34 22 46 26 Q50 34 42 40 Q36 46 30 44Z M52 46 Q64 40 70 48 Q66 62 56 62 Q50 56 52 46Z M36 56 Q40 52 44 58 Q42 66 38 64Z" fill="#5fa84f"/><path d="M30 26 Q36 18 46 16" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/><path d="M44 12 V4" stroke="#c9962a" stroke-width="4" stroke-linecap="round"/><path d="M26 72 H62 L70 80 H18Z" fill="#8a5a34"/><rect x="12" y="80" width="64" height="14" rx="4" fill="#c98a5a" stroke="#8a5530" stroke-width="2.4"/><path d="M78 87 H92 M92 80 V94" stroke="#c9962a" stroke-width="4" stroke-linecap="round"/><path d="M92 80 Q100 76 98 84 Q96 90 92 87Z M92 94 Q100 98 98 90 Q96 85 92 87Z" fill="#e8c27a" stroke="#c9962a" stroke-width="2"/><g fill="#e2574c"><circle cx="82" cy="30" r="4"/><circle cx="94" cy="24" r="4"/></g><path d="M86 30 V12 L98 8 V24" fill="none" stroke="#e2574c" stroke-width="2.6"/>';

/* ---------- things the cast hold ---------- */
P.map='<g transform="rotate(-18 50 52)"><rect x="12" y="38" width="76" height="28" rx="2" fill="#f6efe0" stroke="#c9b98a" stroke-width="2.4"/><path d="M20 52 Q30 44 40 50 Q48 56 58 48 Q66 42 78 50" fill="none" stroke="#3f87c9" stroke-width="3"/><circle cx="64" cy="56" r="3" fill="#d9533c"/><ellipse cx="12" cy="52" rx="8" ry="16" fill="#efdcae" stroke="#c9b98a" stroke-width="2.4"/><ellipse cx="12" cy="52" rx="3.4" ry="8" fill="none" stroke="#c9b98a" stroke-width="2"/><ellipse cx="88" cy="52" rx="8" ry="16" fill="#efdcae" stroke="#c9b98a" stroke-width="2.4"/></g><g transform="rotate(-18 50 52)"><rect x="44" y="34" width="9" height="36" rx="2" fill="#d9533c"/><path d="M48 70 L42 88 L48 82 L54 88 Z" fill="#e8806c"/></g>';
P.sketchbook='<rect x="18" y="12" width="64" height="80" rx="5" fill="#f2a43a" stroke="#c97a1a" stroke-width="3"/><rect x="26" y="24" width="50" height="44" rx="2" fill="#fff6dc"/><path d="M30 62 L42 44 L50 54 L58 40 L72 62Z" fill="#8fb4d0" stroke="#6f8aa0" stroke-width="1.6" stroke-linejoin="round"/><circle cx="64" cy="32" r="4" fill="#ffd166"/><g fill="#e8e8f0" stroke="#8e9aa6" stroke-width="1.6"><rect x="22" y="8" width="5" height="12" rx="2.5"/><rect x="34" y="8" width="5" height="12" rx="2.5"/><rect x="46" y="8" width="5" height="12" rx="2.5"/><rect x="58" y="8" width="5" height="12" rx="2.5"/><rect x="70" y="8" width="5" height="12" rx="2.5"/></g><g transform="rotate(28 70 78)"><rect x="64" y="52" width="9" height="40" fill="#ffd166" stroke="#c98a22" stroke-width="2"/><path d="M64 92 L68.5 100 L73 92Z" fill="#f3d9a8" stroke="#c98a22" stroke-width="1.6"/><rect x="64" y="48" width="9" height="6" fill="#e9a0a8"/></g>';
P.clipboard='<rect x="16" y="10" width="68" height="84" rx="6" fill="#a8683a" stroke="#6b4426" stroke-width="3"/><rect x="24" y="22" width="52" height="64" rx="2" fill="#fff6dc"/><rect x="36" y="6" width="28" height="14" rx="4" fill="#c9d2da" stroke="#8a95a0" stroke-width="2.4"/><path d="M30 34 H70 M30 44 H62" stroke="#a89878" stroke-width="2.4" stroke-linecap="round"/><path d="M30 56 L35 62 L44 52" fill="none" stroke="#5fa84f" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 58 H70" stroke="#a89878" stroke-width="2.4" stroke-linecap="round"/><g fill="#3f87c9"><rect x="32" y="72" width="8" height="10"/><rect x="44" y="66" width="8" height="16"/><rect x="56" y="74" width="8" height="8"/></g>';
P.gps='<rect x="28" y="16" width="44" height="78" rx="9" fill="#37474f" stroke="#222f36" stroke-width="3"/><rect x="34" y="24" width="32" height="34" rx="3" fill="#bfe3c4" stroke="#222f36" stroke-width="2"/><path d="M36 50 Q44 40 50 46 T64 32" fill="none" stroke="#3f87c9" stroke-width="2.4"/><path d="M40 30 L60 54" stroke="#e8f6e8" stroke-width="1.6"/><circle cx="52" cy="42" r="4" fill="#e2574c"/><circle cx="52" cy="42" r="8" fill="none" stroke="#e2574c" stroke-width="1.6"/><circle cx="42" cy="72" r="5" fill="#5fa84f"/><circle cx="58" cy="72" r="5" fill="#e2574c"/><rect x="40" y="82" width="20" height="5" rx="2.5" fill="#6b7480"/><rect x="62" y="6" width="7" height="14" rx="3" fill="#222f36"/>';
P.mic='<g transform="rotate(-24 50 52)"><circle cx="50" cy="24" r="17" fill="#8e9aa6" stroke="#4a5560" stroke-width="3"/><g stroke="#4a5560" stroke-width="1.8" opacity=".8"><path d="M38 14 L62 34 M34 22 L58 42 M42 10 L64 28 M36 30 L52 40 M44 8 L36 14"/><path d="M62 14 L38 34 M66 22 L42 42 M58 10 L36 28 M64 30 L48 40"/></g><path d="M38 40 H62 L58 52 H42Z" fill="#7b2cbf"/><path d="M42 52 H58 L55 92 Q50 96 45 92Z" fill="#3a3f4a" stroke="#222a33" stroke-width="2"/><rect x="42" y="42" width="16" height="6" fill="#ffd166"/><circle cx="50" cy="66" r="3.4" fill="#e2574c"/></g>';
P.keys='<circle cx="50" cy="24" r="17" fill="none" stroke="#8e9aa6" stroke-width="5"/><g transform="rotate(-24 50 44)"><rect x="46" y="40" width="8" height="48" rx="3" fill="#d9a62a" stroke="#a87a14" stroke-width="2"/><circle cx="50" cy="38" r="8" fill="none" stroke="#d9a62a" stroke-width="5"/><path d="M54 76 H62 M54 84 H60" stroke="#a87a14" stroke-width="4"/></g><g transform="rotate(22 50 44)"><rect x="46" y="40" width="8" height="48" rx="3" fill="#c9d2da" stroke="#8a95a0" stroke-width="2"/><circle cx="50" cy="38" r="8" fill="none" stroke="#c9d2da" stroke-width="5"/><path d="M46 78 H38 M46 86 H40" stroke="#8a95a0" stroke-width="4"/></g><rect x="43" y="40" width="14" height="30" rx="5" fill="#e2574c" stroke="#a83a30" stroke-width="2.4"/><rect x="47" y="52" width="6" height="12" rx="2" fill="#3a2a22"/>';
P.iceCore='<rect x="38" y="6" width="24" height="9" rx="3" fill="#6b7480"/><rect x="38" y="85" width="24" height="9" rx="3" fill="#6b7480"/><rect x="40" y="15" width="20" height="70" fill="#e8f6fb"/><g><rect x="40" y="15" width="20" height="12" fill="#f4fbfe"/><rect x="40" y="27" width="20" height="7" fill="#bfe3f2"/><rect x="40" y="34" width="20" height="5" fill="#8a8f98"/><rect x="40" y="39" width="20" height="14" fill="#f4fbfe"/><rect x="40" y="53" width="20" height="8" fill="#9fd0e8"/><rect x="40" y="61" width="20" height="4" fill="#6f747c"/><rect x="40" y="65" width="20" height="20" fill="#d8f0f8"/></g><g fill="#fff" opacity=".9"><circle cx="48" cy="22" r="1.6"/><circle cx="54" cy="46" r="1.6"/><circle cx="47" cy="74" r="1.6"/><circle cx="55" cy="78" r="1.2"/></g><rect x="40" y="15" width="20" height="70" fill="none" stroke="#7fb4cc" stroke-width="3"/><path d="M44 18 V82" stroke="#fff" stroke-width="2.4" opacity=".7"/><path d="M66 24 H78 M66 40 H74 M66 56 H78 M66 72 H74" stroke="#7fb4cc" stroke-width="2.4" stroke-linecap="round"/>';

/* ---------- gadgets (one per chapter) ---------- */
P.symbolStamp='<rect x="38" y="6" width="24" height="12" rx="6" fill="#a8683a" stroke="#6b4426" stroke-width="2.4"/><rect x="43" y="16" width="14" height="24" rx="3" fill="#8a5530"/><rect x="26" y="38" width="48" height="12" rx="4" fill="#d9533c" stroke="#a83a30" stroke-width="2.4"/><rect x="14" y="62" width="72" height="30" rx="3" fill="#fff6dc" stroke="#c9b98a" stroke-width="2.4"/><path d="M32 86 L44 66 L56 86Z" fill="#2f7a44"/><rect x="42" y="82" width="4" height="6" fill="#6b4426"/><circle cx="68" cy="78" r="6" fill="none" stroke="#2a4a7a" stroke-width="3"/><path d="M62 52 V60 M50 52 V60 M38 52 V58" stroke="#d9533c" stroke-width="2" opacity=".5"/>';
P.pocketCompass='<circle cx="50" cy="56" r="38" fill="#c98a22" stroke="#8a5a14" stroke-width="3"/><rect x="40" y="6" width="20" height="10" rx="4" fill="#c98a22" stroke="#8a5a14" stroke-width="2.4"/><circle cx="50" cy="56" r="30" fill="#fff6dc" stroke="#8a5a14" stroke-width="2"/><g stroke="#8a6a4a" stroke-width="2.4" stroke-linecap="round"><path d="M50 30 v6 M50 76 v6 M24 56 h6 M70 56 h6"/></g><g transform="rotate(-35 50 56)"><path d="M50 30 L57 56 L43 56Z" fill="#e2574c"/><path d="M50 82 L57 56 L43 56Z" fill="#fff" stroke="#b9b09a" stroke-width="1.4"/></g><circle cx="50" cy="56" r="3.4" fill="#6b7480"/><path d="M30 40 Q36 32 46 32" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>';
P.scaleString='<rect x="8" y="14" width="84" height="40" rx="3" fill="#f6efe0" stroke="#c9b98a" stroke-width="2.4"/><path d="M14 40 Q24 28 34 36 T56 34 T84 28" fill="none" stroke="#3f87c9" stroke-width="2.6" opacity=".7"/><path d="M12 82 Q24 66 36 78 T60 70 T88 62" fill="none" stroke="#d9533c" stroke-width="3" stroke-linecap="round"/><g fill="#d9533c"><circle cx="12" cy="82" r="4"/><circle cx="36" cy="78" r="4"/><circle cx="60" cy="70" r="4"/><circle cx="88" cy="62" r="4"/></g><g stroke="#2b1d16" stroke-width="1.6"><rect x="14" y="44" width="16" height="5" fill="#2b1d16"/><rect x="30" y="44" width="16" height="5" fill="#fff6dc"/><rect x="46" y="44" width="16" height="5" fill="#2b1d16"/><rect x="62" y="44" width="16" height="5" fill="#fff6dc"/></g>';
P.gridGlass='<rect x="6" y="10" width="68" height="68" rx="3" fill="#fff6dc" stroke="#c9b98a" stroke-width="2.4"/><g stroke="#8fb4d0" stroke-width="2"><path d="M23 10 V78 M40 10 V78 M57 10 V78 M6 27 H74 M6 44 H74 M6 61 H74"/></g><rect x="40" y="27" width="17" height="17" fill="#d9533c" opacity=".75"/><circle cx="60" cy="56" r="26" fill="#e4f3fb" opacity=".8" stroke="#8a5a34" stroke-width="6"/><g stroke="#3f87c9" stroke-width="3"><path d="M60 32 V80 M36 56 H84"/></g><rect x="60" y="56" width="24" height="24" fill="#d9533c" opacity=".5"/><path d="M78 76 L94 94" stroke="#6b4426" stroke-width="9" stroke-linecap="round"/>';
P.globeNet='<circle cx="50" cy="50" r="40" fill="#bfe3f2" stroke="#3f6fa8" stroke-width="3"/><g fill="none" stroke="#3f87c9" stroke-width="2"><ellipse cx="50" cy="50" rx="40" ry="14" opacity=".7"/><path d="M12 36 Q50 48 88 36 M12 64 Q50 52 88 64 M20 22 Q50 30 80 22 M20 78 Q50 70 80 78"/><ellipse cx="50" cy="50" rx="14" ry="40"/><ellipse cx="50" cy="50" rx="28" ry="40"/></g><path d="M10 50 Q50 64 90 50" fill="none" stroke="#e2574c" stroke-width="4"/><path d="M50 10 V90" stroke="#2a9d8f" stroke-width="3.4"/><circle cx="64" cy="34" r="4" fill="#f2b134" stroke="#c98a22" stroke-width="1.6"/>';
P.heightPencil='<ellipse cx="42" cy="66" rx="36" ry="24" fill="#8bc178" stroke="#5a9a50" stroke-width="2.4"/><ellipse cx="42" cy="64" rx="26" ry="16" fill="#b5d98a" stroke="#7aae5a" stroke-width="2.4"/><ellipse cx="42" cy="62" rx="16" ry="9" fill="#e0c88a" stroke="#b89868" stroke-width="2.4"/><ellipse cx="42" cy="60" rx="6" ry="3.4" fill="#c9a46a" stroke="#8a6a3c" stroke-width="2"/><g transform="rotate(22 70 40)"><rect x="66" y="8" width="9" height="62" fill="#ffd166" stroke="#c98a22" stroke-width="2"/><path d="M66 70 L70.5 82 L75 70Z" fill="#f3d9a8" stroke="#c98a22" stroke-width="1.6" stroke-linejoin="round"/><path d="M69 78 L70.5 82 L72 78Z" fill="#3a3a3a"/><rect x="66" y="4" width="9" height="7" fill="#e9a0a8"/><rect x="66" y="10" width="9" height="4" fill="#9aa4ae"/></g>';
P.weatherDiary='<rect x="16" y="8" width="64" height="84" rx="5" fill="#2a9d8f" stroke="#1d7268" stroke-width="3"/><rect x="12" y="8" width="8" height="84" rx="3" fill="#1d7268"/><circle cx="40" cy="32" r="9" fill="#ffd166"/><g stroke="#ffd166" stroke-width="2.4" stroke-linecap="round"><path d="M40 17 v4 M25 32 h4 M28 21 l3 3 M52 21 l-3 3"/></g><g fill="#fff"><ellipse cx="52" cy="46" rx="14" ry="7"/><circle cx="44" cy="42" r="7"/><circle cx="56" cy="40" r="6"/></g><g fill="#6bb0d8"><path d="M40 58 q-3 5 0 7 q3 -2 0 -7Z M50 62 q-3 5 0 7 q3 -2 0 -7Z M60 58 q-3 5 0 7 q3 -2 0 -7Z"/></g><rect x="28" y="74" width="40" height="8" rx="2" fill="#fff6dc"/><path d="M70 8 V98 L74 92 L78 98 V8Z" fill="#e2574c"/>';
P.cloudJar='<rect x="30" y="8" width="40" height="12" rx="4" fill="#8e9aa6" stroke="#6b7480" stroke-width="2.4"/><path d="M32 20 Q18 24 18 40 V82 Q18 94 30 94 H70 Q82 94 82 82 V40 Q82 24 68 20Z" fill="#e4f3fb" opacity=".85" stroke="#8fb8d0" stroke-width="3"/><g fill="#fff" stroke="#c9dbe6" stroke-width="1.6"><ellipse cx="50" cy="44" rx="20" ry="9"/><circle cx="40" cy="38" r="9"/><circle cx="54" cy="35" r="11"/><circle cx="64" cy="42" r="7"/></g><g fill="#3f87c9"><path d="M38 58 q-3 6 0 8 q3 -2 0 -8Z M50 62 q-3 6 0 8 q3 -2 0 -8Z M62 58 q-3 6 0 8 q3 -2 0 -8Z M44 74 q-3 6 0 8 q3 -2 0 -8Z M58 76 q-3 5 0 7 q3 -2 0 -7Z"/></g><path d="M24 36 V70" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>';
P.windSock='<path d="M16 96 V16" stroke="#6b7480" stroke-width="5" stroke-linecap="round"/><circle cx="16" cy="14" r="5" fill="#6b7480"/><path d="M20 18 Q22 16 24 20 V46 Q22 50 20 46Z" fill="#8e9aa6"/><path d="M24 20 L42 24 V44 L24 46Z" fill="#f2862a"/><path d="M42 24 L58 27 V41 L42 44Z" fill="#fff6dc" stroke="#e8d4b0" stroke-width="1"/><path d="M58 27 L72 29 V39 L58 41Z" fill="#f2862a"/><path d="M72 29 L84 31 V37 L72 39Z" fill="#fff6dc" stroke="#e8d4b0" stroke-width="1"/><path d="M84 31 L92 32 V36 L84 37Z" fill="#f2862a"/><g fill="none" stroke="#8fd0f5" stroke-width="3" stroke-linecap="round"><path d="M40 64 h40 M52 74 h36 M46 84 h30"/></g>';
P.climateCard='<rect x="8" y="14" width="84" height="72" rx="6" fill="#fff6dc" stroke="#c9b98a" stroke-width="3"/><rect x="8" y="14" width="84" height="14" rx="6" fill="#3f87c9"/><rect x="8" y="22" width="84" height="6" fill="#3f87c9"/><g fill="#6bb0d8"><rect x="18" y="62" width="9" height="16"/><rect x="31" y="54" width="9" height="24"/><rect x="44" y="44" width="9" height="34"/><rect x="57" y="36" width="9" height="42"/><rect x="70" y="52" width="9" height="26"/></g><path d="M22 52 L36 46 L49 36 L62 32 L75 42" fill="none" stroke="#e2574c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><g fill="#e2574c"><circle cx="22" cy="52" r="3"/><circle cx="36" cy="46" r="3"/><circle cx="49" cy="36" r="3"/><circle cx="62" cy="32" r="3"/><circle cx="75" cy="42" r="3"/></g><path d="M14 80 H86" stroke="#8a6a4a" stroke-width="2"/>';
P.floodPost='<path d="M4 90 H96" stroke="#8a6a4a" stroke-width="4"/><rect x="42" y="6" width="16" height="84" rx="2" fill="#fff6dc" stroke="#8a6a4a" stroke-width="2.4"/><g fill="#e2574c"><rect x="42" y="12" width="16" height="12"/><rect x="42" y="36" width="16" height="12"/><rect x="42" y="60" width="16" height="12"/></g><g stroke="#3a2418" stroke-width="2.4" stroke-linecap="round"><path d="M42 18 H34 M42 30 H38 M42 42 H34 M42 54 H38 M42 66 H34 M42 78 H38"/></g><path d="M4 70 Q16 64 28 70 T52 70 T76 70 T98 68 V90 H4Z" fill="#3f87c9" opacity=".6"/><path d="M4 70 Q16 64 28 70 T52 70 T76 70 T98 68" fill="none" stroke="#fff" stroke-width="2.4" opacity=".8"/><path d="M78 56 H90 M84 50 V62" stroke="#3a2418" stroke-width="0"/>';
P.canalKey='<g transform="rotate(-30 50 52)"><rect x="46" y="22" width="8" height="62" rx="2" fill="#8e9aa6" stroke="#6b7480" stroke-width="2"/><rect x="26" y="12" width="48" height="10" rx="5" fill="#d9a62a" stroke="#a87a14" stroke-width="2.4"/><rect x="42" y="82" width="16" height="14" fill="#6b7480" stroke="#4a5560" stroke-width="2"/><rect x="46" y="86" width="8" height="6" fill="#222f36"/><path d="M54 40 H60 M54 50 H60" stroke="#6b7480" stroke-width="3"/></g><path d="M6 92 q8 -6 16 0 t16 0 t16 0" fill="none" stroke="#3f87c9" stroke-width="3.4" stroke-linecap="round"/>';
P.seedBall='<circle cx="50" cy="60" r="30" fill="#a8683a" stroke="#6b4426" stroke-width="3"/><path d="M30 50 Q42 40 56 44" fill="none" stroke="#c98a5a" stroke-width="3" stroke-linecap="round" opacity=".7"/><g fill="#f2d28a" stroke="#c9a14f" stroke-width="1.2"><ellipse cx="38" cy="62" rx="4" ry="2.4" transform="rotate(30 38 62)"/><ellipse cx="54" cy="56" rx="4" ry="2.4" transform="rotate(-20 54 56)"/><ellipse cx="62" cy="72" rx="4" ry="2.4" transform="rotate(50 62 72)"/><ellipse cx="44" cy="78" rx="4" ry="2.4"/><ellipse cx="68" cy="58" rx="4" ry="2.4" transform="rotate(10 68 58)"/><ellipse cx="32" cy="74" rx="4" ry="2.4" transform="rotate(-40 32 74)"/></g><path d="M50 30 V16" stroke="#5fa84f" stroke-width="4" stroke-linecap="round"/><path d="M50 20 Q36 10 30 22 Q42 28 50 20Z" fill="#7bc65f"/><path d="M50 16 Q64 4 72 14 Q60 24 50 16Z" fill="#5fa84f"/>';
P.handLens='<circle cx="40" cy="40" r="30" fill="#e4f3fb" opacity=".85" stroke="#c9962a" stroke-width="6"/><circle cx="40" cy="40" r="25" fill="none" stroke="#8a5a14" stroke-width="1.6"/><g stroke="#e9a0a8" stroke-width="1.6" fill="#f7c9d0"><path d="M30 46 L36 30 L46 28 L52 40 L44 52Z"/><path d="M36 30 L44 52 M46 28 L30 46" fill="none"/></g><g fill="#f6efe0" stroke="#c9b98a" stroke-width="1.2"><circle cx="26" cy="32" r="3"/><circle cx="56" cy="50" r="3.4"/><circle cx="50" cy="26" r="2.4"/></g><path d="M24 26 Q30 18 40 16" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/><path d="M62 62 L90 90" stroke="#6b4426" stroke-width="10" stroke-linecap="round"/><path d="M62 62 L68 68" stroke="#c9962a" stroke-width="10" stroke-linecap="round"/>';
P.colourKey='<rect x="10" y="10" width="80" height="80" rx="5" fill="#fff6dc" stroke="#3a2418" stroke-width="3.4"/><g stroke="#3a2418" stroke-width="2"><rect x="18" y="20" width="18" height="12" fill="#3f87c9"/><rect x="18" y="38" width="18" height="12" fill="#5fa84f"/><rect x="18" y="56" width="18" height="12" fill="#f2d28a"/><rect x="18" y="74" width="18" height="10" fill="#a8683a"/></g><g stroke="#8a6a4a" stroke-width="3.6" stroke-linecap="round"><path d="M44 26 H78 M44 44 H72 M44 62 H80 M44 79 H68"/></g>';
P.busTicket='<path d="M6 30 H94 V44 Q86 50 94 56 V72 H6 V56 Q14 50 6 44Z" fill="#fff6dc" stroke="#c98a22" stroke-width="3"/><rect x="6" y="30" width="88" height="9" fill="#2a9d8f"/><path d="M66 39 V72" stroke="#c98a22" stroke-width="2.4" stroke-dasharray="4 4"/><rect x="18" y="46" width="36" height="16" rx="4" fill="#3f87c9"/><g fill="#e4f3fb"><rect x="22" y="49" width="6" height="6"/><rect x="31" y="49" width="6" height="6"/><rect x="40" y="49" width="6" height="6"/></g><circle cx="26" cy="64" r="4" fill="#2b1d16"/><circle cx="46" cy="64" r="4" fill="#2b1d16"/><circle cx="80" cy="56" r="6" fill="#bfe3f2" stroke="#c98a22" stroke-width="2"/>';
P.cottonBoll='<path d="M50 94 V62" stroke="#5a8a3a" stroke-width="5" stroke-linecap="round"/><path d="M50 82 Q32 80 26 88 Q42 94 50 82Z" fill="#5fa84f"/><path d="M50 72 Q68 68 74 78 Q58 84 50 72Z" fill="#7bc65f"/><path d="M30 60 Q22 44 32 34 L38 56Z M70 60 Q78 44 68 34 L62 56Z M44 62 Q50 66 56 62 L60 46 H40Z" fill="#8a5a34" stroke="#5a3a22" stroke-width="2"/><g fill="#fff" stroke="#d7d2c6" stroke-width="1.6"><circle cx="38" cy="34" r="14"/><circle cx="62" cy="34" r="14"/><circle cx="50" cy="22" r="15"/><circle cx="50" cy="42" r="14"/><circle cx="30" cy="46" r="9"/><circle cx="70" cy="46" r="9"/></g><g fill="#6b4a2a"><circle cx="46" cy="40" r="1.8"/><circle cx="56" cy="30" r="1.8"/><circle cx="40" cy="28" r="1.8"/></g>';
P.miniGlobe='<path d="M20 92 H66" stroke="#6b4426" stroke-width="7" stroke-linecap="round"/><path d="M42 80 V92" stroke="#6b4426" stroke-width="6"/><path d="M14 56 A32 32 0 0 0 72 76" fill="none" stroke="#c9962a" stroke-width="5" stroke-linecap="round"/><g transform="rotate(20 46 48)"><circle cx="46" cy="48" r="28" fill="#4a9ed8" stroke="#2e6ea8" stroke-width="2.4"/><path d="M26 40 Q34 28 46 32 Q52 40 44 46 Q36 54 28 50Z M54 52 Q68 46 72 56 Q66 70 56 68Z" fill="#7bc65f"/><path d="M18 48 H74" stroke="#fff" stroke-width="1.6" opacity=".6"/><path d="M46 20 V76" stroke="#c9962a" stroke-width="3" opacity=".8"/></g><path d="M30 28 Q34 22 42 20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/><g><path d="M70 34 V14" stroke="#6b7480" stroke-width="2.4"/><circle cx="70" cy="12" r="6" fill="#e2574c"/></g>';
P.platePuzzle='<path d="M6 12 H44 V28 A7 7 0 1 1 44 42 V54 H6Z" fill="#5fa84f" stroke="#3f7d3a" stroke-width="3" stroke-linejoin="round"/><path d="M52 12 H94 V54 H52 V42 A7 7 0 1 0 52 28Z" fill="#f2b134" stroke="#c98a22" stroke-width="3" stroke-linejoin="round"/><path d="M6 62 H34 A7 7 0 1 1 48 62 H94 V92 H6Z" fill="#3f87c9" stroke="#2e6ea8" stroke-width="3" stroke-linejoin="round"/><path d="M48 14 L44 24 L49 32 L45 44 L50 52" fill="none" stroke="#e2574c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><g stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".9"><path d="M16 76 H30 M24 70 L30 76 L24 82 M84 76 H70 M76 70 L70 76 L76 82"/></g>';
P.sandSieve='<g transform="rotate(-14 50 34)"><circle cx="50" cy="34" r="29" fill="#efdcae" stroke="#8a5a34" stroke-width="7"/><g stroke="#b89868" stroke-width="1.6"><path d="M28 20 L72 48 M24 30 L66 58 M32 12 L76 40 M22 40 L56 62 M44 8 L78 30 M70 20 L34 54 M78 30 L44 62 M60 10 L24 44 M52 6 L20 34"/></g><rect x="44" y="62" width="12" height="22" rx="5" fill="#8a5a34"/></g><path d="M12 96 Q24 74 40 78 Q50 62 62 78 Q78 74 88 96Z" fill="#f2d28a" stroke="#c9a14f" stroke-width="2.4"/><g fill="#d9b86a"><circle cx="34" cy="70" r="1.8"/><circle cx="52" cy="72" r="1.8"/><circle cx="68" cy="68" r="1.8"/><circle cx="44" cy="62" r="1.6"/></g>';
P.fieldBook='<rect x="22" y="8" width="58" height="84" rx="5" fill="#2f6b4f" stroke="#1f4a36" stroke-width="3"/><rect x="28" y="16" width="46" height="26" rx="2" fill="#fff6dc"/><path d="M33 34 L42 22 L48 30 L55 20 L68 34Z" fill="#8fb4d0" stroke="#6f8aa0" stroke-width="1.4" stroke-linejoin="round"/><path d="M33 40 H68" stroke="#8a6a4a" stroke-width="1.8"/><rect x="62" y="6" width="7" height="86" fill="#2a2e36"/><g transform="rotate(8 70 54)"><rect x="68" y="30" width="6" height="50" fill="#e2574c" stroke="#a83a30" stroke-width="1.6"/><path d="M68 80 L71 87 L74 80Z" fill="#f3d9a8"/></g><circle cx="44" cy="68" r="9" fill="none" stroke="#e8c27a" stroke-width="2.6"/><path d="M44 61 L47 68 L44 75 L41 68Z" fill="#e8c27a"/>';
P.glacierRuler='<path d="M8 90 L8 46 L26 18 L58 12 L82 30 L82 90Z" fill="#bfe3f2" stroke="#7fb4cc" stroke-width="3" stroke-linejoin="round"/><path d="M26 18 L36 50 L8 46 M36 50 L58 12 M36 50 L82 48 M36 50 L30 90" fill="none" stroke="#e8f6fb" stroke-width="2.4"/><path d="M36 50 L58 12 L82 30 L82 48Z" fill="#d8f0f8"/><path d="M14 76 L24 60" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><rect x="72" y="8" width="22" height="86" rx="2" fill="#f2862a" stroke="#b85a14" stroke-width="2.4"/><g stroke="#2b1d16" stroke-width="2.2" stroke-linecap="round"><path d="M72 18 H84 M72 28 H80 M72 38 H84 M72 48 H80 M72 58 H84 M72 68 H80 M72 78 H84"/></g>';
P.solarTorch='<g transform="rotate(-18 50 56)"><rect x="12" y="44" width="52" height="26" rx="5" fill="#f2862a" stroke="#b85a14" stroke-width="3"/><rect x="64" y="38" width="16" height="38" rx="4" fill="#6b7480" stroke="#4a5560" stroke-width="2.4"/><rect x="68" y="42" width="8" height="30" rx="2" fill="#fff3b0"/><rect x="18" y="28" width="40" height="18" rx="3" fill="#1d3557" stroke="#0f2238" stroke-width="2.4"/><g stroke="#4a7ab8" stroke-width="1.6"><path d="M28 28 V46 M38 28 V46 M48 28 V46 M18 37 H58"/></g><circle cx="26" cy="57" r="6" fill="#ffd166"/><g stroke="#ffd166" stroke-width="1.8" stroke-linecap="round"><path d="M26 47 v2 M16 57 h2 M34 57 h2"/></g></g><g stroke="#ffd166" stroke-width="4" stroke-linecap="round"><path d="M88 46 L98 40 M90 58 H100 M88 70 L98 76"/></g>';

/* ---------- extras ---------- */
P.rainGauge='<path d="M22 24 H78 L62 44 H38Z" fill="#c9d2da" stroke="#8a95a0" stroke-width="3" stroke-linejoin="round"/><rect x="38" y="44" width="24" height="46" rx="3" fill="#e4f3fb" opacity=".9" stroke="#8fb8d0" stroke-width="3"/><rect x="40" y="66" width="20" height="22" fill="#3f87c9" opacity=".8"/><g stroke="#4a5560" stroke-width="2" stroke-linecap="round"><path d="M38 52 h8 M38 60 h5 M38 68 h8 M38 76 h5 M38 84 h8"/></g><rect x="30" y="88" width="40" height="8" rx="3" fill="#6b7480"/><g fill="#3f87c9"><path d="M18 8 q-3 6 0 8 q3 -2 0 -8Z M50 4 q-3 6 0 8 q3 -2 0 -8Z M82 8 q-3 6 0 8 q3 -2 0 -8Z"/></g>';
P.thermometer='<rect x="34" y="4" width="32" height="92" rx="6" fill="#c98a5a" stroke="#8a5530" stroke-width="3"/><rect x="42" y="12" width="12" height="56" rx="6" fill="#fff6dc" stroke="#b89868" stroke-width="2"/><circle cx="48" cy="76" r="12" fill="#e2574c" stroke="#b89868" stroke-width="2.4"/><rect x="45" y="30" width="6" height="46" rx="3" fill="#e2574c"/><g stroke="#3a2418" stroke-width="2.2" stroke-linecap="round"><path d="M58 18 h6 M58 28 h4 M58 38 h6 M58 48 h4 M58 58 h6"/></g><circle cx="50" cy="9" r="0" fill="#fff"/>';
P.umbrella='<path d="M8 50 Q10 14 50 12 Q90 14 92 50 Q82 42 71 50 Q61 42 50 50 Q39 42 29 50 Q18 42 8 50Z" fill="#7b2cbf" stroke="#4a1a7a" stroke-width="3" stroke-linejoin="round"/><path d="M50 12 L29 50 M50 12 L71 50 M50 12 V50" stroke="#4a1a7a" stroke-width="2"/><path d="M50 12 Q28 18 29 50 Q40 40 50 50Z" fill="#ffd166"/><path d="M50 12 Q72 18 71 50 Q60 40 50 50Z" fill="#ffd166"/><path d="M50 50 V82 Q50 92 41 92 Q34 92 34 84" fill="none" stroke="#3a2418" stroke-width="5" stroke-linecap="round"/><path d="M50 4 V12" stroke="#4a1a7a" stroke-width="3" stroke-linecap="round"/><g fill="#3f87c9"><path d="M14 66 q-3 6 0 8 q3 -2 0 -8Z M84 70 q-3 6 0 8 q3 -2 0 -8Z M68 80 q-3 6 0 8 q3 -2 0 -8Z"/></g>';
P.bottleCaps='<g stroke-linejoin="round"><circle cx="34" cy="62" r="24" fill="#3f87c9" stroke="#2e6ea8" stroke-width="5" stroke-dasharray="4 3"/><circle cx="34" cy="62" r="17" fill="none" stroke="#e4f3fb" stroke-width="2"/><circle cx="62" cy="40" r="24" fill="#e2574c" stroke="#a83a30" stroke-width="5" stroke-dasharray="4 3"/><circle cx="62" cy="40" r="17" fill="none" stroke="#fff6dc" stroke-width="2"/><circle cx="66" cy="76" r="20" fill="#f2b134" stroke="#c98a22" stroke-width="5" stroke-dasharray="4 3"/><circle cx="66" cy="76" r="13" fill="none" stroke="#fff6dc" stroke-width="2"/></g><circle cx="26" cy="54" r="4" fill="#fff" opacity=".5"/>';
P.saltLamp='<path d="M30 92 H70 L66 84 H34Z" fill="#8a5a34" stroke="#6b4426" stroke-width="2.4" stroke-linejoin="round"/><circle cx="50" cy="52" r="42" fill="#ffb27a" opacity=".22"/><path d="M26 82 L22 56 L30 34 L42 16 L58 14 L70 30 L78 52 L74 82Z" fill="#f08a5a" stroke="#c9602e" stroke-width="3" stroke-linejoin="round"/><path d="M42 16 L46 44 L30 34 M46 44 L58 14 M46 44 L70 30 M46 44 L40 82 M46 44 L78 52" fill="none" stroke="#ffd0a8" stroke-width="2" opacity=".8"/><path d="M34 70 L40 46 L52 62Z" fill="#ffd8b4" opacity=".6"/><g stroke="#ffd166" stroke-width="3" stroke-linecap="round"><path d="M10 40 l6 4 M90 40 l-6 4 M50 2 V8"/></g><path d="M70 90 Q86 90 88 98" fill="none" stroke="#3a2418" stroke-width="3" stroke-linecap="round"/>';
P.seedling='<path d="M26 62 H74 L68 92 H32Z" fill="#c9683c" stroke="#8a4524" stroke-width="3" stroke-linejoin="round"/><rect x="22" y="56" width="56" height="10" rx="3" fill="#d9784a" stroke="#8a4524" stroke-width="3"/><path d="M28 56 Q50 48 72 56" fill="#6b4426"/><path d="M50 56 Q50 36 50 26" fill="none" stroke="#4f8f45" stroke-width="5" stroke-linecap="round"/><path d="M50 36 Q28 36 22 18 Q44 16 50 36Z" fill="#7bc65f" stroke="#4f8f45" stroke-width="2"/><path d="M50 30 Q70 28 78 10 Q54 8 50 30Z" fill="#5fa84f" stroke="#3f7d3a" stroke-width="2"/><g fill="#3f87c9"><path d="M84 40 q-3 6 0 8 q3 -2 0 -8Z"/></g>';
P.trainTicket='<path d="M6 34 H88 L94 40 V76 H6Z" fill="#fff6dc" stroke="#c9b98a" stroke-width="3" stroke-linejoin="round"/><rect x="6" y="34" width="12" height="42" fill="#3f87c9"/><rect x="26" y="44" width="40" height="14" rx="3" fill="#2a2e36"/><rect x="26" y="44" width="12" height="14" rx="3" fill="#e2574c"/><g fill="#e4f3fb"><rect x="42" y="47" width="6" height="5"/><rect x="51" y="47" width="6" height="5"/></g><circle cx="34" cy="62" r="3" fill="#2b1d16"/><circle cx="58" cy="62" r="3" fill="#2b1d16"/><path d="M24 66 H70" stroke="#8a6a4a" stroke-width="2.4"/><path d="M74 46 V68" stroke="#c9b98a" stroke-width="2.4" stroke-dasharray="3 3"/><circle cx="84" cy="56" r="5" fill="#fff" stroke="#c9b98a" stroke-width="2"/>';

Object.keys(P).forEach(function(k){ART.props[k]=P[k];});
})();
