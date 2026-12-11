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
// m189 (S42, D1, D14) : VC.rejoindre (rejoindreTrace), l'inverse de la coupe. Pour chaque coupe réussie des croquis tirés, à tous les
// lieux, « Rejoindre » au point de coupe avec la partie neuve (o.part) rend le croquis d'avant la coupe : JSON identique, ordre de
// doc.el compris, sauf la longueur mesurée (comparée en nombre, à 1e-6 près), un sommet libre (a null ou absent comptent pareil) et un
// sommet attaché (lu par sa position) ; au lieu « troisième tracé », le raccord reste, sans paire, et le tuyau le traverse (m191 : il garde
// ins, renommé vers le tuyau rejoint, et l'ancre de son étiquette, VC.ancreDe, est celle du tuyau d'avant la coupe). Limites : un
// sommet tenu par une zone ou par un id inconnu, où la coupe a posé un raccord neuf, revient libre (lieux zone et tenu) ; un raccord de
// passage posé d'office que seul le tuyau tient, que le générateur ne tire pas (ses lieux « passage » ont un tracé « Projet » ou un
// raccord posé à la main), est ôté par Rejoindre, son sommet gardé libre même aligné (point g de S42 ; cas construit). Signature
// d'aleatoire.js et ancre de l'étiquette identiques. Une recoupe se rejoint dans les deux ordres. Cas construits : chaque refus (codes
// et messages, dossier inchangé), choix d'une paire (o.part), raccord gardé (o.gardes, anomalie du croquis), sommet inséré gardé s'il
// n'est plus aligné, anomalie manuelle et positions propres de la partie ôtée, marques qui la nomment, survivante, longueurs (somme
// arrondie à 1e-6 : 0,1 + 0,2 ; 0,08 + 0,07), raccord posé d'office sans marque (D1), ouvrage traversé, point à deux paires dont l'autre
// est pendante (il reste, en forme simple), ins qui nomme une partie de l'autre paire (gardé). Relecture de m189 (C2) : un ouvrage posé à
// la place d'un raccord neuf marqué ins (S25, simulé ; le vrai geste est essayé par navigateur/coupe.js) en reprend la paire seule :
// l'ancre de l'étiquette de la chaîne est celle du tuyau entier passant par cet ouvrage et de l'ouvrage coupé sur place (S21) ; ouvrage
// supprimé, puis Rejoindre : le témoin dont on a supprimé l'ouvrage. Avec --contre : rejoindre aussi par l'autre version ; VC.rejoindre
// absent (version d'avant m189) y est compté, sans exception (défaut reproduit).
// m191 (relecture de la v1.7.5, S30) : le raccord de coupe qui reste après « Rejoindre » (anomalie du croquis, troisième tracé, autre
// paire) garde ins, renommé vers le tuyau rejoint ; hors chaîne, VC.ancreDe ignore son sommet tant qu'il reste aligné : l'ancre est
// celle du tuyau d'avant la coupe ; VC.ancre garde son sens. Témoins : raccord ôté, raccord déplacé. Recoupé au raccord gardé puis
// rejoint sans anomalie : le tuyau d'origine. Échouent sur 4655aa0 : ces cas sauf les témoins, o.gardes, le point à deux paires (a)
// et les troisièmes tracés tirés (ins et ancre).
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
/* m189 (S42) : sans VC.rejoindre (version d'avant), le reste du test tourne ; chaque essai de « Rejoindre » y échoue, sans exception */
const AVEC_REJ = R.ok(typeof V.rejoindre === 'function' && !!V.ops && V.ops.rejoindre === V.rejoindre, 'VC.rejoindre existe, aussi dans VC.ops (S42)');
const rejoindre = (d, x, o) => AVEC_REJ ? V.rejoindre(d, x, o) : {absent: 'VC.rejoindre absent'};
/* textes des refus de « Rejoindre » (S42) */
const MSG_REJ = {absent: 'Point de coupe introuvable.', paire: 'Ce point ne relie pas deux parties d\'un même tuyau.',
  choix: 'Ce point relie plusieurs tuyaux coupés : touchez la partie à rejoindre.',
  accord: 'Les deux parties n\'ont pas le même réseau, le même drain ou le même sens : accordez-les avant de les rejoindre.',
  statut: 'Ces deux tuyaux n\'ont pas le même statut : ils ne se rejoignent pas.'};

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
  recoupes: 0, reecritures: 0, troisiemes: 0, refusStatut: 0, sansMarqueKo: 0, levees: 0, leveesKo: 0, avecL: 0, longs: 0,
  rejoints: 0, rejOrdres: 0, rejEcarts: 0, rejRecoupes: 0, rejRetires: 0, rejGardes: 0, rejLibres: 0, rejSommes: 0, rejAbsent: 0};
const parLieu = {}, parLieuR = {};
const ex = {}, note = (k, t) => { (ex[k] = ex[k] || []); if (ex[k].length < 3) ex[k].push(t); };
if (Vc) Object.assign(st, {contre: 0, contreEcarts: 0, contreEcartsHorsFleches: 0, contreAvp: 0, contreAvpEcarts: 0, contreExceptions: 0,
  contreRej: 0, contreRejAbsent: 0, contreRejEcarts: 0, contreRejExceptions: 0});

/* ---------- coupe vérifiée (S5 à S9, S19 à S22) ----------
   Lieu attendu calculé comme le dit S19 (projection sur tout le tracé ; t ≈ 0 ou 1, ou pied à moins de 1 cm d'un bout du segment : ce
   sommet), puis refus attendu (bout, ouvrage, court, double) ou forme attendue du résultat. ora : l'oracle ({d, Po : le tuyau d'origine
   dans ce dossier}), qui reçoit un sommet libre là où la coupe en ajoute un. Rend {r, k, pied, exist} (coupe faite : rang du sommet
   coupé, pied inséré, objet existant qui reçoit la paire), {refus} (refus attendu, dossier inchangé) ou null (écart, noté dans ko). */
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
  return {r, k, pied, exist};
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

/* ---------- Rejoindre (m189, S42) ---------- */
/* dossier écrit pour comparer un croquis rejoint à l'attendu : JSON, ordre de doc.el compris, sauf la p.long lisible d'un tracé (rendue
   à part, en nombre), un sommet libre ({x, y} : a null ou absent comptent pareil) et un sommet attaché (sa position vpos, et a) */
function ecrit(d){
  const idx = V.indexDoc(d), longs = [];
  const el = d.el.map(e => {
    if (e.k !== 'ln') return e;
    const x = Object.assign({}, e), n = e.p && 'long' in e.p ? numFr(e.p.long) : null;
    if (n != null){ longs.push(n); x.p = Object.assign({}, e.p, {long: '(nombre)'}); }
    x.v = e.v.map(q => { if (!q.a) return {x: q.x, y: q.y}; const w = V.vpos(q, idx); return {x: w.x, y: w.y, a: q.a}; });
    return x;
  });
  return {t: JSON.stringify(Object.assign({}, d, {el})), longs};
}
/* '' si le dossier d est l'attendu (longueurs à 1e-6 près), sinon le premier écart */
function ecartDossier(d, att){
  const a = ecrit(d), b = ecrit(att);
  if (a.t !== b.t) return 'dossier ' + ou(a.t, b.t);
  if (a.longs.length !== b.longs.length || a.longs.some((x, i) => !(Math.abs(x - b.longs[i]) <= 1e-6 + 1e-12))) return 'longueurs ' + a.longs.join('/') + ' au lieu de ' + b.longs.join('/');
  return '';
}
/* rejoint dans d, avec la version Vx, les points de coupe des coupes ord, dans cet ordre, chacun avec sa partie neuve (o.part) tant que
   sa paire la nomme (une recoupe peut l'avoir renommée, S22). verif : résultat de chaque appel contrôlé (S42, h). Rend false à un refus */
function rejoindreSuite(Vx, d, ord, kr, verif){
  for (const c of ord){
    const xid = c.r.raccord.id, X0 = d.el.find(e => e.id === xid), part = X0 && paires(X0).some(q => q.indexOf(c.r.neuve.id) >= 0) ? c.r.neuve.id : null;
    const lo = {}; d.el.forEach(e => { if (e.k === 'ln') lo[e.id] = e.p ? e.p.long : undefined; });
    const r = Vx.rejoindre(d, xid, part ? {part} : {});
    if (!r || !r.ok){ kr.push('refus au point ' + xid + ' : ' + JSON.stringify(r && {code: r.code, msg: r.msg})); return false; }
    if (!verif) continue;
    const A = r.trace ? d.el.find(e => e.id === r.trace.id) : null, X = d.el.find(e => e.id === xid) || null;
    if (!A || A !== r.trace || A.k !== 'ln' || typeof r.retire !== 'string' || !(r.retire in lo) || r.retire === A.id || d.el.some(e => e.id === r.retire)
      || r.raccord !== X || r.somme !== (numFr(lo[A.id]) != null && numFr(lo[r.retire]) != null) || (part && part !== A.id && part !== r.retire))
      kr.push('résultat au point ' + xid + ' : ' + JSON.stringify({trace: r.trace && r.trace.id, retire: r.retire, raccord: r.raccord && r.raccord.id, somme: r.somme, part}));
    st.rejoints++; if (X) st.rejGardes++; else st.rejRetires++; if (r.somme) st.rejSommes++;
  }
  return true;
}
/* croquis rejoint comparé à l'attendu : dossier (ecartDossier), puis signature d'aleatoire.js (pièces par leurs sommets) à l'état des lieux
   et, en avant-projet, ancre de l'étiquette du tuyau id (VC.ancre ; VC.ancreDe, S30) */
function rejointOk(d, att, avp, id, kr){
  const e = ecartDossier(d, att); if (e){ kr.push(e); return; }
  const s = x => JSON.stringify(x && [x.x, x.y, x.ang].map(v => v == null ? null : +v.toFixed(9)));
  (avp ? ['edl', 'avp'] : ['edl']).forEach(mode => {
    const ar = V.analyser(copie(d), mode), aa = V.analyser(copie(att), mode), a = signature(V, d, ar, true), b = signature(V, att, aa, true);
    if (a !== b) kr.push(mode + ' : signature ' + ou(a, b));
    const ir = V.indexDoc(d), ia = V.indexDoc(att), lr = ir[id], la = ia[id];
    if (!lr || !la || s(V.ancreDe(lr, ir, ar)) !== s(V.ancreDe(la, ia, aa)) || s(V.ancre(lr, ir)) !== s(V.ancre(la, ia))) kr.push(mode + ' : ancre de l\'étiquette de ' + id);
  });
}
/* m191 : au lieu « troisième tracé », l'ancre du tuyau rejoint (VC.ancreDe) est celle du tuyau d'avant la coupe (VC.ancre), le sommet du
   raccord resté, encore aligné, ignoré (S30) */
function ancreOrigine(d, cas, kr){
  const s = x => JSON.stringify(x && [x.x, x.y, x.ang].map(v => v == null ? null : +v.toFixed(9))), i0 = V.indexDoc(cas.d0), ir = V.indexDoc(d);
  const a0 = s(V.ancre(i0[cas.id], i0)), a1 = s(V.ancreDe(ir[cas.id], ir, V.analyser(copie(d), 'edl')));
  if (a0 !== a1) kr.push('ancre du tuyau rejoint ' + a1 + ', celle du tuyau d\'avant la coupe ' + a0);
}
/* « Rejoindre » sur les coupes réussies d'un cas (S42) : attendu, le croquis d'avant la coupe (d0) ; au lieu « troisième tracé », l'oracle
   (le raccord reste, sans paire, avec ins s'il a été posé au pied (m191) : il tient le troisième tracé, que le tuyau traverse). Limite : un sommet tenu par une zone ou par un id
   inconnu, où la coupe a posé un raccord neuf, revient libre. Une recoupe se rejoint dans les deux ordres. --contre : l'autre version
   rejoint de même (premier ordre) ; sans VC.rejoindre, compté */
function rejoindreCas(cas, coupes, dc, dor, avp, lieuDe){
  if (!AVEC_REJ){ st.rejAbsent++; return; }
  const c = coupes[0], att = copie(cas.suite === 'troisieme' ? dor : cas.d0), pl = parLieuR[cas.lieu] = parLieuR[cas.lieu] || {cas: 0, ecarts: 0};
  /* m191 : le raccord resté garde sa marque ins (coupe au pied), renommée vers le tuyau rejoint (la partie gardée, cas.id) */
  if (cas.suite === 'troisieme' && c.pied){ const Xa = att.el.find(e => e.id === c.r.raccord.id); if (Xa) Xa.ins = cas.id; }
  if (cas.suite !== 'troisieme' && !c.pied && !c.exist){ const q = att.el.find(e => e.id === cas.id).v[c.k]; if (q.a){ q.a = null; st.rejLibres++; } }
  const ordres = coupes.length === 2 ? [[coupes[0], coupes[1]], [coupes[1], coupes[0]]] : [[c]];
  let ko = false; pl.cas++; if (coupes.length === 2) st.rejRecoupes++;
  ordres.forEach((ord, oi) => {
    const d = copie(dc), kr = [];
    try { if (rejoindreSuite(V, d, ord, kr, true)){ rejointOk(d, att, avp, cas.id, kr); if (cas.suite === 'troisieme') ancreOrigine(d, cas, kr); } }
    catch (e){ st.exceptions++; kr.push('exception : ' + e.message + ' ' + (e.stack || '').split('\n')[1]); }
    st.rejOrdres++;
    if (kr.length){ ko = true; note('rejoindre', lieuDe + (ordres.length > 1 ? 'ordre ' + oi + ' ' : '') + kr.slice(0, 2).join(' ; ')); }
  });
  if (ko){ st.rejEcarts++; pl.ecarts++; }
  if (Vc){
    if (typeof Vc.rejoindre !== 'function'){ st.contreRejAbsent++; return; }
    try { const d = copie(dc); st.contreRej++; if (!rejoindreSuite(Vc, d, ordres[0], [], false) || ecartDossier(d, att)) st.contreRejEcarts++; }
    catch (e){ st.contreRejExceptions++; note('exception (--contre, rejoindre)', lieuDe + e.message); }
  }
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
  /* m189 (S42) : « Rejoindre » au point de coupe rend le croquis d'avant la coupe */
  rejoindreCas(cas, coupes, dc, dor, avp, lieuDe);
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
/* « Rejoindre » (m189, S42, D1, D14) : refus (codes et messages, dossier inchangé), choix d'une paire (o.part), raccord gardé (o.gardes,
   anomalie du croquis), sommet inséré, anomalie manuelle et positions propres de la partie ôtée, marques qui la nomment, survivante,
   longueurs, raccord posé d'office sans marque (D1), ouvrage traversé */
(function(){
  const rj = (d, x, o) => { try { return rejoindre(d, x, o); } catch (e){ return {exception: e.message}; } };
  const vue = l => l ? l.v.map(v => v.a || v.x + ',' + v.y).join(' ') : '(absent)';
  /* WC S (0 ; 10) → (0 ; 7) → (0 ; 5) → boîte E (0 ; 0) ; t : un ouvrage de ce type en (0 ; 5), sur le tuyau */
  const base = (props, t) => doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}]].concat(t ? [['R', t, 0, 5]] : []),
    l: [P5('', ['S', [0, 7], t ? 'R' : [0, 5], 'E'], props)]});
  /* coupé au sommet 2, côté 0 (o : autre lieu) : P = S → (0 ; 7) → X, N = X → E */
  const coupe = (props, t, o) => { const d = base(props, t), r = V.couper(d, 'P', o || {som: 2, cote: 0}); return {d, r, X: r.raccord, N: r.neuve, P: r.garde}; };
  /* deux tuyaux coupés au même regard R (0 ; 5) : P vertical, Q horizontal (évier S2 → R → (2 ; 5) → boîte E2) */
  const deux0 = () => doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}], ['R', 'regard', 0, 5], ['S2', 'evier', -4, 5], ['E2', 'boite', 4, 5, {res: 'EU'}]],
    l: [P5('', ['S', [0, 7], 'R', 'E']), ['Q', 'tr', 'EU', '', ['S2', 'R', [2, 5], 'E2'], 0]]});
  const deux = () => { const d = deux0(), r1 = V.couper(d, 'P', {som: 2, cote: 0}), r2 = V.couper(d, 'Q', {som: 1, cote: 0}); return {d, N1: r1.neuve, N2: r2.neuve}; };
  /* raccord J (0 ; 5) posé d'office, sans marque, entre les tronçons A (S → (0 ; 7) → J) et B (J → (0 ; 2) → E) ; o : statuts, sens,
     B dessiné à l'envers, troisième tracé T (WC W2 → J) */
  const sansMarque = o => doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}], ['J', 'jonction', 0, 5]].concat(o.t3 ? [['W2', 'wc', 3, 5]] : []),
    l: [['A', 'tr', 'EU', o.stA || '', ['S', [0, 7], 'J'], o.sensA || 0], ['B', 'tr', 'EU', o.stB || '', o.envers ? ['E', [0, 2], 'J'] : ['J', [0, 2], 'E'], o.sensB || 0]]
      .concat(o.t3 ? [['T', 'tr', 'EU', '', ['W2', 'J'], 0]] : [])});
  const vus = {};
  const refus = (nom, code, d, x, o) => {
    const av = JSON.stringify(d), r = rj(d, x, o);
    if (R.ok(!!r && r.ok === false && r.code === code && r.msg === MSG_REJ[code] && JSON.stringify(d) === av,
      'Rejoindre, refus « ' + code + ' » (' + nom + ') : ' + (r && (r.msg || r.exception || r.absent)) + ', dossier inchangé (S42)')) vus[code] = true;
  };
  let c = coupe();
  refus('point inconnu', 'absent', c.d, 'inconnu');
  refus('un tracé au lieu d\'un point', 'absent', c.d, 'P');
  refus('partie hors de la paire', 'paire', c.d, c.X.id, {part: 'E'});
  /* paire pendante sur un ouvrage (sur un raccord posé d'office, D1 s'y essaie : reprise de m190, plus bas) */
  c = coupe({}, 'regard'); c.X.coupe = ['P', 'inconnu']; refus('paire pendante', 'paire', c.d, c.X.id);
  c = coupe(); c.N.t = 'col'; refus('partie devenue collecteur', 'paire', c.d, c.X.id);
  c = coupe(); c.N.v[0].a = null; refus('partie qui ne tient plus le point', 'paire', c.d, c.X.id);
  c = coupe(); c.P.v.splice(1, 0, {x: 0, y: 6, a: c.X.id}); refus('partie qui tient le point deux fois', 'paire', c.d, c.X.id);
  refus('ouvrage sans paire', 'paire', base({}, 'regard'), 'R');
  const dm = sansMarque({}); dm.el.find(e => e.id === 'J').auto = false; refus('raccord posé à la main, sans marque', 'paire', dm, 'J');
  refus('raccord sans marque, troisième tracé (D1)', 'paire', sansMarque({t3: true}), 'J');
  const dcol = sansMarque({}); dcol.el.push({id: 'C', k: 'ln', t: 'col', v: [{x: 0, y: 5, a: 'J'}, {x: 5, y: 5, a: null}], p: {res: 'EU', gest: 'D', st: 'existant'}, lab: {off: true}});
  refus('raccord sans marque, tenu aussi par un collecteur', 'paire', dcol, 'J');
  refus('raccord sans marque, une partie demandée (o.part)', 'paire', sansMarque({}), 'J', {part: 'B'});
  refus('deux paires, sans partie', 'choix', deux().d, 'R');
  c = coupe(); c.N.p.res = 'EP'; refus('réseaux différents', 'accord', c.d, c.X.id);
  c = coupe(); c.N.p.drain = 'collecte'; refus('genre de drain différent', 'accord', c.d, c.X.id);
  c = coupe({sens: 1}); c.N.v.reverse(); refus('partie à l\'envers, même sens', 'accord', c.d, c.X.id);
  c = coupe({sens: 1}); c.N.p.sens = 0; refus('sens indiqué d\'un seul côté', 'accord', c.d, c.X.id);
  refus('raccord sans marque, sens contraires (D1)', 'accord', sansMarque({sensA: 1, sensB: -1}), 'J');
  refus('raccord sans marque, statuts différents (D1)', 'statut', sansMarque({stB: 'supprimer'}), 'J');
  R.ok(Object.keys(MSG_REJ).every(k => vus[k]), 'chaque refus de « Rejoindre » essayé (' + Object.keys(vus).join(', ') + ')');
  /* statuts d'une paire : ne comptent pas */
  c = coupe({}, null, {som: 2, cote: 2}); let r = rj(c.d, c.X.id);
  R.ok(!!r && r.ok === true && r.trace === c.P && c.P.p.st === 'existant' && !ecartDossier(c.d, base({})), 'paire aux statuts différents (partie neuve « À supprimer ») : rejointe, la partie gardée garde le sien');
  /* o.part : deux paires au regard R */
  const dd = deux(); r = rj(dd.d, 'R', {part: dd.N2.id});
  const R1 = dd.d.el.find(e => e.id === 'R'), Q = dd.d.el.find(e => e.id === 'Q');
  R.ok(!!r && r.ok === true && r.trace === Q && r.retire === dd.N2.id && r.raccord === R1 && JSON.stringify(R1.coupe) === JSON.stringify(['P', dd.N1.id]) && vue(Q) === 'S2 R 2,5 E2',
    'o.part sur un point à deux paires : la paire de la partie touchée est rejointe, l\'autre reste, en forme simple (' + vue(Q) + ' ; ' + JSON.stringify(R1 && R1.coupe) + ')');
  r = rj(dd.d, 'R');
  R.ok(!!r && r.ok === true && !('coupe' in R1) && !ecartDossier(dd.d, deux0()), 'puis sans o.part (une seule paire) : le croquis d\'avant les deux coupes, le regard sans marque');
  /* raccord gardé : o.gardes (anomalie du dossier), anomalie du croquis ; sommet inséré par la coupe (ins) */
  c = coupe({}, null, {seg: {x: 0, y: 6}, cote: 0}); r = rj(c.d, c.X.id, {part: c.N.id, gardes: {[c.X.id]: true}});
  let Xg = c.d.el.find(e => e.id === c.X.id);
  R.ok(!!r && r.ok === true && !!Xg && r.raccord === Xg && !('coupe' in Xg) && Xg.ins === 'P' && vue(c.P) === 'S 0,7 ' + c.X.id + ' 0,5 E' && !c.d.el.some(e => e.id === c.N.id),
    'o.gardes : le raccord neuf qui porte une anomalie du dossier reste, sans paire, ins renommé vers le tuyau rejoint (m191) ; le tuyau rejoint le traverse (' + vue(c.P) + ')');
  c = coupe({}, null, {seg: {x: 0, y: 6}, cote: 0}); c.d.anomManu = [{id: 'mx', objId: c.X.id, reseau: 'EU', obs: 'Anomalie fictive', preco: '', nc: true, st: 'retenue'}];
  r = rj(c.d, c.X.id); Xg = c.d.el.find(e => e.id === c.X.id);
  R.ok(!!r && r.ok === true && !!Xg && r.raccord === Xg && c.d.anomManu[0].objId === c.X.id && vue(c.P) === 'S 0,7 ' + c.X.id + ' 0,5 E', 'anomalie du croquis sur le raccord : il reste, traversé');
  c = coupe({}, null, {seg: {x: 0, y: 6}, cote: 0}); r = rj(c.d, c.X.id);
  R.ok(!!r && r.ok === true && r.raccord === null && r.retire === c.N.id && !ecartDossier(c.d, base({})), 'raccord neuf marqué ins, sommet encore aligné : raccord et sommet ôtés, le tuyau d\'origine');
  c = coupe({}, null, {seg: {x: 0, y: 6}, cote: 0}); c.X.x = .5; c.d.el.forEach(l => { if (l.k === 'ln') l.v.forEach(v => { if (v.a === c.X.id) v.x = .5; }); });
  r = rj(c.d, c.X.id);
  R.ok(!!r && r.ok === true && r.raccord === null && vue(c.P) === 'S 0,7 0.5,6 0,5 E', 'sommet marqué ins, plus aligné (point de coupe déplacé) : il reste, libre (' + vue(c.P) + ')');
  c = coupe(); r = rj(c.d, c.X.id);
  R.ok(!!r && r.ok === true && r.raccord === null && vue(c.P) === 'S 0,7 0,5 E' && !ecartDossier(c.d, base({})), 'coupé sur un sommet libre (sans ins) : le sommet reste, libre ; le raccord est ôté');
  /* anomalie manuelle et positions propres de la partie ôtée (D14) */
  c = coupe(); c.d.anomManu = [{id: 'm2', objId: c.N.id, reseau: 'EU', obs: 'Anomalie fictive', preco: '', nc: true, st: 'retenue'}, {id: 'm3', objId: 'S', reseau: 'EU', obs: 'Autre anomalie fictive', preco: '', nc: false, st: 'retenue'}];
  c.d.plans = {avp: {lab: {P: {dx: 1, dy: -1}, [c.N.id]: {dx: 2, dy: 0}}}};
  r = rj(c.d, c.X.id);
  R.ok(!!r && r.ok === true && c.d.anomManu[0].objId === 'P' && c.d.anomManu[1].objId === 'S' && JSON.stringify(c.d.plans) === JSON.stringify({avp: {lab: {P: {dx: 1, dy: -1}}}}),
    'anomalie manuelle de la partie ôtée passée à la partie gardée ; positions propres de la partie ôtée retirées (' + JSON.stringify(c.d.plans) + ')');
  /* marques qui nomment la partie ôtée : paire et ins d'un autre point, coupeDe d'une recoupe */
  c = coupe(); const r2 = V.couper(c.d, c.N.id, {seg: {x: 0, y: 2.5}, cote: 0}), X2 = r2.raccord, N2 = r2.neuve;
  r = rj(c.d, c.X.id, {part: c.N.id});
  R.ok(!!r && r.ok === true && r.trace === c.P && r.retire === c.N.id && JSON.stringify(X2.coupe) === JSON.stringify(['P', N2.id]) && X2.ins === 'P' && N2.coupeDe === 'P',
    'paire, ins et coupeDe qui nommaient la partie ôtée nomment la partie gardée (' + JSON.stringify({coupe: X2.coupe, ins: X2.ins, coupeDe: N2.coupeDe}) + ')');
  r = rj(c.d, X2.id);
  R.ok(!!r && r.ok === true && !ecartDossier(c.d, base({})), 'puis le second point de coupe : le tuyau d\'origine');
  /* survivante : la partie dont le coupeDe ne nomme pas l'autre, sinon la première de la paire */
  c = coupe(); c.X.coupe = [c.N.id, 'P']; r = rj(c.d, c.X.id);
  R.ok(!!r && r.ok === true && r.trace === c.P && r.retire === c.N.id && !ecartDossier(c.d, base({})), 'survivante : la partie dont le coupeDe ne nomme pas l\'autre, même seconde dans la paire');
  c = coupe(); c.P.coupeDe = c.N.id; r = rj(c.d, c.X.id);
  R.ok(!!r && r.ok === true && r.trace === c.P && !('coupeDe' in c.P), 'coupeDe en boucle : la première de la paire survit ; son coupeDe, qui la nommerait, est ôté');
  /* longueurs */
  c = coupe({long: '12,35'}); r = rj(c.d, c.X.id);
  R.ok(!!r && r.ok === true && r.somme === true && c.P.p.long === '12,35', 'longueurs lisibles : somme (' + c.P.p.long + ')');
  /* relecture de m189 (C1) : sommes dont le calcul en virgule flottante laisse un reste (0,1 + 0,2 ; 0,08 + 0,07) : arrondie à 1e-6 */
  c = coupe({long: '12,35'}); c.P.p.long = '0,1'; c.N.p.long = '0,2'; r = rj(c.d, c.X.id);
  R.ok(!!r && r.ok === true && r.somme === true && c.P.p.long === '0,3', 'longueurs 0,1 et 0,2 : somme arrondie à 1e-6, 0,3 (' + c.P.p.long + ')');
  c = coupe({long: '0,15'}); const lp = c.P.p.long + ' + ' + c.N.p.long, brut = numFr(c.P.p.long) + numFr(c.N.p.long); r = rj(c.d, c.X.id);
  R.ok(!!r && r.ok === true && r.somme === true && String(brut) !== '0.15' && c.P.p.long === '0,15',
    'tuyau de 0,15 coupé (' + lp + ', somme brute ' + brut + ') puis rejoint : 0,15 (' + c.P.p.long + ')');
  c = coupe({long: '12,35'}); const l1 = c.P.p.long; c.N.p.long = 'env. 6'; r = rj(c.d, c.X.id);
  R.ok(!!r && r.ok === true && r.somme === false && c.P.p.long === l1, 'longueur de la partie ôtée illisible : la partie gardée garde la sienne (' + c.P.p.long + ')');
  /* raccord posé d'office sans marque, entre deux tronçons bout à bout (D1) */
  let ds = sansMarque({}); r = rj(ds, 'J'); const As = ds.el.find(e => e.id === 'A');
  R.ok(!!r && r.ok === true && r.trace === As && r.retire === 'B' && r.raccord === null && !ds.el.some(e => e.id === 'J' || e.id === 'B') && vue(As) === 'S 0,7 0,5 0,2 E',
    'raccord posé d\'office sans marque (D1) : un seul tracé, le raccord ôté, son sommet gardé libre (' + vue(As) + ')');
  ds = sansMarque({envers: true}); r = rj(ds, 'J');
  R.ok(!!r && r.ok === true && r.retire === 'B' && vue(ds.el.find(e => e.id === 'A')) === 'S 0,7 0,5 0,2 E', 'raccord sans marque, second tronçon dessiné à l\'envers : remis dans le sens du premier');
  ds = sansMarque({}); ds.el = ds.el.filter(e => e.id !== 'A').concat(ds.el.filter(e => e.id === 'A')); r = rj(ds, 'J');
  R.ok(!!r && r.ok === true && r.trace.id === 'B' && r.retire === 'A' && vue(ds.el.find(e => e.id === 'B')) === 'S 0,7 0,5 0,2 E', 'raccord sans marque : la survivante est la première des deux dans doc.el');
  ds = sansMarque({}); delete ds.el.find(e => e.id === 'A').p.st; r = rj(ds, 'J');
  R.ok(!!r && r.ok === true, 'raccord sans marque, statut absent d\'un côté : lu « Existant », comme ailleurs dans le croquis');
  /* point de coupe sur un ouvrage : il reste, sans paire, traversé */
  c = coupe({}, 'regard'); r = rj(c.d, 'R'); const Ro = c.d.el.find(e => e.id === 'R');
  R.ok(!!r && r.ok === true && !!Ro && r.raccord === Ro && !('coupe' in Ro) && vue(c.P) === 'S 0,7 R E' && !ecartDossier(c.d, base({}, 'regard')),
    'point de coupe sur un ouvrage (regard) : il reste, sans paire, traversé par le tuyau rejoint (' + vue(c.P) + ')');
  /* relecture de m189 (C2) : un ouvrage posé à la place d'un raccord neuf marqué ins (S25, chemin de poserObjet simulé) en reprend la paire,
     pas ins. Ancre de l'étiquette de la chaîne (VC.ancreDe de sa tête, S30) : celle du tuyau entier passant par ce regard (témoin) et du
     regard coupé sur place (S21) ; avec ins, elle ne compterait pas le regard (le cas distingue). Puis regard supprimé (S24 : raccord posé
     d'office avec la paire) et Rejoindre : le témoin dont on a supprimé le regard (sommet libre gardé) */
  const droit = () => doc({o: [['A0', 'regard', 0, 0], ['B0', 'regard', 10, 0]], l: [['P', 'tr', 'EU', '', ['A0', 'B0'], 1, {long: '10'}]]});
  const regard = () => doc({o: [['R', 'regard', 6, 0]]}).el[0];
  const sur = d => { const o = regard(); d.el.push(o); V.ops.insererDansLigne(d, o, {type: 'seg', ligne: 'P', i: 1}); return o; };
  const tete = d => { const an = V.analyser(copie(d), 'edl'), id = an.chaines ? Object.keys(an.chaines)[0] : 'P', ix = V.indexDoc(d), a = ix[id] && V.ancreDe(ix[id], ix, an);
    return id + ' ' + JSON.stringify(a && [a.x, a.y].map(v => +v.toFixed(6))); };
  const s25 = avecIns => {
    const d = droit(), rc = V.couper(d, 'P', {seg: {x: 6, y: 0}, cote: 0}), X = rc.raccord, o = regard();
    o.coupe = copie(X.coupe); if (avecIns) o.ins = X.ins;
    d.el.forEach(l => { if (l.k === 'ln') l.v.forEach(v => { if (v.a === X.id){ v.a = o.id; v.x = o.x; v.y = o.y; } }); });
    d.el = d.el.filter(e => e !== X).concat([o]);
    return {d, paire: JSON.stringify(X.coupe), ok: rc.ok === true && X.ins === 'P'};
  };
  const dt = droit(); sur(dt);
  const d21 = droit(); sur(d21); const r21 = V.couper(d21, 'P', {som: 1, cote: 0}), R21 = d21.el.find(e => e.id === 'R');
  const c25 = s25(false), at = tete(dt), a21 = tete(d21), a25 = tete(c25.d), a25i = tete(s25(true).d);
  R.ok(c25.ok && r21.ok === true && R21.coupe != null && !('ins' in R21) && at === 'P [3,0]' && a21 === at && a25 === at && a25i !== at,
    'ouvrage posé sur un point de coupe (S25, simulé) : la paire seule ; ancre de la chaîne ' + a25 + ' = témoin ' + at + ' = coupé sur place (S21) ' + a21 + ' (avec ins : ' + a25i + ')');
  const ts = copie(dt); V.ops.supprimerElement(ts, 'R');
  V.ops.supprimerElement(c25.d, 'R'); const j25 = c25.d.el.find(e => e.t === 'jonction');
  R.ok(!!j25 && JSON.stringify(j25.coupe) === c25.paire && !('ins' in j25) && tete(c25.d) === tete(ts),
    'puis le regard supprimé (S24) : raccord posé d\'office avec la paire, sans ins ; ancre ' + tete(c25.d) + ' = témoin regard supprimé ' + tete(ts));
  r = j25 ? rj(c25.d, j25.id) : null; const e25 = ecartDossier(c25.d, ts);
  R.ok(!!r && r.ok === true && r.raccord === null && !e25 && tete(c25.d) === tete(ts),
    'puis Rejoindre : le témoin dont on a supprimé le regard, sommet libre gardé (' + (e25 || vue(c25.d.el.find(e => e.id === 'P'))) + ')');
  /* relecture de m189 (M2) : point à deux paires, P (raccord neuf X marqué ins 'P') et Q (coupé ensuite au sommet de X) */
  const insAutre = () => {
    const d = doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}], ['S2', 'evier', -4, 5], ['E2', 'boite', 4, 5, {res: 'EU'}]],
      l: [['P', 'tr', 'EU', '', ['S', 'E'], 0], ['Q', 'tr', 'EU', '', ['S2', [-2, 5], 'E2'], 0]]});
    const r1 = V.couper(d, 'P', {seg: {x: 0, y: 5}, cote: 0}), X = r1.raccord;
    d.el.find(e => e.id === 'Q').v.splice(2, 0, {x: X.x, y: X.y, a: X.id});
    const r2 = V.couper(d, 'Q', {som: 2, cote: 0});
    return {d, X, N1: r1.neuve, N2: r2.neuve, ok: r1.ok === true && r2.ok === true && r2.raccord === X && X.ins === 'P' && paires(X).length === 2};
  };
  /* (a) l'autre paire pendante (ses deux parties ôtées du dossier) : le point reste, en forme simple ; ins gardé (m191 ; avant : ôté) */
  let ia = insAutre(); ia.d.el = ia.d.el.filter(e => e.id !== 'Q' && e.id !== ia.N2.id);
  r = rj(ia.d, ia.X.id, {part: ia.N1.id}); let Xi = ia.d.el.find(e => e.id === ia.X.id);
  R.ok(ia.ok && !!r && r.ok === true && !!Xi && r.raccord === Xi && JSON.stringify(Xi.coupe) === JSON.stringify(['Q', ia.N2.id]) && Xi.ins === 'P'
    && vue(ia.d.el.find(e => e.id === 'P')) === 'S ' + ia.X.id + ' E', 'point à deux paires dont l\'autre est pendante : il reste, sa paire en forme simple, ins gardé (m191 ; '
    + JSON.stringify(Xi && Xi.coupe) + ')');
  /* (b) ins nomme une partie de l'autre paire : gardé ; puis Q supprimé et P rejoint : le tuyau d'origine, raccord et sommet ôtés */
  ia = insAutre(); r = rj(ia.d, ia.X.id, {part: 'Q'}); Xi = ia.d.el.find(e => e.id === ia.X.id);
  const okQ = ia.ok && !!r && r.ok === true && r.retire === ia.N2.id && r.raccord === Xi && !!Xi && Xi.ins === 'P' && JSON.stringify(Xi.coupe) === JSON.stringify(['P', ia.N1.id]);
  V.ops.supprimerElement(ia.d, 'Q'); r = rj(ia.d, ia.X.id); const Pi = ia.d.el.find(e => e.id === 'P');
  R.ok(okQ && !!r && r.ok === true && r.raccord === null && vue(Pi) === 'S E' && !ia.d.el.some(e => e.id === ia.X.id || e.id === ia.N1.id),
    'ins qui nomme une partie de l\'autre paire : gardé quand Q est rejoint ; Q supprimé puis P rejoint : ' + vue(Pi) + ', sans sommet en plus');
  /* limite (relecture de m189, M5) : coupé sur un raccord de passage posé d'office que seul le tuyau tient, puis rejoint : le raccord est
     ôté et son sommet reste libre, même aligné (point g de S42) ; le croquis d'avant la coupe avait ce raccord */
  const d5 = doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}], ['J', 'jonction', 0, 5]], l: [P5('', ['S', 'J', 'E'])]});
  const r5 = V.couper(d5, 'P', {som: 1, cote: 0}), J5 = d5.el.find(e => e.id === 'J'); r = rj(d5, 'J');
  R.ok(r5.ok === true && r5.raccord === J5 && !('ins' in J5) && !!r && r.ok === true && r.raccord === null && !d5.el.some(e => e.id === 'J')
    && vue(d5.el.find(e => e.id === 'P')) === 'S 0,5 E', 'limite : raccord posé d\'office tenu par le seul tuyau, coupé puis rejoint : ôté, son sommet gardé libre, même aligné ('
    + vue(d5.el.find(e => e.id === 'P')) + ')');
})();
/* m190 (S43, S45 ; le geste lui-même, son seul pas d'annulation et ses messages : navigateur/coupe.js) : aides pures des gestes de
   l'éditeur, VC.ops.partiesCoupe (parties de la chaîne lue hors mode, comme supprimerElement, S24 ; rev : partie dessinée dans l'autre sens
   que la partie de départ), boutDeCoupe (bout d'une partie tenu par un point de coupe) et propagerChaine (champs d'une partie recopiés sur
   les autres, le sens inversé sur une partie retournée ; un champ absent est retiré). Tuyau P coupé deux fois (S – X1 – X2 – E), partie du
   milieu retournée. M2 de m187 (« Couleur du tuyau », tranchée le 6 déc.) : un raccord de passage déjà dessiné, gris, où l'on coupe prend
   le réseau du tuyau ; ce contrôle fige le comportement gardé (il passe aussi sur la version d'avant m190) */
(function(){
  const O = V.ops || {}, f = ['partiesCoupe', 'boutDeCoupe', 'propagerChaine'], aides = f.every(k => typeof O[k] === 'function');
  if (R.ok(aides, 'm190 : VC.ops.' + f.join(', ') + ' existent (aides des gestes de l\'éditeur)')){
    const d = doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}]], l: [P5('', ['S', [0, 5], 'E'], {diam: '100', mat: 'PVC', pose: 'enterre', obs: 'note'})]});
    const r1 = V.couper(d, 'P', {seg: {x: 0, y: 7}, cote: 0}), r2 = r1.ok ? V.couper(d, r1.neuve.id, {seg: {x: 0, y: 3}, cote: 0}) : r1;
    if (R.ok(r1.ok && r2.ok, 'm190 : mise en place, P coupé deux fois')){
      const N1 = r1.neuve, N2 = r2.neuve, X1 = r1.raccord.id, X2 = r2.raccord.id, P = d.el.find(e => e.id === 'P'); N1.v.reverse();
      const vu = id => O.partiesCoupe(d, id).map(q => q.l.id + (q.rev ? '~' : '')).sort().join(' '), t0 = O.partiesCoupe(d, 'P')[0];
      R.ok(vu('P') === ['P', N1.id + '~', N2.id].sort().join(' ') && vu(N1.id) === [N1.id, 'P~', N2.id + '~'].sort().join(' ') && t0.l === P && !t0.rev,
        'partiesCoupe : les trois parties, la partie de départ d\'abord, rev pour une partie dessinée dans l\'autre sens (' + vu('P') + ' ; ' + vu(N1.id) + ')');
      const bd = (l, i) => JSON.stringify(O.boutDeCoupe(d, l, i));
      R.ok(bd(P, 1) === JSON.stringify({x: X1, autre: N1.id}) && bd(N1, 0) === JSON.stringify({x: X2, autre: N2.id}) && bd(N1, 2) === JSON.stringify({x: X1, autre: 'P'})
        && bd(P, 0) === 'null' && bd(N1, 1) === 'null', 'boutDeCoupe : {x, autre} au bout tenu par un point de coupe ; null au bout posé sur un objet sans paire'
        + ' et au sommet intermédiaire (' + [bd(P, 1), bd(N1, 0), bd(N1, 2), bd(P, 0), bd(N1, 1)].join(' ; ') + ')');
      P.p.sens = 1; P.p.diam = '150'; N2.p.drain = 'collecte'; N2.p.res = 'EP';
      R.ok(vu('P').split(' ').length === 3, 'partiesCoupe lit la paire hors mode : une partie d\'un autre réseau en reste (S24)');
      const norm = el => JSON.stringify(el.map(e => e.id === N1.id || e.id === N2.id ? Object.assign({}, e, {p: Object.assign({}, e.p, {sens: 0, diam: '', res: '', drain: ''})}) : e));
      const avant = norm(copie(d).el), ids = O.propagerChaine(d, 'P', ['sens', 'diam', 'res', 'drain']);
      R.ok(JSON.stringify((ids || []).slice().sort()) === JSON.stringify([N1.id, N2.id].sort()) && N1.p.sens === -1 && N2.p.sens === 1 && N1.p.diam === '150'
        && N2.p.diam === '150' && N2.p.res === 'EU' && !('drain' in N2.p) && !('drain' in N1.p) && norm(d.el) === avant,
        'propagerChaine : sens inversé sur la partie retournée, diamètre et réseau recopiés, drain absent retiré, rien d\'autre d\'écrit (sens '
        + N1.p.sens + '/' + N2.p.sens + ', réseau ' + N2.p.res + ', drain ' + JSON.stringify(N2.p.drain) + ')');
      const an = V.analyser(copie(d), 'edl'), ch = an.chaines && an.chaines.P;
      R.ok(!!ch && ch.parts.length === 3, 'après la propagation, la chaîne est valide pour l\'analyse (S11 : ' + (ch ? ch.parts.length + ' parties' : 'aucune chaîne') + ')');
    }
  }
  /* M2 */
  const d2 = doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}], ['J0', 'jonction', 0, 5]], l: [P5('', ['S', 'J0', 'E'])]});
  const av2 = V.analyser(copie(d2), 'edl').resPt.J0, rc = V.couper(d2, 'P', {som: 1, cote: 0}), ap2 = rc.ok ? V.analyser(copie(d2), 'edl').resPt.J0 : rc.code;
  R.ok(av2 === 'INC' && rc.ok && rc.raccord.id === 'J0' && ap2 === 'EU', 'M2 de m187 (« Couleur du tuyau », 6 déc.) : le raccord de passage déjà dessiné, gris ('
    + av2 + '), où l\'on coupe prend le réseau du tuyau (' + ap2 + ')');
})();
/* reprise de m190 (17 a ; S10) : une paire pendante (une partie supprimée, gardée sur le point) ne compte plus pour « Rejoindre ». (1) Regard
   RG coupé sur lui, partie neuve supprimée : refus 'paire', dossier inchangé (l'éditeur n'y offre plus « Rejoindre »). (2) Raccord J posé
   d'office, coupé sur lui, partie amont supprimée ; J tient la partie aval et le bout de la branche T : D1, les deux tronçons réunis, J ôté.
   (3) Regard à deux paires dont une pendante, sans partie demandée : la paire tenue est rejointe, la pendante reste sur le regard (S10),
   sans refus 'choix'. (4) Raccord neuf dont la paire nomme une partie inconnue, tenu par les deux parties : D1. Sur la première version de
   m190 : refus 'paire', 'choix' et 'paire' pour (2) à (4) */
(function(){
  const rj = (d, x, o) => { try { return rejoindre(d, x, o); } catch (e){ return {exception: e.message}; } };
  const vue = l => l ? l.v.map(v => v.a || v.x + ',' + v.y).join(' ') : '(absent)', de = (d, id) => d.el.find(e => e.id === id);
  const dit = q => JSON.stringify(q && (q.ok ? {ok: true, trace: q.trace.id, retire: q.retire, raccord: q.raccord && q.raccord.id} : q));
  let d = doc({o: [['W', 'wc', 0, 10], ['RG', 'regard', 5, 5], ['B0', 'boite', 10, 0, {res: 'EU'}]], l: [['P', 'tr', 'EU', '', ['W', 'RG', 'B0'], 1]]});
  let r = V.couper(d, 'P', {som: 1, cote: 0}); V.ops.supprimerElement(d, r.neuve.id, {});
  let av = JSON.stringify(d), q = rj(d, 'RG');
  R.ok(r.ok && JSON.stringify(de(d, 'RG').coupe) === JSON.stringify(['P', r.neuve.id]) && q.ok === false && q.code === 'paire' && JSON.stringify(d) === av,
    'reprise de m190 (1) : regard dont la paire est pendante (partie neuve supprimée, paire gardée) : refus « paire », dossier inchangé (' + dit(q) + ')');
  d = doc({o: [['W', 'wc', 0, 10], ['W2', 'wc', 5, 12], ['J', 'jonction', 5, 5], ['B0', 'boite', 10, 0, {res: 'EU'}]],
    l: [['P', 'tr', 'EU', '', ['W', 'J', 'B0'], 1], ['T', 'tr', 'EU', '', ['W2', 'J'], 1]]});
  de(d, 'J').auto = true; r = V.couper(d, 'P', {som: 1, cote: 0}); V.ops.supprimerElement(d, 'P', {});
  const aval = r.ok ? r.neuve.id : null, okJ = !!de(d, 'J') && JSON.stringify(de(d, 'J').coupe) === JSON.stringify(['P', aval]);
  q = rj(d, 'J');
  R.ok(r.ok && okJ && q.ok === true && q.trace.id === aval && q.retire === 'T' && q.raccord === null && !de(d, 'J') && !de(d, 'T') && vue(de(d, aval)) === 'W2 5,5 B0',
    'reprise de m190 (2) : raccord posé d\'office à la paire pendante (partie amont supprimée) qui tient la partie aval et le bout de la branche T, '
    + 'fusionnables : D1 (17 a), un seul tuyau, le raccord ôté (' + dit(q) + ' ; ' + vue(de(d, aval)) + ')');
  d = doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}], ['R', 'regard', 0, 5], ['S2', 'evier', -4, 5], ['E2', 'boite', 4, 5, {res: 'EU'}]],
    l: [P5('', ['S', [0, 7], 'R', 'E']), ['Q', 'tr', 'EU', '', ['S2', 'R', [2, 5], 'E2'], 0]]});
  const r1 = V.couper(d, 'P', {som: 2, cote: 0}), r2 = V.couper(d, 'Q', {som: 1, cote: 0}); V.ops.supprimerElement(d, r2.neuve.id, {});
  q = rj(d, 'R');
  R.ok(r1.ok && r2.ok && q.ok === true && q.trace.id === 'P' && q.retire === r1.neuve.id && !!q.raccord && q.raccord.id === 'R' && vue(de(d, 'P')) === 'S 0,7 R E'
    && JSON.stringify(de(d, 'R').coupe) === JSON.stringify(['Q', r2.neuve.id]), 'reprise de m190 (3) : regard à deux paires dont une pendante, sans partie demandée :'
    + ' la paire tenue rejointe, la pendante gardée (S10), sans refus « choix » (' + dit(q) + ' ; coupe ' + JSON.stringify(de(d, 'R').coupe) + ')');
  d = doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}]], l: [P5('', ['S', [0, 7], [0, 5], 'E'])]});
  r = V.couper(d, 'P', {som: 2, cote: 0}); r.raccord.coupe = ['P', 'inconnu']; q = rj(d, r.raccord.id);
  R.ok(r.ok && q.ok === true && q.trace.id === 'P' && q.retire === r.neuve.id && q.raccord === null && vue(de(d, 'P')) === 'S 0,7 0,5 E',
    'reprise de m190 (4) : raccord neuf dont la paire nomme une partie inconnue, tenu par les deux parties : D1, le tuyau d\'origine (' + dit(q) + ')');
})();
/* m191 (relecture de la v1.7.5 ; S30) : WC W (0 ; 0) → regard R (10 ; 0), tuyau P coupé au pied (6 ; 0), côté 0 (P = W → X, N = X → R), puis
   rejoint. Le raccord X qui reste (anomalie du croquis, troisième tracé, autre paire) garde ins, renommé vers le tuyau rejoint ; l'ancre
   de P (VC.ancreDe, aux deux plans) reste le milieu du tuyau d'origine, (5 ; 0), et non celui de son plus long morceau, (3 ; 0) ; VC.ancre
   garde son sens. Témoins : sans rien, le raccord ôté ; raccord gardé puis déplacé (plus aligné) : l'ancre du tracé réel. Recoupé en X
   sans anomalie, puis rejoint : le tuyau d'origine, W → R (avant m191 : un sommet libre en plus) */
(function(){
  const rj = (d, x, o) => { try { return rejoindre(d, x, o); } catch (e){ return {exception: e.message}; } };
  const de = (d, id) => d.el.find(e => e.id === id), vue = l => l ? l.v.map(v => v.a || v.x + ',' + v.y).join(' ') : '(absent)';
  const xy = a => a ? [a.x, a.y].map(v => +v.toFixed(9)).join(' ; ') : 'aucune';
  const anc = (d, mode) => { const I = V.indexDoc(d); return I.P ? xy(V.ancreDe(I.P, I, V.analyser(copie(d), mode))) : 'aucune'; };
  /* autre : évier S2 (6 ; 4) → boîte E2 (6 ; −4), tuyau Q, qui passera par X */
  const tuyau = autre => {
    const d = doc({o: [['W', 'wc', 0, 0], ['R', 'regard', 10, 0]].concat(autre ? [['S2', 'evier', 6, 4], ['E2', 'boite', 6, -4, {res: 'EU'}]] : []),
      l: [['P', 'tr', 'EU', '', ['W', 'R'], 1, {long: '10'}]].concat(autre ? [['Q', 'tr', 'EU', '', ['S2', 'E2'], 1]] : [])});
    const r = V.couper(d, 'P', {seg: {x: 6, y: 0}, cote: 0}); return {d, r, X: r.raccord, N: r.neuve};
  };
  const manu = c => { c.d.anomManu = [{id: 'm1', objId: c.X.id, reseau: 'EU', obs: 'Raccord fictif : contre-pente', preco: 'Reprise', nc: true, st: 'retenue'}]; return true; };
  [['anomalie saisie à la main sur le raccord', false, manu],
    ['troisième tracé tiré du raccord', false, c => { c.d.el.push({id: 'T3', k: 'ln', t: 'tr', v: [{x: 6, y: 0, a: c.X.id}, {x: 6, y: 5, a: null}], p: {res: 'EU', st: 'existant', sens: 0, obs: ''}, lab: {off: true}}); return true; }],
    ['autre paire (Q passé par X, coupé en X)', true, c => { de(c.d, 'Q').v.splice(1, 0, {x: 6, y: 0, a: c.X.id}); const r2 = V.couper(c.d, 'Q', {som: 1, cote: 0}); return r2.ok === true && r2.raccord === c.X; }]
  ].forEach(([nom, autre, f]) => {
    const c = tuyau(autre), prep = c.r.ok === true && f(c), a0 = anc(c.d, 'edl'), r = rj(c.d, c.X.id, {part: c.N.id}), Xg = de(c.d, c.X.id), P = de(c.d, 'P');
    R.ok(prep && a0 === '5 ; 0' && !!r && r.ok === true && !!Xg && r.raccord === Xg && Xg.ins === 'P' && vue(P) === 'W ' + c.X.id + ' R' && anc(c.d, 'edl') === '5 ; 0' && anc(c.d, 'avp') === '5 ; 0',
      'm191, raccord gardé (' + nom + ') : ins renommé vers le tuyau rejoint (' + (Xg && Xg.ins) + ') ; ancre du tuyau d\'origine aux deux plans (' + anc(c.d, 'edl') + ' et '
      + anc(c.d, 'avp') + ', attendu 5 ; 0)');
    if (nom === 'anomalie saisie à la main sur le raccord'){
      const I = V.indexDoc(c.d);
      R.ok(xy(V.ancre(I.P, I)) === '3 ; 0', 'm191 : VC.ancre garde son sens, le milieu du plus long segment dessiné (' + xy(V.ancre(I.P, I)) + ')');
      /* recoupe en X, l'anomalie levée, puis Rejoindre : le raccord part avec son sommet, encore aligné */
      c.d.anomManu = []; const r3 = V.couper(c.d, 'P', {som: 1, cote: 0}), r4 = r3.ok ? rj(c.d, c.X.id) : r3;
      R.ok(r3.ok === true && r3.raccord === Xg && !!r4 && r4.ok === true && r4.raccord === null && vue(de(c.d, 'P')) === 'W R' && !de(c.d, c.X.id),
        'm191 : recoupé au raccord gardé, l\'anomalie levée, puis rejoint : le tuyau d\'origine (' + vue(de(c.d, 'P')) + ')');
    }
  });
  let c = tuyau(false), r = rj(c.d, c.X.id);
  R.ok(c.r.ok && !!r && r.ok === true && r.raccord === null && vue(de(c.d, 'P')) === 'W R' && anc(c.d, 'edl') === '5 ; 0', 'm191, témoin sans rien : raccord et sommet ôtés, ancre (' + anc(c.d, 'edl') + ')');
  c = tuyau(false); manu(c); r = rj(c.d, c.X.id); const Xd = de(c.d, c.X.id); if (Xd){ Xd.y = 1; de(c.d, 'P').v[1].y = 1; }
  R.ok(c.r.ok && !!r && r.ok === true && !!Xd && anc(c.d, 'edl') === '3 ; 0.5', 'm191, témoin : raccord gardé puis déplacé en (6 ; 1), plus aligné : l\'ancre du tracé réel (' + anc(c.d, 'edl') + ')');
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
console.log(JSON.stringify(st)); console.log('par lieu : ' + JSON.stringify(parLieu) + ' ; rejoindre, par lieu : ' + JSON.stringify(parLieuR) + ' ; durée : ' + duree + ' s');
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
R.ok(AVEC_REJ && st.rejEcarts === 0 && LIEUX.every(l => parLieuR[l] && parLieuR[l].cas > 0) && st.rejRecoupes > 0 && st.rejLibres > 0 && st.rejRetires > 0 && st.rejGardes > 0 && st.rejSommes > 0,
  'Rejoindre au point de coupe, avec la partie neuve (S42) : le croquis d\'avant la coupe, à tous les lieux, signature et ancre de l\'étiquette comprises ('
  + st.rejoints + ' appels, ' + st.rejOrdres + ' croquis rejoints comparés, dont ' + st.rejRecoupes + ' recoupes rejointes dans les deux ordres ; raccords ôtés : '
  + st.rejRetires + ', restés : ' + st.rejGardes + ' ; longueurs sommées : ' + st.rejSommes + ' ; sommets tenus par une zone revenus libres : ' + st.rejLibres
  + (st.rejEcarts ? ' ; ' + st.rejEcarts + ' cas en écart' : '') + (st.rejAbsent ? ' ; VC.rejoindre absent, ' + st.rejAbsent + ' cas non rejoints' : '') + ')');
if (Vc) R.ok(st.contreRejExceptions === 0 && st.contreRejAbsent + st.contreRejEcarts > 0, 'défaut reproduit : la version de ' + optContre.slice(9)
  + (st.contreRejAbsent ? ' n\'a pas VC.rejoindre (' + st.contreRejAbsent + ' cas)' : ' ne rejoint pas comme attendu ' + st.contreRejEcarts + ' cas sur ' + st.contreRej) + ', sans exception');
R.info('durée : ' + duree + ' s');
R.fin();
