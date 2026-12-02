export const CALENDAR_YEAR = 2026;

function formatter(timeZone) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
}

let local;
try {
  local = formatter('Europe/Kyiv');
} catch (error) {
  if (!(error instanceof RangeError)) throw error;
  local = formatter('Europe/Kiev');
}

export function kyivParts(epochMs) {
  return Object.fromEntries(local.formatToParts(epochMs)
    .filter(part => part.type !== 'literal')
    .map(({ type, value }) => [type, Number(value)]));
}

export function unlockedDayFor(epochMs, year = CALENDAR_YEAR) {
  const parts = kyivParts(epochMs);
  if (parts.year > year) return 24;
  if (parts.year < year || parts.month < 12) return 0;
  return Math.min(24, parts.day);
}

export function kyivInstant(year, month, day, hour = 0, minute = 0, second = 0) {
  const wall = Date.UTC(year, month - 1, day, hour, minute, second);
  let instant = wall;
  for (let attempt = 0; attempt < 4; attempt++) {
    const p = kyivParts(instant);
    const actual = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    if (actual === wall) return instant;
    instant += wall - actual;
  }
  throw new RangeError('Nonexistent Kyiv wall time');
}

export function msUntilNextKyivMidnight(epochMs) {
  const { year, month, day } = kyivParts(epochMs);
  return kyivInstant(year, month, day + 1) - epochMs;
}
