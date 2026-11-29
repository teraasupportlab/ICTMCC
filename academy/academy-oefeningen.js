/* Oefeningen blijven in de Academy. Er worden geen tickets of berichten verzonden. */
(() => {
  'use strict';
  const drafts = new Map();

  function validateChoices(fields, values) {
    const missing = [], wrong = [];
    fields.forEach((field, i) => {
      if (!values[i]) missing.push(field.label);
      else if (values[i] !== field.correct) wrong.push(field.label);
    });
    return { ok: missing.length === 0 && wrong.length === 0, missing, wrong };
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function render({ container, config, key, onProgress }) {
    const state = drafts.get(key) || { values: [], text: '', modelShown: false, complete: false };
    drafts.set(key, state);
    const section = el('section', 'academy23-exercise');
    const notice = el('p', 'academy23-exercise-notice');
    notice.setAttribute('role', 'status');
    notice.setAttribute('aria-live', 'polite');
    notice.hidden = true;

    if (config.type === 'fields') {
      const form = el('form', 'academy23-fields');
      const controls = config.fields.map((field, i) => {
        const row = el('label', 'academy23-field');
        row.append(el('span', '', field.label));
        const select = el('select');
        select.setAttribute('aria-label', field.label);
        const values = [...new Set([field.correct, ...field.alternatives])].sort((a, b) => a.localeCompare(b, 'nl'));
        for (const value of ['', ...values]) {
          const option = el('option', '', value || 'Maak een keuze');
          option.value = value;
          select.append(option);
        }
        select.value = state.values[i] || '';
        select.onchange = () => {
          state.values[i] = select.value;
          state.complete = false;
          select.removeAttribute('aria-invalid');
          notice.hidden = true;
          onProgress(false);
        };
        row.append(select);
        form.append(row);
        return select;
      });
      const check = el('button', 'academy23-check', 'Controleer mijn keuzes');
      check.type = 'submit';
      form.append(check);
      form.onsubmit = event => {
        event.preventDefault();
        const values = controls.map(input => input.value);
        state.values = values;
        const result = validateChoices(config.fields, values);
        controls.forEach((input, i) => input.setAttribute('aria-invalid', String(!values[i] || values[i] !== config.fields[i].correct)));
        notice.hidden = false;
        notice.dataset.result = result.ok ? 'complete' : 'review';
        if (result.ok) notice.textContent = config.feedback || 'Je keuzes passen bij de casus. Je kunt verder.';
        else if (result.missing.length) notice.textContent = 'Maak nog een keuze bij: ' + result.missing.join(', ') + '.';
        else notice.textContent = 'Bekijk de casus opnieuw. Controleer: ' + result.wrong.join(', ') + '.';
        state.complete = result.ok;
        onProgress(result.ok);
      };
      section.append(form, notice);
      if (state.complete) {
        notice.hidden = false;
        notice.dataset.result = 'complete';
        notice.textContent = config.feedback || 'Je keuzes passen bij de casus. Je kunt verder.';
      }
    } else if (config.type === 'write') {
      const grid = el('div', 'academy23-writing-grid');
      const own = el('div', 'academy23-own-answer');
      const label = el('label', 'academy23-write-label', config.label);
      const input = el('textarea');
      const inputId = 'academy23-answer-' + key.replace(/[^a-z0-9-]/gi, '-');
      label.htmlFor = inputId;
      input.id = inputId;
      input.rows = 4;
      input.placeholder = config.placeholder || 'Schrijf hier jouw antwoord.';
      input.value = state.text;
      input.setAttribute('spellcheck', 'true');
      const compare = el('button', 'academy23-check');
      compare.type = 'button';
      const example = el('aside', 'academy23-model');
      example.setAttribute('aria-live', 'polite');
      const updateExample = () => {
        example.replaceChildren();
        if (state.modelShown) {
          example.append(el('h3', '', 'Voorbeeld om mee te vergelijken'));
          const text = el('p', 'academy23-model-text', config.model);
          example.append(text);
          example.append(el('small', '', 'Jouw formulering mag anders zijn. Beoordeel zelf of de informatie klopt en volledig is.'));
        } else {
          example.append(el('h3', '', 'Let bij het schrijven op'));
          const list = el('ul');
          for (const item of config.checklist || []) list.append(el('li', '', item));
          example.append(list);
          example.append(el('small', '', 'Schrijf eerst zelf. Daarna kun je het voorbeeld bekijken.'));
        }
        compare.textContent = state.complete ? 'Vergelijking afgerond' : state.modelShown ? 'Ik heb mijn antwoord vergeleken' : 'Bekijk het voorbeeld';
        compare.disabled = state.complete;
      };
      input.oninput = () => {
        state.text = input.value;
        state.complete = false;
        notice.hidden = true;
        onProgress(false);
        updateExample();
      };
      compare.onclick = () => {
        if (!input.value.trim()) {
          notice.hidden = false;
          notice.dataset.result = 'review';
          notice.textContent = 'Schrijf eerst jouw eigen antwoord.';
          input.focus();
          return;
        }
        state.text = input.value;
        if (!state.modelShown) {
          state.modelShown = true;
          notice.hidden = true;
          updateExample();
        } else {
          state.complete = true;
          notice.hidden = true;
          updateExample();
          onProgress(true);
        }
      };
      own.append(label, input, compare);
      grid.append(own, example);
      section.append(grid, notice);
      updateExample();
    }
    container.append(section);
    onProgress(state.complete);
  }

  window.AcademyExercises = { render, validateChoices };

  document.getElementById('content').addEventListener('click', event => {
    const trigger = event.target.closest('[data-academy23-zoom]');
    if (!trigger) return;
    const crop = trigger.querySelector('svg').cloneNode(true);
    const dialog = el('dialog', 'academy23-zoom-dialog');
    dialog.setAttribute('aria-label', trigger.getAttribute('aria-label').replace('Vergroot: ', ''));
    const close = el('button', '', 'Sluiten ×');
    close.type = 'button';
    close.onclick = () => dialog.close();
    dialog.append(close, crop);
    document.body.append(dialog);
    dialog.addEventListener('close', () => {
      dialog.remove();
      if (trigger.isConnected) trigger.focus();
    }, { once: true });
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.showModal();
  });
})();
