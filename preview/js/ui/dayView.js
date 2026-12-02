import { action, bilingual as bi, button, el, uiLabel } from './markup.js';
import { RENDERERS } from './blocks.js';
import { STRINGS as S } from './strings.js';

const interactive = new Set(['choice', 'gap', 'match', 'order', 'write', 'reveal']);

export function arrangeBlocks(blocks) {
  const flow = [];
  const notes = {};
  blocks.forEach((block, index) => {
    const entry = { block, id: block.id ?? block.type + '-' + index };
    if (block.type === 'note' && ['easy', 'deeper'].includes(block.kind)) {
      notes[block.kind === 'easy' ? 'simpler' : 'deeper'] = entry;
    } else {
      flow.push(entry);
    }
  });
  if (notes.simpler || notes.deeper) {
    const first = flow.findIndex(({ block }) => interactive.has(block.type));
    flow.splice(first < 0 ? flow.length : first, 0, { notes });
  }
  return flow;
}

const iconPaths = {
  simpler: 'M4 6h16M4 12h11M4 18h6',
  deeper: 'M4 6h7M4 12h12M4 18h16',
  pencil: 'm4 16 12-12 4 4L8 20l-5 1zM14 6l4 4',
};

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(svg.namespaceURI, 'path');
  path.setAttribute('d', iconPaths[name]);
  svg.append(path);
  return svg;
}

export function renderDay({ day, store, config, unlockedDay, sound, onNavigate, onClose, onChange }) {
  const number = day.day;
  const root = el('article');
  root.className = 'day';
  root.lang = 'en';
  const changed = () => onChange?.();
  const chime = kind => sound?.chime(kind);
  const translationControls = [];
  function contentBlock(node) {
    const control = button(el('span', S.ua.en), () => setOpen(node.dataset.ua !== 'on'), 'ua');
    function setOpen(open) {
      node.dataset.ua = open ? 'on' : 'off';
      control.setAttribute('aria-pressed', open);
      control.setAttribute('aria-label', open ? S.hideTranslation.en : S.showTranslation.en);
    }
    translationControls.push(setOpen);
    node.prepend(control);
    return node;
  }
  const all = action(S.all, () => {
    const enabled = !store.getSetting('uk');
    store.setSetting('uk', enabled);
    translations(enabled);
    changed();
  }, 'ua-all');
  function translations(enabled) {
    root.classList.toggle('all-uk', enabled);
    all.setAttribute('aria-checked', enabled);
    for (const setOpen of translationControls) setOpen(enabled);
  }
  all.setAttribute('role', 'switch');
  const metadata = Object.fromEntries(Object.entries(S.day).map(([lang, frame]) =>
    [lang, frame.replace('{n}', number).replace('{m}', day.minutes)]));
  root.append(contentBlock(el('header', uiLabel(metadata), el('small', uiLabel(S[day.format])),
    el('h1', bi(day.title)), el('p', bi(day.teaser)), all)));

  let started = store.get().days[number]?.startedAt != null;
  function start() {
    if (started) return;
    started = true;
    store.markStarted(number);
    changed();
  }
  function levels(notes) {
    const buttons = el('div');
    buttons.className = 'level-buttons';
    const section = el('section', buttons);
    section.dataset.block = 'levels';
    for (const key of ['simpler', 'deeper']) {
      if (!notes[key]) continue;
      const { block, id } = notes[key];
      const panel = el('div');
      panel.dataset.level = key;
      panel.dataset.block = 'note';
      panel.dataset.blockId = id;
      panel.id = 'day-' + number + '-' + key;
      panel.hidden = true;
      if (block.title) panel.append(el('h3', bi(block.title)));
      panel.append(bi(block.body, undefined, true));
      const label = el('span', S[key].en, el('small', S[key + 'Hint'].en));
      const control = button(label, () => {
        start();
        panel.hidden = !panel.hidden;
        control.setAttribute('aria-expanded', !panel.hidden);
      }, key);
      control.prepend(icon(key));
      control.setAttribute('aria-controls', panel.id);
      control.setAttribute('aria-expanded', false);
      buttons.append(control);
      section.append(contentBlock(panel));
    }
    return section;
  }
  for (const { block, id, notes } of arrangeBlocks(day.blocks)) {
    if (notes) {
      root.append(levels(notes));
      continue;
    }
    const section = el('section');
    section.dataset.block = block.type;
    section.dataset.blockId = id;
    section.addEventListener('click', event => {
      if (event.target.closest('button, summary, textarea')) start();
    }, true);
    section.addEventListener('input', start, true);
    if (interactive.has(block.type)) {
      section.className = 'exercise';
      const label = block.type === 'reveal' ? S.tapToReveal : S.yourTurn;
      const row = el('div', icon('pencil'), uiLabel(label));
      row.className = 'exercise-label';
      section.append(row);
    }
    if (block.prompt) section.append(el('h2', bi(block.prompt)));
    RENDERERS[block.type](block, section, {
      number, config, store, chime,
      answer: () => store.getAnswer(number, block.id),
      save(value) {
        store.setAnswer(number, block.id, value);
        changed();
      },
    });
    root.append(contentBlock(section));
  }

  const done = action(S.done, () => {
    const finished = done.getAttribute('aria-pressed') !== 'true';
    store.markCompleted(number, finished);
    done.setAttribute('aria-pressed', finished);
    if (finished) chime('done');
    changed();
  }, 'done');
  done.setAttribute('aria-pressed', store.get().days[number]?.completedAt != null);
  const nav = el('nav');
  for (const [key, target] of [['prev', number - 1], ['next', number + 1]]) {
    const group = action(S[key], () => onNavigate?.(target), key);
    group.disabled = target < 1 || target > Math.min(24, unlockedDay);
    nav.append(group);
  }
  nav.append(action(S.close, () => onClose?.(), 'close'));
  root.append(el('footer', contentBlock(el('aside', el('h2', uiLabel(S.keep)), bi(day.takeaway))), done, nav));
  translations(store.getSetting('uk'));
  return root;
}
