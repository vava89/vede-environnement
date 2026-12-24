// « Annuler » et « Rétablir » du croquis et copies des anomalies retirées du dossier (m238 et m237 ; points 32 et 31 de la liste triée de
// .claude/conception-mineurs.md et limite de m227), dans Chromium, sur des plans fictifs injectés. Chaque suite d'actions est défaite puis
// refaite pas à pas, une ou plusieurs fois ; à chaque pas, le croquis (dessin, décisions, copies du retrait, textes montrés dans Contrôles et
// textes qui entreraient au dossier) et les anomalies du dossier doivent être ceux notés au premier passage (D1).
// a1 (T1, test qui reproduit) : « Regard EU : sans cunette » au dossier, « Reprendre le barème des Réglages » (cunette à arbitrer) l'en sort,
//     texte saisi dans Contrôles ; après deux « Annuler » et deux « Rétablir », trois fois, la saisie est montrée et « Retenue » la met au
//     dossier, même enregistrement (avant : texte de la règle, sans message). a2 : de même pour la préconisation. a3 : deux regards sans
//     cunette sortis et une boîte manquante entrée du même pas, texte sur l'un, préconisation sur l'autre, « Réserve » sur le premier.
// b1 (T2) : fosse peut-être traversée, texte saisi, puis arrivée supprimée (la fosse entre au dossier avec lui) ; deux « Annuler » : texte
//     d'origine, dans Contrôles comme au dossier si l'arrivée est de nouveau supprimée (avant : la saisie restait) ; « Rétablir » : la saisie.
// c1 à c3 (T3) : retrait confirmé d'une anomalie complétée au dossier, puis saisie ; anomalie de la liste rapide supprimée, puis rendue ;
//     « Écartée », saisie, nature, « Retenue ».
// d1, d2 (T4) : anomalie retouchée au dossier entre « Annuler » et « Rétablir », puis entre « Rétablir » et « Annuler » : sa saisie du dossier
//     l'emporte et reste, comme avant (témoin) ; une autre anomalie retouchée n'y change rien. d3, témoin : entrée au dossier par le dessin,
//     puis retouchée au dossier : « Annuler » garde cette saisie. d4, témoin : retirée, retenue, puis placée à la main sur un autre objet :
//     « Annuler » la laisse à cette place.
// e1 (T5) : croquis fermé et rouvert après « Annuler » et « Rétablir » : la saisie est là, « Retenue » la met au dossier ; e2, témoin : croquis
//     enregistré par la v1.7.8, copies et rangs lus à l'identique.
// f1 à f3 : croquis supprimé puis refait, l'anomalie gardée au dossier sans lien est reprise par une règle, sur « Non-conformité » dans
//     Contrôles (f1) ou quand on supprime un regard ou un tuyau voisin (f2, f3 : elle prend la place de l'anomalie qu'avait cette règle) ;
//     « Annuler » la délie de nouveau, telle qu'elle était, et rend l'anomalie remplacée (avant : la gardée sortait du dossier en f1, et
//     l'anomalie remplacée ne revenait pas en f2 et f3). f4 : reprise pendant une saisie au dossier sur une autre anomalie, où rien n'est noté ;
//     « Annuler » du pas d'avant les sort toutes deux sans perdre ni l'une ni l'autre saisie (c1f3e96 : de même ; une première version de m238
//     perdait celle de la gardée). f5, témoin : reprise, puis placée à la main sur un autre objet : « Annuler » la laisse à cette place.
//     f6 : gardée « à arbitrer » au dossier, reprise par « Non-conformité » : « Annuler » la rend telle quelle.
// f7, f8 : gardée placée à la main sur un regard X, un autre regard sans cunette (il a son anomalie), puis X effacé. f7 : « Annuler » la remet
//     sur X, l'autre regard garde la sienne (avant : il prenait la gardée, et la sienne disparaissait). f8 : étiquette déplacée dans l'aperçu
//     du plan, le regard prend la gardée à ce pas ; « Annuler » de l'aperçu rend l'étiquette et les deux anomalies (une première version de
//     m238 répondait « Rien à annuler dans l'aperçu »).
// g1 à g3 (m237) : croquis supprimé puis refait, texte saisi dans Contrôles, puis « Non-conformité » : la gardée est reprise au premier
//     toucher, avec cette nature et ce texte ; « Annuler » la rend au dossier telle quelle, sans lien, « Rétablir » redonne l'une et l'autre :
//     sans photo (g1), avec une photo (g2), avec une photo et une nature venue d'une anomalie type, rendue avec sa marque (g3).
// Sur c1f3e96 (9/28) échouent a1 à a3, b1, c2 (« Rétablir » donnait à la copie un rang plus récent), d2, e1, f1 à f3, f6 à f8 et g1 à g3 ;
// c1, c3, d1, d3, d4, e2, f4 et f5 y passent.
// Données fictives seulement.
// usage : node tests/navigateur/annuler.js [-v] [--app=<dossier>]
'use strict';
const C = require('./commun');
const R = C.rapport('annuler');
const JS = x => JSON.stringify(x);
const PAN = '.vc .vc-panneau:not([hidden]) .vc-pcorps';
const TXT = 'Texte fictif saisi à la main', PRE = 'Préconisation fictive saisie à la main', CU = 'Regard EU : sans cunette', PCU = 'Création d\'une cunette';
const Pv = (id, t, x, y, q) => C.P(id, t, x, y, Object.assign({meth: ['eau'], visitable: 'oui', cote: 'avant', tampon: 'fonte'}, q || {}));

const controles = async p => { await p.evaluate(() => window.__vcEd.ouvrirPanneau('controles')); await C.pause(p, 60); };
const annuler = async p => { await p.evaluate(() => window.__vcEd.annuler()); await controles(p); }, retablir = async p => { await p.evaluate(() => window.__vcEd.refaire()); await controles(p); };
/* photo du croquis et du dossier, en parties : dessin, décisions et anomalies du croquis, barème ; copies du retrait ; textes des cartes de
   Contrôles ; pour chaque anomalie hors du dossier, ce qui y entrerait si elle était retenue ; anomalies du dossier */
const photo = p => p.evaluate(PAN => {
  const T = window.__VT, V = window.VCroquis, ed = window.__vcEd, S = ed.etat, v = T.S.visites[0], cp = x => JSON.parse(JSON.stringify(x)), d = S.doc, recs = T.S.anoms.filter(a => a.visiteId === v.id);
  const entrerait = ed.liste().filter(a => !a.appId).map(a => {
    const d2 = cp(d), m = (d2.anomManu || []).find(x => x.id === a.cle); (m || (d2.decisions[a.cle] = d2.decisions[a.cle] || {})).st = 'retenue';
    const c = V.reconcilier(d2, null, cp(recs), {}).creer.find(x => x.croquis.cle === a.cle); return [a.cle, c ? [c.observation, c.preconisation, c.nc, !!c.arbitrer, !!c.natFixe] : null]; });
  return {dessin: JSON.stringify([d.el, d.decisions, d.anomManu, d.bareme || null]), copies: JSON.stringify(Object.keys(d.sauvegardes || {}).sort().map(k => [k, d.sauvegardes[k]])),
    cartes: JSON.stringify([...document.querySelectorAll(PAN + ' textarea')].map(t => [t.dataset.a, t.dataset.cle || t.dataset.id, t.dataset.k, t.value])), entrerait: JSON.stringify(entrerait),
    dossier: JSON.stringify(recs.map(a => [a.croquis && (a.croquis.cle || 'sans lien : ' + a.croquis.regle), a.id, a.createdAt, a.observation, a.preconisation, a.nc, !!a.arbitrer, !!a.natFixe, a.reseau, a.installation, a.localisation]).sort())};
}, PAN);
/* actions faites l'une après l'autre (un pas d'annulation chacune), puis toutes défaites et refaites, tours fois : écarts avec les photos */
const allerRetour = async (p, actions, tours) => {
  const ph = [], ecarts = [], voir = async (i, quoi) => { const q = await photo(p); Object.keys(q).forEach(k => { if (q[k] !== ph[i][k]) ecarts.push(quoi + ', pas ' + i + ' : ' + k); }); };
  await controles(p); ph.push(await photo(p));
  for (const a of actions){ await a(); await controles(p); ph.push(await photo(p)); }
  for (let t = 1; t <= tours; t++){
    for (let i = actions.length - 1; i >= 0; i--){ await annuler(p); await voir(i, 'Annuler'); }
    for (let i = 1; i <= actions.length; i++){ await retablir(p); await voir(i, 'Rétablir'); }
  }
  return ecarts;
};
const vu = e => e.length ? e.length + ' écarts : ' + e.slice(0, 4).join(' ; ') : 'aucun écart';
/* carte de l'anomalie c dans Contrôles et au dossier : statut, observation, préconisation ; enregistrement */
const carte = (p, c) => p.evaluate(([PAN, c]) => { const T = window.__VT, ed = window.__vcEd, y = ed.liste().find(a => a.cle === c), r = T.S.anoms.find(x => x.croquis && x.croquis.cle === c);
  const t = k => { const b = document.querySelector(PAN + ' textarea[data-a="decTxt"][data-cle="' + c + '"][data-k="' + k + '"]') || (r && document.querySelector(PAN + ' textarea[data-a="recTxt"][data-id="' + r.id + '"][data-k="' + k + '"]')); return b ? b.value : '-'; };
  return [y ? y.st : 'absente', t('obs'), t('preco'), r ? 'dossier' : 'hors'].join(' | '); }, [PAN, c]);
const rec = (p, c) => p.evaluate(c => { const r = window.__VT.S.anoms.find(x => x.croquis && x.croquis.cle === c); return r ? {id: r.id, obs: r.observation, preco: r.preconisation, nc: r.nc, fixe: r.natFixe === true} : null; }, c);
const remplir = async (p, sel, v) => { await p.fill(PAN + ' ' + sel, v); await p.evaluate(() => document.activeElement.blur()); await C.pause(p, 120); };
const saisir = (p, c, k, v) => remplir(p, 'textarea[data-a="decTxt"][data-cle="' + c + '"][data-k="' + k + '"]', v);
const saisirDossier = async (p, c, k, v) => remplir(p, 'textarea[data-a="recTxt"][data-id="' + (await rec(p, c)).id + '"][data-k="' + k + '"]', v);
/* attente avant chaque bouton : un second toucher au même endroit en moins de 600 ms est ignoré (m234) */
const puce = async (p, a, c, v) => { await C.pause(p, 650); await p.click('.vc .vc-chip[data-a="' + a + '"][data-cle="' + c + '"][data-v="' + v + '"]'); await C.pause(p, 120); };
const confirmer = async p => { await C.pause(p, 650); await p.click('.vc .vc-modal [data-r="1"]'); await C.pause(p, 150); };
const supprimer = async (p, id) => { await p.evaluate(id => window.__vcEd.selectionner(id), id); await C.pause(p, 650); await p.click(PAN + ' [data-a="supprimer"]'); await C.pause(p, 120); };
/* cunette du regard id vue : son anomalie, complétée au dossier, y reste ; placée à la main sur la boîte. Place de chaque anomalie du dossier */
const placerSurB = async (p, id) => {
  for (const [sel, b] of [[id, 'prop"][data-k="cunette"][data-v="oui'], ['', 'recDeplacer'], ['B', 'anomAjout'], ['', 'recIci']]){
    if (sel) await p.evaluate(x => window.__vcEd.selectionner(x), sel); else if (b === 'recDeplacer') await controles(p);
    await C.pause(p, 650); await p.click(PAN + ' [data-a="' + b + '"]'); }
  await C.pause(p, 120); return places(p);
};
const places = p => p.evaluate(() => window.__VT.S.anoms.filter(a => a.croquis).map(a => [a.preconisation, a.croquis.objId || 'sans place', a.id]).sort());
const reprendre = async p => { await p.evaluate(() => window.__vcEd.ouvrirPanneau('reglages')); await C.pause(p, 650); await p.click(PAN + ' button[data-a="baremeReprendre"]'); await confirmer(p); };

/* suite d'objets reliés, du premier au collecteur EU (à y = y0) */
const chaine = (objs, y0, plus) => { const o = objs.concat([C.J('j', 0, y0)]), I = C.index(o); return o.concat(objs.map((x, i) => C.L('L' + i, 'tr', [x.id, o[i + 1].id], I)), [C.L('K', 'col', [[-6, y0], 'j', [6, y0]], I)], plus || []); };
const w = y => Pv('s', 'wc', 0, y), bEU = y => Pv('B', 'boite', 0, y, {res: 'EU'}), r0 = (id, y) => Pv(id, 'regard', 0, y, {cunette: 'non'});
const ORIGINE = {v: 1, regles: {}, manu: {}}, ARB = {v: 1, regles: {cunette: 'arbitrer'}, manu: {}};
/* plan fictif neuf, dossier vidé ; bareme : celui du croquis ; tablette : celui des Réglages, que « Reprendre » prend */
const neuf = async (p, el, o) => {
  o = o || {};
  await p.evaluate(async ([b, t]) => { const T = window.__VT, S = window.__vcEd.etat; for (const a of T.S.anoms.splice(0)) await T.DB.del('anomalies', a.id); S.doc.bareme = b; S.baremeApp = t; S.doc.sauvegardes = {}; S.doc.seq = 0; }, [o.bareme || ORIGINE, o.tablette || ARB]);
  await C.injecter(p, {el, mode: 'edl', anomManu: o.anomManu}); await controles(p);
};
const deplier = async p => { await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id; T.render(); }); await C.pause(p, 300); };
/* croquis enregistré, fermé puis rouvert, Contrôles ouvert */
const fermerEtRouvrir = async p => {
  await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 300); await C.fermerCroquis(p);
  await deplier(p); await C.ouvrirCroquis(p, {dejaCommence: true}); await p.waitForFunction(() => !!document.querySelector('#modal-root .vc'), null, {timeout: 8000}); await C.pause(p, 200); await controles(p);
};

async function barreme(p){
  const X = 'cunette:R1', plan = () => chaine([w(28), r0('R1', 22), bEU(8)], 4);
  /* a1, a2 (T1) */
  for (const [n, k, v, attendu] of [['a1', 'obs', TXT, 'arbitrer | ' + TXT + ' | ' + PCU + ' | hors'], ['a2', 'preco', PRE, 'arbitrer | ' + CU + ' | ' + PRE + ' | hors']]){
    await neuf(p, plan()); const id = (await rec(p, X)).id;
    const e = await allerRetour(p, [() => reprendre(p), () => saisir(p, X, k, v)], 3), c = await carte(p, X); await puce(p, 'dec', X, 'retenue'); const z = await rec(p, X);
    R.ok(c === attendu && !!z && z[k] === v && z.id === id, n + ' cunette sortie du dossier par « Reprendre », ' + (k === 'obs' ? 'texte' : 'préconisation') + ' saisi' + (k === 'obs' ? '' : 'e') + ', « Annuler » et « Rétablir » : la saisie est montrée, « Retenue » la met au dossier (' + JS({c, dossier: z && z[k], memeId: !!z && z.id === id}) + ')');
    R.ok(!e.length, n + ' : trois allers-retours, croquis et dossier identiques à chaque pas (' + vu(e) + ')');
  }
  /* a3 : le même pas en sort deux (R1, R2) et en fait entrer une (évier → second collecteur EU, sans boîte) */
  const ev = Pv('e', 'evier', 14, 16), j2 = C.J('j2', 14, 4), I = C.index([ev, j2]), SB = 'sansboite:K2:EU';
  await neuf(p, chaine([w(28), r0('R1', 22), r0('R2', 16), bEU(8)], 4, [ev, j2, C.L('Le', 'tr', ['e', 'j2'], I), C.L('K2', 'col', [[8, 4], 'j2', [20, 4]], I)]), {tablette: {v: 1, regles: {cunette: 'arbitrer', sansboite: 'nc'}, manu: {}}});
  const e3 = await allerRetour(p, [() => reprendre(p), () => saisir(p, X, 'obs', TXT), () => saisir(p, 'cunette:R2', 'preco', PRE), () => puce(p, 'decNc', X, '0')], 2), z3 = [await rec(p, X), await rec(p, SB)], c3 = await carte(p, 'cunette:R2');
  R.ok(!e3.length && z3[0] && z3[0].obs === TXT && z3[0].nc === false && z3[0].fixe && !!z3[1] && c3 === 'arbitrer | ' + CU + ' | ' + PRE + ' | hors',
    'a3 deux anomalies sorties et une entrée du même pas, texte, préconisation, « Réserve » : tout revient à chaque pas (' + vu(e3) + ' ; ' + JS([z3[0] && z3[0].obs, z3[0] && z3[0].nc, !!z3[1], c3]) + ')');
}

/* fosse peut-être traversée : une arrivée laissée libre (Arr) ; supprimée, la fosse n'est plus douteuse et entre au dossier */
const planFosse = () => { const F = [w(20), Pv('R1', 'regard', 0, 16), Pv('F', 'fosse', 0, 13), Pv('R3', 'regard', 0, 10)], I = C.index(F), tr = (id, v) => C.L(id, 'tr', v, I, {res: 'EU'});
  return F.concat([tr('L1', ['s', 'R1']), tr('A', ['R1', 'F']), tr('BB', ['F', 'R3']), tr('S', ['R3', [0, 6]]), tr('Arr', [[-5, 16], 'R1'])]); };
async function fosse(p){
  const F = 'fosse:F'; await neuf(p, planFosse()); const c0 = await carte(p, F), OBS = c0.split(' | ')[1];
  const e = await allerRetour(p, [() => saisir(p, F, 'obs', TXT), () => supprimer(p, 'Arr')], 2), z2 = await rec(p, F);
  await annuler(p); await annuler(p); const c1 = await carte(p, F); await supprimer(p, 'Arr'); const z1 = await rec(p, F);
  R.ok(/^arbitrer/.test(c0) && /^Fosse septique/.test(OBS) && c1 === c0 && !!z1 && z1.obs === OBS && !!z2 && z2.obs === TXT,
    'b1 fosse, texte saisi puis entrée au dossier par le dessin ; deux « Annuler » : texte d\'origine, dans Contrôles et au dossier ; deux « Rétablir » : la saisie (' + JS({c1, dossier: z1 && z1.obs, retabli: z2 && z2.obs}) + ')');
  R.ok(!e.length, 'b1 : deux allers-retours, croquis et dossier identiques à chaque pas (' + vu(e) + ')');
}

async function retraits(p){
  const X = 'cunette:R1', plan = () => chaine([w(28), r0('R1', 22), bEU(8)], 4), DOS = 'Préconisation fictive du dossier';
  /* c1 : complétée au dossier, retirée (« Retirer » confirmé), texte saisi, retenue */
  await neuf(p, plan()); await saisirDossier(p, X, 'preco', DOS); await controles(p); const id = (await rec(p, X)).id;
  const e1 = await allerRetour(p, [async () => { await puce(p, 'dec', X, 'ecartee'); await confirmer(p); }, () => saisir(p, X, 'obs', TXT), () => puce(p, 'dec', X, 'retenue')], 2), z1 = await rec(p, X);
  R.ok(!e1.length && !!z1 && z1.obs === TXT && z1.preco === DOS && z1.id === id, 'c1 retrait confirmé d\'une anomalie complétée, texte saisi, « Retenue » : tout revient à chaque pas (' + vu(e1) + ' ; ' + JS(z1) + ')');
  /* c2 : anomalie de la liste rapide, complétée au dossier, supprimée (« Supprimer » confirmé) */
  const M = 'm-fictif', sup = async () => { await C.pause(p, 650); await p.click('.vc [data-a="anomSuppr"][data-cle="' + M + '"]'); await confirmer(p); };
  await neuf(p, chaine([w(28), Pv('R1', 'regard', 0, 22), bEU(8)], 4), {anomManu: [{id: M, objId: 'R1', reseau: 'EU', obs: 'Regard : cassé ou fissuré', preco: 'Réhabilitation du regard', nc: true, st: 'retenue'}]});
  await saisirDossier(p, M, 'preco', DOS); await controles(p); const idM = (await rec(p, M)).id, e2 = await allerRetour(p, [sup], 2), parti = await rec(p, M); await annuler(p); const z2 = await rec(p, M);
  R.ok(!e2.length && parti === null && !!z2 && z2.preco === DOS && z2.id === idM, 'c2 anomalie de la liste rapide supprimée, puis rendue avec sa saisie du dossier (' + vu(e2) + ' ; ' + JS(z2) + ')');
  /* c3 : « Écartée », texte, nature, « Retenue » */
  await neuf(p, plan()); const e3 = await allerRetour(p, [() => puce(p, 'dec', X, 'ecartee'), () => saisir(p, X, 'obs', TXT), () => puce(p, 'decNc', X, '0'), () => puce(p, 'dec', X, 'retenue')], 2), z3 = await rec(p, X);
  R.ok(!e3.length && !!z3 && z3.obs === TXT && z3.nc === false && z3.fixe, 'c3 « Écartée », texte, « Réserve », « Retenue » : tout revient à chaque pas (' + vu(e3) + ' ; ' + JS(z3) + ')');
}

async function dossier(p){
  const X = 'cunette:R1', X2 = 'acces:R2', VUE = 'Regard sans cunette (fictif, vu sur place)', HAIE = 'Regard non accessible (fictif, haie)';
  const plan = () => chaine([w(28), r0('R1', 22), Pv('R2', 'regard', 0, 16, {acces: 'non'}), bEU(8)], 4), lire = async () => { const z = await rec(p, X); return (await carte(p, X)) + (z ? ' : ' + z.obs : ''); };
  /* d1, témoin (D3) : retouchée au dossier après « Annuler » ; « Rétablir » la retire avec cette saisie, plus récente que celle de Contrôles */
  await neuf(p, plan()); await reprendre(p); await controles(p); await saisir(p, X, 'obs', TXT); await annuler(p); await annuler(p);
  await saisirDossier(p, X, 'obs', VUE); const d = []; await retablir(p); d.push(await lire()); await retablir(p); d.push(await lire()); await annuler(p); await annuler(p); d.push(await lire());
  R.ok(JS(d) === JS(['arbitrer | ' + VUE + ' | ' + PCU + ' | hors', 'arbitrer | ' + VUE + ' | ' + PCU + ' | hors', 'retenue | ' + VUE + ' | ' + PCU + ' | dossier : ' + VUE]),
    'd1, témoin : retouchée au dossier après « Annuler » : sa saisie du dossier l\'emporte à « Rétablir » et reste à « Annuler » (' + JS(d) + ')');
  /* d2 : une autre anomalie retouchée au dossier au même moment */
  await neuf(p, plan()); await reprendre(p); await controles(p); await saisir(p, X, 'obs', TXT); await annuler(p); await annuler(p);
  await saisirDossier(p, X2, 'obs', HAIE); await retablir(p); await retablir(p); const a = await lire(); await puce(p, 'dec', X, 'retenue'); const z = [await rec(p, X), await rec(p, X2)];
  R.ok(a === 'arbitrer | ' + TXT + ' | ' + PCU + ' | hors' && !!z[0] && z[0].obs === TXT && !!z[1] && z[1].obs === HAIE, 'd2 une autre anomalie retouchée au dossier entre « Annuler » et « Rétablir » : la saisie revient quand même (' + JS([a, z.map(x => x && x.obs)]) + ')');
  /* d3, témoin (D3) : entrée au dossier par le dessin, puis retouchée au dossier : « Annuler » (le premier ne fait que prévenir) l'en sort avec cette saisie */
  const F = 'fosse:F', FV = 'Fosse septique traversée (fictif, vu sur place)', f = [], voirF = async () => { const z = await rec(p, F), c = (await carte(p, F)).split(' | '); f.push([c[1], c[3], z && z.id]); };
  await neuf(p, planFosse()); await supprimer(p, 'Arr'); await controles(p); await saisirDossier(p, F, 'obs', FV); const idF = (await rec(p, F)).id;
  await annuler(p); await annuler(p); await voirF(); await retablir(p); await voirF(); await annuler(p); await puce(p, 'dec', F, 'retenue'); await voirF();
  R.ok(JS(f) === JS([[FV, 'hors', null], [FV, 'dossier', idF], [FV, 'dossier', idF]]), 'd3, témoin : entrée au dossier par le dessin, retouchée au dossier : « Annuler » garde cette saisie, « Rétablir » ou « Retenue » la rend (' + JS(f.map(x => x.slice(0, 2))) + ')');
  /* d4, témoin (D3) : complétée au dossier, retirée, retenue, puis placée à la main sur un autre objet : « Annuler » la laisse à cette place, et la
     règle ne reçoit pas de nouveau sa copie (elle serait en double) */
  const DOS = 'Préconisation fictive du dossier'; await neuf(p, chaine([w(28), r0('R1', 22), bEU(8)], 4)); await saisirDossier(p, X, 'preco', DOS); await controles(p);
  await puce(p, 'dec', X, 'ecartee'); await confirmer(p); await puce(p, 'dec', X, 'retenue'); const g = await placerSurB(p, 'R1'); for (let i = 0; i < 3; i++) await annuler(p); const h = await places(p), c = await carte(p, X);
  R.ok(g.length === 1 && g[0][0] === DOS && g[0][1] === 'B' && JS(h) === JS(g) && c === ['ecartee', CU, PCU, 'hors'].join(' | '),
    'd4, témoin : retirée, retenue, puis placée à la main sur un autre objet : trois « Annuler » la laissent à cette place, sans copie en double (' + JS([g.map(x => x.slice(0, 2)), h.map(x => x.slice(0, 2)), c]) + ')');
}

/* « Supprimer ce croquis » garde au dossier, sans lien, une anomalie complétée ; croquis neuf, au plan el : une règle qui la retient la reprend */
const refaire = async (p, el, bareme) => {
  await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); ed.ouvrirPanneau('reglages'); }); await C.pause(p, 400);
  await p.click('.vc [data-a="docSuppr"]'); await confirmer(p); await p.waitForFunction(() => !document.querySelector('#modal-root .vc'), null, {timeout: 10000}); await C.pause(p, 300);
  await deplier(p); await C.ouvrirCroquis(p, {fond: false}); await p.evaluate(b => { const S = window.__vcEd.etat; S.doc.bareme = b; }, bareme); await C.injecter(p, {el, mode: 'edl'}); await controles(p);
};
async function gardee(p){
  const X = 'cunette:R1', DOS = 'Préconisation fictive du dossier', plan = ids => chaine([w(28)].concat(ids.map((id, i) => r0(id, 24 - 4 * i)), [bEU(8)]), 4);
  const lire = () => p.evaluate(() => window.__VT.S.anoms.map(a => [a.croquis && a.croquis.cle || 'sans lien', a.nc === false ? 'réserve' : 'NC', a.observation, a.preconisation].join(' | ')).sort());
  const marquer = type => p.evaluate(async type => { const T = window.__VT; for (const a of T.S.anoms){ a.photos = ['photo-fictive']; if (type) a.natType = {reseau: a.reseau, nature: 'reserve'}; await T.DB.put('anomalies', a); } }, type);
  const garder = async (ids, b, marque) => { await neuf(p, plan(['R1']), {bareme: ARB}); await puce(p, 'decNc', X, '0'); await saisirDossier(p, X, 'preco', DOS); if (marque) await marquer(marque === 2); await refaire(p, plan(ids), b); };
  /* f1 : règle « à arbitrer », texte saisi dans Contrôles, puis « Non-conformité » : l'anomalie gardée est reprise */
  await garder(['R7'], ARB); const Y = 'cunette:R7', av = [await carte(p, Y), await lire()];
  const e1 = await allerRetour(p, [() => saisir(p, Y, 'obs', TXT), () => puce(p, 'decNc', Y, '1')], 2), n1 = (await lire()).length, c1 = (await carte(p, Y)).split(' | '); await annuler(p); await annuler(p); const ap = [await carte(p, Y), await lire()];
  R.ok(!e1.length && n1 === 1 && c1[0] === 'retenue' && JS(av) === JS([['arbitrer', CU, PCU, 'hors'].join(' | '), [['sans lien', 'réserve', CU, DOS].join(' | ')]]) && JS(ap) === JS(av),
    'f1 croquis refait, texte saisi, puis « Non-conformité » qui reprend l\'anomalie gardée ; « Annuler » : elle reste au dossier, sans lien, comme avant, et la saisie est défaite (' + vu(e1) + ' ; ' + JS(ap) + ')');
  /* f2, f3 : deux regards sans cunette, la gardée n'est prise pour aucun ; le second supprimé (f2), ou le tuyau entre les deux (f3 : le texte du
     premier change), elle prend la place de l'anomalie intacte de l'autre ; « Annuler » ne la donne pas non plus à la règle du premier */
  for (const [n, id, K, nb] of [['f2', 'R8', Y, 1], ['f3', 'L1', 'cunette:R8', 2]]){
    await garder(['R7', 'R8'], ORIGINE); const l0 = await lire(), e = await allerRetour(p, [() => supprimer(p, id)], 2), l1 = await lire();
    R.ok(!e.length && l0.length === 3 && l1.length === nb && l1.indexOf([K, 'réserve', CU, DOS].join(' | ')) >= 0,
      n + ' ' + (n === 'f2' ? 'regard' : 'tuyau') + ' supprimé, l\'anomalie gardée reprise par une règle à la place de son anomalie : « Annuler » rend les trois, mêmes enregistrements (' + vu(e) + ' ; ' + JS([l0.length, l1]) + ')');
  }
  /* f4 : « Reprendre » fait entrer les deux regards, la gardée n'est prise pour aucun ; une saisie au dossier sur l'un, et elle prend la place
     de l'autre, sans pas d'annulation. « Annuler » (la barrière, puis « Reprendre ») sort les deux : la copie que porte l'état n'efface la
     saisie ni de l'un ni de l'autre */
  await garder(['R7', 'R8'], ARB); await reprendre(p); await controles(p); const Z = 'cunette:R8', AUT = 'Autre préconisation fictive', n4 = (await lire()).length;
  await saisirDossier(p, Y, 'preco', AUT); await controles(p); const z0 = await rec(p, Z), n5 = (await lire()).length;
  await annuler(p); await annuler(p); const c4 = [await carte(p, Y), await carte(p, Z)], n6 = (await lire()).length;
  await puce(p, 'dec', Z, 'retenue'); await puce(p, 'dec', Y, 'retenue'); const z4 = await rec(p, Z), y4 = await rec(p, Y);
  R.ok(n4 === 3 && n5 === 2 && n6 === 0 && !!z0 && z0.preco === DOS && JS(c4) === JS([['arbitrer', CU, AUT, 'hors'].join(' | '), ['arbitrer', CU, DOS, 'hors'].join(' | ')]) && JS(z4) === JS(z0) && !!y4 && y4.preco === AUT,
    'f4 anomalie gardée reprise par une règle pendant une saisie au dossier ; « Annuler » du pas d\'avant : les deux saisies du dossier sont dans Contrôles, « Retenue » les rend (' + JS([n4, n5, n6, c4, z4 && z4.preco]) + ')');
  /* f5, témoin (D3) : reprise (« Non-conformité »), puis placée à la main sur un autre objet ; « Annuler » (la barrière, la cunette, la nature) ne
     la délie pas : le placement est une action au dossier */
  await garder(['R7'], ARB); await puce(p, 'decNc', Y, '1'); const g5 = await placerSurB(p, 'R7'); for (let i = 0; i < 3; i++) await annuler(p); const h5 = await places(p), c5 = await carte(p, Y);
  R.ok(g5.length === 1 && g5[0][0] === DOS && g5[0][1] === 'B' && JS(h5) === JS(g5) && c5 === ['arbitrer', CU, PCU, 'hors'].join(' | '),
    'f5, témoin : anomalie gardée reprise, puis placée à la main sur un autre objet : trois « Annuler » la laissent à cette place (' + JS([g5, h5, c5].map(x => x.map ? x.map(y => y.slice(0, 2)) : x)) + ')');
  /* f6 : la gardée était « à arbitrer » au dossier (venue d'un type) ; « Annuler » la rend telle quelle, même si la reprise a pris la nature
     touchée (m237) */
  await garder(['R7'], ARB); await p.evaluate(() => { const a = window.__VT.S.anoms[0]; ['nc', 'natFixe', 'natChoix'].forEach(k => delete a[k]); a.arbitrer = true; a.natType = {reseau: a.reseau, nature: 'arbitrer'}; window.__vcEd.synchroniser(); });
  const brut = () => p.evaluate(() => JSON.stringify(window.__VT.S.anoms.map(a => Object.keys(a).sort().filter(k => k !== 'updatedAt' && a[k] != null).map(k => [k, a[k]]))));
  const b0 = await brut(); await controles(p); await puce(p, 'decNc', Y, '1'); const b1 = await rec(p, Y); await annuler(p); const b2 = await brut();
  R.ok(!!b1 && b2 === b0 && b0.indexOf('["arbitrer",true]') >= 0, 'f6 anomalie gardée « à arbitrer », reprise par « Non-conformité » : « Annuler » la rend sans lien, telle quelle (' + JS([!!b1, b2 === b0, b2.slice(0, 60)]) + ')');
  /* f7 : la gardée, sur X, n'a plus d'objet quand X est effacé ; « Annuler » la remet sur X, la règle de R1 ne la prend pas */
  const avecX = plan(['R1']), r1 = avecX.find(e => e.id === 'R1'); r1.p.cunette = 'oui'; r1.p.nom = 'Repère fictif'; r1.lab = null; avecX.push(Pv('X', 'regard', 14, 24, {cunette: 'oui'}));
  await garder([], ORIGINE); await C.injecter(p, {el: avecX, mode: 'edl'}); await controles(p); await C.pause(p, 650); await p.click(PAN + ' [data-a="recPlacer"]'); await C.pause(p, 120);
  await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat, x = S.doc.el.find(e => e.id === 'X'), c = S.vue.ecran(x.x, x.y); ed.tap(c.x, c.y); }); await C.pause(p, 120);
  const sansCunette = async () => { await p.evaluate(() => window.__vcEd.selectionner('R1')); await C.pause(p, 650); await p.click(PAN + ' [data-a="prop"][data-k="cunette"][data-v="non"]'); await C.pause(p, 120); };
  const ou = async () => (await places(p)).map(x => x.slice(0, 2).join(' | ')).sort(), sans = JS([PCU + ' | R1', DOS + ' | sans place'].sort());
  const g7 = await ou(), e7 = await allerRetour(p, [sansCunette, () => supprimer(p, 'X')], 2), h7 = await ou(); await annuler(p); const i7 = await ou(); await retablir(p); const j7 = await ou();
  R.ok(!e7.length && JS(g7) === JS([DOS + ' | X']) && JS(h7) === sans && JS(i7) === JS([PCU + ' | R1', DOS + ' | X'].sort()) && JS(j7) === sans,
    'f7 gardée placée sur un regard, effacé ensuite : « Annuler » la remet sur lui, l\'autre regard garde son anomalie (' + vu(e7) + ' ; ' + JS([h7, i7]) + ')');
  /* f8 : la même, X effacé ; étiquette de R1 déplacée dans l'aperçu du plan, puis « Annuler » de l'aperçu */
  const calcul = async () => { await p.waitForFunction(() => { const s = window.__vcEd.etat.pp, o = document.querySelector('.vc .vc-pp'); return !!s && !s.calcul && !!s.rel && o.getAttribute('aria-busy') !== 'true' && !o.querySelector('.vc-pp-cv').style.transform; }, null, {timeout: 15000}); await C.pause(p, 300); };
  const vue8 = async () => [await p.evaluate(() => { const S = window.__vcEd.etat, l = S.doc.el.find(e => e.id === 'R1').lab; return [!!(l && l.main), S.pp.pas]; }), await ou()];
  await p.evaluate(() => window.__vcEd.ouvrirApercu()); await calcul(); const a8 = await vue8();
  const m = await p.evaluate(() => { const s = window.__vcEd.etat.pp, z = document.querySelector('.vc .vc-pp .vc-pp-zone').getBoundingClientRect(), q = s.rel.marques.find(q => q.k === 'etiq' && q.page === 1 && q.id === 'R1'); return {x: z.left + s.ox + q.cx * s.k, y: z.top + s.oy + q.cy * s.k}; });
  await p.mouse.move(m.x, m.y); await p.mouse.down(); await p.mouse.move(m.x + 70, m.y + 30, {steps: 8}); await C.pause(p, 150); await p.mouse.up(); await calcul(); const b8 = await vue8();
  await C.pause(p, 650); await p.click('.vc .vc-pp [data-pp="annuler"]'); await calcul(); const c8 = await vue8(); await p.click('.vc .vc-pp [data-pp="fermer"]'); await C.pause(p, 450);
  R.ok(JS(a8) === JS([[false, 0], JSON.parse(sans)]) && JS(b8) === JS([[true, 1], [DOS + ' | R1']]) && JS(c8) === JS(a8),
    'f8 étiquette déplacée dans l\'aperçu, l\'autre regard prend la gardée ; « Annuler » de l\'aperçu rend l\'étiquette et les deux anomalies (' + JS([b8, c8]) + ')');
  await gardeePrise(p, {garder, lire, DOS});
}

/* g1 à g3 (m237 et m238 réunis) : l'anomalie gardée est reprise dès le premier toucher, avec la nature touchée et le texte saisi dans Contrôles ;
   « Annuler » la rend au dossier telle quelle, sans lien ; « Rétablir » redonne l'une et l'autre ; sans photo, avec une photo, et avec une
   photo et une nature venue d'une anomalie type (natType, que « Annuler » rend aussi : elle suit de nouveau le réseau et le texte) */
async function gardeePrise(p, G){
  const types = () => p.evaluate(() => JSON.stringify(window.__VT.S.anoms.map(a => a.natType || null)));
  for (const [n, marque, quoi] of [['g1', 0, 'sans photo'], ['g2', 1, 'avec photo'], ['g3', 2, 'avec photo, nature venue d\'une anomalie type']]){
    await G.garder(['R7'], ARB, marque); const Y = 'cunette:R7', av = [await carte(p, Y), await G.lire(), await types()];
    const e = await allerRetour(p, [() => saisir(p, Y, 'obs', TXT), () => puce(p, 'decNc', Y, '1')], 2), pris = [await G.lire(), await types()]; await annuler(p); await annuler(p); const ap = [await carte(p, Y), await G.lire(), await types()];
    R.ok(!e.length && JS(pris) === JS([[[Y, 'NC', TXT, G.DOS].join(' | ')], '[null]']) && JS(av[1]) === JS([['sans lien', 'réserve', CU, G.DOS].join(' | ')]) && (av[2] !== '[null]') === (marque === 2) && JS(ap) === JS(av),
      n + ' gardée ' + quoi + ', croquis refait, texte saisi puis « Non-conformité » : prise au premier toucher ; « Annuler » la rend telle quelle (' + vu(e) + ' ; ' + JS([pris, ap]) + ')');
  }
}

async function rouvert(p){
  const X = 'cunette:R1', plan = () => chaine([w(28), r0('R1', 22), bEU(8)], 4);
  /* e1 */
  await neuf(p, plan()); await reprendre(p); await controles(p); await saisir(p, X, 'obs', TXT); for (const f of [annuler, annuler, retablir, retablir]) await f(p);
  await fermerEtRouvrir(p); const c = await carte(p, X); await puce(p, 'dec', X, 'retenue'); const z = await rec(p, X);
  R.ok(c === 'arbitrer | ' + TXT + ' | ' + PCU + ' | hors' && !!z && z.obs === TXT, 'e1 « Annuler » et « Rétablir », croquis fermé et rouvert : la saisie est là, « Retenue » la met au dossier (' + JS([c, z && z.obs]) + ')');
  /* e2, témoin : croquis de la v1.7.8 ; R1 : saisie au rang de la copie ; R2 : saisie d'un rang plus ancien que sa copie (la copie l'emporte) */
  const cop = (id, seq) => ({id, createdAt: '2026-12-01T08:00:00.000Z', observation: CU, preconisation: PCU, localisation: '', installation: '', reseau: 'EU', photoNonRequise: false, categorie: 'autre', auto: {obs: CU, preco: PCU, reseau: 'EU', nc: true, installation: ''}, garde: false, seq});
  await neuf(p, chaine([w(28), r0('R1', 22), r0('R2', 16), bEU(8)], 4), {bareme: ARB});
  await p.evaluate(([dec, sv]) => { const d = window.__vcEd.etat.doc; d.decisions = dec; d.sauvegardes = sv; d.seq = 3; }, [{[X]: {obs: TXT, surCopie: {obs: 2}}, 'cunette:R2': {obs: TXT, surCopie: {obs: 1}}}, {[X]: cop('id-fictif-1', 2), 'cunette:R2': cop('id-fictif-2', 3)}]);
  await fermerEtRouvrir(p); const u = [await carte(p, X), await carte(p, 'cunette:R2')], g = await p.evaluate(() => { const d = window.__vcEd.doc(); return JSON.stringify([d.decisions, Object.keys(d.sauvegardes).sort().map(k => [k, d.sauvegardes[k].id, d.sauvegardes[k].seq]), d.seq]); });
  R.ok(JS(u) === JS(['arbitrer | ' + TXT + ' | ' + PCU + ' | hors', 'arbitrer | ' + CU + ' | ' + PCU + ' | hors']) && g === JS([{[X]: {obs: TXT, surCopie: {obs: 2}}, 'cunette:R2': {obs: TXT, surCopie: {obs: 1}}}, [[X, 'id-fictif-1', 2], ['cunette:R2', 'id-fictif-2', 3]], 3]),
    'e2, témoin : croquis enregistré par la v1.7.8, lu à l\'identique (' + JS(u) + ' ' + g.slice(0, 120) + ')');
}

(async () => {
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    for (const f of [barreme, fosse, retraits, dossier, gardee, rouvert]){
      try { await f(p); } catch (e){ R.ok(false, f.name + ' : exception du test : ' + (e && e.message || e)); }
    }
  } finally { R.ok(!A.erreurs.length, 'aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
  R.fin();
})();
