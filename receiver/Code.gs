/**
 * SOS Button receiver, for Google Apps Script. MIT License.
 * Saves audio and locations to your own Google Drive and emails you.
 * Nothing private belongs in this file: setup() creates your key and stores it in Script Properties.
 */

const TEXT = {
  en: { pressed: 'SOS pressed', stopped: 'Alert stopped on the phone', location: 'Location of ', files: 'Recordings and locations: ', practice: 'PRACTICE' },
  es: { pressed: 'SOS presionado', stopped: 'Alerta detenida en el teléfono', location: 'Ubicación de ', files: 'Grabaciones y ubicaciones: ', practice: 'PRUEBA' }
};

// Run this once, then copy the KEY from the log. It is safe to run again.
function setup() {
  const p = PropertiesService.getScriptProperties();
  const id = () => Utilities.getUuid().replace(/-/g, '');
  if (!p.getProperty('KEY')) p.setProperty('KEY', id());
  if (!p.getProperty('TOPIC')) p.setProperty('TOPIC', 'sos-' + id());
  if (!p.getProperty('ROOT')) p.setProperty('ROOT', DriveApp.createFolder('SOS recordings').getId());
  if (!p.getProperty('EMAIL')) p.setProperty('EMAIL', Session.getEffectiveUser().getEmail());
  MailApp.sendEmail(p.getProperty('EMAIL'), 'SOS button: email works', 'Setup ran. Alerts will come to this address.');
  console.log(connectTelegram(p));
  console.log('Setup finished. Keep the values below private. Do not share this log.');
  console.log('KEY: ' + p.getProperty('KEY'));
  console.log('ALERT CHANNEL (only for ntfy, optional): ' + p.getProperty('TOPIC'));
}

function doGet() { return ContentService.createTextOutput('SOS receiver is running.'); }

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents), p = PropertiesService.getScriptProperties();
    if (!p.getProperty('KEY') || d.key !== p.getProperty('KEY')) return reply({ ok: false, error: 'bad key' });
    if (d.type === 'ping') {
      if (d.topic && d.topic !== p.getProperty('TOPIC')) return reply({ ok: false, error: 'bad topic' });
      return reply({ ok: true, relay: true, telegram: !!(p.getProperty('TELEGRAM_TOKEN') && p.getProperty('TELEGRAM_CHAT')) });
    }
    if (d.type === 'push') { pushAlert(p, d.push || {}); return reply({ ok: true }); }
    if (!/^[\w-]{10,60}$/.test(d.session)) return reply({ ok: false, error: 'bad session' });
    const name = String(d.name || 'SOS').slice(0, 40), t = TEXT[d.lang === 'es' ? 'es' : 'en'], tz = Session.getScriptTimeZone();
    const time = Utilities.formatDate(new Date(Number(d.at)), tz, 'yyyy-MM-dd HH.mm.ss');
    const folder = sessionFolder(p, d, t, name, time);

    if (d.type === 'audio') {
      if (String(d.data).length > 4000000) return reply({ ok: false, error: 'too large' });
      const ext = d.mime === 'audio/webm' ? 'webm' : 'm4a';
      const file = String(d.n).padStart(4, '0') + ' ' + time + '.' + ext;
      if (!folder.getFilesByName(file).hasNext())
        folder.createFile(Utilities.newBlob(Utilities.base64Decode(d.data), d.mime, file));
    } else if (d.type === 'loc') {
      const url = 'https://maps.google.com/?q=' + Number(d.lat) + ',' + Number(d.lng);
      log(folder, time + '  ' + url + '  (+/- ' + Number(d.acc) + ' m)');
      once(p, 'loc_' + d.session, () => mail(p, d, t, t.location + name, url + '\n\n' + t.files + folder.getUrl()));
    } else if (d.type === 'start') {
      once(p, 'start_' + d.session, () => {
        log(folder, time + '  ' + t.pressed);
        mail(p, d, t, name + ': ' + t.pressed, time + '\n\n' + t.files + folder.getUrl());
      });
    } else if (d.type === 'stop') {
      once(p, 'stop_' + d.session, () => log(folder, time + '  ' + t.stopped));
    }
    return reply({ ok: true });
  } catch (err) { return reply({ ok: false, error: String(err) }); }
}

function sessionFolder(p, d, t, name, time) {
  const k = 'folder_' + d.session;
  let id = p.getProperty(k);
  if (!id) locked(() => {
    id = p.getProperty(k);
    if (!id) {
      id = DriveApp.getFolderById(p.getProperty('ROOT')).createFolder((d.test ? t.practice : 'SOS') + ' ' + name + ' ' + time).getId();
      p.setProperty(k, id);
    }
  });
  return DriveApp.getFolderById(id);
}
function log(folder, line) {
  const it = folder.getFilesByName('Locations.txt');
  if (it.hasNext()) { const f = it.next(); f.setContent(f.getBlob().getDataAsString() + '\n' + line); }
  else folder.createFile('Locations.txt', line);
}
function once(p, k, fn) { if (!p.getProperty(k)) { fn(); p.setProperty(k, '1'); } }
// Sends one alert: through Telegram when it is set up, otherwise through ntfy.
function pushAlert(p, m) {
  const title = String(m.title || 'SOS').slice(0, 200), message = String(m.message || '').slice(0, 1000);
  const click = /^https:\/\/maps\.google\.com\//.test(m.click) ? m.click : '';
  if (p.getProperty('TELEGRAM_TOKEN') && p.getProperty('TELEGRAM_CHAT')) {
    const mark = Number(m.priority) === 3 ? '' : '\u{1F6A8} ';
    telegram(p, 'sendMessage', { chat_id: p.getProperty('TELEGRAM_CHAT'), text: [mark + title, message, click].filter(String).join('\n') });
    return;
  }
  const body = { topic: p.getProperty('TOPIC'), title: title, message: message, priority: Number(m.priority) || 5 };
  if (Array.isArray(m.tags)) body.tags = m.tags.slice(0, 3).map(String);
  if (click) body.click = click;
  const code = call('https://ntfy.sh/', body).getResponseCode();
  if (code !== 200) throw new Error('ntfy ' + code);
}
function telegram(p, method, body) {
  const r = call('https://api.telegram.org/bot' + p.getProperty('TELEGRAM_TOKEN').trim() + '/' + method, body);
  if (r.getResponseCode() !== 200) throw new Error('Telegram ' + r.getResponseCode());
  return JSON.parse(r.getContentText()).result;
}
function call(url, body) {
  return UrlFetchApp.fetch(url, { method: 'post', contentType: 'application/json', payload: JSON.stringify(body), muteHttpExceptions: true });
}

// Finds the chat where you wrote to your bot, then sends a test alert there.
function connectTelegram(p) {
  if (!p.getProperty('TELEGRAM_TOKEN')) return 'TELEGRAM: not set up. Add TELEGRAM_TOKEN in Project Settings, Script Properties.';
  try {
    let who = '';
    if (!p.getProperty('TELEGRAM_CHAT')) {
      const chats = telegram(p, 'getUpdates', {}).filter(u => u.message && u.message.chat.type === 'private').map(u => u.message.chat);
      if (!chats.length) return 'TELEGRAM: open your bot in Telegram, send it any message, then run setup again.';
      const chat = chats[chats.length - 1];
      p.setProperty('TELEGRAM_CHAT', String(chat.id));
      who = ' Alerts go to: ' + (chat.first_name || 'your chat') + '.';
    }
    pushAlert(p, { title: 'SOS button connected', message: 'Alerts will arrive here.', priority: 3 });
    return 'TELEGRAM: working.' + who + ' Check your phone for a message.';
  } catch (err) {
    return 'TELEGRAM: failed (' + String(err).replace(/bot[^/\s]+/g, 'bot...') + '). A 401 or 404 means the token was not copied correctly.';
  }
}

// A failed email must never block the recordings, so note it and carry on.
function mail(p, d, t, subject, body) {
  try { MailApp.sendEmail(p.getProperty('EMAIL'), (d.test ? t.practice : 'SOS') + ': ' + subject, body); }
  catch (err) { console.error('Email failed: ' + err); }
}
function locked(fn) { const l = LockService.getScriptLock(); l.waitLock(20000); try { fn(); } finally { l.releaseLock(); } }
function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
