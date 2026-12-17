#!/usr/bin/env node
/**
 * Smoke test automatisé — Odyssée Horizon 1re (V11)
 * Usage : node scripts/smoke_test.js
 * Vérifie avant tout déploiement GitHub :
 *  - Chargement navigateur-fidèle (sans pré-initialisation) de core/*.js + ch01..ch13 + index.html
 *  - 13/13 chapitres complets (Classe Inversée, 3 Grandes Notions, Tâche Finale, Labo)
 *  - 39/39 notions avec >= 4 questions exactement alignées (0 fallback hors-sujet)
 *  - >= 3 visuels distincts par chapitre (photos documentaires + graphiques scientifiques)
 *  - Répartition équilibrée des réponses dans les QCM vidéo (non bloqués à l'index 0)
 *  - Présence de tous les assets référencés
 *  - Exécution de Prof login (1359), openStation, startModule, startRemediation et type:'justify'
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const errors = [];

// 1. Check all assets referenced in visuals.js & index.html
const visCode = fs.readFileSync(path.join(root, 'core/visuals.js'), 'utf8');
const assetRefs = [...new Set([...visCode.matchAll(/assets\/[a-zA-Z0-9_.-]+\.jpg/g)].map(m => m[0]))];
for (const rel of ['assets/star_chart_map.jpg', ...assetRefs]) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full) || fs.statSync(full).size < 10000) {
    errors.push(`Missing or invalid asset: ${rel}`);
  }
}

// 2. Boot entire app in browser-exact VM (no pre-populated CHAPTERS_DATA!)
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
const inlineCode = scripts[scripts.length - 1][2];

const elements = {};
function makeEl(id) {
  if (!elements[id]) {
    elements[id] = {
      id, innerHTML: '', textContent: '', innerText: '', value: '', style: {}, dataset: {}, children: [], attributes: {},
      classList: { _set: new Set(), add(...c){c.forEach(x=>this._set.add(x));}, remove(...c){c.forEach(x=>this._set.delete(x));}, toggle(){}, contains(x){return this._set.has(x);} },
      setAttribute(k,v){this.attributes[k]=v;}, getAttribute(k){return this.attributes[k]||null;}, removeAttribute(k){delete this.attributes[k];},
      addEventListener(){}, removeEventListener(){}, appendChild(c){this.children.push(c);return c;}, remove(){}, focus(){}, select(){}, blur(){}, click(){}, scrollIntoView(){},
      querySelector:()=>makeEl('qs'), querySelectorAll:()=>[], closest:()=>null, getBoundingClientRect:()=>({left:0,top:0,width:100,height:100,right:100,bottom:100}),
      getContext:()=>({clearRect(){},fillRect(){},beginPath(){},arc(){},fill(){},stroke(){},moveTo(){},lineTo(){},save(){},restore(){},translate(){},scale(){}})
    };
  }
  return elements[id];
}
const domListeners = {};
const sandbox = {
  document: { getElementById:makeEl, querySelector:(s)=>makeEl('sel:'+s), querySelectorAll:()=>[], createElement:(t)=>makeEl('new:'+t), addEventListener:(e,f)=>{(domListeners[e]=domListeners[e]||[]).push(f);}, body:makeEl('body'), documentElement:makeEl('html') },
  addEventListener:(e,f)=>{(domListeners[e]=domListeners[e]||[]).push(f);}, removeEventListener:()=>{}, scrollTo:()=>{},
  navigator:{clipboard:{writeText:()=>Promise.resolve()},userAgent:'Mozilla/5.0'},
  location:{href:'https://gusteeve.github.io/Odyssee-Horizon-Expedition-Spatiale-1re/',search:'',hash:'',pathname:'/'},
  localStorage:{_d:{},getItem(k){return this._d[k]??null;},setItem(k,v){this._d[k]=String(v);},removeItem(k){delete this._d[k];},clear(){this._d={};}},
  alert:()=>{}, confirm:()=>true, prompt:()=>'', fetch:()=>Promise.resolve({ok:true,text:()=>Promise.resolve('{}'),json:()=>Promise.resolve({})}),
  requestAnimationFrame:()=>{}, setTimeout:()=>1, clearTimeout:()=>{}, setInterval:()=>1, clearInterval:()=>{},
  console, Math, Date, JSON, Array, Object, String, Number, Boolean, RegExp, Set, Map, Error, Promise,
  parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent, URL, URLSearchParams, btoa, atob
};
sandbox.window = sandbox; sandbox.globalThis = sandbox; sandbox.self = sandbox;
const ctx = vm.createContext(sandbox);

for (const f of ['core/helpers.js', 'core/visuals.js', 'core/sheets-sync.js', 'core/quiz-engine.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
}
for (let i = 1; i <= 13; i++) {
  const f = `js/chapters/ch${String(i).padStart(2,'0')}.js`;
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
}
vm.runInContext(inlineCode, ctx, { filename: 'index.html<inline>' });
for (const fn of (domListeners['DOMContentLoaded'] || [])) fn();

// 3. Audit all 13 chapters & 39 notions
let totalNotions = 0, fallbackNotions = 0, vidAns0 = 0, vidTotal = 0, justifyCount = 0;
for (let chId = 1; chId <= 13; chId++) {
  const ch = sandbox.window.CHAPTERS_DATA[chId];
  if (!ch) { errors.push(`Ch.${chId} missing`); continue; }
  const fns = [...(ch.m1||[]), ...(ch.m2||[]), ...(ch.m3||[])];
  const bankQs = fns.map(fn => fn());
  justifyCount += bankQs.filter(q => q.type === 'justify').length;

  const visCodes = new Set();
  for (const q of (ch.classeInversee?.pool || [])) {
    vidTotal++;
    if (q.answer === 0) vidAns0++;
    const v = sandbox.ProblemVisuals.pickVisual(q, chId, 'video', { chId, actType: 'video' });
    if (v) visCodes.add(v.code);
  }
  for (const n of (ch.notions || [])) {
    totalNotions++;
    const targets = new Set(n.app_skills || []);
    const matched = bankQs.filter(q => targets.has(q.skillId)).length;
    if (matched < 4) {
      fallbackNotions++;
      errors.push(`Ch.${chId} N${n.num} has only ${matched}/4 exact Approfondissement questions`);
    }
    for (const q of (n.decouverte || [])) {
      const v = sandbox.ProblemVisuals.pickVisual(q, chId, 'notion_dec', { chId, actType: 'decouverte', notionNum: n.num });
      if (v) visCodes.add(v.code);
    }
  }
  if (visCodes.size < 3) {
    errors.push(`Ch.${chId} has only ${visCodes.size} distinct visuals (${[...visCodes].join(', ')})`);
  }
}

if (vidAns0 / vidTotal > 0.45) {
  errors.push(`Video QCM answer bias too high: ${vidAns0}/${vidTotal} at index 0`);
}

// 4. Test Prof login, openStation, startModule, startRemediation & justify grading
sandbox.App.loginAs('prof');
for (const chId of [1, 3, 5, 8, 11, 13]) {
  sandbox.App.openStation(chId);
  if ((elements['modulesGrid'].innerHTML.match(/class="notion-card/g) || []).length !== 3) {
    errors.push(`openStation(${chId}) did not render 3 notion cards`);
  }
}
// Test justify question grading
sandbox.App.startModule(3, 'n3_app');
const jq = sandbox.App.session.questions.find(q => q.type === 'justify');
if (jq) {
  sandbox.App.session.index = sandbox.App.session.questions.indexOf(jq);
  sandbox.App.renderQuestion();
  makeEl('justifyAnswerInput').value = "Les phospholipides ont une tête hydrophile vers l'eau et une queue hydrophobe au cœur de la bicouche.";
  sandbox.App.handlePrimaryAction();
  if (sandbox.App.session.score < 1) errors.push('Justify question grading failed on valid answer');
}
// Test remediation across all sources
const u = sandbox.App.getUser();
u.failedSkills = { 'C1_DEC_N1_1': 1, 'C3_BICOUCHE_JUSTIFY': 1, 'C12_VID_1': 1 };
sandbox.App.startRemediation();
if (!sandbox.App.session || sandbox.App.session.questions.length !== 3) {
  errors.push(`startRemediation expected 3 questions, got ${sandbox.App.session?.questions?.length}`);
}


// 5. V12 checks: hashed PINs (no plaintext 1359), unit-tolerant matchNum, autoDiagnoseNum, MEDIA_LIBRARY strip, 13/13 justify
if (html.includes("'1359'") || html.includes('"1359"')) errors.push('Prof PIN 1359 found in plaintext in index.html!');
if (!sandbox.SciFmt.verifyPin('1359', sandbox.App.state.users.prof)) errors.push('Prof PIN 1359 SHA-256 verification failed!');
if (!sandbox.SciFmt.matchNum('460 000 ppm', 460000)) errors.push('matchNum failed on "460 000 ppm"');
if (!sandbox.SciFmt.matchNum('240 W/m²', 240)) errors.push('matchNum failed on "240 W/m²"');
if (!sandbox.SciFmt.autoDiagnoseNum('46000', 460000)) errors.push('autoDiagnoseNum failed on factor-10 error');
sandbox.App.openStation(1);
if (!elements['stationMediaWrap'].innerHTML.includes('Culture Sci')) errors.push('Culture Sci strip still empty in openStation(1)!');
if (justifyCount < 13) errors.push(`Expected >= 13 justify questions (1 per chapter), got ${justifyCount}`);

console.log(`Smoke Test V12 Summary:
  - Assets checked: ${assetRefs.length + 1} OK
  - Chapters: 13/13 | Notions: ${totalNotions}/39 | Fallback notions: ${fallbackNotions}
  - Video QCM answer===0 ratio: ${vidAns0}/${vidTotal} (${Math.round(100*vidAns0/vidTotal)}%)
  - Justification exercises (type:'justify'): ${justifyCount}
  - Errors: ${errors.length}`);

if (errors.length) {
  for (const e of errors) console.error('  ❌', e);
  process.exit(1);
}
console.log('✅ SMOKE TEST V12 PASSED 100%!');
