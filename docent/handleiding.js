(() => {
  'use strict';
  const data = window.MCCDocentGuide;
  const $ = id => document.getElementById(id);
  const flat = data.sections.flatMap((section, si) => section.pages.map((page, pi) => ({section, page, si, pi})));
  let current = 0;
  const images = {
    aadrie: ['intro-aadrie.png',1199,1312,120,0,1000,940,'AAdrie'],
    saartje: ['intro-saartje.png',1199,1312,230,0,810,940,'sAArtje'],
    room: ['intro-ruimte.png',1670,942,0,0,1670,942,'De ICTMCC-werkplek'],
    ticket: ['ticket-overzicht.png',1831,880,2,2,1826,873,'Het ICTMCC-ticketvenster'],
    mail: ['mail-overzicht.png',1838,883,5,3,1825,874,'Het ICTMCC-e-mailvenster'],
    phone: ['telefonie-binnenkomend.png',1839,885,16,137,601,322,'Een binnenkomende oproep'],
    monitor: ['monitoring-overzicht.png',695,314,0,0,695,314,'Het centrale monitoringscherm'],
    sla_folder: ['intro-ruimte.png',1670,942,1346,671,324,173,'De SLA-map op de werkplek'],
    notepad: ['ticket-overzicht.png',1831,880,1560,4,51,52,'Het kladblokpictogram'],
  };
  const esc = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function figure(key, printable = false) {
    if (!images[key]) return '';
    const [name,iw,ih,x,y,w,h,label] = images[key];
    return `<figure class="guide-figure"><button type="button" data-zoom aria-label="Vergroot: ${esc(label)}"${printable?' tabindex="-1"':''}><svg viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}"><title>${esc(label)}</title><image href="../academy/lesbeelden/${name}" width="${iw}" height="${ih}" x="0" y="0" /></svg></button><figcaption>${esc(label)}${printable?'':' · klik om te vergroten'}</figcaption></figure>`;
  }
  const menu = data.sections.map((section, si) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = `<span class="nav-number">${String(si + 1).padStart(2,'0')}</span><span>${esc(section.shortLabel || section.label)}</span><span></span>`;
    button.onclick = () => show(flat.findIndex(item => item.si === si), true);
    $('guideMenu').append(button);
    return button;
  });
  function show(index, focus = false) {
    current = Math.max(0, Math.min(flat.length - 1, index));
    const {section, page, si, pi} = flat[current];
    $('pageKicker').textContent = page.kicker || `${String(si + 1).padStart(2,'0')} · ${section.label}`;
    $('pageTitle').textContent = page.title;
    $('guideContent').innerHTML = (page.visual ? figure(page.visual) : '') + page.html;
    $('guideContent').scrollTop = 0;
    menu.forEach((button, i) => i === si ? button.setAttribute('aria-current','page') : button.removeAttribute('aria-current'));
    $('guideProgress').textContent = `${pi + 1} / ${section.pages.length} in dit onderwerp · ${current + 1} / ${flat.length} totaal`;
    $('guidePrev').disabled = current === 0;
    $('guideNext').disabled = current === flat.length - 1;
    history.replaceState(null, '', `#${encodeURIComponent(section.id)}/${pi + 1}`);
    if (focus) $('pageTitle').focus({preventScroll:true});
  }
  function fromHash() {
    const parts = location.hash.slice(1).split('/');
    let id;
    try { id = decodeURIComponent(parts[0]); } catch { return 0; }
    const page = Number(parts[1] || 1);
    const index = flat.findIndex(item => item.section.id === id && item.pi === page - 1);
    return index < 0 ? 0 : index;
  }
  $('guidePrev').onclick = () => show(current - 1, true);
  $('guideNext').onclick = () => show(current + 1, true);
  window.addEventListener('hashchange', () => show(fromHash(), true));
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || document.querySelector('dialog[open]') || /INPUT|SELECT|TEXTAREA/.test(event.target.tagName)) return;
    if (event.key === 'ArrowRight' && current < flat.length - 1) { event.preventDefault(); show(current + 1, true); }
    if (event.key === 'ArrowLeft' && current > 0) { event.preventDefault(); show(current - 1, true); }
  });
  $('guideContent').addEventListener('click', event => {
    const source = event.target.closest('[data-zoom]');
    if (!source) return;
    const dialog = document.createElement('dialog');
    dialog.className = 'zoom-dialog';
    dialog.setAttribute('aria-label', source.getAttribute('aria-label'));
    const bar = document.createElement('div'); bar.className = 'dialog-heading';
    const label = document.createElement('h2'); label.textContent = source.getAttribute('aria-label').replace('Vergroot: ','');
    const close = document.createElement('button'); close.type = 'button'; close.textContent = 'Sluiten ×'; close.onclick = () => dialog.close();
    bar.append(label, close); dialog.append(bar, source.querySelector('svg').cloneNode(true)); document.body.append(dialog);
    dialog.addEventListener('close', () => { dialog.remove(); if (source.isConnected) source.focus(); }, {once:true});
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.showModal();
  });
  function preparePrint() {
    const print = $('guidePrint');
    print.innerHTML = '<img class="print-logo" src="../assets/ter-aa-logo.png" alt="Ter AA"><h1>ICTMCC · Docentenhandleiding</h1><p>Medewerker ICT · niveau 2 · versie 30 november 2026</p><p class="print-muted">Begeleiden, observeren en feedback geven. De SLA-afspraken en casussen zijn bedoeld voor de ICTMCC-oefenomgeving.</p>';
    data.sections.forEach((section, si) => {
      const heading = document.createElement('h2');
      heading.className = si ? 'print-section' : '';
      heading.textContent = `${si + 1}. ${section.label}`; print.append(heading);
      section.pages.forEach(page => {
        const block = document.createElement('section'); block.className = 'print-page';
        block.innerHTML = `<h3>${esc(page.title)}</h3>` + (page.visual ? figure(page.visual, true) : '') + page.html;
        print.append(block);
      });
    });
  }
  $('printGuide').onclick = () => { preparePrint(); window.print(); };
  window.addEventListener('beforeprint', preparePrint);
  show(fromHash());
})();
