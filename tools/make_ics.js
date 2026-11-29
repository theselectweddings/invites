/* "Add all events to your calendar": makes COUPLE-SLUG/events.ics from that wedding's wedding.js.
   Usage: node tools/make_ics.js cheshtha-shubham
   Run again whenever events, times or venues change. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const slug = process.argv[2];
if (!slug) { console.error('usage: node tools/make_ics.js COUPLE-SLUG'); process.exit(1); }
const dir = path.join(__dirname, '..', slug);
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir, 'wedding.js'), 'utf8'), ctx);
const W = ctx.window.WEDDING;
const url = `https://invite.selectindia.co/${slug}/`;
const esc = s => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const utc = iso => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const fold = l => { const out = []; while (Buffer.byteLength(l) > 74) { let i = 74; while (Buffer.byteLength(l.slice(0, i)) > 74) i--; out.push(l.slice(0, i)); l = ' ' + l.slice(i); } out.push(l); return out.join('\r\n'); };
const couple = `${W.couple.first} & ${W.couple.second}`;
const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//The Select//Wedding Invite//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
  `X-WR-CALNAME:${esc(couple + ' · Wedding')}`];
const stamp = utc(new Date().toISOString());
let n = 0;
(W.days || []).forEach(d => (d.events || []).forEach(e => {
  if (!e.start) return;
  const end = e.end || new Date(new Date(e.start).getTime() + 4 * 36e5).toISOString();
  const venue = e.venue || (W.venue || {}).name || '';
  const loc = e.address || [venue, (W.venue || {}).city].filter(Boolean).join(', ');
  const map = e.map || (W.venue || {}).mapLink || '';
  const desc = [`${e.name} · ${couple}'s wedding`, e.dress ? `Dress code: ${e.dress}` : '', map ? `Directions: ${map}` : '', `Invitation: ${url}`].filter(Boolean).join('\n');
  lines.push('BEGIN:VEVENT', `UID:${slug}-${++n}@invite.selectindia.co`, `DTSTAMP:${stamp}`, `DTSTART:${utc(e.start)}`, `DTEND:${utc(end)}`,
    `SUMMARY:${esc(e.name + ' · ' + couple)}`, `LOCATION:${esc(loc)}`, `DESCRIPTION:${esc(desc)}`, `URL:${url}`,
    'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', `DESCRIPTION:${esc(e.name + ' starts in 2 hours')}`, 'END:VALARM', 'END:VEVENT');
}));
lines.push('END:VCALENDAR');
fs.writeFileSync(path.join(dir, 'events.ics'), lines.map(fold).join('\r\n') + '\r\n');
console.log(`${slug}/events.ics · ${n} events`);
