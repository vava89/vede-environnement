// Sens de l'eau des pièces (flèches du plan, du PDF et du DXF) : croquis fictifs (12 rue Fictive, Ville-Exemple).
// Une flèche suit l'eau d'une source sur les pièces que ses chemins vers toutes ses cibles empruntent ; ailleurs, le sens indiqué sur le tuyau
// ou la distance aux exutoires, sinon aucune flèche. Une flèche à l'envers est fausse ; une flèche absente est permise là où l'eau peut aller
// ailleurs (bout libre qui peut être une arrivée). Les flèches ne dépendent pas de l'ordre du dessin.
// m211 (conception-mineurs.md, D1 à D3, T1 à T4) : sur le chemin du trop-plein d'un puisard ou d'une infiltration au sol, la flèche va de
// l'ouvrage vers ce qu'il atteint (regard public du collecteur, boîte reliée au collecteur), quel que soit le sens du tracé ; témoins : sens
// indiqué sur le trop-plein, boîte sans collecteur au bout du trop-plein (deux exutoires dessinés : aucune flèche, comme avant) ; plan DXF :
// la flèche du trop-plein dans le même sens qu'à l'écran. Reprise : là où l'eau ordinaire d'une autre source passe à l'inverse du
// trop-plein (appareil qui a plusieurs cibles, eau au-delà d'un drain d'infiltration, source « multiple »), aucune flèche.
// usage : node tests/vm/sens.js [-v] [--app=<dossier>]
'use strict';
const {charger, doc, copie, reordonne, rapport, rendus} = require('./charger.js');
const ch = charger(), {V} = ch, RD = rendus(ch), R = rapport('sens');
const fleches = (d, mode) => { const an = V.analyser(copie(d), mode || 'edl'), o = {}; an.pieces.forEach(p => { o[p.id] = an.sensPiece[p.id] || 0; }); return o; };
const ecrit = o => Object.keys(o).sort().map(k => k + (o[k] > 0 ? '+' : o[k] < 0 ? '-' : '0')).join(' ');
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
R.fin();
