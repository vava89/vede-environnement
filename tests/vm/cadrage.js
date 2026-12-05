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
// g : pureté : ni le fond (xy compris) ni la cible ne changent ;
// h (m183) : VCroquis.textesReconnus, textes des calques de n° de parcelle, de n° de voirie et de noms de voie, visibles ou masqués
//     (démonstration : nombres calculés ici ; calques masqués ; fond absent, vide ou sans textes ; style déduit du nom du calque ; pureté) ;
// i (m183) : VCroquis.chercherFond (« Chercher sur le plan ») : 43 frappes comparées au filtre d'avant m183, réécrit ici (mêmes textes,
//     même ordre) ; repli sur une référence cadastrale quand ce filtre ne trouve rien (« AB 0104 », « 99001000AB0104 », « AB 105, 104 »,
//     « parcelle 104 », deux sections ; refusé avec un autre mot, une adresse ou un n° absent) ; au plus 12 ; repli limité aux calques
//     de n° de parcelle, masqués compris ; n° écrits « 0104 » ou « AB105 » : lus comme reperer les lit (ce qu'il cadre, la même
//     référence le trouve), « 1040 » ne vaut pas 104 ; valeur ou fond absents ; pureté.
// j (m184) : VCroquis.classerFonds, fonds de l'étude classés pour le choix du fond d'un croquis neuf : ceux qui contiennent toutes les
//     parcelles du dossier, puis une partie (mention : les seules parcelles trouvées), puis un n° à plusieurs endroits, puis les autres,
//     chacun dans l'ordre reçu ; mentions exactes au singulier et au pluriel ; [], tableau creux (même longueur) et non-tableau ; élément nul
//     ou sans textes ; cible vide, illisible ou absente : ordre reçu, sans mention ; fond dont la lecture lève ; pureté ; temps (quatre fonds
//     de la taille de celui de f, sous 200 ms). messageRepere passe désormais par la même liste des parcelles trouvées : e1 à e13 le couvrent
//     (cas trouvés : e1 à e5 et e13), inchangés.
// k (m185) : VCroquis.zoneLibre, partie du canevas qu'un panneau ouvert ne cache pas (à droite en paysage, en bas en portrait, à gauche,
//     en haut) : 160 px au moins dans les deux sens, la plus grande en aire, égalités dans l'ordre au-dessus, au-dessous, à gauche, à droite ;
//     panneau absent, illisible (valeur non finie, champ en texte ou absent), vide ou retourné, hors du canevas ou ne le touchant que par
//     un bord, couvrant tout : le canevas entier ; débordement : comme le panneau coupé ; objet neuf, panneau inchangé ; VCroquis.recentrer,
//     centre qui fait paraître le centre d'une vue au centre de la zone (quatre rotations, quatre zones, à 1e-6 px ; canevas entier : centre
//     exactement inchangé ; rotation absente : nulle ; ni la vue ni la zone ne changent).
// Sur a3b9c90 (avant m182) : 0/105, chaque contrôle échoue (fonctions absentes), sans plantage ; après m182 : 105/105.
// Sur 52dfdf1 (avant m183) : 105/187, h et i échouent (fonctions absentes), sans plantage ; après : 187/187 (avec le repli qui
// compare des mots entiers, première version de m183 : 178/187, neuf contrôles des n° « 0104 » et « AB105 » échouent).
// Sur 65962a6 (avant m184) : 187/196, j échoue (fonction absente : « V.classerFonds is not a function »), sans plantage ; après : 196/196.
// Sur c94c2e1 (avant m185) : 196/213, k échoue (fonctions absentes : « V.zoneLibre is not a function », « V.recentrer is not a function »),
// sans plantage ; après : 213/213.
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

/* ---------- h : textes reconnus (m183) ---------- */
const instantFond = f => JSON.stringify(Object.assign({}, f, {xy: Array.from(f.xy)}));
/* comptes attendus, faits ici d'après le style de chaque calque (posé par preparerFond) */
function comptes(f){
  const n = {parcelles: 0, numeros: 0, voies: 0};
  f.T.forEach(t => { const s = f.calques[t.c].style; if (s === 'parcelletex') n.parcelles++; else if (s === 'numvoie') n.numeros++; else if (s === 'voie') n.voies++; });
  return n;
}
function reconnus(){
  const att = comptes(demo);
  R.info('h : démonstration : ' + att.parcelles + ' n° de parcelle, ' + att.numeros + ' n° de voirie, ' + att.voies + ' noms de voie (comptés ici)');
  controle('h1 : textesReconnus(démonstration) rend les comptes faits ici d\'après le style des calques : ' + J(att), () => {
    if (!att.parcelles || !att.numeros || !att.voies) return 'comptes de la démonstration incomplets : ' + J(att);
    return attendu(V.textesReconnus(demo), att);
  });
  /* calques des n° de parcelle et des n° de voirie masqués : comptés quand même ; un calque « TEXTES » (style autre) ne compte pas */
  const fMasque = fondFictif([parc(0, 0, 20, 30), num('106', 8, 15), num('107', 28, 15), texteDxf('NUMVOIE', '12', 5, -5, 2),
    texteDxf('VOIETEX', 'RUE FICTIVE', 10, -10, 2), texteDxf('VOIETEX', 'ALLEE DES ESSAIS', 10, 40, 2), texteDxf('TEXTES', 'BAT 3', 3, 5, 1)], ['PARCELLETEX', 'NUMVOIE']);
  controle('h2 : calques des n° de parcelle et des n° de voirie masqués : comptés ; calque « TEXTES » : non compté ({2, 1, 2})', () => {
    const vis = ['PARCELLETEX', 'NUMVOIE'].map(n => (fMasque.calques.filter(c => c.nom === n)[0] || {}).vis);
    if (vis[0] !== false || vis[1] !== false) return 'calques non masqués à la lecture : ' + J(vis);
    return attendu(V.textesReconnus(fMasque), {parcelles: 2, numeros: 1, voies: 2});
  });
  controle('h3 : fond absent, vide ou sans textes : {0, 0, 0}', () => {
    const zero = {parcelles: 0, numeros: 0, voies: 0}, fTraits = fondFictif([parc(0, 0, 20, 30)]);
    for (const [nom, f] of [['null', null], ['undefined', undefined], ['{}', {}], ['{T: [], calques: []}', {T: [], calques: []}], ['traits seuls', fTraits]]){
      const r = V.textesReconnus(f); if (!egal(r, zero)) return nom + ' : obtenu ' + J(r);
    }
    return true;
  });
  controle('h4 : calques sans style : style déduit du nom du calque, comme reperer', () =>
    attendu(V.textesReconnus(Object.assign({}, demo, {calques: demo.calques.map(c => ({nom: c.nom, vis: c.vis}))})), att));
  controle('h5 : pureté : ni la démonstration ni le fond aux calques masqués ne changent (xy compris)', () => {
    const a = instantFond(demo), b = instantFond(fMasque), r = V.textesReconnus(demo);
    V.textesReconnus(fMasque);
    if (!r || typeof r !== 'object') return 'résultat ' + J(r);
    return instantFond(demo) === a && instantFond(fMasque) === b || 'fond modifié';
  });
}

/* ---------- i : Chercher sur le plan (m183) ---------- */
/* filtre de chercherSurPlan avant m183 (52dfdf1), réécrit à l'identique */
const normBase = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function filtreBase(fond, valeur){
  const q = normBase(valeur).trim();
  if (!q) return [];
  return fond.T.filter(t => { const n = normBase(t.t).replace(/\s+/g, ' '); return /^\d+$/.test(q) ? n.split(/[^a-z0-9]+/).indexOf(q) >= 0 : n.indexOf(q) >= 0; }).slice(0, 12);
}
/* frappes que la base trouve, ou ne trouve pas sans qu'une parcelle du plan soit lue : le même rendu, les mêmes textes, dans le même ordre */
const FRAPPES = ['104', '106', '201', '209', '12', ' 12 ', '1', '2', '3', '10', '17', '18', 'rue', 'Rue Fictive', 'FICTIVE', 'rue fictive ', 'allee', 'Allée des',
  'des essais', 'ESSAIS', 'ess', 'es', 'e', 'É', 'r', '', '   ', '999', '0', '01', '20', 'ZZZ', 'rue inconnue', 'rue  fictive', '10 4', '1,5', 'RUE 12', 'n° 12', 'AB',
  '12 rue Fictive', '40 rue Fictive', '7 allée des Essais', 'lieu-dit Fictif'];
/* frappes d'une référence cadastrale : textes attendus, par leur valeur, sur le calque des n° de parcelle de la démonstration */
const REFS = [['AB 0104', ['104']], ['ab104', ['104']], ['000 AB 0104', ['104']], ['99001000AB0104', ['104']], ['Section AB n°104', ['104']],
  ['parcelle 104', ['104']], ['0104', ['104']], ['AB 104, 105', ['104', '105']], ['AB 105, 104', ['105', '104']], ['Réf. cad. : AB 106', ['106']],
  ['AB 106 et 107', ['106', '107']], ['AB 106 AC 106', ['106']], ['AB 12', []], ['AB 999', []], ['AB 106 lieu-dit Fictif', []],
  ['12 rue Fictive', []], ['40 rue Fictive', []]];
const valeurs = r => Array.isArray(r) ? r.map(t => t && t.t) : r;
/* mêmes objets du fond, dans le même ordre */
const memes = (r, att) => Array.isArray(r) && r.length === att.length && r.every((t, k) => t === att[k]) || 'obtenu ' + J(valeurs(r)) + ' au lieu de ' + J(valeurs(att));
const nDemo = s => demo.T.filter(t => t.t === s && demo.calques[t.c].style === 'parcelletex');
function chercher(){
  if (FRAPPES.length < 25) throw new Error('table des frappes trop courte');
  const a0 = instantFond(demo);
  FRAPPES.forEach(q => controle('i : chercherFond(démonstration, ' + J(q) + ') = filtre de la base, ' + J(valeurs(filtreBase(demo, q))), () => memes(V.chercherFond(demo, q), filtreBase(demo, q))));
  REFS.forEach(([q, att]) => controle('i : « ' + q + ' » : ' + (att.length ? J(att) + ', textes du calque des n° de parcelle, dans l\'ordre de lecture' : 'aucun texte'), () => {
    const exp = []; att.forEach(s => nDemo(s).forEach(t => { if (exp.indexOf(t) < 0) exp.push(t); }));
    if (exp.length !== att.length) return 'démonstration : ' + J(att) + ' introuvables';
    if (filtreBase(demo, q).length) return 'la base trouve déjà « ' + q + ' »';
    return memes(V.chercherFond(demo, q), exp);
  }));
  /* quinze parcelles « 106 » et quinze « RUE FICTIVE » : au plus 12, les premiers dans l'ordre du fond */
  const ents = [];
  for (let k = 0; k < 15; k++) ents.push(parc(k * 20, 0, k * 20 + 20, 30), num('106', k * 20 + 8, 15), texteDxf('VOIETEX', 'RUE FICTIVE', k * 20 + 10, -10, 2));
  const f15 = fondFictif(ents), n15 = f15.T.filter(t => t.t === '106');
  controle('i : au plus 12 : « 106 » et « fictive » comme la base (12 textes) ; « AB 106 » : les 12 premiers n° du fond', () => {
    if (n15.length !== 15) return 'fond : ' + n15.length + ' n°';
    for (const q of ['106', 'fictive']){ const b = filtreBase(f15, q), v = memes(V.chercherFond(f15, q), b); if (b.length !== 12) return 'base : ' + b.length; if (v !== true) return q + ' : ' + v; }
    return memes(V.chercherFond(f15, 'AB 106'), n15.slice(0, 12));
  });
  /* « 106 » sur un calque « TEXTES », sur les n° de voirie et sur le calque des n° de parcelle, masqué (deux fois) */
  const fSt = fondFictif([parc(0, 0, 20, 30), texteDxf('TEXTES', '106', 3, 5, 1), texteDxf('NUMVOIE', '106', 5, -5, 2), num('106', 8, 15), parc(20, 0, 40, 30), num('106', 28, 15)], ['PARCELLETEX']);
  controle('i : référence : seuls les n° du calque des n° de parcelle comptent, masqué compris, dans l\'ordre du fond ; « 106 » : les quatre textes, comme la base', () => {
    const p = fSt.T.filter(t => fSt.calques[t.c].nom === 'PARCELLETEX');
    if (p.length !== 2 || fSt.T.length !== 4) return 'fond : ' + J(valeurs(fSt.T));
    const v = memes(V.chercherFond(fSt, 'AB 106'), p);
    return v === true ? memes(V.chercherFond(fSt, '106'), filtreBase(fSt, '106')) : 'AB 106 : ' + v;
  });
  /* n° écrits avec des zéros de tête ou collés à la section : le repli les lit comme reperer (une suite de chiffres sans ses zéros de
     tête) ; « 1040 » ne vaut pas 104 ; les « 0104 » des n° de voirie et d'un calque « TEXTES » ne comptent pas pour le repli */
  const fZ = fondFictif([parc(0, 0, 20, 30), num('0104', 8, 15), parc(20, 0, 40, 30), num('AB105', 28, 15), parc(40, 0, 60, 30), num('1040', 48, 15),
    texteDxf('NUMVOIE', '0104', 5, -5, 2), texteDxf('TEXTES', '0104', 3, 5, 1)]);
  const nZ = s => fZ.T.filter(t => t.t === s && fZ.calques[t.c].style === 'parcelletex'), z0 = instantFond(fZ);
  [['AB 0104', ['0104']], ['AB 104', ['0104']], ['104', ['0104']], ['99001000AB0104', ['0104']], ['AB 105', ['AB105']], ['Section AB n°105', ['AB105']],
    ['AB 104, 105', ['0104', 'AB105']], ['AB 105, 104', ['AB105', '0104']], ['AB 1040', ['1040']], ['AB 10', []], ['AB 4', []]].forEach(([q, att]) =>
    controle('i : n° écrits « 0104 », « AB105 » et « 1040 » : « ' + q + ' » : ' + (att.length ? J(att) + ', du calque des n° de parcelle, comme reperer les lit' : 'aucun texte'), () => {
      const exp = []; att.forEach(s => nZ(s).forEach(t => exp.push(t)));
      if (exp.length !== att.length) return 'fond : ' + J(att) + ' introuvables';
      if (filtreBase(fZ, q).length) return 'la base trouve déjà « ' + q + ' »';
      return memes(V.chercherFond(fZ, q), exp);
    }));
  controle('i : « 0104 » tapé : les trois « 0104 » du filtre de la base (n° de parcelle, n° de voirie, calque « TEXTES »), dans l\'ordre du fond', () => {
    const b = filtreBase(fZ, '0104');
    return b.length === 3 ? memes(V.chercherFond(fZ, '0104'), b) : 'base : ' + J(valeurs(b));
  });
  controle('i : ce que reperer cadre, la même référence le trouve : « AB 0104 » et « AB 105 », marque de reperer au centre du seul texte trouvé', () => {
    for (const [q, s, x] of [['AB 0104', '0104', 8], ['AB 105', 'AB105', 28]]){
      const r = V.reperer(fZ, {refCad: q}, O0), c = centreAttendu(fZ, s, x, 15, 2), t = V.chercherFond(fZ, q);
      if (r.etat !== 'trouve') return q + ' : reperer ' + r.etat;
      if (!pres(r.marques[0], c, 1e-4)) return q + ' : marque ' + J(r.marques[0]) + ' au lieu de ' + J(c);
      if (!Array.isArray(t) || t.length !== 1 || t[0].t !== s) return q + ' : chercherFond ' + J(valeurs(t));
    }
    return true;
  });
  controle('i : valeur ou fond absents : []', () => {
    for (const [f, q] of [[demo, null], [demo, undefined], [demo, ''], [null, '104'], [null, 'AB 104'], [undefined, 'AB 104'], [{}, 'AB 104'], [{T: [], calques: []}, 'AB 104']]){
      const r = V.chercherFond(f, q); if (!Array.isArray(r) || r.length) return J([f && 'fond', q]) + ' : obtenu ' + J(valeurs(r));
    }
    return true;
  });
  controle('i : pureté : ni la démonstration ni les fonds écrits ici ne changent (xy compris)', () => {
    const a = instantFond(f15), b = instantFond(fSt);
    V.chercherFond(f15, 'AB 106'); V.chercherFond(fSt, 'AB 106'); V.chercherFond(demo, 'AB 104, 105'); V.chercherFond(fZ, 'AB 104, 105');
    return instantFond(demo) === a0 && instantFond(f15) === a && instantFond(fSt) === b && instantFond(fZ) === z0 || 'fond modifié';
  });
}

/* ---------- j : fonds de l'étude classés pour le choix du fond d'un croquis neuf (m184) ---------- */
/* parcelle n : contour de 20 × 30 m au coin (x, y), n° au milieu */
const parcN = (n, x, y) => parc(x, y, x + 20, y + 30) + num(n, x + 8, y + 15);
const AB45 = {refCad: 'AB 104, AB 105'}, M45 = 'contient les parcelles AB 104 et AB 105', D45 = 'parcelles AB 104 et AB 105 à plusieurs endroits';
/* classement lu : [nom du fond, état, mention], les fonds nommés par la table N */
const lu = (r, N) => Array.isArray(r) ? r.map(c => c && typeof c === 'object' ? [N.has(c.fond) ? N.get(c.fond) : '(autre objet)', c.etat, c.mention] : J(c)) : 'résultat ' + J(r);
/* grand fond, comme celui de f : 3 000 parcelles fermées, 6 000 textes */
function grandFond(){
  const ents = [];
  for (let j = 0; j < 50; j++) for (let i = 0; i < 60; i++){
    const x = i * 20, y = j * 30, n = 1 + j * 60 + i;
    ents.push(parc(x, y, x + 20, y + 30), num(String(n), x + 8, y + 15), texteDxf('TEXTES', 'BAT ' + n, x + 3, y + 5, 1));
  }
  return fondFictif(ents);
}
function classement(fDoute){
  const fT = fondFictif([parcN('104', 0, 0), parcN('105', 20, 0)]), fP4 = fondFictif([parcN('104', 0, 0), parcN('201', 20, 0)]), fP5 = fondFictif([parcN('105', 0, 0)]);
  const fD4 = fondFictif([parcN('104', 0, 0), parcN('104', 0, 400), parcN('105', 20, 0)]), fD5 = fondFictif([parcN('105', 0, 0), parcN('105', 0, 400)]);
  const fAbs = fondFictif([parcN('201', 0, 0), parcN('202', 20, 0)]), fSansN = fondFictif([parc(0, 0, 20, 30), texteDxf('TEXTES', '104', 8, 15, 2)]);
  const fVide = {nom: 'vide', T: [], L: [], calques: []}, sansT = {nom: 'sans textes'}, fT6 = fondFictif([parcN('106', 0, 0)]);
  /* fond dont la lecture des textes lève */
  const piege = {nom: 'piège'}; Object.defineProperty(piege, 'T', {get(){ throw new Error('lecture impossible'); }, enumerable: true});
  const N = new Map([[demo, 'démonstration'], [fT, 'les deux'], [fP4, '104 seule'], [fP5, '105 seule'], [fD4, '104 à deux endroits'], [fD5, '105 à deux endroits'],
    [fAbs, 'aucune'], [fSansN, 'sans n°'], [fVide, 'vide'], [sansT, 'sans textes'], [null, 'null'], [undefined, 'undefined'], [fT6, '106'], [fDoute, '106 à deux endroits'], [piege, 'piège']]);
  /* témoins : les fonds écrits ici donnent les repérages voulus (reperer, d'avant m184) */
  const temoins = () => {
    for (const [f, e, nm] of [[demo, 'trouve', 0], [fT, 'trouve', 0], [fP4, 'trouve', 1], [fP5, 'trouve', 1], [fD4, 'doute'], [fD5, 'doute'], [fAbs, 'rien'], [fSansN, 'rien'], [fVide, 'rien'], [sansT, 'rien']]){
      const r = V.reperer(f, AB45, O0); if (r.etat !== e || (nm != null && r.manquants.length !== nm)) return 'témoin « ' + N.get(f) + ' » : ' + J([r.etat, r.manquants]);
    }
    const p = sur(() => V.reperer(piege, ref106, O0));
    return typeof p === 'string' && /^exception/.test(p) || 'témoin « piège » : reperer ne lève pas (' + J(p) + ')';
  };
  const MELE = [fAbs, fD4, fP4, demo, fSansN, fP5, null, fD5, fT, fVide, sansT];
  controle('j1 : « AB 104, AB 105 », onze fonds mêlés : ceux qui contiennent les deux, puis une seule, puis une à plusieurs endroits, puis les autres, chacun dans l\'ordre reçu ; '
    + 'mêmes objets, même longueur, tableau neuf', () => {
    const t = temoins(); if (t !== true) return t;
    const r = V.classerFonds(MELE, AB45), att = [demo, fT, fP4, fP5, fD4, fD5, fAbs, fSansN, null, fVide, sansT];
    return Array.isArray(r) && r !== MELE && r.length === att.length && r.every((c, k) => c && c.fond === att[k]) || 'obtenu ' + J(lu(r, N));
  });
  controle('j2 : états et mentions exacts : « ' + M45 + ' » ; partiel : la seule parcelle trouvée ; « ' + D45 + ' » ; \'\' pour les autres (null, sans textes compris) ; trois clés', () => {
    const r = V.classerFonds(MELE, AB45);
    const att = [['démonstration', 'trouve', M45], ['les deux', 'trouve', M45], ['104 seule', 'partiel', 'contient la parcelle AB 104'], ['105 seule', 'partiel', 'contient la parcelle AB 105'],
      ['104 à deux endroits', 'doute', D45], ['105 à deux endroits', 'doute', D45], ['aucune', 'rien', ''], ['sans n°', 'rien', ''], ['null', 'rien', ''], ['vide', 'rien', ''], ['sans textes', 'rien', '']];
    const cles = Array.isArray(r) && r.every(c => c && J(Object.keys(c).sort()) === J(['etat', 'fond', 'mention']));
    return cles ? attendu(lu(r, N), att) : 'clés ' + J(Array.isArray(r) ? r.map(c => c && Object.keys(c)) : r);
  });
  controle('j3 : « AB 106 » (une parcelle) : « contient la parcelle AB 106 », puis « parcelle AB 106 à plusieurs endroits » ; « 106 » : « contient la parcelle 106 »', () => {
    const r = V.classerFonds([fAbs, fDoute, fT6, demo, undefined], ref106), r2 = V.classerFonds([fDoute, fT6], {refCad: '106'});
    const a = attendu(lu(r, N), [['106', 'trouve', 'contient la parcelle AB 106'], ['démonstration', 'trouve', 'contient la parcelle AB 106'], ['106 à deux endroits', 'doute', 'parcelle AB 106 à plusieurs endroits'], ['aucune', 'rien', ''], ['undefined', 'rien', '']]);
    return a === true ? attendu(lu(r2, N), [['106', 'trouve', 'contient la parcelle 106'], ['106 à deux endroits', 'doute', 'parcelle 106 à plusieurs endroits']]) : a;
  });
  controle('j4 : partiel au pluriel : « AB 104, AB 105, AB 999 » : la démonstration « contient les parcelles AB 104 et AB 105 » (999 non nommée), dans l\'ordre reçu', () => {
    const r = V.classerFonds([fP4, fAbs, demo, fT], {refCad: 'AB 104, AB 105, AB 999'});
    return attendu(lu(r, N), [['104 seule', 'partiel', 'contient la parcelle AB 104'], ['démonstration', 'partiel', M45], ['les deux', 'partiel', M45], ['aucune', 'rien', '']]);
  });
  controle('j5 : [] → [] (tableau neuf) ; tableau creux : même longueur, le trou en « rien » ; non-tableau (undefined, null, objet, texte, nombre, un fond seul, objet à longueur) → []', () => {
    const v = [], r0 = V.classerFonds(v, AB45);
    if (!Array.isArray(r0) || r0.length || r0 === v) return '[] : obtenu ' + J(r0) + (r0 === v ? ' (le même tableau)' : '');
    const creux = [fAbs, , fT], rc = V.classerFonds(creux, AB45);
    const ac = attendu(lu(rc, N), [['les deux', 'trouve', M45], ['aucune', 'rien', ''], ['undefined', 'rien', '']]); if (ac !== true) return 'tableau creux : ' + ac;
    for (const x of [undefined, null, {}, 'AB 106', 42, demo, {length: 2, 0: demo, 1: fT}]){
      const r = V.classerFonds(x, AB45); if (!Array.isArray(r) || r.length) return J(x && x.nom || x) + ' : obtenu ' + J(lu(r, N));
    }
    return true;
  });
  controle('j6 : cible vide, faite d\'espaces, illisible, sans référence, nulle ou absente : ordre reçu, tous « rien », sans mention', () => {
    const L = [fAbs, fD4, fP4, demo, null], att = L.map(f => [N.get(f), 'rien', '']);
    for (const c of [{refCad: ''}, {refCad: '   '}, {refCad: 'voir plan'}, {}, null, undefined]){
      const r = V.classerFonds(L, c), a = attendu(lu(r, N), att); if (a !== true) return J(c) + ' : ' + a;
    }
    const r = V.classerFonds(L); return attendu(lu(r, N), att);
  });
  controle('j7 : un fond dont la lecture des textes lève : rangé avec les autres (« rien »), sans lever ; les autres classés', () => {
    const t = temoins(); if (t !== true) return t;
    const r = V.classerFonds([piege, fD4, fT, fAbs], AB45);
    return attendu(lu(r, N), [['les deux', 'trouve', M45], ['104 à deux endroits', 'doute', D45], ['piège', 'rien', ''], ['aucune', 'rien', '']]);
  });
  controle('j8 : pureté : ni les fonds (xy compris), ni la liste, ni la cible ne changent', () => {
    const inst = f => f && f.xy ? instantFond(f) : JSON.stringify(f === undefined ? 'undefined' : f), L = MELE.concat([fDoute, fT6]), c = {refCad: 'AB 104, AB 105, AB 106'};
    const a = L.map(inst), copie = L.slice(), ac = JSON.stringify(c);
    const r = V.classerFonds(L, c);
    if (!Array.isArray(r) || r.length !== L.length) return 'résultat ' + J(lu(r, N));
    return L.length === copie.length && L.every((f, k) => f === copie[k] && inst(f) === a[k]) && JSON.stringify(c) === ac || 'fond, liste ou cible modifiés';
  });
  const G = sur(() => [grandFond(), grandFond(), grandFond(), grandFond()]);
  controle('j9 : temps : quatre fonds de 3 000 parcelles et 6 000 textes, « AB 1525 » : médiane de 5 appels sous 200 ms (après un appel d\'échauffement), résultat juste', () => {
    if (typeof G === 'string') return G;
    V.classerFonds(G, {refCad: 'AB 1525'});
    const t = [], res = [];
    for (let k = 0; k < 5; k++){ const t0 = process.hrtime.bigint(); res.push(V.classerFonds(G, {refCad: 'AB 1525'})); t.push(Number(process.hrtime.bigint() - t0) / 1e6); }
    t.sort((a, b) => a - b);
    const r = res[0], ok = Array.isArray(r) && r.length === 4 && r.every((c, k) => c.fond === G[k] && c.etat === 'trouve' && c.mention === 'contient la parcelle AB 1525');
    R.info('j9 : médiane ' + t[2].toFixed(1) + ' ms (5 appels : ' + t.map(x => x.toFixed(1)).join(', ') + ')');
    return ok && t[2] < 200 || 'médiane ' + t[2].toFixed(1) + ' ms ; résultat ' + J(Array.isArray(r) ? r.map(c => [c.etat, c.mention]) : r);
  });
}

/* ---------- k (m185) : zone libre du canevas, panneau ouvert ; recentrage d'une vue sur cette zone ---------- */
function zone(){
  const T = (w, h) => ({x: 0, y: 0, w, h}), CLES = J(['h', 'w', 'x', 'y']);
  /* zone rendue exactement (mêmes clés x, y, w, h, mêmes nombres) */
  const zAtt = (r, att) => !!r && typeof r === 'object' && J(Object.keys(r).sort()) === CLES && egal(r, att) || 'obtenu ' + J(r);
  /* cas [w, h, p, attendu] : le premier écart est nommé */
  const lot = cas => {
    for (const [w, h, p, att] of cas){
      const r = sur(() => V.zoneLibre(w, h, p)), a = zAtt(r, att);
      if (a !== true) return w + ' × ' + h + ', p = ' + (typeof p === 'number' && !isFinite(p) ? String(p) : J(p)) + ' : ' + a + ', attendu ' + J(att);
    }
    return true;
  };
  const P = (x, y, w, h) => ({x, y, w, h}), TOUT = T(1280, 800);
  controle('k1 : paysage 1280 × 800, panneau Fond à droite {870, 58, 410, 742} : la partie à gauche {0, 0, 870, 800} (la bande du haut, 58 px, '
    + 'trop basse) ; clés x, y, w, h exactement', () => lot([[1280, 800, P(870, 58, 410, 742), P(0, 0, 870, 800)]]));
  controle('k2 : portrait, panneau en bas : 800 × 1100, {0, 560, 800, 540} → {0, 0, 800, 560} ; 820 × 1180, {0, 640, 820, 540} → {0, 0, 820, 640}', () =>
    lot([[800, 1100, P(0, 560, 800, 540), P(0, 0, 800, 560)], [820, 1180, P(0, 640, 820, 540), P(0, 0, 820, 640)]]));
  controle('k3 : panneau à gauche {0, 0, 300, 800} : la partie à droite {300, 0, 980, 800}', () => lot([[1280, 800, P(0, 0, 300, 800), P(300, 0, 980, 800)]]));
  controle('k4 : panneau en haut {0, 0, 1280, 300} : la partie au-dessous {0, 300, 1280, 500}', () => lot([[1280, 800, P(0, 0, 1280, 300), P(0, 300, 1280, 500)]]));
  controle('k5 : p null, absent (appel à deux arguments), undefined, nombre, texte, NaN, booléen : le canevas entier', () => {
    const r0 = sur(() => V.zoneLibre(1280, 800)), a0 = zAtt(r0, TOUT); if (a0 !== true) return 'appel à deux arguments : ' + a0;
    const r1 = sur(() => V.zoneLibre(800, 1100)), a1 = zAtt(r1, T(800, 1100)); if (a1 !== true) return 'appel à deux arguments, 800 × 1100 : ' + a1;
    return lot([null, undefined, 42, 0, 'panneau', '', NaN, true, false].map(p => [1280, 800, p, TOUT]).concat([[800, 1100, null, T(800, 1100)], [800, 1100, 'p', T(800, 1100)]]));
  });
  controle('k6 : une valeur non finie (NaN, Infinity, -Infinity) dans chaque champ, un champ en texte (« 870 ») ou absent, objet vide, tableau : le canevas entier', () => {
    const base = P(870, 58, 410, 742), cas = [];
    for (const k of ['x', 'y', 'w', 'h']) for (const v of [NaN, Infinity, -Infinity, String(base[k]), undefined, null]){ const p = Object.assign({}, base); p[k] = v; cas.push([1280, 800, p, TOUT]); }
    const sansH = {x: 870, y: 58, w: 410};
    return lot(cas.concat([[1280, 800, sansH, TOUT], [1280, 800, {}, TOUT], [1280, 800, [870, 58, 410, 742], TOUT]]));
  });
  controle('k7 : largeur ou hauteur nulle ou négative (même « retournée » sur le panneau réel {1280, 58, -410, 742}) : le canevas entier', () =>
    lot([P(870, 58, 0, 742), P(870, 58, 410, 0), P(870, 58, -410, 742), P(870, 58, 410, -742), P(870, 58, -410, -742), P(1280, 58, -410, 742), P(870, 800, 410, -742)]
      .map(p => [1280, 800, p, TOUT])));
  controle('k8 : panneau hors du canevas (à droite, au-dessus, à gauche, au-dessous) ou qui ne le touche que par un bord ou un coin : le canevas entier', () =>
    lot([P(1300, 0, 400, 800), P(0, -500, 1280, 400), P(-500, 0, 400, 800), P(0, 900, 1280, 200), P(1280, 0, 300, 800), P(0, 800, 1280, 200),
      P(-300, 0, 300, 800), P(0, -200, 1280, 200), P(-100, -100, 100, 100), P(1280, 800, 100, 100), P(1280, -100, 100, 100)].map(p => [1280, 800, p, TOUT])));
  controle('k9 : panneau qui couvre tout le canevas ou n\'en laisse qu\'une bande trop étroite : le canevas entier', () =>
    lot([P(0, 0, 1280, 800), P(-10, -10, 2000, 2000), P(0, 1, 1280, 799), P(1, 0, 1279, 800), P(0, 0, 1121, 800)].map(p => [1280, 800, p, TOUT])));
  controle('k10 : panneau qui déborde du canevas : même zone que le panneau coupé à la main', () => {
    for (const [w, h, p, c, att] of [[1280, 800, P(870, -100, 1000, 2000), P(870, 0, 410, 800), P(0, 0, 870, 800)], [800, 1100, P(-50, 560, 900, 700), P(0, 560, 800, 540), P(0, 0, 800, 560)],
      [1280, 800, P(-100, 0, 400, 800), P(0, 0, 300, 800), P(300, 0, 980, 800)], [1280, 800, P(-20, -30, 1400, 330), P(0, 0, 1280, 300), P(0, 300, 1280, 500)]]){
      const a = lot([[w, h, p, att], [w, h, c, att]]); if (a !== true) return a;
    }
    return true;
  });
  controle('k11 : 160 px au moins dans les deux sens : bande du haut 1280 × 150 écartée (la gauche, 200 × 800, plus petite, gardée) ; aucune assez grande ; '
    + 'exactement 160 gardé ; 159,5 écarté', () =>
    lot([[1280, 800, P(200, 150, 1080, 650), P(0, 0, 200, 800)], [1280, 800, P(100, 100, 1100, 650), TOUT], [1280, 800, P(160, 0, 1120, 800), P(0, 0, 160, 800)],
      [1280, 800, P(0, 160, 1280, 640), P(0, 0, 1280, 160)], [1280, 800, P(159.5, 0, 1120.5, 800), TOUT], [1280, 800, P(0, 159.5, 1280, 640.5), TOUT]]));
  controle('k12 : la plus grande en aire (au-dessous plutôt qu\'au-dessus, à droite plutôt qu\'à gauche) ; égalité : la première dans l\'ordre au-dessus, '
    + 'au-dessous, à gauche, à droite', () =>
    lot([[1280, 800, P(300, 0, 200, 800), P(500, 0, 780, 800)], [1280, 800, P(0, 200, 1280, 100), P(0, 300, 1280, 500)],
      [1000, 1000, P(400, 400, 200, 200), P(0, 0, 1000, 400)], [1000, 1000, P(600, 0, 400, 400), P(0, 400, 1000, 600)], [1000, 1000, P(400, 0, 200, 1000), P(0, 0, 400, 1000)],
      [1000, 1000, P(0, 500, 500, 500), P(0, 0, 1000, 500)], [1000, 1000, P(0, 0, 500, 500), P(0, 500, 1000, 500)]]));
  controle('k13 : objet neuf à chaque appel, canevas entier compris (le modifier ne change pas l\'appel suivant) ; p inchangé (coupé ou non, autre clé '
    + 'gardée), p gelé accepté', () => {
    const p = {x: 870, y: 58, w: 410, h: 742, autre: 'garde'}, d = P(870, -100, 1000, 2000), ap = J(p), ad = J(d);
    const a = V.zoneLibre(1280, 800, p), b = V.zoneLibre(1280, 800, p);
    if (!a || a === b || a === p) return 'même objet rendu deux fois, ou p rendu';
    a.w = 1; a.x = 99;
    const c = V.zoneLibre(1280, 800, p); if (!egal(c, P(0, 0, 870, 800))) return 'après modification du résultat : ' + J(c);
    const t1 = V.zoneLibre(1280, 800, null), t2 = V.zoneLibre(1280, 800, null), t0 = V.zoneLibre(1280, 800, P(0, 0, 1280, 800));
    if (!t1 || t1 === t2 || t0 === t1) return 'canevas entier : même objet rendu deux fois';
    t1.w = 3; t0.h = 4;
    const t3 = V.zoneLibre(1280, 800, null); if (!egal(t3, TOUT)) return 'canevas entier après modification d\'un résultat : ' + J(t3);
    V.zoneLibre(1280, 800, d);
    const g = Object.freeze(P(0, 560, 800, 540)), rg = V.zoneLibre(800, 1100, g); if (!egal(rg, P(0, 0, 800, 560))) return 'p gelé : ' + J(rg);
    const gd = Object.freeze(P(870, -100, 1000, 2000)), rgd = V.zoneLibre(1280, 800, gd); if (!egal(rgd, P(0, 0, 870, 800))) return 'p gelé débordant : ' + J(rgd);
    return J(p) === ap && J(d) === ad || 'p modifié : ' + J(p) + ' ; ' + J(d);
  });
  /* recentrer : le point (v.cx, v.cy) paraît au centre de la zone, même échelle, même rotation */
  const VV = {cx: 1700123.456, cy: 8200456.789, s: 37.5}, ROTS = [0, .7, -2.5, Math.PI];
  const ZONES = [[1280, 800, P(0, 0, 870, 800), 'paysage'], [820, 1180, P(0, 0, 820, 640), 'portrait'], [1280, 800, P(300, 0, 980, 800), 'à droite'],
    [1280, 800, P(0, 300, 1280, 500), 'au-dessous']];
  const CLC = J(['cx', 'cy']);
  controle('k14 : recentrer, quatre rotations (0 ; 0,7 ; -2,5 ; π) × zones paysage, portrait, à droite, au-dessous : avec le centre rendu, (v.cx, v.cy) '
    + 'paraît au centre de la zone à 1e-6 px près (même échelle, même rotation) ; clés cx, cy exactement ; centre différent de celui de v', () => {
    for (const rot of ROTS) for (const [w, h, z, nom] of ZONES){
      const v = {cx: VV.cx, cy: VV.cy, s: VV.s, rot, w, h}, r = V.recentrer(v, z);
      if (!r || J(Object.keys(r).sort()) !== CLC) return nom + ', rot ' + rot + ' : clés ' + J(r && Object.keys(r));
      const u = new V.Vue(w, h); u.cx = r.cx; u.cy = r.cy; u.s = v.s; u.rot = rot;
      const e = u.ecran(v.cx, v.cy), zx = z.x + z.w / 2, zy = z.y + z.h / 2;
      if (!(Math.abs(e.x - zx) <= 1e-6 && Math.abs(e.y - zy) <= 1e-6)) return nom + ', rot ' + rot + ' : (v.cx, v.cy) à l\'écran en ' + J(e) + ', attendu ' + J({x: zx, y: zy});
      if (r.cx === v.cx && r.cy === v.cy) return nom + ', rot ' + rot + ' : centre inchangé';
    }
    return true;
  });
  controle('k15 : recentrer sur le canevas entier (tailles paires et impaires, quatre rotations, centre nul ou négatif) : le centre de v exactement (===)', () => {
    for (const rot of ROTS) for (const [w, h] of [[1280, 800], [1281, 801], [820, 1180], [333, 777]]) for (const [cx, cy] of [[VV.cx, VV.cy], [0, 0], [-12.25, 3.5e-7]]){
      const v = {cx, cy, s: VV.s, rot, w, h}, r = V.recentrer(v, T(w, h));
      if (!r || r.cx !== cx || r.cy !== cy) return w + ' × ' + h + ', rot ' + rot + ', centre ' + J([cx, cy]) + ' : obtenu ' + J(r);
    }
    return true;
  });
  controle('k16 : recentrer, rotation absente ou undefined : comme une rotation nulle, exactement (===)', () => {
    for (const [w, h, z, nom] of ZONES){
      const a = V.recentrer({cx: VV.cx, cy: VV.cy, s: VV.s, w, h}, z), b = V.recentrer({cx: VV.cx, cy: VV.cy, s: VV.s, rot: undefined, w, h}, z), c = V.recentrer({cx: VV.cx, cy: VV.cy, s: VV.s, rot: 0, w, h}, z);
      if (!a || !b || !c || a.cx !== c.cx || a.cy !== c.cy || b.cx !== c.cx || b.cy !== c.cy) return nom + ' : ' + J([a, b, c]);
    }
    return true;
  });
  controle('k17 : recentrer ne modifie ni v (objet simple ou instance de Vue) ni la zone ; résultat : objet neuf (ni v ni la zone)', () => {
    const v = {cx: VV.cx, cy: VV.cy, s: VV.s, rot: .7, w: 1280, h: 800}, u = new V.Vue(820, 1180), z = P(0, 0, 870, 800), z2 = P(0, 0, 820, 640);
    u.cx = VV.cx; u.cy = VV.cy; u.s = VV.s; u.rot = -2.5;
    const av = J(v), au = J(u), az = J(z), az2 = J(z2);
    const r = V.recentrer(v, z), r2 = V.recentrer(u, z2), r3 = V.recentrer(v, T(1280, 800));
    if (!r || !r2 || !r3 || r === v || r === z || r2 === u || r2 === z2 || r3 === v) return 'objet rendu : v, l\'instance ou la zone';
    return J(v) === av && J(u) === au && J(z) === az && J(z2) === az2 && u instanceof V.Vue || 'v, l\'instance ou la zone modifiés : ' + J([v, u, z, z2]);
  });
}

(async () => {
  lecture();
  demonstration();
  const {fDoute} = fondsEcrits();
  vues();
  messages();
  temps();
  purete(fDoute);
  reconnus();
  chercher();
  classement(fDoute);
  zone();
  R.fin();
})().catch(e => { console.log('ERREUR ' + (e && e.stack || e)); process.exitCode = 1; });
