// m221 (cas rare n° 9 de la liste triée de .claude/conception-mineurs.md ; Q20 a du 20 déc. 2026) : élément du croquis enregistré sans
// propriétés (« p » absent, null ou qui n'est pas un objet : fichier ancien, copie ou dossier abîmé [p]). Avant m221, l'analyse levait une
// exception (lecture de « e.p.sens », « e.p.tampon »…), et avec elle les anomalies, le constat, l'écran, le plan PDF, l'aperçu et le DXF.
// Le module complète p à chaque entrée d'un croquis (completerP : ouverture, restauration d'un état d'annulation, fonctions publiques qui
// reçoivent un croquis) par le p de la création d'un élément de son type (defautsPt, defautsLn) ; un p déjà objet n'est pas touché ; un
// texte n'a pas de p. Données fictives : croquis abrégé de tests/vm/charger.js, puis VCroquis.demoCroquis sur VCroquis.demoDxf().
// s1 (T1) : tuyau EU sans p entre un regard et une boîte : chaque entrée (analyse des deux modes, anomalies avec et sans dossier, constat,
//      boîtes, réconciliation, échelles, écran, plan PDF des deux modes, aperçu, DXF), chacune sur sa propre copie, sans exception ; le
//      tuyau reçoit le p d'un tuyau neuf (existant) ; il est dessiné et compté comme lui : mêmes sorties que le même croquis dont le tuyau
//      porte ce p.
// s2 (T2) : p null sur le regard, puis sur un point (WC) et sur une ligne (collecteur) ; aussi p absent sur une jonction, texte sur une
//      descente, tableau sur un tuyau, et tout à la fois : sans exception, chacun reçoit le p de sa création ; un texte libre reste sans p.
// s3 (T3) : témoins : croquis complet (fictif, puis demoCroquis) : aucune entrée ne touche un p ; un p objet partiel ({st} seul) est gardé
//      tel quel, sans champ ajouté. Les empreintes figées restent celles de tests/vm/compat.js et apercu.js. Ouverture dans l'éditeur,
//      fiche, Contrôles, Annuler et Rétablir : tests/navigateur/sans-p.js.
// s4 (T4 ; relecture de m221, défaut 1) : anomalie du dossier faite par la propriété perdue (tampon béton d'un regard EU, destination
//      jugée puits, portée par la source, descente non visitable) : l'élément au p null, la réconciliation qui le complète ne la retire
//      pas : gardée et signalée (croquis.garde, orpheline), sans copie de retrait, et une seconde réconciliation ne la retire pas ; croquis
//      déjà complété, id passés par o.completes : de même ; témoin m194 : croquis complet, tampon passé en fonte : retirée.
//      Seconde reprise (D5) : descente EP vers la destination « Mare » jugée nc (puis en réserve) ; destination au p null, tuyau sans p :
//      la règle, encore produite, devient « à arbitrer » ; l'anomalie reste retenue, marquée garde et gardeP, sans copie, son observation et
//      sa nature gardées (f) ; seconde réconciliation : rien (g) ; forcer : retirée, avec sa copie (h) ; témoin, garde seule : retirée (i) ;
//      Troisième reprise (D6) : l'anomalie marquée gardeP est figée. Destination rejugée nc : la règle la retient de nouveau, rien n'est
//      écrit, marques gardées ; puis « à arbitrer » : rien n'est retiré (j, réécrit) ; descente et tuyau effacés : orpheline, ses codes
//      gardés ; revenus (« Annuler ») : plus orpheline, objet rendu, enregistrement identique, puis rien (k) ; « Retirer » confirmé : copie
//      sans gardeP, « Annuler » ne la rend pas, « Retenue » la recrée ordinaire, qui suit le dessin sauf la préconisation écrite à la main (m).
//      Quatrième reprise (D7) : destination jugée nc, autre texte : seul croquis.texte suit le dessin (texteGel null), rien d'autre n'est
//      réécrit, aucun rappel (l, réécrit) ; destination rejugée nc (puis aussi renommée « Étang »), croquis supprimé (vcDelier, lu dans
//      index.html) puis refait à l'identique : l'anomalie déliée est reprise, une seule, codes une fois (n) ; « Annuler » après le jugement,
//      aussi après une sauvegarde restaurée (lienValide, lu dans index.html) : enregistrement identique à celui d'avant (o) ; témoins, règle
//      « à arbitrer » à la suppression du croquis : refait comme l'original, reprise ; sous un autre texte, une seconde (limite écrite) (p).
//      Cinquième reprise (D8) : destination rejugée nc sans être renommée (puis renommée « Étang »), croquis supprimé (vcAmbigus puis
//      vcDelier, lus dans index.html) : la déliée garde aussi le texte d'avant (texteAv) ; refait comme l'original : reprise, une seule,
//      codes une fois, ni regle ni texteAv ; comme le dernier dessin : reprise ; deux descentes, l'une au texte, l'autre au texteAv : le
//      texte l'emporte, l'autre règle crée une anomalie (limite écrite) (q) ; témoins sans texteAv ; lienValide garde texteAv (chaîne de
//      moins de 500 caractères), jamais sur un lien relié ; restaurée sans son plan, la déliée le garde, puis reprise sans regle ni texteAv
//      (r).
//      Sixième reprise (D8 complétée) : le texte prime sur le texte d'avant. Texte d'avant d'une figée égal au texte d'une autre anomalie
//      reliée, une seule suppression : l'ordinaire garde son texte, la figée perd son texte d'avant ; refait au texte de l'ordinaire : elle
//      est reprise, rien de créé ; comme le dernier dessin : les deux reprises (r (1), réécrit). Figée déliée (texte du dessin, texte
//      d'avant), puis anomalie ordinaire d'un autre croquis, photographiée ou localisée, au texte d'avant de la figée, déliée par une autre
//      suppression ; refait comme le dernier dessin : reprise par son texte, rien de créé, codes une fois (trois variantes, dont le dossier
//      à l'ordre inverse) ; témoin : sans texte d'avant, vcAmbigus et la reprise comme avant D8 (s).
// s5 (m237 ; point 31 de la liste triée, Q42 a du 22 déc. 2026) : croquis supprimé (vcAmbigus, vcDelier) puis refait, règle « à arbitrer »
//      d'origine (descente vers « Mare », boîte de branchement manquante) : la décision de Contrôles qui la retient fait reprendre
//      l'anomalie gardée au dossier, avec la nature qu'elle porte (nc, natChoix, natFixe), dans la même réconciliation, dans les deux sens
//      (a) ; gardée sans nature écrite, choisie avant m220, « à arbitrer » au dossier (b) ; texte et préconisation saisis avant dans
//      Contrôles pris aussi, le texte de la règle reste au lien (c) ; à la reprise seulement : une nature ou un texte changés ensuite au
//      dossier restent, même quand le dessin change, ou quand sa règle reprend l'anomalie placée à la main sur un, puis deux objets effacés
//      ensuite (placerRec, lu dans croquis.js), ou restaurée avec son plan (lienValide) (d) ; seconde suppression, troisième croquis ;
//      barème repris, aussi quand il retient une nature choisie sans statut (croquis de m220 à m226) (e) ; deux gardées de même règle : la
//      bonne (f).
//      Témoins : décision sans nature choisie, saisie vidée ou égale au texte de la règle, anomalie figée (gardeP), jamais gardée, clé d'un
//      croquis supprimé (jamais gardée au placement suivant), deux gardées au même texte (une troisième porte la nature, comme avant). Avec
//      les vraies puces, au doigt : tests/navigateur/reprendre.js, 27 à 30.
// s6 (m252, E) : ligne du constat d'une anomalie gardée au dossier (croquis supprimé), que reprend une règle du croquis refait. vcDelier note au
//      lien la ligne que le dessin avait donnée (croquis.ligne ; attendue aussi en s4 q, r et s) ; la reprise écrit celle du dessin
//      d'aujourd'hui, dans la même mise à jour : rejet au réseau EU (a), rejet à arbitrer retenu dans Contrôles, avec sa nature (b).
//      Ensuite la ligne suit le dessin : façade choisie plus tard, seconde suppression (d), « Écartée » puis « Retenue » (e), anomalie placée à
//      la main (placerRec) (f), appareil d'une ligne « Autres », que l'application range (ops.autres) (g) ; sauvegarde restaurée : lienValide
//      garde la ligne, texte de moins de 200 caractères, jamais à côté d'« auto » (h). Témoins (c, e) : ligne choisie par le technicien avant la
//      suppression, après elle ou après la reprise ; même façade ; gardée d'avant m252 (lien sans la ligne) ; croquis jamais supprimé.
//      Avec le constat, au navigateur : tests/navigateur/reprendre.js, 32 à 35.
// Sur d090864 (avant m221) : 12/54 (la référence de s1, les entrées de la descente au p texte et du tuyau au p tableau, qui ne lèvent rien
// mais gardent leur p, les six témoins de s3, celui de s4, s4 h et i ; le reste lève l'exception de l'analyse, ou de l'écran pour la
// jonction, ou, en s4 l à r, celle du p null, non complété ; s4 j et m : aucune marque). Sur la première version de m221 : 27/31 (s4 a à
// d : l'anomalie retirée par la réconciliation qui complète). Sur sa première reprise : 33/37 (s4 f, g et j : l'anomalie « à arbitrer »
// d'office retirée). Sur sa seconde reprise : 37/40 (s4 j et l : gardeP ôtée, puis l'anomalie retirée ; s4 k : codes vidés,
// enregistrement rendu différent). Sur sa troisième reprise : 40/45 (s4 l et o : croquis.texte ne suit pas le dessin ; s4 n : déliée sous
// le texte d'avant le gel, le croquis refait en crée une seconde, codes en double). Sur sa quatrième reprise : 46/50 (s4 q : déliée sous le
// seul texte du dessin, le croquis refait comme l'original en crée une seconde, codes en double ; s4 r : texte d'avant ni compté ni
// gardé ; lienValide ne le garde pas ; la reprise de l'autre anomalie par D seule vers « Mare » y était tenue pour fautive : elle est
// attendue depuis la sixième reprise). Sur sa cinquième reprise : 50/54 (s4 r : l'ordinaire
// perdait son texte, clé ambiguë, un croquis refait au texte de l'ordinaire en créait une seconde ; s4 s, trois variantes : chacune empêchait
// la reprise de l'autre, une troisième anomalie créée, codes trois fois). Sur c1f3e96 (v1.7.8, avant m237) : 63/77 (quatorze cas de s5 :
// l'anomalie reprise gardait sa nature et son texte, ceux de Contrôles étaient perdus au premier toucher). Sur la première version de m237 :
// 75/77 (s5 d : placée deux fois à la main, ou restaurée, puis reprise par sa règle : l'ancienne décision défaisait la nature et le texte).
// Sur b616998 (avant m252) : 74/92 (neuf attendus de s4 q, r et s : la ligne n'était pas notée au lien ; neuf cas de s6, a, b et d à h :
// l'anomalie reprise gardait la ligne de l'ancien croquis).
'use strict';
const {charger, doc, copie, rendus, rapport} = require('./charger');
const ch = charger({pdf: true}), V = ch.V, Rd = rendus(ch), R = rapport('sans-p');
const fs = require('fs'), path = require('path');
/* fonction de l'application lue dans index.html (jamais affichée) : vcDelier (« Délier » : croquis supprimé, nouveau croquis, sauvegarde
   restaurée sans son plan), avec vcAmbigus (clés « règle|texte » portées deux fois) et vcLienPlan (anomalies reliées au plan) ; lienValide
   (lien d'une anomalie à la restauration d'une sauvegarde ; codes de préconisation réduits à gestEP) ; croquis : fonction de l'éditeur, lue
   dans croquis.js (placerRec, anomalie du dossier placée à la main sur un objet) */
function lireApp(nom, env, croquis){
  const f = croquis ? 'croquis/croquis.js' : 'index.html', m = croquis ? '  ' : '', L = fs.readFileSync(path.join(ch.dir, f), 'utf8').split('\n'), i0 = L.findIndex(l => l.indexOf(m + 'function ' + nom + '(') === 0);
  if (i0 < 0) throw new Error(nom + ' absente de ' + f);
  let i1 = i0; while (i1 < L.length && L[i1] !== m + '}') i1++;
  const ks = Object.keys(env || {}); return new Function(...ks, 'return ' + L.slice(i0, i1 + 1).join('\n'))(...ks.map(k => env[k]));
}
const vcDelier = lireApp('vcDelier'), vcAmbigus = lireApp('vcAmbigus'), vcLienPlan = lireApp('vcLienPlan'), lienValide = lireApp('lienValide', {PRECO_ALL: [['gestEP']]});
/* date figée (cartouche du plan PDF) : le 1er novembre 2026 à midi UTC */
const T0 = Date.UTC(2026, 10, 1, 12);
class Df extends Date { constructor(...a){ if (a.length) super(...a); else super(T0); } static now(){ return T0; } }
ch.ctx.Date = Df;

/* WC → regard R → boîte EU B → jonction j du collecteur EU C ; T1 : le tuyau EU entre le regard et la boîte */
const base = () => doc({o: [['W', 'wc', 0, 12, {niv: 'rdc'}], ['R', 'regard', 0, 7], ['B', 'boite', 0, 3, {res: 'EU'}], ['j', 'jonction', 0, 0, {}]],
  l: [['T0', 'tr', 'EU', '', ['W', 'R']], ['T1', 'tr', 'EU', '', ['R', 'B']], ['T2', 'tr', 'EU', '', ['B', 'j']], ['C', 'col', 'EU', '', [[-10, 0], 'j', [10, 0]]]]});
const el = (d, id) => d.el.find(e => e.id === id);
const J = x => JSON.stringify(x);
/* sérialisation sans boucle (une analyse garde des renvois vers les éléments et vers elle-même), clés triées : le p complété vient après
   les autres clés de l'élément, seul écart d'ordre avec la référence */
function sur(x){ const vus = new WeakSet(); return JSON.stringify(x, (k, v) => { if (v && typeof v === 'object'){ if (vus.has(v)) return '[vu]'; vus.add(v);
  if (!Array.isArray(v)){ const o = {}; Object.keys(v).sort().forEach(q => { o[q] = v[q]; }); return o; } } return v; }); }

/* Entrées publiques du module, chacune sur sa propre copie de d (o.surPlace : toutes sur d lui-même) ; rend les exceptions et les sorties. */
async function entrees(d, o){
  o = o || {}; const err = [], out = {};
  const x = () => o.surPlace ? d : copie(d);
  const essai = async (nom, fn) => { try { out[nom] = await fn(x()); } catch (e){ err.push(nom + ' : ' + (e && e.message)); } };
  await essai('analyse edl', y => sur(V.analyser(y, 'edl')));
  await essai('analyse avp', y => sur(V.analyser(y, 'avp')));
  await essai('anomalies', y => sur(V.anomaliesDoc(y, V.analyser(copie(y), 'edl'))));
  await essai('anomalies du dossier', y => sur(V.anomaliesDoc(y, V.analyser(copie(y), 'edl'), [], {telQuel: true})));
  await essai('constat', y => sur(V.constatDeduit(y, V.analyser(copie(y), 'edl'))));
  await essai('boîtes', y => sur(V.boitesConstat(y, V.analyser(copie(y), 'edl'))));
  await essai('réconciliation', y => sur(V.reconcilier(y, null, [], {})));
  await essai('échelles', y => J([V.echelleAuto(y, 'edl'), V.depasseCadre(y, 'edl'), V.echellesPlans(y)]));
  await essai('écran', y => { const r = Rd.dessiner(y, 20, [0, 5]); return J({traits: r.traits, textes: r.textes}); });
  for (const mode of ['edl', 'avp']) await essai('plan PDF ' + mode, async y => {
    if (o.surPlace){ await V.pdfPlan(y, null, {mode}); return ''; }
    const r = await Rd.pdf(y, {mode}); if (r.err.length) throw new Error(r.err.join(' ; ')); return J({txt: r.txt, traits: r.traits, formes: r.formes});
  });
  await essai('aperçu', y => { const rel = V.releveurPdf(ch.ctx.jspdf.jsPDF, {strict: true}); V.pdfPlan(y, null, {mode: 'edl', cible: rel, marque: rel.marque}); return sur(V.chevauchementsPlan(rel)); });
  await essai('DXF', y => o.surPlace ? (V.ecrireDxf(y), '') : Rd.dxf(y).texte);
  return {err, out};
}
const NB = 13;   /* nombre d'entrées essayées */
const sansErr = (r, k, quoi) => R.ok(!r.err.length && Object.keys(r.out).length === NB, k + ' ' + quoi + ' : les ' + NB + ' entrées sans exception'
  + (r.err.length ? ' (' + r.err.length + ' en lèvent : ' + r.err.slice(0, 3).join(' | ') + ')' : ''));
/* p que la création donne à un élément de ce type */
const pCreation = e => e.k === 'pt' ? V.defautsPt(e.t) : V.defautsLn(e.t);
/* p de l'élément id après l'analyse de d (complété sur place), ou le message de l'exception */
function pApres(d, id){ try { V.analyser(d, 'edl'); return el(d, id).p; } catch (e){ return 'exception : ' + (e && e.message); } }

async function s1(){
  const d = base(); delete el(d, 'T1').p;
  const ref = base(); el(ref, 'T1').p = V.defautsLn('tr');
  const r = await entrees(d), rr = await entrees(ref);
  sansErr(r, 's1 a', 'tuyau EU sans p entre le regard et la boîte');
  R.ok(!rr.err.length, 's1 b référence (le tuyau porte le p d\'un tuyau neuf) sans exception' + (rr.err.length ? ' : ' + rr.err[0] : ''));
  const d2 = copie(d), p = pApres(d2, 'T1');
  R.ok(J(p) === J(V.defautsLn('tr')) && p.st === 'existant', 's1 c le tuyau reçoit le p d\'un tuyau neuf, existant (' + J(p) + ')');
  const diff = Object.keys(rr.out).filter(k => r.out[k] !== rr.out[k]);
  R.ok(!r.err.length && !diff.length, 's1 d mêmes sorties que la référence, entrée par entrée (différentes : ' + (r.err.length ? 'exception' : diff.join(', ') || 'aucune') + ')');
  let an = null; try { an = V.analyser(copie(d), 'edl'); } catch (e){}
  const compte = !!an && an.pieces.some(q => q.l && q.l.id === 'T1');
  let trait = false; try { trait = Rd.dessiner(copie(d), 20, [0, 5]).traits.some(t => Math.abs(t.a.x) < .05 && Math.abs(t.b.x) < .05 && Math.min(t.a.y, t.b.y) < 4.5 && Math.max(t.a.y, t.b.y) > 5.5); } catch (e){}
  R.ok(compte && trait, 's1 e le tuyau est compté dans une pièce de l\'analyse (' + compte + ') et dessiné à l\'écran entre le regard et la boîte (' + trait + ')');
  const dx = (() => { try { return Rd.dxf(copie(d)); } catch (e){ return null; } })();
  R.ok(!!dx && dx.ents.some(q => q.type === 'POLYLINE' || q.type === 'LINE'), 's1 f DXF écrit, avec ses tracés');
}

async function s2(){
  const cas = [
    ['regard p null', d => { el(d, 'R').p = null; }, 'R'],
    ['WC p null', d => { el(d, 'W').p = null; }, 'W'],
    ['collecteur p null', d => { el(d, 'C').p = null; }, 'C'],
    ['jonction sans p', d => { delete el(d, 'j').p; }, 'j'],
    ['descente au p texte', d => { d.el.splice(4, 0, {id: 'D', k: 'pt', t: 'descente', x: 5, y: 10, p: 'x', lab: {off: true}}); }, 'D'],
    ['tuyau au p tableau', d => { el(d, 'T0').p = []; }, 'T0'],
  ];
  for (const [nom, f, id] of cas){
    const d = base(); f(d);
    const r = await entrees(d);
    sansErr(r, 's2 ' + id, nom);
    const d2 = copie(d), p = pApres(d2, id), e = el(d2, id);
    R.ok(J(p) === J(pCreation(e)), 's2 ' + id + ' ' + nom + ' : p de sa création (' + J(p) + ')');
  }
  /* tout à la fois, avec un texte libre sans p et le tuyau T1 sans p */
  const d = base(); el(d, 'R').p = null; el(d, 'W').p = null; el(d, 'C').p = null; delete el(d, 'j').p; delete el(d, 'T1').p; el(d, 'T0').p = 7;
  d.el.push({id: 'X', k: 'tx', x: 4, y: 4, txt: 'Note fictive', taille: 2.5});
  const r = await entrees(d);
  sansErr(r, 's2 g', 'six éléments sans p objet et un texte libre');
  const d2 = copie(d); let ok = true, msg = '';
  try { V.analyser(d2, 'edl'); ['R', 'W', 'C', 'j', 'T1', 'T0'].forEach(id => { const e = el(d2, id); if (J(e.p) !== J(pCreation(e))){ ok = false; msg += id + ' '; } }); }
  catch (e){ ok = false; msg = 'exception : ' + e.message; }
  R.ok(ok && !('p' in el(d2, 'X')), 's2 h chacun reçoit le p de sa création ; le texte libre reste sans p' + (msg ? ' (' + msg.trim() + ')' : ''));
}

async function s3(){
  for (const [k, nom, d] of [['a', 'croquis fictif complet', base()],
    ['b', 'demoCroquis', (() => { const f = V.lireFondDxf(Buffer.from(V.demoDxf(), 'utf8'), 'plan-fictif', 'cadastre'); return V.demoCroquis(f); })()]]){
    const avant = J(d.el.map(e => [e.id, e.p])), r = await entrees(d, {surPlace: true});
    R.ok(!r.err.length, 's3 ' + k + ' ' + nom + ' : entrées sur place sans exception' + (r.err.length ? ' : ' + r.err[0] : ''));
    R.ok(J(d.el.map(e => [e.id, e.p])) === avant, 's3 ' + k + ' ' + nom + ' : aucun p touché (ni ajouté ni changé)');
  }
  /* p objet partiel : gardé tel quel, sans champ ajouté, sur place et entrée par entrée */
  const d = base(); el(d, 'R').p = {st: 'existant'};
  const r = await entrees(d, {surPlace: true});
  R.ok(J(el(d, 'R').p) === J({st: 'existant'}), 's3 c regard au p partiel ({st}) : gardé tel quel après les entrées (' + J(el(d, 'R').p) + ')');
  R.ok(!r.err.length, 's3 d regard au p partiel : sans exception, comme avant' + (r.err.length ? ' : ' + r.err[0] : ''));
}

/* s4 (relecture de m221, défaut 1) : anomalies du dossier dont la nature tenait au p perdu. Dossier simulé : les enregistrements que le
   croquis complet crée (comme vcAppliquer), intacts ; puis l'élément perd son p (null) et le croquis est réconcilié avec eux. */
const dossierDe = d0 => V.reconcilier(copie(d0), null, [], {}).creer.map((c, i) => Object.assign({id: 'a' + i, createdAt: '2026-11-01', photos: [], localisation: ''}, JSON.parse(JSON.stringify(c))));
const VERS_TAMPON = () => doc({o: [['W', 'wc', 0, 12, {niv: 'rdc'}], ['R', 'regard', 0, 7, {tampon: 'beton'}], ['B', 'boite', 0, 3, {res: 'EU'}], ['j', 'jonction', 0, 0, {}]],
  l: [['T0', 'tr', 'EU', '', ['W', 'R']], ['T1', 'tr', 'EU', '', ['R', 'B']], ['T2', 'tr', 'EU', '', ['B', 'j']], ['C', 'col', 'EU', '', [[-10, 0], 'j', [10, 0]]]]});
const VERS_PUITS = () => doc({o: [['S', 'wc', 0, 10, {niv: 'rdc'}], ['E', 'exutoire', 0, 4, {nom: 'Puits'}]], l: [['t1', 'tr', '', '', ['S', 'E']]]});
const DESCENTE_NV = () => doc({o: [['D', 'descente', 0, 10, {visitable: 'non', cote: 'av'}], ['R', 'regard', 0, 7, {}], ['B', 'boite', 0, 3, {res: 'EP'}], ['j', 'jonction', 0, 0, {}]],
  l: [['T0', 'tr', 'EP', '', ['D', 'R']], ['T1', 'tr', 'EP', '', ['R', 'B']], ['T2', 'tr', 'EP', '', ['B', 'j']], ['C', 'col', 'EP', '', [[-10, 0], 'j', [10, 0]]]]});
/* réconciliation protégée : rien n'est retiré ; l'anomalie, gardée, est marquée (garde, orpheline) ; aucune copie de retrait */
function garde(ops, d, recs, cle){
  const r = recs.find(x => x.croquis.cle === cle), m = r && ops.maj.find(x => x.id === r.id), cr = m && m.champs && m.champs.croquis;
  return {ok: !!r && !ops.retirer.length && !!cr && cr.garde === true && cr.orpheline === true && !(d.sauvegardes && d.sauvegardes[cle]),
    txt: 'retirer ' + J(ops.retirer) + ', marque ' + J(cr ? {garde: cr.garde, orpheline: cr.orpheline} : null) + ', copie ' + J(Object.keys(d.sauvegardes || {}))};
}
async function s4(){
  for (const [k, nom, mk, id, cle] of [['a', 'regard au tampon béton (anomalie sur l\'élément complété)', VERS_TAMPON, 'R', 'tampon:R'],
    ['b', 'WC vers la destination « Puits » (anomalie sur le WC ; la destination est complétée)', VERS_PUITS, 'E', 'eu-puits:S'],
    ['c', 'descente EP non visitable (anomalie sur l\'élément complété)', DESCENTE_NV, 'D', 'dep-nv:D']]){
    const d0 = mk(), recs = dossierDe(d0), av = recs.map(r => r.croquis.cle + (V.recIntact(r) ? ' intacte' : '') + (V.ncAnomalie(r) ? ' NC' : '')).join(', ');
    const d1 = copie(d0); el(d1, id).p = null;
    let g = {ok: false, txt: ''}, plusTard = '';
    try {
      const ops = V.reconcilier(d1, null, recs, {}); g = garde(ops, d1, recs, cle);
      /* plus tard : le dossier porte la marque, le croquis complété a été enregistré (p objet) : rien n'est retiré non plus */
      ops.maj.forEach(m => { const r = recs.find(x => x.id === m.id); if (r) Object.assign(r, m.champs); });
      plusTard = J(V.reconcilier(copie(d1), null, recs, {}).retirer);
    } catch (e){ g.txt = 'exception : ' + e.message; }
    R.ok(av === cle + ' intacte NC' && g.ok && plusTard === '[]', 's4 ' + k + ' ' + nom + ', p perdu : l\'anomalie NC du dossier n\'est pas retirée, '
      + 'elle est gardée et signalée ; plus tard non plus (dossier : ' + av + ' ; ' + g.txt + ' ; plus tard : retirer ' + plusTard + ')');
  }
  /* éditeur : croquis déjà complété à l'ouverture ; les id complétés (o.completes) protègent de même */
  const d0 = VERS_TAMPON(), recs = dossierDe(d0), d1 = copie(d0); el(d1, 'R').p = V.defautsPt('regard');
  let e = {ok: false, txt: ''}; try { e = garde(V.reconcilier(d1, null, recs, {completes: ['R']}), d1, recs, 'tampon:R'); } catch (x){ e.txt = 'exception : ' + x.message; }
  R.ok(e.ok, 's4 d croquis déjà complété, id complétés donnés (o.completes, ouverture dans l\'éditeur) : gardée et signalée (' + e.txt + ')');
  /* témoin (m194) : croquis complet, tampon passé en fonte : l'anomalie intacte que le dessin ne produit plus est retirée, comme avant */
  const d2 = VERS_TAMPON(), recs2 = dossierDe(d2); el(d2, 'R').p.tampon = 'fonte';
  let t = ''; try { t = J(V.reconcilier(d2, null, recs2, {}).retirer); } catch (x){ t = 'exception : ' + x.message; }
  R.ok(t === J(['a0']), 's4 e témoin : croquis complet, tampon passé en fonte : l\'anomalie intacte est retirée, comme avant (retirer ' + t + ')');

  /* f à i (seconde reprise de m221, D5) : descente EP vers la destination « Mare », jugée non conforme (puis en réserve) sur sa fiche :
     anomalie du dossier « ep-exu:D », intacte. La destination perd son p (null) : complétée, elle n'est plus jugée ; la règle, toujours
     produite, devient « à arbitrer » d'office, sans geste de l'opérateur */
  const VERS_MARE = ep => doc({o: [['D', 'descente', 0, 10, {visitable: 'oui', cote: 'av'}], ['E', 'exutoire', 0, 4, {nom: 'Mare', ep: ep, cst: 'autre'}]], l: [['t1', 'tr', 'EP', '', ['D', 'E']]]});
  const MARE = 'ep-exu:D';
  const regleMare = d => { const a = V.analyser(copie(d), 'edl').anomalies.find(x => x.cle === MARE); return !a ? 'absente' : a.arbitrer ? 'à arbitrer' : 'retenue'; };
  /* état de l'anomalie dans la liste du croquis (anomaliesDoc, comme Contrôles) : st et enregistrement relié */
  const dansListe = (d, recs) => { const a = V.anomaliesDoc(copie(d), V.analyser(copie(d), 'edl'), recs).find(x => x.cle === MARE); return !a ? 'absente' : a.st + (a.appId ? ' ' + a.appId : ''); };
  let marque = null;
  for (const [ep, nc] of [['nc', true], ['reserve', false]]){
    const d0 = VERS_MARE(ep), recs = dossierDe(d0), obs0 = recs[0] && recs[0].observation;
    const av = recs.map(r => r.croquis.cle + (V.recIntact(r) ? ' intacte' : '') + ' nc=' + V.ncAnomalie(r)).join(', '), d1 = copie(d0); el(d1, 'E').p = null;
    let ok = false, txt = '';
    try {
      const ops = V.reconcilier(d1, null, recs, {}), m = ops.maj.find(x => x.id === 'a0'), cr = m && m.champs.croquis, seul = !!m && Object.keys(m.champs).join() === 'croquis';
      ops.maj.forEach(x => { const r = recs.find(y => y.id === x.id); if (r) Object.assign(r, x.champs); });
      const li = dansListe(d1, recs), rg = regleMare(d1), ncA = V.ncAnomalie(recs[0]);
      ok = av === MARE + ' intacte nc=' + nc && rg === 'à arbitrer' && !ops.retirer.length && !ops.creer.length && seul && cr.cle === MARE && cr.garde === true && cr.gardeP === true
        && cr.orpheline == null && !Object.keys(d1.sauvegardes || {}).length && li === 'retenue a0' && ncA === nc && recs[0].observation === obs0;
      txt = 'règle ' + rg + ' ; retirer ' + J(ops.retirer) + ', champs ' + J(m ? Object.keys(m.champs) : null) + ', marque ' + J(cr ? {garde: cr.garde, gardeP: cr.gardeP, orpheline: cr.orpheline} : null)
        + ', copies ' + J(Object.keys(d1.sauvegardes || {})) + ' ; liste ' + li + ', nc ' + ncA;
      if (nc) marque = {d1, recs};
    } catch (e){ txt = 'exception : ' + e.message; }
    R.ok(ok, 's4 f destination « Mare » jugée ' + (nc ? 'non conforme' : 'en réserve') + ', p perdu : la règle, encore produite, devient « à arbitrer » ; la réconciliation qui '
      + 'complète ne retire rien, marque l\'enregistrement (garde, gardeP), qui reste retenu avec son texte et sa nature (dossier : ' + av + ' ; ' + txt + ')');
  }
  /* g : synchronisation suivante, sur le croquis déjà complété (garder faux) : la marque gardeP la garde retenue, sans rien écrire */
  let g = 'dossier non simulé';
  if (marque) try {
    const d2 = copie(marque.d1), ops = V.reconcilier(d2, null, marque.recs, {}), pE = el(d2, 'E').p;
    g = (pE && typeof pE === 'object' ? '' : 'E sans p, ') + 'retirer ' + J(ops.retirer) + ', maj ' + J(ops.maj.map(x => x.id)) + ', copies ' + J(Object.keys(d2.sauvegardes || {})) + ', liste ' + dansListe(d2, marque.recs);
  } catch (e){ g = 'exception : ' + e.message; }
  R.ok(g === 'retirer [], maj [], copies [], liste retenue a0', 's4 g seconde synchronisation, sans complétion : l\'enregistrement marqué n\'est pas retiré (' + g + ')');
  /* h : « Retirer » confirmé dans Contrôles (forcer) : retiré, sa copie écrite */
  let h = 'dossier non simulé';
  if (marque) try {
    const d3 = copie(marque.d1), ops = V.reconcilier(d3, null, marque.recs, {forcer: ['a0']}), sv = (d3.sauvegardes || {})[MARE];
    h = 'retirer ' + J(ops.retirer) + ', copie ' + (sv ? sv.id + ' ' + sv.observation : 'aucune');
  } catch (e){ h = 'exception : ' + e.message; }
  R.ok(h === 'retirer ["a0"], copie a0 ' + (marque && marque.recs[0].observation), 's4 h avec forcer (« Retirer » confirmé) : l\'enregistrement marqué est retiré, sa copie écrite (' + h + ')');
  /* i : témoin : un enregistrement qui ne porte que croquis.garde (orpheline d'avant m221, copie recréée), règle « à arbitrer » sur le
     croquis complet, sans complétion : retiré, comme sur d090864 */
  const d4 = VERS_MARE('nc'), recs4 = dossierDe(d4); recs4[0].croquis.garde = true; el(d4, 'E').p = V.defautsPt('exutoire');
  let t4 = ''; try { const ops = V.reconcilier(d4, null, recs4, {}); t4 = 'règle ' + regleMare(d4) + ', retirer ' + J(ops.retirer) + ', copies ' + J(Object.keys(d4.sauvegardes || {})); } catch (x){ t4 = 'exception : ' + x.message; }
  R.ok(t4 === 'règle à arbitrer, retirer ["a0"], copies ["' + MARE + '"]', 's4 i témoin : enregistrement marqué garde seulement (sans gardeP), règle « à arbitrer », sans complétion : '
    + 'retiré, comme avant (' + t4 + ')');
  /* j (réécrit à la troisième reprise, D6) : la destination de nouveau nommée « Mare » et jugée non conforme (geste de l'opérateur) : la
     règle retient l'anomalie, figée : rien n'est écrit, marques garde et gardeP gardées ; puis jugée « à arbitrer » sur sa fiche (geste sur
     la destination, pas sur l'anomalie) : rien n'est retiré ni copié. Seconde reprise : gardeP ôtée, puis l'anomalie retirée */
  const appliquer = (recs, ops) => { ops.maj.forEach(x => { const r = recs.find(y => y.id === x.id); if (r) Object.assign(r, x.champs); }); return recs.filter(r => ops.retirer.indexOf(r.id) < 0); };
  /* rappel « à reporter » du résumé du dossier (vcResumeCalc, index.html) : mises à jour du texte, de la préconisation, du réseau, de la
     nature ou de la ligne du constat ; un changement du seul lien « croquis » n'y compte pas */
  const aReporter = ops => ops.maj.filter(m => ['observation', 'preconisation', 'reseau', 'nc', 'installation'].some(k => m.champs && m.champs[k] !== undefined)).length;
  /* croquis refait (nouveau croquis au même dessin) : mêmes éléments, mêmes p, identifiants neufs (« D » devient « Dn »), sans décisions,
     copies ni ordre */
  const refait = d => { const n = copie(d), ren = id => id + 'n'; n.id = 'd2'; n.el.forEach(e => { e.id = ren(e.id); (e.v || []).forEach(q => { if (q.a) q.a = ren(q.a); }); });
    n.decisions = {}; n.sauvegardes = {}; n.anomManu = []; n.ordre = []; return n; };
  let jj = 'dossier non simulé';
  if (marque) try {
    const d5 = copie(marque.d1); let recs5 = copie(marque.recs); el(d5, 'E').p = copie(el(VERS_MARE('nc'), 'E').p);
    const ops = V.reconcilier(d5, null, recs5, {}); recs5 = appliquer(recs5, ops);
    const rg = regleMare(d5), cr = recs5[0] && recs5[0].croquis; el(d5, 'E').p.ep = 'arbitrer';
    const ops2 = V.reconcilier(d5, null, recs5, {});
    jj = 'règle ' + rg + ', retirer ' + J(ops.retirer) + ', maj ' + J(ops.maj.map(x => x.id)) + ', marque ' + J(cr ? {garde: cr.garde, gardeP: cr.gardeP} : null) + ' ; jugée « à arbitrer » : règle '
      + regleMare(d5) + ', retirer ' + J(ops2.retirer) + ', maj ' + J(ops2.maj.map(x => x.id)) + ', copies ' + J(Object.keys(d5.sauvegardes || {}));
  } catch (e){ jj = 'exception : ' + e.message; }
  R.ok(jj === 'règle retenue, retirer [], maj [], marque {"garde":true,"gardeP":true} ; jugée « à arbitrer » : règle à arbitrer, retirer [], maj [], copies []',
    's4 j destination de nouveau jugée : retenue par la règle, l\'anomalie figée n\'est pas réécrite et garde ses marques ; jugée ensuite « à arbitrer » : rien n\'est retiré (' + jj + ')');
  /* k (D6, défaut M-A) : la descente et son tuyau effacés : le dessin ne produit plus la clé ; l'anomalie figée est gardée et signalée
     (orpheline), ses codes de préconisation gardés (contenu figé), son objet noté effacé ; puis confirmée (placée par le technicien). Ils
     reviennent (« Annuler ») : la clé, « à arbitrer » d'office, la reprend : ni orpheline ni confirmée, sur l'objet de sa règle, marques
     garde et gardeP gardées ; rien d'autre ne change (l'enregistrement est celui d'avant l'effacement) ; rien n'est retiré */
  let kk = 'dossier non simulé';
  if (marque) try {
    let recs6 = copie(marque.recs); const avant = sur(recs6[0]), d6 = copie(marque.d1); d6.el = d6.el.filter(e => e.id !== 'D' && e.id !== 't1');
    const o1 = V.reconcilier(d6, null, recs6, {}); recs6 = appliquer(recs6, o1);
    const c1 = recs6[0].croquis, vu1 = {orpheline: c1.orpheline, codes: c1.codes, objId: c1.objId, objEfface: c1.objEfface, garde: c1.garde, gardeP: c1.gardeP};
    recs6[0].croquis = Object.assign({}, c1, {confirmee: true});
    const d7 = copie(marque.d1), o2 = V.reconcilier(d7, null, recs6, {}); recs6 = appliquer(recs6, o2);
    const o3 = V.reconcilier(copie(d7), null, recs6, {});
    kk = 'effacées : retirer ' + J(o1.retirer) + ', ' + J(vu1) + ' ; revenues : règle ' + regleMare(d7) + ', retirer ' + J(o2.retirer) + ', maj ' + J(o2.maj.map(x => x.id))
      + ', identique ' + (!!recs6[0] && sur(recs6[0]) === avant) + ', liste ' + dansListe(d7, recs6) + ' ; ensuite : maj ' + J(o3.maj.map(x => x.id)) + ', retirer ' + J(o3.retirer);
  } catch (e){ kk = 'exception : ' + e.message; }
  R.ok(kk === 'effacées : retirer [], {"orpheline":true,"codes":["gestEP"],"objId":null,"objEfface":"D","garde":true,"gardeP":true} ; revenues : règle à arbitrer, retirer [], maj ["a0"], '
    + 'identique true, liste retenue a0 ; ensuite : maj [], retirer []', 's4 k descente et tuyau effacés : l\'anomalie figée, orpheline, garde ses codes ; revenus (« Annuler ») : '
    + 'ni orpheline ni confirmée, sur sa descente, marques gardées, enregistrement identique à celui d\'avant l\'effacement (' + kk + ')');
  /* l (D6, défaut M-B ; réécrit à la quatrième reprise, D7) : la destination complétée (« Autre destination ») jugée non conforme sur sa
     fiche : la règle retient de nouveau l'anomalie, avec un autre texte ; figée, elle n'est pas réécrite (observation, réseau, nature,
     ligne, codes, valeurs notées « auto ») et garde gardeP ; seul croquis.texte suit le dessin (texte de la règle, que « auto » ne porte
     pas), l'ancienne valeur notée (texteGel null : il n'y en avait pas) ; aucun rappel « à reporter ». Troisième reprise : rien d'écrit */
  let ll = 'dossier non simulé';
  if (marque) try {
    let recs7 = copie(marque.recs); const r0 = copie(recs7[0]), d8 = copie(marque.d1); el(d8, 'E').p.ep = 'nc';
    const a8 = V.analyser(copie(d8), 'edl').anomalies.find(x => x.cle === MARE), o1 = V.reconcilier(d8, null, recs7, {}); recs7 = appliquer(recs7, o1);
    const r1 = recs7[0], cr = (r1 && r1.croquis) || {}, m1 = o1.maj.find(x => x.id === 'a0'), attendu = copie(r0);
    Object.assign(attendu.croquis, {texte: a8 && a8.obs, texteGel: null});
    ll = 'règle ' + regleMare(d8) + (a8 && a8.obs !== r0.observation ? ' (autre texte)' : '') + ', retirer ' + J(o1.retirer) + ', maj ' + J(o1.maj.map(x => x.id))
      + ', champs ' + J(m1 ? Object.keys(m1.champs) : null) + ', texte ' + (a8 && cr.texte === a8.obs ? 'du dessin' : J(cr.texte)) + ', texteGel ' + J(cr.texteGel)
      + ', gardeP ' + (cr.gardeP === true) + ', reste inchangé ' + (!!r1 && sur(r1) === sur(attendu)) + ', liste ' + dansListe(d8, recs7) + ', à reporter ' + aReporter(o1);
  } catch (e){ ll = 'exception : ' + e.message; }
  R.ok(ll === 'règle retenue (autre texte), retirer [], maj ["a0"], champs ["croquis"], texte du dessin, texteGel null, gardeP true, reste inchangé true, liste retenue a0, à reporter 0',
    's4 l destination complétée jugée non conforme : la règle retient de nouveau l\'anomalie (autre texte) ; figée, rien n\'est réécrit que croquis.texte, qui suit le dessin '
    + '(texteGel null), gardeP gardée, aucun rappel (' + ll + ')');
  /* m (D6) : « Retirer » confirmé (décision « Écartée », forcer), après une préconisation écrite à la main au dossier : retirée, sa copie
     écrite sans gardeP ; « Annuler » (décision ôtée) ne la rend pas, sa règle étant « à arbitrer » d'office [p] ; « Retenue » la recrée,
     anomalie ordinaire sans gardeP, qui suit le dessin (texte « … l'autre destination ») sauf la préconisation écrite à la main */
  let mm = 'dossier non simulé';
  if (marque) try {
    let recs8 = copie(marque.recs); recs8[0].preconisation = 'Préconisation fictive écrite à la main';
    const d10 = copie(marque.d1); d10.decisions[MARE] = {st: 'ecartee'};
    const o1 = V.reconcilier(d10, null, recs8, {forcer: ['a0']}); recs8 = appliquer(recs8, o1);
    const sv = (d10.sauvegardes || {})[MARE];
    delete d10.decisions[MARE];
    const o2 = V.reconcilier(d10, null, recs8, {});
    d10.decisions[MARE] = {st: 'retenue'};
    const o3 = V.reconcilier(d10, null, recs8, {}), c = o3.creer[0], aR = V.analyser(copie(d10), 'edl').anomalies.find(x => x.cle === MARE);
    mm = 'retirer ' + J(o1.retirer) + ', copie ' + (sv ? J({id: sv.id, garde: sv.garde, gardeP: 'gardeP' in sv}) : 'aucune') + ' ; Annuler : créer ' + o2.creer.length + ', retirer ' + J(o2.retirer)
      + ' ; Retenue : ' + (c ? J({id: c.id, gardeP: !!c.croquis && 'gardeP' in c.croquis, suit: !!aR && c.observation === aR.obs && c.observation !== marque.recs[0].observation, preco: c.preconisation}) : 'rien');
  } catch (e){ mm = 'exception : ' + e.message; }
  R.ok(mm === 'retirer ["a0"], copie {"id":"a0","garde":true,"gardeP":false} ; Annuler : créer 0, retirer [] ; Retenue : {"id":"a0","gardeP":false,"suit":true,"preco":"Préconisation fictive écrite à la main"}',
    's4 m « Retirer » confirmé : retirée, copie sans gardeP ; « Annuler » ne la rend pas ; « Retenue » : recréée sans gardeP, elle suit le dessin sauf la préconisation '
    + 'écrite à la main (' + mm + ')');
  /* n (quatrième reprise, D7 ; défaut M-C) : l'anomalie figée, sa destination rejugée non conforme (variante : renommée « Étang ») : la
     règle la retient sous un autre texte, que croquis.texte suit ; puis le croquis supprimé (vcDelier, lue dans index.html : codes, règle
     et texte gardés) et refait à l'identique du dernier dessin (identifiants neufs, sans décisions ni copies) : la règle reprend
     l'anomalie déliée (même règle, même texte) ; une seule anomalie, codes une fois. Troisième reprise : déliée avec le texte d'avant le
     gel, elle n'était pas reprise et une seconde anomalie était créée (doublon au dossier et au PDF, codes en double) */
  for (const [k, geste] of [['rejugée non conforme', q => { q.ep = 'nc'; }], ['rejugée non conforme et renommée « Étang »', q => { q.ep = 'nc'; q.nom = 'Étang'; }]]){
    let nn = 'dossier non simulé';
    if (marque) try {
      let recsN = copie(marque.recs); const dN = copie(marque.d1); geste(el(dN, 'E').p);
      const aN = V.analyser(copie(dN), 'edl').anomalies.find(x => x.cle === MARE);
      recsN = appliquer(recsN, V.reconcilier(dN, null, recsN, {}));
      recsN.forEach(a => vcDelier(a));
      const dl = recsN.map(a => (a.croquis || {}).texte), ops = V.reconcilier(refait(dN), null, recsN, {}), r2 = appliquer(recsN, ops);
      const codes = [].concat(...r2.map(a => (a.croquis || {}).codes || []), ...ops.creer.map(c => (c.croquis || {}).codes || []));
      nn = 'règle ' + (!aN ? 'absente' : (aN.arbitrer ? 'à arbitrer' : 'retenue') + (aN.obs !== marque.recs[0].observation ? ' (autre texte)' : '')) + ' ; déliée, texte '
        + J(dl.map(t => aN && t === aN.obs ? 'du dessin' : t)) + ' ; refait : créer ' + ops.creer.length + ', reprise '
        + J(ops.maj.filter(m => m.champs.croquis && m.champs.croquis.cle === MARE + 'n').map(m => m.id)) + ', ' + (r2.length + ops.creer.length) + ' anomalie(s), codes ' + J(codes);
    } catch (e){ nn = 'exception : ' + e.message; }
    R.ok(nn === 'règle retenue (autre texte) ; déliée, texte ["du dessin"] ; refait : créer 0, reprise ["a0"], 1 anomalie(s), codes ["gestEP"]', 's4 n destination ' + k
      + ', croquis supprimé (vcDelier) puis refait à l\'identique : l\'anomalie déliée est reprise, une seule anomalie, codes une fois (' + nn + ')');
  }
  /* o (quatrième reprise, D7) : même jugement (texte du dessin noté, texteGel null), puis « Annuler » : la règle de nouveau « à arbitrer »
     d'office, croquis.texte reprend sa valeur notée (ici aucune) et texteGel est ôté : l'enregistrement est identique à celui d'avant le
     jugement ; ensuite, rien. De même après une sauvegarde restaurée entre les deux (lienValide, lue dans index.html, garde texteGel avec
     gardeP ; la réconciliation suivante, règle qui la retient, n'écrit rien) */
  for (const [k, sauvee] of [['', false], [', après une sauvegarde restaurée (lienValide)', true]]){
    let oo = 'dossier non simulé', t2 = '';
    if (marque) try {
      let recsO = copie(marque.recs); const avant = sur(recsO[0]), dO = copie(marque.d1); el(dO, 'E').p.ep = 'nc';
      t2 = (V.analyser(copie(dO), 'edl').anomalies.find(x => x.cle === MARE) || {}).obs;
      recsO = appliquer(recsO, V.reconcilier(dO, null, recsO, {}));
      let c1 = (recsO[0] && recsO[0].croquis) || {}, vu = 'texte ' + J(c1.texte) + ', texteGel ' + J(c1.texteGel);
      if (sauvee){ recsO[0].croquis = lienValide(c1); c1 = recsO[0].croquis || {}; const oS = V.reconcilier(copie(dO), null, recsO, {});
        vu += ' ; restaurée : texte ' + J(c1.texte) + ', texteGel ' + J(c1.texteGel) + ', maj ' + J(oS.maj.map(x => x.id)); }
      const dA = copie(marque.d1), o2 = V.reconcilier(dA, null, recsO, {}); recsO = appliquer(recsO, o2);
      const o3 = V.reconcilier(copie(dA), null, recsO, {}), c2 = (recsO[0] && recsO[0].croquis) || {};
      oo = 'jugée : ' + vu + ' ; « Annuler » : règle ' + regleMare(dA) + ', retirer ' + J(o2.retirer) + ', maj ' + J(o2.maj.map(x => x.id)) + ', texte ' + J(c2.texte) + ', texteGel '
        + J(c2.texteGel) + ', identique ' + (!!recsO[0] && sur(recsO[0]) === avant) + ' ; ensuite : maj ' + J(o3.maj.map(x => x.id)) + ', retirer ' + J(o3.retirer);
    } catch (e){ oo = 'exception : ' + e.message; }
    const vuT = 'texte ' + J(t2) + ', texteGel null';
    R.ok(!!t2 && oo === 'jugée : ' + vuT + (sauvee ? ' ; restaurée : ' + vuT + ', maj []' : '') + ' ; « Annuler » : règle à arbitrer, retirer [], maj ["a0"], texte undefined, '
      + 'texteGel undefined, identique true ; ensuite : maj [], retirer []', 's4 o destination jugée non conforme, puis « Annuler »' + k + ' : texte rendu, texteGel ôté, '
      + 'enregistrement identique à celui d\'avant le jugement, puis rien (' + oo + ')');
  }
  /* p (quatrième reprise, D7) : témoins. L'anomalie figée, sa règle « à arbitrer » (sans texteGel, texte non touché), le croquis supprimé
     (vcDelier : texte du dessin pris dans « auto ») puis refait comme l'original (« Mare » jugée non conforme) : la règle reprend l'anomalie
     déliée, une seule anomalie. Limite écrite (non corrigée) : refait sous un autre texte (destination complétée jugée non conforme), la
     première reste déliée et une seconde est créée ; le dialogue de suppression dit de la placer sur son objet */
  let pp = 'dossier non simulé';
  if (marque) try {
    const vu = [], autre = copie(marque.d1); el(autre, 'E').p.ep = 'nc';
    for (const dessin of [VERS_MARE('nc'), autre]){
      const recsP = copie(marque.recs); recsP.forEach(a => vcDelier(a));
      const ops = V.reconcilier(refait(dessin), null, recsP, {}), r2 = appliquer(recsP, ops);
      vu.push('créer ' + ops.creer.length + ', reprise ' + J(ops.maj.filter(m => m.champs.croquis && m.champs.croquis.cle === MARE + 'n').map(m => m.id)) + ', '
        + (r2.length + ops.creer.length) + ' anomalie(s)');
    }
    pp = 'règle ' + regleMare(marque.d1) + ' ; comme l\'original : ' + vu[0] + ' ; sous un autre texte (limite) : ' + vu[1];
  } catch (e){ pp = 'exception : ' + e.message; }
  R.ok(pp === 'règle à arbitrer ; comme l\'original : créer 0, reprise ["a0"], 1 anomalie(s) ; sous un autre texte (limite) : créer 1, reprise [], 2 anomalie(s)',
    's4 p témoins, règle « à arbitrer » à la suppression du croquis : refait comme l\'original, l\'anomalie déliée est reprise ; refait sous un autre texte, une seconde '
    + 'est créée (limite écrite) (' + pp + ')');
  /* q (cinquième reprise, D8 ; défaut M-D) : l'anomalie figée, sa destination rejugée non conforme sans être renommée (variante : renommée
     « Étang ») : croquis.texte suit le dessin, texteGel null. Le croquis supprimé (vcAmbigus puis vcDelier, lues dans index.html) : la
     déliée garde le texte du dessin et, dans croquis.texteAv, celui d'avant (celui d'« auto », texteGel étant null). Refait comme
     l'original (« Mare » jugée non conforme, identifiants neufs) : aucune règle ne porte le texte, celle qui porte texteAv la reprend ; une
     seule anomalie, codes une fois, ni regle ni texteAv sur l'enregistrement repris (son texte : celui de la règle, gardé pour une
     suppression suivante). Comme le dernier dessin : reprise par le texte. Quatrième reprise : refait comme l'original, une seconde
     anomalie au même texte était créée (doublon au dossier et au PDF, codes en double). Limite écrite (non corrigée) : refait avec deux
     descentes, l'une vers la destination du dernier dessin (le texte), l'autre vers « Mare » (texteAv) : la règle au texte la reprend,
     l'autre crée une anomalie neuve */
  const delierTout = recs => { const amb = vcAmbigus(recs.filter(vcLienPlan)); recs.forEach(a => { if (vcLienPlan(a)) vcDelier(a, amb); }); return amb; };
  const DEUX = (pE, pE2) => doc({o: [['D', 'descente', 0, 10, {visitable: 'oui', cote: 'av'}], ['E', 'exutoire', 0, 4, pE], ['D2', 'descente', 30, 10, {visitable: 'oui', cote: 'av'}],
    ['E2', 'exutoire', 30, 4, pE2]], l: [['t1', 'tr', 'EP', '', ['D', 'E']], ['t2', 'tr', 'EP', '', ['D2', 'E2']]]});
  const P_MARE = () => ({nom: 'Mare', ep: 'nc', cst: 'autre'});
  /* croquis refait au dessin dn, sur une copie des enregistrements (tous déliés) : créations, reprises (id et clé), anomalies, codes */
  const refaire = (recs, dn) => { const rr = copie(recs), ops = V.reconcilier(refait(dn), null, rr, {}), r2 = appliquer(rr, ops);
    return {r2, txt: 'créer ' + ops.creer.length + ', reprise ' + J(ops.maj.filter(m => m.champs.croquis && m.champs.croquis.cle).map(m => m.id + ' ' + m.champs.croquis.cle)) + ', '
      + (r2.length + ops.creer.length) + ' anomalie(s), codes ' + J([].concat(...r2.map(a => (a.croquis || {}).codes || []), ...ops.creer.map(c => (c.croquis || {}).codes || [])))}; };
  const codesN = n => J(Array(n).fill('gestEP'));
  for (const [k, geste] of [['sans être renommée', q => { q.ep = 'nc'; }], ['et renommée « Étang »', q => { q.ep = 'nc'; q.nom = 'Étang'; }]]){
    let qq = 'dossier non simulé';
    if (marque) try {
      let recsQ = copie(marque.recs); const dQ = copie(marque.d1); geste(el(dQ, 'E').p);
      const t0 = marque.recs[0].observation, t1 = (V.analyser(copie(dQ), 'edl').anomalies.find(x => x.cle === MARE) || {}).obs;
      const tx = t => t === undefined ? 'aucun' : t1 && t === t1 ? 'du dessin' : t === t0 ? 'd\'origine' : J(t);
      recsQ = appliquer(recsQ, V.reconcilier(dQ, null, recsQ, {}));
      const c1 = recsQ[0].croquis; delierTout(recsQ); const c2 = recsQ[0].croquis || {};
      const orig = refaire(recsQ, VERS_MARE('nc')), cr = (orig.r2.find(a => a.id === 'a0') || {}).croquis || {};
      qq = 'jugée : texte ' + tx(c1.texte) + ', texteGel ' + J(c1.texteGel) + ' ; déliée : ' + J(Object.keys(c2)) + ', texte ' + tx(c2.texte) + ', texteAv ' + tx(c2.texteAv)
        + ' ; comme l\'original : ' + orig.txt + ' ; reprise : regle ' + J(cr.regle) + ', texteAv ' + J(cr.texteAv) + ', texte ' + tx(cr.texte)
        + ' ; comme le dernier dessin : ' + refaire(recsQ, dQ).txt + ' ; deux descentes (limite) : ' + refaire(recsQ, DEUX(copie(el(dQ, 'E').p), P_MARE())).txt;
    } catch (e){ qq = 'exception : ' + e.message; }
    R.ok(qq === 'jugée : texte du dessin, texteGel null ; déliée : ["codes","regle","texte","texteAv","ligne"], texte du dessin, texteAv d\'origine ; comme l\'original : créer 0, '
      + 'reprise ["a0 ep-exu:Dn"], 1 anomalie(s), codes ' + codesN(1) + ' ; reprise : regle undefined, texteAv undefined, texte d\'origine ; comme le dernier dessin : créer 0, '
      + 'reprise ["a0 ep-exu:Dn"], 1 anomalie(s), codes ' + codesN(1) + ' ; deux descentes (limite) : créer 1, reprise ["a0 ep-exu:Dn"], 2 anomalie(s), codes ' + codesN(2),
      's4 q destination rejugée non conforme ' + k + ', croquis supprimé (vcAmbigus, vcDelier) puis refait comme l\'original : l\'anomalie déliée, qui garde aussi le texte '
      + 'd\'avant (texteAv), est reprise : une seule anomalie, codes une fois, ni regle ni texteAv ; comme le dernier dessin, reprise par son texte ; deux descentes : le texte '
      + 'l\'emporte, l\'autre règle crée une anomalie (limite écrite) (' + qq + ')');
  }
  /* r (cinquième reprise, D8 ; réécrit à la sixième, D8 complétée) : (1) l'anomalie figée sur la descente D, rejugée non conforme
     (texte du dessin, texteGel null), et une anomalie ordinaire sur une seconde descente D2 vers une autre « Mare » : le texte d'avant de
     la première est le texte de la seconde. Une seule suppression (vcAmbigus puis vcDelier) : le texte prime ; l'ordinaire garde son
     texte (aucun texte n'est porté deux fois) ; la figée perd son texte d'avant, clé d'un texte (clé « av: » de vcAmbigus). Refait au
     texte de l'ordinaire (la seule descente D vers « Mare ») : l'ordinaire est reprise, rien n'est créé ; comme le dernier dessin : les
     deux, chacune par son texte ; comme l'original (deux règles au même texte : l'ordinaire ne sait laquelle prendre) : aucune reprise,
     comme avant D8. Cinquième reprise : l'ordinaire perdait son texte (clé ambiguë) ; refaite, une seconde anomalie était créée */
  let r1 = 'dossier non simulé';
  try {
    const dR0 = DEUX(P_MARE(), P_MARE()); let recsR = dossierDe(dR0);
    const dR1 = copie(dR0); el(dR1, 'E').p = null; recsR = appliquer(recsR, V.reconcilier(dR1, null, recsR, {}));
    const dR2 = copie(dR1); el(dR2, 'E').p.ep = 'nc'; recsR = appliquer(recsR, V.reconcilier(dR2, null, recsR, {}));
    const t0 = recsR[0].observation, t1 = (V.analyser(copie(dR2), 'edl').anomalies.find(x => x.cle === MARE) || {}).obs;
    const tx = t => t === undefined ? 'aucun' : t1 && t === t1 ? 'du dessin' : t === t0 ? 'd\'origine' : J(t);
    const c0 = recsR[0].croquis || {}, vu = 'a0 ' + (c0.gardeP === true ? 'figée' : 'non figée') + ', texteGel ' + J(c0.texteGel) + ', a1 ' + J((recsR[1] || {}).observation === t0 ? 'même texte d\'origine' : 'autre texte');
    const amb = delierTout(recsR);
    r1 = vu + ' ; ambiguës ' + J([...amb]) + ' ; déliées ' + recsR.map(a => a.id + ' ' + J(Object.keys(a.croquis || {})) + ' texte ' + tx((a.croquis || {}).texte)).join(', ')
      + ' ; au texte de l\'ordinaire (D seule vers « Mare ») : ' + refaire(recsR, VERS_MARE('nc')).txt + ' ; comme le dernier dessin : ' + refaire(recsR, dR2).txt
      + ' ; comme l\'original : ' + refaire(recsR, dR0).txt;
  } catch (e){ r1 = 'exception : ' + e.message; }
  R.ok(r1 === 'a0 figée, texteGel null, a1 "même texte d\'origine" ; ambiguës ["av:ep-exu|Descente EP : rejet dans le mare"] ; déliées a0 ["codes","regle","texte","ligne"] texte du dessin, '
    + 'a1 ["codes","regle","texte","ligne"] texte d\'origine ; au texte de l\'ordinaire (D seule vers « Mare ») : créer 0, reprise ["a1 ep-exu:Dn"], 2 anomalie(s), codes ' + codesN(2)
    + ' ; comme le dernier dessin : créer 0, reprise ["a0 ep-exu:Dn","a1 ep-exu:D2n"], 2 anomalie(s), codes ' + codesN(2) + ' ; comme l\'original : créer 2, reprise [], '
    + '4 anomalie(s), codes ' + codesN(4), 's4 r texte d\'avant d\'une figée égal au texte d\'une autre anomalie reliée, une seule suppression : le texte prime, l\'ordinaire '
    + 'garde son texte, la figée perd son texte d\'avant (vcAmbigus) ; refait au texte de l\'ordinaire : elle est reprise, rien de créé ; comme le dernier dessin : les deux '
    + 'reprises ; comme l\'original (deux règles au même texte) : aucune reprise, comme avant D8 (' + r1 + ')');
  /* r (2) : pas de texteAv pour une anomalie ordinaire déliée, une figée sans texteGel (règle « à arbitrer », texte non touché) ni une
     figée dont le texte est revenu à celui d'« auto » (jugée non conforme, puis le p d'origine remis : texte ôté, texteGel null) */
  let r2 = 'dossier non simulé';
  if (marque) try {
    const vu = [], o = dossierDe(VERS_MARE('nc')); delierTout(o); vu.push('ordinaire ' + J(Object.keys(o[0].croquis || {})));
    const f = copie(marque.recs); delierTout(f); vu.push('figée sans texteGel ' + J(Object.keys(f[0].croquis || {})));
    let g = copie(marque.recs); const dG = copie(marque.d1); el(dG, 'E').p.ep = 'nc'; g = appliquer(g, V.reconcilier(dG, null, g, {}));
    el(dG, 'E').p = copie(el(VERS_MARE('nc'), 'E').p); g = appliquer(g, V.reconcilier(dG, null, g, {}));
    const cg = g[0].croquis || {}; vu.push('revenue à « auto » : texte ' + J(cg.texte) + ', texteGel ' + J(cg.texteGel)); delierTout(g); vu.push('déliée ' + J(Object.keys(g[0].croquis || {})));
    r2 = vu.join(' ; ');
  } catch (e){ r2 = 'exception : ' + e.message; }
  R.ok(r2 === 'ordinaire ["codes","regle","texte","ligne"] ; figée sans texteGel ["codes","regle","texte","ligne"] ; revenue à « auto » : texte undefined, texteGel null ; déliée ["codes","regle","texte","ligne"]',
    's4 r témoins, pas de texteAv : anomalie ordinaire déliée, figée sans texteGel, figée dont le texte est revenu à celui d\'« auto » (' + r2 + ')');
  /* r (3) : lienValide (sauvegarde restaurée) garde le texteAv d'un lien délié (chaîne de moins de 500 caractères), jamais sur un lien
     relié ; restaurée sans son plan (lienValide puis vcDelier), la déliée garde texteAv ; refait comme l'original, elle est reprise :
     ni regle ni texteAv sur l'enregistrement (son texte : celui de la règle) */
  let r3 = 'dossier non simulé';
  if (marque) try {
    const L = {codes: ['gestEP'], regle: 'ep-exu', texte: 'Descente EP : rejet dans l\'autre destination', texteAv: 'Descente EP : rejet dans le mare'};
    const cles = c => { const l = lienValide(c); return l ? J(Object.keys(l)) : 'null'; };
    const vu = ['délié ' + cles(L), 'texteAv nombre ' + cles(Object.assign({}, L, {texteAv: 12})), '500 caractères ' + cles(Object.assign({}, L, {texteAv: 'x'.repeat(500)})),
      '499 ' + cles(Object.assign({}, L, {texteAv: 'x'.repeat(499)})), 'relié ' + cles({cle: MARE, objId: 'D', codes: ['gestEP'], texteAv: L.texteAv})];
    let recsS = copie(marque.recs); const dS = copie(marque.d1); el(dS, 'E').p.ep = 'nc'; recsS = appliquer(recsS, V.reconcilier(dS, null, recsS, {}));
    delierTout(recsS); const av = (recsS[0].croquis || {}).texteAv;
    recsS = JSON.parse(J(recsS)); recsS.forEach(a => { if (a.croquis){ const l = lienValide(a.croquis); if (l) a.croquis = l; else delete a.croquis; } });
    const amb = vcAmbigus(recsS.filter(vcLienPlan)); recsS.forEach(a => vcDelier(a, amb));
    const cS = recsS[0].croquis || {}; vu.push('restaurée sans son plan ' + J(Object.keys(cS)) + (av && cS.texteAv === av ? ', texteAv gardé' : ''));
    const o = refaire(recsS, VERS_MARE('nc')), cr = (o.r2.find(a => a.id === 'a0') || {}).croquis || {};
    vu.push('refait comme l\'original : ' + o.txt + ', regle ' + J(cr.regle) + ', texteAv ' + J(cr.texteAv) + ', texte ' + (cr.texte === marque.recs[0].observation ? 'de la règle' : J(cr.texte)));
    r3 = vu.join(' ; ');
  } catch (e){ r3 = 'exception : ' + e.message; }
  R.ok(r3 === 'délié ["codes","regle","texte","texteAv"] ; texteAv nombre ["codes","regle","texte"] ; 500 caractères ["codes","regle","texte"] ; 499 ["codes","regle","texte","texteAv"] ; '
    + 'relié ["cle","objId","codes"] ; restaurée sans son plan ["codes","regle","texte","texteAv","ligne"], texteAv gardé ; refait comme l\'original : créer 0, reprise ["a0 ep-exu:Dn"], '
    + '1 anomalie(s), codes ' + codesN(1) + ', regle undefined, texteAv undefined, texte de la règle', 's4 r lienValide garde le texteAv d\'un lien délié (chaîne de moins de 500 '
    + 'caractères), jamais sur un lien relié ; restaurée sans son plan, la déliée le garde ; refait comme l\'original, reprise sans regle ni texteAv (' + r3 + ')');
  /* s (sixième reprise, D8 complétée ; défaut M-E) : le texte prime sur le texte d'avant, entre anomalies déliées par des suppressions
     différentes. La figée a0, rejugée non conforme (texte du dessin), déliée par une première suppression : texte du dessin et texteAv
     d'origine. Un croquis B (identifiants neufs), la destination nommée « Lac » : il crée l'anomalie ordinaire n0, que l'opérateur
     photographie (variante : localise) ; B corrigé (destination « Mare », comme l'original) : n0 suit, au texte d'origine ; B supprimé :
     n0 déliée sous ce texte. Un croquis C comme le dernier dessin de B : n0 est reprise par son texte, que le texte d'avant de a0 ne
     gêne pas ; a0 reste déliée ; rien n'est créé, codes une fois par anomalie ; de même, le dossier à l'ordre inverse. Cinquième
     reprise : chacune empêchait la reprise de l'autre, une troisième anomalie au même texte était créée (codes en double) */
  for (const [k, retouche, inverse] of [['photographiée', r => { r.photos = ['photo-fictive-1']; }, false], ['localisée', r => { r.localisation = 'Jardin (fictif)'; }, false],
    ['photographiée, le dossier à l\'ordre inverse', r => { r.photos = ['photo-fictive-1']; }, true]]){
    let ss = 'dossier non simulé', seq = 0;
    const ajouter = (recs, ops) => appliquer(recs, ops).concat(ops.creer.map(c => Object.assign({id: 'n' + (seq++), createdAt: '2026-11-02', photos: [], localisation: ''}, JSON.parse(J(c)))));
    if (marque) try {
      let recsS = copie(marque.recs); const t0 = recsS[0].observation, dA = copie(marque.d1); el(dA, 'E').p.ep = 'nc';
      const t1 = (V.analyser(copie(dA), 'edl').anomalies.find(x => x.cle === MARE) || {}).obs;
      const tx = t => t === undefined ? 'aucun' : t1 && t === t1 ? 'du dessin' : t === t0 ? 'd\'origine' : J(t);
      recsS = appliquer(recsS, V.reconcilier(dA, null, recsS, {})); delierTout(recsS);
      const ca = recsS[0].croquis || {}, vu = ['a0 déliée : texte ' + tx(ca.texte) + ', texteAv ' + tx(ca.texteAv)];
      const dB = refait(VERS_MARE('nc')); el(dB, 'En').p.nom = 'Lac';
      const oB = V.reconcilier(dB, null, recsS, {}); recsS = ajouter(recsS, oB);
      const n0 = recsS.find(a => a.id === 'n0'); vu.push('B : créer ' + oB.creer.length + ', n0 ' + J(n0 && n0.croquis && n0.croquis.cle));
      if (n0) retouche(n0);
      const dB2 = copie(dB); el(dB2, 'En').p.nom = 'Mare'; const oB2 = V.reconcilier(dB2, null, recsS, {}); recsS = ajouter(recsS, oB2);
      vu.push('B corrigé : créer ' + oB2.creer.length + ', n0 au texte ' + tx(n0 && n0.observation));
      delierTout(recsS); vu.push('n0 déliée : ' + J(Object.keys((n0 && n0.croquis) || {})) + ', texte ' + tx(n0 && n0.croquis && n0.croquis.texte));
      if (inverse) recsS.reverse();
      const oC = refaire(recsS, dB2), a0 = oC.r2.find(a => a.id === 'a0');
      vu.push('C comme le dernier dessin de B : ' + oC.txt + ' ; a0 ' + (!a0 ? 'absente' : a0.croquis && !a0.croquis.cle ? 'déliée' : 'reliée'));
      ss = vu.join(' ; ');
    } catch (e){ ss = 'exception : ' + e.message; }
    R.ok(ss === 'a0 déliée : texte du dessin, texteAv d\'origine ; B : créer 1, n0 "ep-exu:Dn" ; B corrigé : créer 0, n0 au texte d\'origine ; n0 déliée : ["codes","regle","texte","ligne"], '
      + 'texte d\'origine ; C comme le dernier dessin de B : créer 0, reprise ["n0 ep-exu:Dnn"], 2 anomalie(s), codes ' + codesN(2) + ' ; a0 déliée', 's4 s figée déliée (texte du '
      + 'dessin, texteAv d\'origine), puis anomalie ordinaire n0 ' + k + ', au texte d\'origine, déliée par une autre suppression ; croquis refait comme le dernier dessin : n0 '
      + 'reprise par son texte, que le texteAv de la figée ne gêne pas ; rien de créé, codes une fois (' + ss + ')');
  }
  /* témoin (sixième reprise, D8 complétée) : sans texte d'avant, rien ne change. vcAmbigus rend les seules clés « règle|texte » portées
     deux fois, comme avant D8 (ambigus5 : la fonction d'avant, recopiée) ; la reprise est celle d'avant : deux anomalies ordinaires au
     même texte (deux descentes vers « Mare ») perdent leur texte, refait : aucune reprise ; à textes distincts (l'une vers « Étang ») :
     chacune reprise par son texte ; figée sans texteGel et ordinaire au même texte : clé ambiguë ; deux ordinaires au même texte, déliées
     par deux suppressions : aucune reprise (memes : le texte des autres) */
  function ambigus5(liste){
    const n = {}, s = new Set();
    liste.forEach(a => { const cr = a.croquis || {}, rg = typeof cr.cle === 'string' && cr.cle.indexOf(':') > 0 ? cr.cle.split(':')[0] : typeof cr.regle === 'string' ? cr.regle : '';
      const tx = typeof cr.texte === 'string' ? cr.texte : cr.auto && typeof cr.auto.obs === 'string' ? cr.auto.obs : '', k = rg + '|' + tx;
      if (rg && tx){ n[k] = (n[k] || 0) + 1; if (n[k] > 1) s.add(k); } });
    return s;
  }
  let tt = 'dossier non simulé';
  try {
    const P_ETANG = () => ({nom: 'Étang', ep: 'nc', cst: 'autre'}), vu = [];
    const une = (nom, recs, dn) => { const avant = J([...ambigus5(recs.filter(vcLienPlan))]), amb = delierTout(recs);
      vu.push(nom + ' : ambiguës ' + J([...amb]) + (J([...amb]) === avant ? ' (comme avant)' : ' (avant : ' + avant + ')') + ', déliées ' + J(recs.map(a => Object.keys(a.croquis || {})))
        + ', refait : ' + refaire(recs, dn).txt); };
    une('deux au même texte', dossierDe(DEUX(P_MARE(), P_MARE())), DEUX(P_MARE(), P_MARE()));
    une('textes distincts', dossierDe(DEUX(P_MARE(), P_ETANG())), DEUX(P_MARE(), P_ETANG()));
    const dF = DEUX(P_MARE(), P_MARE()); let recsF = dossierDe(dF); const dF1 = copie(dF); el(dF1, 'E').p = null; recsF = appliquer(recsF, V.reconcilier(dF1, null, recsF, {}));
    une('figée sans texteGel (' + J((recsF[0].croquis || {}).gardeP) + ', ' + J((recsF[0].croquis || {}).texteGel) + ') et ordinaire au même texte', recsF, dF);
    /* deux suppressions : l'ordinaire a0 déliée ; un croquis B (« Lac ») crée n0, photographiée ; B corrigé (« Mare ») ; B supprimé */
    let seq = 0; const ajouter = (recs, ops) => appliquer(recs, ops).concat(ops.creer.map(c => Object.assign({id: 'n' + (seq++), createdAt: '2026-11-02', photos: [], localisation: ''}, JSON.parse(J(c)))));
    let recsD = dossierDe(VERS_MARE('nc')); delierTout(recsD);
    const dB = refait(VERS_MARE('nc')); el(dB, 'En').p.nom = 'Lac'; recsD = ajouter(recsD, V.reconcilier(dB, null, recsD, {}));
    recsD.forEach(a => { if (a.id === 'n0') a.photos = ['photo-fictive-1']; });
    const dB2 = copie(dB); el(dB2, 'En').p.nom = 'Mare'; recsD = ajouter(recsD, V.reconcilier(dB2, null, recsD, {}));
    une('deux suppressions, ordinaires au même texte', recsD, dB2);
    tt = vu.join(' ; ');
  } catch (e){ tt = 'exception : ' + e.message; }
  const M = '"ep-exu|Descente EP : rejet dans le mare"';
  R.ok(tt === 'deux au même texte : ambiguës [' + M + '] (comme avant), déliées [["codes","regle","ligne"],["codes","regle","ligne"]], refait : créer 2, reprise [], 4 anomalie(s), codes ' + codesN(4)
    + ' ; textes distincts : ambiguës [] (comme avant), déliées [["codes","regle","texte","ligne"],["codes","regle","texte","ligne"]], refait : créer 0, reprise ["a0 ep-exu:Dn","a1 ep-exu:D2n"], '
    + '2 anomalie(s), codes ' + codesN(2) + ' ; figée sans texteGel (true, undefined) et ordinaire au même texte : ambiguës [' + M + '] (comme avant), déliées [["codes","regle","ligne"],'
    + '["codes","regle","ligne"]], refait : créer 2, reprise [], 4 anomalie(s), codes ' + codesN(4) + ' ; deux suppressions, ordinaires au même texte : ambiguës [] (comme avant), déliées '
    + '[["codes","regle","texte","ligne"],["codes","regle","texte","ligne"]], refait : créer 1, reprise [], 3 anomalie(s), codes ' + codesN(3), 's4 s témoin, sans texte d\'avant : vcAmbigus et '
    + 'la reprise comme avant D8 (deux au même texte, textes distincts, figée sans texteGel, deux suppressions) (' + tt + ')');
}

/* s5 (m237) : croquis supprimé (vcAmbigus, vcDelier) puis refait ; la règle y est « à arbitrer » d'origine ; la décision de Contrôles qui la
   retient, écrite comme l'éditeur (dec, decNc, decTxt), fait reprendre l'anomalie gardée (reconcilier) */
async function s5(){
  const p = {visitable: 'oui', cote: 'av'}, RG = 'Descente EP : rejet dans la mare', PRG = 'Raccordement au branchement EP ou gestion à la parcelle';
  const etang = {nom: 'Étang', ep: 'arbitrer', cst: 'autre', art: 'l\''}, mare = {nom: 'Mare', ep: 'arbitrer', cst: 'autre', art: 'la'};
  const DEUX = q => doc({o: [['D', 'descente', 0, 10, p], ['E', 'exutoire', 0, 4, mare], ['D2', 'descente', 30, 10, p], ['E2', 'exutoire', 30, 4, q]], l: [['t1', 'tr', 'EP', '', ['D', 'E']], ['t2', 'tr', 'EP', '', ['D2', 'E2']]]});
  const MARE = {nom: '« Mare »', cle: 'ep-exu:D', cleN: 'ep-exu:Dn', dessin: () => doc({o: [['D', 'descente', 0, 10, p], ['E', 'exutoire', 0, 4, mare]], l: [['t1', 'tr', 'EP', '', ['D', 'E']]]})};
  const BOITE = {nom: 'boîte de branchement manquante', cle: 'sansboite:K:EU', cleN: 'sansboite:Kn:EU', dessin: () => doc({o: [['W', 'wc', 0, 20], ['J', 'jonction', 0, 4]], l: [['T', 'tr', 'EU', '', ['W', 'J']], ['K', 'col', 'EU', '', [[-6, 4], 'J', [6, 4]]]]})};
  const refait = d => { const n = copie(d); n.id = 'd2'; n.el.forEach(e => { e.id += 'n'; (e.v || []).forEach(q => { if (q.a) q.a += 'n'; }); }); n.decisions = {}; n.sauvegardes = {}; n.ordre = []; return n; };
  const delier = recs => { const amb = vcAmbigus(recs.filter(vcLienPlan)); recs.forEach(a => { if (vcLienPlan(a)) vcDelier(a, amb); }); return recs; };
  /* comme vcAppliquer (index.html) : une nature écrite tranche l'arbitrage et ne suit plus une anomalie type */
  let seq = 0; const appliquer = (recs, ops) => { ops.maj.forEach(x => { const r = recs.find(y => y.id === x.id); Object.assign(r, JSON.parse(J(x.champs))); if (typeof x.champs.nc === 'boolean'){ delete r.arbitrer; delete r.natType; } });
    return recs.filter(r => ops.retirer.indexOf(r.id) < 0).concat(ops.creer.map(c => Object.assign({id: 'n' + (seq++), createdAt: '2026-11-02', photos: [], localisation: ''}, JSON.parse(J(c))))); };
  const N = nc => ({nc, natChoix: true, natFixe: true}), nat = r => (r.arbitrer === true ? 'à arbitrer' : r.nc === true ? 'NC' : r.nc === false ? 'réserve' : 'sans nature') + (r.natChoix ? ' choisie' : '') + (r.natFixe ? ' fixée' : '');
  /* dossier fait par un premier croquis (dec : sa décision), puis croquis supprimé ; plus : retouche faite au dossier avant */
  const gardee = (Q, dec, plus) => { const d = Q.dessin(); d.decisions[Q.cle] = Object.assign({st: 'retenue'}, dec); const recs = dossierDe(d); if (plus) plus(recs[0]); return delier(recs); };
  /* un geste de Contrôles sur le croquis d : la décision de la clé c, puis une seule réconciliation ; tout ce qui a changé */
  const geste = (d, recs, c, dec) => { d.decisions[c] = Object.assign({st: 'retenue'}, dec); const ops = V.reconcilier(d, null, recs, {}); return {ops, recs: appliquer(recs, ops)}; };
  const dit = (d, x, c) => { const it = V.anomaliesDoc(copie(d), V.analyser(copie(d), 'edl'), x.recs).find(a => a.cle === c) || {}, o2 = V.reconcilier(copie(d), null, copie(x.recs), {});
    return 'créer ' + x.ops.creer.length + ', retirer ' + J(x.ops.retirer) + ' ; dossier : ' + x.recs.map(r => r.id + ' ' + nat(r) + ((r.croquis || {}).cle ? ' ' + r.croquis.cle : ' sans lien')).join(' + ')
      + ' ; Contrôles : ' + it.st + ' ' + nat(Object.assign({}, it, {arbitrer: it.natArb})) + ' ' + it.appId + ' ; ensuite ' + (o2.creer.length + o2.maj.length + o2.retirer.length); };
  const attendu = (n, c) => 'créer 0, retirer [] ; dossier : a0 ' + n + ' ' + c + ' ; Contrôles : retenue ' + n + ' a0 ; ensuite 0';
  const essai = (nom, f, veut) => { let t; try { t = f(); } catch (e){ t = 'exception : ' + e.message; } R.ok(t === veut, 's5 ' + nom + ' (' + t + (t === veut ? '' : ' ; attendu : ' + veut) + ')'); };
  const refaire = (Q, recs, dec) => { const d = refait(Q.dessin()); return dit(d, geste(d, recs, Q.cleN, dec), Q.cleN); };

  /* a : les deux sens, les deux règles : la nature choisie dès la première réconciliation */
  for (const Q of [MARE, BOITE]) for (const [n1, n2] of [[false, true], [true, false]])
    essai('a ' + Q.nom + ', gardée « ' + (n1 ? 'Non-conformité' : 'Réserve') + ' », puce « ' + (n2 ? 'Non-conformité' : 'Réserve') + ' » au croquis refait : prise dès le premier toucher',
      () => refaire(Q, gardee(Q, N(n1)), N(n2)), attendu((n2 ? 'NC' : 'réserve') + ' choisie fixée', Q.cleN));
  /* b : gardée sans nature écrite, choisie avant m220 (sans natFixe), à arbitrer dans le dossier : la puce choisie y est écrite et fixée, même égale */
  essai('b gardée sans nature écrite (« Retenue » seule) : la nature choisie, égale à celle de la règle, est écrite et fixée', () => refaire(MARE, gardee(MARE, {}, r => { delete r.nc; }), N(true)), attendu('NC choisie fixée', MARE.cleN));
  essai('b gardée « Réserve » choisie avant m220 : « Réserve » de nouveau la fixe', () => refaire(MARE, gardee(MARE, N(false), r => { delete r.natFixe; }), N(false)), attendu('réserve choisie fixée', MARE.cleN));
  for (const n2 of [true, false]) essai('b gardée « à arbitrer » au dossier : « ' + (n2 ? 'Non-conformité' : 'Réserve') + ' » la tranche', () => refaire(MARE, gardee(MARE, {}, r => { delete r.nc; r.arbitrer = true; }), N(n2)),
    attendu((n2 ? 'NC' : 'réserve') + ' choisie fixée', MARE.cleN));
  /* c (D4) : texte et préconisation saisis dans Contrôles avant que l'anomalie soit retenue */
  const lu = r => J([r.observation, r.preconisation, (r.croquis || {}).texte]), OBS = 'Texte fictif saisi au croquis', PRE = 'Travaux fictifs saisis au croquis', JARDIN = r => { r.observation = RG + ', côté jardin'; r.preconisation = 'Reprise fictive'; };
  const txt = (dec, plus) => { const d = refait(MARE.dessin()), x = geste(d, gardee(MARE, N(false), plus), MARE.cleN, dec); return x.recs.length + ' ' + nat(x.recs[0]) + ' ' + lu(x.recs[0]); };
  essai('c texte et préconisation saisis, puis « Non-conformité » : pris avec la nature ; le texte de la règle reste au lien', () => txt(Object.assign({obs: OBS, preco: PRE}, N(true))), '1 NC choisie fixée ' + J([OBS, PRE, RG]));
  essai('c texte et préconisation saisis, puis « Retenue » : pris, la gardée garde sa nature', () => txt({obs: OBS, preco: PRE}, JARDIN), '1 réserve choisie fixée ' + J([OBS, PRE, RG]));
  essai('c témoin : saisie vidée, faite d\'espaces ou rendue au texte de la règle : la gardée garde les siens', () => [{obs: '', preco: ''}, {obs: '  ', preco: ''}, {obs: RG, preco: PRG}].map(q => txt(q, JARDIN)).join(' ; '),
    Array(3).fill('1 réserve choisie fixée ' + J([RG + ', côté jardin', 'Reprise fictive', RG])).join(' ; '));
  /* d, témoins (D1, D2) : décision sans nature choisie ; nature changée au dossier après la reprise ; figée ; anomalie jamais gardée */
  essai('d témoin : « Retenue » seule, nature notée sans la marque (croquis d\'avant m220) ou marque sans nature : la gardée garde la sienne',
    () => [[{}], [{nc: true, natChoix: true}], [{natFixe: true}, r => { delete r.natChoix; delete r.natFixe; }]].map(q => refaire(MARE, gardee(MARE, N(false), q[1]), q[0])).join(' | '),
    [' choisie fixée', ' choisie fixée', ''].map(x => attendu('réserve' + x, MARE.cleN)).join(' | '));
  essai('d nature et texte changés au dossier après la reprise : la décision du croquis ne les défait pas, ni aussitôt ni quand le dessin change ensuite (destination renommée)', () => { const d = refait(MARE.dessin()), x = geste(d, gardee(MARE, N(false)), MARE.cleN, Object.assign({obs: OBS}, N(true)));
    const n1 = nat(x.recs[0]); Object.assign(x.recs[0], {nc: false, observation: 'Autre texte fictif'}); const o = V.reconcilier(d, null, x.recs, {}); let r = appliquer(x.recs, o);
    el(d, 'En').p.nom = 'Grande mare'; const o2 = V.reconcilier(d, null, r, {}); r = appliquer(r, o2); return n1 + ' puis ' + nat(r[0]) + ' « ' + r[0].observation + ' », ' + o.maj.length + ' ; ' + o2.maj.length + ' « ' + r[0].croquis.texte + ' »'; },
    'NC choisie fixée puis réserve choisie fixée « Autre texte fictif », 0 ; 1 « Descente EP : rejet dans la grande mare »');
  /* anomalie reprise avec la nature et le texte de Contrôles, changée ensuite au dossier, que sa règle quitte ; gestes de l'opérateur : placer
     (placerRec, avec des doublures de ce qu'elle appelle), effacer un objet, restaurer (lienValide), refaire (croquis supprimé, un autre) ;
     fin : la règle revient, la décision a déjà servi */
  const quittee = () => { let d = doc({o: [['Dn', 'descente', 0, 10, p], ['En', 'exutoire', 0, 4, mare], ['W', 'wc', 20, 10], ['Z', 'evier', 30, 10]], l: [['t1', 'tr', 'EP', '', ['Dn', 'En']]]}); d.id = 'd2';
    let recs = geste(d, gardee(MARE, N(false)), MARE.cleN, Object.assign({obs: OBS}, N(true))).recs; Object.assign(recs[0], {nc: false, observation: 'Autre texte fictif'});
    const passe = () => { recs = appliquer(recs, V.reconcilier(d, null, recs, {})); }, rien = () => {}, lien = () => recs[0].croquis; el(d, 'En').p.ep = 'conforme'; passe();
    return {lien, placer: o => lireApp('placerRec', {S: {doc: d, liste: V.anomaliesDoc(d, V.analyser(d, 'edl'), recs)}, recDe: id => recs.find(r => r.id === id), el: id => el(d, id), recIntact: V.recIntact, apresDossier: passe,
        majDossier: q => { recs = appliquer(recs, Object.assign({creer: []}, q)); }, barriere: rien, selectionner: rien, libererRaccord: rien, majAide: rien, numLib: rien, toast: rien}, true)(recs[0].id, o),
      effacer: o => { d.el = d.el.filter(e => e.id !== o); passe(); }, restaurer: () => { recs.forEach(r => { r.croquis = lienValide(copie(r.croquis)); }); passe(); }, refaire: () => { delier(recs); d = refait(d); passe(); },
      fin: () => { const l = lien(), libre = !l.cle && !l.objId; el(d, 'En').p.ep = 'arbitrer'; passe(); return 'libre ' + libre + ', ' + recs.length + ' ' + nat(recs[0]) + ' « ' + recs[0].observation + ' » ' + lien().cle; }}; };
  const SERVI = 'libre true, 1 réserve choisie fixée « Autre texte fictif » ' + MARE.cleN;
  essai('d témoin : reprise, changée au dossier, placée à la main ailleurs (placerRec : cleAvant), cet objet effacé, puis sa règle revenue : la décision a déjà servi',
    () => { const x = quittee(); x.placer('W'); x.effacer('W'); return x.fin(); }, SERVI);
  essai('d de même, placée deux fois à la main, chaque fois sur un objet effacé ensuite : la clé d\'avant reste notée', () => { const x = quittee(); x.placer('W'); x.effacer('W'); x.placer('Z'); x.effacer('Z'); return x.fin(); }, SERVI);
  essai('d de même, sauvegarde restaurée avec son plan avant que la règle revienne (lienValide) : la clé d\'avant reste notée', () => { const x = quittee(); x.placer('W'); x.effacer('W'); x.restaurer(); return x.fin(); }, SERVI);
  essai('d témoin : croquis supprimé puis refait : placée au second, elle ne garde pas la clé du premier (« Retirer du plan » la relierait à une règle absente)',
    () => { const x = quittee(); x.placer('W'); x.effacer('W'); const a = x.lien().cleAvant; x.refaire(); x.placer('Zn'); return a + ' puis ' + x.lien().cleAvant + ', ' + x.lien().regle + ' sur ' + x.lien().objId; }, MARE.cleN + ' puis undefined, ep-exu sur Zn');
  essai('d témoin : anomalie figée (gardeP, m221) : une décision à nature choisie n\'y écrit rien', () => { const d0 = MARE.dessin(); el(d0, 'E').p.ep = 'nc'; let recs = dossierDe(d0); const d1 = copie(d0); el(d1, 'E').p = null;
    recs = appliquer(recs, V.reconcilier(d1, null, recs, {})); const av = J(recs), g = (recs[0].croquis || {}).gardeP; el(d1, 'E').p = copie(mare); const x = geste(d1, recs, MARE.cle, N(false)); return 'figée ' + g + ', ' + J(x.ops.maj) + ', identique ' + (J(x.recs) === av); },
    'figée true, [], identique true');
  essai('d témoin : anomalie jamais gardée : créée avec la nature et le texte de Contrôles', () => { const d = refait(MARE.dessin()), x = geste(d, [], MARE.cleN, Object.assign({obs: OBS}, N(false))); return x.ops.creer.length + ' ' + nat(x.recs[0]) + ' « ' + x.recs[0].observation + ' »'; },
    '1 réserve choisie fixée « ' + OBS + ' »');
  /* e (T3) : seconde suppression, troisième croquis : la nature choisie reste, « Retenue » seule comprise ; un barème repris n'y change rien */
  essai('e seconde suppression, troisième croquis, « Retenue » seule, puis barème repris (boîte manquante en réserve) : la nature choisie reste', () => { let recs = geste(refait(BOITE.dessin()), gardee(BOITE, N(false)), BOITE.cleN, N(true)).recs; delier(recs);
    const d3 = refait(BOITE.dessin()), t = dit(d3, geste(d3, recs, BOITE.cleN, {}), BOITE.cleN); d3.bareme = {regles: {sansboite: 'reserve'}}; recs = appliquer(recs, V.reconcilier(d3, null, recs, {})); return t + ' ; repris : ' + nat(recs[0]); },
    attendu('NC choisie fixée', BOITE.cleN) + ' ; repris : NC choisie fixée');
  essai('e croquis de m220 à m226 (nature choisie sans statut), barème repris où la boîte manquante est retenue : la nature choisie est prise', () => { const d = refait(BOITE.dessin()), recs = gardee(BOITE, N(false)); d.decisions[BOITE.cleN] = N(true); d.bareme = {regles: {sansboite: 'nc'}};
    const ops = V.reconcilier(d, null, recs, {}); return dit(d, {ops, recs: appliquer(recs, ops)}, BOITE.cleN); }, attendu('NC choisie fixée', BOITE.cleN));
  /* f (T4) : deux anomalies gardées de même règle. Textes distincts : celle de l'objet touché, l'autre sans lien. Même texte (vcAmbigus) : ni
     l'une ni l'autre n'est reprise, une troisième porte la nature choisie (comme avant) */
  const deux = q => { const d = DEUX(q); d.decisions = {'ep-exu:D': Object.assign({st: 'retenue'}, N(false)), 'ep-exu:D2': Object.assign({st: 'retenue'}, N(false))}; const recs = delier(dossierDe(d)), dn = refait(DEUX(q)), x = geste(dn, recs, 'ep-exu:D2n', N(true)); return dit(dn, x, 'ep-exu:D2n'); };
  essai('f deux gardées de même règle, « Mare » et « Étang » : la puce de la seconde ne touche que la seconde', () => deux(etang),
    'créer 0, retirer [] ; dossier : a0 réserve choisie fixée sans lien + a1 NC choisie fixée ep-exu:D2n ; Contrôles : retenue NC choisie fixée a1 ; ensuite 0');
  seq = 0;
  essai('f témoin : deux gardées au même texte : aucune n\'est reprise ni changée, une troisième porte la nature choisie', () => deux(mare),
    'créer 1, retirer [] ; dossier : a0 réserve choisie fixée sans lien + a1 réserve choisie fixée sans lien + n0 NC choisie fixée ep-exu:D2n ; Contrôles : retenue NC choisie fixée n0 ; ensuite 0');
}

/* s6 (m252, E) : ligne du constat d'une anomalie gardée (croquis supprimé), que reprend une règle du croquis refait. ap : le dessin d'aujourd'hui ;
   lgn : l'installation de l'anomalie et la ligne notée (croquis.ligne, ou auto.installation) */
async function s6(){
  /* rejet au réseau EU d'une descente de la façade f (l'autre, conforme) ; vers « Mare », à arbitrer */
  const EU = (f, x) => doc({o: [['A', 'descente', 0, 10, {cote: f}], ['R', 'regard', 0, 4], ['W', 'wc', 4, 10]].concat(x ? [['B', 'descente', 12, 10, {cote: x}], ['P', 'regard', 12, 4]] : []),
    l: [['a', 'tr', 'EU', '', ['A', 'R']], ['w', 'tr', 'EU', '', ['W', 'R']], ['r', 'tr', 'EU', '', ['R', [0, -2]]]].concat(x ? [['b', 'tr', 'EP', '', ['B', 'P']], ['p', 'tr', 'EP', '', ['P', [12, -2]]]] : [])});
  const MARE = f => doc({o: [['A', 'descente', 0, 10, {cote: f}], ['E', 'exutoire', 0, 4, {nom: 'Mare', ep: 'arbitrer', cst: 'autre', art: 'la'}]], l: [['a', 'tr', 'EP', '', ['A', 'E']]]});
  /* autre appareil vers le réseau EP : compté en salle de bain (row), ou sur sa ligne « Autres » */
  const BIDET = row => doc({o: [['A', 'autre_eu', 0, 10, {nom: 'Bidet', ab: 'BI', row: row}]], l: [['a', 'tr', 'EP', '', ['A', [0, -2]]]]});
  let nd = 1; const refait = d => { const n = copie(d), s = 'n' + (++nd); n.id = 'd' + nd; n.el.forEach(e => { e.id += s; (e.v || []).forEach(q => { if (q.a) q.a += s; }); }); return n; };
  const delier = recs => { const amb = vcAmbigus(recs.filter(vcLienPlan)); recs.forEach(a => { if (vcLienPlan(a)) vcDelier(a, amb); }); return recs; };
  let seq = 0; const passe = (d, recs) => { const ops = V.reconcilier(d, null, recs, {}); ops.maj.forEach(x => { const r = recs.find(y => y.id === x.id); Object.assign(r, JSON.parse(J(x.champs))); });
    return {ops, recs: recs.filter(r => ops.retirer.indexOf(r.id) < 0).concat(ops.creer.map(c => Object.assign({id: 'n' + (seq++), createdAt: '2026-11-02', photos: [], localisation: ''}, JSON.parse(J(c)))))}; };
  const noteeDe = r => { const c = r.croquis || {}; return c.auto ? 'auto ' + J(c.auto.installation) : 'ligne' in c ? J(c.ligne) : 'rien'; };
  const lgn = r => J(r.installation) + ' notée ' + noteeDe(r);
  /* dossier fait par le croquis d, localisé (donc gardé), croquis supprimé ; plus : retouche faite avant la suppression */
  const gardee = (d, plus) => { const recs = dossierDe(d); recs[0].localisation = 'Façade fictive'; if (plus) plus(recs[0]); return delier(recs); };
  const essai = (nom, f, veut) => { let t; try { t = f(); } catch (e){ t = 'exception : ' + e.message; } R.ok(t === veut, 's6 ' + nom + ' (' + t + (t === veut ? '' : ' ; attendu : ' + veut) + ')'); };
  const inst = x => x.recs.map(r => r.id + ' ' + J(r.installation)).join(' + ') + ', créer ' + x.ops.creer.length;   /* témoins : lisible aussi avant m252 */
  const etat = x => x.recs.map(r => r.id + ' ' + lgn(r)).join(' + ') + ', créer ' + x.ops.creer.length;
  const ens = (d, x) => { const o = V.reconcilier(copie(d), null, copie(x.recs), {}); return ' ; ensuite ' + (o.creer.length + o.maj.length + o.retirer.length); };

  /* a : scénario 1 (rejet au réseau EU) */
  essai('a descente avant aux EU, localisée, gardée ; refait avec la descente arrière aux EU : la ligne est celle d\'aujourd\'hui, comme sans suppression', () => {
    const d = refait(EU('arriere', 'avant')), x = passe(d, gardee(EU('avant'))), t = dossierDe(EU('arriere', 'avant'))[0]; return etat(x) + ens(d, x) + ' ; témoin ' + t.installation; },
    'a0 "gout_ar" notée "gout_ar", créer 0 ; ensuite 0 ; témoin gout_ar');
  /* b : scénario 2 (rejet dans la mare, à arbitrer, retenu dans Contrôles) */
  const RET = nc => ({st: 'retenue', nc, natChoix: true, natFixe: true});
  essai('b descente avant vers « Mare », « Réserve », gardée ; refait à l\'arrière, « Non-conformité » : la ligne et la nature, dans la même mise à jour', () => {
    const d0 = MARE('avant'); d0.decisions['ep-exu:A'] = RET(false); const recs = delier(dossierDe(d0)), d = refait(MARE('arriere')); d.decisions['ep-exu:A' + 'n' + nd] = RET(true);
    const x = passe(d, recs); return etat(x) + ', nc ' + x.recs[0].nc + ', ' + x.ops.maj.length + ' mise à jour' + ens(d, x); }, 'a0 "gout_ar" notée "gout_ar", créer 0, nc true, 1 mise à jour ; ensuite 0');
  /* c : témoins : le choix du technicien, le même côté, un lien d'avant m252, un croquis jamais supprimé */
  essai('c témoin : ligne choisie à la main avant la suppression, puis entre la suppression et le croquis refait : gardée', () =>
    [gardee(EU('avant'), r => { r.installation = 'evier'; }), (q => { q[0].installation = 'evier'; return q; })(gardee(EU('avant')))].map(recs => inst(passe(refait(EU('arriere')), recs))).join(' | '),
    Array(2).fill('a0 "evier", créer 0').join(' | '));
  essai('c témoin : choisie à la main après la reprise : gardée quand le dessin change', () => { const d = refait(EU('arriere')); let x = passe(d, gardee(EU('avant'))); x.recs[0].installation = 'evier'; d.el[0].p.cote = 'avant'; x = passe(d, x.recs); return inst(x); },
    'a0 "evier", créer 0');
  essai('c témoin : même côté redessiné : la ligne ne change pas', () => { const x = passe(refait(EU('avant')), gardee(EU('avant'))); return inst(x) + ', installation écrite ' + ('installation' in x.ops.maj[0].champs); }, 'a0 "gout_av", créer 0, installation écrite false');
  essai('c témoin : gardée avant m252 (lien sans la ligne notée) : reprise, sa ligne reste celle d\'avant', () => { const recs = gardee(EU('avant')); delete recs[0].croquis.ligne; const x = passe(refait(EU('arriere')), recs); return etat(x) + ', ' + x.recs[0].croquis.cle.split(':')[0]; },
    'a0 "gout_av" notée rien, créer 0, ep-eu');
  essai('c témoin : croquis jamais supprimé : la ligne suit la façade par « auto », comme avant', () => { const d = EU('avant'), recs = dossierDe(d); recs[0].localisation = 'Façade fictive'; const n = V.reconcilier(copie(d), null, copie(recs), {}).maj.length; d.el[0].p.cote = 'arriere'; return n + ' puis ' + etat(passe(d, recs)); },
    '0 puis a0 "gout_ar" notée auto "gout_ar", créer 0');
  /* d : après la reprise, la ligne suit encore le dessin ; seconde suppression, troisième croquis */
  essai('d reprise sans façade indiquée : sur aucune ligne ; la façade choisie ensuite la donne', () => { const d = refait(EU('')); let x = passe(d, gardee(EU('avant'))); const t = etat(x); d.el[0].p.cote = 'arriere'; x = passe(d, x.recs); return t + ' puis ' + etat(x) + ens(d, x); },
    'a0 "" notée "", créer 0 puis a0 "gout_ar" notée "gout_ar", créer 0 ; ensuite 0');
  essai('d seconde suppression, troisième croquis à l\'avant : la ligne revient à l\'avant', () => { const x = passe(refait(EU('arriere')), gardee(EU('avant'))); delier(x.recs); return lgn(x.recs[0]) + ' puis ' + etat(passe(refait(EU('avant')), x.recs)); },
    '"gout_ar" notée "gout_ar" puis a0 "gout_av" notée "gout_av", créer 0');
  /* e : reprise, puis « Écartée », façade changée, « Retenue » : la copie rend la ligne du dessin d'aujourd'hui, sauf si le technicien l'a choisie */
  const ecartee = main => { const d = refait(EU('avant')), c = 'ep-eu:A' + 'n' + nd; let x = passe(d, gardee(EU('avant'))); if (main) x.recs[0].installation = main; d.decisions[c] = {st: 'ecartee'}; x = passe(d, x.recs); const n = x.recs.length;
    d.el[0].p.cote = 'arriere'; d.decisions[c] = {st: 'retenue'}; x = passe(d, x.recs); return n + ' puis ' + x.recs.map(r => r.id + ' ' + r.installation + ' « ' + r.localisation + ' »').join(' + '); };
  essai('e reprise, écartée, façade changée, retenue de nouveau : la ligne d\'aujourd\'hui', () => ecartee(''), '0 puis a0 gout_ar « Façade fictive »');
  essai('e témoin : de même, ligne choisie à la main avant « Écartée » : gardée', () => ecartee('evier'), '0 puis a0 evier « Façade fictive »');
  /* f : gardée que rien ne reprend d'office (deux au même texte), placée à la main sur la descente arrière (placerRec, lu dans croquis.js) */
  essai('f placée à la main sur la descente arrière du croquis refait, dont elle retrouve la règle : la ligne de cette descente', () => {
    const DEUX = () => doc({o: [['A', 'descente', 0, 10, {cote: 'avant'}], ['B', 'descente', 4, 10, {cote: 'arriere'}], ['R', 'regard', 0, 4]], l: [['a', 'tr', 'EU', '', ['A', 'R']], ['b', 'tr', 'EU', '', ['B', 'R']], ['r', 'tr', 'EU', '', ['R', [0, -2]]]]});
    let recs = dossierDe(DEUX()); recs.forEach(r => { r.localisation = 'Façade fictive'; }); delier(recs); recs = recs.slice(0, 1); const av = lgn(recs[0]), d = refait(DEUX()), rien = () => {}, o = 'B' + 'n' + nd;
    d.decisions['ep-eu:A' + 'n' + nd] = {st: 'ecartee'}; let x = passe(d, recs); recs = x.recs; const suite = () => { x = passe(d, recs); recs = x.recs; };
    lireApp('placerRec', {S: {doc: d, liste: V.anomaliesDoc(d, V.analyser(d, 'edl'), recs)}, recDe: id => recs.find(r => r.id === id), el: id => el(d, id), recIntact: V.recIntact, apresDossier: suite, majDossier: q => { q.maj.forEach(m => Object.assign(recs.find(r => r.id === m.id), m.champs)); recs = recs.filter(r => q.retirer.indexOf(r.id) < 0); },
      barriere: rien, selectionner: rien, libererRaccord: rien, majAide: rien, numLib: rien, toast: rien}, true)('a0', o);
    return av + ' puis ' + recs.map(r => r.id + ' ' + lgn(r) + ' ' + r.croquis.cle.replace(/n\d+$/, '')).join(' + '); },
    '"gout_av" notée "gout_av" puis a0 "gout_ar" notée "gout_ar" ep-eu:B');
  /* g : équipement compté sur une ligne du formulaire, puis sur une ligne « Autres » : l'application y range l'anomalie (ops.autres) */
  essai('g autre appareil compté en salle de bain, gardé, refait sur sa propre ligne « Autres » : plus de ligne ici, celle du croquis est donnée à l\'application ; l\'inverse', () => {
    const x = passe(refait(BIDET('')), gardee(BIDET('sdb'))), y = passe(refait(BIDET('sdb')), gardee(BIDET(''))); return etat(x) + ', autres ' + J(Object.keys(x.ops.autres)) + ' | ' + etat(y) + ', autres ' + J(Object.keys(y.ops.autres)); },
    'a0 "" notée "", créer 0, autres ["a0"] | a0 "sdb" notée "sdb", créer 0, autres []');
  /* h : sauvegarde restaurée (lienValide) : la ligne notée est gardée, déliée ou reprise, si c'est un texte court ; jamais à côté d'« auto » */
  essai('h lienValide : texte de moins de 200 caractères gardé, sur un lien délié comme repris ; autre chose, ou à côté d\'« auto » : ôté', () => { const D = {codes: [], regle: 'ep-eu', texte: 'Texte fictif'}, R2 = {codes: [], cle: 'ep-eu:A', objId: 'A', texte: 'Texte fictif'};
    return ['gout_av', '', 'x'.repeat(199), 'x'.repeat(200), 3, null].map(l => [D, R2].map(q => { const o = lienValide(copie(Object.assign({}, q, {ligne: l}))); return typeof o.ligne === 'string' ? String(o.ligne.length) : '-'; }).join('/')).join(' ')
      + ' ; auto ' + J(Object.keys(lienValide({cle: 'ep-eu:A', codes: [], ligne: 'gout_av', auto: {obs: 'x', preco: '', reseau: 'EP', nc: true, installation: 'gout_ar'}})).indexOf('ligne') >= 0); }, '7/7 0/0 199/199 -/- -/- -/- ; auto false');
  essai('h croquis supprimé, sauvegarde restaurée, puis refait à l\'arrière : la ligne d\'aujourd\'hui', () => { const recs = gardee(EU('avant')); recs.forEach(r => { r.croquis = lienValide(copie(r.croquis)); }); return etat(passe(refait(EU('arriere')), recs)); }, 'a0 "gout_ar" notée "gout_ar", créer 0');
}

(async () => { await s1(); await s2(); await s3(); await s4(); await s5(); await s6(); })().then(() => R.fin(), e => { R.ok(false, 'exception : ' + (e && e.stack || e)); R.fin(); });
