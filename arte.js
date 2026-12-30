// Ilustraciones de comida vistas desde arriba. Cada dibujo cabe en un radio de unos 62 y va centrado en 0,0.
const ARTE = (() => {
  const azar = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const f = n => n.toFixed(1);
  const veces = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const T = (x, y, r = 0, s = 1) => `transform="translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${s})"`;
  const c = (x, y, r, fill, extra = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" ${extra}/>`;

  // contorno orgánico cerrado
  const mancha = (R, rx, ry, n = 12, j = .12) => {
    const p = Array.from({ length: n }, (_, i) => {
      const a = i / n * 6.2832, k = 1 + (R() - .5) * 2 * j;
      return [Math.cos(a) * rx * k, Math.sin(a) * ry * k];
    });
    const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let d = '', q = m(p[n - 1], p[0]);
    d = `M${f(q[0])} ${f(q[1])}`;
    p.forEach((v, i) => { q = m(v, p[(i + 1) % n]); d += `Q${f(v[0])} ${f(v[1])} ${f(q[0])} ${f(q[1])}`; });
    return d + 'Z';
  };
  const enDisco = (R, r) => { const a = R() * 6.2832, d = Math.sqrt(R()) * r; return [Math.cos(a) * d, Math.sin(a) * d]; };
  const granos = (R, n, r, largo, ancho, tonos) => tonos.map(t => {
    let d = '';
    for (let i = 0; i < n / tonos.length; i++) {
      const [x, y] = enDisco(R, r), a = R() * 6.28;
      d += `M${f(x)} ${f(y)}l${f(Math.cos(a) * largo)} ${f(Math.sin(a) * largo)}`;
    }
    return `<path d="${d}" stroke="${t}" stroke-width="${ancho}" stroke-linecap="round" fill="none"/>`;
  }).join('');
  const perejil = (R, n, r) => granos(R, n, r, 3, 2.6, ['#4f9a2b', '#2f7420']);

  const lechuga = (R, x, y, s, tono) => `<g ${T(x, y, R() * 360, s)}><path d="${mancha(R, 25, 17, 16, .2)}" fill="${tono}"/><path d="M-20 0Q0-4 20 1M-8-1l5-8M2-1l6-8M-4 0l5 8M7 0l5 6" stroke="#dcefa0" stroke-width="1.6" fill="none" opacity=".75"/></g>`;
  const tomate = (x, y, s = 1) => `<g ${T(x, y, x * 3, s)}>${c(1, 2, 14, '#8f150b')}${c(0, 0, 14, '#d92c1a')}${c(0, 0, 11, '#ee5a3c')}${veces(5, i => `<ellipse cx="0" cy="-6" rx="3" ry="3.8" fill="#f9a56c" transform="rotate(${i * 72})"/>`)}</g>`;
  const pepino = (x, y, s = 1) => `<g ${T(x, y, 0, s)}>${c(1, 2, 13, '#1f5a1d')}${c(0, 0, 13, '#3d8a2c')}${c(0, 0, 11, '#d7ecaa')}${veces(7, i => `<ellipse cx="0" cy="-5.5" rx="1.1" ry="2.6" fill="#f6fbdc" transform="rotate(${i * 51})"/>`)}</g>`;
  const brocoli = (R, x, y, s = 1) => `<g ${T(x, y, 0, s)}><path d="M-5 4h10l3 17h-15z" fill="#a9cc68"/>${veces(16, () => { const p = enDisco(R, 13); return c(p[0], p[1] - 4, 5.5, R() > .5 ? '#2f7d2a' : '#3f9a34'); })}${veces(12, () => { const p = enDisco(R, 13); return c(p[0] - 1, p[1] - 6, 1.6, '#8fcf5f'); })}</g>`;
  const zanahoria = (x, y, s = 1) => `<g ${T(x, y, 0, s)}>${c(1, 2, 9, '#a84606')}${c(0, 0, 9, '#f07d15')}${c(0, 0, 4.5, '#ffa945')}</g>`;
  const hoja = (x, y, r, s = 1) => `<g ${T(x, y, r, s)}><path d="M0-13C10-8 9 7 0 13-9 7-10-8 0-13Z" fill="#2f8a2c"/><path d="M0-10V11" stroke="#9fd56b" stroke-width="1.4"/></g>`;

  const D = {
    costillas(R) {
      const alto = i => 5 * Math.sin(i * 1.1) - 2;
      const hueso = i => `<g transform="translate(${-57 + i * 19} ${f(alto(i))})"><rect x="3" y="26" width="12" height="25" rx="4" fill="#b98f58"/><rect x="3" y="26" width="8.5" height="24" rx="4" fill="#fbeccb"/><ellipse cx="8.5" cy="49" rx="5" ry="2.6" fill="#d8a878"/></g>`;
      const carne = i => `<g transform="translate(${-57 + i * 19} ${f(alto(i))})">
          <path d="M-1-36Q9-43 20-36L20 33Q10 41-1 33Z" fill="url(#aGlase)"/>
          <path d="M20-35Q16 0 20 33" stroke="#3f0d04" stroke-width="4" fill="none" opacity=".75"/>
          <path d="M5-29Q3-8 5 14" stroke="#ff9a5c" stroke-width="4" stroke-linecap="round" fill="none" opacity=".75"/>
          <path d="M8-30v${8 + i % 3 * 5}M7 4v7" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
          <path d="M9 22l7 5M11-14l6 4" stroke="#380b03" stroke-width="4" stroke-linecap="round" opacity=".45"/></g>`;
      return `<path d="${mancha(R, 72, 46, 14, .1)}" fill="#7a1d08" opacity=".6"/><g transform="rotate(-10)">${veces(6, hueso)}<path d="M-60-31Q0-46 60-31Q66 0 60 36Q0 48-60 36Q-66 0-60-31Z" fill="#4a1206"/>${veces(6, carne)}${granos(R, 34, 42, 2, 2.6, ['#fff0c4'])}${perejil(R, 18, 44)}</g>`;
    },
    pollo(R) {
      const filete = (x, y, r, s) => `<g ${T(x, y, r, s)}><path d="M-44 6C-46-16-20-25 6-22 34-19 48-8 45 6 42 20 16 25-10 24-30 23-43 20-44 6Z" fill="#7d3707" transform="translate(2 5)"/>
        <path d="M-44 6C-46-16-20-25 6-22 34-19 48-8 45 6 42 20 16 25-10 24-30 23-43 20-44 6Z" fill="url(#aDorado)"/>
        <path d="M-30-12L-18 18M-13-17L1 20M6-18L20 18M24-14L34 10" stroke="#6b2a05" stroke-width="4.6" stroke-linecap="round" opacity=".8"/>
        <path d="M-34-3C-28-15-10-18 8-16" stroke="#ffe6a3" stroke-width="3.4" stroke-linecap="round" fill="none" opacity=".9"/></g>`;
      return filete(4, -29, -8, .98) + filete(-6, 2, 6, 1.04) + filete(8, 32, -5, .95) + perejil(R, 22, 48);
    },
    carne(R) {
      const med = (x, y) => `<g ${T(x, y)}>${c(2, 5, 25, '#2d0e05')}${c(0, 0, 25, '#6a2a11')}${c(-1, -2, 21, '#8a3d1b')}<path d="M-14-8l22 18M-6-15l20 17M-17 3l13 11" stroke="#3b1206" stroke-width="3.6" stroke-linecap="round" opacity=".7"/><path d="M-13-12Q-4-20 8-17" stroke="#e9a873" stroke-width="3" stroke-linecap="round" fill="none"/></g>`;
      const hongo = (x, y, r) => `<g ${T(x, y, r)}><path d="M-12 0C-12-14 12-14 12 0 10 4 5 3 4 3V12Q0 15-4 12V3C-5 3-10 4-12 0Z" fill="#f6e4c3" stroke="#a87845" stroke-width="2"/><path d="M-6-1Q0 3 6-1" stroke="#b98a56" stroke-width="1.8" fill="none"/></g>`;
      return `<path d="${mancha(R, 64, 56, 13, .09)}" fill="#a8692c"/><path d="${mancha(R, 58, 50, 13, .09)}" fill="#cf934c"/>` + med(-24, -18) + med(25, -14) + med(0, 24) + hongo(-34, 22, -30) + hongo(33, 22, 35) + hongo(2, -8, 10) + perejil(R, 20, 50);
    },
    arroz(R) {
      return `<path d="${mancha(R, 58, 54, 14, .07)}" fill="#c9b892"/><path d="${mancha(R, 54, 50, 14, .07)}" fill="#efe4ca"/>` + granos(R, 330, 50, 6, 4, ['#dccba5', '#f3ead4', '#fffaf0', '#fffdf8']) + perejil(R, 12, 38);
    },
    arrozpollo(R) {
      return `<path d="${mancha(R, 60, 55, 14, .07)}" fill="#b56a0a"/>` + granos(R, 330, 52, 6, 4, ['#d98a12', '#f0a826', '#f8c044', '#ffd56e'])
        + veces(10, () => { const p = enDisco(R, 42); return `<path d="${mancha(R, 10, 6, 8, .2)}" fill="#f3cf96" stroke="#b77a35" stroke-width="1.6" ${T(p[0], p[1], R() * 180)}/>`; })
        + veces(20, () => { const p = enDisco(R, 47); return c(p[0], p[1], 3.6, '#5aa02e') + c(p[0] - 1, p[1] - 1, 1.2, '#c6ea8a'); })
        + veces(11, () => { const p = enDisco(R, 46); return `<rect x="-3.5" y="-3.5" width="7" height="7" rx="1.5" fill="#ef6c12" ${T(p[0], p[1], R() * 90)}/>`; })
        + veces(7, () => { const p = enDisco(R, 42); return `<path d="M-9 0Q0-7 9 0" stroke="#d3210f" stroke-width="4" stroke-linecap="round" fill="none" ${T(p[0], p[1], R() * 360)}/>`; });
    },
    ensalada(R) {
      const t = ['#4f9d2c', '#6fb93a', '#8fcb4d', '#3b8426'];
      return `<path d="${mancha(R, 56, 53, 16, .12)}" fill="#2f6d1f"/>` + veces(22, i => { const a = i * 2.4, d = 42 * Math.sqrt((22 - i) / 22); return lechuga(R, Math.cos(a) * d, Math.sin(a) * d, .95, t[i % 4]); })
        + tomate(-25, -18) + tomate(24, 12, 1.08) + tomate(-6, 32, .9) + pepino(16, -26) + pepino(-33, 14, .95) + pepino(3, 2, .9)
        + [[-8, -34], [34, -8], [-18, 6]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="none" stroke="#a03a86" stroke-width="3.2"/><circle cx="${p[0]}" cy="${p[1]}" r="7.6" fill="none" stroke="#f0cfe6" stroke-width="1.4"/>`).join('');
    },
    vegetales(R) {
      return `<path d="${mancha(R, 54, 48, 13, .1)}" fill="#7a5a18" opacity=".35"/>`
        + ['#e02b17', '#f5b81c', '#e02b17', '#f5b81c', '#e02b17'].map((t, i) => `<path d="M-22 0Q0-16 22 2" stroke="${t}" stroke-width="8" stroke-linecap="round" fill="none" ${T(Math.cos(i * 1.3) * 32, Math.sin(i * 1.3) * 32, i * 75)}/>`).join('')
        + [[-40, 4], [-8, 40], [38, 18], [10, -44], [-22, -8], [14, 16]].map(p => zanahoria(...p, 1.1)).join('')
        + brocoli(R, -26, -28, 1.15) + brocoli(R, 26, -20, 1.25) + brocoli(R, -20, 24, 1.2) + brocoli(R, 22, 36, 1) + brocoli(R, 2, -4, .95);
    },
    pure(R) {
      let d = '';
      for (let i = 0; i <= 90; i++) { const a = i * .2, r = 50 - i * .5; d += (i ? 'L' : 'M') + f(Math.cos(a) * r) + ' ' + f(Math.sin(a) * r); }
      return `<path d="${mancha(R, 59, 55, 14, .05)}" fill="#c99a3a"/><path d="${mancha(R, 56, 52, 14, .05)}" fill="#f6dc93"/><path d="${d}" stroke="#d9ae4c" stroke-width="6" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#fff3c4" stroke-width="5" stroke-linecap="round" fill="none" transform="translate(-2.5 -3)"/><rect x="-11" y="-11" width="21" height="18" rx="4" fill="#c98d10" ${T(2, 4, 14)}/><rect x="-11" y="-11" width="21" height="18" rx="4" fill="#ffd23f" ${T(0, 0, 14)}/>` + perejil(R, 30, 44);
    },
    pasta(R) {
      return `<path d="${mancha(R, 58, 54, 14, .06)}" fill="#b8791c"/>` + ['#d99a30', '#efb94d', '#f9d57c', '#ffe6a0'].map(t => { let d = ''; for (let i = 0; i < 17; i++) { const r = 10 + R() * 42, a = R() * 6.28, b = a + 1.3 + R() * 1.6, o = (R() - .5) * 12; d += `M${f(Math.cos(a) * r + o)} ${f(Math.sin(a) * r)}A${f(r)} ${f(r)} 0 0 1 ${f(Math.cos(b) * r + o)} ${f(Math.sin(b) * r)}`; } return `<path d="${d}" stroke="${t}" stroke-width="4.4" stroke-linecap="round" fill="none"/>`; }).join('')
        + `<path d="${mancha(R, 33, 29, 11, .17)}" fill="#8f1a08"/><path d="${mancha(R, 30, 26, 11, .17)}" fill="#cf3115"/>` + veces(9, () => { const p = enDisco(R, 22); return c(p[0], p[1], 5, '#e6573a'); }) + granos(R, 40, 26, 4, 2.4, ['#fff3cf']) + hoja(-6, -4, -50, 1.1) + hoja(8, 2, 40, 1);
    },
    tacos(R) {
      const taco = (x, y, r) => `<g ${T(x, y, r)}><path d="M-42 12A42 38 0 0 1 42 12Z" fill="#c78a2c"/>
        ${veces(8, i => lechuga(R, -32 + i * 9, -17 + Math.abs(i - 3.5) * 5, .42, i % 2 ? '#5fac34' : '#8fcb4d'))}
        ${veces(13, i => `<path d="${mancha(R, 7, 5.5, 7, .2)}" fill="${i % 2 ? '#7a3010' : '#9c4519'}" ${T(-32 + i * 5.3, -12 + Math.abs(i - 6) * 3.1)}/>`)}
        ${veces(9, i => c(-28 + i * 7, -14 + Math.abs(i - 4) * 4.2, 3.4, i % 2 ? '#e2321c' : '#fff2f4'))}
        <path d="M-42 20A42 33 0 0 1 42 20Q0 27-42 20Z" fill="#8f5a12" transform="translate(1 3)"/><path d="M-42 20A42 33 0 0 1 42 20Q0 27-42 20Z" fill="url(#aTortilla)"/>
        <path d="M-20 9q6-5 10 0M4 4q6-4 10 1M-4 16q5-3 9 0M20 14q4-3 7 0" stroke="#b06b14" stroke-width="3" stroke-linecap="round" fill="none" opacity=".75"/></g>`;
      return taco(-3, -30, -6) + taco(4, 3, 4) + taco(-2, 36, -4);
    },
    mini(R) {
      const b = (x, y) => `<g ${T(x, y, R() * 40)}><path d="${mancha(R, 31, 30, 18, .09)}" fill="#6bb535"/><rect x="-23" y="-23" width="46" height="46" rx="4" fill="#ffc021" transform="rotate(20)"/>${c(1, 3, 24.5, '#8a4408')}${c(0, 0, 24.5, 'url(#aPan)')}${veces(15, () => { const p = enDisco(R, 17); return `<ellipse rx="1.6" ry="2.7" fill="#fff1c9" ${T(p[0], p[1], R() * 180)}/>`; })}<path d="M-15-9Q-9-18 3-18" stroke="#fff3cd" stroke-width="3.4" stroke-linecap="round" fill="none" opacity=".85"/></g>`;
      return b(-29, -20) + b(29, -22) + b(0, 28);
    },
    fruta(R) {
      const sandia = (x, y, r) => `<g ${T(x, y, r)}><path d="M0-32L32 20Q0 36-32 20Z" fill="#2c7a2a"/><path d="M0-30L28 16Q0 30-28 16Z" fill="#e5f3bb"/><path d="M0-28L25 12Q0 25-25 12Z" fill="#ea3340"/>${[[-9, 6], [0, -6], [9, 7], [0, 12]].map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="1.8" ry="3" fill="#2a0c08"/>`).join('')}</g>`;
      const pina = (x, y) => `<g ${T(x, y)}>${c(1, 3, 20, '#b57606')}${c(0, 0, 20, '#ffd02e')}${veces(10, i => `<path d="M0-8V-17" stroke="#e79f0a" stroke-width="2.4" transform="rotate(${i * 36})"/>`)}${c(0, 0, 6, '#f5a90f')}</g>`;
      return pina(-28, -24) + pina(-4, -34) + sandia(28, -18, 20) + sandia(-26, 22, -25)
        + [[12, 14], [26, 20], [18, 28], [34, 34], [6, 28], [22, 42], [8, 42], [38, 20]].map(p => c(p[0] + 1, p[1] + 2, 8.6, '#33103c') + c(p[0], p[1], 8.4, '#7a2c86') + c(p[0] - 3, p[1] - 3, 2.3, '#e5b9ea')).join('') + hoja(0, 4, 70, .9);
    },
    cheesecake(R) {
      const p = (x, y) => `<g ${T(x, y)}>${c(1.5, 4, 27, '#8a4f14')}${c(0, 0, 27, '#d59a45')}${c(0, 0, 23.5, '#fff0c9')}<path d="${mancha(R, 18, 17, 10, .15)}" fill="#a80f22"/>${[[-7, -5], [7, -6], [0, 7]].map(q => c(q[0], q[1], 7, '#dd2338') + c(q[0] - 2, q[1] - 2.4, 2, '#ffc0c4')).join('')}${c(9, 6, 4.6, '#38407f')}${c(-9, 6, 4.6, '#38407f')}${hoja(3, -13, 60, .5)}</g>`;
      return p(-29, -20) + p(29, -20) + p(0, 28);
    },
    tresleches(R) {
      return `<path d="${mancha(R, 62, 52, 14, .06)}" fill="#fff6e2"/><g transform="rotate(-9)"><rect x="-41" y="-28" width="86" height="68" rx="7" fill="#a56a24"/><rect x="-43" y="-33" width="86" height="66" rx="7" fill="#f0c879"/><path d="${mancha(R, 40, 30, 16, .06)}" fill="#fffaf0"/>${veces(9, i => { const a = i * .7; return c(Math.cos(a) * 27, Math.sin(a) * 18, 9, i % 2 ? '#fff' : '#f8ead0'); })}${c(1, 3, 12, '#7c0610')}${c(0, 0, 12, '#d8142a')}${c(-4, -4, 3.2, '#ffc3c6')}<path d="M3-9Q8-24 20-27" stroke="#5a7a20" stroke-width="2.6" fill="none"/>${granos(R, 40, 34, 2, 2, ['#a55a1c'])}</g>`;
    },
    paletas() {
      const p = (x, y, r, t, o, b) => `<g ${T(x, y, r)}><rect x="-5" y="26" width="10" height="30" rx="5" fill="#e4bd7d"/><rect x="-18" y="-34" width="39" height="66" rx="19" fill="${o}"/><rect x="-20" y="-37" width="39" height="66" rx="19" fill="${t}"/><path d="M-20-10V-18A19.5 19.5 0 0 1 19-18V-10q-5 8-10 1-5 9-10 0-5 8-10 0-5 5-9-1z" fill="${b}"/><path d="M-12-22Q-9-30-2-31" stroke="#fff" stroke-width="3.4" stroke-linecap="round" fill="none" opacity=".9"/>${[[-8, 8, '#fff'], [6, 12, '#ffd23f'], [0, 20, '#fff'], [10, 2, '#e8432c']].map(q => c(q[0], q[1], 2.4, q[2])).join('')}</g>`;
      return p(-38, 0, -14, '#38b2b0', '#1c7674', '#fff3d6') + p(2, -8, 0, '#f0803a', '#a8480f', '#fff3d6') + p(41, 0, 14, '#f2577c', '#a42848', '#fff3d6');
    },
    fresco() {
      return `${c(3, 6, 52, '#3a1a06', 'opacity=".28"')}${c(0, 0, 52, '#fff')}${c(0, 0, 47, 'url(#aFresco)')}<rect x="-13" y="-13" width="27" height="27" rx="6" fill="#fff" opacity=".5" ${T(-19, 12, 20)}/><rect x="-12" y="-12" width="25" height="25" rx="6" fill="#fff" opacity=".42" ${T(12, 24, -15)}/><g ${T(16, -14)}>${c(0, 0, 22, '#4d9a28')}${c(0, 0, 19, '#f3fbd0')}${veces(8, i => `<path d="M0-3L5-15Q0-19-5-15Z" fill="#b7dc55" transform="rotate(${i * 45})"/>`)}</g><path d="M-33-22Q-22-38-4-39" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".85"/>${hoja(-14, -20, -50, .95)}`;
    },
    cafe() {
      return `${c(3, 6, 60, '#3a1a06', 'opacity=".25"')}${c(0, 0, 60, '#fff')}${c(0, 0, 52, '#efe5d6')}<rect x="34" y="-7" width="27" height="14" rx="7" fill="#fff" transform="rotate(-35)"/>${c(0, 0, 41, '#fff')}${c(0, 0, 36, '#2c1003')}${c(0, 0, 33, 'url(#aCafe)')}<path d="M-18-12Q-4-26 13-18 26-6 15 9 2 20-9 9-16-1-4-6 5-7 5 1" stroke="#d99a55" stroke-width="5" stroke-linecap="round" fill="none" opacity=".85"/>`;
    }
  };

  const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <linearGradient id="aGlase" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d1491a"/><stop offset="1" stop-color="#7b1a08"/></linearGradient>
    <linearGradient id="aDorado" x1="0" y1="0" x2=".4" y2="1"><stop stop-color="#f7bb4a"/><stop offset="1" stop-color="#c8680f"/></linearGradient>
    <linearGradient id="aTortilla" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fbdc92"/><stop offset="1" stop-color="#e5ab48"/></linearGradient>
    <radialGradient id="aPan" cx=".38" cy=".32" r=".8"><stop stop-color="#f6b550"/><stop offset="1" stop-color="#b9620f"/></radialGradient>
    <linearGradient id="aFresco" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffb62e"/><stop offset="1" stop-color="#ee4f22"/></linearGradient>
    <radialGradient id="aCafe" cx=".4" cy=".35" r=".8"><stop stop-color="#8a4a1a"/><stop offset="1" stop-color="#3c1604"/></radialGradient>
    <radialGradient id="aLoza" cx=".4" cy=".35" r=".75"><stop offset=".6" stop-color="#fff"/><stop offset="1" stop-color="#e9ded0"/></radialGradient>
  </defs></svg>`;

  const semilla = k => [...k].reduce((a, x) => a * 31 + x.charCodeAt(0) & 0xffffff, 7) + 1;
  const comida = k => D[k] ? D[k](azar(semilla(k))) : '';
  // plato servido: loza o barro oscuro, con sombra hacia abajo a la derecha
  const loza = (r, oscuro) => c(r * .05, r * .1, r, '#2a1002', 'opacity=".3"') + (oscuro
    ? c(0, 0, r, '#5a2d10') + c(0, 0, r * .94, '#2f1405') + c(0, 0, r * .8, '#3f1d09')
    : c(0, 0, r, 'url(#aLoza)') + c(0, 0, r * .76, '#d9cbb8') + c(-r * .008, -r * .015, r * .75, '#fffdf9'));
  const suelto = k => k === 'fresco' || k === 'cafe';
  const servido = (k, x, y, s = 1, oscuro = false) => `<g ${T(x, y, 0, s)}>${suelto(k) ? '' : loza(84, oscuro)}${comida(k)}</g>`;

  const logo = (cls = '') => `<svg class="${cls}" viewBox="0 0 120 132" role="img" aria-label="Yoko Food CR"><path d="M60 6L111 35V97L60 126 9 97V35Z" fill="#3a1a06" stroke="#e3a01c" stroke-width="7" stroke-linejoin="round"/><g fill="#e9ab2c" font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="28" text-anchor="middle"><text x="60" y="54">YOKO</text><text x="60" y="80">FOOD</text><text x="60" y="106">CR</text></g></svg>`;

  return { defs, comida, loza, servido, suelto, logo, nombres: Object.keys(D) };
})();
