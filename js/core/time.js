const earliest = Date.UTC(2026, 0, 1);
const latest = Date.UTC(2100, 0, 1);

function valid(ms) {
  return Number.isFinite(ms) && ms >= earliest && ms <= latest;
}

function seconds(value) {
  if (typeof value !== 'number' &&
      !(typeof value === 'string' && /^\d+(?:\.\d+)?$/.test(value))) return NaN;
  return Number(value) * 1000;
}

function instant(value) {
  if (typeof value !== 'string' ||
      !/^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/i.test(value)) return NaN;
  // Date.parse normalises dates such as February 30. Reject them as invalid samples.
  const datePart = value.slice(0, 10);
  const midnight = Date.parse(datePart + 'T00:00:00Z');
  if (!Number.isFinite(midnight) || new Date(midnight).toISOString().slice(0, 10) !== datePart) return NaN;
  return Date.parse(value);
}

const options = { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' };

function source(name, url, parse, method = 'GET', requireOk = true) {
  return { name, async request(fetchImpl) {
    const response = await fetchImpl(typeof url === 'function' ? url() : url, { ...options, method });
    if (requireOk && !response.ok) throw new Error('HTTP ' + response.status);
    return parse(response);
  } };
}

function jsonInstant(key) {
  return async response => {
    const body = await response.json();
    const ms = instant(body[key]);
    return valid(ms) ? ms : seconds(body.unixtime);
  };
}

export const DEFAULT_SOURCES = [
  source('cloudflare', 'https://www.cloudflare.com/cdn-cgi/trace', async response =>
    seconds(/^ts=(\d+(?:\.\d+)?)\r?$/m.exec(await response.text())?.[1])),
  source('time.now', 'https://time.now/developer/api/timezone/Europe/Kyiv', jsonInstant('datetime')),
  source('origin', () => './?__time=' + Math.random(), response => {
    const value = response.headers.get('Date');
    const ms = Date.parse(value);
    return Number.isFinite(ms) && new Date(ms).toUTCString() === value ? ms : NaN;
  }, 'HEAD', false), // the Date header is valid whatever the status (some hosts answer 403 here)
  source('timeapi.io', 'https://timeapi.io/api/time/current/zone?timeZone=Europe%2FKyiv', jsonInstant('dateTime')),
  source('worldtimeapi', 'https://worldtimeapi.org/api/timezone/Europe/Kyiv', async response =>
    seconds((await response.json()).unixtime)),
];

export class TimeUnavailableError extends Error {
  constructor(attempts) {
    super('All trusted time sources are unavailable');
    this.name = 'TimeUnavailableError';
    this.attempts = attempts;
  }
}

export async function fetchTrustedTime({ fetchImpl = fetch, sources = DEFAULT_SOURCES, timeoutMs = 6000 } = {}) {
  const attempts = [];
  for (const { name, request } of sources) {
    const controller = new AbortController();
    let timer;
    try {
      const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => {
          reject(new Error('Time source timed out'));
          controller.abort();
        }, timeoutMs);
      });
      const epochMs = await Promise.race([timeout,
        request((url, init) => fetchImpl(url, { ...options, ...init, signal: controller.signal }))]);
      if (!valid(epochMs)) throw new Error('Invalid time');
      return { epochMs, source: name };
    } catch (error) {
      attempts.push({ source: name, error: String(error?.message ?? error) });
    } finally {
      clearTimeout(timer);
    }
  }
  throw new TimeUnavailableError(attempts);
}

export function createTrustedClock({ fetchImpl, sources, perfNow = () => performance.now(), timeoutMs } = {}) {
  let anchor = null;
  return {
    async sync() {
      try {
        const result = await fetchTrustedTime({ fetchImpl, sources, timeoutMs });
        anchor = { epochMs: result.epochMs, tick: perfNow() };
        return { ok: true, ...result };
      } catch (error) {
        return { ok: false, error };
      }
    },
    now() {
      return anchor && anchor.epochMs + (perfNow() - anchor.tick);
    },
  };
}
