// Tuyau coupé dans l'éditeur du croquis (souhait 6 de la v1.7.0, .claude/conception-coupe.md), dans Chromium. Données fictives : étude
// et dossier de C.etudeEtDossier (« 12 rue Fictive », « 99000 Ville-Exemple »), fond fictif de VCroquis.demoDxf(), dessin injecté.
// m188 (S35) : sens de l'eau sur une partie d'un tuyau coupé, lu par la pose d'un ouvrage. Dessin : tuyau P tracé de la boîte EU vers
// le WC, sans sens indiqué (l'eau va du WC vers la boîte : le sens vient de la source, pas du tracé), raccord posé d'office au milieu,
// où arrive le tuyau d'un second WC ; P coupé par VCroquis.couper entre le raccord et le WC, sur la page du croquis.
// s0 : P entier : une gargouille posée au doigt sur P, à côté du raccord, prend sa place et regarde vers la sortie de l'eau (vers la
//      boîte), pas vers le raccord ; un clapet posé de même suit le sens de l'eau, pas le tracé (mise en place des cas suivants) ;
// s1 : coupé côté 1 (partie neuve « À supprimer » du côté de la boîte, qui tient le raccord) : la gargouille posée sur la partie neuve
//      prend la place du raccord dans cette partie et a l'angle de s0, à 1° près ;
// s2 : de même, la partie neuve dessinée à l'envers (sommets dans l'autre ordre : retournée dans la chaîne, rev) ;
// s3 : un clapet posé sur la partie neuve (côté 1) a l'angle de s0 ;
// t1 : témoin, « Couper seulement » (côté 0) : la gargouille posée sur la partie gardée, tête de la chaîne, a l'angle de s0 (déjà
//      juste avant m188).
// M5 (relecture de m188) : tuyau Q aux pièces de sens différents (l'eau va de chaque WC vers le raccord d'où part le tuyau de la
//      boîte) ; la partie qui tient le raccord est loin du début de la chaîne (j0 > 0) et tient les deux pièces ; un clapet posé au milieu
//      de chacun de ses segments suit le sens de l'eau de sa pièce. Côté 0 (Q coupé entre le premier WC et le raccord) : partie neuve, à
//      l'endroit puis retournée ; côté 1 : partie gardée (même coupe), puis partie neuve retournée (Q coupé entre le raccord et le second
//      WC, la partie gardée retournée : la tête d'une chaîne n'y est jamais retournée, le tracé virtuel suit son sens).
// M6 (relecture de m188) : sur l'avant-projet, statuts échangés (partie gardée « À supprimer », partie neuve présente, son étiquette
//      masquée) : la partie neuve montre l'étiquette de la référence (texte personnalisé), à sa place ; un glissé de cette étiquette la
//      déplace d'autant que le doigt, sans saut au premier mouvement.
// m189 (S25, D18, C22) : P coupé par VCroquis.couper (« Couper seulement ») entre le raccord et le WC ; un regard posé au doigt au droit
//      du point de coupe (outil, toucher : chemin du raccord repris de poserObjet) prend la place du raccord posé d'office et en reprend la
//      paire, sans la marque ins (relecture de m189, C2 : comme un regard coupé sur place, S21) ; l'analyse (signature d'aleatoire.js,
//      pièces par id), l'ancre de l'étiquette de la chaîne (VCroquis.ancreDe de sa tête, analyse et éditeur) et, au plan PDF de l'état des
//      lieux (releveurPdf), l'ancre et le centre de la bulle d'une anomalie manuelle fictive de P sont ceux du témoin, P entier où le même
//      geste pose le même regard au même point. Puis VCroquis.rejoindre au regard : il reste, traversé par P, sans marque ; analyse, dessin,
//      ancre et bulle du témoin. Sur 4d369a3 (avant m189), le regard perd la paire, l'analyse diffère de celle du témoin (la partie neuve
//      n'est plus contractée) et VCroquis.rejoindre est absent (6 échecs, sans exception). Sur la version d'avant la relecture (le regard
//      reprenait aussi ins), la marque et l'ancre échouent (2 échecs : le regard ne comptait pas pour l'ancre, l'étiquette et la bulle se
//      plaçaient comme sans lui).
// m190 (S26, S36 à S45, S57 ; réponses du 8 déc. 15 a, 16 c, 17 a) : « Couper » dans la fiche (drain compris), mode Couper au doigt et à
//      la souris (toucher, refus, noms des bouts, trois choix, outil Projet depuis le point de coupe), « Couper ici » (fiche du sommet,
//      menu), bout de coupe (glissé, refus, « Rejoindre »), « Rejoindre » (quatre voies, anomalie du dossier, statuts), corbeille sans
//      question, propagation de la fiche, fermetures du mode ; une annulation rend le dossier d'avant. Sur 30d34e3 (avant m190), échecs
//      partout où un geste neuf est attendu (pas de « Couper ») ; la corbeille, l'ouverture (17 a) et les refus d'un collecteur y passent.
//      Reprise : corbeille du point de coupe ou de la partie gardée, la partie neuve seule reprend l'étiquette du tuyau (S29) ; paire
//      pendante : ni « Rejoindre » sur un regard, ni refus sur un raccord qui réunit deux tronçons (S10, 17 a) ; la première version y
//      échoue (5 contrôles).
// Défaut reproduit sur la version d'avant (--app=<copie de d14f1f6>) : s1, s2, s3 et les clapets de M5 échouent (sens de l'eau non lu
// sur le tracé virtuel : la gargouille regarde vers le raccord, le clapet suit le tracé) et M6 s'y arrête (la partie neuve n'y porte pas
// l'étiquette de la référence) ; s0 et t1 y passent. Sur la version d'avant les corrections de la relecture, M6 seul échoue (le glissé
// partait de la place d'office de l'étiquette : elle sautait). M5 échoue aussi sur trois erreurs de sensEau essayées à part (début de
// la partie dans le tracé virtuel oublié ; signe d'une partie retournée oublié ; indices d'une partie retournée lus à l'endroit), dont
// la dernière passait s2.
'use strict';
const C = require('./commun.js');
const R = C.rapport('coupe');
const pts = d => d.el.filter(e => e.k === 'pt');

/* Dossier neuf et croquis ouvert sur le fond fictif. */
async function croquisNeuf(){
  const A = await C.ouvrir(); await C.etudeEtDossier(A.p); await C.ouvrirCroquis(A.p); return A;
}
/* Tuyau P le long de la direction u (30° : ni horizontal ni vertical), centré sur (cx, cy) : boîte B0 à −6 m, raccord J à −3 m, WC W à
   +4 m ; second WC W2 à 3 m de J, sur le côté. Point de coupe à +1 m (entre J et W). */
const TH = Math.PI / 6, U = {x: Math.cos(TH), y: Math.sin(TH)}, NV = {x: -U.y, y: U.x};
function dessin(cx, cy){
  const o = (s, t) => [cx + s * U.x + t * NV.x, cy + s * U.y + t * NV.y];
  const els = [C.P('B0', 'boite', ...o(-6, 0), {res: 'EU'}), C.J('J', ...o(-3, 0)), C.P('W', 'wc', ...o(4, 0)), C.P('W2', 'wc', ...o(-3, 3))], I = C.index(els);
  els.push(C.L('P', 'tr', ['B0', 'J', 'W'], I), C.L('T', 'tr', ['W2', 'J'], I));
  return {els, I, X: o(1, 0), o};
}
/* angle de l'eau de J vers B0, en degrés (repère du croquis) ; angle d'un objet ramené à [0, 360) ; écart de deux angles */
const SORTIE = (TH * 180 / Math.PI + 180) % 360;
const ang = e => e ? (((e.p.a || 0) % 360) + 360) % 360 : null;
const ecart = (a, b) => a == null || b == null ? Infinity : Math.min(Math.abs(a - b), 360 - Math.abs(a - b));

/* Une scène : dessin injecté, P coupé (cote : 0, 1 ou null pour P entier ; envers : partie neuve retournée), puis l'ouvrage t posé au
   doigt à côté du raccord J, sur le tronçon J–B0. Rend l'état d'avant la pose et le dossier d'après. */
async function scene(p, t, cote, envers){
  const v0 = await C.vue(p), D = dessin(v0.cx, v0.cy);
  await C.injecter(p, {el: D.els});
  const av = await p.evaluate(([X, cote, envers]) => {
    const ed = window.__vcEd, S = ed.etat, VC = window.VCroquis;
    let r = null;
    if (cote != null){
      r = VC.couper(S.doc, 'P', {seg: {x: X[0], y: X[1]}, cote});
      if (!r.ok) return {refus: r.code};
      if (envers) r.neuve.v.reverse();
      ed.synchroniser();
    }
    /* tracé qui tient J du côté de la boîte, et sens de la source sur sa pièce J–B0 (analyse de l'éditeur) */
    const an = S.an, l = r ? (cote === 1 ? r.neuve : r.garde) : S.doc.el.find(e => e.id === 'P'), pc = an.pieces.find(q => q.l.id === 'P' && q.i0 <= 0 && q.i1 >= 1);
    return {l: l.id, v: l.v.map(v => v.a), st: l.p.st, part: an.partDe && an.partDe[l.id] ? an.partDe[l.id] : null, src: pc && an.sensSource ? an.sensSource[pc.id] || 0 : null,
      coupe: r ? {N: r.neuve.id, G: r.garde.id, X: r.raccord.id} : null};
  }, [D.X, cote, !!envers]);
  if (av.refus) throw new Error('coupe refusée : ' + av.refus);
  await C.regler(p, v0.cx, v0.cy, 50);
  const q = await C.aCote(p, D.I.J, D.I.B0, D.I.W2, 3, 12);
  await C.outil(p, {k: 'pt', t, pal: 'equ'}); await C.toucherCv(p, q, 600);
  const d = await C.docCroquis(p), o = pts(d).find(e => e.t === t), l = d.el.find(e => e.id === av.l);
  await C.outil(p, {k: 'main'});
  return {av, o, l, d, a: ang(o), aPlace: !!o && !pts(d).some(e => e.id === 'J') && !!l && l.v.some(v => v.a === o.id)};
}

/* M5 : tuyau Q tracé du WC W1 (à −8 m) au WC W3 (à +4 m) par le raccord J3 (à −2 m), d'où part le tuyau R vers la boîte B3 (à 3 m de
   J3, sur le côté) : l'eau va de W1 vers J3 (sens du tracé de Q) et de W3 vers J3 (sens contraire). Configurations : abscisse du point
   de coupe (en mètres), partie retournée ('garde' ou 'neuve'), partie qui tient J3 (attendue), abscisses des milieux de ses segments du
   côté de W1 puis du côté de W3. */
const CONF2 = [
  {nom: 'côté 0', cote: 0, x: -6, renv: null, porte: 'neuve', rev: false, m: [-4, 1]},
  {nom: 'côté 0, partie neuve retournée', cote: 0, x: -6, renv: 'neuve', porte: 'neuve', rev: true, m: [-4, 1]},
  {nom: 'côté 1', cote: 1, x: -6, renv: null, porte: 'garde', rev: false, m: [-4, 1]},
  {nom: 'côté 1, partie neuve retournée', cote: 1, x: 2, renv: 'garde', porte: 'neuve', rev: true, m: [-5, 0]}
];
function dessin2(cx, cy, cf){
  const o = (s, t) => [cx + s * U.x + t * NV.x, cy + s * U.y + t * NV.y];
  const els = [C.P('W1', 'wc', ...o(-8, 0)), C.J('J3', ...o(-2, 0)), C.P('W3', 'wc', ...o(4, 0)), C.P('B3', 'boite', ...o(-2, -3), {res: 'EU'})], I = C.index(els);
  els.push(C.L('Q', 'tr', ['W1', 'J3', 'W3'], I), C.L('R', 'tr', ['J3', 'B3'], I));
  return {els, X: o(cf.x, 0), m: cf.m.map(x => o(x, 0))};
}
/* angle de l'eau sur ces deux segments : vers J3, du côté de W1 (sens du tracé de Q) puis du côté de W3 (sens contraire) */
const EAU2 = [Math.round(TH * 180 / Math.PI), Math.round(SORTIE)];
/* Une scène de M5 : Q coupé selon la configuration cf, puis un clapet posé au doigt au milieu du segment k (0 : du côté de W1 ; 1 : du
   côté de W3) de la partie qui tient J3. Rend la place de cette partie dans la chaîne (analyse de l'éditeur) et l'angle du clapet. */
async function scene2(p, cf, k){
  const v0 = await C.vue(p), D = dessin2(v0.cx, v0.cy, cf);
  await C.injecter(p, {el: D.els});
  const av = await p.evaluate(([X, cote, renv]) => {
    const ed = window.__vcEd, S = ed.etat, r = window.VCroquis.couper(S.doc, 'Q', {seg: {x: X[0], y: X[1]}, cote});
    if (!r.ok) return {refus: r.code};
    if (renv) r[renv].v.reverse();
    ed.synchroniser();
    const l = [r.garde, r.neuve].find(t => t.v.some(v => v.a === 'J3'));
    return {l: l.id, porte: l === r.garde ? 'garde' : 'neuve', part: S.an.partDe && S.an.partDe[l.id] || null};
  }, [D.X, cf.cote, cf.renv]);
  if (av.refus) throw new Error('coupe refusée : ' + av.refus);
  await C.regler(p, v0.cx, v0.cy, 50);
  const m = D.m[k], q = await C.ecranCv(p, m[0], m[1]);
  await C.outil(p, {k: 'pt', t: 'clapet', pal: 'equ'}); await C.toucherCv(p, q, 600);
  const d = await C.docCroquis(p), o = pts(d).find(e => e.t === 'clapet'), l = d.el.find(e => e.id === av.l);
  await C.outil(p, {k: 'main'});
  return {av, a: ang(o), sur: !!o && !!l && l.v.some(v => v.a === o.id)};
}
/* M6 : avant-projet, P coupé au côté 1, puis statuts échangés (partie gardée P « À supprimer », absente du plan ; partie neuve présente,
   son étiquette masquée) ; étiquette de P personnalisée, posée à (−1 m ; 2 m) de son ancre, loin des poignées de la partie neuve
   (sommets, milieux), qui passent avant elle ; échelle du plan : 1/100. La partie neuve choisie, son étiquette (celle de P, à sa
   place) est glissée au doigt de 40 px et 30 px. Rend les boîtes de l'étiquette avant et après, la vue et l'étiquette de la partie. */
async function sceneGlisse(p){
  const v0 = await C.vue(p), D = dessin(v0.cx, v0.cy);
  await C.injecter(p, {el: D.els, mode: 'avp', echelle: 100});
  const av = await p.evaluate(X => {
    const ed = window.__vcEd, S = ed.etat, r = window.VCroquis.couper(S.doc, 'P', {seg: {x: X[0], y: X[1]}, cote: 1});
    if (!r.ok) return {refus: r.code};
    r.garde.p.st = 'supprimer'; r.neuve.p.st = 'existant'; r.garde.lab = {dx: -1, dy: 2}; r.garde.p.etiq = 'Tuyau fictif';
    ed.synchroniser(); S.sel = {id: r.neuve.id, sommet: null};
    return {N: r.neuve.id, lab: r.neuve.lab, mode: S.mode};
  }, D.X);
  if (av.refus) throw new Error('coupe refusée : ' + av.refus);
  await C.regler(p, v0.cx, v0.cy, 50);
  const boite = () => p.evaluate(id => { const z = window.__vcEd.etat.zones.find(z => z.type === 'etiq' && z.id === id); return z ? z.b.slice() : null; }, av.N);
  const b0 = await boite(), w0 = await C.vue(p);
  if (!b0) throw new Error('mise en place : la partie neuve ne montre pas d\'étiquette (' + JSON.stringify(av) + ')');
  const q0 = {x: Math.round((b0[0] + b0[2]) / 2), y: Math.round((b0[1] + b0[3]) / 2)};
  await C.glisserDoigtCv(p, q0, {x: q0.x + 40, y: q0.y + 30});
  const b1 = await boite(), w1 = await C.vue(p), d = await C.docCroquis(p), N = d.el.find(e => e.id === av.N);
  return {av, b0, b1, vueFixe: w0.cx === w1.cx && w0.cy === w1.cy && w0.s === w1.s, lab: N ? N.lab : null};
}

/* m189 (S25) : état du croquis ouvert, le regard (seul objet de ce type) nommé « R » : signature de l'analyse de l'état des lieux (celle
   d'aleatoire.js, chaque pièce par son id et ses deux nœuds), marques du regard, tracés (sommets par leur objet), raccords, et dossier
   écrit de façon stable (coordonnées à 1e-6 près) */
const etatRegard = p => p.evaluate(() => {
  const VC = window.VCroquis, cp = x => JSON.parse(JSON.stringify(x)), d = cp(window.__vcEd.etat.doc), r = d.el.find(e => e.k === 'pt' && e.t === 'regard');
  const an = VC.analyser(cp(d), 'edl'), L = VC.anomaliesDoc(cp(d), an), c = VC.conclusion(L, an), T = VC.TYPES;
  const s = Object.keys(an.resObj).sort().map(id => { const x = an.resObj[id];
    return id + '=' + x.etat + ':' + (x.nets || []).join(',') + (x.presume ? '(p)' : '') + (x.fosse ? ' F=' + x.fosse : '') + (x.boite ? ' B=' + x.boite : '')
      + (x.conflit ? ' c=' + x.conflit.join(',') : '') + (x.ambigu ? ' a=' + x.ambigu.join(',') + (x.ambiguArrivee ? '+' : '') : '') + (x.sortiesLibres ? ' sl=' + x.sortiesLibres.length : ''); }).join(' ');
  const anos = L.map(a => a.cle + '@' + a.objId + ':' + a.st).sort().join(',');
  const ctrl = an.controles.map(x => x.niveau + ':' + x.txt).sort().join(' ; ');
  const etq = Object.keys(an.objs).sort().filter(id => (T[an.objs[id].t] || {}).role === 'source').map(id => id + '=' + JSON.stringify(VC.texteEtiquette(an.objs[id], an))).join(' ; ');
  const fl = an.pieces.map(q => q.id + '[' + q.a + '>' + q.b + ']' + (an.sensPiece[q.id] > 0 ? '>' : an.sensPiece[q.id] < 0 ? '<' : '=')).sort().join(' ; ');
  const nom = t => r ? String(t).split(r.id).join('R') : String(t);
  const stable = v => v === null || typeof v !== 'object' ? (typeof v === 'number' ? JSON.stringify(Math.round(v * 1e6) / 1e6) : JSON.stringify(v))
    : Array.isArray(v) ? '[' + v.map(stable).join(',') + ']' : '{' + Object.keys(v).sort().filter(k => v[k] !== undefined).map(k => JSON.stringify(k) + ':' + stable(v[k])).join(',') + '}';
  /* relecture de m189 (C2) : ancre de l'étiquette de la chaîne (VCroquis.ancreDe de sa tête, avec cette analyse puis celle de l'éditeur)
     et, au plan PDF de l'état des lieux (ordres relevés par releveurPdf), ancre et centre de la bulle d'une anomalie manuelle fictive de
     P, ajoutée à une copie du dossier */
  const ix = VC.indexDoc(d), tete = Object.keys(an.chaines || {})[0] || 'P', anEd = window.__vcEd.etat.an;
  const a1 = ix[tete] ? VC.ancreDe(ix[tete], ix, an) : null, a2 = ix[tete] && anEd ? VC.ancreDe(ix[tete], ix, anEd) : null;
  const dp = cp(d); dp.anomManu = [{id: 'mf', objId: 'P', reseau: 'EU', obs: 'Anomalie fictive', preco: '', nc: true, st: 'retenue'}];
  const rel = VC.releveurPdf(); VC.pdfPlan(dp, null, {mode: 'edl', cible: rel, marque: rel.marque});
  const bu = rel.marques.find(m => m.k === 'bulle' && m.id === 'P'), r6 = v => Math.round(v * 1e6) / 1e6, pt = q => q ? [r6(q.x), r6(q.y)] : null;
  const ancres = {tete, ancre: pt(a1), editeur: pt(a2), bulle: bu ? {A: pt(bu.A), c: [r6(bu.cx), r6(bu.cy)]} : null};
  return {sig: nom(s + ' | ' + anos + ' | ' + c + ' | ' + ctrl + ' | ' + etq + ' | ' + fl), ancres,
    regard: r ? {id: r.id, x: r.x, y: r.y, coupe: r.coupe === undefined ? null : r.coupe, ins: r.ins === undefined ? null : r.ins} : null,
    traces: d.el.filter(e => e.k === 'ln' && e.t === 'tr').map(l => l.id + ':' + l.v.map(v => v.a ? nom(v.a) : '·').join(' ') + (l.coupeDe ? ' (de ' + l.coupeDe + ')' : '')),
    raccords: d.el.filter(e => e.k === 'pt' && e.t === 'jonction').map(e => e.id), dossier: nom(stable(d.el))};
});
/* m189 (S25) : P tracé comme dans dessin, coupé (coupe : vrai) ou non au point w (repère du croquis ; null : au point X du dessin, avant
   que la pose du témoin ne le donne), « Couper seulement » ; puis un regard posé au doigt à 11 px du point de coupe, au droit de celui-ci,
   sur le côté opposé à W2 (hors du symbole du raccord, que le toucher choisirait à 8 px ; sur le tuyau, accroché à 13 px). Rend l'état après la pose, le point de coupe (coupe), le point d'arrivée du regard (w) et l'issue de VCroquis.rejoindre au regard
   (rejoindre : vrai ; absent sur une version qui n'a pas la fonction), suivie de l'état d'après. vue : celle du témoin (même dessin). */
async function sceneRegard(p, coupe, w, rejoindre, vue){
  const v0 = vue || await C.vue(p), D = dessin(v0.cx, v0.cy), Xw = w || {x: D.X[0], y: D.X[1]};
  await C.injecter(p, {el: D.els});
  let cp = null;
  if (coupe){
    cp = await p.evaluate(X => {
      const ed = window.__vcEd, S = ed.etat, r = window.VCroquis.couper(S.doc, 'P', {seg: X, cote: 0});
      if (!r.ok) return {refus: r.code};
      ed.synchroniser();
      return {G: r.garde.id, N: r.neuve.id, X: r.raccord.id, x: r.raccord.x, y: r.raccord.y, ins: r.raccord.ins || null};
    }, Xw);
    if (cp.refus) throw new Error('coupe refusée : ' + cp.refus);
  }
  await C.regler(p, v0.cx, v0.cy, 50);
  const q = await C.aCote(p, Xw, D.I.W, D.I.W2, 0, 11);
  await C.outil(p, {k: 'pt', t: 'regard', pal: 'reg'}); await C.toucherCv(p, q, 600);
  await C.outil(p, {k: 'main'});
  const e0 = await etatRegard(p);
  let rj = null, e1 = null;
  if (rejoindre && e0.regard){
    rj = await p.evaluate(id => {
      const ed = window.__vcEd, S = ed.etat, VC = window.VCroquis;
      if (typeof VC.rejoindre !== 'function') return {absent: true};
      const r = VC.rejoindre(S.doc, id);
      ed.synchroniser();
      return r.ok ? {ok: true, trace: r.trace.id, retire: r.retire, raccord: r.raccord ? r.raccord.id : null, somme: r.somme} : {ok: false, code: r.code};
    }, e0.regard.id);
    if (!rj.absent) e1 = await etatRegard(p);
  }
  return {v0, cp, e0, w: e0.regard ? {x: e0.regard.x, y: e0.regard.y} : null, rj, e1};
}

/* ---------- m190 : interface et gestes (S26, S36 à S41, S43 à S46, S57 ; réponses du 8 déc. 15 a, 16 c, 17 a) ---------- */
/* libellés et messages attendus (S20, S38, S39, S41 à S45) */
const M190 = {
  toucher: 'Touchez le tuyau à l\'endroit de la coupe', hors: 'Touchez le tuyau lui-même.', bout: 'On ne coupe pas un tuyau à son extrémité.',
  statut: 'Ce tuyau est « Projet » ou « À supprimer » en entier : il ne se coupe pas.', ouvrage: 'Ce point est tenu par un ouvrage projet ou à supprimer : coupez ailleurs.',
  double: 'Ce tuyau passe deux fois par ce point : coupez ailleurs.', coupe: 'Tuyau coupé', coupeL: 'Tuyau coupé : longueurs à vérifier',
  tracer: 'Tracez le tuyau projeté jusqu\'au regard', rejoint: 'Tuyau rejoint', pc: 'Point de coupe : « Rejoindre » réunit les deux parties.',
  dossier: 'Une anomalie du dossier est placée sur l\'autre partie : retirez-la du plan, puis « Rejoindre ».',
  statuts: 'Les deux parties n\'ont pas le même statut : le tuyau rejoint prend celui de la partie gardée.',
  projet: 'Une partie de tuyau coupé ne passe pas en « Projet » : tracez le tuyau projeté depuis le point de coupe.'
};
/* état de l'éditeur : étape du mode Couper, barre d'aide (texte, boutons), message affiché, outil, brouillon (objet de chaque point), choix
   (« id#sommet »), pas d'annulation, panneau, dialogue */
const etatEd = p => p.evaluate(() => {
  const S = window.__vcEd.etat, n = s => s.replace(/\s+/g, ' ').trim(), a = document.querySelector('.vc .vc-aide'), vu = !!a && !a.hidden, sp = vu && a.querySelector('span');
  const t = document.querySelector('.vc .vc-toast'), m = document.querySelector('.vc .vc-modal');
  return {couper: S.couper ? S.couper.etape : null, aide: sp ? n(sp.textContent) : '', boutons: vu ? [...a.querySelectorAll('button')].map(b => n(b.textContent)) : [],
    toast: t && t.classList.contains('on') ? n(t.textContent) : '', outil: S.outil.k + (S.outil.id ? ':' + S.outil.id : ''),
    br: S.brouillon ? S.brouillon.pts.map(q => q.snap && q.snap.type === 'obj' ? q.snap.id : null) : null,
    sel: S.sel ? S.sel.id + (S.sel.sommet != null ? '#' + S.sel.sommet : '') : null, undo: S.undo.length, panneau: S.panneau || null, modal: m ? n(m.textContent) : null};
});
const viderToast = p => p.evaluate(() => { const t = document.querySelector('.vc .vc-toast'); if (t){ t.classList.remove('on'); t.textContent = ''; } });
const jsonDoc = async p => { const d = await C.docCroquis(p); return JSON.stringify({el: d.el, anomManu: d.anomManu}); };
/* clic d'un bouton de l'éditeur (sélecteur sous .vc), puis une pause ; faux s'il est absent, caché ou grisé */
async function bouton(p, s, ms){
  const ok = await p.evaluate(s => { const b = document.querySelector('.vc ' + s); if (!b || b.disabled || !b.getClientRects().length) return false; b.click(); return true; }, s);
  await C.pause(p, ms == null ? 150 : ms); return ok;
}
/* élément id choisi, fiche ouverte ; k : son sommet k choisi */
async function choisir(p, id, k){
  await p.evaluate(([id, k]) => { const ed = window.__vcEd; ed.selectionner(id); if (k != null){ ed.etat.sel.sommet = k; ed.ouvrirPanneau('fiche'); ed.redessiner(); } }, [id, k == null ? null : k]);
  await C.pause(p, 120);
}
/* fiche ouverte : boutons de la rangée d'actions, puces du point choisi, texte */
const fiche = p => p.evaluate(() => {
  const pan = document.querySelector('.vc .vc-panneau'), c = pan && document.querySelector('.vc .vc-pcorps'), n = s => s.replace(/\s+/g, ' ').trim();
  if (!c || pan.hidden) return {fact: '', sommet: '', texte: ''};
  return {fact: [...c.querySelectorAll('.vc-fact button')].map(b => n(b.textContent)).join(', '), sommet: [...c.querySelectorAll('.vc-sommet button')].map(b => n(b.textContent)).join(', '), texte: n(c.textContent)};
});
/* menu de poignée ouvert : ses boutons (texte, grisé, title), sinon null */
const menuLu = p => p.evaluate(() => { const m = document.querySelector('.vc .vc-menu'); return !m || m.hidden ? null : [...m.querySelectorAll('button')].map(b => ({txt: b.textContent.trim(), dis: b.disabled, title: b.title || ''})); });
const libs = m => m ? m.map(x => x.txt).join(', ') : 'aucun menu';
/* nom d'un objet du croquis (libDe), pour les boutons de la barre */
const nomDe = (p, id) => p.evaluate(id => window.VCroquis.libDe(window.__vcEd.doc().el.find(e => e.id === id)), id);
/* mise en place : dessin injecté, vue centrée à 50 px/m, outil Choisir */
async function poser(p, els, v0){ await C.injecter(p, {el: els}); await C.regler(p, v0.cx, v0.cy, 50); await C.outil(p, {k: 'main'}); }
/* mise en place : tuyau id coupé par VCroquis.couper (o : {seg} ou {som}, et cote), partie neuve retournée si envers ; historique vidé.
   Rend la partie gardée G, la partie neuve N et le point de coupe X (id et position) */
async function couperVC(p, id, o, envers){
  const r = await p.evaluate(([id, o, envers]) => {
    const ed = window.__vcEd, S = ed.etat, r = window.VCroquis.couper(S.doc, id, o);
    if (!r.ok) return {refus: r.code};
    if (envers) r.neuve.v.reverse();
    ed.synchroniser(); S.undo = []; S.redo = [];
    return {G: r.garde.id, N: r.neuve.id, X: r.raccord.id, x: r.raccord.x, y: r.raccord.y};
  }, [id, o, !!envers]);
  if (r.refus) throw new Error('mise en place : coupe refusée (' + r.refus + ')');
  return r;
}
const ids = l => l ? l.v.map(v => v.a || '·').join(',') : 'absent';
const elDe = (d, id) => d.el.find(e => e.id === id);

/* S36 à S39, S41, S26 : fiche de P entier, « Couper » ; toucher à 60 px du tuyau, puis sur son extrémité W (à 7 px) : message, l'étape
   reste ; toucher sur le segment J–W : étape « choix », boutons muets 0,5 s ; un second toucher déplace le repère au point X ; « Couper
   seulement » : P coupé en X, partie gardée choisie, un pas d'annulation ; Ctrl+Z rend le dossier d'avant */
async function sceneCouper(p){
  const n = 'S36 à S39', v0 = await C.vue(p), D = dessin(v0.cx, v0.cy), Xp = {x: D.X[0], y: D.X[1]};
  await poser(p, D.els, v0); await choisir(p, 'P');
  const f0 = await fiche(p), j0 = await jsonDoc(p);
  R.ok(f0.fact === 'Couper, Supprimer' && !/longueurs à vérifier/.test(f0.texte), n + ' : fiche d\'un tuyau entier : « Couper » avant « Supprimer », sans « Rejoindre »'
    + ' ni « longueurs à vérifier » (' + f0.fact + ')');
  const ok = await bouton(p, '.vc-pcorps .vc-fact [data-a="couper"]'), e1 = await etatEd(p);
  R.ok(ok && e1.couper === 'toucher' && e1.aide === M190.toucher && e1.boutons.join(', ') === 'Annuler' && !e1.panneau && e1.outil === 'main',
    n + ' : « Couper » ouvre l\'étape « toucher », fiche fermée, barre « ' + M190.toucher + ' » et « Annuler » (' + JSON.stringify(e1) + ')');
  await viderToast(p); await C.toucherCv(p, await C.aCote(p, Xp, D.I.W, D.I.W2, 0, 60), 500);
  const e2 = await etatEd(p), j2 = await jsonDoc(p);
  R.ok(e2.couper === 'toucher' && e2.toast === M190.hors && e2.undo === 0 && j2 === j0, n + ' : toucher à 60 px du tuyau : « ' + M190.hors
    + ' », étape gardée, rien d\'écrit (' + e2.couper + ', « ' + e2.toast + ' », ' + e2.undo + ' pas)');
  await viderToast(p); await C.toucherCv(p, await C.aCote(p, D.I.W, D.I.J, D.I.W2, 6, 4), 500);
  const e3 = await etatEd(p), j3 = await jsonDoc(p);
  R.ok(e3.couper === 'toucher' && e3.toast === M190.bout && e3.undo === 0 && j3 === j0, n + ' : toucher l\'extrémité W du tuyau : « ' + M190.bout
    + ' », étape gardée, rien d\'écrit (S26 ; ' + e3.couper + ', « ' + e3.toast + ' », ' + e3.undo + ' pas)');
  /* premier toucher sur le segment J–W ; « Couper seulement » touché aussitôt (garde de 0,5 s : t0 remis à l'instant du clic) */
  const A2 = D.o(2.5, 0); await C.toucherCv(p, await C.aCote(p, {x: A2[0], y: A2[1]}, D.I.W, D.I.W2, 0, 3), 60);
  const g = await p.evaluate(() => { const S = window.__vcEd.etat, b = document.querySelector('.vc .vc-aide [data-a="couperSeul"]'); if (!S.couper || !b) return null; S.couper.t0 = Date.now(); b.click(); return S.couper ? S.couper.etape : 'fermé'; });
  const e4 = await etatEd(p), j4 = await jsonDoc(p);
  R.ok(g === 'choix' && e4.couper === 'choix' && e4.undo === 0 && j4 === j0, n + ' : « Couper seulement » touché aussitôt après le toucher : sans effet (garde de 0,5 s ; '
    + g + ', ' + e4.undo + ' pas)');
  await C.toucherCv(p, await C.aCote(p, Xp, D.I.W, D.I.W2, 0, 3), 650);
  const e5 = await etatEd(p), pt = await p.evaluate(() => { const c = window.__vcEd.etat.couper; return c && c.pt ? {x: c.pt.x, y: c.pt.y} : null; });
  const noms = [await nomDe(p, 'B0'), await nomDe(p, 'W')], att = ['À supprimer côté ' + noms[0], 'À supprimer côté ' + noms[1], 'Couper seulement', 'Annuler'];
  R.ok(e5.couper === 'choix' && !!pt && Math.hypot(pt.x - Xp.x, pt.y - Xp.y) < .05, n + ' : un second toucher sur le tuyau déplace le repère au point touché ('
    + (pt ? Math.hypot(pt.x - Xp.x, pt.y - Xp.y).toFixed(3) + ' m du point X' : 'aucun repère') + ')');
  R.ok(e5.boutons.join(' | ') === att.join(' | '), n + ' : étape « choix » : ' + att.map(s => '« ' + s + ' »').join(', ') + ' (' + e5.boutons.join(' | ') + ')');
  await viderToast(p); await bouton(p, '.vc-aide [data-a="couperSeul"]', 250);
  const e6 = await etatEd(p), d = await C.docCroquis(p), N = d.el.find(e => e.coupeDe === 'P'), P = elDe(d, 'P'), X = N && elDe(d, N.v[0].a);
  R.ok(!!N && ids(P) === 'B0,J,' + X.id && ids(N) === X.id + ',W' && X.t === 'jonction' && X.auto === true && JSON.stringify(X.coupe) === JSON.stringify(['P', N.id]) && X.ins === 'P'
    && Math.hypot(X.x - Xp.x, X.y - Xp.y) < .05 && N.p.st === 'existant', n + ' : « Couper seulement » : P coupé au point touché, partie neuve existante (P '
    + ids(P) + ' ; neuve ' + ids(N) + (X ? ' ; point ' + JSON.stringify({coupe: X.coupe, ins: X.ins}) : '') + ')');
  R.ok(!e6.couper && e6.toast === M190.coupe && e6.sel === 'P' && e6.panneau === 'fiche' && e6.undo === 1, 'S41, S26 : message « ' + M190.coupe
    + ' », partie gardée choisie, un pas d\'annulation (' + JSON.stringify(e6) + ')');
  const f1 = await fiche(p);
  R.ok(f1.fact === 'Couper, Rejoindre, Supprimer' && /longueurs à vérifier/.test(f1.texte), 'S45 : fiche d\'une partie : « Couper », « Rejoindre », « Supprimer »,'
    + ' indication « longueurs à vérifier » (' + f1.fact + ')');
  await p.evaluate(() => document.querySelector('.vc').focus()); await p.keyboard.press('Control+z'); await C.pause(p, 200);
  const j7 = await jsonDoc(p);
  R.ok(j7 === j0, 'S26 : une seule annulation (Ctrl+Z) rend le dossier d\'avant la coupe');
}
/* S38 (sommet à 18 px), S41 : P (longueur mesurée 10 m) touché à 10 px du raccord J : coupé au sommet J ; « À supprimer côté » de la boîte :
   partie B0–J « À supprimer », longueurs au prorata, message des longueurs ; outil Projet, premier point sur J, barre « Tracez le tuyau
   projeté jusqu'au regard » et « Abandonner » ; le regard RG touché : tuyau projeté J–RG, un second pas ; deux annulations */
async function sceneProjet(p){
  const n = 'S41, côté 1', v0 = await C.vue(p), D = dessin(v0.cx, v0.cy), rg = D.o(-3, -4);
  D.els.find(e => e.id === 'P').p.long = '10'; D.els.push(C.P('RG', 'regard', rg[0], rg[1]));
  await poser(p, D.els, v0); await choisir(p, 'P');
  const j0 = await jsonDoc(p), nom = await nomDe(p, 'B0');
  await bouton(p, '.vc-pcorps .vc-fact [data-a="couper"]'); await C.toucherCv(p, await C.aCote(p, D.I.J, D.I.W, D.I.W2, 10, 0), 650);
  const e1 = await etatEd(p); await viderToast(p);
  const ok = await bouton(p, '.vc-aide [data-a="couperCote"][data-c="1"]', 300), e2 = await etatEd(p), d = await C.docCroquis(p);
  const N = d.el.find(e => e.coupeDe === 'P'), P = elDe(d, 'P'), J = elDe(d, 'J');
  R.ok(e1.couper === 'choix' && e1.boutons[0] === 'À supprimer côté ' + nom && ok, n + ' : toucher à 10 px du raccord J : étape « choix », « À supprimer côté '
    + nom + ' » (' + e1.boutons.join(' | ') + ')');
  R.ok(!!N && N.p.st === 'supprimer' && ids(N) === 'B0,J' && ids(P) === 'J,W' && JSON.stringify(J.coupe) === JSON.stringify(['P', N.id]) && J.ins === undefined,
    n + ' : coupé au sommet J (à moins de 18 px), partie neuve B0–J « À supprimer », J porte la paire (P ' + ids(P) + ' ; neuve ' + ids(N) + ' ; '
    + JSON.stringify(J && J.coupe) + ')');
  R.ok(P.p.long === '7' && !!N && N.p.long === '3' && e2.toast === M190.coupeL, n + ' : longueurs au prorata (7 et 3 m), message « ' + M190.coupeL + ' » ('
    + P.p.long + ' ; ' + (N && N.p.long) + ' ; « ' + e2.toast + ' »)');
  R.ok(!e2.couper && e2.outil === 'ln:trPrj' && JSON.stringify(e2.br) === '["J"]' && e2.aide === M190.tracer && e2.boutons.join(', ') === 'Abandonner' && e2.undo === 1,
    n + ' : outil Projet, premier point sur J, barre « ' + M190.tracer + ' » et « Abandonner », un pas d\'annulation (' + JSON.stringify(e2) + ')');
  await C.toucherCv(p, await C.ecranCv(p, rg[0], rg[1]), 650);
  const e3 = await etatEd(p), d3 = await C.docCroquis(p), Pr = d3.el.find(e => e.k === 'ln' && e.t === 'tr' && e.p.st === 'projet');
  R.ok(!!Pr && Pr.v[0].a === 'J' && Pr.v[Pr.v.length - 1].a === 'RG' && e3.undo === 2 && !e3.br, n + ' : le regard touché, le tuyau projeté va de J au regard, un'
    + ' second pas (' + ids(Pr) + ', ' + e3.undo + ' pas)');
  await p.evaluate(() => { window.__vcEd.annuler(); window.__vcEd.annuler(); }); await C.pause(p, 150);
  R.ok(await jsonDoc(p) === j0, n + ' : deux annulations rendent le dossier d\'avant la coupe');
  await C.outil(p, {k: 'main'});
}
/* S41, côté 2 : P coupé au point X, « À supprimer côté » du WC : partie X–W « À supprimer », outil Projet depuis le point de coupe ;
   « Abandonner » quitte l'outil et garde la coupe */
async function sceneAbandon(p){
  const n = 'S41, côté 2', v0 = await C.vue(p), D = dessin(v0.cx, v0.cy), Xp = {x: D.X[0], y: D.X[1]};
  await poser(p, D.els, v0); await choisir(p, 'P'); const nom = await nomDe(p, 'W');
  await bouton(p, '.vc-pcorps .vc-fact [data-a="couper"]'); await C.toucherCv(p, await C.aCote(p, Xp, D.I.W, D.I.W2, 0, 3), 650);
  const e1 = await etatEd(p); await viderToast(p); await bouton(p, '.vc-aide [data-a="couperCote"][data-c="2"]', 300);
  const e2 = await etatEd(p), d = await C.docCroquis(p), N = d.el.find(e => e.coupeDe === 'P'), X = N && elDe(d, N.v[0].a);
  R.ok(e1.boutons[1] === 'À supprimer côté ' + nom && !!N && N.p.st === 'supprimer' && !!X && ids(N) === X.id + ',W' && X.ins === 'P' && Math.hypot(X.x - Xp.x, X.y - Xp.y) < .05,
    n + ' : « À supprimer côté ' + nom + ' » : partie X–W « À supprimer » (' + e1.boutons.join(' | ') + ' ; neuve ' + ids(N) + ')');
  R.ok(e2.outil === 'ln:trPrj' && !!X && JSON.stringify(e2.br) === JSON.stringify([X.id]) && e2.toast === M190.coupe, n + ' : outil Projet depuis le point de coupe, message « '
    + M190.coupe + ' » (' + JSON.stringify(e2) + ')');
  await bouton(p, '.vc-aide [data-a="coupeAbandon"]', 200);
  const e3 = await etatEd(p), d3 = await C.docCroquis(p);
  R.ok(e3.outil === 'main' && !e3.br && e3.undo === 1 && !!N && d3.el.some(e => e.id === N.id && e.p.st === 'supprimer'), n + ' : « Abandonner » quitte l\'outil Projet'
    + ' et garde la coupe (' + JSON.stringify(e3) + ')');
}
/* S36, S38, S20 : « Couper » sur un tuyau « Projet », puis « À supprimer » : message du refus, aucun mode ; aucun « Couper » pour un
   collecteur ; regard « Projet » tenu par le tuyau, puis regard par lequel un tuyau passe deux fois : message du refus, l'étape reste */
async function sceneRefus(p){
  const n = 'S36, S38', v0 = await C.vue(p), cx = v0.cx, cy = v0.cy, o = (s, t) => [cx + s * U.x + t * NV.x, cy + s * U.y + t * NV.y];
  const els = [C.P('A0', 'boite', ...o(-5, 0), {res: 'EU'}), C.P('RP', 'regard', ...o(-1, 0), {st: 'projet'}), C.P('W', 'wc', ...o(4, 0)),
    C.P('RD', 'regard', ...o(0, 3)), C.P('W3', 'wc', ...o(-4, 3))], I = C.index(els);
  els.push(C.L('Q', 'tr', ['A0', 'RP', 'W'], I), C.L('K', 'col', [o(-5, -3), o(5, -3)], I), C.L('Z', 'tr', ['W3', 'RD', o(2, 5), 'RD', o(3, 2)], I));
  await poser(p, els, v0); const j0 = await jsonDoc(p);
  const statut = (id, v) => p.evaluate(([id, v]) => { const ed = window.__vcEd; ed.doc().el.find(e => e.id === id).p.st = v; ed.synchroniser(); }, [id, v]);
  for (const [st, msg] of [['projet', M190.statut], ['supprimer', M190.statut + ' Pour n\'en retirer qu\'une partie, repassez-le d\'abord en « Existant ».']]){
    await statut('Q', st); await choisir(p, 'Q'); await viderToast(p);
    const ok = await bouton(p, '.vc-pcorps .vc-fact [data-a="couper"]'), e = await etatEd(p);
    R.ok(ok && !e.couper && e.toast === msg && e.undo === 0, n + ' : « Couper » sur un tuyau « ' + st + ' » : « ' + msg + ' », aucun mode (' + JSON.stringify(e) + ')');
  }
  await statut('Q', 'existant');
  const essai = async (id, w, msg, quoi) => {
    await choisir(p, id); await bouton(p, '.vc-pcorps .vc-fact [data-a="couper"]'); await viderToast(p);
    await C.toucherCv(p, await C.ecranCv(p, w[0], w[1]), 500); const e = await etatEd(p);
    R.ok(e.couper === 'toucher' && e.toast === msg && e.undo === 0, n + ' : ' + quoi + ' : « ' + msg + ' », l\'étape reste (' + e.couper + ', « ' + e.toast + ' »)');
    await bouton(p, '.vc-aide [data-a="couperStop"]');
  };
  await essai('Q', o(-1, 0), M190.ouvrage, 'toucher le regard « Projet » que tient le tuyau');
  await essai('Z', o(0, 3), M190.double, 'toucher le regard par lequel le tuyau passe deux fois');
  await choisir(p, 'K'); const fk = await fiche(p);
  R.ok(fk.fact === 'Supprimer', n + ' : fiche d\'un collecteur : pas de « Couper » (' + fk.fact + ')');
  R.ok(await jsonDoc(p) === j0, n + ' : les refus n\'écrivent rien');
}
/* S39 : tuyau entre deux regards (même nom) : « (début) » et « (fin) » sans sens connu ; « (amont) » et « (aval) » avec le sens du tracé,
   puis le sens inverse, indiqués sur le tuyau */
async function sceneNoms(p){
  const n = 'S39', v0 = await C.vue(p), cx = v0.cx, cy = v0.cy, o = (s, t) => [cx + s * U.x + t * NV.x, cy + s * U.y + t * NV.y];
  const els = [C.P('R1', 'regard', ...o(-4, 0)), C.P('R2', 'regard', ...o(4, 0))], I = C.index(els);
  els.push(C.L('Q', 'tr', ['R1', 'R2'], I));
  await poser(p, els, v0); const lib = await nomDe(p, 'R1'), b = s => 'À supprimer côté ' + lib + ' (' + s + ')';
  const noms = async s => {
    await p.evaluate(s => { const ed = window.__vcEd; ed.doc().el.find(e => e.id === 'Q').p.sens = s; ed.synchroniser(); }, s);
    await choisir(p, 'Q'); await bouton(p, '.vc-pcorps .vc-fact [data-a="couper"]'); await C.toucherCv(p, await C.ecranCv(p, ...o(1, 0)), 500);
    const e = await etatEd(p); await bouton(p, '.vc-aide [data-a="couperStop"]'); return e.boutons.slice(0, 2).join(' | ');
  };
  const a0 = await noms(0), a1 = await noms(1), a2 = await noms(-1);
  R.ok(a0 === b('début') + ' | ' + b('fin'), n + ' : deux bouts de même nom, sens inconnu : « (début) » et « (fin) » (' + a0 + ')');
  R.ok(a1 === b('amont') + ' | ' + b('aval') && a2 === b('aval') + ' | ' + b('amont'), n + ' : sens indiqué : « (amont) » et « (aval) » (' + a1 + ' ; ' + a2 + ')');
}
/* S40 : « Couper ici » dans la fiche du sommet J de P (avec « Retirer ce point » et « Détacher ») et dans le menu de sa poignée, au clic
   droit ; l'étape « choix » s'ouvre aussitôt ; « Annuler » : rien d'écrit, P choisi de nouveau ; « Couper seulement » : P coupé au sommet J */
async function sceneIci(p){
  const n = 'S40', v0 = await C.vue(p), D = dessin(v0.cx, v0.cy);
  await poser(p, D.els, v0); await choisir(p, 'P', 1);
  const f = await fiche(p), j0 = await jsonDoc(p);
  R.ok(f.sommet === 'Retirer ce point, Détacher, Couper ici', n + ' : fiche du sommet J : « Retirer ce point », « Détacher », « Couper ici » (' + f.sommet + ')');
  await bouton(p, '.vc-pcorps [data-a="sommetCouper"]'); const e1 = await etatEd(p);
  R.ok(e1.couper === 'choix' && e1.boutons.length === 4 && e1.boutons[2] === 'Couper seulement' && !e1.panneau, n + ' : « Couper ici » ouvre l\'étape « choix » ('
    + JSON.stringify(e1) + ')');
  await bouton(p, '.vc-aide [data-a="couperStop"]'); const e2 = await etatEd(p);
  R.ok(!e2.couper && e2.undo === 0 && e2.sel === 'P' && await jsonDoc(p) === j0, n + ' : « Annuler » de la barre : rien d\'écrit, P choisi de nouveau (' + JSON.stringify(e2) + ')');
  await choisir(p, 'P'); await C.cliquerCv(p, await C.ecranCv(p, D.I.J.x, D.I.J.y), 'right', 300);
  const m = await menuLu(p);
  R.ok(libs(m) === 'Retirer le point, Détacher, Couper ici, Ajouter un point' && !m[2].dis, n + ' : menu de la poignée de J : « Couper ici » avant « Ajouter un point » ('
    + libs(m) + ')');
  const ok = await bouton(p, '.vc-menu [data-m="couper"]', 600), e3 = await etatEd(p);
  await bouton(p, '.vc-aide [data-a="couperSeul"]', 250);
  const e4 = await etatEd(p), d = await C.docCroquis(p), N = d.el.find(e => e.coupeDe === 'P'), J = elDe(d, 'J');
  R.ok(ok && e3.couper === 'choix' && !!N && ids(N) === 'J,W' && ids(elDe(d, 'P')) === 'B0,J' && JSON.stringify(J.coupe) === JSON.stringify(['P', N.id]) && e4.undo === 1 && e4.sel === 'P',
    n + ' : « Couper ici » du menu, puis « Couper seulement » : P coupé au sommet J, un pas d\'annulation (P ' + ids(elDe(d, 'P')) + ' ; neuve ' + ids(N) + ' ; ' + e4.undo + ' pas)');
  await bouton(p, '.vc-barre [data-a="annuler"]');
  R.ok(await jsonDoc(p) === j0, n + ' : une annulation (bouton « Annuler ») rend le dossier d\'avant');
}
/* S43 : bout de coupe (P coupé au point X, « Couper seulement ») : « Rejoindre » au lieu de « Détacher » ; « Retirer ce point » et Suppr
   (partie de trois sommets, puis de deux) refusés, avec le motif ; menu : « Retirer le point » grisé, motif en title, « Rejoindre » ; glissé
   du bout au doigt : le point de coupe suit avec les deux parties, la paire reste, un pas d'annulation */
async function sceneBout(p){
  const n = 'S43', v0 = await C.vue(p), D = dessin(v0.cx, v0.cy);
  await poser(p, D.els, v0);
  const c = await couperVC(p, 'P', {seg: {x: D.X[0], y: D.X[1]}, cote: 0}), j0 = await jsonDoc(p);
  await choisir(p, 'P', 2); const f1 = await fiche(p); await viderToast(p);
  await bouton(p, '.vc-pcorps [data-a="sommetSuppr"]'); const e1 = await etatEd(p);
  R.ok(f1.sommet === 'Retirer ce point, Rejoindre', n + ' : fiche du bout de coupe : « Rejoindre » au lieu de « Détacher » (' + f1.sommet + ')');
  R.ok(e1.toast === M190.pc && e1.undo === 0 && await jsonDoc(p) === j0, n + ' : « Retirer ce point » refusé : « ' + M190.pc + ' », rien d\'écrit (« ' + e1.toast + ' »)');
  const suppr = async (id, k) => { await choisir(p, id, k); await viderToast(p); await p.evaluate(() => document.querySelector('.vc').focus()); await p.keyboard.press('Delete'); await C.pause(p, 200); return etatEd(p); };
  const e2 = await suppr('P', 2), e3 = await suppr(c.N, 0), f3 = await fiche(p);
  R.ok(e2.toast === M190.pc && e3.toast === M190.pc && e3.undo === 0 && await jsonDoc(p) === j0, n + ' : Suppr sur le bout de coupe d\'une partie de trois sommets, puis'
    + ' de deux : refusé, rien de supprimé (« ' + e2.toast + ' » ; « ' + e3.toast + ' »)');
  R.ok(f3.sommet === 'Rejoindre', n + ' : bout de coupe d\'une partie de deux sommets : « Rejoindre » seul (' + f3.sommet + ')');
  await choisir(p, 'P'); await C.cliquerCv(p, await C.ecranCv(p, c.x, c.y), 'right', 300);
  const m = await menuLu(p);
  R.ok(libs(m) === 'Retirer le point, Rejoindre, Ajouter un point' && m[0].dis && m[0].title === M190.pc && !m[1].dis, n + ' : menu du bout de coupe : « Retirer'
    + ' le point » grisé (motif en title), « Rejoindre » (' + libs(m) + (m && m[0] ? ' ; ' + m[0].title : '') + ')');
  await p.keyboard.press('Escape'); await C.pause(p, 200); await choisir(p, 'P');
  const q0 = await C.ecranCv(p, c.x, c.y), q1 = {x: q0.x + 30, y: q0.y + 40};
  await C.glisserDoigtCv(p, q0, q1, 500);
  const d = await C.docCroquis(p), X = elDe(d, c.X), P = elDe(d, 'P'), N = elDe(d, c.N), e4 = await etatEd(p), w1 = await p.evaluate(q => window.__vcEd.etat.vue.monde(q.x, q.y), q1);
  R.ok(!!X && !!P && !!N && Math.hypot(X.x - w1.x, X.y - w1.y) < .05 && ids(P) === 'B0,J,' + c.X && ids(N) === c.X + ',W' && Math.hypot(P.v[2].x - X.x, P.v[2].y - X.y) < 1e-9
    && Math.hypot(N.v[0].x - X.x, N.v[0].y - X.y) < 1e-9 && JSON.stringify(X.coupe) === JSON.stringify(['P', c.N]) && e4.undo === 1, n + ' : glissé du bout de coupe au doigt :'
    + ' le point de coupe suit, les deux parties le tiennent, la paire reste, un pas d\'annulation (P ' + ids(P) + ' ; neuve ' + ids(N) + ' ; '
    + (X ? Math.hypot(X.x - w1.x, X.y - w1.y).toFixed(3) + ' m du doigt' : 'point absent') + ' ; ' + e4.undo + ' pas)');
}
/* S42, S26 : « Rejoindre » par la fiche de la partie gardée, la fiche du point de coupe, la puce du bout et le menu de sa poignée : le dossier
   d'avant la coupe, un pas d'annulation ; refusé, sans rien écrire, quand une anomalie du dossier est placée sur l'autre partie ; statuts
   différents : demande, « Annuler » n'écrit rien, « Rejoindre » rejoint au statut de la partie gardée */
async function sceneRejoindre(p){
  const n = 'S42', v0 = await C.vue(p), D = dessin(v0.cx, v0.cy), seg = {x: D.X[0], y: D.X[1]};
  const voies = [
    ['fiche de la partie gardée', async () => { await choisir(p, 'P'); return bouton(p, '.vc-pcorps .vc-fact [data-a="rejoindre"]'); }],
    ['fiche du point de coupe', async c => { await choisir(p, c.X); return bouton(p, '.vc-pcorps .vc-fact [data-a="rejoindre"]'); }],
    ['puce du bout de coupe', async c => { await choisir(p, c.N, 0); return bouton(p, '.vc-pcorps [data-a="sommetRejoindre"]'); }],
    ['menu de la poignée du bout', async c => { await choisir(p, 'P'); await C.cliquerCv(p, await C.ecranCv(p, c.x, c.y), 'right', 300); return bouton(p, '.vc-menu [data-m="rejoindre"]'); }]
  ];
  for (const [nom, f] of voies){
    await poser(p, D.els, v0); const j0 = await jsonDoc(p), c = await couperVC(p, 'P', {seg, cote: 0}), j1 = await jsonDoc(p);
    await viderToast(p); const ok = await f(c), e = await etatEd(p), j2 = await jsonDoc(p);
    R.ok(ok && j2 === j0 && e.undo === 1 && e.toast === M190.rejoint && e.sel === 'P', n + ' : « Rejoindre » par la ' + nom + ' : le dossier d\'avant la coupe, un pas'
      + ' d\'annulation (' + (ok ? 'bouton touché' : 'bouton absent') + ', ' + (j2 === j0 ? 'dossier d\'avant' : j2 === j1 ? 'dossier inchangé' : 'dossier différent') + ', ' + e.undo + ' pas, « ' + e.toast + ' », ' + e.sel + ')');
    await p.evaluate(() => window.__vcEd.annuler()); await C.pause(p, 150);
    R.ok(await jsonDoc(p) === j1, n + ' : ' + nom + ' : une annulation rend le tuyau coupé');
  }
  /* anomalie du dossier (fictive) placée sur l'autre partie */
  await poser(p, D.els, v0); const c = await couperVC(p, 'P', {seg, cote: 0}), j1 = await jsonDoc(p);
  try {
    await p.evaluate(N => { const T = window.__VT, v = T.VC.ctx.v; T.S.anoms.push({id: 'anom-fictive-m190', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: 'Anomalie fictive',
      preconisation: '', localisation: '', photos: [], photoNonRequise: true, brouillon: false, croquis: {objId: N}}); window.__vcEd.synchroniser(); }, c.N);
    await choisir(p, 'P'); await viderToast(p); await bouton(p, '.vc-pcorps .vc-fact [data-a="rejoindre"]');
    const e = await etatEd(p);
    R.ok(e.toast === M190.dossier && e.undo === 0 && await jsonDoc(p) === j1, n + ' : anomalie du dossier sur l\'autre partie : « ' + M190.dossier + ' », rien d\'écrit (« '
      + e.toast + ' », ' + e.undo + ' pas)');
  } finally { await p.evaluate(() => { const T = window.__VT, i = T.S.anoms.findIndex(a => a.id === 'anom-fictive-m190'); if (i >= 0) T.S.anoms.splice(i, 1); window.__vcEd.synchroniser(); }); }
  /* statuts différents : coupé au côté 1, partie neuve « À supprimer » */
  await poser(p, D.els, v0); const j0 = await jsonDoc(p); await couperVC(p, 'P', {seg, cote: 1}); const j3 = await jsonDoc(p);
  await choisir(p, 'P'); await bouton(p, '.vc-pcorps .vc-fact [data-a="rejoindre"]', 500);
  const e5 = await etatEd(p);
  if (e5.modal) await p.click('.vc .vc-modal [data-r="0"]'); await C.pause(p, 250);
  const j5 = await jsonDoc(p);
  R.ok(!!e5.modal && e5.modal.indexOf(M190.statuts) >= 0 && j5 === j3, n + ' : statuts différents : demande « ' + M190.statuts + ' » ; « Annuler » n\'écrit rien ('
    + (e5.modal || 'aucune demande') + ')');
  await bouton(p, '.vc-pcorps .vc-fact [data-a="rejoindre"]', 500);
  if (await p.$('.vc .vc-modal')) await p.click('.vc .vc-modal [data-r="1"]'); await C.pause(p, 250);
  const e6 = await etatEd(p), j6 = await jsonDoc(p);
  R.ok(j6 === j0 && e6.undo === 1 && e6.toast === M190.rejoint, n + ' : statuts différents, « Rejoindre » : tuyau rejoint au statut de la partie gardée (existant), un pas'
    + ' d\'annulation (' + (j6 === j0 ? 'dossier d\'avant' : 'dossier différent') + ', ' + e6.undo + ' pas)');
}
/* réponse 17 a : deux tuyaux bout à bout sur un raccord posé d'office, sans coupe, de même réseau, statut et sens : rien de fusionné à
   l'ouverture ; « Rejoindre » dans la fiche du raccord les réunit, un pas d'annulation ; pas de « Rejoindre » pour le raccord J du dessin
   de base, que P traverse */
async function sceneD1(p){
  const n = 'D1 (17 a)', v0 = await C.vue(p), cx = v0.cx, cy = v0.cy, o = (s, t) => [cx + s * U.x + t * NV.x, cy + s * U.y + t * NV.y];
  const els = [C.P('W5', 'wc', ...o(-4, 0)), C.J('J5', ...o(0, 0)), C.P('B5', 'boite', ...o(4, 0), {res: 'EU'})], I = C.index(els);
  els.push(C.L('A1', 'tr', ['W5', 'J5'], I), C.L('A2', 'tr', ['J5', 'B5'], I));
  await poser(p, els, v0); const d0 = await C.docCroquis(p);
  R.ok(['A1', 'A2', 'J5'].every(id => !!elDe(d0, id)), n + ' : à l\'ouverture, les deux tuyaux et le raccord restent tels quels');
  await choisir(p, 'J5'); const f = await fiche(p); await viderToast(p);
  const ok = await bouton(p, '.vc-pcorps .vc-fact [data-a="rejoindre"]'), e = await etatEd(p), d = await C.docCroquis(p), A = elDe(d, 'A1');
  R.ok(f.fact === 'Rejoindre, Supprimer' && ok && !elDe(d, 'A2') && !elDe(d, 'J5') && !!A && A.v[0].a === 'W5' && A.v[A.v.length - 1].a === 'B5' && e.undo === 1 && e.toast === M190.rejoint,
    n + ' : « Rejoindre » dans la fiche du raccord : un seul tuyau, un pas d\'annulation (' + f.fact + ' ; ' + ids(A) + ' ; ' + e.undo + ' pas, « ' + e.toast + ' »)');
  const D = dessin(cx, cy); await poser(p, D.els, v0); await choisir(p, 'J'); const f2 = await fiche(p);
  R.ok(f2.fact === 'Supprimer', n + ' : raccord que traverse un tuyau : pas de « Rejoindre » (' + f2.fact + ')');
}
/* réponse 15 a : « Couper » vaut aussi pour un drain de collecte et un drain d'infiltration (de l'extrémité libre : « extrémité libre ») ;
   les deux parties restent des drains du même genre */
async function sceneDrain(p){
  const n = 'Drain (15 a)', v0 = await C.vue(p), cx = v0.cx, cy = v0.cy, o = (s, t) => [cx + s * U.x + t * NV.x, cy + s * U.y + t * NV.y];
  for (const genre of ['collecte', 'infiltration']){
    const els = [C.P('R6', 'regard', ...o(-4, 0))], I = C.index(els);
    els.push(C.L('DR', 'tr', ['R6', o(4, 0)], I, genre === 'collecte' ? {drain: 'collecte', res: 'EP'} : {drain: 'infiltration'}));
    await poser(p, els, v0); await choisir(p, 'DR'); const f = await fiche(p);
    /* drain d'infiltration : le point de coupe cliqué à la souris */
    const q = await C.ecranCv(p, ...o(1, 0)); await bouton(p, '.vc-pcorps .vc-fact [data-a="couper"]');
    if (genre === 'collecte') await C.toucherCv(p, q, 650); else await C.cliquerCv(p, q, 'left', 650);
    const e1 = await etatEd(p); await bouton(p, '.vc-aide [data-a="couperSeul"]', 250);
    const d = await C.docCroquis(p), N = d.el.find(x => x.coupeDe === 'DR'), G = elDe(d, 'DR');
    R.ok(f.fact === 'Couper, Supprimer' && e1.couper === 'choix' && e1.boutons[1] === 'À supprimer côté extrémité libre' && !!N && N.t === 'tr' && N.p.drain === genre && G.p.drain === genre,
      n + ' : drain de ' + genre + ' coupé' + (genre === 'collecte' ? '' : ' (point cliqué à la souris)') + ', deux parties de même genre (' + f.fact + ' ; ' + e1.boutons.join(' | ') + ' ; ' + (N ? N.p.drain + '/' + G.p.drain : 'pas de coupe') + ')');
  }
}
/* réponse 16 c : une partie mise à la corbeille part sans question, comme un autre tuyau (un pas d'annulation) ; le point de coupe aussi,
   et les parties restent, séparées */
async function sceneCorbeille(p){
  const n = 'S44 (16 c)', v0 = await C.vue(p), D = dessin(v0.cx, v0.cy);
  await poser(p, D.els, v0); const c = await couperVC(p, 'P', {seg: {x: D.X[0], y: D.X[1]}, cote: 0});
  await choisir(p, c.N); await bouton(p, '.vc-pcorps .vc-fact [data-a="supprimer"]', 300);
  const e1 = await etatEd(p), d1 = await C.docCroquis(p);
  R.ok(!e1.modal && e1.undo === 1 && !elDe(d1, c.N) && !!elDe(d1, 'P'), n + ' : partie à la corbeille, sans question, un pas d\'annulation (' + JSON.stringify(e1) + ')');
  await p.evaluate(() => window.__vcEd.annuler()); await C.pause(p, 150);
  await choisir(p, c.X); await bouton(p, '.vc-pcorps .vc-fact [data-a="supprimer"]', 300);
  const e2 = await etatEd(p), d2 = await C.docCroquis(p);
  R.ok(!e2.modal && e2.undo === 1 && !elDe(d2, c.X) && !!elDe(d2, c.N) && !!elDe(d2, 'P') && !d2.el.some(x => x.k === 'ln' && x.v.some(v => v.a === c.X)),
    n + ' : point de coupe à la corbeille, sans question : les deux parties restent, séparées (' + JSON.stringify(e2) + ')');
}
/* reprise de m190 (S29, 16 c) : P à l'étiquette affichée, coupé (« Couper seulement »), puis le point de coupe, ou P, à la corbeille : la
   partie neuve, seule, a son étiquette (état de celle du tuyau d'origine ; au plan aussi, même règle, S32), dessinée à l'écran ; P garde
   la sienne ; un pas d'annulation, qui rend le tuyau coupé. P à l'étiquette masquée : celle de la partie neuve reste masquée. Sur la
   première version de m190, l'étiquette de la partie neuve restait masquée */
async function sceneEtiquette(p){
  const n = 'S29 (16 c)', v0 = await C.vue(p), D = dessin(v0.cx, v0.cy), seg = {x: D.X[0], y: D.X[1]};
  /* P à l'étiquette affichée (lab null) ou masquée ; diamètre et longueur mesurée : l'étiquette d'un tuyau a un texte */
  const avec = lab => { const els = JSON.parse(JSON.stringify(D.els)), P = els.find(e => e.id === 'P'); P.lab = lab; Object.assign(P.p, {diam: '100', long: '10'}); return els; };
  const vue = avec(null), cachee = avec({off: true});
  const dessinees = () => p.evaluate(() => window.__vcEd.etat.zones.filter(z => z.type === 'etiq').map(z => z.id));
  for (const [quoi, cible, els] of [['point de coupe', c => c.X, vue], ['partie gardée P', () => 'P', vue], ['point de coupe, P à l\'étiquette masquée', c => c.X, cachee]]){
    await poser(p, els, v0); const c = await couperVC(p, 'P', {seg, cote: 0}), j1 = await jsonDoc(p), z1 = await dessinees();
    await choisir(p, cible(c)); await bouton(p, '.vc-pcorps .vc-fact [data-a="supprimer"]', 300);
    const d = await C.docCroquis(p), N = elDe(d, c.N), e = await etatEd(p), z = await dessinees(), masque = els === cachee;
    const vu = !!N && !(N.lab && N.lab.off) && z.indexOf(c.N) >= 0;
    R.ok(z1.indexOf(c.N) < 0 && (masque || z1.indexOf('P') >= 0) && !!N && (masque ? !vu && z.indexOf('P') < 0 : vu && (cible(c) === 'P' || z.indexOf('P') >= 0)) && e.undo === 1,
      n + ' : ' + quoi + ' à la corbeille : la partie neuve, seule, ' + (masque ? 'garde l\'étiquette masquée' : 'a son étiquette, dessinée') + ', un pas d\'annulation'
      + ' (lab ' + JSON.stringify(N && N.lab) + ' ; dessinées : ' + z.join(', ') + ' ; ' + e.undo + ' pas)');
    await p.evaluate(() => window.__vcEd.annuler()); await C.pause(p, 150);
    R.ok(await jsonDoc(p) === j1, n + ' : ' + quoi + ' : une annulation rend le tuyau coupé, l\'étiquette de la partie neuve masquée');
  }
}
/* reprise de m190 (S10, 17 a) : paire pendante (partie mise à la corbeille, la paire gardée sur le point). Regard RG posé sur un sommet de
   P, P coupé sur lui, partie neuve à la corbeille : la fiche du regard n'offre plus « Rejoindre ». Raccord J du dessin (où finit T), P coupé
   sur J, partie amont (J–W) à la corbeille : « Rejoindre » de la fiche de J réunit P et T, J ôté, un pas d'annulation. Sur la première
   version de m190 : « Rejoindre » offert au regard ; à J, refus « Ce point ne relie pas deux parties d'un même tuyau. » */
async function scenePendante(p){
  const n = 'S10 (17 a)', v0 = await C.vue(p), D = dessin(v0.cx, v0.cy), o = D.o;
  const els = [C.P('B0', 'boite', ...o(-6, 0), {res: 'EU'}), C.P('RG', 'regard', ...o(-3, 0)), C.P('W', 'wc', ...o(4, 0))], I = C.index(els);
  els.push(C.L('P', 'tr', ['B0', 'RG', 'W'], I));
  await poser(p, els, v0); const c1 = await couperVC(p, 'P', {som: 1, cote: 0});
  await choisir(p, c1.N); await bouton(p, '.vc-pcorps .vc-fact [data-a="supprimer"]', 300);
  await choisir(p, 'RG'); const f1 = await fiche(p), d1 = await C.docCroquis(p), RG = elDe(d1, 'RG');
  R.ok(c1.X === 'RG' && !elDe(d1, c1.N) && !!RG && JSON.stringify(RG.coupe) === JSON.stringify(['P', c1.N]) && f1.fact === 'Supprimer',
    n + ' : regard dont la partie neuve est à la corbeille (paire pendante, gardée) : pas de « Rejoindre » (' + f1.fact + ')');
  await poser(p, D.els, v0); const c2 = await couperVC(p, 'P', {som: 1, cote: 0});
  await choisir(p, c2.N); await bouton(p, '.vc-pcorps .vc-fact [data-a="supprimer"]', 300);
  const j1 = await jsonDoc(p); await choisir(p, 'J'); const f2 = await fiche(p); await viderToast(p);
  const ok = await bouton(p, '.vc-pcorps .vc-fact [data-a="rejoindre"]'), e = await etatEd(p), d = await C.docCroquis(p), P = elDe(d, 'P');
  R.ok(c2.X === 'J' && f2.fact === 'Rejoindre, Supprimer' && ok && e.toast === M190.rejoint && e.undo === 2 && !elDe(d, 'J') && !elDe(d, 'T') && ids(P) === 'B0,·,W2',
    n + ' : raccord à la paire pendante (partie amont à la corbeille) qui tient P et le bout de T : « Rejoindre » les réunit, un pas d\'annulation ('
    + f2.fact + ' ; « ' + e.toast + ' » ; P ' + ids(P) + ' ; ' + e.undo + ' pas)');
  await p.evaluate(() => window.__vcEd.annuler()); await C.pause(p, 150);
  R.ok(await jsonDoc(p) === j1, n + ' : une annulation rend le dessin d\'avant « Rejoindre »');
}
/* S45 : fiche d'une partie (la partie neuve retournée) : diamètre et sens propagés à la chaîne (sens inversé sur l'autre partie), analyse
   identique à celle du témoin (P entier, mêmes réglages) ; « Projet » refusé ; « À supprimer » propre à la partie ; réseau, observation,
   diamètre saisi et drain propagés */
async function scenePropager(p){
  const n = 'S45', v0 = await C.vue(p), D = dessin(v0.cx, v0.cy);
  const tem = JSON.parse(JSON.stringify(D.els)); Object.assign(tem.find(e => e.id === 'P').p, {diam: '125', sens: -1});
  await poser(p, tem, v0); const t0 = await etatRegard(p);
  await poser(p, D.els, v0); const c = await couperVC(p, 'P', {seg: {x: D.X[0], y: D.X[1]}, cote: 0}, true);
  const lit = async () => { const d = await C.docCroquis(p); return {P: elDe(d, 'P').p, N: elDe(d, c.N).p}; };
  await choisir(p, c.N); await bouton(p, '.vc-pcorps [data-a="prop"][data-k="diam"][data-v="125"]'); await bouton(p, '.vc-pcorps [data-a="prop"][data-k="sens"][data-v="1"]');
  const a = await lit(), e1 = await etatEd(p), t1 = await etatRegard(p);
  R.ok(a.N.diam === '125' && a.P.diam === '125' && a.N.sens === 1 && a.P.sens === -1 && e1.undo === 2, n + ' : diamètre et sens choisis sur la partie retournée :'
    + ' propagés, le sens inversé sur l\'autre partie, un pas chacun (Ø ' + a.N.diam + '/' + a.P.diam + ', sens ' + a.N.sens + '/' + a.P.sens + ', ' + e1.undo + ' pas)');
  R.ok(t1.sig === t0.sig, n + ' : analyse identique à celle du témoin (P entier, Ø125, sens inverse)' + (t1.sig === t0.sig ? '' : ' :\n  coupé  ' + t1.sig + '\n  témoin ' + t0.sig));
  await viderToast(p); await bouton(p, '.vc-pcorps [data-a="prop"][data-k="st"][data-v="projet"]');
  const b = await lit(), e2 = await etatEd(p);
  R.ok(b.N.st === 'existant' && e2.toast === M190.projet && e2.undo === 2, n + ' : « Projet » refusé sur une partie : « ' + M190.projet + ' » (' + b.N.st + ', « ' + e2.toast + ' »)');
  await bouton(p, '.vc-pcorps [data-a="prop"][data-k="st"][data-v="supprimer"]');
  await choisir(p, 'P'); await bouton(p, '.vc-pcorps [data-a="prop"][data-k="res"][data-v="EP"]');
  await p.evaluate(() => { const c = document.querySelector('.vc .vc-pcorps [data-a="propTxt"][data-k="obs"]'); c.value = 'Note fictive'; c.dispatchEvent(new Event('change', {bubbles: true})); });
  await C.pause(p, 150); await choisir(p, c.N);
  await p.evaluate(() => { const c = document.querySelector('.vc .vc-pcorps [data-a="propTxt"][data-k="diam"]'); c.value = '160'; c.dispatchEvent(new Event('change', {bubbles: true})); });
  await C.pause(p, 150);
  const g = await lit(), e3 = await etatEd(p);
  R.ok(g.N.st === 'supprimer' && g.P.st === 'existant' && g.N.res === 'EP' && g.N.obs === 'Note fictive' && g.P.diam === '160' && e3.undo === 6,
    n + ' : statut propre à la partie ; réseau, observation et diamètre saisi propagés, un pas chacun (statuts ' + g.N.st + '/' + g.P.st + ', réseau ' + g.N.res
    + ', obs « ' + g.N.obs + ' », Ø ' + g.P.diam + ', ' + e3.undo + ' pas)');
  await choisir(p, 'P'); await bouton(p, '.vc-pcorps [data-a="drain"][data-v="collecte"]');
  const h = await lit();
  R.ok(h.N.drain === 'collecte' && h.N.res === h.P.res, n + ' : drain choisi sur une partie : propagé avec le réseau (' + h.N.drain + ', ' + h.N.res + '/' + h.P.res + ')');
}
/* S37 : le mode Couper se ferme sans rien écrire par « Annuler » de la barre (le tuyau choisi de nouveau), Échap, « Annuler » et « Rétablir »,
   un autre outil et l'ouverture d'un panneau */
async function sceneFermer(p){
  const n = 'S37', v0 = await C.vue(p), D = dessin(v0.cx, v0.cy), Xp = {x: D.X[0], y: D.X[1]};
  await poser(p, D.els, v0); const j0 = await jsonDoc(p);
  const fermetures = [
    ['« Annuler » de la barre', 'toucher', () => bouton(p, '.vc-aide [data-a="couperStop"]')],
    ['« Annuler » de la barre', 'choix', () => bouton(p, '.vc-aide [data-a="couperStop"]')],
    ['Échap', 'choix', async () => { await p.evaluate(() => document.querySelector('.vc').focus()); await p.keyboard.press('Escape'); await C.pause(p, 150); }],
    ['« Annuler »', 'choix', () => p.evaluate(() => window.__vcEd.annuler())],
    ['« Rétablir »', 'choix', () => p.evaluate(() => window.__vcEd.refaire())],
    ['un autre outil', 'choix', () => C.outil(p, {k: 'pt', t: 'regard', pal: 'reg'})],
    ['le panneau Calques', 'choix', () => p.evaluate(() => window.__vcEd.ouvrirPanneau('calques'))]
  ];
  for (const [nom, etape, f] of fermetures){
    await C.outil(p, {k: 'main'}); await p.evaluate(() => window.__vcEd.ouvrirPanneau(null)); await choisir(p, 'P');
    await bouton(p, '.vc-pcorps .vc-fact [data-a="couper"]');
    if (etape === 'choix') await C.toucherCv(p, await C.aCote(p, Xp, D.I.W, D.I.W2, 0, 3), 600);
    const e0 = await etatEd(p); await f(); await C.pause(p, 120);
    const e = await etatEd(p), j = await jsonDoc(p);
    R.ok(e0.couper === etape && !e.couper && e.aide !== M190.toucher && e.boutons.indexOf('Couper seulement') < 0 && j === j0 && e.undo === 0
      && (nom !== '« Annuler » de la barre' || e.sel === 'P'), n + ' : étape « ' + etape + ' », ' + nom + ' : mode fermé, rien d\'écrit'
      + (nom === '« Annuler » de la barre' ? ', P choisi de nouveau' : '') + ' (' + e0.couper + ' → ' + JSON.stringify(e) + ')');
  }
  await C.outil(p, {k: 'main'}); await p.evaluate(() => window.__vcEd.ouvrirPanneau(null));
}

(async () => {
  const A = await croquisNeuf(), p = A.p;
  try {
    /* s0 : P entier */
    const g0 = await scene(p, 'gargouille', null), c0 = await scene(p, 'clapet', null);
    R.ok(g0.av.src === -1, 's0 : sens de l\'eau donné par la source sur la pièce J–B0, contraire au tracé de P (' + g0.av.src + ')');
    R.ok(g0.aPlace && ecart(g0.a, SORTIE) < 1, 's0 : gargouille sur P, à la place du raccord, vers la sortie de l\'eau (' + g0.a + '°, attendu ' + SORTIE + '°)');
    R.ok(c0.aPlace && ecart(c0.a, SORTIE) < 1, 's0 : clapet sur P, à la place du raccord, dans le sens de l\'eau (' + c0.a + '°, attendu ' + SORTIE + '°)');
    /* s1 : coupé côté 1, gargouille sur la partie neuve */
    const g1 = await scene(p, 'gargouille', 1);
    R.ok(!!g1.av.coupe && g1.av.l === g1.av.coupe.N && g1.av.st === 'supprimer' && g1.av.v.indexOf('J') > 0 && !!g1.av.part && g1.av.part.ref === 'P' && !g1.av.part.rev,
      's1 : mise en place, partie neuve « À supprimer » qui tient le raccord, dans la chaîne de P (' + JSON.stringify(g1.av.part) + ')');
    R.ok(g1.aPlace && ecart(g1.a, g0.a) < 1, 's1 : gargouille sur la partie neuve (côté 1), à la place du raccord, orientée comme sur P (' + g1.a + '°, sur P ' + g0.a + '°)');
    /* s2 : partie neuve retournée */
    const g2 = await scene(p, 'gargouille', 1, true);
    R.ok(!!g2.av.part && g2.av.part.rev === true, 's2 : mise en place, partie neuve retournée dans la chaîne (' + JSON.stringify(g2.av.part) + ')');
    R.ok(g2.aPlace && ecart(g2.a, g0.a) < 1, 's2 : gargouille sur la partie neuve retournée, orientée comme sur P (' + g2.a + '°, sur P ' + g0.a + '°)');
    /* s3 : clapet sur la partie neuve */
    const c1 = await scene(p, 'clapet', 1);
    R.ok(c1.aPlace && ecart(c1.a, c0.a) < 1, 's3 : clapet sur la partie neuve (côté 1), dans le sens de l\'eau comme sur P (' + c1.a + '°, sur P ' + c0.a + '°)');
    /* t1 : témoin, « Couper seulement » */
    const g3 = await scene(p, 'gargouille', 0);
    R.ok(!!g3.av.coupe && g3.av.l === g3.av.coupe.G && g3.av.l === 'P' && g3.av.st === 'existant' && g3.aPlace && ecart(g3.a, g0.a) < 1,
      't1 : témoin, « Couper seulement » : gargouille sur la partie gardée, orientée comme sur P (' + g3.a + '°, sur P ' + g0.a + '°)');
    /* M5 : partie loin du début de la chaîne, deux pièces de sens différents */
    for (const cf of CONF2){
      const n = 'M5, ' + cf.nom, k0 = await scene2(p, cf, 0), k1 = await scene2(p, cf, 1);
      R.ok(!!k0.av.part && k0.av.part.ref === 'Q' && k0.av.part.j0 > 0 && !!k0.av.part.rev === cf.rev && k0.av.porte === cf.porte,
        n + ' : mise en place, partie ' + (k0.av.porte === 'garde' ? 'gardée' : 'neuve') + ' qui tient J3, loin du début de la chaîne (' + JSON.stringify(k0.av.part) + ')');
      R.ok(k0.sur && ecart(k0.a, EAU2[0]) < 1 && k1.sur && ecart(k1.a, EAU2[1]) < 1,
        n + ' : clapets posés sur ses deux segments, chacun dans le sens de l\'eau de sa pièce (' + k0.a + '° et ' + k1.a + '°, attendus ' + EAU2.join('° et ') + '°)');
    }
    /* M6 : glissé de l'étiquette portée par la partie neuve */
    const gl = await sceneGlisse(p), dl = gl.b1 ? [0, 1, 2, 3].map(i => gl.b1[i] - gl.b0[i]) : null;
    R.ok(gl.av.mode === 'avp' && !!gl.av.lab && gl.av.lab.off === true, 'M6 : mise en place, avant-projet, étiquette de la partie neuve masquée (' + JSON.stringify(gl.av) + ')');
    R.ok(!!gl.lab && gl.lab.main === true && gl.vueFixe && !!dl && Math.abs(dl[0] - 40) < 1 && Math.abs(dl[2] - 40) < 1 && Math.abs(dl[1] - 30) < 1 && Math.abs(dl[3] - 30) < 1,
      'M6 : un glissé de 40 px et 30 px de l\'étiquette que la partie neuve montre (celle de la référence, à sa place) la déplace d\'autant, sans saut ('
      + (dl ? dl.map(v => v.toFixed(1)).join(', ') : 'étiquette absente') + (gl.vueFixe ? '' : ' ; la vue a bougé') + ')');
    /* m189 (S25) : regard posé sur le point de coupe, puis rejoint ; témoin : P entier, même geste */
    const tm = await sceneRegard(p, false, null, false);
    R.ok(!!tm.e0.regard && tm.e0.traces.length === 2 && tm.e0.traces[0] === 'P:B0 J R W',
      'S25 : mise en place, témoin : le regard posé au doigt sur P entier, près du point de coupe, s\'insère dans P (' + tm.e0.traces.join(' ; ') + ')');
    const sr = await sceneRegard(p, true, tm.w, true, tm.v0), rg = sr.e0.regard;
    R.ok(!!rg && !!sr.cp && sr.e0.raccords.indexOf(sr.cp.X) < 0 && Math.hypot(rg.x - sr.cp.x, rg.y - sr.cp.y) < 1e-9 && sr.cp.ins === 'P'
      && sr.e0.traces.indexOf('P:B0 J R') >= 0 && sr.e0.traces.indexOf(sr.cp.N + ':R W (de P)') >= 0,
      'S25 : mise en place, P coupé au point du regard du témoin (« Couper seulement ») : le regard prend la place du raccord posé d\'office ('
      + sr.e0.traces.join(' ; ') + ' ; raccords : ' + sr.e0.raccords.join(',') + ')');
    R.ok(!!rg && JSON.stringify(rg.coupe) === JSON.stringify(['P', sr.cp && sr.cp.N]) && rg.ins === null,
      'S25 : le regard qui prend la place du point de coupe en reprend la paire, sans la marque ins, comme un regard coupé sur place (S21) (coupe '
      + JSON.stringify(rg && rg.coupe) + ', ins ' + JSON.stringify(rg && rg.ins) + ')');
    R.ok(sr.e0.sig === tm.e0.sig, 'S25 : l\'analyse du tuyau coupé où le regard a pris la place du point de coupe est celle du témoin (P entier, même regard)'
      + (sr.e0.sig === tm.e0.sig ? '' : ' :\n  coupé  ' + sr.e0.sig + '\n  témoin ' + tm.e0.sig));
    /* relecture de m189 (C2) : le regard compte pour l'ancre de l'étiquette et pour la bulle, comme sur le tuyau entier (question 6 a) */
    const ac = e => JSON.stringify(e && e.ancres);
    R.ok(!!tm.e0.ancres.ancre && !!tm.e0.ancres.editeur && !!tm.e0.ancres.bulle && ac(sr.e0) === ac(tm.e0),
      'S25 : ancre de l\'étiquette de la chaîne (VCroquis.ancreDe, analyse et éditeur) et bulle d\'une anomalie manuelle de P au plan PDF : celles du témoin'
      + (ac(sr.e0) === ac(tm.e0) ? '' : ' :\n  coupé  ' + ac(sr.e0) + '\n  témoin ' + ac(tm.e0)));
    R.ok(!!sr.rj && sr.rj.ok === true && sr.rj.trace === 'P' && sr.rj.retire === (sr.cp && sr.cp.N) && sr.rj.raccord === (rg && rg.id) && sr.rj.somme === false,
      'S25 : VCroquis.rejoindre au regard réussit, le regard gardé (' + JSON.stringify(sr.rj) + ')');
    R.ok(!!sr.e1 && !!sr.e1.regard && sr.e1.regard.coupe === null && sr.e1.regard.ins === null && sr.e1.traces.length === 2 && sr.e1.traces[0] === 'P:B0 J R W',
      'S25 : rejoint, le regard reste, traversé par P, sans paire ni marque ins (' + (sr.e1 ? sr.e1.traces.join(' ; ') + ' ; regard ' + JSON.stringify(sr.e1.regard) : 'aucun état') + ')');
    R.ok(!!sr.e1 && sr.e1.sig === tm.e0.sig && sr.e1.dossier === tm.e0.dossier, 'S25 : rejoint, l\'analyse et le dessin sont ceux du témoin'
      + (!sr.e1 ? ' (aucun état)' : sr.e1.sig !== tm.e0.sig ? ' :\n  rejoint ' + sr.e1.sig + '\n  témoin  ' + tm.e0.sig : sr.e1.dossier !== tm.e0.dossier ? ' (dessin différent :\n  rejoint ' + sr.e1.dossier.slice(0, 600) + '\n  témoin  ' + tm.e0.dossier.slice(0, 600) + ')' : ''));
    R.ok(!!sr.e1 && ac(sr.e1) === ac(tm.e0), 'S25 : rejoint, ancre de l\'étiquette et bulle au plan PDF : celles du témoin'
      + (!sr.e1 ? ' (aucun état)' : ac(sr.e1) === ac(tm.e0) ? '' : ' :\n  rejoint ' + ac(sr.e1) + '\n  témoin  ' + ac(tm.e0)));
    /* m190 : interface et gestes */
    for (const sc of [sceneCouper, sceneProjet, sceneAbandon, sceneRefus, sceneNoms, sceneIci, sceneBout, sceneRejoindre, sceneD1, sceneDrain, sceneCorbeille, sceneEtiquette, scenePendante, scenePropager, sceneFermer]){
      try { await sc(p); } catch (e){ R.ok(false, 'm190, ' + sc.name + ' : exception (' + (e && e.message || e) + ')'); }
      await C.outil(p, {k: 'main'});
    }
    R.ok(!A.erreurs.length, 'aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : ''));
  } catch (e){ R.ok(false, 'exception du test : ' + (e && e.stack || e)); }
  finally { await A.fermer(); }
  R.fin();
})();
