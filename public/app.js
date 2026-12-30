"use strict";
const KEY="mental-models-60-v1";
const TOTAL=LAWS.length, ROADMAP=TOTAL/2;
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const localDate=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
const fresh=()=>({version:1,completed:[],favorites:[],notes:{},practice:{},answers:{},attempts:[],sessions:[],days:[],lastId:0,theme:"dark",draft:null});
const validId=n=>Number.isInteger(n)&&n>=0&&n<LAWS.length;
const uniq=a=>[...new Set(a)];
function normalize(raw){
 const st=fresh();if(!raw||typeof raw!=="object")return st;
 for(const key of ["completed","favorites"])if(Array.isArray(raw[key]))st[key]=uniq(raw[key].filter(validId));
 if(raw.practice&&typeof raw.practice==="object")for(const [k,v] of Object.entries(raw.practice))if(validId(+k)&&Number.isInteger(v)&&v>=0&&v<=7)st.practice[k]=v;
 if(raw.notes&&typeof raw.notes==="object")for(const [k,v] of Object.entries(raw.notes))if(validId(+k)&&v&&typeof v.text==="string")st.notes[k]={text:v.text.slice(0,3000),date:typeof v.date==="string"?v.date:""};
 if(raw.answers&&typeof raw.answers==="object")for(const [k,v] of Object.entries(raw.answers))if(/^\d+:[01]$/.test(k)&&validId(Number(k.split(":")[0]))&&v&&typeof v.correct==="boolean")st.answers[k]={correct:v.correct,date:typeof v.date==="string"?v.date:""};
 if(Array.isArray(raw.attempts))st.attempts=raw.attempts.filter(v=>v&&validId(v.id)&&[0,1].includes(v.mode)&&typeof v.correct==="boolean").slice(-5000).map(v=>({id:v.id,mode:v.mode,correct:v.correct,date:String(v.date||"")}));
 if(Array.isArray(raw.sessions))st.sessions=raw.sessions.filter(v=>v&&Number.isInteger(v.total)&&v.total>0&&v.total<=TOTAL*2&&Number.isInteger(v.score)&&v.score>=0&&v.score<=v.total).slice(-100).map(v=>({total:v.total,score:v.score,date:String(v.date||""),label:String(v.label||"Mixed quiz").slice(0,70)}));
 if(Array.isArray(raw.days))st.days=uniq(raw.days.filter(v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v))).slice(-1500);
 if(validId(raw.lastId))st.lastId=raw.lastId;
 st.theme=raw.theme==="light"?"light":"dark";
 if(raw.draft&&Array.isArray(raw.draft.questions)&&raw.draft.questions.length>0&&raw.draft.questions.length<=TOTAL*2){
  const d=raw.draft;const qs=d.questions.map(q=>({id:q.id,mode:q.mode}));
  if(qs.every(q=>validId(q.id)&&[0,1].includes(q.mode))&&Number.isInteger(d.pos)&&d.pos>=0&&d.pos<qs.length&&Array.isArray(d.responses)){
   const responses=d.responses.map(r=>r&&typeof r.answer==="string"&&typeof r.correct==="boolean"?{answer:r.answer,correct:r.correct}:null);
   st.draft={questions:qs,pos:d.pos,responses,label:String(d.label||"Mixed quiz").slice(0,70),finished:!!d.finished};
  }
 }
 return st;
}
let state;
try{state=normalize(JSON.parse(localStorage.getItem(KEY)||"null"));}catch{state=fresh();}
document.documentElement.dataset.theme=state.theme;
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch{toast("Browser storage unavailable. Export progress to keep a backup.");return false;}}
function activity(){const d=localDate();if(!state.days.includes(d))state.days.push(d);}
function countGroup(g,kind="completed"){return state[kind].filter(id=>LAWS[id].group===g).length;}
function groupSize(g){return STARTS[g+1]-STARTS[g]}
function mastered(id){return !!(state.answers[id+":0"]?.correct&&state.answers[id+":1"]?.correct)}
function masterCount(){return LAWS.filter(l=>mastered(l.id)).length}
function accuracy(){return state.attempts.length?Math.round(state.attempts.filter(x=>x.correct).length/state.attempts.length*100):0}
function streak(){let d=new Date(),n=0;if(!state.days.includes(localDate(d)))d.setDate(d.getDate()-1);while(state.days.includes(localDate(d))){n++;d.setDate(d.getDate()-1)}return n}
function nextIncomplete(){if(!state.completed.includes(state.lastId))return state.lastId;return LAWS.find(l=>!state.completed.includes(l.id))?.id??state.lastId;}
function track(p,color="var(--accent)"){return '<div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(p)+'"><div class="bar" style="width:'+Math.max(0,Math.min(100,p))+'%;--c:'+color+'"></div></div>'}
function art(i,extra=""){return '<div class="art '+extra+'" data-art="'+i+'" role="img" aria-label="'+esc(["Marble bust and geometric sculptures","Antique clock and hourglass","Two illuminated doorways and stairs","Open books with a growing seedling","Mountain summit and ascending staircase","Glass brain sculpture","Cognitive bias illustration","Social psychology illustration","Learning illustration","Habits illustration","Economics illustration","Strategy illustration","Systems illustration","Communication illustration","Logic illustration","Leadership illustration","Growth illustration","Study illustration"][i]||"Module illustration")+'"></div>'}
function stat(label,value,detail){return '<div class="stat"><div class="caption">'+esc(label)+'</div><strong>'+esc(value)+'</strong><small>'+esc(detail)+'</small></div>'}
let toastTimer,stageTimer,stageStep=0,lessonId=-1,lessonMode=0,lessonResponse=null,filterGroup=-1,filterStatus="all",query="",filterType="all",libraryPage=0,planPage=0;
function toast(message){const el=$("#toast");if(!el)return;el.textContent=message;el.classList.add("visible");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("visible"),2500);}
function path(){const p=location.hash.slice(1).split("/");const page=["home","library","lesson","quiz","progress","journal","about","plan"].includes(p[0])?p[0]:"home";return {page,param:p[1]};}
function go(page){closeMenu();if(location.hash==="#"+page)render();else location.hash=page;}
function openLaw(id){if(validId(id))go("lesson/"+(id+1));}
function openModule(g){libraryPage=0;filterGroup=g;filterStatus="all";filterType="all";query="";go("library/"+g);}
function openLibrary(status="all"){libraryPage=0;filterGroup=-1;filterStatus=status;filterType="all";query="";go("library");}
function openMenu(){if(!$("#menuOverlay")){const e=document.createElement("div");e.id="menuOverlay";e.className="overlay";e.onclick=closeMenu;document.body.append(e);}$("#sidebar").classList.add("open");$("#menuOverlay").classList.add("open");}
function closeMenu(){$("#sidebar")?.classList.remove("open");$("#menuOverlay")?.classList.remove("open");}
function sidebar(){
 const {page,param}=path();const nav=[["home","⌂","Overview"],["library","▤","All 500 principles"],["quiz","◎","Quiz & practice"],["plan","▦","250-day roadmap"],["journal","✎","Personal journal"],["progress","◴","My progress"]];
 $("#sidebar").innerHTML='<button class="brand" onclick="App.go(\'home\')" aria-label="Mental Models home"><span class="brandmark">M</span><span><strong>Mental Models</strong><small>500 principles of life</small></span></button><div class="nav-label">Learn</div>'+nav.map(([p,icon,label])=>'<button class="nav-item '+(page===p||(p==="library"&&page==="lesson")?"active":"")+'" onclick="'+(p==="library"?"App.openLibrary()":"App.go(\'"+p+"\')")+'"><span class="nav-icon" aria-hidden="true">'+icon+'</span>'+label+'</button>').join("")+'<div class="nav-label" style="margin-top:15px">Modules</div>'+GROUPS.map((g,i)=>'<button class="module-nav" onclick="App.openModule('+i+')" style="--c:'+g.color+'"><span class="dot"></span><span>'+esc(g.name)+'</span><small>'+countGroup(i)+'/'+groupSize(i)+'</small></button>').join("")+'<div class="nav-label" style="margin-top:15px">Collection</div><button class="nav-item" onclick="App.openLibrary(\'saved\')"><span class="nav-icon" aria-hidden="true">☆</span> Bookmarked laws <span style="margin-left:auto">'+state.favorites.length+'</span></button><button class="nav-item" onclick="App.go(\'about\')"><span class="nav-icon" aria-hidden="true">ⓘ</span> About & sources</button><div class="sidebar-progress"><div class="row"><small>Course completion</small><strong>'+Math.round(state.completed.length/TOTAL*100)+'%</strong></div>'+track(state.completed.length/TOTAL*100)+'<small>'+state.completed.length+' of 500 lessons completed</small></div>';
 $("#sidebar").insertAdjacentHTML("beforeend",'<div class="nav-label" style="margin-top:15px">Specialist courses</div><a class="nav-item" href="/courses/index.html">▤ Mental models & simulations</a><a class="nav-item" href="/courses/import.html">Import previous progress</a>');
 const pageTitle={home:"Overview",library:"Explore the laws",lesson:"Learning studio",quiz:"Quiz studio",progress:"Your progress",journal:"Your journal",about:"About the course",plan:"250-day roadmap"}[page];
 $("#topbar").innerHTML='<div class="topbar-left"><button class="icon-btn mobile-menu" aria-label="Open navigation" onclick="App.openMenu()">☰</button><span class="topbar-title">'+pageTitle+'</span></div><div class="topbar-right"><div class="mini-progress">'+track(state.completed.length/TOTAL*100)+'<span>'+state.completed.length+'/500</span></div><button class="icon-btn search-btn" onclick="App.openLibrary()" aria-label="Search all laws">⌕ <span>Search</span></button><button class="icon-btn" onclick="App.theme()" aria-label="Toggle color theme">'+(state.theme==="dark"?"☀":"☾")+'</button></div>';
}
function theme(){state.theme=state.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=state.theme;save();sidebar();}
function render(keepScroll=false){
 clearInterval(stageTimer);stageTimer=null;
 const {page,param}=path();
 if(page==="library"&&param!==undefined&&/^\d+$/.test(param)&&Number(param)<GROUPS.length)filterGroup=+param;
 sidebar();
 const html=page==="home"?home():page==="library"?library():page==="lesson"?lesson(Number(param)-1):page==="quiz"?quiz():page==="progress"?progress():page==="journal"?journal():page==="plan"?plan():about();
 $("#main").innerHTML='<div class="fade-in">'+html+'</div>';
 if(!keepScroll)window.scrollTo({top:0,behavior:"instant"});
 if(page==="lesson"&&validId(lessonId)){initLab();setStage(stageStep);}
 if(page==="library")updateLibrary();
}
function home(){
 const next=nextIncomplete(),daily=LAWS[Math.floor(Date.now()/86400000)%TOTAL];
 return '<section class="hero"><div class="hero-copy"><div class="eyebrow">A practical course in better thinking</div><h1>500 principles that <em>shape your life.</em></h1><p>Understand the patterns behind your choices, productivity, relationships and career. Learn the theory, see it in action, and put it to work.</p><div class="row wrap" style="justify-content:flex-start"><button class="btn" onclick="App.openLaw('+next+')">'+(state.completed.length||state.lastId?"Continue learning":"Start your journey")+'</button><button class="btn secondary" onclick="App.openLibrary()">Explore all 500 principles</button></div></div><div class="hero-art">'+art(5)+'</div></section>'+
 '<div class="stats">'+stat("Lessons completed",state.completed.length+"/500",Math.round(state.completed.length/TOTAL*100)+"% of course")+stat("Laws mastered",masterCount()+"/500","Both checks correct")+stat("Quiz accuracy",state.attempts.length?accuracy()+"%":"—",state.attempts.length+" answers recorded")+stat("Study streak",streak()+" "+(streak()===1?"day":"days"),"Consistent daily activity")+'</div>'+
 '<div class="resume-row"><article class="card resume-card"><div><div class="eyebrow">Next lesson</div><h3>'+esc(LAWS[next].name)+'</h3><p>'+esc(LAWS[next].definition)+'</p></div><button class="btn small" onclick="App.openLaw('+next+')">Open lesson</button></article><article class="card daily-card resume-card"><div><div class="eyebrow">Today’s principle</div><h3>'+esc(daily.name)+'</h3><p>'+esc(daily.definition)+'</p></div><button class="btn small secondary" onclick="App.openLaw('+daily.id+')">Reflect</button></article></div>'+
 '<section class="section"><div class="section-head"><div><h2>15 learning modules</h2><p>Choose a module or start from the beginning.</p></div><button class="link" onclick="App.openLibrary()">View all laws</button></div><div class="module-grid">'+GROUPS.map((g,i)=>'<button class="module-card" style="--c:'+g.color+'" onclick="App.openModule('+i+')">'+art(g.art)+'<div class="module-body"><div class="mod-label"><span class="dot"></span>'+groupSize(i)+' lessons</div><h3>'+esc(g.name)+'</h3><p>'+esc(g.description)+'</p>'+track(countGroup(i)/groupSize(i)*100,g.color)+'<div class="row"><span>'+countGroup(i)+' completed</span><span class="go-label">Explore</span></div></div></button>').join("")+'</div></section>'+
 '<section class="section"><div class="section-head"><div><h2>Make it stick</h2><p>Move from reading to practice.</p></div></div><div class="resume-row"><article class="card stack"><h3>Test what you know</h3><p>1,000 questions across application and recognition, with explanations, topic filters and missed-question review.</p><button class="btn secondary" onclick="App.go(\'quiz\')">Open quiz studio</button></article><article class="card stack"><h3>250 days of focused growth</h3><p>Two principles per day, one personal action per lesson. Your plan adapts to completed lessons.</p><button class="btn secondary" onclick="App.go(\'plan\')">View 250-day roadmap</button></article></div></section>';
}
function library(){
 return '<div class="page-head"><div><div class="eyebrow">The complete curriculum</div><h1>Explore all 500 principles</h1><p>Find a principle by name, everyday scenario, research type or learning status.</p></div><button class="btn secondary" onclick="App.openLaw('+nextIncomplete()+')">Continue learning</button></div><div class="chips" id="groupChips">'+['All modules',...GROUPS.map(g=>g.short)].map((g,i)=>'<button class="chip '+(filterGroup===i-1?"active":"")+'" onclick="App.filterGroup('+(i-1)+')">'+esc(g)+'</button>').join("")+'</div><div class="filters"><input class="field search-field" type="search" id="lawSearch" aria-label="Search laws" placeholder="Search laws, concepts, examples…" value="'+esc(query)+'" oninput="App.search(this.value)"><select class="field" aria-label="Learning status" onchange="App.filterStatus(this.value)"><option value="all">All statuses</option><option value="todo" '+(filterStatus==="todo"?"selected":"")+'>Not completed</option><option value="done" '+(filterStatus==="done"?"selected":"")+'>Completed</option><option value="mastered" '+(filterStatus==="mastered"?"selected":"")+'>Mastered</option><option value="saved" '+(filterStatus==="saved"?"selected":"")+'>Bookmarked</option></select><select class="field" aria-label="Type of principle" onchange="App.filterType(this.value)"><option value="all">All types</option><option value="research" '+(filterType==="research"?"selected":"")+'>Research & theory</option><option value="heuristic" '+(filterType==="heuristic"?"selected":"")+'>Heuristics & other</option></select></div><div class="list-title" id="resultCount"></div><div id="lawResults"></div>';
}
function lawCard(l){
 const g=GROUPS[l.group],done=state.completed.includes(l.id),saved=state.favorites.includes(l.id);
 return '<article class="law-card" style="--c:'+g.color+'"><button class="favorite '+(saved?"saved":"")+'" aria-label="'+(saved?"Remove":"Add")+' bookmark for '+esc(l.name)+'" onclick="App.toggleFavorite('+l.id+')">'+(saved?"★":"☆")+'</button><div class="law-top"><span class="law-no">'+String(l.id+1).padStart(2,"0")+'</span><span>'+esc(g.short)+'</span>'+(done?'<span class="checkmark">✓</span>':'')+'</div><h3><button class="link" style="color:var(--text)" onclick="App.openLaw('+l.id+')">'+esc(l.name)+'</button></h3><p>'+esc(l.definition)+'</p><div class="row" style="margin-top:auto"><button class="link open-law" onclick="App.openLaw('+l.id+')">'+(done?"Review lesson":"Open lesson")+'</button>'+(mastered(l.id)?'<small class="green">Mastered</small>':'')+'</div></article>';
}
function updateLibrary(){
 if(!$("#lawResults"))return;const q=query.trim().toLowerCase();
 const rows=LAWS.filter(l=>{
 const match=filterGroup===-1||l.group===filterGroup;
 const status=filterStatus==="all"||(filterStatus==="todo"&&!state.completed.includes(l.id))||(filterStatus==="done"&&state.completed.includes(l.id))||(filterStatus==="mastered"&&mastered(l.id))||(filterStatus==="saved"&&state.favorites.includes(l.id));
 const isResearch=/research|theory|experimental|bias|learning principle|economics|economic principle|mathematical/i.test(l.type);
 const type=filterType==="all"||(filterType==="research"&&isResearch)||(filterType==="heuristic"&&!isResearch);
 return match&&status&&type&&(!q||[l.name,l.definition,l.type,l.mechanism,l.example,GROUPS[l.group].name].join(" ").toLowerCase().includes(q));
 });
 libraryPage=Math.max(0,Math.min(libraryPage,Math.ceil(rows.length/24)-1));
 $("#resultCount").textContent=rows.length+" "+(rows.length===1?"principle":"principles")+(filterGroup>-1?" · "+GROUPS[filterGroup].name:"");
 $("#lawResults").innerHTML=rows.length?'<div class="law-grid">'+rows.slice(libraryPage*24,(libraryPage+1)*24).map(lawCard).join("")+'</div>'+pagination(libraryPage,Math.ceil(rows.length/24),"libraryPage"):'<div class="empty">No matching laws. Try another search or change the filters.</div>';
 if($("#groupChips"))[...$("#groupChips").children].forEach((b,i)=>b.classList.toggle("active",i-1===filterGroup));
}
function pagination(page,pages,method){return pages<=1?"":'<div class="row pagination"><button class="btn secondary" '+(page===0?"disabled":"")+' onclick="App.'+method+'('+(page-1)+')">Previous</button><small>Page '+(page+1)+' of '+pages+'</small><button class="btn secondary" '+(page+1>=pages?"disabled":"")+' onclick="App.'+method+'('+(page+1)+')">Next</button></div>';}
function setFilterGroup(g){libraryPage=0;filterGroup=g;history.replaceState(null,"",g===-1?"#library":"#library/"+g);updateLibrary();}
function toggleFavorite(id){if(!validId(id))return;const exists=state.favorites.includes(id);state.favorites=exists?state.favorites.filter(x=>x!==id):[...state.favorites,id];save();toast(exists?"Bookmark removed":"Law bookmarked");if(path().page==="library"){sidebar();updateLibrary();}else if(path().page==="lesson"){const b=$("#bookmarkBtn");if(b){b.classList.toggle("selected",!exists);b.textContent=exists?"☆ Bookmark":"★ Bookmarked";}sidebar();}else render(true);}
function questionFor(id,mode){
 const l=LAWS[id];if(!l)return null;let correct,wrong,prompt,explanation;
 if(mode===0){prompt=l.question;correct=l.correct;wrong=l.wrong;explanation=l.apply+" "+l.caveat;}
 else{
  prompt=l.example+" Which principle best explains this example?";
  correct=l.name;
  const g=l.group,start=STARTS[g],size=groupSize(g),relative=id-start;
  wrong=[LAWS[start+(relative+3)%size].name,LAWS[start+(relative+7)%size].name];
  explanation=l.name+": "+l.definition+" "+l.mechanism;
 }
 const options=[...wrong];options.splice((id*7+mode*2+1)%3,0,correct);
 return {id,mode,prompt,correct,options,explanation};
}
function record(id,mode,correct){
 const date=localDate();
 state.answers[id+":"+mode]={correct,date};
 state.attempts.push({id,mode,correct,date});
 if(state.attempts.length>5000)state.attempts.shift();
 activity();save();
}
function questionHTML(q,response,handler){
 const chosen=response?.answer;
 return '<div class="question">'+esc(q.prompt)+'</div><div class="options">'+q.options.map((option,i)=>{
 const answered=!!response,correct=answered&&option===q.correct,wrong=answered&&option===chosen&&option!==q.correct;
 return '<button class="option '+(correct?"correct":wrong?"wrong":'')+'" '+(answered?"disabled":"")+' onclick="'+handler+'('+i+')"><span class="letter">'+(correct?"✓":wrong?"×":String.fromCharCode(65+i))+'</span><span>'+esc(option)+'</span></button>';
 }).join("")+'</div>'+(response?'<div class="feedback '+(!response.correct?"bad":"")+'" role="status"><strong>'+(response.correct?"Correct. Well done.":"Not quite. Here’s the correction.")+'</strong><p>'+esc(q.explanation)+'</p></div>':'');
}
function lesson(id){
 if(!validId(id))return '<div class="empty">This lesson does not exist. <button class="link" onclick="App.openLibrary()">Return to all laws</button></div>';
 const l=LAWS[id],g=GROUPS[l.group],complete=state.completed.includes(id),fav=state.favorites.includes(id);
 if(lessonId!==id){lessonId=id;lessonMode=0;lessonResponse=null;stageStep=0;state.lastId=id;activity();save();}
 return '<nav class="breadcrumb" aria-label="Breadcrumb"><button class="link" onclick="App.openLibrary()">All laws</button><span>›</span><button class="link" onclick="App.openModule('+l.group+')">'+esc(g.name)+'</button><span>›</span><span>Law '+(id+1)+' of 500</span></nav>'+
 '<div class="lesson-head"><div><div class="tag"><span class="dot" style="--c:'+g.color+'"></span>'+esc(l.type)+'</div><h1>'+esc(l.name)+'</h1><p>'+esc(l.definition)+'</p></div><div><button id="bookmarkBtn" class="icon-btn '+(fav?"selected":"")+'" onclick="App.toggleFavorite('+id+')">'+(fav?"★ Bookmarked":"☆ Bookmark")+'</button></div></div>'+
 '<div class="lesson-grid"><div class="lesson-body"><section class="visual" style="--c:'+g.color+'"><div class="visual-top">'+art(g.art)+'<div class="visual-text"><div class="eyebrow">Visual walkthrough</div><h3>See it in action</h3><p>'+esc(l.example)+'</p></div></div><div class="visual-body"><div class="stage" aria-label="Animated sequence">'+l.steps.map((s,i)=>'<button class="stage-step" data-stage="'+i+'" onclick="App.setStage('+i+')" aria-label="Show step '+(i+1)+': '+esc(s)+'"><span class="snum">'+(i+1)+'</span><strong>'+esc(s)+'</strong></button>').join("")+'</div><div class="visual-controls"><button class="btn small secondary" id="playStage" onclick="App.playStage()">▶ Play example</button><button class="icon-btn" id="prevStage" aria-label="Previous visual step" onclick="App.setStage(Math.max(0,App.stage()-1))">‹</button><button class="icon-btn" id="nextStage" aria-label="Next visual step" onclick="App.setStage(Math.min(2,App.stage()+1))">›</button><span class="stage-indicator" id="stageIndicator"></span></div><p class="visual-caption" id="stageCaption" aria-live="polite"></p></div></section>'+
 '<section class="card lesson-section"><div class="eyebrow">Understand</div><h2>Why it happens</h2><p>'+esc(l.mechanism)+'</p><div class="content-block" style="margin-top:18px;padding-top:16px;border-top:1px solid var(--line)"><h3>Another everyday example</h3><p>'+esc(l.everyday)+'</p></div></section>'+
 (LABS[id]?'<section class="lab" id="lab"><div class="eyebrow">Interactive lab</div><h2>'+esc(LABS[id].title)+'</h2><p>'+esc(LABS[id].description)+'</p><div id="labContent"></div></section>':'')+
 '<section class="card lesson-section"><div class="eyebrow">Apply</div><h2>Turn insight into action</h2><p>'+esc(l.apply)+'</p><div class="callout" style="--c:'+g.color+';margin-top:17px"><h3>Try it today</h3><p>'+esc(l.exercise)+'</p></div>'+practiceChecklist(l)+'<div class="note-area"><label for="lessonNote">Your personal application</label><p style="font-size:.86rem">Think of a real situation in your life. What specific action will you take differently?</p><textarea id="lessonNote" class="field" maxlength="3000" placeholder="Example: Next time I face this situation, I will…" oninput="App.saveNote('+id+',this.value)">'+esc(state.notes[id]?.text||"")+'</textarea><div class="row"><small id="noteStatus">'+(state.notes[id]?"Saved on this device":"Automatically saved as you type")+'</small><button class="link" onclick="App.clearNote('+id+')">Clear note</button></div></div></section>'+
 '<section class="callout" style="--c:'+g.color+'"><h3>Know its limits</h3><p>'+esc(l.caveat)+'</p></section>'+
 '<section class="card lesson-section"><h2>Connect the ideas</h2><p style="margin-bottom:13px">Compare these related principles to build a richer mental model.</p><div class="stack">'+l.related.map(r=>'<div class="row" style="align-items:start"><div><button class="link" onclick="App.openLaw('+r+')">'+esc(LAWS[r].name)+'</button><p style="font-size:.86rem;margin-top:3px">'+esc(LAWS[r].definition)+'</p></div></div>').join('')+'</div></section><section class="quiz-box"><div class="row"><div class="eyebrow" style="margin:0">Knowledge check</div><span class="tag" id="lessonMastery">'+(mastered(id)?"✓ Mastered":"Check "+(lessonMode+1)+" of 2")+'</span></div><div id="lessonQuiz"></div></section>'+
 '<section class="card"><div class="row wrap"><div><h3>Finish this lesson</h3><p style="margin-top:7px">Mark the lesson complete once you understand how to apply it.</p></div><button id="completeBtn" class="btn '+(complete?"secondary":"")+'" onclick="App.toggleComplete('+id+')">'+(complete?"✓ Completed · undo":"Mark complete")+'</button></div><div class="lesson-nav-bottom"><button class="btn secondary" '+(id===0?"disabled":"")+' onclick="App.openLaw('+(id-1)+')">Previous lesson</button><button class="btn" onclick="'+(id===TOTAL-1?"App.go(\'progress\')":"App.openLaw("+(id+1)+")")+'">'+(id===TOTAL-1?"View your progress":"Next lesson")+'</button></div></section></div>'+
 '<aside class="lesson-aside"><div class="card quick-progress"><div class="row"><strong>'+esc(g.name)+'</strong><small>'+countGroup(l.group)+'/'+groupSize(l.group)+'</small></div><div style="margin:13px 0">'+track(countGroup(l.group)/groupSize(l.group)*100,g.color)+'</div><div class="lesson-nav-list">'+LAWS.filter(a=>a.group===l.group).map(a=>'<button class="'+(a.id===id?"active":"")+'" style="--c:'+g.color+'" onclick="App.openLaw('+a.id+')"><span class="number">'+String(a.id+1).padStart(2,"0")+'</span><span>'+esc(a.name)+'</span><span class="status">'+(state.completed.includes(a.id)?"✓":"")+'</span></button>').join("")+'</div></div><div class="card stack"><h3>Practice this module</h3><p style="font-size:.9rem">Check your understanding across all '+groupSize(l.group)+' laws in this module.</p><button class="btn secondary full" onclick="App.startModuleQuiz('+l.group+')">Module quiz</button></div></aside></div>';
}
function setStage(step,autoplay=false){
 if(!validId(lessonId)||!$("#stageIndicator"))return;
 if(!autoplay){clearInterval(stageTimer);stageTimer=null;if($("#playStage"))$("#playStage").textContent="▶ Play example";}
 stageStep=Math.max(0,Math.min(2,step));const l=LAWS[lessonId];
 document.querySelectorAll("[data-stage]").forEach((e,i)=>{e.classList.toggle("active",i===stageStep);e.classList.toggle("done",i<stageStep);e.setAttribute("aria-pressed",i===stageStep?"true":"false");});
 $("#stageIndicator").textContent="Step "+(stageStep+1)+" of 3";
 $("#stageCaption").textContent=stageStep===0?"Starting point: "+l.steps[0]+".":stageStep===1?"Watch the pattern: "+l.steps[1]+".":"Result or response: "+l.steps[2]+".";
 $("#prevStage").disabled=stageStep===0;$("#nextStage").disabled=stageStep===2;
}
function playStage(){
 if(stageTimer){clearInterval(stageTimer);stageTimer=null;$("#playStage").textContent="▶ Play example";return;}
 setStage(0,true);$("#playStage").textContent="Pause";
 stageTimer=setInterval(()=>{if(stageStep>=2){clearInterval(stageTimer);stageTimer=null;if($("#playStage"))$("#playStage").textContent="▶ Replay example";}else setStage(stageStep+1,true);},1300);
}
function toggleComplete(id){
 if(!validId(id))return;const done=state.completed.includes(id);state.completed=done?state.completed.filter(n=>n!==id):[...state.completed,id];activity();save();toast(done?"Lesson marked incomplete":state.completed.length===TOTAL?"You have completed all 500 principles!":"Lesson completed. Keep going!");render(true);renderLessonQuiz();
}
function practiceChecklist(l){const bits=state.practice[l.id]||0;return '<div class="practice-checklist"><h3>Practice checklist</h3>'+['Identify a comparable situation: '+l.everyday,'Try the action: '+l.apply,'Record the result and check the limitation: '+l.caveat].map((t,i)=>'<label><input type="checkbox" '+(bits&(1<<i)?"checked":"")+' onchange="App.practice('+l.id+','+i+',this.checked)"><span>'+esc(t)+'</span></label>').join("")+'</div>';}
function practice(id,i,checked){if(!validId(id)||i<0||i>2)return;const bits=state.practice[id]||0;state.practice[id]=checked?bits|(1<<i):bits&~(1<<i);activity();save();}
function saveNote(id,value){
 if(!validId(id))return;value=String(value).slice(0,3000);
 if(value.trim())state.notes[id]={text:value,date:localDate()};else delete state.notes[id];
 activity();const saved=save();const s=$("#noteStatus");if(s)s.textContent=!saved?"Storage full: export a backup":value.trim()?"Saved on this device":"Automatically saved as you type";
}
function clearNote(id){if(!state.notes[id])return;if(!confirm("Delete this personal reflection?"))return;delete state.notes[id];save();if($("#lessonNote")){$("#lessonNote").value="";$("#noteStatus").textContent="Note cleared";}else render(true);toast("Note deleted");}
function renderLessonQuiz(){
 if(!$("#lessonQuiz")||!validId(lessonId))return;
 const q=questionFor(lessonId,lessonMode);
 $("#lessonQuiz").innerHTML='<div class="chips" style="margin-top:13px"><button class="chip '+(lessonMode===0?"active":"")+'" onclick="App.setLessonMode(0)">1. Apply</button><button class="chip '+(lessonMode===1?"active":"")+'" onclick="App.setLessonMode(1)">2. Recognize</button></div>'+questionHTML(q,lessonResponse,"App.answerLesson")+(lessonResponse?'<div class="row wrap" style="margin-top:15px"><button class="btn small secondary" onclick="App.retryLesson()">Try again</button><button class="btn small" onclick="App.setLessonMode('+(1-lessonMode)+')">'+(lessonMode===0?"Next check":"Review first check")+'</button></div>':'');
 if($("#lessonMastery"))$("#lessonMastery").textContent=mastered(lessonId)?"✓ Mastered":"Check "+(lessonMode+1)+" of 2";
}
function answerLesson(index){
 if(lessonResponse)return;const q=questionFor(lessonId,lessonMode),answer=q.options[index];if(!answer)return;lessonResponse={answer,correct:answer===q.correct};record(lessonId,lessonMode,lessonResponse.correct);renderLessonQuiz();sidebar();
}
function setLessonMode(mode){lessonMode=mode;lessonResponse=null;renderLessonQuiz();}
const LABS={
0:{title:"Plan for a failure",description:"Explore a simple release scenario. The outcomes are illustrative, not estimated failure probabilities.",run(el){
 el.innerHTML='<div class="lab-controls"><label><input type="checkbox" id="backup" checked> Tested rollback available</label><label><input type="checkbox" id="monitor" checked> Monitoring and alert configured</label><button class="btn small" id="simulateFail">Simulate missing production configuration</button></div><div class="lab-result" id="labResult"><strong>Release ready</strong><p>Choose safeguards, then simulate a failure.</p></div>';
 $("#simulateFail").onclick=()=>{const b=$("#backup").checked,m=$("#monitor").checked;$("#labResult").innerHTML='<strong>'+(b&&m?"Detected and recoverable":b?"Recoverable, but detection may be delayed":m?"Detected, no tested rollback":"Undetected failure risk")+'</strong><p>'+(b?"A tested rollback gives a fallback. ":"Without rollback, the team must improvise a repair. ")+(m?"Monitoring flags the issue.":"Without monitoring, users may report it first.")+'</p>';};
}},
1:{title:"Choice complexity",description:"Change the number of options. This demonstrates relative comparison complexity using an illustrative log₂(N+1) model, not a measured reaction time.",run(el){
 el.innerHTML='<div class="lab-controls">'+slider("choices","Available options",2,24,4,1)+'</div><div class="lab-choices" id="choicesGrid" style="margin-top:14px"></div><div class="lab-result" id="labResult"></div>';
 listen("choices",v=>{setLabel("choices",v);$("#choicesGrid").innerHTML=Array.from({length:v},(_,i)=>'<button type="button" '+(i===v-1?'class="hit"':'')+' data-choice="'+i+'">'+(i+1)+'</button>').join("");$("#labResult").innerHTML='<strong>'+Math.log2(v+1).toFixed(2)+' relative units</strong><p>More alternatives to distinguish can add decision effort. Group related options to simplify search. Tap the highlighted option '+v+'.</p>';$("#choicesGrid").querySelectorAll("button").forEach(b=>b.onclick=()=>{toast(+b.dataset.choice===v-1?"Target selected":"Try the highlighted option.");});});
}},
4:{title:"Same numbers, different story",description:"Imagine two descriptions of identical outcomes. Select the one you instinctively prefer before revealing the framing.",run(el){
 el.innerHTML='<div class="frame-pair" style="margin-top:15px"><button id="frameA"><strong>90%</strong>success rate</button><button id="frameB"><strong>10%</strong>failure rate</button></div><div class="lab-result" id="labResult"><p>Which description feels more reassuring?</p></div>';
 for(const id of ["frameA","frameB"])$("#"+id).onclick=()=>{$("#frameA").classList.toggle("chosen",id==="frameA");$("#frameB").classList.toggle("chosen",id==="frameB");$("#labResult").innerHTML='<strong>They describe the same outcome.</strong><p>90 successes and 10 failures in every 100 attempts. A different description can change perception without changing the underlying outcome.</p>';};
}},
12:{title:"The deadline experiment",description:"Assume the essential work needs four hours. Change the available deadline and see a hypothetical allocation of optional scope.",run(el){
 el.innerHTML='<div class="lab-controls">'+slider("deadline","Hours available",4,40,20,1)+'</div><div class="lab-bars" id="labBars"></div><div class="lab-result" id="labResult"></div>';
 listen("deadline",v=>{setLabel("deadline",v+" h");$("#labBars").innerHTML=bar("Core work",4,v,"var(--green)","4 h")+bar("Extra scope",v-4,v,"var(--accent)",(v-4)+" h");$("#labResult").innerHTML='<strong>'+Math.round(4/v*100)+'% essential work</strong><p>With an open-ended deadline, optional work could consume the remaining time. Specify a definition of done before allocating that time.</p>';});
}},
13:{title:"Find the high-impact few",description:"A sample backlog has ten issues causing 100 incidents in total. Adjust how many issues you address, ranked by impact.",run(el){
 const data=[45,30,8,5,4,3,2,1,1,1];el.innerHTML='<div class="lab-controls">'+slider("topN","Top issues addressed",1,10,2,1)+'</div><div class="lab-chart" id="labChart"></div><div class="lab-result" id="labResult"></div>';
 listen("topN",v=>{setLabel("topN",v);$("#labChart").innerHTML=data.map((n,i)=>'<div class="vbar" style="height:'+n/45*100+'%;background:'+(i<v?"var(--green)":"var(--panel3)")+'" title="Issue '+(i+1)+': '+n+' incidents"></div>').join("");const total=data.slice(0,v).reduce((a,b)=>a+b,0);$("#labResult").innerHTML='<strong>'+total+' of 100 incidents</strong><p>Fixing '+v+' of 10 issues addresses '+total+'% of the incidents in this illustrative dataset. The actual distribution may differ.</p>';});
}},
17:{title:"Marginal returns",description:"This hypothetical example assumes each additional hour yields fewer new useful units as a bottleneck becomes saturated.",run(el){
 const gains=[12,10,7,5,3,2,1,1,0,0];el.innerHTML='<div class="lab-controls">'+slider("hours","Hours invested",1,10,4,1)+'</div><div class="lab-chart" id="labChart"></div><div class="lab-result" id="labResult"></div>';
 listen("hours",v=>{setLabel("hours",v+" h");$("#labChart").innerHTML=gains.map((n,i)=>'<div class="vbar" style="height:'+Math.max(2,n/12*100)+'%;background:'+(i<v?"var(--accent)":"var(--panel3)")+'" title="Hour '+(i+1)+': '+n+' extra units"></div>').join("");$("#labResult").innerHTML='<strong>'+gains.slice(0,v).reduce((a,b)=>a+b,0)+' total units</strong><p>The last hour adds '+gains[v-1]+' units. Compare this marginal gain with the cost and value of another activity.</p>';});
}},
25:{title:"The decision from today onward",description:"Past costs cannot be recovered in this simplified example. Adjust how much you have already spent while future outcomes remain unchanged.",run(el){
 el.innerHTML='<div class="lab-controls">'+slider("past","Money already spent (units)",0,100,40,5)+'</div><div class="lab-bars">'+bar("Continue",10,30,"var(--accent)","+10")+bar("Switch",30,30,"var(--green)","+30")+'</div><div class="lab-result" id="labResult"></div>';
 listen("past",v=>{setLabel("past",v);$("#labResult").innerHTML='<strong>Switch remains +30</strong><p>The '+v+' units already spent cannot be recovered. Future net benefit is +10 for continuing and +30 for switching, so the past expenditure alone does not change the preferred choice.</p>';});
}},
27:{title:"Try an anchor",description:"An arbitrary initial price can influence judgment. Compare it with an independent estimate before making a choice.",run(el){
 el.innerHTML='<div class="lab-controls">'+slider("anchor","Seller's initial price (units)",100,1000,800,50)+slider("estimate","Your initial fair-price estimate",100,1000,600,50)+'<button class="btn small" id="revealAnchor">Reveal independent benchmark</button></div><div class="lab-result" id="labResult"><p>Imagine a used item. Adjust the stated price and your initial estimate.</p></div>';
 listen("anchor",v=>setLabel("anchor",v));listen("estimate",v=>setLabel("estimate",v));
 $("#revealAnchor").onclick=()=>{$("#labResult").innerHTML='<strong>Illustrative benchmark: 400 units</strong><p>Your estimate: '+$("#estimate").value+' units. The listed price ('+$("#anchor").value+') is not independent evidence of value. In a real purchase, check comparable transactions.</p>';};
}},
28:{title:"Reveal the missing denominator",description:"You observe 10 successful ventures. Adjust the number of unsuccessful ventures not shown in the original story.",run(el){
 el.innerHTML='<div class="lab-controls">'+slider("failures","Unseen unsuccessful ventures",0,190,90,10)+'</div><div class="lab-bars" id="labBars"></div><div class="lab-result" id="labResult"></div>';
 listen("failures",v=>{const total=10+v;setLabel("failures",v);$("#labBars").innerHTML=bar("Success",10,total,"var(--green)","10")+bar("Unseen",v,total,"var(--accent)",String(v));$("#labResult").innerHTML='<strong>'+Math.round(10/total*100)+'% success rate</strong><p>There are still exactly 10 visible successes, but the full sample includes '+total+' attempts. This is an invented example to demonstrate selection bias.</p>';});
}},
37:{title:"Recall over time",description:"This is a simplified exponential illustration, not an empirical forecast of how much any particular person remembers.",run(el){
 el.innerHTML='<div class="lab-controls">'+slider("delay","Days since learning",0,30,7,1)+'</div><div class="lab-bars" id="labBars"></div><div class="lab-result" id="labResult"></div>';
 listen("delay",v=>{const unrevised=Math.round(100*Math.exp(-.13*v)),withReview=Math.round(100*Math.exp(-.038*v));setLabel("delay",v+" d");$("#labBars").innerHTML=bar("No review",unrevised,100,"var(--accent)",unrevised+"%")+bar("With review",withReview,100,"var(--green)",withReview+"%");$("#labResult").innerHTML='<strong>Use retrieval, not prediction</strong><p>The curves use invented rates to illustrate a principle: revisiting and retrieving knowledge can improve retention. Real outcomes vary substantially.</p>';});
}},
38:{title:"Try active recall",description:"Read the concept, look away, then write the definition from memory before revealing the answer.",run(el){
 el.innerHTML='<div class="lab-result" id="recallCard"><strong>What is the testing effect?</strong><p>Active retrieval strengthens access to learned knowledge.</p></div><div class="lab-controls"><button class="btn small secondary" id="hideRecall">Hide answer & start recall</button><textarea class="field" id="recallInput" placeholder="Write the explanation in your own words…" aria-label="Your recalled answer" disabled></textarea><button class="btn small" id="revealRecall" disabled>Reveal and compare</button></div>';
 $("#hideRecall").onclick=()=>{$("#recallCard").innerHTML='<strong>What is the testing effect?</strong><p>Try to reconstruct the explanation without looking at notes.</p>';$("#recallInput").disabled=false;$("#revealRecall").disabled=false;$("#recallInput").focus();};
 $("#revealRecall").onclick=()=>{$("#recallCard").innerHTML='<strong>Compare your explanation</strong><p>Active retrieval often improves later retention compared with simply restudying. Feedback helps correct gaps. Check for those core ideas.</p>';};
}},
39:{title:"Same study time, different schedule",description:"Select a study schedule with equal total practice time and compare how it distributes opportunities for recall.",run(el){
 el.innerHTML='<div class="frame-pair" style="margin-top:15px"><button id="mass"><strong>6 hours</strong>in one day</button><button id="spaced"><strong>6 hours</strong>over six days</button></div><div class="lab-chart" id="labChart"></div><div class="lab-result" id="labResult"></div>';
 function show(spaced){$("#mass").classList.toggle("chosen",!spaced);$("#spaced").classList.toggle("chosen",spaced);$("#labChart").innerHTML=Array.from({length:6},(_,i)=>'<div class="vbar" style="height:'+(spaced?16.6:i===0?100:2)+'%" title="Day '+(i+1)+': '+(spaced?1:i===0?6:0)+' hours"></div>').join("");$("#labResult").innerHTML='<strong>'+(spaced?"Distributed practice":"Massed practice")+'</strong><p>'+(spaced?"Each delayed session provides another chance to retrieve and repair knowledge.":"All study is concentrated on day one; there are no scheduled delayed retrieval opportunities.")+' Actual retention depends on the material and learner.</p>';}
 $("#mass").onclick=()=>show(false);$("#spaced").onclick=()=>show(true);show(false);
}},
41:{title:"Arousal and performance",description:"Adjust a conceptual level of arousal. This inverted-U illustration is a teaching model, not a diagnostic or universal biological formula.",run(el){
 el.innerHTML='<div class="lab-controls">'+slider("arousal","Illustrative arousal level",0,100,50,5)+'</div><div class="lab-bars" id="labBars"></div><div class="lab-result" id="labResult"></div>';
 listen("arousal",v=>{setLabel("arousal",v);const y=Math.max(10,100-0.036*(v-50)**2);$("#labBars").innerHTML=bar("Conceptual",y,100,"var(--green)",Math.round(y)+"");$("#labResult").innerHTML='<strong>'+(v<30?"Low engagement":v>70?"Potential overload":"Manageable stimulation")+'</strong><p>Different people and tasks have different optimal conditions. Aim for realistic practice and manageable pressure.</p>';});
}},
43:{title:"Reduce unnecessary load",description:"Compare a task introduced all at once with a sequence of prerequisite concepts.",run(el){
 el.innerHTML='<div class="frame-pair" style="margin-top:15px"><button id="allLoad"><strong>All at once</strong>6 new concepts</button><button id="chunkLoad"><strong>Chunked</strong>2 at a time</button></div><div class="lab-result" id="labResult"></div>';
 function load(chunk){$("#allLoad").classList.toggle("chosen",!chunk);$("#chunkLoad").classList.toggle("chosen",chunk);$("#labResult").innerHTML='<strong>'+(chunk?"Sequence and combine":"Unstructured overload")+'</strong><p>'+(chunk?"First learn prerequisites A and B, then C and D, then E and F. Use a worked example to connect them.":"Six unfamiliar concepts compete for attention. Without context or sequencing, it can be hard to build a coherent mental representation.")+'</p>';}
 $("#allLoad").onclick=()=>load(false);$("#chunkLoad").onclick=()=>load(true);load(false);
}},
50:{title:"Allocate a limited evening",description:"You have three free hours. Move the slider to see the time tradeoff between two competing activities.",run(el){
 el.innerHTML='<div class="lab-controls">'+slider("time","Hours spent learning another tool",0,3,1.5,.5)+'</div><div class="lab-bars" id="labBars"></div><div class="lab-result" id="labResult"></div>';
 listen("time",v=>{setLabel("time",v+" h");$("#labBars").innerHTML=bar("Learning",v,3,"var(--accent)",v+" h")+bar("Building",3-v,3,"var(--green)",(3-v)+" h");$("#labResult").innerHTML='<strong>'+(3-v)+' hours remaining</strong><p>Choosing '+v+' hours for learning means '+v+' fewer hours available for the next-best use of the time. Compare their expected value, not just their duration.</p>';});
}},
51:{title:"Explore mathematical compounding",description:"Change a hypothetical starting value, growth rate and number of periods. The calculation is mathematical illustration, not a forecast or investment recommendation.",run(el){
 el.innerHTML='<div class="lab-controls">'+slider("base","Starting units",100,1000,100,100)+slider("rate","Growth per period",0,20,5,1)+slider("period","Periods",1,30,10,1)+'</div><div class="lab-chart" id="labChart"></div><div class="lab-result" id="labResult"></div>';
 function recalc(){const base=+$("#base").value,rate=+$("#rate").value,n=+$("#period").value,r=rate/100;setLabel("base",base);setLabel("rate",rate+"%");setLabel("period",n);const final=base*(1+r)**n,linear=base*(1+r*n);$("#labChart").innerHTML=Array.from({length:n+1},(_,i)=>'<div class="vbar" style="height:'+base*(1+r)**i/final*100+'%" title="Period '+i+'"></div>').join("");$("#labResult").innerHTML='<strong>'+final.toLocaleString("en-US",{maximumFractionDigits:1})+' units</strong><p>Compounded: '+base+' × (1 + '+r.toFixed(2)+')<sup>'+n+'</sup>. Simple linear growth with the same initial rate: '+linear.toLocaleString("en-US",{maximumFractionDigits:1})+' units. Actual gains can vary or reverse.</p>';}
 for(const id of ["base","rate","period"])$("#"+id).oninput=recalc;recalc();
}},
53:{title:"Potential connections grow",description:"If every participant could connect to every other participant, the maximum number of unique pairs is n(n−1)/2. Real-world connections and value may be far lower.",run(el){
 el.innerHTML='<div class="lab-controls">'+slider("participants","Participants",2,30,6,1)+'</div><div class="lab-result" id="labResult"></div>';
 listen("participants",v=>{setLabel("participants",v);$("#labResult").innerHTML='<strong>'+(v*(v-1)/2)+' potential connections</strong><p>'+v+' people × '+(v-1)+' possible partners ÷ 2 avoids counting pairs twice. This describes potential connectivity, not guaranteed network value.</p>';});
}}
};
function slider(id,label,min,max,value,step){return '<div class="slider-row"><label for="'+id+'">'+esc(label)+' <span id="'+id+'Value">'+value+'</span></label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></div>';}
function setLabel(id,value){const e=$("#"+id+"Value");if(e)e.textContent=value;}
function listen(id,fn){const e=$("#"+id);e.oninput=()=>fn(Number(e.value));fn(Number(e.value));}
function bar(label,val,max,color,text){return '<div class="lab-bar-row"><span>'+esc(label)+'</span>'+track(max?100*val/max:0,color)+'<span>'+esc(text)+'</span></div>';}
function initLab(){if(validId(lessonId)&&LABS[lessonId]&&$("#labContent"))LABS[lessonId].run($("#labContent"));renderLessonQuiz();}
function shuffle(a){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function missedQuestions(){return Object.entries(state.answers).filter(([k,v])=>!v.correct).map(([k])=>{const [id,mode]=k.split(":").map(Number);return {id,mode};}).filter(x=>validId(x.id));}
function quiz(){
 const d=state.draft;if(d){if(d.finished)return quizResults(d);return quizSession(d);}
 const misses=missedQuestions().length;
 return '<div class="page-head"><div><div class="eyebrow">Practice, recall and apply</div><h1>Quiz studio</h1><p>Challenge yourself with a tailored test, then review the explanation after every answer. Each of the 500 principles has two distinct knowledge checks.</p></div></div><div class="quiz-setup"><section class="card stack"><h2>Build your quiz</h2><div><label for="quizModule">Module</label><select class="field" id="quizModule"><option value="-1">All 15 modules</option>'+GROUPS.map((g,i)=>'<option value="'+i+'">'+esc(g.name)+'</option>').join("")+'</select><label for="quizMode">Question style</label><select class="field" id="quizMode"><option value="mixed">Mixed: application & recognition</option><option value="0">Application: choose the best action</option><option value="1">Recognition: identify the principle</option></select><label for="quizLength">Number of questions</label><select class="field" id="quizLength"><option value="10">10 questions · quick practice</option><option value="20">20 questions · focused test</option><option value="40">40 questions · extended test</option><option value="100">100 questions · deep review</option><option value="1000">All available questions</option></select><button class="btn full" onclick="App.startQuiz()">Start quiz</button></div></section><div class="stack"><section class="card"><div class="eyebrow">Target weak areas</div><h2>Review missed questions</h2><p style="margin-top:10px">'+(misses?misses+" questions were answered incorrectly on your latest attempt.":"No missed questions yet. Answer some knowledge checks to create a review queue.")+'</p><button class="btn secondary full" '+(misses?"":"disabled")+' onclick="App.startMissed()">Review '+misses+' missed questions</button></section><section class="card"><h3>Practice statistics</h3><div class="stats" style="grid-template-columns:1fr 1fr;margin-top:12px">'+stat("Accuracy",state.attempts.length?accuracy()+"%":"—",state.attempts.length+" attempts")+stat("Mastered",masterCount()+"/500","Two correct checks")+'</div></section></div></div><section class="section"><div class="section-head"><div><h2>Module challenges</h2><p>Two questions per law, covering all lessons in each module.</p></div></div><div class="law-grid">'+GROUPS.map((g,i)=>'<article class="card stack" style="--c:'+g.color+'"><div class="mod-label"><span class="dot"></span>'+groupSize(i)*2+' questions</div><h3>'+esc(g.name)+'</h3><p>'+esc(g.description)+'</p><button class="btn secondary small" onclick="App.startModuleQuiz('+i+')">Start module challenge</button></article>').join("")+'</div></section>';
}
function setQuizDraft(questions,label){
 if(!questions.length){toast("No eligible questions to practice yet.");return;}
 if(state.draft&&!state.draft.finished&&state.draft.responses.some(Boolean)&&!confirm("Replace the in-progress quiz? Your recorded answers will remain saved."))return;
 state.draft={questions:shuffle(questions),pos:0,responses:Array(questions.length).fill(null),label,finished:false};
 save();go("quiz");
}
function startQuiz(){
 const group=+$("#quizModule").value,mode=$("#quizMode").value,limit=+$("#quizLength").value;
 let pool=LAWS.filter(l=>group===-1||l.group===group).flatMap(l=>(mode==="mixed"?[0,1]:[+mode]).map(mode=>({id:l.id,mode})));
 pool=shuffle(pool).slice(0,limit);
 setQuizDraft(pool,(group===-1?"Mixed course":GROUPS[group].name)+" quiz");
}
function startModuleQuiz(g){
 if(!GROUPS[g])return;setQuizDraft(LAWS.filter(l=>l.group===g).flatMap(l=>[0,1].map(mode=>({id:l.id,mode}))),GROUPS[g].name+" challenge");
}
function startMissed(){setQuizDraft(missedQuestions(),"Missed-question review")}
function quizSession(d){
 const x=d.questions[d.pos],q=questionFor(x.id,x.mode),response=d.responses[d.pos]||null;
 const score=d.responses.filter(r=>r?.correct).length,answered=d.responses.filter(Boolean).length;
 return '<div class="breadcrumb"><button class="link" onclick="App.go(\'home\')">Overview</button><span>›</span><span>Quiz in progress</span></div><section class="quiz-session"><div class="row wrap"><div><div class="eyebrow">Active assessment</div><h2>'+esc(d.label)+'</h2></div><button class="btn small ghost" onclick="App.exitQuiz()">End quiz</button></div><div class="row"><small>Question '+(d.pos+1)+' / '+d.questions.length+'</small><small>'+score+' correct · '+answered+' answered</small></div>'+track(answered/d.questions.length*100)+'<span class="tag">'+(q.mode===0?"Apply the principle":"Identify the law")+'</span>'+questionHTML(q,response,"App.answerQuiz")+'<div class="row wrap" style="margin-top:18px"><div><small>'+(response?"Review the explanation before continuing.":"Select the best answer.")+'</small></div><button class="btn" '+(!response?"disabled":"")+' onclick="App.nextQuiz()">'+(d.pos===d.questions.length-1?"See results":"Next question")+'</button></div></section>';
}
function answerQuiz(index){
 const d=state.draft;if(!d||d.finished||d.responses[d.pos])return;const x=d.questions[d.pos],q=questionFor(x.id,x.mode),answer=q.options[index];if(!answer)return;
 const correct=answer===q.correct;d.responses[d.pos]={answer,correct};record(x.id,x.mode,correct);render(true);
}
function nextQuiz(){
 const d=state.draft;if(!d||!d.responses[d.pos])return;
 if(d.pos<d.questions.length-1)d.pos++;else{d.finished=true;const score=d.responses.filter(r=>r?.correct).length;state.sessions.push({total:d.questions.length,score,date:localDate(),label:d.label});if(state.sessions.length>100)state.sessions.shift();}
 activity();save();render();
}
function exitQuiz(){
 if(!state.draft)return;if(!state.draft.finished&&!confirm("End this quiz? Your answered questions remain in your learning history."))return;state.draft=null;save();go("quiz");
}
function quizResults(d){
 const total=d.questions.length,score=d.responses.filter(r=>r?.correct).length,pct=Math.round(score/total*100),missed=d.questions.map((q,i)=>({q,r:d.responses[i]})).filter(x=>!x.r?.correct);
 return '<section class="quiz-session"><div class="quiz-summary"><div class="score-circle" style="--pct:'+pct+'%"><div class="score-inner"><strong>'+pct+'%</strong><small>'+score+' of '+total+'</small></div></div><div class="eyebrow">Assessment complete</div><h1 style="font-size:2.7rem">'+(pct===100?"Perfect score":pct>=75?"Strong understanding":"Keep practicing")+'</h1><p style="margin:13px 0 19px">Your answers have been saved. Review any missed principles, then try again or choose a different module.</p><div class="row wrap" style="justify-content:center"><button class="btn" onclick="App.exitQuiz()">New quiz</button><button class="btn secondary" onclick="App.go(\'progress\')">View progress</button>'+(missed.length?'<button class="btn secondary" onclick="App.retryMisses()">Retry missed questions</button>':'')+'</div></div><h2 style="margin:15px 0">Your question review</h2>'+d.questions.map((x,i)=>{const q=questionFor(x.id,x.mode),r=d.responses[i];return '<div class="review-row"><div><h3>'+esc(LAWS[x.id].name)+' · '+(x.mode===0?"Application":"Recognition")+'</h3><p>'+esc(q.prompt)+'</p><p style="margin-top:6px"><strong style="color:var(--text)">Correct: </strong>'+esc(q.correct)+'</p>'+(!r?.correct?'<p style="color:var(--red)">Your answer: '+esc(r?.answer||"Unanswered")+'</p>':'')+'</div><div style="text-align:right"><span class="'+(r?.correct?"green":"muted")+'">'+(r?.correct?"✓ Correct":"× Review")+'</span><br><button class="link" style="margin-top:7px;font-size:.8rem" onclick="App.openLaw('+x.id+')">Open lesson</button></div></div>';}).join("")+'</section>';
}
function retryMisses(){const d=state.draft;if(!d)return;const q=d.questions.filter((x,i)=>!d.responses[i]?.correct);setQuizDraft(q,"Retry missed questions");}
function progress(){
 const complete=state.completed.length,master=masterCount(),finishedDays=Array.from({length:250},(_,i)=>i).filter(i=>state.completed.includes(2*i)&&state.completed.includes(2*i+1)).length;
 return '<div class="page-head"><div><div class="eyebrow">Your learning record</div><h1>Progress dashboard</h1><p>Completion measures lessons marked complete. Mastery requires the latest answers on both checks for a law to be correct.</p></div><button class="btn" onclick="App.openLaw('+nextIncomplete()+')">Continue learning</button></div><div class="stats">'+stat("Completed",complete+"/500",Math.round(complete/TOTAL*100)+"% of course")+stat("Mastered",master+"/500","Both question types")+stat("Quiz accuracy",state.attempts.length?accuracy()+"%":"—",state.attempts.length+" all-time attempts")+stat("Activity streak",streak()+" "+(streak()===1?"day":"days"),state.days.length+" active calendar days")+'</div><div class="progress-layout section"><section class="card"><h2>Module progress</h2><p style="margin:8px 0">Completed and mastered lessons are measured separately.</p>'+GROUPS.map((g,i)=>{const done=countGroup(i),m=LAWS.filter(l=>l.group===i&&mastered(l.id)).length,n=groupSize(i);return '<div class="progress-group"><div class="row"><strong><span class="dot" style="--c:'+g.color+'"></span>'+esc(g.name)+'</strong><small>'+done+'/'+n+' completed</small></div>'+track(done/n*100,g.color)+'<div class="row"><small>'+m+'/'+n+' mastered</small><button class="link" onclick="App.openModule('+i+')">Review</button></div></div>';}).join("")+'</section><div class="stack"><section class="card"><h2>250-day journey</h2><p style="margin-top:8px">'+finishedDays+' of 250 study days complete. Each day contains two lessons.</p><div class="calendar">'+Array.from({length:250},(_,i)=>{const c=[2*i,2*i+1].filter(id=>state.completed.includes(id)).length;return '<button class="day '+(c===2?"done":c===1?"partial":"")+'" onclick="App.openLaw('+(!state.completed.includes(2*i)?2*i:2*i+1)+')" aria-label="Day '+(i+1)+', '+c+' of 2 complete">'+(i+1)+'</button>';}).join("")+'</div><button class="link" style="margin-top:13px" onclick="App.go(\'plan\')">Open study roadmap</button></section><section class="card"><h3>Personal collection</h3><div class="row" style="margin-top:10px"><small>'+state.favorites.length+' bookmarked laws</small><button class="link" onclick="App.openLibrary(\'saved\')">Explore</button></div><div class="row" style="margin-top:10px"><small>'+Object.keys(state.notes).length+' personal reflections</small><button class="link" onclick="App.go(\'journal\')">Journal</button></div><div class="row" style="margin-top:10px"><small>'+missedQuestions().length+' missed questions</small><button class="link" onclick="App.startMissed()" '+(missedQuestions().length?"":"disabled")+'>Practice</button></div></section></div></div><div class="section"><div class="section-head"><div><h2>Quiz history</h2><p>Completed full quiz sessions, newest first.</p></div></div><section class="card">'+(state.sessions.length?[...state.sessions].reverse().slice(0,20).map(s=>'<div class="review-row"><div><h3>'+esc(s.label)+'</h3><small>'+esc(s.date)+'</small></div><div><strong>'+s.score+'/'+s.total+'</strong><small style="display:block">'+Math.round(s.score/s.total*100)+'%</small></div></div>').join(""):'<p>No completed quiz sessions yet. <button class="link" onclick="App.go(\'quiz\')">Take your first quiz.</button></p>')+'</section></div><section class="section"><div class="card stack"><h2>Manage your data</h2><p>Progress, answers, bookmarks and notes are stored locally in this browser. Export a backup to move them to another device. Import replaces your local progress.</p><div class="row wrap" style="justify-content:flex-start"><button class="btn secondary" onclick="App.exportData()">Export progress</button><button class="btn secondary" onclick="App.importData()">Import backup</button><button class="btn ghost" onclick="App.resetData()">Reset progress</button></div></div></section>';
}
function plan(){return '<div class="page-head"><div><div class="eyebrow">Two laws per day</div><h1>Your 250-day roadmap</h1><p>Follow the sequence, test each concept, then record one specific application. Complete at your own pace; days are learning milestones, not fixed calendar dates.</p></div><button class="btn" onclick="App.openLaw('+nextIncomplete()+')">Continue plan</button></div><div class="law-grid">'+Array.from({length:Math.min(25,ROADMAP-planPage*25)},(_,n)=>{const i=planPage*25+n,ids=[i*2,i*2+1],c=ids.filter(id=>state.completed.includes(id)).length;return '<article class="card stack"><div class="row"><span class="tag">Day '+(i+1)+'</span><small class="'+(c===2?"green":"")+'">'+c+'/2 complete</small></div>'+track(c/2*100)+ids.map(id=>'<div class="row" style="align-items:start"><button class="link" style="color:var(--text);text-align:left" onclick="App.openLaw('+id+')">'+esc(LAWS[id].name)+'</button><span class="checkmark">'+(state.completed.includes(id)?"✓":"")+'</span></div>').join("")+'</article>';}).join("")+'</div>'+pagination(planPage,Math.ceil(ROADMAP/25),"planPage");}
function journal(){
 const entries=Object.entries(state.notes).filter(([id,n])=>validId(+id)&&n.text.trim()).sort((a,b)=>b[1].date.localeCompare(a[1].date));
 return '<div class="page-head"><div><div class="eyebrow">Make theory personal</div><h1>Reflection journal</h1><p>Every law includes a private application prompt. Your reflections are saved here and remain local to this browser.</p></div><button class="btn" onclick="App.openLaw('+nextIncomplete()+')">Open next lesson</button></div>'+(entries.length?'<div class="journal-grid">'+entries.map(([id,n])=>'<article class="card note-card"><div class="row wrap"><div><small>'+esc(GROUPS[LAWS[id].group].name)+' · '+esc(n.date)+'</small><h3>'+esc(LAWS[id].name)+'</h3></div><div class="row"><button class="link" onclick="App.openLaw('+id+')">Edit</button><button class="link" style="color:var(--red)" onclick="App.clearNote('+id+')">Delete</button></div></div><p>'+esc(n.text)+'</p></article>').join("")+'</div>':'<div class="empty"><h2>No reflections yet</h2><p style="margin:9px 0 15px">Open a law and write a practical next step in its personal application box.</p><button class="btn" onclick="App.openLaw('+nextIncomplete()+')">Start a reflection</button></div>');
}
const READING=[
 ["Framing","APA Dictionary of Psychology","https://dictionary.apa.org/framing"],
 ["Confirmation bias","APA Dictionary of Psychology","https://dictionary.apa.org/confirmation-bias"],
 ["Planning fallacy","APA Dictionary of Psychology","https://dictionary.apa.org/planning-fallacy"],
 ["Anchoring bias","APA Dictionary of Psychology","https://dictionary.apa.org/anchoring-bias"],
 ["Dunning–Kruger: original study","Kruger & Dunning (1999), Journal of Personality and Social Psychology","https://pubmed.ncbi.nlm.nih.gov/10626367/"],
 ["Dunning–Kruger: competing interpretations","Kruger & Dunning (2002), response discussing alternative statistical explanations","https://pubmed.ncbi.nlm.nih.gov/11831409/"],
 ["Spotlight effect","Gilovich, Medvec & Savitsky (2000)","https://pubmed.ncbi.nlm.nih.gov/10707330/"],
 ["Choice complexity and overload","Scheibehenne and colleagues, choice complexity research","https://pubmed.ncbi.nlm.nih.gov/19766972/"],
 ["Spaced retrieval","Karpicke & Bauernschmidt (2011)","https://pubmed.ncbi.nlm.nih.gov/21574747/"],
 ["Distributed practice","Cepeda and colleagues (2006), quantitative synthesis","https://pubmed.ncbi.nlm.nih.gov/16719566/"],
 ["Testing effect","Practicing Retrieval Facilitates Learning (2020)","https://pubmed.ncbi.nlm.nih.gov/33006925/"],
 ["Growth mindset interventions","Systematic review and meta-analysis (2023)","https://pubmed.ncbi.nlm.nih.gov/36227318/"]
];
function about(){return '<div class="page-head"><div><div class="eyebrow">Read critically</div><h1>About these laws</h1><p>This course is a practical collection of ideas about judgment, productivity, learning and strategy, not a catalog of universal scientific laws.</p></div></div><div class="stack"><section class="card lesson-section"><h2>How to interpret the course</h2><div class="content-block"><h3>Research phenomena and learning theories</h3><p>These are studied patterns whose magnitude, generality and reproducibility can vary. Consider the scope notes on each lesson, and do not treat a single effect as an explanation for every behavior.</p></div><div class="content-block"><h3>Heuristics and philosophical maxims</h3><p>These are rules of thumb for reasoning and action. They can be useful without being precise empirical laws. Test whether the principle fits your circumstances.</p></div><div class="content-block"><h3>Mathematical and economic models</h3><p>Models depend on assumptions. Numerical labs are hypothetical demonstrations; their inputs and outcomes are not personal predictions or investment advice.</p></div></section><section class="card lesson-section"><h2>Study method</h2><p>Read the idea, explore the example, write a concrete use case, answer the two knowledge checks and return to missed questions. Completion is self-reported; mastery is a simple practice indicator rather than an independent credential.</p></section><section class="card"><h2>Selected research & reading</h2><p style="margin:10px 0 18px">These are useful starting points for several research-based concepts, not an exhaustive bibliography for all 500 lessons.</p><div class="sources">'+READING.map(([title,author,url])=>'<div><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer"><strong>'+esc(title)+'</strong></a><p style="font-size:.85rem">'+esc(author)+'</p></div>').join("")+'</div></section><section class="card stack"><h2>Privacy & accessibility</h2><p>No account or third-party analytics is required by the application. Progress is stored in your current browser; site hosting access is separate. Use Export progress to create a backup. The site follows your reduced-motion preference and supports keyboard navigation; Alt + Left/Right changes lessons.</p><p>Artwork is original generated editorial illustration for the modules. Storyboards, scenarios, questions and lab datasets are illustrative learning examples.</p></section></div>';}
function exportData(){
 const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="mental-models-progress-"+localDate()+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast("Progress backup exported.");
}
function importData(){$("#importFile").click();}
$("#importFile").addEventListener("change",async e=>{
 const file=e.target.files[0];if(!file)return;
 try{if(file.size>8*1024*1024)throw Error("File too large");const raw=JSON.parse(await file.text());if(raw.version!==1||!Array.isArray(raw.completed)||!Array.isArray(raw.attempts))throw Error("Invalid backup");if(confirm("Replace all local progress with this backup?")){state=normalize(raw);document.documentElement.dataset.theme=state.theme;lessonId=-1;lessonResponse=null;save();render();toast("Backup imported.");}}catch{toast("Unable to import. Choose a valid Mental Models progress backup.");}finally{e.target.value="";}
});
function resetData(){if(!confirm("Erase all local lessons, bookmarks, notes, and quiz history? Export a backup first if needed."))return;const theme=state.theme;state=fresh();state.theme=theme;lessonId=-1;lessonResponse=null;save();render();toast("Local progress reset.");}
window.App={practice,libraryPage:n=>{libraryPage=n;updateLibrary();document.querySelector("#resultCount").scrollIntoView({block:"start"})},planPage:n=>{planPage=n;render()},go,openLaw,openModule,openLibrary,theme,openMenu,filterGroup:setFilterGroup,filterStatus:v=>{libraryPage=0;filterStatus=v;updateLibrary()},filterType:v=>{libraryPage=0;filterType=v;updateLibrary()},search:v=>{libraryPage=0;query=v;updateLibrary()},toggleFavorite,toggleComplete,setStage,stage:()=>stageStep,playStage,saveNote,clearNote,answerLesson,setLessonMode,retryLesson:()=>{lessonResponse=null;renderLessonQuiz();},startQuiz,startModuleQuiz,startMissed,answerQuiz,nextQuiz,exitQuiz,retryMisses,exportData,importData,resetData};
document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("#main").focus();$("#main").scrollIntoView({block:"start"});});
window.addEventListener("hashchange",()=>render());
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();if(path().page==="lesson"&&validId(lessonId)&&e.altKey&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){e.preventDefault();if(e.key==="ArrowLeft"&&lessonId>0)openLaw(lessonId-1);if(e.key==="ArrowRight"&&lessonId<59)openLaw(lessonId+1);}});
render();
