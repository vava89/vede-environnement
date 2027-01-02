// Lignes du constat déduites du croquis (sans navigateur ; croquis fictifs, 12 rue Fictive, Ville-Exemple) : nombre d'appareils par ligne.
// Règle du 6 novembre 2026 : le croquis compte ce que l'opérateur a dessiné, sans regrouper ni interpréter. Une salle de bain ou une cuisine
// se dessine d'un seul objet (son lavabo, son évier, son lave-vaisselle y sont compris) ; deux objets dessinés sont deux installations.
// Un lavabo se confond avec l'évier : il compte sur la ligne « Évier », jamais sur une ligne « Autres ».
// m265 (Q61 a du 23 déc. 2026) : boîte au réseau indiqué suivie d'un regard public au réseau contraire, sans collecteur : raccordement et
// conformité de la ligne, nombre de boîtes de la fiche. Sur 407b301 (avant m265) : 24/30 (les six cas de l'autre réseau ; le témoin passe).
// usage : node tests/vm/constat.js [-v] [--app=<dossier>]
'use strict';
const {charger, doc, copie, rapport} = require('./charger.js');
const {V} = charger(), R = rapport('constat');

/* appareils reliés chacun par un tuyau sans réseau à une boîte EU : [id, type, x, y, propriétés] */
const vers = objs => doc({o: objs.concat([['B', 'boite', 0, -6, {res: 'EU'}]]), l: objs.map(o => ['L' + o[0], 'tr', '', '', [o[0], 'B']])});
const lignes = d => { const an = V.analyser(copie(d), 'edl'); return V.constatDeduit(copie(d), an).rows; };
const nb = (rows, lib) => { const r = rows.find(x => x.label === lib); return r ? r.nb : 0; };
const SDB = 'Salle de bain (douche ou baignoire et lavabo)', CUI = 'Cuisine (évier, lave-vaisselle)', EV = 'Évier';
const cas = [
  {n: 'lavabo seul : une ligne « Évier », pas de salle de bain', d: vers([['la', 'lavabo', 0, 0]]), att: {[EV]: 1, [SDB]: 0}},
  {n: 'deux lavabos : comptés deux fois', d: vers([['l1', 'lavabo', 0, 0], ['l2', 'lavabo', 6, 0]]), att: {[EV]: 2, [SDB]: 0}},
  {n: 'un évier et un lavabo : deux sur la ligne « Évier »', d: vers([['ev', 'evier', 0, 0], ['la', 'lavabo', 8, 0]]), att: {[EV]: 2}},
  {n: 'douche et lavabo côte à côte : la douche fait la salle de bain, le lavabo compte comme un évier', d: vers([['do', 'douche', 0, 0], ['la', 'lavabo', 1, 0]]), att: {[EV]: 1, [SDB]: 1}},
  {n: 'objet « Salle de bain » seul : une salle de bain', d: vers([['sb', 'sdb', 0, 0]]), att: {[EV]: 0, [SDB]: 1}},
  {n: 'douche et baignoire à 2 m : deux objets dessinés, deux salles de bain', d: vers([['do', 'douche', 0, 0], ['ba', 'baignoire', 2, 0]]), att: {[SDB]: 2}},
  {n: 'douche et baignoire à 10 m : deux salles de bain', d: vers([['do', 'douche', 0, 0], ['ba', 'baignoire', 10, 0]]), att: {[SDB]: 2}},
  {n: 'deux douches au même endroit, rez-de-chaussée et étage : deux salles de bain', d: vers([['d1', 'douche', 0, 0, {niv: 'rdc'}], ['d2', 'douche', 0.5, 0, {niv: 'etage'}]]), att: {[SDB]: 2}},
  {n: 'objet « Cuisine » et lave-vaisselle à 1 m : deux objets dessinés, deux cuisines', d: vers([['cu', 'cuisine', 0, 0], ['lv', 'lavevaisselle', 1, 0]]), att: {[CUI]: 2, [EV]: 0}},
  {n: 'évier à côté d\'un lave-vaisselle : un évier et une cuisine, comme dessinés', d: vers([['ev', 'evier', 0, 0], ['lv', 'lavevaisselle', 1, 0]]), att: {[EV]: 1, [CUI]: 1}},
];
cas.forEach(k => {
  const rows = lignes(k.d), vu = {}; Object.keys(k.att).forEach(lib => { vu[lib] = nb(rows, lib); });
  const autres = rows.filter(r => !r.std && r.nb).map(r => r.label + ' ×' + r.nb);
  R.ok(Object.keys(k.att).every(lib => vu[lib] === k.att[lib]) && !autres.length, k.n + ' : ' + JSON.stringify(vu) + (autres.length ? ', lignes « Autres » : ' + autres.join(', ') : ''));
});

/* anomalie posée sur un objet du croquis (bibliothèque ou saisie libre, doc.anomManu) : elle va sur la ligne de cet objet, comme une anomalie
   déduite ; posée sur un lavabo, sur la ligne « Évier » (le mot « lavabo » de son texte ne la range plus en salle de bain ; échoue sur 26ad292).
   Posée sur un tronçon, aucune ligne : l'application décide d'après le texte, comme en v1.5.1. Dossier de la v1.6.2 : un enregistrement intact
   suit le dessin, une ligne choisie par le technicien reste la sienne */
const MANU = 'Lavabo : non siphonné', PRECO = 'Poser un siphon';
const manu = (objs, objId, ext) => { const d = vers(objs); d.anomManu = [{id: 'm1', objId, reseau: 'EU', obs: MANU, preco: PRECO, nc: true, st: 'retenue'}];
  return V.reconcilier(d, V.analyser(d, 'edl'), ext || [], {}); };
const cree = ops => { const c = ops.creer.find(x => x.croquis && x.croquis.cle === 'm1'); return c ? c.installation + '/' + c.croquis.auto.installation : 'absente'; };
const rec = inst => [{id: 'r1', reseau: 'EU', observation: MANU, preconisation: PRECO, localisation: '', installation: inst, nc: true, photos: [], categorie: 'autre',
  croquis: {cle: 'm1', objId: 'la', codes: [], auto: {obs: MANU, preco: PRECO, reseau: 'EU', nc: true, installation: ''}}}];
const maj = ops => { const m = ops.maj.find(x => x.id === 'r1'); return m ? (m.champs.installation === undefined ? '-' : m.champs.installation) + '/' + m.champs.croquis.auto.installation : 'aucune'; };
const LA = ['la', 'lavabo', 0, 0], DO = ['do', 'douche', 4, 0], WC = ['w', 'wc', 8, 0];
[
  {n: 'anomalie de la bibliothèque posée sur un lavabo seul : ligne « Évier »', vu: () => cree(manu([LA], 'la')), att: 'evier/evier'},
  {n: 'posée sur un lavabo à côté d\'une douche : ligne « Évier », pas la salle de bain', vu: () => cree(manu([LA, DO, WC], 'la')), att: 'evier/evier'},
  {n: 'posée sur un WC : ligne « WC »', vu: () => cree(manu([LA, DO, WC], 'w')), att: 'wc/wc'},
  {n: 'posée sur un tronçon : aucune ligne, l\'application décide d\'après le texte (témoin)', vu: () => cree(manu([LA, DO], 'Lla')), att: '/'},
  {n: 'dossier de la v1.6.2, enregistrement intact sans ligne : passe sur la ligne « Évier »', vu: () => maj(manu([LA, DO], 'la', rec(''))), att: 'evier/evier'},
  {n: 'dossier de la v1.6.2, ligne « Salle de bain » choisie par le technicien : gardée (témoin)', vu: () => maj(manu([LA, DO], 'la', rec('sdb'))), att: 'aucune'},
].forEach(k => { const vu = k.vu(); R.ok(vu === k.att, k.n + ' : ' + vu + (vu === k.att ? '' : ' (attendu ' + k.att + ')')); });

/* garde (m123) : chaque point « Drain » compte, relié ou non, sur la ligne « Drain ». Un drain de collecte y compte aussi, pour une
   installation, sauf s'il tient un point « Drain » sur un sommet : le point compte alors, seul (pas de double compte). Un drain
   d'infiltration et un tronçon n'y comptent pas. Échouent sur 841fd30 : les cas où un drain de collecte compte */
const DCO = {drain: 'collecte'}, INF = {drain: 'infiltration'}, DR = 'Drain';
[
  {n: 'deux points « Drain » reliés à une boîte EU', d: vers([['d1', 'drain', 0, 0], ['d2', 'drain', 6, 0]]), att: 2},
  {n: 'un point « Drain » non relié', d: doc({o: [['d1', 'drain', 0, 0]]}), att: 1},
  {n: 'un point « Drain » au bout d\'un tronçon EP, un autre au bout d\'un drain d\'infiltration', att: 2,
    d: doc({o: [['d1', 'drain', 0, 0], ['d2', 'drain', 0, 6]], l: [['T', 'tr', 'EP', '', ['d1', [10, 0]]], ['I', 'tr', '', '', ['d2', [10, 6]], 0, INF]]})},
  {n: 'un point « Drain » au 1er sommet d\'un drain de collecte : un seul', att: 1, d: doc({o: [['d1', 'drain', 0, 0]], l: [['T', 'tr', 'EP', '', ['d1', [10, 0]], 0, DCO]]})},
  {n: 'un point « Drain » au sommet du milieu d\'un drain de collecte : un seul', att: 1,
    d: doc({o: [['d1', 'drain', 5, 0]], l: [['T', 'tr', 'EP', '', [[0, 0], 'd1', [10, 0]], 0, DCO]]})},
  {n: 'un point « Drain » et un drain de collecte sans point : deux', att: 2, d: doc({o: [['d1', 'drain', 0, 8]], l: [['T', 'tr', 'EP', '', [[0, 0], [10, 0]], 0, DCO]]})},
  {n: 'deux drains de collecte et un drain d\'infiltration : deux', att: 2,
    d: doc({l: [['T1', 'tr', 'EP', '', [[0, 0], [10, 0]], 0, DCO], ['T2', 'tr', '', '', [[0, 4], [10, 4]], 0, DCO], ['I', 'tr', '', '', [[0, 8], [10, 8]], 0, INF]]})},
].forEach(k => {
  const rows = lignes(k.d), vu = nb(rows, DR), aut = rows.filter(r => !r.std && r.nb && r.label !== DR).map(r => r.label + ' ×' + r.nb);
  R.ok(vu === k.att && !aut.length, 'Drain : ' + k.n + ' : « Drain » ×' + vu + (vu === k.att ? '' : ' (attendu ×' + k.att + ')') + (aut.length ? ', autres lignes : ' + aut.join(', ') : ''));
});

/* m265 : l'appareil est sur sa ligne, au réseau où son eau va (celui du regard public qui suit la boîte), conforme ou non d'après lui ; la boîte
   compte toujours au réseau de sa fiche. Témoin : regard public sans réseau */
const suivi = (t, res, pub, p) => doc({o: [['a', t, 0, 12, p || {}], ['B', 'boite', 0, 6, {res}], ['V', 'regard_pub', 0, 0, pub === '/EP' ? {} : {res: pub}]],
  l: [['L1', 'tr', '', '', ['a', 'B']], ['L2', 'tr', '', '', ['B', 'V']]].concat(pub === '/EP' ? [['L3', 'tr', 'EP', '', ['V', [0, -4]], 1]] : [])}), AV = {cote: 'avant', visitable: 'oui'};
[
  {n: 'WC, boîte « EU », regard public « EP »', d: suivi('wc', 'EU', 'EP'), att: 'WC ×1 Réseau EP départemental, non ; boîtes EU 1, EP 0'},
  {n: 'WC, boîte « EU », regard public d\'où part un tuyau « EP » laissé libre', d: suivi('wc', 'EU', '/EP'), att: 'WC ×1 Réseau EP départemental (présumé), non ; boîtes EU 1, EP 0'},
  {n: 'descente, boîte « EP », regard public « EU »', d: suivi('descente', 'EP', 'EU', AV), att: 'Gouttière(s) avant ×1 Réseau EU départemental, non ; boîtes EU 0, EP 1'},
  {n: 'descente, boîte « EU », regard public « EP » : la ligne est conforme, la boîte seule est en défaut', d: suivi('descente', 'EU', 'EP', AV), att: 'Gouttière(s) avant ×1 Réseau EP départemental, oui ; boîtes EU 1, EP 0'},
  {n: 'WC, boîte « EU », regard public sans réseau (témoin)', d: suivi('wc', 'EU', ''), att: 'WC ×1 Réseau EU départemental, oui ; boîtes EU 1, EP 0'},
  {n: 'WC, boîte au réseau à indiquer, boîte « EU », regard public « EP » : deux boîtes EU', d: doc({o: [['a', 'wc', 0, 12], ['B0', 'boite', 0, 9], ['B', 'boite', 0, 6, {res: 'EU'}], ['V', 'regard_pub', 0, 0, {res: 'EP'}]],
    l: [['L0', 'tr', '', '', ['a', 'B0']], ['L1', 'tr', '', '', ['B0', 'B']], ['L2', 'tr', '', '', ['B', 'V']]]}), att: 'WC ×1 Réseau EP départemental, non ; boîtes EU 2, EP 0'},
  {n: 'descente, puisard dont le trop-plein va à une boîte « EP », tuyau « EU » laissé libre après le regard public', d: doc({o: [['a', 'descente', 0, 12, AV], ['I', 'puisard', 0, 9], ['B', 'boite', 0, 6, {res: 'EP'}], ['V', 'regard_pub', 0, 0]],
    l: [['L0', 'tr', '', '', ['a', 'I']], ['L1', 'tr', '', '', ['I', 'B']], ['L2', 'tr', '', '', ['B', 'V']], ['L3', 'tr', 'EU', '', ['V', [0, -4]], 1]]}), att: 'Gouttière(s) avant ×1 Puisard (infiltration à la parcelle) et Réseau EU départemental (présumé), non ; boîtes EU 0, EP 1'},
].forEach(k => {
  const an = V.analyser(copie(k.d), 'edl'), B = V.boitesConstat(copie(k.d), an);
  const vu = V.constatDeduit(copie(k.d), an).rows.filter(r => r.nb).map(r => r.label + ' ×' + r.nb + ' ' + r.libs.join(' et ') + ', ' + r.conforme).join(' + ') + ' ; boîtes EU ' + B.EU.n + ', EP ' + B.EP.n;
  R.ok(vu === k.att, 'm265 ' + k.n + ' : ' + vu + (vu === k.att ? '' : ' (attendu ' + k.att + ')'));
});
R.fin();
