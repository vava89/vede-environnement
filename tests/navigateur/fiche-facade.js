// Photo de la façade sur la fiche Préco (m205 ; souhait 1, Q13 a du 12 déc. 2026 : « Oui, sous l'identification » ; D6 et scénarios « m205 »
// de .claude/conception-facade.md), dans Chromium, sur des données fictives (« Étude fictive », dossier n° 1 « 12 rue Fictive », 99000
// Ville-Exemple, « Nom Fictif », 20 anomalies fictives : 2 EP, 18 EU). Images produites par un canevas de la page, jamais une photo réelle.
// PDF relevé par C.relevePdf (appels de la bibliothèque PDF, images par empreinte).
// 1 photo portrait (« Prendre la photo de la façade »), puis paysage, puis panorama : à la page 1 de la fiche, une image entre les cinq champs
//   de l'identification et le tableau, alias « facade-<pid> », données telles qu'enregistrées ; cadre de 150 pt de haut au plus (largeur de
//   la page au plus), proportions gardées, centrée ; le tableau descend de la hauteur de la photo et de 10 pt ; mêmes textes, dans le même
//   ordre ; la suite du tableau passe en page 2 (en-tête des colonnes, « Eaux usées (suite) »), alors qu'il tient sur la page 1 sans photo.
// 1b aperçu de la fiche : la vignette entre l'identification et le tableau, lue, 150 pt (200 px) de haut au plus, proportions gardées, centrée.
// 1c un seul exemplaire par PDF : le fichier de la fiche a une image de plus qu'avant la photo, pas deux.
// 1d photo et longue première ligne des eaux pluviales (préconisation de 30 lignes ; ou, sans anomalie, observation EP de 30 lignes), qui
//   tient sous l'identification sans photo : avec la photo, la page 1 finit par la photo ; le tableau commence en page 2, à y = 40 (en-tête
//   des colonnes, « Eaux pluviales », la ligne), sans en-tête encadré et vide en bas de la page 1 ; mêmes textes, dans le même ordre.
// 2 sans photo : PDF de la fiche et aperçu identiques au témoin tests/navigateur/temoins/fiche-facade.json, relevé sur la version d'avant
//   (node tests/navigateur/fiche-facade.js --relever --app=<copie de cette version>).
// 3 photo gardée brute (JPEG valide enregistré avec w = h = 0) : posée avec ses vraies proportions ; de même un PNG, posé en PNG.
// 4 photo illisible (octets ni JPEG ni PNG ; JPEG coupé après son en-tête) : PDF et aperçu identiques à ceux sans photo, sans erreur.
// 5 constat (complet et délesté, non signé puis signé) et plan PDF : relevés identiques avec et sans photo (Q8 et Q9 du 12 déc.) ; après le
//   constat signé, dans le même PDF, la photo une seule fois, sur la fiche.
// 6 LISEZMOI.txt, « PHOTO DE LA FAÇADE » : la puce de la fiche Préco, mot pour mot.
// m247 (section m247 de .claude/conception-mineurs.md), dans un profil à part, états posés en mémoire :
// T1 nom, adresse, domicile et mail longs, un à un puis ensemble, un mail plus long que la colonne sans espace : avec et sans photo, sans
//   anomalie, avec 3 et 25 : chaque mot de l'aperçu est au PDF, dans l'ordre, aucun texte n'en recouvre un autre, rien hors de la marge ; la
//   photo et le tableau descendent d'autant, lignes d'une case serrées comme au tableau ; pas d'en-tête de tableau vide en bas de page ; une
//   identification de plus d'une page aussi.
// T2 trois numéros, numéro annoté, avec un mail court, long ou vide : de même, le téléphone à gauche, le mail à droite.
// T3 vingt fiches ordinaires (chaque texte sur une ligne) : PDF et aperçu identiques au témoin (« ordinaires »).
// T6 refus, absence, hors zone avec une date : le libellé de la date sans date, au PDF et à l'aperçu ; visite effectuée : la date.
// m248 (section m248 de .claude/conception-mineurs.md), dans un profil à part ; --seul=m248 ne lance que lui :
// T3 légendes des photos, observations de 40 à 200 signes, puis de 3 000, en quatre écritures, une à douze photos : « , photo n » toujours au
//   bout, sur la ligne et dans la colonne ; l'observation entière quand elle y tient, sinon coupée au plus long par « … ».
// T2 signes que la police n'a pas, dans chaque champ libre de la fiche et dans les légendes : leurs équivalents, aux appels de dessin et dans le
//   texte du vrai PDF (pdftotext, s'il est là) ; un constat signé avant m248, suivi de la fiche : lui comme avant, elle aux règles du jour ;
//   46 puces collées ou tapées en tête de ligne : retirées comme « • », au PDF, dans les légendes et à l'aperçu ; un tiret collé à un chiffre
//   (« -2 cm au siphon ») reste.
// T6 dix fiches à photos, légendes courtes : PDF identique au témoin (« legendes »).
// usage : node tests/navigateur/fiche-facade.js [-v] [--app=<dossier>] [--relever] [--seul=m248]
// Sur 3699e30 (avant m205) : 12/26 ; échouent 1, 1b, 1c, 1d, 3 (JPEG et PNG), la photo après le constat signé et 6 ; passent 2, 4, 5 et
// la console. Première version de m205 : 24/26 (1d). Après m205 : 26/26. Sur la v1.7.8 (avant m247) : 31/46 (T1, T2, T6). Après m247 : 46/46.
// Avant m248 : 2/12 sur ses seuls contrôles (T3, quatre ; T2, six ; y passent T6 et la console). Après m248 : 58/58.
'use strict';
const C = require('./commun.js'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const R = C.rapport('fiche-facade');
const ATT = 8000;
const RELEVER = process.argv.indexOf('--relever') >= 0, SEUL_M248 = process.argv.indexOf('--seul=m248') >= 0;
const TEMOIN = path.join(__dirname, 'temoins', 'fiche-facade.json');
/* signature fictive (image PNG d'un point), comme dans arbitrer.js */
const SIG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
const H = s => 'h:' + crypto.createHash('sha256').update(String(s)).digest('hex').slice(0, 12);
const JS = x => JSON.stringify(x);
const PW = 595.28, MIL = PW / 2, LARG = PW - 56, HMAX = 150, ECART = 10, BAS = 806;
const DATE_T = 'Visite de la propriété réalisée le :', SUITE = ['Anomalies observées', 'Préconisations de travaux', 'Eaux usées (suite)', 'Eaux pluviales (suite)'];

async function cas(nom, fn){ try { await fn(); } catch (e){ R.ok(false, nom + ' : exception du test : ' + String(e && e.message || e).split('\n')[0]); } }

/* image PNG produite par un canevas de la page (fichier du sélecteur) : jamais une photo réelle */
async function image(p, w, h, coul){
  const b64 = await p.evaluate(([w, h, coul]) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    g.fillStyle = coul; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(w / 4, h / 4, w / 2, h / 2); return c.toDataURL('image/png').split(',')[1]; }, [w, h, coul]);
  return {name: 'image-fictive-' + w + 'x' + h + '.png', mimeType: 'image/png', buffer: Buffer.from(b64, 'base64')};
}

/* dossier n° 1 visité le 18 nov. 2026, « Nom Fictif », observation EP ; 20 anomalies (2 EP, 18 EU : sans photo, le tableau tient sur la
   page 1) ; constat neuf, lignes WC et évier (EU_D), gouttières avant (EP_D), méthode visuelle, soussigné « Nom Fictif » */
const preparer = p => p.evaluate(async () => {
  const T = window.__VT, v = T.S.visites[0];
  Object.assign(v, {statut: 'visitee', dateVisite: '2026-11-18', nom: 'Nom Fictif', obsEP: 'Observation fictive des eaux pluviales'});
  for (let n = 1; n <= 20; n++){
    const t = '2026-11-18T10:' + String(n).padStart(2, '0') + ':00.000Z';
    const a = {id: 'anom-fictive-' + n, etudeId: v.etudeId, visiteId: v.id, reseau: n <= 2 ? 'EP' : 'EU', observation: 'Anomalie fictive n° ' + n,
      preconisation: 'Préconisation fictive n° ' + n, localisation: '', photos: [], photoNonRequise: true, brouillon: false, nc: true, createdAt: t, updatedAt: t};
    await T.DB.put('anomalies', a); T.S.anoms.push(a);
  }
  v.constat = T.constatEval(v, []).c;
  const c = v.constat, L = (id, x) => Object.assign(c.rows.find(r => r.id === id), x);
  L('wc', {nb: '1', raccord: 'EU_D', methodes: ['visuel']}); L('evier', {nb: '1', raccord: 'EU_D', methodes: ['visuel']}); L('gout_av', {nb: '2', raccord: 'EP_D', methodes: ['visuel']});
  c.soussigne = 'Nom Fictif';
  await T.DB.put('visites', v); await T.flushSaves();
  return [v.etudeId, v.id];
});

/* photo de la façade posée comme addPhotos la pose (enregistrement « photos » de role 'facade', v.facade), l'ancienne retirée du magasin.
   o : {w, h, type} image d'un canevas ; brute : w = h = 0 enregistrés ; coupe : n premiers octets seulement ; octets : texte fictif illisible */
const poser = (p, o) => p.evaluate(async o => {
  const T = window.__VT, v = T.S.visites[0], type = o.type || 'image/jpeg';
  let data;
  if (o.octets) data = new TextEncoder().encode(o.octets).buffer;
  else {
    const c = document.createElement('canvas'); c.width = o.w; c.height = o.h; const g = c.getContext('2d');
    g.fillStyle = o.coul || '#36c'; g.fillRect(0, 0, o.w, o.h); g.fillStyle = '#fff'; g.fillRect(o.w / 4, o.h / 4, o.w / 2, o.h / 2);
    data = await (await new Promise(r => c.toBlob(r, type, 0.82))).arrayBuffer();
    if (o.coupe) data = data.slice(0, o.coupe);
  }
  const zero = !!(o.brute || o.coupe || o.octets), t = new Date().toISOString();
  const ph = {id: 'photo-fictive-' + Math.random().toString(36).slice(2, 10), anomalieId: null, visiteId: v.id, etudeId: v.etudeId, data, type,
    w: zero ? 0 : o.w, h: zero ? 0 : o.h, createdAt: t, role: 'facade'};
  await T.DB.put('photos', ph);
  const old = v.facade && v.facade.pid; v.facade = {pid: ph.id, createdAt: t}; v.updatedAt = t;
  await T.DB.put('visites', v); if (old && old !== ph.id) await T.DB.del('photos', old); await T.flushSaves();
  return ph.id;
}, o);

/* empreinte (comme celle des images du relevé, C.relevePdf) des octets enregistrés de la photo, en adresse data: JPEG ou PNG */
const empPhoto = (p, pid) => p.evaluate(async pid => {
  const ph = await window.__VT.DB.get('photos', pid), u = new Uint8Array(ph.data), type = u[0] === 0x89 ? 'image/png' : 'image/jpeg';
  const s = await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(new Blob([u], {type})); });
  let a = 0x811c9dc5, b = 0x01000193;
  for (let i = 0; i < s.length; i++){ const k = s.charCodeAt(i); a = Math.imul(a ^ k, 16777619) >>> 0; b = Math.imul(b ^ k, 2246822519) >>> 0; }
  return a.toString(16) + '-' + b.toString(16) + '-' + s.length;
}, pid);

/* v.facade retiré de la mémoire le temps d'un relevé (la photo reste dans le magasin), puis remis */
const sansFacade = p => p.evaluate(() => { const v = window.__VT.S.visites[0]; window.__faGarde = v.facade; delete v.facade; });
const avecFacade = p => p.evaluate(() => { const v = window.__VT.S.visites[0]; if (window.__faGarde) v.facade = window.__faGarde; });
const fiche = p => C.relevePdf(p, {fiche: {photos: false}});

/* aperçu de la fiche (route …/fiche), rendu de nouveau : HTML de l'article, place et taille de la vignette */
async function apercu(p){
  await p.evaluate(() => { const f = document.querySelector('.fiche'); if (f) f.dataset.ancien = '1';
    const T = window.__VT, v = T.S.visites[0], h = '#/e/' + v.etudeId + '/v/' + v.id + '/fiche'; if (location.hash !== h) location.hash = h; else T.render(); });
  await p.waitForFunction(() => { const f = document.querySelector('.fiche'); return !!f && !f.dataset.ancien && [...f.querySelectorAll('img')].every(i => i.complete); }, null, {timeout: ATT});
  return p.evaluate(() => {
    const f = document.querySelector('.fiche'), fd = f.querySelector('.f-facade'), im = fd ? fd.querySelector('img') : null, ff = f.querySelector('.f-fields'), ft = f.querySelector('.f-tab');
    const suit = (a, b) => !!(a && b) && !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    const cf = f.getBoundingClientRect(), cs = getComputedStyle(f), g = cf.left + parseFloat(cs.paddingLeft), d = cf.right - parseFloat(cs.paddingRight), r = im ? im.getBoundingClientRect() : null;
    return {html: f.innerHTML, images: f.querySelectorAll('img').length, photo: !!im, ordre: suit(ff, fd) && suit(fd, ft), lue: !!im && im.naturalWidth > 0,
      nw: im ? im.naturalWidth : 0, nh: im ? im.naturalHeight : 0, w: r ? r.width : 0, h: r ? r.height : 0, larg: d - g, dx: r ? (r.left + r.right) / 2 - (g + d) / 2 : 0,
      sous: r ? r.top - ff.getBoundingClientRect().bottom : 0, dessus: r ? ft.getBoundingClientRect().top - r.bottom : 0};
  });
}
const apercuOk = a => a.photo && a.ordre && a.lue && a.h <= 200.5 && a.w <= a.larg + 0.5 && (Math.abs(a.h - 200) < 0.6 || Math.abs(a.w - a.larg) < 0.6)
  && Math.abs(a.w / a.h - a.nw / a.nh) < 0.02 && Math.abs(a.dx) < 1 && a.sous >= 0 && a.dessus > 0;
const apercuTxt = a => JS({photo: a.photo, ordre: a.ordre, lue: a.lue, nat: a.nw + '×' + a.nh, aff: Math.round(a.w * 10) / 10 + '×' + Math.round(a.h * 10) / 10,
  larg: Math.round(a.larg), dx: Math.round(a.dx * 10) / 10, sous: Math.round(a.sous), dessus: Math.round(a.dessus)});

/* page 1 d'un relevé de la fiche : dernier champ de l'identification, images autres que le logo, premier trait du tableau, son en-tête */
function lire(L){
  const iD = L.findIndex(x => x[0] === 't' && x[4] === DATE_T), iT = L.findIndex(x => x[0] === 'l'), iA = L.findIndex(x => x[0] === 't' && x[4] === SUITE[0]);
  const ph = []; L.forEach((x, i) => { if (x[0] === 'i' && x[8] !== 'logo-vede') ph.push({i, page: x[1], emp: x[2], x: x[4], y: x[5], w: x[6], h: x[7], alias: x[8]}); });
  return {iD, yD: iD >= 0 ? L[iD][3] : null, iT, yT: iT >= 0 ? L[iT][3] : null, yA: iA >= 0 ? L[iA][3] : null, ph, pages: 1 + L.filter(x => x[0] === 'p').length,
    textes: L.filter(x => x[0] === 't' && !(x[1] > 1 && SUITE.indexOf(x[4]) >= 0)).map(x => x[4]),
    page2: L.filter(x => x[0] === 't' && x[1] === 2).slice(0, 3).map(x => x[4]), deborde: L.some(x => x[0] === 't' && x[3] > BAS)};
}
/* photo du relevé L conforme à D6, L0 relevé sans photo, ratio largeur / hauteur de l'image : '' ou les écarts */
function ecartsPhoto(L, L0, pid, ratio, emp){
  const a = lire(L), b = lire(L0), f = a.ph[0], e = [];
  if (a.ph.length !== 1) return 'images de la façade : ' + a.ph.length + ' (attendu : 1)';
  if (f.page !== 1) e.push('page ' + f.page);
  if (f.alias !== 'facade-' + pid) e.push('alias ' + f.alias);
  if (emp && f.emp !== emp) e.push('données changées');
  if (!(a.iD >= 0 && f.i > a.iD && f.i < a.iT)) e.push('ordre des appels');
  if (!(f.y > a.yD && f.y + f.h < a.yT)) e.push('place ' + JS({champ: a.yD, haut: f.y, bas: f.y + f.h, tableau: a.yT}));
  if (!(f.h <= HMAX + 1e-3 && f.w <= LARG + 1e-3 && (Math.abs(f.h - HMAX) < 1e-3 || Math.abs(f.w - LARG) < 1e-3))) e.push('cadre ' + f.w + ' × ' + f.h);
  if (Math.abs(f.w / f.h - ratio) > 2e-3) e.push('proportions ' + (f.w / f.h) + ' au lieu de ' + ratio);
  if (Math.abs(f.x + f.w / 2 - MIL) > 2e-3) e.push('centre ' + (f.x + f.w / 2));
  if (Math.abs(a.yT - b.yT - f.h - ECART) > 2e-3 || Math.abs(a.yA - b.yA - f.h - ECART) > 2e-3) e.push('tableau descendu de ' + (a.yT - b.yT) + ' au lieu de ' + (f.h + ECART));
  if (JS(a.textes) !== JS(b.textes)) e.push('textes changés');
  if (a.deborde) e.push('texte sous le bas de page');
  return e.join(', ');
}
const photoTxt = L => JS(lire(L).ph.map(f => ({page: f.page, x: f.x, y: f.y, w: f.w, h: f.h, alias: f.alias})));
/* images de la façade (alias « facade-… ») d'un relevé quelconque (constat, plan) */
const facades = L => L.filter(x => x[0] === 'i' && /^facade-/.test(String(x[8]))).map(x => ({page: x[1], alias: x[8]}));

/* 1d : anomalies du dossier et observation EP remplacées en mémoire seulement (rien n'est enregistré) le temps des relevés, puis remises */
const remplacer = (p, o) => p.evaluate(o => { const T = window.__VT, v = T.S.visites[0], t = '2026-11-18T11:00:00.000Z';
  window.__anGarde = {anoms: T.S.anoms, obsEP: v.obsEP};
  T.S.anoms = T.S.anoms.filter(a => a.visiteId !== v.id).concat(o.anoms.map((a, i) => Object.assign({id: 'anom-longue-' + i, etudeId: v.etudeId,
    visiteId: v.id, localisation: '', photos: [], photoNonRequise: true, brouillon: false, nc: true, createdAt: t, updatedAt: t}, a)));
  v.obsEP = o.obsEP; }, o);
const remettre = p => p.evaluate(() => { const T = window.__VT, v = T.S.visites[0], g = window.__anGarde;
  if (g){ T.S.anoms = g.anoms; v.obsEP = g.obsEP; delete window.__anGarde; } });
/* pages dont le dernier texte est l'en-tête des colonnes (en-tête encadré, sans rien dessous) */
const enTeteSeul = L => { const der = {}; L.forEach(x => { if (x[0] === 't') der[x[1]] = x[4]; }); return Object.keys(der).filter(k => der[k] === SUITE[1]); };
/* 1d : relevé L de la fiche avec la photo, L0 sans (mêmes anomalies) : '' ou les écarts */
function ecartsSaut(L, L0){
  const a = lire(L), b = lire(L0), f = a.ph[0], e = [], T = X => X.filter(x => x[0] === 't').map(x => x[4]);
  if (b.pages !== 1) e.push('sans photo : ' + b.pages + ' pages (attendu : 1)');
  if (a.ph.length !== 1 || f.page !== 1) return e.concat('photo : ' + photoTxt(L)).join(', ');
  const apres = L.filter((x, i) => i > f.i && x[1] === 1 && /^[tlr]$/.test(x[0]));
  if (apres.length) e.push('page 1, sous la photo : ' + apres.length + ' trait(s) ou texte(s) ' + JS(apres.filter(x => x[0] === 't').map(x => x[4])));
  const d2 = L.filter(x => x[0] === 't' && x[1] === 2).slice(0, 3).map(x => x[4]), l2 = L.find(x => x[0] === 'l' && x[1] === 2);
  if (JS(d2) !== JS([SUITE[0], SUITE[1], 'Eaux pluviales'])) e.push('début de la page 2 : ' + JS(d2));
  if (!l2 || l2[3] !== 40) e.push('haut du tableau en page 2 : ' + (l2 ? l2[3] : 'aucun trait'));
  if (JS(T(L)) !== JS(T(L0))) e.push('textes : ' + T(L).length + ' au lieu de ' + T(L0).length + ' (en-tête répété ?)');
  if (a.pages !== 2) e.push(a.pages + ' pages (attendu : 2)');
  if (a.deborde) e.push('texte sous le bas de page');
  const s = enTeteSeul(L); if (s.length) e.push('page ' + s.join(', ') + ' : finit par l\'en-tête des colonnes, encadré et vide');
  return e.join(', ');
}

/* témoin (2) : PDF de la fiche et aperçu sans photo, en [nombre, empreinte] ; identifiants de l'étude et du dossier remplacés */
async function releveTemoin(p, ids){
  const emp = x => { let s = typeof x === 'string' ? x : JS(x); ids.forEach(id => { if (id) s = s.split(id).join('ID'); }); return [Array.isArray(x) ? x.length : 1, H(s)]; };
  const L = await fiche(p), a = await apercu(p);
  return {T: {fiche: emp(L), apercu: emp(a.html)}, L, a};
}
const controle = T => !!T && ['fiche', 'apercu'].every(k => Array.isArray(T[k]) && T[k].length === 2 && typeof T[k][0] === 'number' && /^h:[0-9a-f]{12}$/.test(T[k][1]));

/* 6 : LISEZMOI.txt de l'application lue (--app compris), section « PHOTO DE LA FAÇADE » : la puce de la fiche, mot pour mot (espaces réduits) */
const PUCE_FICHE = '- La fiche Préco la montre sur sa première page, sous l\'identification, avant le tableau, au PDF comme dans l\'aperçu ; la photo ne '
  + 'figure ni sur les constats ni sur les plans.';
function notice(){
  const n = s => String(s).replace(/\s+/g, ' ');
  let t = ''; try { t = fs.readFileSync(path.join(C.dossierApp(), 'LISEZMOI.txt'), 'utf8'); } catch (e){}
  const i = t.indexOf('PHOTO DE LA FAÇADE'), j = i >= 0 ? t.indexOf('\n\n', i) : -1, sec = i >= 0 ? n(t.slice(i, j > i ? j : undefined)) : '';
  R.ok(sec.indexOf(PUCE_FICHE) >= 0, '6 LISEZMOI.txt, « PHOTO DE LA FAÇADE » : « ' + PUCE_FICHE + ' » (section ' + (i >= 0 ? 'trouvée' : 'absente') + ')');
}

/* ===== m247 : l'identification imprimée en entier (T1, T2), les fiches ordinaires inchangées (T3), la date d'une visite non effectuée (T6) =====
   état de la fiche du dossier n° 1, en mémoire seulement : o.v, champs changés (les autres courts) ; o.n anomalies d'une ligne (une EP pour
   deux EU) ; o.haut : la première, en EP, a une préconisation de o.haut lignes */
const poserFiche = (p, o) => p.evaluate(o => { const T = window.__VT, v = T.S.visites[0];
  Object.assign(v, {adresse: '12 rue Fictive', commune: '99000 Ville-Exemple', nom: 'Nom Fictif', domicile: '12 rue Fictive', domVille: '99000 Ville-Exemple', tel: '06 39 98 00 01',
    mail: 'nom.fictif@exemple.org', contact: null, statut: 'visitee', dateVisite: '2026-11-18', obsEP: '', obsEU: ''}, o.v);
  T.S.anoms = T.S.anoms.filter(a => a.visiteId !== v.id).concat(Array.from({length: o.n || 0}, (x, i) => { const t = '2026-11-18T10:' + String(i).padStart(2, '0') + ':00.000Z';
    return {id: 'anom-fictive-' + (i + 1), etudeId: v.etudeId, visiteId: v.id, reseau: i % 3 ? 'EU' : 'EP', observation: 'Anomalie fictive n° ' + (i + 1), localisation: '', photos: [], photoNonRequise: true,
      preconisation: i || !o.haut ? 'Préconisation fictive n° ' + (i + 1) : Array.from({length: o.haut}, (y, k) => 'Préconisation fictive, ligne ' + (k + 1)).join('\n'), brouillon: false, nc: true, createdAt: t, updatedAt: t}; })); }, o);
/* cellules de l'identification à l'aperçu : colonne de gauche, colonne de droite */
const cellules = p => p.evaluate(() => { const L = [...document.querySelectorAll('.fiche .f-fields tr')]; return [0, 1].map(k => L.map(r => r.cells[k].textContent).join(' ')); });
/* écarts entre l'identification imprimée (relevé L) et l'aperçu (cel) : mots de chaque colonne, dans l'ordre (o.coupe : sans les espaces, un mot
   plus long que la colonne y est coupé), recouvrements, marge ; puis la place de ce qui suit et les en-têtes de tableau restés vides */
async function ecartsIdent(p, L, cel, o){
  const i0 = L.findIndex(x => x[0] === 't' && x[4] === 'Propriétaire :'), i1 = L.findIndex((x, i) => i > i0 && (x[0] === 'l' || x[0] === 'i')), T = L.slice(i0, i1).filter(x => x[0] === 't'), e = [];
  const W = await p.evaluate(T => { const d = window.__VT.newPdf(); return T.map(x => { d.setFont(x[5], x[6]); d.setFontSize(x[7]); return d.getTextWidth(x[4]); }); }, T);
  const N = T.map((x, i) => ({pg: x[1], x: x[2], y: x[3], s: x[4], w: W[i]})), mots = s => String(s).split(/\s+/).filter(Boolean), nu = s => String(s).replace(/\s+/g, '');
  [['gauche', r => r.x < MIL], ['droite', r => r.x >= MIL]].forEach(([nom, f], k) => { const lu = N.filter(f).map(r => r.s).join(' ');
    if (o.coupe ? nu(lu) === nu(cel[k]) : JS(mots(lu)) === JS(mots(cel[k]))) return;
    const m = mots(cel[k]).filter(x => mots(lu).indexOf(x) < 0); e.push('colonne de ' + nom + ' : ' + (m.length ? m.length + ' mot(s) absents (« ' + m.slice(0, 3).join(' ') + ' »…)' : 'texte différent')); });
  let r = 0; N.forEach((a, i) => N.slice(i + 1).forEach(b => { if (a.pg === b.pg && Math.abs(a.y - b.y) < 9 && a.x < b.x + b.w - 0.1 && b.x < a.x + a.w - 0.1 && !r++) e.push('« ' + a.s.slice(0, 40) + ' » et « ' + b.s.slice(0, 30) + ' » se recouvrent'); }));
  const h = N.find(a => a.x < 28 || a.x + a.w > PW - 28 + 0.1 || a.y > BAS || (a.x < MIL && a.x + a.w > MIL - 4)); if (h) e.push('« ' + h.s.slice(0, 40) + ' » hors de sa colonne ou de la page (' + JS([h.x, h.x + h.w, h.y]) + ')');
  /* date (dernière ligne de l'identification), puis photo ou tableau 24 pt plus bas, tableau 10 pt sous la photo, ou en haut de la page suivante */
  const d = T.filter(x => x[4] === DATE_T)[0], f = L.find((x, i) => i >= i1 && x[0] === 'i'), t = L.find((x, i) => i >= i1 && x[0] === 'l'), pres = (a, b) => Math.abs(a - b) < 2e-3;
  if (!d || !t) return e.concat('date ou tableau absent').join(' ; ');
  /* rangées : 11,4 pt entre deux lignes d'une même case, comme au tableau, et 16 pt d'une rangée à la suivante */
  const G = T.filter(x => x[2] < MIL && /^(Propriétaire :|Adresse de la visite|Adresse du domicile :|Téléphone :|Visite de)/.test(x[4]));
  G.slice(1).forEach((b, k) => { const a = G[k], n = Math.max(...[x => x[2] < MIL, x => x[2] >= MIL].map(f => T.filter(x => f(x) && x[1] === a[1] && x[3] >= a[3] && x[3] < b[3]).length));
    if (a[1] === b[1] && !pres(b[3] - a[3], (n - 1) * 11.4 + 16)) e.push('rangée « ' + a[4].slice(0, 20) + ' », ' + n + ' ligne(s) : ' + (b[3] - a[3]).toFixed(1) + ' pt'); });
  if (!!f !== !!o.photo) e.push(f ? 'photo inattendue' : 'photo absente');
  if (f && !(f[1] === d[1] ? pres(f[5], d[3] + 24) : pres(f[5], 40))) e.push('photo à ' + f[5] + ' (date à ' + d[3] + ')');
  if (f && (f[5] + f[7] > BAS || (o.suivante && f[1] !== d[1] + 1))) e.push('photo jusqu\'à ' + (f[5] + f[7]) + ', page ' + f[1] + ' (date page ' + d[1] + ')');
  if (!(t[1] === (f || d)[1] ? pres(t[3], f ? f[5] + f[7] + ECART : d[3] + 24) : pres(t[3], 40))) e.push('tableau à ' + t[3] + ' (' + (f ? 'bas de la photo ' + (f[5] + f[7]) : 'date à ' + d[3]) + ')');
  const ap = L.filter((x, i) => i >= i1 && x[0] === 't'), v = enTeteSeul(L), n = ap.filter(x => /^Anomalie fictive n° \d+$/.test(x[4])).length;
  if (n !== o.n) e.push(n + ' anomalies au tableau au lieu de ' + o.n);
  if (v.length) e.push('page ' + v.join(', ') + ' : en-tête de tableau seul en bas de page'); if (ap.some(x => x[3] > BAS)) e.push('tableau sous le bas de page');
  return e.join(' ; ');
}
const LONGS = {nom: 'SCI Fictive des Grands Exemples, représentée par Monsieur Nom Fictif et par Madame Autre Nom Fictif, cogérants associés',
  adresse: '12 bis rue Fictive prolongée, résidence des Exemples, bâtiment C, escalier 2, troisième étage, porte au fond du couloir',
  domicile: 'Syndic fictif des Exemples, service des copropriétés, 128 avenue Fictive prolongée, bâtiment administratif B, deuxième étage, bureau 214',
  mail: 'nom.fictif.gestion.locative@exemple.org ; autre.nom.fictif@exemple.org ; syndic.des.exemples@exemple.org'};
/* vingt fiches ordinaires (T3) : chaque texte tient sur une ligne (un nom presque aussi large que la colonne, suivi d'une espace) ; téléphones
   que m247 ne change pas ; la treizième a une première anomalie plus haute que le reste de la page (le tableau n'y descend pas) */
const ORDINAIRES = Array.from({length: 20}, (x, k) => { const de = (...L) => L[k % L.length];
  return {n: de(3, 0, 1, 25, 8), haut: k === 12 ? 58 : 0, v: {nom: de('Nom Fictif', 'M. et Mme Fictif', 'SCI des Exemples, représentée par Mme Nom Fictif, seule gérante ', ''), adresse: de('12 rue Fictive', '3 bis allée de l\'Exemple', '145 avenue Fictive, bâtiment B'), domicile: de('12 rue Fictive', '', '7 impasse Fictive'),
    domVille: de('99000 Ville-Exemple', ''), tel: de('06 39 98 00 01', '0639980001', '', '639980001', '06.39.98.00.01', '+33 6 39 98 00 01', '01 99 00 00 01 / 06 39 98 00 01', '0033 6 39 98 00 01', '01 99 00 00 01 poste 12'),
    mail: de('nom.fictif@exemple.org', '', 'nom.fictif@exemple.org ; autre@exemple.org'), contact: k % 7 === 3 ? {nom: 'Nom Corrigé Fictif', tel: '06-39-98-00-02', tel2: '01 99 00 00 02'} : null,
    statut: de('visitee', 'a_visiter', 'visitee', 'absent', 'a_revoir'), dateVisite: de('2026-11-18', '', '2026-12-01', '', '2026-01-31'), obsEP: de('', 'Observation fictive'), obsEU: de('Observation fictive', '', '')}}; });
async function releveOrdinaires(p, ids){
  const out = [], nu = s => ids.reduce((t, id) => t.split(id).join('ID'), s);
  for (const o of ORDINAIRES){ await poserFiche(p, o); const L = await fiche(p), a = await apercu(p); out.push([L.length, H(nu(JS(L))), H(nu(a.html))]); }
  return out;
}
async function fiches247(){
  const A = await C.ouvrir({fuseau: 'Europe/Paris'}), p = A.p; p.setDefaultTimeout(ATT);
  try {
    await C.etudeEtDossier(p); const ids = await preparer(p);
    await cas('T3', async () => {
      let tem = null; try { tem = JSON.parse(fs.readFileSync(TEMOIN, 'utf8')).ordinaires; } catch (e){}
      const lu = await releveOrdinaires(p, ids), dif = lu.map((x, i) => JS(x) === JS(tem && tem[i]) ? 0 : i + 1).filter(Boolean);
      R.ok(!!tem && tem.length === 20 && !dif.length, 'm247 T3 vingt fiches ordinaires : PDF et aperçu identiques à ceux de la v1.7.8 (' + (tem ? dif.length ? 'fiches différentes : ' + dif.join(', ') : lu.reduce((n, x) => n + x[0], 0) + ' appels' : 'témoin absent') + ')');
    });
    const pid = await poser(p, {w: 300, h: 400}); if (!pid) throw new Error('photo non posée');
    /* une identification v (cellules lues une fois à l'aperçu), avec et sans photo, sans anomalie, avec 3 et 25 */
    const essais = async (v, o) => { const e = []; await poserFiche(p, {v}); await apercu(p); const cel = await cellules(p); if (v.tel && cel[0].indexOf('Téléphone : ' + v.tel + ' ') < 0) e.push('aperçu : téléphone incomplet');
      for (const n of o.ns || [0, 3, 25]) for (const photo of [false, true]){
        await poserFiche(p, {v, n, haut: o.haut}); let L; if (!photo) await sansFacade(p); try { L = await fiche(p); } finally { if (!photo) await avecFacade(p); }
        const x = await ecartsIdent(p, L, cel, {photo, n, coupe: o.coupe, suivante: o.suivante}); if (x) e.push((photo ? 'avec photo, ' : 'sans photo, ') + n + ' anomalie(s) : ' + x); }
      return e; };
    const vu = e => e.length ? e.length + ' en défaut ; ' + e[0] : 'aucun écart';
    const DOMV = '99000 Ville-Exemple-sur-Fictive Cedex 12', MOT = 'adresse.fictive.tres.longue.sans.aucun.espace.ni.coupure.possible.pour.la.colonne@service.des.exemples.exemple.org';
    const rep = n => Array.from({length: n}, (x, k) => LONGS.domicile + ' (' + (k + 1) + ')').join(' ; ');
    for (const [nom, v, o] of [['nom long', {nom: LONGS.nom}, {}], ['adresse de la visite longue', {adresse: LONGS.adresse}, {}], ['domicile long', {domicile: LONGS.domicile, domVille: DOMV}, {}], ['trois adresses de mail', {mail: LONGS.mail}, {}],
      ['mail plus long que la colonne, sans espace', {mail: MOT}, {coupe: true}], ['les quatre ensemble', Object.assign({domVille: DOMV}, LONGS), {}],
      ['les quatre ensemble, première ligne du tableau haute', Object.assign({domVille: DOMV}, LONGS), {ns: [3], haut: 38}],
      ['domicile de presque une page (photo à la page suivante)', {domicile: rep(18)}, {ns: [0, 3], suivante: true}], ['domicile de plus d\'une page', {domicile: rep(60)}, {ns: [3]}]])
      await cas('T1 ' + nom, async () => { const e = await essais(v, o);
        R.ok(!e.length, 'm247 T1 ' + nom + ' : chaque mot de l\'aperçu au PDF, sans recouvrement ni dépassement, la suite plus bas d\'autant (' + vu(e) + ')'); });
    for (const [nom, tel] of [['trois numéros', '06 39 98 00 01 / 06 39 98 00 02 / 01 99 00 00 03'], ['numéro annoté', '06 39 98 00 01 (fils de la propriétaire)'],
      ['numéro longuement annoté', '06 39 98 00 01 (gardien de la résidence, après 18 h ; sinon laisser un message à l\'accueil, porte B)']])
      await cas('T2 ' + nom, async () => { const e = [];
        for (const mail of ['nom.fictif@exemple.org', LONGS.mail, '']) (await essais({tel, mail}, {ns: [3]})).forEach(x => e.push('mail « ' + mail.slice(0, 24) + ' », ' + x));
        R.ok(!e.length, 'm247 T2 ' + nom + ', mail court, long ou vide : téléphone à gauche et mail à droite, en entier (' + vu(e) + ')'); });
    /* T6 (E) : texte à droite du libellé de la date, au PDF et à l'aperçu */
    await cas('T6', async () => {
      for (const [statut, date, att] of [['refus', '2026-12-22', ''], ['absent', '2026-12-22', ''], ['hors_zone', '2026-12-22', ''], ['refus', '', ''], ['visitee', '2026-12-22', '22/12/2026'], ['a_revoir', '2026-12-22', '22/12/2026']]){
        await poserFiche(p, {v: {statut, dateVisite: date}, n: 1}); await apercu(p); const cel = await p.evaluate(() => [...[...document.querySelectorAll('.fiche .f-fields tr')].pop().cells].map(c => c.textContent));
        const L = await fiche(p), i = L.findIndex(x => x[0] === 't' && x[4] === DATE_T), s = i >= 0 && L[i + 1][0] === 't' && L[i + 1][3] === L[i][3] ? L[i + 1][4] : '';
        R.ok(i >= 0 && s === att && cel[0] === DATE_T && cel[1] === att, 'm247 T6 visite « ' + statut + ' », date ' + (date || 'vide') + ' : « ' + DATE_T + ' ' + att + ' » (PDF : ' + JS(i < 0 ? null : s) + ' ; aperçu : ' + JS(cel[1]) + ')');
      }
    });
  } finally { R.ok(!A.erreurs.length, 'm247 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 3).join(' | ') : '')); await A.fermer(); }
}

/* ===== m248 : légendes des photos (T3), signes que la police n'a pas (T2), fiches à photos ordinaires (T6) =====
   (section m248 de .claude/conception-mineurs.md) : anomalies en mémoire l, [observation, nombre de photos, autres champs], douze photos
   fictives (image d'un point) dans le magasin « photos » */
const poserPhotos = (p, l, v) => poserFiche(p, {v}).then(() => p.evaluate(async ([l, sig]) => { const T = window.__VT, v = T.S.visites[0], u = Uint8Array.from(atob(sig.split(',')[1]), c => c.charCodeAt(0));
  for (let k = 1; k <= 12; k++) await T.DB.put('photos', {id: 'photo-legende-' + k, anomalieId: 'anom-fictive-1', visiteId: v.id, etudeId: v.etudeId, data: u.buffer, type: 'image/png', w: 1, h: 1, createdAt: '2026-11-18T10:00:00.000Z'});
  T.S.anoms = T.S.anoms.filter(a => a.visiteId !== v.id).concat(l.map((a, i) => { const t = '2026-11-18T10:' + String(i).padStart(2, '0') + ':00.000Z'; return Object.assign({id: 'anom-fictive-' + (i + 1), etudeId: v.etudeId, visiteId: v.id,
    reseau: i % 3 ? 'EU' : 'EP', observation: a[0], preconisation: 'Préconisation fictive', localisation: '', photos: Array.from({length: a[1]}, (x, k) => 'photo-legende-' + (k + 1)), brouillon: false, nc: true, createdAt: t, updatedAt: t}, a[2]); })); }, [l, SIG]));
/* légendes imprimées, sous le titre de la page des photos : appels du relevé L de la fiche */
const legendes = L => { const i = L.findIndex(x => x[0] === 't' && /^N° \S+ : photos$/.test(x[4])); return i < 0 ? [] : L.slice(i + 1).filter(x => x[0] === 't'); };
const PHRASE = 'regard de façade encombré par des racines et tampon descellé sous le gravier de l\'allée côté rue ', ECRITURES = {minuscules: PHRASE, capitales: PHRASE.toUpperCase(), larges: 'MWMW WMWMW ', fines: 'il lit iii lil '};
const texteDe = (g, n) => ECRITURES[g].repeat(Math.ceil(n / ECRITURES[g].length)).slice(0, n).replace(/\s$/, 'e').replace(/^./, c => c.toUpperCase());
/* dix fiches à photos ordinaires (T6) : la légende tient sur sa ligne, observation de 60 signes au plus, une ou plusieurs lignes, avec ou sans puces */
const LEGENDES = Array.from({length: 10}, (x, k) => Array.from({length: 1 + k % 4}, (y, i) => [(k + i) % 5 === 4 ? '- Regard bouché\n- tampon descellé' : (k + i) % 5 === 3 ? 'Évier « raccordé » à l’œuvre – 2 €' : texteDe(k % 2 ? 'fines' : 'minuscules', 5 + (7 * k + 13 * i) % 45), (k + i) % 4]));
async function releveLegendes(p, ids){
  const out = [], nu = s => ids.reduce((t, id) => t.split(id).join('ID'), s);
  for (const l of LEGENDES){ await poserPhotos(p, l); const L = await C.relevePdf(p, {fiche: {photos: true}}); out.push([L.length, H(nu(JS(L)))]); }
  return out;
}
/* champs libres de la fiche (T2) : saisis, puis imprimés */
const SIGNES = {v: {nom: 'Nom Fictif LOUŸS', adresse: '12 rue Fictive ≥ 3', domicile: '14 rue Fictive ≈ 3', domVille: '99000 L\'HAŸ-EXEMPLE', tel: '06 39 98 12 34 ≠ fax', mail: 'nom.\uFB01ctif@exemple.org', obsEP: 'Grille ≤ 5 ㎝ 🚧 côté rue', obsEU: 'Fosse ⅓ pleine'},
  a: [['Pente ≤ 1 % 🚧 côté L\'HAŸ', 2, {localisation: 'cave ↓ 5′', preconisation: '✓ Tuyau ⌀ 100, 3 ‰\n● Reprise ≥ 2 m'}]]};
const SIGNES_ATT = ['Nom Fictif LOUYS', '12 rue Fictive >= 3', '14 rue Fictive environ 3', '99000 L\'HAY-EXEMPLE', '06 39 98 12 34 différent de fax', 'nom.fictif@exemple.org', 'Grille <= 5 cm côté rue', 'Fosse 1/3 pleine',
  'Pente <= 1 % côté L\'HAY', 'cave vers le bas 5\'', 'Tuyau Ø 100, 3 pour mille', 'Reprise >= 2 m', 'A1 (EP) : Pente <= 1 % côté L\'HAY, photo 1', 'A1 (EP) : Pente <= 1 % côté L\'HAY, photo 2'];
async function fiches248(){
  const A = await C.ouvrir({fuseau: 'Europe/Paris'}), p = A.p; p.setDefaultTimeout(ATT);
  try {
    await C.etudeEtDossier(p); const ids = await preparer(p), vu = e => e.length ? ' (' + e.length + ' en défaut ; ' + e[0] + ')' : '';
    await cas('m248 T6', async () => {
      let tem = null; try { tem = JSON.parse(fs.readFileSync(TEMOIN, 'utf8')).legendes; } catch (e){}
      const lu = await releveLegendes(p, ids), dif = lu.map((x, i) => JS(x) === JS(tem && tem[i]) ? 0 : i + 1).filter(Boolean);
      R.ok(!!tem && tem.length === 10 && !dif.length, 'm248 T6 dix fiches à photos, légendes courtes : mêmes appels de dessin qu\'avant ce correctif (' + (tem ? dif.length ? 'fiches différentes : ' + dif.join(', ') : lu.reduce((n, x) => n + x[0], 0) + ' appels' : 'témoin absent') + ')');
    });
    /* T3 (E, D4) : « , photo n » au bout de chaque légende, sur sa ligne et dans sa colonne ; observation entière quand elle y tient, sinon coupée au plus long par « … » */
    const COL = (PW - 56 - 14) / 2;
    for (const g of Object.keys(ECRITURES)) await cas('m248 T3 ' + g, async () => {
      await poserPhotos(p, Array.from({length: 17}, (x, i) => [texteDe(g, 40 + 10 * i), 1 + 5 * i % 12]).concat([[texteDe(g, 3000), 2]]));
      const att = await p.evaluate(() => { const T = window.__VT; return T.anomsOf(T.S.visites[0].id).reduce((l, a, i) => l.concat(a.photos.map((x, k) => ['A' + (i + 1) + ' (' + a.reseau + ') : ', a.observation, ', photo ' + (k + 1)])), []); });
      const L = legendes(await C.relevePdf(p, {fiche: {photos: true}})), e = [];
      const W = await p.evaluate(l => { const d = window.__VT.newPdf(); d.setFont(d.__font, 'normal'); d.setFontSize(8.5); return l.map(t => d.getTextWidth(t)); }, L.map(x => x[4]).concat(att.map(a => a.join(''))));
      if (L.length !== att.length) e.push(L.length + ' légendes au lieu de ' + att.length);
      else L.forEach((x, j) => { const [d, t, f] = att[j], s = x[4], c = s.slice(d.length, s.length - f.length), entier = W[L.length + j] <= COL;
        const x1 = s.indexOf(d) || s.slice(-f.length) !== f ? '« ' + f.slice(2) + ' » absent' : /\n/.test(s) || W[j] > COL + 0.01 ? 'plus large que sa colonne (' + W[j].toFixed(1) + ' pt)' : x[6] !== 'normal' || x[7] !== 8.5 ? 'taille ou style changé'
          : entier ? (c === t ? '' : 'coupée alors qu\'elle tient') : !/[^\s…]…$/.test(c) || t.indexOf(c.slice(0, -1)) !== 0 ? 'ni entière, ni coupée par « … »' : W[j] < COL - 14 ? 'coupée trop tôt (' + W[j].toFixed(1) + ' pt)' : '';
        if (x1) e.push('observation de ' + t.length + ' signes, « ' + s + ' » : ' + x1); });
      R.ok(!e.length && att.length > 90, 'm248 T3 légendes, observations de 40 à 200 signes, puis de 3 000 (' + g + '), une à douze photos : « , photo n » toujours imprimé, sur sa ligne (' + att.length + ' légendes)' + vu(e));
    });
    /* T2, puces : en tête de chaque ligne d'une observation et d'une préconisation, une puce collée ou tapée au clavier est retirée comme « • » (PDF, légendes, aperçu) */
    await cas('m248 T2 puces', async () => {
      const LISTE = [' regard bouché', ' tampon descellé', ' reprendre', ' poser un siphon'], COTES = ['0,30 m sous la rue', '2 cm au siphon', '1,5 % à reprendre', '3 mm au joint'];
      const lire = async (q, t) => { await poserPhotos(p, q.map(c => [c + t[0] + '\n' + c + t[1], 1, {preconisation: c + t[2] + '\n' + c + t[3]}])); const L = await C.relevePdf(p, {fiche: {photos: true}}); await apercu(p);
        return [L.filter(x => x[0] === 't').map(x => x[4]), await p.evaluate(() => [...document.querySelectorAll('.fiche .f-tab td')].map(x => x.innerText))]; };
      const lu = await lire(C.PUCES, LISTE), att = await lire(C.PUCES.map(() => '•'), LISTE), nom = ['PDF et légendes', 'aperçu'];
      lu.forEach((l, k) => { const e = att[k].map((t, i) => t === l[i] ? '' : '« ' + l[i] + ' » au lieu de « ' + t + ' »').filter(Boolean), n = att[k].filter(t => /^Regard bouché/.test(t)).length;
        R.ok(!e.length && l.length === att[k].length && n === C.PUCES.length && !/•/.test(att[k].join('')), 'm248 T2 puces collées ou tapées en tête de ligne (' + C.PUCES.length + ') : ' + nom[k] + ' comme avec « • »' + vu(e)); });
      /* … sauf un tiret collé à un chiffre (cote négative), gardé */
      const TIR = C.PUCES.filter(c => /^[‒―➖\uF02D]$/.test(c)).concat('-', '−'), cotes = await lire(TIR, COTES);
      const e = COTES.concat(COTES).filter((t, i) => { const s = cotes[i >> 2].join('\n').split(t); return s.length <= TIR.length || s.slice(0, -1).some(x => !/[-‒–—―−➖\uF02D]$/.test(x)); });
      R.ok(TIR.length === 6 && !e.length, 'm248 T2 tirets collés à un chiffre en tête de ligne (' + TIR.length + ') : gardés, au PDF, dans les légendes et à l\'aperçu' + vu(e));
    });
    /* T2 (C, D) : signes que la police n'a pas, dans chaque champ libre de la fiche, aux appels de dessin puis dans le texte du vrai PDF ; après un
       constat signé avant ce correctif (sans la marque « textes »), le constat garde ses textes et la fiche suit les règles du jour (D6) */
    await cas('m248 T2', async () => {
      const O = {fiche: {photos: true}}, T = L => L.filter(x => x[0] === 't').map(x => x[4]), manque = (l, t) => l.filter(a => !t.some(s => s.indexOf(a) >= 0));
      await poserPhotos(p, SIGNES.a, SIGNES.v);
      const m = manque(SIGNES_ATT, T(await C.relevePdf(p, O))), V = await C.textePdf(p, O), mV = V === null ? [] : manque(SIGNES_ATT, [V]);
      R.ok(!m.length, 'm248 T2 fiche et légendes : chaque champ libre avec les équivalents (' + SIGNES_ATT.length + ' textes)' + vu(m));
      if (V === null) R.info('pdftotext absent : le texte du vrai PDF n\'est pas relu'); else R.ok(!mV.length, 'm248 T2 fiche et légendes : de même dans le texte du vrai PDF (pdftotext)' + vu(mV));
      await p.evaluate(async sig => { const T = window.__VT, c = T.S.visites[0].constat; c.sigTech = sig; await T.ACTIONS['c-lock'](); await T.flushSaves(); delete c.fige.textes; delete c.fige.suite; }, SIG);
      const S = T(await C.relevePdf(p, {fiche: {constat: true, photos: true}})), i = S.indexOf(DATE_T), k = S.findIndex((s, j) => j < i && s === SIGNES.v.nom), n = manque(SIGNES_ATT, S.slice(S.lastIndexOf('Nom Fictif LOUYS')));
      R.ok(k >= 0 && i > k && !n.length, 'm248 T2 constat signé avant ce correctif, suivi de la fiche : lui comme avant, elle aux règles du jour' + (k < 0 ? ' (constat changé)' : '') + vu(n));
    });
  } finally { R.ok(!A.erreurs.length, 'm248 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 3).join(' | ') : '')); await A.fermer(); }
}

async function relever(){
  const T = [];
  for (let k = 0; k < 2; k++){
    const A = await C.ouvrir({fuseau: 'Europe/Paris'});
    try { await C.etudeEtDossier(A.p); const ids = await preparer(A.p); T.push((await releveTemoin(A.p, ids)).T); T[k].ordinaires = await releveOrdinaires(A.p, ids); T[k].legendes = await releveLegendes(A.p, ids);
      R.ok(!A.erreurs.length, 'relevé ' + (k + 1) + ' : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); }
    finally { await A.fermer(); }
  }
  const ok = controle(T[0]) && JS(T[0]) === JS(T[1]);
  R.ok(ok, 'témoin : deux relevés, dans deux profils neufs, identiques (' + JS(T) + ')');
  if (ok){
    fs.mkdirSync(path.dirname(TEMOIN), {recursive: true});
    fs.writeFileSync(TEMOIN, '{\n' + Object.keys(T[0]).map(n => JS(n) + ': ' + JS(T[0][n])).join(',\n') + '\n}\n');
    R.info('témoin écrit : ' + path.relative(C.RACINE, TEMOIN));
  }
}

async function principal(){
  const A = await C.ouvrir({fuseau: 'Europe/Paris'}), p = A.p;
  p.setDefaultTimeout(ATT);
  try {
    await C.etudeEtDossier(p);
    const ids = await preparer(p);
    const vers = async h => { await p.evaluate(h => { location.hash = h; }, h); };
    const dossier = async () => { await vers('#/e/' + ids[0] + '/v/' + ids[1]); await p.waitForSelector('#facade-box .btnrow', {timeout: ATT}); await C.pause(p, 300); };

    /* 2 : sans photo, identiques au témoin de la version d'avant */
    const t0 = await releveTemoin(p, ids), L0 = t0.L;
    await cas('2', async () => {
      let tem = null; try { tem = JSON.parse(fs.readFileSync(TEMOIN, 'utf8')); } catch (e){}
      if (!R.ok(controle(tem), '2 témoin présent et lisible (' + path.relative(C.RACINE, TEMOIN) + ' ; relevé sur la version d\'avant par --relever --app=<copie>)')) return;
      R.ok(JS(t0.T.fiche) === JS(tem.fiche) && lire(L0).pages === 1 && !lire(L0).ph.length,
        '2 sans photo : PDF de la fiche identique au témoin, une page, aucune image sous l\'identification (' + JS(t0.T.fiche) + ' ; témoin ' + JS(tem.fiche) + ')');
      R.ok(JS(t0.T.apercu) === JS(tem.apercu) && !t0.a.photo, '2 sans photo : aperçu de la fiche identique au témoin, sans vignette (' + JS(t0.T.apercu) + ' ; témoin ' + JS(tem.apercu) + ')');
    });
    const nb = async () => p.evaluate(async () => { const T = window.__VT, b = await T.fichePdfBlob(T.S.visites[0], {photos: false}), s = await b.text();
      return (s.match(/\/Subtype\s*\/Image/g) || []).length; });
    const n0 = await nb();

    /* 5 (début) : constat non signé, complet puis délesté, sans photo ; repris avec la photo plus bas */
    const releves5 = {};
    const constat5 = async (nom, o) => { await C.relevePdf(p, o); const a = await C.relevePdf(p, o), b = await C.relevePdf(p, o);
      if (JS(a) !== JS(b)) throw new Error(nom + ' : deux relevés différents sans photo'); return a; };
    await C.formeConstat(p, 'complet'); releves5.complet = await constat5('complet', {});
    await C.formeConstat(p, 'deleste'); releves5.deleste = await constat5('délesté', {});

    /* 1 : portrait par « Prendre la photo de la façade » (photo compressée par l'application : JPEG 300 × 400) */
    await cas('1', async () => {
      await dossier();
      const [fc] = await Promise.all([p.waitForEvent('filechooser', {timeout: ATT}), p.click('#facade-box [data-act="facade-cam"]')]);
      await fc.setFiles(await image(p, 300, 400, '#36c'));
      await p.waitForFunction(() => { const v = window.__VT.S.visites[0]; return !!v.facade && !!document.querySelector('#facade-box img'); }, null, {timeout: ATT});
      const rec = await p.evaluate(async () => { const v = window.__VT.S.visites[0], ph = await window.__VT.DB.get('photos', v.facade.pid); return {pid: ph.id, w: ph.w, h: ph.h, type: ph.type, role: ph.role}; });
      const L = await fiche(p), e = ecartsPhoto(L, L0, rec.pid, 300 / 400, await empPhoto(p, rec.pid)), a = lire(L);
      R.ok(rec.w === 300 && rec.h === 400 && rec.role === 'facade' && !e, '1 portrait (photo prise, ' + rec.w + ' × ' + rec.h + ', ' + rec.type
        + ') : sous l\'identification, 150 pt de haut, proportions gardées, centrée, alias « facade-<pid> », données telles qu\'enregistrées ; tableau descendu de la photo et de 10 pt ('
        + (e || photoTxt(L)) + ')');
      R.ok(a.pages === 2 && JS(a.page2) === JS(SUITE.slice(0, 3)), '1 portrait : le tableau, qui tenait sur la page 1, continue en page 2 (en-tête des colonnes, « Eaux usées (suite) ») ('
        + a.pages + ' page(s) ; page 2 : ' + JS(a.page2) + ')');
    });
    await cas('1b', async () => {
      const ap = await apercu(p);
      R.ok(apercuOk(ap), '1b aperçu, portrait : vignette entre l\'identification et le tableau, lue, 200 px (150 pt) de haut au plus, proportions gardées, centrée (' + apercuTxt(ap) + ')');
    });
    await cas('1c', async () => {
      const n1 = await nb();
      R.ok(n1 === n0 + 1, '1c fichier de la fiche : une image de plus qu\'avant la photo, un seul exemplaire (' + n0 + ' sans photo, ' + n1 + ' avec)');
    });
    /* 1d : photo portrait (150 pt) et longue première ligne des eaux pluviales, qui tient sous l'identification sans photo, plus sous la photo */
    await cas('1d', async () => {
      await poser(p, {w: 300, h: 400});
      const lignes = (t, n) => Array.from({length: n}, (x, i) => t + ', ligne ' + (i + 1)).join('\n');
      for (const [nom, o] of [['une anomalie EP dont la préconisation fait 30 lignes', {anoms: [{reseau: 'EP', observation: 'Anomalie fictive longue',
        preconisation: lignes('Préconisation fictive', 30)}], obsEP: ''}], ['aucune anomalie, observation EP de 30 lignes', {anoms: [], obsEP: lignes('Observation fictive', 30)}]]){
        let L = [], L0 = [];
        await remplacer(p, o);
        try { L = await fiche(p); await sansFacade(p); L0 = await fiche(p); } finally { await avecFacade(p); await remettre(p); }
        const e = ecartsSaut(L, L0), a = lire(L);
        R.ok(!e, '1d photo et ' + nom + ' : sans photo, une page ; avec, la page 1 finit par la photo et le tableau commence en page 2, à y = 40 '
          + '(en-tête des colonnes, « Eaux pluviales », la ligne), sans en-tête vide en page 1 (' + (e || JS({pages: a.pages, photo: photoTxt(L)})) + ')');
      }
    });

    /* 5 (suite) : constat non signé avec la photo */
    await cas('5', async () => {
      for (const f of ['complet', 'deleste']){
        await C.formeConstat(p, f); const L = await C.relevePdf(p, {}), e = C.premierEcart(L, releves5[f]);
        R.ok(!e && !facades(L).length, '5 constat non signé, ' + (f === 'deleste' ? 'délesté' : 'formulaire complet') + ' : identique avec et sans photo (' + releves5[f].length + ' appels' + (e ? ' ; ' + e : '') + ')');
      }
    });

    /* 1 (suite) : paysage et panorama, posés dans le magasin */
    await cas('1 paysage', async () => {
      const pid = await poser(p, {w: 400, h: 300, coul: '#3a3'}), L = await fiche(p), e = ecartsPhoto(L, L0, pid, 400 / 300, await empPhoto(p, pid));
      R.ok(!e, '1 paysage (400 × 300) : 150 pt de haut, 200 pt de large, centrée ; tableau descendu d\'autant (' + (e || photoTxt(L)) + ')');
    });
    await cas('1 panorama', async () => {
      const pid = await poser(p, {w: 1200, h: 200, coul: '#a3a'}), L = await fiche(p), e = ecartsPhoto(L, L0, pid, 6, await empPhoto(p, pid)), ap = await apercu(p);
      R.ok(!e && Math.abs(lire(L).ph[0].w - LARG) < 1e-3, '1 panorama (1200 × 200) : largeur de la page, moins de 150 pt de haut, proportions gardées (' + (e || photoTxt(L)) + ')');
      R.ok(apercuOk(ap), '1b aperçu, panorama : vignette de la largeur de la fiche, proportions gardées (' + apercuTxt(ap) + ')');
    });

    /* 3 : photo gardée brute (JPEG valide, w = h = 0 enregistrés) */
    await cas('3', async () => {
      const pid = await poser(p, {w: 360, h: 240, brute: true, coul: '#c63'}), rec = await p.evaluate(async pid => { const ph = await window.__VT.DB.get('photos', pid); return [ph.w, ph.h]; }, pid);
      const L = await fiche(p), e = ecartsPhoto(L, L0, pid, 1.5, await empPhoto(p, pid)), ap = await apercu(p);
      R.ok(JS(rec) === '[0,0]' && !e, '3 photo gardée brute (JPEG 360 × 240 enregistré avec w = h = 0) : mesurée, posée en 225 × 150 pt (' + (e || photoTxt(L)) + ')');
      R.ok(apercuOk(ap), '3 aperçu : vignette de la photo brute, proportions gardées (' + apercuTxt(ap) + ')');
    });
    await cas('3 PNG', async () => {
      const pid = await poser(p, {w: 400, h: 200, brute: true, type: 'image/png', coul: '#6c3'}), L = await fiche(p), e = ecartsPhoto(L, L0, pid, 2, await empPhoto(p, pid));
      const f = lire(L).ph[0] || {};
      R.ok(!e && f.alias && L[f.i][3] === 'PNG', '3 PNG gardé brut (400 × 200 enregistré avec w = h = 0) : posé en PNG, 300 × 150 pt ('
        + (e || photoTxt(L) + ', format ' + (f.alias ? L[f.i][3] : '-')) + ')');
    });

    /* 4 : photo illisible : rien de changé, ni au PDF ni à l'aperçu, sans erreur */
    await cas('4', async () => {
      await sansFacade(p); const Ls = await fiche(p), As = await apercu(p); await avecFacade(p);
      for (const [nom, o] of [['octets ni JPEG ni PNG', {octets: 'octets fictifs illisibles, ni JPEG ni PNG'}], ['JPEG coupé après son en-tête', {w: 64, h: 48, coupe: 20}]]){
        const n = A.erreurs.length, pid = await poser(p, o), L = await fiche(p), ap = await apercu(p), e = C.premierEcart(L, Ls);
        R.ok(!e && ap.html === As.html && !ap.photo && A.erreurs.length === n && !!pid,
          '4 photo illisible (' + nom + ') : PDF de la fiche et aperçu identiques à ceux sans photo, sans erreur (' + (e || Ls.length + ' appels')
          + (ap.html === As.html ? '' : ' ; aperçu différent') + (A.erreurs.length > n ? ' ; ' + A.erreurs.slice(n).join(' | ') : '') + ')');
      }
      await poser(p, {w: 300, h: 400});
    });

    /* 5 (fin) : plan PDF, puis constat signé (délesté, puis formulaire complet), avec et sans photo */
    await cas('5 plan', async () => {
      await dossier(); await C.ouvrirCroquis(p);
      await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; ed.synchroniser(); S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); });
      await C.pause(p, 400); await C.fermerCroquis(p);
      await C.relevePdf(p, {plan: true});
      await sansFacade(p); const a = await C.relevePdf(p, {plan: true}); await avecFacade(p); const b = await C.relevePdf(p, {plan: true}), e = C.premierEcart(b, a);
      R.ok(a.length > 20 && !e, '5 plan PDF (état des lieux) : identique avec et sans photo (' + a.length + ' appels' + (e ? ' ; ' + e : '') + ')');
    });
    await cas('5 signé', async () => {
      await C.formeConstat(p, '');
      const signe = await p.evaluate(async sig => { const T = window.__VT, v = T.S.visites[0], c = v.constat; c.sigTech = sig; c.sigProp = sig;
        await T.ACTIONS['c-lock'](); await T.flushSaves(); return !!v.constat.signeLe && !!v.constat.fige; }, SIG);
      if (!R.ok(signe, '5 constat signé (« Valider le constat signé »)')) return;
      for (const mep of [3, 2]){
        await p.evaluate(async mep => { const T = window.__VT, v = T.S.visites[0]; v.constat.fige.mep = mep; await T.DB.put('visites', v); await T.flushSaves(); }, mep);
        await C.relevePdf(p, {});
        await sansFacade(p); const a = await C.relevePdf(p, {}); await avecFacade(p); const b = await C.relevePdf(p, {}), e = C.premierEcart(b, a);
        R.ok(a.length > 20 && !e && !facades(b).length, '5 constat signé, ' + (mep === 3 ? 'délesté' : 'formulaire complet') + ' : identique avec et sans photo (' + a.length + ' appels' + (e ? ' ; ' + e : '') + ')');
      }
      const L = await C.relevePdf(p, {fiche: {constat: true, photos: false}}), f = facades(L), pf = (L.find(x => x[0] === 't' && x[4] === DATE_T) || [])[1];
      R.ok(f.length === 1 && f[0].page > 1 && f[0].page === pf, '5 constat signé suivi de la fiche (même PDF) : la photo une seule fois, sur la page de la fiche (' + JS(f) + ' ; fiche en page ' + pf + ')');
    });
  } finally {
    R.ok(!A.erreurs.length, 'aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 3).join(' | ') : ''));
    await A.fermer();
  }
}

(async () => {
  try { if (RELEVER) await relever(); else if (SEUL_M248) await fiches248(); else { notice(); await principal(); await fiches247(); await fiches248(); } }
  catch (e){ R.ok(false, 'exception du test : ' + (e && e.stack || e)); }
  finally { R.fin(); }
})();
