// Deux affichages de l'application ouverts sur la même tablette (m244 ; section m244 de .claude/conception-mineurs.md), dans Chromium :
// « l'application » (page p) et « l'onglet » (page q), deux pages du même profil, donc la même base et le même stockage simple. Données
// fictives (« Étude fictive », « 12 rue Fictive », 99000 Ville-Exemple, « Nom Fictif », exemple.org). Un affichage en retard est relu quand
// on y revient, et n'écrit jamais son ancien état. Sans fenêtre visible, bringToFront ne change pas visibilityState (mesuré) : le passage en
// arrière-plan et le retour sont simulés (visibilityState redéfini, puis visibilitychange). La base est relevée par une connexion à part.
// 1 (T1) onglet resté sur le dossier pendant la visite faite dans l'application (note, anomalie, constat signé à l'écran) : relu au retour,
//   message court ; une frappe s'ajoute, rien d'autre ne change en base (constat signé : à l'octet).
// 2 (T1) onglet resté sur l'accueil : accueil relu, sans message ; le dossier rouvert montre la visite, même ouvert juste après une écriture ;
//   pareil pour la frappe.
// 3 onglet sur la liste (40 dossiers) : recherche, filtre et défilement gardés ; le dossier changé suit le filtre ; recherche en cours de
//   frappe : la relecture attend.
// 3b fenêtre « Renommer l'étude » laissée ouverte : la note écrite dans l'application ne la referme pas ; étude renommée des deux côtés :
//   refermée sans rien écrire ; le retour de l'appareil remonte d'un seul écran. 3c : une fenêtre se referme seulement si ce qu'elle montre a
//   changé (menu, en-tête, choix du fond gardés ; croquis commencé, dossier ajouté, signature commencée) ; l'accueil suit le nom de l'étude.
// 4 (T2) croquis laissé ouvert, continué dans l'application : refermé sans rien écrire ; rouvert, il montre le dessin de l'application.
// 5 (T2) constat laissé en saisie, continué dans l'application : relu ; la saisie qui suit s'ajoute ; des blancs laissés dans un champ ne font
//   rien écrire ; liste changée avant que l'écran suive : refusée, message.
// 6 (T3) dossier supprimé dans l'application : l'onglet remonte à la liste ; rien ne revit, ni après une frappe faite avant la relecture.
// 7 (T3) étude supprimée : « Étude introuvable sur cet appareil. », accueil ; rien ne revit ; 7b : fenêtre validée juste après la suppression,
//   sur une tablette lente : pareil, l'adresse reste juste.
// 8 (T4) étude restaurée depuis une sauvegarde : relue ; 8b : un dossier supprimé dans l'onglet, rendu par la restauration, s'y écrit de nouveau ;
//   8c, 8d : pareil pour une étude supprimée, ou un dossier quand une autre étude a été ouverte entre-temps, rouverts depuis l'accueil.
// 9 (T4) étude mise à jour depuis un tableau : relue ; une frappe garde le propriétaire et la source du tableau.
// 10 (T5) écran partagé : six écritures à 400 ms l'une de l'autre, une seule relecture, 950 ms au moins après la dernière ; puis saisie
//   dans l'autre affichage ; constat ouvert des deux côtés : pas de va-et-vient.
// 11 (T5) geste fait à l'instant où l'autre vient d'écrire. Même contenu changé des deux côtés (saisie, bouton, adresse, croquis neuf, anomalie
//   supprimée) : rien n'est écrit, message, affichage relu ; refait, il est gardé. L'autre n'a écrit que la note : fenêtre du dossier validée,
//   objet d'un croquis et son anomalie, suppression, tout est gardé, sans message.
// 12 (T6) un seul affichage : arrière-plan et retour sans relecture (aucun rendu, aucun message, aucune lecture des réserves de l'étude),
//   défilement, fenêtre et croquis ouverts gardés ; lectures d'un parcours type : celles de la v1.7.8 ; une marque par contenu changé, aucune
//   pour la date de l'étude, une seule clé, rien d'autre qu'une identité au hasard et un compteur.
// 13 (T6) stockage simple refusé (a), ou en lecture seule (b) : saisie enregistrée, sans message ni erreur, un seul ou deux affichages.
// 14 (T6) boîte d'envoi : le mail en attente part de l'onglet une seule fois, avec le constat signé dans l'application ; envoi noté au dossier,
//   gardé par la saisie qui suit ; noté aussi quand l'autre affichage écrit au même instant (onglet en arrière-plan, puis application à jour).
// 15 (D12) version plus récente ouverte ailleurs : son message reste le dernier, même en retard et avec une saisie en attente.
// 16 (D3) page gardée en mémoire par le navigateur (pageshow, persisted) : relue, une seule fois avec visibilitychange.
// 17 (D5) photo encore en traitement dans l'onglet passé en arrière-plan : le texte saisi dans l'application est gardé ; une photo annoncée est
//   en base et portée par l'anomalie (avec m242, elle l'est toujours) ; anomalie supprimée ailleurs : ni elle ni sa photo ne revit ; frappe sur
//   l'écran relu, pas encore rafraîchi : à refaire, message.
// 18 (D4, D5) croquis en écran partagé. Changé des deux côtés au même instant (calque du fond, objet, objet suivi de « Retour », suppression) : le
//   second est refusé, croquis refermé, message ; rouvert, il montre ce que l'autre a fait. La note seule écrite ailleurs : il reste ouvert, même
//   tablette tournée, et le dossier est relu à sa fermeture ; supprimé, la note est gardée. 18b : croquis supprimé avec son anomalie, que l'autre
//   touche au même instant : elle reste, sans lien ; croquis changé juste avant l'effacement : il reste, message.
// 19 (D3, D5) autres écrans au même instant : « Retour » ; Réglages (rien ne bouge) ; accueil (la fenêtre ouverte reste) ; export commencé (il va
//   au bout, puis la note se voit, l'étude reste « modifiée depuis », sa date d'export aussi, montrée des deux côtés) ; tableau appliqué (rien
//   n'est écrit).
// 20 (D2) l'autre imité par une connexion à part, sans événement : dossier changé là-bas, saisie refusée ; rien changé ici, sa version reste ;
//   marque arrivée pendant la relecture : relue une fois de plus ; croquis neuf, fond chargé depuis le croquis : l'autre objet ne gêne pas, le
//   même est refusé.
// Relecture de m244 (défauts 1 à 16) :
// 21 (1, 3) dix objets posés au doigt, dossier et constat du même croquis affichés à côté : tous gardés ; les voisins suivent sans rien écrire
//   (anomalie d'un appareil comprise), puis écrivent au premier geste ; croquis refermé pendant une saisie de l'autre ; 21b : constat jamais repris, fosse à arbitrer ; 21c : croquis de position ouvert à côté, puis cinq traits.
// 22 (2, 4) plan PDF et DXF demandés juste après une écriture de l'autre : conclusion du constat et anomalies du dossier, comme sans elle.
// 23 (5) croquis seulement ouvert ou agrandi : ni marque, ni croquis ou fenêtre refermés à côté, « Annuler » gardé.
// 24 (6, 7, 11, 12) envoi parti ou noté (service, partage, « mailto ») à l'instant d'une écriture ou d'une relecture : aucune fenêtre ni aucun
//   croquis refermé, l'envoi est noté une fois, se voit et survit à la saisie suivante des deux affichages ; 24b : mail en attente pris par les
//   deux au même instant : noté une fois.
// 25 réglages du croquis (« Utiliser le croquis de terrain » compris) et du mail : chaque affichage n'écrit que ce qu'il a changé.
// 26 (9, 10, 13, 14, 15) toucher ignoré 600 ms après une fenêtre refermée d'elle-même ; croquis de position, vide ou commencé : il reste ouvert, ou
//   « relu » ; version plus récente : message à chaque refus ; 26b (16) : « Constat mis à jour depuis le croquis » n'est pas recouvert ; 26c : croquis
//   de position essayé puis vidé : le refermer n'efface pas le constat rempli ou signé à côté pendant ce temps.
// 27 objets différents changés au même instant : tous gardés ; 27b (8) : geste d'un croquis refusé en entier, anomalie créée ou retirée comprise ;
//   photo en cours pendant ce temps : gardée.
// 28 lecture de l'arbitrage, 28b provenance de la boîte (« Reprendre du croquis ») : la saisie suivante de l'autre affichage ne les efface pas.
// 29 marque pas encore arrivée (envoi noté par l'autre), frappe et geste du croquis faits pendant la lecture : rien n'est perdu ; 29b : croquis
//   commencé dans un dossier que l'autre vient d'effacer : rien n'est écrit.
// 30 croquis laissé ouvert pendant que l'autre complète une de ses anomalies : fiche, « Contrôles » et fenêtre « Retirer » le montrent ; 30b : écran
//   partagé, saisie en cours dans le croquis ; 30c : « Annuler », « Rétablir » ne ramènent pas une copie plus ancienne ; 30d : supprimée là-bas
//   pendant une saisie ici, elle ne revit pas ; 30e : photo finie croquis ouvert, comptée et annoncée.
// 31 (m257) croquis laissé ouvert, nature d'une règle changée dans les Réglages de l'autre : au retour, « Reprendre le barème des Réglages » est
//   actif et ne dit plus que le croquis le suit ; question restée ouverte : posée de nouveau, juste ; lecture refusée : le barème connu reste.
//   31b : écran partagé, croquis à un barème plus ancien : « Reprendre » donne le barème réglé, pas celui lu quand le croquis s'est ouvert.
// usage : node tests/navigateur/fenetres.js [-v] [--cas=1,3b] [--app=<dossier>]
'use strict';
const C = require('./commun.js');
const R = C.rapport('fenetres');
const ATT = 8000;
const RELU = 'Relu : modifié dans une autre fenêtre.', REFAIRE = 'Modifié dans une autre fenêtre : relu. Refaites votre dernière saisie.';
const NOTE = 'Le chien est dans la cour, sonner au portail', EP = 'Rejet au caniveau', DOSSIER = '[data-act="vc-ouvrir"]';
const SEUL = (process.argv.find(a => /^--cas=/.test(a)) || '').slice(6).split(',').filter(Boolean);
const CLE = 'vede-terrain-affichage';
const RESERVES = ['etudes', 'visites', 'anomalies', 'photos', 'plans', 'fonds'];
const LECTURES = '3/3/3/0/1/0'; // parcours type du cas 12, mesuré sur la v1.7.8 (réserves dans l'ordre ci-dessus)

/* posé avant les scripts de la page : messages (#toast), rendus (#app) et marques reçues de l'autre affichage, avec leur heure */
function releves(){
  window.__toasts = []; window.__rendus = []; window.__marques = [];
  new MutationObserver(l => l.forEach(m => {
    if (!m.addedNodes.length) return;
    if (m.target.id === 'toast') window.__toasts.push(m.target.textContent);
    if (m.target.id === 'app') window.__rendus.push(Date.now());
  })).observe(document, {childList: true, subtree: true});
  window.addEventListener('storage', e => window.__marques.push({t: Date.now(), k: e.key, v: e.newValue}));
}
const adresse = (ids, suite) => '#/e/' + ids.e + (suite === 'etude' ? '' : '/v/' + ids.v + (suite || ''));
const va = (w, h) => w.evaluate(h => { location.hash = h; }, h);
/* étude fictive ouverte dans l'application (p), puis dans l'onglet (q), sur le même dossier. o.dossiers : tableau fictif de n dossiers ;
   o.sur : écran de l'onglet ('etude' ou suite de l'adresse du dossier) ; o.seul : pas d'onglet ; o.avant : script posé avant ceux des pages */
async function deux(A, o){
  const p = A.p; p.setDefaultTimeout(ATT);
  await A.ctx.addInitScript(releves); if (o.avant) await A.ctx.addInitScript(o.avant);
  await p.reload(); await p.waitForSelector('[data-act="etude-new"]'); await C.etudeEtDossier(p);
  const ids = await p.evaluate(() => ({e: window.__VT.S.route.eid, v: window.__VT.S.route.vid}));
  if (o.dossiers){ await tableau(p, o.dossiers); await va(p, adresse(ids)); await p.waitForSelector(DOSSIER); }
  if (o.seul) return {A, p, ids};
  const q = await A.ctx.newPage(); q.setDefaultTimeout(ATT);
  q.on('pageerror', e => A.erreurs.push('onglet, exception : ' + e.message));
  q.on('console', m => { if (m.type() === 'error') A.erreurs.push('onglet, console : ' + m.text()); });
  await q.goto(A.url + 'index.html' + adresse(ids, o.sur)); await q.waitForSelector(o.sur === 'etude' ? '.vrow' : o.sur ? '[data-cf]' : DOSSIER);
  return {A, p, q, ids};
}
async function cas(nom, o, fn){
  if (SEUL.length && SEUL.indexOf(nom) < 0) return;
  let A = null;
  try {
    A = await C.ouvrir({fuseau: 'Europe/Paris'}); await fn(await deux(A, o));
    R.ok(!A.erreurs.length, nom + ' : aucune erreur dans les consoles' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 3).join(' | ').slice(0, 300) : ''));
  } catch (e){ R.ok(false, nom + ' : exception du test : ' + String(e && e.message || e).split('\n')[0]); }
  finally { if (A) await A.fermer(); }
}
/* arrière-plan et retour simulés ; passer : on quitte un affichage pour l'autre */
const cacher = (w, h) => w.evaluate(h => {
  Object.defineProperty(document, 'visibilityState', {configurable: true, get: () => h ? 'hidden' : 'visible'}); Object.defineProperty(document, 'hidden', {configurable: true, get: () => h});
  document.dispatchEvent(new Event('visibilitychange'));
}, h);
async function passer(de, vers){ await cacher(de, true); await C.pause(de, 250); await vers.bringToFront(); await cacher(vers, false); }
/* relevé des six réserves de l'étude ; les octets en texte, pour comparer à l'identique */
const base = w => w.evaluate(async st => {
  const db = await new Promise((ok, non) => { const r = indexedDB.open('vede-terrain'); r.onsuccess = () => ok(r.result); r.onerror = () => non(r.error); });
  try {
    const tx = db.transaction(st, 'readonly'), o = {};
    await Promise.all(st.map(s => new Promise((ok, non) => { const r = tx.objectStore(s).getAll(); r.onsuccess = () => { o[s] = r.result; ok(); }; r.onerror = () => non(r.error); })));
    const octets = v => { const u = new Uint8Array(v); let t = ''; for (let i = 0; i < u.length; i += 8192) t += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return 'octets:' + btoa(t); };
    return JSON.parse(JSON.stringify(o, (k, v) => v instanceof ArrayBuffer ? octets(v) : ArrayBuffer.isView(v) ? octets(v.buffer) : v));
  } finally { db.close(); }
}, RESERVES);
/* même relevé, repris jusqu'à ce que la condition soit vraie (rend le dernier) */
async function quand(w, cond, ms){ const fin = Date.now() + (ms || ATT); for (;;){ const b = await base(w); if (cond(b) || Date.now() > fin) return b; await C.pause(w, 80); } }
const visite1 = (b, ids) => b.visites.find(v => v.id === ids.v) || {};
const pareil = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ecarts = (a, b) => Object.keys(Object.assign({}, a, b)).filter(k => !pareil(a[k], b[k])).sort().join(',');
const comptes = b => [b.etudes.length, b.visites.length, b.anomalies.length, b.photos.length, b.plans.length].join('/');
const messages = w => w.evaluate(() => window.__toasts.slice());
const attend = (w, f, a, ms) => w.waitForFunction(f, a, {timeout: ms || ATT}).then(() => true, () => false);
const message = (w, t) => attend(w, t => window.__toasts.indexOf(t) >= 0, t);
const nb = (l, t) => l.filter(x => x === t).length;
/* ce que montre l'écran du dossier */
const ecran = w => w.evaluate(() => {
  const val = s => { const e = document.querySelector(s); return e ? e.value : null; }, st = document.querySelector('[data-act="statut"][aria-pressed="true"]'), c = document.querySelector('.cst-card .muted');
  return {statut: st ? st.textContent : null, note: val('[data-vf="observations"]'), ep: val('[data-vf="obsEP"]'), anoms: document.querySelectorAll('a.anom').length, constat: c ? c.textContent : null};
});
/* gestes de l'écran */
async function anomalie(w, net, texte){
  await w.click('[data-act="new-anom"][data-net="' + net + '"]'); await w.waitForSelector('#modal-root #m-list'); await w.click('#modal-root button:has-text("Saisie libre")');
  await w.waitForFunction(() => !document.querySelector('#modal-root .modal-back')); await w.fill('[data-af="observation"]', texte); await w.click('[data-act="validate-anom"]'); await w.waitForSelector(DOSSIER);
}
/* cadre de signature, l'avis « Faire signer » passé */
async function cadre(w, qui){
  await w.click('[data-act="c-sign"][data-who="' + qui + '"]');
  for (let k = 0; k < 4 && !(await w.locator('#modal-root canvas.sigpad').count()); k++){
    await w.waitForSelector('#modal-root .modal-back'); const b = w.locator('#modal-root button:has-text("Faire signer")'); if (await b.count()) await b.click(); await C.pause(w, 300);
  }
  await C.pause(w, 500);   /* m256 : le cadre n'écrit rien dans les 450 ms de son ouverture */
}
async function signer(w, ids){
  await va(w, adresse(ids, '/constat'));
  for (const qui of ['tech', 'prop']){
    await cadre(w, qui);
    const r = await w.locator('#modal-root canvas.sigpad').boundingBox();
    await w.mouse.move(r.x + r.width * .2, r.y + r.height * .6); await w.mouse.down(); await w.mouse.move(r.x + r.width * .5, r.y + r.height * .3, {steps: 5}); await w.mouse.move(r.x + r.width * .8, r.y + r.height * .7, {steps: 5}); await w.mouse.up();
    await w.click('#modal-root button:has-text("Valider")'); await w.waitForFunction(() => !document.querySelector('#modal-root .modal-back')); await C.pause(w, 300);
  }
  await w.click('[data-act="c-lock"]'); await w.waitForSelector('[data-act="c-unlock"]');
}
async function visite(w, ids){ await anomalie(w, 'EU', 'Boîte de branchement sous enrobé'); await w.fill('[data-vf="observations"]', NOTE); await signer(w, ids); return quand(w, b => !!(visite1(b, ids).constat || {}).signeLe); }
/* dessin injecté dans le croquis ouvert, compté comme un changement et enregistré, comme après un geste */
async function dessiner(w, el){ await C.injecter(w, {el}); await w.evaluate(() => { const ed = window.__vcEd, d = ed.etat.doc; d.rev = (d.rev || 0) + 1; ed.enregistrer(); }); await C.pause(w, 500); }
const croquisFerme = (w, ms) => attend(w, () => !document.querySelector('#modal-root .vc'), null, ms);
const objets = b => (b.plans[0] ? b.plans[0].el : []).map(e => e.id + ':' + e.t).join(',');
async function recharger(w, sel){ await w.reload(); await w.waitForSelector(sel || DOSSIER); }
/* mise à jour depuis un tableau fictif de n dossiers, par les fonctions de l'écran « Importer un tableau Excel dans cette étude » */
async function tableau(w, n){
  await w.evaluate(async n => {
    const T = window.__VT, X = window.XLSX, L = [['N° dossier', 'Adresse', 'Commune', 'Propriétaire', 'Téléphone']];
    for (let i = 1; i <= n; i++) L.push([String(i), (i === 1 ? 12 : 100 + i) + ' rue Fictive', '99000 Ville-Exemple', 'Nom Fictif ' + i, '06 39 98 00 ' + String(i % 100).padStart(2, '0')]);
    const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, X.utils.aoa_to_sheet(L), 'Feuil1');
    T.startImport('liste-fictive.xlsx', X.write(wb, {bookType: 'xlsx', type: 'array'}), 'update'); await T.applyUpdate();
  }, n);
  await w.waitForFunction(n => window.__VT.S.etude && window.__VT.S.visites.length === n && document.querySelectorAll('.vrow').length === n, n);
}
/* sauvegarde de l'étude affichée (zip de l'export, en base 64), et sa restauration par l'écran (« Remplacer ») */
const sauvegarde = w => w.evaluate(async () => {
  const S0 = window.__VT_SAVE; let b = null; window.__VT_SAVE = async x => { b = x; return true; };
  try { await window.__VT.exportEtude(); } finally { window.__VT_SAVE = S0; }
  const u = new Uint8Array(await b.arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s);
});
async function restaurer(w, zip, absente){
  await w.evaluate(b64 => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); window.__r = window.__VT.restoreZip(new Blob([u], {type: 'application/zip'})); }, zip);
  if (!absente) await w.click('#modal-root button:has-text("Remplacer")'); await w.evaluate(() => window.__r);
}
const menu = async (w, texte) => { await w.click('[data-act="etude-menu"]'); await w.click('#modal-root button:has-text("' + texte + '")'); };
/* geste fait dans un affichage à l'instant où la marque de l'autre arrive ; sans marque (version d'avant), 2,5 s plus tard */
const alInstant = (w, geste) => w.evaluate(g => {
  const f = new Function('return (' + g + ')')(); let fait = false; const go = () => { if (!fait){ fait = true; f(); window.__fait = true; } };
  window.__fait = false; window.addEventListener('storage', go); setTimeout(go, 2500);
}, String(geste));
const faitGeste = w => attend(w, () => window.__fait === true);
/* geste fait au début, ou à la fin, de la prochaine lecture de l'étude dans la base (relecture) */
const pendantLire = (w, quand, geste) => w.evaluate(([quand, g]) => {
  const D = window.__VT.DB, f = D.run0 = D.run0 || D._run, fn = new Function('return (' + g + ')')(); window.__fait = false;
  D._run = function(st, mode){ const la = !window.__fait && mode === 'readonly' && Array.isArray(st) && st.length === 4, r = f.apply(this, arguments); if (!la) return r; window.__fait = true; if (quand === 'debut'){ fn(); return r; } return Promise.resolve(r).then(x => { fn(); return x; }); };
}, [quand, String(geste)]);
/* écriture de l'autre affichage dont la marque n'est pas encore arrivée : faite par une connexion à part (null : effacé) */
const brut = (w, st, k, f) => w.evaluate(async ([st, k, f]) => {
  const db = await new Promise(ok => { const r = indexedDB.open('vede-terrain'); r.onsuccess = () => ok(r.result); }), tx = db.transaction(st, 'readwrite'), o = tx.objectStore(st), r = o.get(k);
  r.onsuccess = () => { const x = new Function('return (' + f + ')')()(r.result); if (x) o.put(x); else o.delete(k); }; await new Promise(ok => { tx.oncomplete = ok; }); db.close();
}, [st, k, String(f)]);
const taper = "t => { const e = document.querySelector('[data-vf=\"' + t[0] + '\"]'); if (!e) return; e.focus(); e.value = t[1]; e.dispatchEvent(new Event('input', {bubbles: true})); }";
const frappe = (w, champ, texte) => w.evaluate(([f, t]) => new Function('return (' + f + ')')()(t), [taper, [champ, texte]]);
/* lectures et écritures de l'application, par réserve */
const compter = w => w.evaluate(() => {
  const D = window.__VT.DB, f = D._run; window.__lus = {}; window.__ecrits = {};
  D._run = function(st, mode){ const o = mode === 'readonly' ? window.__lus : window.__ecrits; [].concat(st).forEach(s => { o[s] = (o[s] || 0) + 1; }); return f.apply(this, arguments); };
});
const lectures = w => w.evaluate(st => st.map(s => window.__lus[s] || 0).join('/'), RESERVES);

(async () => {
  /* gestes de suite en écran partagé : dix WC posés au doigt dans le croquis de w, un toutes les 1,1 s ; rend le nombre de touchers faits croquis ouvert */
  const ouvert = (w, s) => w.evaluate(s => !!document.querySelector('#modal-root ' + s), s || '.vc'), wcs = b => (b.plans[0] ? b.plans[0].el : []).filter(e => e.t === 'wc').length;
  const vider = w => w.evaluate(() => { window.__toasts.length = 0; window.__marques.length = 0; window.__rendus.length = 0; }), marques = w => w.evaluate(() => window.__marques.length);
  const ligne = (w, l) => w.evaluate(l => { const i = Array.from(document.querySelectorAll('[data-cr="nb"]')).find(x => x.getAttribute('aria-label') === 'Nombre ' + l); return i ? i.value : null; }, l);
  const lignes = v => ((v.constat || {}).rows || []).filter(r => r.nb).map(r => r.label + '=' + r.nb).join(', ');
  async function dixWc(w){
    await C.outil(w, {k: 'pt', t: 'wc', pal: 'eu'}); const r = await w.locator('.vc .vc-cv').boundingBox(); let n = 0;
    for (let k = 0; k < 10; k++){ if (await ouvert(w)) n++; await w.touchscreen.tap(r.x + r.width * (.3 + .08 * (k % 5)), r.y + r.height * (k < 5 ? .35 : .65)); await C.pause(w, 1100); }
    return n;
  }
  const changer = (w, l) => w.evaluate(l => { const ed = window.__vcEd, d = ed.etat.doc; d.el = d.el.concat(l); d.rev = (d.rev || 0) + 1; ed.synchroniser(); ed.enregistrer(); }, l);
  const trait = async (w, y) => { const r = await w.locator('#modal-root .ce .ce-cv').boundingBox(), h = r.y + r.height * y; await w.mouse.move(r.x + r.width * .3, h); await w.mouse.down(); await w.mouse.move(r.x + r.width * .5, h, {steps: 6}); await w.mouse.move(r.x + r.width * .6, h, {steps: 4}); await w.mouse.up(); };
  const position = async (w, ids) => { await va(w, adresse(ids, '/constat')); await w.waitForSelector('button[data-act="c-croquis"]'); await C.pause(w, 500); await w.click('button[data-act="c-croquis"]'); await w.waitForSelector('#modal-root .ce .ce-cv'); await C.pause(w, 600); };
  const image = async w => Buffer.from(await w.evaluate(() => { const c = document.createElement('canvas'); c.width = 40; c.height = 30; c.getContext('2d').fillRect(5, 5, 20, 10); return c.toDataURL('image/png').split(',')[1]; }), 'base64');
  const traits = (b, ids) => (((visite1(b, ids).constat || {}).croquisV || {}).items || []).length;
  const onglet3 = async (A, q, ids, suite) => { const w = await A.ctx.newPage(); w.setDefaultTimeout(ATT); w.on('pageerror', e => A.erreurs.push('second onglet, exception : ' + e.message)); await w.goto(A.url + 'index.html' + adresse(ids, suite)); await w.waitForSelector('#app *'); await C.pause(w, 600); return w; };
  /* boîte d'envoi : réglage fictif et mails en attente, écrits dans la réserve « meta » par une connexion à part */
  const meta = (w, l) => w.evaluate(async l => { const db = await new Promise(ok => { const r = indexedDB.open('vede-terrain'); r.onsuccess = () => ok(r.result); }), tx = db.transaction('meta', 'readwrite'); l.forEach(x => { if (x.v.pdf) x.v.pdf = new Uint8Array(x.v.pdf).buffer; tx.objectStore('meta').put(x); }); await new Promise(ok => { tx.oncomplete = ok; }); db.close(); }, l);
  const SERVICE = {k: 'mailConfig', v: {url: 'https://exemple.org/envoi', cle: 'cle-fictive-0001', nom: 'Nom Fictif'}};
  const mail = (id, vid, eid, signeLe) => ({k: 'outbox:' + id, v: {id, vid, eid, numero: '1', a: ['contact@exemple.org'], cc: '', objet: 'Constat fictif', message: 'Bonjour', nom: 'constat-fictif.pdf', pdf: [37, 80, 68, 70], signeLe, etat: 'attente', cree: new Date().toISOString(), essais: 0}});
  const horsLigne = w => w.evaluate(() => { Object.defineProperty(navigator, 'onLine', {configurable: true, get: () => false}); }), partir = w => w.evaluate(async () => { await window.__VT.processOutbox(true); });
  /* réserve « visites » tenue par une autre connexion pendant ms : la relecture commencée attend */
  const tenir = (w, ms) => w.evaluate(async ms => { const db = await new Promise(ok => { const r = indexedDB.open('vede-terrain'); r.onsuccess = () => ok(r.result); }), tx = db.transaction('visites', 'readwrite'), st = tx.objectStore('visites'), fin = Date.now() + ms; (function tour(){ st.count().onsuccess = () => { if (Date.now() < fin) tour(); }; })(); await new Promise(ok => { tx.oncomplete = ok; }); db.close(); }, ms);
  const envois = (b, v) => ((b.visites.find(x => x.id === v) || {}).envois || []).map(e => e.mode).join();

  await cas('1', {}, async ({p, q, ids}) => {
    await passer(q, p); const b0 = await visite(p, ids), v0 = visite1(b0, ids);
    R.ok(v0.statut === 'visitee' && v0.observations === NOTE && b0.anomalies.length === 1 && !!(v0.constat && v0.constat.signeLe), '1 : visite faite dans l\'application (témoin)');
    await C.pause(q, 1300); R.ok(!(await messages(q)).length && (await ecran(q)).note === '', '1 : en arrière-plan, l\'onglet attend le retour');
    await passer(p, q); R.ok(await message(q, RELU), '1 : retour à l\'onglet, message « ' + RELU + ' » ; vu : ' + JSON.stringify(await messages(q)));
    const e = await ecran(q); R.ok(e.statut === 'Visitée' && e.note === NOTE && e.anoms === 1 && /^Signé le /.test(e.constat), '1 : l\'onglet montre la visite faite ; vu : ' + JSON.stringify(e).slice(0, 200));
    await q.fill('[data-vf="obsEP"]', EP); const b1 = await quand(q, b => visite1(b, ids).obsEP === EP), v1 = visite1(b1, ids);
    R.ok(v1.obsEP === EP && ecarts(v0, v1) === 'obsEP,updatedAt' && pareil(b0.anomalies, b1.anomalies) && pareil(v0.constat, v1.constat), '1 : la frappe s\'ajoute, rien d\'autre ne change ; changés : ' + ecarts(v0, v1));
    const m = await messages(q); R.ok(nb(m, RELU) === 1 && !nb(m, REFAIRE), '1 : un seul message ; vu : ' + JSON.stringify(m));
  });

  await cas('2', {}, async ({p, q, ids}) => {
    await va(q, '#/'); await q.waitForSelector('[data-act="etude-new"]'); await passer(q, p); const b0 = await visite(p, ids), v0 = visite1(b0, ids);
    await passer(p, q); R.ok(await attend(q, () => { const e = document.querySelector('.ec-big strong'); return !!e && e.textContent === '1'; }), '2 : accueil relu (1 dossier visité)');
    await C.pause(q, 400); R.ok(!(await messages(q)).length, '2 : aucun message sur l\'accueil ; vu : ' + JSON.stringify(await messages(q)));
    await q.click('a.ecard'); await q.click('.vrow'); await q.waitForSelector(DOSSIER); const e = await ecran(q);
    R.ok(e.statut === 'Visitée' && e.note === NOTE && e.anoms === 1 && /^Signé le /.test(e.constat), '2 : le dossier rouvert montre la visite faite ; vu : ' + JSON.stringify(e).slice(0, 200));
    await q.fill('[data-vf="obsEP"]', EP); const b1 = await quand(q, b => visite1(b, ids).obsEP === EP), v1 = visite1(b1, ids);
    R.ok(v1.obsEP === EP && ecarts(v0, v1) === 'obsEP,updatedAt' && pareil(b0.anomalies, b1.anomalies) && pareil(v0.constat, v1.constat), '2 : la frappe s\'ajoute, rien d\'autre ne change ; changés : ' + ecarts(v0, v1));
    /* les deux visibles, onglet sur l'accueil : dossier ouvert aussitôt après une écriture de l'autre (sa relecture n'a pas encore eu lieu) */
    await va(q, '#/'); await q.waitForSelector('[data-act="etude-new"]'); await C.pause(q, 300); await cacher(p, false); await va(p, adresse(ids)); await p.waitForSelector(DOSSIER); await C.pause(p, 1500); await vider(q); await frappe(p, 'observations', 'Note du matin'); await p.evaluate(() => window.__VT.flushSaves());
    const vu = await q.evaluate(h => new Promise(ok => { const S = window.__VT.S, t0 = Date.now(); location.hash = h; (function f(){ if (S.shownHash === h || Date.now() - t0 > 5000){ const e = document.querySelector('[data-vf="observations"]'); return ok([e ? e.value : null, Date.now() - t0]); } setTimeout(f, 5); })(); }), adresse(ids));
    await C.pause(q, 1800); R.ok(vu[0] === 'Note du matin' && !(await messages(q)).length, '2 : dossier ouvert aussitôt après une écriture de l\'autre : à jour dès le premier affichage, sans message ; vu : ' + JSON.stringify([vu, await messages(q)]));
  });

  await cas('3', {dossiers: 40, sur: 'etude'}, async ({p, q, ids}) => {
    await q.fill('#q', 'rue'); await q.click('[data-act="filter"][data-v="a_visiter"]'); await q.evaluate(() => { document.querySelector('#lp').scrollTop = 700; });
    const vu = () => q.evaluate(() => ({q: document.querySelector('#q').value, f: document.querySelector('.chip[aria-pressed="true"]').dataset.v, n: document.querySelectorAll('.vrow').length, d: document.querySelector('#lp').scrollTop}));
    const a = await vu(); await passer(q, p); await p.click('[data-act="statut"][data-v="visitee"]'); await quand(p, b => visite1(b, ids).statut === 'visitee');
    await passer(p, q); R.ok(await message(q, RELU), '3 : liste de l\'étude relue, avec le message'); const b = await vu();
    R.ok(a.n === 40 && b.q === 'rue' && b.f === 'a_visiter' && b.n === 39 && Math.abs(b.d - a.d) <= 2 && a.d > 600, '3 : recherche, filtre et défilement gardés, le dossier visité quitte le filtre ; avant ' + JSON.stringify(a) + ', après ' + JSON.stringify(b));
    /* écran partagé : recherche tapée pendant que l'autre écrit ; la relecture attend la fin de la frappe, le champ garde son curseur */
    await cacher(p, false); await q.click('#q'); await q.fill('#q', ''); await q.evaluate(() => { window.__rendus.length = 0; }); await p.fill('[data-vf="observations"]', NOTE);
    for (const l of 'rue Fictive'){ await q.keyboard.type(l); await C.pause(q, 250); }
    const c = await q.evaluate(() => [document.activeElement.id, document.querySelector('#q').value, window.__rendus.length]), r = await attend(q, () => window.__rendus.length > 0);
    R.ok(pareil(c, ['q', 'rue Fictive', 0]) && r && (await vu()).q === 'rue Fictive', '3 : recherche tapée pendant que l\'autre écrit : aucune lettre perdue, liste relue ensuite ; vu : ' + JSON.stringify([c, r]));
  });

  await cas('3b', {}, async ({p, q, ids}) => {
    const tape = () => q.evaluate(() => { const e = document.querySelector('#modal-root #m-in'); return e ? e.value : null; }), nom = b => b.etudes[0].nom, renommer = async (w, t) => { await menu(w, 'Renommer l\'étude'); await w.fill('#modal-root #m-in', t); };
    await renommer(q, 'Nom tapé dans l\'onglet'); await passer(q, p); await p.fill('[data-vf="observations"]', NOTE); const b0 = await quand(p, b => visite1(b, ids).observations === NOTE);
    await passer(p, q); const m = await message(q, RELU); await C.pause(q, 700); const t = await tape();
    R.ok(m && t === 'Nom tapé dans l\'onglet' && (await ecran(q)).note === NOTE && pareil(await base(q), b0), '3b : note écrite dans l\'application : la fenêtre « Renommer » de l\'onglet reste, texte gardé ; le dossier dessous est relu, rien n\'est écrit ; texte : ' + t);
    await q.click('#modal-root .m-foot .btn.primary').catch(() => 0); let b = await quand(q, b => nom(b) === 'Nom tapé dans l\'onglet', 3000); R.ok(nom(b) === 'Nom tapé dans l\'onglet' && visite1(b, ids).observations === NOTE, '3b : validée, elle renomme l\'étude, la note reste ; vu : ' + JSON.stringify([nom(b), visite1(b, ids).observations]));
    /* l'étude renommée des deux côtés : la seconde saisie est à refaire */
    await C.pause(q, 700); await vider(q); await renommer(q, 'Autre nom de l\'onglet'); await passer(q, p); await C.pause(p, 1300); await renommer(p, 'Nom de l\'application'); await p.click('#modal-root .m-foot .btn.primary'); b = await quand(p, b => nom(b) === 'Nom de l\'application');
    await passer(p, q); const f = await attend(q, () => !document.querySelector('#modal-root .modal')); R.ok(f && await message(q, REFAIRE), '3b : étude renommée dans l\'application : la fenêtre de l\'onglet se referme, avec le message ; vu : ' + JSON.stringify(await messages(q)));
    await C.pause(q, 700); R.ok(pareil(await base(q), b), '3b : rien n\'est écrit par l\'onglet ; nom : ' + nom(await base(q)));
    await q.goBack(); R.ok(await attend(q, h => location.hash === h, adresse(ids, 'etude')), '3b : le retour de l\'appareil remonte d\'un seul écran, à la liste');
  });

  await cas('3c', {}, async ({p, q, ids}) => {
    /* onglet laissé sur le dossier, une fenêtre ouverte ; note écrite à ce dossier dans l'application : la fenêtre ne la montre pas, elle reste, saisie gardée */
    let n = 0; const M = '#modal-root ', reste = async sel => { await vider(q); await passer(q, p); const t = 'Note ' + (++n); await p.fill('[data-vf="observations"]', t); await quand(p, b => visite1(b, ids).observations === t); await passer(p, q); const m = await message(q, RELU); await C.pause(q, 700); return m && !!(await q.$(M + sel)); };
    const annuler = async () => { if (await q.$(M + '.modal')) await q.click(M + 'button:has-text("Annuler")'); await attend(q, () => !document.querySelector('#modal-root .modal')); await C.pause(q, 400); }, ferme = () => attend(q, () => !document.querySelector('#modal-root .modal'), null, 4000);
    await q.click('[data-act="etude-menu"]'); const r1 = await reste('.sheet-list'); if (!r1) await q.click('[data-act="etude-menu"]');
    await q.click(M + '[data-v="entete"]'); await q.fill(M + '#m-dep', 'Département fictif'); const r2 = await reste('#m-dep') && await q.inputValue(M + '#m-dep') === 'Département fictif'; await annuler();
    await q.click('[data-act="vc-ouvrir"]'); await q.waitForSelector(M + '[data-m="sans"]'); const r3 = await reste('[data-m="sans"]');
    R.ok(r1 && r2 && r3, '3c : note écrite ailleurs : menu de l\'étude, « En-tête des fiches » (saisie gardée) et choix du fond d\'un croquis neuf restent ouverts ; vu : ' + JSON.stringify([r1, r2, r3]));
    /* ce que la fenêtre montre a changé : elle se referme, sans rien faire */
    if (!r3){ await q.click('[data-act="vc-ouvrir"]'); await q.waitForSelector(M + '[data-m="sans"]'); } await vider(q); await passer(q, p); await C.ouvrirCroquis(p, {fond: false}); await dessiner(p, [C.P('W1', 'wc', 8, 8)]); await C.fermerCroquis(p); await passer(p, q);
    const f1 = await ferme(); await C.pause(q, 900); let b = await base(q); R.ok(f1 && objets(b) === 'W1:wc' && !nb(await messages(q), REFAIRE), '3c : croquis commencé dans l\'application : le choix du fond de l\'onglet se referme, ce croquis reste ; vu : ' + JSON.stringify([f1, objets(b), await messages(q)])); await annuler();
    await vider(q); await menu(q, 'Supprimer l\'étude'); await q.waitForSelector(M + 'button.danger-solid'); await passer(q, p); await p.evaluate(async () => { const T = window.__VT, v = JSON.parse(JSON.stringify(T.S.visites[0])); v.id = 'v2-fictif'; v.numero = '2'; v.adresse = '14 rue Fictive'; await T.DB.put('visites', v); }); await passer(p, q);
    const f2 = await ferme(); await C.pause(q, 900); b = await base(q); R.ok(f2 && b.visites.length === 2 && b.etudes.length === 1, '3c : « Supprimer l\'étude ? » disait un dossier, l\'application en a ajouté un : refermée, rien n\'est supprimé ; vu : ' + JSON.stringify([f2, b.visites.length, b.etudes.length])); await annuler();
    /* signature commencée au doigt, fenêtre refermée par la relecture : à refaire, et dit */
    await va(q, adresse(ids, '/constat')); await cadre(q, 'tech'); await C.pause(q, 400); const r = await q.locator(M + 'canvas.sigpad').boundingBox(); await q.mouse.move(r.x + r.width * .2, r.y + r.height * .6); await q.mouse.down(); await q.mouse.move(r.x + r.width * .7, r.y + r.height * .3, {steps: 5}); await q.mouse.up();
    await vider(q); await passer(q, p); await p.fill('[data-vf="observations"]', NOTE); await quand(p, b => visite1(b, ids).observations === NOTE); await passer(p, q); const f3 = await ferme(); R.ok(f3 && await message(q, REFAIRE), '3c : signature commencée, dossier changé dans l\'application : fenêtre refermée, « Refaites… » ; vu : ' + JSON.stringify([f3, await messages(q)]));
    /* accueil : la liste suit, sans message */
    await C.pause(q, 700); await va(q, '#/'); await q.waitForSelector('[data-act="etude-new"]'); await C.pause(q, 400); await vider(q); await passer(q, p); await menu(p, 'Renommer l\'étude'); await p.fill(M + '#m-in', 'Nom de l\'application'); await p.click(M + '.m-foot .btn.primary'); await quand(p, b => b.etudes[0].nom === 'Nom de l\'application'); await passer(p, q);
    const h = await attend(q, t => document.querySelector('#app').textContent.indexOf(t) >= 0, 'Nom de l\'application', 4000); R.ok(h && !(await messages(q)).length, '3c : étude renommée dans l\'application : l\'accueil de l\'onglet montre le nouveau nom, sans message ; vu : ' + JSON.stringify([h, await messages(q)]));
  });
  await cas('4', {}, async ({p, q}) => {
    await C.ouvrirCroquis(q, {fond: false}); await dessiner(q, [C.P('m', 'douche', 5, 5)]); await passer(q, p); await recharger(p);
    await C.ouvrirCroquis(p, {dejaCommence: true}); await dessiner(p, [C.P('a', 'evier', 2, 2), C.P('b', 'boite_eu', 8, 2)]); await C.fermerCroquis(p); const b0 = await base(p);
    R.ok(objets(b0) === 'a:evier,b:boite_eu', '4 : dessin de l\'application en base (témoin) ; vu : ' + objets(b0));
    await passer(p, q); const f = await croquisFerme(q); R.ok(f && await message(q, RELU), '4 : croquis laissé ouvert dans l\'onglet, refermé au retour, avec le message');
    if (!f) await C.fermerCroquis(q); await C.pause(q, 1000); R.ok(pareil(await base(q), b0), '4 : rien n\'est écrit par l\'onglet ; objets : ' + objets(await base(q)));
    await C.ouvrirCroquis(q, {dejaCommence: true}); const l = await q.evaluate(() => window.__vcEd.doc().el.map(e => e.id + ':' + e.t).join(','));
    await C.fermerCroquis(q); R.ok(l === objets(b0) && objets(await base(q)) === l, '4 : rouvert, il montre le dessin de l\'application, gardé en base ; vu : ' + l);
  });

  await cas('5', {}, async ({p, q, ids}) => {
    const sel = n => '[data-cf="' + n + '"]', c = b => visite1(b, ids).constat || {};
    await va(q, adresse(ids, '/constat')); await q.waitForSelector(sel('observations')); await q.fill(sel('soussigne'), 'Nom Fictif'); await quand(q, b => c(b).soussigne === 'Nom Fictif');
    await passer(q, p); await recharger(p); await va(p, adresse(ids, '/constat')); await p.waitForSelector(sel('observations')); await p.fill(sel('observations'), NOTE); await quand(p, b => c(b).observations === NOTE);
    await passer(p, q); R.ok(await message(q, RELU) && await q.inputValue(sel('observations')) === NOTE, '5 : constat en saisie relu, sur le même écran');
    await q.fill(sel('soussigne'), 'Autre Nom'); const b1 = await quand(q, b => c(b).soussigne === 'Autre Nom');
    R.ok(c(b1).observations === NOTE && c(b1).soussigne === 'Autre Nom', '5 : la saisie de l\'onglet s\'ajoute à celle de l\'application ; en base : ' + JSON.stringify([c(b1).observations, c(b1).soussigne]));
    /* champ laissé avec des blancs seuls (m229) : retiré de l'écran par la relecture, il n'écrit rien de lui-même */
    await q.fill(sel('observations'), '   '); await quand(q, b => c(b).observations === '   '); await passer(q, p); await C.pause(p, 700); await vider(p); await p.fill(sel('soussigne'), 'Nom de l\'application'); await quand(p, b => c(b).soussigne === 'Nom de l\'application'); await vider(q); await passer(p, q); const rl = await message(q, RELU); await C.pause(q, 1200);
    const b2 = await base(q); R.ok(rl && c(b2).observations === '   ' && !(await marques(p)), '5 : champ laissé avec des blancs, constat changé ailleurs : la relecture n\'écrit rien ; vu : ' + JSON.stringify([rl, c(b2).observations, await marques(p)]));
    /* liste changée pendant « Constat PDF », le dossier déjà relu mais pas encore réaffiché : refusée, avec le message */
    const racc = b => (c(b).rows.find(r => r.id === 'wc') || {}).raccord || ''; await cacher(p, false); await C.pause(p, 1500); await vider(q);
    await alInstant(q, "() => { document.querySelector('[data-act=\"dl-constat\"]').click(); setTimeout(() => { const s = document.querySelector('select[data-cr=\"raccord\"][data-row=\"wc\"]'); s.value = s.options[1].value; s.dispatchEvent(new Event('change', {bubbles: true})); }, 250); }");
    await p.fill(sel('observations'), NOTE + ' ter'); await faitGeste(q); const rf = await message(q, REFAIRE); await C.pause(q, 900); const b3 = await base(q); R.ok(rf && !racc(b3) && c(b3).observations === NOTE + ' ter', '5 : liste changée sur un écran pas encore réaffiché : refusée, message ; vu : ' + JSON.stringify([rf, racc(b3), c(b3).observations === NOTE + ' ter']));
  });

  await cas('6', {dossiers: 2}, async ({p, q, ids}) => {
    /* le dossier créé à la main se supprime ; ceux du tableau, non : dossier n° 3 ajouté à l'écran */
    const creer = async adr => { await va(p, adresse(ids, 'etude')); await p.click('.lp-search [data-act="v-new"]'); await p.fill('#m-adr', adr); await p.fill('#m-com', '99000 Ville-Exemple'); await p.click('#modal-root button.primary'); await p.waitForSelector('[data-act="v-del"]');
      await anomalie(p, 'EU', 'Boîte de branchement sous enrobé'); await C.pause(p, 400); return p.evaluate(() => window.__VT.S.route.vid); };
    const suppr = async () => { await p.click('[data-act="v-del"]'); await p.click('#modal-root button:has-text("Supprimer")'); await p.waitForFunction(() => !document.querySelector('[data-act="v-del"]')); };
    const ouvert = async (v, n) => { await q.goto('about:blank'); await q.goto(n + 'index.html' + adresse({e: ids.e, v})); await q.waitForSelector('[data-act="v-del"]'); }, url = q.url().split('index.html')[0];
    const v3 = await creer('14 rue Fictive'); await passer(p, q); await ouvert(v3, url); await passer(q, p); await recharger(p); await suppr(); const b0 = await quand(p, b => b.visites.length === 2);
    R.ok(comptes(b0) === '1/2/0/0/0', '6 : dossier et anomalie supprimés dans l\'application (témoin) ; études/dossiers/anomalies/photos/croquis : ' + comptes(b0));
    await passer(p, q); R.ok(await attend(q, h => location.hash === h, adresse(ids, 'etude')), '6 : l\'onglet remonte à la liste de l\'étude'); await frappe(q, 'observations', 'Une frappe'); await C.pause(q, 700);
    R.ok(comptes(await base(q)) === '1/2/0/0/0', '6 : rien ne revit en base ; vu : ' + comptes(await base(q)));
    /* frappe faite avant la relecture : l'onglet, visible, n'a pas encore été prévenu */
    await passer(q, p); const v4 = await creer('16 rue Fictive'); await passer(p, q); await ouvert(v4, url); await passer(q, p); await recharger(p); await suppr(); await quand(p, b => b.visites.length === 2);
    await q.bringToFront(); await q.evaluate(() => { Object.defineProperty(document, 'visibilityState', {configurable: true, get: () => 'visible'}); }); await frappe(q, 'observations', 'Une frappe');
    R.ok(await message(q, REFAIRE) && await attend(q, h => location.hash === h, adresse(ids, 'etude')), '6 : frappe avant la relecture, message « ' + REFAIRE + ' » et retour à la liste ; vu : ' + JSON.stringify(await messages(q)));
    await C.pause(q, 700); R.ok(comptes(await base(q)) === '1/2/0/0/0', '6 : là non plus, rien ne revit ; vu : ' + comptes(await base(q)));
  });

  await cas('7', {}, async ({p, q}) => {
    await anomalie(q, 'EU', 'Boîte de branchement sous enrobé'); await passer(q, p); await recharger(p); await menu(p, 'Supprimer l\'étude'); await p.click('#modal-root button.danger-solid'); await quand(p, b => !b.etudes.length);
    await frappe(q, 'observations', 'Une frappe'); await C.pause(q, 500); await passer(p, q); R.ok(await message(q, 'Étude introuvable sur cet appareil.') && await attend(q, () => !!document.querySelector('[data-act="etude-new"]') && !document.querySelector('a.ecard')), '7 : étude supprimée ailleurs, « Étude introuvable sur cet appareil. » et accueil vide');
    await frappe(q, 'observations', 'Une frappe'); await C.pause(q, 900); const m = await messages(q);
    R.ok(comptes(await base(q)) === '0/0/0/0/0' && m[m.length - 1] === 'Étude introuvable sur cet appareil.', '7 : rien ne revit en base, aucun autre message ; vu : ' + comptes(await base(q)) + ', ' + JSON.stringify(m));
  });

  await cas('7b', {}, async ({p, q}) => {
    /* écran partagé, tablette lente (l'historique répond en 300 ms) : la fenêtre validée quitte encore l'historique quand l'étude est cherchée */
    await q.click('[data-act="v-edit"]'); await q.waitForSelector('#modal-root .m-foot .btn.primary'); await q.evaluate(() => { const b = history.back.bind(history); history.back = () => setTimeout(b, 300); });
    await menu(p, 'Supprimer l\'étude'); await p.click('#modal-root button.danger-solid'); await quand(p, b => !b.etudes.length); await q.evaluate(() => document.querySelector('#modal-root .m-foot .btn.primary').click());
    const vu = await message(q, 'Étude introuvable sur cet appareil.') && await attend(q, () => !!document.querySelector('[data-act="etude-new"]')); await C.pause(q, 1500); const h = await q.evaluate(() => location.hash), m = await messages(q);
    R.ok(vu && (h === '#/' || !h) && nb(m, 'Étude introuvable sur cet appareil.') === 1 && !nb(m, REFAIRE), '7b : fenêtre validée après la suppression de l\'étude : accueil, un seul message, adresse juste ; vu : ' + JSON.stringify([h, m]));
    R.ok(comptes(await base(q)) === '0/0/0/0/0', '7b : rien ne revit en base ; vu : ' + comptes(await base(q)));
  });

  await cas('8', {}, async ({p, q, ids}) => {
    await passer(q, p); await p.fill('[data-vf="observations"]', NOTE); await quand(p, b => visite1(b, ids).observations === NOTE); const zip = await sauvegarde(p);
    await p.fill('[data-vf="observations"]', ''); await quand(p, b => visite1(b, ids).observations === ''); await passer(p, q); await recharger(q); await passer(q, p);
    await restaurer(p, zip); const b0 = await quand(p, b => visite1(b, ids).observations === NOTE);
    await passer(p, q); R.ok(await message(q, RELU) && (await ecran(q)).note === NOTE, '8 : étude restaurée dans l\'application, l\'onglet montre la note de la sauvegarde');
    await q.fill('[data-vf="obsEP"]', EP); const v1 = visite1(await quand(q, b => visite1(b, ids).obsEP === EP), ids); R.ok(v1.obsEP === EP && v1.observations === NOTE, '8 : la frappe garde la note ; en base : ' + JSON.stringify([v1.observations, v1.obsEP]));
    /* 8b : supprimé dans l'onglet, rendu par la restauration */
    await q.click('[data-act="v-del"]'); await q.click('#modal-root button:has-text("Supprimer")'); await quand(q, b => !b.visites.length); await passer(q, p); await restaurer(p, zip); await quand(p, b => b.visites.length === 1);
    await passer(p, q); const la = await attend(q, () => document.querySelectorAll('.vrow').length === 1); if (la){ await q.click('.vrow'); await q.waitForSelector(DOSSIER); await q.fill('[data-vf="obsEP"]', EP); }
    const v2 = visite1(await quand(q, b => visite1(b, ids).obsEP === EP, la ? ATT : 100), ids); R.ok(la && v2.obsEP === EP && v2.observations === NOTE, '8b : dossier supprimé dans l\'onglet puis restauré dans l\'application : il y revient, et sa saisie s\'enregistre ; en base : ' + JSON.stringify([v2.observations, v2.obsEP]));
    R.ok(b0.visites.length === 1, '8 : une seule version du dossier (témoin)');
  });
  /* supprimé dans l'onglet, rendu par la restauration dans l'application, puis rouvert dans l'onglet depuis l'accueil : ses saisies s'enregistrent (m242 ignorait toute écriture d'un dossier supprimé ici) */
  const rendu = async (nom, {p, q, ids}, quoi, supprimer) => {
    await passer(q, p); await p.fill('[data-vf="observations"]', NOTE); await quand(p, b => visite1(b, ids).observations === NOTE); const zip = await sauvegarde(p);
    await passer(p, q); await supprimer(); await passer(q, p); await attend(p, v => !window.__VT.S.visites.some(x => x.id === v), ids.v); await C.pause(p, 600);   /* relu d'abord : « Remplacer » touché pendant la relecture serait à refaire */
    await restaurer(p, zip, nom === '8c'); await quand(p, b => b.visites.some(v => v.id === ids.v));
    await passer(p, q); await va(q, '#/'); await q.waitForSelector('a[href="' + adresse(ids, 'etude') + '"]'); await C.pause(q, 400); await q.click('a[href="' + adresse(ids, 'etude') + '"]'); await q.waitForSelector('.vrow');
    await va(q, adresse(ids)); await q.waitForSelector(DOSSIER); await q.fill('[data-vf="obsEP"]', EP); await quand(q, b => visite1(b, ids).obsEP === EP);
    await q.click('[data-act="new-anom"][data-net="EU"]'); await q.waitForSelector('#modal-root #m-list'); await q.click('#modal-root button:has-text("Saisie libre")'); await q.waitForSelector('textarea[data-af="observation"]');
    await q.fill('textarea[data-af="observation"]', 'Anomalie fictive après la restauration'); const b = await quand(q, b => b.anomalies.some(a => a.visiteId === ids.v && /après la restauration/.test(a.observation)));
    const v = visite1(b, ids), a = b.anomalies.filter(x => x.visiteId === ids.v).map(x => x.observation);
    R.ok(v.obsEP === EP && v.observations === NOTE && a.length === 1, nom + ' : ' + quoi + ' dans l\'onglet, restauré dans l\'application puis rouvert dans l\'onglet : ses saisies s\'enregistrent ; en base : ' + JSON.stringify([v.observations, v.obsEP, a, await messages(q)]));
  };
  await cas('8c', {}, async d => rendu('8c', d, 'étude supprimée', async () => {
    await va(d.q, adresse(d.ids, 'etude')); await d.q.waitForSelector('.vrow'); await menu(d.q, 'Supprimer l\'étude'); await d.q.click('#modal-root button.danger-solid'); await quand(d.q, b => !b.etudes.length); await d.q.waitForSelector('[data-act="etude-new"]');
  }));
  await cas('8d', {}, async d => rendu('8d', d, 'dossier supprimé, autre étude ouverte entre-temps,', async () => {
    await d.q.click('[data-act="v-del"]'); await d.q.click('#modal-root button:has-text("Supprimer")'); await quand(d.q, b => !b.visites.length); await attend(d.q, e => location.hash === '#/e/' + e && window.__VT.S.route.eid === e && !window.__VT.S.route.vid, d.ids.e);
    await va(d.q, '#/'); await d.q.waitForSelector('[data-act="etude-new"]'); await C.etudeEtDossier(d.q); await quand(d.q, b => b.etudes.length === 2);
  }));

  await cas('9', {}, async ({p, q, ids}) => {
    await passer(q, p); await recharger(p); await tableau(p, 2); const b0 = await quand(p, b => b.visites.length === 2 && !!b.etudes[0].source);
    await passer(p, q); R.ok(await message(q, RELU) && await attend(q, () => document.querySelectorAll('.vrow').length === 2), '9 : étude mise à jour depuis un tableau dans l\'application, l\'onglet montre les deux dossiers');
    await q.fill('[data-vf="obsEP"]', EP); const b1 = await quand(q, b => visite1(b, ids).obsEP === EP && b.etudes[0].updatedAt !== b0.etudes[0].updatedAt), v0 = visite1(b0, ids), v1 = visite1(b1, ids);   /* le dossier et la date de l'étude s'écrivent l'un après l'autre */
    R.ok(v1.nom === 'Nom Fictif 1' && ecarts(v0, v1) === 'obsEP,updatedAt' && ecarts(b0.etudes[0], b1.etudes[0]) === 'updatedAt' && b1.etudes[0].source.fileName === 'liste-fictive.xlsx', '9 : la frappe garde le propriétaire et la source du tableau ; changés : ' + ecarts(v0, v1) + ' ; étude : ' + ecarts(b0.etudes[0], b1.etudes[0]));
  });

  await cas('10', {}, async ({p, q, ids}) => {
    let t = ''; await q.evaluate(() => { window.__rendus.length = 0; });
    for (const l of 'Portail'.slice(0, 6)){ t += l; await p.fill('[data-vf="observations"]', t); await C.pause(p, 400); }
    const vu = await attend(q, t => { const e = document.querySelector('[data-vf="observations"]'); return !!e && e.value === t; }, t); await C.pause(q, 1500);
    const s = await q.evaluate(() => ({r: window.__rendus.slice(), m: window.__marques.slice()}));
    R.ok(vu && nb(await messages(q), RELU) === 1, '10 : écran partagé, l\'autre affichage se met à jour, un seul message');
    const ec = s.r.map(r => r - Math.max.apply(null, s.m.filter(m => m.t <= r).map(m => m.t).concat(0)));
    R.ok(s.m.length >= 6 && s.r.length === 1 && ec.every(x => x >= 950), '10 : ' + s.m.length + ' marques reçues, ' + s.r.length + ' rendu, ' + ec.join(' et ') + ' ms après la dernière');
    await q.fill('[data-vf="obsEP"]', EP); const vp = await attend(p, t => { const e = document.querySelector('[data-vf="obsEP"]'); return !!e && e.value === t; }, EP), v = visite1(await quand(q, b => visite1(b, ids).obsEP === EP), ids);
    R.ok(vp && v.observations === t && v.obsEP === EP, '10 : puis saisie dans l\'autre, tout est gardé et vu des deux côtés ; en base : ' + JSON.stringify([v.observations, v.obsEP]));
    /* le constat, qui peut s'écrire en s'ouvrant, ouvert des deux côtés : les marques cessent */
    await va(p, adresse(ids, '/constat')); await va(q, adresse(ids, '/constat')); await p.waitForSelector('[data-cf="observations"]'); await q.waitForSelector('[data-cf="observations"]'); await p.fill('[data-cf="observations"]', NOTE);
    const vc = await attend(q, t => { const e = document.querySelector('[data-cf="observations"]'); return !!e && e.value === t; }, NOTE); await C.pause(q, 1300);
    const zero = w => w.evaluate(() => { window.__rendus.length = 0; window.__marques.length = 0; }), calme = w => w.evaluate(() => window.__rendus.length + window.__marques.length); await zero(p); await zero(q); await C.pause(q, 2500);
    R.ok(vc && !(await calme(p)) && !(await calme(q)), '10 : constat ouvert des deux côtés, relu une fois, puis plus rien (ni rendu ni marque en 2,5 s)');
  });

  await cas('11', {}, async ({p, q, ids}) => {
    /* onglet qui montre la note, relu : l'application l'a écrite juste avant */
    const noter = async t => { await p.fill('[data-vf="observations"]', t); return quand(p, b => visite1(b, ids).observations === t, 1500); };
    const relu = t => attend(q, t => { const e = document.querySelector('[data-vf="observations"]'); return !!e && e.value === t && !document.querySelector('#modal-root .modal'); }, t);
    const suite = async () => { await C.pause(q, 1300); await vider(q); }, valider = "() => document.querySelector('#modal-root .m-foot .btn.primary').click()";
    await alInstant(q, "() => (" + taper + ")(['obsEP', 'Rejet au caniveau'])"); await noter('Note 1'); await faitGeste(q); const m = await message(q, REFAIRE); await C.pause(q, 500); let v = visite1(await base(q), ids);
    R.ok(m && v.observations === 'Note 1' && !v.obsEP, '11 : saisie à l\'instant où l\'autre écrit : rien n\'est écrit, message ; en base : ' + JSON.stringify([v.observations, v.obsEP]) + ', messages : ' + JSON.stringify(await messages(q)));
    R.ok(await relu('Note 1') && (await ecran(q)).ep === '', '11 : l\'affichage est relu'); await q.fill('[data-vf="obsEP"]', EP); v = visite1(await quand(q, b => visite1(b, ids).obsEP === EP), ids);
    R.ok(v.observations === 'Note 1' && v.obsEP === EP, '11 : refaite, la saisie est gardée'); await suite();
    await alInstant(q, "() => document.querySelector('[data-act=\"statut\"][data-v=\"absent\"]').click()"); await noter('Note 2'); await faitGeste(q); const mb = await message(q, REFAIRE); await C.pause(q, 500); v = visite1(await base(q), ids);
    R.ok(mb && v.observations === 'Note 2' && v.statut === 'a_visiter' && await relu('Note 2'), '11 : bouton (statut) au même instant : pareil ; en base : ' + JSON.stringify([v.observations, v.statut])); await suite();
    await alInstant(q, "() => document.querySelector('[data-act=\"new-anom\"]').click()"); await noter('Note 2 bis'); await faitGeste(q); const mo = await message(q, REFAIRE); await noter('Note 2 ter'); const ro = await relu('Note 2 ter'); await C.pause(q, 500);
    R.ok(mo && ro && !nb(await messages(q), RELU), '11 : bouton qui ouvre une fenêtre, au même instant : elle ne s\'ouvre pas ; l\'autre écrit encore : le message « Refaites… » reste ; vu : ' + JSON.stringify(await messages(q))); await suite();
    /* fenêtre du dossier : la note écrite ailleurs n'y est pas, les deux gardées ; l'adresse changée ailleurs, la seconde est à refaire */
    const fiche = async (w, t) => { await w.click('[data-act="v-edit"]'); await w.fill('#modal-root #m-adr', t); };
    await fiche(q, '99 rue Fictive'); await alInstant(q, valider); await noter('Note 3'); await faitGeste(q); v = visite1(await quand(q, b => visite1(b, ids).adresse === '99 rue Fictive', 3000), ids);
    R.ok(v.observations === 'Note 3' && v.adresse === '99 rue Fictive' && await relu('Note 3') && !nb(await messages(q), REFAIRE), '11 : fenêtre du dossier validée à l\'instant où l\'autre écrit la note : les deux gardées ; en base : ' + JSON.stringify([v.observations, v.adresse])); await attend(p, () => /99 rue Fictive/.test(document.querySelector('#app').textContent)); await C.pause(p, 400);
    await fiche(p, '77 rue Fictive'); await fiche(q, '55 rue Fictive'); await suite(); await alInstant(q, valider); await p.click('#modal-root .m-foot .btn.primary'); await faitGeste(q); const mf = await message(q, REFAIRE); await C.pause(q, 900); v = visite1(await base(q), ids);
    R.ok(mf && v.observations === 'Note 3' && v.adresse === '77 rue Fictive' && await relu('Note 3'), '11 : adresse changée dans les deux au même instant : la seconde est à refaire ; en base : ' + JSON.stringify([v.observations, v.adresse]));
    await q.goBack(); R.ok(await attend(q, h => location.hash === h, adresse(ids, 'etude')), '11 : l\'historique reste juste après la fenêtre refermée'); await q.goForward(); await q.waitForSelector(DOSSIER); await suite();
    /* croquis neuf ouvert des deux côtés, un objet dans chacun au même instant : le second refusé en entier ; puis un objet et son anomalie, la note au même instant : gardés */
    const NV = {visitable: 'non', cote: 'avant'}, poser = o => "() => { const ed = window.__vcEd, d = ed.etat.doc; d.el = d.el.concat([" + JSON.stringify(o) + "]); d.rev = (d.rev || 0) + 1; ed.enregistrer(); ed.synchroniser(); }";
    await C.ouvrirCroquis(q, {fond: false}); await C.ouvrirCroquis(p, {fond: false}); await suite(); await alInstant(q, poser(C.P('d', 'descente', 5, 5, NV))); await changer(p, [C.P('m', 'evier', 5, 5)]); await faitGeste(q); const mc = await message(q, REFAIRE) && await croquisFerme(q); await C.pause(q, 900); let b = await base(q);
    R.ok(mc && objets(b) === 'm:evier' && !b.anomalies.length && await relu('Note 3'), '11 : objet dessiné au même instant dans deux croquis neufs : le second croquis refermé, rien n\'en est écrit, anomalie comprise ; en base : ' + comptes(b) + ', ' + objets(b)); await C.fermerCroquis(p);
    await p.click('[data-act="statut"][data-v="visitee"]'); await quand(p, b => visite1(b, ids).statut === 'visitee'); await suite();
    await C.ouvrirCroquis(q, {dejaCommence: true}); await suite(); await alInstant(q, poser(C.P('d', 'descente', 9, 5, NV))); await noter('Note 4'); await faitGeste(q); await quand(q, b => b.anomalies.length === 1, 3000); await C.pause(q, 1500); b = await base(q); const oc = await ouvert(q);
    R.ok(oc && visite1(b, ids).observations === 'Note 4' && objets(b) === 'm:evier,d:descente' && b.anomalies.length === 1 && !nb(await messages(q), REFAIRE), '11 : objet dessiné à l\'instant où l\'autre écrit la note : gardé avec son anomalie, croquis ouvert ; en base : ' + comptes(b) + ', ' + objets(b) + ', ' + JSON.stringify(visite1(b, ids).observations) + ', ouvert : ' + oc);
    if (oc) await C.fermerCroquis(q); R.ok(await relu('Note 4'), '11 : croquis refermé, le dossier montre la note'); await suite();
    /* suppression confirmée : l'anomalie changée ailleurs reste ; la note seule écrite ailleurs, elle est supprimée */
    const LA = 'a.anom:has-text("sous enrobé")', oui = "() => document.querySelector('#modal-root .danger-solid').click()", suppr = async () => { await q.click('[data-act="del-anom"]'); await q.waitForSelector('#modal-root .danger-solid'); await suite(); await alInstant(q, oui); };
    await anomalie(q, 'EU', 'Boîte de branchement sous enrobé'); await q.click(LA); await recharger(p); await p.click(LA); await p.waitForSelector('[data-af="observation"]'); await suppr(); await p.fill('[data-af="observation"]', 'Boîte sous enrobé, cour'); await faitGeste(q); const ms = await message(q, REFAIRE); await C.pause(q, 900); b = await base(q);
    R.ok(ms && b.anomalies.length === 2 && b.anomalies.some(a => a.observation === 'Boîte sous enrobé, cour') && await attend(q, () => !!document.querySelector('[data-act="del-anom"]') && !document.querySelector('#modal-root .modal')), '11 : suppression confirmée à l\'instant où l\'autre change l\'anomalie : rien n\'est supprimé, message ; en base : ' + comptes(b));
    await va(p, adresse(ids)); await p.waitForSelector(DOSSIER); await suppr(); await noter('Note 5'); await faitGeste(q); b = await quand(q, b => b.anomalies.length === 1, 3000); await C.pause(q, 900);
    R.ok(b.anomalies.length === 1 && visite1(b, ids).observations === 'Note 5' && !nb(await messages(q), REFAIRE), '11 : suppression confirmée à l\'instant où l\'autre écrit la note : l\'anomalie est supprimée, la note gardée ; en base : ' + comptes(b));
  });

  await cas('12', {seul: true, dossiers: 40}, async ({p, ids}) => {
    await p.evaluate(() => { document.querySelector('#lp').scrollTop = 500; document.querySelector('#dp').scrollTop = 300; });
    const aller = async quoi => {
      const d = () => p.evaluate(() => [document.querySelector('#lp').scrollTop, document.querySelector('#dp').scrollTop].join('/')); await C.pause(p, 400); await compter(p); await p.evaluate(() => { window.__rendus.length = 0; window.__toasts.length = 0; }); const d0 = await d();
      await cacher(p, true); await C.pause(p, 400); await cacher(p, false); await C.pause(p, 700);
      const r = await p.evaluate(() => window.__rendus.length + ' rendu, ' + window.__toasts.length + ' message'), l = await lectures(p);
      R.ok(r === '0 rendu, 0 message' && l === '0/0/0/0/0/0' && d0 === await d(), '12 : arrière-plan et retour, ' + quoi + ' : ' + r + ', lectures ' + l + ', défilement ' + d0 + ' puis ' + await d());
    };
    await aller('dossier affiché');
    await menu(p, 'Renommer l\'étude'); await p.fill('#modal-root #m-in', 'Autre étude fictive'); await aller('fenêtre ouverte'); R.ok(await p.inputValue('#modal-root #m-in') === 'Autre étude fictive', '12 : la fenêtre et son texte restent');
    await p.click('#modal-root button:has-text("Annuler")'); await p.waitForFunction(() => !document.querySelector('#modal-root .modal')); await C.ouvrirCroquis(p, {fond: false}); await dessiner(p, [C.P('m', 'wc', 5, 5)]);
    await aller('croquis ouvert'); R.ok(await p.evaluate(() => !!document.querySelector('#modal-root .vc') && window.__vcEd.doc().el.length === 1), '12 : le croquis reste ouvert, avec son dessin'); await C.fermerCroquis(p);
    /* parcours type : lectures de la base comme en v1.7.8 ; marques : une par contenu changé (500 ms avant la carte touchée de nouveau : plus vite, ignorée, m250) */
    await va(p, '#/'); await recharger(p, 'a.ecard'); await p.evaluate(() => { window.__poses = []; const f = Storage.prototype.setItem; Storage.prototype.setItem = function(k, v){ window.__poses.push([k, v]); return f.apply(this, arguments); }; }); await compter(p);
    await p.click('a.ecard'); await p.waitForSelector('.vrow'); await va(p, '#/'); await p.waitForSelector('a.ecard'); await C.pause(p, 500); await p.click('a.ecard'); await p.waitForSelector('.vrow'); await va(p, adresse(ids)); await p.waitForSelector(DOSSIER); await p.fill('[data-vf="observations"]', NOTE); await C.pause(p, 600);
    await p.click('[data-act="statut"][data-v="absent"]'); await C.pause(p, 400); await va(p, adresse(ids, '/constat')); await p.waitForSelector('[data-cf]'); await p.fill('[data-cf="observations"]', 'Texte'); await C.pause(p, 600); await va(p, '#/'); await p.waitForSelector('a.ecard'); await C.pause(p, 300);
    await p.evaluate(() => window.__VT.DB.put('meta', {k: 'essai-fictif', v: 1}));   /* hors de l'étude : sans marque */
    const s = await p.evaluate(st => ({l: st.map(x => window.__lus[x] || 0).join('/'), e: st.reduce((n, x) => n + (window.__ecrits[x] || 0), 0), v: window.__ecrits.visites || 0, p: window.__poses, k: Object.keys(localStorage).length}), RESERVES);
    R.ok(s.l === LECTURES, '12 : parcours type, lectures de la base (études/dossiers/anomalies/photos/croquis/fonds) : ' + s.l + ', attendu ' + LECTURES);
    const f = s.p.every((x, i) => /^[\w-]{8,}:\d+$/.test(x[1]) && x[0] === s.p[0][0] && x[1].split(':')[0] === s.p[0][1].split(':')[0]);
    R.ok(s.v > 0 && s.p.length === s.v && s.e > s.v && s.k === 1 && f, '12 : une marque par contenu changé, aucune pour la date de l\'étude (' + s.p.length + ' marques, ' + s.v + ' écritures du dossier, ' + s.e + ' en tout), une seule clé, une identité au hasard et un compteur : ' + JSON.stringify(s.p.slice(-1)[0] || null));
  });

  for (const v of [['13a', 'refusé', () => { Object.defineProperty(window, 'localStorage', {configurable: true, get(){ throw new DOMException('refusé', 'SecurityError'); }}); }],
    ['13b', 'en lecture seule', () => { Storage.prototype.setItem = function(){ throw new DOMException('plein', 'QuotaExceededError'); }; }]])
    await cas(v[0], {avant: v[2]}, async ({p, q, ids}) => {
      await passer(q, p); await p.fill('[data-vf="observations"]', NOTE); await quand(p, b => visite1(b, ids).observations === NOTE); await passer(p, q); await q.fill('[data-vf="obsEP"]', EP); const x = visite1(await quand(q, b => visite1(b, ids).obsEP === EP), ids);
      await C.pause(q, 1300); const m = (await messages(p)).concat(await messages(q)).filter(t => /fenêtre|Erreur|Enregistrement/.test(t));
      R.ok(x.obsEP === EP && !m.length && (await ecran(q)).note === '', v[0] + ' : stockage simple ' + v[1] + ', comme la v1.7.8 : saisie enregistrée, ni relecture ni message ; vu : ' + JSON.stringify([x.obsEP, m]));
    });

  await cas('14', {}, async ({A, p, q, ids}) => {
    const partis = []; await A.ctx.route('https://exemple.org/**', r => { try { partis.push(JSON.parse(r.request().postData())); } catch (e){ partis.push({}); } return r.fulfill({status: 200, contentType: 'application/json', headers: {'Access-Control-Allow-Origin': '*'}, body: '{"ok":true}'}); });
    await passer(q, p); const b0 = await visite(p, ids), v0 = visite1(b0, ids), envoi = (id, le) => mail(id, ids.v, ids.e, le || v0.constat.signeLe); await meta(p, [SERVICE, envoi('m1')]);
    /* étude longue à relire au retour : l'envoi, noté ensuite, reste dans la saisie qui suit */
    await q.evaluate(() => { const D = window.__VT.DB, f = D._run; D._run = async function(st, mode){ const x = await f.apply(this, arguments); if (Array.isArray(st) && mode === 'readonly') await new Promise(ok => setTimeout(ok, 700)); return x; }; });
    await passer(p, q); const v1 = visite1(await quand(q, b => (visite1(b, ids).envois || []).length > 0), ids); await C.pause(q, 600); await passer(q, p); await C.pause(p, 900);
    const reste = await p.evaluate(async () => (await window.__VT.outboxAll()).map(x => x.id + ' ' + x.etat + ' ' + (x.erreur || '')));
    R.ok(partis.length === 1 && partis[0].id === 'm1' && !reste.length, '14 : le mail en attente part une seule fois ; partis : ' + partis.length + ', restent : ' + JSON.stringify(reste));
    const v2 = visite1(await base(p), ids); R.ok((v1.envois || []).length === 1 && ecarts(v0, v2) === 'envois' && pareil(v0.constat, v2.constat), '14 : l\'envoi est noté au dossier, rien d\'autre ne change ; changés : ' + ecarts(v0, v2));
    await passer(p, q); await q.waitForSelector(DOSSIER); await frappe(q, 'obsEP', EP); const vf = visite1(await quand(q, b => visite1(b, ids).obsEP === EP), ids); R.ok(vf.obsEP === EP && (vf.envois || []).length === 1, '14 : la saisie qui suit garde l\'envoi noté'); await passer(q, p); await C.pause(p, 900);
    const marquer = (w, id) => w.evaluate(async ([cle, id]) => { const D = window.__VT.DB, f = D.get; let n = 0; D.get = async function(s){ const x = await f.apply(this, arguments); if (s !== 'meta') localStorage.setItem(cle, id + (++n)); return x; }; try { await window.__VT.processOutbox(true); } finally { D.get = f; } }, [CLE, id]);
    /* second mail, constat signé de nouveau dans l'application, onglet resté en arrière-plan ; l'autre affichage écrit après chaque lecture de la base */
    const c2 = await p.evaluate(async () => { const V = window.__VT, v = V.S.visites[0]; v.constat.signeLe = v.updatedAt = new Date().toISOString(); await V.DB.put('visites', v); return JSON.parse(JSON.stringify(v.constat)); });
    await meta(p, [envoi('m2', c2.signeLe)]); await marquer(q, 'autre-fictif:');
    const v3 = visite1(await base(p), ids); R.ok(partis.length === 2 && (v3.envois || []).length === 2 && (v3.constat || {}).signeLe === c2.signeLe, '14 : constat signé de nouveau, onglet en arrière-plan, l\'autre écrit au même instant : le mail part et l\'envoi est noté ; partis : ' + partis.length + ', notés : ' + (v3.envois || []).length);
    /* troisième mail, envoyé par l'application à jour : l'autre écrit pendant que l'envoi se note */
    await C.pause(p, 1500); await meta(p, [envoi('m3', c2.signeLe)]); await marquer(p, 'autre-fictif-2:'); const v4 = visite1(await base(p), ids);
    R.ok(partis.length === 3 && (v4.envois || []).length === 3, '14 : l\'autre écrit pendant que l\'envoi se note : il est noté ; partis : ' + partis.length + ', notés : ' + (v4.envois || []).length);
  });

  await cas('15', {}, async ({p, q, ids}) => {
    const V = 'Une nouvelle version de l\'application est ouverte ailleurs : rechargez cette page.';
    await passer(q, p); await p.fill('[data-vf="observations"]', NOTE); const b0 = await quand(p, b => visite1(b, ids).observations === NOTE);
    await q.evaluate(() => { Object.defineProperty(document, 'visibilityState', {configurable: true, get: () => 'visible'}); }); await q.bringToFront(); await frappe(q, 'obsEP', EP);
    const x = await p.evaluate(() => new Promise(ok => { const r = indexedDB.open('vede-terrain', 3); r.onsuccess = () => { const d = r.result, t = d.transaction('visites', 'readonly').objectStore('visites').getAll(); t.onsuccess = () => { d.close(); ok(t.result); }; }; r.onerror = () => ok(null); }));
    R.ok(await message(q, V), '15 : version plus récente ouverte ailleurs, son message dans l\'onglet'); await C.pause(q, 1500); await cacher(q, true); await cacher(q, false); await C.pause(q, 1300); const m = await messages(q);
    R.ok(m[m.length - 1] === V && !nb(m, RELU), '15 : ce message reste le dernier, sans relecture ; vu : ' + JSON.stringify(m)); R.ok(!!x && x[0].observations === visite1(b0, ids).observations, '15 : l\'ancien état n\'est pas écrit au passage ; note : ' + JSON.stringify(x && x[0].observations));
  });

  await cas('16', {}, async ({p, q, ids}) => {
    await passer(q, p); await p.fill('[data-vf="observations"]', NOTE); await quand(p, b => visite1(b, ids).observations === NOTE); await C.pause(q, 1300);
    const montrer = quoi => q.evaluate(l => { Object.defineProperty(document, 'visibilityState', {configurable: true, get: () => 'visible'}); l.forEach(x => (x === 'vue' ? document : window).dispatchEvent(x === 'vue' ? new Event('visibilitychange') : new PageTransitionEvent('pageshow', {persisted: x}))); }, quoi);
    await montrer([false]); await C.pause(q, 400); const n = (await messages(q)).length; await montrer([true]);
    R.ok(!n && await message(q, RELU) && (await ecran(q)).note === NOTE, '16 : page gardée en mémoire par le navigateur, relue au retour');
    await passer(q, p); await p.fill('[data-vf="observations"]', 'Autre note'); await quand(p, b => visite1(b, ids).observations === 'Autre note'); await C.pause(q, 1300); await compter(q); await montrer([true, 'vue']); await C.pause(q, 2300);
    const l = await q.evaluate(() => window.__lus.visites); R.ok(l === 1 && (await ecran(q)).note === 'Autre note', '16 : les deux événements du retour (pageshow, visibilitychange), une seule relecture ; vu : ' + l);
  });

  await cas('17', {}, async ({A, p, q, ids}) => {
    await anomalie(q, 'EU', 'Texte de l\'onglet'); await q.click('a.anom'); await q.waitForSelector('[data-act="photo-gal"]');
    /* photo longue à lire : l'image ne se décode qu'au bout de 2,5 s */
    await q.evaluate(() => { const f = HTMLImageElement.prototype.decode; HTMLImageElement.prototype.decode = function(){ const i = this; return new Promise(ok => setTimeout(ok, 2500)).then(() => f.call(i)); }; });
    const png = await image(q);
    await q.setInputFiles('#in-gallery', {name: 'image-fictive.png', mimeType: 'image/png', buffer: png}); await passer(q, p); await recharger(p); await p.click('a.anom'); await p.fill('[data-af="observation"]', 'Texte de l\'application'); await quand(p, b => b.anomalies[0].observation === 'Texte de l\'application');
    await C.pause(q, 2600); await passer(p, q); await C.pause(q, 1500); await q.waitForSelector('[data-af="observation"]'); const b = await base(q), a = b.anomalies[0], m = await messages(q), dites = m.some(t => /^Photo ajoutée$/.test(t));
    R.ok(a.observation === 'Texte de l\'application' && await q.inputValue('[data-af="observation"]') === a.observation, '17 : le texte de l\'application est gardé et montré ; en base : ' + JSON.stringify(a.observation));
    R.ok(dites && (a.photos || []).length === 1 && b.photos.length === 1 && b.photos[0].id === a.photos[0], '17 : la photo aboutit : annoncée, en base, portée par l\'anomalie relue ; annoncée : ' + dites + ', portées : ' + (a.photos || []).length + ', en base : ' + b.photos.length + ' ; messages : ' + JSON.stringify(m));
    R.ok(comptes(b).slice(0, 5) === '1/1/1' && visite1(b, ids).id === ids.v, '17 : un dossier, une anomalie (témoin)');
    /* écran partagé : la photo finie relit l'étude ; frappe d'ici sur l'écran pas encore rafraîchi */
    await cacher(p, false); await C.pause(q, 1500); await vider(q); const lire = "i => i.complete || new Promise(ok => { i.onload = ok; })"; await q.evaluate(g => { const f = new Function('return (' + g + ')')(); HTMLImageElement.prototype.decode = function(){ const i = this; return new Promise(ok => { window.__lacher = ok; }).then(() => f(i)); }; }, lire);
    await q.setInputFiles('#in-gallery', {name: 'image-fictive-3.png', mimeType: 'image/png', buffer: png}); await attend(q, () => !!window.__lacher);
    await q.evaluate(g => { const f = new Function('return (' + g + ')')(); window.__fait = false; window.addEventListener('storage', () => window.__lacher(), {once: true}); (function tour(){ if (window.__VT.S.anoms[0].observation !== 'Texte 3') return setTimeout(tour, 0); f(['observation', 'Frappe tardive']); window.__fait = true; })(); }, taper.replace('data-vf', 'data-af'));
    await p.fill('[data-af="observation"]', 'Texte 3'); await faitGeste(q); const ok3 = await message(q, REFAIRE); await C.pause(q, 1500); const b3 = await base(q), a3 = b3.anomalies[0], e3 = await q.inputValue('[data-af="observation"]'), im = await q.evaluate(() => Array.from(document.querySelectorAll('#ph-grid img')).map(i => i.complete && i.naturalWidth > 0).join());
    R.ok(ok3 && a3.observation === 'Texte 3' && e3 === 'Texte 3' && a3.photos.length === 2 && b3.photos.length === 2 && im === 'true,true', '17 : frappe sur l\'écran relu, pas encore rafraîchi : à refaire, message ; les deux photos gardées et montrées ; vu : ' + JSON.stringify([a3.observation, e3, a3.photos.length, b3.photos.length, im, await messages(q)]));
    A.erreurs.splice(0, A.erreurs.length, ...A.erreurs.filter(e => !/ERR_FILE_NOT_FOUND/.test(e)));   /* vignette de l'écran remplacé pendant qu'elle se chargeait : son adresse est déjà retirée */
    await q.evaluate(g => { const f = new Function('return (' + g + ')')(); HTMLImageElement.prototype.decode = function(){ const i = this; return new Promise(ok => setTimeout(ok, 2500)).then(() => f(i)); }; }, lire);
    /* autre photo : pendant son traitement, l'anomalie est supprimée dans l'application */
    await vider(q); await q.setInputFiles('#in-gallery', {name: 'image-fictive-2.png', mimeType: 'image/png', buffer: png}); await passer(q, p); await p.waitForSelector('[data-act="del-anom"]'); await p.click('[data-act="del-anom"]'); await p.click('#modal-root button:has-text("Supprimer")'); await quand(p, b => !b.anomalies.length);
    await C.pause(q, 2600); await passer(p, q); await C.pause(q, 1500); const b2 = await base(q), m2 = await messages(q);
    R.ok(!b2.anomalies.length && !b2.photos.length && b2.visites.length === 1 && !m2.some(t => /^Photo ajoutée$/.test(t)), '17 : anomalie supprimée dans l\'application pendant le traitement : ni anomalie ni photo ne revit ; vu : ' + JSON.stringify([comptes(b2), m2]));
  });
  await cas('18', {}, async ({p, q, ids}) => {
    /* croquis avec fond, ouvert des deux côtés (écran partagé) */
    const calques = l => l.map(c => c.vis === false ? '-' : '+').join('').slice(0, 3), ouvrir = async w => { await C.ouvrirCroquis(w, {dejaCommence: true}); await C.pause(w, 300); };
    const vide = async () => { await C.pause(q, 1400); await vider(q); }, noter = async t => { await p.fill('[data-vf="observations"]', t); await quand(p, b => visite1(b, ids).observations === t, 1500); };
    const relu = t => attend(q, t => { const e = document.querySelector('[data-vf="observations"]'); return !!e && e.value === t; }, t), suppr = async () => { await q.evaluate(() => window.__vcEd.ouvrirPanneau('reglages')); await C.pause(q, 300); await q.click('[data-a="docSuppr"]'); await q.waitForSelector('.vc-modal [data-r="1"]'); await vide(); await alInstant(q, "() => document.querySelector('.vc-modal [data-r=\"1\"]').click()"); };
    await C.ouvrirCroquis(q); await dessiner(q, [C.P('m', 'evier', 5, 5)]); await C.pause(q, 600); await recharger(p); await ouvrir(p); for (const w of [p, q]){ await w.click('.vc [data-p="calques"]'); await w.waitForSelector('.vc [data-a="calque"]', {state: 'attached'}); }
    await alInstant(q, "() => document.querySelector('.vc [data-a=\"calque\"][data-k=\"1\"]').click()"); await p.evaluate(() => document.querySelector('.vc [data-a="calque"][data-k="0"]').click()); await faitGeste(q);
    const m = await message(q, REFAIRE) && await croquisFerme(q); await C.pause(q, 1300); const f = calques((await base(q)).fonds[0].calques);
    R.ok(m && f === '-++', '18 : calque du fond masqué des deux côtés au même instant : le second est refusé, message, croquis refermé ; en base : ' + f + ' ; ' + JSON.stringify(await messages(q)));
    await C.fermerCroquis(p); await vide(); await ouvrir(q); const g = await q.evaluate(() => window.__vcEd.etat.fond.calques.map(c => c.vis === false ? '-' : '+').join('').slice(0, 3)); R.ok(g === '-++', '18 : rouvert, le croquis montre le fond de l\'autre affichage ; vu : ' + g); await vide();
    /* note écrite ailleurs : croquis fermé au même instant, puis tablette tournée, croquis ouvert */
    await alInstant(q, "() => document.querySelector('.vc [data-a=\"retour\"]').click()"); await noter('Note 1'); const f1 = await croquisFerme(q); await C.pause(q, 1300); let l = await messages(q); R.ok(f1 && await relu('Note 1') && !nb(l, REFAIRE), '18 : croquis fermé sans changement à l\'instant où l\'autre écrit : le dossier est relu, rien à refaire ; vu : ' + JSON.stringify(l));
    await vide(); await ouvrir(q); await vide(); await noter('Note 2'); await attend(q, () => window.__marques.length > 0); await q.setViewportSize({width: 800, height: 1100}); await C.pause(q, 1800); const o = await ouvert(q); l = await messages(q); if (o) await C.fermerCroquis(q);
    R.ok(o && !nb(l, REFAIRE) && await relu('Note 2'), '18 : tablette tournée juste après, croquis ouvert : il le reste ; refermé, le dossier montre la note ; ouvert : ' + o + ', ' + JSON.stringify(l)); await q.setViewportSize({width: 1280, height: 800});
    /* même croquis changé ailleurs, à l'instant d'un geste pas encore enregistré, d'un geste suivi de « Retour », d'une suppression confirmée : tout est à refaire, rien n'est écrit */
    const conflit = async (quoi, prep, id) => { await prep(); await changer(p, [C.P(id, 'wc', 3, 3)]); await faitGeste(q); const x = await message(q, REFAIRE) && await croquisFerme(q); await C.pause(q, 1300); const n = await messages(q), b = await base(q); R.ok(x && !nb(n, RELU) && new RegExp(id + ':wc$').test(objets(b)) && !/zz/.test(objets(b)) && /^m:evier/.test(objets(b)), '18 : croquis changé dans l\'autre à l\'instant ' + quoi + ' : refermé, à refaire, rien n\'est écrit ; en base : ' + objets(b) + ' ; ' + JSON.stringify(n)); await vide(); await ouvrir(q); await vide(); };
    await vide(); await ouvrir(p); await ouvrir(q); await vide(); const ZZ = "const ed = window.__vcEd, d = ed.etat.doc; d.el = d.el.concat([" + JSON.stringify(C.P('zz', 'wc', 6, 6)) + "]); d.rev = (d.rev || 0) + 1;";
    await conflit('d\'un geste pas encore enregistré', () => alInstant(q, "() => { " + ZZ + " }"), 'a1');
    await conflit('d\'un geste suivi de « Retour »', () => alInstant(q, "() => { " + ZZ + " ed.enregistrer(); document.querySelector('.vc [data-a=\"retour\"]').click(); }"), 'a2');
    await conflit('de sa suppression confirmée', suppr, 'a3');
    /* la note seule, à l'instant de la suppression confirmée : le croquis est supprimé, la note gardée */
    await C.fermerCroquis(p); await suppr(); await noter('Note 3'); await faitGeste(q); const b = await quand(q, b => !b.plans.length, 3000); await C.pause(q, 1300); l = await messages(q);
    R.ok(!b.plans.length && visite1(b, ids).observations === 'Note 3' && await relu('Note 3') && !nb(l, REFAIRE), '18 : croquis supprimé à l\'instant où l\'autre écrit la note : supprimé, note gardée ; croquis en base : ' + b.plans.length + ', ' + JSON.stringify([visite1(b, ids).observations, l]));
  });

  await cas('18b', {}, async ({p, q, ids}) => {
    /* croquis supprimé avec l'anomalie qu'il a créée, à l'instant où l'autre écrit un texte dans cette anomalie : elle reste, sans lien avec un plan */
    const NV = {visitable: 'non', cote: 'avant'}, dessinerD = async () => { await C.ouvrirCroquis(q, {fond: false}); await C.injecter(q, {el: [C.P('D1', 'descente', 6, 3, NV)]}); await changer(q, []); return quand(q, b => b.anomalies.length === 1 && b.plans.length === 1); };
    const demander = async () => { await q.evaluate(() => window.__vcEd.ouvrirPanneau('reglages')); await C.pause(q, 300); await q.click('[data-a="docSuppr"]'); await q.waitForSelector('.vc-modal button:has-text("La retirer aussi")'); }, aussi = "() => Array.from(document.querySelectorAll('.vc-modal button')).find(b => /La retirer aussi/.test(b.textContent)).click()";
    await dessinerD(); await recharger(p); await p.click('a.anom'); await p.waitForSelector('[data-af="localisation"]'); await demander(); await C.pause(q, 1300); await vider(q);
    await alInstant(q, aussi); await p.fill('[data-af="localisation"]', 'Façade sur rue'); await faitGeste(q); let b = await quand(q, b => !b.plans.length, 3000); await C.pause(q, 1500); b = await base(q); const a = b.anomalies[0] || {}, m = await messages(q), lien = a.croquis && (a.croquis.cle || a.croquis.objId || a.croquis.auto);
    R.ok(!b.plans.length && b.anomalies.length === 1 && a.localisation === 'Façade sur rue' && !lien && !nb(m, REFAIRE), '18b : anomalie touchée par l\'autre à l\'instant de la suppression : gardée avec son texte, sans lien ; vu : ' + JSON.stringify([b.plans.length, a.localisation, !!lien, m]));
    /* tablette lente : l'autre dessine entre la vérification et l'effacement du croquis */
    await C.pause(q, 1000); await va(p, adresse(ids)); await C.pause(p, 1300); await C.ouvrirCroquis(q, {fond: false}); await C.injecter(q, {el: [C.P('W1', 'wc', 2, 3)]}); await changer(q, []); await quand(q, b => b.plans.length === 1); await C.pause(p, 1300); await C.ouvrirCroquis(p, {dejaCommence: true}); await C.pause(q, 1300); await vider(q);
    await q.evaluate(() => { const D = window.__VT.DB, f = D._run; window.__passe = false; D._run = async function(st, mode, fn, vals, cles){ if (st === 'plans' && cles && !window.__passe){ window.__passe = true; await new Promise(ok => { window.__lacher = ok; }); } return f.apply(this, arguments); }; });
    await q.evaluate(() => window.__vcEd.ouvrirPanneau('reglages')); await C.pause(q, 300); await q.click('[data-a="docSuppr"]'); await q.waitForSelector('.vc-modal [data-r="1"]'); await q.evaluate(() => { document.querySelector('.vc-modal [data-r="1"]').click(); }); const la = await attend(q, () => window.__passe === true, null, 3000);
    await changer(p, [C.P('E1', 'evier', 5, 5)]); await quand(p, b => objets(b) === 'W1:wc,E1:evier'); await q.evaluate(() => window.__lacher && window.__lacher()); const r = await message(q, REFAIRE) && await croquisFerme(q); await C.pause(q, 900); b = await base(q);
    R.ok(la && r && objets(b) === 'W1:wc,E1:evier', '18b : croquis changé par l\'autre juste avant l\'effacement : il reste, avec ce dessin, message ; vu : ' + JSON.stringify([la, r, objets(b), await messages(q)]));
  });

  await cas('19', {}, async ({p, q, ids}) => {
    const noter = async t => { await p.fill('[data-vf="observations"]', t); await quand(p, b => visite1(b, ids).observations === t, 1500); }, vider = () => q.evaluate(() => { window.__toasts.length = 0; window.__rendus.length = 0; });
    const vus = () => q.evaluate(() => ({m: window.__toasts.slice(), r: window.__rendus.length, n: ((window.__VT.S.visites || [])[0] || {}).observations}));
    /* retour touché au même instant : l'écran change, relu, rien à refaire */
    await alInstant(q, "() => document.querySelector('[data-act=\"back\"]').click()"); await noter('Note 1'); await faitGeste(q); await attend(q, h => location.hash === h, adresse(ids, 'etude')); await C.pause(q, 1300); let v = await vus();
    R.ok(v.n === 'Note 1' && !nb(v.m, REFAIRE) && await q.evaluate(() => location.hash) === adresse(ids, 'etude'), '19 : retour touché à l\'instant où l\'autre écrit : liste relue, rien à refaire ; vu : ' + JSON.stringify([v.n, v.m]));
    /* Réglages : rien ne bouge, les réglages s'enregistrent encore ; puis l'étude rouverte est relue, sans message */
    await va(q, '#/reglages'); await q.waitForSelector('[data-mc="nom"]'); await C.pause(q, 300); await vider(); await noter('Note 2'); await C.pause(q, 1300); await q.fill('[data-mc="nom"]', 'Nom Fictif'); await q.locator('[data-mc="nom"]').blur(); await C.pause(q, 700);
    v = await vus(); const c = await q.evaluate(async () => ((await window.__VT.DB.get('meta', 'mailConfig')) || {}).v); R.ok(!v.r && !v.m.some(t => /fenêtre/.test(t)) && !!c && c.nom === 'Nom Fictif', '19 : Réglages ouverts pendant que l\'autre écrit : ni relecture ni message, un réglage s\'enregistre ; vu : ' + JSON.stringify([v.r, v.m, c && c.nom]));
    await va(q, adresse(ids)); await q.waitForSelector(DOSSIER); v = await vus(); R.ok(v.n === 'Note 2' && (await ecran(q)).note === 'Note 2' && !v.m.some(t => /fenêtre/.test(t)), '19 : puis l\'étude rouverte montre la note, sans message ; vu : ' + JSON.stringify([v.n, v.m]));
    /* accueil : les boutons marchent, la fenêtre ouverte reste */
    await va(q, '#/'); await q.waitForSelector('[data-act="etude-new"]'); await vider(); await alInstant(q, "() => document.querySelector('[data-act=\"etude-new\"]').click()"); await noter('Note 3'); await faitGeste(q); await C.pause(q, 1400); v = await vus();
    R.ok(!v.m.length && await q.evaluate(() => !!document.querySelector('#modal-root .modal input')), '19 : accueil, bouton touché au même instant : la fenêtre s\'ouvre et reste ; vu : ' + JSON.stringify(v.m)); await q.keyboard.press('Escape'); await q.waitForFunction(() => !document.querySelector('#modal-root .modal'));
    /* export en cours : sa fenêtre d'attente reste, l'étude est relue ensuite, rien à refaire */
    await va(q, adresse(ids)); await q.waitForSelector(DOSSIER); await q.evaluate(() => { window.__VT_SAVE = async () => { window.__sauve = true; return true; }; const g = window.JSZip.prototype.generateAsync; window.JSZip.prototype.generateAsync = async function(){ await new Promise(ok => setTimeout(ok, 4000)); return g.apply(this, arguments); }; });
    await vider(); await menu(q, 'Exporter l\'étude complète'); await q.waitForSelector('#modal-root [aria-busy="true"]'); await C.pause(q, 300); await vider(); await noter('Note 4'); await C.pause(q, 1400); const att = await q.evaluate(() => !!document.querySelector('#modal-root [aria-busy="true"]') && !window.__rendus.length);
    const ok = await attend(q, () => window.__sauve === true); await C.pause(q, 1600); v = await vus(); const e = (await base(q)).etudes[0], n4 = (await ecran(q)).note;
    R.ok(att && ok && v.n === 'Note 4' && n4 === 'Note 4' && !nb(v.m, REFAIRE) && !!e.lastExportAt && e.lastExportAt < e.updatedAt, '19 : export commencé avant l\'écriture de l\'autre : il va au bout, l\'écran montre ensuite la note, l\'étude reste « modifiée depuis » ; vu : ' + JSON.stringify([att, ok, v.n, n4, v.m, e.lastExportAt < e.updatedAt]));
    const dx = await p.textContent('.exp-state'), mp = (await messages(p)).filter(t => /fenêtre/.test(t)); R.ok(/^Dernier export le .*, modifications non exportées$/.test(dx) && !mp.length, '19 : l\'application montre la date de cet export, sans message ; vu : ' + dx + ', ' + JSON.stringify(mp));
    await noter('Note 4 bis'); await C.pause(p, 500); const d1 = (await base(p)).etudes[0].lastExportAt; R.ok(!!e.lastExportAt && d1 === e.lastExportAt, '19 : la saisie suivante de l\'application garde la date de cet export ; vu : ' + JSON.stringify([e.lastExportAt, d1]));
    /* mise à jour depuis un tableau, à l'instant où l'autre vient d'écrire */
    await q.evaluate(() => { const X = window.XLSX, wb = X.utils.book_new(); X.utils.book_append_sheet(wb, X.utils.aoa_to_sheet([['N° dossier', 'Adresse', 'Commune', 'Propriétaire'], ['1', '12 rue Fictive', '99000 Ville-Exemple', 'Nom Fictif 1']]), 'Feuil1'); window.__VT.startImport('liste-fictive.xlsx', X.write(wb, {bookType: 'xlsx', type: 'array'}), 'update'); });
    await C.pause(q, 500); await vider(); await alInstant(q, "() => { window.__VT.applyUpdate().catch(e => { window.__refus = !!e.retard; }); }"); await noter('Note 5'); await faitGeste(q); await C.pause(q, 1500); const x = visite1(await base(q), ids);
    R.ok(x.observations === 'Note 5' && !x.nom && !(await base(q)).etudes[0].source, '19 : tableau appliqué au même instant : rien n\'est écrit ; en base : ' + JSON.stringify([x.observations, x.nom]) + ', refusé : ' + await q.evaluate(() => window.__refus));
  });

  await cas('20', {seul: true}, async ({p, ids}) => {
    /* l'autre affichage, imité : il écrit dans la base par une connexion à part, puis pose sa marque (la page n'en reçoit aucun événement) */
    await recharger(p); await p.evaluate(cle => {
      let n = 0; window.__marquer = () => localStorage.setItem(cle, 'autre-fictif:' + (++n));
      window.__autre = async (st, k, f) => { const db = await new Promise(ok => { const r = indexedDB.open('vede-terrain'); r.onsuccess = () => ok(r.result); }), tx = db.transaction(st, 'readwrite'), s = tx.objectStore(st); s.get(k).onsuccess = ev => { s.put(f(ev.target.result)); }; await new Promise(ok => { tx.oncomplete = ok; }); db.close(); window.__marquer(); };
      window.__note = t => window.__autre('visites', window.__VT.S.visites[0].id, v => Object.assign(v, {observations: t, updatedAt: new Date(Date.now() + 1000).toISOString()}));
    }, CLE);
    const r = await p.evaluate(async vid => {
      const D = window.__VT.DB, l = [], put = v => D.put('visites', v).then(() => 'écrit', e => e.retard ? 'refusé' : String(e)), saisir = v => { v.obsEP = 'Rejet au caniveau'; v.updatedAt = new Date().toISOString(); return put(v); }, lu = () => D.get('visites', vid);
      let v = await lu(); await window.__note('Autre 1'); l.push(await saisir(v)); v = await lu(); await window.__note('Autre 2'); l.push(await put(v)); v = await lu(); l.push(v.observations, v.obsEP || ''); l.push(await saisir(v)); v = await lu(); l.push(v.observations, v.obsEP); return l.join(' | ');
    }, ids.v);
    R.ok(r === 'refusé | écrit | Autre 2 |  | écrit | Autre 2 | Rejet au caniveau', '20 : dossier changé ailleurs après sa lecture : la saisie est refusée ; sans changement ici, la version de l\'autre reste ; relu, il s\'écrit ; vu : ' + r);
    /* date d'export écrite par l'autre, étude réécrite ici sans l'avoir relue : la date reste */
    const dx = await p.evaluate(async () => { const S = window.__VT.S, D = window.__VT.DB, d = '2030-01-01T00:00:00.000Z'; await window.__autre('etudes', S.etude.id, e => Object.assign(e, {lastExportAt: d})); S.etude.updatedAt = new Date().toISOString(); await D.put('etudes', S.etude); return (await D.get('etudes', S.etude.id)).lastExportAt === d; });
    R.ok(dx, '20 : étude réécrite à l\'instant où l\'autre note sa date d\'export : la date reste ; vu : ' + dx);
    /* marque arrivée pendant la relecture : relue une seconde fois, une seule */
    await C.pause(p, 1400); await p.evaluate(() => { const D = window.__VT.DB, f = D._run; window.__n = 0; D._run = function(st, mode){ const x = f.apply(this, arguments); if (Array.isArray(st) && mode === 'readonly' && ++window.__n === 1) window.__marquer(); return x; }; return window.__note('Autre 3').then(() => { document.dispatchEvent(new Event('visibilitychange')); }); });
    await attend(p, () => window.__n > 1, null, 4000); await C.pause(p, 1400); const n = await p.evaluate(() => window.__n); R.ok(n === 2 && (await ecran(p)).note === 'Autre 3', '20 : marque arrivée pendant la relecture : étude relue une seconde fois, une seule ; lectures : ' + n + ', note : ' + (await ecran(p)).note);
    /* croquis neuf, puis fond chargé depuis le croquis : une écriture de l'autre sur autre chose ne gêne pas ; sur le même objet, le geste est refusé */
    const geste = o => p.evaluate(async ([o, a]) => { window.__toasts.length = 0; const ed = window.__vcEd, d = ed.etat.doc; d.el = d.el.concat([o]); d.rev = (d.rev || 0) + 1; if (a) await window.__note(a); else await window.__autre('plans', d.visiteId || window.__VT.S.visites[0].id, x => Object.assign(x, {rev: (x.rev || 0) + 5, el: x.el.concat([{id: 'autre', k: 'pt', t: 'evier', x: 1, y: 1, p: {st: 'existant', obs: '', meth: ['eau'], niv: ''}, lab: {off: true}}])})); ed.enregistrer(); }, o);
    await C.ouvrirCroquis(p, {fond: false}); await geste([C.P('m', 'wc', 5, 5), 'Autre 4']); let b = await quand(p, b => b.plans.length === 1, 3000); await C.pause(p, 1400); R.ok(objets(b) === 'm:wc' && await ouvert(p) && !nb(await messages(p), REFAIRE), '20 : note de l\'autre entre un geste d\'un croquis neuf et son écriture : le croquis est écrit et reste ouvert ; en base : ' + objets(b));
    const dxf = await p.evaluate(() => window.VCroquis.demoDxf()), calques = b => ((b.fonds[0] || {}).calques || []).map(c => c.vis === false ? '-' : '+').join('').slice(0, 3), masquer = k => p.evaluate(k => { window.__toasts.length = 0; document.querySelector('.vc [data-a="calque"][data-k="' + k + '"]').click(); }, k);
    await p.evaluate(() => window.__vcEd.ouvrirPanneau('calques')); await p.setInputFiles('.vc input[data-a="fondFichier"]', {name: 'plan-fictif.dxf', mimeType: 'application/octet-stream', buffer: Buffer.from(dxf, 'utf8')}); await p.waitForSelector('.vc [data-a="calque"]', {state: 'attached'}); await C.pause(p, 1000);
    const f0 = calques(await base(p)); await p.evaluate(() => window.__note('Autre 5')); await masquer(0); const f1 = calques(await quand(p, b => calques(b) === '-++', 3000)); await C.pause(p, 1400); R.ok(f0 === '+++' && f1 === '-++' && await ouvert(p) && !nb(await messages(p), REFAIRE), '20 : fond chargé depuis le croquis, note de l\'autre, puis calque masqué : gardé ; calques en base : ' + f0 + ' puis ' + f1);
    await p.evaluate(async () => { const id = window.__vcEd.etat.fond.id; await window.__autre('fonds', id, f => { f.calques[2].vis = false; return f; }); }); await masquer(1); let g = await message(p, REFAIRE) && await croquisFerme(p); const f2 = calques(await base(p)); R.ok(g && f2 === '-+-', '20 : même fond changé par l\'autre juste avant : le calque masqué ici est refusé, message, croquis refermé ; calques en base : ' + f2);
    await C.pause(p, 1400); await C.ouvrirCroquis(p, {dejaCommence: true}); await C.pause(p, 600); await geste([C.P('zz', 'wc', 6, 6), null]); g = await message(p, REFAIRE) && await croquisFerme(p); b = await base(p); R.ok(g && objets(b) === 'm:wc,autre:evier', '20 : même croquis changé par l\'autre entre un geste et son écriture : rien n\'est écrit, message ; en base : ' + objets(b));
  });

  await cas('21', {}, async ({A, p, q, ids}) => {
    await C.ouvrirCroquis(p, {fond: false}); await dessiner(p, [C.P('W1', 'wc', 8, 8), C.P('B1', 'autre_eu', 9.5, 8, {nom: 'Bidet suspendu'})]); await C.fermerCroquis(p); await quand(p, b => objets(b) === 'W1:wc,B1:autre_eu');
    await va(q, adresse(ids, '/constat')); await recharger(q, '[data-act="c-croq-fill"]'); await q.click('[data-act="c-croq-fill"]'); await quand(q, b => /WC=1/.test(lignes(visite1(b, ids))));
    const d = await onglet3(A, q, ids); await C.pause(p, 1800); await C.ouvrirCroquis(p, {dejaCommence: true}); await C.pause(p, 1500); const c0 = visite1(await base(p), ids); await vider(p);
    const n = await dixWc(p); await C.pause(p, 1500); const b = await base(p), o = await ouvert(p), mq = await marques(p), m = await messages(p);
    R.ok(n === 10 && o && wcs(b) === 11, '21 : dix objets posés au doigt, constat déjà repris et dossier affichés à côté : tous en base, croquis resté ouvert ; touchers croquis ouvert : ' + n + ', en base (avec le premier) : ' + wcs(b) + ', ouvert : ' + o);
    R.ok(!mq && !m.some(t => /fenêtre/.test(t)) && pareil(visite1(b, ids).constat, c0.constat), '21 : les voisins n\'écrivent rien d\'eux-mêmes, aucun message sur le croquis ; marques reçues : ' + mq + ', ' + JSON.stringify(m) + ', constat en base : ' + lignes(visite1(b, ids)));
    const l = await ligne(q, 'WC'); R.ok(l === '11' && nb(await messages(q), REFAIRE) === 0, '21 : le constat du voisin suit à l\'écran ; WC : ' + l);
    await vider(p); await q.click('.ed-head h2'); const b1 = await quand(q, b => /WC=11/.test(lignes(visite1(b, ids))), 2500); await C.pause(p, 1800);
    R.ok(/WC=11/.test(lignes(visite1(b1, ids))) && await ouvert(p) && !nb(await messages(p), REFAIRE), '21 : écrit au premier geste fait chez lui, le croquis reste ouvert ; en base : ' + lignes(visite1(b1, ids)));
    await changer(p, [C.P('D1', 'douche', 3, 3)]); await C.pause(p, 1200); const b2 = await base(p); R.ok(b2.plans[0].el.length === 13 && !nb(await messages(p), REFAIRE), '21 : le geste suivant du croquis est gardé ; objets : ' + b2.plans[0].el.length);
    /* anomalie notée sur l'autre appareil : le constat du voisin la range sur la ligne de cet appareil, à l'écran seulement */
    await vider(p); await p.evaluate(a => { const ed = window.__vcEd, d = ed.etat.doc; d.anomManu = (d.anomManu || []).concat([a]); d.rev = (d.rev || 0) + 1; ed.synchroniser(); ed.enregistrer(); }, {id: 'M1', objId: 'B1', reseau: 'EU', obs: 'Bidet suspendu : fuite au raccord', preco: 'Réparation du raccord', nc: true, st: 'retenue'});
    await C.pause(p, 2600); const b3 = await base(p), a3 = b3.anomalies[0] || {}, vu = await q.evaluate(() => { const S = window.__VT.S, a = S.anoms[0] || {}, r = S.visites[0].constat.rows.find(r => r.id === a.installation); return r ? r.label : null; }), da = await p.evaluate(() => window.__VT.S.etude.updatedAt), mq3 = await marques(p);
    R.ok(b3.anomalies.length === 1 && vu === 'Bidet suspendu' && !a3.installation && !mq3 && b3.etudes[0].updatedAt === da, '21 : anomalie d\'un autre appareil : le voisin la montre sur la ligne de celui-ci, sans écrire l\'anomalie ni la date de l\'étude ; vu : ' + JSON.stringify([b3.anomalies.length, vu, a3.installation || '', mq3, b3.etudes[0].updatedAt === da]));
    await changer(p, [C.P('D2', 'douche', 5, 9)]); await C.pause(p, 1200); const b4 = await base(p); R.ok(b4.plans[0].el.length === 14 && !nb(await messages(p), REFAIRE) && await ouvert(p), '21 : et le geste suivant du croquis est gardé ; objets : ' + b4.plans[0].el.length);
    /* croquis refermé à l'instant où l'autre écrit une note de ce dossier : elle reste, le constat suit le croquis, rien à refaire */
    await va(q, adresse(ids)); await q.waitForSelector(DOSSIER); await C.pause(p, 1800); await vider(p); await alInstant(p, "() => { const ed = window.__vcEd, d = ed.etat.doc; d.el = d.el.concat([" + JSON.stringify(C.P('D3', 'douche', 7, 9)) + "]); d.rev = (d.rev || 0) + 1; ed.synchroniser(); document.querySelector('.vc [data-a=\"retour\"]').click(); }");
    await frappe(q, 'observations', 'Note du même instant'); await faitGeste(p); const f5 = await croquisFerme(p, 4000); await C.pause(p, 1800); const v5 = visite1(await base(p), ids); R.ok(f5 && v5.observations === 'Note du même instant' && /Salle de bain[^=]*=3/.test(lignes(v5)) && !nb(await messages(p), REFAIRE), '21 : croquis refermé à l\'instant où l\'autre écrit une note : elle reste, le constat suit le dernier objet, rien à refaire ; vu : ' + JSON.stringify([f5, v5.observations, lignes(v5), await messages(p)])); await d.close();
  });
  await cas('21b', {}, async ({p, q, ids}) => {
    /* constat jamais repris du croquis à côté, fosse peut-être traversée (« à arbitrer » d'office) : sept gestes, un toutes les 1,5 s */
    await va(p, adresse(ids, '/constat')); await p.waitForSelector('[data-cf="observations"]'); await C.ouvrirCroquis(q, {fond: false}); await C.pause(q, 1500); await vider(q);
    const EU = {res: 'EU'}, P = [C.P('w', 'wc', 0, 12), C.P('R1', 'regard', 0, 8), C.P('F', 'fosse', 0, 5), C.P('R3', 'regard', 0, 2)], I = C.index(P);
    const lots = [[P[0], P[1], C.L('L1', 'tr', ['w', 'R1'], I, EU)], [P[2], C.L('La', 'tr', ['R1', 'F'], I, EU)], [P[3], C.L('Lb', 'tr', ['F', 'R3'], I, EU)], [C.L('Arr', 'tr', [[-5, 8], 'R1'], I, EU)], [C.L('Ls', 'tr', ['R3', [0, -2]], I, EU)], [C.P('e2', 'evier', 6, 12)], [C.P('e3', 'douche', 8, 12)]];
    let n = 0; for (const l of lots){ if (!(await ouvert(q))) break; n++; await changer(q, l); await C.pause(q, 1500); }
    await C.pause(q, 1500); const b = await base(q), o = await ouvert(q), mq = await marques(q);
    R.ok(n === 7 && o && !mq && b.plans[0].el.length === 11 && !nb(await messages(q), REFAIRE), '21b : constat jamais repris et fosse à arbitrer à côté : sept gestes de suite gardés, croquis ouvert ; gestes : ' + n + ', objets : ' + b.plans[0].el.length + ', ouvert : ' + o + ', marques du voisin : ' + mq);
    const a = await p.evaluate(() => ({arb: (window.__VT.S.visites[0].croqArb || {}).n || 0, reprendre: !!document.querySelector('[data-act="c-croq-fill"]')})); R.ok(a.arb === 1 && a.reprendre, '21b : le voisin montre l\'arbitrage du croquis, et propose de le reprendre ; vu : ' + JSON.stringify(a));
    /* « ou quand le constat s'ouvre dans l'autre » */
    await C.fermerCroquis(q); await va(q, adresse(ids, '/constat')); await q.waitForSelector('[data-cf="observations"]'); const v = visite1(await quand(q, b => (visite1(b, ids).croqArb || {}).n === 1 && /Douche=1/i.test(lignes(visite1(b, ids))), 3000), ids);
    R.ok((v.croqArb || {}).n === 1, '21b : constat ouvert dans l\'autre affichage : la lecture de l\'arbitrage est en base ; vu : ' + JSON.stringify(v.croqArb) + ', ' + lignes(v));
  });
  await cas('21c', {}, async ({p, q, ids}) => {
    /* croquis de position ouvert à côté pendant dix objets, puis cinq traits de position, le constat ouvert à côté */
    await position(q, ids); await trait(q, .3); await quand(q, b => traits(b, ids) === 1); await C.pause(p, 1500); await C.ouvrirCroquis(p, {fond: false}); await C.pause(p, 1300); await vider(p); await vider(q);
    const n = await dixWc(p); await C.pause(p, 1500); let b = await base(p); const o = await ouvert(p), oq = await ouvert(q, '.ce'), mq = await marques(p);
    R.ok(n === 10 && o && wcs(b) === 10 && oq && !mq, '21c : croquis de position ouvert à côté : dix objets gardés, les deux croquis restent ouverts ; ' + [n, wcs(b), o, oq, mq].join(', '));
    await C.fermerCroquis(p); await va(p, adresse(ids, '/constat')); await p.waitForSelector('[data-cf="observations"]'); await C.pause(q, 1800); await vider(q); let t = 0;
    for (let k = 0; k < 5; k++){ if (!(await ouvert(q, '.ce'))) break; t++; await trait(q, .4 + .08 * k); await C.pause(q, 1500); }
    await C.pause(q, 1000); b = await base(q); R.ok(t === 5 && await ouvert(q, '.ce') && traits(b, ids) === 6 && !(await marques(q)) && !nb(await messages(q), REFAIRE), '21c : cinq traits de position de suite, constat ouvert à côté : tous en base, croquis ouvert ; gestes : ' + t + ', traits : ' + traits(b, ids) + ', marques : ' + await marques(q));
    await q.click('#modal-root [data-ce="done"]'); await C.pause(q, 1800); const im = w => w.evaluate(() => { const i = document.querySelector('.croq-prev img'), m = (window.__VT.S.visites[0].constat || {}).croquisV || {}; return (i ? i.src.length : 0) + '/' + (m.items || []).length; }), i = [await im(p), await im(q)];
    R.ok(/^[1-9]\d*\/6$/.test(i[0]) && i[0] === i[1] && traits(await base(q), ids) === 6, '21c : le croquis de position du voisin suit ; image et traits, à gauche puis à droite : ' + i.join(', '));
  });

  await cas('22', {}, async ({p, q, ids}) => {
    /* plan PDF et DXF demandés juste après une écriture de l'autre : conclusion du constat, textes et numéros du dossier */
    await anomalie(p, 'EU', 'Fissure sur le regard de visite'); await C.ouvrirCroquis(p, {fond: false}); await C.injecter(p, {el: [C.P('a', 'wc', 2, 3), C.P('d', 'descente', 6, 3, {visitable: 'non', cote: 'avant'})]}); await changer(p, []); await C.pause(p, 700); await C.fermerCroquis(p);
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0], a = T.S.anoms.find(x => x.croquis); a.observation += ', bardage fictif'; a.updatedAt = new Date().toISOString(); await T.DB.put('anomalies', a); v.statut = 'visitee'; v.constat = v.constat || null; v.updatedAt = a.updatedAt; if (!v.constat) delete v.constat; await T.DB.put('visites', v); });
    await va(p, adresse(ids, '/constat')); await p.waitForSelector('[data-act="c-concl"]'); await C.pause(p, 600); const choix = await p.$$eval('[data-act="c-concl"]', l => l.map(x => [x.dataset.v, x.textContent.trim()])), res = choix.find(x => /r[ée]serve/i.test(x[1])) || choix[0];
    await p.click('[data-act="c-concl"][data-v="' + res[0] + '"]'); await quand(p, b => (visite1(b, ids).constat || {}).conclusion === res[0]); await va(p, adresse(ids)); await p.waitForSelector(DOSSIER); await recharger(q);
    await q.evaluate(() => { const J0 = window.jspdf.jsPDF, W = function(){ const d = new J0(...arguments), f = d.text; d.text = function(t){ window.__txt.push([].concat(t).join(' ')); return f.apply(d, arguments); }; return d; }; W.API = J0.API; window.__txt = []; window.jspdf.jsPDF = W; window.__dxf = []; window.__VT_SAVE = async (b, nom) => { if (/\.dxf$/i.test(nom)) window.__dxf.push(await b.text()); else window.__fichiers.push({nom}); return true; }; });
    const sorties = async () => { if (await ouvert(q, '.vc .vc-pcorps [data-a="dxf"]')) return; await C.pause(q, 1200); if (!(await ouvert(q))) await C.ouvrirCroquis(q, {dejaCommence: true}); await C.pause(q, 900); await q.click('.vc .vc-barre [data-p="sorties"]'); await q.waitForSelector('.vc .vc-pcorps [data-a="dxf"]'); await C.pause(q, 400); };
    const plan = async () => { await q.evaluate(() => { window.__txt = []; window.__fichiers.length = 0; document.querySelector('.vc [data-a="pdfEdl"]').click(); }); await attend(q, () => window.__fichiers.length > 0, null, 20000); return q.evaluate(() => window.__txt.slice()); };
    const dxf = async () => { await q.evaluate(() => { window.__dxf = []; document.querySelector('.vc .vc-pcorps [data-a="dxf"]').click(); }); await attend(q, () => window.__dxf.length > 0); return q.evaluate(() => { const l = window.__dxf[0].split(/\r?\n/), r = []; for (let i = 0; i + 1 < l.length; i += 2) if (l[i].trim() === '1') r.push(l[i + 1]); return r; }); };
    let n = 0; const juste = async (t, f) => { await C.pause(q, 1600); if (!(await ouvert(q))) n++; await sorties(); await q.evaluate(() => { window.__marques.length = 0; }); await p.fill('[data-vf="observations"]', t); await attend(q, () => window.__marques.length > 0, null, 1500); return f(); };
    await sorties(); const p0 = await plan(), d0 = await dxf(), p1 = await juste('Note 1', plan), d1 = await juste('Note 2', dxf), vu = l => l.filter(s => /onclusion|bardage|Fissure/i.test(s)).map(s => s.slice(0, 90));
    R.ok(p0.some(s => /bardage fictif/.test(s)) && p0.some(s => /onclusion/.test(s) && /serve/i.test(s)) && d0.length > 0, '22 : plan et DXF portent la conclusion choisie et le texte du dossier (témoin) ; ' + JSON.stringify(vu(p0)) + ' ' + d0.length);
    R.ok(pareil(p0, p1), '22 : plan PDF demandé juste après une écriture de l\'autre : même conclusion, mêmes anomalies ; perdus : ' + JSON.stringify(vu(p0.filter(s => p1.indexOf(s) < 0))) + ', ajoutés : ' + JSON.stringify(vu(p1.filter(s => p0.indexOf(s) < 0))));
    R.ok(pareil(d0, d1), '22 : DXF demandé juste après une écriture de l\'autre : mêmes textes et numéros ; perdus : ' + JSON.stringify(d0.filter(s => d1.indexOf(s) < 0)).slice(0, 200) + ', ajoutés : ' + JSON.stringify(d1.filter(s => d0.indexOf(s) < 0)).slice(0, 200));
    await C.pause(q, 1800); R.ok(!n && await ouvert(q) && !nb(await messages(q), REFAIRE), '22 : le croquis reste ouvert, rien à refaire ; refermé : ' + n + ', ouvert : ' + await ouvert(q) + ', ' + JSON.stringify(await messages(q)));
  });

  await cas('23', {dossiers: 2}, async ({p, q, ids}) => {
    /* croquis seulement ouverts, un par dossier : allers et retours sans geste, puis zoom seul en écran partagé */
    const i2 = {e: ids.e, v: await p.evaluate(() => window.__VT.S.visites[1].id)}; await cacher(q, true);
    for (const [i, id] of [[ids, 'W1'], [i2, 'W2']]){ await va(p, adresse(i)); await p.waitForSelector(DOSSIER); await C.pause(p, 400); await C.ouvrirCroquis(p, {fond: false}); await dessiner(p, [C.P(id, 'wc', 8, 8)]); await C.pause(p, 600); await C.fermerCroquis(p); }
    await va(p, adresse(ids)); await C.pause(p, 400); await va(q, adresse(i2)); await passer(p, q); await C.pause(q, 1500); await recharger(q); await C.ouvrirCroquis(q, {dejaCommence: true}); await changer(q, [C.P('E2', 'evier', 5, 5)]); await C.pause(q, 900);
    await passer(q, p); await C.pause(p, 1500); await C.ouvrirCroquis(p, {dejaCommence: true}); await p.evaluate(() => window.__vcEd.choisirOutil({k: 'main'})); await C.outil(p, {k: 'pt', t: 'wc', pal: 'eu'}); const r = await p.locator('.vc .vc-cv').boundingBox(); await p.touchscreen.tap(r.x + r.width * .5, r.y + r.height * .3); await C.pause(p, 1500);
    const pas = w => w.evaluate(() => window.__vcEd.etat.undo.length); await vider(p); await vider(q); const u0 = await pas(p), suite = [];
    for (let k = 0; k < 4; k++){ const [de, vers] = k % 2 ? [q, p] : [p, q]; await passer(de, vers); await C.pause(vers, 1700); suite.push(await ouvert(vers)); }
    const l = await q.evaluate(() => window.__marques.length); R.ok(suite.every(Boolean) && u0 > 0 && await ouvert(p) && await pas(p) === u0, '23 : quatre allers et retours sans geste : les deux croquis restent ouverts, « Annuler » gardé ; ' + JSON.stringify(suite) + ', pas : ' + u0 + ' puis ' + (await ouvert(p) ? await pas(p) : 'fermé') + ', marques : ' + l);
    /* fenêtre « Ajouter un dossier » laissée ouverte, saisie commencée : gardée quand l'autre ne fait qu'ouvrir et agrandir un croquis, puis quand il change un dossier */
    await cacher(p, false); await cacher(q, false); await C.pause(q, 300); if (await ouvert(q)) await C.fermerCroquis(q); await va(q, adresse(ids, 'etude')); await q.waitForSelector('[data-act="v-new"]'); await C.pause(q, 1500); await q.click('[data-act="v-new"]'); await q.waitForSelector('#m-adr'); await q.fill('#m-adr', '15 rue Fictive');
    const tape = () => q.evaluate(() => { const e = document.querySelector('#m-adr'); return e ? e.value : null; }), vue0 = (await base(p)).plans.find(x => x.visiteId === ids.v).vue, zoom = async () => { await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.wheel(0, -240); await C.pause(q, 2800); };
    await vider(q); await zoom(); let t = await tape(), mq = await marques(q); const vue1 = (await base(p)).plans.find(x => x.visiteId === ids.v).vue;
    R.ok(t === '15 rue Fictive' && !mq && !pareil(vue0, vue1), '23 : plan seulement agrandi à côté : vue enregistrée sans marque, fenêtre et texte tapé gardés ; texte : ' + t + ', marques : ' + mq + ', vue changée : ' + !pareil(vue0, vue1));
    await changer(p, [C.P('E1', 'evier', 5, 5)]); await quand(p, b => b.plans.some(x => x.el.some(e => e.id === 'E1'))); await C.pause(q, 2500); t = await tape(); R.ok(t === '15 rue Fictive', '23 : croquis changé à côté : la fenêtre « Ajouter un dossier » reste, saisie gardée ; texte : ' + t);
    if (t){ await q.fill('#m-num', '3').catch(() => 0); await q.click('#modal-root .m-foot .btn.primary'); } const b = await quand(q, b => b.visites.length === 3, 3000), n3 = b.visites.find(v => v.adresse === '15 rue Fictive'); R.ok(!!n3 && b.plans.length === 2, '23 : le dossier ajouté est en base ; dossiers : ' + b.visites.length);
    if (n3) await q.waitForFunction(i => location.hash.indexOf(i) >= 0, n3.id);   /* la base écrite, l'application va d'elle-même au dossier ajouté : attendu avant de changer d'adresse */
    /* croquis d'un autre dossier ouvert à côté */
    await va(q, adresse(i2)); await q.waitForSelector(DOSSIER); await C.pause(q, 1300); await C.ouvrirCroquis(q, {dejaCommence: true}); await C.pause(q, 900); await vider(q); await zoom(); const o1 = await ouvert(q); mq = await marques(q); await changer(p, [C.P('E3', 'evier', 7, 5)]); await C.pause(q, 2500);
    R.ok(o1 && !mq && await ouvert(q) && await ouvert(p), '23 : croquis d\'un autre dossier : agrandi, puis dessiné à côté, il reste ouvert ; ' + [o1, mq, await ouvert(q)].join(', '));
  });

  await cas('24', {avant: () => { navigator.canShare = () => !window.__sansPartage; navigator.share = () => new Promise(ok => { window.__finPartage = ok; }); }}, async ({A, p, q, ids}) => {
    const partis = []; A.lacher = null; await A.ctx.route('https://exemple.org/**', async r => { try { partis.push(JSON.parse(r.request().postData()).id); } catch (e){ partis.push('?'); } if (A.retenu) await A.retenu; await r.fulfill({status: 200, contentType: 'application/json', headers: {'Access-Control-Allow-Origin': '*'}, body: '{"ok":true}'}); });
    await cacher(q, true); const signe = visite1(await visite(p, ids), ids).constat.signeLe, V2 = 'v2-fictif', i2 = {e: ids.e, v: V2};
    await p.evaluate(async V2 => { const T = window.__VT, v = JSON.parse(JSON.stringify(T.S.visites[0])); v.id = V2; v.numero = '2'; v.adresse = '14 rue Fictive'; await T.DB.put('visites', v); T.S.visites.push(v); }, V2);
    await meta(p, [SERVICE]); await cacher(q, false); await va(p, adresse(i2)); await recharger(p); await recharger(q); await horsLigne(p); await C.pause(p, 600);
    const envoyer = async () => { await p.click('[data-act="c-mail"]'); await p.waitForSelector('#modal-root #m-add'); await attend(p, () => /Ko\)/.test((document.querySelector('#m-pj') || {}).textContent || '')); await p.fill('#m-add', 'proprietaire@exemple.org'); await p.click('#modal-root button:has-text("Ma messagerie")'); await C.pause(p, 300); };
    const adr = () => p.evaluate(() => (document.querySelector('#modal-root #m-add') || {}).value || null);
    /* le mail d'un autre dossier part de l'onglet pendant le partage ; puis une vraie saisie de l'autre, sur ce dossier même */
    await envoyer(); await vider(p); await meta(q, [mail('m1', ids.v, ids.e, signe)]); await partir(q); await C.pause(p, 1800); let b = await base(p); const f1 = await adr();
    R.ok(partis.join() === 'm1' && envois(b, ids.v) === 'direct' && f1 === 'proprietaire@exemple.org' && !(await messages(p)).length, '24 : mail en attente parti de l\'onglet : la fenêtre d\'envoi de l\'autre reste ouverte, sans message ; ' + JSON.stringify([partis, envois(b, ids.v), f1, await messages(p)]));
    await va(q, adresse(i2)); await q.waitForSelector(DOSSIER); await C.pause(q, 300); await frappe(q, 'obsEP', EP); await quand(q, b => (b.visites.find(v => v.id === V2) || {}).obsEP === EP); await p.evaluate(() => window.__finPartage()); b = await quand(p, b => !!envois(b, V2), 2500);
    R.ok(envois(b, V2) === 'messagerie' && b.visites.find(v => v.id === V2).obsEP === EP, '24 : partage fini à l\'instant où l\'autre écrit : l\'envoi est noté, la saisie de l\'autre gardée ; vu : ' + envois(b, V2));
    /* sans partage (lien mailto) : l'autre écrit pendant l'enregistrement du PDF, bien avant la fin */
    await C.pause(p, 1800); await p.evaluate(() => { window.__sansPartage = true; window.__VT_SAVE = () => new Promise(ok => { window.__finSauve = () => ok(true); }); }); await envoyer(); await frappe(q, 'obsEP', EP + ' 2'); await C.pause(p, 1900); const f2 = await adr(); await p.evaluate(() => window.__finSauve()); b = await quand(p, b => envois(b, V2).split(',').length === 2, 2500);
    R.ok(envois(b, V2) === 'messagerie,mailto' && b.visites.find(v => v.id === V2).obsEP === EP + ' 2' && f2 === f1, '24 : même chose par le lien « mailto », une seconde après la relecture : fenêtre restée ouverte, envoi noté une seule fois ; vu : ' + JSON.stringify([envois(b, V2), f2]));
    /* le dossier du mail parti, gardé en mémoire dans l'application : l'envoi noté survit à la saisie suivante */
    await C.pause(p, 1500); await va(p, adresse(ids, '/constat')); await p.waitForSelector('[data-envoi]'); const dit = await p.textContent('[data-envoi]'); R.ok(/^Envoyé le .* pour contact@exemple\.org\.$/.test(dit), '24 : l\'application montre l\'envoi noté par l\'onglet ; vu : ' + dit);
    await va(p, adresse(ids)); await p.waitForSelector(DOSSIER); await p.fill('[data-vf="observations"]', 'Note après envoi'); b = await quand(p, b => visite1(b, ids).observations === 'Note après envoi'); R.ok(envois(b, ids.v) === 'direct', '24 : l\'envoi noté par l\'onglet survit à la saisie suivante de l\'application ; vu : ' + envois(b, ids.v));
    /* croquis ouvert : un mail parti à côté ne le referme pas, le geste du même instant est gardé */
    await C.ouvrirCroquis(p, {fond: false}); await C.pause(p, 1500); await vider(p); await meta(q, [mail('m2', ids.v, ids.e, signe)]); await alInstant(p, "() => { const ed = window.__vcEd, d = ed.etat.doc; d.el = [" + JSON.stringify(C.P('W1', 'wc', 8, 8)) + "]; d.rev = (d.rev || 0) + 1; ed.synchroniser(); ed.enregistrer(); }"); await partir(q); await faitGeste(p); await C.pause(p, 1800); b = await base(p);
    R.ok(await ouvert(p) && objets(b) === 'W1:wc' && envois(b, ids.v) === 'direct,direct' && !(await messages(p)).some(t => /fenêtre/.test(t)), '24 : mail parti à côté, croquis ouvert : il reste ouvert, le geste est gardé, aucun message ; ' + JSON.stringify([await ouvert(p), objets(b), envois(b, ids.v), await messages(p)]));
    if (await ouvert(p)) await C.fermerCroquis(p);
    /* réponse du service arrivée pendant la relecture de l'étude : l'envoi reste au dossier */
    await p.evaluate(() => { Object.defineProperty(navigator, 'onLine', {configurable: true, get: () => true}); }); let lacher = null; A.retenu = new Promise(ok => { lacher = ok; }); await meta(p, [mail('m3', ids.v, ids.e, signe)]); p.evaluate(() => { window.__VT.processOutbox(true); }); for (let k = 0; k < 40 && partis.indexOf('m3') < 0; k++) await C.pause(p, 50);
    await va(q, adresse(ids)); await q.waitForSelector(DOSSIER); await C.pause(q, 400); await frappe(q, 'obsEP', EP); await attend(p, () => window.__marques.some(m => Date.now() - m.t < 900), null, 3000); await C.pause(p, 700); const verrou = tenir(q, 900); await C.pause(p, 450); lacher(); A.retenu = null; await verrou;
    await quand(p, b => envois(b, ids.v).split(',').length === 3, 4000); await C.pause(p, 2600); await frappe(p, 'observations', 'Note finale'); b = await quand(p, b => visite1(b, ids).observations === 'Note finale'); R.ok(envois(b, ids.v) === 'direct,direct,direct' && visite1(b, ids).obsEP === EP, '24 : envoi noté pendant la relecture : gardé par la saisie suivante ; vu : ' + envois(b, ids.v) + ', ' + visite1(b, ids).obsEP);
  });

  await cas('24b', {}, async ({A, p, q, ids}) => {
    /* le réseau revient pour les deux affichages : tous deux prennent le même mail ; le service, qui reconnaît son identifiant, ne l'envoie qu'une fois */
    const recus = [], vus = {}; await A.ctx.route('https://exemple.org/**', async r => { const id = JSON.parse(r.request().postData()).id, d = vus[id]; recus.push(id); vus[id] = d || new Date().toISOString(); if (id === 'm2' && d){ await new Promise(ok => setTimeout(ok, 2000)); return r.abort(); } await new Promise(ok => setTimeout(ok, 600)); await r.fulfill({status: 200, contentType: 'application/json', headers: {'Access-Control-Allow-Origin': '*'}, body: JSON.stringify(d ? {ok: true, doublon: true, le: d} : {ok: true})}); });
    await cacher(q, true); const signe = visite1(await visite(p, ids), ids).constat.signeLe; await cacher(q, false); await recharger(q); await C.pause(p, 1500); await meta(p, [SERVICE, mail('m1', ids.v, ids.e, signe)]);
    await Promise.all([p, q].map(partir)); let b = await base(p); const n1 = envois(b, ids.v); await C.pause(p, 1800); await frappe(q, 'obsEP', EP); b = await quand(p, b => visite1(b, ids).obsEP === EP);
    R.ok(recus.join() === 'm1,m1' && n1 === 'direct' && envois(b, ids.v) === 'direct', '24b : mail pris au même instant par les deux affichages, parti une fois : noté une seule fois ; vu : ' + JSON.stringify([recus, n1, envois(b, ids.v)]));
    /* l'un aboutit et le note, l'autre est coupé ensuite : le mail n'a pas été retiré, il est parti */
    await C.pause(p, 1500); await vider(p); await vider(q); await meta(p, [mail('m2', ids.v, ids.e, signe)]); await Promise.all([p, q].map(partir)); await C.pause(p, 3500); b = await base(p); const dit = (await messages(p)).concat(await messages(q));
    R.ok(recus.join() === 'm1,m1,m2,m2' && envois(b, ids.v) === 'direct,direct' && !dit.some(t => /retiré/.test(t)), '24b : l\'essai de l\'un aboutit, celui de l\'autre est coupé ensuite : envoi noté une fois, sans « a pu partir » ; vu : ' + JSON.stringify([recus, envois(b, ids.v), dit])); A.erreurs.splice(0, A.erreurs.length, ...A.erreurs.filter(e => !/net::ERR_FAILED/.test(e)));   /* la coupure simulée */
  });

  await cas('25', {}, async ({p, q, ids}) => {
    /* Réglages : chaque affichage n'écrit que ce qu'il a changé */
    const cfg = (w, k) => w.evaluate(async k => ((await window.__VT.DB.get('meta', k)) || {}).v || {}, k), NOUV = '.vc .vc-modal.vc-mdest ';
    const destination = async (w, nom) => { if (await w.evaluate(() => window.__vcEd.etat.palette !== 'equ')){ await w.click('.vc .vc-o[data-pal="equ"]'); await C.pause(w, 300); } await w.click('.vc .vc-pitem[data-item="nv:exutoire"]'); await C.pause(w, 300); await w.fill(NOUV + 'input[data-k="nom"]', nom); await w.click(NOUV + 'button[data-r="1"]'); await C.pause(w, 500); };
    const noms = async () => ((await cfg(p, 'croquisConfig')).exutoires || []).map(x => x.nom).sort().join();
    await C.ouvrirCroquis(p, {fond: false}); await destination(p, 'Étang'); await C.fermerCroquis(p); await passer(p, q); await C.pause(q, 1500); await C.ouvrirCroquis(q, {fond: false}).catch(() => C.ouvrirCroquis(q, {dejaCommence: true})); await destination(q, 'Bassin'); await C.fermerCroquis(q);
    R.ok(await noms() === 'Bassin,Étang', '25 : une destination ajoutée dans chaque affichage : les deux gardées ; vu : ' + await noms());
    /* Réglages laissés ouverts dans l'onglet, puis changés dans l'application : l'onglet ne touche que sa case, son champ, sa destination */
    await va(q, '#/reglages'); await q.waitForSelector('[data-act="vc-aide"][data-k="actives"]'); const ks = await q.$$eval('[data-act="vc-aide"]', l => l.filter(x => x.checked && x.dataset.k !== 'actives').map(x => x.dataset.k)); await passer(q, p);
    await va(p, '#/reglages'); await p.waitForSelector('[data-act="vc-aide"][data-k="actives"]'); await p.click('[data-act="vc-aide"][data-k="' + ks[0] + '"]'); await p.fill('[data-mc="url"]', 'https://exemple.org/envoi'); await p.fill('[data-mc="cle"]', 'cle-fictive-0001'); await C.pause(p, 700);
    await passer(p, q); await C.pause(q, 1300); await q.click('[data-act="vc-aide"][data-k="' + ks[1] + '"]'); await q.fill('[data-mc="nom"]', 'Nom Fictif'); await C.pause(q, 700); let a = (await cfg(p, 'croquisConfig')).aides || {}, m = await cfg(p, 'mailConfig');
    R.ok(a[ks[0]] === false && a[ks[1]] === false, '25 : une case décochée dans chaque affichage : les deux gardées ; vu : ' + JSON.stringify([ks[0], a[ks[0]], ks[1], a[ks[1]]]));
    R.ok(m.url === 'https://exemple.org/envoi' && m.cle === 'cle-fictive-0001' && m.nom === 'Nom Fictif', '25 : adresse et clé réglées dans l\'un, nom dans l\'autre : tout gardé ; vu : ' + JSON.stringify([m.url, (m.cle || '').length, m.nom]));
    /* deux champs tapés coup sur coup, puis « Rétablir l'objet et le message proposés » : le reste ne bouge pas */
    await q.fill('[data-mc="objet"]', 'Objet fictif'); await q.fill('[data-mc="signature"]', 'Signature fictive'); await C.pause(q, 700); const m1 = await cfg(p, 'mailConfig'); await passer(q, p); await p.click('[data-act="mail-defaut"]'); await C.pause(p, 700); m = await cfg(p, 'mailConfig');
    R.ok(m1.objet === 'Objet fictif' && m1.signature === 'Signature fictive' && m.objet !== 'Objet fictif' && m.signature === 'Signature fictive' && m.nom === 'Nom Fictif' && m.cle === 'cle-fictive-0001', '25 : « Rétablir l\'objet et le message » ne touche que ces deux champs ; vu : ' + JSON.stringify([m1.objet, m1.signature, (m.objet || '').slice(0, 20), m.signature, m.nom]));
    /* destination renommée dans l'un, retirée dans l'autre */
    const id = async n => (((await cfg(p, 'croquisConfig')).exutoires || []).find(x => x.nom === n) || {}).id, bassin = await id('Bassin'), etang = await id('Étang'); await va(q, '#/'); await q.waitForSelector('[data-act="etude-new"]'); await va(q, '#/reglages'); await q.waitForSelector('[data-act="vc-exu-ret"]'); await va(p, '#/'); await p.waitForSelector('[data-act="etude-new"]'); await va(p, '#/reglages'); await p.waitForSelector('[data-act="vc-exu-mod"]');
    await p.click('[data-act="vc-exu-mod"][data-id="' + bassin + '"]'); await p.waitForSelector('#m-dnom'); await p.fill('#m-dnom', 'Bassin fictif'); await p.click('#modal-root .m-foot .btn.primary'); await C.pause(p, 500); await q.click('[data-act="vc-exu-ret"][data-id="' + etang + '"]'); await q.click('#modal-root button:has-text("Retirer")'); await C.pause(q, 700);
    a = (await cfg(p, 'croquisConfig')).aides || {}; R.ok(await noms() === 'Bassin fictif' && a[ks[0]] === false && a[ks[1]] === false, '25 : une destination renommée dans l\'un, l\'autre retirée ailleurs : les deux gardées ; vu : ' + await noms());
    /* croquis désactivé dans l'un : la case recochée à côté reste */
    const aide = '[data-act="vc-aide"][data-k="' + ks[0] + '"]'; for (let k = 0; k < 2 && !(k && await q.isChecked(aide)); k++){ await q.click(aide); await C.pause(q, 500); }
    await p.click('[data-act="vc-actif"]'); await C.pause(p, 600); const g = await cfg(p, 'croquisConfig'); R.ok(await q.isChecked(aide) && g.actif === false && g.aides[ks[0]] === true && await noms() === 'Bassin fictif', '25 : croquis désactivé dans l\'un, case recochée dans l\'autre : les deux gardés ; vu : ' + JSON.stringify([g.actif, g.aides[ks[0]], await noms()]));
  });

  await cas('26', {}, async ({p, q, ids}) => {
    const V = 'Une nouvelle version de l\'application est ouverte ailleurs : rechargez cette page.';
    /* croquis refermé par la relecture (dessin changé ailleurs) : un toucher fait 0,25 s après ne touche pas la page dessous */
    await p.setViewportSize({width: 800, height: 1280}); await C.pause(p, 400); await C.ouvrirCroquis(p, {fond: false}); await dessiner(p, [C.P('W1', 'wc', 8, 8)]); await C.fermerCroquis(p); await recharger(q); const v0 = visite1(await base(p), ids);
    const cible = await p.evaluate(() => { const l = Array.from(document.querySelectorAll('#app [data-act="statut"]')).map(e => { const r = e.getBoundingClientRect(); return {t: e.textContent.trim(), x: r.left + r.width / 2, y: r.top + r.height / 2}; }).filter(o => o.y > 120 && o.y < innerHeight - 60); return l[l.length - 1]; });
    await C.ouvrirCroquis(p, {dejaCommence: true}); await C.pause(p, 600); await C.ouvrirCroquis(q, {dejaCommence: true}); await C.pause(q, 900); await vider(p); await changer(q, [C.P('E1', 'evier', 5, 5)]); const f = await croquisFerme(p, 5000); await C.pause(p, 250); await p.touchscreen.tap(cible.x, cible.y); await C.pause(p, 1300); let v = visite1(await base(p), ids);
    R.ok(f && v.statut === v0.statut, '26 : croquis changé des deux côtés, refermé ; un toucher 0,25 s après, sur « ' + cible.t + ' », ne change pas le dossier ; statut : ' + v0.statut + ' puis ' + v.statut + ', refermé : ' + f);
    R.ok(nb(await messages(p), RELU) === 1 && !nb(await messages(p), REFAIRE), '26 : rien n\'était en cours : le message dit « relu » ; vu : ' + JSON.stringify(await messages(p)));
    await p.touchscreen.tap(cible.x, cible.y); v = visite1(await quand(p, b => visite1(b, ids).statut !== v0.statut, 1500), ids); R.ok(v.statut !== v0.statut, '26 : le toucher suivant agit ; statut : ' + v.statut); await C.fermerCroquis(q);
    /* croquis de position ouvert, encore vide, constat jamais écrit ; l'autre écrit autre chose au dossier : gardé ouvert, le premier trait s'écrit ; de même avec un trait en base ; puis le croquis de position même */
    await position(p, ids); await passer(p, q); await q.waitForSelector(DOSSIER); await C.pause(q, 900); await frappe(q, 'obsEP', 'Première note'); await quand(q, b => visite1(b, ids).obsEP === 'Première note'); await vider(p); await passer(q, p); await C.pause(p, 2200);
    const oc = await ouvert(p, '.ce'); if (oc) await trait(p, .4); const b0 = await quand(p, b => traits(b, ids) === 1), mc = await messages(p); await C.pause(p, 700);
    R.ok(oc && traits(b0, ids) === 1 && visite1(b0, ids).obsEP === 'Première note' && !nb(mc, REFAIRE), '26 : croquis de position encore vide, autre saisie ailleurs : il reste ouvert, le premier trait s\'écrit ; vu : ' + JSON.stringify([oc, traits(b0, ids), visite1(b0, ids).obsEP, mc]));
    if (!oc){ await position(p, ids); await trait(p, .4); await quand(p, b => traits(b, ids) === 1); await C.pause(p, 700); } await passer(p, q); await q.waitForSelector(DOSSIER); await C.pause(q, 900); await frappe(q, 'obsEP', EP); await quand(q, b => visite1(b, ids).obsEP === EP); await vider(p); await passer(q, p); await C.pause(p, 2200);
    let b = await base(p); R.ok(traits(b, ids) === 1 && await ouvert(p, '.ce') && !nb(await messages(p), REFAIRE), '26 : croquis de position laissé ouvert, autre saisie ailleurs : il reste ouvert, rien à refaire ; traits : ' + traits(b, ids) + ', ' + JSON.stringify(await messages(p)));
    await cacher(q, false); await position(q, ids); await C.pause(q, 900); await vider(p); await trait(q, .6); await quand(q, b => traits(b, ids) === 2); const fc = await attend(p, () => !document.querySelector('#modal-root .ce'), null, 4000); await C.pause(p, 900); b = await base(p);
    R.ok(fc && traits(b, ids) === 2 && nb(await messages(p), RELU) === 1 && !nb(await messages(p), REFAIRE), '26 : croquis de position changé ailleurs : refermé, « relu » et non « refaites » ; ' + JSON.stringify([fc, traits(b, ids), await messages(p)])); await q.click('#modal-root [data-ce="done"]');
    /* version plus récente : son message revient à chaque saisie ou bouton refusé */
    await va(p, adresse(ids)); await p.waitForSelector(DOSSIER); await cacher(q, true); await p.evaluate(() => new Promise(ok => { const r = indexedDB.open('vede-terrain', 3); r.onsuccess = () => { r.result.close(); ok(); }; r.onerror = () => ok(); r.onblocked = () => 0; })); await message(p, V); await C.pause(p, 600); await vider(p);
    await frappe(p, 'obsEP', 'Saisie dans l\'ancienne page'); await C.pause(p, 900); const m1 = await messages(p); await vider(p); await p.click('[data-act="statut"] >> nth=1'); await C.pause(p, 900); const m2 = await messages(p);
    R.ok(nb(m1, V) >= 1 && nb(m2, V) >= 1 && !m1.concat(m2).some(t => /Refaites/.test(t)), '26 : version plus récente ouverte ailleurs : le message revient à la saisie, puis au bouton ; vu : ' + JSON.stringify([m1, m2]));
  });
  await cas('26b', {}, async ({p, q, ids}) => {
    /* « Constat mis à jour depuis le croquis » n'est pas recouvert par « Relu… » */
    await C.ouvrirCroquis(p, {fond: false}); await dessiner(p, [C.P('W1', 'wc', 8, 8)]); await C.fermerCroquis(p); await va(q, adresse(ids, '/constat')); await recharger(q, '[data-act="c-croq-fill"]'); await q.click('[data-act="c-croq-fill"]'); await C.pause(q, 2300);
    await C.ouvrirCroquis(p, {dejaCommence: true}); await C.pause(p, 1300); await vider(q); await changer(p, [C.P('E1', 'evier', 5, 5)]); const ok = await attend(q, () => window.__toasts.some(t => /^Constat mis à jour depuis le croquis/.test(t)), null, 5000); await C.pause(q, 700); const m = await messages(q);
    R.ok(ok && /^Constat mis à jour/.test(m[m.length - 1]), '26b : le message du constat mis à jour reste affiché après la relecture ; vu : ' + JSON.stringify(m));
  });

  await cas('26c', {}, async ({p, q, ids}) => {
    /* croquis de position essayé (un trait, annulé) sur un dossier sans constat ; le constat est rempli à côté pendant ce temps : « Terminé » ne l'efface plus */
    const c = b => visite1(b, ids).constat, essai = async w => { await position(w, ids); await trait(w, .4); await quand(w, b => traits(b, ids) === 1); await w.click('#modal-root [data-ce="undo"]'); await C.pause(w, 900); return !!c(await base(w)) && !traits(await base(w), ids); };
    const e1 = await essai(p); await passer(p, q); await va(q, adresse(ids, '/constat')); await q.waitForSelector('[data-cf="observations"]'); await C.pause(q, 900); await q.fill('[data-cf="observations"]', NOTE); await quand(q, b => (c(b) || {}).observations === NOTE);
    await vider(p); await passer(q, p); await C.pause(p, 2200); const o = await ouvert(p, '.ce'); if (o) await p.click('#modal-root [data-ce="done"]'); await C.pause(p, 1300); let b = await base(p); const vu = await p.evaluate(() => (document.querySelector('[data-cf="observations"]') || {}).value);
    R.ok(e1 && o && (c(b) || {}).observations === NOTE && vu === NOTE, '26c : croquis de position vidé puis « Terminé » : le constat rempli à côté reste, en base et à l\'écran ; vu : ' + JSON.stringify([e1, o, (c(b) || {}).observations, vu, await messages(p)]));
    /* constat signé à côté pendant le même essai : le croquis de position se referme de lui-même, le constat signé reste */
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; delete v.constat; v.updatedAt = new Date().toISOString(); await T.DB.put('visites', v); }); await passer(p, q); await C.pause(q, 1300); await passer(q, p); await va(p, adresse(ids)); const e2 = await essai(p); await passer(p, q); await C.pause(q, 1300);
    await q.evaluate(async t => { const T = window.__VT, v = T.S.visites[0]; Object.assign(v.constat, {observations: t, soussigne: 'Nom Fictif', sigTech: 'data:image/png;base64,AAAA', signeLe: '2026-01-02T00:00:00.000Z'}); v.updatedAt = new Date().toISOString(); await T.DB.put('visites', v); }, NOTE);
    await vider(p); await passer(q, p); const f = await attend(p, () => !document.querySelector('#modal-root .ce'), null, 5000); await C.pause(p, 900); await va(p, adresse(ids)); await frappe(p, 'obsEP', EP); b = await quand(p, b => visite1(b, ids).obsEP === EP);
    R.ok(e2 && f && (c(b) || {}).signeLe === '2026-01-02T00:00:00.000Z' && c(b).observations === NOTE, '26c : constat signé à côté pendant l\'essai : croquis de position refermé, le constat signé reste après la saisie suivante ; vu : ' + JSON.stringify([e2, f, (c(b) || {}).signeLe, (c(b) || {}).observations, visite1(b, ids).obsEP, await messages(p)]));
    /* même essai fait des deux côtés : le croquis de position se referme de lui-même, sans rien écrire */
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; delete v.constat; v.updatedAt = new Date().toISOString(); await T.DB.put('visites', v); }); const e4 = await essai(p); await passer(p, q); await C.pause(q, 1300); await essai(q); const d4 = visite1(await base(q), ids).updatedAt;
    await vider(p); await passer(q, p); const f4 = await attend(p, () => !document.querySelector('#modal-root .ce'), null, 5000); await C.pause(p, 1300); b = await base(p); R.ok(e4 && f4 && !!c(b) && visite1(b, ids).updatedAt === d4, '26c : même essai des deux côtés : croquis de position refermé, rien d\'écrit par la relecture ; vu : ' + JSON.stringify([e4, f4, !!c(b), visite1(b, ids).updatedAt === d4]));
    await cacher(q, false); await q.click('#modal-root [data-ce="done"]'); await C.pause(q, 700); await va(p, adresse(ids)); await C.pause(p, 700);
    /* seul : un essai annulé ne laisse toujours aucun constat */
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; delete v.constat; v.updatedAt = new Date().toISOString(); await T.DB.put('visites', v); }); const e3 = await essai(p); await p.click('#modal-root [data-ce="done"]'); b = await quand(p, b => !c(b), 2500);
    R.ok(e3 && !c(b), '26c : essai annulé, sans autre saisie : aucun constat ne reste ; vu : ' + JSON.stringify([e3, !!c(b)]));
  });

  await cas('27', {dossiers: 2}, async ({p, q, ids}) => {
    /* gestes faits au même instant sur des objets différents : les deux gardés, rien à refaire */
    const i2 = {e: ids.e, v: await p.evaluate(() => window.__VT.S.visites[1].id)}, v2 = b => b.visites.find(v => v.id === i2.v); await anomalie(p, 'EU', 'Texte d\'origine'); await va(q, adresse(i2)); await recharger(q);
    const noter = async t => { await p.fill('[data-vf="observations"]', t); return quand(p, b => visite1(b, ids).observations === t, 1500); };
    await alInstant(q, '() => (' + taper + ')(["observations", "Note du dossier 2"])'); await noter('Note 1'); await faitGeste(q); let b = await quand(q, b => v2(b).observations === 'Note du dossier 2', 2000); await C.pause(q, 1500);
    R.ok(visite1(b, ids).observations === 'Note 1' && v2(b).observations === 'Note du dossier 2' && !nb(await messages(q), REFAIRE), '27 : saisie sur un autre dossier au même instant : les deux gardées ; vu : ' + JSON.stringify([visite1(b, ids).observations, v2(b).observations, await messages(q)]));
    await vider(q); await alInstant(q, "() => document.querySelectorAll('[data-act=\"statut\"]')[1].click()"); const s0 = v2(b).statut; await noter('Note 2'); await faitGeste(q); b = await quand(q, b => v2(b).statut !== s0, 2000); await C.pause(q, 1500); R.ok(v2(b).statut !== s0 && !nb(await messages(q), REFAIRE), '27 : bouton d\'un autre dossier au même instant : il agit ; statut : ' + v2(b).statut + ', ' + JSON.stringify(await messages(q)));
    /* même dossier : note dans l'un, texte de l'anomalie dans l'autre */
    await va(q, adresse(ids)); await q.waitForSelector('a.anom'); await q.click('a.anom'); await q.waitForSelector('[data-af="observation"]'); await C.pause(q, 1300); await vider(q); await alInstant(q, "() => { const e = document.querySelector('[data-af=\"observation\"]'); e.focus(); e.value = 'Texte repris'; e.dispatchEvent(new Event('input', {bubbles: true})); }"); await noter('Note 3'); await faitGeste(q);
    b = await quand(q, b => b.anomalies[0].observation === 'Texte repris', 2000); await C.pause(q, 1500); R.ok(b.anomalies[0].observation === 'Texte repris' && visite1(b, ids).observations === 'Note 3' && !nb(await messages(q), REFAIRE), '27 : note du dossier et texte de son anomalie au même instant : les deux gardés ; vu : ' + JSON.stringify([b.anomalies[0].observation, visite1(b, ids).observations, await messages(q)]));
  });
  await cas('27b', {}, async ({p, q, ids}) => {
    /* même croquis changé des deux côtés au même instant : le geste refusé l'est en entier, anomalie comprise ; une anomalie retirée par ce geste reste, avec sa photo */
    const NV = {visitable: 'non', cote: 'avant'}, D = C.P('D1', 'descente', 6, 3, NV); await C.ouvrirCroquis(p, {fond: false}); await C.injecter(p, {el: [C.P('W1', 'wc', 2, 3), D]}); await changer(p, []); let b = await quand(p, b => b.anomalies.length === 1 && b.plans.length === 1); const a0 = b.anomalies[0].id;
    await p.evaluate(async () => { const T = window.__VT, a = T.S.anoms[0]; await T.DB.put('photos', {id: 'ph-fictive', etudeId: a.etudeId, visiteId: a.visiteId, anomalieId: a.id, type: 'image/png', data: new Uint8Array([1, 2, 3]).buffer, w: 1, h: 1, createdAt: '2026-01-01T00:00:00.000Z'}); });
    await recharger(q); await C.ouvrirCroquis(q, {dejaCommence: true}); await C.pause(q, 1300); await vider(q); const autre = el => p.evaluate(e => { const ed = window.__vcEd, d = ed.etat.doc; d.el = d.el.concat([e]); d.rev = (d.rev || 0) + 1; ed.synchroniser(); ed.enregistrer(); }, el);
    await alInstant(q, "() => { const ed = window.__vcEd, d = ed.etat.doc; d.el = d.el.concat([" + JSON.stringify(C.P('D2', 'descente', 9, 3, NV)) + "]); d.rev = (d.rev || 0) + 1; ed.synchroniser(); ed.enregistrer(); }"); await autre(C.P('E1', 'evier', 5, 5)); await faitGeste(q); let m = await message(q, REFAIRE) && await croquisFerme(q); await C.pause(q, 900); b = await base(q);
    R.ok(m && b.anomalies.length === 1 && objets(b) === 'W1:wc,D1:descente,E1:evier', '27b : objet et anomalie du geste refusé : ni l\'un ni l\'autre en base ; anomalies : ' + b.anomalies.length + ', objets : ' + objets(b));
    await C.pause(q, 1500); await C.ouvrirCroquis(q, {dejaCommence: true}); await C.pause(q, 1300); await vider(q);
    await alInstant(q, "() => { const ed = window.__vcEd, d = ed.etat.doc; d.el = d.el.filter(e => e.id !== 'D1'); d.rev = (d.rev || 0) + 1; ed.synchroniser(); ed.enregistrer(); }"); await autre(C.P('E2', 'evier', 7, 5)); await faitGeste(q); m = await message(q, REFAIRE) && await croquisFerme(q); await C.pause(q, 900); b = await base(q); const id0 = (b.anomalies[0] || {}).id;
    R.ok(m && b.anomalies.length === 1 && id0 === a0 && b.photos.length === 1 && /D1:descente/.test(objets(b)), '27b : objet retiré par le geste refusé : son anomalie, que personne n\'a touchée, et sa photo restent ; ' + JSON.stringify([b.anomalies.length, id0 === a0, b.photos.length, objets(b)]));
    const vu = await q.evaluate(() => window.__VT.S.anoms.length); R.ok(vu === 1, '27b : et l\'affichage relu la montre ; vu : ' + vu);
    /* geste fait juste avant : son anomalie attend encore d'être écrite quand l'autre change le croquis (l'autre est prévenu par une clé d'essai) */
    await C.pause(q, 1500); await C.ouvrirCroquis(q, {dejaCommence: true}); await C.pause(q, 1300); await vider(q);
    await alInstant(p, "() => { const ed = window.__vcEd, d = ed.etat.doc; d.el = d.el.concat([" + JSON.stringify(C.P('E3', 'evier', 9, 5)) + "]); d.rev = (d.rev || 0) + 1; ed.synchroniser(); ed.enregistrer(); window.__VT.flushSaves(); }");
    await q.evaluate(e => { const ed = window.__vcEd, d = ed.etat.doc; d.el = d.el.concat([e]); d.rev = (d.rev || 0) + 1; ed.synchroniser(); ed.enregistrer(); localStorage.setItem('essai', '1'); }, C.P('D3', 'descente', 9, 3, NV)); m = await message(q, REFAIRE) && await croquisFerme(q); await C.pause(q, 900); b = await base(q);
    R.ok(m && b.anomalies.length === 1 && objets(b) === 'W1:wc,D1:descente,E1:evier,E2:evier,E3:evier', '27b : anomalie créée juste avant que l\'autre change le croquis : refusée avec son objet ; anomalies : ' + b.anomalies.length + ', objets : ' + objets(b));
    /* photo en cours : enregistrée, elle relit l'étude, croquis ouvert ; un geste juste avant, un autre juste après, avant que le croquis se referme
       (posé dès que la relecture l'a marqué : il peut se refermer aussitôt) */
    await C.pause(q, 1500); await va(q, adresse(ids, '/a/' + a0)); await q.waitForSelector('[data-act="photo-gal"]'); const png = await image(q);
    await q.evaluate(() => { const f = HTMLImageElement.prototype.decode; HTMLImageElement.prototype.decode = function(){ const i = this; return new Promise(ok => { window.__lacher = ok; }).then(() => f.call(i)); }; });
    await q.setInputFiles('#in-gallery', {name: 'image-fictive.png', mimeType: 'image/png', buffer: png}); await attend(q, () => !!window.__lacher); await va(q, adresse(ids)); await C.ouvrirCroquis(q, {dejaCommence: true}); await C.pause(q, 1300); await vider(q);
    await q.evaluate(([e, e2]) => { const pose = x => { const ed = window.__vcEd, d = ed.etat.doc; d.el = d.el.concat([x]); d.rev = (d.rev || 0) + 1; ed.synchroniser(); ed.enregistrer(); }; window.__fait = false; window.addEventListener('storage', () => { pose(e); window.__lacher(); }, {once: true}); const c = window.__VT.VC.ctx; let x = c.erreur; Object.defineProperty(c, 'erreur', {get: () => x, set: v => { x = v; if (v && !window.__fait) Promise.resolve().then(() => { pose(e2); window.__fait = true; }); }}); }, [C.P('D4', 'descente', 11, 3, NV), C.P('D5', 'descente', 13, 3, NV)]);
    await autre(C.P('E4', 'evier', 11, 5)); const g4 = await faitGeste(q), f4 = await message(q, REFAIRE) && await croquisFerme(q); await C.pause(q, 1300); b = await base(q); const v4 = await q.evaluate(() => window.__VT.S.anoms.length);
    R.ok(g4 && f4 && b.anomalies.length === 1 && v4 === 1 && /E3:evier,E4:evier$/.test(objets(b)), '27b : gestes faits juste avant et juste après la relecture, croquis pas encore refermé : à refaire, message ; ni objet ni anomalie, en base comme à l\'écran ; vu : ' + JSON.stringify([g4, f4, b.anomalies.length, v4, objets(b), await messages(q)]));
    R.ok(b.photos.length === 2 && ((b.anomalies[0] || {}).photos || []).length === 1, '27b : la photo est gardée, portée par son anomalie ; en base : ' + b.photos.length); if (await ouvert(p)) await C.fermerCroquis(p);
  });
  await cas('28', {}, async ({p, q, ids}) => {
    /* ce que le croquis laissait à arbitrer, puis la provenance de la boîte (« Reprendre du croquis » sans rien à reprendre) : gardés au dossier sans
       changer sa date ; la saisie suivante de l'autre affichage, relu avant, ne les efface pas */
    const EU = {res: 'EU'}, P = [C.P('w', 'wc', 0, 12), C.P('R1', 'regard', 0, 8), C.P('F', 'fosse', 0, 5), C.P('R3', 'regard', 0, 2)], I = C.index(P);
    await C.ouvrirCroquis(p, {fond: false}); await changer(p, P.concat([C.L('L1', 'tr', ['w', 'R1'], I, EU), C.L('La', 'tr', ['R1', 'F'], I, EU), C.L('Lb', 'tr', ['F', 'R3'], I, EU), C.L('Arr', 'tr', [[-5, 8], 'R1'], I, EU), C.L('Ls', 'tr', ['R3', [0, -2]], I, EU)]));
    await quand(p, b => objets(b).split(',').length === 9); await C.pause(q, 2500); await C.fermerCroquis(p); const t = visite1(await quand(p, b => (visite1(b, ids).croqArb || {}).n === 1, 3000), ids).croqArb;
    await q.fill('[data-vf="obsEP"]', EP); const v = visite1(await quand(q, b => visite1(b, ids).obsEP === EP), ids);
    R.ok((t || {}).n === 1 && v.obsEP === EP && pareil(v.croqArb, t), '28 : lecture de l\'arbitrage gardée par l\'application, puis saisie de l\'onglet : les deux en base ; vu : ' + JSON.stringify([t, v.croqArb, v.obsEP]));
    /* fosse retirée dans l'onglet : rien à arbitrer ; la lecture gardée, seule écrite à la fermeture du croquis, suit en base et dans l'application */
    await C.pause(q, 1300); await C.ouvrirCroquis(q, {dejaCommence: true}); await q.evaluate(() => { const ed = window.__vcEd, d = ed.etat.doc; d.el = d.el.filter(e => ['F', 'La', 'Lb'].indexOf(e.id) < 0); d.rev = (d.rev || 0) + 1; ed.synchroniser(); ed.enregistrer(); });
    await C.pause(p, 2500); await vider(p); await C.fermerCroquis(q); const t2 = visite1(await quand(q, b => (visite1(b, ids).croqArb || {}).n === 0, 3000), ids).croqArb; await C.pause(p, 2200); const mem = await p.evaluate(() => JSON.parse(JSON.stringify(window.__VT.S.visites[0].croqArb || null)));
    R.ok((t2 || {}).n === 0 && pareil(mem, t2) && !(await messages(p)).length, '28 : rien à arbitrer après l\'onglet : écrit, et repris par l\'application sans message ; vu : ' + JSON.stringify([t2, mem, await messages(p)]));
  });
  await cas('28b', {}, async ({p, q, ids}) => {
    const prov = v => ((v.constat || {}).croqAuto || {}).boite; await C.ouvrirCroquis(p, {fond: false}); await changer(p, [C.P('B', 'boite', -3, 0, {res: 'EU'}), C.P('Bp', 'boite', 3, 0, {res: 'EP'})]); await quand(p, b => objets(b).split(',').length === 2); await C.fermerCroquis(p);
    await va(p, adresse(ids, '/constat')); await p.waitForSelector('[data-cf="boite.teEU"]'); await C.pause(p, 700); await p.fill('[data-cf="boite.teEU"]', 'oui'); const v0 = visite1(await quand(p, b => !!visite1(b, ids).constat), ids); await C.pause(q, 2500);
    await p.click('[data-act="c-croq-fill"]'); const v1 = visite1(await quand(p, b => !!prov(visite1(b, ids)), 3000), ids); await C.pause(q, 2500); await q.fill('[data-vf="obsEP"]', EP); const v2 = visite1(await quand(q, b => visite1(b, ids).obsEP === EP), ids);
    R.ok(!prov(v0) && pareil(prov(v1), {}) && v1.updatedAt === v0.updatedAt && v2.obsEP === EP && pareil(prov(v2), {}), '28b : « Reprendre du croquis » sans rien à reprendre, puis saisie de l\'onglet : la provenance de la boîte reste ; vu : ' + JSON.stringify([prov(v0), prov(v1), prov(v2), v2.obsEP]));
  });
  await cas('29', {}, async ({p, q, ids}) => {
    /* l'autre vient d'écrire, sa marque n'est pas encore arrivée : son envoi noté reste, une saisie d'ici sur un dossier effacé est refusée */
    const NV = {visitable: 'non', cote: 'avant'}, vu = async () => { await C.pause(q, 2200); await vider(q); };
    await frappe(p, 'observations', 'Note 1'); await quand(p, b => visite1(b, ids).observations === 'Note 1'); await vu();
    await brut(p, 'visites', ids.v, "v => { v.envois = [{le: '2026-01-02T08:00:00.000Z', a: ['contact@exemple.org'], mode: 'direct'}]; return v; }"); await frappe(q, 'obsEP', EP); let b = await quand(q, b => visite1(b, ids).obsEP === EP);
    R.ok(envois(b, ids.v) === 'direct' && visite1(b, ids).obsEP === EP && !(await messages(q)).length, '29 : envoi noté par l\'autre, marque pas encore arrivée : la saisie d\'ici le garde ; vu : ' + JSON.stringify([envois(b, ids.v), visite1(b, ids).obsEP, await messages(q)]));
    /* frappe d'ici au moment où finit la lecture qui rapporte la note de l'autre */
    await C.pause(p, 1500); await vu(); await pendantLire(q, 'fin', '() => (' + taper + ')(["observations", "Texte tapé pendant la lecture"])'); await frappe(p, 'observations', 'Note 2'); await faitGeste(q); let m = await message(q, REFAIRE); await C.pause(q, 1300); b = await base(q); let l = await messages(q);
    R.ok(m && !nb(l, RELU) && visite1(b, ids).observations === 'Note 2' && (await ecran(q)).note === 'Note 2', '29 : frappe pendant la lecture : à refaire, message ; vu : ' + JSON.stringify([visite1(b, ids).observations, (await ecran(q)).note, l]));
    /* objet retiré du croquis pendant la lecture : son anomalie, encore dans ce qui est lu, ne revient pas */
    await C.ouvrirCroquis(q, {fond: false}); await C.injecter(q, {el: [C.P('D1', 'descente', 6, 3, NV)]}); await changer(q, []); await quand(q, b => b.anomalies.length === 1 && b.plans.length === 1); await C.pause(p, 1500); await vu();
    await pendantLire(q, 'debut', '() => { const ed = window.__vcEd, d = ed.etat.doc; d.el = []; d.rev = (d.rev || 0) + 1; ed.synchroniser(); ed.enregistrer(); }'); await frappe(p, 'observations', 'Note 3'); await faitGeste(q); await quand(q, b => !b.anomalies.length, 3000); await C.pause(q, 1800); b = await base(q); l = await messages(q); const n = await q.evaluate(() => window.__VT.S.anoms.length), o = await ouvert(q);
    R.ok(o && !n && !b.anomalies.length && visite1(b, ids).observations === 'Note 3' && !nb(l, REFAIRE), '29 : objet retiré du croquis pendant la lecture : son anomalie ne revient ni à l\'écran ni en base ; vu : ' + JSON.stringify([o, n, b.anomalies.length, visite1(b, ids).observations, l])); if (o) await C.fermerCroquis(q);
  });
  await cas('29b', {}, async ({p, q, ids}) => {
    /* premier objet du croquis, avec son anomalie, dessiné à l'instant où l'autre efface le dossier (marque pas encore arrivée) : ni l'un ni l'autre n'est écrit */
    const NV = {visitable: 'non', cote: 'avant'}; await frappe(p, 'observations', 'Note 1'); await quand(p, b => visite1(b, ids).observations === 'Note 1'); await C.pause(q, 2200); await C.ouvrirCroquis(q, {fond: false}); await C.pause(q, 600); await vider(q);
    await brut(p, 'visites', ids.v, '() => null'); await changer(q, [C.P('D1', 'descente', 6, 3, NV)]); const m = await message(q, REFAIRE) && await croquisFerme(q); await C.pause(q, 1500); const b = await base(q);
    R.ok(m && comptes(b) === '1/0/0/0/0', '29b : croquis commencé dans un dossier que l\'autre vient d\'effacer : rien n\'est écrit, croquis refermé, message ; en base : ' + comptes(b) + ', ' + JSON.stringify(await messages(q)));
  });
  await cas('30', {}, async ({p, q, ids}) => {
    /* croquis laissé ouvert dans l'onglet pendant que l'application complète une de ses anomalies : fiche de l'objet, puis « Contrôles » */
    const NV = {visitable: 'non', cote: 'avant'}, M = '#modal-root .vc '; await C.ouvrirCroquis(q, {fond: false}); await changer(q, [C.P('D1', 'descente', 6, 3, NV)]);
    const a0 = ((await quand(q, b => b.anomalies.length === 1)).anomalies[0] || {}), an = b => b.anomalies.find(a => a.id === a0.id) || {}, champ = k => M + 'textarea[data-a="recTxt"][data-id="' + a0.id + '"][data-k="' + k + '"]';
    const montre = (k, t) => attend(q, ([s, t]) => { const e = document.querySelector(s); return !!e && e.value === t; }, [champ(k), t], 4000);
    const versAnom = async () => { await passer(q, p); await C.pause(p, 1300); await va(p, adresse(ids, '/a/' + a0.id)); await p.waitForSelector('textarea[data-af="observation"]'); await C.pause(p, 500); };
    await q.evaluate(() => { window.__vcEd.selectionner('D1'); window.__vcEd.ouvrirPanneau('fiche'); }); await q.waitForSelector(champ('obs'));
    await versAnom(); const t1 = a0.observation + ', sous une terrasse en bois'; await p.fill('textarea[data-af="observation"]', t1); await quand(p, b => an(b).observation === t1); await C.pause(p, 700);
    await passer(p, q); let v = await montre('obs', t1); R.ok(v && await ouvert(q), '30 : fiche de l\'objet restée ouverte : le texte complété dans l\'autre fenêtre s\'y voit, croquis toujours ouvert ; vu : ' + await q.inputValue(champ('obs')));
    await q.fill(champ('obs'), await q.inputValue(champ('obs')) + ' (cour)'); await q.locator(champ('obs')).blur(); let b = await quand(q, b => /cour/.test(an(b).observation));
    R.ok(an(b).observation === t1 + ' (cour)', '30 : un mot ajouté ensuite dans le croquis garde le complément ; en base : ' + an(b).observation);
    await q.click(M + '[data-p="controles"]'); await q.waitForSelector(champ('preco')); await versAnom(); await p.fill('textarea[data-af="preconisation"]', 'Démonter la terrasse'); await quand(p, b => an(b).preconisation === 'Démonter la terrasse'); await C.pause(p, 700);
    await passer(p, q); v = await montre('preco', 'Démonter la terrasse'); R.ok(v, '30 : « Contrôles » resté ouvert : la préconisation de l\'autre fenêtre s\'y voit ; vu : ' + await q.inputValue(champ('preco')));
    /* aperçu du plan laissé ouvert : refait avec le texte de l'autre fenêtre */
    const imprime = (m, ms) => attend(q, m => { const s = window.__vcEd.etat.pp; try { return !!s && !s.calcul && !!s.rel && JSON.stringify(s.rel.pages).indexOf(m) >= 0; } catch (e){ return false; } }, m, ms || 6000);
    await q.evaluate(() => window.__vcEd.ouvrirApercu()); const w0 = await imprime('terrasse'); await versAnom(); await p.fill('textarea[data-af="observation"]', t1 + ' et une pergola'); await quand(p, b => /pergola/.test(an(b).observation)); await C.pause(p, 700);
    await passer(p, q); const w1 = await imprime('pergola'); R.ok(w0 && w1, '30 : aperçu du plan laissé ouvert : refait avec le texte de l\'autre fenêtre ; vu : ' + JSON.stringify([w0, w1])); await q.evaluate(() => window.__vcEd.fermerApercu()); await C.pause(q, 400);
    /* photo prise dans l'application, puis « Écartée » dans le croquis resté ouvert : la fenêtre dit qu'elle serait supprimée */
    const ecarter = M + '[data-a="dec"][data-v="ecartee"]', fen = () => q.evaluate(() => { const m = document.querySelector('#modal-root .vc .vc-modal'); return m ? m.textContent : ''; });
    const photo = async n => { await p.setInputFiles('#in-gallery', []).catch(() => 0); const [fc] = await Promise.all([p.waitForEvent('filechooser'), p.click('[data-act="photo-gal"]')]); await fc.setFiles({name: 'image-fictive.png', mimeType: 'image/png', buffer: await image(p)}); return quand(p, b => (an(b).photos || []).length === n); };
    await versAnom(); await photo(1); await C.pause(p, 700); await passer(p, q); await C.pause(q, 1500); await q.click(ecarter); await C.pause(q, 300); const f1 = await fen();
    R.ok(/Sa photo, dans le dossier, sera supprimée avec elle/.test(f1), '30 : « Écartée » après une photo prise dans l\'autre fenêtre : la photo est annoncée ; vu : ' + f1.slice(0, 160));
    /* cette fenêtre laissée ouverte pendant qu'une autre photo est prise : refermée sans rien retirer */
    await versAnom(); await photo(2); await C.pause(p, 700); await passer(p, q); await C.pause(q, 1500); const f2 = await fen(); b = await base(q);
    R.ok(!f2 && an(b).id === a0.id && b.photos.length === 2 && await ouvert(q), '30 : fenêtre « Retirer l\'anomalie » ouverte pendant ce temps : refermée, rien n\'est retiré ; vu : ' + JSON.stringify([f2.slice(0, 80), b.anomalies.length, b.photos.length]));
    await q.evaluate(() => { const m = document.querySelector('#modal-root .vc .vc-modal'); if (m) m.vcFermer(); }); await q.click(ecarter); await C.pause(q, 300); const f3 = await fen(); R.ok(/Ses 2 photos/.test(f3), '30 : touchée de nouveau, elle annonce les deux photos ; vu : ' + f3.slice(0, 120));
    /* descente rendue visitable : l'anomalie, touchée au dossier, y reste ; « Supprimer du dossier » compte aussi la photo prise là-bas ensuite */
    await q.evaluate(() => { const m = document.querySelector('#modal-root .vc .vc-modal'); if (m) m.vcFermer(); }); await changer(q, [C.P('D1', 'descente', 6, 3, {visitable: 'oui', cote: 'avant'})]); await q.waitForSelector(M + '[data-a="recSuppr"]');
    await versAnom(); await photo(3); await C.pause(p, 700); await passer(p, q); await C.pause(q, 1500); await q.click(M + '[data-a="recSuppr"]'); await C.pause(q, 300); const f4 = await fen(); b = await base(q);
    R.ok(/avec ses 3 photos/.test(f4) && b.photos.length === 3, '30 : « Supprimer du dossier » compte les photos de l\'autre fenêtre ; vu : ' + JSON.stringify([f4.slice(0, 160), b.photos.length]));
  });
  await cas('30b', {}, async ({p, q, ids}) => {
    /* écran partagé, saisie commencée dans le panneau du croquis : pas dérangée ; le même texte changé là-bas : refusée ; un autre champ : gardée */
    const NV = {visitable: 'non', cote: 'avant'}, M = '#modal-root .vc '; await C.ouvrirCroquis(q, {fond: false}); await changer(q, [C.P('D1', 'descente', 6, 3, NV)]);
    const a0 = ((await quand(q, b => b.anomalies.length === 1)).anomalies[0] || {}), an = b => b.anomalies.find(a => a.id === a0.id) || {}, champ = k => M + 'textarea[data-a="recTxt"][data-id="' + a0.id + '"][data-k="' + k + '"]';
    await cacher(p, false); await C.pause(p, 2000); await va(p, adresse(ids, '/a/' + a0.id)); await p.waitForSelector('textarea[data-af="observation"]'); await C.pause(p, 500);
    await q.click(M + '[data-p="controles"]'); await q.waitForSelector(champ('obs')); await q.click(champ('preco')); await q.keyboard.type('Rendre visitable depuis la rue');
    const t1 = a0.observation + ', sous une terrasse en bois'; await p.fill('textarea[data-af="observation"]', t1); await quand(p, b => an(b).observation === t1); await C.pause(q, 3000);
    let s = await q.evaluate(c => { const e = document.querySelector(c); return [document.activeElement === e, e ? e.value : null]; }, champ('preco')); R.ok(s[0] && /depuis la rue$/.test(s[1]), '30b : saisie en cours dans le croquis : ni fermée ni effacée ; vu : ' + JSON.stringify(s));
    await q.locator(champ('preco')).blur(); let b = await quand(q, b => /depuis la rue/.test(an(b).preconisation)); await C.pause(q, 600);
    R.ok(/depuis la rue$/.test(an(b).preconisation) && an(b).observation === t1 && await q.inputValue(champ('obs')) === t1, '30b : elle s\'enregistre, avec le texte de l\'autre fenêtre ; vu : ' + JSON.stringify([an(b).preconisation, an(b).observation, await q.inputValue(champ('obs'))]));
    await C.pause(p, 2500); await q.click(champ('obs')); await q.keyboard.press('End'); await q.keyboard.type(' (cour)'); const t2 = t1 + ', côté rue'; await p.fill('textarea[data-af="observation"]', t2); await quand(p, b => an(b).observation === t2); await C.pause(q, 3000);
    await q.locator(champ('obs')).blur(); await C.pause(q, 900); b = await base(q); const dit = await q.evaluate(() => document.querySelector('#modal-root .vc').textContent);
    R.ok(an(b).observation === t2 && await q.inputValue(champ('obs')) === t2 && dit.indexOf(REFAIRE) >= 0, '30b : même texte changé des deux côtés : celui de l\'autre fenêtre reste et se voit, message ; vu : ' + JSON.stringify([an(b).observation, await q.inputValue(champ('obs')), dit.indexOf(REFAIRE) >= 0]));
    await q.click(champ('obs')); await q.keyboard.press('End'); await q.keyboard.type(' (cour)'); await q.locator(champ('obs')).blur(); await C.pause(q, 300); await q.click(champ('obs')); await q.keyboard.press('End'); await q.keyboard.type(' bis'); await q.locator(champ('obs')).blur(); b = await quand(q, b => / bis$/.test(an(b).observation));
    R.ok(an(b).observation === t2 + ' (cour) bis', '30b : refaite, puis reprise encore : enregistrée ; en base : ' + an(b).observation);
  });
  await cas('30d', {}, async ({p, q, ids}) => {
    /* anomalie supprimée dans l'autre fenêtre pendant qu'on y écrit depuis le croquis : elle ne revit pas, rien ne tombe en erreur, c'est dit */
    const NV = {visitable: 'non', cote: 'avant'}, M = '#modal-root .vc '; await C.ouvrirCroquis(q, {fond: false}); await changer(q, [C.P('D1', 'descente', 6, 3, NV)]);
    const a0 = ((await quand(q, b => b.anomalies.length === 1)).anomalies[0] || {}), champ = M + 'textarea[data-a="recTxt"][data-id="' + a0.id + '"][data-k="preco"]';
    await cacher(p, false); await C.pause(p, 2000); await va(p, adresse(ids, '/a/' + a0.id)); await p.waitForSelector('[data-act="del-anom"]'); await C.pause(p, 500);
    await q.click(M + '[data-p="controles"]'); await q.waitForSelector(champ); await q.click(champ); await q.keyboard.type(' depuis la rue');
    await p.click('[data-act="del-anom"]'); await p.click('#modal-root button:has-text("Supprimer")'); await quand(p, b => !b.anomalies.length); await C.pause(q, 3000);
    if (await q.locator(champ).count()) await q.locator(champ).blur(); await C.pause(q, 1500); const b = await base(q), dit = await messages(q);
    R.ok(!b.anomalies.length && dit.some(t => /autre fenêtre/.test(t)), '30d : anomalie supprimée dans l\'autre fenêtre pendant une saisie ici : elle ne revit pas, message ; vu : ' + JSON.stringify([b.anomalies.length, await ouvert(q), dit]));
  });
  await cas('30e', {}, async ({p, ids}) => {
    /* un seul affichage : photo encore en cours quand le croquis s'ouvre ; finie, la carte de l'anomalie la compte et « Écartée » l'annonce */
    const NV = {visitable: 'non', cote: 'avant'}, M = '#modal-root .vc '; await C.ouvrirCroquis(p, {fond: false}); await changer(p, [C.P('D1', 'descente', 6, 3, NV)]);
    const a0 = ((await quand(p, b => b.anomalies.length === 1)).anomalies[0] || {}); await C.fermerCroquis(p); await va(p, adresse(ids, '/a/' + a0.id)); await p.waitForSelector('[data-act="photo-gal"]'); const png = await image(p);
    await p.evaluate(() => { const f = HTMLImageElement.prototype.decode; HTMLImageElement.prototype.decode = function(){ const i = this; return new Promise(ok => { window.__lacher = ok; }).then(() => f.call(i)); }; });
    await p.setInputFiles('#in-gallery', {name: 'image-fictive.png', mimeType: 'image/png', buffer: png}); await attend(p, () => !!window.__lacher); await va(p, adresse(ids)); await C.ouvrirCroquis(p, {dejaCommence: true}); await C.pause(p, 900);
    await p.click(M + '[data-p="controles"]'); await p.waitForSelector(M + '[data-a="dec"][data-v="ecartee"]'); await p.evaluate(() => window.__lacher()); const b = await quand(p, b => ((b.anomalies[0] || {}).photos || []).length === 1); await C.pause(p, 700);
    const carte = await p.textContent(M + '.vc-anom .vc-auto'); await p.click(M + '[data-a="dec"][data-v="ecartee"]'); await C.pause(p, 300); const f = await p.evaluate(() => { const m = document.querySelector('#modal-root .vc .vc-modal'); return m ? m.textContent : ''; });
    R.ok(b.photos.length === 1 && / · 1 photo/.test(carte) && /Sa photo, dans le dossier, sera supprimée avec elle/.test(f), '30e : photo finie croquis ouvert : comptée sur la carte, annoncée par « Écartée » ; vu : ' + JSON.stringify([b.photos.length, carte, f.slice(0, 140)]));
  });
  await cas('30c', {}, async ({p, q, ids}) => {
    /* « Écartée », « Annuler », texte complété dans l'autre fenêtre, « Rétablir », puis « Retenue » : le complément revient, pas la copie d'avant */
    const NV = {visitable: 'non', cote: 'avant'}, M = '#modal-root .vc '; await C.ouvrirCroquis(q, {fond: false}); await changer(q, [C.P('D1', 'descente', 6, 3, NV)]);
    const a0 = ((await quand(q, b => b.anomalies.length === 1)).anomalies[0] || {}), un = b => b.anomalies[0] || {}, dec = v => M + '[data-a="dec"][data-v="' + v + '"]';
    await q.click(M + '[data-p="controles"]'); await q.waitForSelector(dec('ecartee')); await q.click(dec('ecartee')); await quand(q, b => !b.anomalies.length); await q.click(M + '[data-a="annuler"]'); await quand(q, b => b.anomalies.length === 1); await C.pause(q, 900);
    await passer(q, p); await C.pause(p, 1500); const id = un(await base(p)).id; await va(p, adresse(ids, '/a/' + id)); await p.waitForSelector('textarea[data-af="observation"]'); await C.pause(p, 400);
    const t1 = a0.observation + ', sous une terrasse en bois'; await p.fill('textarea[data-af="observation"]', t1); await quand(p, b => un(b).observation === t1); await C.pause(p, 700); await passer(p, q); await C.pause(q, 1800);
    await q.click(M + '[data-a="refaire"]'); await C.pause(q, 900); if (!await q.locator(dec('retenue')).count()) await q.click(M + '[data-p="controles"]'); await C.pause(q, 400);
    const b1 = await base(q); await q.click(dec('retenue')); const b2 = await quand(q, b => b.anomalies.length === 1); await C.pause(q, 600);
    R.ok(!b1.anomalies.length && un(b2).observation === t1, '30c : anomalie écartée, rendue, complétée dans l\'autre fenêtre, écartée de nouveau puis retenue : son complément revient ; vu : ' + JSON.stringify([b1.anomalies.length, un(b2).observation]));
  });
  /* m257 (E5) : regard sans cunette ; la règle est réglée dans l'application (p), le croquis reste ouvert dans l'onglet (q). « À arbitrer » : l'anomalie
     sort du dossier */
  const VC = '#modal-root .vc ', BAR = VC + '.vc-pcorps [data-a="baremeReprendre"]', cunette = b => { const a = b.anomalies.find(x => /sans cunette/.test(x.observation)); return !a ? 'absente' : a.nc === false ? 'réserve' : 'non-conformité'; };
  const regler = async (p, v) => {
    if (await p.evaluate(() => location.hash) !== '#/reglages') await va(p, '#/reglages'); await p.waitForSelector('#nat-regles', {state: 'attached'});
    await p.evaluate(() => { document.getElementById('nat-regles').open = true; }); const s = '[data-bar="regles|cunette"] [data-act="bar-nat"][data-v="' + v + '"]'; await C.pause(p, 700); await p.click(s); await p.waitForSelector(s + '[aria-pressed="true"]');
  };
  const reglages = q => q.evaluate(s => { const b = document.querySelector(s); return !b ? 'absent' : (b.disabled ? 'inactif' : 'actif') + (/suit déjà/.test(b.parentNode.textContent) ? ', suit déjà' : ''); }, BAR);
  const question = q => q.evaluate(() => Array.from(document.querySelectorAll('#modal-root .vc .vc-modal')).map(m => Array.from(m.querySelectorAll('.vc-mliste li')).map(x => x.textContent).join(' / ')).join(' // '));
  const oui = async q => { await C.pause(q, 700); if (await question(q)) await q.click(VC + '.vc-modal [data-r="1"]'); await C.pause(q, 700); };
  const regard = async q => {
    const o = [C.P('W', 'wc', 0, 26), C.P('R1', 'regard', 0, 18, {cunette: 'non', tampon: 'fonte', acces: 'oui'}), C.P('B', 'boite', 0, 10, {res: 'EU'}), C.J('j', 0, 2)], I = C.index(o);
    await C.ouvrirCroquis(q, {fond: false}); await dessiner(q, o.concat([0, 1, 2].map(i => C.L('L' + i, 'tr', [o[i].id, o[i + 1].id], I)), [C.L('K', 'col', [[-6, 2], 'j', [6, 2]], I)])); return cunette(await quand(q, b => b.anomalies.length === 1));
  };
  const RES = /^Change de nature : A1 Regard EU : sans cunette, non-conformité → réserve$/, SORT = /^Sort du dossier : A1 Regard EU : sans cunette$/, NON = /^Change de nature : A1 Regard EU : sans cunette, réserve → non-conformité$/;
  await cas('31', {}, async ({p, q}) => {
    const n0 = await regard(q); await q.click(VC + '[data-p="reglages"]'); await C.pause(q, 300); const e0 = await reglages(q);
    await passer(q, p); await C.pause(p, 700); await passer(p, q); await C.pause(q, 900); const e1 = await reglages(q);
    R.ok(n0 === 'non-conformité' && e0 === 'inactif, suit déjà' && e1 === e0, '31 : aucun réglage changé : le bouton reste inactif au retour (témoin) ; vu : ' + JSON.stringify([n0, e0, e1]));
    await passer(q, p); await regler(p, 'reserve'); await passer(p, q); await C.pause(q, 900); const e2 = await reglages(q), n2 = cunette(await base(q));
    R.ok(e2 === 'actif' && n2 === n0, '31 : règle mise en réserve dans l\'application : au retour, « Reprendre » est actif, sans la phrase ; le dossier n\'a pas changé ; vu : ' + JSON.stringify([e2, n2]));
    if (e2 !== 'actif') return;
    await q.click(BAR); await C.pause(q, 300); const q3 = await question(q); await passer(q, p); await regler(p, 'arbitrer'); await passer(p, q); await C.pause(q, 900); await oui(q); const q4 = await question(q), n4 = cunette(await base(q)); await oui(q);
    const n5 = cunette(await quand(q, b => !b.anomalies.length, 3000)), e5 = await reglages(q);
    R.ok(RES.test(q3) && SORT.test(q4) && n4 === n0 && n5 === 'absente' && e5 === e0, '31 : réglage changé pendant la question : elle est posée de nouveau, et « Reprendre » donne le barème réglé ; vu : ' + JSON.stringify([q3, q4, n4, n5, e5]));
    /* base illisible à ce moment : le barème déjà lu reste, le bouton agit */
    await passer(q, p); await regler(p, 'reserve'); await passer(p, q); await C.pause(q, 900); const e6 = await reglages(q);
    await q.evaluate(() => { const D = window.__VT.DB, f = D.get; D.get = function(s, k){ return k === 'anomBareme' ? Promise.reject(new Error('refus fictif')) : f.apply(D, arguments); }; });
    await passer(q, p); await C.pause(p, 700); await passer(p, q); await C.pause(q, 900); const e7 = await reglages(q); await q.click(BAR); await oui(q); const n7 = cunette(await quand(q, b => cunette(b) === 'réserve', 3000));
    R.ok(e6 === 'actif' && e7 === e6 && n7 === 'réserve', '31 : lecture du réglage refusée : le barème déjà lu reste, « Reprendre » le donne ; vu : ' + JSON.stringify([e6, e7, n7]));
  });
  await cas('31b', {}, async ({p, q}) => {
    /* le croquis suit le barème d'origine ; rouvert après un premier réglage, il connaît celui-ci ; les suivants se font à côté, sans retour :
       avant l'ouverture du panneau, puis panneau ouvert (la fenêtre touchée reçoit « focus »), puis bouton touché sans même cet événement */
    await regard(q); await C.fermerCroquis(q); await regler(p, 'arbitrer'); await C.ouvrirCroquis(q, {dejaCommence: true}); await regler(p, 'reserve'); await q.click(VC + '[data-p="reglages"]'); await C.pause(q, 700);
    const e0 = await reglages(q); await q.click(BAR); await C.pause(q, 300); const l0 = await question(q); await oui(q); const n0 = cunette(await quand(q, b => cunette(b) === 'réserve', 3000)), e1 = await reglages(q);
    R.ok(e0 === 'actif' && RES.test(l0) && n0 === 'réserve' && e1 === 'inactif, suit déjà', '31b : réglage changé à côté du croquis ouvert : « Reprendre » donne le barème réglé, pas celui lu à l\'ouverture ; vu : ' + JSON.stringify([e0, l0, n0, e1]));
    await regler(p, 'arbitrer'); await q.evaluate(() => { window.dispatchEvent(new Event('focus')); }); await C.pause(q, 500); const e2 = await reglages(q);
    R.ok(e2 === 'actif', '31b : panneau resté ouvert, fenêtre touchée : « Reprendre » devient actif ; vu : ' + e2);
    if (e2 !== 'actif') return;
    await regler(p, 'nc'); await q.click(BAR); await C.pause(q, 300); const l3 = await question(q); await oui(q); const l4 = await question(q); await oui(q); const n4 = cunette(await quand(q, b => cunette(b) === 'non-conformité', 3000)), e4 = await reglages(q);
    R.ok(SORT.test(l3) && NON.test(l4) && n4 === 'non-conformité' && e4 === e1, '31b : réglage changé juste avant le toucher : la question est posée de nouveau, juste ; vu : ' + JSON.stringify([l3, l4, n4, e4]));
  });
  R.fin();
})();
