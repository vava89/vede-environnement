// Photos en cours de traitement (m242 ; décisions D1 à D13 et scénarios T1 à T7 de la section m242 de .claude/conception-mineurs.md), dans
// Chromium, sur des données fictives (« Étude fictive », « 12 rue Fictive », 99000 Ville-Exemple). Les images sont produites par un canevas
// de la page, jamais une photo réelle ; elles passent par le sélecteur de fichiers du navigateur, comme le choix du technicien. Le
// traitement est tenu ouvert le temps d'un geste, sans attente au hasard : le dernier pas de la compression (canvas.toBlob) et les appels
// de la base rendent la main quand le test les lâche. À la fin de chaque scénario, la mémoire et la base disent la même chose : aucune
// photo sans son anomalie (ou sa façade), aucune anomalie sans ses photos.
// 1 deux anomalies, photos choisies sur A1, « Retour », A2 affichée à la fin : la grille d'A2 reste vide, avec « Pas de photo pour cette
//   anomalie » ; « 2 photos ajoutées à A1 » ; de retour sur A1, elles y sont.
// 1b la même chose par « Valider », puis une anomalie neuve.
// 1c dossier affiché à la fin, en deux colonnes, pendant une saisie aux notes : la carte compte les photos, « sans photo » et « aucune
//   photo. » s'en vont, le drapeau de la liste aussi ; le champ garde son texte, son curseur et sa place à l'écran.
// 1d écran étroit : le dossier, puis la liste de l'étude, affichés à la fin, sont à jour aussi.
// 1e photo agrandie : « Supprimer la photo » agit sur l'anomalie du dossier qui la porte ; sans elle, « Fermer » seul.
// 1f lecture des photos d'A1 encore en cours quand A2 s'affiche, sur la même page : la grille d'A2 n'est pas écrite.
// 1g galerie, puis appareil photo, ouverts sur une anomalie, une autre affichée avant le choix de l'image : la photo va à la première.
// 1h dossier affiché et défilé à la fin de l'ajout, aucun champ en cours de saisie : ce qui occupe le milieu de l'écran (« Remplir le
//   constat », la carte d'une autre anomalie) ne bouge pas, avec et sans l'ancrage du défilement de Chrome.
// 2 anomalie neuve encore vide, photo prise, « Retour » avant la fin : elle reste au dossier, en brouillon, avec sa photo, avant et après
//   la réouverture de l'étude. 2b photo refusée par la base : le brouillon vide est effacé, à l'écran et en base ; 2c de même quand une
//   autre étude est affichée ; 2d brouillon affiché de nouveau : gardé, puis effacé quand on le quitte ; 2e témoin : brouillon vide sans
//   photo ; 2f étude relue pendant que le brouillon s'efface : il n'y revient pas ; 2g anomalie ou dossier effacé avant que l'image
//   revienne du sélecteur (brouillon vide quitté) : la photo non enregistrée est dite ; 2h écran étroit, brouillon effacé pendant que
//   l'anomalie suivante est affichée : son numéro suit, en titre comme dans la page.
// 3 anomalie supprimée pendant le traitement, par « Supprimer » (3a ; 3b photo déjà écrite en base ; 3c suppression elle-même en cours),
//   par le croquis (3d ; 3e revenue sous le même identifiant, elle reçoit la photo), avec son dossier (3f) et avec son étude (3g : photos
//   finies pendant l'effacement, puis après ; 3k : étude effacée de la base, encore en mémoire ; 3j : au moment même où il est confirmé) :
//   ni étude, ni anomalie, ni photo en base, aucun message d'ajout. Témoins : suppression de l'anomalie (3h) ou de l'étude (3i) refusée
//   par la base, l'anomalie reste et reçoit la photo.
// 4 une photo sur trois refusée : « 2 photos ajoutées, 1 non enregistrée : <raison> », encore affiché après 3,2 s ; 4b les trois refusées ;
//   4c une seule ; 4d l'anomalie refusée par la base : la photo n'y reste pas ; 4e échec partiel, anomalie quittée. Un seul message, et chaque
//   échec à la console. 4f base qui refuse toute écriture : rien d'ajouté, l'étude n'est pas marquée modifiée, et le message des photos reste.
// 5 étude quittée puis rouverte pendant le traitement : la photo est sur l'anomalie affichée, la saisie faite entre-temps reste, la
//   suivante garde la photo ; 5b la même chose pour la façade ; 5c autre étude affichée à la fin : l'étude de la photo est marquée
//   modifiée, pas l'autre ; 5d et 5e étude relue au moment même de l'ajout : la photo y est, une seule fois ; 5f étude rouverte par deux
//   touchers de suite, la photo finie entre les deux affichages : elle y est, et y reste après une saisie ; 5g une autre
//   étude touchée, puis la première aussitôt : l'étude en mémoire est celle de l'écran, et la saisie s'y enregistre.
// 6 deux ajouts qui se croisent (appareil photo, puis galerie) : toutes les photos, dans l'ordre d'enregistrement ; 6b l'affichage du
//   premier ajout, lu après celui du second, ne laisse pas la grille en retard ; 6c deux façades choisies de suite, la première finie en
//   dernier : la seconde reste, seule ; 6d la seconde refusée par la base : la première est posée.
// 7 témoins : ajout simple et triple, « Pas de photo », suppression d'une photo, façade remplacée : messages, base et grille d'avant.
// usage : node tests/navigateur/photos.js [-v] [--app=<dossier>] [--partie=large|etudes|etroit]
'use strict';
const C = require('./commun.js');
const R = C.rapport('photos');
const PARTIE = (process.argv.find(x => x.indexOf('--partie=') === 0) || '').slice(9);
const ATT = 8000, RAISON = 'place insuffisante';
const J = x => JSON.stringify(x);

/* image PNG produite par un canevas de la page : jamais une photo réelle */
async function image(p, w, h, coul){
  const b64 = await p.evaluate(([w, h, coul]) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    g.fillStyle = coul; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(w / 4, h / 4, w / 2, h / 2); return c.toDataURL('image/png').split(',')[1]; }, [w, h, coul]);
  return {name: 'image-fictive-' + w + 'x' + h + '.png', mimeType: 'image/png', buffer: Buffer.from(b64, 'base64')};
}
/* clic qui ouvre le sélecteur de fichiers, puis le choix des images */
async function choisir(p, sel, fichiers){
  const [fc] = await Promise.all([p.waitForEvent('filechooser', {timeout: ATT}), p.click(sel)]);
  await fc.setFiles(fichiers);
}
const GALERIE = '[data-act="photo-gal"]', APPAREIL = '[data-act="photo-cam"]';

/* Dans la page : « tenir(clé) » garde ouverts les traitements d'image (« image ») ou les appels de la base (« put photos », « get photos »,
   « byIndex anomalies », « _run anomalies readwrite »…), faits mais pas encore rendus à l'application, jusqu'à « lacher(clé) » ;
   « refuser » : rangs des écritures d'un magasin (« photos ») ou des effacements (« _run anomalies,photos », « delMany photos ») que la base refuse ;
   les messages de l'application et les traitements finis sont notés. */
const crochet = p => p.evaluate(raison => {
  const DB = window.__VT.DB, X = window.__essai = {tenus: {}, file: [], finis: 0, refus: {}, rang: {}, messages: []};
  const tenir = (cle, suite) => X.tenus[cle] ? new Promise(ok => X.file.push({cle, ok})).then(suite) : suite();
  const tb = HTMLCanvasElement.prototype.toBlob;
  HTMLCanvasElement.prototype.toBlob = function(cb, t, q){ tenir('image', () => tb.call(this, b => { cb(b); X.finis++; }, t, q)); };
  ['put', 'get', 'byIndex', 'del', 'delMany', '_run'].forEach(m => { const f = DB[m]; DB[m] = function(st, a){
    const c = (m === 'put' ? '' : m + ' ') + st; if (X.refus[c]){ X.rang[c] = (X.rang[c] || 0) + 1; if (X.refus[c].indexOf(X.rang[c]) >= 0) return Promise.reject(new Error(raison)); }
    return f.apply(DB, arguments).then(r => tenir(m + ' ' + st + (m === '_run' ? ' ' + a : ''), () => r));
  }; });
  const el = document.querySelector('#toast'); new MutationObserver(() => X.messages.push(el.textContent)).observe(el, {childList: true, characterData: true, subtree: true});
}, RAISON);
const tenir = (p, cle) => p.evaluate(cle => { window.__essai.tenus[cle] = true; }, cle);
const attendre = (p, cle, n) => p.waitForFunction(([cle, n]) => window.__essai.file.filter(x => x.cle === cle).length >= n, [cle, n || 1], {timeout: ATT});
/* un : le premier seulement, les suivants restent tenus */
const lacher = (p, cle, un) => p.evaluate(([cle, un]) => { const X = window.__essai, l = X.file.filter(x => x.cle === cle).slice(0, un ? 1 : undefined);
  if (!un) delete X.tenus[cle]; X.file = X.file.filter(x => l.indexOf(x) < 0); l.forEach(x => x.ok()); }, [cle, !!un]);
const refuser = (p, refus) => p.evaluate(r => { window.__essai.refus = r; window.__essai.rang = {}; }, refus || {});
const rang = p => p.evaluate(() => window.__essai.messages.length);
/* messages qui parlent de photos depuis le rang n0 : attend le premier, puis laisse le temps d'un second */
async function messages(p, n0){
  await p.waitForFunction(n0 => window.__essai.messages.slice(n0).some(m => /photo/i.test(m)), n0, {timeout: ATT}).catch(() => {});
  await C.pause(p, 500);
  return p.evaluate(n0 => window.__essai.messages.slice(n0).filter(m => /photo/i.test(m)), n0);
}
/* fin sans message attendu : tous les traitements d'image rendus, puis le temps d'écrire */
const finis = p => p.evaluate(() => window.__essai.finis);
async function traites(p, n){ await p.waitForFunction(n => window.__essai.finis >= n, n, {timeout: ATT}); await C.pause(p, 800); }

/* --- état : mémoire, base, écran --- */
const ids = p => p.evaluate(() => { const T = window.__VT, v = T.S.visites.find(x => x.id === T.S.route.vid); return {e: v.etudeId, v: v.id}; });
/* anomalie décrite et validée, posée comme l'application l'enregistre ; D : {e, v} */
const anomalie = (p, D, obs, reseau) => p.evaluate(async ([D, obs, reseau]) => { const T = window.__VT, t = new Date().toISOString(), a = {id: 'a-' + Math.random().toString(36).slice(2, 10), etudeId: D.e, visiteId: D.v,
  reseau: reseau || 'EU', observation: obs, preconisation: 'Préconisation fictive', localisation: '', photos: [], photoNonRequise: false, brouillon: false, createdAt: t, updatedAt: t};
  await T.DB.put('anomalies', a); T.S.anoms.push(a); await new Promise(f => setTimeout(f, 5)); return a.id; }, [D, obs, reseau]);
/* dossier de plus, créé à la main, copié du dossier affiché */
const dossierNeuf = (p, D, numero) => p.evaluate(async ([D, numero]) => { const T = window.__VT, v = JSON.parse(JSON.stringify(T.S.visites.find(x => x.id === D.v)));
  v.id = 'v-' + Math.random().toString(36).slice(2, 10); v.numero = numero; v.adresse = '14 rue Fictive'; v.manuel = true; delete v.facade; await T.DB.put('visites', v); T.S.visites.push(v); return {e: D.e, v: v.id}; }, [D, numero]);
const lire = (p, aid) => p.evaluate(async aid => { const T = window.__VT, m = T.S.anoms.find(x => x.id === aid), b = await T.DB.get('anomalies', aid);
  return {mem: m ? (m.photos || []).slice() : null, base: b ? (b.photos || []).slice() : null, photos: (await T.DB.byIndex('photos', 'anomalieId', aid)).map(x => x.id)}; }, aid);
const nb = s => [s.mem && s.mem.length, s.base && s.base.length, s.photos.length].join('/');   /* photos en mémoire / en base / dans le magasin */
const ecran = p => p.evaluate(() => { const g = document.querySelector('#ph-grid'), w = document.querySelector('#nophoto-wrap');
  return {photos: g ? Array.from(g.querySelectorAll('.ph')).map(b => b.dataset.pid) : null, aucune: !!g && /Aucune photo/.test(g.textContent), sansPhoto: !!w && !w.hidden}; });
const VIDE = '{"photos":[],"aucune":true,"sansPhoto":true}';
const grille = (p, n) => p.waitForFunction(n => { const l = Array.from(document.querySelectorAll('#ph-grid .ph img')); return l.length === n && l.every(i => i.complete && i.naturalWidth > 0); }, n, {timeout: ATT}).then(() => true, () => false);
const carte = (p, aid) => p.evaluate(aid => { const c = Array.from(document.querySelectorAll('.alist a.anom')).find(x => x.getAttribute('href').endsWith('/a/' + aid)), t = s => { const e = c && c.querySelector(s); return e ? e.textContent.trim() : ''; };
  return c ? {n: t('.anum'), photos: t('.aph'), manque: t('.amiss')} : null; }, aid);
const rappels = p => p.evaluate(() => (document.querySelector('#issues-box') || {textContent: null}).textContent);
const drapeau = (p, vid) => p.evaluate(vid => { const r = document.querySelector('#vlist .vrow[data-vid="' + vid + '"]'); return r ? !!r.querySelector('.flag') : null; }, vid);
/* ce que la mémoire et la base ne disent pas pareil, et les photos, anomalies et façades sans leur moitié ; [] : tout est d'accord */
const desaccords = p => p.evaluate(async () => {
  const T = window.__VT, D = T.DB, S = T.S; await T.flushSaves();
  const an = await D.all('anomalies'), vs = await D.all('visites'), ph = await D.all('photos'), out = [];
  ph.forEach(x => {
    if (x.role === 'facade'){ const v = vs.find(y => y.id === x.visiteId); if (!v || !v.facade || v.facade.pid !== x.id) out.push('photo de façade sans son dossier ' + x.id); return; }
    const a = an.find(y => y.id === x.anomalieId); if (!a) out.push('photo sans anomalie ' + x.id); else if ((a.photos || []).filter(i => i === x.id).length !== 1) out.push('photo que son anomalie ne porte pas une fois ' + x.id);
  });
  an.forEach(a => { if (!vs.some(v => v.id === a.visiteId)) out.push('anomalie sans dossier ' + a.id); if ((a.photos || []).some(i => !ph.some(x => x.id === i && x.anomalieId === a.id))) out.push('anomalie sans sa photo ' + a.id); });
  vs.forEach(v => { if (v.facade && !ph.some(x => x.id === v.facade.pid)) out.push('façade sans sa photo ' + v.id); });
  if (S.etude){ const e = S.etude.id, cmp = (nom, mem, base) => { const m = {}; base.filter(x => x.etudeId === e).forEach(x => { m[x.id] = JSON.stringify(x); });
      mem.forEach(x => { if (m[x.id] !== JSON.stringify(x)) out.push(nom + (m[x.id] ? ' différente en base ' : ' absente de la base ') + x.id); delete m[x.id]; }); Object.keys(m).forEach(k => out.push(nom + ' absente de l\'écran ' + k)); };
    cmp('anomalie', S.anoms, an); cmp('visite', S.visites, vs); }
  return out;
});
/* chaque désaccord n'est compté qu'une fois : un défaut n'entraîne pas les cas suivants */
const DEJA = new Set();
async function accord(p, nom){ const d = (await desaccords(p)).filter(x => !DEJA.has(x)); d.forEach(x => DEJA.add(x)); R.ok(!d.length, nom + ' la mémoire et la base sont d\'accord' + (d.length ? ' : ' + d.join(', ') : '')); }

/* --- gestes --- */
/* par la navigation de l'application (historique tenu comme au toucher d'un lien) : « Retour » et « Valider » remontent ensuite au dossier */
const aller = (p, h) => p.evaluate(h => { window.__VT.ACTIONS.nav({dataset: {href: h}}); }, h);
const vers = async (p, h, sel) => { await aller(p, h); await p.waitForFunction(([h, sel]) => window.__VT.S.shownHash === h && !!document.querySelector(sel), [h, sel], {timeout: ATT}); await C.pause(p, 250); };
const voirAnomalie = (p, D, aid) => vers(p, '#/e/' + D.e + '/v/' + D.v + '/a/' + aid, GALERIE);
const voirDossier = (p, D) => vers(p, '#/e/' + D.e + '/v/' + D.v, '[data-act="new-anom"]');
const voirListe = (p, D) => vers(p, '#/e/' + D.e, '#vlist');
const auDossier = async p => { await p.waitForFunction(() => { const r = window.__VT.S.shownRoute; return !!r && r.name === 'visit' && !!document.querySelector('[data-act="new-anom"]'); }, null, {timeout: ATT}); await C.pause(p, 300); };
const retour = async p => { await p.click('.bar [data-act="back"]'); await auDossier(p); };
const toucherCarte = async (p, aid) => { await p.click('.alist a.anom[href$="/a/' + aid + '"]'); await p.waitForFunction(aid => window.__VT.S.shownRoute.aid === aid && !!document.querySelector('#ph-grid'), aid, {timeout: ATT}); await C.pause(p, 300); };
const valider = async p => { await p.click('[data-act="validate-anom"]'); await auDossier(p); };
/* bouton d'une fenêtre, après la garde du double appui ; ensuite, la fenêtre est fermée, ou « suite » (bouton de la fenêtre qui la remplace) est là */
async function fenetre(p, sel, suite){
  await p.waitForSelector('#modal-root ' + sel); await C.pause(p, 550); await p.click('#modal-root ' + sel);
  if (suite) await p.waitForSelector('#modal-root ' + suite); else await p.waitForFunction(() => !document.querySelector('#modal-root .modal'), null, {timeout: ATT});
  await C.pause(p, 350);
}
const CONFIRMER = '.m-foot .danger-solid';
/* anomalie neuve par le bouton du dossier, « Saisie libre » : son identifiant */
async function anomalieNeuve(p, reseau){
  await p.click('[data-act="new-anom"][data-net="' + reseau + '"]'); await fenetre(p, '.m-foot button');
  return p.evaluate(() => window.__VT.S.route.aid);
}
/* images choisies, le traitement tenu ouvert dès la première */
async function prendre(p, sel, images){ await tenir(p, 'image'); const n = await p.evaluate(() => window.__essai.file.filter(x => x.cle === 'image').length); await choisir(p, sel, images); await attendre(p, 'image', n + 1); }
/* une exception arrête le cas ; tout est alors lâché (et la fenêtre ouverte, fermée) pour que le suivant parte d'une page libre */
let PAGE = null;
const liberer = p => p.evaluate(() => { const X = window.__essai, l = X.file; X.tenus = {}; X.refus = {}; X.file = []; l.forEach(x => x.ok()); const b = document.querySelector('#modal-root .m-foot button:not(.danger):not(.danger-solid)'); if (b) b.click(); }).then(() => C.pause(p, 1000)).catch(() => {});
async function cas(nom, fn){ try { await fn(); } catch (e){ await liberer(PAGE); R.ok(false, nom + ' : exception du test : ' + String(e && e.message || e).split('\n')[0] + ' (lignes ' + (String(e && e.stack).match(/photos\.js:\d+/g) || []).map(x => x.slice(10)).join(', ') + ')'); } }
/* erreurs de la console attendues (photos refusées) : comptées puis retirées de la liste, en place (commun.js y ajoute) */
function echecs(N){ const n = N.erreurs.length; for (let i = n - 1; i >= 0; i--) if (N.erreurs[i].indexOf(RAISON) >= 0) N.erreurs.splice(i, 1); return n - N.erreurs.length; }

/* ---------- Écran large : 1, 1b, 1c, 1e à 1g, 4, 6, 7 ---------- */
async function large(N){
  const p = PAGE = N.p; await crochet(p); await C.etudeEtDossier(p);
  const D = await ids(p), rouge = await image(p, 64, 48, '#c33'), bleu = await image(p, 48, 64, '#36c'), vert = await image(p, 80, 40, '#393');
  let a1, a2;

  await cas('1', async () => {
    a1 = await anomalie(p, D, 'Première anomalie fictive'); a2 = await anomalie(p, D, 'Deuxième anomalie fictive', 'EP');
    await voirAnomalie(p, D, a1); const n0 = await rang(p);
    await prendre(p, GALERIE, [rouge, bleu]); await retour(p); await toucherCarte(p, a2);
    await lacher(p, 'image'); const m = await messages(p, n0), e = await ecran(p), s1 = await lire(p, a1), s2 = await lire(p, a2);
    R.ok(J(e) === VIDE && nb(s2) === '0/0/0', '1 A2 affichée à la fin : sa grille reste vide, « Pas de photo pour cette anomalie » reste (' + J(e) + ' ; ' + nb(s2) + ')');
    R.ok(nb(s1) === '2/2/2', '1 les deux photos sont à A1 (' + nb(s1) + ')');
    R.ok(J(m) === '["2 photos ajoutées à A1"]', '1 « 2 photos ajoutées à A1 » (' + J(m) + ')');
    await retour(p); await toucherCarte(p, a1); const g = await grille(p, 2), e1 = await ecran(p);
    R.ok(g && !e1.sansPhoto && J(e1.photos) === J(s1.base), '1 de retour sur A1 : ses deux photos, dans l\'ordre (' + J(e1) + ')');
    await accord(p, '1');
  });

  await cas('1b', async () => {
    const a = await anomalie(p, D, 'Troisième anomalie fictive'); await voirAnomalie(p, D, a); const n0 = await rang(p);
    await prendre(p, GALERIE, [rouge, vert]); await valider(p); const neuve = await anomalieNeuve(p, 'EP');
    await lacher(p, 'image'); const m = await messages(p, n0), e = await ecran(p), s = await lire(p, a), sn = await lire(p, neuve);
    R.ok(J(e) === VIDE && nb(sn) === '0/0/0' && nb(s) === '2/2/2' && J(m) === '["2 photos ajoutées à A3"]',
      '1b « Valider », puis une anomalie neuve : sa grille reste vide, les photos sont à A3 (' + J(e) + ' ; ' + nb(sn) + ' ; ' + nb(s) + ' ; ' + J(m) + ')');
    await retour(p); await accord(p, '1b');
  });

  /* deux fois : le navigateur retient lui-même le défilement (Chrome), puis non (Safari) ; la page n'est pas à son bas, où elle se recalerait seule */
  await cas('1c', async () => {
    const V = await dossierNeuf(p, D, '2'), champ = () => p.evaluate(() => { const c = document.querySelector('[data-vf="observations"]'), q = document.querySelector('#dp') || document.querySelector('#main');
      return {texte: c.value, focus: document.activeElement === c, curseur: [c.selectionStart, c.selectionEnd], haut: Math.round(c.getBoundingClientRect().top), page: Math.round(q.scrollTop), reste: Math.round(q.scrollHeight - q.clientHeight - q.scrollTop)}; });
    for (const [k, nav] of [[1, 'comme Chrome'], [2, 'comme Safari']]){
      if (k === 2) await p.addStyleTag({content: '*{overflow-anchor:none !important}'});
      const a = await anomalie(p, V, 'Anomalie fictive ' + k + ' du dossier 2'); await voirAnomalie(p, V, a); const n0 = await rang(p), vu = async () => ({carte: await carte(p, a), rappels: await rappels(p), drapeau: await drapeau(p, V.v)});
      await prendre(p, GALERIE, [rouge, bleu]); await valider(p); const av = await vu();
      await p.fill('[data-vf="observations"]', 'Note fictive écrite pendant le traitement ' + k); await p.evaluate(() => { const c = document.querySelector('[data-vf="observations"]'); c.scrollIntoView({block: 'center'}); c.setSelectionRange(5, 9); const q = document.querySelector('#dp') || document.querySelector('#main'); q.scrollTop = Math.min(q.scrollTop, q.scrollHeight - q.clientHeight - 200); }); await C.pause(p, 900);
      const c0 = await champ(); await lacher(p, 'image'); const m = await messages(p, n0); await C.pause(p, 500); const c1 = await champ(), ap = await vu();
      R.ok(J(av.carte) === '{"n":"A' + k + '","photos":"","manque":"sans photo"}' && av.rappels.indexOf('A' + k + ' : aucune photo.') >= 0 && av.drapeau === true, '1c ' + nav + ', dossier affiché pendant le traitement : « sans photo », « A' + k + ' : aucune photo. », drapeau (' + J(av) + ')');
      R.ok(J(ap.carte) === '{"n":"A' + k + '","photos":"2","manque":""}' && !/aucune photo/.test(ap.rappels) && ap.drapeau === false && J(m) === '["2 photos ajoutées à A' + k + '"]', '1c ' + nav + ', à la fin : la carte compte 2 photos, plus rien ne manque, plus de drapeau (' + J(ap) + ' ; ' + J(m) + ')');
      R.ok(c0.page > 0 && c0.reste >= 200 && c1.page < c0.page && c1.texte === c0.texte && c1.focus && J(c1.curseur) === '[5,9]' && c1.haut === c0.haut, '1c ' + nav + ' : le champ des notes garde son texte, son curseur et sa place à l\'écran (' + J(c0) + ' → ' + J(c1) + ')');
    }
    await accord(p, '1c');
  });

  await cas('1h', async () => {
    const V = await dossierNeuf(p, D, '3'), l = []; for (let i = 1; i <= 9; i++) l.push(await anomalie(p, V, 'Anomalie fictive ' + i + ' du dossier 3'));
    let k = 0;
    for (const [nav, ancre] of [['comme Chrome', 'auto'], ['comme Safari', 'none']]) for (const [dire, sel] of [['« Remplir le constat »', '.cst-card a.btn.primary'], ['la carte d\'A6', '.alist a.anom[href$="/a/' + l[5] + '"]']]){
      await p.addStyleTag({content: '*{overflow-anchor:' + ancre + ' !important}'}); await voirAnomalie(p, V, l[k++]); const n0 = await rang(p); await prendre(p, GALERIE, [rouge]); await valider(p);
      await p.evaluate(sel => { if (document.activeElement) document.activeElement.blur(); document.querySelector(sel).scrollIntoView({block: 'center'}); }, sel); await C.pause(p, 900);
      const place = () => p.evaluate(sel => { const q = document.querySelector('#dp') || document.querySelector('#main'); return {haut: Math.round(document.querySelector(sel).getBoundingClientRect().top), page: Math.round(q.scrollTop), reste: Math.round(q.scrollHeight - q.clientHeight - q.scrollTop), champ: document.activeElement !== document.body}; }, sel);
      const c0 = await place(), h0 = await p.evaluate(() => document.querySelector('#issues-box').offsetHeight); await lacher(p, 'image'); await messages(p, n0); await C.pause(p, 500); const c1 = await place(), h1 = await p.evaluate(() => document.querySelector('#issues-box').offsetHeight);
      R.ok(c0.page >= 100 && c0.reste >= 100 && !c0.champ && h1 < h0 && c1.haut === c0.haut, '1h ' + nav + ', dossier défilé, aucun champ actif : ' + dire + ', au milieu de l\'écran, ne bouge pas quand « À compléter » raccourcit (' + J(c0) + ' → ' + J(c1) + ' ; ' + h0 + ' → ' + h1 + ')');
    }
    await accord(p, '1h');
  });

  await cas('1e', async () => {
    await voirAnomalie(p, D, a2); const pid = (await lire(p, a1)).base[0];
    const agrandir = async pid => { await p.evaluate(pid => { window.__VT.ACTIONS['view-photo']({dataset: {pid}}); }, pid); await p.waitForSelector('#modal-root .modal');
      return p.evaluate(() => ({titre: document.querySelector('#modal-root .m-title').textContent, boutons: Array.from(document.querySelectorAll('#modal-root .m-foot button')).map(b => b.textContent.trim())})); };
    const m1 = await agrandir(pid); await fenetre(p, '.m-foot .danger', CONFIRMER); await fenetre(p, CONFIRMER); const s1 = await lire(p, a1), s2 = await lire(p, a2);
    R.ok(J(m1) === '{"titre":"Photo 1","boutons":["Supprimer la photo","Fermer"]}' && nb(s1) === '1/1/1' && s1.base.indexOf(pid) < 0 && nb(s2) === '0/0/0',
      '1e photo d\'A1 agrandie depuis A2 : « Photo 1 » ; « Supprimer la photo » la retire d\'A1 (' + J(m1) + ' ; ' + nb(s1) + ' ; ' + nb(s2) + ')');
    await accord(p, '1e');
    await p.evaluate(async e => { await window.__VT.DB.put('photos', {id: 'ph-seule', anomalieId: 'a-inconnue', visiteId: 'v-inconnue', etudeId: e, data: new ArrayBuffer(4), type: 'image/jpeg', w: 1, h: 1, createdAt: ''}); }, D.e);
    const m2 = await agrandir('ph-seule'); await fenetre(p, '.m-foot .primary'); await p.evaluate(() => window.__VT.DB.del('photos', 'ph-seule'));
    R.ok(J(m2.boutons) === '["Fermer"]', '1e photo qu\'aucune anomalie du dossier ne porte : « Fermer » seul (' + J(m2) + ')');
  });

  await cas('1f', async () => {
    await tenir(p, 'get photos'); await aller(p, '#/e/' + D.e + '/v/' + D.v + '/a/' + a1); await attendre(p, 'get photos', 1);
    await p.evaluate(() => { window.__grille1 = document.querySelector('#ph-grid'); }); await voirAnomalie(p, D, a2); await lacher(p, 'get photos'); await C.pause(p, 500); const e = await ecran(p);
    R.ok(J(e) === VIDE, '1f lecture des photos d\'A1 finie après l\'affichage d\'A2 : sa grille reste vide (' + J(e) + ')');
  });

  await cas('1g', async () => {
    const a4 = await anomalie(p, D, 'Quatrième anomalie fictive'), a5 = await anomalie(p, D, 'Cinquième anomalie fictive');
    for (const [sel, nom, a, b, n] of [[GALERIE, 'galerie ouverte', a4, a5, 4], [APPAREIL, 'appareil photo ouvert', a5, a4, 5]]){
      await voirAnomalie(p, D, a); const n0 = await rang(p), s0 = nb(await lire(p, b));
      const [fc] = await Promise.all([p.waitForEvent('filechooser', {timeout: ATT}), p.click(sel)]); await voirAnomalie(p, D, b);
      await fc.setFiles([rouge]); const m = await messages(p, n0), s = nb(await lire(p, a)), s1 = nb(await lire(p, b));
      R.ok(s === '1/1/1' && s1 === s0 && J(m) === '["Photo ajoutée à A' + n + '"]', '1g ' + nom + ' sur A' + n + ', une autre anomalie affichée avant le choix de l\'image : la photo va à A' + n + ' (' + s + ' ; ' + s0 + ' → ' + s1 + ' ; ' + J(m) + ')');
    }
    await accord(p, '1g');
  });

  await cas('4', async () => {
    await voirAnomalie(p, D, a2); echecs(N); let n0 = await rang(p);
    await refuser(p, {photos: [2]}); await choisir(p, GALERIE, [rouge, bleu, vert]); let m = await messages(p, n0); await C.pause(p, 2700);
    const vu = await p.evaluate(() => { const t = document.querySelector('#toast'); return t.classList.contains('show') ? t.textContent : ''; }), s = await lire(p, a2), g = await grille(p, 2), k = echecs(N);
    R.ok(J(m) === J(['2 photos ajoutées, 1 non enregistrée : ' + RAISON]) && vu === m[0], '4 une photo sur trois refusée : un seul message, encore affiché après 3,2 s (' + J(m) + ' ; affiché : « ' + vu + ' »)');
    R.ok(nb(s) === '2/2/2' && g && k === 1, '4 les deux autres sont à l\'anomalie et à l\'écran ; l\'échec est à la console (' + nb(s) + ' ; ' + k + ')');
    n0 = await rang(p); await refuser(p, {photos: [1, 2, 3]}); await choisir(p, GALERIE, [rouge, bleu, vert]); m = await messages(p, n0); const s3 = await lire(p, a2), k3 = echecs(N);
    R.ok(J(m) === J(['3 photos non enregistrées : ' + RAISON]) && nb(s3) === '2/2/2' && k3 === 3, '4b les trois refusées : « 3 photos non enregistrées : <raison> », trois échecs à la console (' + J(m) + ' ; ' + nb(s3) + ' ; ' + k3 + ')');
    n0 = await rang(p); await refuser(p, {photos: [1]}); await choisir(p, APPAREIL, [rouge]); m = await messages(p, n0); echecs(N);
    R.ok(J(m) === J(['Photo non enregistrée : ' + RAISON]) && nb(await lire(p, a2)) === '2/2/2', '4c une seule, refusée : « Photo non enregistrée : <raison> » (' + J(m) + ')');
    n0 = await rang(p); await refuser(p, {anomalies: [2]}); await choisir(p, GALERIE, [rouge, bleu]); m = await messages(p, n0); echecs(N); const s4 = await lire(p, a2), g4 = await grille(p, 3);
    R.ok(J(m) === J(['1 photo ajoutée, 1 non enregistrée : ' + RAISON]) && nb(s4) === '3/3/3' && g4, '4d l\'anomalie refusée par la base à la deuxième photo : cette photo ne reste nulle part (' + J(m) + ' ; ' + nb(s4) + ')');
    n0 = await rang(p); await refuser(p, {photos: [1]}); await prendre(p, GALERIE, [rouge, bleu, vert]); await retour(p); await lacher(p, 'image'); m = await messages(p, n0); echecs(N); await refuser(p);
    R.ok(J(m) === J(['2 photos ajoutées à A2, 1 non enregistrée : ' + RAISON]) && nb(await lire(p, a2)) === '5/5/5', '4e échec partiel, anomalie quittée : le message dit laquelle (' + J(m) + ')');
    await accord(p, '4');
  });

  await cas('4f', async () => {
    const a = await anomalie(p, D, 'Anomalie fictive de la base pleine'); await voirAnomalie(p, D, a); await p.evaluate(() => window.__VT.flushSaves()); echecs(N); const n0 = await rang(p), tous = Array.from({length: 40}, (x, i) => i + 1);
    await refuser(p, {photos: tous, anomalies: tous, visites: tous, etudes: tous}); await choisir(p, GALERIE, [rouge, bleu]); const m = await messages(p, n0); await C.pause(p, 1000);
    const vu = await p.evaluate(() => { const t = document.querySelector('#toast'); return t.classList.contains('show') ? t.textContent : ''; }), w = await p.evaluate(() => window.__essai.rang.etudes || 0), k = echecs(N); await refuser(p);
    R.ok(J(m) === J(['2 photos non enregistrées : ' + RAISON]) && vu === m[0] && w === 0 && k === 2 && nb(await lire(p, a)) === '0/0/0', '4f base qui refuse toute écriture : le message des photos reste, l\'étude n\'est pas marquée modifiée (' + J(m) + ' ; affiché : « ' + vu + ' » ; ' + w + ' ; ' + k + ')');
    await accord(p, '4f');
  });

  await cas('6', async () => {
    const a = await anomalie(p, D, 'Anomalie fictive des ajouts croisés'); await voirAnomalie(p, D, a);
    /* appareil photo, puis galerie ; la première de la galerie est rendue avant celle de l'appareil : l'ordre est celui de l'enregistrement */
    await prendre(p, APPAREIL, [rouge]); await prendre(p, GALERIE, [bleu, vert]);
    await p.evaluate(() => { window.__essai.file.reverse(); }); await lacher(p, 'image', true); await attendre(p, 'image', 2); await lacher(p, 'image'); await C.pause(p, 1200);
    const s = await lire(p, a), g = await grille(p, 3), e = await ecran(p), l = await p.evaluate(async ids => { const o = []; for (const i of ids) o.push((await window.__VT.DB.get('photos', i)).w); return o; }, s.base);
    R.ok(nb(s) === '3/3/3' && l[0] === 48 && g && J(e.photos) === J(s.base), '6 deux ajouts croisés : les trois photos, dans l\'ordre d\'enregistrement, et la grille complète (' + nb(s) + ' ; largeurs ' + J(l) + ' ; ' + J(e) + ')');
    await accord(p, '6');
    /* 6b : l'affichage du premier ajout lit la base après celui du second */
    const b = await anomalie(p, D, 'Anomalie fictive de la grille en retard'); await voirAnomalie(p, D, b); await tenir(p, 'get photos');
    await choisir(p, APPAREIL, [rouge]); await attendre(p, 'get photos', 1); await p.evaluate(() => { delete window.__essai.tenus['get photos']; });
    const n0 = await rang(p); await choisir(p, GALERIE, [bleu]); await messages(p, n0); const g1 = await grille(p, 2); await lacher(p, 'get photos'); await C.pause(p, 400); const eb = await ecran(p);
    R.ok(g1 && J(eb.photos) === J((await lire(p, b)).base) && eb.photos.length === 2, '6b l\'affichage du premier ajout, lu en dernier, ne laisse pas la grille en retard (' + J(eb) + ')');
  });

  await cas('6c', async () => {
    const V = await dossierNeuf(p, D, '5'), FA = '#facade-box [data-act="facade-gal"]'; await voirDossier(p, V); const n0 = await rang(p), f = await finis(p);
    /* la seconde, plus légère, finit avant la première */
    await prendre(p, FA, [rouge]); await prendre(p, FA, [bleu]); await p.evaluate(() => { window.__essai.file.reverse(); }); await lacher(p, 'image', true); await traites(p, f + 1); await lacher(p, 'image'); await traites(p, f + 2); const m = await messages(p, n0);
    const s = await p.evaluate(async v => { const T = window.__VT, m = T.S.visites.find(x => x.id === v), b = await T.DB.get('visites', v); return {mem: m.facade && m.facade.pid, base: b.facade && b.facade.pid, photos: (await T.DB.all('photos')).filter(x => x.visiteId === v && x.role === 'facade').map(x => [x.id, x.w])}; }, V.v);
    R.ok(s.photos.length === 1 && s.photos[0][1] === 48 && s.photos[0][0] === s.mem && s.mem === s.base && J(m) === '["Photo de la façade enregistrée"]', '6c deux façades choisies de suite, la première finie en dernier : la seconde reste, seule (' + J(s) + ' ; ' + J(m) + ')');
    await accord(p, '6c');
  });
  await cas('6d', async () => {
    const V = await dossierNeuf(p, D, '6'), FA = '#facade-box [data-act="facade-gal"]'; await voirDossier(p, V); await p.evaluate(() => window.__VT.flushSaves()); const n0 = await rang(p), f = await finis(p); echecs(N);
    await prendre(p, FA, [rouge]); await prendre(p, FA, [bleu]); await refuser(p, {visites: [1]}); await p.evaluate(() => { window.__essai.file.reverse(); }); await lacher(p, 'image', true); await traites(p, f + 1); await lacher(p, 'image'); await traites(p, f + 2); const m = await messages(p, n0); await refuser(p);
    const s = await p.evaluate(async v => { const T = window.__VT, m = T.S.visites.find(x => x.id === v), b = await T.DB.get('visites', v); return {mem: m.facade && m.facade.pid, base: b.facade && b.facade.pid, photos: (await T.DB.all('photos')).filter(x => x.visiteId === v && x.role === 'facade').map(x => [x.id, x.w])}; }, V.v), k = echecs(N);
    R.ok(s.photos.length === 1 && s.photos[0][1] === 64 && s.photos[0][0] === s.mem && s.mem === s.base && k === 1 && J(m) === J(['Photo non enregistrée : ' + RAISON, 'Photo de la façade enregistrée']), '6d deux façades choisies de suite, la seconde refusée par la base : la première, finie ensuite, est posée (' + J(s) + ' ; ' + J(m) + ' ; ' + k + ')');
    await accord(p, '6d');
  });

  await cas('7', async () => {
    const a = await anomalie(p, D, 'Anomalie fictive témoin'); await voirAnomalie(p, D, a);
    await p.click('#nophoto-wrap input'); await C.pause(p, 400); const c0 = await p.evaluate(a => window.__VT.S.anoms.find(x => x.id === a).photoNonRequise, a);
    let n0 = await rang(p); await choisir(p, APPAREIL, [rouge]); let m = await messages(p, n0), g = await grille(p, 1), s = await lire(p, a), e = await ecran(p), c1 = await p.evaluate(a => window.__VT.S.anoms.find(x => x.id === a).photoNonRequise, a);
    R.ok(c0 === true && c1 === false && J(m) === '["Photo ajoutée"]' && g && nb(s) === '1/1/1' && !e.sansPhoto, '7 témoin : « Pas de photo » cochée, puis une photo : « Photo ajoutée », la case s\'en va et ne vaut plus (' + J(m) + ' ; ' + nb(s) + ' ; ' + J(e) + ')');
    n0 = await rang(p); await choisir(p, GALERIE, [rouge, bleu, vert]); m = await messages(p, n0); g = await grille(p, 4); s = await lire(p, a);
    R.ok(J(m) === '["3 photos ajoutées"]' && g && nb(s) === '4/4/4', '7 témoin : « 3 photos ajoutées » (' + J(m) + ' ; ' + nb(s) + ')');
    n0 = await rang(p); await p.click('#ph-grid .ph:nth-child(2)'); await fenetre(p, '.m-foot .danger', CONFIRMER); await fenetre(p, CONFIRMER); m = await messages(p, n0); const s2 = await lire(p, a);
    R.ok(J(m) === '["Photo supprimée"]' && nb(s2) === '3/3/3' && s2.base.indexOf(s.base[1]) < 0 && await grille(p, 3), '7 témoin : photo supprimée depuis sa grille (' + J(m) + ' ; ' + nb(s2) + ')');
    await voirDossier(p, D); await choisir(p, '#facade-box [data-act="facade-gal"]', [rouge]); await p.waitForSelector('#facade-box img'); const f1 = await p.evaluate(v => window.__VT.S.visites.find(x => x.id === v).facade.pid, D.v);
    n0 = await rang(p); await p.click('#facade-box [data-act="facade-rempl"]'); await p.waitForSelector('#modal-root [data-m="ch"]'); await C.pause(p, 550); await choisir(p, '#modal-root [data-v="gal"]', [bleu]); m = await messages(p, n0);
    const f2 = await p.evaluate(async v => { const T = window.__VT, m = T.S.visites.find(x => x.id === v), b = await T.DB.get('visites', v); return {mem: m.facade.pid, base: b.facade.pid, n: (await T.DB.all('photos')).filter(x => x.role === 'facade' && x.visiteId === v).length}; }, D.v);
    R.ok(J(m) === '["Photo de la façade enregistrée"]' && f2.mem === f2.base && f2.mem !== f1 && f2.n === 1, '7 témoin : façade remplacée, une seule photo (' + J(m) + ' ; ' + J(f2) + ')');
    await accord(p, '7');
  });
}

/* ---------- Brouillons, suppressions et changements d'étude : 2, 3, 5 ---------- */
async function etudes(N){
  const p = PAGE = N.p; await crochet(p); await C.etudeEtDossier(p); const D = await ids(p);
  await vers(p, '#/', '[data-act="etude-new"]'); await C.etudeEtDossier(p); const B = await ids(p);
  const rouge = await image(p, 64, 48, '#c33'), bleu = await image(p, 48, 64, '#36c');
  const compte = () => p.evaluate(async e => { const T = window.__VT; return [T.S.anoms.length, (await T.DB.byIndex('anomalies', 'etudeId', e)).length, (await T.DB.keysByIndex('photos', 'etudeId', e)).length].join('/'); }, D.e);
  const rouvrir = async D => { await voirDossier(p, B); await voirDossier(p, D); };

  await cas('2', async () => {
    await voirDossier(p, D); const a = await anomalieNeuve(p, 'EU'), n0 = await rang(p);
    await prendre(p, APPAREIL, [rouge]); await retour(p); const av = await carte(p, a); await lacher(p, 'image'); const m = await messages(p, n0), c = await carte(p, a), s = await lire(p, a);
    R.ok(!!av && nb(s) === '1/1/1' && !!c && c.photos === '1' && /^non validée/.test(c.manque) && J(m) === '["Photo ajoutée à A1"]', '2 anomalie neuve, photo, « Retour » avant la fin : au dossier, en brouillon, avec sa photo (' + J(av) + ' → ' + J(c) + ' ; ' + nb(s) + ' ; ' + J(m) + ')');
    await rouvrir(D); const c2 = await carte(p, a);
    R.ok(!!c2 && c2.photos === '1' && /^non validée/.test(c2.manque), '2 étude rouverte : la même, avec sa photo (' + J(c2) + ')');
    await accord(p, '2');
  });
  await cas('2b', async () => {
    await voirDossier(p, D); const k0 = await compte(), a = await anomalieNeuve(p, 'EP'), n0 = await rang(p);
    await refuser(p, {photos: [1]}); await prendre(p, APPAREIL, [rouge]); await retour(p); const av = await carte(p, a); await lacher(p, 'image'); const m = await messages(p, n0), c = await carte(p, a), k = await compte(), r = await rappels(p); echecs(N);
    R.ok(!!av && c === null && k === k0 && !/A2/.test(r) && J(m) === J(['Photo non enregistrée : ' + RAISON]), '2b photo refusée : le brouillon vide est effacé, à l\'écran et en base (' + J(av) + ' → ' + J(c) + ' ; ' + k0 + ' → ' + k + ' ; ' + J(m) + ')');
    const seule = await dossierNeuf(p, D, '2'); await voirDossier(p, seule); await anomalieNeuve(p, 'EU'); await refuser(p, {photos: [1]}); const n1 = await rang(p); await prendre(p, APPAREIL, [rouge]); await retour(p); await lacher(p, 'image'); await messages(p, n1); echecs(N);
    const t = await p.evaluate(() => ({cartes: document.querySelectorAll('.alist .anom').length, aucune: !!document.querySelector('[data-vf="aucuneAnomalie"]'), compte: document.querySelectorAll('.sec-head .tally').length}));
    R.ok(J(t) === '{"cartes":0,"aucune":true,"compte":0}', '2b seule anomalie du dossier : « Aucune anomalie constatée » revient (' + J(t) + ')');
    await accord(p, '2b');
  });
  await cas('2c', async () => {
    await voirDossier(p, D); const k0 = await compte(), a = await anomalieNeuve(p, 'EP'); await refuser(p, {photos: [1, 2]}); const n0 = await rang(p); await prendre(p, GALERIE, [rouge, bleu]); await voirDossier(p, B); await lacher(p, 'image');
    const m = await messages(p, n0), s = await lire(p, a); echecs(N); await refuser(p); await voirDossier(p, D);
    R.ok(nb(s) === '//0' && await compte() === k0 && J(m) === J(['2 photos non enregistrées : ' + RAISON]), '2c autre étude affichée à la fin, photos refusées : le brouillon vide est effacé de la base (' + nb(s) + ' ; ' + J(m) + ')');
  });
  await cas('2d', async () => {
    await voirDossier(p, D); const k0 = await compte(), a = await anomalieNeuve(p, 'EP'); await refuser(p, {photos: [1]}); const n0 = await rang(p); await prendre(p, GALERIE, [rouge]); await retour(p); await toucherCarte(p, a); await lacher(p, 'image');
    await messages(p, n0); echecs(N); await refuser(p); const s = await lire(p, a), e = await ecran(p); await retour(p);
    R.ok(nb(s) === '0/0/0' && J(e) === VIDE && await compte() === k0, '2d brouillon affiché de nouveau à la fin : gardé, puis effacé quand on le quitte (' + nb(s) + ' ; ' + J(e) + ')');
    await anomalieNeuve(p, 'EP'); await retour(p);
    R.ok(await compte() === k0, '2e témoin : brouillon vide sans photo, effacé quand on le quitte');
    await accord(p, '2c à 2e');
  });
  await cas('2f', async () => {
    await voirDossier(p, D); const k0 = await compte(), a = await anomalieNeuve(p, 'EP'), h = '#/e/' + D.e + '/v/' + D.v; await refuser(p, {photos: [1]}); const n0 = await rang(p); await prendre(p, GALERIE, [rouge]); await voirDossier(p, B);
    /* les anomalies de l'étude D sont lues, brouillon compris, mais pas encore affichées, quand il est effacé de la base */
    await tenir(p, 'byIndex anomalies'); await aller(p, h); await attendre(p, 'byIndex anomalies', 1); await lacher(p, 'image'); await messages(p, n0); echecs(N); await refuser(p); await lacher(p, 'byIndex anomalies');
    await p.waitForFunction(h => window.__VT.S.shownHash === h, h, {timeout: ATT}); await C.pause(p, 300); const k = await compte(), c = await carte(p, a);
    R.ok(k === k0 && c === null, '2f étude relue pendant que le brouillon vide est effacé : il n\'y revient pas (' + k0 + ' → ' + k + ' ; ' + J(c) + ')');
    await accord(p, '2f');
  });
  await cas('2g', async () => {
    /* « Retour » pendant que l'appareil photo s'ouvre : le brouillon vide n'est plus là quand l'image arrive ; puis le dossier, pour la façade */
    await voirDossier(p, D); const k0 = await compte(), V = await dossierNeuf(p, D, '4'); await anomalieNeuve(p, 'EU');
    let [fc] = await Promise.all([p.waitForEvent('filechooser', {timeout: ATT}), p.click(APPAREIL)]); await retour(p); let n0 = await rang(p); await fc.setFiles([rouge]); let m = await messages(p, n0), k = await compte();
    R.ok(k === k0 && J(m) === '["Photo non enregistrée : anomalie supprimée entre-temps"]', '2g brouillon vide quitté avant que l\'image revienne : rien ne s\'écrit, et la photo perdue est dite (' + k0 + ' → ' + k + ' ; ' + J(m) + ')');
    await voirDossier(p, V); [fc] = await Promise.all([p.waitForEvent('filechooser', {timeout: ATT}), p.click('#facade-box [data-act="facade-cam"]')]); await p.click('[data-act="v-del"]'); await fenetre(p, CONFIRMER); await C.pause(p, 500);
    n0 = await rang(p); await fc.setFiles([rouge]); m = await messages(p, n0); k = await compte();
    R.ok(k === k0 && J(m) === '["Photo non enregistrée : dossier supprimé entre-temps"]', '2g façade, dossier supprimé avant que l\'image revienne : de même (' + k0 + ' → ' + k + ' ; ' + J(m) + ')');
    await accord(p, '2g');
  });

  /* 3 : D3 dossier de l'étude D, une anomalie de plus à chaque fois ; rien ne doit revenir, ni à l'écran, ni à la réouverture */
  const suppr = async (nom, dire, avant, apres, attendu) => cas(nom, async () => {
    const V = nom === '3f' ? await dossierNeuf(p, D, '3') : D; await voirDossier(p, V); const k0 = await compte(), a = await anomalie(p, V, 'Anomalie fictive à supprimer'), f = await finis(p); await voirAnomalie(p, V, a);
    const n0 = await rang(p); await avant(a, V); await refuser(p, {photos: [99]}); await apres(a, V); await traites(p, f + 1); const w = await p.evaluate(() => window.__essai.rang.photos || 0); await refuser(p);   /* w : photos écrites depuis (aucune refusée) */
    const s = await lire(p, a), m = (await p.evaluate(n0 => window.__essai.messages.slice(n0), n0)).filter(x => /photo/i.test(x)), k = await compte();
    if (attendu) R.ok(attendu(s, m), nom + ' ' + dire + ' (' + nb(s) + ' ; ' + J(m) + ')');
    else R.ok(nb(s) === '//0' && !m.length && k === k0 && w === 0, nom + ' ' + dire + ' : rien ne revient ni ne s\'écrit, aucun message d\'ajout (' + nb(s) + ' ; ' + k0 + ' → ' + k + ' ; ' + w + ' ; ' + J(m) + ')');
    await voirDossier(p, D); await accord(p, nom);
  });
  const supprimer = async () => { await p.click('[data-act="del-anom"]'); await fenetre(p, CONFIRMER); };
  await suppr('3a', 'anomalie supprimée pendant le traitement', () => prendre(p, GALERIE, [rouge]), async () => { await supprimer(); await auDossier(p); await lacher(p, 'image'); });
  await suppr('3b', 'photo déjà écrite en base quand l\'anomalie est supprimée', async () => { await tenir(p, 'put photos'); await choisir(p, GALERIE, [rouge]); await attendre(p, 'put photos', 1); }, async () => { await supprimer(); await auDossier(p); await lacher(p, 'put photos'); });
  await suppr('3c', 'photo finie pendant que la suppression s\'écrit', async () => { await prendre(p, GALERIE, [rouge]); await tenir(p, '_run anomalies,photos readwrite'); }, async () => { await supprimer(); await attendre(p, '_run anomalies,photos readwrite', 1); await lacher(p, 'image'); await C.pause(p, 700); await lacher(p, '_run anomalies,photos readwrite'); await auDossier(p); });
  const retirer = (a, V) => p.evaluate(([a, v]) => { const T = window.__VT, V = T.S.visites.find(x => x.id === v), o = JSON.parse(JSON.stringify(T.S.anoms.find(x => x.id === a))); window.__retiree = o; T.vcAppliquer(V, {retirer: [a]}); }, [a, V.v]);
  const rendre = V => p.evaluate(v => { const T = window.__VT; T.vcAppliquer(T.S.visites.find(x => x.id === v), {creer: [window.__retiree]}); }, V.v);
  await suppr('3d', 'anomalie retirée par le croquis', () => prendre(p, GALERIE, [rouge]), async (a, V) => { await retirer(a, V); await voirDossier(p, V); await lacher(p, 'image'); });
  await suppr('3e', 'retirée par le croquis, puis revenue sous le même identifiant : elle reçoit la photo', () => prendre(p, GALERIE, [rouge]), async (a, V) => { await retirer(a, V); await C.pause(p, 400); await rendre(V); await voirDossier(p, V); await lacher(p, 'image'); },
    (s, m) => nb(s) === '1/1/1' && m.length === 1 && /^Photo ajoutée à A\d$/.test(m[0]));
  await suppr('3f', 'dossier supprimé', () => prendre(p, GALERIE, [rouge]), async (a, V) => { await voirDossier(p, V); await p.click('[data-act="v-del"]'); await fenetre(p, CONFIRMER); await lacher(p, 'image'); });
  await suppr('3h', 'témoin : suppression refusée par la base, l\'anomalie reste et reçoit la photo', () => prendre(p, GALERIE, [rouge]), async () => { await refuser(p, {'_run anomalies,photos': [1]}); await supprimer(); await C.pause(p, 300); await refuser(p); await lacher(p, 'image'); },
    (s, m) => { echecs(N); return nb(s) === '1/1/1' && J(m) === '["Photo ajoutée"]'; });

  /* 5 : étude D, étude B, étude D pendant le traitement */
  await cas('5', async () => {
    await voirDossier(p, D); const a = await anomalie(p, D, 'Anomalie fictive de l\'étude rouverte'); await voirAnomalie(p, D, a); await prendre(p, GALERIE, [rouge]); await voirDossier(p, B); await voirAnomalie(p, D, a);
    await p.fill('[data-af="localisation"]', 'Lieu fictif écrit pendant le traitement'); await C.pause(p, 500); const n0 = await rang(p); await lacher(p, 'image'); const m = await messages(p, n0), g = await grille(p, 1), s = await lire(p, a);
    R.ok(nb(s) === '1/1/1' && g && J(m) === '["Photo ajoutée"]', '5 étude quittée puis rouverte : la photo est sur l\'anomalie affichée (' + nb(s) + ' ; ' + J(m) + ')');
    await p.fill('[data-af="observation"]', 'Anomalie fictive de l\'étude rouverte, reprise'); await C.pause(p, 500); const s2 = await lire(p, a), b = await p.evaluate(async a => { await window.__VT.flushSaves(); return window.__VT.DB.get('anomalies', a); }, a);
    R.ok(nb(s2) === '1/1/1' && b.localisation === 'Lieu fictif écrit pendant le traitement' && /reprise$/.test(b.observation), '5 la saisie faite entre-temps reste, la suivante garde la photo (' + nb(s2) + ' ; ' + J([b.localisation, b.observation]) + ')');
    await accord(p, '5');
  });
  await cas('5b', async () => {
    const fa = () => p.evaluate(async v => { const T = window.__VT, m = T.S.visites.find(x => x.id === v), b = await T.DB.get('visites', v); return {mem: m && m.facade ? m.facade.pid : null, base: b.facade ? b.facade.pid : null, notes: b.observations || '', obsEU: b.obsEU || '', n: (await T.DB.all('photos')).filter(x => x.role === 'facade').length}; }, D.v);
    await voirDossier(p, D); await prendre(p, '#facade-box [data-act="facade-gal"]', [bleu]); await voirDossier(p, B); await voirDossier(p, D); await p.fill('[data-vf="observations"]', 'Note fictive écrite pendant le traitement'); await C.pause(p, 500);
    const n0 = await rang(p); await lacher(p, 'image'); const m = await messages(p, n0), vu = await p.waitForSelector('#facade-box img', {timeout: 2000}).then(() => true, () => false), f1 = await fa();
    R.ok(!!f1.mem && f1.mem === f1.base && f1.n === 1 && vu && f1.notes === 'Note fictive écrite pendant le traitement' && J(m) === '["Photo de la façade enregistrée"]', '5b façade, étude quittée puis rouverte : la photo est au dossier affiché, la note écrite entre-temps reste (' + J(f1) + ' ; ' + J(m) + ')');
    await p.fill('[data-vf="obsEU"]', 'Observation fictive'); await C.pause(p, 700); const f2 = await fa();
    R.ok(f2.base === f1.base && !!f2.base && f2.obsEU === 'Observation fictive', '5b la saisie suivante garde la façade (' + J(f2) + ')');
    await accord(p, '5b');
  });
  await cas('5c', async () => {
    const dates = () => p.evaluate(async l => { await window.__VT.flushSaves(); const o = []; for (const e of l) o.push((await window.__VT.DB.get('etudes', e)).updatedAt); return o; }, [D.e, B.e]);
    await voirDossier(p, D); const a = await anomalie(p, D, 'Anomalie fictive d\'une autre étude'); await voirAnomalie(p, D, a); await prendre(p, GALERIE, [rouge, bleu]); await voirDossier(p, B); const d0 = await dates(), n0 = await rang(p); await lacher(p, 'image'); const m = await messages(p, n0), d1 = await dates(), s = await lire(p, a);
    const n = await p.evaluate(async ([v, a]) => (await window.__VT.DB.byIndex('anomalies', 'visiteId', v)).sort((x, y) => x.createdAt < y.createdAt ? -1 : 1).findIndex(x => x.id === a) + 1, [D.v, a]);
    R.ok(nb(s) === '/2/2' && d1[0] > d0[0] && d1[1] === d0[1], '5c autre étude affichée à la fin : les photos sont en base, leur étude est marquée modifiée, pas l\'autre (' + nb(s) + ' ; ' + J([d1[0] > d0[0], d1[1] > d0[1]]) + ')');
    const nom = await p.evaluate(e => window.__VT.DB.get('etudes', e).then(x => x.nom), D.e);
    R.ok(J(m) === J(['2 photos ajoutées à A' + n + ' du dossier 1 de l\'étude « ' + nom + ' »']), '5c le message dit l\'anomalie, son dossier et son étude (' + J(m) + ')');
    await voirAnomalie(p, D, a); R.ok(await grille(p, 2), '5c étude rouverte : les deux photos sont à l\'écran'); await accord(p, '5c');
  });
  await cas('5d', async () => {
    await voirDossier(p, D); const a = await anomalie(p, D, 'Anomalie fictive relue pendant l\'ajout'); await voirAnomalie(p, D, a); await prendre(p, GALERIE, [rouge]); await voirDossier(p, B);
    /* les anomalies de l'étude D sont lues, mais pas encore affichées, quand la photo s'écrit */
    await tenir(p, 'byIndex anomalies'); await aller(p, '#/e/' + D.e + '/v/' + D.v + '/a/' + a); await attendre(p, 'byIndex anomalies', 1); const f = await finis(p); await lacher(p, 'image'); await traites(p, f + 1); await lacher(p, 'byIndex anomalies');
    const g = await grille(p, 1), s = await lire(p, a); R.ok(nb(s) === '1/1/1' && g, '5d étude relue juste avant l\'écriture de la photo : elle y est (' + nb(s) + ')'); await accord(p, '5d');
  });
  await cas('5e', async () => {
    await voirDossier(p, D); const a = await anomalie(p, D, 'Anomalie fictive relue après l\'ajout'); await voirAnomalie(p, D, a); await prendre(p, GALERIE, [rouge]); await voirDossier(p, B);
    /* la photo est écrite en base, l'étude D rouverte avant que l'ajout reprenne la main */
    await tenir(p, '_run anomalies readwrite'); await lacher(p, 'image'); const tenu = await attendre(p, '_run anomalies readwrite', 1).then(() => true, () => false); await voirAnomalie(p, D, a); const n0 = await rang(p); await lacher(p, '_run anomalies readwrite'); await messages(p, n0);
    const s = await lire(p, a); R.ok(tenu && nb(s) === '1/1/1' && await grille(p, 1), '5e étude rouverte juste après : la photo y est, une seule fois (' + nb(s) + ')'); await accord(p, '5e');
  });

  await cas('5f', async () => {
    await voirDossier(p, D); const a = await anomalie(p, D, 'Anomalie fictive de deux affichages croisés'), h = '#/e/' + D.e + '/v/' + D.v + '/a/' + a; await voirAnomalie(p, D, a); await prendre(p, GALERIE, [rouge]); await voirDossier(p, B);
    /* deux touchers de suite : deux affichages ont lu l'étude D ; le premier finit, la photo s'écrit, puis le second finit */
    await tenir(p, 'byIndex anomalies'); await aller(p, h); await attendre(p, 'byIndex anomalies', 1); await aller(p, h); await attendre(p, 'byIndex anomalies', 2); await lacher(p, 'byIndex anomalies', true); await C.pause(p, 300);
    const f = await finis(p); await lacher(p, 'image'); await traites(p, f + 1); await lacher(p, 'byIndex anomalies'); const g = await grille(p, 1), s = await lire(p, a);
    await p.fill('[data-af="localisation"]', 'Lieu fictif écrit ensuite'); await C.pause(p, 700); const s2 = await lire(p, a);
    R.ok(nb(s) === '1/1/1' && g && nb(s2) === '1/1/1', '5f étude rouverte par deux touchers de suite, la photo finie entre les deux : elle y est, et y reste après une saisie (' + nb(s) + ' ; ' + nb(s2) + ')');
    await accord(p, '5f');
  });
  await cas('5g', async () => {
    const h = X => '#/e/' + X.e + '/v/' + X.v; await voirDossier(p, B);
    await tenir(p, 'byIndex anomalies'); await aller(p, h(D)); await attendre(p, 'byIndex anomalies', 1); await aller(p, h(B)); await C.pause(p, 400); await lacher(p, 'byIndex anomalies'); await C.pause(p, 600);
    const s = await p.evaluate(() => { const S = window.__VT.S; return [S.shownRoute.eid, S.etude.id, S.visites.map(x => x.etudeId).filter((x, i, l) => l.indexOf(x) === i).join()]; });
    await p.fill('[data-vf="observations"]', 'Note fictive sur la première étude'); await C.pause(p, 700); const note = await p.evaluate(v => window.__VT.DB.get('visites', v).then(x => x.observations || ''), B.v);
    R.ok(s.every(x => x === B.e) && note === 'Note fictive sur la première étude', '5g une autre étude touchée, puis la première aussitôt : l\'étude en mémoire est celle de l\'écran, et la saisie s\'enregistre (' + J(s.map(x => x === B.e ? 'B' : x === D.e ? 'D' : x)) + ' ; « ' + note + ' »)');
    await accord(p, '5g');
  });

  /* 3g, 3k et 3j en dernier : les études B, puis D, disparaissent */
  const supprimerEtude = async (E, confirmer) => { await voirListe(p, E); await p.click('[data-act="etude-menu"]'); await fenetre(p, '[data-v="delete"]', CONFIRMER); const n0 = await rang(p); if (confirmer !== false) await fenetre(p, CONFIRMER); return n0; };
  const tout = E => p.evaluate(async e => { const D = window.__VT.DB; return [(await D.keysByIndex('visites', 'etudeId', e)).length, (await D.keysByIndex('anomalies', 'etudeId', e)).length, (await D.keysByIndex('photos', 'etudeId', e)).length, await D.get('etudes', e) ? 1 : 0].join('/'); }, E.e);
  await cas('3i', async () => {
    await voirDossier(p, D); const a = await anomalie(p, D, 'Anomalie fictive de l\'étude gardée'); await voirAnomalie(p, D, a); await prendre(p, GALERIE, [rouge]);
    await refuser(p, {'delMany photos': [1]}); const n0 = await supprimerEtude(D); await C.pause(p, 300); await refuser(p); await lacher(p, 'image'); const m = await messages(p, n0), s = await lire(p, a); echecs(N);
    R.ok(nb(s) === '1/1/1' && m.length === 1 && /^Photo ajoutée/.test(m[0]), '3i témoin : suppression de l\'étude refusée par la base, l\'anomalie reste et reçoit la photo (' + nb(s) + ' ; ' + J(m) + ')');
    await voirDossier(p, D); await accord(p, '3i');
  });
  await cas('3g', async () => {
    await voirDossier(p, B); const a = await anomalie(p, B, 'Anomalie fictive de l\'étude supprimée'); await voirAnomalie(p, B, a); const f = await finis(p); await prendre(p, APPAREIL, [rouge]); await prendre(p, GALERIE, [bleu]);
    await tenir(p, 'delMany photos'); const n0 = await supprimerEtude(B); await attendre(p, 'delMany photos', 1); await lacher(p, 'image', true); await traites(p, f + 1); await lacher(p, 'delMany photos');
    await p.waitForSelector('[data-act="etude-new"]'); await lacher(p, 'image'); await traites(p, f + 2); const m = await p.evaluate(n0 => window.__essai.messages.slice(n0), n0), k = await tout(B);
    R.ok(k === '0/0/0/0' && m.indexOf('Étude supprimée') >= 0 && !m.some(x => /photo/i.test(x)), '3g étude supprimée, une photo finie pendant l\'effacement, une après : rien ne revient, aucun message d\'ajout (' + k + ' ; ' + J(m) + ')');
    await accord(p, '3g');
  });
  await cas('3k', async () => {
    await C.etudeEtDossier(p); const E = await ids(p), a = await anomalie(p, E, 'Anomalie fictive d\'une étude de plus'); await voirAnomalie(p, E, a); const f = await finis(p);
    /* l'étude est effacée de la base, l'application ne le sait pas encore : une photo y était déjà écrite, une autre finit */
    await tenir(p, 'put photos'); await choisir(p, APPAREIL, [rouge]); await attendre(p, 'put photos', 1); await prendre(p, GALERIE, [bleu]); await tenir(p, 'del etudes'); const n0 = await supprimerEtude(E); await attendre(p, 'del etudes', 1);
    await lacher(p, 'put photos'); await lacher(p, 'image'); await traites(p, f + 2); await lacher(p, 'del etudes'); await p.waitForSelector('[data-act="etude-new"]'); await C.pause(p, 500);
    const m = await p.evaluate(n0 => window.__essai.messages.slice(n0), n0), k = await tout(E);
    R.ok(k === '0/0/0/0' && m.indexOf('Étude supprimée') >= 0 && !m.some(x => /photo/i.test(x)), '3k étude effacée de la base, pas encore de l\'écran : ni elle, ni l\'anomalie, ni les photos ne reviennent, aucun message d\'ajout (' + k + ' ; ' + J(m) + ')');
    await accord(p, '3k');
  });
  await cas('3j', async () => {
    await voirDossier(p, D); const a = await anomalie(p, D, 'Anomalie fictive de l\'étude supprimée aussitôt'); await voirAnomalie(p, D, a); await prendre(p, GALERIE, [rouge]); await supprimerEtude(D, false);
    await p.evaluate(sel => { const t = document.querySelector('#toast'), o = new MutationObserver(() => { if (/photo/i.test(t.textContent)){ o.disconnect(); document.querySelector('#modal-root ' + sel).click(); } }); o.observe(t, {childList: true, characterData: true, subtree: true}); }, CONFIRMER);
    await C.pause(p, 600); await lacher(p, 'image'); await p.waitForSelector('[data-act="etude-new"]'); await C.pause(p, 800); const k = await tout(D);
    R.ok(k === '0/0/0/0', '3j suppression de l\'étude confirmée au moment où la photo finit : l\'étude ne revient pas (' + k + ')');
    await accord(p, '3j');
  });
}

/* ---------- Écran étroit : 1d ---------- */
async function etroit(N){
  const p = PAGE = N.p; await crochet(p); await C.etudeEtDossier(p); const D = await ids(p), rouge = await image(p, 64, 48, '#c33');
  await cas('1d', async () => {
    const a = await anomalie(p, D, 'Anomalie fictive'); await voirAnomalie(p, D, a); let n0 = await rang(p);
    await prendre(p, GALERIE, [rouge]); await valider(p); await lacher(p, 'image'); let m = await messages(p, n0); const c = await carte(p, a), r = await rappels(p);
    R.ok(J(c) === '{"n":"A1","photos":"1","manque":""}' && !/aucune photo/.test(r) && J(m) === '["Photo ajoutée à A1"]', '1d écran étroit, dossier affiché à la fin : la carte et « À compléter » sont à jour (' + J(c) + ' ; « ' + r + ' » ; ' + J(m) + ')');
    const b = await anomalie(p, D, 'Autre anomalie fictive'); await voirAnomalie(p, D, b); n0 = await rang(p); await prendre(p, GALERIE, [rouge]); await voirListe(p, D); const d0 = await drapeau(p, D.v); await lacher(p, 'image'); m = await messages(p, n0); await C.pause(p, 500); const d1 = await drapeau(p, D.v);
    R.ok(d0 === true && d1 === false && J(m) === '["Photo ajoutée à A2 du dossier 1"]', '1d liste de l\'étude affichée à la fin : plus de drapeau « À compléter » (' + d0 + ' → ' + d1 + ' ; ' + J(m) + ')');
    await accord(p, '1d');
  });
  await cas('2h', async () => {
    const V = await dossierNeuf(p, D, '2'), titres = () => p.evaluate(() => [document.querySelector('.bar-title').textContent, document.querySelector('.ed-head h2').textContent]);
    await voirDossier(p, V); await anomalieNeuve(p, 'EU'); await refuser(p, {photos: [1]}); const n0 = await rang(p); await prendre(p, APPAREIL, [rouge]); await retour(p);
    const b = await anomalie(p, V, 'Anomalie fictive qui suit le brouillon'); await voirAnomalie(p, V, b); const t0 = await titres(); await lacher(p, 'image'); await messages(p, n0); echecs(N); await refuser(p); const t1 = await titres();
    R.ok(J(t0) === '["Anomalie A2","Dossier 2, anomalie A2"]' && J(t1) === '["Anomalie A1","Dossier 2, anomalie A1"]', '2h écran étroit, brouillon effacé pendant que l\'anomalie suivante est affichée : son numéro suit (' + J(t0) + ' → ' + J(t1) + ')');
    await accord(p, '2h');
  });
}

(async () => {
  try {
    for (const [nom, fn, vp] of [['écran large', large], ['brouillons, suppressions et études', etudes], ['écran étroit', etroit, {width: 420, height: 860}]]){
      if (PARTIE && PARTIE !== fn.name) continue;
      const N = await C.ouvrir({viewport: vp}); N.p.setDefaultTimeout(ATT);
      try { await fn(N); R.ok(!N.erreurs.length, nom + ' : aucune autre erreur dans la console' + (N.erreurs.length ? ' : ' + N.erreurs.slice(0, 3).join(' | ') : '')); }
      catch (e){ R.ok(false, 'exception du test (' + nom + ') : ' + (e && e.stack || e)); }
      finally { await N.fermer(); }
    }
  } finally { R.fin(); }
})();
