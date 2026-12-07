import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
const S = new URL('.', import.meta.url).pathname.replace(/\/$/, '');
const env = readFileSync('/Users/chris/Repos/mine/SuperCitizen/voice-workers/.env.production', 'utf8');
const token = (env.match(/^KOKORO_TTS_TOKEN=(.*)$/m)[1] || '').trim().replace(/^["']|["']$/g, '');
const dir = '/Users/chris/Repos/mine/SuperCitizen/bettercitizen-content/packs/the-american-home/videos';
const only = process.argv[2] === 'one';
const lines = [];
for (const f of readdirSync(dir).sort()) {
  const body = readFileSync(dir + '/' + f, 'utf8').replace(/^---[\s\S]*?---\s*/, '');
  for (const block of body.split(/\n\s*\n/)) for (const l of block.trim().split('\n')) {
    if (!l || l.startsWith('## ') || l.startsWith('- ') || l.startsWith('[') || l.startsWith('<!--')) continue;
    const key = l.startsWith('> ');
    lines.push({ text: key ? l.slice(2) : l, key });
  }
}
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
export const id = (t, key) => createHash('sha1').update((key ? 'k:' : 'n:') + t).digest('hex').slice(0, 16);
let made = 0, kept = 0;
for (const { text, key } of only ? lines.slice(0, 1) : lines) {
  const out = `${S}/audio/${id(text, key)}.mp3`;
  if (existsSync(out)) { kept++; continue; }
  const body = { text: key ? `<prosody rate="92%">${esc(text)}</prosody>` : text, voice: 'af_heart', format: 'mp3', g2p: 'misaki', speed: 0.92, pause: { sentence: 600, paragraph: 1100 } };
  for (let attempt = 1; ; attempt++) {
    const r = await fetch('https://tts.supercitizen.org/synthesize', { method: 'POST', headers: { 'content-type': 'application/json', 'x-kokoro-token': token }, body: JSON.stringify(body) });
    if (r.ok) { writeFileSync(out, Buffer.from(await r.arrayBuffer())); made++; break; }
    const detail = (await r.text()).slice(0, 160);
    if (attempt >= 4) { console.log('FAILED', r.status, detail, '|', text.slice(0, 50)); break; }
    await new Promise((res) => setTimeout(res, 3000 * attempt));
  }
}
console.log('lines', lines.length, 'made', made, 'already had', kept);
