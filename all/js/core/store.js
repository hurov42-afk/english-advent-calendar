import { CALENDAR_YEAR } from './kyiv.js';

function initialState() {
  return { v: 1, lastConfirmedDay: 0, lastConfirmedAt: null, introSeen: false,
    settings: { music: false, sfx: true, uk: false, lite: null }, days: {} };
}

const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const timestamp = value => value === null || Number.isFinite(value);
const validDay = day => Number.isInteger(day) && day >= 1 && day <= 24;

function decode(raw) {
  const state = JSON.parse(raw);
  if (!record(state) || state.v !== 1 ||
      !(state.lastConfirmedDay === 0 || validDay(state.lastConfirmedDay)) ||
      !timestamp(state.lastConfirmedAt) || typeof state.introSeen !== 'boolean' ||
      !record(state.settings) || !['music', 'sfx', 'uk'].every(k => typeof state.settings[k] === 'boolean') ||
      !(state.settings.lite === null || typeof state.settings.lite === 'boolean') || !record(state.days)) {
    throw new Error('Invalid progress');
  }
  for (const [key, day] of Object.entries(state.days)) {
    if (!validDay(Number(key)) || !record(day) || !record(day.answers) || typeof day.review !== 'boolean' ||
        ![day.openedAt, day.startedAt, day.completedAt].every(timestamp)) throw new Error('Invalid day progress');
  }
  return state;
}

export function createStore({ studentId, year = CALENDAR_YEAR, storage }) {
  const key = 'advent:' + year + ':' + studentId;
  const listeners = new Set();
  let state = initialState();
  let persistent = true;
  function refresh() {
    if (!persistent) return;
    try {
      storage ??= globalThis.localStorage;
      const raw = storage.getItem(key);
      if (raw === null) {
        state = initialState();
        storage.setItem(key, JSON.stringify(state));
      } else {
        state = decode(raw);
      }
    } catch {
      persistent = false;
    }
  }
  refresh();

  function save() {
    if (persistent) {
      try { storage.setItem(key, JSON.stringify(state)); } catch { persistent = false; }
    }
    for (const fn of listeners) fn(structuredClone(state));
  }
  function editDay(day, change) {
    if (!validDay(day)) throw new RangeError('Invalid calendar day');
    refresh();
    const entry = state.days[day] ??= {
      openedAt: null, startedAt: null, completedAt: null, review: false, answers: {},
    };
    change(entry);
    save();
  }
  function start(entry) {
    entry.openedAt ??= Date.now();
    entry.startedAt ??= Date.now();
  }

  return {
    get persistent() { return persistent; },
    get() { refresh(); return structuredClone(state); },
    lastConfirmedDay() { refresh(); return state.lastConfirmedDay; },
    setLastConfirmedDay(day, epochMs) {
      refresh();
      if (!validDay(day) || day <= state.lastConfirmedDay) return;
      state.lastConfirmedDay = day;
      state.lastConfirmedAt = epochMs;
      save();
    },
    dayStatus(day, unlockedDay) {
      refresh();
      if (!validDay(day) || day > unlockedDay) return 'locked';
      const entry = state.days[day];
      if (entry?.completedAt != null) return 'completed';
      return entry?.openedAt != null || entry?.startedAt != null ? 'started' : 'available';
    },
    markOpened(day) { editDay(day, e => { e.openedAt ??= Date.now(); }); },
    markStarted(day) { editDay(day, start); },
    markCompleted(day, done = true) {
      editDay(day, e => {
        if (done) start(e);
        e.completedAt = done ? e.completedAt ?? Date.now() : null;
      });
    },
    setReview(day, flag) { editDay(day, e => { e.review = flag; }); },
    getAnswer(day, blockId) {
      refresh();
      const answers = state.days[day]?.answers;
      if (answers && Object.hasOwn(answers, blockId)) return structuredClone(answers[blockId]);
    },
    setAnswer(day, blockId, value) {
      editDay(day, e => {
        Object.defineProperty(e.answers, blockId, {
          value: structuredClone(value), enumerable: true, configurable: true, writable: true,
        });
        start(e);
      });
    },
    getSetting(name) { refresh(); return Object.hasOwn(state.settings, name) ? state.settings[name] : undefined; },
    setSetting(name, value) {
      refresh();
      if (!Object.hasOwn(state.settings, name)) return;
      state.settings[name] = value;
      save();
    },
    introSeen() { refresh(); return state.introSeen; },
    setIntroSeen() { refresh(); state.introSeen = true; save(); },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    reset() { state = initialState(); save(); },
  };
}
