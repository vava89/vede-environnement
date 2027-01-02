// Place manquante sur l'appareil, base fermée par le système, sauvegarde recompressée (m245 ; décisions D1 à D11 et scénarios T1 à T6 et T8
// à T10 de la section m245 de .claude/conception-mineurs.md), dans Chromium, sur des données fictives (« Étude fictive », « 12 rue Fictive »,
// 99000 Ville-Exemple, fond de VCroquis.demoDxf()). Images produites par un canevas de la page, jamais une photo réelle. La place pleine est
// simulée dans la page : à partir du rang donné d'une réserve, chaque écriture est refusée, jamais un effacement (ou, presque pleine, les
// seuls objets longs) ; soit comme Chromium (l'écriture réussit, puis la transaction est annulée avec QuotaExceededError), soit par une
// écriture qui lève cette erreur. La base est relevée en entier, octets compris, par une connexion à part ; elle est remise à l'identique
// entre deux essais.
// 1 « Remplacer » refusé à la 1re photo, à la 4e, au fond, au croquis, aux dossiers, à l'étude : base identique à l'octet, fenêtre d'attente
//   fermée, message qui reste, étude qui s'ouvre et se modifie ; place revenue : restaurée. 1b autre panne : sa raison, en français. 1c saisie
//   refusée en attente et photo en cours pendant « Remplacer » : l'étude est celle de la sauvegarde, en base et à l'écran.
// 2 la même chose sans l'étude sur l'appareil : rien en base, puis restaurée.
// 3 saisie refusée, réécrite sans geste (10 s, puis de plus en plus espacé, 60 s au plus) ; 3b par le geste suivant, au retour à l'écran, par
//   « Réessayer » ; 3c plusieurs objets, version plus récente écrite une seule fois, suppression entre-temps, calques du fond ; 3d deux
//   affichages (m244) : la saisie refusée n'écrase pas ce que l'autre a changé ; 3e deux études : quittée puis rouverte, exportée, photo finie
//   dans l'autre étude, la saisie refusée est toujours là. Page rechargée : la saisie y est.
// 3f « Annuler » puis « Rétablir » du croquis : l'anomalie rendue reste en base, base lente ou place pleine ; retirée, elle ne revient pas, ni un
//   fond retiré pendant que son calque attend. 3g objet neuf refusé, repris après une écriture de l'autre affichage : il s'écrit, sauf si son étude
//   ou son dossier y a été supprimé, et c'est dit ; l'anomalie d'un dossier neuf refusé l'attend. 3h croquis neuf refusé, l'autre affichage a fait
//   celui du dossier : celui de la base est gardé, c'est dit, et l'anomalie du dessin reste au dossier ; de même un croquis supprimé là-bas.
//   3i même dossier, même croquis refusés dans les deux affichages, réécrits au même moment : aucun n'écrase l'autre sans le dire ; une anomalie
//   supprimée dans l'autre à ce moment ne revient pas.
// 4 bandeau sur chaque écran, fenêtre et croquis ouverts compris, à 360 px, et 4b sur tablette : il reste, ne cache rien, puis s'en va ; notes
//   justes pendant ce temps ; il ne paraît pas sous un doigt posé. 4c croquis du constat ouvert, en « Détail » : son dessin reste entier.
// 5 création d'une étude refusée au milieu, 5b mise à jour depuis un tableau : base et mémoire inchangées, écran d'import gardé avec sa
//   saisie ; recommencer aboutit, sans double ; saisie refusée en attente : la mise à jour est refusée aussi ; 5c base fermée, puis revenue.
// 6 témoins : restauration simple et « Remplacer » ; 6b fond de même identifiant dans une autre étude ; 6c sauvegarde d'une ancienne version ;
//   6d étude exportée pendant qu'une photo finit de s'enregistrer : elle est dans la sauvegarde.
// 8 base fermée avant une frappe, au milieu d'une écriture, avant une anomalie, pendant une photo, croquis ouvert, avant une suppression, un
//   export, une restauration : tout continue, sans message ; 8b réouverture refusée : bandeau, puis reprise ; rouverte quand la place manque :
//   la nouvelle raison, et l'écran demandé. Jamais de message en anglais. 8c photo supprimée, façade ou anomalie : refusé, elle reste
//   partout ; place pleine : effacée, et la base suit ; jamais une photo orpheline. 8d « Valider » avec « Ajouter à mes anomalies types » coché :
//   le geste va au bout, le type refusé est dit ; photo refusée : son message n'est pas recouvert.
// 9 sauvegarde recompressée (dossier de tête renommé, en plus, absent, archive du Finder, photos sorties de leurs dossiers) : photos, façade
//   et fond rendus ; 9b photos ou fond ôtés de l'archive : comptés, gardés si l'appareil les a ; photo abîmée ; jamais la photo d'une autre.
// 10 deux affichages (m244) et place pleine ou base fermée (m245) ensemble, en alternance : l'autre a écrit un autre dossier, la saisie refusée attend
//   puis s'écrit, rien n'est à refaire ; le même dossier, c'est dit, l'écran est relu et rien n'est écrasé ; étude restaurée dans l'un ; restauration
//   refusée dans l'un, saisie en attente dans l'autre ; anomalie et ses photos supprimées ; accueil affiché, base fermée ici, étude renommée dans
//   l'autre : refait dès que la base revient. 10b de même, côte à côte. 10c croquis et anomalie neufs ; autre étude supprimée ; texte et photo de la
//   même anomalie ; réponse perdue (saisie écrite, base fermée à cet instant) ; objet changé dans l'autre à l'instant où, ici, on supprime
//   l'anomalie, sa photo ou le croquis, ou on touche « Valider » : le geste s'arrête, c'est dit ; deux saisies en attente, l'une dépassée, l'autre
//   supprimée ; suppressions base fermée ; mail parti dont l'envoi attend ; dossier supprimé, son anomalie neuve en attente, puis nouvelle frappe.
// 11 « Supprimer ce dossier » refusé (base fermée ou pas rouvrable, effacement refusé dans une réserve) : rien n'est effacé, le dossier, ses anomalies,
//   son croquis et la saisie qui attendait restent ; ce qu'on y tape avant ou après le refus s'écrit, ou le message demande de le refaire (écran
//   quitté) ; une photo en cours est dite non enregistrée ; supprimé ensuite, rien n'en reste, son mail en attente compris. 11b couche de réseaux
//   importée, croquis refusé : elle reste en base. 11c photo ou façade posée, réponse perdue : citée une fois, l'ancienne façade effacée. 11d photo
//   supprimée place pleine, l'objet récrit dans l'autre affichage : relu ici, il ne la cite plus, sauf si une sauvegarde restaurée l'a rendue. 11e
//   mise à jour depuis le tableau refusée, base pas rouvrable : l'étude est celle d'avant, ce qu'on saisit pendant ou après s'écrit à son retour. 11f
//   dossier supprimé, réponse perdue, frappe pendant l'attente : il ne revient pas vide. 11g « Appliquer » touché deux fois : tout ou rien.
// usage : node tests/navigateur/place.js [-v] [--cas=1,3b] [--app=<dossier>]
'use strict';
const path = require('path');
const C = require('./commun.js');
const JSZip = require(path.join(C.RACINE, 'lib', 'jszip.min.js'));
const R = C.rapport('place');
const ATT = 8000, J = x => JSON.stringify(x);
const SEUL = (process.argv.find(a => /^--cas=/.test(a)) || '').slice(6).split(',').filter(Boolean);
const ETUDE = ['etudes', 'visites', 'anomalies', 'photos', 'plans', 'fonds'], RESERVES = ETUDE.concat('biblio', 'meta');
const PLEIN = 'Place insuffisante sur l\'appareil : libérez de la place, puis recommencez.', INTACTE = ' L\'étude de cet appareil n\'a pas changé.', RIEN = ' Rien n\'a été ajouté sur cet appareil.';
const KO_PLACE = 'Saisie non enregistrée : place insuffisante sur l\'appareil.', KO_BASE = 'Enregistrement impossible : fermez puis rouvrez l\'application.', FAIT = 'Saisie enregistrée';
const RELU = 'Modifié dans une autre fenêtre : relu. Refaites votre dernière saisie.';
const PERDU = q => 'Saisie non enregistrée : ' + q + ' dans une autre fenêtre.', SANS_DOSSIER = PERDU('le dossier 2 a été supprimé'), SANS_ANOM = PERDU('l\'anomalie a été supprimée'), SANS_ETUDE = PERDU('l\'étude a été supprimée'), SANS_CROQUIS = PERDU('le croquis a été supprimé'), CROQUIS_PRIS = 'Croquis du dossier 2 non enregistré : celui fait dans une autre fenêtre est gardé.';
const ANGLAIS = /Failed|transaction|connection|The operation|database|Encountered|Internal error|\bnull\b|\bundefined\b/i;

/* posé avant les scripts de la page : messages (#toast) gardés, écritures refusées ou comptées, ouverture de la base refusée, image fictive */
function outils(){
  const X = window.__place = {rang: null, taille: 0, facon: '', nom: 'QuotaExceededError', vus: {}, plein: false, refus: 0, faits: [], ferme: false};
  window.__toasts = [];
  new MutationObserver(l => l.forEach(m => { if (m.target.id === 'toast' && m.addedNodes.length) window.__toasts.push(m.target.textContent); })).observe(document, {childList: true, subtree: true});
  const O = IDBObjectStore.prototype, put = O.put, efface = O.delete, F = IDBFactory.prototype, ouvrir = F.open;
  const perdre = tx => { X.perdre = ''; tx.oncomplete = null; Object.defineProperty(tx, 'oncomplete', {configurable: true, set: () => {}});
    tx.addEventListener('complete', () => { X.perdues++; tx.db.close(); if (X.fermer) X.ferme = true; tx.dispatchEvent(new Event('abort')); }); };
  O.put = function(){
    const s = this.name, tx = this.transaction; X.vus[s] = (X.vus[s] || 0) + 1;
    if (X.perdre === s){   /* écrite, mais la réponse n'arrive pas : la base se ferme à cet instant */
      const r = put.apply(this, arguments); perdre(tx); return r;
    }
    if (X.coupe === s){ X.coupe = ''; const r = put.apply(this, arguments); r.addEventListener('success', () => { tx.db.close(); try { tx.abort(); } catch (x){} }); return r; }
    if (X.rang && (X.taille ? X.rang[s] && JSON.stringify(arguments[0]).length > X.taille : X.plein || X.vus[s] >= (X.rang[s] || X.rang['*'] || 1 / 0))){
      X.plein = !X.taille; X.refus++;
      const e = new DOMException('Encountered full disk while committing the transaction.', X.nom); if (X.facon === 'leve') throw e;
      const r = put.apply(this, arguments);
      r.addEventListener('success', () => { Object.defineProperty(tx, 'error', {configurable: true, get: () => e}); try { tx.abort(); } catch (x){} });
      return r;
    }
    const r = put.apply(this, arguments); tx.addEventListener('complete', () => X.faits.push(s + ':' + r.result)); return r;
  };
  /* effacement refusé dans une réserve (efface), et toute la transaction s'annule ; fait, mais sa réponse perdue (perdre : « - » et la réserve) */
  O.delete = function(){
    const tx = this.transaction, r = efface.apply(this, arguments); if (X.perdre === '-' + this.name) perdre(tx); if (X.efface !== this.name) return r;
    X.refus++; const e = new DOMException('Encountered full disk while committing the transaction.', X.nom); r.addEventListener('success', () => { Object.defineProperty(tx, 'error', {configurable: true, get: () => e}); try { tx.abort(); } catch (x){} }); return r;
  };
  /* attend : l'ouverture ne répond qu'à suite() */
  F.open = function(){ if (X.attend){ const r = {}, a = arguments; X.suite = () => { const x = ouvrir.apply(indexedDB, a); x.onsuccess = () => { r.result = x.result; r.onsuccess(); }; }; return r; } if (X.ferme) X.essais = (X.essais || 0) + 1; if (X.ferme) throw new DOMException('Internal error opening backing store for indexedDB.open.', 'UnknownError'); return ouvrir.apply(this, arguments); };
  window.__ouvrir = (nom, v, maj) => new Promise((ok, non) => { const r = v ? ouvrir.call(indexedDB, nom, v) : ouvrir.call(indexedDB, nom); r.onupgradeneeded = () => maj && maj(r.result); r.onsuccess = () => ok(r.result); r.onerror = () => non(r.error); });
  window.__tout = async (db, st) => { const tx = db.transaction(st, 'readonly'), o = {}; await Promise.all(st.map(s => new Promise((ok, non) => { const r = tx.objectStore(s).getAll(); r.onsuccess = () => { o[s] = r.result; ok(); }; r.onerror = () => non(r.error); }))); return o; };
  /* copie de la base dans une base témoin, et sa remise à l'identique ; ensuite plus rien ne s'écrit avant le rechargement de la page */
  window.__copier = async (st, sens) => {
    const A = await window.__ouvrir('vede-terrain'), B = await window.__ouvrir('temoin-essai', 1, db => st.forEach(s => db.createObjectStore(s, {autoIncrement: true})));
    const o = await window.__tout(sens === 'garder' ? A : B, st), db = sens === 'garder' ? B : A, tx = db.transaction(st, 'readwrite');
    await new Promise((ok, non) => { tx.oncomplete = ok; tx.onabort = () => non(tx.error); st.forEach(s => { const m = tx.objectStore(s); m.clear(); o[s].forEach(x => put.call(m, x)); }); });
    A.close(); B.close(); if (sens !== 'garder') Object.assign(X, {rang: {'*': 1}, plein: true, facon: 'leve'});
  };
  window.__image = (g, w, h) => new Promise(ok => { const c = document.createElement('canvas'); c.width = w || 320; c.height = h || 240; const x = c.getContext('2d'); let s = g * 7919 + 1;
    for (let i = 0; i < 60; i++){ s = s * 48271 % 2147483647; x.fillStyle = 'hsl(' + s % 360 + ',60%,50%)'; x.fillRect(s % c.width, (s >> 8) % c.height, 60, 40); } c.toBlob(b => b.arrayBuffer().then(ok), 'image/jpeg', .85); });
}
const va = (w, h) => w.evaluate(h => { location.hash = h; }, h);
const attend = (w, f, a, ms) => w.waitForFunction(f, a, {timeout: ms || ATT}).then(() => true, () => false);
const refuser = (w, rang, o) => w.evaluate(([rang, o]) => Object.assign(window.__place, {rang, taille: 0, facon: '', nom: 'QuotaExceededError', vus: {}, plein: false, refus: 0, faits: [], efface: ''}, o), [rang, o || {}]);
const liberer = w => refuser(w, null);
const garder = w => w.evaluate(st => window.__copier(st, 'garder'), RESERVES);
async function remettre(w){ await w.evaluate(st => window.__copier(st, 'remettre'), RESERVES); await w.reload(); await attend(w, () => window.__VT && window.__VT.S.shownHash != null); }
/* relevé de la base, un texte par enregistrement : l'ordre des clés, les valeurs absentes et les octets (longueur et empreinte) comptent ; tri :
   clés triées, valeurs absentes oubliées (comparaison d'un appareil à l'autre, à travers le JSON de la sauvegarde) */
const releve = (w, tri) => w.evaluate(async ([st, tri]) => {
  const emp = u => { let a = 0x811c9dc5, b = 0x01000193; for (let i = 0; i < u.length; i++){ a = Math.imul(a ^ u[i], 16777619) >>> 0; b = Math.imul(b ^ u[i], 2246822519) >>> 0; } return u.length + ' octets ' + a.toString(16) + '-' + b.toString(16); };
  const txt = v => {
    if (v instanceof ArrayBuffer) return 'ArrayBuffer ' + emp(new Uint8Array(v)); if (ArrayBuffer.isView(v)) return v.constructor.name + ' ' + emp(new Uint8Array(v.buffer, v.byteOffset, v.byteLength));
    if (v === undefined) return 'absent'; if (v === null || typeof v !== 'object') return JSON.stringify(v); if (Array.isArray(v)) return '[' + v.map(txt).join() + ']';
    return '{' + (tri ? Object.keys(v).filter(k => v[k] !== undefined).sort() : Object.keys(v)).map(k => k + ':' + txt(v[k])).join() + '}';
  };
  const db = await window.__ouvrir('vede-terrain'), o = {};
  try { const t = await window.__tout(db, st); st.forEach(s => { o[s] = {}; t[s].forEach(x => { o[s][s === 'plans' ? x.visiteId : s === 'meta' ? x.k : x.id] = txt(x); }); }); } finally { db.close(); }
  return o;
}, [RESERVES, !!tri]);
/* différence entre deux relevés, en bref ; '' : aucune */
const ecart = (a, b, st) => (st || RESERVES).map(s => { const A = a[s], B = b[s], m = Object.keys(A).filter(k => !(k in B)).length, p = Object.keys(B).filter(k => !(k in A)).length, c = Object.keys(A).filter(k => k in B && A[k] !== B[k]);
  return m || p || c.length ? s + ' : ' + [m ? m + ' en moins' : '', p ? p + ' en plus' : '', c.length ? c.length + ' changé (' + c[0].slice(0, 20) + ')' : ''].filter(Boolean).join(', ') : ''; }).filter(Boolean).join(' ; ');
/* la base en objets (octets remplacés par leur nombre) ; quand : relue jusqu'à ce que la condition soit vraie, rend le dernier relevé */
const base = w => w.evaluate(async st => { const db = await window.__ouvrir('vede-terrain'); try { return JSON.parse(JSON.stringify(await window.__tout(db, st), (k, v) => v instanceof ArrayBuffer || ArrayBuffer.isView(v) ? 'octets ' + v.byteLength : v)); } finally { db.close(); } }, RESERVES);
async function quand(w, cond, ms){ const fin = Date.now() + (ms || ATT); for (;;){ const b = await base(w); if (cond(b)) return true; if (Date.now() > fin) return false; await C.pause(w, 80); } }
const un = (b, st, id) => b[st].find(x => (st === 'plans' ? x.visiteId : x.id) === id) || {};
/* photos que ni anomalie ni façade ne citent, et citations sans photo */
const orphelines = b => { const c = new Set(); b.anomalies.forEach(a => (a.photos || []).forEach(x => c.add(x))); b.visites.forEach(v => v.facade && c.add(v.facade.pid)); const p = new Set(b.photos.map(x => x.id)); return [[...p].filter(x => !c.has(x)).length, [...c].filter(x => !p.has(x)).length].join('/'); };
/* étude, dossiers et anomalies en mémoire, comparés à la base ; '' : pareils. Une date d'étude plus récente dans la base ne compte pas : l'autre affichage
   l'écrit après ses objets, parfois après la relecture d'ici, et l'application garde ensuite la plus récente des deux (affMax) */
const memoire = w => w.evaluate(async st => {
  const S = window.__VT.S, e = S.etude && S.etude.id, db = await window.__ouvrir('vede-terrain'), ici = [[S.etude], S.visites, S.anoms];
  const t = l => l.map(x => JSON.stringify(x, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).sort().reduce((o, c) => { o[c] = v[c]; return o; }, {}) : v)).sort().join('\n');
  try { const b = await window.__tout(db, st), d = b.etudes.find(x => x.id === e); if (d && (d.updatedAt || '') > (S.etude.updatedAt || '')) d.updatedAt = S.etude.updatedAt; return e ? st.filter((s, i) => t(ici[i]) !== t(b[s].filter(x => (s === 'etudes' ? x.id : x.etudeId) === e))).join(', ') : 'aucune étude'; } finally { db.close(); }
}, ['etudes', 'visites', 'anomalies']);
/* le traitement de la photo suivante attend window.__lacher */
const tenirPhoto = w => w.evaluate(() => { const P = HTMLCanvasElement.prototype, t = P.toBlob; let ok; const suite = new Promise(r => { ok = r; }); window.__lacher = ok; P.toBlob = function(){ P.toBlob = t; const a = arguments; suite.then(() => t.apply(this, a)); }; });
const photoFictive = async (w, g) => ({name: 'image-fictive.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(await w.evaluate(async g => { let s = ''; new Uint8Array(await window.__image(g, 640, 480)).forEach(x => { s += String.fromCharCode(x); }); return btoa(s); }, g), 'base64')});
/* avant : posé une fois l'image faite, juste avant l'ajout */
async function ajouterPhoto(w, g, avant){ const f = await photoFictive(w, g); await avant(); await w.evaluate(() => window.__VT.ACTIONS['photo-gal']()); await w.setInputFiles('#in-gallery', f); }
const messages = w => w.evaluate(() => window.__toasts.slice());
/* page passée en arrière-plan (h) ou rendue à l'écran ; second affichage de l'application sur la même base, en arrière-plan ; de l'un à l'autre */
const voir = (w, h) => w.evaluate(h => { Object.defineProperty(document, 'visibilityState', {configurable: true, get: () => h ? 'hidden' : 'visible'}); document.dispatchEvent(new Event('visibilitychange')); }, h);
async function second(A, h, s){ const q = await A.ctx.newPage(); q.setDefaultTimeout(ATT); await q.goto(A.url + 'index.html' + h); await q.waitForSelector(s); await voir(q, true); await A.p.bringToFront(); return q; }
async function passer(de, a){ await voir(de, true); await a.bringToFront(); await a.evaluate(() => { window.__toasts.length = 0; }); await voir(a, false); await C.pause(a, 300); }
/* bandeau : son texte quand il se voit, '' sinon */
const bandeau = w => w.evaluate(() => { const b = document.querySelector('#bandeau'); return b && b.getClientRects().length ? b.querySelector('span').textContent : ''; });
const attendBandeau = (w, t, ms) => attend(w, t => { const b = document.querySelector('#bandeau'); return (b && b.getClientRects().length ? b.querySelector('span').textContent : '') === t; }, t, ms);
const reessayer = w => w.click('#bandeau button', {timeout: 2000}).then(() => true, () => false);
const fenetre = w => w.evaluate(() => { const f = Array.from(document.querySelectorAll('#modal-root .modal')).pop(), t = window.__toasts; return {message: t[t.length - 1] || '', attente: !!document.querySelector('#modal-root [aria-busy="true"]'), titre: f ? f.querySelector('.m-title').textContent : '',
  texte: f ? f.querySelector('.m-body').textContent.trim() : '', boutons: f ? Array.from(f.querySelectorAll('button')).map(b => b.textContent) : []}; });
/* « Restaurer une sauvegarde », de l'accueil, « Remplacer » confirmé si l'étude est là ; rend ce que l'écran dit à la fin */
async function restaurer(w, zip, avant){
  await va(w, '#/'); await w.waitForSelector('[data-act="pick-zip"]'); await w.evaluate(() => { window.__toasts.length = 0; });
  await w.setInputFiles('#in-zip', {name: 'sauvegarde-fictive.zip', mimeType: 'application/zip', buffer: zip});
  const suite = () => w.waitForFunction(() => { const t = document.querySelector('#modal-root .m-title'); return document.querySelector('#modal-root .btn.danger-solid') ? 'question'
    : window.__toasts.some(x => /^Étude restaurée|^Restauration impossible|illisible\.|n'est pas un export/.test(x)) || (t && t.textContent === 'Restauration impossible') ? 'fin' : ''; }, null, {timeout: 20000}).then(h => h.jsonValue());
  let question = ''; if (await suite() === 'question'){ question = (await fenetre(w)).texte; if (avant) await avant(); await w.click('#modal-root .btn.danger-solid'); await attend(w, () => !document.querySelector('#modal-root .btn.danger-solid')); await suite(); }
  await C.pause(w, 250); const f = await fenetre(w); f.question = question; if (/^Étude restaurée/.test(f.message)) await attend(w, () => !!document.querySelector('.vrow')); return f;
}
/* calque du fond coché ou décoché, croquis ouvert : son rang */
const calque = async (w, i) => { if (!await w.locator('.vc .vc-cal').count()) await w.click('.vc [data-p="calques"]'); return w.evaluate(i => { const c = document.querySelectorAll('.vc .vc-cal input')[i]; c.click(); return +c.dataset.k; }, i); };
/* dessin injecté dans le croquis ouvert, compté comme un changement (rang et date) et enregistré, comme après un geste */
async function dessiner(w, el){ await C.injecter(w, {el}); await w.evaluate(() => { const ed = window.__vcEd, d = ed.etat.doc; d.rev = (d.rev || 0) + 1; d.modifie = new Date().toISOString(); ed.enregistrer(); }); await C.pause(w, 450); }
const exporter = w => w.evaluate(async () => {
  const S0 = window.__VT_SAVE; let b = null; window.__VT_SAVE = async x => { b = x; return true; }; try { await window.__VT.exportEtude(); } finally { window.__VT_SAVE = S0; }
  const u = new Uint8Array(await b.arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s);
});
async function poser(A){ A.p.setDefaultTimeout(ATT); await A.ctx.addInitScript(outils); await A.p.reload(); await A.p.waitForSelector('[data-act="etude-new"]'); }
/* étude type, faite une seule fois : deux dossiers ; le premier a un croquis sur le fond fictif, une façade, A1 (quatre photos) et A2 (deux) ;
   sa sauvegarde (l'export de l'application), ses identifiants et le relevé de la base d'origine */
let TYPE = null;
const type = () => TYPE = TYPE || (async () => {
  const A = await C.ouvrir({fuseau: 'Europe/Paris'}), p = A.p;
  try {
    await poser(A); await C.etudeEtDossier(p); await C.ouvrirCroquis(p); await dessiner(p, [C.P('w', 'wc', 6, 5), C.P('b', 'boite_eu', 12, 5)]); await C.fermerCroquis(p);
    const ids = await p.evaluate(async () => {
      const DB = window.__VT.DB, e = window.__VT.S.etude, v = window.__VT.S.visites[0], T = k => '2026-12-01T08:' + String(k).padStart(2, '0') + ':00.000Z'; let n = 0;
      const photo = async (aid, role) => { const r = {id: 'photo-fictive-' + (++n), anomalieId: aid, visiteId: v.id, etudeId: e.id, data: await window.__image(n), type: 'image/jpeg', w: 320, h: 240, createdAt: T(n)}; if (role) r.role = role; await DB.put('photos', r); return r.id; };
      const anom = async (id, obs, np) => { const a = {id, etudeId: e.id, visiteId: v.id, reseau: 'EU', observation: obs, preconisation: 'remise en état', localisation: '', photos: [], photoNonRequise: false, brouillon: false, createdAt: T(20 + n), updatedAt: T(30)}; while (np--) a.photos.push(await photo(id)); await DB.put('anomalies', a); };
      await anom('anomalie-fictive-1', 'Boîte de branchement sous enrobé', 4); await anom('anomalie-fictive-2', 'Regard sans cunette', 2);
      v.observations = 'Note de la sauvegarde'; v.facade = {pid: await photo(null, 'facade'), createdAt: T(n)}; await DB.put('visites', v);
      const v2 = JSON.parse(JSON.stringify(Object.assign({}, v, {id: 'dossier-fictif-2', numero: '2', adresse: '14 rue Fictive', ordre: 1, observations: ''}))); delete v2.facade; delete v2.constat; await DB.put('visites', v2);
      return {e: e.id, v: v.id, v2: v2.id, a1: 'anomalie-fictive-1', a2: 'anomalie-fictive-2'};
    });
    await p.reload(); await p.waitForSelector('[data-act="vc-ouvrir"]'); const etat = await releve(p, true);
    return {zip: Buffer.from(await exporter(p), 'base64'), ids, etat, dossier: '#/e/' + ids.e + '/v/' + ids.v};
  } finally { await A.fermer(); }
})();
/* sur l'appareil, l'étude a changé depuis la sauvegarde : son nom, cinq des six photos ôtées, deux neuves, une autre façade, note et croquis changés, une
   anomalie et un dossier de plus */
const changer = (w, ids) => w.evaluate(async ids => {
  const DB = window.__VT.DB, v = await DB.get('visites', ids.v), a = await DB.get('anomalies', ids.a1), b = await DB.get('anomalies', ids.a2), d = await DB.get('plans', ids.v), t = '2026-12-02T09:00:00.000Z';
  const photo = async (g, aid, role) => { const r = {id: 'photo-appareil-' + g, anomalieId: aid, visiteId: ids.v, etudeId: ids.e, data: await window.__image(100 + g), type: 'image/jpeg', w: 320, h: 240, createdAt: t}; if (role) r.role = role; await DB.put('photos', r); return r.id; };
  await DB.delMany('photos', a.photos.slice(1).concat(b.photos, v.facade.pid));
  a.photos = [a.photos[0], await photo(1, a.id)]; b.photos = [await photo(2, b.id)]; b.observation = 'Regard sans cunette, revu'; await DB.putMany('anomalies', [a, b, Object.assign({}, b, {id: 'anomalie-appareil', photos: [], observation: 'Fissure'})]);
  v.facade = {pid: await photo(3, null, 'facade'), createdAt: t}; v.observations = 'Note de l\'appareil'; await DB.putMany('visites', [v, Object.assign({}, v, {id: 'dossier-appareil', numero: '3', facade: undefined})]);
  d.el[0].x += 1; d.rev = (d.rev || 0) + 1; await DB.put('plans', d); await DB.put('etudes', Object.assign(await DB.get('etudes', ids.e), {nom: 'Étude fictive, renommée', updatedAt: t}));
}, ids);
/* par le dossier d'abord, comme au doigt : « Retour » y ramène */
async function dossier(w, T, h){ await va(w, T.dossier); if (h) await va(w, T.dossier + h); const s = !h ? '[data-vf="observations"]' : /\/a\//.test(h) ? '[data-af="observation"]' : '[data-cf]'; await w.waitForSelector(s); }
/* l'étude s'ouvre et se modifie : la note du dossier arrive en base */
async function modifiable(w, T, note){ try { await dossier(w, T); await w.fill('[data-vf="observations"]', note, {timeout: 2000}); return await quand(w, b => un(b, 'visites', T.ids.v).observations === note, 2500); } catch (e){ return false; } }
async function cas(nom, o, fn){
  if (SEUL.length && SEUL.indexOf(nom) < 0) return;
  let A = null;
  try {
    const T = await type(); A = await C.ouvrir({fuseau: 'Europe/Paris', viewport: o.viewport}); if (o.horloge) await A.p.clock.install({time: new Date('2026-12-03T08:00:00Z')});
    await poser(A); if (!o.vide) await restaurer(A.p, T.zip); await fn(A.p, T, A);
    const ex = A.erreurs.filter(x => /exception/.test(x)); R.ok(!ex.length, nom + ' : aucune exception dans la page' + (ex.length ? ' : ' + ex.slice(0, 2).join(' | ').slice(0, 260) : ''));
  } catch (e){ R.ok(false, nom + ' : exception du test : ' + String(e && e.message || e).split('\n')[0].slice(0, 260)); }
  finally { if (A) await A.fermer(); }
}
/* étape d'un cas : son échec n'empêche pas les suivantes */
async function etape(nom, fn){ try { await fn(nom); } catch (e){ R.ok(false, nom + ' : exception du test : ' + String(e && e.message || e).split('\n')[0].slice(0, 220)); } }
const REFUS = [['à la 1re photo', {photos: 1}], ['à la 4e photo', {photos: 4}], ['à la 4e photo, erreur levée', {photos: 4}, 'leve'], ['au fond', {fonds: 1}], ['au croquis', {plans: 1}], ['aux dossiers', {visites: 1}], ['à l\'étude', {etudes: 1}], ['à l\'étude, erreur levée', {etudes: 1}, 'leve']];

(async () => {
  await cas('1', {}, async (p, T) => {
    await changer(p, T.ids); await p.reload(); await p.waitForSelector('.vrow'); await garder(p); const av = await releve(p); let k = 0;
    for (const [quoi, rang, facon] of REFUS) if (!rang.fonds) await etape('1, « Remplacer » refusé ' + quoi, async n => {
      if (k++) await remettre(p); await refuser(p, rang, {facon: facon || ''}); const f = await restaurer(p, T.zip), e = ecart(av, await releve(p));
      R.ok(await p.evaluate(() => window.__place.refus > 0), n + ' : témoin, une écriture a été refusée');
      R.ok(!e, n + ' : base identique à l\'octet' + (e ? ' ; ' + e : ''));
      R.ok(!f.attente && f.titre === 'Restauration impossible' && f.texte === PLEIN + INTACTE && f.boutons.length === 1, n + ' : fenêtre d\'attente fermée, message qui reste' + (f.texte === PLEIN + INTACTE ? '' : ' ; vu : ' + J(f)));
      await liberer(p); if (f.boutons.length === 1) await p.click('#modal-root button'); R.ok(await modifiable(p, T, 'Note après l\'échec ' + k), n + ' : l\'étude s\'ouvre et se modifie');
    });
    await remettre(p); const f = await restaurer(p, T.zip), b = await base(p), e = ecart(T.etat, await releve(p, true), ETUDE);
    R.ok(f.message === 'Étude restaurée : 2 dossiers, 1 croquis de terrain' && !f.titre && !e && orphelines(b) === '0/0', '1, place revenue : étude restaurée, aucune photo orpheline (' + orphelines(b) + ')' + (e ? ' ; ' + e : '') + ' ; ' + f.message);
  });
  await cas('1b', {}, async (p, T) => {
    await changer(p, T.ids); await p.reload(); await p.waitForSelector('.vrow'); const av = await releve(p); await refuser(p, {photos: 2}, {nom: 'UnknownError'}); const f = await restaurer(p, T.zip), e = ecart(av, await releve(p));
    R.ok(!e, '1b autre panne : base identique à l\'octet' + (e ? ' ; ' + e : '')); R.ok(!f.attente && f.titre === 'Restauration impossible' && f.texte === 'L\'appareil a refusé l\'opération.' + INTACTE, '1b : message qui reste, avec sa raison en français ; vu : ' + J(f));
  });
  const NOTE = 'Le chien est dans la cour, sonner au portail', OBS = 'Regard sans cunette, fissuré';
  await cas('1c', {}, async (p, T) => {
    const attendre = async t => { await dossier(p, T); await refuser(p, {'*': 1}); await p.fill('[data-vf="observations"]', t); return attendBandeau(p, KO_PLACE, 3000); };
    await etape('1c saisie refusée en attente, « Remplacer » refusé', async n => {
      const m = await attendre('Saisie d\'avant'), av = await releve(p), f = await restaurer(p, T.zip), e = ecart(av, await releve(p)); R.ok(m && !e && f.texte === PLEIN + INTACTE, n + ' : base identique' + (e ? ' ; ' + e : ''));
      await p.click('#modal-root button'); const m2 = await attendBandeau(p, KO_PLACE, 3000); await liberer(p); await reessayer(p); R.ok(m2 && await quand(p, b => un(b, 'visites', T.ids.v).observations === 'Saisie d\'avant', 3000), n + ' : elle attend toujours, puis s\'écrit');
    });
    await etape('1c saisie refusée en attente, « Remplacer »', async n => {
      await dossier(p, T); await C.ouvrirCroquis(p, {dejaCommence: true}); const vis = () => p.evaluate(() => window.__vcEd.etat.fond.calques.map(c => c.vis ? 1 : 0).join('')), v0 = await vis(); await calque(p, 0); const v1 = await vis(); await C.pause(p, 1100); await C.fermerCroquis(p);
      const m = await attendre('Saisie refusée'), f = await restaurer(p, T.zip, () => liberer(p)); await C.pause(p, 700); const e = ecart(T.etat, await releve(p, true), ETUDE), x = await memoire(p);
      R.ok(m && /^Étude restaurée/.test(f.message) && !e && !x && await bandeau(p) === '', n + ' : l\'ancienne saisie ne revient ni en base ni à l\'écran' + (e || x ? ' ; base : ' + e + ' ; écran : ' + x : '') + ' ; ' + f.message);
      await dossier(p, T); await C.ouvrirCroquis(p, {dejaCommence: true}); const v2 = await vis(); await C.fermerCroquis(p); R.ok(v0 !== v1 && v2 === v0, n + ' : le croquis s\'ouvre avec les calques de la sauvegarde');
    });
    await etape('1c photo en cours pendant « Remplacer »', async n => {
      await dossier(p, T, '/a/' + T.ids.a2); await ajouterPhoto(p, 301, () => tenirPhoto(p)); const f = await restaurer(p, T.zip, () => p.evaluate(() => { setTimeout(window.__lacher, 2500); })); await C.pause(p, 3300); const b = await base(p), e = ecart(T.etat, await releve(p, true), ETUDE), x = await memoire(p);
      R.ok(/^Étude restaurée/.test(f.message) && !e && !x && orphelines(b) === '0/0', n + ' : elle finit d\'abord, l\'étude est celle de la sauvegarde' + (e || x ? ' ; base : ' + e + ' ; écran : ' + x : '') + ' (' + orphelines(b) + ')');
    });
    await etape('1c photo en cours et saisie refusée, « Remplacer » refusé', async n => {
      await dossier(p, T, '/a/' + T.ids.a2); await refuser(p, {anomalies: 1}); await p.fill('[data-af="observation"]', OBS); const m = await attendBandeau(p, KO_PLACE, 3000); await ajouterPhoto(p, 303, () => tenirPhoto(p));
      const f = await restaurer(p, T.zip, async () => { await refuser(p, {etudes: 1}); await p.evaluate(() => { setTimeout(window.__lacher, 1500); }); }); await C.pause(p, 700); const b = await base(p), a = un(b, 'anomalies', T.ids.a2); R.ok(m && f.texte === PLEIN + INTACTE && a.observation === OBS && a.photos.length === 3 && orphelines(b) === '0/0', n + ' : la photo et la saisie y sont (' + a.photos.length + ' photos, ' + orphelines(b) + ') ; vu : ' + J(a.observation));
    });
  });

  await cas('2', {vide: true}, async (p, T) => {
    await garder(p); const av = await releve(p); let k = 0;
    for (const [quoi, rang, facon] of REFUS) await etape('2, étude absente, refus ' + quoi, async n => {
      if (k++) await remettre(p); await refuser(p, rang, {facon: facon || ''}); const f = await restaurer(p, T.zip), e = ecart(av, await releve(p));
      R.ok(!e, n + ' : rien en base' + (e ? ' ; ' + e : '')); R.ok(!f.attente && f.titre === 'Restauration impossible' && f.texte === PLEIN + RIEN && f.boutons.length === 1, n + ' : message qui reste' + (f.texte === PLEIN + RIEN ? '' : ' ; vu : ' + J(f)));
    });
    await remettre(p); const f = await restaurer(p, T.zip), e = ecart(T.etat, await releve(p, true), ETUDE); R.ok(/^Étude restaurée : 2 dossiers, 1 croquis de terrain$/.test(f.message) && !e, '2, place revenue : étude restaurée ; ' + f.message + (e ? ' ; ' + e : ''));
  });

  const note = (T, t) => b => un(b, 'visites', T.ids.v).observations === t, obs = (T, t) => b => un(b, 'anomalies', T.ids.a2).observation === t;
  await cas('3', {horloge: true}, async (p, T) => {
    await dossier(p, T); await p.clock.pauseAt(new Date('2026-12-03T10:00:00Z')); await refuser(p, {'*': 1}); await p.fill('[data-vf="observations"]', NOTE); await p.clock.runFor(400); await C.pause(p, 150);
    R.ok(await bandeau(p) === KO_PLACE && !note(T, NOTE)(await base(p)), '3 saisie refusée : le bandeau le dit ; vu : ' + J(await bandeau(p)));
    const essais = []; let n = await p.evaluate(() => window.__place.refus);
    for (let s = 1; s <= 200; s++){ await p.clock.runFor(1000); await C.pause(p, 12); if (await p.evaluate(n => window.__place.refus > n, n)){ essais.push(s); await C.pause(p, 200); n = await p.evaluate(() => window.__place.refus); } }
    const ec = essais.map((s, i) => s - (essais[i - 1] || 0)); R.ok(ec.length >= 4 && ec[0] >= 8 && ec[0] <= 11 && ec[3] >= 50 && ec.every((x, i) => x <= 61 && (!i || x >= ec[i - 1] - 1)), '3 : essayée d\'office, 10 s puis de plus en plus espacé, 60 s au plus ; intervalles : ' + J(ec));
    await liberer(p); for (let s = 0; s < 61 && !(await p.evaluate(() => window.__place.faits.length)); s++){ await p.clock.runFor(1000); await C.pause(p, 12); }
    await C.pause(p, 200); R.ok(note(T, NOTE)(await base(p)), '3 place revenue : réécrite sans geste'); R.ok(await bandeau(p) === '' && (await messages(p)).filter(m => m === FAIT).length === 1, '3 : bandeau ôté, « ' + FAIT + ' » une fois ; vu : ' + J(await messages(p)));
    n = await p.evaluate(() => window.__place.faits.length); await p.clock.runFor(130000); await C.pause(p, 100); R.ok(await p.evaluate(() => window.__place.faits.length) === n && n > 0, '3 : file vide, plus aucun essai');
    await p.clock.resume(); await p.reload(); await p.waitForSelector('[data-vf="observations"]'); R.ok(await p.inputValue('[data-vf="observations"]') === NOTE, '3 page rechargée : la saisie y est');
  });
  await cas('3b', {}, async (p, T) => {
    const refusee = async (n, h, champ, texte, cond) => { await dossier(p, T, h); await refuser(p, {'*': 1}); await p.fill(champ, texte); const v = await attendBandeau(p, KO_PLACE, 3000); R.ok(v && !cond(await base(p)), n + ' : refusée, le bandeau le dit'); };
    const ecrite = async (n, cond) => { const v = await quand(p, cond, 3000); R.ok(v, n + ' : réécrite' + (v ? '' : ', non')); R.ok(v && await attendBandeau(p, '', 2000) && (await messages(p)).indexOf(FAIT) >= 0, n + ' : bandeau ôté, « ' + FAIT + ' »'); await p.evaluate(() => { window.__toasts.length = 0; }); };
    await etape('3b par le geste suivant', async n => { await refusee(n, '/a/' + T.ids.a2, '[data-af="observation"]', OBS, obs(T, OBS)); await liberer(p); await p.click('[data-act="back"]'); await ecrite(n, obs(T, OBS)); });
    await etape('3b au retour à l\'écran', async n => { await refusee(n, '', '[data-vf="observations"]', NOTE, note(T, NOTE));
      await voir(p, true); await C.pause(p, 300); await liberer(p); await voir(p, false); await ecrite(n, note(T, NOTE)); });
    await etape('3b par « Réessayer »', async n => { await refusee(n, '', '[data-vf="obsEP"]', 'Rejet au caniveau', b => un(b, 'visites', T.ids.v).obsEP === 'Rejet au caniveau'); for (const facon of ['', 'leve']){ await refuser(p, {'*': 1}, {facon}); await reessayer(p); await C.pause(p, 400); R.ok(await bandeau(p) === KO_PLACE, n + ' : place toujours pleine' + (facon && ', erreur levée') + ', le bandeau reste ; vu : ' + J(await bandeau(p))); }
      await liberer(p); await reessayer(p); await ecrite(n, b => un(b, 'visites', T.ids.v).obsEP === 'Rejet au caniveau'); });
    await dossier(p, T); await p.reload(); await p.waitForSelector('[data-vf="observations"]'); const x = [await p.inputValue('[data-vf="observations"]'), await p.inputValue('[data-vf="obsEP"]')]; await dossier(p, T, '/a/' + T.ids.a2); x.push(await p.inputValue('[data-af="observation"]')); R.ok(J(x) === J([NOTE, 'Rejet au caniveau', OBS]), '3b page rechargée : les trois saisies y sont ; vu : ' + J(x));
  });
  await cas('3c', {}, async (p, T) => {
    const faits = () => p.evaluate(() => { const o = {}; window.__place.faits.forEach(x => { const s = x.split(':')[0]; o[s] = (o[s] || 0) + 1; }); return o; });
    await etape('3c plusieurs objets', async n => {
      await dossier(p, T, '/a/' + T.ids.a2); await refuser(p, {'*': 1}); await p.fill('[data-af="observation"]', OBS); await C.pause(p, 450); await p.click('[data-act="back"]'); await p.waitForSelector('[data-vf="observations"]'); await p.fill('[data-vf="observations"]', 'Le chien'); await C.pause(p, 450); await p.fill('[data-vf="observations"]', NOTE); await C.pause(p, 450);
      await C.ouvrirCroquis(p, {dejaCommence: true}); await dessiner(p, [C.P('w', 'wc', 6, 5), C.P('b', 'boite_eu', 12, 5), C.P('n', 'evier', 9, 8)]); R.ok(await attendBandeau(p, KO_PLACE, 1500), n + ' : bandeau croquis ouvert'); await C.fermerCroquis(p);
      const plein = b => note(T, NOTE)(b) && obs(T, OBS)(b) && (un(b, 'plans', T.ids.v).el || []).some(e => e.id === 'n'), b0 = await base(p); R.ok(!note(T, 'Le chien')(b0) && !plein(b0) && un(b0, 'plans', T.ids.v).el.length === 2, n + ' : témoin, rien en base');
      await liberer(p); await reessayer(p); R.ok(await quand(p, plein, 3000), n + ' : note, anomalie et croquis réécrits, dans leur dernière version'); await attendBandeau(p, '', 2000); const o = await faits(); R.ok(o.visites === 1 && o.plans === 1 && o.etudes === 1, n + ' : une seule écriture chacun ; vu : ' + J(o));
    });
    await etape('3c suppression entre-temps', async n => {
      await dossier(p, T, '/a/' + T.ids.a2); await refuser(p, {'*': 1}); await p.fill('[data-af="observation"]', 'Texte perdu avec l\'anomalie'); await C.pause(p, 450); await p.click('[data-act="del-anom"]'); await p.click('#modal-root .btn.danger-solid'); await p.waitForSelector('[data-vf="observations"]'); await liberer(p); await reessayer(p);
      R.ok(await attendBandeau(p, '', 3000), n + ' : bandeau ôté'); await C.pause(p, 400); const b = await base(p); R.ok(!un(b, 'anomalies', T.ids.a2).id && b.photos.every(x => x.anomalieId !== T.ids.a2) && (await messages(p)).indexOf(FAIT) >= 0, n + ' : l\'anomalie ne revient pas, le reste s\'écrit'); });
    await etape('3c deux calques du fond', async n => {
      await dossier(p, T); await C.ouvrirCroquis(p, {dejaCommence: true}); const vis = async () => (await base(p)).fonds[0].calques.map(c => c.vis ? 1 : 0), v0 = await vis(); await refuser(p, {fonds: 1}); const k = [await calque(p, 0)]; const m = await attendBandeau(p, KO_PLACE, 4000); k.push(await calque(p, 1)); await C.pause(p, 1300);
      const v1 = await vis(); await liberer(p); await reessayer(p); await attendBandeau(p, '', 3000); const v2 = await vis(); await C.fermerCroquis(p); R.ok(m && J(v1) === J(v0) && J(v2) === J(v0.map((x, i) => k.indexOf(i) >= 0 ? 1 - x : x)), n + ' : refusés, puis écrits tous les deux ; ' + v0.join('') + ' ' + v1.join('') + ' ' + v2.join('') + ', calques ' + k); });
    await etape('3c nouvelle frappe pendant l\'écriture', async n => {
      await dossier(p, T); await p.evaluate(() => { const D = window.__VT.DB, put = D.put; D.put = function(st){ const r = put.apply(this, arguments); return st === 'visites' ? r.then(x => new Promise(ok => { setTimeout(() => ok(x), 900); })) : r; }; });
      await p.fill('[data-vf="observations"]', 'Le chien'); const t = await quand(p, note(T, 'Le chien'), 3000); await p.fill('[data-vf="observations"]', NOTE); R.ok(t && await quand(p, note(T, NOTE), 4000), n + ' : elle est écrite aussi'); });
  });
  await cas('3d', {}, async (p, T, A) => {
    await dossier(p, T); const q = await second(A, T.dossier, '[data-vf="observations"]'); await refuser(p, {'*': 1}); await p.fill('[data-vf="observations"]', NOTE); R.ok(await attendBandeau(p, KO_PLACE, 3000), '3d saisie refusée dans un affichage : bandeau');
    await passer(p, q); await q.fill('[data-vf="obsEP"]', 'Rejet au caniveau'); await quand(q, b => un(b, 'visites', T.ids.v).obsEP === 'Rejet au caniveau'); const b0 = un(await base(q), 'visites', T.ids.v);
    await liberer(p); await passer(q, p); R.ok(await attend(p, t => window.__toasts.indexOf(t) >= 0, RELU, 4000), '3d étude changée dans l\'autre : ' + RELU + ' ; vu : ' + J(await messages(p))); await C.pause(p, 600);
    const b1 = un(await base(p), 'visites', T.ids.v); R.ok(J(b1) === J(b0) && b1.obsEP === 'Rejet au caniveau', '3d : la saisie refusée n\'écrase pas l\'autre'); R.ok(await bandeau(p) === '' && await p.inputValue('[data-vf="obsEP"]') === 'Rejet au caniveau', '3d : écran relu, bandeau ôté');
    await etape('3d saisie écrite, seule la date de l\'étude refusée, l\'étude renommée dans l\'autre', async n => {
      await refuser(p, {etudes: 1}); await p.fill('[data-vf="observations"]', NOTE); const m = await attendBandeau(p, KO_PLACE, 3000) && note(T, NOTE)(await base(p)); await passer(p, q); await C.pause(q, 1500);
      await q.evaluate(async () => { const V = window.__VT, e = V.S.etude; e.nom = 'Étude fictive, renommée'; e.updatedAt = new Date().toISOString(); await V.DB.put('etudes', e); }); await liberer(p); await passer(q, p); await C.pause(p, 1800); const l = await messages(p), b = await base(p), x = await memoire(p);
      R.ok(m && b.etudes[0].nom === 'Étude fictive, renommée' && note(T, NOTE)(b) && !x && await bandeau(p) === '' && !l.some(z => /[Rr]efaites/.test(z)), n + ' : rien n\'est à refaire, et l\'écran est la base ; vu : ' + J([m, b.etudes[0].nom, x, l]));
    });
  });
  await cas('3e', {}, async (p, T) => {
    /* deux études ; la première a une anomalie et un croquis refusés */
    const autre = '#/e/etude-fictive-2', nomme = b => un(b, 'anomalies', T.ids.a2), dessine = d => (d.el || []).some(e => e.id === 'n'); await p.evaluate(async e => { const DB = window.__VT.DB; await DB.put('etudes', Object.assign(await DB.get('etudes', e), {id: 'etude-fictive-2', nom: 'Autre étude fictive'})); }, T.ids.e);
    await dossier(p, T); await refuser(p, {'*': 1}); await C.ouvrirCroquis(p, {dejaCommence: true}); await dessiner(p, [C.P('w', 'wc', 6, 5), C.P('b', 'boite_eu', 12, 5), C.P('n', 'evier', 9, 8)]); await C.fermerCroquis(p); await dossier(p, T, '/a/' + T.ids.a2); await p.fill('[data-af="observation"]', OBS); await C.pause(p, 450);
    await etape('3e étude quittée puis rouverte', async n => { await va(p, autre); await attend(p, h => window.__VT.S.shownHash === h, autre); await dossier(p, T, '/a/' + T.ids.a2); const vu = await p.inputValue('[data-af="observation"]'), b = await base(p); R.ok(vu === OBS && !obs(T, OBS)(b) && await bandeau(p) === KO_PLACE, n + ' : la saisie refusée est à l\'écran, pas l\'ancien texte ; vu : ' + J(vu)); });
    await etape('3e export', async n => { const z = await JSZip.loadAsync(Buffer.from(await exporter(p), 'base64')), d = JSON.parse(await z.file(/vede-terrain-sauvegarde\.json$/)[0].async('string')), b = await base(p); R.ok(nomme(d).observation === OBS && dessine(d.plans[0]) && !dessine(un(b, 'plans', T.ids.v)), n + ' : la sauvegarde a les saisies que l\'appareil refuse, croquis compris'); });
    await etape('3e photo finie dans l\'autre étude', async n => {
      await dossier(p, T, '/a/' + T.ids.a2); await ajouterPhoto(p, 302, () => tenirPhoto(p)); await va(p, autre); await attend(p, h => window.__VT.S.shownHash === h, autre); R.ok(!obs(T, OBS)(await base(p)), n + ' : témoin, le texte attend'); await p.evaluate(() => { Object.assign(window.__place, {rang: null, plein: false}); window.__lacher(); });
      const ok = await quand(p, b => obs(T, OBS)(b) && nomme(b).photos.length === 3 && dessine(un(b, 'plans', T.ids.v)), 14000), b = await base(p); R.ok(ok && orphelines(b) === '0/0' && await attendBandeau(p, '', 3000), n + ' : le texte refusé, la photo et le croquis y sont (' + nomme(b).photos.length + ' photos, ' + orphelines(b) + ')');
      await dossier(p, T, '/a/' + T.ids.a2); const x = await memoire(p); R.ok(!x && await p.inputValue('[data-af="observation"]') === OBS, n + ' : l\'écran est la base' + (x ? ' ; ' + x : ''));
    });
    await etape('3e appareil presque plein : texte long refusé encore, photo finie dans l\'autre étude', async n => {
      const long = OBS + ', à revoir'.repeat(400); await refuser(p, {anomalies: 1}, {taille: 3000}); await p.fill('[data-af="observation"]', long); const m = await attendBandeau(p, KO_PLACE, 3000); await ajouterPhoto(p, 304, () => tenirPhoto(p)); await va(p, autre); await attend(p, h => window.__VT.S.shownHash === h, autre);
      await p.evaluate(() => { window.__toasts.length = 0; window.__lacher(); }); const d = await attend(p, () => window.__toasts.some(x => /photo.*non enregistrée/i.test(x)), null, 6000); await liberer(p); await reessayer(p); const ok = await quand(p, obs(T, long), 4000), b = await base(p), l = await messages(p);
      R.ok(m && d && ok && nomme(b).photos.length === 3 && orphelines(b) === '0/0' && !l.some(z => /[Rr]efaites/.test(z)), n + ' : la photo est dite non enregistrée, le texte s\'écrit ensuite ; vu : ' + J([m, d, ok, nomme(b).photos.length, orphelines(b), l]));
      await dossier(p, T, '/a/' + T.ids.a2); await p.fill('[data-af="observation"]', OBS); await quand(p, obs(T, OBS));
    });
    await etape('3e photo ajoutée pendant que le texte de la même anomalie attend, puis nouvelle frappe', async n => {
      await refuser(p, {'*': 1}); await p.fill('[data-af="observation"]', OBS + ' (2)'); const m = await attendBandeau(p, KO_PLACE, 3000); await ajouterPhoto(p, 303, () => tenirPhoto(p)); await C.pause(p, 500);
      await p.evaluate(t => { const D = window.__VT.DB, put = D.put; window.__toasts.length = 0; Object.assign(window.__place, {rang: null, plein: false}); D.put = function(st){ const r = put.apply(this, arguments); if (st === 'anomalies'){ D.put = put; r.then(() => { const e = document.querySelector('[data-af="observation"]'); e.value = t; e.dispatchEvent(new Event('input', {bubbles: true})); }); } return r; }; window.__lacher(); }, OBS + ' (3)');
      const ok = await quand(p, b => obs(T, OBS + ' (3)')(b) && nomme(b).photos.length === 4, 4000) && await attendBandeau(p, '', 3000); await C.pause(p, 900); const l = await messages(p), x = await memoire(p); R.ok(m && ok && !x && orphelines(await base(p)) === '0/0' && !l.some(z => /Modifié|[Rr]efaites/.test(z)), n + ' : tout y est, rien n\'est à refaire ; vu : ' + J([m, ok, x, l]));
    });
  });

  /* pendant fn, une autre écriture tient la base : celles de la page attendent leur tour, dans l'ordre où elles sont créées */
  const ensemble = async (p, fn) => {
    await p.evaluate(async st => { window.__toasts.length = 0; const db = await window.__ouvrir('vede-terrain'), tx = db.transaction(st, 'readwrite'), s = tx.objectStore(st[0]); let fin = false; const tour = () => { if (!fin) s.get('-').onsuccess = tour; }; tx.oncomplete = () => db.close(); tour(); window.__finir = () => { fin = true; }; }, ETUDE);
    await fn(); await C.pause(p, 300); await p.evaluate(() => window.__finir());
  };
  /* anomalie que le croquis met au dossier (descente dite non visitable) : « Annuler » l'en retire, « Rétablir » la rend sous le même identifiant */
  const NON = '.vc [data-k="visitable"][data-v="non"]', liees = l => l.filter(a => a.croquis && a.croquis.cle).map(a => a.id), lieesBase = async p => liees((await base(p)).anomalies), lieesEcran = async p => liees(await p.evaluate(() => JSON.parse(JSON.stringify(window.__VT.S.anoms))));
  const bouton = (p, a) => p.click('.vc [data-a="' + a + '"]'), descente = async p => { await C.injecter(p, {el: [C.P('w', 'wc', 6, 5), C.P('b', 'boite_eu', 12, 5), C.P('d', 'descente', 8, 8)]}); await C.pause(p, 450); await p.evaluate(() => window.__vcEd.selectionner('d')); await p.waitForSelector(NON); };
  await cas('3f', {}, async (p, T) => {
    await dossier(p, T); await C.ouvrirCroquis(p, {dejaCommence: true});
    await etape('3f « Annuler » puis « Rétablir », base lente', async n => {
      await descente(p); await p.click(NON); const t = await quand(p, b => liees(b.anomalies).length === 1, 3000), id = await lieesBase(p); let vu = '';
      await p.evaluate(() => { const D = window.__VT.DB, run = D._run; D._run = function(){ return run.apply(this, arguments).then(r => new Promise(ok => { setTimeout(() => ok(r), 60); })); }; });
      for (const ms of [0, 60, 120]) if (!vu){ await bouton(p, 'annuler'); if (ms) await C.pause(p, ms); await bouton(p, 'refaire'); await C.pause(p, 1300); const e = await lieesEcran(p), b = await lieesBase(p); if (J(e) !== J(id) || J(b) !== J(id)) vu = ms + ' ms : ' + e.length + ' à l\'écran, ' + b.length + ' en base'; }
      await ensemble(p, async () => { await bouton(p, 'annuler'); await C.pause(p, 60); await bouton(p, 'refaire'); await C.pause(p, 900); }); await C.pause(p, 1300); const z = await lieesBase(p); if (J(z) !== J(id)) vu += ' ; base tenue : ' + z.length + ' en base';
      R.ok(t && !vu, n + ' : l\'anomalie rendue est en base' + (vu ? ' ; ' + vu : '')); await C.fermerCroquis(p); await p.reload(); await p.waitForSelector('[data-act="vc-ouvrir"]'); const r = await lieesEcran(p); R.ok(J(r) === J(id), n + ' : page rechargée, elle est au dossier' + (r.length ? '' : ', non'));
    });
    await etape('3f retirée puis rendue dans le même tour, avec deux photos', async n => {
      const np = await p.evaluate(ids => { const T = window.__VT, v = T.S.visites.find(x => x.id === ids.v), a = T.S.anoms.find(x => x.id === ids.a2), c = JSON.parse(JSON.stringify(a)); T.vcAppliquer(v, {retirer: [a.id]}); T.vcAppliquer(v, {creer: [c]}); return a.photos.length; }, T.ids);
      await C.pause(p, 900); const b = await base(p), a = un(b, 'anomalies', T.ids.a2), x = await memoire(p); R.ok(np === 2 && a.observation === 'Regard sans cunette' && !a.photos.length && b.photos.every(z => z.anomalieId !== T.ids.a2) && orphelines(b) === '0/0' && !x, n + ' : elle est en base, ses photos effacées (' + J([a.observation || 'absente', orphelines(b), x]) + ')');
    });
    await etape('3f place pleine', async n => {
      await dossier(p, T); await C.ouvrirCroquis(p, {dejaCommence: true}); await descente(p); await quand(p, b => !liees(b.anomalies).length, 3000); await refuser(p, {'*': 1}); await p.click(NON); const m = await attendBandeau(p, KO_PLACE, 3000), av = (await lieesBase(p)).length;
      await bouton(p, 'annuler'); await liberer(p); await reessayer(p); const v = await attendBandeau(p, '', 3000); await C.pause(p, 500); R.ok(m && !av && v && !(await lieesBase(p)).length, n + ' : refusée, puis retirée par « Annuler » : elle ne revient pas');
      await bouton(p, 'refaire'); const t = await quand(p, b => liees(b.anomalies).length === 1, 3000), id = await lieesBase(p); await refuser(p, {'*': 1}); await bouton(p, 'annuler'); await bouton(p, 'refaire'); const m2 = await attendBandeau(p, KO_PLACE, 3000); await liberer(p); await reessayer(p); const v2 = await attendBandeau(p, '', 3000); await C.pause(p, 300);
      R.ok(t && m2 && v2 && J(await lieesBase(p)) === J(id) && J(await lieesEcran(p)) === J(id), n + ' : retirée, puis rendue par « Rétablir » : elle attend, puis s\'écrit'); await C.fermerCroquis(p);
    });
    await etape('3f fond retiré pendant que son calque attend', async n => {
      await dossier(p, T); await C.ouvrirCroquis(p, {dejaCommence: true}); await refuser(p, {fonds: 1}); await calque(p, 0); const m = await attendBandeau(p, KO_PLACE, 4000);
      await p.evaluate(() => window.__vcEd.ouvrirPanneau('reglages')); await p.click('.vc [data-a="docSuppr"]'); await C.pause(p, 650); await p.click('.vc .vc-modal [data-r="1"]'); await p.waitForFunction(() => !document.querySelector('#modal-root .vc')); await C.pause(p, 300); const f0 = (await base(p)).fonds.length; await p.evaluate(() => { window.__toasts.length = 0; });
      await p.click('[data-act="vc-ouvrir"]'); await p.click('#modal-root button[data-m="r"]'); await p.click('#modal-root .btn.danger-solid'); const r = await quand(p, b => !b.fonds.length, 3000); await liberer(p); await reessayer(p); const v = await attendBandeau(p, '', 3000); await C.pause(p, 500);
      const l = await messages(p); R.ok(m && f0 === 1 && r && v && !(await base(p)).fonds.length && !l.some(z => /autre fenêtre/.test(z)), n + ' : il ne revient pas, et rien n\'est dit perdu ; ' + J([m, f0, r, v, (await base(p)).fonds.length, l]));
    });
  });
  /* objet neuf refusé, repris après une écriture de l'autre affichage : il s'écrit d'après ce que la base contient alors */
  const NEUVE = 'Fissure du regard', libre = async p => { await p.click('[data-act="new-anom"]'); await p.click('#modal-root button:has-text("Saisie libre")'); await p.waitForFunction(() => !document.querySelector('#modal-root .modal')); }, neuve = async p => { await p.waitForSelector('[data-act="new-anom"]'); await refuser(p, {'*': 1}); await libre(p); await p.fill('[data-af="observation"]', NEUVE); return attendBandeau(p, KO_PLACE, 3000); };
  /* travail en cours (export) : la relecture attend qu'il finisse */
  const occuper = (p, oui) => p.evaluate(oui => { if (!oui) return document.querySelector('#occupe').remove(); const e = document.createElement('i'); e.id = 'occupe'; e.setAttribute('aria-busy', 'true'); document.querySelector('#modal-root').appendChild(e); }, oui);
  const effacerDossier = async (q, h, id) => { await va(q, h); await q.waitForSelector('[data-act="v-del"]'); await q.click('[data-act="v-del"]'); await q.click('#modal-root .btn.danger-solid'); return quand(q, b => !un(b, 'visites', id).id); };
  const sansDossier = b => b.anomalies.concat(b.plans).filter(a => !un(b, 'visites', a.visiteId).id).length, dit = (p, t) => attend(p, t => window.__toasts.some(x => x.indexOf(t) === 0), t, 5000);
  await cas('3g', {}, async (p, T, A) => {
    /* dossier ajouté à la main : le seul que l'application sait supprimer */
    const D2 = '#/e/' + T.ids.e + '/v/' + T.ids.v2; await p.evaluate(async id => { const DB = window.__VT.DB; await DB.put('visites', Object.assign(await DB.get('visites', id), {manuel: true})); }, T.ids.v2); await p.reload(); await p.waitForSelector('.vrow'); await va(p, D2); const q = await second(A, T.dossier, '[data-vf="observations"]');
    await etape('3g anomalie neuve refusée, note d\'un autre dossier changée ailleurs', async n => {
      const m = await neuve(p); await passer(p, q); await q.fill('[data-vf="observations"]', NOTE); const t = await quand(q, note(T, NOTE)); await liberer(p); await passer(q, p); const ok = await quand(p, b => b.anomalies.some(a => a.observation === NEUVE), 4000); await C.pause(p, 1600); const b = await base(p), l = await messages(p), x = await memoire(p);
      R.ok(m && t && ok && note(T, NOTE)(b) && !sansDossier(b) && await bandeau(p) === '', n + ' : elle est écrite' + (ok ? '' : ', non')); R.ok(l.indexOf(RELU) < 0 && !l.some(z => /[Rr]efaites/.test(z)), n + ' : rien n\'est à refaire ; vu : ' + J(l)); R.ok(!x && await p.inputValue('[data-af="observation"]') === NEUVE, n + ' : l\'écran est la base' + (x ? ' ; ' + x : ''));
    });
    await etape('3g anomalie neuve refusée, son dossier supprimé ailleurs', async n => {
      await va(p, D2); const av = (await base(p)).anomalies.filter(a => a.visiteId !== T.ids.v2).length, m = await neuve(p); await passer(p, q); const t = await effacerDossier(q, D2, T.ids.v2);
      await liberer(p); await passer(q, p); const d = await dit(p, SANS_DOSSIER); await C.pause(p, 1600); const b = await base(p), l = await messages(p), x = await memoire(p);
      R.ok(m && t && b.anomalies.length === av && !sansDossier(b), n + ' : elle n\'est pas écrite ; ' + b.anomalies.length + ' anomalies, sans dossier : ' + sansDossier(b)); R.ok(d && l[l.length - 1] === SANS_DOSSIER && !l.some(z => /[Rr]efaites/.test(z)) && await bandeau(p) === '', n + ' : c\'est dit, l\'écran relu, sans demander de la refaire ; vu : ' + J(l));
      R.ok(!x && await p.evaluate(() => location.hash) === '#/e/' + T.ids.e, n + ' : l\'écran revient à l\'étude' + (x ? ' ; ' + x : ''));
    });
    await etape('3g dossier neuf refusé, puis son anomalie', async n => {
      await refuser(p, {visites: 1}, {taille: 1}); await p.click('.lp-search [data-act="v-new"]'); await p.waitForFunction(() => !!document.activeElement && document.activeElement.id === 'm-adr'); await p.fill('#m-adr', '18 rue Fictive'); await p.fill('#m-com', '99000 Ville-Exemple'); await p.click('#modal-root button.primary'); await p.waitForSelector('[data-act="v-del"]'); const id = await p.evaluate(() => window.__VT.S.route.vid);
      await libre(p); await p.fill('[data-af="observation"]', NEUVE); const m = await attendBandeau(p, KO_PLACE, 3000); await C.pause(p, 700); const b0 = await base(p); await passer(p, q); await va(q, T.dossier); await q.fill('[data-vf="observations"]', NOTE + ' (2)'); const t = await quand(q, note(T, NOTE + ' (2)'));
      await liberer(p); await passer(q, p); const ok = await quand(p, b => un(b, 'visites', id).id && b.anomalies.some(a => a.visiteId === id && a.observation === NEUVE), 4000); await C.pause(p, 1600); const l = await messages(p), x = await memoire(p);
      R.ok(m && t && ok && !sansDossier(b0) && !un(b0, 'visites', id).id, n + ' : elle l\'attend, puis les deux s\'écrivent ; sans dossier : ' + sansDossier(b0)); R.ok(!x && !l.some(z => /non enregistré|[Rr]efaites/.test(z)) && await bandeau(p) === '', n + ' : rien n\'est perdu ; vu : ' + J(l) + (x ? ' ; ' + x : ''));
    });
    await etape('3g la même, encore modifiée avant la relecture', async n => {
      const id = await p.evaluate(() => window.__VT.S.route.vid), h = '#/e/' + T.ids.e + '/v/' + id; await va(p, h); const m = await neuve(p); await passer(p, q); const t = await effacerDossier(q, h, id), av = (await base(q)).anomalies.length;
      await occuper(p, true); await liberer(p); await passer(q, p); const v = await attendBandeau(p, '', 3000); await C.pause(p, 300); await p.fill('[data-af="observation"]', NEUVE + ' (2)'); await C.pause(p, 900); const b = await base(p); await occuper(p, false); const d = await dit(p, SANS_DOSSIER); await C.pause(p, 900); const f = await base(p);
      R.ok(m && t && v && d && !sansDossier(b) && !sansDossier(f) && f.anomalies.length === av, n + ' : elle n\'est toujours pas écrite, et c\'est dit ; sans dossier : ' + sansDossier(b) + ', ' + sansDossier(f) + ' ; vu : ' + J(await messages(p)));
    });
    await etape('3g anomalie modifiée, refusée, supprimée ailleurs', async n => {
      const a = '/a/' + T.ids.a1; await dossier(p, T, a); await refuser(p, {'*': 1}); await p.fill('[data-af="observation"]', OBS); const m = await attendBandeau(p, KO_PLACE, 3000); await passer(p, q); await dossier(q, T, a); await q.click('[data-act="del-anom"]'); await q.click('#modal-root .btn.danger-solid'); const t = await quand(q, b => !un(b, 'anomalies', T.ids.a1).id);
      await liberer(p); await passer(q, p); const d = await dit(p, SANS_ANOM); await C.pause(p, 1600); const b = await base(p), l = await messages(p); R.ok(m && t && d && !un(b, 'anomalies', T.ids.a1).id && orphelines(b) === '0/0' && !l.some(z => /[Rr]efaites/.test(z)), n + ' : elle ne revient pas, et c\'est dit ; vu : ' + J(l));
    });
    await etape('3g côte à côte, stockage simple refusé (pas de marque, m244) : anomalie refusée ici, supprimée là', async n => {
      const a = '/a/' + T.ids.a2; await voir(q, false); for (const w of [p, q]) await dossier(w, T, a); await refuser(p, {'*': 1}); await p.fill('[data-af="observation"]', OBS); const m = await attendBandeau(p, KO_PLACE, 3000); await p.evaluate(() => { window.__toasts.length = 0; });
      await q.evaluate(() => { const P = Storage.prototype, pose = P.setItem; P.setItem = () => { throw new DOMException('refusé', 'QuotaExceededError'); }; window.__marquer = () => { P.setItem = pose; }; });
      await q.click('[data-act="del-anom"]'); await q.click('#modal-root .btn.danger-solid'); const t = await quand(q, b => !un(b, 'anomalies', T.ids.a2).id); await C.pause(p, 1300); const r = (await messages(p)).length; await liberer(p); await reessayer(p); const d = await dit(p, SANS_ANOM); await C.pause(p, 1600); const b = await base(p), x = await memoire(p); await q.evaluate(() => window.__marquer());
      R.ok(m && t && !r && d && !un(b, 'anomalies', T.ids.a2).id && orphelines(b) === '0/0' && !x, n + ' : elle ne revient pas, quitte l\'écran, et c\'est dit ; vu : ' + J([m, t, r, await messages(p)]) + (x ? ' ; ' + x : ''));
    });
    await etape('3g anomalie neuve refusée, l\'étude supprimée ailleurs', async n => {
      await dossier(p, T); const m = await neuve(p); await passer(p, q); await q.evaluate(id => window.__VT.deleteEtudeData(id), T.ids.e); const t = await quand(q, b => !b.etudes.length);
      await liberer(p); await passer(q, p); const d = await dit(p, SANS_ETUDE); await C.pause(p, 1600); const b = await base(p); R.ok(m && t && d && ETUDE.every(s => !b[s].length) && await bandeau(p) === '', n + ' : rien ne revient, et c\'est dit ; vu : ' + J(await messages(p)) + ' ; en base : ' + J(ETUDE.map(s => b[s].length)));
    });
  });
  await cas('3h', {}, async (p, T, A) => {
    const D2 = '#/e/' + T.ids.e + '/v/' + T.ids.v2, plan = b => un(b, 'plans', T.ids.v2), duDossier = b => b.anomalies.filter(a => a.visiteId === T.ids.v2); await va(p, D2); await p.waitForSelector('[data-act="vc-ouvrir"]'); const q = await second(A, D2, '[data-act="vc-ouvrir"]');
    await etape('3h croquis neuf refusé, l\'autre affichage a fait celui du dossier', async n => {
      await refuser(p, {'*': 1}); await C.ouvrirCroquis(p, {fond: false}); await descente(p); await p.click(NON); await C.pause(p, 450); await C.fermerCroquis(p); const m = await attendBandeau(p, KO_PLACE, 3000), b0 = await base(p);
      await passer(p, q); await C.ouvrirCroquis(q, {fond: false}); await dessiner(q, [C.P('x', 'douche', 6, 5), C.P('y', 'evier', 8, 5), C.P('z', 'boite_eu', 12, 5)]); await C.fermerCroquis(q); const av = plan(await base(q)); await liberer(p); await passer(q, p); const d = await dit(p, CROQUIS_PRIS); await C.pause(p, 1600); const b = await base(p), l = duDossier(b), ap = plan(b);
      R.ok(m && !plan(b0).el && (av.el || []).length === 3 && J(ap) === J(av), n + ' : celui de la base est gardé ; vu : ' + J((ap.el || []).map(e => e.t))); R.ok(d && await bandeau(p) === '', n + ' : c\'est dit ; vu : ' + J(await messages(p)));
      R.ok(l.length === 1 && /non visitable/.test(l[0].observation) && !liees(l).length, n + ' : l\'anomalie du croquis refusé reste au dossier, sans lien avec un plan ; vu : ' + J(l.map(a => [a.observation, a.croquis])));
      await C.ouvrirCroquis(p, {dejaCommence: true}); const vu = await p.evaluate(() => window.__vcEd.doc().el.map(e => e.id).join()); await C.fermerCroquis(p); const f = await base(p); R.ok(vu === 'x,y,z' && plan(f).id === av.id && duDossier(f).length === 1, n + ' : il s\'ouvre sur les deux affichages ; vu : ' + vu);
    });
    await etape('3h croquis neuf refusé, encore ouvert et modifié avant la relecture', async n => {
      await p.evaluate(async id => { const D = window.__VT.DB; await D.del('plans', id); }, T.ids.v2); for (const w of [p, q]){ await w.reload(); await w.waitForSelector('[data-act="vc-ouvrir"]'); }
      const plus = w => w.evaluate(() => { const ed = window.__vcEd, d = ed.etat.doc; d.rev = (d.rev || 0) + 1; ed.enregistrer(); }); await voir(q, true); await voir(p, false); await refuser(p, {'*': 1}); await C.ouvrirCroquis(p, {fond: false}); await dessiner(p, [C.P('w', 'wc', 6, 5), C.P('b', 'boite_eu', 12, 5)]); const m = await attendBandeau(p, KO_PLACE, 3000);
      await passer(p, q); await C.ouvrirCroquis(q, {fond: false}); await dessiner(q, [C.P('x', 'douche', 6, 5), C.P('z', 'boite_eu', 12, 5)]); await C.fermerCroquis(q); const av = plan(await base(q));
      await occuper(p, true); await liberer(p); await passer(q, p); await attendBandeau(p, '', 3000); await C.pause(p, 300);
      const ouvert = await p.evaluate(() => !!document.querySelector('#modal-root .vc')); await plus(p); await C.pause(p, 900); const b = plan(await base(p)); await occuper(p, false); await dit(p, CROQUIS_PRIS); await C.pause(p, 900); const ap = plan(await base(p));
      const l = await messages(p); R.ok(m && ouvert && (av.el || []).length === 2 && J(b) === J(av) && J(ap) === J(av) && await p.evaluate(() => !document.querySelector('#modal-root .vc')) && !l.some(z => /[Rr]efaites/.test(z)), n + ' : celui de la base est gardé, et c\'est tout ce qui est dit ; vu : ' + J([m, ouvert, (b.el || []).map(e => e.t), (ap.el || []).map(e => e.t), l]));
    });
    await etape('3h croquis supprimé dans l\'autre affichage, une anomalie du dessin attend', async n => {
      await p.evaluate(l => window.__VT.DB.delMany('anomalies', l), duDossier(await base(p)).map(a => a.id)); for (const w of [p, q]){ await w.reload(); await w.waitForSelector('[data-act="vc-ouvrir"]'); }
      await C.ouvrirCroquis(p, {dejaCommence: true}); await C.pause(p, 900); await refuser(p, {'*': 1}); await descente(p); await p.click(NON); await C.pause(p, 450); await C.fermerCroquis(p); const m = await attendBandeau(p, KO_PLACE, 3000);
      await passer(p, q); await q.evaluate(id => window.__VT.DB.del('plans', id), T.ids.v2); await liberer(p); await passer(q, p); const d = await dit(p, SANS_CROQUIS); await C.pause(p, 1600); const b = await base(p), l = duDossier(b);
      R.ok(m && d && !plan(b).el && l.length === 1 && !liees(l).length, n + ' : elle reste au dossier, sans lien avec un plan, et c\'est dit ; vu : ' + J([l.map(a => [a.observation, a.croquis]), await messages(p)]));
    });
  });
  /* même objet refusé dans les deux affichages, place revenue : celui que l'on quitte et celui où l'on revient l'écrivent au même moment. Une écriture longue
     tient la base : chacun crée sa transaction avant que celle de l'autre finisse, comme sur un appareil lent */
  await cas('3i', {}, async (p, T, A) => {
    const EP = 'Rejet au caniveau', dos = b => un(b, 'visites', T.ids.v), champ = (w, c) => w.inputValue('[data-vf="' + c + '"]'); await dossier(p, T); const q = await second(A, T.dossier, '[data-vf="observations"]');
    /* la note refusée dans p, puis le rejet du même dossier refusé dans q, à l'écran */
    const deux = async i => { await refuser(p, {'*': 1}); await p.fill('[data-vf="observations"]', NOTE + i); const m = await attendBandeau(p, KO_PLACE, 3000); await passer(p, q); await refuser(q, {'*': 1}); await q.fill('[data-vf="obsEP"]', EP + i); const m2 = await attendBandeau(q, KO_PLACE, 3000); await liberer(p); await liberer(q); return m && m2; };
    await etape('3i dossier refusé dans les deux, celui que l\'on quitte écrit d\'abord', async n => {
      const b0 = dos(await base(p)), m = await deux(' 1'); await ensemble(p, async () => { await voir(q, true); await p.bringToFront(); await voir(p, false); }); const d = await dit(p, RELU); await C.pause(p, 1200); const b = dos(await base(p)), x = await memoire(p);
      R.ok(m && b.obsEP === EP + ' 1' && b.observations === b0.observations, n + ' : l\'autre ne l\'écrase pas ; vu : ' + J([b.observations, b.obsEP])); R.ok(d && !x && await bandeau(p) === '' && await champ(p, 'obsEP') === EP + ' 1', n + ' : c\'est dit, et l\'écran est la base ; vu : ' + J(await messages(p)) + (x ? ' ; ' + x : ''));
    });
    await etape('3i dossier refusé dans les deux, celui où l\'on revient écrit d\'abord', async n => {
      const b0 = dos(await base(p)), m = await deux(' 2'); await ensemble(p, async () => { await p.bringToFront(); await voir(p, false); await q.fill('[data-vf="obsEP"]', EP + ' 2, suite'); await voir(q, true); }); await C.pause(p, 1200); const b = dos(await base(p)), l = await messages(p);
      R.ok(m && b.observations === NOTE + ' 2' && b.obsEP === b0.obsEP && l.indexOf(RELU) < 0, n + ' : l\'autre ne l\'écrase pas ; vu : ' + J([b.observations, b.obsEP, l]));
      await passer(p, q); const d = await dit(q, RELU); await C.pause(q, 1200); const x = await memoire(q); R.ok(d && !x && await bandeau(q) === '' && await champ(q, 'observations') === NOTE + ' 2', n + ' : c\'est dit au retour, et l\'écran est la base ; vu : ' + J(await messages(q)) + (x ? ' ; ' + x : '')); await passer(q, p);
    });
    await etape('3i anomalie refusée, supprimée dans l\'autre au même moment', async n => {
      const a = '/a/' + T.ids.a2; await dossier(p, T, a); await refuser(p, {'*': 1}); await p.fill('[data-af="observation"]', OBS); const m = await attendBandeau(p, KO_PLACE, 3000); await passer(p, q); await dossier(q, T, a); await liberer(p); await q.click('[data-act="del-anom"]'); await q.waitForSelector('#modal-root .btn.danger-solid');
      await ensemble(p, async () => { await q.click('#modal-root .btn.danger-solid'); await voir(q, true); await p.bringToFront(); await voir(p, false); }); const d = await dit(p, SANS_ANOM); await C.pause(p, 1200); const b = await base(p), l = await messages(p);
      R.ok(m && !un(b, 'anomalies', T.ids.a2).id && orphelines(b) === '0/0', n + ' : elle ne revient pas ; vu : ' + J([un(b, 'anomalies', T.ids.a2).observation || 'absente', orphelines(b)])); R.ok(d && !l.some(z => /[Rr]efaites/.test(z)) && await bandeau(p) === '', n + ' : c\'est dit ; vu : ' + J(l));
    });
    await etape('3i croquis refusé dans les deux', async n => {
      const plus = async (w, e) => { await dossier(w, T); await refuser(w, {'*': 1}); await C.ouvrirCroquis(w, {dejaCommence: true}); await dessiner(w, [C.P('w', 'wc', 6, 5), C.P('b', 'boite_eu', 12, 5), e]); await C.fermerCroquis(w); return attendBandeau(w, KO_PLACE, 3000); }, el = d => (d.el || []).map(e => e.id).join();
      const m = await plus(p, C.P('x', 'douche', 9, 8)); await passer(p, q); const m2 = await plus(q, C.P('y', 'evier', 9, 8)); await liberer(p); await liberer(q); await ensemble(p, async () => { await voir(q, true); await p.bringToFront(); await voir(p, false); }); const d = await dit(p, RELU); await C.pause(p, 1200); const b = un(await base(p), 'plans', T.ids.v);
      await C.ouvrirCroquis(p, {dejaCommence: true}); const vu = await p.evaluate(() => window.__vcEd.doc().el.map(e => e.id).join()); await C.fermerCroquis(p); R.ok(m && m2 && d && el(b) === 'w,b,y' && vu === 'w,b,y', n + ' : l\'autre ne l\'écrase pas, c\'est dit, et il s\'ouvre sur celui de la base ; vu : ' + J([el(b), vu, await messages(p)]));
    });
    await etape('3i un seul affichage, nouvelle frappe pendant la réécriture, refusée à son tour', async n => {
      await dossier(p, T); await refuser(p, {visites: 1}); await p.fill('[data-vf="observations"]', NOTE + ' 3'); const m = await attendBandeau(p, KO_PLACE, 3000); await refuser(p, {visites: 2});
      await p.evaluate(() => { window.__toasts.length = 0; const D = window.__VT.DB, run = D._run; D._run = function(st){ const r = run.apply(this, arguments); return [].concat(st)[0] === 'visites' ? r.then(x => new Promise(ok => { setTimeout(() => ok(x), 900); })) : r; }; }); await reessayer(p); const t = await quand(p, note(T, NOTE + ' 3'), 3000); await p.fill('[data-vf="observations"]', NOTE + ' 4'); await C.pause(p, 1800); const m2 = await bandeau(p); await liberer(p); await reessayer(p); const ok = await quand(p, note(T, NOTE + ' 4'), 3000) && await attendBandeau(p, '', 3000); await C.pause(p, 600); const l = await messages(p);
      R.ok(m && t && m2 === KO_PLACE && ok && !l.some(z => /Modifié|[Rr]efaites/.test(z)), n + ' : elle s\'écrit, rien n\'est à refaire ; vu : ' + J([m, t, m2, ok, l]));
    });
  });

  /* m244 et m245 ensemble : un affichage ne peut rien écrire (place pleine, base fermée) pendant que l'autre travaille sur la même étude */
  const EP = 'Rejet au caniveau', dos = (b, id) => un(b, 'visites', id), champ = (w, c) => w.inputValue('[data-vf="' + c + '"]'), OUI = '#modal-root .btn.danger-solid';
  const ecran = async (w, h) => { await va(w, h); return attend(w, h => window.__VT.S.shownHash === h, h); }, couper = (w, f) => w.evaluate(f => { window.__place.ferme = f; if (f) window.__VT.DB.db.close(); }, f);
  const rienARefaire = async w => !(await messages(w)).some(z => /Modifié|[Rr]efaites|non enregistré/.test(z) || ANGLAIS.test(z)), reprise = async w => { await liberer(w); await reessayer(w); };
  for (const [nom, cote] of [['10', false], ['10b', true]]) await cas(nom, {}, async (p, T, A) => {
    /* 10 : onglets en alternance ; 10b : côte à côte, tous deux à l'écran */
    const d2 = '#/e/' + T.ids.e + '/v/' + T.ids.v2; await dossier(p, T); const q = await second(A, T.dossier, '[data-vf="observations"]'); if (cote) await voir(q, false);
    const versQ = async () => { if (!cote) return passer(p, q); await q.bringToFront(); for (const w of [p, q]) await w.evaluate(() => { window.__toasts.length = 0; }); }, versP = async () => { if (!cote) return passer(q, p); await p.bringToFront(); await C.pause(p, 300); };
    const ecrit = async (h, t) => { const id = h.split('/').pop(); await ecran(q, h); await q.fill('[data-vf="obsEP"]', t); return quand(q, b => dos(b, id).obsEP === t); }, refusee = async t => { await dossier(p, T); await refuser(p, {'*': 1}); await p.fill('[data-vf="observations"]', t); return attendBandeau(p, KO_PLACE, 3000); };
    await etape(nom + ' saisie refusée, l\'autre écrit un autre dossier', async n => {
      const m = await refusee(NOTE); await versQ(); const t = await ecrit(d2, EP); await versP(); await C.pause(p, 1800); const s = await rienARefaire(p), l = await messages(p), v2 = await p.evaluate(id => window.__VT.S.visites.find(v => v.id === id).obsEP, T.ids.v2), c = await champ(p, 'observations'), k = await bandeau(p), b0 = await base(p);
      R.ok(m && t && v2 === EP && c === NOTE && k === KO_PLACE && s && !note(T, NOTE)(b0), n + ', place toujours pleine : l\'étude est relue, la saisie reste à l\'écran et attend ; vu : ' + J([m, t, v2, c, k, l]));
      await reprise(p); const ok = await quand(p, b => note(T, NOTE)(b) && dos(b, T.ids.v2).obsEP === EP, 4000), v = await attendBandeau(p, '', 3000); await C.pause(p, 900); const x = await memoire(p); R.ok(ok && v && !x && await rienARefaire(p), n + ', place rendue : elle s\'écrit, rien n\'est à refaire ; vu : ' + J([ok, v, x, await messages(p)]));
    });
    await etape(nom + ' saisie refusée, l\'autre écrit le même dossier', async n => {
      const m = await refusee(NOTE + ' (2)'), n0 = dos(await base(p), T.ids.v).observations; await versQ(); const t = await ecrit(T.dossier, EP + ' (2)'), av = J(dos(await base(q), T.ids.v)); await versP(); const d = await dit(p, RELU), v = await attendBandeau(p, '', 3000); await C.pause(p, 400); const c = [await champ(p, 'obsEP'), await champ(p, 'observations')];
      R.ok(m && t && d && v && J(c) === J([EP + ' (2)', n0]), n + ', place toujours pleine : c\'est dit, l\'écran est relu, plus rien n\'attend ; vu : ' + J([m, t, d, await bandeau(p), c, await messages(p)]));
      await liberer(p); await C.pause(p, 1800); const x = await memoire(p); R.ok(m && J(dos(await base(p), T.ids.v)) === av && !x && await bandeau(p) === '', n + ', place rendue : rien ne revient ensuite l\'écraser' + (x ? ' ; ' + x : ''));
    });
    await etape(nom + ' base fermée ici, l\'autre écrit un autre dossier', async n => {
      await dossier(p, T); await couper(p, true); await p.fill('[data-vf="observations"]', NOTE + ' (3)'); const m = await attendBandeau(p, KO_BASE), t0 = await versQ(), t = await ecrit(d2, EP + ' (3)'); await versP(); await C.pause(p, 1500);
      const e = [await ecran(p, '#/e/' + T.ids.e), await ecran(p, T.dossier)], c = await champ(p, 'observations').catch(() => ''), k = await bandeau(p), l = await messages(p); R.ok(m && t && e[0] && e[1] && c === NOTE + ' (3)' && k === KO_BASE && await rienARefaire(p), n + ' : les écrans s\'ouvrent, la saisie attend ; vu : ' + J([m, t, e, c, k, l]));
      await couper(p, false); await reessayer(p); const ok = await quand(p, b => note(T, NOTE + ' (3)')(b) && dos(b, T.ids.v2).obsEP === EP + ' (3)', 4000), v = await attendBandeau(p, '', 3000); await C.pause(p, 1200); const x = await memoire(p); R.ok(ok && v && !x && await rienARefaire(p), n + ', base rouverte : elle s\'écrit, l\'étude est relue, rien n\'est à refaire ; vu : ' + J([ok, v, x, await messages(p)]));
    });
    await etape(nom + ' base fermée ici, l\'autre écrit le même dossier', async n => {
      await dossier(p, T); await couper(p, true); await p.fill('[data-vf="observations"]', NOTE + ' (4)'); const m = await attendBandeau(p, KO_BASE); await versQ(); const t = await ecrit(T.dossier, EP + ' (4)'), av = J(dos(await base(q), T.ids.v)); await versP(); await C.pause(p, 1200);
      await couper(p, false); await reessayer(p); const d = await dit(p, RELU), v = await attendBandeau(p, '', 3000); await C.pause(p, 1200); const x = await memoire(p); R.ok(m && t && d && v && !x && J(dos(await base(p), T.ids.v)) === av && await champ(p, 'obsEP') === EP + ' (4)', n + ', base rouverte : c\'est dit, rien n\'est écrasé, l\'écran est la base ; vu : ' + J([m, t, d, v, x, await messages(p)]));
    });
    for (const [quoi, neuf] of [['', false], [', application tout juste ouverte', true]]) await etape(nom + ' accueil affiché' + quoi + ', base fermée ici, l\'autre renomme l\'étude', async n => {
      const texte = () => p.evaluate(() => document.querySelector('#app').textContent), NOM = 'Étude renommée ' + nom + (neuf ? ' deux fois' : ''); await ecran(p, '#/'); if (neuf){ await p.reload(); await p.waitForSelector('[data-act="etude-new"]'); await C.pause(p, 600); } const t0 = await texte(); await couper(p, true); await versQ();
      await q.evaluate(async nom => { const V = window.__VT, e = V.S.etude; e.nom = nom; e.updatedAt = new Date().toISOString(); await V.DB.put('etudes', e); }, NOM); await versP(); await C.pause(p, 1500); const essais = () => p.evaluate(() => window.__place.essais), n1 = await essais(); await C.pause(p, 2600); const n2 = await essais(), t1 = await texte(), k = await bandeau(p), l1 = await messages(p);
      await couper(p, false); await reessayer(p); const ok = await attend(p, t => document.querySelector('#app').textContent.indexOf(t) >= 0, NOM, 4000), v = await attendBandeau(p, '', 3000), l2 = await messages(p);
      R.ok(t0.length > 0 && t1 === t0 && k === KO_BASE && !l1.length && n1 > 0 && n2 === n1 && ok && v && !l2.some(z => /fenêtre/.test(z) || ANGLAIS.test(z)), n + ' : il reste affiché, le bandeau seul le dit, sans essai en boucle, et il est refait dès que la base revient ; vu : ' + J([t1 === t0, k, l1, n1, n2, ok, v, l2]));
    });
    await etape(nom + ' saisie refusée, l\'étude restaurée dans l\'autre', async n => {
      const m = await refusee(NOTE + ' (5)'); await versQ(); const f = await restaurer(q, T.zip), e0 = ecart(T.etat, await releve(q, true), ETUDE); await versP(); const d = await dit(p, RELU); await reprise(p); const v = await attendBandeau(p, '', 3000); await C.pause(p, 1500); const e1 = ecart(T.etat, await releve(p, true), ETUDE.slice(1)), x = await memoire(p);
      R.ok(m && /^Étude restaurée/.test(f.message) && !e0 && d && v && !e1 && !x, n + ' : c\'est dit, l\'étude reste celle de la sauvegarde, à l\'écran aussi ; vu : ' + J([m, f.message, e0, d, v, e1, x, await messages(p)]));
    });
    await etape(nom + ' restauration refusée ici, une saisie refusée attend dans l\'autre', async n => {
      await versQ(); await ecran(q, T.dossier); await refuser(q, {'*': 1}); await q.fill('[data-vf="observations"]', NOTE + ' (6)'); const m = await attendBandeau(q, KO_PLACE, 3000); await versP(); const av = await releve(p); await refuser(p, {visites: 1}); const f = await restaurer(p, T.zip), e = ecart(av, await releve(p));
      R.ok(m && f.titre === 'Restauration impossible' && f.texte === PLEIN + INTACTE && !e, n + ' : c\'est dit, la base n\'a pas changé ; vu : ' + J([m, f.titre, f.texte, e])); await liberer(p); await p.click('#modal-root button'); await liberer(q); await versQ(); await C.pause(q, 300); await reessayer(q);
      const ok = await quand(q, note(T, NOTE + ' (6)'), 4000), v = await attendBandeau(q, '', 3000); await C.pause(q, 900); const x = await memoire(q); R.ok(ok && v && !x && await rienARefaire(q), n + ', place rendue : la saisie s\'écrit, rien n\'est à refaire ; vu : ' + J([ok, v, x, await messages(q)])); await versP();
    });
    await etape(nom + ' anomalie à quatre photos supprimée, place pleine, l\'autre affichage dessus', async n => {
      const a = '/a/' + T.ids.a1, sans = b => !un(b, 'anomalies', T.ids.a1).id && b.photos.every(z => z.anomalieId !== T.ids.a1) && orphelines(b) === '0/0'; await versQ(); await dossier(q, T, a); await versP(); await dossier(p, T, a); await refuser(p, {'*': 1}); await p.click('[data-act="del-anom"]'); await p.click(OUI);
      const t = await quand(p, sans), m = await attendBandeau(p, KO_PLACE, 3000), b = await base(p); if (cote) await C.pause(p, 1500); else await versQ(); const s = await attend(q, h => window.__VT.S.shownHash === h, T.dossier), xq = await memoire(q); await versP(); await reprise(p); const v = await attendBandeau(p, '', 3000); await C.pause(p, 900); const x = await memoire(p);
      R.ok(t && b.photos.length === 3 && sans(await base(p)), n + ' : effacée avec ses photos, elle ne revient pas ; vu : ' + J([t, b.photos.length, orphelines(b)])); R.ok(m && s && !xq && v && !x && await rienARefaire(p), n + ' : l\'autre quitte son écran, et les deux sont la base ; vu : ' + J([m, s, xq, v, x, await messages(p)]));
    });
  });
  await cas('10c', {}, async (p, T, A) => {
    const autre = '#/e/etude-fictive-2', d2 = '#/e/' + T.ids.e + '/v/' + T.ids.v2, a2 = b => un(b, 'anomalies', T.ids.a2), ecrit = async (q, t) => { await ecran(q, d2); await q.fill('[data-vf="obsEP"]', t); return quand(q, b => dos(b, T.ids.v2).obsEP === t); };
    await p.evaluate(async e => { const DB = window.__VT.DB; await DB.put('etudes', Object.assign(await DB.get('etudes', e), {id: 'etude-fictive-2', nom: 'Autre étude fictive'})); }, T.ids.e); await dossier(p, T); const q = await second(A, T.dossier, '[data-vf="observations"]');
    await etape('10c croquis et anomalie neufs refusés, éditeur fermé, l\'autre écrit un autre dossier', async n => {
      await ecran(p, d2); await refuser(p, {'*': 1}); await C.ouvrirCroquis(p, {fond: false}); await dessiner(p, [C.P('w', 'wc', 6, 5), C.P('b', 'boite_eu', 12, 5)]); await C.fermerCroquis(p); const m = await neuve(p); await passer(p, q); await q.fill('[data-vf="obsEP"]', EP); const t = await quand(q, b => dos(b, T.ids.v).obsEP === EP); await passer(q, p); await C.pause(p, 1800);
      const c = await p.inputValue('[data-af="observation"]').catch(() => ''), k = await bandeau(p), pl = await p.evaluate(id => window.__VT.S.plansV.has(id), T.ids.v2); R.ok(m && t && c === NEUVE && k === KO_PLACE && pl && await rienARefaire(p), n + ', place toujours pleine : ils sont toujours là ; vu : ' + J([m, t, c, k, pl, await messages(p)]));
      await reprise(p); const ok = await quand(p, b => b.anomalies.some(a => a.observation === NEUVE && a.visiteId === T.ids.v2) && (un(b, 'plans', T.ids.v2).el || []).length === 2 && dos(b, T.ids.v).obsEP === EP, 4000), v = await attendBandeau(p, '', 3000); await C.pause(p, 600); const x = await memoire(p);
      await ecran(p, d2); await C.ouvrirCroquis(p, {dejaCommence: true}); const el = await p.evaluate(() => window.__vcEd.doc().el.map(e => e.id).join()); await C.fermerCroquis(p); R.ok(ok && v && !x && el === 'w,b' && await rienARefaire(p), n + ', place rendue : ils s\'écrivent ; vu : ' + J([ok, v, x, el, await messages(p)]));
    });
    await etape('10c saisie refusée, une autre étude affichée puis supprimée dans l\'autre', async n => {
      await dossier(p, T); await refuser(p, {'*': 1}); await p.fill('[data-vf="observations"]', NOTE); const m = await attendBandeau(p, KO_PLACE, 3000), e = await ecran(p, autre); await passer(p, q); await q.evaluate(() => window.__VT.deleteEtudeData('etude-fictive-2')); const t = await quand(q, b => b.etudes.length === 1); await passer(q, p); const s = await attend(p, () => !window.__VT.S.etude, null, 4000); await C.pause(p, 1200);
      await reprise(p); const ok = await quand(p, note(T, NOTE), 4000), v = await attendBandeau(p, '', 3000); await dossier(p, T); await C.pause(p, 400); const x = await memoire(p); R.ok(m && e && t && s && ok && v && !x && await champ(p, 'observations') === NOTE, n + ' : la saisie de la première s\'écrit ; vu : ' + J([m, e, t, s, ok, v, x, await messages(p)]));
    });
    await etape('10c texte et photo supprimée de la même anomalie, refusés tous deux, l\'autre écrit un autre dossier', async n => {
      await dossier(p, T, '/a/' + T.ids.a2); await p.waitForSelector('#ph-grid [data-act="view-photo"]'); await p.click('#ph-grid [data-act="view-photo"]'); await p.click('#modal-root .m-foot .danger'); await p.waitForSelector(OUI); await refuser(p, {'*': 1});
      await ensemble(p, async () => { await p.evaluate(t => { const e = document.querySelector('[data-af="observation"]'); e.value = t; e.dispatchEvent(new Event('input', {bubbles: true})); }, OBS); await C.pause(p, 450); await p.click(OUI); }); const m = await attendBandeau(p, KO_PLACE, 5000); await C.pause(p, 700); await passer(p, q); const t = await ecrit(q, EP + ' (7)'); await passer(q, p); await C.pause(p, 1500);
      const c = await p.inputValue('[data-af="observation"]').catch(() => ''); await reprise(p); const ok = await quand(p, b => obs(T, OBS)(b) && a2(b).photos.length === 1 && orphelines(b) === '0/0', 4000), v = await attendBandeau(p, '', 3000); await C.pause(p, 600); const x = await memoire(p), b = await base(p);
      R.ok(m && t && c === OBS && ok && v && !x && await rienARefaire(p), n + ' : tout s\'écrit, rien n\'est à refaire ; vu : ' + J([m, t, c, ok, v, x, a2(b).observation, (a2(b).photos || []).length, orphelines(b), await messages(p)]));
    });
    await etape('10c saisie écrite dont la réponse se perd (base fermée à cet instant), l\'autre a écrit', async n => {
      const l = []; await passer(p, q); const t = await ecrit(q, EP + ' (8)'); await passer(q, p); await dossier(p, T); await C.pause(p, 1500);
      for (const [k, f] of [[' (8)', false], [' (9)', true]]){
        await p.evaluate(f => { window.__toasts.length = 0; Object.assign(window.__place, {perdre: 'visites', fermer: f, perdues: 0}); }, f); await p.fill('[data-vf="observations"]', NOTE + k); const w = await quand(p, note(T, NOTE + k), 4000) && await p.evaluate(() => window.__place.perdues === 1), m = !f || await attendBandeau(p, KO_BASE);
        if (f){ await p.fill('[data-vf="observations"]', NOTE + k + ', suite'); await C.pause(p, 500); await passer(p, q); await ecrit(q, EP + k); await passer(q, p); await couper(p, false); await reessayer(p); }
        const z = NOTE + k + (f ? ', suite' : ''), ok = await quand(p, note(T, z), 4000), v = await attendBandeau(p, '', 3000); await C.pause(p, 1500); const x = await memoire(p), c = await champ(p, 'observations'), s = await rienARefaire(p); l.push([w && m, ok && v && !x && c === z && s, x, c.slice(-12), await messages(p)]);
      }
      R.ok(t && l.every(r => r[0] && r[1]), n + ' : ce n\'est pas pris pour un changement de l\'autre, rien n\'est à refaire ; vu : ' + J([t, l]));
    });
    /* écritures demandées à la base depuis l'appel */
    const ecrits = w => w.evaluate(() => { const D = window.__VT.DB, run = D._run; if (!window.__ecr) D._run = function(st, mode, fn, vals, cles){ if (mode === 'readwrite') window.__ecr.push([].concat(st)[0] + (cles ? ' effacer' : '')); return run.apply(this, arguments); }; window.__ecr = []; });
    await etape('10c anomalie changée dans l\'autre à l\'instant où elle est supprimée ici, place pleine', async n => {
      const a = '/a/' + T.ids.a2; await dossier(p, T, a); await passer(p, q); await dossier(q, T, a); await passer(q, p); await voir(q, false); const n0 = (a2(await base(p)).photos || []).length; await refuser(p, {'*': 1}); await p.click('[data-act="del-anom"]'); await p.waitForSelector(OUI); await ecrits(p);
      await ensemble(p, async () => { await q.fill('[data-af="observation"]', OBS + ' !'); await C.pause(q, 450); await p.click(OUI); }); const d = await dit(p, RELU); await C.pause(p, 1200); const b = await base(p), e = await p.evaluate(() => window.__ecr.filter(x => /^anomalies/.test(x)).join()); await reprise(p); await attendBandeau(p, '', 3000); const x = await memoire(p); await voir(q, true);
      R.ok(n0 > 0 && d && obs(T, OBS + ' !')(b) && a2(b).photos.length === n0 && orphelines(b) === '0/0' && e === 'anomalies effacer' && !x, n + ' : rien n\'est supprimé, ni elle ni ses photos, c\'est dit, et rien n\'est redemandé ; vu : ' + J([n0, d, e, a2(b).observation || 'absente', (a2(b).photos || []).length, orphelines(b), x, await messages(p)]));
    });
    await etape('10c anomalie changée dans l\'autre à l\'instant où sa photo est supprimée ici', async n => {
      await dossier(p, T, '/a/' + T.ids.a2); await p.click('#ph-grid [data-act="view-photo"]'); await p.click('#modal-root .m-foot .danger'); await p.waitForSelector(OUI); const n0 = (a2(await base(p)).photos || []).length; await voir(q, false);
      await ensemble(p, async () => { await q.fill('[data-af="observation"]', OBS + ' ?'); await C.pause(q, 450); await p.click(OUI); }); const d = await dit(p, RELU); await C.pause(p, 1200); const b = await base(p), x = await memoire(p); await voir(q, true);
      R.ok(n0 > 0 && d && obs(T, OBS + ' ?')(b) && a2(b).photos.length === n0 && orphelines(b) === '0/0' && !x, n + ' : la photo reste, et c\'est dit ; vu : ' + J([n0, d, a2(b).observation, (a2(b).photos || []).length, orphelines(b), x, await messages(p)]));
    });
    await etape('10c « Valider » à l\'instant où l\'autre change l\'anomalie', async n => {
      const s0 = dos(await base(p), T.ids.v).statut; await dossier(p, T, '/a/' + T.ids.a2); await voir(q, false); await ensemble(p, async () => { await q.fill('[data-af="observation"]', OBS + ' (13)'); await C.pause(q, 450); await p.click('[data-act="validate-anom"]'); }); const d = await dit(p, RELU); await C.pause(p, 1200);
      const b = await base(p), l = await messages(p), x = await memoire(p), h = await p.evaluate(() => location.hash); await voir(q, true);
      R.ok(s0 === 'a_visiter' && d && obs(T, OBS + ' (13)')(b) && dos(b, T.ids.v).statut === s0 && h === T.dossier + '/a/' + T.ids.a2 && !l.some(z => /validée/.test(z)) && !x, n + ' : le geste s\'arrête là, le dossier ne passe pas en « Visitée », et c\'est dit ; vu : ' + J([s0, d, a2(b).observation, dos(b, T.ids.v).statut, x, l]));
    });
    await etape('10c deux saisies refusées attendent, l\'autre change l\'un des objets et supprime l\'autre', async n => {
      const a = '/a/' + T.ids.a1, v0 = dos(await base(p), T.ids.v), lire = () => p.evaluate(async ([v, a]) => { const D = window.__VT.DB, d = await D.get('visites', v); return [d.obsEP || '', d.observations || '', !!(await D.get('anomalies', a)), (await D.byIndex('anomalies', 'visiteId', v)).some(x => x.id === a), (await D.keysByIndex('anomalies', 'visiteId', v)).indexOf(a) >= 0]; }, [T.ids.v, T.ids.a1]);
      await dossier(p, T, a); await refuser(p, {'*': 1}); await p.fill('[data-af="observation"]', OBS + ' (9)'); await C.pause(p, 450); await dossier(p, T); await p.fill('[data-vf="observations"]', NOTE + ' (9)'); const m = await attendBandeau(p, KO_PLACE, 3000); await C.pause(p, 450); const l1 = await lire();
      await passer(p, q); await dossier(q, T); await q.fill('[data-vf="obsEP"]', EP + ' (11)'); const t = await quand(q, b => dos(b, T.ids.v).obsEP === EP + ' (11)'); await dossier(q, T, a); await q.click('[data-act="del-anom"]'); await q.click(OUI); const s = await quand(q, b => !un(b, 'anomalies', T.ids.a1).id), l2 = await lire();
      R.ok(m && J(l1) === J([v0.obsEP || '', NOTE + ' (9)', true, true, true]) && t && s && J(l2) === J([EP + ' (11)', v0.observations || '', false, false, false]), n + ' : lue avant, la saisie d\'ici ; après, ce que l\'autre a fait ; vu : ' + J([m, l1, t, s, l2]));
      await passer(q, p); const d = await dit(p, SANS_ANOM + ' Refaites aussi votre dernière saisie.'), v = await attendBandeau(p, '', 3000); await liberer(p); await C.pause(p, 900); const x = await memoire(p); R.ok(d && v && !x && !un(await base(p), 'anomalies', T.ids.a1).id, n + ' : les deux se disent, rien ne revient ; vu : ' + J([d, v, x, await messages(p)]));
    });
    /* croquis : « Supprimer ce croquis », jusqu'à la question  */
    const suppr = async w => { await w.evaluate(() => window.__vcEd.ouvrirPanneau('reglages')); await C.pause(w, 300); await w.click('[data-a="docSuppr"]'); await w.waitForSelector(OUIC); }, OUIC = '.vc-modal [data-r="1"]', plan = b => (un(b, 'plans', T.ids.v2).el || []).map(e => e.id).join(), TROIS = [C.P('w', 'wc', 6, 5), C.P('b', 'boite_eu', 12, 5), C.P('n', 'evier', 9, 8)];
    await etape('10c anomalie et croquis refusés, supprimés ici base fermée', async n => {
      await dossier(p, T, '/a/' + T.ids.a2); await refuser(p, {'*': 1}); await p.fill('[data-af="observation"]', OBS + ' (12)'); const m = await attendBandeau(p, KO_PLACE, 3000); await p.click('[data-act="del-anom"]'); await p.waitForSelector(OUI); await couper(p, true); await p.click(OUI); const d = await attendBandeau(p, KO_BASE, 3000); await C.pause(p, 400);
      await couper(p, false); await reprise(p); const ok = await quand(p, obs(T, OBS + ' (12)'), 4000), v = await attendBandeau(p, '', 3000); await C.pause(p, 600); const x = await memoire(p); R.ok(m && d && ok && v && !x, n + ' : l\'anomalie reste, sa saisie s\'écrit quand la base revient ; vu : ' + J([m, d, ok, v, x, await messages(p)]));
      await ecran(p, d2); await C.ouvrirCroquis(p, {dejaCommence: true}); await refuser(p, {'*': 1}); await dessiner(p, TROIS); const m2 = await attendBandeau(p, KO_PLACE, 3000); await suppr(p); await couper(p, true); await p.click(OUIC); const d3 = await dit(p, 'Suppression du croquis : '), o = await p.evaluate(() => !!document.querySelector('#modal-root .vc'));
      await couper(p, false); await reprise(p); const ok2 = await quand(p, b => plan(b) === 'w,b,n', 4000), v2 = await attendBandeau(p, '', 3000); await C.fermerCroquis(p); await C.pause(p, 600); const x2 = await memoire(p); R.ok(m2 && d3 && o && ok2 && v2 && !x2, n + ' : le croquis reste ouvert, et s\'écrit quand la base revient ; vu : ' + J([m2, d3, o, ok2, v2, x2, await messages(p)]));
    });
    await etape('10c croquis refusé, changé dans l\'autre à l\'instant où il est supprimé ici', async n => {
      await liberer(p); await ecran(q, d2); await voir(q, false); await C.ouvrirCroquis(q, {dejaCommence: true}); await ecran(p, d2); await C.ouvrirCroquis(p, {dejaCommence: true}); await C.pause(p, 1200); await refuser(p, {'*': 1}); await dessiner(p, TROIS.concat(C.P('z', 'lavelinge', 3, 8))); const m = await attendBandeau(p, KO_PLACE, 3000); await suppr(p); await ecrits(p);
      await ensemble(p, async () => { await dessiner(q, TROIS.slice(0, 2).concat(C.P('y', 'douche', 3, 5))); await p.click(OUIC); }); const d = await dit(p, RELU); await C.pause(p, 1200); const e = await p.evaluate(() => [window.__ecr.filter(x => /^plans/.test(x)), !!document.querySelector('#modal-root .vc')]), b = await base(p), k = await bandeau(p); await C.fermerCroquis(q); await reprise(p); await C.pause(p, 900); const x = await memoire(p);
      R.ok(m && d && plan(b) === 'w,b,y' && J(e) === J([['plans effacer'], false]) && k === '' && !x, n + ' : celui de l\'autre reste, c\'est dit, rien n\'attend ; vu : ' + J([m, d, plan(b), e, k, x, await messages(p)])); await voir(q, true);
    });
    /* mail parti pendant que la place manque : l'envoi attend avec son dossier ; le mail reste à la boîte d'envoi jusqu'à ce que l'envoi soit noté.
       Hors ligne entre deux tournées, et l'autre toujours : aucune ne part d'elle-même au retour à l'écran */
    const partis = [], SIGNE = '2026-12-02T10:00:00.000Z', restent = () => p.evaluate(async () => (await window.__VT.outboxAll()).length), ligne = (w, oui) => w.evaluate(oui => { Object.defineProperty(navigator, 'onLine', {configurable: true, get: () => oui}); }, oui), tour = async () => { await ligne(p, true); await p.evaluate(() => window.__VT.processOutbox(true)).catch(() => {}); await ligne(p, false); }, notes = b => (dos(b, T.ids.v).envois || []).map(x => x.mail).join();
    await A.ctx.route('https://exemple.org/**', r => { try { partis.push(JSON.parse(r.request().postData()).id); } catch (e){ partis.push('?'); } return r.fulfill({status: 200, contentType: 'application/json', headers: {'Access-Control-Allow-Origin': '*'}, body: '{"ok":true}'}); }); await ligne(q, false);
    for (const [mail, quoi, avant, apres] of [['m1', 'un autre dossier', '', 'm1'], ['m2', 'le même dossier', 'm1', 'm1,m2']]) await etape('10c mail parti, son envoi refusé faute de place, l\'autre écrit ' + quoi, async n => {
      const meme = mail === 'm2', t = EP + ' (' + mail + ')'; await liberer(p); await ecran(p, '#/e/' + T.ids.e); await p.evaluate(async ([ids, S, mail]) => {
        const DB = window.__VT.DB, v = window.__VT.S.visites.find(x => x.id === ids.v); v.constat = Object.assign({}, v.constat, {signeLe: S}); v.updatedAt = new Date().toISOString(); await DB.put('visites', v); await DB.put('meta', {k: 'mailConfig', v: {url: 'https://exemple.org/envoi', cle: 'cle-fictive-0001', nom: 'Nom Fictif'}});
        await DB.put('meta', {k: 'outbox:' + mail, v: {id: mail, vid: ids.v, eid: ids.e, numero: '1', a: ['contact@exemple.org'], cc: '', objet: 'Constat fictif', message: 'Bonjour', nom: 'constat-fictif.pdf', pdf: new Uint8Array([37, 80, 68, 70]).buffer, signeLe: S, etat: 'attente', cree: S, essais: 0}});
      }, [T.ids, SIGNE, mail]); partis.length = 0; await refuser(p, {visites: 1}); await tour(); await C.pause(p, 500); const r1 = await restent(), e1 = notes(await base(p)); await passer(p, q);
      await q.evaluate(async ([id, t]) => { const V = window.__VT, v = V.S.visites.find(x => x.id === id); v.obsEP = t; v.updatedAt = new Date().toISOString(); await V.DB.put('visites', v); }, [meme ? T.ids.v : T.ids.v2, t]); await passer(q, p); await C.pause(p, 1500); await liberer(p);
      if (!meme){ await reessayer(p); const w = await quand(p, b => notes(b) === apres, 4000), r2 = await restent(); R.ok(w && r2 === 1, n + ' : l\'envoi s\'écrit avec son dossier dès que la place revient ; vu : ' + J([w, notes(await base(p)), r2])); }
      await tour(); const ok = await quand(p, b => notes(b) === apres, 4000); await reessayer(p); await attendBandeau(p, '', 3000); await C.pause(p, 900); const b = await base(p), x = await memoire(p), l = await messages(p);
      R.ok(partis.length > 0 && partis.every(i => i === mail) && r1 === 1 && e1 === avant && ok && notes(b) === apres && dos(b, meme ? T.ids.v : T.ids.v2).obsEP === t && await restent() === 0 && !x && !l.some(z => /[Rr]efaites/.test(z)), n + ' : le mail reste à la boîte d\'envoi, puis l\'envoi est noté une seule fois ; vu : ' + J([partis, r1, e1, ok, notes(b), x, l]));
    });
    await etape('10c côte à côte, anomalie neuve refusée, place rendue, son dossier supprimé dans l\'autre, puis nouvelle frappe ici', async n => {
      await p.evaluate(async id => { const V = window.__VT, v = V.S.visites.find(x => x.id === id); v.manuel = true; v.updatedAt = new Date().toISOString(); await V.DB.put('visites', v); }, T.ids.v2); for (const w of [p, q]){ await ecran(w, d2); await w.reload(); await w.waitForSelector('[data-act="v-del"]'); } await voir(q, false); await voir(p, false);
      const m = await neuve(p); await p.click('[data-act="back"]'); await p.waitForSelector('[data-vf="observations"]'); await C.pause(p, 700); await liberer(p); await p.evaluate(() => { window.__toasts.length = 0; }); const na = (await base(p)).anomalies.filter(a => a.visiteId !== T.ids.v2).length; await q.click('[data-act="v-del"]'); await q.click(OUI); const t = await quand(q, b => !dos(b, T.ids.v2).id);
      await p.fill('[data-vf="observations"]', NOTE).catch(() => {}); const v = await attendBandeau(p, '', 2500), d = await dit(p, SANS_DOSSIER), h = await attend(p, h => window.__VT.S.shownHash === h, '#/e/' + T.ids.e, 3000); await C.pause(p, 900); const b = await base(p), x = await memoire(p), l = await messages(p);
      R.ok(m && t && v && d && !l.some(z => /[Rr]efaites/.test(z)) && h && !dos(b, T.ids.v2).id && !sansDossier(b) && b.anomalies.length === na && !x, n + ' : le bandeau s\'en va, la suppression est dite, rien ne revient ; vu : ' + J([m, t, await bandeau(p), d, h, sansDossier(b), x, l]));
    });
  });

  /* boutons, liens et champs visibles que le bandeau recouvre (partie visible, hors de ce qu'un cadre défilant cache) ; page qui déborde ; barre du bas hors de l'écran */
  const defauts = w => w.evaluate(() => {
    const out = [], B = document.querySelector('#bandeau'); if (!B || !B.getClientRects().length) return ['pas de bandeau']; const rb = B.getBoundingClientRect(), s = B.querySelector('span'), bt = B.querySelector('button').getBoundingClientRect();
    if (rb.left < -1 || rb.right > innerWidth + 1 || rb.top < -1 || rb.height > innerHeight / 4 || s.scrollWidth > s.clientWidth + 1 || bt.right > innerWidth || bt.height < 40) out.push('bandeau hors de l\'écran ou coupé : ' + JSON.stringify(rb));
    if (document.scrollingElement.scrollHeight > innerHeight + 1 || document.scrollingElement.scrollWidth > innerWidth + 1) out.push('la page déborde de ' + (document.scrollingElement.scrollHeight - innerHeight) + ' px');
    const fen = document.querySelector('#modal-root .modal-back:last-child');
    (fen || document.querySelector('#app')).querySelectorAll('a[href],button,input,select,textarea').forEach(e => {
      const st = getComputedStyle(e); if (st.visibility === 'hidden' || st.opacity === '0' || e.type === 'file') return; let r = e.getBoundingClientRect(), q = {l: r.left, t: r.top, r: r.right, b: r.bottom}; if (r.width < 2 || r.height < 2) return;
      for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) if (getComputedStyle(a).overflow !== 'visible'){ const c = a.getBoundingClientRect(); q = {l: Math.max(q.l, c.left), t: Math.max(q.t, c.top), r: Math.min(q.r, c.right), b: Math.min(q.b, c.bottom)}; }
      q = {l: Math.max(q.l, 0), t: Math.max(q.t, 0), r: Math.min(q.r, innerWidth), b: Math.min(q.b, innerHeight)}; if (q.r - q.l < 3 || q.b - q.t < 3) return;
      if ([[.5, .5], [.5, .08], [.5, .92]].some(f => { const x = document.elementFromPoint(q.l + (q.r - q.l) * f[0], q.t + (q.b - q.t) * f[1]); return x && B.contains(x); })) out.push('caché : ' + (e.getAttribute('data-act') || e.getAttribute('data-a') || e.textContent.trim().slice(0, 20) || e.tagName));
    });
    const bas = document.querySelector('.sticky-actions'); if (bas && !fen && bas.getBoundingClientRect().bottom > innerHeight + 1) out.push('barre du bas hors de l\'écran');
    return out;
  });
  const bandeaux = (nom, viewport) => cas(nom, {viewport}, async (p, T) => {
    const e = '#/e/' + T.ids.e, note0 = 'Modifications enregistrées automatiquement.', noteVue = () => p.evaluate(() => document.querySelector('#saved-note').textContent), vu = [], ko = [];
    await dossier(p, T, '/a/' + T.ids.a1); const h0 = await p.evaluate(() => Math.round(document.querySelector('#app').getBoundingClientRect().height)), n0 = await noteVue(); await refuser(p, {'*': 1}); await p.fill('[data-af="observation"]', OBS); R.ok(await attendBandeau(p, KO_PLACE, 3000), nom + ' : le bandeau paraît');
    const n1 = await noteVue(); R.ok(n0 === note0 && !/enregistrée?s? automatiquement/.test(n1) && !!n1, nom + ' : la note ne dit plus que c\'est enregistré ; vu : ' + J(n1)); await C.pause(p, 5200); R.ok(await bandeau(p) === KO_PLACE, nom + ' : il reste');
    const voir = async quoi => { const d = await defauts(p); vu.push(quoi); if (d.length) ko.push(quoi + ' : ' + d.slice(0, 3).join(', ')); };
    const doigt = t => p.evaluate(t => { document.querySelector('#app').dispatchEvent(new PointerEvent(t, {bubbles: true})); }, t);
    await voir('anomalie');
    for (const [quoi, h] of [['accueil', '#/'], ['import', '#/import'], ['réglages', '#/reglages'], ['anomalies types', '#/bibliotheque'], ['étude', e], ['mise à jour', e + '/maj'], ['contact', T.dossier + '/contact'], ['fiche', T.dossier + '/fiche'], ['constat', T.dossier + '/constat'], ['dossier', T.dossier]]){ await va(p, h); await attend(p, h => window.__VT.S.shownHash === h, h, 3000); await C.pause(p, 200); await voir(quoi); }
    await va(p, e); await p.waitForSelector('[data-act="etude-menu"]'); await p.click('[data-act="etude-menu"]'); await p.waitForSelector('#modal-root .m-foot button'); await C.pause(p, 150); await voir('fenêtre'); await p.click('#modal-root .m-foot button'); await C.pause(p, 300);
    await dossier(p, T); await C.ouvrirCroquis(p, {dejaCommence: true}); await voir('croquis'); await C.fermerCroquis(p);
    R.ok(vu.length === 13 && !ko.length, nom + ' : ' + vu.length + ' écrans, bandeau présent, rien de caché' + (ko.length ? ' ; ' + ko.join(' | ').slice(0, 700) : ''));
    await dossier(p, T, '/a/' + T.ids.a1); await liberer(p); await reessayer(p); R.ok(await attendBandeau(p, '', 3000) && (await messages(p)).indexOf(FAIT) >= 0, nom + ' : il s\'en va, « ' + FAIT + ' »');
    R.ok(await noteVue() === note0 && await p.evaluate(() => Math.round(document.querySelector('#app').getBoundingClientRect().height)) === h0, nom + ' : la note et la page reviennent comme avant');
    await refuser(p, {'*': 1}); await p.fill('[data-af="observation"]', 'Regard sans cunette'); await doigt('pointerdown'); await C.pause(p, 1200); const d1 = await bandeau(p); await doigt('pointerup'); R.ok(d1 === '' && await attendBandeau(p, KO_PLACE, 2000), nom + ' : doigt posé, la page ne bouge pas dessous ; il paraît quand le doigt se lève'); await liberer(p); await reessayer(p); await attendBandeau(p, '', 3000);
  });
  await bandeaux('4', {width: 360, height: 740});
  await bandeaux('4b', {width: 1280, height: 800});

  /* croquis du constat ouvert, écran bas : rien du dessin n'est caché quand le bandeau paraît, ni quand il s'en va */
  await cas('4c', {viewport: {width: 740, height: 360}}, async (p, T) => {
    const cache = () => p.evaluate(() => { const r = s => document.querySelector('#modal-root ' + s).getBoundingClientRect(), z = r('.ce-stage'), c = r('.ce-cv'); return [Math.max(0, Math.round(z.top - c.top)), Math.max(0, Math.round(c.bottom - z.bottom)), Math.round(c.height)]; });
    await va(p, T.dossier + '/constat'); await p.click('[data-act="c-croquis"]'); await p.waitForSelector('#modal-root .ce-cv'); await C.pause(p, 400);
    for (const detail of [false, true]) await etape('4c croquis du constat, ' + (detail ? '« Détail »' : 'ensemble'), async n => {
      if (detail){ await p.click('#modal-root [data-ce="zoom"]'); await C.pause(p, 300); } const c0 = await cache(), r = await p.locator('#modal-root .ce-cv').boundingBox(), x = r.x + r.width / 2, y = r.y + r.height / 2; await refuser(p, {'*': 1});
      await p.mouse.move(x - 60, y); await p.mouse.down(); await p.mouse.move(x, y + 2, {steps: 4}); await p.mouse.move(x + 60, y + 4, {steps: 4}); await p.mouse.up(); const m = await attendBandeau(p, KO_PLACE, 4000); await C.pause(p, 400); const c1 = await cache(); await liberer(p); await reessayer(p); const v = await attendBandeau(p, '', 4000); await C.pause(p, 400); const c2 = await cache();
      R.ok(m && v && !c0[0] && !c0[1] && !c1[0] && !c1[1] && J(c2) === J(c0), n + ' : rien de caché, haut, bas et hauteur du dessin ; avant ' + J(c0) + ', bandeau ' + J(c1) + ', après ' + J(c2));
    });
  });

  /* tableau fictif de n dossiers */
  const tableau = (n, nom) => ({name: 'liste-fictive.csv', mimeType: 'text/csv', buffer: Buffer.from('N° dossier;Adresse;Commune;Propriétaire;Téléphone\n' + Array.from({length: n}, (x, i) => [i + 1, 2 * i + 12 + ' rue Fictive', '99000 Ville-Exemple', nom + ' ' + (i + 1), '06 39 98 00 ' + String(i + 1).padStart(2, '0')].join(';')).join('\n') + '\n', 'utf8')});
  await cas('5', {vide: true}, async p => {
    await va(p, '#/import'); await p.waitForSelector('[data-act="pick-excel"]'); await p.setInputFiles('#in-excel', tableau(5, 'Nom Fictif')); await p.fill('#imp-name', 'Étude fictive importée'); const av = await releve(p);
    await refuser(p, {visites: 1}); await p.click('[data-act="create-etude"]'); await attend(p, () => window.__place.refus > 0); await C.pause(p, 700); const e = ecart(av, await releve(p)), m = await messages(p), f = await fenetre(p);
    R.ok(!e, '5 création refusée au milieu : base inchangée' + (e ? ' ; ' + e : '')); R.ok(await p.locator('#imp-name').count() === 1 && await p.inputValue('#imp-name') === 'Étude fictive importée', '5 : écran d\'import gardé, avec sa saisie');
    R.ok(/place insuffisante/i.test(m.concat(f.texte).join(' ')) && !ANGLAIS.test(m.concat(f.texte).join(' ')), '5 : l\'échec est dit ; vu : ' + J(m.concat(f.texte)));
    await liberer(p); if (f.titre) await p.click('#modal-root button'); await p.click('[data-act="create-etude"]'); await p.waitForSelector('.vrow'); await C.pause(p, 300); const b = await base(p); R.ok(b.etudes.length === 1 && b.etudes[0].nom === 'Étude fictive importée' && b.visites.length === 5 && b.visites.every(v => v.etudeId === b.etudes[0].id), '5 recommencer aboutit, sans double : ' + b.etudes.length + ' étude, ' + b.visites.length + ' dossiers');
  });
  await cas('5b', {}, async (p, T) => {
    const maj = '#/e/' + T.ids.e + '/maj', memoire = () => p.evaluate(() => JSON.stringify([window.__VT.S.etude].concat(window.__VT.S.visites))); await C.pause(p, 300); const m0 = await memoire(), av = await releve(p); await garder(p); let k = 0;
    for (const [quoi, rang] of [['aux dossiers', {visites: 1}], ['à l\'étude', {etudes: 1}]]) await etape('5b mise à jour refusée ' + quoi, async n => {
      if (k++) await remettre(p); await va(p, maj); await p.waitForSelector('[data-act="pick-excel"]'); await p.setInputFiles('#in-excel', tableau(4, 'Nom Fictif')); await p.waitForSelector('[data-act="apply-update"]'); await p.evaluate(() => { window.__toasts.length = 0; });
      await refuser(p, rang); await p.click('[data-act="apply-update"]'); await attend(p, () => window.__place.refus > 0); await C.pause(p, 700); const e = ecart(av, await releve(p)), m = await messages(p), f = await fenetre(p);
      R.ok(!e, n + ' : base inchangée' + (e ? ' ; ' + e : '')); R.ok(await p.locator('[data-act="apply-update"]').count() === 1 && await p.evaluate(() => location.hash) === maj && /place insuffisante/i.test(m.concat(f.texte).join(' ')) && !ANGLAIS.test(m.concat(f.texte).join(' ')), n + ' : écran d\'import gardé, l\'échec est dit ; vu : ' + J(m.concat(f.texte)));
      R.ok(await memoire() === m0, n + ' : l\'étude en mémoire est celle de la base'); await liberer(p); if (f.titre) await p.click('#modal-root button');
    });
    await etape('5b saisie refusée en attente', async n => {
      await remettre(p); await dossier(p, T); const v0 = un(await base(p), 'visites', T.ids.v); await refuser(p, {'*': 1}); await p.fill('[data-vf="observations"]', NOTE); const m = await attendBandeau(p, KO_PLACE, 3000); await va(p, maj); await p.waitForSelector('[data-act="pick-excel"]'); await p.setInputFiles('#in-excel', tableau(4, 'Nom Fictif')); await p.waitForSelector('[data-act="apply-update"]');
      await p.evaluate(() => { window.__toasts.length = 0; }); await p.click('[data-act="apply-update"]'); await attend(p, () => window.__toasts.length > 0); const t = await messages(p); await liberer(p); await reessayer(p); await quand(p, note(T, NOTE), 3000); await attendBandeau(p, '', 3000); const b = await base(p), v = un(b, 'visites', T.ids.v);
      R.ok(m && /place insuffisante/i.test(t.join(' ')) && v.observations === NOTE && v.nom === v0.nom && v.numero === v0.numero && b.visites.length === 2 && !un(b, 'etudes', T.ids.e).source, n + ' : la mise à jour est refusée en entier, la saisie s\'écrit seule ; vu : ' + J([v.nom, b.visites.length, t])); });
    await remettre(p); await va(p, maj); await p.waitForSelector('[data-act="pick-excel"]'); await p.setInputFiles('#in-excel', tableau(4, 'Nom Fictif')); await p.waitForSelector('[data-act="apply-update"]');
    await p.click('[data-act="apply-update"]'); await attend(p, () => document.querySelectorAll('.vrow').length === 4); const b = await base(p); R.ok(b.visites.length === 4 && un(b, 'visites', T.ids.v).nom === 'Nom Fictif 1' && un(b, 'visites', T.ids.v).observations === 'Note de la sauvegarde' && un(b, 'etudes', T.ids.e).source.fileName === 'liste-fictive.csv', '5b recommencer aboutit, sans double : ' + b.visites.length + ' dossiers ; ' + J((await messages(p)).pop()));
  });

  /* « Appliquer » pendant que la base est fermée : l'écran d'import reste ; base revenue, le toucher suivant aboutit */
  await cas('5c', {}, async (p, T) => {
    const maj = '#/e/' + T.ids.e + '/maj', choix = () => p.evaluate(() => Array.from(document.querySelectorAll('[data-imp]')).map(x => (x.dataset.imp || '') + (x.type === 'checkbox' ? x.checked : x.value)).join('|')); await dossier(p, T); await va(p, maj); await p.waitForSelector('[data-act="pick-excel"]'); await p.setInputFiles('#in-excel', tableau(4, 'Nom Fictif')); await p.waitForSelector('[data-act="apply-update"]'); const c0 = await choix();
    await p.evaluate(() => { window.__toasts.length = 0; window.__place.ferme = true; window.__VT.DB.db.close(); }); await p.click('[data-act="apply-update"]'); const m = await attendBandeau(p, KO_BASE, 9000); await C.pause(p, 300); const l0 = await messages(p);
    await p.evaluate(() => { window.__place.ferme = false; window.__toasts.length = 0; }); await reessayer(p); const v = await attendBandeau(p, '', 5000); await C.pause(p, 900); const c1 = await choix(), n1 = await p.evaluate(() => window.__VT.S.visites.length);
    R.ok(m && v && c0 && c1 === c0 && n1 === 2 && await p.locator('[data-act="apply-update"]').count() === 1, '5c mise à jour refusée, base fermée : écran d\'import gardé avec ses choix, base revenue ; vu : ' + J([m, v, n1, l0]));
    await p.click('[data-act="apply-update"]'); const ok = await quand(p, b => b.visites.length === 4, 3000), l = await messages(p); R.ok(ok && l.every(t => !/autre fenêtre/.test(t)), '5c : le toucher suivant aboutit, sans accuser une autre fenêtre ; vu : ' + J([(await base(p)).visites.length, l]));
  });
  await cas('6', {vide: true}, async (p, T) => {
    let f = await restaurer(p, T.zip), e = ecart(T.etat, await releve(p, true), ETUDE); R.ok(f.message === 'Étude restaurée : 2 dossiers, 1 croquis de terrain' && !e && !f.question, '6 témoin, étude absente : restaurée à l\'identique' + (e ? ' ; ' + e : '') + ' ; ' + f.message);
    await changer(p, T.ids); await p.reload(); await p.waitForSelector('.vrow'); f = await restaurer(p, T.zip); e = ecart(T.etat, await releve(p, true), ETUDE); R.ok(f.message === 'Étude restaurée : 2 dossiers, 1 croquis de terrain' && !e && /sera remplacée/.test(f.question) && /1 photo de façade de cet appareil, absente de cette sauvegarde/.test(f.question) === false, '6 témoin, « Remplacer » : restaurée à l\'identique, sans reste' + (e ? ' ; ' + e : '') + ' ; ' + f.message);
    await dossier(p, T); R.ok(await attend(p, () => document.querySelectorAll('.facade-ph img').length === 1, null, 3000), '6 témoin : la façade s\'affiche'); await C.ouvrirCroquis(p, {dejaCommence: true}); R.ok(await p.evaluate(() => !!window.__vcEd.etat.fond && window.__vcEd.doc().el.length === 2), '6 témoin : le croquis s\'ouvre sur son fond'); await C.fermerCroquis(p);
  });
  await cas('6b', {}, async (p, T) => {
    /* le fond de la sauvegarde existe déjà sur l'appareil, dans une autre étude */
    await p.evaluate(async ids => { const DB = window.__VT.DB, e = await DB.get('etudes', ids.e), v = await DB.get('visites', ids.v), d = await DB.get('plans', ids.v), f = await DB.get('fonds', d.fondId); await window.__VT.deleteEtudeData(ids.e);
      await DB.put('etudes', Object.assign({}, e, {id: 'etude-fictive-2', nom: 'Autre étude fictive'})); delete v.facade; await DB.put('visites', Object.assign({}, v, {id: 'dossier-autre', etudeId: 'etude-fictive-2'})); await DB.put('plans', Object.assign({}, d, {visiteId: 'dossier-autre', etudeId: 'etude-fictive-2'})); await DB.put('fonds', Object.assign({}, f, {etudeId: 'etude-fictive-2'})); }, T.ids);
    await va(p, '#/'); await p.reload(); await p.waitForSelector('[data-act="etude-new"]'); const av = await releve(p), f = await restaurer(p, T.zip), ap = await releve(p), b = await base(p), d = un(b, 'plans', T.ids.v), autre = Object.keys(av.fonds)[0];
    R.ok(/^Étude restaurée : 2 dossiers, 1 croquis de terrain$/.test(f.message) && b.fonds.length === 2 && d.fondId !== autre && un(b, 'fonds', d.fondId).etudeId === T.ids.e, '6b témoin, fond de même identifiant dans une autre étude : il en prend un nouveau ; ' + f.message);
    R.ok(ETUDE.every(s => Object.keys(av[s]).every(k => av[s][k] === ap[s][k])), '6b témoin : l\'autre étude n\'a pas changé');
  });
  /* archive refaite : chemins changés (nom : ancien chemin vers le nouveau, null : fichier ôté), JSON changé (fn) ; dossier de tête d'origine : le premier du chemin */
  const refaire = async (zip, nom, fn) => { const a = await JSZip.loadAsync(zip), b = new JSZip(); for (const k of Object.keys(a.files)) if (!a.files[k].dir){ const n = nom(k); if (n) b.file(n, fn && /sauvegarde\.json$/.test(k) ? JSON.stringify(fn(JSON.parse(await a.files[k].async('string')))) : await a.files[k].async('uint8array')); } return b; };
  const octets = z => z.generateAsync({type: 'nodebuffer'}), tete = k => k.replace(/^[^/]+\//, '');
  await cas('6c', {vide: true}, async (p, T) => {
    const z = await octets(await refaire(T.zip, k => /_facade\.|\/fonds\//.test(k) ? null : k, d => { delete d.plans; delete d.fonds; delete d.biblio; d.app = '1.1.0'; d.photos = d.photos.filter(x => x.role !== 'facade'); d.visites.forEach(v => { delete v.facade; }); return d; }));
    const f = await restaurer(p, z), b = await base(p); R.ok(f.message === 'Étude restaurée : 2 dossiers' && b.photos.length === 6 && !b.plans.length && !b.fonds.length && b.visites.length === 2 && orphelines(b) === '0/0', '6c témoin, sauvegarde d\'une ancienne version : ' + f.message + ', ' + b.photos.length + ' photos');
  });

  await cas('8', {}, async (p, T) => {
    const fermer = () => p.evaluate(() => { window.__toasts.length = 0; window.__VT.DB.db.close(); });
    const sansBruit = async n => { const m = await messages(p); R.ok(await bandeau(p) === '' && !m.some(x => ANGLAIS.test(x) || /impossible|non enregistrée/i.test(x)), n + ' : sans message ni bandeau' + (m.length ? ' ; vu : ' + J(m) : '')); };
    await etape('8 base fermée avant une frappe', async n => { await dossier(p, T); await fermer(); await p.fill('[data-vf="observations"]', NOTE); R.ok(await quand(p, note(T, NOTE), 3000), n + ' : la note est en base'); await sansBruit(n); });
    await etape('8 base fermée au milieu d\'une écriture', async n => { await dossier(p, T); await p.evaluate(() => { window.__toasts.length = 0; window.__place.coupe = 'visites'; }); await p.fill('[data-vf="observations"]', NOTE + '.'); R.ok(await quand(p, note(T, NOTE + '.'), 3000) && await p.evaluate(() => window.__place.coupe === ''), n + ' : reprise, la note est en base'); await sansBruit(n); await p.fill('[data-vf="observations"]', NOTE); await quand(p, note(T, NOTE), 3000); });
    let neuve = '';
    await etape('8 base fermée avant « Ajouter une anomalie »', async n => { await dossier(p, T); await fermer(); await p.click('[data-act="new-anom"][data-net="EP"]'); await p.waitForSelector('#modal-root #m-list', {timeout: 3000}); await p.click('#modal-root button:has-text("Saisie libre")'); await p.waitForSelector('[data-af="observation"]'); await p.fill('[data-af="observation"]', 'Regard EP obstrué'); await fermer(); await p.click('[data-act="validate-anom"]'); await p.waitForSelector('[data-vf="observations"]');
      const b = await base(p), a = b.anomalies.find(x => x.observation === 'Regard EP obstrué') || {}; neuve = a.id; R.ok(!!a.id && a.brouillon === false, n + ' : anomalie validée en base'); await sansBruit(n); });
    await etape('8 base fermée pendant une photo', async n => { await dossier(p, T, '/a/' + T.ids.a2);
      await ajouterPhoto(p, 300, () => p.evaluate(() => { window.__toasts.length = 0; const P = HTMLCanvasElement.prototype, t = P.toBlob; P.toBlob = function(){ P.toBlob = t; window.__VT.DB.db.close(); return t.apply(this, arguments); }; }));
      R.ok(await quand(p, b => (un(b, 'anomalies', T.ids.a2).photos || []).length === 3 && orphelines(b) === '0/0', 4000), n + ' : la photo est en base, sur l\'anomalie'); R.ok((await messages(p)).indexOf('Photo ajoutée') >= 0, n + ' : « Photo ajoutée »'); await sansBruit(n); });
    await etape('8 base fermée, croquis ouvert', async n => { await dossier(p, T); await C.ouvrirCroquis(p, {dejaCommence: true}); await fermer(); await dessiner(p, [C.P('w', 'wc', 6, 5), C.P('b', 'boite_eu', 12, 5), C.P('n', 'evier', 9, 8)]); R.ok(await quand(p, b => un(b, 'plans', T.ids.v).el.length === 3, 3000), n + ' : le dessin est en base'); await fermer(); await C.fermerCroquis(p); await sansBruit(n); });
    await etape('8 base fermée avant une suppression', async n => { await dossier(p, T, '/a/' + (neuve || T.ids.a1)); await fermer(); await p.click('[data-act="del-anom"]'); await p.click('#modal-root .btn.danger-solid'); R.ok(!!neuve && await quand(p, b => !un(b, 'anomalies', neuve).id, 3000), n + ' : l\'anomalie est effacée de la base'); await sansBruit(n); });
    await etape('8 base fermée avant un export', async n => { await va(p, '#/e/' + T.ids.e); await p.waitForSelector('[data-act="etude-menu"]'); await p.click('[data-act="etude-menu"]'); await p.waitForSelector('#modal-root [data-v="export"]'); await fermer(); await p.evaluate(() => { window.__fichiers.length = 0; }); await p.click('#modal-root [data-v="export"]'); const ok = await attend(p, () => window.__fichiers.length === 1, null, 15000);
      R.ok(ok && !!un(await base(p), 'etudes', T.ids.e).id, n + ' : le fichier est produit'); await C.pause(p, 300); await sansBruit(n); });
    await etape('8 page rechargée', async n => { await dossier(p, T); await p.reload(); await p.waitForSelector('[data-vf="observations"]'); R.ok(await p.inputValue('[data-vf="observations"]') === NOTE && await p.locator('a.anom').count() === (await base(p)).anomalies.length, n + ' : tout y est'); });
    await etape('8 base fermée avant une restauration', async n => { await fermer(); const f = await restaurer(p, T.zip), e = ecart(T.etat, await releve(p, true), ETUDE); R.ok(/^Étude restaurée/.test(f.message) && !e, n + ' : étude restaurée' + (e ? ' ; ' + e : '')); await sansBruit(n); });
  });
  await cas('8b', {}, async (p, T, A) => {
    await dossier(p, T); await p.evaluate(() => { window.__toasts.length = 0; window.__place.ferme = true; window.__VT.DB.db.close(); }); await p.fill('[data-vf="observations"]', NOTE); R.ok(await attendBandeau(p, KO_BASE, 8000), '8b réouverture refusée : bandeau ; vu : ' + J(await bandeau(p)));
    await p.fill('[data-vf="obsEP"]', 'Rejet au caniveau'); await C.pause(p, 700); await p.click('[data-act="back"]').catch(() => {}); await C.pause(p, 600); const m = await messages(p); R.ok(await bandeau(p) === KO_BASE && !m.some(x => ANGLAIS.test(x)), '8b : il reste, aucun message en anglais ; vu : ' + J(m)); R.ok(!note(T, NOTE)(await base(p)), '8b : témoin, rien en base');
    await p.evaluate(() => { window.__place.ferme = false; }); await reessayer(p); R.ok(await quand(p, b => note(T, NOTE)(b) && un(b, 'visites', T.ids.v).obsEP === 'Rejet au caniveau', 4000), '8b base rouverte : les deux saisies sont écrites'); R.ok(await attendBandeau(p, '', 3000), '8b : bandeau ôté');
    await dossier(p, T); await p.reload(); await p.waitForSelector('[data-vf="observations"]'); R.ok(await p.inputValue('[data-vf="observations"]') === NOTE, '8b page rechargée : la saisie y est');
    await va(p, '#/'); await p.waitForSelector('[data-act="etude-new"]'); await p.reload(); await p.waitForSelector('[data-act="etude-new"]'); await p.evaluate(() => { window.__place.ferme = true; window.__VT.DB.db.close(); }); await va(p, '#/e/' + T.ids.e); R.ok(await attendBandeau(p, KO_BASE, 8000) && await p.locator('.vrow').count() === 0, '8b étude demandée base fermée : pas affichée, le bandeau dit pourquoi');
    await p.evaluate(() => { window.__place.ferme = false; }); await reessayer(p); R.ok(await attend(p, () => document.querySelectorAll('.vrow').length === 2, null, 4000) && await attendBandeau(p, '', 3000), '8b base rouverte : l\'étude demandée s\'affiche d\'elle-même');
    await etape('8b base rouverte, place manquante', async n => {
      await dossier(p, T); await p.evaluate(() => { window.__place.ferme = true; window.__VT.DB.db.close(); }); await p.fill('[data-vf="observations"]', NOTE + ' ?'); const m = await attendBandeau(p, KO_BASE, 8000);
      await va(p, '#/'); await C.pause(p, 1500); const a = await p.locator('[data-act="etude-new"]').count(); await refuser(p, {'*': 1}, {ferme: false}); await reessayer(p);
      const v = await attend(p, () => !!document.querySelector('[data-act="etude-new"]'), null, 4000), k = await attendBandeau(p, KO_PLACE, 3000), vu = J([m, a, v, k, await bandeau(p)]); await liberer(p); await reessayer(p);
      R.ok(m && !a && v && k && await quand(p, note(T, NOTE + ' ?'), 4000) && await attendBandeau(p, '', 3000), n + ' : le bandeau dit la place, l\'écran demandé s\'affiche, puis la saisie s\'écrit ; vu : ' + vu); });
    await etape('8b place pleine, puis base fermée et rouverte', async n => {
      const couper = f => p.evaluate(f => { window.__place.ferme = f; if (f) window.__VT.DB.db.close(); }, f), l = [];
      await dossier(p, T); await refuser(p, {'*': 1}); await p.fill('[data-vf="observations"]', NOTE + ' …'); l.push(await attendBandeau(p, KO_PLACE)); await C.pause(p, 300);
      await couper(true); await reessayer(p); l.push(await attendBandeau(p, KO_BASE, 8000)); await couper(false); await reessayer(p); l.push(await attendBandeau(p, KO_PLACE, 3000), await bandeau(p)); await liberer(p); await reessayer(p);
      R.ok(l[0] && l[1] && l[2] && await quand(p, note(T, NOTE + ' …'), 4000) && await attendBandeau(p, '', 3000), n + ', place toujours pleine : le bandeau redit la place, puis la saisie s\'écrit ; vu : ' + J(l)); });
    await etape('8b brouillon vide quitté', async n => {
      await dossier(p, T); await p.click('[data-act="new-anom"][data-net="EP"]'); await p.waitForSelector('#modal-root #m-list'); await p.click('#modal-root button:has-text("Saisie libre")'); await p.waitForSelector('[data-af="observation"]'); const n0 = (await base(p)).anomalies.length; await p.evaluate(() => { window.__toasts.length = 0; window.__place.ferme = true; window.__VT.DB.db.close(); });
      await p.click('[data-act="back"]'); const v = await attend(p, () => !!document.querySelector('[data-vf="observations"]'), null, 12000), l = await p.locator('a.anom').count(), m = await messages(p); await p.evaluate(() => { window.__place.ferme = false; }); await reessayer(p); await attendBandeau(p, '', 3000); await C.pause(p, 500);
      R.ok(v && n0 === 3 && l === 3 && (await base(p)).anomalies.length === 3 && !m.some(x => ANGLAIS.test(x)), n + ' : pas effacé, il reste au dossier, qui s\'affiche ; vu : ' + J([v, n0, l, m])); });
    await etape('8b données du site effacées', async n => {
      await dossier(p, T); const cdp = await A.ctx.newCDPSession(p); await cdp.send('Storage.clearDataForOrigin', {origin: new URL(A.url).origin, storageTypes: 'indexeddb'}); await C.pause(p, 300); await p.fill('[data-vf="observations"]', NOTE + ' !');
      const m = await attendBandeau(p, KO_BASE, 8000), l = await p.evaluate(() => indexedDB.databases().then(d => d.map(x => x.name))); R.ok(m && l.length === 0, n + ' : le bandeau le dit, aucune base vide à la place ; vu : ' + J([await bandeau(p), l])); });
  });

  await cas('8c', {}, async (p, T) => {
    const OUI = '#modal-root .btn.danger-solid', ferme = v => p.evaluate(v => { window.__place.ferme = v; if (v) window.__VT.DB.db.close(); }, v), montrees = () => Array.from(document.querySelectorAll('#facade-box .facade-ph img,#ph-grid img')).filter(i => i.naturalWidth > 0).length;
    const vues = async n => { await p.waitForFunction('(' + montrees + ')() === ' + n, null, {timeout: 3000}).catch(() => {}); return p.evaluate(montrees); };
    for (const [quoi, h, sel, porte] of [['façade', '', '#facade-box [data-act="facade-del"]', b => (un(b, 'visites', T.ids.v).facade ? 1 : 0)], ['photo d\'anomalie', '/a/' + T.ids.a1, '#ph-grid [data-act="view-photo"]', b => un(b, 'anomalies', T.ids.a1).photos.length]]) await etape('8c ' + quoi, async n => {
      const supprimer = async avant => { await p.click(sel); if (h) await p.click('#modal-root .m-foot .danger'); await p.waitForSelector(OUI); await avant(); await p.click(OUI); }, etat = async () => { const b = await base(p); return [porte(b), b.photos.length, orphelines(b)].join(' '); };
      await dossier(p, T, h); const n0 = h ? 4 : 1, t0 = (await base(p)).photos.length; R.ok(await attend(p, n0 => document.querySelectorAll('#facade-box .facade-ph img,#ph-grid img').length === n0, n0) && await etat() === n0 + ' ' + t0 + ' 0/0', n + ' : témoin, ' + n0 + ' à l\'écran et en base');
      await supprimer(() => ferme(true)); const m = await attendBandeau(p, KO_BASE), v1 = await vues(n0); await ferme(false); await reessayer(p); await attendBandeau(p, ''); await C.pause(p, 900); const e1 = await etat();
      R.ok(m && v1 === n0 && e1 === n0 + ' ' + t0 + ' 0/0', n + ', base fermée et pas rouverte : elle reste à l\'écran et en base (bandeau ' + m + ', ' + v1 + ' à l\'écran, base ' + e1 + ')');
      await supprimer(() => refuser(p, {visites: 1, anomalies: 1, etudes: 1})); const m2 = await attendBandeau(p, KO_PLACE), v2 = await vues(n0 - 1), t2 = (await base(p)).photos.length; await liberer(p); await reessayer(p); await attendBandeau(p, ''); await C.pause(p, 900); const e2 = await etat();
      R.ok(m2 && v2 === n0 - 1 && t2 === t0 - 1 && e2 === (n0 - 1) + ' ' + (t0 - 1) + ' 0/0', n + ', place pleine : effacée, et la base suit (bandeau ' + m2 + ', ' + v2 + ' à l\'écran, ' + t2 + ' en base, puis ' + e2 + ')');
    });
  });

  await cas('8d', {}, async (p, T) => {
    const ferme = v => p.evaluate(v => { window.__place.ferme = v; if (v) window.__VT.DB.db.close(); }, v), statut = () => p.evaluate(id => (window.__VT.S.visites.find(v => v.id === id) || {}).statut, T.ids.v), FERMEE = 'fermez puis rouvrez l\'application';
    /* dossier « À visiter », anomalie affichée, case cochée, puis « Valider » ; rend le message, le dossier affiché ou non, et son statut à l'écran */
    const valider = async avant => { await p.evaluate(async id => { const v = window.__VT.S.visites.find(v => v.id === id); v.statut = 'a_visiter'; delete v.dateVisite; await window.__VT.DB.put('visites', v); }, T.ids.v);
      await dossier(p, T, '/a/' + T.ids.a1); await p.check('#save-type'); await p.evaluate(() => { window.__toasts.length = 0; }); await avant(); await p.click('[data-act="validate-anom"]');
      const r = await attend(p, h => location.hash === h && !!document.querySelector('[data-vf="observations"]'), T.dossier, 5000); await C.pause(p, 500); return [(await messages(p)).filter(x => /^Anomalie|^Erreur/.test(x)).join(' | '), r, await statut()]; };
    await dossier(p, T); const t0 = (await base(p)).biblio.length;
    for (const [quoi, avant, apres, raison] of [['place pleine', () => refuser(p, {'*': 1}), () => liberer(p), 'place insuffisante sur l\'appareil'], ['base fermée et pas rouverte', () => ferme(true), () => ferme(false), FERMEE]]) await etape('8d « Valider », case « Ajouter à mes anomalies types » cochée, ' + quoi, async n => {
      const v = await valider(avant); await apres(); await reessayer(p); await attendBandeau(p, ''); const s = await quand(p, b => un(b, 'visites', T.ids.v).statut === 'visitee', 3000), t = (await base(p)).biblio.length;
      R.ok(v[0] === 'Anomalie validée, dossier passé en « Visitée ». Pas ajoutée aux anomalies types : ' + raison && v[1] && v[2] === 'visitee' && s && t === t0, n + ' : dossier « Visitée » et affiché, à l\'écran puis en base, et le type refusé est dit ; vu : ' + J(v.concat(s, t - t0))); });
    await etape('8d « Valider », même case, témoin', async n => { const v = await valider(async () => {}), t = (await base(p)).biblio.length; R.ok(v[0] === 'Anomalie validée, ajoutée aux anomalies types, dossier passé en « Visitée »' && v[1] && v[2] === 'visitee' && t === t0 + 1, n + ' : type ajouté ; vu : ' + J(v.concat(t - t0))); });
    /* la photo refusée se dit, et ce message n'est pas recouvert par l'échec du réaffichage */
    for (const [quoi, h, act] of [['photo d\'anomalie', '/a/' + T.ids.a1, 'photo-gal'], ['façade', '', 'facade-gal']]) await etape('8d ' + quoi + ', base fermée et pas rouverte', async n => {
      await dossier(p, T, h); const f = await photoFictive(p, 311), b0 = await base(p); await p.evaluate(act => { window.__toasts.length = 0; window.__VT.ACTIONS[act](); }, act); await ferme(true); await p.setInputFiles('#in-gallery', f);
      await attend(p, () => window.__toasts.length > 0, null, 12000); await C.pause(p, 2500); const m = await messages(p); await ferme(false); await reessayer(p); await attendBandeau(p, ''); const b = await base(p);
      R.ok(J(m) === J(['Photo non enregistrée : ' + FERMEE]) && b.photos.length === b0.photos.length && orphelines(b) === '0/0', n + ' : « Photo non enregistrée » reste à l\'écran ; vu : ' + J(m) + ', ' + orphelines(b)); });
  });

  await cas('6d', {}, async (p, T) => {
    await dossier(p, T, '/a/' + T.ids.a1); await ajouterPhoto(p, 305, () => tenirPhoto(p)); await va(p, '#/e/' + T.ids.e); await p.waitForSelector('.exp-state'); await p.evaluate(() => { setTimeout(window.__lacher, 1500); });
    const z = await JSZip.loadAsync(Buffer.from(await exporter(p), 'base64')), d = JSON.parse(await z.file(Object.keys(z.files).find(k => /vede-terrain-sauvegarde\.json$/.test(k))).async('string')); await C.pause(p, 700); const b = await base(p), e = await p.textContent('.exp-state');
    const x = [d.photos.length, un(d, 'anomalies', T.ids.a1).photos.length, b.photos.length, /non exportées/.test(e)]; R.ok(J(x) === '[8,5,8,false]', '6d « Exporter l\'étude complète » pendant qu\'une photo finit : elle est dans la sauvegarde (photos du fichier, d\'A1, de la base ; écran « non exportées ») ; vu : ' + J(x));
  });

  await cas('9', {vide: true}, async (p, T) => {
    await garder(p); let k = 0; const finder = async () => { const z = await refaire(T.zip, k => 'Copie/' + k); Object.keys(z.files).filter(k => !z.files[k].dir).forEach(k => z.file('__MACOSX/' + k.replace(/([^/]+)$/, '._$1'), 'Mac OS X')); z.file('Copie/.DS_Store', 'Bud1'); return z; };
    for (const [quoi, z] of [['dossier de tête renommé', await refaire(T.zip, k => 'Sauvegarde renommée/' + tete(k))], ['un dossier en plus', await refaire(T.zip, k => 'Archives/2026/' + k)], ['sans dossier de tête', await refaire(T.zip, tete)], ['archive du Finder', await finder()], ['photos sorties de leurs dossiers', await refaire(T.zip, k => /\.jpg$/.test(k) ? 'Photos/' + k.replace(/^.*\//, '') : k)]]) await etape('9 ' + quoi, async n => {
      if (k++) await remettre(p); const f = await restaurer(p, await octets(z)), e = ecart(T.etat, await releve(p, true), ETUDE); R.ok(f.message === 'Étude restaurée : 2 dossiers, 1 croquis de terrain' && !e, n + ' : photos, façade et fond rendus' + (e ? ' ; ' + e : '') + ' ; ' + f.message);
    });
    await etape('9 dossier renommé, « Remplacer »', async n => { const f = await restaurer(p, await octets(await refaire(T.zip, k => 'Sauvegarde renommée/' + tete(k)))), e = ecart(T.etat, await releve(p, true), ETUDE); R.ok(!!f.question && !/façade/.test(f.question) && !e, n + ' : aucune photo de l\'appareil perdue' + (e ? ' ; ' + e : '') + ' ; ' + f.question.slice(0, 200)); });
  });
  await cas('9b', {}, async (p, T) => {
    const a1 = async () => un(await base(p), 'anomalies', T.ids.a1).photos, sans = async re => octets(await refaire(T.zip, k => re.test(k) ? null : k)), D = 'Étude restaurée : 2 dossiers, 1 croquis de terrain. ';
    const noms = Object.keys((await JSZip.loadAsync(T.zip)).files).filter(k => /\.jpg$/.test(k)), deA1 = noms.filter(k => /_[234]\.jpg$/.test(k) && noms.some(x => x === k.replace(/_\d\.jpg$/, '_4.jpg'))), un1 = deA1.slice(0, 1), re = l => new RegExp('(' + l.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')$');
    R.ok(noms.length === 7 && deA1.length === 3, '9b témoin : sept photos dans l\'archive, dont trois de A1 à ôter');
    let f = await restaurer(p, await sans(re(un1))), b = await base(p); R.ok(f.message === D + '1 photo de la sauvegarde est introuvable dans le fichier' && (await a1()).length === 4 && orphelines(b) === '0/0' && b.photos.length === 7, '9b une photo ôtée, l\'appareil l\'a : comptée et gardée (' + b.photos.length + ' photos, ' + orphelines(b) + ') ; ' + f.message);
    f = await restaurer(p, await sans(/_facade\.jpg$/)); b = await base(p); R.ok(f.message === D + '1 photo de la sauvegarde est introuvable dans le fichier' && !!un(b, 'visites', T.ids.v).facade && b.photos.length === 7 && !/façade/.test(f.question), '9b façade ôtée, l\'appareil l\'a : gardée ; ' + f.message);
    f = await restaurer(p, await sans(/\/fonds\/.*\.f32$/)); b = await base(p); const fo = b.fonds[0] || {}; await dossier(p, T); await C.ouvrirCroquis(p, {dejaCommence: true}); R.ok(f.message === D + '1 fond de plan de la sauvegarde est introuvable dans le fichier' && b.fonds.length === 1 && un(b, 'plans', T.ids.v).fondId === fo.id && await p.evaluate(() => !!window.__vcEd.etat.fond), '9b fond ôté, l\'appareil l\'a : compté et gardé ; ' + f.message); await C.fermerCroquis(p);
    /* photo dont les octets compressés sont abîmés dans l'archive */
    const abimee = await (async () => { const z = await JSZip.loadAsync(T.zip), o = await z.file(un1[0]).async('uint8array'); z.file(un1[0], o, {compression: 'DEFLATE'}); const u = await octets(z), nom = Buffer.from(un1[0]), i = u.indexOf(nom), d = i + nom.length + u.readUInt16LE(i - 2); u.fill(255, d, d + 40); return u; })();
    const vide = async () => { await p.evaluate(id => window.__VT.deleteEtudeData(id), T.ids.e); await va(p, '#/'); await p.reload(); await p.waitForSelector('[data-act="etude-new"]'); };
    await vide(); f = await restaurer(p, abimee); b = await base(p); R.ok(f.message === D + '1 photo de la sauvegarde est introuvable dans le fichier' && (await a1()).length === 3 && orphelines(b) === '0/0', '9b photo abîmée : comptée, le reste est rendu (' + orphelines(b) + ') ; ' + f.message);
    /* jamais une autre photo de même nom : archive à deux sauvegardes, la photo n'est que dans l'autre ; un seul fichier, demandé par deux photos */
    const deux = await refaire(T.zip, k => re(un1).test(k) ? null : k), seconde = await JSZip.loadAsync(T.zip); for (const k of Object.keys(seconde.files)) if (!seconde.files[k].dir) deux.file('Seconde étude/' + tete(k), await seconde.files[k].async('uint8array'));
    await vide(); f = await restaurer(p, await octets(deux)); b = await base(p); R.ok(f.message === D + '1 photo de la sauvegarde est introuvable dans le fichier' && (await a1()).length === 3, '9b deux sauvegardes dans le fichier : la photo de l\'autre n\'est pas prise ; ' + f.message);
    const court = k => k.replace(/^.*\//, ''), double = await refaire(T.zip, k => /_facade\.jpg$/.test(k) ? null : /\.jpg$/.test(k) ? 'Photos/' + court(k) : k, d => { d.photos.filter(x => x.role === 'facade').forEach(x => { x.path = 'Autre dossier/' + court(un1[0]); }); return d; });
    await vide(); f = await restaurer(p, await octets(double)); b = await base(p); R.ok(f.message === D + '2 photos de la sauvegarde sont introuvables dans le fichier' && (await a1()).length === 3 && !un(b, 'visites', T.ids.v).facade && orphelines(b) === '0/0', '9b un fichier demandé par deux photos : donné à aucune ; ' + f.message);
    await vide(); f = await restaurer(p, await sans(re(deA1))); b = await base(p); R.ok(f.message === D + '3 photos de la sauvegarde sont introuvables dans le fichier' && (await a1()).length === 1 && b.photos.length === 4 && orphelines(b) === '0/0', '9b trois photos ôtées, étude absente : comptées, plus citées (' + b.photos.length + ' photos, ' + orphelines(b) + ') ; ' + f.message);
  });
  /* 11 « Supprimer ce dossier » refusé (base fermée, effacement refusé) : rien n'est effacé, ni le mail du dossier ; il reste, avec sa saisie en attente et ce
     qu'on y tape, même pendant que la base se rouvre */
  await cas('11', {}, async (p, T) => {
    const autre = '#/e/etude-fictive-2', effacer = async avant => { await dossier(p, T); await p.click('[data-act="v-del"]'); await p.waitForSelector(OUI); await p.evaluate(() => { window.__toasts.length = 0; }); await avant(); await p.click(OUI); };
    const reste = RESERVES.filter(s => s !== 'visites' && s !== 'etudes'), lignes = () => p.evaluate(() => window.__VT.S.visites.length), restent = async () => (await base(p)).meta.filter(x => /^outbox:/.test(x.k)).length;
    await p.evaluate(async ids => { const DB = window.__VT.DB; await DB.put('etudes', Object.assign(await DB.get('etudes', ids.e), {id: 'etude-fictive-2', nom: 'Autre étude fictive'}));
      await DB.put('meta', {k: 'outbox:m1', v: {id: 'm1', vid: ids.v, eid: ids.e, numero: '1', a: ['contact@exemple.org'], cc: '', objet: 'Constat fictif', message: 'Bonjour', nom: 'constat-fictif.pdf', pdf: new Uint8Array([37, 80, 68, 70]).buffer, signeLe: '2026-12-02T10:00:00.000Z', etat: 'attente', cree: '2026-12-02T10:00:00.000Z', essais: 0}}); }, T.ids);
    const suite = async (n, t, av) => { await reessayer(p); const ok = await quand(p, note(T, t), 4000), v = await attendBandeau(p, '', 3000); await C.pause(p, 1200); const e = ecart(av, await releve(p), reste), x = await memoire(p), c = await champ(p, 'observations').catch(() => 'pas à l\'écran'), l = await messages(p);
      R.ok(ok && v && !x && c === t && await lignes() === 2 && await rienARefaire(p), n + ' : elle s\'écrit, rien n\'est à refaire ; vu : ' + J([ok, v, x, c, l])); R.ok(!e, n + ' : rien d\'autre n\'a changé en base, le mail attend toujours' + (e ? ' ; ' + e : '')); };
    await etape('11 base fermée, puis frappe dans le dossier resté affiché', async n => {
      const av = await releve(p); await effacer(() => couper(p, true)); const m = await attendBandeau(p, KO_BASE), d = await attend(p, () => window.__toasts.length > 0, null, 3000); await C.pause(p, 300); await p.fill('[data-vf="observations"]', NOTE); await C.pause(p, 600); const k = await bandeau(p), c = await p.evaluate(v => window.__VT.S.plansV.has(v), T.ids.v);
      R.ok(m && d && k === KO_BASE && await lignes() === 2 && c, n + ' : le refus est dit, le dossier reste, son croquis aussi ; vu : ' + J([m, d, k, await lignes(), c, await messages(p)])); await couper(p, false); await suite(n + ', base rouverte', NOTE, av);
    });
    await etape('11 frappe pendant que la base se rouvre, sans y arriver', async n => {
      const av = await releve(p); await effacer(() => p.evaluate(() => { window.__place.attend = true; window.__VT.DB.db.close(); })); await C.pause(p, 700); await p.fill('[data-vf="observations"]', NOTE + ' (2)'); const s = await bandeau(p), m = await attendBandeau(p, KO_BASE, 9000), d = await attend(p, () => window.__toasts.length > 0, null, 4000);
      R.ok(s === '' && m && d, n + ' : témoin, tapé avant le refus ; vu : ' + J([s, m, await messages(p)])); await C.pause(p, 300); await p.evaluate(() => { window.__place.attend = false; window.__place.suite(); }); await suite(n + ', puis rouverte', NOTE + ' (2)', av);
    });
    for (const st of ['photos', 'visites']) await etape('11 saisie refusée en attente, effacement refusé (' + st + ')', async n => {
      const t = NOTE + ' (' + st + ')', av = await releve(p); await dossier(p, T); await refuser(p, {'*': 1}, {efface: st}); await p.fill('[data-vf="observations"]', t); const m = await attendBandeau(p, KO_PLACE, 3000); await effacer(async () => {}); const d = await dit(p, 'place insuffisante'); await C.pause(p, 700); const e = ecart(av, await releve(p));
      R.ok(m && d && !e && await champ(p, 'observations') === t && await bandeau(p) === KO_PLACE, n + ' : rien n\'est effacé, la saisie reste et attend' + (e ? ' ; ' + e : '') + ' ; vu : ' + J([m, d, await bandeau(p), await messages(p)])); await liberer(p); await suite(n + ', place rendue', t, av);
    });
    await etape('11 autre étude, puis retour', async n => {
      const av = await releve(p); await effacer(() => couper(p, true)); await attendBandeau(p, KO_BASE); await couper(p, false); await reessayer(p); await attendBandeau(p, ''); await C.pause(p, 600); const h = [await ecran(p, autre), await ecran(p, T.dossier)]; await p.fill('[data-vf="observations"]', NOTE + ' (3)');
      R.ok(h[0] && h[1], n + ' : le dossier s\'ouvre'); await suite(n, NOTE + ' (3)', av);
    });
    /* la base ne s'ouvre qu'après la réponse : 5 s, puis 1 s par essai */
    const sourde = fn => effacer(() => p.evaluate(() => { window.__place.attend = true; window.__VT.DB.db.close(); })).then(() => C.pause(p, 500)).then(fn), rouvrir = () => p.evaluate(() => { window.__place.attend = false; window.__place.suite(); }), dira = t => attend(p, t => window.__toasts.some(x => x.indexOf(t) === 0), t, 9000);
    await etape('11 frappe pendant la réouverture, puis écran quitté', async n => {
      await sourde(async () => { await p.fill('[data-vf="observations"]', NOTE + ' (4)'); await va(p, '#/e/' + T.ids.e); }); const d = await dira("fermez puis rouvrez l'application. Refaites aussi votre dernière saisie."); await C.pause(p, 200); const l = await lignes(), vues = await p.locator('.vrow').count();
      R.ok(d && l === 2 && vues === 2, n + ' : le message demande de la refaire, et le dossier est revenu dans la liste ; vu : ' + J([d, l, vues, await messages(p)])); await rouvrir(); await reessayer(p); await attendBandeau(p, ''); await C.pause(p, 1200);
    });
    await etape('11 photo en cours pendant la réouverture', async n => {
      await dossier(p, T, '/a/' + T.ids.a2); await ajouterPhoto(p, 403, () => tenirPhoto(p)); await sourde(() => p.evaluate(() => window.__lacher())); const m = await attendBandeau(p, KO_BASE, 9000), d = await dira('Photo non enregistrée : fermez'); await rouvrir(); await reessayer(p); await attendBandeau(p, ''); await C.pause(p, 1200);
      const b = await base(p), x = await memoire(p); R.ok(m && d && orphelines(b) === '0/0' && un(b, 'anomalies', T.ids.a2).photos.length === 2 && !x, n + ' : elle n\'est pas perdue sans le dire ; vu : ' + J([m, d, orphelines(b), x, await messages(p)]));
    });
    await etape('11 supprimé ensuite', async n => {
      await effacer(async () => {}); const ok = await quand(p, b => !dos(b, T.ids.v).id, 4000), h = await attend(p, () => !window.__VT.S.route.vid); await C.pause(p, 900); const b = await base(p), x = await memoire(p);
      R.ok(ok && h && !x && b.visites.length === 1 && !b.anomalies.length && !b.photos.length && !b.plans.length && await restent() === 0 && await bandeau(p) === '', n + ' : rien n\'en reste, son mail compris ; vu : ' + J([ok, h, x, b.anomalies.length, b.photos.length, b.plans.length, await restent(), await messages(p)]));
    });
    await etape('11 supprimé, réponse perdue, base pas rouvrable', async n => {
      const h = '#/e/' + T.ids.e + '/v/' + T.ids.v2; await ecran(p, h); await p.click('[data-act="v-del"]'); await p.waitForSelector(OUI); await p.evaluate(() => { window.__toasts.length = 0; Object.assign(window.__place, {perdre: '-visites', fermer: true, perdues: 0}); }); await p.click(OUI); const m = await attendBandeau(p, KO_BASE), k = await p.evaluate(() => window.__place.perdues), l = await lignes();
      await p.evaluate(() => { window.__place.fermer = false; }); await couper(p, false); await reessayer(p); const v = await attend(p, () => !window.__VT.S.visites.length && !window.__VT.S.route.vid, null, 6000), t = await messages(p), x = await memoire(p), b = await base(p);
      R.ok(m && k === 1 && l === 1 && v && !x && !b.visites.length && !t.some(z => /autre fenêtre/.test(z)), n + ' : relu, il n\'est plus là, sans message ; vu : ' + J([m, k, l, v, x, b.visites.length, t]));
    });
  });

  /* 11f dossier supprimé, sa réponse perdue, et la base ne revient que juste après le refus : ce qu'on a tapé pendant l'attente ne le recrée pas, vide */
  await cas('11f', {}, async (p, T) => {
    await etape('11f supprimé, réponse perdue, frappe pendant l\'attente, base revenue juste après le refus', async n => {
      await dossier(p, T); await p.click('[data-act="v-del"]'); await p.waitForSelector(OUI); await p.evaluate(() => { window.__toasts.length = 0; Object.assign(window.__place, {perdre: '-visites', perdues: 0, attend: true}); }); await p.click(OUI); await C.pause(p, 500); await p.fill('[data-vf="observations"]', NOTE); const m = await attendBandeau(p, KO_BASE, 9000);
      await p.evaluate(() => { const s = window.__place.suite; Object.assign(window.__place, {attend: false, suite: null}); if (s) s(); }); await C.pause(p, 2500); const b = await base(p), x = await memoire(p), v = dos(b, T.ids.v), k = await p.evaluate(() => [window.__place.perdues, window.__VT.S.visites.length]);
      R.ok(m && J(k) === '[1,1]' && !v.id && b.visites.length === 1 && !b.anomalies.length && !b.photos.length && !b.plans.length && !x, n + ' : il ne revient pas ; vu : ' + J([m, k, !!v.id, v.observations, b.visites.length, b.anomalies.length, b.photos.length, b.plans.length, x, await messages(p)]));
    });
  });

  /* 11b couche de réseaux importée, puis croquis refusé, place pleine : la couche qu'il cite n'est pas effacée à la fermeture */
  await cas('11b', {}, async (p, T) => {
    const couches = b => b.fonds.filter(f => f.type === 'reseau').map(f => f.id); await dossier(p, T); await C.ouvrirCroquis(p, {dejaCommence: true}); if (!await p.locator('.vc .vc-cal').count()) await p.click('.vc [data-p="calques"]'); await C.pause(p, 400);
    const geo = await p.evaluate(() => { const V = window.VCroquis, f = window.__vcEd.etat.fond, u = f.u || 1, d = f.bboxDense, X = f.origine.x + (d[0] + d[2]) / 2 / u, Y = f.origine.y + (d[1] + d[3]) / 2 / u, crs = V.crsDe(X, Y), pt = (dx, dy) => V.convertir(X + dx, Y + dy, crs, 'WGS84').slice(0, 2);
      return JSON.stringify({type: 'FeatureCollection', features: [{type: 'Feature', properties: {reseau: 'EU'}, geometry: {type: 'LineString', coordinates: [pt(-15, -5), pt(0, 0), pt(15, 5)]}}]}); });
    await refuser(p, {plans: 1}); await p.setInputFiles('.vc input[data-a="reseauFichier"]', {name: 'reseaux-fictifs.geojson', mimeType: 'application/octet-stream', buffer: Buffer.from(geo, 'utf8')}); await attend(p, () => window.__vcEd.etat.reseau); const m = await attendBandeau(p, KO_PLACE); await C.fermerCroquis(p); await C.pause(p, 600); const b1 = await base(p);
    R.ok(m && couches(b1).length === 1 && !un(b1, 'plans', T.ids.v).reseauId, '11b croquis refusé, éditeur fermé : la couche importée reste en base ; vu : ' + J([m, couches(b1).length])); await liberer(p); await reessayer(p);
    const ok = await quand(p, b => couches(b).length === 1 && un(b, 'plans', T.ids.v).reseauId === couches(b)[0], 4000), v = await attendBandeau(p, '', 3000); await dossier(p, T); await C.ouvrirCroquis(p, {dejaCommence: true}); const vu = await p.evaluate(() => !!window.__vcEd.etat.reseau); await C.fermerCroquis(p);
    R.ok(ok && v && vu, '11b place rendue : le croquis la cite, et la montre rouvert ; vu : ' + J([ok, v, vu, await messages(p)]));
  });

  /* 11c photo finie dans une autre étude, écrite, mais la base se ferme avant la réponse : l'opération est reprise, la photo n'est posée qu'une fois */
  await cas('11c', {}, async (p, T) => {
    const autre = '#/e/etude-fictive-2', finir = async st => { await va(p, autre); await attend(p, h => window.__VT.S.shownHash === h, autre); await p.evaluate(st => { window.__toasts.length = 0; Object.assign(window.__place, {perdre: st, perdues: 0}); window.__lacher(); }, st); await attend(p, () => window.__toasts.length > 0); await C.pause(p, 700); return p.evaluate(() => window.__place.perdues); };
    await p.evaluate(async e => { const DB = window.__VT.DB; await DB.put('etudes', Object.assign(await DB.get('etudes', e), {id: 'etude-fictive-2', nom: 'Autre étude fictive'})); }, T.ids.e);
    await etape('11c photo d\'anomalie', async n => {
      await dossier(p, T, '/a/' + T.ids.a2); await ajouterPhoto(p, 401, () => tenirPhoto(p)); const k = await finir('anomalies'), b = await base(p), l = un(b, 'anomalies', T.ids.a2).photos;
      R.ok(k === 1 && l.length === 3 && new Set(l).size === 3 && orphelines(b) === '0/0', n + ' : citée une seule fois ; vu : ' + J([k, l.length, new Set(l).size, orphelines(b), await messages(p)]));
    });
    await etape('11c façade remplacée', async n => {
      await dossier(p, T); const f0 = dos(await base(p), T.ids.v).facade.pid, f = await photoFictive(p, 402); await tenirPhoto(p); await p.evaluate(() => window.__VT.ACTIONS['facade-gal']()); await p.setInputFiles('#in-gallery', f); await C.pause(p, 300); const k = await finir('visites'), b = await base(p), v = dos(b, T.ids.v);
      R.ok(k === 1 && v.facade && v.facade.pid !== f0 && !un(b, 'photos', f0).id && orphelines(b) === '0/0', n + ' : l\'ancienne photo est effacée ; vu : ' + J([k, !!v.facade && v.facade.pid !== f0, orphelines(b), await messages(p)]));
    });
  });

  /* 11d photo supprimée place pleine : elle part seule, et l'objet, sans elle, attend. L'autre affichage écrit ce même objet, où elle est encore citée : relu, il la
     perd ici aussi, sauf si une sauvegarde l'a rendue */
  await cas('11d', {}, async (p, T, A) => {
    const autre = '#/e/etude-fictive-2', a = '/a/' + T.ids.a1, A1 = b => un(b, 'anomalies', T.ids.a1), ote = async (h, sel) => { await dossier(p, T, h); await p.waitForSelector(sel); await p.click(sel); if (h) await p.click('#modal-root .m-foot .danger'); await p.waitForSelector(OUI); await refuser(p, {'*': 1}); await p.click(OUI); return attendBandeau(p, KO_PLACE); }, VUE = '#ph-grid [data-act="view-photo"]', FACADE = '#facade-box [data-act="facade-del"]';
    await p.evaluate(async e => { const DB = window.__VT.DB; await DB.put('etudes', Object.assign(await DB.get('etudes', e), {id: 'etude-fictive-2', nom: 'Autre étude fictive'})); }, T.ids.e); await dossier(p, T); const q = await second(A, T.dossier, '[data-vf="observations"]');
    const lieu = async t => { await dossier(q, T, a); await q.fill('[data-af="localisation"]', t); return quand(q, b => A1(b).localisation === t); };
    await etape('11d photo d\'anomalie, place toujours pleine au retour', async n => {
      const m = await ote(a, VUE), b0 = await base(p); await passer(p, q); const t = await lieu('Devant'); await passer(q, p); const d = await dit(p, RELU); await C.pause(p, 1200); const vues = await p.locator(VUE).count(), k = await bandeau(p);
      R.ok(m && t && d && orphelines(b0) === '0/1' && vues === 3 && k === KO_PLACE, n + ' : l\'anomalie est relue sans elle, et attend ; vu : ' + J([m, t, d, orphelines(b0), vues, k]));
      await liberer(p); await reessayer(p); const ok = await quand(p, b => orphelines(b) === '0/0' && A1(b).photos.length === 3 && A1(b).localisation === 'Devant', 4000), v = await attendBandeau(p, '', 3000); await C.pause(p, 600); const x = await memoire(p), b = await base(p); R.ok(ok && v && !x, n + ', place rendue : plus de citation sans photo, la saisie de l\'autre reste ; vu : ' + J([ok, v, x, orphelines(b), A1(b).localisation]));
      await passer(p, q); await C.pause(q, 900); const xq = await memoire(q); R.ok(!xq && await q.locator(VUE).count() === 3, n + ' : l\'autre affichage la perd aussi ; vu : ' + J([xq, await q.locator(VUE).count()])); await passer(q, p);
    });
    await etape('11d façade', async n => {
      const m = await ote('', FACADE), b0 = await base(p); await passer(p, q); await dossier(q, T); await q.fill('[data-vf="obsEP"]', EP); const t = await quand(q, b => dos(b, T.ids.v).obsEP === EP); await liberer(p); await passer(q, p); const d = await dit(p, RELU), ok = await quand(p, b => orphelines(b) === '0/0' && !dos(b, T.ids.v).facade && dos(b, T.ids.v).obsEP === EP, 4000); await C.pause(p, 600); const x = await memoire(p), b = await base(p);
      R.ok(m && t && d && orphelines(b0) === '0/1' && ok && !x && !await p.locator('#facade-box .facade-ph img').count(), n + ' : relu, le dossier la perd ; vu : ' + J([m, t, d, orphelines(b0), ok, x, orphelines(b)]));
    });
    await etape('11d étude quittée ici, puis rouverte', async n => {
      const m = await ote(a, VUE), h = await ecran(p, autre); await passer(p, q); const t = await lieu('Derrière'); await liberer(p); await passer(q, p); const d = await dit(p, RELU); await C.pause(p, 600); const h2 = await ecran(p, T.dossier + a), ok = await quand(p, b => orphelines(b) === '0/0' && A1(b).photos.length === 2 && A1(b).localisation === 'Derrière', 4000); await C.pause(p, 600); const x = await memoire(p), b = await base(p);
      R.ok(m && h && t && d && h2 && ok && !x, n + ' : l\'anomalie, relue, la perd ; vu : ' + J([m, h, t, d, h2, ok, x, orphelines(b), (A1(b).photos || []).length]));
    });
    for (const ici of [false, true]) await etape('11d sauvegarde restaurée ' + (ici ? 'ici' : 'dans l\'autre affichage') + ', qui rend la photo', async n => {
      await liberer(p); const m = await ote(a, VUE); let f;
      if (ici){ await liberer(p); await reessayer(p); await attendBandeau(p, ''); f = await restaurer(p, T.zip); } else { await passer(p, q); f = await restaurer(q, T.zip); await liberer(p); await passer(q, p); await dit(p, RELU); }
      await C.pause(p, 1500); await dossier(p, T, a); await C.pause(p, 900); const e = ecart(T.etat, await releve(p, true), ETUDE.slice(1)), x = await memoire(p), b = await base(p); R.ok(m && /^Étude restaurée/.test(f.message) && !e && !x && orphelines(b) === '0/0' && await p.locator(VUE).count() === 4, n + ' : elle reste citée, en base et à l\'écran ; vu : ' + J([m, f.message, e, x, orphelines(b), await p.locator(VUE).count()]));
    });
  });

  /* 11e mise à jour depuis le tableau refusée, base fermée et pas rouvrable : l'étude en mémoire est celle d'avant, et la saisie suivante attend la base */
  await cas('11e', {}, async (p, T) => {
    const maj = '#/e/' + T.ids.e + '/maj', vue = () => p.evaluate(() => JSON.stringify([window.__VT.S.etude].concat(window.__VT.S.visites))), appliquer = async () => { await va(p, maj); await p.waitForSelector('[data-act="pick-excel"]'); await p.setInputFiles('#in-excel', tableau(4, 'Nom Fictif')); await p.waitForSelector('[data-act="apply-update"]'); await p.evaluate(() => { window.__toasts.length = 0; }); };
    await dossier(p, T); const m0 = await vue(), v0 = dos(await base(p), T.ids.v);
    await etape('11e saisie après le refus', async n => {
      await appliquer(); await couper(p, true); await p.click('[data-act="apply-update"]'); const m = await attendBandeau(p, KO_BASE), d = await attend(p, () => window.__toasts.length > 0, null, 4000); await C.pause(p, 300); const m1 = await vue(), h = await ecran(p, T.dossier); await p.fill('[data-vf="observations"]', NOTE); await C.pause(p, 700);
      R.ok(m && d && m1 === m0 && h, n + ' : l\'étude en mémoire est celle d\'avant, son dossier s\'ouvre ; vu : ' + J([m, d, m1 === m0, h, await messages(p)]));
      await p.evaluate(() => { window.__toasts.length = 0; }); await couper(p, false); await reessayer(p); const ok = await quand(p, note(T, NOTE), 4000), v = await attendBandeau(p, '', 3000); await C.pause(p, 1200); const b = await base(p), x = await memoire(p), w = dos(b, T.ids.v);
      R.ok(ok && v && !x && b.visites.length === 2 && w.nom === v0.nom && w.numero === v0.numero && J(w.excel) === J(v0.excel) && !un(b, 'etudes', T.ids.e).source && await champ(p, 'observations') === NOTE && await rienARefaire(p), n + ', base rouverte : elle s\'écrit seule, sans rien du tableau, et rien n\'est à refaire ; vu : ' + J([ok, v, x, b.visites.length, w.nom, await messages(p)]));
    });
    await etape('11e saisie pendant que la base se rouvre, sans y arriver', async n => {
      await appliquer(); await p.evaluate(() => { window.__place.attend = true; window.__VT.DB.db.close(); }); await p.click('[data-act="apply-update"]'); await C.pause(p, 400); const h = await ecran(p, T.dossier + '/contact'); await p.fill('[data-ctf="mail"]', 'contact@exemple.org'); const s = await bandeau(p), m = await attendBandeau(p, KO_BASE, 9000), d = await attend(p, () => window.__toasts.length > 0, null, 4000), n1 = await p.evaluate(() => window.__VT.S.visites.length);
      await C.pause(p, 300); await p.evaluate(() => { window.__toasts.length = 0; window.__place.attend = false; window.__place.suite(); }); await reessayer(p); const ok = await quand(p, b => (dos(b, T.ids.v).contact || {}).mail === 'contact@exemple.org', 4000), v = await attendBandeau(p, '', 3000); await C.pause(p, 1200); const b = await base(p), x = await memoire(p);
      const w = dos(b, T.ids.v); R.ok(h && s === '' && m && d && n1 === 2 && ok && v && !x && b.visites.length === 2 && w.nom === v0.nom && J(w.excel) === J(v0.excel) && w.manuel === v0.manuel && w.observations === NOTE && await rienARefaire(p), n + ' : elle est gardée, sans rien du tableau ; vu : ' + J([h, s, m, d, n1, ok, v, x, b.visites.length, w.nom, w.contact, await messages(p)]));
    });
    await etape('11e saisie dans un dossier neuf du tableau, pendant ce temps, puis après le refus', async n => {
      await appliquer(); await p.evaluate(() => { window.__place.attend = true; window.__VT.DB.db.close(); }); await p.click('[data-act="apply-update"]'); await C.pause(p, 400); const id = await p.evaluate(() => window.__VT.S.visites.find(v => v.numero === '3').id), h = await ecran(p, '#/e/' + T.ids.e + '/v/' + id); await p.fill('[data-vf="observations"]', OBS); const m = await attendBandeau(p, KO_BASE, 9000), d = await attend(p, () => window.__toasts.length > 0, null, 4000);
      await C.pause(p, 300); await p.fill('[data-vf="observations"]', OBS + ' (2)'); await C.pause(p, 600); await p.evaluate(() => { window.__toasts.length = 0; window.__place.attend = false; window.__place.suite(); }); await reessayer(p); const ok = await quand(p, b => dos(b, id).observations === OBS + ' (2)', 4000), v = await attendBandeau(p, '', 3000); await C.pause(p, 1200); const b = await base(p), x = await memoire(p);
      R.ok(h && m && d && ok && v && !x && b.visites.length === 3 && dos(b, T.ids.v).nom === v0.nom && await rienARefaire(p), n + ' : seul ce dossier reste, avec elle ; vu : ' + J([h, m, d, ok, v, x, b.visites.length, await messages(p)]));
    });
    await etape('11e écrite, réponse perdue, base pas rouvrable', async n => {
      await appliquer(); await p.evaluate(() => Object.assign(window.__place, {perdre: 'visites', fermer: true, perdues: 0})); await p.click('[data-act="apply-update"]'); const m = await attendBandeau(p, KO_BASE), k = await p.evaluate(() => [window.__place.perdues, window.__VT.S.visites.length]); await C.pause(p, 300); await p.evaluate(() => { window.__toasts.length = 0; window.__place.fermer = false; });
      await couper(p, false); await reessayer(p); const v = await attend(p, () => window.__VT.S.visites.length === 4, null, 6000); await C.pause(p, 600); const x = await memoire(p), l = await messages(p); R.ok(m && J(k) === '[1,3]' && v && !x && !l.some(z => /autre fenêtre/.test(z)), n + ' : relue à son retour, sans message ; vu : ' + J([m, k, v, x, l]));
    });
    await etape('11e « Appliquer » ensuite', async n => { await appliquer(); await p.click('[data-act="apply-update"]'); const ok = await quand(p, b => b.visites.length === 4 && dos(b, T.ids.v).nom === 'Nom Fictif 1' && dos(b, T.ids.v).observations === NOTE && dos(b, T.ids.v).contact.mail === 'contact@exemple.org', 4000), l = await messages(p); R.ok(ok && !l.some(z => /autre fenêtre/.test(z)), n + ' : elle aboutit, et la saisie reste ; vu : ' + J([ok, l])); });
  });

  /* 11g « Appliquer » touché deux fois pendant que la base ne répond pas : la mise à jour est prise en entier, ou pas du tout (source, dates, dossiers), et la
     saisie suivante n'en écrit rien ; seconde variante, la base revient entre les deux refus */
  await cas('11g', {}, async (p, T) => {
    const vu = b => J([b.etudes[0].source, b.etudes[0].updatedAt, b.visites.map(v => [v.id, v.numero, v.nom, (v.excel || []).length])]), vm = () => p.evaluate(() => { const S = window.__VT.S; return JSON.stringify([S.etude.source, S.etude.updatedAt, S.visites.map(v => [v.id, v.numero, v.nom, (v.excel || []).length])]); }), trie = t => { const x = JSON.parse(t); x[2].sort(); return J(x); };
    for (const [quoi, espace, retour] of [['', 900, 0], [', base revenue entre les deux refus', 1200, 5150]]) await etape('11g « Appliquer » touché deux fois' + quoi, async n => {
      const av = trie(vu(await base(p))), n0 = JSON.parse(av)[2].length, t = NOTE + ' (' + espace + ')'; await va(p, '#/e/' + T.ids.e + '/maj'); await p.waitForSelector('[data-act="pick-excel"]'); await p.setInputFiles('#in-excel', tableau(n0 + 2, 'Nom Fictif ' + espace)); await p.waitForSelector('[data-act="apply-update"]'); await C.pause(p, 400);
      await p.evaluate(() => { window.__toasts.length = 0; window.__place.attend = true; window.__VT.DB.db.close(); }); const t0 = Date.now(), rouvrir = () => p.evaluate(() => { const s = window.__place.suite; Object.assign(window.__place, {attend: false, suite: null}); if (s) s(); });
      await p.click('[data-act="apply-update"]'); await C.pause(p, espace); await p.click('[data-act="apply-update"]', {timeout: 2000}).catch(() => {}); if (retour){ await C.pause(p, Math.max(0, retour - (Date.now() - t0))); await rouvrir(); } await C.pause(p, Math.max(0, 7500 - (Date.now() - t0)));
      const m1 = trie(await vm()); if (!retour) await rouvrir(); await reessayer(p).catch(() => {}); await attendBandeau(p, '', 5000); await C.pause(p, 1500); const b1 = trie(vu(await base(p))); await dossier(p, T); await p.fill('[data-vf="observations"]', t); const ok = await quand(p, note(T, t), 4000); await C.pause(p, 1200); const b2 = trie(vu(await base(p))), m2 = trie(await vm()), l = await messages(p), x = await memoire(p);
      const sd = x => { const v = JSON.parse(x); v[1] = ''; return J(v); }, pris = l.some(z => /mis à jour/.test(z)), entier = JSON.parse(b2)[2].length === n0 + 2 && J(JSON.parse(b2)[0]) !== J(JSON.parse(av)[0]);
      R.ok(retour || !pris, n + ' : témoin, la base n\'a pas répondu ; vu : ' + J(l)); R.ok(ok && !x && b2 === m2 && (pris ? entier : m1 === av && b1 === av && sd(b2) === sd(av)), n + ' : ' + (pris ? 'prise en entier' : 'rien n\'en est pris, ni à l\'écran ni en base, même après la saisie suivante') + ' ; vu : ' + J([pris, ok, x, b2 === m2, m1 === av, b1 === av, sd(b2) === sd(av), JSON.parse(m1)[2].length, JSON.parse(b2)[2].length, l]));
    });
  });
  R.fin();
})().catch(e => { console.log('ERREUR ' + (e && e.stack || e)); process.exit(1); });
