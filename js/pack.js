/* Story Lab: the SUBJECT PACK (runtime part). Everything subject-dependent that the engine needs lives here.
   The engine files (core, brain, engine, art, sfx, simlib, toykit) must never name a subject, a cast member or a world.
   Full format: references/pack-format.md in the story-lab skill. Subject: Geography.
   Planning notes (outside git): geography-notes/PACK.md and PLAN.md. */
window.PACK={
  /* ---- identity ---- */
  subject:'Geography',                  /* shown on the grown-ups page */
  syllabus:'a story-led first look at the ideas behind Cambridge IGCSE Pakistan Studies 0448 / O Level 2059 (Paper 2, the environment of Pakistan), widening to IGCSE Geography 0460 / O Level 2217; foundation coverage only',
  title:'Geography',                    /* browser tab + og title (index.html <title> must match) */
  sign:['Nuqta Junction','Geography'],  /* the wooden sign on the home screen: small line, big line */
  keyPrefix:'geoStory_',                /* NEVER change after publishing */
  voiceLang:'en-GB',                    /* device voice for "Say it" */
  wordsLabel:'Geography words',
  openWorlds:true,                      /* every world's first chapter is open from the start */

  /* ---- the cast (Nuqta Junction: a made-up railway junction on the edge of the Potwar plateau, now a survey office and weather station).
     baqar, sitara, mehboob and junaid are GUESTS (one per world): not on PACK.stage, they join chapters via episode.guest / beat who.
     voice = [pitch Hz, loudness]. express never speaks: no voice use, no sfx. ---- */
  cast:{
    ilyas:{name:'Ilyas Sahib',art:'ilyas',color:'#e9d9b4',voice:[135,.3],hold:'map'},
    taimur:{name:'Taimur',art:'taimur',color:'#ffb3a7',voice:[300,.4],hold:'sketchbook'},
    inaya:{name:'Inaya',art:'inaya',color:'#9fc3e8',voice:[280,.35],hold:'clipboard'},
    topi:{name:'Topi',art:'topi',color:'#f2c9a0',voice:[600,.3],small:true,sfx:'coo'},
    express:{name:'Express',art:'express',color:'#b9c98a',voice:[110,.2],small:true},
    baqar:{name:'Surveyor Baqar',art:'baqar',color:'#ffd27a',voice:[170,.35],hold:'gps'},
    sitara:{name:'Sitara',art:'sitara',color:'#d4b0ee',voice:[260,.4],hold:'mic'},
    mehboob:{name:'Mehboob',art:'mehboob',color:'#f0d890',voice:[150,.35],hold:'keys'},
    junaid:{name:'Dr Junaid',art:'junaid',color:'#ffb27a',voice:[190,.35],hold:'iceCore'},
    narrator:{name:'The story',color:'#e8dcc8',voice:[230,.2]}
  },
  roles:{teacher:'ilyas',asker:'taimur',pupil:'topi',riddler:'inaya'},
  avatars:['taimur','inaya','topi'],    /* buddies on the "Who is exploring?" screen */
  /* all inside x 226..574: that is all a tall phone shows */
  stage:{people:{taimur:[300,.86],ilyas:[405,.98],inaya:[510,.86]},small:{topi:[566,332,.45],express:[240,332,.4]}},
  scene:'junction',                     /* the home scene; chapters and beats move elsewhere with scene:'mapRoom' etc. */

  /* ---- worlds: one crate each on the bench, in order. Later worlds are added, never renumbered. ---- */
  worlds:[
    {id:'g1',name:'Maps',prop:'parcel',serial:'The Case of the Parcel with No Address'},
    {id:'g2',name:'Weather and Water',prop:'weatherVane',serial:'The Case of the Dizzy Weather Vane'},
    {id:'g3',name:'People and Resources',prop:'cargoCrate',serial:'The Case of the Mixed-Up Cargo'},
    {id:'g4',name:'Our Whole Planet',prop:'musicGlobe',serial:'The Case of the Silent Music Globe'}
  ],

  /* ---- words the engine says (in the cast's voice) ---- */
  text:{
    greets:['Welcome back, {name}! Mind the weather vane. The 4:15 is late again.','Ah, {name}! Ilyas Sahib has a fresh map and a fresh mystery.','Topi has checked the sky and says it is “up”. Pick a crate!'],
    soon:['That crate is still wrapped in brown paper.','Not ready yet. It is coming on the 4:15.'],
    riddleCrate:'Inaya’s Riddles',
    riddleIntro:['Inaya stands in the doorway with her weather log. Riddle first. Story after.','Inaya taps her clipboard. “Answer me, and then you may pass.”'],
    riddleOpen:'Inaya clears her throat. Riddle time! And here it comes in from the west!',
    riddleDone:'Inaya ticks her score sheet. “Right on time. Unlike the 4:15.”',
    riddleStep:'Inaya steps aside. The story can begin!',
    confHint:'Good map-makers always say how sure they are.',
    turnIntro:'Your Turn to Play! Choose, then tell me how sure you are.',
    gadgetTitle:'A new tool for the survey office!',
    gadgetBtn:'Pin it on the map wall ➤',
    askWho:'a grown-up'
  },

  /* ---- the home-language helper on word cards: OFF since 22 Dec 2026 (owner's decision). The ur:'...' words stay in the chapter files and are never shown.
        To show them again: helper:{label:'Urdu',dir:'rtl',note:'...'} ---- */
  helper:null,

  /* ---- the grown-ups page ---- */
  grownups:{note:'Geography is a story-led first look at the ideas behind geography, starting with the environment of Pakistan (the Paper 2 topics of Cambridge IGCSE Pakistan Studies 0448 and O Level 2059) and then widening to the whole world (IGCSE Geography 0460 and O Level 2217). It covers the foundations only: it is not full syllabus coverage, not exam practice, and it makes no claim to make a child exam-ready. The maps are simple sketches, not to scale, and the places in the stories (Nuqta Junction, Bara Shehr) are made up.',links:[{href:'/learnwithfamza/',text:'Learn with Famza'}]},

  /* ---- a button on the home bench & welcome screen back to the family hub ---- */
  homeLink:{text:'🦉 Learn with Famza',href:'/learnwithfamza/geography/'},

  /* ---- toy types this subject uses (the checker fails an episode that uses another one) ---- */
  toyTypes:['canvas','sort']
};
