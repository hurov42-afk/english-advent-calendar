import { createAccess } from '../core/access.js';
import { createTrustedClock } from '../core/time.js';
import { createStore } from '../core/store.js';
import { DAY_COUNT } from '../content/index.js';
import { createMusic } from '../audio/music.js';
import { createCabinet } from './envelopes.js';
import { createReader } from './opening.js';
import { createModal, createNotices, createSheets } from './overlays.js';
import { countdown, dateLabel, envelopeStates, hasNewDelivery, statusLine, todaysLetter } from './post.js';
import { createScenery } from './scenery.js';
import { POST } from './strings.js';

const byId = id => document.getElementById(id);

export function createShell(config) {
  const store = createStore({ studentId: config.id, year: config.year });
  const clock = createTrustedClock();
  const access = createAccess({ clock, store, onChange: accessChanged });
  const music = createMusic();
  const page = byId('page'), dialog = byId('overlay');
  const todayButton = byId('today'), soundButton = byId('sound');
  const arrived = byId('arrived'), remaining = byId('countdown'), delivery = byId('delivery-copy');
  const notices = createNotices(byId('toast'), byId('banner'), () => access.retry());
  const cabinet = createCabinet(byId('shelves'), number => reader.open(number));
  const scene = createScenery(byId('tree'), byId('snow'), (number, point) => reader.open(number, point),
    () => store.getSetting('lite'));
  const modal = createModal(dialog, page, byId('toast'), value => scene.pause(value));
  const teacher = config.teacher ?? POST.teacher;
  let today, lastSettledUnlock = null;
  let completedFinal = store.get().days[DAY_COUNT]?.completedAt != null;
  let finales = 0;

  function finish() {
    // Opening and finishing the final letter can happen in the same visit.
    const count = finales;
    finales = 0;
    if (count) scene.celebrate();
    if (count > 1) setTimeout(() => scene.celebrate(), 650);
  }

  const reader = createReader({ modal, dialog, config, store, access, cabinet, sound: music,
    locked(number) {
      const button = cabinet.button(number);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        button.animate([{ translate: '0' }, { translate: '-3px' }, { translate: '3px' }, { translate: '0' }], 300);
      }
      notices.toast(POST.locked(dateLabel(number)));
    },
    onOpen(number) {
      if (number === DAY_COUNT) finales++;
    },
    onReturn: finish,
  });

  function startSound() {
    const failed = () => {
      music.stop();
      store.setSetting('music', false);
      notices.toast(POST.audioFailed);
    };
    if (!createMusic.supported) { failed(); return; }
    void music.start().catch(failed);
  }
  function toggleSound() {
    const enabled = !store.getSetting('music');
    store.setSetting('music', enabled);
    if (enabled) startSound();
    else music.stop();
  }
  if (store.getSetting('music')) {
    document.addEventListener('click', event => {
      if (store.getSetting('music') && !event.target.closest('[data-sound]')) startSound();
    }, { once: true, capture: true });
  }

  const sheets = createSheets({ modal, config, store, toggleSound, reset() {
    const { lastConfirmedDay, lastConfirmedAt, settings } = store.get();
    store.reset();
    store.setLastConfirmedDay(lastConfirmedDay, lastConfirmedAt);
    for (const [name, value] of Object.entries(settings)) store.setSetting(name, value);
  } });

  function updateCountdown() {
    const state = access.getState();
    const time = countdown(clock.now(), state.nextUnlockAt);
    const next = time ? POST.next(time) : '';
    remaining.textContent = next ? ' · ' + next : '';
    delivery.textContent = today ? POST.today(today) : next;
    delivery.parentElement.hidden = !delivery.textContent;
  }

  function refresh(progress = store.get()) {
    const state = access.getState();
    const states = envelopeStates(state.unlockedDay, progress.days);
    today = todaysLetter(states);
    cabinet.update(states, today);
    scene.setStates(states);
    scene.preferenceChanged();
    const final = states[DAY_COUNT - 1].state;
    if (!completedFinal && final === 'completed' && reader.current() === DAY_COUNT) finales++;
    completedFinal = final === 'completed';
    byId('closing').hidden = final !== 'started' && final !== 'completed';
    byId('storage-note').textContent = store.persistent ? POST.storage : POST.memory;
    arrived.textContent = statusLine(state, states);
    byId('checking').textContent = state.status === 'checking' ? POST.checking : '';
    notices.status(state.status);
    soundButton.setAttribute('aria-pressed', progress.settings.music);
    dialog.querySelector('[data-sound]')?.setAttribute('aria-checked', progress.settings.music);
    todayButton.hidden = today === null;
    updateCountdown();
    reader.reflectAccess();
  }

  function accessChanged(state) {
    refresh();
    if (hasNewDelivery(lastSettledUnlock, state)) {
      notices.toast(POST.delivery);
      const newest = cabinet.button(state.unlockedDay);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        newest.animate([{ opacity: .4, translate: '0 -8px' }, { opacity: 1, translate: '0' }],
          document.documentElement.dataset.mode === 'lite' ? 180 : 650);
      }
    }
    if (state.status !== 'checking') lastSettledUnlock = state.unlockedDay;
  }

  byId('student-name').textContent = config.name;
  document.title = byId('student-name').parentElement.textContent;
  byId('signature').textContent = POST.signed(teacher);
  byId('edition').textContent = POST.edition(teacher, config.year);
  byId('closing').textContent = POST.closing;
  byId('settings').onclick = sheets.settings;
  soundButton.onclick = toggleSound;
  todayButton.onclick = () => {
    if (!today) return;
    const rect = todayButton.getBoundingClientRect();
    void reader.open(today, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };
  store.subscribe(refresh);
  page.hidden = false;
  const sceneryReady = scene.mount();
  refresh();
  const initialLetter = store.introSeen() ? reader.restore() : sheets.welcome();
  setInterval(updateCountdown, 15000);
  return {
    ready: Promise.all([access.start(), sceneryReady, initialLetter]).then(() => {}),
    openDay: reader.open,
    closeDay: reader.close,
    state() {
      const { status, unlockedDay } = access.getState();
      return { status, unlockedDay, studentId: config.id, mode: document.documentElement.dataset.mode, openDay: reader.current() };
    },
  };
}
