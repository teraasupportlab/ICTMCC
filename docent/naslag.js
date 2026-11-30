(() => {
  'use strict';
  const sections = [
    {
      id: 'sla', label: 'SLA & rollen', pages: [
        {
          title: 'Wat valt onder de SLA?',
          html: '<p>Zakelijke laptops, desktops, smartphones, tablets, printers, scanners, netwerkapparatuur en goedgekeurde zakelijke software vallen binnen de SLA.</p><p>Privéapparatuur: alleen hulp bij toegang tot zakelijke diensten, geen reparatie.</p><p><a href="../sla.html" target="_blank" rel="noopener">Open de SLA</a> of lees de <a href="handleiding.html#sla/1">docentuitleg</a>.</p>'
        },
        {
          title: 'Buiten de dienstverlening',
          html: '<p>Spelconsoles en smartwatches vallen buiten de SLA. Registreer de vraag, leg de grens uit en verwijs passend door. Geen tweede lijn voor privéreparaties.</p><p>De cameracasus gaat om privéreparatie. Zakelijke camera’s zijn in deze SLA niet expliciet geregeld.</p>'
        },
        {
          title: 'Impact en urgentie bepalen de prioriteit',
          html: '<table><thead><tr><th scope="col">Impact / urgentie</th><th scope="col">Hoog</th><th scope="col">Normaal</th><th scope="col">Laag</th></tr></thead><tbody><tr><th scope="row">Organisatiebreed</th><td>P1</td><td>P2</td><td>P3</td></tr><tr><th scope="row">Meerdere gebruikers</th><td>P2</td><td>P3</td><td>P4</td></tr><tr><th scope="row">Eén gebruiker</th><td>P3</td><td>P3</td><td>P4</td></tr></tbody></table><p><strong>Beveiligingsvermoeden?</strong> Direct escaleren en mondeling waarschuwen, ook bij P3 of een apparaat buiten de SLA.</p>'
        },
        {
          title: 'Wie helpt wanneer?',
          html: '<p><strong>AAdrie:</strong> hardware, netwerk en servers.<br><strong>sAArtje:</strong> software, accounts, rechten en Microsoft 365.</p><p>P1: direct doorzetten. P2: direct overleggen bij specialistische hulp. P3/P4: na mislukte standaardcontroles, uiterlijk na 15 minuten actief onderzoek; eerder bij onvoldoende kennis of rechten.</p>'
        }
      ]
    },
    {
      id: 'voorbereiden', label: 'Les voorbereiden', pages: [
        {
          title: 'Kies één leerdoel',
          html: '<p>Kies wat je wilt zien: een zorgvuldige intake, een bruikbaar ticket, veilig onderzoek of een goede overdracht.</p><p>Laat beginners eerst kennismaken met hun rol. Een leerling die nog geen ticket kan maken, hoeft dat niet meteen zelfstandig te doen.</p><p>Open de <a href="../academy/index.html" target="_blank" rel="noopener">Academy</a> of de <a href="handleiding.html#snelstart/1">docentensnelstart</a>.</p>'
        },
        {
          title: 'Bereid de bezoekerscasus voor',
          html: '<p>Kies in <a href="bezoekers.html">Bezoekers en oplossingen</a> een passend apparaat en leerdoel. Lees de klacht, verwachte controles, SLA-keuze en slotreactie.</p><p>Geef eerst alleen de openingsvraag. Deel aanvullende feiten en controleresultaten pas als de leerling er gericht naar vraagt.</p>'
        },
        {
          title: 'Geef ruimte om rustig te werken',
          html: '<p>Test vooraf de werkplek, tekstinvoer en audio. Een microfoon is niet noodzakelijk; vragen kunnen worden getypt.</p><p>Plan drie minuten oriëntatie en de rustige pauzes tussen meldingen. Laat de leerling één melding zorgvuldig afhandelen.</p><p>Gebruik uitsluitend fictieve oefengegevens.</p>'
        },
        {
          title: 'Observeer en bespreek',
          html: '<p>Leg in <a href="beoordeling.html">Beoordelen</a> concrete waarnemingen en de benodigde begeleiding vast. Gebruik Niet geobserveerd als de casus een onderdeel niet laat zien.</p><p>Bespreek ticket, handelen en toelichting samen. Een ingevuld veld bewijst nog geen juiste keuze.</p><p>Lees de <a href="handleiding.html#verslag/3">beoordelingsafspraken</a>.</p>'
        }
      ]
    },
    {
      id: 'downloads', label: 'Downloads', pages: [
        {
          title: 'Bezoekers en beeldcontrole',
          html: '<p><a href="bestanden/bezoekersoverzicht.pdf" download="ICTMCC-bezoekersoverzicht.pdf">Download het visuele bezoekersoverzicht (PDF)</a></p><p>Alle 40 afbeeldingen met het hoofdapparaat en de gekozen oefencasus.</p><p><a href="bestanden/beeldcontrole.txt" download="ICTMCC-beeldcontrole.txt">Download de volledige beeldcontrole (tekst)</a></p><p>Per bestand de indeling en aandachtspunten.</p>'
        },
        {
          title: 'Oplossingen en scenario’s',
          html: '<p><a href="bestanden/casussen-volledig.txt" download="ICTMCC-casussen-volledig.txt">Download alle 40 uitgewerkte casussen (tekst)</a></p><p>Inclusief doorvragen, controles, verwachte antwoorden en SLA-afhandeling.</p><p><a href="bestanden/bezoekers-casussen.json" download="bezoekers-casussen.json">Download de casusgegevens (JSON)</a></p><p>Deze bestanden bevatten docentantwoorden.</p>'
        },
        {
          title: 'Apparaten per afbeelding',
          html: '<p><a href="bestanden/apparaatcontrole.json" download="apparaatcontrole.json">Download de apparaatcontrole (JSON)</a></p><p>Een gestructureerde lijst met bestandsnamen, zichtbare apparaten en beeldnotities.</p><p>De waarnemingen beschrijven het beeld. Eigendom, storing en oplossing zijn afzonderlijke fictieve oefengegevens.</p>'
        }
      ]
    },
    {
      id: 'beheer', label: 'Beheer', pages: [
        {
          title: 'Wat kun je nu gebruiken?',
          html: '<p>De docentomgeving bevat de handleiding, beoordeling en 40 uitgewerkte bezoekerscasussen.</p><p>Gebruik de casussen als docentgestuurd rollenspel. De catalogus is nog niet gekoppeld aan de automatische baliegesprekken.</p><p>Controleer vóór een les welke melding jouw balieversie werkelijk aanbiedt.</p>'
        },
        {
          title: 'Bewaar eerst het benodigde bewijs',
          html: '<p>Bewaar verslagen, tickets en observaties op de afgesproken plek voordat oefengegevens worden gewist. Maak vóór wijzigingen een projectback-up.</p><p>Volg daarna de bestaande beheerprocedure. Open werk en bewijs kunnen nog nodig zijn.</p><p>Lees <a href="handleiding.html#beheer/1">Beheer en proefles</a>.</p>'
        },
        {
          title: 'Deel de docentlink zorgvuldig',
          html: '<p>Deel de docentlink met collega’s. De ingang staat buiten het leerlingenmenu.</p><p>Een directe link is geen wachtwoordbescherming.</p><p>Bewaar ingevulde beoordelingen en andere vertrouwelijke gegevens op de afgesproken schoolplek.</p>'
        }
      ]
    },
    {
      id: 'bronnen', label: 'Bronnen', pages: [
        {
          title: 'Gebruikte projectbronnen',
          html: '<p>Deze naslag hoort bij de docentversie van <strong>30 november 2026</strong>.</p><p><a href="https://github.com/teraasupportlab/ICTMCC/tree/main/assets/bezoekers" target="_blank" rel="noopener noreferrer">Bezoekersafbeeldingen in GitHub</a></p><p><a href="https://github.com/teraasupportlab/ICTMCC/blob/main/js/sla.js" target="_blank" rel="noopener noreferrer">SLA-bronbestand in GitHub</a></p><p>Controleer bij wijzigingen ook de lessen, casussen en docentafspraken.</p>'
        },
        {
          title: 'Beeld en oefengegevens onderscheiden',
          html: '<p>De bestandsnaam bepaalt het bezoekerslabel. De beeldcontrole bepaalt welk apparaat zichtbaar is.</p><p>De klachten, eigendomscontext, oorzaken en uitkomsten zijn fictieve oefengegevens. Een afbeelding bewijst geen defect, serienummer of urgentie.</p><p>De docent beoordeelt de onderbouwing van de leerling.</p>'
        }
      ]
    }
  ];

  window.MCCDocentReference = {version: '2026-11-30', sections};
  const $ = id => document.getElementById(id);
  const flat = sections.flatMap((section, sectionIndex) => section.pages.map((page, pageIndex) => ({section, page, sectionIndex, pageIndex})));
  let current = 0;
  const menu = sections.map((section, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    const spacer = document.createElement('span');
    spacer.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.textContent = section.label;
    const end = document.createElement('span');
    end.setAttribute('aria-hidden', 'true');
    button.append(spacer, label, end);
    button.onclick = () => show(flat.findIndex(item => item.sectionIndex === index), true);
    $('referenceMenu').append(button);
    return button;
  });

  function fromHash() {
    const parts = location.hash.slice(1).split('/');
    if (parts.length > 2) return 0;
    let id;
    try { id = decodeURIComponent(parts[0]); } catch { return 0; }
    const section = sections.find(item => item.id === id);
    if (!section) return 0;
    const rawPage = parts[1] || '1';
    const value = /^[1-9]\d*$/.test(rawPage) ? Number(rawPage) : 1;
    const pageIndex = Math.min(section.pages.length - 1, Math.max(0, Number.isFinite(value) ? value - 1 : 0));
    return flat.findIndex(item => item.section.id === id && item.pageIndex === pageIndex);
  }

  function show(index, focus = false) {
    current = Math.min(flat.length - 1, Math.max(0, Number.isFinite(index) ? Math.trunc(index) : 0));
    const {section, page, sectionIndex, pageIndex} = flat[current];
    $('referenceKicker').textContent = section.label;
    $('referenceTitle').textContent = page.title;
    $('referenceContent').innerHTML = page.html;
    $('referenceContent').scrollTop = 0;
    $('referenceProgress').textContent = `${pageIndex + 1} / ${section.pages.length} in dit onderwerp`;
    $('referencePrev').disabled = current === 0;
    $('referenceNext').disabled = current === flat.length - 1;
    menu.forEach((button, i) => i === sectionIndex ? button.setAttribute('aria-current', 'page') : button.removeAttribute('aria-current'));
    const hash = `#${encodeURIComponent(section.id)}/${pageIndex + 1}`;
    try { history.replaceState(null, '', hash); } catch { /* Navigatie blijft bruikbaar zonder wijziging van de lokale URL. */ }
    document.title = `${page.title} · ICTMCC Docent`;
    if (focus) $('referenceTitle').focus({preventScroll: true});
  }

  $('referencePrev').onclick = () => show(current - 1, true);
  $('referenceNext').onclick = () => show(current + 1, true);
  window.addEventListener('hashchange', () => show(fromHash(), true));
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || /INPUT|SELECT|TEXTAREA/.test(event.target?.tagName || '')) return;
    if (event.key === 'ArrowRight' && current < flat.length - 1) { event.preventDefault(); show(current + 1, true); }
    if (event.key === 'ArrowLeft' && current > 0) { event.preventDefault(); show(current - 1, true); }
  });
  show(fromHash());
})();
