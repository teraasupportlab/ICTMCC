/* ICTMCC - pure zoek-, route- en pagineringslogica voor de docent. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MCCVisitorCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const SECTIONS = ['casus', 'vragen', 'oplossing', 'sla', 'ticket', 'beeld'];
  const DEVICE_LABELS = {
    laptop: 'Laptop', tablet: 'Tablet', smartphone: 'Smartphone',
    game_console: 'Spelconsole', smartwatch: 'Smartwatch',
    digital_video_camera: 'Videocamera', laptop_or_tablet: 'Laptop of tablet'
  };
  const SCOPE_LABELS = {
    in_scope: 'Binnen SLA', limited_business_access: 'Beperkte zakelijke hulp',
    out_of_scope: 'Buiten SLA'
  };
  const MAX_PAGE_CHARACTERS = 320;
  const MAX_BLOCK_TEXT = 245;
  const MAX_BLOCKS = 3;
  const MAX_THREE_BLOCK_CHARACTERS = 200;
  // Conservative text-width estimate, not a claim of browser layout verification.
  const ESTIMATED_CHARACTERS_PER_LINE = 55;
  const MAX_LINE_UNITS = 8;

  function normalize(text) {
    return String(text == null ? '' : text).normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/\s+/g, ' ');
  }

  function allFilter(value) {
    return value == null || ['', 'all', 'alle'].includes(normalize(value));
  }

  function filterEntries(entries, filters) {
    const options = filters || {};
    const words = normalize(options.query).split(/[\s\-_/]+/).filter(Boolean);
    return (Array.isArray(entries) ? entries : []).filter(entry => {
      const image = entry.image || {};
      const scenario = entry.scenario || {};
      const device = image.main_device || scenario.target_device_type || '';
      const scope = (scenario.sla || {}).disposition || '';
      if (!allFilter(options.device) && normalize(device) !== normalize(options.device)) return false;
      if (!allFilter(options.scope) && normalize(scope) !== normalize(options.scope)) return false;
      const text = normalize([
        entry.label, entry.slug, entry.id, image.filename,
        image.device_label_nl, DEVICE_LABELS[device], device,
        scenario.title, (scenario.ticket || {}).category,
        SCOPE_LABELS[scope]
      ].filter(Boolean).join(' ')).replace(/[\-_/]+/g, ' ');
      return words.every(word => text.includes(word));
    });
  }

  function text(value) {
    return value == null ? '' : String(value);
  }

  function block(label, value) {
    return {label: text(label), text: text(value)};
  }

  // Preserve every character. A split is only a presentation boundary.
  function splitText(value) {
    const chunks = [];
    let rest = text(value);
    if (!rest) return [''];
    while (rest.length > MAX_BLOCK_TEXT) {
      const prefix = rest.slice(0, MAX_BLOCK_TEXT + 1);
      let cut = -1;
      const sentence = /[.!?;]\s+/g;
      let match;
      while ((match = sentence.exec(prefix)) !== null) {
        const candidate = match.index + match[0].length;
        if (candidate <= MAX_BLOCK_TEXT && candidate >= MAX_BLOCK_TEXT * 0.5) cut = candidate;
      }
      if (cut < 0) {
        const blank = prefix.lastIndexOf(' ', MAX_BLOCK_TEXT);
        cut = blank > MAX_BLOCK_TEXT * 0.4 ? blank + 1 : MAX_BLOCK_TEXT;
      }
      chunks.push(rest.slice(0, cut));
      rest = rest.slice(cut);
    }
    if (rest) chunks.push(rest);
    return chunks;
  }

  function wrapLineCount(value, width) {
    const paragraphs = text(value).split(/\r?\n/);
    return paragraphs.reduce((total, paragraph) => {
      if (!paragraph) return total + 1;
      let lines = 1;
      let used = 0;
      for (const word of paragraph.trim().split(/\s+/)) {
        let length = word.length;
        if (used && used + 1 + length > width) { lines++; used = 0; }
        if (used) { used++; }
        if (length > width) {
          const full = Math.floor(length / width);
          lines += full;
          length %= width;
          if (!length) { lines--; length = width; }
        }
        used += length;
      }
      return total + lines;
    }, 0);
  }

  function estimatedLineUnits(blocks) {
    return blocks.reduce((sum, item) => sum +
      wrapLineCount(item.label, ESTIMATED_CHARACTERS_PER_LINE) +
      wrapLineCount(item.text, ESTIMATED_CHARACTERS_PER_LINE), 0) +
      Math.max(0, blocks.length - 1) * 0.45;
  }

  function fits(blocks) {
    const characters = blocks.reduce((sum, item) => sum + item.label.length + item.text.length, 0);
    return blocks.length <= MAX_BLOCKS && characters <= MAX_PAGE_CHARACTERS &&
      (blocks.length < 3 || characters <= MAX_THREE_BLOCK_CHARACTERS) &&
      estimatedLineUnits(blocks) <= MAX_LINE_UNITS;
  }

  function buildPages(entry) {
    if (!entry || !entry.scenario || !entry.image) return [];
    const scenario = entry.scenario;
    const image = entry.image;
    const facts = scenario.facts || {};
    const sla = scenario.sla || {};
    const escalation = scenario.escalation || {};
    const ticket = scenario.ticket || {};
    const pages = [];

    function group(section, title, blocks) {
      const expanded = blocks.filter(item => item.text !== '').flatMap(item => {
        const parts = splitText(item.text);
        return parts.map((part, index) => block(
          index ? `${item.label} (vervolg ${index + 1})` : item.label,
          part
        ));
      });
      let current = [];
      let continuation = 0;
      function flush() {
        if (!current.length) return;
        pages.push({section, title: continuation ? `${title} · vervolg` : title, blocks: current});
        current = [];
        continuation++;
      }
      for (const item of expanded) {
        if (current.length && !fits(current.concat(item))) flush();
        current.push(item);
      }
      flush();
    }

    group('casus', 'De hulpvraag van de bezoeker', [
      block('Openingsvraag', scenario.opening),
      block('Oefengegeven', 'De klacht, oorzaak, locatie, eigendom en uitkomst zijn fictief. Het apparaat is vastgesteld op basis van de afbeelding.')
    ]);
    group('casus', 'Apparaat en context', [
      block('Hoofdapparaat', image.device_label_nl || DEVICE_LABELS[image.main_device] || image.main_device),
      block('Eigendom in deze casus', scenario.ownership),
      block('Locatie', facts.location)
    ]);
    group('casus', 'Sinds wanneer en welke melding?', [
      block('Sinds', facts.onset), block('Exacte melding', facts.error_message)
    ]);
    group('casus', 'Gevolgen voor het werk', [
      block('Impact', facts.impact), block('Urgentie', facts.urgency),
      block('Beschikbaar alternatief', facts.workaround)
    ]);
    if (scenario.security_incident_suspected) {
      group('casus', 'Direct handelen bij beveiligingsvermoeden', [
        block('Beveiligingsvermoeden', 'De leerling escaleert onmiddellijk en waarschuwt mondeling. De gewone prioriteitsmatrix mag deze overdracht niet vertragen.'),
        block('Verwachte route', escalation.when)
      ]);
    }

    group('vragen', 'Vaste stappen bij iedere intake',
      (scenario.required_shared_steps || []).map((value, i) => block(`Altijd uitvoeren ${i + 1}`, value)));
    group('vragen', 'Doorvragen bij deze hulpvraag',
      (scenario.intake_questions || []).map((value, i) => block(`Intakevraag ${i + 1}`, value)));

    group('oplossing', 'Oorzaak of grens van de diagnose', [
      block('Fictieve oorzaak / afbakening', scenario.diagnosis_fictional)
    ]);
    (scenario.checks || []).forEach((check, i) => {
      group('oplossing', `Controle ${i + 1} van ${scenario.checks.length}`, [
        block(`Stap ${i + 1} · Actie`, check.action),
        block(`Stap ${i + 1} · Verwacht resultaat`, check.result)
      ]);
    });
    group('oplossing', 'Terugkoppeling aan de bezoeker', [
      block('Voorbeeldantwoord', scenario.closing_reply)
    ]);

    group('sla', 'Wat valt binnen de afspraken?', [
      block('Dienstverlening', SCOPE_LABELS[sla.disposition] || sla.disposition),
      block('Onderbouwing', sla.reason)
    ]);
    const required = !!escalation.required_in_authored_path;
    group('sla', 'Overdragen of zelf afronden', [
      block('Route in deze casus', required
        ? `Overdragen aan ${escalation.recipient || 'de bevoegde tweede lijn'}. Het ticket blijft in behandeling.`
        : (sla.disposition === 'out_of_scope'
          ? 'Vraag registreren, de SLA-grens uitleggen en passend verwijzen. Geen interne reparatie-overdracht.'
          : 'De eerste lijn kan de uitgewerkte route afronden na de genoemde controle en bevestiging.')),
      block('Wanneer en waarom', escalation.when)
    ]);
    if (escalation.fallback_recipient) {
      group('sla', 'Als de standaardroute niet helpt', [
        block('Collega voor vervolg', escalation.fallback_recipient),
        block('Afspraak', 'Leg de uitgevoerde controles vast. Escaleer volgens de SLA, bij onvoldoende kennis of rechten eerder en uiterlijk na 15 minuten actief onderzoek bij P3/P4. Controleer of de collega de melding heeft overgenomen.')
      ]);
    }
    if (image.scope_note) group('sla', 'Aanvullende afbakening', [block('SLA-notitie', image.scope_note)]);

    group('ticket', 'Verwachte registratie', [
      block('Soort melding', ticket.kind),
      block('Categorie', ticket.category),
      block('Subcategorie', ticket.subcategory)
    ]);
    group('ticket', 'Prioriteit en status', [
      block('Prioriteit', ticket.priority),
      block('Status na deze route', ticket.completion_status),
      block('Onderbouwing en afhandeling', ticket.completion_note)
    ]);
    group('ticket', 'Het juiste apparaat registreren', [
      block('Apparaatregistratie', scenario.asset_handling),
      block('Inventarisgegevens', (scenario.asset || {}).note)
    ]);

    group('beeld', 'Wat is op het beeld vastgesteld?', [
      block('Bestand', image.filename || `${entry.slug}.png`),
      block('Apparaat', image.device_label_nl || DEVICE_LABELS[image.main_device] || image.main_device),
      block('Zekerheid apparaat', image.confidence)
    ]);
    if (image.needs_clarification) group('beeld', 'Apparaatvorm nog bevestigen', [
      block('Tijdens de intake', 'Vraag of het apparaat een laptop, tablet of 2-in-1 is. De gekozen casus blijft bruikbaar zonder een onbevestigd toetsenbord, laadpoort of exact model te veronderstellen.')
    ]);
    group('beeld', 'Visuele onderbouwing',
      (image.visual_evidence || []).map((value, i) => block(`Waarneming ${i + 1}`, value)));
    group('beeld', 'Aanvullend zichtbaar',
      image.secondary_devices && image.secondary_devices.length
        ? image.secondary_devices.map((value, i) => block(`Accessoire ${i + 1}`, value))
        : [block('Extra apparatuur', 'Geen relevant tweede apparaat vastgelegd.')]);
    group('beeld', 'Notities over de afbeelding',
      (image.quality_notes || []).map((value, i) => block(`Beeldnotitie ${i + 1}`, value)));
    group('beeld', 'Herkomst van de controle', [
      block('Bestandslabel', image.label_source || 'De naam volgt het aangeleverde bestandslabel.'),
      block('Afmetingen', image.source && image.source.width && image.source.height
        ? `${image.source.width} × ${image.source.height} pixels` : 'Niet vastgelegd'),
      block('Grenzen van het beeld', 'Een foto bewijst geen defect, eigendom, exact model, serienummer of prioriteit. Gebruik daarvoor de opgegeven fictieve casusgegevens en de intake.')
    ]);

    return pages;
  }

  function validPage(value) {
    const number = Number(value);
    return Number.isSafeInteger(number) && number > 0 ? number : 1;
  }

  function parseHash(hash, entries) {
    const catalog = Array.isArray(entries) ? entries : [];
    const first = catalog[0] ? catalog[0].slug : '';
    let parts;
    try {
      parts = String(hash || '').replace(/^#/, '').split('/').map(decodeURIComponent);
    } catch {
      return {slug: first, section: 'casus', page: 1};
    }
    if (parts.length > 3) return {slug: first, section: 'casus', page: 1};
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(parts[0] || '')) {
      return {slug: first, section: 'casus', page: 1};
    }
    let slug = parts[0];
    const found = catalog.find(entry => entry.slug === slug);
    if (catalog.length && !found) slug = first;
    const section = SECTIONS.includes(parts[1]) ? parts[1] : 'casus';
    let page = validPage(parts[2]);
    const selected = catalog.find(entry => entry.slug === slug);
    if (selected) {
      const count = buildPages(selected).filter(item => item.section === section).length;
      page = Math.min(page, Math.max(1, count));
    }
    return {slug, section, page};
  }

  function makeHash(slug, section, page) {
    if (slug && typeof slug === 'object') {
      ({slug, section, page} = slug);
    }
    const safeSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(text(slug)) ? text(slug) : '';
    const safeSection = SECTIONS.includes(section) ? section : 'casus';
    return `#${encodeURIComponent(safeSlug)}/${safeSection}/${validPage(page)}`;
  }

  return Object.freeze({normalize, filterEntries, buildPages, parseHash, makeHash});
});
