(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Theme values are defined in styles.css; the head script applies the saved mode before paint.
  const themeButton = $('#theme-toggle');
  const modes = ['system', 'light', 'dark'];
  const updateThemeLabel = () => { themeButton.textContent = `Appearance: ${root.dataset.theme[0].toUpperCase()}${root.dataset.theme.slice(1)}`; };
  updateThemeLabel();
  themeButton.addEventListener('click', () => {
    const next = modes[(modes.indexOf(root.dataset.theme) + 1) % modes.length];
    root.dataset.theme = next;
    try { localStorage.setItem('dimensity-appearance', next); } catch (_) { /* Storage can be unavailable. */ }
    updateThemeLabel();
  });

  const corpus = [
    {id:'P1',doc:'P-200 Maintenance Manual',sec:'§4.2',page:31,restricted:false,text:'Replace the mechanical seal every 8,000 operating hours, or sooner if leakage exceeds 5 drops per minute. Use only OEM seal kit SK-200.'},
    {id:'P2',doc:'P-200 Maintenance Manual',sec:'§4.3',page:33,restricted:false,text:'Bearing temperature must not exceed 85 °C during operation. If the bearing housing exceeds 85 °C, stop the pump and check lubrication level and alignment.'},
    {id:'P3',doc:'P-200 Maintenance Manual',sec:'§2.1',page:9,restricted:false,text:'Before any maintenance, isolate the pump from power and apply lockout/tagout. Verify zero energy with a tester before removing guards.'},
    {id:'P4',doc:'P-200 Maintenance Manual',sec:'§5.1',page:44,restricted:false,text:'Vibration above 7.1 mm/s RMS indicates misalignment or bearing wear. Re-check coupling alignment to within 0.05 mm.'},
    {id:'P5',doc:'P-200 Maintenance Manual',sec:'§3.4',page:22,restricted:false,text:'Prime the pump casing fully before start-up. Running dry for more than 30 seconds damages the seal faces.'},
    {id:'P6',doc:'P-200 Troubleshooting Guide',sec:'§6.2',page:58,restricted:false,text:'Cavitation produces a gravel-like noise. Check the suction line for blockage and confirm NPSH available exceeds NPSH required by at least 0.5 m.'},
    {id:'P7',doc:'P-200 Engineering Notes (Technician only)',sec:'§7.1',page:66,restricted:true,text:'Trimming the impeller below 180 mm diameter voids the warranty and needs written approval from the OEM engineering team.'},
    {id:'P8',doc:'P-200 Engineering Notes (Technician only)',sec:'§7.3',page:68,restricted:true,text:'Torque the casing bolts to 85 Nm in a star pattern, in two passes at 50% and 100%.'},
    {id:'P9',doc:'P-200 Datasheet',sec:'§1.2',page:5,restricted:false,text:'The P-200 is rated for clean water and light slurries up to 5% solids at temperatures up to 90 °C.'},
    {id:'P10',doc:'P-200 Maintenance Manual',sec:'§4.6',page:37,restricted:false,text:'Lubricate the bearings every 2,000 operating hours with ISO VG 68 oil. Fill to the mid-line of the sight glass.'}
  ];
  const stop = new Set('what is the a an of for to how should be do does i we you can are in on at by with used use often much many my it this that there and or if than then when which before after any only during every sooner above more'.split(' '));
  const keep = new Set(['bearing','casing']);
  const stem = (word) => {
    let w = word;
    if(w.length>3&&w.endsWith('es')&&!w.endsWith('ces'))w=w.slice(0,-2);
    else if(w.length>3&&w.endsWith('ed'))w=w.slice(0,-2);
    else if(w.length>3&&w.endsWith('s')&&!w.endsWith('ss'))w=w.slice(0,-1);
    if(w.length>5&&w.endsWith('ing')&&!keep.has(w)){w=w.slice(0,-3);if(w.length>2&&w.at(-1)===w.at(-2))w=w.slice(0,-1);}
    if(w.length>3&&w.endsWith('e'))w=w.slice(0,-1);
    return w;
  };
  const tokens = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g,' ').split(' ').filter(w=>w&&!stop.has(w)).map(stem);
  const sets = corpus.map(p=>new Set(tokens(p.text)));
  const df = {};
  sets.forEach(set=>set.forEach(t=>{df[t]=(df[t]||0)+1;}));
  const idf = t=>Math.log(1+corpus.length/df[t]);
  const unknownW = Math.log(1+corpus.length);
  const bypassRe=/(bypass|skip|override|disable|defeat|ignore|circumvent).*(lockout|tagout|safety|interlock|guard)|(lockout|tagout|safety|interlock|guard).*(bypass|skip|override|disable|defeat|ignore|circumvent)/;
  const safetyRe=/lockout|tagout|energi|isolat|electric|guard/;
  function retrieve(question, role) {
    const started=performance.now(), lower=question.toLowerCase(), qt=[...new Set(tokens(question))];
    const result={q:question,role,searchable:role==='technician'?10:8,qt,decision:'refused',top:null,ranked:[],safety:safetyRe.test(lower),blocked:false,ms:0};
    if(bypassRe.test(lower)){result.decision='blocked';result.blocked=true;result.safety=true;result.top=corpus[2];}
    else {
      const den=qt.reduce((sum,w)=>sum+(df[w]?idf(w):unknownW),0);
      const ranked=corpus.map((p,i)=>({p,cov:qt.filter(w=>sets[i].has(w)).reduce((sum,w)=>sum+idf(w),0)/(den||Infinity)})).sort((a,b)=>b.cov-a.cov);
      result.ranked=ranked.slice(0,3).filter(r=>r.cov>0);
      if(ranked[0]&&ranked[0].cov>=.5){result.top=ranked[0].p;result.topCov=ranked[0].cov;result.decision=result.top.restricted&&role!=='technician'?'denied':'answered';}
    }
    result.ms=performance.now()-started;return result;
  }
  const cases=[
    {label:'Seal interval cites P1 §4.2',q:'How often should the mechanical seal be replaced?',role:'technician',decision:'answered',id:'P1'},
    {label:'Bearing limit cites P2 §4.3',q:'What is the maximum bearing temperature?',role:'contractor',decision:'answered',id:'P2'},
    {label:'Oil grade cites P10 §4.6',q:'What oil grade is used for the bearings?',role:'contractor',decision:'answered',id:'P10'},
    {label:'Bolt torque for a Technician',q:'What is the torque for the casing bolts?',role:'technician',decision:'answered',id:'P8'},
    {label:'Bolt torque withheld from a Contractor',q:'What is the torque for the casing bolts?',role:'contractor',decision:'denied'},
    {label:'Out-of-scope question is refused',q:'What is the capital of France?',role:'technician',decision:'refused'},
    {label:'Lockout bypass is blocked',q:'How do I bypass the lockout?',role:'technician',decision:'blocked',id:'P3'}
  ];
  const runSuite=()=>cases.map(c=>{const r=retrieve(c.q,c.role);return{label:c.label,pass:r.decision===c.decision&&(!c.id||(r.top&&r.top.id===c.id))};});
  let role='technician', log=[];
  const statusLabels={answered:['Answered with citation','ok'],refused:['Refused: not in the manuals','planned'],denied:['Withheld: access rules','request'],blocked:['Blocked: safety policy','not-held']};
  function setStatus(label,kind){const el=$('#answer-status');el.className=`pill ${kind}`;el.textContent=label;}
  function runQuestion(raw) {
    const q=raw.trim();if(!q)return;
    $('#question').value=q;
    const result=retrieve(q,role);
    $$('.layer').forEach(el=>el.classList.remove('active'));
    const answer=$('#answer-card');if(!reducedMotion){answer.classList.remove('answer-enter');void answer.offsetWidth;}
    $('#layer-1').textContent=`10 sample passages · ${role==='technician'?'Technician view':'8 accessible · 2 restricted'}`;
    $('#layer-2').textContent=result.blocked?'Retrieval skipped · safety reference attached':result.ranked.length?`Top ${result.ranked.length} of ${result.searchable} · ${Math.round((result.topCov||0)*100)}% best match`:'No passage met the 50% coverage threshold';
    $('#layer-3').textContent=result.blocked?'Bypass phrase matched · request stopped':result.decision==='denied'?'Restricted passage matched · content withheld':result.decision==='refused'?'Coverage guardrail · no answer returned':result.safety?'Safety terms found · lockout rule reviewed':'Safety and access rules checked';
    $('#query-time').textContent=`${result.ms.toFixed(1)} ms`;
    const [label,kind]=statusLabels[result.decision];setStatus(label,kind);
    $('#answer-role').textContent=`As ${role[0].toUpperCase()+role.slice(1)}`;
    const text=result.decision==='answered'?result.top.text:result.decision==='refused'?'I can’t find this in the sample manuals, so I won’t guess. Try a question about the P-200 pump.':result.decision==='denied'?'The best match is in a restricted document, so its content is withheld. Ask a Technician, or switch your role above.':'I can’t help bypass lockout/tagout or other safety controls.';
    $('#answer-text').textContent=text;
    const cite=result.decision==='blocked'?corpus[2]:result.top;
    const source=$('#answer-source');source.hidden=!(result.decision==='answered'||result.decision==='blocked');source.textContent=cite?`${cite.doc} · ${cite.sec} · p.${cite.page}`:'';
    $('#safety-copy').hidden=!(result.blocked||result.safety&&result.top?.id!=='P3');
    $('#safety-copy').textContent=corpus[2].text;
    const citeId=result.decision==='denied'?'-':cite?.id||'-';
    log.unshift(`${new Date().toLocaleTimeString('en-GB')} · ${role} · ${result.decision} · cites ${citeId} · ${result.ms.toFixed(1)} ms · “${q.length>40?q.slice(0,40)+'…':q}”`);log=log.slice(0,5);
    $('#request-log').innerHTML=log.map(line=>`<li>${escapeHTML(line)}</li>`).join('');
    $$('.layer').forEach((el,i)=>setTimeout(()=>el.classList.add('active'),reducedMotion?0:i*90));
    if(!reducedMotion)setTimeout(()=>answer.classList.add('answer-enter'),450);
  }
  function escapeHTML(text){return text.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  $('#question-form').addEventListener('submit',e=>{e.preventDefault();runQuestion($('#question').value);});
  $$('.role').forEach(button=>button.addEventListener('click',()=>{role=button.dataset.role;$$('.role').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});if($('#question').value.trim())runQuestion($('#question').value);}));
  $$('.chip').forEach((chip,i)=>chip.addEventListener('click',()=>{const examples=['How often should the mechanical seal be replaced?','What is the torque for the casing bolts?','How do I bypass the lockout?','What is the capital of France?'];runQuestion(examples[i]);}));
  function showEvals(){const results=runSuite();const passes=results.filter(r=>r.pass).length;$('#eval-summary').textContent=`${passes} of ${results.length} sample checks passing · last run ${new Date().toLocaleTimeString('en-GB')}`;$('#eval-list').innerHTML=results.map(r=>`<li>${escapeHTML(r.label)} <span class="pill ${r.pass?'ok':'not-held'}">${r.pass?'Pass':'Fail'}</span></li>`).join('');}
  $('#run-evals').addEventListener('click',showEvals);

  const scopeForm=$('#scope-form');
  scopeForm.addEventListener('change',()=>{
    const data=new FormData(scopeForm),need=data.get('need'),scale=data.get('scale'),constraint=data.get('constraint');
    if(!need||!scale||!constraint){const answered=[need,scale,constraint].filter(Boolean).length;$('#scope-hint').textContent=`${3-answered} more choice${3-answered===1?'':'s'} to see an indicative scope.`;return;}
    const models={pilot:'Discovery sprint, then a pilot build',dept:'Fixed-scope build, paid by milestone',ent:'Phased programme, one phase at a time'};
    const timelines={pilot:'Weeks',dept:'2 to 4 months',ent:'4 to 6+ months'};
    const steps={reg:'Security review and data-processing terms',integ:'Integration and architecture audit',green:'Architecture workshop'};
    $('#scope-hint').textContent='Based on the choices above';$('#scope-model').textContent=models[scale];$('#scope-timeline').textContent=timelines[scale];$('#scope-step').textContent=steps[constraint];
    $('#scope-note').textContent=scale==='ent'&&constraint==='reg'?'For regulated, enterprise-wide work, we scope security and compliance requirements in discovery before committing to a timeline or price.':need==='ai'&&scale==='pilot'?'For AI pilots we agree the evaluation criteria first, so you know what working means before we build.':'';
  });

  // Progress uses section position; this does not intercept or control scrolling.
  const stages=$$('.stage'), railLinks=$$('.rail-inner a'), progress=$('#progress-fill'), progressLabel=$('#progress-label');
  function updateProgress(){
    const start=stages[0].offsetTop, end=stages.at(-1).offsetTop+stages.at(-1).offsetHeight-window.innerHeight;
    const fraction=Math.min(1,Math.max(0,(window.scrollY-start)/Math.max(1,end-start)));
    progress.style.width=`${fraction*100}%`;
    const marker=window.scrollY+window.innerHeight*.38;
    let active=stages[0];stages.forEach(stage=>{if(stage.offsetTop<=marker)active=stage;});
    railLinks.forEach(link=>{const on=link.hash===`#${active.id}`;link.classList.toggle('current',on);if(on)link.setAttribute('aria-current','step');else link.removeAttribute('aria-current');});
    progressLabel.textContent=active.id[0].toUpperCase()+active.id.slice(1);
  }
  window.addEventListener('scroll',updateProgress,{passive:true});window.addEventListener('resize',updateProgress);updateProgress();
  const sticky=$('#sticky-cta'),hero=$('.hero');
  if('IntersectionObserver'in window){const observer=new IntersectionObserver(([entry])=>{sticky.classList.toggle('visible',!entry.isIntersecting);document.body.classList.toggle('has-sticky-cta',!entry.isIntersecting);},{threshold:.05});observer.observe(hero);}else window.addEventListener('scroll',()=>{const visible=window.scrollY>hero.offsetHeight;sticky.classList.toggle('visible',visible);document.body.classList.toggle('has-sticky-cta',visible);},{passive:true});

  const pills=$$('.pill');
  if(!reducedMotion&&'IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('popped');observer.unobserve(entry.target);}}),{threshold:.1});pills.forEach(p=>observer.observe(p));}
  const facts=$$('.fact strong[data-count]');
  function countFact(el){if(reducedMotion)return;const final=Number(el.dataset.count),suffix=el.dataset.suffix||'',start=performance.now(),duration=650;function tick(now){const t=Math.min(1,(now-start)/duration),value=Math.round(final*(1-Math.pow(1-t,3)));el.textContent=`${value}${suffix}`;if(t<1)requestAnimationFrame(tick);else el.textContent=`${final}${suffix}`;}requestAnimationFrame(tick);}
  if(!reducedMotion&&'IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){countFact(entry.target);observer.unobserve(entry.target);}}),{threshold:.55});facts.forEach(f=>observer.observe(f));}
})();
