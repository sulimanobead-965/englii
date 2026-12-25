// Prints the lessons (newest first) with their vocabulary as JSON, for the Instagram card script.
global.window = {}; global.location = { hash: '', search: '', origin: '' };
global.document = { addEventListener() {}, querySelector() { return null }, querySelectorAll() { return [] }, getElementById() { return null } };
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'content.js'), 'utf8') + fs.readFileSync(path.join(root, 'app.js'), 'utf8').split('/* ---------- app ---------- */')[0];
eval(src + `;global.__OUT = LS.map((L, i) => L.hide ? null : ({ i, t: L.t, c: CAT[L.c][0], d: L.d || '', img: L.img || '', v: L.v.filter(k => V[k]).map(k => ({ w: k, ipa: V[k][0], pos: V[k][1], def: V[k][3], ex: V[k][4] || null })) }));`);
const out = global.__OUT.filter(Boolean).sort((a, b) => (b.d + String(b.i).padStart(5, '0')).localeCompare(a.d + String(a.i).padStart(5, '0')));
process.stdout.write(JSON.stringify(out));
