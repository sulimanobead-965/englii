// Checks every lesson before publishing. Usage: node scripts/validate.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');

const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const content = fs.readFileSync(path.join(root, 'content.js'), 'utf8');
const dataPart = app.split('/* ---------- app ----------')[0];
const ctx = {};
vm.createContext(ctx);
vm.runInContext((content + '\n' + dataPart + '\n;this.__d={V,F,LS,CAT,LEV,EXTRA};').replace(/^const /gm, 'var '), ctx);
const { V, F, LS, CAT, EXTRA } = ctx.__d;

const artSrc = fs.existsSync(path.join(root, 'art.js')) ? fs.readFileSync(path.join(root, 'art.js'), 'utf8') : '';
const artBlock = artSrc.split('const MOTIFS = {')[1] || '';
const artMotifs = new Set([...artBlock.split('\nconst CAT_DEFAULT')[0].matchAll(/^  (\w+): p =>/gm)].map(m => m[1]));
const errors = [];
const warn = [];
const titles = new Set();
const key = w => { const c = w.toLowerCase().replace(/[^a-z'-]/g, '').replace(/^['-]+|['-]+$/g, '').replace(/'s$/, ''); return V[c] ? c : F[c]; };

for (const [k, e] of Object.entries(EXTRA.words || {})) {
  if (!Array.isArray(e) || e.length < 4) errors.push(`word "${k}": must be [ipa, pos, arabic, definition, [before, after]?]`);
  else {
    if (!/^\/.+\/$/.test(e[0])) errors.push(`word "${k}": IPA must look like /.../`);
    if (!['n.', 'v.', 'adj.', 'adv.'].includes(e[1])) errors.push(`word "${k}": pos must be n. v. adj. or adv.`);
    if (!/[\u0600-\u06FF]/.test(e[2])) errors.push(`word "${k}": Arabic translation missing`);
    if (k !== k.toLowerCase()) errors.push(`word "${k}": key must be lowercase`);
  }
}
for (const [f, k] of Object.entries(EXTRA.forms || {})) if (!V[k]) errors.push(`form "${f}" points to missing word "${k}"`);

LS.forEach((L, i) => {
  const id = `lesson ${i} "${L.t}"`;
  if (titles.has(L.t)) errors.push(`${id}: duplicate title`);
  titles.add(L.t);
  if (!CAT[L.c]) errors.push(`${id}: bad category ${L.c}`);
  if (![0, 1, 2].includes(L.l)) errors.push(`${id}: bad level ${L.l}`);
  const isDaily = i >= LS.length - (EXTRA.lessons || []).length;
  if (isDaily) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(L.d || '')) errors.push(`${id}: daily lesson needs d: "YYYY-MM-DD"`);
    if (!L.src) errors.push(`${id}: daily lesson needs src (where the facts came from)`);
    const words = L.p.join(' ').split(/\s+/).length;
    const min = [170, 240, 280][L.l];
    if (L.p.length < 7) errors.push(`${id}: needs at least 7 paragraphs (has ${L.p.length})`);
    if (words < min) errors.push(`${id}: too short for its level (${words} words, need ${min}+)`);
    if (L.q.length !== 5 || L.f.length !== 5) errors.push(`${id}: needs exactly 5 discussion and 5 further-discussion questions`);
    if (L.v.length < 4 || L.v.length > 6) errors.push(`${id}: needs 4-6 vocabulary words`);
  }
  const text = (L.p.join(' ') + ' ' + L.q.join(' ') + ' ' + L.f.join(' ')).split(/\s+/);
  const used = new Set(text.map(key).filter(Boolean));
  for (const k of L.v) {
    if (!V[k]) errors.push(`${id}: vocabulary "${k}" is not in the dictionary`);
    else {
      if (!used.has(k)) errors.push(`${id}: vocabulary "${k}" does not appear in the article or questions`);
      if (isDaily && (!V[k][3] || !V[k][4])) errors.push(`${id}: vocabulary "${k}" needs a definition and an example sentence`);
    }
  }
  if (L.a && (!Array.isArray(L.a) || L.a.length < 1 || L.a.length > 2)) errors.push(`${id}: a must list 1-2 motifs`);
  if (L.a && artMotifs.size && L.a.some(k => !artMotifs.has(k))) errors.push(`${id}: unknown cover motif in a: ${L.a.join(', ')}`);
  if (!Array.isArray(L.p) || L.p.some(p => typeof p !== 'string' || !p.trim())) errors.push(`${id}: empty paragraph`);
  (L.tb || []).forEach((T, j) => {
    if (!T.t || !Array.isArray(T.h) || !Array.isArray(T.r)) errors.push(`${id}: table ${j} needs t, h and r`);
    else if (T.r.some(r => !Array.isArray(r) || r.length !== T.h.length)) errors.push(`${id}: table ${j} rows must have ${T.h.length} cells`);
  });
  (L.ch || []).forEach((C, j) => {
    if (!C.t || !Array.isArray(C.x) || !Array.isArray(C.y) || C.x.length !== C.y.length || !C.y.length) errors.push(`${id}: chart ${j} needs t and matching x/y lists`);
    else if (C.y.some(v => typeof v !== 'number' || !isFinite(v))) errors.push(`${id}: chart ${j} values must be numbers`);
    if (C.type && !['bar', 'line'].includes(C.type)) errors.push(`${id}: chart ${j} type must be bar or line`);
  });
  (L.ex || []).forEach((P, j) => { if (!P.q || !P.a) errors.push(`${id}: practice problem ${j} needs q and a`); });
});

if (warn.length) console.log(warn.join('\n'));
if (errors.length) { console.error('FAILED\n' + errors.join('\n')); process.exit(1); }
console.log(`OK: ${LS.length} lessons (${(EXTRA.lessons || []).length} daily), ${Object.keys(V).length} dictionary words`);
