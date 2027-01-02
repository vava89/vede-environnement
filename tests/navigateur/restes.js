// Dossier et tableau, petits restes (m256 ; défauts et décisions D1 à D9 de sa section, .claude/conception-mineurs.md), dans Chromium, sur des
// données fictives (« Étude fictive », « 12 rue Fictive », « Nom Fictif », 99000 Ville-Exemple, 06 39 98 xx xx). Cas, lançables seuls par --cas=A1,J… :
//   A1 photo citée que la base n'a plus : accueil, liste, rappel, carte, fiche de l'anomalie, croix, lecture refusée ; A2 la même, façade ; A3 export ZIP,
//     fiche PDF, sauvegarde et restauration ; A4 second affichage ouvert ; A5 place pleine pendant l'ajout d'une photo, ou la croix ;
//   m267 : A6 photo que l'appareil n'a plus ou ne sait plus lire, aux exports (étude complète, fiches, fiche d'un dossier, tableau) ; A7 base fermée
//     pendant un export ; A8 restauration par-dessus la panne, et d'une sauvegarde faite pendant la panne ; A9 l'écran après un export qui perd une photo ou
//     la retrouve, tableau et CSV seuls, sur téléphone et sur grand écran (A6 à A9 seuls, avant m267 : voir LISEZMOI).
//   B « Pas de photo pour cette anomalie » après une photo ajoutée puis supprimée. D liens d'appel de l'en-tête du dossier. E en-têtes du tableau sur
//   deux lignes. F numéro écrit trois fois (témoin, m246). H rappels du dossier, étude quittée. J « Retirer la dernière » absence, suites de gestes ;
//   m263 (D3) : motif choisi au dossier, puis ôté au constat (J seul, avant m263 : 24/30 ; après : 30/30).
//   K cadre de signature. L colonnes du cadastre et du propriétaire. M façades choisies dans deux affichages.
//   N date de visite écrite par l'application : celle du jour tant que rien n'est noté, sinon gardée et dite (m266) ; de même quand le motif est ôté au constat.
// usage : node tests/navigateur/restes.js [-v] [--cas=A1,B…] [--app=<dossier>]
'use strict';
const fs = require('fs'), path = require('path'), C = require('./commun.js');
const R = C.rapport('restes');
const CHOIX = (process.argv.find(a => /^--cas=/.test(a)) || '').slice(6).toUpperCase().split(',').filter(Boolean);
const E = '#/e/e1', V = n => E + '/v/v' + n, F = (n, a) => V(n) + '/a/a' + a, ATT = 8000, T0 = '2026-12-10T08:00:00.000Z';
const VIS = {statut: 'visitee', dateVisite: '2026-12-10'}, PERDU = 'Modifié dans une autre fenêtre : relu. Refaites votre dernière saisie.';

const egal = (nom, vu, att) => R.ok(JSON.stringify(vu) === JSON.stringify(att), nom + (JSON.stringify(vu) === JSON.stringify(att) ? '' : ' : ' + JSON.stringify(vu) + ' au lieu de ' + JSON.stringify(att)));
async function cas(nom, fn){ try { await fn(); } catch (e){ R.ok(false, nom + ' : exception du test : ' + String(e && e.message || e).split('\n')[0]); } }

/* ---- Étude fictive écrite dans la base (comme ecrans.js) : o.nb dossiers v0, v1… et leurs champs o.v ; o.a : anomalies [dossier, champs] a0, a1… ;
   o.ph : photos [dossier, anomalie ou null (façade)] p0, p1…, ajoutées après celles que l'anomalie cite déjà ; o.id : étude (« e1 ») */
const semer = (p, o) => p.evaluate(async ([o, t]) => {
  const T = window.__VT, id = o.id || 'e1', vs = [], as = [], ph = [];
  const img = i => { const c = document.createElement('canvas'); c.width = 60; c.height = 40; const g = c.getContext('2d'); g.fillStyle = 'hsl(' + i * 67 + ',60%,50%)'; g.fillRect(0, 0, 60, 40);
    const b = atob(c.toDataURL('image/jpeg').split(',')[1]), u = new Uint8Array(b.length); for (let k = 0; k < b.length; k++) u[k] = b.charCodeAt(k); return u.buffer; };
  for (let i = 0; i < o.nb; i++) vs.push(Object.assign({id: 'v' + i, etudeId: id, ordre: i, numero: String(i + 1), adresse: (12 + 2 * i) + ' rue Fictive', commune: '99000 Ville-Exemple', nom: 'Nom Fictif', tel: '', mail: '',
    domicile: '', domVille: '', rdv: '', refCad: '', demande: '', typeProp: '', nbLog: '', excel: [], statut: 'a_visiter', dateVisite: '', aucuneAnomalie: false, obsEP: '', obsEU: '', observations: '', createdAt: t, updatedAt: t}, (o.v || {})[i]));
  (o.a || []).forEach(([vi, x], i) => as.push(Object.assign({id: 'a' + i, etudeId: id, visiteId: 'v' + vi, reseau: 'EU', observation: 'Observation fictive ' + i, preconisation: 'Travaux fictifs ' + i, localisation: 'façade arrière', photos: [],
    photoNonRequise: false, brouillon: false, createdAt: '2026-12-10T08:' + String(i).padStart(2, '0') + ':00.000Z', updatedAt: t}, x)));
  (o.ph || []).forEach(([vi, ai], i) => { const k = 'p' + i; ph.push(Object.assign({id: k, anomalieId: ai, visiteId: 'v' + vi, etudeId: id, data: img(i), type: 'image/jpeg', w: 60, h: 40, createdAt: t}, ai ? {} : {role: 'facade'}));
    if (ai) as.find(a => a.id === ai).photos.push(k); else vs[vi].facade = {pid: k, createdAt: t}; });
  await T.DB.put('etudes', {id, nom: 'Étude fictive', createdAt: t, updatedAt: t, lastExportAt: null, fiche: {}, source: null});
  await T.DB.putMany('visites', vs); await T.DB.putMany('anomalies', as); await T.DB.putMany('photos', ph); T.S.etude = null;   /* relue au prochain affichage */
}, [o, T0]);
const vider = p => p.evaluate(async () => { await window.__VT.deleteEtudeData('e1'); window.__VT.S.etude = null; });
async function refaire(p, o){ await vider(p); await semer(p, o); }
/* écran h affiché par l'application (lien touché au clavier : jamais filtré), fenêtres d'avant fermées */
const aller = (p, h) => p.evaluate(async h => {
  const T = window.__VT, att = ms => new Promise(f => setTimeout(f, ms));
  for (let k = 0; k < 20 && document.querySelector('#modal-root .modal-back'); k++){ document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape'})); await att(60); }
  T.S.shownHash = ''; const a = document.createElement('a'); a.href = h; document.body.appendChild(a); a.click(); a.remove();
  for (let k = 0; k < 200 && T.S.shownHash !== h; k++) await att(25);
  if (T.S.shownHash !== h) throw new Error('écran ' + h + ' non affiché (' + T.S.shownHash + ')');
  await att(250);
}, h);
const capter = p => p.evaluate(() => { window.__msg = []; const t = document.getElementById('toast'); new MutationObserver(() => { if (t.textContent) window.__msg.push(t.textContent); }).observe(t, {childList: true, characterData: true, subtree: true}); });
const oublier = p => p.evaluate(() => { window.__msg.length = 0; }), messages = p => p.evaluate(() => window.__msg.slice());
const attend = (p, f, a, ms) => p.waitForFunction(f, a, {timeout: ms || ATT}).then(() => true, () => false);
/* clic sur un élément, s'il est là et se voit ; faux sinon (le code d'avant n'a pas la croix) */
async function toucher(p, sel){ const l = p.locator(sel).first(); if (!await l.count() || !await l.isVisible()) return false; await l.tap(); await C.pause(p, 500); return true; }

/* ---- Ce que montrent la base et l'écran ---- */
const enBase = (p, st, id) => p.evaluate(async ([st, id]) => { await window.__VT.flushSaves(); return window.__VT.DB.get(st, id); }, [st, id]);
const photosEnBase = async (p, id) => { const a = await enBase(p, 'anomalies', id); return a.photos.concat(a.photoNonRequise ? 'sans photo' : []); };
/* fiche de l'anomalie affichée : vignettes (identifiant de la photo, ou « introuvable »), texte de la grille vide, case « Pas de photo » */
const fiche = p => p.evaluate(() => { const g = document.querySelector('#ph-grid'), w = document.querySelector('#nophoto-wrap');
  return {vues: [...g.querySelectorAll('.ph')].map(b => b.querySelector('img') ? b.dataset.pid : /^Photo introuvable$/.test(b.textContent) ? 'introuvable' : '?'), vide: /Aucune photo/.test(g.textContent), casePhoto: w.hidden ? 'cachée' : w.querySelector('input').checked ? 'cochée' : 'vide'}; });
const FICHE = (vues, casePhoto) => ({vues, vide: !vues.length, casePhoto});
const carte = (p, aid) => p.evaluate(aid => { const c = [...document.querySelectorAll('.alist a.anom')].find(x => x.getAttribute('href').endsWith('/a/' + aid)), t = s => { const e = c && c.querySelector(s); return e ? e.textContent.trim() : ''; }; return [t('.aph'), t('.amiss')]; }, aid);
const rappels = p => p.evaluate(() => [...document.querySelectorAll('#issues-box li')].map(x => x.textContent));
const signales = p => p.evaluate(() => [...document.querySelectorAll('#vlist .vrow')].filter(r => r.querySelector('.flag')).map(r => r.dataset.vid));
const facade = p => p.evaluate(() => { const b = document.querySelector('#facade-box'), h = b.querySelector('.ph'); return [h ? h.querySelector('img') ? 'photo' : /^Photo introuvable$/.test(h.textContent) ? 'introuvable' : '?' : 'rien'].concat([...b.querySelectorAll('.btnrow button')].map(x => x.textContent)); });
const POSER = ['Prendre la photo de la façade', 'Depuis la galerie'], CHANGER = ['Remplacer', 'Supprimer'];
/* photos que ni anomalie ni façade ne citent, puis identifiants cités sans photo */
const orphelines = p => p.evaluate(async () => { const D = window.__VT.DB; await window.__VT.flushSaves(); const c = new Set(), ph = new Set((await D.all('photos')).map(x => x.id)); (await D.all('anomalies')).forEach(a => a.photos.forEach(x => c.add(x))); (await D.all('visites')).forEach(v => v.facade && c.add(v.facade.pid));
  return [[...ph].filter(x => !c.has(x)).length, [...c].filter(x => !ph.has(x)).length]; });

/* ---- Images, fichiers, second affichage ---- */
/* image produite par un canevas de la page : jamais une photo réelle */
const image = async (p, coul) => ({name: 'image-fictive.png', mimeType: 'image/png', buffer: Buffer.from(await p.evaluate(coul => { const c = document.createElement('canvas'); c.width = 320; c.height = 240; const g = c.getContext('2d'); g.fillStyle = coul; g.fillRect(0, 0, 320, 240); g.fillStyle = '#fff'; g.fillRect(80, 60, 160, 120); return c.toDataURL('image/png').split(',')[1]; }, coul), 'base64')});
async function choisir(p, sel, coul){   /* un écran pas encore relu refuse le geste (m244) : refait */
  const f = await image(p, coul || '#468');
  for (let k = 0; k < 5; k++){ const [fc] = await Promise.all([p.waitForEvent('filechooser', {timeout: 2000}).catch(() => null), p.click(sel)]); if (fc) return fc.setFiles([f]); }
  throw new Error('sélecteur de fichiers non ouvert : ' + sel);
}
const GALERIE = '[data-act="photo-gal"]', FACADE = '[data-act="facade-gal"]', CROIX = '[data-act="photo-ote"]';
const dit = (p, re) => attend(p, s => window.__msg.some(m => new RegExp(s).test(m)), re.source);
const octets = `const versB64 = u => { let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, Array.from(u.subarray(i, i + 0x8000))); return btoa(s); }, deB64 = b => { const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };`;
/* export de l'étude affichée, en base 64 ; ce qu'il contient : fichiers (images et PDF), photos de la sauvegarde, colonnes « Photos » et « Fichiers photos » ;
   m267 : csv (sa colonne « Photos »), accord (photos de la sauvegarde et images du ZIP, les mêmes), photos notées manquantes, photos citées par les anomalies et les façades */
const exporter = p => p.evaluate(`(async () => { ${octets} const T = window.__VT, S0 = window.__VT_SAVE; let blob = null; window.__VT_SAVE = async b => { blob = b; return true; }; try { await T.exportEtude(); } finally { window.__VT_SAVE = S0; } return blob && versB64(new Uint8Array(await blob.arrayBuffer())); })()`);
const lireZip = (p, b64) => p.evaluate(`(async b => { ${octets} const z = await JSZip.loadAsync(deB64(b)), noms = Object.keys(z.files).filter(n => !z.files[n].dir).sort(), js = JSON.parse(await z.file(noms.find(n => /sauvegarde\\.json$/.test(n))).async('string'));
  const wb = XLSX.read(await z.file(noms.find(n => /\\/Recapitulatif - [^/]*\\.xlsx$/.test(n))).async('uint8array'), {type: 'array'}), l = XLSX.utils.sheet_to_json(wb.Sheets.Anomalies, {header: 1}), images = {};
  for (const n of noms.filter(n => /\\.pdf$/.test(n))) images[n.replace(/^.*\\//, '')] = ((await z.file(n).async('binarystring')).match(/\\/Subtype \\/Image/g) || []).length;
  const c = (await z.file(noms.find(n => /\\.csv$/.test(n))).async('string')).trim().split('\\r\\n').map(x => x.split(';')), csv = c.slice(1).map(x => x[c[0].indexOf('Photos')]).filter(Boolean);
  const im = noms.filter(n => /\\.(jpg|png)$/.test(n)), accord = im.join() === js.photos.map(x => x.path).sort().join(), citees = js.anomalies.map(a => a.photos.join()).concat(js.visites.map(v => v.facade ? v.facade.pid : ''));
  return {photos: im.map(n => n.replace(/^.*\\//, '')), images, sauvegarde: js.photos.map(x => x.id).sort(), recap: l.slice(1).map(x => x[8] + ' ' + x[9]), csv, accord, absentes: 'photosAbsentes' in js ? js.photosAbsentes : 'aucune', citees}; })(${JSON.stringify(b64)})`);
/* fiche PDF du premier dossier avec la page de ses photos : nombre d'images, « Photo illisible » imprimé */
const annexe = p => p.evaluate(async () => { const T = window.__VT, s = new TextDecoder('latin1').decode(await (await T.fichePdfBlob(T.S.visites[0], {photos: true})).arrayBuffer()); return [(s.match(/\/Subtype \/Image/g) || []).length, /Photo illisible/.test(s)]; });
/* « Restaurer une sauvegarde », « Remplacer » confirmé si l'étude est là */
async function restaurer(p, b64){
  await aller(p, '#/'); await oublier(p); await p.setInputFiles('#in-zip', {name: 'sauvegarde-fictive.zip', mimeType: 'application/zip', buffer: Buffer.from(b64, 'base64')});
  await p.waitForSelector('#modal-root .danger-solid', {timeout: ATT}); await C.pause(p, 600); await p.click('#modal-root .danger-solid');
  if (!await dit(p, /^Étude restaurée/)) throw new Error('restauration : ' + (await messages(p)).join(' | ')); await attend(p, () => !!document.querySelector('.vrow')); await C.pause(p, 300);
}
const voir = (p, h) => p.evaluate(h => { Object.defineProperty(document, 'visibilityState', {configurable: true, get: () => h ? 'hidden' : 'visible'}); document.dispatchEvent(new Event('visibilitychange')); }, h);
/* second affichage sur la même base, en arrière-plan ; de l'un à l'autre */
async function second(A, h, sel){ const q = await A.ctx.newPage(); q.setDefaultTimeout(ATT); q.on('pageerror', e => A.erreurs.push('exception : ' + e.message)); q.on('console', m => { if (m.type() === 'error') A.erreurs.push('console : ' + m.text()); });
  await q.goto(A.url + 'index.html' + h); await q.waitForSelector(sel); await capter(q); await voir(q, true); await A.p.bringToFront(); return q; }
async function passer(de, a){ await voir(de, true); await a.bringToFront(); await oublier(a); await voir(a, false); await C.pause(a, 700); }
/* place pleine : les écritures des réserves nommées sont refusées, leur transaction annulée (comme place.js) ; [] : la place revient */
const plein = (p, l) => p.evaluate(l => { window.__plein = l; if (window.__plein0) return; const O = IDBObjectStore.prototype, put = window.__plein0 = O.put;
  O.put = function(){ const tx = this.transaction, r = put.apply(this, arguments); if (window.__plein.indexOf(this.name) < 0) return r; const e = new DOMException('Encountered full disk while committing the transaction.', 'QuotaExceededError');
    r.addEventListener('success', () => { Object.defineProperty(tx, 'error', {configurable: true, get: () => e}); try { tx.abort(); } catch (x){} }); return r; }; }, l);

/* ---------- A1 : photo d'anomalie citée, absente de la base ---------- */
async function a1({p}){
  await semer(p, {nb: 4, v: [VIS, VIS, VIS, VIS], a: [[0, {photos: ['fant-0']}], [1, {photos: ['fant-1']}], [2, {photos: ['fant-2', 'fant-3'], photoNonRequise: true}], [3, {}]], ph: [[1, 'a1'], [3, 'a3']]});
  await aller(p, '#/');
  egal('A1 accueil : le dossier sans photo lisible est à compléter', await p.textContent('.ec-meta .ec-warn, .ec-meta .ec-ok'), '1 à compléter');
  await aller(p, E); egal('A1 liste : ce dossier seul est signalé', await signales(p), ['v0']);
  await aller(p, V(0)); egal('A1 dossier : rappel et carte', [await rappels(p), await carte(p, 'a0')], [['A1 : aucune photo.'], ['', 'sans photo']]);
  await aller(p, V(1)); egal('A1 dossier dont une autre photo est là : nombre de la carte, rien à compléter', [await rappels(p), await carte(p, 'a1')], [[], ['1', '']]);
  await aller(p, F(0, 0)); egal('A1 fiche : vignette « Photo introuvable », case « Pas de photo » visible', await fiche(p), FICHE(['introuvable'], 'vide'));
  const x = await p.evaluate(s => { const c = document.querySelector(s), v = document.querySelector('#ph-grid .ph'); if (!c) return 'pas de croix'; c.scrollIntoView({block: 'center'}); const b = c.getBoundingClientRect(), r = v.getBoundingClientRect(), t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
    return [b.width >= 40 && b.height >= 40 ? 'croix d\'au moins 40 px' : 'croix ' + b.width + ' × ' + b.height, c.contains(t) ? 'touchable' : 'couverte', c.getAttribute('aria-label'), r.width > 60 && r.height > 60 ? 'vignette entière' : 'vignette ' + r.width + ' × ' + r.height]; }, CROIX);
  egal('A1 croix de la vignette', x, ['croix d\'au moins 40 px', 'touchable', 'Ôter la photo introuvable', 'vignette entière']);
  if (await p.locator('.ph-abs').count()){ await p.locator('.ph-abs').first().tap({position: {x: 30, y: 80}}); await C.pause(p, 500); }
  egal('A1 toucher la vignette n\'ouvre rien ; l\'identifiant reste écrit', [await p.locator('#modal-root .modal').count(), await photosEnBase(p, 'a0')], [0, ['fant-0']]);
  await toucher(p, '#nophoto-wrap'); egal('A1 « Pas de photo » cochée : écrite, l\'identifiant aussi', await photosEnBase(p, 'a0'), ['fant-0', 'sans photo']);
  await aller(p, V(0)); egal('A1 … et le dossier n\'a plus rien à compléter', [await rappels(p), await carte(p, 'a0')], [[], ['', '']]);
  await aller(p, F(0, 0)); await toucher(p, CROIX); egal('A1 la croix ôte l\'identifiant ; « Pas de photo » reste cochée', [await fiche(p), await photosEnBase(p, 'a0')], [FICHE([], 'cochée'), ['sans photo']]);
  /* la photo absente à côté d'une vraie, qui garde son rang */
  await aller(p, F(1, 1)); egal('A1 à côté d\'une vraie photo : les deux vignettes, case cachée', await fiche(p), FICHE(['introuvable', 'p0'], 'cachée'));
  egal('A1 … nommée par son rang, comme en grand et dans la fiche PDF', await p.getAttribute('.ph[data-act="view-photo"]', 'aria-label'), 'Agrandir la photo 2');
  await toucher(p, '.ph[data-pid="p0"][data-act="view-photo"]'); await toucher(p, '#modal-root button:has-text("Supprimer la photo")'); await toucher(p, '#modal-root .danger-solid');
  egal('A1 vraie photo supprimée : sans photo, l\'identifiant de l\'absente reste', [await fiche(p), await photosEnBase(p, 'a1')], [FICHE(['introuvable'], 'vide'), ['fant-1']]);
  await aller(p, V(1)); egal('A1 … rappel et carte', [await rappels(p), await carte(p, 'a1')], [['A1 : aucune photo.'], ['', 'sans photo']]);
  /* deux absentes : la croix touchée deux fois au même endroit n'en ôte qu'une */
  await aller(p, F(2, 2)); egal('A1 deux photos absentes', await fiche(p), FICHE(['introuvable', 'introuvable'], 'cochée'));
  await p.evaluate(s => { const c = document.querySelector(s); if (c) c.scrollIntoView({block: 'center'}); }, CROIX); const b = await p.locator(CROIX).first().boundingBox({timeout: 500}).catch(() => null);
  if (b){ await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await C.pause(p, 150); await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await C.pause(p, 600); }
  egal('A1 croix touchée deux fois à 150 ms : une seule ôtée', await photosEnBase(p, 'a2'), ['fant-3', 'sans photo']);
  /* anomalie supprimée : le nombre de photos dit est celui des photos qui sont là */
  await aller(p, F(1, 1)); await toucher(p, '[data-act="del-anom"]'); egal('A1 « Supprimer » : aucune photo annoncée', await p.textContent('#modal-root .m-body').catch(() => ''), 'L\'anomalie sera effacée.');
  /* lecture refusée par l'appareil (fichier de la base perdu) : introuvable aussi, puis montrée quand elle revient */
  await p.evaluate(() => { const D = window.__VT.DB, g = D.get; window.__rendre = () => { D.get = g; }; D.get = function(st, k){ return st === 'photos' && k === 'p1' ? Promise.reject(new DOMException('Data lost due to missing file. Affected record should be considered irrecoverable', 'NotReadableError')) : g.apply(this, arguments); }; });
  await aller(p, F(3, 3)); egal('A1 lecture refusée : introuvable', await fiche(p), FICHE(['introuvable'], 'vide'));
  await aller(p, V(3)); egal('A1 … rappel et carte', [await rappels(p), await carte(p, 'a3')], [['A1 : aucune photo.'], ['', 'sans photo']]);
  await p.evaluate(() => window.__rendre()); await aller(p, F(3, 3)); egal('A1 … lue de nouveau : montrée', [await fiche(p), await photosEnBase(p, 'a3')], [FICHE(['p1'], 'cachée'), ['p1']]);
  await aller(p, V(3)); egal('A1 … comptée', [await rappels(p), await carte(p, 'a3')], [[], ['1', '']]);
}

/* ---------- A2 : photo de la façade citée, absente de la base ---------- */
async function a2({p}){
  const O = {nb: 2, v: [{facade: {pid: 'fant-f', createdAt: T0}}, {}], ph: [[1, null]]};
  await semer(p, O); await aller(p, V(0)); egal('A2 façade : vignette « Photo introuvable », et de quoi en prendre une', await facade(p), ['introuvable'].concat(POSER));
  egal('A2 l\'identifiant reste écrit', (await enBase(p, 'visites', 'v0')).facade.pid, 'fant-f');
  await toucher(p, '#facade-box ' + CROIX); egal('A2 la croix l\'ôte', [await facade(p), (await enBase(p, 'visites', 'v0')).facade || null], [['rien'].concat(POSER), null]);
  await refaire(p, O); await aller(p, V(0)); await choisir(p, FACADE); await dit(p, /^Photo de la façade enregistrée/); await C.pause(p, 300);
  egal('A2 photo prise : elle remplace l\'absente', [await facade(p), await orphelines(p)], [['photo'].concat(CHANGER), [0, 0]]);
  await aller(p, V(1)); egal('A2 témoin, façade d\'un autre dossier', await facade(p), ['photo'].concat(CHANGER));
}

/* ---------- A3 : export, fiche PDF, sauvegarde et restauration d'une étude à photos absentes ---------- */
async function a3({p}){
  await semer(p, {nb: 2, v: [VIS, VIS], a: [[0, {}], [1, {photoNonRequise: true}]], ph: [[0, 'a0'], [0, 'a0'], [1, null]]});
  await aller(p, E); const entier = await exporter(p), z0 = await lireZip(p, entier), i0 = await annexe(p);
  await p.evaluate(async () => { const T = window.__VT; await T.DB.delMany('photos', ['p0', 'p2']); T.S.etude = null; }); await aller(p, E); await oublier(p);
  const troue = await exporter(p), z1 = await lireZip(p, troue), noms = Object.keys(z0.images).sort();
  egal('A3 export d\'une étude à photos absentes : fait, les absentes sautées', [z1.photos, z1.sauvegarde, (await messages(p)).filter(m => /impossible|introuvable/i.test(m))], [z0.photos.filter(n => /_2\.jpg$/.test(n)), ['p1'], []]);
  egal('A3 fiches PDF de l\'export : la façade absente en moins, rien d\'autre', noms.map(n => z0.images[n] - z1.images[n]), [0, 1]);
  egal('A3 fiche PDF, page des photos : l\'absente en moins, sans « Photo illisible »', [i0, await annexe(p)], [[i0[0], false], [i0[0] - 1, false]]);
  egal('A3 tableau récapitulatif : les photos jointes, et elles seules (m267)', [z0.recap, z1.recap], [['2 1_A1_1.jpg, 1_A1_2.jpg', '0 '], ['1 1_A1_2.jpg', '0 ']]);
  await aller(p, F(0, 0)); egal('A3 écran avant la restauration', await fiche(p), FICHE(['introuvable', 'p1'], 'cachée'));
  await restaurer(p, entier); await aller(p, F(0, 0)); egal('A3 sauvegarde plus ancienne restaurée : la photo est rendue, et montrée', [await fiche(p), await photosEnBase(p, 'a0')], [FICHE(['p0', 'p1'], 'cachée'), ['p0', 'p1']]);
  await aller(p, V(0)); egal('A3 … comptée', await carte(p, 'a0'), ['2', '']);
  await aller(p, V(1)); egal('A3 … façade comprise', await facade(p), ['photo'].concat(CHANGER));
  await p.evaluate(() => window.__VT.DB.delMany('photos', ['p0', 'p2']));   /* une photo encore là serait gardée, avec sa citation (m245 D8) */
  await restaurer(p, troue); await aller(p, F(0, 0)); egal('A3 sauvegarde de l\'étude à photos absentes : elles restent citées, « Photo introuvable » (m267)', [await fiche(p), await photosEnBase(p, 'a0'), await orphelines(p)], [FICHE(['introuvable', 'p1'], 'cachée'), ['p0', 'p1'], [0, 2]]);
}

/* ---------- A4 : second affichage ouvert ---------- */
async function a4(A){
  const p = A.p; await semer(p, {nb: 1, v: [VIS], a: [[0, {photos: ['fant-0']}]], ph: [[0, null]]}); await aller(p, F(0, 0));
  const q = await second(A, F(0, 0), '#ph-grid .ph, #ph-grid p'); await toucher(p, CROIX);
  egal('A4 croix touchée ici', [await fiche(p), await photosEnBase(p, 'a0')], [FICHE([], 'vide'), []]);
  await passer(p, q); egal('A4 … et là-bas, relue', [await fiche(q), await messages(q)], [FICHE([], 'vide'), ['Relu : modifié dans une autre fenêtre.']]);
  /* photo effacée de la base et sauvegarde restaurée là-bas, écran d'ici resté ouvert */
  await passer(q, p); await choisir(p, GALERIE); await dit(p, /^Photo ajoutée/); await aller(p, E); const zip = await exporter(p), id = (await enBase(p, 'anomalies', 'a0')).photos[0];
  await p.evaluate(async id => { const T = window.__VT; await T.DB.del('photos', id); T.S.etude = null; }, id); await aller(p, F(0, 0)); egal('A4 photo effacée de la base : introuvable', await fiche(p), FICHE(['introuvable'], 'vide'));
  await passer(p, q); await restaurer(q, zip); await passer(q, p);
  await attend(p, () => !!document.querySelector('#ph-grid .ph img'), null, 3000); egal('A4 sauvegarde restaurée dans l\'autre affichage : la photo revient ici', await fiche(p), FICHE([id], 'cachée'));
  await aller(p, V(0)); egal('A4 … et compte', [await rappels(p), await carte(p, 'a0')], [[], ['1', '']]);
}

/* ---------- A5 : place pleine ---------- */
async function a5(A){
  const p = A.p; await semer(p, {nb: 1, v: [VIS], a: [[0, {photos: ['fant-0'], photoNonRequise: true}]]}); await aller(p, F(0, 0));
  for (const st of ['photos', 'anomalies']){
    await plein(p, [st]); await oublier(p); await choisir(p, GALERIE); const m = await dit(p, /^Photo non enregistrée/); await C.pause(p, 300); await plein(p, []);
    egal('A5 photo ajoutée, écriture refusée (' + st + ') : dit, rien ne change', [m, await fiche(p), await photosEnBase(p, 'a0'), await orphelines(p)], [true, FICHE(['introuvable'], 'cochée'), ['fant-0', 'sans photo'], [0, 1]]);
  }
  A.erreurs.length = 0;   /* l'application note le refus dans la console */
  await plein(p, ['anomalies']); await toucher(p, CROIX); egal('A5 croix, écriture refusée : la vignette s\'en va, et la base suit quand la place revient', await fiche(p), FICHE([], 'cochée'));
  await plein(p, []); await p.evaluate(() => window.__VT.flushSaves()); await attend(p, async () => !(await window.__VT.DB.get('anomalies', 'a0')).photos.length, null, 12000); egal('A5 … base', await photosEnBase(p, 'a0'), ['sans photo']);
  A.erreurs.length = 0;
  await choisir(p, GALERIE); await dit(p, /^Photo ajoutée/); await C.pause(p, 300); const f = await fiche(p); egal('A5 place revenue : la photo s\'ajoute', [f.vues.length, f.casePhoto, await orphelines(p)], [1, 'cachée', [0, 0]]);
}

/* ---------- A6 à A8 (m267) : photo que l'appareil n'a plus, ou ne sait plus lire : exports, base fermée pendant l'export, restauration ---------- */
const JSZip = require(path.join(C.RACINE, 'lib', 'jszip.min.js')), NJ = 'Photo illisible, non jointe : ', FERMEE = 'fermez puis rouvrez l\'application';
/* photos nommées illisibles, comme quand leur fichier manque à la base : lecture refusée, transaction annulée, base ouverte, clé et effacement gardés ; [] : lisibles */
const illisibles = (p, l) => p.evaluate(l => { window.__ill = l; if (window.__ill0) return; window.__ill0 = true; const O = IDBObjectStore.prototype, lire = O.get;
  O.get = function(k){ const tx = this.transaction, r = lire.apply(this, arguments); if (this.name !== 'photos' || window.__ill.indexOf(k) < 0) return r;
    r.addEventListener('success', () => { Object.defineProperty(tx, 'error', {configurable: true, get: () => new DOMException('Data lost due to missing file. Affected record should be considered irrecoverable', 'NotReadableError')}); tx.abort(); }); return r; }; }, l);
/* le système ferme la base à la prochaine lecture de la photo k ; reste : elle ne se rouvre qu'après rouvrir() */
const fermerA = (p, k, reste) => p.evaluate(([k, reste]) => { const O = IDBObjectStore.prototype, F = IDBFactory.prototype, lire = O.get; window.__ferme = reste;
  if (!window.__ouvre0){ const ouvre = window.__ouvre0 = F.open; F.open = function(){ if (window.__ferme) throw new DOMException('Internal error opening backing store for indexedDB.open.', 'UnknownError'); return ouvre.apply(this, arguments); }; }
  O.get = function(x){ const tx = this.transaction, r = lire.apply(this, arguments); if (this.name === 'photos' && x === k){ O.get = lire; tx.db.close(); tx.abort(); } return r; }; }, [k, reste]);
const rouvrir = p => p.evaluate(async () => { window.__ferme = false; await window.__VT.DB.get('meta', 'x'); await window.__VT.flushSaves(); });
/* chaque PDF fini : pages, images, et ce que porte la page des photos (« N° 2 », « A1, photo 2 », « Photo illisible ») */
const capterPdf = p => p.evaluate(() => { const J0 = window.jspdf.jsPDF, W = function(){ const d = new J0(...arguments), o = [1, 0, '']; let fini = false;
    const env = (n, f) => { const g = d[n]; d[n] = function(){ f.apply(null, arguments); return g.apply(d, arguments); }; };
    env('addPage', () => { o[0]++; }); env('addImage', () => { o[1]++; }); env('output', () => { if (!fini){ fini = true; window.__pdf.push(o); } });
    env('text', t => { const x = [].concat(t).join(' '), m = /^(N° .+) : photos$/.exec(x) || /^(A\d+) .*(, photo \d+)$/.exec(x) || /^(Photo illisible)/.exec(x); if (m) o[2] += (o[2] && ' ') + m[1] + (m[2] || ''); }); return d; };
  W.API = J0.API; window.jspdf.jsPDF = W; window.__pdf = []; });
/* ce que fait fn de l'application : [sorte de fichier rendu, message, PDF finis] */
const sortie = async (p, fn, o) => { await oublier(p); const f = await p.evaluate(`(async o => { const T = window.__VT; let n = ''; window.__pdf = []; window.__VT_SAVE = async (b, nom) => { n = nom; return true; }; try { await (${fn})(T, o); } finally { delete window.__VT_SAVE; } return [n.replace(/^.*\\./, ''), window.__pdf]; })(${JSON.stringify(o || {})})`);
  return [f[0], (await messages(p)).join(' | '), f[1]]; };
const fiches = (p, o) => sortie(p, 'async (T, o) => T.exportFichesPdf(Object.assign({quels: "tous", format: "zip", photos: true, constatMode: "non"}, o))', o);
const ficheDe = async (p, vid) => { await C.pause(p, 1100); return sortie(p, 'async (T, o) => T.ACTIONS["dl-fiche"]({dataset: o})', {vid}); };   /* redemandée avant 1 s, la fiche est un second toucher, sans effet */
/* menu de l'étude, depuis l'écran affiché, laissé tel quel : « xlsx » (tableau seul : nombre et nom des photos de chaque anomalie), « csv » (leur nombre), « pdf » (fiches avec les photos : le message) */
async function parMenu(p, v){
  await C.pause(p, 500); await oublier(p); await p.evaluate(() => { window.__t = null; window.__VT_SAVE = async b => { window.__t = new Uint8Array(await b.arrayBuffer()); return true; }; });
  await p.click('[data-act="etude-menu"]'); await p.waitForSelector('#modal-root [data-v="' + v + '"]'); await C.pause(p, 500); await p.click('#modal-root [data-v="' + v + '"]');
  if (v === 'pdf'){ await p.waitForSelector('#m-ph'); await C.pause(p, 500); await p.check('#m-ph'); await p.click('#modal-root .m-foot .btn.primary'); }
  await attend(p, () => window.__t || window.__msg.length); const f = await p.evaluate(v => { delete window.__VT_SAVE; if (!window.__t || v === 'pdf') return [];
    if (v === 'xlsx') return XLSX.utils.sheet_to_json(XLSX.read(window.__t, {type: 'array'}).Sheets.Anomalies, {header: 1}).slice(1).map(x => x[8] + ' ' + x[9]);
    const c = new TextDecoder().decode(window.__t).trim().split('\r\n').map(x => x.split(';')); return c.slice(1).map(x => x[c[0].indexOf('Photos')]).filter(Boolean); }, v);
  return v === 'pdf' ? (await messages(p)).join(' | ') : f;
}

async function a6(A){
  const p = A.p, V9 = Array(9).fill(VIS); V9[8] = {};   /* le neuvième, « À visiter », n'a que sa façade */
  await semer(p, {nb: 9, v: V9, a: [0, 1, 2, 3, 4, 5, 6, 7].map(i => [i, {}]), ph: [[0, 'a0'], [0, 'a0'], [0, null], [1, 'a1'], [1, 'a1'], [2, null], [2, 'a2'], [3, 'a3'], [3, 'a3'], [4, 'a4'], [5, 'a5'], [6, 'a6'], [7, 'a7'], [8, null]]});
  await p.evaluate(async () => { const D = window.__VT.DB, x = await D.get('photos', 'p8'), c = document.createElement('canvas'); c.width = 60; c.height = 40; c.getContext('2d').fillRect(0, 0, 30, 40); x.data = Uint8Array.from(atob(c.toDataURL('image/png').split(',')[1]), z => z.charCodeAt(0)).buffer; x.type = 'image/png'; await D.put('photos', x); });
  await capterPdf(p); await aller(p, E); await oublier(p); const z0 = await lireZip(p, await exporter(p)), m0 = await messages(p), F0 = (await fiches(p))[2];
  egal('A6 témoin, aucune panne : tout est joint, rien à dire, aucun champ de plus à la sauvegarde', [m0, z0.photos.length, z0.sauvegarde.length, z0.accord, z0.absentes, F0.length, F0[1][2]], [[], 14, 14, true, 'aucune', 8, 'N° 2 A1, photo 1 A1, photo 2']);
  /* ill : photos illisibles, ote : ôtées de la base ; avis, avisF : dossiers nommés par l'étude complète, par les fiches ; moins : fichiers qui manquent au ZIP ; pages : dossier → [pages, page des photos] de sa fiche ; signale : liste */
  const panne = async (quoi, ill, ote, avis, avisF, moins, pages, signale) => {
    const n = 'A6 ' + quoi, perdues = ill.concat(ote).sort(), reste = x => x.replace(/^\d+ /, '').split(', ').filter(y => moins.indexOf(y) < 0), att = F0.map((x, i) => pages[i + 1] ? [pages[i + 1][0], x[1] - 1, pages[i + 1][1]] : x);
    await illisibles(p, ill); if (ote.length) await p.evaluate(async l => { const T = window.__VT; await T.DB.delMany('photos', l); T.S.etude = null; }, ote);
    await aller(p, E); await oublier(p); const b = await exporter(p), m = await messages(p);
    if (!b) R.ok(false, n + ', étude complète : aucun fichier ; ' + m.join(' | '));
    else { const z = await lireZip(p, b), fa = l => l.filter(x => /_facade/.test(x)).map(x => x.split('_')[0]);
      egal(n + ', étude complète : tout le reste est joint, le dossier est nommé', [m, z0.photos.filter(x => z.photos.indexOf(x) < 0), z.photos.filter(x => z0.photos.indexOf(x) < 0)], [[NJ + avis], moins, []]);
      egal(n + ', fiches du ZIP : la façade illisible en moins, rien d\'autre', Object.keys(z0.images).filter(x => z0.images[x] !== z.images[x]).map(x => /^Préco (\d+)/.exec(x)[1]), fa(moins));
      egal(n + ', sauvegarde : ses photos sont les fichiers du ZIP, les autres sont notées, et citées comme avant', [z.accord, z0.sauvegarde.filter(x => z.sauvegarde.indexOf(x) < 0), [].concat(z.absentes).map(x => x.id).sort(), z.citees], [true, perdues, perdues, z0.citees]);
      egal(n + ', tableau et CSV : ils comptent et nomment les photos jointes, et elles seules', [z.recap, z.csv], [z0.recap.map(x => { const l = reste(x); return l.length + ' ' + l.join(', '); }), z0.recap.map(x => String(reste(x).length))]);
      egal(n + ', liste : un dossier sans autre photo est à compléter', await signales(p), signale); }
    egal(n + ', fiches avec photos, un PDF par dossier', await fiches(p), ['zip', NJ + avisF, att]);
    egal(n + ', fiches avec photos, un seul PDF', await fiches(p, {format: 'un'}), ['pdf', NJ + avisF, [[att.reduce((s, x) => s + x[0], 0), att.reduce((s, x) => s + x[1], 0), att.map(x => x[2]).filter(Boolean).join(' ')]]]);
    A.erreurs.length = 0;   /* l'application note le refus dans la console */
  };
  const P2 = [2, 'N° 2 A1, photo 2'], P3 = [2, 'N° 3 A1, photo 1'], P4 = [2, 'N° 4 A1, photo 2'], RIEN = [1, ''];
  await panne('photo d\'anomalie illisible', ['p3'], [], 'dossier 2', 'dossier 2', ['2_A1_1.jpg'], {2: P2}, []);
  egal('A6 photo d\'anomalie illisible, fiches sans les photos : rien n\'y manque', (await fiches(p, {photos: false})).slice(0, 2), ['zip', '']);
  await aller(p, E); egal('A6 photo d\'anomalie illisible, tableau et CSV seuls : ni comptée ni nommée, les suivantes gardent leur nom', [(await parMenu(p, 'xlsx')).slice(1, 4), (await parMenu(p, 'csv')).slice(1, 4)], [['1 2_A1_2.jpg', '1 3_A1_1.jpg', '2 4_A1_1.jpg, 4_A1_2.png'], ['1', '1', '2']]); A.erreurs.length = 0;
  await panne('façade illisible', ['p5'], [], 'dossier 3', 'dossier 3', ['3_facade.jpg'], {3: P3}, []);
  /* la fiche d'un dossier, par son bouton : vrai téléchargement ; l'avis suit son message, et reste affiché 9 s (temps compté dans la page) */
  await aller(p, V(2)); await oublier(p); await p.evaluate(() => { const t = document.getElementById('toast'); let d = 0; window.__vu = 0; new MutationObserver(() => { const la = t.classList.contains('show') && /^Photo illisible/.test(t.textContent);
    if (la && !d) d = performance.now(); else if (!la && d){ window.__vu = performance.now() - d; d = 0; } }).observe(t, {attributes: true, childList: true, characterData: true, subtree: true}); });
  const [f] = await Promise.all([p.waitForEvent('download', {timeout: ATT}), p.click('[data-act="dl-fiche"]')]), pdf = fs.readFileSync(await f.path()).subarray(0, 4).toString('latin1'); await attend(p, () => window.__vu, null, 40000);
  egal('A6 façade illisible, « Fiche PDF » du dossier : elle sort, et l\'avis reste à l\'écran', [pdf, (await messages(p)).map(x => x.slice(0, 40)), await p.evaluate(() => window.__vu > 8000)], ['%PDF', ['Téléchargement lancé : Préco 3 - Ville-E', NJ + 'dossier 3'], true]); A.erreurs.length = 0;
  await panne('seule photo de l\'anomalie illisible', ['p9'], [], 'dossier 5', 'dossier 5', ['5_A1_1.jpg'], {5: RIEN}, ['v4']);
  await panne('photo absente de la base', [], ['p7'], 'dossier 4', 'dossier 4', ['4_A1_1.jpg'], {4: P4}, []);
  await panne('toutes ensemble', ['p3', 'p5', 'p9'], ['p7'], 'dossiers 2, 3, 4 et 5', 'dossiers 2, 3, 4 et 5', ['2_A1_1.jpg', '3_facade.jpg', '4_A1_1.jpg', '5_A1_1.jpg'], {2: P2, 3: P3, 4: P4, 5: RIEN}, ['v4']);
  await panne('neuf dossiers', ['p0', 'p3', 'p5', 'p9', 'p10', 'p11', 'p12', 'p13'], ['p7'], 'dossiers 1, 2, 3, 4, 5 et 4 autres', 'dossiers 1, 2, 3, 4, 5 et 3 autres', ['1_A1_1.jpg', '2_A1_1.jpg', '3_facade.jpg', '4_A1_1.jpg', '5_A1_1.jpg', '6_A1_1.jpg', '7_A1_1.jpg', '8_A1_1.jpg', '9_facade.jpg'],
    {1: [2, 'N° 1 A1, photo 2'], 2: P2, 3: P3, 4: P4, 5: RIEN, 6: RIEN, 7: RIEN, 8: RIEN}, ['v4', 'v5', 'v6', 'v7']);
}

/* ---------- A7 (m267) : base fermée par le système pendant un export ---------- */
async function a7(A){
  const p = A.p; await semer(p, {nb: 2, v: [VIS, VIS], a: [[0, {}], [1, {}]], ph: [[0, 'a0'], [1, 'a1'], [1, null]]}); await capterPdf(p); await aller(p, E);
  const complet = async () => { await oublier(p); const b = await exporter(p), m = (await messages(p)).join(' | ') || 'rien', z = b && await lireZip(p, b); return [z ? z.photos.concat(z.absentes) : 'aucun fichier', m]; }, date = async () => (await enBase(p, 'etudes', 'e1')).lastExportAt;
  const court = fn => async () => { const x = await fn(); return [x[0] ? x[2] : 'aucun fichier', x[1] || 'rien']; };
  for (const [quoi, k, fn, dit] of [['étude complète, photo d\'une anomalie', 'p1', complet, 'Export impossible'], ['étude complète, façade', 'p2', complet, 'Export impossible'], ['fiches avec photos', 'p1', court(() => fiches(p)), 'Export PDF impossible'],
    ['fiches avec photos, un seul PDF', 'p1', court(() => fiches(p, {format: 'un'})), 'Export PDF impossible'], ['fiches sans les photos, façade', 'p2', court(() => fiches(p, {photos: false})), 'Export PDF impossible'], ['fiche d\'un dossier, façade', 'p2', court(() => ficheDe(p, 'v1')), 'Fiche PDF impossible']]){
    const bon = await fn(), d0 = await date(); await fermerA(p, k, true); const ko = await fn(), reste = await p.locator('#modal-root .modal-back').count(); await rouvrir(p);
    egal('A7 ' + quoi + ', base fermée et pas rouverte : c\'est dit, aucun fichier, pas de « dernier export »', [ko, reste, await date() === d0], [['aucun fichier', dit + ' : ' + FERMEE], 0, true]);
    await fermerA(p, k, false); egal('A7 ' + quoi + ', base fermée puis rouverte : tout est joint, rien à dire', [await fn(), bon[1]], [bon, 'rien']);
  }
  A.erreurs.length = 0;
}

/* ---------- A8 (m267) : restauration ---------- */
/* sauvegarde choisie à l'accueil, « Remplacer » confirmé s'il est demandé ; f : la change d'abord ; rend la question et ce que l'écran dit */
async function rendre(p, b64, f){
  if (f){ const z = await JSZip.loadAsync(b64, {base64: true}), n = Object.keys(z.files).find(k => /sauvegarde\.json$/.test(k)), j = JSON.parse(await z.file(n).async('string')); f(j); z.file(n, JSON.stringify(j)); b64 = await z.generateAsync({type: 'base64'}); }
  const OUI = '#modal-root .danger-solid', fini = '(window.__msg.some(m => /^Étude restaurée/.test(m)) || /^Restauration impossible/.test((document.querySelector("#modal-root .m-title") || {}).textContent || ""))'; let q = '';
  await aller(p, '#/'); await oublier(p); await p.setInputFiles('#in-zip', {name: 'sauvegarde-fictive.zip', mimeType: 'application/zip', buffer: Buffer.from(b64, 'base64')});
  await attend(p, '!!document.querySelector("' + OUI + '") || ' + fini); if (await p.locator(OUI).count()){ q = await p.textContent('#modal-root .m-body'); await C.pause(p, 600); await p.click(OUI); await attend(p, fini); } await C.pause(p, 300);
  return [/photos? de façade[^.]*/.exec(q) ? /\d+ photos? de façade[^.]*/.exec(q)[0] : q ? 'Remplacer' : '', await p.evaluate(() => { const t = document.querySelector('#modal-root .m-title'); return t ? t.textContent : window.__msg.join(' | '); })];
}
/* ce que montrent l'anomalie a0 et la façade du second dossier : la photo d'origine (p0…), « neuve » sous un autre identifiant, ou « introuvable » ; puis photos orphelines */
const montrees = async p => (await p.evaluate(async () => { const T = window.__VT, D = T.DB, emp = x => new Uint8Array(x.data).reduce((a, b) => (a * 31 + b) | 0, 7), l = []; await T.flushSaves();
  const lire = async id => { const x = await D.get('photos', id).catch(() => null), n = x && window.__emp.indexOf(emp(x)); l.push(x ? 'p' + n + (id === 'p' + n ? '' : ' neuve') : 'introuvable'); };
  window.__emp = window.__emp || await Promise.all(['p0', 'p1', 'p2'].map(async k => emp(await D.get('photos', k)))); for (const id of (await D.get('anomalies', 'a0')).photos) await lire(id); const f = (await D.get('visites', 'v1')).facade; if (f) await lire(f.pid); else l.push('aucune'); return l; })).concat((await orphelines(p))[0]);
const auxEcrans = async p => { await aller(p, F(0, 0)); const f = (await fiche(p)).vues.map(x => x === 'introuvable' ? x : 'photo'); await aller(p, V(1)); return f.concat((await facade(p))[0]); };
async function a8(A){
  const p = A.p, O = {nb: 2, v: [VIS, VIS], a: [[0, {}], [1, {photoNonRequise: true}]], ph: [[0, 'a0'], [0, 'a0'], [1, null]]}, FAITE = 'Étude restaurée : 2 dossiers', TOUT = ['p0', 'p1', 'p2', 0], TROUS = ['introuvable', 'p1', 'introuvable', 0], ILL = ['p0', 'p2'];
  await semer(p, O); await aller(p, E); const entier = await exporter(p); egal('A8 témoin', await montrees(p), TOUT);
  egal('A8 même appareil, aucune panne : mêmes photos, mêmes identifiants', [await rendre(p, entier), await montrees(p)], [['Remplacer', FAITE], TOUT]);
  await illisibles(p, ILL); egal('A8 photo et façade illisibles sur l\'appareil : la sauvegarde les rend', [await rendre(p, entier), await montrees(p), await auxEcrans(p)], [['Remplacer', FAITE], ['p0 neuve', 'p1', 'p2 neuve', 0], ['photo', 'photo', 'photo']]);
  /* restauration refusée à la fin (place pleine) : rien n'a bougé, pas même les photos illisibles, qui peuvent l'être de nouveau */
  await illisibles(p, []); await refaire(p, O); await illisibles(p, ILL); await plein(p, ['visites']); const r = await rendre(p, entier); await plein(p, []); await aller(p, '#/'); const t = await montrees(p); await illisibles(p, []);
  egal('A8 … restauration refusée, place pleine : rien de l\'appareil n\'est perdu', [r, t, await montrees(p)], [['Remplacer', 'Restauration impossible'], TROUS, TOUT]);
  /* sauvegarde faite pendant la panne */
  await illisibles(p, ILL); await aller(p, E); const troue = await exporter(p); if (!troue){ R.ok(false, 'A8 sauvegarde faite pendant la panne : aucun fichier'); A.erreurs.length = 0; return; }
  egal('A8 sauvegarde faite pendant la panne : les photos notées', (await lireZip(p, troue)).absentes, [{id: 'p0', anomalieId: 'a0', visiteId: 'v0'}, {id: 'p2', anomalieId: null, visiteId: 'v1', role: 'facade'}]);
  egal('A8 … rendue au même appareil : « Photo introuvable », aucune façade dite perdue', [await rendre(p, troue), await montrees(p), await auxEcrans(p)], [['Remplacer', FAITE], TROUS, ['introuvable', 'photo', 'introuvable']]);
  await illisibles(p, []); egal('A8 … lisibles de nouveau : elles sont là, et le restent après une autre restauration', [await montrees(p), await rendre(p, troue), await montrees(p)], [TOUT, ['Remplacer', FAITE], TOUT]);
  await vider(p); egal('A8 … rendue à un appareil neuf : « Photo introuvable »', [await rendre(p, troue), await montrees(p), await auxEcrans(p)], [['', FAITE], TROUS, ['introuvable', 'photo', 'introuvable']]);
  await choisir(p, FACADE); await dit(p, /^Photo de la façade enregistrée/); await C.pause(p, 300);
  egal('A8 … une façade prise depuis, que la sauvegarde n\'a pas : dite effacée', [await rendre(p, troue), await montrees(p)], [['1 photo de façade de cet appareil, absente de cette sauvegarde, sera effacée', FAITE], TROUS]);
  egal('A8 … puis la bonne sauvegarde : tout revient', [await rendre(p, entier), await montrees(p)], [['Remplacer', FAITE], TOUT]);
  /* l'identifiant d'une photo manquante est celui d'une photo d'une autre étude de l'appareil : jamais montrée à sa place */
  await vider(p); await p.evaluate(async () => window.__VT.DB.put('photos', {id: 'p0', anomalieId: 'ax', visiteId: 'vx', etudeId: 'ex', data: new Uint8Array([255, 216, 255, 1]).buffer, type: 'image/jpeg', w: 1, h: 1, createdAt: ''}));
  const pris = [await rendre(p, troue), (await montrees(p)).slice(0, 3), (await enBase(p, 'photos', 'p0')).etudeId]; await p.evaluate(() => window.__VT.DB.del('photos', 'p0')); egal('A8 … identifiant pris par une autre étude : « Photo introuvable », et l\'autre étude garde la sienne', pris, [['', FAITE], TROUS.slice(0, 3), 'ex']);
  /* sauvegarde d'avant (sans la liste), ou liste abîmée : lue comme en v1.7.10 */
  for (const [quoi, x, att] of [['sans la liste', undefined, ['p1', 'aucune', 0]], ['liste abîmée', [null, {}, {id: 5, anomalieId: 'a0'}, {id: 'p1', anomalieId: 'a0'}, {id: 'p2', role: 'facade'}], ['p1', 'aucune', 0]], ['liste qui n\'en est pas une', 'p0', ['p1', 'aucune', 0]]]){
    await vider(p); egal('A8 sauvegarde ' + quoi, [await rendre(p, troue, j => { j.photosAbsentes = x; }), await montrees(p)], [['', FAITE], att]); }
  A.erreurs.length = 0;
}

/* ---------- A9 (m267) : l'écran après un export qui perd une photo, ou la retrouve ; tableau et CSV seuls ---------- */
/* l'écran affiché, que rien ne touche : drapeaux et compteur de la liste ; dossier ouvert : ses rappels, la carte de a1 */
const montre = async p => [await signales(p), await p.locator('#lp-stats .st-warn').allTextContents(), await rappels(p), await carte(p, 'a1')];
/* ce que rend f, attendu jusqu'à att (5 s au plus) : l'écran se refait après le fichier */
const enfin = async (p, f, att) => { let x; for (let k = 0; k < 50 && JSON.stringify(x = await f(p)) !== JSON.stringify(att); k++) await C.pause(p, 100); return x; };
async function a9(A){
  const p = A.p, TEL = {width: 390, height: 844}, AVIS = NJ + 'dossier 2';
  await semer(p, {nb: 2, v: [VIS, VIS], a: [[0, {}], [1, {}]], ph: [[0, 'a0'], [1, 'a1'], [1, null]]});
  /* la : ce que l'écran montre, la photo de l'anomalie du dossier 2 lisible ; sans : illisible */
  for (const [ou, taille, h, la, sans] of [['téléphone, liste', TEL, E, [[], [], [], ['', '']], [['v1'], ['1 à compléter'], [], ['', '']]],
    ['grand écran, liste et dossier 2', {width: 1280, height: 800}, V(1), [[], [], [], ['1', '']], [['v1'], ['1 à compléter'], ['A1 : aucune photo.'], ['', 'sans photo']]]]){
    await p.setViewportSize(taille); await aller(p, h); await p.evaluate(() => { document.querySelector('#vlist').temoin = true; });
    egal('A9 ' + ou + ', témoin, aucune panne : l\'écran n\'est pas refait', [await parMenu(p, 'pdf'), await montre(p), await p.evaluate(() => !!document.querySelector('#vlist').temoin)], ['', la, true]);
    for (const [quoi, v, dit] of [['CSV seul', 'csv', ['1', '1']], ['tableau seul', 'xlsx', ['1 1_A1_1.jpg', '1 2_A1_1.jpg']], ['fiches', 'pdf', '']]){
      await illisibles(p, ['p1']); egal('A9 ' + ou + ', fiches, une photo illisible : l\'avis, et l\'écran le montre sans qu\'on y touche', [await parMenu(p, 'pdf'), await enfin(p, montre, sans)], [AVIS, sans]);
      await illisibles(p, []); egal('A9 ' + ou + ', photo de nouveau lisible, ' + quoi + ' : elle y est, et l\'écran le montre', [await parMenu(p, v), await enfin(p, montre, la)], [dit, la]);
    }
  }
  /* la photo notée illisible, puis la base fermée par le système à sa relecture */
  await illisibles(p, ['p1']); await parMenu(p, 'pdf'); await fermerA(p, 'p1', true); const ferme = [await parMenu(p, 'csv'), await parMenu(p, 'xlsx')]; await rouvrir(p);
  egal('A9 base fermée : CSV et tableau seuls sortent quand même, d\'après ce que l\'écran montre', ferme, [['1', '0'], ['1 1_A1_1.jpg', '0 ']]);
  await p.setViewportSize(TEL); await aller(p, V(1));
  for (const [quoi, ill, dit, att] of [['devenue illisible', ['p2'], AVIS, 'introuvable'], ['de nouveau lisible', [], '', 'photo']]){ await illisibles(p, ill);
    egal('A9 téléphone, dossier 2, « Fiche PDF », façade ' + quoi + ' : l\'écran le montre', [(await ficheDe(p, 'v1')).slice(0, 2), await enfin(p, async p => (await facade(p))[0], att)], [['pdf', dit], att]); }
  A.erreurs.splice(0, A.erreurs.length, ...A.erreurs.filter(x => /^exception/.test(x)));   /* l'application note le refus dans la console */
}

/* ---------- B : « Pas de photo pour cette anomalie » ---------- */
async function b({p}){
  await semer(p, {nb: 1, v: [VIS], a: [[0, {}]]}); await aller(p, F(0, 0)); await toucher(p, '#nophoto-wrap'); egal('B case cochée', [await fiche(p), await photosEnBase(p, 'a0')], [FICHE([], 'cochée'), ['sans photo']]);
  await choisir(p, GALERIE); await dit(p, /^Photo ajoutée/); await C.pause(p, 300); const id = (await enBase(p, 'anomalies', 'a0')).photos[0]; egal('B photo ajoutée : case cachée, décochée dans la base', [await fiche(p), await photosEnBase(p, 'a0')], [FICHE([id], 'cachée'), [id]]);
  await toucher(p, '#ph-grid .ph'); await toucher(p, '#modal-root button:has-text("Supprimer la photo")'); await toucher(p, '#modal-root .danger-solid');
  egal('B photo supprimée : la case revient telle qu\'enregistrée, vide', [await fiche(p), await photosEnBase(p, 'a0')], [FICHE([], 'vide'), []]);
  await aller(p, V(0)); egal('B … et le dossier le rappelle', [await rappels(p), await carte(p, 'a0')], [['A1 : aucune photo.'], ['', 'sans photo']]);
  await aller(p, F(0, 0)); await toucher(p, '#nophoto-wrap'); egal('B un seul toucher la recoche', [await fiche(p), await photosEnBase(p, 'a0')], [FICHE([], 'cochée'), ['sans photo']]);
}

/* ---------- D : liens d'appel de l'en-tête ---------- */
const ETR = '+32 2 555 01 01', LETR = 'tel:+3225550101', MOB = '06 39 98 00 01', LMOB = 'tel:0639980001', FIXE = '01 99 00 00 01', LFIXE = 'tel:0199000001';
/* [saisi, affiché, liens « texte → adresse »] */
const TELS = [
  [ETR + ' (fils)', ETR + ' (fils)', [ETR + ' → ' + LETR]], ['Gardien : ' + ETR, 'Gardien : ' + ETR, [ETR + ' → ' + LETR]], [ETR + ' poste 12', ETR + ' poste 12', [ETR + ' → ' + LETR]],
  ['0032 2 555 01 01 (le soir)', '0032 2 555 01 01 (le soir)', ['0032 2 555 01 01 → tel:003225550101']], ['Mme : +44.20.7946.0000', 'Mme : +44.20.7946.0000', ['+44.20.7946.0000 → tel:+442079460000']], ['fils +1 555-010-0100', 'fils +1 555-010-0100', ['+1 555-010-0100 → tel:+15550100100']],
  ['00 32 2 555 01 01 (le soir), sinon ' + FIXE, '00 32 2 555 01 01 (le soir), sinon ' + FIXE, ['00 32 2 555 01 01 → tel:003225550101', FIXE + ' → ' + LFIXE]],
  [MOB + ' (fils)', MOB + ' (fils)', [MOB + ' → ' + LMOB]], ['Mme : 0639980001', 'Mme : 0639980001', ['0639980001 → ' + LMOB]],
  /* « + » entre deux numéros, ou « +33 » (« 0033 ») devant un numéro qui garde son 0 : le numéro français */
  [MOB + ' + ' + FIXE, MOB + ', ' + FIXE, [MOB + ' → ' + LMOB, FIXE + ' → ' + LFIXE]], ['0639980001 + 0199000001', MOB + ', ' + FIXE, [MOB + ' → ' + LMOB, FIXE + ' → ' + LFIXE]], ['0639980001+0199000001', MOB + ', ' + FIXE, [MOB + ' → ' + LMOB, FIXE + ' → ' + LFIXE]],
  [MOB + ' (+ ' + FIXE + ')', MOB + ', ' + FIXE, [MOB + ' → ' + LMOB, FIXE + ' → ' + LFIXE]], [MOB + ' (Mme) + ' + FIXE + ' (M.)', MOB + ' (Mme) + ' + FIXE + ' (M.)', [MOB + ' → ' + LMOB, FIXE + ' → ' + LFIXE]], ['fils + ' + MOB, 'fils + ' + MOB, [MOB + ' → ' + LMOB]],
  ['+33 ' + MOB + ' (fils)', '+33 ' + MOB + ' (fils)', [MOB + ' → ' + LMOB]], ['0033 ' + MOB + ' (fils)', '0033 ' + MOB + ' (fils)', [MOB + ' → ' + LMOB]], ['+330639980001 (fils)', '+330639980001 (fils)', []],
  [MOB + ' (Mme) + ' + ETR + ' (M.)', MOB + ' (Mme) + ' + ETR + ' (M.)', [MOB + ' → ' + LMOB, ETR + ' → ' + LETR]], [MOB + ' + 0032 2 555 01 01 (fils)', MOB + ' + 0032 2 555 01 01 (fils)', [MOB + ' → ' + LMOB, '0032 2 555 01 01 → tel:003225550101']],
  ['+262 ' + MOB + ' (fils)', '+262 ' + MOB + ' (fils)', [MOB + ' → ' + LMOB]], ['00262 ' + MOB + ' (fils)', '00262 ' + MOB + ' (fils)', [MOB + ' → ' + LMOB]],
  ['+33 6 39 98 00 01 (fils)', '+33 6 39 98 00 01 (fils)', ['+33 6 39 98 00 01 → tel:+33639980001']], ['0033 6 39 98 00 01 (fils)', '0033 6 39 98 00 01 (fils)', ['0033 6 39 98 00 01 → tel:0033639980001']],
  /* témoins : comme avant */
  [ETR, ETR, [ETR + ' → ' + LETR]], ['0033 6 39 98 00 01', '0033 6 39 98 00 01', ['0033 6 39 98 00 01 → tel:0033639980001']], ['639980001', MOB, [MOB + ' → ' + LMOB]], ['06/39/98/00/01', MOB, [MOB + ' → ' + LMOB]], ['\u202a0639980001\u202c', MOB, [MOB + ' → ' + LMOB]],
  [MOB + ' / ' + FIXE, MOB + ', ' + FIXE, [MOB + ' → ' + LMOB, FIXE + ' → ' + LFIXE]], ['0639980001;' + ETR, MOB + ', ' + ETR, [MOB + ' → ' + LMOB, ETR + ' → ' + LETR]], [ETR + ' ou ' + MOB, ETR + ', ' + MOB, [ETR + ' → ' + LETR, MOB + ' → ' + LMOB]],
  /* pas un numéro : texte seul */
  ['voir gardien', 'voir gardien', []], [ETR + ' 2e étage', ETR + ' 2e étage', []], ['étage +2, code 0045', 'étage +2, code 0045', []], ['dossier 2600123456789', 'dossier 2600123456789', []], ['réf. +12345678901234567', 'réf. +12345678901234567', []], ['réf. 7 00 12 34 56 78 90', 'réf. 7 00 12 34 56 78 90', []],
  ['<b>' + ETR + '</b>', '<b>' + ETR + '</b>', [ETR + ' → ' + LETR]],
];
async function d({p}){
  await semer(p, {nb: 1}); await aller(p, V(0));
  const vu = await p.evaluate(async L => { const T = window.__VT, v = T.S.visites[0], out = []; for (const [s] of L){ v.tel = s; await T.render(); const c = document.querySelector('.contact-l > div:not(.btnrow)');
    out.push([c ? c.textContent.replace(/[\u202a\u202c]/g, '') : '', c ? [...c.querySelectorAll('a')].map(a => a.textContent.replace(/[\u202a\u202c]/g, '') + ' → ' + a.getAttribute('href')) : []]); } v.tel = ''; return out; }, TELS);
  TELS.forEach(([s, t, l], i) => egal('D « ' + s + ' »', vu[i], [t, l]));
  /* fiche contact : « Appeler » suit ; second numéro, après une virgule */
  await p.evaluate(async v => { Object.assign(window.__VT.S.visites[0], v); await window.__VT.render(); }, {tel: MOB, contact: {tel2: 'Gardien : ' + ETR}});
  egal('D second numéro annoté', await p.evaluate(() => { const c = document.querySelector('.contact-l > div:not(.btnrow)'); return [c.textContent, c.querySelectorAll('a').length]; }), [MOB + ', Gardien : ' + ETR, 2]);
  await aller(p, V(0) + '/contact'); egal('D fiche contact : « Appeler »', await p.evaluate(() => [...document.querySelectorAll('[data-ctwrap="tel2"] a.ct-go')].map(a => a.getAttribute('href') + ' ' + a.textContent)), [LETR + ' Appeler']);
  const lien = async s => { await p.evaluate(async s => { window.__VT.S.visites[0].contact = {tel2: s}; await window.__VT.render(); }, s); return p.evaluate(() => [...document.querySelectorAll('[data-ctwrap="tel2"] a.ct-go')].map(a => a.getAttribute('href') + ' ' + a.textContent)); };
  egal('D « Appeler » : numéro précédé de « + » ou de « +33 »', [await lien('fils + ' + MOB), await lien('+33 ' + MOB + ' (fils)')], [[LMOB + ' Appeler'], [LMOB + ' Appeler']]);
}

/* ---------- E, F, L : tableau ---------- */
const XF = {couverte: true};
/* classeur : chaque case une valeur, ou {v, c : colonnes réunies, l : lignes réunies} ; XF : case couverte par une fusion ; dec : lignes vides au-dessus */
function classeur(rows, dec){ dec = dec || 0;
  const XLSX = require(path.join(C.dossierApp(), 'lib/xlsx.full.min.js')), ws = {}, fus = []; let nc = 1;
  rows.forEach((l, r) => l.forEach((c, j) => { nc = Math.max(nc, j + 1); if (c == null || c === '' || c === XF) return; const o = typeof c === 'object' ? c : {v: c};
    ws[XLSX.utils.encode_cell({r: r + dec, c: j})] = {t: 's', v: String(o.v)}; if (o.l || o.c) fus.push({s: {r: r + dec, c: j}, e: {r: r + dec + (o.l || 1) - 1, c: j + (o.c || 1) - 1}}); }));
  ws['!ref'] = XLSX.utils.encode_range({s: {r: dec, c: 0}, e: {r: dec + rows.length - 1, c: nc - 1}}); if (fus.length) ws['!merges'] = fus;
  const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Feuille1'); return Buffer.from(XLSX.write(wb, {type: 'array', bookType: 'xlsx'}));
}
/* ce que l'application y lit, sans rien créer : ligne des en-têtes, colonnes reconnues, dossiers, lignes ignorées, numéros en double */
const lu = (p, buf) => p.evaluate(b => { const T = window.__VT, i = T.startImport('tableau-fictif.xlsx', new Uint8Array(b).buffer, 'new'), H = T.computeImport(i); T.S.imp = null;
  return {ligne: i.headerRow + 1, colonnes: Object.keys(i.map).filter(c => i.map[c] >= 0).map(c => c + '=' + H.headers[i.map[c]]).join(' ; '), numeros: H.recs.map(r => r.numero), ignorees: H.ignored, doubles: H.dups, refs: H.recs.map(r => r.refCad), dossiers: H.recs.filter(r => r.numero !== 'N°').map(r => [r.numero, r.adresse, r.commune, r.nom].join(' | '))}; }, [...buf]);
/* le même, choisi sur l'écran puis « Créer l'étude » : dossiers enregistrés */
async function creer(p, buf){
  await p.evaluate(() => { window.__VT.S.imp = null; location.hash = '#/import'; }); await p.waitForSelector('[data-act="pick-excel"].big'); await p.setInputFiles('#in-excel', {name: 'tableau-fictif.xlsx', mimeType: 'application/octet-stream', buffer: buf});
  await p.waitForSelector('[data-act="create-etude"]:not([disabled])', {timeout: ATT}); const resume = await p.evaluate(() => document.querySelector('.summary').textContent.replace(/\s+/g, ' ').trim()); await C.pause(p, 600); await p.click('[data-act="create-etude"]'); await p.waitForSelector('.vrow', {timeout: ATT});
  return {resume, L: await p.evaluate(async () => (await window.__VT.DB.byIndex('visites', 'etudeId', window.__VT.S.etude.id)).sort((a, b) => a.ordre - b.ordre))};
}
const LIGNES = [['1', '12 rue Fictive', 'Ville-Exemple', 'Nom Fictif', '06 39 98 00 01', 'nom.un@exemple.org', '2026-12-10', ''], ['2', '14 rue Fictive', 'Ville-Exemple', 'Nom Second', '06 39 98 00 02', 'nom.deux@exemple.org', '', 'portail']];
/* [nom, lignes au-dessus des dossiers, ligne des en-têtes attendue, dossiers, colonnes] */
const DEUX = [
  ['tous les titres sur la seconde ligne', [[{v: 'Dossier', c: 3}, XF, XF, {v: 'Propriétaire', c: 2}, XF], ['N°', 'Adresse', 'Commune', 'Nom', 'Téléphone']], 2, 2, 'numero=N° ; adr1=Adresse ; commune=Commune ; nom=Nom ; tel=Téléphone'],
  ['groupes et tableau complet', [[{v: 'Branchement', c: 3}, XF, XF, {v: 'Propriétaire', c: 3}, XF, XF, {v: 'Visite', c: 2}, XF], ['N° dossier', 'Adresse', 'Commune', 'Nom', 'Téléphone', 'Mail', 'Date de visite', 'Observations']], 2, 2, 'numero=N° dossier ; adr1=Adresse ; commune=Commune ; nom=Nom ; tel=Téléphone ; mail=Mail ; rdv=Date de visite'],
  ['titre du tableau en cases réunies, puis en-têtes', [[{v: 'Contrôles de branchement', c: 3}, XF, XF, {v: 'Ville-Exemple', c: 2}, XF], ['N° dossier', 'Adresse', 'Commune', 'Propriétaire', 'Téléphone']], 2, 2, 'numero=N° dossier ; adr1=Adresse ; commune=Commune ; nom=Propriétaire ; tel=Téléphone'],
  /* laissés : la seconde ligne n'a pas le numéro ; une seule ligne d'en-têtes, une case réunie sur deux colonnes */
  ['témoin, numéro et adresse réunis sur les deux lignes', [[{v: 'N° dossier', l: 2}, {v: 'Adresse', l: 2}, {v: 'Commune', l: 2}, {v: 'Propriétaire', c: 2}, XF], [XF, XF, XF, 'Nom', 'Téléphone']], 1, 2, 'numero=N° dossier ; adr1=Adresse ; commune=Commune ; nom=Propriétaire'],
  ['témoin, une seule ligne dont une case est réunie sur deux colonnes', [['N° dossier', {v: 'Adresse', c: 2}, XF, 'Commune', 'Propriétaire']], 1, 2, 'numero=N° dossier ; adr1=Adresse ; commune=Commune ; nom=Propriétaire'],
  ['témoin, une seule ligne sans case réunie', [['N° dossier', 'Adresse', 'Commune', 'Propriétaire', 'Téléphone']], 1, 2, 'numero=N° dossier ; adr1=Adresse ; commune=Commune ; nom=Propriétaire ; tel=Téléphone'],
];
/* tableaux entiers : [nom, lignes, ligne des en-têtes attendue, dossiers « numéro | adresse | commune | propriétaire » (sans la ligne des sous-titres, lue comme un dossier « N° » quand
   la première ligne reste : comme avant)] */
const G = (v, c) => ({v, c: c || 2}), HT = v => ({v, l: 2}), W = 'Ville-Exemple', RF = 'rue Fictive', NF = 'Nom Fictif', NS = 'Nom Second', PF = '1 place Fictive', AU = 'Autre-Exemple', JR = '12/12/2026';
const TROIS = [['101', '12', RF, W, NF, MOB], ['102', '14', RF, W, NS, MOB], ['103', '12', 'allée Fictive', W, NF, MOB]], LUS3 = ['101 | 12 | ' + W + ' | ' + NF, '102 | 14 | ' + W + ' | ' + NS, '103 | 12 | ' + W + ' | ' + NF], B2 = ['101 | 12 rue Fictive | ' + W + ' | ' + NF, '102 | 14 rue Fictive | ' + W + ' | ' + NS];
const ENTIERS = [
  /* un titre du haut n'a rien sous lui, « N° » de la rue ou de la parcelle dessous */
  ['« N° dossier » et « Commune » en hauteur, « N° » de la rue', [[HT('N° dossier'), G('Adresse'), XF, HT('Commune'), G('Propriétaire'), XF], [XF, 'N°', 'Rue', XF, 'Nom', 'Téléphone']].concat(TROIS), 1, LUS3],
  ['les mêmes, seulement écrits en haut', [['N° dossier', G('Adresse'), XF, 'Commune', G('Propriétaire'), XF], ['', 'N°', 'Rue', '', 'Nom', 'Téléphone']].concat(TROIS), 1, LUS3],
  ['« N° » de la parcelle, sous « Références cadastrales »', [[HT('N° dossier'), HT('Adresse'), G('Références cadastrales'), XF, G('Propriétaire', 3), XF, XF], [XF, XF, 'Section', 'N°', 'Nom', 'Téléphone', 'Mail'], ['101', '12 rue Fictive', 'AB', '123', NF, MOB, 'nom@exemple.org'], ['102', '14 rue Fictive', 'AB', '124', NS, MOB, '']], 1, ['101 | 12 rue Fictive |  | ' + NF, '102 | 14 rue Fictive |  | ' + NS]],
  ['« Adresse » et « Commune » en hauteur, autant de colonnes dessous', [[G('Dossier'), XF, HT('Adresse'), HT('Commune'), G('Propriétaire'), XF], ['N°', 'Date', XF, XF, 'Nom', 'Téléphone'], ['101', JR, '12 rue Fictive', W, NF, MOB], ['102', JR, '14 rue Fictive', W, NS, MOB]], 1, B2],
  /* titre du numéro inconnu de l'application : le « N° » de la rue n'est pas celui du dossier ; à choisir, comme avant */
  ['« N° d\'ordre » en hauteur, « N° » de la rue', [[HT('N° d\'ordre'), G('Adresse', 3), XF, XF, G('Propriétaire'), XF], [XF, 'N°', 'Rue', 'Commune', 'Nom', 'Téléphone'], ['101', '12', RF, W, NF, MOB], ['102', '14', RF, W, NS, MOB]], 1, []],
  ['« N° d\'ordre » sur la seconde ligne, rien au-dessus', [['', G('Adresse', 3), XF, XF, G('Propriétaire'), XF], ['N° d\'ordre', 'N°', 'Rue', 'Commune', 'Nom', 'Téléphone'], ['101', '12', RF, W, NF, MOB], ['102', '14', RF, W, NS, MOB]], 1, []],
  ['« Dossier » au-dessus de « N° d\'ordre »', [[G('Dossier'), XF, G('Adresse', 3), XF, XF, G('Propriétaire'), XF], ['N° d\'ordre', 'Date', 'N°', 'Rue', 'Commune', 'Nom', 'Téléphone'], ['101', JR, '12', RF, W, NF, MOB], ['102', JR, '14', RF, W, NS, MOB]], 1, ['N° d\'ordre | N° |  | Nom', '101 | 12 |  | ' + NF, '102 | 14 |  | ' + NS]],
  ['« Adresse » (« N° », « Rue ») avant « Dossier » (« Numéro »)', [[G('Adresse', 3), XF, XF, G('Dossier'), XF, G('Propriétaire'), XF], ['N°', 'Rue', 'Commune', 'Numéro', 'Ordre', 'Nom', 'Téléphone'], ['12', RF, W, '101', '1', NF, MOB], ['14', RF, W, '102', '2', NS, MOB]], 1, ['Numéro | N° |  | Nom', '101 | 12 |  | ' + NF, '102 | 14 |  | ' + NS]],
  /* une seule ligne de titres, dont une case réunie : dessous, des dossiers */
  ['une seule ligne, numéros « REF-001 »', [['Référence', G('Adresse'), XF, 'Observations'], ['REF-001', '12', RF, ''], ['REF-002', '3', 'allée Fictive', ''], ['REF-003', '5', RF, '']], 1, ['REF-001 | 12 |  | ', 'REF-002 | 3 |  | ', 'REF-003 | 5 |  | ']],
  ['une seule ligne, numéros « Dossier 1 », commune « Ville-Exemple »', [['N° dossier', G('Adresse'), XF, 'Commune'], ['Dossier 1', '12', RF, W], ['Dossier 2', '3', 'allée Fictive', W], ['Dossier 3', '5', RF, W]], 1, ['Dossier 1 | 12 | ' + W + ' | ', 'Dossier 2 | 3 | ' + W + ' | ', 'Dossier 3 | 5 | ' + W + ' | ']],
  ['une seule ligne, repères sans chiffre', [['Repère', G('Adresse'), XF, 'Observations'], ['Repère A', '12', RF, ''], ['Repère B', '3', 'allée Fictive', ''], ['Repère C', '5', RF, '']], 1, ['Repère A | 12 |  | ', 'Repère B | 3 |  | ', 'Repère C | 5 |  | ']],
  /* le même titre dessous pour deux groupes : l'adresse du propriétaire, le nom de l'occupant ou le n° de la parcelle n'est pas pris pour l'autre */
  ['« Adresse » du propriétaire avant celle du branchement', [[G('Dossier'), XF, G('Propriétaire', 3), XF, XF, G('Branchement'), XF], ['N° dossier', 'Date', 'Nom', 'Adresse', 'Téléphone', 'Adresse', 'Commune'], ['101', JR, NF, PF, MOB, '12 rue Fictive', W], ['102', JR, NS, PF, MOB, '14 rue Fictive', W]], 1, ['N° dossier |  |  | Nom', '101 |  |  | ' + NF, '102 |  |  | ' + NS]],
  ['« Adresse » du propriétaire avant « Rue » du branchement', [[G('Dossier'), XF, G('Propriétaire', 3), XF, XF, G('Branchement'), XF], ['N°', 'Date', 'Nom', 'Adresse', 'Téléphone', 'Rue', 'Commune'], ['101', JR, NF, PF, MOB, '12 rue Fictive', W], ['102', JR, NS, PF, MOB, '14 rue Fictive', W]], 1, ['101 |  |  | ' + NF, '102 |  |  | ' + NS]],
  ['occupant avant propriétaire', [[G('Dossier'), XF, G('Occupant'), XF, G('Propriétaire'), XF, G('Visite'), XF], ['N°', 'Date', 'Nom', 'Téléphone', 'Nom', 'Téléphone', 'Adresse', 'Commune'], ['101', JR, 'Nom Occupant', FIXE, NF, MOB, '12 rue Fictive', W], ['102', JR, 'Nom Occupant', FIXE, NS, MOB, '14 rue Fictive', W]], 1, ['101 |  |  | ' + NF, '102 |  |  | ' + NS]],
  ['demandeur, seul propriétaire nommé, avant une agence', [[G('Dossier'), XF, G('Demandeur'), XF, G('Agence'), XF], ['N°', 'Adresse', 'Nom', 'Portable', 'Nom', 'Téléphone'], ['101', '12 rue Fictive', NF, MOB, 'Agence Fictive', FIXE], ['102', '14 rue Fictive', NS, MOB, 'Agence Fictive', FIXE]], 1, ['101 |  |  | ' + NF, '102 |  |  | ' + NS]],
  ['« N° » de la parcelle, une fois « N° dossier » dessous', [[G('Dossier'), XF, G('Visite'), XF, G('Cadastre'), XF, G('Propriétaire'), XF], ['N° dossier', 'Date', 'Adresse', 'Commune', 'Section', 'N°', 'Nom', 'Téléphone'], ['101', JR, '12 rue Fictive', W, 'AB', '123', NF, MOB], ['102', JR, '14 rue Fictive', W, 'AB', '124', NS, MOB]], 1, ['N° dossier |  |  | Nom', '101 |  |  | ' + NF, '102 |  |  | ' + NS]],
  ['« N° » du dossier et « N° » de la rue', [[G('Dossier'), XF, G('Adresse', 3), XF, XF, G('Propriétaire'), XF], ['N°', 'Date', 'N°', 'Rue', 'Commune', 'Nom', 'Téléphone'], ['101', JR, '12', RF, W, NF, MOB], ['102', JR, '14', RF, W, NS, MOB]], 1, ['101 | 12 |  | ' + NF, '102 | 14 |  | ' + NS]],
  /* prises à la seconde ligne : l'adresse visitée vient avant celle du propriétaire, ou il n'y en a qu'une */
  ['« Adresse » du branchement avant celle du propriétaire', [['', G('Branchement'), XF, G('Propriétaire', 3), XF, XF], ['N° dossier', 'Adresse', 'Commune', 'Nom', 'Adresse', 'Téléphone'], ['101', '12 rue Fictive', W, NF, PF, MOB], ['102', '14 rue Fictive', W, NS, PF, MOB]], 2, B2],
  ['« N° » de la rue avant celui de la parcelle', [['', G('Adresse de la visite', 3), XF, XF, G('Cadastre'), XF, G('Propriétaire'), XF], ['N° dossier', 'N°', 'Rue', 'Commune', 'Section', 'N°', 'Nom', 'Téléphone'], ['101', '12', RF, W, 'AB', '123', NF, MOB], ['102', '14', RF, W, 'AB', '124', NS, MOB]], 2, B2],
  ['demandeur, mêmes titres que l\'agence qui suit', [[G('Dossier'), XF, G('Demandeur', 3), XF, XF, G('Agence'), XF], ['N°', 'Adresse', 'Nom', 'Téléphone', 'Mail', 'Nom', 'Téléphone'], ['101', '12 rue Fictive', NF, MOB, '', 'Agence Fictive', FIXE], ['102', '14 rue Fictive', NS, MOB, '', 'Agence Fictive', FIXE]], 2, ['101 | 12 rue Fictive |  | ' + NF, '102 | 14 rue Fictive |  | ' + NS]],
  ['une seule adresse, celle du riverain ; « 2e visite » dessous', [[G('Dossier'), XF, G('Riverain', 4), XF, XF, XF, G('Visites'), XF], ['N°', 'Secteur', 'Nom', 'Adresse', 'Commune', 'Téléphone', '1re visite', '2e visite'], ['101', 'A', NF, '12 rue Fictive', W, MOB, '', ''], ['102', 'A', NS, '14 rue Fictive', W, MOB, '', '']], 2, B2],
];
async function e({p}){
  for (const [nom, haut, ligne, n, colonnes] of DEUX){ const r = await lu(p, classeur(haut.concat(LIGNES))); egal('E ' + nom, [r.ligne, r.numeros, r.colonnes], [ligne, ['1', '2'].slice(0, n), colonnes]); }
  for (const [nom, rows, ligne, dossiers] of ENTIERS){ const r = await lu(p, classeur(rows)); egal('E ' + nom, [r.ligne, r.dossiers], [ligne, dossiers]); }
  const b = await lu(p, classeur(DEUX[1][1].concat(LIGNES), 3)); egal('E le même, commencé à la ligne 4', [b.ligne, b.numeros, b.colonnes], [2, ['1', '2'], DEUX[1][4]]);
  const r = await creer(p, classeur(DEUX[1][1].concat(LIGNES))); egal('E étude créée depuis l\'écran', r.L.map(v => [v.numero, v.adresse, v.commune, v.nom, v.tel, v.mail].join(' | ')), LIGNES.map(l => l.slice(0, 6).join(' | ')));
}
async function f({p}){
  const n = async l => (await lu(p, classeur([['N° dossier', 'Adresse', 'Commune']].concat(l.map((x, i) => [x, (12 + i) + ' rue Fictive', 'Ville-Exemple']))))).doubles;
  egal('F témoin : numéros en double, chacun une fois', [await n(['5', '5', '5']), await n(['5', '05', '5.0']), await n(['5', '5', '5', '7', '7']), await n(['5', '6', '7'])], [['5'], ['5'], ['5', '7'], []]);
}
const B3 = ['N° dossier', 'Adresse', 'Commune'], C3 = 'numero=N° dossier ; adr1=Adresse ; commune=Commune';
/* [en-têtes, colonnes attendues] ; t : comme avant */
const MODELES = [
  [B3.concat('Section cadastrale', 'Parcelle'), C3 + ' ; refCad=Parcelle ; refSec=Section cadastrale'], [B3.concat('Section cadastrale', 'N° parcelle'), C3 + ' ; refCad=N° parcelle ; refSec=Section cadastrale'], [B3.concat('Parcelle', 'Section cadastrale'), C3 + ' ; refCad=Parcelle ; refSec=Section cadastrale'],
  [B3.concat('Section', 'Parcelle cadastrale'), C3 + ' ; refCad=Parcelle cadastrale ; refSec=Section'], [B3.concat('Section cadastrale', 'N° de parcelle cadastrale'), C3 + ' ; refCad=N° de parcelle cadastrale ; refSec=Section cadastrale'], [B3.concat('Section cadastrale', 'Numéro cadastral'), C3 + ' ; refCad=Numéro cadastral ; refSec=Section cadastrale'],
  [B3.concat('Adresse du propriétaire', 'Nom du propriétaire'), C3 + ' ; nom=Nom du propriétaire ; dom1=Adresse du propriétaire'], [B3.concat('Adresse du propriétaire', 'Nom'), C3 + ' ; nom=Nom ; dom1=Adresse du propriétaire'], [B3.concat('Propriétaire', 'Adresse du propriétaire'), C3 + ' ; nom=Propriétaire ; dom1=Adresse du propriétaire'],
  [['N° dossier', 'Adresse du propriétaire', 'Propriétaire', 'Adresse du branchement', 'Commune'], 'numero=N° dossier ; adr1=Adresse du branchement ; commune=Commune ; nom=Propriétaire ; dom1=Adresse du propriétaire'], [B3.concat('Nom propriétaire', 'Adresse postale du propriétaire'), C3 + ' ; nom=Nom propriétaire ; dom1=Adresse postale du propriétaire'],
  /* les autres colonnes du propriétaire non plus ne sont pas son nom */
  [B3.concat('Adresse du propriétaire', 'Téléphone du propriétaire', 'Mail du propriétaire', 'Ville du propriétaire', 'Nom'), C3 + ' ; nom=Nom ; tel=Téléphone du propriétaire ; mail=Mail du propriétaire ; dom1=Adresse du propriétaire'],
  [B3.concat('Téléphone du propriétaire', 'Nom'), C3 + ' ; nom=Nom ; tel=Téléphone du propriétaire'], [B3.concat('Adresse mail du propriétaire', 'Téléphone du propriétaire'), C3 + ' ; tel=Téléphone du propriétaire ; mail=Adresse mail du propriétaire'],
  /* son adresse électronique, sous tous ses noms, est son mail */
  [B3.concat('Nom du propriétaire', 'Téléphone du propriétaire', 'Adresse électronique du propriétaire'), C3 + ' ; nom=Nom du propriétaire ; tel=Téléphone du propriétaire ; mail=Adresse électronique du propriétaire'],
  [B3.concat('Propriétaire', 'Adresse électronique du propriétaire', 'Adresse postale du propriétaire'), C3 + ' ; nom=Propriétaire ; mail=Adresse électronique du propriétaire ; dom1=Adresse postale du propriétaire'],
  [B3.concat('Propriétaire', 'Adresse mél du propriétaire'), C3 + ' ; nom=Propriétaire ; mail=Adresse mél du propriétaire'], [B3.concat('Propriétaire', 'Adresse internet du propriétaire'), C3 + ' ; nom=Propriétaire ; mail=Adresse internet du propriétaire'], [B3.concat('Mél du propriétaire', 'Nom'), C3 + ' ; nom=Nom ; mail=Mél du propriétaire'],
  [['N° dossier', 'Adresse électronique', 'Adresse du branchement', 'Commune', 'Nom'], 'numero=N° dossier ; adr1=Adresse du branchement ; commune=Commune ; nom=Nom ; mail=Adresse électronique'], [B3.concat('N° de téléphone du propriétaire', 'Nom'), C3 + ' ; nom=Nom ; tel=N° de téléphone du propriétaire'],
  [B3.concat('N° tél. propriétaire', 'Nom'), C3 + ' ; nom=Nom ; tel=N° tél. propriétaire'], [B3.concat('Gsm du propriétaire', 'Nom'), C3 + ' ; nom=Nom ; tel=Gsm du propriétaire'], [B3.concat('Domicile du propriétaire', 'Nom'), C3 + ' ; nom=Nom ; dom1=Domicile du propriétaire'],
  [B3.concat('Nom', 'Adresse du propriétaire (mél)'), C3 + ' ; nom=Nom ; mail=Adresse du propriétaire (mél)'], [B3.concat('Nom', 'Adresse propriétaire internet'), C3 + ' ; nom=Nom ; mail=Adresse propriétaire internet'], [B3.concat('Nom', 'Adresse élec. du propriétaire'), C3 + ' ; nom=Nom ; mail=Adresse élec. du propriétaire'],
  [B3.concat('Nom', 'Propriétaire : mél'), C3 + ' ; nom=Propriétaire : mél', 't'], [B3.concat('Nom du propriétaire', 'Propriétaire : mél'), C3 + ' ; nom=Nom du propriétaire ; mail=Propriétaire : mél'], [B3.concat('Nom', 'Adresse du compteur électrique'), C3 + ' ; nom=Nom', 't'],
  /* l'adresse visitée sous un autre nom passe avant celle du propriétaire ; autres écritures de la section et de la parcelle */
  [['N° dossier', 'N° et rue', 'Commune', 'Propriétaire', 'Adresse du propriétaire'], 'numero=N° dossier ; adr1=N° et rue ; commune=Commune ; nom=Propriétaire ; dom1=Adresse du propriétaire'],
  [['N° dossier', 'Adresse du propriétaire', 'Regard côté rue', 'Lieu-dit', 'Commune', 'Propriétaire'], 'numero=N° dossier ; adr1=Lieu-dit ; commune=Commune ; nom=Propriétaire ; dom1=Adresse du propriétaire'],
  [B3.concat('Sections cadastrales', 'Parcelle(s)'), C3 + ' ; refCad=Parcelle(s) ; refSec=Sections cadastrales'], [B3.concat('Section (cadastre)', 'Parcelle n°'), C3 + ' ; refCad=Parcelle n° ; refSec=Section (cadastre)'],
  /* colonnes qui portent aussi son nom : son nom, comme avant */
  [B3.concat('Adresse et nom du propriétaire'), C3 + ' ; nom=Adresse et nom du propriétaire', 't'], [B3.concat('Tél. et nom du propriétaire'), C3 + ' ; nom=Tél. et nom du propriétaire', 't'], [B3.concat('Ville et nom du propriétaire'), C3 + ' ; nom=Ville et nom du propriétaire', 't'], [B3.concat('Propriétaire et adresse'), C3 + ' ; nom=Propriétaire et adresse', 't'],
  [B3.concat('Nom du propriétaire', 'Adresse et nom du propriétaire'), C3 + ' ; nom=Nom du propriétaire', 't'],
  /* dix tableaux ordinaires et cas voisins : comme avant */
  [['N° dossier', 'Adresse du propriétaire', 'Commune', 'Regard côté rue'], 'numero=N° dossier ; adr1=Adresse du propriétaire ; commune=Commune', 't'],
  [B3.concat('Section', 'Parcelle'), C3 + ' ; refCad=Parcelle ; refSec=Section', 't'], [B3.concat('Section cadastrale'), C3 + ' ; refCad=Section cadastrale', 't'], [B3.concat('Section'), C3, 't'], [B3.concat('Références cadastrales'), C3 + ' ; refCad=Références cadastrales', 't'], [B3.concat('Référence cadastrale', 'Section', 'Parcelle'), C3 + ' ; refCad=Référence cadastrale', 't'],
  [B3.concat('Section et n° cadastral'), C3 + ' ; refCad=Section et n° cadastral', 't'], [B3.concat('Parcelle cadastrale'), C3 + ' ; refCad=Parcelle cadastrale', 't'],
  [B3.concat('Propriétaire', 'Adresse du propriétaire', 'Adresse du domicile', 'Ville du domicile'), C3 + ' ; nom=Propriétaire ; dom1=Adresse du domicile ; domVille=Ville du domicile', 't'], [['N° dossier', 'Propriétaire', 'Adresse du propriétaire', 'Commune'], 'numero=N° dossier ; adr1=Adresse du propriétaire ; commune=Commune ; nom=Propriétaire', 't'],
  [B3.concat('Nom et adresse du propriétaire'), C3 + ' ; nom=Nom et adresse du propriétaire', 't'], [B3.concat('Propriétaire', 'Téléphone', 'Mail'), C3 + ' ; nom=Propriétaire ; tel=Téléphone ; mail=Mail', 't'], [B3.concat('Propriétaire', 'Adresse mail du propriétaire'), C3 + ' ; nom=Propriétaire ; mail=Adresse mail du propriétaire', 't'],
  [['N°', 'N° voie', 'Voie', 'Commune', 'Nom', 'Tél.', 'Courriel', 'Date de visite'], 'numero=N° ; adr1=N° voie ; adr2=Voie ; commune=Commune ; nom=Nom ; tel=Tél. ; mail=Courriel ; rdv=Date de visite', 't'],
  [['Repère', 'Adresse', 'Ville', 'Riverains pour envoi', 'Adresse dom', 'Adresse dom 2', 'Ville dom', 'RDV', 'Date demande'], 'numero=Repère ; adr1=Adresse ; commune=Ville ; nom=Riverains pour envoi ; dom1=Adresse dom ; dom2=Adresse dom 2 ; domVille=Ville dom ; rdv=RDV ; demande=Date demande', 't'],
  [['N° de fiche', 'Rue', 'Commune', 'Nom du propriétaire', 'Téléphone propriétaire', 'Mail propriétaire', 'Type de bien', 'Nombre de logements'], 'numero=N° de fiche ; adr1=Rue ; commune=Commune ; nom=Nom du propriétaire ; tel=Téléphone propriétaire ; mail=Mail propriétaire ; typeProp=Type de bien ; nbLog=Nombre de logements', 't'],
  [['Référence', 'Libellé de la voie', 'Complément', 'Localité', 'Occupant', 'Portable', 'Type d\'habitation'], 'numero=Référence ; adr1=Libellé de la voie ; adr2=Complément ; commune=Localité ; nom=Occupant ; tel=Portable ; typeProp=Type d\'habitation', 't'],
  [['Dossier', 'Adresse du bien', 'Commune du bien', 'Nom et prénom', 'Adresse du domicile', 'Commune du domicile', 'Créneau'], 'numero=Dossier ; adr1=Adresse du bien ; commune=Commune du bien ; nom=Nom et prénom ; dom1=Adresse du domicile ; domVille=Commune du domicile ; rdv=Créneau', 't'],
];
/* [section, numéro, référence attendue] */
const REFS = [
  ['AB 259', '259', 'AB 259'], ['AB259', '0259', 'AB259'], ['AB', '99000 AB 259', '99000 AB 259'], ['99000 AB 259', 'AB 259', '99000 AB 259'], ['AB', 'section AB, parcelle 259', 'section AB, parcelle 259'], ['Section AB', 'AB 259', 'AB 259'],
  ['N', 'n° 123', 'N n° 123'], ['P', 'parcelle 124', 'P parcelle 124'], ['L', 'lot 12', 'L lot 12'], ['A', 'AB 12', 'A AB 12'], ['A', '12a', 'A 12a'], ['A1', '1', 'A1 1'], ['AB', '12, AC 13, AB 14', 'AB 12, AC 13, AB 14'],
  /* témoins */
  ['AB', '125', 'AB 125'], ['AB', 'AB 126', 'AB 126'], ['ab', 'AB0126', 'AB0126'], ['0A', '0A 126', '0A 126'], ['N', 'N 123', 'N 123'], ['NO', 'NO 123', 'NO 123'], ['AB', 'AB 12, AC 13', 'AB 12, AC 13'], ['AB', '', 'AB'], ['', 'AB 12', 'AB 12'], ['12', '12', '12 12'], ['AB', 'AC 12', 'AB AC 12'],
];
/* le tableau choisi sur l'écran de mise à jour de l'étude ouverte, puis appliqué */
async function mettreAJour(p, buf){
  await p.evaluate(() => { const S = window.__VT.S; S.imp = null; location.hash = '#/e/' + S.etude.id + '/maj'; }); await p.waitForSelector('[data-act="pick-excel"].big'); await p.setInputFiles('#in-excel', {name: 'tableau-fictif-2.xlsx', mimeType: 'application/octet-stream', buffer: buf});
  await p.waitForSelector('[data-act="apply-update"]:not([disabled])', {timeout: ATT}); await C.pause(p, 600); await p.click('[data-act="apply-update"]'); await p.waitForFunction(() => !window.__VT.S.imp && document.querySelector('.vrow'), null, {timeout: ATT});
  return p.evaluate(async () => (await window.__VT.DB.byIndex('visites', 'etudeId', window.__VT.S.etude.id)).sort((a, b) => a.ordre - b.ordre));
}
async function l({p}){
  const vu = await p.evaluate(M => M.map(([H]) => { const m = window.__VT.guessMap(H); return Object.keys(m).filter(c => m[c] >= 0).map(c => [c, H[m[c]]]); }), MODELES), trie = s => s.split(' ; ').sort();
  MODELES.forEach(([H, att, t], i) => egal('L ' + (t ? 'témoin ' : '') + H.join(', '), vu[i].map(x => x.join('=')).sort(), trie(att)));
  const refs = (await lu(p, classeur([B3.concat('Section cadastrale', 'Parcelle cadastrale')].concat(REFS.map((x, i) => [i + 1, '12 rue Fictive', 'Ville-Exemple', x[0], x[1]]))))).refs;
  REFS.forEach(([s, n, att], i) => egal('L référence, « ' + s + ' » et « ' + n + ' »', refs[i], att));
  const r = await creer(p, classeur([['N° dossier', 'Adresse', 'Commune', 'Section cadastrale', 'Parcelle', 'Adresse électronique du propriétaire', 'Adresse du propriétaire', 'Nom du propriétaire'], ['1', '12 rue Fictive', 'Ville-Exemple', 'AB', '123', 'nom@exemple.org', '3 allée Fictive', 'Nom Fictif'], ['2', '14 rue Fictive', 'Ville-Exemple', 'AC', 'AC 45', '', '', 'Nom Second']]));
  egal('L étude créée : référence entière, sans section répétée, nom, adresse postale et mail à leur place', r.L.map(v => [v.refCad, v.nom, v.domicile, v.mail].join(' | ')), ['AB 123 | Nom Fictif | 3 allée Fictive | nom@exemple.org', 'AC 45 | Nom Second |  | ']);
  /* mise à jour : la section reste prise, même quand la plupart des numéros la portent déjà */
  const T = [['N° dossier', 'Adresse', 'Section', 'Parcelle'], ['1', '1 rue Fictive', 'AB', 'AB 121'], ['2', '2 rue Fictive', 'AB', 'AB 122'], ['3', '3 rue Fictive', 'AB', 'AB 123'], ['4', '4 rue Fictive', 'AB', '124']], R4 = ['AB 121', 'AB 122', 'AB 123', 'AB 124'], ref = L => L.map(v => v.refCad);
  egal('L section et numéro qui la porte souvent : étude créée', ref((await creer(p, classeur(T))).L), R4);
  const M = await mettreAJour(p, classeur(T.concat([['5', '5 rue Fictive', 'AB', '125'], ['6', '6 rue Fictive', 'AC', '126']]))); egal('L … puis mise à jour avec deux dossiers de plus', ref(M), R4.concat('AB 125', 'AC 126'));
}

/* ---------- H : étude quittée juste après une saisie ---------- */
async function h(A){
  const p = A.p; await semer(p, {nb: 1, v: [VIS], a: [[0, {brouillon: true}]]}); await aller(p, V(0));
  /* étude fermée comme par une restauration : la route reste, l'étude n'est plus en mémoire */
  await p.evaluate(() => { const c = document.querySelector('[data-vf="observations"]'); c.value = 'Note fictive'; c.dispatchEvent(new Event('input', {bubbles: true})); window.__VT.S.etude = null; }); await C.pause(p, 1000);
  egal('H note tapée, étude fermée aussitôt : aucune erreur', A.erreurs.slice(), []); A.erreurs.length = 0;
  await aller(p, V(0)); egal('H la note est gardée, les rappels reviennent', [(await enBase(p, 'visites', 'v0')).observations, await rappels(p)], ['Note fictive', ['A1 : anomalie non validée.', 'A1 : aucune photo.']]);
}

/* ---------- J : absences ---------- */
/* suite de gestes sur le dossier : « + » noter, « - » retirer la dernière, « motif x », ou un statut choisi à la main ; plus d'une seconde entre deux pour
   l'application (performance.now() avancé) ; rend « absences statut » après le dernier, ou après chacun */
const SUITES = [
  ['une absence, retirée', ['+', '-'], '0 a_visiter'], ['deux absences, la dernière retirée', ['+', '+', '-'], '1 absent'], ['deux absences, retirées', ['+', '+', '-', '-'], '0 a_visiter'], ['dossier à revoir, une absence retirée', ['a_revoir', '+', '-'], '0 a_revoir'],
  ['statut « Refus » choisi après une absence, une autre notée puis retirée', ['+', 'refus', '+', '-'], '1 refus'], ['… puis la première', ['+', 'refus', '+', '-', '-'], '0 refus'], ['« Refus » choisi après deux absences, retirées', ['+', '+', 'refus', '-', '-'], '0 refus'],
  ['« À revoir » choisi après une absence, une autre notée puis retirée', ['+', 'a_revoir', '+', '-'], '1 a_revoir'], ['… puis la première', ['+', 'a_revoir', '+', '-', '-'], '0 a_revoir'], ['« À visiter » choisi après une absence, une autre notée puis retirée', ['+', 'a_visiter', '+', '-'], '1 a_visiter'],
  ['« À revoir » choisi après deux absences, une troisième notée puis retirée', ['+', '+', 'a_revoir', '+', '-'], '2 a_revoir'], ['… deux notées puis une retirée', ['+', 'a_revoir', '+', '+', '-'], '2 absent'],
  ['« Absent » choisi à la main, une absence notée puis retirée', ['absent', '+', '-'], '0 absent'], ['motif « Absent » choisi, une absence notée puis retirée', ['motif absent', '+', '-'], '0 absent'], ['« Absent » choisi de nouveau après une visite, absence retirée', ['+', 'visitee', 'absent', '-'], '0 absent'],
  ['« Visitée » choisie après une absence, retirée', ['+', 'visitee', '-'], '0 visitee'], ['absence, « Visitée », une autre absence retirée', ['+', 'visitee', '+', '-'], '1 visitee'],
  /* m263 (D3) : un motif choisi sur l'écran du dossier, puis ôté au constat, rend le statut qu'il avait remplacé */
  ...[['absent', 'Absent'], ['refus', 'Refus'], ['hors_zone', 'Hors zone']].map(([m, n]) => ['dossier « À revoir », « ' + n + ' » choisi au dossier, motif ôté au constat', ['a_revoir', m, 'motif ' + m], '0 a_revoir']),
  ['une absence, « Visitée », « Absent » choisi au dossier, motif ôté', ['+', 'visitee', 'absent', 'motif absent'], '1 visitee'], ['« À revoir », « Absent » puis « Refus » au dossier, motif ôté', ['a_revoir', 'absent', 'refus', 'motif refus'], '0 a_revoir'],
  ['« À revoir », « Refus » au constat, « Absent » au dossier, motif ôté', ['a_revoir', 'motif refus', 'absent', 'motif absent'], '0 a_revoir'], ['motif au constat, « À visiter », puis « Visitée » et « Refus » au dossier, motif ôté', ['a_revoir', 'motif absent', 'a_visiter', 'visitee', 'refus', 'motif refus'], '0 visitee'],
  ['motif choisi au dossier, « À visiter », même motif au constat, ôté', ['a_revoir', 'refus', 'a_visiter', 'motif refus', 'motif refus'], '0 a_visiter'], ['dossier neuf, « Refus » au dossier, motif ôté', ['refus', 'motif refus'], '0 a_visiter'],
];
const jouer = (p, l, depart) => p.evaluate(async ([l, depart]) => { const T = window.__VT, v = T.S.visites[0]; if (window.__dt == null){ window.__dt = 0; const n = performance.now.bind(performance); performance.now = () => n() + window.__dt; }
  ['statutAvantMotif', 'absentPar'].forEach(k => { delete v[k]; }); Object.assign(v, {statut: 'a_visiter', dateVisite: '', absences: []}, depart); await T.flushSaves(); await T.render();
  for (const g of l){ window.__dt += 1200; const m = /^motif (.*)/.exec(g); await T.ACTIONS[g === '+' ? 'c-absence' : g === '-' ? 'c-absence-undo' : m ? 'c-motif' : 'statut']({dataset: {v: m ? m[1] : g}}); }
  await T.flushSaves(); const x = await T.DB.get('visites', v.id); return x.absences.length + ' ' + x.statut; }, [l, depart || {}]);
async function j({p}){
  await semer(p, {nb: 1}); await aller(p, V(0) + '/constat');
  /* par l'écran, avant d'avancer l'heure */
  const bouton = async s => { await p.locator(s).scrollIntoViewIfNeeded(); await p.locator(s).tap(); await C.pause(p, 1300); };
  await bouton('[data-act="c-absence"]'); await aller(p, V(0)); await bouton('[data-act="statut"][data-v="a_revoir"]'); await aller(p, V(0) + '/constat'); await bouton('[data-act="c-absence"]'); await bouton('[data-act="c-absence-undo"]');
  egal('J par l\'écran : absence, « À revoir », absence, retirée', await p.evaluate(async () => { const x = await window.__VT.DB.get('visites', 'v0'); return x.absences.length + ' ' + x.statut; }), '1 a_revoir');
  for (const [nom, l, att] of SUITES) egal('J ' + nom, await jouer(p, l), att);
  egal('J témoin, dossier d\'une version d\'avant : une absence retirée', await jouer(p, ['-'], {statut: 'absent', statutAvantMotif: 'a_revoir', absences: ['2026-12-09']}), '0 a_revoir');
  egal('J témoin, dossier d\'une version d\'avant : la dernière de deux retirée', await jouer(p, ['-'], {statut: 'absent', statutAvantMotif: 'a_revoir', absences: ['2026-12-08', '2026-12-09']}), '1 absent');
}

/* ---------- K : cadre de signature ---------- */
const CADRE = '#modal-root canvas.sigpad';
/* cadre ouvert par son bouton (l'avis « Faire signer » passé), aussitôt là ; signature gardée : dessinée */
async function cadre(p, qui){
  await p.locator('[data-act="c-sign"][data-who="' + (qui || 'tech') + '"]').scrollIntoViewIfNeeded(); await p.click('[data-act="c-sign"][data-who="' + (qui || 'tech') + '"]');
  for (let k = 0; k < 4 && !await p.locator(CADRE).count(); k++){ await p.waitForSelector('#modal-root .modal-back'); const b = p.locator('#modal-root button:has-text("Faire signer")'); if (await b.count()) await b.click(); await C.pause(p, 300); }
  await p.waitForSelector(CADRE);
}
/* contact fait dans la page, du point (x, y) au dernier de la suite, en fractions du cadre, puis levé */
const contact = (p, pts, type) => p.evaluate(([pts, type, s]) => { const cv = document.querySelector(s), r = cv.getBoundingClientRect(), ev = (n, q) => cv.dispatchEvent(new PointerEvent(n, {pointerId: 7, pointerType: type, isPrimary: true, bubbles: true, cancelable: true, clientX: r.left + r.width * q[0], clientY: r.top + r.height * q[1]}));
  ev('pointerdown', pts[0]); pts.slice(1).forEach(q => ev('pointermove', q)); ev('pointerup', pts[pts.length - 1]); }, [pts, type || 'touch', CADRE]);
const encre = p => p.evaluate(s => { const cv = document.querySelector(s); return !!cv && cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data.some((x, i) => i % 4 === 3 && x > 0); }, CADRE);
/* « Valider » : « accepté », ou le message et le cadre resté ouvert */
async function valider(p){ await oublier(p); await C.pause(p, 300); await p.click('#modal-root button:has-text("Valider")'); await C.pause(p, 700); return await p.locator(CADRE).count() ? 'refusé : ' + (await messages(p)).join(' | ') : 'accepté'; }
const signature = p => p.evaluate(async () => { await window.__VT.flushSaves(); return ((await window.__VT.DB.get('visites', 'v0')).constat || {}).sigTech || ''; });
/* cadre ouvert et vide, plus de 450 ms après son ouverture */
const neuf = async p => { if (!await p.locator(CADRE).count()) await cadre(p); await C.pause(p, 700); await p.click('#modal-root button:has-text("Effacer")'); };
const VIDE = 'refusé : Signez dans le cadre.', fermer = async p => { await p.click('#modal-root button:has-text("Annuler")'); await C.pause(p, 600); };
async function k({p}){
  await semer(p, {nb: 1, v: [VIS]}); await aller(p, V(0) + '/constat');
  await p.evaluate(async () => { const T = window.__VT; await T.ACTIONS['c-set'](document.querySelector('[data-act="c-set"][data-k="reseau"][data-v="departemental"]')); await T.flushSaves(); }); await C.pause(p, 400);
  /* second toucher du bouton, à la même place, juste après l'ouverture : contact réel, le cadre venu sous le doigt */
  const B = '[data-act="c-sign"][data-who="tech"]'; await p.evaluate(s => document.querySelector(s).scrollIntoView({block: 'center'}), B); await C.pause(p, 300); let r = await p.locator(B).boundingBox(), x = r.x + r.width / 2, y = r.y + r.height / 2;
  await p.touchscreen.tap(x, y); await p.waitForSelector(CADRE); const sous = await p.evaluate(([x, y, s]) => document.elementFromPoint(x, y) === document.querySelector(s), [x, y, CADRE]); if (!sous){ const c = await p.locator(CADRE).boundingBox(); x = c.x + c.width / 2; y = c.y + c.height / 2; } await p.touchscreen.tap(x, y);
  R.info('K second toucher ' + (sous ? 'à la même place' : 'au milieu du cadre')); egal('K second toucher juste après l\'ouverture : aucune encre', await encre(p), false); egal('K … « Valider » ne prend pas un cadre vide', await valider(p), VIDE); if (await p.locator(CADRE).count()) await fermer(p);
  await cadre(p); await contact(p, [[.3, .5], [.5, .4], [.7, .6]]); egal('K trait commencé dès l\'ouverture : rien n\'est écrit', await encre(p), false); await C.pause(p, 700);
  await contact(p, [[.5, .5]]); egal('K un simple point : « Valider » répond comme pour un cadre vide', await valider(p), VIDE); await neuf(p);
  await contact(p, [[.4, .5]]); await contact(p, [[.6, .5]]); egal('K deux points : de même', await valider(p), VIDE); await neuf(p);
  await contact(p, [[.45, .5], [.48, .5]]); egal('K signature courte, un trait : acceptée', [await valider(p), (await signature(p)).slice(0, 14)], ['accepté', 'data:image/png']);
  /* signature gardée rouverte : « Valider » la garde ; un point de plus aussi ; « Effacer » puis un point : refusé */
  const avant = await signature(p); await cadre(p); await C.pause(p, 700); egal('K signature gardée rouverte, « Valider » : acceptée, la même', [await valider(p), await signature(p) === avant], ['accepté', true]);
  await cadre(p); await C.pause(p, 700); await contact(p, [[.8, .8]]); egal('K … un point ajouté : acceptée', await valider(p), 'accepté');
  await neuf(p); await contact(p, [[.5, .5]]); egal('K … effacée, puis un point : refusée', await valider(p), VIDE); if (!await p.locator(CADRE).count()) await neuf(p); await contact(p, [[.2, .5], [.8, .4]], 'pen'); egal('K … puis un trait au stylet : acceptée', await valider(p), 'accepté');
  await neuf(p); const c = await p.locator(CADRE).boundingBox();
  await p.mouse.move(c.x + c.width * .3, c.y + c.height * .5); await p.mouse.down(); await p.mouse.move(c.x + c.width * .5, c.y + c.height * .4, {steps: 4}); await p.mouse.up(); egal('K vrai trait à la souris : accepté', await valider(p), 'accepté');
}

/* ---------- M : photos de façade choisies dans deux affichages ---------- */
/* le traitement de la photo suivante attend window.__lacher */
const tenirPhoto = p => p.evaluate(() => { const P = HTMLCanvasElement.prototype, t = P.toBlob; let ok; const s = new Promise(r => { ok = r; }); window.__lacher = ok; P.toBlob = function(){ P.toBlob = t; const a = arguments; s.then(() => t.apply(this, a)); }; });
const couleur = async (p, v) => p.evaluate(async v => { await window.__VT.flushSaves(); const f = (await window.__VT.DB.get('visites', v)).facade, x = f && await window.__VT.DB.get('photos', f.pid); if (!x) return f ? 'sans photo' : 'aucune'; const i = await createImageBitmap(new Blob([x.data], {type: x.type})), c = document.createElement('canvas'); c.width = c.height = 9; const g = c.getContext('2d'); g.drawImage(i, 0, 0, i.width, i.height, 0, 0, 9, 9); const d = g.getImageData(0, 0, 1, 1).data; return d[0] > d[2] ? 'rouge' : 'bleue'; }, v || 'v0');
const dits = async p => (await messages(p)).filter(x => !/^Relu : /.test(x));   /* au retour, l'écran relu le dit d'abord */
async function m(A){
  const p = A.p, q = await (async () => { await semer(p, {nb: 2}); await semer(p, {nb: 0, id: 'e2'}); await aller(p, V(0)); return second(A, V(0), '#facade-box .btnrow'); })();
  const ici = async apres => {   /* rouge choisie ici, retenue ; bleue choisie là-bas ensuite, posée ; puis la rouge finit */
    await tenirPhoto(p); await choisir(p, FACADE, '#c22'); await C.pause(p, 300); if (apres) await apres();
    await passer(p, q); await choisir(q, FACADE, '#22c'); const b = await dit(q, /^Photo de la façade enregistrée/); await passer(q, p); await p.evaluate(() => window.__lacher()); await attend(p, () => window.__msg.length > 0); await C.pause(p, 700); return b; };
  egal('M la bleue, choisie en dernier dans l\'autre affichage, est posée', await ici(), true);
  egal('M la rouge, plus ancienne, finie après : la bleue reste, l\'écran le dit, aucune photo orpheline', [await couleur(p), await dits(p), await orphelines(p), await facade(p)], ['bleue', ['Photo non enregistrée : ' + PERDU], [0, 0], ['photo'].concat(CHANGER)]);
  A.erreurs.length = 0;   /* l'échec est noté dans la console, comme avant */
  /* la même, l'étude quittée ici entre-temps */
  await toucher(p, '[data-act="facade-del"]'); await toucher(p, '#modal-root .danger-solid'); await passer(p, q); await attend(q, () => !document.querySelector('#facade-box .ph'), null, 3000); await passer(q, p);
  await ici(() => aller(p, '#/e/e2')); egal('M … de même, étude quittée ici', [await couleur(p), await dits(p), await orphelines(p)], ['bleue', ['Photo non enregistrée : ' + PERDU], [0, 0]]); A.erreurs.length = 0;
  /* l'ordre inverse : la dernière choisie finit la dernière, et remplace */
  await aller(p, V(1)); await passer(p, q); await aller(q, V(1)); await choisir(q, FACADE, '#22c'); await dit(q, /^Photo de la façade enregistrée/); await passer(q, p); await attend(p, () => !!document.querySelector('#facade-box .ph img'), null, 3000);
  const remplacer = async coul => { await oublier(p); await p.click('[data-act="facade-rempl"]'); await p.waitForSelector('#modal-root [data-v="gal"]'); await C.pause(p, 600); await choisir(p, '#modal-root [data-v="gal"]', coul); await dit(p, /^Photo de la façade enregistrée/); await C.pause(p, 400); };
  await remplacer('#c22');
  egal('M témoin, la dernière choisie finit la dernière : elle remplace', [await couleur(p, 'v1'), await dits(p), await orphelines(p)], ['rouge', ['Photo de la façade enregistrée'], [0, 0]]);
  await p.evaluate(async () => { const T = window.__VT, v = T.S.visites.find(x => x.id === 'v1'); v.facade.createdAt = '2099-01-01T00:00:00.000Z'; v.updatedAt = new Date().toISOString(); await T.DB.put('visites', v); }); await remplacer('#22c');
  egal('M témoin, façade en place datée de plus tard (horloge de l\'appareil reculée) : remplacée', [await couleur(p, 'v1'), await dits(p), await orphelines(p)], ['bleue', ['Photo de la façade enregistrée'], [0, 0]]);
}

/* ---------- N : date de visite écrite par l'application (m266) ---------- */
/* jour de la page, à partir de 10 h, pour Date seulement (comme sorties.js) */
const jour = (p, j) => p.evaluate(iso => { const D = window.__D0 || (window.__D0 = window.Date), d = new D(iso).getTime() - D.now(), F = function(...a){ return a.length ? new D(...a) : new D(D.now() + d); };
  F.prototype = D.prototype; F.now = () => D.now() + d; F.parse = D.parse; F.UTC = D.UTC; window.Date = F; }, '2026-12-' + j + 'T10:00:00');
const action = (p, a, d) => p.evaluate(async ([a, d]) => { const e = document.createElement('i'); Object.assign(e.dataset, d); await window.__VT.ACTIONS[a](e); await window.__VT.flushSaves(); }, [a, d || {}]);
/* croquis fictif, chaque dessin enregistré : une descente sur le réseau EU donne une anomalie, un WC aucune ; rend la date du cartouche */
async function croquis(p, types){
  await C.ouvrirCroquis(p, await p.evaluate(() => window.__VT.planDe(window.__VT.S.route.vid)) ? {dejaCommence: true} : {fond: false});
  await p.evaluate(() => { const t = document.querySelector('.vc .vc-toast'); if (t.suivi) return; t.suivi = true; new MutationObserver(() => { if (/visit/i.test(t.textContent)) window.__msg.push(t.textContent); }).observe(t, {childList: true, characterData: true, subtree: true}); });
  for (const t of types){ const I = C.index([C.P('d', t, 0, 0), C.J('j', 0, 5)]); await C.injecter(p, {el: [I.d, I.j, C.L('t', 'tr', ['d', 'j'], I), C.L('k', 'col', [[-6, 5], 'j', [6, 5]], I)]});
    await p.evaluate(() => { const ed = window.__vcEd; ed.etat.doc.rev = (ed.etat.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 400); }
  const d = (await C.docCroquis(p)).date; await C.fermerCroquis(p); return d;
}
/* gestes sur le dossier i, ouvert ; « 10 », « 14 » : le jour où l'on est ; rend le statut et la date enregistrés, puis les messages du dernier geste */
async function gestes(p, i, l){
  await aller(p, V(i));
  for (const g of l){
    const [q, x] = g.split(' '); if (/^\d+$/.test(q)){ await jour(p, q); continue; } await oublier(p);
    if (q === 'date') await p.fill('[data-vf="dateVisite"]', x ? '2026-12-' + x : ''); else if (q === 'aujourd\'hui') await action(p, 'date-today');
    else if (q === 'note') await p.fill('[data-vf="' + x + '"]', 'Note fictive'); else if (q === 'aucune') await p.check('[data-vf="aucuneAnomalie"]');
    else if (q === 'façade'){ await choisir(p, FACADE); await dit(p, /^Photo de la façade enregistrée/); }
    else if (q === 'absence') await action(p, 'c-absence'); else if (q === 'retirer') await action(p, 'c-absence-undo'); else if (q === 'motif') await action(p, 'c-motif', {v: x}); else if (q === 'constat') await action(p, 'c-set', {k: 'reseau', v: 'departemental'});
    else if (q === 'rencontre') await action(p, 'ct-rencontre', {v: x}); else if (q === 'contact'){ await aller(p, V(i) + '/contact'); await p.fill('[data-ctf="' + x + '"]', CONTACT[x]); await aller(p, V(i)); }
    else if (q === 'croquis') await croquis(p, g.split(' ').slice(1));
    else if (q === 'anomalie' || q === 'commencer' || q === 'valider'){
      if (q === 'valider') await p.click('a.anom'); else { await p.click('[data-act="new-anom"][data-net="EU"]'); await p.waitForSelector('#modal-root #m-list'); await p.click('#modal-root button:has-text("Saisie libre")'); await p.waitForFunction(() => !document.querySelector('#modal-root .modal-back')); await p.fill('[data-af="observation"]', 'Anomalie fictive'); }
      if (q === 'commencer') await aller(p, V(i)); else { await p.click('[data-act="validate-anom"]'); await p.waitForSelector('[data-act="new-anom"]'); }
    }
    else await action(p, 'statut', {v: q});
    await C.pause(p, 60);
  }
  const x = await enBase(p, 'visites', 'v' + i); return [x.statut + ' ' + (x.dateVisite || 'sans date')].concat(await messages(p));
}
const CONTACT = {tel: '06 39 98 00 01', rNom: 'Nom Fictif'};
const GARDEE = 'Date de visite gardée : 10 décembre 2026', PASSE = 'ossier passé en « Visitée »', DU10 = 'visitee 2026-12-10', DU14 = 'visitee 2026-12-14', ERREUR = ['10', 'visitee', 'a_visiter', '14'];
/* [ce qui est essayé, gestes, résultat attendu, dossier de départ] */
const DATES = [
  ['« Visitée » par erreur, puis « Absent »', ['10', 'visitee', 'absent', '14', 'visitee'], [DU14]], ['… puis « À revoir »', ['10', 'visitee', 'a_revoir', '14', 'visitee'], [DU14]],
  ['… puis une absence notée et un téléphone corrigé, qui ne sont pas des notes de visite', ['10', 'visitee', 'a_visiter', 'absence', 'contact tel', '14', 'visitee'], [DU14]],
  ['première anomalie validée le 14', ERREUR.concat('anomalie'), [DU14, 'Anomalie validée, d' + PASSE]], ['… après « Absent »', ['10', 'visitee', 'absent', '14', 'anomalie'], [DU14, 'Anomalie validée, d' + PASSE]],
  ['premier croquis le 14', ERREUR.concat('croquis descente'), [DU14, 'D' + PASSE]], ['… déjà enregistré quand sa première anomalie vient', ERREUR.concat('croquis wc descente'), [DU14, 'D' + PASSE]],
  ['témoins : dossier sans date, « Visitée »', ['14', 'visitee'], [DU14]], ['… anomalie validée', ['14', 'anomalie'], [DU14, 'Anomalie validée, d' + PASSE]], ['… croquis', ['14', 'croquis descente'], [DU14, 'D' + PASSE]], ['… « Absent » la première fois', ['10', 'absent', '14', 'visitee'], [DU14]],
  ['date effacée, dossier resté « Visitée »', ['10', 'visitee', '14', 'date', 'visitee'], [DU14]], ['deux fois le même jour', ['10', 'visitee', 'a_visiter', 'visitee'], [DU10]],
  /* la date reste, et c'est dit */
  ['date choisie à la main', ['10', 'date 08', '14', 'visitee'], ['visitee 2026-12-08', 'Date de visite gardée : 8 décembre 2026']], ['… après une date de l\'application', ['10', 'visitee', 'date 09', 'a_visiter', '14', 'visitee'], ['visitee 2026-12-09', 'Date de visite gardée : 9 décembre 2026']],
  ['… la même, choisie à la main', ['10', 'visitee', 'date 09', 'date 10', 'a_visiter', '14', 'visitee'], [DU10, GARDEE]], ['« Aujourd\'hui » touché le 10', ['10', 'visitee', 'aujourd\'hui', 'a_visiter', '14', 'visitee'], [DU10, GARDEE]],
  ['vraie visite du 10, une anomalie', ['10', 'anomalie', '14', 'a_visiter', 'visitee'], [DU10, GARDEE]], ['… une autre anomalie validée le 14', ['10', 'anomalie', '14', 'absent', 'anomalie'], [DU10, 'Anomalie validée, d' + PASSE + '. ' + GARDEE]],
  ['… anomalie commencée le 10, validée le 14', ['10', 'visitee', 'commencer', 'a_visiter', '14', 'valider'], [DU10, 'Anomalie validée, d' + PASSE + '. ' + GARDEE]],
  ...[['« Aucune anomalie »', 'aucune'], ['notes internes', 'note observations'], ['observation EP', 'note obsEP'], ['photo de la façade', 'façade'], ['croquis sans anomalie', 'croquis wc'], ['constat commencé', 'constat'],
    ['personne rencontrée, le propriétaire', 'rencontre proprietaire'], ['personne rencontrée, une autre, nommée', ['rencontre autre', 'contact rNom']]].map(([n, g]) => ['visite du 10 : ' + n, ['10', 'visitee'].concat(g, '14', 'a_visiter', 'visitee'), [DU10, GARDEE]]),
  ['personne rencontrée le 10, une anomalie validée le 14', ['10', 'visitee', 'rencontre proprietaire', '14', 'absent', 'anomalie'], [DU10, 'Anomalie validée, d' + PASSE + '. ' + GARDEE]],
  ['« Aucune anomalie » le 10, une anomalie validée le 14', ['10', 'visitee', 'aucune', '14', 'a_visiter', 'anomalie'], [DU10, 'Anomalie validée, d' + PASSE + '. ' + GARDEE]], ['… une anomalie du croquis le 14', ['10', 'visitee', 'aucune', '14', 'a_visiter', 'croquis descente'], [DU10, 'D' + PASSE + '. ' + GARDEE]],
  ['croquis commencé le 10, première anomalie le 14', ['10', 'visitee', 'croquis wc', '14', 'absent', 'croquis descente'], [DU10, 'D' + PASSE + '. ' + GARDEE]],
  ['dossier d\'une version d\'avant, sans marque', ['14', 'visitee'], [DU10, GARDEE], {dateVisite: '2026-12-10'}], ['… anomalie validée', ['14', 'anomalie'], [DU10, 'Anomalie validée, d' + PASSE + '. ' + GARDEE], {statut: 'absent', dateVisite: '2026-12-10'}],
  ['date changée dans la version d\'avant, qui ne connaît pas la marque', ['14', 'visitee'], [DU10, GARDEE], {dateVisite: '2026-12-10', dateAuto: '2026-12-08'}],
  /* motif ôté au constat : « Visitée » revient (m263), et sa date suit la même règle ; posé et ôté le même jour, rien ne bouge */
  ['« Visitée » par erreur, motif « Absence » au constat, ôté le 14', ['10', 'visitee', 'motif absent', '14', 'motif absent'], [DU14]], ['… « Refus » choisi au dossier', ['10', 'visitee', 'refus', '14', 'motif refus'], [DU14]],
  ['… motif changé le 14, puis ôté', ['10', 'visitee', 'motif absent', '14', 'motif refus', 'motif refus'], [DU14]], ['motif posé et ôté le 10', ['10', 'visitee', 'motif absent', 'motif absent'], [DU10]],
  ['motif posé et ôté le 14', ['10', 'visitee', '14', 'motif absent', 'motif absent'], [DU10, GARDEE]], ['… « Hors zone » choisi au dossier le 14', ['10', 'visitee', '14', 'hors_zone', 'motif hors_zone'], [DU10, GARDEE]], ['… la marque reste aussi', ['10', 'visitee', '14', 'motif absent', 'motif absent', 'a_visiter', '16', 'visitee'], ['visitee 2026-12-16']],
  ['… dossier « Visitée » dont la date est effacée : elle reste vide', ['10', 'visitee', 'date', '14', 'motif absent', 'motif absent'], ['visitee sans date']], ['… motif du 10, ôté le 14 : elle reçoit le jour même', ['10', 'visitee', 'date', 'motif absent', '14', 'motif absent'], [DU14]],
  ['motif ôté le 14, une observation du 10', ['10', 'visitee', 'note observations', 'motif absent', '14', 'motif absent'], [DU10, GARDEE]], ['… date choisie à la main', ['10', 'date 09', 'visitee', 'motif absent', '14', 'motif absent'], ['visitee 2026-12-09', 'Date de visite gardée : 9 décembre 2026']],
  ['… dossier d\'une version d\'avant, sans marque', ['14', 'motif absent'], [DU10, GARDEE], {statut: 'absent', statutAvantMotif: 'visitee', dateVisite: '2026-12-10'}], ['« Retirer la dernière » le 14, dossier d\'une version d\'avant', ['14', 'retirer'], [DU10, GARDEE], {statut: 'absent', statutAvantMotif: 'visitee', dateVisite: '2026-12-10', absences: ['2026-12-05']}],
  ['« À revoir », motif ôté le 14 : la date reste, rien n\'est dit', ['10', 'visitee', 'a_revoir', 'motif absent', '14', 'motif absent'], ['a_revoir 2026-12-10']],
  /* le statut ne change pas : rien n'est dit */
  ['« Visitée » touchée de nouveau le 14', ['10', 'visitee', '14', 'visitee'], [DU10]], ['anomalie validée le 14, dossier déjà « Visitée »', ['10', 'visitee', '14', 'anomalie'], [DU10, 'Anomalie validée']], ['« À visiter », « Absent » : la date reste à l\'écran, rien n\'est dit', ['10', 'visitee', '14', 'a_visiter', 'absent'], ['absent 2026-12-10']],
];
/* date de visite lue sur le dossier, puis imprimée au constat, sur la fiche et sur le plan */
const datesLues = async (p, i) => { const l = [await p.evaluate(() => document.querySelector('#date-fr').textContent)];
  for (const o of [{}, {fiche: {constat: false, photos: false}}, {plan: true}]){ const t = (await C.relevePdf(p, Object.assign({i}, o))).filter(x => x[0] === 't').map(x => x[4]), k = t.findIndex(x => /^Visite (du|de la propriété)/.test(x)); l.push((t.slice(k, k + 2).join(' ').match(/\d\d\/\d\d\/\d{4}/) || ['aucune'])[0]); }
  return l; };
/* octets du PDF du constat, sans sa date de création ni son identifiant */
const octetsPdf = p => p.evaluate(async () => new TextDecoder('latin1').decode(await (await window.__VT.constatPdfBlob(window.__VT.S.visites[0])).arrayBuffer()).replace(/\/CreationDate \([^)]*\)|\/ID \[[^\]]*\]/g, ''));
const SIGNATURE = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
async function n(A){
  const p = A.p, v = {}; DATES.forEach((x, i) => { v[i + 4] = x[3] || {}; }); await semer(p, {nb: DATES.length + 4, v}); await aller(p, V(0));
  /* par l'écran : « Visitée » touché par erreur le 10, remis « À visiter » ; vraie visite le 14, croquis et constat compris */
  const statut = async s => { await p.locator('[data-act="statut"][data-v="' + s + '"]').tap(); await C.pause(p, 600); };
  await jour(p, 10); await statut('visitee'); await statut('a_visiter'); await jour(p, 14); await oublier(p); await statut('visitee');
  egal('N « Visitée » par erreur le 10, « À visiter », vraie visite le 14 : rien à dire', await messages(p), []);
  egal('N … la liste', await p.evaluate(() => { const r = document.querySelector('#vlist .vrow[data-vid="v0"]'); return [/Visitée/.test(r.textContent), /10|décembre/.test(r.textContent)]; }), [true, false]);
  await croquis(p, ['wc']); egal('N … date à l\'écran, au constat, à la fiche et au plan', await datesLues(p, 0), ['lundi 14 décembre 2026', '14/12/2026', '14/12/2026', '14/12/2026']);
  await jour(p, 16); await statut('a_visiter'); await oublier(p); await statut('visitee');
  egal('N « Visitée » rendue le 16 à un dossier qui a un croquis : la date reste, et l\'écran le dit', [await p.evaluate(() => { const t = document.querySelector('#toast.show'); return t && t.textContent; }), await datesLues(p, 0)], ['Date de visite gardée : 14 décembre 2026', ['lundi 14 décembre 2026', '14/12/2026', '14/12/2026', '14/12/2026']]);
  /* dossier inchangé : rien n'est écrit */
  const ecrit = () => p.evaluate(async () => { const T = window.__VT; await T.flushSaves(); return JSON.stringify([await T.DB.get('visites', 'v0'), (await T.DB.get('etudes', 'e1')).updatedAt]); });
  let avant = await ecrit(); await C.pause(p, 20); await statut('visitee'); egal('N même statut touché de nouveau : rien n\'est écrit', await ecrit() === avant, true);
  /* vraie visite du 10, personne rencontrée notée ; statut voisin touché par erreur le 14, puis « Visitée » */
  const voisin = async (i, s, noter) => { await jour(p, 10); await aller(p, V(i)); await statut('visitee'); await aller(p, V(i) + '/contact'); await noter(); await aller(p, V(i)); await jour(p, 14); await statut(s); await oublier(p); await statut('visitee'); return [await messages(p), await datesLues(p, i)]; };
  const rencontre = async x => { await p.locator('[data-act="ct-rencontre"][data-v="' + x + '"]').tap(); await C.pause(p, 300); }, LUES10 = ['jeudi 10 décembre 2026', '10/12/2026', '10/12/2026', 'aucune'];
  egal('N vraie visite du 10, propriétaire rencontré ; « Absent » par erreur le 14, puis « Visitée » : la date reste, et l\'écran le dit', await voisin(1, 'absent', () => rencontre('proprietaire')), [[GARDEE], LUES10]);
  egal('N … une autre personne, nommée ; « À revoir » par erreur', await voisin(2, 'a_revoir', async () => { await rencontre('autre'); await p.fill('[data-ctf="rNom"]', 'Nom Fictif'); await p.fill('[data-ctf="rQualite"]', 'Locataire'); }), [[GARDEE], LUES10]);
  /* « Visitée » par erreur et motif « Absence » au constat le 10 ; motif ôté au constat le 14 */
  const motif = async () => { await aller(p, V(3) + '/constat'); await p.locator('[data-act="c-motif"][data-v="absent"]').tap(); await C.pause(p, 600); };
  await jour(p, 10); await aller(p, V(3)); await statut('visitee'); await motif(); await jour(p, 14); await oublier(p); await motif();
  const auConstat = await p.evaluate(() => [...document.querySelectorAll('.field')].find(x => /^Visite du/.test(x.textContent)).querySelector('.ro').textContent); await aller(p, V(3)); egal('N motif « Absence » du 10, ôté au constat le 14 : date au constat, puis au dossier et aux fiches', [auConstat, await messages(p), await datesLues(p, 3)], ['14/12/2026', [], ['lundi 14 décembre 2026', '14/12/2026', '14/12/2026', 'aucune']]);
  /* fiche contact, champ par champ : seule la personne rencontrée dit qu'une visite a eu lieu */
  const champs = l => Object.fromEntries(l[0].map(k => [k, 10]).concat(l[1].map(k => [k, 14]))), CHAMPS = [['rencontre', 'rNom', 'rQualite', 'rTel', 'rMail'], ['nom', 'tel', 'tel2', 'mail', 'domicile', 'domVille', 'domIdem']];
  egal('N fiche contact, champ par champ : la personne rencontrée est une note de visite', await p.evaluate(async l => { const T = window.__VT, v = T.S.visites[3], r = {}; for (const k of l){ Object.assign(v, {statut: 'a_visiter', dateVisite: '2026-12-10', dateAuto: '2026-12-10', contact: {[k]: k === 'domIdem' || 'Mot fictif'}}); await T.ACTIONS.statut({dataset: {v: 'visitee'}}); r[k] = +v.dateVisite.slice(8); } return r; }, CHAMPS.flat()), champs(CHAMPS));
  for (let i = 0; i < DATES.length; i++) await cas('N ' + DATES[i][0], async () => egal('N ' + DATES[i][0], await gestes(p, i + 4, DATES[i][1]), DATES[i][2]));
  /* la date du croquis ouvert suit */
  await refaire(p, {nb: 2, v: [{}, {dateVisite: '2026-12-10'}]}); await gestes(p, 0, ERREUR); egal('N cartouche du croquis ouvert : date du jour', await croquis(p, ['descente']), '2026-12-14');
  await gestes(p, 1, ['14']); egal('N … date gardée', await croquis(p, ['descente']), '2026-12-10');
  /* constat signé le 10 : ses octets ne changent pas, la date du dossier non plus */
  await refaire(p, {nb: 1, a: [[0, {photoNonRequise: true}]]}); await gestes(p, 0, ['10', 'visitee']);
  const signe = await p.evaluate(async s => { const T = window.__VT, v = T.S.visites[0], c = v.constat = T.constatEval(v, T.anomsOf(v.id)).c; Object.assign(c.rows.find(r => r.id === 'wc'), {nb: '1', raccord: 'EU_D', methodes: ['visuel']}); Object.assign(c, {reseau: 'departemental', soussigne: 'Nom Fictif', sigTech: s, sigProp: s}); location.hash += '/constat'; await new Promise(f => setTimeout(f, 400)); await T.ACTIONS['c-lock'](); await T.flushSaves(); return !!v.constat.signeLe; }, SIGNATURE);
  await C.pause(p, 300); const o1 = await octetsPdf(p); const r = await gestes(p, 0, ['14', 'a_visiter', 'visitee']); egal('N constat signé le 10 : même PDF à l\'octet, date du dossier gardée', [signe, o1.length > 1e4, await octetsPdf(p) === o1].concat(r), [true, true, true, DU10, GARDEE]);
  /* sauvegarde, restauration ; la marque ne paraît pas aux tableaux de l'export */
  await refaire(p, {nb: 2, v: [{}, {statut: 'visitee', dateVisite: '2026-12-10'}]}); await gestes(p, 0, ERREUR.slice(0, 3)); await aller(p, E); const zip = await exporter(p);
  const vus = await p.evaluate(`(async b => { ${octets} const z = await JSZip.loadAsync(deB64(b)), out = {json: '', tableaux: ''}; for (const n of Object.keys(z.files)) if (/\\.json$/.test(n)) out.json += await z.file(n).async('string');
    else if (/\\.(csv|xlsx)$/.test(n)) out.tableaux += Object.values(XLSX.read(await z.file(n).async('uint8array'), {type: 'array'}).Sheets).map(s => XLSX.utils.sheet_to_csv(s)).join(); return [/"dateAuto":"2026-12-10"/.test(out.json), /dateAuto/i.test(out.tableaux), /10\\/12\\/2026/.test(out.tableaux)]; })(${JSON.stringify(zip)})`);
  egal('N export : la marque dans la sauvegarde, pas dans les tableaux', vus, [true, false, true]);
  await gestes(p, 0, ['14', 'visitee']); await restaurer(p, zip); egal('N sauvegarde du 10 restaurée, « Visitée » le 14', await gestes(p, 0, ['14', 'visitee']), [DU14]);
  /* second affichage : le statut y change le 14, puis la date y est choisie à la main */
  await refaire(p, {nb: 1}); await gestes(p, 0, ERREUR.slice(0, 3)); const q = await second(A, V(0), '#date-fr'); await passer(p, q); egal('N second affichage, « Visitée » le 14', await gestes(q, 0, ['14', 'visitee']), [DU14]);
  const vu = w => w.evaluate(() => [document.querySelector('[data-act="statut"][aria-pressed="true"]').textContent, document.querySelector('#date-fr').textContent]);
  await jour(p, 16); await passer(q, p); await attend(p, () => /14/.test(document.querySelector('#date-fr').textContent), null, 3000); egal('N … relu dans le premier', await vu(p), ['Visitée', 'lundi 14 décembre 2026']); await passer(p, q); await gestes(q, 0, ['date 13', 'date 14', 'a_visiter']); await passer(q, p); await attend(p, () => document.querySelector('[data-act="statut"][data-v="a_visiter"]').getAttribute('aria-pressed') === 'true', null, 3000);
  egal('N … date choisie à la main là-bas : gardée ici le 16', await gestes(p, 0, ['visitee']), [DU14, 'Date de visite gardée : 14 décembre 2026']);
  /* mise à jour de l'étude par le tableau entre les deux */
  const T1 = [['N°', 'Adresse', 'Commune', 'Nom'], ['1', '12 rue Fictive', 'Ville-Exemple', 'Nom Fictif']], T2 = [T1[0], ['1', '12 rue Fictive', 'Ville-Exemple', 'Nom Second']];
  await jour(p, 10); await creer(p, classeur(T1)); const h = await p.evaluate(() => '#/e/' + window.__VT.S.etude.id + '/v/' + window.__VT.S.visites[0].id);
  await aller(p, h); await action(p, 'statut', {v: 'visitee'}); await action(p, 'statut', {v: 'a_visiter'}); await jour(p, 14); const m1 = await mettreAJour(p, classeur(T2)); await aller(p, h); await action(p, 'statut', {v: 'visitee'});
  egal('N tableau mis à jour entre les deux : la date suit', [m1[0].nom, await p.evaluate(async () => { const x = await window.__VT.DB.get('visites', window.__VT.S.visites[0].id); return x.statut + ' ' + x.dateVisite; })], ['Nom Second', DU14]);
}

/* ---------- Trois cas à la fois, chacun dans son navigateur ---------- */
(async () => {
  const file = [['A6', a6], ['A8', a8], ['A9', a9], ['A1', a1], ['N', n], ['J', j], ['M', m], ['K', k], ['A7', a7], ['A4', a4], ['A3', a3], ['A5', a5], ['L', l], ['B', b], ['A2', a2], ['D', d], ['E', e], ['F', f], ['H', h]].filter(x => !CHOIX.length || CHOIX.includes(x[0]));
  await Promise.all([0, 1, 2].map(async () => { while (file.length){ const [cle, fn] = file.shift(), A = await C.ouvrir({fuseau: 'Europe/Paris'}); A.p.setDefaultTimeout(ATT);
    try { await capter(A.p); await cas(cle, () => fn(A)); egal(cle + ', aucune erreur de la page', A.erreurs, []); } finally { await A.fermer(); } } }));
  R.fin();
})();
