// Drives the real page in Chromium with a fake microphone and a fake location.
// Google and ntfy are replaced with stand-ins, so no real alert is ever sent.
const { test, expect } = require('@playwright/test');
const CORS = { 'access-control-allow-origin': '*' };
const LINK = '/#u=https%3A%2F%2Fscript.google.com%2Fmacros%2Fs%2FTEST%2Fexec&k=key&t=topic&n=Rosa&e=911&l=en&a=en';

async function standIns(page, state = {}) {
  const got = [], pushes = [];
  await page.route('https://script.google.com/**', r => {
    if (state.offline) return r.abort();
    const d = JSON.parse(r.request().postData());
    const error = state.reject && state.reject(d);
    if (!error) got.push(d);
    r.fulfill({ status: 200, headers: CORS, body: JSON.stringify(error ? { ok: false, error } : { ok: true }) });
  });
  await page.route('https://ntfy.sh/**', r => {
    if (state.offline) return r.abort();
    pushes.push(JSON.parse(r.request().postData()));
    r.fulfill({ status: 200, headers: CORS, body: '{}' });
  });
  return { got, pushes, audio: () => got.filter(d => d.type === 'audio') };
}

test('one press sends the alert, the location and audio', async ({ page }) => {
  const s = await standIns(page);
  await page.goto(LINK);
  await page.click('#sos');
  await expect.poll(() => s.audio().length, { timeout: 20000 }).toBeGreaterThan(0);
  expect(s.got[0].type).toBe('start');
  expect(s.pushes.find(p => p.title === 'Rosa pressed SOS')).toMatchObject({ topic: 'topic', priority: 5 });
  expect(s.pushes.find(p => p.click).click).toContain('36.0571,-112.1431');
  expect(Buffer.from(s.audio()[0].data, 'base64').length).toBeGreaterThan(1000);
  await expect(page.locator('#sAlert')).toHaveText('Sent');
});

test('audio recorded with no signal survives a reload and sends later', async ({ page }) => {
  const state = { offline: true }, s = await standIns(page, state);
  await page.goto(LINK);
  await page.click('#sos');
  await page.waitForTimeout(12000);
  await page.reload();
  state.offline = false;
  await expect.poll(() => s.audio().length, { timeout: 20000 }).toBeGreaterThan(0);
});

test('an item the receiver rejects does not block the audio', async ({ page }) => {
  const s = await standIns(page, { reject: d => d.type === 'start' && 'server trouble' });
  await page.goto(LINK);
  await page.click('#sos');
  await expect.poll(() => s.audio().length, { timeout: 30000 }).toBeGreaterThan(0);
});

test('a tap does not stop the alert, a 3 second hold does', async ({ page }) => {
  const s = await standIns(page);
  await page.goto(LINK);
  await page.click('#test');
  await page.click('#stop');
  await expect(page.locator('#live')).toBeVisible();
  await page.click('#stop', { delay: 3300 });
  await expect(page.locator('#home')).toBeVisible();
  await expect.poll(() => s.got.some(d => d.type === 'stop')).toBe(true);
  expect(s.pushes.every(p => p.title.startsWith('PRACTICE: '))).toBe(true);
});

test('the button and the alerts can use different languages', async ({ page }) => {
  const s = await standIns(page);
  await page.goto(LINK.replace('l=en', 'l=es'));
  await expect(page.locator('#note')).toHaveText('Presiona el botón si necesitas ayuda.');
  await page.click('#sos');
  await expect(page.locator('#sAlert')).toHaveText('Enviada');
  await expect.poll(() => s.pushes.some(p => p.title === 'Rosa pressed SOS')).toBe(true);
});

test('setup checks the connections before it makes a link', async ({ page }) => {
  const s = await standIns(page, { reject: d => d.key !== 'right' && 'bad key' });
  await page.goto('/');
  await page.fill('#u', 'https://script.google.com/macros/s/TEST/exec');
  await page.fill('#k', 'wrong');
  await page.fill('#t', 'topic');
  await page.fill('#n', 'Rosa');
  await page.click('#make');
  await expect(page.locator('#err')).toContainText('key is wrong');
  await expect(page.locator('#out')).toBeHidden();
  await page.fill('#k', 'right');
  await page.click('#make');
  await expect(page.locator('#link')).toHaveValue(/#u=.*n=Rosa/);
  expect(s.pushes).toHaveLength(1);
});

test('when ntfy is blocked, the alert goes through the receiver', async ({ page }) => {
  const s = await standIns(page);
  await page.route('https://ntfy.sh/**', r => r.abort());
  await page.goto(LINK);
  await page.click('#sos');
  await expect(page.locator('#sAlert')).toHaveText('Sent');
  await expect.poll(() => s.got.filter(d => d.type === 'push').map(d => d.push.title).sort()).toEqual(['Location of Rosa', 'Rosa pressed SOS']);
});

test('setup cleans up a messy paste and works when ntfy is blocked', async ({ page }) => {
  await page.route('https://ntfy.sh/**', r => r.abort());
  let relay = false;
  await page.route('https://script.google.com/**', r => r.fulfill({ status: 200, headers: CORS, body: JSON.stringify({ ok: true, relay }) }));
  await page.goto('/');
  await page.fill('#u', 'https://script.google.com/macros/s/TEST/exec');
  await page.fill('#k', 'KEY: abc');
  await page.fill('#t', 'sos abc');
  await page.fill('#n', 'Rosa');
  await page.click('#make');
  await expect(page.locator('#err')).toContainText('starts with sos-');
  await page.fill('#t', 'ALERT CHANNEL: sos-abc');
  await page.click('#make');
  await expect(page.locator('#err')).toContainText('older version');
  relay = true;
  await page.click('#make');
  await expect(page.locator('#err')).toContainText('backup route');
  await expect(page.locator('#link')).toHaveValue(/k=abc&t=sos-abc&/);
});

test('with Telegram, the phone only needs to reach Google', async ({ page }) => {
  const got = []; let ntfy = 0;
  await page.route('https://ntfy.sh/**', r => { ntfy++; r.abort(); });
  await page.route('https://script.google.com/**', r => { got.push(JSON.parse(r.request().postData())); r.fulfill({ status: 200, headers: CORS, body: JSON.stringify({ ok: true, relay: true, telegram: true }) }); });
  await page.goto('/');
  await page.fill('#u', 'https://script.google.com/macros/s/TEST/exec');
  await page.fill('#k', 'abc');
  await page.fill('#n', 'Rosa');
  await page.click('#make');
  await expect(page.locator('#err')).toContainText('It works');
  const link = await page.inputValue('#link');
  await page.goto('about:blank');
  await page.goto(link);
  got.length = 0;
  await page.click('#sos');
  await expect(page.locator('#sAlert')).toHaveText('Sent');
  await expect.poll(() => got.filter(d => d.type === 'push').map(d => d.push.title)).toEqual(['Rosa pressed SOS', 'Location of Rosa']);
  expect(got[0].type).toBe('push');
  expect(ntfy).toBe(0);
});

test('the listening page joins recordings in order and raises quiet sound', async ({ page }) => {
  const tone = (amp, sec) => { const n = 24000 * sec, b = Buffer.alloc(44 + n * 2);
    b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
    b.writeUInt32LE(24000, 24); b.writeUInt32LE(48000, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
    for (let i = 0; i < n; i++) b.writeInt16LE(Math.sin(i / 10) * amp * 32767, 44 + i * 2); return b; };
  await page.goto('/listen.html');
  await page.setInputFiles('#files', [
    { name: '0002 b.wav', mimeType: 'audio/wav', buffer: tone(0.05, 3) },
    { name: '0001 a.wav', mimeType: 'audio/wav', buffer: tone(0.05, 2) },
    { name: '0003 broken.m4a', mimeType: 'audio/mp4', buffer: Buffer.from('nope') }
  ]);
  await expect(page.locator('#msg')).toContainText('2 recordings joined, 5 seconds');
  await expect(page.locator('#msg')).toContainText('1 could not be read');
  const peak = await page.evaluate(async () => { const v = new DataView(await (await fetch(document.querySelector('#save').href)).arrayBuffer()); let p = 0; for (let i = 44; i < v.byteLength; i += 2) p = Math.max(p, Math.abs(v.getInt16(i, true))); return p / 32767; });
  expect(peak).toBeGreaterThan(0.7); expect(peak).toBeLessThanOrEqual(1);
});

test('every text exists in both languages', async ({ page }) => {
  await page.goto('/');
  const [en, es] = await page.evaluate(() => [Object.keys(TEXT.en), Object.keys(TEXT.es)]);
  expect(es.sort()).toEqual(en.sort());
});
