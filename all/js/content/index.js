export const DAY_COUNT = 24;

export async function loadDay(n) {
  if (!Number.isInteger(n) || n < 1 || n > DAY_COUNT) throw new RangeError('Invalid day number');
  const { default: content } = await import('./days/day' + String(n).padStart(2, '0') + '.js');
  if (content?.day !== n) throw new Error('Day number differs from file name');
  return content;
}
