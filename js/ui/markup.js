export function el(tag, ...children) {
  const node = document.createElement(tag);
  node.append(...children);
  return node;
}

export function renderInline(text, paragraphs = false) {
  const fragment = document.createDocumentFragment();
  if (paragraphs) {
    for (const part of text.split(/\n\n+/)) fragment.append(el('p', renderInline(part)));
    return fragment;
  }
  for (const part of text.split(/(\*\*[^*]+\*\*|_[^_\n]+_|\n)/g)) {
    if (part === '\n') fragment.append(el('br'));
    else if (/^\*\*[^*]+\*\*$/.test(part)) fragment.append(el('strong', renderInline(part.slice(2, -2))));
    else if (/^_[^_\n]+_$/.test(part)) fragment.append(el('em', renderInline(part.slice(1, -1))));
    else fragment.append(document.createTextNode(part));
  }
  return fragment;
}

export function button(content, click, action) {
  const node = el('button', content);
  node.type = 'button';
  node.addEventListener('click', click);
  if (action) node.dataset.action = action;
  return node;
}

export function bilingual(value, english, paragraphs = false) {
  const tag = paragraphs ? 'div' : 'span';
  const group = el(tag, english ?? renderInline(value.en ?? value, paragraphs));
  group.className = 'bi';
  if (!value.uk) return group;
  const translation = el(tag, renderInline(value.uk, paragraphs));
  translation.className = 'uk';
  translation.lang = 'uk';
  group.append(translation);
  return group;
}

export function uiLabel(value) {
  const group = bilingual(value);
  group.classList.add('ui-label');
  return group;
}

export function action(label, click, key) {
  return button(renderInline(label.en), click, key);
}

export function live() {
  const node = el('div');
  node.setAttribute('aria-live', 'polite');
  return node;
}
