const NAME = 'ismail uygar kaman';

const PROJECTS = [
  { label: 'f87fw',         href: 'https://github.com/tmtco1/f87fw' },
  { label: 'f87-tools',     href: 'https://github.com/tmtco1/f87-tools' },
  { label: 'tmtco VPN',     href: 'https://vpn.tmtco.lol' },
  { label: 'tboard',        href: 'https://github.com/tmtco1/tboard' },
  { label: 'tmtcopen',   href: 'https://github.com/tmtco1/tmtcopen' },
  { label: 'porsche-posterboard', href: 'https://github.com/tmtco1/porsche-posterboard-wallpaper' },
  { label: 'tplayer',       href: 'https://github.com/tmtco1/tplayer' },
];

const LINKS = [
  { label: 'github',    href: 'https://github.com/tmtco1' },
  { label: 'instagram',  href: 'https://instagram.com/ismailuyg.ar' },
  { label: 'twitter/x', href: 'https://twitter.com/tmtc01' },
  { label: 'telegram', href: 'https://t.me/tmtco1' },
  { label: 'email',     href: 'mailto:ismailuygar10@gmail.com' },
];

const COMMANDS = {
  whoami: async () => {
    const l = mkLine();
    await type(l, NAME, 30);
  },

  'cat about.txt': async () => {
    await echoOut("hobi olarak yazılımla uğraşan biri.");
  },

  'ls projects/': async () => {
    await showBtns(PROJECTS);
  },

  'cat links.txt': async () => {
    echoOut('<span class="muted"># find me here</span>');
    await showBtns(LINKS);
  },

  clear: async () => {
    T.innerHTML = '';
  },
};

const HELP_TEXT = `<span class="info">komutlar:</span>\n` +
  Object.keys(COMMANDS).filter(k => k !== 'clear').map(k =>
    `  <span class="cmd-span">${k}</span>`
  ).join('\n') +
  `\n  <span class="cmd-span">clear</span>` +
  `\n  <span class="cmd-span">help</span>`;

COMMANDS['help'] = async () => { echoOut(HELP_TEXT); };

const T   = document.getElementById('terminal');
const inp = document.getElementById('input');
const PROMPT = 'guest@tmtco:~$ ';
const wait = ms => new Promise(r => setTimeout(r, ms));

function mkLine(cls = '') {
  const d = document.createElement('div');
  d.className = 'line' + (cls ? ' ' + cls : '');
  T.appendChild(d);
  T.scrollTop = T.scrollHeight;
  return d;
}

function show(el, html = '') {
  el.innerHTML = html;
  el.classList.add('show');
  T.scrollTop = T.scrollHeight;
}

function type(el, text, speed = 30) {
  el.classList.add('show');
  return new Promise(res => {
    let i = 0;
    const cur = document.createElement('span');
    cur.className = 'cursor';
    el.appendChild(cur);
    function tick() {
      if (i < text.length) {
        el.insertBefore(document.createTextNode(text[i++]), cur);
        T.scrollTop = T.scrollHeight;
        setTimeout(tick, speed + Math.random() * speed * 0.3);
      } else { cur.remove(); res(); }
    }
    tick();
  });
}

function echoOut(html, cls = '') {
  const l = mkLine(cls);
  show(l, html);
}

async function showBtns(items) {
  const row = document.createElement('div');
  row.className = 'line btn-row show';
  T.appendChild(row);
  for (const item of items) {
    const a = document.createElement('a');
    a.className = 'btn';
    a.href = item.href; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = `[ ${item.label} ]`;
    row.appendChild(a);
    await wait(100);
    a.classList.add('show');
  }
  T.scrollTop = T.scrollHeight;
}

function escHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

async function handleCmd(raw) {
  const cmd = raw.trim();
  if (!cmd) return;

  const l = mkLine();
  show(l, `<span class="prompt-span">${PROMPT}</span><span class="cmd-span">${escHtml(cmd)}</span>`);

  const fn = COMMANDS[cmd.toLowerCase()];
  if (fn) {
    await fn();
  } else {
    echoOut(`<span class="err">komut bulunamadı: ${escHtml(cmd)}</span> <span class="muted">— "help" yaz</span>`);
  }
}

inp.addEventListener('keydown', async e => {
  if (e.key === 'Enter') {
    const val = inp.value;
    inp.value = '';
    await handleCmd(val);
    T.scrollTop = T.scrollHeight;
  }
  if (e.key === 'Tab') {
    e.preventDefault();
    const all = Object.keys(COMMANDS).concat(['help']);
    const match = all.find(c => c.startsWith(inp.value) && c !== inp.value);
    if (match) inp.value = match;
  }
});

document.addEventListener('click', e => {
  if (e.target.tagName !== 'A') inp.focus();
});

async function boot() {
  await wait(50);

  const l1 = mkLine();
  show(l1, `<span class="prompt-span">${PROMPT}</span><span class="cmd-span"></span>`);
  await type(l1.querySelector('.cmd-span'), 'whoami', 60);
  await wait(200);

  const l2 = mkLine();
  await type(l2, NAME, 35);
  await wait(350);

  const l3 = mkLine();
  show(l3, `<span class="prompt-span">${PROMPT}</span><span class="cmd-span"></span>`);
  await type(l3.querySelector('.cmd-span'), 'cat about.txt', 60);
  await wait(200);

  const l4 = mkLine();
  await type(l4, "hobi olarak yazılımla uğraşan biri.", 35);
  await wait(350);

  const l5 = mkLine();
  show(l5, `<span class="prompt-span">${PROMPT}</span><span class="cmd-span"></span>`);
  await type(l5.querySelector('.cmd-span'), 'ls projects/', 55);
  await wait(200);
  await showBtns(PROJECTS);
  await wait(300);

  const l6 = mkLine();
  show(l6, `<span class="prompt-span">${PROMPT}</span><span class="cmd-span"></span>`);
  await type(l6.querySelector('.cmd-span'), 'cat links.txt', 55);
  await wait(200);
  echoOut('<span class="muted"># find me here</span>');
  await showBtns(LINKS);
  await wait(250);

  inp.focus();
}

boot();
