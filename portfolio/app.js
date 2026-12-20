'use strict';
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const details = {
 energy:{type:'AI / ML · TEAM RESEARCH · 2026',title:'Residential Appliance Energy Forecasting',intro:'Multi-regime stacking and psychrometric feature engineering for residential appliance energy forecasting.',sections:[['The challenge','Residential appliance consumption is irregular and frequently spikes. Conventional regression models can struggle to represent both normal and high-consumption regimes.'],['The approach','The team worked with 19,735 readings from the UCI Appliances Energy Prediction dataset. The system used a LightGBM spike classifier, two log-space LightGBM regressors, a Ridge meta-stacker and 108 engineered features, including thermal gradients and vapor pressure deficit.'],['Evaluation','The chronological 80/20 holdout produced RMSE 59.51 Wh, MAE 24.79 Wh, R² 0.5727 and MAPE 20.43%. The Ridge and Random Forest baselines had RMSE of 85.98 Wh and 209.38 Wh, respectively.'],['Explainability','TreeSHAP was used to examine model drivers, including recent consumption, indoor temperature differences and lighting-related features. Research supervised by Dr. Sanjay Kumar.']],note:'Results from the academic project report; not a claim of published peer-reviewed findings.'},
 agri:{type:'APPLIED ML · COLLABORATIVE PROJECT',title:'AgriVisionAI',intro:'A machine-learning agriculture assistant, built to explore data-driven recommendations for farming decisions.',sections:[['Problem','Crop selection, fertilization and market planning depend on a combination of soil, climate and other agricultural data.'],['Approach','The repository documents crop recommendations based on nutrients and weather, fertilizer suggestions, and crop price prediction. It includes a Streamlit frontend, Python backend, notebooks, datasets and training modules.'],['Technology','Pandas, NumPy, Scikit-learn, XGBoost, CatBoost and Joblib feature in the project’s documented stack.'],['Collaboration','Developed as a team project with Surya and Adarsh.']],repo:'https://github.com/Aryanish2805/AgriVisionAI',note:'Features summarized from the public project README; the live application and model performance have not been independently tested.'},
 analyzer:{type:'BACKEND DEVELOPMENT · PUBLIC REPOSITORY',title:'GitHub Profile Analyzer API',intro:'A Node.js and Express service that retrieves GitHub profile and repository data, then turns it into structured analytics.',sections:[['Core functionality','The project README describes profile analysis, normalized scoring, recent-activity metrics, language analysis and comparison of up to five profiles.'],['Architecture','REST APIs with Express, MySQL storage, an MVC-oriented structure, pagination and filtering. The documentation describes in-memory caching, multi-tier rate limiting and JWT-protected endpoints.'],['Developer experience','Swagger API documentation, a Postman collection, Jest tests, Docker configuration and a frontend for viewing analytics are included.']],repo:'https://github.com/Aryanish2805/Github-profile-analyzer',note:'Summarized from the public repository; deployment and production performance are not independently verified.'},
 mood:{type:'HACKATHON · PRODUCT CONCEPT',title:'MoodBloom',intro:'A wellness-oriented product concept designed around mood awareness and self-reflection.',sections:[['The idea','A lightweight app concept that makes daily mood reflection approachable and encourages positive self-awareness.'],['Proposed experience','Designed around mood check-ins, journaling and small personal development activities. The preview is an illustrative design, not a screenshot of a deployed app.'],['Outcome','Pitched by Team Samosa, placing fifth at Chandigarh University’s Ideathon.']],note:'Hackathon concept; not a clinical tool or a claim of a released product.'},
 urban:{type:'STARTUP CONCEPT',title:'UrbanSphere',intro:'An integrated concept for making essential urban services easier to discover and coordinate.',sections:[['The problem','Civic issues, student resources, safety support and public transparency often rely on fragmented services.'],['Proposed solution','A connected platform with civic complaint reporting, student services, safety information and public spending transparency.'],['Technical direction','Potential features include location-aware reporting, duplicate detection, workflow tracking, and a shared service interface.']],note:'Exploratory concept, not a deployed public service.'},
 srms:{type:'SYSTEMS PROGRAMMING · PUBLIC REPOSITORY',title:'Student Record Management System',intro:'A C programming project focused on organizing and maintaining student information.',sections:[['Purpose','Practice structured data management through a command-line student record application.'],['Learning focus','Fundamental C programming, data organization, control flow and problem solving.']],repo:'https://github.com/Aryanish2805/STUDENT-RECORD-MANAGEMENT-SYSTEM',note:'The terminal design is illustrative rather than an actual screenshot.'},
 bank:{type:'DATA STRUCTURES · PUBLIC REPOSITORY',title:'Bank Token Management System',intro:'A queue-based C project modeling the order in which customers receive service.',sections:[['Approach','First-in, first-out ordering: tokens are added at the rear and served from the front, making queue operations concrete.'],['Learning focus','Queue data structures, enqueue and dequeue operations, control flow and basic customer flow management.']],repo:'https://github.com/Aryanish2805/Bank-token-management-system-BY-QUEUE-',note:'The visual demonstrates queue logic, not a deployed banking application.'},
 organ:{type:'SOCIAL IMPACT · CONCEPT',title:'Organ Donation System',intro:'A web platform concept focused on making donation information and registration easier to access.',sections:[['Purpose','Explore ways to make information about donation more understandable and accessible.'],['Proposed modules','Informational resources, registration guidance and coordination workflows. A real service would require medical, legal, privacy and identity safeguards.']],note:'Product exploration only; not a medical or transplant coordination service.'}
};
const stack = {
 big:{title:'Big data engineering',description:'My focus is moving data from APIs and databases into analytics workflows. I use Python and SQL, and worked with Kafka in the JPMorgan Chase Forage simulation. My learning roadmap includes Apache Spark, Hadoop, Airflow and data warehousing.',tech:[['Py','Python'],['SQL','SQL'],['K','Apache Kafka'],['ETL','Data pipelines'],['PD','Pandas'],['PG','PostgreSQL'],['M','MongoDB'],['API','REST APIs']]},

 web:{title:'Full-stack development',description:'Building responsive interfaces and backend services, with a focus on practical web applications and APIs.',tech:[['JS','JavaScript'],['RE','React'],['ND','Node.js'],['EX','Express'],['HT','HTML / CSS'],['TW','Tailwind CSS'],['API','REST APIs'],['JV','Java']]},
 ai:{title:'AI & machine learning',description:'Exploring data-driven prediction, feature engineering, model evaluation and explainable AI through academic projects.',tech:[['PY','Python'],['SK','Scikit-learn'],['LG','LightGBM'],['XG','XGBoost'],['CB','CatBoost'],['SH','SHAP'],['PD','Pandas / NumPy'],['ST','Streamlit']]},
 cs:{title:'Computer science',description:'Strengthening algorithmic thinking, systems fundamentals and problem-solving through coursework and practical applications.',tech:[['C','C'],['C++','C++'],['DS','Data structures'],['ALG','Algorithms'],['OS','Operating systems'],['DB','DBMS'],['SD','System design'],['GIT','Git / GitHub']]},
 db:{title:'Data & infrastructure',description:'Learning how applications store, retrieve and manage data, with practical experience in database-backed APIs.',tech:[['M','MongoDB'],['SQL','MySQL'],['PG','PostgreSQL'],['H2','H2 Database'],['K','Kafka'],['DO','Docker'],['JWT','JWT auth'],['SW','Swagger']]}
};
const dialog = $('#project-dialog');
const searchDialog = $('#search-dialog');
function openProject(id) {
 const item=details[id]; if(!item)return;
 const visual=$('.project-open[data-id="'+id+'"] .project-visual');
 const tags=$('.project-open[data-id="'+id+'"] .tag-row');
 $('#detail-body').innerHTML='<div class="section-kicker"><span></span>'+esc(item.type)+'</div><h2>'+esc(item.title)+'</h2><p>'+esc(item.intro)+'</p>'+(visual?'<div class="detail-visual">'+visual.outerHTML+'</div>':'')+'<div class="detail-sections">'+item.sections.map(([title,body])=>'<div class="detail-section"><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p></div>').join('')+'</div>'+(tags?tags.outerHTML:'')+(item.repo?'<a class="primary repo-action" href="'+esc(item.repo)+'" target="_blank" rel="noopener noreferrer">View source on GitHub</a>':'')+'<p class="detail-note">'+esc(item.note)+'</p>';
 dialog.showModal();
 $('.close-dialog',dialog).focus();
}
$$('.project-open').forEach(btn=>btn.addEventListener('click',()=>openProject(btn.dataset.id)));
$$('dialog').forEach(d=>{
 $('.close-dialog',d).addEventListener('click',()=>d.close());
 d.addEventListener('click',e=>{if(e.target===d)d.close()});
 d.addEventListener('close',()=>document.body.classList.toggle('modal-open',!!$('dialog[open]')));
});
$$('.filter').forEach(btn=>btn.addEventListener('click',()=>{
 const category=btn.dataset.filter;
 $$('.filter').forEach(b=>{b.classList.toggle('selected',b===btn);b.setAttribute('aria-pressed',String(b===btn))});
 let count=0;
 $$('.project').forEach(p=>{p.hidden=category!=='all'&&category!==p.dataset.category;if(!p.hidden)count++});
 $('#work-count').textContent=String(count).padStart(2,'0');
}));
function renderStack(id) {
 const data=stack[id];
 $('#stack-panel').innerHTML='<h3>'+esc(data.title)+'</h3><p>'+esc(data.description)+'</p><div class="stack-tech">'+data.tech.map(([abbr,name])=>'<div class="tech-item"><strong aria-hidden="true">'+esc(abbr)+'</strong><span>'+esc(name)+'</span></div>').join('')+'</div>';
 $$('.stack-tab').forEach(btn=>{const selected=btn.dataset.stack===id;btn.classList.toggle('active',selected);btn.setAttribute('aria-selected',String(selected));btn.tabIndex=selected?0:-1});
 $('#stack-panel').setAttribute('aria-labelledby','tab-'+id);
}
const tabs=$$('.stack-tab');
tabs.forEach((btn,i)=>{btn.addEventListener('click',()=>renderStack(btn.dataset.stack));btn.addEventListener('keydown',e=>{let n;if(['ArrowRight','ArrowDown'].includes(e.key))n=(i+1)%tabs.length;if(['ArrowLeft','ArrowUp'].includes(e.key))n=(i+tabs.length-1)%tabs.length;if(e.key==='Home')n=0;if(e.key==='End')n=tabs.length-1;if(n!==undefined){e.preventDefault();renderStack(tabs[n].dataset.stack);tabs[n].focus()}})});
renderStack('big');
const themeBtn=$('#theme-toggle');
function changeTheme(theme){document.documentElement.dataset.theme=theme;themeBtn.textContent=theme==='dark'?'☼':'☾';themeBtn.setAttribute('aria-label','Switch to '+(theme==='dark'?'light':'dark')+' theme');try{localStorage.setItem('ar-theme',theme)}catch{}}
try{const theme=localStorage.getItem('ar-theme');if(['light','dark'].includes(theme))changeTheme(theme)}catch{}
themeBtn.addEventListener('click',()=>changeTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
const menu=$('#menu-toggle'), nav=$('#navigation');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
$$('nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));
const searchEntries=[
 ...Object.entries(details).map(([id,item])=>({name:item.title,category:'Project',keywords:item.intro+' '+item.type+' '+item.sections.flat().join(' '),run:()=>openProject(id)})),
 ...Object.entries(stack).map(([id,item])=>({name:item.title,category:'Skills',keywords:item.description+' '+item.tech.flat().join(' '),run:()=>{renderStack(id);location.hash='skills'}})),
 ...[['Home','home'],['Selected projects','work'],['Open source repositories','repositories'],['Research & competitions','journey'],['Credentials & milestones','credentials'],['About Aryanish','about'],['Contact & social profiles','contact']].map(([name,id])=>({name,category:'Section',keywords:id,run:()=>{if(id==='repositories')$('#repositories').open=true;location.hash=id}}))
];
let activeResults=[];
function renderSearch(query='') {
 const words=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
 activeResults=searchEntries.filter(e=>words.every(w=>(e.name+' '+e.keywords).toLowerCase().includes(w)));
 $('#search-results').innerHTML=activeResults.length?activeResults.map((e,i)=>'<button class="search-result" data-result="'+i+'"><span>'+esc(e.name)+'</span><small>'+esc(e.category)+'</small></button>').join(''):'<div class="search-empty">No matching results. Try a project name or skill.</div>';
 $$('.search-result').forEach(btn=>btn.addEventListener('click',()=>{const entry=activeResults[Number(btn.dataset.result)];searchDialog.close();entry.run()}));
}
function openSearch(){if(dialog.open)return;if(!searchDialog.open){searchDialog.showModal();$('#search-input').value='';renderSearch();$('#search-input').focus()}}
$('#search-open').addEventListener('click',openSearch);
$('#search-input').addEventListener('input',e=>renderSearch(e.target.value));
$('#search-input').addEventListener('keydown',e=>{if(e.key==='Enter'&&activeResults.length){e.preventDefault();const entry=activeResults[0];searchDialog.close();entry.run()}if(e.key==='ArrowDown'){$('.search-result')?.focus();e.preventDefault()}});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(searchDialog.open)searchDialog.close();else openSearch()}});
let toastTimer;
function toast(message){const toast=$('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}
const intro='Aryanish Singh Rathore — Big Data Engineer and B.Tech Computer Science and Engineering student at SRM University–AP, focused on full-stack development, backend engineering and machine learning. Email: aryanish123@gmail.com | Phone: +91 98878 40665. My projects include AgriVisionAI, GitHub Profile Analyzer, residential appliance energy forecasting, and MoodBloom. GitHub: https://github.com/Aryanish2805 | LinkedIn: https://www.linkedin.com/in/aryanish-rathore-78a7a0321/';
async function copyIntro(){try{await navigator.clipboard.writeText(intro);toast('Professional introduction copied.')}catch{const field=document.createElement('textarea');field.value=intro;field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();const copied=document.execCommand('copy');field.remove();toast(copied?'Professional introduction copied.':'Could not copy. Please use your browser’s clipboard permissions.')}}
$('#copy-intro').addEventListener('click',copyIntro);
$('#print-portfolio').addEventListener('click',()=>window.print());
if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){$$('nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))}}),{rootMargin:'-18% 0px -60% 0px'});$$('main section[id]').forEach(e=>io.observe(e))}
const canvas=$('#stream'),ctx=canvas.getContext('2d'),motion=$('#motion');
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,w,h,t=0,stamp=0,frameId;
function paint(){
 ctx.clearRect(0,0,w,h);
 const dark=document.documentElement.dataset.theme==='dark';
 for(let j=0;j<38;j++){
 const y=x=>h*(.73+.11*Math.sin(x*5+t+j*.055+scrollY*.001)+.065*Math.cos(x*8-t*.6+j*.09))+(j-19)*3;
 ctx.beginPath();
 for(let i=0;i<=130;i++){let x=i/130;ctx.lineTo(x*w,y(x))}
 ctx.strokeStyle=j%3?'#23cfc8':'#578eff';ctx.globalAlpha=dark?.17:.14;ctx.lineWidth=.85;ctx.stroke();
 for(let k=0;k<4;k++){let x=(k*.25+j*.397+t*.042)%1;ctx.fillStyle=dark?'#93fffa':'#006a80';ctx.globalAlpha=.6;ctx.beginPath();ctx.arc(x*w,y(x),j%4===0?1.8:1,0,7);ctx.fill()}
 }
}
function size(){w=innerWidth;h=innerHeight;let d=Math.min(devicePixelRatio,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);paint()}
function tick(now){if(now-stamp>32){t+=Math.min(60,now-stamp)*.00042;stamp=now;paint()}frameId=requestAnimationFrame(tick)}
function animate(){cancelAnimationFrame(frameId);motion.textContent=playing?'Ⅱ':'▶';motion.setAttribute('aria-label',(playing?'Pause':'Play')+' background animation');if(playing)frameId=requestAnimationFrame(tick)}
motion.onclick=()=>{playing=!playing;animate()};size();animate();addEventListener('resize',size);themeBtn.addEventListener('click',paint);
addEventListener('scroll',()=>{$('#progress').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%'},{passive:true});
if('IntersectionObserver' in window){let reveal=new IntersectionObserver(items=>items.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');reveal.unobserve(e.target)}}),{rootMargin:'0px 0px 40px'});$$('.section-head,.journey-feature,.credential-card,.about-copy,.contact-panel,.stack-layout').forEach(el=>{el.classList.add('rise');reveal.observe(el)})}

document.getElementById('research-detail').onclick=()=>openProject('energy');
