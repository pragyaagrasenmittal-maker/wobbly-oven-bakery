/* Original SVG food illustrations — flat shapes, wonky faces, bright colours.
   Colours can be re-themed per use with CSS variables (e.g. style="--icing:#FFD84D"). */
(function () {
  const INK = '#1D1A2F';
  const svg = (vb, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" focusable="false">${inner}</svg>`;
  const face = (x, y, s = 1, c = INK, cheek = '#FF6F8E') =>
    `<g><circle cx="${x - 11 * s}" cy="${y}" r="${3.8 * s}" fill="${c}"/><circle cx="${x + 11 * s}" cy="${y}" r="${3.8 * s}" fill="${c}"/>` +
    `<path d="M${x - 7 * s} ${y + 8 * s}Q${x} ${y + 16 * s} ${x + 7 * s} ${y + 8 * s}" fill="none" stroke="${c}" stroke-width="${3 * s}" stroke-linecap="round"/>` +
    `<circle cx="${x - 20 * s}" cy="${y + 7 * s}" r="${5 * s}" fill="${cheek}" opacity=".55"/><circle cx="${x + 20 * s}" cy="${y + 7 * s}" r="${5 * s}" fill="${cheek}" opacity=".55"/></g>`;
  const burstPath = (cx, cy, R, r, n) => {
    let d = '';
    for (let i = 0; i < n * 2; i++) {
      const a = (Math.PI * i) / n - Math.PI / 2, rad = i % 2 ? r : R;
      d += (i ? 'L' : 'M') + (cx + rad * Math.cos(a)).toFixed(1) + ' ' + (cy + rad * Math.sin(a)).toFixed(1);
    }
    return d + 'Z';
  };
  const ell = (cx, cy, rx, ry, rot, fill) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx} ${cy})" fill="${fill}"/>`;

  const ART = {
    /* ---------- decor ---------- */
    burst: () => svg('0 0 200 200', `<path d="${burstPath(100, 100, 98, 80, 14)}" fill="var(--fill,#FF5A36)"/>`),
    sparkle: () => svg('0 0 100 100', `<path d="M50 0Q54 46 100 50Q54 54 50 100Q46 54 0 50Q46 46 50 0Z" fill="var(--fill,#FFC52E)"/>`),
    blob: () => svg('0 0 200 200', `<path d="M45 28C80-4 150 8 175 50c25 42 10 100-30 130-40 28-100 18-128-24C-10 98 10 58 45 28Z" fill="var(--fill,#FF9EC4)"/>`),
    squiggle: () => svg('0 0 240 30', `<path d="M0 15Q15 0 30 15T60 15T90 15T120 15T150 15T180 15T210 15T240 15" fill="none" stroke="var(--fill,#FFC52E)" stroke-width="7" stroke-linecap="round"/>`),
    wheat: () => svg('0 0 60 160',
      `<path d="M30 160V40" stroke="#B5651D" stroke-width="4" stroke-linecap="round"/>` +
      [0, 1, 2, 3, 4].map(i => ell(21, 52 + i * 20, 6, 13, -28, 'var(--fill,#E8A257)') + ell(39, 52 + i * 20, 6, 13, 28, 'var(--fill,#E8A257)')).join('') +
      ell(30, 26, 6, 15, 0, 'var(--fill,#E8A257)')),

    /* ---------- bakes ---------- */
    croissant: () => svg('0 0 200 150',
      ell(36, 108, 27, 18, -58, 'var(--c1,#E58A2B)') + ell(164, 108, 27, 18, 58, 'var(--c1,#E58A2B)') +
      ell(66, 78, 29, 23, -36, 'var(--c2,#F2A03D)') + ell(134, 78, 29, 23, 36, 'var(--c2,#F2A03D)') +
      ell(100, 68, 37, 31, 0, 'var(--c3,#FFB852)') +
      `<path d="M78 50Q100 40 122 50" fill="none" stroke="#FFD99A" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M26 98Q34 108 44 112M174 98Q166 108 156 112M56 66Q66 74 70 88M144 66Q134 74 130 88" fill="none" stroke="#C26F1D" stroke-width="3.5" stroke-linecap="round" opacity=".6"/>` +
      face(100, 74, 1)),

    donut: () => {
      let sc = '';
      for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; sc += `<circle cx="${(100 + 62 * Math.cos(a)).toFixed(1)}" cy="${(100 + 62 * Math.sin(a)).toFixed(1)}" r="14"/>`; }
      const sp = [[68, 60, 30, '#FFC52E'], [128, 50, -40, '#3A4BFF'], [152, 88, 70, '#6FDDB2'], [52, 98, -10, '#FFFFFF'], [150, 128, 20, '#FFC52E'], [56, 130, 60, '#3A4BFF'], [100, 38, 10, '#6FDDB2'], [132, 160, -50, '#FF5A36']]
        .map(([x, y, r, c]) => `<rect x="-7" y="-2.8" width="14" height="5.6" rx="2.8" fill="${c}" transform="translate(${x} ${y}) rotate(${r})"/>`).join('');
      return svg('0 0 200 200',
        `<circle cx="100" cy="100" r="82" fill="var(--dough,#E8A257)"/>` +
        `<g fill="var(--icing,#FF8FB1)"><circle cx="100" cy="100" r="64"/>${sc}</g>` + sp +
        `<circle cx="100" cy="100" r="26" fill="var(--hole,#FFF3DC)" stroke="var(--dough,#E8A257)" stroke-width="6"/>` +
        face(98, 148, .8));
    },

    cupcake: () => svg('0 0 200 220',
      `<path d="M50 118L150 118L134 204Q100 212 66 204Z" fill="var(--wrap,#3A4BFF)"/>` +
      `<path d="M70 120L76 206M92 120L94 209M114 120L112 209M136 120L128 206" stroke="#fff" stroke-opacity=".22" stroke-width="7"/>` +
      `<ellipse cx="100" cy="112" rx="60" ry="24" fill="var(--icing,#FF8FB1)"/>` +
      `<ellipse cx="100" cy="88" rx="45" ry="22" fill="var(--icing2,#FFB4CB)"/>` +
      `<ellipse cx="100" cy="66" rx="30" ry="18" fill="var(--icing,#FF8FB1)"/>` +
      `<circle cx="100" cy="44" r="12" fill="#FF3B3B"/><circle cx="96" cy="40" r="3.5" fill="#fff" opacity=".7"/><path d="M100 33Q104 22 114 18" fill="none" stroke="#2E7D4F" stroke-width="4" stroke-linecap="round"/>` +
      face(100, 160, 1, '#FFF3DC', '#FF9EC4')),

    loaf: () => svg('0 0 200 150',
      `<ellipse cx="100" cy="96" rx="88" ry="50" fill="var(--crust,#C97C3A)"/>` +
      `<ellipse cx="100" cy="80" rx="76" ry="38" fill="var(--top,#E8A862)"/>` +
      `<path d="M58 78Q76 48 98 74M92 70Q112 42 134 68M126 76Q142 56 152 80" fill="none" stroke="#FBE3BA" stroke-width="9" stroke-linecap="round"/>` +
      `<g fill="#FFF3DC" opacity=".75"><circle cx="46" cy="96" r="3"/><circle cx="154" cy="100" r="3"/><circle cx="72" cy="62" r="2.5"/><circle cx="128" cy="58" r="2.5"/></g>` +
      face(100, 112, 1)),

    baguette: () => svg('0 0 240 110',
      `<g transform="rotate(-14 120 55)"><rect x="14" y="30" width="212" height="48" rx="24" fill="var(--crust,#D99A4E)"/>` +
      `<rect x="20" y="33" width="200" height="22" rx="11" fill="#EDB868"/>` +
      [96, 124, 152, 180].map(x => `<path d="M${x} 36L${x + 14} 62" stroke="#FBE3BA" stroke-width="8" stroke-linecap="round"/>`).join('') +
      face(54, 54, .8) + `</g>`),

    cookie: () => svg('0 0 200 200',
      `<circle cx="100" cy="100" r="82" fill="var(--cookie,#D69A5A)"/>` +
      `<circle cx="100" cy="100" r="68" fill="none" stroke="#C0803F" stroke-width="3" stroke-dasharray="4 9" stroke-linecap="round"/>` +
      [[54, 60, 20], [140, 50, -30], [150, 118, 50], [60, 140, 10], [112, 150, 70], [96, 62, 0]]
        .map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="8" fill="var(--chip,#5A3425)" transform="rotate(${r} ${x} ${y})"/>`).join('') +
      `<circle cx="172" cy="34" r="38" fill="var(--hole,#FFF3DC)"/>` +
      face(92, 100, 1)),

    roll: () => svg('0 0 200 200',
      `<circle cx="100" cy="100" r="84" fill="var(--dough,#F0B676)"/>` +
      [64, 46, 28, 10].map((r, i) => `<circle cx="100" cy="100" r="${r}" fill="none" stroke="#B5651D" stroke-width="9" stroke-linecap="round" stroke-dasharray="${[260, 170, 100, 40][i]} 22"/>`).join('') +
      `<path d="M30 86Q56 62 80 90T128 84T172 108" fill="none" stroke="#FFFAEE" stroke-width="11" stroke-linecap="round"/>` +
      `<path d="M44 130Q70 112 96 134T150 132" fill="none" stroke="#FFFAEE" stroke-width="10" stroke-linecap="round"/>` +
      `<circle cx="100" cy="106" r="30" fill="#FFF3DC"/>` + face(100, 102, .85)),

    cake: () => svg('0 0 200 200',
      `<rect x="28" y="74" width="144" height="100" rx="16" fill="#6B3A2A"/>` +
      `<rect x="28" y="116" width="144" height="16" fill="#FFF3DC"/>` +
      `<path d="M22 84Q22 60 48 60H152Q178 60 178 84V92Q170 92 168 104Q166 116 156 108Q150 94 140 102Q132 108 128 118Q122 124 116 106Q110 92 98 98Q88 104 84 116Q78 122 72 106Q66 94 56 100Q46 106 44 112Q36 116 34 98Q28 96 22 92Z" fill="var(--icing,#FF8FB1)"/>` +
      `<circle cx="100" cy="46" r="13" fill="#FF3B3B"/><circle cx="95" cy="41" r="4" fill="#fff" opacity=".7"/>` +
      face(100, 152, 1, '#FFF3DC', '#FF9EC4')),

    bowl: () => svg('0 0 220 180',
      `<ellipse class="dough" cx="110" cy="84" rx="62" ry="46" fill="#FFFAEE"/>` +
      `<path d="M18 92H202Q202 172 110 172Q18 172 18 92Z" fill="var(--bowl,#3A4BFF)"/>` +
      `<rect x="10" y="84" width="200" height="16" rx="8" fill="#2938D8"/>` +
      `<g fill="#FFFAEE" opacity=".8"><circle cx="40" cy="70" r="3"/><circle cx="176" cy="64" r="4"/><circle cx="190" cy="80" r="2.5"/></g>` +
      face(110, 128, 1, '#FFF3DC', '#FF9EC4')),

    /* ---------- characters ---------- */
    oven: () => svg('0 0 220 250',
      `<g class="steam" fill="none" stroke="var(--steam,#B9A6FF)" stroke-width="7" stroke-linecap="round"><path d="M70 30Q58 18 70 8"/><path d="M110 28Q98 14 110 2"/><path d="M150 30Q138 18 150 8"/></g>` +
      `<rect x="20" y="40" width="180" height="186" rx="30" fill="var(--oven,#FF5A36)"/>` +
      `<rect x="20" y="40" width="180" height="52" rx="30" fill="#E8421F"/><rect x="20" y="70" width="180" height="22" fill="#E8421F"/>` +
      `<g fill="#FFF3DC"><circle cx="62" cy="66" r="10"/><circle cx="100" cy="66" r="10"/><circle cx="138" cy="66" r="10"/></g>` +
      `<g stroke="${INK}" stroke-width="3" stroke-linecap="round"><path d="M62 60v6M100 60l4 4M138 60v6"/></g>` +
      `<rect x="42" y="106" width="136" height="102" rx="22" fill="${INK}"/>` +
      `<ellipse cx="110" cy="190" rx="52" ry="12" fill="#FFC52E"/>` +
      `<ellipse cx="110" cy="176" rx="38" ry="22" fill="#E8A862"/><path d="M84 170Q98 154 110 172M108 168Q122 152 136 170" fill="none" stroke="#FBE3BA" stroke-width="6" stroke-linecap="round"/>` +
      `<g fill="#FFF3DC"><circle cx="86" cy="130" r="9"/><circle cx="134" cy="130" r="9"/></g><g fill="${INK}"><circle cx="88" cy="132" r="4.5"/><circle cx="136" cy="132" r="4.5"/></g>` +
      `<path d="M98 146Q110 156 122 146" fill="none" stroke="#FFF3DC" stroke-width="4" stroke-linecap="round"/>` +
      `<rect x="44" y="226" width="36" height="16" rx="8" fill="${INK}"/><rect x="140" y="226" width="36" height="16" rx="8" fill="${INK}"/>`),

    baker: () => svg('0 0 160 240',
      `<path d="M24 240Q24 132 80 132Q136 132 136 240Z" fill="var(--body,#3A4BFF)"/>` +
      `<path d="M56 150H104V240H56Z" fill="var(--apron,#FFFAEE)"/><path d="M56 150Q80 168 104 150" fill="none" stroke="${INK}" stroke-width="3"/>` +
      `<circle cx="80" cy="102" r="42" fill="var(--skin,#B9A6FF)"/>` +
      `<circle cx="46" cy="52" r="22" fill="#fff"/><circle cx="114" cy="52" r="22" fill="#fff"/><circle cx="80" cy="40" r="28" fill="#fff"/><rect x="46" y="58" width="68" height="16" rx="6" fill="#fff"/>` +
      `<path d="M46 74H114" stroke="#E5DCC8" stroke-width="3"/>` +
      face(80, 104, 1)),

    /* ---------- small helpers ---------- */
    hello: () => svg('0 0 200 200', `<circle cx="100" cy="100" r="90" fill="#FFC52E"/>` + face(100, 90, 1.8)),
  };
  window.ART = ART;
})();
