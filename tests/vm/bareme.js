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
// usage : node tests/vm/bareme.js [-v] [--app=<dossier>]
'use strict';
const fs = require('fs'), path = require('path');
const {charger, rapport} = require('./charger.js');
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

R.fin();
