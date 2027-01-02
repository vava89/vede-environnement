// Matrice d'analyse (sans navigateur) : pour chaque croquis fictif, état de chaque appareil ou descente (exutoire trouvé, réseau, présumé),
// messages « manque » d'exutoire et conclusion proposée ; chaque cas est aussi analysé dans trois autres ordres du dessin, qui doivent
// donner le même résultat détaillé (réseaux, boîte, fosse, anomalies et leur objet, contrôles d'exutoire, conclusion).
// Origine : banc m76 (cas c, h, n1, n2, u4 ; attendus de v1.6.1), m77 (k1 à k7 : chemins de même longueur) et m79 (k8 à k13 : la pièce la
// plus proche qui passe le partage du tronc donne son réseau). Les autres cas de ces bancs (m, o, p, s, t, n3 à n9, u1 à u3) sont perdus
// depuis l'effacement du dossier de travail du 6 novembre 2026 : à refaire.
// k4 et k5 (branchement sans boîte, anomalie « à arbitrer » d'office) : conclusion « boite » depuis m119 (une anomalie à arbitrer n'est
// jamais comptée conforme, consigne du 13 nov. 2026) ; « conformes » sur e728d76, où ces deux cas échouent.
// m251 (section m251 de .claude/conception-mineurs.md ; réponse Q61 a du 23 déc. 2026), à la fin du fichier. D6 : ce qui est dessiné après
// une boîte au réseau indiqué est jugé comme si ce réseau n'était pas indiqué (puits, puisard, infiltration, gargouille, milieu naturel,
// autre destination, drain, fosse, collecteur) ; quand rien ne la suit (extrémité libre, autre appareil, tuyau à l'envers), le réseau de
// sa fiche vaut, comme en v1.7.8. L'eau ne quitte la boîte que par ses sorties : jamais par un tuyau sans sens qui lui amène celle d'un autre
// branchement (deux branches réunies avant ou après leurs boîtes, trop-plein, boucle), et elle n'y entre pas par une sortie sans sens où
// aucune eau n'arrive (boîte d'un voisin, depuis le raccord du collecteur). Deux boîtes ne se renvoient pas l'eau (fosse, drain au bout libre
// ou regard partagé entre elles). Une amorce sans appareil a la couleur de ce qui suit la boîte. boitesConstat compte les boîtes du chemin de
// l'analyse (zone unitaire, deux branchements reliés). D1 : la boîte du voisin n'est ni comptée ni lue pour un branchement sans boîte. D7 :
// boîtes reliées sans sens (drain, fosse ou autre appareil en amont de la seconde compris), trop-plein et drain de collecte seul, comme en
// v1.7.8. Ces lots échouent avant m251, sauf ceux où rien ne suit et les témoins.
// usage : node tests/vm/analyse.js [-v] [--app=<dossier>]
'use strict';
const {charger, doc, reordonne, copie, rapport} = require('./charger.js');
const {V} = charger(), R = rapport('analyse');
const O = (extra) => [['wc', 'wc', 0, 8], ['R', 'regard', 0, 2], ['d1', 'descente', 4, 5]].concat(extra || []);
const cas = {
  /* réseaux indiqués réunis vers une même extrémité libre */
  'c1 WC[EU] + descente[EP] > regard > branche[-] libre': doc({o: O(), l: [['L1', 'tr', 'EU', '', ['wc', 'R']], ['Ld', 'tr', 'EP', '', ['d1', 'R']], ['Br', 'tr', '', '', ['R', [0, -3]]]]}),
  'c2 idem branche[EU]': doc({o: O(), l: [['L1', 'tr', 'EU', '', ['wc', 'R']], ['Ld', 'tr', 'EP', '', ['d1', 'R']], ['Br', 'tr', 'EU', '', ['R', [0, -3]]]]}),
  'c3 idem branche[EP]': doc({o: O(), l: [['L1', 'tr', 'EU', '', ['wc', 'R']], ['Ld', 'tr', 'EP', '', ['d1', 'R']], ['Br', 'tr', 'EP', '', ['R', [0, -3]]]]}),
  'c4 idem branche[UN]': doc({o: O(), l: [['L1', 'tr', 'EU', '', ['wc', 'R']], ['Ld', 'tr', 'EP', '', ['d1', 'R']], ['Br', 'tr', 'UN', '', ['R', [0, -3]]]]}),
  'c5 WC[EU] + lavabo[-] > regard > branche[-]': doc({o: [['wc', 'wc', 0, 8], ['R', 'regard', 0, 2], ['la', 'lavabo', 4, 5]], l: [['L1', 'tr', 'EU', '', ['wc', 'R']], ['Ll', 'tr', '', '', ['la', 'R']], ['Br', 'tr', '', '', ['R', [0, -3]]]]}),
  'c6 WC[EU] + descente[-] > regard > branche[-]': doc({o: O(), l: [['L1', 'tr', 'EU', '', ['wc', 'R']], ['Ld', 'tr', '', '', ['d1', 'R']], ['Br', 'tr', '', '', ['R', [0, -3]]]]}),
  'c7 WC[EU] + WC2[EU] > regard > branche[-]': doc({o: [['wc', 'wc', 0, 8], ['R', 'regard', 0, 2], ['w2', 'wc', 4, 5]], l: [['L1', 'tr', 'EU', '', ['wc', 'R']], ['L2', 'tr', 'EU', '', ['w2', 'R']], ['Br', 'tr', '', '', ['R', [0, -3]]]]}),
  'c8 WC[EU] + descente[UN] > regard > branche[-]': doc({o: O(), l: [['L1', 'tr', 'EU', '', ['wc', 'R']], ['Ld', 'tr', 'UN', '', ['d1', 'R']], ['Br', 'tr', '', '', ['R', [0, -3]]]]}),
  'c9 WC[EU] > libre ; descente[EP] > libre (séparés)': doc({o: O(), l: [['L1', 'tr', 'EU', '', ['wc', [0, 0]]], ['Ld', 'tr', 'EP', '', ['d1', [6, 0]]]]}),
  'c10 WC[EU] > regard[-] > regard2 < descente[EP], branche[-] de regard2': doc({o: O([['R2', 'regard', 0, -2]]), l: [['L1', 'tr', 'EU', '', ['wc', 'R']], ['La', 'tr', '', '', ['R', 'R2']], ['Ld', 'tr', 'EP', '', ['d1', 'R2']], ['Br', 'tr', '', '', ['R2', [0, -5]]]]}),
  'c11 WC[EU] > regard > branche[EP] libre + arrivée libre[-]': doc({o: [['wc', 'wc', 0, 8], ['R', 'regard', 0, 2]], l: [['L1', 'tr', 'EU', '', ['wc', 'R']], ['Br', 'tr', 'EP', '', ['R', [0, -3]]], ['In', 'tr', '', '', [[5, 6], 'R']]]}),
  'c12 WC[EU] + descente[EP] > regard > branche[-] orientée, sortie EP orientée vers une 2e extrémité': doc({o: O(), l: [['L1', 'tr', 'EU', '', ['wc', 'R']], ['Ld', 'tr', 'EP', '', ['d1', 'R']], ['Br', 'tr', '', '', ['R', [0, -3]], 1]]}),
  'c13 WC[EU] + descente[EP] > regard > collecteur EU dessiné': doc({o: O([['j', 'jonction', 0, -3, {}]]), l: [['L1', 'tr', 'EU', '', ['wc', 'R']], ['Ld', 'tr', 'EP', '', ['d1', 'R']], ['Br', 'tr', '', '', ['R', 'j']], ['C', 'col', 'EU', '', [[-10, -3], 'j', [10, -3]]]]}),
  'c14 lavabo[-] + WC[EU] + descente[EP] > regard > branche[-]': doc({o: O([['la', 'lavabo', -4, 5]]), l: [['L1', 'tr', 'EU', '', ['wc', 'R']], ['Ld', 'tr', 'EP', '', ['d1', 'R']], ['Ll', 'tr', '', '', ['la', 'R']], ['Br', 'tr', '', '', ['R', [0, -3]]]]}),
  /* branche de sortie indiquée, avec une arrivée, une seconde sortie ou un trop-plein laissés libres (relecture de b2b591c) */
  'h1 WC[EU] + évier[-] > regard > sortie[EP] libre ; arrivée[-] libre': doc({o: [['wc', 'wc', 0, 8], ['R', 'regard', 0, 2], ['ev', 'evier', 4, 5]], l: [['L1', 'tr', 'EU', '', ['wc', 'R']], ['Le', 'tr', '', '', ['ev', 'R']], ['Br', 'tr', 'EP', '', ['R', [0, -3]]], ['In', 'tr', '', '', [[-6, 2], 'R']]]}),
  'h2 WC[EU] + évier[-] > regard > sortie[EP] libre ; seconde sortie[-] libre': doc({o: [['wc', 'wc', 0, 8], ['R', 'regard', 0, 2], ['ev', 'evier', 4, 5]], l: [['L1', 'tr', 'EU', '', ['wc', 'R']], ['Le', 'tr', '', '', ['ev', 'R']], ['Br', 'tr', 'EP', '', ['R', [0, -3]]], ['B2', 'tr', '', '', ['R', [4, -3]]]]}),
  'h3 siphon de cour[-] + descente[EP] > regard > sortie[EU] libre ; arrivée[-] libre': doc({o: [['si', 'siphon_cour', 0, 8], ['R', 'regard', 0, 2], ['d1', 'descente', 4, 5]], l: [['Ls', 'tr', '', '', ['si', 'R']], ['Ld', 'tr', 'EP', '', ['d1', 'R']], ['Br', 'tr', 'EU', '', ['R', [0, -3]]], ['In', 'tr', '', '', [[-6, 2], 'R']]]}),
  'h4 WC[EU] + évier[-] > fosse > sortie[EP] libre ; trop-plein[-] libre': doc({o: [['wc', 'wc', 0, 8], ['F', 'fosse', 0, 2], ['ev', 'evier', 4, 5]], l: [['L1', 'tr', 'EU', '', ['wc', 'F']], ['Le', 'tr', '', '', ['ev', 'F']], ['Br', 'tr', 'EP', '', ['F', [0, -3]]], ['Tp', 'tr', '', '', ['F', [5, 0]]]]}),
  /* annotations au bout d'un tuyau */
  'n1 WC > Tronçon EP > point de test (seul)': doc({o: [['wc', 'wc', 0, 8], ['T', 'test', 0, 0]], l: [['L1', 'tr', 'EP', '', ['wc', 'T']]]}),
  'n2 WC > Tronçon EP > zone suspecte (seule, croquis ancien)': doc({o: [['wc', 'wc', 0, 8], ['Z', 'zone', 0, 0, {r: 1.5}]], l: [['L1', 'tr', 'EP', '', ['wc', 'Z']]]}),
  'u4 WC[EU] > R ; R > P[EP] non orientée libre ; R > Q[EU] orientée libre': doc({o: [['wc', 'wc', 0, 10], ['R', 'regard', 0, 6]], l: [['L1', 'tr', 'EU', '', ['wc', 'R']], ['P', 'tr', 'EP', '', ['R', [5, 3]]], ['Q', 'tr', 'EU', '', ['R', [-4, 3]], 1]]}),
  /* chemins de même longueur (m77a) : le résultat ne dépend pas de l'ordre du dessin */
  'k1 WC[EU] > R1 = deux tuyaux parallèles (EP, sans réseau) = R2 > libre': doc({o: [['wc', 'wc', 0, 10], ['R1', 'regard', 0, 6], ['R2', 'regard', 0, 2]], l: [['tWC', 'tr', 'EU', '', ['wc', 'R1']], ['Pa', 'tr', 'EP', '', ['R1', 'R2']], ['Pb', 'tr', '', '', ['R1', [2, 4], 'R2']], ['out', 'tr', '', '', ['R2', [0, -3]]]]}),
  'k2 WC[-]> R1 = parallèles (EU orientée, sans réseau) = R2 > libre ; R1 > UN orientée libre': doc({o: [['wc', 'wc', 0, 10], ['R1', 'regard', 0, 6], ['R2', 'regard', 0, 2]], l: [['tWC', 'tr', '', '', ['wc', 'R1'], 1], ['Pa', 'tr', 'EU', '', ['R1', 'R2'], 1], ['Pb', 'tr', '', '', ['R1', [2, 4], 'R2']], ['x1', 'tr', 'UN', '', ['R1', [-5, 6]], 1], ['x2', 'tr', '', '', ['R2', [0, -3]]]]}),
  'k3 WC[EU] > R > collecteur EU et collecteur unitaire à même distance': doc({o: [['wc', 'wc', 0, 10], ['R', 'regard', 0, 6], ['j1', 'jonction', -4, 0, {}], ['j2', 'jonction', 4, 0, {}]], l: [['tWC', 'tr', 'EU', '', ['wc', 'R']], ['b1', 'tr', '', '', ['R', 'j1']], ['b2', 'tr', '', '', ['R', 'j2']], ['C1', 'col', 'EU', '', [[-10, 0], 'j1', [-2, 0]]], ['C2', 'col', 'UN', '', [[2, 0], 'j2', [10, 0]]]]}),
  'k4 WC[EU] > R > boîte > collecteur EU ; R > regard > même collecteur (même longueur)': doc({o: [['wc', 'wc', 0, 10], ['R', 'regard', 0, 6], ['B', 'boite', -3, 3, {res: ''}], ['Rx', 'regard', 3, 3], ['j1', 'jonction', -3, 0, {}], ['j2', 'jonction', 3, 0, {}]], l: [['tWC', 'tr', 'EU', '', ['wc', 'R']], ['b1', 'tr', '', '', ['R', 'B']], ['b2', 'tr', '', '', ['B', 'j1']], ['c1', 'tr', '', '', ['R', 'Rx']], ['c2', 'tr', '', '', ['Rx', 'j2']], ['C', 'col', 'EU', '', [[-10, 0], 'j1', 'j2', [10, 0]]]]}),
  'k5 WC[EU] > R > deux branchements sans boîte sur le même collecteur': doc({o: [['wc', 'wc', 0, 10], ['R', 'regard', 0, 6], ['j1', 'jonction', -3, 0, {}], ['j2', 'jonction', 3, 0, {}]], l: [['tWC', 'tr', 'EU', '', ['wc', 'R']], ['b1', 'tr', '', '', ['R', 'j1']], ['b2', 'tr', '', '', ['R', 'j2']], ['C', 'col', 'EU', '', [[-10, 0], 'j1', 'j2', [10, 0]]]]}),
  'k6 WC[-] > R1 > Rf[EU]> > R2 ; by-pass R1 > Rb > R2 ; R2 > R3 > rue orientée, voisin libre ; entrée libre ; descente[-] > R2': doc({o: [['wc', 'wc', -3, 10], ['d1', 'descente', 3, 10], ['R1', 'regard', 0, 6], ['Rf', 'regard', 0, 4], ['Rb', 'regard', 4, 4], ['R2', 'regard', 0, 2], ['R3', 'regard', 0, -2]], l: [['tWC', 'tr', '', '', ['wc', 'R1']], ['tDE', 'tr', '', '', ['d1', 'R2']], ['P1F', 'tr', 'EU', '', ['R1', 'Rf'], 1], ['PF2', 'tr', '', '', ['Rf', 'R2'], 1], ['bp1', 'tr', '', '', ['R1', 'Rb']], ['bp2', 'tr', '', '', ['Rb', 'R2']], ['P23', 'tr', '', '', ['R2', 'R3']], ['ent', 'tr', '', '', [[-6, 6], 'R1']], ['rue', 'tr', '', '', ['R3', [0, -8]], 1], ['voi', 'tr', '', '', [[6, -2], 'R3']]]}),
  'k7 WC[EU] > R1 > Rf > [EU] R2 ; by-pass R1 > Rb > R2 ; R2 > R3 < descente[EP] ; rue orientée, voisin[EU], entrée, seconde sortie libres': doc({o: [['wc', 'wc', -3, 10], ['d1', 'descente', 3, 10], ['R1', 'regard', 0, 6], ['Rf', 'regard', 0, 4], ['Rb', 'regard', 4, 4], ['R2', 'regard', 0, 2], ['R3', 'regard', 0, -2]], l: [['tWC', 'tr', 'EU', '', ['wc', 'R1']], ['tDE', 'tr', 'EP', '', ['d1', 'R3']], ['P1F', 'tr', '', '', ['R1', 'Rf']], ['PF2', 'tr', 'EU', '', ['Rf', 'R2']], ['bp1', 'tr', '', '', ['R1', 'Rb']], ['bp2', 'tr', '', '', ['Rb', 'R2']], ['P23', 'tr', '', '', ['R2', 'R3']], ['ent', 'tr', '', '', [[-6, 6], 'R1']], ['rue', 'tr', '', '', ['R3', [0, -8]], 1], ['voi', 'tr', 'EU', '', [[6, -2], 'R3']], ['s2', 'tr', '', '', ['R1', [-6, 2]]]]}),
  'k8 WC[-] > R1 ; R1-Ra[EU]-R2, R1-Rb[EP]-R2 ; Ra > seconde sortie[EU] orientée ; R2 > rue libre': doc({o: [['wc', 'wc', 0, 10], ['R1', 'regard', 0, 6], ['Ra', 'regard', -3, 3], ['Rb', 'regard', 3, 3], ['R2', 'regard', 0, 0]], l: [['tWC', 'tr', '', '', ['wc', 'R1']], ['a1', 'tr', 'EU', '', ['R1', 'Ra']], ['a2', 'tr', '', '', ['Ra', 'R2']], ['s2', 'tr', 'EU', '', ['Ra', [-7, 3]], 1], ['b1', 'tr', 'EP', '', ['R1', 'Rb']], ['b2', 'tr', '', '', ['Rb', 'R2']], ['rue', 'tr', '', '', ['R2', [0, -4]]]]}),
  'k9 idem, descente[-]': doc({o: [['d1', 'descente', 0, 10], ['R1', 'regard', 0, 6], ['Ra', 'regard', -3, 3], ['Rb', 'regard', 3, 3], ['R2', 'regard', 0, 0]], l: [['tDE', 'tr', '', '', ['d1', 'R1']], ['a1', 'tr', 'EU', '', ['R1', 'Ra']], ['a2', 'tr', '', '', ['Ra', 'R2']], ['s2', 'tr', 'EU', '', ['Ra', [-7, 3]], 1], ['b1', 'tr', 'EP', '', ['R1', 'Rb']], ['b2', 'tr', '', '', ['Rb', 'R2']], ['rue', 'tr', '', '', ['R2', [0, -4]]]]}),
  'k10 évier[-] > R1 ; R1-Ra[EU]-R2, R1-Rb[EU]-R2 ; Ra > branche[EP] libre ; R2 > rue libre': doc({o: [['ev', 'evier', 0, 10], ['R1', 'regard', 0, 6], ['Ra', 'regard', -3, 4], ['Rb', 'regard', 3, 4], ['R2', 'regard', 0, 2]], l: [['tEV', 'tr', '', '', ['ev', 'R1']], ['a1', 'tr', 'EU', '', ['R1', 'Ra']], ['a2', 'tr', '', '', ['Ra', 'R2']], ['b1', 'tr', 'EU', '', ['R1', 'Rb']], ['b2', 'tr', '', '', ['Rb', 'R2']], ['sa', 'tr', 'EP', '', ['Ra', [-8, 4]]], ['rue', 'tr', '', '', ['R2', [0, -4]]]]}),
  'k11 descente[-] > R1 ; R1-Ra[EP]-R2, R1-Rb[EP]-R2 ; Ra > branche[EU] libre ; R2 > rue libre': doc({o: [['d1', 'descente', 0, 10], ['R1', 'regard', 0, 6], ['Ra', 'regard', -3, 4], ['Rb', 'regard', 3, 4], ['R2', 'regard', 0, 2]], l: [['tDE', 'tr', '', '', ['d1', 'R1']], ['a1', 'tr', 'EP', '', ['R1', 'Ra']], ['a2', 'tr', '', '', ['Ra', 'R2']], ['b1', 'tr', 'EP', '', ['R1', 'Rb']], ['b2', 'tr', '', '', ['Rb', 'R2']], ['sa', 'tr', 'EU', '', ['Ra', [-8, 4]]], ['rue', 'tr', '', '', ['R2', [0, -4]]]]}),
  'k12 idem k10, branche[EP] et rue orientées vers leur extrémité': doc({o: [['ev', 'evier', 0, 10], ['R1', 'regard', 0, 6], ['Ra', 'regard', -3, 4], ['Rb', 'regard', 3, 4], ['R2', 'regard', 0, 2]], l: [['tEV', 'tr', '', '', ['ev', 'R1']], ['a1', 'tr', 'EU', '', ['R1', 'Ra']], ['a2', 'tr', '', '', ['Ra', 'R2']], ['b1', 'tr', 'EU', '', ['R1', 'Rb']], ['b2', 'tr', '', '', ['Rb', 'R2']], ['sa', 'tr', 'EP', '', ['Ra', [-8, 4]], 1], ['rue', 'tr', '', '', ['R2', [0, -4]], 1]]}),
  'k13 témoin de k10 sans le tuyau Ra-R2 (pas de boucle)': doc({o: [['ev', 'evier', 0, 10], ['R1', 'regard', 0, 6], ['Ra', 'regard', -3, 4], ['Rb', 'regard', 3, 4], ['R2', 'regard', 0, 2]], l: [['tEV', 'tr', '', '', ['ev', 'R1']], ['a1', 'tr', 'EU', '', ['R1', 'Ra']], ['b1', 'tr', 'EU', '', ['R1', 'Rb']], ['b2', 'tr', '', '', ['Rb', 'R2']], ['sa', 'tr', 'EP', '', ['Ra', [-8, 4]]], ['rue', 'tr', '', '', ['R2', [0, -4]]]]}),
};

/* Attendu ; 3e élément facultatif : conclusion proposée. 1er : état de chaque source ; 2e : messages « manque » d'exutoire attendus,
   c:<réseaux> = tronçons réunis vers la même extrémité libre, a:<réseaux> = extrémités libres de réseaux différents (+x : prolonger le
   tracé jusqu'à l'exutoire), g = message habituel (exutoire non dessiné). */
const A = {
  'c1': ['wc=sansexu d1=sansexu', 'c:EU et EP'], 'c2': ['wc=ok:EU(p) d1=ok:EU(p)', ''], 'c3': ['wc=ok:EP(p) d1=ok:EP(p)', ''],
  'c4': ['wc=ok:UN(p) d1=ok:UN(p)', ''], 'c5': ['wc=ok:EU(p) la=sansexu', 'g'], 'c6': ['wc=ok:EU(p) d1=sansexu', 'g'],
  'c7': ['wc=ok:EU(p) w2=ok:EU(p)', ''], 'c8': ['wc=sansexu d1=sansexu', 'c:EU et unitaire'], 'c9': ['wc=ok:EU(p) d1=ok:EP(p)', ''],
  'c10': ['wc=sansexu d1=sansexu', 'c:EU et EP'], 'c11': ['wc=ok:EP(p)', '', 'non_conformes'], 'c12': ['wc=sansexu d1=sansexu', 'c:EU et EP'],
  'c13': ['wc=ok:EU d1=ok:EU', ''], 'c14': ['wc=sansexu d1=sansexu la=sansexu', 'c:EU et EP+g'],
  'h1': ['wc=ok:EP(p) ev=ok:EP(p)', '', 'non_conformes'], 'h2': ['wc=ok:EP(p) ev=ok:EP(p)', '', 'non_conformes'],
  'h3': ['si=ok:EU(p) d1=ok:EU(p)', '', 'non_conformes'], 'h4': ['wc=ok:EP(p) ev=ok:EP(p)', '', 'non_conformes'], 'n1': ['wc=ok:EP(p)', ''],
  'n2': ['wc=ok:EP(p)', ''], 'u4': ['wc=sansexu', 'a:EU et EP', 'incomplet'], 'k1': ['wc=sansexu', 'c:EU et EP', 'incomplet'],
  'k2': ['wc=sansexu', 'a:EU et unitaire', 'incomplet'], 'k3': ['wc=multiple', '', 'incomplet'], 'k4': ['wc=ok:EU', '', 'boite'],
  'k5': ['wc=ok:EU', '', 'boite'], 'k6': ['wc=ok:EU(p) d1=sansexu', 'g', 'incomplet'],
  'k7': ['wc=ok:EU(p) d1=sansexu', 'c:EU et EP', 'incomplet'], 'k8': ['wc=sansexu', 'a:EU et EP', 'incomplet'],
  'k9': ['d1=sansexu', 'a:EU et EP', 'incomplet'], 'k10': ['ev=sansexu', 'a:EU et EP', 'incomplet'], 'k11': ['d1=sansexu', 'a:EU et EP', 'incomplet'],
  'k12': ['ev=sansexu', 'a:EU et EP+x', 'incomplet'], 'k13': ['ev=sansexu', 'a:EU et EP', 'incomplet'],
};
/* Compléments attendus dans le résultat détaillé. */
const PLUS = {k3: /wc=multiple:EU,UN /, k4: /sansboite:C:EU@j2:/, k5: /sansboite:C:EU@j1:/};

function detail(d, mode){
  const an = V.analyser(copie(d), mode), L = V.anomaliesDoc(copie(d), an), c = V.conclusion(L, an);
  return Object.keys(an.resObj).sort().map(id => { const r = an.resObj[id]; return id + '=' + r.etat + ':' + (r.nets || []).join(',') + (r.presume ? '(p)' : '') + (r.fosse ? ' fosse=' + r.fosse : '') + (r.boite ? ' boite' : '') + (r.conflit ? ' c=' + r.conflit.join(',') : '') + (r.ambigu ? ' a=' + r.ambigu.join(',') + (r.ambiguArrivee ? '+' : '') : ''); }).join(' ')
    + ' | ' + L.map(a => a.cle + '@' + a.objId + ':' + a.st).sort().join(',') + ' | ' + an.controles.filter(x => /exutoire/.test(x.txt)).map(x => x.txt).sort().join(' ; ') + ' | ' + c;
}

let ordOk = 0, ordN = 0;
Object.keys(cas).forEach(n => {
  const mode = 'edl', k = n.split(' ')[0], d = copie(cas[n]), an = V.analyser(d, mode), L = V.anomaliesDoc(d, an), c = V.conclusion(L, an);
  const et = Object.keys(an.resObj).map(id => id + '=' + an.resObj[id].etat + (an.resObj[id].res ? ':' + an.resObj[id].res + (an.resObj[id].presume ? '(p)' : '') : '')).join(' ');
  const mq = an.controles.filter(x => x.niveau === 'manque' && /exutoire/.test(x.txt)).map(x => x.txt);
  const mc = mq.filter(t => /réunis vers la même extrémité libre \(indiquer le réseau du tronçon commun, ou le sens du tracé d'une arrivée\)$/.test(t)), mg = mq.filter(t => /exutoire non dessiné \(prolonger le tracé ou indiquer le réseau du tronçon\)$/.test(t)),
    ma = mq.filter(t => /exutoire non dessiné, extrémités libres de réseaux .+ \(prolonger le tracé, ou indiquer le sens du tracé d'une arrivée\)$/.test(t)),
    mx = mq.filter(t => /exutoire non dessiné, extrémités libres de réseaux .+ \(prolonger le tracé jusqu'à l'exutoire\)$/.test(t));
  const e = A[k], m = e[1].split('+').filter(Boolean), mamb = m.indexOf('x') >= 0 ? mx : ma;
  const okM = (m.indexOf('g') >= 0) === (mg.length > 0) && (m.some(x => /^c:/.test(x)) ? mc.length > 0 && mc.every(t => t.indexOf('tronçons ' + m.filter(x => /^c:/.test(x))[0].slice(2) + ' réunis') >= 0) : mc.length === 0)
    && (m.some(x => /^a:/.test(x)) ? mamb.length > 0 && mamb.length === mq.filter(t => /extrémités libres/.test(t)).length && mamb.every(t => t.indexOf('réseaux ' + m.filter(x => /^a:/.test(x))[0].slice(2) + ' (') >= 0) : ma.length === 0 && mx.length === 0);
  const det = detail(d, mode), plus = !PLUS[k] || PLUS[k].test(det);
  R.ok(et === e[0] && okM && (e[2] == null || c === e[2]) && plus, k + ' : ' + et + ' | ' + JSON.stringify(c) + ' | manques ' + JSON.stringify(mq) + (plus ? '' : ' | détail ' + det));
  const autres = [1, 2, 3].map(j => detail(reordonne(cas[n], j), mode)).filter(x => x !== det); ordN++;
  if (R.ok(!autres.length, k + ' même résultat dans quatre ordres du dessin')) ordOk++;
  else R.info(det + '\n      autre ordre : ' + autres[0]);
});
console.log('ordre du dessin : ' + ordOk + '/' + ordN + ' identiques');

/* ---------- m251 : ce qui est dessiné après la boîte (D6), et la boîte du voisin (D1) ----------
   Réponse Q61 a (23 déc. 2026) : « Ce qui est dessiné après la boîte, quand il y a quelque chose ; sinon le réseau indiqué ». vue : tout ce
   que l'analyse dit d'un croquis (états, réseaux, couleurs et sens des tuyaux, anomalies, contrôles, lignes du constat, conclusion), sans
   les anomalies et les contrôles des boîtes hors : l'étiquette, le tampon et le compte d'une boîte gardent le réseau de sa fiche.
   bref : la source s seule, en une ligne (état:réseau, boîte | ses anomalies et celles sans appareil | sa ligne du constat | conclusion) */
const trie = o => Object.keys(o).sort().map(k => [k, o[k]]), js = JSON.stringify;
function vue(d0, mode, hors){
  const d = copie(d0), an = V.analyser(d, mode || 'edl'), la = x => (hors || []).indexOf(x) < 0, L = V.anomaliesDoc(d, an).filter(a => la(a.objId)), cd = V.constatDeduit(d, an), o = {}, p = {};
  Object.keys(an.resObj).forEach(id => { const r = an.resObj[id]; o[id] = [r.etat, r.res, r.nets, r.gest, r.presume, r.conflit, r.ambigu, r.fosse, r.fosseDouteuse, r.boite, r.apres || '', r.apresPar || '', r.sortiesLibres]; });
  an.pieces.forEach(q => { const x = an.resPiece[q.id]; p[q.id] = [x.res, x.nets, x.contredit, an.sensPiece[q.id] || 0]; });
  return {o: trie(o), p: trie(p), a: L.map(a => a.cle + (a.nc ? ' NC ' : ' réserve ') + a.st).sort(), c: an.controles.filter(x => la(x.id)).map(x => x.niveau + ' ' + x.txt).sort(),
    r: cd.rows.filter(r => r.nb).map(r => [r.objets.join(' '), r.raccord, r.conforme || '?', r.libs.join('/')]).sort(), e: trie(cd.epRecup), k: V.conclusion(L, an)};
}
function bref(v){
  const r = v.o.find(x => x[0] === 's')[1], l = v.r.find(x => x[0].split(' ').indexOf('s') >= 0) || [];
  return r[0] + (r[1] ? ':' + r[1] : '') + (r[4] ? '(p)' : '') + (r[9] ? ' par ' + r[9] : '') + ' | ' + (v.a.filter(a => !/:s\d/.test(a)).join(', ') || '-') + ' | ' + (l[1] || '-') + ' ' + (l[2] || '?') + ' | ' + v.k;
}
const ecart = (a, b) => { const k = Object.keys(a).find(x => js(a[x]) !== js(b[x])); return k ? k + ' ' + js(a[k]) + ' au lieu de ' + js(b[k]) : ''; };
/* juge un lot : [légende, croquis, mode, hors, attendu (bref), référence (vue)] ; un résultat, avec le premier écart */
function lot(n, cas){
  const mal = [];
  cas.forEach(([l, d, mode, hors, att, ref, ordres]) => {
    const v = vue(d, mode, hors), b = bref(v);
    if (att && b !== att) mal.push(l + ' : ' + b + (n.indexOf(att) < 0 ? ' au lieu de ' + att : ''));
    else if (ref && ecart(v, ref)) mal.push(l + ' : ' + ecart(v, ref));
    else if (ordres) [1, 2, 3].forEach(k => { const x = ecart(vue(reordonne(d, k), mode, hors), v); if (x) mal.push(l + ', autre ordre du dessin : ' + x); });
  });
  R.ok(cas.length && !mal.length, n + ' (' + cas.length + ' croquis)' + (mal.length ? ' : ' + mal.length + ' écarts ; ' + mal[0].slice(0, 400) : ''));
}

/* T6 bis. s : appareil ; B : boîte, au réseau r sur sa fiche ; puis ce qui la suit : f(t), où t(id, sommets, réseau, propriétés) trace un
   tuyau de la suite, au sens et au statut donnés. Attendu de chaque suite : [WC, descente], quel que soit r */
const RJ = ['J', 'jonction', 0, 0, {}], COL = r => ['C', 'col', r, '', [[-10, 0], 'J', [10, 0]]], vers = (type, p) => t => ({o: [['X', type, 0, 0, p]], l: [t('S', ['B', 'X'])]});
const NC = (res, cle, rac) => 'ok:' + res + ' par B | ' + cle + ':s NC retenue | ' + rac + ' non | non_conformes', OUI = (res, rac) => 'ok:' + res + ' par B | - | ' + rac + ' oui | conformes';
const PTS = 'ok:PUITS par B | ep-puits:s NC retenue | PUITS ? | non_conformes', RIEN = {wc: {EU: OUI('EU', 'EU_D'), EP: NC('EP', 'eu-ep', 'EP_D'), UN: OUI('UN', 'UN_D')}, descente: {EU: NC('EU', 'ep-eu', 'EU_D'), EP: OUI('EP', 'EP_D'), UN: OUI('UN', 'UN_D')}};
const APRES = [
  ['un puits', vers('puits'), NC('PUITS', 'eu-puits', 'PUITS'), PTS],
  ['un puisard', vers('puisard'), NC('INF', 'eu-inf', 'MILIEU'), OUI('INF', '-')],
  ['une infiltration au sol', vers('infiltration'), NC('SOL', 'eu-sol', 'MILIEU'), OUI('SOL', '-')],
  ['une gargouille', vers('gargouille'), NC('GARG', 'eu-garg', 'GARG'), OUI('GARG', 'GARG')],
  ['le milieu naturel', vers('milieu'), NC('MILIEU', 'eu-milieu', 'MILIEU'), OUI('MILIEU', 'MILIEU')],
  ['un étang (EP non conformes)', vers('exutoire', {nom: 'Étang', ab: 'Ét', art: 'l\'', ep: 'nc', cst: 'autre'}), NC('X:ETANG:nc:autre', 'eu-exu', 'MILIEU'), 'ok:X:ETANG:nc:autre par B | ep-exu:s NC retenue | - ? | non_conformes'],
  ['un drain d\'infiltration', t => ({o: [], l: [t('S', ['B', [0, 3], [6, 3]], '', {drain: 'infiltration'})]}), NC('DISP', 'eu-sol', 'MILIEU'), OUI('DISP', '-')],
  ['un drain d\'infiltration jusqu\'à un puits', t => ({o: [['X', 'puits', 0, 0]], l: [t('S', ['B', 'X'], '', {drain: 'infiltration'})]}), 'ok:DISP par B | eu-puits:s NC retenue, eu-sol:s NC retenue | PUITS non | non_conformes', 'ok:DISP par B | ep-puits:s NC retenue | - ? | non_conformes'],
  ['un regard puis un puits', t => ({o: [['R', 'regard', 0, 3], ['X', 'puits', 0, 0]], l: [t('S', ['B', 'R']), t('S2', ['R', 'X'])]}), NC('PUITS', 'eu-puits', 'PUITS'), PTS],
  ['une fosse septique', vers('fosse'), 'sansexu | - | - ? | incomplet', 'sansexu | - | - ? | incomplet'],
  ['une fosse septique, une boîte « EU », le collecteur EU', t => ({o: [['F', 'fosse', 0, 4], ['B2', 'boite', 0, 2, {res: 'EU'}], RJ], l: [t('S', ['B', 'F']), t('S2', ['F', 'B2']), t('S3', ['B2', 'J']), COL('EU')]}),
    'ok:EU par B2 | fosse:F NC retenue | FOSSE non | non_conformes', 'ok:EU par B2 | ep-eu:s NC retenue, ep-fosse:s NC retenue | FOSSE non | non_conformes'],
  /* une autre pièce part de la boîte, sans mener à un exutoire : l'eau la prend aussi */
  ['une fosse septique et une extrémité libre', t => ({o: [['F', 'fosse', 0, 0]], l: [t('S', ['B', 'F']), t('S2', ['B', [5, 3]])]}), 'sansexu | - | - ? | incomplet', 'sansexu | - | - ? | incomplet'],
  ['une fosse septique et une extrémité libre en « Tronçon EU »', t => ({o: [['F', 'fosse', 0, 0]], l: [t('S', ['B', 'F']), t('S2', ['B', [5, 3]], 'EU')]}),
    'ok:EU(p) par B | - | EU_D oui | conformes', 'ok:EU(p) par B | ep-eu:s NC retenue | EU_D non | non_conformes'],
  ['un puits et une extrémité libre en « Tronçon EU »', t => ({o: [['X', 'puits', 0, 0]], l: [t('S', ['B', 'X']), t('S2', ['B', [5, 3]], 'EU')]}), NC('PUITS', 'eu-puits', 'PUITS'), PTS],
  ['un puits et une boîte unitaire sans suite', t => ({o: [['X', 'puits', 0, 0], ['B2', 'boite', 5, 3, {res: 'UN'}]], l: [t('S', ['B', 'X']), t('S2', ['B', 'B2'])]}),
    'multiple par B2 | - | - ? | incomplet', 'multiple par B2 | - | - ? | incomplet'],
].concat(['EU', 'EP', 'UN'].reduce((l, r) => l.concat([
  ['le collecteur ' + r, t => ({o: [RJ], l: [t('S', ['B', 'J']), COL(r)]}), RIEN.wc[r], RIEN.descente[r]],
  ['le collecteur ' + r + ', boîte posée dessus', () => ({o: [], l: [['C', 'col', r, '', [[-10, 6], 'B', [10, 6]]]]}), RIEN.wc[r], RIEN.descente[r]]]), []));
/* drain de collecte au bout libre : la suite s'il part de la boîte (dispersion dans le sol) ; sans sens ou vers elle, il lui amène son eau */
const DRC = t => ({o: [], l: [t('S', ['B', [0, 0]], '', {drain: 'collecte', meth: ['eau']})]});
APRES.push(['un drain de collecte au bout libre, qui en part', DRC, NC('DISP', 'eu-sol', 'MILIEU'), OUI('DISP', '-')]);
/* rien ne suit la boîte : le réseau de sa fiche, comme en v1.7.8 ; de même chaque suite ci-dessus dont les tuyaux vont vers la boîte */
const SANS = [
  ['rien', () => ({o: [], l: []})], ['une extrémité libre', t => ({o: [], l: [t('S', ['B', [0, 0]])]})], ['une extrémité libre en « Tronçon EP »', t => ({o: [], l: [t('S', ['B', [0, 0]], 'EP')]})],
  ['un regard et une extrémité libre', t => ({o: [['R', 'regard', 0, 3]], l: [t('S', ['B', 'R']), t('S2', ['R', [0, 0]])]})],
  ['une boîte unitaire sans suite', t => ({o: [['B2', 'boite', 0, 2, {res: 'UN'}]], l: [t('S', ['B', 'B2'])]})],
];
/* en amont de la boîte : l'appareil seul, par un regard, par une première boîte de même réseau, ou un second appareil, relié à la boîte
   (l'eau de l'un arrive alors à la première boîte par la seconde) ou par sa propre première boîte */
const AMONT = {
  'un appareil': () => ({o: [], l: [['L', 'tr', '', '', ['s', 'B']]]}),
  'un regard': () => ({o: [['R0', 'regard', 0, 9]], l: [['L', 'tr', '', '', ['s', 'R0']], ['L0', 'tr', '', '', ['R0', 'B']]]}),
  'une première boîte': r => ({o: [['B0', 'boite', 0, 9, {res: r}]], l: [['L', 'tr', '', '', ['s', 'B0']], ['L0', 'tr', '', '', ['B0', 'B']]]}),
  'deux appareils': (r, s) => ({o: [['s2', s, 4, 12]], l: [['L', 'tr', '', '', ['s', 'B']], ['L2', 'tr', '', '', ['s2', 'B']]]}),
  'une première boîte et un second appareil': (r, s) => ({o: [['B0', 'boite', 0, 9, {res: r}], ['s2', s, 4, 12]], l: [['L', 'tr', '', '', ['s', 'B0']], ['L0', 'tr', '', '', ['B0', 'B']], ['L2', 'tr', '', '', ['s2', 'B']]]}),
  'deux premières boîtes': (r, s) => ({o: [['B0', 'boite', -2, 9, {res: r}], ['B9', 'boite', 4, 9, {res: r}], ['s2', s, 4, 12]], l: [['L', 'tr', '', '', ['s', 'B0']], ['L0', 'tr', '', '', ['B0', 'B']], ['L2', 'tr', '', '', ['s2', 'B9']], ['L9', 'tr', '', '', ['B9', 'B']]]}),
};
function parBoite(s, r, am, f, sens, st){
  const a = AMONT[am](r, s), b = f((id, v, res, p) => [id, 'tr', res || '', st, v, sens, p]);
  return doc({o: [['s', s, 0, 12], ['B', 'boite', 0, 6, {res: r}]].concat(a.o, b.o), l: a.l.concat(b.l)});
}
const HORS = ['B', 'B0', 'B9'], MODES = [['existant', 'edl'], ['projet', 'avp']], chaque = f => Object.keys(AMONT).reduce((l, am) => MODES.reduce((l2, [st, mode]) => l2.concat(f(am, st, mode)), l), []);
APRES.forEach(([nom, f, ...att]) => ['wc', 'descente'].forEach((s, i) => lot('D6 ' + s + ' > boîte > ' + nom + ' : ' + att[i] + ', égal à la boîte sans réseau', chaque((am, st, mode) => {
  const drain = /drain/.test(nom), cas = [];
  (/posée/.test(nom) ? [0] : /collecte/.test(nom) ? [1] : drain ? [0, 1, -1] : [0, 1]).forEach(sens => { const ref = vue(parBoite(s, '', am, f, sens, st), mode, HORS);
    ['', 'EU', 'EP', 'UN'].forEach(r => cas.push([am + ', boîte « ' + (r || 'sans réseau') + ' », sens ' + sens + ', ' + mode, parBoite(s, r, am, f, sens, st), mode, HORS, att[i], ref, sens === 0])); });
  return cas;
}))));
SANS.map(x => x.concat([0, 1, -1])).concat(APRES.filter(x => !/drain|posée/.test(x[0])).map(x => [x[0] + ', tuyaux vers la boîte', x[1], -1])).forEach(([nom, f, ...sens]) => ['wc', 'descente'].forEach(s =>
  lot('D6 ' + s + ' > boîte > ' + nom + ' : rien ne suit, le réseau de la fiche', chaque((am, st, mode) => ['EU', 'EP', 'UN'].reduce((l, r) => l.concat(sens.map(sg =>
    /* boîte unitaire sans suite : l'eau s'arrête à la première, au réseau de sa fiche */
    [am + ', boîte « ' + r + ' », sens ' + sg + ', ' + mode, parBoite(s, r, am, f, sg, st), mode, HORS, /première/.test(am) ? RIEN[s][r].replace('par B', 'par B0') : RIEN[s][r], null, true])), [])))));
const TROIS = f => [].concat(...['wc', 'descente'].map(s => [].concat(...['EU', 'EP', 'UN'].map(r => f(s, r)))));
lot('D6 boîte et drain de collecte sans sens, ou tracé vers elle : il lui amène son eau, rien ne suit', TROIS((s, r) => [0, -1].map(sg => [s + ', boîte « ' + r + ' », sens ' + sg, parBoite(s, r, 'un appareil', DRC, sg, 'existant'), 'edl', HORS,
  r !== 'EU' ? RIEN[s][r] : s === 'wc' ? 'ok:EU par B | ep-eu:S NC retenue | EU_D oui | non_conformes' : 'ok:EU par B | ep-eu:S NC retenue, ep-eu:s NC retenue | EU_D non | non_conformes', null, true])));
/* tracé de la boîte vers l'appareil : lui seul reste sans exutoire (« À compléter ») */
lot('D6 boîte puis un autre appareil : rien ne suit, le réseau de la fiche', TROIS((s, r) => [0, 1, -1].map(sg => [s + ', boîte « ' + r + ' », sens ' + sg,
  parBoite(s, r, 'un appareil', t => ({o: [['s3', s === 'wc' ? 'evier' : 'grille', 0, 0]], l: [t('S', ['B', 's3'])]}), sg, 'existant'), 'edl', HORS, sg === 1 ? RIEN[s][r].replace(/ conformes$/, ' incomplet') : RIEN[s][r], null, true])));

/* deux branchements, chacun sa boîte (réseaux r et r2), réunis dans un regard Q avant ce qui les suit : l'eau de l'un n'arrive à la boîte de
   l'autre que par la sienne ; égal aux boîtes sans réseau, ou, sans suite, au réseau de chaque fiche (v1.7.8) */
function reunis(s, r, r2, f, sens){
  const b = f((id, v, res, p) => [id, 'tr', res || '', '', v.map(x => x === 'B' ? 'Q' : x), sens, p]), t = (id, v) => [id, 'tr', '', '', v];
  return doc({o: [['s', s, -4, 12], ['B', 'boite', -4, 9, {res: r}], ['s2', s, 4, 12], ['B0', 'boite', 4, 9, {res: r2}], ['Q', 'regard', 0, 6]].concat(b.o), l: [t('L', ['s', 'B']), t('L1', ['B', 'Q']), t('L2', ['s2', 'B0']), t('L3', ['B0', 'Q'])].concat(b.l)});
}
const PAIRES = [['EU', 'EU'], ['EP', 'EP'], ['UN', 'UN'], ['EU', 'EP'], ['EP', 'UN']];
APRES.filter(x => !/posée/.test(x[0])).forEach(([nom, f, ...att]) => ['wc', 'descente'].forEach((s, i) => lot('D6 deux ' + s + ', chacun sa boîte, réunis avant ' + nom + ' : ' + att[i] + ', égal aux boîtes sans réseau',
  (/collecte/.test(nom) ? [1] : [0, 1]).reduce((l, sens) => { const ref = vue(reunis(s, '', '', f, sens), 'edl', HORS); return l.concat(PAIRES.map(([r, r2]) => ['boîtes « ' + r + ' » et « ' + r2 + ' », sens ' + sens, reunis(s, r, r2, f, sens), 'edl', HORS, att[i], ref, true])); }, []))));
SANS.slice(0, 4).forEach(([nom, f]) => ['wc', 'descente'].forEach(s => lot('D6 deux ' + s + ', chacun sa boîte, réunis avant ' + nom + ' : rien ne suit, le réseau de la fiche', ['EU', 'EP', 'UN'].map(r => ['boîtes « ' + r + ' »', reunis(s, r, r, f, 0), 'edl', HORS, RIEN[s][r], null, true]))));
/* D7 : deux branchements complets, leurs boîtes reliées par un tuyau sans sens : chacun garde le collecteur qui suit sa boîte, comme en v1.7.8
   (ce tuyau peut n'être qu'une arrivée) */
const complets = (r, r2, sens) => doc({o: [['s', 'wc', -4, 9], ['B', 'boite', -4, 5, {res: r}], ['J', 'jonction', -4, 0, {}], ['s2', r2 === 'EP' ? 'descente' : 'evier', 4, 9], ['B0', 'boite', 4, 5, {res: r2}], ['J2', 'jonction', 4, -3, {}]],
  l: [['L', 'tr', '', '', ['s', 'B']], ['S', 'tr', '', '', ['B', 'J'], sens], ['L2', 'tr', '', '', ['s2', 'B0']], ['S2', 'tr', '', '', ['B0', 'J2'], sens], ['M', 'tr', '', '', ['B', 'B0']], ['C', 'col', r, '', [[-10, 0], 'J', [10, 0]]], ['C2', 'col', r2, '', [[-10, -3], 'J2', [10, -3]]]]});
lot('D7 deux branchements complets, boîtes reliées sans sens : comme en v1.7.8', [['EU', 'EP'], ['UN', 'EU'], ['EU', 'EU'], ['EU', 'UN']].reduce((l, [r, r2]) => l.concat([0, 1].map(sens => ['« ' + r + ' » et « ' + r2 + ' », sens ' + sens, complets(r, r2, sens), 'edl', [], OUI(r, r + '_D'), null, true])), []));
/* D7 : trop-plein sans sens d'un puisard, d'une infiltration au sol ou d'un drain d'infiltration vers une boîte que l'eau traverse, second
   appareil sur la boîte : le trop-plein est suivi, l'eau du second ne le remonte pas ; comme en v1.7.8, et comme le trop-plein orienté */
const debord = (ouv, r, s2, sens) => doc({o: [['s', 'descente', -8, 9], ['I', ouv || 'regard', -8, 4], ['B', 'boite', 0, 4, {res: r}], ['s2', s2, 0, 9], ['J', 'jonction', 0, 0, {}]],
  l: [['L', 'tr', '', '', ['s', 'I']], ['T', 'tr', '', '', ['I', 'B'], sens, ouv ? {} : {drain: 'infiltration'}], ['L2', 'tr', '', '', ['s2', 'B']], ['S', 'tr', '', '', ['B', 'J']], ['C', 'col', r, '', [[-10, 0], 'J', [10, 0]]]]});
const etats = v => v.o.map(([id, r]) => id + ' ' + r[0] + ':' + r[1] + (r[10] ? '+' + r[10].map(x => x.res) + (r[11] ? ' (' + r[11] + ')' : '') : '')).join(', ');
[['puisard', 'INF', ' (tp)'], ['infiltration', 'SOL', ' (tp)'], ['', 'DISP', '']].forEach(([ouv, res, par]) => { const mal = [], sansP = v => Object.assign(v, {p: 0});
  ['EP', 'UN', 'EU'].forEach(r => { const s2 = r === 'EP' ? 'descente' : 'wc', v = vue(debord(ouv, r, s2, 0)), e = etats(v), att = 's ok:' + res + '+' + r + par + ', s2 ok:' + r; if (e !== att) mal.push('« ' + r + ' » : ' + e + ' au lieu de ' + att);
    const x = ecart(sansP(v), sansP(vue(debord(ouv, r, s2, 1)))); if (x) mal.push('« ' + r + ' », trop-plein orienté : ' + x); });
  R.ok(!mal.length, 'D7 ' + (ouv || 'drain d\'infiltration') + ', trop-plein sans sens vers une boîte traversée, second appareil sur elle : comme en v1.7.8' + (mal.length ? ' : ' + mal.join(' ; ').slice(0, 400) : '')); });
/* D7 : le bout libre d'un drain de collecte ne suit la boîte que pour l'eau d'un équipement, qui s'y disperse (13 nov. 2026) ; pour un drain
   qu'aucun équipement n'atteint, c'est une extrémité libre : le réseau de la fiche vaut, comme en v1.7.8. Autre bout du drain sans sens
   (il amène son eau à la boîte) : pas une suite non plus ; le drain y est dit « plusieurs réseaux » */
const drainSeul = (d1, r, app) => doc({o: [['B', 'boite', 0, 0, {res: r}]].concat(d1 === 'point' ? [['pd', 'drain', -9, 0]] : [], app ? [['s', app, 0, 9]] : []), l: [['D1', 'tr', 'EP', '', [d1 === 'point' ? 'pd' : [-9, 0], 'B'].concat(d1 === 'tenant' ? [[9, 0]] : []), 1, {drain: 'collecte', meth: ['eau']}]]
  .concat(d1 === 'tenant' ? [] : [['D2', 'tr', 'EP', '', ['B', [9, 0]], 1, {drain: 'collecte', meth: ['eau']}]], app ? [['L', 'tr', '', '', ['s', 'B']]] : [])});
const seul = (d1, r, app) => { const v = vue(drainSeul(d1, r, app), 'edl'); return etats(v) + ' | ' + (v.a.join(', ') || '-') + ' | ' + v.k; }, SEUL = {trace: 'D1', point: 'pd', tenant: 'D1'};
Object.keys(SEUL).forEach(k => { const D = SEUL[k], bout = k === 'tenant' ? '' : 'D2 ok:EP', dit = (r) => k === 'trace' ? D + ' ok:' + r + ', ' + bout : k === 'point' ? bout + ', ' + D + ' ok:' + r : D + ' ok:' + r;
  const a = seul(k, 'EU'), b = seul(k, 'EP'), c = seul(k, 'EU', 'descente');
  R.ok(a === dit('EU') + ' | ep-eu:' + D + ' NC retenue | non_conformes' && b === dit('EP') + ' | - | conformes', 'D7 drain (' + k + '), boîte et bout libre après elle, aucun équipement : le réseau de la fiche (« EU » : ' + a + ' ; « EP » : ' + b + ')');
  R.ok(/s ok:DISP/.test(c) && / conformes$/.test(c) && !/ NC /.test(c), 'D6 le même, une descente sur la boîte : dispersion dans le sol (' + c + ')'); });
const DRP = t => ({o: [['X', 'puits', 0, 0]], l: [t('S', ['B', 'X'], '', {drain: 'collecte', meth: ['eau']})]});
lot('D6 boîte et drain de collecte sans sens jusqu\'à un puits : il amène son eau à la boîte, le réseau de la fiche', TROIS((s, r) => [[s + ', boîte « ' + r + ' »', parBoite(s, r, 'un appareil', DRP, 0, 'existant'), 'edl', HORS, RIEN[s][r].replace(/ conformes$/, ' incomplet'), null, true]]));
lot('D6 boîte et drain de collecte qui en part, jusqu\'à un puits : il la suit', TROIS((s, r) => [[s + ', boîte « ' + r + ' »', parBoite(s, r, 'un appareil', DRP, 1, 'existant'), 'edl', HORS, (s === 'wc' ? 'ok:PUITS par B | ep-puits:S NC retenue, eu-puits:s NC retenue | PUITS non | non_conformes' : 'ok:PUITS par B | ep-puits:S NC retenue, ep-puits:s NC retenue | PUITS ? | non_conformes'), null, true]]));
/* tuyau M sans sens par où l'eau arrive aussi à une boîte traversée : elle ne la quitte pas par lui ; la boîte et la fosse comptées sont celles
   du même croquis, M orienté vers elle. m260 : sauf quand M est le by-pass de la fosse qui suit la boîte (F3) : comme sans réseau indiqué, l'eau
   la quitte aussi par lui ; F1 et F2, une par branche, sont alors à égalité (l'ordre des noms : F1), au lieu de F2 quand F3 compte après F1 */
const boucle = {
  'une boîte sur chaque branche': [sens => doc({o: [['s', 'wc', 0, 12], ['T', 'regard', 0, 9], ['B', 'boite', 6, 9, {res: 'EU'}], ['X', 'puits', 6, 0], ['B9', 'boite', 0, 6, {res: 'EU'}], ['n', 'regard', 0, 3], ['J', 'jonction', 0, 0, {}]],
    l: [['L', 'tr', '', '', ['s', 'T']], ['L1', 'tr', '', '', ['T', 'B']], ['L2', 'tr', '', '', ['B', 'X']], ['L3', 'tr', '', '', ['T', 'B9']], ['L4', 'tr', '', '', ['B9', 'n']], ['L5', 'tr', '', '', ['n', 'J']], ['M', 'tr', '', '', ['n', 'B'], sens], ['C', 'col', 'EU', '', [[-10, 0], 'J', [3, 0]]]]}), 'multiple par B9 | - | - ? | incomplet'],
  'fosse de l\'autre branche': [(sens, res = 'EU') => doc({o: [['s', 'wc', 0, 12], ['R', 'regard', 0, 9], ['F1', 'fosse', 6, 9], ['B', 'boite', 6, 6, {res}], ['F3', 'fosse', 6, 3], ['J', 'jonction', 6, 0, {}], ['F2', 'fosse', 0, 6], ['v', 'regard', 0, 3], ['J2', 'jonction', 0, 0, {}]],
    l: [['L', 'tr', '', '', ['s', 'R']], ['L1', 'tr', '', '', ['R', 'F1']], ['L2', 'tr', '', '', ['F1', 'B']], ['L3', 'tr', '', '', ['B', 'F3']], ['L4', 'tr', '', '', ['F3', 'J']], ['L5', 'tr', '', '', ['R', 'F2']], ['L6', 'tr', '', '', ['F2', 'v']], ['L7', 'tr', '', '', ['v', 'J2']], ['M', 'tr', '', '', ['v', 'B'], sens], ['C', 'col', 'EU', '', [[-10, 0], 'J2', 'J', [10, 0]]]]}), 'ok:EU | fosse:F2 NC retenue, sansboite:C:EU NC arbitrer | FOSSE non | non_conformes', 'ok:EU | fosse:F1 NC retenue, sansboite:C:EU NC arbitrer | FOSSE non | non_conformes'],
};
Object.keys(boucle).forEach(k => { const [f, att, bp] = boucle[k], x = vue(f(0), 'edl'), y = vue(f(1), 'edl'), e = ecart(Object.assign(x, {p: 0}), Object.assign(bp ? vue(f(0, ''), 'edl') : y, {p: 0})), b = bref(x);
  R.ok(b === (bp || att) && bref(y) === att && !e, 'D6 l\'eau ne quitte pas une boîte traversée par un tuyau sans sens qui lui en amène, ' + k + ' : ' + b + ' ; orienté vers elle : ' + bref(y) + (e ? ' ; écart ' + (bp ? 'sans réseau indiqué' : 'orienté vers elle') + ' : ' + e.slice(0, 300) : '')); });
/* D6 : deux boîtes au réseau indiqué que relie un tuyau M sans sens, ni collecteur ni ouvrage après elles : rien ne les suit. Une fosse ou un
   drain de collecte sans sens par où l'eau arrive à l'une n'est pas une suite pour l'autre (l'eau ne quitte pas une boîte par une arrivée) :
   même analyse, couleurs à part, que sans M, chacun au réseau de sa boîte, comme en v1.7.8 */
const DRS = (id, b, x) => [id, 'tr', 'EP', '', [[x, 1], b], 0, {drain: 'collecte', meth: ['eau']}], sansC = v => Object.assign(v, {p: 0, r: v.r.map(l => [l[0].split(' ').sort().join(' '), l[1], l[2], l[3].split('/').sort().join('/')])});
const accole = (s, r, r2, am, dr, s2, m) => doc({o: [['s', s, 0, 14], ['B', 'boite', 0, 8, {res: r}], ['B0', 'boite', 0, 4, {res: r2}]].concat(am ? [['A', am, 0, 11]] : [], s2 ? [['s2', s2, 8, 12]] : []),
  l: [['L', 'tr', '', '', [am ? 'A' : 's', 'B']]].concat(m ? [['M', 'tr', '', '', ['B', 'B0']]] : [], am ? [['L0', 'tr', '', '', ['s', 'A']]] : [], s2 ? [['L2', 'tr', '', '', ['s2', 'B0']]] : [], /B/.test(dr) ? [DRS('D', 'B', -9)] : [], /0/.test(dr) ? [DRS('D0', 'B0', 9)] : [])});
['', 'regard', 'fosse'].forEach(am => { const mal = []; let n = 0;
  TROIS((s, r) => { ['EU', 'EP', 'UN'].forEach(r2 => ['', '0', 'B', 'B0'].forEach(dr => ['', 'wc', 'descente'].forEach(s2 => { const d = accole(s, r, r2, am, dr, s2, 1), v = sansC(vue(d, 'edl')), nom = s + ', « ' + r + ' » et « ' + r2 + ' », drains ' + (dr || 'aucun') + (s2 ? ', ' + s2 + ' sur la seconde' : '');
    const x = ecart(v, sansC(vue(accole(s, r, r2, am, dr, s2, 0), 'edl'))), y = [1, 2, 3].map(k => ecart(sansC(vue(reordonne(d, k), 'edl')), v)).find(Boolean), b = bref(v); n++;
    if (x || b.indexOf('ok:' + r + ' par B ') !== 0) mal.push(nom + ' : ' + (x || b)); else if (y) mal.push(nom + ', autre ordre du dessin : ' + y); }))); return []; });
  R.ok(n === 216 && !mal.length, 'D6 deux boîtes reliées sans sens, sans collecteur, ' + (am || 'appareil') + ' avant la première : rien ne les suit, chacun au réseau de sa boîte (' + n + ' croquis)' + (mal.length ? ' : ' + mal.length + ' écarts ; ' + mal[0].slice(0, 400) : '')); });
/* de même quand une fosse où rien n'arrive, posée sur la première boîte ou sur un regard R entre les deux, ou un drain de collecte sans sens posé
   sur R, ferait croire à une suite (tuyau de B à R sans sens, ou orienté vers R) : l'eau finit dans la seconde boîte, la première garde son
   réseau, et la conclusion est celle du même croquis sans la fosse ni le drain, jamais « Conformes » à tort */
const vaine = (s, r, r2, am, g) => { const fb = am === 'fosse sur B', b = am === 'sans' ? '' : am; return doc({o: [['s', s, 0, 14], ['B', 'boite', 0, 8, {res: r}], ['B0', 'boite', 0, 0, {res: r2}]].concat(fb ? [] : [['R', 'regard', 0, 4]], /fosse/.test(b) ? [['F', 'fosse', 8, fb ? 8 : 4]] : []),
  l: [['L', 'tr', '', '', ['s', 'B']]].concat(fb ? [['M', 'tr', '', '', ['B', 'B0'], g]] : [['M', 'tr', '', '', ['B', 'R'], g], ['M0', 'tr', '', '', ['R', 'B0']]], /fosse/.test(b) ? [['LF', 'tr', '', '', ['F', fb ? 'B' : 'R']]] : /drain/.test(b) ? [DRS('D', 'R', 9)] : [])}); };
/* le drain a sa propre anomalie (« EP » vers une boîte « EU » ou « UN ») : hors d'elle, même appareil, mêmes anomalies, et jamais une conclusion meilleure */
const nu = (x, t) => { const p = x.split(' | '), q = t.split(' | '); return p[0] + ' | ' + (p[1].split(', ').filter(a => a !== '-' && !/^[a-z-]+:D /.test(a)).join(', ') || '-') + ' | ' + (/^non/.test(q[q.length - 1]) ? p[p.length - 1] : ''); };
['fosse sur B', 'fosse sur le regard', 'drain sur le regard'].forEach(am => { const mal = []; let n = 0;
  TROIS((s, r) => { ['EU', 'EP', 'UN'].forEach(r2 => [0, 1].forEach(g => { const d = vaine(s, r, r2, am, g), v = sansC(vue(d, 'edl')), b = bref(v), t = bref(sansC(vue(vaine(s, r, r2, 'sans', g), 'edl'))), y = [1, 2, 3].map(k => ecart(sansC(vue(reordonne(d, k), 'edl')), v)).find(Boolean); n++;
    if (b.indexOf('ok:' + r + ' par B ') !== 0 || (/drain/.test(am) ? nu(b, t) !== nu(t, t) : b !== t)) mal.push(s + ', « ' + r + ' » et « ' + r2 + ' »' + (g ? ', orienté' : '') + ' : ' + b + ' ; sans : ' + t); else if (y) mal.push(s + ', « ' + r + ' » et « ' + r2 + ' », autre ordre du dessin : ' + y); })); return []; });
  R.ok(n === 36 && !mal.length, 'D6 deux boîtes à la suite, sans collecteur, ' + am + ' : la première garde son réseau, comme sans (' + n + ' croquis)' + (mal.length ? ' : ' + mal.length + ' écarts ; ' + mal[0].slice(0, 400) : '')); });
/* l'eau ne rentre pas dans une boîte traversée par une de ses sorties sans sens : s, sans boîte, arrive au raccord J du collecteur, droit ou par
   le trop-plein d'un puisard ; la boîte d'un voisin y mène aussi, et à un puits ou à un second collecteur. Même analyse, couleurs à part, que
   le tuyau de la boîte orienté vers J ; la boîte du voisin n'est pas celle de s (D1) */
const parJ = (s, am, c, r, X, sens) => doc({o: [['s', s, -8, 12], ['I', am, -8, 6], RJ, ['s2', s, 6, 12], ['B', 'boite', 6, 6, {res: r}], ['X', X || 'jonction', 12, X ? 6 : -4]],
  l: [['L', 'tr', '', '', ['s', 'I']], ['T', 'tr', '', '', ['I', 'J']], ['L2', 'tr', '', '', ['s2', 'B']], ['S', 'tr', '', '', ['B', 'J'], sens], ['S2', 'tr', '', '', ['B', 'X']], COL(c)].concat(X ? [] : [['C2', 'col', c, '', [[-10, -4], 'X', [20, -4]]]])});
[['wc', 'EU'], ['descente', 'EP'], ['descente', 'UN']].forEach(([s, c]) => ['regard', 'puisard'].forEach(am => { if (s === 'wc' && am === 'puisard') return; const mal = [];
  const att = am === 'regard' ? 's ok:' + c : 's ok:INF+' + c + ' (tp)', concl = am === 'regard' ? 'boite' : 'incomplet';
  ['EU', 'EP', 'UN'].forEach(r => ['puits', ''].forEach(X => { const d = parJ(s, am, c, r, X, 0), v = sansC(vue(d, 'edl', ['B'])), e = etats(v), i = v.o.find(x => x[0] === 's')[1], nom = 'boîte « ' + r + ' », ' + (X || 'second collecteur');
    const x = ecart(v, sansC(vue(parJ(s, am, c, r, X, 1), 'edl', ['B']))), y = [1, 2, 3].map(k => ecart(sansC(vue(reordonne(d, k), 'edl', ['B'])), v)).find(Boolean);
    if (e.indexOf(att + ',') !== 0 || i[9] || (X ? !/s2 multiple/.test(e) || v.k !== 'incomplet' : v.k !== concl)) mal.push(nom + ' : ' + e + (i[9] ? ' par ' + i[9] : '') + ' | ' + v.a.join(', ') + ' | ' + v.k); else if (x) mal.push(nom + ', orienté vers J : ' + x); else if (y) mal.push(nom + ', autre ordre du dessin : ' + y); }));
  R.ok(!mal.length, 'D6 ' + s + ' sans boîte, ' + am + ', raccord ' + c + ' où mène aussi la boîte d\'un voisin : l\'eau n\'entre pas dans cette boîte par sa sortie (« ' + att + ' »)' + (mal.length ? ' : ' + mal.length + ' écarts ; ' + mal[0].slice(0, 400) : '')); }));
/* deux boîtes à la suite, puis un regard Q où arrive aussi un autre appareil, et un puits ; aucun sens. Entre elles, une fosse, ou un regard d'où
   part un drain de collecte au bout libre (sens indiqué) : l'eau les traverse et va au puits, comme sans réseau de boîte (elles ne se la renvoient pas).
   Reliées l'une à l'autre et chacune au regard partagé (boucle) : comme sans le tuyau qui les relie, chacune garde son réseau, l'autre
   appareil est relié à plusieurs réseaux (limite d'une boîte devant un regard partagé et un puits), jamais « exutoire non dessiné » */
const enSuite = (s, r, r2, f, st) => doc({o: [['s', s, 0, 15], ['B', 'boite', 0, 12, {res: r}], ['B0', 'boite', 0, 6, {res: r2}], ['Q', 'regard', 0, 3], ['X', 'puits', 0, 0], ['s2', 'lavabo', 6, 6]].concat(/fosse|drain/.test(f) ? [['F', f === 'fosse' ? 'fosse' : 'regard', 0, 9]] : []),
  l: [['L', 'tr', '', st, ['s', 'B']], ['S', 'tr', '', st, ['B0', 'Q']], ['S2', 'tr', '', st, ['Q', 'X']], ['L2', 'tr', '', st, ['s2', 'Q']]].concat(/fosse|drain/.test(f) ? [['M', 'tr', '', st, ['B', 'F']], ['M2', 'tr', '', st, ['F', 'B0']]] : [['P', 'tr', '', st, ['B', 'Q']]].concat(f ? [['M', 'tr', '', st, ['B', 'B0']]] : []), f === 'drain' ? [['D', 'tr', 'EP', st, ['F', [-7, 9]], 1, {drain: 'collecte', meth: ['eau']}]] : [])});
const paires2 = f => [].concat(...['EU', 'EP', 'UN'].map(r => ['EU', 'EP', 'UN'].map(r2 => f(r, r2))));
['fosse', 'drain'].forEach(f => ['wc', 'descente'].forEach(s => lot('D6 ' + s + ' > deux boîtes, ' + (f === 'drain' ? 'un drain au bout libre' : 'une fosse') + ' entre elles, puis un regard partagé et un puits : égal aux boîtes sans réseau',
  MODES.reduce((l, [st, mode]) => { const ref = vue(enSuite(s, '', '', f, st), mode, HORS); return l.concat(paires2((r, r2) => ['boîtes « ' + r + ' » et « ' + r2 + ' », ' + mode, enSuite(s, r, r2, f, st), mode, HORS, 0, ref, true])); }, [])
    .concat([[s + ', boîtes « EU »', enSuite(s, 'EU', 'EU', f, 'existant'), 'edl', HORS, 'ok:PUITS par B0 | ' + (f === 'drain' ? (s === 'wc' ? 'eu-puits:s NC retenue | PUITS non' : 'ep-puits:s NC retenue | PUITS ?') : (s === 'wc' ? 'eu-puits:s NC retenue, fosse:F' : 'ep-fosse:s NC retenue, ep-puits:s') + ' NC retenue | FOSSE non') + ' | non_conformes']]))));
['wc', 'descente'].forEach(s => { const mal = []; paires2((r, r2) => { const d = enSuite(s, r, r2, 'boucle', ''), v = sansC(vue(d, 'edl')), e = etats(v);
  const x = ecart(v, sansC(vue(enSuite(s, r, r2, '', ''), 'edl'))), y = [1, 2, 3].map(k => ecart(sansC(vue(reordonne(d, k), 'edl')), v)).find(Boolean);
  if (bref(v).indexOf('ok:' + r + ' par B ') !== 0 || !/s2 multiple/.test(e)) mal.push('« ' + r + ' » et « ' + r2 + ' » : ' + e); else if (x || y) mal.push('« ' + r + ' » et « ' + r2 + ' »' + (x ? '' : ', autre ordre du dessin') + ' : ' + (x || y)); });
  R.ok(!mal.length, 'D6 ' + s + ' > deux boîtes en boucle avec un regard partagé, et un puits : égal au croquis sans le tuyau qui les relie' + (mal.length ? ' : ' + mal.length + ' écarts ; ' + mal[0].slice(0, 400) : '')); });
/* plus rares, aucun sens. La première boîte rejoint le collecteur par une arrivée de la seconde (un lavabo sur le regard qui la suit) ; trois
   boîtes, ou deux et des drains, se renvoient l'eau autour d'une fosse, le puisard au-delà : comme sans réseau de boîte, quel que soit l'ordre */
{ const RARES = {
    'boîte, boîte, regard du lavabo, collecteur EU': ['EU'], 'boîte, boîte, regard du lavabo, collecteur EP': ['EP'], 'boîte, boîte, regard du lavabo, collecteur unitaire': ['UN'],
    'trois boîtes, fosse, puisard': {o: [['s', 'descente', 0, 12], ['B9', 'boite', 0, 9], ['B', 'boite', 0, 6], ['F', 'fosse', 5, 6], ['B0', 'boite', 0, 3], ['X', 'puisard', 0, 0], ['s2', 'evier', 5, 0]],
      l: [['s', 'B9'], ['B9', 'B'], ['B', 'F'], ['B', 'B0'], ['B0', 'X'], ['s2', 'X']]},
    'deux boîtes (la seconde dessinée en premier), drains, fosse, puisard': {o: [['s', 'evier', 0, 12], ['B9', 'boite', 0, 9], ['B0', 'boite', 0, 3], ['B', 'boite', 0, 6], ['F', 'fosse', 5, 3], ['X', 'puisard', 0, 0]],
      l: [['s', 'B9'], ['B9', [1, 8], 'B', 'infiltration'], ['B', 'B0'], ['B0', 'F'], ['B0', [1, 2], 'X', 'collecte']]}};
  const rare = (x, r, r2) => { const c = RARES[x], q = Array.isArray(c) ? {o: [['s', 'wc', 0, 12], ['B', 'boite', 0, 6], ['B0', 'boite', 6, 6], ['R', 'regard', 6, 3], RJ, ['s2', 'lavabo', 11, 5]], l: [['s', 'B'], ['B', 'B0'], ['B0', 'R'], ['R', 'J'], ['s2', 'R']]} : c;
    return doc({o: q.o.map(o => /^B0?$/.test(o[0]) ? o.slice(0, 4).concat([{res: o[0] === 'B' ? r : r2}]) : o), l: q.l.map((v, i) => { const dr = /^(infiltration|collecte)$/.test(v[v.length - 1]); return ['T' + i, 'tr', '', '', dr ? v.slice(0, -1) : v, 0].concat(dr ? [{drain: v[v.length - 1]}] : []); }).concat(Array.isArray(c) ? [COL(c[0])] : [])}); };
  lot('D6 deux ou trois boîtes reliées sans sens, cas rares (arrivée de la seconde qui mène au collecteur ; fosse, drains et puisard) : égal aux boîtes sans réseau', [].concat(...Object.keys(RARES).map(x => { const ref = vue(rare(x, '', ''), 'edl', HORS);
    return paires2((r, r2) => [x + ', « ' + r + ' » et « ' + r2 + ' »', rare(x, r, r2), 'edl', HORS, 0, ref, true]); }))); }
/* amorce sans appareil derrière une boîte traversée (deux regards à la suite, ou un regard et une extrémité libre), aucun sens : le réseau et la
   couleur de ses tuyaux sont ceux de ce qui suit la boîte, comme sans son réseau */
const amorce = (s, r, X, f, st) => doc({o: [['s', s, 0, 12], ['B', 'boite', 0, 6, {res: r}], ['J', /^(EU|EP|UN)$/.test(X) ? 'jonction' : X, 0, 0], ['R1', 'regard', 6, 6]].concat(f ? [] : [['R2', 'regard', 12, 6]]),
  l: [['L', 'tr', '', st, ['s', 'B']], ['S', 'tr', '', st, ['B', 'J']], ['M', 'tr', '', st, ['B', 'R1']], ['M2', 'tr', '', st, ['R1', f ? [12, 6] : 'R2']]].concat(/^(EU|EP|UN)$/.test(X) ? [COL(X)] : [])});
['wc', 'descente'].forEach(s => lot('D6 ' + s + ', amorce sans appareil derrière une boîte traversée : réseau et couleur de ses tuyaux égaux à ceux des boîtes sans réseau',
  MODES.reduce((l, [st, mode]) => l.concat(...['EU', 'EP', 'UN', 'puits', 'puisard', 'gargouille'].map(X => [].concat(...['', 'libre'].map(f => { const ref = vue(amorce(s, '', X, f, st), mode, HORS);
    return ['EU', 'EP', 'UN'].map(r => ['boîte « ' + r + ' », ' + X + (f ? ', bout libre' : ', deux regards') + ', ' + mode, amorce(s, r, X, f, st), mode, HORS, 0, ref, true]); })))), [])));
/* la même amorce, au tuyau indiqué « EU » ou « Unitaire », et un drain d'infiltration après la boîte, relié plus loin à un collecteur (m224) : de
   l'eau de l'amorce peut passer, le tuyau de la boîte au drain garde la couleur « plusieurs réseaux » (resMorceau), comme sans réseau de boîte */
{ const mal = [], cr = (s, r, am, x) => doc({o: [['s', s, 0, 12], ['B', 'boite', 0, 9, {res: r}], ['K', 'regard', 0, 6], ['K2', 'regard', 6, 6], ['J', 'jonction', 6, 0], ['R1', 'regard', -5, 9], ['R2', 'regard', -10, 9]],
    l: [['L', 'tr', '', '', ['s', 'B']], ['M', 'tr', '', '', ['B', 'K']], ['D', 'tr', 'EP', '', ['K', 'K2'], 0, {drain: 'infiltration', meth: ['eau']}], ['S', 'tr', '', '', ['K2', 'J']], ['A', 'tr', '', '', ['B', 'R1']], ['A2', 'tr', am, '', ['R1', 'R2']], COL(x)]});
  const coul = d => { const an = V.analyser(d, 'edl'); return an.pieces.filter(p => /^[LMA]$/.test(p.l.id)).map(p => p.l.id + ' ' + V.resMorceau(p, an)).join(', '); };
  [['descente', 'EU'], ['descente', 'UN'], ['wc', 'EP'], ['wc', 'UN']].forEach(([s, am]) => ['EU', 'UN'].forEach(x => { const ref = coul(cr(s, '', am, x));
    ['EU', 'EP', 'UN'].forEach(r => { const c = coul(cr(s, r, am, x)); if (c !== ref || !/M MIX/.test(c)) mal.push(s + ', boîte « ' + r + ' », amorce ' + am + ', collecteur ' + x + ' : ' + c + ' au lieu de ' + ref); }); }));
  R.ok(!mal.length, 'D6 amorce au réseau indiqué derrière une boîte traversée, un drain d\'infiltration ensuite : couleur des tuyaux égale à celle des boîtes sans réseau' + (mal.length ? ' : ' + mal.length + ' écarts ; ' + mal[0].slice(0, 300) : '')); }
/* étiquette, couleur et tampon d'une boîte traversée : le réseau de sa fiche (D6 : ses défauts et son compte ne changent pas) */
const plaque = (r, c, muet) => { const d = doc({o: [['s', 'descente', 0, 9], ['B', 'boite', 0, 5, {res: muet ? '' : r, tampon: 'beton'}], ['J', 'jonction', 0, 0, {}]], l: [['L', 'tr', '', '', ['s', 'B']], ['S', 'tr', '', '', ['B', 'J']], ['C', 'col', c, '', [[-9, 0], 'J', [9, 0]]]]}), an = V.analyser(d, 'edl');
  return an.resPt.B + ' ' + V.anomaliesDoc(d, an).filter(a => a.cle === 'tampon:B').map(a => a.nc ? 'NC' : 'réserve').join(); };
R.ok(plaque('EP', 'EU') === 'EP réserve' && plaque('EU', 'EP') === 'EU NC' && plaque('EU', 'UN') === 'EU NC' && plaque('', 'EP', true) === 'EP réserve', 'D6 boîte traversée, tampon béton : au réseau de sa fiche, pas à celui du collecteur (« EP » sur EU ' + plaque('EP', 'EU') + ', « EU » sur EP ' + plaque('EU', 'EP') + ', « EU » sur unitaire ' + plaque('EU', 'UN') + ')');

/* T1 (D1). s : branchement sans boîte ; s1 > B1 (réseau r sur sa fiche) : branchement du voisin ; ils se rejoignent sur le collecteur (réseau c)
   ou avant lui. La boîte du voisin n'est ni comptée ni lue pour s : même analyse que si elle n'avait pas de réseau */
const PIQ = {
  'regard public': t => ({o: [['P', 'regard_pub', 0, 0]], l: [t('T', ['s', 'P']), t('T1', ['B1', 'P'])]}),
  'raccord sur le collecteur': t => ({o: [['P', 'jonction', 0, 0, {}]], l: [t('T', ['s', 'P']), t('T1', ['B1', 'P'])]}),
  'regard partagé': t => ({o: [['P', 'regard_pub', 0, 0], ['R', 'regard', 0, 3]], l: [t('T', ['s', 'R']), t('T1', ['B1', 'R']), t('T2', ['R', 'P'])]}),
  'tuyau partagé': t => ({o: [['P', 'regard_pub', 0, 0], ['R', 'jonction', 0, 3, {}]], l: [t('T1', ['B1', 'R', 'P']), t('T', ['s', 'R'])]}),
  'tuyau de l\'appareil repris par la boîte du voisin': t => ({o: [['P', 'regard_pub', 0, 0], ['R', 'jonction', 0, 3, {}]], l: [t('T', ['s', 'R', 'P']), t('T1', ['B1', 'R'])]}),
  'deux voisins, regard public': (t, r) => ({o: [['P', 'regard_pub', 0, 0], ['B2', 'boite', 6, 3, {res: r === 'EU' ? 'EP' : 'EU'}], ['s2', 'descente', 8, 9]], l: [t('T1', ['B1', 'P']), t('T', ['s', 'P']), t('T2', ['B2', 'P']), t('T3', ['s2', 'B2'])]}),
  'deux voisins, regard partagé': (t, r) => ({o: [['P', 'regard_pub', 0, 0], ['R', 'regard', 0, 3], ['B2', 'boite', 6, 3, {res: r}], ['s2', 'evier', 8, 9]], l: [t('T1', ['B1', 'R']), t('T', ['s', 'R']), t('T4', ['R', 'P']), t('T2', ['B2', 'R']), t('T3', ['s2', 'B2'])]}),
  'boîte du voisin, sans son appareil': t => ({o: [['P', 'regard_pub', 0, 0]], l: [t('T', ['s', 'P']), t('T1', ['B1', 'P'])], seul: true}),
};
function voisins(s, r, c, piq, sens, st, muet){
  const b = PIQ[piq]((id, v) => [id, 'tr', '', st, v, sens], r), d = doc({o: [['s', s, -4, 9], ['B1', 'boite', 3, 3, {res: r}]].concat(b.seul ? [] : [['s1', 'wc', 4, 9]], b.o),
    l: b.l.concat(b.seul ? [] : [['L1', 'tr', '', st, ['s1', 'B1'], sens]], [['C', 'col', c, '', [[-10, 0], 'P', [10, 0]]]])});
  if (muet) d.el.forEach(e => { if (e.t === 'boite') e.p.res = ''; });
  return d;
}
Object.keys(PIQ).forEach(piq => ['EU', 'EP', 'UN'].forEach(c => ['wc', 'descente'].forEach(s => {
  /* le voisin a ses propres anomalies : son WC au collecteur EP, sa descente au collecteur EU */
  const nc = s === 'wc' ? c === 'EP' && 'eu-ep' : c === 'EU' && 'ep-eu', autres = c === 'EP' && !/sans son/.test(piq) || c === 'EU' && /deux voisins, regard public/.test(piq);
  const att = 'ok:' + c + ' | ' + (nc ? nc + ':s NC retenue, ' : '') + 'sansboite:C:' + c + ' NC arbitrer | ' + c + '_D ' + (nc ? 'non' : 'oui') + ' | ' + (nc || autres ? 'non_conformes' : 'boite');
  lot('D1 ' + s + ' sans boîte, ' + piq + ', collecteur ' + c + ' : ' + att + ', égal au voisin dont la boîte est sans réseau', MODES.reduce((l, [st, mode]) => l.concat([0, 1].reduce((l2, sens) => {
    const ref = vue(voisins(s, 'EU', c, piq, sens, st, true), mode, ['B1', 'B2']);
    return l2.concat(['EU', 'EP', 'UN'].map(r => ['boîte du voisin « ' + r + ' », sens ' + sens + ', ' + mode, voisins(s, r, c, piq, sens, st), mode, ['B1', 'B2'], att, ref, sens === 0]));
  }, [])), []));
})));
/* boîte sans appareil, en cul-de-sac sur un regard avant le collecteur : pas sur le chemin de s ; elle reste un exutoire possible, « plusieurs
   réseaux » si le sien n'est pas celui du collecteur (comme en v1.7.8), sauf tuyau orienté vers le regard. T2, aucun collecteur dessiné : comme
   en v1.7.8, l'eau de s atteint la boîte du voisin par le regard partagé */
const cul = (r, c, sens) => doc({o: [['s', 'wc', -4, 9], ['B1', 'boite', 3, 3, {res: r}], ['R', 'regard', 0, 3], ['P', 'regard_pub', 0, 0]], l: [['T', 'tr', '', '', ['s', 'R'], sens], ['T1', 'tr', '', '', ['B1', 'R'], sens], ['T2', 'tr', '', '', ['R', 'P'], sens], ['C', 'col', c, '', [[-10, 0], 'P', [10, 0]]]]});
const sansCol = (r, sens) => doc({o: [['s', 'wc', -4, 9], ['B1', 'boite', 3, 3, {res: r}], ['s1', 'wc', 4, 9], ['R', 'regard', 0, 3]], l: [['T', 'tr', '', '', ['s', 'R'], sens], ['T1', 'tr', '', '', ['B1', 'R'], sens], ['T2', 'tr', '', '', ['R', [0, 0]], sens], ['L1', 'tr', '', '', ['s1', 'B1'], sens]]});
lot('D1 wc sans boîte, boîte en cul-de-sac sur un regard avant le collecteur EU', ['EU', 'EP', 'UN'].reduce((l, r) => l.concat([0, 1].map(sens => ['boîte « ' + r + ' », sens ' + sens, cul(r, 'EU', sens), 'edl', ['B1'],
  r === 'EU' || sens ? 'ok:EU | sansboite:C:EU NC arbitrer | EU_D oui | boite' : 'multiple | - | - ? | incomplet', null, !sens])), []));
lot('T2 regard partagé sans collecteur, boîte du voisin au réseau indiqué : comme en v1.7.8', ['EU', 'EP', 'UN'].reduce((l, r) => l.concat([0, 1].map(sens => ['boîte « ' + r + ' », sens ' + sens, sansCol(r, sens), 'edl', ['B1'],
  sens ? 'sansexu | - | - ' + (r === 'EP' ? 'non | non_conformes' : '? | incomplet') : RIEN.wc[r].replace('par B', 'par B1'), null, !sens])), []));
/* D6 : le compte de la boîte (constat, « Boîtes de branchement ») garde le réseau de sa fiche, quoi qui la suive (témoin) ; D7 : croquis déjà
   au dossier : la reprise propose l'anomalie de ce qui suit la boîte, comme toute anomalie nouvelle, et pas sans suite */
const F1 = (s, r, k) => parBoite(s, r, 'un appareil', k < 0 ? SANS[0][1] : APRES[k][1], 1, 'existant'), nB = d => { const b = V.boitesConstat(d, V.analyser(d, 'edl')); return b.EU.n + ' EU, ' + b.EP.n + ' EP'; };
const malB = [].concat(...APRES.map((x, k) => TROIS((s, r) => [[x[0] + ', ' + s + ', « ' + r + ' »', nB(F1(s, r, k)), nB(F1(s, r, -1))]]))).filter(x => !/fosse septique, une|boîte unitaire|posée/.test(x[0]) && x[1] !== x[2]);
R.ok(!malB.length && nB(F1('wc', 'EU', 0)) === '1 EU, 0 EP' && nB(F1('wc', 'EP', 0)) === '0 EU, 1 EP', 'D6 compte des boîtes du constat : au réseau de la fiche, comme sans suite (témoin ; écarts ' + js(malB.slice(0, 2)) + ')');
/* le compte suit l'eau comme l'analyse (zone unitaire, boîtes sans réseau indiqué comptées pour l'eau qui y passe) : elle ne quitte pas une boîte
   traversée par le tuyau M sans sens d'un autre branchement */
const unis = (r, long, m) => doc({o: [['s', 'wc', 0, 15], ['B', 'boite', 0, 12, {res: r}], ['R1', 'regard', 0, 9], ['R2', 'regard', 0, 6], RJ, ['s2', 'descente', 6, 15], ['Q', 'regard', 6, 12], ['B0', 'boite', 6, 6], ['J2', 'jonction', 6, 0, {}]].concat(long ? [['R3', 'regard', 0, 3]] : []),
  l: [['L', 'tr', '', '', ['s', 'B']], ['S', 'tr', '', '', ['B', 'R1']], ['S1', 'tr', '', '', ['R1', 'R2']], ['S2', 'tr', '', '', long ? ['R2', 'R3', 'J'] : ['R2', 'J']], ['L2', 'tr', '', '', long ? ['s2', 'Q', 'B0'] : ['s2', 'B0']], ['S3', 'tr', '', '', ['B0', 'J2']], ['C', 'col', 'UN', '', [[-9, 0], 'J', 'J2', [15, 0]]]]
    .concat(m === null ? [] : [['M', 'tr', '', '', [long ? 'Q' : 'B0', 'B'], m]])});
const cmp = (r, long) => [null, 0, 1].map(m => nB(unis(r, long, m))).join(' ; '), trois3 = x => [x, x, x].join(' ; ');
R.ok(cmp('UN', 0) === trois3('1 EU, 2 EP') && cmp('EU', 1) === trois3('1 EU, 1 EP') && cmp('EP', 1) === trois3('0 EU, 2 EP'), 'D6 compte des boîtes du constat, zone unitaire, deux branchements reliés par un tuyau sans sens : celui sans ce tuyau, et du tuyau orienté vers la boîte traversée (« UN » : ' + cmp('UN', 0) + ' ; « EU » : ' + cmp('EU', 1) + ' ; « EP » : ' + cmp('EP', 1) + ')');
/* de même dans une boucle : le WC a deux départs, l'un par une boîte sans réseau indiqué et la boîte B (« UN »), l'autre plus court */
const deuxDeparts = m => doc({o: [['s', 'wc', 0, 18], ['B0', 'boite', 0, 15], ['B', 'boite', 0, 12, {res: 'UN'}], ['R1', 'regard', 0, 9], ['R2', 'regard', 0, 6], ['R3', 'regard', 0, 3], RJ, ['Q', 'regard', 5, 18], ['Q2', 'regard', 5, 15], ['R', 'regard', 5, 12], ['s2', 'descente', 9, 12]],
  l: [['s', 'B0', 'B', 'R1', 'R2', 'R3', 'J'], ['s', 'Q', 'Q2', 'R', 'J'], ['s2', 'R']].concat(m === null ? [] : [['R', 'B']]).map((v, i) => ['T' + i, 'tr', '', '', v, i === 3 ? m : 0]).concat([COL('UN')])}), bcl = [null, 0, 1].map(m => nB(deuxDeparts(m))).join(' ; ');
R.ok(bcl === trois3('2 EU, 2 EP'), 'D6 compte des boîtes du constat, zone unitaire, WC à deux départs, un tuyau sans sens entre eux : celui sans ce tuyau, et du tuyau orienté vers la boîte traversée (' + bcl + ')');
const cree = d => V.reconcilier(d, null, []).creer.map(c => c.croquis.cle).join(' ') || 'rien';
R.ok(cree(F1('wc', 'EU', 0)) === 'eu-puits:s' && cree(F1('descente', 'EP', 0)) === 'ep-puits:s' && cree(F1('wc', 'EU', -1)) === 'rien', 'D7 croquis déjà au dossier, puits après la boîte : la reprise propose l\'anomalie neuve (WC ' + cree(F1('wc', 'EU', 0)) + ', descente ' + cree(F1('descente', 'EP', 0)) + ', sans suite ' + cree(F1('wc', 'EU', -1)) + ')');
R.fin();
