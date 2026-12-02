import { loadStudentConfig, studentIdFromLocation } from './core/config.js';
import { createShell } from './ui/shell.js';
import { el } from './ui/markup.js';
import { POST } from './ui/strings.js';

const studentId = studentIdFromLocation(location);
let shell;
async function start() {
  let config;
  try {
    config = await loadStudentConfig(studentId);
  } catch {
    const message = el('main', el('p', POST.personalLink));
    message.className = 'link-note';
    document.body.replaceChildren(message);
    return;
  }
  shell = createShell(config);
  await shell.ready;
}

const ready = start();
window.__app = {
  ready,
  state: () => shell?.state() ?? { status: 'checking', unlockedDay: 0, studentId, mode: 'lite', openDay: null },
  async openDay(n) {
    if (!shell) await ready;
    await shell?.openDay(n);
  },
  async closeDay() { await shell?.closeDay(); },
};
