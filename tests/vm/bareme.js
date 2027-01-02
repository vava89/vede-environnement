// m204 (souhait 13, correctif 13.2 ; D2, D3 et D6, scénarios 13.2 n° 1 et 2 de .claude/conception-bareme.md ; Q15 a, réponse du 12 déc.
// 2026) : nature des anomalies types, sans navigateur. Le code est celui d'index.html (norm, NC_MOTIFS, anomNC, SEEDS et le bloc de
// nomCleApp à natureType), extrait comme regleApp (tests/vm/rejets.js) extrait anomNC ; VCroquis n'y entre pas : la nature d'un type se
// lit sans le module du croquis (croquis absent), comme croquis activé ou désactivé.
// b1 : les 56 anomalies types d'origine (SEEDS) : n° 9, 10 et 26 en réserve, les 53 autres non conformes ; seuls les n° 7 et 8 verrouillés.
// b2 : verrou de la descente non visitable (NC quel que soit le réseau, même réglée en réserve ou à arbitrer) : SEEDS 7 et 8, pluriel,
//      « Desc. » et « arr. », « : non visitable », « non-visitable », ordre inverse, « avant visitable ; arrière non visitable », point
//      entre les deux ; « visitable » seul, « Descente EP obstruée », « Regard EP non visitable » : pas de verrou.
// b3 : verrou du puits (Q15 a) : rejet des EP, et des EU, dans un puits : NC même réglé ; « Puits : tampon béton » en EP : NC (le puits
//      passe avant le tampon, alors qu'anomNC le dit réserve) ; puits perdu, d'infiltration, filtrant, canadien : réglables.
// b4 : verrou du tampon béton : la nature d'anomNC (EU : NC ; EP : réserve ; EP « … cassé » : NC), même réglé autrement.
// b5 : réglables : SEEDS 9, 16 et 17 : la nature réglée (b.nature) se lit ; une valeur inconnue se lit comme l'origine ; l'origine ne
//      dépend pas de la préconisation (clé réseau|observation) ; SEEDS 9 en EU, ou au texte retouché : la règle (NC).
// b6 : nomPuitsApp (copie de nomCle et nomPuits de croquis/croquis.js) : même texte, au nom près, et même résultat que VCroquis.nomPuits
//      sur les noms des tests de m151 et m194 (rejets.js, f1 et f5) et sur les textes de b2 à b5.
// Échouent sur b0720f2 (aucune de ces fonctions dans index.html) : tous.
// m206 (correctif 13.3 ; D2, D3, D4, D6 à D8, scénarios 13.3 n° 1 à 5 et 9) : barème du croquis (doc.bareme), sur des croquis fictifs.
// c1 (qui reproduit) : cunette réglée en réserve dans doc.bareme : nature réserve (nc false, natBareme), conclusion « reserves » ; avant : NC.
// m208 (correctif 13.4, seconde moitié ; D10, scénarios 13.4 n° 3 à 6 ; Q16 a) : ligne du constat déduit d'un rejet en réserve (row.resB).
// d1 (qui reproduit) : WC vers le réseau EP, eu-ep réglée en réserve : ligne resB, ni « non » ni « oui » ; avant : réserve lue comme l'origine,
// ligne « non ». d2 à d4 : autres rejets, ligne qui reste « non », réserve marquée (natChoix) ou nature au dossier ; d5 : témoins sans resB.
// m265 (Q61 a du 23 déc. 2026). e1 : boîte « EU » suivie, sans collecteur, d'un regard public « EP » : boite-col, réglée en réserve ou à
// arbitrer, vaut pour le regard public comme pour le collecteur de l'autre réseau. Sur 407b301 (avant m265) : 91/97 (les six cas du regard).
// usage : node tests/vm/bareme.js [-v] [--app=<dossier>]
'use strict';
const fs = require('fs'), path = require('path');
const {charger, doc, copie, reordonne, rendus, rapport} = require('./charger.js');
const ch = charger(), V = ch.V, R = rapport('bareme');
const JS = x => JSON.stringify(x);

/* code d'index.html : norm, NC_MOTIFS, anomNC, SEEDS et le bloc de nomCleApp à natureType (fonctions sur une ligne, ou jusqu'à « } ») ;
   null s'il manque une pièce */
function codeApp(){
  const L = fs.readFileSync(path.join(ch.dir, 'index.html'), 'utf8').split('\n'), at = re => L.findIndex(l => re.test(l));
  const iN = at(/^function norm\(s\)/), iM = at(/^var NC_MOTIFS = /), iS = at(/^var SEEDS = /), iF = at(/^function anomNC\(a\)\{/);
  const i0 = at(/^function nomCleApp\(/), i1 = at(/^function natureType\(/);
  if ([iN, iM, iS, iF, i0, i1].some(i => i < 0) || i1 < i0) return null;
  const fin = i => { if (/\}\s*$/.test(L[i])) return i; let k = i; while (k < L.length && L[k] !== '}') k++; return k; };
  const src = [L[iN], L[iM], L[iS]].concat(L.slice(iF, fin(iF) + 1), L.slice(i0, fin(i1) + 1),
    ['return {anomNC: anomNC, SEEDS: SEEDS, nomPuitsApp: nomPuitsApp, natureOrigine: natureOrigine, verrouType: verrouType, natureType: natureType};']).join('\n');
  return {f: new Function(src)(), L, i0};
}
const app = codeApp(), A = app && app.f;
const T = (reseau, observation, nature, preconisation) => {
  const b = {id: 'type-fictif', reseau, observation, preconisation: preconisation == null ? 'Préconisation fictive' : preconisation};
  if (nature !== undefined) b.nature = nature;
  return b;
};
/* nature lue et verrou d'un type (« libre » : pas de verrou) */
const lu = b => A.natureType(b) + '/' + (A.verrouType(b) || 'libre');

if (!R.ok(!!A, 'b0 index.html porte nomCleApp, nomPuitsApp, natureOrigine, verrouType et natureType (bloc extrait avec norm, NC_MOTIFS, anomNC et SEEDS)')) { R.fin(); return; }

/* b1 : SEEDS */
(function(){
  const nat = A.SEEDS.map((s, i) => ({n: i + 1, v: A.natureType(T(s[0], s[1], undefined, s[2])), o: A.natureOrigine(T(s[0], s[1], undefined, s[2])), ver: A.verrouType(T(s[0], s[1]))}));
  const res = nat.filter(x => x.v === 'reserve').map(x => x.n), nc = nat.filter(x => x.v === 'nc').length, ecart = nat.filter(x => x.v !== x.o && !x.ver).map(x => x.n);
  R.ok(A.SEEDS.length === 56 && res.join() === '9,10,26' && nc === 53 && !ecart.length,
    'b1 SEEDS : n° 9, 10 et 26 en réserve, les 53 autres non conformes, nature d\'origine (' + JS({n: A.SEEDS.length, reserves: res, nc, ecart}) + ')');
  const ver = nat.filter(x => x.ver).map(x => x.n + ' ' + x.ver);
  R.ok(ver.join() === '7 nc,8 nc', 'b1 seuls les n° 7 et 8 (descentes non visitables) sont verrouillés, NC (' + ver.join(' ; ') + ')');
})();

/* b2 : descente non visitable */
(function(){
  const V2 = [['EP', 'Descente EP arrière : non visitable'], ['EP', 'Descentes EP avant et arrière non visitables'], ['EP', 'Desc. EP arr. non visitable'],
    ['EP', 'Descentes EP inaccessibles'], ['EP', 'Non visitable : descente EP'], ['EU', 'Descente EU invisitable'], ['EP', 'Descente EP non-visitable'],
    ['EP', 'Descente EP avant visitable ; arrière non visitable'], ['EP', 'Descente EP obstruée. Regard EP non visitable'], ['EP', 'Descente EP non accessible'],
    ['EU', 'Descente EP arrière non visitable'], ['EP', 'DESCENTE EP ARRIÈRE NON VISITABLE']];
  const vus = V2.map(([r, o]) => ({o: r + ' ' + o, x: ['reserve', 'arbitrer', undefined].map(n => lu(T(r, o, n))).join(' ')}));
  const faux = vus.filter(v => v.x !== 'nc/nc nc/nc nc/nc');
  R.ok(!faux.length, 'b2 descente non visitable verrouillée NC, même réglée en réserve ou à arbitrer : pluriel, « Desc. », « arr. », « : non visitable », '
    + '« non-visitable », ordre inverse, « avant visitable ; arrière non visitable », point entre les deux, EU, majuscules (' + (faux.map(v => v.o + ' : ' + v.x).slice(0, 4).join(' ; ') || vus.length + ' textes') + ')');
  const L2 = [['EP', 'Descente EP visitable'], ['EP', 'Descente EP obstruée'], ['EP', 'Regard EP non visitable'], ['EP', 'Description du regard EP : non accessible']];
  const lib = L2.map(([r, o]) => r + ' ' + o + ' : ' + lu(T(r, o, 'arbitrer')));
  R.ok(lib.every(s => / : arbitrer\/libre$/.test(s)), 'b2 « visitable » seul, descente obstruée, regard non visitable, « description » : pas de verrou, la nature réglée se lit (' + lib.join(' ; ') + ')');
})();

/* b3 : puits (Q15 a) */
(function(){
  const vus = [['EP', 'Rejet des EP dans un puits', 'reserve'], ['EU', 'Rejet des EU dans un puits', 'reserve'], ['EU', 'Rejet des EU dans un puits', 'arbitrer'],
    ['EP', 'Puits : tampon béton', undefined], ['EP', 'Puits : tampon béton', 'reserve'], ['EP', 'Rejet de la descente dans le puit du jardin', 'arbitrer']]
    .map(([r, o, n]) => r + ' ' + o + ' (' + n + ') : ' + lu(T(r, o, n)));
  const ancNC = A.anomNC({reseau: 'EP', observation: 'Puits : tampon béton'});
  R.ok(vus.every(s => / : nc\/nc$/.test(s)) && ancNC === false, 'b3 rejet dans un puits verrouillé NC, en EP et en EU (Q15 a), même réglé ; « Puits : tampon béton » en EP : NC, '
    + 'le puits avant le tampon (anomNC : ' + (ancNC ? 'NC' : 'réserve') + ') (' + vus.join(' ; ') + ')');
  const lib = [['EP', 'Rejet des EP dans un puits perdu'], ['EP', 'Rejet des EP dans un puits d\'infiltration'], ['EP', 'Rejet des EP dans un puits d’infiltration'],
    ['EP', 'Rejet des EP dans un puits filtrant'], ['EP', 'Rejet des EP dans un puits canadien'], ['EU', 'Rejet des EU dans un puits perdu']]
    .map(([r, o]) => r + ' ' + o + ' : ' + lu(T(r, o, 'reserve')) + ', ' + lu(T(r, o)));
  R.ok(lib.every(s => / : reserve\/libre, nc\/libre$/.test(s)), 'b3 puits perdu, d\'infiltration, filtrant, canadien : réglables (réglé en réserve : réserve ; sinon l\'origine, NC) (' + lib.join(' ; ') + ')');
})();

/* b4 : tampon béton */
(function(){
  const vus = [['EU', 'Regard EU : tampon béton', 'reserve', 'nc/nc'], ['EU', 'Regard EU : tampon béton', undefined, 'nc/nc'], ['EP', 'Regard EP : tampon béton', 'nc', 'reserve/reserve'],
    ['EP', 'Regard EP : tampon béton', 'arbitrer', 'reserve/reserve'], ['EP', 'Tampons en béton sur les regards EP', undefined, 'reserve/reserve'],
    ['EP', 'Regard EP : tampon béton cassé', 'reserve', 'nc/nc'], ['EP', 'Regard EP : tampon-béton', 'nc', 'reserve/reserve']]
    .map(([r, o, n, att]) => ({t: r + ' ' + o + ' (' + n + ') : ' + lu(T(r, o, n)), ok: lu(T(r, o, n)) === att && att.split('/')[0] === (A.anomNC({reseau: r, observation: o}) ? 'nc' : 'reserve')}));
  R.ok(vus.every(v => v.ok), 'b4 tampon béton verrouillé à la nature d\'anomNC : EU NC, EP réserve, EP cassé NC, même réglé autrement (' + vus.map(v => v.t).join(' ; ') + ')');
})();

/* b5 : réglables, origine */
(function(){
  const s9 = A.SEEDS[8], s16 = A.SEEDS[15], s17 = A.SEEDS[16];
  const vus = [[s9, undefined, 'reserve'], [s9, 'nc', 'nc'], [s9, 'arbitrer', 'arbitrer'], [s9, 'oui', 'reserve'], [s9, true, 'reserve'], [s9, '', 'reserve'],
    [s16, undefined, 'nc'], [s16, 'reserve', 'reserve'], [s17, 'arbitrer', 'arbitrer'], [s17, 'NC', 'nc']]
    .map(([s, n, att]) => ({t: s[1] + ' (' + JS(n) + ') : ' + lu(T(s[0], s[1], n, s[2])), ok: lu(T(s[0], s[1], n, s[2])) === att + '/libre'}));
  R.ok(vus.every(v => v.ok), 'b5 SEEDS 9, 16 et 17 réglables : la nature réglée se lit ; valeur inconnue : l\'origine (' + (vus.filter(v => !v.ok).map(v => v.t).slice(0, 4).join(' ; ') || vus.length + ' cas') + ')');
  const o = [T('EP', s9[1], undefined, 'Autre préconisation fictive'), T('EP', ' ' + s9[1].toUpperCase() + ' ', undefined, ''), T('EU', s9[1]), T('EP', s9[1] + ' (fictive)'),
    T('EP', A.SEEDS[9][1]), T('EP', A.SEEDS[25][1]), T('EU', A.SEEDS[25][1]), T('EP', A.SEEDS[5][1])].map(b => A.natureOrigine(b));
  R.ok(o.join() === 'reserve,reserve,nc,nc,reserve,reserve,nc,nc', 'b5 origine : la préconisation n\'entre pas dans la clé, ni la casse ni les espaces autour ; SEEDS 9 en EU ou retouchée : NC ; '
    + 'SEEDS 10 et 26 en EP : réserve, 26 en EU : NC ; SEEDS 6 (apport d\'humidité) : NC (' + o.join(', ') + ')');
})();

/* b6 : nomPuitsApp, copie de nomCle et de nomPuits */
(function(){
  const C = fs.readFileSync(path.join(ch.dir, 'croquis', 'croquis.js'), 'utf8').split('\n'), at = re => C.findIndex(l => re.test(l));
  const c0 = at(/^function nomCle\(nom\)\{/), c1 = at(/^function nomPuits\(s\)\{/); let c2 = c1; while (c2 >= 0 && c2 < C.length && C[c2] !== '}') c2++;
  const L = app.L, j0 = L.findIndex(l => /^function nomPuitsApp\(s\)\{/.test(l)); let j2 = j0; while (j2 >= 0 && j2 < L.length && L[j2] !== '}') j2++;
  const croq = c0 < 0 || c1 < 0 ? '' : [C[c0]].concat(C.slice(c1, c2 + 1)).join('\n');
  const appT = j0 < 0 ? '' : [L[app.i0]].concat(L.slice(j0, j2 + 1)).join('\n').replace(/nomCleApp/g, 'nomCle').replace(/nomPuitsApp/g, 'nomPuits');
  R.ok(!!croq && croq === appT, 'b6 nomCleApp et nomPuitsApp d\'index.html : copie mot pour mot de nomCle et nomPuits du croquis, au nom près (' + (croq === appT ? croq.split('\n').length + ' lignes' : JS({croquis: croq.slice(0, 120), app: appT.slice(0, 120)})) + ')');
  const N = ['Puits du jardin', 'PUITS', ' le puîts ', 'Puit du jardin', 'Mare aux PuÏts ', 'Étangpuits', 'puit', 'Puits perdu', 'puits perdus', 'Puit perdu', 'PUITS-PERDU',
    'Puits perdu et puits', 'Puits non perdu', 'Puits perdu2', 'Étang', 'Fossé', 'Puisard', 'Puiterie',
    'Puits d\'infiltration', 'Puits d’infiltration', 'PUITS D\'INFILTRATION', 'Puit d\'infiltration', 'puits d\'infiltration du jardin', 'Puits d infiltration',
    'Puits infiltration', 'Puits filtrant', 'puits filtrants', 'Puit filtrant', 'PUITS-FILTRANT', 'Puits canadien', 'puits canadiens', 'Puits Canadien',
    ' le puîts canadien ', 'PUÏTS D’INFILTRATION', 'Puits perdu et puits d\'infiltration', 'Puits filtrant et puits canadien',
    'Puits non filtrant', 'Puits filtrant2', 'Puits et puits d\'infiltration', 'Puits dinfiltration', 'Filtre à sable', 'Puisard filtrant',
    'Rejet des EP dans un puits', 'Rejet des EU dans un puits', 'Puits : tampon béton', 'Rejet des EP dans un puits perdu', 'Rejet des EP dans un puits canadien',
    'Descente EP obstruée', 'Regard EP non visitable'];
  const ec = typeof V.nomPuits !== 'function' ? ['VCroquis.nomPuits absente'] : N.filter(n => A.nomPuitsApp(n) !== V.nomPuits(n)).map(n => JS(n) + ' : ' + JS(A.nomPuitsApp(n)) + ' / ' + JS(V.nomPuits(n)));
  const kinds = N.map(n => A.nomPuitsApp(n)), nb = k => kinds.filter(x => x === k).length;
  R.ok(!ec.length && nb('puits') > 10 && nb('perdu') > 10 && nb('') > 5, 'b6 nomPuitsApp et VCroquis.nomPuits : même résultat sur les ' + N.length + ' noms des tests de m151 et m194 et les textes du barème ('
    + (ec.slice(0, 4).join(' ; ') || JS({puits: nb('puits'), perdu: nb('perdu'), aucun: nb('')})) + ')');
})();

/* ---------- m206 (13.3) : barème du croquis ---------- */
/* doc.bareme (v 1) ; croquis jugé : analyse, anomalies (ext : dossier simulé, mode intégré), conclusion proposée */
const BAR = (regles, manu) => ({v: 1, regles: regles || {}, manu: manu || {}});
const avec = (d, b) => { if (b !== undefined) d.bareme = b; return d; };
const juger = (d, ext, mode) => { const an = V.analyser(copie(d), mode || 'edl'), L = V.anomaliesDoc(copie(d), an, ext); return {an, L, c: V.conclusion(L, an)}; };
const vuA = a => a ? a.cle + ' ' + (a.nc ? 'NC' : 'réserve') + (a.arbitrer ? ' arbitrer' : '') + (a.natBareme ? ' natBareme' : '') + ' st ' + a.st : 'absente';
/* WC vers la boîte EU par un regard R sans cunette (règle « cunette », NC d'origine) */
const parCunette = b => avec(doc({o: [['s', 'wc', 0, 8], ['R', 'regard', 0, 4, {cunette: 'non'}], ['B', 'boite', 0, 0, {res: 'EU'}]],
  l: [['L1', 'tr', '', '', ['s', 'R']], ['L2', 'tr', '', '', ['R', 'B']]]}), b);

/* c1 (qui reproduit) : cunette réglée en réserve */
(function(){
  const j = juger(parCunette(BAR({cunette: 'reserve'}))), a = j.L.find(x => /^cunette:/.test(x.cle));
  const ji = juger(parCunette(BAR({cunette: 'reserve'})), []), ai = ji.L.find(x => /^cunette:/.test(x.cle));
  R.ok(!!a && a.nc === false && a.natBareme === true && !a.arbitrer && a.st === 'retenue' && j.c === 'reserves' && !!ai && ai.nc === false && ai.creer === true && ji.c === 'reserves',
    'c1 cunette réglée en réserve dans doc.bareme : nature réserve (nc false, natBareme), conclusion « reserves », aussi en mode intégré (obtenu ' + vuA(a) + ', ' + j.c
    + ' ; intégré : ' + vuA(ai) + ', ' + ji.c + ')');
})();

/* barème d'origine complet, que l'application pose au « Nouveau croquis » quand les Réglages n'ont rien changé (D3) */
const ORIG = () => { const b = BAR(); V.BAREME.regles.forEach(g => { if (!g.verrou) b.regles[g.cle] = g.origine; }); V.BAREME.manu.forEach(l => { b.manu[l.cle] = l.origine; }); return b; };
/* signature triée des anomalies (clé, NC ou réserve R, arb : à arbitrer, bar : natBareme, statut, creer : à créer au dossier), puis la conclusion */
const sig = (d, ext, mode) => { const j = juger(d, ext, mode); return j.L.map(a => [a.cle, a.nc ? 'NC' : 'R', a.arbitrer ? 'arb' : '', a.natBareme ? 'bar' : '', a.st, a.creer ? 'creer' : ''].filter(Boolean).join(':')).sort().join(',') + ' | ' + j.c; };
const vers = (s, t, p, b, ps) => avec(doc({o: [['s', s, 0, 8, ps], ['X', t, 0, 0, p]], l: [['L', 'tr', '', '', ['s', 'X']]]}), b);
const ETANG = {nom: 'Étang', ab: 'Ét', art: 'l\'', ep: 'conforme', cst: 'autre'};
const verifie = (nom, obtenu, attendu) => R.ok(obtenu === attendu, nom + ' : ' + obtenu + (obtenu === attendu ? '' : '  (attendu : ' + attendu + ')'));
const parRegard = (s, rp, bres, b) => avec(doc({o: [['s', s, 0, 8], ['R', 'regard', 0, 4, rp], ['B', 'boite', 0, 0, {res: bres}]], l: [['L1', 'tr', '', '', ['s', 'R']], ['L2', 'tr', '', '', ['R', 'B']]]}), b);
/* fosse en série (comme vm/fosse-contournee.js) : source -> R1 -> F -> R3 -> sortie laissée libre, arrivée laissée libre dans R1 : fosse douteuse */
function serie(arr, so, src, plus){
  const r = src === 'd1' ? 'EP' : 'EU', o = [[src || 'wc', src === 'd1' ? 'descente' : 'wc', 0, 12], ['R1', 'regard', 0, 8], ['F', 'fosse', 0, 5], ['R3', 'regard', 0, 2]];
  const l = [['L1', 'tr', r, '', [src || 'wc', 'R1']], ['A', 'tr', r, '', ['R1', 'F']], ['B', 'tr', r, '', ['F', 'R3']], ['S', 'tr', so, '', ['R3', [0, -2]]]];
  if (arr) l.push(['Arr', 'tr', arr[0], '', [[-5, 8], 'R1'], arr[1] || 0]);
  return doc({o: o.concat(plus && plus.o || []), l: l.concat(plus && plus.l || [])});
}
const WC2 = {o: [['wc2', 'wc', 4, 5]], l: [['L2', 'tr', 'EU', '', ['wc2', 'F']]]};

/* c2 (scénario 2) : sansboite réglée NC : retenue et créée au dossier (d'origine : à arbitrer, pas créée) ; eu-ep et eu-exu à arbitrer ;
   eu-sol à arbitrer, pour l'infiltration au sol comme pour le drain ; eu-ep réglée en réserve : l'origine jusqu'à m208, qui la lit (D10) */
(function(){
  const sb = b => avec(doc({o: [['s', 'wc', 0, 8], ['j', 'jonction', 0, 0, {}]], l: [['L1', 'tr', '', '', ['s', 'j']], ['C', 'col', 'EU', '', [[-10, 0], 'j', [10, 0]]]]}), b);
  verifie('c2 sansboite d\'origine (mode intégré)', sig(sb(), []), 'sansboite:C:EU:NC:arb:arbitrer | boite');
  verifie('c2 sansboite réglée NC (mode intégré)', sig(sb(BAR({sansboite: 'nc'})), []), 'sansboite:C:EU:NC:bar:retenue:creer | non_conformes');
  verifie('c2 eu-ep à arbitrer', sig(vers('wc', 'boite', {res: 'EP'}, BAR({'eu-ep': 'arbitrer'}))), 'eu-ep:s:NC:arb:bar:arbitrer | arbitrer');
  verifie('c2 eu-exu à arbitrer', sig(vers('wc', 'exutoire', ETANG, BAR({'eu-exu': 'arbitrer'}))), 'eu-exu:s:NC:arb:bar:arbitrer | arbitrer');
  verifie('c2 eu-sol à arbitrer, infiltration au sol', sig(vers('wc', 'infiltration', {}, BAR({'eu-sol': 'arbitrer'}))), 'eu-sol:s:NC:arb:bar:arbitrer | arbitrer');
  verifie('c2 eu-sol à arbitrer, drain d\'infiltration', sig(avec(doc({o: [['s', 'wc', 0, 8], ['J', 'jonction', 0, 0]], l: [['L', 'tr', '', '', ['s', 'J']], ['T', 'tr', '', '', [[-5, 0], 'J', [5, 0]], 0, {drain: 'infiltration'}]]}),
    BAR({'eu-sol': 'arbitrer'}))), 'eu-sol:s:NC:arb:bar:arbitrer | arbitrer');
  verifie('c2 eu-ep réglée en réserve (lue depuis m208)', sig(vers('wc', 'boite', {res: 'EP'}, BAR({'eu-ep': 'reserve'}))), 'eu-ep:s:R:bar:retenue | reserves');
})();

/* c3 (scénario 3) : règles imposées forcées dans doc.bareme (descente non visitable, tampon béton en EU et en EP, puits des EP et des EU,
   fosse douteuse par sa ligne et par « fosse », by-pass) : mêmes anomalies et même conclusion que sans barème, aussi en mode intégré */
(function(){
  const FORCE = BAR({'dep-nv': 'reserve', tampon: 'arbitrer', 'ep-puits': 'arbitrer', 'eu-puits': 'reserve', 'fosse-douteuse': 'nc', 'ep-fosse-douteuse': 'nc', 'by-pass': 'nc', fosse: 'nc', 'ep-fosse': 'nc'});
  const scenes = [
    ['descente non visitable', () => vers('descente', 'boite', {res: 'EP'}, undefined, {visitable: 'non'}), /dep-nv:s:NC/],
    ['regard EU au tampon béton', () => parRegard('wc', {tampon: 'beton'}, 'EU'), /tampon:R:NC/],
    ['regard EP au tampon béton', () => parRegard('descente', {tampon: 'beton'}, 'EP'), /tampon:R:R/],
    ['descente vers un puits', () => vers('descente', 'puits', {}), /ep-puits:s:NC/],
    ['WC vers un puits', () => vers('wc', 'puits', {}), /eu-puits:s:NC/],
    ['fosse douteuse', () => serie(['EU'], 'EU'), /fosse:F:NC:arb:arbitrer/],
    ['descente, fosse douteuse', () => serie(['EP'], 'EP', 'd1'), /ep-fosse:d1:NC:arb:arbitrer/],
    ['fosse hors fonction grâce à un by-pass', () => doc({o: [['s', 'wc', 0, 10], ['R1', 'regard', 0, 7], ['F', 'fosse', -3, 4], ['R3', 'regard', 0, 2], ['B', 'boite', 0, 0, {res: 'EU'}]],
      l: [['L1', 'tr', '', '', ['s', 'R1']], ['Lf1', 'tr', '', '', ['R1', 'F']], ['Lf2', 'tr', '', '', ['F', 'R3']], ['Lb', 'tr', '', '', ['R1', [2, 4.5], 'R3']], ['L2', 'tr', '', '', ['R3', 'B']]]}), /^ \| conformes$/]
  ];
  scenes.forEach(([n, f, re]) => {
    const s0 = sig(f()), sF = sig(avec(f(), FORCE)), s0i = sig(f(), []), sFi = sig(avec(f(), FORCE), []);
    R.ok(re.test(s0) && sF === s0 && sFi === s0i, 'c3 ' + n + ', règles imposées forcées : sans effet (' + sF + (sF === s0 ? '' : ' ; sans barème : ' + s0) + (sFi === s0i ? '' : ' ; intégré : ' + sFi + ' / ' + s0i) + ')');
  });
})();

/* c4 (scénario 3) : fosse sûre, fosse douteuse, fosse douteuse fusionnée à une fosse sûre (second WC dont l'eau la traverse sûrement),
   descente vers une fosse sûre, dans les quatre ordres du dessin : mêmes anomalies ; la fosse douteuse garde sa règle imposée, la fusionnée
   suit « fosse » */
(function(){
  const sure = () => doc({o: [['s', 'wc', 0, 8], ['F', 'fosse', 0, 4], ['B', 'boite', 0, 0, {res: 'EU'}]], l: [['L1', 'tr', '', '', ['s', 'F']], ['L2', 'tr', '', '', ['F', 'B']]]});
  const desc = () => doc({o: [['s', 'descente', 0, 8], ['F', 'fosse', 0, 4], ['B', 'boite', 0, 0, {res: 'EU'}]], l: [['L1', 'tr', '', '', ['s', 'F']], ['L2', 'tr', '', '', ['F', 'B']]]});
  const cas = [
    ['fosse sûre, « fosse » à arbitrer', sure, BAR({fosse: 'arbitrer'}), 'fosse:F:NC:arb:bar:arbitrer | arbitrer'],
    ['fosse douteuse, « fosse » réglée NC', () => serie(['EU'], 'EU'), BAR({fosse: 'nc'}), 'fosse:F:NC:arb:arbitrer | fosse'],
    ['fosse douteuse fusionnée, « fosse » à arbitrer', () => serie(['EU'], 'EU', 'wc', WC2), BAR({fosse: 'arbitrer'}), 'fosse:F:NC:arb:bar:arbitrer | arbitrer'],
    ['descente vers une fosse sûre, « ep-fosse » à arbitrer', desc, BAR({'ep-fosse': 'arbitrer'}), 'ep-eu:s:NC:retenue,ep-fosse:s:NC:arb:bar:arbitrer | non_conformes']
  ];
  cas.forEach(([n, f, b, att]) => {
    const s = [0, 1, 2, 3].map(k => sig(avec(k ? reordonne(f(), k) : f(), b))), autres = s.filter(x => x !== s[0]);
    R.ok(s[0] === att && !autres.length, 'c4 ' + n + ', quatre ordres : ' + s[0] + (s[0] === att ? '' : '  (attendu : ' + att + ')') + (autres.length ? ' ; autre ordre : ' + autres[0] : ''));
  });
})();

/* dossier simulé (comme vm/copie.js) : opérations de reconcilier appliquées à une liste d'enregistrements ; à la création, la nature n'est
   écrite que si elle diffère de la règle de l'application (V.ncAnomalie) ou du dessin noté (comme vcAppliquer d'index.html) */
let nRec = 0;
function synchroApp(d, ext){
  const ops = V.reconcilier(d, null, ext);
  ops.retirer.forEach(id => { const i = ext.findIndex(r => r.id === id); if (i >= 0) ext.splice(i, 1); });
  ops.maj.forEach(m => { const r = ext.find(x => x.id === m.id); if (r) Object.assign(r, m.champs); });
  ops.creer.forEach(c => {
    const r = Object.assign({id: c.id || ('r' + (++nRec)), createdAt: c.createdAt || '2026-11-02'}, c), au = c.croquis && c.croquis.auto;
    if (typeof c.nc !== 'boolean' || (c.nc === V.ncAnomalie({reseau: c.reseau, observation: c.observation}) && !(au && typeof au.nc === 'boolean' && c.nc !== au.nc))) delete r.nc;
    ext.push(r);
  });
  return ops;
}
const rec = (ext, cle) => ext.find(r => r.croquis && r.croquis.cle === cle);
/* nature de l'enregistrement dans l'application (écrite, sinon la règle), réseau */
const natRec = r => r ? (V.ncAnomalie({reseau: r.reseau, observation: r.observation, nc: r.nc}) ? 'NC' : 'réserve') + (typeof r.nc === 'boolean' ? ' écrite' : '') + ' ' + r.reseau : 'absent';

/* c5 (scénario 4 ; D4, S-N3) : cunette EU réglée en réserve. Créée : réserve écrite (elle diffère de la règle de l'application).
   Enregistrement intact créé sans nature (cunette NC d'origine), puis doc.bareme réglé en réserve (« Reprendre » de 13.4, simulé) : le suivi
   écrit la réserve (r0 porte natBareme : un jugement pour ncJugee). Regard passé en EP (règle sans objet : l'enregistrement intact est
   retiré, sa copie gardée), puis revenu en EU : de nouveau créé, en réserve */
(function(){
  const d = parCunette(BAR({cunette: 'reserve'})), ext = []; synchroApp(d, ext); const n1 = natRec(rec(ext, 'cunette:R'));
  const d2 = parCunette(), ext2 = []; synchroApp(d2, ext2); const n0 = natRec(rec(ext2, 'cunette:R'));
  d2.bareme = BAR({cunette: 'reserve'}); synchroApp(d2, ext2); const r2 = rec(ext2, 'cunette:R'), n2 = natRec(r2), au = r2 && r2.croquis.auto.nc;
  const o = id => d2.el.find(e => e.id === id);
  o('s').t = 'descente'; o('B').p.res = 'EP'; synchroApp(d2, ext2); const n3 = natRec(rec(ext2, 'cunette:R'));
  o('s').t = 'wc'; o('B').p.res = 'EU'; synchroApp(d2, ext2); const n4 = natRec(rec(ext2, 'cunette:R'));
  R.ok(n1 === 'réserve écrite EU' && n0 === 'NC EU' && n2 === 'réserve écrite EU' && au === false && n3 === 'absent' && n4 === 'réserve écrite EU',
    'c5 cunette EU réglée en réserve : créée « réserve écrite EU » (obtenu ' + n1 + ') ; intacte créée NC (' + n0 + '), barème réglé ensuite : ' + n2
    + ' (nature notée ' + au + ') ; regard passé en EP : ' + n3 + ' (retirée) ; revenu en EU : ' + n4);
})();

/* c6 (scénario 5 ; D6, D7) : nature d'une entrée de la liste rapide posée (VC.natureManu) ; « obstrué ou encombré » et « racines » ont une
   ligne EP (réserve d'origine) et une ligne « autres réseaux » (NC) ; les autres entrées une ligne (NC) ; saisie libre : NC */
(function(){
  if (!V.BAREME || !V.natureManu){ R.ok(false, 'c6 VCroquis.BAREME et VCroquis.natureManu (m206) : absents'); return; }
  const iM = (fam, lib) => V.BAREME.manu.find(l => l.cle.indexOf(fam + '|' + lib) === 0).i, OB = 'obstrué ou encombré';
  const nm = (b, fam, lib, net) => { const o = V.natureManu(b === undefined ? {} : {bareme: b}, fam, lib == null ? null : iM(fam, lib), net); return (o.nc ? 'NC' : 'R') + ' ' + o.st + (o.natBareme ? ' bar' : ''); };
  const ligne = (k, v) => BAR({}, {[k]: v});
  R.ok(V.BAREME.manu.length === 18 && V.BAREME.manu.filter(l => l.origine === 'reserve').map(l => l.cle).join(',') === 'reg|' + OB + ':EP,tr|racines:EP',
    'c6 liste rapide : 18 lignes, réserves d\'origine « obstrué ou encombré » et « racines » sur un ouvrage EP (obtenu ' + V.BAREME.manu.length + ' : '
    + V.BAREME.manu.filter(l => l.origine === 'reserve').map(l => l.cle).join(',') + ')');
  [['« ' + OB + ' » sur un regard EP', nm(undefined, 'reg', OB, 'EP'), 'R retenue'],
   ['« ' + OB + ' » sur un regard EU', nm(undefined, 'reg', OB, 'EU'), 'NC retenue'],
   ['« ' + OB + ' » sur un regard unitaire', nm(undefined, 'reg', OB, 'UN'), 'NC retenue'],
   ['« racines » sur un tronçon EP', nm(undefined, 'tr', 'racines', 'EP'), 'R retenue'],
   ['« racines » sur un tronçon EU', nm(undefined, 'tr', 'racines', 'EU'), 'NC retenue'],
   ['barème d\'origine complet, « ' + OB + ' » sur un regard EP', nm(ORIG(), 'reg', OB, 'EP'), 'R retenue'],
   ['ligne « autres réseaux » réglée en réserve, regard EU', nm(ligne('reg|' + OB + ':autres', 'reserve'), 'reg', OB, 'EU'), 'R retenue bar'],
   ['ligne « autres réseaux » réglée en réserve, regard EP (ligne EP)', nm(ligne('reg|' + OB + ':autres', 'reserve'), 'reg', OB, 'EP'), 'R retenue'],
   ['ligne EP réglée NC, regard EP', nm(ligne('reg|' + OB + ':EP', 'nc'), 'reg', OB, 'EP'), 'NC retenue bar'],
   ['ligne EP à arbitrer', nm(ligne('reg|' + OB + ':EP', 'arbitrer'), 'reg', OB, 'EP'), 'R arbitrer bar'],
   ['« cassé ou fissuré » à arbitrer', nm(ligne('reg|cassé ou fissuré', 'arbitrer'), 'reg', 'cassé ou fissuré', 'EU'), 'NC arbitrer bar'],
   ['« hors service » réglé en réserve', nm(ligne('equ|hors service', 'reserve'), 'equ', 'hors service', 'EU'), 'R retenue bar'],
   ['valeur inconnue : l\'origine', nm(ligne('reg|' + OB + ':EP', 'conforme'), 'reg', OB, 'EP'), 'R retenue'],
   ['saisie libre, même ligne réglée', nm(ligne('reg|' + OB + ':EP', 'reserve'), 'reg', null, 'EP'), 'NC retenue']
  ].forEach(([n, o, att]) => verifie('c6 ' + n, o, att));
  /* recréation d'une saisie posée sur le regard EU, retenue de nouveau depuis une copie sans nature écrite (enregistrement sans nc) ;
     A7 (sans barème) : mise en réserve dans Contrôles, elle revient NC ; copie passée en EP : la réserve reste */
  const OBS = 'Regard EU : ' + OB, recree = (m, resCopie) => {
    const d = parRegard('wc', {}, 'EU'), ext = [];
    d.anomManu = [Object.assign({id: 'm1', objId: 'R', reseau: 'EU', obs: OBS, preco: 'Curage du regard', st: 'retenue'}, m)];
    V.copieRetrait(d, 'm1', {id: 'r9', createdAt: '2026-11-02', observation: OBS, preconisation: 'Curage du regard', reseau: resCopie,
      croquis: {cle: 'm1', objId: 'R', auto: {obs: OBS, preco: 'Curage du regard', reseau: 'EU', nc: true, installation: ''}}});
    synchroApp(d, ext); return natRec(rec(ext, 'm1')) + (ext.length === 1 && ext[0].id === 'r9' ? '' : ' (' + ext.length + ' enregistrements)');
  };
  const reglee = V.natureManu({bareme: ligne('reg|' + OB + ':autres', 'reserve')}, 'reg', iM('reg', OB), 'EU');
  verifie('c6 ligne « autres réseaux » en réserve, recréée depuis une copie sans nature', recree(reglee, 'EU'), 'réserve écrite EU');
  verifie('c6 la même, copie passée en EP', recree(reglee, 'EP'), 'réserve écrite EP');
  verifie('c6 A7 sans barème : saisie EU mise en réserve dans Contrôles, recréée depuis une copie sans nature', recree({nc: false}, 'EU'), 'NC EU');
  verifie('c6 A7 sans barème : la même, copie passée en EP', recree({nc: false}, 'EP'), 'réserve écrite EP');
  const dR = parRegard('wc', {}, 'EU'); dR.anomManu = [Object.assign({id: 'm1', objId: 'R', reseau: 'EU', obs: OBS, preco: 'Curage du regard'}, reglee)];
  verifie('c6 croquis avec la saisie réglée en réserve : anomalies et conclusion', sig(dR), 'm1:R:bar:retenue | reserves');
})();

/* ---------- m208 (13.4, D10 ; Q16 a) : ligne d'un rejet en réserve ---------- */
/* ligne du constat déduit (état des lieux) qui compte l'objet id : sa conformité, resB et les clés resCles triées, les raccordements
   rappelés (row.non) ; « champs resB » : resB ou resCles posés sur une ligne qui n'est pas resB. nat : nature au dossier (3e paramètre) */
const lig = (d, id, nat) => {
  const r = V.constatDeduit(copie(d), V.analyser(copie(d), 'edl'), nat).rows.find(x => x.objets.indexOf(id) >= 0);
  if (!r) return 'sans ligne';
  return JS(r.conforme) + (r.resB === true ? ' resB ' + (r.resCles || []).slice().sort().join('+') : '') + (r.resB !== true && ('resB' in r || 'resCles' in r) ? ' champs resB' : '')
    + (r.non.length ? ' non=' + r.non.join('+') : '');
};
const dec = (d, o) => { d.decisions = Object.assign(d.decisions || {}, o); return d; };
const LL = {o: [['ll', 'lavelinge', 4, 5]], l: [['L2', 'tr', 'EU', '', ['ll', 'F']]]};
/* WC vers une fosse sûre puis la boîte EU ; WC vers un drain d'infiltration dont le dernier sommet est un rejet en milieu naturel ; WC vers
   un puisard dont le trop-plein orienté va au milieu naturel */
const sureF = b => avec(doc({o: [['s', 'wc', 0, 8], ['F', 'fosse', 0, 4], ['B', 'boite', 0, 0, {res: 'EU'}]], l: [['L1', 'tr', '', '', ['s', 'F']], ['L2', 'tr', '', '', ['F', 'B']]]}), b);
const drainMil = b => avec(doc({o: [['s', 'wc', 0, 8], ['J', 'jonction', 0, 0], ['M', 'milieu', 10, 0]], l: [['L', 'tr', '', '', ['s', 'J']], ['T', 'tr', '', '', ['J', [5, 0], 'M'], 0, {drain: 'infiltration'}]]}), b);
const puisTP = b => avec(doc({o: [['s', 'wc', 0, 8], ['P', 'puisard', 0, 0], ['M', 'milieu', 8, 0]], l: [['L', 'tr', '', '', ['s', 'P']], ['Q', 'tr', '', '', ['P', 'M'], 1]]}), b);
const wcEP = b => vers('wc', 'boite', {res: 'EP'}, b), RES = cles => { const o = {}; cles.forEach(k => { o[k] = 'reserve'; }); return BAR(o); };

/* d1 (qui reproduit ; scénario 3) : WC vers le réseau EP, eu-ep réglée en réserve : réserve du barème, conclusion « reserves » ; la ligne
   du WC porte resB (ni « non » ni « oui »), resCles eu-ep:s, aucun raccordement rappelé. Avant : la réserve se lit comme l'origine, « non » */
(function(){
  verifie('d1 WC vers le réseau EP, eu-ep réglée en réserve : anomalies et conclusion', sig(wcEP(RES(['eu-ep']))), 'eu-ep:s:R:bar:retenue | reserves');
  verifie('d1 la même : ligne du WC au constat déduit', lig(wcEP(RES(['eu-ep'])), 's'), '"" resB eu-ep:s');
})();

/* d2 (scénario 3) : les autres rejets réglés en réserve, au-delà d'un drain ou d'un trop-plein compris (S-N2) ; fosse retenue d'office par
   fusion avec la fosse sûre d'un lave-linge (S-N1) : les deux lignes */
(function(){
  [['ep-eu, descente EP avant vers le réseau EU', vers('descente', 'boite', {res: 'EU'}, RES(['ep-eu'])), 's', '"" resB ep-eu:s'],
   ['eu-exu, WC vers une destination ajoutée', vers('wc', 'exutoire', ETANG, RES(['eu-exu'])), 's', '"" resB eu-exu:s'],
   ['fosse sûre, WC par la fosse vers le réseau EU', sureF(RES(['fosse'])), 's', '"" resB fosse:F'],
   ['eu-sol et eu-milieu, WC vers un drain d\'infiltration, au-delà le milieu naturel', drainMil(RES(['eu-sol', 'eu-milieu'])), 's', '"" resB eu-milieu:s+eu-sol:s'],
   ['eu-inf et eu-milieu, WC vers un puisard, trop-plein vers le milieu naturel', puisTP(RES(['eu-inf', 'eu-milieu'])), 's', '"" resB eu-inf:s+eu-milieu:s'],
   ['fosse et eu-ep, fosse retenue d\'office par fusion : le WC', avec(serie(['EP'], 'EP', 'wc', LL), RES(['eu-ep', 'fosse'])), 'wc', '"" resB eu-ep:wc+fosse:F'],
   ['la même : le lave-linge', avec(serie(['EP'], 'EP', 'wc', LL), RES(['eu-ep', 'fosse'])), 'll', '"" resB eu-ep:ll+fosse:F']
  ].forEach(([n, d, id, att]) => verifie('d2 ' + n, lig(d, id), att));
})();

/* d3 (scénario 4) : la ligne reste « non » : rejet NC, écarté, à arbitrer, retouché en NC dans Contrôles, mis en réserve sans marque (avant
   13.4) ; eu-sol en réserve et eu-milieu NC ; fosse douteuse retenue dans Contrôles avec eu-ep présumée en réserve ; fosse fusionnée NC ;
   eu-puits forcé en réserve, ou marqué (Q15 a) ; deux WC sur la ligne, l'un en réserve, l'autre vers un puits */
(function(){
  const deuxWC = avec(doc({o: [['s', 'wc', 0, 8], ['X', 'boite', 0, 0, {res: 'EP'}], ['s2', 'wc', 6, 8], ['P', 'puits', 6, 0]], l: [['L', 'tr', '', '', ['s', 'X']], ['L2', 'tr', '', '', ['s2', 'P']]]}), RES(['eu-ep']));
  [['eu-ep d\'origine (NC)', wcEP(), 's', '"non" non=Réseau EP départemental'],
   ['eu-ep en réserve, écartée', dec(wcEP(RES(['eu-ep'])), {'eu-ep:s': {st: 'ecartee'}}), 's', '"non" non=Réseau EP départemental'],
   ['eu-ep à arbitrer', wcEP(BAR({'eu-ep': 'arbitrer'})), 's', '"non" non=Réseau EP départemental'],
   ['eu-ep en réserve, retouchée en NC', dec(wcEP(RES(['eu-ep'])), {'eu-ep:s': {nc: true}}), 's', '"non" non=Réseau EP départemental'],
   ['eu-ep mise en réserve dans Contrôles avant 13.4 (sans marque)', dec(wcEP(), {'eu-ep:s': {nc: false}}), 's', '"non" non=Réseau EP départemental'],
   ['eu-sol en réserve, eu-milieu NC', drainMil(RES(['eu-sol'])), 's', '"non" non=Drain d\'infiltration : rejet au sol (milieu naturel)+Milieu naturel'],
   ['fosse douteuse retenue dans Contrôles, eu-ep présumée et « fosse » en réserve', dec(avec(serie(['EP'], 'EP'), RES(['eu-ep', 'fosse'])), {'fosse:F': {st: 'retenue'}}), 'wc', '"non" non=Fosse septique'],
   ['fosse fusionnée NC, eu-ep en réserve : le WC', avec(serie(['EP'], 'EP', 'wc', LL), RES(['eu-ep'])), 'wc', '"non" non=Fosse septique'],
   ['la même : le lave-linge', avec(serie(['EP'], 'EP', 'wc', LL), RES(['eu-ep'])), 'll', '"non" non=Fosse septique'],
   ['WC vers un puits, eu-puits forcé en réserve', vers('wc', 'puits', {}, RES(['eu-puits'])), 's', '"non" non=Puits : rejet dans un puits'],
   ['WC vers un puits, eu-puits mis en réserve dans Contrôles (marqué)', dec(vers('wc', 'puits', {}), {'eu-puits:s': {nc: false, natChoix: true}}), 's', '"non" non=Puits : rejet dans un puits'],
   ['deux WC, l\'un vers le réseau EP (eu-ep en réserve), l\'autre vers un puits', deuxWC, 's', '"non" non=Puits : rejet dans un puits']
  ].forEach(([n, d, id, att]) => verifie('d3 ' + n, lig(d, id), att));
})();

/* d4 (scénario 5, option a) : réserve marquée (natChoix : choisie à partir de 13.4) dans doc.decisions, sans barème ; nature au dossier (nat,
   tirée des enregistrements reliés par VCroquis.natDossier) : réserve marquée, réserve du barème non retouchée (auto.nc false), réserve
   choisie avant 13.4, NC, à arbitrer ; ep-puits marqué (la règle du puits de m150) */
(function(){
  const recEP = (champs, auto) => [Object.assign({id: 'r1', reseau: 'EU', observation: 'WC : rejet au réseau EP', croquis: {cle: 'eu-ep:s', objId: 's', auto: {obs: 'WC : rejet au réseau EP', reseau: 'EU', nc: auto}}}, champs)];
  const nd = recs => typeof V.natDossier === 'function' ? V.natDossier(recs) : undefined;
  verifie('d4 natDossier : nature au dossier par clé', JS(nd(recEP({nc: false, natChoix: true}, true))), '{"eu-ep:s":{"nc":false,"arb":false,"choix":true,"bar":false}}');
  [['réserve marquée dans doc.decisions', lig(dec(wcEP(), {'eu-ep:s': {nc: false, natChoix: true}}), 's'), '"" resB eu-ep:s'],
   ['réserve marquée au dossier', lig(wcEP(), 's', nd(recEP({nc: false, natChoix: true}, true))), '"" resB eu-ep:s'],
   ['réserve du barème au dossier, non retouchée', lig(wcEP(RES(['eu-ep'])), 's', nd(recEP({nc: false}, false))), '"" resB eu-ep:s'],
   ['réserve choisie au dossier avant 13.4 (sans marque)', lig(wcEP(), 's', nd(recEP({nc: false}, true))), '"non" non=Réseau EP départemental'],
   ['réserve du barème retouchée en NC au dossier', lig(wcEP(RES(['eu-ep'])), 's', nd(recEP({nc: true}, false))), '"non" non=Réseau EP départemental'],
   ['réserve du barème mise à arbitrer au dossier', lig(wcEP(RES(['eu-ep'])), 's', nd(recEP({arbitrer: true}, false))), '"non" non=Réseau EP départemental'],
   ['descente vers un puits, ep-puits marqué en réserve', lig(dec(vers('descente', 'puits', {}), {'ep-puits:s': {nc: false, natChoix: true}}), 's'), '"" resB ep-puits:s']
  ].forEach(([n, o, att]) => verifie('d4 ' + n, o, att));
})();

/* d5 (témoins) : sans réserve de rejet comptée, aucune ligne ne porte resB ni resCles (sorties de constatDeduit inchangées) : les croquis de
   d1 à d4 sans barème, ou avec le barème d'origine */
(function(){
  const scenes = [wcEP, b => vers('descente', 'boite', {res: 'EU'}, b), b => vers('wc', 'exutoire', ETANG, b), sureF, drainMil, puisTP, b => avec(serie(['EP'], 'EP', 'wc', LL), b),
    b => avec(serie(['EP'], 'EP'), b), b => vers('wc', 'puits', {}, b), b => vers('descente', 'puits', {}, b)];
  const ec = [];
  scenes.forEach((f, i) => [undefined, ORIG()].forEach(b => {
    const d = f(b), rows = V.constatDeduit(copie(d), V.analyser(copie(d), 'edl')).rows.filter(r => 'resB' in r || 'resCles' in r);
    if (rows.length) ec.push(i + (b ? ' (barème d\'origine)' : '') + ' : ' + rows.map(r => r.id).join(','));
  }));
  R.ok(!ec.length, 'd5 ' + scenes.length + ' croquis sans barème ou au barème d\'origine : aucune ligne ne porte resB ni resCles' + (ec.length ? ' (' + ec.join(' ; ') + ')' : ''));
})();

/* ---------- m265 (D2) : la boîte au réseau indiqué, suivie d'un regard public au réseau contraire ---------- */
/* e1 : descente (elle est au bon réseau : la boîte seule est en défaut) puis WC ; boite-col d'origine, en réserve, à arbitrer. Le même dessin
   vers un collecteur « EP » sert de témoin : même nature, même conclusion, au nom de l'ouvrage près */
(function(){
  const suite = (s, pub, b) => avec(doc({o: [['s', s, 0, 12], ['B', 'boite', 0, 6, {res: 'EU'}], ['V', pub ? 'regard_pub' : 'jonction', 0, 0, pub ? {res: 'EP'} : {}]],
    l: [['L1', 'tr', '', '', ['s', 'B']], ['L2', 'tr', '', '', ['B', 'V']]].concat(pub ? [] : [['C', 'col', 'EP', '', [[-10, 0], 'V', [10, 0]]]])}), b);
  [['d\'origine', undefined, 'NC:retenue | non_conformes', 'NC:retenue,eu-ep:s:NC:retenue | non_conformes'],
   ['réglée en réserve', BAR({'boite-col': 'reserve'}), 'R:bar:retenue | reserves', 'R:bar:retenue,eu-ep:s:NC:retenue | non_conformes'],
   ['réglée à arbitrer', BAR({'boite-col': 'arbitrer'}), 'NC:arb:bar:arbitrer | arbitrer', 'NC:arb:bar:arbitrer,eu-ep:s:NC:retenue | non_conformes']
  ].forEach(([n, b, desc, wc]) => [['descente', desc], ['wc', wc]].forEach(([s, att]) => {
    verifie('e1 ' + s + ', boîte « EU », regard public « EP », boite-col ' + n, sig(suite(s, true, b)), 'boite-col:B:V:' + att);
    verifie('e1 témoin : ' + s + ', boîte « EU », collecteur « EP », boite-col ' + n, sig(suite(s, false, b)), 'boite-col:B:C:' + att);
  }));
})();

/* c7 (scénarios 1 et 9 ; D3) : sans doc.bareme, ou avec le barème d'origine complet, vide, en tableau, en chaîne, de valeurs inconnues ou à
   tables en tableau : mêmes anomalies et même conclusion (état des lieux et avant-projet, mode intégré compris) sur la démonstration et 30
   croquis du générateur (exutoires, drains) ; même plan PDF pour la démonstration (état des lieux et avant-projet) */
async function c7(){
  if (!V.BAREME) return;
  const Gen = require('./generateur.js'), TOUS = Gen.EXUTOIRES.concat(['infiltration', 'puits', 'exutoire']);
  const demo = copie(V.demoCroquis(null)), croquis = [['démonstration', demo]];
  for (let g = 1; g <= 30; g++) croquis.push(['graine ' + g, doc(Gen.gen(g, {avp: g % 3 === 0, pLoop: (g % 10) / 10, maxN: 2 + g % 7, maxS: 1 + g % 4, maxC: g % 3, exutoires: TOUS, drains: true, sources: Gen.SOURCES}))]);
  const INC = BAR(); V.BAREME.regles.forEach(g => { INC.regles[g.cle] = 'conforme'; }); V.BAREME.manu.forEach(l => { INC.manu[l.cle] = 'NC'; });
  const formes = [['d\'origine', ORIG()], ['vide', {}], ['en tableau', []], ['en chaîne', 'nc'], ['de valeurs inconnues', INC], ['à tables en tableau', {v: 1, regles: ['nc'], manu: 'nc'}]];
  const ecarts = []; let n = 0;
  croquis.forEach(([nom, d]) => ['edl', 'avp'].forEach(mode => [undefined, []].forEach(ext => {
    const s0 = sig(d, ext, mode);
    formes.forEach(([f, b]) => { n++; const s = sig(avec(copie(d), copie(b)), ext, mode); if (s !== s0) ecarts.push(nom + ' ' + mode + (ext ? ' intégré' : '') + ', barème ' + f + ' : ' + s + ' / ' + s0); });
  })));
  R.ok(!ecarts.length, 'c7 ' + croquis.length + ' croquis, ' + n + ' comparaisons : barème d\'origine, vide, en tableau, en chaîne, de valeurs inconnues, à tables en tableau : mêmes anomalies et même conclusion que sans doc.bareme'
    + (ecarts.length ? ' (' + ecarts.length + ' écarts ; ' + ecarts.slice(0, 2).join(' ; ') + ')' : ''));
  const P = rendus(charger({pdf: true})), pe = [];
  for (const mode of ['edl', 'avp']){
    const a = JS(await P.pdf(demo, {mode})), b = JS(await P.pdf(avec(copie(demo), ORIG()), {mode}));
    if (a !== b || /ERR/.test(a)) pe.push(mode + (/ERR/.test(a) ? ' (exception)' : ''));
  }
  R.ok(!pe.length, 'c7 démonstration, plan PDF en état des lieux et en avant-projet : le même avec le barème d\'origine que sans doc.bareme' + (pe.length ? ' (écart : ' + pe.join(', ') + ')' : ''));
}

c7().then(() => R.fin(), e => { R.ok(false, 'c7 exception : ' + (e && e.stack || e)); R.fin(); });
