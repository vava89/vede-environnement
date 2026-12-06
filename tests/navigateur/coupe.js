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
  return {els, I, X: o(1, 0)};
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
    R.ok(!A.erreurs.length, 'aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : ''));
  } catch (e){ R.ok(false, 'exception du test : ' + (e && e.stack || e)); }
  finally { await A.fermer(); }
  R.fin();
})();
