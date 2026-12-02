// PREVIEW STUB: a fixed demo date instead of the trusted time sources.
const START = Date.parse('2026-12-24T10:00:00+02:00');
const t0 = performance.now();
const current = () => START + (performance.now() - t0);
export const DEFAULT_SOURCES = [];
export class TimeUnavailableError extends Error {}
export async function fetchTrustedTime() { return { epochMs: current(), source: 'preview' }; }
export function createTrustedClock() {
  let anchor = null;
  return {
    async sync() { anchor = { epochMs: current(), tick: performance.now() }; return { ok: true, epochMs: anchor.epochMs, source: 'preview' }; },
    now() { return anchor && anchor.epochMs + (performance.now() - anchor.tick); },
  };
}
