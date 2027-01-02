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
//     l'anomalie remplacée ne revenait pas en f2 et f3). f4 : reprise pendant le placement d'une autre anomalie, où rien n'est noté ;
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
// Cas h à n (m257 ; section m257 de .claude/conception-mineurs.md ; détail en tête de chaque fonction) :
// h1 à h4 (A) : gardée reprise par un croquis dont le barème met sa règle en réserve ; « Écartée » puis « Annuler » ou « Retenue », et un geste
//     de plus : nature, texte et conclusion du constat d'avant (avant : « Réserve », et le constat passait de non conforme à conforme).
//     h5 : la même, sortie du dossier, y revient par le jugement choisi ensuite sur la fiche de la destination : elle le suit ; h6, témoin.
// i1 à i4 (B) : observation vidée dans Contrôles, refusée comme au dossier (avant : anomalie au texte vide au dossier).
// j1 à j8 (C) : gardée reprise, puis complétée au dossier : « Annuler » la délie, avec sa nature et son texte d'avant le geste ; ce que le
//     dossier a changé depuis reste, à « Rétablir » aussi (avant : elle restait placée, avec la nature du geste défait).
// k1 à k7 (E1) : « Supprimer ce croquis » annonce la perte d'un texte écrit dans Contrôles ou sur la fiche d'un objet, hors du dossier.
// l1 à l3 (E2) : « La retirer aussi » ne laisse plus la gardée ambiguë : le croquis refait la reprend, sans doublon. l4 : la retirée était sur une
//     autre ligne du constat (descentes avant et arrière) : seule une descente de sa ligne reprend la gardée, dans tous les ordres. l5 : deux
//     regards, que rien ne distingue : le premier refait la prend (limite, que la question annonce), « Annuler » la délie. l6, témoin.
//     l7 (m263, D5) : le dossier passé par la v1.7.9 avant le croquis refait : aucune descente ne la prend ; placée à la main, elle remplace
//     l'anomalie neuve. Témoin : de même sans ce passage (retireeAussi, avant m263 : 13/14 ; après : 14/14).
// m1 à m4 (E3) : entrée au dossier par le dessin avec la nature ou le texte choisis dans Contrôles, elle en sort avec « Annuler ».
// n1 à n5 (E4) : deux regards, l'anomalie neuve du premier retouchée, « Écartée » ou supprimée : la gardée ne passe pas sur le second.
// Sur c1f3e96 (9/28) échouent a1 à a3, b1, c2 (« Rétablir » donnait à la copie un rang plus récent), d2, e1, f1 à f3, f6 à f8 et g1 à g3 ;
// c1, c3, d1, d3, d4, e2, f4 et f5 y passent. Sur l'état d'avant m257 (44/90) échouent les cas h à n, sauf h5, h6, i4, j8, k5, l2, l3 et l6 ;
// h2 et h4 n'y échouent que sur l'enregistrement rendu, qui n'était plus tout à fait le même. h5, l4 et l5 reproduisent les défauts d'une
// première version de m257 (83/90).
// Données fictives seulement.
// usage : node tests/navigateur/annuler.js [-v] [--cas=<fonctions>] [--app=<dossier>]   (--cas : rendue,videe… ; liste en bas du fichier)
'use strict';
const C = require('./commun');
const R = C.rapport('annuler'), SEUL = (process.argv.find(a => /^--cas=/.test(a)) || '').slice(6).split(',').filter(Boolean);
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
/* puce v du champ k, sur la fiche de l'objet id ; question de « Supprimer ce croquis », refusée : son texte */
const regler = async (p, id, k, v) => { await p.evaluate(id => window.__vcEd.selectionner(id), id); await C.pause(p, 650); await p.click(PAN + ' [data-a="prop"][data-k="' + k + '"][data-v="' + v + '"]'); await C.pause(p, 120); };
const demander = async p => { await p.evaluate(() => window.__vcEd.ouvrirPanneau('reglages')); await C.pause(p, 650); await p.click('.vc [data-a="docSuppr"]'); await C.pause(p, 650);
  const t = await p.evaluate(() => document.querySelector('.vc .vc-modal').textContent); await p.click('.vc .vc-modal [data-r="0"]'); await C.pause(p, 150); await controles(p); return t; };
const supprimer = async (p, id) => { await p.evaluate(id => window.__vcEd.selectionner(id), id); await C.pause(p, 650); await p.click(PAN + ' [data-a="supprimer"]'); await C.pause(p, 120); };
/* cunette du regard id vue : son anomalie, complétée au dossier, y reste ; placée à la main sur la boîte. Place de chaque anomalie du dossier */
const placerSurB = async (p, id) => {
  for (const [sel, b] of [[id, 'prop"][data-k="cunette"][data-v="oui'], ['', 'recDeplacer'], ['B', 'anomAjout'], ['', 'recIci']]){
    if (sel) await p.evaluate(x => window.__vcEd.selectionner(x), sel); else if (b === 'recDeplacer') await controles(p);
    await C.pause(p, 650); await p.click(PAN + ' [data-a="' + b + '"]'); }
  await C.pause(p, 120); return places(p);
};
const places = p => p.evaluate(() => window.__VT.S.anoms.filter(a => a.croquis).map(a => [a.preconisation, a.croquis.objId || 'sans place', a.id]).sort());
const reprendre = async p => { await p.evaluate(async () => { const b = window.__vcEd.etat.baremeApp; await window.__VT.DB.put('meta', {k: 'anomBareme', v: {regles: b.regles, manu: b.manu}}); window.__vcEd.ouvrirPanneau('reglages'); }); await C.pause(p, 650); await p.click(PAN + ' button[data-a="baremeReprendre"]'); await confirmer(p); };

/* suite d'objets reliés, du premier au collecteur EU (à y = y0) */
const chaine = (objs, y0, plus) => { const o = objs.concat([C.J('j', 0, y0)]), I = C.index(o); return o.concat(objs.map((x, i) => C.L('L' + i, 'tr', [x.id, o[i + 1].id], I)), [C.L('K', 'col', [[-6, y0], 'j', [6, y0]], I)], plus || []); };
const w = y => Pv('s', 'wc', 0, y), bEU = y => Pv('B', 'boite', 0, y, {res: 'EU'}), r0 = (id, y) => Pv(id, 'regard', 0, y, {cunette: 'non'});
const ORIGINE = {v: 1, regles: {}, manu: {}}, ARB = {v: 1, regles: {cunette: 'arbitrer'}, manu: {}};
/* plan fictif neuf, dossier vidé ; bareme : celui du croquis ; tablette : celui des Réglages, que « Reprendre » prend (« refaire » : d'origine) */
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
/* r : bouton touché à la question (« 1 » : « Supprimer » ou « La retirer aussi » ; « 2 » : « Garder l'anomalie ») */
const refaire = async (p, el, bareme, r) => {
  await p.evaluate(() => window.__VT.DB.put('meta', {k: 'anomBareme', v: {regles: {}, manu: {}}})); await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); ed.ouvrirPanneau('reglages'); }); await C.pause(p, 400);
  await p.click('.vc [data-a="docSuppr"]'); await C.pause(p, 650); await p.click('.vc .vc-modal [data-r="' + (r || '1') + '"]'); await p.waitForFunction(() => !document.querySelector('#modal-root .vc'), null, {timeout: 10000}); await C.pause(p, 300);
  await deplier(p); await C.ouvrirCroquis(p, {fond: false}); await p.evaluate(b => { const S = window.__vcEd.etat; S.doc.bareme = b; }, bareme); await C.injecter(p, {el, mode: 'edl'}); await controles(p);
};
/* conclusion du constat, puis nature affichée, textes et lien de chaque anomalie du dossier ; tout : l'enregistrement entier, lien compris (clés triées) */
const entier = p => p.evaluate(() => { const T = window.__VT, v = T.S.visites[0], L = T.S.anoms.filter(a => a.visiteId === v.id), tri = x => x && typeof x === 'object' && !Array.isArray(x) ? Object.keys(x).sort().filter(k => k !== 'updatedAt' && x[k] != null).map(k => [k, tri(x[k])]) : x;
  return {dit: [T.constatEval(v, L).auto].concat(L.map(a => T.natureAnom(a) + ' ' + a.observation + ' ' + a.preconisation)).join(' | '), tout: JSON.stringify(L.map(tri)), liens: L.map(a => a.croquis && a.croquis.orpheline ? 'orpheline' : a.croquis && a.croquis.cle || 'sans lien').join(' ')}; });
async function gardee(p){
  const X = 'cunette:R1', DOS = 'Préconisation fictive du dossier', plan = ids => chaine([w(28)].concat(ids.map((id, i) => r0(id, 24 - 4 * i)), [bEU(8)]), 4);
  const lire = () => p.evaluate(() => window.__VT.S.anoms.map(a => [a.croquis && a.croquis.cle || 'sans lien', a.nc === false ? 'réserve' : 'NC', a.observation, a.preconisation].join(' | ')).sort());
  const marquer = type => p.evaluate(async type => { const T = window.__VT; for (const a of T.S.anoms){ a.photos = ['photo-fictive']; if (type) a.natType = {reseau: a.reseau, nature: 'reserve'}; await T.DB.put('anomalies', a); } }, type);
  const toucher = async id => { await p.evaluate(id => { const ed = window.__vcEd, S = ed.etat, x = S.doc.el.find(e => e.id === id), c = S.vue.ecran(x.x, x.y); ed.tap(c.x, c.y); }, id); await C.pause(p, 120); };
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
  /* f4 : « Reprendre » fait entrer les deux regards ; de deux gardées de même texte (m257, E4 : une seule ne suffit plus), aucune n'est prise ;
     l'une placée à la main sur le premier, l'autre prend la place de l'anomalie du second, sans pas d'annulation. « Annuler » (la barrière,
     puis « Reprendre ») sort les deux : la copie que porte l'état n'efface la saisie ni de l'une ni de l'autre */
  const Z = 'cunette:R8', AUT = 'Autre préconisation fictive'; await garder(['R7', 'R8'], ARB);
  await p.evaluate(async t => { const T = window.__VT, a = JSON.parse(JSON.stringify(T.S.anoms[0])); a.id = 'gardee-fictive'; a.preconisation = t; T.S.anoms.push(a); await T.DB.put('anomalies', a); window.__vcEd.synchroniser(); }, AUT);
  await reprendre(p); await controles(p); const n4 = (await lire()).length; await C.pause(p, 650); await p.click(PAN + ' [data-a="recPlacer"][data-id="gardee-fictive"]'); await C.pause(p, 120); await toucher('R7'); await controles(p); const z0 = await rec(p, Z), n5 = (await lire()).length;
  await annuler(p); await annuler(p); const c4 = [await carte(p, Y), await carte(p, Z)], n6 = (await lire()).length;
  await puce(p, 'dec', Z, 'retenue'); await puce(p, 'dec', Y, 'retenue'); const z4 = await rec(p, Z), y4 = await rec(p, Y);
  R.ok(n4 === 4 && n5 === 2 && n6 === 0 && !!z0 && z0.preco === DOS && JS(c4) === JS([['arbitrer', CU, AUT, 'hors'].join(' | '), ['arbitrer', CU, DOS, 'hors'].join(' | ')]) && JS(z4) === JS(z0) && !!y4 && y4.preco === AUT,
    'f4 anomalie gardée reprise par une règle pendant le placement d\'une autre ; « Annuler » du pas d\'avant : les deux saisies du dossier sont dans Contrôles, « Retenue » les rend (' + JS([n4, n5, n6, c4, z4 && z4.preco]) + ')');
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
  await garder([], ORIGINE); await C.injecter(p, {el: avecX, mode: 'edl'}); await controles(p); await C.pause(p, 650); await p.click(PAN + ' [data-a="recPlacer"]'); await C.pause(p, 120); await toucher('X');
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

/* h1 à h4 (m257, A) : anomalie gardée, reprise par un croquis refait : sans les valeurs du dessin (« auto »), ni lui ni son barème ne la
   jugent au dossier. Retirée puis rendue, elle a la nature du moment du retrait, même jamais écrite, et la garde ensuite */
async function rendue(p){
  const X = 'cunette:R1', DOS = 'Préconisation fictive du dossier', VUE = 'Regard sans cunette (fictif, vu sur place)', RES = {v: 1, regles: {cunette: 'reserve'}, manu: {}}, plan = () => chaine([w(28), r0('R1', 22), bEU(8)], 4);
  const lire = () => entier(p);
  const garder = async (b, plus) => { await neuf(p, plan()); await saisirDossier(p, X, 'preco', DOS); if (plus) await p.evaluate(plus); await refaire(p, plan(), b); };
  const ecarter = async () => { await puce(p, 'dec', X, 'ecartee'); await confirmer(p); };
  const accessible = async () => { await p.evaluate(() => window.__vcEd.selectionner('R1')); await C.pause(p, 650); await p.click(PAN + ' [data-a="prop"][data-k="acces"][data-v="oui"]'); await C.pause(p, 120); };   /* un geste de dessin de plus : le dossier est de nouveau accordé au croquis */
  const type = () => { const a = window.__VT.S.anoms[0]; a.arbitrer = true; a.natType = {reseau: a.reseau, nature: 'arbitrer'}; };
  /* nature écrite sans être fixée (choix d'avant m220), celle que l'application donnerait : elle reste écrite */
  const ecrite = () => { const a = window.__VT.S.anoms[0]; a.nc = true; a.natChoix = true; };
  for (const [n, quoi, b, plus] of [['h1', 'croquis refait où la règle est en réserve', RES], ['h2', 'témoin : croquis refait au même barème', ORIGINE], ['h3', 'type « à arbitrer », texte retouché au dossier, croquis refait où la règle est en réserve', RES, type],
    ['h4', 'nature écrite, non fixée', RES, ecrite]]){
    await garder(b, plus); if (plus === type) await saisirDossier(p, X, 'obs', VUE); await controles(p);
    const av = await lire(), dit = 'non_conformes | nc ' + (plus === type ? VUE : CU) + ' ' + DOS, e = await allerRetour(p, [ecarter, accessible], 2); await annuler(p); await annuler(p); const ap = await lire(); await accessible(); const ap2 = await lire();
    R.ok(!e.length && av.dit === dit && ap.dit === dit && ap2.dit === dit, n + ' ' + quoi + ' : « Écartée », puis « Annuler » : la nature et la conclusion d\'avant, encore au geste suivant (' + vu(e) + ' ; ' + JS([av.dit, ap.dit, ap2.dit]) + ')');
    await controles(p); await ecarter(); await controles(p); await puce(p, 'dec', X, 'retenue'); const re = await lire(); await accessible(); const re2 = await lire();
    R.ok(re.dit === dit && re2.dit === dit, n + ' la même, « Écartée » puis « Retenue » : de même (' + JS([re.dit, re2.dit]) + ')');
    R.ok(ap.tout === av.tout && ap2.tout === av.tout && re.tout === av.tout && re2.tout === av.tout, n + ' la même : enregistrement identique, lien compris' + (ap.tout === av.tout ? '' : ' (' + av.tout + ' → ' + ap.tout + ')'));
  }
  /* h5 : descente EP vers une destination jugée « Non conforme », préconisation complétée au dossier ; sortie du dossier, l'anomalie y revient parce que
     l'opérateur juge la destination « Réserve » sur sa fiche : ce jugement compte ; h6, témoin : croquis jamais supprimé */
  const Z = 'ep-exu:D', etang = () => { const o = [Pv('D', 'descente', 0, 22), C.P('E', 'exutoire', 0, 10, {nom: 'Étang', ab: 'Ét', art: 'le', ep: 'nc', cst: 'MILIEU'})], I = C.index(o); return o.concat([C.L('T', 'tr', ['D', 'E'], I, {res: 'EP'})]); };
  const juger = async v => { await p.evaluate(() => window.__vcEd.selectionner('E')); await C.pause(p, 650); await p.click(PAN + ' button[data-a="dest"][data-k="ep"][data-v="' + v + '"]'); await C.pause(p, 150); if (await p.$('.vc .vc-modal')) await confirmer(p); };
  const sortir = async () => { await puce(p, 'dec', Z, 'ecartee'); await confirmer(p); }, dit = async () => { const l = await lire(); return l.dit.split(' | ').map(x => x.split(' ')[0]).join(' ') + (l.dit.indexOf(DOS) >= 0 ? ' complétée' : '') + ' (' + l.liens + ')'; };
  const NCO = 'non_conformes nc complétée (' + Z + ')', RCO = 'reserves reserve complétée (' + Z + ')';
  for (const [n, quoi, garde] of [['h5', 'gardée reprise', true], ['h6', 'témoin : croquis jamais supprimé', false]]) for (const [nom, sort] of [['destination « À arbitrer »', () => juger('arbitrer')], ['« Écartée »', sortir]]){
    await neuf(p, etang()); await saisirDossier(p, Z, 'preco', DOS); if (garde) await refaire(p, etang(), ORIGINE); await controles(p);
    const v = [await dit()], e = await allerRetour(p, [sort, () => juger('reserve')], 2); v.push(await dit()); await juger('nc'); v.push(await dit());
    R.ok(!e.length && JS(v) === JS([NCO, RCO, NCO]), n + ' ' + quoi + ', ' + nom + ', puis destination jugée « Réserve » : elle revient en réserve, puis suit « Non conforme » (' + vu(e) + ' ; ' + JS(v) + ')');
  }
}

/* i1 à i4 (m257, B) : observation vidée, ou faite d'espaces, dans Contrôles, anomalie hors du dossier : refusée comme au dossier, avec le même
   message ; le texte d'avant revient, sans pas d'annulation, et c'est lui que « Retenue » met au dossier */
async function videe(p){
  const M = 'm-fictif', X = 'cunette:R1', OBS = 'Regard : cassé ou fissuré', DOS = 'Préconisation fictive du dossier', REFUS = 'L\'observation ne peut pas être vide', plan = () => chaine([w(28), r0('R1', 22), bEU(8)], 4);
  const manu = st => ({bareme: ARB, anomManu: [{id: M, objId: 'R1', reseau: 'EU', obs: OBS, preco: 'Réhabilitation du regard', nc: true, st}]});
  const pas = () => p.evaluate(() => window.__vcEd.etat.undo.length), dit = () => p.evaluate(() => { const t = document.querySelector('.vc .vc-toast'); return t && t.classList.contains('on') ? t.textContent : ''; });
  const essai = async (c, k, v) => { const n = await pas(); await saisir(p, c, k, v); const m = await dit(), i = k === 'obs' ? 1 : 2; await C.pause(p, 400); return [m, await pas() - n, (await carte(p, c)).split(' | ')[i]]; };
  for (const [n, quoi, st, c, avant, obs] of [
    ['i1', 'anomalie de la liste rapide jamais entrée au dossier', 'arbitrer', M, async () => {}, OBS],
    ['i2', 'la même, complétée au dossier puis écartée', 'retenue', M, async () => { await saisirDossier(p, M, 'preco', DOS); await controles(p); await puce(p, 'dec', M, 'ecartee'); await confirmer(p); }, OBS],
    ['i3', 'anomalie du dessin « à arbitrer », texte déjà retouché', 'ecartee', X, () => saisir(p, X, 'obs', TXT), TXT]]) for (const v of ['', '   ']){
    await neuf(p, plan(), manu(st)); await avant(); await controles(p); const e = await essai(c, 'obs', v); await puce(p, 'dec', c, 'retenue'); const z = await rec(p, c);
    R.ok(JS(e) === JS([REFUS, 0, obs]) && !!z && z.obs === obs, n + ' ' + quoi + ', observation ' + (v ? 'faite d\'espaces' : 'vidée') + ' : refusée, le texte d\'avant revient et entre au dossier (' + JS([e, z && z.obs]) + ')');
  }
  await neuf(p, plan(), manu('arbitrer')); const e = await essai(M, 'preco', ''); await puce(p, 'dec', M, 'retenue'); const z = await rec(p, M);
  R.ok(e[1] === 1 && e[2] === '' && !!z && z.obs === OBS && z.preco === '', 'i4, témoin : préconisation vidée : admise, comme au dossier (' + JS([e, z]) + ')');
}

/* j1 à j8 (m257, C) : anomalie gardée sans lien, reprise par une puce ou par le dessin, puis complétée au dossier : « Annuler » (la barrière, puis
   le geste) la rend au dossier sans lien, avec son texte et sa nature d'avant le geste ; ce que le dossier a changé depuis reste. « Rétablir »
   refait le geste, sans toucher non plus à ce que le dossier a changé depuis */
async function completee(p){
  const Y = 'cunette:R7', DOS = 'Préconisation fictive du dossier', COMP = 'Seconde préconisation fictive', VUE = 'Regard sans cunette (fictif, vu sur place)', lire = () => entier(p);
  const plan = q => { const o = chaine([w(28), r0('R7', 22), bEU(8)], 4); Object.assign(o.find(e => e.id === 'R7').p, q || {}); return o; };
  const garder = async (q, res) => { await neuf(p, chaine([w(28), r0('R1', 22), bEU(8)], 4)); if (res) await puce(p, 'decNc', 'cunette:R1', '0'); await saisirDossier(p, 'cunette:R1', 'preco', DOS); await refaire(p, plan(q), ARB); };
  const seule = (k, v) => p.evaluate(() => window.__VT.S.anoms[0].id).then(id => remplir(p, 'textarea[data-a="recTxt"][data-id="' + id + '"][data-k="' + k + '"]', v));
  const deux = async f => { for (let i = 0; i < 2; i++) await f(p); return lire(); }, un = async f => { await f(p); return lire(); }, ok = (n, quoi, l, attendu) => { const v = l.map(x => x.dit + ' (' + x.liens + ')'); R.ok(JS(v) === JS(attendu), n + ' ' + quoi + ' (' + JS(v) + ')'); };
  /* j1 : préconisation complétée au dossier après « Non-conformité » ; rien d'autre de l'enregistrement ne diffère de celui d'avant la puce */
  await garder(); const a1 = await lire(); await puce(p, 'decNc', Y, '1'); await controles(p); await saisirDossier(p, Y, 'preco', COMP); const b1 = await lire(), c1 = await deux(annuler), d1 = await un(retablir), e1 = await un(annuler), f1 = await un(retablir);
  const L = (n, o, q, l) => (n === 'nc' ? 'non_conformes' : 'reserves') + ' | ' + n + ' ' + o + ' ' + q + ' (' + l + ')';
  ok('j1', 'gardée reprise par « Non-conformité », préconisation complétée au dossier : « Annuler » la rend sans lien, complétée ; « Rétablir », « Annuler », « Rétablir » de même', [a1, b1, c1, d1, e1, f1],
    [L('nc', CU, DOS, 'sans lien'), L('nc', CU, COMP, Y), L('nc', CU, COMP, 'sans lien'), L('nc', CU, COMP, Y), L('nc', CU, COMP, 'sans lien'), L('nc', CU, COMP, Y)]);
  R.ok(c1.tout === a1.tout.split(DOS).join(COMP) && e1.tout === c1.tout && d1.tout === b1.tout && f1.tout === b1.tout, 'j1 la même : enregistrements identiques, lien compris, à la préconisation près' + (c1.tout === a1.tout.split(DOS).join(COMP) ? '' : ' (' + a1.tout + ' → ' + c1.tout + ')'));
  /* j2 : en réserve au dossier avant la puce ; j3 : nature changée au dossier après la puce */
  await garder({}, true); await puce(p, 'decNc', Y, '1'); await controles(p); await saisirDossier(p, Y, 'preco', COMP); const b2 = await lire();
  ok('j2', 'gardée en réserve, de même : la nature d\'avant la puce revient, puis celle de la puce', [b2, await deux(annuler), await un(retablir), await un(annuler)], [L('nc', CU, COMP, Y), L('reserve', CU, COMP, 'sans lien'), L('nc', CU, COMP, Y), L('reserve', CU, COMP, 'sans lien')]);
  await garder(); await puce(p, 'decNc', Y, '1'); await controles(p); await puce(p, 'decNc', Y, '0'); const b3 = await lire(), c3 = await deux(annuler), sansLien = x => JS(JSON.parse(x.tout).map(r => r.filter(z => z[0] !== 'croquis')));
  ok('j3', 'gardée reprise par « Non-conformité », puis « Réserve » au dossier : la réserve reste, à « Annuler » comme à « Rétablir »', [b3, c3, await un(retablir), await un(annuler)], [L('reserve', CU, DOS, Y), L('reserve', CU, DOS, 'sans lien'), L('reserve', CU, DOS, Y), L('reserve', CU, DOS, 'sans lien')]);
  R.ok(sansLien(c3) === sansLien(b3) && /\["natFixe",true\]/.test(c3.tout), 'j3 la même : à « Annuler », seul le lien change ; la réserve reste fixée par l\'opérateur');
  /* j4 : textes de Contrôles pris à la reprise, l'un récrit au dossier ; j5 : dossier complété entre « Annuler » et « Rétablir » */
  await garder(); await saisir(p, Y, 'obs', TXT); await saisir(p, Y, 'preco', PRE); await puce(p, 'dec', Y, 'retenue'); await controles(p); await saisirDossier(p, Y, 'obs', VUE); const b4 = await lire();
  ok('j4', 'textes de Contrôles pris à la reprise, l\'observation récrite au dossier : elle reste, la préconisation d\'avant revient, puis celle de Contrôles', [b4, await deux(annuler), await un(retablir), await un(annuler)], [L('nc', VUE, PRE, Y), L('nc', VUE, DOS, 'sans lien'), L('nc', VUE, PRE, Y), L('nc', VUE, DOS, 'sans lien')]);
  await garder(); await saisir(p, Y, 'preco', PRE); await puce(p, 'decNc', Y, '1'); const b5 = await lire(), c5 = await un(annuler); await seule('preco', COMP); const d5 = await lire();
  ok('j5', 'gardée reprise, « Annuler », préconisation complétée au dossier : elle reste à « Rétablir », puis à « Annuler », « Rétablir », « Annuler »', [b5, c5, d5, await un(retablir), await un(annuler), await un(retablir), await un(annuler)],
    [L('nc', CU, PRE, Y), L('nc', CU, DOS, 'sans lien'), L('nc', CU, COMP, 'sans lien'), L('nc', CU, COMP, Y), L('nc', CU, COMP, 'sans lien'), L('nc', CU, COMP, Y), L('nc', CU, COMP, 'sans lien')]);
  await garder(); await puce(p, 'decNc', Y, '1'); await annuler(p); await puce(p, 'decNc', 'app:' + await p.evaluate(() => window.__VT.S.anoms[0].id), '0'); const e5 = await lire();
  ok('j5', 'de même pour la nature, mise en « Réserve » au dossier', [e5, await un(retablir), await un(annuler), await un(retablir), await un(annuler)], [L('reserve', CU, DOS, 'sans lien'), L('reserve', CU, DOS, Y), L('reserve', CU, DOS, 'sans lien'), L('reserve', CU, DOS, Y), L('reserve', CU, DOS, 'sans lien')]);
  /* j6 : reprise par un geste de dessin (barème d'origine : la règle retient) */
  await garder({cunette: 'oui'}); await p.evaluate(b => { window.__vcEd.etat.doc.bareme = b; }, ORIGINE); await p.evaluate(() => window.__vcEd.selectionner('R7')); await C.pause(p, 650); await p.click(PAN + ' [data-a="prop"][data-k="cunette"][data-v="non"]'); await C.pause(p, 120);
  await controles(p); await saisirDossier(p, Y, 'preco', COMP); const b6 = await lire();
  ok('j6', 'gardée reprise par un geste de dessin, complétée au dossier : de même, jamais « le dessin ne la produit plus »',
    [b6, await deux(annuler), await un(retablir), await un(annuler)], [L('nc', CU, COMP, Y), L('nc', CU, COMP, 'sans lien'), L('nc', CU, COMP, Y), L('nc', CU, COMP, 'sans lien')]);
  /* j7 : deux regards, la gardée n'est prise pour aucun ; l'un supprimé, elle prend la place de l'anomalie intacte de l'autre (f2), et elle est
     complétée au dossier : « Annuler » rend les trois, la gardée complétée */
  await neuf(p, chaine([w(28), r0('R1', 22), bEU(8)], 4)); await saisirDossier(p, 'cunette:R1', 'preco', DOS); await refaire(p, chaine([w(28), r0('R7', 22), r0('R8', 16), bEU(8)], 4), ORIGINE); const a7 = await lire();
  await supprimer(p, 'R8'); await controles(p); await saisirDossier(p, Y, 'preco', COMP); const b7 = await lire(), c7 = await deux(annuler), d7 = await un(retablir), e7 = await un(annuler);
  R.ok(a7.liens === 'sans lien cunette:R7 cunette:R8' && b7.dit === 'non_conformes | nc ' + CU + ' ' + COMP && b7.liens === Y && c7.tout === a7.tout.replace(DOS, COMP) && d7.tout === b7.tout && e7.tout === c7.tout,
    'j7 gardée reprise à la place d\'une anomalie intacte, puis complétée au dossier : « Annuler » rend les trois, la gardée complétée (' + JS([a7, b7, c7, d7, e7].map(x => x.liens)) + ')');
  /* j8 : descente avant raccordée au réseau EU, complétée au dossier ; croquis refait, la descente à l'arrière : la reprise change la ligne du constat */
  const desc = (id, cote) => { const o = [Pv(id, 'descente', 0, 12, {cote}), C.J('j', 0, 4)], I = C.index(o); return o.concat([C.L('L0', 'tr', [id, 'j'], I), C.L('K', 'col', [[-6, 4], 'j', [6, 4]], I, {res: 'EU'})]); };
  const lignes = () => p.evaluate(() => window.__VT.S.anoms.map(a => [a.croquis.cle || 'sans lien', a.installation, 'notée ' + a.croquis.ligne].join(' ')).join(', ')), l8 = [], fait8 = async f => { await f(); l8.push(await lignes()); };
  await neuf(p, desc('d1', 'avant')); await saisirDossier(p, 'ep-eu:d1', 'preco', DOS); await fait8(() => refaire(p, desc('d7', 'arriere'), {v: 1, regles: {'ep-eu': 'arbitrer'}, manu: {}})); await fait8(() => puce(p, 'decNc', 'ep-eu:d7', '1'));
  await fait8(() => annuler(p)); await fait8(() => retablir(p)); await fait8(() => annuler(p)); const S8 = 'sans lien gout_av notée gout_av', Y8 = 'ep-eu:d7 gout_ar notée gout_ar';
  R.ok(JS(l8) === JS([S8, Y8, S8, Y8, S8]), 'j8 gardée reprise sur une autre ligne du constat (gouttières arrière au lieu d\'avant) : « Annuler » rend sa ligne, « Rétablir » la suivante (' + JS(l8) + ')');
}

/* k1 à k7 (m257, E1) : « Supprimer ce croquis » annonce aussi la perte d'un texte écrit dans Contrôles, ou sur la fiche d'un objet, quand
   l'anomalie, écartée ou à arbitrer, est hors du dossier ; k4 : saisie du dossier (phrase d'avant, témoin), puis les deux ; k5, témoin : rien */
async function perdue(p){
  const X = 'cunette:R1', M = 'm-fictif', VOISIN = 'Création d\'une cunette, accord du voisin à demander (fictif)', UNE = 'Une anomalie écartée ou à arbitrer garde, dans le croquis seulement, une saisie : elle sera perdue. Retenez-la d\'abord pour la garder.', DOS1 = UNE.replace('une saisie', 'la saisie faite dans le dossier');
  const plan = (q, ids) => { const o = chaine([w(28), r0('R1', 22)].concat(ids ? [r0('R2', 16)] : [], [bEU(8)]), 4); Object.assign(o.find(e => e.id === 'R1').p, q || {}); return o; };
  const manu = {bareme: ARB, anomManu: [{id: M, objId: 'R1', reseau: 'EU', obs: 'Regard : cassé ou fissuré', preco: 'Réhabilitation du regard', nc: true, st: 'arbitrer'}]};
  const question = async () => { const t = await demander(p); return (/(?:Une anomalie|\d+ anomalies) écartées? ou à arbitrer gard.*? pour la garder\./.exec(t) || [/^Supprimer ce croquis \?Le dessin sera effacé/.test(t) ? 'rien' : t])[0]; };
  const ok = (n, quoi, l, attendu) => R.ok(JS(l) === JS(attendu), n + ' ' + quoi + ' (' + JS(l) + ')'), ecarter = c => puce(p, 'dec', c, 'ecartee');
  await neuf(p, plan(), {bareme: ARB}); const k0 = await question(); await saisir(p, X, 'preco', VOISIN); const k1 = await question(); await ecarter(X); const k2 = await question();
  await saisir(p, X, 'preco', PCU); const k3 = await question(); await saisir(p, X, 'obs', TXT);
  ok('k1', 'anomalie du dessin jamais entrée au dossier : préconisation écrite dans Contrôles, à arbitrer puis « Écartée » : la perte est annoncée ; texte du dessin remis : rien ; observation récrite : de nouveau', [k0, k1, k2, k3, await question()], ['rien', UNE, UNE, 'rien', UNE]);
  await neuf(p, plan(), manu); const l0 = await question(); await saisir(p, M, 'preco', PRE); const l1 = await question();
  ok('k2', 'ligne de la liste rapide « à arbitrer », préconisation récrite dans Contrôles : de même (avant : rien)', [l0, l1], ['rien', UNE]);
  await neuf(p, plan({cunette: 'oui'})); await p.evaluate(() => window.__vcEd.selectionner('R1')); await C.pause(p, 650); await p.click(PAN + ' [data-a="anomAjout"]'); await C.pause(p, 120); await remplir(p, '#vc-aobs', TXT); await C.pause(p, 650); await p.click(PAN + ' [data-a="anomLibre"]'); await C.pause(p, 120);
  const id = await p.evaluate(() => window.__vcEd.doc().anomManu[0].id), m0 = await question(); await ecarter(id);
  ok('k3', 'saisie libre d\'un objet : au dossier, rien ; « Écartée » : la perte est annoncée', [m0, await question()], ['rien', UNE]);
  await neuf(p, plan(null, 2)); await saisirDossier(p, X, 'preco', VOISIN); await controles(p); await ecarter(X); await confirmer(p); await controles(p); const d1 = await question();
  await ecarter('cunette:R2'); const d2 = await question(); await saisir(p, 'cunette:R2', 'obs', TXT); const d3 = await question();
  ok('k4', 'saisie du dossier, anomalie écartée : phrase d\'avant (témoin) ; une autre écartée sans saisie n\'y ajoute rien ; avec un texte écrit dans Contrôles : les deux', [d1, d2, d3], [DOS1, DOS1, '2 anomalies écartées ou à arbitrer gardent, dans le croquis seulement, une saisie : elle sera perdue. Retenez-les d\'abord pour la garder.']);
  /* liste rapide d'un collecteur : son texte y commence par « Tronçon » */
  await neuf(p, plan(), {bareme: ARB, anomManu: manu.anomManu.concat([{id: 'm-col', objId: 'K', reseau: 'EU', obs: 'Tronçon : racines', preco: 'Curage et réparation', nc: true, st: 'arbitrer'}])}); await ecarter(X); await ecarter(M); ok('k5', 'témoin : écartées ou à arbitrer sans saisie : rien', [await question()], ['rien']);
  /* k6 : regard « À supprimer », Contrôles sur « Après l'avant-projet » : l'anomalie, de l'état des lieux seul, n'y est pas montrée */
  await neuf(p, plan({st: 'supprimer'}), {bareme: ARB}); await saisir(p, X, 'preco', VOISIN); await C.pause(p, 650); await p.click(PAN + ' [data-a="mode"][data-v="avp"]'); await C.pause(p, 120);
  const la = await p.evaluate(c => window.__vcEd.liste().some(a => a.cle === c), X); ok('k6', 'question posée sur « Après l\'avant-projet » : la perte est annoncée aussi', [la, await question()], [false, UNE]);
  const doc = () => p.evaluate(() => { const d = window.__vcEd.doc(); return JSON.stringify([d.ordre, d.decisions, d.anomManu, d.sauvegardes]); }); await p.evaluate(() => { window.__vcEd.doc().ordre = []; }); const d6 = await doc(); await question(); const f6 = await doc();
  R.ok(f6 === d6 && /^\[\[\],/.test(d6), 'k6 la même : la question, refusée, ne change rien au croquis (' + (f6 === d6 ? 'rien' : f6.slice(0, 80)) + ')');
  await p.click(PAN + ' [data-a="mode"][data-v="edl"]'); await C.pause(p, 650);
  /* k7 : la même, retenue par l'opérateur, qu'un croquis refait ne recréerait pas : jamais proposée au retrait, quelle que soit la vue */
  await neuf(p, plan({st: 'supprimer'}), {bareme: ARB}); await puce(p, 'dec', X, 'retenue'); const bout = async () => { let b; await p.evaluate(() => window.__vcEd.ouvrirPanneau('reglages')); await C.pause(p, 650); await p.click('.vc [data-a="docSuppr"]'); await C.pause(p, 650);
    b = await p.evaluate(() => [...document.querySelectorAll('.vc .vc-modal [data-r]')].map(x => x.textContent).join(', ')); await p.click('.vc .vc-modal [data-r="0"]'); await C.pause(p, 150); await controles(p); return b; };
  const b1 = await bout(); await C.pause(p, 650); await p.click(PAN + ' [data-a="mode"][data-v="avp"]'); await C.pause(p, 120); const b2 = await bout(); await C.pause(p, 650); await p.click(PAN + ' [data-a="mode"][data-v="edl"]'); await C.pause(p, 120);
  ok('k7', '« à arbitrer » retenue dans Contrôles, sur l\'une et l\'autre vue : « La retirer aussi » n\'est pas proposé', [b1, b2], ['Annuler, Supprimer', 'Annuler, Supprimer']);
}

/* l1 à l3 (m257, E2) : deux regards sans cunette, l'un complété au dossier, l'autre intact ; croquis supprimé avec « La retirer aussi », refait :
   l'anomalie retirée du même geste ne rend pas la gardée ambiguë, le regard refait la reprend, sans doublon. l2, l3, témoins : un seul regard ;
   « Garder l'anomalie » : deux gardées de même texte, aucune n'est reprise (m221) */
async function retireeAussi(p){
  const DOS = 'Préconisation fictive du dossier', plan = q => { const o = chaine([w(28), r0('R1', 22), r0('R2', 16), bEU(8)], 4); Object.assign(o.find(e => e.id === 'R2').p, q || {}); return o; }, VUE = {cunette: 'oui'};
  const lire = () => p.evaluate(() => window.__VT.S.anoms.map(a => [a.croquis && a.croquis.cle || 'sans lien', a.preconisation].join(' | ')).sort());
  for (const [n, quoi, q, r, attendu] of [['l1', '« La retirer aussi » : la gardée est reprise, sans doublon', null, '1', ['cunette:R1 | ' + DOS]], ['l2', 'témoin : un seul regard dès le départ', VUE, '1', ['cunette:R1 | ' + DOS]],
    ['l3', 'témoin : « Garder l\'anomalie »', null, '2', ['cunette:R1 | ' + PCU, 'sans lien | ' + PCU, 'sans lien | ' + DOS]]]){
    await neuf(p, plan(q)); await saisirDossier(p, 'cunette:R1', 'preco', DOS); await refaire(p, plan(VUE), ORIGINE, r); const l = await lire();
    R.ok(JS(l) === JS(attendu), n + ' croquis supprimé puis refait avec un seul regard sans cunette, ' + quoi + ' (' + JS(l) + ')');
  }
  const mettre = el => p.evaluate(el => { const ed = window.__vcEd; ed.etat.doc.el = el; ed.synchroniser(); }, el);
  /* l4 : une descente avant en réserve, une arrière intacte, vers une boîte EU ; f1, f2 : façades du croquis refait (vide : choisie ensuite) */
  const desc = (ids, f1, f2) => { const o = [Pv('D1', 'descente', -4, 20, {cote: f1}), Pv('D2', 'descente', 4, 20, {cote: f2}), bEU(6)], I = C.index(o); return o.concat(ids.map(id => C.L('L' + id, 'tr', [id, 'B'], I))); };
  const voir = async () => (await p.evaluate(() => { const T = window.__VT; return T.S.anoms.map(a => [a.croquis.cle || 'sans lien', T.natureAnom(a), a.installation || '-'].join(' ') + (a.croquis.cle && a.croquis.texteDoute ? ' ?' : '')).sort(); })).join(', '), AV = 'avant', AR = 'arriere';   /* « ? » : reprise, ou placée sur un objet de sa règle, elle porte encore son texte de doute */
  const SEUL4 = 'sans lien reserve gout_av', D1 = 'ep-eu:D1 reserve gout_av', D2 = 'ep-eu:D2 nc gout_ar', garder4 = async (f1, f2) => { await neuf(p, desc(['D1', 'D2'], AV, AR)); await puce(p, 'decNc', 'ep-eu:D1', '0'); await refaire(p, desc([], f1, f2), ORIGINE, '1'); return [await voir()]; };
  for (const [quoi, pas, attendu] of [['la descente avant raccordée d\'abord', [['D1'], ['D1', 'D2']], [SEUL4, D1, D1 + ', ' + D2]], ['l\'arrière d\'abord', [['D2'], ['D2', 'D1']], [SEUL4, D2 + ', ' + SEUL4, D1 + ', ' + D2]], ['les deux d\'un coup', [['D1', 'D2']], [SEUL4, D1 + ', ' + D2]]]){
    const v = await garder4(AV, AR); for (const ids of pas){ await mettre(desc(ids, AV, AR)); v.push(await voir()); }
    R.ok(JS(v) === JS(attendu), 'l4 deux descentes au réseau EU, « Réserve » à l\'avant, « La retirer aussi » pour l\'arrière, croquis refait, ' + quoi + ' : la réserve reste à l\'avant (' + JS(v) + ')');
  }
  /* la même, façades choisies ensuite, l'arrière d'abord ; « Annuler » rend la gardée telle qu'elle était, lien compris */
  const v4 = await garder4('', ''); await mettre(desc(['D1', 'D2'], '', '')); await controles(p); v4.push(await voir()); const t0 = (await entier(p)).tout, e4 = await allerRetour(p, [() => regler(p, 'D2', 'cote', AR), () => regler(p, 'D1', 'cote', AV)], 2); v4.push(await voir()); await annuler(p); v4.push(await voir()); await annuler(p); const t1 = (await entier(p)).tout;
  R.ok(!e4.length && t1 === t0 && JS(v4) === JS([SEUL4, ['ep-eu:D1 nc -', 'ep-eu:D2 nc -', SEUL4].join(', '), D1 + ', ' + D2, ['ep-eu:D1 nc -', D2, SEUL4].join(', ')]),
    'l4 la même, façades choisies ensuite, l\'arrière d\'abord : reprise par la descente mise à l\'avant ; « Annuler » rend la gardée telle quelle (' + vu(e4) + ' ; ' + JS(v4) + (t1 === t0 ? '' : ' ; ' + t0 + ' → ' + t1) + ')');
  /* l7 (m263, D5) : la même, l'arrière d'abord, le dossier passé par la v1.7.9 avant le croquis refait (le lien réduit à ce qu'elle en garde) : ni l'une ni l'autre descente ne prend la gardée, comme quand
     tout est fait en v1.7.9 (avant : l'arrière la prenait, avec sa réserve). Placée à la main sur la descente avant, elle y prend la place de l'anomalie neuve, sans doublon ; de même sans ce passage, sur l'arrière, qui la reprend encore quand le croquis est supprimé puis refait une seconde fois */
  const par179 = () => p.evaluate(async () => { const T = window.__VT; for (const a of T.S.anoms){ const c = a.croquis, o = {codes: c.codes}; ['regle', 'texte', 'texteAv', 'cleAvant'].forEach(k => { if (c[k] != null) o[k] = c[k]; }); a.croquis = o; await T.DB.put('anomalies', a); } });
  const poser = async id => { await controles(p); await C.pause(p, 650); if (!await p.$(PAN + ' [data-a="recPlacer"]')) return; await p.click(PAN + ' [data-a="recPlacer"]'); await C.pause(p, 120); await p.evaluate(id => { const ed = window.__vcEd, S = ed.etat, x = S.doc.el.find(e => e.id === id), c = S.vue.ecran(x.x, x.y); ed.tap(c.x, c.y); }, id); await C.pause(p, 120); };
  const n1 = 'ep-eu:D1 nc gout_av', n2 = 'ep-eu:D2 nc gout_ar';
  for (const [quoi, passer, id, attendu] of [['passé par la v1.7.9', par179, 'D1', [SEUL4, n2 + ', ' + SEUL4, [n1, n2, SEUL4].join(', '), D1 + ', ' + n2]], ['témoin, sans ce passage', () => 0, 'D2', [SEUL4, n2 + ', ' + SEUL4, 'ep-eu:D2 reserve gout_ar', 'ep-eu:D1 nc gout_av, ep-eu:D2 reserve gout_ar', 'ep-eu:D2 reserve gout_ar']]]){
    const v = await garder4(AV, AR); await passer(); await mettre(desc(['D2'], AV, AR)); v.push(await voir()); if (id === 'D2'){ await poser(id); v.push(await voir()); } await mettre(desc(['D2', 'D1'], AV, AR)); v.push(await voir()); if (id === 'D1') await poser(id); else await refaire(p, desc(['D2'], AV, AR), ORIGINE, '1'); v.push(await voir());
    R.ok(JS(v) === JS(attendu), 'l7 la même, l\'arrière d\'abord, ' + quoi + ', puis placée à la main sur ' + id + ' (' + JS(v) + ')');
  }
  /* l5 : deux regards, que ni la règle, ni le texte, ni une ligne du constat ne distinguent : le premier refait prend la gardée. Limite, que dit la
     question ; « Annuler » la délie */
  const RUE = 'Création d\'une cunette au regard côté rue (fictif)', vus = () => { const o = plan(VUE); o.find(e => e.id === 'R1').p.cunette = 'oui'; return o; }, r = (id, t) => 'cunette:' + id + ' | ' + t, G = 'sans lien | ' + RUE, cun = id => regler(p, id, 'cunette', 'non');
  const garder5 = async () => { await neuf(p, plan()); await saisirDossier(p, 'cunette:R1', 'preco', RUE); await controles(p); const q = await demander(p); await refaire(p, vus(), ORIGINE, '1'); return [/sur le premier objet redessiné qui peut la porter/.test(q) ? 'annoncé' : 'non annoncé', await lire()]; };
  const a5 = await garder5(); await cun('R1'); a5.push(await lire()); await cun('R2'); a5.push(await lire());
  R.ok(JS(a5) === JS(['annoncé', [G], [r('R1', RUE)], [r('R1', RUE), r('R2', PCU)]]), 'l5 deux regards sans cunette, préconisation de R1 récrite, « La retirer aussi » pour R2 ; croquis refait, R1 d\'abord : elle reste à R1 (' + JS(a5) + ')');
  const b5 = await garder5(); await cun('R2'); b5.push(await lire()); await annuler(p); b5.push(await lire()); await cun('R1'); b5.push(await lire()); await cun('R2'); b5.push(await lire());
  R.ok(JS(b5) === JS(['annoncé', [G], [r('R2', RUE)], [G], [r('R1', RUE)], [r('R1', RUE), r('R2', PCU)]]), 'l5, limite : R2 d\'abord la prend ; « Annuler » la délie, R1 la reprend ensuite (' + JS(b5) + ')');
  await garder5(); await mettre(plan()); const c5 = await lire(); R.ok(JS(c5) === JS([r('R1', PCU), r('R2', PCU), G]), 'l5 les deux regards refaits d\'un coup : elle reste sans lien (' + JS(c5) + ')');
  /* l6, témoin : l'anomalie retirée vient d'une autre règle, sur une ligne du constat : la gardée d'un regard n'est pas en doute */
  const mixte = () => { const o = plan(VUE); o.push(Pv('D', 'descente', 12, 8, {cote: AR})); o.push(C.L('LD', 'tr', ['D', 'B'], C.index(o))); return o; };
  await neuf(p, mixte()); await saisirDossier(p, 'cunette:R1', 'preco', DOS); const a6 = await lire(); await refaire(p, mixte(), ORIGINE, '1'); const b6 = await lire();
  R.ok(a6.length === 2 && a6[0] === r('R1', DOS) && /^ep-eu:D \|/.test(a6[1]) && JS(b6) === JS(a6), 'l6, témoin : la retirée est une descente au réseau EU : la gardée du regard est reprise, sans doublon (' + JS(b6) + ')');
}

/* m1 à m4 (m257, E3) : anomalie qu'un geste de dessin a fait entrer au dossier avec la nature ou le texte choisis avant dans Contrôles : « Annuler »
   l'en sort, comme celle que personne n'a touchée (avant : elle y restait, « le dessin ne la produit plus »), et « Rétablir » la rend telle
   quelle. m3 : touchée au dossier depuis, elle y reste (témoin), et l'autre en sort */
async function entree(p){
  const X = 'cunette:R1', Z = 'cunette:R2', DOS = 'Préconisation fictive du dossier';
  const plan = () => { const o = chaine([w(28), r0('R1', 22), r0('R2', 16), bEU(8)], 4); o.forEach(e => { if (/^R/.test(e.id)) e.p.st = 'projet'; }); return o; };
  const vue = async m => { await C.pause(p, 650); await p.click(PAN + ' [data-a="mode"][data-v="' + m + '"]'); await C.pause(p, 120); }, lire = async () => { const l = await entier(p); return l.dit + ' (' + l.liens + ')'; };
  /* m1 : regard « Projet », nature choisie sur « Après l'avant-projet » (hors du dossier), regard passé en « Existant » par erreur ; m2 : de même pour le texte */
  for (const [n, quoi, choisir, dit] of [['m1', '« Réserve » choisie', () => puce(p, 'decNc', X, '0'), 'reserves | reserve ' + CU + ' ' + PCU], ['m2', 'préconisation écrite', () => saisir(p, X, 'preco', PRE), 'non_conformes | nc ' + CU + ' ' + PRE]]){
    await neuf(p, plan()); await vue('avp'); const a = await lire(), e = await allerRetour(p, [choisir, () => regler(p, 'R1', 'st', 'existant')], 2), b = await lire(); await annuler(p); const c = await lire(); await vue('edl');
    R.ok(!e.length && a === ' ()' && b === dit + ' (' + X + ')' && c === a, n + ' ' + quoi + ' dans Contrôles sur un regard « Projet », passé en « Existant » : « Annuler » sort son anomalie du dossier, « Rétablir » la rend telle quelle (' + vu(e) + ' ; ' + JS([a, b, c]) + ')');
  }
  /* m3 : deux regards passés en « Existant » d'un geste chacun, l'un complété au dossier ensuite : il y reste, l'autre en sort */
  await neuf(p, plan()); await vue('avp'); await puce(p, 'decNc', X, '0'); await puce(p, 'decNc', Z, '0'); await regler(p, 'R1', 'st', 'existant'); await regler(p, 'R2', 'st', 'existant'); await controles(p); await saisirDossier(p, X, 'preco', DOS);
  const d = [await lire()]; for (let i = 0; i < 3; i++) await annuler(p); d.push(await lire()); await vue('edl');
  R.ok(JS(d) === JS(['reserves | reserve ' + CU + ' ' + DOS + ' | reserve ' + CU + ' ' + PCU + ' (' + X + ' ' + Z + ')', 'reserves | reserve ' + CU + ' ' + DOS + ' (orpheline)']),
    'm3 complétée au dossier depuis, elle y reste, signalée (témoin) ; l\'autre, que rien n\'y a touchée, en sort (' + JS(d) + ')');
  /* m4 : préconisation écrite dans Contrôles, « Retenue », cunette vue, anomalie supprimée du dossier ; la cunette ôtée par erreur la refait entrer */
  await neuf(p, chaine([w(28), r0('R1', 22), bEU(8)], 4), {bareme: ARB}); await saisir(p, X, 'preco', PRE); await puce(p, 'dec', X, 'retenue'); await regler(p, 'R1', 'cunette', 'oui'); await controles(p);
  await C.pause(p, 650); await p.click(PAN + ' [data-a="recSuppr"]'); await confirmer(p); const g = [await lire()]; await regler(p, 'R1', 'cunette', 'non'); g.push(await lire()); await annuler(p); g.push(await lire()); await retablir(p); g.push(await lire()); await annuler(p); g.push(await lire());
  const R4 = 'non_conformes | nc ' + CU + ' ' + PRE + ' (' + X + ')', V4 = ' ()'; R.ok(JS(g) === JS([V4, R4, V4, R4, V4]), 'm4 cunette ôtée par erreur, texte écrit dans Contrôles : « Annuler », « Rétablir », « Annuler » : de même (' + JS(g) + ')');
}

/* n1 à n5 (m257, E4) : croquis supprimé, refait avec deux regards sans cunette ; l'anomalie gardée, dont l'observation nomme le premier, est sans
   lien. L'anomalie neuve du premier complétée (n1), mise en réserve (n2), photographiée, croquis rouvert (n3), « Écartée » (n4) ou supprimée au
   dossier (n5) : elle le reste (avant : elle passait sur le second, dont l'anomalie disparaissait, sans message) ; le second supprimé ensuite
   (n1 à n3), rien ne se perd non plus */
async function deuxRegards(p){
  const X = 'cunette:R1', VUE = 'Regard côté rue sans cunette, dépôts (fictif)', plan = ids => chaine([w(28)].concat(ids.map((id, i) => r0(id, 22 - 7 * i)), [bEU(8)]), 4);
  const lire = () => p.evaluate(v => window.__VT.S.anoms.map(a => (a.observation === v ? 'gardée' : 'neuve') + ' ' + (a.croquis.cle || 'sans lien')).sort().join(', '), VUE), T3 = 'gardée sans lien, neuve cunette:R1, neuve cunette:R2';
  const photographier = async () => { await p.evaluate(async X => { const T = window.__VT, a = T.S.anoms.find(x => x.croquis.cle === X); a.photos = ['photo-fictive']; await T.DB.put('anomalies', a); }, X); await fermerEtRouvrir(p); };
  for (const [n, quoi, geste] of [['n1', 'complétée au dossier', () => saisirDossier(p, X, 'preco', PRE)], ['n2', 'mise en « Réserve »', () => puce(p, 'decNc', X, '0')], ['n3', 'photographiée, croquis rouvert', photographier]]){
    await neuf(p, plan(['R1'])); await saisirDossier(p, X, 'obs', VUE); await refaire(p, plan(['R1', 'R2']), ORIGINE); const a = await lire(); await geste(); const b = await lire(); await supprimer(p, 'R2'); const c = await lire();
    R.ok(a === T3 && b === T3 && c === 'gardée sans lien, neuve cunette:R1', n + ' croquis refait avec deux regards, anomalie neuve du premier ' + quoi + ' : la gardée ne passe pas sur le second (' + JS([a, b, c]) + ')');
  }
  /* n4 : « Écartée » dans Contrôles, « Annuler », « Rétablir ». n5 : « Supprimer » de sa fiche au dossier, croquis rouvert */
  const deux = async () => { await neuf(p, plan(['R1'])); await saisirDossier(p, X, 'obs', VUE); await refaire(p, plan(['R1', 'R2']), ORIGINE); return [await lire()]; }, T2 = 'gardée sans lien, neuve cunette:R2';
  const e = await deux(); await puce(p, 'dec', X, 'ecartee'); e.push(await lire()); await annuler(p); e.push(await lire()); await retablir(p); e.push(await lire());
  R.ok(JS(e) === JS([T3, T2, T3, T2]), 'n4 anomalie neuve du premier « Écartée », puis « Annuler » et « Rétablir » : l\'anomalie du second regard reste au dossier, la gardée ne la remplace pas (' + JS(e) + ')');
  const g = await deux(); await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 300); await C.fermerCroquis(p);
  await p.evaluate(X => { const T = window.__VT, v = T.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/a/' + T.S.anoms.find(x => x.croquis.cle === X).id; }, X);
  await p.waitForSelector('[data-act="del-anom"]'); await C.pause(p, 650); await p.click('[data-act="del-anom"]'); await p.waitForSelector('#modal-root .m-foot [data-mi="1"]'); await C.pause(p, 650); await p.click('#modal-root .m-foot [data-mi="1"]');
  await p.waitForFunction(() => window.__VT.S.anoms.length === 2, null, {timeout: 8000}); await C.pause(p, 300); g.push(await lire());
  await deplier(p); await C.ouvrirCroquis(p, {dejaCommence: true}); await p.waitForFunction(() => !!document.querySelector('#modal-root .vc'), null, {timeout: 8000}); await C.pause(p, 200); await controles(p); g.push(await lire());
  R.ok(JS(g) === JS([T3, T2, T2]), 'n5 anomalie neuve du premier supprimée au dossier, croquis rouvert : de même (' + JS(g) + ')');
}

(async () => {
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    for (const f of [barreme, fosse, retraits, dossier, gardee, rouvert, rendue, videe, completee, perdue, retireeAussi, entree, deuxRegards].filter(f => !SEUL.length || SEUL.indexOf(f.name) >= 0)){
      try { await f(p); } catch (e){ R.ok(false, f.name + ' : exception du test : ' + (e && e.message || e)); }
    }
  } finally { R.ok(!A.erreurs.length, 'aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
  R.fin();
})();
