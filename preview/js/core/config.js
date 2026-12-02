import { CALENDAR_YEAR } from './kyiv.js';

const validId = id => typeof id === 'string' && /^[a-z0-9][a-z0-9-]{2,39}$/.test(id);
export class ConfigError extends Error {
  constructor(code) {
    super('Student configuration: ' + code);
    this.name = 'ConfigError';
    this.code = code;
  }
}

export function studentIdFromLocation(location) {
  const id = new URLSearchParams(location.search).get('s') ?? location.hash?.slice(1);
  return validId(id) ? id : null;
}

function clean(value) {
  if (typeof value !== 'string' || !value.trim()) throw new ConfigError('invalid');
  return value.trim();
}

function note(value) {
  if (typeof value === 'string') return { en: clean(value) };
  const result = { en: clean(value?.en) };
  if (value.uk !== undefined) result.uk = clean(value.uk);
  return result;
}

export async function loadStudentConfig(id, { fetchImpl = fetch, baseUrl = './students/' } = {}) {
  if (!validId(id)) throw new ConfigError(id ? 'invalid' : 'missing-id');
  try {
    const response = await fetchImpl(String(baseUrl).replace(/\/?$/, '/') + id + '.json');
    if (response.status === 404) throw new ConfigError('not-found');
    if (!response.ok) throw new ConfigError('invalid');
    const data = await response.json();
    if (data?.id !== id || data.year !== CALENDAR_YEAR) throw new ConfigError('invalid');
    const result = { id, year: data.year, name: clean(data.name), intro: note(data.intro), final: note(data.final) };
    if (data.teacher !== undefined) result.teacher = clean(data.teacher);
    return result;
  } catch (error) {
    if (error instanceof ConfigError) throw error;
    throw new ConfigError('invalid');
  }
}
