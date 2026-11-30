(() => {
  'use strict';
  const data = window.MCCVisitorCases;
  const core = window.MCCVisitorCore;
  const $ = id => document.getElementById(id);
  const all = data.entries;
  const perListPage = 5;
  const tabs = [...document.querySelectorAll('[data-section]')];
  const sections = {casus:'Casus',vragen:'Vragen',oplossing:'Oplossing',sla:'SLA',ticket:'Ticket',beeld:'Beeld'};
  let route = core.parseHash(window.location.hash, all);
  let filtered = all.slice();
  let listPage = Math.max(0, Math.floor(all.findIndex(e => e.slug === route.slug) / perListPage));
  let lastImage = '';
  let noticeTimer = null;
  const pageCache = new Map();

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  function selected() { return all.find(entry => entry.slug === route.slug) || all[0]; }
  function pagesFor(entry) {
    if (!pageCache.has(entry.slug)) pageCache.set(entry.slug, core.buildPages(entry));
    return pageCache.get(entry.slug).filter(page => page.section === route.section);
  }
  function updateHash() {
    const hash = core.makeHash(route);
    if (window.location.hash !== hash) {
      try { window.history.replaceState(null, '', hash); }
      catch { window.location.hash = hash; }
    }
  }
  function notify(text) {
    clearTimeout(noticeTimer);
    $('caseNotice').textContent = text;
    $('caseNotice').hidden = false;
    noticeTimer = setTimeout(() => { $('caseNotice').hidden = true; }, 5000);
  }
  function renderList() {
    const count = filtered.length;
    const total = Math.max(1, Math.ceil(count / perListPage));
    listPage = Math.max(0, Math.min(total - 1, listPage));
    $('visitorList').replaceChildren();
    $('visitorCount').textContent = `${count} van ${all.length} bezoekers`;
    if (!count) $('visitorList').append(element('p','list-empty','Geen resultaat. Wis een filter of zoek op een andere naam.'));
    for (const entry of filtered.slice(listPage * perListPage, (listPage + 1) * perListPage)) {
      const button = element('button','visitor-pick');
      button.type = 'button';
      button.append(element('span','visitor-name',entry.label),element('span','visitor-type',data.device_labels[entry.image.main_device] || entry.image.main_device));
      if (entry.slug === route.slug) button.setAttribute('aria-current','true');
      button.addEventListener('click', () => {
        route = {slug:entry.slug,section:'casus',page:1};
        render(true);
      });
      $('visitorList').append(button);
    }
    $('listProgress').textContent = count ? `${listPage+1} / ${total}` : '0 / 0';
    $('listPrev').disabled = !count || listPage === 0;
    $('listNext').disabled = !count || listPage === total-1;
  }
  function renderDetail(focus) {
    const entry = selected();
    const scenario = entry.scenario;
    const pages = pagesFor(entry);
    route.page = Math.max(1, Math.min(pages.length, route.page));
    const page = pages[route.page-1];
    $('caseName').textContent = entry.label;
    $('caseScope').textContent = data.scope_labels[scenario.sla.disposition];
    $('caseScope').className = 'case-badge' + (scenario.sla.disposition === 'out_of_scope' ? ' out-of-scope' : '');
    $('casePriority').textContent = scenario.security_incident_suspected ? `${scenario.ticket.priority} · direct escaleren` : scenario.ticket.priority;
    $('casePriority').className = 'case-badge' + (scenario.security_incident_suspected ? ' security' : '');
    $('caseDevice').textContent = entry.image.main_device === 'laptop_or_tablet' ? 'Apparaattype navragen' : data.device_labels[entry.image.main_device];
    $('caseOwnership').textContent = `${scenario.ownership === 'privé' ? 'Privé' : 'Zakelijk'} in deze fictieve casus`;
    if (lastImage !== entry.slug) {
      lastImage = entry.slug;
      $('caseImage').hidden = false;
      $('imageUnavailable').hidden = true;
      $('portraitZoom').disabled = false;
      $('caseImage').alt = `${entry.label} met ${data.device_labels[entry.image.main_device].toLowerCase()}; label uit de bestandsnaam`;
      $('caseImage').src = entry.image.src;
    }
    for (const tab of tabs) tab.setAttribute('aria-pressed',String(tab.dataset.section === route.section));
    $('casePageTitle').textContent = page.title;
    $('caseBlocks').replaceChildren();
    for (const block of page.blocks) {
      const node = element('section','case-block');
      node.append(element('h3','',block.label),element('p','',block.text));
      $('caseBlocks').append(node);
    }
    $('caseBlocks').scrollTop = 0;
    $('casePagePick').replaceChildren();
    pages.forEach((item,i) => {
      const option = element('option','',`${i+1}. ${item.title}`);
      option.value = String(i+1);
      $('casePagePick').append(option);
    });
    $('casePagePick').value = String(route.page);
    $('caseProgress').textContent = `${route.page} / ${pages.length}`;
    $('casePrev').disabled = route.page === 1;
    $('caseNext').disabled = route.page === pages.length;
    document.title = `${entry.label} · ${sections[route.section]} · ICTMCC docent`;
    updateHash();
    if (focus) $('casePageTitle').focus({preventScroll:true});
  }
  function render(focus = false) {
    renderList();
    $('casePanel').hidden = !filtered.length;
    $('caseEmpty').hidden = !!filtered.length;
    if (filtered.length) renderDetail(focus);
  }
  function applyFilters() {
    filtered = core.filterEntries(all,{query:$('visitorQuery').value,device:$('deviceFilter').value,scope:$('scopeFilter').value});
    if (filtered.length && !filtered.some(e => e.slug === route.slug)) route = {slug:filtered[0].slug,section:'casus',page:1};
    listPage = Math.max(0,Math.floor(filtered.findIndex(e => e.slug === route.slug) / perListPage));
    render();
  }
  function resetFilters() {
    $('visitorQuery').value = '';
    $('deviceFilter').value = '';
    $('scopeFilter').value = '';
    filtered = all.slice();
    listPage = Math.max(0,Math.floor(filtered.findIndex(e => e.slug === route.slug) / perListPage));
    render();
    $('visitorQuery').focus();
  }
  function movePage(delta) {
    if (!filtered.length) return;
    route.page = Math.max(1,Math.min(pagesFor(selected()).length,route.page + delta));
    renderDetail(true);
  }
  $('visitorFilters').addEventListener('submit',event => event.preventDefault());
  $('visitorQuery').addEventListener('input',applyFilters);
  $('deviceFilter').addEventListener('change',applyFilters);
  $('scopeFilter').addEventListener('change',applyFilters);
  $('clearFilters').addEventListener('click',resetFilters);
  $('resetEmpty').addEventListener('click',resetFilters);
  $('listPrev').addEventListener('click',() => {listPage--;renderList();});
  $('listNext').addEventListener('click',() => {listPage++;renderList();});
  for (const tab of tabs) tab.addEventListener('click',() => {route.section=tab.dataset.section;route.page=1;renderDetail(true);});
  $('casePrev').addEventListener('click',() => movePage(-1));
  $('caseNext').addEventListener('click',() => movePage(1));
  $('casePagePick').addEventListener('change',() => {route.page=Number($('casePagePick').value)||1;renderDetail(true);});
  window.addEventListener('hashchange',() => {
    route = core.parseHash(window.location.hash,all);
    if (!filtered.some(e => e.slug===route.slug)) {
      $('visitorQuery').value='';$('deviceFilter').value='';$('scopeFilter').value='';filtered=all.slice();
    }
    listPage = Math.max(0,Math.floor(filtered.findIndex(e=>e.slug===route.slug)/perListPage));
    render(true);
  });
  document.addEventListener('keydown',event => {
    if (event.altKey || event.ctrlKey || event.metaKey || document.querySelector('dialog[open]') || /INPUT|SELECT|TEXTAREA/.test(event.target.tagName)) return;
    if(event.key==='ArrowRight'){event.preventDefault();movePage(1);}
    if(event.key==='ArrowLeft'){event.preventDefault();movePage(-1);}
  });
  $('caseImage').addEventListener('error',() => {
    $('caseImage').hidden=true;$('imageUnavailable').hidden=false;$('portraitZoom').disabled=true;
  });
  $('portraitZoom').addEventListener('click',() => {
    const entry=selected();$('imageDialogTitle').textContent=entry.label;
    $('zoomImage').src=entry.image.src;$('zoomImage').alt=$('caseImage').alt;
    $('imageDialog').showModal();
  });
  $('closeImageDialog').addEventListener('click',()=>$('imageDialog').close());
  $('imageDialog').addEventListener('close',()=>$('portraitZoom').focus());
  $('imageDialog').addEventListener('click',event=>{if(event.target===$('imageDialog'))$('imageDialog').close();});
  $('copyCaseLink').addEventListener('click',async()=>{
    const url = new URL(window.location.href);
    url.hash = core.makeHash(route).slice(1);
    try {
      if(!navigator.clipboard?.writeText)throw new Error('clipboard unavailable');
      await navigator.clipboard.writeText(url.href);
      notify('De directe link naar deze casuspagina is gekopieerd.');
    } catch {
      $('caseLinkValue').value=url.href;$('linkDialog').showModal();$('caseLinkValue').focus();$('caseLinkValue').select();
    }
  });
  $('closeLinkDialog').addEventListener('click',()=>$('linkDialog').close());
  $('linkDialog').addEventListener('close',()=>$('copyCaseLink').focus());

  function printSection(parent,title,blocks) {
    const section=element('section','print-case-section');section.append(element('h2','',title));
    for(const [label,value] of blocks) {
      if(value == null || value==='')continue;
      const p=element('p');p.append(element('strong','',label+': '),document.createTextNode(String(value)));section.append(p);
    }
    parent.append(section);
  }
  function preparePrint() {
    const entry=selected(),s=entry.scenario;
    const print=$('casePrint');print.replaceChildren();
    const logo=element('img','print-logo');logo.src='../assets/ter-aa-logo.png';logo.alt='Ter AA';
    const portrait=element('img','print-visitor-image');portrait.src=entry.image.src;portrait.alt=entry.label;
    print.append(logo,element('h1','',`ICTMCC · ${entry.label}`),element('p','print-muted','Docentreferentie · fictieve oefencasus · 30 november 2026'),portrait);
    printSection(print,'Hulpvraag',[
      ['Casus',s.title],['Apparaat',entry.image.device_label_nl],['Eigendom in deze casus',s.ownership],['Openingsvraag',s.opening],
      ['Locatie',s.facts.location],['Sinds',s.facts.onset],['Melding',s.facts.error_message],['Impact',s.facts.impact],['Urgentie',s.facts.urgency],['Alternatief',s.facts.workaround]
    ]);
    printSection(print,'Intake en doorvragen',[...s.required_shared_steps.map((v,i)=>[`Algemeen ${i+1}`,v]),...s.intake_questions.map((v,i)=>[`Vraag ${i+1}`,v])]);
    printSection(print,'Modelaanpak',[['Fictieve oorzaak of afbakening',s.diagnosis_fictional]]);
    s.checks.forEach((check,i)=>{
      const section=element('section','print-case-check');section.append(element('h3','',`Controle ${i+1}`));
      for(const [label,value] of [['Actie',check.action],['Verwacht resultaat',check.result]]){const p=element('p');p.append(element('strong','',label+': '),document.createTextNode(value));section.append(p);}
      print.append(section);
    });
    printSection(print,'SLA en vervolg',[
      ['Dienstverlening',data.scope_labels[s.sla.disposition]],['Onderbouwing',s.sla.reason],
      ['Overdracht in deze route',s.escalation.required_in_authored_path ? s.escalation.recipient : 'Geen'],['Wanneer',s.escalation.when]
    ]);
    printSection(print,'Ticketregistratie',[
      ['Soort',s.ticket.kind],['Categorie',s.ticket.category],['Subcategorie',s.ticket.subcategory],['Prioriteit',s.ticket.priority],
      ['Status na deze route',s.ticket.completion_status],['Afhandeling',s.ticket.completion_note],['Apparaatregistratie',s.asset_handling]
    ]);
    printSection(print,'Terugkoppeling',[['Voorbeeldantwoord',s.closing_reply]]);
    printSection(print,'Afbeelding en bron',[
      ['Bestand',entry.image.filename],['Extra zichtbaar',entry.image.secondary_devices.join('; ')||'Geen relevant tweede apparaat vastgelegd'],
      ['Beeldnotities',entry.image.quality_notes.join(' ')],['Beeldbron',entry.image.source.github_url],['SLA-bron',data.source.sla]
    ]);
  }
  $('printCase').addEventListener('click',()=>{preparePrint();window.print();});
  window.addEventListener('beforeprint',preparePrint);
  render();
})();
