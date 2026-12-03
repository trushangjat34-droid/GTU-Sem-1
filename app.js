const $=s=>document.querySelector(s),KEY="gtuhub1";
let S={units:{},ma:[],plan:[],bm:[],dark:0};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const pct=(d,t)=>t?Math.round(d*100/t):0,bar=p=>`<div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;
const subP=id=>{const u=S.units[id]||[];return pct(u.filter(x=>x.d).length,u.length)};
const maP=()=>pct(S.ma.length,8);
const PAGES=[["home","Dashboard"],...SUBJECTS.map(s=>[s.id,s.n.length>28?s.n.slice(0,26)+"...":s.n]),["exam","Examinations"],["pyq","Question papers"],["plan","Study planner"],["quiz","Practice quiz"],["bm","Bookmarks"],["about","About and sources"]];
const link=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t} (external site)</a>`;
const R={
home(){const q=($("#q").value||"").toLowerCase(),l=SUBJECTS.filter(s=>(s.n+s.c).toLowerCase().includes(q));
return`<h1>Your GTU MBA Semester 1 preparation</h1><p class="note">Progress is saved only on this browser and device. There are no accounts and no cloud sync.</p><div class="grid">${l.map(s=>{const p=s.id=="ma"?maP():subP(s.id);return`<a class="card" href="#${s.id}"><b>${s.n}</b><br><span class="tag">${s.c}</span><p>${s.id=="ma"?"8-step plan: "+p+"%":"Topics done: "+p+"%"}</p>${bar(p)}</a>`}).join("")||"<p>No subject matches your search.</p>"}</div>`},
exam(){return`<h1>Examinations</h1><div class="note"><b>Not yet verified:</b> GTU external and internal marks distribution, and the official paper pattern. Check the current GTU syllabus and circulars before relying on any pattern.</div>
<div class="card"><h2>College-specific pattern (student-provided, unverified)</h2><ul><li>Q1: 8 marks, terms worth 2 marks each.</li><li>Q2: 7 marks compulsory, remaining subparts with OR choices.</li><li>Q3 and Q4: OR choices.</li></ul><p>This is not presented as the official GTU pattern.</p></div>
<div class="card"><h2>Suggested study strategy (general advice)</h2><ul><li>Theory: define, explain with a point-wise structure, then add a short example.</li><li>Numerical: write the format first, show working notes, and box the final answer.</li><li>Time: split time by marks, attempt every question, and leave 10 minutes to review.</li><li>Last day: revise formulas, definitions and one solved problem per topic. Do not start new topics.</li></ul></div>
<div class="card"><h2>Not available yet</h2><p>Verified 2-mark term lists, sample papers and internal exam details are not included. They need the official syllabus and real papers.</p></div>`},
pyq(){return`<h1>Previous-year question papers</h1><div class="note">No papers are hosted here and no repetition analysis is shown, because no papers were analysed. Use the sources below and filter by subject, year and Summer or Winter there.</div><div class="card">${link("https://www.gtu.ac.in/student-corner/examination/question-paper-repository","Official GTU question paper repository")}</div><div class="card">${link("https://previousyearquestions.app/gtu/mba/","Reference: previousyearquestions.app GTU MBA")}</div>`},
plan(){const p=S.plan;return`<h1>Study planner</h1><div class="card"><p>Daily checklist. Add what you plan to study today.</p><input type="text" id="pi" placeholder="e.g. Ratio analysis, 1 hour"> <button class="p" data-a="padd">Add</button>${p.map((x,i)=>`<label class="c"><input type="checkbox" data-a="pt" data-i="${i}" ${x.d?"checked":""}><span>${esc(x.t)}</span></label><button data-a="pdel" data-i="${i}">Remove</button>`).join("")||"<p>No tasks yet.</p>"}<p><button data-a="pclr">Clear completed</button></p></div>`},
quiz(){return`<h1>Practice quiz</h1><div class="note">Five basic questions written for practice. They are not from GTU papers and do not predict the exam.</div><div class="card" id="qz">${QUIZ.map((x,i)=>`<fieldset><legend><b>${i+1}. ${x.q}</b></legend>${x.o.map((o,j)=>`<label class="c"><input type="radio" name="q${i}" value="${j}">${o}</label>`).join("")}</fieldset>`).join("")}<p><button class="p" data-a="score">Check score</button></p><p id="sc" aria-live="polite"></p></div>`},
bm(){return`<h1>Bookmarked questions</h1>${S.bm.map((t,i)=>`<div class="card">${esc(t)}<p><button data-a="bmdel" data-i="${i}">Remove</button></p></div>`).join("")||"<p>Nothing saved. Use Bookmark on a theory question in a subject page.</p>"}`},
about(){return`<h1>About and sources</h1><div class="card"><h2>Source labels</h2><ul><li><b>Student-provided:</b> subject names and codes, college paper pattern.</li><li><b>Faculty-provided:</b> the Management Accounting 8-step plan (as supplied by the student).</li><li><b>Suggested study strategy:</b> priority combinations and tips. Not a guarantee of passing.</li><li><b>Officially verified:</b> nothing yet. Syllabus units and marks still need checking against ${link("https://www.gtu.ac.in/","gtu.ac.in")}.</li></ul></div>`},
subj(id){const s=SUBJECTS.find(x=>x.id==id),u=S.units[id]||[];
let h=`<h1>${s.n}</h1><span class="tag">${s.c}</span> <span class="tag">code: student-provided</span><div class="note"><b>Syllabus and marks weightage: not yet verified.</b> Add units from the official GTU syllabus below to track them. Nothing here claims a question will appear.</div>
<div class="card"><h2>Topic tracker (${subP(id)}% done)</h2>${bar(subP(id))}<p><input type="text" id="ui" placeholder="Unit or topic name"> <button class="p" data-a="uadd" data-id="${id}">Add</button></p>${u.map((x,i)=>`<label class="c"><input type="checkbox" data-a="ut" data-id="${id}" data-i="${i}" ${x.d?"checked":""}><span>${esc(x.t)}</span></label>`).join("")||"<p>No topics yet.</p>"}</div>
<div class="card">Previous papers: <a href="#pyq">see Question papers</a></div>`;
if(id=="ma")h+=maHtml();return h},
};
function maHtml(){const m=S.ma;const row=n=>`<label class="c"><input type="checkbox" data-a="mat" data-i="${n}" ${m.includes(n)?"checked":""}><span>Step ${n}: ${MA_STEPS[n-1]}</span></label>`;
return`<div class="card"><h2>Faculty-provided 8-step plan: ${maP()}% done</h2>${bar(maP())}${MA_STEPS.map((_,i)=>row(i+1)).join("")}</div>
<div class="card"><h2>Suggested priority combination</h2><p>Steps ${MA_PRIORITY.join(", ")}. Backup: Steps ${MA_BACKUP.join(" and ")}.</p><p class="note">This is a study strategy, not a guarantee of passing.</p></div>
<div class="card"><h2>Theory practice questions</h2>${MA_THEORY.map(t=>`<p>${t} <button data-a="bm" data-t="${esc(t)}">Bookmark</button></p>`).join("")}</div>
<div class="card"><h2>Formula sheet (general accounting knowledge)</h2><table>${FORMULAS.map(f=>`<tr><th>${f[0]}</th><td>${f[1]}</td></tr>`).join("")}</table></div>
<div class="card"><h2>Not yet included</h2><p>Beginner explanations, solved numerical examples and practice numericals for each step are not written yet.</p></div>`}
function render(){const h=(location.hash||"#home").slice(1),pg=PAGES.find(p=>p[0]==h)?h:"home";
$("#nav").innerHTML=PAGES.map(p=>`<a href="#${p[0]}" class="${p[0]==pg?"on":""}">${esc(p[1])}</a>`).join("");
$("#app").innerHTML=R[pg]?R[pg]():R.subj(pg);$("#nav").classList.remove("open")}
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b||b.tagName=="INPUT")return;const a=b.dataset.a,i=+b.dataset.i;
if(a=="padd"){const v=$("#pi").value.trim();if(v)S.plan.push({t:v,d:0})}
else if(a=="pdel")S.plan.splice(i,1);else if(a=="pclr")S.plan=S.plan.filter(x=>!x.d);
else if(a=="uadd"){const v=$("#ui").value.trim();if(v){(S.units[b.dataset.id]=S.units[b.dataset.id]||[]).push({t:v,d:0})}}
else if(a=="bm"){if(!S.bm.includes(b.dataset.t))S.bm.push(b.dataset.t)}
else if(a=="bmdel")S.bm.splice(i,1);
else if(a=="score"){let s=0;QUIZ.forEach((x,k)=>{const r=document.querySelector(`input[name=q${k}]:checked`);if(r&&+r.value==x.a)s++});$("#sc").textContent=`Score: ${s} of ${QUIZ.length}`;return}
save();render()});
document.addEventListener("change",e=>{const b=e.target;if(b.type!="checkbox")return;const a=b.dataset.a,i=+b.dataset.i;
if(a=="pt")S.plan[i].d=b.checked?1:0;else if(a=="ut")S.units[b.dataset.id][i].d=b.checked?1:0;
else if(a=="mat"){S.ma=b.checked?[...new Set([...S.ma,i])]:S.ma.filter(x=>x!=i)}else return;save();render()});
$("#menu").onclick=()=>$("#nav").classList.toggle("open");
$("#q").oninput=()=>{if((location.hash||"#home")!="#home")location.hash="home";else render()};
const setT=()=>{document.documentElement.dataset.t=S.dark?"dark":"light";$("#theme").textContent=S.dark?"Light mode":"Dark mode"};
$("#theme").onclick=()=>{S.dark=S.dark?0:1;save();setT()};
window.addEventListener("hashchange",render);setT();render();
