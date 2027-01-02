// Sens de l'eau des pièces (flèches du plan, du PDF et du DXF) : croquis fictifs (12 rue Fictive, Ville-Exemple).
// Une flèche suit l'eau d'une source sur les pièces que ses chemins vers toutes ses cibles empruntent ; ailleurs, le sens indiqué sur le tuyau
// ou la distance aux exutoires, sinon aucune flèche. Une flèche à l'envers est fausse ; une flèche absente est permise là où l'eau peut aller
// ailleurs (bout libre qui peut être une arrivée). Les flèches ne dépendent pas de l'ordre du dessin.
// m211 (conception-mineurs.md, D1 à D3, T1 à T4) : sur le chemin du trop-plein d'un puisard ou d'une infiltration au sol, la flèche va de
// l'ouvrage vers ce qu'il atteint (regard public du collecteur, boîte reliée au collecteur), quel que soit le sens du tracé ; témoins : sens
// indiqué sur le trop-plein, boîte sans collecteur au bout du trop-plein (deux exutoires dessinés : aucune flèche, comme avant) ; plan DXF :
// la flèche du trop-plein dans le même sens qu'à l'écran. Reprise : là où l'eau ordinaire d'une autre source passe à l'inverse du
// trop-plein (appareil qui a plusieurs cibles, eau au-delà d'un drain d'infiltration, source « multiple »), aucune flèche.
// m232 (conception-mineurs.md, D1 à D4, T1 à T6) : réseau d'un tuyau sans réseau indiqué, qui passe par un ouvrage (resLigne et texte de
// l'étiquette ; la tête de la fiche et l'anomalie ajoutée à la main lisent le même) : celui de la plupart de ses pièces et, à égalité, celui
// dont les pièces sont les plus longues en tout (1 mm près : EU, UN, EP, MIX), dans les deux sens du tracé : EU 3 m et EP 1 m, l'inverse,
// longueurs égales (les six paires de réseaux), tuyau « À supprimer » à l'avant-projet, témoins, croquis aléatoires. Reprise (T6) : à
// égalité, une partie au réseau non déterminé (INC) ne l'emporte jamais, même la plus longue. Le tuyau coupé : coupe-rendu.js, cas (i) ;
// pendant le glissé d'un sommet inséré : tests/navigateur/souris.js, section i.
// m265 (conception-mineurs.md, D4 et D5) : sans collecteur, la flèche va d'une boîte au réseau indiqué vers l'aval, jamais vers elle : vers le
// regard public qui la suit (quels que soient son réseau et le sens du tracé, au besoin par un regard), puis ceux qui le suivent ; vers la
// seule extrémité laissée libre, quand le tuyau y est tracé ou orienté. À l'écran, au plan PDF et au DXF. Témoins : sens choisi par
// l'opérateur, collecteur dessiné, deux extrémités libres, boîte qui ne reçoit rien, regard où arrive un autre appareil, drain de collecte,
// arrivée d'origine inconnue tracée de la maison à la boîte, au besoin par un regard : comme avant. Sur 407b301 (avant m265) : 108/133.
// usage : node tests/vm/sens.js [-v] [--app=<dossier>]
'use strict';
const {charger, doc, copie, reordonne, rapport, rendus} = require('./charger.js');
const {gen} = require('./generateur.js');
const ch = charger({pdf: true}), {V} = ch, RD = rendus(ch), R = rapport('sens');
const fleches = (d, mode) => { const an = V.analyser(copie(d), mode || 'edl'), o = {}; an.pieces.forEach(p => { o[p.id] = an.sensPiece[p.id] || 0; }); return o; };
const ecrit = o => Object.keys(o).sort().map(k => k + (o[k] > 0 ? '+' : o[k] < 0 ? '-' : '0')).join(' ');
/* m265 : source (WC, ou x.s) > boîte B1 (« EU », ou x.res) > suite, en colonne tous les 4 m ; null : extrémité libre. Tuyaux T1, T2… ; x.inv : tuyau tracé
   à l'envers ; x.sens : sens indiqués ; x.drain : tuyau qui est un drain de collecte ; x.o, x.l : objets et tuyaux en plus */
function colonne(suite, x){
  x = x || {}; const o = [['W', x.s || 'wc', 0, 16], ['B1', 'boite', 0, 12, {res: x.res || 'EU'}]], l = [], N = ['W', 'B1'];
  suite.forEach((q, i) => { const y = 8 - 4 * i; if (q){ o.push([q[0], q[1], 0, y, q[2] || {}]); N.push(q[0]); } else N.push([0, y]); });
  N.slice(1).forEach((n, i) => { const id = 'T' + (i + 1), v = [N[i], n]; l.push([id, 'tr', '', '', x.inv === id ? v.reverse() : v, (x.sens || {})[id] || 0, x.drain === id ? {drain: 'collecte'} : {}]); });
  return doc({o: o.concat(x.o || []), l: l.concat(x.l || [])});
}
/* m265, reprise : X, arrivée d'origine inconnue, tracée de la maison (extrémité libre, en haut) à la boîte B1 (réseau res), au besoin par un regard R1 ; les
   appareils connus S, de côté */
const arrivee = (S, res, r1) => doc({
  o: S.map((t, i) => ['W' + i, t, i ? -6 : 6, 13]).concat([['B1', 'boite', 0, 12, {res: res || 'EU'}]], r1 ? [['R1', 'regard', 0, 16]] : []),
  l: S.map((t, i) => ['T' + i, 'tr', '', '', ['W' + i, 'B1']]).concat([['X', 'tr', '', '', [[0, 20], r1 ? 'R1' : 'B1']]], r1 ? [['Y', 'tr', '', '', ['R1', 'B1']]] : [])});
/* att : pièce > sens de l'eau (1 dans le sens du tracé, -1 à l'inverse) ; '1?' ou '-1?' : ce sens ou aucune flèche */
const bon = (s, a) => typeof a === 'string' ? s === 0 || s === +a.slice(0, -1) : s === a;
const cas = [
  {n: 'réseau présumé, arrivée non identifiée laissée libre sur le regard : aucune flèche vers la maison',
    d: doc({o: [['wc', 'wc', 0, 10], ['R1', 'regard', 0, 6]],
      l: [['L1', 'tr', 'EU', '', ['wc', 'R1']], ['Arr', 'tr', 'EU', '', [[-5, 6], 'R1']], ['S', 'tr', 'EU', '', ['R1', [0, 0]]]]}),
    att: {'L1:0': 1, 'Arr:0': '1?', 'S:0': '1?'}},
  {n: 'réseau présumé, fosse dont l\'entrée vient de la maison : aucune flèche vers la maison',
    d: doc({o: [['wc', 'wc', 0, 12], ['R1', 'regard', 0, 8], ['F', 'fosse', -3, 5], ['R3', 'regard', 0, 2]],
      l: [['L1', 'tr', 'EU', '', ['wc', 'R1']], ['Lr', 'tr', 'EU', '', ['R1', 'R3']], ['Lf2', 'tr', 'EU', '', ['F', 'R3']], ['Lin', 'tr', 'EU', '', [[-6, 8], 'F']], ['S', 'tr', 'EU', '', ['R3', [0, -2]]]]}),
    att: {'L1:0': 1, 'Lr:0': 1, 'Lf2:0': '1?', 'Lin:0': '1?', 'S:0': '1?'}},
  {n: 'réseau présumé, une seule sortie laissée libre : flèches vers la sortie',
    d: doc({o: [['wc', 'wc', 0, 10], ['R1', 'regard', 0, 6]], l: [['L1', 'tr', 'EU', '', ['wc', 'R1']], ['S', 'tr', 'EU', '', ['R1', [0, 0]]]]}),
    att: {'L1:0': 1, 'S:0': 1}},
  {n: 'siphon de garage raccordé après la boîte EU : le branchement s\'écoule vers le collecteur',
    d: doc({o: [['wc', 'wc', 0, 12], ['B', 'boite', 0, 6, {res: 'EU'}], ['jX', 'jonction', 0, 3], ['j', 'jonction', 0, 0], ['sg', 'siphon_garage', 4, 3]],
      l: [['L1', 'tr', '', '', ['wc', 'B']], ['Br', 'tr', '', '', ['B', 'jX', 'j']], ['Ls', 'tr', '', '', ['sg', 'jX']], ['C', 'col', 'EU', '', [[-10, 0], 'j', [10, 0]]]]}),
    att: {'L1:0': 1, 'Br:0': 1, 'Br:1': 1, 'Ls:0': 1}},
  {n: 'même croquis, boîte sans réseau indiqué',
    d: doc({o: [['wc', 'wc', 0, 12], ['B', 'boite', 0, 6, {res: ''}], ['jX', 'jonction', 0, 3], ['j', 'jonction', 0, 0], ['sg', 'siphon_garage', 4, 3]],
      l: [['L1', 'tr', '', '', ['wc', 'B']], ['Br', 'tr', '', '', ['B', 'jX', 'j']], ['Ls', 'tr', '', '', ['sg', 'jX']], ['C', 'col', 'EU', '', [[-10, 0], 'j', [10, 0]]]]}),
    att: {'L1:0': 1, 'Br:0': 1, 'Br:1': 1, 'Ls:0': 1}},
  {n: 'deux boîtes EU sur un même branchement',
    d: doc({o: [['wc', 'wc', -4, 12], ['ev', 'evier', 4, 12], ['B1', 'boite', -4, 6, {res: 'EU'}], ['B2', 'boite', 4, 6, {res: 'EU'}], ['jX', 'jonction', 0, 3], ['j', 'jonction', 0, 0]],
      l: [['L1', 'tr', '', '', ['wc', 'B1']], ['L2', 'tr', '', '', ['ev', 'B2']], ['A1', 'tr', '', '', ['B1', 'jX']], ['A2', 'tr', '', '', ['B2', 'jX']], ['Br', 'tr', '', '', ['jX', 'j']], ['C', 'col', 'EU', '', [[-10, 0], 'j', [10, 0]]]]}),
    att: {'L1:0': 1, 'L2:0': 1, 'A1:0': 1, 'A2:0': 1, 'Br:0': 1}},
  {n: 'tuyau tracé de la boîte vers le WC : la flèche suit l\'eau, à l\'inverse du tracé',
    d: doc({o: [['wc', 'wc', 0, 6], ['B', 'boite', 0, 0, {res: 'EU'}]], l: [['L1', 'tr', '', '', ['B', 'wc']]]}),
    att: {'L1:0': -1}},
  /* m211 (T1, T2) : trop-plein d'un exutoire dessiné vers le réseau : de l'ouvrage vers le réseau, quel que soit le sens du tracé */
  {n: 'm211 T1 : trop-plein d\'un puisard vers le regard public du collecteur EU : flèche du puisard vers le regard', tp: 1,
    d: doc({o: [['s', 'descente', 0, 8], ['P', 'puisard', 0, 0], ['Rp', 'regard_pub', 8, 0, {res: 'EU'}]],
      l: [['L', 'tr', '', '', ['s', 'P']], ['Q', 'tr', '', '', ['P', 'Rp']], ['C', 'col', 'EU', '', [[8, -10], 'Rp', [8, 10]]]]}),
    att: {'L:0': 1, 'Q:0': 1}},
  {n: 'm211 T1 : même trop-plein tracé du regard au puisard : flèche du puisard vers le regard', tp: 1,
    d: doc({o: [['s', 'descente', 0, 8], ['P', 'puisard', 0, 0], ['Rp', 'regard_pub', 8, 0, {res: 'EU'}]],
      l: [['L', 'tr', '', '', ['s', 'P']], ['Q', 'tr', '', '', ['Rp', 'P']], ['C', 'col', 'EU', '', [[8, -10], 'Rp', [8, 10]]]]}),
    att: {'L:0': 1, 'Q:0': -1}},
  {n: 'm211 T2 : trop-plein d\'une infiltration au sol vers le regard public du collecteur EU',
    d: doc({o: [['s', 'descente', 0, 8], ['P', 'infiltration', 0, 0], ['Rp', 'regard_pub', 8, 0, {res: 'EU'}]],
      l: [['L', 'tr', '', '', ['s', 'P']], ['Q', 'tr', '', '', ['P', 'Rp']], ['C', 'col', 'EU', '', [[8, -10], 'Rp', [8, 10]]]]}),
    att: {'L:0': 1, 'Q:0': 1}},
  {n: 'm211 T2 : trop-plein d\'un puisard vers une boîte EP reliée au collecteur, tracé de la boîte au puisard',
    d: doc({o: [['s', 'descente', 0, 8], ['P', 'puisard', 0, 0], ['B', 'boite', 8, 0, {res: 'EP'}]],
      l: [['L', 'tr', '', '', ['s', 'P']], ['Q', 'tr', '', '', ['B', 'P']], ['C', 'col', 'EP', '', [[8, -10], 'B', [8, 10]]]]}),
    att: {'L:0': 1, 'Q:0': -1}},
  {n: 'm211 T2 : trop-plein en deux tuyaux par un regard vers une boîte EP reliée au collecteur : aucune pièce vers le puisard',
    d: doc({o: [['s', 'descente', 0, 8], ['P', 'puisard', 0, 0], ['R', 'regard', 4, 0], ['B', 'boite', 8, 0, {res: 'EP'}]],
      l: [['L', 'tr', '', '', ['s', 'P']], ['Q', 'tr', '', '', ['P', 'R']], ['Q2', 'tr', '', '', ['R', 'B']], ['C', 'col', 'EP', '', [[8, -10], 'B', [8, 10]]]]}),
    att: {'L:0': 1, 'Q:0': '1?', 'Q2:0': '1?'}},
  /* m211 (T3) : témoins */
  {n: 'm211 T3 (témoin) : sens indiqué sur le trop-plein, vers le puisard : le sien',
    d: doc({o: [['s', 'descente', 0, 8], ['P', 'puisard', 0, 0], ['Rp', 'regard_pub', 8, 0, {res: 'EU'}]],
      l: [['L', 'tr', '', '', ['s', 'P']], ['Q', 'tr', '', '', ['P', 'Rp'], -1], ['C', 'col', 'EU', '', [[8, -10], 'Rp', [8, 10]]]]}),
    att: {'L:0': 1, 'Q:0': -1}},
  {n: 'm211 T3 (témoin) : trop-plein d\'un puisard vers une boîte EP sans collecteur (deux exutoires dessinés) : aucune flèche, comme avant',
    d: doc({o: [['s', 'descente', 0, 8], ['P', 'puisard', 0, 0], ['B', 'boite', 8, 0, {res: 'EP'}]],
      l: [['L', 'tr', '', '', ['s', 'P']], ['Q', 'tr', '', '', ['P', 'B']]]}),
    att: {'L:0': 1, 'Q:0': 0}},
  /* m211, reprise (relecture : défauts 1 et 3) : sur le chemin du trop-plein, l'eau ordinaire d'une autre source qui y passe en sens
     contraire (appareil qui a plusieurs cibles, eau au-delà d'un drain d'infiltration, source « multiple ») : le sens n'est pas sûr,
     aucune flèche (D1) ; dans le même sens, la flèche du trop-plein */
  {n: 'm211 reprise : grille qui a deux cibles sur le chemin du trop-plein orienté d\'une infiltration au sol : aucune flèche contre son eau',
    d: doc({o: [['s', 'descente', 0, 8], ['x0', 'infiltration', 0, 0], ['N0', 'regard', 8, 0], ['B', 'boite', 8, -6, {res: 'EP'}], ['G', 'grille', 16, 0],
      ['j', 'jonction', 24, 0]], l: [['L', 'tr', '', '', ['s', 'x0']], ['Q', 'tr', '', '', ['x0', 'N0'], 1], ['L21', 'tr', '', '', ['N0', 'B']],
      ['L12', 'tr', '', '', ['G', 'N0']], ['L13', 'tr', '', '', ['G', 'j']], ['C', 'col', 'EP', '', [[24, -10], 'j', [24, 10]]]]}),
    att: {'L:0': 1, 'Q:0': 1, 'L21:0': 1, 'L12:0': 0, 'L13:0': 1}},
  {n: 'm211 reprise : même croquis avec un WC, une boîte et un collecteur EU : aucune flèche n\'entre dans le WC',
    d: doc({o: [['s', 'descente', 0, 8], ['x0', 'infiltration', 0, 0], ['N0', 'regard', 8, 0], ['B', 'boite', 8, -6, {res: 'EU'}], ['W', 'wc', 16, 0],
      ['j', 'jonction', 24, 0]], l: [['L', 'tr', '', '', ['s', 'x0']], ['Q', 'tr', '', '', ['x0', 'N0'], 1], ['L21', 'tr', '', '', ['N0', 'B']],
      ['L12', 'tr', '', '', ['W', 'N0']], ['L13', 'tr', '', '', ['W', 'j']], ['C', 'col', 'EU', '', [[24, -10], 'j', [24, 10]]]]}),
    att: {'L21:0': 1, 'L12:0': 0, 'L13:0': 1}},
  {n: 'm211 reprise : eau d\'une descente au-delà d\'un drain d\'infiltration, vers le puisard, contre son trop-plein : aucune flèche',
    d: doc({o: [['s1', 'descente', 0, 8], ['P', 'puisard', 0, 0], ['N1', 'regard', 8, 0], ['N3', 'regard', 16, 0], ['s2', 'descente', 16, 8]],
      l: [['L1', 'tr', '', '', ['s1', 'P']], ['L2', 'tr', '', '', ['N1', 'P']], ['D', 'tr', '', '', ['N1', 'N3'], 0, {drain: 'infiltration'}],
        ['L3', 'tr', '', '', ['s2', 'N3']]]}),
    att: {'L1:0': 1, 'L2:0': 0, 'L3:0': 1}},
  {n: 'm211 reprise : descente « multiple » (collecteur EP, drain d\'infiltration) contre le trop-plein d\'un puisard qui gagne le même drain',
    d: doc({o: [['s1', 'descente', 0, 8], ['P', 'puisard', 0, 0], ['R1', 'regard', 6, 0], ['R2', 'regard', 14, 0], ['R0', 'regard', 20, 0],
      ['Rp', 'regard_pub', 26, 0, {res: 'EP'}], ['s2', 'descente', 20, 8]],
      l: [['L1', 'tr', '', '', ['s1', 'P']], ['Q', 'tr', '', '', ['P', 'R1']], ['D', 'tr', '', '', ['R1', 'R2'], 0, {drain: 'infiltration'}],
        ['Q3', 'tr', '', '', ['R2', 'R0']], ['L2', 'tr', '', '', ['s2', 'R0']], ['Q2', 'tr', '', '', ['R0', 'Rp']], ['C', 'col', 'EP', '', [[26, -10], 'Rp', [26, 10]]]]}),
    att: {'L1:0': 1, 'Q:0': '1?', 'Q3:0': 0, 'L2:0': 1, 'Q2:0': 1}},
  {n: 'm211 reprise (témoin) : même croquis sans la descente du puisard : flèche de Q3 vers le drain, comme avant',
    d: doc({o: [['P', 'puisard', 0, 0], ['R1', 'regard', 6, 0], ['R2', 'regard', 14, 0], ['R0', 'regard', 20, 0], ['Rp', 'regard_pub', 26, 0, {res: 'EP'}],
      ['s2', 'descente', 20, 8]],
      l: [['Q', 'tr', '', '', ['P', 'R1']], ['D', 'tr', '', '', ['R1', 'R2'], 0, {drain: 'infiltration'}], ['Q3', 'tr', '', '', ['R2', 'R0']],
        ['L2', 'tr', '', '', ['s2', 'R0']], ['Q2', 'tr', '', '', ['R0', 'Rp']], ['C', 'col', 'EP', '', [[26, -10], 'Rp', [26, 10]]]]}),
    att: {'Q3:0': -1, 'L2:0': 1, 'Q2:0': 1}},
  /* m265 : une colonne, l'eau de haut en bas (WC W, boîte B1 « EU », puis ce qui suit) ; bas : flèches verticales attendues au plan PDF et au
     DXF, toutes vers le bas */
  {n: 'm265 D4 : boîte, regard public : de la boîte au regard public', bas: 2, d: colonne([['V', 'regard_pub']]), att: {'T1:0': 1, 'T2:0': 1}},
  {n: 'm265 D4 : même tuyau tracé du regard public à la boîte', bas: 2, d: colonne([['V', 'regard_pub']], {inv: 'T2'}), att: {'T1:0': 1, 'T2:0': -1}},
  {n: 'm265 D4 : regard public « EP » (boîte en défaut)', bas: 2, d: colonne([['V', 'regard_pub', {res: 'EP'}]]), att: {'T1:0': 1, 'T2:0': 1}},
  {n: 'm265 D4 : un regard avant le regard public', bas: 3, d: colonne([['R1', 'regard'], ['V', 'regard_pub']]), att: {'T1:0': 1, 'T2:0': 1, 'T3:0': 1}},
  {n: 'm265 D4 : deux regards publics qui se suivent', bas: 3, d: colonne([['V', 'regard_pub'], ['V2', 'regard_pub']]), att: {'T1:0': 1, 'T2:0': 1, 'T3:0': 1}},
  {n: 'm265 D4 : un autre WC posé sur le regard public', bas: 2, d: colonne([['V', 'regard_pub']], {o: [['W2', 'wc', 6, 8]], l: [['X', 'tr', '', '', ['W2', 'V']]]}), att: {'T1:0': 1, 'T2:0': 1, 'X:0': 1}},
  {n: 'm265 D4 : boîte que l\'eau traverse vers un puisard (m251), et un regard public', bas: 2, d: colonne([['V', 'regard_pub', {res: 'EP'}]], {o: [['I', 'puisard', 6, 12]], l: [['X', 'tr', '', '', ['B1', 'I']]]}),
    att: {'T1:0': 1, 'T2:0': 1, 'X:0': 1}},
  {n: 'm265 D4 (témoin) : sens choisi par l\'opérateur, du regard public vers la boîte : le sien', d: colonne([['V', 'regard_pub']], {sens: {T2: -1}}), att: {'T1:0': 1, 'T2:0': -1}},
  {n: 'm265 D4 (témoin) : collecteur dessiné derrière le regard public', bas: 3, d: colonne([['V', 'regard_pub'], ['j', 'jonction']], {l: [['C', 'col', 'EU', '', [[-10, 4], 'j', [10, 4]]]]}), att: {'T1:0': 1, 'T2:0': 1, 'T3:0': 1}},
  {n: 'm265 D5 : tuyau laissé libre après la boîte : vers son extrémité', bas: 2, d: colonne([null]), att: {'T1:0': 1, 'T2:0': 1}},
  {n: 'm265 D5 : boîte, regard, tuyau laissé libre', bas: 3, d: colonne([['R1', 'regard'], null]), att: {'T1:0': 1, 'T2:0': 1, 'T3:0': 1}},
  {n: 'm265 D5 : boîte, regard public, tuyau laissé libre : aucune flèche ne fait face à une autre', bas: 3, d: colonne([['V', 'regard_pub'], null]), att: {'T1:0': 1, 'T2:0': 1, 'T3:0': 1}},
  {n: 'm265 D5 (témoin) : deux extrémités libres : comme avant', d: colonne([null], {l: [['X', 'tr', '', '', ['B1', [6, 12]]]]}), att: {'T1:0': 1, 'T2:0': -1, 'X:0': -1}},
  {n: 'm265 D5 (témoin) : boîte qui ne reçoit rien : comme avant', d: doc({o: [['B1', 'boite', 0, 12, {res: 'EU'}]], l: [['T2', 'tr', '', '', ['B1', [0, 8]]]]}), att: {'T2:0': -1}},
  {n: 'm265 D5 (témoin) : un autre WC arrive au regard : comme avant', d: colonne([['R1', 'regard'], null], {o: [['W2', 'wc', 6, 8]], l: [['X', 'tr', '', '', ['W2', 'R1']]]}), att: {'T1:0': 1, 'T2:0': -1, 'T3:0': -1, 'X:0': 1}},
  {n: 'm265 D5 (témoin) : un drain de collecte arrive à la boîte, rien n\'en part : sa flèche reste vers elle', d: colonne([null], {res: 'EP', s: 'descente', drain: 'T2'}), att: {'T1:0': 1, 'T2:0': -1}},
  {n: 'm265 D5 : même drain à côté d\'un tuyau laissé libre : l\'eau va vers ce tuyau', bas: 2, d: colonne([null], {res: 'EP', s: 'descente', l: [['X', 'tr', '', '', ['B1', [6, 12]], 0, {drain: 'collecte'}]]}), att: {'T1:0': 1, 'T2:0': 1, 'X:0': -1}},
  /* m265, reprise (relecture) : l'extrémité libre n'est une sortie que si le tracé va de la boîte vers elle */
  {n: 'm265 D5 (reprise) : arrivée inconnue tracée de la maison à la boîte : sa flèche reste vers la boîte', bas: 1, d: arrivee(['wc']), att: {'T0:0': 1, 'X:0': 1}},
  {n: 'm265 D5 (reprise) : même arrivée par un regard', bas: 2, d: arrivee(['wc'], '', true), att: {'T0:0': 1, 'X:0': 1, 'Y:0': 1}},
  {n: 'm265 D5 (reprise) : même arrivée à côté de deux appareils connus', bas: 1, d: arrivee(['wc', 'lavabo']), att: {'T0:0': 1, 'T1:0': 1, 'X:0': 1}},
  {n: 'm265 D5 (reprise) : même arrivée à une boîte « EP »', bas: 1, d: arrivee(['descente'], 'EP'), att: {'T0:0': 1, 'X:0': 1}},
  {n: 'm265 D5 (reprise) : tuyau tracé du regard à la boîte, puis du regard à l\'extrémité libre : rien ne dit le sens, comme avant', d: colonne([['R1', 'regard'], null], {inv: 'T2'}), att: {'T1:0': 1, 'T2:0': 1, 'T3:0': -1}},
  {n: 'm265 D5 (reprise) : le même, le dernier tuyau orienté par l\'opérateur vers l\'extrémité : l\'eau y va', bas: 3, d: colonne([['R1', 'regard'], null], {inv: 'T2', sens: {T3: 1}}), att: {'T1:0': 1, 'T2:0': -1, 'T3:0': 1}},
  {n: 'm265 D5 (reprise) : boîte, regard public où finit une arrivée tracée vers lui : vers le regard public des deux côtés', d: colonne([['V', 'regard_pub'], null], {inv: 'T3'}), att: {'T1:0': 1, 'T2:0': 1, 'T3:0': 1}},
];
cas.forEach(k => {
  const f = fleches(k.d), faux = Object.keys(k.att).filter(id => !bon(f[id] || 0, k.att[id]));
  R.ok(!faux.length, k.n + ' : ' + ecrit(f) + (faux.length ? ' (attendu ' + faux.map(id => id + ' ' + k.att[id]).join(', ') + ')' : ''));
  const ordres = [1, 2, 3].filter(o => ecrit(fleches(reordonne(k.d, o))) !== ecrit(f));
  R.ok(!ordres.length, k.n + ' : mêmes flèches dans quatre ordres du dessin' + (ordres.length ? ' (diffèrent : ordre ' + ordres.join(', ') + ')' : ''));
});
/* m211 (T4) : plan DXF, par les données : la flèche du trop-plein Q (triangle SOLID du calque VEDE-ECOULEMENT : pointe en 10/20, base en
   11/21 et 12/22 ; la seule flèche horizontale du croquis) va dans le même sens qu'à l'écran (an.sensPiece), du puisard vers le regard
   public (x croissants), dans les deux sens du tracé */
const sensMot = x => x > 0 ? 'vers le regard' : x < 0 ? 'vers le puisard' : 'sans flèche';
cas.filter(k => k.tp).forEach(k => {
  const an = V.analyser(copie(k.d), 'edl'), q = k.d.el.find(e => e.id === 'Q'), ecran = Math.sign((an.sensPiece['Q:0'] || 0) * (q.v[1].x - q.v[0].x));
  const fl = RD.dxf(k.d).ents.filter(e => e.type === 'SOLID' && e.cal === 'VEDE-ECOULEMENT')
    .map(e => ({dx: e.a.x - (e.b.x + +e.c['12']) / 2, dy: e.a.y - (e.b.y + +e.c['22']) / 2})).filter(u => Math.abs(u.dx) > Math.abs(u.dy));
  const dxf = fl.length === 1 ? Math.sign(fl[0].dx) : 0;
  R.ok(fl.length === 1 && dxf === 1 && ecran === 1, k.n + ' : plan DXF ' + (fl.length > 1 ? fl.length + ' flèches horizontales' : sensMot(dxf)) + ', écran ' + sensMot(ecran));
});
/* m265 : au plan PDF et au DXF, les flèches de la colonne (abscisse de la boîte B1) vont toutes vers le bas */
cas.filter(k => k.bas).forEach(k => {
  const rel = V.releveurPdf(ch.ctx.jspdf.jsPDF, {strict: true}); V.pdfPlan(copie(k.d), null, {mode: 'edl', cible: rel, marque: rel.marque});
  const X = rel.marques.find(m => m.k === 'symb' && m.id === 'B1').A.x, pdf = rel.pages[0].ordres.filter(o => o.m === 'triangle' && Math.abs(o.a[0] - X) < .5).map(o => o.a[1] - (o.a[3] + o.a[5]) / 2);
  const dxf = RD.dxf(k.d).ents.filter(e => e.type === 'SOLID' && e.cal === 'VEDE-ECOULEMENT').map(e => ({dx: e.a.x - (e.b.x + +e.c['12']) / 2, dy: (e.b.y + +e.c['22']) / 2 - e.a.y})).filter(u => Math.abs(u.dy) > Math.abs(u.dx)).map(u => u.dy);
  const mot = t => t.map(u => u > 0 ? 'bas' : 'haut').join(' ') || 'aucune';
  R.ok([pdf, dxf].every(t => t.length === k.bas && t.every(u => u > 0)), k.n + ' : plan PDF ' + mot(pdf) + ' ; DXF ' + mot(dxf));
});
/* m232 : réseau d'un tuyau de plusieurs pièces à égalité (D1), dans les deux sens du tracé */
/* le même croquis, tuyau id tracé dans l'autre sens (le sens indiqué de l'eau suit) */
const envers = (d, id) => { const o = copie(d), l = o.el.find(e => e.id === id); l.v.reverse(); l.p.sens = -l.p.sens; return o; };
/* tuyau id : réseaux de ses pièces dans l'analyse du mode m, puis le sien et son étiquette */
const lit = (d, id, m) => {
  const an = V.analyser(copie(d), m || 'edl'), l = d.el.find(e => e.id === id);
  return {pcs: an.pieces.filter(p => p.l.id === id).map(p => an.resPiece[p.id].res), res: V.resLigne(l, an), txt: V.texteEtiquette(l, an)};
};
/* tuyau L, du WC (0, 0) aux points pts : [x, y] un coude ou le bout libre, [x, y, 'EU'] une boîte de ce réseau, [x, y, 'regard'] un regard,
   [x, y, 'regard_pub'] un regard public sans réseau ; s : 1, eau dans le sens du tracé (chaque pièce prend le réseau de la boîte où elle
   mène) ; 0, sans sens (une pièce entre deux boîtes de réseaux différents mène aux deux : MIX) */
const tuyau = (pts, s) => doc({o: [['W', 'wc', 0, 0]].concat(pts.map((q, i) => /^regard/.test(q[2]) ? ['N' + i, q[2], q[0], q[1]] : ['N' + i, 'boite', q[0], q[1], {res: q[2]}])
  .filter((o, i) => pts[i][2])), l: [['L', 'tr', '', '', ['W'].concat(pts.map((q, i) => q[2] ? 'N' + i : q)), s, {diam: '100'}]]});
const LIB = {EU: 'EU Ø100', EP: 'EP Ø100', UN: 'unitaire Ø100', MIX: 'Ø100', INC: 'Ø100'}, eg = (a, b, s) => tuyau([[2, 0, a], [4, 0, b]], s);
/* regard relié à une boîte EU et à une boîte EP, puis bout libre 6 m plus loin : MIX, puis INC */
const mixInc = doc({o: [['W', 'wc', 0, 0], ['R', 'regard', 2, 0], ['B', 'boite', 2, 3, {res: 'EU'}], ['B2', 'boite', 2, -3, {res: 'EP'}]],
  l: [['L', 'tr', '', '', ['W', 'R', [8, 0]], 1, {diam: '100'}], ['A', 'tr', '', '', ['R', 'B']], ['C', 'tr', '', '', ['R', 'B2']]]});
[
  ['T1 : EU sur 3 m, EP sur 1 m', tuyau([[3, 0, 'EU'], [4, 0, 'EP']], 1), 'EU/EP', 'EU'],
  ['T2 : EU sur 1 m, EP sur 3 m', tuyau([[1, 0, 'EU'], [4, 0, 'EP']], 1), 'EU/EP', 'EP'],
  ['T2 : EU sur 3 m, EP en équerre sur 4 m (sommets compris)', tuyau([[3, 0, 'EU'], [5, 0], [5, 2, 'EP']], 1), 'EU/EP', 'EP'],
  ['T2 : EU sur 1 m, plusieurs réseaux sur 3 m', tuyau([[1, 0, 'EU'], [4, 0, 'EP']], 0), 'EU/MIX', 'MIX'],
  ['T2 : EU sur 1 et 4 m, EP sur 3 et 3 m : longueurs en tout', tuyau([[1, 0, 'EU'], [4, 0, 'EP'], [8, 0, 'EU'], [11, 0, 'EP']], 1), 'EU/EP/EU/EP', 'EP'],
  ['T2 : EU 9 m d\'une pièce, UN et EP de deux pièces, 2 et 3 m : entre les seuls réseaux à égalité',
    tuyau([[9, 0, 'EU'], [10, 0, 'regard'], [11, 0, 'UN'], [12, 0, 'regard'], [14, 0, 'EP']], 1), 'EU/UN/UN/EP/EP', 'EP'],
  ['T3 : longueurs égales, EU et EP', eg('EU', 'EP', 1), 'EU/EP', 'EU'], ['T3 : longueurs égales, EU et UN', eg('EU', 'UN', 1), 'EU/UN', 'EU'],
  ['T3 : longueurs égales, UN et EP', eg('UN', 'EP', 1), 'UN/EP', 'UN'], ['T3 : longueurs égales, EU et MIX', eg('EU', 'EP', 0), 'EU/MIX', 'EU'],
  ['T3 : longueurs égales, UN et MIX', eg('UN', 'EP', 0), 'UN/MIX', 'UN'], ['T3 : longueurs égales, EP et MIX', eg('EP', 'EU', 0), 'EP/MIX', 'EP'],
  ['T3 : 1 mm d\'écart (EU 2 m, EP 2,001 m) : longueurs égales', tuyau([[2, 0, 'EU'], [4.001, 0, 'EP']], 1), 'EU/EP', 'EU'],
  ['T3 : 2 mm d\'écart (EU 2 m, EP 2,002 m) : la plus longue', tuyau([[2, 0, 'EU'], [4.002, 0, 'EP']], 1), 'EU/EP', 'EP'],
  ['T3 : EU 3 m, UN 3,0006 m, EP 3,0012 m : l\'EU, à 1,2 mm de la plus longue, ne compte plus', tuyau([[3, 0, 'EU'], [6.0006, 0, 'UN'], [9.0018, 0, 'EP']], 1), 'EU/UN/EP', 'UN'],
  ['T4 (témoin) : une pièce EU de 6 m, deux pièces EP de 1 m : la plupart des pièces', tuyau([[6, 0, 'EU'], [7, 0, 'regard'], [8, 0, 'EP']], 1), 'EU/EP/EP', 'EP'],
  ['T4 (témoin) : une pièce EP de 6 m, deux pièces EU de 1 m : la plupart des pièces', tuyau([[6, 0, 'EP'], [7, 0, 'regard'], [8, 0, 'EU']], 1), 'EP/EU/EU', 'EU'],
  ['T6 : EU sur 2 m, bout libre 6 m plus loin', tuyau([[2, 0, 'EU'], [8, 0]], 1), 'EU/INC', 'EU'], ['T6 : UN sur 2 m, bout libre 6 m plus loin', tuyau([[2, 0, 'UN'], [8, 0]], 1), 'UN/INC', 'UN'],
  ['T6 : EP sur 2 m, bout libre 6 m plus loin', tuyau([[2, 0, 'EP'], [8, 0]], 1), 'EP/INC', 'EP'], ['T6 : plusieurs réseaux sur 2 m, bout libre 6 m plus loin', mixInc, 'MIX/INC', 'MIX'],
  ['T6 : EU sur 2 m, regard public 6 m plus loin', tuyau([[2, 0, 'EU'], [8, 0, 'regard_pub']], 1), 'EU/INC', 'EU'],
  ['T6 : EU sur 1 m, EP sur 2 m, bout libre 6 m plus loin : la plus longue partie au réseau connu', tuyau([[1, 0, 'EU'], [3, 0, 'EP'], [9, 0]], 1), 'EU/EP/INC', 'EP'],
  ['T6 (témoin) : une pièce EU de 6 m, puis 1 m jusqu\'à un regard et 1 m jusqu\'au bout libre : la plupart des pièces', tuyau([[6, 0, 'EU'], [7, 0, 'regard'], [8, 0]], 1), 'EU/INC/INC', 'INC'],
].forEach(([n, d, pcs, res]) => {
  const a = lit(d, 'L'), b = lit(envers(d, 'L'), 'L'), dit = x => x.res + ' « ' + x.txt + ' »';
  R.ok(a.pcs.join('/') === pcs && b.pcs.reverse().join('/') === pcs && [a, b].every(x => x.res === res && x.txt === LIB[res]),
    'm232 ' + n + ' : ' + dit(a) + ', tracé dans l\'autre sens ' + dit(b) + ' (attendu ' + res + ' « ' + LIB[res] + ' » ; pièces ' + a.pcs.join('/') + ')');
});
/* tuyau « À supprimer » : l'analyse de l'avant-projet n'a pas ses pièces ; à l'écran et au DXF, son trait y est d'une seule couleur, resLigne */
[['T1', 3, 'EU'], ['T2', 1, 'EP']].forEach(([t, a, res]) => {
  const d = tuyau([[a, 0, 'EU'], [4, 0, 'EP']], 1); d.el.find(e => e.id === 'L').p.st = 'supprimer';
  const x = [d, envers(d, 'L')].map(q => lit(q, 'L', 'avp'));
  R.ok(x.every(q => !q.pcs.length && q.res === res && q.txt === LIB[res] + ' à supprimer'), 'm232 ' + t + ' : tuyau « À supprimer », EU sur ' + a + ' m, EP sur ' + (4 - a)
    + ' m, à l\'avant-projet : ' + x.map(q => q.res + ' « ' + q.txt + ' »').join(', tracé dans l\'autre sens ') + ' (attendu ' + res + ')');
});
/* T5 : croquis aléatoires (generateur.js, drains des deux genres), les tuyaux sans réseau indiqué qui se suivent réunis en un seul, qui
   passe par l'ouvrage. Chaque tuyau de plusieurs pièces, drain de collecte compris, a le réseau relu ici sur elles (attendu : au nombre
   comme avant m232, avec les règles rouge de m218 et verte de m224 ; à égalité, D1, sans INC : T6), le même tracé dans l'autre sens et dans
   un autre ordre du dessin */
function reunir(s){
  const seul = l => l[1] === 'tr' && !l[2] && !l[6], fin = l => l[4][l[4].length - 1];
  for (let i = 0; i < s.l.length; i++){
    const A = s.l[i], j = seul(A) && typeof fin(A) === 'string' ? s.l.findIndex(B => B !== A && seul(B) && B[3] === A[3] && (B[5] || 0) === (A[5] || 0) && B[4][0] === fin(A) && !A[4].includes(fin(B))) : -1;
    if (j >= 0){ A[4] = A[4].concat(s.l[j][4].slice(1)); s.l.splice(j, 1); i = -1; }
  }
  return s;
}
function attendu(d, l, an){
  const nb = {}, lg = {}, coul = {}, P = l.v.map(v => d.el.find(e => e.id === v.a && e.k === 'pt') || v), pcs = an.pieces.filter(p => p.l.id === l.id);
  pcs.forEach(p => {
    const r = an.resPiece[p.id].res, c = V.resMorceau(p, an); nb[r] = (nb[r] || 0) + 1; coul[c] = (coul[c] || 0) + 1;
    for (let i = p.i0 + 1; i <= p.i1; i++) lg[r] = (lg[r] || 0) + Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y);
  });
  const n = Math.max(0, ...Object.values(nb)), tete = Object.keys(nb).filter(r => nb[r] === n), nommes = tete.filter(r => r !== 'INC'), lm = Math.max(...nommes.map(r => lg[r]));
  const k0 = ['EU', 'UN', 'EP', 'MIX'].find(r => nommes.includes(r) && lm - lg[r] < .001001) || 'INC', plus = c => Object.keys(coul).every(r => r === c || coul[r] < (coul[c] || 0));
  const k = (k0 === 'EP' || k0 === 'MIX') && plus('EU') ? 'EU' : k0 === 'MIX' && plus('EP') ? 'EP' : k0;
  return {n: pcs.length, tete, k, regle: k !== k0, incLong: nommes.length < tete.length && nommes.length > 0 && lg.INC > lm};
}
const G5 = 800, cpt = {tuyaux: 0, egal: 0, regle: 0, incLong: 0}, paires = {}, faux = {res: [], sens: []};
for (let g = 1; g <= G5; g++){
  const d = doc(reunir(gen(g, {drains: true, maxS: 4, maxN: 6, pRes: .1, pSens: .5}))), an = V.analyser(copie(d), 'edl');
  d.el.filter(l => l.k === 'ln' && l.t === 'tr' && !l.p.res && V.drainDe(l) !== 'infiltration').forEach(l => {
    const a = attendu(d, l, an), r = V.resLigne(l, an); if (a.n < 2) return;
    cpt.tuyaux++; if (a.regle) cpt.regle++; if (a.incLong) cpt.incLong++;
    if (a.tete.length > 1){ const q = a.tete.sort().join('/'); cpt.egal++; paires[q] = (paires[q] || 0) + 1; }
    if (r !== a.k) faux.res.push(g + ' ' + l.id + ' : ' + r + ' au lieu de ' + a.k);
    const e = lit(envers(d, l.id), l.id).res, o = lit(reordonne(d, 1), l.id).res;
    if (e !== r || o !== r) faux.sens.push(g + ' ' + l.id + ' : ' + r + ', autre sens ' + e + ', autre ordre ' + o);
  });
}
const dit5 = t => t.length ? ' ; ' + t.length + ' en écart : ' + t.slice(0, 3).join(' ; ') : '';
R.ok(!faux.res.length && cpt.egal > 0 && cpt.regle > 0 && cpt.incLong > 0, 'm232 T5 : ' + G5 + ' croquis, ' + cpt.tuyaux + ' tuyaux de plusieurs pièces, dont '
  + cpt.egal + ' à égalité (' + Object.keys(paires).sort().map(q => q + ' ' + paires[q]).join(', ') + ' ; partie au réseau non déterminé la plus longue : ' + cpt.incLong
  + ') et ' + cpt.regle + ' des règles rouge et verte : réseau de la plupart des pièces, sinon de la plus longue partie au réseau connu' + dit5(faux.res));
R.ok(!faux.sens.length, 'm232 T5 : même réseau tracé dans l\'autre sens et dans un autre ordre du dessin' + dit5(faux.sens));
R.fin();
