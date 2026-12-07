const { chromium } = require('/Users/chris/Repos/mine/SuperCitizen/bettercitizen.ai/node_modules/@playwright/test');
const EXE = '/Users/chris/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell';
const [, , file, out] = process.argv;
(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--autoplay-policy=no-user-gesture-required'] });
  const errors = [], mp3 = new Set();
  for (const [w, h, name] of [[1280, 900, 'wide'], [390, 844, 'phone']]) {
    const pg = await b.newPage({ viewport: { width: w, height: h } });
    pg.on('pageerror', (e) => errors.push(name + ': ' + e.message));
    pg.on('console', (m) => { if (m.type() === 'error') errors.push(name + ' console: ' + m.text()); });
    pg.on('request', (r) => { if (r.url().endsWith('.mp3')) mp3.add(r.url().split('/').pop()); });
    await pg.goto('file://' + file);
    await pg.addStyleTag({ content: '.bar{display:none!important}' });
    const ids = await pg.$$eval('.video', (s) => s.map((x) => x.id.slice(2)));
    const bad = [], shots = [];
    for (const id of ids) {
      const st = '#v-' + id + ' .stage';
      await pg.$eval(st, (s) => { s.scrollIntoView({ block: 'center' }); s.focus(); });
      let lastTime = '', seen = new Set(), guard = 0;
      while (guard++ < 80) {
        const info = await pg.$eval(st, (s) => {
          const sb = s.getBoundingClientRect();
          const over = [...s.querySelectorAll('.layer .tile:not(.wait), .layer .sub, .layer .headline, .layer .chip, .ill svg, .focus p, .card h3')].filter((e) => { const r = e.getBoundingClientRect(); return r.bottom > sb.bottom + 1 || r.right > sb.right + 1; }).map((e) => e.getAttribute('class') || e.tagName);
          return { time: s.querySelector('.tc').textContent, over, sig: [...s.querySelectorAll('.ill [data-at].on:not(.past)')].map((g) => g.dataset.at).join(',') + '|' + (s.querySelector('.chip span')?.textContent || ''), ill: !!s.querySelector('.ill') && !s.querySelector('.focus') };
        });
        if (info.over.length) bad.push(id + ' @' + info.time + ': ' + info.over.join(','));
        if (info.ill && !seen.has(info.sig) && (name === 'wide' || id === '01')) {
          seen.add(info.sig);
          await pg.keyboard.press('k'); await pg.waitForTimeout(2300); await pg.keyboard.press('k');
          await pg.mouse.move(5, 5);
          const f = `${out}/${name}-${id}-${shots.length}.png`;
          await (await pg.$(st)).screenshot({ path: f }); shots.push(f);
        }
        await pg.keyboard.press('ArrowRight');
        const t = await pg.$eval(st + ' .tc', (e) => e.textContent);
        if (t === info.time && t === lastTime) break;
        lastTime = info.time;
      }
    }
    console.log(name, 'illustrated shots', shots.length, 'overflow', bad.length, bad.slice(0, 8));
    if (name === 'wide') {
      const st = '#v-01 .stage';
      await pg.reload(); await pg.addStyleTag({ content: '.bar{display:none!important}' });
      await pg.$eval(st, (s) => s.scrollIntoView({ block: 'center' }));
      const before = await pg.$eval(st, (s) => ({ big: !s.querySelector('.bigplay').hidden, time: s.querySelector('.tc').textContent }));
      await (await pg.$(st)).screenshot({ path: out + '/ctl-poster.png' });
      await pg.click('#pl-01-big');
      await pg.waitForTimeout(600);
      const t0 = Date.now();
      await pg.waitForFunction(() => document.querySelector('#v-01 .tc').textContent.split(' / ')[0] !== '0:00', null, { timeout: 15000 });
      const t1 = Date.now();
      await pg.waitForFunction(() => { const t = document.querySelector('#v-01 .tc').textContent.split(' / ')[0]; return t !== '0:00' && t !== '0:03'; }, null, { timeout: 30000 });
      const firstLine = ((Date.now() - t1) / 1000).toFixed(1);
      await pg.mouse.move(640, 300); await pg.waitForTimeout(3200);
      const idle = await pg.$eval(st, (s) => s.classList.contains('idle'));
      await pg.hover(st); await pg.mouse.move(600, 400);
      await pg.hover('#pl-01-mute');
      await (await pg.$(st)).screenshot({ path: out + '/ctl-playing.png' });
      await pg.click('#pl-01-mute');
      const muted = await pg.$eval('#pl-01-mute', (b) => b.getAttribute('aria-label'));
      await pg.click('#pl-01-cc');
      const cc = await pg.$eval(st, (s) => ({ nocc: s.classList.contains('nocc'), subHidden: getComputedStyle(s.querySelector('.sub')).visibility }));
      await pg.click('#pl-01-cc'); await pg.click('#pl-01-mute');
      await pg.click('#pl-01-play');
      console.log({ before, bigHiddenAfterPlay: await pg.$eval('#pl-01-big', (b) => b.hidden), firstLineSeconds: firstLine, idleAfter3s: idle, muteLabelAfterClick: muted, cc });
    }
  }
  console.log('mp3 requested:', mp3.size);
  console.log('errors:', errors);
  await b.close();
})();
