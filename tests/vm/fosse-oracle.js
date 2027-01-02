// Fosse septique désignée, comparée à un oracle par force brute (sans navigateur ; croquis aléatoires fictifs, 12 rue Fictive,
// Ville-Exemple) : un WC, des regards et des fosses reliés par des tuyaux droits (quelques-uns orientés), une ou deux boîtes EU.
// Règle du 6 novembre 2026 : une fosse compte quand l'eau ne peut pas l'éviter (elle est sur tout chemin vers chaque exutoire) ; sinon,
// quand l'eau ne peut éviter toutes les fosses à la fois (fosses en parallèle), une fosse d'un chemin qui en traverse le moins ; la plus
// éloignée de la source d'abord, puis l'ordre des noms. L'oracle énumère les chemins simples (un exutoire n'est pas traversé, un tronçon
// orienté ne se remonte pas) et doit désigner la même fosse que l'analyse. m251 (Q61 a) : une boîte qu'une fosse suit n'est plus un
// exutoire, l'eau la traverse et ne la quitte que par ses sorties ; l'analyse n'a d'exutoire que là où l'oracle en trouve un. m260 : une fosse
// contournée avant la boîte n'est pas une suite, et la boîte se quitte comme si son réseau n'était pas indiqué quand son eau évite ainsi la
// fosse qui la suit. Collecteur non dessiné (croquisLibre : bouts libres) : l'eau qui ne finit que dans des boîtes, après une fosse, se juge
// vers les bouts libres « EU », comme si aucune boîte n'avait de réseau indiqué ; l'analyse dit la même fosse, comptée ou à arbitrer.
// usage : node tests/vm/fosse-oracle.js [n=3000] [graine=7] [-v] [--app=<dossier>]
'use strict';
const {charger, doc, copie, rapport} = require('./charger.js');
const {V} = charger(), R = rapport('fosse-oracle');
const args = process.argv.slice(2).filter(x => !/^-/.test(x)), N = +(args[0] || 3000);
let graine = +(args[1] || 7);
const rnd = () => { graine = (Math.imul(graine, 1103515245) + 12345) >>> 0; return graine / 4294967296; };

/* croquis aléatoire : ids, types, tuyaux [a, b, sens] (sens 1 : de a vers b ; -1 : de b vers a) */
function croquis(){
  const typ = {s: 'wc'}, o = [['s', 'wc', 0, 20]], ids = ['s'];
  const ajoute = (id, t, x, y, p) => { ids.push(id); typ[id] = t; o.push([id, t, x, y, p]); };
  const nR = 3 + Math.floor(rnd() * 4), nF = 1 + Math.floor(rnd() * 4), nB = 1 + Math.floor(rnd() * 2);
  for (let i = 0; i < nR; i++) ajoute('R' + i, 'regard', rnd() * 20, rnd() * 18);
  for (let i = 0; i < nF; i++) ajoute('F' + i, 'fosse', rnd() * 20, rnd() * 18);
  for (let i = 0; i < nB; i++) ajoute('B' + i, 'boite', rnd() * 20, -2 - i, {res: 'EU'});
  const E = [['s', 'R0', 0]], vu = {'s|R0': true}, nE = ids.length + Math.floor(rnd() * ids.length);
  for (let k = 1; k < nE; k++){
    const a = ids[1 + Math.floor(rnd() * (ids.length - 1))], b = ids[1 + Math.floor(rnd() * (ids.length - 1))];
    if (a === b || vu[a + '|' + b] || vu[b + '|' + a] || (typ[a] === 'boite' && typ[b] === 'boite')) continue;
    vu[a + '|' + b] = true; E.push([a, b, rnd() < 0.15 ? (rnd() < 0.5 ? 1 : -1) : 0]);
  }
  return {typ, ids, E, d: doc({o, l: E.map(([a, b, s], k) => ['L' + k, 'tr', '', '', [a, b], s])})};
}
/* voisins où l'eau va depuis n. sv : boîtes traversées, chacune avec les rangs des tuyaux qui la quittent ; sv.seules : ceux par où aucune eau ne lui
   arrive, qui ne se prennent pas à l'envers sans sens (sauf ouvert) */
function suite(E, sv, n, ouvert){
  const out = []; E.forEach(([a, b, s], k) => { const u = a === n && s !== -1 ? b : b === n && s !== 1 ? a : null;
    if (u && !(sv[n] && sv[n].indexOf(k) < 0) && !(!ouvert && !s && sv.seules && (sv.seules[u] || []).indexOf(k) >= 0)) out.push(u); }); return out;
}
/* petit réseau de boîtes « EU », de fosses et de regards, un à trois bouts libres (« Tronçon EU » le plus souvent), aucun collecteur ; pub : regards
   publics à la place de plus de la moitié des bouts, bouts le plus souvent sans réseau, et parfois un regard Q où deux tuyaux
   arrivent, le plus souvent dans leur sens */
function croquisLibre(pub){
  const typ = {s: 'wc'}, o = [['s', 'wc', 0, 20]], ids = ['s'], E = [], vu = {}, au = n => Math.floor(rnd() * n), sens = () => rnd() < 0.3 ? 1 : 0;
  [['B', 'boite', 1 + au(3)], ['F', 'fosse', 1 + au(2)], ['R', 'regard', au(3)]].forEach(([c, t, n]) => { for (let i = 0; i < n; i++){ typ[c + i] = t; ids.push(c + i); o.push([c + i, t, rnd() * 20, rnd() * 18, t === 'boite' ? {res: 'EU'} : {}]); } });
  const N = ids.slice(1).sort(() => rnd() - 0.5), met = (a, b) => { if (a !== b && !vu[a + '|' + b] && !vu[b + '|' + a]){ vu[a + '|' + b] = true; E.push([a, b, sens()]); } };
  met('s', N[0]); for (let i = 1; i < N.length; i++) met(N[au(i)], N[i]); for (let i = au(4); i > 0; i--) met(N[au(N.length)], N[au(N.length)]);
  for (let i = 0, n = 1 + au(3); i < n; i++){ typ['x' + i] = 'bout'; ids.push('x' + i); E.push([N[au(N.length)], 'x' + i, sens(), rnd() < (pub ? 0.15 : 0.85) ? 'EU' : rnd() < (pub ? 0.25 : 0.5) ? (pub && rnd() < 0.6 ? 'UN' : 'EP') : '']);
    if (pub && rnd() < 0.6){ typ['x' + i] = 'pub'; o.push(['x' + i, 'regard_pub', 30 + 3 * i, 10]); } }
  if (pub && rnd() < 0.4){ typ.Q = 'regard'; ids.push('Q'); o.push(['Q', 'regard', 45, 5]); if (rnd() < 0.5) for (let k = E.length - 1; k >= 0 && /^x/.test(E[k][1]); k--) E.pop(); [0, 1].forEach(() => met(N[au(N.length)], 'Q')); E.forEach(e => { if (e[1] === 'Q' && rnd() < 0.8) e[2] = 1; }); }
  return {typ, ids, E, d: doc({o, l: E.map(([a, b, s, res], k) => ['L' + k, 'tr', res || '', '', [a, typ[b] === 'bout' ? [30 + 3 * k, 10] : b], s])})};
}

/* m251 : boîtes suivies d'une fosse, chacune avec les rangs des tuyaux par où l'eau la quitte. Elle est suivie si une sortie mène à une fosse
   sans repasser par la boîte (les autres boîtes sont traversées, sans les quitter par une pièce qui leur amène l'eau : arr) ; la sortie part
   d'elle, ou elle est sans sens et l'eau du WC ne peut pas lui arriver par elle. À défaut, un tuyau sans sens par où cette eau n'arrive qu'en
   passant par l'autre boîte, si un autre tuyau en amène. L'eau prend alors ces sorties, et tout tuyau par où celle du WC ne peut pas arriver.
   m260 : par une arrivée, une fosse contournée avant la boîte n'est pas une suite : l'eau du WC atteint la boîte sans aucune fosse, ou entre dans
   celle-ci par un voisin et va de là à la boîte sans lui */
function suivies({typ, ids, E}){
  const boite = n => typ[n] === 'boite', out = {}, F = ids.filter(n => typ[n] === 'fosse'), amenes = {}; Object.defineProperty(out, 'seules', {value: {}});
  const va = (a, sans, arret) => { const v = {[a]: true}, f = [a]; while (f.length){ const n = f.shift(); if (arret && n !== a && boite(n)) continue; E.forEach(([x, y, s]) => { [[x, y, -1], [y, x, 1]].forEach(([d, u, contre]) => { if (d === n && s !== contre && [].concat(sans).indexOf(u) < 0 && !v[u]){ v[u] = true; f.push(u); } }); }); } return v; };
  const contournee = (n, b) => !!va('s', F)[b] && E.some(([x, y, s]) => [[x, y, -1], [y, x, 1]].some(([u, z, contre]) => z === n && s !== contre && u !== b && va('s', [b, n])[u] && va(n, u)[b]));
  /* arrivées directes de chaque boîte : tuyau orienté vers elle, ou sans sens et l'eau du WC y vient sans passer par une autre boîte ; mene :
     marche qui ne quitte pas une boîte par là */
  const arr = {}; ids.filter(boite).forEach(b => { arr[b] = {}; const droit = va('s', b, true); E.forEach(([x, y, s], k) => { const u = x === b ? y : y === b ? x : null; if (u && (s === (x === b ? -1 : 1) || !s && droit[u] && !boite(u))) arr[b][k] = true; }); });
  const mene = (a, sans) => { const v = {[a]: true}, f = [a]; while (f.length){ const n = f.shift(); E.forEach(([x, y, s], k) => { if (arr[n] && arr[n][k]) return; [[x, y, -1], [y, x, 1]].forEach(([d, u, contre]) => { if (d === n && s !== contre && u !== sans && !v[u]){ v[u] = true; f.push(u); } }); }); } return v; };
  ids.filter(boite).forEach(b => {
    const eau = va('s', b), droit = va('s', b, true), bouts = [];
    E.forEach(([x, y, s], k) => { const u = x === b ? y : y === b ? x : null; if (!u) return; const vers = s === (x === b ? -1 : 1);
      const amene = vers || !s && !!eau[u]; bouts.push({k, vers, amene, droit: !!droit[u] && !boite(u), fosse: Object.keys(mene(u, b)).some(n => typ[n] === 'fosse' && !(amene && contournee(n, b)))}); });
    amenes[b] = bouts.filter(q => q.amene).map(q => q.k);
    const E0 = bouts.filter(q => !q.amene && q.fosse), E1 = bouts.filter(q => q.amene && !q.vers && !q.droit && q.fosse && bouts.some(z => z !== q && z.amene)), S = E0.length ? E0 : E1;
    if (S.length){ out[b] = S.concat(bouts.filter(q => !q.amene)).map(q => q.k); out.seules[b] = bouts.filter(q => !q.amene).map(q => q.k); }
  });
  /* m260 : boîte suivie dont l'eau rencontre une fosse (ouvert : même après une boîte où elle n'entre pas) et n'atteint sans elle aucune boîte
     exutoire : elle se quitte comme si son réseau n'était pas indiqué (aussi par une arrivée, si une autre lui amène de l'eau) quand elle en
     atteint une ainsi, et par les seules arrivées qui y mènent sans fosse ; ou quand elle atteint ainsi un bout libre de plus sans fosse, et
     aucune boîte exutoire, ou ce bout au réseau des boîtes (« EU ») ; toutes à la fois à chaque tour */
  const eau = (b, so, sauf, ouvert) => { const sv = Object.assign({}, out, {[b]: so, seules: out.seules}), v = {[b]: true}, f = [b];
    while (f.length){ const n = f.shift(); if (boite(n) && !sv[n]) continue; suite(E, sv, n, ouvert).forEach(u => { if (sauf.indexOf(u) < 0 && !v[u]){ v[u] = true; f.push(u); } }); } return Object.keys(v); };
  const finit = v => v.some(n => boite(n) && !out[n]), reprises = b => amenes[b].length > 1 ? amenes[b] : [];
  for (let aj = [0]; aj.length; aj.forEach(([b, so]) => { out[b] = so; })){
    aj = Object.keys(out).filter(b => { const x = out[b], tout = x.concat(reprises(b)), v = eau(b, tout, F), w = eau(b, x, F); if (finit(w) || !eau(b, x, [], true).some(n => typ[n] === 'fosse')) return false;
      const sec = !finit(eau(b, tout, []));
      return finit(v) || v.some(n => typ[n] === 'bout' && w.indexOf(n) < 0 && (sec || E.some(e => e[1] === n && e[3] === 'EU'))); })
      .map(b => { const U = reprises(b).filter(k => finit(eau(b, [k], F))); return [b, out[b].concat(U.length ? U : reprises(b))]; });
  }
  return out;
}
/* fosse désignée d'après tous les chemins simples du WC vers les boîtes (ou les bouts libres donnés, vers) ; null : l'eau peut éviter toutes les fosses (ou aucune boîte) */
function oracle({typ, ids, E}, sv, vers){
  const term = n => vers ? vers.indexOf(n) >= 0 : typ[n] === 'boite' && !sv[n], estF = n => typ[n] === 'fosse';
  const suiv = n => n !== 's' && term(n) ? [] : suite(E, sv, n);
  const atteint = sauf => { const v = {s: true}, f = ['s']; while (f.length){ const n = f.shift(); suiv(n).forEach(u => { if (!v[u] && u !== sauf){ v[u] = true; f.push(u); } }); } return v; };
  const tous = atteint(null), cibles = ids.filter(n => term(n) && tous[n]); if (!cibles.length) return {sans: true};
  const dist = {s: 0}, f = ['s']; while (f.length){ const n = f.shift(); suiv(n).forEach(u => { if (dist[u] === undefined){ dist[u] = dist[n] + 1; f.push(u); } }); }
  const tri = a => a.sort((x, y) => (dist[y] - dist[x]) || (x < y ? -1 : x > y ? 1 : 0))[0] || null;
  const fosses = ids.filter(n => estF(n) && tous[n]);
  /* sur tout chemin vers chaque boîte : sans elle, aucune boîte n'est atteinte */
  const partout = fosses.filter(x => { const v = atteint(x); return cibles.every(t => !v[t]); });
  if (partout.length) return {fosse: tri(partout)};
  let kmin = Infinity, sur = {};
  (function dfs(n, vu, k, pile){
    if (n !== 's' && term(n)){ if (k < kmin){ kmin = k; sur = {}; } if (k === kmin) pile.forEach(x => { if (estF(x)) sur[x] = true; }); return; }
    suiv(n).forEach(u => { if (vu[u]) return; vu[u] = true; pile.push(u); dfs(u, vu, k + (estF(u) ? 1 : 0), pile); pile.pop(); delete vu[u]; });
  })('s', {s: true}, 0, []);
  return kmin >= 1 && kmin < Infinity ? {fosse: tri(Object.keys(sur)), repli: true} : {fosse: null};
}
/* ce que l'eau du WC atteint : distance de chaque nœud ; sv : boîtes traversées, chacune avec ses sorties ; sauf : nœuds évités */
function dist({typ, E}, sv, sauf){
  const d = {s: 0}, f = ['s'];
  while (f.length){ const n = f.shift(); if (typ[n] !== 'boite' || sv[n]) suite(E, sv, n).forEach(u => { if (d[u] === undefined && sauf.indexOf(u) < 0){ d[u] = d[n] + 1; f.push(u); } }); }
  return d;
}
/* fosse vers les bouts libres bs : comptée, ou à arbitrer quand l'eau ne l'évite que vers des bouts qui peuvent être des arrivées (en remontant de
   ceux-ci, par des tuyaux sans sens d'un plus court chemin, un nœud réunit trois tuyaux ou plus avant le WC ; jamais un regard public) */
function versBouts(g, sv, bs){
  const d = dist(g, sv, []), deg = n => g.E.filter(([a, b]) => a === n || b === n).length, f = oracle(g, sv, bs).fosse, par = bs.map(b => oracle(g, sv, [b]).fosse);
  const arrivee = e => { const vus = {[e]: true}, q = [e]; while (q.length){ const n = q.shift(); for (const [a, b, s] of g.E){ const u = a === n ? b : b === n ? a : null; if (!u || s || u === 's' || d[u] !== d[n] - 1 || vus[u]) continue; if (deg(u) > 2) return true; vus[u] = true; q.push(u); } } return false; };
  if (f || !par.some(Boolean) || !par.every((x, i) => x || g.typ[bs[i]] !== 'pub' && arrivee(bs[i]))) return {fosse: f, douteuse: null};
  return {fosse: null, douteuse: oracle(g, sv, bs.filter((b, i) => par[i])).fosse || par.filter(Boolean).sort((x, y) => d[y] - d[x] || (x < y ? -1 : 1))[0]};
}
/* croquis à bouts libres : null quand aucun réseau n'est établi (aucun bout indiqué atteint, ou des réseaux différents) */
function oracleLibre(g){
  const sv = suivies(g), att = oracle(g, sv), F = g.ids.filter(n => g.typ[n] === 'fosse'), res = {}; g.E.forEach(e => { res[e[1]] = e[3]; });
  const bouts = S => { const d = dist(g, S, []), L = g.ids.filter(n => g.typ[n] === 'bout' && d[n] !== undefined && res[n]); return L.every(b => res[b] === res[L[0]]) ? L : []; };
  if (att.sans){ const L = bouts(sv); return L.length ? versBouts(g, sv, L) : null; }
  const S0 = {}, w = dist(g, sv, F); g.ids.forEach(n => { if (g.typ[n] === 'boite') S0[n] = g.E.map((e, k) => k); });
  const passe = att.fosse && Object.keys(sv).some(b => w[b] !== undefined), d0 = dist(g, S0, []), ici = g.ids.filter(n => d0[n] !== undefined);
  /* m264 : un regard public atteint sans fosse la lève, sauf au bout d'un tuyau « EP » ; ni regard public ni bout au réseau indiqué : le regard ou le
     bout sans réseau où l'eau qui évite les fosses s'arrête, à côté des boîtes où la fosse mène ; un bout « UN » convient comme un bout « EU ». L'eau
     s'arrête à un regard d'un seul tuyau, ou d'où rien ne repart : chaque tuyau y vient dans son sens */
  const arret = n => { const T = g.E.filter(([a, b]) => a === n || b === n); return T.length === 1 || T.every(([a, b, s]) => b === n ? s === 1 : s === -1); };
  const nets = ici.filter(n => g.typ[n] === 'bout' && res[n]), pubs = ici.filter(n => g.typ[n] === 'pub');
  if (passe && pubs.some(n => res[n] !== 'EP' && !oracle(g, S0, [n]).fosse)) return {fosse: null, douteuse: null, leve: true, pub: true};
  const sec = dist(g, S0, F), muets = ici.filter(n => sec[n] !== undefined && (g.typ[n] === 'bout' || g.typ[n] === 'regard' && arret(n))), muet = !nets.length && !pubs.length && muets.length;
  const L = !passe || nets.some(n => res[n] === 'EP') ? [] : muet ? muets.concat(ici.filter(n => g.typ[n] === 'boite' && !sv[n])) : nets;
  const z = L.length ? versBouts(g, S0, L) : null;
  return z && !z.fosse ? {fosse: null, douteuse: z.douteuse, leve: true, muet: !!muet, commun: !!muet && muets.some(n => n === 'Q' && !oracle(g, S0, [n]).fosse)} : {fosse: att.fosse, douteuse: null, repli: att.repli};
}

let vus = 0, replis = 0, avecSuite = 0, muets = 0, ecarts = [], etats = [];
for (let i = 0; i < N; i++){
  const g = croquis(), an = V.analyser(copie(g.d), 'edl'), r = an.resObj.s;
  const sv = suivies(g), att = oracle(g, sv), z = att.sans ? att : oracleLibre(g);
  if (!r || (r.etat === 'ok') === !!att.sans) etats.push('croquis ' + i + ' : analyse ' + (r && r.etat) + ', oracle ' + (att.sans ? 'aucun exutoire' : 'un exutoire') + ' ; tuyaux ' + JSON.stringify(g.E));
  if (!r || r.etat !== 'ok' || att.sans) continue;
  vus++; if (att.repli) replis++; if (Object.keys(sv).length) avecSuite++;
  if (z.muet) muets++;
  if ((r.fosse || null) !== z.fosse || (r.fosseDouteuse || null) !== z.douteuse) ecarts.push('croquis ' + i + ' : analyse ' + r.fosse + ' ' + r.fosseDouteuse + ', oracle ' + z.fosse + ' ' + z.douteuse + ' ; tuyaux ' + JSON.stringify(g.E));
}
R.ok(!ecarts.length, 'fosse désignée identique à l\'oracle sur ' + vus + ' croquis' + (ecarts.length ? ' : ' + ecarts.length + ' écarts, dont ' + ecarts.slice(0, 3).join(' | ') : ''));
R.ok(!etats.length && avecSuite >= 100, 'm251 : un exutoire atteint là où l\'oracle en trouve un, boîtes suivies d\'une fosse traversées (' + N + ' croquis, dont ' + avecSuite + ' avec une boîte suivie et un exutoire)'
  + (etats.length ? ' : ' + etats.length + ' écarts, dont ' + etats.slice(0, 3).join(' | ') : ''));
R.ok(replis >= 20, 'fosses en parallèle (l\'eau ne peut les éviter toutes à la fois) : ' + replis + ' croquis');
[0, 1].forEach(pub => { let n = 0, leves = 0, doutes = 0, muets = 0, pubs = 0, communs = 0; const ec = [];
  for (let i = 0; i < 2 * N; i++){
    const g = croquisLibre(pub), r = V.analyser(copie(g.d), 'edl').resObj.s, z = oracleLibre(g); if (z ? r.etat !== 'ok' : r.etat === 'ok') ec.push('croquis ' + i + ' : analyse ' + r.etat + ' ; tuyaux ' + JSON.stringify(g.E)); if (!z || r.etat !== 'ok') continue;
    n++; if (z.leve) leves++; if (z.douteuse) doutes++; if (z.muet) muets++; if (z.leve && z.pub) pubs++; if (z.commun) communs++;
    if ((r.fosse || null) !== z.fosse || (r.fosseDouteuse || null) !== z.douteuse) ec.push('croquis ' + i + ' : analyse ' + r.fosse + ' ' + r.fosseDouteuse + ', oracle ' + z.fosse + ' ' + z.douteuse + ' ; tuyaux ' + JSON.stringify(g.E));
  }
  R.ok(!ec.length && (pub ? pubs >= 50 && muets >= 10 && communs >= 10 : leves >= 50 && doutes >= 50), (pub ? 'm264 : collecteur non dessiné, regards publics et fins sans réseau' : 'm260 : collecteur non dessiné, bouts libres') + ' : même fosse que l\'oracle sur ' + n
    + ' croquis, dont ' + leves + ' où l\'eau évite la fosse d\'avant une boîte sans suite' + (pub ? ' (regard public : ' + pubs + ' ; fin sans réseau : ' + muets + ', dont un regard d\'où rien ne repart : ' + communs + ')' : '') + ', et ' + doutes + ' où la fosse est à arbitrer'
    + (ec.length ? ' : ' + ec.length + ' écarts, dont ' + ec.slice(0, 3).join(' | ') : '')); });
R.fin();
