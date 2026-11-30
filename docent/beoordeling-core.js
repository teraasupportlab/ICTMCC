/* Alleen gegevensverwerking: geen browseropslag, netwerk of simulatiehandelingen. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MCCObservationCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const SCHEMA = 'ictmcc-docent-observatie';
  const VERSION = 1;
  const MAX_FILE_BYTES = 250000;
  const META = { student:80, className:40, teacher:80, date:10, scenario:140, mode:20 };
  const CONCLUSION = { strongPoint:2000, nextStep:2000, studentReflection:2000, followUpDate:10 };
  function localDate(date = new Date()) {
    return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  }
  function blank(rubric, date = new Date()) {
    return {
      schema: SCHEMA, version: VERSION, createdAt: date.toISOString(), updatedAt: date.toISOString(),
      metadata: { student:'', className:'', teacher:'', date:localDate(date), scenario:'', mode:'' },
      observations: Object.fromEntries(rubric.criteria.map(c => [c.id,{level:'',evidence:''}])),
      safety: {status:'',note:''},
      conclusion: {strongPoint:'',nextStep:'',studentReflection:'',followUpDate:''}
    };
  }
  function isRecord(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
  function string(value, label, maximum) {
    if (typeof value !== 'string' || value.length > maximum) throw new Error(`${label} ontbreekt, is te lang of heeft een onjuist formaat.`);
    return value;
  }
  function validDate(value) {
    if (!value) return true;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const d = new Date(value+'T12:00:00Z');
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0,10) === value;
  }
  function validate(input, rubric) {
    if (!isRecord(input) || input.schema !== SCHEMA || input.version !== VERSION) throw new Error('Dit is geen ondersteund ICTMCC-observatiebestand (versie 1).');
    if (!isRecord(input.metadata) || !isRecord(input.observations) || !isRecord(input.safety) || !isRecord(input.conclusion)) throw new Error('Dit observatiebestand is onvolledig.');
    const ids = rubric.criteria.map(c=>c.id);
    const keys = Object.keys(input.observations);
    if (keys.length !== ids.length || keys.some(id=>!ids.includes(id))) throw new Error('De onderdelen in dit bestand passen niet bij dit formulier.');
    const out = blank(rubric);
    out.createdAt = string(input.createdAt,'Aanmaaktijd',40);
    out.updatedAt = string(input.updatedAt,'Wijzigingstijd',40);
    if (Number.isNaN(Date.parse(out.createdAt)) || Number.isNaN(Date.parse(out.updatedAt))) throw new Error('De tijdgegevens in het bestand zijn ongeldig.');
    for (const [key,max] of Object.entries(META)) out.metadata[key] = string(input.metadata[key],key,max);
    if (!validDate(out.metadata.date)) throw new Error('De observatiedatum is ongeldig.');
    if (!['','oefen','zelfstandig'].includes(out.metadata.mode)) throw new Error('De gekozen werkmodus wordt niet herkend.');
    const levels = ['',...rubric.levelOptions.map(x=>x.id)];
    for (const id of ids) {
      const item = input.observations[id];
      if (!isRecord(item) || !levels.includes(item.level)) throw new Error('Een begeleidingsniveau wordt niet herkend.');
      out.observations[id] = {level:item.level, evidence:string(item.evidence,'Waarneming',4000)};
    }
    if (!['','nee','ja','onbekend'].includes(input.safety.status)) throw new Error('De informatie over veilig werken wordt niet herkend.');
    out.safety = {status:input.safety.status,note:string(input.safety.note,'Veilige vervolgafspraak',4000)};
    for (const [key,max] of Object.entries(CONCLUSION)) out.conclusion[key] = string(input.conclusion[key],key,max);
    if (!validDate(out.conclusion.followUpDate)) throw new Error('Het vervolgmoment is ongeldig.');
    return out;
  }
  function parse(text, rubric) {
    if (typeof text !== 'string' || text.length > MAX_FILE_BYTES) throw new Error('Dit bestand is te groot. Open een eerder bewaard ICTMCC-observatiebestand.');
    let input;
    try { input = JSON.parse(text.replace(/^\uFEFF/,'')); } catch { throw new Error('Dit bestand bevat geen leesbare JSON-gegevens.'); }
    return validate(input,rubric);
  }
  function serialize(state, rubric) { return JSON.stringify(validate(state,rubric),null,2)+'\n'; }
  function hasContent(state) {
    return ['student','className','teacher','scenario','mode'].some(key=>state.metadata[key].trim()) ||
      Object.values(state.observations).some(x=>x.level || x.evidence.trim()) ||
      !!state.safety.status || !!state.safety.note.trim() || Object.values(state.conclusion).some(x=>x.trim());
  }
  function completion(state, rubric) {
    const chosen = rubric.criteria.filter(c=>state.observations[c.id].level).length;
    const missingEvidence = rubric.criteria.filter(c=>{const x=state.observations[c.id];return x.level && x.level!=='niet' && !x.evidence.trim();}).map(c=>c.label);
    return {chosen,total:rubric.criteria.length,missingEvidence,missingIdentity:!state.metadata.student.trim()||!state.metadata.teacher.trim()||!state.metadata.date,safetyNeedsNote:state.safety.status==='ja'&&!state.safety.note.trim()};
  }
  function filename(state) {
    const who = (state.metadata.student || 'leerling').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9_-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60) || 'leerling';
    const date = state.metadata.date || localDate();
    return `ICTMCC-observatie-${date}-${who}`;
  }
  function levelLabel(id, rubric) { return rubric.levelOptions.find(x=>x.id===id)?.label || rubric.unselectedLabel; }
  function toText(state, rubric) {
    const s=validate(state,rubric), lines=['ICTMCC · Formatieve observatie','Geen berekend cijfer of automatische uitslag',''];
    for (const field of rubric.metadataFields) {
      const value=field.type==='select'?(field.options.find(o=>o.id===s.metadata[field.id])?.label||'Niet ingevuld'):s.metadata[field.id];
      lines.push(`${field.label}: ${value||'Niet ingevuld'}`);
    }
    for (const c of rubric.criteria) {
      const x=s.observations[c.id];
      lines.push('',c.label,`Begeleiding: ${levelLabel(x.level,rubric)}`);
      if (x.level) lines.push(c.levels[x.level]);
      lines.push('Waarneming en gegeven hulp:',x.evidence||'Geen waarneming genoteerd.');
    }
    lines.push('','Veilige uitvoering',rubric.safetyIntervention.options.find(o=>o.id===s.safety.status)?.label||'Nog niet ingevuld',s.safety.note||'Geen aanvullende notitie.');
    for (const field of rubric.conclusion.fields) lines.push('',field.label,s.conclusion[field.id]||'Niet ingevuld');
    return lines.join('\n')+'\n';
  }
  return {SCHEMA,VERSION,MAX_FILE_BYTES,blank,localDate,validate,parse,serialize,hasContent,completion,filename,levelLabel,toText};
});
