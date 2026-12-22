"use strict";
const modules=[window.GENAI,window.ML,window.DL,window.RL];
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const key="technical-hub-progress-v1";
let state={};try{state=JSON.parse(localStorage.getItem(key)||"{}")||{}}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}stats()}
function current(){return modules[Number($("module").value)||0]}
function stats(){const m=current(),all=[...m.oral,...m.mcq,...m.code];const n=all.filter(q=>typeof state[q.id]==="number"||typeof state[q.id]==="string"&&state[q.id].trim()).length;const attempted=m.mcq.filter(q=>Number.isInteger(state[q.id]));const correct=attempted.filter(q=>state[q.id]===q.correct).length;$("stats").textContent=n+" / "+all.length+" attempted · MCQs "+correct+" / "+attempted.length+" correct (latest choices)";$("progress").max=all.length;$("progress").value=n}
function option(select,label,value){const o=el("option",label);o.value=value;select.append(o)}
modules.forEach((m,i)=>{option($("module"),m.title,i);const tab=button(m.short||m.title,()=>{$("module").value=String(i);topics()});tab.setAttribute("aria-pressed","false");$("tracks").append(tab)});
function renderPrimer(){
  const m=current(),topic=$("topic").value,root=$("primer");
  root.replaceChildren();
  root.append(el("h2","Refresher primer","section-title"),el("p","Study the categorized concepts, worked examples and model comparisons first. Then attempt the questions using the same topic filter.","muted"));
  if($("type").value!=="primer"){const jump=el("a","Skip to interview & practice questions ↓","jump-link");jump.href="#questions";root.append(jump)}
  (m.primer||[]).filter(p=>topic==="all"||p.topic===Number(topic)).forEach(p=>{
    const a=el("article"),grid=el("div",undefined,"primer-grid");
    a.append(el("div",m.topics[p.topic],"primer-topic"),el("h3",p.title));
    p.sections.forEach(s=>{const block=el("section",undefined,"primer-block");block.append(el("h4",s.heading),el("p",s.text));grid.append(block)});
    a.append(grid);
    const example=el("div",undefined,"primer-example");example.append(el("strong","Worked example / practical application"),el("p",p.worked));a.append(example);
    const wrap=el("div",undefined,"comparison-wrap"),table=el("table",undefined,"comparison-table"),thead=el("thead"),tr=el("tr"),tbody=el("tbody");
    p.comparison.headers.forEach(h=>{const th=el("th",h);th.scope="col";tr.append(th)});thead.append(tr);
    p.comparison.rows.forEach(row=>{const r=el("tr");row.forEach((v,k)=>{const cell=el(k===0?"th":"td",v);if(k===0)cell.scope="row";r.append(cell)});tbody.append(r)});
    table.append(thead,tbody);wrap.append(el("h4",p.comparison.title),table);a.append(wrap);
    const takeaway=el("div",undefined,"primer-example");takeaway.append(el("strong","Important distinctions / interview takeaway"),el("p",p.takeaway));a.append(takeaway);root.append(a);
  });
}
function topics(){[...$("tracks").children].forEach((b,i)=>b.setAttribute("aria-pressed",String(i===Number($("module").value))));$("practice-link").href="https://github.com/WaseemRaza844/technical-learning-hub/blob/main/"+current().practice;const s=$("topic");s.replaceChildren();option(s,"All topics","all");current().topics.forEach((t,i)=>option(s,t,i));render()}
function button(label,fn,cls){const b=el("button",label,cls);b.type="button";b.addEventListener("click",fn);return b}
function fold(title,content){const d=el("details");d.append(el("summary",title),content);return d}
function copy(text){if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(text);return Promise.reject(new Error("Clipboard unavailable"))}
function render(){const m=current(),type=$("type").value,topic=$("topic").value,root=$("questions");root.replaceChildren();renderPrimer();if(type==="primer"){stats();return}root.append(el("h2","Interview & practice questions","section-title"));let number=0;
m.topics.forEach((t,i)=>{if(topic!=="all"&&Number(topic)!==i)return;const items=[...m.oral.map(q=>({...q,kind:"oral"})),...m.mcq.map(q=>({...q,kind:"mcq"})),...m.code.map(q=>({...q,kind:"code"}))].filter(q=>q.topic===i&&(type==="all"||q.kind===type));if(!items.length)return;root.append(el("h2",t));items.forEach(q=>{number++;const a=el("article");a.id=q.id;a.append(el("div",q.id.toUpperCase()+" · "+(q.question.startsWith("Math:")?"Math / Interview":({oral:"Interview",mcq:"MCQ",code:"Python"}[q.kind])),"tag"),el("h2",number+". "+(q.title?q.title+" — ":"")+q.question));
if(q.kind==="mcq"){const f=el("div");f.setAttribute("aria-live","polite");const update=()=>{const v=state[q.id];f.replaceChildren();f.className="";if(Number.isInteger(v)){f.className="feedback"+(v===q.correct?"":" wrong");f.append(el("strong",v===q.correct?"Correct!":"Not quite — correct answer: "+q.options[q.correct]),el("p",q.explanation))}};q.options.forEach((opt,j)=>{const label=el("label",undefined,"choice");const r=el("input");r.type="radio";r.name=q.id;r.checked=state[q.id]===j;r.addEventListener("change",()=>{state[q.id]=j;save();update()});label.append(r,document.createTextNode(" "+opt));a.append(label)});a.append(f);update()}
else{const ta=el("textarea");ta.setAttribute("aria-label",q.kind==="oral"?"Your answer":"Your Python code");ta.value=state[q.id]??(q.kind==="code"?q.starter:"");ta.placeholder="Answer in your own words...";if(q.kind==="code")ta.className="code";ta.addEventListener("input",()=>{state[q.id]=ta.value;save()});a.append(ta);const actions=el("div",undefined,"actions"),status=el("small","");status.setAttribute("aria-live","polite");
if(q.kind==="oral"){const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;if(Speech){let recog=null;const mic=button("Start dictation",()=>{if(recog){recog.stop();return}try{const r=new Speech();recog=r;r.lang="en-US";r.continuous=true;r.interimResults=false;r.onresult=e=>{for(let j=e.resultIndex;j<e.results.length;j++)if(e.results[j].isFinal)ta.value+=(ta.value?" ":"")+e.results[j][0].transcript;state[q.id]=ta.value;save()};r.onerror=e=>{status.textContent="Dictation: "+e.error};r.onend=()=>{recog=null;mic.textContent="Start dictation"};r.start();mic.textContent="Stop dictation"}catch(e){recog=null;status.textContent=e.message}});actions.append(mic)}else{actions.append(el("small","Use OS voice typing (Windows+H) if available."))}}
const prompt=()=> "Review my "+(q.kind==="code"?"Python solution":"technical interview answer")+" for "+q.id+". Question: "+q.question+"\nMy response:\n"+ta.value+"\n"+(q.kind==="code"?"Check correctness, edge cases, and provide improved code.":"Score out of 10: accuracy 4, completeness 3, clarity 2, effectiveness 1. Explain omissions and give a natural model answer. Ask one follow-up.");
actions.append(button(q.kind==="code"?"Copy code review prompt":"Copy evaluation prompt",async()=>{if(!ta.value.trim()){status.textContent="Enter your response first.";return}try{await copy(prompt());status.textContent="Copied — paste into ChatGPT."}catch{const box=el("textarea");box.value=prompt();box.readOnly=true;status.replaceChildren(document.createTextNode("Select and copy this prompt:"),box);box.select()}}),button("Open ChatGPT",()=>window.open("https://chatgpt.com/","_blank","noopener,noreferrer")));if(q.kind==="code")actions.append(button("Restore starter",()=>{if(confirm("Replace your draft with starter code?")){ta.value=q.starter;delete state[q.id];save()}}));a.append(actions,status);
if(q.kind==="oral"){const answer=el("div"),grid=el("div",undefined,"answer-detail"),core=el("section"),depth=el("section");core.append(el("h4","Interview-ready response"),el("p",q.answer));depth.append(el("h4","Deeper explanation / practical example"),el("p",q.detail));grid.append(core,depth);answer.append(grid,el("p","Key points to remember: "+q.rubric,"answer-key"));a.append(fold("Reveal sample answer & detailed explanation",answer))}
else{const answer=el("div");answer.append(el("pre",q.solution),el("p",q.explanation));a.append(fold("Reveal Python solution",answer))}
}root.append(a)})});stats()}
$("module").addEventListener("change",topics);$("topic").addEventListener("change",render);$("type").addEventListener("change",render);
$("export").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=el("a");a.href=url;a.download="learning-progress.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
$("reset").addEventListener("click",()=>{if(confirm("Delete all progress saved in this browser?")){state={};save();render()}});topics();