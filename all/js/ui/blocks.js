import { bilingual as bi, button, el, live, renderInline, uiLabel } from './markup.js';
import { STRINGS as S } from './strings.js';
import { match, order } from './sequence.js';

function item(index, ...children) {
  const node = el('div', ...children);
  node.dataset.item = index;
  return node;
}

function examples(block, root) {
  block.items.forEach((example, i) => {
    const card = item(i, bi(example));
    if (example.note) card.append(el('aside', bi(example.note)));
    root.append(card);
  });
}

function dialogue(block, root) {
  if (block.setting) root.append(bi(block.setting));
  block.lines.forEach((line, i) => root.append(item(i, el('strong', line.who), bi(line))));
}

function compare(block, root) {
  block.items.forEach((entry, i) => root.append(item(i,
    el('h3', renderInline(entry.term)), bi(entry.gist), el('p', bi(entry.example)))));
}

function note(block, root) {
  const body = el('aside', el('strong', uiLabel(S[block.kind])));
  if (block.title) body.append(el('h3', bi(block.title)));
  body.append(bi(block.body, undefined, true));
  root.append(body);
}

function reveal(block, root) {
  block.items.forEach((entry, i) => {
    const card = el('details', el('summary', renderInline(entry.front)), bi(entry.back));
    card.dataset.item = i;
    root.append(card);
  });
}

function questions(block, root, ctx) {
  const gap = block.type === 'gap';
  block.items.forEach((q, i) => {
    const row = item(i);
    const sentence = el('span');
    if (gap) row.append(bi(q, sentence));
    else if (q.context) row.append(bi(q.context));
    const feedback = live();
    function display(selected) {
      const pick = q.options[selected];
      if (gap) sentence.replaceChildren(renderInline(q.text.replace('___', () => pick ?? '___')));
      controls.forEach((control, j) => {
        control.setAttribute('aria-pressed', selected === j);
        delete control.dataset.state;
      });
      if (pick === undefined) return;
      const correct = gap ? pick === q.answer : pick.correct;
      const state = correct ? 'correct' : 'miss';
      controls[selected].dataset.state = state;
      feedback.replaceChildren(uiLabel(S[state]), el('div', bi(gap ? q.feedback : pick.feedback)));
    }
    const controls = q.options.map((option, j) => {
      const control = button(renderInline(gap ? option : option.text), () => {
        const picks = [...(ctx.answer()?.picks ?? [])];
        picks[i] = gap ? option : j;
        ctx.save({ picks });
        display(j);
        ctx.chime(control.dataset.state === 'correct' ? 'correct' : 'retry');
      });
      control.dataset.option = j;
      return control;
    });
    const saved = ctx.answer()?.picks?.[i];
    display(gap ? q.options.indexOf(saved) : saved);
    row.append(...controls, feedback);
    root.append(row);
  });
}

function write(block, root, ctx) {
  const field = el('textarea');
  field.setAttribute('aria-label', block.prompt.en);
  field.value = ctx.answer()?.text ?? '';
  if (block.placeholder) {
    field.placeholder = block.placeholder.en;
    root.append(bi(block.placeholder));
  }
  const status = live();
  let timer;
  let dirty = false;
  function flush() {
    clearTimeout(timer);
    if (!dirty) return;
    dirty = false;
    ctx.save({ text: field.value });
    if (ctx.store.persistent) status.replaceChildren(uiLabel(S.saved));
  }
  function edit() {
    dirty = true;
    status.replaceChildren();
    clearTimeout(timer);
    timer = setTimeout(flush, 400);
  }
  field.addEventListener('input', edit);
  field.addEventListener('blur', flush);
  root.append(field);
  for (const starter of block.starters ?? []) {
    root.append(button(renderInline(starter), () => {
      field.setRangeText(starter, field.selectionStart, field.selectionEnd, 'end');
      field.focus();
      edit();
    }));
  }
  root.append(status);
}

function personal(block, root, ctx) {
  root.append(bi(ctx.config.final, undefined, true));
  if (ctx.config.teacher) root.append(el('p', '— ' + ctx.config.teacher));
}

export const RENDERERS = {
  text: (block, root) => root.append(bi(block.body, undefined, true)),
  examples, dialogue, compare, note, reveal, choice: questions, gap: questions,
  match, order, write, personal,
};
