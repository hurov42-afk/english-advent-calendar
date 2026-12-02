import { DAY_COUNT } from '../content/index.js';
import { el } from './markup.js';
import { POST } from './strings.js';

const motifs = ['fir', 'robin', 'mitten', 'bell', 'star'];
const rotations = [-2, 1.3, -.9, 1.8, -1.5, .6];
const definitions = `<svg class="postal-defs" aria-hidden="true" focusable="false"><defs>
  <g id="postal-fir" fill="currentColor"><path d="M0-15-7-5h3l-7 9h5l-8 9h28l-8-9h5L4-5h3z"/><path d="M-1 10h3v7h-3z"/></g>
  <g id="postal-robin" fill="currentColor"><path d="m-16-5 9 4q8-13 15-9 6 2 5 7l4 2-6 2Q0 16-8 5z"/><path d="m0 7-2 7m8-8v7" fill="none" stroke="currentColor"/></g>
  <g id="postal-mitten" fill="currentColor"><path d="M-8 8Q-14 2-12-4q2-4 6 2v-7q1-9 8-7 8 0 7 11L7 9zM-8 11H8v5H-8z"/></g>
  <path id="postal-bell" fill="currentColor" d="M-12 8q5-5 5-13 0-7 6-7v-3h3v3q6 0 6 8 0 7 5 12zm8 2q4 8 9 0z"/>
  <path id="postal-star" fill="currentColor" d="m0-15 4 10 11 1-8 7 3 11L0 8l-10 6 3-11-8-7 11-1z"/>
  <path id="postal-flake" fill="none" stroke="currentColor" stroke-linecap="round" d="M0-7V7m-6-10 12 6m-12 0 12-6M-2-5l2 2 2-2m-4 10 2-2 2 2"/>
  <pattern id="postal-fibres" width="7" height="5" patternUnits="userSpaceOnUse"><path d="m0 1 4 .2m1 2 1.5-.1" stroke="var(--wood-500)" stroke-width=".4" opacity=".22"/></pattern>
  <radialGradient id="postal-sealing-wax" cx=".39" cy=".36" r=".7"><stop stop-color="var(--wax-light)"/><stop offset=".68" stop-color="var(--wax)"/><stop offset=".82" stop-color="var(--wax-light)"/><stop offset="1" stop-color="var(--wax-dark)"/></radialGradient>
  <g id="postal-wax-imprint"><path d="M-12 0q-2-9 7-12 6-3 11 0 9 2 8 11 2 8-6 13-7 4-15-1-6-3-5-11z" fill="url(#postal-sealing-wax)" stroke="var(--wax-dark)"/><circle r="9.5" fill="none" stroke="var(--wax-dark)" opacity=".7"/><use href="#postal-fir" transform="scale(.42)" color="var(--wax-dark)"/></g>
  <clipPath id="postal-wax-left"><path d="M-18-18H1L-2-4 2 0-1 6 1 18h-19z"/></clipPath>
  <clipPath id="postal-wax-right"><path d="M1-18h17v36H1L-1 6 2 0-2-4z"/></clipPath>
</defs></svg>`;

function seal(state) {
  if (state === 'locked') return `<circle r="12" fill="var(--wood-500)" stroke="var(--wood-700)"/><circle r="9" fill="none" stroke="var(--wood-300)"/><use href="#postal-flake" color="var(--kraft)"/>`;
  if (state === 'completed') return `<use href="#postal-star" color="var(--kraft-dark)" y="2"/><use href="#postal-star" color="var(--gold)"/><path d="m0-14 1 15-10 12 5-12z" fill="var(--gold-light)"/>`;
  return `<g class="seal-left"><g clip-path="url(#postal-wax-left)"><use href="#postal-wax-imprint"/></g></g>
    <g class="seal-right"><g clip-path="url(#postal-wax-right)"><use href="#postal-wax-imprint"/></g></g>
    <path class="glint" d="M-9-3q2-6 7-7" fill="none" stroke="var(--gold-light)"/>
    <g class="crumbs" fill="var(--wax-dark)"><circle r="1.5"/><circle cx="5" cy="3" r="1.2"/><circle cx="-6" cy="2" r="1"/></g>`;
}

// Only numbers and our own motif names/labels enter the drawing.
export function envelopeArt(day, { state }, today = false) {
  const open = state === 'started' || state === 'completed';
  const locked = state === 'locked';
  const digits = String(day).padStart(2, '0');
  const motif = motifs[(day - 1) % motifs.length];
  return `<svg viewBox="0 -6 180 118" aria-hidden="true" focusable="false" class="envelope-art paper-${day % 4}" data-state="${state}">
    <rect x="2" y="12" width="176" height="96" rx="2" class="paper-fill"/>
    ${open ? '<path d="M2 40 81-2q8-5 16 0l81 42z" fill="var(--kraft-dark)"/>' : ''}
    <g class="enclosed-sheet"><rect x="11" y="${open ? (state === 'completed' ? -6 : 0) : 14}" width="157" height="83" rx="2" fill="var(--cream)" stroke="var(--paper-line)"/><path d="M23 9h66m-66 4h83" stroke="var(--paper-line)"/></g>
    <path d="M2 12 85 49q5 3 12 0l81-37v96H2z" class="paper-fill" stroke="var(--kraft-dark)"/>
    ${open ? '' : '<path class="flap paper-fill" d="M2 12h176L96 64q-6 4-12 0z" stroke="var(--kraft-dark)"/>'}
    <path d="M3 107 57 70m120 37-57-39" stroke="var(--kraft-dark)" opacity=".75"/>
    <path d="M2 12h176v96H2z" fill="url(#postal-fibres)"/>
    <g transform="translate(151 33) rotate(3)">
      <rect x="-14" y="-18" width="28" height="36" class="stamp-fill" stroke="var(--cream)" stroke-width="3.5" stroke-dasharray="2.4 1.8"/>
      <rect x="-11.5" y="-15" width="23" height="30" fill="none" stroke="var(--cream)" stroke-width=".65"/>
      <use href="#postal-${motif}" transform="translate(0 -2) scale(.65)" color="var(--cream)"/>
      <text y="12" class="stamp-type">POST</text></g>
    ${locked ? `<g fill="none"><path d="M2 61q77 8 176-5M97 12l-4 96" stroke="var(--wood-300)" stroke-width="2.5"/><path d="M2 61q77 8 176-5M97 12l-4 96" stroke="var(--kraft)" stroke-width="1.4" stroke-dasharray="2 2"/></g>`
    : `<g class="postmark" transform="translate(122 42) rotate(-15)"><circle r="17"/><circle r="14.5" stroke-dasharray="1 2"/><path d="M16-5q6-3 12 0t13 0m-24 4q6-3 12 0t13 0"/><text y="-2">KYIV ·</text><text y="7">${digits} DEC</text></g>`}
    <text x="12" y="92" class="day-number">${digits}</text>
    <g transform="translate(94 65)">${seal(state)}</g>
    ${state === 'available' ? `<g transform="translate(144 86) rotate(-6)"><path d="M-26 0l5-9h45V9h-45z" fill="var(--cream)"/><circle cx="-19" r="1.3" fill="var(--kraft-dark)"/><text class="tag-type" x="2" y="4">${today ? POST.todayTag : POST.forYou}</text></g>` : ''}
  </svg>`;
}

export function createCabinet(container, onPick) {
  document.body.insertAdjacentHTML('afterbegin', definitions);
  const buttons = Array.from({ length: DAY_COUNT }, (_, i) => {
    const day = i + 1;
    const button = el('button');
    button.type = 'button';
    button.className = 'envelope';
    button.dataset.day = day;
    button.style.setProperty('--tilt', rotations[i % rotations.length] + 'deg');
    button.addEventListener('click', () => onPick(day));
    const slot = el('div', button);
    slot.className = 'slot';
    container.append(slot);
    return button;
  });
  return {
    button: day => buttons[day - 1],
    update(states, today) {
      states.forEach((entry, i) => {
        const day = i + 1;
        const button = buttons[i];
        const key = [entry.state, today === day].join('/');
        if (key === button.dataset.appearance) return;
        button.dataset.appearance = key;
        button.dataset.state = entry.state;
        button.setAttribute('aria-label', [POST.day(day), POST.states[entry.state]].join(', '));
        button.innerHTML = envelopeArt(day, entry, today === day);
      });
    },
  };
}
