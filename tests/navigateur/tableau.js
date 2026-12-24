// Tableau des dossiers : lecture (.xlsx, .xls, .ods, .fods, CSV) et mise à jour d'une étude (m246), dans Chromium, sur des données
// fictives (« 12 rue Fictive », « Ville-Exemple », « Nom Fictif », 06 39 98 xx xx, exemple.org). Les fichiers sont fabriqués ici, jamais
// un vrai tableau ; ils passent par le champ de fichier de l'écran « Importer un tableau » ou « Mettre à jour la liste ».
// T1 dates d'un .ods ou d'un .fods (date seule, avec heure, heure seule, été, hiver, 1er janvier, changements d'heure, case commentée) à
//   Paris, en Martinique et à La Réunion : celles que montre le tableur, au dossier et au constat (« Demande du ») ; .xlsx et .xls témoins.
// T2 fichiers texte : premières lignes « TABLEAU… », « ID », « PK », « <… » lues comme un tableau ; séparateur qui donne le plus de
//   colonnes reconnues et découpe le plus de lignes de même ; témoins : en-têtes ou titre qui énumèrent des colonnes, guillemets,
//   retours à la ligne, Windows-1252, UTF-8, UTF-16, « sep=; », HTML, XML 2003, SYLK, DIF.
// T3 cellules fusionnées de haut en bas : chaque dossier couvert reçoit la valeur, sauf le numéro ; titre fusionné et fusion de deux
//   colonnes, en .xlsx, .xls, .ods et .fods.
// T4 second tableau sans des colonnes (gardées, l'aperçu les nomme), avec des colonnes nouvelles (proposées), colonne refusée (« Aucune »
//   gardé), n° de voie ou section qui disparaît, n° de voie qui arrive, dossier absent puis revenu, mêmes colonnes en capitales.
// T5 dossier créé à la main, retrouvé, trois mises à jour : la saisie reste tant que la case est vide ; aussi retrouvé avant m246.
// T6 numéros en double (« 0012 » et « 12 » : le même) : chacun garde son adresse et ses données, l'aperçu compte juste et les nomme.
// T8 numéros refaits (Q64 a) : la liste des dossiers commencés dont l'adresse changerait, rien quand seule l'écriture change.
// T9 ligne des en-têtes déplacée (titre ajouté, retiré, deux lignes), ou réglée à la main la première fois.
// T10 cases en erreur d'une formule : lues vides, l'information déjà au dossier est gardée, l'aperçu nomme les lignes ; « N/A » reste.
// T11 ce que le tableau ne donne pas n'est gardé que pour un dossier resté à la même adresse : numéros refaits ou réutilisés, tableau d'une autre
//   opération, autre commune, case en erreur, une des deux colonnes de l'adresse absente ; l'aperçu et la liste le disent ; témoins à la même adresse.
// T12 colonnes nouvelles, parties, remplacées, datées ou refusées : n° de voie et section à côté d'une adresse ou d'une parcelle qui les porte déjà, en tête
//   ou ailleurs (ni « 12 12 rue Fictive », ni « 12 RUE FICTIVE 12 », ni « AB AB 259 »), ou ne les porte plus (jamais « rue Fictive » seule) ; rang pris pour un
//   n° de voie (« 1 12 rue Fictive »), ôté quand « N° » passe sur « Aucune » ou qu'« Adresse » est mise à sa place ; colonne refusée, absente d'un tableau
//   puis de retour : toujours refusée ; laissée par l'application seulement : reprise si l'adresse n'a plus son numéro ; « Portable » à la place de
//   « Téléphone », jamais « Date d'envoi » à la place de « Date de visite » ; le même tableau envoyé deux fois ne change rien ; une colonne gardée ne
//   remplit pas le constat.
// T13 tableau exporté par l'application (vrais exports, CSV et Excel), redonné à la même étude ou à une neuve, tel quel, trié autrement ou complété au bureau : un dossier par
//   dossier, seul change ce qui a été changé, visite prévue et ville du domicile justes au dossier, sur la fiche et au constat ; vrais dossiers de même numéro ; export d'une version
//   d'avant, étude qui en est née, étude créée à la main ; tableau de commune aux colonnes semblables ; texte d'erreur gardé par une version ancienne, compté pour vide ; ville du
//   domicile écrite une fois avant et après la signature, constat déjà signé inchangé.
//   Deux colonnes au même nom écrit autrement ; CSV, deux dossiers de même numéro dont une seule ligne a été changée ; étude née d'un export, colonne choisie à l'écran.
// Sur c1f3e96 (v1.7.8) : 243/662 ; après : 691/691. T13 seul : 59/225 sur 53c2fb1 (avant lui), 245/245.
// usage : node tests/navigateur/tableau.js [-v] [--app=<dossier>] [--seul=T4,T6]
'use strict';
const C = require('./commun.js'), path = require('path');
const R = C.rapport('tableau');
const ATT = 60000;
const lib = f => require(path.join(C.dossierApp(), 'lib', f));
const XLSX = lib('xlsx.full.min.js'), JSZip = lib('jszip.min.js');
const V = 'Ville-Exemple', E = JSON.stringify;

/* ---- Fichiers fictifs. Une feuille est une liste de lignes ; une case : texte, nombre, null, {d} (date, avec ou sans heure), {h} (heure
   seule), {e} (erreur d'une formule), {v, l, c} (valeur fusionnée sur l lignes et c colonnes), X (case couverte) ; note : commentaire. ---- */
const X = {couverte: true};
const caseDe = c => c && typeof c === 'object' ? c : {v: c};
const xml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
/* tableau d'un .ods, tel que LibreOffice l'écrit (cases couvertes réunies, erreurs marquées par calcext ; sans : la marque manque, erreur écrite en texte, ancien
   format de LibreOffice, ou comme le nombre 0, OpenOffice) */
function tableOds(rows){
  const cas = c => {
    if (c == null || c === '') return '<table:table-cell/>';
    const o = caseDe(c), m = o.d && /^(\d+)-(\d+)-(\d+)(?:T(\d+:\d+))?/.exec(o.d);
    if (o.sans) return `<table:table-cell table:formula="of:=NA()" office:value-type="${o.sans}"${o.sans === 'float' ? ' office:value="0"' : ' office:string-value=""'}><text:p>${o.e}</text:p></table:table-cell>`;
    const t = o.d ? ['date', ` office:date-value="${o.d}"`, `${m[3]}/${m[2]}/${m[1]}${m[4] ? ' ' + m[4] : ''}`] : o.h ? ['time', ` office:time-value="PT${o.h.replace(':', 'H')}M00S"`, o.h]
      : o.e ? ['error', ' office:string-value=""', o.e] : typeof o.v === 'number' ? ['float', ` office:value="${o.v}"`, o.v] : ['string', '', o.v];
    return '<table:table-cell' + (o.l || o.c ? ` table:number-columns-spanned="${o.c || 1}" table:number-rows-spanned="${o.l || 1}"` : '') + (o.e ? ' table:formula="of:=NA()"' : '')
      + ` office:value-type="${o.e ? 'string' : t[0]}"${t[1]} calcext:value-type="${t[0]}">`
      + (o.note ? `<office:annotation office:display="false" draw:style-name="gr1"><dc:date>2026-01-01T00:00:00</dc:date><text:p>${xml(o.note)}</text:p></office:annotation>` : '')
      + `<text:p>${xml(t[2])}</text:p></table:table-cell>`;
  };
  return rows.map(l => '<table:table-row>' + l.map(c => c === X ? '\u0001' : cas(c)).join('').replace(/\u0001+/g, s => '<table:covered-table-cell' + (s.length > 1 ? ` table:number-columns-repeated="${s.length}"` : '') + '/>') + '</table:table-row>').join('');
}
const N = u => 'urn:oasis:names:tc:opendocument:xmlns:' + u + ':1.0', MIME = 'application/vnd.oasis.opendocument.spreadsheet';
const racineOds = (nom, attr, rows) => Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>\n<office:${nom} xmlns:office="${N('office')}" xmlns:table="${N('table')}" xmlns:text="${N('text')}" xmlns:draw="${N('drawing')}" xmlns:dc="http://purl.org/dc/elements/1.1/"`
  + ` xmlns:calcext="urn:org:documentfoundation:names:experimental:calc:xmlns:calcext:1.0" office:version="1.3"${attr}><office:body><office:spreadsheet><table:table table:name="Feuille1">${tableOds(rows)}</table:table></office:spreadsheet></office:body></office:${nom}>`);
const fods = rows => racineOds('document', ` office:mimetype="${MIME}"`, rows);
async function ods(rows){
  const z = new JSZip();
  z.file('mimetype', MIME, {compression: 'STORE'}); z.file('content.xml', racineOds('document-content', '', rows));
  z.file('META-INF/manifest.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<manifest:manifest xmlns:manifest="${N('manifest')}"><manifest:file-entry manifest:full-path="/" manifest:media-type="${MIME}"/><manifest:file-entry manifest:full-path="content.xml" manifest:media-type="text/xml"/></manifest:manifest>`);
  return z.generateAsync({type: 'nodebuffer', compression: 'DEFLATE'});
}
/* classeur Excel (« xlsx » ou « biff8 », l'ancien .xls) */
function classeur(rows, type){
  const ws = {}, fus = []; let nc = 1;
  rows.forEach((l, r) => l.forEach((c, j) => {
    nc = Math.max(nc, j + 1); if (c == null || c === '' || c === X) return;
    const o = caseDe(c), h = /^(\d+):(\d+)$/.exec(o.h || ''), m = o.d && /^(\d+)-(\d+)-(\d+)(?:T(\d+):(\d+):(\d+))?$/.exec(o.d);
    ws[XLSX.utils.encode_cell({r, c: j})] = m ? {t: 'n', v: Date.UTC(m[1], m[2] - 1, m[3], m[4] || 0, m[5] || 0, m[6] || 0) / 864e5 + 25569, z: m[4] ? 'dd/mm/yyyy hh:mm' : 'dd/mm/yyyy'}
      : h ? {t: 'n', v: (h[1] * 60 + +h[2]) / 1440, z: 'hh:mm'} : o.e ? {t: 'e', v: {'#N/A': 42, '#VALUE!': 15, '#REF!': 23}[o.e], w: o.e} : {t: typeof o.v === 'number' ? 'n' : 's', v: o.v};
    if (o.l || o.c) fus.push({s: {r, c: j}, e: {r: r + (o.l || 1) - 1, c: j + (o.c || 1) - 1}});
  }));
  ws['!ref'] = XLSX.utils.encode_range({s: {r: 0, c: 0}, e: {r: rows.length - 1, c: nc - 1}}); if (fus.length) ws['!merges'] = fus;
  const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Feuille1');
  return Buffer.from(XLSX.write(wb, {type: 'array', bookType: type || 'xlsx'}));
}
const csvTxt = (rows, sep, fin) => rows.map(l => l.map(c => { const s = String(c == null ? '' : c); return /["\r\n]/.test(s) || s.indexOf(sep) >= 0 ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(sep)).join(fin || '\r\n') + (fin || '\r\n');
const csv = (rows, sep) => Buffer.from(csvTxt(rows, sep || ';'));

/* ---- Écran ---- */
const plat = s => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
let nf = 0;
const page = (p, h) => p.evaluate(h => { const T = window.__VT; T.S.imp = null; if (location.hash === h) T.render(); else location.hash = h; }, h);
/* Fichier choisi sur l'écran d'import (eid : étude à mettre à jour) : ce que montre l'aperçu ; null si le fichier n'est pas lu. */
async function choisir(p, nom, contenu, eid){
  const f = nom.replace('.', '-' + (++nf) + '.');
  await page(p, eid ? '#/e/' + eid + '/maj' : '#/import');
  await p.waitForFunction(() => !window.__VT.S.imp && document.querySelector('[data-act="pick-excel"].big'));
  await p.evaluate(() => { const t = document.querySelector('#toast'); t.classList.remove('show'); t.textContent = ''; });
  await p.setInputFiles('#in-excel', {name: f, mimeType: 'application/octet-stream', buffer: contenu});
  await p.waitForFunction(f => { const S = window.__VT.S, h = document.querySelector('.page h1'); return (S.imp && S.imp.fileName === f && h && h.textContent === f) || /Lecture du fichier impossible/.test(document.querySelector('#toast').textContent); }, f);
  return apercu(p);
}
const apercu = p => p.evaluate(() => {
  const S = window.__VT.S, i = S.imp; if (!i) return null;
  const plat = e => e.innerText.replace(/\s+/g, ' ').trim(), b = document.querySelector('[data-act="create-etude"], [data-act="apply-update"]');
  return {resume: Array.from(document.querySelectorAll('.summary')).map(plat).join(' || '), liste: Array.from(document.querySelectorAll('.manu-difs li')).map(plat), pret: !b.disabled, map: Object.assign({}, i.map), rangee: i.headerRow, cases: i.rows};
});
/* Réglage d'une liste de l'écran (« Ligne des en-têtes », correspondance d'une colonne) */
async function regler(p, sel, val){ await p.selectOption(sel, String(val)); return apercu(p); }
async function creer(p){
  if (!(await p.isEnabled('[data-act="create-etude"]'))) return null;
  await p.click('[data-act="create-etude"]'); return ouverte(p);
}
async function maj(p){
  if (!(await p.isEnabled('[data-act="apply-update"]'))) return null;
  await p.click('[data-act="apply-update"]'); return ouverte(p);
}
async function ouverte(p){
  await p.waitForFunction(() => { const S = window.__VT.S; return !S.imp && S.etude && /^#\/e\/[^\/]+(\/v\/[^\/]+)?$/.test(location.hash) && S.visites.length && document.querySelector('.vrow'); });
  return p.evaluate(() => window.__VT.S.etude.id);
}
/* Dossiers enregistrés, dans l'ordre de la liste */
const dossiers = (p, eid) => p.evaluate(async e => (await window.__VT.DB.byIndex('visites', 'etudeId', e)).sort((a, b) => a.ordre - b.ordre), eid);
const champs = (L, ...k) => L.map(v => k.map(x => v[x] || '').join(' | '));
/* Import puis création : l'étude et ses dossiers ; ou import puis mise à jour */
async function neuve(p, nom, contenu){ const a = await choisir(p, nom, contenu), id = a && await creer(p); return {a, id, L: id ? await dossiers(p, id) : []}; }
async function remettre(p, id, nom, contenu){ const a = await choisir(p, nom, contenu, id), ok = a && await maj(p); return {a, L: ok ? await dossiers(p, id) : []}; }
/* Travail de terrain posé sur un dossier de l'étude ouverte : visite, anomalie, constat signé, croquis, correction de la fiche contact */
const travail = (p, adresse, quoi) => p.evaluate(async ([adresse, quoi]) => {
  const T = window.__VT, v = T.S.visites.find(x => x.adresse === adresse), t = '2026-11-02T10:00:00.000Z';
  if (quoi.statut) v.statut = quoi.statut;
  if (quoi.visite){ v.statut = 'visitee'; v.dateVisite = '2026-11-02'; v.observations = 'Notes de ' + adresse; }
  if (quoi.anomalie){ const a = {id: 'a-' + v.id, visiteId: v.id, etudeId: v.etudeId, reseau: 'EU', observation: 'Anomalie de ' + adresse, preconisation: '', localisation: '', photos: [], createdAt: t, updatedAt: t}; T.S.anoms.push(a); await T.DB.put('anomalies', a); }
  if (quoi.signe) v.constat = {v: 3, rows: [{id: 'wc', groupe: 'EU', label: 'WC', std: true, nb: '1', raccord: 'EU_BRT', conforme: 'oui', methodes: ['eau']}], methodes: {}, epRecup: {}, precos: {}, boite: {}, conclusion: 'conformes',
    reserves: '', observations: 'Constat de ' + adresse, signeLe: t};
  if (quoi.croquis){ await T.DB.put('plans', Object.assign(window.VCroquis.nouveauDoc({nom: 'Croquis fictif', adresse: adresse}), {visiteId: v.id, etudeId: v.etudeId})); T.S.plansV.add(v.id); }
  if (quoi.contact) v.contact = {tel: '06 39 98 99 99'};
  await T.DB.put('visites', v); await T.flushSaves(); return v.id;
}, [adresse, quoi]);

/* ---- Scénarios : chacun dans son bloc ; un arrêt n'empêche pas les suivants ---- */
const seul = (process.argv.find(a => /^--seul=/.test(a)) || '').slice(7).split(',').filter(Boolean);
async function scenario(nom, f){ if (seul.length && seul.indexOf(nom) < 0) return; try { await f(); } catch (e){ R.ok(false, nom + ' : arrêté : ' + (e && e.message || e).toString().slice(0, 300)); } }
const egal = (a, b, quoi) => R.ok(E(a) === E(b), quoi + (E(a) === E(b) ? '' : ' : lu ' + E(a) + ', attendu ' + E(b)));
const dit = (a, txt, quoi) => R.ok(!!a && a.resume.indexOf(txt) >= 0, quoi + (a && a.resume.indexOf(txt) >= 0 ? ' : « ' + txt + ' »' : ' : « ' + txt + ' » absent de : ' + (a ? a.resume : 'rien')));
const tait = (a, re, quoi) => R.ok(!!a && !re.test(a.resume), quoi + (a && re.test(a.resume) ? ' : ' + a.resume : ''));

const DATES = [['N° de dossier', 'Adresse', 'Commune', 'Date de visite', 'Date de la demande'],
  [1, '12 rue Fictive', V, {d: '2026-11-18'}, {d: '2026-01-05'}], [2, '14 rue Fictive', V, {d: '2026-07-15T09:00:00'}, {d: '2026-07-14'}],
  [3, '16 rue Fictive', V, {h: '09:20'}, {d: '2026-01-01'}], [4, '18 rue Fictive', V, {d: '2027-01-01'}, {d: '2026-12-31'}],
  [5, '20 rue Fictive', V, {d: '2026-03-29T02:30:00'}, {d: '2026-10-25'}], [6, '22 rue Fictive', V, {d: '2026-11-18T14:05:59', note: 'à confirmer'}, {d: '2026-03-29', note: 'demande orale'}]];
const DATES_LUES = ['18/11/2026 | 05/01/2026', '15/07/2026 à 09h00 | 14/07/2026', '09h20 | 01/01/2026', '01/01/2027 | 31/12/2026', '29/03/2026 à 02h30 | 25/10/2026', '18/11/2026 à 14h05 | 29/03/2026'];

(async () => {
  /* T1 : une page par fuseau */
  await scenario('T1', async () => {
    for (const fuseau of ['Europe/Paris', 'America/Martinique', 'Indian/Reunion']){
      const A = await C.ouvrir({fuseau}), p = A.p; p.setDefaultTimeout(ATT);
      try {
        for (const [ext, f] of [['ods', await ods(DATES)], ['fods', fods(DATES)], ['xlsx', classeur(DATES)], ['xls', classeur(DATES, 'biff8')]]){
          const r = await neuve(p, 'dates.' + ext, f);
          egal(champs(r.L, 'rdv', 'demande'), DATES_LUES, 'T1 ' + fuseau + ', .' + ext + ' : dates de visite et de demande du tableur' + (/^x/.test(ext) ? ' (témoin)' : ''));
          if (ext !== 'ods' || !r.L.length) continue;
          await page(p, '#/e/' + r.id + '/v/' + r.L[0].id + '/constat'); await p.waitForSelector('[data-cf="demande"]');
          egal(await p.inputValue('[data-cf="demande"]'), '05/01/2026', 'T1 ' + fuseau + ', .ods : « Demande du » du constat');
        }
        R.ok(!A.erreurs.length, 'T1 ' + fuseau + ' : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 3).join(' | ') : ''));
      } finally { await A.fermer(); }
    }
  });

  const A = await C.ouvrir({fuseau: 'Europe/Paris'}), p = A.p; p.setDefaultTimeout(ATT);
  try {
    /* T2 : fichiers texte */
    await scenario('T2', async () => {
      const H = ['N° de dossier', 'Adresse', 'Commune', 'Propriétaire'], T = [H, ['1', '12 rue Fictive', V, 'Nom Fictif'], ['2', '14 rue de l\'Église', V, 'Éloïse Fictive']];
      const lu = async (quoi, contenu, att, entetes) => { const a = await choisir(p, 'liste.csv', Buffer.isBuffer(contenu) ? contenu : Buffer.from(contenu)); egal(a && a.cases, att, 'T2 ' + quoi + ' : cases'); if (entetes != null) egal(a && [a.rangee, a.pret], [entetes, true], 'T2 ' + quoi + ' : ligne des en-têtes, prêt à créer'); return a; };
      const titre = t => [[t]].concat(T), brut = (t, sep) => t + sep.repeat(3) + '\r\n' + csvTxt(T, sep);
      await lu('« TABLEAU DES CONTRÔLES », en-têtes en 2e ligne', brut('TABLEAU DES CONTRÔLES', ';'), titre('TABLEAU DES CONTRÔLES'), 1);
      await lu('« TABLEAU », ligne vide, en-têtes en 3e ligne', 'TABLEAU\r\n;;;\r\n' + csvTxt(T, ';'), [['TABLEAU'], []].concat(T), 2);
      await lu('« TABLEAU » et virgules', brut('TABLEAU 2026', ','), titre('TABLEAU 2026'), 1);
      await lu('« <Contrôles 2026> »', brut('<Contrôles 2026>', ';'), titre('<Contrôles 2026>'), 1);
      const rep = t => T.map((l, i) => [i ? l[0] : t].concat(i ? l.slice(1) : H.slice(1)));
      await lu('« ID » en premier en-tête', csvTxt(rep('ID'), ';'), rep('ID'), 0);
      await lu('« PK » en premier en-tête, accents', csvTxt([['PK route'].concat(H)].concat(T.slice(1).map(l => ['0+100'].concat(l))), ';'), [['PK route'].concat(H)].concat(T.slice(1).map(l => ['0+100'].concat(l))), 0);
      /* C : les virgules (ou les points-virgules) des adresses sont plus nombreuses que les séparateurs */
      const adr = s => [H].concat([1, 2, 3, 4, 5, 6].map(i => [String(i), i + s + ' rue Fictive' + s + ' bât. A' + s + ' étage 2' + s + ' porte ' + i, V, 'Nom Fictif ' + i]));
      const AV = adr(','), AP = adr(';'), sansGuil = (rows, sep) => rows.map(l => l.join(sep)).join('\n') + '\n';
      const c1 = await lu('points-virgules, virgules plus nombreuses dans les adresses', sansGuil(AV, ';'), AV, 0);
      egal(c1 && ['numero', 'adr1', 'commune', 'nom'].map(k => c1.map[k]), [0, 1, 2, 3], 'T2 points-virgules, virgules plus nombreuses : colonnes reconnues');
      await lu('tabulations, virgules plus nombreuses', sansGuil(AV, '\t'), AV, 0);
      await lu('barres, virgules plus nombreuses', sansGuil(AV, '|'), AV, 0);
      await lu('virgules, points-virgules plus nombreux', sansGuil(AP, ','), AP, 0);
      await lu('points-virgules et virgules, titre avant les en-têtes', 'Contrôles, rue par rue, 2026\n' + sansGuil(AV, ';'), [['Contrôles, rue par rue, 2026']].concat(AV), 1);
      /* la même chose quand l'application ne reconnaît pas la colonne du numéro (à choisir à la main), ou que son en-tête porte une virgule */
      const autre = t => [t.concat(AV[0].slice(t.length))].concat(AV.slice(1)), AI = autre(['Identifiant']), i1 = await lu('points-virgules, virgules plus nombreuses, numéro sous « Identifiant »', sansGuil(AI, ';'), AI);
      egal(i1 && ['numero', 'adr1', 'commune', 'nom'].map(k => i1.map[k]), [-1, 1, 2, 3], 'T2 « Identifiant » : les autres colonnes reconnues');
      const i2 = i1 && await regler(p, '[data-imp="map"][data-k="numero"]', 0), id2 = i2 && i2.pret && await creer(p); egal(id2 && champs(await dossiers(p, id2), 'numero', 'adresse', 'nom').slice(0, 2), AV.slice(1, 3).map(l => [l[0], l[1], l[3]].join(' | ')), 'T2 « Identifiant » choisi à la main : dossiers');
      const AR = [['Rue', 'Point', 'Ville']].concat(AV.slice(1).map(l => [l[1], 'P' + l[0], V])); await lu('le même, adresse en première colonne, numéro sous « Point »', sansGuil(AR, ';'), AR);
      const AC = autre(['Identifiant', 'Adresse, complément']); await lu('le même, une virgule dans l\'en-tête de l\'adresse', sansGuil(AC, ';'), AC);
      const AD = autre(['N° de dossier, référence']); await lu('points-virgules, virgules plus nombreuses, une virgule dans l\'en-tête du numéro', sansGuil(AD, ';'), AD, 0);
      const AN = [['Identifiant', 'Adresse', 'Commune', 'Notes']].concat([1, 2, 3, 4].map(i => [String(i), (10 + 2 * i) + ' rue Fictive', V, i === 1 ? 'chien, portail, code, clé, voisin, étage, porte, cour, cave, puits, jardin, garage' : 'RAS'])); await lu('le même, virgules d\'un seul dossier', sansGuil(AN, ';'), AN);
      const AT = [['N° de dossier', 'Adresse']].concat([1, 2, 3].map(i => [String(i), (10 + 2 * i) + ', rue Fictive, bât. A'])); await lu('points-virgules, le titre a autant de virgules que chaque ligne', 'Contrôles, rue par rue, 2026\n\n' + sansGuil(AT, ';'), [['Contrôles, rue par rue, 2026'], []].concat(AT), 2);
      /* témoins : lus de même avant m246 */
      const G = [H, ['1', '12 rue Fictive; bât. A, "Les Fictifs"', V, 'Nom\nFictif'], ['0012', '14 rue de l\'Église', V, 'Éloïse Fictive']];
      await lu('témoin : guillemets, séparateur et retour à la ligne entre guillemets', csvTxt(G, ';'), G, 0);
      await lu('témoin : virgules', csvTxt(G, ','), G, 0); await lu('témoin : tabulations', csvTxt(T, '\t'), T, 0); await lu('témoin : barres', csvTxt(T, '|'), T, 0);
      await lu('témoin : Windows-1252', Buffer.from(csvTxt(T, ';'), 'latin1'), T, 0); await lu('témoin : UTF-8 avec marque', '\ufeff' + csvTxt(T, ';'), T, 0);
      await lu('témoin : UTF-16', Buffer.from('\ufeff' + csvTxt(T, '\t'), 'utf16le'), T, 0); await lu('témoin : « sep=; »', 'sep=;\r\n' + csvTxt(T, ';'), T, 0);
      await lu('témoin : ligne vide en tête', '\r\n' + csvTxt(T, ';'), [[]].concat(T), 1); await lu('témoin : « ="0012" »', 'Dossier;Adresse\n="0012";12 rue Fictive\n', [['Dossier', 'Adresse'], ['0012', '12 rue Fictive']], 0);
      const EV = [['Dossier', 'Adresse, commune, nom, tel, mail']].concat([1, 2, 3, 4, 5, 6].map(i => [String(i), (10 + 2 * i) + ' rue Fictive'])); await lu('témoin : un seul en-tête énumère, aux virgules, cinq colonnes', sansGuil(EV, ';'), EV, 0);
      const EA = [['Adresse, commune', 'Code', 'Étage']].concat([1, 2, 3].map(i => [(10 + 2 * i) + ' rue Fictive, ' + V, 'A' + i, 'RDC'])); await lu('témoin : « Adresse, commune » et ses valeurs dans une même case, numéro sous « Code »', sansGuil(EA, ';'), EA);
      const EI = [['Identifiant', 'Adresse, commune, nom, tel, mail', 'Étage', 'Notes']].concat(['RAS', 'chien; portail', 'chien; portail; code', 'clé; voisin; cave; cour'].map((n, i) => [String(i), (10 + 2 * i) + ', rue Fictive', 'RDC', n])); await lu('témoin : un en-tête énumère, adresses à virgule, notes entre guillemets, numéro sous « Identifiant »', csvTxt(EI, ';'), EI);
      const ET = t => [['Adresse, commune, propriétaire des branchements'], ['Identifiant', t, 'Étage']].concat([1, 2, 3, 4, 5, 6].map(i => [String(i), (10 + 2 * i) + (t === 'Rue' ? ',' : '') + ' rue Fictive', 'RDC']));
      await lu('témoin : le titre énumère, adresses à virgule', sansGuil(ET('Rue'), ';'), ET('Rue')); await lu('témoin : le titre énumère, un en-tête à virgule', sansGuil(ET('Rue, lieu-dit'), ';'), ET('Rue, lieu-dit'));
      const EL = [['Adresse des branchements'], ['Identifiant', 'Libellé', 'Étage']].concat([1, 2, 3].map(i => [String(i), (10 + 2 * i) + ' rue Fictive', 'RDC'])); await lu('témoin : seul le titre nomme une colonne', sansGuil(EL, ';'), EL);
      const EN = [['Nom, prénom', 'Repère, code', 'Adresse, commune, tél']].concat([1, 2, 3, 4, 5, 6].map(i => ['Nom Fictif', 'R' + i, (10 + 2 * i) + ', rue Fictive'])); await lu('témoin : les en-têtes énumèrent, celui du numéro compris', sansGuil(EN, ';'), EN, 0);
      const xl = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(xl, XLSX.utils.aoa_to_sheet(T), 'Feuille1');
      for (const [nom, type] of [['HTML', 'html'], ['XML 2003', 'xlml'], ['SYLK', 'sylk']]) await lu('témoin : ' + nom, XLSX.write(xl, {type: 'string', bookType: type}), T, 0);
      const TD = [['Dossier', 'Adresse', 'Commune'], ['1', '12 rue Fictive', V], ['2', '14 rue Fictive', V]], xd = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(xd, XLSX.utils.aoa_to_sheet(TD), 'Feuille1');
      await lu('témoin : DIF', XLSX.write(xd, {type: 'string', bookType: 'dif'}), TD, 0);
    });

    /* T3 : cellules fusionnées */
    await scenario('T3', async () => {
      const F = [[{v: 'Contrôles de raccordement', c: 6}, X, X, X, X, X], ['N° de dossier', 'Adresse', 'Commune', 'Propriétaire', 'Téléphone', 'Mail'],
        [1, '12 rue Fictive', {v: V, l: 3}, {v: 'Nom Fictif', l: 2}, '06 39 98 00 01', 'un@exemple.org'], [2, '14 rue Fictive', X, X, '06 39 98 00 02', 'deux@exemple.org'], [3, '16 rue Fictive', X, 'Nom Trois', '06 39 98 00 03', ''],
        [{v: 4, l: 2}, '18 rue Fictive', V, 'Nom Quatre', '06 39 98 00 04', ''], [X, '18 bis rue Fictive', V, 'Nom Cinq', '', ''],
        [6, '20 rue Fictive', 'Autre-Exemple', {v: 'Nom Six', l: 2, c: 2}, X, 'six@exemple.org'], [7, '22 rue Fictive', 'Autre-Exemple', X, X, 'sept@exemple.org']];
      const att = ['1 | 12 rue Fictive | ' + V + ' | Nom Fictif | 06 39 98 00 01 | un@exemple.org', '2 | 14 rue Fictive | ' + V + ' | Nom Fictif | 06 39 98 00 02 | deux@exemple.org', '3 | 16 rue Fictive | ' + V + ' | Nom Trois | 06 39 98 00 03 | ',
        '4 | 18 rue Fictive | ' + V + ' | Nom Quatre | 06 39 98 00 04 | ', '6 | 20 rue Fictive | Autre-Exemple | Nom Six |  | six@exemple.org', '7 | 22 rue Fictive | Autre-Exemple | Nom Six |  | sept@exemple.org'];
      for (const [ext, f] of [['xlsx', classeur(F)], ['xls', classeur(F, 'biff8')], ['ods', await ods(F)], ['fods', fods(F)]]){
        const r = await neuve(p, 'fusions.' + ext, f);
        egal(champs(r.L, 'numero', 'adresse', 'commune', 'nom', 'tel', 'mail'), att, 'T3 .' + ext + ' : chaque dossier couvert reçoit la commune et le propriétaire');
        dit(r.a, '6 dossiers détectés. 1 ligne sans numéro sera ignorée.', 'T3 .' + ext + ' : le numéro fusionné ne se répète pas');
      }
      /* cases couvertes qui gardent leur contenu : une formule, « > » écrit tel quel dans l'attribut (permis en XML), puis un texte ; aucune ligne avalée, aucune colonne décalée */
      let k = 0; const K = fods(F).toString().replace(/<table:covered-table-cell( table:number-columns-repeated="\d+")?\/>/g, (x, n) => ++k === 2 ? '<table:covered-table-cell table:formula="of:=1>0" office:value-type="boolean" office:boolean-value="true"' + n + '/>' : k === 5 ? '<table:covered-table-cell office:value-type="string"><text:p>caché</text:p></table:covered-table-cell>' : x);
      egal([k, champs((await neuve(p, 'couvertes.fods', Buffer.from(K))).L, 'numero', 'adresse', 'commune', 'nom', 'tel', 'mail')], [6, att], 'T3 .fods : cases couvertes qui gardent une formule (« > ») ou un texte');
      const r = await neuve(p, 'fusions.xlsx', classeur(F)); egal(r.L[1] && r.L[1].excel.slice(2, 4), [['Commune', V], ['Propriétaire', 'Nom Fictif']], 'T3 : valeurs du tableau consultables au dossier');
      /* numéro resté sous une fusion (« Reproduire la mise en forme » le garde, caché) : lu comme avant, jamais remplacé */
      const c = await neuve(p, 'cache.xlsx', classeur([F[1], [{v: 4, l: 2}, '18 rue Fictive', V], [5, '20 rue Fictive', V]])); egal(c.L.map(v => [v.numero, v.adresse, v.excel[0][1]]), [['4', '18 rue Fictive', '4'], ['5', '20 rue Fictive', '5']], 'T3 : numéro caché sous une fusion');
    });

    /* T4 : colonnes absentes, nouvelles, refusées */
    const H1 = ['N° de dossier', 'Adresse', 'Commune', 'Propriétaire', 'Téléphone', 'Mail', 'Étage'];
    const T41 = [H1, ['1', '12 rue Fictive', V, 'Nom Fictif', '06 39 98 00 01', 'un@exemple.org', '2e'], ['2', '14 rue Fictive', V, 'Nom Deux', '', '', '']];
    await scenario('T4', async () => {
      let r = await neuve(p, 'un.csv', csv(T41)); const id = r.id;
      r = await remettre(p, id, 'deux.csv', csv([['N° de dossier', 'Adresse'], ['1', '12 rue Fictive'], ['2', '14 bis rue Fictive'], ['3', '16 rue Fictive']]));
      dit(r.a, 'Pas lu dans ce tableau, donc gardé : commune, propriétaire, téléphone, mail, « Étage ».', 'T4 aperçu, colonnes absentes');
      dit(r.a, '1 nouveau dossier, 2 dossiers mis à jour', 'T4 aperçu, comptes');
      egal(champs(r.L, 'numero', 'adresse', 'commune', 'nom', 'tel', 'mail'), ['1 | 12 rue Fictive | ' + V + ' | Nom Fictif | 06 39 98 00 01 | un@exemple.org', '2 | 14 bis rue Fictive |  |  |  | ', '3 | 16 rue Fictive |  |  |  | '], 'T4 colonnes absentes : informations gardées, sauf à une autre adresse');
      egal(r.L[0] && r.L[0].excel.map(x => x.slice(0, 2)), [['N° de dossier', '1'], ['Adresse', '12 rue Fictive'], ['Commune', V], ['Propriétaire', 'Nom Fictif'], ['Téléphone', '06 39 98 00 01'], ['Mail', 'un@exemple.org'], ['Étage', '2e']], 'T4 colonnes absentes : valeurs du tableau gardées au dossier');
      /* troisième tableau : encore gardé, puis une case vide d'une colonne présente efface, et une valeur remplace */
      r = await remettre(p, id, 'trois.csv', csv([['N° de dossier', 'Adresse', 'Tél.', 'Commune'], ['1', '12 rue Fictive', '', V], ['2', '14 bis rue Fictive', '06 39 98 00 22', ''], ['3', '16 rue Fictive', '', 'Autre-Exemple']]));
      dit(r.a, 'Pas lu dans ce tableau, donc gardé : propriétaire, mail, « Étage ».', 'T4 aperçu, troisième tableau');
      egal(champs(r.L, 'numero', 'commune', 'nom', 'tel', 'mail'), ['1 | ' + V + ' | Nom Fictif |  | un@exemple.org', '2 |  |  | 06 39 98 00 22 | ', '3 | Autre-Exemple |  |  | '], 'T4 troisième tableau : une case vide efface, une valeur remplace, le reste est gardé');
      egal(r.L[0] && r.L[0].excel.filter(x => /t[ée]l/i.test(x[0])).map(x => x.slice(0, 2)), [['Tél.', '']], 'T4 colonne renommée : l\'ancien téléphone ne reste pas dans les valeurs du tableau');
      r = await neuve(p, 'un.csv', csv(T41)); r = await remettre(p, r.id, 'capitales.csv', csv([['N° DE DOSSIER', 'ADRESSE', 'COMMUNE', 'PROPRIETAIRE', 'TELEPHONE', 'MAIL', 'ETAGE']].concat(T41.slice(1))));
      tait(r.a, /donc gardé/, 'T4 mêmes colonnes en capitales, sans accents : rien n\'est dit absent'); egal(r.L[0] && r.L[0].excel.length, 7, 'T4 mêmes colonnes en capitales : aucune en double au dossier');
      const CO = (h, x) => csv([['N° de dossier', 'Adresse', h], ['1', '12 rue Fictive', x]]); r = await neuve(p, 'un.csv', CO('Contact', 'Nom Fictif')); r = await remettre(p, r.id, 'capitales.csv', CO('CONTACT', 'Nom Corrigé')); egal(champs(r.L, 'nom'), ['Nom Corrigé'], 'T4 « Contact » pris pour le propriétaire, « CONTACT » ensuite : la même colonne');
      const L5 = [['N° de dossier', 'Adresse', 'Étage', 'Digicode', 'Zone', 'Équipe', 'Priorité'], ['1', '12 rue Fictive', '2e', 'code', 'nord', 'une', 'haute']]; r = await neuve(p, 'un.csv', csv(L5)); r = await remettre(p, r.id, 'deux.csv', csv(L5.map(l => l.slice(0, 2)))); dit(r.a, 'donc gardé : « Étage », « Digicode », « Zone » et 2 autres colonnes.', 'T4 aperçu, cinq colonnes absentes : trois nommées');
      /* rien à garder, rien à dire */
      r = await neuve(p, 'un.csv', csv([H1, ['1', '12 rue Fictive', V, '', '', '', '']])); r = await remettre(p, r.id, 'deux.csv', csv([['N° de dossier', 'Adresse', 'Commune'], ['1', '12 rue Fictive', V]]));
      tait(r.a, /donc gardé/, 'T4 colonnes absentes, vides dans tous les dossiers : l\'aperçu n\'en parle pas');
      /* colonne présente réglée sur « Aucune » pour cette mise à jour : gardée */
      r = await neuve(p, 'un.csv', csv(T41)); const id2 = r.id;
      await choisir(p, 'deux.csv', csv([H1, ['1', '12 rue Fictive', V, 'Nom Fictif', '06 39 98 77 77', '', ''], ['2', '14 rue Fictive', V, 'Nom Deux', '', '', '']]), id2);
      dit(await regler(p, '[data-imp="map"][data-k="tel"]', -1), 'Pas lu dans ce tableau, donc gardé : téléphone.', 'T4 colonne réglée sur « Aucune »'); await maj(p);
      egal(champs(await dossiers(p, id2), 'tel', 'mail'), ['06 39 98 00 01 | ', ' | '], 'T4 colonne réglée sur « Aucune » : téléphone gardé, mail effacé par la case vide');
      /* D7 : colonnes nouvelles proposées d'office ; colonne refusée au premier tableau, toujours refusée */
      const H2 = ['N° de dossier', 'Adresse', 'Commune', 'Contact'];
      await choisir(p, 'un.csv', csv([H2, ['1', '12 rue Fictive', V, 'à rappeler']])); await regler(p, '[data-imp="map"][data-k="nom"]', -1); const id3 = await creer(p);
      let a = await choisir(p, 'deux.csv', csv([H2.concat('Téléphone', 'Mail'), ['1', '12 rue Fictive', V, 'à rappeler', '06 39 98 00 01', 'un@exemple.org']]), id3);
      egal(a && [a.map.nom, a.map.tel, a.map.mail], [-1, 4, 5], 'T4 « Contact » refusé reste sur « Aucune », téléphone et mail nouveaux proposés'); await maj(p);
      egal(champs(await dossiers(p, id3), 'nom', 'tel', 'mail'), [' | 06 39 98 00 01 | un@exemple.org'], 'T4 colonnes nouvelles importées');
      egal((await choisir(p, 'majuscules.csv', csv([['N° DE DOSSIER', 'ADRESSE', 'COMMUNE', 'CONTACT'], ['1', '12 rue Fictive', V, 'à rappeler']]), id3) || {map: {}}).map.nom, -1, 'T4 « CONTACT », même colonne en capitales : toujours sur « Aucune »');
      a = await choisir(p, 'trois.csv', csv([['N° de dossier', 'Adresse', 'Commune', 'CONTACT', 'Propriétaire', 'Téléphone', 'Mail'], ['1', '12 rue Fictive', V, 'à rappeler', 'Nom Fictif', '06 39 98 00 01', 'un@exemple.org']]), id3);
      egal(a && a.map.nom, 4, 'T4 propriétaire nouveau proposé, à côté de la colonne refusée');
      /* une des deux colonnes de l'adresse, ou de la référence cadastrale, disparaît : ni doublée, ni amputée, aux mises à jour suivantes non plus */
      r = await neuve(p, 'un.csv', csv([['N° de dossier', 'N° voie', 'Voie', 'Section', 'Parcelle'], ['1', '12', 'rue Fictive', 'AB', '259'], ['2', '14', 'rue Fictive', 'AB', '260'], ['3', '16', 'rue Fictive', 'AB', '261']]));
      egal(champs(r.L, 'adresse', 'refCad'), ['12 rue Fictive | AB 259', '14 rue Fictive | AB 260', '16 rue Fictive | AB 261'], 'T4 témoin : adresse et référence en deux colonnes'); const id4 = r.id;
      const M = [['N° de dossier', 'Voie', 'Parcelle'], ['1', 'Rue Fictive', '259'], ['2', 'avenue Exemple', '260'], ['3', 'rue Fictive', '300']];
      for (const k of ['deux', 'trois']){ r = await remettre(p, id4, k + '.csv', csv(M)); egal(champs(r.L, 'adresse', 'refCad'), ['12 rue Fictive | AB 259', 'avenue Exemple | 260', '16 rue Fictive | AB 300'], 'T4 n° de voie et section absents, tableau ' + k + ' : l\'adresse et la référence restent entières ; une autre rue ne prend rien de l\'ancienne'); }
      const NV = csv([['N° de dossier', 'N° voie', 'Voie'], ['1', '12', 'rue Fictive']]); r = await neuve(p, 'un.csv', NV); const id6 = r.id, suite = []; for (const k of ['deux', 'trois']){ await choisir(p, k + '.csv', NV, id6); await regler(p, '[data-imp="map"][data-k="adr1"]', -1); await maj(p); suite.push(champs(await dossiers(p, id6), 'adresse')[0]); }
      egal(suite, ['12 rue Fictive', '12 rue Fictive'], 'T4 n° de voie réglé sur « Aucune » deux fois de suite : l\'adresse reste entière');
      const A2 = ['N° de dossier', 'Adresse']; r = await neuve(p, 'un.csv', csv([A2, ['1', '12 rue Fictive']])); r = await remettre(p, r.id, 'deux.csv', csv([['N° de dossier', 'N° voie', 'Adresse'], ['1', '12', 'rue Fictive']]));
      egal(champs(r.L, 'adresse'), ['12 rue Fictive'], 'T4 n° de voie nouveau, à côté de l\'adresse : réunis');
      /* « Occupant », présent au premier tableau et non retenu, ne remplace pas « Propriétaire » disparu */
      const O = ['N° de dossier', 'Adresse', 'Occupant', 'Propriétaire'], o1 = ['1', '12 rue Fictive', 'Locataire Fictif', 'Nom Fictif']; r = await neuve(p, 'un.csv', csv([O, o1])); r = await remettre(p, r.id, 'deux.csv', csv([O.slice(0, 3), o1.slice(0, 3)]));
      egal(champs(r.L, 'nom'), ['Nom Fictif'], 'T4 propriétaire disparu, occupant toujours là : le propriétaire est gardé'); dit(r.a, 'Pas lu dans ce tableau, donc gardé : propriétaire.', 'T4 propriétaire disparu, aperçu');
      /* dossier absent d'un tableau, puis revenu : sa commune vient d'un tableau plus ancien ; gardée, puis effacée par une case vide */
      const B = [A2.concat('Commune'), ['1', '12 rue Fictive', V], ['2', '14 rue Fictive', V]], sans = n => csv(B.slice(0, n).map(l => l.slice(0, 2))); r = await neuve(p, 'un.csv', csv(B)); const id5 = r.id;
      await remettre(p, id5, 'deux.csv', sans(2)); r = await remettre(p, id5, 'trois.csv', sans(3)); egal(champs(r.L, 'numero', 'commune'), ['1 | ' + V, '2 | ' + V], 'T4 dossier absent puis revenu, colonne absente : commune gardée'); dit(r.a, 'Pas lu dans ce tableau, donc gardé : commune.', 'T4 dossier absent puis revenu, aperçu');
      r = await remettre(p, id5, 'quatre.csv', csv([B[0]].concat(B.slice(1).map(l => [l[0], l[1], ''])))); egal(champs(r.L, 'numero', 'commune'), ['1 | ', '2 | '], 'T4 dossier absent puis revenu, case vide : commune effacée');
    });

    /* T11 : ce que le tableau ne donne pas n'est gardé que pour un dossier resté à la même adresse */
    await scenario('T11', async () => {
      const H = ['N° de dossier', 'Adresse', 'Commune', 'Propriétaire', 'Téléphone', 'Mail', 'Références cadastrales', 'Date de la demande', 'Type de propriété', 'Étage'], K = ['numero', 'adresse', 'nom', 'tel', 'mail', 'refCad', 'demande', 'typeProp'];
      const D1 = ['1', '12 rue Fictive', V, 'Nom Fictif', '06 39 98 00 01', 'un@exemple.org', 'AB 259', '05/01/2026', 'Maison', '2e'], D2 = ['2', '14 rue Fictive', V, 'Autre Fictif', '06 39 98 00 02', 'deux@exemple.org', 'AB 260', '06/01/2026', 'Commerce', 'RDC'];
      const un = csv([H, D1, D2]), court = (...l) => csv([H.slice(0, 4)].concat(l.map(x => [x[0], x[1], x[3] || V, x[2]]))), nu = (n, a, q) => n + ' | ' + a + ' | ' + q + ' |  |  |  |  | ', tout = l => l.slice(0, 2).concat(l.slice(3, 9)).join(' | ');
      const NON = 'téléphone, mail, références cadastrales, date de la demande, type de propriété, « Étage »', dem = (n, x) => 'Pour ' + n + ' dont l\'adresse change, ce que ce tableau ne donne pas n\'est pas gardé : ' + x + '.';
      const constat = async (id, v) => { await page(p, '#/e/' + id + '/v/' + v.id + '/constat'); await p.waitForSelector('[data-cf="demande"]'); return p.evaluate(() => ['demande', 'refCad', 'typePropriete'].map(k => document.querySelector('[data-cf="' + k + '"]').value)); };
      /* numéros refaits (une maison insérée en tête), tableau de quatre colonnes : rien d'une adresse dans le dossier d'une autre */
      let r = await neuve(p, 'un.csv', un), id = r.id; await travail(p, '14 rue Fictive', {visite: true});
      r = await remettre(p, id, 'refaits.csv', court(['1', '10 rue Fictive', 'Neuf Fictif'], ['2', '12 rue Fictive', 'Nom Fictif'], ['3', '14 rue Fictive', 'Autre Fictif']));
      egal(champs(r.L, ...K), [nu(1, '10 rue Fictive', 'Neuf Fictif'), nu(2, '12 rue Fictive', 'Nom Fictif'), nu(3, '14 rue Fictive', 'Autre Fictif')], 'T11 numéros refaits : rien de l\'ancienne adresse');
      egal(r.L[0] && r.L[0].excel.map(x => x[0]), H.slice(0, 4), 'T11 numéros refaits : ni dans les valeurs du tableau');
      dit(r.a, dem('2 dossiers', NON), 'T11 numéros refaits, aperçu'); tait(r.a, /donc gardé/, 'T11 numéros refaits : rien n\'est dit gardé');
      egal(r.a && r.a.liste, ['N° 2 : 14 rue Fictive, ' + V + ' (dossier commencé), 12 rue Fictive, ' + V + ' (tableau) ; non gardé : ' + NON], 'T11 numéros refaits : la liste des dossiers commencés le dit aussi');
      if (r.L[0]) egal(await constat(id, r.L[0]), ['', '', ''], 'T11 numéros refaits : constat neuf sans la demande, la référence ni le type d\'une autre maison');
      /* numéro réutilisé, colonnes absentes, et une case en erreur (le tableau donne le téléphone) */
      r = await neuve(p, 'un.csv', un); id = r.id; r = await remettre(p, id, 'reutilise.csv', court(['1', '12 rue Fictive', 'Nom Fictif'], ['2', '40 rue du Modèle', 'Troisième Fictif']));
      egal(champs(r.L, ...K), [tout(D1), nu(2, '40 rue du Modèle', 'Troisième Fictif')], 'T11 numéro réutilisé : l\'autre dossier garde tout, celui-ci rien'); dit(r.a, 'Pas lu dans ce tableau, donc gardé : ' + NON + '.', 'T11 numéro réutilisé, aperçu'); dit(r.a, dem('1 dossier', NON), 'T11 numéro réutilisé, aperçu');
      r = await neuve(p, 'un.csv', un); r = await remettre(p, r.id, 'erreur.csv', csv([H, D1.map((c, j) => j === 4 ? '#N/A' : c), ['2', '40 rue du Modèle', V, 'Troisième Fictif', '#N/A', 'trois@exemple.org', '', '', '', '']]));
      egal(champs(r.L, 'tel', 'mail'), ['06 39 98 00 01 | un@exemple.org', ' | trois@exemple.org'], 'T11 case en erreur : gardée à la même adresse seulement'); egal(r.L[1] && r.L[1].excel[4], ['Téléphone', ''], 'T11 case en erreur : ni dans les valeurs du tableau'); dit(r.a, dem('1 dossier', 'téléphone'), 'T11 case en erreur, aperçu');
      /* tableau d'une autre opération importé par erreur, puis le bon : rien ne reste du mauvais */
      const bon = court(['1', '12 rue Fictive', 'Nom Fictif'], ['2', '14 rue Fictive', 'Autre Fictif']); r = await neuve(p, 'bon.csv', bon); id = r.id; await travail(p, '12 rue Fictive', {visite: true});
      await remettre(p, id, 'mauvais.csv', csv([H, D1.map((c, j) => j === 1 ? '5 avenue Exemple' : j === 2 ? 'Autre-Exemple' : c), D2.map((c, j) => j === 1 ? '7 avenue Exemple' : j === 2 ? 'Autre-Exemple' : c)]));
      r = await remettre(p, id, 'bon.csv', bon); egal(champs(r.L, ...K), [nu(1, '12 rue Fictive', 'Nom Fictif'), nu(2, '14 rue Fictive', 'Autre Fictif')], 'T11 tableau d\'une autre opération, puis le bon : rien ne reste du mauvais');
      /* la même maison : autre écriture, commune ou adresse vide ; seule la commune change : une autre */
      r = await neuve(p, 'un.csv', un); id = r.id; r = await remettre(p, id, 'ecriture.csv', court(['1', '12  RUE FICTIVE', 'Nom Fictif', '99000 VILLE-EXEMPLE'], ['2', '14 rue Fictive', 'Autre Fictif', ' ']));
      egal(champs(r.L, 'tel', 'mail', 'refCad'), ['06 39 98 00 01 | un@exemple.org | AB 259', '06 39 98 00 02 | deux@exemple.org | AB 260'], 'T11 témoin : même adresse, écrite autrement, tout est gardé'); tait(r.a, /d'adresse|l'adresse change/, 'T11 témoin : même adresse, rien à dire');
      r = await remettre(p, id, 'commune.csv', court(['1', '12 rue Fictive', 'Nom Fictif', 'Autre-Exemple'], ['2', '', 'Autre Fictif'])); egal(champs(r.L, 'adresse', 'commune', 'tel'), ['12 rue Fictive | Autre-Exemple | ', ' | ' + V + ' | 06 39 98 00 02'], 'T11 même rue dans une autre commune : rien n\'est gardé ; adresse vide : comme avant');
      /* l'aperçu ne compte que les dossiers qui perdent quelque chose, et le dit une fois ; l'adresse n'est dite perdue que si le tableau n'en donne aucune */
      const petit = async (t1, t2) => { let r = await neuve(p, 'un.csv', csv(t1)); return remettre(p, r.id, 'deux.csv', csv(t2)); }, HT = ['N° de dossier', 'Adresse', 'Téléphone', 'Portable'];
      r = await petit([HT, ['1', '12 rue Fictive', '01 99 00 00 01', ''], ['2', '14 rue Fictive', '', '']], [[HT[0], HT[1], HT[3]], ['1', '40 rue du Modèle', ''], ['2', '42 rue du Modèle', '']]); egal(champs(r.L, 'adresse', 'tel'), ['40 rue du Modèle | ', '42 rue du Modèle | '], 'T11 « Portable » vide à la place de « Téléphone », autre adresse : rien n\'est gardé'); dit(r.a, dem('1 dossier', '« Téléphone »'), 'T11 un seul des deux dossiers y perd, aperçu');
      r = await petit([[HT[0], 'N° voie', 'Rue'], ['1', '12', 'rue Fictive']], [[HT[0], 'N° voie', 'Rue'], ['1', '#N/A', 'avenue Exemple']]); egal(champs(r.L, 'adresse'), ['avenue Exemple'], 'T11 n° de voie en erreur, autre rue : l\'ancien numéro ne s\'y ajoute pas'); tait(r.a, /l'adresse change/, 'T11 n° de voie en erreur, autre rue : l\'adresse n\'est pas dite perdue');
      r = await petit([[HT[0], 'Adresse', 'Commune'], ['1', '12 rue Fictive', V]], [[HT[0], 'Commune'], ['1', 'Autre-Exemple']]); egal(champs(r.L, 'adresse', 'commune'), [' | Autre-Exemple'], 'T11 tableau sans adresse, autre commune : comme avant'); dit(r.a, dem('1 dossier', 'adresse'), 'T11 tableau sans adresse, autre commune, aperçu');
      /* « Rue » absente et n° de voie changé : une autre maison, jamais « 14 rue Fictive » qu'aucun tableau ne donne */
      r = await neuve(p, 'un.csv', csv([['N° de dossier', 'N° voie', 'Rue', 'Téléphone'], ['1', '12', 'rue Fictive', '06 39 98 00 01'], ['2', '16', 'rue Fictive', '06 39 98 00 02']])); r = await remettre(p, r.id, 'deux.csv', csv([['N° de dossier', 'N° voie'], ['1', '14'], ['2', '16']]));
      egal(champs(r.L, 'adresse', 'tel'), ['14 | ', '16 rue Fictive | 06 39 98 00 02'], 'T11 « Rue » absente : le n° de voie change, une autre maison ; il ne change pas, l\'adresse reste entière');
      const JO = [[HT[0], HT[1], 'Joignable au'], ['1', '12 rue Fictive', '06 39 98 00 01'], ['2', '14 rue Fictive', '06 39 98 00 02']]; await choisir(p, 'un.csv', csv(JO)); await regler(p, '[data-imp="map"][data-k="tel"]', 2); const jo = await creer(p), T1 = [HT.slice(0, 3), JO[1]];
      await remettre(p, jo, 'deux.csv', csv(T1)); egal(champs((await remettre(p, jo, 'trois.csv', csv(T1.concat([['2', '40 rue du Modèle', '']])))).L, 'numero', 'adresse', 'tel').sort(), ['1 | 12 rue Fictive | 06 39 98 00 01', '2 | 40 rue du Modèle | '], 'T11 dossier absent, revenu à une autre adresse : le téléphone d\'une colonne au nom inconnu n\'est pas gardé');
    });

    /* T12 : colonne nouvelle, partie, remplacée, datée ou refusée */
    await scenario('T12', async () => {
      const N0 = 'N° de dossier', deux = async (t1, t2, ...k) => { let r = await neuve(p, 'un.csv', csv(t1)); r = await remettre(p, r.id, 'deux.csv', csv(t2)); return Object.assign(r, {id: await p.evaluate(() => window.__VT.S.etude.id), vu: champs(r.L, ...k)}); };
      const B = [[N0, 'Adresse', 'Commune', 'Parcelle']].concat([12, 14, 16].map((n, i) => [String(i + 1), n + ' rue Fictive', V, 'AB ' + (259 + i)])), ENTIERES = ['12 rue Fictive | AB 259', '14 rue Fictive | AB 260', '16 rue Fictive | AB 261'];
      /* une colonne nouvelle ne s'ajoute pas à un champ déjà rempli */
      for (const [h, v] of [['N°', i => i], ['Num', i => i], ['Numéro', i => i], ['N° de rue', i => 10 + 2 * i], ['Section', () => 'AB'], ['Complément', i => 'bât. ' + i]]){
        const r = await deux(B, B.map((l, i) => l.slice(0, 1).concat(i ? String(v(i)) : h, l.slice(1))), 'adresse', 'refCad'); egal(r.vu, ENTIERES, 'T12 « ' + h + ' » nouveau, à côté d\'une adresse et d\'une parcelle complètes : rien ne s\'y ajoute');
      }
      /* sauf le n° de voie qui manque désormais aux adresses, d'après le contenu */
      for (const h of ['N°', 'N° de rue']) egal((await deux(B, B.map((l, i) => i ? [l[0], l[1].slice(0, 2), l[1].slice(3), l[2], l[3]] : [l[0], h].concat(l.slice(1))), 'adresse', 'refCad')).vu, ENTIERES, 'T12 « ' + h + ' » nouveau porte les numéros qui manquent aux adresses : réunis');
      const RU = [[N0, 'Rue'], ['1', 'rue Fictive'], ['2', 'avenue Exemple']]; egal((await deux(RU, RU.map((l, i) => [l[0], ['N° de rue', '12', '14'][i], l[1]]), 'adresse')).vu, ['12 rue Fictive', '14 avenue Exemple'], 'T12 « N° de rue » nouveau, à côté de rues sans numéro : réunis');
      egal((await deux(RU, RU.map((l, i) => [l[0], ['N°', '1', '2'][i], l[1]]), 'adresse')).vu, ['rue Fictive', 'avenue Exemple'], 'T12 « N° » nouveau, un rang à côté de rues sans numéro : laissé');
      const RV = RU.map((l, i) => [l[0], ['N° de rue', '12', '14'][i], l[1]]), v3 = await deux(RV, RU, 'adresse'); egal([v3.vu, champs((await remettre(p, v3.id, 'trois.csv', csv(RV.map((l, i) => i === 2 ? [l[0], '16', l[2]] : l)))).L, 'adresse')], [['12 rue Fictive', '14 avenue Exemple'], ['12 rue Fictive', '16 avenue Exemple']], 'T12 « N° de rue » parti puis revenu : l\'adresse reste entière, puis suit le tableau');
      /* une des deux colonnes d'un champ est remplacée : le champ entier, comme on le propose, dossiers neufs compris */
      const bouge = [], suite = async (quoi, tabs, k, att) => { let r = await neuve(p, 'un.csv', csv(tabs[0])); const id = r.id, vus = [], ex = []; for (const t of tabs.slice(1)){ r = await remettre(p, id, 'suivant.csv', csv(t)); vus.push(champs(r.L, k)); ex.push(E(r.L.map(v => v.excel))); } egal(vus, att, 'T12 ' + quoi); if (tabs[2] && tabs[2] === tabs[1] && ex[0] !== ex[1]) bouge.push(quoi); };
      const VA = (h, ...r) => [[N0, 'N° voie', h]].concat(r.map((x, i) => [String(i + 1)].concat(x)));
      await suite('« Rue » partie, « Adresse » complète à côté du n° de voie : ni « 12 12 rue Fictive », ni « 16 » seul ; puis l\'inverse', [VA('Rue', ['12', 'rue Fictive'], ['14', 'rue Fictive']), VA('Adresse', ['12', '12 rue Fictive'], ['14', '14 rue Fictive'], ['16', '16 rue Fictive']),
        VA('Adresse', ['12', '12 rue Fictive'], ['15', '15 rue Fictive'], ['16', '16 rue Fictive']), VA('Rue', ['12', 'rue Fictive'], ['15', 'rue Fictive'], ['16', 'rue Fictive'], ['18', 'rue Fictive'])], 'adresse',
        [['12 rue Fictive', '14 rue Fictive', '16 rue Fictive'], ['12 rue Fictive', '15 rue Fictive', '16 rue Fictive'], ['12 rue Fictive', '15 rue Fictive', '16 rue Fictive', '18 rue Fictive']]);
      await suite('« Parcelle » partie, référence complète à côté de « Section » : ni « AB AB 259 », ni « AB » seul ; section corrigée ensuite', [[[N0, 'Adresse', 'Section', 'Parcelle'], ['1', '12 rue Fictive', 'AB', '259']]].concat([['AB', 'AB 259'], ['AC', 'AC 259']].map(x => [[N0, 'Adresse', 'Section', 'Références cadastrales'], ['1', '12 rue Fictive'].concat(x), ['3', '16 rue Fictive', 'AB', 'AB 300']])),
        'refCad', [['AB 259', 'AB 300'], ['AC 259', 'AB 300']]);
      await suite('« N° » et « Rue », puis « N° » et « Voie », surtout des dossiers neufs : réunis', [[[N0, 'N°', 'Rue'], ['1', '12', 'rue Fictive']], [[N0, 'N°', 'Voie'], ['1', '12', 'rue Fictive'], ['2', '14', 'rue Fictive'], ['3', '16', 'rue Fictive']]], 'adresse', [['12 rue Fictive', '14 rue Fictive', '16 rue Fictive']]);
      for (const [h1, h2] of [['Adresse', 'Complément d\'adresse'], ['Voie', 'Complément']]) await suite('« ' + h1 + ' » et « ' + h2 + ' » à la suite de « Adresse » et « Complément », dossiers neufs', [[[N0, 'Adresse', 'Complément'], ['1', '12 rue Fictive', 'bât. A']], [[N0, h1, h2], ['1', '12 rue Fictive', 'bât. A'], ['2', '14 rue Fictive', '2e étage'], ['3', '16 rue Fictive', '3e étage']]],
        'adresse', [['12 rue Fictive bât. A', '14 rue Fictive 2e étage', '16 rue Fictive 3e étage']]);
      await suite('« Section » absente, puis de retour avec une autre valeur, deux fois : celle du tableau', [['AB'], [], ['AC'], ['AC']].map(x => [[N0, 'Adresse', 'Parcelle'].concat(x.length ? ['Section'] : []), ['1', '12 rue Fictive', '259'].concat(x)]), 'refCad', [['AB 259'], ['AC 259'], ['AC 259']]);
      /* un n° de voie, une section, à côté d'une adresse, d'une parcelle : ce qui redonne les dossiers, quels que soient les noms ; le même tableau de nouveau ne change rien */
      const AD = (hs, ...r) => [[N0].concat(hs)].concat(r.map((x, i) => [String(i + 1)].concat(x))), NR = AD(['N°', 'Rue'], ['12', 'rue Fictive'], ['14', 'avenue Exemple']), RC = AD(['Adresse', 'Références cadastrales'], ['12 rue Fictive', 'AB 259'], ['14 rue Fictive', 'AC 260']);
      for (const [quoi, k, t1, t2, att] of [
        ['« N° » et « Rue », puis « Rue » a déjà le n°, « N° » est un rang', 'adresse', NR, AD(['N°', 'Rue'], ['1', '12 rue Fictive'], ['2', '18 avenue Exemple'], ['3', '16 rue Fictive']), ['12 rue Fictive', '18 avenue Exemple', '16 rue Fictive']],
        ['« N° » et « Rue », puis « N° » vide où « Rue » a déjà le n°', 'adresse', NR.concat([['3', '16', 'rue Fictive']]), AD(['N°', 'Rue'], ['12', 'rue Fictive'], ['', '14 avenue Exemple'], ['', '16 rue Fictive'], ['', '18 rue Fictive'], ['20', 'rue Fictive']), ['12 rue Fictive', '14 avenue Exemple', '16 rue Fictive', '18 rue Fictive', '20 rue Fictive']],
        ['« N° » vide, puis rempli', 'adresse', AD(['N°', 'Rue'], ['', 'rue Fictive'], ['', 'avenue Exemple']), NR, ['12 rue Fictive', '14 avenue Exemple']],
        ['« Voie » et « Complément », puis « N° » et « Voie »', 'adresse', AD(['Voie', 'Complément'], ['12 rue Fictive', 'bât. A'], ['14 avenue Exemple', 'bât. B']), AD(['N°', 'Voie'], ['12', 'rue Fictive'], ['14', 'avenue Exemple'], ['16', 'rue Fictive']), ['12 rue Fictive bât. A', '14 avenue Exemple bât. B', '16 rue Fictive']],
        ['« Adresse » devient « Voie », tous les compléments changés', 'adresse', AD(['Adresse', 'Complément'], ['12 rue Fictive', 'bât. A']), AD(['Voie', 'Complément'], ['12 rue Fictive', '2e étage'], ['14 rue Fictive', '3e étage']), ['12 rue Fictive 2e étage', '14 rue Fictive 3e étage']],
        ['« N° de rue » nouveau, toutes les adresses changées, chacune avec son n°', 'adresse', AD(['Adresse'], ['12 rue Fictive'], ['14 rue Fictive']), AD(['N° de rue', 'Adresse'], ['22', '22 rue du Modèle'], ['24', '24 rue du Modèle']), ['22 rue du Modèle', '24 rue du Modèle']],
        ['« Voie » et « Complément », puis « N° » en plus', 'adresse', AD(['Voie', 'Complément'], ['12 rue Fictive', 'bât. A'], ['14 avenue Exemple', '']), AD(['N°', 'Voie', 'Complément'], ['12', 'rue Fictive', 'bât. A'], ['14', 'avenue Exemple', ''], ['16', 'rue Fictive', '']), ['12 rue Fictive bât. A', '14 avenue Exemple', '16 rue Fictive']],
        ['« Références cadastrales », puis « Section » et « Parcelle » qui l\'a déjà', 'refCad', RC, AD(['Adresse', 'Section', 'Parcelle'], ['12 rue Fictive', 'AB', 'AB259'], ['14 rue Fictive', 'AC', 'AC261'], ['16 rue Fictive', 'AB', 'AB262']), ['AB259', 'AC261', 'AB262']],
        ['« Section » nouvelle à côté de parcelles qui n\'en ont jamais eu : laissée', 'refCad', AD(['Adresse', 'Parcelle'], ['12 rue Fictive', '259'], ['14 rue Fictive', '260']), AD(['Adresse', 'Section', 'Parcelle'], ['12 rue Fictive', 'AB', '259'], ['14 rue Fictive', 'AC', '260']), ['259', '260']],
        ['« Section » partie, « Parcelle » la porte désormais, collée ou changée', 'refCad', AD(['Adresse', 'Section', 'Parcelle'], ['12 rue Fictive', 'AB', '259'], ['14 rue Fictive', 'AB', '260'], ['16 rue Fictive', 'AB', '261']), AD(['Adresse', 'Parcelle'], ['12 rue Fictive', 'AB259'], ['14 rue Fictive', 'AC 270'], ['16 rue Fictive', '261 et 262'], ['18 rue Fictive', 'AB 263']), ['AB259', 'AC 270', 'AB 261 et 262', 'AB 263']],
        ['« Section » en chiffres partie, « Parcelle » la porte désormais', 'refCad', AD(['Adresse', 'Section', 'Parcelle'], ['12 rue Fictive', '12', '7']), AD(['Adresse', 'Parcelle'], ['12 rue Fictive', '12 8'], ['14 rue Fictive', '12 9']), ['12 8', '12 9']],
        ['« Parcelle » porte désormais sa section, toutes les références changées', 'refCad', AD(['Adresse', 'Section', 'Parcelle'], ['12 rue Fictive', 'AB', '259']), AD(['Adresse', 'Section', 'Parcelle'], ['12 rue Fictive', 'AC', 'AC 270'], ['14 rue Fictive', 'AC', 'AC271']), ['AC 270', 'AC271']],
        ['« Complément du domicile » parti, « Adresse du domicile » le porte et change', 'domicile', AD(['Adresse', 'Adresse du domicile', 'Complément du domicile'], ['12 rue Fictive', '1 avenue Exemple', 'bât. A']), AD(['Adresse', 'Adresse du domicile'], ['12 rue Fictive', '3 avenue Exemple bât. A']), ['3 avenue Exemple bât. A']],
        ['« N° » et « Rue », dont le nom commence par un chiffre, toutes les adresses changées', 'adresse', AD(['N°', 'Rue'], ['12', '2e Exemple (rue du)']), AD(['N°', 'Rue'], ['14', '2e Exemple (rue du)'], ['16', '2e Exemple (rue du)']), ['14 2e Exemple (rue du)', '16 2e Exemple (rue du)']],
        ['« Section » en chiffres, parcelles changées', 'refCad', AD(['Adresse', 'Section', 'Parcelle'], ['12 rue Fictive', '12', '7'], ['14 rue Fictive', '1', '11']), AD(['Adresse', 'Section', 'Parcelle'], ['12 rue Fictive', '12', '8'], ['14 rue Fictive', '1', '12'], ['16 rue Fictive', '1', '13']), ['12 8', '1 12', '1 13']],
        ['« Section » et « Parcelle », puis « Parcelle » a déjà la section', 'refCad', AD(['Adresse', 'Section', 'Parcelle'], ['12 rue Fictive', 'AB', '259'], ['14 rue Fictive', 'AC', '260']), AD(['Adresse', 'Section', 'Parcelle'], ['12 rue Fictive', 'AB', 'AB 259'], ['14 rue Fictive', 'AC', 'AC 260'], ['16 rue Fictive', 'AB', 'AB 262']), ['AB 259', 'AC 260', 'AB 262']],
        ['« Parcelle » complète, puis « Section » en plus et « Parcelle » seule', 'refCad', AD(['Adresse', 'Parcelle'], ['12 rue Fictive', 'AB 259'], ['14 rue Fictive', 'AC 260']), AD(['Adresse', 'Section', 'Parcelle'], ['12 rue Fictive', 'AB', '259'], ['14 rue Fictive', 'AC', '260'], ['16 rue Fictive', 'AB', '262']), ['AB 259', 'AC 260', 'AB 262']],
        ['« N° de rue » nouveau, rue dont le nom contient un nombre', 'adresse', AD(['Rue'], ['rue du 8 mai 1945'], ['rue du 8 mai 1945']), AD(['N° de rue', 'Rue'], ['8', 'rue du 8 mai 1945'], ['12', 'rue du 8 mai 1945'], ['14', 'rue du 8 mai 1945']), ['8', '12', '14'].map(n => n + ' rue du 8 mai 1945')],
        ['« N° » devient « Num », rue dont le nom commence par un chiffre', 'adresse', AD(['N°', 'Rue'], ['12', '2e Exemple (rue du)']), AD(['Num', 'Rue'], ['12', '2e Exemple (rue du)'], ['16', '2e Exemple (rue du)']), ['12 2e Exemple (rue du)', '16 2e Exemple (rue du)']],
        ['« N° voie » parti, rue dont le nom commence par un chiffre', 'adresse', AD(['N° voie', 'Voie'], ['12', '8 mai 1945 (rue du)'], ['14', 'rue Fictive']), AD(['Voie'], ['8 mai 1945 (rue du)'], ['rue Fictive']), ['12 8 mai 1945 (rue du)', '14 rue Fictive']],
        ['« N° » en erreur, rue dont le nom commence par un chiffre', 'adresse', AD(['N°', 'Rue'], ['12', '8 mai 1945 (rue du)'], ['14', 'rue Fictive']), AD(['N°', 'Rue'], ['#N/A', '8 mai 1945 (rue du)'], ['14', 'rue Fictive']), ['12 8 mai 1945 (rue du)', '14 rue Fictive']],
        ['« Section » et « Parcelle », puis « Parcelle » a déjà la section, collée au milieu', 'refCad', AD(['Adresse', 'Section', 'Parcelle'], ['12 rue Fictive', 'AB', '259'], ['14 rue Fictive', 'AC', '260']), AD(['Adresse', 'Section', 'Parcelle'], ['12 rue Fictive', 'AB', '000AB0259'], ['14 rue Fictive', 'AC', '000AC0260'], ['16 rue Fictive', 'AB', '000AB0262']), ['000AB0259', '000AC0260', '000AB0262']],
        ['« Section » partie, « Parcelle » la porte ailleurs qu\'en tête, la même ou une autre ; sans section, elle garde la sienne', 'refCad', AD(['Adresse', 'Section', 'Parcelle'], ...[259, 260, 261, 262, 263, 264, 267, 268].map((n, i) => [(12 + 2 * i) + ' rue Fictive', 'AB', String(n)])),
          AD(['Adresse', 'Parcelle'], ...['000AB0259', '260 AB', 'AC n° 270', '000 AC 271', 'n° 263', '264 à 266', '267 pp', 'parcelle no 268'].map((x, i) => [(12 + 2 * i) + ' rue Fictive', x])), ['000AB0259', '260 AB', 'AC n° 270', '000 AC 271', 'AB n° 263', 'AB 264 à 266', 'AB 267 pp', 'AB parcelle no 268']]
      ]) await suite(quoi + ', dossiers neufs compris, deux fois', [t1, t2, t2], k, [att, att]);
      egal(bouge, [], 'T12 même tableau deux fois : aucune colonne des dossiers ne bouge');
      /* le n° ailleurs qu'en tête de l'adresse, la section ailleurs qu'en tête de la parcelle : la colonne nouvelle ne les répète pas, et la maison reste la même */
      for (const [h, x] of [['N° de rue', n => 'RUE FICTIVE ' + n], ['N° rue', n => 'Rue Fictive, ' + n], ['N° voie', n => 'Bât. A, ' + n + ' rue Fictive'], ['Numéro de voie', n => 'Résidence Exemple - ' + n + ' rue Fictive'],
        ['N° de rue', n => 'Appt 3, ' + n + ' rue Fictive'], ['N° voie', n => 'N° ' + n + ' rue Fictive'], ['N° de rue', n => 'RUE FICTIVE ' + n + 'bis']]) egal((await deux(AD(['Adresse', 'Téléphone'], [x(12), '01 99 00 00 01'], [x(14), '01 99 00 00 02']), AD([h, 'Adresse'], ...[12, 14, 16].map(n => [String(n), x(n)])), 'adresse', 'tel')).vu,
          [x(12) + ' | 01 99 00 00 01', x(14) + ' | 01 99 00 00 02', x(16) + ' | '], 'T12 « ' + h + ' » nouveau, adresses du genre « ' + x(12) + ' » : le n° n\'est pas répété, le téléphone est gardé');
      for (const [c, x] of [['AB', n => '000 AB ' + n], ['AB', n => n + ' AB'], ['AB', n => 'section AB n° ' + n], ['AB', n => '000AB0' + n], ['0A', n => '990010000A0' + n]]) egal((await deux(AD(['Adresse', 'Références cadastrales'], ['12 rue Fictive', x(259)], ['14 rue Fictive', x(260)]), AD(['Adresse', 'Section', 'Parcelle'], ...[259, 260, 262].map((n, i) => [(12 + 2 * i) + ' rue Fictive', c, x(n)])), 'refCad')).vu,
          [x(259), x(260), x(262)], 'T12 « Références cadastrales », puis « Section » et des parcelles du genre « ' + x(259) + ' » : la section n\'est pas répétée');
      { await choisir(p, 'un.csv', csv(AD(['N°', 'Voie'], ['1', '12 rue Fictive'], ['2', '14 avenue Exemple']))); await regler(p, '[data-imp="map"][data-k="adr1"]', -1); await regler(p, '[data-imp="map"][data-k="adr2"]', 2); const id = await creer(p);
        egal(champs((await remettre(p, id, 'deux.csv', csv(AD(['N°', 'Voie'], ['12', 'rue Fictive'], ['14', 'avenue Exemple'], ['16', 'rue Fictive'])))).L, 'adresse'), ['12 rue Fictive', '14 avenue Exemple', '16 rue Fictive'], 'T12 « N° », un rang écarté, porte ensuite les numéros qui manquent : repris'); }
      /* « N° », un rang écarté par l'opérateur à la création, ne revient pas quand la colonne des adresses change de nom */
      for (const [a1, a2] of [[2, -1], [-1, 2]]) for (const [nv, h, x] of [['N°', 'Adresse', n => n + ' rue Fictive'], ['N° voie', 'Voie', () => 'rue Fictive']]){
        await choisir(p, 'un.csv', csv([[N0, nv, 'Rue'], ['101', '1', x('12')], ['102', '2', x('14')]])); await regler(p, '[data-imp="map"][data-k="adr1"]', a1); await regler(p, '[data-imp="map"][data-k="adr2"]', a2);
        const r = await remettre(p, await creer(p), 'deux.csv', csv([[N0, nv, h], ['101', '1', x('12')], ['102', '2', x('14')], ['103', '3', x('16')]])); egal(champs(r.L, 'adresse'), [x('12'), x('14'), x('16')], 'T12 « ' + nv + ' », un rang écarté (' + a1 + ', ' + a2 + '), « Rue » devient « ' + h + ' » : le rang ne revient pas');
      }
      let w; for (const h of ['N° voie', 'N°']){ const VR = [[N0, h, 'Rue'], ['1', '12', 'rue Fictive'], ['2', '14', 'avenue Exemple']]; w = await deux(VR, VR.map(l => [l[0], l[2]]), 'adresse'); await remettre(p, w.id, 'trois.csv', csv([[N0, 'Commune'], ['1', V], ['2', V]])); w = await remettre(p, w.id, 'quatre.csv', csv(VR.concat([['3', '16', 'rue Fictive']])));
        egal(champs(w.L, 'adresse'), ['12 rue Fictive', '14 avenue Exemple', '16 rue Fictive'], 'T12 « ' + h + ' », puis « Rue » absents, puis de retour : reprises toutes les deux'); }
      /* la colonne qu'on prenait n'est plus là : une autre, déjà là, la remplace ; sa case vide n'efface rien, même au tableau suivant */
      const remplace = async (quoi, t1, t2, k, att, phrase) => {
        let r = await deux(t1, t2, ...k); egal(r.vu, att, 'T12 ' + quoi); if (phrase) dit(r.a, phrase + '.', 'T12 ' + quoi + ', aperçu');
        r = await remettre(p, r.id, 'trois.csv', csv(t2)); egal(champs(r.L, ...k), att, 'T12 ' + quoi + ', même tableau de nouveau : rien ne bouge'); tait(r.a, /à la place de|d'adresse|l'adresse change/, 'T12 ' + quoi + ', même tableau de nouveau : rien à dire');
      };
      await remplace('« Téléphone » parti, « Portable » le remplace', [[N0, 'Adresse', 'Téléphone', 'Portable'], ['1', '12 rue Fictive', '01 99 00 00 01', '06 39 98 00 01'], ['2', '14 rue Fictive', '', '06 39 98 00 02'], ['4', '18 rue Fictive', '01 99 00 00 04', '']],
        [[N0, 'Adresse', 'Portable'], ['1', '12 rue Fictive', '06 39 98 00 01'], ['2', '14 rue Fictive', '06 39 98 00 02'], ['4', '18 rue Fictive', ''], ['3', '16 rue Fictive', '06 39 98 00 03']], ['numero', 'tel'], ['1 | 06 39 98 00 01', '2 | 06 39 98 00 02', '4 | 01 99 00 00 04', '3 | 06 39 98 00 03'], '« Portable » est pris à la place de « Téléphone », absent de ce tableau');
      const TP = [[N0, 'Adresse', 'Téléphone', 'Portable'], ['1', '12 rue Fictive', '01 99 00 00 01', '06 39 98 00 01'], ['2', '14 rue Fictive', '01 99 00 00 02', '']], sansTel = x => TP.map((l, i) => [l[0], l[1], i === 1 ? x : l[3]]); w = await deux(TP, sansTel('06 39 98 00 01'), 'tel');
      egal([w.vu, champs((await remettre(p, w.id, 'trois.csv', csv(sansTel('')))).L, 'tel')], [['06 39 98 00 01', '01 99 00 00 02'], ['', '01 99 00 00 02']], 'T12 « Portable » rempli puis vidé : effacé ; jamais rempli : l\'ancien téléphone reste');
      w = await neuve(p, 'un.csv', csv(TP)); await choisir(p, 'deux.csv', csv(TP), w.id); await regler(p, '[data-imp="map"][data-k="tel"]', 3); await maj(p); egal([champs(await dossiers(p, w.id), 'tel'), champs((await remettre(p, w.id, 'trois.csv', csv(sansTel('')))).L, 'tel')], [['06 39 98 00 01', ''], ['', '']], 'T12 « Portable » choisi à la mise à jour, puis vidé quand « Téléphone » part : effacé');
      /* jamais une colonne déjà prise par un autre champ */
      const DC = [[N0, 'Adresse du contrôle', 'Adresse'], ['1', '12 rue Fictive', '1 avenue Exemple']]; await choisir(p, 'un.csv', csv(DC)); await regler(p, '[data-imp="map"][data-k="adr1"]', 1); await regler(p, '[data-imp="map"][data-k="dom1"]', 2); w = await remettre(p, await creer(p), 'deux.csv', csv(DC.map((l, i) => [l[0], i ? '7' : 'N°', l[2]])));
      egal(champs(w.L, 'adresse', 'domicile'), ['12 rue Fictive | 1 avenue Exemple'], 'T12 « Adresse du contrôle » partie, « Adresse » prise pour le domicile, « N° » nouveau : ne la remplacent pas');
      const choix = async (t1, t2, map) => { await choisir(p, 'un.csv', csv(t1)); for (const k of Object.keys(map)) await regler(p, '[data-imp="map"][data-k="' + k + '"]', map[k]); return champs((await remettre(p, await creer(p), 'deux.csv', csv(t2))).L, 'adresse', 'domicile'); };
      const NL = [[N0, 'N° voie', 'Lieu', 'Adresse'], ['1', '12', 'rue Fictive', '1 avenue Exemple']]; egal(await choix(NL, NL.concat([['2', '14', 'rue Fictive', '']]), {adr1: 1, adr2: 2, dom1: 3}), ['12 rue Fictive | 1 avenue Exemple', '14 rue Fictive | '], 'T12 « N° voie » et « Lieu » choisis, « Adresse » prise pour le domicile : rien ne change');
      const ND = x => [[N0, 'N°', 'Rue du domicile', 'Adresse'], ['1', '12', 'rue Fictive', x(12)], ['2', '14', 'rue Fictive', x(14)], ['3', '1', 'avenue Exemple', x(16)]]; egal(await choix(ND(n => n + ' rue Fictive'), ND(() => 'rue Fictive'), {adr1: -1, adr2: 3, dom1: 1, dom2: 2}),
        ['rue Fictive | 12 rue Fictive', 'rue Fictive | 14 rue Fictive', 'rue Fictive | 1 avenue Exemple'], 'T12 « N° » pris pour le domicile : pas pour l\'adresse');
      await remplace('« N° voie » et « Rue » partis, « Adresse » les remplace', [[N0, 'N° voie', 'Rue', 'Adresse'], ['1', '12', 'rue Fictive', '12 rue Fictive'], ['2', '14', 'rue Fictive', '14 rue Fictive'], ['4', '18', 'rue Fictive', 'rue Fictive']],
        [[N0, 'Adresse'], ['1', '12 rue Fictive'], ['2', ''], ['4', 'rue Fictive'], ['3', '16 rue Fictive']], ['numero', 'adresse'], ['1 | 12 rue Fictive', '2 | 14 rue Fictive', '4 | 18 rue Fictive', '3 | 16 rue Fictive'], '« Adresse » est pris à la place de « N° voie » et « Rue », absents de ce tableau');
      await remplace('« N° voie » et « Rue » partis, « Voie » sans numéro', [[N0, 'N° voie', 'Rue', 'Téléphone'], ['1', '12', 'rue Fictive', '01 99 00 00 01']], [[N0, 'Voie'], ['1', 'rue Fictive']], ['adresse', 'tel'], ['12 rue Fictive | 01 99 00 00 01'], 'Pas lu dans ce tableau, donc gardé : téléphone, « N° voie »');
      await remplace('« Références cadastrales » parties, « Section » et « Parcelle » les remplacent', [[N0, 'Adresse', 'Références cadastrales', 'Section', 'Parcelle'], ['1', '12 rue Fictive', 'AB 259', 'AB', '259']], [[N0, 'Adresse', 'Section', 'Parcelle'], ['1', '12 rue Fictive', 'AB', '300'], ['3', '16 rue Fictive', 'AB', '261']], ['refCad'], ['AB 300', 'AB 261'],
        '« Section » et « Parcelle » sont pris à la place de « Références cadastrales », absent de ce tableau');
      await remplace('« Rue » partie, « Voie » la remplace à côté du n° de voie', VA('Rue', ['12', 'rue Fictive']), VA('Voie', ['12', 'rue Fictive'], ['14', 'avenue Exemple']), ['adresse'], ['12 rue Fictive', '14 avenue Exemple'], '. « Voie » est pris à la place de « Rue », absent de ce tableau');
      await remplace('« Propriétaire » parti, « Nom » le remplace', [[N0, 'Adresse', 'Propriétaire', 'Nom'], ['1', '12 rue Fictive', 'Nom Fictif', 'Nom Fictif']], [[N0, 'Adresse', 'Nom'], ['1', '12 rue Fictive', 'Nom Corrigé'], ['3', '16 rue Fictive', 'Nom Trois']], ['nom'], ['Nom Corrigé', 'Nom Trois'], '« Nom » est pris à la place de « Propriétaire », absent de ce tableau');
      let r = await deux([[N0, 'Adresse', 'Date de visite', 'Date d\'envoi'], ['1', '12 rue Fictive', '18/11/2026', '01/10/2026']], [[N0, 'Adresse', 'Date d\'envoi'], ['1', '12 rue Fictive', '01/10/2026']], 'rdv');
      egal([r.a && r.a.map.rdv, r.vu], [-1, ['18/11/2026']], 'T12 « Date de visite » partie : « Date d\'envoi » ne la remplace pas');
      /* colonne renommée, case en erreur : la valeur passe sous le nouveau nom, puis suit le tableau */
      const TE = (h, x) => [[N0, 'Adresse', h], ['1', '12 rue Fictive', x]]; r = await deux(TE('Téléphone', '01 99 00 00 01'), TE('Portable', '#N/A'), 'tel'); const ex = r.L[0] && r.L[0].excel.map(x => x.slice(0, 2)).slice(2);
      egal([r.vu, ex, champs((await remettre(p, r.id, 'trois.csv', csv(TE('Portable', '06 39 98 00 01')))).L, 'tel')], [['01 99 00 00 01'], [['Portable', '01 99 00 00 01']], ['06 39 98 00 01']], 'T12 colonne renommée, case en erreur : valeur gardée une seule fois, puis celle du tableau');
      /* une des deux colonnes manque et l'autre change, à la même adresse : la valeur se recompose */
      await remplace('« Section » partie, parcelle changée', [[N0, 'Adresse', 'Section', 'Parcelle', 'Adresse du domicile', 'Complément du domicile'], ['1', '12 rue Fictive', 'AB', '259', '1 avenue Exemple', 'bât. A'], ['2', '14 rue Fictive', '', '260', '', '']],
        [[N0, 'Adresse', 'Parcelle', 'Complément du domicile'], ['1', '12 rue Fictive', '260', 'bât. B'], ['2', '14 rue Fictive', '261', 'bât. C']], ['refCad', 'domicile'], ['AB 260 | 1 avenue Exemple bât. B', '261 | bât. C']);
      egal((await deux(B.map((l, i) => l.slice(0, 3).concat(i ? ['AB', l[3].slice(3)] : ['Section', 'Parcelle'])), B.map((l, i) => i === 1 ? l.slice(0, 3).concat('AB 300') : l), 'refCad')).vu, ['AB 300', 'AB 260', 'AB 261'], 'T12 « Section » partie, réunie à la parcelle : pas doublée');
      /* une colonne gardée d'un ancien tableau se voit au dossier, mais ne remplit pas le constat */
      r = await deux([[N0, 'Adresse', 'Références cadastrales', 'Ancien cadastre', 'Date de la demande', 'Date de demande initiale'], ['1', '12 rue Fictive', 'AB 259', 'X 9', '05/01/2026', '01/12/2025']], [[N0, 'Adresse', 'Références cadastrales', 'Date de la demande'], ['1', '12 rue Fictive', '', '']], 'refCad', 'demande');
      egal([r.vu, r.L[0] && r.L[0].excel.map(x => x.slice(0, 2)).slice(4)], [[' | '], [['Ancien cadastre', 'X 9'], ['Date de demande initiale', '01/12/2025']]], 'T12 cases vidées : effacées, anciennes colonnes au dossier');
      await page(p, '#/e/' + r.id + '/v/' + (r.L[0] || {}).id + '/constat'); await p.waitForSelector('[data-cf="demande"]'); egal(await p.evaluate(() => ['demande', 'refCad'].map(k => document.querySelector('[data-cf="' + k + '"]').value)), ['', ''], 'T12 cases vidées : le constat ne prend pas les anciennes colonnes');
      /* colonne datée : la même à chaque tableau, sous un autre nom */
      for (const [quoi, h] of [['« Statut au 05/12/2026 »', j => 'Statut au ' + j + '/12/2026'], ['« Relevé du 5 décembre »', j => j === '26' ? 'Relevé du 1er janvier 2027' : 'Relevé du ' + +j + ' décembre']]){
        const T = j => csv([[N0, 'Adresse', h(j), 'Étage'], ['1', '12 rue Fictive', 'état du ' + j, '2e']].map((l, i) => j === '26' ? l.slice(0, 3) : l)); r = await neuve(p, 'un.csv', T('05')); const id = r.id; for (const j of ['12', '19', '26']) r = await remettre(p, id, j + '.csv', T(j));
        egal(r.L[0] && r.L[0].excel.map(x => x[1]), ['1', '12 rue Fictive', 'état du 26', '2e'], 'T12 colonne ' + quoi + ' : celle du dernier tableau seulement'); dit(r.a, 'Pas lu dans ce tableau, donc gardé : « Étage ».', 'T12 colonne ' + quoi + ', aperçu');
      }
      r = await deux([[N0, 'Adresse', 'Cuve 1', 'Cuve 2'], ['1', '12 rue Fictive', 'fioul', 'eau']], [[N0, 'Adresse', 'Cuve 1'], ['1', '12 rue Fictive', 'fioul']], 'adresse'); egal(r.L[0] && r.L[0].excel.map(x => x[1]), ['1', '12 rue Fictive', 'fioul', 'eau'], 'T12 « Cuve 2 » partie, « Cuve 1 » toujours là : gardée');
      /* colonne refusée, absente d'un tableau puis de retour : toujours refusée ; une colonne acceptée revient à son champ */
      const C1 = [[N0, 'Adresse', 'Contact', 'Téléphone', 'Adresse du domicile', 'Complément du domicile'], ['1', '12 rue Fictive', 'à rappeler', '06 39 98 00 01', '1 avenue Exemple', '2e étage']];
      const ancienne = (...cles) => p.evaluate(async cles => { const T = window.__VT, s = T.S.etude.source; delete s.refus; cles.forEach(k => { delete s.map[k]; }); await T.DB.put('etudes', T.S.etude); }, cles);   /* étude de la v1.7.8, qui n'écrivait pas les refus ; cles : champs que sa version ne lisait pas encore */
      for (const v178 of [false, true]){
        await choisir(p, 'un.csv', csv(C1)); for (const k of ['nom', 'dom1', 'dom2']) await regler(p, '[data-imp="map"][data-k="' + k + '"]', -1); const id = await creer(p); if (v178) await ancienne();
        for (const k of ['deux', 'trois']) await remettre(p, id, k + '.csv', csv(C1.map(l => l.slice(0, 2)))); r = await remettre(p, id, 'quatre.csv', csv(C1)); egal([r.a && ['nom', 'dom1', 'dom2', 'tel'].map(k => r.a.map[k]), champs(r.L, 'nom', 'domicile', 'tel')], [[-1, -1, -1, 3], [' |  | 06 39 98 00 01']], 'T12 « Contact » et le domicile refusés' + (v178 ? ' en v1.7.8' : '') + ', absents de deux tableaux puis de retour : toujours refusés ; « Téléphone » revient');
      }
      { const TP = AD(['Adresse', 'Type de propriété'], ['12 rue Fictive', 'Habitation']), id = (await neuve(p, 'un.csv', csv(TP))).id; await ancienne('typeProp', 'nbLog'); await remettre(p, id, 'deux.csv', csv(TP.map(l => l.slice(0, 2)))); r = await remettre(p, id, 'trois.csv', csv(TP));
        egal([r.a && r.a.map.typeProp, champs(r.L, 'typeProp')], [2, ['Habitation']], 'T12 « Type de propriété », champ que l\'étude ne connaissait pas, absent d\'un tableau puis de retour : jamais refusé, donc proposé'); }
      /* « N° voie » et « Rue », laissées parce que l'adresse complète les porte, ne sont pas refusées : seules au tableau suivant, elles donnent l'adresse */
      { const id = (await neuve(p, 'un.csv', csv(AD(['Adresse', 'Téléphone'], ['12 rue Fictive', '01 99 00 00 01'], ['14 rue Fictive', '01 99 00 00 02'])))).id, un = await remettre(p, id, 'deux.csv', csv(AD(['N° voie', 'Rue', 'Adresse'], ['12', 'rue Fictive', '12 rue Fictive'], ['14', 'rue Fictive', '14 rue Fictive'])));
        r = await remettre(p, id, 'trois.csv', csv(AD(['N° voie', 'Rue'], ['12', 'rue Fictive'], ['18', 'avenue Exemple']))); egal([un.a && [un.a.map.adr1, un.a.map.adr2], champs(r.L, 'adresse', 'tel')], [[3, -1], ['12 rue Fictive | 01 99 00 00 01', '18 avenue Exemple | ']], 'T12 « N° voie » et « Rue » à côté de l\'adresse complète, puis seules : prises, rien de la maison d\'avant ne reste'); }
      /* étude née avec un rang devant les adresses (« 1 12 rue Fictive ») : « N° » mis sur « Aucune » ou ôté, le rang part et la maison reste la même ; sans numéro, l'adresse le garde. La colonne refusée ne revient pas */
      const aucune = async (id, t, map) => { let a = await choisir(p, 'aucune.csv', csv(t), id); for (const k of Object.keys(map)) a = await regler(p, '[data-imp="map"][data-k="' + k + '"]', map[k]); await maj(p); return {a, L: await dossiers(p, id)}; }, prises = (a, ...k) => a && k.map(x => a.map[x]);
      const TL = n => '01 99 00 00 0' + n, RG = [['1', '12 rue Fictive'], ['2', '14 rue Fictive'], ['3', 'Hameau Fictif']], RANGS = AD(['N°', 'Adresse', 'Téléphone'], ...RG.map((x, i) => x.concat(TL(i + 1)))), NUS = AD(['N°', 'Adresse'], ...RG, ['4', '18 rue Fictive'], ['5', 'Lieu-dit Fictif']);
      const SAINES = ['12 rue Fictive | ' + TL(1), '14 rue Fictive | ' + TL(2), '3 Hameau Fictif | ' + TL(3)], NEUVES = SAINES.concat('18 rue Fictive | ', 'Lieu-dit Fictif | ');
      for (const [a1, a2] of [[2, -1], [-1, 2]]){
        let r = await neuve(p, 'un.csv', csv(RANGS)); const id = r.id, quoi = 'T12 rang devant les adresses, « N° » mis sur « Aucune » (' + a1 + ', ' + a2 + ')'; await travail(p, '1 12 rue Fictive', {visite: true});
        r = await aucune(id, NUS, {adr1: a1, adr2: a2}); egal(champs(r.L, 'adresse', 'tel'), NEUVES, quoi + ' : le rang part, le téléphone est gardé');
        dit(r.a, 'Pas lu dans ce tableau, donc gardé : téléphone, « N° ».', quoi + ', aperçu'); tait(r.a, /l'adresse change/, quoi + ' : la même maison'); egal(r.a && r.a.liste, ['N° 1 : 1 12 rue Fictive (dossier commencé), 12 rue Fictive (tableau)'], quoi + ' : la liste montre l\'adresse corrigée');
        r = await remettre(p, id, 'trois.csv', csv(NUS)); egal([prises(r.a, 'adr1', 'adr2'), champs(r.L, 'adresse', 'tel')], [[a1, a2], NEUVES], quoi + ', même tableau de nouveau : la colonne ne revient pas');
      }
      r = await deux(RANGS, AD(['Adresse'], ...RG.map(x => [x[1]])), 'adresse', 'tel'); egal(r.vu, SAINES, 'T12 rang devant les adresses, « N° » ôté : le rang part, le téléphone est gardé');
      { const AU = ['RUE FICTIVE 12', 'Bât. A, 14 rue Fictive', 'N° 16 rue Fictive', 'Résidence Exemple - 18 rue Fictive'], T = AD(['N°', 'Adresse', 'Téléphone'], ...AU.map((x, i) => [String(i + 1), x, TL(i + 1)])), U = T.map(l => l.slice(0, 3)), ATT = AU.map((x, i) => x + ' | ' + TL(i + 1));   /* le numéro ailleurs qu'en tête */
        const id = (await neuve(p, 'un.csv', csv(T))).id, un = await aucune(id, U, {adr1: -1}); r = await remettre(p, id, 'trois.csv', csv(U)); egal([champs(un.L, 'adresse', 'tel'), champs(r.L, 'adresse', 'tel')], [ATT, ATT], 'T12 rang devant « RUE FICTIVE 12 » ou « Bât. A, 14 rue Fictive », « N° » mis sur « Aucune » : le rang part, le téléphone est gardé');
        dit(un.a, 'Pas lu dans ce tableau, donc gardé : téléphone.', 'T12 rang devant « RUE FICTIVE 12 », aperçu');
        for (const [map, place] of [[{adr1: -1}, [-1, 2]], [{adr1: 2, adr2: -1}, [2, -1]]]) for (const [h, sans] of [['Adresse'], ['Voie'], ['Adresse', 'absente d\'un tableau, ']]){ const id = (await neuve(p, 'un.csv', csv(T))).id; await aucune(id, U.slice(0, 2), map); if (sans) await remettre(p, id, 'deux.csv', csv(U.map(l => [l[0], l[2]]))); r = await remettre(p, id, 'trois.csv', csv(U.map((l, i) => i ? l : [N0, 'N°', h])));   /* les absents ont encore leur rang : ils ne font pas revenir la colonne */
          egal([prises(r.a, 'adr1', 'adr2'), champs(r.L, 'adresse', 'tel')], [place, ATT], 'T12 rang devant « RUE FICTIVE 12 », « N° » écarté (' + place + ') sur un tableau d\'une ligne, ' + (sans || '') + 'puis le tableau entier (« ' + h + ' ») : la colonne ne revient pas, tout est réparé'); }
        { const Z = [['Commune de Ville-Exemple', '', 'Année']].concat(U.map((l, i) => i ? l : ['Dossier', 'Num', 'Rue'])), id = (await neuve(p, 'un.csv', csv(T))).id; let a = await choisir(p, 'deux.xlsx', classeur(Z.slice(0, 3)), id); const vue = a && a.rangee;   /* la détection prend la ligne de titre */
          await regler(p, '[data-imp="header"]', 1); a = await regler(p, '[data-imp="map"][data-k="adr1"]', -1); await maj(p); r = await remettre(p, id, 'trois.xlsx', classeur(Z)); egal([vue, a && a.rangee, r.a && r.a.rangee, prises(r.a, 'adr1', 'adr2')], [0, 1, 1, [-1, 2]], 'T12 rang devant « RUE FICTIVE 12 », en-têtes réglés à la main puis « Num » mis sur « Aucune » sur un tableau d\'une ligne : la colonne ne revient pas'); } }
      { const L3 = [['1', '12 rue Fictive', 'Bât. A'], ['2', 'RUE FICTIVE 14', 'Bât. B']], CO = (h, l) => AD(['N°', h, 'Complément', 'Téléphone'], ...l.map(x => x.concat(TL(x[0])))), ATT = L3.map(x => x[1] + ' ' + x[2] + ' | ' + TL(x[0])), id = (await neuve(p, 'un.csv', csv(CO('Adresse', L3)))).id;
        await aucune(id, CO('Adresse', L3.slice(0, 1)), {adr1: 2, adr2: 3}); for (const h of ['Adresse', 'Voie']){ r = await remettre(p, id, h + '.csv', csv(CO(h, L3))); egal([prises(r.a, 'adr1', 'adr2'), champs(r.L, 'adresse', 'tel')], [[2, 3], ATT], 'T12 rang devant les adresses, « Adresse » et « Complément » mis à la place de « N° » et « Adresse », puis le tableau entier (« ' + h + ' ») : la colonne ne revient pas, le complément reste'); } }
      { const S = AD(['N° de rue', 'Adresse', 'Téléphone'], ...[['12', 'RUE FICTIVE 12bis'], ['14', 'RUE FICTIVE 14B'], ['16', 'Bât. A, 16ter rue Fictive'], ['18', 'Rue Fictive, 18quater'], ['2', 'rue du 2e Exemple']].map((x, i) => x.concat(TL(i + 1)))), id = (await neuve(p, 'un.csv', csv(S))).id;
        egal(champs((await aucune(id, S.map(l => l.slice(0, 3)), {adr1: -1})).L, 'adresse', 'tel'), S.slice(1).map((l, i) => (i === 4 ? '2 ' : '') + l[2] + ' | ' + l[3]), 'T12 « N° de rue » mis sur « Aucune », numéros « 12bis », « 14B » : pas répétés ; « rue du 2e Exemple » garde le sien'); }
      /* « N° » refusé pour l'adresse reste proposé comme n° de dossier s'il porte ceux de l'étude ; « Rue » que la v1.7.8 laissait à côté de « N° voie » n'est pas refusée ; petits mots et préfixe des parcelles ; « n° 12 » */
      { const TN = [[N0, 'N°', 'Adresse', 'Téléphone'], ['101', '1', '12 rue Fictive', TL(1)], ['102', '2', '14 rue Fictive', TL(2)]], sansNo = (...n) => [['N°', 'Adresse'], [n[0], '12 rue Fictive'], [n[1], '14 rue Fictive']], id = (await neuve(p, 'un.csv', csv(TN))).id;
        await aucune(id, TN, {adr1: 2, adr2: -1}); const rang = await choisir(p, 'rang.csv', csv(sansNo('1', '2')), id); r = await remettre(p, id, 'trois.csv', csv(sansNo('101', '102')));
        egal([prises(rang, 'numero'), prises(r.a, 'numero'), champs(r.L, 'numero', 'adresse', 'tel')], [[-1], [0], ['101 | 12 rue Fictive | ' + TL(1), '102 | 14 rue Fictive | ' + TL(2)]], 'T12 « N° » écarté de l\'adresse : proposé pour le n° de dossier quand il porte ceux de l\'étude, pas pour un rang'); }
      { const id = (await neuve(p, 'un.csv', csv(AD(['Adresse'], ['12 rue Fictive'], ['14 rue Fictive'])))).id; await aucune(id, AD(['N° voie', 'Rue'], ['12', 'rue Fictive'], ['14', 'rue Fictive']), {adr1: 1, adr2: -1}); await ancienne();
        r = await remettre(p, id, 'trois.csv', csv(AD(['Rue'], ['12 rue Fictive'], ['14 rue Fictive'], ['16 rue Fictive']))); egal([prises(r.a, 'adr1', 'adr2'), champs(r.L, 'adresse')], [[1, -1], ['12 rue Fictive', '14 rue Fictive', '16 rue Fictive']], 'T12 étude mise à jour en v1.7.8 avec « N° voie » seul : « Rue » donne l\'adresse au tableau suivant'); }
      egal((await deux(AD(['Adresse', 'Section', 'Parcelle'], ['12 rue Fictive', 'AB', '260'], ['14 rue Fictive', 'AB', '262'], ['16 rue Fictive', 'A', '263']), AD(['Adresse', 'Parcelle'], ['12 rue Fictive', '260 ou 261'], ['14 rue Fictive', '262 en partie'], ['16 rue Fictive', '000 B 263']), 'refCad')).vu,
        ['AB 260 ou 261', 'AB 262 en partie', '000 B 263'], 'T12 « Section » absente : « 260 ou 261 » et « 262 en partie » gardent la leur, « 000 B 263 » a déjà la sienne');
      egal((await deux(AD(['Adresse'], ['RUE FICTIVE 12'], ['RUE FICTIVE 14']), AD(['N° de rue', 'Adresse'], ['n° 12', 'RUE FICTIVE 12'], ['n° 14', 'RUE FICTIVE 14']), 'adresse')).vu, ['RUE FICTIVE 12', 'RUE FICTIVE 14'], 'T12 « N° de rue » écrit « n° 12 » : pas répété');
      /* tableaux par secteur : les dossiers absents du tableau d'avant comptent pour une colonne nouvelle, déjà prise, laissée par l'application, ou refusée sans que leur adresse vienne d'elle */
      for (const [quoi, h, x, col, t] of [['« N° » nouveau porte leurs numéros : réunis', ['Adresse'], n => [n + ' rue Fictive'], ['N°', 'Adresse'], ['14', 'rue Fictive']], ['« Voie » a désormais le numéro de « N° voie » : pas répété', ['N° voie', 'Voie'], n => [String(n), 'rue Fictive'], ['N° voie', 'Voie'], ['14', '14 rue Fictive']]]){
        const id = (await neuve(p, 'un.csv', csv(AD(h, x(12), x(14))))).id; await remettre(p, id, 'deux.csv', csv(AD(h, x(12)))); r = await remettre(p, id, 'trois.csv', csv([[N0].concat(col), ['2'].concat(t)])); egal(champs(r.L, 'adresse'), ['14 rue Fictive', '12 rue Fictive'], 'T12 un secteur après l\'autre, ' + quoi);
      }
      { const RF = AD(['N° de rue', 'Adresse', 'Téléphone'], ['12', 'RUE FICTIVE 12', TL(1)], ['14', 'RUE FICTIVE 14', TL(2)]), id = (await neuve(p, 'un.csv', csv(RF))).id; await remettre(p, id, 'deux.csv', csv([[N0, 'Adresse'], ['1', 'RUE FICTIVE 12']])); r = await remettre(p, id, 'trois.csv', csv(RF.map(l => l.slice(0, 3))));
        egal([prises(r.a, 'adr1', 'adr2'), champs(r.L, 'adresse', 'tel')], [[-1, 2], ['RUE FICTIVE 12 | ' + TL(1), 'RUE FICTIVE 14 | ' + TL(2)]], 'T12 un secteur après l\'autre, étude née avec le numéro en double, « N° de rue » absent puis de retour : pas répété'); }
      for (const [quoi, k, map] of [['laissée par l\'application', 2], ['refusée', 1, {adr1: -1}]]){ const SE = AD(['N° de rue', 'Adresse', 'Téléphone'], ['12', '12 rue Fictive', TL(1)], ['14', '14 rue Fictive', TL(2)]), id = (await neuve(p, 'un.csv', csv(SE.map(l => l.slice(0, 1).concat(l.slice(k)))))).id;
        if (map) await aucune(id, SE, map); await remettre(p, id, 'deux.csv', csv(SE.slice(0, 2))); r = await remettre(p, id, 'trois.csv', csv([SE[0].slice(0, 3), ['2', '14', 'rue Fictive'], ['3', '16', 'rue Fictive']]));
        egal([prises(r.a, 'adr1', 'adr2'), champs(r.L, 'adresse', 'tel')], [[1, 2], ['14 rue Fictive | ' + TL(2), '16 rue Fictive | ', '12 rue Fictive | ' + TL(1)]], 'T12 un secteur après l\'autre, « N° de rue » ' + quoi + ', puis l\'adresse n\'a plus son numéro : prise, il n\'est pas perdu'); }
      { const id = (await neuve(p, 'un.csv', csv(AD(['N° de rue', 'Adresse', 'Téléphone'], ['12', 'rue Fictive', TL(1)], ['14', 'rue Fictive', TL(2)])))).id, un = await remettre(p, id, 'deux.csv', csv(AD(['N° de rue', 'Adresse'], ['12', '12 rue Fictive']))); r = await remettre(p, id, 'trois.csv', csv([[N0, 'N° de rue', 'Adresse'], ['2', '14', 'rue Fictive'], ['3', '16', 'rue Fictive']]));
        egal([prises(un.a, 'adr1', 'adr2'), prises(r.a, 'adr1', 'adr2'), champs(r.L, 'adresse', 'tel')], [[-1, 2], [1, 2], ['14 rue Fictive | ' + TL(2), '16 rue Fictive | ', '12 rue Fictive | ' + TL(1)]], 'T12 un secteur après l\'autre, « N° de rue » prise, laissée par l\'application devant « 12 rue Fictive », puis l\'adresse n\'a plus son numéro : reprise'); }
      egal((await deux(AD(['N°', 'Rue'], ['10', 'rue du 8 mai 1945'], ['12', 'rue Fictive']), AD(['Rue'], ['rue du 8 mai 1945'], ['rue Fictive']), 'adresse')).vu, ['10 rue du 8 mai 1945', '12 rue Fictive'], 'T12 « N° » ôté à côté de « rue du 8 mai 1945 » : le numéro reste');
      egal((await deux([[N0, 'N° voie', 'Voie', 'Téléphone'], ['12', '12', 'rue Fictive', TL(1)], ['14', '14', 'rue Fictive', TL(2)]], [[N0, 'N° voie', 'Voie'], ['12', '', 'rue Fictive'], ['14', '14', 'rue Fictive']], 'adresse', 'tel')).vu, ['rue Fictive | ', '14 rue Fictive | ' + TL(2)], 'T12 « N° voie » toujours prise, une case vidée, dossier du même numéro : une autre adresse, son téléphone n\'est pas gardé');
      { const CV = c => [[N0, 'N°', 'Adresse', 'Commune'], ['1', '1', '12 rue Fictive', V], ['2', '2', '14 rue Fictive', c]], id = (await neuve(p, 'un.csv', csv(CV(V).map((l, i) => l.concat(i ? TL(i) : 'Téléphone'))))).id;
        egal(champs((await aucune(id, CV('Bourg-Exemple'), {adr1: -1})).L, 'adresse', 'tel'), ['12 rue Fictive | ' + TL(1), '14 rue Fictive | '], 'T12 rang devant les adresses, « N° » mis sur « Aucune », une commune changée : une autre maison, son téléphone n\'est pas gardé'); }
      { const un = await aucune((await neuve(p, 'un.csv', csv(RANGS.slice(0, 2)))).id, AD(['N°', 'Adresse'], ['1', '#N/A']), {adr1: -1}); egal(champs(un.L, 'adresse', 'tel'), ['1 ' + SAINES[0]], 'T12 rang devant les adresses, « N° » mis sur « Aucune », adresse en erreur : gardée entière'); dit(un.a, 'Pas lu dans ce tableau, donc gardé : téléphone.', 'T12 rang devant les adresses, adresse en erreur, aperçu'); }
      { const CD = x => AD(['Adresse', 'Adresse du domicile', 'Complément du domicile'], [x, '1 avenue Exemple', '2e étage']), un = await aucune((await neuve(p, 'un.csv', csv(CD('12 rue Fictive')))).id, CD('18 rue Fictive'), {dom2: -1}); egal(champs(un.L, 'adresse', 'domicile'), ['18 rue Fictive | 1 avenue Exemple'], 'T12 « Complément du domicile » sur « Aucune », une autre adresse : pas gardé');
        dit(un.a, 'ce que ce tableau ne donne pas n\'est pas gardé : « Complément du domicile ».', 'T12 « Complément du domicile » sur « Aucune », une autre adresse, aperçu'); }
      { const id = (await neuve(p, 'un.csv', csv(RANGS))).id; await aucune(id, NUS.slice(0, 2), {adr1: 2, adr2: -1}); r = await remettre(p, id, 'trois.csv', csv(NUS)); egal([prises(r.a, 'adr1', 'adr2'), champs(r.L, 'adresse', 'tel')], [[2, -1], NEUVES], 'T12 rang devant les adresses, « N° » mis sur « Aucune » sur un tableau d\'une ligne, puis le tableau entier : la colonne ne revient pas, tout est réparé'); }
      { const CT = AD(['Adresse', 'Contact'], ['12 rue Fictive', 'Nom Fictif']), id = (await neuve(p, 'un.csv', csv(CT))).id; for (const j of [-1, 2]) await aucune(id, CT, {nom: j}); await remettre(p, id, 'deux.csv', csv(CT.map(l => l.slice(0, 2)))); r = await remettre(p, id, 'trois.csv', csv(CT)); egal([prises(r.a, 'nom'), champs(r.L, 'nom')], [[2], ['Nom Fictif']], 'T12 « Contact » refusé, puis pris à la main, absent d\'un tableau puis de retour : repris'); }
      { const PC = AD(['Adresse', 'Propriétaire', 'Contact'], ['12 rue Fictive', 'Nom Fictif', 'Nom Exemple']), id = (await neuve(p, 'un.csv', csv(PC))).id; await aucune(id, PC, {nom: -1}); r = await remettre(p, id, 'trois.csv', csv(PC.map(l => [l[0], l[1], l[3]]))); egal([prises(r.a, 'nom'), champs(r.L, 'nom')], [[-1], ['Nom Fictif']], 'T12 « Propriétaire » mis sur « Aucune », puis parti : « Contact », déjà là, ne le remplace pas'); }
      { const TP = AD(['Adresse', 'Téléphone', 'Portable'], ['12 rue Fictive', TL(1), '06 39 98 00 01']), id = (await neuve(p, 'un.csv', csv(TP))).id, un = await aucune(id, TP, {tel: 3}); r = await remettre(p, id, 'trois.csv', csv(TP.map(l => l.slice(0, 3)))); egal([champs(un.L, 'tel'), prises(r.a, 'tel'), champs(r.L, 'tel')], [['06 39 98 00 01'], [2], [TL(1)]], 'T12 « Portable » choisi à la place de « Téléphone », puis parti : « Téléphone » n\'était pas refusé, il revient'); }
      { const RA = AD(['N° de rue', 'Adresse'], ['12', 'rue Fictive'], ['14', 'avenue Exemple']); for (const [quoi, T] of [['un tableau sans elle', RA.map(l => [l[0], l[2]])], ['une ligne sans numéro ni adresse', [RA[0], ['1', '', '#N/A'], RA[2]]]]){ const id = (await neuve(p, 'un.csv', csv(RA))).id;
        await aucune(id, RA, {adr1: -1}); await remettre(p, id, 'deux.csv', csv(T)); r = await remettre(p, id, 'trois.csv', csv(RA)); egal([prises(r.a, 'adr1', 'adr2'), champs(r.L, 'adresse')], [[-1, 2], ['12 rue Fictive', '14 avenue Exemple']], 'T12 « N° de rue » mis sur « Aucune », puis ' + quoi + ' : l\'adresse gardée ne fait pas revenir la colonne'); } }
      { const LD = AD(['N°', 'Adresse'], ['1', 'Hameau Fictif'], ['2', 'Lieu-dit Fictif']), id = (await neuve(p, 'un.csv', csv(LD))).id; await aucune(id, LD, {adr1: -1}); r = await remettre(p, id, 'trois.csv', csv(LD.concat([['3', '3', 'Ferme Fictive']]))); egal([prises(r.a, 'adr1', 'adr2'), champs(r.L, 'adresse')], [[-1, 2], ['1 Hameau Fictif', '2 Lieu-dit Fictif', 'Ferme Fictive']], 'T12 « N° » mis sur « Aucune », aucune adresse n\'a de numéro : la colonne ne revient pas'); }
      /* l'autre colonne du champ change de nom : la colonne refusée ne revient pas ; la seconde étude est de la v1.7.8, qui n'écrivait pas les refus */
      for (const [h, k, c, T, U, att] of [
        ['Section', 'refSec', 'refCad', AD(['Adresse', 'Section', 'Parcelle'], ['12 rue Fictive', 'AB', '259']), AD(['Adresse', 'Section', 'N° de parcelle'], ['12 rue Fictive', 'AB', '259'], ['14 rue Fictive', 'AB', '260']), ['AB 259', '260']],
        ['Complément d\'adresse', 'adr2', 'adresse', AD(['Adresse', 'Complément d\'adresse'], ['12 rue Fictive', '2e étage']), AD(['Adresse du bien', 'Complément d\'adresse'], ['12 rue Fictive', '2e étage'], ['14 rue Fictive', 'Bât. A']), ['12 rue Fictive 2e étage', '14 rue Fictive']]]){
        const id = (await neuve(p, 'un.csv', csv(T))).id; await aucune(id, T, {[k]: -1}); if (k === 'adr2') await ancienne();
        r = await remettre(p, id, 'trois.csv', csv(U)); egal([prises(r.a, k), champs(r.L, c)], [[-1], att], 'T12 « ' + h + ' » sur « Aucune », puis l\'autre colonne change de nom : elle ne revient pas');
      }
      /* colonne mise sur « Aucune » alors qu'elle est encore au tableau : sa valeur reste au dossier, l'aperçu la nomme, elle ne revient pas */
      for (const [quoi, t, k, att, gardees] of [
        ['« Bâtiment », « Section » et « Complément du domicile »', AD(['Bâtiment', 'Adresse', 'Section', 'Parcelle', 'Adresse du domicile', 'Complément du domicile'], ['Bât. A', '12 rue Fictive', 'AB', '259', '1 avenue Exemple', '2e étage']), ['adr1', 'refSec', 'dom2'], ['Bât. A 12 rue Fictive | AB 259 | 1 avenue Exemple 2e étage'], '« Bâtiment », « Section », « Complément du domicile »'],
        ['« Complément d\'adresse »', AD(['Adresse', 'Complément d\'adresse'], ['12 rue Fictive', '2e étage'], ['14 rue Fictive', '']), ['adr2'], ['12 rue Fictive 2e étage |  | ', '14 rue Fictive |  | '], '« Complément d\'adresse »'],
        ['« N° voie »', AD(['N° voie', 'Voie'], ['12', 'rue Fictive'], ['14', '8 mai 1945 (rue du)']), ['adr1'], ['12 rue Fictive |  | ', '14 8 mai 1945 (rue du) |  | '], '« N° voie »'],
        ['« Complément », vide partout', AD(['Adresse', 'Complément'], ['12 rue Fictive', '']), ['adr2'], ['12 rue Fictive |  | '], '']]){
        await choisir(p, 'un.csv', csv(t)); if (t[0][1] === 'Bâtiment'){ await regler(p, '[data-imp="map"][data-k="adr1"]', 1); await regler(p, '[data-imp="map"][data-k="adr2"]', 2); }
        const id = await creer(p), un = await aucune(id, t, k.reduce((o, x) => Object.assign(o, {[x]: -1}), {})); r = await remettre(p, id, 'trois.csv', csv(t));
        egal([champs(un.L, 'adresse', 'refCad', 'domicile'), champs(r.L, 'adresse', 'refCad', 'domicile'), prises(r.a, ...k)], [att, att, k.map(() => -1)], 'T12 ' + quoi + ', sur « Aucune » et encore au tableau : la valeur reste, la colonne ne revient pas');
        for (const a of [un.a, r.a]) if (gardees) dit(a, 'Pas lu dans ce tableau, donc gardé : ' + gardees + '.', 'T12 ' + quoi + ', sur « Aucune », aperçu'); else tait(a, /donc gardé/, 'T12 ' + quoi + ', sur « Aucune » : rien à dire');
      }
    });

    /* T5 : dossier créé à la main, puis retrouvé */
    const aLaMain = async (num, adr, com) => { await C.etudeEtDossier(p, {adresse: adr}); return p.evaluate(async ([n, c]) => { const T = window.__VT, v = T.S.visites[0]; v.numero = n; v.commune = c; await T.DB.put('visites', v); return v.etudeId; }, [num, com]); };
    await scenario('T5', async () => {
      const accueil = async () => { await page(p, '#/'); await p.waitForSelector('[data-act="etude-new"]'); };
      const N0 = 'N° de dossier', T1 = [[N0, 'Adresse', 'Propriétaire'], ['5', '12 rue Fictive', 'Nom Fictif']];
      await accueil(); let id = await aLaMain('5', '12 rue Fictive', V), r;
      for (const k of ['une', 'deux', 'trois']){ r = await remettre(p, id, k + '.csv', csv(T1)); egal(champs(r.L, 'adresse', 'commune', 'nom'), ['12 rue Fictive | ' + V + ' | Nom Fictif'], 'T5 colonne « Commune » absente, mise à jour ' + k + ' : commune saisie gardée'); }
      const T2 = [[N0, 'Adresse', 'Commune'], ['5', '', '']], T3 = [T2[0], ['5', '14 rue Fictive', 'Autre-Exemple']];
      for (const k of ['quatre', 'cinq']){ r = await remettre(p, id, k + '.csv', csv(T2)); egal(champs(r.L, 'adresse', 'commune'), [' | ' + V], 'T5 cases vides, mise à jour ' + k + ' : commune saisie gardée, adresse du tableau effacée comme aujourd\'hui'); }
      r = await remettre(p, id, 'six.csv', csv(T3)); egal(champs(r.L, 'adresse', 'commune'), ['14 rue Fictive | Autre-Exemple'], 'T5 valeurs données : prises');
      r = await remettre(p, id, 'sept.csv', csv(T2)); egal(champs(r.L, 'adresse', 'commune'), [' | '], 'T5 ensuite, le tableau donne l\'adresse et la commune : une case vide les efface');
      /* adresse saisie, case vide aux trois mises à jour, puis valeur donnée */
      await accueil(); id = await aLaMain('5', '12 rue Fictive', V);
      for (const k of ['une', 'deux', 'trois']){ r = await remettre(p, id, k + '.csv', csv(T2)); egal(champs(r.L, 'adresse', 'commune'), ['12 rue Fictive | ' + V], 'T5 cases vides, mise à jour ' + k + ' : adresse et commune saisies gardées'); }
      await accueil(); id = await aLaMain('5', '12 rue Fictive', V); r = await remettre(p, id, 'autre.csv', csv([T2[0].slice(0, 2), ['5', '40 rue du Modèle']])); egal(champs(r.L, 'adresse', 'commune'), ['40 rue du Modèle | ' + V], 'T5 témoin : autre adresse, colonne « Commune » absente : commune saisie gardée, comme aujourd\'hui');
      /* le tableau donne une autre commune sans adresse, ou une autre adresse sans commune : la saisie reste, plusieurs fois */
      for (const [quoi, L, att] of [['colonne « Adresse » absente, la commune change', ['Autre-Exemple', 'Autre-Exemple', 'Troisième-Exemple'].map(c => [[N0, 'Commune'], ['5', c]]), ['12 rue Fictive | Autre-Exemple', '12 rue Fictive | Autre-Exemple', '12 rue Fictive | Troisième-Exemple']],
        ['adresse vide, la commune change', ['Autre-Exemple', 'Autre-Exemple', 'Troisième-Exemple'].map(c => [T2[0], ['5', '', c]]), ['12 rue Fictive | Autre-Exemple', '12 rue Fictive | Autre-Exemple', '12 rue Fictive | Troisième-Exemple']],
        ['commune vide, l\'adresse change', ['14 rue Fictive', '14 rue Fictive', '16 rue Fictive'].map(a => [T2[0], ['5', a, '']]), ['14 rue Fictive | ' + V, '14 rue Fictive | ' + V, '16 rue Fictive | ' + V]]]){
        await accueil(); id = await aLaMain('5', '12 rue Fictive', V); const vus = []; for (const t of L){ r = await remettre(p, id, 'suivant.csv', csv(t)); vus.push(champs(r.L, 'adresse', 'commune')[0]); }
        egal(vus, att, 'T5 ' + quoi + ', trois mises à jour : la saisie reste'); tait(r.a, /n'est pas gardé/, 'T5 ' + quoi + ' : rien n\'est dit perdu');
      }
      /* retrouvé avec la v1.7.8 : la case du tableau était vide, la saisie était restée, sans marque au dossier */
      r = await neuve(p, 'ancien.csv', csv([T2[0], ['5', '12 rue Fictive', ''], ['6', '14 rue Fictive', V]]));
      await p.evaluate(async c => { const T = window.__VT, v = T.S.visites[0]; v.commune = c; await T.DB.put('visites', v); }, V);
      r = await remettre(p, r.id, 'une.csv', csv([T2[0], ['5', '12 rue Fictive', ''], ['6', '14 rue Fictive', '']])); egal(champs(r.L, 'numero', 'commune'), ['5 | ' + V, '6 | '], 'T5 dossier retrouvé avant m246 : commune saisie gardée ; dossier du tableau : la case vide efface');
    });

    /* T6 : numéros en double */
    await scenario('T6', async () => {
      const H = ['N° de dossier', 'Adresse', 'Commune', 'Propriétaire'], l = (n, a, q) => [n, a, V, q];
      const D = [H, l('12', '12 rue Fictive', 'Nom Maison'), l('12', '14 rue Fictive', 'Nom Appartement'), l('15', '20 rue Fictive', 'Nom Seul')];
      const voir = L => champs(L, 'numero', 'adresse', 'nom', 'observations', 'absentDernierImport');
      const debut = async quoi => { const r = await neuve(p, 'doubles.csv', csv(D)); await travail(p, '12 rue Fictive', quoi || {visite: true, anomalie: true, signe: true, croquis: true}); return r; };
      let r = await debut(); dit(r.a, 'Attention : 1 numéro apparaît plusieurs fois : 12.', 'T6 création, aperçu'); egal(r.L.length, 3, 'T6 création : trois dossiers'); let id = r.id;
      const vid = r.L[0].id, A1 = '12 | 12 rue Fictive | Nom Maison | Notes de 12 rue Fictive | ', A2 = '12 | 14 rue Fictive | Nom Appartement |  | ', A3 = '15 | 20 rue Fictive | Nom Seul |  | ';
      r = await remettre(p, id, 'pareil.csv', csv(D)); egal(voir(r.L), [A1, A2, A3], 'T6 même tableau : rien ne bouge'); dit(r.a, '0 nouveau dossier, 3 dossiers mis à jour.', 'T6 même tableau, comptes'); tait(r.a, /mêmes adresses/, 'T6 même tableau : rien à vérifier');
      r = await remettre(p, id, 'inverse.csv', csv([H, D[2], D[1], D[3]])); egal(voir(r.L), [A2, A1, A3], 'T6 lignes inversées : chacun garde son adresse, son propriétaire et ses notes');
      egal(r.L[1] && [r.L[1].id, r.L[1].constat && r.L[1].constat.observations], [vid, 'Constat de 12 rue Fictive'], 'T6 lignes inversées : constat signé au bon dossier, inchangé');
      r = await remettre(p, id, 'corrige.csv', csv([H, l('12', '14 rue Fictives', 'Nom Appartement'), l('12', '12 rue Fictives', 'Nom Maison'), D[3]]));
      egal(voir(r.L), ['12 | 14 rue Fictives | Nom Appartement |  | ', '12 | 12 rue Fictives | Nom Maison | Notes de 12 rue Fictive | ', A3], 'T6 lignes inversées et adresses corrigées d\'une lettre : chacun garde ses données');
      r = await debut(); id = r.id; r = await remettre(p, id, 'plus.csv', csv([H, l('12', '16 rue Fictive', 'Nom Trois'), D[2], D[1], D[3]]));
      egal(voir(r.L), ['12 | 16 rue Fictive | Nom Trois |  | ', A2, A1, A3], 'T6 une ligne de plus : nouveau dossier'); dit(r.a, '1 nouveau dossier, 3 dossiers mis à jour.', 'T6 une ligne de plus, comptes');
      r = await debut(); id = r.id; r = await remettre(p, id, 'moins.csv', csv([H, D[2], D[3]])); egal(voir(r.L), [A2, A3, A1.slice(0, -1) + ' true'], 'T6 une ligne de moins : l\'autre dossier est absent du tableau, rien ne change chez lui'); dit(r.a, '0 nouveau dossier, 2 dossiers mis à jour, 1 dossier absent du nouveau tableau', 'T6 une ligne de moins, comptes');
      /* l'adresse d'un dossier visité n'est pas remplacée par celle qu'un autre dossier du même numéro porte déjà */
      r = await debut(); id = r.id; r = await remettre(p, id, 'pris.csv', csv([H, D[2], l('12', '14 rue Fictive', 'Nom Étage'), D[3]]));
      egal(voir(r.L), [A2, '12 | 14 rue Fictive | Nom Étage |  | ', A3, A1.slice(0, -1) + ' true'], 'T6 deux lignes à l\'adresse d\'un autre dossier : le dossier visité garde la sienne');
      /* même adresse, deux propriétaires, lignes inversées */
      const M = [H, l('7', '30 rue Fictive', 'Nom Rez'), l('7', '30 rue Fictive', 'Nom Étage')]; r = await neuve(p, 'memes.csv', csv(M)); await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee'; v.observations = 'Notes du rez'; await T.DB.put('visites', v); });
      r = await remettre(p, r.id, 'memes-inverse.csv', csv([H, M[2], M[1]])); egal(champs(r.L, 'nom', 'observations'), ['Nom Étage | ', 'Nom Rez | Notes du rez'], 'T6 même adresse, lignes inversées : chacun garde son propriétaire et ses notes');
      /* plusieurs numéros en double : trois nommés au plus */
      const mult = n => [H].concat(...n.map(x => [l(x, x + ' rue Fictive', ''), l(x, x + ' bis rue Fictive', '')]));
      dit(await choisir(p, 'deux.csv', csv(mult(['12', '15']))), 'Attention : 2 numéros apparaissent plusieurs fois : 12 et 15.', 'T6 deux numéros en double');
      dit(await choisir(p, 'cinq.csv', csv(mult(['1', '2', '3', '4', '5']).concat([l('1', '1 ter rue Fictive', '')]))), 'Attention : 5 numéros apparaissent plusieurs fois : 1, 2, 3 et 2 autres.', 'T6 cinq numéros en double, dont un trois fois');
      dit(await choisir(p, 'zeros.csv', csv([H, l('0012', '12 rue Fictive', ''), l('12', '14 rue Fictive', ''), l('12.0', '16 rue Fictive', '')])), 'Attention : 1 numéro apparaît plusieurs fois : 0012.', 'T6 « 0012 », « 12 » et « 12.0 », le même numéro à la mise à jour');
      tait(await choisir(p, 'sans.csv', csv([H, D[1], D[3]])), /plusieurs fois/, 'T6 sans double : l\'aperçu n\'en parle pas');
    });

    /* T8 : numéros refaits */
    const H8 = ['N°', 'Adresse', 'Commune', 'Propriétaire'], M8 = ['10', '12', '14', '16', '18', '20'].map((n, i) => [n + ' rue Fictive', V, 'Nom ' + (i + 1)]);
    const rang = l => [H8].concat(l.map((x, i) => [String(i + 1)].concat(x)));
    const terrain8 = async () => {   /* 1 et 6 jamais commencés ; 2 refus (statut seul), 3 visité et signé, 4 croquis, 5 fiche contact corrigée */
      const r = await neuve(p, 'rangs.csv', csv(rang(M8))); await travail(p, '12 rue Fictive', {statut: 'refus'}); await travail(p, '14 rue Fictive', {visite: true, signe: true}); await travail(p, '16 rue Fictive', {croquis: true}); await travail(p, '18 rue Fictive', {contact: true}); return r.id;
    };
    const ligne8 = (n, a, b) => 'N° ' + n + ' : ' + a + ' rue Fictive, ' + V + ' (dossier commencé), ' + b + ' rue Fictive, ' + V + ' (tableau)', REFAITS = 'Les numéros du tableau semblent avoir été refaits : n\'importez pas avant d\'avoir vérifié.';
    await scenario('T8', async () => {
      const id = await terrain8(), avant = await dossiers(p, id);
      let a = await choisir(p, 'inseree.csv', csv(rang([M8[0], ['11 rue Fictive', V, 'Nom Nouveau']].concat(M8.slice(1)))), id);
      egal(a && a.liste, [ligne8(2, '12', '11'), ligne8(3, '14', '12'), ligne8(4, '16', '14'), ligne8(5, '18', '16')], 'T8 maison insérée : les quatre dossiers commencés sont nommés, pas le n° 6 jamais commencé');
      dit(a, '1 nouveau dossier, 6 dossiers mis à jour.', 'T8 maison insérée, comptes'); dit(a, 'Vérifiez que ce sont bien les mêmes adresses :', 'T8 maison insérée'); dit(a, '4 dossiers déjà commencés changeraient d\'adresse', 'T8 maison insérée, phrase qui l\'annonce'); dit(a, REFAITS, 'T8 maison insérée');
      tait(a, /à la main/, 'T8 maison insérée : aucun dossier dit « saisi à la main »');
      await page(p, '#/e/' + id); await p.waitForSelector('.vrow'); egal(await dossiers(p, id), avant, 'T8 l\'opérateur annule : rien n\'a changé');
      a = await choisir(p, 'retiree.csv', csv(rang(M8.slice(1))), id); egal(a && a.liste, [ligne8(2, '12', '14'), ligne8(3, '14', '16'), ligne8(4, '16', '18'), ligne8(5, '18', '20')], 'T8 maison retirée'); dit(a, REFAITS, 'T8 maison retirée'); dit(a, '1 dossier absent', 'T8 maison retirée, comptes');
      a = await choisir(p, 'inverse.csv', csv(rang(M8.slice().reverse())), id); egal(a && a.liste, [ligne8(2, '12', '18'), ligne8(3, '14', '16'), ligne8(4, '16', '14'), ligne8(5, '18', '12')], 'T8 rangs inversés');
      /* une seule adresse vraiment corrigée : un seul dossier, au singulier, sans la phrase des numéros refaits */
      const un = rang(M8); un[2] = ['2', '12 bis rue Fictive', V, 'Nom 2']; un[1] = ['1', '10 bis rue Fictive', V, 'Nom 1'];
      a = await choisir(p, 'une.csv', csv(un), id); egal(a && a.liste, ['N° 2 : 12 rue Fictive, ' + V + ' (dossier commencé), 12 bis rue Fictive, ' + V + ' (tableau)'], 'T8 une adresse corrigée'); dit(a, 'Vérifiez que c\'est bien la même adresse :', 'T8 une adresse corrigée'); dit(a, '1 dossier déjà commencé changerait d\'adresse', 'T8 une adresse corrigée'); tait(a, /refaits/, 'T8 une adresse corrigée : numéros pas dits refaits');
      /* seule l'écriture change, ou l'ordre des lignes, ou le code postal de la commune : rien */
      const maj8 = rang(M8).map((l, i) => i ? [l[0], '  ' + l[1].toUpperCase().replace(' RUE', '  RUÉ').replace('É', 'E') + ' ', '99000 VILLE-EXEMPLE', l[3]] : l);
      a = await choisir(p, 'ecriture.csv', csv(maj8), id); egal(a && a.liste, [], 'T8 majuscules, espaces et code postal : rien n\'est listé'); tait(a, /mêmes? adresses?|refaits|commencé/, 'T8 majuscules, espaces et code postal : l\'aperçu n\'en parle pas');
      const lig = rang(M8); a = await choisir(p, 'ordre.csv', csv([H8].concat(lig.slice(1).reverse())), id); egal(a && a.liste, [], 'T8 ordre des lignes inversé, mêmes numéros : rien n\'est listé');
      a = await choisir(p, 'autre-commune.csv', csv(rang(M8.map((l, i) => i === 2 ? [l[0], 'Autre-Exemple', l[2]] : l))), id); egal(a && a.liste, ['N° 3 : 14 rue Fictive, ' + V + ' (dossier commencé), 14 rue Fictive, Autre-Exemple (tableau)'], 'T8 commune différente : le dossier signé est nommé');
      /* confirmé : le lien reste le numéro, le travail du terrain et le constat signé ne bougent pas */
      const r = await remettre(p, id, 'inseree.csv', csv(rang([M8[0], ['11 rue Fictive', V, 'Nom Nouveau']].concat(M8.slice(1)))));
      egal(r.L.slice(0, 6).map((v, i) => [v.id === avant[i].id, v.statut === avant[i].statut, E(v.constat) === E(avant[i].constat), v.observations === avant[i].observations, E(v.contact) === E(avant[i].contact)]), avant.map(() => [true, true, true, true, true]), 'T8 confirmé : statut, constat, notes et fiche contact inchangés');
      /* à côté d'un dossier créé à la main : les deux sortes, chacune avec ses mots et son conseil */
      await page(p, '#/'); await p.waitForSelector('[data-act="etude-new"]'); const id2 = await aLaMain('2', '30 rue Fictive', V);
      a = await choisir(p, 'main.csv', csv(rang(M8)), id2); egal(a && a.liste, ['N° 2 : 30 rue Fictive, ' + V + ' (saisi à la main), 12 rue Fictive, ' + V + ' (tableau)'], 'T8 témoin : dossier créé à la main'); dit(a, 'Modifier le numéro ou l\'adresse', 'T8 témoin : conseil du dossier créé à la main'); tait(a, /commencé/, 'T8 témoin : aucun dossier dit commencé');
      await maj(p); await travail(p, '14 rue Fictive', {anomalie: true}); await p.locator('[data-act="v-new"]').first().click(); await p.waitForFunction(() => /^m-(num|adr)$/.test((document.activeElement || {}).id)); await p.fill('#m-num', '7'); await p.fill('#m-adr', '40 rue Fictive'); await p.fill('#m-com', V); await p.click('#modal-root .m-foot .btn.primary'); /* sa page s'ouvre après l'enregistrement */
      await p.waitForFunction(() => { const S = window.__VT.S, v = S.visites.find(v => v.numero === '7'); return !!v && S.route.vid === v.id && location.hash.endsWith(v.id); });
      a = await choisir(p, 'deux-sortes.csv', csv(rang([M8[0], M8[1], ['11 rue Fictive', V, 'Nom Nouveau']].concat(M8.slice(2)))), id2);
      egal(a && a.liste.slice().sort(), ['N° 3 : 14 rue Fictive, ' + V + ' (dossier commencé), 11 rue Fictive, ' + V + ' (tableau)', 'N° 7 : 40 rue Fictive, ' + V + ' (saisi à la main), 20 rue Fictive, ' + V + ' (tableau)'], 'T8 les deux sortes dans la même liste');
      dit(a, 'Modifier le numéro ou l\'adresse', 'T8 les deux sortes : conseil du dossier créé à la main'); R.ok(!!a && /dans le tableau/.test(a.resume), 'T8 les deux sortes : conseil des dossiers du tableau'); dit(a, REFAITS, 'T8 les deux sortes');
    });

    /* T9 : ligne des en-têtes */
    await scenario('T9', async () => {
      const L = [['N° de dossier', 'Adresse', 'Commune', 'Propriétaire'], ['1', '12 rue Fictive', V, 'Nom Un'], ['2', '14 rue Fictive', V, 'Nom Deux'], ['3', '16 rue Fictive', V, 'Nom Trois']];
      const t1 = ['Contrôles de raccordement'], t2 = ['Commune de Ville-Exemple', '', 'Année', '2026'];
      const passe = async (quoi, un, deux, att) => {
        let r = await neuve(p, 'un.xlsx', classeur(un)); r = await remettre(p, r.id, 'deux.xlsx', classeur(deux));
        egal(r.a && [r.a.rangee, r.a.pret], [att, true], 'T9 ' + quoi + ' : ligne des en-têtes'); dit(r.a, '0 nouveau dossier, 3 dossiers mis à jour.', 'T9 ' + quoi); egal(champs(r.L, 'numero', 'adresse', 'nom', 'absentDernierImport'), ['1 | 12 rue Fictive | Nom Un | ', '2 | 14 rue Fictive | Nom Deux | ', '3 | 16 rue Fictive | Nom Trois | '], 'T9 ' + quoi + ' : dossiers');
      };
      await passe('titre ajouté', L, [t1].concat(L), 1); await passe('titre retiré', [t1].concat(L), L, 0); await passe('deux lignes de titre, dont une ressemble à des en-têtes', L, [t2, t1].concat(L), 2);
      await passe('deux titres retirés', [t1, t1].concat(L), L, 0); await passe('témoin : même place', [t1].concat(L), [t1].concat(L), 1);
      await passe('titre retiré et en-têtes récrits', [t1].concat(L), [['Dossier', 'Rue', 'Ville', 'Nom']].concat(L.slice(1)), 0);
      /* en-têtes réglés à la main la première fois : la détection prend la ligne de titre « Commune de… » */
      const Z = [t2].concat(L); await choisir(p, 'main.xlsx', classeur(Z)); const a = await regler(p, '[data-imp="header"]', 1); egal(a && a.pret, true, 'T9 en-têtes réglés à la main'); const id = await creer(p);
      let r = await remettre(p, id, 'main2.xlsx', classeur(Z)); egal(r.a && r.a.rangee, 1, 'T9 réglés à la main, même tableau : le réglage reste');
      r = await remettre(p, id, 'main3.xlsx', classeur([t1].concat(Z))); egal(r.a && r.a.rangee, 2, 'T9 réglés à la main, titre ajouté : les en-têtes sont suivis'); dit(r.a, '0 nouveau dossier, 3 dossiers mis à jour.', 'T9 réglés à la main, titre ajouté');
      r = await choisir(p, 'main4.xlsx', classeur(L), id); egal(r && r.rangee, 0, 'T9 réglés à la main, titre retiré'); egal(await regler(p, '[data-imp="header"]', 1).then(x => x.rangee), 1, 'T9 à la mise à jour, la ligne se règle toujours à la main');
    });

    /* T10 : cases en erreur */
    await scenario('T10', async () => {
      const H = ['N° de dossier', 'Adresse', 'Commune', 'Propriétaire', 'Téléphone', 'Mail', 'Date de visite', 'Date de la demande'], K = ['numero', 'adresse', 'commune', 'nom', 'tel', 'mail', 'rdv', 'demande'], lig = i => [String(i), (10 + 2 * i) + ' rue Fictive', V, 'Nom ' + i, '06 39 98 00 0' + i, 'n' + i + '@exemple.org', '18/11/2026', '05/01/2026'];
      const bon = [H].concat([1, 2, 3, 4, 5, 6, 7, 8].map(lig)), faux = bon.map(l => l.slice()), e = {e: '#N/A'};
      for (let k = 1; k < 8; k++) faux[k][k] = e;   /* une erreur par colonne, du dossier 1 (adresse) au dossier 7 (date de la demande) */
      faux[8][3] = 'N/A'; const txt = faux.map(l => l.map(c => c === e ? '#N/A' : c));
      const vide = bon.slice(1).map((l, i) => l.map((c, j) => i < 7 && j === i + 1 ? '' : i === 7 && j === 3 ? 'N/A' : c).join(' | ')), plein = bon.slice(1).map((l, i) => l.map((c, j) => i === 7 && j === 3 ? 'N/A' : c).join(' | '));
      for (const [ext, f] of [['xlsx', classeur(faux)], ['xls', classeur(faux, 'biff8')], ['ods', await ods(faux)], ['fods', fods(faux)], ['csv', csv(txt)]]){
        let r = await neuve(p, 'erreurs.' + ext, f); egal(champs(r.L, ...K), vide, 'T10 .' + ext + ', création : cases en erreur lues vides, « N/A » reste');
        dit(r.a, '7 cases en erreur dans le tableau (#N/A), lues vides : lignes 2, 3, 4 et 4 autres.', 'T10 .' + ext + ', création, aperçu');
        egal(r.L[2] && r.L[2].excel[3], ['Propriétaire', ''], 'T10 .' + ext + ' : valeur du tableau vide aussi');
        r = await neuve(p, 'bon.csv', csv(bon)); r = await remettre(p, r.id, 'erreurs.' + ext, f); egal([champs(r.L, ...K), r.L.map(v => v.excel.map(x => x[1]).join(' | '))], [plein, plein], 'T10 .' + ext + ', mise à jour : l\'information déjà au dossier est gardée, dans les valeurs du tableau aussi');
        dit(r.a, '7 cases en erreur dans le tableau (#N/A), lues vides : lignes 2, 3, 4 et 4 autres. L\'information déjà au dossier est gardée, sauf si l\'adresse n\'est plus la même.', 'T10 .' + ext + ', mise à jour, aperçu'); tait(r.a, /mêmes? adresses?|donc gardé/, 'T10 .' + ext + ', mise à jour : ni adresse à vérifier, ni colonne absente');
      }
      /* noms des erreurs, singulier, erreurs françaises d'un CSV ; « Demande du » du constat ne montre plus l'erreur */
      dit(await choisir(p, 'une.xlsx', classeur([H, lig(1), lig(2).map((c, j) => j === 7 ? {e: '#REF!'} : c)])), '1 case en erreur dans le tableau (#REF!), lue vide : ligne 3.', 'T10 une seule erreur');
      dit(await choisir(p, 'noms.csv', csv([H, lig(1).map((c, j) => j === 3 ? '#VALEUR!' : c), lig(2).map((c, j) => j === 3 ? '#NOM?' : c), lig(3), lig(4).map((c, j) => j === 4 ? 'Err:502' : c)])), '3 cases en erreur dans le tableau (#VALEUR!, #NOM?, Err:502), lues vides : lignes 2, 3 et 5.', 'T10 noms des erreurs d\'un CSV');
      dit(await choisir(p, 'libre.csv', csv([H, lig(1).map((c, j) => j === 3 ? '#MACRO?' : c), lig(2).map((c, j) => j === 3 ? '#N/D' : c)])), '2 cases en erreur dans le tableau (#MACRO?, #N/D), lues vides : lignes 2 et 3.', 'T10 noms des erreurs d\'un CSV de LibreOffice');
      dit(await choisir(p, 'autre.ods', await ods([H, lig(1).map((c, j) => j === 3 ? {e: '#NV'} : c)])), '1 case en erreur dans le tableau (#NV), lue vide : ligne 2.', 'T10 .ods : une erreur reste une erreur, quel que soit son nom');
      for (const sans of ['string', 'float']) dit(await choisir(p, 'ancien.ods', await ods([H, lig(1).map((c, j) => j === 3 ? {e: '#DIV/0!', sans} : c), lig(2)])), '1 case en erreur dans le tableau (#DIV/0!), lue vide : ligne 2.',
        'T10 .ods sans marque d\'erreur, ' + (sans === 'float' ? 'nombre 0 (OpenOffice)' : 'texte (ancien format de LibreOffice)'));
      /* erreur dans le titre : hors des dossiers ; case fusionnée en erreur : gardée pour chaque dossier couvert */
      tait(await choisir(p, 'titre.xlsx', classeur([['Contrôles', e], H, lig(1), lig(2)])), /en erreur/, 'T10 erreur dans une ligne de titre : l\'aperçu n\'en parle pas');
      const fu = [H, lig(1), lig(2), lig(3)]; let g = await neuve(p, 'bon.csv', csv(fu)); fu[1][2] = {e: '#N/A', l: 3}; fu[2][2] = fu[3][2] = X;
      g = await remettre(p, g.id, 'fusion.xlsx', classeur(fu)); egal(champs(g.L, 'commune'), [V, V, V], 'T10 case fusionnée en erreur : l\'information des trois dossiers est gardée');
      const r = await neuve(p, 'demande.xlsx', classeur([H, lig(1).map((c, j) => j === 7 ? {e: '#VALUE!'} : c)])); await page(p, '#/e/' + r.id + '/v/' + (r.L[0] || {}).id + '/constat'); await p.waitForSelector('[data-cf="demande"]'); egal(await p.inputValue('[data-cf="demande"]'), '', 'T10 « Demande du » du constat : vide, pas « #VALUE! »');
      tait(await choisir(p, 'sans.csv', csv(bon)), /en erreur/, 'T10 sans erreur : l\'aperçu n\'en parle pas');
      tait(await choisir(p, 'typee.xlsx', classeur([H, lig(1).map((c, j) => j === 3 ? '#N/A' : c)])), /en erreur/, 'T10 classeur : « #N/A » tapé en texte n\'est pas une erreur');
    });

    /* ---- T13 : tableau exporté par l'application (vrais exports : etudeCsv, recapXlsx), complété au bureau ou non, puis redonné ---- */
    const BE = '99100 Bourg-Exemple', AE = '99200 Autre-Exemple', NE = '99300 Nouvel-Exemple', SIG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
    const H13 = ['N° de dossier', 'Adresse', 'Complément d\'adresse', 'Commune', 'Propriétaire', 'Téléphone', 'Mail', 'Adresse du domicile', 'Ville du domicile', 'Date de visite', 'Date de la demande', 'Section', 'Parcelle', 'Type de propriété', 'Nombre de logements', 'Étage'];
    const M13 = [H13, ['0001', '12 rue Fictive', 'Bâtiment B', V, 'Nom Un', '06 39 98 00 01', 'un@exemple.org', '3 allée Imaginaire', BE, '18/11/2026', '05/01/2026', 'AB', '0259', 'Maison individuelle', '1', 'RDC'],
      ['0002', '14 rue Fictive', '', V, 'Nom Deux', '', '', '5 allée Imaginaire', BE, '19/11/2026 à 09h30', '06/01/2026', 'AB', '260', 'Immeuble', '4', '1er'],
      ['0003', '16 rue Fictive', '', V, 'Nom Trois', '0639980003', 'trois@exemple.org', '', '', '20/11/2026', '', 'AB', '261', '', '', ''],
      ['0004', '18 rue Fictive', '', V, 'Nom Quatre', '06 39 98 00 04', '', '9 allée Imaginaire', BE, '21/11/2026', '07/01/2026', 'AC', '12', '', '2', ''],
      ['0005', '20 rue Fictive', '', V, 'Nom Cinq', '', '', '11 allée Imaginaire', BE, '', '', '', '', '', '', '2e'], ['0006', '22 rue Fictive', '', V, 'Nom Six', '', '', '', '', '22/11/2026', '', '', '', '', '', '']];
    /* sur un dossier de l'étude ouverte, choisi par son numéro ou son propriétaire */
    const sur = (n, f, o) => p.evaluate(async ([n, f, o]) => { const T = window.__VT, v = T.S.visites.find(x => x.numero === n || x.nom === n); await (new Function('v', 'o', 'T', 'return (async () => {' + f + '})()'))(v, o, T); await T.DB.put('visites', v); await T.flushSaves(); }, [n, f, o || null]);
    const anoms = (n, k) => sur(n, 'for (let i = 1; i <= o; i++){ const t = new Date(Date.UTC(2026, 10, 2, 8, i)).toISOString(), a = {id: \'a\' + i + \'-\' + v.id, visiteId: v.id, etudeId: v.etudeId, reseau: i % 2 ? \'EU\' : \'EP\', observation: \'Anomalie \' + i + \' de \' + v.nom, preconisation: \'Reprendre ; « \' + i + \' »\', localisation: \'\', photos: [], createdAt: t, updatedAt: t}; T.S.anoms.push(a); await T.DB.put(\'anomalies\', a); }', k);
    const visite = n => sur(n, 'v.statut = \'visitee\'; v.dateVisite = \'2026-11-02\'; v.observations = \'Notes du \' + v.numero;');
    const ouvrir = async id => { await page(p, '#/e/' + id); await p.waitForFunction(id => { const S = window.__VT.S; return S.etude && S.etude.id === id && S.route.name !== 'update' && document.querySelector('.vrow'); }, id); };
    const nouveau = async (num, adr) => { await p.locator('[data-act="v-new"]').first().click(); await p.waitForFunction(() => /^m-(num|adr)$/.test((document.activeElement || {}).id)); await p.fill('#m-num', num); await p.fill('#m-adr', adr); await p.fill('#m-com', V); await p.click('#modal-root .m-foot .btn.primary');
      await p.waitForFunction(n => { const S = window.__VT.S, v = S.visites.find(v => v.numero === n); return !!v && S.route.vid === v.id && location.hash.endsWith(v.id); }, num); };
    const ecran = async (id, n, nom) => page(p, '#/e/' + id + '/v/' + (await p.evaluate(n => window.__VT.S.visites.find(v => v.numero === n).id, n)) + '/' + nom);
    const constat = async (id, n) => { await ecran(id, n, 'constat'); await p.locator('[data-act="c-nb"][data-row="wc"][data-d="1"]').first().click(); await p.waitForFunction(n => { const c = window.__VT.S.visites.find(v => v.numero === n).constat; return !!c && c.rows.find(r => r.id === 'wc').nb === '1'; }, n); };   /* commencé : un WC compté */
    const exporter = async (id, q) => { await ouvrir(id); return Buffer.from(await p.evaluate(q => { const T = window.__VT, a = [T.S.etude, T.S.visites, T.S.anoms]; return q === 'csv' ? T.etudeCsv(...a) : Array.from(new Uint8Array(T.recapXlsx(...a))); }, q)); };
    /* au bureau : le fichier est ouvert, f change ses lignes (la première : les en-têtes), il est enregistré (le CSV comme le fait Excel : Windows-1252, sans marque d'ordre) */
    const bureau = (buf, q, f) => { const wb = XLSX.read(q === 'csv' ? 'sep=;\n' + buf.toString('utf8').replace(/^\ufeff/, '') : buf, q === 'csv' ? {type: 'string', raw: true} : {type: 'buffer'}), n = wb.SheetNames[0], L = XLSX.utils.sheet_to_json(wb.Sheets[n], {header: 1, raw: false, defval: ''}), K = f(L) || L;
      if (q === 'csv') return Buffer.from(csvTxt(K, ';'), 'latin1'); wb.Sheets[n] = XLSX.utils.aoa_to_sheet(K); return Buffer.from(XLSX.write(wb, {type: 'array', bookType: 'xlsx'})); };
    /* o : numéro → colonne → valeur, écrite sur la première ligne du dossier (une case vidée ou en erreur, sur toutes) ; envers : les lignes dans l'autre sens */
    const envers = K => [K[0]].concat(K.slice(1).reverse());
    const saisir = o => L => Object.keys(o).forEach(n => { const l = L.filter((x, i) => i && x[0] === n); Object.keys(o[n]).forEach(h => { const j = L[0].indexOf(h), x = o[n][h]; if (j < 0) throw new Error('colonne absente : ' + h); l.slice(0, x && x !== '#N/A' ? 1 : l.length).forEach(y => { y[j] = x; }); }); });
    const ranger = o => o && typeof o === 'object' && !Array.isArray(o) ? Object.keys(o).sort().reduce((r, k) => { r[k] = ranger(o[k]); return r; }, {}) : o;
    /* ce qui a changé, hors date d'écriture : numéro → champ → nouvelle valeur (colonnes du tableau : les paires changées seulement) */
    const delta = (a, b) => ranger(b.reduce((o, v) => { const u = a.find(x => x.id === v.id) || {}; Object.keys(Object.assign({}, u, v)).forEach(k => { if (k === 'updatedAt' || E(ranger(u[k])) === E(ranger(v[k]))) return;
      (o[v.numero] = o[v.numero] || {})[k] = k === 'excel' ? v.excel.filter((x, i) => E(x) !== E((u.excel || [])[i])) : v[k] === undefined ? null : v[k]; }); return o; }, {}));
    const textes = async (n, fiche) => { const i = await p.evaluate(n => window.__VT.S.visites.findIndex(v => v.numero === n), n); return (await C.relevePdf(p, fiche ? {i, fiche: {photos: false}} : {i})).filter(x => x[0] === 't').map(x => x[4]); };
    const domicile = async (n, fiche) => (await textes(n, fiche)).filter(x => /allée/.test(x)).join(' | ');
    const colonnes = () => p.evaluate(() => window.__VT.S.etude.source.headers.join(' | '));
    const PARLE = /plusieurs fois|à la main|à la place|donc gardé|n'est pas gardé|mêmes? adresses?|commencé|en erreur/;
    /* étude complète : visites, anomalies, corrections de la fiche contact, constats commencé et signé, un dossier hors tableau, deux créés à la main */
    const etude13 = async () => {
      const {id} = await neuve(p, 'liste.csv', csv(M13)); await remettre(p, id, 'sans.csv', csv(M13.slice(0, 6)));
      await visite('0001'); await anoms('0001', 3); await visite('0003'); await anoms('0003', 2); await visite('0004'); await anoms('0004', 2); await anoms('0006', 1);
      await sur('0001', 'v.contact = {nom: \'Nom Un Corrigé\', tel: \'639989901\', rencontre: \'autre\', rNom: \'Voisin Fictif\', rQualite: \'Voisin\', rTel: \'06 39 98 99 02\'}; v.contactBase = {nom: \'Nom Un\', tel: \'06 39 98 00 01\'};');
      await sur('0002', 'v.contact = {domVille: o}; v.contactBase = {domVille: v.domVille};', AE); await sur('0003', 'v.contact = {domicile: \'7 allée Saisie \', domVille: o}; v.contactBase = {domicile: \'\', domVille: \'\'};', BE); await sur('0005', 'v.contact = {domIdem: true, domicile: \'13 allée Saisie\'}; v.contactBase = {domIdem: [v.domicile, v.domVille], domicile: v.domicile};');   /* saisi, puis « habite à l'adresse du branchement » coché */
      await constat(id, '0001'); await sur('0001', 'v.constat.demande = \'\'; v.constat.refCad = \'AB 259 et 262\'; Object.assign(v.constat.rows.find(r => r.id === \'wc\'), {raccord: \'EU_BRT\', conforme: \'oui\'});');   /* « Demande du » vidée par l'opérateur */
      await constat(id, '0004'); await sur('0004', 'v.constat.sigTech = v.constat.sigProp = o; await T.ACTIONS[\'c-lock\']();', SIG);
      await ouvrir(id); await nouveau('21', '40 rue Fictive'); await ouvrir(id); await nouveau('20', '42 rue Fictive'); await visite('21'); await anoms('21', 2); await sur('21', 'v.contact = {nom: \'Nom Saisi\', tel: \'06 39 98 00 21\', domicile: \'30 allée Saisie\', domVille: o}; v.contactBase = {nom: \'\', tel: \'\', domicile: \'\', domVille: \'\'};', BE); await constat(id, '20');
      await ouvrir(id); return {id, L: await dossiers(p, id)};
    };
    const HUIT = '0 nouveau dossier, 8 dossiers mis à jour.';

    /* a) redonné tel quel, deux fois, b) ou trié autrement au bureau : rien ne change, au dossier, au constat, à la fiche ni dans l'export d'après ; k) le tableau de la commune, redonné ensuite, est lu comme avant */
    await scenario('T13', async () => {
      const {id, L} = await etude13(), IMP = [['0001'], ['0004'], ['20'], ['0001', 1], ['0002', 1], ['0003', 1], ['0005', 1], ['21', 1]], imprimes = async () => { const o = {}; for (const [n, f] of IMP) o[(f ? 'fiche ' : 'constat ') + n] = await textes(n, f); return o; };
      R.ok(L.length === 8 && !!L.find(v => v.numero === '0004').constat.signeLe && L.find(v => v.numero === '0006').absentDernierImport && L.filter(v => v.manuel).length === 2, 'T13 étude de départ : huit dossiers, dont un signé, un hors tableau, deux créés à la main');
      const imp0 = await imprimes(), csv0 = (await exporter(id, 'csv')).toString(), col0 = await colonnes();
      const pareil = async (quoi, r) => { dit(r.a, '8 dossiers détectés.', quoi); dit(r.a, HUIT, quoi); tait(r.a, PARLE, quoi + ' : l\'aperçu n\'annonce rien'); R.ok(r.L.length === 8, quoi + ' : huit dossiers'); egal([delta(L, r.L), r.L.map(v => v.updatedAt)], [{}, L.map(v => v.updatedAt)], quoi + ' : aucun dossier changé ni réécrit'); const imp = await imprimes();
        egal(Object.keys(imp0).filter(k => E(imp[k]) !== E(imp0[k])), [], quoi + ' : fiches et constats identiques'); R.ok((await exporter(id, 'csv')).toString() === csv0 && (await colonnes()) === col0, quoi + ' : l\'export d\'après est le même, au caractère près'); };
      for (const q of ['csv', 'xlsx']) for (const fois of ['', ', une seconde fois']) await pareil('T13 ' + q + ' redonné tel quel' + fois, await remettre(p, id, 'export.' + q, await exporter(id, q)));
      await pareil('T13 CSV, lignes à l\'envers', await remettre(p, id, 'export.csv', bureau(await exporter(id, 'csv'), 'csv', envers)));
      await pareil('T13 CSV enregistré par Excel, zéros de tête ôtés (« 1 », « 259 »)', await remettre(p, id, 'export.csv', bureau(await exporter(id, 'csv'), 'csv', K => K.map(l => l.map(x => /^0\d+$/.test(x) ? String(+x) : x)))));
      await pareil('T13 CSV, dossiers mêlés (n° d\'anomalie, puis propriétaire)', await remettre(p, id, 'export.csv', bureau(await exporter(id, 'csv'), 'csv', K => { const j = K[0].indexOf('N° anomalie'), k = K[0].indexOf('Propriétaire'); return [K[0]].concat(K.slice(1).sort((a, b) => (b[j] < a[j]) - (b[j] > a[j]) || (b[k] > a[k]) - (b[k] < a[k]))); })));
      const F = ['numero', 'adresse', 'commune', 'nom', 'tel', 'mail', 'domicile', 'domVille', 'rdv', 'refCad', 'demande', 'typeProp', 'nbLog'], r = await remettre(p, id, 'sans.csv', csv(M13.slice(0, 6)));
      dit(r.a, '0 nouveau dossier, 5 dossiers mis à jour, 1 dossier absent du nouveau tableau (conservés et signalés).', 'T13 tableau de la commune redonné ensuite'); tait(r.a, /à la place|donc gardé|adresse/, 'T13 tableau de la commune redonné ensuite : ses colonnes sont reconnues'); egal(champs(r.L, ...F).sort(), champs(L, ...F).sort(), 'T13 tableau de la commune redonné ensuite : mêmes informations');
    });

    /* c) complété au bureau : seul change ce qui a été changé, correction de terrain gardée (et le rappel dit ce que donne le tableau), constat signé intact */
    for (const q of ['csv', 'xlsx']) await scenario('T13', async () => {
      const {id, L} = await etude13(), k = 'T13 ' + q + ' complété au bureau', imp4 = await textes('0004'), r = await remettre(p, id, 'export.' + q, bureau(await exporter(id, q), q, saisir({
        '0001': {'Téléphone': '06 39 98 77 01', 'Adresse du domicile': '31 allée Nouvelle - ' + NE, 'Tableau : Date de visite': '25/11/2026 à 14h00', 'Tableau : Parcelle': '0300'}, '0002': {'Propriétaire': 'Nom Deux Bis', 'Mail': 'deux@exemple.org', 'Adresse du domicile': '50 allée Changée - ' + NE},
        '0003': {'Téléphone': '01 99 00 00 03', 'Mail': '', 'Propriétaire': '#N/A', 'Tableau : Parcelle': '#N/A'}, '0004': {'Propriétaire': 'Nom Quatre Bis'}, '0005': {'Adresse du domicile': '60 allée Changée - ' + NE}, '0006': {'Téléphone': '06 39 98 00 06'},
        '20': {'Propriétaire': 'Nom Vingt', 'Adresse du domicile': '8 allée Nouvelle - ' + BE}, '21': {'Téléphone': '06 39 98 77 21', 'Adresse de la visite': '40 bis rue Fictive'}})));
      dit(r.a, HUIT, k); egal(r.a.liste, ['N° 21 : 40 rue Fictive, ' + V + ' (dossier commencé), 40 bis rue Fictive, ' + V + ' (tableau)'], k + ' : l\'adresse changée d\'un dossier commencé est montrée'); R.ok(r.L.length === 8, k + ' : huit dossiers');
      egal(delta(L, r.L), ranger({'0001': {tel: '06 39 98 77 01', domicile: '31 allée Nouvelle - ' + NE, domVille: '', rdv: '25/11/2026 à 14h00', refCad: 'AB 0300', excel: [['Date de visite', '25/11/2026 à 14h00'], ['Parcelle', '0300']]},
        '0002': {nom: 'Nom Deux Bis', mail: 'deux@exemple.org', domicile: '50 allée Changée - ' + NE, domVille: '', contact: {domicile: '5 allée Imaginaire - ' + AE}, contactBase: {domicile: '5 allée Imaginaire'}}, '0003': {tel: '01 99 00 00 03', mail: ''}, '0004': {nom: 'Nom Quatre Bis'},
        '0005': {domicile: '60 allée Changée - ' + NE, domVille: ''}, '0006': {tel: '06 39 98 00 06'}, '20': {nom: 'Nom Vingt', domicile: '8 allée Nouvelle - ' + BE}, '21': {tel: '06 39 98 77 21', adresse: '40 bis rue Fictive'}}), k + ' : rien d\'autre ne change');
      egal([await domicile('0001'), await domicile('0001', 1), await domicile('0002', 1), await domicile('0005', 1), await domicile('20'), await domicile('20', 1)], ['31 allée Nouvelle - ' + NE, '31 allée Nouvelle - ' + NE, '5 allée Imaginaire - ' + AE, '', '8 allée Nouvelle - ' + BE, '8 allée Nouvelle - ' + BE], k + ' : domicile imprimé, une seule ville');
      egal(await textes('0004'), imp4, k + ' : constat signé imprimé comme avant');
      for (const [n, c, x] of [['21', 'tel', '06 39 98 77 21'], ['0002', 'domicile', '50 allée Changée - ' + NE]]){ await ecran(id, n, 'contact'); const t = await p.locator('[data-ctwrap="' + c + '"] .ct-imp').first().innerText({timeout: 3000}).catch(() => 'aucun'); R.ok(t.replace(/\s+/g, ' ').indexOf('Le tableau a changé depuis votre correction : ' + x + ' Reprendre') === 0, k + ' : dossier ' + n + ', la fiche contact rappelle ce que donne le tableau : ' + t.replace(/\s+/g, ' ')); }
      egal(delta(r.L, (await remettre(p, id, 'export.' + q, await exporter(id, q))).L), {}, k + ', puis exporté et redonné : rien ne change');
    });

    /* d) deux vrais dossiers de même numéro et de même adresse, un troisième à ce numéro ailleurs ; f) plus de lignes dans la feuille « Anomalies » que dans la feuille « Visites » */
    for (const n of [1, 0]) await scenario('T13', async () => {
      const ligne = (num, adr, nom, tel) => H13.map((h, j) => j === 0 ? num : j === 1 ? adr : j === 3 ? V : j === 4 ? nom : j === 5 ? tel : j === 6 && nom === 'Nom D' ? 'd@exemple.org' : ''), k = 'T13 même numéro et même adresse, second dossier à ' + n + ' anomalie', QUATRE = '4 dossiers détectés. Attention : 1 numéro apparaît plusieurs fois : 7.';
      const {id} = await neuve(p, 'doubles.csv', csv([H13, ligne('7', '1 rue Fictive', 'Nom A', '06 39 98 00 07'), ligne('7', '1 rue Fictive', 'Nom B', ''), ligne('7', '5 rue Fictive', 'Nom D', ''), ligne('8', '2 rue Fictive', 'Nom C', '')])); await anoms('Nom A', 2); await anoms('Nom B', n); await anoms('Nom D', 2); await anoms('Nom C', 30);
      const L = await dossiers(p, id), j = 11, f = await exporter(id, 'csv');
      for (const [quoi, t] of [['tel quel', K => K], ['à l\'envers', envers], ['par anomalie', K => [K[0]].concat(K.slice(1).sort((a, b) => (a[j] > b[j]) - (a[j] < b[j]) || (a[3] < b[3]) - (a[3] > b[3])))]]){
        const r = await remettre(p, id, 'export.csv', bureau(f, 'csv', t)); dit(r.a, QUATRE, k + ', CSV ' + quoi); dit(r.a, '0 nouveau dossier, 4 dossiers mis à jour.', k + ', CSV ' + quoi); egal([r.L.length, delta(L, r.L)], [4, {}], k + ', CSV ' + quoi + ' : rien ne change'); }
      let r = await neuve(p, 'neuve.csv', f); dit(r.a, QUATRE, k + ', étude neuve'); egal(champs(r.L, 'numero', 'nom', 'tel'), ['7 | Nom A | 06 39 98 00 07', '7 | Nom B | ', '7 | Nom D | ', '8 | Nom C | '], k + ', étude neuve : quatre dossiers, chacun les siens');
      r = await remettre(p, id, 'export.csv', bureau(f, 'csv', K => { saisir({'8': {'Adresse de la visite': '2 bis rue Fictive'}})(K); return envers(K); })); egal([r.L.length, delta(L, r.L)], [4, {'8': {adresse: '2 bis rue Fictive'}}], k + ' : adresse corrigée sur la ligne « A1 » d\'un dossier de trente anomalies, puis lignes à l\'envers');
      r = await remettre(p, id, 'export.xlsx', bureau(await exporter(id, 'xlsx'), 'xlsx', saisir({'8': {'Téléphone': '06 39 98 00 08'}}))); dit(r.a, QUATRE, k + ', Excel'); egal([r.L.length, delta(L, r.L)], [4, {'8': {adresse: '2 bis rue Fictive', tel: '06 39 98 00 08'}}], k + ' : trente anomalies, la feuille « Visites » de l\'Excel est lue');
      r = await remettre(p, id, 'export.csv', bureau(f, 'csv', K => { K.forEach(l => { if (l[3] === 'Nom D' && l[j] === 'A1') l[4] = '06 39 98 00 09'; if (l[3] === 'Nom C' && /^A(2|10)$/.test(l[j])) l[5] = l[j].toLowerCase() + '@exemple.org'; }); return [K[0]].concat(K.slice(1).reverse().sort((a, b) => (a[j] > b[j]) - (a[j] < b[j]) || (a[3] > b[3]) - (a[3] < b[3]))); }));
      egal(champs(r.L, 'numero', 'nom', 'tel', 'mail').join(' ; '), '7 | Nom A | 06 39 98 00 07 |  ; 7 | Nom B |  |  ; 7 | Nom D | 06 39 98 00 09 | d@exemple.org ; 8 | Nom C |  | a2@exemple.org', k + ' : lignes triées par anomalie, téléphone ajouté sur une seule ligne, deux mails (celui de la ligne « A2 » avant celui de « A10 »)');
    });

    /* e) étude neuve créée depuis l'export, l) puis mise à jour par le même fichier complété */
    for (const q of ['csv', 'xlsx']) await scenario('T13', async () => {
      const {id} = await etude13(), f = await exporter(id, q), k = 'T13 étude neuve, ' + q; let r = await neuve(p, 'neuve.' + q, f); dit(r.a, '8 dossiers détectés.', k); tait(r.a, PARLE, k + ' : l\'aperçu n\'annonce rien');
      egal(champs(r.L, 'numero', 'adresse', 'commune', 'nom', 'tel', 'mail', 'domicile', 'domVille', 'rdv', 'refCad', 'demande', 'typeProp', 'nbLog'), ['0001 | 12 rue Fictive Bâtiment B | ' + V + ' | Nom Un Corrigé | 06 39 98 99 01 | un@exemple.org | 3 allée Imaginaire - ' + BE + ' |  | 18/11/2026 | AB 0259 | 05/01/2026 | Maison individuelle | 1',
        '0002 | 14 rue Fictive | ' + V + ' | Nom Deux |  |  | 5 allée Imaginaire - ' + AE + ' |  | 19/11/2026 à 09h30 | AB 260 | 06/01/2026 | Immeuble | 4', '0003 | 16 rue Fictive | ' + V + ' | Nom Trois | 06 39 98 00 03 | trois@exemple.org | 7 allée Saisie - ' + BE + ' |  | 20/11/2026 | AB 261 |  |  | ',
        '0004 | 18 rue Fictive | ' + V + ' | Nom Quatre | 06 39 98 00 04 |  | 9 allée Imaginaire - ' + BE + ' |  | 21/11/2026 | AC 12 | 07/01/2026 |  | 2', '0005 | 20 rue Fictive | ' + V + ' | Nom Cinq |  |  | 20 rue Fictive - ' + V + ' |  |  |  |  |  | ',
        '20 | 42 rue Fictive | ' + V + ' |  |  |  |  |  |  |  |  |  | ', '21 | 40 rue Fictive | ' + V + ' | Nom Saisi | 06 39 98 00 21 |  | 30 allée Saisie - ' + BE + ' |  |  |  |  |  | ', '0006 | 22 rue Fictive | ' + V + ' | Nom Six |  |  |  |  | 22/11/2026 |  |  |  | '], k + ' : un dossier par dossier, ses informations, la visite prévue');
      const n = r.id, avant = r.L; await ouvrir(n); await constat(n, '0001'); egal([await domicile('0001'), await domicile('0001', 1), await domicile('0002', 1)], ['3 allée Imaginaire - ' + BE, '3 allée Imaginaire - ' + BE, '5 allée Imaginaire - ' + AE], k + ' : une seule ville au constat et sur la fiche');
      const B = await dossiers(p, n); r = await remettre(p, n, 'export.' + q, await exporter(n, q)); dit(r.a, HUIT, k + ', son propre export redonné'); egal(delta(B, r.L), {}, k + ', son propre export redonné : rien ne change');
      r = await remettre(p, n, 'complet.' + q, bureau(f, q, saisir({'0003': {'Téléphone': '01 99 00 00 03', 'Date de visite': '03/11/2026'}, '0002': {'Tableau : Date de visite': '26/11/2026'}}))); dit(r.a, HUIT, k + ', mise à jour par le fichier complété'); tait(r.a, PARLE, k + ', mise à jour par le fichier complété : l\'aperçu n\'annonce rien');
      egal(delta(B, r.L), ranger({'0002': {rdv: '26/11/2026', excel: [['Tableau : Date de visite', '26/11/2026']]}, '0003': {tel: '01 99 00 00 03', excel: [['Téléphone', '01 99 00 00 03'], ['Date de visite', '03/11/2026']]}}), k + ', mise à jour par le fichier complété : ce qui a été complété, rien d\'autre');
      R.ok(avant.length === 8 && r.L.length === 8, k + ' : huit dossiers');
    });

    /* g) un tableau de commune qui porte quelques-uns de ces noms est lu comme avant ; h) export d'une version plus ancienne (v1.2.1 : sans les colonnes de la fiche contact, valeurs du tableau) ; i) colonne et dossier ajoutés au bureau ; p) domicile corrigé sur le terrain */
    await scenario('T13', async () => {
      const Hc = ['N° dossier', 'Adresse', 'Commune', 'Propriétaire', 'Adresse du domicile', 'Ville du domicile', 'Statut', 'Date de visite', 'Anomalies', 'Réseau', 'Catégorie', 'Localisation', 'Observation EP', 'Observation EU', 'Notes internes', 'Points à compléter', 'Photos', 'Anomalie'], lc = n => ['1', '12 rue Fictive', V, 'Nom ' + n, '3 allée Imaginaire', BE, 'visitée', '18/11/2026', '1', 'EU', 'x', 'cave', 'a', 'b', 'c', 'd', '2', n];
      let r = await neuve(p, 'commune.csv', csv([Hc, lc('Un'), lc('Deux')])); dit(r.a, '2 dossiers détectés. Attention : 1 numéro apparaît plusieurs fois : 1.', 'T13 tableau de commune (« Statut », « Anomalies »…)'); egal(champs(r.L, 'nom', 'domicile', 'domVille', 'rdv'), ['Un', 'Deux'].map(n => 'Nom ' + n + ' | 3 allée Imaginaire | ' + BE + ' | 18/11/2026'), 'T13 tableau de commune : sa date de visite est la visite prévue, comme avant');
      const {id, L} = await etude13(), CTC = ['Tél. 2', 'Personne rencontrée', 'Qualité', 'Tél. personne rencontrée', 'Mail personne rencontrée', 'Coordonnées corrigées sur le terrain', 'Envoi du constat par mail', 'Dossier créé à la main'];
      for (const q of ['csv', 'xlsx']){ r = await remettre(p, id, 'v121.' + q, bureau(await exporter(id, q), q, K => { saisir({'0001': {'Propriétaire': 'Nom Un', 'Téléphone': '06 39 98 00 01', 'Adresse du domicile': '3 allée Imaginaire - ' + BE + ' - ' + BE}, '0002': {'Adresse du domicile': '5 allée Imaginaire - ' + BE}, '0003': {'Adresse du domicile': ''}})(K); const G = K[0].map((h, j) => CTC.indexOf(h) < 0 ? j : -1).filter(j => j >= 0); return K.map(l => G.map(j => l[j])); }));
        dit(r.a, HUIT, 'T13 export de la v1.2.1, ' + q); tait(r.a, PARLE, 'T13 export de la v1.2.1, ' + q + ' : l\'aperçu n\'annonce rien'); egal([r.L.length, delta(L, r.L)], [8, {}], 'T13 export de la v1.2.1, ' + q + ' : rien ne change'); }
      for (const q of ['csv', 'xlsx']){
        const k = 'T13 ' + q + ', colonne et dossier ajoutés au bureau', col = 'Code ' + q, num = q === 'csv' ? '0007' : '0008', avant = await dossiers(p, id);
        r = await remettre(p, id, 'export.' + q, bureau(await exporter(id, q), q, K => { K[0].push(col, 'Vide'); saisir({'0001': {[col]: 'A12'}})(K); const l = K[0].map(() => ''); K.push(l); saisir({[num]: {'Adresse de la visite': '24 rue Fictive', 'Commune': V, 'Propriétaire': 'Nom ' + num, 'Tableau : Date de visite': '27/11/2026', [col]: 'B34'}})((l[0] = num, K)); }));
        dit(r.a, '1 nouveau dossier, 8 dossiers mis à jour.'.replace('8', String(avant.length)), k); const d = delta(avant, r.L), nv = r.L.find(v => v.numero === num) || {}; egal([d['0001'], nv.adresse, nv.nom, nv.rdv, nv.excel && nv.excel.filter(x => x[1])], [{excel: [[col, 'A12']]}, '24 rue Fictive', 'Nom ' + num, '27/11/2026', [['Date de visite', '27/11/2026'], [col, 'B34']]], k + ' : pris, au dossier et parmi les colonnes du tableau'); R.ok(!/Vide/.test(await colonnes()), k + ' : une colonne sans aucune valeur n\'est pas ajoutée');
        delete d['0001']; delete d[num]; egal(Object.keys(d).filter(n => E(Object.keys(d[n])) !== '["ordre"]'), [], k + ' : rien d\'autre ne change'); egal(await p.evaluate(() => window.__VT.S.visites.map(v => v.numero).join(' ')), '0001 0002 0003 0004 0005 0007' + (q === 'csv' ? '' : ' 0008') + ' 20 21 0006', k + ' : rangé après les dossiers du tableau, avant ceux créés à la main');
        const f = await exporter(id, q); r = [r, await remettre(p, id, 'export.' + q, f)]; egal(delta(r[0].L, r[1].L), {}, k + ', puis exporté et redonné : rien ne change');
        r = await remettre(p, id, 'export.' + q, bureau(await exporter(id, q), q, saisir({'0001': {['Tableau : ' + col]: 'C56'}}))); egal((delta(avant, r.L)['0001'] || {}).excel, [[col, 'C56']], k + ' : la colonne est dans l\'export d\'après, et s\'y change');
      }
      await sur('0005', 'v.contact = {domicile: \'13 allée Saisie\'}; v.contactBase = {domicile: v.domicile};'); await ouvrir(id); const L5 = await dossiers(p, id), k = 'T13 CSV, « Coordonnées corrigées sur le terrain » : « Adresse », nom d\'une colonne du tableau'; r = await remettre(p, id, 'export.csv', await exporter(id, 'csv'));
      dit(r.a, '0 nouveau dossier, 10 dossiers mis à jour.', k + ' : ce dossier n\'est pas pris pour la ligne des en-têtes'); egal(delta(L5, r.L), {}, k + ' : rien ne change');
    });

    /* j) texte d'erreur (« #N/A ») qu'une version ancienne a gardé (ici : écrit en texte dans un classeur) : compté pour vide à la mise à jour, au dossier, parmi ses colonnes et au constat commencé */
    for (const cas of ['toujours en erreur', 'valeurs justes', 'colonnes absentes', 'export csv', 'export xlsx']) await scenario('T13', async () => {
      const HE = ['N° de dossier', 'N° voie', 'Rue', 'Commune', 'Propriétaire', 'Téléphone', 'Mail', 'Adresse du domicile', 'Ville du domicile', 'Date de visite', 'Date de la demande', 'Section', 'Parcelle', 'Type de propriété', 'Nombre de logements', 'Étage'];
      const faux = n => [n, '#N/A', 'rue Fictive', V, '#REF!', '#VALEUR!', '#N/A', '#NOM?', '#N/A', '#N/A', '#DIV/0!', 'AB', '#N/A', '#NUL!', '#NOMBRE!', '#N/A'], juste = (n, l) => [n, l, 'rue Fictive', V, 'Nom ' + n, '06 39 98 00 0' + n, n + '@exemple.org', n + ' allée Imaginaire', BE, '18/11/2026', '05/01/2026', 'AB', '25' + n, 'Immeuble', '4', '#3'], quatre = ville => juste('4', '18').map((x, j) => j === 8 ? ville : x);
      const CH = ['adresse', 'commune', 'nom', 'tel', 'mail', 'domicile', 'domVille', 'rdv', 'refCad', 'demande', 'typeProp', 'nbLog'], lu = v => CH.map(c => v[c] || '').join(' | '), cst = v => ['demande', 'refCad', 'typePropriete', 'nbLogements'].map(c => v.constat[c]).join(' | '), k = 'T13 texte d\'erreur, ' + cas;
      const {id, L: L0} = await neuve(p, 'ancienne.xlsx', classeur([HE, faux('1'), faux('2'), juste('3', '16'), quatre('#N/A')])); await constat(id, '1'); await constat(id, '2'); await sur('2', 'v.constat.sigTech = v.constat.sigProp = o; await T.ACTIONS[\'c-lock\']();', SIG); await sur('1', 'v.contact = {tel: \'06 39 98 99 01\'}; v.contactBase = {tel: v.tel};'); await sur('4', 'v.contact = {domIdem: true}; v.contactBase = {domIdem: [v.domicile, v.domVille]};');
      await ouvrir(id); const L = await dossiers(p, id), signe = await textes('2'); egal([lu(L0[0]), cst(L[0]), L[0].contactBase.tel], ['#N/A rue Fictive | ' + V + ' | #REF! | #VALEUR! | #N/A | #NOM? | #N/A | #N/A | AB #N/A | #DIV/0! | #NUL! | #NOMBRE!', '#DIV/0! | AB #N/A | #NUL! | #NOMBRE!', '#VALEUR!'], k + ' : au départ, le texte de l\'erreur au dossier et au constat');
      const T = {'toujours en erreur': [HE, faux('1'), faux('2'), juste('3', '16'), quatre('#N/A')], 'valeurs justes': [HE, juste('1', '12'), juste('2', '14'), juste('3', '16'), quatre(BE)], 'colonnes absentes': [HE, faux('1'), faux('2'), juste('3', '16'), quatre('#N/A')].map(l => l.filter((x, j) => [5, 12, 14, 15].indexOf(j) < 0))}[cas], q = cas.slice(7);
      const r = await remettre(p, id, 'tableau.' + (T ? 'csv' : q), T ? csv(T) : await exporter(id, q)), [a, b, c, d] = r.L; dit(r.a, '0 nouveau dossier, 4 dossiers mis à jour.', k); const bons = cas === 'valeurs justes';
      egal([lu(a), cst(a)], bons ? ['12 rue Fictive | ' + V + ' | Nom 1 | 06 39 98 00 01 | 1@exemple.org | 1 allée Imaginaire | ' + BE + ' | 18/11/2026 | AB 251 | 05/01/2026 | Immeuble | 4', '05/01/2026 | AB 251 | Immeuble | 4'] : ['rue Fictive | ' + V + ' |  |  |  |  |  |  | AB |  |  | ', ' | AB |  | '], k + ' : ' + (bons ? 'les valeurs justes le remplacent, au dossier et au constat commencé' : 'le champ est vide, au dossier et au constat commencé'));
      R.ok(!/#(?!3)/.test(E([a, Object.assign({}, b, {constat: 0})])), k + ' : plus aucun texte d\'erreur, colonnes du tableau et fiche contact comprises'); egal([a.contact, a.contactBase], [{tel: '06 39 98 99 01'}, {tel: ''}], k + ' : correction de terrain gardée'); egal([d.domVille, d.contactBase.domIdem], [bons ? BE : '', ['4 allée Imaginaire', '']], k + ' : « habite à l\'adresse du branchement » coché, le tableau n\'avait donné que la rue du domicile');
      egal(r.a.liste.length, bons ? 2 : 0, k + ' : adresses qui changent'); egal([lu(c), c.excel.find(x => x[0] === 'Étage')[1]], [lu(L[2]), '#3'], k + ' : dossier sans erreur inchangé'); egal(b.constat, L[1].constat, k + ' : constat signé non modifié'); egal(await textes('2'), signe, k + ' : constat signé imprimé comme avant');
      egal([].concat(await textes('1'), await textes('1', 1), await textes('2', 1)).filter(x => /#/.test(x)), [], k + ' : rien au constat ni sur les fiches');
    });


    /* q) colonnes choisies à l'écran : à la création (la visite prévue dans « Passage »), suivie dans l'export ; à la mise à jour, par un export redonné tel quel */
    for (const q of ['csv', 'xlsx']) await scenario('T13', async () => {
      const k = 'T13 colonnes choisies à l\'écran, ' + q, F = [['N° de dossier', 'Adresse', 'Commune', 'Téléphone', 'Passage', 'Étage'], ['1', '12 rue Fictive', V, '06 39 98 00 01', '18/11/2026', 'RDC'], ['2', '14 rue Fictive', V, '', '19/11/2026', '1er']];
      await choisir(p, 'liste.csv', csv(F)); await regler(p, '[data-imp="map"][data-k="rdv"]', 4); const id = await creer(p), L = await dossiers(p, id), r = await remettre(p, id, 'export.' + q, bureau(await exporter(id, q), q, saisir({'1': {'Tableau : Passage': '25/11/2026'}})));
      egal(delta(L, r.L), {'1': {excel: [['Passage', '25/11/2026']], rdv: '25/11/2026'}}, k + ' : la visite prévue est lue dans la colonne choisie à la création');
      const a = await choisir(p, 'export.' + q, await exporter(id, q), id); await regler(p, '[data-imp="map"][data-k="typeProp"]', a.cases[0].indexOf('Tableau : Étage')); await maj(p); egal(delta(r.L, await dossiers(p, id)), {'1': {typeProp: 'RDC'}, '2': {typeProp: '1er'}}, k + ' : celle choisie à la mise à jour est prise, même sans case changée');
    });

    /* m) étude créée à la main, sans tableau : son export redonné ne change rien, et se complète au bureau */
    for (const q of ['csv', 'xlsx']) await scenario('T13', async () => {
      await page(p, '#/'); await C.etudeEtDossier(p); const id = await p.evaluate(() => window.__VT.S.etude.id), k = 'T13 étude créée à la main, ' + q, source = () => p.evaluate(() => window.__VT.S.etude.source);
      await ouvrir(id); await nouveau('2', '14 rue Fictive'); await visite('2'); await anoms('2', 2); await sur('2', 'v.contact = {nom: \'Nom Saisi\', domicile: \'3 allée Imaginaire\', domVille: o}; v.contactBase = {nom: \'\', domicile: \'\', domVille: \'\'};', BE); await ouvrir(id); const L = await dossiers(p, id);
      let r = await remettre(p, id, 'export.' + q, await exporter(id, q)); dit(r.a, '0 nouveau dossier, 2 dossiers mis à jour.', k); tait(r.a, PARLE, k + ' : l\'aperçu n\'annonce rien'); egal([delta(L, r.L), await source()], [{}, null], k + ', redonnée : rien ne change');
      r = await remettre(p, id, 'export.' + q, bureau(await exporter(id, q), q, saisir({'1': {'Propriétaire': 'Nom Un', 'Adresse du domicile': '5 allée Imaginaire - ' + BE}}))); egal([delta(L, r.L), await source()], [{'1': {domicile: '5 allée Imaginaire - ' + BE, nom: 'Nom Un'}}, null], k + ', complétée : le propriétaire et son domicile');
      for (const n of ['1', '2']) r = await remettre(p, id, 'export.' + q, bureau(await exporter(id, q), q, K => { K[0].push('Code'); saisir({[n]: {'Code': 'A' + n}})(K); }));
      egal(r.L.map(v => v.numero + ' ' + (v.excel || []).filter(x => x[0] === 'Code').map(x => x[1])).sort(), ['1 A1', '2 A2'], k + ', colonne ajoutée au bureau pour un dossier, puis pour l\'autre : une case vide n\'efface rien');
    });

    /* n) étude créée depuis un export par une version d'avant : « Date de visite » prise pour la visite prévue, ville du domicile lue en plus ; o) sa ville est imprimée une fois, avant et après la signature, un constat déjà signé reste tel quel */
    for (const q of ['csv', 'xlsx']) await scenario('T13', async () => {
      const {id: origine} = await etude13(), f = await exporter(origine, q), k = 'T13 étude créée par la v1.7.8 depuis un export, ' + q, {id} = await neuve(p, 'neuve.' + q, f);
      await p.evaluate(async () => { const T = window.__VT, e = T.S.etude, c = h => e.source.headers.indexOf(h); Object.assign(e.source.map, {rdv: c('Date de visite'), domVille: c('Tableau : Ville du domicile')}); delete e.source.refus; await T.DB.put('etudes', e);
        for (const v of T.S.visites){ const lu = h => v.excel.find(x => x[0] === h)[1]; v.rdv = lu('Date de visite'); v.domVille = lu('Tableau : Ville du domicile'); await T.DB.put('visites', v); } });
      for (const n of ['0001', '0004']) await constat(id, n); const v0 = '3 allée Imaginaire - ' + BE, v4 = '9 allée Imaginaire - ' + BE; egal([await domicile('0001'), await domicile('0001', 1), await domicile('0004')], [v0, v0, v4], k + ' : une seule ville au constat et sur la fiche');
      for (const n of ['0001', '0004']){ await ecran(id, n, 'constat'); await sur(n, 'v.constat.sigTech = v.constat.sigProp = o; await T.ACTIONS[\'c-lock\']();', SIG); } egal(await domicile('0001'), v0, k + ' : le constat signé garde le domicile montré à la signature');
      await sur('0004', 'delete v.constat.fige.domTxt;'); const signe = await textes('0004'); egal(await domicile('0004'), v4 + ' - ' + BE, k + ' : un constat signé par la v1.7.8 garde ses deux villes');
      await ouvrir(id); const L = await dossiers(p, id); let r = await remettre(p, id, 'export.' + q, f); dit(r.a, HUIT, k); tait(r.a, PARLE, k + ' : l\'aperçu n\'annonce rien');
      egal(champs(r.L, 'numero', 'domicile', 'domVille', 'rdv').filter(x => /^000[14]/.test(x)), ['0001 | ' + v0 + ' |  | 18/11/2026', '0004 | ' + v4 + ' |  | 21/11/2026'], k + ', redonnée : la visite prévue du tableau, le domicile entier');
      r = await remettre(p, id, 'export.' + q, bureau(f, q, saisir({'0001': {'Adresse du domicile': '31 allée Nouvelle - ' + NE}, '0004': {'Adresse du domicile': '32 allée Nouvelle - ' + NE}}))); egal([await domicile('0001', 1), r.L.find(v => v.numero === '0004').domicile], ['31 allée Nouvelle - ' + NE, '32 allée Nouvelle - ' + NE], k + ', complétée : le nouveau domicile, une seule ville'); egal(await textes('0004'), signe, k + ' : constat signé imprimé comme avant');
    });
    /* r) deux tableaux de la commune aux mêmes colonnes écrites autrement (accents, majuscules), un dossier absent du second ; deux colonnes au même nom, à la casse près, dans un seul : l'export redonné tel quel ne change rien */
    for (const q of ['csv', 'xlsx']) await scenario('T13', async () => {
      const k = 'T13 ' + q + ', même nom de colonne écrit autrement', H = ['N°', 'Adresse', 'Commune', 'Propriétaire', 'Téléphone', 'Date de visite', 'Etage', 'Section', 'Parcelle', 'Type de propriété', 'Nombre de logements'], H2 = ['N°', 'ADRESSE', 'COMMUNE', 'PROPRIETAIRE', 'TELEPHONE', 'DATE DE VISITE', 'Étage', 'SECTION', 'PARCELLE', 'TYPE DE PROPRIETE', 'NOMBRE DE LOGEMENTS'];
      const l = (n, nom, jour, etage, type, lots) => [n, (10 + 2 * n) + ' rue Fictive', V, nom, '06 39 98 00 0' + n, jour + '/11/2026', etage, 'AB', '1' + n, type, lots], F = [l('1', 'Nom Un', 18, '2', 'Immeuble', '3'), l('2', 'Nom Deux', 19, '1', 'Maison individuelle', '1'), l('3', 'Nom Trois', 20, 'RDC', 'Immeuble', '9')];
      const {id} = await neuve(p, 'commune.csv', csv([H].concat(F))), {L} = await remettre(p, id, 'commune-2.csv', csv([H2].concat(F.slice(0, 2)))); R.ok(L.length === 3 && L.filter(v => v.absentDernierImport).length === 1, k + ' : départ, trois dossiers, dont un absent du second tableau');
      let r = await remettre(p, id, 'export.' + q, await exporter(id, q)); egal([r.L.length, delta(L, r.L)], [3, {}], k + ', un dossier absent du second tableau : rien ne change');
      const {id: id2, L: M} = await neuve(p, 'deux.csv', csv([['N°', 'Adresse', 'Téléphone', 'TELEPHONE', 'Observations', 'OBSERVATIONS'], ['1', '12 rue Fictive', '06 39 98 00 01', '01 99 00 00 01', 'une', 'deux'], ['2', '14 rue Fictive', '06 39 98 00 02', '', '', 'trois']]));
      r = await remettre(p, id2, 'export.' + q, await exporter(id2, q)); egal([r.L.length, delta(M, r.L)], [2, {}], k + ', deux colonnes au même nom dans un seul tableau : rien ne change');
    });

    /* s) CSV dans l'ordre de l'export, deux dossiers de même numéro, à une et à deux anomalies : une case changée sur la seule première ligne du second reste au second, et rien ne passe au premier */
    for (const meme of [false, true]) await scenario('T13', async () => {
      const k = 'T13 CSV, deux dossiers de même numéro, ' + (meme ? 'même adresse' : 'deux adresses'), CH = ['numero', 'nom', 'adresse', 'tel', 'mail'], {id} = await neuve(p, 'doubles.csv', csv([['N°', 'Adresse', 'Commune', 'Propriétaire', 'Téléphone', 'Mail'], ['5', '10 rue Fictive', V, 'Nom Un', '', ''], ['5', meme ? '10 rue Fictive' : '20 rue Fictive', V, 'Nom Deux', '0639980002', 'deux@exemple.org'], ['6', '30 rue Fictive', V, 'Nom Trois', '', '']]));
      await anoms('Nom Un', 1); await anoms('Nom Deux', 2); const av = champs(await dossiers(p, id), ...CH), [col, vieux, val] = meme ? ['Mail', 'deux@exemple.org', 'neuf@exemple.org'] : ['Adresse de la visite', '20 rue Fictive', '22 rue Fictive'];
      const r = await remettre(p, id, 'export.csv', bureau(await exporter(id, 'csv'), 'csv', K => { const j = K[0].indexOf(col), l = K.find(x => x.includes('Nom Deux')); if (j < 0 || !l) throw new Error('colonne ou ligne absente'); l[j] = val; }));
      egal(champs(r.L, ...CH), av.map(x => x.replace(vieux, val)), k + ' : « ' + col + ' » changé sur une seule ligne, au bon dossier, et rien d\'autre');
    });

    /* t) étude neuve créée depuis un export, la visite prévue choisie à l'écran dans « Tableau : Passage » : le même fichier redonné ne change rien, une date changée au bureau est prise */
    for (const q of ['csv', 'xlsx']) await scenario('T13', async () => {
      const k = 'T13 étude créée depuis un export, colonne choisie à l\'écran, ' + q, {id: id0} = await neuve(p, 'liste.csv', csv([['N°', 'Adresse', 'Commune', 'Passage'], ['1', '12 rue Fictive', V, '18/11/2026'], ['2', '14 rue Fictive', V, '19/11/2026']])), f = await exporter(id0, q), a = await choisir(p, 'export.' + q, f);
      await regler(p, '[data-imp="map"][data-k="rdv"]', a.cases[0].indexOf('Tableau : Passage')); const id = await creer(p), L = await dossiers(p, id); egal(champs(L, 'numero', 'rdv'), ['1 | 18/11/2026', '2 | 19/11/2026'], k + ' : départ');
      let r = await remettre(p, id, 'export.' + q, f); egal(delta(L, r.L), {}, k + ' : le même fichier redonné ne change rien');
      r = await remettre(p, id, 'export.' + q, bureau(f, q, saisir({'1': {'Tableau : Passage': '25/11/2026'}}))); egal(champs(r.L, 'numero', 'rdv'), ['1 | 25/11/2026', '2 | 19/11/2026'], k + ' : une date changée au bureau est prise');
    });
    R.ok(!A.erreurs.length, 'aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 3).join(' | ') : ''));
  } catch (e){ R.ok(false, 'exception du test : ' + (e && e.stack || e)); }
  finally { await A.fermer(); R.fin(); }
})();
