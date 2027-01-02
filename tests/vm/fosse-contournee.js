// Fosse septique contournée par un by-pass (sans navigateur ; croquis fictifs, 12 rue Fictive, Ville-Exemple). Règle décidée le
// 6 novembre 2026 : une fosse hors fonction grâce à un by-pass ne donne pas d'anomalie ; la fosse ne compte que si l'eau ne peut pas
// l'éviter (elle est sur tout chemin jusqu'à l'exutoire). Variante « toujours » (la fosse compterait dès que l'eau peut la traverser) :
// écartée, gardée ici pour comparer (node tests/vm/fosse-contournee.js toujours).
// usage : node tests/vm/fosse-contournee.js [jamais|toujours] [-v] [--app=<dossier>]
// Topologies : A by-pass par un regard (même longueur que le passage par la fosse), B by-pass direct (plus court), C by-pass plus long
// (deux regards), D fosse en série sans by-pass (témoin), E fosse en cul-de-sac (témoin), G fosse en amont, son entrée laissée libre
// (témoin) ; sources : WC « Tronçon EU », WC sans réseau, descente « Tronçon EP » ; exutoires : collecteur EU dessiné, extrémité libre
// « Tronçon EU », extrémité libre sans réseau. Chaque cas est analysé dans quatre ordres du dessin, qui doivent donner le même résultat.
// Fosse évitée seulement vers une extrémité libre qui peut être une arrivée (entrée de la maison laissée libre, réseau présumé) : l'eau la
// traverse si c'est une arrivée ; l'analyse ne le sait pas : anomalie « à arbitrer », aucune conformité proposée, raccordement laissé à
// l'opérateur, un contrôle « manque » ; sa décision (retenue, écartée) fait foi. Lecture assumée : G « Tronçon EU » partout est aussi à
// arbitrer (la sortie laissée libre peut être une arrivée : l'eau traverserait alors la fosse vers l'entrée laissée libre).
// m260 (section m260 de .claude/conception-mineurs.md ; fin du fichier) : la même règle derrière une boîte au réseau indiqué, et la boîte posée sur
// le by-pass (D1 à D5), sur des dessins écrits en abrégé. Avant m260 : 158/291 ; après : 291/291.
// m265 (section m265 de .claude/conception-mineurs.md ; fin du fichier) : une boîte au réseau indiqué suivie d'un regard public à l'autre
// réseau (D1 à D3), écrite de même : boîte dite en défaut, appareils jugés au réseau du regard public, fosses comptées comme avant.
// Avant m265 : 437/468 ; après : 468/468.
'use strict';
const {charger, doc, melange, copie, rapport} = require('./charger.js');
const base = [['R1', 'regard', 0, 8], ['F', 'fosse', -3, 5], ['R3', 'regard', 0, 2]];
const sorties = {
  col: {o: [['j', 'jonction', 0, -2, {}]], l: [['S', 'tr', '', '', ['R3', 'j']], ['C', 'col', 'EU', '', [[-10, -2], 'j', [10, -2]]]]},
  pEU: {o: [], l: [['S', 'tr', 'EU', '', ['R3', [0, -2]]]]},
  p0: {o: [], l: [['S', 'tr', '', '', ['R3', [0, -2]]]]},
};
const topo = {
  A: {o: [['Rb', 'regard', 3, 5]], l: [['Lf1', 'tr', '', '', ['R1', 'F']], ['Lf2', 'tr', '', '', ['F', 'R3']], ['Lb1', 'tr', '', '', ['R1', 'Rb']], ['Lb2', 'tr', '', '', ['Rb', 'R3']]]},
  B: {o: [], l: [['Lf1', 'tr', '', '', ['R1', 'F']], ['Lf2', 'tr', '', '', ['F', 'R3']], ['Lb', 'tr', '', '', ['R1', [2, 5], 'R3']]]},
  C: {o: [['Ra', 'regard', 3, 7], ['Rc', 'regard', 3, 3]], l: [['Lf1', 'tr', '', '', ['R1', 'F']], ['Lf2', 'tr', '', '', ['F', 'R3']], ['Lb1', 'tr', '', '', ['R1', 'Ra']], ['Lb2', 'tr', '', '', ['Ra', 'Rc']], ['Lb3', 'tr', '', '', ['Rc', 'R3']]]},
  D: {o: [], l: [['Lf1', 'tr', '', '', ['R1', 'F']], ['Lf2', 'tr', '', '', ['F', 'R3']]]},
  E: {o: [], l: [['Lf1', 'tr', '', '', ['R1', 'F']], ['Lr', 'tr', '', '', ['R1', 'R3']]]},
  G: {o: [], l: [['Lr', 'tr', '', '', ['R1', 'R3']], ['Lf2', 'tr', '', '', ['F', 'R3']], ['Lin', 'tr', '', '', [[-6, 8], 'F']]]},
};
const sources = {wc: [['wc', 'wc', 0, 12]], d1: [['d1', 'descente', 0, 12]]};
const tuy = {wc: [['L1', 'tr', 'EU', '', ['wc', 'R1']]], wc0: [['L1', 'tr', '', '', ['wc', 'R1']]], d1: [['L1', 'tr', 'EP', '', ['d1', 'R1']]]};
const V = process.argv.slice(2).find(x => x === 'toujours' || x === 'jamais') || 'jamais';
/* fosse comptée : toujours = l'eau peut la traverser (A, B, C, D) ; jamais = elle ne peut pas l'éviter (D) ; E et G jamais */
const compte = t => V === 'toujours' ? /[ABCD]/.test(t) : t === 'D';
const VC = charger().V, R = rapport('fosse-contournee (' + V + ')'); let nt = 0, ordOk = 0;
function res(spec, k){
  const l = k === 0 ? spec.l : k === 1 ? spec.l.slice().reverse() : melange(spec.l, k), d = doc({o: spec.o, l});
  const an = VC.analyser(copie(d), 'edl'), L = VC.anomaliesDoc(copie(d), an), c = VC.conclusion(L, an);
  return Object.keys(an.resObj).sort().map(id => { const r = an.resObj[id]; return id + '=' + r.etat + (r.res ? ':' + r.res + (r.presume ? '(p)' : '') : '') + (r.fosse ? ' fosse=' + r.fosse : ''); }).join(' ')
    + ' | ' + L.filter(a => /^(fosse|ep-fosse|eu-|ep-eu)/.test(a.cle)).map(a => a.cle + ':' + a.st).sort().join(',') + ' | ' + c;
}
Object.keys(topo).forEach(tn => Object.keys(tuy).forEach(sn => Object.keys(sorties).forEach(so => {
  if (sn === 'd1' && so === 'p0') return; if (sn === 'wc0' && so === 'pEU') return;
  const src = sn === 'd1' ? 'd1' : 'wc', t = topo[tn], s = sorties[so];
  const spec = {o: base.concat(sources[src], t.o, s.o), l: tuy[sn].concat(t.l, s.l)};
  const r0 = res(spec, 0), autres = [1, 2, 3].map(k => res(spec, k)).filter(x => x !== r0); if (!autres.length) ordOk++;
  /* attendu : fosse comptée ou non ; sans réseau nulle part (wc0 vers une extrémité sans réseau) : pas d'exutoire présumé */
  const sansExu = sn === 'wc0' && so === 'p0', f = !sansExu && compte(tn);
  const nc = src === 'wc' ? /fosse:F:retenue/.test(r0) : /ep-fosse:d1:retenue/.test(r0);
  const bon = (new RegExp('^' + src + '=' + (sansExu ? 'sansexu' : 'ok')).test(r0)) && (/ fosse=F/.test(r0) === f) && nc === f && !autres.length; nt++;
  R.ok(bon, tn + ' ' + sn + ' ' + so + ' : ' + r0 + (autres.length ? '\n      autre ordre : ' + autres[0] : ''));
})));
console.log('ordre du dessin : ' + ordOk + '/' + nt + ' identiques');

/* fosse en série WC -> R1 -> F -> R3 -> sortie, arrivée de la maison laissée libre dans R1 (arr : réseau, sens ; null : pas d'arrivée) ;
   so : réseau de la sortie laissée libre, ou 'col' (collecteur EU dessiné) ; src : 'wc' (« Tronçon EU ») ou 'd1' (descente, « Tronçon EP ») */
function serie(arr, so, src, plus){
  const r = src === 'd1' ? 'EP' : 'EU', o = [[src || 'wc', src === 'd1' ? 'descente' : 'wc', 0, 12], ['R1', 'regard', 0, 8], ['F', 'fosse', 0, 5], ['R3', 'regard', 0, 2]];
  const l = [['L1', 'tr', r, '', [src || 'wc', 'R1']], ['A', 'tr', r, '', ['R1', 'F']], ['B', 'tr', r, '', ['F', 'R3']]];
  if (so === 'col'){ o.push(['j', 'jonction', 0, -2, {}]); l.push(['S', 'tr', '', '', ['R3', 'j']], ['C', 'col', 'EU', '', [[-10, -2], 'j', [10, -2]]]); }
  else l.push(['S', 'tr', so, '', ['R3', [0, -2]]]);
  if (arr) l.push(['Arr', 'tr', arr[0], '', [[-5, 8], 'R1'], arr[1] || 0]);
  return {o: o.concat(plus && plus.o || []), l: l.concat(plus && plus.l || []), src: src || 'wc'};
}
const G_EU = {o: [['wc', 'wc', 0, 12], ['R1', 'regard', 0, 8], ['F', 'fosse', -3, 5], ['R3', 'regard', 0, 2]], src: 'wc',
  l: [['L1', 'tr', 'EU', '', ['wc', 'R1']], ['Lr', 'tr', 'EU', '', ['R1', 'R3']], ['Lf2', 'tr', 'EU', '', ['F', 'R3']], ['Lin', 'tr', 'EU', '', [[-6, 8], 'F']], ['S', 'tr', 'EU', '', ['R3', [0, -2]]]]};
/* second WC dont le tuyau arrive dans la fosse : son eau la traverse sûrement, la fosse est retenue pour les deux */
const WC2 = {o: [['wc2', 'wc', 4, 5]], l: [['L2', 'tr', 'EU', '', ['wc2', 'F']]]};
const ARB = 'fosse:F:arbitrer | fosse | raccordement - | contrôle fossedouteuse:wc', RET = 'fosse:F:retenue | non_conformes | raccordement FOSSE | contrôle -';
const douteuses = [
  {n: 'arrivée « Tronçon EU » laissée libre, sortie « Tronçon EU »', s: serie(['EU'], 'EU'), att: ARB},
  {n: 'arrivée « Tronçon EU » laissée libre, sortie sans réseau', s: serie(['EU'], ''), att: ARB},
  {n: 'G « Tronçon EU » partout (fosse en amont, son entrée laissée libre)', s: G_EU, att: ARB},
  {n: 'descente « Tronçon EP », arrivée « Tronçon EP » laissée libre', s: serie(['EP'], 'EP', 'd1'), att: 'ep-fosse:d1:arbitrer | fosse | raccordement - | contrôle fossedouteuse:d1'},
  {n: 'anomalie retenue par l\'opérateur', s: serie(['EU'], 'EU'), dec: {'fosse:F': {st: 'retenue'}}, att: RET},
  {n: 'anomalie écartée par l\'opérateur', s: serie(['EU'], 'EU'), dec: {'fosse:F': {st: 'ecartee'}}, att: 'fosse:F:ecartee | conformes | raccordement EU_D | contrôle -'},
  {n: 'second WC dont l\'eau traverse sûrement la fosse', s: serie(['EU'], 'EU', 'wc', WC2), att: RET},
  {n: 'témoin : arrivée sans réseau laissée libre', s: serie([''], 'EU'), att: RET},
  {n: 'témoin : arrivée orientée vers R1', s: serie(['EU', 1], 'EU'), att: RET},
  {n: 'témoin : collecteur EU dessiné', s: serie(['EU'], 'col'), att: RET},
  {n: 'témoin : pas d\'arrivée', s: serie(null, 'EU'), att: RET},
];
function douteuse(k, spec){
  const l = k === 0 ? spec.l : k === 1 ? spec.l.slice().reverse() : melange(spec.l, k), d = doc({o: k % 2 ? spec.o.slice().reverse() : spec.o, l});
  if (spec.dec) d.decisions = copie(spec.dec);
  const an = VC.analyser(copie(d), 'edl'), L = VC.anomaliesDoc(copie(d), an), row = VC.constatDeduit(copie(d), an).rows.find(x => x.objets.indexOf(spec.src) >= 0);
  return [L.filter(a => /fosse/.test(a.cle)).map(a => a.cle + ':' + a.st).sort().join(',') || '-', VC.conclusion(L, an), 'raccordement ' + (row && row.raccord || '-'),
    'contrôle ' + (an.controles.filter(x => x.cle.indexOf('fossedouteuse:') === 0).map(x => x.cle).sort().join(',') || '-')].join(' | ');
}
douteuses.forEach(k => {
  const spec = Object.assign({}, k.s, {dec: k.dec}), r0 = douteuse(0, spec), autres = [1, 2, 3].map(i => douteuse(i, spec)).filter(x => x !== r0);
  R.ok(r0 === k.att && !autres.length, 'fosse évitée vers une arrivée possible, ' + k.n + ' : ' + r0 + (r0 === k.att ? '' : ' (attendu : ' + k.att + ')') + (autres.length ? '\n      autre ordre : ' + autres[0] : ''));
});

/* m260 (suites de m251 ; Q61 a du 23 déc. 2026 : « Ce qui est dessiné après la boîte, quand il y a quelque chose ; sinon le réseau
   indiqué ») : derrière une boîte au réseau indiqué, une ancienne fosse que l'eau peut éviter ne compte pas plus que sur le même croquis sans
   réseau indiqué ; la boîte posée sur le by-pass est celle du chemin de l'eau ; deux boîtes, la fosse contournée entre elles et rien après :
   la première garde le réseau de sa fiche.
   Dessin en abrégé : « wc-B1 » tuyau sans sens, « B1>F » orienté, « B1~F » drain d'infiltration, « B1%_ » drain de collecte (« /EP » : celui
   de l'outil), « F-K » arrivée, par un raccord à elle, à un collecteur (K et L : EU, E : EP, N : unitaire), « J@K » raccord ou regard public
   posé sur le collecteur, « B1=EP » réseau indiqué sur une boîte (« EU » par défaut, vide : aucun) ou un regard public (« V2=EP » ; aucun par défaut), « B1:cui:B2 » un seul tuyau qui passe par
   la cuisine, « F-_ » bout laissé libre, « B1-R/EU » « Tronçon EU », « !p » et « !s » après un tuyau ou un objet : « Projet » et « À
   supprimer ». Première lettre d'un objet : B boîte, F fosse, R regard, P poste de relevage, J raccord, V regard public, I puisard, U puits,
   M milieu naturel, d descente ; dr : point « Drain ».
   Lecture (lu) : chaque appareil (réseau ou état, ~ présumé, * fosse comptée, ? fosse à arbitrer, (boîte de son chemin)) | anomalies
   (? à arbitrer, @ place de la question « pas de boîte ») | conclusion. Chaque dessin est lu dans quatre ordres ; = : le même croquis, sans réseau sur ses boîtes, se lit pareil ;
   ≈ : il a les mêmes anomalies et la même conclusion */
const TYPES = [[/^wc/, 'wc'], [/^sdb/, 'sdb'], [/^cui/, 'cuisine'], [/^lav/, 'lavabo'], [/^dr/, 'drain'], [/^d/, 'descente'], [/^B/, 'boite'], [/^F/, 'fosse'], [/^R/, 'regard'], [/^P/, 'pr'], [/^V/, 'regard_pub'], [/^I/, 'puisard'], [/^U/, 'puits'], [/^M/, 'milieu'], [/^[JKLEN]/, 'jonction']], COLS = {K: 'EU', L: 'EU', E: 'EP', N: 'UN'};
function reseau(txt, sansRes){
  const o = [], l = [], vus = {}, sur = {}, res = {}, st = {}, ST = {p: 'projet', s: 'supprimer'}, T = txt.split(' ');
  T.forEach(x => { const m = /^(\w+)([=!])(\w*)$/.exec(x); if (m) (m[2] === '=' ? res : st)[m[1]] = m[3]; });
  const pose = id => { if (!vus[id]){ const k = vus[id] = o.length + 1, t = TYPES.find(y => y[0].test(id))[1]; o.push([id, t, (k * 7.3) % 40, 5 + (k * 5.1) % 30, Object.assign({st: ST[st[id]] || 'existant'}, t === 'boite' && {res: sansRes ? '' : id in res ? res[id] : 'EU', limDist: '0.5', limCote: 'int', prof: '1.2'}, t === 'regard_pub' && id in res && {res: res[id]})]); } return id; };
  const nd = id => { if (id === '_') return [60 + 3 * l.length, 50]; if (!COLS[id]) return pose(id); const s = sur[id] = sur[id] || []; s.push(pose(id + '_' + (s.length + 1))); return s[s.length - 1]; };
  T.forEach((x, i) => { const m = /^(\w+)([->~:%])(\w+(?::\w+)*)(?:\/(\w+))?(?:!(\w))?$/.exec(x); if (m) l.push(['t' + i, 'tr', m[4] || '', ST[m[5]] || '', [m[1]].concat(m[3].split(':')).map(nd), m[2] === '>' ? 1 : 0, m[2] === '~' ? {drain: 'infiltration'} : m[2] === '%' ? {drain: 'collecte'} : {}]); });
  T.forEach(x => { const m = /^(\w+)@(\w)$/.exec(x); if (m) (sur[m[2]] = sur[m[2]] || []).push(m[1]); });
  Object.keys(sur).forEach((c, i) => l.push(['C' + c, 'col', COLS[c], '', [[-20, -10 * i]].concat(sur[c], [[90, -10 * i]])]));
  return {o, l};
}
function lu(s, k, mode){
  const l = k === 0 ? s.l : k === 1 ? s.l.slice().reverse() : melange(s.l, k), d = doc({o: k % 2 ? s.o.slice().reverse() : s.o, l}), an = VC.analyser(copie(d), mode), L = VC.anomaliesDoc(copie(d), an);
  return Object.keys(an.resObj).sort().map(i => { const r = an.resObj[i]; return i + '=' + (r.etat === 'ok' ? r.res + (r.presume ? '~' : '') : r.etat) + (r.fosse ? '*' + r.fosse : '') + (r.fosseDouteuse ? '?' + r.fosseDouteuse : '') + (r.boite ? '(' + r.boite + ')' : ''); }).join(' ')
    + ' | ' + (L.map(a => a.cle + (a.st === 'arbitrer' ? '?' : '') + (/^sansboite/.test(a.cle) ? '@' + a.objId : '')).sort().join(', ') || '-') + ' | ' + VC.conclusion(L, an);
}
const OK1 = 'cui=EU(B2) sdb=EU(B2) wc=EU(B2) | - | conformes', NC1 = 'cui=EU(B2) sdb=EU*F(B1) wc=EU*F(B1) | fosse:F | non_conformes', APRES = 'cui=EU sdb=EU(B1) wc=EU(B1) | sansboite:CK:EU?@K_2 | boite';
const OK2 = 'sdb=EU(B) wc=EU(B) | - | conformes', SANS2 = 'sdb=EU wc=EU | sansboite:CK:EU?@K_2 | boite', OK3 = 'sdb=EU(B1) wc=EU(B1) | - | conformes', NC3 = 'sdb=EU*F(B2) wc=EU*F(B2) | fosse:F | non_conformes';
const DEUX = 'cui=EU(B2) sdb=multiple(B2) wc=multiple(B2) | - | incomplet', INF1 = 'cui=EU(B2) sdb=INF*F(B1) wc=INF*F(B1) | eu-inf:sdb, eu-inf:wc, fosse:F | non_conformes';
const LIB1 = 'cui=EU~ sdb=EU~(B1) wc=EU~(B1) | - | conformes', NCL1 = 'cui=EU~ sdb=EU~*F(B1) wc=EU~*F(B1) | fosse:F | non_conformes';
const OK4 = 'wc=EU(B2) | - | conformes', NC4 = 'wc=EU*F(B2) | fosse:F | non_conformes', ARB4 = 'wc=EU?F(B2) | fosse:F? | fosse', SUR2 = 'cui=EU(B2) sdb=EU(B2) wc=EU(B2) | - | conformes', SUR3 = SUR2.replace(/B2/g, 'B3');
const CUI2 = 'cui=EU~*F(B1) wc=EU~(B1) | fosse:F | non_conformes', INF2 = 'cui=multiple(B1) lav=INF wc=INF(B2) | eu-inf:lav, eu-inf:wc | non_conformes';
[
  /* D1 : boîte 1, ancienne fosse jusqu'au collecteur ; by-pass sans sens où un autre appareil est branché, jusqu'au collecteur */
  ['= D1, by-pass par la boîte 2, une cuisine dessus', 'wc-B1 sdb-B1 B1-F F-K B1-B2 B2-K cui-B2', OK1],
  ['= D1, avant-projet', 'wc-B1 sdb-B1 B1-F F-K B1-B2 B2-K cui-B2', OK1, 'avp'],
  ['= D1, by-pass par un regard, puis la boîte 2', 'wc-B1 sdb-B1 B1-F F-K B1-R R-B2 B2-K cui-R', OK1],
  ['= D1, by-pass par un regard seul (la cuisine y arrive après la boîte 1 : question)', 'wc-B1 sdb-B1 B1-F F-K B1-R R-K cui-R', APRES],
  ['= D1, by-pass par un raccord', 'wc-B1 sdb-B1 B1-F F-K B1-J J-K cui-J', APRES],
  ['= D1, by-pass par un poste de relevage', 'wc-B1 sdb-B1 B1-F F-K B1-P P-K cui-P', APRES],
  ['= D1, fosse et by-pass au même raccord du collecteur', 'wc-B1 sdb-B1 B1-F F-J B1-B2 B2-J cui-B2 J@K', OK1],
  ['= D1, fosse et by-pass au même regard public', 'wc-B1 sdb-B1 B1-F F-V B1-B2 B2-V cui-B2 V@K', OK1],
  ['= D1, by-pass vers un autre collecteur EU', 'wc-B1 sdb-B1 B1-F F-K B1-B2 B2-L cui-B2', OK1],
  ['= D1, deux fosses à la suite', 'wc-B1 sdb-B1 B1-F F-F2 F2-K B1-B2 B2-K cui-B2', OK1],
  ['= D1, deux boîtes reliées, chacune son ancienne fosse, un seul by-pass', 'wc-B1 B1-F2 F2-K B1-R R-B3 B3-K cui-R B1-B2 B2-F F-K sdb-B2', 'cui=EU(B3) sdb=EU(B3) wc=EU(B3) | - | conformes'],
  ['= D1, une boîte qui coule vers une autre, chacune son ancienne fosse et son by-pass : l\'ordre du dessin ne compte pas', 'sdb-B2 B2-F2 F2-K B2-B3 B3-K cui2-B3 B2>B1 wc-B1 B1-F F-K B1-B4 B4-L cui-B4', 'cui=EU(B4) cui2=EU(B3) sdb=EU(B3) wc=EU(B4) | - | conformes'],
  ['= D1, eaux pluviales', 'd1-B1 d2-B1 B1-F F-E B1-B2 B2-E d3-B2 B1=EP B2=EP', 'd1=EP(B2) d2=EP(B2) d3=EP(B2) | - | conformes'],
  ['= D1, unitaire', 'wc-B1 d1-B1 B1-F F-N B1-B2 B2-N cui-B2 B1=UN B2=UN', 'cui=UN(B2) d1=UN(B2) wc=UN(B2) | - | conformes'],
  ['D1, le regard du by-pass mène aussi au collecteur EP', 'wc-B1 sdb-B1 B1-F F-K B1-R R-K R-E cui-R', 'cui=multiple sdb=multiple(B1) wc=multiple(B1) | boite-col:B1:CE | non_conformes'],
  ['D1, la boîte 2 du by-pass est aussi reliée à une boîte « EP »', 'wc-B1 sdb-B1 B1-F F-K B1-B2 B2-K B2-B3 cui-B2 B3=EP', 'cui=multiple(B2) sdb=multiple(B2) wc=multiple(B2) | boite-col:B3:CK | non_conformes'],
  ['D1, une autre ancienne fosse, sans suite, sur une boîte du by-pass', 'wc-R sdb-R R-F F-B2 R-B1 B1-B2 B1-F2 B2-B3', OK3],
  ['D1, la même, une cuisine sur cette boîte', 'wc-R R-F F-B2 R-B1 B1-B2 B1-F2 B2-B3 cui-B1', 'cui=EU(B1) wc=EU(B1) | - | conformes'],
  ['= témoin D1, by-pass orienté de la boîte 1 à la boîte 2', 'wc-B1 sdb-B1 B1-F F-K B1>B2 B2-K cui-B2', OK1],
  ['= témoin D1, by-pass orienté vers la boîte 1 : la fosse ne s\'évite pas', 'wc-B1 sdb-B1 B1-F F-K B2>B1 B2-K cui-B2', NC1],
  ['= témoin D1, pas de by-pass', 'wc-B1 sdb-B1 B1-F F-K B2-K cui-B2', NC1],
  ['témoin D1, une fosse sur chaque branche', 'wc-B1 B1-F F-K B1-B2 B2-F2 F2-K cui-B2', 'cui=EU*F2(B2) wc=EU*F(B1) | fosse:F, fosse:F2 | non_conformes'],
  ['témoin D1, une fosse aussi sur la branche de la cuisine', 'wc-B1 B1-F2 F2-K cui-R R-B1 R-F1 F1-L', 'cui=EU*F2(B1) wc=EU*F2(B1) | fosse:F2 | non_conformes'],
  ['témoin D1, la branche voisine mène au collecteur EP', 'wc-B1 B1-F F-K R-B1 R-E d1-R', 'd1=multiple wc=multiple(B1) | boite-col:B1:CE | non_conformes'],
  ['témoin D1, une boîte ne se quitte pas par sa seule arrivée', 'wc-R R-B2 B2>F F-R R-B1 B2=EP', 'wc=EU(B1) | - | conformes'],
  ['témoin D1, la fosse s\'évite déjà par une sortie : la boîte 1 garde ses seules sorties', 'wc-B1 B1-F F-R3 B1-R2 R2-R3 R3-K cui-B2 B1-B2 B2-L', 'cui=EU(B2) wc=EU(B1) | - | conformes'],
  /* D1, l'ancienne fosse a gardé sa sortie d'autrefois : l'eau de la boîte 1 peut aller à cet exutoire et, par le by-pass, au collecteur */
  ['D1, ancienne sortie vers un puisard', 'wc-B1 sdb-B1 B1-F F-I B1-B2 B2-K cui-B2', DEUX],
  ['D1, même chose, avant-projet', 'wc-B1 sdb-B1 B1-F F-I B1-B2 B2-K cui-B2', DEUX, 'avp'],
  ['D1, ancienne sortie en épandage', 'wc-B1 sdb-B1 B1-F F~_ B1-B2 B2-K cui-B2', DEUX],
  ['D1, ancienne sortie vers un puits', 'wc-B1 sdb-B1 B1-F F-U B1-B2 B2-K cui-B2', DEUX],
  ['D1, ancienne sortie vers le milieu naturel', 'wc-B1 sdb-B1 B1-F F-M B1-B2 B2-K cui-B2', DEUX],
  ['= D1, ancienne sortie vers un puisard, by-pass par un regard', 'wc-B1 sdb-B1 B1-F F-I B1-R R-K cui-R', 'cui=multiple sdb=multiple(B1) wc=multiple(B1) | - | incomplet'],
  ['D1, ancienne sortie vers un puisard, collecteur unitaire', 'wc-B1 sdb-B1 B1-F F-I B1-B2 B2-N cui-B2', 'cui=UN(B2) sdb=multiple(B2) wc=multiple(B2) | - | incomplet'],
  ['D1, ancienne sortie vers un puisard, eaux pluviales', 'd1-B1 d2-B1 B1-F F-I B1-B2 B2-E d3-B2 B1=EP B2=EP', 'd1=multiple(B2) d2=multiple(B2) d3=EP(B2) | - | incomplet'],
  ['= témoin D1, ancienne sortie vers un puisard, by-pass orienté', 'wc-B1 sdb-B1 B1-F F-I B1>B2 B2-K cui-B2', DEUX],
  ['= témoin D1, ancienne sortie vers un puisard, by-pass orienté vers la boîte 1', 'wc-B1 sdb-B1 B1-F F-I B2>B1 B2-K cui-B2', INF1.replace('cui=EU', 'cui=multiple')],
  ['= témoin D1, ancienne sortie vers un puisard, pas de by-pass', 'wc-B1 sdb-B1 B1-F F-I B2-K cui-B2', INF1],
  /* D1, le collecteur n'est pas dessiné : des tuyaux « Tronçon EU » laissés libres côté rue. Aucun exutoire dessiné, la fosse s'évite vers un bout libre */
  ['= D1, sorties « Tronçon EU » laissées libres, aucun sens : la fosse est à arbitrer', 'wc-B1/EU sdb-B1/EU B1-F/EU F-_/EU B1-R/EU R-_/EU cui-R/EU', 'cui=EU~?F sdb=EU~?F(B1) wc=EU~?F(B1) | fosse:F? | fosse'],
  ['= D1, même chose, sorties orientées', 'wc-B1/EU sdb-B1/EU B1-F/EU F>_/EU B1-R/EU R>_/EU cui-R/EU', LIB1],
  ['= D1, même chose, by-pass par la boîte 2', 'wc-B1/EU sdb-B1/EU B1-F/EU F>_/EU B1-B2/EU B2>_/EU cui-B2/EU', LIB1.replace('cui=EU~', 'cui=EU~(B2)')],
  ['= D1, ancienne fosse sans suite, sortie du by-pass laissée libre', 'wc-B1 cui-R B1-F B1-R R-_/EU', 'cui=EU~ wc=EU~(B1) | - | conformes'],
  ['= D1, même chose, eaux pluviales', 'd1-B1 d2-R B1-F B1-R R-_/EP B1=EP', 'd1=EP~(B1) d2=EP~ | - | conformes'],
  ['= témoin D1, sorties laissées libres et orientées, by-pass orienté', 'wc-B1/EU sdb-B1/EU B1-F/EU F>_/EU B1>R/EU R>_/EU cui-R/EU', LIB1],
  ['= témoin D1, même chose, by-pass orienté vers la boîte 1', 'wc-B1/EU sdb-B1/EU B1-F/EU F>_/EU R>B1/EU R>_/EU cui-R/EU', NCL1],
  ['= témoin D1, même chose, pas de by-pass', 'wc-B1/EU sdb-B1/EU B1-F/EU F>_/EU cui-R/EU R>_/EU', NCL1],
  /* D2 : by-pass parti d'un regard, d'un raccord ou de l'appareil, la boîte dessus */
  ['= D2, by-pass parti d\'un regard, la boîte dessus', 'wc-R sdb-R R-F F-K R-B B-K', OK2],
  ['= D2, tout orienté', 'wc>R sdb>R R>F F>K R>B B>K', OK2],
  ['= D2, avant-projet', 'wc-R sdb-R R-F F-K R-B B-K', OK2, 'avp'],
  ['D2, boîte sans réseau indiqué', 'wc-R sdb-R R-F F-K R-B B-K B=', OK2],
  ['= D2, by-pass parti d\'un raccord', 'wc-J sdb-J J-F F-K J-B B-K', OK2],
  ['= D2, by-pass parti de l\'appareil', 'wc-F F-K wc-B B-K', 'wc=EU(B) | - | conformes'],
  ['= D2, by-pass plus long que la fosse', 'wc-R sdb-R R-F F-K R-R2 R2-R3 R3-B B-K', OK2],
  ['= D2, fosse et by-pass au même raccord du collecteur', 'wc-R sdb-R R-F F-J R-B B-J J@K', OK2],
  ['= D2, eaux pluviales', 'd1-R R-F F-E R-B B-E B=EP', 'd1=EP(B) | - | conformes'],
  ['= D2, unitaire', 'wc-R d1-R R-F F-N R-B B-N B=UN', 'd1=UN(B) wc=UN(B) | - | conformes'],
  ['= D2, un appareil branché sur un autre, by-pass plus long que la fosse', 'wc-cui cui-R R-F F-K R-R2 R2-R3 R3-B B-K', 'cui=EU(B) wc=EU(B) | - | conformes'],
  ['témoin D2, la boîte en bout de réseau, by-pass plus long que la fosse', 'wc-R R-F F-R2 R-R3 R3-R4 R4-R2 R2-B', 'wc=EU(B) | - | conformes'],
  ['D2, la boîte au bout du by-pass, la fosse seule jusqu\'au collecteur', 'wc-R sdb-R R-F F-K R-B', OK2],
  ['D2, même chose, by-pass parti de l\'appareil', 'wc-F F-K wc-B', 'wc=EU(B) | - | conformes'],
  ['= témoin D2, boîte sur la seule branche de la fosse, by-pass vers un autre collecteur : question à ce collecteur', 'wc-R sdb-R R-B B-F F-K R-R2 R2-L', 'sdb=EU wc=EU | sansboite:CL:EU?@L_1 | boite'],
  ['= témoin D2, même chose sans boîte', 'wc-R sdb-R R-F F-K R-R2 R2-R3 R3-L', 'sdb=EU wc=EU | sansboite:CL:EU?@L_1 | boite'],
  ['= témoin D2, deux branches, chacune sa fosse et son by-pass sans boîte : une question, à l\'arrivée du premier appareil', 'wc-R R-F F-K R-R2 R2-L sdb-R3 R3-F2 F2-K R3-R4 R4-L', 'sdb=EU wc=EU | sansboite:CL:EU?@L_2 | boite'],
  ['témoin D2, le tuyau du WC en drain d\'infiltration jusqu\'à la fosse : la question reste', 'wc~F F-K', 'wc=DISP | eu-sol:wc, sansboite:CK:EU?@K_1 | non_conformes'],
  ['témoin D2, un drain et une autre boîte, sans collecteur : la boîte du drain', 'd1-B1 B1~F B1-R R-B2 B1=EP B2=UN', 'd1=multiple(B1) | - | incomplet'],
  ['= témoin D2, boîte avant la fosse et le by-pass', 'wc-B sdb-B B-R R-F F-K R-R2 R2-K', OK2],
  ['= témoin D2, boîte après la réunion', 'wc-R sdb-R R-F F-R3 R-R2 R2-R3 R3-B B-K', OK2],
  ['= témoin D2, pas de boîte : question au raccord du by-pass', 'wc-R sdb-R R-F F-K R-R2 R2-K', SANS2],
  ['= témoin D2, boîte d\'un voisin', 'wc-R sdb-R R-F F-K R-R2 R2-K cui-B2 B2-K', 'cui=EU(B2) ' + SANS2],
  ['= témoin D2, boîte sur la seule branche de la fosse', 'wc-R sdb-R R-B B-F F-K R-R2 R2-K', SANS2],
  ['= témoin D2, deux by-pass, l\'un sans boîte', 'wc-R sdb-R R-F F-K R-R2 R2-K R-B B-K', SANS2],
  ['= témoin D2, même chose, la boîte et la fosse au même raccord : question à l\'autre', 'wc-R sdb-R R-F F-J R-B B-J J@K R-R2 R2-K', 'sdb=EU wc=EU | sansboite:CK:EU?@K_1 | boite'],
  ['= témoin D2, fosse en série avant la boîte', 'wc-F F-B B-K', 'wc=EU*F(B) | fosse:F | non_conformes'],
  /* D3 : deux boîtes, l'ancienne fosse contournée entre elles, le collecteur non dessiné */
  ['D3, aucun sens', 'wc-B1 sdb-B1 B1-F F-B2 B1-B2', OK3],
  ['D3, avant-projet', 'wc-B1 sdb-B1 B1-F F-B2 B1-B2', OK3, 'avp'],
  ['D3, seul le tuyau du WC orienté', 'wc>B1 sdb-B1 B1-F F-B2 B1-B2', OK3],
  ['D3, seule l\'entrée de la fosse orientée', 'wc-B1 sdb-B1 B1>F F-B2 B1-B2', OK3],
  ['D3, seule la sortie de la fosse orientée', 'wc-B1 sdb-B1 B1-F F>B2 B1-B2', OK3],
  ['D3, seul le by-pass orienté', 'wc-B1 sdb-B1 B1-F F-B2 B1>B2', OK3],
  ['D3, une cuisine sur la boîte 2', 'wc-B1 sdb-B1 B1-F F-B2 B1-B2 cui-B2', 'cui=EU(B2) ' + OK3],
  ['D3, by-pass par un regard', 'wc-B1 sdb-B1 B1-F F-B2 B1-R R-B2', OK3],
  ['D3, fosse et by-pass réunis avant la boîte 2, sortie de la fosse orientée, une cuisine sur la boîte 2', 'wc-B1 sdb-B1 B1-F F>R B1-R R-B2 cui-B2', 'cui=EU(B2) ' + OK3],
  ['D3, trois boîtes, la fosse orientée vers la deuxième, le by-pass jusqu\'à la troisième', 'wc-B1 sdb-B1 B1-F F>B2 B2-B3 B1-B3', OK3],
  ['D3, eaux pluviales', 'd1-B1 d2-B1 B1-F F-B2 B1-B2 B1=EP B2=EP', 'd1=EP(B1) d2=EP(B1) | - | conformes'],
  ['D3, unitaire', 'wc-B1 d1-B1 B1-F F-B2 B1-B2 B1=UN B2=UN', 'd1=UN(B1) wc=UN(B1) | - | conformes'],
  ['D3, la boîte 1 garde son réseau, « EP » compris, quelle que soit la longueur du by-pass', 'wc-B1 sdb-B1 B1-F F-B2 B1-R R-B2 B1=EP', 'sdb=EP(B1) wc=EP(B1) | eu-ep:sdb, eu-ep:wc | non_conformes'],
  ['D3, même chose, une troisième boîte sur le by-pass', 'wc-B1 sdb-B1 B1-F F-B3 B1-B2 B2-B3 B1=EP', 'sdb=EP(B1) wc=EP(B1) | eu-ep:sdb, eu-ep:wc | non_conformes'],
  ['D3, une cuisine sur la boîte 1 (« EP »), un WC au bout du by-pass, une troisième boîte ailleurs', 'wc-B2 cui-B1 B1-B2 B1-B3 B1>F F-B2 B1=EP', 'cui=EP(B1) wc=EU(B2) | eu-ep:cui | non_conformes'],
  ['D3, by-pass par une boîte « EP », une cuisine au bout', 'wc-B1 B1>F F-B2 B1-B3 B3-B2 cui-B2 B3=EP', 'cui=EU(B2) wc=EU(B1) | - | conformes'],
  ['témoin D3, pas de by-pass : la fosse ne s\'évite pas', 'wc-B1 sdb-B1 B1-F F-B2', NC3],
  ['témoin D3, by-pass orienté de la boîte 2 à la boîte 1 : l\'eau tourne en rond', 'wc-B1 sdb-B1 B1-F F-B2 B2>B1', 'sdb=sansexu wc=sansexu | - | incomplet'],
  ['témoin D3, pas de by-pass, une troisième boîte avant', 'wc-B1 B1-B2 cui-B2 B2-F F-B3', 'cui=EU*F(B3) wc=EU*F(B3) | fosse:F | non_conformes'],
  ['témoin D3, fosse orientée vers la boîte 1 : la cuisine ne peut pas l\'éviter', 'wc-B3 B3-R R>R2 R-B1 R2-F F>B1 R2-B2 cui-B2', 'cui=EU*F(B1) wc=EU(B3) | fosse:F | non_conformes'],
  ['témoin D3, une troisième boîte après la fosse seule', 'wc-B1 B1-B2 B1-F F-B3', 'wc=EU(B2) | - | conformes'],
  ['témoin D3, boîte suivie d\'une fosse, rien après', 'wc-B1 sdb-B1 B1-F', 'sdb=sansexu wc=sansexu | - | incomplet'],
  ['témoin D3, deux boîtes puis une fosse, rien après', 'wc-B1 sdb-B1 B1-B2 B2-F', 'sdb=sansexu wc=sansexu | - | incomplet'],
  ['témoin D3, boîte orientée vers la fosse, qui revient à elle', 'wc-R R-F F>R2 R-R2 R2>B1 B1>F', 'wc=sansexu | - | incomplet'],
  ['témoin D3, deux boîtes reliées par la seule fosse, un appareil de chaque côté', 'wc-B1 B1-F F-B2 cui-B2', 'cui=sansexu wc=sansexu | - | incomplet'],
  ['témoin D3, même chose, deux tuyaux de la boîte 1 à la fosse', 'wc-B1 B1-F B1-R R-F F-B2 cui-B2', 'cui=sansexu wc=sansexu | - | incomplet'],
  ['= témoin D3, même chose, l\'entrée de la fosse orientée', 'wc-B1 B1>F F-B2 cui-B2', 'cui=sansexu wc=sansexu | - | incomplet'],
  ['témoin D3, une fosse sur chacune des deux branches', 'wc-B1 sdb-B1 B1-F F-B2 B1-F2 F2-B2', 'sdb=sansexu wc=sansexu | - | incomplet'],
  ['témoin D3, deux fosses après la boîte 1, chacune vers une autre boîte : l\'eau ne peut pas les éviter', 'wc-B1 cui-B2 B2-B3 B1-F F-B2 B1>F2 F2-B3', 'cui=EU(B2) wc=EU*F2(B3) | fosse:F2 | non_conformes'],
  /* un appareil à deux tuyaux sans sens n'est pas un by-pass : son eau part par l'un et par l'autre, celle des autres appareils n'y entre pas */
  ['une cuisine sur les boîtes 1 et 2 : la fosse qui suit la boîte 1 ne s\'évite pas', 'wc-B1 sdb-B1 B1-F F-K cui-B1 cui-B2 B2-K', NC1],
  ['même chose, tuyaux tracés vers la cuisine', 'wc-B1 sdb-B1 B1-F F-K B1-cui B2-cui B2-K', NC1],
  ['une cuisine sur les boîtes 1 et 2, avant-projet : tuyau et boîte 2 « Projet », ancien tuyau gardé', 'wc-B1 sdb-B1 cui-B1 B1-F F-K cui-B2!p B2!p B2-K!p', NC1, 'avp'],
  ['= témoin, même chose, ancien tuyau « À supprimer »', 'wc-B1 sdb-B1 cui-B1!s B1-F F-K cui-B2!p B2!p B2-K!p', NC1, 'avp'],
  ['cuisine et salle de bain reliées, chacune sur sa boîte', 'wc-B1 B1-F F-K sdb-B1 sdb-cui cui-B2 B2-K', 'cui=EU(B2) sdb=EU(B2) wc=EU*F(B1) | fosse:F | non_conformes'],
  ['= une cuisine sur un regard et une boîte : la question reste', 'wc-R sdb-R R-F F-K cui-R cui-B B-K', 'cui=EU(B) sdb=EU wc=EU | sansboite:CK:EU?@K_1 | boite'],
  ['même chose, rien après la boîte', 'wc-R sdb-R R-F F-K cui-R cui-B', 'cui=EU(B) sdb=EU wc=EU | sansboite:CK:EU?@K_1 | boite'],
  ['une descente sur deux boîtes « EP »', 'd1-B1 d2-B1 B1-F F-E d3-B1 d3-B2 B2-E B1=EP B2=EP', 'd1=EP*F(B1) d2=EP*F(B1) d3=EP(B2) | ep-fosse:d1, ep-fosse:d2 | non_conformes'],
  ['une cuisine sur la boîte 1 et sur un regard, collecteur non dessiné, sorties orientées', 'wc-B1/EU B1-F/EU F>_/EU cui-B1/EU cui-R/EU R>_/EU', 'cui=EU~ wc=EU~*F(B1) | fosse:F | non_conformes'],
  ['même chose, un lavabo sur un regard avant la boîte 1', 'wc-B1/EU B1-F/EU F>_/EU cui-B1/EU cui-R/EU R>_/EU lav-R2/EU R2-B1/EU', 'cui=EU~ lav=EU~*F(B1) wc=EU~*F(B1) | fosse:F | non_conformes'],
  ['même chose, un tuyau de la boîte 1 laissé libre, sans sens : la fosse reste à arbitrer', 'wc-B1/EU B1-F/EU F>_/EU B1-_/EU cui-B1/EU cui-R/EU R>_/EU', 'cui=EU~ wc=EU~?F(B1) | fosse:F? | fosse'],
  ['une cuisine sur les boîtes 1 et 2, un regard laissé libre après la boîte 1 : le collecteur dessiné l\'emporte', 'wc-B1 B1-F F-K cui-B1 cui-B2 B2-K B1-R lav-R R-_', 'cui=EU(B2) lav=EU*F(B1) wc=EU*F(B1) | fosse:F | non_conformes'],
  ['une cuisine sur les boîtes 1 et 2, une troisième après la fosse', 'wc-B1 sdb-B1 B1-F F-B3 cui-B1 cui-B2', 'cui=EU(B2) sdb=EU*F(B3) wc=EU*F(B3) | fosse:F | non_conformes'],
  ['= une cuisine sur les boîtes 1 et 2, la fosse entre elles, rien après', 'wc-B1 cui-B1 B1-F F-B2 cui-B2', 'cui=sansexu wc=sansexu | - | incomplet'],
  ['= même chose, eaux pluviales', 'd1-B1 d2-B1 B1-F F-B2 d2-B2 B1=EP B2=EP', 'd1=sansexu d2=sansexu | - | incomplet'],
  ['= même chose, cuisine et salle de bain reliées', 'wc-B1 sdb-B1 B1-F F-B2 sdb-cui cui-B2', 'cui=sansexu sdb=sansexu wc=sansexu | - | incomplet'],
  ['même chose, l\'entrée de la fosse orientée : elle ne s\'évite pas', 'wc-B1 cui-B1 B1>F F-B2 cui-B2', 'cui=EU(B2) wc=EU*F(B2) | fosse:F | non_conformes'],
  ['une cuisine entre la fosse et la boîte 2 : la fosse, où l\'eau du WC entre, ne s\'évite pas', 'wc-B1 B1>F F-cui cui-B2', 'cui=EU(B2) wc=EU*F(B2) | fosse:F | non_conformes'],
  ['= témoin, une cuisine sur les boîtes 1 et 2, et un by-pass', 'wc-B1 sdb-B1 B1-F F-K cui-B1 cui-B2 B1-B2 B2-K', OK1],
  ['= témoin, un by-pass par la boîte 2, une cuisine entre la boîte 3 et un regard où la boîte 1 est orientée', 'wc-B1 B1-F F-K B1>R cui-R cui-B3 B3-K B1-B2 B2-K lav-B2', 'cui=EU(B3) lav=EU(B2) wc=EU(B2) | - | conformes'],
  ['= témoin, l\'eau de la boîte 1 orientée à travers la cuisine', 'wc-B1 sdb-B1 B1-F F-K B1>cui cui>B2 B2-K', OK1],
  ['= témoin, by-pass d\'un seul tuyau qui passe par la cuisine', 'wc-B1 sdb-B1 B1-F F-K B1:cui:B2 B2-K', OK1],
  ['= témoin, même chose, tracé depuis la boîte 2', 'wc-B1 sdb-B1 B1-F F-K B2:cui:B1 B2-K', OK1],
  ['= témoin, by-pass où un point « Drain » est posé', 'wc-B1 sdb-B1 B1-F F-K B1-dr dr-B2 B2-K', 'dr=EU(B2) sdb=EU(B2) wc=EU(B2) | ep-eu:dr | non_conformes'],
  ['= témoin, un lavabo branché sur la cuisine : son eau y passe', 'wc-R cui-lav cui-R R-F F-K R-B2 B2-K', 'cui=EU(B2) lav=EU(B2) wc=EU(B2) | - | conformes'],
  ['témoin, by-pass parti du seul appareil, rien après les boîtes', 'wc-B1 B1-F F-B2 wc-B2', 'wc=EU(B1) | - | conformes'],
  ['témoin, by-pass parti de l\'appareil, une salle de bain après la fosse', 'wc-F F-B wc-B sdb-B', OK2],
  ['= témoin, une ancienne fosse sans suite, une cuisine entre le regard et la boîte', 'wc-R sdb-R R-F R-cui cui-B2 B2-K', OK1],
  ['témoin, même chose après la boîte 1, la boîte 2 « EP » : la boîte 1 garde le réseau de sa fiche', 'wc-B1 B1>R R-F R-cui cui-B2 B2=EP', 'cui=EP(B2) wc=EU(B1) | eu-ep:cui | non_conformes'],
  /* une fosse que rien ne contourne, un appareil à plusieurs tuyaux : la boîte et la question restent ce qu'elles étaient avant m260 */
  ['témoin, fosse sans suite sur le WC, une salle de bain sur le regard et la boîte 2', 'B1>B2 B1-R R-K sdb-R sdb-B2 wc-B1 wc-F', 'sdb=EU wc=EU(B2) | sansboite:CK:EU?@K_1 | boite'],
  ['témoin, un WC sur la fosse et sur un regard, une boîte après chacun, aucun collecteur', 'wc-F F-B1 wc-R R-B2', 'wc=EU(B1) | - | conformes'],
  ['témoin, collecteurs EU et EP, fosse sans suite sur la cuisine', 'wc-B B-K wc-R R-E cui-R cui-F', 'cui=multiple(B) wc=multiple(B) | - | incomplet'],
  ['témoin, collecteurs EU et EP, fosse avant le second', 'wc-B B>B2 cui-B cui-R R-K R-F F-E', 'cui=multiple wc=multiple(B) | - | incomplet'],
  ['témoin, collecteurs EU et EP, un WC sur la fosse et sur un regard', 'wc-F F-K wc-R R-K cui-R cui-B B-E', 'cui=multiple(B) wc=multiple(B) | boite-col:B:CE | non_conformes'],
  ['témoin, une fosse sans suite et une autre jusqu\'à la boîte 2, un tuyau laissé libre avant la boîte 1', 'cui-R R-B1 R-_ B1-F2 B1-F lav-F F-B2', 'cui=sansexu lav=EU*F(B2) | fosse:F | non_conformes'],
  ['témoin, une fosse sans suite et une autre, une salle de bain entre elle et la boîte 2, une extrémité libre à la boîte 3', 'wc-B3 B3-_ B3-B1 B1-F2 B1-F F-sdb sdb-B2', 'sdb=EU(B2) wc=sansexu | - | incomplet'],
  /* collecteur non dessiné, rien après la boîte au bout de la fosse : l'eau ne finit que dans des boîtes, au réseau de leur fiche. Un by-pass laissé
     libre (« Tronçon EU ») : la fosse se juge comme sur le même croquis sans réseau sur ses boîtes, celle d'arrivée comprise ; le réseau et la boîte
     affichés ne changent pas */
  ['≈ rien après, deux appareils, chacun sa boîte, une seule fosse, tout orienté', 'wc>B1 cui>B2 B1>F B2>F F-B3 B1>B3 B2>_/EU B3>_/EU', 'cui=EU(B3) wc=EU(B1) | - | conformes'],
  ['≈ rien après, même chose, aucun sens : la fosse est à arbitrer', 'wc-B1 cui-B2 B1-F B2-F F-B3 B1-B3 B2-_/EU B3-_/EU', 'cui=EU?F(B1) wc=EU(B1) | fosse:F? | fosse'],
  ['≈ rien après, by-pass laissé libre, tout orienté', 'wc>B1 B1>F F>B2 B1>_/EU', OK4],
  ['≈ rien après, même chose, aucun sens', 'wc-B1 B1-F F-B2 B1-_/EU', OK4],
  ['≈ rien après, by-pass par un regard, une cuisine dessus', 'wc-B1 sdb-B1 B1-F F-B2 B1-R R-_/EU cui-R', SUR2],
  ['≈ rien après, by-pass par la boîte 3, une cuisine dessus', 'wc-B1 sdb-B1 B1-F F-B2 B1-B3 B3-_/EU cui-B3', SUR2],
  ['≈ un bout libre aussi après la boîte 2, aucun sens : la fosse est à arbitrer', 'wc-B1 B1-F F-B2 B2-_/EU B1-_/EU', 'wc=EU?F(B2) | fosse:F? | fosse'],
  ['≈ même chose, by-pass orienté vers la rue', 'wc-B1 B1-F F-B2 B2-_/EU B1>_/EU', OK4],
  ['≈ rien après, eaux pluviales', 'd1-B1 B1-F F-B2 B1-_/EP B1=EP B2=EP', 'd1=EP(B2) | - | conformes'],
  ['≈ rien après, unitaire', 'wc-B1 d1-B1 B1-F F-B2 B1-_/UN B1=UN B2=UN', 'd1=UN(B2) wc=UN(B2) | - | conformes'],
  ['≈ rien après, by-pass « Projet », avant-projet', 'wc-B1 B1-F F-B2 B1-_/EU!p', OK4, 'avp'],
  ['≈ rien après, une cuisine sur les boîtes 1 et 2, et un by-pass', 'wc>B1 B1>F F-B2 B1>_/EU cui-B1 cui-B2', 'cui=EU(B2) ' + OK4],
  ['témoin, rien après, by-pass « Projet », état des lieux', 'wc-B1 B1-F F-B2 B1-_/EU!p', NC4],
  ['≈ témoin, rien après, fosse « À supprimer », avant-projet', 'wc-B1 B1-F F!s F-B2 B1-_/EU', 'wc=EU(B1) | - | conformes', 'avp'],
  ['témoin, rien après, pas de by-pass, tout orienté : la fosse ne s\'évite pas', 'wc>B1 B1>F F>B2', NC4],
  ['rien après, une cuisine entre la boîte 1 et le bout libre : ce n\'est pas un by-pass', 'wc>B1 B1>F F>B2 B1-cui cui-_/EU', 'cui=EU(B2) ' + NC4],
  ['témoin, rien après, aucune boîte avant la fosse', 'wc-R R-F F-B2 R-_/EU', NC4],
  ['≈ rien après, une boîte avant la fosse seulement par le tuyau de la cuisine', 'wc-R R>F F>B2 R-cui cui-B1 B1>F2 F2>B2 R>_/EU', 'cui=EU(B2) ' + OK4],
  ['témoin, rien après, une boîte seulement après la première fosse', 'wc>R R>F F>B1 B1>F2 F2>B2 R>_/EU', 'wc=EU*F2(B2) | fosse:F2 | non_conformes'],
  ['témoin, rien après, une autre fosse jusqu\'à un puisard, un lavabo dessus', 'wc-B1 B1-F F-B2 B1-_/EU B1-F2 F2-I lav-F2', 'lav=multiple*F2(B2) ' + NC4],
  ['rien après, by-pass sans réseau indiqué, laissé libre (m264 : la fosse est à arbitrer)', 'wc-B1 B1-F F-B2 B1-_', ARB4],
  ['rien après, le bout libre n\'a de réseau que par le tuyau de la cuisine : la fosse est à arbitrer pour le seul WC', 'wc-B1 cui-B1/EU B1-F F-B2 B1-_', 'cui=EU(B2) ' + ARB4],
  ['rien après, deux bouts libres, l\'un au bout du tuyau du WC (pour lui, pas une arrivée) : à arbitrer pour la seule cuisine', 'wc:B1:_/EU cui-B1/EU B1-F F-B2 B2-_/EU', 'cui=EU?F(B2) wc=EU(B2) | fosse:F? | fosse'],
  ['témoin, rien après, by-pass d\'un autre réseau', 'wc-B1 B1-F F-B2 B1-_/EP', NC4],
  ['témoin, rien après, deux bouts libres, « EU » et « EP »', 'wc-B1 B1-F F-B2 B1-_/EU B1-_/EP', NC4],
  ['rien après, la boîte 2 d\'un autre réseau (m264 : le by-pass vaut quand même)', 'wc-B1 B1-F F-B2 B1-_/EU B2=UN', OK4.replace('EU', 'UN')],
  ['témoin, rien après, deux boîtes de réseaux différents au bout de la fosse', 'wc-B1 B1>F F>B2 F>B3 B1-_/EU B3=UN', 'wc=multiple*F(B2) | - | incomplet'],
  ['témoin, deux fosses que l\'eau ne peut pas éviter à la fois, l\'une vers la boîte 2, l\'autre vers la rue', 'wc-B1 B1>F F>B2 B1>F2 F2>_/EU', NC4],
  ['= témoin, un collecteur dessiné après la boîte 2, un bout libre à la boîte 1', 'wc-B1 B1-F F-B2 B2-K B1-_/EU', NC4],
  /* un point « Drain » relié sans sens à un appareil : son eau y entre, et suit celle de l'appareil */
  ['= un point « Drain » sur une descente, by-pass par la boîte « EP »', 'd1-dr d1-R R-F F-E R-B1 B1-E B1=EP', 'd1=EP(B1) dr=EP(B1) | - | conformes'],
  ['≈ rien après, un point « Drain » sur une descente, boîtes « EP »', 'dr-d1 d1-B1 B1-F F-B2 B1-_/EP B1=EP B2=EP', 'd1=EP(B2) dr=EP(B2) | - | conformes'],
  /* vers un exutoire, une boîte ne se rouvre que par les arrivées qui y mènent sans fosse, pas par le tuyau d'un appareil branché aussi ailleurs ; vers une
     extrémité libre, par toutes, comme sans réseau indiqué */
  ['by-pass de la boîte 2 à un puisard, une cuisine sur les boîtes 1 et 2', 'wc>B2 B2>F F>R1 R1>I B2-R1 lav>R1 cui-B2 cui-B1', INF2],
  ['même chose, un regard entre la cuisine et la boîte 2', 'wc>B2 B2>F F>R1 R1>I B2-R1 lav>R1 cui-R2 R2-B2 cui-B1', INF2],
  ['une ancienne fosse entre la boîte 1 et un puisard : la salle de bain n\'y va pas', 'wc-F F-I F-B1 B1-F2 F2-K B1-R R-K sdb-B1 cui-R', 'cui=EU sdb=EU(B1) wc=multiple*F(B1) | sansboite:CK:EU?@K_2 | incomplet'],
  ['= témoin, une cuisine sur les boîtes 2 et 3, un bout libre après la boîte 1 et un autre après la boîte 2', 'F-B3 F-B2 B3-B1 sdb-B1 cui-B2 cui-B3 B1-_/EU B2-_/EU', 'cui=EU~ sdb=EU~(B1) | - | conformes'],
  /* by-pass par une boîte jusqu'à un bout libre, une autre ancienne fosse au bout d'un tuyau : la boîte du by-pass, un cul-de-sac (sa seule sortie revient à
     la boîte 1), se rouvre aussi */
  ['= by-pass par la boîte 2 jusqu\'à la boîte 3, un bout libre après elle, une autre fosse sans suite', 'wc-B1 B1-B2 B2-B3 B1>F B1-F2 F-B3 B3-_/EU', 'wc=EU~(B3) | - | conformes'],
  ['= même chose, un regard au lieu de la boîte 3', 'wc-B1 B1-B2 B1>F B1-F2 F-R R-B2 R-_/EU', 'wc=EU~(B1) | - | conformes'],
  ['= même chose, l\'autre fosse sur la première', 'wc-B1 B1-F F>B3 F-F2 B1-B2 B2-B3 B3-_/EU', 'wc=EU~(B3) | - | conformes'],
  /* une boîte que ne suit qu'une ancienne fosse sans issue : son by-pass, une arrivée, se rouvre aussi quand l'eau trouve, au bout de l'autre fosse, une boîte que
     rien ne suit ; pas quand le bout libre n'a pas le réseau de toutes les boîtes rencontrées */
  ['≈ rien après, une fosse sans issue à la boîte 1, une autre jusqu\'à la boîte 3, leurs by-pass réunis dans un regard', 'sdb-B1 B1-F B1-R R-_/EU lav-B2 B2-R B2-F2 F2-B3', 'lav=EU(B3) sdb=EU(B3) | - | conformes'],
  ['≈ même chose, le by-pass de la boîte 1 à la boîte 2, laissée libre', 'sdb-B1 B1-F B1-B2 B2-_/EU lav-B2 B2-F2 F2-B3', 'lav=EU(B3) sdb=EU(B3) | - | conformes'],
  ['≈ même chose, le lavabo et la seconde fosse sur le regard', 'sdb-B1 B1-F B1-R R-_/EU lav-R R-F2 F2-B3', 'lav=EU(B3) sdb=EU(B3) | - | conformes'],
  ['même dessin, sans réseau au bout libre (m264 : la seconde fosse est à arbitrer)', 'sdb-B1 B1-F B1-R R-_ lav-B2 B2-R B2-F2 F2-B3', 'lav=EU?F2(B3) sdb=sansexu | fosse:F2? | incomplet'],
  ['même dessin, la boîte 3 d\'un autre réseau (m264 : le by-pass vaut quand même)', 'sdb-B1 B1-F B1-R R-_/EU lav-B2 B2-R B2-F2 F2-B3 B3=UN', 'lav=UN(B3) sdb=sansexu | - | incomplet'],
  ['témoin, une boîte unitaire sur le chemin de la fosse, un bout libre « EU » : la boîte 3 ne se rouvre pas', 'cui-B2 lav-B4 B4-_/EU B4-B3 F2-B3 B3-F F-R R-B1 R-B2 B2=UN', 'cui=UN(B2) lav=EU~(B4) | - | conformes'],
  ['= témoin, une fosse sans issue à la boîte 2, son by-pass jusqu\'à une boîte unitaire, un tuyau « EU » libre après elle', 'cui-B2 B2-F B2-B1 wc-B1 B1-_/EU B1=UN', 'cui=EU~(B1) wc=EU~(B1) | - | conformes'],
  ['témoin, un collecteur et un puisard au bout des deux fosses, un bout libre à la boîte 1 : rien ne change', 'd1-B1 B1-_/EU B1-B2 B2-F F-K sdb-F B2-F2 F2-I', 'd1=INF*F2(B2) sdb=multiple*F | ep-fosse:d1 | non_conformes'],
  /* la même règle ne joue pas quand la première boîte où l'eau arrive sans fosse est au réseau contraire au sien (un WC sur « EP », une descente sur « EU ») : la fosse
     compte alors, comme avant, sinon rien ne dirait la mauvaise connexion ; une boîte unitaire convient à toutes les eaux */
  ['rien après, un WC sur la boîte 1 « EP »', 'wc-B1/EU B1-F F-B2 B1-_/EU B1=EP', NC4],
  ['rien après, même chose, by-pass sans réseau', 'wc-B1/EU B1-F F-B2 B1-_ B1=EP', NC4],
  ['rien après, un WC sur la boîte 2 « EP », un lavabo sur la boîte 1', 'lav-B1 B1-F F-B2 wc-B2 B1>B3 B2-_/EU B2=EP', 'lav=EU(B1) wc=EU*F(B1) | fosse:F | non_conformes'],
  ['rien après, une descente sur la boîte 1 « EU »', 'd1-B1 B1-F F-B2 B1-_/EP B2=EP', 'd1=EP*F(B2) | ep-fosse:d1 | non_conformes'],
  ['rien après, une cuisine sur la boîte 1 « EP », deux bouts libres : comptée, pas à arbitrer', 'cui-B1 B2-F F-B1 B2-_/EU B1-_/EU B1=EP', 'cui=EU*F(B2) | fosse:F | non_conformes'],
  ['rien après, un WC et une descente sur la boîte 1 « EP » : la fosse compte pour le seul WC', 'wc-B1 d1-B1 B1-F F-B2 B1-_/EU B1=EP', 'd1=EU(B2) wc=EU*F(B2) | ep-eu:d1, fosse:F | non_conformes'],
  ['témoin, rien après, la boîte 1 unitaire', 'wc-B1 B1-F F-B2 B1-_/EU B1=UN', OK4],
  ['témoin, rien après, un WC sur deux boîtes « EP »', 'wc-B1 B1-F F-B2 B1-_/EP B1=EP B2=EP', 'wc=EP(B2) | eu-ep:wc | non_conformes'],
  /* le bout libre d'un drain de collecte n'est pas un by-pass : une sortie pour les seules eaux pluviales, s'il est au réseau des boîtes */
  ['rien après, pas de by-pass, un drain « Déduit » sur la boîte 1', 'wc-B1/EU B1>F F>B2 B1%_', 't3=EU*F(B2) wc=EU*F(B2) | ep-eu:t3, ep-fosse:t3, fosse:F | non_conformes'],
  ['rien après, même chose, le drain sur un regard', 'wc-B1/EU cui-B1/EU B1-F F-B2 R1%_ R1-B1', 'cui=EU*F(B2) t4=EU*F(B2) wc=EU*F(B2) | ep-eu:t4, ep-fosse:t4, fosse:F | non_conformes'],
  ['rien après, même chose, unitaire', 'wc-B1/UN B1>F F>B2 B1%_ B1=UN B2=UN', 't3=UN*F(B2) wc=UN*F(B2) | ep-fosse:t3, fosse:F | non_conformes'],
  ['témoin, rien après, même chose, eaux pluviales, drain « EP » : elles peuvent s\'y disperser', 'd1-B1 B1>F F>B2 B1%_/EP B1=EP B2=EP', 'd1=EP(B2) t3=EP(B2) | - | conformes'],
  ['rien après, même chose, un bout libre après la boîte 2', 'd1-B1 B1-F F-B2 B2-_ B1%_/EP B1=EP B2=EP', 'd1=EP(B2) t4=EP(B2) | - | conformes'],
  ['rien après, même chose, ce bout libre « EP » : à arbitrer', 'd1-B1 B1-F F-B2 B2-_/EP B1%_/EP B1=EP B2=EP', 'd1=EP?F(B2) t4=EP(B2) | ep-fosse:d1? | fosse'],
  ['rien après, un by-pass et un drain « EP »', 'wc-B1 B1-F F-B2 B1-_/EU B1%_/EP', 't4=EU(B2) wc=EU(B2) | ep-eu:t4 | non_conformes'],
  ['rien après, même chose, unitaire', 'wc>B1 d1>B1 B1>F F>B2 B1>_/UN B1%_/EP B1=UN B2=UN', 'd1=UN(B2) t5=UN(B2) wc=UN(B2) | - | conformes'],
  /* une fosse sans issue : sa boîte ne se rouvre que vers un bout libre à son réseau (ou sans réseau), pas par le drain ou le « Tronçon EP » qui lui amène l'eau ;
     vers un « Tronçon unitaire », seulement si aucun bout libre n'est à son réseau */
  ['fosse sans issue, unitaire, un drain « EP » sur la boîte', 'wc-B1 B1-F B1%_/EP B1=UN', 't2=EP~ wc=sansexu | - | incomplet'],
  ['fosse sans issue, même chose, drain « Déduit »', 'wc-B1 B1-F B1%_ B1=UN', 't2=sansexu wc=sansexu | - | incomplet'],
  ['fosse sans issue, une descente et un drain sur une boîte « EU »', 'd1-B1 B1-F B1%_/EP', 'd1=sansexu t2=EP~ | - | incomplet'],
  ['fosse sans issue, un WC, une descente et un drain sur une boîte « EU », un « Tronçon EU » libre', 'wc-B1 d1-B1 B1-F B1-_/EU B1%_/EP', 'd1=EU~(B1) t4=sansexu wc=EU~(B1) | ep-eu:d1 | non_conformes'],
  ['fosse sans issue, un regard d\'eaux pluviales au lieu du drain', 'd1-B1 B1-F B1-_/EU B1-R d2-R R-_/EP', 'd1=EU~(B1) d2=sansexu | ep-eu:d1 | non_conformes'],
  ['fosse sans issue, le drain sur la boîte 2 « EP »', 'B1-B2 B1-F wc-B1 B2%_ B2=EP', 't3=sansexu wc=sansexu | - | incomplet'],
  ['fosse sans issue à la boîte 2, le drain sur la boîte 1 « EP »', 'B1-B2 B2-F wc-B2 B1%_ B1=EP', 't3=sansexu wc=sansexu | - | incomplet'],
  ['fosse sans issue, le drain et un bout libre sur la boîte 2, unitaire', 'cui-B1 B1-B2 B1-F B2-_ B2%_/EP B2=UN', 'cui=sansexu t4=EP~ | - | incomplet'],
  ['= fosse sans issue à la boîte 2, un bout libre sans réseau après la boîte 1', 'wc-B1/EU B1-B2 B2-F cui-B2/EU B1-_', 'cui=EU~(B1) wc=EU~(B1) | - | conformes'],
  ['= même chose, ce bout libre unitaire', 'wc-B1/EU B1-B2 B2-F cui-B2/EU B1-_/UN', 'cui=UN~(B1) wc=UN~(B1) | - | conformes'],
  ['fosse sans issue, un « Tronçon EU » libre sur la boîte, un « Tronçon unitaire » au bout d\'un regard', 'd1-B1 B1-F B1-_/EU B1-R d2-R R-_/UN', 'd1=EU~(B1) d2=sansexu | ep-eu:d1 | non_conformes'],
  ['= témoin, fosse sans issue, un drain sur une boîte « EP » : l\'eau peut s\'y disperser', 'd1-B1 B1-F B1%_/EP B1=EP', 'd1=DISP(B1) t2=DISP | - | conformes'],
  ['témoin, une fosse contournée par un drain, d\'une boîte à l\'autre', 'cui-B1 B1-F F-B3 B1%B3 B1=UN B3=UN', 'cui=UN(B1) t3=UN(B1) | - | conformes'],
  /* une arrivée qui ne mène qu'à un tel bout reste fermée quand la boîte se rouvre par une autre */
  ['fosse contournée, la cuisine sur le by-pass, un WC, une descente et un drain « EP » sur la boîte « EU » : la descente est dite', 'wc-B1 d1-B1 B1-F F>_/EU B1-R R>_/EU cui-R B1%_/EP', 'cui=EU~ d1=EU~(B1) t7=sansexu wc=EU~(B1) | ep-eu:d1 | non_conformes'],
  ['fosse sans issue à la boîte 2, une descente et un drain sur elle, un « Tronçon EU » libre après la boîte 1', 'd1-B2 B1-B2 B2-F wc-B1 B1-_/EU B2%_/EP', 'd1=EU~(B1) t5=sansexu wc=EU~(B1) | ep-eu:d1 | non_conformes'],
  /* un bout où une fosse mène déjà cette eau convient toujours : la fosse, contournée, ne compte pas */
  ['= fosse contournée vers un regard, un drain à son bout', 'wc-B1 B1-F F>R B1-R R%_', 't4=DISP wc=DISP(B1) | eu-sol:wc | non_conformes'],
  ['= fosse contournée, une descente sur la boîte unitaire, un WC au regard, un « Tronçon EU » libre', 'wc-R d1-B1 B1-F F>R B1-R R-_/EU B1=UN', 'd1=EU~(B1) wc=EU~ | ep-eu:d1 | non_conformes'],
  ['= fosse contournée par la boîte 2, une autre sans suite, un « Tronçon EP » libre', 'd1-B1 B1-B2 B1-F F>R F-F2 B2-R R-_/EP', 'd1=EP~(B1) | - | conformes'],
  ['= même chose, un WC', 'wc-B1 B1-B2 B1-F F>R F-F2 B2-R R-_/EP', 'wc=EP~(B1) | eu-ep:wc | non_conformes'],
  ['témoin, une fosse sans issue, une autre qui mène au même bout « EP » l\'eau d\'une autre boîte', 'd1-B1 B1-F B1-R R-_/EP wc-B2 B2-F2 F2-R', 'd1=sansexu wc=EP~*F2(B2) | eu-ep:wc, fosse:F2 | non_conformes'],
  /* boîte unitaire sans bout unitaire : le bout qui convient est au réseau des eaux qu'elle reçoit par ailleurs, « EU » dès qu'un appareil d'eaux usées y mène */
  ['= D1, zone unitaire, deux « Tronçons EU » libres', 'wc-B1 cui-R B1-F F>_/EU B1-R R>_/EU B1=UN', 'cui=EU~ wc=EU~(B1) | - | conformes'],
  ['= même chose, une descente de plus sur la boîte', 'wc-B1 d1-B1 cui-R B1-F F>_/EU B1-R R>_/EU B1=UN', 'cui=EU~ d1=EU~(B1) wc=EU~(B1) | ep-eu:d1 | non_conformes'],
  ['= même chose, des descentes seules, deux « Tronçons EP » libres', 'd1-B1 d2-R B1-F F>_/EP B1-R R>_/EP B1=UN', 'd1=EP~(B1) d2=EP~ | - | conformes'],
  ['= fosse sans issue à la boîte 2, qui porte un WC, la cuisine sur un regard après la boîte 1, unitaire', 'wc-B2 B2-B1 B2-F B1-R cui-R R-_/EU B1=UN', 'cui=EU~ wc=EU~(B1) | - | conformes'],
  ['témoin, fosse sans issue, deux drains sur une boîte unitaire : le WC d\'une autre boîte garde la sienne', 'wc-B1 B2-F B2%_/EP B2%_/EP B2=UN', 't2=EP~ t3=EP~ wc=EU(B1) | - | conformes'],
  ['fosse sans issue, unitaire, une descente, la cuisine sur un regard au bout « EU »', 'd1-B1 B1-F B1-R cui-R R-_/EU B1=UN', 'cui=EU~ d1=sansexu | - | incomplet'],
  ['fosse sans issue, même chose, la cuisine sur le tuyau de la boîte au regard', 'd1-B1 B1-F B1:cui:R R-_/EU B1=UN', 'cui=EU~ d1=sansexu | - | incomplet'],
  ['fosse sans issue, unitaire, un WC, une descente sur un regard au bout « EP »', 'wc-B1 B1-F B1-R d2-R R-_/EP B1=UN', 'd2=EP~ wc=sansexu | - | incomplet'],
  ['= témoin, fosse sans issue, un drain sur une boîte unitaire qui ne reçoit qu\'une descente : l\'eau peut s\'y disperser', 'd1-B1 B1-F B1%_/EP B1=UN', 'd1=DISP(B1) t2=DISP | - | conformes'],
  ['fosse sans issue, même chose, un WC de plus : le drain ne convient plus', 'wc-B1 d1-B1 B1-F B1%_/EP B1=UN', 'd1=sansexu t3=EP~ wc=sansexu | - | incomplet'],
  /* un bout sans réseau ne suffit pas à côté d'un drain qui ne convient pas, au même regard : comme avec le drain sur la boîte, le WC ne s'y disperse pas */
  ['fosse sans issue, un regard après la boîte, un bout libre sans réseau et un drain « EP », unitaire', 'wc-B1 B1-F B1-R R-_ R%_/EP B1=UN', 't4=EP~ wc=sansexu | - | incomplet'],
  ['fosse sans issue, même chose, boîte « EU »', 'wc-B1 B1-F B1-R R-_ R%_/EP', 't4=EP~ wc=sansexu | - | incomplet'],
  ['fosse sans issue, même chose, drain « Déduit »', 'wc-B1 B1-F B1-R R-_ R%_', 't4=sansexu wc=sansexu | - | incomplet'],
  ['fosse sans issue, même chose, une descente de plus au regard, unitaire', 'wc-B1 d1-R B1-F B1-R R-_ R%_/EP B1=UN', 'd1=DISP t5=EP~ wc=sansexu | - | incomplet'],
  ['fosse sans issue, un regard après la boîte, un bout libre « EU » et un drain « Déduit » : le WC y va, le drain aussi', 'wc-B1 B1-F B1-R R-_/EU R%_', 't4=EU~ wc=EU~(B1) | ep-eu:t4 | non_conformes'],
  ['fosse sans issue, même dessin, une descente, boîte « EP »', 'd1-B1 B1-F B1-R R%_ R-_/EU B1=EP', 'd1=EU~(B1) t3=EU~ | ep-eu:d1, ep-eu:t3 | non_conformes'],
  ['fosse sans issue, un drain mis au réseau « Unitaire » sur une boîte « EU » : il amène l\'eau lui aussi', 'd1-B1 B1-F B1%_/UN', 'd1=sansexu t2=UN~ | - | incomplet'],
  ['= témoin, fosse sans issue, même dessin, une descente, boîte « EP » : l\'eau peut s\'y disperser', 'd1-B1 B1-F B1-R R-_ R%_/EP B1=EP', 'd1=DISP(B1) t4=EP~ | - | conformes'],
  ['fosse sans issue, unitaire, un « Tronçon unitaire » libre sur la boîte, la cuisine sur un regard au bout « EU »', 'wc-B1 cui-R B1-F B1-_/UN B1-R R-_/EU B1=UN', 'cui=sansexu wc=UN~(B1) | - | incomplet'],
  /* limite admise : rien après aucune boîte ni aucun sens, la boîte 3 se lit aussi en amont de la boîte 1. Indiquer le sens du by-pass, ou dessiner le collecteur */
  ['limite, rien après, by-pass sans sens jusqu\'à la boîte 3, qui porte la cuisine : la fosse compte', 'wc-B1 sdb-B1 B1-F F-B2 B1-B3 cui-B3', 'cui=EU*F(B2) sdb=EU*F(B2) wc=EU*F(B2) | fosse:F | non_conformes'],
  ['témoin, même dessin, le sens du by-pass indiqué', 'wc-B1 sdb-B1 B1-F F-B2 B1>B3 cui-B3', SUR3],
  ['= témoin, même dessin, le collecteur dessiné', 'wc-B1 sdb-B1 B1-F F-B2 B1-B3 cui-B3 B3-K', SUR3],
  /* de même quand la boîte 2, au bout de la fosse, porte la cuisine : son eau peut remonter la fosse. Le sens du by-pass ou le collecteur n'y suffit pas : indiquer celui de la fosse */
  ['= limite, rien après, une cuisine sur la boîte 2 : la fosse compte', 'wc-B1 B1-F F-B2 B1-_/EU cui-B2', CUI2],
  ['= limite, même dessin, le sens du by-pass indiqué', 'wc-B1 B1-F F-B2 B1>_/EU cui-B2', CUI2],
  ['≈ limite, même dessin, le collecteur dessiné', 'wc-B1 B1-F F-B2 B1-K cui-B2', CUI2.replace(/~/g, '')],
  ['témoin, même dessin, le sens de la fosse indiqué', 'wc-B1 B1-F F>B2 B1-_/EU cui-B2', 'cui=EU(B2) ' + OK4],
].forEach(cas('m260'));
function cas(m){ return ([n, txt, att, mode]) => {
  const s = reseau(txt), r = [0, 1, 2, 3].map(k => lu(s, k, mode || 'edl')), autre = r.find(x => x !== r[0]), z = /^[=≈]/.test(n) && lu(reseau(txt, true), 0, mode || 'edl'), i = n[0] === '≈' ? 1 : 0;
  const fin = x => x.split(' | ').slice(i).join(' | '); /* sans réseau indiqué : tout pareil (=), ou les seules anomalies et la conclusion (≈) */
  R.ok(r[0] === att && !autre && (!z || fin(z) === fin(att)), m + ' ' + n + ' : ' + r[0] + (r[0] === att ? '' : ' (attendu : ' + att + ')') + (autre ? '\n      autre ordre : ' + autre : '') + (z && fin(z) !== fin(att) ? '\n      sans réseau indiqué : ' + z : ''));
}; }
/* m264 (suites de m260) : rien n'est dessiné après les boîtes, et le by-pass de l'ancienne fosse finit au domaine public, ou s'arrête sans dire où il va.
   Regard public atteint sans passer par la fosse : elle ne compte pas, sauf tuyau ou réseau contraire. Fin sans réseau (bout libre, regard, té, poste, boîte sans réseau) :
   le sens du tuyau le dit, la fosse ne compte pas ; sans sens, elle est à arbitrer ; une sortie sûre dessinée derrière la fosse l'emporte sur elle. Un regard où
   plusieurs tuyaux arrivent et d'où rien ne repart est aussi une fin */
const S4 = 'wc-B1 B1-F F-B2 ', O4 = 'wc-B1 B1>F F>B2 ', EP4 = 'd1=EP(B2) | - | conformes';
[
  ['by-pass jusqu\'à un regard public', S4 + 'B1-V', OK4],
  ['by-pass jusqu\'à un regard public, tout orienté', 'wc-B1 B1>F F>B2 B1>V', OK4],
  ['by-pass dessiné depuis le regard public', S4 + 'V-B1', OK4],
  ['un regard public derrière chaque boîte', S4 + 'V-B1 V2-B2', OK4],
  ['le même regard public derrière les deux boîtes', S4 + 'B2-V B1-V', 'wc=EU(B1) | - | conformes'],
  ['by-pass jusqu\'au regard public, une cuisine branchée dessus', S4 + 'B1-V cui-V', 'cui=EU(B2) ' + OK4],
  ['un regard entre la boîte 1 et le regard public, une cuisine dessus', S4 + 'B1-R cui-R R-V', 'cui=EU(B2) ' + OK4],
  ['une boîte entre la boîte 1 et le regard public, une cuisine dessus', S4 + 'B1-B3 cui-B3 B3-V', 'cui=EU(B2) ' + OK4],
  ['un bout libre sans réseau à côté du regard public', S4 + 'B1-_ B1-V', OK4],
  ['un bout libre « EP » à côté du regard public', S4 + 'B1-_/EP B1-V', OK4],
  ['un regard sans suite à côté du regard public', S4 + 'B1-R B1-V', OK4],
  ['un bout libre « EU » à la boîte 1, un regard public derrière la fosse', S4 + 'B1-_/EU B2-V', OK4],
  ['by-pass vers le regard public « À supprimer », état des lieux', S4 + 'B1-V!s', OK4],
  ['by-pass « Tronçon unitaire » jusqu\'au regard public', S4 + 'B1-V/UN', OK4],
  ['même chose, la boîte 1 unitaire', S4 + 'B1-V/UN B1=UN', OK4],
  ['bout libre « Tronçon unitaire »', S4 + 'B1-_/UN', OK4],
  ['bout libre « EU », boîtes unitaires', S4 + 'B1-_/EU B1=UN B2=UN', OK4.replace('EU', 'UN')],
  ['by-pass orienté vers un regard sans suite', S4 + 'B1>R', OK4],
  ['by-pass orienté vers un bout libre', S4 + 'B1>_', OK4],
  ['by-pass orienté vers une boîte sans réseau', S4 + 'B1>B3 B3=', OK4],
  ['by-pass et sortie de la fosse dans un même regard sans suite, sens indiqués', S4 + 'B1>R B2>R', OK4],
  ['même chose, dans un raccord', S4 + 'B1>J B2>J', OK4],
  ['même chose, le by-pass passe par un poste', S4 + 'B1>P P>R B2>R', OK4],
  ['même chose, une cuisine arrive aussi au regard', S4 + 'B1>R B2>R cui>R', 'cui=sansexu wc=EU(B2) | - | incomplet'],
  ['by-pass orienté vers un regard sans suite où une cuisine arrive', S4 + 'B1>R cui>R', 'cui=sansexu wc=EU(B2) | - | incomplet'],
  ['même chose, la cuisine sans sens', S4 + 'B1>R cui-R', 'cui=sansexu wc=EU(B2) | - | incomplet'],
  ['même chose, une boîte sans réseau au lieu du regard', S4 + 'B1>B3 cui>B3 B3=', 'cui=sansexu wc=EU(B2) | - | incomplet'],
  ['by-pass sans sens jusqu\'à un regard sans suite : à arbitrer', S4 + 'B1-R', ARB4],
  ['même chose, dessiné depuis le regard', S4 + 'R-B1', ARB4],
  ['by-pass sans sens jusqu\'à une boîte sans réseau : à arbitrer', S4 + 'B1-B3 B3=', ARB4],
  ['by-pass sans sens jusqu\'à un poste : à arbitrer', S4 + 'B1-P', ARB4],
  ['by-pass sans sens, un regard et deux branches : à arbitrer', S4 + 'B1-R R-R2 R-R3', ARB4],
  ['témoin, tuyau « EP » jusqu\'au regard public', S4 + 'B1-V/EP', NC4],
  ['témoin, by-pass « Projet » jusqu\'au regard public, état des lieux', S4 + 'B1-V!p', NC4],
  ['témoin, un regard dont l\'eau vient', S4 + 'R>B1', NC4],
  ['témoin, un regard derrière la fosse', S4 + 'B2-R', NC4],
  ['témoin, un regard public derrière la fosse seulement', S4 + 'B2-V', NC4],
  ['témoin, un regard public derrière la fosse, un by-pass sans suite', S4 + 'B1-_ B2-V', NC4],
  ['témoin, même chose, le by-pass orienté', S4 + 'B1>_ B2-V', NC4],
  ['témoin, un bout « EU » derrière la fosse, un by-pass sans suite', S4 + 'B1-_ B2-_/EU', NC4],
  ['= témoin, un collecteur derrière la fosse, un regard public à la boîte 1', S4 + 'B1-V B2-K', NC4],
  ['témoin, une autre fosse au lieu du by-pass', S4 + 'F2-B1', NC4],
  ['témoin, une salle de bain au bout du by-pass : son arrivée', S4 + 'B1-R sdb-R', 'sdb=EU*F(B2) ' + NC4],
  ['témoin, même chose, la salle de bain dans son sens', S4 + 'B1-R sdb>R', 'sdb=EU*F(B2) ' + NC4],
  ['témoin, la sortie de la fosse et une salle de bain dans un même regard', S4 + 'B2>R sdb>R', 'sdb=sansexu ' + NC4],
  ['témoin, le by-pass traverse une boîte « EP » qui a sa propre arrivée', 'wc-B1 B1>F F>B2 B1-B3 B3=EP R1>B3 B3-V', NC4],
  ['témoin, même chose, un bout libre arrive à la boîte « EP »', 'wc-B1 B1>F F>B2 B1-B3 B3=EP _>B3 B3>V', NC4],
  ['même dessin, la boîte 3 sans réseau', 'wc-B1 B1>F F>B2 B1-B3 R1>B3 B3-V', 'wc=EU(B2) | - | conformes'],
  ['témoin, un bout libre au réseau de la boîte 2 lève la fosse, même après une boîte au réseau contraire', 'd1>B1/EP B1>F/UN F>B2 B1-B3 B3>R1 B3%_/EP B1=UN B2=EP', 'd1=EP(B2) t5=EP*F(B2) | ep-fosse:t5 | non_conformes'],
  ['témoin, by-pass « Tronçon EP » jusqu\'au regard où la fosse sort', S4 + 'B1>R/EP B2>R', NC4],
  ['= témoin, un collecteur sous le regard public', S4 + 'B1-V V-K', 'wc=EU(B1) | - | conformes'],
  ['témoin, un tuyau dessiné à travers le symbole d\'une descente : rien ne finit au regard', 'wc>R d1-R d1>B1 B1-F F-B2', 'd1=EU*F(B2) wc=EU*F(B2) | ep-eu:d1, ep-fosse:d1, fosse:F | non_conformes'],
  ['témoin, un bout libre « EP » repart du regard public', S4 + 'B1>V V>_/EP', NC4],
  ['témoin, un regard public « EP » à la suite du regard public', S4 + 'B1>V V>V2 V2=EP', NC4],
  ['témoin, un tuyau « EP » repart du regard public vers un regard', S4 + 'B1>V V>R/EP', NC4],
  ['même dessin, un bout libre « EU » repart du regard public', S4 + 'B1>V V>_/EU', 'wc=EU(B2) | - | conformes'],
  ['témoin, une descente, un bout libre « EU » repart du regard public, boîtes « EP »', 'd1-B1 B1>F F>B2 B1>V V>_/EU B1=EP B2=EP', 'd1=EP*F(B2) | ep-fosse:d1 | non_conformes'],
  ['une descente, by-pass jusqu\'à un regard public, boîtes « EP »', 'd1-B1 B1-F F-B2 B1-V B1=EP B2=EP', EP4],
  ['une descente, by-pass orienté vers un bout libre, boîtes « EP »', 'd1-B1 B1-F F-B2 B1>_ B1=EP B2=EP', EP4],
  ['une descente, by-pass sans réseau ni sens, boîtes « EP » : à arbitrer', 'd1-B1 B1-F F-B2 B1-_ B1=EP B2=EP', 'd1=EP?F(B2) | ep-fosse:d1? | fosse'],
  ['témoin, une descente, tuyau « EU » jusqu\'au regard public', 'd1-B1 B1-F F-B2 B1-V/EU B1=EP B2=EP', 'd1=EP*F(B2) | ep-fosse:d1 | non_conformes'],
  ['un WC et une descente, boîtes unitaires, by-pass jusqu\'à un regard public', 'wc-B1 d1-B1 B1-F F-B2 B1-V B1=UN B2=UN', 'd1=UN(B2) wc=UN(B2) | - | conformes'],
  ['un WC et une descente, boîtes unitaires, by-pass sans réseau ni sens : à arbitrer', 'wc-B1 d1-B1 B1-F F-B2 B1-_ B1=UN B2=UN', 'd1=UN?F(B2) wc=UN?F(B2) | ep-fosse:d1?, fosse:F? | fosse'],
  /* retouches relues : le réseau contraire se lit sur l'eau qui évite les fosses, au premier regard public atteint ; ce qu'un autre tuyau apporte à ce regard ne change pas le by-pass */
  ['une boîte « EP » sur le by-pass, une arrivée orientée vers elle', O4 + 'B2>V B1-B3 B3=EP _>B3 B3>V', NC4],
  ['une boîte « EP » sur le by-pass, un autre regard va vers elle, tuyau « EU » avant la boîte 1', 'wc>B1/EU B1>F F>B2 B1-B3 B3=EP R2>B3 B3>R1', NC4],
  ['un regard public « EP », puis un regard public sans réseau', O4 + 'B1>V V=EP V>V2', NC4],
  ['un regard public « EP », d\'où repart un bout libre unitaire', O4 + 'B1>V V=EP V>_/UN', NC4],
  ['un regard public, puis un regard public « EP » où finit aussi la boîte 2 (m265 : elle y rejette)', O4 + 'B2>V2 V2=EP B1>V V>V2', 'wc=EP*F(B2) | boite-col:B2:V2, eu-ep:wc, fosse:F | non_conformes'],
  ['un regard public, puis un tuyau sans sens depuis un regard public « EP »', O4 + 'B1>V V>V2 V2=EP V3-V', NC4],
  ['un by-pass en tuyaux « EP » par trois regards jusqu\'au regard public de la boîte 2', 'wc>B1 B1>F F>B2 B2>V B1>R1/EP R1>R2/EP R2>R3/EP R3>V/EP', NC4],
  ['un WC et une cuisine, le by-pass au regard public « EP » où une descente passe aussi', 'wc>B1 cui>B1 B1>F F>B2 B2>V3 V3=EU B1>V V=EP V>V2 d1>B4 B4=EP B4>V', 'cui=EU*F(B2) d1=EP(B4) wc=EU*F(B2) | fosse:F | non_conformes'],
  ['une descente, le regard public « EU », puis un regard public sans réseau, boîtes « EP »', 'd1-B1 B1>F F>B2 B1>V V=EU V>V2 B1=EP B2=EP', 'd1=EP*F(B2) | ep-fosse:d1 | non_conformes'],
  ['un tuyau « EP » sans sens arrive d\'un autre regard au regard public : la fosse ne compte pas', O4 + 'B1>V d1-R3 R3-V/EP', 'd1=sansexu wc=EU(B2) | - | incomplet'],
  ['même dessin, le tuyau de la descente orienté, un bout libre à son regard', O4 + 'B1>V d1>R3 R3-V/EP R3-_', 'd1=sansexu wc=EU(B2) | - | incomplet'],
  ['même dessin, ce regard mène aussi à un regard public « EP »', O4 + 'B1>V V-R3/EP R3-V2 V2=EP d1-R3', 'd1=sansexu wc=EU(B2) | - | incomplet'],
  ['une descente, un tuyau « EU » arrive d\'un autre regard au regard public, boîtes « EP »', 'd1-B1 B1>F F>B2 B1>V wc-R3 R3-V/EU B1=EP B2=EP', 'd1=EP(B2) wc=sansexu | - | incomplet'],
  ['témoin, un regard public « EP »', O4 + 'B1>V V=EP', NC4],
  ['témoin, un regard public « EP », d\'où repart un bout libre', O4 + 'B1>V V=EP V>_', NC4],
  ['témoin, un tuyau « EP » sans sens du regard public à un bout libre', O4 + 'B1>V V-_/EP', NC4],
  ['témoin, un tuyau sans sens mène du regard public à un regard public « EP » où arrive une descente', O4 + 'B1>V V-V2 V2=EP d1>V2', 'd1=sansexu wc=EU*F(B2) | fosse:F | non_conformes'],
  ['témoin, même dessin, ce tuyau « EP »', O4 + 'B1>V V-V2/EP d1>V2', 'd1=sansexu wc=EU*F(B2) | fosse:F | non_conformes'],
  ['témoin, une descente menée au regard public par un tuyau « EP »', O4 + 'B1>V d1-V/EP', 'd1=sansexu wc=EU(B2) | - | incomplet'],
  ['témoin, un regard public unitaire, puis un autre', O4 + 'B1>V V=UN V>V2', OK4],
  ['témoin, un regard « EP » après le regard public', O4 + 'B1>V V>R1 R1=EP', OK4],
  ['témoin, un regard « EP » avant le regard public', O4 + 'B1>R1 R1=EP R1>V', OK4],
  ['témoin, la boîte 2 au même regard public par un tuyau « EP »', O4 + 'B2>V/EP B1>V', OK4],
  ['témoin, même dessin, ce tuyau sans sens', O4 + 'B2-V/EP B1>V', 'wc=EU(B1) | - | conformes'],
  /* avant-projet : l'ancienne fosse, à l'entrée de la boîte, ne reçoit plus rien : son tuyau n'est pas une sortie de la boîte */
  ['avant-projet, le WC mené droit à la boîte, son ancien tuyau vers la fosse « À supprimer »', 'wc-F!s F-B1 wc-B1!p', 'wc=EU(B1) | - | conformes', 'avp'],
  ['avant-projet, même dessin, un regard public après la boîte', 'wc-F!s F-B1 wc-B1!p B1-V', 'wc=EU(B1) | - | conformes', 'avp'],
  ['avant-projet, même dessin, le collecteur après la boîte', 'wc-F!s F-B1 wc-B1!p B1-K', 'wc=EU(B1) | - | conformes', 'avp'],
  ['avant-projet, même dessin, la fosse va aussi à une infiltration : son tuyau peut être une sortie de la boîte', 'wc-F!s F-B1 F-I wc-B1!p', 'wc=INF*F(B1) | eu-inf:wc, fosse:F | non_conformes', 'avp'],
  ['avant-projet, même dessin, la fosse va aussi à une autre boîte', 'wc-F!s F-B1 F-B2 wc-B1!p', 'wc=EU*F(B2) | fosse:F | non_conformes', 'avp'],
  ['avant-projet, même dessin, un raccord sur l\'ancien tuyau, son autre bout « À supprimer »', 'wc-F!s F-J:B1 J-_!s wc-B1!p', 'wc=EU(B1) | - | conformes', 'avp'],
  ['avant-projet, même dessin, l\'ancien tuyau passe par un regard « À supprimer »', 'wc-F!s F-R1:B1 R1!s wc-B1!p', 'wc=EU(B1) | - | conformes', 'avp'],
  ['avant-projet, même dessin, l\'ancien tuyau passe par un regard gardé', 'wc-F!s F-R R-B1 wc-B1!p', 'wc=EU(B1) | - | conformes', 'avp'],
  ['avant-projet, même dessin, la fosse elle-même « À supprimer »', 'wc-F!s F!s F-B1 wc-B1!p', 'wc=EU(B1) | - | conformes', 'avp'],
  ['avant-projet, l\'ancien tuyau vers la fosse part d\'un regard', 'wc-R R-F!s F-B1 R-B1!p', 'wc=EU(B1) | - | conformes', 'avp'],
  ['témoin, même dessin, état des lieux', 'wc-F!s F-B1 wc-B1!p', 'wc=EU*F(B1) | fosse:F | non_conformes'],
  ['témoin, avant-projet, une cuisine reste sur la fosse', 'wc-F!s F-B1 wc-B1!p cui-F', 'cui=EU*F(B1) wc=EU(B1) | fosse:F | non_conformes', 'avp'],
  ['témoin, avant-projet, une infiltration « Projet » après la boîte', 'wc-F!s F-B1 wc-B1!p B1-I!p', 'wc=INF(B1) | eu-inf:wc | non_conformes', 'avp'],
  ['témoin, avant-projet, la fosse après la boîte, sa suite « À supprimer »', 'wc-B1 B1-F F-I!s', 'wc=sansexu | - | incomplet', 'avp'],
  ['témoin, avant-projet, une autre boîte mène à la fosse', 'wc-F!s sdb-B2!p F-B1 B2-F', 'sdb=EU*F(B1) wc=nonrelie | fosse:F | non_conformes', 'avp'],
  /* ce que l'on supprime ailleurs, ou au-delà, ne change pas le sens d'une sortie de la boîte */
  ['témoin, avant-projet, une descente menée au puisard de la boîte, son tuyau « À supprimer »', 'wc-B1 B1-I d1-I!s', 'd1=nonrelie wc=INF(B1) | eu-inf:wc | non_conformes', 'avp'],
  ['témoin, même dessin, la descente passe par un regard', 'wc-B1 B1-I d1-R!s R-I', 'd1=nonrelie wc=INF(B1) | eu-inf:wc | non_conformes', 'avp'],
  ['témoin, même dessin, le tuyau du regard au puisard « À supprimer »', 'wc-B1 B1-I d1-R R-I!s', 'd1=sansexu wc=INF(B1) | eu-inf:wc | non_conformes', 'avp'],
  ['témoin, même dessin, une autre boîte au même puisard', 'wc-B1 sdb-B2!s B1-I B2-I B2=', 'sdb=nonrelie wc=INF(B1) | eu-inf:wc | non_conformes', 'avp'],
  ['témoin, avant-projet, la fosse après la boîte, un lave-linge de la fosse « À supprimer »', 'wc-B1 B1-F F-_/EU lav-F!s lav!s', 'wc=EU~*F(B1) | fosse:F | non_conformes', 'avp'],
  ['témoin, même dessin, une cuisine de la fosse menée à une boîte neuve', 'wc-B1 B1-F F-_/EU cui-F!s cui-B3!p B3!p B3-_/EU!p', 'cui=EU(B3) wc=EU~*F(B1) | fosse:F | non_conformes', 'avp'],
  ['témoin, avant-projet, la fosse après la boîte, puis un regard public', 'B1-F F-V cui-B1 wc-F!s', 'cui=sansexu wc=nonrelie | - | incomplet', 'avp'],
  ['témoin, même dessin, le WC mené à une boîte neuve', 'B1-F F-V cui-B1 wc-F!s wc-B2!p B2!p B2-K!p', 'cui=sansexu wc=EU(B2) | - | incomplet', 'avp'],
  ['témoin, avant-projet, un puits après la boîte, un lave-linge du regard mené à la boîte', 'wc-B1 B1-R1 R1-U1 lav-R1!s lav-B1!p', 'lav=PUITS(B1) wc=PUITS(B1) | eu-puits:lav, eu-puits:wc | non_conformes', 'avp'],
  ['témoin, même dessin en eaux pluviales', 'd1-B1 B1=EP B1-R1 R1-U1 d2-R1!s d2-I!p', 'd1=PUITS(B1) d2=INF | ep-puits:d1 | non_conformes', 'avp'],
  /* m264 : après la fosse, une seconde boîte de réseau non indiqué : la suite n'est pas finie, rien n'est dit conforme */
  ['avant-projet, la fosse après la boîte, puis une boîte au réseau non indiqué', 'wc-B1 B1-F cui-F!s cui-B1!p F-B2 B2=', 'cui=sansexu wc=sansexu | - | incomplet', 'avp'],
  ['avant-projet, même dessin, un regard entre la fosse et cette boîte', 'wc-B1 B1-F cui-F!s cui-B1!p F-R R-B2 B2=', 'cui=sansexu wc=sansexu | - | incomplet', 'avp'],
  ['avant-projet, la boîte après la fosse, puis une boîte au réseau non indiqué', 'wc-F!s F-B1 wc-B1!p F-B2 B2=', 'wc=sansexu | - | incomplet', 'avp'],
  ['témoin, même dessin, cette boîte au réseau EU', 'wc-B1 B1-F cui-F!s cui-B1!p F-B2', 'cui=EU*F(B2) wc=EU*F(B2) | fosse:F | non_conformes', 'avp'],
].forEach(cas('m264'));
/* m265 (Q61 a du 23 déc. 2026 : ce qui est dessiné après la boîte) : une boîte « EU » suivie d'un regard public « EP », ou d'où part un tuyau « EP », est branchée sur
   le mauvais réseau, et ses eaux usées vont à l'EP ; l'inverse aussi. Sont lus : la fiche du regard public, sinon ce qui en repart, sinon la boîte traversée avant lui ;
   deux indications contraires ne changent rien, le voisin non plus. Une fosse comptée, un by-pass, un puits, un drain, un collecteur dessiné restent comme avant. Les témoins
   marqués « question » attendent la réponse à une question posée au formulaire le 2 janv. 2027 : ils disent ce que l'application fait aujourd'hui */
[
  ['WC, boîte « EU », regard public « EP »', 'wc-B1 B1=EU B1-V V=EP', 'wc=EP(B1) | boite-col:B1:V, eu-ep:wc | non_conformes'],
  ['même dessin, avant-projet', 'wc-B1 B1=EU B1-V V=EP', 'wc=EP(B1) | boite-col:B1:V, eu-ep:wc | non_conformes', 'avp'],
  ['regard public d\'où part un tuyau « EP » laissé libre', 'wc-B1 B1>V V>_/EP', 'wc=EP~(B1) | boite-col:B1:V, eu-ep:wc | non_conformes'],
  ['même tuyau, sans sens', 'wc-B1 B1-V V-_/EP', 'wc=EP~(B1) | boite-col:B1:V, eu-ep:wc | non_conformes'],
  ['boîte « EP » traversée avant le regard public', 'wc-B1 B1-B3 B3=EP R1>B3 B3-V', 'wc=EP(B1) | boite-col:B1:V, eu-ep:wc | non_conformes'],
  ['deux regards publics, le second « EP »', 'wc-B1 B1-V V>V2 V2=EP', 'wc=EP(B1) | boite-col:B1:V, eu-ep:wc | non_conformes'],
  ['un regard entre la boîte et le regard public « EP »', 'wc-B1 B1-R1 R1-V V=EP', 'wc=EP(B1) | boite-col:B1:V, eu-ep:wc | non_conformes'],
  ['l\'inverse : descente, boîte « EP », regard public « EU »', 'd1-B1 B1=EP B1-V V=EU', 'd1=EU(B1) | boite-col:B1:V, ep-eu:d1 | non_conformes'],
  ['l\'inverse : tuyau « EU » qui repart du regard public', 'd1-B1 B1=EP B1-V V>_/EU', 'd1=EU~(B1) | boite-col:B1:V, ep-eu:d1 | non_conformes'],
  ['boîte au mauvais réseau, regard public au bon (WC)', 'wc-B1 B1=EP B1-V V=EU', 'wc=EU(B1) | boite-col:B1:V | non_conformes'],
  ['boîte au mauvais réseau, regard public au bon (descente)', 'd1-B1 B1=EU B1-V V=EP', 'd1=EP(B1) | boite-col:B1:V | non_conformes'],
  ['deux branchements au même regard public « EP »', 'wc-B1 B1-V d1-B2 B2=EP B2-V V=EP', 'd1=EP(B2) wc=EP(B1) | boite-col:B1:V, eu-ep:wc | non_conformes'],
  ['deux branchements au même regard public « EU »', 'wc-B1 B1-V d1-B2 B2=EP B2-V V=EU', 'd1=EU(B2) wc=EU(B1) | boite-col:B2:V, ep-eu:d1 | non_conformes'],
  ['deux branchements croisés', 'wc-B1 B1-V V=EP d1-B2 B2=EP B2-V2 V2=EU', 'd1=EU(B2) wc=EP(B1) | boite-col:B1:V, boite-col:B2:V2, ep-eu:d1, eu-ep:wc | non_conformes'],
  ['by-pass derrière la boîte, regard public « EP » : pas de fosse comptée', 'wc-B1 B1>F F>B2 B1>B2 B2>V V=EP', 'wc=EP(B1) | boite-col:B1:V, boite-col:B2:V, eu-ep:wc | non_conformes'],
  ['ancienne fosse en service, regard public « EP » : la fosse reste dite', 'wc-B1 B1>F F>B2 B2>V V=EP', 'wc=EP*F(B2) | boite-col:B2:V, eu-ep:wc, fosse:F | non_conformes'],
  ['fosse et deux boîtes : jamais « multiple », la fosse reste dite', 'wc-F F-R1 R1-B1 R1-B2 B1-V V=EP', 'wc=EU*F(B1) | boite-col:B1:V, fosse:F | non_conformes'],
  ['deux boîtes, une seule vers le regard public « EP »', 'wc-R1 R1-B1 R1-B2 B1-V V=EP', 'wc=EU(B1) | boite-col:B1:V | non_conformes'],
  ['deux sorties de réseaux différents', 'wc-B1 B1>V V=EP B1>V2 V2=EU', 'wc=EU(B1) | boite-col:B1:V | non_conformes'],
  ['trop-plein d\'un puisard vers une boîte « EP », regard public « EU »', 'd1-I1 I1-B1 B1=EP B1-V V=EU', 'd1=INF | boite-col:B1:V, ep-eu:d1 | non_conformes'],
  ['boîte sans appareil, au regard public « EU » d\'un autre branchement : jugée comme seule', 'wc-B1 B1-V V=EU B2=EP B2-V', 'wc=EU(B1) | boite-col:B2:V | non_conformes'],
  ['avant-projet, sortie neuve vers le réseau EU, l\'ancienne vers « EP » pas encore « À supprimer »', 'wc-B1 B1-V V=EP B1-V2!p V2=EU', 'wc=EU(B1) | boite-col:B1:V | non_conformes', 'avp'],
  ['un second WC au regard public « EP »', 'wc-B1 B1-V V=EP wc2-V', 'wc=EP(B1) wc2=EP(B1) | boite-col:B1:V, eu-ep:wc, eu-ep:wc2 | non_conformes'],
  ['témoin, regard public sans réseau', 'wc-B1 B1-V', 'wc=EU(B1) | - | conformes'],
  ['témoin, regard public « EU »', 'wc-B1 B1-V V=EU', 'wc=EU(B1) | - | conformes'],
  ['témoin, regard public « Unitaire » (question du 2 janv. 2027)', 'wc-B1 B1-V V=UN', 'wc=EU(B1) | - | conformes'],
  ['témoin, regard public « EP » suivi d\'un collecteur EU : le collecteur compte', 'wc-B1 B1-V V=EP V-K', 'wc=EU(B1) | - | conformes'],
  ['témoin, collecteur EP après la boîte (m251)', 'wc-B1 B1-V V-E', 'wc=EP(B1) | boite-col:B1:CE, eu-ep:wc | non_conformes'],
  ['témoin, regard public « EP » d\'où part un tuyau « EU »', 'wc-B1 B1>V V=EP V>_/EU', 'wc=EU(B1) | - | conformes'],
  ['témoin, regard public « EU » d\'où part un tuyau « EP » (question du 2 janv. 2027)', 'wc-B1 B1>V V=EU V>_/EP', 'wc=EU(B1) | - | conformes'],
  ['témoin, tuyau « EP » entre la boîte et un regard public sans réseau (question du 2 janv. 2027)', 'wc-B1 B1>V/EP', 'wc=EU(B1) | - | conformes'],
  ['témoin, tuyau « EP » laissé libre après la boîte (question du 2 janv. 2027)', 'wc-B1 B1>_/EP', 'wc=EU(B1) | - | conformes'],
  ['témoin, boîte « EP » que rien ne suit, après la boîte « EU » (question du 2 janv. 2027)', 'wc-B1 B1>B3 B3=EP', 'wc=EU(B1) | - | conformes'],
  ['témoin, sans boîte, regard public « EP » : à compléter', 'wc-V V=EP', 'wc=sansexu | - | incomplet'],
  ['témoin, boîte sans réseau, regard public « EP » : à compléter', 'wc-B1 B1= B1-V V=EP', 'wc=sansexu | - | incomplet'],
  ['témoin, branchement du voisin en EP au même regard public sans réseau', 'wc-B1 B1-V d1-B2 B2=EP B2-V', 'd1=EP(B2) wc=EU(B1) | - | conformes'],
  ['témoin, un tuyau « EP » du voisin arrive au regard public', 'wc-B1 B1-V d1-V/EP', 'd1=EU(B1) wc=EU(B1) | ep-eu:d1 | non_conformes'],
  ['témoin, drain de la boîte « EP », regard public « EU »', 'd1-B1 B1=EP B1~I1 B1-V V=EU', 'd1=DISP(B1) | - | conformes'],
  ['témoin, puits après le regard public « EP » (Q15 a du 12 déc. 2026)', 'wc-B1 B1-V V=EP V-U1', 'wc=PUITS(B1) | eu-puits:wc | non_conformes'],
  ['témoin, boîte unitaire, regard public « EP » (question du 2 janv. 2027)', 'wc-B1 B1=UN B1-V V=EP', 'wc=UN(B1) | - | conformes'],
  ['témoin, tuyau tracé du regard public vers la boîte', 'wc-B1 V>B1 V=EP', 'wc=EU(B1) | - | conformes'],
  ['témoin, ancienne sortie « À supprimer » : avant-projet', 'wc-B1 B1-V!s V=EP B1-V2!p V2=EU', 'wc=EU(B1) | - | conformes', 'avp'],
  /* reprise (relectures) : un collecteur ou un exutoire dessiné plus loin gagne aussi pour une boîte sans appareil ; le trop-plein suit la même règle que le reste */
  ['boîte sans appareil, regard public « EP » partagé qui mène au collecteur EU : le collecteur compte', 'wc-B1 B1-V V=EP V-K B2-V', 'wc=EU(B1) | - | conformes'],
  ['même dessin, boîte sans appareil par un regard', 'wc-B1 B1-V V=EP V-K B2-R2 R2-V', 'wc=EU(B1) | - | conformes'],
  ['boîte sans appareil, regard public partagé qui mène au collecteur unitaire', 'wc-B1 B1-V V-N B2=EP B2-V V=EU', 'wc=multiple(B1) | - | incomplet'],
  ['boîte sans appareil, regard public partagé qui mène à un puisard', 'd1-B1 B1=EP B1-V V=EU V-I1 B2=EP B2-V', 'd1=multiple(B2) | - | incomplet'],
  ['témoin, même dessin, collecteur de l\'autre réseau : la boîte y rejette', 'wc-B1 B1-V V-K B2=EP B2-V V=EU', 'wc=EU(B1) | boite-col:B2:CK | non_conformes'],
  ['témoin, collecteur avant la seconde boîte, pas après elle', 'wc-B1 B1-K B1-B2 B2-V V=EP', 'wc=EU(B1) | boite-col:B2:V | non_conformes'],
  ['trop-plein du puisard d\'un voisin au même regard public « EP » : il n\'est pas au-delà, la boîte y rejette', 'wc-B1 B1-V V=EP d1-I1 I1-V', 'd1=INF wc=EP(B1) | boite-col:B1:V, eu-ep:wc | non_conformes'],
  ['même dessin, drain d\'infiltration du voisin', 'wc-B1 B1-V V=EP d1-R1 R1~R2 R2-V', 'd1=DISP(B1) wc=EP(B1) | boite-col:B1:V, eu-ep:wc | non_conformes'],
  ['trop-plein d\'un puisard vers deux boîtes « EP », une seule au regard public « EU » : la boîte seule', 'd1-I1 I1-B1 I1-B2 B1=EP B2=EP B1-V V=EU', 'd1=INF | boite-col:B1:V | non_conformes'],
  ['deux boîtes « EP » au-delà d\'un drain d\'infiltration, une seule au regard public « EU »', 'd1-R1 R1~R2 R2-B1 R2-B2 B1=EP B2=EP B1-V V=EU', 'd1=DISP(B1) | boite-col:B1:V | non_conformes'],
  ['témoin, trop-plein vers deux boîtes « EP », chacune à un regard public « EU »', 'd1-I1 I1-B1 I1-B2 B1=EP B2=EP B1-V V=EU B2-V2 V2=EU', 'd1=INF | boite-col:B1:V, boite-col:B2:V2, ep-eu:d1 | non_conformes'],
].forEach(cas('m265'));
/* une boîte où aucune eau n'arrive garde ses seules sorties et reste l'exutoire de son réseau, comme avant m260 (an.dist : sens proposé pour un clapet) */
{ const di = VC.analyser(doc(reseau('B1>F B1>B2')), 'edl').dist; R.ok(di.B1 === 0 && di.F === 1, 'm260 boîte où aucune eau n\'arrive : distance ' + di.B1 + ', la fosse après elle ' + di.F); }
R.fin();
