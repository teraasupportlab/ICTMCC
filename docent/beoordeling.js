(() => {
  'use strict';
  const rubric = window.MCCRubric, core = window.MCCObservationCore;
  const $ = id => document.getElementById(id);
  let state = core.blank(rubric), current = 0, revision = 0, downloadedRevision = 0, noticeTimer;
  const steps = [
    {id:'gegevens',label:'Leerling & dienst',title:'Leg de oefensituatie vast'},
    ...rubric.criteria.map(c=>({id:c.id,label:c.id==='afronding'?'Veilig afronden':c.label,title:c.label,criterion:c})),
    {id:'veiligheid',label:'Veilige uitvoering',title:'Bespreek een eventuele veiligheidsingreep'},
    {id:'feedback',label:'Feedback & vervolg',title:'Spreek één volgende leerstap af'},
    {id:'overzicht',label:'Overzicht & bewaren',title:'Controleer en bewaar je observatie'}
  ];
  function el(tag,className,text) {
    const node=document.createElement(tag);
    if(className) node.className=className;
    if(text!==undefined) node.textContent=text;
    return node;
  }
  function button(text, action, className='') { const b=el('button',className,text); b.type='button'; b.onclick=action; return b; }
  function changed() {
    state.updatedAt=new Date().toISOString(); revision++;
    $('saveState').textContent='Wijzigingen nog niet gedownload';
    updateMenu();
    updateProgress();
  }
  function notice(message) {
    clearTimeout(noticeTimer); $('formNotice').textContent=message; $('formNotice').hidden=false;
    noticeTimer=setTimeout(()=>{$('formNotice').hidden=true;},6500);
  }
  function done(index) {
    const step=steps[index];
    if(step.criterion) { const x=state.observations[step.id]; return !!x.level && (x.level==='niet'||!!x.evidence.trim()); }
    if(step.id==='gegevens') return !!state.metadata.student.trim()&&!!state.metadata.teacher.trim()&&!!state.metadata.date;
    if(step.id==='veiligheid') return !!state.safety.status && (state.safety.status!=='ja'||!!state.safety.note.trim());
    if(step.id==='feedback') return !!state.conclusion.strongPoint.trim()&&!!state.conclusion.nextStep.trim();
    return false;
  }
  const menu=steps.map((step,i)=>{
    const b=button('',()=>show(i,true));
    b.append(el('span','nav-number',String(i+1).padStart(2,'0')),el('span','',step.label),el('span','nav-dot'));
    $('rubricMenu').append(b); return b;
  });
  function updateMenu() {
    menu.forEach((b,i)=>{b.querySelector('.nav-dot').classList.toggle('done',done(i));i===current?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');});
  }
  function updateProgress() {
    $('rubricProgress').textContent=`${current+1} / ${steps.length} · ${core.completion(state,rubric).chosen} van ${rubric.criteria.length} keuzes`;
  }
  function field(parent, {id,label,type='text',placeholder='',maxLength=2000,options},value,onChange) {
    const wrapper=el('div','field'), l=el('label','',label); l.htmlFor=id;
    const input=el(type==='textarea'?'textarea':type==='select'?'select':'input'); input.id=id;
    if(type!=='textarea'&&type!=='select') input.type=type;
    if(type==='select') for(const o of options||[]){const option=el('option','',o.label);option.value=o.id;input.append(option);}
    else {input.maxLength=maxLength; if(placeholder) input.placeholder=placeholder; input.autocomplete='off';}
    input.value=value; input.addEventListener('input',()=>{onChange(input.value);changed();});
    wrapper.append(l,input);parent.append(wrapper);return input;
  }
  function help(title, content) {
    $('helpTitle').textContent=title; const body=$('helpContent');body.replaceChildren();content(body);
    $('helpDialog').showModal();
  }
  function explainRubric() {
    help('Zo gebruik je het observatieformulier',body=>{
      rubric.intro.paragraphs.forEach(p=>body.append(el('p','',p)));
      const list=el('ol');rubric.intro.steps.forEach(s=>list.append(el('li','',s)));body.append(list);
      body.append(el('p','','Het formulier geeft geen cijfer. Gebruik alleen noodzakelijke gegevens, zonder geheimen, en bewaar je observatie via download.'));
    });
  }
  function renderMetadata(container) {
    container.append(el('p','intro-note','Observeer één afgesproken oefencontact of dienst. Kies per onderdeel de benodigde begeleiding en noteer wat je werkelijk zag of hoorde.'));
    const grid=el('div','metadata-grid');
    rubric.metadataFields.forEach(f=>field(grid,{...f,id:'meta-'+f.id},state.metadata[f.id],value=>state.metadata[f.id]=value));
    container.append(grid);
    const actions=el('div','minor-actions');
    actions.append(button('Uitleg bij beoordelen',explainRubric),button('Bewaarde gegevens openen',()=>$('openObservation').click()),button('Nieuw leeg formulier',newObservation));
    container.append(actions,el('p','input-hint','Gebruik alleen noodzakelijke leerlinggegevens. Je vult dit formulier in dit tabblad in; bewaren gebeurt via een download.'));
  }
  function renderCriterion(container,c) {
    container.append(el('p','criterion-description',c.description));
    const fieldset=el('fieldset','level-fieldset');fieldset.append(el('legend','sr-only',`Benodigde begeleiding bij ${c.label}`));
    const cards=el('div','level-cards'), inputs=[];
    for(const id of ['veel','enige','zelfstandig']) {
      const option=rubric.levelOptions.find(x=>x.id===id), card=el('label','level-card');
      const input=el('input');input.type='radio';input.name='level-'+c.id;input.value=id;input.checked=state.observations[c.id].level===id;
      card.classList.toggle('selected',input.checked);
      card.append(input,el('strong','',option.label),el('span','',c.levels[id]));
      cards.append(card);inputs.push(input);
    }
    fieldset.append(cards);
    const unseen=el('label','not-observed'), no=el('input');no.type='radio';no.name='level-'+c.id;no.value='niet';no.checked=state.observations[c.id].level==='niet';
    unseen.append(no,el('span','','Niet geobserveerd · geen onvoldoende'));inputs.push(no);fieldset.append(unseen);
    for(const input of inputs) input.addEventListener('change',()=>{
      state.observations[c.id].level=input.value;
      cards.querySelectorAll('.level-card').forEach(card=>card.classList.toggle('selected',card.querySelector('input').checked));changed();
    });
    container.append(fieldset);
    const heading=el('div','evidence-heading'), label=el('label','','Waarneming en gegeven hulp');label.htmlFor='evidence-'+c.id;
    const support=button('Voorbeeld & coachvragen',()=>help(c.label,body=>{
      body.append(el('p','',c.evidencePrompt),el('p','print-muted','Fictief voorbeeld — neem alleen over wat je zelf zag:'),el('p','example',c.example));
      const list=el('ul');c.coachQuestions.forEach(q=>list.append(el('li','',q)));body.append(list);
      body.append(el('p','',rubric.intro.exampleNote));
    }),'help-button');heading.append(label,support);container.append(heading);
    const input=el('textarea','evidence-input');input.id='evidence-'+c.id;input.maxLength=4000;input.value=state.observations[c.id].evidence;
    input.placeholder='Bij ticket/contact … deed of zei de leerling … Mijn begeleiding was …';
    input.addEventListener('input',()=>{state.observations[c.id].evidence=input.value;changed();});container.append(input);
    container.append(el('p','input-hint','Een groene stip in het menu betekent: keuze met een waarneming, of bewust Niet geobserveerd. Het is geen score.'));
  }
  function renderSafety(container) {
    container.append(el('p','intro-note',rubric.safetyIntervention.text));
    field(container,{id:'safety-status',label:rubric.safetyIntervention.fieldLabel,type:'select',options:rubric.safetyIntervention.options},state.safety.status,value=>state.safety.status=value);
    const wrapper=el('div');wrapper.style.marginTop='10px';
    const note=field(wrapper,{id:'safety-note',label:'Ingreep en veilige vervolgafspraak',type:'textarea',maxLength:4000,placeholder:rubric.safetyIntervention.notePlaceholder},state.safety.note,value=>state.safety.note=value);
    note.className='safety-note';container.append(wrapper,el('p','input-hint',rubric.safetyIntervention.assessmentNote));
  }
  function renderFeedback(container) {
    container.append(el('p','intro-note',rubric.conclusion.intro));
    const grid=el('div','feedback-grid');
    rubric.conclusion.fields.forEach(f=>field(grid,{...f,id:'conclusion-'+f.id,type:f.type||'textarea',maxLength:2000},state.conclusion[f.id],value=>state.conclusion[f.id]=value));
    container.append(grid,el('p','input-hint','Kies een haalbare oefenstap en spreek af waaraan je bij de volgende observatie verbetering kunt zien.'));
  }
  function renderOverview(container) {
    const progress=core.completion(state,rubric);
    container.append(el('p','intro-note',`${state.metadata.student||'Leerling nog niet ingevuld'} · ${progress.chosen} van ${progress.total} onderdelen hebben een keuze. Dit is een overzicht, geen cijfer of automatische uitslag.`));
    const list=el('div','review-list');
    for(const c of rubric.criteria){const x=state.observations[c.id],row=el('div','review-item');const choice=el('b',x.level?'':'missing',core.levelLabel(x.level,rubric));row.append(el('span','',c.label),choice);list.append(row);}container.append(list);
    const messages=[];
    if(progress.missingIdentity)messages.push('Controleer leerling, docent en datum.');
    if(progress.chosen<progress.total)messages.push('Kies bij niet bekeken onderdelen bewust Niet geobserveerd.');
    if(progress.missingEvidence.length)messages.push(`Nog zonder waarneming: ${progress.missingEvidence.join(', ')}.`);
    if(!state.safety.status)messages.push('Vul Veilige uitvoering in.');
    if(progress.safetyNeedsNote)messages.push('Beschrijf de veiligheidsingreep en vervolgafspraak.');
    if(!state.conclusion.strongPoint.trim())messages.push('Benoem een sterk punt.');
    if(!state.conclusion.nextStep.trim())messages.push('Spreek een volgende leerstap af.');
    container.append(el('p','review-alert',messages.join(' ')||'Je keuzes, waarnemingen en vervolgstap staan klaar om samen te bespreken. Controleer de inhoud voordat je bewaart.'));
    const actions=el('div','minor-actions');actions.append(button('Download gegevens (.json)',saveJSON,'primary'),button('Download tekstverslag',saveText),button('Afdrukken / PDF',printObservation));container.append(actions);
    container.append(el('p','input-hint','Het JSON-bestand kun je later opnieuw openen. Bewaar downloads op de afgesproken besloten plek, niet tussen de openbare websitebestanden.'));
  }
  function show(index,focus=false) {
    current=Math.max(0,Math.min(steps.length-1,index)); const step=steps[current],container=$('rubricContent');
    $('rubricTitle').textContent=step.title;$('rubricKicker').textContent=`Observatie · ${String(current+1).padStart(2,'0')} / ${steps.length}`;
    container.replaceChildren();
    if(step.criterion)renderCriterion(container,step.criterion);
    else if(step.id==='gegevens')renderMetadata(container);
    else if(step.id==='veiligheid')renderSafety(container);
    else if(step.id==='feedback')renderFeedback(container);
    else renderOverview(container);
    container.scrollTop=0;updateMenu();
    $('rubricPrev').disabled=current===0;
    $('rubricNext').textContent=current===steps.length-1?'Bewaar gegevens':'Volgende';
    updateProgress();
    if(focus)$('rubricTitle').focus({preventScroll:true});
  }
  function download(contents,type,name) {
    const url=URL.createObjectURL(new Blob([contents],{type}));const link=el('a');link.href=url;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function saveJSON() {
    try {
      download(core.serialize(state,rubric),'application/json;charset=utf-8',core.filename(state)+'.json');
      downloadedRevision=revision;$('saveState').textContent='Download gestart';
      notice('Download gestart. Controleer of het JSON-bestand is bewaard voordat je dit tabblad sluit.');
    } catch(error) {notice(error.message);}
  }
  function saveText() {
    try {download(core.toText(state,rubric),'text/plain;charset=utf-8',core.filename(state)+'.txt');notice('Tekstverslag gedownload. Gebruik ook Bewaar gegevens als je later in dit formulier wilt verderwerken.');}catch(error){notice(error.message);}
  }
  function newObservation() {
    if(core.hasContent(state)&&!window.confirm('Een nieuw leeg formulier beginnen? Bewaar eerst de huidige observatie als je die wilt behouden.'))return;
    state=core.blank(rubric);revision=0;downloadedRevision=0;$('saveState').textContent='Nieuw formulier';show(0,true);
  }
  $('openObservation').addEventListener('change',async()=>{
    const file=$('openObservation').files[0];$('openObservation').value='';if(!file)return;
    if(file.size>core.MAX_FILE_BYTES){notice('Dit bestand is te groot. Kies een bewaard ICTMCC-observatiebestand.');return;}
    try {
      const imported=core.parse(await file.text(),rubric);
      if(core.hasContent(state)&&!window.confirm('De geopende observatie vervangt dit formulier. Heb je de huidige gegevens bewaard?'))return;
      state=imported;revision=0;downloadedRevision=0;$('saveState').textContent='Bewaard bestand geopend';show(0,true);notice('Observatie geopend. Controleer leerling en datum voordat je verderwerkt.');
    }catch(error){notice(error.message||'Het bestand kon niet worden geopend.');}
  });
  function printValue(parent,label,value,empty='Niet ingevuld') {
    parent.append(el('h3','',label));parent.append(el('p',value?'print-value':'print-blank',value||empty));
  }
  function preparePrint() {
    const print=$('observationPrint');print.replaceChildren();
    const logo=el('img','print-logo');logo.src='../assets/ter-aa-logo.png';logo.alt='Ter AA';print.append(logo,el('h1','',rubric.printLabels.title),el('p','print-muted',rubric.printLabels.footer));
    const metadata=el('table');const body=el('tbody');
    for(const f of rubric.metadataFields){const row=el('tr'),head=el('th','',f.label);head.scope='row';const raw=state.metadata[f.id];const value=f.type==='select'?f.options.find(o=>o.id===raw)?.label:raw;row.append(head,el('td','',value||'________________________'));body.append(row);}metadata.append(body);print.append(metadata);
    print.append(el('p','print-muted','Niveaus beschrijven de benodigde begeleiding. Niet geobserveerd betekent dat bruikbaar bewijs ontbreekt; het is geen onvoldoende.'));
    for(const c of rubric.criteria){
      const x=state.observations[c.id],block=el('section','print-criterion');block.append(el('h2','',c.label),el('p','',c.description));
      if(x.level){block.append(el('p','',`Begeleiding: ${core.levelLabel(x.level,rubric)}`),el('p','',c.levels[x.level]));}
      else {for(const id of ['veel','enige','zelfstandig','niet'])block.append(el('p','',`☐ ${core.levelLabel(id,rubric)} — ${c.levels[id]}`));}
      printValue(block,'Waarneming en gegeven hulp',x.evidence,'');print.append(block);
    }
    const safety=el('section','print-criterion');safety.append(el('h2','',rubric.printLabels.safety));
    safety.append(el('p','',rubric.safetyIntervention.options.find(o=>o.id===state.safety.status)?.label||'Nog niet ingevuld'));
    printValue(safety,'Ingreep en veilige vervolgafspraak',state.safety.note,'');print.append(safety);
    const feedback=el('section','print-criterion');feedback.append(el('h2','',rubric.printLabels.conclusion));
    for(const f of rubric.conclusion.fields)printValue(feedback,f.label,state.conclusion[f.id],'');print.append(feedback);
    print.append(el('p','print-muted','Bewaar en deel dit document volgens de schoolafspraken. Noteer geen wachtwoorden, MFA-codes of onnodige privégegevens.'));
  }
  function printObservation(){preparePrint();window.print();}
  $('saveObservation').onclick=saveJSON;$('printObservation').onclick=printObservation;
  $('rubricPrev').onclick=()=>show(current-1,true);
  $('rubricNext').onclick=()=>current===steps.length-1?saveJSON():show(current+1,true);
  $('helpClose').onclick=()=>$('helpDialog').close();
  $('helpDialog').addEventListener('click',event=>{if(event.target===$('helpDialog'))$('helpDialog').close();});
  window.addEventListener('beforeprint',preparePrint);
  window.addEventListener('beforeunload',event=>{if(core.hasContent(state)&&revision!==downloadedRevision){event.preventDefault();event.returnValue='';}});
  show(0);
})();
