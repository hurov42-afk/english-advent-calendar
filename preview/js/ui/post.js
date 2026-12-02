import { DAY_COUNT } from '../content/index.js';
import { POST } from './strings.js';

export const dateLabel = day => POST.date(day);

// Access supplies the boundary. Map one store snapshot so typing in a letter
// never needs 24 reads and JSON decodes from localStorage.
export function envelopeStates(unlockedDay, days) {
  return Array.from({ length: DAY_COUNT }, (_, index) => {
    const entry = days[index + 1];
    if (index >= unlockedDay) return { state: 'locked', review: false };
    let state = 'available';
    if (entry?.completedAt != null) state = 'completed';
    else if (entry?.openedAt != null || entry?.startedAt != null) state = 'started';
    return { state, review: false };
  });
}

export function hasNewDelivery(lastSettledUnlock, state) {
  return state.status !== 'checking' && lastSettledUnlock !== null && state.unlockedDay > lastSettledUnlock;
}

export function todaysLetter(states) {
  for (let i = states.length - 1; i >= 0; i--) {
    if (states[i].state === 'available') return i + 1;
  }
  return null;
}

export function countdown(now, nextUnlockAt) {
  if (!Number.isFinite(now) || !Number.isFinite(nextUnlockAt)) return '';
  const minutes = Math.max(0, Math.ceil((nextUnlockAt - now) / 60000));
  const hours = Math.floor(minutes / 60);
  return hours ? `${hours} h ${minutes % 60} min` : `${minutes} min`;
}

export function statusLine({ unlockedDay, confirmedDay }, states) {
  if (unlockedDay === DAY_COUNT) return POST.allHere;
  if (unlockedDay === 0 && confirmedDay === 0) return POST.first;
  const finished = states.filter(entry => entry.state === 'completed').length;
  return POST.arrived(unlockedDay, DAY_COUNT, finished);
}
