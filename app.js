
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => Array.from(root.querySelectorAll(s));
const storeKey = "gympt_pwa_v1";

const LIB = [
 {id:"goblet_squat",name:"Goblet-kyykky",cat:"Jalat",equip:"Käsipaino",level:"Helppo",primary:["Etureidet","Pakarat"],secondary:["Keskivartalo"],sets:3,reps:"8-12",weight:18,inc:2,
  desc:"Turvallinen koko kehon perusliike. Pidä paino rinnan edessä ja selkä ryhdikkäänä.",
  cues:["Seiso jalat hartioiden levyisesti.","Laskeudu hallitusti niin alas kuin liikkuvuus sallii.","Pidä polvet varpaiden suuntaan.","Nouse ylös työntämällä lattiaa pois."], alt:["leg_press","split_squat","db_deadlift"]},
 {id:"leg_press",name:"Jalkaprässi",cat:"Jalat",equip:"Laite",level:"Helppo",primary:["Etureidet","Pakarat"],secondary:["Takareidet"],sets:3,reps:"8-12",weight:70,inc:5,
  desc:"Hyvä vaihtoehto kyykylle, kun haluat kuormittaa jalkoja hallitusti.",
  cues:["Aseta jalat levylle lantion levyisesti.","Laske paino hallitusti alas.","Pidä alaselkä penkissä.","Työnnä ylös lukitsematta polvia kovaa."], alt:["goblet_squat","split_squat"]},
 {id:"split_squat",name:"Askelkyykky käsipainoilla",cat:"Jalat",equip:"Käsipainot",level:"Keskitaso",primary:["Etureidet","Pakarat"],secondary:["Keskivartalo"],sets:2,reps:"8-10 / jalka",weight:10,inc:2,
  desc:"Yhden jalan voimaa ja tasapainoa kehittävä liike.",
  cues:["Ota pitkä askel eteen.","Laske takapolvea kohti lattiaa.","Pidä etupolvi hallittuna.","Nouse ylös etujalan kautta."], alt:["leg_press","goblet_squat"]},
 {id:"db_bench",name:"Penkkipunnerrus käsipainoilla",cat:"Rinta",equip:"Käsipainot",level:"Helppo",primary:["Rinta"],secondary:["Olkapäät","Ojentajat"],sets:3,reps:"8-12",weight:16,inc:2,
  desc:"Rintaa, olkapäitä ja ojentajia kehittävä punnerrusliike.",
  cues:["Asetu penkille lapaluut kevyesti yhdessä.","Laske käsipainot rinnan sivuille.","Pidä kyynärpäät noin 45 asteen kulmassa.","Punnerra ylös hallitusti."], alt:["machine_chest_press","incline_db_press","pushup"]},
 {id:"incline_db_press",name:"Vinopenkki käsipainoilla",cat:"Rinta",equip:"Käsipainot",level:"Keskitaso",primary:["Ylärinta"],secondary:["Olkapäät","Ojentajat"],sets:3,reps:"8-12",weight:14,inc:2,
  desc:"Painottaa ylärintaa ja etuolkapäitä.",
  cues:["Säädä penkki loivaan kulmaan.","Laske painot hallitusti rinnan yläosaan.","Pidä hartiat alhaalla.","Punnerra ylös ilman kiirettä."], alt:["db_bench","machine_chest_press"]},
 {id:"machine_chest_press",name:"Rintaprässi laitteessa",cat:"Rinta",equip:"Laite",level:"Helppo",primary:["Rinta"],secondary:["Ojentajat","Olkapäät"],sets:3,reps:"8-12",weight:40,inc:5,
  desc:"Helppo ja vakaa rintaliike, hyvä etenemisen seurantaan.",
  cues:["Säädä kahvat rinnan korkeudelle.","Pidä selkä kiinni tuessa.","Punnerra eteen hallitusti.","Palauta rauhallisesti."], alt:["db_bench","pushup"]},
 {id:"lat_pulldown",name:"Ylätalja",cat:"Selkä",equip:"Talja",level:"Helppo",primary:["Leveä selkälihas"],secondary:["Hauikset","Yläselkä"],sets:3,reps:"8-12",weight:45,inc:2.5,
  desc:"Selän leveyttä kehittävä vetoliike.",
  cues:["Ota tangosta hieman hartioita leveämpi ote.","Vedä lapoja alas ennen vetoa.","Vedä tanko rinnan yläosaan.","Palauta hallitusti ylös."], alt:["seated_row","assisted_pullup"]},
 {id:"seated_row",name:"Alataljasoutu",cat:"Selkä",equip:"Talja",level:"Helppo",primary:["Yläselkä"],secondary:["Leveä selkälihas","Hauikset"],sets:3,reps:"8-12",weight:45,inc:2.5,
  desc:"Selän paksuutta ja ryhtiä tukeva soutuliike.",
  cues:["Istu ryhdikkäästi.","Vedä kahva alavatsaan.","Purista lapoja kevyesti yhteen.","Palauta kädet hallitusti suoraksi."], alt:["chest_supported_row","lat_pulldown"]},
 {id:"chest_supported_row",name:"Tuettu käsipainosoutu",cat:"Selkä",equip:"Käsipainot",level:"Keskitaso",primary:["Yläselkä"],secondary:["Takaolkapäät","Hauikset"],sets:3,reps:"8-12",weight:16,inc:2,
  desc:"Hyvä soutu, kun alaselkä halutaan pitää levossa.",
  cues:["Asetu vinopenkille rinta tuettuna.","Anna käsien roikkua suorina.","Vedä kyynärpäät taakse.","Laske painot rauhallisesti."], alt:["seated_row","lat_pulldown"]},
 {id:"db_shoulder_press",name:"Pystypunnerrus käsipainoilla",cat:"Olkapäät",equip:"Käsipainot",level:"Keskitaso",primary:["Olkapäät"],secondary:["Ojentajat","Yläselkä"],sets:3,reps:"8-10",weight:12,inc:2,
  desc:"Olkapäiden perusvoimaa rakentava punnerrus.",
  cues:["Istu tai seiso keskivartalo tiukkana.","Pidä painot hartioiden tasolla.","Punnerra ylös ilman selän notkistusta.","Laske hallitusti takaisin."], alt:["machine_shoulder_press","lateral_raise"]},
 {id:"machine_shoulder_press",name:"Pystypunnerrus laitteessa",cat:"Olkapäät",equip:"Laite",level:"Helppo",primary:["Olkapäät"],secondary:["Ojentajat"],sets:3,reps:"8-12",weight:30,inc:2.5,
  desc:"Vakaa olkapääpunnerrus, helppo kirjata ja kehittää.",
  cues:["Säädä istuin niin kahvat ovat hartiatasolla.","Pidä selkä tuessa.","Punnerra ylös hallitusti.","Älä lukitse kyynärpäitä väkisin."], alt:["db_shoulder_press","lateral_raise"]},
 {id:"lateral_raise",name:"Vipunosto sivulle",cat:"Olkapäät",equip:"Käsipainot",level:"Helppo",primary:["Sivuolkapäät"],secondary:["Yläselkä"],sets:2,reps:"12-15",weight:6,inc:1,
  desc:"Eristävä liike hartialinjan kehittämiseen.",
  cues:["Pidä kevyt koukku kyynärpäissä.","Nosta painot sivuille olkapään korkeuteen.","Älä heilauta vartalolla.","Laske hitaasti alas."], alt:["machine_shoulder_press","db_shoulder_press"]},
 {id:"db_deadlift",name:"Romanialainen maastaveto käsipainoilla",cat:"Takaketju",equip:"Käsipainot",level:"Keskitaso",primary:["Takareidet","Pakarat"],secondary:["Alaselkä"],sets:3,reps:"8-12",weight:20,inc:2,
  desc:"Takareisiä, pakaroita ja lantion hallintaa kehittävä liike.",
  cues:["Pidä painot reisien edessä.","Työnnä lantiota taakse.","Pidä selkä neutraalina.","Nouse puristamalla pakarat mukaan."], alt:["leg_curl","goblet_squat"]},
 {id:"leg_curl",name:"Polven koukistus istuen",cat:"Takaketju",equip:"Laite",level:"Helppo",primary:["Takareidet"],secondary:["Pohkeet"],sets:3,reps:"10-15",weight:45,inc:5,
  desc:"Takareisien eristävä liike.",
  cues:["Säädä laite polvinivelen kohdalle.","Vedä kantapäät alas hallitusti.","Purista hetki ala-asennossa.","Palauta rauhallisesti."], alt:["db_deadlift"]},
 {id:"cable_crunch",name:"Vatsarutistus taljassa",cat:"Keskivartalo",equip:"Talja",level:"Helppo",primary:["Vatsalihakset"],secondary:["Keskivartalo"],sets:2,reps:"10-15",weight:25,inc:2.5,
  desc:"Kuormitettava keskivartaloliike, jossa kehitys on helppo mitata.",
  cues:["Polvistu taljan eteen.","Pyöristä yläselkää hallitusti alas.","Pidä lantio paikallaan.","Palauta hitaasti ylös."], alt:["plank","pallof"]},
 {id:"plank",name:"Lankku",cat:"Keskivartalo",equip:"Kehonpaino",level:"Helppo",primary:["Keskivartalo"],secondary:["Pakarat"],sets:3,reps:"30-60 s",weight:0,inc:5,
  desc:"Keskivartalon hallintaa kehittävä perusliike.",
  cues:["Kyynärpäät olkapäiden alla.","Pidä vartalo suorana.","Älä päästä alaselkää notkolle.","Hengitä rauhallisesti."], alt:["cable_crunch","pallof"]},
 {id:"pushdown",name:"Ojentajapunnerrus taljassa",cat:"Kädet",equip:"Talja",level:"Helppo",primary:["Ojentajat"],secondary:[],sets:2,reps:"10-15",weight:25,inc:2.5,
  desc:"Ojentajien hallittu apuliike.",
  cues:["Pidä kyynärpäät kylkien lähellä.","Paina kahva alas suoraksi.","Purista hetki ala-asennossa.","Palauta hallitusti."], alt:["triceps_overhead","db_bench"]},
 {id:"hammer_curl",name:"Hammer-kääntö",cat:"Kädet",equip:"Käsipainot",level:"Helppo",primary:["Hauikset"],secondary:["Kyynärvarret"],sets:2,reps:"10-12",weight:10,inc:2,
  desc:"Hauiksia ja kyynärvarsia kehittävä apuliike.",
  cues:["Pidä peukalot ylöspäin.","Pidä kyynärpäät paikallaan.","Nosta ilman heilautusta.","Laske hitaasti."], alt:["cable_curl","seated_row"]},
 {id:"face_pull",name:"Face pull",cat:"Olkapäät",equip:"Talja",level:"Helppo",primary:["Takaolkapäät"],secondary:["Yläselkä"],sets:2,reps:"12-15",weight:20,inc:2.5,
  desc:"Ryhtiä, takaolkapäitä ja lapojen hallintaa tukeva liike.",
  cues:["Aseta talja kasvojen korkeudelle.","Vedä köysi kohti kasvoja.","Pidä kyynärpäät korkealla.","Palauta hitaasti."], alt:["lateral_raise","chest_supported_row"]},
];

const defaultProgram = [
 {id:"A",name:"Harjoitus A",minutes:"50-60",exerciseIds:["goblet_squat","db_bench","lat_pulldown","db_deadlift","db_shoulder_press","cable_crunch"]},
 {id:"B",name:"Harjoitus B",minutes:"45-55",exerciseIds:["leg_press","incline_db_press","seated_row","leg_curl","lateral_raise","pushdown","hammer_curl"]},
 {id:"C",name:"Harjoitus C",minutes:"50-60",exerciseIds:["split_squat","machine_chest_press","chest_supported_row","machine_shoulder_press","face_pull","plank"]},
];

let state = load();
let currentTab="home", currentWorkout=null, activeExercise=null, libraryFilter="Kaikki", search="";

function load(){
 let s;
 try { s = JSON.parse(localStorage.getItem(storeKey)); } catch(e){}
 if(!s) s = {program: structuredClone(defaultProgram), logs:[], settings:{goal:"Kunto ja lihasvoima", days:3}, notes:{}};
 return s;
}
function save(){ localStorage.setItem(storeKey, JSON.stringify(state)); }
function ex(id){ return LIB.find(x=>x.id===id); }
function lastSets(exId){
 const logs = state.logs.filter(l=>l.sets?.some(s=>s.exId===exId)).slice(-10).reverse();
 for(const log of logs){
   const sets = log.sets.filter(s=>s.exId===exId);
   if(sets.length) return sets;
 }
 return [];
}
function lastSummary(exId){
 const sets = lastSets(exId);
 if(!sets.length) return "Ei vielä kirjauksia";
 const w = sets.map(s=>Number(s.weight||0)).filter(Boolean).pop() ?? 0;
 const reps = sets.map(s=>s.reps).join(", ");
 return `${sets.length} sarjaa • ${w} kg • ${reps} toistoa`;
}
function suggest(exId){
 const e=ex(exId), sets=lastSets(exId);
 if(!sets.length) return {weight:e.weight, reps:e.reps, text:"Aloituspaino"};
 const parsedTarget = parseInt(String(e.reps).match(/\d+/g)?.slice(-1)[0]||"12");
 const done = sets.every(s=>Number(s.reps)>=parsedTarget);
 const maxW = Math.max(...sets.map(s=>Number(s.weight)||0));
 if(done) return {weight:maxW+e.inc, reps:e.reps, text:`Nosta ${e.inc} kg`};
 return {weight:maxW, reps:e.reps, text:"Pidä sama paino"};
}
function iconSvg(type){
 return `<svg viewBox="0 0 120 72" class="illus" role="img" aria-label="${type}">
 <defs><linearGradient id="g${type}" x1="0" x2="1"><stop stop-color="#30343a"/><stop offset="1" stop-color="#111318"/></linearGradient></defs>
 <rect width="120" height="72" rx="14" fill="url(#g${type})"/>
 <circle cx="45" cy="22" r="7" fill="#f4f4f4"/>
 <path d="M45 30 L45 48 M31 37 L59 37 M36 61 L45 48 L55 61" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/>
 <path d="M18 54 H102" stroke="#ffc400" stroke-width="4" stroke-linecap="round"/>
 <text x="82" y="20" fill="#ffc400" font-size="10" font-weight="800">${type}</text></svg>`;
}
function muscles(e){
 let chips = [...e.primary.map(m=>`<span class="dot primary"></span>${m}`), ...e.secondary.map(m=>`<span class="dot secondary"></span>${m}`)];
 return chips.map(c=>`<span class="muscle">${c}</span>`).join("");
}
function render(){
 const app=$("#app");
 app.innerHTML = `
 <main>${view()}</main>
 <nav class="bottom">
   ${nav("home","✣","Treeni")}
   ${nav("library","▦","Liikekirjasto")}
   ${nav("progress","▥","Edistyminen")}
   ${nav("settings","☻","Profiili")}
 </nav>
 <div id="modal"></div>`;
 attach();
}
function nav(id,ic,txt){ return `<button class="${currentTab===id?'on':''}" data-tab="${id}"><b>${ic}</b><span>${txt}</span></button>`; }
function view(){
 if(currentTab==="home") return homeView();
 if(currentTab==="library") return libraryView();
 if(currentTab==="progress") return progressView();
 if(currentTab==="settings") return settingsView();
 if(currentTab==="workout") return workoutView();
 if(currentTab==="detail") return detailView(activeExercise);
}
function homeView(){
 return `<section class="hero"><div><h1>Tänään – Treeni</h1><p>3 päivän koko kehon ohjelma • paikallinen tallennus</p></div><button class="iconbtn" id="editProgram">⚙</button></section>
 <section class="panel dark">
  <div class="row"><h2>${state.program[0].name}</h2><span>▣ ${state.program[0].minutes} min</span></div><hr/>
  ${state.program[0].exerciseIds.map((id,i)=>{let e=ex(id), s=suggest(id); return `<div class="line"><b>${i+1}</b><div><strong>${e.name}</strong><p>${e.sets} × ${e.reps} (${s.weight} kg)</p></div></div>`}).join("")}
  <button class="big" data-start="${state.program[0].id}">Aloita treeni →</button>
 </section>
 <h2>Viikon ohjelma</h2>
 <div class="cards">${state.program.map(w=>`<button class="card" data-start="${w.id}"><strong>${w.name}</strong><span>${w.exerciseIds.length} liikettä • ${w.minutes} min</span></button>`).join("")}</div>`;
}
function libraryView(){
 let cats=["Kaikki",...new Set(LIB.map(e=>e.cat))];
 let list = LIB.filter(e=>(libraryFilter==="Kaikki"||e.cat===libraryFilter) && e.name.toLowerCase().includes(search.toLowerCase()));
 return `<header class="top"><h1>Liikekirjasto</h1></header>
 <div class="search"><input id="search" placeholder="Hae liikettä..." value="${search}"><button id="clearSearch">×</button></div>
 <div class="chips">${cats.map(c=>`<button class="${libraryFilter===c?'sel':''}" data-filter="${c}">${c}</button>`).join("")}</div>
 <h3>Suositellut</h3>
 <div class="hscroll">${LIB.slice(0,6).map(e=>`<button class="mini" data-open="${e.id}">${iconSvg("alku")}<strong>${e.name}</strong><span>${e.cat}</span></button>`).join("")}</div>
 <h3>Kaikki liikkeet</h3>
 <div class="list">${list.map(e=>`<button class="item" data-open="${e.id}">${iconSvg("alku")}<div><strong>${e.name}</strong><span>${e.cat} • ${e.equip}</span></div><em>›</em></button>`).join("")}</div>`;
}
function detailView(id){
 let e=ex(id);
 return `<header class="top"><button class="back" data-back="library">←</button><h1>${e.name}</h1><button class="iconbtn" data-menu="${e.id}">⋮</button></header>
 <div class="media">${iconSvg("alku")}<span>Alkuasento</span></div>
 <div class="facts"><div>◎<b>${e.cat}</b><span>Pääliike</span></div><div>◌<b>${e.level}</b><span>Vaikeustaso</span></div><div>▣<b>${e.equip}</b><span>Väline</span></div></div>
 <p class="desc">${e.desc}</p>
 <div class="tabs"><button class="sel">Yleiskatsaus</button><button>Lihasaktivaatio</button></div>
 <section class="musclebox"><div class="body">${muscleFigure(e)}</div><div>${muscles(e)}</div></section>
 <h3>Suoritustekniikka</h3><ol>${e.cues.map(c=>`<li>${c}</li>`).join("")}</ol>
 <h3>Alku- ja loppuasento</h3>
 <div class="poses"><div>${iconSvg("ALKU")}<b>Alku</b></div><div>${iconSvg("LOPPU")}<b>Loppu</b></div></div>
 <h3>Vaihtoehtoiset liikkeet</h3><div class="hscroll">${e.alt.map(a=>`<button class="mini" data-open="${a}">${iconSvg("alt")}<strong>${ex(a).name}</strong><span>${ex(a).cat}</span></button>`).join("")}</div>
 <button class="big sticky" data-add="${e.id}">+ Lisää treeniin</button>`;
}
function muscleFigure(e){
 const labels = [...e.primary, ...e.secondary].join(" ");
 return `<svg viewBox="0 0 220 240" class="bodyfig"><rect width="220" height="240" rx="20" fill="#15181d"/>
 <circle cx="110" cy="32" r="18" fill="#777"/><path d="M110 52 L110 130" stroke="#777" stroke-width="18" stroke-linecap="round"/>
 <path d="M72 74 L42 132 M148 74 L178 132" stroke="${e.primary.length?'#ff4b3e':'#777'}" stroke-width="16" stroke-linecap="round"/>
 <path d="M92 132 L75 210 M128 132 L145 210" stroke="${e.cat==='Jalat'||e.cat==='Takaketju'?'#ff8a00':'#777'}" stroke-width="18" stroke-linecap="round"/>
 <path d="M85 70 Q110 92 135 70" stroke="${e.cat==='Rinta'||e.cat==='Selkä'?'#ff4b3e':'#777'}" stroke-width="18" stroke-linecap="round" fill="none"/>
 <text x="110" y="232" text-anchor="middle" fill="#aaa" font-size="12">${labels}</text></svg>`;
}
function workoutView(){
 const w=currentWorkout; if(!w) return "";
 return `<header class="top"><button class="back" data-back="home">←</button><h1>${w.name}</h1><button id="finish" class="save">Tallenna</button></header>
 <button class="warm" id="warm">Lämmittelyohjeet</button>
 <div id="workoutCards">${w.exerciseIds.map(id=>exerciseCard(id)).join("")}</div>
 <label class="feel">Fiilis treenin jälkeen <select id="feel"><option>Hyvä</option><option>Kevyt</option><option>Raskas</option><option>Kipu / huono</option></select></label>`;
}
function exerciseCard(id){
 let e=ex(id), sg=suggest(id), sets = Array.from({length:e.sets},(_,i)=>({i,weight:sg.weight,reps:parseInt(String(e.reps).match(/\d+/)?.[0]||10)}));
 return `<section class="excard" data-card="${id}"><button class="kebab" data-menu="${id}">⋮</button><h2>${e.name} <button class="info" data-open="${id}">ⓘ</button></h2><p>${e.sets} sarjaa × ${e.reps} • ${sg.text}</p>
 <div class="setgrid">${sets.map((s,i)=>`<div class="set"><small>Sarja ${i+1}</small><input inputmode="decimal" class="w" value="${s.weight}"><b>kg</b><input inputmode="numeric" class="r" value="${s.reps}"><b>toistoa</b></div>`).join("")}</div>
 <p class="last">Viime treeni: ${lastSummary(id)}</p><textarea placeholder="Muistiinpano liikkeestä...">${state.notes[id]||""}</textarea></section>`;
}
function progressView(){
 let rows = LIB.map(e=>{let sets=lastSets(e.id); let best=Math.max(0,...sets.map(s=>(Number(s.weight)||0)*(Number(s.reps)||0))); return {e,best,summary:lastSummary(e.id)}}).filter(r=>r.best>0);
 return `<header class="top"><h1>Edistyminen</h1></header>
 <section class="panel"><h2>Yhteenveto</h2><p>Treenit tallennettu: <b>${state.logs.length}</b></p><p>Seuraa kehitystä liikkeittäin. Progressioehdotus nostaa painoa, kun kaikki sarjat osuvat tavoitteen yläpäähän.</p></section>
 <div class="list">${rows.length?rows.map(r=>`<button class="item" data-open="${r.e.id}"><div><strong>${r.e.name}</strong><span>${r.summary}</span></div><em>${r.best}</em></button>`).join(""):"<p class='empty'>Ei kirjauksia vielä.</p>"}</div>`;
}
function settingsView(){
 return `<header class="top"><h1>Profiili</h1></header><section class="panel"><h2>Asetukset</h2>
 <label>Tavoite<input id="goal" value="${state.settings.goal}"></label>
 <label>Treenipäivät viikossa<input id="days" type="number" value="${state.settings.days}"></label>
 <button class="big" id="reset">Palauta esimerkkiohjelma</button>
 <button class="danger" id="export">Vie tiedot JSONina</button>
 </section>`;
}
function attach(){
 $$("[data-tab]").forEach(b=>b.onclick=()=>{currentTab=b.dataset.tab; render();});
 $$("[data-start]").forEach(b=>b.onclick=()=>{currentWorkout=structuredClone(state.program.find(w=>w.id===b.dataset.start)); currentTab="workout"; render();});
 $$("[data-open]").forEach(b=>b.onclick=()=>{activeExercise=b.dataset.open; currentTab="detail"; render();});
 $$("[data-back]").forEach(b=>b.onclick=()=>{currentTab=b.dataset.back; render();});
 $$("[data-filter]").forEach(b=>b.onclick=()=>{libraryFilter=b.dataset.filter; render();});
 const si=$("#search"); if(si) si.oninput=e=>{search=e.target.value; render();};
 const cs=$("#clearSearch"); if(cs) cs.onclick=()=>{search=""; render();};
 const finish=$("#finish"); if(finish) finish.onclick=saveWorkout;
 const warm=$("#warm"); if(warm) warm.onclick=()=>modal("Lämmittely", "<p>5–8 min kevyt pyörä/soutu/kävely. Tee ensimmäisestä raskaasta liikkeestä 1–2 kevyttä lämmittelysarjaa ennen työsarjoja.</p>");
 $$("[data-menu]").forEach(b=>b.onclick=(ev)=>{ev.stopPropagation(); openMenu(b.dataset.menu);});
 $$("[data-add]").forEach(b=>b.onclick=()=>addToProgram(b.dataset.add));
 const edit=$("#editProgram"); if(edit) edit.onclick=editProgram;
 const reset=$("#reset"); if(reset) reset.onclick=()=>{state.program=structuredClone(defaultProgram); save(); render();};
 const goal=$("#goal"); if(goal) goal.onchange=e=>{state.settings.goal=e.target.value; save();};
 const days=$("#days"); if(days) days.onchange=e=>{state.settings.days=Number(e.target.value); save();};
 const exp=$("#export"); if(exp) exp.onclick=()=>modal("Omat tiedot", `<textarea readonly>${JSON.stringify(state,null,2)}</textarea>`);
 $$("textarea").forEach(t=>t.onchange=()=>{let id=t.closest("[data-card]")?.dataset.card; if(id){state.notes[id]=t.value; save();}});
}
function openMenu(id){
 let e=ex(id);
 modal(e.name, `<button class="mitem" onclick="swapExercise('${id}')">↔ Vaihda liike</button>
 <button class="mitem" onclick="changeSets('${id}')">↕ Muokkaa sarjamäärää</button>
 <button class="mitem" onclick="changeIncrement('${id}')">⚖ Muuta minimikorotusta</button>
 <button class="mitem" onclick="showLast('${id}')">⌕ Viime treeni</button>
 <button class="mitem" onclick="learn('${id}')">ⓘ Opi liike</button>`);
}
window.swapExercise=function(id){
 let e=ex(id);
 modal("Vaihda liike", e.alt.map(a=>`<button class="choice" onclick="doSwap('${id}','${a}')"><b>${ex(a).name}</b><span>${ex(a).cat} • ${ex(a).equip}</span></button>`).join(""));
}
window.doSwap=function(oldId,newId){
 if(currentWorkout){ currentWorkout.exerciseIds=currentWorkout.exerciseIds.map(x=>x===oldId?newId:x); closeModal(); render(); return; }
 state.program.forEach(w=>w.exerciseIds=w.exerciseIds.map(x=>x===oldId?newId:x)); save(); closeModal(); render();
}
window.changeSets=function(id){
 let e=ex(id);
 modal("Muokkaa sarjamäärää", `<input id="newsets" type="number" value="${e.sets}" min="1" max="6"><button class="big" onclick="applySets('${id}')">Tallenna tähän treeniin</button><p>Pysyvä muutos tehdään myöhemmin omassa ohjelmaeditorissa.</p>`);
}
window.applySets=function(id){
 let n=Number($("#newsets").value||3);
 LIB.find(x=>x.id===id).sets=n; closeModal(); render();
}
window.changeIncrement=function(id){
 let e=ex(id);
 modal("Minimikorotus", `<input id="newinc" inputmode="decimal" value="${e.inc}"><button class="big" onclick="applyInc('${id}')">Tallenna</button>`);
}
window.applyInc=function(id){ LIB.find(x=>x.id===id).inc=Number($("#newinc").value||1); closeModal(); render(); }
window.showLast=function(id){ modal("Viime treeni", `<p>${lastSummary(id)}</p>`); }
window.learn=function(id){ activeExercise=id; closeModal(); currentTab="detail"; render(); }
function addToProgram(id){
 state.program[0].exerciseIds.push(id); save(); modal("Lisätty", `<p>${ex(id).name} lisättiin Harjoitus A:han.</p>`);
}
function editProgram(){
 modal("Muokkaa ohjelmaa", state.program.map(w=>`<h3>${w.name}</h3>${w.exerciseIds.map(id=>`<div class="editrow"><span>${ex(id).name}</span><button onclick="removeFromProgram('${w.id}','${id}')">Poista</button></div>`).join("")}`).join("") + `<p>Lisää uusia liikkeitä liikekirjastosta.</p>`);
}
window.removeFromProgram=function(wid,id){ let w=state.program.find(x=>x.id===wid); w.exerciseIds=w.exerciseIds.filter(x=>x!==id); save(); editProgram(); }
function saveWorkout(){
 let sets=[];
 $$("#workoutCards [data-card]").forEach(card=>{
  let id=card.dataset.card;
  $$(".set", card).forEach(s=>sets.push({exId:id, weight:Number($(".w",s).value||0), reps:Number($(".r",s).value||0)}));
 });
 state.logs.push({date:new Date().toISOString(), workout:currentWorkout.name, feel:$("#feel")?.value||"", sets});
 save(); modal("Tallennettu", "<p>Treeni tallennettu. Seuraavalla kerralla sovellus ehdottaa etenemistä kirjauksiesi perusteella.</p><button class='big' onclick='closeModal(); currentTab=\"progress\"; render();'>Näytä edistyminen</button>");
}
function modal(title, html){ $("#modal").innerHTML=`<div class="shade" onclick="closeModal()"></div><section class="sheet"><button class="x" onclick="closeModal()">×</button><h2>${title}</h2>${html}</section>`; }
window.closeModal=function(){ $("#modal").innerHTML=""; }
render();
