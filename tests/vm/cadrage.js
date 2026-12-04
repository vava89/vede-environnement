// Plan centré sur la parcelle du dossier à l'ouverture du croquis (m182 ; souhait 14 de la v1.7.0), dans node. Données fictives
// seulement : fond de VCroquis.demoDxf() et fonds écrits ici (parcelles rectangulaires près de l'origine fictive de la démonstration,
// numéros « 106 », voies « … FICTIVE »).
// a : VCroquis.lireRefCad, table des lectures d'une référence cadastrale (tableau importé ou constat), « n° » et « à » collés compris ;
// b : VCroquis.reperer sur le fond de démonstration : parcelle trouvée (cadre = boîte de son contour, marque dans le contour), n° sans
//     section, deux parcelles, une parcelle introuvable parmi deux, absente, illisible, vide, fond décalé ;
// c : fonds écrits ici : n° hors d'un calque de n° de parcelle, calque des n° masqué, doute (tri du nord au sud, voie la plus proche,
//     coupée à 30 caractères, à 150 m au plus, jamais un n° de voirie), cinq endroits, deux n° dans un contour, sans contour (à 4 m : un
//     endroit ; à 30 m : deux), « 0106 », « 1060 », contours emboîtés, textes tournés et alignés, repli sur le point d'insertion, calque
//     des limites masqué ;
// d : VCroquis.vueRepere (plafond de 60 px/m, plancher de 8 px/m, sans cadre 30 px/m, vue tournée) ;
// e : VCroquis.messageRepere (textes et durées exacts) ;
// f : temps : 3 000 parcelles fermées et 6 000 textes, médiane de 5 appels sous 50 ms, résultat juste ;
// g : pureté : ni le fond (xy compris) ni la cible ne changent.
// Sur a3b9c90 (avant m182) : 0/105, chaque contrôle échoue (fonctions absentes), sans plantage ; après : 105/105.
// usage : node tests/vm/cadrage.js [-v] [--app=<dossier>]
'use strict';
const {charger, rapport} = require('./charger.js');
const {V} = charger({pdf: true}), R = rapport('cadrage');
/* appel protégé : une exception devient le texte « exception : … » */
const sur = f => { try { return f(); } catch (e){ return 'exception : ' + e.message; } };
const J = x => x === undefined ? 'undefined' : JSON.stringify(x);
/* égalité profonde, mêmes clés, les nombres à tol près */
function egal(a, b, tol){
  tol = tol || 0;
  if (typeof a === 'number' && typeof b === 'number') return a === b || Math.abs(a - b) <= tol;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return a === b;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a).sort(), kb = Object.keys(b).sort();
  return J(ka) === J(kb) && ka.every(k => egal(a[k], b[k], tol));
}
/* un contrôle : f rend true, ou le texte de l'écart ; une exception échoue */
function controle(texte, f){ const v = sur(f); R.ok(v === true, texte + (v === true ? '' : ' (' + (typeof v === 'string' ? v : 'obtenu : ' + J(v)) + ')')); }
const attendu = (r, att, tol) => egal(r, att, tol) || 'obtenu : ' + J(r);
const it = (section, num) => ({section, num});
const boite = P => [Math.min(...P.map(p => p.x)), Math.min(...P.map(p => p.y)), Math.max(...P.map(p => p.x)), Math.max(...P.map(p => p.y))];
const O0 = {x: 0, y: 0};

/* ---------- a : lecture de la référence ---------- */
const AB106 = [it('AB', '106')], AB104 = [it('AB', '104')], A12 = [it('A', '12')], N106 = [it('', '106')];
const AB104_105 = [it('AB', '104'), it('AB', '105')], AB104_106 = [it('AB', '104'), it('AB', '106')];
const NEUF = Array.from({length: 9}, (_, i) => 'AB ' + (i + 1)).join(', ');
const TABLE = [
  ['AB 106', AB106], ['ab106', AB106], ['AB0106', AB106], ['AB 0106', AB106], ['000 AB 0106', AB106], ['000AB0106', AB106],
  ['Section AB n°106', AB106], ['Section AB N ° 0106', AB106], ['Réf. cad. : AB 106', AB106], ['99001000AB0106', AB106],
  /* « n° » collé à la section ou au numéro : retiré aussi */
  ['ABn°106', AB106], ['ABNº0106', AB106], ['AB106n°3', [it('AB', '106'), it('AB', '3')]],
  /* « N° » après une seule lettre de même casse : section de deux lettres ; de casse différente : « n° » */
  ['ZN°12', [it('ZN', '12')]], ['zn°12', [it('ZN', '12')]], ['Zn°12', [it('Z', '12')]], ['ABN°106', AB106],
  ['AB 104', AB104], ['AB0104', AB104], ['000 AB 0104', AB104], ['99001000AB0104', AB104],
  ['104', [it('', '104')]], ['990010000A0106', [it('A', '106')]],
  ['A 12', A12], ['0A 12', A12], ['0A12', A12],
  ['106', N106], ['Parcelle 106', N106], ['Nº 106', N106], [106, N106],
  ['AB 104, AB 105', AB104_105], ['AB 104, 105', AB104_105], ['AB 104 et 105', AB104_105], ['AB 104-105', AB104_105], ['AB 104 / 105', AB104_105],
  ['AB 104 à 106', AB104_106], ['AB 104 À 106', AB104_106], ['AB 104 à 106', AB104_106],
  /* « à » collé à un nombre ; « a » minuscule seul entre deux nombres ; « A » majuscule seul : une section */
  ['AB 104 à106', AB104_106], ['AB 104à106', AB104_106], ['AB 104 a 106', AB104_106], ['AB 104 A 106', [it('AB', '104'), it('A', '106')]],
  ['AB 106 AC 12', [it('AB', '106'), it('AC', '12')]],
  ['AB 106, AB 106', AB106], ['AB 0106 ; AB 106', AB106],
  [NEUF, Array.from({length: 8}, (_, i) => it('AB', String(i + 1)))],
  ['AB 106 lieu-dit Fictif 3', AB106], ['104, 105', [it('', '104'), it('', '105')]],
  ['voir plan', []], ['', []], ['AB 0', []], ['99000', []], [null, []], [undefined, []], [{refCad: 'AB 106'}, []],
];
function lecture(){
  TABLE.forEach(([s, att]) => controle('a : lireRefCad(' + J(s) + ') rend ' + J(att), () => attendu(V.lireRefCad(s), att)));
}

/* ---------- b : fond de démonstration ---------- */
const demo = V.lireFondDxf(Buffer.from(V.demoDxf(), 'utf8'), 'Plan fictif');
/* repère de la démonstration (comme demoPt) : parcelles du nord de v = 0 à 34 ; 104 de u = 39 à 51, 105 de 51 à 64, 106 de 64 à 76 */
const TH = 12 * Math.PI / 180, DEMO = {x: 1700000, y: 8200000};
const demoLoc = (u, v) => ({x: (DEMO.x + u * Math.cos(TH) - v * Math.sin(TH) - demo.origine.x) * demo.u, y: (DEMO.y + u * Math.sin(TH) + v * Math.cos(TH) - demo.origine.y) * demo.u});
const boiteDemo = (u0, u1) => boite([demoLoc(u0, 0), demoLoc(u1, 0), demoLoc(u1, 34), demoLoc(u0, 34)]);
function dansDemo(m, u0, u1){
  if (!m || !isFinite(m.x) || !isFinite(m.y)) return false;
  const x = m.x / demo.u + demo.origine.x - DEMO.x, y = m.y / demo.u + demo.origine.y - DEMO.y, u = x * Math.cos(TH) + y * Math.sin(TH), v = -x * Math.sin(TH) + y * Math.cos(TH);
  return u > u0 && u < u1 && v > 0 && v < 34;
}
/* tolérance : coordonnées du DXF au millimètre, puis en simple précision */
const TOL = 2e-3;
function trouvee(r, o){
  if (!r || r.etat !== 'trouve') return 'état ' + J(r && r.etat);
  if (!egal(r.items, o.items)) return 'items ' + J(r.items);
  if (r.libelle !== o.libelle) return 'libellé ' + J(r.libelle);
  if (!egal(r.cadre, o.cadre, o.tol == null ? TOL : o.tol)) return 'cadre ' + J(r.cadre) + ' au lieu de ' + J(o.cadre);
  if (!Array.isArray(r.marques) || r.marques.length !== o.dans.length || !o.dans.every((d, i) => d(r.marques[i]))) return 'marques ' + J(r.marques);
  if (!egal(r.manquants, o.manquants || [])) return 'manquants ' + J(r.manquants);
  return true;
}
function demonstration(){
  controle('b1 : « AB 106 » : trouvée ; cadre = boîte du contour de la 106 ; une marque, dans ce contour ; « parcelle AB 106 » ; aucun manquant',
    () => trouvee(V.reperer(demo, {refCad: 'AB 106'}, O0), {items: AB106, libelle: 'parcelle AB 106', cadre: boiteDemo(64, 76), dans: [m => dansDemo(m, 64, 76)]}));
  controle('b2 : « 106 » (sans section) : la même parcelle, « parcelle 106 »',
    () => trouvee(V.reperer(demo, {refCad: '106'}, O0), {items: N106, libelle: 'parcelle 106', cadre: boiteDemo(64, 76), dans: [m => dansDemo(m, 64, 76)]}));
  controle('b3 : « AB 104, AB 105 » : cadre = réunion des deux contours ; une marque dans chacun, dans l\'ordre ; « parcelles AB 104 et AB 105 »',
    () => trouvee(V.reperer(demo, {refCad: 'AB 104, AB 105'}, O0), {items: AB104_105, libelle: 'parcelles AB 104 et AB 105', cadre: boiteDemo(39, 64), dans: [m => dansDemo(m, 39, 51), m => dansDemo(m, 51, 64)]}));
  controle('b4 : « AB 104, AB 999 » : trouvée sur la 104 ; manquants : AB 999',
    () => trouvee(V.reperer(demo, {refCad: 'AB 104, AB 999'}, O0), {items: [it('AB', '104'), it('AB', '999')], libelle: 'parcelles AB 104 et AB 999', cadre: boiteDemo(39, 51), dans: [m => dansDemo(m, 39, 51)], manquants: [it('AB', '999')]}));
  controle('b5 : « AB 999 » : rien, absente', () => attendu(V.reperer(demo, {refCad: 'AB 999'}, O0), {etat: 'rien', raison: 'absente', items: [it('AB', '999')], libelle: 'parcelle AB 999'}));
  controle('b6 : « voir plan » : rien, illisible, avec la valeur lue', () => attendu(V.reperer(demo, {refCad: 'voir plan'}, O0), {etat: 'rien', raison: 'illisible', items: [], ref: 'voir plan'}));
  const long = 'voir le plan joint au dossier fictif, page deux et suivantes';
  controle('b7 : valeur illisible longue : coupée à 40 caractères', () => attendu(V.reperer(demo, {refCad: long}, O0), {etat: 'rien', raison: 'illisible', items: [], ref: long.slice(0, 39) + '…'}));
  controle('b8 : référence vide, faite d\'espaces, cible sans référence ou absente : rien, vide', () => {
    const att = {etat: 'rien', raison: 'vide', items: []};
    for (const c of [{refCad: ''}, {refCad: '   '}, {}, null, undefined]){ const r = V.reperer(demo, c, O0); if (!egal(r, att)) return J(c) + ' : obtenu ' + J(r); }
    return true;
  });
  controle('b9 : fond décalé (off non nul) : cadre et marque décalés d\'autant', () => {
    const off = {x: 250.5, y: -120.25}, r0 = V.reperer(demo, {refCad: 'AB 106'}, O0), r1 = V.reperer(demo, {refCad: 'AB 106'}, off);
    if (!r0 || !r1 || r0.etat !== 'trouve' || r1.etat !== 'trouve') return 'états ' + J([r0 && r0.etat, r1 && r1.etat]);
    const c = r0.cadre, m = r0.marques[0];
    return egal(r1.cadre, [c[0] + off.x, c[1] + off.y, c[2] + off.x, c[3] + off.y], 1e-6) && egal(r1.marques, [{x: m.x + off.x, y: m.y + off.y}], 1e-6) || 'obtenu ' + J([r1.cadre, r1.marques]);
  });
  controle('b10 : off absent : comme {0, 0}', () => attendu(V.reperer(demo, {refCad: 'AB 106'}), V.reperer(demo, {refCad: 'AB 106'}, O0)));
}

/* ---------- c : fonds écrits ici (DXF R12, coordonnées en mètres depuis l'origine fictive) ---------- */
const ORIG = {x: 1700000, y: 8200000};
const groupes = (L, c, v) => L.push(('   ' + c).slice(-3), String(v)), f3 = v => v.toFixed(3);
function polyDxf(lay, pts, ferme){
  const L = [], g = (c, v) => groupes(L, c, v);
  g(0, 'POLYLINE'); g(8, lay); g(66, 1); g(10, '0.0'); g(20, '0.0'); g(30, '0.0'); g(70, ferme === false ? 0 : 1);
  pts.forEach(([x, y]) => { g(0, 'VERTEX'); g(8, lay); g(10, f3(ORIG.x + x)); g(20, f3(ORIG.y + y)); g(30, '0.0'); });
  g(0, 'SEQEND'); g(8, lay);
  return L.join('\r\n') + '\r\n';
}
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const parc = (x0, y0, x1, y1, lay) => polyDxf(lay || 'PARCELLE', rect(x0, y0, x1, y1), true);
/* texte : o.deg (degrés), o.ha (72 : 1 centré, 2 à droite), o.va (73 : 1 bas, 2 milieu, 3 haut) */
function texteDxf(lay, s, x, y, h, o){
  o = o || {};
  const L = [], g = (c, v) => groupes(L, c, v);
  g(0, 'TEXT'); g(8, lay); g(10, f3(ORIG.x + x)); g(20, f3(ORIG.y + y)); g(30, '0.0'); g(40, f3(h)); g(1, s);
  if (o.deg) g(50, f3(o.deg));
  if (o.ha) g(72, o.ha);
  if (o.va) g(73, o.va);
  if (o.ha || o.va){ g(11, f3(ORIG.x + x)); g(21, f3(ORIG.y + y)); g(31, '0.0'); }
  return L.join('\r\n') + '\r\n';
}
const num = (s, x, y, o) => texteDxf('PARCELLETEX', s, x, y, 2, o);
/* calques masqués : table des calques, couleur négative */
function tablesDxf(masques){
  if (!masques || !masques.length) return '';
  const L = [], g = (c, v) => groupes(L, c, v);
  g(0, 'SECTION'); g(2, 'TABLES'); g(0, 'TABLE'); g(2, 'LAYER'); g(70, masques.length);
  masques.forEach(n => { g(0, 'LAYER'); g(2, n); g(70, 0); g(62, -7); g(6, 'CONTINUOUS'); });
  g(0, 'ENDTAB'); g(0, 'ENDSEC');
  return L.join('\r\n') + '\r\n';
}
const fondFictif = (ents, masques) => V.lireFondDxf(Buffer.from(tablesDxf(masques) + '  0\r\nSECTION\r\n  2\r\nENTITIES\r\n' + ents.join('') + '  0\r\nENDSEC\r\n  0\r\nEOF\r\n', 'utf8'), 'Plan fictif');
/* point écrit (x, y) dans le repère du fond ; boîte d'un rectangle écrit ; centre attendu d'un texte écrit (formule de la conception :
   largeur 0,6 h par caractère, interligne 1,25 h, hauteur d'une ligne 0,72 h) */
const loc = (f, x, y) => ({x: (ORIG.x + x - f.origine.x) * f.u, y: (ORIG.y + y - f.origine.y) * f.u});
const boiteR = (f, x0, y0, x1, y1) => boite([loc(f, x0, y0), loc(f, x1, y1)]);
function centreAttendu(f, s, x, y, h, o){
  o = o || {};
  const lignes = s.split('\n'), n = lignes.length, lmax = Math.max(...lignes.map(l => l.length));
  const w = 0.6 * h * lmax, lh = 1.25 * h, hT = lh * (n - 1) + 0.72 * h, ha = o.ha || 0, va = o.va || 0;
  const cx = ha === 1 ? 0 : ha === 2 ? -w / 2 : w / 2, cy = va === 3 ? -hT / 2 : va === 2 ? 0 : va === 1 ? hT / 2 : 0.36 * h - lh * (n - 1) / 2;
  const r = (o.deg || 0) * Math.PI / 180, p = loc(f, x, y);
  return {x: p.x + cx * Math.cos(r) - cy * Math.sin(r), y: p.y + cx * Math.sin(r) + cy * Math.cos(r)};
}
const pres = (a, b, tol) => !!a && !!b && Math.abs(a.x - b.x) <= (tol || 1e-6) && Math.abs(a.y - b.y) <= (tol || 1e-6);
const ref106 = {refCad: 'AB 106'};
function fondsEcrits(){
  /* n° de parcelle sur un calque « TEXTES » seulement (style autre) */
  const fSans = fondFictif([parc(0, 0, 20, 30), parc(20, 0, 40, 30), texteDxf('TEXTES', '106', 8, 15, 2), texteDxf('TEXTES', '107', 28, 15, 2)]);
  controle('c1 : n° sur un calque « TEXTES » seulement : rien, sansNumeros', () => attendu(V.reperer(fSans, ref106, O0), {etat: 'rien', raison: 'sansNumeros', items: AB106, libelle: 'parcelle AB 106'}));
  controle('c2 : n° sur PARCELLETEX, calque masqué : comptés quand même (cadre du contour)', () => {
    const f = fondFictif([parc(0, 0, 20, 30), num('106', 8, 15)], ['PARCELLETEX']), cq = f.calques.filter(c => c.nom === 'PARCELLETEX')[0];
    if (!cq || cq.vis !== false) return 'calque des n° non masqué à la lecture : ' + J(cq);
    return trouvee(V.reperer(f, ref106, O0), {items: AB106, libelle: 'parcelle AB 106', cadre: boiteR(f, 0, 0, 20, 30), tol: 1e-4, dans: [m => pres(m, centreAttendu(f, '106', 8, 15, 2))]});
  });
  /* doute : deux « 106 », le sud écrit d'abord ; voies : avenue au long nom à 21 m de la marque du nord, rue à 59 m ; aucune à moins de
     150 m de celle du sud, où un n° de voirie est à 2 m */
  const LONGUE = 'AVENUE DES ESSAIS TRES LONGUE FICTIVE';
  const fDoute = fondFictif([parc(0, 0, 20, 30), num('106', 8, 15), parc(0, 400, 20, 430), num('106', 8, 415),
    texteDxf('VOIETEX', LONGUE, 8, 395, 2, {ha: 1, va: 2}), texteDxf('VOIETEX', 'RUE LOIN FICTIVE', 9.8, 475, 2, {ha: 1, va: 2}),
    texteDxf('NUMVOIE', '12', 12, 15, 1, {ha: 1, va: 2})]);
  const cN = centreAttendu(fDoute, '106', 8, 415, 2), cS = centreAttendu(fDoute, '106', 8, 15, 2);
  const candN = {num: '106', section: 'AB', cadre: boiteR(fDoute, 0, 400, 20, 430), x: cN.x, y: cN.y, voie: LONGUE.slice(0, 29) + '…'};
  const candS = {num: '106', section: 'AB', cadre: boiteR(fDoute, 0, 0, 20, 30), x: cS.x, y: cS.y, voie: ''};
  controle('c3 : deux « 106 » dans deux contours : doute, deux candidats, du nord au sud (cadres, marques)', () => {
    const r = V.reperer(fDoute, ref106, O0);
    if (!r || r.etat !== 'doute') return 'état ' + J(r && r.etat);
    if (!egal(r.items, AB106) || r.libelle !== 'parcelle AB 106') return 'items ou libellé ' + J([r.items, r.libelle]);
    const sansVoie = c => ({num: c.num, section: c.section, cadre: c.cadre, x: c.x, y: c.y});
    return egal((r.candidats || []).map(sansVoie), [candN, candS].map(sansVoie), 1e-4) || 'candidats ' + J(r.candidats);
  });
  controle('c4 : voie du candidat : la plus proche (coupée à 30 caractères) ; à plus de 150 m : aucune ; un n° de voirie n\'en est pas une',
    () => { const r = V.reperer(fDoute, ref106, O0); return egal((r.candidats || []).map(c => c.voie), [candN.voie, '']) || 'voies ' + J((r.candidats || []).map(c => c.voie)); });
  /* cinq endroits ; deux à la même hauteur : celui de l'ouest d'abord */
  const P5 = [[100, 400], [0, 400], [0, 200], [50, 0], [0, 100]];
  const f5 = fondFictif(P5.map(([x, y]) => parc(x, y, x + 20, y + 30) + num('106', x + 8, y + 15)));
  controle('c5 : cinq « 106 » dans cinq contours : doute à cinq candidats, triés du nord au sud puis d\'ouest en est', () => {
    const r = V.reperer(f5, ref106, O0);
    if (!r || r.etat !== 'doute') return 'état ' + J(r && r.etat);
    const att = [1, 0, 2, 4, 3].map(i => { const [x, y] = P5[i]; return centreAttendu(f5, '106', x + 8, y + 15, 2); });
    return r.candidats.length === 5 && r.candidats.every((c, i) => pres(c, att[i])) || 'candidats ' + J(r.candidats.map(c => [c.x, c.y]));
  });
  const fMeme = fondFictif([parc(0, 0, 20, 30), num('106', 4, 20), num('106', 12, 8)]);
  controle('c6 : deux « 106 » dans un même contour : trouvée, une seule marque (la première)',
    () => trouvee(V.reperer(fMeme, ref106, O0), {items: AB106, libelle: 'parcelle AB 106', cadre: boiteR(fMeme, 0, 0, 20, 30), tol: 1e-4, dans: [m => pres(m, centreAttendu(fMeme, '106', 4, 20, 2))]}));
  const f4m = fondFictif([parc(500, 500, 520, 530), num('106', 8, 15), num('106', 12, 15)]);
  controle('c7 : deux « 106 » sans contour, à 4 m : trouvée, cadre nul, une marque',
    () => trouvee(V.reperer(f4m, ref106, O0), {items: AB106, libelle: 'parcelle AB 106', cadre: null, dans: [m => pres(m, centreAttendu(f4m, '106', 8, 15, 2))]}));
  const f30m = fondFictif([parc(500, 500, 520, 530), num('106', 38, 15), num('106', 8, 15)]);
  controle('c8 : deux « 106 » sans contour, à 30 m : doute, deux candidats sans cadre (ouest puis est)', () => {
    const r = V.reperer(f30m, ref106, O0);
    if (!r || r.etat !== 'doute') return 'état ' + J(r && r.etat);
    const a = centreAttendu(f30m, '106', 8, 15, 2), b = centreAttendu(f30m, '106', 38, 15, 2);
    return r.candidats.length === 2 && r.candidats[0].cadre === null && r.candidats[1].cadre === null && pres(r.candidats[0], a) && pres(r.candidats[1], b) || 'candidats ' + J(r.candidats);
  });
  const f0106 = fondFictif([parc(0, 0, 20, 30), num('0106', 8, 15), parc(20, 0, 40, 30), num('1060', 28, 15)]);
  controle('c9 : « 0106 » vaut 106 (et « 1060 » voisin ne compte pas) : trouvée', () => trouvee(V.reperer(f0106, ref106, O0), {items: AB106, libelle: 'parcelle AB 106', cadre: boiteR(f0106, 0, 0, 20, 30), tol: 1e-4, dans: [m => pres(m, centreAttendu(f0106, '0106', 8, 15, 2))]}));
  const f1060 = fondFictif([parc(0, 0, 20, 30), num('1060', 8, 15)]);
  controle('c10 : « 1060 » seul : rien, absente', () => attendu(V.reperer(f1060, ref106, O0), {etat: 'rien', raison: 'absente', items: AB106, libelle: 'parcelle AB 106'}));
  const fEmb = fondFictif([parc(0, 0, 100, 100), parc(40, 40, 60, 60), num('106', 45, 50)]);
  controle('c11 : contours emboîtés, le n° dans le petit : cadre du petit', () => trouvee(V.reperer(fEmb, ref106, O0), {items: AB106, libelle: 'parcelle AB 106', cadre: boiteR(fEmb, 40, 40, 60, 60), tol: 1e-4, dans: [m => pres(m, centreAttendu(fEmb, '106', 45, 50, 2))]}));
  /* textes tournés et alignés : la marque est le centre calculé */
  const TX = [['301', 10, 2, {deg: 30, ha: 1, va: 2}], ['302', 110, 1.5, {deg: -45, ha: 2, va: 1}], ['303', 210, 2.5, {deg: 90, ha: 1, va: 3}],
    ['304', 310, 2, {ha: 2, va: 3}], ['305', 410, 2, {deg: 20}]];
  const fAl = fondFictif(TX.map(([s, x, h, o]) => parc(x - 30, -30, x + 30, 50) + texteDxf('PARCELLETEX', s, x, 10, h, o)));
  /* 305 : texte de deux lignes (posé après la lecture, comme un MTEXT) */
  const k305 = fAl.T.findIndex(t => t.t === '305'); if (k305 >= 0) fAl.T[k305].t = '305\nLOT FICTIF';
  TX.forEach(([s, x, h, o]) => {
    const txt = s === '305' ? '305\nLOT FICTIF' : s;
    controle('c12 : texte « ' + txt.replace('\n', ' / ') + ' » (' + (o.deg || 0) + '°, ha ' + (o.ha || 0) + ', va ' + (o.va || 0) + ') : la marque est le centre calculé', () => {
      const r = V.reperer(fAl, {refCad: 'AB ' + s}, O0), c = centreAttendu(fAl, txt, x, 10, h, o);
      return r && r.etat === 'trouve' && r.marques.length === 1 && pres(r.marques[0], c) && egal(r.cadre, boiteR(fAl, x - 30, -30, x + 30, 50), 1e-4) || 'obtenu ' + J(r && [r.etat, r.marques, r.cadre]) + ', centre attendu ' + J(c);
    });
  });
  const fRepli = fondFictif([parc(0, 0, 4, 10), num('106 ET UN TEXTE LONG', 1, 5)]);
  controle('c13 : point d\'insertion dans un contour, centre hors de tout contour : ce contour (repli)', () => trouvee(V.reperer(fRepli, ref106, O0), {items: AB106, libelle: 'parcelle AB 106', cadre: boiteR(fRepli, 0, 0, 4, 10), tol: 1e-4, dans: [m => pres(m, centreAttendu(fRepli, '106 ET UN TEXTE LONG', 1, 5, 2))]}));
  const fMasque = fondFictif([parc(0, 0, 20, 30), num('106', 8, 15), parc(100, 0, 120, 30, 'PARCELLE2')], ['PARCELLE']);
  controle('c14 : calque PARCELLE masqué : ses contours ne comptent pas (trouvée sans cadre)', () => {
    const cq = fMasque.calques.filter(c => c.nom === 'PARCELLE')[0]; if (!cq || cq.vis !== false) return 'calque non masqué à la lecture : ' + J(cq);
    return trouvee(V.reperer(fMasque, ref106, O0), {items: AB106, libelle: 'parcelle AB 106', cadre: null, dans: [m => pres(m, centreAttendu(fMasque, '106', 8, 15, 2))]});
  });
  return {fDoute};
}

/* ---------- d : vue ---------- */
function ajuste(b, w, h, rot){ const v = new V.Vue(w, h); v.rot = rot || 0; v.ajuster(b, 40); return v; }
function vues(){
  controle('d1 : contour de 5 × 5 m sur 2 400 × 1 800 px : échelle plafonnée à 60 px/m, centre du cadre', () => attendu(V.vueRepere({cadre: [0, 0, 5, 5], marques: [{x: 2, y: 3}]}, 2400, 1800, 0), {cx: 2.5, cy: 2.5, s: 60}, 1e-9));
  controle('d2 : contour de 5 × 5 m sur 800 × 600 px : celle de Vue.ajuster (cadre élargi de 8 m, marge 40 px), sous le plafond', () => {
    const v = ajuste([-8, -8, 13, 13], 800, 600); return v.s < 60 && v.s >= 8 && attendu(V.vueRepere({cadre: [0, 0, 5, 5], marques: [{x: 2, y: 3}]}, 800, 600, 0), {cx: v.cx, cy: v.cy, s: v.s}, 1e-9);
  });
  controle('d3 : contour de 2 km : 8 px/m, centré sur la marque', () => attendu(V.vueRepere({cadre: [0, 0, 2000, 2000], marques: [{x: 1000.5, y: 500.25}]}, 800, 600, 0), {cx: 1000.5, cy: 500.25, s: 8}, 1e-9));
  controle('d4 : contour moyen (60 × 40 m) : échelle et centre de Vue.ajuster', () => {
    const v = ajuste([92, 192, 168, 248], 800, 600); return v.s >= 8 && v.s <= 60 && attendu(V.vueRepere({cadre: [100, 200, 160, 240], marques: [{x: 0, y: 0}]}, 800, 600, 0), {cx: v.cx, cy: v.cy, s: v.s}, 1e-9);
  });
  controle('d5 : sans cadre : 30 px/m sur la marque', () => attendu(V.vueRepere({cadre: null, marques: [{x: 7, y: 9}]}, 800, 600, 0), {cx: 7, cy: 9, s: 30}, 1e-9));
  controle('d6 : vue tournée de 30° : l\'échelle de Vue.ajuster avec cette rotation', () => {
    const rot = Math.PI / 6, v = ajuste([-8, -8, 48, 28], 800, 600, rot), v0 = ajuste([-8, -8, 48, 28], 800, 600, 0);
    if (Math.abs(v.s - v0.s) < 1e-6) return 'témoin : la rotation ne change pas l\'échelle';
    return attendu(V.vueRepere({cadre: [0, 0, 40, 20], marques: [{x: 1, y: 1}]}, 800, 600, rot), {cx: v.cx, cy: v.cy, s: Math.min(v.s, 60)}, 1e-9);
  });
}

/* ---------- e : messages ---------- */
function messages(){
  const i104 = it('AB', '104'), i105 = it('AB', '105'), i106 = it('AB', '106'), PL = 'Fond > Chercher sur le plan';
  const T = (items, manquants) => ({etat: 'trouve', items, libelle: '', cadre: [0, 0, 1, 1], marques: [{x: 0, y: 0}], manquants});
  const cas = [
    ['e1 : trouvée', T([i106], []), 'Plan centré sur la parcelle AB 106', 4000],
    ['e2 : trouvée, n° sans section', T([it('', '106')], []), 'Plan centré sur la parcelle 106', 4000],
    ['e3 : deux trouvées', T([i104, i105], []), 'Plan centré sur les parcelles AB 104 et AB 105', 4000],
    ['e4 : trouvée, un manquant', T([i104, i105], [i105]), 'Plan centré sur la parcelle AB 104 ; AB 105 introuvable sur ce plan', 6000],
    ['e5 : trouvée, deux manquants', T([i104, i105, i106], [i105, i106]), 'Plan centré sur la parcelle AB 104 ; AB 105 et AB 106 introuvables sur ce plan', 6000],
    ['e6 : absente', {etat: 'rien', raison: 'absente', items: [i106], libelle: 'parcelle AB 106'}, 'Parcelle AB 106 introuvable sur ce plan : ' + PL, 6000],
    ['e7 : absentes', {etat: 'rien', raison: 'absente', items: [i104, i105], libelle: 'parcelles AB 104 et AB 105'}, 'Parcelles AB 104 et AB 105 introuvables sur ce plan : ' + PL, 6000],
    ['e8 : sans n° (une)', {etat: 'rien', raison: 'sansNumeros', items: [i106], libelle: 'parcelle AB 106'}, 'Parcelle AB 106 : aucun n° de parcelle reconnu sur ce plan ; cherchez-la : ' + PL, 6000],
    ['e9 : sans n° (deux)', {etat: 'rien', raison: 'sansNumeros', items: [i104, i105], libelle: 'parcelles AB 104 et AB 105'}, 'Parcelles AB 104 et AB 105 : aucun n° de parcelle reconnu sur ce plan ; cherchez-les : ' + PL, 6000],
    ['e10 : illisible', {etat: 'rien', raison: 'illisible', items: [], ref: 'voir plan'}, 'Référence cadastrale « voir plan » non reconnue : le plan n\'est pas centré sur la parcelle', 5000],
    ['e11 : vide', {etat: 'rien', raison: 'vide', items: []}, '', 0],
    ['e12 : doute', {etat: 'doute', items: [i106], libelle: 'parcelle AB 106', candidats: []}, '', 0],
  ];
  cas.forEach(([nom, r, msg, ms]) => controle(nom + ' : ' + J({msg, ms}), () => attendu(V.messageRepere(r), {msg, ms})));
  controle('e13 : message du repérage réel de « AB 106 » sur la démonstration', () => attendu(V.messageRepere(V.reperer(demo, {refCad: 'AB 106'}, O0)), {msg: 'Plan centré sur la parcelle AB 106', ms: 4000}));
}

/* ---------- f : temps ---------- */
function temps(){
  const ents = [], NX = 60, NY = 50;
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++){
    const x = i * 20, y = j * 30, n = 1 + j * NX + i;
    ents.push(parc(x, y, x + 20, y + 30), num(String(n), x + 8, y + 15), texteDxf('TEXTES', 'BAT ' + n, x + 3, y + 5, 1));
  }
  const f = sur(() => fondFictif(ents));
  controle('f : 3 000 parcelles fermées, 6 000 textes : médiane de 5 appels sous 50 ms (après un appel d\'échauffement), résultat juste', () => {
    if (typeof f === 'string') return f;
    if (f.L.length !== 3000 || f.T.length !== 6000) return 'fond : ' + f.L.length + ' traits, ' + f.T.length + ' textes';
    V.reperer(f, {refCad: 'AB 1525'}, O0);
    const t = [], res = [];
    for (let k = 0; k < 5; k++){ const t0 = process.hrtime.bigint(); res.push(V.reperer(f, {refCad: 'AB 1525'}, O0)); t.push(Number(process.hrtime.bigint() - t0) / 1e6); }
    t.sort((a, b) => a - b);
    const r = res[0], ok = r && r.etat === 'trouve' && egal(r.cadre, boiteR(f, 480, 750, 500, 780), 1e-3) && pres(r.marques[0], centreAttendu(f, '1525', 488, 765, 2));
    R.info('f : médiane ' + t[2].toFixed(1) + ' ms (5 appels : ' + t.map(x => x.toFixed(1)).join(', ') + ')');
    return ok && t[2] < 50 || 'médiane ' + t[2].toFixed(1) + ' ms ; résultat ' + J(r && [r.etat, r.cadre, r.marques]);
  });
}

/* ---------- g : pureté ---------- */
function purete(fDoute){
  const instant = f => JSON.stringify(Object.assign({}, f, {xy: Array.from(f.xy)}));
  for (const [nom, f, c] of [['démonstration, « AB 106, AB 999 »', demo, {refCad: 'AB 106, AB 999'}], ['doute', fDoute, {refCad: 'AB 106'}]]){
    controle('g : reperer (' + nom + ') ne change ni le fond (xy compris) ni la cible', () => {
      const a = instant(f), ac = JSON.stringify(c), r = V.reperer(f, c, {x: 1, y: 2});
      if (!r || !r.etat) return 'résultat ' + J(r);
      return instant(f) === a && JSON.stringify(c) === ac || 'fond ou cible modifiés';
    });
  }
}

(async () => {
  lecture();
  demonstration();
  const {fDoute} = fondsEcrits();
  vues();
  messages();
  temps();
  purete(fDoute);
  R.fin();
})().catch(e => { console.log('ERREUR ' + (e && e.stack || e)); process.exitCode = 1; });
