const SVG_NS = 'http://www.w3.org/2000/svg';
const SKY_STARS = 46;

function svgNode(parent, tag, attrs) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  parent.append(node);
  return node;
}

// Snow-capped firs along a ridge: three stacked triangles each.
function firRow(baseY, from, to, step, scale) {
  let d = '';
  for (let x = from, i = 0; x < to; x += step, i++) {
    const h = scale * (26 + 14 * Math.abs(Math.sin(i * 2.3)));
    const y = baseY + 6 * Math.sin(x / 70);
    for (let tier = 0; tier < 3; tier++) {
      const top = y - h + tier * h * 0.28, w = h * (0.22 + tier * 0.09);
      d += `M${x} ${top.toFixed(1)}L${(x + w).toFixed(1)} ${(top + h * 0.42).toFixed(1)}L${(x - w).toFixed(1)} ${(top + h * 0.42).toFixed(1)}Z`;
    }
  }
  return d;
}

// Depth behind the tree: twinkling stars, a crescent moon and far hills with firs near the horizon.
function paintSky(section) {
  if (!section || section.querySelector(':scope > .sky-depth')) return;
  const sky = document.createElementNS(SVG_NS, 'svg');
  for (const [key, value] of Object.entries({ class: 'sky-depth', viewBox: '0 0 1200 700',
    preserveAspectRatio: 'xMidYMax slice', 'aria-hidden': 'true' })) sky.setAttribute(key, value);
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < SKY_STARS; i++) {
    const star = svgNode(sky, 'circle', { cx: (random() * 1200).toFixed(0), cy: (40 + random() * 430).toFixed(0),
      r: (1.2 + random() * 2.2).toFixed(1), class: 'star' + (i % 6 === 0 ? ' warm' : '') + (i % 3 ? '' : ' twinkle') });
    star.style.animationDelay = (-random() * 3.2).toFixed(2) + 's';
  }
  const glow = svgNode(svgNode(sky, 'defs', {}), 'radialGradient', { id: 'sky-moon-glow' });
  svgNode(glow, 'stop', { offset: 0, class: 'moon-glow' });
  svgNode(glow, 'stop', { offset: 1, class: 'moon-glow fade' });
  svgNode(sky, 'circle', { cx: 770, cy: 250, r: 80, fill: 'url(#sky-moon-glow)' });
  svgNode(sky, 'path', { class: 'moon', transform: 'rotate(-18 770 250)',
    d: 'M770 218a32 32 0 1 0 0 64a25 32 0 1 1 0-64Z' });
  svgNode(sky, 'path', { class: 'far',
    d: 'M0 560Q150 500 320 540T640 520T960 545T1200 515V700H0Z' });
  svgNode(sky, 'path', { class: 'far', d: firRow(548, 30, 1200, 64, 0.8) });
  svgNode(sky, 'path', { class: 'near',
    d: 'M0 610Q200 570 420 600T820 590T1200 600V700H0Z' });
  svgNode(sky, 'path', { class: 'near', d: firRow(606, 10, 1200, 52, 1.05) });
  svgNode(sky, 'path', { class: 'ridge', d: 'M0 610Q200 570 420 600T820 590T1200 600' });
  section.prepend(sky);
}

// A late import from a previous mode must never attach to the current container.
export function createScenery(container, canvas, onPick, getLite) {
  paintSky(container.parentElement);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const weak = navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2;
  const root = document.documentElement;
  let tree, snow, states = [], generation = 0, slow = false, paused = false;
  let previousSetting;

  function dispose(effect) {
    try { effect?.dispose(); } catch { /* A lost graphics context may already be gone. */ }
  }

  function withoutTree() {
    dispose(tree);
    dispose(snow);
    tree = snow = null;
    container.replaceChildren();
    container.hidden = true;
    root.dataset.mode = 'lite';
  }

  function fallback() {
    if (slow) return;
    slow = true;
    // The renderer may notify us before its constructor has even returned.
    queueMicrotask(mount);
  }

  function treeCall(method, ...args) {
    try { tree?.[method](...args); }
    catch {
      if (root.dataset.mode === 'webgl') fallback();
      else withoutTree();
    }
  }

  function snowCall(method, ...args) {
    try { snow?.[method](...args); }
    catch { dispose(snow); snow = null; }
  }

  function activity() {
    const still = paused || document.hidden;
    treeCall(still ? 'pause' : 'resume');
    snowCall(still || motion.matches ? 'stop' : 'start');
  }

  async function mount() {
    const current = ++generation;
    const setting = getLite();
    if (setting !== previousSetting) slow = false;
    previousSetting = setting;
    withoutTree();
    const simple = slow || setting === true || (setting === null && (weak || motion.matches));
    if (!simple) {
      try {
        const { createTreeScene, isWebGLAvailable } = await import('../scene/tree.js');
        if (current !== generation) return;
        if (isWebGLAvailable()) {
          container.hidden = false;
          tree = createTreeScene(container, { onPick, quality: weak ? 'low' : 'high',
            reducedMotion: motion.matches, onSlow() { if (current === generation) fallback(); } });
          root.dataset.mode = 'webgl';
        }
      } catch { /* Fall back to the illustrated tree. */ }
    }
    if (current !== generation) return;
    if (!tree) {
      withoutTree();
      try {
        const { createTreeLite } = await import('../scene/treeLite.js');
        if (current !== generation) return;
        container.hidden = false;
        tree = createTreeLite(container, { onPick });
      } catch {
        if (current === generation) withoutTree();
        return;
      }
    }
    treeCall('setStates', states);
    activity();
    if (root.dataset.mode === 'webgl' && !motion.matches) {
      try {
        const { createSnow } = await import('../scene/snow.js');
        if (current !== generation) return;
        snow = createSnow(canvas, { density: 1 });
        activity();
      } catch { /* The cabinet and tree work without snowfall. */ }
    }
  }

  document.addEventListener('visibilitychange', activity);
  motion.addEventListener('change', mount);
  return {
    mount,
    preferenceChanged() { if (getLite() !== previousSetting) void mount(); },
    setStates(next) { states = next; treeCall('setStates', next); },
    pause(value) { paused = value; activity(); },
    celebrate() {
      treeCall('celebrate');
      if (!snow || motion.matches) return;
      const x = innerWidth / 2, y = innerHeight * .38;
      for (const offset of [-.16, 0, .16]) snowCall('burst', x + innerWidth * offset, y, 'gold');
    },
  };
}
