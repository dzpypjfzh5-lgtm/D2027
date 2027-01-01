/* Every picture in D2027 is hand-written SVG. Motifs share a 64x64 box. */
(function () {
  'use strict';
  const svg = (inner, vb) => '<svg viewBox="' + (vb || '0 0 64 64') + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + inner + '</svg>';
  const line = (d, w) => svg('<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="' + (w || 2.2) + '" stroke-linecap="round" stroke-linejoin="round"/>', '0 0 24 24');

  const M = {}; // 64x64 celebration & wrapping-paper motifs
  M.d20 = '<polygon points="32,4 57,18 57,46 32,60 7,46 7,18" fill="#6d28d9" stroke="#facc15" stroke-width="2.5"/><polygon points="32,12 50,43 14,43" fill="#8b5cf6" stroke="#fde047" stroke-width="1.8"/><path d="M32 4v8M57 18l-7 25M7 18l7 25M32 60l18-17M32 60 14 43M57 18 32 12 7 18" fill="none" stroke="#fde047" stroke-width="1.4" opacity=".8"/><text x="32" y="38" text-anchor="middle" font-family="Zilla Slab,Georgia,serif" font-weight="700" font-size="16" fill="#fff">20</text>';
  M.star = '<path d="m32 5 8 17.6 19.2 2.2-14.2 13.1 3.9 18.9L32 47.3 15.1 56.8 19 37.9 4.8 24.8 24 22.6z" fill="#facc15"/>';
  M.owl = '<ellipse cx="32" cy="37" rx="19" ry="21" fill="#7c5233"/><path d="M16 17l7 8-10 3zM48 17l-7 8 10 3z" fill="#5b3a22"/><ellipse cx="32" cy="44" rx="11" ry="12" fill="#e7d3b7"/><circle cx="24" cy="29" r="7" fill="#fff"/><circle cx="40" cy="29" r="7" fill="#fff"/><circle cx="24" cy="29" r="3.4" fill="#18122b"/><circle cx="40" cy="29" r="3.4" fill="#18122b"/><path d="m32 32 4 6-4 3-4-3z" fill="#f59e0b"/>';
  M.crown = '<path d="M7 47 5 20l13 11L26 9l6 18 6-18 8 22 13-11-2 27z" fill="#facc15"/><path d="M7 46h50v9H7z" fill="#ca8a04"/><circle cx="20" cy="50.5" r="2.6" fill="#ef4444"/><circle cx="32" cy="50.5" r="2.6" fill="#38bdf8"/><circle cx="44" cy="50.5" r="2.6" fill="#22c55e"/>';
  M.rocket = '<g transform="rotate(32 32 32)"><path d="M32 6c9 9 11 22 10 34H22c-1-12 1-25 10-34z" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/><path d="M22 31 12 42h10zM42 31l10 11H42z" fill="#ef4444"/><circle cx="32" cy="23" r="5" fill="#38bdf8" stroke="#1e293b" stroke-width="2"/><path d="M27 42h10l-5 14z" fill="#f59e0b"/></g>';
  M.skull = '<path d="M32 8c-13 0-22 9-22 21 0 7 3 13 9 16v9a4 4 0 0 0 4 4h18a4 4 0 0 0 4-4v-9c6-3 9-9 9-16 0-12-9-21-22-21z" fill="#f1f5f9" stroke="#1e1b4b" stroke-width="2"/><circle cx="23" cy="29" r="5.5" fill="#1e1b4b"/><circle cx="41" cy="29" r="5.5" fill="#1e1b4b"/><path d="m32 35-3 6h6z" fill="#1e1b4b"/><path d="M25 49v7M32 49v7M39 49v7" stroke="#1e1b4b" stroke-width="2.4" stroke-linecap="round"/>';
  M.buzzer = '<rect x="8" y="39" width="48" height="16" rx="5" fill="#1e293b"/><ellipse cx="32" cy="39" rx="22" ry="7" fill="#334155"/><path d="M15 37c0-13 7-21 17-21s17 8 17 21z" fill="#ef4444"/><ellipse cx="26" cy="24" rx="5" ry="2.8" fill="#fff" opacity=".4" transform="rotate(-24 26 24)"/>';
  M.stoat = '<ellipse cx="32" cy="40" rx="14" ry="18" fill="#b45309"/><ellipse cx="32" cy="43" rx="8" ry="12" fill="#fef3c7"/><circle cx="32" cy="22" r="11" fill="#b45309"/><circle cx="22" cy="14" r="4.5" fill="#b45309"/><circle cx="42" cy="14" r="4.5" fill="#b45309"/><circle cx="27.5" cy="21" r="2.2" fill="#18122b"/><circle cx="36.5" cy="21" r="2.2" fill="#18122b"/><ellipse cx="32" cy="26" rx="3" ry="2" fill="#18122b"/>';
  M.wand = '<path d="M10 54 44 20" stroke="#78350f" stroke-width="6" stroke-linecap="round"/><path d="M40 24 46 18" stroke="#facc15" stroke-width="6" stroke-linecap="round"/><path d="m49 8 2.2 4.8 5.2.6-3.9 3.5 1 5.1L49 19.5 44.5 22l1-5.1-3.9-3.5 5.2-.6z" fill="#fde047"/>';
  M.bus = '<rect x="7" y="16" width="50" height="32" rx="7" fill="#fee123" stroke="#18122b" stroke-width="2.4"/><rect x="12" y="21" width="11" height="11" rx="2" fill="#38bdf8"/><rect x="26.5" y="21" width="11" height="11" rx="2" fill="#38bdf8"/><rect x="41" y="21" width="11" height="11" rx="2" fill="#38bdf8"/><circle cx="19" cy="49" r="6" fill="#18122b"/><circle cx="19" cy="49" r="2.4" fill="#cbd5e1"/><circle cx="45" cy="49" r="6" fill="#18122b"/><circle cx="45" cy="49" r="2.4" fill="#cbd5e1"/>';
  M.flame = '<path d="M32 5C42 17 51 24 51 37a19 19 0 0 1-38 0c0-8 4-14 9-20-1 6 2 9 5 9-1-8 1-14 5-21z" fill="#f97316"/><path d="M32 23c6 7 10 11 10 18a10 10 0 0 1-20 0c0-5 4-10 10-18z" fill="#fde047"/>';
  M.heart = '<path d="M32 56C14 43 6 33 6 22 6 9 24 5 32 18 40 5 58 9 58 22c0 11-8 21-26 34z" fill="#ec4899"/>';
  M.mic = '<rect x="23" y="8" width="18" height="27" rx="9" fill="#e2e8f0" stroke="#18122b" stroke-width="2.5"/><path d="M23 18h18M23 24h18" stroke="#64748b" stroke-width="2"/><path d="M16 27a16 16 0 0 0 32 0M32 43v11M22 54h20" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>';

  /* Card art, one per game — clean white & gold tabletop icons on each game's rich accent card */
  const tile = (x, y, s, f, t, c) => '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" rx="3.5" fill="' + f + '"/>' + (t ? '<text x="' + (x + s / 2) + '" y="' + (y + s * .74) + '" font-size="' + s * .68 + '" text-anchor="middle" font-family="Zilla Slab,Georgia,serif" font-weight="700" fill="' + (c || '#18122b') + '">' + t + '</text>' : '');
  const G = {
    wordle: tile(3, 22, 18, '#fff', 'N') + tile(23, 22, 18, '#facc15', 'A', '#18122b') + tile(43, 22, 18, '#22c55e', 'T', '#fff') + '<text x="32" y="55" font-size="13" text-anchor="middle" font-family="Zilla Slab,Georgia,serif" font-weight="700" fill="#fff" opacity=".9">D20</text>',
    bonds: [[8, 12, '#facc15'], [35, 12, '#fff'], [8, 36, '#fff'], [35, 36, '#38bdf8']].map(([x, y, f]) => '<rect x="' + x + '" y="' + y + '" width="21" height="17" rx="4" fill="' + f + '"/>').join('') + '<circle cx="32" cy="32" r="7" fill="#be185d" stroke="#fff" stroke-width="2.5"/>',
    mini: '<rect x="6" y="6" width="52" height="52" rx="4" fill="#fff"/><path d="M6 6h10.4v10.4H6zM47.6 47.6H58V58H47.6zM26.8 26.8h10.4v10.4H26.8z" fill="#18122b"/><path d="M16.4 6v52M26.8 6v52M37.2 6v52M47.6 6v52M6 16.4h52M6 26.8h52M6 37.2h52M6 47.6h52" stroke="#18122b" stroke-width="1.3"/>',
    strands: '<path d="M9 12c12 13 26-7 25 8S7 33 13 43s32-10 42 10" fill="none" stroke="#fff" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>' + [[9, 12], [33, 15], [13, 38], [36, 40], [54, 52]].map(p => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#facc15"/>').join(''),
    boxofdoom: '<rect x="13" y="13" width="38" height="38" rx="3" fill="none" stroke="#fff" stroke-width="3.5"/><path d="M13 21 51 32 24 51 40 13" fill="none" stroke="#fde047" stroke-width="2.6" stroke-dasharray="4 4"/>' + [[13, 21], [51, 32], [24, 51], [40, 13], [13, 42], [40, 51], [24, 13]].map(p => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.8" fill="#fff" stroke="#18122b" stroke-width="2"/>').join(''),
    dome: '<polygon points="32,5 56,19 56,45 32,59 8,45 8,19" fill="none" stroke="#fff" stroke-width="3"/><rect x="17" y="17" width="30" height="30" rx="2" fill="#fff"/><path d="M17 17h7.5v7.5H17zM39.5 39.5H47V47h-7.5zM24.5 32h7.5v7.5h-7.5z" fill="#18122b"/><path d="M24.5 17v30M32 17v30M39.5 17v30M17 24.5h30M17 32h30M17 39.5h30" stroke="#18122b" stroke-width="1.2"/>',
    umactually: '<rect x="10" y="42" width="44" height="13" rx="4" fill="#18122b"/><path d="M17 42c0-11 6-18 15-18s15 7 15 18z" fill="#fee123"/><text x="32" y="19" text-anchor="middle" font-family="Zilla Slab,Georgia,serif" font-weight="700" font-size="14" fill="#fff">UM...</text>',
    quotes: '<path d="M8 13a7 7 0 0 1 7-7h34a7 7 0 0 1 7 7v24a7 7 0 0 1-7 7H27l-13 12v-12h-1a5 5 0 0 1-5-5z" fill="#fff"/><text x="32" y="34" text-anchor="middle" font-family="Zilla Slab,Georgia,serif" font-weight="700" font-size="34" fill="#15803d">“”</text><circle cx="51" cy="49" r="7" fill="#fee123"/>'
  };

  window.D20I = {
    svg: svg,
    motif: (n, extra) => svg((extra || '') + (M[n] || M.d20)),
    raw: M,
    game: n => svg(G[n]),
    back: line('M15 5l-7 7 7 7'),
    close: line('M6 6l12 12M18 6 6 18'),
    down: line('M6 9l6 6 6-6', 2.6),
    help: line('M9 9a3 3 0 1 1 4 2.8c-.7.3-1 1-1 1.7M12 17.2v.1'),
    more: line('M5 12h.01M12 12h.01M19 12h.01', 3.6),
    gear: line('M4 7h10M18 7h2M4 17h2M10 17h10M14 4.5v5M8 14.5v5'),
    chart: line('M5 20v-7M12 20V5M19 20V10', 3),
    clock: line('M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z'),
    dice: line('M12 2 20.5 7v10L12 22 3.5 17V7zM12 2v6M20.5 7 12 8 3.5 7M12 22l5-7H7z', 1.8),
    bulb: line('M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c1 1 1 1.5 1 2.5h6c0-1 0-1.5 1-2.5A6 6 0 0 0 12 3z'),
    shuffle: line('M20 11a8 8 0 0 0-14.5-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14.5 4L20 15M20 20v-5h-5'),
    del: line('M9 5h11v14H9l-6-7zM12 9.5l5 5M17 9.5l-5 5', 2),
    restart: line('M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5'),
    list: line('M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01', 2.4),
    tick: line('M5 13l4 4L19 7', 3),
    left: line('M14 6l-6 6 6 6', 2.6),
    right: line('M10 6l6 6-6 6', 2.6),
    share: line('M12 15V4M8 8l4-4 4 4M5 13v7h14v-7')
  };
})();
