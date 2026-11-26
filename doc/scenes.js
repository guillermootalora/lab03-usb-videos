{
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const DATE = '25/11/2026', HOUR = '9:14';

/* ---------- piezas de Windows 11 ---------- */
const ICON = {
  start: '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="2" y="2" width="9.5" height="9.5" rx="1" fill="#3fa9f5"/><rect x="12.5" y="2" width="9.5" height="9.5" rx="1" fill="#3fa9f5"/><rect x="2" y="12.5" width="9.5" height="9.5" rx="1" fill="#3fa9f5"/><rect x="12.5" y="12.5" width="9.5" height="9.5" rx="1" fill="#3fa9f5"/></svg>',
  search: '<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="none" stroke="#fff" stroke-width="2"/><path d="M15 15l6 6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
  explorer: '<svg width="26" height="24" viewBox="0 0 26 24"><path d="M1 5a2 2 0 012-2h7l2 2.5h11a2 2 0 012 2V20a2 2 0 01-2 2H3a2 2 0 01-2-2z" fill="#f5b82e"/><path d="M1 9h24v11a2 2 0 01-2 2H3a2 2 0 01-2-2z" fill="#ffd863"/></svg>',
  edge: '<svg width="26" height="26" viewBox="0 0 26 26"><defs><linearGradient id="eg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#36c3f0"/><stop offset="1" stop-color="#0c59a4"/></linearGradient><linearGradient id="eg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ee08a"/><stop offset="1" stop-color="#1a9e55"/></linearGradient></defs><circle cx="13" cy="13" r="12" fill="url(#eg)"/><path d="M5 17c2 6 13 7 17 1-4 2-9 1-10-3 0-3 4-5 9-4-2-5-10-6-14-2 3-1 6 0 7 2-5 0-9 3-9 6z" fill="url(#eg2)"/></svg>',
  term: '<svg width="26" height="24" viewBox="0 0 26 24"><rect x="1" y="2" width="24" height="20" rx="3" fill="#2b2b2b" stroke="#6b6b6b"/><path d="M6 8l4 4-4 4" stroke="#fff" stroke-width="2" fill="none"/><path d="M12 16h7" stroke="#fff" stroke-width="2"/></svg>',
  word: '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="5" y="2" width="17" height="20" rx="2" fill="#41a5ee"/><rect x="2" y="6" width="12" height="12" rx="1.5" fill="#185abd"/><text x="8" y="15.5" font-size="9" font-weight="700" text-anchor="middle" fill="#fff" font-family="Segoe UI">W</text></svg>',
  excel: '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="5" y="2" width="17" height="20" rx="2" fill="#21a366"/><rect x="2" y="6" width="12" height="12" rx="1.5" fill="#107c41"/><text x="8" y="15.5" font-size="9" font-weight="700" text-anchor="middle" fill="#fff" font-family="Segoe UI">X</text></svg>',
  note: '<svg width="22" height="24" viewBox="0 0 22 24"><rect x="2" y="2" width="18" height="20" rx="2" fill="#7fd0ff"/><path d="M6 8h10M6 12h10M6 16h7" stroke="#1d4e74" stroke-width="1.6"/></svg>',
  py: '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M12 2c-5 0-5 2-5 4v2h5v1H5c-2 0-3 2-3 5s1 5 3 5h2v-3c0-2 2-4 4-4h5c2 0 3-1 3-3V6c0-2-2-4-7-4z" fill="#3a76ab"/><path d="M12 22c5 0 5-2 5-4v-2h-5v-1h7c2 0 3-2 3-5s-1-5-3-5h-2v3c0 2-2 4-4 4H8c-2 0-3 1-3 3v3c0 2 2 4 7 4z" fill="#ffd43b"/></svg>',
};
const task = (active = []) => `<div class="task">${['start', 'search', 'explorer', 'edge', 'term', 'word', 'excel'].map(k => `<div class="ti ${active.includes(k) ? 'act' : ''}" data-ti="${k}" style="position:relative">${ICON[k]}</div>`).join('')}
  <div class="clock">${HOUR}<br>${DATE}</div></div>`;
const desk = (active, inner = '') => `<div class="wall"></div>
  <div class="desk-ico" style="left:22px;top:20px"><div class="g" style="background:linear-gradient(#e8eef6,#b9c6d8)"></div>Papelera de reciclaje</div>
  ${inner}${task(active)}`;
const WIN = (id, x, y, w, h, title, icon, body, cls = '') => `<div class="win ${cls}" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:0;visibility:hidden">
  <div class="tb">${ICON[icon] || ''}<div class="tt">${title}</div><div class="wb">&#8212;</div><div class="wb">&#9744;</div><div class="wb">&#10005;</div></div><div class="body">${body}</div></div>`;
const TERM = (id, x, y, w, h, inner, title = 'Windows PowerShell') => `<div class="win dark" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:0;visibility:hidden">
  <div class="tabs"><div class="tab">${ICON.term.replace('width="26" height="24"', 'width="16" height="15"')} ${title} <span style="opacity:.6;margin-left:10px">✕</span></div><div style="color:#aaa;padding:0 10px 8px">+ ⌄</div><div style="flex:1"></div><div style="color:#ccc;display:flex;gap:28px;padding:0 14px 10px">— ☐ ✕</div></div>
  <div class="body" style="top:40px"><div class="term">${inner}</div></div></div>`;
const PS = '<span class="p">PS C:\\Users\\estudiante&gt; </span>';
const PSF = '<span class="g">(vol3) </span><span class="p">PS C:\\Forense&gt; </span>';
const cmd = (id, prompt = PS) => `<div>${prompt}<span class="c" id="${id}"></span><span class="caret"></span></div>`;
const out = (id, lines, extra = '') => `<div id="${id}" ${extra}>${lines.map(l => `<div>${l === '' ? '&nbsp;' : l}</div>`).join('')}</div>`;
const EXP = (id, x, y, w, h, path, rows, side = ['Inicio', 'Escritorio', 'Descargas', 'Documentos', 'Este equipo', 'Disco local (C:)']) => WIN(id, x, y, w, h, path.split('\\').pop() || path, 'explorer',
  `<div class="exp"><div class="addr">← → ↑ ⟳ <div class="path">${esc(path)}</div><div class="path" style="flex:0 0 220px;color:#888">Buscar</div></div>
  <div class="side">${side.map(s => `<div>${s}</div>`).join('')}</div>
  <div class="main"><div class="hdr"><div>Nombre</div><div>Fecha de modificación</div><div>Tipo</div><div style="text-align:right">Tamaño</div></div>
  ${rows.map((r, k) => `<div class="it" id="${id}-r${k}"><div>${r[3] === 'd' ? '<i class="fold"></i>' : '<i class="filei"></i>'}${esc(r[0])}</div><div>${r[1]}</div><div>${r[2]}</div><div style="text-align:right">${r[4] || ''}</div></div>`).join('')}</div></div>`);
const EDGE = (id, x, y, w, h, url, page, tab = 'Nueva pestaña') => WIN(id, x, y, w, h, tab, 'edge',
  `<div class="edge"><div class="bar1">← → ⟳ <div class="url">🔒 ${esc(url)}</div>⋯</div><div class="page">${page}</div></div>`);
const NOTE = (id, x, y, w, h, title, text) => WIN(id, x, y, w, h, title + ' - Bloc de notas', 'note', `<div class="note-w"><div style="height:34px;display:flex;gap:22px;align-items:center;padding:0 16px;font-size:14px;color:#333;border-bottom:1px solid #eee">Archivo Editar Ver</div><div class="nb" style="height:calc(100% - 34px)">${text}</div></div>`);
const tag = (id, x, y, txt, c = '') => `<div class="tag ${c}" id="${id}" style="left:${x}px;top:${y}px;opacity:0;visibility:hidden">${txt}</div>`;
const box = (id, x, y, w, h) => `<div class="hl-box" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:0;visibility:hidden"></div>`;
const answer = (id, k, v, T) => `<div class="card2 ans" id="${id}" style="opacity:0;visibility:hidden"><div class="k">✔ ${k}</div><div class="v">${v}</div></div>`;
const bgCyber = `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 70% 30%,#0f2a4a 0%,#06101f 55%,#03070f 100%)"></div>
  <svg style="position:absolute;inset:0" width="1920" height="1080"><defs><pattern id="gr" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke="rgba(34,211,238,.07)" stroke-width="1"/></pattern></defs><rect width="1920" height="1080" fill="url(#gr)"/></svg>`;
const chapterCard = (n, title, sub) => `<div class="card2 chcard" id="chc" style="opacity:0;visibility:hidden"><div class="n">${n}</div><div class="ttl" style="font-size:58px;margin:10px 0 12px">${title}</div><div style="font-size:24px;color:#9fb3d6">${sub}</div></div>`;
// muestra una tarjeta de capítulo al inicio de la escena (primeros ~2.2 s) sobre el escritorio
const chapIntro = a => { a.show('#chc', 0, a.S(2.4), 'pop'); a.show('#chdim', 0, a.S(2.4)); };
const CH = (T, n, es, en, ses, sen) => `<div class="dim" id="chdim" style="opacity:0;visibility:hidden;z-index:20"></div><div style="position:absolute;inset:0;z-index:21;pointer-events:none">${chapterCard(n, T(es, en), T(ses, sen))}</div>`;
const gid = s => document.getElementById(s);
const rnd = (i, s) => { const r = Math.sin((i + 1) * 12.9898 + s * 78.233) * 43758.5453; return r - Math.floor(r); };
const DEC = (txt, v, seed) => { const cs = '01ABCDEF#$%&*+=/'; let o = ''; const n = txt.length; for (let i = 0; i < n; i++) { const ch = txt[i]; if (ch === ' ' || v * (n + 8) > i + 8) { o += ch; continue; } o += v <= 0 ? '&nbsp;' : `<span style="color:#22d3ee">${cs[Math.floor(rnd(i, seed) * cs.length)]}</span>`; } return o; };
const HEXR = (n, seed) => { let o = ''; for (let i = 0; i < n; i++) o += '0123456789ABCDEF'[Math.floor(rnd(i, seed) * 16)]; return o; };
const NP = 46;
const IBG = `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 38%,#0d2a4d 0%,#06101f 55%,#02050c 100%)"></div>
 <div id="igrid" style="position:absolute;left:-600px;right:-600px;top:600px;height:900px;transform:perspective(700px) rotateX(64deg);transform-origin:50% 0;background-image:linear-gradient(rgba(34,211,238,.30) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(34,211,238,.30) 1.5px,transparent 1.5px);background-size:90px 90px;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 25%,#000 55%,transparent 90%);mask-image:linear-gradient(to bottom,transparent 0,#000 25%,#000 55%,transparent 90%)"></div>
 <div style="position:absolute;left:0;right:0;top:590px;height:3px;background:linear-gradient(90deg,transparent,#22d3ee,transparent);box-shadow:0 0 30px #22d3ee;opacity:.6"></div>
 ${Array.from({ length: NP }, (_, i) => `<div id="ip${i}" style="position:absolute;left:${Math.round(rnd(i, 3) * 1920)}px;top:0;width:${2 + Math.round(rnd(i, 5) * 3)}px;height:${2 + Math.round(rnd(i, 5) * 3)}px;border-radius:50%;background:${i % 5 ? '#22d3ee' : '#a78bfa'};box-shadow:0 0 8px currentColor;color:#22d3ee"></div>`).join('')}
 <div id="iscan" style="position:absolute;left:0;right:0;height:140px;background:linear-gradient(to bottom,transparent,rgba(34,211,238,.06),transparent)"></div>
 <div style="position:absolute;left:40px;top:34px;width:60px;height:60px;border-left:3px solid #22d3ee;border-top:3px solid #22d3ee;opacity:.7"></div>
 <div style="position:absolute;right:40px;top:34px;width:60px;height:60px;border-right:3px solid #22d3ee;border-top:3px solid #22d3ee;opacity:.7"></div>
 <div style="position:absolute;left:40px;bottom:34px;width:60px;height:60px;border-left:3px solid #22d3ee;border-bottom:3px solid #22d3ee;opacity:.7"></div>
 <div style="position:absolute;right:40px;bottom:34px;width:60px;height:60px;border-right:3px solid #22d3ee;border-bottom:3px solid #22d3ee;opacity:.7"></div>`;
const HUD = T => `<div style="position:absolute;left:120px;top:52px;font:600 20px JB;letter-spacing:4px;color:#67e8f9">${window.HUDT ? window.HUDT(T) : ''}</div>
 <div style="position:absolute;right:120px;top:50px;font:600 20px JB;letter-spacing:3px;color:#e6eefc;display:flex;gap:12px;align-items:center"><span id="irec" style="width:14px;height:14px;border-radius:50%;background:#ef4444;box-shadow:0 0 14px #ef4444"></span>FORENSIC · <span id="itc">00:00</span></div>`;
const ibg = (a, t0) => {
  a.set('#igrid', 'backgroundPosition', `0 ${(a.p * 45) % 90}px`);
  for (let i = 0; i < NP; i++) { const sp = 30 + rnd(i, 7) * 70, y = (rnd(i, 9) * 1100 - a.p * sp) % 1100; a.set('#ip' + i, 'transform', `translateY(${(y < 0 ? y + 1100 : y).toFixed(1)}px)`); a.set('#ip' + i, 'opacity', (0.25 + 0.6 * Math.abs(Math.sin(a.p * (0.6 + rnd(i, 2)) + i))).toFixed(2)); }
  a.set('#iscan', 'top', `${((a.p * 180) % 1300) - 140}px`);
  a.set('#irec', 'opacity', Math.sin(a.p * 5) > 0 ? '1' : '.25');
  const t = Math.floor(t0 + a.p); const e = gid('itc'); if (e) e.textContent = `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
};
/* iconos vectoriales */
const IC = {
  pc: '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="4" stroke-linejoin="round"><rect x="12" y="16" width="76" height="50" rx="5"/><path d="M40 66v12M60 66v12M28 82h44"/><path d="M24 30h30M24 40h44M24 50h22" stroke="#67e8f9" stroke-width="3" opacity=".7"/></svg>',
  ram: '<svg viewBox="0 0 100 100" width="118" height="118" fill="none" stroke="#22d3ee" stroke-width="4"><rect x="8" y="30" width="84" height="34" rx="3"/><rect x="16" y="37" width="14" height="18" fill="#22d3ee" fill-opacity=".25"/><rect x="36" y="37" width="14" height="18" fill="#22d3ee" fill-opacity=".25"/><rect x="56" y="37" width="14" height="18" fill="#22d3ee" fill-opacity=".25"/><rect x="76" y="37" width="10" height="18" fill="#22d3ee" fill-opacity=".25"/><path d="M14 64v8M22 64v8M30 64v8M38 64v8M46 64v8M62 64v8M70 64v8M78 64v8M86 64v8" stroke="#fbbf24" stroke-width="3"/></svg>',
  seal: '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="4" stroke-linejoin="round"><path d="M50 8l34 12v26c0 22-15 38-34 46C31 84 16 68 16 46V20z"/><path d="M38 38l-4 26M56 38l-4 26M30 46h30M28 56h30" stroke="#67e8f9" stroke-width="3.5"/></svg>',
  chain: '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="5"><rect x="8" y="34" width="46" height="30" rx="15" transform="rotate(-30 31 49)"/><rect x="46" y="36" width="46" height="30" rx="15" transform="rotate(-30 69 51)"/></svg>',
  user: c => `<svg viewBox="0 0 100 100" width="150" height="150" fill="none" stroke="${c}" stroke-width="4"><circle cx="50" cy="34" r="16"/><path d="M18 88c2-20 15-30 32-30s30 10 32 30"/></svg>`,
  power: '<svg viewBox="0 0 100 100" width="260" height="260" fill="none" stroke="#f87171" stroke-width="7" stroke-linecap="round"><path d="M50 14v34"/><path d="M30 26a32 32 0 1 0 40 0"/></svg>',
  file: '<svg viewBox="0 0 100 100" width="120" height="120" fill="none" stroke="#22d3ee" stroke-width="4" stroke-linejoin="round"><path d="M22 8h40l18 18v66H22z"/><path d="M62 8v18h18"/><text x="51" y="70" fill="#67e8f9" stroke="none" font-family="JetBrains Mono,monospace" font-size="17" text-anchor="middle" font-weight="700">.MEM</text></svg>'
};
const NODE = (id, x, y, icon, l1, l2) => `<div id="${id}" style="position:absolute;left:${x - 120}px;top:${y - 120}px;width:240px;text-align:center;opacity:0;visibility:hidden">
  <div class="nd" style="position:relative;width:200px;height:200px;margin:0 auto;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle,rgba(34,211,238,.18),rgba(7,14,30,.95) 70%);border:2px solid #22d3ee;box-shadow:0 0 40px rgba(34,211,238,.45),inset 0 0 30px rgba(34,211,238,.25)">${icon}
   <div id="${id}r" style="position:absolute;inset:-14px;border-radius:50%;border:2px dashed rgba(34,211,238,.55)"></div></div>
  <div style="font:700 26px Chakra;color:#fff;margin-top:20px">${l1}</div><div style="font:500 19px Plex;color:#9fb3d6;margin-top:4px">${l2}</div></div>`;

/* ---------- Lab 03 · utilidades comunes ---------- */
const E01 = 'LAB03_USB_GUILLE_20261124.E01';
const M = { md5: 'c887fb76221d6abe2163a074a0bff506', sha1: 'b8a687e1183d254b1881eb9d463663ede3913b52', sha256: 'fd02ba824d52234644c0dd9b496e976bd101841e713edb7721f0dcaf99d17991' };
const F = { md5: 'ad7e64415d55fa984c209aa223704c77', sha1: 'f4a38060311a66e198a987d9200e1ab31137e882', sha256: '43290b3d881d5bcc05a4ae0b0fa5875b45c8e5d934e2814c66870b10dcef4d62', bytes: '15.119.571' };
const G = (x, y, w, iw, ih) => ({ x, y, w, h: w * ih / iw });
const RR = (g, fx0, fy0, fx1, fy1) => [g.x + fx0 * g.w, g.y + fy0 * g.h, (fx1 - fx0) * g.w, (fy1 - fy0) * g.h];
const MID = r => [r[0] + r[2] / 2, r[1] + r[3] / 2];
const IMG = (id, f, g, extra = '') => `<img id="${id}" src="img/${f}.jpg" style="position:absolute;left:${g.x}px;top:${g.y}px;width:${g.w}px;border-radius:8px;box-shadow:0 22px 60px rgba(0,0,0,.5);opacity:0;visibility:hidden;${extra}">`;
const HB = (id, r, c = '') => `<div class="hl-box ${c}" id="${id}" style="left:${r[0] - 6}px;top:${r[1] - 4}px;width:${r[2] + 12}px;height:${r[3] + 8}px;opacity:0;visibility:hidden"></div>`;
const TG = (id, x, y, txt, c = '') => `<div class="tag ${c}" id="${id}" style="left:${x}px;top:${y}px;opacity:0;visibility:hidden">${txt}</div>`;
const KICK = (txt, y = 110) => `<div style="position:absolute;left:150px;top:${y}px;font:700 52px Chakra;color:#fff">${txt}</div>`;
const fT = (v, T) => typeof v === 'function' ? v(T) : v;
const CARD = (id, x, y, w, title, body, col = '#22d3ee') => `<div class="card2" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;padding:24px 30px;opacity:0;visibility:hidden;border-color:${col}"><div style="font:700 30px Chakra;color:${col}">${title}</div>${body ? `<div style="font:500 22px/1.45 Plex;color:#e6eefc;margin-top:8px">${body}</div>` : ''}</div>`;
const ANS = (id, x, y, w, title, rows, cols = '230px 1fr') => `<div class="card2" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;padding:24px 30px;opacity:0;visibility:hidden;border-color:#34d399;z-index:8"><div style="font:700 26px Chakra;color:#34d399;margin-bottom:10px">✔ ${title}</div>${rows.map(r => `<div style="display:grid;grid-template-columns:${cols};gap:14px;padding:7px 0;border-top:1px solid rgba(148,163,184,.2);font:500 20px Plex;color:#e6eefc"><b style="color:#9fb3d6;font-weight:600">${r[0]}</b><span style="font-family:JB,monospace;font-size:18px">${r[1]}</span>${r[2] ? `<span style="color:#9fb3d6;font-size:17px">${r[2]}</span>` : ''}</div>`).join('')}</div>`;
/* terminal de CAINE (Linux) */
const LTERM = (id, x, y, w, h, inner, title = 'caine@caine: /mnt/evidencias') => `<div class="win" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:0;visibility:hidden;background:#0b0b0b;border-color:#333">
 <div style="height:40px;background:#e8e8e7;display:flex;align-items:center;justify-content:center;font:600 16px Plex;color:#333;border-bottom:1px solid #bbb">${title}</div>
 <div style="height:30px;background:#f2f2f1;color:#222;font:400 15px Plex;display:flex;gap:20px;align-items:center;padding-left:14px">File Edit View Search Terminal Help</div>
 <div class="tb2" style="padding:12px 16px;font:500 20px/1.45 JB;color:#f2a33a;white-space:pre-wrap;word-break:break-all">${inner}</div></div>`;
const LP = '<span style="color:#f2a33a">caine@caine:/mnt/evidencias$ </span>';
const lcmd = (id, p = LP) => `<div>${p}<span class="c" id="${id}" style="color:#f2a33a"></span><span class="caret"></span></div>`;
const lout = (id, lines) => `<div id="${id}" style="color:#f2a33a">${lines.map(l => `<div>${l === '' ? '&nbsp;' : l}</div>`).join('')}</div>`;
/* ---------- Lab 03 · Parte 2 · Docente ---------- */
window.HUDT = T => `LAB 03 · ${T('PARTE 2 · DOCENTE', 'PART 2 · INSTRUCTOR')}`;
const S = [];
IC.usb = '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="4" stroke-linejoin="round"><rect x="30" y="34" width="40" height="56" rx="6"/><rect x="38" y="12" width="24" height="22"/><path d="M44 20h4M52 20h4"/></svg>';
IC.vm = '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="4"><rect x="12" y="18" width="76" height="54" rx="6"/><rect x="24" y="30" width="52" height="30" rx="3" stroke="#67e8f9"/><path d="M36 86h28M50 72v14"/></svg>';
IC.lock = '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="5"><rect x="24" y="44" width="52" height="42" rx="6"/><path d="M34 44V32a16 16 0 0 1 32 0v12"/><text x="50" y="72" text-anchor="middle" fill="#67e8f9" stroke="none" font-size="14" font-family="JetBrains Mono,monospace" font-weight="700">RO=1</text></svg>';
IC.disk = '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="4"><rect x="14" y="24" width="72" height="52" rx="8"/><path d="M14 54h72"/><circle cx="74" cy="65" r="4" fill="#4ade80"/><text x="40" y="46" text-anchor="middle" fill="#67e8f9" stroke="none" font-size="14" font-family="JetBrains Mono,monospace" font-weight="700">E01</text></svg>';
IC.cloud = '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="4"><path d="M28 72h46a16 16 0 0 0 0-32 22 22 0 0 0-42-6 18 18 0 0 0-4 38z"/><path d="M50 66V46M42 54l8-8 8 8" stroke="#67e8f9" stroke-width="3"/></svg>';
IC.wrench = '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="5" stroke-linecap="round"><path d="M64 14a20 20 0 0 0-22 26L16 66l18 18 26-26a20 20 0 0 0 26-22l-12 12-12-4-4-12z"/></svg>';
/* ===== 01-03 · Introducción animada ===== */
const PX = [240, 528, 816, 1104, 1392, 1680], PY = 560;
const INTRO1 = T => `${IBG}${HUD(T)}
 <div id="ta" style="position:absolute;left:0;right:0;top:330px;text-align:center;transform-origin:50% 0">
  <div style="font:600 26px JB;letter-spacing:10px;color:#67e8f9" id="tk">DIGITAL FORENSICS · UNAD</div>
  <div id="tt" style="font:700 132px/1 Chakra;color:#fff;letter-spacing:6px;margin-top:18px;text-shadow:0 0 40px rgba(34,211,238,.55)">&nbsp;</div>
  <div id="tl" style="height:4px;width:900px;margin:26px auto 0;background:linear-gradient(90deg,transparent,#22d3ee,#a78bfa,#22d3ee,transparent);box-shadow:0 0 24px #22d3ee;transform:scaleX(0)"></div>
  <div id="ts" style="font:600 40px Plex;color:#e6eefc;margin-top:26px;opacity:0">${T('Parte 2 · Docente — Adquisición forense de un medio de almacenamiento', 'Part 2 · Instructor — Forensic acquisition of a storage device')}</div></div>
 <div id="p1" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div class="card2" style="left:260px;top:300px;width:820px;height:420px;padding:0;overflow:hidden;background:#f3f4f6;color:#111;border-color:#22d3ee">
   <div style="padding:8px 14px;background:#e5e7eb;font:600 17px Plex">🔬 LAB03-2026-001 - Autopsy</div>
   <div id="pl1" style="font:500 17px/30px JB;white-space:pre;padding:6px 14px"></div>
   <div id="mag" style="position:absolute;left:60px;top:130px;width:130px;height:130px;border-radius:50%;border:5px solid #22d3ee;box-shadow:0 0 30px #22d3ee,inset 0 0 30px rgba(34,211,238,.35);background:rgba(34,211,238,.08)"><div style="position:absolute;right:-46px;bottom:-30px;width:60px;height:12px;background:#22d3ee;transform:rotate(45deg);border-radius:6px"></div></div></div>
  <div style="position:absolute;left:260px;top:740px;font:700 28px Chakra;color:#fff">${T('Parte 1 · El estudiante analiza la imagen', 'Part 1 · The student analyzes the image')}</div>
  <svg style="position:absolute;left:1090px;top:380px" width="200" height="200" viewBox="0 0 200 200"><path id="rarr" d="M10 170 C 60 20, 140 20, 190 110" fill="none" stroke="#a78bfa" stroke-width="6" stroke-dasharray="400" stroke-dashoffset="400" stroke-linecap="round"/></svg>
  <div id="q1" class="card2" style="left:1300px;top:330px;width:440px;padding:30px;opacity:0;visibility:hidden;border-color:#a78bfa;box-shadow:0 0 40px rgba(167,139,250,.35)"><div style="font:700 90px Chakra;color:#a78bfa;line-height:1">?</div><div style="font:700 34px/1.2 Chakra;color:#fff;margin-top:10px">${T('¿Cómo se adquirió esta imagen?', 'How was this image acquired?')}</div></div></div>
 <svg id="pipe" style="position:absolute;left:0;top:0;opacity:0" width="1920" height="1080"><path id="pl" d="M${PX[0]} ${PY - 20} L${PX[5]} ${PY - 20}" stroke="#22d3ee" stroke-width="4" stroke-dasharray="1440" stroke-dashoffset="1440" style="filter:drop-shadow(0 0 8px #22d3ee)"/></svg>
 ${[[IC.wrench, T('Escenario', 'Scenario'), T('fabricar', 'build')], [IC.usb, T('Grabar', 'Write'), T('USB real', 'real USB')], [IC.vm, 'CAINE', 'VirtualBox'], [IC.lock, T('Bloquear', 'Block'), T('escritura', 'writes')], [IC.disk, 'Guymager', 'E01'], [IC.chain, T('Custodia', 'Custody'), T('cadena', 'chain')]].map((n, i) => NODE('n' + i, PX[i], PY, n[0].replace(/width="1\d\d" height="1\d\d"/, 'width="86" height="86"'), n[1], n[2])).join('')}
 <div id="ph" style="position:absolute;left:0;right:0;top:200px;text-align:center;font:700 54px Chakra;color:#fff;opacity:0;visibility:hidden">${T('Cómo se preparó la evidencia', 'How the evidence was prepared')}</div>`;
const PROWS = ['📁 Documentos      66   2026-11-19 18:47:02', '✖ Base_Clientes…   69   Unallocated', '📁 Personal        70   foto_familia.jpg', '   nota.txt:clave  74   10 bytes', '   paquete_entrega 75   Encryption Detected', '📁 Fotos           64   EXIF · GPS', 'vol2 NTFS 2048-2097151 · USB_CMENDEZ', 'SHA256 fd02ba82…0dcaf99d17991'];
S.push({ html: INTRO1, frame: a => {
  ibg(a, 0); const c1 = a.c(1), c2 = a.c(2), e2 = a.ce(2), sp = e2 - c2;
  const dv = a.prog(.03, Math.max(.06, a.c(0) + .02)); const tt = gid('tt'); if (tt) tt.innerHTML = DEC(a.T('LABORATORIO 03', 'LAB 03'), dv, Math.floor(a.p * 18));
  a.set('#tl', 'transform', `scaleX(${a.ease(a.c(0), a.c(0) + .06).toFixed(3)})`); a.set('#ts', 'opacity', a.ease(a.c(0) + .03, a.c(0) + .08).toFixed(3)); a.set('#tk', 'opacity', a.ease(0, .04).toFixed(3));
  const out = a.ease(c1 - .03, c1 + .01); a.set('#ta', 'opacity', (1 - out).toFixed(3)); a.set('#ta', 'transform', `scale(${(1 + .25 * out).toFixed(3)})`);
  a.show('#p1', c1, c2, 'up'); const k = Math.floor(a.p * 1.5); const pl = gid('pl1'); if (pl) pl.textContent = PROWS.map((r, i) => PROWS[(i + k) % PROWS.length]).join('\n');
  const mg = a.prog(c1, c2); a.set('#mag', 'transform', `translate(${(Math.sin(mg * 6.3) * 220 + 240).toFixed(0)}px,${(Math.cos(mg * 4) * 60).toFixed(0)}px)`);
  a.set('#rarr', 'strokeDashoffset', (400 * (1 - a.ease(c1 + (c2 - c1) * .5, c1 + (c2 - c1) * .8))).toFixed(0)); a.show('#q1', c1 + (c2 - c1) * .7, c2, 'pop');
  a.show('#ph', c2, null, 'up'); const ks = [.1, .3, .45, .6, .72, .86].map(f => c2 + sp * f);
  a.set('#pipe', 'opacity', a.ease(c2, c2 + .03).toFixed(3)); a.set('#pl', 'strokeDashoffset', (1440 * (1 - a.ease(ks[0], ks[5]))).toFixed(0));
  ks.forEach((kk, i) => { a.show('#n' + i, kk, null, 'pop'); a.set('#n' + i + 'r', 'transform', `rotate(${(a.p * 30 * (i % 2 ? -1 : 1)).toFixed(1)}deg)`); });
} });
const INTRO2 = T => `${IBG}${HUD(T)}
 <div id="who" style="position:absolute;inset:0">
  <div style="position:absolute;left:330px;top:330px;width:300px;text-align:center"><div style="width:240px;height:240px;margin:0 auto;border-radius:50%;display:grid;place-items:center;border:2px solid #22d3ee;box-shadow:0 0 40px rgba(34,211,238,.4);background:rgba(7,14,30,.9)">${IC.user('#22d3ee')}</div><div style="font:700 34px Chakra;color:#fff;margin-top:18px">${T('Docente', 'Instructor')}</div></div>
  <div style="position:absolute;left:1290px;top:330px;width:300px;text-align:center"><div style="width:240px;height:240px;margin:0 auto;border-radius:50%;display:grid;place-items:center;border:2px solid #a78bfa;box-shadow:0 0 40px rgba(167,139,250,.4);background:rgba(7,14,30,.9)">${IC.user('#a78bfa')}</div><div style="font:700 34px Chakra;color:#fff;margin-top:18px">${T('Estudiante', 'Student')}</div></div>
  <svg style="position:absolute;left:0;top:0" width="1920" height="1080"><path id="bm1" d="M630 450 L840 450" stroke="#22d3ee" stroke-width="4" stroke-dasharray="14 12"/><path id="bm2" d="M1080 450 L1290 450" stroke="#a78bfa" stroke-width="4" stroke-dasharray="14 12"/></svg>
  <div style="position:absolute;left:840px;top:330px;width:240px;height:240px"><div id="cr1" style="position:absolute;inset:0;border-radius:50%;border:3px solid transparent;border-top-color:#22d3ee;border-bottom-color:#a78bfa"></div><div style="position:absolute;inset:0;display:grid;place-items:center">${IC.usb}</div></div></div>
 <div id="fail" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div class="card2" style="left:300px;top:300px;width:560px;height:360px;padding:30px;text-align:center;border-color:#f87171"><div style="font:700 30px Chakra;color:#f87171">${T('Intento 1', 'Attempt 1')} · Windows</div><div style="font:800 140px Plex;color:#f87171;line-height:1.3">✖</div><div style="font:600 22px Plex;color:#e6eefc">${T('evidencia contaminada', 'contaminated evidence')}</div></div>
  <div style="position:absolute;left:880px;top:450px;font:700 70px Plex;color:#22d3ee">➜</div>
  <div class="card2" id="ok2" style="left:1060px;top:300px;width:560px;height:360px;padding:30px;text-align:center;border-color:#34d399;opacity:0"><div style="font:700 30px Chakra;color:#34d399">${T('Intento 2', 'Attempt 2')} · CAINE</div><div style="font:800 140px Plex;color:#34d399;line-height:1.3">✔</div><div style="font:600 22px Plex;color:#e6eefc">Verified &amp; ok</div></div></div>`;
S.push({ html: INTRO2, frame: a => {
  ibg(a, 26); const c1 = a.c(1);
  a.show('#who', 0, c1, 'fade'); a.set('#bm1', 'strokeDashoffset', `${(-a.p * 60).toFixed(0)}`); a.set('#bm2', 'strokeDashoffset', `${(a.p * 60).toFixed(0)}`); a.set('#cr1', 'transform', `rotate(${(a.p * 90).toFixed(1)}deg)`);
  a.show('#fail', c1, null, 'pop'); a.set('#ok2', 'opacity', a.ease(c1 + (a.ce(1) - c1) * .5, c1 + (a.ce(1) - c1) * .6).toFixed(2));
} });
const INTRO3 = T => `${IBG}${HUD(T)}
 <div id="g0" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div style="position:absolute;left:0;right:0;top:150px;text-align:center;font:700 52px Chakra;color:#fff">${T('1 · Conceptos de adquisición', '1 · Acquisition concepts')}</div>
  <div style="position:absolute;left:310px;top:330px;width:1300px;display:grid;grid-template-columns:repeat(40,1fr);gap:4px">${Array.from({ length: 160 }, (_, i) => `<div id="cs${i}" style="height:30px;border-radius:3px;background:#1e293b"></div>`).join('')}</div>
  <div style="position:absolute;left:0;right:0;top:530px;text-align:center;font:600 28px JB;color:#67e8f9">${T('bit a bit · todos los sectores', 'bit by bit · every sector')}</div></div>
 <div id="g1" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div style="position:absolute;left:0;right:0;top:150px;text-align:center;font:700 52px Chakra;color:#fff">${T('2 · Escenario e intento fallido', '2 · Scenario and failed attempt')}</div>
  ${[[IC.wrench, T('Fabricar', 'Build'), '#22d3ee'], [IC.usb, 'Rufus · Windows ✖', '#f87171']].map((n, i) => `<div class="card2" id="f${i}" style="left:${460 + i * 560}px;top:320px;width:440px;padding:30px;text-align:center;opacity:0;visibility:hidden;border-color:${n[2]}">${n[0]}<div style="font:700 30px Chakra;color:#fff;margin-top:10px">${n[1]}</div></div>`).join('')}</div>
 <div id="g2" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div style="position:absolute;left:0;right:0;top:150px;text-align:center;font:700 52px Chakra;color:#fff">${T('3 · Sanear · grabar · bloquear · adquirir', '3 · Wipe · write · block · acquire')}</div>
  ${[['0000', T('Sanear', 'Wipe')], ['dd', T('Grabar', 'Write')], ['RO=1', T('Bloquear', 'Block')], ['E01', 'Guymager']].map((n, i) => `<div class="card2" id="s${i}" style="left:${230 + i * 380}px;top:330px;width:330px;height:240px;padding:30px;text-align:center;opacity:0;visibility:hidden"><div style="font:800 56px JB;color:#22d3ee">${n[0]}</div><div style="font:700 28px Chakra;color:#fff;margin-top:20px">${n[1]}</div></div>`).join('')}</div>
 <div id="g3" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div style="position:absolute;left:0;right:0;top:150px;text-align:center;font:700 52px Chakra;color:#fff">${T('4 · Sellar · custodiar · lecciones', '4 · Seal · custody · lessons')}</div>
  ${[['#', 'MD5 · SHA-1 · SHA-256'], ['⛓', T('Cadena de custodia', 'Chain of custody')], ['💡', T('Lecciones', 'Lessons')]].map((n, i) => `<div class="card2" id="l${i}" style="left:${300 + i * 460}px;top:330px;width:400px;padding:30px;text-align:center;opacity:0;visibility:hidden"><div style="font:700 60px Plex;color:#a78bfa">${n[0]}</div><div style="font:700 26px Chakra;color:#fff;margin-top:12px">${n[1]}</div></div>`).join('')}</div>
 <div id="g4" style="position:absolute;inset:0;opacity:0;visibility:hidden;display:grid;place-items:center"><div id="go" style="font:700 140px Chakra;color:#fff;letter-spacing:8px;text-shadow:0 0 50px #22d3ee">&nbsp;</div></div>
 <div id="flash" style="position:absolute;inset:0;background:#e0faff;opacity:0;pointer-events:none"></div>`;
S.push({ html: INTRO3, frame: a => {
  ibg(a, 44); const c = [0, 1, 2, 3, 4].map(a.c), e4 = a.ce(4);
  a.show('#g0', .01, c[1], 'up'); const cp = a.prog(.02, c[1] - .02); for (let i = 0; i < 160; i++) a.set('#cs' + i, 'background', i / 160 < cp ? (rnd(i, 2) > .85 ? '#a78bfa' : '#22d3ee') : '#1e293b');
  a.show('#g1', c[1], c[2], 'up'); a.show('#f0', c[1] + .01, null, 'pop'); a.show('#f1', c[1] + (c[2] - c[1]) * .5, null, 'pop');
  a.show('#g2', c[2], c[3], 'up'); for (let i = 0; i < 4; i++) a.show('#s' + i, c[2] + (c[3] - c[2]) * (.1 + i * .2), null, 'pop');
  a.show('#g3', c[3], c[4], 'up'); for (let i = 0; i < 3; i++) a.show('#l' + i, c[3] + .01 + i * (c[4] - c[3]) * .25, null, 'pop');
  a.show('#g4', c[4], null, 'fade'); const go = gid('go'); if (go) go.innerHTML = DEC(a.T('COMENCEMOS', "LET'S BEGIN"), a.prog(c[4], e4), Math.floor(a.p * 18)); a.set('#go', 'transform', `scale(${(1 + .15 * a.prog(c[4], 1)).toFixed(3)})`);
  const fl = a.prog(e4 + .005, 1); a.set('#flash', 'opacity', (fl < .5 ? fl * .9 : (1 - fl) * .9).toFixed(3));
} });

/* ===== 04 · Conceptos ===== */
S.push({ html: T => `${bgCyber}${KICK(T('A · Conceptos de adquisición', 'A · Acquisition concepts'), 100)}
  ${[[T('Imagen bit a bit', 'Bit-by-bit image'), T('Todos los sectores: libres y borrados incluidos. No es una copia de archivos.', 'Every sector, free and deleted ones included. Not a file copy.'), '#22d3ee'], [T('Bloqueo de escritura', 'Write blocking'), T('El equipo del analista no puede escribir en la evidencia.', 'The analyst\'s computer cannot write to the evidence.'), '#a78bfa'], ['E01 · EWF', T('Datos comprimidos + datos del caso + hash del medio.', 'Compressed data + case details + media hash.'), '#4ade80']].map((c, i) => `<div class="card2" id="c${i}" style="left:${150 + i * 550}px;top:260px;width:510px;height:420px;padding:30px;opacity:0;visibility:hidden;border-color:${c[2]}"><div style="height:120px;display:grid;place-items:center">${[IC.disk, IC.lock, IC.file.replace('.MEM', '.E01')][i]}</div><div style="font:700 32px Chakra;color:${c[2]};margin-top:10px">${c[0]}</div><div style="font:500 23px/1.45 Plex;color:#e6eefc;margin-top:10px">${c[1]}</div></div>`).join('')}`,
  frame: a => { a.show('#c0', a.c(0), null, 'pop'); a.show('#c1', a.c(1), null, 'pop'); a.show('#c2', a.c(2), null, 'pop'); } });
S.push({ html: T => `${bgCyber}${KICK(T('Verificar · medio estéril · ISO/IEC 27037', 'Verify · sterile media · ISO/IEC 27037'), 100)}
  <div class="card2" id="v" style="left:150px;top:240px;width:780px;padding:26px 30px;opacity:0;visibility:hidden"><div style="font:700 28px Chakra;color:#22d3ee">${T('Verificación de Guymager', 'Guymager verification')}</div>${['MD5', 'SHA-1', 'SHA-256'].map((h, i) => `<div style="display:grid;grid-template-columns:110px 1fr 1fr 1fr;gap:10px;margin-top:14px;font:600 19px JB;color:#e6eefc"><b style="color:#9fb3d6">${h}</b><span>${T('fuente', 'source')} ✔</span><span>${T('imagen', 'image')} ✔</span><span>${T('verificación', 'verify')} ✔</span></div>`).join('')}</div>
  <div class="card2" id="z" style="left:990px;top:240px;width:780px;padding:26px 30px;opacity:0;visibility:hidden"><div style="font:700 28px Chakra;color:#a78bfa">${T('Medio estéril', 'Sterile media')}</div><div style="display:grid;grid-template-columns:repeat(24,1fr);gap:3px;margin-top:16px">${Array.from({ length: 96 }, (_, i) => `<div id="zz${i}" style="height:22px;border-radius:2px;background:${rnd(i, 5) > .5 ? '#f87171' : '#fbbf24'};font:600 10px JB;color:#111;display:grid;place-items:center"></div>`).join('')}</div></div>
  <div class="card2" id="iso" style="left:150px;top:620px;width:1620px;padding:26px 30px;opacity:0;visibility:hidden;border-color:#34d399"><div style="font:700 28px Chakra;color:#34d399">ISO/IEC 27037</div><div style="display:flex;gap:30px;margin-top:14px">${[T('Repetible', 'Repeatable'), T('Documentada', 'Documented'), T('Verificable', 'Verifiable')].map(x => `<div style="flex:1;padding:16px;border-radius:8px;background:rgba(15,23,42,.7);font:700 26px Plex;color:#fff;text-align:center">✔ ${x}</div>`).join('')}</div></div>`,
  frame: a => { a.show('#v', .02, null, 'up'); a.show('#z', a.c(1), null, 'up'); const zp = a.prog(a.c(1) + .03, a.c(2) - .02); for (let i = 0; i < 96; i++) { const on = i / 96 < zp; a.set('#zz' + i, 'background', on ? '#1e293b' : (rnd(i, 5) > .5 ? '#f87171' : '#fbbf24')); a.text('#zz' + i, on ? '0' : ''); a.set('#zz' + i, 'color', '#64748b'); } a.show('#iso', a.c(2), null, 'up'); } });

/* ===== 06 · Fabricar ===== */
const FAB = ['export TZ=America/Bogota LD_PRELOAD=/usr/lib/x86_64-linux-gnu/faketime/libfaketime.so.1', 'FAKETIME="@2026-11-17 14:03:27" ntfs-3g -o no_detach,streams_interface=windows /dev/loop0p1 /mnt/usb', 'cp Base_Clientes_CONFIDENCIAL.xlsx /mnt/usb/Documentos/', 'touch -m -d "2026-11-13 16:20:11" /mnt/usb/Documentos/Base_Clientes_CONFIDENCIAL.xlsx', 'umount /mnt/usb'];
S.push({ html: T => `${bgCyber}${KICK(T('B · Fabricar el escenario', 'B · Building the scenario'), 90)}
  <div style="position:absolute;left:150px;top:200px;width:1620px;height:100px;display:flex;border:2px solid #22d3ee;border-radius:10px;overflow:hidden" id="lay"><div style="width:10%;background:#a78bfa;display:grid;place-items:center;font:700 22px JB;color:#fff">MBR<br><span style="font-size:14px">0x4C414233</span></div><div style="flex:1;background:linear-gradient(90deg,#0e7490,#22d3ee);display:grid;place-items:center;font:700 26px Chakra;color:#fff">NTFS · USB_CMENDEZ · 1 GiB · LAB03_USB_SOSPECHOSO.img</div></div>
  ${LTERM('w1', 150, 350, 1620, 420, FAB.map((l, i) => `<div><span style="color:#4ade80">$ </span><span class="c" id="f${i}" style="color:#e6eefc"></span></div>`).join(''), T('Fabricación en Linux · ejemplo de un evento del guion', 'Built in Linux · one script event'))}
  <div class="card2" id="ck" style="left:1380px;top:90px;width:390px;padding:16px 22px;text-align:center;opacity:0;visibility:hidden"><div style="font:600 18px Plex;color:#9fb3d6">FAKETIME</div><div style="font:700 34px JB;color:#fbbf24">2026-11-17 14:03:27</div></div>`,
  frame: a => { a.win('#w1', .02); const k = a.c(1) - .04, sp = (a.ce(2) - k) / 5; FAB.forEach((l, i) => a.type('#f' + i, l, k + i * sp, k + (i + .8) * sp)); a.show('#ck', a.c(1), null, 'pop'); } });
S.push({ html: T => `${bgCyber}${KICK(T('Archivos del caso: todo ficticio', 'Case files: all fictitious'), 100)}
  ${[['📊', 'Informe_Ventas_Q3_2026.xlsx'], ['📊', 'Base_Clientes_CONFIDENCIAL.xlsx'], ['📊', 'Lista_Precios_2027.xlsx'], ['📄', 'Acta_reunion_comite.docx'], ['📷', 'IMG_20261118_153210.jpg · EXIF + GPS'], ['📷', 'IMG_20261110_081544.jpg'], ['📝', 'nota.txt + :clave'], ['🔒', 'paquete_entrega.zip · ZipCrypto']].map((f, i) => `<div class="card2" id="fl${i}" style="left:${150 + (i % 2) * 560}px;top:${230 + Math.floor(i / 2) * 110}px;width:520px;height:90px;padding:0 22px;display:flex;gap:16px;align-items:center;opacity:0;visibility:hidden"><span style="font-size:34px">${f[0]}</span><span style="font:600 20px JB;color:#fff">${f[1]}</span></div>`).join('')}
  ${CARD('lg', 1300, 230, 470, '📋 ' + T('Registro = hoja de respuestas', 'Log = answer sheet'), T('Cada evento con su entrada MFT y su hash.', 'Each event with its MFT entry and hash.'))}
  <div id="st" style="position:absolute;left:1300px;top:560px;width:470px;padding:20px 0;text-align:center;border:6px solid #f87171;border-radius:14px;color:#f87171;font:800 46px Chakra;letter-spacing:4px;transform:rotate(-8deg);background:rgba(40,5,5,.75);opacity:0;visibility:hidden">${T('FICTICIO', 'FICTITIOUS')}</div>`,
  frame: a => { for (let i = 0; i < 8; i++) a.show('#fl' + i, .03 + i * .04, null, 'left'); a.show('#lg', a.c(1), null, 'pop'); a.show('#st', a.c(2), null, 'pop'); } });

/* ===== 08 · Rufus ===== */
const R1 = G(80, 60, 1100, 1400, 735), R2 = G(1220, 50, 620, 760, 905);
S.push({ html: T => desk(['explorer'], `${IMG('i0', 'd01', R1)}${HB('h0', RR(R1, .53, .225, .73, .31))}${IMG('i1', 'd02', R2)}${HB('h1', RR(R2, .02, .3, .62, .5))}${IMG('i2', 'd03', R2)}${HB('h2', RR(R2, .02, .9, .97, .935))}
  ${TG('t1', 1240, 820, T('Hashes del molde: coinciden', 'Template hashes: match'), 'g')}`),
  frame: a => { a.win('#i0', .02); a.show('#h0', .06, a.c(1)); a.win('#i1', a.c(1), a.c(2) + .02); a.show('#h1', a.c(1) + .05, a.c(2)); a.show('#t1', a.c(1) + .08, a.c(2), 'up'); a.win('#i2', a.c(2)); a.show('#h2', a.c(2) + .05);
    a.cam([[0, 640, 400, 1.2], [a.c(1) - .02, 640, 400, 1.2], [a.c(1) + .02, 1530, 420, 1.4], [.99, 1530, 520, 1.3]]); } });
const W4 = G(120, 60, 1300, 1400, 735);
S.push({ html: T => desk(['explorer'], `${IMG('i0', 'd04', W4)}${HB('h0', RR(W4, .53, .225, .73, .31), 'bad')}
  <div class="card2" id="cl" style="left:1050px;top:560px;width:800px;padding:24px 28px;opacity:0;visibility:hidden;border-color:#f87171;z-index:9"><div style="font:700 26px Chakra;color:#f87171">⚠ ${T('Windows escribió en la evidencia', 'Windows wrote to the evidence')}</div><div style="font:500 20px Plex;color:#e6eefc;margin-top:6px">System Volume Information · WPSettings.dat · IndexerVolumeGuid</div>
   <div style="display:flex;gap:10px;margin-top:18px">${Array.from({ length: 10 }, (_, i) => `<div id="k${i}" style="flex:1;height:50px;border-radius:6px;background:${i === 4 || i === 5 ? '#22d3ee' : '#334155'};display:grid;place-items:center;font:600 13px JB;color:#fff">${i === 4 ? '32871' : i === 5 ? '32872' : ''}</div>`).join('')}</div><div id="lost" style="font:600 20px Plex;color:#fbbf24;margin-top:12px;opacity:0">${T('Clústeres de la base de clientes borrada → sobrescritos', 'Clusters of the deleted customer database → overwritten')}</div></div>`),
  frame: a => { a.win('#i0', 0); a.show('#h0', .05); a.show('#cl', a.c(1), null, 'up'); const ow = a.u > a.c(2); a.set('#k4', 'background', ow ? '#f87171' : '#22d3ee'); a.set('#k5', 'background', ow ? '#f87171' : '#22d3ee'); a.set('#lost', 'opacity', a.ease(a.c(2), a.c(2) + .04).toFixed(2)); } });

/* ===== 10-13 · VirtualBox y CAINE ===== */
const V5 = G(140, 80, 900, 907, 627), V6 = G(1000, 120, 860, 1120, 452);
S.push({ html: T => desk(['explorer'], `${IMG('i0', 'd05', V5)}${HB('h0', RR(V5, .2, .24, .98, .29))}${HB('h1', RR(V5, .2, .32, .98, .37))}${IMG('i1', 'd06', V6)}${HB('h2', RR(V6, 0, .4, .26, .5))}
  ${CARD('c', 1000, 640, 860, 'CAINE-LAB03', T('Ubuntu 64 · 3072 MB · 2 CPU · sin disco duro · ISO caine13.0', 'Ubuntu 64 · 3072 MB · 2 CPU · no hard disk · ISO caine13.0'))}`),
  frame: a => { a.win('#i0', 0); a.show('#h0', a.c(1)); a.show('#h1', a.c(1) + .05); a.win('#i1', a.c(1) + .15); a.show('#h2', a.c(1) + .2); a.show('#c', a.c(1) + .25, null, 'up'); } });
const V7 = G(240, 60, 1440, 929, 585);
S.push({ html: T => desk(['explorer'], `${IMG('i0', 'd07', V7)}${HB('h0', RR(V7, .3, .33, .82, .38))}${TG('t0', RR(V7, .3, .4, 0, 0)[0], RR(V7, 0, .4, 0, 0)[1], 'evidencias → D:\\…\\evidencias_laboratorio\\USB · ' + T('sin automontar', 'no automount'), 'g')}`),
  frame: a => { a.win('#i0', 0); a.show('#h0', .1); a.show('#t0', .14, null, 'up'); a.cam([[0, 960, 540, 1], [.12, 960, 540, 1], [.16, 900, 330, 1.4], [.99, 900, 330, 1.4]]); } });
const V8 = G(200, 50, 1260, 1230, 710);
S.push({ html: T => desk(['explorer'], `${IMG('i0', 'd08', V8)}
  <div class="card2" id="bk" style="left:1250px;top:120px;width:600px;padding:22px 26px;opacity:0;visibility:hidden;border-color:#f87171;z-index:9;background:#000"><div style="font:600 20px JB;color:#f87171">[drm:vmw_host_printf [vmwgfx]] *ERROR*</div><div style="font:500 18px Plex;color:#e6eefc;margin-top:6px">VBox.log: Attempting fall back to NEM</div></div>
  ${CARD('fx', 1250, 380, 600, '✔ Start in compatibility mode', T('VMSVGA · ≈ 7 min hasta el escritorio', 'VMSVGA · ≈ 7 min to the desktop'), '#34d399')}`),
  frame: a => { a.win('#i0', 0); a.show('#bk', a.c(1), null, 'pop'); a.show('#fx', a.c(2), null, 'up'); } });
const V9 = G(240, 80, 1440, 1129, 528);
S.push({ html: T => desk(['explorer'], `${IMG('i0', 'd09', V9)}${HB('h0', RR(V9, .52, .43, .96, .49))}
  ${CARD('ff', 520, 760, 880, '★ ' + T('Mejor: filtro USB', 'Better: USB filter'), T('La memoria entra a CAINE desde el arranque, sin pasar por Windows.', 'The drive enters CAINE from boot, without going through Windows.'), '#34d399')}`),
  frame: a => { a.win('#i0', 0); a.show('#h0', .1); a.show('#ff', a.c(1), null, 'up'); } });

/* ===== 14 · Identificar ===== */
S.push({ html: T => desk(['term'], `${LTERM('w1', 100, 70, 1720, 560, lcmd('c1') + lcmd('c2') + lout('o2', ['NAME    SIZE RO TYPE FSTYPE   LABEL       MODEL        SERIAL', 'loop0   3,8G  1 loop squashfs', '<span id="sda">sda     7,5G  1 disk                      ProductCode  2150751120438771748</span>', '└─sda1 1023M  1 part ntfs     USB_CMENDEZ', 'sr0     3,9G  1 rom  iso9660  CAINE       VBOX CD-ROM']))}
  ${CARD('w', 400, 700, 1120, '⚠ ' + T('Confirmar el dispositivo antes de escribir', 'Confirm the device before writing'), T('Un dd al disco equivocado lo borra todo.', 'A dd to the wrong disk erases everything.'), '#f87171')}`),
  frame: a => { a.win('#w1', 0); a.type('#c1', 'setxkbmap latam', .03, a.c(0) + .08); a.type('#c2', 'lsblk -o NAME,SIZE,RO,TYPE,FSTYPE,LABEL,MODEL,SERIAL', a.c(0) + .1, a.c(0) + .3); a.lines('#o2', a.c(0) + .32, a.c(0) + .36); a.cls('#sda', 'hl', a.u > a.c(0) + .38); a.show('#w', a.c(1), null, 'up'); } });

/* ===== 15-17 · dd y bloqueo ===== */
const D10 = G(200, 60, 1520, 897, 547);
S.push({ html: T => desk(['term'], `${IMG('i0', 'd10', D10)}${HB('h0', RR(D10, 0, .62, 1, .7))}${HB('h1', RR(D10, 0, .72, 1, .76), 'bad')}${HB('h2', RR(D10, 0, .9, 1, .96))}
  ${TG('t1', 1000, 900, '8.053.063.680 bytes · 1340,63 s · 6,0 MB/s', 'g')}`),
  frame: a => { a.win('#i0', 0); a.show('#h0', a.c(0) + .05); a.show('#h1', a.c(2)); a.show('#h2', a.c(1)); a.show('#t1', a.c(1) + .03, null, 'up'); a.cam([[0, 960, 540, 1], [a.c(0) + .03, 960, 700, 1.35], [.99, 960, 760, 1.35]]); } });
const D11 = G(160, 120, 1600, 897, 382);
S.push({ html: T => desk(['term'], `${IMG('i0', 'd11', D11)}${HB('h0', RR(D11, 0, .08, 1, .34))}${HB('h1', RR(D11, 0, .48, 1, .64), 'v')}${HB('h2', RR(D11, 0, .67, 1, .82))}
  ${TG('t2', 1150, 820, T('Primer GiB idéntico al molde', 'First GiB identical to the template'), 'g')}${CARD('nw', 160, 860, 800, '🪟 ' + T('Windows no participó', 'Windows took no part'), '', '#34d399')}`),
  frame: a => { a.win('#i0', 0); a.show('#h0', a.c(0) + .04); a.show('#h1', a.c(1) - .02); a.show('#h2', a.c(1) + .1); a.show('#t2', a.c(1) + .12, null, 'up'); a.show('#nw', a.c(2), null, 'up'); } });
const D12 = G(160, 80, 1600, 897, 382);
S.push({ html: T => desk(['term'], `${IMG('i0', 'd12', D12)}${HB('h0', RR(D12, 0, .08, .9, .3))}${HB('h1', RR(D12, .0, .48, .25, .6))}${TG('t1', RR(D12, .26, .5, 0, 0)[0], RR(D12, 0, .5, 0, 0)[1], 'RO = 1 → ' + T('solo lectura', 'read-only'), 'g')}
  ${CARD('hp', 300, 800, 1320, '⚠ ' + T('Conectada en caliente: puede quedar RO=0', 'Hot-plugged: it may stay RO=0'), T('CAINE protege los discos presentes al arrancar. Compruébelo siempre.', 'CAINE protects the disks present at boot. Always check.'), '#fbbf24')}`),
  frame: a => { a.win('#i0', 0); a.show('#h0', a.c(0) + .04); a.show('#h1', a.c(1)); a.show('#t1', a.c(1) + .03, null, 'up'); a.show('#hp', a.c(2), null, 'up'); a.cam([[0, 960, 440, 1.1], [a.c(1) - .02, 960, 440, 1.1], [a.c(1) + .02, 600, 360, 1.5], [a.c(2) - .02, 600, 360, 1.5], [a.c(2) + .02, 960, 540, 1]]); } });
S.push({ html: T => `${bgCyber}${KICK(T('Software o hardware', 'Software or hardware'), 100)}
  ${CARD('s', 150, 260, 780, '💻 ' + T('Por software', 'Software'), T('blockdev --setro · protege contra el sistema operativo · depende de que el analista lo active y no lo quite.', 'blockdev --setro · protects against the OS · depends on the analyst turning it on and not removing it.'), '#fbbf24')}
  ${CARD('h', 990, 260, 780, '🔌 ' + T('Por hardware', 'Hardware'), T('Un bloqueador físico entre la USB y el equipo. Preferido en un caso real; su modelo va en la cadena de custodia.', 'A physical blocker between the USB and the computer. Preferred in a real case; its model goes in the chain of custody.'), '#34d399')}`,
  frame: a => { a.show('#s', .03, null, 'up'); a.show('#h', a.c(1), null, 'up'); } });

/* ===== 19-21 · Guymager ===== */
const GY = G(160, 80, 1600, 1002, 488);
S.push({ html: T => desk(['term'], `${IMG('i0', 'd13', GY)}${HB('h0', RR(GY, 0, .33, 1, .37))}
  <div class="ctx" id="cx" style="left:${RR(GY, .35, .37, 0, 0)[0]}px;top:${RR(GY, 0, .37, 0, 0)[1]}px;width:260px;opacity:0;visibility:hidden"><div class="on">Acquire image</div><div>Clone device</div><div>Abort</div><div>Info</div></div>
  ${TG('t0', 1000, 700, '/dev/sda · VendorCo ProductCode · 8,1 GB · Idle', 'g')}`),
  frame: a => { a.win('#i0', 0); a.show('#h0', a.c(1)); a.show('#t0', a.c(1) + .04, null, 'up'); const r = RR(GY, .35, .33, .4, .37); a.show('#cx', a.c(2), null, 'pop'); a.cur([[0, 900, 800], [a.c(2) - .06, r[0], r[1] + 10], [a.c(2) - .02, r[0], r[1] + 10, 1], [a.c(2) + .06, r[0] + 60, r[1] + 46], [a.c(2) + .1, r[0] + 60, r[1] + 46, 1], [.99, r[0] + 80, r[1] + 70]]); } });
const GF = G(460, 40, 1000, 659, 527);
S.push({ html: T => desk(['term'], `${IMG('i0', 'd14', GF)}${HB('h0', RR(GF, .0, .12, 1, .2))}${HB('h1', RR(GF, .0, .21, 1, .48))}${HB('h2', RR(GF, .0, .52, 1, .7), 'v')}${HB('h3', RR(GF, .0, .71, 1, .9))}
  ${TG('t3', 1480, 640, T('3 hashes + relectura + verificación', '3 hashes + reread + verify'), 'g')}${TG('t4', 1480, 260, T('Sin tildes: ASCII', 'No accents: ASCII'), 'v')}`),
  frame: a => { a.win('#i0', 0); a.show('#h0', .04, a.c(1)); a.show('#h1', .1, a.c(1) + .02); a.show('#h2', a.c(1), a.c(2) + .02); a.show('#h3', a.c(2)); a.show('#t3', a.c(2) + .03, null, 'up'); a.show('#t4', a.c(3), null, 'up');
    a.cam([[0, 960, 300, 1.3], [a.c(1) - .02, 960, 300, 1.3], [a.c(1) + .02, 960, 380, 1.3], [a.c(2) - .02, 960, 380, 1.3], [a.c(2) + .02, 960, 470, 1.3], [.99, 960, 470, 1.3]]); } });
S.push({ html: T => desk(['term'], `${IMG('i0', 'd15', GY)}${IMG('i1', 'd16', GY)}${HB('h0', RR(GY, .4, .33, .6, .37))}${HB('h1', RR(GY, .0, .91, .45, .95), 'v')}
  <div class="card2" id="tm" style="left:300px;top:760px;width:1320px;padding:20px 28px;opacity:0;visibility:hidden;z-index:9"><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;font:600 22px Plex;color:#e6eefc;text-align:center"><div>${T('Adquisición', 'Acquisition')}<br><b style="font:700 30px JB;color:#22d3ee">13 min 07 s</b></div><div>${T('Verificación', 'Verification')}<br><b style="font:700 30px JB;color:#22d3ee">12 min 59 s</b></div><div>E01<br><b style="font:700 30px JB;color:#22d3ee">15 MB</b></div></div></div>
  <div class="card2" id="utc" style="left:1260px;top:110px;width:600px;padding:20px 26px;opacity:0;visibility:hidden;border-color:#fbbf24;z-index:9"><div style="font:700 24px Chakra;color:#fbbf24">🕓 CAINE = UTC</div><div style="font:700 28px JB;color:#fff;margin-top:6px">20:07:08 UTC = 15:07:08 (UTC−5)</div></div>`),
  frame: a => { a.win('#i0', 0, a.c(1)); a.win('#i1', a.c(1)); a.show('#h0', a.c(1) + .02); a.show('#tm', a.c(2), a.c(4), 'up'); a.show('#h1', a.c(4)); a.show('#utc', a.c(4), null, 'pop'); } });

/* ===== 22-24 · Sellar y custodia ===== */
S.push({ html: T => desk(['term'], `${LTERM('w1', 70, 50, 1000, 420, lcmd('c1', '<span style="color:#f2a33a">caine@caine:~$ </span>') + lout('o1', ['ewfverify: SUCCESS', 'MD5 hash stored in file:     ' + M.md5, 'MD5 hash calculated over data: ' + M.md5]))}
  ${TERM('w2', 860, 300, 1000, 360, '<div><span class="p">PS D:\\…\\evidencias_laboratorio\\USB&gt; </span><span class="c" id="c2"></span></div>' + out('o2', ['SHA256  ' + F.sha256.toUpperCase().slice(0, 40) + '…']) + '<div><span class="p">PS D:\\…\\USB&gt; </span><span class="c" id="c3"></span></div>')}
  <div class="card2" id="hx" style="left:200px;top:700px;width:1520px;padding:22px 28px;opacity:0;visibility:hidden;border-color:#a78bfa"><div style="font:700 26px Chakra;color:#a78bfa">${E01}.hashes.txt</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:10px;font:600 18px JB;color:#e6eefc"><div>1 · ${T('Medio', 'Media')}<br>SHA-256 ${M.sha256.slice(0, 24)}…</div><div>2 · ${T('Archivo E01', 'E01 file')}<br>SHA-256 ${F.sha256.slice(0, 24)}…</div></div></div>`),
  frame: a => { a.win('#w1', 0); a.type('#c1', 'ewfverify ' + E01, .03, a.c(0) + .1); a.lines('#o1', a.c(0) + .12, a.c(0) + .16); a.win('#w2', a.c(0) + .18); a.type('#c2', 'Get-FileHash .\\' + E01 + ' -Algorithm SHA256', a.c(0) + .2, a.c(0) + .3); a.lines('#o2', a.c(0) + .31, a.c(0) + .32); a.type('#c3', 'attrib +r .\\' + E01, a.c(0) + .34, a.c(0) + .4); a.show('#hx', a.c(1), null, 'up'); } });
const COC = [['Entidad', 'Institution', 'UNAD · ECBTI · Maestría en Ciberseguridad · Digital Forensics 203028123'], ['Caso', 'Case', 'LAB03-2026-001 · fuga de información (ficticio)'], ['Responsable', 'Person in charge', 'Ing. Guillermo Otálora Luna'], ['Elemento físico', 'Physical item', 'USB VendorCo ProductCode · 8.053.063.680 bytes · serie 2150751120438771748'], ['Herramienta', 'Tool', 'Guymager 0.8.13 · CAINE 13.0 · VirtualBox 7.2.22'], ['Bloqueo', 'Blocking', 'Software: blockdev --setro (RO=1)'], ['Zona horaria', 'Time zone', '(UTC−05:00) Bogotá · CAINE registra en UTC'], ['Ubicación', 'Location', 'D:\\…\\evidencias_laboratorio\\USB\\ · copia en Google Drive (@unad.edu.co)']];
S.push({ html: T => `${desk(['word'], WIN('w1', 200, 30, 1520, 980, 'Cadena-de-Custodia-LAB03-2026-001.docx - Word', 'word', `<div class="wd"><div class="pg" style="width:1180px"><h3>${T('Registro de cadena de custodia · Caso LAB03-2026-001', 'Chain of custody record · Case LAB03-2026-001')}</h3>${COC.map((c, i) => `<div class="sec" id="cc${i}" style="display:grid;grid-template-columns:240px 1fr;gap:16px"><b>${T(c[0], c[1])}</b><span>${c[2]}</span></div>`).join('')}</div></div>`))}
  ${TG('nm', 1260, 120, T('Manual FGN · ISO/IEC 27037', 'FGN Manual · ISO/IEC 27037'), 'v')}`,
  frame: a => { a.win('#w1', 0); a.show('#nm', .05, null, 'up'); for (let i = 0; i < 8; i++) { const k = a.c(1) + i * (a.ce(1) - a.c(1)) / 8; a.set('#cc' + i, 'background', a.u > k && a.u < k + .07 ? 'rgba(65,165,238,.22)' : ''); } } });
const EVT = [['24‑11 14:29 → 15:01', 'Saneamiento y grabación del escenario', 'Wiping and writing the scenario', T0 => T0('cmp: idéntico', 'cmp: identical')], ['24‑11 15:01', 'Bloqueo de escritura (RO=1)', 'Write blocking (RO=1)', 'lsblk'], ['24‑11 15:07:08 → 15:33:15', 'Adquisición E01 con Guymager', 'E01 acquisition with Guymager', 'Verified & ok'], ['24‑11 15:36', 'Verificación independiente', 'Independent verification', 'ewfverify SUCCESS'], ['24‑11', 'USB rotulada y guardada · copia a Drive', 'USB labeled and stored · copy to Drive', T0 => T0('hash copia = original', 'copy hash = original')], [T0 => T0('(estudiante)', '(student)'), 'Recepción y verificación', 'Receipt and verification', T0 => T0('hashes coinciden', 'hashes match')]];
S.push({ html: T => `${bgCyber}${KICK(T('Registro de eventos (UTC−5)', 'Event log (UTC−5)'), 100)}
  ${EVT.map((e, i) => `<div class="card2" id="e${i}" style="left:150px;top:${200 + i * 112}px;width:1620px;height:94px;padding:0 30px;display:grid;grid-template-columns:380px 1fr 340px;gap:20px;align-items:center;opacity:0;visibility:hidden;${i === 5 ? 'border-color:#a78bfa' : ''}"><b style="font:700 22px JB;color:#22d3ee">${fT(e[0], T)}</b><span style="font:600 24px Plex;color:#fff">${T(e[1], e[2])}</span><span style="font:500 20px JB;color:#34d399">✔ ${fT(e[3], T).replace('&', '&amp;')}</span></div>`).join('')}`,
  frame: a => { for (let i = 0; i < 6; i++) a.show('#e' + i, .03 + i * (a.ce(0) - .05) / 6, null, 'left'); } });

/* ===== 25 · Publicar ===== */
S.push({ html: T => `${bgCyber}${KICK(T('I · Publicar la evidencia', 'I · Publishing the evidence'), 100)}
  <div class="card2" id="up" style="left:150px;top:240px;width:780px;padding:26px 30px;opacity:0;visibility:hidden"><div style="font:700 28px Chakra;color:#22d3ee">☁ Google Drive · @unad.edu.co · ${T('lector', 'viewer')}</div>${[E01, E01 + '.hashes.txt'].map(f => `<div style="margin-top:14px;padding:12px 16px;border-radius:8px;background:rgba(15,23,42,.7);font:600 20px JB;color:#fff">📄 ${f}</div>`).join('')}</div>
  <div class="card2" id="kp" style="left:990px;top:240px;width:780px;padding:26px 30px;opacity:0;visibility:hidden;border-color:#fbbf24"><div style="font:700 28px Chakra;color:#fbbf24">🔒 ${T('Se quedan con el docente', 'Kept by the instructor')}</div>${['.info (Guymager)', T('Molde LAB03_USB_SOSPECHOSO.img', 'Template LAB03_USB_SOSPECHOSO.img'), T('Registro de fabricación (hoja de respuestas)', 'Build log (answer sheet)'), T('USB física rotulada EV‑01', 'Physical USB labeled EV‑01')].map(f => `<div style="margin-top:14px;padding:12px 16px;border-radius:8px;background:rgba(15,23,42,.7);font:600 20px Plex;color:#fff">${f}</div>`).join('')}</div>`,
  frame: a => { a.show('#up', .03, null, 'up'); a.show('#kp', a.c(1), null, 'up'); } });

/* ===== 26-28 · Lecciones ===== */
S.push({ html: T => `${bgCyber}${KICK(T('J · Lecciones 1 y 2', 'J · Lessons 1 and 2'), 100)}
  ${CARD('a', 150, 240, 780, '1 · ' + T('Windows contaminó la imagen', 'Windows contaminated the image'), T('Solo con montar la USB. Se repitió todo en CAINE; la memoria no volvió a pasar por Windows.', 'Just by mounting the USB. Everything was redone in CAINE; the drive never went through Windows again.'), '#f87171')}
  ${CARD('b', 990, 240, 780, '2 · ' + T('En caliente: RO=0', 'Hot-plugged: RO=0'), T('Compruebe siempre la columna RO con lsblk y fuerce blockdev --setro.', 'Always check the RO column with lsblk and force blockdev --setro.'), '#fbbf24')}`,
  frame: a => { a.show('#a', .03, null, 'up'); a.show('#b', a.c(3), null, 'up'); } });
S.push({ html: T => `${bgCyber}${KICK(T('Lecciones 3, 4 y 5', 'Lessons 3, 4 and 5'), 100)}
  ${CARD('a', 150, 240, 520, '3 · ' + T('Pantalla negra', 'Black screen'), T('Hipervisor de Windows → modo compatibilidad.', 'Windows hypervisor → compatibility mode.'), '#38bdf8')}
  ${CARD('b', 700, 240, 520, '4 · UTC', T('Guymager registra en UTC: convertir a UTC−5.', 'Guymager logs in UTC: convert to UTC−5.'), '#a78bfa')}
  ${CARD('c', 1250, 240, 520, '5 · ' + T('Teclado', 'Keyboard'), 'setxkbmap latam', '#34d399')}`,
  frame: a => { a.show('#a', .03, null, 'up'); a.show('#b', a.c(1), null, 'up'); a.show('#c', a.c(2), null, 'up'); } });
S.push({ html: T => `${bgCyber}${KICK(T('Lecciones 6 y 7', 'Lessons 6 and 7'), 100)}
  ${CARD('a', 150, 240, 780, '6 · ' + T('Fecha interna de los Excel', 'Excel internal date'), T('openpyxl escribe la hora actual (24‑11). Ejercicio: el estudiante debe detectarla y reportarla.', 'openpyxl writes the current time (Nov 24). Exercise: the student must detect and report it.'), '#fbbf24')}
  ${CARD('b', 990, 240, 780, '7 · ' + T('Bloque de 4 KiB', '4 KiB block'), T('Cerca del final del medio · controlador flash de la USB · ajeno al caso.', 'Near the end of the media · USB flash controller · unrelated to the case.'), '#38bdf8')}`,
  frame: a => { a.show('#a', .03, null, 'up'); a.show('#b', a.c(2), null, 'up'); } });

/* ===== 29 · Cierre ===== */
const PHOTO = `<div id="pres" class="card2" style="left:1240px;top:200px;width:520px;padding:26px;text-align:center">
  <div style="width:300px;height:300px;margin:0 auto 18px;border-radius:50%;overflow:hidden;border:3px solid #22d3ee;box-shadow:0 0 40px rgba(34,211,238,.45);background:radial-gradient(circle at 50% 35%,#2b4a75,#0b1b33)"><img src="img/foto.jpg" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none'"></div>
  <div style="font:700 30px Chakra;color:#fff">Ing. Guillermo Otálora Luna</div>
  <div style="font:500 19px Plex;color:#9fb3d6;margin-top:6px">Digital Forensics · 203028123<br>Maestría en Ciberseguridad · UNAD</div></div>`;
const SUM = [['Fabricar el escenario con fechas coherentes', 'Build the scenario with consistent dates'], ['Sanear y grabar sin Windows', 'Wipe and write without Windows'], ['Bloquear y comprobar RO=1', 'Block and check RO=1'], ['Adquirir y verificar con Guymager', 'Acquire and verify with Guymager'], ['Sellar, custodiar y publicar', 'Seal, keep custody and publish']];
S.push({ html: T => `${bgCyber}${KICK(T('Laboratorio 03 completo', 'Lab 03 complete'), 100)}
  ${SUM.map((d, i) => `<div class="card2" id="d${i}" style="left:150px;top:${230 + i * 118}px;width:980px;height:96px;display:flex;align-items:center;gap:22px;padding:0 28px;opacity:0"><div style="font:700 38px Chakra;color:#34d399">✔</div><div style="font:600 27px Plex;color:#fff">${T(d[0], d[1])}</div></div>`).join('')}
  <div id="pw" style="opacity:0">${PHOTO}</div>`,
  frame: a => { for (let i = 0; i < 5; i++) a.show('#d' + i, .03 + i * .05, null, 'left'); a.show('#pw', a.c(0) + .2, null, 'pop'); } });

/* ===== Escenas para principiantes ===== */
const D30 = { html: T => `${bgCyber}${KICK(T('¿Qué significa adquirir?', 'What does acquiring mean?'), 100)}
  ${[['💾', 'USB'], ['🖴', T('Disco duro', 'Hard disk')], ['💳', T('Tarjeta SD', 'SD card')]].map((m, i) => `<div class="card2" id="m${i}" style="left:150px;top:${240 + i * 170}px;width:420px;height:140px;padding:20px;display:flex;gap:20px;align-items:center;opacity:0;visibility:hidden"><span style="font-size:60px">${m[0]}</span><b style="font:700 28px Plex;color:#fff">${m[1]}</b></div>`).join('')}
  <div id="ar" style="position:absolute;left:620px;top:420px;font:700 80px Plex;color:#22d3ee;opacity:0">➜</div>
  <div class="card2" id="img" style="left:780px;top:300px;width:460px;padding:30px;text-align:center;opacity:0;visibility:hidden">${IC.file.replace('.MEM', '.E01')}<div style="font:700 30px Chakra;color:#fff;margin-top:10px">${T('Imagen forense', 'Forensic image')}</div><div style="font:500 20px Plex;color:#9fb3d6">${T('copia exacta, sector por sector', 'exact copy, sector by sector')}</div></div>
  ${CARD('r', 1300, 300, 470, '🔒 ' + T('El original no se vuelve a tocar', 'The original is not touched again'), T('Todo el análisis se hace sobre la imagen.', 'All the analysis is done on the image.'), '#fbbf24')}`,
  frame: a => { for (let i = 0; i < 3; i++) a.show('#m' + i, a.c(1) + i * .05, null, 'left'); a.set('#ar', 'opacity', a.ease(a.c(2), a.c(2) + .04).toFixed(2)); a.show('#img', a.c(2), null, 'pop'); a.show('#r', a.c(3), null, 'up'); } };
const D31 = { html: T => `${bgCyber}${KICK(T('¿Qué es una máquina virtual?', 'What is a virtual machine?'), 100)}
  <div class="card2" id="pc" style="left:150px;top:240px;width:900px;height:600px;padding:20px;opacity:0;visibility:hidden"><div style="font:700 24px Chakra;color:#9fb3d6">${T('Su computador · Windows', 'Your computer · Windows')}</div>
   <div id="vm" style="position:absolute;left:120px;top:90px;width:660px;height:440px;border:3px solid #22d3ee;border-radius:10px;background:#000;box-shadow:0 0 30px rgba(34,211,238,.4);opacity:0"><div style="height:34px;background:#e5e7eb;color:#111;font:600 16px Plex;padding:6px 12px">CAINE-LAB03 [${T('Corriendo', 'Running')}] - Oracle VirtualBox</div><img src="img/d08.jpg" style="width:100%;height:calc(100% - 34px);object-fit:cover"></div></div>
  ${CARD('vb', 1110, 240, 660, '📦 VirtualBox', T('El programa gratuito que crea las máquinas virtuales.', 'The free program that creates virtual machines.'))}
  ${CARD('iso', 1110, 520, 660, '💿 ISO', T('Un archivo que contiene un disco completo: aquí, CAINE.', 'A file that contains a whole disc: here, CAINE.'), '#a78bfa')}`,
  frame: a => { a.show('#pc', a.c(1) - .02, null, 'up'); a.set('#vm', 'opacity', a.ease(a.c(1) + .05, a.c(1) + .1).toFixed(2)); a.show('#vb', a.c(2), null, 'left'); a.show('#iso', a.c(3), null, 'left'); } };
const D32 = { html: T => `${bgCyber}${KICK(T('Cómo leer la terminal de Linux', 'How to read the Linux terminal'), 100)}
  <div class="card2" style="left:150px;top:230px;width:1620px;padding:30px;background:#0b0b0b;border-color:#333"><div style="font:600 34px JB;color:#f2a33a"><span id="p1" style="padding:2px 4px">caine@caine:/mnt/evidencias$</span> <span id="p2" style="padding:2px 4px">sudo</span> lsblk</div></div>
  ${TG('l1', 150, 330, T('usuario @ equipo : carpeta actual', 'user @ computer : current folder'), 'g')}${TG('l2', 760, 330, T('sudo = como administrador', 'sudo = as administrator'), 'v')}
  <div class="card2" id="dk" style="left:150px;top:460px;width:780px;padding:26px 30px;opacity:0;visibility:hidden"><div style="font:700 28px Chakra;color:#22d3ee">${T('Nombres de discos', 'Disk names')}</div>${[['sda', T('primer disco', 'first disk')], ['sdb', T('segundo disco', 'second disk')], ['sda1', T('partición 1 del disco sda', 'partition 1 of disk sda')]].map(r => `<div style="display:flex;justify-content:space-between;margin-top:14px;padding:12px 16px;border-radius:8px;background:rgba(15,23,42,.7)"><b style="font:700 26px JB;color:#fff">/dev/${r[0]}</b><span style="font:500 22px Plex;color:#9fb3d6">${r[1]}</span></div>`).join('')}</div>
  <div class="card2" id="ro" style="left:990px;top:460px;width:780px;padding:26px 30px;opacity:0;visibility:hidden"><div style="font:700 28px Chakra;color:#a78bfa">RO = read only · ${T('solo lectura', 'read-only')}</div><div style="display:flex;justify-content:space-between;margin-top:20px;padding:16px;border-radius:8px;background:rgba(5,46,22,.7)"><b style="font:800 40px JB;color:#34d399">1</b><span style="font:600 24px Plex;color:#fff">🔒 ${T('protegido', 'protected')}</span></div><div style="display:flex;justify-content:space-between;margin-top:14px;padding:16px;border-radius:8px;background:rgba(69,10,10,.7)"><b style="font:800 40px JB;color:#f87171">0</b><span style="font:600 24px Plex;color:#fff">✎ ${T('escribible', 'writable')}</span></div></div>`,
  frame: a => { a.cls('#p1', 'hl', a.u > a.c(1) && a.u < a.c(2)); a.cls('#p2', 'hl', a.u > a.c(2) && a.u < a.c(3)); a.show('#l1', a.c(1), null, 'up'); a.show('#l2', a.c(2), null, 'up'); a.show('#dk', a.c(3), null, 'up'); a.show('#ro', a.c(4), null, 'up'); } };
const DDP = [['dd', T0 => T0('copia bytes', 'copies bytes')], ['if=/dev/zero', T0 => T0('origen: fuente infinita de ceros', 'source: endless zeros')], ['of=/dev/sda', T0 => T0('destino: la USB', 'destination: the USB')], ['bs=4M', T0 => T0('bloques de 4 MB', '4 MB blocks')], ['status=progress', T0 => T0('muestra el avance', 'shows progress')], ['conv=fsync', T0 => T0('asegura que todo quede escrito', 'ensures everything is written')]];
const D33 = { html: T => `${bgCyber}${KICK(T('El comando dd, parte por parte', 'The dd command, piece by piece'), 100)}
  <div class="card2" style="left:150px;top:230px;width:1620px;padding:30px;background:#0b0b0b;border-color:#333"><div style="font:600 34px JB;color:#f2a33a">sudo ${DDP.map((p, i) => `<span id="dp${i}" style="padding:2px 6px;border-radius:4px">${p[0]}</span>`).join(' ')}</div></div>
  ${DDP.map((p, i) => `<div class="card2" id="dx${i}" style="left:${150 + (i % 3) * 550}px;top:${400 + Math.floor(i / 3) * 190}px;width:510px;height:160px;padding:22px;opacity:0;visibility:hidden"><div style="font:700 28px JB;color:#22d3ee">${p[0]}</div><div style="font:500 22px Plex;color:#e6eefc;margin-top:8px">${fT(p[1], T)}</div></div>`).join('')}`,
  frame: a => { const ks = [a.c(0), a.c(1), a.c(1) + .08, a.c(2), a.c(2) + .1, a.c(2) + .2]; ks.forEach((k, i) => { a.show('#dx' + i, k, null, 'pop'); a.set('#dp' + i, 'background', a.u > k && a.u < k + .12 ? 'rgba(34,211,238,.35)' : ''); }); a.set('#dp1', 'background', a.u > a.c(3) ? 'rgba(34,211,238,.35)' : (a.u > ks[1] && a.u < ks[1] + .12 ? 'rgba(34,211,238,.35)' : '')); } };
const D34 = { html: T => `${bgCyber}${KICK(T('¿Qué es la cadena de custodia?', 'What is the chain of custody?'), 100)}
  <div style="position:absolute;left:150px;top:300px;width:1620px;display:flex;justify-content:space-between">${[['🧑‍💼', T('Recolecta', 'Collects')], ['🧪', T('Adquiere', 'Acquires')], ['🗄', T('Guarda', 'Stores')], ['🎓', T('Analiza', 'Analyzes')], ['⚖', T('Presenta', 'Presents')]].map((p, i) => `<div id="c${i}" style="width:240px;text-align:center;opacity:0"><div style="width:180px;height:180px;margin:0 auto;border-radius:50%;display:grid;place-items:center;font-size:70px;border:3px solid #22d3ee;background:rgba(7,14,30,.9)">${p[0]}</div><div style="font:700 26px Chakra;color:#fff;margin-top:12px">${p[1]}</div><div style="font:500 18px JB;color:#9fb3d6">${T('quién · cuándo · dónde · qué', 'who · when · where · what')}</div></div>`).join('')}</div>
  <div style="position:absolute;left:300px;top:390px;width:1320px;height:6px;background:#22d3ee;z-index:-1" id="ln"></div>
  <div class="tag g" id="sg" style="left:150px;top:620px;opacity:0;visibility:hidden">✍ ${T('Cada entrega queda firmada', 'Every handover is signed')}</div>
  ${CARD('br', 150, 720, 1620, '⛓✖ ' + T('Si falta un eslabón, la evidencia puede ser rechazada', 'If a link is missing, the evidence may be rejected'), '', '#f87171')}`,
  frame: a => { for (let i = 0; i < 5; i++) a.set('#c' + i, 'opacity', a.ease(a.c(1) + i * .05, a.c(1) + .04 + i * .05).toFixed(2)); a.show('#sg', a.c(2), null, 'up'); a.show('#br', a.c(3), null, 'up'); } };
S.splice(3, 0, D30); S.splice(10, 0, D31); S.splice(16, 0, D32); S.splice(17, 0, D33); S.splice(26, 0, D34);

window.SCENES = S;
}
