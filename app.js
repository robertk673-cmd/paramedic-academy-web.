const bank=[
{topic:'DKA',q:'What is the initiating problem in diabetic ketoacidosis?',a:['Severe insulin deficiency','Excess aldosterone','Surfactant loss','Excess ADH'],c:0,e:'Insulin deficiency reduces cellular glucose uptake and promotes lipolysis and ketone production.'},
{topic:'Sepsis',q:'What best describes the underlying process in sepsis?',a:['A localised allergic reaction','A dysregulated host response to infection','Isolated bronchoconstriction','Reduced surfactant production'],c:1,e:'Sepsis is a dysregulated host response to infection causing life-threatening organ dysfunction.'},
{topic:'Anaphylaxis',q:'Which event triggers mast-cell degranulation on re-exposure?',a:['IgE cross-linking by the allergen','Reduced ADH','Platelet destruction','Alveolar collapse'],c:0,e:'The allergen cross-links IgE bound to mast cells and basophils, triggering mediator release.'},
{topic:'Respiratory shunt',q:'Why can a true physiological shunt respond poorly to supplemental oxygen?',a:['Blood passes ventilated alveoli too quickly','Shunted blood does not contact alveolar oxygen','Pulmonary perfusion stops everywhere','The diaphragm cannot contract'],c:1,e:'Perfused but unventilated alveoli contribute deoxygenated blood to arterial circulation.'},
{topic:'V/Q mismatch',q:'A pulmonary embolism typically creates which V/Q problem?',a:['Low V/Q','High V/Q','No ventilation anywhere','Increased diffusion'],c:1,e:'Alveoli may remain ventilated while perfusion is reduced by the obstructed pulmonary artery.'},
{topic:'ARDS',q:'What happens when inflammatory injury damages the alveolar-capillary membrane?',a:['Fluid leaks into alveoli','Surfactant production always increases','Airways permanently dilate','Pulmonary perfusion increases'],c:0,e:'Increased permeability causes pulmonary oedema and impaired gas exchange.'},
{topic:'Asthma',q:'Which combination contributes to airflow obstruction in asthma?',a:['Bronchoconstriction, inflammation and mucus','Alveolar destruction alone','Pulmonary emboli','Reduced red-cell production'],c:0,e:'Airway inflammation, smooth-muscle constriction and mucus hypersecretion narrow the airways.'},
{topic:'COPD',q:'What contributes to air trapping in emphysema?',a:['Increased elastic recoil','Loss of elastic recoil','Increased surfactant','Reduced airway resistance'],c:1,e:'Alveolar destruction reduces elastic recoil and promotes expiratory airway collapse and air trapping.'},
{topic:'Pulmonary embolism',q:'Which triad describes contributors to venous thrombus formation?',a:['Virchow’s triad','Beck’s triad','Cushing’s triad','Charcot’s triad'],c:0,e:'Virchow’s triad comprises venous stasis, hypercoagulability and endothelial injury.'},
{topic:'Blood pressure',q:'What is the main effect of angiotensin II?',a:['Vasodilation','Vasoconstriction and aldosterone stimulation','Reduced thirst only','Bronchoconstriction'],c:1,e:'Angiotensin II causes vasoconstriction and stimulates aldosterone release.'},
{topic:'Hypovolaemic shock',q:'What is the initial haemodynamic effect of reduced circulating volume?',a:['Increased preload','Reduced venous return and preload','Increased stroke volume','Increased circulating volume'],c:1,e:'Reduced venous return lowers preload, stroke volume and potentially cardiac output.'},
{topic:'Heart failure',q:'Why can chronic RAAS activation worsen heart failure?',a:['It reduces fluid volume','It promotes vasoconstriction and fluid retention','It increases myocardial oxygen delivery without cost','It stops remodelling'],c:1,e:'Vasoconstriction and sodium/water retention increase cardiac workload and congestion.'},
{topic:'Atherosclerosis',q:'What are lipid-laden macrophages called?',a:['Foam cells','Neutrophils','Fibroblasts','Platelets'],c:0,e:'Macrophages ingest lipids in the arterial intima and become foam cells.'},
{topic:'Myocardial infarction',q:'Which arrhythmias can cause cardiac arrest after acute MI?',a:['VF or pulseless VT','Sinus arrhythmia only','First-degree AV block only','Isolated PACs'],c:0,e:'Ischaemic myocardium can become electrically unstable, triggering VF or pulseless VT.'},
{topic:'AKI',q:'A pre-renal cause of acute kidney injury is:',a:['Reduced renal blood flow','Ureteric obstruction','Tubular necrosis','Glomerular scarring only'],c:0,e:'Pre-renal AKI results from reduced perfusion to the kidneys.'},
{topic:'Appendicitis',q:'What commonly initiates acute appendicitis?',a:['Appendiceal lumen obstruction','Cystic duct obstruction','Coronary thrombosis','Renal artery dilation'],c:0,e:'Obstruction causes mucus accumulation, rising pressure, bacterial proliferation and inflammation.'},
{topic:'AAA',q:'According to Laplace’s law, increasing aneurysm radius increases:',a:['Wall tension','Surfactant','Renal filtration','Venous return'],c:0,e:'For a given pressure, a larger radius increases wall tension, encouraging further dilation.'},
{topic:'Chronic hepatitis',q:'Persistent hepatic inflammation can lead to:',a:['Fibrosis and cirrhosis','Immediate bronchodilation','Reduced portal pressure','Alveolar collapse'],c:0,e:'Ongoing hepatocyte injury and inflammation promote scar tissue and architectural distortion.'},
{topic:'Cholecystitis',q:'What is the usual initiating cause of acute cholecystitis?',a:['Gallstone obstructing the cystic duct','Common pulmonary embolus','Aortic dissection','Insulin deficiency'],c:0,e:'Cystic duct obstruction causes bile stasis, distension, ischaemia and inflammation.'},
{topic:'Ischaemic stroke',q:'What initiates an ischaemic stroke?',a:['Cerebral artery occlusion','Cerebral venous oxygen excess','Increased CSF production','Systemic vasodilation alone'],c:0,e:'Arterial occlusion reduces oxygen delivery to brain tissue and triggers cellular injury.'},
{topic:'Neurogenic shock',q:'Why can spinal cord injury cause hypotension and bradycardia?',a:['Loss of sympathetic tone','Excessive RAAS activation','Increased vagal inhibition','Increased circulating volume'],c:0,e:'Loss of sympathetic vascular control causes vasodilation; unopposed vagal activity can cause bradycardia.'},
{topic:'Addison’s disease',q:'Which hormones are deficient in primary adrenal insufficiency?',a:['Cortisol and often aldosterone','Insulin and glucagon','ADH and oxytocin','T3 and T4'],c:0,e:'Adrenal cortex destruction reduces cortisol and, in primary disease, often aldosterone.'},
{topic:'Epilepsy',q:'Which is a recognised cause of epilepsy?',a:['Traumatic brain injury','Simple dehydration in every case','Asthma','Gallstones'],c:0,e:'Causes include genetic conditions, brain lesions or infections, head injury, developmental conditions and unknown causes.'}
];
const pathways=[
{t:'DKA',s:['Severe insulin deficiency','Glucose accumulates in the bloodstream','Osmotic diuresis causes water and electrolyte loss','Lipolysis releases free fatty acids','The liver converts fatty acids into acidic ketones'],e:'Insulin deficiency causes hyperglycaemia and promotes lipolysis. Osmotic diuresis contributes to dehydration while ketones produce metabolic acidosis.'},
{t:'Sepsis',s:['Pathogen is recognised by the immune system','Inflammatory mediators and cytokines are released','The host response becomes dysregulated and systemic','Endothelial dysfunction causes leakage and abnormal vascular tone','Hypoperfusion contributes to tissue hypoxia and organ dysfunction'],e:'Sepsis involves a dysregulated host response. Endothelial dysfunction, vascular changes and coagulation abnormalities impair perfusion.'},
{t:'Anaphylaxis',s:['B lymphocytes produce allergen-specific IgE','IgE binds to mast cells and basophils','The person is re-exposed to the allergen','The allergen cross-links IgE and triggers degranulation','Mediators cause vasodilation, leakage and bronchoconstriction'],e:'Sensitisation leads to IgE binding. Re-exposure triggers mediator release, causing vasodilation, permeability, oedema and bronchoconstriction.'},
{t:'Pulmonary embolism',s:['A thrombus forms, often in a deep vein','Part of the thrombus dislodges','The embolus travels through the venous circulation and right heart','The embolus obstructs a pulmonary artery','Perfusion falls, causing V/Q mismatch and possible right ventricular strain'],e:'A venous thrombus can travel to the pulmonary arteries, reducing perfusion and increasing pulmonary vascular resistance.'},
{t:'Myocardial infarction',s:['An atherosclerotic plaque ruptures','A thrombus forms and obstructs coronary blood flow','Myocardial ischaemia causes cellular injury','Prolonged ischaemia causes myocardial necrosis and electrical instability','VF or pulseless VT can cause loss of effective cardiac output'],e:'Plaque rupture can cause coronary thrombosis. Prolonged ischaemia causes cell death and electrical instability.'},
{t:'Appendicitis',s:['The appendiceal lumen becomes obstructed','Mucus accumulates and pressure rises','Bacteria multiply within the obstructed appendix','Distension and inflammation impair local blood supply','Ischaemia and inflammation cause worsening abdominal pain'],e:'Obstruction traps contents and raises pressure. Bacterial proliferation and inflammation can impair local blood supply.'}
];

const app=document.getElementById('app');
let screen='home',game='',idx=0,score=0,selected=null,answered=false,order=[],round=[],position=1,clockEnd=0,streak=0,clockScore=0,scoreThis=0;
let clozeAnswer='',clozeChecked=false,matchPairs=[],matchSelected=null,matchDone=new Set(),matchAttempts=0,ladderMessage='';
const shuffle=a=>[...a].sort(()=>Math.random()-.5);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function shell(content){app.innerHTML=content}
function btn(text,fn,secondary=false){return `<button class="btn ${secondary?'secondary':''}" data-act="${fn}">${text}</button>`}
function back(){return `<div class="actions">${btn('← Games home','home',true)}</div>`}
function home(){
 screen='home';
 shell(`<section class="hero"><div class="eyebrow">YOUR REVISION EMPORIUM</div><h2>Learn it. Understand it. Master the mechanism.</h2><p>Interactive games to practise mechanisms, sequences and clinical knowledge. Your scores stay on this device.</p><div class="stats"><div class="stat"><strong>${localStorage.paAnswered||0}</strong>Answers logged</div><div class="stat"><strong>${localStorage.paBest||0}</strong>Best timed score</div></div></section><h2 class="section-title">Choose a game</h2><section class="grid">${[['🧠','Quick-fire Quiz','Multiple-choice clinical knowledge','quiz'],['✍️','Fill in the Answer','Answer each question by typing the key term or phrase','cloze'],['🧩','Fill in the Blanks','Complete a statement by supplying the missing term','fillblank'],['🪜','Pathophysiology Ladder','Climb the board with correct answers','ladder'],['🔀','Complete the Pathway','Put pathological processes in sequence','pathway'],['🧩','Match the Mechanism','Pair each condition with its mechanism','match'],['⏱️','Beat the Clock','A 60-second knowledge sprint','clock']].map(x=>`<button class="game-card" data-game="${x[3]}"><span class="emoji">${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p></button>`).join('')}</section>`)
}
function begin(g){
 game=g;idx=0;score=0;selected=null;answered=false;round=shuffle(bank);order=[];scoreThis=0;
 if(g==='pathway'){round=shuffle(pathways);roundOptions=shuffle(round[0].s)}
 if(g==='ladder'){position=1;ladderMessage=''}
 if(g==='clock'){clockScore=0;streak=0;clockEnd=Date.now()+60000}
 if(g==='cloze'||g==='fillblank'){clozeAnswer='';clozeChecked=false}
 if(g==='match'){startMatch()}
 renderGame()
}
function record(){localStorage.paAnswered=Number(localStorage.paAnswered||0)+1}
function quizView(){
 let q=round[idx%round.length];
 return `<div class="topline"><span class="eyebrow">${q.topic.toUpperCase()}</span><span class="muted">${idx+1} / ${round.length}</span></div><div class="progress"><span style="width:${(idx+1)/round.length*100}%"></span></div><div class="question">${q.q}</div><div class="choices">${q.a.map((a,i)=>`<button class="choice ${answered&&i===q.c?'correct':''} ${answered&&i===selected&&i!==q.c?'wrong':''}" data-choice="${i}" ${answered?'disabled':''}>${esc(a)}</button>`).join('')}</div>${answered?`<div class="feedback ${selected===q.c?'':'bad'}"><b>${selected===q.c?'Correct!':'Not quite.'}</b><p>${q.e}</p></div>${btn(idx===round.length-1?'Finish':'Next question →','next')}`:''}`
}
function clozeView(){
 const q=round[idx%round.length],answer=q.a[q.c];
 const prompt=`${q.q.replace(/\?$/,'')}: <strong>□ □ □ □</strong>`;
 return `<div class="topline"><span class="eyebrow">${q.topic.toUpperCase()} · FILL THE GAP</span><span class="muted">${idx+1} / ${round.length}</span></div><div class="progress"><span style="width:${(idx+1)/round.length*100}%"></span></div><div class="question">${prompt}</div><p class="muted">Type the key term or phrase that answers the question.</p><form id="clozeForm" class="cloze-form"><input id="clozeInput" class="text-answer" type="text" autocomplete="off" autocapitalize="none" placeholder="Your answer…" value="${esc(clozeAnswer)}" ${clozeChecked?'disabled':''}><button class="btn" type="submit" ${clozeChecked?'disabled':''}>Check answer</button></form>${clozeChecked?`<div class="feedback ${isClozeCorrect(answer)?'':'bad'}"><b>${isClozeCorrect(answer)?'Correct!':'The expected answer is: '+esc(answer)}</b><p>${q.e}</p></div>${btn(idx===round.length-1?'Finish':'Next question →','next')}`:''}`
}
const blankTargets={
'DKA':'Insulin deficiency','Sepsis':'dysregulated host response','Anaphylaxis':'cross-links IgE','Respiratory shunt':'unventilated alveoli','V/Q mismatch':'perfusion is reduced','ARDS':'Increased permeability','Asthma':'smooth-muscle constriction','COPD':'elastic recoil','Pulmonary embolism':'pulmonary arteries','Blood pressure':'vasoconstriction','Hypovolaemic shock':'venous return','Heart failure':'fluid retention','Atherosclerosis':'foam cells','Myocardial infarction':'electrically unstable','AKI':'reduced perfusion','Appendicitis':'Obstruction','AAA':'wall tension','Chronic hepatitis':'scar tissue','Cholecystitis':'Cystic duct obstruction','Ischaemic stroke':'Arterial occlusion','Neurogenic shock':'sympathetic vascular control','Addison’s disease':'cortisol','Epilepsy':'head injury'
};
function blankView(){
 const q=round[idx%round.length];
 const target=blankTargets[q.topic]||q.a[q.c];
 let statement=q.e;
 const at=statement.toLowerCase().indexOf(target.toLowerCase());
 if(at>=0) statement=statement.slice(0,at)+'<span class="blank-slot">____________</span>'+statement.slice(at+target.length);
 else statement=`${q.topic}: ${q.e} Key term: <span class="blank-slot">____________</span>`;
 return `<div class="topline"><span class="eyebrow">${q.topic.toUpperCase()} · COMPLETE THE STATEMENT</span><span class="muted">${idx+1} / ${round.length}</span></div><div class="progress"><span style="width:${(idx+1)/round.length*100}%"></span></div><div class="question">${statement}</div><p class="muted">Type the missing word or phrase from the explanation.</p><form id="blankForm" class="cloze-form"><input id="blankInput" class="text-answer" type="text" autocomplete="off" placeholder="Missing word or phrase…" value="${esc(clozeAnswer)}" ${clozeChecked?'disabled':''}><button class="btn" type="submit" ${clozeChecked?'disabled':''}>Check answer</button></form>${clozeChecked?`<div class="feedback ${isClozeCorrect(target)?'':'bad'}"><b>${isClozeCorrect(target)?'Correct!':'Expected answer: '+esc(target)}</b><p>${q.e}</p></div>${btn(idx===round.length-1?'Finish':'Next statement →','next')}`:''}`
}
function norm(s){return String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function isClozeCorrect(answer){return norm(clozeAnswer)===norm(answer)}
function pathwayView(){
 let p=round[idx],opts=roundOptions;
 return `<div class="eyebrow">${p.t.toUpperCase()} · PATHWAY ${idx+1}/${round.length}</div><p>Build the sequence by selecting each stage in the order you think it happens. Use ↑ and ↓ to rearrange.</p><div class="sequence-list">${order.map((v,i)=>`<div class="sequence-item"><b>${i+1}.</b><span>${esc(v)}</span><button data-move="${i}" ${answered?'disabled':''}>↑</button><button data-down="${i}" ${answered?'disabled':''}>↓</button></div>`).join('')}</div>${!answered?`<div class="choices" style="margin-top:14px">${opts.filter(x=>!order.includes(x)).map(x=>`<button class="choice" data-step="${esc(x)}">＋ ${esc(x)}</button>`).join('')}</div><div class="actions">${btn('Undo last','undo',true)}${btn('Check sequence','check')}</div>`:`<div class="feedback"><b>${scoreThis} / ${p.s.length} positions correct</b><p>${p.e}</p><p><b>Correct sequence:</b><br>${p.s.map((x,i)=>`${i+1}. ${esc(x)}`).join('<br>')}</p></div>${btn(idx===round.length-1?'Finish':'Next pathway →','next')}`}`
}
let roundOptions=[];
function ladderView(){
 let q=round[idx%round.length];
 const ladders={3:11,8:17,15:25,22:32},snakes={14:5,27:18,34:24};
 let tiles=Array.from({length:36},(_,i)=>i+1);
 return `<div class="stats"><div class="stat"><strong>${position}/36</strong>Board position</div><div class="stat"><strong>${score}</strong>Correct answers</div></div><div class="ladder-board">${tiles.reverse().map(n=>`<div class="ladder-tile ${n===position?'current':''} ${n===36?'finish':''}">${n}${ladders[n]?`<small>🪜→${ladders[n]}</small>`:''}${snakes[n]?`<small>🐍→${snakes[n]}</small>`:''}</div>`).join('')}</div><div class="progress"><span style="width:${position/36*100}%"></span></div><p class="muted">Correct answers move forward two spaces. Incorrect answers move back one. Land on a ladder to climb or a snake to slide.</p><div class="question">${q.q}</div><div class="choices">${q.a.map((a,i)=>`<button class="choice ${answered&&i===q.c?'correct':''} ${answered&&i===selected&&i!==q.c?'wrong':''}" data-choice="${i}" ${answered?'disabled':''}>${esc(a)}</button>`).join('')}</div>${answered?`<div class="feedback ${selected===q.c?'':'bad'}"><b>${esc(ladderMessage)}</b><p>${q.e}</p></div>${btn(position>=36?'Finish':'Next turn →','next')}`:''}`
}
function startMatch(){
 const pool=shuffle(bank).slice(0,12);
 matchPairs=pool.map(q=>({condition:q.topic,mechanism:q.e}));
 matchDone=new Set();matchSelected=null;matchAttempts=0;
}
function matchView(){
 const left=matchPairs.map((p,i)=>`<button class="match-card ${matchDone.has(i)?'matched':''} ${matchSelected===i?'picked':''}" data-match="${i}" ${matchDone.has(i)?'disabled':''}>${esc(p.condition)}</button>`).join('');
 const right=shuffle(matchPairs.map((p,i)=>({i,text:p.mechanism}))).map(p=>`<button class="match-card mechanism ${matchDone.has(p.i)?'matched':''}" data-mechanism="${p.i}" ${matchDone.has(p.i)?'disabled':''}>${esc(p.text)}</button>`).join('');
 return `<div class="topline"><span class="eyebrow">CONDITION ↔ MECHANISM</span><span class="muted">${matchDone.size} / ${matchPairs.length} pairs</span></div><div class="progress"><span style="width:${matchDone.size/matchPairs.length*100}%"></span></div><p>Tap a condition on the left, then tap its matching mechanism on the right.</p><div class="match-grid"><div><h3>Conditions</h3>${left}</div><div><h3>Mechanisms</h3>${right}</div></div>${matchSelected!==null?'<p class="muted">Now choose the matching mechanism.</p>':''}${matchDone.size===matchPairs.length?`<div class="feedback"><b>All pairs matched!</b><p>You completed ${matchAttempts} attempts.</p></div>${btn('Finish','finishMatch')}`:''}`
}
function clockView(){
 let q=round[idx%round.length];
 return `<div class="stats"><div class="stat"><strong id="timeleft">${Math.max(0,Math.ceil((clockEnd-Date.now())/1000))}</strong>Seconds</div><div class="stat"><strong>${clockScore}</strong>Points</div><div class="stat"><strong>${streak}</strong>Streak</div></div><div class="question">${q.q}</div><div class="choices">${q.a.map((a,i)=>`<button class="choice ${answered&&i===q.c?'correct':''} ${answered&&i===selected&&i!==q.c?'wrong':''}" data-choice="${i}" ${answered?'disabled':''}>${esc(a)}</button>`).join('')}</div>${answered?`<div class="feedback ${selected===q.c?'':'bad'}"><b>${selected===q.c?'Correct!':'Not quite.'}</b><p>${q.e}</p></div>${btn('Next question →','next')}`:''}`
}
function renderGame(){
 screen='game';let content='';
 if(game==='quiz')content=quizView();
 else if(game==='cloze')content=clozeView();
 else if(game==='fillblank')content=blankView();
 else if(game==='match')content=matchView();
 else if(game==='pathway')content=pathwayView();
 else if(game==='ladder')content=ladderView();
 else if(game==='clock')content=clockView();
 shell(`<section class="panel"><div class="topline"><h2>${({quiz:'Quick-fire Quiz',cloze:'Fill in the Answer',fillblank:'Fill in the Blanks',match:'Match the Mechanism',pathway:'Complete the Pathway',ladder:'Pathophysiology Ladder',clock:'Beat the Clock'})[game]}</h2>${btn('Exit','home',true)}</div>${content}${back()}</section>`)
}
function finish(){
 if(game==='clock'){localStorage.paBest=Math.max(Number(localStorage.paBest||0),clockScore);shell(`<section class="panel"><h2>Time's up!</h2><div class="stat"><strong>${clockScore}</strong>Points</div><p>Final streak: ${streak}</p>${btn('Play again','replay')}${back()}</section>`)}
 else{shell(`<section class="panel"><h2>Challenge complete</h2><div class="stat"><strong>${score}</strong>${game==='match'?'Pairs matched':'Points / marks'}</div><p>${game==='match'?`${matchAttempts} matching attempts`:`${score} points earned`}</p>${btn('Play again','replay')}${back()}</section>`)}
}
function choose(i){
 if(answered)return;selected=i;answered=true;record();let q=round[idx%round.length];
 if(i===q.c){score++;if(game==='ladder'){position=Math.min(36,position+2);ladderMessage='Correct — move forward two spaces!'}if(game==='clock'){streak++;clockScore+=10+(streak%3===0?5:0)}}
 else{if(game==='clock')streak=0;if(game==='ladder'){position=Math.max(1,position-1);ladderMessage='Not quite — move back one space.'}}
 if(game==='ladder'){const ladders={3:11,8:17,15:25,22:32},snakes={14:5,27:18,34:24};if(ladders[position]){ladderMessage+=` Ladder! Climb to ${ladders[position]}.`;position=ladders[position]}else if(snakes[position]){ladderMessage+=` Snake! Slide to ${snakes[position]}.`;position=snakes[position]}}
 if(game==='ladder'&&position>=36){renderGame();finish();return}
 renderGame()
}
function next(){
 if(game==='clock'){if(Date.now()>=clockEnd){finish();return}idx++;selected=null;answered=false;round=round.concat(shuffle(bank));renderGame();return}
 if(idx>=round.length-1){finish();return}
 idx++;selected=null;answered=false;order=[];clozeAnswer='';clozeChecked=false;
 if(game==='pathway')roundOptions=shuffle(round[idx].s);
 renderGame()
}
function handle(action){
 if(action==='home'){home()}
 if(action==='next')next();
 if(action==='replay')begin(game);
 if(action==='undo'){order.pop();renderGame()}
 if(action==='check'){if(order.length!==round[idx].s.length)return;answered=true;scoreThis=order.reduce((n,x,i)=>n+(x===round[idx].s[i]?1:0),0);score+=scoreThis;renderGame()}
 if(action==='finishMatch')finish()
}
app.addEventListener('submit',e=>{
 if(e.target.id==='clozeForm'){e.preventDefault();if(clozeChecked)return;clozeAnswer=document.getElementById('clozeInput').value;clozeChecked=true;record();if(isClozeCorrect(round[idx%round.length].a[round[idx%round.length].c]))score++;renderGame()}
 if(e.target.id==='blankForm'){e.preventDefault();if(clozeChecked)return;clozeAnswer=document.getElementById('blankInput').value;clozeChecked=true;record();if(isClozeCorrect(blankTargets[round[idx%round.length].topic]||round[idx%round.length].a[round[idx%round.length].c]))score++;renderGame()}
});
app.addEventListener('click',e=>{
 let g=e.target.closest('[data-game]');if(g){begin(g.dataset.game);return}
 let a=e.target.closest('[data-act]');if(a){handle(a.dataset.act);return}
 let c=e.target.closest('[data-choice]');if(c){choose(Number(c.dataset.choice));return}
 let s=e.target.closest('[data-step]');if(s){order.push(s.dataset.step);renderGame();return}
 let up=e.target.closest('[data-move]');if(up){let i=+up.dataset.move;if(i>0)[order[i-1],order[i]]=[order[i],order[i-1]];renderGame();return}
 let dn=e.target.closest('[data-down]');if(dn){let i=+dn.dataset.down;if(i<order.length-1)[order[i+1],order[i]]=[order[i],order[i+1]];renderGame();return}
 let m=e.target.closest('[data-match]');if(m){matchSelected=Number(m.dataset.match);renderGame();return}
 let mech=e.target.closest('[data-mechanism]');if(mech){if(matchSelected===null)return;const target=Number(mech.dataset.mechanism);matchAttempts++;if(target===matchSelected){matchDone.add(target);record()}matchSelected=null;renderGame();return}
});
setInterval(()=>{if(game==='clock'&&screen==='game'){let el=document.getElementById('timeleft');if(el){let left=Math.max(0,Math.ceil((clockEnd-Date.now())/1000));el.textContent=left;if(left===0)finish()}}},250);
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
home();
