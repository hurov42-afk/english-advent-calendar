import { action, bilingual as bi, button, el, live, renderInline, uiLabel } from './markup.js';
import { STRINGS as S } from './strings.js';

function shuffle(length, seed) {
  const indices = Array.from({ length }, (_, i) => i);
  for (let end = length - 1; end > 0; end--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const other = Math.floor(seed / 2 ** 32 * (end + 1));
    [indices[end], indices[other]] = [indices[other], indices[end]];
  }
  if (length > 1 && indices.every((n, i) => n === i)) indices.push(indices.shift());
  return indices;
}

export function match(block, root, ctx) {
  const left = el('div');
  const right = el('div');
  const columns = el('div', left, right);
  columns.className = 'pairs';
  const feedback = live();
  let selected = null;
  let count = 0;
  const leftButtons = [];
  const rightButtons = [];
  function select(index) {
    selected = index;
    leftButtons.forEach((node, i) => node.setAttribute('aria-pressed', i === selected));
    rightButtons.forEach(node => { node.disabled = selected === null || node.dataset.state === 'locked'; });
  }
  function lock(i) {
    for (const node of [leftButtons[i], rightButtons[i]]) {
      node.prepend(el('b', (i + 1) + ' · '));
      node.dataset.state = 'locked';
      node.disabled = true;
    }
    count++;
  }
  function reset() {
    ctx.save({ done: false });
    leftButtons.forEach((node, i) => {
      for (const control of [node, rightButtons[i]]) {
        control.firstChild.remove();
        delete control.dataset.state;
        control.disabled = false;
      }
    });
    count = 0;
    delete root.dataset.state;
    select(null);
    feedback.replaceChildren();
    leftButtons[0].focus();
  }
  function complete() {
    root.dataset.state = 'done';
    feedback.replaceChildren(uiLabel(S.matched), action(S.reset, reset, 'reset'));
  }
  function pair(i) {
    if (selected !== i) {
      for (const node of [leftButtons[selected], rightButtons[i]]) {
        node.dataset.state = 'miss';
        setTimeout(() => {
          if (node.dataset.state === 'miss') delete node.dataset.state;
        }, 350);
      }
      feedback.replaceChildren(uiLabel(S.miss));
      ctx.chime('retry');
    } else {
      lock(i);
      feedback.replaceChildren(uiLabel(S.correct));
      ctx.chime('correct');
      if (count === block.pairs.length) {
        ctx.save({ done: true });
        complete();
      }
    }
    select(null);
  }
  block.pairs.forEach((entry, i) => {
    const a = button(renderInline(entry.left), () => select(i));
    const b = button(renderInline(entry.right), () => pair(i));
    a.dataset.item = i;
    b.dataset.option = i;
    leftButtons.push(a);
    rightButtons.push(b);
    left.append(a);
  });
  for (const i of shuffle(block.pairs.length, ctx.number)) right.append(rightButtons[i]);
  if (ctx.answer()?.done) {
    block.pairs.forEach((_, i) => lock(i));
    complete();
  }
  select(null);
  root.append(el('p', uiLabel(S.pairHint)), columns, feedback);
}

export function order(block, root, ctx) {
  const bank = el('div');
  const sequence = el('ol');
  const feedback = live();
  const shuffled = shuffle(block.lines.length, ctx.number);
  const solved = block.lines.map((_, i) => i);
  let done = Boolean(ctx.answer()?.done);
  let placed = done ? [...solved] : [];
  let tries = 0;
  const rows = block.lines.map((line, i) => {
    const control = button(renderInline((line.who ? line.who + ': ' : '') + line.en), () => {
      const position = placed.indexOf(i);
      if (position < 0) placed.push(i);
      else placed.splice(position, 1);
      feedback.replaceChildren();
      draw();
      control.focus();
    });
    control.dataset.option = i;
    const row = bi(line, control);
    row.dataset.item = i;
    return row;
  });
  const check = action(S.check, () => {
    if (placed.length === solved.length && placed.every((n, i) => n === i)) finish();
    else {
      tries++;
      placed.forEach((n, i) => { rows[n].dataset.state = n === i ? 'correct' : 'miss'; });
      feedback.replaceChildren(uiLabel(S.miss));
      ctx.chime('retry');
      show.hidden = tries < 2;
    }
  }, 'check');
  const show = action(S.show, finish, 'show');
  function finish() {
    placed = [...solved];
    done = true;
    ctx.save({ done: true });
    ctx.chime('correct');
    draw();
  }
  function draw() {
    bank.replaceChildren();
    sequence.replaceChildren();
    for (const i of shuffled) {
      delete rows[i].dataset.state;
      const control = rows[i].querySelector('button');
      control.disabled = done;
      control.setAttribute('aria-pressed', placed.includes(i));
      if (done) rows[i].dataset.state = 'correct';
      if (!placed.includes(i)) bank.append(el('div', rows[i]));
    }
    for (const i of placed) sequence.append(el('li', rows[i]));
    check.hidden = done;
    show.hidden = done || tries < 2;
    if (done) {
      root.dataset.state = 'done';
      feedback.replaceChildren(uiLabel(S.ordered));
    }
  }
  root.append(el('p', uiLabel(S.orderHint)), bank, el('h3', uiLabel(S.sequence)), sequence, check, show, feedback);
  draw();
}
