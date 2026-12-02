import { button, el, renderInline } from './markup.js';
import { POST, STRINGS } from './strings.js';

export function createModal(dialog, page, toast, onVisibility) {
  let dismiss, returnFocus;
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    dismiss?.();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = [...dialog.querySelectorAll('button:enabled, textarea, select, input, summary, a[href]')]
      .filter(node => !node.closest('[inert]') && node.getClientRects().length);
    const first = controls[0], last = controls.at(-1);
    if (!first || (event.shiftKey ? document.activeElement === first : document.activeElement === last)) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus();
    }
  });
  return {
    show(kind, label, content, onDismiss, focus, origin) {
      if (!dialog.open || origin) returnFocus = origin ?? document.activeElement;
      dismiss = onDismiss;
      dialog.className = kind;
      dialog.setAttribute('aria-label', label);
      dialog.replaceChildren(content, toast);
      if (!dialog.open) dialog.showModal();
      focus.focus({ preventScroll: true });
      page.inert = true;
      page.setAttribute('aria-hidden', 'true');
      document.documentElement.classList.add('modal-open');
      onVisibility(true);
    },
    close(origin = returnFocus) {
      dismiss = null;
      page.inert = false;
      page.removeAttribute('aria-hidden');
      document.documentElement.classList.remove('modal-open');
      document.body.append(toast);
      dialog.close();
      dialog.replaceChildren();
      origin?.focus({ preventScroll: true });
      onVisibility(false);
    },
  };
}

export function createNotices(toastNode, banner, retry) {
  const control = banner.querySelector('button');
  const copy = banner.querySelector('span');
  copy.textContent = POST.unavailable;
  control.addEventListener('click', retry);
  let toastTimer;
  return {
    toast(message) {
      toastNode.textContent = message;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { toastNode.textContent = ''; }, 3200);
    },
    status(status) {
      if (status === 'unavailable') banner.hidden = false;
      if (status === 'confirmed') banner.hidden = true;
      control.disabled = status === 'checking';
      control.textContent = control.disabled ? POST.checkingButton : POST.retry;
    },
  };
}

export function createSheets({ modal, store, config, toggleSound, reset }) {
  const teacher = config.teacher ?? POST.teacher;
  function welcome() {
    const sign = el('p', POST.signed(teacher));
    sign.className = 'hand';
    const heading = el('h2', POST.dear(config.name));
    heading.className = 'hand';
    const signed = POST.signed(teacher);
    const original = config.intro.en;
    const body = original.endsWith(signed) ? original.slice(0, -signed.length).trimEnd() : original;
    const message = el('div', renderInline(body, true));
    function enter() {
      if (!store.introSeen()) store.setIntroSeen();
      modal.close();
    }
    const open = button(POST.enter, enter);
    open.className = 'ink-button';
    const note = el('article', heading, message);
    note.className = 'note-paper welcome';
    note.insertAdjacentHTML('afterbegin', `<svg aria-hidden="true" class="postage" viewBox="0 0 90 50">
      <g stroke="currentColor" fill="none"><path d="M1 17q9-5 18 0t18 0l8-3m-43 9q9-5 18 0t18 0l8-3m-43 9q9-5 18 0t18 0l8-3"/>
      <circle cx="62" cy="25" r="22"/><circle cx="62" cy="25" r="19" stroke-dasharray="2 1.3"/></g>
      <use href="#postal-fir" transform="translate(62 25) scale(.8)"/></svg>`);
    if (config.intro.uk) {
      const translation = el('div', renderInline(config.intro.uk, true));
      translation.lang = 'uk';
      translation.className = 'uk';
      translation.id = 'welcome-uk';
      translation.hidden = !store.getSetting('uk');
      const ua = button(STRINGS.ua.en, () => {
        translation.hidden = !translation.hidden;
        ua.setAttribute('aria-expanded', !translation.hidden);
        ua.setAttribute('aria-label', translation.hidden ? STRINGS.showTranslation.en : STRINGS.hideTranslation.en);
      });
      ua.className = 'translation';
      ua.setAttribute('aria-label', translation.hidden ? STRINGS.showTranslation.en : STRINGS.hideTranslation.en);
      ua.setAttribute('aria-controls', translation.id);
      ua.setAttribute('aria-expanded', !translation.hidden);
      note.append(ua, translation);
    }
    note.append(sign, open);
    modal.show('sheet-dialog', POST.welcome, note, enter, open);
  }

  function settings() {
    const close = button('×', () => modal.close());
    close.setAttribute('aria-label', STRINGS.close.en);
    close.className = 'round paper-close';
    const panel = el('section', close, el('h2', POST.settings));
    panel.className = 'note-paper settings-sheet';
    function addSwitch(label, setting, change) {
      const control = button(label, () => {
        change();
        control.setAttribute('aria-checked', store.getSetting(setting));
      });
      control.className = 'switch';
      control.setAttribute('role', 'switch');
      control.setAttribute('aria-checked', store.getSetting(setting));
      if (setting === 'music') control.dataset.sound = '';
      panel.append(control);
    }
    addSwitch(POST.sound, 'music', toggleSound);
    addSwitch(STRINGS.all.en, 'uk', () => store.setSetting('uk', !store.getSetting('uk')));
    const modes = el('fieldset', el('legend', POST.lite));
    const values = [null, true, false];
    POST.modes.forEach((label, index) => {
      const radio = el('input');
      radio.type = 'radio';
      radio.name = 'simple-mode';
      radio.checked = store.getSetting('lite') === values[index];
      radio.onchange = () => store.setSetting('lite', values[index]);
      modes.append(el('label', radio, label));
    });
    const restart = button(POST.reset, () => {
      restart.hidden = true;
      confirmation.hidden = false;
      keep.focus();
    });
    const keep = button(POST.keep, () => {
      confirmation.hidden = true;
      restart.hidden = false;
      restart.focus();
    });
    const clear = button(POST.clear, () => { reset(); welcome(); });
    const confirmation = el('div', el('p', POST.resetPrompt), keep, clear);
    confirmation.hidden = true;
    panel.append(modes, button(POST.welcomeAgain, welcome), restart, confirmation);
    modal.show('sheet-dialog', POST.settings, panel, () => modal.close(), close);
  }
  return { welcome, settings };
}
