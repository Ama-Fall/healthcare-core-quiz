'use strict';
/* Original clinical diagrams for the Healthcare Core Facts Study Guide,
   redrawn Dec 11, 2026 as realistic textbook-style SVG illustration
   (true proportions and landmarks, natural tissue colours, gradients,
   shading and equipment as it looks in real life; illustrations, not
   photographs) in the site's "night shift on the ward" style:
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
  function card(x,y,w,h,accent){ return rect(x,y,w,h,18,'url(#hcCard)',C.line,1.5)+
    (accent?rect(x,y+14,6,h-28,3,accent,'none',0):''); }
  /* Shared paint: tissue, skin, glass, metal and device gradients.
     Identical defs in every diagram, so duplicate ids across diagrams
     on one page always resolve to the same paint. */
  function defs(){
    function lin(id,stops,x2,y2){ return '<linearGradient id="'+id+'" x1="0" y1="0" x2="'+(x2==null?0.35:x2)+
      '" y2="'+(y2==null?1:y2)+'">'+stops.map(function(q){
        return '<stop offset="'+q[0]+'" stop-color="'+q[1]+'"'+(q[2]!=null?' stop-opacity="'+q[2]+'"':'')+'/>';}).join('')+'</linearGradient>'; }
    function rad(id,stops,fx,fy){ return '<radialGradient id="'+id+'" cx=".5" cy=".5" r=".72" fx="'+(fx||.34)+
      '" fy="'+(fy||.28)+'">'+stops.map(function(q){
        return '<stop offset="'+q[0]+'" stop-color="'+q[1]+'"'+(q[2]!=null?' stop-opacity="'+q[2]+'"':'')+'/>';}).join('')+'</radialGradient>'; }
    return '<defs>'+
      lin('hcBg',[[0,'#241236'],[.55,'#180b24'],[1,'#12071c']],.25,1)+
      lin('hcCard',[[0,'#35204c'],[1,'#251438']],.2,1)+
      rad('hcShadow',[[0,'#000000',.5],[.7,'#000000',.22],[1,'#000000',0]],.5,.5)+
      rad('hcHeart',[[0,'#d97a6c'],[.45,'#b04a44'],[1,'#6e232c']])+
      rad('hcMuscle',[[0,'#c95f58'],[.5,'#9c383e'],[1,'#5f1e28']])+
      rad('hcLung',[[0,'#e5a294'],[.5,'#c4746e'],[1,'#7c3c44']])+
      rad('hcBrain',[[0,'#e8b3a2'],[.55,'#cb8d80'],[1,'#8a554f']])+
      rad('hcKidney',[[0,'#b65a52'],[.5,'#8e353e'],[1,'#571e28']])+
      rad('hcLiver',[[0,'#a85a50'],[.5,'#7c3536'],[1,'#4a1e24']])+
      rad('hcStomach',[[0,'#eec0a6'],[.55,'#d19174'],[1,'#96604e']])+
      rad('hcNode',[[0,'#e2a98e'],[.55,'#c07a66'],[1,'#7e4a44']])+
      rad('hcGall',[[0,'#7d9a5e'],[.6,'#4c6b42'],[1,'#2c442c']])+
      rad('hcRBC',[[0,'#d96a5c'],[.62,'#b23a36'],[1,'#701e24']],.4,.35)+
      rad('hcBone',[[0,'#f4e8d2'],[.6,'#dcc6a2'],[1,'#a98d68']])+
      rad('hcNeutral',[[0,'#8d779c'],[.55,'#665273'],[1,'#40304e']])+
      rad('hcDropRed',[[0,'#e07060'],[.55,'#a82e32'],[1,'#5e141e']],.36,.3)+
      rad('hcDropCool',[[0,'#bfe3f2'],[.55,'#6ea6cc'],[1,'#365a86']],.36,.3)+
      lin('hcSkin',[[0,'#c98a68'],[.5,'#a96c4c'],[1,'#7e4f36']],1,.25)+
      lin('hcMetal',[[0,'#e8ecf2'],[.35,'#aab0bc'],[.62,'#d4d9e2'],[1,'#767c8a']],1,.3)+
      lin('hcPlastic',[[0,'#ffffff'],[.55,'#e3e0e8'],[1,'#b3adc0']],1,.2)+
      lin('hcDevice',[[0,'#4c5a78'],[.5,'#2e3850'],[1,'#171e30']],.7,1)+
      lin('hcGlass',[[0,'#dfeef6',.5],[.3,'#aebfd0',.16],[.75,'#8fa4ba',.22],[1,'#d6e6f0',.45]],1,0)+
      lin('hcCuff',[[0,'#3c4c74'],[.5,'#273354'],[1,'#161e36']],1,.15)+
      rad('hcCell',[[0,'#7a4a66'],[.6,'#54304e'],[1,'#33203c']])+
      '</defs>'; }
  /* Night-ward backdrop: plum, lamp glow top right, chart lines. */
  function open(){ var s='<svg viewBox="0 0 520 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+
      defs()+rect(0,0,520,360,18,'url(#hcBg)',C.line,1.5)+
      circ(472,6,120,C.peach,'none',0,0.10)+circ(472,6,66,C.peach,'none',0,0.10)+
      circ(18,352,104,C.rose,'none',0,0.07)+circ(520,330,80,C.peri,'none',0,0.07), y;
    for(y=36;y<360;y+=36) s+=ln(8,y,512,y,'rgba(255,158,181,.06)',1);
    return s; }
  function close(s){ return s+'</svg>'; }
  function dots(list,r,fill,op){ var s='',i;
    for(i=0;i<list.length;i++) s+=circ(list[i][0],list[i][1],r,fill,'none',0,op); return s; }

  /* ---- realistic clinical illustration (original, centred on 0,0) ----
     Textbook-style volume, not clip art: anatomical proportions and
     landmarks, natural tissue colours, gradients, specular highlights
     and soft contact shadows. A neutral fill (the blank, pre-answer
     versions) keeps the same true shape but in desaturated plum-grey,
     so colour never carries an answer. These are SVG illustrations,
     not photographs. */
  function neut(f){ return !f||f===C.card3||f===C.card2||f===C.card||f===C.line; }
  function shadow(cx,cy,rx){ return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+(rx*0.16)+
    '" fill="url(#hcShadow)"/>'; }
  function gloss(d,w,op){ return P(d,'rgba(255,235,225,'+(op||.5)+')',w||3,'none'); }

  /* Anatomical heart, anterior view: apex to the patient's left (the
     viewer's right), aortic arch, pulmonary trunk, superior vena cava,
     atrial appendages, fat in the atrioventricular groove, and the
     coronary vessels on the surface. Never a valentine. */
  function heartI(fill){ var n=neut(fill);
    var body=n?'url(#hcNeutral)':'url(#hcHeart)', art=n?'#6d5a76':'#b8433c',
        ven=n?'#5d5470':'#4d5f8f', fat=n?'rgba(200,180,200,.35)':'#e3c39a',
        dark=n?'rgba(24,11,36,.5)':'rgba(84,18,22,.65)';
    return shadow(0,42,34)+
    /* great vessels behind */
    P('M-24 -44 C-25 -32 -25 -24 -23 -16',ven,11,'none')+            /* SVC */
    P('M-27 -44 C-28 -33 -28 -25 -26 -18','rgba(255,255,255,.28)',3,'none')+
    P('M2 -18 C2 -34 8 -42 18 -42 C28 -42 31 -34 30 -22',art,12,'none')+ /* aortic arch */
    P('M0 -20 C0 -35 6 -44 16 -45','rgba(255,220,205,.55)',3.5,'none')+
    P('M10 -42 L9 -50 M18 -43 L18 -51 M26 -40 L29 -47',art,4.5,'none')+  /* arch branches */
    P('M-4 -20 C-14 -28 -24 -30 -34 -28 M-2 -22 C6 -30 14 -32 22 -30',ven,8,'none')+ /* pulmonary aa. */
    P('M-6 -8 C-8 -18 -6 -24 -2 -28',n?'#665873':'#5d6fa3',13,'none')+  /* pulmonary trunk */
    /* ventricular mass */
    P('M-33 -12 C-35 -26 -20 -31 -6 -27 L14 -25 C29 -22 37 -10 35 7 C33 23 29 34 23 41 '+
      'C12 35 -6 33 -19 24 C-29 17 -32 3 -33 -12 Z',dark,1.2,body)+
    /* right atrium (viewer left) and left atrial appendage */
    P('M-33 -12 C-35 -26 -22 -31 -12 -28 C-16 -16 -15 -4 -18 6 C-26 4 -32 -2 -33 -12 Z',
      'none',0,n?'rgba(24,11,36,.22)':'rgba(96,24,30,.45)')+
    P('M14 -25 C24 -24 30 -19 31 -12 C24 -9 17 -11 13 -16 Z','none',0,
      n?'rgba(24,11,36,.2)':'rgba(96,24,30,.4)')+
    /* surface shading: light upper left, shade toward the apex */
    P('M-28 14 C-18 28 2 34 20 39 C12 26 -2 18 -28 14 Z','none',0,'rgba(60,8,16,.28)')+
    gloss('M-24 -18 C-16 -24 -4 -25 4 -22',5,.35)+
    /* fat along the AV groove and interventricular sulcus */
    P('M-30 -2 C-14 4 8 2 30 -6',fat,5,'none','opacity=".8"')+
    P('M-2 0 C2 12 10 26 20 38',fat,4,'none','opacity=".75"')+
    /* coronary arteries with branches */
    P('M-2 0 C2 12 10 26 20 38',n?'#4a3a56':'#7e1f24',2.2,'none')+
    P('M3 10 C-4 13 -10 18 -13 24 M8 20 C2 24 -2 28 -4 32 M5 13 C12 12 19 14 25 18 M12 26 C18 26 24 28 28 31',
      n?'#4a3a56':'#8c2a2e',1.6,'none')+
    P('M-28 -1 C-16 4 -6 3 2 0',n?'#4a3a56':'#7e1f24',2,'none')+
    P('M-18 3 C-19 10 -18 16 -15 21 M-8 3 C-8 9 -6 14 -3 18',n?'#4a3a56':'#8c2a2e',1.4,'none'); }

  /* Lungs: ringed trachea, carina and main bronchi, rounded apices,
     concave diaphragmatic bases. Three lobes on the patient's right
     (viewer left), two plus the cardiac notch on the left. */
  function lungsI(fill,lineC){ var n=neut(fill);
    var body=n?'url(#hcNeutral)':'url(#hcLung)', fiss=n?'rgba(24,11,36,.55)':'rgba(110,38,44,.55)',
        air=n?'#7a6a86':'#d9b8a6', ring=n?'rgba(24,11,36,.5)':'rgba(120,80,70,.7)';
    function lung(m){ /* m=-1 patient right, +1 patient left */
      var d = m<0
        ? 'M-8 -18 C-14 -30 -28 -32 -35 -22 C-41 -13 -41 8 -38 24 C-36 34 -28 38 -18 36 '+
          'C-10 34 -7 28 -7 16 C-7 4 -7 -8 -8 -18 Z'
        : 'M8 -18 C14 -30 28 -32 35 -22 C41 -13 41 8 38 24 C36 34 28 38 19 36 '+
          'C14 35 13 30 15 25 C10 22 8 16 8 8 C8 -2 8 -10 8 -18 Z';
      var s=P(d,fiss,1.2,body);
      s+= m<0
        ? P('M-38 2 C-28 0 -17 0 -8 3 M-36 30 C-28 16 -18 6 -8 -2',fiss,1.8,'none')
        : P('M36 30 C28 14 18 2 9 -6',fiss,1.8,'none');
      /* spongy pleural sheen and faint bronchial tree */
      s+=gloss(m<0?'M-34 -14 C-36 0 -35 14 -32 24':'M34 -14 C36 0 35 14 32 24',4,.3)+
        P((m<0?'M-10 -6 C-18 -4 -24 2 -28 10 M-12 2 C-18 8 -21 16 -22 26 M-14 -8 C-20 -12 -26 -14 -31 -14'
              :'M10 -6 C18 -4 24 2 28 10 M12 2 C17 8 20 16 21 26 M14 -8 C20 -12 26 -14 31 -14'),
          n?'rgba(220,200,220,.25)':'rgba(240,200,185,.4)',1.6,'none');
      return s; }
    var s=shadow(0,40,38)+lung(-1)+lung(1);
    s+=P('M0 -46 L0 -18',air,10,'none')+
       P('M0 -20 C-5 -14 -8 -10 -11 -4 M0 -20 C5 -14 8 -10 11 -4',air,6.5,'none');
    for(var y=-44;y<-19;y+=4.5) s+=P('M-5 '+y+' C-2 '+(y+1.6)+' 2 '+(y+1.6)+' 5 '+y,ring,1.6,'none');
    return s+P('M-3 -46 L-3 -20','rgba(255,255,255,.4)',2.4,'none'); }

  /* Brain, lateral view: frontal pole left, folded gyri and sulci,
     lateral sulcus, striated cerebellum and brainstem. */
  function brainI(fill,lineC){ var n=neut(fill);
    var body=n?'url(#hcNeutral)':'url(#hcBrain)', sul=n?'rgba(24,11,36,.55)':'rgba(116,62,66,.72)',
        hi=n?'rgba(230,215,235,.3)':'rgba(255,224,210,.55)';
    var s=shadow(0,40,36)+
      P('M18 18 C20 28 19 36 16 42 L26 42 C27 34 28 26 30 18 Z',sul,1,body)+   /* brainstem */
      P('M-38 -2 C-42 -22 -28 -38 -6 -40 C16 -42 36 -32 39 -14 C41 0 34 12 20 16 '+
        'C2 21 -22 19 -32 12 C-37 8 -37 4 -38 -2 Z',sul,1.2,body)+
      /* cerebellum with fine folia */
      P('M14 16 C24 10 38 13 40 22 C42 32 32 38 21 36 C12 34 8 22 14 16 Z',sul,1.2,body);
    [19,23,27,31].forEach(function(y){ s+=P('M13 '+y+' C21 '+(y-3)+' 32 '+(y-3)+' 39 '+y,sul,1.3,'none'); });
    /* gyri: short meandering sulci, denser than any clip-art cloud */
    var gyri=['M-34 -18 C-28 -24 -20 -22 -18 -16 C-16 -10 -22 -8 -26 -11',
      'M-12 -34 C-6 -28 -12 -22 -6 -17 C0 -12 4 -18 2 -24',
      'M8 -36 C14 -30 8 -25 14 -20 C20 -15 26 -20 24 -27',
      'M28 -28 C34 -24 31 -16 36 -12','M-36 -4 C-29 -8 -24 -2 -27 4 C-29 9 -35 8 -37 4',
      'M-18 -6 C-12 -11 -6 -6 -9 0 C-11 5 -5 8 -1 5','M4 -8 C10 -13 17 -9 15 -2 C13 4 20 6 24 2',
      'M26 -6 C32 -9 36 -4 34 2','M-24 12 C-17 8 -12 13 -15 17','M-4 12 C3 8 8 13 5 17',
      'M-30 -28 C-24 -31 -20 -27 -22 -22','M16 8 C22 5 27 9 25 13'];
    gyri.forEach(function(d){ s+=P(d,sul,1.9,'none'); });
    /* lateral sulcus, then sheen on the gyral crowns */
    s+=P('M-30 6 C-12 0 8 0 26 6',sul,2.6,'none')+
       P('M-30 -24 C-18 -34 4 -38 20 -34',hi,4,'none')+
       P('M-36 -8 C-34 2 -30 8 -24 12',hi,3,'none');
    return s; }

  /* Kidney in coronal section: capsule, dark cortex, medullary
     pyramids, minor calyces opening into the renal pelvis at the hilum. */
  function kidneyI(fill,inner){ var n=neut(fill);
    var cortex=n?'url(#hcNeutral)':'url(#hcKidney)', med=n?'#8a7694':'#c46a5e',
        pel=n?'#cbb8cc':'#ecd9bd', dark=n?'rgba(24,11,36,.55)':'rgba(80,20,28,.7)';
    var s=shadow(-2,42,30)+
      P('M16 -36 C-10 -42 -32 -20 -33 1 C-34 24 -16 41 7 40 C22 39 29 28 24 14 '+
        'C20 4 11 4 11 -4 C11 -12 20 -13 24 -21 C28 -30 24 -34 16 -36 Z',dark,1.2,cortex)+
      P('M12 -29 C-8 -33 -25 -17 -26 1 C-27 19 -13 33 5 33 C16 33 21 26 18 16 '+
        'C15 8 7 7 7 -3 C7 -12 15 -14 18 -20 C21 -26 18 -28 12 -29 Z','none',0,
        n?'rgba(24,11,36,.18)':'#8e3a40');
    /* pyramids fanning toward the pelvis */
    [[-14,-24,2,-12],[-22,-8,0,-4],[-20,10,0,4],[-10,26,4,12],[6,-27,8,-13],[8,29,9,14]]
    .forEach(function(q){
      s+=P('M'+q[0]+' '+q[1]+' C'+(q[0]+7)+' '+(q[1]-4)+' '+(q[2]+4)+' '+(q[3]-5)+' '+q[2]+' '+q[3]+
           ' C'+(q[2]-2)+' '+(q[3]+6)+' '+(q[0]+3)+' '+(q[1]+7)+' '+q[0]+' '+q[1]+' Z',
           dark,.8,med); });
    s+=P('M2 -12 C8 -8 10 -4 11 -1 M0 -4 L11 -1 M0 5 C5 4 8 2 11 1 M4 13 C7 9 9 5 11 2',
         pel,4.5,'none')+
       P('M11 -8 C17 -6 19 6 12 9 C8 4 8 -4 11 -8 Z','none',0,pel)+
       gloss('M-27 -18 C-30 -4 -29 10 -24 20',4.5,.35);
    return s; }

  function dropI(fill){ var n=neut(fill);
    var g=n?'url(#hcNeutral)':(/9fe8c9|a9b8ff/.test(fill)?'url(#hcDropCool)':'url(#hcDropRed)');
    return shadow(0,38,18)+
    P('M0 -36 C7 -20 20 -6 20 10 C20 26 11 36 0 36 C-11 36 -20 26 -20 10 C-20 -6 -7 -20 0 -36 Z',
      'rgba(20,8,20,.45)',1,g)+
    gloss('M-11 2 C-13 12 -10 22 -4 27',4,.65)+circ(8,24,3.4,'rgba(255,255,255,.5)'); }

  /* Femur: head and neck, greater trochanter, shaft with a lit ridge,
     medial and lateral condyles. */
  function boneI(fill){ var n=neut(fill), b=n?'url(#hcNeutral)':'url(#hcBone)',
        dark=n?'rgba(24,11,36,.5)':'rgba(122,96,72,.75)';
    return shadow(2,42,24)+
    P('M-6 -30 C-2 -24 2 -20 5 -14 L8 20 C13 20 17 24 16 31 C15 38 8 40 5 35 '+
      'C3 39 -4 40 -7 35 C-10 29 -7 22 -3 20 L-6 -12 C-10 -14 -14 -18 -15 -24 '+
      'C-22 -22 -27 -28 -24 -35 C-21 -42 -10 -41 -6 -30 Z',dark,1.2,b)+
    P('M5 -34 C11 -36 15 -31 13 -24 C12 -19 8 -16 5 -14 C3 -20 3 -28 5 -34 Z',dark,1,b)+
    P('M-1 -12 C1 0 2 10 3 20',dark,1.6,'none','opacity=".55"')+
    gloss('M-4 -14 C-3 0 -2 10 -1 20',3.4,.7)+
    P('M-22 -36 C-19 -39 -14 -39 -11 -36',dark,1.6,'none')+
    P('M-6 30 C-2 27 3 27 6 31 M8 29 C11 27 14 28 15 31',dark,1.5,'none'); }

  /* Liver, anterior: the big right lobe on the viewer's left, falciform
     ligament, inferior vena cava above, gallbladder tucked under the
     right lobe. */
  function liverI(fill){ var n=neut(fill), b=n?'url(#hcNeutral)':'url(#hcLiver)',
        dark=n?'rgba(24,11,36,.55)':'rgba(70,20,22,.75)';
    return shadow(0,30,38)+
    P('M-8 -30 L-8 -42',n?'#5d5470':'#4d5f8f',9,'none')+
    P('M-42 -8 C-44 -24 -28 -32 -8 -31 C12 -30 30 -26 40 -16 C45 -10 42 -4 32 -1 '+
      'C16 4 4 6 -4 12 C-12 18 -18 26 -28 25 C-38 24 -41 8 -42 -8 Z',dark,1.2,b)+
    P('M6 -29 C7 -18 6 -6 2 6',dark,2,'none')+                        /* falciform */
    P('M-38 -16 C-24 -26 2 -29 22 -24','rgba(255,215,195,.45)',5,'none')+
    P('M-36 12 C-24 20 -10 18 0 10 C-8 22 -24 27 -34 22 Z','none',0,'rgba(60,12,16,.3)')+
    /* gallbladder, green and pear-shaped, fundus below the edge */
    P('M-16 8 C-10 6 -6 10 -7 18 C-8 28 -13 34 -18 33 C-24 32 -25 22 -22 14 C-20 10 -19 9 -16 8 Z',
      n?dark:'rgba(30,60,38,.8)',1,n?'#7a6a86':'url(#hcGall)')+
    gloss('M-19 14 C-20 20 -19 26 -16 30',2.6,.55); }

  /* Stomach: oesophagus, fundus dome, greater curvature, antrum and
     pylorus into the duodenum, rugae showing through the wall. */
  function stomachI(fill){ var n=neut(fill), b=n?'url(#hcNeutral)':'url(#hcStomach)',
        dark=n?'rgba(24,11,36,.5)':'rgba(122,58,60,.7)';
    return shadow(0,40,30)+
    P('M-8 -44 L-7 -28',n?'#7a6a86':'#d8a894',10,'none')+
    P('M30 22 C38 20 42 14 41 6',n?'#7a6a86':'#d8a894',9,'none')+
    P('M-12 -30 C-24 -34 -34 -24 -33 -10 C-32 8 -26 28 -10 36 C4 43 24 40 31 30 '+
      'C36 22 30 14 20 13 C10 12 6 6 8 -4 C10 -14 8 -24 0 -28 C-4 -30 -8 -29 -12 -30 Z',
      dark,1.2,b)+
    P('M-24 -16 C-18 -4 -18 12 -12 26 M-13 -20 C-8 -6 -8 12 -2 30 M-2 -14 C2 -2 2 8 8 14 M8 22 C14 19 21 19 27 23',
      dark,1.7,'none','opacity=".6"')+
    gloss('M-28 -18 C-29 -4 -26 12 -20 22',4.5,.4); }

  /* Lymph node in section with afferent vessels, instead of a shield. */
  function shieldI(fill,mark){ var n=neut(fill), b=n?'url(#hcNeutral)':'url(#hcNode)',
        dark=n?'rgba(24,11,36,.5)':'rgba(110,66,58,.7)', ves=n?'#7a6a86':'#9db98a';
    var s=shadow(0,38,28)+
      P('M-34 -30 C-24 -22 -18 -18 -12 -14 M30 -34 C24 -26 18 -20 12 -16 M-40 4 C-32 4 -28 4 -24 3',
        ves,4.5,'none')+
      P('M8 30 C10 38 14 42 20 45',ves,6,'none')+
      P('M-26 -12 C-20 -26 6 -30 19 -20 C31 -11 31 10 20 21 C8 33 -14 32 -23 18 '+
        'C-28 10 -29 -2 -26 -12 Z',dark,1.2,b);
    [[-15,-12,7],[2,-17,6],[16,-8,6.5],[-18,5,6],[18,9,5.5],[-6,18,6]].forEach(function(q){
      s+=circ(q[0],q[1],q[2],n?'rgba(24,11,36,.25)':'#e8c9a8',dark,.8)+
         circ(q[0],q[1],q[2]*.45,n?'rgba(230,215,235,.35)':'#f6e3c2'); });
    return s+P('M-6 -4 C2 -8 10 -4 10 4 C10 12 2 16 -4 12 C-10 8 -11 0 -6 -4 Z',
      'none',0,n?'rgba(24,11,36,.2)':'rgba(160,96,80,.5)')+gloss('M-20 -14 C-12 -22 0 -25 10 -23',4,.4); }

  /* Digital thermometer as it is actually held: metal probe tip, white
     moulded body, grey-green LCD left blank (no digits to leak), button. */
  function thermoI(fill,bulb){
    return shadow(2,42,16)+'<g transform="rotate(14)">'+
    P('M0 -46 L0 -30','url(#hcMetal)',5,'none')+circ(0,-46,3.4,'#c9ccd4','#7d828e',.8)+
    P('M-4 -32 C-9 -26 -11 -18 -11 -8 L-11 30 C-11 39 -6 43 0 43 C6 43 11 39 11 30 '+
      'L11 -8 C11 -18 9 -26 4 -32 Z','rgba(40,30,50,.55)',1.1,'url(#hcPlastic)')+
    rect(-7.5,-16,15,24,3,'#9db3a4','#5d6a62',1.2)+
    rect(-7.5,-16,15,7,3,'rgba(255,255,255,.35)','none',0)+
    circ(0,20,6.5,'#3d4a63','#232c40',1.2)+circ(-2,17.5,2,'rgba(255,255,255,.5)')+
    P('M-8 34 L8 34','rgba(90,80,100,.6)',1.6,'none')+
    gloss('M-8 -10 L-8 28',3,.8)+'</g>'; }

  /* Fingertip pulse oximeter: a real finger, hinged navy clip, dark
     screen with a plethysmograph wave and no numbers. */
  function oximeterI(){
    return shadow(0,30,36)+
    /* finger entering from the left, nail up */
    P('M-44 2 C-30 -3 -14 -4 0 -3 L16 -2 C24 -1 28 3 28 9 C28 16 22 20 12 20 '+
      'L-16 20 C-28 20 -38 18 -44 15 Z','rgba(90,50,35,.6)',1,'url(#hcSkin)')+
    P('M-40 8 C-26 5 -10 5 2 6','rgba(255,225,205,.5)',3.5,'none')+
    P('M-30 0 C-29 6 -29 12 -30 18 M-14 -2 C-13 5 -13 12 -14 19','rgba(110,64,42,.45)',1.6,'none')+
    /* clip body over the fingertip */
    P('M2 -26 C2 -33 8 -37 17 -37 L32 -37 C41 -37 45 -32 45 -24 L45 2 C45 8 40 11 33 11 '+
      'L14 11 C6 11 2 7 2 -1 Z','rgba(10,12,26,.8)',1.2,'url(#hcDevice)')+
    P('M4 14 L43 14 C44 24 40 29 31 29 L16 29 C8 29 4 24 4 14 Z','rgba(10,12,26,.8)',1.1,'#2b3550')+
    rect(9,-31,29,26,4,'#0d1622','#05090f',1.4)+
    P('M12 -12 C16 -12 17 -24 20 -24 C23 -24 23 -16 26 -14 C28 -13 29 -17 31 -17 C33 -17 34 -12 36 -12',
      '#57e6c0',2.2,'none')+
    circ(23.5,4,4.6,'#46536e','#1c2438',1.2)+
    gloss('M7 -30 L7 4',3,.45); }

  /* Stethoscope: ear tubes, Y tubing and a metal chestpiece. */
  function stethI(){
    return P('M-16 -40 C-20 -22 -14 -10 -2 -4 M16 -40 C20 -22 14 -10 2 -4','#aab0bc',4,'none')+
    ell(-17,-42,5,7,'#2c2f38')+ell(17,-42,5,7,'#2c2f38')+
    P('M0 -4 C-2 10 -10 16 -16 24 C-22 33 -16 42 -4 42 C6 42 12 38 18 32','#232733',6.5,'none')+
    P('M-1 -2 C-3 9 -10 15 -15 23','rgba(255,255,255,.35)',2,'none')+
    circ(26,28,14,'url(#hcMetal)','#6d7280',1.4)+circ(26,28,9.5,'#3a3f4c','#22262f',1)+
    circ(26,28,5,'#596174')+gloss('M18 19 C21 16 26 15 30 17',2.6,.8); }

  /* A person in scrubs at true proportions: about seven heads tall,
     shoulders, elbows at the waist, hands at mid-thigh, knees and
     ankles where they belong. fill is the scrub colour. */
  function personI(fill){ var n=neut(fill), scrub=n?'#6d5a76':fill;
    var s=shadow(0,76,26)+
    /* trousers and shoes */
    P('M-13 -6 L13 -6 L15 34 L13 68 L4 68 L0 22 L-4 68 L-13 68 L-15 34 Z',
      'rgba(15,8,22,.6)',1,scrub)+
    P('M-13 -6 L13 -6 L15 34 L13 68 L4 68 L0 22 L-4 68 L-13 68 L-15 34 Z','none',0,'rgba(10,6,26,.34)')+
    P('M-9 2 C-9 22 -8 46 -8 66 M9 2 C9 22 8 46 8 66','rgba(10,6,26,.4)',1.5,'none')+
    P('M-8 2 C-8 22 -7 46 -7 66','rgba(255,255,255,.22)',2.4,'none')+
    P('M-14 68 L-3 68 C0 68 1 72 -1 74 L-15 74 C-17 72 -16 69 -14 68 Z','rgba(40,30,50,.6)',.9,'url(#hcPlastic)')+
    P('M3 68 L14 68 C16 69 17 72 15 74 L1 74 C-1 72 0 68 3 68 Z','rgba(40,30,50,.6)',.9,'url(#hcPlastic)')+
    /* arms: sleeves to the elbow, forearms and hands */
    P('M-19 -50 C-24 -44 -25 -34 -24 -26 L-16 -24 C-15 -34 -15 -42 -14 -48 Z','rgba(15,8,22,.55)',1,scrub)+
    P('M19 -50 C24 -44 25 -34 24 -26 L16 -24 C15 -34 15 -42 14 -48 Z','rgba(15,8,22,.55)',1,scrub)+
    P('M-23 -26 L-17 -25 L-16 2 C-16 8 -13 11 -11 10 C-9 9 -10 4 -11 0 L-14 8 C-17 10 -20 7 -20 1 Z',
      'rgba(90,50,35,.55)',.9,'url(#hcSkin)')+
    P('M23 -26 L17 -25 L16 2 C16 8 13 11 11 10 C9 9 10 4 11 0 L14 8 C17 10 20 7 20 1 Z',
      'rgba(90,50,35,.55)',.9,'url(#hcSkin)')+
    /* scrub top with V-neck, chest pocket, side vents and folds */
    P('M-18 -52 C-10 -56 10 -56 18 -52 L16 -22 L15 -2 C6 1 -6 1 -15 -2 L-16 -22 Z',
      'rgba(15,8,22,.6)',1,scrub)+
    P('M8 -55 C13 -54 16 -53 18 -52 L16 -22 L15 -2 C11 -1 7 0 4 0 C7 -18 8 -38 8 -55 Z',
      'none',0,'rgba(10,6,26,.26)')+
    P('M-15 -50 C-13 -34 -13 -18 -13 -4','rgba(255,255,255,.24)',3,'none')+
    P('M-7 -55 L0 -42 L7 -55 C3 -57 -3 -57 -7 -55 Z','none',0,'url(#hcSkin)')+
    P('M-7 -55 L0 -42 L7 -55','rgba(10,6,26,.65)',2.4,'none')+
    rect(6,-34,8,9,1.5,'rgba(10,6,26,.2)','rgba(10,6,26,.45)',1)+
    P('M-12 -18 C-6 -15 6 -15 12 -18 M-11 -8 C-5 -6 5 -6 11 -8','rgba(10,6,26,.28)',1.4,'none')+
    /* neck, head, ears, short hair, quiet real features */
    rect(-4.5,-62,9,9,3,'url(#hcSkin)','none',0)+
    ell(-10,-68,2.4,4,'url(#hcSkin)')+ell(10,-68,2.4,4,'url(#hcSkin)')+
    P('M-10 -72 C-10 -82 -5 -86 0 -86 C5 -86 10 -82 10 -72 C10 -63 6 -57 0 -57 '+
      'C-6 -57 -10 -63 -10 -72 Z','rgba(90,50,35,.5)',.9,'url(#hcSkin)')+
    P('M-10 -73 C-11 -84 -5 -88 0 -88 C6 -88 11 -84 10 -73 C8 -79 4 -81 0 -81 '+
      'C-5 -81 -8 -79 -10 -73 Z','none',0,'#1d1410')+
    P('M-7 -72 C-5 -73 -3 -73 -1.5 -72 M1.5 -72 C3 -73 5 -73 7 -72','#241610',1.3,'none')+
    ell(-4.2,-69.5,1.7,1.1,'#fff6ee')+ell(4.2,-69.5,1.7,1.1,'#fff6ee')+
    circ(-4.2,-69.5,.95,'#2a180e')+circ(4.2,-69.5,.95,'#2a180e')+
    P('M0 -69 C1 -66 1 -64.5 -.5 -63.5','rgba(110,64,42,.7)',1.2,'none')+
    P('M-3 -60.5 C-1 -59.6 1 -59.6 3 -60.5','#7c4638',1.7,'none');
    return s; }

  function ecg(x,y,w,color,amp){ amp=amp||22; var u=w/100;
    return P('M'+x+' '+y+' L'+(x+18*u)+' '+y+' L'+(x+24*u)+' '+(y-amp*0.35)+' L'+(x+30*u)+' '+y+
      ' L'+(x+38*u)+' '+(y+6)+' L'+(x+46*u)+' '+(y-amp)+' L'+(x+54*u)+' '+(y+9)+
      ' L'+(x+60*u)+' '+y+' L'+(x+72*u)+' '+(y-amp*0.45)+' L'+(x+82*u)+' '+y+' L'+(x+w)+' '+y,
      color,3,'none'); }
  function wave(x,y,w,color,amp){ amp=amp||12;
    return P('M'+x+' '+y+' C'+(x+w*0.15)+' '+(y-amp)+' '+(x+w*0.35)+' '+(y-amp)+' '+(x+w*0.5)+' '+y+
      ' C'+(x+w*0.65)+' '+(y+amp)+' '+(x+w*0.85)+' '+(y+amp)+' '+(x+w)+' '+y,color,3,'none'); }

  /* Evacuated blood tube: ridged cap, glass wall, paper label, liquid
     with a meniscus and a settled cell layer. */
  function tubeI(cap,liquid){ var n=neut(cap)&&neut(liquid);
    var s=shadow(0,44,15)+
    P('M-11 -20 L11 -20 L11 30 C11 39 6 43 0 43 C-6 43 -11 39 -11 30 Z',
      'rgba(210,225,235,.75)',1.4,'url(#hcGlass)');
    if(!n) s+=P('M-9 8 C-4 5 4 5 9 8 L9 30 C9 37 5 41 0 41 C-5 41 -9 37 -9 30 Z','none',0,
                 /ffc4a3/.test(liquid)?'#d99a4e':'#7e1c26')+
              P('M-9 24 L9 24 L9 30 C9 37 5 41 0 41 C-5 41 -9 37 -9 30 Z','none',0,'rgba(50,6,12,.55)');
    s+=rect(-11,-8,15,30,1.5,'rgba(246,242,236,.94)','rgba(90,80,90,.5)',.8)+
       P('M-8 -2 L1 -2 M-8 4 L1 4 M-8 10 L-2 10','rgba(90,90,110,.65)',1.7,'none')+
       P('M-8 16 L-8 20 M-5 16 L-5 20 M-2.5 16 L-2.5 20 M0 16 L0 20','#3a3a46',1.4,'none')+
       rect(-13,-40,26,21,4,n?'#6d5a76':cap,'rgba(20,10,26,.6)',1.1);
    for(var x=-10;x<=10;x+=3.3) s+=ln(x,-38,x,-21,'rgba(0,0,0,.28)',1.5);
    return s+gloss('M7 -16 L7 32',3,.75)+P('M-13 -40 L13 -40','rgba(255,255,255,.45)',2.4,'none'); }

  /* Capsule with a seam, gloss and a scored tablet beside it. */
  function pillI(a,b){
    return shadow(0,26,34)+
    '<g transform="rotate(-24)">'+
    P('M-36 -11 L0 -11 L0 11 L-36 11 C-44 11 -48 6 -48 0 C-48 -6 -44 -11 -36 -11 Z',
      'rgba(20,10,26,.5)',1,a)+
    P('M0 -12 L34 -12 C42 -12 46 -7 46 0 C46 7 42 12 34 12 L0 12 Z','rgba(20,10,26,.5)',1,b)+
    P('M-42 -5 C-24 -9 16 -9 38 -5','rgba(255,255,255,.75)',4.5,'none')+
    P('M-40 7 C-20 11 18 11 40 6','rgba(20,8,26,.3)',4,'none')+
    ln(0,-12,0,12,'rgba(20,10,26,.45)',2)+'</g>'+
    ell(24,26,17,8,'#4a3358')+ell(24,22,17,8.5,'url(#hcPlastic)','rgba(80,70,90,.6)',1)+
    P('M10 22 L38 22','rgba(110,100,120,.75)',1.8,'none'); }

  /* Graduated measuring jug: spout, handle, moulded ticks, no digits. */
  function jugI(fill){ var s=shadow(0,44,30)+
    P('M26 -22 C42 -20 46 -6 42 6 C39 16 32 20 27 20','rgba(200,218,230,.85)',5,'none')+
    P('M-30 -34 L-20 -28 L24 -28 L28 34 C28 41 22 44 14 44 L-14 44 C-22 44 -26 41 -26 34 Z',
      'rgba(205,224,238,.9)',1.8,'url(#hcGlass)')+
    P('M-24 4 C-12 0 8 8 26 3 L27 34 C27 39 21 42 13 42 L-13 42 C-20 42 -24 39 -24 33 Z',
      'none',0,'rgba(92,140,190,.62)')+
    P('M-24 4 C-12 0 8 8 26 3','rgba(220,240,255,.85)',2.2,'none');
    for(var i=0;i<6;i++){ var y=-18+i*10; s+=ln(12,y,i%2?20:24,y,'rgba(225,238,248,.85)',1.8); }
    return s+gloss('M-20 -22 L-19 30',3.6,.65); }

  /* Digital floor scale in perspective, display left blank. */
  function scaleI(face){
    return shadow(0,36,42)+
    P('M-34 -18 L34 -18 L46 24 C47 30 42 34 34 34 L-34 34 C-42 34 -47 30 -46 24 Z',
      'rgba(18,12,30,.7)',1.2,'#39415a')+
    P('M-34 -22 L34 -22 L45 20 C46 26 41 30 34 30 L-34 30 C-41 30 -46 26 -45 20 Z',
      'rgba(18,12,30,.6)',1,'url(#hcDevice)')+
    rect(-15,-18,30,12,3,'#9db3a4','#10161f',1.4)+
    rect(-15,-18,30,4,2,'rgba(255,255,255,.35)','none',0)+
    P('M-30 2 L-8 2 L-7 24 L-34 24 Z M8 2 L30 2 L34 24 L7 24 Z','none',0,'rgba(200,215,235,.16)')+
    P('M-34 -20 L30 -20','rgba(255,255,255,.4)',2.6,'none'); }

  /* Thyroid wrapped on the ringed trachea, for the endocrine card. */
  function thyroidI(n){ var b=n?'url(#hcNeutral)':'url(#hcNode)',
        dark=n?'rgba(24,11,36,.5)':'rgba(116,52,52,.75)', s=shadow(0,40,26)+
      P('M0 -46 L0 42',n?'#7a6a86':'#d9b8a6',15,'none');
    for(var y=-44;y<42;y+=6) s+=P('M-7.5 '+y+' C-3 '+(y+2.4)+' 3 '+(y+2.4)+' 7.5 '+y,
      n?'rgba(24,11,36,.5)':'rgba(120,80,70,.75)',1.8,'none');
    return s+
      P('M-5 -22 C-20 -28 -30 -14 -28 4 C-26 22 -16 34 -8 32 C-2 30 -2 18 -3 4 C-4 -8 -4 -16 -5 -22 Z',dark,1.2,b)+
      P('M5 -22 C20 -28 30 -14 28 4 C26 22 16 34 8 32 C2 30 2 18 3 4 C4 -8 4 -16 5 -22 Z',dark,1.2,b)+
      P('M-6 10 C0 7 0 7 6 10 L6 20 C0 17 0 17 -6 20 Z',dark,1,b)+
      gloss('M-22 -12 C-24 0 -22 14 -17 24',3.6,.4)+gloss('M22 -12 C24 0 22 14 17 24',3,.3); }

  /* Skeletal muscle: tendon, fusiform belly, fascicles along its length. */
  function muscleI(n){ var b=n?'url(#hcNeutral)':'url(#hcMuscle)',
        dark=n?'rgba(24,11,36,.55)':'rgba(92,22,28,.75)';
    var s=shadow(0,34,36)+
      P('M-46 6 C-38 2 -32 0 -26 -1 M46 10 C38 8 32 7 27 6',n?'#8a7694':'#e6d6c2',5,'none')+
      P('M-30 0 C-18 -20 8 -26 24 -14 C34 -6 34 8 24 16 C8 28 -18 24 -30 8 C-34 3 -34 4 -30 0 Z',
        dark,1.2,b);
    [-14,-7,0,7,14].forEach(function(o){
      s+=P('M-28 '+(4+o*.25)+' C-10 '+(o-2)+' 12 '+(o+2)+' 28 '+(5+o*.3),dark,1.5,'none','opacity=".6"'); });
    return s+gloss('M-20 -12 C-6 -20 10 -20 20 -14',4.5,.4); }

  /* Skin in section: epidermis, dermis, hair shaft and follicle, sebaceous
     gland, sweat coil, vessel and subcutaneous fat. */
  function skinI(n){ var s='';
    s+=rect(-40,-30,80,10,2,n?'#8a7694':'#c98a68','none',0)+
       rect(-40,-20,80,34,0,n?'#6d5a76':'#e0aa8c','none',0)+
       rect(-40,14,80,20,2,n?'#5a4766':'#e8c46a','none',0);
    [[-30,24,9],[-10,27,10],[12,24,9],[31,27,8]].forEach(function(q){
      s+=ell(q[0],q[1],q[2],7,n?'rgba(24,11,36,.25)':'#f2d284',n?'none':'rgba(170,130,50,.7)',1); });
    s+=P('M-40 -20 C-28 -25 -20 -16 -10 -20 C0 -24 8 -16 18 -20 C27 -23 34 -18 40 -20',
         n?'rgba(24,11,36,.5)':'rgba(140,80,58,.8)',2,'none')+
       /* hair, follicle and sebaceous gland */
       P('M-14 -48 C-16 -34 -15 -18 -10 2','#241610',3.4,'none')+
       P('M-16 -12 C-10 -14 -6 -6 -7 4 C-8 12 -13 15 -16 11 C-19 6 -19 -6 -16 -12 Z',
         n?'rgba(24,11,36,.5)':'rgba(130,74,58,.8)',1,n?'#7a6a86':'#d1916f')+
       ell(2,-6,8,11,n?'#7a6a86':'#eccd8e',n?'none':'rgba(170,130,60,.8)',1)+
       /* sweat gland coil and duct, a capillary loop */
       P('M24 -28 C20 -16 30 -12 24 -4',n?'#cbb8cc':'#b06a5e',2.4,'none')+
       P('M16 8 C22 2 32 4 32 10 C32 17 20 18 18 12 C16 7 24 5 27 9',
         n?'#cbb8cc':'#a85a52',3.4,'none')+
       P('M-34 12 C-28 4 -34 -4 -30 -14 M-26 12 C-24 4 -28 -4 -26 -13',
         n?'#5d5470':'#a8323a',2.6,'none');
    return s+rect(-40,-30,80,64,3,'none','rgba(20,10,26,.55)',1.2); }

  /* Pancreas: head in the duodenal curve, lobulated body and tail. */
  function pancreasI(n){ var b=n?'url(#hcNeutral)':'url(#hcStomach)',
        dark=n?'rgba(24,11,36,.5)':'rgba(132,78,58,.75)';
    var s=shadow(0,34,38)+
      P('M-30 -26 C-44 -18 -46 8 -36 22 C-28 33 -16 34 -8 28',n?'#7a6a86':'#d8a894',10,'none')+
      P('M-34 6 C-36 -8 -24 -16 -12 -12 C4 -7 18 -16 32 -20 C42 -23 47 -16 42 -9 '+
        'C34 1 16 2 2 8 C-10 13 -14 24 -24 23 C-32 22 -33 15 -34 6 Z',dark,1.2,b);
    [[-24,0],[-12,-4],[0,-2],[13,-7],[26,-12],[-18,12],[-2,9],[14,3]].forEach(function(q){
      s+=P('M'+(q[0]-6)+' '+q[1]+' C'+(q[0]-2)+' '+(q[1]-5)+' '+(q[0]+5)+' '+(q[1]-4)+' '+(q[0]+7)+' '+q[1],
           dark,1.3,'none','opacity=".6"'); });
    return s+gloss('M-26 -8 C-10 -13 12 -16 30 -19',3.6,.45); }

  /* Ovum with its zona and corona, and spermatozoa at true relative
     scale of shape if not of size. */
  function reproI(n){ var s=shadow(-6,36,30);
    for(var i=0;i<26;i++){ var a=i/26*Math.PI*2;
      s+=circ(-10+Math.cos(a)*27,Math.sin(a)*27,4.6,n?'#7a6a86':'#d99a7e',
              n?'none':'rgba(130,74,58,.6)',.7); }
    s+=circ(-10,0,24,n?'url(#hcNeutral)':'url(#hcStomach)',n?'rgba(24,11,36,.5)':'rgba(140,80,62,.8)',2.4)+
       circ(-16,-4,8,n?'rgba(24,11,36,.3)':'rgba(170,96,80,.55)')+
       gloss('M-26 -14 C-20 -20 -12 -22 -5 -21',4,.5);
    [[34,-22,28],[40,6,34],[30,30,24]].forEach(function(q){
      s+=ell(q[0],q[1],6.5,4,n?'#cbb8cc':'#e8c4ae',n?'none':'rgba(130,80,64,.7)',.9)+
         P('M'+(q[0]+6)+' '+q[1]+' C'+(q[0]+14)+' '+(q[1]-7)+' '+(q[0]+20)+' '+(q[1]+6)+' '+
           (q[0]+q[2]*.7)+' '+(q[1]-3),n?'#cbb8cc':'#d8a894',2.2,'none'); });
    return s; }

  /* One red cell: biconcave disc, pale centre, lit rim. */
  function rbcI(x,y,r,n,rot){
    return '<g transform="translate('+x+' '+y+') rotate('+(rot||0)+')">'+
      ell(0,0,r,r*.82,n?'url(#hcNeutral)':'url(#hcRBC)','rgba(70,10,16,.65)',1)+
      ell(0,0,r*.46,r*.34,n?'rgba(24,11,36,.3)':'rgba(232,150,130,.85)')+
      P('M'+(-r*.7)+' '+(-r*.45)+' C'+(-r*.3)+' '+(-r*.78)+' '+(r*.2)+' '+(-r*.8)+' '+(r*.55)+' '+(-r*.6),
        'rgba(255,215,200,.7)',2.2,'none')+'</g>'; }

  var diagrams = {};

  /* ---------------- vitals dashboard ---------------- */
  diagrams.vitals = {
    title:'Vital signs at a glance',
    alt:'Four monitor cards: resting heart rate 60 to 100 a minute, breathing 12 to 18 a minute (some sources teach 12 to 20), temperature about 98.6 degrees Fahrenheit with fever at 100.4 or higher, and oxygen saturation 95 to 100 percent.',
    blankAlt:'Unlabelled monitor cards with an anatomical heart, lungs, a digital thermometer and a fingertip pulse oximeter.',
    caption:'Usual resting adult ranges. Athletes can run lower, oximeters can read a few points off, and a trend plus symptoms often matter more than one number.',
    svg:function(L){
      var s=open(), cells=[
        {x:22,y:22,a:C.rose, icon:G(74,76,0.95,heartI(C.rose)), trace:ecg(44,150,184,C.rose,16),
         name:'Heart rate', val:'60–100 / min', note:'resting adult'},
        {x:270,y:22,a:C.peri, icon:G(322,76,0.95,lungsI(C.peri)), trace:wave(292,148,184,C.peri,10),
         name:'Breathing', val:'12–18 / min', note:'some teach 12–20'},
        {x:22,y:188,a:C.peach, icon:G(74,242,0.9,thermoI(C.roseDeep)), trace:wave(44,314,184,C.peach,7),
         name:'Temperature', val:'~98.6°F · 37°C', note:'fever ≥ 100.4°F'},
        {x:270,y:188,a:C.mint, icon:G(324,246,0.92,oximeterI()), trace:ecg(292,316,184,C.mint,13),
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
      /* A real aneroid sphygmomanometer: white dial with tick marks
         (needle only once labelled, digits never), rubber tubing, a
         navy fabric cuff with hook-and-loop panel on the upper arm,
         inflation bulb and valve, stethoscope chestpiece in the
         antecubital fossa. */
      s+=P('M118 92 C146 116 142 146 128 172 M66 240 C48 224 46 200 58 182','#232733',5.5,'none')+
        P('M118 92 C146 116 142 146 128 172','rgba(255,255,255,.3)',1.8,'none')+
        /* arm: sleeve, upper arm, elbow, forearm and hand */
        P('M70 104 C82 98 110 98 122 104 L124 132 L68 132 Z','rgba(15,8,22,.6)',1,'#4a6a8a')+
        P('M72 128 L120 128 L118 222 C117 240 112 254 106 264 L106 282 C106 292 100 297 94 297 '+
          'C86 297 82 291 83 282 L84 266 C78 254 74 240 73 222 Z','rgba(90,50,35,.6)',1,'url(#hcSkin)')+
        P('M89 282 L89 294 M96 283 L96 296 M102 282 L102 293','rgba(110,64,42,.6)',1.7,'none')+
        P('M84 268 C78 272 77 280 82 284','rgba(90,50,35,.6)',1.4,'url(#hcSkin)')+
        P('M80 218 C80 242 82 262 86 276','rgba(255,225,205,.45)',4,'none')+
        P('M84 288 C86 282 90 280 94 282 M80 220 C90 216 104 216 114 221','rgba(110,64,42,.55)',1.8,'none')+
        /* cuff, wrapped, with seams and the hook-and-loop strip */
        P('M62 144 C62 138 68 135 76 135 L116 135 C126 135 130 139 130 146 L130 198 '+
          'C130 206 124 210 114 210 L76 210 C67 210 62 206 62 199 Z','rgba(8,10,24,.85)',1.3,'url(#hcCuff)')+
        rect(96,140,26,65,4,'rgba(190,205,230,.28)','rgba(10,14,30,.6)',1)+
        P('M66 144 L66 202 M126 144 L126 202','rgba(220,232,250,.55)',1.6,'none','stroke-dasharray="4 4"')+
        P('M62 154 C84 148 108 148 130 154 M62 194 C84 200 108 200 130 194','rgba(6,8,20,.5)',2.4,'none')+
        P('M72 140 C70 164 70 186 73 206','rgba(255,255,255,.3)',5,'none')+
        /* inflation bulb with metal valve */
        ell(52,262,15,21,'#262b38','rgba(5,6,14,.9)',1.2)+
        P('M44 248 C42 258 43 270 47 278','rgba(255,255,255,.4)',4,'none')+
        rect(60,232,9,16,3,'url(#hcMetal)','#6d7280',1)+circ(74,240,6,'url(#hcMetal)','#6d7280',1.1)+
        /* stethoscope chestpiece under the cuff edge */
        P('M128 224 C148 238 152 264 142 292','#232733',5,'none')+
        circ(122,222,14,'url(#hcMetal)','#6d7280',1.4)+circ(122,222,9.5,'#3a3f4c','#22262f',1)+
        circ(122,222,5,'#596174')+
        /* aneroid dial: bezel, glass, ticks, hub */
        circ(96,62,44,'url(#hcMetal)','#5d6372',1.6)+circ(96,62,38,'#f4f1ea','#8a8f9c',1.2);
      for(var ti=0;ti<=30;ti++){ var ta=(135+ti*9)*Math.PI/180, tl=ti%5?4.5:8;
        s+=ln((96+Math.cos(ta)*(36-tl)).toFixed(1),(62+Math.sin(ta)*(36-tl)).toFixed(1),
              (96+Math.cos(ta)*36).toFixed(1),(62+Math.sin(ta)*36).toFixed(1),
              ti%5?'#7a7f8c':'#2c3040',ti%5?1.2:2.2); }
      s+=P('M68 38 C78 30 94 27 106 31','rgba(255,255,255,.85)',6,'none');
      if(L) s+=ln(96,62,120,40,'#b02a32',3.6)+circ(96,62,5.5,'#2c3040','#12151f',1)+
        T(96,318,'systolic = squeeze',{size:13,fill:C.ink,weight:800})+
        T(96,338,'diastolic = relax',{size:13,fill:C.muted,weight:700});
      else s+=circ(96,62,5.5,'#2c3040','#12151f',1);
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
        G(138,108,1.02,personI('#4a6a8a'))+
        ln(198,34,198,196,C.muted,3);
      var i; for(i=0;i<=8;i++) s+=ln(198,34+i*20.25,198+(i%2?8:13),34+i*20.25,C.muted,2.5);
      s+=G(140,198,0.72,scaleI());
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
        [thyroidI(false),'Endocrine','hormones'],
        [stomachI(C.peach),'Digestive','absorbs nutrients'],
        [kidneyI(C.roseDeep,C.card2),'Urinary','filters, makes urine'],
        [boneI(C.cream),'Skeletal','support, marrow'],
        [muscleI(false),'Muscular','movement, heat'],
        [skinI(false),'Integumentary','skin barrier'],
        [shieldI(C.mint),'Lymphatic + immune','fluid + defense'],
        [reproI(false),'Reproductive','gametes, hormones'],
        [personI('#3f7a6e'),'11 systems','one body']];
      var i,x,y;
      for(i=0;i<12;i++){ x=16+(i%3)*166; y=12+Math.floor(i/3)*87;
        s+=card(x,y,156,80,[C.rose,C.peri,C.mint,C.peach][i%4])+
          G(x+78,y+(i===11?(L?30:42):(L?24:40)),i===11?0.30:0.52,items[i][0]);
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
      /* Sectioned heart: real myocardium around four chambers, vessel
         walls with lumens, valve leaflets. Blank, the walls are a
         uniform neutral thickness and the blood has no oxygen colour,
         so neither the thickest wall nor the circuit is given away;
         labelled, the left ventricle carries its true thick wall. */
      var deoxy=L?'#3c4a78':'#463257', oxy=L?'#8e2f36':'#463257',
          deoxy2=L?'#323e66':'#3c2a4c', oxy2=L?'#7c2830':'#3c2a4c',
          wall=L?'url(#hcMuscle)':'url(#hcNeutral)',
          vIn=L?'#4d5f8f':'#5d4c6e', vOut=L?'#b8433c':'#5d4c6e',
          leaf=L?'#ecd9bd':'#a892b4';
      function vessel(d,c,w){ return P(d,'rgba(30,12,20,.75)',w+3,'none')+P(d,c,w,'none')+
        P(d,'rgba(255,225,210,.35)',Math.max(2,w*.22),'none'); }
      s+=vessel('M202 30 L202 108',vIn,16)+
        vessel('M238 104 C238 66 214 58 196 44 M238 78 C258 60 282 58 298 46',vIn,11)+
        vessel('M306 108 C306 78 322 64 340 52',vOut,10)+
        vessel('M286 104 C286 52 306 34 330 36 C356 38 362 62 360 104',vOut,15)+
        /* myocardium */
        P('M176 118 C176 94 212 86 260 93 C308 86 344 94 344 120 C344 192 324 246 274 282 '+
          'C262 290 250 288 236 278 C198 246 176 188 176 118 Z',
          L?'rgba(70,16,22,.85)':'rgba(24,11,36,.7)',1.6,wall)+
        P('M186 108 C200 96 230 92 254 96','rgba(255,215,195,.4)',5,'none')+
        /* chambers */
        P('M186 116 C186 102 204 97 226 100 C244 102 252 110 252 128 L252 158 C232 152 206 152 188 160 '+
          'C186 146 186 130 186 116 Z','rgba(20,8,18,.55)',1,deoxy)+
        P('M268 100 C296 96 330 100 334 120 C336 134 335 148 332 160 C312 152 288 152 268 158 Z',
          'rgba(20,8,18,.55)',1,oxy)+
        P('M188 178 C208 171 234 171 252 177 L252 262 C244 270 234 268 222 258 C202 242 190 212 188 178 Z',
          'rgba(20,8,18,.55)',1,deoxy2)+
        (L?P('M268 177 C284 172 302 172 314 177 C316 214 308 248 288 268 C280 274 272 272 268 264 Z',
             'rgba(20,8,18,.55)',1,oxy2)
          :P('M268 177 C288 171 314 171 332 178 C330 214 318 244 298 260 C286 269 274 270 268 262 Z',
             'rgba(20,8,18,.55)',1,oxy2))+
        /* papillary muscles and chordae, labelled only with the walls */
        (L?P('M206 252 C210 236 212 224 210 212 M238 254 C236 238 234 226 236 214',
             'rgba(236,217,189,.65)',1.6,'none')+
           P('M282 258 C284 240 285 226 284 212 M304 252 C303 236 302 224 303 212',
             'rgba(236,217,189,.65)',1.6,'none'):'');
      /* valve leaflets: tricuspid, mitral, pulmonary, aortic */
      s+=P('M196 164 C206 176 214 182 218 186 C224 180 232 172 242 164 C230 160 208 160 196 164 Z',
           'rgba(90,60,40,.6)',.9,leaf)+
         P('M280 164 C288 176 296 182 300 186 C306 178 314 170 322 164 C310 160 292 160 280 164 Z',
           'rgba(90,60,40,.6)',.9,leaf)+
         P('M226 88 C232 96 236 99 238 101 C242 97 246 93 250 88 C242 85 234 85 226 88 Z',
           'rgba(90,60,40,.6)',.8,leaf)+
         P('M274 88 C280 96 284 99 286 101 C290 97 294 93 298 88 C290 85 282 85 274 88 Z',
           'rgba(90,60,40,.6)',.8,leaf);
      if(L){
        s+=arrow(202,48,202,84,C.peri,3.5)+arrow(230,84,212,58,C.peri,3.5)+
          arrow(326,62,310,88,C.rose,3.5)+arrow(286,92,286,58,C.rose,3.5)+
          arrow(192,140,192,198,C.peri,3)+arrow(330,140,330,198,C.rose,3)+
          T(218,126,'Right',{size:13.5,weight:900})+T(218,143,'atrium',{size:13.5,weight:900})+
          T(303,126,'Left',{size:13.5,weight:900})+T(303,143,'atrium',{size:13.5,weight:900})+
          T(214,224,'Right',{size:13.5,weight:900})+T(214,241,'ventricle',{size:13.5,weight:900})+
          T(292,224,'Left',{size:13.5,weight:900})+T(292,241,'ventricle',{size:13.5,weight:900})+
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
      s+=P('M58 30 C96 66 128 92 168 116','rgba(110,66,56,.9)',29,'none')+
        P('M58 30 C96 66 128 92 168 116','#d9a88e',25,'none')+
        P('M58 30 C96 66 128 92 168 116','#8a5a44',3,'none')+
        P('M150 104 C176 96 196 96 214 104 M160 118 C150 140 148 158 152 178 M172 122 C192 132 204 148 210 168',
          '#d9a88e',13,'none');
      /* capillary net behind the sacs */
      var cap=L?'#a8323a':C.line, cap2=L?'#4d5f8f':C.line;
      s+=P('M96 318 C140 268 118 214 168 196 C220 178 214 128 268 118 C322 108 330 168 380 178 '+
          'C426 187 420 252 466 292',cap2,7,'none')+
        P('M110 330 C170 300 160 250 220 238 C282 226 286 176 344 182 C398 188 398 260 452 306',cap,7,'none');
      /* alveolar sacs */
      var sacs=[[228,112,44],[292,96,38],[178,176,42],[252,176,50],[326,164,42],
                [206,244,40],[282,240,46],[350,232,36]], i;
      for(i=0;i<sacs.length;i++)
        s+=circ(sacs[i][0],sacs[i][1],sacs[i][2],'url(#hcLung)','rgba(110,38,44,.8)',1.6)+
           circ(sacs[i][0],sacs[i][1],sacs[i][2]*0.78,'rgba(255,214,196,.35)','rgba(150,80,76,.45)',1)+
           circ(sacs[i][0]-sacs[i][2]*0.32,sacs[i][1]-sacs[i][2]*0.36,sacs[i][2]*0.2,
             'rgba(255,235,222,.5)','none',0);
      /* capillary loops wrapping the front of the sacs */
      s+=P('M150 300 C190 262 176 220 224 212 C272 204 272 156 322 150 C372 144 384 200 440 214',cap,6,'none')+
        P('M170 316 C220 292 226 252 282 248 C338 244 350 196 408 196',cap2,6,'none');
      /* red cells in the capillary */
      [[150,282],[212,242],[300,206],[384,222],[430,278]].forEach(function(p,i){
        s+=rbcI(p[0],p[1],13,!L,i*28-40); });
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
        [pancreasI(false),'Pancreas','enzymes; insulin','and glucagon',C.peach],
        [brainI(C.rose,C.bg),'Brain','needs constant','oxygen + glucose',C.rose],
        [boneI(C.cream),'Bone marrow','makes red, white','cells + platelets',C.peri],
        [thyroidI(false),'Thyroid','sets metabolic','speed',C.mint],
        [kidneyI(C.roseDeep,'#5e2b47')+P('M-24 -38 C-16 -52 -2 -58 6 -54 C16 -49 20 -42 16 -36 C4 -41 -12 -41 -24 -38 Z','rgba(130,90,40,.85)',1.2,'#d9a84e')+P('M-14 -44 C-6 -50 4 -50 10 -45','rgba(255,240,205,.6)',3,'none'),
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
      var tub=L?'#d19174':C.card3;
      s+=circ(312,78,30,C.card2,L?C.rose:C.line,3)+
        P('M292 66 C304 52 326 56 330 72 C334 88 318 100 304 94 C290 88 290 76 300 68 C312 59 328 70 322 84',
          L?'#a8323a':C.line,5,'none')+
        P('M340 88 C382 78 404 100 388 122 C374 142 348 134 340 158 C332 184 336 224 356 224 '+
          'C376 224 374 178 384 152 C392 132 414 128 438 134',tub,9,'none')+
        P('M442 74 L442 238',L?'#c47a62':C.card3,11,'none')+
        P('M340 84 C380 74 400 96 386 118','rgba(255,230,212,.55)',3,'none')+
        P('M439 78 L439 234','rgba(255,230,212,.5)',3,'none')+
        P('M282 62 C256 50 240 54 226 44 M284 96 C258 108 242 104 228 114',L?'#a8323a':C.line,7,'none');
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
      /* A cell in section: phospholipid bilayer with channel proteins,
         granular cytoplasm, nucleus with nucleolus, mitochondria with
         cristae, endoplasmic reticulum. Ions are shaded spheres. */
      s+=circ(140,180,106,'rgba(90,130,180,.13)','rgba(150,190,225,.35)',1.5)+
        circ(140,180,80,'url(#hcCell)','rgba(230,180,160,.85)',2.2)+
        circ(140,180,74,'none','rgba(230,180,160,.55)',2.2);
      for(var mi=0;mi<56;mi++){ var ma=mi/56*Math.PI*2;
        s+=circ((140+Math.cos(ma)*80).toFixed(1),(180+Math.sin(ma)*80).toFixed(1),2.6,'#e8b8a0')+
           circ((140+Math.cos(ma)*74).toFixed(1),(180+Math.sin(ma)*74).toFixed(1),2.6,'#d99a80'); }
      [0.5,2.4,4.2,5.6].forEach(function(a){   /* membrane channels */
        var cx=140+Math.cos(a)*77, cy=180+Math.sin(a)*77;
        s+='<g transform="translate('+cx.toFixed(1)+' '+cy.toFixed(1)+') rotate('+(a*57.3+90).toFixed(0)+')">'+
          rect(-8,-9,6,18,3,'#7fa8c9','rgba(20,30,50,.7)',1)+rect(2,-9,6,18,3,'#7fa8c9','rgba(20,30,50,.7)',1)+'</g>'; });
      s+=circ(140,180,31,'#4a2c58','rgba(230,180,200,.7)',2)+
        circ(140,180,27,'none','rgba(230,180,200,.4)',1.4)+
        circ(131,172,10,'#6e3a5e')+circ(128,169,3.5,'rgba(255,220,230,.6)')+
        P('M118 196 C128 188 140 200 152 192 M116 172 C126 180 140 166 156 176',
          'rgba(210,160,200,.5)',2.4,'none');
      [[96,132,-30],[188,224,24],[104,232,40]].forEach(function(q){
        s+='<g transform="translate('+q[0]+' '+q[1]+') rotate('+q[2]+')">'+
          ell(0,0,19,9,'#b06a52','rgba(90,40,34,.85)',1.4)+
          P('M-14 0 C-9 -6 -6 6 -1 0 C4 -6 7 6 12 0 C15 -3 16 0 17 0','rgba(90,40,34,.9)',2,'none')+'</g>'; });
      s+=P('M176 128 C188 122 198 130 196 142 C194 152 184 154 178 148 M84 190 C76 198 78 210 88 212',
          'rgba(220,170,180,.6)',3,'none');
      var outside=[[52,104],[96,66],[176,60],[228,104],[240,196],[206,268],[120,292],[48,252],[36,176]],
          inside=[[96,132],[182,126],[196,206],[160,240],[92,228],[78,180],[186,168]];
      function ions(list,c1){ list.forEach(function(q){
        s+=circ(q[0],q[1],8.5,L?c1:'url(#hcNeutral)','rgba(15,8,24,.6)',1)+
           circ(q[0]-3,q[1]-3,2.8,'rgba(255,255,255,.8)'); }); }
      ions(outside,'#6e8fe0'); ions(inside,'#4fbf96');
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
      function cellsI(color,n){ var t='',p=[[-22,-10],[4,-18],[26,-6],[-8,12],[20,17],[-30,16]],j;
        for(j=0;j<n;j++) t+=rbcI(p[j][0],p[j][1],15,neut(color),j*33-50);
        return t; }
      /* Neutrophil: multilobed nucleus in granular cytoplasm. */
      function wbcI(n){ var t=circ(0,0,28,n?'url(#hcNeutral)':'#e6d3c4','rgba(120,90,80,.8)',1.6),i;
        for(i=0;i<34;i++) t+=circ(((i*37)%46)-23,((i*23)%44)-22,1.7,n?'rgba(24,11,36,.3)':'rgba(176,120,110,.65)');
        t+=P('M-16 -8 C-18 -18 -6 -22 -2 -14 C2 -7 -4 -2 -10 -3 C-14 -3 -15 -5 -16 -8 Z',
             'none',0,n?'rgba(24,11,36,.4)':'#5a3a72')+
           P('M2 -12 C8 -20 20 -16 18 -7 C16 1 6 2 2 -3 Z','none',0,n?'rgba(24,11,36,.4)':'#5a3a72')+
           P('M-4 6 C2 0 14 3 12 12 C10 20 -2 20 -6 13 Z','none',0,n?'rgba(24,11,36,.4)':'#65437e')+
           P('M-2 -8 C0 -6 1 -6 3 -8 M4 -1 C4 2 4 4 5 6',n?'rgba(24,11,36,.4)':'#5a3a72',2.4,'none')+
           gloss('M-20 -16 C-14 -23 -4 -26 4 -25',4,.6);
        return t; }
      function plateletsI(n){ var t='';
        [[-26,-14],[0,-20],[26,-12],[-14,6],[14,4],[0,20],[30,18],[-32,18]].forEach(function(q,i){
          t+='<g transform="translate('+q[0]+' '+q[1]+') rotate('+(i*41)+')">'+
            ell(0,0,9,6.5,n?'url(#hcNeutral)':'#c98a7e','rgba(110,60,58,.8)',1)+
            circ(-2,0,2.2,n?'rgba(24,11,36,.3)':'#8e4a52')+circ(3,1.5,1.7,n?'rgba(24,11,36,.3)':'#8e4a52')+'</g>'; });
        return t; }
      var items=[
        [cellsI(L?C.blood:C.card3,5),'Hemoglobin','M 13–18 · F 12–16','g/dL · carries O₂',C.rose],
        [wbcI(!L),'White cells','4,500–11,000','not infection alone',C.peri],
        [plateletsI(!L),'Platelets','150,000–400,000','help form clots',C.peach],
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
      s+=G(128,150,1.35,personI(L?'#4a6a8a':C.card3))+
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
        if(i===0){ /* rod bacterium: capsule, pili, flagella, nucleoid */
          var germ='<g transform="rotate(-24)">';
          for(var pi=0;pi<22;pi++){ var pa=pi/22*Math.PI*2;
            germ+=ln((Math.cos(pa)*30).toFixed(1),(Math.sin(pa)*13).toFixed(1),
                     (Math.cos(pa)*38).toFixed(1),(Math.sin(pa)*19).toFixed(1),
                     L?'rgba(190,220,180,.8)':C.line,1.6); }
          germ+=P('M30 4 C42 -2 48 8 58 2 M28 10 C40 12 44 22 54 20',L?'rgba(190,220,180,.9)':C.line,2.2,'none')+
            P('M-30 -13 L22 -13 C31 -13 35 -7 35 0 C35 7 31 13 22 13 L-30 13 C-38 13 -42 7 -42 0 C-42 -7 -38 -13 -30 -13 Z',
              L?'rgba(40,70,44,.9)':'rgba(24,11,36,.7)',1.6,L?'#6f9a68':'url(#hcNeutral)')+
            P('M-22 0 C-14 -7 -4 6 4 -1 C10 -6 18 4 26 -2',L?'rgba(240,235,200,.9)':'rgba(220,200,225,.5)',2.6,'none')+
            P('M-34 -7 C-16 -12 12 -12 28 -7','rgba(255,255,255,.5)',4,'none')+'</g>';
          s+=G(x,y,0.78,germ); }
        else if(i===4) s+=G(x,y,0.4,personI(L?'#7a4a5e':C.card3));
        else if(!L) s+=dots([[x,y]],8,C.card3);
        else if(i===1) s+= /* droplets leaving an airway */
          G(x,y,1,P('M-30 -6 C-18 -14 -8 -12 -2 -6 C-8 2 -18 4 -30 2 Z','rgba(110,66,56,.9)',1.2,'#d9a88e')+
            dots([[10,-18],[24,-10],[14,2],[28,8],[6,16],[22,22]],4.5,'#8fc3dd')+
            P('M2 -8 L18 -14 M2 0 L20 2 M0 8 L14 18','rgba(160,205,230,.7)',2,'none'));
        else if(i===2) s+= /* hands carry it */
          G(x,y,1,P('M-8 30 L-10 2 C-18 -2 -22 -12 -18 -18 C-14 -22 -9 -18 -8 -12 L-7 -26 C-6 -32 0 -32 1 -26 '+
            'L2 -14 L4 -28 C5 -34 11 -33 11 -27 L11 -14 L14 -25 C16 -30 21 -28 20 -22 L17 -8 '+
            'C22 -12 27 -8 24 -1 C20 8 16 16 14 30 Z','rgba(90,50,35,.65)',1.2,'url(#hcSkin)')+
            P('M-6 6 C0 2 8 2 14 6 M-4 18 C2 14 9 14 13 17','rgba(110,64,42,.55)',1.8,'none'));
        else s+= /* IV catheter: a way in */
          G(x,y,1,P('M-34 22 C-16 10 6 8 34 14 L34 34 C8 30 -14 32 -34 40 Z','rgba(90,50,35,.6)',1,'url(#hcSkin)')+
            P('M-30 34 C-8 24 12 22 32 26','rgba(70,90,140,.75)',5,'none')+
            '<g transform="rotate(-18 6 18)">'+rect(-4,8,34,11,5,'rgba(210,230,240,.75)','rgba(120,140,160,.9)',1.2)+
            rect(24,6,12,15,3,'#3f7a68','rgba(20,50,44,.8)',1)+ln(-4,13.5,-22,13.5,'#c9ccd4',2.4)+'</g>'+
            P('M36 8 C44 -6 40 -20 30 -30','rgba(200,220,235,.85)',4,'none'));
        if(L) s+=T(x,172,names[i][0],{size:13,weight:900})+
          (names[i][1]?T(x,190,names[i][1],{size:13,weight:900}):'');
      }
      if(L) s+=P('M198 88 L226 120 M226 88 L198 120',C.mint,6,'none');
      /* sanitizer bottle and hands panel */
      s+=card(56,232,408,104,L?C.mint:C.line)+
        /* pump sanitizer bottle: translucent body, gel, label, nozzle */
        P('M96 282 C96 274 102 270 110 269 L126 269 C134 270 140 274 140 282 L140 322 '+
          'C140 329 135 332 128 332 L108 332 C101 332 96 329 96 322 Z',
          'rgba(205,224,238,.9)',1.6,'url(#hcGlass)')+
        P('M98 292 C110 288 126 296 138 291 L138 322 C138 328 134 330 128 330 L108 330 '+
          'C102 330 98 328 98 322 Z','none',0,L?'rgba(110,200,180,.55)':'rgba(140,120,160,.4)')+
        rect(103,296,30,26,3,'rgba(246,244,240,.95)','rgba(90,90,100,.5)',.8)+
        P('M118 301 L118 313 M112 307 L124 307',L?'#2e7a68':'#6d5a76',4,'none')+
        rect(110,258,16,12,2,'url(#hcPlastic)','#8a8496',1)+
        P('M118 258 L118 248 L144 248 C148 248 149 251 148 254 L140 254 L140 250',
          '#e8e4ee',6,'none')+
        P('M101 278 L101 324','rgba(255,255,255,.75)',3.4,'none');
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
        P('M196 132 C250 118 282 140 330 128','rgba(60,20,26,.9)',21,'none')+
        P('M196 132 C250 118 282 140 330 128',L?'#b8433c':C.card3,17,'none')+
        P('M196 128 C250 114 282 136 330 124','rgba(255,220,205,.45)',4,'none')+
        P('M196 178 C250 196 288 176 330 190','rgba(24,30,60,.9)',16,'none')+
        P('M196 178 C250 196 288 176 330 190',L?'#4d5f8f':C.card3,12,'none');
      /* tissue cells */
      var cells=[[382,96],[438,82],[466,138],[372,164],[428,168],[386,226],[452,222]], i;
      for(i=0;i<cells.length;i++)
        s+=circ(cells[i][0],cells[i][1],27,L?'url(#hcCell)':'#3d2150',L?'rgba(230,180,160,.8)':C.line,2)+
           circ(cells[i][0],cells[i][1],10.5,L?'#4a2c58':C.card2,L?'rgba(230,180,200,.6)':'none',1.4)+
           circ(cells[i][0]-3,cells[i][1]-3,3.4,L?'#6e3a5e':C.card3)+
           P('M'+(cells[i][0]-18)+' '+(cells[i][1]-14)+' C'+(cells[i][0]-10)+' '+(cells[i][1]-22)+' '+
             (cells[i][0]+2)+' '+(cells[i][1]-24)+' '+(cells[i][0]+10)+' '+(cells[i][1]-20),
             'rgba(255,225,210,.4)',3.4,'none');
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
        G(260,154,1.28,personI(L?'#4a6a8a':C.card3));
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
        [/* face with one-sided droop: brow, eyelid and mouth corner */
         P('M-24 -6 C-25 -28 -13 -40 0 -40 C13 -40 25 -28 24 -6 C23 16 14 34 0 34 '+
           'C-14 34 -23 16 -24 -6 Z','rgba(90,50,35,.6)',1.1,'url(#hcSkin)')+
         ell(-25,0,4.5,8,'url(#hcSkin)')+ell(25,0,4.5,8,'url(#hcSkin)')+
         P('M-24 -10 C-26 -32 -13 -44 0 -44 C14 -44 26 -32 24 -10 C20 -22 10 -27 0 -27 '+
           'C-11 -27 -20 -22 -24 -10 Z','none',0,'#1d1410')+
         P('M-17 -13 C-12 -16 -6 -16 -3 -14 M4 -10 C9 -12 14 -11 17 -8','#241610',2.6,'none')+
         ell(-10,-6,5,3.2,'#fff6ee')+ell(11,-4,5,2.2,'#fff6ee')+
         circ(-10,-6,2.7,'#2a180e')+circ(11,-4,2.4,'#2a180e')+
         P('M-15 -8 C-11 -10 -6 -10 -5 -8 M6 -5 C10 -7 15 -6 16 -4','rgba(60,36,26,.8)',1.8,'none')+
         P('M0 -6 C2 2 3 7 0 10 C-2 12 -5 11 -6 9','rgba(110,64,42,.75)',2,'none')+
         P('M-13 20 C-6 16 2 16 7 19 C12 22 13 27 9 30','#7c4638',3.2,'none')+
         P('M-18 8 C-14 14 -13 18 -13 20 M16 12 C15 18 13 23 10 28','rgba(110,64,42,.5)',1.8,'none'),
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
