const { chromium } = require('/Users/chris/Repos/mine/SuperCitizen/bettercitizen.ai/node_modules/@playwright/test');
const EXE = '/Users/chris/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell';
const [, , file, out] = process.argv;
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const pg = await b.newPage({ viewport: { width: 1500, height: 1000 }, reducedMotion: 'reduce' });
  const errors = []; pg.on('pageerror', (e) => errors.push(e.message));
  await pg.goto('file://' + file);
  const res = await pg.evaluate(() => {
    const ILL = window.__ILL, data = JSON.parse(document.getElementById('data').textContent);
    const missing = [];
    for (const v of data) { const n = (v.script.match(/^## /gm) || []).length; for (let s = 0; s < n; s++) if (!ILL[v.id + ':' + s]) missing.push(v.id + ':' + s); }
    document.body.innerHTML = '';
    const wrap = document.createElement('div'); wrap.id = 'sheet';
    wrap.style.cssText = 'display:grid;grid-template-columns:repeat(3,480px);gap:10px;padding:10px;background:#000;width:max-content';
    document.body.appendChild(wrap);
    const states = [], problems = [];
    for (const key of Object.keys(ILL)) {
      const tmp = document.createElement('div'); tmp.innerHTML = ILL[key];
      const ats = [...new Set([...tmp.querySelectorAll('[data-at]')].map((g) => Number(g.dataset.at)))].sort((a, c) => a - c);
      for (const n of ats) {
        const cell = document.createElement('div');
        cell.className = 'stage';
        cell.style.cssText = 'aspect-ratio:auto;width:480px;height:360px;border-radius:6px;position:relative';
        cell.innerHTML = '<div class="bg" style="animation:none"></div><div class="layer"><div class="body"><div class="ill solo">' + ILL[key] + '</div></div></div><div style="position:absolute;left:8px;top:6px;color:#e8b23a;font:600 12px Inter">' + key + ' · line ' + n + '</div>';
        cell.querySelectorAll('[data-at]').forEach((g) => {
          const at = Number(g.dataset.at), dim = g.dataset.dim != null ? Number(g.dataset.dim) : Infinity;
          if (n >= at) g.classList.add('on');
          if (n >= dim) g.classList.add('past');
        });
        wrap.appendChild(cell);
        states.push({ key, n, cell });
      }
    }
    for (const st of states) {
      const svg = st.cell.querySelector('.ill svg'), sb = svg.getBoundingClientRect();
      const visible = (el) => { let e = el; while (e && e !== svg) { if (e.dataset && e.dataset.at != null && (!e.classList.contains('on') || e.classList.contains('past'))) return false; e = e.parentNode; } return true; };
      const texts = [...svg.querySelectorAll('text')].filter(visible).filter((t) => t.textContent.trim() && !t.classList.contains('nh'));
      const boxes = texts.map((t) => ({ t, r: t.getBoundingClientRect() }));
      for (const { t, r } of boxes) if (r.left < sb.left - 1 || r.right > sb.right + 1 || r.top < sb.top - 1 || r.bottom > sb.bottom + 1) problems.push(st.key + ' line ' + st.n + ': "' + t.textContent + '" runs off the drawing');
      for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i].r, c = boxes[j].r, ox = Math.min(a.right, c.right) - Math.max(a.left, c.left), oy = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
        if (ox > 2 && oy > 3) problems.push(st.key + ' line ' + st.n + ': "' + boxes[i].t.textContent + '" overlaps "' + boxes[j].t.textContent + '"');
      }
      for (const { t, r } of boxes) {
        const hits = new Set();
        for (let fx = 0.08; fx < 1; fx += 0.12) for (const fy of [0.35, 0.65]) {
          for (const el of document.elementsFromPoint(r.left + r.width * fx, r.top + r.height * fy)) {
            if (el === t || !svg.contains(el) || ['svg', 'text', 'g', 'rect'].includes(el.tagName)) continue;
            if (!visible(el)) continue;
            hits.add(el.tagName + '.' + (el.getAttribute('class') || 'filled'));
          }
        }
        if (hits.size) problems.push(st.key + ' line ' + st.n + ': "' + t.textContent + '" sits on ' + [...hits].join(', '));
      }
    }
    return { missing, count: states.length, keys: Object.keys(ILL).length, problems };
  });
  console.log('drawings:', res.keys, 'states:', res.count, 'scenes without one:', res.missing);
  console.log('problems:', res.problems.length);
  res.problems.forEach((p) => console.log('  ' + p));
  const cells = await pg.$$('#sheet > .stage');
  for (let i = 0; i < cells.length; i += 9) {
    const box0 = await cells[i].boundingBox(), box1 = await cells[Math.min(i + 8, cells.length - 1)].boundingBox();
    await pg.screenshot({ path: out + '/sheet-' + String(i / 9 + 1).padStart(2, '0') + '.png', clip: { x: 0, y: box0.y - 6, width: 1500, height: box1.y + box1.height - box0.y + 12 }, fullPage: true });
  }
  console.log('errors:', errors);
  await b.close();
})();
