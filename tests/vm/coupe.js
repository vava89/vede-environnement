// Coupe d'un tuyau (m187, souhait 6 de la v1.7.0 ; .claude/conception-coupe.md, S4 à S24 et S55), sans navigateur. VC.couper (couperTrace)
// coupe un tronçon en deux tracés reliés par un point de coupe (marque coupe : la paire des deux parties) ; l'analyse voit la chaîne des
// parties comme le tuyau d'origine (tracé virtuel). Oracle : le tuyau d'avant la coupe, plus un sommet libre si la coupe tombe au milieu
// d'un segment.
// Croquis aléatoires fictifs (generateur.js, drains compris) ; deux cas par graine, chacun une coupe, parfois suivie d'une recoupe, de
// façons variées : au milieu d'un segment (raccord neuf marqué ins), sur un sommet libre, près d'un sommet (à moins de 1 cm : ce sommet),
// sur un point ajouté (« + point », sans ins), sur un ouvrage existant (regard, boîte, fosse…), sur un raccord nœud (un autre tracé y
// finit), sur un raccord de passage, sur un sommet tenu par une zone suspecte, sur un sommet déjà tenu au milieu du tuyau (drain passant
// par un nœud), avec un troisième tracé tiré du point de coupe ; côtés 0 (« Couper seulement »), 1 et 2 ; recoupe de la partie gardée ou
// de la partie neuve (paires et ins réécrits quand le bout tenu passe à la partie neuve). Le tuyau coupé reçoit, par un tirage à part,
// une longueur mesurée lisible (un cas sur deux) ou illisible (un sur dix). Chaque coupe est vérifiée (S5 à S9, S22 : partie neuve juste
// après la gardée, sommets, raccord, longueurs, rien d'autre d'écrit). Puis, dans cinq ordres de doc.el, à l'état des lieux : la
// signature d'aleatoire.js (pièces par leurs sommets), le constat déduit, les étiquettes et le résultat complet d'analyser sont ceux de
// l'oracle, hors chaines, partDe, raccord neuf (objs, resPt, étiquette vide) et, dans le tracé virtuel, parts, chaine, marque a du sommet
// de coupe et p.long : le tracé virtuel prend la p de sa référence (S12), donc la longueur de cette seule partie ; an.chaines et
// an.partDe décrivent la chaîne (S14), dont la longueur est celle du tuyau d'avant la coupe (null s'il n'en a pas de lisible). Le resPt
// d'un raccord de passage de la chaîne est celui de sa pièce (resMorceau, S15) : un raccord de passage déjà là qui reçoit la paire passe
// donc de INC au réseau de sa pièce (écart à S55, voulu par S15 [p] ; vérifié à part). Avant-projet (graine % 3 === 0) : identique au
// côté 0 ; aux côtés 1 et 2, la partie retirée est absente, le point de coupe est un nœud, sans chaîne (S16). Mise à jour du dossier
// (reconcilier, ext synchronisé sur l'oracle, avec un enregistrement sur le tuyau) : rien à créer, mettre à jour ni retirer après la
// coupe ; doc.decisions, doc.anomManu et doc.plans inchangés.
// Cas construits : chaque refus (codes et messages de S20, dossier inchangé), longueur au prorata (l1 + l2 = L ; L illisible ou vide),
// longueur de la chaîne (S14 : somme arrondie à 1e-6, trois parties, partie illisible), seuil de 1 cm (S19), paires valides ou non
// (S11 : sens, partie dessinée à l'envers, réseau, genre de drain ; S12 : bout réclamé deux fois, paire pendante, chaîne qui boucle, point
// de coupe inactif, référence sans la partie gardée ou avec des coupeDe en boucle), « exutoire non dessiné » en avant-projet levé par un
// tuyau projeté (S16), suppression d'un objet apparié (S24 : paire lue hors mode, même invalide pour l'analyse), dossier sans marque (ni
// chaines ni partDe, S17).
// --contre=<dossier> : chaque croquis coupé (une coupe, parfois suivie d'une recoupe, faite par VC.couper de cette version) est aussi
// analysé à l'état des lieux par la version de ce dossier (celle d'avant m187, par exemple) ; on compte ceux dont la signature y diffère
// de l'oracle (défaut reproduit : au moins un, sans exception). L'avant-projet n'y est compté qu'à part, et sans retrait : après un
// retrait, il diffère de l'oracle par construction (S16).
// usage : node tests/vm/coupe.js [n=1500] [graine=1] [-v] [--app=<dossier>] [--contre=<dossier>]
'use strict';
const {charger, doc, melange, copie, rapport} = require('./charger.js');
const G = require('./generateur.js');
const {V} = charger(), R = rapport('coupe'), debut = Date.now();
const optContre = process.argv.find(x => /^--contre=/.test(x)), Vc = optContre ? charger({dir: optContre.slice(9)}).V : null;
const args = process.argv.slice(2).filter(x => !/^-/.test(x)), N = +(args[0] || 1500), S0 = +(args[1] || 1);
const EXUS = G.EXUTOIRES.concat(['infiltration', 'puits', 'exutoire']), SOURCES = G.SOURCES.concat(G.GENERIQUES);

/* textes des refus (S20) */
const MSG = {absent: 'Tuyau introuvable.', type: 'Seul un tronçon se coupe (pas un collecteur, une limite ni un escalier).',
  statut: 'Ce tuyau est « Projet » ou « À supprimer » en entier : il ne se coupe pas.', cote: 'Côté de la coupe inconnu.',
  point: 'Point de coupe introuvable.', bout: 'On ne coupe pas un tuyau à son extrémité.',
  ouvrage: 'Ce point est tenu par un ouvrage projet ou à supprimer : coupez ailleurs.', court: 'Partie trop courte : coupez plus loin de l\'extrémité.',
  double: 'Ce tuyau passe deux fois par ce point : coupez ailleurs.'};
const MSG_SUPPR = MSG.statut + ' Pour n\'en retirer qu\'une partie, repassez-le d\'abord en « Existant ».';

if (!R.ok(typeof V.couper === 'function' && !!V.ops && V.ops.couper === V.couper, 'VC.couper existe, aussi dans VC.ops (S19)')) { R.fin(); return; }

/* ---------- outils ---------- */
const frNum = x => String(x).replace('.', ',');
const numFr = s => { if (typeof s === 'number') return isFinite(s) ? s : null; const t = String(s == null ? '' : s).replace(/\s/g, '').replace(',', '.'); return /^-?\d*\.?\d+$/.test(t) ? parseFloat(t) : null; };
function proj(p, a, b){
  const dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy; let t = L2 ? ((p.x - a.x) * dx + (p.y - a.y) * dy) / L2 : 0;
  t = Math.max(0, Math.min(1, t)); const x = a.x + t * dx, y = a.y + t * dy; return {t, x, y, d: Math.hypot(p.x - x, p.y - y)};
}
const long = P => { let s = 0; for (let i = 1; i < P.length; i++) s += Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y); return s; };
/* paires d'un point de coupe, lues comme pairesCoupe (S5) */
function paires(o){
  const c = o && o.coupe, r = []; if (!Array.isArray(c) || !c.length) return r;
  (typeof c[0] === 'string' ? [c] : c).forEach(q => { if (Array.isArray(q) && q.length === 2 && typeof q[0] === 'string' && typeof q[1] === 'string' && q[0] !== q[1]) r.push(q); });
  return r;
}
const sansMarques = e => { const x = copie(e); delete x.coupe; delete x.ins; return JSON.stringify(x); };
/* écriture stable d'une valeur (clés triées), comme aleatoire.js */
function stable(v, pile){
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'function') return '"(fonction)"';
  if (typeof v !== 'object') return JSON.stringify(v);
  if (pile.indexOf(v) >= 0) return '"(boucle)"';
  pile.push(v);
  const t = Array.isArray(v) ? '[' + v.map(x => stable(x, pile)).join(',') + ']'
    : '{' + Object.keys(v).sort().filter(k => v[k] !== undefined).map(k => JSON.stringify(k) + ':' + stable(v[k], pile)).join(',') + '}';
  pile.pop();
  return t;
}
/* signature d'aleatoire.js (l.59-72), même définition (parSommets : une pièce désignée par son tuyau et les points de ses deux bouts), pour
   une version Vx et une analyse déjà faite (an = Vx.analyser(copie(d), mode)) */
function signature(Vx, d, an, parSommets){
  const L = Vx.anomaliesDoc(copie(d), an), c = Vx.conclusion(L, an);
  const s = Object.keys(an.resObj).sort().map(id => { const r = an.resObj[id];
    return id + '=' + r.etat + ':' + (r.nets || []).join(',') + (r.presume ? '(p)' : '') + (r.fosse ? ' F=' + r.fosse : '') + (r.boite ? ' B=' + r.boite : '')
      + (r.conflit ? ' c=' + r.conflit.join(',') : '') + (r.ambigu ? ' a=' + r.ambigu.join(',') + (r.ambiguArrivee ? '+' : '') : '') + (r.sortiesLibres ? ' sl=' + r.sortiesLibres.length : ''); }).join(' ');
  const anos = L.map(a => a.cle + '@' + a.objId + ':' + a.st).sort().join(',');
  const ctrl = an.controles.map(x => x.niveau + ':' + x.txt).sort().join(' ; ');
  const cle = p => parSommets ? p.l.id + (p.col ? ':c' : ':') + [p.i0, p.i1].map(i => p.l.v[i].x + ',' + p.l.v[i].y).join('>') : p.id;
  const fl = an.pieces.map(p => cle(p) + (an.sensPiece[p.id] > 0 ? '>' : an.sensPiece[p.id] < 0 ? '<' : '=')).sort().join(' ; ');
  const T = Vx.TYPES, etq = Object.keys(an.objs).sort().filter(id => (T[an.objs[id].t] || {}).role === 'source').map(id => id + '=' + JSON.stringify(Vx.texteEtiquette(an.objs[id], an))).join(' ; ');
  return s + ' | ' + anos + ' | ' + c + ' | ' + ctrl + ' | ' + etq + ' | ' + fl;
}
/* résultat complet d'analyser, écrit de façon stable : sans chaines ni partDe, sans les marques de coupe (coupe, ins, coupeDe), sans parts
   ni chaine du tracé virtuel ; un raccord neuf (neufs) est retiré d'objs et de resPt, et la marque a qui le nomme vaut null (sommet libre
   de l'oracle) ; s15 : raccords de passage existants de la chaîne, dont le resPt suit S15 (vérifié à part) ; sansLong : ids des
   références des chaînes, dont la p.long est omise des deux côtés (le tracé virtuel prend la p de sa référence, S12 : sa longueur est
   celle de cette partie ; celle de la chaîne est vérifiée à part, S14) ; une pièce nomme son tracé par son id */
const HORS = {coupe: 1, ins: 1, coupeDe: 1, chaines: 1, partDe: 1};
function canon(an, neufs, s15, sansLong){
  const pile = [];
  function s(v, k){
    if (v === null || v === undefined) return 'null';
    if (typeof v === 'function') return '"(fonction)"';
    if (typeof v !== 'object') return JSON.stringify(v);
    if (k === 'l' && v.k === 'ln' && typeof v.id === 'string') return JSON.stringify('ln:' + v.id);
    if (pile.indexOf(v) >= 0) return '"(boucle)"';
    pile.push(v);
    const t = Array.isArray(v) ? '[' + v.map(x => s(x, null)).join(',') + ']'
      : '{' + Object.keys(v).sort().filter(c => v[c] !== undefined && !HORS[c] && !(v.chaine === true && (c === 'parts' || c === 'chaine'))
        && !((k === 'objs' || k === 'resPt') && neufs.has(c)) && !(k === 'resPt' && s15.has(c)))
        .map(c => JSON.stringify(c) + ':' + (c === 'a' && neufs.has(v[c]) ? 'null'
          : c === 'p' && v.k === 'ln' && v.p && sansLong.has(v.id) ? s(Object.assign({}, v.p, {long: undefined}), c) : s(v[c], c))).join(',') + '}';
    pile.pop();
    return t;
  }
  return s(an, null);
}
/* premier endroit où deux textes diffèrent */
function ou(a, b){ let i = 0; while (i < a.length && a[i] === b[i]) i++; return '@' + i + ' « …' + a.slice(Math.max(0, i - 90), i + 60) + '… » / « …' + b.slice(Math.max(0, i - 90), i + 60) + '… »'; }
const st = {croquis: 0, cas: 0, sautes: 0, coupes: 0, cotes: [0, 0, 0], neufs: 0, ins: 0, surObjet: 0, refusAttendus: 0, comparaisons: 0, ecarts: 0,
  structures: 0, exceptions: 0, dossiers: 0, dossierKo: 0, chainesKo: 0, s15: 0, s15Neufs: 0, drains: {collecte: 0, infiltration: 0}, presumes: 0,
  recoupes: 0, reecritures: 0, troisiemes: 0, refusStatut: 0, sansMarqueKo: 0, levees: 0, leveesKo: 0, avecL: 0, longs: 0};
const parLieu = {};
const ex = {}, note = (k, t) => { (ex[k] = ex[k] || []); if (ex[k].length < 3) ex[k].push(t); };
if (Vc) Object.assign(st, {contre: 0, contreEcarts: 0, contreEcartsHorsFleches: 0, contreAvp: 0, contreAvpEcarts: 0, contreExceptions: 0});

/* ---------- coupe vérifiée (S5 à S9, S19 à S22) ----------
   Lieu attendu calculé comme le dit S19 (projection sur tout le tracé ; t ≈ 0 ou 1, ou pied à moins de 1 cm d'un bout du segment : ce
   sommet), puis refus attendu (bout, ouvrage, court, double) ou forme attendue du résultat. ora : l'oracle ({d, Po : le tuyau d'origine
   dans ce dossier}), qui reçoit un sommet libre là où la coupe en ajoute un. Rend {r} (coupe faite), {refus} (refus attendu, dossier
   inchangé) ou null (écart, noté dans ko). */
function coupeVerifiee(dc, id, o, ora, ko, neufs){
  const avant = copie(dc), idxA = V.indexDoc(avant), P = idxA[id], Pp = V.lignePts(P, idxA), n = Pp.length;
  let k, pied = null;
  if (o.som != null) k = o.som;
  else {
    let b = null; for (let i = 1; i < n; i++){ const q = proj(o.seg, Pp[i - 1], Pp[i]); if (!b || q.d < b.d) b = Object.assign({i}, q); }
    if (b.t < 1e-6 || b.t > 1 - 1e-6) k = b.t < .5 ? b.i - 1 : b.i;
    else { const d0 = Math.hypot(b.x - Pp[b.i - 1].x, b.y - Pp[b.i - 1].y), d1 = Math.hypot(b.x - Pp[b.i].x, b.y - Pp[b.i].y);
      if (Math.min(d0, d1) < .01) k = d0 <= d1 ? b.i - 1 : b.i; else { k = b.i; pied = {x: b.x, y: b.y}; } }
  }
  const w = pied ? null : P.v[k], ow = w && w.a ? idxA[w.a] : null, exist = !!(ow && ow.k === 'pt' && ow.t !== 'zone');
  const xp = exist ? {x: ow.x, y: ow.y} : pied || Pp[k];
  const PosV = Pp.slice(); if (pied) PosV.splice(k, 0, pied); else PosV[k] = xp;
  const c = o.cote, gauche = PosV.slice(0, k + 1), droite = PosV.slice(k), dg = c === 1 ? long(droite) : long(gauche), dn = c === 1 ? long(gauche) : long(droite);
  const refus = !pied && (k === 0 || k === n - 1) ? 'bout' : exist && (ow.p.st === 'projet' || ow.p.st === 'supprimer') ? 'ouvrage'
    : dg < .01 || dn < .01 ? 'court' : exist && P.v.some((q, i) => i !== k && q.a === ow.id) ? 'double' : null;
  let r;
  try { r = V.couper(dc, id, o); } catch (e){ st.exceptions++; ko.push('exception de VC.couper : ' + e.message + ' ' + (e.stack || '').split('\n')[1]); return null; }
  if (refus){
    if (!r || r.ok || r.code !== refus || r.msg !== MSG[refus] || JSON.stringify(dc) !== JSON.stringify(avant)){ ko.push('refus « ' + refus + ' » attendu : ' + JSON.stringify(r && {ok: r.ok, code: r.code, msg: r.msg})); return null; }
    st.refusAttendus++; return {refus};
  }
  if (!r || !r.ok){ ko.push('refus inattendu : ' + JSON.stringify(r) + ' (' + JSON.stringify(o) + ')'); return null; }
  const idx = V.indexDoc(dc), Gd = r.garde, Nn = r.neuve, X = r.raccord, f = t => ko.push(t);
  if (Gd !== idx[id] || !Nn || Nn === Gd || typeof Nn.id !== 'string' || idxA[Nn.id] || dc.el.indexOf(Nn) !== dc.el.indexOf(Gd) + 1) f('partie neuve absente, ou pas juste après la gardée (S6)');
  if (!X || idx[X.id] !== X) { f('raccord absent du dossier'); return null; }
  if (Nn.k !== 'ln' || Nn.t !== 'tr' || Nn.coupeDe !== id || JSON.stringify(Nn.lab) !== '{"off":true}') f('partie neuve : k, t, coupeDe ou lab (S6)');
  /* p : copie de celle de G sans etiq ; statut ; longueur au prorata (S9) */
  const L = numFr(P.p.long), l1 = L == null ? null : Math.round(L * dg / (dg + dn) * 100) / 100, l2 = L == null ? null : Math.round((L - l1) * 1e6) / 1e6;
  const pn = copie(P.p); delete pn.etiq; pn.st = c === 0 ? P.p.st : 'supprimer'; pn.long = L == null ? '' : frNum(l2);
  const pg = copie(P.p); if (L != null) pg.long = frNum(l1);
  if (stable(Nn.p, []) !== stable(pn, [])) f('p de la partie neuve ' + JSON.stringify(Nn.p) + ', au lieu de ' + JSON.stringify(pn));
  if (stable(Gd.p, []) !== stable(pg, []) || JSON.stringify(Gd.lab) !== JSON.stringify(P.lab) || Gd.coupeDe !== P.coupeDe) f('partie gardée : p, lab ou coupeDe changés (S7, S9)');
  if (r.longueurs !== (L != null)) f('longueurs: ' + r.longueurs + ', L = ' + P.p.long);
  if (L != null){ st.avecL++; if (Math.abs(numFr(Gd.p.long) + numFr(Nn.p.long) - L) > 1e-9) f('l1 + l2 ≠ L'); }
  /* sommets (S7) : ordre du dessin gardé, le sommet k en deux objets tenus par le raccord */
  const Pv = P.v.map(q => copie(q)); if (pied) Pv.splice(k, 0, {x: X.x, y: X.y, a: null});
  const vg = c === 1 ? Pv.slice(k) : Pv.slice(0, k + 1), vn = c === 1 ? Pv.slice(0, k + 1) : Pv.slice(k), kg = c === 1 ? 0 : k, kn = c === 1 ? k : 0;
  const sv = (v, kk) => v.map((q, i) => i === kk ? JSON.stringify([q.x, q.y]) : JSON.stringify(q)).join(';');
  if (sv(Gd.v, kg) !== sv(vg, kg) || sv(Nn.v, kn) !== sv(vn, kn)) f('sommets des parties (S7)');
  if (Gd.v[kg] === Nn.v[kn] || Gd.v[kg].a !== X.id || Nn.v[kn].a !== X.id || Gd.v[kg].x !== X.x || Gd.v[kg].y !== X.y) f('sommet de coupe : deux objets tenus par le raccord (S7)');
  if (Math.hypot(X.x - xp.x, X.y - xp.y) > 1e-9) f('raccord hors du point de coupe');
  /* point de coupe (S5, S21) */
  if (exist){
    if (X.id !== ow.id) f('le sommet tenu par ' + ow.id + ' reçoit un autre raccord (S21)');
    const okc = ow.coupe == null ? JSON.stringify(X.coupe) === JSON.stringify([id, Nn.id]) : JSON.stringify(paires(X)) === JSON.stringify(paires(ow).concat([[id, Nn.id]]));
    if (!okc || X.ins !== ow.ins) f('paire de l\'objet ' + ow.id + ' : ' + JSON.stringify(X.coupe) + ' (S5)');
    st.surObjet++;
  } else {
    if (idxA[X.id] || dc.el[dc.el.length - 1] !== X || X.k !== 'pt' || X.t !== 'jonction' || X.auto !== true || JSON.stringify(X.lab) !== '{"off":true}'
      || stable(X.p, []) !== stable(V.defautsPt('jonction'), []) || JSON.stringify(X.coupe) !== JSON.stringify([id, Nn.id]) || (pied ? X.ins !== id : 'ins' in X))
      f('raccord neuf : ' + JSON.stringify(X) + ' (S5)');
    neufs.add(X.id); st.neufs++; if (pied) st.ins++;
  }
  /* recoupe (S22) : le bout du tuyau qui passe à la partie neuve, tenu par un point de coupe qui le nomme : paires et ins réécrits */
  const bout = P.v[c === 1 ? 0 : P.v.length - 1], Y = bout.a ? idxA[bout.a] : null, reecrit = !!(Y && Y.k === 'pt' && P.v.filter(q => q.a === Y.id).length === 1 && paires(Y).some(q => q.indexOf(id) >= 0));
  if (reecrit){
    st.reecritures++;
    const py = paires(Y).map(q => q.map(s => s === id ? Nn.id : s)), Yd = idx[Y.id];
    if (JSON.stringify(paires(Yd)) !== JSON.stringify(py) || (Y.ins === id ? Yd.ins !== Nn.id : Yd.ins !== Y.ins)) f('recoupe : paires ou ins du point ' + Y.id + ' non réécrits (S22)');
  }
  /* rien d'autre d'écrit (S8) */
  avant.el.forEach(e => { if (e.id === id) return; const e2 = idx[e.id];
    if (!e2) f('élément ' + e.id + ' disparu');
    else if ((exist && e.id === ow.id) || (reecrit && e.id === Y.id) ? sansMarques(e2) !== sansMarques(e) : JSON.stringify(e2) !== JSON.stringify(e)) f('élément ' + e.id + ' changé (S8)'); });
  if (dc.el.length !== avant.el.length + (exist ? 1 : 2)) f('nombre d\'éléments');
  const hors = d => JSON.stringify(Object.assign({}, d, {el: null}));
  if (hors(dc) !== hors(avant)) f('dossier changé hors de doc.el (decisions, anomManu, plans…) (S8)');
  /* oracle : sommet libre là où la coupe en ajoute un (sur le segment du tuyau d'origine qui le porte) */
  if (pied){
    const io = V.indexDoc(ora.d), Q = V.lignePts(ora.Po, io); let b = null;
    for (let i = 1; i < Q.length; i++){ const q = proj(X, Q[i - 1], Q[i]); if (q.t > 1e-9 && q.t < 1 - 1e-9 && (!b || q.d < b.d)) b = {i, d: q.d}; }
    if (!b || b.d > 1e-6) f('oracle : segment du point de coupe introuvable'); else ora.Po.v.splice(b.i, 0, {x: X.x, y: X.y, a: null});
  }
  st.coupes++; st.cotes[c]++;
  return {r};
}

/* ---------- comparaison avec l'oracle ---------- */
/* raccords de passage d'une chaîne (S15) : un raccord 'jonction' qui n'est pas un nœud prend le réseau de la pièce virtuelle qui le
   contient (sauf sur un drain d'infiltration, sans pièces) ; rend ceux qui existent aussi dans l'oracle (leur resPt y diffère) */
function s15De(an, neufs, ko){
  const s = new Set(); if (!an || !an.chaines) return s;
  Object.keys(an.chaines).forEach(ref => an.chaines[ref].raccords.forEach(x => {
    const o = an.objs[x], lv = an.lignes[ref]; if (!o || o.t !== 'jonction' || (an.adj[x] || []).length || !lv || V.drainDe(lv) === 'infiltration') return;
    const jx = lv.v.findIndex(q => q.a === x), p = an.pieces.find(q => q.l === lv && !q.col && q.i0 < jx && jx < q.i1);
    if (!p){ ko.push('S15 : pièce du raccord ' + x + ' introuvable'); return; }
    if (an.resPt[x] !== V.resMorceau(p, an)) ko.push('S15 : resPt du raccord ' + x + ' = ' + an.resPt[x] + ', réseau de sa pièce ' + V.resMorceau(p, an));
    if (neufs.has(x)) st.s15Neufs++; else { s.add(x); st.s15++; }
  }));
  return s;
}
/* an.chaines et an.partDe (S14) : parties, raccords, bornes dans le tracé virtuel, longueur (somme des parties, arrondie à 1e-6) ; la p du
   tracé virtuel est celle de sa référence (S12), longueur comprise */
function chainesOk(an, ko){
  if (!an.chaines) return;
  Object.keys(an.chaines).forEach(ref => {
    const c = an.chaines[ref], lv = an.lignes[ref];
    if (!lv || lv.chaine !== true || c.ref !== ref || lv.parts.map(q => q.id).join() !== c.parts.join() || c.parts.length !== c.raccords.length + 1) { ko.push('an.chaines[' + ref + '] incohérent (S14)'); return; }
    if (!lv.p || lv.p.long !== an.longs[ref]) ko.push('p.long du tracé virtuel ' + ref + ' : ' + JSON.stringify(lv.p && lv.p.long) + ', celle de la référence attendue (S12)');
    let tot = 0, lis = true;
    lv.parts.forEach((q, i) => {
      const pd = an.partDe[q.id]; if (!pd || pd.ref !== ref || pd.j0 !== q.j0 || pd.j1 !== q.j1 || pd.rev !== q.rev) ko.push('an.partDe[' + q.id + '] incohérent (S14)');
      if (i && q.j0 !== lv.parts[i - 1].j1) ko.push('parties non bout à bout dans le tracé virtuel');
      if (i < c.raccords.length && lv.v[q.j1].a !== c.raccords[i]) ko.push('raccord ' + c.raccords[i] + ' hors de la jonction des parties');
    });
    if (lv.parts[0].j0 !== 0 || lv.parts[lv.parts.length - 1].j1 !== lv.v.length - 1) ko.push('bornes du tracé virtuel');
    c.parts.forEach(id => { const x = numFr(an.longs[id]); if (x == null) lis = false; else tot += x; });
    if (c.long !== (lis ? Math.round(tot * 1e6) / 1e6 : null)) ko.push('long de la chaîne ' + c.long + ' (S14)');
  });
}
function comparer(dC, dO, mode, neufs, ko){
  const ac = V.analyser(copie(dC), mode), ao = V.analyser(copie(dO), mode);
  ac.longs = {}; dC.el.forEach(e => { if (e.k === 'ln') ac.longs[e.id] = e.p && e.p.long; });
  [ac, ac.ref].forEach(a => { if (a) { a.longs = ac.longs; chainesOk(a, ko); } });
  delete ac.longs; if (ac.ref) delete ac.ref.longs;
  if ('chaines' in ao || 'partDe' in ao) ko.push('oracle avec chaines ou partDe');
  /* longueur de chaque chaîne (S14) : celle du tuyau d'avant la coupe (même id dans l'oracle), lue comme num() ; null si elle est
     illisible ou absente. La p.long du tracé virtuel, celle de sa seule référence (S12), sort de la comparaison (sansLong) */
  const sansLong = new Set();
  [[ac, ao], [ac.ref, ao.ref]].forEach(([a, o]) => { if (a && a.chaines) Object.keys(a.chaines).forEach(ref => {
    sansLong.add(ref);
    const lo = o && o.lignes[ref], att = lo ? numFr(lo.p && lo.p.long) : undefined;
    if (a.chaines[ref].long !== att) ko.push(mode + ' : longueur de la chaîne ' + ref + ' ' + a.chaines[ref].long + ', ' + att + ' attendu (S14)');
    else if (att != null) st.longs++;
  }); });
  const s15 = s15De(ac, neufs, ko), s15r = s15De(ac.ref, neufs, ko);
  const sc = signature(V, dC, ac, true), so = signature(V, dO, ao, true);
  if (sc !== so) ko.push(mode + ' : signature ' + ou(sc, so));
  const cc = stable((x => ({rows: x.rows, epRecup: x.epRecup, sansCote: x.sansCote, methodes: x.methodes}))(V.constatDeduit(copie(dC), ac)), []);
  const co = stable((x => ({rows: x.rows, epRecup: x.epRecup, sansCote: x.sansCote, methodes: x.methodes}))(V.constatDeduit(copie(dO), ao)), []);
  if (cc !== co) ko.push(mode + ' : constat déduit ' + ou(cc, co));
  const etq = an => Object.keys(an.objs).sort().filter(id => !neufs.has(id)).map(id => id + '=' + V.texteEtiquette(an.objs[id], an)).join(' ; ');
  if (etq(ac) !== etq(ao)) ko.push(mode + ' : étiquettes ' + ou(etq(ac), etq(ao)));
  neufs.forEach(id => { if (ac.objs[id] && V.texteEtiquette(ac.objs[id], ac) !== '') ko.push('étiquette du raccord neuf non vide'); });
  const kc = canon(Object.assign({}, ac, {ref: undefined}), neufs, s15, sansLong) + (ac.ref ? ' ref:' + canon(ac.ref, neufs, s15r, sansLong) : '');
  const ko2 = canon(Object.assign({}, ao, {ref: undefined}), neufs, s15, sansLong) + (ao.ref ? ' ref:' + canon(ao.ref, neufs, s15r, sansLong) : '');
  if (kc !== ko2) ko.push(mode + ' : résultat d\'analyser ' + ou(kc, ko2));
  st.comparaisons++;
}
/* avant-projet après un retrait (S16) : la partie « À supprimer » absente, le point de coupe nœud au bout de la partie gardée, sans chaîne */
function structure(dC, coupes, ko){
  const an = V.analyser(copie(dC), 'avp');
  coupes.forEach(c => {
    const N2 = c.r.neuve, G2 = c.r.garde, X = c.r.raccord;
    if (N2.p.st === 'supprimer' && an.lignes[N2.id]) ko.push('avant-projet : partie retirée ' + N2.id + ' encore analysée');
    if (coupes.length === 1){
      if (!an.lignes[G2.id] || an.lignes[G2.id].chaine || an.chaines || an.partDe) ko.push('avant-projet : chaîne après un retrait (S16)');
      if (!an.objs[X.id] || !(an.adj[X.id] || []).length) ko.push('avant-projet : point de coupe pas nœud (S16)');
    }
  });
  st.structures++;
  return an;
}
/* mise à jour du dossier (S55) : ext synchronisé sur l'oracle, comme dossier() d'aleatoire.js, plus un enregistrement posé sur le tuyau */
function synchro(d, ext, cpt){
  const ops = V.reconcilier(copie(d), null, ext);
  ops.retirer.forEach(id => { const i = ext.findIndex(r => r.id === id); if (i >= 0) ext.splice(i, 1); });
  ops.maj.forEach(m => { const r = ext.find(x => x.id === m.id); if (r) Object.assign(r, m.champs); });
  ops.creer.forEach(c => { ext.push(Object.assign({id: c.id || ('r' + (++cpt.k)), createdAt: '2026-11-06'}, c)); });
  return ops.creer.length + ops.maj.length + ops.retirer.length;
}
function dossierOk(dO, dC, id, ko){
  const ext = [], cpt = {k: 0};
  synchro(dO, ext, cpt); synchro(dO, ext, cpt);
  ext.push({id: 'rP', createdAt: '2026-11-06', reseau: 'EU', observation: 'Anomalie fictive sur le tuyau', preconisation: 'Préconisation fictive', nc: true, installation: '', categorie: 'autre', croquis: {objId: id}});
  synchro(dO, ext, cpt);
  if (synchro(dO, ext, cpt)) { ko.push('oracle : dossier instable'); return; }
  const ops = V.reconcilier(copie(dC), null, ext);
  if (ops.creer.length + ops.maj.length + ops.retirer.length) ko.push('reconcilier après la coupe : ' + JSON.stringify({creer: ops.creer.length, maj: ops.maj, retirer: ops.retirer}));
  st.dossiers++;
}

/* ---------- variantes (lieux de coupe) sur un croquis tiré ---------- */
const LIEUX = ['milieu', 'libre', 'pres', 'plus', 'ouvrage', 'noeud', 'passage', 'zone', 'tenu', 'troisieme', 'recoupe', 'recoupeN'];
const OUVRAGES = ['regard', 'boite', 'fosse', 'te', 'regard_pub', 'clapet', 'pr', 'puisard', 'test'];
const tirage = (g, j, s) => { let a = (g * 2654435761 + j * 40503 + (s || 0) * 9973) >>> 0; a = Math.imul(a ^ (a >>> 15), 2246822507) >>> 0; return ((a ^ (a >>> 13)) >>> 0) / 4294967296; };
function segMilieu(d, l, r){
  const P = V.lignePts(l, V.indexDoc(d)), segs = [];
  for (let i = 1; i < P.length; i++) if (Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y) >= .05) segs.push(i);
  if (!segs.length) return null;
  const i = segs[Math.floor(r * segs.length) % segs.length], t = .3 + .4 * ((r * 13) % 1);
  return {i, x: P[i - 1].x + t * (P[i].x - P[i - 1].x), y: P[i - 1].y + t * (P[i].y - P[i - 1].y)};
}
const libres = l => l.v.map((q, i) => i).filter(i => i > 0 && i < l.v.length - 1 && !l.v[i].a);
const tenus = l => l.v.map((q, i) => i).filter(i => i > 0 && i < l.v.length - 1 && l.v[i].a);
/* rend {d0 (croquis préparé), id, o, lieu, zone (sommet détaché dans l'oracle), suite (troisième tracé, recoupe)} ou null */
function preparer(d, lieu, g, j, cote){
  const d0 = copie(d), r = tirage(g, j);
  d0.anomManu = [{id: 'm1', objId: null, reseau: 'EU', obs: 'Anomalie fictive', preco: '', nc: true, st: 'retenue'}];
  d0.decisions = {'cle:fictive': {st: 'ecartee'}}; d0.plans = {avp: {lab: {}}};
  let cands = d0.el.filter(e => e.k === 'ln' && e.t === 'tr' && e.v.length >= 2 && e.p.st !== 'projet' && e.p.st !== 'supprimer');
  if (lieu === 'libre' && cands.some(l => libres(l).length)) cands = cands.filter(l => libres(l).length);
  if (lieu === 'tenu'){ if (cands.some(l => tenus(l).length)) cands = cands.filter(l => tenus(l).length); else lieu = 'ouvrage'; }
  if (!cands.length) return null;
  const drains = cands.filter(l => V.drainDe(l)), pref = (g + j) % 4 === 0 && drains.length ? drains : cands, P = pref[Math.floor(r * pref.length)];
  if ((g + j) % 7 === 3) { P.p.st = 'presume'; st.presumes++; }
  /* longueur mesurée (S9, S14), tirée à part : lisible, au cm, un cas sur deux ; illisible, un sur dix */
  const tl = tirage(g, j, 3); if (tl < .5) P.p.long = frNum(Math.round(5 + tirage(g, j, 4) * 4000) / 100); else if (tl < .6) P.p.long = 'env. 12';
  d0.anomManu[0].objId = P.id; d0.plans.avp.lab[P.id] = {dx: 1, dy: -1};
  const cas = {d0, id: P.id, lieu, o: null, zone: null, suite: null};
  const m = segMilieu(d0, P, tirage(g, j, 1)), ins = (a, x) => { P.v.splice(m.i, 0, {x: m.x, y: m.y, a}); if (x) d0.el.push(x); return m.i; };
  if ((lieu === 'libre' && !libres(P).length) || ((lieu === 'zone' || lieu === 'pres') && !libres(P).length && !m)) lieu = cas.lieu = 'plus';
  if (!m && ['milieu', 'plus', 'ouvrage', 'noeud', 'passage', 'troisieme', 'recoupe', 'recoupeN'].indexOf(lieu) >= 0) return null;
  switch (lieu){
    case 'milieu': case 'troisieme': case 'recoupe': case 'recoupeN': {
      /* point touché un peu à côté du tuyau (le pied est sur le segment) */
      const P2 = V.lignePts(P, V.indexDoc(d0)), a = P2[m.i - 1], b = P2[m.i], L = Math.hypot(b.x - a.x, b.y - a.y), e = j % 2 ? .03 : 0;
      cas.o = {seg: {x: m.x - e * (b.y - a.y) / L, y: m.y + e * (b.x - a.x) / L}, cote: lieu === 'recoupeN' ? 0 : cote};
      if (lieu === 'troisieme') cas.suite = 'troisieme'; if (lieu === 'recoupe' || lieu === 'recoupeN') cas.suite = lieu; break;
    }
    case 'libre': { const ks = libres(P); cas.o = {som: ks[Math.floor(r * ks.length)], cote}; break; }
    case 'plus': cas.o = {som: ins(null), cote}; break;
    case 'pres': {
      const ks = libres(P).length ? libres(P) : tenus(P).length ? tenus(P) : [ins(null)], k = ks[Math.floor(r * ks.length)], Q = V.lignePts(P, V.indexDoc(d0));
      const a = Q[k], b = Q[k + 1], L = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      cas.o = {seg: {x: a.x + .006 * (b.x - a.x) / L - .002 * (b.y - a.y) / L, y: a.y + .006 * (b.y - a.y) / L + .002 * (b.x - a.x) / L}, cote}; break;
    }
    case 'ouvrage': {
      const t = OUVRAGES[(g + j) % OUVRAGES.length], p = Object.assign(V.defautsPt(t), {st: 'existant'}); if (t === 'boite') p.res = g % 2 ? 'EU' : '';
      cas.o = {som: ins('Rc', {id: 'Rc', k: 'pt', t, x: m.x, y: m.y, p, lab: {off: true}}), cote}; break;
    }
    case 'noeud': case 'passage': {
      /* raccord nœud : un autre tracé existant y finit ; raccord de passage : un tracé « Projet » y finit (outil Projet), ou raccord posé
         à la main sans autre tracé */
      const main = lieu === 'passage' && (g + j) % 2 === 1;
      cas.o = {som: ins('Jc', {id: 'Jc', k: 'pt', t: 'jonction', x: m.x, y: m.y, p: V.defautsPt('jonction'), lab: {off: true}, auto: !main}), cote};
      if (!main) d0.el.push({id: 'Bc', k: 'ln', t: 'tr', v: [{x: m.x, y: m.y, a: 'Jc'}, {x: m.x + 1.3, y: m.y - .9, a: null}],
        p: {res: g % 3 === 1 ? 'EP' : '', st: lieu === 'noeud' ? 'existant' : 'projet', sens: 0, obs: ''}, lab: {off: true}});
      break;
    }
    case 'zone': {
      const ks = libres(P), k = ks.length ? ks[Math.floor(r * ks.length)] : ins(null), q = V.lignePts(P, V.indexDoc(d0))[k];
      d0.el.push({id: 'Zc', k: 'pt', t: 'zone', x: q.x, y: q.y, p: V.defautsPt('zone'), lab: {off: true}}); P.v[k].a = 'Zc'; P.v[k].x = q.x; P.v[k].y = q.y;
      cas.o = {som: k, cote}; cas.zone = k; break;
    }
    case 'tenu': { const ks = tenus(P); cas.o = {som: ks[Math.floor(r * ks.length)], cote}; break; }
  }
  return cas;
}
function traiter(d, g, j, avp, spec){
  /* lieu et côtés tirés à part (pas de lien entre eux ni avec la parité de la graine) */
  const cote = Math.floor(tirage(g, j, 6) * 3), cote2 = Math.floor(tirage(g, j, 7) * 3), cas = preparer(d, LIEUX[Math.floor(tirage(g, j, 5) * LIEUX.length)], g, j, cote);
  if (!cas){ st.sautes++; return; }
  st.cas++; const pl = parLieu[cas.lieu] = parLieu[cas.lieu] || {cas: 0, ecarts: 0}; pl.cas++;
  const dc = copie(cas.d0), dor = copie(cas.d0), io = V.indexDoc(dor), ora = {d: dor, Po: io[cas.id]}, neufs = new Set(), ko = [], coupes = [];
  if (cas.zone != null) ora.Po.v[cas.zone].a = null;
  const lieuDe = 'graine ' + g + ' ' + cas.lieu + ' côté ' + cas.o.cote + ' ';
  const P0 = V.indexDoc(dc)[cas.id], dr = V.drainDe(P0);
  const c1 = coupeVerifiee(dc, cas.id, cas.o, ora, ko, neufs);
  if (c1 && c1.r){ coupes.push(c1); if (dr) st.drains[dr]++; }
  if (c1 && c1.r && cas.suite === 'troisieme'){
    /* troisième tracé tiré du point de coupe (D5 : on contracte quand même) ; l'oracle a un raccord de même id sur le tuyau d'origine */
    const X = c1.r.raccord, T3 = {id: 'T3c', k: 'ln', t: 'tr', v: [{x: X.x, y: X.y, a: X.id}, {x: X.x + .9, y: X.y + 1.1, a: null}],
      p: {res: '', st: (g + j) % 2 ? 'existant' : 'projet', sens: 0, obs: ''}, lab: {off: true}};
    dc.el.push(T3); dor.el.push({id: X.id, k: 'pt', t: 'jonction', x: X.x, y: X.y, p: copie(X.p), lab: {off: true}, auto: true}, copie(T3));
    ora.Po.v.forEach(q => { if (q.x === X.x && q.y === X.y && !q.a) q.a = X.id; }); neufs.delete(X.id); st.troisiemes++;
  }
  if (c1 && c1.r && (cas.suite === 'recoupe' || cas.suite === 'recoupeN')){
    /* recoupe : la partie gardée (ou la partie neuve, existante au côté 0) se coupe comme un tuyau entier (S22) */
    const Q = cas.suite === 'recoupe' ? c1.r.garde : c1.r.neuve, m2 = segMilieu(dc, Q, tirage(g, j, 2));
    if (cas.suite === 'recoupe' && c1.r.neuve.p.st === 'supprimer'){
      const av = JSON.stringify(dc), rr = V.couper(dc, c1.r.neuve.id, {som: 1, cote: 0});
      if (!rr || rr.ok || rr.code !== 'statut' || rr.msg !== MSG_SUPPR || JSON.stringify(dc) !== av) ko.push('partie « À supprimer » recoupée : ' + JSON.stringify(rr)); else st.refusStatut++;
    }
    if (m2){ const c2 = coupeVerifiee(dc, Q.id, {seg: {x: m2.x, y: m2.y}, cote: cote2}, ora, ko, neufs); if (c2 && c2.r){ coupes.push(c2); st.recoupes++; } }
  }
  if (ko.length || !coupes.length){ if (ko.length){ st.ecarts++; pl.ecarts++; note('coupe', lieuDe + ko.join(' ; ') + '\n      ' + G.fmt(spec)); } return; }
  /* cinq ordres de doc.el, et les mêmes pour l'oracle (sans les parties ni le raccord neuf) */
  const lns = dc.el.filter(e => e.k === 'ln'), pts = dc.el.filter(e => e.k !== 'ln'), idxOr = V.indexDoc(dor);
  const ordres = [dc.el, pts.concat(lns.slice().reverse()), pts.concat(melange(lns, g)), pts.concat(melange(lns, g + 1)), pts.concat(melange(lns, g + 2))];
  const retrait = coupes.some(c => c.r.neuve.p.st === 'supprimer');
  try {
    ordres.forEach((el, oi) => {
      const dC = Object.assign({}, dc, {el}), dO = Object.assign({}, dor, {el: el.map(e => idxOr[e.id]).filter(Boolean)});
      comparer(dC, dO, 'edl', neufs, ko);
      if (avp){ if (retrait) structure(dC, coupes, ko); else comparer(dC, dO, 'avp', neufs, ko); }
      if (ko.length) throw new Error('ordre ' + oi);
    });
  } catch (e){ if (!ko.length){ st.exceptions++; ko.push('exception : ' + e.message + ' ' + (e.stack || '').split('\n')[1]); } }
  if (!ko.length) try { dossierOk(dor, dc, cas.id, ko); } catch (e){ st.exceptions++; ko.push('exception (dossier) : ' + e.message + ' ' + (e.stack || '').split('\n')[1]); }
  /* avant-projet après un retrait : un tuyau projeté qui part du point de coupe vers un exutoire projeté ne laisse aucune source de plus
     sans exutoire (S16, D17) ; les sources qu'il relève sont comptées */
  if (!ko.length && avp && coupes.length === 1 && retrait){
    try {
      const X = coupes[0].r.raccord, sans = d2 => { const an = V.analyser(copie(d2), 'avp'); return Object.keys(an.resObj).filter(id => an.resObj[id].etat === 'sansexu').length; };
      const d2 = copie(dc); d2.el.push({id: 'Xm', k: 'pt', t: 'milieu', x: X.x + 1.5, y: X.y - 2, p: Object.assign(V.defautsPt('milieu'), {st: 'projet'}), lab: {off: true}},
        {id: 'Tp', k: 'ln', t: 'tr', v: [{x: X.x, y: X.y, a: X.id}, {x: X.x + 1.5, y: X.y - 2, a: 'Xm'}], p: {res: '', st: 'projet', sens: 0, obs: ''}, lab: {off: true}});
      const a = sans(dc), b = sans(d2); if (b > a) { st.leveesKo++; ko.push('tuyau projeté depuis le point de coupe : ' + (b - a) + ' sources de plus sans exutoire'); } else st.levees += a - b;
    } catch (e){ st.exceptions++; ko.push('exception (tuyau projeté) : ' + e.message); }
  }
  if (ko.length){ st.ecarts++; pl.ecarts++; note('écart avec l\'oracle', lieuDe + ko.slice(0, 3).join(' ; ')); }
  /* --contre : le croquis coupé (une coupe, parfois suivie d'une recoupe) analysé par l'autre version, à l'état des lieux (défaut
     reproduit : signature différente de l'oracle) ; l'avant-projet compté à part, et seulement sans retrait (après un retrait, il diffère
     de l'oracle par construction, S16) */
  if (Vc){
    (avp && !retrait ? ['edl', 'avp'] : ['edl']).forEach(mode => {
      try {
        const ac = Vc.analyser(copie(dc), mode), ao = Vc.analyser(copie(dor), mode), a = signature(Vc, dc, ac, true), b = signature(Vc, dor, ao, true);
        if (mode === 'avp'){ st.contreAvp++; if (a !== b) st.contreAvpEcarts++; return; }
        st.contre++; if (a !== b){ st.contreEcarts++; if (a.slice(0, a.lastIndexOf(' | ')) !== b.slice(0, b.lastIndexOf(' | '))) st.contreEcartsHorsFleches++; }
      } catch (e){ st.contreExceptions++; note('exception (--contre)', lieuDe + mode + ' : ' + e.message); }
    });
  }
}

/* ---------- cas construits ---------- */
const P5 = (st0, v, props) => ['P', 'tr', 'EU', st0 || '', v, 0, props];
/* refus (S20) : codes, messages, dossier inchangé */
(function(){
  const d = doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}], ['Rp', 'regard', 4, 5, {st: 'projet'}], ['Rs', 'regard', 6, 5, {st: 'supprimer'}], ['Rd', 'regard', 8, 5]],
    l: [P5('', ['S', [0, 5], 'E']), ['C', 'col', 'EU', '', [[-5, -2], [5, -2]], 0], ['Lm', 'lim', '', '', [[-5, 12], [5, 12]], 0], ['Es', 'esc', '', '', [[-5, 14], [-3, 14]], 0],
      ['Pp', 'tr', 'EU', 'projet', [[1, 1], [1, 3], [1, 4]], 0], ['Ps', 'tr', 'EU', 'supprimer', [[2, 1], [2, 3], [2, 4]], 0],
      ['Po', 'tr', 'EU', '', [[3, 1], 'Rp', 'Rs', [9, 1]], 0], ['Pc', 'tr', '', '', [[10, 0], [10.005, 0], [13, 0]], 0],
      ['Pd', 'tr', '', '', [[7, 1], 'Rd', [9, 7], [7, 8], 'Rd'], 0]]});
  const essais = [['absent', 'inconnu', {som: 1, cote: 0}], ['absent', 'S', {som: 1, cote: 0}], ['type', 'C', {som: 1, cote: 0}], ['type', 'Lm', {som: 1, cote: 0}],
    ['type', 'Es', {som: 1, cote: 0}], ['statut', 'Pp', {som: 1, cote: 0}], ['statut', 'Ps', {som: 1, cote: 2}],
    ['cote', 'P', {som: 1, cote: 3}], ['cote', 'P', {som: 1}], ['cote', 'P', {som: 1, cote: '1'}], ['point', 'P', {cote: 0}], ['point', 'P', {som: 7, cote: 0}],
    ['point', 'P', {som: 1.5, cote: 0}], ['point', 'P', {seg: {x: NaN, y: 3}, cote: 0}], ['bout', 'P', {som: 0, cote: 0}], ['bout', 'P', {som: 2, cote: 1}],
    ['bout', 'P', {seg: {x: .004, y: .006}, cote: 2}], ['ouvrage', 'Po', {som: 1, cote: 0}], ['ouvrage', 'Po', {seg: {x: 6.003, y: 5.2}, cote: 2}],
    ['court', 'Pc', {som: 1, cote: 0}], ['double', 'Pd', {som: 1, cote: 2}], ['double', 'Pd', {seg: {x: 8.0027, y: 5.0054}, cote: 0}]];
  const vus = {};
  essais.forEach(([code, id, o]) => {
    const dd = copie(d), av = JSON.stringify(dd); let r;
    try { r = V.couper(dd, id, o); } catch (e){ r = {exception: e.message}; }
    const msg = code === 'statut' && id === 'Ps' ? MSG_SUPPR : MSG[code];
    if (R.ok(r && r.ok === false && r.code === code && r.msg === msg && JSON.stringify(dd) === av, 'refus « ' + code + ' » (' + id + ' ' + JSON.stringify(o) + ') : ' + (r && r.msg) + ', dossier inchangé')) vus[code] = true;
  });
  R.ok(Object.keys(MSG).every(c => vus[c]), 'chaque refus de S20 essayé (' + Object.keys(vus).join(', ') + ')');
  const dd = copie(d); dd.el.find(e => e.id === 'P').p.st = 'presume';
  const r = V.couper(dd, 'P', {som: 1, cote: 0}), r2 = V.couper(copie(d), 'P', {seg: {x: .3, y: 7}, cote: 1});
  R.ok(r.ok && r.neuve.p.st === 'presume' && r2.ok && r2.raccord.ins === 'P', 'un tronçon présumé se coupe ; au milieu d\'un segment, le raccord neuf est marqué ins');
})();
/* longueur au prorata (S9) */
(function(){
  const essai = (L, cote) => { const d = doc({o: [], l: [P5('', [[0, 0], [3, 0], [3, 4]], L === undefined ? undefined : {long: L})]}), r = V.couper(d, 'P', {som: 1, cote}); return r.ok ? [r.garde.p.long, r.neuve.p.long, r.longueurs] : r.code; };
  R.ok(JSON.stringify(essai('12,35', 2)) === '["5,29","7,06",true]', 'prorata côté 2 : 12,35 m → 5,29 + 7,06 (' + JSON.stringify(essai('12,35', 2)) + ')');
  R.ok(JSON.stringify(essai('12,35', 1)) === '["7,06","5,29",true]', 'prorata côté 1 : la partie gardée est celle du dernier sommet (' + JSON.stringify(essai('12,35', 1)) + ')');
  R.ok(JSON.stringify(essai('12.35', 0)) === '["5,29","7,06",true]', 'L lue avec un point, écrite avec une virgule');
  R.ok(JSON.stringify(essai('environ 12', 2)) === '["environ 12","",false]' && JSON.stringify(essai('', 2)) === '["","",false]',
    'L illisible ou vide : la partie gardée garde son texte, la neuve reçoit « », longueurs: false');
  const sans = essai(undefined, 2); R.ok(sans[0] === undefined && sans[1] === '' && sans[2] === false, 'sans longueur : rien d\'ajouté à la partie gardée');
  let ok = true, nb = 0;
  for (let i = 1; i <= 400; i++){
    const L = Math.round(tirage(i, 7) * 100000) / 1000, a = 1 + Math.floor(tirage(i, 8) * 9), b = 1 + Math.floor(tirage(i, 9) * 9), cote = i % 3;
    const d = doc({o: [], l: [P5('', [[0, 0], [a, 0], [a, b + .37]], {long: frNum(L)})]}), r = V.couper(d, 'P', {seg: {x: a * tirage(i, 10), y: 0}, cote});
    if (!r.ok) continue; nb++;
    const l1 = numFr(r.garde.p.long), l2 = numFr(r.neuve.p.long), dg = V.longueur(V.lignePts(r.garde, V.indexDoc(d))), dn = V.longueur(V.lignePts(r.neuve, V.indexDoc(d)));
    if (Math.abs(l1 + l2 - L) > 1e-9 || l1 !== Math.round(L * dg / (dg + dn) * 100) / 100 || !/^-?\d+(,\d{1,2})?$/.test(r.garde.p.long)) ok = false;
    /* la chaîne analysée a la longueur L (S14) */
    const an = V.analyser(copie(d), 'edl'); if (!an.chaines || !an.chaines.P || an.chaines.P.long !== L) ok = false;
  }
  R.ok(ok && nb > 300, 'prorata exact sur ' + nb + ' coupes tirées : l1 au cm, l1 + l2 = L ; la chaîne analysée a la longueur L (S14)');
})();
/* longueur de la chaîne (S14) : somme des num(p.long) des parties, arrondie à 1e-6 ; null si une partie est illisible. Sans comparer() :
   la p.long du tracé virtuel est celle de sa référence (S12), pas celle de l'oracle */
(function(){
  const lg = an => an.chaines && an.chaines.P ? an.chaines.P.long : undefined;
  /* WC S (0 ; 9), boîte E (0 ; 0), tuyau de 3,3 m coupé en (0 ; 6), côté 2 : 1,1 + 2,2, dont la somme flottante vaut 3,3000000000000003 */
  const d = doc({o: [['S', 'wc', 0, 9], ['E', 'boite', 0, 0, {res: 'EU'}]], l: [P5('', ['S', 'E'], {long: '3,3'})]}), r = V.couper(d, 'P', {seg: {x: 0, y: 6}, cote: 2});
  const a = lg(V.analyser(copie(d), 'edl'));
  R.ok(r.ok && r.garde.p.long === '1,1' && r.neuve.p.long === '2,2' && a === 3.3, 'longueur de la chaîne : 1,1 + 2,2 = 3,3, arrondie (S14) : ' + a);
  r.neuve.p.long = 'env. 2';
  const b = lg(V.analyser(copie(d), 'edl'));
  R.ok(b === null, 'longueur de la chaîne : partie neuve illisible, null (S14) : ' + b);
  /* tuyau S → (0 ; 7) → (0 ; 5) → E de 12,35 m */
  const base = () => doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}]], l: [P5('', ['S', [0, 7], [0, 5], 'E'], {long: '12,35'})]});
  /* coupé au sommet 2 (côté 0), puis la partie gardée au sommet 1 (côté 2) : trois parties */
  const d3 = base(), r1 = V.couper(d3, 'P', {som: 2, cote: 0}), r2 = V.couper(d3, 'P', {som: 1, cote: 2}), a3 = V.analyser(copie(d3), 'edl');
  R.ok(r1.ok && r2.ok && a3.chaines && a3.chaines.P && a3.chaines.P.parts.length === 3 && lg(a3) === 12.35,
    'longueur de la chaîne : trois parties (' + [r2.garde, r2.neuve, r1.neuve].map(l => l.p.long).join(' + ') + ') = 12,35 (S14) : ' + lg(a3));
  /* coupé au sommet 2 (côté 0) ; la partie gardée, première de la chaîne, rendue illisible, la neuve lisible : null */
  const d4 = base(), r4 = V.couper(d4, 'P', {som: 2, cote: 0}); r4.garde.p.long = 'abc';
  const a4 = V.analyser(copie(d4), 'edl');
  R.ok(r4.ok && numFr(r4.neuve.p.long) != null && a4.chaines && a4.chaines.P && lg(a4) === null, 'longueur de la chaîne : première partie illisible, la seconde lisible, null (S14) : ' + lg(a4));
})();
/* avant-projet après un retrait (S16) : « exutoire non dessiné » tant qu'aucun tuyau projeté ne part du point de coupe */
(function(){
  [2, 1].forEach(cote => {
    const v = cote === 2 ? ['S', [0, 5], 'E'] : ['E', [0, 5], 'S'], d = doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}]], l: [P5('', v)]});
    const r = V.couper(d, 'P', {som: 1, cote}), X = r.raccord;
    const e = V.analyser(copie(d), 'edl'), a = V.analyser(copie(d), 'avp'), ndx = an => an.controles.some(c => c.id === 'S' && /exutoire non dessiné/.test(c.txt));
    R.ok(e.resObj.S.etat === 'ok' && !ndx(e) && e.chaines && a.resObj.S.etat === 'sansexu' && ndx(a) && !a.chaines && !a.lignes[r.neuve.id] && (a.adj[X.id] || []).length === 1,
      'côté ' + cote + ' : état des lieux comme le tuyau entier ; avant-projet sans la partie retirée, point de coupe nœud, « exutoire non dessiné »');
    d.el.push({id: 'Tp', k: 'ln', t: 'tr', v: [{x: X.x, y: X.y, a: X.id}, {x: 0, y: 0, a: 'E'}], p: {res: 'EU', st: 'projet', sens: 0, obs: ''}, lab: {off: true}});
    const a2 = V.analyser(copie(d), 'avp');
    R.ok(a2.resObj.S.etat === 'ok' && !ndx(a2), 'côté ' + cote + ' : un tuyau « Projet » parti du point de coupe lève « exutoire non dessiné » (D17)');
  });
})();
/* liens et chaînes (S11, S12) : sens, réseau, genre de drain, bout réclamé deux fois, boucle, point de coupe inactif, référence ; seuil de
   1 cm (S19) */
(function(){
  /* WC S → (0,7) → (0,5) → boîte E ; t : un ouvrage de ce type en (0,5), sur le tuyau */
  const base = (props, t) => doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}]].concat(t ? [['R', t, 0, 5]] : []),
    l: [P5('', ['S', [0, 7], t ? 'R' : [0, 5], 'E'], props)]});
  /* coupe au sommet 2 (côté 0), puis mod(d, r) ; analyse de l'état des lieux */
  const essai = (props, mod, t) => { const d = base(props, t), r = V.couper(d, 'P', {som: 2, cote: 0}); if (mod) mod(d, r); return {d, r, an: V.analyser(copie(d), 'edl')}; };
  /* comparaison à l'oracle, le tuyau d'origine (modO : même retouche que le dossier coupé) */
  const egal = (x, props, t, nom, modO) => { const o = base(props, t), ko = []; if (modO) modO(o);
    comparer(x.d, o, 'edl', new Set(x.r.raccord.t === 'jonction' ? [x.r.raccord.id] : []), ko); R.ok(!ko.length, nom + (ko.length ? ' (' + ko[0].slice(0, 300) + ')' : '')); };
  let x = essai({sens: 1});
  R.ok(x.an.chaines && x.an.chaines.P && x.an.partDe[x.r.neuve.id].rev === false, 'tuyau orienté coupé : une chaîne, partie neuve dans le sens du dessin');
  egal(x, {sens: 1}, null, 'tuyau orienté coupé : analyse du tuyau entier');
  const inv = (sens) => (d, r) => { r.neuve.v.reverse(); r.neuve.p.sens = sens; };
  x = essai({sens: 1}, inv(-1));
  R.ok(x.an.chaines && x.an.partDe[x.r.neuve.id].rev === true && x.an.partDe[x.r.neuve.id].j0 === 2, 'partie neuve dessinée à l\'envers, sens contraire : retournée dans la chaîne (rev)');
  egal(x, {sens: 1}, null, 'partie retournée : analyse du tuyau entier');
  [['partie à l\'envers, même sens', {sens: 1}, inv(1)], ['sens indiqué d\'un seul côté', {sens: 1}, (d, r) => { r.neuve.p.sens = 0; }],
   ['réseaux différents', {}, (d, r) => { r.neuve.p.res = 'EP'; }], ['genre de drain différent', {}, (d, r) => { r.neuve.p.drain = 'collecte'; }],
   ['paire en double (un bout réclamé deux fois)', {}, (d, r) => { r.raccord.coupe = [['P', r.neuve.id], ['P', r.neuve.id]]; }],
   ['troisième tracé sur le même bout', {}, (d, r) => { d.el.push({id: 'T', k: 'ln', t: 'tr', v: [{x: 0, y: 5, a: r.raccord.id}, {x: 2, y: 5, a: null}], p: {res: 'EU', st: 'existant', sens: 0, obs: ''}, lab: {off: true}});
     r.raccord.coupe = [['P', r.neuve.id], ['P', 'T']]; }],
   ['paire pendante', {}, (d, r) => { r.raccord.coupe = ['P', 'inconnu']; }]].forEach(([nom, props, mod]) => {
    const y = essai(props, mod);
    R.ok(!('chaines' in y.an) && !('partDe' in y.an) && y.an.lignes.P && y.an.lignes[y.r.neuve.id] && !y.an.lignes.P.chaine, 'paire invalide (' + nom + ') : pas de chaîne, deux tracés (S11, S12)');
  });
  /* boucle : deux parties reliées par leurs deux bouts */
  const db = doc({o: [['X1', 'jonction', 4, 0], ['X2', 'jonction', 0, 0]], l: [['A', 'tr', 'EU', '', ['X2', [2, 1], 'X1'], 0], ['B', 'tr', 'EU', '', ['X1', [2, -1], 'X2'], 0]]});
  db.el.find(e => e.id === 'X1').coupe = ['A', 'B']; db.el.find(e => e.id === 'X2').coupe = ['B', 'A'];
  let ab; try { ab = V.analyser(copie(db), 'edl'); } catch (e){ ab = null; }
  R.ok(ab && !ab.chaines && ab.lignes.A && ab.lignes.B, 'chaîne qui boucle : sautée, sans exception (S12, pas 4)');
  /* point de coupe inactif dans le mode (pas 1) : un regard passé « Projet » après la coupe relie encore les parties */
  x = essai({}, (d, r) => { r.raccord.p.st = 'projet'; }, 'regard');
  R.ok(x.r.raccord.id === 'R' && x.an.chaines && !x.an.objs.R, 'point de coupe inactif dans le mode : la chaîne tient (S12, pas 1)');
  egal(x, {}, 'regard', 'point de coupe inactif : analyse du tuyau entier qui le traverse', o => { o.el.find(e => e.id === 'R').p.st = 'projet'; });
  /* référence (pas 5) : sans la partie gardée (supprimée après deux coupes), la plus petite id des parties dont le coupeDe est hors de
     la chaîne ; coupeDe en boucle : la plus petite id */
  const d = base({}), r1 = V.couper(d, 'P', {som: 2, cote: 0}), r2 = V.couper(d, 'P', {som: 1, cote: 0});
  V.ops.supprimerElement(d, 'P');
  const ref = [r1.neuve.id, r2.neuve.id].sort()[0], an = V.analyser(copie(d), 'edl');
  R.ok(r1.ok && r2.ok && an.chaines && Object.keys(an.chaines).join() === ref && an.chaines[ref].parts.join() === [r2.neuve.id, r1.neuve.id].join(),
    'partie gardée supprimée : la plus petite id des parties restantes est la référence (S12, pas 5)');
  const od = doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}]], l: [[ref, 'tr', 'EU', '', [[0, 7], [0, 5], 'E'], 0, {long: ''}]]});
  const ko = []; comparer(d, od, 'edl', new Set([r1.raccord.id]), ko);
  R.ok(!ko.length, 'partie gardée supprimée : analyse du reste du tuyau' + (ko.length ? ' (' + ko[0].slice(0, 300) + ')' : ''));
  x = essai({}, (d2, r) => { d2.el.find(e => e.id === 'P').coupeDe = r.neuve.id; });
  R.ok(x.an.chaines && Object.keys(x.an.chaines).join() === 'P', 'coupeDe en boucle : la plus petite id est la référence');
  /* seuil de 1 cm (S19) : un pied à 0,9 cm d'un sommet prend ce sommet ; à 1,5 cm, un sommet est inséré (ins) */
  const seuil = ecart => V.couper(base({}), 'P', {seg: {x: 0.002, y: 7 - ecart}, cote: 0}), q1 = seuil(.009), q2 = seuil(.015);
  R.ok(q1.ok && q1.raccord.y === 7 && !('ins' in q1.raccord) && q2.ok && Math.abs(q2.raccord.y - 6.985) < 1e-9 && q2.raccord.ins === 'P',
    'seuil de 1 cm : à 0,9 cm, le sommet ; à 1,5 cm, un sommet inséré, marqué ins (S19)');
})();
/* suppression d'un objet apparié (S24) */
(function(){
  const base = t => doc({o: [['S', 'wc', 0, 10], ['R', t, 0, 5], ['E', 'boite', 0, 0, {res: 'EU'}]], l: [P5('', ['S', 'R', 'E'])]});
  const oracle = doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}]], l: [P5('', ['S', [0, 5], 'E'])]});
  ['regard', 'evier', 'test'].forEach((t, i) => {
    const d = base(t), r = V.couper(d, 'P', {som: 1, cote: 2 - i % 2}); if (i === 2) d.el.find(e => e.id === 'R').ins = 'P';
    V.ops.supprimerElement(d, 'R');
    const J = d.el.find(e => e.k === 'pt' && e.t === 'jonction'), Gd = d.el.find(e => e.id === 'P'), Nn = d.el.find(e => e.id === r.neuve.id);
    const ok = !!J && J.auto === true && JSON.stringify(J.coupe) === JSON.stringify(['P', Nn.id]) && (i === 2 ? J.ins === 'P' : !('ins' in J)) && J.x === 0 && J.y === 5
      && [Gd, Nn].every(l => l.v.filter(v => v.a === J.id).length === 1 && (l.v[0].a === J.id || l.v[l.v.length - 1].a === J.id));
    const ko = []; if (ok) { const neufs = new Set([J.id]); comparer(d, oracle, 'edl', neufs, ko); }
    R.ok(ok && !ko.length, t + ' apparié supprimé : un raccord posé d\'office reprend sa paire' + (i === 2 ? ' et sa marque ins' : '') + ', analyse identique à l\'oracle' + (ko.length ? ' (' + ko[0] + ')' : ''));
  });
  /* paire lue hors mode (S24) : ses deux parties existent, sont des 'tr' distincts et tiennent chacune l'objet une seule fois, à un bout ;
     ni réseau, ni genre de drain, ni sens ne comptent. Une source, que la règle des ouvrages de passage ne remplace pas, l'est donc
     aussi quand sa paire ne vaut plus pour l'analyse (S11) ; une partie devenue collecteur rend la paire invalide */
  [['evier', 'réseau de la partie neuve changé', r => { r.neuve.p.res = 'EP'; }, {}, true],
   ['descente', 'sens de la partie neuve contraire', r => { r.neuve.p.sens = -1; }, {sens: 1}, true],
   ['siphon_sol', 'genre de drain de la partie neuve changé', r => { r.neuve.p.drain = 'collecte'; }, {}, true],
   ['evier', 'partie neuve devenue collecteur', r => { r.neuve.t = 'col'; }, {}, false]].forEach(([t, nom, mod, props, pose]) => {
    const d = doc({o: [['S', 'wc', 0, 10], ['R', t, 0, 5], ['E', 'boite', 0, 0, {res: 'EU'}]], l: [P5('', ['S', 'R', 'E'], props)]}), r = V.couper(d, 'P', {som: 1, cote: 0});
    mod(r); const pa = JSON.stringify(d.el.find(e => e.id === 'R').coupe), Nid = r.neuve.id;
    V.ops.supprimerElement(d, 'R');
    const J = d.el.find(e => e.k === 'pt' && e.t === 'jonction'), parts = d.el.filter(e => e.id === 'P' || e.id === Nid);
    const ok = pose ? !!J && J.auto === true && JSON.stringify(J.coupe) === pa && J.x === 0 && J.y === 5 && parts.length === 2
      && parts.every(l => l.v.filter(v => v.a === J.id).length === 1 && (l.v[0].a === J.id || l.v[l.v.length - 1].a === J.id))
      : !J && parts.every(l => l.v.every(v => v.a !== 'R'));
    R.ok(r.ok && ok && !d.el.some(e => e.id === 'R'), t + ' apparié, ' + nom + ' : ' + (pose ? 'paire valide hors mode, un raccord posé d\'office la reprend (S24)' : 'paire invalide, l\'objet n\'est pas remplacé'));
  });
  const d = base('regard'); d.el.find(e => e.id === 'R').coupe = ['P', 'inconnu']; V.ops.supprimerElement(d, 'R');
  R.ok(!d.el.some(e => e.t === 'jonction') && !d.el.find(e => e.id === 'P').v[1].a, 'paire pendante (partie inconnue) : l\'objet supprimé n\'est pas remplacé (comme avant)');
  const d2 = doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}]], l: [P5('', ['S', [0, 5], 'E'])]}), r2 = V.couper(d2, 'P', {som: 1, cote: 0});
  V.ops.supprimerElement(d2, r2.raccord.id);
  R.ok(!d2.el.some(e => e.t === 'jonction') && d2.el.find(e => e.id === 'P').v[1].a == null && d2.el.find(e => e.id === r2.neuve.id).v[0].a == null,
    'raccord de coupe supprimé : les parties sont séparées (comme aujourd\'hui)');
})();

/* ---------- croquis tirés ---------- */
for (let it = 0; it < N; it++){
  const g = S0 + it, avp = g % 3 === 0;
  const spec = G.gen(g, {avp, pLoop: (g % 10) / 10, maxN: 2 + g % 7, maxS: 1 + g % 4, maxC: g % 3, exutoires: EXUS, drains: true, sources: SOURCES, champs: true});
  const d = doc(spec); st.croquis++;
  /* sans marque : ni chaines ni partDe (S17) */
  try { (avp ? ['edl', 'avp'] : ['edl']).forEach(mode => { const an = V.analyser(copie(d), mode);
    if ('chaines' in an || 'partDe' in an || (an.ref && ('chaines' in an.ref || 'partDe' in an.ref))) { st.sansMarqueKo++; note('sans marque', 'graine ' + g + ' ' + mode); } }); }
  catch (e){ st.exceptions++; note('exception', 'graine ' + g + ' (sans marque) : ' + e.message); }
  for (let j = 0; j < 2; j++){
    try { traiter(d, g, j, avp, spec); }
    catch (e){ st.exceptions++; note('exception', 'graine ' + g + ' variante ' + j + ' : ' + e.message + ' ' + (e.stack || '').split('\n')[1]); }
  }
}
const duree = Math.round((Date.now() - debut) / 100) / 10;
console.log(JSON.stringify(st)); console.log('par lieu : ' + JSON.stringify(parLieu) + ' ; durée : ' + duree + ' s');
Object.keys(ex).forEach(k => ex[k].forEach(t => console.log('[' + k + '] ' + t)));
R.ok(st.exceptions === 0, 'aucune exception (' + st.croquis + ' croquis, ' + st.cas + ' cas, ' + st.coupes + ' coupes ; ' + st.sautes + ' cas sans tuyau à couper)');
R.ok(st.sansMarqueKo === 0, 'sans marque : an sans chaines ni partDe (S17)');
R.ok(st.ecarts === 0 && st.cotes.every(x => x > 0) && LIEUX.every(l => parLieu[l] && parLieu[l].cas > 0) && st.drains.collecte > 0 && st.drains.infiltration > 0
  && st.avecL > 0 && st.longs > 0,
  'coupes conformes à S5-S9 et S22, analyse identique à l\'oracle dans cinq ordres (' + st.comparaisons + ' comparaisons ; côtés ' + st.cotes.join('/') + ' ; '
  + st.avecL + ' coupes d\'un tuyau à longueur lisible, ' + st.longs + ' longueurs de chaîne égales à celle du tuyau d\'origine (S14) ; '
  + st.neufs + ' raccords neufs dont ' + st.ins + ' marqués ins, ' + st.surObjet + ' sur un objet ; drains coupés : ' + st.drains.collecte + ' de collecte, '
  + st.drains.infiltration + ' d\'infiltration ; ' + st.presumes + ' présumés ; ' + st.troisiemes + ' troisièmes tracés ; ' + st.recoupes + ' recoupes dont '
  + st.reecritures + ' réécritures ; ' + st.refusAttendus + ' refus attendus ; S15 : ' + st.s15 + ' raccords existants et ' + st.s15Neufs + ' neufs'
  + (st.ecarts ? ' ; ' + st.ecarts + ' cas en écart' : '') + ')');
R.ok(st.structures > 0 && st.leveesKo === 0, 'avant-projet après un retrait : partie retirée absente, point de coupe nœud, sans chaîne (' + st.structures
  + ' analyses ; sources relevées par un tuyau projeté : ' + st.levees + ')');
R.ok(st.dossiers > 0 && st.refusStatut > 0, 'mise à jour du dossier inchangée après la coupe (' + st.dossiers + ' cas) ; une partie « À supprimer » ne se recoupe pas ('
  + st.refusStatut + ')');
if (Vc) R.ok(st.contreExceptions === 0 && st.contreEcarts > 0, 'défaut reproduit : à l\'état des lieux, la version de ' + optContre.slice(9) + ' analyse autrement '
  + st.contreEcarts + ' croquis coupés sur ' + st.contre + ' (une coupe, parfois suivie d\'une recoupe ; dont ' + st.contreEcartsHorsFleches
  + ' hors flèches) ; avant-projet sans retrait : ' + st.contreAvpEcarts + ' sur ' + st.contreAvp + ' ; sans exception');
R.info('durée : ' + duree + ' s');
R.fin();
