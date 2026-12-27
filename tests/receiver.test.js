// Runs receiver/Code.gs against small stand-ins for the Google services it uses.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');

function load({ mailFails = false, ntfy = 200, updates = [] } = {}) {
  const props = {}, mails = [], folders = {}, pushes = [];
  let n = 0, ready = false;
  const makeFolder = name => {
    const id = 'f' + (++n), files = [];
    return folders[id] = {
      name, files, getId: () => id, getUrl: () => 'drive/' + id, createFolder: makeFolder,
      getFilesByName: x => { const m = files.filter(f => f.name === x); return { hasNext: () => m.length > 0, next: () => m.shift() }; },
      createFile: (a, text) => files.push(typeof a !== 'string' ? a : {
        name: a, text, setContent(v) { this.text = v; }, getBlob() { return { getDataAsString: () => this.text }; }
      })
    };
  };
  const box = {
    console: { log() {}, error() {} },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] || null, setProperty: (k, v) => { props[k] = v; } }) },
    Utilities: {
      getUuid: () => 'aaaa-' + (++n), base64Decode: s => Buffer.from(s, 'base64'), newBlob: (data, mime, name) => ({ name, data }),
      formatDate: d => d.toISOString().slice(0, 19).replace('T', ' ').replace(/:/g, '.')
    },
    DriveApp: { createFolder: makeFolder, getFolderById: id => folders[id] },
    Session: { getEffectiveUser: () => ({ getEmail: () => 'family@example.com' }), getScriptTimeZone: () => 'UTC' },
    MailApp: { sendEmail: (to, subject) => { if (mailFails && ready) throw new Error('quota'); mails.push(subject); } },
    UrlFetchApp: {
      fetch: (url, o) => {
        if (!url.endsWith('/getUpdates')) pushes.push({ url, ...JSON.parse(o.payload) });
        return { getResponseCode: () => url.includes('telegram') ? 200 : ntfy, getContentText: () => JSON.stringify({ result: updates }) };
      }
    },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    ContentService: { MimeType: {}, createTextOutput: t => ({ t, setMimeType() { return this; } }) }
  };
  vm.createContext(box);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../receiver/Code.gs'), 'utf8'), box);
  box.setup(); ready = true;
  const send = (d, key = props.KEY) =>
    JSON.parse(box.doPost({ postData: { contents: JSON.stringify({ key, session: 'session-0001', name: 'Rosa', at: 0, ...d }) } }).t);
  return { send, mails, pushes, props, setup: () => box.setup(), topic: () => props.TOPIC, folders: () => Object.values(folders) };
}
const audio = { type: 'audio', n: 1, mime: 'audio/mp4', data: Buffer.from('sound').toString('base64') };

test('refuses a wrong key and saves nothing', () => {
  const r = load();
  assert.equal(r.send(audio, 'nope').error, 'bad key');
  assert.equal(r.folders().length, 1);
});

test('the setup check creates no folder', () => {
  const r = load();
  assert.equal(r.send({ type: 'ping' }).ok, true);
  assert.equal(r.folders().length, 1);
});

test('the setup check catches a wrong alert channel', () => {
  const r = load();
  assert.equal(r.send({ type: 'ping', topic: 'sos-other' }).error, 'bad topic');
  assert.equal(r.send({ type: 'ping', topic: r.topic() }).relay, true);
});

test('the backup route sends to your own channel and reports failure', () => {
  const r = load();
  assert.equal(r.send({ type: 'push', push: { topic: 'someone-else', title: 'SOS', priority: 5, click: 'https://bad.example' } }).ok, true);
  assert.equal(r.pushes.at(-1).topic, r.topic());
  assert.equal(r.pushes.at(-1).click, undefined);
  assert.match(load({ ntfy: 429 }).send({ type: 'push', push: {} }).error, /ntfy 429/);
});

test('Telegram connects to the chat that wrote to the bot, then carries the alerts', () => {
  const r = load({ updates: [{ message: { chat: { id: 42, type: 'private', first_name: 'Ana' } } }] });
  assert.equal(r.send({ type: 'ping' }).telegram, false);
  r.props.TELEGRAM_TOKEN = '1:abc';
  r.setup();
  assert.equal(r.send({ type: 'ping' }).telegram, true);
  r.send({ type: 'push', push: { title: 'Location of Rosa', message: 'Near', priority: 5, click: 'https://maps.google.com/?q=1,2' } });
  const last = r.pushes.at(-1);
  assert.equal(last.url, 'https://api.telegram.org/bot1:abc/sendMessage');
  assert.equal(last.chat_id, '42');
  assert.match(last.text, /Location of Rosa\nNear\nhttps:\/\/maps/);
});

test('saves audio once, even when the phone retries', () => {
  const r = load();
  r.send(audio); r.send(audio);
  assert.deepEqual(r.folders()[1].files.map(f => f.name), ['0001 1970-01-01 00.00.00.m4a']);
});

test('keeps every location but emails only the first', () => {
  const r = load();
  r.send({ type: 'loc', lat: 1, lng: 2, acc: 9 });
  r.send({ type: 'loc', lat: 3, lng: 4, acc: 9 });
  assert.equal(r.folders()[1].files[0].text.split('\n').length, 2);
  assert.equal(r.mails.filter(m => m.includes('Location')).length, 1);
});

test('a failed email does not stop the alert or the audio', () => {
  const r = load({ mailFails: true });
  assert.equal(r.send({ type: 'start' }).ok, true);
  assert.equal(r.send(audio).ok, true);
});

test('practice runs are labeled, in Spanish when asked', () => {
  const r = load();
  r.send({ type: 'start', test: true, lang: 'es' });
  assert.match(r.folders()[1].name, /^PRUEBA Rosa/);
  assert.match(r.mails.at(-1), /^PRUEBA: /);
});
