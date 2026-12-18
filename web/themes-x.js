/* Seven extra styles adapted from the uploaded design handoffs (colours, type and layout DNA only; no photos).
   Secondary text colours were darkened/lightened where needed to keep at least 4.5:1 contrast on their backgrounds. */
Object.assign(window.THEMES,{
 x_atlas:{id:'x_atlas',name:'Atlas Editorial',note:'Warm paper, terracotta, Fraunces',dark:false,pattern:'none',body:"'Inter Tight', 'Inter', sans-serif",display:"'Fraunces', serif",displayWeight:400,radius:6,
  bg:'#f1ece2',bgTop:'#e8e1d3',card:'#f7f3ec',cardSolid:'#f7f3ec',line:'#ddd4c3',ink:'#1a1714',ink2:'#5e574e',accent:'#b65340',accentInk:'#ffffff',soft:'rgba(182,83,64,.12)',
  cta:'#1a1714',ctaInk:'#f1ece2',cta2:'#e8e1d3',cta2Ink:'#1a1714',title:'#1a1714',sky1:'#d8d2c4',sky2:'#f1ece2',silhouette:'#b65340',glow:'#e9b9a8',tabBg:'rgba(241,236,226,.94)',pageAuto:'cream'},
 x_breathe:{id:'x_breathe',name:'Breathe',note:'Cream & sage, a soft breathing orb',dark:false,pattern:'none',body:"'Inter', sans-serif",display:"'Fraunces', serif",displayWeight:300,radius:24,
  bg:'#f4ede1',bgTop:'#f4ede1',card:'#fff8ec',cardSolid:'#fff8ec',line:'#e8dcc4',ink:'#2b261e',ink2:'#6e675b',accent:'#5f7357',accentInk:'#ffffff',soft:'rgba(111,132,102,.14)',
  cta:'#2b261e',ctaInk:'#f4ede1',cta2:'#fff8ec',cta2Ink:'#2b261e',title:'#2b261e',sky1:'#f1c9a8',sky2:'#e8a87c',silhouette:'#b97f5a',glow:'#f1c9a8',tabBg:'rgba(244,237,225,.94)',pageAuto:'cream',orb:['#fff','#f1c9a8','#e8a87c','#b97f5a']},
 x_breathe_night:{id:'x_breathe_night',name:'Breathe Night',note:'Sleep-story blue with apricot',dark:true,stars:true,pattern:'none',body:"'Inter', sans-serif",display:"'Fraunces', serif",displayWeight:300,radius:24,
  bg:'#0e1124',bgTop:'#1e2238',card:'rgba(58,52,88,.55)',cardSolid:'#262a46',line:'rgba(244,237,225,.14)',ink:'#f4ede1',ink2:'#b9b2c8',accent:'#e8a87c',accentInk:'#1e2238',soft:'rgba(232,168,124,.16)',
  cta:'#f4ede1',ctaInk:'#1e2238',cta2:'rgba(255,255,255,.08)',cta2Ink:'#f4ede1',title:'#f4ede1',sky1:'#3a3458',sky2:'#1e2238',silhouette:'#0e1124',glow:'#e8a87c',tabBg:'rgba(30,34,56,.9)',pageAuto:'dusk',glass:true,
  mesh:'radial-gradient(60% 40% at 90% 5%, rgba(232,168,124,.28), transparent 70%), linear-gradient(180deg,#1e2238,#0e1124)',orb:['#fff','#f1c9a8','#e8a87c','#3a3458']},
 x_roastery:{id:'x_roastery',name:'Roastery',note:'Cream, roasted brown, crema',dark:false,pattern:'none',body:"'Inter', sans-serif",display:"'Lora', serif",displayWeight:500,radius:14,
  bg:'#f3e9d8',bgTop:'#e6d8bf',card:'#ffffff',cardSolid:'#ffffff',line:'#e2d3b9',ink:'#2a1812',ink2:'#6b5246',accent:'#5a3220',accentInk:'#f3e9d8',soft:'rgba(200,144,96,.18)',
  cta:'#3a1f0e',ctaInk:'#f3e9d8',cta2:'#e6d8bf',cta2Ink:'#3a1f0e',title:'#3a1f0e',sky1:'#3a1f0e',sky2:'#5a3220',silhouette:'#c89060',glow:'#c89060',tabBg:'rgba(243,233,216,.95)',pageAuto:'sepia',heroCard:true},
 x_drift:{id:'x_drift',name:'Drift',note:'Night glass, sun & terracotta, Cormorant',dark:true,pattern:'none',body:"'Inter', sans-serif",display:"'Cormorant Garamond', serif",displayWeight:500,radius:18,glass:true,
  bg:'#0E1018',bgTop:'#1A1622',card:'rgba(255,255,255,.07)',cardSolid:'#1A1622',line:'rgba(255,255,255,.12)',ink:'#FFFFFF',ink2:'rgba(255,255,255,.66)',accent:'#F7C878',accentInk:'#0E1018',soft:'rgba(247,200,120,.14)',
  cta:'#FFFFFF',ctaInk:'#000000',cta2:'rgba(255,255,255,.1)',cta2Ink:'#FFFFFF',title:'#FFFFFF',sky1:'#110A14',sky2:'#1A1622',silhouette:'#0E1018',glow:'#D2785B',tabBg:'rgba(20,12,18,.78)',pageAuto:'night',
  mesh:'radial-gradient(60% 40% at 0% 0%, rgba(210,120,91,.25), transparent 70%), radial-gradient(50% 40% at 100% 30%, rgba(90,138,168,.22), transparent 70%), linear-gradient(180deg,#0E1018,#1A1622)'},
 x_lantern:{id:'x_lantern',name:'Lantern',note:'Deep eggplant, ember glow',dark:true,stars:true,pattern:'none',body:"'Inter', sans-serif",display:"'Fraunces', serif",displayWeight:500,radius:12,
  bg:'#1a1424',bgTop:'#251c34',card:'#251c34',cardSolid:'#251c34',line:'#322441',ink:'#f4ecd8',ink2:'#c4b9d4',accent:'#e8965a',accentInk:'#1a1424',soft:'rgba(232,150,90,.16)',
  cta:'#e8965a',ctaInk:'#1a1424',cta2:'#251c34',cta2Ink:'#f4ecd8',title:'#f4ecd8',sky1:'#322441',sky2:'#1a1424',silhouette:'#1a1424',glow:'#e0c068',tabBg:'rgba(37,28,52,.94)',pageAuto:'dusk'},
 x_lineage:{id:'x_lineage',name:'Lineage',note:'Gallery paper, ink & bronze',dark:false,pattern:'none',body:"'Inter Tight', 'Inter', sans-serif",display:"'Cormorant Garamond', serif",displayWeight:500,radius:4,
  bg:'#FAF8F4',bgTop:'#EDE7DA',card:'#FFFFFF',cardSolid:'#FFFFFF',line:'#E4DFD4',ink:'#1C1C1A',ink2:'#5f5c58',accent:'#8C6D4B',accentInk:'#FFFFFF',soft:'rgba(140,109,75,.12)',
  cta:'#1C1C1A',ctaInk:'#FAF8F4',cta2:'#EDE7DA',cta2Ink:'#1C1C1A',title:'#1C1C1A',sky1:'#EDE7DA',sky2:'#D8D2C4',silhouette:'#8C6D4B',glow:'#C4A274',tabBg:'rgba(250,248,244,.95)',pageAuto:'white'},
 x_salt:{id:'x_salt',name:'Salt & Slow',note:'Warm cream, terracotta, handwritten notes',dark:false,pattern:'none',body:"'DM Sans', sans-serif",display:"'Playfair Display', serif",displayWeight:500,radius:18,hand:"'Caveat', cursive",
  bg:'#fbf2e3',bgTop:'#f6e8d0',card:'#ffffff',cardSolid:'#ffffff',line:'#eadbc0',ink:'#2a1b10',ink2:'#6e5a49',accent:'#b8421f',accentInk:'#ffffff',soft:'rgba(200,74,35,.11)',
  cta:'#c84a23',ctaInk:'#ffffff',cta2:'#f6e8d0',cta2Ink:'#2a1b10',title:'#2a1b10',sky1:'#f6e8d0',sky2:'#e9c9a0',silhouette:'#5d6b3d',glow:'#f6e8d0',tabBg:'rgba(251,242,227,.95)',pageAuto:'cream'}
});
Object.assign(window.PRESETS,{
 x_atlas:{label:'Atlas',theme:'x_atlas',homeLayout:'editorial',nav:'classic',tabSet:'athar',frame:'minimal',pageColor:'auto',readMode:'text'},
 x_breathe:{label:'Breathe',theme:'x_breathe',homeLayout:'orb',nav:'classic',tabSet:'athar',frame:'minimal',pageColor:'auto',readMode:'text'},
 x_breathe_night:{label:'Breathe Night',theme:'x_breathe_night',homeLayout:'orb',nav:'skies',tabSet:'athar',frame:'minimal',pageColor:'auto',readMode:'text'},
 x_roastery:{label:'Roastery',theme:'x_roastery',homeLayout:'bento',nav:'floating',tabSet:'athar',frame:'classic',pageColor:'auto',readMode:'printed'},
 x_drift:{label:'Drift',theme:'x_drift',homeLayout:'cover',nav:'skies',tabSet:'athar',frame:'minimal',pageColor:'auto',readMode:'printed'},
 x_lantern:{label:'Lantern',theme:'x_lantern',homeLayout:'grid',nav:'floating',tabSet:'athar',frame:'minimal',pageColor:'auto',readMode:'text'},
 x_lineage:{label:'Lineage',theme:'x_lineage',homeLayout:'cover',nav:'classic',tabSet:'athar',frame:'minimal',pageColor:'auto',readMode:'printed'},
 x_salt:{label:'Salt & Slow',theme:'x_salt',homeLayout:'timeline',nav:'floating',tabSet:'athar',frame:'minimal',pageColor:'auto',readMode:'text'}
});
['x_atlas','x_breathe','x_breathe_night','x_roastery','x_drift','x_lantern','x_lineage'].forEach(k=>THEMES[k].italic=true);
/* Second set: Sidereal, Spark, Swell, Vault (colours, type and layout DNA only; no photos). */
Object.assign(window.THEMES,{
 x_sidereal:{id:'x_sidereal',name:'Sidereal',note:'Midnight sky, warm cream, gold — Italiana',dark:true,stars:true,pattern:'star8',body:"'Inter', sans-serif",display:"'Italiana', serif",displayWeight:400,radius:12,italic:false,
  bg:'#0a0f24',bgTop:'#131a3a',card:'rgba(19,26,58,.72)',cardSolid:'#131a3a',line:'rgba(212,183,105,.22)',ink:'#f3eddb',ink2:'#a9acc0',accent:'#d4b769',accentInk:'#0a0f24',soft:'rgba(212,183,105,.14)',
  cta:'#d4b769',ctaInk:'#0a0f24',cta2:'rgba(255,255,255,.06)',cta2Ink:'#f3eddb',title:'#f3eddb',sky1:'#0a0f24',sky2:'#131a3a',silhouette:'#05081a',glow:'#f8efd0',tabBg:'rgba(10,15,36,.9)',pageAuto:'night',glass:true,
  mesh:'radial-gradient(circle at 50% 30%, #131a3a 0%, #0a0f24 70%)'},
 x_spark:{id:'x_spark',name:'Spark',note:'Candy pastel glass, pink→violet',dark:false,pattern:'none',body:"'Inter', sans-serif",display:"'Inter', sans-serif",displayWeight:800,radius:22,glass:true,hand:"'Caveat', cursive",
  bg:'#ffe4f1',bgTop:'#ffd6e8',card:'rgba(255,255,255,.55)',cardSolid:'#fff5fa',line:'rgba(255,255,255,.8)',ink:'#1a0e2e',ink2:'#5d4f70',accent:'#d63a74',accentInk:'#ffffff',soft:'rgba(255,77,138,.14)',
  cta:'linear-gradient(135deg,#ff4d8a,#8a4dff)',ctaInk:'#ffffff',cta2:'rgba(255,255,255,.6)',cta2Ink:'#1a0e2e',title:'#1a0e2e',sky1:'#ffd6e8',sky2:'#c4e8ff',silhouette:'#8a4dff',glow:'#ffeb3b',tabBg:'rgba(255,255,255,.6)',pageAuto:'white',
  mesh:'linear-gradient(180deg,#ffd6e8 0%,#e0d4ff 60%,#c4e8ff 100%)',gradTitle:'linear-gradient(135deg,#ff4d8a,#8a4dff)'},
 x_swell:{id:'x_swell',name:'Swell',note:'Foam white, ocean blue, coral',dark:false,pattern:'none',body:"'Inter', sans-serif",display:"'Fraunces', serif",displayWeight:500,radius:18,italic:true,
  bg:'#f0f5f7',bgTop:'#e3eef3',card:'#ffffff',cardSolid:'#ffffff',line:'#dbe6ec',ink:'#0f2e4a',ink2:'#4f6578',accent:'#1a4a78',accentInk:'#ffffff',soft:'rgba(88,200,196,.16)',
  cta:'#1a4a78',ctaInk:'#ffffff',cta2:'#e3eef3',cta2Ink:'#0f2e4a',title:'#0f2e4a',sky1:'#87b8d4',sky2:'#1a4a78',silhouette:'#0f2e4a',glow:'#f17a5a',tabBg:'rgba(255,255,255,.95)',pageAuto:'white',hl:'#d9603f'},
 x_vault:{id:'x_vault',name:'Vault',note:'Obsidian glass, violet→cyan, mono numerals',dark:true,pattern:'none',body:"'Inter', sans-serif",display:"'Inter', sans-serif",displayWeight:700,radius:22,glass:true,num:"'JetBrains Mono', monospace",
  bg:'#07070d',bgTop:'#07070d',card:'rgba(255,255,255,.04)',cardSolid:'#12121c',line:'rgba(255,255,255,.08)',ink:'#f4f4f8',ink2:'#a3a3b2',accent:'#a78bfa',accentInk:'#07070d',soft:'rgba(139,92,246,.16)',
  cta:'linear-gradient(135deg,#8b5cf6,#38bdf8)',ctaInk:'#ffffff',cta2:'rgba(255,255,255,.06)',cta2Ink:'#f4f4f8',title:'#f4f4f8',sky1:'#1a1030',sky2:'#07070d',silhouette:'#07070d',glow:'#38bdf8',tabBg:'rgba(18,18,28,.8)',pageAuto:'night',
  mesh:'radial-gradient(50% 35% at 15% 0%, rgba(139,92,246,.35), transparent 70%), radial-gradient(45% 30% at 100% 25%, rgba(56,189,248,.22), transparent 70%), #07070d'}
});
Object.assign(window.PRESETS,{
 x_sidereal:{label:'Sidereal',theme:'x_sidereal',homeLayout:'dial',nav:'skies',tabSet:'athar',frame:'minimal',pageColor:'auto',readMode:'printed'},
 x_spark:{label:'Spark',theme:'x_spark',homeLayout:'stories',nav:'floating',tabSet:'athar',frame:'minimal',pageColor:'auto',readMode:'text'},
 x_swell:{label:'Swell',theme:'x_swell',homeLayout:'bento',nav:'classic',tabSet:'athar',frame:'minimal',pageColor:'auto',readMode:'text'},
 x_vault:{label:'Vault',theme:'x_vault',homeLayout:'grid',nav:'skies',tabSet:'athar',frame:'minimal',pageColor:'auto',readMode:'printed'}
});
