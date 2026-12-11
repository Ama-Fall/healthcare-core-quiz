'use strict';
/* Original schematic diagrams for the Healthcare Core Facts quiz,
   drawn as inline SVG in the site's "night shift on the ward" style:
   deep plum and aubergine, blush rose, periwinkle, soft mint and
   peach, warm lamp glow and faint chart lines. No copied textbook,
   stock or other-site images; every shape here is drawn in code.

   Leak rule: every diagram has a blank version, svg(false), for use
   before a question is answered and on a flashcard front. Blank
   versions contain no <text> at all and drop the answer-bearing
   details: numbers, arrows, needles, coloured zones and segment
   boundaries, oxygen colours, fill levels, wall thickness and
   highlights. What remains is the neutral scene (the body, the
   heart, the cuff, the chain) so the picture sets the topic without
   giving the answer away. The labelled version, svg(true), appears
   only after answering, on a flashcard back and in Study.

   Values are the site's own adult study ranges, copied from
   ~/workspace/your_files/healthcare-core-facts.md and data.js
   (checked Dec 11, 2026). They are study ranges, not clinical
   orders; reference ranges vary by lab, age, sex, pregnancy,
   altitude, medicines and the person. Captions say so where it
   matters most. */
(function (root) {
  var C = { bg:'#180b24', panel:'#211130', card:'#2c1a40', card2:'#37214e',
    card3:'#442a5e', ink:'#fdf2f6', muted:'#d8c3de', line:'#5a3a6e',
    rose:'#ff9eb5', roseDeep:'#ff7d9c', peri:'#a9b8ff', mint:'#9fe8c9',
    peach:'#ffc4a3', dark:'#2a1030', skin:'#b97a5a', skin2:'#96603f',
    blood:'#e85d7d', vein:'#7d8fe8', cream:'#fdf2f6' };
  var FONT = 'ui-rounded, "SF Pro Rounded", "Avenir Next", "Segoe UI", system-ui, sans-serif';

  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function T(x,y,s,o){ o=o||{};
    return '<text x="'+x+'" y="'+y+'" font-size="'+(o.size||14)+'" fill="'+(o.fill||C.ink)+
      '" text-anchor="'+(o.anchor||'middle')+'" font-weight="'+(o.weight||700)+
      '" font-family=\''+FONT+'\'>'+esc(s)+'</text>'; }
  function ln(x1,y1,x2,y2,stroke,w,dash){ return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+
    '" stroke="'+stroke+'" stroke-width="'+(w||2)+'" stroke-linecap="round"'+
    (dash?' stroke-dasharray="'+dash+'"':'')+'/>'; }
  function circ(x,y,r,fill,stroke,w,op){ return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+
    (fill||'none')+'" stroke="'+(stroke||'none')+'" stroke-width="'+(w||0)+'"'+
    (op!=null?' opacity="'+op+'"':'')+'/>'; }
  function ell(x,y,rx,ry,fill,stroke,w){ return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+
    '" fill="'+(fill||'none')+'" stroke="'+(stroke||'none')+'" stroke-width="'+(w||0)+'"/>'; }
  function rect(x,y,w,h,r,fill,stroke,sw){ return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+
    '" rx="'+(r||0)+'" fill="'+(fill||'none')+'" stroke="'+(stroke||'none')+
    '" stroke-width="'+(sw||0)+'"/>'; }
  function P(d,stroke,w,fill,extra){ return '<path d="'+d+'" stroke="'+(stroke||'none')+
    '" stroke-width="'+(w||2)+'" fill="'+(fill||'none')+
    '" stroke-linecap="round" stroke-linejoin="round" '+(extra||'')+'/>'; }
  function poly(p,fill){ return '<polygon points="'+p+'" fill="'+fill+'"/>'; }
  function G(x,y,s,inner,flip){ return '<g transform="translate('+x+' '+y+') scale('+
    ((flip?-1:1)*s)+' '+s+')">'+inner+'</g>'; }
  function arrow(x1,y1,x2,y2,color,w){ var a=Math.atan2(y2-y1,x2-x1), L=10;
    return ln(x1,y1,x2,y2,color,w||3)+poly(x2+','+y2+' '+
      (x2-L*Math.cos(a-.46)).toFixed(1)+','+(y2-L*Math.sin(a-.46)).toFixed(1)+' '+
      (x2-L*Math.cos(a+.46)).toFixed(1)+','+(y2-L*Math.sin(a+.46)).toFixed(1),color); }
  /* Small filled label pill, width estimated from the string. */
  function pill(cx,cy,s,fill,ink,size){ size=size||13;
    var w=s.length*size*0.60+20;
    return rect(cx-w/2,cy-13,w,26,13,fill,'none',0)+
      T(cx,cy+5,s,{size:size,fill:ink||C.dark,weight:850}); }
  function card(x,y,w,h,accent){ return rect(x,y,w,h,18,C.card,C.line,1.5)+
    (accent?rect(x,y+14,6,h-28,3,accent,'none',0):''); }
  /* Night-ward backdrop: plum, lamp glow top right, chart lines. */
  function open(){ var s='<svg viewBox="0 0 520 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+
      rect(0,0,520,360,18,C.bg,C.line,1.5)+
      circ(472,6,120,C.peach,'none',0,0.10)+circ(472,6,66,C.peach,'none',0,0.10)+
      circ(18,352,104,C.rose,'none',0,0.07)+circ(520,330,80,C.peri,'none',0,0.07), y;
    for(y=36;y<360;y+=36) s+=ln(8,y,512,y,'rgba(255,158,181,.06)',1);
    return s; }
  function close(s){ return s+'</svg>'; }
  function dots(list,r,fill,op){ var s='',i;
    for(i=0;i<list.length;i++) s+=circ(list[i][0],list[i][1],r,fill,'none',0,op); return s; }

  /* ---- small original organ and object shapes (centred on 0,0) ---- */
  function heartI(fill){ return P('M0 30 C-36 8 -40 -12 -25 -25 C-13 -35 0 -27 0 -16 '+
    'C0 -27 13 -35 25 -25 C40 -12 36 8 0 30 Z','none',0,fill)+
    P('M-22 -18 C-16 -24 -8 -24 -4 -19','rgba(255,255,255,.55)',4,'none'); }
  function lungsI(fill,lineC){ return P('M0 -34 L0 -14',lineC||C.muted,6,'none')+
    P('M0 -16 C-8 -10 -13 -6 -18 0 M0 -16 C8 -10 13 -6 18 0',lineC||C.muted,4,'none')+
    P('M-7 -12 C-26 -18 -38 -6 -38 12 C-38 28 -30 34 -18 33 C-9 32 -6 26 -6 14 C-6 2 -6 -6 -7 -12 Z','none',0,fill)+
    P('M7 -12 C26 -18 38 -6 38 12 C38 28 30 34 18 33 C9 32 6 26 6 14 C6 2 6 -6 7 -12 Z','none',0,fill); }
  function brainI(fill,lineC){ var s='',b=[[-24,-6,15],[-10,-18,16],[8,-20,15],[24,-8,14],
      [-18,10,14],[2,12,15],[20,9,13]],i;
    for(i=0;i<b.length;i++) s+=circ(b[i][0],b[i][1],b[i][2],fill,'none',0);
    return s+P('M0 -30 C-4 -14 4 -4 0 8 C-3 16 2 20 0 26',lineC||C.bg,3,'none')+
      P('M-28 -12 C-20 -16 -16 -8 -22 -3 M26 -14 C19 -18 14 -10 20 -5 M-24 14 C-17 10 -12 16 -18 20 M24 13 C17 9 12 15 18 19',
        lineC||C.bg,3,'none'); }
  function kidneyI(fill,inner){ return P('M14 -34 C-12 -40 -32 -18 -32 2 C-32 24 -14 40 8 38 '+
      'C24 36 30 24 24 12 C19 2 10 2 10 -6 C10 -14 20 -14 24 -22 C28 -30 22 -32 14 -34 Z','none',0,fill)+
    P('M2 -18 C-8 -14 -12 -4 -10 4 C-8 14 -1 20 6 19 C12 18 13 11 9 6 C5 1 0 1 0 -5 C0 -11 6 -12 8 -16 C9 -19 6 -20 2 -18 Z',
      'none',0,inner||C.card2); }
  function dropI(fill){ return P('M0 -32 C10 -14 22 -2 22 12 C22 27 12 36 0 36 C-12 36 -22 27 -22 12 '+
    'C-22 -2 -10 -14 0 -32 Z','none',0,fill)+
    P('M-9 6 C-11 14 -8 22 -2 25','rgba(255,255,255,.6)',4,'none'); }
  function boneI(fill){ return '<g transform="rotate(-38)">'+rect(-8,-30,16,60,8,fill,'none',0)+
    circ(-10,-32,10,fill)+circ(10,-32,10,fill)+circ(-10,32,10,fill)+circ(10,32,10,fill)+'</g>'; }
  function liverI(fill){ return P('M-38 -14 C-38 -28 -14 -32 8 -28 C28 -24 40 -16 38 -6 '+
      'C36 4 18 6 4 10 C-8 14 -14 26 -26 24 C-38 22 -38 2 -38 -14 Z','none',0,fill)+
    P('M-2 -28 C0 -14 -2 0 4 10',C.bg,3,'none')+ell(12,16,7,10,C.mint); }
  function stomachI(fill){ return P('M-6 -34 C-6 -22 -20 -20 -24 -8 C-29 8 -18 30 2 32 '+
    'C20 34 30 22 26 10 C23 1 14 2 10 -4 C6 -10 12 -16 10 -24 L8 -34 Z','none',0,fill); }
  function shieldI(fill,mark){ return P('M0 -34 L28 -24 C28 6 20 24 0 36 C-20 24 -28 6 -28 -24 Z','none',0,fill)+
    P('M0 -14 L0 14 M-14 0 L14 0',mark||C.bg,7,'none'); }
  function thermoI(fill,bulb){ return rect(-8,-38,16,62,8,C.cream,C.line,2)+
    rect(-3.5,-6,7,32,3.5,fill,'none',0)+circ(0,30,13,bulb||fill,C.line,2)+
    ln(12,-30,19,-30,C.muted,2.5)+ln(12,-16,19,-16,C.muted,2.5)+ln(12,-2,19,-2,C.muted,2.5); }
  function personI(fill){ return circ(0,-62,15,C.skin)+
    P('M-15 -70 C-14 -84 14 -84 15 -70 C8 -76 -8 -76 -15 -70 Z','none',0,'#241332')+
    P('M-19 -44 C-8 -50 8 -50 19 -44 L24 6 C24 12 16 13 14 7 L12 -6 L13 62 C13 70 3 70 2 62 L0 12 '+
      'L-2 62 C-3 70 -13 70 -13 62 L-12 -6 L-14 7 C-16 13 -24 12 -24 6 Z','none',0,fill); }
  function ecg(x,y,w,color,amp){ amp=amp||22; var u=w/100;
    return P('M'+x+' '+y+' L'+(x+18*u)+' '+y+' L'+(x+24*u)+' '+(y-amp*0.35)+' L'+(x+30*u)+' '+y+
      ' L'+(x+38*u)+' '+(y+6)+' L'+(x+46*u)+' '+(y-amp)+' L'+(x+54*u)+' '+(y+9)+
      ' L'+(x+60*u)+' '+y+' L'+(x+72*u)+' '+(y-amp*0.45)+' L'+(x+82*u)+' '+y+' L'+(x+w)+' '+y,
      color,3,'none'); }
  function wave(x,y,w,color,amp){ amp=amp||12;
    return P('M'+x+' '+y+' C'+(x+w*0.15)+' '+(y-amp)+' '+(x+w*0.35)+' '+(y-amp)+' '+(x+w*0.5)+' '+y+
      ' C'+(x+w*0.65)+' '+(y+amp)+' '+(x+w*0.85)+' '+(y+amp)+' '+(x+w)+' '+y,color,3,'none'); }
  function tubeI(cap,liquid){ return rect(-13,-18,26,58,12,'rgba(253,242,246,.88)',C.line,2)+
    rect(-9,6,18,30,8,liquid,'none',0)+rect(-15,-38,30,22,6,cap,'none',0)+
    ln(-5,-12,-5,30,'rgba(255,255,255,.65)',3); }
  function pillI(a,b){ return '<g transform="rotate(-32)">'+rect(-34,-13,68,26,13,a,'none',0)+
    P('M0 -13 L34 -13 C41 -13 41 13 34 13 L0 13 Z','none',0,b)+ln(0,-13,0,13,C.bg,2.5)+'</g>'; }
  function jugI(fill){ return P('M-12 -38 L12 -38 L12 -26 C24 -18 28 -6 28 8 L28 30 C28 38 20 40 12 40 '+
      'L-12 40 C-20 40 -28 38 -28 30 L-28 8 C-28 -6 -24 -18 -12 -26 Z','rgba(253,242,246,.85)',2.5,'rgba(253,242,246,.16)')+
    P('M-24 2 C-10 -4 10 8 24 2 L24 30 C24 36 18 37 10 37 L-10 37 C-18 37 -24 36 -24 30 Z','none',0,fill)+
    rect(-14,-46,28,9,4,C.rose,'none',0); }
  function scaleI(face){ return rect(-38,6,76,30,10,C.card3,C.line,2)+
    circ(0,-8,26,face||C.cream,C.line,2.5)+
    dots([[-17,-18],[0,-26],[17,-18],[-20,-2],[20,-2]],2.4,C.muted)+circ(0,-8,4,C.dark); }

  var diagrams = {};

  /* ---------------- vitals dashboard ---------------- */
  diagrams.vitals = {
    title:'Vital signs at a glance',
    alt:'Four monitor cards: resting heart rate 60 to 100 a minute, breathing 12 to 18 a minute (some sources teach 12 to 20), temperature about 98.6 degrees Fahrenheit with fever at 100.4 or higher, and oxygen saturation 95 to 100 percent.',
    blankAlt:'Unlabelled monitor cards with a heart, lungs, thermometer and oxygen drop.',
    caption:'Usual resting adult ranges. Athletes can run lower, oximeters can read a few points off, and a trend plus symptoms often matter more than one number.',
    svg:function(L){
      var s=open(), cells=[
        {x:22,y:22,a:C.rose, icon:G(74,76,0.95,heartI(C.rose)), trace:ecg(44,150,184,C.rose,16),
         name:'Heart rate', val:'60–100 / min', note:'resting adult'},
        {x:270,y:22,a:C.peri, icon:G(322,76,0.95,lungsI(C.peri)), trace:wave(292,148,184,C.peri,10),
         name:'Breathing', val:'12–18 / min', note:'some teach 12–20'},
        {x:22,y:188,a:C.peach, icon:G(74,242,0.9,thermoI(C.roseDeep)), trace:wave(44,314,184,C.peach,7),
         name:'Temperature', val:'~98.6°F · 37°C', note:'fever ≥ 100.4°F'},
        {x:270,y:188,a:C.mint, icon:G(322,242,0.95,dropI(C.mint)), trace:ecg(292,316,184,C.mint,13),
         name:'Oxygen (SpO₂)', val:'95–100%', note:'healthy, sea level'}], i, c;
      for(i=0;i<cells.length;i++){ c=cells[i];
        s+=card(c.x,c.y,228,150,c.a)+c.icon+c.trace;
        if(L) s+=T(c.x+96,c.y+42,c.name,{size:15,fill:c.a,anchor:'start',weight:850})+
          T(c.x+96,c.y+72,c.val,{size:18,anchor:'start',weight:900})+
          T(c.x+96,c.y+96,c.note,{size:13,fill:C.muted,anchor:'start',weight:650});
        else s+=dots([[c.x+104,c.y+58],[c.x+146,c.y+58],[c.x+170,c.y+58]],4,C.line);
      }
      return close(s);
    }
  };

  /* ---------------- blood pressure categories ---------------- */
  diagrams.bp = {
    title:'Blood pressure categories',
    alt:'An arm cuff beside the adult categories: normal under 120 over 80, elevated 120 to 129 and under 80, stage 1 hypertension 130 to 139 or 80 to 89, stage 2 at 140 or 90 or higher, and severe above 180 and or 120.',
    blankAlt:'Unlabelled blood pressure cuff on an arm with a plain gauge and empty rows.',
    caption:'Adult categories in millimeters of mercury (mm Hg). Severe readings need prompt clinical attention, especially with chest pain, weakness or vision change; symptoms matter alongside the number.',
    svg:function(L){
      var s=open();
      /* arm, cuff and gauge */
      s+=circ(96,64,40,C.cream,C.line,3)+
        dots([[66,44],[82,34],[110,34],[126,44],[62,66],[130,66]],2.6,C.muted)+
        P('M112 96 C140 130 138 158 122 182',C.muted,3.5,'none')+
        rect(68,112,56,150,28,C.skin,'none',0)+
        rect(68,112,56,34,16,C.peri,'none',0)+
        ell(96,268,22,16,C.skin)+
        rect(56,158,80,82,14,C.rose,'none',0)+rect(56,158,80,82,14,'none','#c95f7c',2)+
        ln(56,185,136,185,'rgba(42,16,48,.35)',3)+ln(56,213,136,213,'rgba(42,16,48,.35)',3)+
        rect(118,182,26,34,6,C.dark,'none',0);
      if(L) s+=ln(96,64,118,42,C.roseDeep,4)+circ(96,64,5,C.dark)+
        T(96,308,'systolic = squeeze',{size:13,fill:C.ink,weight:800})+
        T(96,328,'diastolic = relax',{size:13,fill:C.muted,weight:700});
      else s+=circ(96,64,5,C.dark);
      var rows=[
        ['Normal','under 120 / 80',C.mint],
        ['Elevated','120–129 and under 80',C.peach],
        ['Stage 1 hypertension','130–139 or 80–89',C.rose],
        ['Stage 2 hypertension','140+ or 90+',C.roseDeep],
        ['Severe — act promptly','above 180 and/or 120','#ff5f7a']], i, y;
      for(i=0;i<rows.length;i++){ y=22+i*66;
        s+=card(176,y,322,58,L?rows[i][2]:C.line);
        if(L) s+=T(198,y+26,rows[i][0],{size:16,anchor:'start',weight:900})+
          T(198,y+48,rows[i][1],{size:14,fill:rows[i][2],anchor:'start',weight:800});
        else s+=dots([[300,y+29],[324,y+29],[348,y+29]],4,C.line);
      }
      return close(s);
    }
  };

  /* ---------------- BMI scale ---------------- */
  diagrams.bmi = {
    title:'Body mass index scale',
    alt:'A person on a scale above the adult body mass index bar: under 18.5 underweight, 18.5 to under 25 healthy weight, 25 to under 30 overweight, 30 or higher obesity.',
    blankAlt:'Unlabelled person standing by a scale above a plain neutral bar.',
    caption:'Body mass index (BMI) is weight in kilograms divided by height in meters squared. It is a screening tool, not a body-fat measurement; a very muscular person can score high without excess fat.',
    svg:function(L){
      var s=open();
      s+=circ(150,116,92,C.card,'none',0)+circ(150,116,92,'none',C.line,1.5)+
        G(138,112,1.05,personI(C.peri))+
        ln(198,34,198,196,C.muted,3);
      var i; for(i=0;i<=8;i++) s+=ln(198,34+i*20.25,198+(i%2?8:13),34+i*20.25,C.muted,2.5);
      s+=rect(92,196,96,16,8,C.card3,C.line,2)+circ(140,204,5,C.rose);
      if(L) s+=card(272,40,216,132,C.peach)+
        T(380,78,'BMI = kg ÷ m²',{size:21,weight:900})+
        T(380,108,'weight for height',{size:14,fill:C.muted,weight:700})+
        pill(380,140,'screening, not body fat',C.peach,C.dark,13);
      else s+=G(380,106,1.15,scaleI());
      /* bar: 14 to 40 mapped onto x 40..480, labelled version only */
      if(!L){ s+=rect(40,252,440,34,17,C.card2,C.line,2)+
        dots([[236,269],[260,269],[284,269]],4,C.line); }
      else{
        var x=function(v){ return 40+(v-14)/26*440; };
        s+=rect(40,252,x(18.5)-40,34,0,C.peri,'none',0)+
          rect(x(18.5),252,x(25)-x(18.5),34,0,C.mint,'none',0)+
          rect(x(25),252,x(30)-x(25),34,0,C.peach,'none',0)+
          rect(x(30),252,480-x(30),34,0,C.roseDeep,'none',0)+
          rect(40,252,440,34,17,'none',C.line,2);
        [[18.5,'18.5'],[25,'25'],[30,'30']].forEach(function(t){
          s+=ln(x(t[0]),242,x(t[0]),296,C.ink,2.5)+T(x(t[0]),234,t[1],{size:15,weight:900}); });
        s+=T(78,316,'Underweight',{size:13,fill:C.peri,weight:850})+
          T(172,316,'Healthy',{size:13,fill:C.mint,weight:850})+
          T(268,316,'Overweight',{size:13,fill:C.peach,weight:850})+
          T(396,316,'Obesity (30+)',{size:13,fill:C.rose,weight:850})+
          T(260,342,'adult categories',{size:13,fill:C.muted,weight:650});
      }
      return close(s);
    }
  };

  /* ---------------- organ systems map ---------------- */
  diagrams.systems = {
    title:'The organ systems',
    alt:'Eleven cards, one per organ system, each with its one-line job, from cardiovascular moving blood to reproductive making gametes and hormones.',
    blankAlt:'Unlabelled grid of organ system icons.',
    caption:'One line each: systems overlap constantly, which is why one failing organ so often shows up in another system first.',
    svg:function(L){
      var s=open();
      var items=[
        [heartI(C.rose),'Cardiovascular','moves blood'],
        [lungsI(C.peri),'Respiratory','O₂ in, CO₂ out'],
        [brainI(C.rose,C.bg),'Nervous','fast signals'],
        [dots([[-18,-14],[14,-20],[0,2],[-20,16],[20,14]],9,C.peach),'Endocrine','hormones'],
        [stomachI(C.peach),'Digestive','absorbs nutrients'],
        [kidneyI(C.roseDeep,C.card2),'Urinary','filters, makes urine'],
        [boneI(C.cream),'Skeletal','support, marrow'],
        [P('M-30 26 C-34 -2 -18 -26 4 -30 C24 -33 34 -18 30 -2 C26 12 10 14 2 22 C-6 30 -26 36 -30 26 Z','none',0,C.roseDeep)+
         P('M-18 18 C-10 2 2 -12 20 -16',C.bg,3,'none'),'Muscular','movement, heat'],
        [rect(-32,-24,64,13,6,C.peach,'none',0)+rect(-32,-7,64,13,6,C.rose,'none',0)+
         rect(-32,10,64,13,6,C.card3,'none',0),'Integumentary','skin barrier'],
        [shieldI(C.mint),'Lymphatic + immune','fluid + defense'],
        [circ(-14,0,17,C.peri)+circ(16,-4,13,C.rose)+circ(12,16,8,C.peach),'Reproductive','gametes, hormones'],
        [personI(C.mint),'11 systems','one body']];
      var i,x,y;
      for(i=0;i<12;i++){ x=16+(i%3)*166; y=12+Math.floor(i/3)*87;
        s+=card(x,y,156,80,[C.rose,C.peri,C.mint,C.peach][i%4])+
          G(x+78,y+(L?24:40),i===11?0.34:0.52,items[i][0]);
        if(L) s+=T(x+78,y+58,items[i][1],{size:13.5,weight:900})+
          T(x+78,y+75,items[i][2],{size:13,fill:C.muted,weight:650});
      }
      return close(s);
    }
  };

  /* ---------------- heart blood flow ---------------- */
  diagrams.heartflow = {
    title:'Blood flow through the heart',
    alt:'Four-chamber heart: body blood enters the right atrium, passes the tricuspid valve to the right ventricle and out the pulmonary valve to the lungs; it returns to the left atrium, through the mitral valve to the thick-walled left ventricle and out the aortic valve to the body.',
    blankAlt:'Unlabelled four-chamber heart with plain vessels and no arrows.',
    caption:'Right side to the lungs, left side to the body. Pulmonary arteries and veins are the oxygen exception: arteries carry blood away from the heart, veins bring it back.',
    svg:function(L){
      var s=open();
      var deoxy=L?'#46507f':C.card2, oxy=L?'#7a3a55':C.card2,
          vIn=L?C.vein:C.card3, vOut=L?C.blood:C.card3;
      /* vessels */
      s+=P('M202 34 L202 108',vIn,19,'none')+                     /* vena cava */
        P('M238 104 C238 66 214 58 196 44 M238 78 C258 60 282 58 298 46',vIn,14,'none')+ /* pulmonary a. */
        P('M306 108 C306 78 322 64 340 52',vOut,12,'none')+       /* pulmonary veins */
        P('M286 104 C286 52 306 34 330 36 C356 38 362 62 360 104',vOut,17,'none'); /* aorta */
      /* chambers, clipped to the heart outline */
      s+='<defs><clipPath id="hf-heart"><path d="M176 118 C176 94 212 86 260 93 C308 86 344 94 344 120 '+
        'C344 192 324 246 274 282 C262 290 250 288 236 278 C198 246 176 188 176 118 Z"/></clipPath></defs>'+
        '<g clip-path="url(#hf-heart)">'+
        rect(170,84,90,86,0,deoxy,'none',0)+rect(260,84,90,86,0,oxy,'none',0)+
        rect(170,170,90,126,0,L?'#3c4472':C.card,'none',0)+
        rect(260,170,90,126,0,L?'#6b3249':C.card,'none',0)+
        (L?P('M340 150 C342 214 322 262 276 290',C.rose,13,'none'):'')+
        '</g>'+
        P('M176 118 C176 94 212 86 260 93 C308 86 344 94 344 120 C344 192 324 246 274 282 '+
          'C262 290 250 288 236 278 C198 246 176 188 176 118 Z',C.rose,3,'none')+
        ln(260,93,260,284,C.line,3)+P('M178 170 C220 160 300 160 342 170',C.line,3,'none');
      /* valve flaps */
      s+=P('M198 166 L218 184 L238 166',C.cream,3.5,'none')+
         P('M284 166 L302 184 L322 166',C.cream,3.5,'none')+
         P('M228 88 L238 100 L248 88',C.cream,3,'none')+
         P('M276 88 L286 100 L296 88',C.cream,3,'none');
      if(L){
        s+=arrow(202,48,202,84,C.peri,3.5)+arrow(230,84,212,58,C.peri,3.5)+
          arrow(326,62,310,88,C.rose,3.5)+arrow(286,92,286,58,C.rose,3.5)+
          arrow(192,140,192,198,C.peri,3)+arrow(330,140,330,198,C.rose,3)+
          T(218,126,'Right',{size:13.5,weight:900})+T(218,143,'atrium',{size:13.5,weight:900})+
          T(303,126,'Left',{size:13.5,weight:900})+T(303,143,'atrium',{size:13.5,weight:900})+
          T(214,224,'Right',{size:13.5,weight:900})+T(214,241,'ventricle',{size:13.5,weight:900})+
          T(300,224,'Left',{size:13.5,weight:900})+T(300,241,'ventricle',{size:13.5,weight:900})+
          ln(192,44,150,44,C.line,2)+T(146,40,'Vena cava',{size:13.5,anchor:'end',fill:C.peri,weight:850})+
          T(146,58,'from body',{size:13,anchor:'end',fill:C.muted,weight:650})+
          ln(210,66,150,86,C.line,2)+T(146,84,'Pulmonary arteries',{size:13.5,anchor:'end',fill:C.peri,weight:850})+
          T(146,102,'to lungs',{size:13,anchor:'end',fill:C.muted,weight:650})+
          T(146,120,'pulmonary valve',{size:13,anchor:'end',fill:C.muted,weight:650})+
          ln(196,174,150,176,C.line,2)+T(146,180,'Tricuspid valve',{size:13.5,anchor:'end',weight:850})+
          ln(360,70,382,52,C.line,2)+T(386,48,'Aorta to body',{size:13.5,anchor:'start',fill:C.rose,weight:850})+
          T(386,66,'aortic valve',{size:13,anchor:'start',fill:C.muted,weight:650})+
          ln(330,60,382,96,C.line,2)+T(386,96,'Pulmonary veins',{size:13.5,anchor:'start',fill:C.rose,weight:850})+
          T(386,114,'from lungs',{size:13,anchor:'start',fill:C.muted,weight:650})+
          ln(324,174,382,176,C.line,2)+T(386,180,'Mitral valve',{size:13.5,anchor:'start',weight:850})+
          ln(338,232,382,238,C.line,2)+T(386,234,'Thickest wall',{size:13.5,anchor:'start',fill:C.rose,weight:850})+
          T(386,252,'pumps to body',{size:13,anchor:'start',fill:C.muted,weight:650})+
          card(66,306,388,44,C.rose)+
          T(260,325,'Right: body → atrium → ventricle → lungs',{size:13.5,fill:C.peri,weight:800})+
          T(260,343,'Left: lungs → atrium → ventricle → body',{size:13.5,fill:C.rose,weight:800});
      }
      return close(s);
    }
  };

  /* ---------------- alveoli gas exchange ---------------- */
  diagrams.alveoli = {
    title:'Gas exchange in the alveoli',
    alt:'Airway ending in a cluster of alveoli wrapped in capillaries: oxygen moves from the air sac into the blood and carbon dioxide moves out of the blood into the air.',
    blankAlt:'Unlabelled airway, air sacs and a plain capillary net with no arrows.',
    caption:'Exchange happens across the thin alveolar and capillary walls. Anything that thickens that wall or fills the sac, like fluid, makes oxygen cross more slowly.',
    svg:function(L){
      var s=open();
      /* airway */
      s+=P('M58 30 C96 66 128 92 168 116',C.peach,26,'none')+
        P('M58 30 C96 66 128 92 168 116','#8a5a44',3,'none')+
        P('M150 104 C176 96 196 96 214 104 M160 118 C150 140 148 158 152 178 M172 122 C192 132 204 148 210 168',
          C.peach,13,'none');
      /* capillary net behind the sacs */
      var cap=L?C.roseDeep:C.line, cap2=L?C.vein:C.line;
      s+=P('M96 318 C140 268 118 214 168 196 C220 178 214 128 268 118 C322 108 330 168 380 178 '+
          'C426 187 420 252 466 292',cap2,7,'none')+
        P('M110 330 C170 300 160 250 220 238 C282 226 286 176 344 182 C398 188 398 260 452 306',cap,7,'none');
      /* alveolar sacs */
      var sacs=[[228,112,44],[292,96,38],[178,176,42],[252,176,50],[326,164,42],
                [206,244,40],[282,240,46],[350,232,36]], i;
      for(i=0;i<sacs.length;i++)
        s+=circ(sacs[i][0],sacs[i][1],sacs[i][2],'#4a2b52',C.rose,3)+
           circ(sacs[i][0]-sacs[i][2]*0.32,sacs[i][1]-sacs[i][2]*0.36,sacs[i][2]*0.2,
             'rgba(255,158,181,.35)','none',0);
      /* capillary loops wrapping the front of the sacs */
      s+=P('M150 300 C190 262 176 220 224 212 C272 204 272 156 322 150 C372 144 384 200 440 214',cap,6,'none')+
        P('M170 316 C220 292 226 252 282 248 C338 244 350 196 408 196',cap2,6,'none');
      /* red cells in the capillary */
      [[150,282],[212,242],[300,206],[384,222],[430,278]].forEach(function(p){
        s+=ell(p[0],p[1],13,9,L?C.blood:C.card3,C.bg,2)+ell(p[0],p[1],6,4,L?'#b93a58':C.card2); });
      if(L){
        s+=dots([[240,160],[272,146],[232,196],[300,228],[268,258]],6,C.mint)+
          dots([[196,226],[330,196],[360,252]],6,C.peri)+
          arrow(246,182,246,232,C.mint,5)+arrow(336,240,336,192,C.peri,5)+
          pill(92,86,'Airway',C.peach,C.dark,13)+
          pill(292,44,'Alveoli (air sacs)',C.rose,C.dark,13)+
          ln(292,58,292,76,C.line,2)+
          card(36,262,196,76,C.mint)+
          T(134,292,'O₂ into blood',{size:16,fill:C.mint,weight:900})+
          T(134,316,'onto hemoglobin',{size:13,fill:C.muted,weight:650})+
          card(330,262,164,76,C.peri)+
          T(412,292,'CO₂ out',{size:16,fill:C.peri,weight:900})+
          T(412,316,'breathed away',{size:13,fill:C.muted,weight:650})+
          pill(452,150,'Capillary',C.roseDeep,C.ink,13)+ln(424,156,388,176,C.line,2);
      }
      return close(s);
    }
  };

  /* ---------------- major organs ---------------- */
  diagrams.organs = {
    title:'Major organs, one job each',
    alt:'Six cards: liver, pancreas, brain, bone marrow, thyroid and adrenal glands, each with its main jobs.',
    blankAlt:'Unlabelled cards showing six major organs.',
    caption:'The liver, kidneys and pancreas quietly run most of the chemistry; the brain complains first when oxygen or glucose runs short.',
    svg:function(L){
      var s=open();
      var items=[
        [liverI(C.roseDeep),'Liver','bile, proteins,','glycogen, detox',C.rose],
        [P('M-40 10 C-42 -6 -24 -14 -6 -10 C14 -6 30 -16 40 -8 C46 -2 38 6 22 8 C2 11 -10 22 -24 20 C-36 18 -39 18 -40 10 Z','none',0,C.peach)+
         dots([[-20,2],[2,-2],[22,0]],4,C.roseDeep),'Pancreas','enzymes; insulin','and glucagon',C.peach],
        [brainI(C.rose,C.bg),'Brain','needs constant','oxygen + glucose',C.rose],
        [boneI(C.cream),'Bone marrow','makes red, white','cells + platelets',C.peri],
        [P('M-6 -26 C-26 -30 -34 -8 -28 12 C-23 28 -8 32 -4 18 C-1 8 -2 -12 -6 -26 Z','none',0,C.mint)+
         P('M6 -26 C26 -30 34 -8 28 12 C23 28 8 32 4 18 C1 8 2 -12 6 -26 Z','none',0,C.mint)+
         rect(-4,-36,8,72,4,C.peach,'none',0),'Thyroid','sets metabolic','speed',C.mint],
        [kidneyI(C.roseDeep,C.card2)+P('M-22 -40 C-8 -52 16 -52 24 -40 C12 -34 -10 -34 -22 -40 Z','none',0,C.peach),
         'Adrenal glands','stress, salt,','water, pressure',C.peach]];
      var i,x,y;
      for(i=0;i<6;i++){ x=16+(i%3)*166; y=18+Math.floor(i/3)*168;
        s+=card(x,y,156,156,items[i][4])+G(x+78,y+(L?48:78),0.95,items[i][0]);
        if(L) s+=T(x+78,y+104,items[i][1],{size:15,weight:900})+
          T(x+78,y+127,items[i][2],{size:13,fill:C.muted,weight:650})+
          T(x+78,y+146,items[i][3],{size:13,fill:C.muted,weight:650});
      }
      return close(s);
    }
  };

  /* ---------------- kidney and nephron ---------------- */
  diagrams.kidney = {
    title:'Kidney, nephron and urine',
    alt:'A kidney with its ureter beside a nephron: blood is filtered at the glomerulus, the tubule reabsorbs what the body keeps, and urine leaves for the bladder. Normal output is about 0.5 to 1.0 milliliters per kilogram per hour.',
    blankAlt:'Unlabelled kidney and nephron shapes with no arrows or values.',
    caption:'Kidneys control water, electrolytes, acid-base balance and blood pressure, activate vitamin D and signal red cell production. Under 0.5 mL/kg/hour for several hours is oliguria.',
    svg:function(L){
      var s=open();
      s+=circ(128,140,104,C.card,'none',0)+circ(128,140,104,'none',C.line,1.5)+
        P('M150 178 C168 216 166 248 150 282',C.peach,9,'none')+
        G(122,138,2.15,kidneyI(C.roseDeep,'#5e2b47'))+
        P('M104 84 C88 104 88 128 102 144 M96 168 C108 186 128 192 144 184 M120 74 C134 90 134 112 122 126',
          C.rose,5,'none');
      /* nephron */
      var tub=L?C.peach:C.card3;
      s+=circ(312,78,30,C.card2,L?C.rose:C.line,3)+
        P('M292 66 C304 52 326 56 330 72 C334 88 318 100 304 94 C290 88 290 76 300 68 C312 59 328 70 322 84',
          L?C.blood:C.line,5,'none')+
        P('M340 88 C382 78 404 100 388 122 C374 142 348 134 340 158 C332 184 336 224 356 224 '+
          'C376 224 374 178 384 152 C392 132 414 128 438 134',tub,9,'none')+
        P('M442 74 L442 238',L?C.mint:C.card3,10,'none')+
        P('M282 62 C256 50 240 54 226 44 M284 96 C258 108 242 104 228 114',L?C.blood:C.line,7,'none');
      if(L){
        s+=arrow(240,46,276,58,C.rose,3.5)+arrow(442,196,442,234,C.mint,4)+
          pill(122,268,'Kidney',C.rose,C.dark,13)+
          T(188,272,'ureter',{size:13,fill:C.peach,weight:800})+
          pill(312,34,'Glomerulus filters',C.rose,C.dark,13)+
          T(238,140,'blood in',{size:13,fill:C.rose,weight:800})+
          pill(322,264,'Tubule reabsorbs',C.peach,C.dark,13)+
          T(442,264,'urine out',{size:13.5,fill:C.mint,weight:850})+
          card(56,300,408,48,C.mint)+
          T(260,320,'Urine ~0.5–1.0 mL/kg/hour',{size:15.5,weight:900})+
          T(260,340,'under 0.5 for several hours = oliguria',{size:13,fill:C.muted,weight:700});
      }
      return close(s);
    }
  };

  /* ---------------- pH scale ---------------- */
  diagrams.phscale = {
    title:'The pH scale and blood',
    alt:'A pH bar from 0 to 14 with blood magnified in a narrow window at 7.35 to 7.45; below is acidemia and above is alkalemia.',
    blankAlt:'A plain neutral bar with a test tube and drop, no zones or numbers.',
    caption:'Small changes matter: the whole normal blood window is a tenth of a pH unit wide. Adult arterial study range; venous values run slightly lower.',
    svg:function(L){
      var s=open();
      if(!L){
        s+=G(196,118,1.5,tubeI(C.card3,C.card3))+G(316,118,1.3,dropI(C.card3))+
          rect(40,238,440,36,18,C.card2,C.line,2)+dots([[236,256],[260,256],[284,256]],4,C.line);
        return close(s);
      }
      var x=function(v){ return 40+v/14*440; }, i;
      var cols=['#ff5f7a','#ff7d9c','#ff9eb5','#ffc4a3','#ffe0c7','#c9efd9','#9fe8c9',
                '#9fe8c9','#a9d8e8','#a9b8ff','#8d9bf0','#7d8fe8','#6a72c9','#565fae'];
      for(i=0;i<14;i++) s+=rect(x(i),222,440/14+0.6,36,0,cols[i],'none',0);
      s+=rect(40,222,440,36,18,'none',C.line,2);
      [0,7,14].forEach(function(v){ s+=ln(x(v),262,x(v),274,C.muted,2.5)+
        T(x(v),294,String(v),{size:15,weight:900}); });
      s+=T(96,320,'More acidic',{size:13.5,fill:C.rose,weight:850})+
        T(260,320,'neutral 7',{size:13.5,fill:C.mint,weight:850})+
        T(430,320,'More alkaline',{size:13.5,fill:C.peri,weight:850});
      /* magnified blood window */
      s+=ln(x(7.4),222,260,150,C.ink,2,'5 5')+
        circ(260,90,80,C.card,C.rose,3)+
        P('M318 150 L360 198',C.peach,11,'none')+
        rect(206,96,34,18,0,C.roseDeep,'none',0)+rect(240,96,40,18,0,C.mint,'none',0)+
        rect(280,96,34,18,0,C.peri,'none',0)+rect(206,96,108,18,9,'none',C.line,2)+
        T(260,62,'Blood',{size:15,fill:C.rose,weight:900})+
        T(260,88,'7.35–7.45',{size:20,weight:900})+
        T(228,138,'acidemia',{size:13,fill:C.rose,weight:800})+
        T(298,138,'alkalemia',{size:13,fill:C.peri,weight:800})+
        G(84,92,1.15,tubeI(C.roseDeep,C.blood))+G(446,92,1.0,dropI(C.peri));
      return close(s);
    }
  };

  /* ---------------- electrolytes ---------------- */
  diagrams.electrolytes = {
    title:'Electrolytes around the cell',
    alt:'A cell with sodium mostly outside and potassium mostly inside, beside study ranges: sodium 135 to 145, potassium 3.5 to 5.0, calcium about 8.5 to 10.2.',
    blankAlt:'Unlabelled cell with plain dots and empty cards.',
    caption:'Adult study ranges; some labs run potassium to 5.2 and albumin shifts total calcium. Sodium: think water and the brain. Potassium: think heart rhythm.',
    svg:function(L){
      var s=open();
      s+=circ(140,180,104,'#2a1a44',C.line,2)+
        circ(140,180,78,'#3d2150',C.rose,3.5)+
        circ(140,180,30,'#5e2b47',C.rose,2)+circ(128,168,8,C.rose,'none',0,0.7);
      var outside=[[52,104],[96,66],[176,60],[228,104],[240,196],[206,268],[120,292],[48,252],[36,176]],
          inside=[[96,132],[182,126],[196,206],[160,240],[92,228],[78,180],[186,168]];
      s+=dots(outside,8,L?C.peri:C.card3)+dots(inside,8,L?C.mint:C.card3);
      if(L) s+=pill(140,34,'Na⁺ mostly outside',C.peri,C.dark,13)+
        pill(140,330,'K⁺ mostly inside',C.mint,C.dark,13);
      var rows=[
        ['Sodium','135–145 mEq/L','water balance + brain',C.peri],
        ['Potassium','3.5–5.0 mEq/L','heart rhythm',C.mint],
        ['Calcium','~8.5–10.2 mg/dL','bones, nerves, clotting',C.peach]], i, y;
      for(i=0;i<3;i++){ y=34+i*104;
        s+=card(278,y,220,90,L?rows[i][3]:C.line);
        if(L) s+=T(300,y+30,rows[i][0],{size:16,anchor:'start',fill:rows[i][3],weight:900})+
          T(300,y+56,rows[i][1],{size:17,anchor:'start',weight:900})+
          T(300,y+78,rows[i][2],{size:13,anchor:'start',fill:C.muted,weight:650});
        else s+=dots([[364,y+45],[388,y+45],[412,y+45]],4,C.line);
      }
      return close(s);
    }
  };

  /* ---------------- common labs ---------------- */
  diagrams.labs = {
    title:'Common labs',
    alt:'Six lab cards: hemoglobin, white cells, platelets, fasting glucose, hemoglobin A1C and the kidney markers creatinine and blood urea nitrogen, with adult study ranges.',
    blankAlt:'Unlabelled laboratory tube and cell cards with no values.',
    caption:'Adult study ranges; reference ranges vary by lab, age, sex and pregnancy, and a rise from the person\u2019s own baseline often matters more than one value.',
    svg:function(L){
      var s=open();
      function cellsI(color,n){ var t='',p=[[-22,-10],[4,-18],[26,-6],[-8,10],[20,16],[-30,16]],j;
        for(j=0;j<n;j++) t+=ell(p[j][0],p[j][1],14,10,color,C.bg,2)+ell(p[j][0],p[j][1],6,4,'rgba(24,11,36,.35)');
        return t; }
      var items=[
        [cellsI(L?C.blood:C.card3,5),'Hemoglobin','M 13–18 · F 12–16','g/dL · carries O₂',C.rose],
        [circ(0,0,26,L?C.cream:C.card3)+dots([[-9,-6],[8,-10],[2,9],[-12,10]],7,L?C.peri:C.card2),
         'White cells','4,500–11,000','not infection alone',C.peri],
        [dots([[-26,-14],[0,-20],[26,-12],[-14,6],[14,4],[0,20],[30,18]],7,L?C.peach:C.card3),
         'Platelets','150,000–400,000','help form clots',C.peach],
        [tubeI(L?C.mint:C.card3,L?C.peach:C.card3),'Fasting glucose','under 100 mg/dL','100–125 prediabetes',C.mint],
        [cellsI(L?C.roseDeep:C.card3,3)+dots([[-6,-26],[30,8],[-34,24]],5,L?C.peach:C.card3),
         'Hemoglobin A1C','under 5.7%','2–3 month average',C.rose],
        [kidneyI(L?C.roseDeep:C.card3,C.card2),'Kidney markers','Creatinine 0.6–1.2','BUN 7–20 mg/dL',C.peri]];
      var i,x,y;
      for(i=0;i<6;i++){ x=16+(i%3)*166; y=18+Math.floor(i/3)*168;
        s+=card(x,y,156,156,L?items[i][4]:C.line)+G(x+78,y+(L?46:78),0.92,items[i][0]);
        if(L) s+=T(x+78,y+98,items[i][1],{size:14.5,weight:900})+
          T(x+78,y+122,items[i][2],{size:13.5,fill:items[i][4],weight:900})+
          T(x+78,y+143,items[i][3],{size:13,fill:C.muted,weight:650});
      }
      return close(s);
    }
  };

  /* ---------------- fluids ---------------- */
  diagrams.fluids = {
    title:'Fluids, weight and edema',
    alt:'A body about 60 percent water beside three ideas: one kilogram of rapid weight change is about one liter of fluid, edema is extra fluid in tissues, and daily weights catch shifts early.',
    blankAlt:'Unlabelled body outline with a scale and empty cards.',
    caption:'Roughly 60 percent water in an adult, less with more body fat and older age. Intake and output only helps when it is complete: ice, drains and liquid stool all count.',
    svg:function(L){
      var s=open();
      s+=circ(128,158,108,C.card,'none',0)+circ(128,158,108,'none',C.line,1.5);
      if(L){
        s+='<defs><clipPath id="fl-body"><circle cx="128" cy="158" r="106"/></clipPath></defs>'+
          '<g clip-path="url(#fl-body)">'+
          P('M10 150 C50 136 86 164 128 150 C170 136 206 164 246 150 L246 280 L10 280 Z',
            'none',0,'rgba(169,184,255,.34)')+'</g>';
      }
      s+=G(128,150,1.35,personI(L?C.peri:C.card3))+
        rect(72,272,112,17,8,C.card3,C.line,2)+circ(128,280,5,C.rose);
      if(L) s+=pill(128,322,'~60% water',C.peri,C.dark,13.5);
      var rows=[
        ['1 kg fast change','≈ 1 liter of fluid',C.mint],
        ['Edema','extra fluid in tissues',C.rose],
        ['Daily weights','catch shifts before','swelling is obvious',C.peach]], i, y;
      for(i=0;i<3;i++){ y=34+i*104;
        s+=card(268,y,230,90,L?rows[i][rows[i].length-1]:C.line);
        if(L){ var a=rows[i][rows[i].length-1];
          s+=T(292,y+34,rows[i][0],{size:16.5,anchor:'start',weight:900})+
            T(292,y+60,rows[i][1],{size:13.5,anchor:'start',fill:a,weight:800})+
            (rows[i].length>3?T(292,y+80,rows[i][2],{size:13.5,anchor:'start',fill:a,weight:800}):''); }
        else s+=dots([[359,y+45],[383,y+45],[407,y+45]],4,C.line);
      }
      return close(s);
    }
  };

  /* ---------------- chain of infection ---------------- */
  diagrams.infection = {
    title:'The chain of infection',
    alt:'Five linked circles: a germ, a way out, a way to travel, a way in and a susceptible host, with one link broken by hand hygiene.',
    blankAlt:'Unlabelled chain of five plain circles above a sanitizer bottle.',
    caption:'Break any link and you prevent spread. Sanitizer suits most clinical moments; use soap and water when hands are visibly dirty and for C. difficile or norovirus.',
    svg:function(L){
      var s=open();
      var names=[['Germ',''],['Way','out'],['Way to','travel'],['Way','in'],['Susceptible','host']],
          cols=[C.rose,C.peach,C.mint,C.peri,C.rose], i, x, y;
      for(i=0;i<4;i++){ x=66+i*97;
        if(!(L&&i===1)) s+=ln(x+42,104,x+55,104,C.line,7);
      }
      for(i=0;i<5;i++){ x=66+i*97; y=104;
        s+=circ(x,y,42,C.card,L?cols[i]:C.line,3.5);
        if(i===0) s+=G(x,y,0.72,circ(0,0,20,L?C.roseDeep:C.card3)+
          P('M-26 -14 L-14 -8 M0 -30 L0 -18 M26 -14 L14 -8 M28 12 L16 8 M-28 12 L-16 8 M0 30 L0 18',
            L?C.rose:C.line,5,'none')+dots([[-7,-4],[8,2],[0,11]],4,C.bg));
        else if(i===4) s+=G(x,y,0.4,personI(L?C.rose:C.card3));
        else s+=dots([[x,y]],8,L?cols[i]:C.card3);
        if(L) s+=T(x,172,names[i][0],{size:13,weight:900})+
          (names[i][1]?T(x,190,names[i][1],{size:13,weight:900}):'');
      }
      if(L) s+=P('M198 88 L226 120 M226 88 L198 120',C.mint,6,'none');
      /* sanitizer bottle and hands panel */
      s+=card(56,232,408,104,L?C.mint:C.line)+
        rect(96,278,44,52,10,L?C.mint:C.card3,'none',0)+rect(110,262,16,18,4,C.cream,'none',0)+
        P('M118 262 L118 252 L146 252',C.cream,7,'none')+
        G(118,304,0.55,dropI(C.bg));
      if(L) s+=T(168,272,'Break any link — hand hygiene first',{size:16.5,anchor:'start',weight:900})+
        T(168,298,'Sanitizer most moments; soap and water if visibly',{size:13,anchor:'start',fill:C.muted,weight:700})+
        T(168,318,'dirty, or C. difficile / norovirus. Gloves ≠ hygiene.',{size:13,anchor:'start',fill:C.muted,weight:700});
      else s+=dots([[272,284],[296,284],[320,284]],4,C.line);
      return close(s);
    }
  };

  /* ---------------- conversions ---------------- */
  diagrams.conversions = {
    title:'Conversions nurses use',
    alt:'Four cards: one kilogram is 2.2 pounds and one inch 2.54 centimeters; one liter 1,000 milliliters, an ounce about 30, a teaspoon 5 and tablespoon 15; one gram 1,000 milligrams and one milligram 1,000 micrograms; 38 degrees Celsius is 100.4 Fahrenheit.',
    blankAlt:'Unlabelled scale, jug, pill and thermometer cards with no numbers.',
    caption:'Doses are usually based on kilograms, and a misplaced decimal in milligrams can be a thousand-fold error. The temperature anchor worth memorising is 38°C = 100.4°F.',
    svg:function(L){
      var s=open();
      var cells=[
        {x:22,y:22,a:C.rose,icon:G(76,92,0.95,scaleI()),name:'Weight + height',
         lines:['1 kg = 2.2 lb','1 inch = 2.54 cm']},
        {x:270,y:22,a:C.peri,icon:G(324,92,0.95,jugI(C.peri)),name:'Volume',
         lines:['1 L = 1,000 mL','1 oz ≈ 30 mL','tsp 5 · tbsp 15 mL']},
        {x:22,y:188,a:C.mint,icon:G(76,258,0.95,pillI(C.mint,C.rose)),name:'Medicine mass',
         lines:['1 g = 1,000 mg','1 mg = 1,000 mcg']},
        {x:270,y:188,a:C.peach,icon:G(324,258,0.9,thermoI(C.roseDeep)),name:'Temperature',
         lines:['38°C = 100.4°F','°F = °C × 9/5 + 32']}], i, c, j;
      for(i=0;i<cells.length;i++){ c=cells[i];
        s+=card(c.x,c.y,228,150,c.a)+c.icon;
        if(L){ s+=T(c.x+104,c.y+38,c.name,{size:14.5,anchor:'start',fill:c.a,weight:900});
          for(j=0;j<c.lines.length;j++)
            s+=T(c.x+104,c.y+68+j*26,c.lines[j],{size:14,anchor:'start',weight:850}); }
        else s+=dots([[c.x+150,c.y+75],[c.x+174,c.y+75],[c.x+198,c.y+75]],4,C.line);
      }
      return close(s);
    }
  };

  /* ---------------- shock and perfusion ---------------- */
  diagrams.shock = {
    title:'Shock is a perfusion problem',
    alt:'The heart pumping through a vessel to tissue cells: cardiac output equals heart rate times stroke volume, preload is filling stretch, afterload is resistance, and shock means tissues are short of oxygen even when blood pressure still looks acceptable.',
    blankAlt:'Unlabelled heart, vessel and tissue cells with no arrows or formula.',
    caption:'Shock is not simply low blood pressure; pressure can look acceptable early. Mean arterial pressure, about diastolic plus a third of pulse pressure, estimates organ perfusion better than systolic alone.',
    svg:function(L){
      var s=open();
      s+=circ(116,150,88,C.card,'none',0)+circ(116,150,88,'none',C.line,1.5)+
        G(116,150,1.55,heartI(L?C.roseDeep:C.card3))+
        P('M196 132 C250 118 282 140 330 128',L?C.blood:C.card3,17,'none')+
        P('M196 178 C250 196 288 176 330 190',L?C.vein:C.card3,13,'none');
      /* tissue cells */
      var cells=[[382,96],[438,82],[466,138],[372,164],[428,168],[386,226],[452,222]], i;
      for(i=0;i<cells.length;i++)
        s+=circ(cells[i][0],cells[i][1],27,'#3d2150',L?C.rose:C.line,2.5)+
           circ(cells[i][0],cells[i][1],10,L?'#5e2b47':C.card2,'none',0);
      if(L){
        s+=arrow(232,126,292,128,C.rose,4)+arrow(292,184,236,188,C.peri,3.5)+
          dots([[356,120],[404,128],[360,196],[414,200]],6,C.mint)+
          pill(116,46,'Heart pump',C.rose,C.dark,13)+
          pill(420,38,'Tissues need O₂',C.mint,C.dark,13)+
          T(262,104,'afterload = resistance',{size:13,fill:C.rose,weight:800})+
          T(262,224,'preload = filling stretch',{size:13,fill:C.peri,weight:800})+
          card(52,262,416,82,C.rose)+
          T(260,292,'Cardiac output = heart rate × stroke volume',{size:15,weight:900})+
          T(260,318,'Shock: tissues short of oxygen — BP can look okay early',{size:13,fill:C.peach,weight:800});
      }
      return close(s);
    }
  };

  /* ---------------- acid-base compensation ---------------- */
  diagrams.acidbase = {
    title:'Lungs fast, kidneys slow',
    alt:'Lungs on one side controlling carbon dioxide at 35 to 45 within minutes to hours, kidneys on the other controlling bicarbonate at 22 to 26 over hours to days, holding blood pH at 7.35 to 7.45 in the middle.',
    blankAlt:'Unlabelled lungs and kidney either side of a plain circle.',
    caption:'Respiratory problems come from carbon dioxide; metabolic ones centre on bicarbonate and acids. Adult arterial study ranges; the two systems compensate for each other.',
    svg:function(L){
      var s=open();
      s+=card(22,44,176,232,L?C.peri:C.line)+card(322,44,176,232,L?C.rose:C.line)+
        G(110,L?112:160,1.25,lungsI(C.peri))+
        G(410,L?112:160,1.2,kidneyI(C.roseDeep,'#5e2b47'))+
        circ(260,160,56,C.card2,L?C.mint:C.line,3);
      if(L){
        s+=arrow(200,96,224,116,C.peri,3.5)+arrow(320,96,296,116,C.rose,3.5)+
          T(110,186,'Lungs',{size:17,weight:900})+
          T(110,212,'PaCO₂ 35–45',{size:14.5,fill:C.peri,weight:900})+
          T(110,234,'mm Hg',{size:13,fill:C.muted,weight:650})+
          pill(110,260,'minutes to hours',C.peri,C.dark,13)+
          T(410,186,'Kidneys',{size:17,weight:900})+
          T(410,212,'HCO₃ 22–26',{size:14.5,fill:C.rose,weight:900})+
          T(410,234,'mEq/L',{size:13,fill:C.muted,weight:650})+
          pill(410,260,'hours to days',C.rose,C.dark,13)+
          T(260,146,'blood pH',{size:13,fill:C.mint,weight:850})+
          T(260,172,'7.35–7.45',{size:15.5,weight:900})+
          T(260,194,'held steady',{size:13,fill:C.muted,weight:650})+
          T(260,322,'Fast system, slow system — each compensates for the other',
            {size:13.5,fill:C.muted,weight:750});
      } else s+=dots([[236,160],[260,160],[284,160]],4,C.line);
      return close(s);
    }
  };

  /* ---------------- word parts ---------------- */
  diagrams.wordparts = {
    title:'Decode the word from its parts',
    alt:'Hypoglycemia split into hypo meaning low, glyc meaning sugar and emia meaning blood condition, with the rule to read the suffix first and work backward.',
    blankAlt:'Three plain joined blocks above an empty panel.',
    caption:'Prefix says how much, where or when; the root names the body part; the suffix names the condition or procedure. Nephr-itis, tachy-card-ia and anti-diuretic all open the same way.',
    svg:function(L){
      var s=open();
      var blocks=[
        {x:36,w:136,c:C.peri,word:'hypo',role:'PREFIX',mean:'low / under'},
        {x:186,w:136,c:C.rose,word:'glyc',role:'ROOT',mean:'sugar'},
        {x:336,w:148,c:C.mint,word:'emia',role:'SUFFIX',mean:'blood condition'}], i, b;
      for(i=0;i<3;i++){ b=blocks[i];
        s+=rect(b.x,66,b.w,92,18,C.card,L?b.c:C.line,3)+
          rect(b.x,66,b.w,10,5,L?b.c:C.card3,'none',0);
        if(i<2) s+=circ(b.x+b.w+7,112,11,C.bg,C.line,2)+
          P('M'+(b.x+b.w+1)+' 112 L'+(b.x+b.w+13)+' 112',C.muted,3,'none');
        if(L) s+=T(b.x+b.w/2,118,b.word,{size:26,weight:900})+
          T(b.x+b.w/2,146,b.role,{size:13,fill:b.c,weight:900})+
          T(b.x+b.w/2,192,b.mean,{size:14,fill:C.ink,weight:800})+
          ln(b.x+b.w/2,162,b.x+b.w/2,174,C.line,2.5);
        else s+=dots([[b.x+b.w/2-20,112],[b.x+b.w/2,112],[b.x+b.w/2+20,112]],4,C.line);
      }
      s+=card(56,228,408,104,L?C.mint:C.line);
      if(L) s+=T(260,264,'= low blood sugar',{size:18,weight:900})+
        T(260,294,'Read the suffix first, then work backward',{size:13.5,fill:C.mint,weight:850})+
        T(260,318,'nephr-itis = kidney inflammation',{size:13,fill:C.muted,weight:700});
      else s+=dots([[236,280],[260,280],[284,280]],4,C.line);
      return close(s);
    }
  };

  /* ---------------- direction and position ---------------- */
  diagrams.positions = {
    title:'Direction and position terms',
    alt:'A standing body with superior above, inferior below, medial toward the midline, lateral toward the side, and proximal nearer the trunk than distal, plus anterior, posterior, supine and prone.',
    blankAlt:'Unlabelled standing body with a plain midline.',
    caption:'The elbow is proximal to the wrist. Superficial is near the surface, deep farther inside; unilateral one side, bilateral both. Supine: on your spine.',
    svg:function(L){
      var s=open();
      s+=circ(260,150,122,C.card,'none',0)+circ(260,150,122,'none',C.line,1.5)+
        ln(260,36,260,268,C.line,2,'6 7')+
        G(260,152,1.5,personI(L?C.peri:C.card3));
      if(L){
        s+=arrow(260,58,260,30,C.mint,3.5)+pill(260,18,'Superior · above',C.mint,C.dark,13)+
          arrow(306,150,272,150,C.rose,3.5)+
          T(372,146,'Medial',{size:14,anchor:'start',fill:C.rose,weight:900})+
          T(372,164,'toward midline',{size:13,anchor:'start',fill:C.muted,weight:650})+
          arrow(214,150,182,150,C.peach,3.5)+
          T(148,146,'Lateral',{size:14,anchor:'end',fill:C.peach,weight:900})+
          T(148,164,'toward the side',{size:13,anchor:'end',fill:C.muted,weight:650})+
          circ(272,188,6,C.mint)+ln(280,190,366,206,C.line,2)+
          T(372,208,'Proximal',{size:14,anchor:'start',fill:C.mint,weight:900})+
          T(372,226,'nearer the trunk',{size:13,anchor:'start',fill:C.muted,weight:650})+
          circ(243,254,6,C.peri)+ln(236,252,154,238,C.line,2)+
          T(148,234,'Distal',{size:14,anchor:'end',fill:C.peri,weight:900})+
          T(148,252,'farther away',{size:13,anchor:'end',fill:C.muted,weight:650})+
          pill(260,290,'Inferior · below',C.peri,C.dark,13)+
          T(260,330,'Anterior front · posterior back · supine face up · prone face down',
            {size:13,fill:C.muted,weight:750});
      }
      return close(s);
    }
  };

  /* ---------------- red flags ---------------- */
  diagrams.redflags = {
    title:'Red flags worth escalating',
    alt:'Six warning cards under a flag: new confusion, chest pressure, stroke signs, labored breathing, poor perfusion and bleeding or sudden severe pain.',
    blankAlt:'A plain flag above unlabelled organ cards.',
    caption:'The brain is often the first organ to complain, and respiratory rate is one of the most undercounted vital signs. A number that does not match the patient is itself a red flag: recheck both.',
    svg:function(L){
      var s=open();
      s+=ln(196,12,196,62,C.cream,4)+
        P('M196 14 C224 4 248 22 282 12 L282 44 C248 54 224 36 196 46 Z','none',0,L?C.roseDeep:C.card3);
      if(L) s+=T(302,42,'Escalate fast',{size:17,anchor:'start',fill:C.rose,weight:900});
      var items=[
        [brainI(C.rose,C.bg),'New confusion','hard to wake'],
        [heartI(C.roseDeep),'Chest pressure','+ breathless, sweaty'],
        [circ(0,0,30,C.skin)+P('M-30 -8 C-28 -34 28 -34 30 -8 C16 -20 -16 -20 -30 -8 Z','none',0,'#241332')+
         circ(-11,-2,3.4,C.dark)+circ(11,-2,3.4,C.dark)+
         P('M-14 16 C-6 10 2 10 6 14 C10 18 10 24 6 27',C.dark,3.5,'none'),
         'Stroke signs','face · arm · speech'],
        [lungsI(C.peri),'Labored breathing','blue or gray lips'],
        [dropI(C.peri),'Poor perfusion','cold, weak pulse'],
        [dropI(C.blood),'Bleeding','or sudden severe pain']];
      var i,x,y;
      for(i=0;i<6;i++){ x=16+(i%3)*166; y=76+Math.floor(i/3)*142;
        s+=card(x,y,156,132,L?C.roseDeep:C.line)+G(x+78,y+(L?42:66),0.88,items[i][0]);
        if(L) s+=T(x+78,y+96,items[i][1],{size:13.5,weight:900})+
          T(x+78,y+118,items[i][2],{size:13,fill:C.muted,weight:650});
      }
      return close(s);
    }
  };

  root.QUIZ_VISUALS = { diagrams: diagrams };
})(typeof window !== 'undefined' ? window : globalThis);
