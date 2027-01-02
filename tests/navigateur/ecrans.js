// Écrans et exports de l'application (m250 ; défauts et décisions D1 à D8 de sa section, .claude/conception-mineurs.md), dans Chromium,
// sur des données fictives (« Étude fictive », « 12 rue Fictive », « Nom Fictif », 99000 Ville-Exemple). Scénarios, lançables seuls
// par --cas=T1,T4… :
//   T1 second toucher : chaque ligne, lien ou bouton qui change d'écran ou ouvre une fenêtre (liste CIBLES, et toutes les lignes visibles
//     de la liste des dossiers), touché deux fois au même endroit à 60, 150 ou 300 ms, au doigt ou à la souris, en 800 × 1280, 1280 × 800
//     et 390 × 844 : même état (adresse, fenêtres, base, fichiers) qu'un seul toucher. Écart et geste tournent d'une cible et d'une taille
//     à l'autre ; --complet : les six à chaque fois (environ huit minutes). Témoins : « + » d'un nombre touché cinq fois vite, puce
//     touchée deux fois, puces et cases voisines, flèche du croquis de position, vrai toucher 500 ms plus tard, clavier. Base lente
//     (chaque écriture retardée de 300 ms) : « Anomalie EU », « Créer l'étude » et « Valider » touchés deux fois n'agissent qu'une fois ;
//     une puce de motif du constat et deux cases des Réglages, elles, reviennent.
//   T2 installations du constat, dix largeurs. T3 case « Ajouter à mes anomalies types ». T4 Réglages quittés vite, à 0, 50 et 250 ms.
//   T5 catégorie d'une anomalie venue d'un type, « Automatique … » ; m263 (D6) : réécrite par la frappe seulement, pas par un type choisi en
//     v1.7.9, le croquis ou une mise à jour (T5 seul, avant m263 : 17/21 ; après : 21/21). T6 exports : dossiers du ZIP, technicien du plan, nom des photos,
//     tableau récapitulatif seul même si les photos sont illisibles, en-têtes en double, fiches et constats signés séparés (Q63 b : un
//     dossier absent n'y est pas). T7 étude ordinaire : mêmes exports que la v1.7.9 ; menu de l'étude, phrase sur le CSV (Q62 a).
//   T8 recherche de la liste. T9 phrases comptées, étude supprimée.
// Sur b616998 (avant m250) : 253/343 ; après : 343/343 (m263 : 351/351). Environ quatre minutes, trois pages à la fois.
// usage : node tests/navigateur/ecrans.js [-v] [--cas=T1,T2…] [--complet] [--app=<dossier>]
'use strict';
const C = require('./commun.js');
const R = C.rapport('ecrans');
const CHOIX = (process.argv.find(a => /^--cas=/.test(a)) || '').slice(6).toUpperCase().split(',').filter(Boolean), COMPLET = process.argv.includes('--complet');
const veut = t => !CHOIX.length || CHOIX.includes(t);
const dort = ms => new Promise(f => setTimeout(f, Math.max(0, ms)));
const E = '#/e/e1', V = n => E + '/v/v' + n;

async function cas(nom, fn){ try { await fn(); } catch (e){ R.ok(false, nom + ' : exception du test : ' + String(e && e.message || e).split('\n')[0]); } }
const egal = (nom, vu, att) => R.ok(JSON.stringify(vu) === JSON.stringify(att), nom + (JSON.stringify(vu) === JSON.stringify(att) ? '' : ' : ' + JSON.stringify(vu) + ' au lieu de ' + JSON.stringify(att)));

/* Étude fictive « e1 » écrite dans la base : o.nb dossiers « à visiter » (v0, v1…), champs de o.v[i] repris tels quels ; o.a : anomalies
   [dossier, champs] (a0, a1…) ; o.ph : photos [dossier, anomalie ou null (façade), type] ; o.e : champs de l'étude. */
const semer = (p, o) => p.evaluate(async o => {
  const T = window.__VT, t = '2026-12-10T08:00:00.000Z', vs = [], as = [], ph = [];
  const img = type => { const c = document.createElement('canvas'); c.width = 60; c.height = 40; const g = c.getContext('2d'); g.fillStyle = '#88a'; g.fillRect(0, 0, 60, 40);
    const b = atob(c.toDataURL(type).split(',')[1]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; };
  for (let i = 0; i < o.nb; i++) vs.push(Object.assign({id: 'v' + i, etudeId: 'e1', ordre: i, numero: String(i + 1), adresse: (12 + 2 * i) + ' rue Fictive', commune: '99000 Ville-Exemple', nom: 'Nom Fictif', tel: '', mail: '',
    domicile: '', domVille: '', rdv: '', refCad: '', demande: '', typeProp: '', nbLog: '', excel: [], statut: 'a_visiter', dateVisite: '', aucuneAnomalie: false, obsEP: '', obsEU: '', observations: '', createdAt: t, updatedAt: t}, (o.v || {})[i]));
  (o.a || []).forEach(([vi, x], i) => as.push(Object.assign({id: 'a' + i, etudeId: 'e1', visiteId: 'v' + vi, reseau: 'EU', observation: 'Observation fictive ' + i, preconisation: 'Travaux fictifs ' + i, localisation: 'façade arrière', photos: [],
    photoNonRequise: true, brouillon: false, createdAt: '2026-12-10T08:' + String(i).padStart(2, '0') + ':00.000Z', updatedAt: t}, x)));
  (o.ph || []).forEach(([vi, ai, type], i) => { const id = 'p' + i; ph.push(Object.assign({id, anomalieId: ai, visiteId: 'v' + vi, etudeId: 'e1', data: img(type), type, w: 60, h: 40, createdAt: t}, ai ? {} : {role: 'facade'}));
    if (ai) as.find(a => a.id === ai).photos.push(id); else vs[vi].facade = {pid: id, createdAt: t}; });
  await T.DB.put('etudes', Object.assign({id: 'e1', nom: 'Étude fictive', createdAt: t, updatedAt: t, lastExportAt: null, fiche: {}, source: null}, o.e));
  await T.DB.putMany('visites', vs); await T.DB.putMany('anomalies', as); await T.DB.putMany('photos', ph); T.S.etude = null;   /* relue au prochain affichage */
}, o);
/* écran h affiché par l'application (lien touché au clavier : jamais filtré), fenêtres d'avant fermées */
const aller = (p, h) => p.evaluate(async h => {
  const T = window.__VT, att = ms => new Promise(f => setTimeout(f, ms));
  for (let k = 0; k < 20 && document.querySelector('#modal-root .modal-back'); k++){ document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape'})); await att(60); }
  T.S.shownHash = ''; const a = document.createElement('a'); a.href = h; document.body.appendChild(a); a.click(); a.remove();
  for (let k = 0; k < 200 && T.S.shownHash !== h; k++) await att(25);
  if (T.S.shownHash !== h) throw new Error('écran ' + h + ' non affiché (' + T.S.shownHash + ')');
  await att(60);
}, h);
const vider = p => p.evaluate(async () => { await window.__VT.deleteEtudeData('e1'); window.__VT.S.etude = null; });
/* constat du dossier vi : créé par l'écran (réseau départemental), une installation de chaque réseau, signatures posées ; signé si o.signe */
async function constat(p, vi, o){
  o = o || {}; await aller(p, V(vi) + '/constat');
  await p.evaluate(async ([vi, o]) => {
    const T = window.__VT; await T.ACTIONS['c-set'](document.querySelector('[data-act="c-set"][data-k="reseau"][data-v="departemental"]'));
    const v = T.S.visites.find(x => x.id === 'v' + vi), c = v.constat, vus = {}, cv = document.createElement('canvas'); cv.width = 60; cv.height = 20;
    c.rows.forEach(r => { if (!vus[r.groupe]){ vus[r.groupe] = 1; r.nb = '1'; r.raccord = r.groupe === 'EP' ? 'EP_D' : 'EU_D'; r.methodes = ['visuel']; } });
    c.sigTech = c.sigProp = cv.toDataURL('image/png'); await T.DB.put('visites', v);
    if (o.signe) await T.ACTIONS['c-lock'](); else await T.render();
  }, [vi, o]);
  await C.pause(p, 300);
}

/* ---------- T1 : second toucher ---------- */
const TAILLES = [[800, 1280], [1280, 800], [390, 844]], ECARTS = [60, 150, 300], SORTES = ['doigt', 'souris'];
/* [écran, sélecteur, nom, préparation] ; dossier 0 : saisi à la main, deux anomalies, photo d'anomalie, façade ; 1 : à visiter ;
   2 : constat à signer ; 3 : constat signé ; 4 : croquis commencé */
const CIBLES = [
  ['#/', 'a.ecard', 'carte de l\'étude'], ['#/', '[data-href="#/import"]', 'Importer un tableau'], ['#/', '[data-act="etude-new"]', 'Créer une étude'],
  ['#/', '[data-href="#/bibliotheque"]', 'Anomalies types'], ['#/', '[data-href="#/reglages"]', 'Réglages'],
  ['#/import', '[data-act="back"]', 'Retour de l\'import'], ['#/import', '[data-act="etude-new"]', 'Créer une étude (import)'],
  ['#/import', '[data-act="create-etude"]', 'Créer l\'étude du tableau', 'tableau'],
  ['#/bibliotheque', '[data-act="back"]', 'Retour des anomalies types'], ['#/bibliotheque', '[data-act="biblio-new"]', 'Type EU'],
  ['#/bibliotheque', '[data-act="biblio-edit"]', 'Modifier un type'], ['#/bibliotheque', '[data-act="biblio-del"]', 'Supprimer un type'],
  ['#/reglages', '[data-act="back"]', 'Retour des réglages'], ['#/reglages', '[data-act="nat-origine"]', 'Revenir au barème d\'origine', 'details'],
  [E, '[data-act="back"]', 'Retour de l\'étude'], [E, '[data-act="etude-menu"]', 'Actions de l\'étude'], [E, '[data-act="v-new"]', 'Dossier (nouveau)'],
  [V(0), '[data-act="back"]', 'Retour du dossier'], [V(1), 'nav.pn a:first-child', 'dossier précédent'], [V(1), 'nav.pn a:last-child', 'dossier suivant'],
  [V(0), 'a[href$="/contact"]', 'fiche contact'], [V(0), '[data-act="facade-voir"]', 'photo de la façade'], [V(0), '[data-act="facade-rempl"]', 'Remplacer la façade'],
  [V(0), '[data-act="facade-del"]', 'Supprimer la façade'], [V(0), '[data-act="new-anom"][data-net="EU"]', 'Anomalie EU'], [V(1), '[data-act="new-anom"][data-net="EP"]', 'Anomalie EP'],
  [V(0), 'a.anom', 'première anomalie'], [V(0), 'a.anom:last-of-type', 'dernière anomalie'], [V(0), '[data-act="vc-ouvrir"]', 'Commencer le croquis'],
  [V(4), '[data-act="vc-ouvrir"]', 'Ouvrir le croquis'], [V(4), '[data-act="vc-apercu"]', 'Aperçu du plan'],
  [V(0), 'a[href$="/constat"]', 'Remplir le constat'], [V(0), 'a[href$="/fiche"]', 'Aperçu de la fiche'], [V(0), '[data-act="v-edit"]', 'Modifier le numéro ou l\'adresse'],
  [V(0), '[data-act="v-del"]', 'Supprimer le dossier'], [V(0), '[data-act="dl-fiche"]', 'Fiche PDF', 'fichier'],
  [V(0) + '/a/a0', '[data-act="back"]', 'Retour de l\'anomalie'], [V(0) + '/a/a0', '[data-act="pick-type"]', 'Choisir une anomalie type'], [V(0) + '/a/a0', '[data-act="view-photo"]', 'photo de l\'anomalie'],
  [V(0) + '/a/a0', '[data-act="del-anom"]', 'Supprimer l\'anomalie'], [V(0) + '/a/a0', '[data-act="validate-anom"]', 'Valider l\'anomalie'],
  [V(0) + '/contact', '[data-act="back"]', 'Retour de la fiche contact'], [V(0) + '/contact', '[data-act="ct-xls"]', 'Tableau (contact)'], [V(0) + '/contact', '.btn[href="' + V(0) + '"]', 'Retour au dossier (contact)'],
  [V(0) + '/fiche', '[data-act="back"]', 'Retour de la fiche'],
  [V(2) + '/constat', '[data-act="back"]', 'Retour du constat'], [V(2) + '/constat', '[data-act="c-xls"]', 'Tableau (constat)'], [V(2) + '/constat', 'a[href$="/contact"]', 'Modifier dans la fiche contact'],
  [V(2) + '/constat', '.btn[data-act="c-croquis"]', 'Dessiner le croquis'], [V(2) + '/constat', '[data-act="c-sign"]', 'Signer'], [V(2) + '/constat', '[data-act="c-addrow"]', 'Autre installation'],
  [V(2) + '/constat', '[data-act="c-lock"]', 'Valider le constat signé'], [V(2) + '/constat', '.btn[href="' + V(2) + '"]', 'Retour au dossier (constat)'], [V(2) + '/constat', '[data-act="c-delete"]', 'Supprimer le constat'],
  [V(3) + '/constat', '[data-act="c-unlock"]', 'Modifier (constat signé)'], [V(3) + '/constat', '[data-act="c-mail"]', 'Envoyer par mail'],
];

/* Dans la page : copie de la base (__garder), remise en place et écran voulu (__remettre), état comparable (__etat : adresse, titres des
   fenêtres, éditeur, filtre, fichiers enregistrés, ce qui a changé dans la base ; ni dates ni identifiants neufs), heures des clics (__clics) */
const outils = p => p.evaluate(() => {
  const T = window.__VT, NOMS = ['etudes', 'visites', 'anomalies', 'biblio', 'meta', 'photos', 'plans', 'fonds'], cle = n => n === 'meta' ? 'k' : n === 'plans' ? 'visiteId' : 'id';
  const net = x => JSON.stringify(x, (k, v) => /^(updatedAt|createdAt|lastUsed|usage|signeLe|maj|cree|modifie|data|xy)$/.test(k) || typeof v === 'string' && /^\d{4}-\d\d-\d\dT/.test(v) ? undefined : typeof v === 'string' ? sansId(v) : v);
  const connus = new Set(), sansId = s => s.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g, x => connus.has(x) ? x : 'neuf').replace(/\be[0-9a-z]{13}\b/g, 'objet');
  let copie = {}, nets = {};
  window.addEventListener('click', ev => { if (ev.detail) (window.__clics = window.__clics || []).push(ev.timeStamp); }, true);
  window.__garder = async () => { await T.flushSaves(); for (const n of NOMS) copie[n] = await T.DB.all(n);
    (JSON.stringify(Object.assign({}, copie, {photos: 0, fonds: 0})).match(/[0-9a-f]{8}-[0-9a-f-]{27}/g) || []).forEach(x => connus.add(x));
    for (const n of NOMS) nets[n] = new Map(copie[n].map(x => [x[cle(n)], net(x)])); };
  const ecarts = async () => { const l = []; for (const n of NOMS){ const vus = new Set();
    for (const x of await T.DB.all(n)){ const k = x[cle(n)], s = net(x); vus.add(k); if (nets[n].get(k) !== s) l.push([n, k, nets[n].has(k) ? 'changé' : 'ajouté', s]); }
    nets[n].forEach((s, k) => { if (!vus.has(k)) l.push([n, k, 'retiré', '']); }); } return l; };
  /* fenêtres fermées, base remise, écran h affiché (lien touché au clavier : jamais filtré) */
  window.__placer = async h => { const att = ms => new Promise(f => setTimeout(f, ms));
    for (let k = 0; k < 20 && document.querySelector('#modal-root .modal-back'); k++){ document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape'})); await att(50); }
    /* deux lectures de suite sans écart : le croquis finit de s'écrire après sa fermeture */
    for (let j = 0, vide = 0; vide < 2 && j < 40; j++){ await T.flushSaves(); const l = await ecarts(); vide = l.length || T.VC.ctx ? 0 : vide + 1;
      for (const [n, k, q] of l){ if (q !== 'ajouté') await T.DB.put(n, copie[n].find(x => x[cle(n)] === k)); else await T.DB.del(n, k); } if (vide < 2) await att(40); }
    T.S.etude = null; T.S.imp = null; T.S.autoPick = null; T.S.filter = 'toutes'; T.VC_RESUMES.clear(); window.__fichiers.length = 0;
    T.S.shownHash = ''; const a = document.createElement('a'); a.href = h; document.body.appendChild(a); a.click(); a.remove();
    for (let k = 0; k < 400 && T.S.shownHash !== h; k++) await att(10); await att(40); return T.S.shownHash === h; };
  window.__etat = async () => { await T.flushSaves(); const l = await ecarts();
    return {pret: T.S.shownHash === (location.hash || '#/'), h: sansId(location.hash || '#/'), fen: [...document.querySelectorAll('#modal-root .modal')].map(m => m.querySelector('.vc') ? 'éditeur' : (m.querySelector('.m-title') || m).textContent.trim().slice(0, 40)), filtre: T.S.filter, fichiers: window.__fichiers.length,
      base: l.map(x => x[0] + ' ' + x[2] + ' ' + (x[2] === 'ajouté' ? '' : x[1] + ' ') + x[3].slice(0, 1500)).sort()}; };
});
/* place d'un élément visible, où un toucher lui arrive (fx : fraction de sa largeur) */
const placeDe = (p, sel, o) => p.evaluate(async ([sel, o]) => {
  const e = document.querySelectorAll(sel)[o.i || 0]; if (!e) return null; if (!o.enPlace) e.scrollIntoView({block: 'center'});
  await new Promise(f => setTimeout(f, 60));   /* les vignettes d'une page juste affichée la font encore bouger */
  const r = e.getBoundingClientRect(), x = r.left + r.width * (o.fx || 0.5), y = r.top + r.height * (o.fy || 0.5), h = document.elementFromPoint(x, y);
  return h && (h === e || e.contains(h)) ? {x, y} : null;
}, [sel, o || {}]);
/* touchers au point q, l'un après l'autre aux écarts donnés (ms), envoyés sans attendre la page ; rend les écarts réels des clics reçus */
async function touchers(B, q, sorte, ecarts){
  const s = B.cdp, l = []; let t = 0; await B.p.evaluate(() => { window.__clics = []; });
  const un = (a, k) => sorte === 'doigt' ? [s.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [{x: a.x, y: a.y, id: 1}]}), s.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []})]
    : [s.send('Input.dispatchMouseEvent', {type: 'mousePressed', x: a.x, y: a.y, button: 'left', buttons: 1, clickCount: k}), s.send('Input.dispatchMouseEvent', {type: 'mouseReleased', x: a.x, y: a.y, button: 'left', buttons: 0, clickCount: k})];
  const t1 = Date.now(), pts = Array.isArray(q) ? q : null;
  for (let k = 0; k <= ecarts.length; k++){ if (k){ t += ecarts[k - 1]; await dort(t1 + t - Date.now()); } l.push(...un(pts ? pts[k] : q, pts ? 1 : k + 1)); }
  await Promise.all(l);
  return () => B.p.evaluate(() => (window.__clics || []).map((x, i, t) => i ? Math.round(x - t[i - 1]) : 0).slice(1));
}
/* état une fois l'écran affiché et la page au repos : trois lectures de suite identiques, à 80 ms ; att : attente d'abord (sortie longue) */
async function repos(p, att){
  let a = '', n = 0; await dort(att || 160);
  for (const t0 = Date.now(); ; await dort(80)){ const o = await p.evaluate(() => window.__etat()), b = JSON.stringify(o); n = b === a && o.pret ? n + 1 : 0; a = b; if (n >= 2 || Date.now() - t0 > 8000) return b; }
}
const court = s => { const o = JSON.parse(s); return o.h + (o.fen.length ? ' [' + o.fen.join(' / ') + ']' : '') + (o.fichiers ? ' ' + o.fichiers + ' fichier(s)' : '') + (o.base.length ? ' {' + o.base.map(x => x.slice(0, 60)).join(' ; ') + '}' : ''); };

async function ouvrirT1(taille){
  const N = await C.ouvrir({viewport: {width: taille[0], height: taille[1]}, fuseau: 'Europe/Paris'}), p = N.p, xl = i => [['N°', String(i + 1)], ['Nom', 'Nom Fictif'], ['Téléphone', '06 39 98 00 01']];
  await semer(p, {nb: 16, v: {0: {manuel: true, excel: xl(0), statut: 'visitee', dateVisite: '2026-12-10', tel: '06 39 98 00 01'}, 1: {excel: xl(1)}, 2: {statut: 'visitee', dateVisite: '2026-12-10', excel: xl(2)}, 3: {statut: 'visitee', dateVisite: '2026-12-10', mail: 'nom.fictif@exemple.org'}},
    a: [[0, {photoNonRequise: false}], [0, {reseau: 'EP'}]], ph: [[0, 'a0', 'image/jpeg'], [0, null, 'image/jpeg']]});
  await constat(p, 2); await constat(p, 3, {signe: true});
  await p.evaluate(async () => { const T = window.__VT, d = window.VCroquis.demoCroquis(); const doc = Object.assign(d, {visiteId: 'v4', etudeId: 'e1'}); await T.DB.put('plans', doc); T.S.etude = null; });
  await aller(p, E); await outils(p); await p.evaluate(() => window.__garder());
  return {N, p, cdp: await p.context().newCDPSession(p), nom: taille.join(' × ')};
}
/* base remise, écran affiché, préparé */
async function placer(B, c){
  if (!(await B.p.evaluate(h => window.__placer(h), c[0]))) throw new Error('écran ' + c[0] + ' non affiché');
  if (c[3] === 'tableau') await B.p.evaluate(async () => { const T = window.__VT; T.startImport('tableau-fictif.csv', new TextEncoder().encode('N° dossier;Adresse;Commune\r\n1;12 rue Fictive;99000 Ville-Exemple\r\n2;14 rue Fictive;99000 Ville-Exemple\r\n').buffer, 'create'); await T.render(); });
  if (c[3] === 'type') await B.p.check('#save-type');
  if (c[3] === 'details') await B.p.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; }));
}
async function toucheEtat(B, c, sorte, ecarts, o){
  for (let essai = 0; ; essai++){
    await placer(B, c); const q = await placeDe(B.p, c[1], o); if (!q) throw new Error(c[2] + ' : absent ou caché en ' + B.nom);
    const lire = await touchers(B, q, sorte, ecarts), e = await repos(B.p, c[3] === 'fichier' ? 1500 : 0), vrais = await lire();
    if (!ecarts.length || vrais.every(x => x < 400) || essai === 2) return {e, vrais};
  }
}

/* T1 : toutes les cibles à une taille ; seul : états après un seul toucher, pris par l'une des trois pages, attendus par les autres */
async function t1(taille, j, seul){
  const B = await ouvrirT1(taille); let deux = 0, faits = 0;
  const essai = async (c, i, un, o) => { const ko = [];
    for (const k of COMPLET ? [0, 1, 2, 3, 4, 5] : [(i + j) % 6]){ const s = SORTES[k % 2], r = await toucheEtat(B, c, s, [ECARTS[k % 3]], o); faits++; if (r.vrais.length) deux++; if (r.e !== un) ko.push(s + ' ' + ECARTS[k % 3] + ' ms (' + r.vrais + ') : ' + court(r.e)); }
    R.ok(!ko.length, 'T1 ' + c[2] + ', ' + B.nom + (ko.length ? ' : un toucher ' + court(un) + ' ; deux ' + ko.join(' | ') : '')); };
  try {
    for (let i = 0; i < CIBLES.length; i++) if (COMPLET || i % 3 === j) await cas('T1 ' + CIBLES[i][2] + ', un toucher, ' + B.nom, async () => { try { seul[i][j] = (await toucheEtat(B, CIBLES[i], SORTES[i % 2], [])).e; } finally { seul[i].f(seul[i][j]); } });
    for (let i = 0; i < CIBLES.length; i++) await cas('T1 ' + CIBLES[i][2] + ', ' + B.nom, async () => essai(CIBLES[i], i, COMPLET ? seul[i][j] : await seul[i].pr));
    /* chaque ligne visible de la liste, touchée à gauche, au milieu ou à droite */
    await placer(B, [E]); const n = await B.p.evaluate(() => [...document.querySelectorAll('.vrow')].filter(e => { const r = e.getBoundingClientRect(), h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return h && e.contains(h); }).length);
    R.ok(n >= 5, 'T1 liste des dossiers, ' + B.nom + ' : ' + n + ' lignes visibles');
    for (let i = 0; i < n; i++) await cas('T1 ligne ' + (i + 1) + ', ' + B.nom, async () => essai([E, '.vrow', 'ligne ' + (i + 1) + ' de la liste'], i, JSON.stringify({pret: true, h: V(i), fen: [], filtre: 'toutes', fichiers: 0, base: []}), {i, enPlace: true, fx: [0.25, 0.5, 0.8][i % 3]}));
    R.info(B.nom + ' : ' + faits + ' doubles touchers, second clic reçu ' + deux + ' fois');
    await cas('T1 témoins, ' + B.nom, async () => temoins(B, SORTES[j % 2]));
  } finally { seul.forEach(x => x.f()); await B.N.fermer(); }
  egal('T1 ' + B.nom + ', aucune erreur de la page', B.N.erreurs, []);
}
/* ce qui doit agir en touchant vite, à cette taille */
async function temoins(B, sorte){
  const p = B.p, dit = ', ' + sorte + ', ' + B.nom, cst = [V(2) + '/constat'];
  const rang = () => p.evaluate(() => { const r = window.__VT.S.visites.find(v => v.id === 'v2').constat.rows.find(x => x.groupe === 'EU'); return {id: r.id, nb: r.nb, m: r.methodes.slice().sort().join()}; });
  await placer(B, cst); const r0 = await rang(), de = (act, x) => '[data-act="' + act + '"][data-row="' + r0.id + '"]' + x;
  await touchers(B, await placeDe(p, de('c-nb', '[data-d="1"]')), sorte, [120, 120, 120, 120]); await repos(p);
  egal('T1 témoin, « + » touché cinq fois vite' + dit, (await rang()).nb, String(+r0.nb + 5));
  await placer(B, cst); await touchers(B, await placeDe(p, de('c-meth', '[data-m="visuel"]')), sorte, [150]); await repos(p);
  egal('T1 témoin, puce touchée deux fois vite : éteinte puis rallumée' + dit, (await rang()).m, r0.m);
  /* deux puces voisines, de part et d'autre de leur bord commun */
  await placer(B, cst); await placeDe(p, de('c-meth', '')); const deux = await p.evaluate(sel => { const l = [...document.querySelectorAll(sel)].map(e => [e.dataset.m, e.getAttribute('aria-pressed'), e.getBoundingClientRect()]);
    for (let i = 0; i + 1 < l.length; i++) if (l[i][1] === 'false' && l[i + 1][1] === 'false' && Math.abs(l[i][2].top - l[i + 1][2].top) < 2) return {m: [l[i][0], l[i + 1][0]], q: [{x: l[i][2].right - 7, y: l[i][2].top + 20}, {x: l[i + 1][2].left + 7, y: l[i][2].top + 20}]}; return null; }, de('c-meth', ''));
  await touchers(B, deux.q, sorte, [100]); await repos(p);
  egal('T1 témoin, deux puces voisines touchées vite' + dit, (await rang()).m, r0.m.split(',').concat(deux.m).sort().join());
  /* deux cases voisines (« Description »…) */
  await placer(B, cst); const cases = () => p.evaluate(() => [...document.querySelectorAll('[data-act="c-toggle"]')].map(e => e.getAttribute('aria-pressed') || e.getAttribute('aria-checked') || String(e.checked)));
  const av = await cases(), q0 = await placeDe(p, '[data-act="c-toggle"]', {i: 0}), q1 = await placeDe(p, '[data-act="c-toggle"]', {i: 1, enPlace: true});
  await touchers(B, [q0, q1], sorte, [100]); await repos(p); const ap = await cases();
  egal('T1 témoin, deux cases voisines touchées vite' + dit, ap.map((x, i) => x !== av[i]).slice(0, 3), [true, true, false]);
  /* flèche du croquis de position : un point par toucher */
  await placer(B, cst); await touchers(B, await placeDe(p, '.btn[data-act="c-croquis"]'), sorte, []); await p.waitForSelector('.ce .ce-chip.lab'); await C.pause(p, 600);
  const cache = await p.evaluate(() => !document.querySelector('.ce-rotate').hidden);
  if (!cache){
    await touchers(B, await placeDe(p, '.ce .ce-chip.lab'), sorte, []); await C.pause(p, 600); await touchers(B, await placeDe(p, '.ce .ce-cv'), 'souris', []); await p.waitForSelector('[data-ce="nudge"][data-v="1,0"]'); await C.pause(p, 600);
    const x = () => p.evaluate(() => { const l = window.__VT.S.visites.find(v => v.id === 'v2').constat.croquisV.items; return l[l.length - 1].x; }), x0 = await x();
    await touchers(B, await placeDe(p, '[data-ce="nudge"][data-v="1,0"]'), sorte, [120, 120, 120]); await C.pause(p, 300);
    egal('T1 témoin, flèche du croquis de position touchée quatre fois vite' + dit, Math.round((await x() - x0) * 10) / 10, 4);
  }
  /* vrai second toucher, 500 ms plus tard ; bouton activé au clavier (ici par un script) aussitôt après un toucher */
  egal('T1 témoin, « Dossier suivant » deux fois à 500 ms' + dit, JSON.parse((await toucheEtatA(B, [V(1), 'nav.pn a:last-child', 'suivant'], sorte, [500]))).h, V(3));
  await placer(B, [E]); await touchers(B, await placeDe(p, '.vrow'), sorte, []); await p.waitForFunction(h => window.__VT.S.shownHash === h, V(0));
  await p.evaluate(() => document.querySelector('a[href$="/contact"]').click()); await repos(p);
  egal('T1 témoin, un lien activé au clavier aussitôt après' + dit, await p.evaluate(() => location.hash), V(0) + '/contact');
  /* base lente (chaque écriture attend 300 ms) : commande sel de l'écran c touchée deux fois à 130 ms ; refait si la machine a trop espacé les deux touchers */
  const lent = async (c, sel) => { for (let essai = 0; ; essai++){
    await placer(B, c); const q = await placeDe(p, sel);
    await p.evaluate(() => { const D = window.__VT.DB, f = window.__run = D._run; window.__appels = 0;
      D._run = async function(st, mode){ if (mode === 'readwrite') await new Promise(g => setTimeout(g, 300)); return f.apply(D, arguments); }; });
    const lire = await touchers(B, q, sorte, [130]); await dort(1800); await p.evaluate(() => { window.__VT.DB._run = window.__run; }); const e = JSON.parse(await repos(p));
    if ((await lire()).every(x => x < 220) || essai === 2) return e;
  } };
  /* le même bouton, retouché avant la fin de son action, n'agit qu'une fois */
  for (const [c, sel, nom] of [[[V(1)], '[data-act="new-anom"][data-net="EU"]', 'Anomalie EU'], [['#/import', '', '', 'tableau'], '[data-act="create-etude"]', 'Créer l\'étude'], [[V(0) + '/a/a0', '', '', 'type'], '[data-act="validate-anom"]', 'Valider, type ajouté']])
    egal('T1 base lente, « ' + nom + ' » touché deux fois' + dit, (await lent(c, sel)).base.filter(x => / ajouté /.test(x) && !/^visites|^meta/.test(x)).length, 1);
  /* une puce ou une case à bascule agit les deux fois et revient, à l'écran comme dans la base ; la dernière est touchée par son texte */
  const regl = ['#/reglages', '', '', 'details'], motif = '[data-act="c-motif"][data-v="absent"]', aide = '[data-act="vc-aide"][data-k="glisser"]', actif = '[data-act="vc-actif"]';
  await p.evaluate(() => { const A = window.__VT.ACTIONS; ['c-motif', 'vc-aide', 'vc-actif'].forEach(k => { const f = A[k]; A[k] = function(){ window.__appels++; return f.apply(this, arguments); }; }); });
  for (const [c, sel, touche, nom, att] of [[cst, motif, motif, 'puce « Absence »', [2, 'false', 'visitee']], [regl, aide, aide, 'case « Tracer en glissant »', [2, true, true]], [regl, actif, 'label:has(' + actif + ') span', 'case « Utiliser le croquis »', [2, true, true]]]){
    await lent(c, touche);
    egal('T1 base lente, ' + nom + ' touchée deux fois : actions, à l\'écran, dans la base' + dit, await p.evaluate(async sel => {
      const D = window.__VT.DB, e = document.querySelector(sel), r = await D.get('meta', 'croquisConfig'), k = Object.assign({aides: {}}, r && r.v);
      return [window.__appels].concat(e.type !== 'checkbox' ? [e.getAttribute('aria-pressed'), (await D.get('visites', 'v2')).statut] : [e.checked, e.dataset.k ? k.aides[e.dataset.k] : k.actif]); }, sel), att);
  }
}
const toucheEtatA = async (B, c, sorte, ecarts) => { await placer(B, c); await touchers(B, await placeDe(B.p, c[1]), sorte, ecarts); return repos(B.p); };

/* ---------- T2 : installations du constat dans un volet étroit ---------- */
async function t2(p){
  await semer(p, {nb: 4}); await constat(p, 0);
  for (const [l, n] of [[700, 2], [701, 4], [959, 4], [960, 2], [1024, 2], [1094, 2], [1095, 2], [1123, 2], [1124, 4], [1280, 4]]){
    await p.setViewportSize({width: l, height: 900}); await C.pause(p, 700);
    const m = await p.evaluate(() => { const v = document.querySelector('#dp') || document.querySelector('#main'), r = v.getBoundingClientRect(), I = [...document.querySelectorAll('.inst')], d = r.left + v.clientWidth;
      return {n: I.length, mot: document.querySelectorAll('.inst .tag-auto').length, col: [...new Set(I.map(e => getComputedStyle(e).gridTemplateColumns.split(' ').length))], hors: I.reduce((s, e) => s + [...e.querySelectorAll('button,select,input,.tag-auto')].filter(b => { const x = b.getBoundingClientRect(); return x.right > d + 0.5 || x.left < r.left; }).length, 0), glisse: v.scrollWidth - v.clientWidth}; });
    R.ok(m.n > 5 && m.mot > 0, 'T2 ' + l + ' px : ' + m.n + ' installations affichées, « proposé » sur ' + m.mot);
    egal('T2 ' + l + ' px : colonnes, boutons et « proposé » hors du volet, glissé de côté', [m.col, m.hors, m.glisse], [[n], 0, 0]);
  }
  await p.setViewportSize({width: 800, height: 1280});
}

/* ---------- T3 : case « Ajouter à mes anomalies types » ---------- */
async function t3(p){
  await semer(p, {nb: 2, a: Array.from({length: 10}, () => [0, {}])});
  const type = i => p.evaluate(async i => (await window.__VT.DB.all('biblio')).filter(x => x.observation === 'Observation fictive ' + i).map(x => x.reseau).join(), i);
  const coche = () => p.evaluate(() => { const c = document.querySelector('#save-type'); return !!c && c.checked; });
  const ouvre = async i => { await p.setViewportSize({width: 800, height: 1280}); await C.pause(p, 300); await aller(p, V(0) + '/a/a' + i); };
  const valide = async () => { await p.click('[data-act="validate-anom"]'); await p.waitForFunction(h => window.__VT.S.shownHash === h, V(0)); await C.pause(p, 550); };
  const net = n => p.click('[data-act="set-net"][data-v="' + n + '"]'), tourne = () => p.setViewportSize({width: 1280, height: 800});
  const G = [['EP touché', () => net('EP'), 'EP'], ['EP puis EU touchés', async () => { await net('EP'); await C.pause(p, 600); await net('EU'); }, 'EU'], ['écran tourné', tourne, 'EU'],
    ['écran tourné et remis', async () => { await tourne(); await C.pause(p, 600); await p.setViewportSize({width: 800, height: 1280}); }, 'EU'],
    ['photo ajoutée', async () => p.setInputFiles('#in-gallery', {name: 'fictive.png', mimeType: 'image/png', buffer: Buffer.from((await p.evaluate(() => { const c = document.createElement('canvas'); c.width = c.height = 20; return c.toDataURL('image/png'); })).split(',')[1], 'base64')}), 'EU'],
    ['installation choisie', () => p.selectOption('[data-af="installation"]', {index: 3}), 'EU']];
  for (let i = 0; i < G.length; i++) await cas('T3 ' + G[i][0], async () => {
    await ouvre(i); await p.check('#save-type'); await G[i][1](); await C.pause(p, 700); const c = await coche(); await valide();
    egal('T3 case cochée, ' + G[i][0] + ', puis « Valider » : case, type ajouté', [c, await type(i)], [true, G[i][2]]);
  });
  await cas('T3 suite', async () => {
    await ouvre(6); const apres = await coche(); await p.check('#save-type'); await p.click('[data-act="back"]'); await p.waitForFunction(h => window.__VT.S.shownHash === h, V(0)); await C.pause(p, 550);
    await ouvre(6); const rouverte = await coche(); await valide();
    egal('T3 anomalie suivante, puis quittée case cochée et rouverte : case vide, rien d\'ajouté', [apres, rouverte, await type(6)], [false, false, '']);
    await ouvre(7); await p.check('#save-type'); await net('EP'); await C.pause(p, 600); await p.uncheck('#save-type'); await tourne(); await C.pause(p, 700); const c = await coche(); await valide();
    egal('T3 case décochée, puis écran tourné : reste vide, rien d\'ajouté', [c, await type(7)], [false, '']);
  });
}

/* ---------- T4 : Réglages quittés vite ---------- */
async function t4(p){
  const lire = () => p.evaluate(async () => { const r = await window.__VT.DB.get('meta', 'mailConfig'); return r ? r.v : null; });
  const taper = (k, x, fin) => p.evaluate(([k, x, fin]) => { const e = document.querySelector('[data-mc="' + k + '"]'); e.focus(); e.value = x; e.dispatchEvent(new InputEvent('input', {bubbles: true}));
    if (fin) { const f = () => fin[0] === 'recharge' ? location.reload() : document.querySelector(fin[0]).click(); if (fin[1]) setTimeout(f, fin[1]); else f(); } }, [k, x, fin]);
  const pret = async () => { await p.waitForFunction(() => window.__VT && window.__VT.S && window.__VT.S.shownHash === '#/reglages', null, {timeout: 20000}); await C.pause(p, 200); };
  await aller(p, '#/reglages'); await aller(p, '#/'); egal('T4 Réglages ouverts puis quittés : rien d\'écrit', await lire(), null);
  for (const d of [0, 50, 250]){
    await aller(p, '#/reglages'); await taper('nom', 'Nom Fictif A' + d, ['[data-act="back"]', d]); await C.pause(p, 900);
    egal('T4 frappe puis « Retour » à ' + d + ' ms : gardée', ((await lire()) || {}).nom, 'Nom Fictif A' + d);
    await aller(p, '#/reglages'); await taper('signature', 'Nom Fictif\nB' + d); await dort(d); await p.setViewportSize({width: 1280, height: 800}); await C.pause(p, 900);
    egal('T4 frappe puis écran tourné à ' + d + ' ms : à l\'écran et dans la base', [await p.inputValue('[data-mc="signature"]'), ((await lire()) || {}).signature], ['Nom Fictif\nB' + d, 'Nom Fictif\nB' + d]);
    await p.setViewportSize({width: 800, height: 1280}); await C.pause(p, 500);
    await aller(p, '#/reglages'); await taper('copie', 'copie' + d + '@exemple.org', ['recharge', d]); await dort(d + 400); await pret();
    egal('T4 frappe puis page rechargée à ' + d + ' ms : gardée', ((await lire()) || {}).copie, 'copie' + d + '@exemple.org');
  }
  await aller(p, '#/reglages'); await taper('objet', 'Objet fictif'); await taper('nom', 'Nom Fictif C', ['[data-act="mail-defaut"]', 0]); await C.pause(p, 900); const c = (await lire()) || {};
  egal('T4 « Rétablir l\'objet et le message » aussitôt après une frappe : le nom tapé reste, l\'objet est rétabli', [c.nom, /fictif/.test(c.objet), await p.inputValue('[data-mc="nom"]')], ['Nom Fictif C', false, 'Nom Fictif C']);
}

/* ---------- T5 : catégorie d'une anomalie, « Automatique … » ---------- */
async function t5(p){
  await semer(p, {nb: 2, a: Array.from({length: 17}, (_, i) => [0, i < 16 ? {observation: '', preconisation: ''} : {observation: 'Défaut fictif ancien', categorie: 'drainage'}])});
  /* trois types : t1 rangé à la main dans « Canalisations » (ses mots : « Regards et tampons »), t2 dont les mots ne disent rien, t3 rangé à la main dans « Regards et tampons » (ses mots : « Canalisations ») */
  await p.evaluate(() => window.__VT.DB.putMany('biblio', [['t1', 'Regard fictif sans fond', 'canal'], ['t2', 'Défaut fictif numéro deux', 'drainage'], ['t3', 'Fuite fictive au raccord', 'regard']].map(x => ({id: x[0], reseau: 'EU', observation: x[1], preconisation: 'Travaux fictifs', categorie: x[2], usage: 0, createdAt: '2026-12-10T08:00:00.000Z', updatedAt: '2026-12-10T08:00:00.000Z'}))));
  const cat = i => p.evaluate(async i => { const T = window.__VT; await T.flushSaves(); T.S.etude = null; await T.render(); const l = T.etudeCsv(T.S.etude, T.S.visites, T.S.anoms).split('\r\n').map(x => x.split(';')), k = l[0].indexOf('Catégorie'); return l[1 + i][k]; }, i);
  const choisir = async (i, t) => { await aller(p, V(0) + '/a/a' + i); await p.click('[data-act="pick-type"]'); await p.waitForSelector('#modal-root [data-m="pick"]'); await C.pause(p, 550); await p.fill('#m-q', {t1: 'regard fictif', t2: 'numero deux', t3: 'fuite fictive'}[t]); await p.click('#modal-root [data-id="' + t + '"]');
    await p.waitForFunction(() => !document.querySelector('#modal-root .modal') && document.querySelector('[data-af="observation"]').value); await C.pause(p, 550); };
  const S5 = [['t1', null, 'Canalisations', 'type gardé'], ['t1', 'Regard fictif sans fond, côté rue', 'Canalisations', 'type annoté'], ['t1', 'À voir :  REGARD   fictif\nsans fond', 'Canalisations', 'casse, espaces et accents'],
    ['t1', 'Regards fictif sans fond', 'Regards et tampons', 'corrigé d\'une lettre, les mots disent une catégorie'], ['t2', 'Défaut fictif numéro douze', 'Drainage', 'corrigé, les mots ne disent rien'],
    ['t1', 'Descente fictive non visitable', 'Descentes EP', 'réécrit'], ['t2', 'Grille fictive bouchée', 'Grilles et siphons', 'réécrit (second type)'], ['t2', 'Autre défaut fictif', 'Drainage', 'réécrit, les mots ne disent rien']];
  for (let i = 0; i < S5.length; i++) await cas('T5 ' + S5[i][3], async () => { await choisir(i, S5[i][0]); if (S5[i][1]) await p.fill('[data-af="observation"]', S5[i][1]); egal('T5 ' + S5[i][3] + ' : catégorie de l\'export', await cat(i), S5[i][2]); });
  /* m263 (D6) : seule une frappe dans cette application retire à l'anomalie la catégorie de son type. Un texte changé ailleurs garde la catégorie enregistrée : la v1.7.9 garde catTexte, qu'elle ne
     connaît pas, sans l'écrire ni l'ôter quand on y choisit un type */
  const ailleurs = (i, t) => p.evaluate(async ([i, t]) => { const T = window.__VT; await T.flushSaves(); const b = await T.DB.get('biblio', t), a = await T.DB.get('anomalies', 'a' + i); ['observation', 'preconisation', 'reseau', 'categorie'].forEach(k => { a[k] = b[k]; }); await T.DB.put('anomalies', a); T.S.etude = null; }, [i, t]);
  const ecrire = async (i, x) => { await aller(p, V(0) + '/a/a' + i); await p.fill('[data-af="observation"]', x); };
  const note = i => p.evaluate(async i => { const T = window.__VT; await T.flushSaves(); const x = (await T.DB.get('anomalies', 'a' + i)).catReecrit; return x === undefined ? null : x; }, i);
  await cas('T5 texte changé ailleurs', async () => {
    await choisir(12, 't1'); await ailleurs(12, 't3'); egal('T5 type choisi ici, puis un autre choisi en v1.7.9 : catégorie enregistrée', await cat(12), 'Regards et tampons');
    await ecrire(12, 'Fuite fictive au raccord, côté rue'); egal('T5 ce second type retouché ensuite ici : catégorie enregistrée', await cat(12), 'Regards et tampons');
    await choisir(13, 't1'); await p.fill('[data-af="observation"]', 'Descente fictive non visitable'); await ailleurs(13, 't3'); egal('T5 type réécrit ici, puis un autre choisi en v1.7.9 : catégorie enregistrée', await cat(13), 'Regards et tampons');
    const vus = [], notes = []; await choisir(14, 't1'); for (const x of ['', 'Descente fictive', 'Regard fictif sans fond', 'Descente  FICTIVE']){ await ecrire(14, x); vus.push(await cat(14)); notes.push(await note(14)); }
    egal('T5 type effacé, réécrit, remis, réécrit : catégorie des mots dès que le texte du type n\'y est plus et qu\'ils en disent une', vus, ['Canalisations', 'Descentes EP', 'Canalisations', 'Descentes EP']);
    await aller(p, V(0) + '/a/a14'); await p.click('[data-act="pick-type"]'); await p.waitForSelector('#modal-root [data-m="pick"]'); await C.pause(p, 550); await p.fill('#m-q', 'fuite fictive'); await p.click('#modal-root [data-id="t3"]');
    await p.waitForFunction(() => /Remplacer le texte/.test(document.querySelector('#modal-root').textContent)); await C.pause(p, 550); await p.click('#modal-root .btn.primary'); await p.waitForFunction(() => !document.querySelector('#modal-root .modal')); await C.pause(p, 550);
    egal('T5 type réécrit, puis un autre type choisi ici : la sienne', await cat(14), 'Regards et tampons'); notes.push(await note(14));
    egal('T5 texte réécrit : noté, oublié quand celui du type revient ou qu\'un type est choisi', notes, ['', 'Descente fictive', null, 'Descente  FICTIVE', null]);
    await ecrire(15, 'Texte fictif'); await ailleurs(15, 't3'); await ecrire(15, 'Descente fictive'); egal('T5 type choisi en v1.7.9 sur un texte tapé ici, puis réécrit : catégorie enregistrée, comme avant m250', await cat(15), 'Regards et tampons');
    await ecrire(16, 'Descente fictive'); egal('T5 anomalie d\'avant m250 (catégorie sans texte de type), réécrite : catégorie enregistrée', await cat(16), 'Drainage');
  });
  await cas('T5 nouveau type', async () => {
    await choisir(8, 't1'); await p.fill('[data-af="observation"]', 'Descente fictive numéro huit'); await p.check('#save-type'); await p.click('[data-act="validate-anom"]'); await p.waitForFunction(h => window.__VT.S.shownHash === h, V(0)); await C.pause(p, 400);
    egal('T5 type réécrit puis ajouté aux anomalies types : catégorie du nouveau type', await p.evaluate(async () => (await window.__VT.DB.all('biblio')).filter(x => x.observation === 'Descente fictive numéro huit').map(x => x.categorie)), ['descente']);
    await aller(p, V(0) + '/a/a9'); await p.fill('[data-af="observation"]', 'Descente fictive'); egal('T5 témoin, texte tapé sans type : d\'après les mots', await cat(9), 'Descentes EP');
  });
  await cas('T5 catégorie choisie à la main', async () => {
    await aller(p, '#/bibliotheque'); await p.click('[data-act="biblio-edit"][data-id="t2"]'); await p.waitForSelector('#m-cat'); await p.selectOption('#m-cat', 'ventilation'); await p.fill('#m-obs', 'Descente fictive numéro deux'); await C.pause(p, 500); await p.click('#modal-root .btn.primary'); await C.pause(p, 600);
    egal('T5 catégorie choisie à la main dans les anomalies types : reste, quel que soit le texte', await p.evaluate(async () => { const t = await window.__VT.DB.get('biblio', 't2'); return [t.observation, t.categorie]; }), ['Descente fictive numéro deux', 'ventilation']);
  });
  await cas('T5 « Automatique … »', async () => {
    /* constat commencé, un évier et un WC comptés : seules les lignes comptées reçoivent une anomalie */
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; v.constat = T.constatEval(v, []).c; v.constat.rows.forEach(r => { if (r.id === 'evier' || r.id === 'wc') r.nb = '1'; }); await T.DB.put('visites', v); });
    await aller(p, V(0) + '/a/a10'); const auto = () => p.evaluate(() => document.querySelector('[data-af="installation"] option').textContent), vus = [await auto()];
    for (const t of ['Évier fictif : rejet au réseau EP', 'Défaut fictif', 'WC fictif']){ await p.fill('[data-af="observation"]', t); vus.push(await auto()); }
    await p.evaluate(async () => { const T = window.__VT; await T.flushSaves(); await T.render(); }); vus.push(await auto());
    egal('T5 « Automatique … » suit le texte tapé', vus.map(x => x.replace(/^Automatique(, | : )/, '')), ['aucune trouvée', 'Évier', 'aucune trouvée', 'WC', 'WC']);
  });
}

/* ---------- T6 : exports ; T7 : étude ordinaire ; D7 : le CSV et l'export Excel ---------- */
/* ce que l'application enregistre, et chaque PDF qu'elle finit : titre, pages, textes écrits */
const capter = p => p.evaluate(() => {
  const J0 = window.jspdf.jsPDF, W = function(){ const d = new J0(...arguments), o = {titre: '', pages: 1, t: []}; let fini = false;
    const env = (n, f) => { const g = d[n]; d[n] = function(){ f.apply(null, arguments); return g.apply(d, arguments); }; };
    env('text', t => o.t.push([].concat(t).join(' '))); env('setProperties', x => { o.titre = x.title || ''; }); env('addPage', () => { o.pages++; }); env('output', () => { if (!fini){ fini = true; window.__pdf.push(o); } }); return d; };
  W.API = J0.API; window.jspdf.jsPDF = W; window.__pdf = []; window.__sorties = [];
  window.__VT_SAVE = async (b, n) => { window.__sorties.push([n, new Uint8Array(await b.arrayBuffer())]); return true; };
});
/* sorties faites depuis la dernière lecture : f [{nom ; noms (d'un ZIP), xlsx {feuille: lignes}, csv, json (sauvegarde)}], pdf */
const sorties = p => p.evaluate(async () => {
  const X = window.XLSX, f = [], feuilles = u => { const wb = X.read(u, {type: 'array'}), o = {}; wb.SheetNames.forEach(n => { o[n] = X.utils.sheet_to_json(wb.Sheets[n], {header: 1, defval: ''}); }); return o; }, texte = u => new TextDecoder('utf-8', {ignoreBOM: true}).decode(u);
  for (const [nom, u] of window.__sorties.splice(0)){ const o = {nom}; f.push(o);
    if (/\.xlsx$/.test(nom)) o.xlsx = feuilles(u); if (/\.csv$/.test(nom)) o.csv = texte(u); if (!/\.zip$/.test(nom)) continue;
    const z = await window.JSZip.loadAsync(u); o.noms = Object.keys(z.files).filter(n => !z.files[n].dir);
    for (const n of o.noms){ const x = async () => z.file(n).async('uint8array'); if (/\.xlsx$/.test(n)) o.xlsx = feuilles(await x()); if (/\.csv$/.test(n)) o.csv = texte(await x()); if (/sauvegarde\.json$/.test(n)) o.json = JSON.parse(texte(await x())); } }
  return {f, pdf: window.__pdf.splice(0)};
});
/* menu de l'étude, le choix c ; o : réglages de la fenêtre « Exporter les fiches PDF » ; garde : le fichier reste dans la page (__zip) */
async function menu(p, c, o, garde){
  await aller(p, E); await C.pause(p, 500); await p.click('[data-act="etude-menu"]'); await p.waitForSelector('#modal-root [data-m="ch"]'); await C.pause(p, 500); await p.click('#modal-root [data-m="ch"][data-v="' + c + '"]');
  if (o){ await p.waitForSelector('#modal-root input[name="pc"]'); await C.pause(p, 500); for (const k in o) await p.check('#modal-root input[name="' + k + '"][value="' + o[k] + '"]'); await p.click('#modal-root .btn.primary'); }
  await p.waitForFunction(() => window.__sorties.length, null, {timeout: 30000}); await C.pause(p, 150); if (garde) await p.evaluate(() => { window.__zip = window.__sorties[0][1]; }); return sorties(p);
}
/* « Fichiers » d'un ZIP par dossier : fiche, plan, avant-projet, constat, façade, photo */
const genre = n => (/^Préco /.test(n) ? 'fiche' : /^Plan /.test(n) ? 'plan' : /^Avant-projet /.test(n) ? 'avant-projet' : /^Constat /.test(n) ? 'constat' : /_facade\.(jpg|png)$/.test(n) ? 'façade' : /_A\d+_\d+\.(jpg|png)$/.test(n) ? 'photo' : n);
const parDossier = noms => { const o = {}; noms.map(n => n.split('/')).filter(x => x.length === 3 && x[1] !== '_sauvegarde').forEach(x => { (o[x[1]] = o[x[1]] || []).push(genre(x[2])); }); return o; };
/* colonnes « Tableau : … » du classeur ou du CSV : [noms, valeurs du premier dossier] */
const colonnes = L => { const I = L[0].map((h, i) => /^Tableau : /.test(h) ? i : -1).filter(i => i >= 0); return [I.map(i => L[0][i].slice(10)), I.map(i => String(L[1][i]))]; };
const lignesCsv = s => s.replace(/^\ufeff/, '').split('\r\n').filter(Boolean).map(l => l.split(';'));
const reglerNom = (p, nom) => p.evaluate(nom => nom ? window.__VT.DB.put('meta', {k: 'mailConfig', v: {nom}}) : window.__VT.DB.del('meta', 'mailConfig'), nom);
const croquis = (p, vi, tech) => p.evaluate(async ([vi, tech]) => { const T = window.__VT; await T.DB.put('plans', Object.assign(window.VCroquis.demoCroquis(), {visiteId: 'v' + vi, etudeId: 'e1', technicien: tech})); T.S.etude = null; }, [vi, tech]);

async function t6(p){
  /* dossiers « À visiter » à une seule information ; 7 : rien ; 8 : absent, rien d'autre ; 9 : des blancs */
  await semer(p, {nb: 10, v: {0: {obsEP: 'Observation EP fictive'}, 1: {obsEU: 'Observation EU fictive'}, 5: {observations: 'Note fictive'}, 8: {statut: 'absent'}, 9: {obsEP: ' \n ', obsEU: ' '}}, a: [[6, {}]],
    ph: [[2, null, 'image/png'], [6, 'a0', 'image/jpeg'], [6, 'a0', 'image/png'], [6, 'a0', 'image/jpeg']]});
  await constat(p, 4); await croquis(p, 3, ''); await croquis(p, 6, 'Technicien Fictif'); await reglerNom(p, 'Nom Réglé');
  await p.evaluate(async () => { const T = window.__VT, a = await T.DB.get('anomalies', 'a0'); a.photos.push('perdue'); await T.DB.put('anomalies', a); T.S.etude = null; });
  let z, plans0 = await p.evaluate(async () => JSON.stringify(await window.__VT.DB.all('plans')));
  await cas('T6 ZIP', async () => {
    const r = await menu(p, 'export'); z = r.f[0]; const D = parDossier(z.noms), pdfs = z.noms.filter(n => /\.pdf$/.test(n)), txt = k => { const i = pdfs.findIndex(n => n.indexOf('/' + k + ' - ') > 0 && /\/Plan /.test(n)); return r.pdf[i] ? r.pdf[i].t.join('\n') : ''; };
    egal('T6 ZIP : chaque dossier « À visiter » qui a une information a son dossier et sa fiche', D, {'1 - 12 rue Fictive': ['fiche'], '2 - 14 rue Fictive': ['fiche'], '3 - 16 rue Fictive': ['façade', 'fiche'], '4 - 18 rue Fictive': ['fiche', 'plan', 'avant-projet'],
      '5 - 20 rue Fictive': ['fiche'], '6 - 22 rue Fictive': ['fiche'], '7 - 24 rue Fictive': ['photo', 'photo', 'photo', 'fiche', 'plan', 'avant-projet'], '9 - 28 rue Fictive': ['fiche']});
    egal('T6 ZIP : autant de PDF finis que de PDF rangés', r.pdf.length, pdfs.length);
    R.ok(/Observation EP fictive/.test(r.pdf[0].t.join('\n')) && /Observation EU fictive/.test(r.pdf[1].t.join('\n')), 'T6 ZIP : ces fiches impriment l\'observation');
    egal('T6 plan du ZIP : le nom réglé aujourd\'hui, ou celui du croquis', [/Nom Réglé/.test(txt('4')), /Technicien Fictif/.test(txt('7')), /Nom Réglé/.test(txt('7'))], [true, true, false]);
    /* noms des photos : le même au classeur et dans le ZIP ; une photo introuvable n'est ni dans l'un ni dans l'autre (m267) */
    const W = z.xlsx.Anomalies, noms = z.noms.map(n => n.split('/').pop()).filter(n => /_A1_/.test(n));
    egal('T6 « Fichiers photos » : les noms du ZIP', [W[1][W[0].indexOf('Fichiers photos')], noms, z.json.photos.filter(x => x.anomalieId).map(x => x.path.split('/').pop())], ['7_A1_1.jpg, 7_A1_2.png, 7_A1_3.jpg', ['7_A1_1.jpg', '7_A1_2.png', '7_A1_3.jpg'], ['7_A1_1.jpg', '7_A1_2.png', '7_A1_3.jpg']]);
  });
  await cas('T6 tableau récapitulatif seul', async () => { const W = (await menu(p, 'xlsx')).f[0].xlsx; egal('T6 tableau récapitulatif seul : le même classeur que dans le ZIP', W, z.xlsx); });
  await cas('T6 photos illisibles', async () => {
    /* base refusée ou fermée par le système (m245) : le tableau récapitulatif, fait de ce que l'écran a en mémoire, sort quand même, comme en v1.7.9 */
    await p.evaluate(() => { const D = window.__VT.DB; window.__get = D.get; D.get = function(s){ return s === 'photos' ? Promise.reject(new Error('base refusée (essai)')) : window.__get.apply(D, arguments); }; });
    try { const W = (await menu(p, 'xlsx')).f[0].xlsx, k = W.Anomalies[0].indexOf('Fichiers photos'), j = z.xlsx.Anomalies.map((r, i) => i === 1 ? r.map((x, c) => c === k ? '7_A1_1.jpg, 7_A1_2.jpg, 7_A1_3.jpg' : x) : r);
      egal('T6 tableau récapitulatif seul, photos illisibles : il sort quand même, noms en « .jpg »', W, {Visites: z.xlsx.Visites, Anomalies: j}); }
    finally { await p.evaluate(() => { window.__VT.DB.get = window.__get; }); }
  });
  await cas('T6 second export', async () => {
    const r = (await menu(p, 'export')).f[0], hors = o => JSON.stringify(Object.assign({}, o, {nom: '', json: Object.assign({}, o.json, {exportedAt: '', etude: Object.assign({}, o.json.etude, {lastExportAt: '', updatedAt: ''})})}));
    egal('T6 second export identique', hors(r) === hors(z), true);
  });
  await cas('T6 plan du dossier', async () => {
    const t = async vi => { await aller(p, V(vi)); await C.pause(p, 500); await p.click('[data-act="vc-pdf"]'); await p.waitForFunction(() => window.__sorties.length, null, {timeout: 20000}); await C.pause(p, 1200); return (await sorties(p)).pdf[0].t.join('\n'); }, a = await t(3), b = await t(6);
    egal('T6 « Plan PDF » du dossier : le nom réglé aujourd\'hui, ou celui du croquis', [/Nom Réglé/.test(a), /Technicien Fictif/.test(b), /Nom Réglé/.test(b)], [true, true, false]);
    await reglerNom(p, ''); const c = await t(3); egal('T6 « Plan PDF », aucun nom réglé : comme avant', /Nom Réglé/.test(c), false);
    egal('T6 les croquis enregistrés n\'ont pas changé', await p.evaluate(async () => JSON.stringify(await window.__VT.DB.all('plans'))), plans0);
  });
  /* en-têtes du tableau */
  const importer = (H, L) => p.evaluate(async ([H, L]) => { const T = window.__VT; T.startImport('tableau-fictif.csv', new TextEncoder().encode([H].concat(L).join('\r\n') + '\r\n').buffer, 'create'); await T.createEtude(); await T.flushSaves(); return T.S.route.eid; }, [H, L]);
  const lus = () => p.evaluate(() => { const T = window.__VT, S = T.S, wb = window.XLSX.read(T.recapXlsx(S.etude, S.visites, S.anoms), {type: 'array'}); return [window.XLSX.utils.sheet_to_json(wb.Sheets.Visites, {header: 1, defval: ''}), T.etudeCsv(S.etude, S.visites, S.anoms)]; });
  const BASE = 'N° dossier;Adresse;', VAL = '1;12 rue Fictive;';
  for (const [h, v, att, quoi] of [['Remarque;Remarque;Remarque (2)', 'un;deux;trois', ['Remarque', 'Remarque (2)', 'Remarque (2) (2)'], 'en double, le troisième déjà numéroté'], ['Remarque (2);Remarque;Remarque', 'un;deux;trois', ['Remarque (2)', 'Remarque', 'Remarque (3)'], 'en double après un numéroté'],
    ['Remarque;Remarque;Remarque', 'un;deux;trois', ['Remarque', 'Remarque (2)', 'Remarque (3)'], 'en triple (comme avant)'], ['Remarque;Remarque (2);Remarque (3)', 'un;deux;trois', ['Remarque', 'Remarque (2)', 'Remarque (3)'], 'déjà numérotés (comme avant)'], [';;Note', 'un;deux;trois', ['Colonne C', 'Colonne D', 'Note'], 'sans nom (comme avant)'],
    ['Repère;Parcelle;Téléphone', '001;12/3;06 39 98 00 01', ['Repère', 'Parcelle', 'Téléphone'], 'sans double (D7 : « 001 », « 12/3 » et un téléphone restent du texte)']])
    await cas('T6 en-têtes ' + quoi, async () => { await aller(p, '#/import'); await importer(BASE + h, [VAL + v]); await C.pause(p, 400); const [X, c] = await lus(), at = [['N° dossier', 'Adresse'].concat(att), ['1', '12 rue Fictive'].concat(v.split(';'))];
      egal('T6 en-têtes ' + quoi + ' : classeur, CSV', [colonnes(X), colonnes(lignesCsv(c))], [at, at]); });
  await cas('T6 étude d\'avant', async () => {
    /* étude importée avant le correctif : deux colonnes du même nom dans la base ; exportée, puis mise à jour par le même tableau */
    const H = ['N° dossier', 'Adresse', 'Remarque', 'Remarque (2)', 'Remarque (2)'], x = ['1', '12 rue Fictive', 'un', 'deux', 'trois'];
    await semer(p, {nb: 1, v: {0: {commune: '', nom: '', excel: H.map((h, i) => [h, x[i]])}}, e: {source: {fileName: 'avant.csv', sheet: 'Sheet1', headerRow: 0, headers: H, map: {numero: 0, adr1: 1}, importedAt: '2026-12-10T08:00:00.000Z'}}});
    await p.evaluate(async () => { const T = window.__VT; for (const n of ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8', 'v9']) await T.DB.del('visites', n); await T.DB.del('anomalies', 'a0'); }); await aller(p, E); const [X, c] = await lus();
    egal('T6 étude importée avant le correctif : trois valeurs, trois colonnes', [colonnes(X)[1], colonnes(lignesCsv(c))[1], new Set(colonnes(X)[0]).size], [x, x, 5]);
    await p.evaluate(async () => { const T = window.__VT; T.startImport('apres.csv', new TextEncoder().encode('N° dossier;Adresse;Remarque;Remarque;Remarque (2)\r\n1;12 rue Fictive;un;deux;quatre\r\n').buffer, 'update'); await T.applyUpdate(); await T.flushSaves(); }); await aller(p, '#/'); await aller(p, E); const [Y] = await lus();
    egal('T6 puis mise à jour par ce tableau : la valeur changée, à sa place', [colonnes(Y)[1], await p.evaluate(() => window.__VT.S.visites.length)], [['1', '12 rue Fictive', 'un', 'deux', 'quatre'], 1]);
  });
}

/* fiches et constats signés : dossiers 0 et 2 signés, 1 sans constat, 3 absent et signé (Q63 b : hors de « visités »), 4 à visiter */
async function t6f(p){
  await vider(p); await semer(p, {nb: 5, v: {0: {statut: 'visitee', dateVisite: '2026-12-10'}, 2: {statut: 'visitee', dateVisite: '2026-12-10'}}, a: [[0, {}], [1, {}]]});
  for (const i of [0, 2, 3]) await constat(p, i, {signe: true});
  await p.evaluate(async () => { const T = window.__VT, v = await T.DB.get('visites', 'v3'); v.statut = 'absent'; await T.DB.put('visites', v); T.S.etude = null; });
  const F = 'Obs & préco - Étude fictive', dit = x => x.t.join('\n'), maisons = x => [...new Set((dit(x).match(/\b\d\d(?= rue Fictive)/g) || []))].join(' '), cst = x => /soussign/i.test(dit(x));
  /* [réglages, fichiers attendus (noms d'un ZIP), PDF : maisons, constats, dans l'ordre] */
  for (const [pq, pf, pc, noms, pdf] of [
    ['tous', 'un', 'separe', [F + ' - fiches PDF.zip', F + '/' + F + '.pdf', F + '/Constats signés - Étude fictive.pdf'], [['12 14 16', false], ['12 16', true]]],
    ['anom', 'un', 'separe', [F + ' - fiches PDF.zip', F + '/' + F + '.pdf', F + '/Constats signés - Étude fictive.pdf'], [['12 14', false], ['12', true]]],
    ['tous', 'un', 'avant', [F + '.pdf'], [['12 14 16', true]]], ['tous', 'un', 'non', [F + '.pdf'], [['12 14 16', false]]],
    ['tous', 'zip', 'separe', [F + ' - fiches PDF.zip', F + '/Préco 1 - Ville-Exemple.pdf', F + '/Constat 1 - Ville-Exemple.pdf', F + '/Préco 2 - Ville-Exemple.pdf', F + '/Préco 3 - Ville-Exemple.pdf', F + '/Constat 3 - Ville-Exemple.pdf'], [['12', false], ['12', true], ['14', false], ['16', false], ['16', true]]],
    ['tous', 'zip', 'avant', [F + ' - fiches PDF.zip', F + '/Dossier 1 - Ville-Exemple.pdf', F + '/Préco 2 - Ville-Exemple.pdf', F + '/Dossier 3 - Ville-Exemple.pdf'], [['12', true], ['14', false], ['16', true]]]])
    await cas('T6 fiches ' + [pq, pf, pc], async () => { const r = await menu(p, 'pdf', {pq, pf, pc}); egal('T6 fiches PDF, dossiers « ' + pq + ' », format « ' + pf + ' », constats « ' + pc + ' »', [r.f.map(x => [x.nom].concat(x.noms || [])).reduce((a, b) => a.concat(b), []), r.pdf.map(x => [maisons(x), cst(x)])], [noms, pdf]); });
  await cas('T6 aucun constat signé', async () => {
    await p.evaluate(async () => { const T = window.__VT; for (const v of await T.DB.byIndex('visites', 'etudeId', 'e1')){ v.constat = undefined; await T.DB.put('visites', v); } T.S.etude = null; });
    const r = await menu(p, 'pdf', {pq: 'tous', pf: 'un', pc: 'separe'}); egal('T6 fiches PDF, aucun constat signé : le seul PDF des fiches, comme avant', [r.f.map(x => x.nom), r.pdf.map(x => [maisons(x), cst(x)])], [[F + '.pdf'], [['12 14 16', false]]]);
  });
}

/* exports de l'étude ordinaire (t7), relevés sur la v1.7.9 : noms du ZIP, feuilles (« # » : un nombre), CSV */
const T7_NOMS = ['001 - 12 rue Fictive/001_A1_1.jpg',
  '001 - 12 rue Fictive/001_facade.jpg',
  '001 - 12 rue Fictive/Préco 001 - Ville-Exemple.pdf',
  '001 - 12 rue Fictive/Constat 001 - Ville-Exemple.pdf',
  '002 - 14 rue Fictive/Préco 002 - Ville-Exemple.pdf',
  '4 - 18 rue Fictive/Préco 4 - Ville-Exemple.pdf',
  'Recapitulatif - Etude fictive.xlsx',
  'Etude complete - Etude fictive.csv',
  '_sauvegarde/vede-terrain-sauvegarde.json'];
const T7_ANOM = ['N° dossier|Adresse de la visite|Anomalie|Réseau|Catégorie|Localisation|Anomalie observée|Préconisation de travaux|Photos|Fichiers photos|Validée|Saisie le',
  '001|12 rue Fictive|A1|EU|Regards et tampons|façade arrière|Regard fictif sans fond|Travaux fictifs 0|#1|001_A1_1.jpg|oui|10/12/2026 à 09h00',
  '001|12 rue Fictive|A2|EP|Descentes EP|façade arrière|Descente fictive bouchée|Travaux fictifs 1|#0||oui|10/12/2026 à 09h01'];
const T7_VIS = ['N° dossier|Adresse de la visite|Commune|Propriétaire|Téléphone|Mail|Adresse du domicile|Statut|Date de visite|Anomalies|dont EU|dont EP|Aucune anomalie constatée|Points à compléter|Observation EP|Observation EU|Notes internes|Tél. 2|Personne rencontrée|Qualité|Tél. personne rencontrée|Mail personne rencontrée|Coordonnées corrigées sur le terrain|Envoi du constat par mail|Tableau : N° dossier|Tableau : Adresse|Tableau : Parcelle|Tableau : Téléphone|Dossier créé à la main',
  '001|12 rue Fictive|99000 Ville-Exemple|Nom Fictif|06 39 98 00 01|nom.fictif@exemple.org||Visitée|10/12/2026|#2|#1|#1|||Siphon fictif|Regard ; fictif|Portail "fictif"||||||||001|12 rue Fictive|12/3|06 39 98 00 01|',
  '002|14 rue Fictive|99000 Ville-Exemple|Nom Fictif||||Refus d\'accès||#0|#0|#0|||||||||||||002|14 rue Fictive||06 39 98 00 01|',
  '12/3|16 rue Fictive|99000 Ville-Exemple|Nom Fictif||||À visiter||#0|#0|#0|||||||||||||12/3|16 rue Fictive|AB 1|06 39 98 00 01|',
  '4|18 rue Fictive|99000 Ville-Exemple|Nom Fictif||||Visitée|11/12/2026|#0|#0|#0|oui||||||||||||||||oui'];
const T7_CSV = ['N° dossier;Adresse de la visite;Commune;Propriétaire;Téléphone;Mail;Adresse du domicile;Statut;Date de visite;Aucune anomalie constatée;Points à compléter;N° anomalie;Réseau;Catégorie;Anomalie observée;Préconisation de travaux;Localisation;Photos;Anomalie validée;Observation EP;Observation EU;Notes internes;Tél. 2;Personne rencontrée;Qualité;Tél. personne rencontrée;Mail personne rencontrée;Coordonnées corrigées sur le terrain;Envoi du constat par mail;Tableau : N° dossier;Tableau : Adresse;Tableau : Parcelle;Tableau : Téléphone;Dossier créé à la main',
  '001;12 rue Fictive;99000 Ville-Exemple;Nom Fictif;06 39 98 00 01;nom.fictif@exemple.org;;Visitée;10/12/2026;;;A1;EU;Regards et tampons;Regard fictif sans fond;Travaux fictifs 0;façade arrière;1;oui;Siphon fictif;"Regard ; fictif";"Portail ""fictif""";;;;;;;;001;12 rue Fictive;12/3;06 39 98 00 01;',
  '001;12 rue Fictive;99000 Ville-Exemple;Nom Fictif;06 39 98 00 01;nom.fictif@exemple.org;;Visitée;10/12/2026;;;A2;EP;Descentes EP;Descente fictive bouchée;Travaux fictifs 1;façade arrière;0;oui;Siphon fictif;"Regard ; fictif";"Portail ""fictif""";;;;;;;;001;12 rue Fictive;12/3;06 39 98 00 01;',
  '002;14 rue Fictive;99000 Ville-Exemple;Nom Fictif;;;;Refus d\'accès;;;;;;;;;;;;;;;;;;;;;;002;14 rue Fictive;;06 39 98 00 01;',
  '12/3;16 rue Fictive;99000 Ville-Exemple;Nom Fictif;;;;À visiter;;;;;;;;;;;;;;;;;;;;;;12/3;16 rue Fictive;AB 1;06 39 98 00 01;',
  '4;18 rue Fictive;99000 Ville-Exemple;Nom Fictif;;;;Visitée;11/12/2026;oui;;;;;;;;;;;;;;;;;;;;;;;;oui',
  ''];
/* étude ordinaire : dossier visité (n° « 001 », deux anomalies, photo, façade, constat signé), refus, « À visiter » resté vide, dossier saisi à
   la main */
async function t7(p){
  const X = (n, a, pc) => [['N° dossier', n], ['Adresse', a], ['Parcelle', pc], ['Téléphone', '06 39 98 00 01']];
  await vider(p); await semer(p, {nb: 4, e: {source: {fileName: 'tableau-fictif.xlsx', sheet: 'Feuil1', headerRow: 0, headers: X().map(x => x[0]), map: {numero: 0, adr1: 1, refCad: 2, tel: 3}, importedAt: '2026-12-10T08:00:00.000Z'}},
    v: {0: {numero: '001', tel: '06 39 98 00 01', refCad: '12/3', excel: X('001', '12 rue Fictive', '12/3'), mail: 'nom.fictif@exemple.org', statut: 'visitee', dateVisite: '2026-12-10', obsEP: 'Siphon fictif', obsEU: 'Regard ; fictif', observations: 'Portail "fictif"'},
      1: {numero: '002', excel: X('002', '14 rue Fictive', ''), statut: 'refus'}, 2: {numero: '12/3', excel: X('12/3', '16 rue Fictive', 'AB 1')}, 3: {manuel: true, statut: 'visitee', dateVisite: '2026-12-11', aucuneAnomalie: true}},
    a: [[0, {observation: 'Regard fictif sans fond', photoNonRequise: false}], [0, {reseau: 'EP', observation: 'Descente fictive bouchée'}]], ph: [[0, 'a0', 'image/jpeg'], [0, null, 'image/jpeg']]});
  await constat(p, 0, {signe: true}); await reglerNom(p, ''); const lignes = L => L.map(r => r.map(x => typeof x === 'number' ? '#' + x : x).join('|'));
  await cas('T7 étude ordinaire', async () => {
    const z = (await menu(p, 'export')).f[0], c = (await menu(p, 'csv')).f[0].csv;
    egal('T7 étude ordinaire, noms du ZIP', z.noms, T7_NOMS.map(n => 'Obs & preco - Etude fictive/' + n));
    egal('T7 étude ordinaire, « Anomalies » du classeur', lignes(z.xlsx.Anomalies), T7_ANOM);
    egal('T7 étude ordinaire, « Visites » du classeur', lignes(z.xlsx.Visites), T7_VIS);
    egal('T7 étude ordinaire, CSV', z.csv, '\ufeff' + T7_CSV.join('\r\n')); egal('T7 CSV du menu : le même que dans le ZIP', c === z.csv, true);
  });
  await cas('D7 menu de l\'étude', async () => { await aller(p, E); await C.pause(p, 500); await p.click('[data-act="etude-menu"]'); await p.waitForSelector('#modal-root [data-v="csv"]');
    egal('D7 menu de l\'étude : sous l\'export CSV, l\'export Excel conseillé', await p.evaluate(() => { const b = document.querySelector('#modal-root [data-v="csv"]'), e = b.nextElementSibling; return [b.textContent, e.textContent, e.matches('button'), [...document.querySelectorAll('#modal-root [data-m="ch"]')].map(x => x.dataset.v).join(' ')]; }),
      ['Exporter toute l\'étude en CSV', 'Pour l\'ouvrir dans un tableur, préférez l\'export Excel : un tableur change les « 001 », les « 12/3 » et les téléphones du CSV.', false, 'add pdf csv export xlsx entete update rename delete']); });
}

/* ---------- T8 : recherche de la liste ---------- */
async function t8(p){
  const D = [['1', '16 rue de l\'Église', '99000 Ville-Exemple', 'Nom d\'Exemple'], ['2', '18, rue de l’Église', '99000 Ville Exemple', 'Nom-Fictif Composé'], ['3', '20  rue Fictive', '99000 Ville – Exemple', 'Nom Fictif, 06 39 98 00 01'],
    ['12-3', '22\u00a0rue Fictive', '99000 Ville-Exemple', 'NOM\u202fFICTIF'], ['12/3', '24 allée de l`Essai', '99000 Autre-Ville', 'Autre Nom']];
  await semer(p, {nb: 5, v: D.map((x, i) => Object.assign({numero: x[0], adresse: x[1], commune: x[2], nom: x[3]}, i === 4 ? {tel: '06 39 98 00 09'} : {}))}); await aller(p, E);
  const cherche = async q => { await p.fill('#q', q); return p.evaluate(() => [...document.querySelectorAll('#vlist .vnum')].map(e => e.textContent).join(' ')); };
  for (const [l, att] of [[['l\'église', 'l’église', 'L‘EGLISE', 'l`eglise', 'l´église', 'l′église', 'l église'], '1 2'], [['l\'essai', 'l’essai'], '12/3'], [['d\'exemple', 'd’Exemple'], '1'],
    [['16, rue', '16 rue', '16  rue', '16,rue', '16\u00a0rue'], '1'], [['18, rue', '18 rue'], '2'], [['20 rue', '20, rue', '20  rue'], '3'], [['22 rue', '22, rue', '22\u202frue'], '12-3'],
    [['nom fictif', 'nom-fictif', 'NOM  FICTIF', 'nom\u00a0fictif', 'nom – fictif', ' nom fictif '], '2 3 12-3'], [['ville exemple', 'ville-exemple', 'ville‑exemple', 'Ville — Exemple'], '1 2 3 12-3'],
    [['06 39 98 00 01', '06-39-98-00-01', '06\u00a039\u00a098\u00a000\u00a001'], '3'], [['06 39 98 00 09'], ''], [['12-3', '12 3'], '12-3'], [['12/3'], '12/3'], [['rue fictive', 'rue-fictive'], '3 12-3'], [['rue du vide'], ''], [['', ' ', '-'], '1 2 3 12-3 12/3']]){
    const vus = []; for (const q of l) vus.push(await cherche(q)); egal('T8 ' + l.map(q => '« ' + q + ' »').join(', '), vus, l.map(() => att)); }
  /* tout ce que la v1.7.9 trouvait : chaque morceau du texte d'un dossier (quatorze signes au plus), cherché comme elle */
  const perdus = await p.evaluate(() => {
    const vs = window.__VT.S.visites, c = document.querySelector('#q'), avant = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), texte = v => [v.numero, v.adresse, v.commune, v.nom, v.nom, ''].join(' '), l = [], vus = new Set();
    vs.forEach(v => { const t = texte(v); for (let i = 0; i < t.length; i++) for (let n = 1; n <= 14 && i + n <= t.length; n++){ const q = t.slice(i, i + n), a = avant(q).trim(); if (vus.has(q)) continue; vus.add(q);
      c.value = q; c.dispatchEvent(new Event('input', {bubbles: true})); const ap = [...document.querySelectorAll('#vlist .vrow')].map(e => e.dataset.vid); vs.forEach(x => { if (avant(texte(x)).indexOf(a) >= 0 && ap.indexOf(x.id) < 0) l.push(q + ' : ' + x.numero); }); } });
    return l.slice(0, 5).concat('essais : ' + (vus.size > 800 ? 'plus de 800' : vus.size)); });
  egal('T8 témoin, tout ce que la v1.7.9 trouve l\'est encore', perdus, ['essais : plus de 800']);
}

/* ---------- T9 : phrases comptées (0, 1, 2) ; étude supprimée ---------- */
async function t9(p){
  await p.evaluate(() => { window.__msg = []; const t = document.getElementById('toast'); new MutationObserver(() => { if (t.textContent) window.__msg.push(t.textContent); }).observe(t, {childList: true, characterData: true, subtree: true}); });
  const etude = async (n, v) => { await vider(p); await semer(p, {nb: n, v}); }, trois = async (nom, fn, att) => cas('T9 ' + nom, async () => { const vus = []; for (const n of [0, 1, 2]) vus.push(await fn(n)); egal('T9 ' + nom + ', pour 0, 1 et 2', vus, att); });
  const maj = async (L, tel) => { await aller(p, E + '/maj'); await p.evaluate(async ([L, tel]) => { const T = window.__VT; T.startImport('maj.csv', new TextEncoder().encode('N° dossier;Adresse;Commune;Nom;Téléphone\r\n' + L.map(i => (i + 1) + ';' + (12 + 2 * i) + ' rue Fictive;99000 Ville-Exemple;Nom Fictif;' + tel + '\r\n').join('')).buffer, 'update'); await T.render(); }, [L, tel || '']); };
  const dit = async () => { await p.waitForSelector('#modal-root .m-foot'); return p.evaluate(() => document.querySelector('#modal-root .m-body').textContent); }, non = async () => { await C.pause(p, 500); await p.click('#modal-root .btn:has-text("Annuler")'); await C.pause(p, 500); };
  await trois('carte de l\'étude', async n => { await etude(3, [0, 1, 2].map(i => i < n ? {statut: 'visitee'} : {})); await aller(p, '#/'); return p.getAttribute('.ecard .prog', 'aria-label'); }, ['0 visite sur 3', '1 visite sur 3', '2 visites sur 3']);
  await trois('mise à jour, dossiers absents du nouveau tableau', async n => { await etude(3); await maj([0, 1, 2].slice(n)); return p.evaluate(() => [...document.querySelectorAll('.summary')].map(e => (/à jour(.*)\.$/.exec(e.textContent) || [])[1]).find(x => x != null)); },
    ['', ', 1 dossier absent du nouveau tableau (conservé et signalé)', ', 2 dossiers absents du nouveau tableau (conservés et signalés)']);
  await trois('mise à jour, corrections de terrain gardées', async n => { const c = {tel: '06 39 98 00 01', contact: {tel: '06 39 98 00 09'}, contactBase: {tel: '06 39 98 00 01'}}; await etude(3, [0, 1, 2].map(i => i < n ? c : {})); await maj([0, 1, 2], '06 39 98 00 02');
    await p.evaluate(async () => { window.__msg.length = 0; await window.__VT.applyUpdate(); }); await C.pause(p, 400); return p.evaluate(() => window.__msg.map(x => x.replace(/^.*? mis à jour/, '')).join(' | ')); },
    ['', '. 1 fiche contact garde une correction de terrain alors que le tableau a changé : voyez-la dans la fiche contact', '. 2 fiches contact gardent une correction de terrain alors que le tableau a changé : voyez-les dans la fiche contact']);
  await trois('restauration, croquis de cet appareil absents de la sauvegarde', async n => { await etude(3); await menu(p, 'export', null, true); for (let i = 0; i < n; i++) await croquis(p, i, '');
    await p.evaluate(() => { window.__VT.restoreZip(new Blob([window.__zip])); }); const t = await dit(); await non(); return (/\.( S(?:es|on) croquis.*)$/.exec(t) || ['', ''])[1]; },
    ['', ' Son croquis de terrain, absent de cette sauvegarde, sera effacé.', ' Ses croquis de terrain (2), absents de cette sauvegarde, seront effacés.']);
  const effacer = async (n, adresse) => { await etude(n); if (adresse){ await aller(p, V(0)); await p.evaluate(h => { location.hash = h; }, E); await p.waitForFunction(h => window.__VT.S.shownHash === h, E); } else await aller(p, E); await C.pause(p, 500); await p.click('[data-act="etude-menu"]'); await p.waitForSelector('#modal-root [data-v="delete"]'); await C.pause(p, 500); await p.click('#modal-root [data-v="delete"]'); await p.waitForSelector('#modal-root .danger-solid'); return dit(); };
  await trois('suppression de l\'étude', async n => { const t = await effacer(n); await non(); return t.slice(0, t.indexOf(', ses anomalies')); }, ['L\'étude « Étude fictive », ses dossiers', 'L\'étude « Étude fictive », son dossier', 'L\'étude « Étude fictive », ses 2 dossiers']);
  /* étude ouverte par son bouton, puis par son adresse (elle est alors deux fois dans l'historique) */
  for (const a of [false, true]) await cas('T9 étude supprimée', async () => { await effacer(2, a); await C.pause(p, 500); await p.evaluate(() => { window.__msg.length = 0; }); await p.click('#modal-root .danger-solid'); await p.waitForFunction(() => window.__VT.S.shownHash === '#/'); await C.pause(p, 900);
    egal('T9 étude supprimée, ouverte par ' + (a ? 'son adresse' : 'son bouton') + ' : son seul message reste, sur l\'accueil', await p.evaluate(async () => [window.__msg, location.hash, (await window.__VT.DB.all('etudes')).length]), [['Étude supprimée'], '#/', 0]); });
}

(async () => {
  const seul = CIBLES.map(() => { let f; const pr = new Promise(ok => { f = ok; }); return {pr, f}; }), file = [];
  if (veut('T1')) TAILLES.forEach((taille, j) => file.push(() => cas('T1 ' + taille.join(' × '), () => t1(taille, j, seul))));
  const page = l => { l = l.filter(x => veut(x[0])); if (l.length) file.push(async () => { const N = await C.ouvrir({viewport: {width: 800, height: 1280}, fuseau: 'Europe/Paris'});
    try { await capter(N.p); for (const [t, fn] of l) await cas(t, () => fn(N.p)); egal(l.map(x => x[0]).join(', ') + ', aucune erreur de la page', N.erreurs, []); } finally { await N.fermer(); } }); };
  page([['T2', t2], ['T3', t3], ['T4', t4], ['T5', t5], ['T8', t8]]); page([['T6', t6]]); page([['T6', t6f], ['T7', t7], ['T9', t9]]);
  /* trois pages à la fois */
  await Promise.all([0, 1, 2].map(async () => { while (file.length) await file.shift()(); }));
  R.fin();
})();
