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
// l (m209 ; souhait 14, Q17 d) : repli sur l'adresse du dossier quand la parcelle manque. VCroquis.repererDossier (l1, le test qui
//     reproduit : démonstration, sans référence, « 12 rue Fictive » : trouvé par l'adresse, cadre de la 106, marque dedans ; champs exacts,
//     message « Plan centré sur le 12 rue Fictive ») ; parcelle trouvée ou en doute : reperer tel quel ; « AB 999 », deux absentes,
//     « x », plan sans n° de parcelle : l'adresse, la parcelle jointe, messages de 6 s ; « 99 rue Fictive » : introuvable (sans
//     référence) ou la parcelle (avec) ; deux rues, deux « 12 » à 30/40 ou 10/100 m, un troisième près d'une autre voie ; autre voie,
//     voie inconnue, « 12 » ou « 12 rue » seuls, plan sans voie à mots : doute ; VCroquis.lireAdresse (39 lectures, accords de voie,
//     indices, tranches, tirets typographiques, complément numéroté avant l'adresse : « Appt 3 - 12 rue Fictive » vaut le 12, sur la
//     démonstration aussi, l17 bis ; reprise du 18 déc. : un n° collé à une lettre ou après un mot de complément (« Bât. A2 », « Log. 10 »,
//     « Hall 3 ») ne vaut pas le n° de voirie, 25 lectures, l17 ter, et sept adresses sur la démonstration, l17 quater ; tranche après
//     un mot inconnu, « Machin 2 - 12 », « Bâtiment B 12-14 » : lecture douteuse, doute entre les n°, l17 quinquies ; seconde reprise :
//     « n° » après un mot inconnu, tranche après le n° d'un complément, deux n° suivis d'un type : douteuses ; n° d'étage écarté ; mot
//     de complément sans n° gardé dans le nom de voie, 36 lectures, l17 sexies ; sur la démonstration, l17 septies ; « rue du Grand
//     Pavillon », l17 octies ; maisons de 6 m, indice de chaque n°, lecture douteuse dont un seul n° est sur le plan, l17 nonies ;
//     troisième passe : compléments répétés (« Appt 3 étage 2 12 Grande Rue »), routes (« RN 7 », « RD 12 »), Cidex, parcelles, tranche
//     à indice, nom sans type (« Maison 3 12 Grande Rue »), adresse de 6 000 caractères, 27 lectures, l17 decies ; repérage (« rue Neuve
//     Lot Les Acacias », voie du plan « RD 12 ROUTE DE FICTIF »), l17 undecies) ;
//     repli impossible (cible absente, adresse sans numéro, fond sans n° de voirie ou absent) ; décalage
//     du fond ; messageRepere des résultats de l'adresse ; fond et cible intacts ; fond de 3 000 parcelles : médiane de 5 appels sous 100 ms.
// Sur a3b9c90 (avant m182) : 0/105, chaque contrôle échoue (fonctions absentes), sans plantage ; après m182 : 105/105.
// Sur 52dfdf1 (avant m183) : 105/187, h et i échouent (fonctions absentes), sans plantage ; après : 187/187 (avec le repli qui
// compare des mots entiers, première version de m183 : 178/187, neuf contrôles des n° « 0104 » et « AB105 » échouent).
// Sur 65962a6 (avant m184) : 187/196, j échoue (fonction absente : « V.classerFonds is not a function »), sans plantage ; après : 196/196.
// Sur c94c2e1 (avant m185) : 196/213, k échoue (fonctions absentes : « V.zoneLibre is not a function », « V.recentrer is not a function »),
// sans plantage ; après : 213/213.
// Sur c08d4a0 (avant m209) : 215/248, l échoue (33 sur 35 : « V.repererDossier is not a function », « V.lireAdresse is not a function »,
// « V.repererAdresse is not a function », messages de l'adresse ; passent les deux doutes au message vide), sans plantage ; avec la
// reprise du 18 déc. : 215/251 ; après : 251/251 (première version de m209 : 246/248, l17 et l17 bis échouent : « Appt 3 - 12 rue
// Fictive » lu au n° 3, « 12–14 » au n° 14 ; seconde, avant la reprise du 18 déc. : 248/251, l17 ter à quinquies échouent : « Bât. A2
// - 12 rue Fictive » lu au n° 2, trouvé sur le 2). Seconde reprise du 18 déc. : sur c08d4a0, 215/255 (l : 40 échecs sur 42) ; avant elle,
// 249/255 : l17 et l17 ter (attendus changés : « Bâtiment 2 - 12-14 » et « Appt 3 - 12-14 » douteux, le 14 proposé aussi), l17 sexies
// à nonies (« 3e étage 12 » trouvé sur le 3, « 12 rue du Grand Pavillon » coupé à GRAND, maison de 6 m écartée…) ; après : 255/255.
// Relecture de la seconde reprise : sur c08d4a0, 215/257 ; avant la seconde reprise, 249/257 ; avant ses corrections, 254/257 (l17 nonies :
// « Maison 3 Résidence 12 rue Fictive » trouvé sur le 3 ; l17 decies et undecies : « Appt 3 étage 2 12 » lu au 2, « Cidex 45 » trouvé
// sur le 45, « rue Neuve Lot Les Acacias » sur l'allée des Acacias…) ; après : 257/257.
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

/* ---------- l : repli sur l'adresse du dossier (m209) ---------- */
/* n° de voirie et noms de voie centrés sur leur point écrit (leur centre est ce point) */
const C2 = {ha: 1, va: 2};
const voieT = (s, x, y) => texteDxf('VOIETEX', s, x, y, 2, C2), nvT = (s, x, y) => texteDxf('NUMVOIE', s, x, y, 1.5, C2);
const adr = (num, indice, type, mots, cle, libelle) => ({num, indice, type, mots, cle, libelle});
const D12 = '12 rue Fictive', SANS = {refCad: ''}, PL = 'Fond > Chercher sur le plan';
/* candidat d'un doute d'adresse : n° 12, sans section, contour (boîte écrite) ou aucun, centre écrit, voie la plus proche */
const cand12 = (f, b, x, y, voie) => ({num: '12', section: '', cadre: b ? boiteR(f, ...b) : null, x: loc(f, x, y).x, y: loc(f, x, y).y, voie});
const RIEN_VIDE = {etat: 'rien', raison: 'vide', items: []};
function adresse(fDoute){
  controle('l1 (T1) : « 12 rue Fictive », sans référence, démonstration : trouvé par l\'adresse ; cadre = boîte du contour de la 106 ; une marque, dans ce contour ; « 12 rue Fictive »', () => {
    const r = V.repererDossier(demo, SANS, D12, O0);
    if (!r || r.source !== 'adresse') return 'source ' + J(r && r.source) + ', état ' + J(r && r.etat);
    return trouvee(r, {items: [], libelle: D12, cadre: boiteDemo(64, 76), dans: [m => dansDemo(m, 64, 76)]});
  });
  controle('l2 (T1) : ses champs exacts : raison vide, n° 12 sans indice, aucun manquant, la parcelle (vide) jointe', () => {
    const r = V.repererDossier(demo, SANS, D12, O0);
    return attendu(r, {etat: 'trouve', source: 'adresse', raison: '', items: [], libelle: D12, num: '12', indice: '', cadre: r.cadre, marques: r.marques, manquants: [], parcelle: RIEN_VIDE});
  });
  controle('l3 (T1) : message « Plan centré sur le 12 rue Fictive » (4 s)', () => attendu(V.messageRepere(V.repererDossier(demo, SANS, D12, O0)), {msg: 'Plan centré sur le 12 rue Fictive', ms: 4000}));
  controle('l4 (T2) : « AB 101 » trouvée, une parcelle en doute : la parcelle l\'emporte (repererDossier rend reperer tel quel)', () => {
    for (const [f, c] of [[demo, {refCad: 'AB 101'}], [fDoute, {refCad: 'AB 106'}]]){
      const r = V.repererDossier(f, c, D12, O0), p = V.reperer(f, c, O0);
      if (!egal(r, p)) return c.refCad + ' : obtenu ' + J(r) + ' au lieu de ' + J(p);
    }
    return true;
  });
  /* plan sans n° de parcelle, avec n° de voirie et voie */
  const fSN = fondFictif([parc(0, 0, 20, 30), nvT('12', 10, 5), voieT('RUE FICTIVE', 10, -5)]);
  const MSG = [
    ['l5 (T3) : « AB 999 »', demo, 'AB 999', {etat: 'rien', raison: 'absente', items: [it('AB', '999')], libelle: 'parcelle AB 999'}, 'Plan centré sur le 12 rue Fictive ; parcelle AB 999 introuvable sur ce plan'],
    ['l6 (T3) : « AB 998, AB 999 »', demo, 'AB 998, AB 999', {etat: 'rien', raison: 'absente', items: [it('AB', '998'), it('AB', '999')], libelle: 'parcelles AB 998 et AB 999'}, 'Plan centré sur le 12 rue Fictive ; parcelles AB 998 et AB 999 introuvables sur ce plan'],
    ['l7 (T4) : « x » (illisible)', demo, 'x', {etat: 'rien', raison: 'illisible', items: [], ref: 'x'}, 'Plan centré sur le 12 rue Fictive ; référence cadastrale « x » non reconnue'],
    ['l8 : « AB 106 », plan sans n° de parcelle', fSN, 'AB 106', {etat: 'rien', raison: 'sansNumeros', items: AB106, libelle: 'parcelle AB 106'}, 'Plan centré sur le 12 rue Fictive ; aucun n° de parcelle reconnu sur ce plan'],
  ];
  MSG.forEach(([nom, f, rc, p, msg]) => controle(nom + ' : trouvé par l\'adresse, la parcelle jointe (sa raison) ; « ' + msg + ' » (6 s)', () => {
    const r = V.repererDossier(f, {refCad: rc}, D12, O0);
    if (!r || r.source !== 'adresse' || r.etat !== 'trouve' || r.raison !== '') return 'obtenu ' + J(r && [r.source, r.etat, r.raison]);
    if (!egal(r.parcelle, p)) return 'parcelle ' + J(r.parcelle);
    if (f === demo ? !egal(r.cadre, boiteDemo(64, 76), TOL) : !egal(r.cadre, boiteR(f, 0, 0, 20, 30), 1e-4)) return 'cadre ' + J(r.cadre);
    return attendu(V.messageRepere(r), {msg, ms: 6000});
  }));
  controle('l9 (T5) : « 99 rue Fictive », sans référence : rien par l\'adresse (absente), « 99 rue Fictive introuvable sur ce plan : Fond > Chercher sur le plan » (6 s)', () => {
    const r = V.repererDossier(demo, SANS, '99 rue Fictive', O0);
    if (!egal(r, {etat: 'rien', source: 'adresse', raison: 'absente', items: [], num: '99', indice: '', libelle: '99 rue Fictive', parcelle: RIEN_VIDE})) return 'obtenu ' + J(r);
    return attendu(V.messageRepere(r), {msg: '99 rue Fictive introuvable sur ce plan : ' + PL, ms: 6000});
  });
  controle('l10 (T5) : « 99 rue Fictive » et « AB 999 » : la parcelle telle quelle, son message', () => {
    const r = V.repererDossier(demo, {refCad: 'AB 999'}, '99 rue Fictive', O0);
    if (!egal(r, V.reperer(demo, {refCad: 'AB 999'}, O0))) return 'obtenu ' + J(r);
    return attendu(V.messageRepere(r), {msg: 'Parcelle AB 999 introuvable sur ce plan : ' + PL, ms: 6000});
  });
  /* T6 : deux rues à 230 m l'une de l'autre, un « 12 » à 10 m de chacune */
  const f6 = fondFictif([parc(0, 0, 20, 30), nvT('12', 10, 5), voieT('RUE FICTIVE', 10, -5), parc(0, 200, 20, 230), nvT('12', 10, 225), voieT('RUE DES ESSAIS', 10, 235)]);
  controle('l11 (T6) : deux rues, un « 12 » près de chacune : « 12 rue Fictive » et « 12 rue des Essais » cadrent chacune le sien', () => {
    for (const [a, b, x, y] of [[D12, [0, 0, 20, 30], 10, 5], ['12 rue des Essais', [0, 200, 20, 230], 10, 225]]){
      const t = trouvee(V.repererDossier(f6, SANS, a, O0), {items: [], libelle: a, cadre: boiteR(f6, ...b), tol: 1e-4, dans: [m => pres(m, centreAttendu(f6, '12', x, y, 1.5, C2), 1e-4)]});
      if (t !== true) return a + ' : ' + t;
    }
    return true;
  });
  /* T7 : deux « 12 » à 30 et 40 m de « RUE FICTIVE », aucune autre voie ; puis à 10 et 100 m */
  const f7 = fondFictif([voieT('RUE FICTIVE', 0, 0), parc(-10, 20, 10, 40), nvT('12', 0, 30), parc(30, -10, 50, 10), nvT('12', 40, 0)]);
  controle('l12 (T7) : deux « 12 » à 30 et 40 m de la rue : doute, deux candidats (nord puis sud, contours, voie)', () => {
    const r = V.repererDossier(f7, SANS, D12, O0);
    return attendu(r, {etat: 'doute', source: 'adresse', raison: '', items: [], libelle: D12, num: '12', indice: '', parcelle: RIEN_VIDE,
      candidats: [cand12(f7, [-10, 20, 10, 40], 0, 30, 'RUE FICTIVE'), cand12(f7, [30, -10, 50, 10], 40, 0, 'RUE FICTIVE')]}, 1e-4);
  });
  const f7b = fondFictif([voieT('RUE FICTIVE', 0, 0), parc(-10, 0, 10, 20), nvT('12', 0, 10), parc(90, -10, 110, 10), nvT('12', 100, 0)]);
  controle('l13 (T7) : à 10 et 100 m (au-delà de 2 × 10 + 20 m) : le plus proche est trouvé', () => trouvee(V.repererDossier(f7b, SANS, D12, O0),
    {items: [], libelle: D12, cadre: boiteR(f7b, -10, 0, 10, 20), tol: 1e-4, dans: [m => pres(m, centreAttendu(f7b, '12', 0, 10, 1.5, C2), 1e-4)]}));
  /* un troisième « 12 », à 20 m d'une autre rue : écarté (plus près d'elle) ; le doute ne propose que les deux retenus [p] */
  const f7c = fondFictif([voieT('RUE FICTIVE', 0, 0), parc(-10, 20, 10, 40), nvT('12', 0, 30), parc(30, -10, 50, 10), nvT('12', 40, 0),
    voieT('RUE DES ESSAIS', 200, 0), parc(190, 10, 210, 30), nvT('12', 200, 20)]);
  controle('l14 (T7) : un troisième « 12 » près d\'une autre rue : doute à deux candidats, celui-là écarté', () => {
    const r = V.repererDossier(f7c, SANS, D12, O0);
    return r && r.etat === 'doute' && egal(r.candidats, [cand12(f7c, [-10, 20, 10, 40], 0, 30, 'RUE FICTIVE'), cand12(f7c, [30, -10, 50, 10], 40, 0, 'RUE FICTIVE')], 1e-4) || 'obtenu ' + J(r);
  });
  /* T8 et T9 : démonstration (le « 12 » de la 106 est à 31 m de « RUE FICTIVE », à 57 m de « ALLÉE DES ESSAIS ») et fonds sans voie */
  const doute1 = (r, voie) => {
    if (!r || r.etat !== 'doute' || r.source !== 'adresse' || !Array.isArray(r.candidats) || r.candidats.length !== 1) return 'obtenu ' + J(r);
    const c = r.candidats[0];
    return c.num === '12' && c.section === '' && egal(c.cadre, boiteDemo(64, 76), TOL) && dansDemo(c, 64, 76) && c.voie === voie || 'candidat ' + J(c);
  };
  for (const a of ['12 allée des Essais', '12 avenue Inconnue', '12', '12 rue'])
    controle('l15 (T8, T9) : démonstration, « ' + a + ' » : doute, un candidat (le 12 de la 106, « près de RUE FICTIVE »), aucun message', () => {
      const r = V.repererDossier(demo, SANS, a, O0), d = doute1(r, 'RUE FICTIVE');
      return d === true ? attendu(V.messageRepere(r), {msg: '', ms: 0}) : d;
    });
  const f9 = fondFictif([parc(0, 0, 20, 30), nvT('12', 10, 15)]), f9b = fondFictif([parc(0, 0, 20, 30), nvT('12', 10, 15), parc(0, 100, 20, 130), nvT('12', 10, 115)]);
  const f9c = fondFictif([parc(0, 0, 20, 30), nvT('12', 10, 15), voieT('RUE', 10, -5)]);
  controle('l16 (T9) : plan sans voie, un « 12 » : doute, un candidat sans voie ; deux « 12 » : doute à deux ; seule voie sans nom (« RUE ») : doute', () => {
    const r = V.repererDossier(f9, SANS, D12, O0), r2 = V.repererDossier(f9b, SANS, D12, O0), r3 = V.repererDossier(f9c, SANS, D12, O0);
    if (!r || r.etat !== 'doute' || !egal(r.candidats, [cand12(f9, [0, 0, 20, 30], 10, 15, '')], 1e-4)) return 'un : ' + J(r);
    if (!r2 || r2.etat !== 'doute' || !egal(r2.candidats, [cand12(f9b, [0, 100, 20, 130], 10, 115, ''), cand12(f9b, [0, 0, 20, 30], 10, 15, '')], 1e-4)) return 'deux : ' + J(r2);
    return r3 && r3.etat === 'doute' && egal(r3.candidats, [cand12(f9c, [0, 0, 20, 30], 10, 15, 'RUE')], 1e-4) || 'sans nom : ' + J(r3);
  });
  /* T10 : lectures de l'adresse ; lecture douteuse (doute, autres n°, indice de chacun : seconde reprise du 18 déc.) */
  const douteuse = (num, libelle, autres, ind) => Object.assign(adr(num, (ind && ind[num]) || '', 'RUE', ['FICTIVE'], 'FICTIVE', libelle),
    {doute: true, autres, indices: Object.fromEntries([num].concat(autres).map(n => [n, (ind && ind[n]) || '']))});
  const LONG = '12 rue de la Très Longue Avenue Fictive des Essais';
  const LECTURES = [
    [D12, adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', D12)],
    ['12 bis rue Fictive', adr('12', 'B', 'RUE', ['FICTIVE'], 'FICTIVE', '12 bis rue Fictive')],
    ['12B r. Fictive', adr('12', 'B', 'RUE', ['FICTIVE'], 'FICTIVE', '12B r. Fictive')],
    ['12 ter rue Fictive', adr('12', 'T', 'RUE', ['FICTIVE'], 'FICTIVE', '12 ter rue Fictive')],
    ['12 C rue Fictive', adr('12', 'C', 'RUE', ['FICTIVE'], 'FICTIVE', '12 C rue Fictive')],
    ['12 R Fictive', adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', '12 R Fictive')],
    ['12-14 rue Fictive', adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', '12-14 rue Fictive')],
    ['12–14 rue Fictive', adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', '12–14 rue Fictive')],
    ['12 rue Fictive — 99000 Ville-Exemple', adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', D12)],
    ['12 à 14 rue Fictive', adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', '12 à 14 rue Fictive')],
    ['N° 12, av. du Gal Fictif', adr('12', '', 'AVENUE', ['GENERAL', 'FICTIF'], 'FICTIF', '12, av. du Gal Fictif')],
    ['8 rue du 8 Mai 1945', adr('8', '', 'RUE', ['MAI'], 'MAI', '8 rue du 8 Mai 1945')],
    ['4 rue de la Place', adr('4', '', 'RUE', ['PLACE'], 'PLACE', '4 rue de la Place')],
    ['Bâtiment B, 12 rue Fictive 99000 Ville-Exemple', adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', D12)],
    ['Bât. 2, 12 rue Fictive', adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', D12)],
    /* complément numéroté avant l'adresse, séparé par un signe de tranche : le n° de la voie, pas celui du complément */
    ['Appt 3 - 12 rue Fictive', adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', D12)],
    ['Bât 2 - 12 rue Fictive', adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', D12)],
    ['Bâtiment 2 - 12-14 rue Fictive', douteuse('12', '12-14 rue Fictive', ['14'])],
    ['Escalier 5 / 12 rue Fictive', adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', D12)],
    ['Appt n° 3 - 12 rue Fictive', adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', D12)],
    ['12 rue du Maréchal Exemple', adr('12', '', 'RUE', ['MARECHAL', 'EXEMPLE'], 'EXEMPLE', '12 rue du Maréchal Exemple')],
    ['12 rue du Général', adr('12', '', 'RUE', ['GENERAL'], 'GENERAL', '12 rue du Général')],
    ['12 rue Fictive, appartement 3', adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', '12 rue Fictive, appartement 3')],
    ['12 rue des Œillets', adr('12', '', 'RUE', ['OEILLETS'], 'OEILLETS', '12 rue des Œillets')],
    ['12 Grande Rue', adr('12', '', '', ['GRANDE', 'RUE'], 'GRANDE', '12 Grande Rue')],
    ['  012   rue   Fictive  ', adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', '012 rue Fictive')],
    [LONG, adr('12', '', 'RUE', ['TRES', 'LONGUE', 'AVENUE', 'FICTIVE', 'ESSAIS'], 'FICTIVE', LONG.slice(0, 39) + '…')],
    ['12', adr('12', '', '', [], '', '12')],
    [12, adr('12', '', '', [], '', '12')],
    ['rue Fictive', null], ['0 rue Fictive', null], ['99000 Ville-Exemple', null], ['', null], ['   ', null], [null, null], [undefined, null], [{}, null], [[12], null],
    ['Lot 12 rue Fictive', null],
  ];
  controle('l17 (T10) : VCroquis.lireAdresse, ' + LECTURES.length + ' lectures (n°, indice, type, mots, clé, libellé)', () => {
    const faux = LECTURES.filter(([s, att]) => !egal(V.lireAdresse(s), att)).map(([s]) => J(s) + ' → ' + J(V.lireAdresse(s)));
    return !faux.length || faux.slice(0, 3).join(' ; ');
  });
  /* première version de m209 : le n° d'un complément (« Appt 3 - 12 … »), ou la fin d'une tranche au tiret typographique (« 12–14 »),
     cadrait une autre maison (Q2) ; démonstration : le 12, sur la 106 */
  controle('l17 bis (T10) : démonstration, sans référence, « Appt 3 - 12 rue Fictive », « Bât 2 - … », « Escalier 5 / … », « 12–14 rue Fictive » : trouvé sur le 12 (cadre de la 106), « Plan centré sur le 12 … » (4 s)', () => {
    for (const [a, lib] of [['Appt 3 - 12 rue Fictive', D12], ['Bât 2 - 12 rue Fictive', D12], ['Escalier 5 / 12 rue Fictive', D12], ['12–14 rue Fictive', '12–14 rue Fictive']]){
      const r = V.repererDossier(demo, SANS, a, O0);
      if (!r || r.source !== 'adresse' || r.num !== '12') return a + ' : source ' + J(r && r.source) + ', n° ' + J(r && r.num) + ', état ' + J(r && r.etat);
      const t = trouvee(r, {items: [], libelle: lib, cadre: boiteDemo(64, 76), dans: [m => dansDemo(m, 64, 76)]});
      if (t !== true) return a + ' : ' + t;
      const m = V.messageRepere(r);
      if (!egal(m, {msg: 'Plan centré sur le ' + lib, ms: 4000})) return a + ' : message ' + J(m);
    }
    return true;
  });
  /* reprise au fil principal de m209 (18 déc.) : le n° d'un complément à lettre collée (« Bât. A2 », « Appt C14 », « Esc C3 ») ou absent de
     la liste (« Log. », « Lgt », « Bt », « Hall », « Bloc », « Etg », « Ent. », « Pavillon ») était lu comme n° de voirie, la vraie adresse
     prise pour la fin d'une tranche : plan centré sur une autre maison, sans barre de doute (Q2). Une tranche qui suit un mot inconnu reste
     douteuse (doute: true, autres) : le repérage propose les endroits de chacun de ses n°, jamais « trouvé ». */
  const SUR12 = adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', D12), T1214 = adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', '12-14 rue Fictive');
  const LECTURES2 = [
    ['Bât. A2 - 12 rue Fictive', SUR12], ['Appt C14 / 12 rue Fictive', SUR12], ['Esc C3 - 12 rue Fictive', SUR12], ['A2 - 12 rue Fictive', SUR12],
    ['Bât. n° A2 - 12 rue Fictive', SUR12], ['Log. 10 - 12 rue Fictive', SUR12], ['Lgt 4 - 12 rue Fictive', SUR12], ['Bt 2 - 12 rue Fictive', SUR12],
    ['Hall 3 - 12 rue Fictive', SUR12], ['Bloc 2 - 12 rue Fictive', SUR12], ['Etg 2 - 12 rue Fictive', SUR12], ['Ent. 2 - 12 rue Fictive', SUR12],
    ['Pavillon 4 - 12 rue Fictive', SUR12], ['Cage 2 - 12 rue Fictive', SUR12], ['Niv 2 - 12 rue Fictive', SUR12], ['Escalier B 12 rue Fictive', SUR12],
    ['No12 rue Fictive', SUR12], ['N° 12-14 rue Fictive', T1214], ['Bâtiment B, 12-14 rue Fictive', T1214], ['Appt 3 - 12-14 rue Fictive', douteuse('12', '12-14 rue Fictive', ['14'])],
    ['Machin 2 - 12 rue Fictive', douteuse('2', '2 - 12 rue Fictive', ['12'])], ['Machin 3 - 12 rue Fictive', douteuse('3', '3 - 12 rue Fictive', ['12'])],
    ['Bât. A 2 - 12 rue Fictive', douteuse('2', '2 - 12 rue Fictive', ['12'])], ['Bâtiment B 12-14 rue Fictive', douteuse('12', '12-14 rue Fictive', ['14'])],
    ['Résidence Les Pins 12-14 rue Fictive', douteuse('12', '12-14 rue Fictive', ['14'])],
  ];
  controle('l17 ter : VCroquis.lireAdresse, ' + LECTURES2.length + ' lectures : n° d\'un complément à lettre collée ou de la liste étendue écarté ; tranche après un mot inconnu ou après le n° d\'un complément : douteuse', () => {
    const faux = LECTURES2.filter(([s, att]) => !egal(V.lireAdresse(s), att)).map(([s]) => J(s) + ' → ' + J(V.lireAdresse(s)));
    return !faux.length || faux.slice(0, 3).join(' ; ') + (faux.length > 3 ? ' (' + faux.length + ' en tout)' : '');
  });
  controle('l17 quater : démonstration, sans référence, « Bât. A2 - 12 », « Appt C14 / 12 », « Esc C3 - 12 », « Log. 10 - 12 », « Hall 3 - 12 », « Pavillon 4 - 12 », « N° 12-14 rue Fictive » : trouvé sur le 12 (cadre de la 106)', () => {
    for (const [a, lib] of [['Bât. A2 - 12 rue Fictive', D12], ['Appt C14 / 12 rue Fictive', D12], ['Esc C3 - 12 rue Fictive', D12], ['Log. 10 - 12 rue Fictive', D12],
      ['Hall 3 - 12 rue Fictive', D12], ['Pavillon 4 - 12 rue Fictive', D12], ['N° 12-14 rue Fictive', '12-14 rue Fictive']]){
      const r = V.repererDossier(demo, SANS, a, O0);
      if (!r || r.source !== 'adresse' || r.num !== '12') return a + ' : source ' + J(r && r.source) + ', n° ' + J(r && r.num) + ', état ' + J(r && r.etat);
      const t = trouvee(r, {items: [], libelle: lib, cadre: boiteDemo(64, 76), dans: [m => dansDemo(m, 64, 76)]});
      if (t !== true) return a + ' : ' + t;
    }
    return true;
  });
  const fP1214 = fondFictif([parc(0, 0, 20, 30), nvT('12-14', 10, 15), voieT('RUE FICTIVE', 10, -5)]);
  controle('l17 quinquies : lecture douteuse : « Machin 2 - 12 rue Fictive » (démonstration) : doute, endroits du 2 (101) et du 12 (106) près de RUE FICTIVE, aucun message ; « Bâtiment B 12-14 » : du 12 et du 14 (107) ; « Résidence Les Pins 12-14 » sur un plan à « 12-14 » : un seul endroit', () => {
    const parcDe = {'2': [0, 13], '12': [64, 76], '14': [76, 91]};
    for (const [a, nums, lib] of [['Machin 2 - 12 rue Fictive', ['12', '2'], '2 - 12 rue Fictive'], ['Bâtiment B 12-14 rue Fictive', ['12', '14'], '12-14 rue Fictive']]){
      const r = V.repererDossier(demo, SANS, a, O0);
      if (!r || r.etat !== 'doute' || r.source !== 'adresse' || r.libelle !== lib || !Array.isArray(r.candidats)) return a + ' : ' + J(r && {etat: r.etat, source: r.source, num: r.num, libelle: r.libelle});
      const n = r.candidats.map(c => c.num).sort();
      if (J(n) !== J(nums)) return a + ' : n° ' + J(n);
      const hors = r.candidats.filter(c => c.voie !== 'RUE FICTIVE' || !dansDemo(c, ...parcDe[c.num]));
      if (hors.length) return a + ' : ' + J(hors);
      const m = V.messageRepere(r);
      if (!egal(m, {msg: '', ms: 0})) return a + ' : message ' + J(m);
    }
    const r2 = V.repererDossier(fP1214, SANS, 'Résidence Les Pins 12-14 rue Fictive', O0);
    return r2 && r2.etat === 'doute' && Array.isArray(r2.candidats) && r2.candidats.length === 1 && r2.candidats[0].num === '12' || '« 12-14 » : ' + J(r2 && {etat: r2.etat, candidats: r2.candidats});
  });
  /* seconde reprise de m209 (18 déc., deux relecteurs) : lues sûres, des adresses centraient le plan sur une autre maison (Q2) : « n° »
     après un mot inconnu (« Maison n° 2 - 12 »), tranche après le n° d'un complément (« Appt 3-4 - 12 »), n° d'étage (« 3e étage 12 »),
     n° d'un complément inconnu suivi d'un type (« Maison 3 Résidence Les Pins 12 »), nombre du nom de voie (« rue du 8 Mai 1945 ») ; un
     mot de complément sans n° coupait le nom (« rue du Grand Pavillon ») ; l'endroit d'un autre n° à moins de 10 m était écarté (maisons
     de 6 m) ; l'indice lu après une tranche douteuse allait à son premier n° ; doute sans autre n° (« Machin 12-12 ») */
  const deux = (num, libelle, autres) => ({num, indice: '', type: '', mots: [], cle: '', libelle, doute: true, autres,
    indices: Object.fromEntries([num].concat(autres).map(n => [n, '']))});
  const adrF = libelle => adr('12', '', 'RUE', ['FICTIVE'], 'FICTIVE', libelle);
  const LECTURES3 = [
    ['Maison n° 2 - 12 rue Fictive', douteuse('2', '2 - 12 rue Fictive', ['12'])], ['Villa n° 2 - 12 rue Fictive', douteuse('2', '2 - 12 rue Fictive', ['12'])],
    ['Bât. A n° 2 - 12 rue Fictive', douteuse('2', '2 - 12 rue Fictive', ['12'])], ['Maison N3 / 12 rue Fictive', douteuse('3', '3 / 12 rue Fictive', ['12'])],
    ['Bât. A, n° 12-14 rue Fictive', T1214], ['Appt 3-4 - 12 rue Fictive', douteuse('4', '4 - 12 rue Fictive', ['12'])],
    ['Appt 3 et 4 - 12 rue Fictive', douteuse('4', '4 - 12 rue Fictive', ['12'])], ['Appt 3 12-14 rue Fictive', douteuse('12', '12-14 rue Fictive', ['14'])],
    ['3e étage 12 rue Fictive', SUR12], ['3è étage 12 rue Fictive', SUR12], ['3° étage 12 rue Fictive', SUR12], ['3ème étage 12 rue Fictive', SUR12],
    ['1er étage 12 rue Fictive', SUR12], ['Bât A 3e étage 12 rue Fictive', SUR12], ['2e étage, 12 rue Fictive', SUR12], ['3 étage 12 rue Fictive', SUR12],
    ['APPT 3 2E ETAGE 12 RUE FICTIVE', adrF('12 RUE FICTIVE')],
    ['Maison 3 Résidence Les Pins 12 rue Fictive', deux('3', '3 Résidence Les Pins 12 rue Fictive', ['12'])],
    ['Chalet 3 Hameau des Pins 12 rue Fictive', deux('3', '3 Hameau des Pins 12 rue Fictive', ['12'])],
    ['Maison 3 Allée B 12 rue Fictive', deux('3', '3 Allée B 12 rue Fictive', ['12'])],
    ['rue du 8 Mai 1945', null], ['Lot 3 rue du 8 Mai 1945', null], ['avenue du 14 Juillet', null], ['chemin des 3 Fontaines', null], ['Rue Fictive 12', null],
    ['12 rue du 8 Mai 1945', adr('12', '', 'RUE', ['MAI'], 'MAI', '12 rue du 8 Mai 1945')], ['Le Clos 3, 12 rue Fictive', SUR12],
    ['12 rue du Grand Pavillon', adr('12', '', 'RUE', ['GRAND', 'PAVILLON'], 'PAVILLON', '12 rue du Grand Pavillon')],
    ['12 rue Neuve du Pavillon', adr('12', '', 'RUE', ['NEUVE', 'PAVILLON'], 'PAVILLON', '12 rue Neuve du Pavillon')],
    ['12 rue Neuve de la Porte', adr('12', '', 'RUE', ['NEUVE', 'PORTE'], 'NEUVE', '12 rue Neuve de la Porte')],
    ['12 rue Fictive Pavillon 4', adrF('12 rue Fictive Pavillon 4')], ['12 rue Fictive Hall B', adrF('12 rue Fictive Hall B')],
    ['12 rue Fictive Lot 4 Résidence Les Pins', adrF('12 rue Fictive Lot 4 Résidence Les Pins')],
    ['Machin 12-12 rue Fictive', adrF('12-12 rue Fictive')], ['Machin 2 - 02 rue Fictive', adr('2', '', 'RUE', ['FICTIVE'], 'FICTIVE', '2 - 02 rue Fictive')],
    ['Machin 2 - 12 bis rue Fictive', douteuse('2', '2 - 12 bis rue Fictive', ['12'], {'12': 'B'})],
  ];
  controle('l17 sexies : VCroquis.lireAdresse, ' + LECTURES3.length + ' lectures : « n° » après un mot inconnu, tranche après le n° d\'un complément : douteuses ; n° d\'étage écarté ; deux n° suivis d\'un type : doute, sans nom ; nombre du nom de voie écarté ; mot de complément sans n° gardé dans le nom ; indice du dernier n° d\'une tranche ; pas de doute sans autre n°', () => {
    const faux = LECTURES3.filter(([s, att]) => !egal(V.lireAdresse(s), att)).map(([s]) => J(s) + ' → ' + J(V.lireAdresse(s)));
    return !faux.length || faux.slice(0, 3).join(' ; ') + (faux.length > 3 ? ' (' + faux.length + ' en tout)' : '');
  });
  controle('l17 septies : démonstration, sans référence : « Maison n° 2 - 12 », « Bât. A n° 2 - 12 », « Appt 3-4 - 12 rue Fictive » : doute, le 12 (106) proposé ; « 3e étage 12 », « 1er étage 12 », « APPT 3 2E ETAGE 12 » : trouvé sur le 12 (cadre de la 106) ; « rue du 8 Mai 1945 », « Lot 3 rue du 8 Mai 1945 » : pas de repli', () => {
    for (const a of ['Maison n° 2 - 12 rue Fictive', 'Bât. A n° 2 - 12 rue Fictive', 'Appt 3-4 - 12 rue Fictive']){
      const r = V.repererDossier(demo, SANS, a, O0);
      if (!r || r.etat !== 'doute' || r.source !== 'adresse' || !Array.isArray(r.candidats) || !r.candidats.some(c => c.num === '12' && dansDemo(c, 64, 76)))
        return a + ' : ' + J(r && {etat: r.etat, num: r.num, candidats: r.candidats && r.candidats.map(c => c.num)});
    }
    for (const [a, lib] of [['3e étage 12 rue Fictive', D12], ['1er étage 12 rue Fictive', D12], ['APPT 3 2E ETAGE 12 RUE FICTIVE', '12 RUE FICTIVE']]){
      const r = V.repererDossier(demo, SANS, a, O0);
      if (!r || r.source !== 'adresse' || r.num !== '12') return a + ' : source ' + J(r && r.source) + ', n° ' + J(r && r.num) + ', état ' + J(r && r.etat);
      const t = trouvee(r, {items: [], libelle: lib, cadre: boiteDemo(64, 76), dans: [m => dansDemo(m, 64, 76)]});
      if (t !== true) return a + ' : ' + t;
    }
    for (const a of ['rue du 8 Mai 1945', 'Lot 3 rue du 8 Mai 1945']){ const r = V.repererDossier(demo, SANS, a, O0); if (!egal(r, RIEN_VIDE)) return a + ' : ' + J(r); }
    return true;
  });
  /* un 12 à 8 m d'une voie au nom voisin, un autre à 40 m de la sienne */
  const fRue = (a, b) => fondFictif([parc(0, 0, 10, 20), nvT('12', 5, 10), voieT(a, 5, 2), parc(300, 0, 310, 20), nvT('12', 305, 10), voieT(b, 305, 50)]);
  controle('l17 octies : mot de complément sans n° gardé dans le nom : « 12 rue du Grand Pavillon » (RUE DE LA GRANDE FONTAINE à 8 m d\'un 12, RUE DU GRAND PAVILLON à 40 m d\'un autre), « 12 rue Neuve du Pavillon » (RUE NEUVE, RUE NEUVE DU PAVILLON) : trouvé sur le 12 de sa rue', () => {
    for (const [a, v1, v2] of [['12 rue du Grand Pavillon', 'RUE DE LA GRANDE FONTAINE', 'RUE DU GRAND PAVILLON'], ['12 rue Neuve du Pavillon', 'RUE NEUVE', 'RUE NEUVE DU PAVILLON']]){
      const f = fRue(v1, v2), r = V.repererDossier(f, SANS, a, O0);
      if (!r || r.etat !== 'trouve' || !egal(r.cadre, boiteR(f, 300, 0, 310, 20), 1e-4)) return a + ' : ' + J(r && {etat: r.etat, cadre: r.cadre, attendu: boiteR(f, 300, 0, 310, 20)});
    }
    return true;
  });
  /* maisons de 6 m de façade (10, 12, 14, 16), chacune son contour ; 2, 2 bis, 12, 12 bis ; un 3 et un 12 à 100 m ; le seul 2 */
  const fM6 = fondFictif([[10, 0], [12, 6], [14, 12], [16, 18]].map(([n, x]) => parc(x, 0, x + 6, 20) + nvT(String(n), x + 3, 10)).concat([voieT('RUE FICTIVE', 12, 25)]));
  const fBis = fondFictif([['2', 0], ['2 BIS', 10], ['12', 60], ['12 BIS', 70]].map(([n, x]) => parc(x, 0, x + 10, 20) + nvT(n, x + 5, 10)).concat([voieT('RUE FICTIVE', 40, 25)]));
  const f312 = fondFictif([parc(0, 0, 20, 30), nvT('3', 10, 15), parc(100, 0, 120, 30), nvT('12', 110, 15), voieT('RUE FICTIVE', 110, -5)]);
  const fSeul2 = fondFictif([parc(0, 0, 20, 30), nvT('2', 10, 15), voieT('RUE FICTIVE', 10, -5)]);
  const fSansC = fondFictif([nvT('12-14', 10, 15), voieT('RUE FICTIVE', 10, -5)]);
  const parNum = r => r && Array.isArray(r.candidats) ? r.candidats.map(c => ({num: c.num, cadre: c.cadre})).sort((p, q) => p.num.localeCompare(q.num)) : r && r.etat;
  controle('l17 nonies : maisons de 6 m, « Gîte 12 - 14 », « Résidence Les Pins 12-14 » : le 12 et le 14 proposés ; « Machin 2 - 12 bis » : le 2 et le 12 bis ; « Maison 3 Résidence Les Pins 12 rue Fictive », « Maison 3 Résidence 12 rue Fictive » : doute, le 3 et le 12 ; « 12-14 » sans contour : un seul endroit ; repérage d\'une lecture douteuse : douteuse: true, même pour un seul endroit', () => {
    for (const a of ['Gîte 12 - 14 rue Fictive', 'Résidence Les Pins 12-14 rue Fictive']){
      const r = V.repererDossier(fM6, SANS, a, O0);
      if (!r || r.etat !== 'doute' || !egal(parNum(r), [{num: '12', cadre: boiteR(fM6, 6, 0, 12, 20)}, {num: '14', cadre: boiteR(fM6, 12, 0, 18, 20)}], 1e-4)) return a + ' : ' + J(parNum(r));
    }
    const rb = V.repererDossier(fBis, SANS, 'Machin 2 - 12 bis rue Fictive', O0);
    if (!rb || rb.etat !== 'doute' || !egal(parNum(rb), [{num: '12', cadre: boiteR(fBis, 70, 0, 80, 20)}, {num: '2', cadre: boiteR(fBis, 0, 0, 10, 20)}], 1e-4)) return '« 2 - 12 bis » : ' + J(parNum(rb));
    for (const a of ['Maison 3 Résidence Les Pins 12 rue Fictive', 'Maison 3 Résidence 12 rue Fictive']){
      const r3 = V.repererDossier(f312, SANS, a, O0);
      if (!r3 || r3.etat !== 'doute' || !egal(parNum(r3), [{num: '12', cadre: boiteR(f312, 100, 0, 120, 30)}, {num: '3', cadre: boiteR(f312, 0, 0, 20, 30)}], 1e-4)) return a + ' : ' + J(r3 && {etat: r3.etat, c: parNum(r3)});
    }
    const rs = V.repererDossier(fSansC, SANS, 'Résidence Les Pins 12-14 rue Fictive', O0);
    if (!rs || rs.etat !== 'doute' || !Array.isArray(rs.candidats) || rs.candidats.length !== 1 || rs.candidats[0].num !== '12') return '« 12-14 » sans contour : ' + J(rs && {etat: rs.etat, c: rs.candidats && rs.candidats.map(c => c.num)});
    const r2 = V.repererDossier(fSeul2, SANS, 'Machin 2 - 12 rue Fictive', O0);
    return r2 && r2.etat === 'doute' && r2.douteuse === true && Array.isArray(r2.candidats) && r2.candidats.length === 1 && r2.candidats[0].num === '2' || 'le seul 2 : ' + J(r2);
  });
  /* relecture de la seconde reprise (18 déc.) : n° d'un complément suivi d'un étage et de son n°, CIDEX, n° d'une route (RN, RD…), indice
     d'une tranche (il va à son dernier n°), n° du nom d'une voie suivi d'une virgule et d'un type ; clé avant un complément sans n° ;
     sans type de voie, le n° suivi d'un nom (pas d'un autre n°), et doute s'il y en a plusieurs ; n° d'une parcelle (« Parcelle AB 12 ») */
  const LECTURES4 = [['APPT 3 ETAGE 2 12 GRANDE RUE', '12'], ['Bât 3 étage 2, 12 Grande Rue', '12'], ['Appt 4 Etg 2 12 Grande Rue', '12'],
    ['Bât 3 Esc 2 Etage 1 12 Grande Rue', '12'], ['Escalier 3 étage 2 12 Le Bourg', '12'], ['Bât 2e étage 12 rue Fictive', '12'],
    ['26 RN 7, Résidence Les Pins', '26'], ['RN 7, 26 Grande Rue', '26'], ['12-14 bis rue Fictive', '12'], ['12 à 14 bis rue Fictive', '12'],
    ['N° 12-14 bis rue Fictive', '12'], ['Bât. A, 12-14 bis rue Fictive', '12'], ['12 rue du 8 Mai 1945, Résidence Les Pins', '12'],
    ['12 rue du 8 Mai 1945 - Lotissement Les Pins', '12'], ['Cidex 45, Le Bourg', null], ['RD 12, Hameau des Pins', null],
    ['Route départementale 12, Hameau des Pins', null], ['Maison 3 12 Grande Rue', '12'], ['Maison 3, 12 Grande Rue', '12'], ['Gîte 2 12 Le Bourg', '12'],
    ['Parcelle AB 12, lieu-dit Fictif', null], ['Section AB n° 12 lieu-dit Fictif', null], ['Parcelle 12, Le Bourg', null]];
  controle('l17 decies : « Appt 3 étage 2 12 Grande Rue », « Bât 3 Esc 2 Etage 1 12 » : le 12 ; « 26 RN 7, Résidence… », « RN 7, 26 … » : le 26 ; « 12-14 bis » : le 12 sans indice ; « 12 rue du 8 Mai 1945, Résidence… » : le 12, sans doute ; « Cidex 45, Le Bourg », « RD 12, Hameau des Pins », « Parcelle AB 12, lieu-dit Fictif » : pas de numéro ; « 12 rue Neuve Lot Les Acacias », « … porte droite » : clé NEUVE ; sans type de voie, le n° suivi d\'un nom : « Maison 3 12 Grande Rue », « Maison 3, 12 … » : le 12 ; « Maison 3 Les Pins 12 Grande Rue » : doute, le 3 et le 12 ; adresse de 6 001 caractères lue en moins de 200 ms', () => {
    for (const [a, n] of LECTURES4){
      const r = V.lireAdresse(a);
      if (n === null ? r !== null : !r || r.num !== n || r.indice !== '' || r.doute) return a + ' : ' + J(r);
    }
    for (const a of ['12 rue Neuve Lot Les Acacias', '12 rue Neuve porte droite']){ const r = V.lireAdresse(a); if (!r || r.num !== '12' || r.cle !== 'NEUVE' || r.doute) return a + ' : ' + J(r); }
    const r = V.lireAdresse('Maison 3 Les Pins 12 Grande Rue');
    if (!r || r.doute !== true || r.num !== '3' || !egal(r.autres, ['12'])) return 'Maison 3 Les Pins 12 Grande Rue : ' + J(r);
    const t0 = Date.now(), rl = V.lireAdresse(Array(3001).fill('1').join('-')), dt = Date.now() - t0;
    return dt < 200 && rl && rl.num === '1' || '« 1-1-1-… » (6 001 caractères) : ' + dt + ' ms, ' + J(rl && rl.num);
  });
  /* un 2 et un 12 de part et d'autre de la Grande Rue ; deux 12, chacun près de sa voie ; un 45 au Bourg ; un 12 au Hameau des Pins ; 12, 12 BIS, 14 */
  const fEt = fondFictif([parc(0, 0, 10, 20), nvT('2', 5, 10), parc(100, 0, 110, 20), nvT('12', 105, 10), voieT('GRANDE RUE', 55, -5)]);
  const fDeux12 = (v1, v2) => fondFictif([parc(0, 0, 10, 20), nvT('12', 5, 10), voieT(v1, 5, -6), parc(300, 0, 310, 20), nvT('12', 305, 10), voieT(v2, 305, -6)]);
  const f45 = fondFictif([parc(0, 0, 10, 20), nvT('45', 5, 10), voieT('LE BOURG', 5, -6)]);
  const fHam = fondFictif([parc(0, 0, 10, 20), nvT('12', 5, 10), voieT('HAMEAU DES PINS', 5, -6)]);
  const f12B14 = fondFictif([parc(0, 0, 10, 20), nvT('12', 5, 10), parc(10, 0, 20, 20), nvT('12 BIS', 15, 10), parc(20, 0, 30, 20), nvT('14', 25, 10), voieT('RUE FICTIVE', 15, -6)]);
  controle('l17 undecies : jamais trouvé sur une autre maison : « Appt 3 étage 2 12 Grande Rue » (un 2 et un 12) : le 12 ; « 12 rue Neuve Lot Les Acacias » : le 12 de la RUE NEUVE, pas celui de l\'ALLEE DES ACACIAS ; « 12 route de Fictif » près de « RD 12 ROUTE DE FICTIF » et d\'une IMPASSE DE FICTIF, ou de « VC 3 ROUTE DE FICTIF » et d\'un CHEMIN DE FICTIF : doute, les deux 12 ; « Cidex 45, Le Bourg », « RD 12, Hameau des Pins » : pas de repli ; « 12-14 bis » : le 12, pas le 12 BIS', () => {
    const t = [[fEt, 'APPT 3 ETAGE 2 12 GRANDE RUE', [100, 0, 110, 20]], [fDeux12('RUE NEUVE', 'ALLEE DES ACACIAS'), '12 rue Neuve Lot Les Acacias', [0, 0, 10, 20]],
      [f12B14, '12-14 bis rue Fictive', [0, 0, 10, 20]]];
    for (const [f, a, b] of t){ const r = V.repererDossier(f, SANS, a, O0); if (!r || r.etat !== 'trouve' || !egal(r.cadre, boiteR(f, ...b), 1e-4)) return a + ' : ' + J(r && {etat: r.etat, cadre: r.cadre, attendu: boiteR(f, ...b)}); }
    for (const [v1, v2] of [['RD 12 ROUTE DE FICTIF', 'IMPASSE DE FICTIF'], ['VC 3 ROUTE DE FICTIF', 'CHEMIN DE FICTIF']]){
      const f = fDeux12(v1, v2), r = V.repererDossier(f, SANS, '12 route de Fictif', O0);
      if (!r || r.etat !== 'doute' || !Array.isArray(r.candidats) || r.candidats.length !== 2) return v1 + ' : ' + J(r && {etat: r.etat, cadre: r.cadre, c: r.candidats && r.candidats.length});
    }
    for (const [f, a] of [[f45, 'Cidex 45, Le Bourg'], [fHam, 'RD 12, Hameau des Pins']]){ const r = V.repererDossier(f, SANS, a, O0); if (!egal(r, RIEN_VIDE)) return a + ' : ' + J(r); }
    return true;
  });
  /* T10 : accord des mots, « R DES EXEMPL » pour « rue des Exemplaires » (début commun de 6 lettres), pas « R DES EXE » (3) */
  const fAcc = s => fondFictif([parc(0, 0, 20, 30), nvT('12', 10, 15), voieT(s, 10, -5), voieT('RUE FICTIVE', 10, 60)]);
  controle('l18 (T10) : « R DES EXEMPL » vaut « rue des Exemplaires » : trouvé ; « R DES EXE » ne la vaut pas : doute', () => {
    const r = V.repererDossier(fAcc('R DES EXEMPL'), SANS, '12 rue des Exemplaires', O0), r2 = V.repererDossier(fAcc('R DES EXE'), SANS, '12 rue des Exemplaires', O0);
    return r && r.etat === 'trouve' && r2 && r2.etat === 'doute' || 'obtenu ' + J([r && r.etat, r2 && r2.etat]);
  });
  /* R4 : indices, tranches, calque masqué */
  const fB = fondFictif([parc(0, 0, 20, 30), nvT('12B', 10, 15), voieT('RUE FICTIVE', 10, -5)]);
  const f12 = (m) => fondFictif([parc(0, 0, 20, 30), nvT('12', 10, 15), voieT('RUE FICTIVE', 10, -5)], m);
  const fBB = fondFictif([parc(0, 0, 20, 30), nvT('12', 10, 15), parc(30, 0, 50, 30), nvT('12 BIS', 40, 15), voieT('RUE FICTIVE', 25, -5)]);
  const f1214 = fondFictif([parc(0, 0, 20, 30), nvT('12-14', 10, 15), voieT('RUE FICTIVE', 10, -5)]);
  const cadreDe = r => r && r.etat === 'trouve' ? r.cadre : r && r.etat;
  controle('l19 : n° de voirie : « 12B » seul ne vaut pas « 12 » ; « 12 bis » prend « 12 » s\'il n\'y a pas de « 12 BIS », sinon lui ; « 12-14 » vaut 12 et 14 ; calque masqué compris', () => {
    const r = V.repererDossier(fB, SANS, D12, O0);
    if (!r || r.etat !== 'rien' || r.raison !== 'absente' || r.source !== 'adresse') return '« 12B » : ' + J(r);
    const cas = [[f12(), '12 bis rue Fictive', boiteR(f12(), 0, 0, 20, 30)], [fBB, '12 bis rue Fictive', boiteR(fBB, 30, 0, 50, 30)], [fBB, D12, boiteR(fBB, 0, 0, 20, 30)],
      [f1214, '14 rue Fictive', boiteR(f1214, 0, 0, 20, 30)], [f1214, D12, boiteR(f1214, 0, 0, 20, 30)], [f12(['NUMVOIE']), D12, boiteR(f12(['NUMVOIE']), 0, 0, 20, 30)]];
    for (const [f, a, b] of cas){ const c = cadreDe(V.repererDossier(f, SANS, a, O0)); if (!egal(c, b, 1e-4)) return a + ' : ' + J(c); }
    const r3 = V.repererDossier(f1214, SANS, '13 rue Fictive', O0);
    return r3 && r3.etat === 'rien' && r3.raison === 'absente' || '« 13 » : ' + J(r3);
  });
  /* R2 : sans cible, sans n° dans l'adresse ou sans n° de voirie sur le plan, reperer tel quel */
  const fNoNV = fondFictif([parc(0, 0, 20, 30), num('106', 8, 15), voieT('RUE FICTIVE', 10, -5)]);
  controle('l20 (R2) : sans cible, adresse sans n° (vide, absente, autre qu\'un texte) ou plan sans n° de voirie : reperer tel quel', () => {
    const cas = [[demo, null, D12], [demo, undefined, D12], [demo, SANS, 'rue Fictive'], [demo, SANS, ''], [demo, SANS, null], [demo, SANS, undefined], [demo, SANS, {}],
      [demo, {refCad: 'AB 999'}, 'rue Fictive'], [fNoNV, SANS, D12], [fNoNV, {refCad: 'AB 999'}, D12], [null, SANS, D12], [undefined, SANS, D12]];
    for (const [f, c, a] of cas){
      const r = V.repererDossier(f, c, a, O0), p = V.reperer(f, c, O0);
      if (!egal(r, p)) return J([c, a]) + ' : obtenu ' + J(r) + ' au lieu de ' + J(p);
    }
    return true;
  });
  controle('l21 (R9) : VCroquis.repererAdresse : trouvé (sans parcelle jointe) ; adresse sans n° : rien, vide ; plan sans n° de voirie : rien, sansNumeros', () => {
    const r = V.repererAdresse(demo, D12, O0);
    if (!egal(r, {etat: 'trouve', source: 'adresse', raison: '', items: [], libelle: D12, num: '12', indice: '', cadre: r.cadre, marques: r.marques, manquants: []})) return 'trouvé : ' + J(r);
    const v = V.repererAdresse(demo, 'rue Fictive', O0), s = V.repererAdresse(fNoNV, '12 bis rue Fictive', O0);
    if (!egal(v, {etat: 'rien', source: 'adresse', raison: 'vide', items: []})) return 'vide : ' + J(v);
    return attendu(s, {etat: 'rien', source: 'adresse', raison: 'sansNumeros', items: [], num: '12', indice: 'B', libelle: '12 bis rue Fictive'});
  });
  controle('l22 (R9) : fond décalé (off non nul) : cadre et marque décalés d\'autant ; off absent : comme {0, 0}', () => {
    const off = {x: 250.5, y: -120.25}, r0 = V.repererDossier(demo, SANS, D12, O0), r1 = V.repererDossier(demo, SANS, D12, off);
    if (!r0 || !r1 || r0.etat !== 'trouve' || r1.etat !== 'trouve') return 'états ' + J([r0 && r0.etat, r1 && r1.etat]);
    const c = r0.cadre, m = r0.marques[0];
    if (!egal(r1.cadre, [c[0] + off.x, c[1] + off.y, c[2] + off.x, c[3] + off.y], 1e-6) || !egal(r1.marques, [{x: m.x + off.x, y: m.y + off.y}], 1e-6)) return 'obtenu ' + J([r1.cadre, r1.marques]);
    return attendu(V.repererDossier(demo, SANS, D12), r0);
  });
  /* messages d'un repérage par l'adresse (résultats écrits ici) */
  const i999 = it('AB', '999'), P999 = {etat: 'rien', raison: 'absente', items: [i999], libelle: 'parcelle AB 999'};
  const Da = (n, parcelle) => ({etat: 'doute', source: 'adresse', raison: '', items: [], libelle: D12, num: '12', indice: '', parcelle,
    candidats: Array.from({length: n}, (_, k) => ({num: '12', section: '', cadre: null, x: k * 100, y: 0, voie: ''}))});
  const MESSAGES = [
    ['trouvé, sans parcelle jointe', {etat: 'trouve', source: 'adresse', raison: '', items: [], libelle: D12, num: '12', indice: '', cadre: null, marques: [{x: 0, y: 0}], manquants: []}, 'Plan centré sur le 12 rue Fictive', 4000],
    ['doute à deux endroits, sans référence', Da(2, RIEN_VIDE), '', 0],
    ['doute à deux endroits, « AB 999 » : le message de la parcelle', Da(2, P999), 'Parcelle AB 999 introuvable sur ce plan : ' + PL, 6000],
    ['doute à deux endroits, « x » : le message de la parcelle', Da(2, {etat: 'rien', raison: 'illisible', items: [], ref: 'x'}), 'Référence cadastrale « x » non reconnue : le plan n\'est pas centré sur la parcelle', 5000],
    ['doute à cinq endroits, « AB 999 » : aucun (la barre parle)', Da(5, P999), '', 0],
  ];
  MESSAGES.forEach(([nom, r, msg, ms]) => controle('l23 : messageRepere, ' + nom + ' : ' + J({msg, ms}), () => attendu(V.messageRepere(r), {msg, ms})));
  /* T15 : pureté et temps */
  for (const [nom, f, c] of [['démonstration, « AB 999 »', demo, {refCad: 'AB 999'}], ['démonstration, sans référence', demo, SANS], ['doute', f7, SANS]]){
    controle('l24 (T15) : repererDossier (' + nom + ') ne change ni le fond (xy compris) ni la cible', () => {
      const a = instantFond(f), ac = JSON.stringify(c), r = V.repererDossier(f, c, D12, {x: 1, y: 2});
      if (!r || !r.etat) return 'résultat ' + J(r);
      return instantFond(f) === a && JSON.stringify(c) === ac || 'fond ou cible modifiés';
    });
  }
  const ents = [], NOMS = ['RUE DES ESSAIS', 'AVENUE EXEMPLE', 'ALLEE DES TESTS', 'IMPASSE MODELE'];
  for (let j = 0; j < 50; j++){
    for (let i = 0; i < 60; i++){
      const x = i * 20, y = j * 30, n = 1 + j * 60 + i;
      ents.push(parc(x, y, x + 20, y + 30), num(String(n), x + 8, y + 15), texteDxf('TEXTES', 'BAT ' + n, x + 3, y + 5, 1), nvT(String(i + 1), x + 10, y + 5));
    }
    ents.push(voieT(j === 25 ? 'RUE FICTIVE' : NOMS[j % 4], 230, j * 30 + 15));
  }
  const f = sur(() => fondFictif(ents));
  controle('l25 (T15) : fond de f plus 3 000 n° de voirie (un « 12 » par rangée) et 50 voies, parcelle absente : médiane de 5 appels sous 100 ms, résultat juste', () => {
    if (typeof f === 'string') return f;
    if (f.L.length !== 3000 || f.T.length !== 9050) return 'fond : ' + f.L.length + ' traits, ' + f.T.length + ' textes';
    const c = {refCad: 'AB 9999'};
    V.repererDossier(f, c, D12, O0);
    const t = [], res = [];
    for (let k = 0; k < 5; k++){ const t0 = process.hrtime.bigint(); res.push(V.repererDossier(f, c, D12, O0)); t.push(Number(process.hrtime.bigint() - t0) / 1e6); }
    t.sort((a, b) => a - b);
    const r = res[0], ok = r && r.etat === 'trouve' && r.source === 'adresse' && egal(r.cadre, boiteR(f, 220, 750, 240, 780), 1e-3) && pres(r.marques[0], centreAttendu(f, '12', 230, 755, 1.5, C2), 1e-3);
    R.info('l25 : médiane ' + t[2].toFixed(1) + ' ms (5 appels : ' + t.map(x => x.toFixed(1)).join(', ') + ')');
    return ok && t[2] < 100 || 'médiane ' + t[2].toFixed(1) + ' ms ; résultat ' + J(r && [r.etat, r.cadre, r.marques]);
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
  adresse(fDoute);
  R.fin();
})().catch(e => { console.log('ERREUR ' + (e && e.stack || e)); process.exitCode = 1; });
