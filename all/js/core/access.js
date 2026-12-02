import { CALENDAR_YEAR, kyivInstant, msUntilNextKyivMidnight, unlockedDayFor } from './kyiv.js';

export function createAccess({ clock, store, env = globalThis, onChange = () => {} }) {
  let state = {
    status: 'checking', unlockedDay: store.lastConfirmedDay(), confirmedDay: null,
    source: null, nextUnlockAt: null, lastError: null,
  };
  let active = false;
  let generation = 0;
  let inFlight;
  let lastSync = -Infinity;
  let interval, midnight, deferred;
  const tick = () => performance.now();

  function update(fields) {
    if (!Object.keys(fields).some(key => fields[key] !== state[key])) return;
    state = { ...state, ...fields };
    onChange({ ...state });
  }

  function scheduleMidnight(epochMs) {
    env.clearTimeout(midnight);
    if (active && state.unlockedDay < 24) {
      midnight = env.setTimeout(automatic, msUntilNextKyivMidnight(epochMs) + 2000);
    }
  }

  function sync() {
    if (inFlight) return inFlight;
    env.clearTimeout(deferred);
    const current = generation;
    lastSync = tick();
    const run = Promise.resolve().then(async () => {
      if (current !== generation) return;
      update({ status: 'checking', lastError: null });
      let result;
      try {
        result = await clock.sync();
      } catch (error) {
        result = { ok: false, error };
      }
      if (current !== generation) return;
      const stored = store.lastConfirmedDay();
      if (!result.ok) {
        update({ status: 'unavailable', unlockedDay: Math.max(state.unlockedDay, stored),
          nextUnlockAt: null, lastError: String(result.error?.message ?? result.error) });
        return;
      }
      const confirmedDay = unlockedDayFor(result.epochMs);
      const unlockedDay = Math.max(state.unlockedDay, stored, confirmedDay);
      if (confirmedDay > stored) store.setLastConfirmedDay(confirmedDay, result.epochMs);
      update({ status: 'confirmed', unlockedDay, confirmedDay, source: result.source, lastError: null,
        nextUnlockAt: unlockedDay < 24 ? kyivInstant(CALENDAR_YEAR, 12, unlockedDay + 1) : null });
      scheduleMidnight(result.epochMs);
    }).finally(() => { if (inFlight === run) inFlight = null; });
    inFlight = run;
    return run;
  }

  function automatic() {
    if (!active || inFlight) return;
    const remaining = 20_000 - (tick() - lastSync);
    if (remaining > 0) {
      env.clearTimeout(deferred);
      deferred = env.setTimeout(automatic, Math.ceil(remaining));
    } else {
      sync();
    }
  }
  function visible() {
    if (env.document.visibilityState === 'visible') automatic();
  }

  return {
    getState: () => ({ ...state }),
    retry: sync,
    start() {
      if (active) return;
      active = true;
      env.document.addEventListener('visibilitychange', visible);
      env.window.addEventListener('focus', automatic);
      env.window.addEventListener('online', automatic);
      interval = env.setInterval(automatic, 300_000);
      return sync();
    },
    stop() {
      active = false;
      generation++;
      inFlight = null;
      env.clearInterval(interval);
      env.clearTimeout(midnight);
      env.clearTimeout(deferred);
      env.document.removeEventListener('visibilitychange', visible);
      env.window.removeEventListener('focus', automatic);
      env.window.removeEventListener('online', automatic);
    },
  };
}
