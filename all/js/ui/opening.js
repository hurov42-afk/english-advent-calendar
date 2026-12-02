import { loadDay, DAY_COUNT } from '../content/index.js';
import { renderDay } from './dayView.js';
import { envelopeArt } from './envelopes.js';
import { button, el } from './markup.js';
import { POST } from './strings.js';

const historyKey = 'adventLetter';
const reduced = () => document.documentElement.dataset.mode === 'lite' ||
  matchMedia('(prefers-reduced-motion: reduce)').matches;

function animate(node, frames, duration, delay = 0) {
  return node.animate(frames, { duration, delay, fill: 'backwards', easing: 'cubic-bezier(.2,.8,.2,1)' })
    .finished.catch(() => {});
}

function goldDust() {
  const dust = el('span');
  dust.className = 'gold-dust';
  for (let i = 0; i < 9; i++) {
    const fleck = el('i');
    fleck.style.setProperty('--angle', (40 * i + 12) + 'deg');
    fleck.style.setProperty('--reach', (42 + (i % 3) * 18) + 'px');
    dust.append(fleck);
  }
  return dust;
}

async function unfold(dialog, paper, day, entry, point, short, chime) {
  if (reduced()) {
    chime();
    await animate(paper, [{ opacity: 0 }, { opacity: 1 }], 140);
    return;
  }
  const stage = el('div');
  stage.className = 'flight-stage';
  stage.setAttribute('aria-hidden', 'true');
  const packet = el('div');
  packet.className = short ? 'flying-envelope reopen' : 'flying-envelope unseal';
  packet.innerHTML = envelopeArt(day, entry);
  packet.append(goldDust());
  stage.append(packet);
  dialog.append(stage);
  const bounds = packet.getBoundingClientRect();
  const dx = point.x - bounds.left - bounds.width / 2;
  const dy = point.y - bounds.top - bounds.height / 2;
  const flight = short ? 500 : 1400;
  chime();
  await Promise.all([
    animate(packet, [
      { transform: short ? 'scale(.94)' : `translate(${dx}px,${dy}px) scale(.38) rotate(-5deg)`, opacity: short ? 0 : .8 },
      { transform: 'none', opacity: 1, offset: short ? .12 : .29 },
      { transform: 'none', opacity: 1, offset: .70 },
      { transform: 'translateY(16px) scale(.97)', opacity: 0 },
    ], flight),
    animate(paper, [{ opacity: 0, transform: 'perspective(950px) rotateX(12deg) translateY(8svh) scale(.76)' },
      { opacity: 1, transform: 'none' }], short ? 220 : 360, short ? 280 : 1040),
  ]);
  stage.remove();
}

export function createReader({ modal, dialog, config, store, access, sound, cabinet, locked, onOpen, onReturn }) {
  let day = null, generation = 0, closing, resolveBack, paper, closeButton;
  const teacher = config.teacher ?? POST.teacher;

  function reflectAccess() {
    const next = paper?.querySelector('[data-action="next"]');
    if (next) next.disabled = day >= access.getState().unlockedDay;
  }

  async function read(container, number, token) {
    const message = el('p', POST.loading);
    message.setAttribute('role', 'status');
    container.replaceChildren(message);
    try {
      const content = await loadDay(number);
      if (token !== generation) return;
      container.replaceChildren(renderDay({ day: content, config, store, sound,
        unlockedDay: access.getState().unlockedDay, onNavigate: open, onClose: close }));
    } catch {
      if (token !== generation) return;
      message.textContent = POST.failed;
      const retry = button(POST.tryAgain, () => {
        closeButton.focus();
        void read(container, number, token);
      });
      container.replaceChildren(message, retry);
    }
  }

  async function open(number, point, fromHistory = false) {
    if (!Number.isInteger(number) || number < 1 || number > DAY_COUNT) return;
    if (number > access.getState().unlockedDay) { locked(number); return; }
    if (closing) await closing;
    if (day === number) return;
    const token = ++generation;
    const switching = day !== null;
    const origin = cabinet.button(number);
    if (!point) {
      const box = origin.getBoundingClientRect();
      point = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    }
    const entry = { state: store.dayStatus(number, access.getState().unlockedDay) };
    day = number;
    store.markOpened(number);
    onOpen(number);
    if (!fromHistory) {
      const state = { ...history.state, [historyKey]: { student: config.id, day } };
      if (switching || history.state?.[historyKey]?.student === config.id) history.replaceState(state, '');
      else history.pushState(state, '');
    }
    const body = el('div');
    closeButton = button('×', close);
    closeButton.className = 'round sticky-close';
    closeButton.setAttribute('aria-label', POST.closeLetter);
    const greeting = el('p', POST.dear(config.name));
    greeting.className = 'hand greeting';
    const signature = el('p', POST.signed(teacher));
    signature.className = 'hand letter-signature';
    paper = el('div', closeButton, greeting, body, signature);
    paper.className = 'reading-paper';
    const scroller = el('div', paper);
    scroller.className = 'reading-scroll';
    modal.show('letter-dialog', POST.day(number), scroller, close, closeButton, origin);
    const loaded = read(body, number, token);
    if (!switching) {
      await unfold(dialog, paper, number, entry, point, entry.state !== 'available', () => sound.chime('open'));
    }
    await loaded;
  }

  async function fold() {
    const origin = cabinet.button(day);
    generation++;
    const focused = document.activeElement;
    if (focused instanceof HTMLTextAreaElement) focused.blur();
    await animate(paper, [{ opacity: 1 }, { opacity: 0, transform: reduced() ? 'none' : 'translateY(14px) scale(.97)' }], 150);
    day = null;
    paper = null;
    modal.close(origin);
    onReturn();
  }

  function close(fromHistory = false) {
    if (closing || day === null) return closing ?? Promise.resolve();
    let back = Promise.resolve();
    if (fromHistory !== true && history.state?.[historyKey]?.student === config.id) {
      back = new Promise(resolve => { resolveBack = resolve; });
      history.back();
    }
    closing = Promise.all([back, fold()]).finally(() => { closing = null; });
    return closing;
  }

  window.addEventListener('popstate', event => {
    resolveBack?.();
    resolveBack = null;
    const entry = event.state?.[historyKey];
    if (entry?.student === config.id) void open(entry.day, undefined, true);
    else void close(true);
  });
  function restore() {
    // A reload retains the same history entry and its cached unlock boundary.
    const entry = history.state?.[historyKey];
    if (entry?.student === config.id && entry.day <= access.getState().unlockedDay) {
      return open(entry.day, undefined, true);
    }
  }
  return { open, close, reflectAccess, restore, current: () => day };
}
